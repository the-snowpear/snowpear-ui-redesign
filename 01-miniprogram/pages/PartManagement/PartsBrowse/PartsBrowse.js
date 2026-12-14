'use strict';

var auth = require('../../../utils/auth');
var common = require('../../Apply/quickapply/common');
var createPagination = require('../../../utils/pagination').createPagination;

var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

var DEFAULT_ALL = 'All';
var DEFAULT_PAGE_SIZE = 20;
var ENTER_DELAY_MS = 80;
var DRAWER_OPEN_DELAY_MS = 24;
var DRAWER_ANIMATION_MS = 320;
var INITIAL_FILTER_OPEN_DELAY_MS = 420;
var USED_LOG_PAGE = '/pages/PartManagement/PartsBrowse/PartsBrowse';
var ENDPOINTS = {
  list: '/api/PartManagement/GetPartsBrowseList',
  options: '/api/PartManagement/GetPartsSearchOptions'
};

var TEXTS = {
  pageTitle: 'CANON\u90e8\u54c1\u67e5\u8be2',
  resultTitle: '\u67e5\u8be2\u7ed3\u679c',
  filterTitle: '\u7b5b\u9009\u6761\u4ef6',
  searchResultTitle: '\u90e8\u54c1\u67e5\u8be2\u7ed3\u679c',
  keywordLabel: '\u5173\u952e\u5b57',
  keywordPlaceholder: '\u641c\u7d22PartsName\u3001Group\u3001System\u3001PARTCODE',
  partgrpLabel: 'PartsNo/Group\u5305\u542b',
  partgrpPlaceholder: '\u8f93\u5165Group',
  partsNamePlaceholder: '\u8f93\u5165PartsName',
  buLabel: 'BU',
  systemNameLabel: 'SystemName',
  systemUnitLabel: 'SystemUnit',
  supplyLabel: '\u4f9b\u8d27/\u4fee\u7406',
  priceLabel: 'RMBPrice',
  repairPriceLabel: 'RMBRepair',
  countPrefix: '\u5171 ',
  countSuffix: ' \u6761\u8bb0\u5f55',
  reset: '\u91cd\u7f6e',
  submit: '\u67e5\u8be2',
  closeText: '\u5173\u95ed',
  emptyText: '\u6682\u65e0\u90e8\u54c1\u8bb0\u5f55',
  emptyHint: '\u8bf7\u70b9\u51fb\u641c\u7d22\u6309\u94ae\u8f93\u5165\u6761\u4ef6\u67e5\u8be2',
  loadFailed: '\u52a0\u8f7d\u90e8\u54c1\u5217\u8868\u5931\u8d25',
  reloadFailedRetained: '查询失败，仍显示上次结果，点击重试',
  loadMoreFailed: '加载失败，请上拉或点击重试',
  optionsFailed: '\u52a0\u8f7d\u7b5b\u9009\u6761\u4ef6\u5931\u8d25',
  filterApplied: '\u5df2\u5e94\u7528\u641c\u7d22\u6761\u4ef6',
  needFilter: '\u8bf7\u9009\u62e9\u6216\u8f93\u5165\u67e5\u8be2\u6761\u4ef6',
  loadingMore: '\u52a0\u8f7d\u4e2d...',
  noMoreData: '\u6ca1\u6709\u66f4\u591a\u4e86',
  retryAction: '\u91cd\u8bd5',
  emptyValue: common.DEFAULT_EMPTY_TEXT
};

