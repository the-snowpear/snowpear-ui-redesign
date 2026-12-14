'use strict';

var auth = require('../../../utils/auth');
var common = require('../../Apply/quickapply/common');
var createPagination = require('../../../utils/pagination').createPagination;
var listMotion = require('../../../utils/list-motion');

var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

var DEFAULT_ALL = 'All';
var DEFAULT_PAGE_SIZE = 20;
// 旧页查询结果超 100 条时 alert 提醒收窄条件（ReceiptBrowse.html:462-465）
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
var REQUEST_ENDPOINTS = {
  list: '/api/FinanceManagement/GetReceiptBrowseList',
  options: '/api/FinanceManagement/GetReceiptSearchOptions',
  detail: '/api/FinanceManagement/GetReceiptDetail'
};
// 使用日志页面标识（对齐旧页 location.pathname 的替代：小程序 route）
var USED_LOG_PAGE = '/pages/FinanceManagement/ReceiptBrowse/ReceiptBrowse';

var TEXTS = {
  pageTitle: '发票台账',
  resultTitle: '发票申请查询',
  searchResultTitle: '发票申请查询结果',
  filterTitle: '筛选条件',
  keywordLabel: '关键字',
  keywordPlaceholder: '搜索RefNo、客户、发票号、备注',
  areaLabel: '区域',
  danweiLabel: '开票单位',
  customerLabel: '用户',
  customerPlaceholder: '输入用户名',
  receiptNoLabel: '发票号码',
  receiptNoPlaceholder: '输入发票号码',
  refNoLabel: 'RefNo(合同号)',
  refNoPlaceholder: '输入RefNo',
  neirongLabel: '开票内容',
  projectLabel: '发票项目',
  applyDateFromLabel: '申请时间 从',
  applyDateToLabel: '申请时间 至',
  workerLabel: '申请人',
  statusLabel: '发票状态',
  selectDate: '选择日期',
  clearDate: '清空',
  defaultQuery: '默认查询',
  submit: '查询',
  countPrefix: '共 ',
  countSuffix: ' 条记录',
  totalAmount: '总额',
  paidAmount: '已付',
  unpaidAmount: '未付',
  unpaidTab: '未付款',
  partTab: '部分付款',
  clearTab: '款已清',
  emptyText: '暂无发票申请',
  emptyHint: '当前条件下没有匹配的发票申请',
  loadFailed: '加载发票列表失败',
  optionsFailed: '加载筛选条件失败',
  detailFailed: '加载发票详情失败',
  filterApplied: '已应用搜索条件',
  manyResultTip: '查询结果超过100个，为便于浏览，请选择条件，缩小查询范围！',
  retryHint: '请检查网络后重试',
  retryAction: '重试刷新',
  loadingMore: '加载中...',
  noMoreData: '没有更多了',
  amountLabel: '金额',
  incomeLabel: '到款',
  applyLabel: '申请',
  timeLabel: '时间',
  invoiceLabel: '票号',
  invoiceDateLabel: '开票',
  memoLabel: '备注',
  detailTitle: '发票详情',
  detailLoading: '详情加载中...',
  closeText: '关闭',
  moreFeatureToast: '更多功能完善中',
  emptyValue: common.DEFAULT_EMPTY_TEXT,
  currencyLabel: '元'
};

var STATUS_OPTIONS = [
  { value: '0', label: 'All' },
  { value: '1', label: '未开票' },
  { value: '2', label: '已开票' },
  { value: '3', label: '未到款' },
  { value: '4', label: '已到款' }
];

var CONTENT_OPTIONS = [DEFAULT_ALL, '技术服务费', '商品销售'];
var DEFAULT_OPTIONS = {
  areaOptions: [DEFAULT_ALL],
  danweiOptions: [DEFAULT_ALL],
  projectOptions: [DEFAULT_ALL],
  workerOptions: [DEFAULT_ALL],
  neirongOptions: CONTENT_OPTIONS,
  statusOptions: STATUS_OPTIONS
};

