'use strict';

var auth = require('../../../utils/auth');
var common = require('../../Apply/quickapply/common');
var createPagination = require('../../../utils/pagination').createPagination;
var listMotion = require('../../../utils/list-motion');

var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

var DEFAULT_ALL = 'All';
var DEFAULT_PAGE_SIZE = 20;
// 旧页查询结果超过 100 条时 alert 提醒收窄条件（IncomeBrowse.html:500-503）
var MANY_RESULT_THRESHOLD = 100;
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
  list: '/api/FinanceManagement/GetIncomeBrowseList',
  options: '/api/FinanceManagement/GetIncomeSearchOptions',
  detail: '/api/FinanceManagement/GetIncomeDetail',
  claimCustomers: '/api/FinanceManagement/SearchIncomeClaimCustomers',
  claimRefNos: '/api/FinanceManagement/GetIncomeClaimRefNos',
  claimReceipts: '/api/FinanceManagement/GetIncomeClaimReceipts',
  saveClaim: '/api/FinanceManagement/SaveIncomeClaim',
  usedlog: '/api/Document/SaveUsedlog'
};

var TEXTS = {
  pageTitle: '到款台账',
  resultTitle: '到款查询',
  searchResultTitle: '到款查询结果',
  filterTitle: '筛选条件',
  keywordLabel: '关键字',
  keywordPlaceholder: '搜索用户、摘要、银行流水、状态',
  companyLabel: '收款单位',
  statusLabel: '认领情况',
  customerLabel: '到款用户名称',
  customerPlaceholder: '输入用户名',
  abstractLabel: '到款摘要',
  abstractPlaceholder: '输入到款摘要',
  dateFromLabel: '交易日期 从',
  dateToLabel: '交易日期 至',
  selectDate: '选择日期',
  defaultQuery: '默认查询',
  submit: '查询',
  countPrefix: '共 ',
  countSuffix: ' 条记录',
  totalAmount: '总额',
  claimedAmount: '已领',
  spareAmount: '未领',
  unclaimedTab: '未认领',
  partTab: '部分认领',
  allTab: '已认领',
  emptyText: '暂无到款记录',
  emptyHint: '当前条件下没有匹配的到款',
  loadFailed: '加载到款列表失败',
  optionsFailed: '加载筛选条件失败',
  detailFailed: '加载到款详情失败',
  detailLoading: '正在核对到款信息…',
  detailRetry: '重新加载',
  claimLookupLoading: '正在加载关联信息…',
  missingFeeTitle: '合计说明',
  missingFeeSuffix: '未填写，合计按 0 元计入。',
  clearDate: '清除',
  usedlogFailed: '保存使用日志失败',
  saveFailed: '认领保存失败',
  filterApplied: '已应用搜索条件',
  loadingMore: '加载中...',
  noMoreData: '没有更多了',
  manyResultTip: '查询结果超过100个，为便于浏览，请选择条件，缩小查询范围！',
  retryHint: '请检查网络后重试',
  retryAction: '重试刷新',
  transactionLabel: '交易',
  receiptLabel: '收款',
  claimLabel: '认领',
  memoLabel: '备注',
  detailTitle: '到款认领',
  closeText: '关闭',
  saveText: '认领保存',
  claimCustomerName: '到款用户名称',
  amountReceived: '到款金额',
  spareReceived: '未领金额',
  amountAttribute: '到款属性',
  claimType: '领用类别',
  claimKeyword: '关键字',
  claimKeywordPlaceholder: '请输入用户关键字',
  claimUser: '用户名称',
  claimRef: '关联号码',
  claimReceipt: '发票号码',
  claimAmount: '认领金额',
  claimSpare: '未领金额',
  claimRemarks: '认领备注',
  pleaseSelect: '请选择',
  noReceipt: '未开发票',
  multiReceipt: '多张发票，请选择',
  inputKeyword: '请输入关键字查询',
  amountRequired: '认领金额不能为空或为0',
  amountTooLarge: '认领金额大于未领金额',
  refRequired: '请选择关联号码',
  saved: '已成功领用！',
  tipTitle: '提示',
  saveConfirm: '确实要保存吗？',
  saveCanceled: '已经取消了保存操作',
  currencyLabel: '元',
  emptyValue: common.DEFAULT_EMPTY_TEXT
};