var BU_OPTIONS = [
  { value: DEFAULT_ALL, label: DEFAULT_ALL },
  { value: 'N27', label: 'CL' },
  { value: 'N22', label: 'CT' },
  { value: 'N28', label: 'MRI' },
  { value: 'N24', label: 'NM' },
  { value: 'N23', label: 'US' },
  { value: 'N21', label: 'XR' },
  { value: 'N99', label: 'OTH' }
];
var BU_LABELS = { N21: 'XR', N22: 'CT', N23: 'US', N24: 'NM', N27: 'CL', N28: 'MRI', N99: 'OTH' };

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
  // 对齐旧页：未提供的价格留空，真实的零价格仍显示 0.00。
  if (value === null || value === undefined || normalizeString(value) === '') return '';
  var amount = Number(value);
  return Number.isFinite(amount) ? amount.toFixed(2) : '';
}
function buildSummaryText(totalCount) {
  return TEXTS.countPrefix + totalCount + TEXTS.countSuffix;
}
function normalizeOptionObjects(values, fallback) {
  var list = Array.isArray(values) && values.length ? values : fallback;
  return (list || []).map(function (item) {
    return {
      value: normalizeString(item.value || item.Value || item),
      label: normalizeString(item.label || item.Label || item.value || item.Value || item)
    };
  });
}
function getSelectedOption(options, index) {
  var item = (options || [])[Number(index) || 0] || (options || [])[0] || { value: DEFAULT_ALL };
  return normalizeString(item.value) || DEFAULT_ALL;
}
function buText(value) {
  var bu = normalizeString(value);
  return BU_LABELS[bu] || bu || TEXTS.emptyValue;
}
function decorateList(list) {
  return (Array.isArray(list) ? list : []).map(function (item, index) {
    var id = getText(item, ['Id', 'id', 'ID']) || ('part-' + index);
    return {
      id: id,
      partgrp: formatFieldValue(getText(item, ['Partgrp', 'partgrp'])),
      partCode: formatFieldValue(getText(item, ['PARTCODE', 'partcode', 'PartCode'])),
      bu: getText(item, ['BU', 'bu']),
      buText: buText(getText(item, ['BU', 'bu'])),
      partsName: formatFieldValue(getText(item, ['PartsName', 'partsName'])),
      partsNoTmsc: formatFieldValue(getText(item, ['PartsNo_TMSC', 'partsNo_TMSC', 'PartsNoTmsc'])),
      supplyStatus: formatFieldValue(getText(item, ['SupplyStatus', 'supplyStatus', '供货状态'])),
      repairStatus: formatFieldValue(getText(item, ['RepairStatus', 'repairStatus', '修理状态'])),
      rmbPrice: amountText(item.RMBPrice1 !== undefined ? item.RMBPrice1 : item.rmbPrice1),
      rmbRepair: amountText(item.RMBRepair1 !== undefined ? item.RMBRepair1 : item.rmbRepair1),
      systemName: formatFieldValue(getText(item, ['SystemName', 'systemName'])),
      systemUnit: formatFieldValue(getText(item, ['SystemUnit', 'systemUnit'])),
      _refPillStyle: 'background: rgba(16, 185, 129, 0.14); color: #047857;',
    };
  });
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
    pageNo: 1,
    pageSize: DEFAULT_PAGE_SIZE,
    hasMore: false,
    isLoadingMore: false,
    listLoadState: 'hidden',
    hasListError: false,
    filterVisible: false,
    filterEntered: false,
    filterKeyword: '',
    filterBU: 0,
    filterPartgrp: '',
    filterPartsName: '',
    buOptions: BU_OPTIONS
  },

  onLoad: function () {
    this._activeMode = 'default';
    this._activeFilters = {};
    this.syncNavLayout();
    this.saveUsedLog();
    this.prepareInitialFilter();
    this.loadOptions();
    this.triggerEnter();
  },
  onReady: function () {
    this.openInitialFilter();
  },
  onShow: function () { this.syncNavLayout(); },
  onUnload: function () {
    if (this._pagination) {
      this._pagination.dispose();
      this._pagination = null;
    }
    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }
    if (this._filterEnterTimer) {
      clearTimeout(this._filterEnterTimer);
      this._filterEnterTimer = null;
    }
    if (this._filterCloseTimer) {
      clearTimeout(this._filterCloseTimer);
      this._filterCloseTimer = null;
    }
    if (this._initialFilterTimer) {
      clearTimeout(this._initialFilterTimer);
      this._initialFilterTimer = null;
    }
  },
  onPullDownRefresh: function () {
    this._pullDownRefreshing = true;
    this.getBrowsePagination().reload({
      mode: this._activeMode || 'default',
      filters: Object.assign({}, this._activeFilters || {})
    }, { silent: true });
  },
  onReachBottom: function () {
    if (this.data.filterVisible) return;
    this.getBrowsePagination().loadMore();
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
  triggerEnter: function () {
    var self = this;
    if (self._enterTimer) clearTimeout(self._enterTimer);
    self.setData({ isEntered: false });
    self._enterTimer = setTimeout(function () { self.setData({ isEntered: true }); }, ENTER_DELAY_MS);
  },
  saveUsedLog: function () {
    var device = { platform: 'miniprogram', width: '', height: '', mobile: '', phone: '', os: '', tablet: '' };
    try {
      var info = typeof wx.getSystemInfoSync === 'function' ? wx.getSystemInfoSync() : {};
      var brand = normalizeString(info.brand);
      var model = normalizeString(info.model);
      device.platform = normalizeString(info.platform) || 'miniprogram';
      device.width = info.screenWidth == null ? '' : String(info.screenWidth);
      device.height = info.screenHeight == null ? '' : String(info.screenHeight);
      device.mobile = [brand, model].filter(Boolean).join(' ') || model || brand;
      device.phone = model;
      device.os = normalizeString(info.system);
    } catch (e) {
      // 设备信息不可用时仍保存页面访问日志。
    }
    return this.requestApi('/api/Document/SaveUsedlog', {
      page: USED_LOG_PAGE,
      platform: device.platform,
      width: device.width,
      height: device.height,
      mobile: device.mobile,
      phone: device.phone,
      os: device.os,
      tablet: device.tablet
    }, '').catch(function () {});
  },
  loadOptions: function () {
    var self = this;
    return self.requestApi(ENDPOINTS.options, {}, TEXTS.optionsFailed).then(function (result) {
      var data = result.data || {};
      self.setData({ buOptions: normalizeOptionObjects(data.buOptions || data.BuOptions, BU_OPTIONS) });
    }).catch(function (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.optionsFailed, icon: 'none' });
    });
  },
  // Legacy canonPartsBrowse prompts for filters before running the price query.
  prepareInitialFilter: function () {
    this._initialFilterPromptActive = true;
    if (!this.data.hasLoaded && !this.data.isLoading) {
      this.setData({ isLoading: true });
    }
  },
  openInitialFilter: function () {
    var self = this;
    if (!self._initialFilterPromptActive) return;
    if (self._initialFilterTimer) {
      clearTimeout(self._initialFilterTimer);
      self._initialFilterTimer = null;
    }
    wx.nextTick(function () {
      self._initialFilterTimer = setTimeout(function () {
        self._initialFilterTimer = null;
        if (!self.data.filterVisible && !self.data.hasLoaded) {
          self.openFilter();
        } else {
          self._initialFilterPromptActive = false;
        }
      }, INITIAL_FILTER_OPEN_DELAY_MS);
    });
  },
  settleInitialEmptyResult: function () {
    this._initialFilterPromptActive = false;
    this._activeMode = 'default';
    this._activeFilters = {};
    this.setData({
      listData: [],
      totalCount: 0,
      summaryText: buildSummaryText(0),
      resultTitle: TEXTS.resultTitle,
      pageNo: 1,
      pageSize: this.data.pageSize || DEFAULT_PAGE_SIZE,
      hasMore: false,
      isLoading: false,
      isLoadingMore: false,
      listLoadState: 'hidden',
      hasListError: false,
      hasLoaded: true
    });
    this.triggerEnter();
  },
  getBrowsePagination: function () {
    var self = this;
    if (!self._pagination) {
      self._pagination = createPagination({
        pageSize: DEFAULT_PAGE_SIZE,
        fetchPage: function (request) { return self.fetchBrowsePage(request); },
        onChange: function (state, event) { self.applyBrowsePagination(state, event); }
      });
    }
    return self._pagination;
  },
  fetchBrowseList: function (mode, filters, meta) {
    return this.getBrowsePagination().reload({
      mode: mode || 'search',
      filters: Object.assign({}, filters || {})
    }, meta);
  },
  retryList: function () {
    return this.getBrowsePagination().retry();
  },
  fetchBrowsePage: function (request) {
    var self = this;
    var query = request.query || {};
    var mode = normalizeString(query.mode) || 'default';
    var filters = query.filters || {};
    return self.requestApi(ENDPOINTS.list, {
      mode: mode,
      filters: filters,
      pageNo: request.pageNo,
      pageSize: request.pageSize
    }, TEXTS.loadFailed).then(function (result) {
      var data = result.data || {};
      var rawList = data.list || data.List || [];
      var pageNo = Number(data.pageNo || data.PageNo) || request.pageNo;
      var pageSize = Number(data.pageSize || data.PageSize) || request.pageSize;
      var totalCount = Number(data.totalCount || data.TotalCount);
      var list = decorateList(rawList, request.loadedCount);
      var safeTotalCount = Math.max(Number.isFinite(totalCount) ? totalCount : 0, request.loadedCount + list.length);
      var hasMore = typeof data.hasMore === 'boolean'
        ? data.hasMore
        : (typeof data.HasMore === 'boolean' ? data.HasMore : pageNo * pageSize < safeTotalCount);
      return {
        list: list,
        pageNo: pageNo,
        pageSize: pageSize,
        totalCount: safeTotalCount,
        hasMore: hasMore
      };
    });
  },
  applyBrowsePagination: function (state, event) {
    var hasDisplayedRows = this.data.listData.length > 0;
    var listLoadState = 'hidden';
    var hasRows = event.type === 'success' ? state.list.length > 0 : hasDisplayedRows || state.list.length > 0;
    if (hasRows) {
      listLoadState = state.isLoading || state.isLoadingMore ? 'loading' : state.errorPhase ? 'error' : !state.hasMore ? 'finished' : 'hidden';
    }
    var loadingData = {
      isLoading: state.isLoading,
      isLoadingMore: state.isLoadingMore,
      hasListError: state.errorPhase === 'reload',
      listLoadState: listLoadState
    };
    if (event.type === 'start') {
      // 旧页仅在查询成功后替换结果；请求期间保留原卡片、计数和已生效条件。
      this.setData(loadingData);
      return;
    }
    if (event.type === 'error') {
      // 分页器仍保存失败查询用于 retry；页面保留最后成功结果，触底不会混入新条件。
      this.setData(Object.assign({}, loadingData, { hasLoaded: true }));
      if (!event.append && !hasDisplayedRows) this.triggerEnter();
      wx.showToast({ title: TEXTS.loadFailed, icon: 'none' });
      if (this._pullDownRefreshing) { this._pullDownRefreshing = false; wx.stopPullDownRefresh(); }
      return;
    }
    if (event.type === 'discarded') {
      this.setData(loadingData);
      if (this._pullDownRefreshing) { this._pullDownRefreshing = false; wx.stopPullDownRefresh(); }
      return;
    }
    var query = event.query || {};
    this._activeMode = normalizeString(query.mode) || 'default';
    this._activeFilters = Object.assign({}, query.filters || {});
    this.setData(Object.assign({}, loadingData, {
      listData: state.list,
      totalCount: state.totalCount,
      summaryText: buildSummaryText(state.totalCount),
      resultTitle: this._activeMode === 'search' ? TEXTS.searchResultTitle : TEXTS.resultTitle,
      pageNo: state.pageNo,
      pageSize: state.pageSize,
      hasMore: state.hasMore,
      hasLoaded: state.hasLoaded
    }));
    if (!event.append) this.triggerEnter();
    if (event.type === 'success' && !event.append && event.meta && event.meta.fromFilter) {
      wx.showToast({ title: TEXTS.filterApplied, icon: 'none' });
    }
    if (this._pullDownRefreshing && event.type === 'success') {
      this._pullDownRefreshing = false;
      wx.stopPullDownRefresh();
    }
  },
  collectFilters: function () {
    return {
      // 保留输入容错：忽略复制粘贴带入的首尾空格，但不改变关键字内部空格。
      keyword: normalizeString(this.data.filterKeyword),
      BU: getSelectedOption(this.data.buOptions, this.data.filterBU),
      partgrp: normalizeString(this.data.filterPartgrp),
      partsName: normalizeString(this.data.filterPartsName)
    };
  },
  hasAnyFilter: function (filters) {
    return !!(normalizeString(filters.keyword) || normalizeString(filters.partgrp) || normalizeString(filters.partsName) || getSelectedOption(this.data.buOptions, this.data.filterBU) !== DEFAULT_ALL);
  },
  submitFilter: function () {
    var self = this;
    var filters = self.collectFilters();
    if (!self.hasAnyFilter(filters)) {
      wx.showToast({ title: TEXTS.needFilter, icon: 'none' });
      return;
    }
    self._initialFilterPromptActive = false;
    self.closeFilter();
    self.fetchBrowseList('search', filters, { fromFilter: true }).catch(function () {});
  },
  resetFilter: function () {
    this.setData({ filterKeyword: '', filterBU: 0, filterPartgrp: '', filterPartsName: '' });
  },
  runDefaultFilterQuery: function () {
    if (this._pagination) {
      this._pagination.dispose();
      this._pagination = null;
    }
    this.resetFilter();
    this._initialFilterPromptActive = false;
    this._activeMode = 'default';
    this._activeFilters = {};
    this.setData({
      listData: [],
      totalCount: 0,
      summaryText: buildSummaryText(0),
      resultTitle: TEXTS.resultTitle,
      pageNo: 1,
      pageSize: this.data.pageSize || DEFAULT_PAGE_SIZE,
      hasMore: false,
      isLoading: false,
      isLoadingMore: false,
      listLoadState: 'hidden',
      hasListError: false,
      hasLoaded: true
    });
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
    this._filterCloseTimer = setTimeout(function () {
      self._filterCloseTimer = null;
      self.setData({ filterVisible: false }, function () {
        if (self._initialFilterPromptActive && !self.data.hasLoaded) {
          self.settleInitialEmptyResult();
        }
      });
    }, DRAWER_ANIMATION_MS);
  },
  toggleSearchPanel: function () { if (this.data.filterVisible) this.closeFilter(); else this.openFilter(); },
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
  clearFilterInput: function (e) {
    var field = normalizeString(e.currentTarget.dataset.field);
    var data = {};
    if (!field) return;
    data[field] = '';
    this.setData(data);
  },
  goBack: function () {
    if (this.data.filterVisible) {
      this.closeFilter();
      return;
    }
    wx.navigateBack();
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

}, {"title":"CANON部品查询","customNavigation":true}));
