const downloads = require('../../../utils/cache/downloads');
'use strict';

// 公司文献查询页（对齐 document/DocumentBrowse.html）
var auth = require('../../../utils/auth');
var createPagination = require('../../../utils/pagination').createPagination;
var avatar = require('../../../utils/avatar');
var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

var PAGE_TITLE = '公司文献';
var SECTION_TITLE = '公司文献';
var DEFAULT_RESULT_TITLE = '最近更新';
var SEARCH_RESULT_TITLE = '查询结果';
var FILTER_TITLE = '公司文献查询';
var DEFAULT_ALL_OPTION = 'All';
var USED_LOG_PAGE = '/pages/Document/CompanyDocumentBrowse/CompanyDocumentBrowse';
var REQUEST_TIMEOUT_MS = 20000;
var OPEN_FILE_TIMEOUT_MS = 45000;
var ENTER_DELAY_MS = 80;
var SKELETON_ROWS = [0, 1, 2];
var DEFAULT_PAGE_SIZE = 20;
var WARN_THRESHOLD = 100;

var TYPE_OPTIONS = [
  { value: 'All', label: '全部' },
  { value: 'Rule', label: '规章制度' },
  { value: 'ISO', label: '质量认证' },
  { value: 'Law', label: '法律法规' },
  { value: 'Sample', label: '单据样本' },
  { value: 'Other', label: '其它' }
];
var STATUS_OPTIONS = [
  { value: 'All', label: '全部' },
  { value: 'Normal', label: '正常' },
  { value: 'Lose', label: '失效' },
  { value: 'Cancel', label: '作废' }
];
var DATE_FIELD_OPTIONS = [
  { value: 'issueDate', label: '颁布日期' },
  { value: 'effectiveDate', label: '生效日期' },
  { value: 'expiryDate', label: '失效日期' },
  { value: 'uploadTime', label: '录入日期' }
];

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
  sectionTitle: SECTION_TITLE,
  filterTitle: FILTER_TITLE,
  cardType: '文献类别',
  cardStatus: '文献状态',
  cardIssueDate: '颁布日期',
  cardEffectiveDate: '生效日期',
  cardCompany: '所属公司',
  cardDetail: '描述',
  cardRemark: '备注',
  emptyText: '未查询到相关记录',
  emptyHint: '请调整条件后重新查询',
  warnManyText: '查询结果超过100条，建议缩小查询范围',
  loadingMore: '加载中...',
  loadFailed: '加载失败',
  retryHint: '请检查网络后重试',
  retryAction: '重试刷新',
  noMoreData: '没有更多了',
  filterName: '文献名称',
  filterType: '文献类别',
  filterStatus: '状态',
  filterDateField: '日期字段',
  filterDateFrom: '开始日期',
  filterDateTo: '结束日期',
  filterKeywords: '关键字',
  namePlaceholder: '输入文献名称',
  keywordsPlaceholder: '输入名称、编号、类别或描述',
  selectDate: '选择日期',
  reset: '重置',
  submit: '查询',
  countPrefix: '共 ',
  countSuffix: ' 条',
  missingApiBaseUrl: '未配置服务地址',
  missingSession: '登录状态已失效',
  invalidResponse: '服务返回格式不正确',
  htmlResponse: '服务端返回了错误页面',
  requestFailed: '请求失败',
  loadListFailed: '加载公司文献失败',
  filterApplied: '已应用搜索条件',
  fileUnavailable: '文件地址暂不可用',
  downloading: '打开中',
  openFailed: '打开文件失败',
  openFailedCopy: '无法直接打开，已复制链接',
  linkCopied: '链接已复制',
  tooManyDefault: '查询结果较多，建议应用搜索条件'
};

function normalizeString(value) {
  return String(value == null ? '' : value).trim();
}

