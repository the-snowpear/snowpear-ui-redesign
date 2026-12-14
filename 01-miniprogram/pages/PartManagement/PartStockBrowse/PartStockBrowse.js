'use strict';

var auth = require('../../../utils/auth');
var common = require('../../Apply/quickapply/common');
var createPagination = require('../../../utils/pagination').createPagination;
var avatar = require('../../../utils/avatar');
var stockForm = require('./stock-form');
var stockActions = require('./stock-actions');
var stockDetail = require('./stock-detail');

var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

var DEFAULT_ALL = 'All';
var DEFAULT_PAGE_SIZE = 20;
var ENTER_DELAY_MS = 80;
var DRAWER_OPEN_DELAY_MS = 24;
var DRAWER_ANIMATION_MS = 320;
var ENDPOINTS = {
  list: '/api/PartManagement/GetPartStockBrowseList',
  options: '/api/PartManagement/GetPartStockSearchOptions'
};

var TEXTS = {
  pageTitle: '\u90e8\u54c1\u5e93\u5b58\u67e5\u8be2',
  resultTitle: '\u5e93\u5b58\u67e5\u8be2\u7ed3\u679c',
  filterTitle: '\u5e93\u5b58\u67e5\u8be2\u6761\u4ef6',
  keywordLabel: '\u5173\u952e\u5b57',
  keywordPlaceholder: '\u641c\u7d22PartsName\u3001PartsNo\u3001SN\u3001\u9632\u4f2a\u3001\u5907\u6ce8',
  namePlaceholder: '\u8f93\u5165PartsNo\u6216PartsName',
  snoPlaceholder: '\u8f93\u5165\u9632\u4f2a\u53f7\u6216\u5e8f\u5217\u53f7',
  systemNameLabel: '\u9002\u7528\u673a\u578b',
  systemUnitLabel: '\u9002\u7528\u90e8\u4f4d',
  stockStatusLabel: '\u5e93\u5b58\u72b6\u6001',
  statusLabel: '\u90e8\u54c1\u72b6\u6001',
  abstractLabel: '\u6458\u8981',
  storeHouseLabel: '\u6240\u5728\u4ed3\u5e93',
  addressLabel: '\u68da\u67b6',
  ownerLabel: '\u5f52\u5c5e',
  dateFromLabel: '\u5165\u5e93\u65f6\u95f4from',
  dateToLabel: '\u5165\u5e93\u65f6\u95f4to',
  selectDate: '\u9009\u62e9\u65e5\u671f',
  cardPartsNo: 'PartsNo',
  cardSerial: 'SN',
  cardCaptcha: '\u9632\u4f2a',
  cardSystem: '\u7cfb\u7edf',
  cardUnit: '\u90e8\u4f4d',
  cardStatus: '\u72b6\u6001',
  cardStore: '\u5e93\u623f',
  cardAddress: '\u68da\u67b6',
  cardStock: '\u5e93\u5b58',
  cardLoan: '\u8d37\u51fa',
  cardAbstract: '\u6458\u8981',
  cardMemo: '\u5907\u6ce8',
  countPrefix: '\u5171 ',
  countSuffix: ' \u6761\u8bb0\u5f55',
  reset: '\u91cd\u7f6e',
  submit: '\u67e5\u8be2',
  closeText: '\u5173\u95ed',
  emptyText: '\u6682\u65e0\u5e93\u5b58\u8bb0\u5f55',
  emptyHint: '\u8bf7\u70b9\u51fb\u641c\u7d22\u6309\u94ae\u8f93\u5165\u6761\u4ef6\u67e5\u8be2',
  loadFailed: '\u52a0\u8f7d\u90e8\u54c1\u5e93\u5b58\u5217\u8868\u5931\u8d25',
  optionsFailed: '\u52a0\u8f7d\u7b5b\u9009\u6761\u4ef6\u5931\u8d25',
  detailTitle: '\u90e8\u54c1\u8be6\u60c5',
  detailLoading: '\u8be6\u60c5\u52a0\u8f7d\u4e2d...',
  detailFailed: '\u52a0\u8f7d\u90e8\u54c1\u8be6\u60c5\u5931\u8d25',
  filterApplied: '\u5df2\u5e94\u7528\u641c\u7d22\u6761\u4ef6',
  needFilter: '\u8bf7\u9009\u62e9\u6216\u8f93\u5165\u67e5\u8be2\u6761\u4ef6',
  loadingMore: '\u52a0\u8f7d\u4e2d...',
  noMoreData: '\u6ca1\u6709\u66f4\u591a\u4e86',
  emptyDetail: '\u6682\u65e0\u8bb0\u5f55',
  manyResultTip: '\u67e5\u8be2\u7ed3\u679c\u8d85\u8fc7100\u4e2a\uff0c\u4e3a\u66f4\u597d\u6d4f\u89c8\uff0c\u8bf7\u9009\u62e9\u5408\u9002\u6761\u4ef6\u67e5\u8be2\uff01',
  authChecking: '\u6b63\u5728\u8fdb\u5165...',
  emptyValue: common.DEFAULT_EMPTY_TEXT
};

