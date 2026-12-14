const pageCache = require('../../../utils/page-cache');
const downloads = require('../../../utils/cache/downloads');
'use strict';

// 维修报告查询页（对齐 document/ReportBrowse.html；壳与分页对齐 FSMBrowse）
var auth = require('../../../utils/auth');
var createPagination = require('../../../utils/pagination').createPagination;
var avatar = require('../../../utils/avatar');
var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

var PAGE_TITLE = '维修报告';
var DEFAULT_RESULT_TITLE = '报告最近更新';
var SEARCH_RESULT_TITLE = '报告查询结果';
var FILTER_TITLE = '维修报告查询条件';
var DEFAULT_ALL_OPTION = 'All';
var REQUEST_TIMEOUT_MS = 30000;
var OPEN_FILE_TIMEOUT_MS = 45000;
var ENTER_DELAY_MS = 80;
var POPUP_CONTENT_ENTER_DELAY_MS = 220;
var SKELETON_ROWS = [0, 1, 2];
var DEFAULT_PAGE_SIZE = 50;
var WARN_THRESHOLD = 100;
var USED_LOG_PAGE = '/pages/Document/ReportBrowse/ReportBrowse';

var FILTER_ANIMATION_MS = 320;
var FILTER_REBOUND_MS = 220;
var FILTER_CLOSE_THRESHOLD = 72;
var FILTER_VERTICAL_RATIO = 1.2;
var FILTER_PROGRESS_DISTANCE = FILTER_CLOSE_THRESHOLD * 3;
var FILTER_HIDDEN_TRANSLATE = '100%';
var FILTER_OPEN_TRANSLATE = '0px';
var FILTER_PANEL_TRANSITION = 'transform ' + FILTER_ANIMATION_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var FILTER_REBOUND_TRANSITION = 'transform ' + FILTER_REBOUND_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var FILTER_BACKDROP_TRANSITION = 'background ' + FILTER_ANIMATION_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter ' + FILTER_ANIMATION_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1), -webkit-backdrop-filter ' + FILTER_ANIMATION_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var FILTER_BACKDROP_REBOUND_TRANSITION = 'background ' + FILTER_REBOUND_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter ' + FILTER_REBOUND_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1), -webkit-backdrop-filter ' + FILTER_REBOUND_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var FILTER_BACKDROP_ALPHA = 0.32;
var FILTER_BACKDROP_BLUR_RPX = 10;

var TEXTS = {
  pageTitle: PAGE_TITLE,
  filterTitle: FILTER_TITLE,
  cardCustomer: '用户',
  cardDevice: '设备',
  cardFault: '故障',
  emptyText: '未查询到相关记录',
  emptyHint: '请调整条件后重新查询',
  warnManyText: '当前显示超过100条，请应用搜索条件',
  loadingMore: '加载中...',
  noMoreData: '没有更多了',
  filterKeyword: '关键字',
  filterRefNo: 'RefNo',
  filterRequesterBy: 'RequesterBy',
  filterCustomerName: '用户名称',
  filterBu: 'BU',
  filterModel: 'Model',
  filterBig: '故障大类',
  filterSmall: '故障小类',
  filterSubject: '故障描述',
  filterDateFrom: '报告时间 from',
  filterDateTo: '报告时间 to',
  keywordPlaceholder: '单号/用户/故障/解决方法等',
  refNoPlaceholder: '输入 RefNo',
  customerPlaceholder: '输入用户名称',
  subjectPlaceholder: '输入故障描述',
  selectDate: '选择日期',
  reset: '重置',
  submit: '查询',
  countPrefix: '共 ',
  countSuffix: ' 条',
  popupTitle: '报告查看',
  popupSubtitle: '只读查看维修报告内容与附件',
  basicInfoTitle: '报告内容',
  detailBig: '故障大类',
  detailSmall: '故障小类',
  detailModelStatus: '设备状态',
  detailDescription: '故障描述',
  detailSolution: '工作内容、解决方法',
  detailMemo: '维修备注',
  attachTitle: '附件',
  attachHint: '点击附件下载/阅读',
  attachUnnamed: '未命名附件',
  emptyValue: '-',
  close: '关闭',
  detailLoading: '详情加载中...',
  detailEmpty: '暂无报告内容',
  missingApiBaseUrl: '未配置服务地址',
  missingSession: '登录状态已失效',
  invalidResponse: '服务返回格式不正确',
  htmlResponse: '服务端返回了错误页面',
  requestFailed: '请求失败',
  loadListFailed: '加载维修报告失败',
  loadOptionsFailed: '加载筛选项失败',
  loadDetailFailed: '加载报告详情失败',
  filterApplied: '已应用搜索条件',
  fileUnavailable: '文件地址暂不可用',
  attachReadFailed: '记录附件阅览失败，暂无法打开',
  downloading: '打开中',
  openFailed: '打开文件失败',
  openFailedCopy: '无法直接打开，已复制链接',
  linkCopied: '链接已复制',
  retryAction: '重试刷新'
};

function normalizeString(value) {
  return String(value == null ? '' : value).trim();
}

function decodeHtmlEntities(value) {
  return String(value == null ? '' : value)
    .replace(/&nbsp;/gi, ' ')
    .replace(/&quot;/gi, '"')
    .replace(/&apos;|&#39;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&amp;/gi, '&')
    .replace(/&#(x?[0-9a-f]+);/gi, function (_, code) {
      var radix = code.charAt(0).toLowerCase() === 'x' ? 16 : 10;
      var numberText = radix === 16 ? code.slice(1) : code;
      var codePoint = parseInt(numberText, radix);
      if (!isFinite(codePoint) || codePoint < 0 || codePoint > 0x10FFFF) return '';
      if (codePoint <= 0xFFFF) return String.fromCharCode(codePoint);
      codePoint -= 0x10000;
      return String.fromCharCode(0xD800 + (codePoint >> 10), 0xDC00 + (codePoint & 0x3FF));
    });
}

function normalizeHtmlContent(value) {
  // wangEditor 内容在小程序中按纯文本展示，只保留段落换行与实际文字。
  var text = decodeHtmlEntities(value);
  text = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  text = text.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '');
  text = text.replace(/<br\s*\/?>/gi, '\n');
  text = text.replace(/<\/(?:div|p|li|h[1-6])>/gi, '\n');
  text = text.replace(/<[^>]+>/g, '');
  return text.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

function normalizeSingleLineHtmlContent(value) {
  return normalizeHtmlContent(value)
    .replace(/\s+/g, ' ')
    .trim();
}

