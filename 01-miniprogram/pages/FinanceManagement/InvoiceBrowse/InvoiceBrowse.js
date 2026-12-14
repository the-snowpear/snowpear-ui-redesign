'use strict';

var auth = require('../../../utils/auth');
var common = require('../../Apply/quickapply/common');
var avatar = require('../../../utils/avatar');
var cache = require('../../../utils/cache/index');
var locationStore = require('../../../utils/location');
var downloads = require('../../../utils/cache/downloads');
var createPagination = require('../../../utils/pagination').createPagination;

var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

var DEFAULT_ALL = 'All';
var DEFAULT_PAGE_SIZE = 20;
var USED_LOG_PAGE = '/TQM/finance/InvoiceBrowse.html';
var ENTER_DELAY_MS = 80;
var DRAWER_OPEN_DELAY_MS = 24;
var DRAWER_ANIMATION_MS = 320;
var DRAWER_REBOUND_MS = 220;
var DRAWER_CLOSE_THRESHOLD = 72;
var DRAWER_PROGRESS_DISTANCE = DRAWER_CLOSE_THRESHOLD * 3;
var DRAWER_PANEL_TRANSITION = 'transform ' + DRAWER_ANIMATION_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var DRAWER_REBOUND_TRANSITION = 'transform ' + DRAWER_REBOUND_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var DRAWER_BACKDROP_TRANSITION = 'background ' + DRAWER_ANIMATION_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter ' + DRAWER_ANIMATION_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1), -webkit-backdrop-filter ' + DRAWER_ANIMATION_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var DRAWER_BACKDROP_REBOUND_TRANSITION = 'background ' + DRAWER_REBOUND_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter ' + DRAWER_REBOUND_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1), -webkit-backdrop-filter ' + DRAWER_REBOUND_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1)';
// 旧页查询到超过 100 条时 alert 提醒收窄条件（InvoiceBrowse.html:497-500）
var MANY_RESULT_THRESHOLD = 100;
// 旧页允许上传的附件类型：pdf 或图像（InvoiceBrowse.html fileUp）
var UPLOAD_FILE_EXTENSIONS = ['pdf', 'jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'svg'];
var IMAGE_EXTENSIONS = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'svg'];
var REQUEST_ENDPOINTS = {
  list: '/api/FinanceManagement/GetEInvoiceBrowseList',
  options: '/api/FinanceManagement/GetEInvoiceSearchOptions',
  detail: '/api/FinanceManagement/GetEInvoiceDetail',
  save: '/api/FinanceManagement/SaveEInvoice',
  checkNo: '/api/FinanceManagement/CheckEInvoiceNo',
  upload: '/api/FinanceManagement/UploadEInvoiceAttachment'
};

var TEXTS = {
  pageTitle: '数电发票',
  resultTitle: '数电发票最近新增',
  searchResultTitle: '数电发票查询结果',
  filterTitle: '筛选条件',
  keywordLabel: '关键字',
  keywordPlaceholder: '搜索发票号码、代码、所属、购买方、备注',
  invoiceNoLabel: '发票号码',
  invoiceNoPlaceholder: '输入发票号码',
  invoiceCodeLabel: '发票代码',
  invoiceCodePlaceholder: '输入发票代码',
  invoiceTypeLabel: '发票类别',
  statusLabel: '发票状态',
  dateFromLabel: '开票日期 从',
  dateToLabel: '开票日期 至',
  selectDate: '选择日期',
  defaultQuery: '默认查询',
  submit: '查询',
  countPrefix: '共 ',
  countSuffix: ' 条记录',
  amountLabel: '发票金额',
  dateLabel: '开票日期',
  ownerLabel: '发票所属',
  purchaserLabel: '购买方',
  uploadLabel: '上传日期',
  memoLabel: '备注说明',
  printsLabel: '打印次数',
  recorderLabel: 'Recoder',
  recodDateLabel: 'RecodDate',
  fileLabel: '附件',
  viewAttachment: '查看附件',
  openAttachmentFailed: '打开附件失败',
  emptyText: '暂无数电发票',
  emptyHint: '当前条件下没有匹配的数电发票',
  loadFailed: '加载数电发票列表失败',
  retryHint: '加载失败，请检查网络后重试',
  retryAction: '重试刷新',
  optionsFailed: '加载筛选条件失败',
  detailFailed: '加载数电发票详情失败',
  filterApplied: '已应用搜索条件',
  loadingMore: '加载中...',
  noMoreData: '没有更多了',
  currencyLabel: '元',
  manyResultTip: '查询结果超过100个，为便于浏览，请选择条件，缩小查询范围！',
  editTitleAdd: '数电发票新增',
  editTitleDetail: '数电发票详情',
  editLoading: '详情加载中...',
  scanText: '扫码识别',
  rateLabel: '税率',
  rateCalcText: '计税',
  rateInvalid: '税率必须为0到1之间的小数！',
  reimRemarksLabel: '报销备注',
  invoiceMemoLabel: '发票说明',
  selectPlaceholder: '请选择',
  requiredMsg: '必须输入发票号码、发票金额，并选择发票归属！',
  amountInvalid: '错误：发票金额输入框只能输入数字！',
  printsInvalid: '错误：打印次数输入框只能输入数字！',
  duplicateTitle: '提示',
  duplicateMsg: '该发票已经登记，请仔细核对后再录入！如需查询重复发票号码使用情况，请联系财务人员！如继续保存，系统会提示错误！',
  qrNotFound: '未识别到二维码，请手工录入！',
  uploadText: '上传附件',
  uploadingText: '上传识别中...',
  uploadFailed: '上传失败',
  uploadTypeInvalid: '请选择pdf或者图像文件！',
  saveText: '保存',
  saveFailed: '保存时出错！请刷新页面，重新操作。',
  locationFailed: '获取位置失败，请检查手机设置，打开位置权限，否则会影响你后续工作！',
  emptyValue: common.DEFAULT_EMPTY_TEXT
};