function getNavLayout() {
  var fallback = { statusBarHeight: 20, gap: 6, sideInset: 12, capsuleWidth: 88, capsuleHeight: 32 };
  try {
    var menuBtn = typeof wx.getMenuButtonBoundingClientRect === 'function'
      ? wx.getMenuButtonBoundingClientRect()
      : null;
    // 布局信息：getWindowInfo / getAppBaseInfo（微信新 API）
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

function findOptionIndex(options, value) {
  var normalizedValue = normalizeString(value);
  var index = (options || []).findIndex(function (item) {
    return normalizeString(item && item.value) === normalizedValue;
  });
  return index >= 0 ? index : 0;
}

function getSelectedOptionValue(options, index) {
  var list = Array.isArray(options) && options.length
    ? options
    : [{ value: DEFAULT_ALL_OPTION, label: '全部' }];
  return normalizeString(list[index] && list[index].value) || DEFAULT_ALL_OPTION;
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

function buildFixedPageLockStyle(scrollTop) {
  var normalizedTop = Math.max(0, Number(scrollTop) || 0);
  return 'overflow:hidden;height:100vh;position:fixed;left:0;right:0;top:-' + normalizedTop + 'px;width:100%;';
}

function getFilterBackdropProgress(offset) {
  return 1 - clampFilterProgress((Number(offset) || 0) / FILTER_PROGRESS_DISTANCE);
}

function shouldCloseFilter(deltaX, deltaY) {
  return deltaY > FILTER_CLOSE_THRESHOLD && Math.abs(deltaY) > Math.abs(deltaX) * FILTER_VERTICAL_RATIO;
}

function requestCompanyDocumentApi(path, data) {
  var apiBaseUrl = avatar.getApiBaseUrl();
  var sessionId = auth.getSessionId();
  if (!apiBaseUrl) return Promise.reject(new Error(TEXTS.missingApiBaseUrl));
  if (!sessionId) return Promise.reject(new Error(TEXTS.missingSession));

  return new Promise(function (resolve, reject) {
    wx.request({
      url: avatar.joinApiUrl(path, apiBaseUrl),
      method: 'POST',
      timeout: REQUEST_TIMEOUT_MS,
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

function decorateCompanyDocumentList(list) {
  return (Array.isArray(list) ? list : []).map(function (item, index) {
    var fileId = normalizeString(item.fileId || item.FileId || item.FileID);
    var fileType = normalizeString(item.fileType || item.FileType);
    var fileName = normalizeString(item.fileName || item.FileName);
    var displayName = normalizeString(item.displayName || item.DisplayName);
    var status = normalizeString(item.status || item.Status) || 'Normal';
    var issueDate = normalizeString(item.issueDate || item.IssueDate);
    var effectiveDate = normalizeString(item.effectiveDate || item.EffectiveDate);
    var location = normalizeString(item.location || item.Location);
    var id = normalizeString(item.id || item.Id || item.ID) || ('company-document-' + index + '-' + fileId);
    var typeOption = TYPE_OPTIONS.find(function (option) { return option.value === fileType; });
    var statusOption = STATUS_OPTIONS.find(function (option) { return option.value === status; });
    var titleText = [fileId, displayName || fileName].filter(Boolean).join('--');
    return {
      id: id,
      fileId: fileId,
      fileType: fileType,
      fileTypeText: typeOption ? typeOption.label : (fileType || '—'),
      fileName: fileName,
      displayName: displayName,
      status: status,
      statusText: statusOption ? statusOption.label : status,
      statusTone: status === 'Cancel' ? 'is-cancel' : (status === 'Lose' ? 'is-lose' : 'is-normal'),
      issueDate: issueDate,
      effectiveDate: effectiveDate,
      location: location,
      company: normalizeString(item.company || item.Company),
      detail: normalizeString(item.detail || item.Detail),
      remark: normalizeString(item.remark || item.Remark),
      titleText: titleText || '—'
    };
  });
}

function buildResourceUrl(resourcePath) {
  var normalizedPath = normalizeString(resourcePath);
  if (!normalizedPath) return '';
  var joinedUrl = avatar.joinApiUrl(normalizedPath, avatar.getApiBaseUrl());
  return encodeURI(joinedUrl);
}

function openDocumentFileType(url) {
  var path = normalizeString(url).split('?')[0].toLowerCase();
  if (path.indexOf('.pdf') >= 0) return 'pdf';
  if (path.indexOf('.docx') >= 0) return 'doc';
  if (path.indexOf('.doc') >= 0) return 'doc';
  if (path.indexOf('.xlsx') >= 0) return 'xls';
  if (path.indexOf('.xls') >= 0) return 'xls';
  if (path.indexOf('.pptx') >= 0) return 'ppt';
  if (path.indexOf('.ppt') >= 0) return 'ppt';
  return undefined;
}

function getInitialFilterSnapshot() {
  return {
    name: '',
    type: DEFAULT_ALL_OPTION,
    status: 'Normal',
    dateField: 'issueDate',
    dateFrom: '',
    dateTo: '',
    keywords: ''
  };
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  behaviors: [overlayBackIntercept],

  data: {
    texts: TEXTS,
    pageTitle: PAGE_TITLE,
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
    hasListError: false,
    listLoadState: 'hidden',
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
    filterName: '',
    filterKeywords: '',
    filterDateFrom: '',
    filterDateTo: '',
    filterTypeIndex: 0,
    filterStatusIndex: 1,
    filterDateFieldIndex: 0,
    typeOptions: TYPE_OPTIONS,
    statusOptions: STATUS_OPTIONS,
    dateFieldOptions: DATE_FIELD_OPTIONS
  },

  onLoad: function () {
    this._disposed = false;
    this._pagination = null;
    this._activeBrowseMode = 'default';
    this._activeBrowseFilters = getInitialFilterSnapshot();
    this._pageScrollTop = 0;
    this._pageLockScrollTop = 0;
    this.syncNavLayout();
    this.setData({ isLoading: true, hasLoaded: false });
    this.saveUsedLog();
    this.loadDefaultList();
  },

  onShow: function () {
    this.syncNavLayout();
  },

  onPageScroll: function (e) {
    this._pageScrollTop = Math.max(0, Number(e && e.scrollTop) || 0);
  },

  onReachBottom: function () {
    if (this.data.filterVisible) return;
    return this.getPagination().loadMore();
  },

  onUnload: function () {
    this._disposed = true;
    if (this._pagination) this._pagination.dispose();
    if (this._filterEnterTimer) clearTimeout(this._filterEnterTimer);
    if (this._filterCloseTimer) clearTimeout(this._filterCloseTimer);
    if (this._enterTimer) clearTimeout(this._enterTimer);
  },

  syncNavLayout: function () {
    var layout = getNavLayout();
    this.setData(layout);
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

  handleRequestError: function (error, fallback) {
    if (this._disposed || (error && error.discarded)) return;
    if (auth.isAuthFailure(error && error.result)) {
      return auth.handleUnauthorized({
        route: '/pages/Document/CompanyDocumentBrowse/CompanyDocumentBrowse',
        query: this._authQuery, context: error.context,
        isCurrent: function () { return !this._disposed; }.bind(this), message: error.message
      });
    }
    var message = normalizeString(error && error.message) || fallback || TEXTS.requestFailed;
    wx.showToast({ title: message.slice(0, 40), icon: 'none' });
  },

  /**
   * 对齐旧 UntitledTQ.Uselog。登录人由后端 session 解析，设备字段来自小程序系统信息。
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
      device.platform = normalizeString(info.platform) || 'miniprogram';
      device.width = info.screenWidth != null ? String(info.screenWidth) : '';
      device.height = info.screenHeight != null ? String(info.screenHeight) : '';
      device.mobile = [brand, model].filter(Boolean).join(' ');
      device.phone = model;
      device.os = normalizeString(info.system);
    } catch (e) {
      // 设备信息失败不影响公司文献查询。
    }

    return requestCompanyDocumentApi('/api/Document/SaveUsedlog', {
      page: USED_LOG_PAGE,
      platform: device.platform,
      width: device.width,
      height: device.height,
      mobile: device.mobile,
      phone: device.phone,
      os: device.os,
      tablet: device.tablet
    }).catch(function () {
      // 使用日志失败按旧只读页面语义静默处理。
    });
  },

  loadDefaultList: function () {
    return this.fetchBrowseList('default', getInitialFilterSnapshot(), DEFAULT_RESULT_TITLE, {
      pageNo: 1,
      pageSize: DEFAULT_PAGE_SIZE,
      append: false
    });
  },

  // 与 FSMBrowse 一致：公共工具持有查询快照，页面只处理业务字段与展示。
  getPagination: function () {
    var self = this;
    if (this._pagination) return this._pagination;
    this._pagination = createPagination({
      pageSize: DEFAULT_PAGE_SIZE,
      fetchPage: function (request) {
        var filters = request.query.filters || getInitialFilterSnapshot();
        return requestCompanyDocumentApi('/api/Document/GetCompanyDocumentBrowseList', {
          mode: request.query.mode,
          pageNo: request.pageNo,
          pageSize: request.pageSize,
          filters: {
            name: normalizeString(filters.name),
            type: normalizeString(filters.type) || DEFAULT_ALL_OPTION,
            status: normalizeString(filters.status) || 'Normal',
            dateField: normalizeString(filters.dateField) || 'issueDate',
            dateFrom: normalizeString(filters.dateFrom),
            dateTo: normalizeString(filters.dateTo),
            keywords: normalizeString(filters.keywords)
          }
        }).then(function (result) {
          var data = result.data || {};
          var list = data.list || data.List || [];
          if (!Array.isArray(list)) throw new Error(TEXTS.invalidResponse);
          var totalCount = Number(data.totalCount != null ? data.totalCount : data.TotalCount);
          if (!isFinite(totalCount)) totalCount = request.loadedCount + list.length;
          var pageNo = Number(data.pageNo != null ? data.pageNo : data.PageNo) || request.pageNo;
          var pageSize = Number(data.pageSize != null ? data.pageSize : data.PageSize) || request.pageSize;
          // 文案只进入本轮 meta；迟到响应不改其它查询的页面状态。
          Object.assign(request.meta.responseInfo, {
            resultTitle: normalizeString(data.resultTitle || data.ResultTitle) || SEARCH_RESULT_TITLE,
            warnMany: !!(data.warnMany || data.WarnMany)
          });
          return {
            list: list, totalCount: totalCount, pageNo: pageNo, pageSize: pageSize,
            hasMore: typeof data.hasMore === 'boolean' ? data.hasMore
              : (typeof data.HasMore === 'boolean' ? data.HasMore : pageNo * pageSize < totalCount)
          };
        });
      },
      onChange: function (state, event) {
        if (event.type === 'start') {
          self.setData({
            isLoading: state.isLoading, isLoadingMore: state.isLoadingMore,
            hasListError: state.errorPhase === 'reload',
            listLoadState: event.append && state.list.length ? 'loading' : 'hidden'
          });
          return;
        }
        if (event.type === 'discarded') {
          self.setData({ isLoading: false, isLoadingMore: false, listLoadState: 'hidden' });
          return;
        }
        var failed = state.errorPhase === 'reload';
        self._activeBrowseMode = event.query.mode;
        self._activeBrowseFilters = Object.assign({}, event.query.filters);
        self.setData({
          listData: decorateCompanyDocumentList(state.list),
          totalCount: state.totalCount, pageNo: state.pageNo, pageSize: state.pageSize,
          hasMore: state.hasMore, isLoading: false, isLoadingMore: false,
          hasLoaded: true, isEntered: true, hasListError: failed,
          showManyWarning: state.totalCount > WARN_THRESHOLD || (!failed && !!event.meta.responseInfo.warnMany),
          summaryText: buildSummaryText(state.totalCount),
          resultTitle: event.meta.responseInfo.resultTitle || SEARCH_RESULT_TITLE,
          emptyTitle: failed ? TEXTS.loadFailed : TEXTS.emptyText,
          emptyHint: failed ? TEXTS.retryHint : TEXTS.emptyHint,
          listLoadState: !state.list.length ? 'hidden'
            : (state.errorPhase === 'more' ? 'error' : (!state.hasMore ? 'finished' : 'hidden'))
        });
        if (event.type === 'error' && (auth.isAuthFailure(state.error && state.error.result)
          || (!event.append && event.meta.fromFilter))) {
          // 本页查询失败保留抽屉，仍提示错误，避免重试空态被抽屉遮挡。
          self.handleRequestError(state.error, TEXTS.loadListFailed);
        }
        if (event.type === 'success' && !event.append && event.meta.fromFilter) {
          self.closeFilter();
          wx.showToast({ title: TEXTS.filterApplied, icon: 'none' });
        }
      }
    });
    return this._pagination;
  },

  fetchBrowseList: function (mode, filters, title, options) {
    var opts = options || {};
    if (opts.append) return this.getPagination().loadMore();
    return this.getPagination().reload({
      mode: mode === 'search' ? 'search' : 'default', title: title,
      filters: Object.assign({}, filters || getInitialFilterSnapshot())
    }, { fromFilter: !!opts.fromFilter, responseInfo: {} });
  },

  retryList: function () {
    return this.getPagination().retry();
  },

  collectFilters: function () {
    return {
      name: normalizeString(this.data.filterName),
      type: getSelectedOptionValue(this.data.typeOptions, this.data.filterTypeIndex),
      status: getSelectedOptionValue(this.data.statusOptions, this.data.filterStatusIndex),
      dateField: getSelectedOptionValue(this.data.dateFieldOptions, this.data.filterDateFieldIndex),
      dateFrom: normalizeString(this.data.filterDateFrom),
      dateTo: normalizeString(this.data.filterDateTo),
      keywords: normalizeString(this.data.filterKeywords)
    };
  },

  applyFilterSnapshot: function (snapshot) {
    var snap = snapshot || getInitialFilterSnapshot();
    this.setData({
      filterName: normalizeString(snap.name),
      filterKeywords: normalizeString(snap.keywords),
      filterDateFrom: normalizeString(snap.dateFrom),
      filterDateTo: normalizeString(snap.dateTo),
      filterTypeIndex: findOptionIndex(this.data.typeOptions, snap.type || DEFAULT_ALL_OPTION),
      filterStatusIndex: findOptionIndex(this.data.statusOptions, snap.status || 'Normal'),
      filterDateFieldIndex: findOptionIndex(this.data.dateFieldOptions, snap.dateField || 'issueDate')
    });
  },

  goBack: function () {
    if (this.data.filterVisible) {
      this.closeFilter();
      return;
    }
    wx.navigateBack();
  },

  toggleSearchPanel: function () {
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
    if (!item) return;
    this.openLocation(item.location);
  },

  openLocation: function (location) {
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
        var fileType = openDocumentFileType(url);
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
    var lockStyle = buildFixedPageLockStyle(this._pageLockScrollTop);
    if (this.data.pageLockStyle === lockStyle && this.data.pageContentLockStyle === lockStyle) {
      return;
    }
    this.setData({
      pageLockStyle: lockStyle,
      pageContentLockStyle: lockStyle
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
      self.setData({
        filterVisible: false,
        filterPanelStyle: buildFilterPanelStyle(FILTER_HIDDEN_TRANSLATE, FILTER_PANEL_TRANSITION),
        filterBackdropStyle: buildFilterBackdropStyle(0, FILTER_BACKDROP_TRANSITION)
      }, function () {
        self.releasePageScrollLock();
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

  onFilterNameInput: function (e) {
    this.setData({ filterName: e.detail.value || '' });
  },
  onFilterKeywordsInput: function (e) {
    this.setData({ filterKeywords: e.detail.value || '' });
  },
  onFilterTypeChange: function (e) {
    this.setData({ filterTypeIndex: Number(e.detail.value) || 0 });
  },
  onFilterStatusChange: function (e) {
    this.setData({ filterStatusIndex: Number(e.detail.value) || 0 });
  },
  onFilterDateFieldChange: function (e) {
    this.setData({ filterDateFieldIndex: Number(e.detail.value) || 0 });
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
    return this.fetchBrowseList('search', this.collectFilters(), SEARCH_RESULT_TITLE, { fromFilter: true });
  },

  resetFilter: function () {
    this.applyFilterSnapshot(getInitialFilterSnapshot());
  },

  noopTap: function () {},

  getOpenOverlayClosers: function () {
    var list = [];
    var self = this;
    if (self.data.filterVisible && typeof self.closeFilter === 'function') {
      list.push(function () { self.closeFilter(); });
    }
    return list;
  }
}, {"title":"公司文献","customNavigation":true}));