var PILL_STYLES = [
  'background: rgba(245, 158, 11, 0.14); color: #B45309;',
  'background: rgba(14, 165, 233, 0.14); color: #0369A1;',
  'background: rgba(22, 163, 74, 0.14); color: #15803D;'
];

function normalizeString(value) { return common.normalizeString(value); }
function formatFieldValue(value) { return common.formatFieldValue(value); }
function amountText(value) {
  var amount = Number(value || 0);
  return (Number.isFinite(amount) ? amount : 0).toFixed(2);
}
function buildReceiptTitleParts(customerName) {
  var title = normalizeString(customerName);
  var code = '';
  var bracketMatch = title.match(/^(.*)\[([A-Za-z0-9-]{3,})\]$/);
  if (bracketMatch) {
    title = normalizeString(bracketMatch[1]);
    code = bracketMatch[2];
  }
  var marker = '医院';
  var markerIndex = title.lastIndexOf(marker);
  if (!code && markerIndex >= 0) {
    var endIndex = markerIndex + marker.length;
    var suffix = normalizeString(title.slice(endIndex));
    if (/^[A-Za-z0-9-]{3,}$/.test(suffix)) {
      code = suffix;
      title = title.slice(0, endIndex);
    }
  }
  return {
    title: formatFieldValue(title),
    code: code
  };
}
function getText(source, keys) {
  var item = source || {};
  for (var i = 0; i < keys.length; i += 1) {
    var value = normalizeString(item[keys[i]]);
    if (value) return value;
  }
  return '';
}
function normalizeOptions(values) {
  var map = Object.create(null);
  var list = [DEFAULT_ALL];
  (Array.isArray(values) ? values : []).forEach(function (item) {
    var value = normalizeString(item);
    var key = value.toLowerCase();
    if (!value || key === 'all' || map[key]) return;
    map[key] = true;
    list.push(value);
  });
  return list;
}
function normalizeStatusOptions(values) {
  var list = Array.isArray(values) ? values : [];
  return list.length ? list.map(function (item) {
    return { value: normalizeString(item.value || item.Value), label: normalizeString(item.label || item.Label || item.value || item.Value) };
  }) : STATUS_OPTIONS;
}
function findOptionIndex(options, value) {
  var normalized = normalizeString(value);
  var index = (options || []).findIndex(function (item) { return normalizeString(item) === normalized; });
  return index >= 0 ? index : 0;
}
function findStatusIndex(options, value) {
  var normalized = normalizeString(value);
  var index = (options || []).findIndex(function (item) { return normalizeString(item.value) === normalized; });
  return index >= 0 ? index : 0;
}
function getSelected(options, index) {
  var list = Array.isArray(options) && options.length ? options : [DEFAULT_ALL];
  return normalizeString(list[index]) || DEFAULT_ALL;
}
function getSelectedStatus(options, index) {
  var list = Array.isArray(options) && options.length ? options : STATUS_OPTIONS;
  return normalizeString((list[index] || list[0]).value) || '0';
}
function buildSummaryText(totalCount) { return TEXTS.countPrefix + totalCount + TEXTS.countSuffix; }
function getPayStatus(summary, income) {
  var s = Number(summary || 0);
  var i = Number(income || 0);
  if (i === 0) return 'unpaid';
  // 与旧页 ReceiptBrowse.html:517/543 对齐：差额精确为 0 才算款已清，不设容差
  if (s - i === 0) return 'clear';
  return 'part';
}
function statusLabel(status) {
  if (status === 'unpaid') return TEXTS.unpaidTab;
  if (status === 'part') return TEXTS.partTab;
  return TEXTS.clearTab;
}
function decorateList(list, indexOffset) {
  var offset = Number(indexOffset) || 0;
  return (Array.isArray(list) ? list : []).map(function (item, index) {
    var id = getText(item, ['Id', 'id']) || ('receipt-' + (offset + index));
    var summary = Number(item.Summary || item.summary || item.Summary1 || item.summary1 || item.SUMMARY1 || 0);
    var income = Number(item.IncomeAmount || item.incomeAmount || item.IncomeAmount1 || item.incomeAmount1 || 0);
    var status = getPayStatus(summary, income);
    var customerName = getText(item, ['FpKehu1', 'fpKehu1', 'fp_kehu1', 'FpKehu', 'fpKehu', 'CustomerName', 'customerName']);
    var sApparatusId = getText(item, ['SApparatusID', 'SApparatusId', 'sApparatusId']);
    var titleParts = buildReceiptTitleParts(customerName);
    return {
      id: id,
      refNo: getText(item, ['RefNo', 'refNo']),
      fpDanwei: formatFieldValue(getText(item, ['FpDanwei', 'fpDanwei', 'fp_danwei'])),
      fpNeirong: formatFieldValue(getText(item, ['FpNeirong', 'fpNeirong', 'fp_neirong'])),
      customerName: formatFieldValue(customerName),
      cardTitle: titleParts.title,
      cardCode: titleParts.code,
      fpDate: formatFieldValue(getText(item, ['FpDate1', 'fpDate1', 'fp_date1', 'FpDate', 'fpDate'])),
      fpWorker: formatFieldValue(getText(item, ['FpWorker', 'fpWorker'])),
      fpKaipiaoDate: formatFieldValue(getText(item, ['FpKaipiaoDate1', 'fpKaipiaoDate1', 'fp_kaipiao_date1', 'FpKaipiaoDate', 'fpKaipiaoDate'])),
      fpNo: formatFieldValue(getText(item, ['FpNo1', 'fpNo1', 'fp_no1', 'FpNo', 'fpNo'])),
      fpMemo: formatFieldValue(getText(item, ['FpMemo1', 'fpMemo1', 'fp_memo1', 'FpMemo', 'fpMemo'])),
      summary: amountText(summary),
      incomeAmount: amountText(income),
      unpaidAmount: amountText(summary - income),
      payStatus: status,
      payStatusLabel: statusLabel(status),
      area: formatFieldValue(getText(item, ['Area', 'area'])),
      project: formatFieldValue(getText(item, ['FpXiangmu', 'fpXiangmu'])),
      sApparatusId: sApparatusId,
      _refPillStyle: PILL_STYLES[status === 'unpaid' ? 0 : (status === 'part' ? 1 : 2)]
    };
  });
}
function selectedPaymentStatuses(statusFilters) {
  var enabled = statusFilters || { unpaid: true, part: true, clear: true };
  return ['unpaid', 'part', 'clear'].filter(function (key) { return !!enabled[key]; });
}
// 服务端全量统计（与当前查询同一条件，覆盖未加载分页）；字段大小写兼容
function normalizeStats(raw) {
  var s = raw || {};
  function num(value) { var n = Number(value); return Number.isFinite(n) ? n : 0; }
  return {
    unpaidCount: num(s.unpaidCount !== undefined ? s.unpaidCount : s.UnpaidCount),
    partCount: num(s.partCount !== undefined ? s.partCount : s.PartCount),
    clearCount: num(s.clearCount !== undefined ? s.clearCount : s.ClearCount),
    unpaidSummary: num(s.unpaidSummary !== undefined ? s.unpaidSummary : s.UnpaidSummary),
    unpaidIncome: num(s.unpaidIncome !== undefined ? s.unpaidIncome : s.UnpaidIncome),
    partSummary: num(s.partSummary !== undefined ? s.partSummary : s.PartSummary),
    partIncome: num(s.partIncome !== undefined ? s.partIncome : s.PartIncome),
    clearSummary: num(s.clearSummary !== undefined ? s.clearSummary : s.ClearSummary),
    clearIncome: num(s.clearIncome !== undefined ? s.clearIncome : s.ClearIncome)
  };
}
function buildStatusCounts(stats) {
  return { unpaid: stats.unpaidCount, part: stats.partCount, clear: stats.clearCount };
}
// 总额/已付/未付按状态勾选合并（对齐旧页只合计勾选分类的口径，但基于全量统计而非已加载页）
function buildVisibleAmounts(stats, statusFilters) {
  var enabled = statusFilters || { unpaid: true, part: true, clear: true };
  var total = 0;
  var paid = 0;
  if (enabled.unpaid) { total += stats.unpaidSummary; paid += stats.unpaidIncome; }
  if (enabled.part) { total += stats.partSummary; paid += stats.partIncome; }
  if (enabled.clear) { total += stats.clearSummary; paid += stats.clearIncome; }
  return {
    totalAmountText: amountText(total),
    paidAmountText: amountText(paid),
    unpaidAmountText: amountText(total - paid)
  };
}
function buildDetailRows(detail) {
  return [
    { label: TEXTS.customerLabel, value: getText(detail, ['FpKehu', 'fpKehu', 'customerName']), wide: true },
    { label: TEXTS.refNoLabel, value: getText(detail, ['RefNo', 'refNo']) },
    { label: TEXTS.receiptNoLabel, value: getText(detail, ['FpNo', 'fpNo']) },
    { label: TEXTS.danweiLabel, value: getText(detail, ['FpDanwei', 'fpDanwei']), wide: true },
    { label: TEXTS.neirongLabel, value: getText(detail, ['FpNeirong', 'fpNeirong']) },
    { label: TEXTS.projectLabel, value: getText(detail, ['FpXiangmu', 'fpXiangmu']) },
    { label: TEXTS.applyLabel, value: getText(detail, ['FpWorker', 'fpWorker']) + ' / ' + getText(detail, ['FpDate', 'fpDate']), wide: true },
    { label: '开票时间', value: getText(detail, ['FpKaipiaoDate', 'fpKaipiaoDate']) },
    { label: TEXTS.statusLabel, value: statusLabel(getPayStatus(detail.Summary || detail.summary, detail.IncomeAmount || detail.incomeAmount)) },
    { label: TEXTS.amountLabel, value: amountText(detail.Summary || detail.summary) + TEXTS.currencyLabel },
    { label: TEXTS.incomeLabel, value: amountText(detail.IncomeAmount || detail.incomeAmount) + TEXTS.currencyLabel },
    { label: TEXTS.unpaidAmount, value: amountText(Number(detail.Summary || detail.summary || 0) - Number(detail.IncomeAmount || detail.incomeAmount || 0)) + TEXTS.currencyLabel },
    { label: TEXTS.areaLabel, value: getText(detail, ['Area', 'area']) },
    { label: 'SApparatusID', value: getText(detail, ['SApparatusID', 'SApparatusId', 'sApparatusId']) },
    { label: TEXTS.memoLabel, value: getText(detail, ['FpMemo', 'fpMemo']), wide: true }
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
    totalCount: 0,
    listLoadState: 'hidden',
    hasListError: false,
    showManyResultTip: false,
    statusFilters: { unpaid: true, part: true, clear: true },
    statusCounts: { unpaid: 0, part: 0, clear: 0 },
    totalAmountText: '0.00',
    paidAmountText: '0.00',
    unpaidAmountText: '0.00',
    filterVisible: false,
    filterEntered: false,
    filterPanelStyle: buildDrawerPanelStyle('100%', DRAWER_PANEL_TRANSITION),
    filterBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
    filterKeyword: '',
    filterArea: 0,
    filterDanwei: 0,
    filterCustomerName: '',
    filterReceiptNo: '',
    filterRefNo: '',
    filterNeirong: 0,
    filterProject: 0,
    filterDateFrom: '',
    filterDateTo: '',
    filterWorker: 0,
    filterStatus: 0,
    areaOptions: DEFAULT_OPTIONS.areaOptions,
    danweiOptions: DEFAULT_OPTIONS.danweiOptions,
    neirongOptions: DEFAULT_OPTIONS.neirongOptions,
    projectOptions: DEFAULT_OPTIONS.projectOptions,
    workerOptions: DEFAULT_OPTIONS.workerOptions,
    statusOptions: DEFAULT_OPTIONS.statusOptions
  },

  onLoad: function () {
    this._disposed = false;
    this._activeQuery = { mode: 'default', filters: {} };
    this._serverStats = normalizeStats(null);
    this._serverQueryTotal = 0;
    this._loadedList = [];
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
    this.loadReceiptList(this._activeQuery || { mode: 'default', filters: {} });
  },

  onReachBottom: function () {
    if (this.data.filterVisible) return;
    // 页码、互斥与「没有更多」判断都交给公共分页工具
    this.getReceiptPagination().loadMore();
  },

  onUnload: function () {
    this._disposed = true;
    if (this._pagination) {
      this._pagination.dispose();
      this._pagination = null;
    }
    ['_enterTimer', '_initialFilterTimer', '_filterEnterTimer', '_filterCloseTimer', '_receiptFilterTimer'].forEach(function (key) {
      if (this[key]) clearTimeout(this[key]);
      this[key] = null;
    }, this);
  },

  syncNavLayout: function () { this.setData(common.getNavLayout()); },

  // 对齐旧 UntitledTQ.Uselog → tqaj.SaveUsedlog → UsedlogTable（ReceiptBrowse.html:325）。
  // Name/Login 由后端 session 解析，设备字段来自小程序系统信息。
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
      // 旧页 MobileDetect.tablet()；小程序无可靠平板判定，留空
      device.tablet = '';
    } catch (e) {
      // 设备信息失败仍尝试写日志
    }
    common.requestQuickApplyApi('/api/Document/SaveUsedlog', {
      page: USED_LOG_PAGE,
      platform: device.platform,
      width: device.width,
      height: device.height,
      mobile: device.mobile,
      phone: device.phone,
      os: device.os,
      tablet: device.tablet
    }).catch(function () {
      // 只读查询页静默失败，避免打扰
    });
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
    if (self._optionsTask) return self._optionsTask;
    var pending = self.requestApi(REQUEST_ENDPOINTS.options, {}, TEXTS.optionsFailed).then(function (result) {
      if (self._disposed) return;
      var data = result.data || {};
      var patch = {};
      // 参考 ContractBrowse 按值重新定位 picker；以返回时的选择为准，保留请求期间的编辑。
      [
        ['areaOptions', 'AreaOptions', 'filterArea'],
        ['danweiOptions', 'DanweiOptions', 'filterDanwei'],
        ['projectOptions', 'ProjectOptions', 'filterProject'],
        ['workerOptions', 'WorkerOptions', 'filterWorker'],
        ['neirongOptions', 'NeirongOptions', 'filterNeirong']
      ].forEach(function (keys) {
        var selected = getSelected(self.data[keys[0]], self.data[keys[2]]);
        var values = normalizeOptions(data[keys[0]] || data[keys[1]] || self.data[keys[0]]);
        // 数据变化后选项消失也不悄悄切为 All，用户可主动重新选择。
        if (values.indexOf(selected) < 0) values.push(selected);
        patch[keys[0]] = values;
        patch[keys[2]] = findOptionIndex(values, selected);
      });
      var status = self.data.statusOptions[self.data.filterStatus] || STATUS_OPTIONS[0];
      patch.statusOptions = normalizeStatusOptions(data.statusOptions || data.StatusOptions);
      if (!patch.statusOptions.some(function (item) { return item.value === status.value; })) patch.statusOptions.push(status);
      patch.filterStatus = findStatusIndex(patch.statusOptions, status.value);
      self.setData(patch);
    }).catch(function (error) {
      if (!self._disposed && !(error && error.discarded)) wx.showToast({ title: (error && error.message) || TEXTS.optionsFailed, icon: 'none' });
    }).finally(function () {
      if (self._optionsTask === pending) self._optionsTask = null;
    });
    self._optionsTask = pending;
    return pending;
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
  getReceiptPagination: function () {
    if (!this._pagination) {
      this._pagination = createPagination({
        pageSize: DEFAULT_PAGE_SIZE,
        fetchPage: (request) => this.fetchReceiptPage(request),
        onChange: (state, event) => this.applyReceiptPagination(state, event)
      });
    }
    return this._pagination;
  },
  loadReceiptList: function (query, meta) {
    var snapshot = {
      mode: query && query.mode === 'search' ? 'search' : 'default',
      filters: Object.assign({}, (query && query.filters) || {}, {
        paymentStatuses: selectedPaymentStatuses(this.data.statusFilters)
      })
    };
    this._activeQuery = snapshot;
    return this.getReceiptPagination().reload(snapshot, meta);
  },
  retryReceiptList: function () {
    return this.getReceiptPagination().retry();
  },
  fetchReceiptPage: function (request) {
    var self = this;
    var query = request.query || {};
    var isCurrent = self._receiptRequestIsCurrent;
    return common.requestQuickApplyApi(REQUEST_ENDPOINTS.list, {
      mode: query.mode === 'search' ? 'search' : 'default',
      filters: query.filters || {},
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
      // 使用分页工具的请求代次守卫；同一查询连续刷新也不能让旧响应覆盖新统计。
      if (!self._disposed && isCurrent && isCurrent()) {
        self._lastStats = {
          isCurrent: isCurrent,
          stats: normalizeStats(data.stats || data.Stats),
          queryTotalCount: Number(data.queryTotalCount !== undefined ? data.queryTotalCount : data.totalCount || data.TotalCount) || 0
        };
      }
      // 卡片兜底 id 追加全局已加载数量，避免追加页与首页重复
      var list = decorateList(data.list || data.List || [], request.loadedCount);
      var responsePageNo = Number(data.pageNo || data.PageNo) || request.pageNo;
      var responsePageSize = Number(data.pageSize || data.PageSize) || request.pageSize;
      var totalCount = Math.max(Number(data.totalCount || data.TotalCount) || 0, request.loadedCount + list.length);
      return {
        list: list,
        pageNo: responsePageNo,
        pageSize: responsePageSize,
        totalCount: totalCount,
        hasMore: typeof data.hasMore === 'boolean' ? data.hasMore : responsePageNo * responsePageSize < totalCount
      };
    });
  },
  applyReceiptPagination: function (state, event) {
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
      this._receiptRequestIsCurrent = event.isCurrent;
      if (this._receiptFilterTimer) clearTimeout(this._receiptFilterTimer);
      this._receiptFilterTimer = null;
      // 新查询期间先撤掉上一轮的超量提示，避免与尚未返回的结果不符
      this.setData(event.append ? loadingData : Object.assign({}, loadingData, { showManyResultTip: false }));
      return;
    }

    if (event.type === 'discarded') {
      this.setData(loadingData);
      return;
    }

    var query = event.query || {};
    // 全量统计只随本次有效的非追加响应更新，失败清零。
    if (!event.append) {
      if (event.type === 'success' && this._lastStats && this._lastStats.isCurrent()) {
        this._serverStats = this._lastStats.stats;
        this._serverQueryTotal = this._lastStats.queryTotalCount;
      } else if (event.type !== 'success') {
        this._serverStats = normalizeStats(null);
        this._serverQueryTotal = 0;
      }
    }
    this._loadedList = state.list;
    var statsData = Object.assign({ statusCounts: buildStatusCounts(this._serverStats) }, buildVisibleAmounts(this._serverStats, this.data.statusFilters));
    var nextData = Object.assign({}, loadingData, {
      totalCount: state.totalCount,
      summaryText: buildSummaryText(this._serverQueryTotal),
      resultTitle: query.mode === 'search' ? TEXTS.searchResultTitle : TEXTS.resultTitle,
      hasLoaded: state.hasLoaded,
      // 旧页超 100 条 alert 提醒收窄条件；分页展示后改为标题卡片下的常驻提示气泡（对齐 OnlineSupportBrowse/PaymentBrowse）
      showManyResultTip: state.errorPhase !== 'reload' && this._serverQueryTotal > MANY_RESULT_THRESHOLD
    }, statsData);
    var switchStatus = !event.append && event.type === 'success' && event.meta && event.meta.statusFilter;
    if (!switchStatus) nextData.listData = listMotion.buildVisibleMotionItems(state.list);
    this.setData(nextData);
    if (switchStatus) {
      listMotion.runListMotionUpdate(this, { nextItems: state.list, visibleKey: 'listData', timerKey: '_receiptFilterTimer' });
    }

    // 追加页不重播卡片入场动画
    if (!event.append && !switchStatus) this.triggerEnter();

    if (event.type === 'success' && event.meta && event.meta.toast) {
      wx.showToast({ title: event.meta.toast, icon: 'none' });
    }

    if (event.type === 'error') {
      this.handleReceiptListFailure(state.error);
    }

    wx.stopPullDownRefresh();
  },
  handleReceiptListFailure: function (error) {
    if (error && error.result && auth.isAuthFailure(error.result)) {
      auth.handleUnauthorized({ message: error.result.msg || '登录状态已失效，请重新登录', context: error.result.context, isCurrent: () => !this._disposed });
      return;
    }
    wx.showToast({ title: (error && error.message) || TEXTS.loadFailed, icon: 'none' });
  },

  collectFilters: function () {
    return {
      keyword: normalizeString(this.data.filterKeyword),
      area: getSelected(this.data.areaOptions, this.data.filterArea),
      danwei: getSelected(this.data.danweiOptions, this.data.filterDanwei),
      customerName: normalizeString(this.data.filterCustomerName),
      receiptNo: normalizeString(this.data.filterReceiptNo),
      refNo: normalizeString(this.data.filterRefNo),
      neirong: getSelected(this.data.neirongOptions, this.data.filterNeirong),
      project: getSelected(this.data.projectOptions, this.data.filterProject),
      dateFrom: normalizeString(this.data.filterDateFrom),
      dateTo: normalizeString(this.data.filterDateTo),
      worker: getSelected(this.data.workerOptions, this.data.filterWorker),
      status: getSelectedStatus(this.data.statusOptions, this.data.filterStatus)
    };
  },

  submitFilter: function () {
    var self = this;
    var filters = self.collectFilters();
    self._initialFilterPromptActive = false;
    self.closeFilter();
    self.loadListAfterInitialSkeleton(function () {
      // 成功提示由分页回调按 meta 发出
      self.loadReceiptList({ mode: 'search', filters: filters }, { toast: TEXTS.filterApplied });
    });
  },

  resetFilter: function () {
    this.setData({
      filterKeyword: '', filterArea: 0, filterDanwei: 0, filterCustomerName: '', filterReceiptNo: '', filterRefNo: '',
      filterNeirong: 0, filterProject: 0, filterDateFrom: '', filterDateTo: '', filterWorker: 0, filterStatus: 0
    });
  },

  runDefaultFilterQuery: function () {
    var self = this;
    self.resetFilter();
    self._initialFilterPromptActive = false;
    self.closeFilter();
    self.loadListAfterInitialSkeleton(function () {
      self.loadReceiptList({ mode: 'default', filters: {} });
    });
  },

  toggleStatusFilter: function (e) {
    var key = normalizeString(e.currentTarget.dataset.status);
    if (['unpaid', 'part', 'clear'].indexOf(key) < 0) return;
    var next = Object.assign({}, this.data.statusFilters);
    next[key] = !next[key];
    if (!next.unpaid && !next.part && !next.clear) return;
    this.setData(Object.assign({ statusFilters: next }, buildVisibleAmounts(this._serverStats, next)));
    // 保留已提交搜索快照；付款显示选择由后端先筛选再分页，不能只过滤已加载的 20 条。
    this.loadReceiptList(this._activeQuery || { mode: 'default', filters: {} }, { statusFilter: true });
  },

  openFilter: function () {
    // 首次复用 onLoad 的预加载，之后每次打开刷新选项；在途请求合并。
    if (this._hasOpenedFilter) this.loadOptions();
    this._hasOpenedFilter = true;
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
            this.loadReceiptList({ mode: 'default', filters: {} });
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
    var item = this.data.listData[Number(e.currentTarget.dataset.index)];
    if (item && item.id) wx.navigateTo({ url: '/pages/FinanceManagement/ReceiptDetail/ReceiptDetail?id=' + encodeURIComponent(item.id) });
  },

  goBack: function () {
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
    if (self.data.filterVisible && typeof self.closeFilter === 'function') {
      list.push(function () { self.closeFilter(); });
    }
    return list;
  },

}, {"title":"发票","customNavigation":true}));