function getNavLayout() {
  var fallback = { statusBarHeight: 20, gap: 6, sideInset: 12, capsuleWidth: 88, capsuleHeight: 32 };
  try {
    var menuBtn = typeof wx.getMenuButtonBoundingClientRect === 'function'
      ? wx.getMenuButtonBoundingClientRect()
      : null;
    var windowInfo = typeof wx.getWindowInfo === 'function' ? wx.getWindowInfo() : {};
    var appBaseInfo = typeof wx.getAppBaseInfo === 'function' ? wx.getAppBaseInfo() : {};
    var screenWidth = Number(
      (windowInfo && windowInfo.screenWidth) || (windowInfo && windowInfo.windowWidth)
    ) || 375;
    var statusBarHeight = Number(
      (windowInfo && windowInfo.statusBarHeight) || (appBaseInfo && appBaseInfo.statusBarHeight)
    ) || fallback.statusBarHeight;
    var capsuleHeight = menuBtn && Number(menuBtn.height) > 0 ? Number(menuBtn.height) : fallback.capsuleHeight;
    var capsuleWidth = menuBtn && Number(menuBtn.width) > 0 ? Number(menuBtn.width) : fallback.capsuleWidth;
    var gap = menuBtn && Number(menuBtn.top) >= statusBarHeight
      ? Math.max(fallback.gap, Number(menuBtn.top) - statusBarHeight)
      : fallback.gap;
    var sideInset = menuBtn && Number(menuBtn.right) > 0
      ? Math.max(fallback.sideInset, screenWidth - Number(menuBtn.right))
      : fallback.sideInset;
    var navBarHeight = statusBarHeight + gap * 2 + capsuleHeight;
    var navRowHeight = gap * 2 + capsuleHeight;
    return {
      topNavShellStyle: 'padding-top:' + statusBarHeight + 'px;height:' + navBarHeight + 'px;',
      topNavRowStyle: 'height:' + navRowHeight + 'px;padding:' + gap + 'px ' + sideInset + 'px;',
      topNavSideStyle: 'width:' + capsuleWidth + 'px;height:' + capsuleHeight + 'px;',
      topNavTitleWrapStyle: 'height:' + capsuleHeight + 'px;',
      topNavPlaceholderStyle: 'height:' + navBarHeight + 'px;'
    };
  } catch (e) {
    var safeHeight = fallback.statusBarHeight + fallback.gap * 2 + fallback.capsuleHeight;
    return {
      topNavShellStyle: 'padding-top:' + fallback.statusBarHeight + 'px;height:' + safeHeight + 'px;',
      topNavRowStyle: 'height:' + (fallback.gap * 2 + fallback.capsuleHeight) + 'px;padding:' + fallback.gap + 'px ' + fallback.sideInset + 'px;',
      topNavSideStyle: 'width:' + fallback.capsuleWidth + 'px;height:' + fallback.capsuleHeight + 'px;',
      topNavTitleWrapStyle: 'height:' + fallback.capsuleHeight + 'px;',
      topNavPlaceholderStyle: 'height:' + safeHeight + 'px;'
    };
  }
}

function normalizeOptions(values) {
  var map = Object.create(null);
  var list = [DEFAULT_ALL_OPTION];
  (Array.isArray(values) ? values : []).forEach(function (item) {
    // 与旧页 Set/sort 一致，保留数据库选项的空格和大小写。
    var value = item == null ? '' : String(item);
    var key = value;
    if (!value || map[key]) return;
    map[key] = true;
    list.push(value);
  });
  return list;
}

function findOptionIndex(options, value) {
  var normalizedValue = value == null ? '' : String(value);
  var index = (options || []).findIndex(function (item) {
    return String(item) === normalizedValue;
  });
  return index >= 0 ? index : 0;
}

function getSelectedOptionValue(options, index) {
  var list = Array.isArray(options) && options.length ? options : [DEFAULT_ALL_OPTION];
  return list[index] == null || list[index] === '' ? DEFAULT_ALL_OPTION : String(list[index]);
}

function buildSummaryText(totalCount) {
  return TEXTS.countPrefix + Math.max(0, Number(totalCount) || 0) + TEXTS.countSuffix;
}

function buildFilterPanelStyle(translateY, transition) {
  var normalizedTranslate = typeof translateY === 'number'
    ? Math.max(0, translateY) + 'px'
    : (translateY || FILTER_OPEN_TRANSLATE);
  return 'transform: translate3d(0, ' + normalizedTranslate + ', 0); transition: ' + (transition || 'none') + ';';
}

function clampFilterProgress(progress) {
  return Math.max(0, Math.min(1, Number(progress) || 0));
}

function buildFilterBackdropStyle(progress, transition) {
  var normalizedProgress = clampFilterProgress(progress);
  var alpha = (FILTER_BACKDROP_ALPHA * normalizedProgress).toFixed(3);
  var blur = (FILTER_BACKDROP_BLUR_RPX * normalizedProgress).toFixed(2);
  return 'background: rgba(15, 23, 42, ' + alpha + '); backdrop-filter: blur(' + blur + 'rpx); -webkit-backdrop-filter: blur(' + blur + 'rpx); transition: ' + (transition || 'none') + ';';
}

function buildPageLockStyle() {
  return 'overflow:hidden;height:100vh;';
}

function getFilterBackdropProgress(offset) {
  return 1 - clampFilterProgress((Number(offset) || 0) / FILTER_PROGRESS_DISTANCE);
}

function shouldCloseFilter(deltaX, deltaY) {
  return deltaY > FILTER_CLOSE_THRESHOLD && Math.abs(deltaY) > Math.abs(deltaX) * FILTER_VERTICAL_RATIO;
}

function requestReportApi(path, data, timeoutMs) {
  var apiBaseUrl = avatar.getApiBaseUrl();
  var sessionId = auth.getSessionId();
  if (!apiBaseUrl) return Promise.reject(new Error(TEXTS.missingApiBaseUrl));
  if (!sessionId) return Promise.reject(new Error(TEXTS.missingSession));
  var requestContext = auth.captureSessionContext();

  return new Promise(function (resolve, reject) {
    wx.request({
      url: avatar.joinApiUrl(path, apiBaseUrl),
      method: 'POST',
      timeout: timeoutMs || REQUEST_TIMEOUT_MS,
      data: Object.assign({ sessionId: sessionId }, data || {}),
      header: { 'content-type': 'application/json' },
      success: function (res) {
        var result = res.data;
        if (res.statusCode < 200 || res.statusCode >= 300) {
          reject(new Error(TEXTS.requestFailed + ' (' + res.statusCode + ')'));
          return;
        }
        if (typeof result === 'string') {
          reject(new Error(result.indexOf('<html') >= 0 ? TEXTS.htmlResponse : TEXTS.invalidResponse));
          return;
        }
        if (!result || typeof result !== 'object' || Array.isArray(result)) {
          reject(new Error(TEXTS.invalidResponse));
          return;
        }
        if (result.success === false) {
          var err = new Error(result.msg || result.message || TEXTS.requestFailed);
          err.resultType = result.resultType || result.ResultType || '';
          err.result = result;
          err.context = requestContext;
          reject(err);
          return;
        }
        auth.touchActiveTime();
        resolve(result);
      },
      fail: reject
    });
  });
}

function decorateReportList(list) {
  return (Array.isArray(list) ? list : []).map(function (item, index) {
    var refNo = normalizeString(item.refNo || item.RefNo);
    var requesterBy = normalizeString(item.requesterBy || item.RequesterBy);
    var date = normalizeString(item.date || item.Date);
    var cusName = normalizeString(item.cusName || item.CusName);
    var bu = normalizeString(item.bu || item.Bu || item.BU);
    var model = normalizeString(item.model || item.Model);
    var description = normalizeSingleLineHtmlContent(item.description || item.Description);
    var id = normalizeString(item.id || item.Id) || ('report-' + index + '-' + refNo);
    var deviceParts = [];
    if (bu) deviceParts.push(bu);
    if (model) deviceParts.push(model);
    return {
      id: id,
      refNo: refNo,
      requesterBy: requesterBy,
      date: date,
      cusName: cusName,
      bu: bu,
      model: model,
      description: description,
      titleText: refNo || '—',
      deviceText: deviceParts.length ? deviceParts.join('----') : ''
    };
  });
}