// 筛选用发票类别（对齐旧搜索弹窗）
var INVOICE_TYPE_OPTIONS = [
  { value: DEFAULT_ALL, label: DEFAULT_ALL },
  { value: '01', label: '增值税专用发票' },
  { value: '04', label: '增值税普通发票' },
  { value: '08', label: '增值税专用发票（电子）' },
  { value: '10', label: '增值税普通发票（电子）' },
  { value: '31', label: '电子发票(专用发票)' },
  { value: '32', label: '电子发票(普通发票)' }
];
// 保留旧搜索选项的业务含义并使其生效；打印看次数，未报销不含过期/作废。
var STATUS_OPTIONS = [
  { value: DEFAULT_ALL, label: DEFAULT_ALL },
  { value: 'NV', label: '未打印' },
  { value: 'NA', label: '未报销' },
  { value: 'YV', label: '已打印' },
  { value: 'BX', label: '已报销' },
  { value: 'GQ', label: '已过期' },
  { value: 'ZF', label: '已作废' }
];
// 编辑用选项：对齐旧编辑弹窗（带「请选择」占位）
var EDIT_INVOICE_TYPE_OPTIONS = [{ value: 'select', label: '请选择' }].concat(INVOICE_TYPE_OPTIONS.slice(1));
var EDIT_STATUS_OPTIONS = [
  { value: 'select', label: '请选择' },
  { value: 'BX', label: '报销' },
  { value: 'GQ', label: '过期' },
  { value: 'ZF', label: '作废' }
];
// 旧编辑弹窗的购买方固定选项
var PURCHASER_OPTIONS = [
  { value: 'select', label: '请选择' },
  { value: '北京天勤安捷', label: '北京天勤安捷' },
  { value: '上海天勤安捷', label: '上海天勤安捷' },
  { value: '北京瑞祥科服', label: '北京瑞祥科服' },
  { value: '北京富瑞特斯', label: '北京富瑞特斯' },
  { value: '上海先祺工贸', label: '上海先祺工贸' }
];
var STATUS_LABELS = { BX: '报销', GQ: '过期', ZF: '作废' };
var PILL_STYLES = {
  BX: 'background: rgba(22, 163, 74, 0.14); color: #15803D;',
  GQ: 'background: rgba(14, 165, 233, 0.14); color: #0369A1;',
  ZF: 'background: rgba(245, 158, 11, 0.14); color: #B45309;'
};