var PARTS_SELECTOR_OPTIONS = [
  { value: 'PartsNo', label: 'PartsNo\u5305\u542b' },
  { value: 'PartsName', label: 'PartsName\u5305\u542b' },
  { value: 'All', label: 'All' }
];
var SN_SELECTOR_OPTIONS = [
  { value: 'CAPTCHA', label: '\u9632\u4f2a\u53f7\u5305\u542b' },
  { value: 'SeriesNo', label: '\u5e8f\u5217\u53f7\u5305\u542b' }
];
var STOCK_STATUS_OPTIONS = [
  { value: DEFAULT_ALL, label: DEFAULT_ALL },
  { value: 'ZK', label: '\u5728\u5e93' },
  { value: 'DC', label: '\u8d37\u51fa' },
  { value: 'WK', label: '\u65e0\u5e93\u5b58' }
];
var DETAIL_TABS = [
  { key: 'info', label: '\u4fe1\u606f' },
  { key: 'attach', label: '\u9644\u4ef6' },
  { key: 'used', label: '\u5c65\u5386' },
  { key: 'log', label: '\u65e5\u5fd7' }
];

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
function buildSummaryText(totalCount) { return TEXTS.countPrefix + totalCount + TEXTS.countSuffix; }
function resolveStockFileUrl(value) {
  var raw = normalizeString(value);
  if (!raw) return '';
  if (/^https?:\/\//i.test(raw)) return raw;
  var index = raw.toLowerCase().indexOf('upload/');
  return index >= 0 ? avatar.joinApiUrl('/' + raw.slice(index), avatar.getApiBaseUrl()) : avatar.joinApiUrl(raw[0] === '/' ? raw : '/' + raw, avatar.getApiBaseUrl());
}
function normalizeOptionObjects(values) {
  var list = Array.isArray(values) && values.length ? values : [{ value: DEFAULT_ALL, label: DEFAULT_ALL }];
  return list.map(function (item) {
    return {
      value: stockForm.text(typeof item === 'object' ? (item.value !== undefined ? item.value : item.Value) : item),
      label: normalizeString(typeof item === 'object' ? (item.label !== undefined ? item.label : item.Label) : item),
      selected: false
    };
  }).filter(function (item) { return item.value !== ''; });
}
function getSelectedOption(options, index) {
  var item = (options || [])[Number(index) || 0] || (options || [])[0] || { value: DEFAULT_ALL };
  return normalizeString(item.value) || DEFAULT_ALL;
}
function buildStockTone(nowStock, lastStock) {
  var now = Number(nowStock || 0);
  var loan = Number(lastStock || 0);
  if (Number.isFinite(now) && now > 0) return 'is-stock';
  if (Number.isFinite(loan) && loan > 0) return 'is-loan';
  return 'is-empty';
}
function stockStatusText(item) {
  var tone = buildStockTone(item.nowStock, item.lastStock);
  if (item.nowStock === '' && !(Number(item.lastStock) > 0)) return '库存未记录';
  if (tone === 'is-stock') return '\u5728\u5e93';
  if (tone === 'is-loan') return '\u8d37\u51fa';
  return '\u65e0\u5e93\u5b58';
}
function decorateList(list) {
  return (Array.isArray(list) ? list : []).map(function (item, index) {
    var nameId = getText(item, ['NameId', 'nameId', 'name_id']) || ('stock-' + index);
    var nowStock = getText(item, ['NowStock', 'nowStock']);
    var lastStock = getText(item, ['LastStock', 'lastStock', 'last_stock']);
    return {
      id: nameId,
      nameId: nameId,
      partsName: formatFieldValue(getText(item, ['PartsName', 'partsName'])),
      partsNo: formatFieldValue(getText(item, ['PartsNo', 'partsNo'])),
      seriesNo: formatFieldValue(getText(item, ['SeriesNo', 'seriesNo'])),
      captcha: formatFieldValue(getText(item, ['CAPTCHA', 'captcha'])),
      systemName: formatFieldValue(getText(item, ['SystemName', 'systemName'])),
      systemUnit: formatFieldValue(getText(item, ['SystemUnit', 'systemUnit'])),
      owner: formatFieldValue(getText(item, ['Owner', 'owner'])),
      storeHouse: formatFieldValue(getText(item, ['StoreHouse', 'storeHouse'])),
      address: formatFieldValue(getText(item, ['Address', 'address'])),
      nowStock: formatFieldValue(nowStock),
      lastStock: formatFieldValue(lastStock),
      abstractText: formatFieldValue(getText(item, ['Abstract', 'abstract'])),
      status: formatFieldValue(getText(item, ['Status', 'status'])),
      memos: getText(item, ['Memos1', 'memos1', 'Memos', 'memos']),
      picture: resolveStockFileUrl(getText(item, ['Picture', 'picture'])),
      canOut: Number(nowStock) > 0,
      stockTone: buildStockTone(nowStock, lastStock),
      stockStatusText: stockStatusText({ nowStock: nowStock, lastStock: lastStock }),
      _refPillStyle: '',
    };
  });
}
// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  ...stockActions,
  ...stockDetail,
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
    hasLoaded: true,
    skeletonRows: [0, 1, 2],
    listData: [],
    totalCount: 0,
    pageNo: 1,
    pageSize: DEFAULT_PAGE_SIZE,
    hasMore: false,
    isLoadingMore: false,
    filterVisible: false,
    filterEntered: false,
    filterPartsSelecter: 0,
    filterName: '',
    filterSNSelecter: 0,
    filterSNo: '',
    filterSystemName: 0,
    filterUnitName: 0,
    filterStockStatus: 0,
    filterStoreHouse: 0,
    filterAddress: 0,
    filterOwner: 0,
    filterStatus: 0,
    filterAbstract: 0,
    filterSystemNameValues: [],
    filterUnitNameValues: [],
    filterStoreHouseValues: [],
    filterAddressValues: [],
    filterOwnerValues: [],
    filterStatusValues: [],
    filterAbstractValues: [],
    filterDateFrom: '',
    filterDateTo: '',
    filterKeyword: '',
    partsSelectorOptions: PARTS_SELECTOR_OPTIONS,
    snSelectorOptions: SN_SELECTOR_OPTIONS,
    stockStatusOptions: STOCK_STATUS_OPTIONS,
    systemNameOptions: [{ value: DEFAULT_ALL, label: DEFAULT_ALL }],
    unitNameOptions: [{ value: DEFAULT_ALL, label: DEFAULT_ALL }],
    storeHouseOptions: [{ value: DEFAULT_ALL, label: DEFAULT_ALL }],
    addressOptions: [{ value: DEFAULT_ALL, label: DEFAULT_ALL }],
    ownerOptions: [{ value: DEFAULT_ALL, label: DEFAULT_ALL }],
    statusOptions: [{ value: DEFAULT_ALL, label: DEFAULT_ALL }],
    abstractOptions: [{ value: DEFAULT_ALL, label: DEFAULT_ALL }],
    detailVisible: false,
    detailEntered: false,
    detailLoading: false,
    detailTabs: DETAIL_TABS,
    detailTab: 'info',
    detailHeader: {},
    detailRowPairs: [],
    attachmentItems: [],
    usedItems: [],
    logItems: []
    ,listLoadState: 'hidden'
    ,showManyResultTip: false
    ,authState: 'checking'
    ,authMessage: ''
    ,canOperate: false
    ,canDeleteAttachment: false
    ,inVisible: false
    ,outVisible: false
    ,editVisible: false
    ,attachmentUploadVisible: false
    ,operationOptions: { storeHouses: [], abstracts: [], receivers: [] }
    ,stockSaving: false
    ,listError: ''
    ,inEntered: false
    ,outEntered: false
    ,attachmentUploadEntered: false
    ,inFields: []
    ,editFields: []
    ,editForm: {}
    ,outParts: []
    ,pendingAttachments: []
    ,identifierOptions: [{ value: 'SC', label: '序列号或防伪号' }, { value: 'CAPTCHA', label: '防伪号' }, { value: 'SeriesNo', label: '序列号' }]
    ,modelSelectorOptions: [{ value: 'PartsName', label: 'PartsName' }, { value: 'PartsNo', label: 'PartsNo' }]
    ,identifierIndex: 0
    ,modelSelectorIndex: 0
    ,modelIndex: 0
    ,modelOptions: []
    ,inForm: {}
    ,outForm: {}
    ,outTypeOptions: [{ value: 'lend', label: '借出' }, { value: 'repair', label: '返修' }, { value: 'return', label: '归还' }, { value: 'move', label: '移库' }]
  },

  onLoad: function (options) {
    this._entryStockId = normalizeString(options && options.nameId);
    this._entryStockContext = auth.captureSessionContext();
    this._activeMode = 'default';
    this._activeFilters = {};
    this.syncNavLayout();
    // 与 PartsBrowse 一致，首屏入场不等待选项请求，确保查询入口和空态可见。
    this.triggerEnter();
    this.ensureReady();
  },
  onShow: function () { this.syncNavLayout(); if (this._initialized) this.ensureReady(); },
  onUnload: function () {
    this._disposed = true;
    this.disposeStockActions();
    if (this._pagination) this._pagination.dispose();
    [this._enterTimer, this._filterEnterTimer, this._filterCloseTimer].forEach(function (timer) { if (timer) clearTimeout(timer); });
  },
  onPullDownRefresh: function () {
    var self = this;
    this.getListPagination().reload({ mode: this._activeMode || 'default', filters: this._activeFilters || {} }, { silent: true }).catch(function () {});
  },
  onReachBottom: function () {
    if (this.data.filterVisible || this.data.detailVisible || this.data.inVisible || this.data.outVisible || !this.data.hasMore) return;
    this.getListPagination().loadMore().catch(function () {});
  },
  ensureReady: function (force) {
    var self = this;
    if (self._entryTask) return self._entryTask;
    self._entryTask = auth.ensureAuthorizedPage({ route: self.route, force: !!force, isCurrent: function () { return !self._disposed; }, onStateChange: function (state) {
      self.setData({ authState: state.status, authMessage: state.msg || '' });
    }}).then(async function (allowed) {
      if (!allowed) return false;
      if (!self._initialized) {
        self._initialized = true;
        self.saveStockUsedLog('/TQM/part/PartStockBrowse.html');
        self.loadStockOperationOptions().catch(self.stockError.bind(self));
        // 设备部品履历复用本页详情；准入完成后才打开，不另建一套库存详情页面。
        if (self._entryStockId && !self._disposed && auth.isCurrentSession(self._entryStockContext)) {
          var entryId = self._entryStockId;
          self._entryStockId = '';
          self.openDetail({ nameId: entryId });
        }
        return self.loadOptions();
      }
      return true;
    }).finally(function () { self._entryTask = null; });
    return self._entryTask;
  },
  retryAuth: function () { return this.ensureReady(true); },
  syncNavLayout: function () { this.setData(common.getNavLayout()); },
  requestApi: function (path, payload, fallbackMessage) {
    var self = this;
    var context = auth.captureSessionContext();
    return common.requestQuickApplyApi(path, payload || {}).then(function (result) {
      if (self._disposed || !auth.isCurrentSession(context)) { var discard = new Error('请求上下文已失效'); discard.discarded = true; throw discard; }
      if (!result || typeof result !== 'object') throw new Error(fallbackMessage);
      if (result.success === false) {
        if (auth.isAuthFailure(result)) auth.handleUnauthorized({ context: context, route: self.route, message: result.msg });
        var error = new Error(result.msg || fallbackMessage); error.result = result; throw error;
      }
      return result;
    });
  },
  triggerEnter: function () {
    var self = this;
    if (self._enterTimer) clearTimeout(self._enterTimer);
    self.setData({ isEntered: false });
    self._enterTimer = setTimeout(function () { self.setData({ isEntered: true }); }, ENTER_DELAY_MS);
  },
  loadOptions: function (filters) {
    var self = this, version = (self._optionsVersion || 0) + 1;
    self._optionsVersion = version;
    return self.requestApi(ENDPOINTS.options, { filters: filters || {} }, TEXTS.optionsFailed).then(function (result) {
      if (version !== self._optionsVersion || self._disposed) return;
      var data = result.data || {}, patch = {};
      [['systemName','SystemName'], ['unitName','UnitName'], ['storeHouse','StoreHouse'], ['address','Address'], ['owner','Owner'], ['status','Status'], ['abstract','Abstract']].forEach(function (pair) {
        var key = pair[0] + 'Options', selected = self.data['filter' + pair[1] + 'Values'] || [];
        // 已选择具体值时，旧页保留原候选；All 优先于同选的具体值。
        if (selected.length && selected.join(',').indexOf('All') < 0) return;
        patch[key] = normalizeOptionObjects(data[key] || data[pair[1] + 'Options']).map(function (item) { item.selected = selected.indexOf(item.value) >= 0; return item; });
      });
      self.setData(patch);
    }).catch(function (error) { if (version === self._optionsVersion) self.stockError(error); });
  },
  getListPagination: function () {
    var self = this;
    if (!self._pagination) self._pagination = createPagination({ pageSize: DEFAULT_PAGE_SIZE, fetchPage: function (request) { return self.fetchListPage(request); }, onChange: function (state, event) { self.applyListPagination(state, event); } });
    return self._pagination;
  },
  fetchListPage: function (request) {
    var self = this;
    var query = request.query || {};
    return self.requestApi(ENDPOINTS.list, { mode: query.mode || 'default', filters: query.filters || {}, pageNo: request.pageNo, pageSize: request.pageSize }, TEXTS.loadFailed).then(function (result) {
      var data = result.data || {};
      var list = decorateList(data.list || data.List || []);
      var total = Number(data.totalCount || data.TotalCount);
      return { list: list, pageNo: Number(data.pageNo || data.PageNo) || request.pageNo, pageSize: Number(data.pageSize || data.PageSize) || request.pageSize, totalCount: Math.max(total || 0, request.loadedCount + list.length), hasMore: typeof data.hasMore === 'boolean' ? data.hasMore : ((Number(data.pageNo || data.PageNo) || request.pageNo) * (Number(data.pageSize || data.PageSize) || request.pageSize) < total) };
    });
  },
  applyListPagination: function (state, event) {
    var loading = { listError: state.errorPhase === 'reload' ? ((state.error && state.error.message) || TEXTS.loadFailed) : '', isLoading: state.isLoading, isLoadingMore: state.isLoadingMore, hasLoaded: state.hasLoaded, listLoadState: state.list.length && state.isLoadingMore ? 'loading' : (state.errorPhase === 'more' ? 'error' : (state.list.length && !state.hasMore ? 'finished' : 'hidden')) };
    if (event.type === 'start') { if (!event.append && this._enterTimer) clearTimeout(this._enterTimer); this.setData(Object.assign({}, loading, event.append ? {} : { showManyResultTip: false })); return; }
    if (event.type === 'discarded') { this.setData(loading); return; }
    var total = Number(state.totalCount) || state.list.length;
    this.setData(Object.assign({}, loading, { listData: state.list, totalCount: total, summaryText: buildSummaryText(total), pageNo: state.pageNo, pageSize: state.pageSize, hasMore: state.hasMore, showManyResultTip: state.errorPhase !== 'reload' && total > 100 }));
    if (!event.append && !(event.meta && event.meta.silent)) this.triggerEnter();
    if (event.type === 'error' && !(state.error && state.error.discarded)) wx.showToast({ title: (state.error && state.error.message) || TEXTS.loadFailed, icon: 'none' });
    if (event.type === 'success' && !event.append && event.meta && event.meta.fromFilter) wx.showToast({ title: TEXTS.filterApplied, icon: 'none' });
    wx.stopPullDownRefresh();
  },
  loadList: function (mode, filters, meta) { this._activeMode = mode || 'default'; this._activeFilters = Object.assign({}, filters || {}); return this.getListPagination().reload({ mode: this._activeMode, filters: this._activeFilters }, meta || {}); },
  retryList: function () { return this.getListPagination().retry().catch(function () {}); },
  collectFilters: function () {
    return {
      partsSelecter: getSelectedOption(this.data.partsSelectorOptions, this.data.filterPartsSelecter),
      name: stockForm.compact(this.data.filterName),
      snSelecter: getSelectedOption(this.data.snSelectorOptions, this.data.filterSNSelecter),
      sNo: stockForm.compact(this.data.filterSNo),
      systemName: (this.data.filterSystemNameValues || []).join(','),
      unitName: (this.data.filterUnitNameValues || []).join(','),
      stockStatus: getSelectedOption(this.data.stockStatusOptions, this.data.filterStockStatus),
      storeHouse: (this.data.filterStoreHouseValues || []).join(','),
      address: (this.data.filterAddressValues || []).join(','),
      owner: (this.data.filterOwnerValues || []).join(','),
      status: (this.data.filterStatusValues || []).join(','),
      abstract: (this.data.filterAbstractValues || []).join(','),
      dateFrom: normalizeString(this.data.filterDateFrom),
      dateTo: normalizeString(this.data.filterDateTo),
      keyword: stockForm.compact(this.data.filterKeyword)
    };
  },
  hasAnyFilter: function (filters) {
    return !!(filters.name || filters.sNo || filters.keyword || filters.dateFrom || filters.dateTo || filters.systemName || filters.unitName || filters.stockStatus !== DEFAULT_ALL || filters.storeHouse || filters.address || filters.owner || filters.status || filters.abstract);
  },
  submitFilter: function () {
    var self = this, filters = self.collectFilters();
    self.closeFilter();
    return self.loadList('search', filters, { fromFilter: true }).catch(function () {});
  },
  resetFilter: function () {
    this.setData({
      filterPartsSelecter: 0,
      filterName: '',
      filterSNSelecter: 0,
      filterSNo: '',
      filterSystemName: 0,
      filterSystemNameValues: [], filterUnitNameValues: [], filterStoreHouseValues: [], filterAddressValues: [], filterOwnerValues: [], filterStatusValues: [], filterAbstractValues: [],
      filterUnitName: 0,
      filterStockStatus: 0,
      filterStoreHouse: 0,
      filterAddress: 0,
      filterOwner: 0,
      filterStatus: 0,
      filterAbstract: 0,
      filterDateFrom: '',
      filterDateTo: '',
      filterKeyword: ''
    });
    var patch = {};
    ['systemName','unitName','storeHouse','address','owner','status','abstract'].forEach(function (key) {
      patch[key + 'Options'] = this.data[key + 'Options'].map(function (item) { return Object.assign({}, item, { selected: false }); });
    }, this);
    this.setData(patch);
    return this.loadOptions({});
  },
  runDefaultFilterQuery: function () {
    this.resetFilter();
    this._activeMode = 'default'; this._activeFilters = {};
    this.loadList('default', {}).catch(function () {});
    this.closeFilter();
  },
  openFilter: function () {
    var self = this;
    if (this._filterCloseTimer) clearTimeout(this._filterCloseTimer);
    this.setData({ filterVisible: true, filterEntered: false });
    this._filterEnterTimer = setTimeout(function () { self.setData({ filterEntered: true }); }, DRAWER_OPEN_DELAY_MS);
  },
  closeFilter: function () {
    var self = this;
    if (this._filterEnterTimer) clearTimeout(this._filterEnterTimer);
    this.setData({ filterEntered: false });
    this._filterCloseTimer = setTimeout(function () { self.setData({ filterVisible: false }); }, DRAWER_ANIMATION_MS);
  },
  toggleSearchPanel: function () { if (this.data.filterVisible) this.closeFilter(); else this.openFilter(); },
  onPickerChange: function (e) {
    var field = normalizeString(e.currentTarget.dataset.field);
    var data = {};
    if (!field) return;
    data[field] = Number(e.detail.value) || 0;
    this.setData(data);
    if (field === 'filterStockStatus') this.loadOptions(this.collectFilters());
  },
  onMultiPickerChange: function (e) {
    var field = normalizeString(e.currentTarget.dataset.field);
    var data = {}; data[field] = (e.detail.value || []).map(function (item) { return String(item); });
    var optionField = field.replace(/^filter/, '').replace(/Values$/, 'Options');
    optionField = optionField[0].toLowerCase() + optionField.slice(1);
    if (this.data[optionField]) data[optionField] = this.data[optionField].map(function (item) { return Object.assign({}, item, { selected: data[field].indexOf(item.value) >= 0 }); });
    this.setData(data);
    this.loadOptions(this.collectFilters());
  },
  onInput: function (e) {
    var field = normalizeString(e.currentTarget.dataset.field);
    var data = {};
    if (!field) return;
    data[field] = e.detail.value;
    this.setData(data);
  },
  onDateChange: function (e) {
    var field = normalizeString(e.currentTarget.dataset.field);
    var data = {};
    if (!field) return;
    data[field] = e.detail.value || '';
    this.setData(data);
  },
  clearFilterInput: function (e) {
    var field = normalizeString(e.currentTarget.dataset.field);
    var data = {};
    if (!field) return;
    data[field] = '';
    this.setData(data);
  },
  onCardTap: function (e) {
    var index = Number(e.currentTarget.dataset.index);
    var card = this.data.listData[index];
    if (!card) return;
    this.openDetail(card);
  },
  onPreviewPicture: function (e) {
    var card = this.data.listData[Number(e.currentTarget.dataset.index)];
    var self = this;
    if (card && card.picture) wx.previewImage({ current: card.picture, urls: [card.picture], fail: function () { self.stockError(new Error('图片无法打开，请确认文件是否存在')); } });
  },

}, {"title":"库存查询","customNavigation":true}));