function emptyDetail() {
  return {
    refNo: '',
    usabstract: '',
    detail: '',
    modelStatus: '',
    modelStatusText: '',
    description: '',
    solution: '',
    memo: '',
    attachments: []
  };
}

function displayValue(value) {
  var text = normalizeString(value);
  return text || TEXTS.emptyValue;
}

/** 按扩展名/文件种类推断图标：pdf/doc/ppt/xls/img/file */
function resolveAttachIcon(fileName, fileType, location) {
  var raw = (
    normalizeString(fileType) + ' ' +
    normalizeString(fileName) + ' ' +
    normalizeString(location)
  ).toLowerCase();
  var ext = '';
  var name = normalizeString(fileName) || normalizeString(location);
  var dot = name.lastIndexOf('.');
  if (dot >= 0 && dot < name.length - 1) {
    ext = name.slice(dot + 1).toLowerCase().split(/[?#]/)[0];
  }
  var token = (ext || raw).toLowerCase();

  if (token.indexOf('pdf') >= 0 || ext === 'pdf') {
    return { iconKind: 'pdf', iconLabel: 'pdf', typeLabel: 'PDF' };
  }
  if (token.indexOf('doc') >= 0 || ext === 'doc' || ext === 'docx') {
    return { iconKind: 'doc', iconLabel: 'doc', typeLabel: 'Word' };
  }
  if (token.indexOf('ppt') >= 0 || ext === 'ppt' || ext === 'pptx') {
    return { iconKind: 'ppt', iconLabel: 'ppt', typeLabel: 'PPT' };
  }
  if (
    token.indexOf('xls') >= 0 || token.indexOf('excel') >= 0 ||
    ext === 'xls' || ext === 'xlsx' || ext === 'csv'
  ) {
    return { iconKind: 'xls', iconLabel: 'xls', typeLabel: 'Excel' };
  }
  if (
    token.indexOf('png') >= 0 || token.indexOf('jpg') >= 0 || token.indexOf('jpeg') >= 0 ||
    token.indexOf('gif') >= 0 || token.indexOf('bmp') >= 0 || token.indexOf('webp') >= 0 ||
    token.indexOf('image') >= 0 || token.indexOf('图片') >= 0 ||
    ext === 'png' || ext === 'jpg' || ext === 'jpeg' || ext === 'gif' || ext === 'bmp' || ext === 'webp'
  ) {
    return { iconKind: 'img', iconLabel: 'img', typeLabel: '图片' };
  }
  // 业务「文件种类」中文兜底
  var typeText = normalizeString(fileType);
  if (typeText) {
    return { iconKind: 'file', iconLabel: '', typeLabel: typeText };
  }
  return { iconKind: 'file', iconLabel: '', typeLabel: '文件' };
}

function normalizeDetail(source) {
  var data = source || {};
  var attachments = (Array.isArray(data.attachments) ? data.attachments : (Array.isArray(data.Attachments) ? data.Attachments : [])).map(function (file, index) {
    var id = normalizeString(file.id || file.Id || file.ID) || ('attach-' + index);
    var fileName = normalizeString(file.fileName || file.FileName);
    var fileType = normalizeString(file.fileType || file.FileType);
    var location = normalizeString(file.location || file.Location);
    var icon = resolveAttachIcon(fileName, fileType, location);
    return {
      id: id,
      fileName: fileName,
      fileType: fileType,
      location: location,
      iconKind: icon.iconKind,
      iconLabel: icon.iconLabel,
      typeLabel: icon.typeLabel
    };
  });
  return {
    refNo: normalizeString(data.refNo || data.RefNo),
    usabstract: normalizeString(data.usabstract || data.Usabstract || data.UsAbstract),
    detail: normalizeString(data.detail || data.Detail),
    modelStatus: normalizeString(data.modelStatus || data.ModelStatus),
    modelStatusText: normalizeString(data.modelStatusText || data.ModelStatusText) || '请选择',
    description: normalizeHtmlContent(data.description || data.Description),
    solution: normalizeHtmlContent(data.solution || data.Solution),
    memo: normalizeHtmlContent(data.memo || data.Memo),
    attachments: attachments
  };
}

/** 详情字段行：对齐 VisitPlanAudit contract-info 双列/整行结构 */
function buildDetailRowPairs(detail) {
  var d = detail || emptyDetail();
  var fields = [
    { key: 'big', label: TEXTS.detailBig, value: displayValue(d.usabstract), multiline: false },
    { key: 'small', label: TEXTS.detailSmall, value: displayValue(d.detail), multiline: false },
    { key: 'status', label: TEXTS.detailModelStatus, value: displayValue(d.modelStatusText), multiline: false, full: true },
    { key: 'description', label: TEXTS.detailDescription, value: displayValue(d.description), multiline: true, full: true },
    { key: 'solution', label: TEXTS.detailSolution, value: displayValue(d.solution), multiline: true, full: true },
    { key: 'memo', label: TEXTS.detailMemo, value: displayValue(d.memo), multiline: true, full: true }
  ];
  var pairs = [];
  var i = 0;
  var pairIndex = 0;
  while (i < fields.length) {
    var left = fields[i];
    if (left.full) {
      pairs.push({
        id: 'detail-row-' + pairIndex + '-' + left.key,
        single: true,
        wide: true,
        left: left,
        right: null
      });
      i += 1;
    } else if (i + 1 < fields.length && !fields[i + 1].full) {
      pairs.push({
        id: 'detail-row-' + pairIndex + '-' + left.key,
        single: false,
        wide: false,
        left: left,
        right: fields[i + 1]
      });
      i += 2;
    } else {
      pairs.push({
        id: 'detail-row-' + pairIndex + '-' + left.key,
        single: true,
        wide: false,
        left: left,
        right: null
      });
      i += 1;
    }
    pairIndex += 1;
  }
  return pairs;
}

function buildResourceUrl(resourcePath) {
  var normalizedPath = normalizeString(resourcePath);
  if (!normalizedPath) return '';
  var joinedUrl = avatar.joinApiUrl(normalizedPath, avatar.getApiBaseUrl());
  return encodeURI(joinedUrl);
}

function openDocumentFileType(url, fileType) {
  var path = normalizeString(url).split('?')[0].toLowerCase();
  var type = normalizeString(fileType).toLowerCase();
  if (path.indexOf('.pdf') >= 0 || type === 'pdf') return 'pdf';
  if (path.indexOf('.docx') >= 0 || type === 'docx') return 'doc';
  if (path.indexOf('.doc') >= 0 || type === 'doc') return 'doc';
  if (path.indexOf('.xlsx') >= 0 || type === 'xlsx') return 'xls';
  if (path.indexOf('.xls') >= 0 || type === 'xls') return 'xls';
  if (path.indexOf('.pptx') >= 0 || type === 'pptx') return 'ppt';
  if (path.indexOf('.ppt') >= 0 || type === 'ppt') return 'ppt';
  return undefined;
}

function isImageAttachment(file) {
  var raw = [
    file && file.fileType,
    file && file.fileName,
    file && file.location
  ].map(normalizeString).join(' ').toLowerCase();
  return /(?:^|[\s./_-])(png|jpe?g|gif|bmp|webp)(?:[\s?#._-]|$)/i.test(raw)
    || raw.indexOf('image') >= 0
    || raw.indexOf('图片') >= 0;
}

function getInitialFilterSnapshot() {
  return {
    keyword: '',
    refNo: '',
    requesterBy: DEFAULT_ALL_OPTION,
    customerName: '',
    bu: DEFAULT_ALL_OPTION,
    model: DEFAULT_ALL_OPTION,
    big: DEFAULT_ALL_OPTION,
    small: DEFAULT_ALL_OPTION,
    subject: '',
    dateFrom: '',
    dateTo: ''
  };
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  behaviors: [overlayBackIntercept],

  data: {
    texts: TEXTS,
    pageTitle: PAGE_TITLE,
    resultTitle: DEFAULT_RESULT_TITLE,
    summaryText: buildSummaryText(0),
    isEntered: false,
    isLoading: true,
    hasLoaded: false,
    listData: [],
    totalCount: 0,
    pageNo: 1,
    pageSize: DEFAULT_PAGE_SIZE,
    hasMore: false,
    isLoadingMore: false,
    showManyWarning: false,
    skeletonRows: SKELETON_ROWS,
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    pageLockStyle: '',
    pageContentLockStyle: '',
    filterVisible: false,
    filterEntered: false,
    filterPanelStyle: buildFilterPanelStyle(FILTER_HIDDEN_TRANSLATE, FILTER_PANEL_TRANSITION),
    filterBackdropStyle: buildFilterBackdropStyle(0, FILTER_BACKDROP_TRANSITION),
    filterKeyword: '',
    filterRefNo: '',
    filterCustomerName: '',
    filterSubject: '',
    filterDateFrom: '',
    filterDateTo: '',
    filterRequesterByIndex: 0,
    filterBuIndex: 0,
    filterModelIndex: 0,
    filterBigIndex: 0,
    filterSmallIndex: 0,
    requesterByOptions: [DEFAULT_ALL_OPTION],
    buOptions: [DEFAULT_ALL_OPTION],
    modelOptions: [DEFAULT_ALL_OPTION],
    bigOptions: [DEFAULT_ALL_OPTION],
    smallOptions: [DEFAULT_ALL_OPTION],
    detailVisible: false,
    detailEntered: false,
    detailPanelStyle: buildFilterPanelStyle(FILTER_HIDDEN_TRANSLATE, FILTER_PANEL_TRANSITION),
    detailBackdropStyle: buildFilterBackdropStyle(0, FILTER_BACKDROP_TRANSITION),
    detailHeaderRefNo: '',
    detailLoading: false,
    detailLoaded: false,
    isPopupContentEntered: false,
    detail: emptyDetail(),
    detailRowPairs: [],
    authState: 'checking',
    authMessage: '',
    listLoadState: 'hidden',
    hasListError: false
  },

  onLoad: function (options) {
    this._disposed = false;
    this._pageVisible = true;
    this._authQuery = options || {};
    this._initialized = false;
    this._activeBrowseMode = 'default';
    this._activeBrowseFilters = getInitialFilterSnapshot();
    this._pageScrollTop = 0;
    this._pageLockScrollTop = 0;
    this._activeOverlay = '';
    this._pagination = null;
    this.syncNavLayout();
    this.setData({ isLoading: true, hasLoaded: false, authState: 'checking' });
    this.ensureReady();
  },

  onShow: function () {
    this._pageVisible = true;
    this.syncNavLayout();
    this.ensureReady();
  },

  onHide: function () {
    this._pageVisible = false;
  },

  onPageScroll: function (e) {
    this._pageScrollTop = Math.max(0, Number(e && e.scrollTop) || 0);
  },

  onReachBottom: function () {
    if (this.data.authState !== 'authenticated' || this.data.filterVisible || this.data.detailVisible) return;
    if (this.getPagination()) this.getPagination().loadMore().catch(function () {});
  },

  onPullDownRefresh: function () {
    if (this.data.authState !== 'authenticated' || this.data.filterVisible || this.data.detailVisible) {
      wx.stopPullDownRefresh();
      return;
    }
    var mode = this._activeBrowseMode === 'search' ? 'search' : 'default';
    var filters = mode === 'search' ? this._activeBrowseFilters : getInitialFilterSnapshot();
    this.loadBrowseList(mode, filters, mode === 'search' ? SEARCH_RESULT_TITLE : DEFAULT_RESULT_TITLE, { silent: true })
      .catch(function () {})
      .then(function () { wx.stopPullDownRefresh(); });
  },

  onUnload: function () {
    this._disposed = true;
    this._pageVisible = false;
    if (this._pagination) this._pagination.dispose();
    if (this._filterEnterTimer) clearTimeout(this._filterEnterTimer);
    if (this._filterCloseTimer) clearTimeout(this._filterCloseTimer);
    if (this._detailEnterTimer) clearTimeout(this._detailEnterTimer);
    if (this._detailCloseTimer) clearTimeout(this._detailCloseTimer);
    if (this._enterTimer) clearTimeout(this._enterTimer);
    if (this._popupContentTimer) clearTimeout(this._popupContentTimer);
  },

  syncNavLayout: function () {
    var layout = getNavLayout();
    this.setData(layout);
  },

  /**
   * 对齐旧 UntitledTQ.Uselog → tqaj.SaveUsedlog → UsedlogTable。
   * Name/Login 由后端 session 写入；设备信息取自系统 API。
   */
  saveUsedLog: function () {
    var device = {
      platform: 'miniprogram',
      width: '',
      height: '',
      mobile: '',
      phone: '',
      os: '',
      tablet: ''
    };
    try {
      var info = typeof wx.getSystemInfoSync === 'function' ? wx.getSystemInfoSync() : {};
      var brand = normalizeString(info.brand);
      var model = normalizeString(info.model);
      var system = normalizeString(info.system);
      var platform = normalizeString(info.platform) || 'miniprogram';
      device.platform = platform;
      device.width = info.screenWidth != null ? String(info.screenWidth) : '';
      device.height = info.screenHeight != null ? String(info.screenHeight) : '';
      device.mobile = [brand, model].filter(Boolean).join(' ') || model || brand;
      device.phone = model;
      device.os = system;
      // 旧页记录 MobileDetect.tablet()；小程序用屏幕宽度保留平板标记。
      device.tablet = Number(info.screenWidth) >= 600 ? 'true' : 'false';
    } catch (e) {
      // 设备信息失败仍尝试写日志。
    }

    return requestReportApi('/api/Document/SaveUsedlog', {
      page: USED_LOG_PAGE,
      platform: device.platform,
      width: device.width,
      height: device.height,
      mobile: device.mobile,
      phone: device.phone,
      os: device.os,
      tablet: device.tablet
    }).catch(function () {
      // 使用日志失败不影响只读查询主流程。
    });
  },

  triggerContentEnter: function () {
    var self = this;
    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }
    if (this.data.isEntered) return;
    this._enterTimer = setTimeout(function () {
      self._enterTimer = null;
      self.setData({ isEntered: true });
    }, ENTER_DELAY_MS);
  },

  schedulePopupContentEnter: function () {
    var self = this;
    if (this._popupContentTimer) {
      clearTimeout(this._popupContentTimer);
      this._popupContentTimer = null;
    }
    this.setData({ isPopupContentEntered: false });
    this._popupContentTimer = setTimeout(function () {
      self._popupContentTimer = null;
      if (!self.data.detailVisible) return;
      self.setData({ isPopupContentEntered: true });
    }, POPUP_CONTENT_ENTER_DELAY_MS);
  },

  handleRequestError: function (error, fallback) {
    if (error && error.discarded) return;
    if (error && auth.isAuthFailure(error.result)) {
      return auth.handleUnauthorized({
        route: '/pages/Document/ReportBrowse/ReportBrowse',
        query: this._authQuery,
        context: error.context,
        isCurrent: function () { return !this._disposed; }.bind(this),
        message: error.message
      });
    }
    var message = normalizeString(error && error.message) || fallback || TEXTS.requestFailed;
    wx.showToast({ title: message.slice(0, 40), icon: 'none' });
  },

  ensureReady: function (force) {
    var self = this;
    var foreground = auth.getForegroundVersion();
    if (self._entryTask && self._entryForeground === foreground) return self._entryTask;
    self._entryForeground = foreground;
    var attempt = self._entryAttempt = (self._entryAttempt || 0) + 1;
    var isCurrent = function () {
      return !self._disposed && self._pageVisible && attempt === self._entryAttempt;
    };
    var task = (async function () {
      var allowed = await auth.ensureAuthorizedPage({
        route: '/pages/Document/ReportBrowse/ReportBrowse',
        query: self._authQuery,
        force: !!force,
        isCurrent: isCurrent,
        onStateChange: function (state) {
          if (isCurrent()) self.setData({ authState: state.status, authMessage: state.msg || '' });
        }
      });
      if (!allowed || !isCurrent()) return false;
      if (self._initialized && !auth.isCurrentSession(self._sessionContext)) {
        return auth.resumeAfterLogin(auth.buildReturnUrl('/pages/Document/ReportBrowse/ReportBrowse', self._authQuery), { isCurrent: isCurrent });
      }
      if (!self._initialized) {
        self._initialized = true;
        self._sessionContext = auth.captureSessionContext();
        self.saveUsedLog();
        self.loadSearchOptions({ silent: true }).catch(function () {});
        self.loadDefaultList().catch(function () {});
      }
      return true;
    }()).finally(function () {
      if (self._entryTask === task) self._entryTask = null;
    });
    self._entryTask = task;
    return task;
  },

  retryAuth: function () {
    return this.ensureReady(true);
  },

  loadSearchOptions: function (options) {
    var opts = options || {};
    var self = this;
    return requestReportApi('/api/Document/GetReportSearchOptions', {}).then(function (result) {
      var data = result.data || {};
      var bus = normalizeOptions(data.bus || data.Bus);
      var bigs = normalizeOptions(data.bigs || data.Bigs);
      var smalls = normalizeOptions(data.smalls || data.Smalls);
      var models = normalizeOptions(data.models || data.Models);
      var requesters = normalizeOptions(data.requesterBys || data.RequesterBys);
      self.setData({
        buOptions: bus,
        bigOptions: bigs,
        smallOptions: smalls,
        modelOptions: models,
        requesterByOptions: requesters,
        filterBuIndex: findOptionIndex(bus, getSelectedOptionValue(self.data.buOptions, self.data.filterBuIndex)),
        filterBigIndex: findOptionIndex(bigs, getSelectedOptionValue(self.data.bigOptions, self.data.filterBigIndex)),
        filterSmallIndex: findOptionIndex(smalls, getSelectedOptionValue(self.data.smallOptions, self.data.filterSmallIndex)),
        filterModelIndex: findOptionIndex(models, getSelectedOptionValue(self.data.modelOptions, self.data.filterModelIndex)),
        filterRequesterByIndex: findOptionIndex(requesters, getSelectedOptionValue(self.data.requesterByOptions, self.data.filterRequesterByIndex))
      });
    }).catch(function (error) {
      if (!opts.silent || auth.isAuthFailure(error && error.result)) {
        self.handleRequestError(error, TEXTS.loadOptionsFailed);
      }
      throw error;
    });
  },

  loadDefaultList: function () {
    return this.loadBrowseList('default', getInitialFilterSnapshot(), DEFAULT_RESULT_TITLE);
  },

  getPagination: function () {
    var self = this;
    if (self._pagination) return self._pagination;
    self._pagination = createPagination({
      pageSize: DEFAULT_PAGE_SIZE,
      fetchPage: function (request) {
        var query = request.query || {};
        var filters = query.filters || getInitialFilterSnapshot();
        return requestReportApi('/api/Document/GetReportBrowseList', {
          mode: query.mode || 'default',
          pageNo: request.pageNo,
          pageSize: request.pageSize,
          filters: {
            keyword: normalizeString(filters.keyword),
            refNo: normalizeString(filters.refNo),
            requesterBy: normalizeString(filters.requesterBy) || DEFAULT_ALL_OPTION,
            customerName: normalizeString(filters.customerName),
            bu: normalizeString(filters.bu) || DEFAULT_ALL_OPTION,
            model: normalizeString(filters.model) || DEFAULT_ALL_OPTION,
            big: normalizeString(filters.big) || DEFAULT_ALL_OPTION,
            small: normalizeString(filters.small) || DEFAULT_ALL_OPTION,
            subject: normalizeString(filters.subject),
            dateFrom: normalizeString(filters.dateFrom),
            dateTo: normalizeString(filters.dateTo)
          }
        }).then(function (result) {
          var data = result.data || {};
          var list = decorateReportList(data.list || data.List || []);
          var totalCount = Number(data.totalCount != null ? data.totalCount : data.TotalCount);
          if (!isFinite(totalCount)) totalCount = request.loadedCount + list.length;
          var pageNo = Number(data.pageNo != null ? data.pageNo : data.PageNo) || request.pageNo;
          var pageSize = Number(data.pageSize != null ? data.pageSize : data.PageSize) || request.pageSize;
          return {
            list: list,
            pageNo: pageNo,
            pageSize: pageSize,
            totalCount: totalCount,
            hasMore: typeof data.hasMore === 'boolean'
              ? data.hasMore
              : (typeof data.HasMore === 'boolean' ? data.HasMore : pageNo * pageSize < totalCount)
          };
        });
      },
      onChange: function (state, event) {
        if (event.type === 'start') {
          self.setData({
            isLoading: !!state.isLoading,
            isLoadingMore: !!state.isLoadingMore,
            listLoadState: event.append ? 'loading' : 'hidden',
            hasListError: false,
            showManyWarning: event.append ? self.data.showManyWarning : false
          });
          return;
        }
        if (event.type === 'success') {
          var query = event.query || {};
          self._activeBrowseMode = query.mode === 'search' ? 'search' : 'default';
          self._activeBrowseFilters = Object.assign({}, query.filters || getInitialFilterSnapshot());
          self.setData({
            listData: state.list || [],
            resultTitle: query.title || (query.mode === 'search' ? SEARCH_RESULT_TITLE : DEFAULT_RESULT_TITLE),
            totalCount: state.totalCount || 0,
            pageNo: state.pageNo || 1,
            pageSize: state.pageSize || DEFAULT_PAGE_SIZE,
            hasMore: !!state.hasMore,
            showManyWarning: (state.totalCount || 0) > WARN_THRESHOLD,
            summaryText: buildSummaryText(state.totalCount || 0),
            isLoading: false,
            isLoadingMore: false,
            hasLoaded: true,
            hasListError: false,
            listLoadState: !(state.list || []).length ? 'hidden' : (!state.hasMore ? 'finished' : 'hidden')
          });
          self.triggerContentEnter(event.isCurrent);
          return;
        }
        if (event.type === 'error') {
          self.setData({
            listData: state.list || [],
            isLoading: false,
            isLoadingMore: false,
            hasLoaded: true,
            hasListError: !event.append,
            listLoadState: event.append ? 'error' : 'hidden'
          });
          if (auth.isAuthFailure(state.error && state.error.result) || (!event.append && event.meta && event.meta.fromFilter)) {
            self.handleRequestError(state.error, TEXTS.loadListFailed);
          }
          return;
        }
        if (event.type === 'discarded') {
          self.setData({ isLoading: false, isLoadingMore: false, listLoadState: 'hidden' });
        }
      }
    });
    return self._pagination;
  },

  loadBrowseList: function (mode, filters, title, options) {
    var query = {
      mode: mode === 'search' ? 'search' : 'default',
      title: title,
      filters: Object.assign({}, filters || getInitialFilterSnapshot())
    };
    var opts = options || {};
    return this.getPagination().reload(query, { silent: !!opts.silent, fromFilter: !!opts.fromFilter });
  },

  retryList: function () {
    if (this.getPagination()) return this.getPagination().retry().catch(function () {});
  },

  collectFilters: function () {
    return {
      keyword: normalizeString(this.data.filterKeyword),
      refNo: normalizeString(this.data.filterRefNo),
      requesterBy: getSelectedOptionValue(this.data.requesterByOptions, this.data.filterRequesterByIndex),
      customerName: normalizeString(this.data.filterCustomerName),
      bu: getSelectedOptionValue(this.data.buOptions, this.data.filterBuIndex),
      model: getSelectedOptionValue(this.data.modelOptions, this.data.filterModelIndex),
      big: getSelectedOptionValue(this.data.bigOptions, this.data.filterBigIndex),
      small: getSelectedOptionValue(this.data.smallOptions, this.data.filterSmallIndex),
      subject: normalizeString(this.data.filterSubject),
      dateFrom: normalizeString(this.data.filterDateFrom),
      dateTo: normalizeString(this.data.filterDateTo)
    };
  },

  applyFilterSnapshot: function (snapshot) {
    var snap = snapshot || getInitialFilterSnapshot();
    this.setData({
      filterKeyword: normalizeString(snap.keyword),
      filterRefNo: normalizeString(snap.refNo),
      filterCustomerName: normalizeString(snap.customerName),
      filterSubject: normalizeString(snap.subject),
      filterDateFrom: normalizeString(snap.dateFrom),
      filterDateTo: normalizeString(snap.dateTo),
      filterRequesterByIndex: findOptionIndex(this.data.requesterByOptions, snap.requesterBy || DEFAULT_ALL_OPTION),
      filterBuIndex: findOptionIndex(this.data.buOptions, snap.bu || DEFAULT_ALL_OPTION),
      filterModelIndex: findOptionIndex(this.data.modelOptions, snap.model || DEFAULT_ALL_OPTION),
      filterBigIndex: findOptionIndex(this.data.bigOptions, snap.big || DEFAULT_ALL_OPTION),
      filterSmallIndex: findOptionIndex(this.data.smallOptions, snap.small || DEFAULT_ALL_OPTION)
    });
  },

  goBack: function () {
    if (this.data.detailVisible) {
      this.closeDetail();
      return;
    }
    if (this.data.filterVisible) {
      this.closeFilter();
      return;
    }
    wx.navigateBack();
  },

  toggleSearchPanel: function () {
    if (this.data.detailVisible) {
      this.closeDetail();
    }
    if (this.data.filterVisible) {
      this.closeFilter();
      return;
    }
    this.openFilter();
  },

  onCardTap: function (e) {
    var index = e && e.currentTarget && e.currentTarget.dataset
      ? Number(e.currentTarget.dataset.index)
      : -1;
    var item = index >= 0 ? (this.data.listData || [])[index] : null;
    if (!item || !item.refNo) return;
    this.openDetail(item.refNo);
  },

  openDetail: function (refNo) {
    var self = this;
    var normalizedRefNo = normalizeString(refNo);
    if (!normalizedRefNo) return;

    if (this.data.filterVisible) {
      this.closeFilter();
    }

    this._activeOverlay = 'detail';
    this.resetDetailDragState();
    this.lockPageScroll();
    this.setData({
      detailVisible: true,
      detailEntered: false,
      detailLoading: true,
      detailLoaded: false,
      isPopupContentEntered: false,
      detailHeaderRefNo: normalizedRefNo,
      detail: emptyDetail(),
      detailRowPairs: [],
      detailPanelStyle: buildFilterPanelStyle(FILTER_HIDDEN_TRANSLATE, FILTER_PANEL_TRANSITION),
      detailBackdropStyle: buildFilterBackdropStyle(0, FILTER_BACKDROP_TRANSITION)
    });

    if (this._detailEnterTimer) clearTimeout(this._detailEnterTimer);
    this._detailEnterTimer = setTimeout(function () {
      self._detailEnterTimer = null;
      self.setData({ detailEntered: true });
      self.setDetailVisualState(FILTER_OPEN_TRANSLATE, FILTER_PANEL_TRANSITION, 1, FILTER_BACKDROP_TRANSITION);
    }, 24);

    var seq = (this._detailRequestSeq || 0) + 1;
    this._detailRequestSeq = seq;

    pageCache.load('/api/Document/GetReportDetail', { refNo: normalizedRefNo }, () => requestReportApi('/api/Document/GetReportDetail', { refNo: normalizedRefNo })).then(function (loaded) {
      if (self._disposed || !pageCache.isCurrent(loaded.token)) return;
      var result = loaded.value;
      if (seq !== self._detailRequestSeq || !self.data.detailVisible) return;
      var detail = normalizeDetail(result.data || {});
      if (!detail.refNo) detail.refNo = normalizedRefNo;
      self.setData({
        detail: detail,
        detailHeaderRefNo: detail.refNo || normalizedRefNo,
        detailRowPairs: buildDetailRowPairs(detail),
        detailLoading: false,
        detailLoaded: true
      });
      self.schedulePopupContentEnter();
    }).catch(function (error) {
      if (error.discarded || self._disposed || seq !== self._detailRequestSeq || !self.data.detailVisible) return;
      self.setData({
        detailLoading: false,
        detailLoaded: false,
        detail: emptyDetail(),
        detailRowPairs: []
      });
      self.schedulePopupContentEnter();
      self.handleRequestError(error, TEXTS.loadDetailFailed);
    });
  },

  closeDetail: function () {
    this._detailRequestSeq = (this._detailRequestSeq || 0) + 1;
    if (!this.data.detailVisible && !this._detailCloseTimer) {
      return false;
    }
    if (this._detailEnterTimer) {
      clearTimeout(this._detailEnterTimer);
      this._detailEnterTimer = null;
    }
    if (this._detailCloseTimer) {
      clearTimeout(this._detailCloseTimer);
      this._detailCloseTimer = null;
    }
    if (this._popupContentTimer) {
      clearTimeout(this._popupContentTimer);
      this._popupContentTimer = null;
    }

    var self = this;
    this.resetDetailDragState();
    this.setData({ detailEntered: false, isPopupContentEntered: false });
    this.setDetailVisualState(FILTER_HIDDEN_TRANSLATE, FILTER_PANEL_TRANSITION, 0, FILTER_BACKDROP_TRANSITION);

    this._detailCloseTimer = setTimeout(function () {
      self._detailCloseTimer = null;
      self._activeOverlay = '';
      self.setData({
        detailVisible: false,
        detailLoading: false,
        detailLoaded: false,
        detailHeaderRefNo: '',
        detail: emptyDetail(),
        detailRowPairs: [],
        detailPanelStyle: buildFilterPanelStyle(FILTER_HIDDEN_TRANSLATE, FILTER_PANEL_TRANSITION),
        detailBackdropStyle: buildFilterBackdropStyle(0, FILTER_BACKDROP_TRANSITION)
      }, function () {
        if (!self.data.filterVisible) {
          self.releasePageScrollLock();
        }
      });
    }, FILTER_ANIMATION_MS);
    return true;
  },

  setDetailVisualState: function (translateY, panelTransition, backdropProgress, backdropTransition) {
    this.setData({
      detailPanelStyle: buildFilterPanelStyle(translateY, panelTransition),
      detailBackdropStyle: buildFilterBackdropStyle(backdropProgress, backdropTransition)
    });
  },

  resetDetailDragState: function () {
    this._detailTouchStartX = 0;
    this._detailTouchStartY = 0;
    this._detailDragOffset = 0;
    this._detailDragging = false;
  },

  handleDetailTouchStart: function (e) {
    var touch = e && e.touches && e.touches[0];
    if (!touch || !this.data.detailVisible) return;
    this._detailTouchStartX = Number(touch.clientX) || 0;
    this._detailTouchStartY = Number(touch.clientY) || 0;
    this._detailDragOffset = 0;
    this._detailDragging = true;
    this.setDetailVisualState(0, 'none', 1, 'none');
  },

  handleDetailTouchMove: function (e) {
    if (!this._detailDragging) return;
    var touch = e && e.touches && e.touches[0];
    if (!touch) return;
    var deltaY = (Number(touch.clientY) || 0) - (Number(this._detailTouchStartY) || 0);
    var offset = Math.max(0, deltaY);
    this._detailDragOffset = offset;
    this.setDetailVisualState(offset, 'none', getFilterBackdropProgress(offset), 'none');
  },

  handleDetailTouchEnd: function (e) {
    if (!this._detailDragging) return;
    var touch = e && e.changedTouches && e.changedTouches[0];
    var startX = this._detailTouchStartX;
    var startY = this._detailTouchStartY;
    var offset = this._detailDragOffset || 0;
    this.resetDetailDragState();

    if (!touch || (!startX && !startY)) {
      this.setDetailVisualState(0, FILTER_REBOUND_TRANSITION, 1, FILTER_BACKDROP_REBOUND_TRANSITION);
      return;
    }

    var deltaX = (Number(touch.clientX) || 0) - startX;
    var deltaY = (Number(touch.clientY) || 0) - startY;
    if (shouldCloseFilter(deltaX, deltaY)) {
      if (this.closeDetail() === false) {
        this.setDetailVisualState(0, FILTER_REBOUND_TRANSITION, 1, FILTER_BACKDROP_REBOUND_TRANSITION);
      }
      return;
    }

    if (offset > 0) {
      this.setDetailVisualState(0, FILTER_REBOUND_TRANSITION, 1, FILTER_BACKDROP_REBOUND_TRANSITION);
      return;
    }

    this.setDetailVisualState(0, FILTER_PANEL_TRANSITION, 1, FILTER_BACKDROP_TRANSITION);
  },

  handleDetailTouchCancel: function (e) {
    this.handleDetailTouchEnd(e);
  },

  onAttachTap: function (e) {
    var index = e && e.currentTarget && e.currentTarget.dataset
      ? Number(e.currentTarget.dataset.index)
      : -1;
    var file = index >= 0 && this.data.detail && this.data.detail.attachments
      ? this.data.detail.attachments[index]
      : null;
    if (!file) return;
    this.openAttachment(file);
  },

  openAttachment: function (file) {
    var self = this;
    var location = normalizeString(file && file.location);
    var articleId = normalizeString(file && file.id);
    var refNo = normalizeString(this.data.detail && this.data.detail.refNo);

    // 对齐旧页：阅览日志成功后才允许打开附件。
    if (!articleId) {
      wx.showToast({ title: TEXTS.attachReadFailed, icon: 'none' });
      return;
    }
    requestReportApi('/api/Document/MarkReportAttachRead', {
      articleId: articleId,
      refNo: refNo
    }).then(function () {
      self.openLocation(location, file);
    }).catch(function (error) {
      self.handleRequestError(error, TEXTS.attachReadFailed);
    });
  },

  openLocation: function (location, attachment) {
    var self = this;
    var url = buildResourceUrl(location);
    if (!url) {
      wx.showToast({ title: TEXTS.fileUnavailable, icon: 'none' });
      return;
    }

    wx.showLoading({ title: TEXTS.downloading, mask: true });
    downloads.downloadFile({
      isCurrent: () => !this._disposed,
      url: url,
      timeout: OPEN_FILE_TIMEOUT_MS,
      success: function (res) {
        wx.hideLoading();
        if (res.statusCode < 200 || res.statusCode >= 300 || !res.tempFilePath) {
          self.copyLinkFallback(url, TEXTS.openFailed + ' (' + (res.statusCode || '') + ')');
          return;
        }
        if (isImageAttachment(attachment || {})) {
          wx.previewImage({
            current: res.tempFilePath,
            urls: [res.tempFilePath],
            fail: function () { self.copyLinkFallback(url, TEXTS.openFailedCopy); }
          });
          return;
        }
        var fileType = openDocumentFileType(url, attachment && attachment.fileType);
        var openOpts = {
          filePath: res.tempFilePath,
          showMenu: true,
          fail: function () {
            self.copyLinkFallback(url, TEXTS.openFailedCopy);
          }
        };
        if (fileType) openOpts.fileType = fileType;
        wx.openDocument(openOpts);
      },
      fail: function () {
        wx.hideLoading();
        self.copyLinkFallback(url, TEXTS.openFailedCopy);
      }
    });
  },

  copyLinkFallback: function (url, toastTitle) {
    wx.setClipboardData({
      data: url,
      success: function () {
        wx.showToast({ title: toastTitle || TEXTS.linkCopied, icon: 'none' });
      },
      fail: function () {
        wx.showToast({ title: TEXTS.openFailed, icon: 'none' });
      }
    });
  },

  lockPageScroll: function () {
    this._pageLockScrollTop = Math.max(0, Number(this._pageScrollTop) || 0);
    var lockStyle = buildPageLockStyle();
    if (this.data.pageLockStyle === lockStyle && !this.data.pageContentLockStyle) {
      return;
    }
    this.setData({
      pageLockStyle: lockStyle,
      pageContentLockStyle: ''
    });
  },

  restorePageScroll: function (scrollTop) {
    var targetTop = Math.max(0, Number(scrollTop != null ? scrollTop : this._pageLockScrollTop) || 0);
    wx.nextTick(function () {
      wx.pageScrollTo({
        scrollTop: targetTop,
        duration: 0
      });
    });
  },

  releasePageScrollLock: function () {
    var self = this;
    var restoreTop = Math.max(0, Number(this._pageLockScrollTop) || 0);
    this.setData({
      pageLockStyle: '',
      pageContentLockStyle: ''
    }, function () {
      self.restorePageScroll(restoreTop);
    });
  },

  resetFilterDragState: function () {
    this._filterTouchStartX = 0;
    this._filterTouchStartY = 0;
    this._filterDragOffset = 0;
    this._filterDragging = false;
  },

  setFilterVisualState: function (translateY, panelTransition, backdropProgress, backdropTransition) {
    this.setData({
      filterPanelStyle: buildFilterPanelStyle(translateY, panelTransition),
      filterBackdropStyle: buildFilterBackdropStyle(backdropProgress, backdropTransition)
    });
  },

  openFilter: function () {
    if (this._filterCloseTimer) {
      clearTimeout(this._filterCloseTimer);
      this._filterCloseTimer = null;
    }
    if (this._filterEnterTimer) {
      clearTimeout(this._filterEnterTimer);
      this._filterEnterTimer = null;
    }

    var hasActiveFilters = !!(this._activeBrowseFilters && this._activeBrowseMode === 'search');
    var activeFilters = hasActiveFilters
      ? this._activeBrowseFilters
      : getInitialFilterSnapshot();
    this.applyFilterSnapshot(activeFilters);
    this.resetFilterDragState();
    this._activeOverlay = 'filter';
    this.lockPageScroll();
    this.setData({
      filterVisible: true,
      filterEntered: false,
      filterPanelStyle: buildFilterPanelStyle(FILTER_HIDDEN_TRANSLATE, FILTER_PANEL_TRANSITION),
      filterBackdropStyle: buildFilterBackdropStyle(0, FILTER_BACKDROP_TRANSITION)
    });

    var self = this;
    this._filterEnterTimer = setTimeout(function () {
      self._filterEnterTimer = null;
      self.setData({ filterEntered: true });
      self.setFilterVisualState(FILTER_OPEN_TRANSLATE, FILTER_PANEL_TRANSITION, 1, FILTER_BACKDROP_TRANSITION);
    }, 24);
  },

  closeFilter: function () {
    if (!this.data.filterVisible && !this._filterCloseTimer) {
      return false;
    }
    if (this._filterEnterTimer) {
      clearTimeout(this._filterEnterTimer);
      this._filterEnterTimer = null;
    }
    if (this._filterCloseTimer) {
      clearTimeout(this._filterCloseTimer);
      this._filterCloseTimer = null;
    }

    var self = this;
    this.resetFilterDragState();
    this.setData({ filterEntered: false });
    this.setFilterVisualState(FILTER_HIDDEN_TRANSLATE, FILTER_PANEL_TRANSITION, 0, FILTER_BACKDROP_TRANSITION);

    this._filterCloseTimer = setTimeout(function () {
      self._filterCloseTimer = null;
      if (self._activeOverlay === 'filter') self._activeOverlay = '';
      self.setData({
        filterVisible: false,
        filterPanelStyle: buildFilterPanelStyle(FILTER_HIDDEN_TRANSLATE, FILTER_PANEL_TRANSITION),
        filterBackdropStyle: buildFilterBackdropStyle(0, FILTER_BACKDROP_TRANSITION)
      }, function () {
        if (!self.data.detailVisible) {
          self.releasePageScrollLock();
        }
      });
    }, FILTER_ANIMATION_MS);
    return true;
  },

  handleFilterTouchStart: function (e) {
    var touch = e && e.touches && e.touches[0];
    if (!touch || !this.data.filterVisible) return;
    this._filterTouchStartX = Number(touch.clientX) || 0;
    this._filterTouchStartY = Number(touch.clientY) || 0;
    this._filterDragOffset = 0;
    this._filterDragging = true;
    this.setFilterVisualState(0, 'none', 1, 'none');
  },

  handleFilterTouchMove: function (e) {
    if (!this._filterDragging) return;
    var touch = e && e.touches && e.touches[0];
    if (!touch) return;
    var deltaY = (Number(touch.clientY) || 0) - (Number(this._filterTouchStartY) || 0);
    var offset = Math.max(0, deltaY);
    this._filterDragOffset = offset;
    this.setFilterVisualState(offset, 'none', getFilterBackdropProgress(offset), 'none');
  },

  handleFilterTouchEnd: function (e) {
    if (!this._filterDragging) return;
    var touch = e && e.changedTouches && e.changedTouches[0];
    var startX = this._filterTouchStartX;
    var startY = this._filterTouchStartY;
    var offset = this._filterDragOffset || 0;
    this.resetFilterDragState();

    if (!touch || (!startX && !startY)) {
      this.setFilterVisualState(0, FILTER_REBOUND_TRANSITION, 1, FILTER_BACKDROP_REBOUND_TRANSITION);
      return;
    }

    var deltaX = (Number(touch.clientX) || 0) - startX;
    var deltaY = (Number(touch.clientY) || 0) - startY;
    if (shouldCloseFilter(deltaX, deltaY)) {
      if (this.closeFilter() === false) {
        this.setFilterVisualState(0, FILTER_REBOUND_TRANSITION, 1, FILTER_BACKDROP_REBOUND_TRANSITION);
      }
      return;
    }

    if (offset > 0) {
      this.setFilterVisualState(0, FILTER_REBOUND_TRANSITION, 1, FILTER_BACKDROP_REBOUND_TRANSITION);
      return;
    }

    this.setFilterVisualState(0, FILTER_PANEL_TRANSITION, 1, FILTER_BACKDROP_TRANSITION);
  },

  handleFilterTouchCancel: function (e) {
    this.handleFilterTouchEnd(e);
  },

  onFilterKeywordInput: function (e) {
    this.setData({ filterKeyword: e.detail.value || '' });
  },
  onFilterRefNoInput: function (e) {
    this.setData({ filterRefNo: e.detail.value || '' });
  },
  onFilterCustomerNameInput: function (e) {
    this.setData({ filterCustomerName: e.detail.value || '' });
  },
  onFilterSubjectInput: function (e) {
    this.setData({ filterSubject: e.detail.value || '' });
  },
  onFilterRequesterByChange: function (e) {
    this.setData({ filterRequesterByIndex: Number(e.detail.value) || 0 });
  },
  onFilterBuChange: function (e) {
    this.setData({ filterBuIndex: Number(e.detail.value) || 0 });
  },
  onFilterModelChange: function (e) {
    this.setData({ filterModelIndex: Number(e.detail.value) || 0 });
  },
  onFilterBigChange: function (e) {
    this.setData({ filterBigIndex: Number(e.detail.value) || 0 });
  },
  onFilterSmallChange: function (e) {
    this.setData({ filterSmallIndex: Number(e.detail.value) || 0 });
  },
  onFilterDateFromChange: function (e) {
    this.setData({ filterDateFrom: e.detail.value || '' });
  },
  onFilterDateToChange: function (e) {
    this.setData({ filterDateTo: e.detail.value || '' });
  },

  clearFilterInput: function (e) {
    var field = e && e.currentTarget && e.currentTarget.dataset
      ? normalizeString(e.currentTarget.dataset.field)
      : '';
    if (!field) return;
    var nextData = {};
    nextData[field] = '';
    this.setData(nextData);
  },

  submitFilter: function () {
    var self = this;
    this.loadBrowseList('search', this.collectFilters(), SEARCH_RESULT_TITLE, { fromFilter: true }).then(function () {
      self.closeFilter();
      wx.showToast({ title: TEXTS.filterApplied, icon: 'none' });
    }).catch(function () {
      // 失败时抽屉保持打开
    });
  },

  resetFilter: function () {
    this.applyFilterSnapshot(getInitialFilterSnapshot());
  },

  noopTap: function () {},

  getOpenOverlayClosers: function () {
    var list = [];
    var self = this;
    // 详情优先于搜索
    if (self.data.detailVisible && typeof self.closeDetail === 'function') {
      list.push(function () { self.closeDetail(); });
    }
    if (self.data.filterVisible && typeof self.closeFilter === 'function') {
      list.push(function () { self.closeFilter(); });
    }
    return list;
  }
}, {"title":"维修报告","customNavigation":true}));
