'use strict';

var auth = require('../../../utils/auth');
var common = require('../../Apply/quickapply/common');
var createPagination = require('../../../utils/pagination').createPagination;
var listMotion = require('../../../utils/list-motion');

var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

var DEFAULT_ALL = 'All';
var DEFAULT_PAGE_SIZE = 20;
// 旧页查询结果超 100 条时 alert 提醒收窄条件（ClaimBrowse.html:394-397）
var MANY_RESULT_THRESHOLD = 100;
// 进页使用日志标识（对齐旧 Uselog 的 window.location.pathname，小程序用页面路由）
var USED_LOG_PAGE = '/pages/FinanceManagement/ClaimBrowse/ClaimBrowse';
var ENTER_DELAY_MS = 80;
var DRAWER_OPEN_DELAY_MS = 24;
var INITIAL_FILTER_OPEN_DELAY_MS = 420;
var DRAWER_ANIMATION_MS = 320;
var DRAWER_REBOUND_MS = 220;
var DRAWER_CLOSE_THRESHOLD = 72;
var DRAWER_PROGRESS_DISTANCE = DRAWER_CLOSE_THRESHOLD * 3;
var DRAWER_PANEL_TRANSITION = 'transform ' + DRAWER_ANIMATION_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var DRAWER_REBOUND_TRANSITION = 'transform ' + DRAWER_REBOUND_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var DRAWER_BACKDROP_TRANSITION = 'background ' + DRAWER_ANIMATION_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter ' + DRAWER_ANIMATION_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1), -webkit-backdrop-filter ' + DRAWER_ANIMATION_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var DRAWER_BACKDROP_REBOUND_TRANSITION = 'background ' + DRAWER_REBOUND_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter ' + DRAWER_REBOUND_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1), -webkit-backdrop-filter ' + DRAWER_REBOUND_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var ENDPOINTS = {
  list: '/api/FinanceManagement/GetClaimBrowseList',
  options: '/api/FinanceManagement/GetClaimSearchOptions',
  detail: '/api/FinanceManagement/GetClaimDetail',
  usedlog: '/api/Document/SaveUsedlog'
};

var TEXTS = {
  pageTitle: '到款领用',
  resultTitle: '到款领用查询',
  searchResultTitle: '到款领用查询结果',
  filterTitle: '筛选条件',
  keywordLabel: '关键字',
  keywordPlaceholder: '搜索用户、金额、摘要、认领状态等',
  claimRefNoLabel: '关联号码',
  claimRefNoPlaceholder: '输入关联号码',
  receiptCompanyLabel: '收款单位',
  statusLabel: '认领情况',
  customerLabel: '用户名称',
  customerPlaceholder: '输入用户名称',
  abstractLabel: '到款摘要',
  abstractPlaceholder: '输入到款摘要',
  workerLabel: '认领人员',
  dateFromLabel: '认领日期 从',
  dateToLabel: '认领日期 至',
  selectDate: '选择日期',
  defaultQuery: '默认查询',
  submit: '查询',
  countPrefix: '共 ',
  countSuffix: ' 条记录',
  unclaimedTab: '未认领',
  partTab: '部分认领',
  allTab: '已认领',
  amountLabel: '到款/领用',
  refLabel: 'RefNo/发票',
  claimLabel: '认领/时间',
  noteLabel: '备注',
  emptyText: '暂无领用记录',
  emptyHint: '当前条件下没有匹配的领用记录',
  loadFailed: '加载领用列表失败',
  optionsFailed: '加载筛选条件失败',
  detailFailed: '加载领用详情失败',
  usedlogFailed: '保存使用日志失败',
  filterApplied: '已应用搜索条件',
  manyResultTip: '查询结果超过100个，为便于浏览，请选择条件，缩小查询范围！',
  retryHint: '请检查网络后重试',
  retryAction: '重试刷新',
  loadingMore: '加载中...',
  noMoreData: '没有更多了',
  detailTitle: '领用详情',
  detailLoading: '详情加载中...',
  closeText: '关闭',
  currencyLabel: '元',
  claimCustomerName: '认领用户',
  amountReceived: '到款金额',
  claimAmount: '领用金额',
  claimAmountSpare: '未领金额',
  transactionDate: '交易日期',
  claimDate: '认领日期',
  claimPerson: '认领人员',
  amountAttribute: '到款属性',
  claimType: '领用类别',
  fpNoLabel: '发票号',
  tqCode: 'TQCode',
  xmCode: 'XMCode',
  remarks: '备注',
  emptyValue: common.DEFAULT_EMPTY_TEXT
};

