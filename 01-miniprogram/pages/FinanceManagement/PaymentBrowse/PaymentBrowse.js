'use strict';

var auth = require('../../../utils/auth');
var common = require('../../Apply/quickapply/common');
var createPagination = require('../../../utils/pagination').createPagination;

var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

var DEFAULT_ALL = 'All';
var DEFAULT_PAGE_SIZE = 20;
var USED_LOG_PAGE = '/TQM/finance/PaymentBrowse.html';
// 旧页查询结果超 100 条时 alert 提醒收窄条件（PaymentBrowse.html:392-395）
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
var DRAWER_BACKDROP_TRANSITION = 'opacity ' + DRAWER_ANIMATION_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var DRAWER_BACKDROP_REBOUND_TRANSITION = 'opacity ' + DRAWER_REBOUND_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var ENDPOINTS = {
  list: '/api/FinanceManagement/GetPaymentBrowseList',
  options: '/api/FinanceManagement/GetPaymentSearchOptions',
  detail: '/api/FinanceManagement/GetPaymentDetail',
  usedlog: '/api/Document/SaveUsedlog'
};

var TEXTS = {
  pageTitle: '\u4ed8\u6b3e\u53f0\u8d26',
  resultTitle: '\u4ed8\u6b3e\u7533\u8bf7\u67e5\u8be2',
  searchResultTitle: '\u4ed8\u6b3e\u7533\u8bf7\u67e5\u8be2\u7ed3\u679c',
  filterTitle: '\u7b5b\u9009\u6761\u4ef6',
  keywordLabel: '\u5173\u952e\u5b57',
  keywordPlaceholder: '\u641c\u7d22\u5355\u53f7\u3001\u7528\u6237\u3001\u7406\u7531\u3001\u4ed8\u6b3e\u65b9\u5f0f\u6216\u8d26\u6237',
  departmentLabel: '\u7533\u8bf7\u533a\u57df\u3001\u90e8\u95e8',
  refNoLabel: 'RefNo（合同/采购号）',
  refNoPlaceholder: '\u8f93\u5165\u5173\u8054\u53f7\u7801',
  customerLabel: '\u7528\u6237\u540d\u79f0',
  customerPlaceholder: '\u8f93\u5165\u7528\u6237\u540d\u79f0',
  workerLabel: '\u7533\u8bf7\u4eba',
  auditStatusLabel: '\u5ba1\u6838\u60c5\u51b5',
  applyDateFromLabel: '\u7533\u8bf7\u65e5\u671f \u4ece',
  applyDateToLabel: '\u7533\u8bf7\u65e5\u671f \u81f3',
  paymentDateFromLabel: '\u4ed8\u6b3e\u65e5\u671f \u4ece',
  paymentDateToLabel: '\u4ed8\u6b3e\u65e5\u671f \u81f3',
  paymentStatusLabel: '\u4ed8\u6b3e\u60c5\u51b5',
  paymentCoLabel: '\u4ed8\u6b3e\u5355\u4f4d',
  selectDate: '\u9009\u62e9\u65e5\u671f',
  clearDate: '清空',
  unrecordedAmount: '未填写',
  usedlogFailed: '保存使用日志失败',
  defaultQuery: '\u9ed8\u8ba4\u67e5\u8be2',
  submit: '\u67e5\u8be2',
  close: '\u5173\u95ed',
  addPending: '\u4ed8\u6b3e\u65b0\u589e\u5b8c\u5584\u4e2d......',
  countPrefix: '\u5171 ',
  countSuffix: ' \u6761\u8bb0\u5f55',
  cardPayment: '\u4ed8\u6b3e',
  cardApply: '\u7533\u8bf7',
  cardReason: '\u7406\u7531',
  cardRemarks: '\u5907\u6ce8',
  detailTitle: '\u4ed8\u6b3e\u8be6\u60c5',
  detailLoading: '\u8be6\u60c5\u52a0\u8f7d\u4e2d...',
  sectionBasic: '\u7533\u8bf7\u4fe1\u606f',
  sectionAccount: '\u6536\u4ed8\u6b3e\u4fe1\u606f',
  emptyText: '\u6682\u65e0\u4ed8\u6b3e\u7533\u8bf7',
  emptyHint: '\u5f53\u524d\u6761\u4ef6\u4e0b\u6ca1\u6709\u5339\u914d\u7684\u4ed8\u6b3e\u7533\u8bf7',
  loadFailed: '\u52a0\u8f7d\u4ed8\u6b3e\u5217\u8868\u5931\u8d25',
  optionsFailed: '\u52a0\u8f7d\u7b5b\u9009\u6761\u4ef6\u5931\u8d25',
  detailFailed: '\u52a0\u8f7d\u4ed8\u6b3e\u8be6\u60c5\u5931\u8d25',
  filterApplied: '\u5df2\u5e94\u7528\u641c\u7d22\u6761\u4ef6',
  manyResultTip: '查询结果超过100个，为便于浏览，请选择条件，缩小查询范围！',
  retryHint: '请检查网络后重试',
  retryAction: '重试刷新',
  loadingMore: '\u52a0\u8f7d\u4e2d...',
  noMoreData: '\u6ca1\u6709\u66f4\u591a\u4e86',
  paymentTypeLabel: '\u4ed8\u6b3e\u65b9\u5f0f',
  purchaseTypeLabel: '\u7406\u7531',
  applyAmountLabel: '\u7533\u8bf7\u91d1\u989d',
  paymentAmountLabel: '\u4ed8\u6b3e\u91d1\u989d',
  deadlineLabel: '\u671f\u9650',
  paymentDateLabel: '\u4ed8\u6b3e\u65e5\u671f',
  recoderLabel: '\u7533\u8bf7\u4eba',
  recoderDateLabel: '\u7533\u8bf7\u65e5\u671f',
  areaLabel: '\u4ed8\u6b3e\u533a\u57df',
  adultWorkerLabel: '\u5ba1\u6838\u4eba',
  adultResultLabel: '\u5ba1\u6838\u7ed3\u679c',
  adultDateLabel: '\u5ba1\u6838\u65e5\u671f',
  adultAdviceLabel: '\u5ba1\u6838\u610f\u89c1',
  paymentBankLabel: '\u4ed8\u6b3e\u94f6\u884c',
  paymentAccountLabel: '\u4ed8\u6b3e\u8d26\u53f7',
  paymentWorkerLabel: '\u4ed8\u6b3e\u4eba',
  acceptNameLabel: '\u6536\u6b3e\u4eba',
  acceptBankLabel: '\u6536\u6b3e\u94f6\u884c',
  acceptAccountLabel: '\u6536\u6b3e\u8d26\u6237',
  receiptInfoLabel: '\u7968\u636e\u4fe1\u606f',
  emptyValue: common.DEFAULT_EMPTY_TEXT
};