function normalizeString(value) { return common.normalizeString(value); }
function formatFieldValue(value) { return common.formatFieldValue(value); }
function amountText(value) { var amount = Number(value || 0); return (Number.isFinite(amount) ? amount : 0).toFixed(2); }
function getText(source, keys) { var item = source || {}; for (var i = 0; i < keys.length; i += 1) { var value = normalizeString(item[keys[i]]); if (value) return value; } return ''; }
function buildSummaryText(totalCount) { return TEXTS.countPrefix + totalCount + TEXTS.countSuffix; }
function normalizeOptionObjects(values, fallback) {
  var list = Array.isArray(values) && values.length ? values : fallback;
  return (list || []).map(function (item) {
    return { value: normalizeString(item.value || item.Value || item), label: normalizeString(item.label || item.Label || item.value || item.Value || item) };
  });
}
function getSelectedOption(options, index) { var item = (options || [])[Number(index) || 0] || (options || [])[0] || { value: DEFAULT_ALL }; return normalizeString(item.value) || DEFAULT_ALL; }
function indexOfOption(options, value) {
  var target = normalizeString(value);
  for (var i = 0; i < (options || []).length; i += 1) { if (normalizeString(options[i].value) === target) return i; }
  return 0;
}
function editTypeOptions(value) {
  var type = normalizeString(value);
  var options = EDIT_INVOICE_TYPE_OPTIONS.slice();
  // 保留历史/识别出的类别原值（如 51），不猜测含义，也不因选项缺失而覆盖旧值。
  if (type && type !== 'select' && !indexOfOption(options, type)) options.push({ value: type, label: '类别（' + type + '）' });
  return options;
}
function hasSearchFilters(filters) {
  return !!(filters.keyword || filters.invoiceNo || filters.invoiceCode || filters.dateFrom || filters.dateTo
    || filters.invoiceType !== DEFAULT_ALL || filters.status !== DEFAULT_ALL);
}
function fileExtension(value) {
  var match = normalizeString(value).match(/\.([a-z0-9]+)(?:\?|#|$)/i);
  return match ? match[1].toLowerCase() : '';
}
// 旧页非 BX/GQ/ZF 状态不显示状态文字（InvoiceBrowse.html:505-524），pill 同样不渲染
function statusLabel(value) { var key = normalizeString(value); return STATUS_LABELS[key] || ''; }
function invoiceTypeLabel(value, options) {
  var type = normalizeString(value);
  var list = options || INVOICE_TYPE_OPTIONS;
  var match = list.find(function (item) { return normalizeString(item.value) === type; });
  return match ? match.label : formatFieldValue(type);
}
function decorateList(list, typeOptions) {
  return (Array.isArray(list) ? list : []).map(function (item, index) {
    var id = getText(item, ['Id', 'id', 'ID']) || ('invoice-' + index);
    var status = getText(item, ['RStatus', 'rStatus', 'R_Status']);
    var invoiceNo = getText(item, ['InvoiceNo', 'invoiceNo']);
    var invoiceCode = getText(item, ['InvoiceCode', 'invoiceCode']);
    return {
      id: id,
      invoiceType: getText(item, ['InvoiceType', 'invoiceType']),
      invoiceTypeLabel: invoiceTypeLabel(getText(item, ['InvoiceType', 'invoiceType']), typeOptions),
      invoiceNo: formatFieldValue(invoiceNo),
      invoiceCode: formatFieldValue(invoiceCode),
      titleText: invoiceCode ? invoiceNo + '---' + invoiceCode : invoiceNo,
      invoiceAmount: amountText(item.InvoiceAmount || item.invoiceAmount),
      invoiceDate: formatFieldValue(getText(item, ['InvoiceDate1', 'invoiceDate1', 'InvoiceDate', 'invoiceDate'])),
      invoiceOwner: formatFieldValue(getText(item, ['InvoiceOwner', 'invoiceOwner'])),
      prints: formatFieldValue(getText(item, ['Prints', 'prints'])),
      rId: getText(item, ['RId', 'rId', 'R_ID']),
      rStatus: status,
      statusText: statusLabel(status),
      rRemarks: getText(item, ['RRemarks', 'rRemarks', 'R_Remarks']),
      filePath: getText(item, ['FilePath', 'filePath']),
      fileName: getText(item, ['FileName', 'fileName']),
      remarks: formatFieldValue(getText(item, ['Remarks', 'remarks'])),
      recoder: formatFieldValue(getText(item, ['Recoder', 'recoder'])),
      recodDate: formatFieldValue(getText(item, ['RecodDate1', 'recodDate1', 'RecodDate', 'recodDate'])),
      purchaser: formatFieldValue(getText(item, ['Purchaser', 'purchaser'])),
      _refPillStyle: PILL_STYLES[status] || ''
    };
  });
}

// 旧数据 FilePath 形如 ../../Upload/Invoice/yyyyMMdd/原名；规范化为本站 /Upload 绝对地址
function normalizeAttachmentInfo(rawPath) {
  var raw = normalizeString(rawPath);
  if (!raw) return { url: '', isImage: false, fileType: '' };
  var lower = raw.toLowerCase();
  var uploadIndex = lower.indexOf('upload/');
  var path = uploadIndex >= 0 ? raw.slice(uploadIndex) : raw.replace(/^\.{1,2}\//g, '').replace(/^\/+/, '');
  var url = avatar.joinApiUrl('/' + path, avatar.getApiBaseUrl());
  var matched = path.match(/\.([a-z0-9]+)$/i);
  var fileType = matched ? matched[1].toLowerCase() : '';
  return { url: url, isImage: IMAGE_EXTENSIONS.indexOf(fileType) >= 0, fileType: fileType };
}

function buildEmptyEditForm() {
  return {
    invoiceNo: '', invoiceCode: '', invoiceRate: '', invoiceAmount: '', invoiceDate: '',
    invoiceTypeIndex: 0, prints: '', statusIndex: 0, reimRemarks: '', purchaserIndex: 0,
    recoder: '', recodDate: '', remarks: '', filePath: '', fileType: ''
  };
}

// 旧页发票二维码解析（InvoiceBrowse.html fileUp 的 jsQR 回填逻辑，pdf 分支正则）
function parseInvoiceQrCode(text) {
  var array = normalizeString(text).split(',');
  if (array.length < 6) return null;
  var result = {
    invoiceType: normalizeString(array[1]),
    invoiceCode: normalizeString(array[2]),
    invoiceNo: normalizeString(array[3])
  };
  var fourth = normalizeString(array[4]);
  var amount;
  var dateRaw;
  if (/[^\d.]/.test(fourth)) {
    amount = normalizeString(array[5]);
    dateRaw = normalizeString(array[6]);
  } else {
    amount = fourth;
    dateRaw = normalizeString(array[5]);
  }
  if (!result.invoiceNo || !amount) return null;
  result.invoiceAmount = amount;
  if (dateRaw) {
    result.invoiceDate = dateRaw.substring(0, 4) + '-' + dateRaw.substring(4, 6) + '-' + dateRaw.substring(6);
  }
  return result;
}

// 旧页金额输入框 keyup 过滤逻辑（InvoiceBrowse.html:863-879）
function normalizeAmountInput(value) {
  var raw = String(value === undefined || value === null ? '' : value);
  var hadInvalid = /[^\d.]/.test(raw);
  var temp = raw.replace(/[^\d.]/g, '');
  temp = temp.replace(/\.{2,}/g, '.');
  temp = temp.replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3');
  if (temp.indexOf('.') < 0 && temp !== '') {
    temp = String(parseFloat(temp));
  }
  return { value: temp, hadInvalid: hadInvalid };
}

// 旧页打印次数输入框 keyup 过滤逻辑（InvoiceBrowse.html:881-888）
function normalizePrintsInput(value) {
  var raw = String(value === undefined || value === null ? '' : value);
  var hadInvalid = /[^\d]/.test(raw);
  return { value: raw.replace(/[^\d]/g, ''), hadInvalid: hadInvalid };
}

function removeSpaces(value) { return String(value === undefined || value === null ? '' : value).replace(/\s+/g, ''); }

function buildDrawerPanelStyle(translateY, transition) {
  var normalized = typeof translateY === 'number' ? Math.max(0, translateY) + 'px' : (translateY || '0px');
  return 'transform: translate3d(0, ' + normalized + ', 0); transition: ' + (transition || 'none') + ';';
}

function buildDrawerBackdropStyle(progress, transition) {
  var p = Math.max(0, Math.min(1, Number(progress) || 0));
  var alpha = (0.28 * p).toFixed(3);
  var blur = (10 * p).toFixed(2);
  return 'background: rgba(15, 23, 42, ' + alpha + '); backdrop-filter: blur(' + blur + 'rpx); -webkit-backdrop-filter: blur(' + blur + 'rpx); transition: ' + (transition || 'none') + ';';
}

function getDrawerBackdropProgress(offset) {
  return 1 - Math.max(0, Math.min(1, (Number(offset) || 0) / DRAWER_PROGRESS_DISTANCE));
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  behaviors: [overlayBackIntercept],

  data: {
    texts: TEXTS,
    pageTitle: TEXTS.pageTitle,
    resultTitle: TEXTS.resultTitle,
    summaryText: buildSummaryText(0),
    topNavShellStyle: '', topNavRowStyle: '', topNavSideStyle: '', topNavTitleWrapStyle: '', topNavPlaceholderStyle: '',
    pageLockStyle: '',
    pageContentLockStyle: '',
    isEntered: false, isLoading: false, hasLoaded: false, hasListError: false, skeletonRows: [0, 1, 2],
    listData: [], totalCount: 0, listLoadState: 'hidden', showManyResultTip: false,
    filterVisible: false, filterEntered: false, filterPanelStyle: buildDrawerPanelStyle('100%', DRAWER_PANEL_TRANSITION), filterBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION), filterKeyword: '', filterInvoiceNo: '', filterInvoiceCode: '', filterInvoiceType: 0, filterStatus: 0, filterDateFrom: '', filterDateTo: '',
    invoiceTypeOptions: INVOICE_TYPE_OPTIONS, statusOptions: STATUS_OPTIONS,
    editVisible: false, editEntered: false, editPanelStyle: buildDrawerPanelStyle('100%', DRAWER_PANEL_TRANSITION), editBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
    editTitle: TEXTS.editTitleAdd, editId: '', editStatusOld: '', editLoading: false, editSaving: false, editUploading: false,
    editForm: buildEmptyEditForm(), editShowReimRemarks: false, editAttachmentUrl: '', editAttachmentIsImage: false,
    editInvoiceTypeOptions: EDIT_INVOICE_TYPE_OPTIONS, editStatusOptions: EDIT_STATUS_OPTIONS, purchaserOptions: PURCHASER_OPTIONS,
    uploadFileExtensions: UPLOAD_FILE_EXTENSIONS
  },

  onLoad: function () {
    this._disposed = false;
    this._activeQuery = { mode: 'default', filters: {} };
    this.syncNavLayout();
    this.loadOptions();
    this.loadList({ mode: 'default', filters: {} });
    this.saveUsedLog();
    // 对齐旧页 getMyProsition：进页定位并保存（InvoiceBrowse.html:392,1050-1133）
    this.ensureInvoiceLocation();
  },
  onShow: function () { this.syncNavLayout(); },
  onUnload: function () {
    this._disposed = true;
    this._editVersion = (this._editVersion || 0) + 1;
    if (this._invoiceUploadTask && this._invoiceUploadTask.abort) this._invoiceUploadTask.abort();
    if (this._pagination) { this._pagination.dispose(); this._pagination = null; }
    if (this._enterTimer) { clearTimeout(this._enterTimer); this._enterTimer = null; }
    if (this._filterEnterTimer) { clearTimeout(this._filterEnterTimer); this._filterEnterTimer = null; }
    if (this._filterCloseTimer) { clearTimeout(this._filterCloseTimer); this._filterCloseTimer = null; }
    if (this._editEnterTimer) { clearTimeout(this._editEnterTimer); this._editEnterTimer = null; }
    if (this._editCloseTimer) { clearTimeout(this._editCloseTimer); this._editCloseTimer = null; }
  },

  onPageScroll: function (e) {
    this._pageScrollTop = Math.max(0, Number(e && e.scrollTop) || 0);
  },
  onPullDownRefresh: function () { this.loadList(); },
  onReachBottom: function () {
    if (this.data.filterVisible || this.data.editVisible) return;
    // 页码、互斥与「没有更多」判断都交给公共分页工具
    this.getListPagination().loadMore();
  },
  syncNavLayout: function () { this.setData(common.getNavLayout()); },

  // 复用 ReceiptBrowse 的使用日志链路；身份由后端 session 解析。
  saveUsedLog: function () {
    var device = { platform: 'miniprogram', width: '', height: '', mobile: '', phone: '', os: '', tablet: '' };
    try {
      var info = typeof wx.getSystemInfoSync === 'function' ? wx.getSystemInfoSync() : {};
      var brand = normalizeString(info.brand);
      var model = normalizeString(info.model);
      device.platform = normalizeString(info.platform) || 'miniprogram';
      device.width = info.screenWidth != null ? String(info.screenWidth) : '';
      device.height = info.screenHeight != null ? String(info.screenHeight) : '';
      device.mobile = [brand, model].filter(Boolean).join(' ') || model || brand;
      device.phone = model;
      device.os = normalizeString(info.system);
      device.tablet = '';
    } catch (e) {
      // 设备信息失败仍尝试记录页面使用。
    }
    return common.requestQuickApplyApi('/api/Document/SaveUsedlog', {
      page: USED_LOG_PAGE, platform: device.platform, width: device.width, height: device.height,
      mobile: device.mobile, phone: device.phone, os: device.os, tablet: device.tablet
    }).catch(function () {});
  },
  requestApi: function (path, payload, fallbackMessage) {
    return common.requestQuickApplyApi(path, payload || {}).then(function (result) {
      if (!result || typeof result !== 'object') throw new Error(fallbackMessage);
      if (result.success === false) throw new Error(result.msg || fallbackMessage);
      return result;
    }).catch(function (error) { if (error && error.message && error.message.indexOf('登录') >= 0) auth.clearSession(); throw error; });
  },
  triggerEnter: function () { var self = this; if (self._enterTimer) clearTimeout(self._enterTimer); self.setData({ isEntered: false }); self._enterTimer = setTimeout(function () { self.setData({ isEntered: true }); }, ENTER_DELAY_MS); },
  loadOptions: function () {
    var self = this;
    return self.requestApi(REQUEST_ENDPOINTS.options, {}, TEXTS.optionsFailed).then(function (result) {
      var data = result.data || {};
      self.setData({
        invoiceTypeOptions: normalizeOptionObjects(data.invoiceTypeOptions || data.InvoiceTypeOptions, INVOICE_TYPE_OPTIONS),
        statusOptions: normalizeOptionObjects(data.statusOptions || data.StatusOptions, STATUS_OPTIONS)
      });
    }).catch(function (error) { wx.showToast({ title: (error && error.message) || TEXTS.optionsFailed, icon: 'none' }); });
  },

  // ─── 列表分页：接入 utils/pagination.js（见 docs/pagination-component-guidelines.md）──────
  getListPagination: function () {
    if (!this._pagination) {
      this._pagination = createPagination({
        pageSize: DEFAULT_PAGE_SIZE,
        fetchPage: (request) => this.fetchListPage(request),
        onChange: (state, event) => this.applyListPagination(state, event)
      });
    }
    return this._pagination;
  },

  loadList: function (options) {
    var query = (options && options.query) || this._activeQuery || { mode: 'default', filters: {} };
    return this.getListPagination().reload({ mode: query.mode, filters: query.filters }, (options && options.meta) || {});
  },

  retryList: function () { return this.getListPagination().retry(); },

  fetchListPage: function (request) {
    var self = this;
    var query = request.query || {};
    var payload = {
      mode: normalizeString(query.mode) || 'default',
      filters: query.filters || {},
      pageNo: request.pageNo,
      pageSize: request.pageSize
    };
    return self.requestApi(REQUEST_ENDPOINTS.list, payload, TEXTS.loadFailed).then(function (result) {
      var data = result.data || {};
      var list = (data.list || data.List || []);
      var decorated = decorateList(list, self.data.invoiceTypeOptions);
      var responsePageNo = Number(data.pageNo || data.PageNo) || request.pageNo;
      var responsePageSize = Number(data.pageSize || data.PageSize) || request.pageSize;
      var totalCount = Number(data.totalCount || data.TotalCount);
      if (!Number.isFinite(totalCount) || totalCount < request.loadedCount + decorated.length) {
        totalCount = request.loadedCount + decorated.length;
      }
      var hasMore = typeof data.hasMore === 'boolean' ? data.hasMore : (typeof data.HasMore === 'boolean' ? data.HasMore : responsePageNo * responsePageSize < totalCount);
      return { list: decorated, pageNo: responsePageNo, pageSize: responsePageSize, totalCount: totalCount, hasMore: hasMore };
    });
  },

  applyListPagination: function (state, event) {
    var listLoadState = 'hidden';
    if (state.list.length && !state.isLoading) {
      if (state.isLoadingMore) {
        listLoadState = 'loading';
      } else if (state.errorPhase === 'more') {
        listLoadState = 'error';
      } else if (!state.hasMore) {
        listLoadState = 'finished';
      }
    }

    var loadingData = {
      isLoading: state.isLoading,
      hasListError: state.errorPhase === 'reload',
      listLoadState: listLoadState
    };

    if (event.type === 'start') {
      // 新查询期间先撤掉上一轮的超量提示，避免与尚未返回的结果不符
      this.setData(event.append ? loadingData : Object.assign({}, loadingData, { showManyResultTip: false }));
      return;
    }

    if (event.type === 'discarded') {
      this.setData(loadingData);
      return;
    }

    var query = event.query || {};
    var nextData = Object.assign({}, loadingData, {
      listData: state.list,
      totalCount: state.totalCount,
      summaryText: buildSummaryText(state.totalCount),
      resultTitle: normalizeString(query.mode) === 'search' ? TEXTS.searchResultTitle : TEXTS.resultTitle,
      hasLoaded: state.hasLoaded,
      // 旧页超过 100 条 alert 提醒收窄条件；分页展示后改为标题卡片下的常驻提示气泡
      showManyResultTip: state.errorPhase !== 'reload' && state.totalCount > MANY_RESULT_THRESHOLD
    });

    if (!event.append && event.type === 'success') {
      this._activeQuery = { mode: normalizeString(query.mode) || 'default', filters: query.filters || {} };
    }

    this.setData(nextData);

    // 追加页不重播卡片入场动画
    if (!event.append) {
      this.triggerEnter();
    }

    if (!event.append && event.type === 'success' && event.meta && event.meta.toastOnSuccess) {
      wx.showToast({ title: event.meta.toastOnSuccess, icon: 'none' });
    }

    if (event.type === 'error') {
      wx.showToast({ title: (state.error && state.error.message) || TEXTS.loadFailed, icon: 'none' });
    }

    wx.stopPullDownRefresh();
  },

  collectFilters: function () { return { keyword: normalizeString(this.data.filterKeyword), invoiceNo: normalizeString(this.data.filterInvoiceNo), invoiceCode: normalizeString(this.data.filterInvoiceCode), invoiceType: getSelectedOption(this.data.invoiceTypeOptions, this.data.filterInvoiceType), status: getSelectedOption(this.data.statusOptions, this.data.filterStatus), dateFrom: normalizeString(this.data.filterDateFrom), dateTo: normalizeString(this.data.filterDateTo) }; },
  submitFilter: function () {
    var filters = this.collectFilters();
    this.closeFilter();
    this.loadList({ query: { mode: hasSearchFilters(filters) ? 'search' : 'default', filters: filters }, meta: { toastOnSuccess: TEXTS.filterApplied } });
  },
  resetFilter: function () { this.setData({ filterKeyword: '', filterInvoiceNo: '', filterInvoiceCode: '', filterInvoiceType: 0, filterStatus: 0, filterDateFrom: '', filterDateTo: '' }); },
  runDefaultFilterQuery: function () { this.resetFilter(); this.closeFilter(); this.loadList({ query: { mode: 'default', filters: {} } }); },
  openFilter: function () {
    this.openDrawer('filter');
  },

  closeFilter: function () {
    this.closeDrawer('filter');
  },

  openDrawer: function (prefix, extraData) {
    var visibleKey = prefix + 'Visible';
    var enteredKey = prefix + 'Entered';
    var panelKey = prefix + 'PanelStyle';
    var backdropKey = prefix + 'BackdropStyle';
    var enterTimerKey = '_' + prefix + 'EnterTimer';
    var closeTimerKey = '_' + prefix + 'CloseTimer';
    var next = {};
    if (this[closeTimerKey]) clearTimeout(this[closeTimerKey]);
    if (this[enterTimerKey]) clearTimeout(this[enterTimerKey]);
    this.lockPageScroll();
    next[visibleKey] = true;
    next[enteredKey] = false;
    next[panelKey] = buildDrawerPanelStyle('100%', DRAWER_PANEL_TRANSITION);
    next[backdropKey] = buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION);
    this.setData(Object.assign(next, extraData || {}));
    this[enterTimerKey] = setTimeout(function () {
      var data = {};
      this[enterTimerKey] = null;
      data[enteredKey] = true;
      data[panelKey] = buildDrawerPanelStyle('0px', DRAWER_PANEL_TRANSITION);
      data[backdropKey] = buildDrawerBackdropStyle(1, DRAWER_BACKDROP_TRANSITION);
      this.setData(data);
    }.bind(this), DRAWER_OPEN_DELAY_MS);
  },

  closeDrawer: function (prefix) {
    var visibleKey = prefix + 'Visible';
    var enteredKey = prefix + 'Entered';
    var panelKey = prefix + 'PanelStyle';
    var backdropKey = prefix + 'BackdropStyle';
    var enterTimerKey = '_' + prefix + 'EnterTimer';
    var closeTimerKey = '_' + prefix + 'CloseTimer';
    var next = {};
    if (!this.data[visibleKey]) return;
    if (this[enterTimerKey]) clearTimeout(this[enterTimerKey]);
    this.resetDrawerDragState(prefix);
    next[enteredKey] = false;
    next[panelKey] = buildDrawerPanelStyle('100%', DRAWER_PANEL_TRANSITION);
    next[backdropKey] = buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION);
    this.setData(next);
    this[closeTimerKey] = setTimeout(function () {
      var data = {};
      this[closeTimerKey] = null;
      data[visibleKey] = false;
      this.setData(data, function () {
        if (!this.data.filterVisible && !this.data.editVisible) this.releasePageScrollLock();
      });
    }.bind(this), DRAWER_ANIMATION_MS);
  },

  lockPageScroll: function () {
    var top = Math.max(0, Number(this._pageScrollTop) || 0);
    var style = 'position: fixed; left: 0; right: 0; top: -' + top + 'px; width: 100%; height: 100vh; overflow: hidden;';
    this._pageLockScrollTop = top;
    this.setData({ pageLockStyle: style, pageContentLockStyle: style });
  },

  releasePageScrollLock: function () {
    var top = Math.max(0, Number(this._pageLockScrollTop) || 0);
    if (!this.data.pageLockStyle && !this.data.pageContentLockStyle) return;
    this.setData({ pageLockStyle: '', pageContentLockStyle: '' }, function () {
      this.restorePageScroll(top);
    }.bind(this));
  },

  restorePageScroll: function (top) {
    if (typeof wx === 'undefined' || !wx.pageScrollTo) return;
    wx.nextTick(function () {
      wx.pageScrollTo({ scrollTop: Math.max(0, Number(top) || 0), duration: 0 });
    });
  },

  resetDrawerDragState: function (prefix) {
    this['_' + prefix + 'TouchStartX'] = 0;
    this['_' + prefix + 'TouchStartY'] = 0;
    this['_' + prefix + 'DragOffset'] = 0;
    this['_' + prefix + 'Dragging'] = false;
  },

  setDrawerVisualState: function (prefix, translateY, panelTransition, backdropProgress, backdropTransition) {
    var data = {};
    data[prefix + 'PanelStyle'] = buildDrawerPanelStyle(translateY, panelTransition);
    data[prefix + 'BackdropStyle'] = buildDrawerBackdropStyle(backdropProgress, backdropTransition);
    this.setData(data);
  },

  handleDrawerTouchStart: function (e) {
    var prefix = normalizeString(e.currentTarget.dataset.drawer);
    var touch = e && e.touches && e.touches[0];
    if (!prefix || !touch) return;
    this['_' + prefix + 'TouchStartX'] = Number(touch.clientX) || 0;
    this['_' + prefix + 'TouchStartY'] = Number(touch.clientY) || 0;
    this['_' + prefix + 'DragOffset'] = 0;
    this['_' + prefix + 'Dragging'] = true;
    this.setDrawerVisualState(prefix, '0px', 'none', 1, 'none');
  },

  handleDrawerTouchMove: function (e) {
    var prefix = normalizeString(e.currentTarget.dataset.drawer);
    var touch = e && e.touches && e.touches[0];
    if (!prefix || !this['_' + prefix + 'Dragging'] || !touch) return;
    var deltaY = (Number(touch.clientY) || 0) - this['_' + prefix + 'TouchStartY'];
    var offset = Math.max(0, deltaY);
    this['_' + prefix + 'DragOffset'] = offset;
    this.setDrawerVisualState(prefix, offset, 'none', getDrawerBackdropProgress(offset), 'none');
  },

  finishDrawerTouch: function (e) {
    var prefix = normalizeString(e.currentTarget.dataset.drawer);
    var touch = e && e.changedTouches && e.changedTouches[0];
    if (!prefix) return;
    var startX = this['_' + prefix + 'TouchStartX'];
    var startY = this['_' + prefix + 'TouchStartY'];
    var offset = this['_' + prefix + 'DragOffset'] || 0;
    this.resetDrawerDragState(prefix);
    if (!touch || (!startX && !startY)) {
      this.setDrawerVisualState(prefix, '0px', DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      return;
    }
    var deltaX = (Number(touch.clientX) || 0) - startX;
    var deltaY = (Number(touch.clientY) || 0) - startY;
    if (deltaY > DRAWER_CLOSE_THRESHOLD && Math.abs(deltaY) > Math.abs(deltaX) * 1.2) {
      this.closeDrawer(prefix);
      return;
    }
    if (offset > 0) this.setDrawerVisualState(prefix, '0px', DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
  },
  toggleSearchPanel: function () { if (this.data.filterVisible) this.closeFilter(); else this.openFilter(); },

  // ─── 新增 / 编辑（对齐旧页 EditModal：新增与详情编辑同弹窗）──────
  onAddTap: function () { this.openEdit(''); },
  onCardTap: function (e) { var index = Number(e.currentTarget.dataset.index); var card = this.data.listData[index]; if (!card) return; this.openEdit(card.id); },

  openEdit: function (id) {
    var self = this;
    var invoiceId = normalizeString(id);
    var version = self._editVersion = (self._editVersion || 0) + 1;
    self._invoiceBaseAmount = null;
    self._invoiceAmountEdited = false;
    self.openDrawer('edit', {
      editTitle: invoiceId ? TEXTS.editTitleDetail : TEXTS.editTitleAdd,
      editId: invoiceId,
      editStatusOld: '',
      editLoading: !!invoiceId,
      editSaving: false,
      editUploading: false,
      editForm: buildEmptyEditForm(),
      editShowReimRemarks: false,
      editAttachmentUrl: '',
      editAttachmentIsImage: false,
      editInvoiceTypeOptions: EDIT_INVOICE_TYPE_OPTIONS
    });
    if (!invoiceId) return;
    self.requestApi(REQUEST_ENDPOINTS.detail, { id: invoiceId }, TEXTS.detailFailed).then(function (result) {
      if (self._disposed || self._editVersion !== version) return;
      var detail = result.data || result.Data || {};
      self.fillEditForm(detail);
    }).catch(function (error) {
      if (self._disposed || self._editVersion !== version) return;
      wx.showToast({ title: (error && error.message) || TEXTS.detailFailed, icon: 'none' });
      self.closeEdit();
    });
  },

  fillEditForm: function (detail) {
    var item = decorateList([detail], this.data.invoiceTypeOptions)[0] || {};
    var attachment = normalizeAttachmentInfo(item.filePath);
    var status = normalizeString(item.rStatus);
    var type = getText(detail, ['InvoiceType', 'invoiceType']);
    var typeOptions = editTypeOptions(type);
    this._invoiceBaseAmount = amountText(detail.InvoiceAmount || detail.invoiceAmount);
    this._invoiceAmountEdited = false;
    this.setData({
      editLoading: false,
      editStatusOld: status,
      editShowReimRemarks: status === 'BX',
      editAttachmentUrl: attachment.url,
      editAttachmentIsImage: attachment.isImage,
      editInvoiceTypeOptions: typeOptions,
      editForm: {
        invoiceNo: getText(detail, ['InvoiceNo', 'invoiceNo']),
        invoiceCode: getText(detail, ['InvoiceCode', 'invoiceCode']),
        invoiceRate: '',
        invoiceAmount: amountText(detail.InvoiceAmount || detail.invoiceAmount),
        invoiceDate: getText(detail, ['InvoiceDate1', 'invoiceDate1', 'InvoiceDate', 'invoiceDate']),
        invoiceTypeIndex: indexOfOption(typeOptions, type),
        prints: getText(detail, ['Prints', 'prints']),
        statusIndex: indexOfOption(EDIT_STATUS_OPTIONS, status),
        reimRemarks: getText(detail, ['RRemarks', 'rRemarks', 'R_Remarks']),
        purchaserIndex: indexOfOption(PURCHASER_OPTIONS, getText(detail, ['Purchaser', 'purchaser'])),
        recoder: getText(detail, ['Recoder', 'recoder']),
        recodDate: getText(detail, ['RecodDate1', 'recodDate1', 'RecodDate', 'recodDate']),
        remarks: getText(detail, ['Remarks', 'remarks']),
        filePath: getText(detail, ['FilePath', 'filePath']),
        fileType: attachment.fileType
      }
    });
  },

  closeEdit: function () {
    this._editVersion = (this._editVersion || 0) + 1;
    if (this._invoiceUploadTask && this._invoiceUploadTask.abort) this._invoiceUploadTask.abort();
    this._invoiceUploadTask = null;
    this.closeDrawer('edit');
  },

  onEditInput: function (e) {
    var field = normalizeString(e.currentTarget.dataset.field);
    if (!field) return;
    if (field === 'invoiceAmount') {
      this._invoiceBaseAmount = e.detail.value;
      this._invoiceAmountEdited = true;
    }
    var data = {};
    data['editForm.' + field] = e.detail.value;
    this.setData(data);
  },
  onEditPickerChange: function (e) {
    var field = normalizeString(e.currentTarget.dataset.field);
    if (!field) return;
    var data = {};
    data['editForm.' + field] = Number(e.detail.value) || 0;
    this.setData(data);
    // 旧页 selectStatus change：报销时显示报销备注（InvoiceBrowse.html:1039-1048）
    if (field === 'statusIndex') {
      var status = getSelectedOption(EDIT_STATUS_OPTIONS, Number(e.detail.value) || 0);
      this.setData({ editShowReimRemarks: status === 'BX' });
    }
  },
  onEditDateChange: function (e) { this.onEditInput(e); },

  // 发票号码失焦查重（对齐旧页 checkOnly）
  onInvoiceNoBlur: function () {
    var self = this;
    var invoiceNo = removeSpaces(self.data.editForm.invoiceNo);
    if (!invoiceNo) return;
    self.requestApi(REQUEST_ENDPOINTS.checkNo, { invoiceNo: invoiceNo, excludeId: self.data.editId }, TEXTS.loadFailed).then(function (result) {
      var data = result.data || {};
      var exists = data.exists === true || data.Exists === true;
      if (exists) {
        wx.showModal({ title: TEXTS.duplicateTitle, content: TEXTS.duplicateMsg, showCancel: false });
      }
    }).catch(function () {});
  },

  // 金额失焦校验（对齐旧页 keyup 过滤与提示）
  onAmountBlur: function () {
    var result = normalizeAmountInput(this.data.editForm.invoiceAmount);
    if (result.hadInvalid) {
      wx.showToast({ title: TEXTS.amountInvalid, icon: 'none' });
    }
    if (result.value !== this.data.editForm.invoiceAmount) {
      this.setData({ 'editForm.invoiceAmount': result.value });
    }
    if (this._invoiceAmountEdited) {
      this._invoiceBaseAmount = result.value;
      this._invoiceAmountEdited = false;
    }
  },

  // 打印次数失焦校验（对齐旧页 keyup 过滤与提示）
  onPrintsBlur: function () {
    var result = normalizePrintsInput(this.data.editForm.prints);
    if (result.hadInvalid) {
      wx.showToast({ title: TEXTS.printsInvalid, icon: 'none' });
    }
    if (result.value !== this.data.editForm.prints) {
      this.setData({ 'editForm.prints': result.value });
    }
  },

  // 与旧 Amount 一样保留计税基数；手工输入/重新识别才更新，重复计税不叠加。
  calcRateAmount: function () {
    var rate = normalizeString(this.data.editForm.invoiceRate);
    var r = Number(rate);
    if (rate && !(r > 0 && r < 1)) {
      wx.showToast({ title: TEXTS.rateInvalid, icon: 'none' });
      return;
    }
    if (this._invoiceBaseAmount == null) this._invoiceBaseAmount = this.data.editForm.invoiceAmount;
    if (this._invoiceAmountEdited) {
      this._invoiceBaseAmount = normalizeAmountInput(this._invoiceBaseAmount).value;
      this._invoiceAmountEdited = false;
    }
    var base = Number(this._invoiceBaseAmount);
    if (!normalizeString(this._invoiceBaseAmount) || !Number.isFinite(base)) return;
    this.setData({ 'editForm.invoiceAmount': (base * (r + 1)).toFixed(2) });
  },

  applyInvoiceRecognition: function (parsed) {
    var type = getText(parsed, ['invoiceType', 'InvoiceType']);
    var typeOptions = editTypeOptions(type);
    var amount = getText(parsed, ['invoiceAmount', 'InvoiceAmount']);
    this._invoiceBaseAmount = amount;
    this._invoiceAmountEdited = false;
    this.setData({
      editInvoiceTypeOptions: typeOptions,
      'editForm.invoiceNo': getText(parsed, ['invoiceNo', 'InvoiceNo']),
      'editForm.invoiceCode': getText(parsed, ['invoiceCode', 'InvoiceCode']),
      'editForm.invoiceAmount': amount,
      'editForm.invoiceDate': getText(parsed, ['invoiceDate', 'InvoiceDate']),
      'editForm.invoiceRate': '',
      'editForm.invoiceTypeIndex': indexOfOption(typeOptions, type)
    });
    this.onInvoiceNoBlur();
  },

  // 独立扫码与上传后端识别共用回填逻辑。
  scanInvoiceQr: function () {
    var self = this;
    var version = self._editVersion;
    if (typeof wx.scanCode !== 'function') return;
    wx.scanCode({
      onlyFromCamera: false,
      success: function (res) {
        if (self._disposed || self._editVersion !== version) return;
        var parsed = parseInvoiceQrCode(res && res.result);
        if (!parsed) {
          wx.showToast({ title: TEXTS.qrNotFound, icon: 'none' });
          return;
        }
        self.applyInvoiceRecognition(parsed);
      },
      fail: function () {}
    });
  },

  // 附件上传（对齐旧页 fileUp → FilesUploadSameName.ashx，path=~/Upload/Invoice/）
  chooseInvoiceFile: function (e) {
    var self = this;
    if (self.data.editUploading || self.data.editSaving || self.data.editLoading) return;
    var files = e && e.detail && Array.isArray(e.detail.files) ? e.detail.files : [];
    if (!files.length) return;
    var file = files[0];
    var filePath = normalizeString(file.path || file.tempFilePath);
    var originalFileName = normalizeString(file.name || file.fileName);
    var extension = fileExtension(originalFileName) || fileExtension(filePath);
    if (!extension) extension = normalizeString(file.type).replace(/^image\//i, '').replace(/^application\//i, '').toLowerCase();
    if (UPLOAD_FILE_EXTENSIONS.indexOf(extension) < 0) {
      wx.showToast({ title: TEXTS.uploadTypeInvalid, icon: 'none' });
      return;
    }
    if (!originalFileName) originalFileName = filePath.split('/').pop().split(/[?#]/)[0] || 'invoice';
    if (!fileExtension(originalFileName)) originalFileName += '.' + extension;
    var apiBaseUrl = avatar.getApiBaseUrl();
    var sessionId = auth.getSessionId();
    if (!apiBaseUrl || !sessionId) {
      wx.showToast({ title: TEXTS.uploadFailed, icon: 'none' });
      return;
    }
    self.setData({ editUploading: true });
    var version = self._editVersion;
    var contextToken = cache.captureContext();
    var isCurrent = function () { return !self._disposed && self._editVersion === version && cache.isCurrent(contextToken); };
    self._invoiceUploadTask = wx.uploadFile({
      url: avatar.joinApiUrl(REQUEST_ENDPOINTS.upload, apiBaseUrl),
      filePath: filePath,
      name: 'file',
      formData: { sessionId: sessionId, id: self.data.editId, originalFileName: originalFileName },
      success: function (res) {
        if (!isCurrent()) return;
        self._invoiceUploadTask = null;
        self.setData({ editUploading: false });
        var result = null;
        try { result = typeof res.data === 'string' ? JSON.parse(res.data) : res.data; } catch (error) { result = null; }
        if (!result || result.success === false) {
          wx.showToast({ title: (result && result.msg) || TEXTS.uploadFailed, icon: 'none' });
          return;
        }
        var data = result.data || {};
        var uploadedPath = normalizeString(data.filePath || data.FilePath);
        var info = normalizeAttachmentInfo(uploadedPath);
        self.setData({
          'editForm.filePath': uploadedPath,
          'editForm.fileType': normalizeString(data.fileType || data.FileType) || info.fileType,
          editAttachmentUrl: info.url,
          editAttachmentIsImage: info.isImage
        });
        var recognition = data.recognition || data.Recognition;
        if (recognition) self.applyInvoiceRecognition(recognition);
        else wx.showToast({ title: normalizeString(data.recognitionMessage || data.RecognitionMessage) || TEXTS.qrNotFound, icon: 'none' });
      },
      fail: function () {
        if (!isCurrent()) return;
        self._invoiceUploadTask = null;
        self.setData({ editUploading: false });
        wx.showToast({ title: TEXTS.uploadFailed, icon: 'none' });
      }
    });
  },

  onInvoiceFileChooseFailed: function (e) {
    if (!e || !e.detail || !e.detail.message) {
      wx.showToast({ title: TEXTS.uploadFailed, icon: 'none' });
    }
  },

  // 查看附件：图片走预览，PDF 等下载后打开（对齐旧页 canvas 预览的查看诉求）
  openEditAttachment: function () {
    var url = this.data.editAttachmentUrl;
    if (!url) return;
    if (this.data.editAttachmentIsImage) {
      wx.previewImage({ current: url, urls: [url] });
      return;
    }
    wx.showLoading({ title: TEXTS.editLoading, mask: true });
    downloads.fetch(url, {}).then(function (result) {
      wx.hideLoading();
      var filePath = result && result.tempFilePath;
      if (!filePath) { wx.showToast({ title: TEXTS.openAttachmentFailed, icon: 'none' }); return; }
      wx.openDocument({ filePath: filePath, showMenu: true, fail: function () {
        wx.showToast({ title: TEXTS.openAttachmentFailed, icon: 'none' });
      } });
    }).catch(function (error) {
      wx.hideLoading();
      if (error && error.discarded) return;
      wx.showToast({ title: (error && error.message) || TEXTS.openAttachmentFailed, icon: 'none' });
    });
  },

  // 保存（对齐旧页 EditSumbit → tqaj.ashx SaveInvoice）
  saveInvoice: function () {
    var self = this;
    if (self.data.editSaving || self.data.editLoading || self.data.editUploading) return;
    var form = self.data.editForm;
    var invoiceNo = removeSpaces(form.invoiceNo);
    var invoiceCode = removeSpaces(form.invoiceCode);
    var remarks = removeSpaces(form.remarks);
    var reimRemarks = removeSpaces(form.reimRemarks);
    var invoiceAmount = normalizeString(form.invoiceAmount);
    var invoiceDate = normalizeString(form.invoiceDate);
    if (!invoiceNo || !invoiceAmount || !invoiceDate) {
      wx.showModal({ title: TEXTS.duplicateTitle, content: TEXTS.requiredMsg, showCancel: false });
      return;
    }
    var payload = {
      id: self.data.editId,
      invoiceNo: invoiceNo,
      invoiceCode: invoiceCode,
      invoiceType: getSelectedOption(self.data.editInvoiceTypeOptions, form.invoiceTypeIndex),
      invoiceAmount: invoiceAmount,
      invoiceDate: invoiceDate,
      prints: normalizeString(form.prints),
      status: getSelectedOption(EDIT_STATUS_OPTIONS, form.statusIndex),
      statusOld: self.data.editStatusOld,
      filePath: normalizeString(form.filePath),
      purchaser: getSelectedOption(PURCHASER_OPTIONS, form.purchaserIndex),
      rRemarks: reimRemarks,
      remarks: remarks,
      source: 'Mobile'
    };
    self.setData({ editSaving: true });
    self.requestApi(REQUEST_ENDPOINTS.save, payload, TEXTS.saveFailed).then(function (result) {
      self.setData({ editSaving: false });
      wx.showToast({ title: normalizeString(result.msg || result.Msg) || '已保存发票信息！', icon: 'none' });
      self.closeEdit();
      // 对齐旧页保存成功后按当前条件刷新列表（SearchSumbit）
      self.loadList();
    }).catch(function (error) {
      self.setData({ editSaving: false });
      wx.showToast({ title: (error && error.message) || TEXTS.saveFailed, icon: 'none' });
    });
  },

  // 进页定位并保存（对齐旧页 getMyProsition → myLocationSave → 逆地理回写 Address）
  ensureInvoiceLocation: function () {
    var self = this;
    if (self._locationRequesting || typeof wx.getLocation !== 'function') return;
    self._locationRequesting = true;
    var contextToken = cache.captureContext();
    wx.getLocation({
      type: 'gcj02',
      isHighAccuracy: true,
      success: function (res) {
        if (self._disposed || !cache.isCurrent(contextToken)) return;
        var record = locationStore.buildLocationRecordFromWxLocation(res, {
          token: contextToken,
          source: 'invoiceBrowse',
          route: '/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse'
        });
        var cached = locationStore.writeCachedLocation(record);
        if (!cached) return;
        locationStore.saveLocationToServer(cached).then(function (result) {
          if (self._disposed || !cache.isCurrent(contextToken)) return;
          if (!result || result.success === false) return;
          var uploaded = locationStore.markLocationUploadSuccess(cached, auth.getSessionId(), result.data || result);
          locationStore.writeCachedLocation(uploaded);
          var locationId = uploaded && uploaded.id;
          if (!locationId) return;
          // 对齐旧页：保存位置后再逆解析地址回写（旧为高德 geocoder.getAddress → update Address）
          locationStore.resolveLocationAddressToServer(locationId).then(function (addrResult) {
            if (self._disposed || !cache.isCurrent(contextToken)) return;
            if (addrResult && addrResult.success !== false) {
              locationStore.writeCachedLocation(locationStore.markLocationAddressResolved(uploaded, addrResult.data || addrResult));
            }
          }).catch(function () {});
        }).catch(function () {});
      },
      fail: function () {
        if (self._disposed) return;
        // 对齐旧页定位失败 alert 提示
        wx.showToast({ title: TEXTS.locationFailed, icon: 'none' });
      },
      complete: function () {
        self._locationRequesting = false;
      }
    });
  },

  onPickerChange: function (e) { var field = normalizeString(e.currentTarget.dataset.field); var data = {}; if (!field) return; data[field] = Number(e.detail.value) || 0; this.setData(data); },
  onInput: function (e) { var field = normalizeString(e.currentTarget.dataset.field); var data = {}; if (!field) return; data[field] = e.detail.value; this.setData(data); },
  onDateChange: function (e) { this.onInput(e); },
  clearFilterInput: function (e) { var field = normalizeString(e.currentTarget.dataset.field); var data = {}; if (!field) return; data[field] = ''; this.setData(data); },
  noop: function () {},

  goBack: function () { if (this.data.editVisible) { this.closeEdit(); return; } if (this.data.filterVisible) { this.closeFilter(); return; } wx.navigateBack(); },

  // 系统返回/侧滑：顶层遮罩优先关闭
  getOpenOverlayClosers: function () {
    var list = [];
    var self = this;
    if (self.data.editVisible && typeof self.closeEdit === 'function') {
      list.push(function () { self.closeEdit(); });
    }
    if (self.data.filterVisible && typeof self.closeFilter === 'function') {
      list.push(function () { self.closeFilter(); });
    }
    return list;
  },

}, {"title":"数电发票","customNavigation":true}));