var COMPANY_OPTIONS = [DEFAULT_ALL, '北京天勤安捷', '上海天勤安捷', '北京瑞祥科服', '北京富瑞特斯', '上海先祺工贸', '上海楚祺工贸'];
var STATUS_OPTIONS = [DEFAULT_ALL, '已认领', '部分认领', '未认领'];
var ATTRIBUTE_OPTIONS = ['票据', '现金', '预付款', '保证金'];
var CLAIM_TYPE_OPTIONS = [
  { value: 'FP', label: '发票' },
  { value: 'SF', label: '收费单' },
  { value: 'HT', label: '合同' }
];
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
function getSelected(options, index) {
  var list = Array.isArray(options) && options.length ? options : [DEFAULT_ALL];
  return normalizeString(list[index]) || DEFAULT_ALL;
}
function buildSummaryText(totalCount) { return TEXTS.countPrefix + totalCount + TEXTS.countSuffix; }
function getStatusKey(status) { return STATUS_KEYS[normalizeString(status)] || 'unclaimed'; }
function statusLabel(key) {
  if (key === 'part') return TEXTS.partTab;
  if (key === 'all') return TEXTS.allTab;
  return TEXTS.unclaimedTab;
}
function decorateList(list, indexOffset) {
  var offset = Number(indexOffset) || 0;
  return (Array.isArray(list) ? list : []).map(function (item, index) {
    var status = getStatusKey(getText(item, ['Status', 'status']));
    return {
      id: getText(item, ['IncomeId', 'incomeId', 'Income_ID']) || ('income-' + (offset + index)),
      customerName: formatFieldValue(getText(item, ['CustomerName', 'customerName'])),
      abstractText: formatFieldValue(getText(item, ['Abstract', 'abstract'])),
      bankStatementId: formatFieldValue(getText(item, ['BankStatementId', 'bankStatementId'])),
      transactionType: formatFieldValue(getText(item, ['TransactionType', 'transactionType'])),
      transactionDate: formatFieldValue(getText(item, ['TransactionDate1', 'transactionDate1'])),
      statusText: formatFieldValue(getText(item, ['Status', 'status'])),
      remarks: formatFieldValue(getText(item, ['Remarks', 'remarks'])),
      amountReceived: amountText(item.AmountReceived1 || item.amountReceived1),
      claimAmountTotal: amountText(item.ClaimAmountTatol1 || item.claimAmountTatol1),
      claimAmountSpare: amountText(item.ClaimAmountSpare1 || item.claimAmountSpare1),
      recoderDate: formatFieldValue(getText(item, ['RecoderDate1', 'recoderDate1'])),
      attachFile: getText(item, ['AttachFile', 'attachFile']),
      receiptAccount: formatFieldValue(getText(item, ['ReceiptAccount', 'receiptAccount'])),
      receiptCompany: formatFieldValue(getText(item, ['ReceiptCompany', 'receiptCompany'])),
      claimStatus: status,
      claimStatusLabel: statusLabel(status),
      _refPillStyle: status === 'all' ? 'background: rgba(22, 163, 74, 0.14); color: #15803D;' : (status === 'part' ? 'background: rgba(14, 165, 233, 0.14); color: #0369A1;' : 'background: rgba(245, 158, 11, 0.14); color: #B45309;')
    };
  });
}
function selectedStatuses(filters) {
  return Object.keys(STATUS_KEYS).filter(function (status) { return !!filters[STATUS_KEYS[status]]; });
}
function createEmptyStats() {
  return {
    unclaimed: { count: 0, total: 0, claimed: 0, spare: 0 },
    part: { count: 0, total: 0, claimed: 0, spare: 0 },
    all: { count: 0, total: 0, claimed: 0, spare: 0 }
  };
}
// 服务端 stats 缺省时（旧后端）回退为对已加载记录的本地累加
function buildLocalStats(list) {
  var stats = createEmptyStats();
  (Array.isArray(list) ? list : []).forEach(function (item) {
    var bucket = stats[item.claimStatus] || stats.unclaimed;
    bucket.count += 1;
    bucket.total += Number(item.amountReceived || 0);
    bucket.claimed += Number(item.claimAmountTotal || 0);
    bucket.spare += Number(item.claimAmountSpare || 0);
  });
  return stats;
}
function normalizeStats(raw) {
  if (!raw || typeof raw !== 'object') return null;
  function bucket(source) {
    var item = source || {};
    return {
      count: Number(item.count || item.Count) || 0,
      total: Number(item.amountReceived || item.AmountReceived) || 0,
      claimed: Number(item.claimAmountTatol || item.ClaimAmountTatol) || 0,
      spare: Number(item.claimAmountSpare || item.ClaimAmountSpare) || 0
    };
  }
  return {
    unclaimed: bucket(raw.unclaimed || raw.Unclaimed),
    part: bucket(raw.part || raw.Part),
    all: bucket(raw.all || raw.All)
  };
}
// 旧页口径：只有勾选中的状态才计入角标计数与总额/已领/未领（IncomeBrowse.html:514-640）
function summarizeStats(stats, filters) {
  var enabled = filters || { unclaimed: true, part: true, all: true };
  var source = stats || createEmptyStats();
  var counts = { unclaimed: 0, part: 0, all: 0 };
  var total = 0;
  var claimed = 0;
  var spare = 0;
  ['unclaimed', 'part', 'all'].forEach(function (key) {
    if (!enabled[key]) return;
    var bucket = source[key] || { count: 0, total: 0, claimed: 0, spare: 0 };
    counts[key] = bucket.count;
    total += bucket.total;
    claimed += bucket.claimed;
    spare += bucket.spare;
  });
  return {
    statusCounts: counts,
    totalAmountText: amountText(total),
    claimedAmountText: amountText(claimed),
    spareAmountText: amountText(spare)
  };
}
function buildDetailRows(detail) {
  // 统一读取加工后的卡片字段，列表快照和详情响应共用同一份映射。
  return [
    { label: TEXTS.claimCustomerName, value: detail.customerName, wide: true },
    { label: TEXTS.amountReceived, value: amountText(detail.amountReceived) + TEXTS.currencyLabel },
    { label: TEXTS.spareReceived, value: amountText(detail.claimAmountSpare) + TEXTS.currencyLabel },
    { label: TEXTS.transactionLabel, value: detail.transactionType + ' / ' + detail.transactionDate, wide: true },
    { label: TEXTS.receiptLabel, value: detail.receiptCompany + ' / ' + detail.receiptAccount, wide: true },
    { label: TEXTS.abstractLabel, value: detail.abstractText, wide: true },
    { label: TEXTS.memoLabel, value: detail.remarks, wide: true }
  ].map(function (row) { return { label: row.label, value: formatFieldValue(row.value), wide: !!row.wide }; });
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
function optionLabel(item) {
  if (!item) return TEXTS.pleaseSelect;
  return [item.refNo || item.RefNo, item.starDate || item.StarDate, amountText(item.tatol || item.Tatol)].filter(Boolean).join('___');
}
function normalizeClaimOptions(list) {
  return (Array.isArray(list) ? list : []).map(function (item) {
    var next = Object.assign({}, item);
    next.id = normalizeString(next.id || next.Id);
    next.customerId = normalizeString(next.customerId || next.CustomerId);
    next.customerName = normalizeString(next.customerName || next.CustomerName);
    next.refNo = normalizeString(next.refNo || next.RefNo);
    next.starDate = normalizeString(next.starDate || next.StarDate);
    next.tatol = Number(next.tatol || next.Tatol || 0);
    next.missingFeeItems = normalizeString(next.missingFeeItems || next.MissingFeeItems);
    next.displayLabel = next.customerName || optionLabel(next);
    return next;
  });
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
    visibleCount: 0,
    hasStats: false,
    listLoadState: 'hidden',
    hasListError: false,
    showManyResultTip: false,
    statusFilters: { unclaimed: true, part: true, all: true },
    statusCounts: { unclaimed: 0, part: 0, all: 0 },
    totalAmountText: '0.00',
    claimedAmountText: '0.00',
    spareAmountText: '0.00',
    filterVisible: false,
    filterEntered: false,
    filterPanelStyle: buildDrawerPanelStyle('100%', DRAWER_PANEL_TRANSITION),
    filterBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
    filterKeyword: '',
    filterReceiptCompany: 0,
    filterStatus: 0,
    filterCustomerName: '',
    filterAbstract: '',
    filterDateFrom: '',
    filterDateTo: '',
    receiptCompanyOptions: COMPANY_OPTIONS,
    statusOptions: STATUS_OPTIONS,
    detailVisible: false,
    detailEntered: false,
    detailLoading: false,
    detailReady: false,
    detailError: false,
    detailHeader: {},
    detailRowPairs: [],
    amountAttributeOptions: ATTRIBUTE_OPTIONS,
    claimTypeOptions: CLAIM_TYPE_OPTIONS,
    claimAttribute: 0,
    claimType: 0,
    claimKeyword: '',
    claimCustomerOptions: [],
    claimCustomerIndex: -1,
    claimRefOptions: [],
    claimRefIndex: -1,
    claimReceiptOptions: [],
    claimReceiptIndex: -1,
    claimAmount: '',
    claimAmountSpare: '',
    claimRemarks: '',
    claimMissingFeeItems: '',
    claimLookupLoading: false,
    isClaimSaving: false
  },

  onLoad: function () {
    // 最近一次已提交查询（mode + filters），下拉刷新与关闭抽屉的兜底加载复用
    this._appliedQuery = { mode: 'default', filters: {} };
    // 服务端按完整筛选聚合的三状态计数与金额（stats 缺省时回退为已加载记录本地累加）
    this._stats = null;
    this._lastStats = null;
    this._listGeneration = 0;
    this._claimVersion = 0;
    this._disposed = false;
    this.syncNavLayout();
    this.prepareInitialFilterDialog();
    this.loadOptions();
    this.saveUsedLog();
  },
  onReady: function () {
    this.openInitialFilterDialog();
  },
  onShow: function () { this.syncNavLayout(); },

  onPageScroll: function (e) {
    this._pageScrollTop = Math.max(0, Number(e && e.scrollTop) || 0);
  },
  onPullDownRefresh: function () {
    // 沿用最近一次已提交查询重载第 1 页；结束刷新由分页回调统一处理
    this.loadList();
  },
  onReachBottom: function () {
    if (this.data.filterVisible || this.data.detailVisible) return;
    // 页码、互斥与「没有更多」判断都交给公共分页工具
    this.getListPagination().loadMore();
  },
  onUnload: function () {
    this._disposed = true;
    this._detailContext = null;
    this._claimVersion += 1;
    this._listGeneration += 1;
    if (this._pagination) {
      this._pagination.dispose();
      this._pagination = null;
    }
    ['_enterTimer', '_initialFilterTimer', '_filterEnterTimer', '_filterCloseTimer', '_detailEnterTimer', '_detailCloseTimer', '_incomeMotionTimer'].forEach(function (key) {
      if (this[key]) clearTimeout(this[key]);
      this[key] = null;
    }, this);
  },
  syncNavLayout: function () { this.setData(common.getNavLayout()); },
  // 复用 ClaimBrowse 的完整使用日志字段；姓名和登录名由服务端会话解析。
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
      // 微信没有可靠的平板判定，保持与其他迁移页一致。
    } catch (e) { /* 设备信息不可用时仍记录页面访问。 */ }
    return this.requestApi(ENDPOINTS.usedlog, Object.assign({ page: '/TQM/finance/IncomeBrowse.html' }, device), TEXTS.usedlogFailed).catch(function () {});
  },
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
  triggerEnter: function (isCurrent) {
    var self = this;
    if (self._enterTimer) clearTimeout(self._enterTimer);
    self.setData({ isEntered: false });
    self._enterTimer = setTimeout(function () {
      if (!self._disposed && (!isCurrent || isCurrent())) self.setData({ isEntered: true });
    }, ENTER_DELAY_MS);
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
      self.setData({
        receiptCompanyOptions: normalizeOptions(data.receiptCompanyOptions || data.ReceiptCompanyOptions, COMPANY_OPTIONS),
        statusOptions: normalizeOptions(data.statusOptions || data.StatusOptions, STATUS_OPTIONS)
      });
    }).catch(function (error) { wx.showToast({ title: (error && error.message) || TEXTS.optionsFailed, icon: 'none' }); });
  },
  restoreDefaultList: function () { return this.loadList({ mode: 'default', filters: {} }); },
  loadListAfterInitialSkeleton: function (loadFn) {
    if (typeof loadFn !== 'function') return;
    if (this.data.isLoading && !this.data.hasLoaded) {
      this.setData({ isLoading: false }, function () { loadFn.call(this); }.bind(this));
      return;
    }
    loadFn.call(this);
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

  loadList: function (query, meta) {
    // query 快照含 mode 与整套筛选条件；缺省沿用最近一次已提交查询
    var nextQuery = query || this._appliedQuery || { mode: 'default', filters: {} };
    this._appliedQuery = {
      mode: nextQuery.mode === 'search' ? 'search' : 'default',
      filters: Object.assign({}, nextQuery.filters || {}),
      visibleStatuses: selectedStatuses(this.data.statusFilters)
    };
    return this.getListPagination().reload(this._appliedQuery, meta || {});
  },

  retryList: function () {
    return this.getListPagination().retry();
  },

  fetchListPage: function (request) {
    var self = this;
    var query = request.query || {};
    var generation = self._listGeneration;
    var payload = {
      mode: query.mode === 'search' ? 'search' : 'default',
      filters: Object.assign({}, query.filters || {}),
      visibleStatuses: query.visibleStatuses,
      pageNo: request.pageNo,
      pageSize: request.pageSize
    };
    return self.requestApi(ENDPOINTS.list, payload, TEXTS.loadFailed).then(function (result) {
      var data = result.data || {};
      // 服务端按完整筛选聚合的三状态计数与金额，随每页响应带回
      if (!self._disposed && generation === self._listGeneration) {
        self._lastStats = { stats: normalizeStats(data.stats || data.Stats), totalCount: Number(data.totalCount || data.TotalCount) || 0 };
      }
      // 卡片兜底 id 使用全局已加载数量，避免追加页与首页重复
      var list = decorateList(data.list || data.List || [], request.loadedCount);
      var pageNo = Number(data.pageNo || data.PageNo) || request.pageNo;
      var pageSize = Number(data.pageSize || data.PageSize) || request.pageSize;
      var totalCount = Number(data.visibleCount != null ? data.visibleCount : (data.VisibleCount != null ? data.VisibleCount : data.totalCount || data.TotalCount));
      if (!Number.isFinite(totalCount) || totalCount < request.loadedCount + list.length) totalCount = request.loadedCount + list.length;
      return {
        list: list,
        pageNo: pageNo,
        pageSize: pageSize,
        totalCount: totalCount,
        hasMore: typeof data.hasMore === 'boolean' ? data.hasMore : (typeof data.HasMore === 'boolean' ? data.HasMore : pageNo * pageSize < totalCount)
      };
    });
  },

  applyListPagination: function (state, event) {
    var listLoadState = 'hidden';
    if (state.list.length && !state.isLoading) {
      if (state.isLoadingMore) listLoadState = 'loading';
      else if (state.errorPhase === 'more') listLoadState = 'error';
      else if (!state.hasMore) listLoadState = 'finished';
    }

    var loadingData = {
      isLoading: state.isLoading,
      hasListError: state.errorPhase === 'reload',
      listLoadState: listLoadState
    };

    if (event.type === 'start') {
      this._listGeneration += 1;
      if (this._incomeMotionTimer) clearTimeout(this._incomeMotionTimer);
      this._incomeMotionTimer = null;
      if (this._enterTimer) clearTimeout(this._enterTimer);
      this._enterTimer = null;
      // 新查询期间先撤掉上一轮的超量提示，避免与尚未返回的结果不符
      this.setData(event.append ? loadingData : Object.assign({}, loadingData, { showManyResultTip: false, hasStats: false }));
      return;
    }

    if (event.type === 'discarded') {
      this.setData(loadingData);
      return;
    }

    var query = event.query || {};
    if (event.type === 'success') {
      this._stats = (this._lastStats && this._lastStats.stats) || buildLocalStats(state.list);
    } else if (!event.append) {
      this._stats = createEmptyStats();
      this._lastStats = null;
    }
    var searchTotal = this._lastStats ? this._lastStats.totalCount : state.totalCount;
    var nextData = Object.assign({}, loadingData, {
      rawListData: state.list,
      listData: state.list,
      totalCount: searchTotal,
      visibleCount: state.totalCount,
      summaryText: buildSummaryText(searchTotal),
      resultTitle: query.mode === 'search' ? TEXTS.searchResultTitle : TEXTS.resultTitle,
      hasLoaded: state.hasLoaded,
      hasStats: state.errorPhase !== 'reload',
      // 旧页超过 100 条 alert 提醒收窄条件；分页展示后改为标题卡片下的常驻提示气泡
      showManyResultTip: state.errorPhase !== 'reload' && searchTotal > MANY_RESULT_THRESHOLD
    });
    Object.assign(nextData, summarizeStats(this._stats, this.data.statusFilters));
    this.setData(nextData);
    if (event.type === 'success' && !event.append && event.meta && event.meta.statusChanged) {
      listMotion.runListMotionUpdate(this, { nextItems: state.list, visibleKey: 'motionListData', timerKey: '_incomeMotionTimer' });
    } else {
      this.setData({ motionListData: listMotion.buildVisibleMotionItems(state.list) });
    }

    // 追加页不重播卡片入场动画
    if (!event.append && (!(event.meta && event.meta.statusChanged) || !this.data.isEntered)) this.triggerEnter(event.isCurrent);

    if (event.type === 'success' && !event.append && event.meta && event.meta.fromFilter) {
      wx.showToast({ title: TEXTS.filterApplied, icon: 'none' });
    }

    if (event.type === 'error') {
      wx.showToast({ title: (state.error && state.error.message) || TEXTS.loadFailed, icon: 'none' });
    }

    // 仅有效请求的结束事件在此结束下拉刷新提示（start 已提前 return）
    wx.stopPullDownRefresh();
  },
  collectFilters: function () {
    return {
      keyword: normalizeString(this.data.filterKeyword),
      receiptCompany: getSelected(this.data.receiptCompanyOptions, this.data.filterReceiptCompany),
      status: getSelected(this.data.statusOptions, this.data.filterStatus),
      customerName: normalizeString(this.data.filterCustomerName),
      abstract: normalizeString(this.data.filterAbstract),
      dateFrom: normalizeString(this.data.filterDateFrom),
      dateTo: normalizeString(this.data.filterDateTo)
    };
  },
  submitFilter: function () {
    var self = this;
    var filters = self.collectFilters();
    self._initialFilterPromptActive = false;
    self.closeFilter();
    self.loadListAfterInitialSkeleton(function () {
      // 成功提示由分页回调按 meta.fromFilter 发出
      self.loadList({ mode: 'search', filters: filters }, { fromFilter: true });
    });
  },
  resetFilter: function () {
    this.setData({ filterKeyword: '', filterReceiptCompany: 0, filterStatus: 0, filterCustomerName: '', filterAbstract: '', filterDateFrom: '', filterDateTo: '' });
  },
  runDefaultFilterQuery: function () {
    var self = this;
    self.resetFilter();
    self._initialFilterPromptActive = false;
    self.closeFilter();
    self.loadListAfterInitialSkeleton(function () {
      self.restoreDefaultList();
    });
  },
  toggleStatusFilter: function (e) {
    var key = normalizeString(e.currentTarget.dataset.status);
    if (!key) return;
    var next = Object.assign({}, this.data.statusFilters);
    next[key] = !next[key];
    if (!next.unclaimed && !next.part && !next.all) next[key] = true;
    if (next[key] === this.data.statusFilters[key]) return;
    // 状态属于分页查询快照；统计仍取搜索全集，不能只过滤已加载卡片。
    var summary = summarizeStats(this._stats, next);
    this.setData(Object.assign({
      statusFilters: next
    }, summary));
    return this.loadList(null, { statusChanged: true });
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
        if (prefix === 'filter' && this._initialFilterPromptActive && !this.data.hasLoaded && this.loadListAfterInitialSkeleton && this.restoreDefaultList) {
          this._initialFilterPromptActive = false;
          this.loadListAfterInitialSkeleton(function () {
            this.restoreDefaultList().catch(function () {});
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
  toggleSearchPanel: function () { if (this.data.filterVisible) this.closeFilter(); else this.openFilter(); },
  onCardTap: function (e) {
    if (this.data.isLoading || this.data.isClaimSaving) return;
    var id = normalizeString(e.currentTarget.dataset.id);
    var card = id ? this.data.listData.find(function (item) { return item.id === id; }) : this.data.listData[Number(e.currentTarget.dataset.index)];
    if (!card) return;
    this.openDetail(card);
  },
  openDetail: function (card) {
    var self = this;
    if (self.data.isClaimSaving || self._disposed) return;
    if (self._detailEnterTimer) clearTimeout(self._detailEnterTimer);
    if (self._detailCloseTimer) clearTimeout(self._detailCloseTimer);
    var context = { id: card.id };
    self._detailContext = context;
    self._claimVersion += 1;
    self._claimConfirming = false;
    self.setData({
      detailVisible: true,
      detailEntered: false,
      detailLoading: true,
      detailReady: false,
      detailError: false,
      detailHeader: card,
      detailRowPairs: buildRowPairs(buildDetailRows(card)),
      claimAttribute: 0,
      claimType: 0,
      claimKeyword: '',
      claimCustomerOptions: [],
      claimCustomerIndex: -1,
      claimRefOptions: [],
      claimRefIndex: -1,
      claimReceiptOptions: [],
      claimReceiptIndex: -1,
      claimAmount: '',
      claimAmountSpare: card.claimAmountSpare || '',
      claimRemarks: '',
      claimMissingFeeItems: '',
      claimLookupLoading: false
    });
    self._detailEnterTimer = setTimeout(function () {
      if (self.isCurrentDetail(context)) self.setData({ detailEntered: true });
    }, DRAWER_OPEN_DELAY_MS);
    return self.requestApi(ENDPOINTS.detail, { id: context.id }, TEXTS.detailFailed).then(function (result) {
      if (!self.isCurrentDetail(context)) return;
      var detail = result.data || result.Data || {};
      if (getText(detail, ['IncomeId', 'incomeId', 'Income_ID']) !== context.id) throw new Error(TEXTS.detailFailed);
      var decorated = decorateList([detail])[0];
      self.setData({
        detailLoading: false,
        detailReady: true,
        detailError: false,
        detailHeader: decorated,
        detailRowPairs: buildRowPairs(buildDetailRows(decorated)),
        claimAmountSpare: decorated.claimAmountSpare || ''
      });
    }).catch(function (error) {
      if (!self.isCurrentDetail(context)) return;
      wx.showToast({ title: (error && error.message) || TEXTS.detailFailed, icon: 'none' });
      self.setData({ detailLoading: false, detailReady: false, detailError: true });
    });
  },
  isCurrentDetail: function (context) {
    return !this._disposed && !!context && this._detailContext === context && this.data.detailVisible;
  },
  canEditClaim: function () {
    return this.isCurrentDetail(this._detailContext) && this.data.detailReady && !this.data.isClaimSaving && !this._claimConfirming;
  },
  retryDetail: function () {
    if (!this.data.detailVisible || this.data.detailLoading) return;
    return this.openDetail(this.data.detailHeader);
  },
  closeDetail: function () {
    var self = this;
    if (self.data.isClaimSaving) return;
    self._detailContext = null;
    self._claimVersion += 1;
    self._claimConfirming = false;
    if (self._detailEnterTimer) clearTimeout(self._detailEnterTimer);
    if (self._detailCloseTimer) clearTimeout(self._detailCloseTimer);
    this.setData({ detailEntered: false, detailReady: false, detailLoading: false, claimLookupLoading: false });
    self._detailCloseTimer = setTimeout(function () {
      if (!self._disposed && !self._detailContext) self.setData({ detailVisible: false });
    }, DRAWER_ANIMATION_MS);
  },
  goBack: function () {
    if (this.data.detailVisible) { this.closeDetail(); return; }
    if (this.data.filterVisible) { this.closeFilter(); return; }
    wx.navigateBack();
  },
  onPickerChange: function (e) {
    var field = normalizeString(e.currentTarget.dataset.field);
    if (field.indexOf('claim') === 0 && !this.canEditClaim()) return;
    var data = {};
    if (!field) return;
    data[field] = Number(e.detail.value) || 0;
    this.setData(data);
  },
  onInput: function (e) {
    var field = normalizeString(e.currentTarget.dataset.field);
    if (field.indexOf('claim') === 0 && !this.canEditClaim()) return;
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
  onClaimTypeChange: function (e) {
    if (!this.canEditClaim()) return;
    this._claimVersion += 1;
    this.setData({ claimType: Number(e.detail.value) || 0, claimCustomerOptions: [], claimCustomerIndex: -1, claimRefOptions: [], claimRefIndex: -1, claimReceiptOptions: [], claimReceiptIndex: -1, claimAmount: '', claimAmountSpare: this.data.detailHeader.claimAmountSpare || '', claimMissingFeeItems: '', claimLookupLoading: false });
    if (this.data.claimKeyword) this.searchClaimCustomers();
  },
  searchClaimCustomers: function () {
    var self = this;
    if (!self.canEditClaim()) return;
    var keyword = normalizeString(this.data.claimKeyword);
    if (!keyword) { wx.showToast({ title: TEXTS.inputKeyword, icon: 'none' }); return; }
    var context = self._detailContext;
    var version = ++self._claimVersion;
    self.setData({ claimLookupLoading: true, claimCustomerOptions: [], claimCustomerIndex: -1, claimRefOptions: [], claimRefIndex: -1, claimReceiptOptions: [], claimReceiptIndex: -1, claimAmount: '', claimAmountSpare: self.data.detailHeader.claimAmountSpare, claimMissingFeeItems: '' });
    return self.requestApi(ENDPOINTS.claimCustomers, { keyword: keyword, claimType: CLAIM_TYPE_OPTIONS[self.data.claimType].value }, TEXTS.loadFailed).then(function (result) {
      if (!self.isCurrentDetail(context) || version !== self._claimVersion) return;
      self.setData({ claimLookupLoading: false, claimCustomerOptions: normalizeClaimOptions(result.data) });
    }).catch(function (error) { self.handleClaimLookupError(context, version, error); });
  },
  onClaimCustomerChange: function (e) {
    if (!this.canEditClaim()) return;
    var index = Number(e.detail.value);
    this._claimVersion += 1;
    this.setData({ claimCustomerIndex: index, claimRefOptions: [], claimRefIndex: -1, claimReceiptOptions: [], claimReceiptIndex: -1, claimMissingFeeItems: '', claimAmount: '', claimAmountSpare: this.data.detailHeader.claimAmountSpare, claimLookupLoading: false });
    this.loadClaimRefNos();
  },
  loadClaimRefNos: function () {
    var self = this;
    if (!self.canEditClaim()) return;
    var customer = self.data.claimCustomerOptions[self.data.claimCustomerIndex];
    if (!customer) return;
    var context = self._detailContext;
    var version = ++self._claimVersion;
    self.setData({ claimLookupLoading: true });
    return self.requestApi(ENDPOINTS.claimRefNos, { customerId: customer.customerId || customer.CustomerId, claimType: CLAIM_TYPE_OPTIONS[self.data.claimType].value }, TEXTS.loadFailed).then(function (result) {
      if (!self.isCurrentDetail(context) || version !== self._claimVersion) return;
      self.setData({ claimLookupLoading: false, claimRefOptions: normalizeClaimOptions(result.data), claimRefIndex: -1, claimReceiptOptions: [], claimReceiptIndex: -1 });
    }).catch(function (error) { self.handleClaimLookupError(context, version, error); });
  },
  onClaimRefChange: function (e) {
    if (!this.canEditClaim()) return;
    var index = Number(e.detail.value);
    var ref = this.data.claimRefOptions[index];
    this._claimVersion += 1;
    this.setData({ claimRefIndex: index, claimReceiptOptions: [], claimReceiptIndex: -1, claimAmount: '', claimAmountSpare: this.data.detailHeader.claimAmountSpare, claimMissingFeeItems: ref ? ref.missingFeeItems : '', claimLookupLoading: false });
    this.loadClaimReceipts();
  },
  loadClaimReceipts: function () {
    var self = this;
    if (!self.canEditClaim()) return;
    var ref = self.data.claimRefOptions[self.data.claimRefIndex];
    if (!ref) return;
    var context = self._detailContext;
    var version = ++self._claimVersion;
    self.setData({ claimLookupLoading: true });
    return self.requestApi(ENDPOINTS.claimReceipts, { refNo: ref.id || ref.Id, claimType: CLAIM_TYPE_OPTIONS[self.data.claimType].value }, TEXTS.loadFailed).then(function (result) {
      if (!self.isCurrentDetail(context) || version !== self._claimVersion) return;
      var list = normalizeClaimOptions(result.data);
      if (!list.length) list = normalizeClaimOptions([{ id: '0', refNo: TEXTS.noReceipt, starDate: '', tatol: 0 }]);
      else if (list.length > 1) list = normalizeClaimOptions([{ id: '0', refNo: TEXTS.multiReceipt, starDate: '', tatol: 0 }]).concat(list);
      self.setData({ claimLookupLoading: false, claimReceiptOptions: list, claimReceiptIndex: -1 });
      if (list.length === 1) self.setData({ claimReceiptIndex: 0 }, self.updateClaimAmountByReceipt);
    }).catch(function (error) { self.handleClaimLookupError(context, version, error); });
  },
  handleClaimLookupError: function (context, version, error) {
    if (!this.isCurrentDetail(context) || version !== this._claimVersion) return;
    this.setData({ claimLookupLoading: false });
    wx.showToast({ title: (error && error.message) || TEXTS.loadFailed, icon: 'none' });
  },
  onClaimReceiptChange: function (e) {
    if (!this.canEditClaim()) return;
    this.setData({ claimReceiptIndex: Number(e.detail.value) || 0 }, this.updateClaimAmountByReceipt);
  },
  updateClaimAmountByReceipt: function () {
    var receipt = this.data.claimReceiptOptions[this.data.claimReceiptIndex];
    var spare = Number(this.data.detailHeader.claimAmountSpare || 0);
    var receiptAmount = Number(receipt && (receipt.tatol || receipt.Tatol) || 0);
    if (!receipt) return;
    if (receiptAmount > spare) this.setData({ claimAmount: amountText(spare), claimAmountSpare: '0.00' });
    else this.setData({ claimAmount: amountText(receiptAmount), claimAmountSpare: amountText(spare - receiptAmount) });
  },
  onClaimAmountInput: function (e) {
    if (!this.canEditClaim()) return;
    var value = String(e.detail.value || '').replace(/[^\d.]/g, '').replace(/\.{2,}/g, '.').replace(/^(\d+)\.(\d\d).*$/, '$1.$2');
    var spare = Number(this.data.detailHeader.claimAmountSpare || 0);
    var amount = Number(value || 0);
    this.setData({ claimAmount: value, claimAmountSpare: amountText(spare - amount) });
  },
  saveClaim: function () {
    var self = this;
    if (!self.canEditClaim() || self.data.claimLookupLoading) return;
    var context = self._detailContext;
    var amount = Number(self.data.claimAmount || 0);
    var spare = Number(self.data.claimAmountSpare || 0);
    var ref = self.data.claimRefOptions[self.data.claimRefIndex];
    var receipt = self.data.claimReceiptOptions[self.data.claimReceiptIndex];
    var customer = self.data.claimCustomerOptions[self.data.claimCustomerIndex];
    var claimType = CLAIM_TYPE_OPTIONS[self.data.claimType].value;
    // 校验错误合并为一条提示（对齐旧页 strTEMP 合并 alert）；FP+未开发票 按旧页实际行为放行（旧校验条件恒假，HandlerF 兜底 Receipt_ID=RefID）
    var errors = [];
    if (!amount) errors.push(TEXTS.amountRequired);
    if (spare < -0.005) errors.push(TEXTS.amountTooLarge);
    if (!ref) errors.push(TEXTS.refRequired);
    if (errors.length) { wx.showToast({ title: errors.join('；'), icon: 'none' }); return; }
    // 确认框使用完整快照，回调不能再从已切换的详情/表单混取字段。
    var payload = {
      incomeId: context.id,
      customerId: customer && (customer.customerId || customer.CustomerId),
      claimRefNo: ref.id || ref.Id,
      claimReceipt: receipt ? (receipt.id || receipt.Id) : '0',
      claimAmount: amount,
      claimAmountSpare: spare,
      claimRemarks: normalizeString(self.data.claimRemarks),
      amountAttribute: ATTRIBUTE_OPTIONS[self.data.claimAttribute],
      claimType: claimType
    };
    self._claimConfirming = true;
    // 对齐旧页保存前 confirm（IncomeBrowse.html:932,949-951）
    wx.showModal({
      title: TEXTS.tipTitle,
      content: TEXTS.saveConfirm,
      success: function (res) {
        if (!self.isCurrentDetail(context)) return;
        self._claimConfirming = false;
        if (!res.confirm) {
          wx.showToast({ title: TEXTS.saveCanceled, icon: 'none' });
          return;
        }
        self.submitClaim(payload, context);
      },
      fail: function () { if (self.isCurrentDetail(context)) self._claimConfirming = false; }
    });
  },
  submitClaim: function (payload, context) {
    var self = this;
    if (!self.isCurrentDetail(context) || !self.canEditClaim() || payload.incomeId !== context.id) return;
    self.setData({ isClaimSaving: true });
    self.requestApi(ENDPOINTS.saveClaim, payload, TEXTS.saveFailed).then(function (result) {
      if (!self.isCurrentDetail(context)) return;
      wx.showToast({ title: result.msg || TEXTS.saved, icon: 'none' });
      self.setData({ isClaimSaving: false });
      self.closeDetail();
      self.loadList().catch(function () {});
    }).catch(function (error) {
      if (!self.isCurrentDetail(context)) return;
      self.setData({ isClaimSaving: false });
      wx.showToast({ title: (error && error.message) || TEXTS.saveFailed, icon: 'none' });
    });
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

}, {"title":"到款","customNavigation":true}));