var COMPANY_OPTIONS = [DEFAULT_ALL, '北京天勤安捷', '上海天勤安捷', '北京瑞祥科服', '北京富瑞特斯', '上海先祺工贸'];
var STATUS_OPTIONS = [DEFAULT_ALL, '已认领', '部分认领', '未认领'];
var STATUS_KEYS = {
  '未认领': 'unclaimed',
  '部分认领': 'part',
  '已认领': 'all'
};

function normalizeString(value) { return common.normalizeString(value); }
function formatFieldValue(value) { return common.formatFieldValue(value); }
function amountText(value) {
  var amount = Number(value || 0);
  return (Number.isFinite(amount) ? amount : 0).toFixed(2);
}
function getText(source, keys) {
  var item = source || {};
  for (var i = 0; i < keys.length; i += 1) {
    var value = normalizeString(item[keys[i]]);
    if (value) return value;
  }
  return '';
}
function normalizeOptions(values, fallback) {
  var map = Object.create(null);
  var list = [DEFAULT_ALL];
  (Array.isArray(values) ? values : fallback || []).forEach(function (item) {
    var value = normalizeString(item);
    var key = value.toLowerCase();
    if (!value || key === 'all' || map[key]) return;
    map[key] = true;
    list.push(value);
  });
  return list;
}
// 认领人员下拉：后端已按「部门升序 + 组内姓名」去重排好（对齐旧 GetWorkerListwithGroup），
// 这里不再二次去重排序，只把提交值(workerOptions)与展示文案(workerOptionLabels)成对补上 All 并保持下标对齐。
function normalizeWorkerOptions(values, labels) {
  var valueList = [DEFAULT_ALL];
  var labelList = [DEFAULT_ALL];
  (Array.isArray(values) ? values : []).forEach(function (item, index) {
    var value = normalizeString(item);
    if (!value || value.toLowerCase() === 'all') return;
    var label = Array.isArray(labels) ? normalizeString(labels[index]) : '';
    valueList.push(value);
    labelList.push(label || value);
  });
  return { values: valueList, labels: labelList };
}
function findOptionIndex(options, value) {
  var normalized = normalizeString(value);
  var index = (options || []).findIndex(function (item) { return normalizeString(item) === normalized; });
  return index >= 0 ? index : 0;
}
function getSelected(options, index) {
  var list = Array.isArray(options) && options.length ? options : [DEFAULT_ALL];
  return normalizeString(list[index]) || DEFAULT_ALL;
}
function buildSummaryText(totalCount) { return TEXTS.countPrefix + totalCount + TEXTS.countSuffix; }
// 旧页只认三种状态文本，其他状态值不进任何分组、不显示（ClaimBrowse.html:413/437/461）
function getStatusKey(status) { return STATUS_KEYS[normalizeString(status)] || ''; }
function statusLabel(key, fallback) {
  if (key === 'part') return TEXTS.partTab;
  if (key === 'all') return TEXTS.allTab;
  if (key === 'unclaimed') return TEXTS.unclaimedTab;
  return normalizeString(fallback);
}
function buildStatusPillStyle(status) {
  if (status === 'all') return 'background: rgba(22, 163, 74, 0.14); color: #15803D;';
  if (status === 'part') return 'background: rgba(14, 165, 233, 0.14); color: #0369A1;';
  return 'background: rgba(245, 158, 11, 0.14); color: #B45309;';
}
// 三状态计数由后端按整个筛选结果集统计下发（对齐旧页复选框角标），不再只数已加载分页
function normalizeStatusCounts(source) {
  var item = source || {};
  function num(value) {
    var n = Number(value);
    return Number.isFinite(n) && n > 0 ? n : 0;
  }
  return {
    unclaimed: num(item.unclaimed !== undefined ? item.unclaimed : item.Unclaimed),
    part: num(item.part !== undefined ? item.part : item.Part),
    all: num(item.all !== undefined ? item.all : item.All)
  };
}
function decorateList(list, indexOffset) {
  var offset = Number(indexOffset) || 0;
  return (Array.isArray(list) ? list : []).map(function (item, index) {
    var statusText = getText(item, ['Status', 'status']);
    var claimStatus = getStatusKey(statusText);
    var claimCustomerName = getText(item, ['ClaimCustomerName', 'claimCustomerName']);
    return {
      id: getText(item, ['ClaimId', 'claimId', 'Claim_ID']) || ('claim-' + (offset + index)),
      claimId: getText(item, ['ClaimId', 'claimId', 'Claim_ID']),
      incomeId: getText(item, ['IncomeId', 'incomeId', 'Income_ID']),
      customerName: formatFieldValue(getText(item, ['CustomerName', 'customerName'])),
      claimCustomerName: formatFieldValue(claimCustomerName || getText(item, ['CustomerName', 'customerName'])),
      receiptCompany: formatFieldValue(getText(item, ['ReceiptCompany', 'receiptCompany'])),
      abstractText: formatFieldValue(getText(item, ['AbstractText', 'Abstract', 'abstractText', 'abstract'])),
      transactionDate: formatFieldValue(getText(item, ['TransactionDate1', 'transactionDate1'])),
      statusText: formatFieldValue(statusText),
      refNo: formatFieldValue(getText(item, ['RefNo', 'refNo'])),
      remarks: formatFieldValue(getText(item, ['Remarks1', 'Remarks', 'remarks1', 'remarks'])),
      amountReceived: amountText(item.AmountReceived1 || item.amountReceived1),
      claimAmount: amountText(item.ClaimAmount1 || item.claimAmount1),
      claimAmountSpare: amountText(item.ClaimAmountSpare1 || item.claimAmountSpare1),
      recoderDate: formatFieldValue(getText(item, ['RecoderDate1', 'recoderDate1'])),
      recoder: formatFieldValue(getText(item, ['Recoder', 'recoder'])),
      claimType: formatFieldValue(getText(item, ['ClaimType', 'claimType'])),
      receiptId: formatFieldValue(getText(item, ['ReceiptId1', 'Receipt_ID1', 'receiptId1'])),
      amountAttribute: formatFieldValue(getText(item, ['AmountAttribute', 'amountAttribute'])),
      tqCode: formatFieldValue(getText(item, ['TQCode', 'tqCode'])),
      xmCode: formatFieldValue(getText(item, ['XMCode', 'xmCode'])),
      refId: formatFieldValue(getText(item, ['RefId', 'refId'])),
      refType: formatFieldValue(getText(item, ['RefType', 'refType'])),
      customerId: formatFieldValue(getText(item, ['CustomerId', 'customerId'])),
      fpNo: formatFieldValue(getText(item, ['FpNo1', 'fpNo1'])),
      claimStatus: claimStatus,
      claimStatusLabel: statusLabel(claimStatus, statusText),
      _refPillStyle: buildStatusPillStyle(claimStatus)
    };
  });
}
function applyLocalStatusFilters(list, filters) {
  var enabled = filters || { unclaimed: true, part: true, all: true };
  return (Array.isArray(list) ? list : []).filter(function (item) { return !!enabled[item.claimStatus]; });
}
function buildVisibleStatusCounts(counts, filters) {
  var source = normalizeStatusCounts(counts);
  var enabled = filters || { unclaimed: true, part: true, all: true };
  return {
    unclaimed: enabled.unclaimed ? source.unclaimed : 0,
    part: enabled.part ? source.part : 0,
    all: enabled.all ? source.all : 0
  };
}
function getVisibleStatuses(filters) {
  return Object.keys(STATUS_KEYS).filter(function (status) { return filters[STATUS_KEYS[status]]; });
}
function buildDetailRows(detail) {
  return [
    { label: TEXTS.claimCustomerName, value: getText(detail, ['ClaimCustomerName', 'claimCustomerName']), wide: true },
    { label: TEXTS.customerLabel, value: getText(detail, ['CustomerName', 'customerName']), wide: true },
    { label: TEXTS.claimRefNoLabel, value: getText(detail, ['RefNo', 'refNo']) },
    { label: TEXTS.fpNoLabel, value: getText(detail, ['FpNo1', 'fpNo1']) },
    { label: TEXTS.statusLabel, value: getText(detail, ['Status', 'status']) },
    { label: TEXTS.receiptCompanyLabel, value: getText(detail, ['ReceiptCompany', 'receiptCompany']), wide: true },
    { label: TEXTS.amountReceived, value: amountText(detail.AmountReceived1 || detail.amountReceived1) + TEXTS.currencyLabel },
    { label: TEXTS.claimAmount, value: amountText(detail.ClaimAmount1 || detail.claimAmount1) + TEXTS.currencyLabel },
    { label: TEXTS.claimAmountSpare, value: amountText(detail.ClaimAmountSpare1 || detail.claimAmountSpare1) + TEXTS.currencyLabel },
    { label: TEXTS.claimPerson, value: getText(detail, ['Recoder', 'recoder']) },
    { label: TEXTS.claimDate, value: getText(detail, ['RecoderDate1', 'recoderDate1']) },
    { label: TEXTS.transactionDate, value: getText(detail, ['TransactionDate1', 'transactionDate1']) },
    { label: TEXTS.claimType, value: getText(detail, ['ClaimType', 'claimType']) },
    { label: TEXTS.amountAttribute, value: getText(detail, ['AmountAttribute', 'amountAttribute']) },
    { label: TEXTS.tqCode, value: getText(detail, ['TQCode', 'tqCode']) },
    { label: TEXTS.xmCode, value: getText(detail, ['XMCode', 'xmCode']) },
    { label: TEXTS.abstractLabel, value: getText(detail, ['AbstractText', 'Abstract', 'abstractText', 'abstract']), wide: true },
    { label: TEXTS.remarks, value: getText(detail, ['Remarks1', 'Remarks', 'remarks1', 'remarks']), wide: true }
  ].map(function (row) {
    return { label: row.label, value: formatFieldValue(row.value), wide: !!row.wide };
  });
}
function buildRowPairs(rows) {
  var pairs = [];
  var left = null;
  (rows || []).forEach(function (row) {
    if (row.wide) {
      if (left) { pairs.push({ id: left.label, left: left, right: null, single: true }); left = null; }
      pairs.push({ id: row.label, left: row, right: null, wide: true });
      return;
    }
    if (!left) { left = row; return; }
    pairs.push({ id: left.label + '-' + row.label, left: left, right: row });
    left = null;
  });
  if (left) pairs.push({ id: left.label, left: left, right: null, single: true });
  return pairs;
}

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
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    pageLockStyle: '',
    pageContentLockStyle: '',
    isEntered: false,
    isLoading: false,
    hasLoaded: false,
    skeletonRows: [0, 1, 2],
    listData: [],
    motionListData: [],
    rawListData: [],
    totalCount: 0,
    listLoadState: 'hidden',
    hasListError: false,
    showManyResultTip: false,
    statusFilters: { unclaimed: true, part: true, all: true },
    statusCounts: { unclaimed: 0, part: 0, all: 0 },
    filterVisible: false,
    filterEntered: false,
    filterPanelStyle: buildDrawerPanelStyle('100%', DRAWER_PANEL_TRANSITION),
    filterBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
    filterKeyword: '',
    filterClaimRefNo: '',
    filterReceiptCompany: 0,
    filterStatus: 0,
    filterCustomerName: '',
    filterAbstract: '',
    filterWorker: 0,
    filterDateFrom: '',
    filterDateTo: '',
    receiptCompanyOptions: COMPANY_OPTIONS,
    statusOptions: STATUS_OPTIONS,
    workerOptions: [DEFAULT_ALL],
    workerOptionLabels: [DEFAULT_ALL],
    detailVisible: false,
    detailEntered: false,
    detailLoading: false,
    detailHeader: {},
    detailRowPairs: []
  },

  onLoad: function () {
    this._disposed = false;
    this._activeQuery = { mode: 'default', filters: {} };
    // 对齐旧页 document.ready → Uselog()；失败静默，不打断主流程
    this.saveUsedLog();
    this.syncNavLayout();
    this.prepareInitialFilterDialog();
    this.loadOptions();
  },

  onReady: function () {
    this.openInitialFilterDialog();
  },

  onShow: function () { this.syncNavLayout(); },

  onPageScroll: function (e) {
    this._pageScrollTop = Math.max(0, Number(e && e.scrollTop) || 0);
  },

  onPullDownRefresh: function () {
    // 下拉刷新沿用上一次提交的查询快照，页码与互斥交给公共分页工具
    this.loadClaimList(this._activeQuery || { mode: 'default', filters: {} });
  },

  onReachBottom: function () {
    if (this.data.filterVisible || this.data.detailVisible) return;
    // 页码、互斥与「没有更多」判断都交给公共分页工具
    this.getClaimPagination().loadMore();
  },

  onUnload: function () {
    this._disposed = true;
    if (this._pagination) {
      this._pagination.dispose();
      this._pagination = null;
    }
    ['_enterTimer', '_initialFilterTimer', '_filterEnterTimer', '_filterCloseTimer', '_detailEnterTimer', '_detailCloseTimer', '_claimMotionTimer'].forEach(function (key) {
      if (this[key]) clearTimeout(this[key]);
      this[key] = null;
    }, this);
  },

  syncNavLayout: function () { this.setData(common.getNavLayout()); },

  requestApi: function (path, payload, fallbackMessage) {
    return common.requestQuickApplyApi(path, payload || {}).then(function (result) {
      if (!result || typeof result !== 'object') throw new Error(fallbackMessage);
      if (result.success === false) throw new Error(result.msg || fallbackMessage);
      return result;
    }).catch(function (error) {
      if (error && error.message && error.message.indexOf('登录') >= 0) auth.clearSession();
      throw error;
    });
  },

  // 对齐旧 UntitledTQ.Uselog → tqaj.SaveUsedlog → UsedlogTable（ClaimBrowse.html:270）。
  // Name/Login 由后端 session 解析，设备字段来自小程序系统信息。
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
      device.mobile = [brand, model].filter(Boolean).join(' ') || model || brand;
      device.phone = model;
      device.os = normalizeString(info.system);
      // 旧页 MobileDetect.tablet()；小程序无可靠平板判定，留空
      device.tablet = '';
    } catch (e) {
      // 设备信息失败仍尝试写日志
    }

    return this.requestApi(ENDPOINTS.usedlog, {
      page: USED_LOG_PAGE,
      platform: device.platform,
      width: device.width,
      height: device.height,
      mobile: device.mobile,
      phone: device.phone,
      os: device.os,
      tablet: device.tablet
    }, TEXTS.usedlogFailed).catch(function () {
      // 旧页 error 会 alert；只读查询页静默失败，避免打扰
    });
  },

  triggerEnter: function () {
    var self = this;
    if (self._enterTimer) clearTimeout(self._enterTimer);
    self.setData({ isEntered: false });
    self._enterTimer = setTimeout(function () { self.setData({ isEntered: true }); }, ENTER_DELAY_MS);
  },

  prepareInitialFilterDialog: function () {
    this._initialFilterPromptActive = true;
    if (!this.data.hasLoaded && !this.data.isLoading) {
      this.setData({ isLoading: true });
    }
  },

  openInitialFilterDialog: function () {
    if (!this._initialFilterPromptActive) return;
    if (this._initialFilterTimer) clearTimeout(this._initialFilterTimer);
    wx.nextTick(function () {
      this._initialFilterTimer = setTimeout(function () {
        this._initialFilterTimer = null;
        if (!this._initialFilterPromptActive) return;
        if (!this.data.filterVisible && !this.data.hasLoaded) this.openFilter();
        else if (this.data.hasLoaded) this._initialFilterPromptActive = false;
      }.bind(this), INITIAL_FILTER_OPEN_DELAY_MS);
    }.bind(this));
  },

  loadOptions: function () {
    var self = this;
    return self.requestApi(ENDPOINTS.options, {}, TEXTS.optionsFailed).then(function (result) {
      var data = result.data || {};
      var receiptCompanyOptions = normalizeOptions(data.receiptCompanyOptions || data.ReceiptCompanyOptions, COMPANY_OPTIONS);
      var statusOptions = normalizeOptions(data.statusOptions || data.StatusOptions, STATUS_OPTIONS);
      // 认领人员：展示用 workerOptionLabels（部门 · 姓名），提交值仍取 workerOptions（对齐 CRMBrowse）
      var nextWorker = normalizeWorkerOptions(data.workerOptions || data.WorkerOptions, data.workerOptionLabels || data.WorkerOptionLabels);
      var defaults = data.defaultFilters || data.DefaultFilters || {};
      self.setData({
        receiptCompanyOptions: receiptCompanyOptions,
        statusOptions: statusOptions,
        workerOptions: nextWorker.values,
        workerOptionLabels: nextWorker.labels,
        filterReceiptCompany: findOptionIndex(receiptCompanyOptions, defaults.receiptCompany || defaults.ReceiptCompany || DEFAULT_ALL),
        filterStatus: findOptionIndex(statusOptions, defaults.status || defaults.Status || DEFAULT_ALL),
        filterWorker: findOptionIndex(nextWorker.values, defaults.worker || defaults.Worker || DEFAULT_ALL)
      });
    }).catch(function (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.optionsFailed, icon: 'none' });
    });
  },

  loadListAfterInitialSkeleton: function (loadFn) {
    if (typeof loadFn !== 'function') return;
    if (this.data.isLoading && !this.data.hasLoaded) {
      this.setData({ isLoading: false }, function () { loadFn.call(this); }.bind(this));
      return;
    }
    loadFn.call(this);
  },

  // ─── 列表分页：接入 utils/pagination.js（见 docs/pagination-component-guidelines.md）──────
  getClaimPagination: function () {
    if (!this._pagination) {
      this._pagination = createPagination({
        pageSize: DEFAULT_PAGE_SIZE,
        fetchPage: (request) => this.fetchClaimPage(request),
        onChange: (state, event) => this.applyClaimPagination(state, event)
      });
    }
    return this._pagination;
  },
  loadClaimList: function (query, meta) {
    this._claimQueryVersion = (this._claimQueryVersion || 0) + 1;
    if (this._claimMotionTimer) clearTimeout(this._claimMotionTimer);
    this._claimMotionTimer = null;
    var snapshot = {
      mode: query && query.mode === 'search' ? 'search' : 'default',
      filters: Object.assign({}, (query && query.filters) || {}),
      statusFilters: Object.assign({}, (query && query.statusFilters) || this.data.statusFilters)
    };
    this._activeQuery = snapshot;
    return this.getClaimPagination().reload(snapshot, meta);
  },
  retryClaimList: function () {
    return this.getClaimPagination().retry();
  },
  fetchClaimPage: function (request) {
    var self = this;
    var query = request.query || {};
    var queryVersion = self._claimQueryVersion;
    return common.requestQuickApplyApi(ENDPOINTS.list, {
      mode: query.mode === 'search' ? 'search' : 'default',
      filters: query.filters || {},
      visibleStatuses: getVisibleStatuses(query.statusFilters || self.data.statusFilters),
      pageNo: request.pageNo,
      pageSize: request.pageSize
    }).then(function (result) {
      if (!result || typeof result !== 'object') throw new Error(TEXTS.loadFailed);
      if (result.success === false) {
        // 保留原响应，错误回调里按 resultType 走登录失效处理
        var error = new Error(result.msg || TEXTS.loadFailed);
        error.result = result;
        throw error;
      }
      var data = result.data || {};
      // 卡片兜底 id 追加全局已加载数量，避免追加页与首页重复
      var list = decorateList(data.list || data.List || [], request.loadedCount);
      var responsePageNo = Number(data.pageNo || data.PageNo) || request.pageNo;
      var responsePageSize = Number(data.pageSize || data.PageSize) || request.pageSize;
      var totalCount = Math.max(Number(data.totalCount || data.TotalCount) || 0, request.loadedCount + list.length);
      var visibleTotal = data.visibleTotalCount !== undefined ? data.visibleTotalCount : data.VisibleTotalCount;
      visibleTotal = visibleTotal !== undefined ? Number(visibleTotal) || 0 : totalCount;
      // 统计与本次查询绑定，旧请求不能污染新状态角标或原查询总数。
      if (!self._disposed && self._claimQueryVersion === queryVersion) {
        self._lastClaimMetrics = { totalCount: totalCount, statusCounts: normalizeStatusCounts(data.statusCounts || data.StatusCounts) };
      }
      return {
        list: list,
        pageNo: responsePageNo,
        pageSize: responsePageSize,
        totalCount: visibleTotal,
        hasMore: typeof data.hasMore === 'boolean' ? data.hasMore : responsePageNo * responsePageSize < visibleTotal
      };
    });
  },
  applyClaimPagination: function (state, event) {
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
      if (!event.append && event.meta && event.meta.statusSwitch) {
        this.setData({ listData: [], rawListData: [] });
        listMotion.runListMotionUpdate(this, { nextItems: [], visibleKey: 'motionListData', timerKey: '_claimMotionTimer' });
      }
      return;
    }

    if (event.type === 'discarded') {
      this.setData(loadingData);
      return;
    }

    var query = event.query || {};
    var totalCount = state.errorPhase === 'reload' ? 0 : (this._lastClaimMetrics || {}).totalCount || 0;
    var visibleList = applyLocalStatusFilters(state.list, this.data.statusFilters);
    var nextData = Object.assign({}, loadingData, {
      rawListData: state.list,
      listData: visibleList,
      totalCount: totalCount,
      summaryText: buildSummaryText(totalCount),
      resultTitle: query.mode === 'search' ? TEXTS.searchResultTitle : TEXTS.resultTitle,
      hasLoaded: state.hasLoaded,
      // 旧页超 100 条 alert 提醒收窄条件；分页展示后改为标题卡片下的常驻提示气泡（对齐 OnlineSupportBrowse/PaymentBrowse）
      showManyResultTip: state.errorPhase !== 'reload' && totalCount > MANY_RESULT_THRESHOLD
    });
    if (event.type === 'success') {
      this._serverStatusCounts = (this._lastClaimMetrics || {}).statusCounts;
      nextData.statusCounts = buildVisibleStatusCounts(this._serverStatusCounts, this.data.statusFilters);
    } else if (state.errorPhase === 'reload') {
      this._serverStatusCounts = null;
      nextData.statusCounts = { unclaimed: 0, part: 0, all: 0 };
    }
    this.setData(nextData);
    if (!event.append && event.meta && event.meta.statusSwitch) {
      listMotion.runListMotionUpdate(this, { nextItems: visibleList, visibleKey: 'motionListData', timerKey: '_claimMotionTimer' });
    } else {
      if (this._claimMotionTimer) clearTimeout(this._claimMotionTimer);
      this._claimMotionTimer = null;
      this.setData({ motionListData: listMotion.buildVisibleMotionItems(visibleList) });
    }

    // 追加页不重播卡片入场动画
    if (!event.append) this.triggerEnter();

    if (event.type === 'success' && event.meta && event.meta.toast) {
      wx.showToast({ title: event.meta.toast, icon: 'none' });
    }

    if (event.type === 'error') {
      this.handleClaimListFailure(state.error);
    }

    wx.stopPullDownRefresh();
  },
  handleClaimListFailure: function (error) {
    if (error && error.result && auth.isAuthFailure(error.result)) {
      auth.handleUnauthorized({ message: error.result.msg || '登录状态已失效，请重新登录', context: error.result.context, isCurrent: () => !this._disposed });
      return;
    }
    wx.showToast({ title: (error && error.message) || TEXTS.loadFailed, icon: 'none' });
  },

  collectFilters: function () {
    return {
      keyword: normalizeString(this.data.filterKeyword),
      claimRefNo: normalizeString(this.data.filterClaimRefNo),
      receiptCompany: getSelected(this.data.receiptCompanyOptions, this.data.filterReceiptCompany),
      status: getSelected(this.data.statusOptions, this.data.filterStatus),
      customerName: normalizeString(this.data.filterCustomerName),
      abstractText: normalizeString(this.data.filterAbstract),
      worker: getSelected(this.data.workerOptions, this.data.filterWorker),
      dateFrom: normalizeString(this.data.filterDateFrom),
      dateTo: normalizeString(this.data.filterDateTo)
    };
  },

  onKeywordConfirm: function () { this.submitFilter(); },

  submitFilter: function () {
    var self = this;
    var filters = self.collectFilters();
    self._initialFilterPromptActive = false;
    self.closeFilter();
    self.loadListAfterInitialSkeleton(function () {
      // 成功提示由分页回调按 meta 发出
      self.loadClaimList({ mode: 'search', filters: filters }, { toast: TEXTS.filterApplied });
    });
  },

  resetFilter: function () {
    this.setData({
      filterKeyword: '',
      filterClaimRefNo: '',
      filterReceiptCompany: 0,
      filterStatus: 0,
      filterCustomerName: '',
      filterAbstract: '',
      filterWorker: 0,
      filterDateFrom: '',
      filterDateTo: ''
    });
  },

  runDefaultFilterQuery: function () {
    var self = this;
    self.resetFilter();
    self._initialFilterPromptActive = false;
    self.closeFilter();
    self.loadListAfterInitialSkeleton(function () {
      self.loadClaimList({ mode: 'default', filters: {} });
    });
  },

  toggleStatusFilter: function (e) {
    var key = normalizeString(e.currentTarget.dataset.status);
    if (!Object.prototype.hasOwnProperty.call(this.data.statusFilters, key)) return;
    var next = Object.assign({}, this.data.statusFilters);
    next[key] = !next[key];
    // 未勾选项角标归零；保留已提交高级条件，按可见状态从第一页重新分页。
    this.setData({
      statusFilters: next,
      statusCounts: buildVisibleStatusCounts(this._serverStatusCounts, next)
    });
    var query = this._activeQuery || { mode: 'default', filters: {} };
    return this.loadClaimList({ mode: query.mode, filters: query.filters, statusFilters: next }, { statusSwitch: true });
  },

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
        if (!this.data.filterVisible) this.releasePageScrollLock();
        if (prefix === 'filter' && this._initialFilterPromptActive && !this.data.hasLoaded && this.loadListAfterInitialSkeleton) {
          this._initialFilterPromptActive = false;
          this.loadListAfterInitialSkeleton(function () {
            this.loadClaimList({ mode: 'default', filters: {} });
          });
        }
      }.bind(this));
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
  toggleSearchPanel: function () {
    if (this.data.filterVisible) this.closeFilter();
    else this.openFilter();
  },

  onCardTap: function (e) {
    // 动画中的离场项仍在 DOM 中；只允许打开当前查询可见集合中的记录。
    var id = normalizeString(e.currentTarget.dataset.id);
    var card = this.data.listData.find(function (item) { return item.id === id; });
    if (!card) return;
    this.openDetail(card);
  },

  openDetail: function (card) {
    var self = this;
    // 与 PaymentBrowse 一致：每次打开/关闭使旧详情响应失效。
    var requestSeq = self._detailRequestSeq = (self._detailRequestSeq || 0) + 1;
    if (self._detailEnterTimer) clearTimeout(self._detailEnterTimer);
    if (self._detailCloseTimer) clearTimeout(self._detailCloseTimer);
    self._detailCloseTimer = null;
    var isCurrent = function () { return !self._disposed && self._detailRequestSeq === requestSeq && self.data.detailVisible; };
    self.setData({
      detailVisible: true,
      detailEntered: false,
      detailLoading: true,
      detailHeader: card,
      // 详情只使用成功接口返回的原始 DTO；不把卡片字段误映射为零金额。
      detailRowPairs: []
    });
    self._detailEnterTimer = setTimeout(function () {
      self._detailEnterTimer = null;
      if (isCurrent()) self.setData({ detailEntered: true });
    }, DRAWER_OPEN_DELAY_MS);
    return self.requestApi(ENDPOINTS.detail, { id: card.claimId || card.id }, TEXTS.detailFailed).then(function (result) {
      if (!isCurrent()) return;
      var detail = result.data || result.Data || {};
      var decorated = decorateList([detail])[0] || card;
      self.setData({
        detailLoading: false,
        detailHeader: decorated,
        detailRowPairs: buildRowPairs(buildDetailRows(detail))
      });
    }).catch(function (error) {
      if (!isCurrent() || (error && error.discarded)) return;
      wx.showToast({ title: (error && error.message) || TEXTS.detailFailed, icon: 'none' });
      self.closeDetail();
    });
  },

  closeDetail: function () {
    var self = this;
    self._detailRequestSeq = (self._detailRequestSeq || 0) + 1;
    if (self._detailEnterTimer) clearTimeout(self._detailEnterTimer);
    if (self._detailCloseTimer) clearTimeout(self._detailCloseTimer);
    self._detailEnterTimer = null;
    this.setData({ detailEntered: false });
    self._detailCloseTimer = setTimeout(function () {
      self._detailCloseTimer = null;
      if (!self._disposed) self.setData({ detailVisible: false, detailLoading: false, detailRowPairs: [] });
    }, DRAWER_ANIMATION_MS);
  },

  goBack: function () {
    if (this.data.detailVisible) { this.closeDetail(); return; }
    if (this.data.filterVisible) { this.closeFilter(); return; }
    wx.navigateBack();
  },

  onPickerChange: function (e) {
    var field = normalizeString(e.currentTarget.dataset.field);
    var data = {};
    if (!field) return;
    data[field] = Number(e.detail.value) || 0;
    this.setData(data);
  },

  onInput: function (e) {
    var field = normalizeString(e.currentTarget.dataset.field);
    var data = {};
    if (!field) return;
    data[field] = e.detail.value;
    this.setData(data);
  },

  onDateChange: function (e) { this.onInput(e); },

  clearFilterInput: function (e) {
    var field = normalizeString(e.currentTarget.dataset.field);
    var data = {};
    if (!field) return;
    data[field] = '';
    this.setData(data);
  },

  noop: function () {},

  // 系统返回/侧滑：顶层遮罩优先关闭
  getOpenOverlayClosers: function () {
    var list = [];
    var self = this;
    if (self.data.detailVisible && typeof self.closeDetail === 'function') {
      list.push(function () { self.closeDetail(); });
    }
    if (self.data.filterVisible && typeof self.closeFilter === 'function') {
      list.push(function () { self.closeFilter(); });
    }
    return list;
  },

}, {"title":"领用","customNavigation":true}));