var DEFAULT_OPTIONS = {
  departmentOptions: [DEFAULT_ALL],
  workerOptions: [DEFAULT_ALL],
  auditStatusOptions: [
    { value: 'All', label: 'All' },
    { value: 'YES', label: '\u5df2\u5ba1\u6838' },
    { value: 'NO', label: '\u5ba1\u6838\u4e2d' }
  ],
  paymentStatusOptions: [
    { value: 'All', label: 'All' },
    { value: 'PAID', label: '\u5df2\u4ed8\u6b3e' },
    { value: 'PART', label: '\u90e8\u5206\u4ed8\u6b3e' },
    { value: 'UNPAID', label: '\u672a\u4ed8\u6b3e' }
  ],
  paymentCoOptions: [DEFAULT_ALL]
};

function normalizeString(value) { return common.normalizeString(value); }
function formatFieldValue(value) { return common.formatFieldValue(value); }
function getText(source, keys) {
  var item = source || {};
  for (var i = 0; i < keys.length; i += 1) {
    var value = normalizeString(item[keys[i]]);
    if (value) return value;
  }
  return '';
}
function amountText(value) {
  if (value == null || normalizeString(value) === '') return TEXTS.unrecordedAmount;
  var amount = Number(value);
  return Number.isFinite(amount) ? amount.toFixed(2) : TEXTS.unrecordedAmount;
}
function readAmount(source, key) {
  // 0 元是有效金额，不能用 || 与另一种大小写字段互相回退。
  var lowerKey = key.charAt(0).toLowerCase() + key.slice(1);
  return source[key] !== undefined ? source[key] : source[lowerKey];
}
function amountWithUnit(value) {
  var text = amountText(value);
  return text === TEXTS.unrecordedAmount ? text : text + '元';
}
function businessRefNo(item) {
  // RefNo_ID / RefNoId 是内部合同键；展示与查询使用视图的业务号。
  return getText(item, ['RefNoID', 'refNoID', 'PAID', 'paid']);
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
function normalizeStatusOptions(values, fallback) {
  return (Array.isArray(values) ? values : fallback).map(function (item) {
    return {
      value: normalizeString(item.value || item.Value),
      label: normalizeString(item.label || item.Label || item.value || item.Value)
    };
  });
}
// 与 ClaimBrowse 相同：姓名提交值和「部门 · 姓名」展示文案成对保留下标。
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
function getSelected(options, index) {
  var list = Array.isArray(options) && options.length ? options : [DEFAULT_ALL];
  return normalizeString(list[index]) || DEFAULT_ALL;
}
function getSelectedStatus(options, index) {
  var list = Array.isArray(options) && options.length ? options : DEFAULT_OPTIONS.paymentStatusOptions;
  return normalizeString((list[index] || list[0]).value) || DEFAULT_ALL;
}
function buildSummaryText(totalCount) { return TEXTS.countPrefix + totalCount + TEXTS.countSuffix; }
function paymentTone(item) {
  var status = getText(item, ['PaymentStatus', 'paymentStatus']).toUpperCase();
  if (status === 'PART') return 'is-part';
  if (status === 'PAID') return 'is-paid';
  if (status === 'UNPAID') return 'is-unpaid';
  // 兼容旧 API 响应；正常响应以服务端与筛选共用的状态为准。
  var apply = Number(readAmount(item, 'ApplyAmount1'));
  var paid = Number(readAmount(item, 'PaymentAmount1'));
  if (paid > 0 && apply > paid) return 'is-part';
  if (paid > 0 || getText(item, ['PaymentDate1', 'paymentDate1'])) return 'is-paid';
  return 'is-unpaid';
}
function paymentStatusText(item) {
  var tone = paymentTone(item);
  if (tone === 'is-paid') return '\u5df2\u4ed8\u6b3e';
  if (tone === 'is-part') return '\u90e8\u5206\u4ed8\u6b3e';
  return '\u672a\u4ed8\u6b3e';
}
function decorateList(list, indexOffset) {
  var offset = Number(indexOffset) || 0;
  return (Array.isArray(list) ? list : []).map(function (item, index) {
    var id = getText(item, ['PaymentId', 'paymentId', 'Payment_ID']) || ('payment-' + (offset + index));
    var status = paymentStatusText(item);
    var tone = paymentTone(item);
    var deadline = getText(item, ['Deadline1', 'deadline1']);
    return {
      id: id,
      paymentId: id,
      customer: formatFieldValue(getText(item, ['Customer', 'customer'])),
      purchaseType: formatFieldValue(getText(item, ['PurchaseType', 'purchaseType'])),
      paymentType: formatFieldValue(getText(item, ['PaymentType', 'paymentType'])),
      refNoId: formatFieldValue(businessRefNo(item)),
      paid: formatFieldValue(getText(item, ['PAID', 'paid'])),
      applyAmount: amountText(readAmount(item, 'ApplyAmount1')),
      paymentAmount: amountText(readAmount(item, 'PaymentAmount1')),
      recoderDate: formatFieldValue(getText(item, ['RecoderDate1', 'recoderDate1'])),
      deadline: formatFieldValue(getText(item, ['Deadline1', 'deadline1'])),
      paymentDate: formatFieldValue(getText(item, ['PaymentDate1', 'paymentDate1'])),
      recoder: formatFieldValue(getText(item, ['Recoder', 'recoder'])),
      fkArea: formatFieldValue(getText(item, ['FKArea', 'fkArea'])),
      paymentCo: formatFieldValue(getText(item, ['PaymentCo', 'paymentCo'])),
      acceptName: formatFieldValue(getText(item, ['AcceptName', 'acceptName'])),
      remarks: getText(item, ['Remarks1', 'remarks1', 'Remarks', 'remarks']),
      statusText: status,
      toneClass: tone,
      paymentSummary: [getText(item, ['PaymentType', 'paymentType']), amountWithUnit(readAmount(item, 'ApplyAmount1')), deadline ? deadline + '\u524d' : ''].filter(Boolean).join(' / '),
      applyText: [getText(item, ['Recoder', 'recoder']), getText(item, ['RecoderDate1', 'recoderDate1']), getText(item, ['FKArea', 'fkArea'])].filter(Boolean).join(' / '),
      raw: item,
      _refPillStyle: tone === 'is-paid' ? 'background: rgba(22, 163, 74, 0.14); color: #15803D;' : (tone === 'is-part' ? 'background: rgba(14, 165, 233, 0.14); color: #0369A1;' : 'background: rgba(245, 158, 11, 0.14); color: #B45309;')
    };
  });
}
function buildRows(detail) {
  return [
    { label: TEXTS.customerLabel, value: getText(detail, ['Customer', 'customer']), wide: true },
    { label: TEXTS.refNoLabel, value: businessRefNo(detail) },
    { label: 'PAID', value: getText(detail, ['PAID', 'paid']) },
    { label: TEXTS.purchaseTypeLabel, value: getText(detail, ['PurchaseType', 'purchaseType']), wide: true },
    { label: TEXTS.paymentTypeLabel, value: getText(detail, ['PaymentType', 'paymentType']) },
    { label: TEXTS.applyAmountLabel, value: amountWithUnit(readAmount(detail, 'ApplyAmount1')) },
    { label: TEXTS.paymentAmountLabel, value: amountWithUnit(readAmount(detail, 'PaymentAmount1')) },
    { label: TEXTS.deadlineLabel, value: getText(detail, ['Deadline1', 'deadline1']) },
    { label: TEXTS.paymentDateLabel, value: getText(detail, ['PaymentDate1', 'paymentDate1']) },
    { label: TEXTS.recoderLabel, value: getText(detail, ['Recoder', 'recoder']) },
    { label: TEXTS.recoderDateLabel, value: getText(detail, ['RecoderDate1', 'recoderDate1']) },
    { label: TEXTS.areaLabel, value: getText(detail, ['FKArea', 'fkArea']) },
    { label: TEXTS.adultWorkerLabel, value: getText(detail, ['AdultWorker', 'adultWorker']) },
    { label: TEXTS.adultResultLabel, value: getText(detail, ['AdultResult', 'adultResult']) },
    { label: TEXTS.adultDateLabel, value: getText(detail, ['AdultDate1', 'adultDate1']) },
    { label: TEXTS.adultAdviceLabel, value: getText(detail, ['AdultAdvice1', 'adultAdvice1']), wide: true },
    { label: TEXTS.cardRemarks, value: getText(detail, ['Remarks1', 'remarks1']), wide: true }
  ].map(function (row) { return { label: row.label, value: formatFieldValue(row.value), wide: !!row.wide }; })
    .filter(function (row) { return row.value !== TEXTS.emptyValue; });
}
function buildAccountRows(detail) {
  // 银行名称与账号独占整行，避免窄屏把长账号的末位挤到下一行。
  return [
    { label: TEXTS.paymentCoLabel, value: getText(detail, ['PaymentCo', 'paymentCo']), wide: true },
    { label: TEXTS.paymentBankLabel, value: getText(detail, ['PaymentBank', 'paymentBank']), wide: true },
    { label: TEXTS.paymentAccountLabel, value: getText(detail, ['PaymentAccount', 'paymentAccount']), wide: true },
    { label: TEXTS.paymentWorkerLabel, value: getText(detail, ['PaymentWorker', 'paymentWorker']) },
    { label: TEXTS.acceptNameLabel, value: getText(detail, ['AcceptName', 'acceptName']) },
    { label: TEXTS.acceptBankLabel, value: getText(detail, ['AcceptBank', 'acceptBank']), wide: true },
    { label: TEXTS.acceptAccountLabel, value: getText(detail, ['AcceptAccount', 'acceptAccount']), wide: true },
    { label: TEXTS.receiptInfoLabel, value: getText(detail, ['ReceiptInfo1', 'receiptInfo1']), wide: true }
  ].map(function (row) { return { label: row.label, value: formatFieldValue(row.value), wide: !!row.wide }; })
    .filter(function (row) { return row.value !== TEXTS.emptyValue; });
}

function buildDrawerPanelStyle(translateY, transition) {
  var normalized = typeof translateY === 'number' ? Math.max(0, translateY) + 'px' : (translateY || '0px');
  return 'transform: translate3d(0, ' + normalized + ', 0); transition: ' + (transition || 'none') + ';';
}

function buildDrawerBackdropStyle(progress, transition) {
  var p = Math.max(0, Math.min(1, Number(progress) || 0));
  return 'opacity: ' + p.toFixed(3) + '; transition: ' + (transition || 'none') + ';';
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
    isEntered: false,
    isLoading: false,
    hasLoaded: false,
    skeletonRows: [0, 1, 2],
    listData: [],
    totalCount: 0,
    listLoadState: 'hidden',
    hasListError: false,
    showManyResultTip: false,
    filterVisible: false,
    filterEntered: false,
    filterPanelStyle: buildDrawerPanelStyle('100%', DRAWER_PANEL_TRANSITION),
    filterBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
    filterKeyword: '',
    filterDepartment: 0,
    filterRefNo: '',
    filterCustomerName: '',
    filterWorker: 0,
    filterAuditStatus: 0,
    filterDateFrom: '',
    filterDateTo: '',
    filterPaymentDateFrom: '',
    filterPaymentDateTo: '',
    filterPaymentStatus: 0,
    filterPaymentCo: 0,
    departmentOptions: DEFAULT_OPTIONS.departmentOptions,
    workerOptions: DEFAULT_OPTIONS.workerOptions,
    workerOptionLabels: DEFAULT_OPTIONS.workerOptions,
    auditStatusOptions: DEFAULT_OPTIONS.auditStatusOptions,
    paymentStatusOptions: DEFAULT_OPTIONS.paymentStatusOptions,
    paymentCoOptions: DEFAULT_OPTIONS.paymentCoOptions,
    detailVisible: false,
    detailEntered: false,
    detailPanelStyle: buildDrawerPanelStyle('100%', DRAWER_PANEL_TRANSITION),
    detailBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
    detailLoading: false,
    detailHeader: {},
    detailRows: [],
    accountRows: []
  },

  onLoad: function () {
    this._disposed = false;
    this._activeQuery = { mode: 'default', filters: {} };
    this.syncNavLayout();
    this.prepareInitialFilterDialog();
    this.loadOptions();
    this.saveUsedLog();
  },
  onReady: function () {
    this.openInitialFilterDialog();
  },
  onShow: function () { this.syncNavLayout(); },

  onPullDownRefresh: function () {
    // 下拉刷新沿用上一次提交的查询快照，页码与互斥交给公共分页工具
    this.loadPaymentList(this._activeQuery || { mode: 'default', filters: {} });
  },
  onReachBottom: function () {
    if (this.data.filterVisible || this.data.detailVisible) return;
    // 页码、互斥与「没有更多」判断都交给公共分页工具
    this.getPaymentPagination().loadMore();
  },
  onUnload: function () {
    this._disposed = true;
    if (this._pagination) {
      this._pagination.dispose();
      this._pagination = null;
    }
    ['_enterTimer', '_initialFilterTimer', '_filterEnterTimer', '_filterCloseTimer', '_detailEnterTimer', '_detailCloseTimer'].forEach(function (key) {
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
      if (error && error.message && error.message.indexOf('\u767b\u5f55') >= 0) auth.clearSession();
      throw error;
    });
  },
  // 复用 ClaimBrowse 的使用日志调用；姓名和登录名仍由后端会话解析。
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
      // 小程序没有可靠的平板识别，沿用相邻页的空值处理。
    } catch (e) {
      // 设备信息失败仍尝试记录进入页面。
    }
    return this.requestApi(ENDPOINTS.usedlog, Object.assign({ page: USED_LOG_PAGE }, device), TEXTS.usedlogFailed)
      .catch(function () { /* 与 ClaimBrowse 一致，日志失败不打断查询。 */ });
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
      var workers = normalizeWorkerOptions(data.workerOptions || data.WorkerOptions, data.workerOptionLabels || data.WorkerOptionLabels);
      self.setData({
        departmentOptions: normalizeOptions(data.departmentOptions || data.DepartmentOptions, DEFAULT_OPTIONS.departmentOptions),
        workerOptions: workers.values,
        workerOptionLabels: workers.labels,
        auditStatusOptions: normalizeStatusOptions(data.auditStatusOptions || data.AuditStatusOptions, DEFAULT_OPTIONS.auditStatusOptions),
        paymentStatusOptions: normalizeStatusOptions(data.paymentStatusOptions || data.PaymentStatusOptions, DEFAULT_OPTIONS.paymentStatusOptions),
        paymentCoOptions: normalizeOptions(data.paymentCoOptions || data.PaymentCoOptions, DEFAULT_OPTIONS.paymentCoOptions)
      });
    }).catch(function (error) { wx.showToast({ title: (error && error.message) || TEXTS.optionsFailed, icon: 'none' }); });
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
  getPaymentPagination: function () {
    if (!this._pagination) {
      this._pagination = createPagination({
        pageSize: DEFAULT_PAGE_SIZE,
        fetchPage: (request) => this.fetchPaymentPage(request),
        onChange: (state, event) => this.applyPaymentPagination(state, event)
      });
    }
    return this._pagination;
  },
  loadPaymentList: function (query, meta) {
    var snapshot = {
      mode: query && query.mode === 'search' ? 'search' : 'default',
      filters: Object.assign({}, (query && query.filters) || {})
    };
    this._activeQuery = snapshot;
    return this.getPaymentPagination().reload(snapshot, meta);
  },
  retryPaymentList: function () {
    return this.getPaymentPagination().retry();
  },
  fetchPaymentPage: function (request) {
    var query = request.query || {};
    return common.requestQuickApplyApi(ENDPOINTS.list, {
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
  applyPaymentPagination: function (state, event) {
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
    this.setData(Object.assign({}, loadingData, {
      listData: state.list,
      totalCount: state.totalCount,
      summaryText: buildSummaryText(state.totalCount),
      resultTitle: query.mode === 'search' ? TEXTS.searchResultTitle : TEXTS.resultTitle,
      hasLoaded: state.hasLoaded,
      // 旧页超 100 条 alert 提醒收窄条件；分页展示后改为标题卡片下的常驻提示气泡（对齐 OnlineSupportBrowse）
      showManyResultTip: state.errorPhase !== 'reload' && state.totalCount > MANY_RESULT_THRESHOLD
    }));

    // 追加页不重播卡片入场动画
    if (!event.append) this.triggerEnter();

    if (event.type === 'success' && event.meta && event.meta.toast) {
      wx.showToast({ title: event.meta.toast, icon: 'none' });
    }

    if (event.type === 'error') {
      this.handlePaymentListFailure(state.error);
    }

    wx.stopPullDownRefresh();
  },
  handlePaymentListFailure: function (error) {
    if (error && error.result && auth.isAuthFailure(error.result)) {
      auth.handleUnauthorized({ message: error.result.msg || '登录状态已失效，请重新登录', context: error.result.context, isCurrent: () => !this._disposed });
      return;
    }
    wx.showToast({ title: (error && error.message) || TEXTS.loadFailed, icon: 'none' });
  },
  collectFilters: function () {
    return {
      keyword: normalizeString(this.data.filterKeyword),
      department: getSelected(this.data.departmentOptions, this.data.filterDepartment),
      refNo: normalizeString(this.data.filterRefNo),
      customerName: normalizeString(this.data.filterCustomerName),
      worker: getSelected(this.data.workerOptions, this.data.filterWorker),
      auditStatus: getSelectedStatus(this.data.auditStatusOptions, this.data.filterAuditStatus),
      dateFrom: normalizeString(this.data.filterDateFrom),
      dateTo: normalizeString(this.data.filterDateTo),
      paymentDateFrom: normalizeString(this.data.filterPaymentDateFrom),
      paymentDateTo: normalizeString(this.data.filterPaymentDateTo),
      paymentStatus: getSelectedStatus(this.data.paymentStatusOptions, this.data.filterPaymentStatus),
      paymentCo: getSelected(this.data.paymentCoOptions, this.data.filterPaymentCo)
    };
  },
  submitFilter: function () {
    var self = this;
    var filters = self.collectFilters();
    self._initialFilterPromptActive = false;
    self.closeFilter();
    self.loadListAfterInitialSkeleton(function () {
      // 成功提示由分页回调按 meta 发出
      self.loadPaymentList({ mode: 'search', filters: filters }, { toast: TEXTS.filterApplied });
    });
  },
  resetFilter: function () {
    this.setData({ filterKeyword: '', filterDepartment: 0, filterRefNo: '', filterCustomerName: '', filterWorker: 0, filterAuditStatus: 0, filterDateFrom: '', filterDateTo: '', filterPaymentDateFrom: '', filterPaymentDateTo: '', filterPaymentStatus: 0, filterPaymentCo: 0 });
  },
  runDefaultFilterQuery: function () {
    var self = this;
    self.resetFilter();
    self._initialFilterPromptActive = false;
    self.closeFilter();
    self.loadListAfterInitialSkeleton(function () {
      self.loadPaymentList({ mode: 'default', filters: {} });
    });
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
    var openSeqKey = '_' + prefix + 'OpenSeq';
    var openSeq = this[openSeqKey] = (this[openSeqKey] || 0) + 1;
    var next = {};
    if (this[closeTimerKey]) clearTimeout(this[closeTimerKey]);
    if (this[enterTimerKey]) clearTimeout(this[enterTimerKey]);
    this[closeTimerKey] = null;
    this[enterTimerKey] = null;
    this.resetDrawerDragState(prefix);
    next[visibleKey] = true;
    next[enteredKey] = false;
    next[panelKey] = buildDrawerPanelStyle('100%', DRAWER_PANEL_TRANSITION);
    next[backdropKey] = buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION);
    // 按需挂载后再入场，保证滑入动画有已渲染的起点。
    this.setData(Object.assign(next, extraData || {}), function () {
      if (this._disposed || this[openSeqKey] !== openSeq || !this.data[visibleKey]) return;
      this[enterTimerKey] = setTimeout(function () {
        var data = {};
        this[enterTimerKey] = null;
        data[enteredKey] = true;
        data[panelKey] = buildDrawerPanelStyle('0px', DRAWER_PANEL_TRANSITION);
        data[backdropKey] = buildDrawerBackdropStyle(1, DRAWER_BACKDROP_TRANSITION);
        this.setData(data);
      }.bind(this), DRAWER_OPEN_DELAY_MS);
    }.bind(this));
  },

  closeDrawer: function (prefix) {
    var visibleKey = prefix + 'Visible';
    var enteredKey = prefix + 'Entered';
    var panelKey = prefix + 'PanelStyle';
    var backdropKey = prefix + 'BackdropStyle';
    var enterTimerKey = '_' + prefix + 'EnterTimer';
    var closeTimerKey = '_' + prefix + 'CloseTimer';
    var next = {};
    if (!this.data[visibleKey] || this[closeTimerKey]) return;
    this['_' + prefix + 'OpenSeq'] = (this['_' + prefix + 'OpenSeq'] || 0) + 1;
    if (this[enterTimerKey]) clearTimeout(this[enterTimerKey]);
    this[enterTimerKey] = null;
    // 手柄、遮罩和系统返回统一走这里，关闭后旧详情请求不可再回写。
    if (prefix === 'detail') this._detailRequestSeq = (this._detailRequestSeq || 0) + 1;
    this.resetDrawerDragState(prefix);
    next[enteredKey] = false;
    next[panelKey] = buildDrawerPanelStyle('100%', DRAWER_PANEL_TRANSITION);
    next[backdropKey] = buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION);
    this.setData(next);
    this[closeTimerKey] = setTimeout(function () {
      var data = {};
      this[closeTimerKey] = null;
      data[visibleKey] = false;
      if (prefix === 'detail') data.detailLoading = false;
      this.setData(data, function () {
        if (prefix === 'filter' && this._initialFilterPromptActive && !this.data.hasLoaded && this.loadListAfterInitialSkeleton) {
          this._initialFilterPromptActive = false;
          this.loadListAfterInitialSkeleton(function () {
            this.loadPaymentList({ mode: 'default', filters: {} });
          });
        }
      }.bind(this));
    }.bind(this), DRAWER_ANIMATION_MS);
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
    if (!prefix || !touch || !this.data[prefix + 'Entered'] || this['_' + prefix + 'CloseTimer']) return;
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
    if (!prefix || !this['_' + prefix + 'Dragging']) return;
    var startX = this['_' + prefix + 'TouchStartX'];
    var startY = this['_' + prefix + 'TouchStartY'];
    var offset = this['_' + prefix + 'DragOffset'] || 0;
    this.resetDrawerDragState(prefix);
    if (!touch || e.type === 'touchcancel') {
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
  goAdd: function () { wx.showToast({ title: TEXTS.addPending, icon: 'none' }); },
  onCardTap: function (e) {
    var card = this.data.listData[Number(e.currentTarget.dataset.index)];
    if (card) this.openDetail(card);
  },
  openDetail: function (card) {
    var self = this;
    var requestSeq = self._detailRequestSeq = (self._detailRequestSeq || 0) + 1;
    self.openDrawer('detail', { detailLoading: true, detailHeader: card, detailRows: [], accountRows: [] });
    self.requestApi(ENDPOINTS.detail, { id: card.paymentId, paymentId: card.paymentId }, TEXTS.detailFailed).then(function (result) {
      if (self._disposed || self._detailRequestSeq !== requestSeq || !self.data.detailVisible) return;
      var detail = result.data || {};
      var header = decorateList([detail])[0] || card;
      self.setData({
        detailLoading: false,
        detailHeader: header,
        detailRows: buildRows(detail),
        accountRows: buildAccountRows(detail)
      });
    }).catch(function (error) {
      if (self._disposed || self._detailRequestSeq !== requestSeq || !self.data.detailVisible) return;
      wx.showToast({ title: (error && error.message) || TEXTS.detailFailed, icon: 'none' });
      self.closeDetail();
    });
  },
  closeDetail: function () {
    this.closeDrawer('detail');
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

}, {"title":"付款","customNavigation":true}));
