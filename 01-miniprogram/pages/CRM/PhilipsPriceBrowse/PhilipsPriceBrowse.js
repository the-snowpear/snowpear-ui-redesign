'use strict';

var auth = require('../../../utils/auth');
var avatar = require('../../../utils/avatar');
var createPagination = require('../../../utils/pagination').createPagination;

var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

var PAGE_TITLE = 'Philips价格';
var DEFAULT_RESULT_TITLE = 'Philips价格查询';
var SEARCH_RESULT_TITLE = '查询结果';
var DEFAULT_ALL_OPTION = 'All';
var REQUEST_TIMEOUT_MS = 15000;
var ENTER_DELAY_MS = 80;
var DRAWER_ANIMATION_MS = 320;
var INITIAL_SEARCH_DELAY_MS = 420;
var SKELETON_ROWS = [0, 1, 2];
var DEFAULT_PAGE_SIZE = 20;
// 旧页查询到超过 100 条时 alert 提醒收窄条件（PhilipsPriceBrowse.html:651,677-679）
var MANY_RESULT_THRESHOLD = 100;
// 使用日志页面标识：对齐旧页 location.pathname（/TQM/crm/PhilipsPriceBrowse.html）
var USED_LOG_PAGE = '/pages/CRM/PhilipsPriceBrowse/PhilipsPriceBrowse';

var TEXTS = {
  tabCsa: 'CSA + Program',
  tabParts: 'Strategic Parts + option',
  filterTitleCsa: 'CSA + Program 查询条件',
  filterTitleParts: 'Strategic Parts + option 查询条件',
  cardLeiBie: '产品类别',
  cardCpCode: '产品代码',
  cardNcug: '12NC/UG',
  cardFuWu: '服务类型',
  cardCutOff: '折扣(off)',
  cardBaoYang: '保养次数',
  cardPrice: '价格',
  cardPrice2: '折后',
  emptyText: '暂无价格记录',
  emptyHint: '请设置筛选条件后查询',
  emptyNeedSearch: '请先设置条件查询',
  emptyNeedSearchHint: '关闭搜索后可点击右上角搜索图标重新筛选',
  filterBu: '产品类别BU',
  filterCpCode: '产品代码',
  filterNcug: '12NC/UG code',
  filterFuWu: '服务类型',
  filterModel: '产品型号描述',
  reset: '重置',
  submit: '查询',
  countPrefix: '共 ',
  countSuffix: ' 条',
  loadingMore: '加载中...',
  noMoreData: '没有更多了',
  filterApplied: '已应用搜索条件',
  requestFailed: '请求失败',
  missingApiBaseUrl: '未配置服务地址',
  missingSession: '登录状态已失效',
  invalidResponse: '服务返回格式不正确',
  htmlResponse: '服务端返回了错误页面',
  loadPageFailed: '加载价格数据失败',
  loadOptionsFailed: '加载筛选条件失败',
  loadListFailed: '加载价格列表失败',
  retryHint: '请检查网络后重试',
  retryAction: '重试刷新',
  manyResultTip: '查询到记录数超 100 个，为更好浏览，请选择合适条件查询！',
  detailTitle: '价格信息',
  detailFuWu: '服务类型',
  detailChanPin: '产品线',
  detailLeiBie: '产品类别',
  detailCpCode: '产品代码',
  detailNcug: '12NC/UG Code',
  detailModel: '产品型号描述',
  detailPrice: '产品价格(人民币含税)',
  detailCutOff: '折扣(off)',
  detailPrice2: '折后价',
  detailBaoYang: '保养次数(次/年)',
  close: '关闭'
};

function buildCategoryTabs(activeKey, totalCount, hasQueried) {
  var countText = hasQueried ? String(Math.max(0, Number(totalCount) || 0)) : '0';
  return [
    { key: 'CSA', label: TEXTS.tabCsa, count: activeKey === 'CSA' ? countText : '—' },
    { key: 'PARTS', label: TEXTS.tabParts, count: activeKey === 'PARTS' ? countText : '—' }
  ];
}

function normalizeString(value) {
  return String(value == null ? '' : value).trim();
}

function getNavLayout() {
  var fallback = { statusBarHeight: 20, gap: 6, sideInset: 12, capsuleWidth: 88, capsuleHeight: 32 };
  try {
    var menuBtn = typeof wx.getMenuButtonBoundingClientRect === 'function' ? wx.getMenuButtonBoundingClientRect() : null;
    var sysInfo = typeof wx.getSystemInfoSync === 'function' ? wx.getSystemInfoSync() : {};
    var screenWidth = Number(sysInfo.screenWidth) || 375;
    var statusBarHeight = Number(sysInfo.statusBarHeight) || fallback.statusBarHeight;
    var capsuleHeight = menuBtn && Number(menuBtn.height) > 0 ? Number(menuBtn.height) : fallback.capsuleHeight;
    var capsuleWidth = menuBtn && Number(menuBtn.width) > 0 ? Number(menuBtn.width) : fallback.capsuleWidth;
    var gap = menuBtn && Number(menuBtn.top) >= statusBarHeight ? Math.max(fallback.gap, Number(menuBtn.top) - statusBarHeight) : fallback.gap;
    var sideInset = menuBtn && Number(menuBtn.right) > 0 ? Math.max(fallback.sideInset, screenWidth - Number(menuBtn.right)) : fallback.sideInset;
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
  var seen = Object.create(null);
  var list = [DEFAULT_ALL_OPTION];
  (Array.isArray(values) ? values : []).forEach(function (item) {
    var value = normalizeString(item);
    var key = value.toLowerCase();
    if (value && key !== 'all' && !seen[key]) {
      seen[key] = true;
      list.push(value);
    }
  });
  return list;
}

function findOptionIndex(options, value) {
  var normalized = normalizeString(value);
  var index = (options || []).findIndex(function (item) {
    return normalizeString(item) === normalized;
  });
  return index >= 0 ? index : 0;
}

function getSelectedOptionValue(options, index) {
  var list = Array.isArray(options) && options.length ? options : [DEFAULT_ALL_OPTION];
  return normalizeString(list[index]) || DEFAULT_ALL_OPTION;
}

function isAllToken(value) {
  var text = normalizeString(value);
  return !text || text.toLowerCase() === 'all' || text === '全部';
}

function buildSummaryText(totalCount) {
  return TEXTS.countPrefix + totalCount + TEXTS.countSuffix;
}

function buildFilterSnapshot(source) {
  var snapshot = source || {};
  return {
    bu: normalizeString(snapshot.bu || snapshot.Bu || snapshot.leiBie || snapshot.LeiBie) || DEFAULT_ALL_OPTION,
    cpCode: normalizeString(snapshot.cpCode || snapshot.CpCode || snapshot.CPCode) || DEFAULT_ALL_OPTION,
    ncugCode: normalizeString(snapshot.ncugCode || snapshot.NcugCode || snapshot.NCUGCode) || DEFAULT_ALL_OPTION,
    fuWu: normalizeString(snapshot.fuWu || snapshot.FuWu) || DEFAULT_ALL_OPTION,
    model: normalizeString(snapshot.model || snapshot.Model) || DEFAULT_ALL_OPTION
  };
}

function requestPhilipsPriceApi(path, data) {
  var apiBaseUrl = avatar.getApiBaseUrl();
  var sessionId = auth.getSessionId();
  if (!apiBaseUrl) return Promise.reject(new Error(TEXTS.missingApiBaseUrl));
  if (!sessionId) {
    // 与后端 session_invalid 同形，统一走登录失效处理
    var sessionError = new Error(TEXTS.missingSession);
    sessionError.result = { success: false, resultType: 'session_invalid', msg: TEXTS.missingSession };
    return Promise.reject(sessionError);
  }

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
          // 保留原响应，错误回调里按 resultType 走登录失效/绑定处理
          var error = new Error(result.msg || TEXTS.requestFailed);
          error.result = result;
          reject(error);
          return;
        }
        auth.touchActiveTime();
        resolve(result);
      },
      fail: reject
    });
  });
}

function decorateList(list, baseIndex) {
  var base = Number(baseIndex) || 0;
  return (Array.isArray(list) ? list : []).map(function (item, index) {
    var model = normalizeString(item.model || item.Model);
    var leiBie = normalizeString(item.leiBie || item.LeiBie);
    var cpCode = normalizeString(item.cpCode || item.CpCode || item.CPCode);
    var ncugCode = normalizeString(item.ncugCode || item.NcugCode || item.NCUGCode);
    var fuWu = normalizeString(item.fuWu || item.FuWu);
    var cutOff = normalizeString(item.cutOff || item.CutOff);
    var baoYang = normalizeString(item.baoYang || item.BaoYang);
    var price1 = normalizeString(item.price1 || item.Price1);
    var price2 = normalizeString(item.price2 || item.Price2);
    var chanPin = normalizeString(item.chanPin || item.ChanPin);
    var id = normalizeString(item.id || item.Id || item.ID) || ('philips-' + (base + index));
    var metaParts = [leiBie, cpCode].filter(Boolean);
    var serviceParts = [fuWu, cutOff, baoYang].filter(Boolean);
    return {
      id: id,
      fuWu: fuWu,
      chanPin: chanPin,
      leiBie: leiBie,
      cpCode: cpCode,
      ncugCode: ncugCode,
      model: model,
      price1: price1,
      cutOff: cutOff,
      price2: price2,
      baoYang: baoYang,
      _titleText: model || '—',
      _metaText: metaParts.join(' · ') || '—',
      _serviceText: serviceParts.join(' · ') || '—',
      _priceText: price1 ? price1 + ' 元' : '—',
      _price2Text: price2 ? price2 + ' 元' : '—'
    };
  });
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
    filterTitle: TEXTS.filterTitleCsa,
    emptyTitle: TEXTS.emptyNeedSearch,
    emptyHint: TEXTS.emptyNeedSearchHint,
    category: 'CSA',
    isCsa: true,
    isParts: false,
    showCpCode: true,
    activeTabIndex: 0,
    categoryTabs: buildCategoryTabs('CSA', 0, false),
    showManyResultTip: false,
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
    hasListError: false,
    listLoadState: 'hidden',
    skeletonRows: SKELETON_ROWS,
    listData: [],
    totalCount: 0,
    filterVisible: false,
    filterEntered: false,
    filterBU: 0,
    filterCpCode: 0,
    filterNcug: 0,
    filterFuWu: 0,
    filterModel: 0,
    buOptions: [DEFAULT_ALL_OPTION],
    cpCodeOptions: [DEFAULT_ALL_OPTION],
    ncugOptions: [DEFAULT_ALL_OPTION],
    fuWuOptions: [DEFAULT_ALL_OPTION],
    modelOptions: [DEFAULT_ALL_OPTION],
    detailVisible: false,
    detailEntered: false,
    detailItem: {}
  },

  onLoad: function () {
    this._disposed = false;
    this._category = 'CSA';
    this._activeBrowseFilters = {};
    this._hasQueried = false;
    this._pageScrollTop = 0;
    this._pageLockScrollTop = 0;
    this._awaitingInitialSearch = true;
    // 对齐旧页 document.ready → Uselog()；失败静默，不打断主流程
    this.saveUsedLog();
    this.syncNavLayout();
    this.setData({
      isLoading: true,
      hasLoaded: false,
      emptyTitle: TEXTS.emptyNeedSearch,
      emptyHint: TEXTS.emptyNeedSearchHint,
      categoryTabs: buildCategoryTabs('CSA', 0, false),
      showManyResultTip: false
    });
    this.loadSearchOptions({}, { silent: true }).catch(function () {});
  },

  onReady: function () {
    var self = this;
    if (self._initialSearchTimer) clearTimeout(self._initialSearchTimer);
    self._initialSearchTimer = setTimeout(function () {
      self._initialSearchTimer = null;
      if (self._awaitingInitialSearch) {
        self.openFilter();
      }
    }, INITIAL_SEARCH_DELAY_MS);
  },

  onShow: function () {
    this.syncNavLayout();
  },

  onUnload: function () {
    this._disposed = true;
    if (this._pagination) {
      this._pagination.dispose();
      this._pagination = null;
    }
    [this._enterTimer, this._filterEnterTimer, this._filterCloseTimer, this._detailEnterTimer, this._detailCloseTimer, this._initialSearchTimer].forEach(function (timer) {
      if (timer) clearTimeout(timer);
    });
  },

  onReachBottom: function () {
    if (this.data.filterVisible || this.data.detailVisible) return;
    // 页码、互斥与「没有更多」判断都交给公共分页工具
    this.getListPagination().loadMore();
  },

  onPageScroll: function (e) {
    if (!this.data.filterVisible && !this.data.detailVisible) {
      this._pageScrollTop = e && typeof e.scrollTop === 'number' ? e.scrollTop : 0;
    }
  },

  syncNavLayout: function () {
    this.setData(getNavLayout());
  },

  lockPageScroll: function () {
    var top = Math.max(0, Number(this._pageScrollTop) || 0);
    this._pageLockScrollTop = top;
    var style = 'overflow:hidden;position:fixed;left:0;right:0;width:100%;top:-' + top + 'px;';
    this.setData({ pageLockStyle: style, pageContentLockStyle: style });
  },

  releasePageScrollLock: function () {
    var restoreTop = this._pageLockScrollTop || 0;
    this.setData({ pageLockStyle: '', pageContentLockStyle: '' }, function () {
      wx.nextTick(function () {
        wx.pageScrollTo({ scrollTop: restoreTop, duration: 0 });
      });
    });
  },

  triggerContentEnter: function () {
    var self = this;
    if (self._enterTimer) clearTimeout(self._enterTimer);
    self.setData({ isEntered: false });
    self._enterTimer = setTimeout(function () {
      self._enterTimer = null;
      self.setData({ isEntered: true });
    }, ENTER_DELAY_MS);
  },

  // 鉴权失败统一跳登录页；其余失败 toast（fallbackMessage 为 null 时不弹）
  handleRequestFailure: function (error, fallbackMessage) {
    var self = this;
    var result = error && error.result;
    if (result && auth.isAuthFailure(result)) {
      auth.handleUnauthorized({
        message: result.msg || TEXTS.missingSession,
        context: result.context,
        isCurrent: function () { return !self._disposed; }
      });
      return true;
    }
    if (fallbackMessage === null) return true;
    wx.showToast({ title: (error && error.message) || fallbackMessage || TEXTS.requestFailed, icon: 'none' });
    return true;
  },

  /**
   * 对齐旧 UntitledTQ.Uselog → tqaj.SaveUsedlog → UsedlogTable。
   * Name/Login 由后端 session 解析，设备字段来自小程序系统信息。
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
      device.mobile = [brand, model].filter(Boolean).join(' ') || model || brand;
      device.phone = model;
      device.os = normalizeString(info.system);
      // 旧页 MobileDetect.tablet()；小程序无可靠平板判定，留空
      device.tablet = '';
    } catch (e) {
      // 设备信息失败仍尝试写日志
    }

    return requestPhilipsPriceApi('/api/Document/SaveUsedlog', {
      page: USED_LOG_PAGE,
      platform: device.platform,
      width: device.width,
      height: device.height,
      mobile: device.mobile,
      phone: device.phone,
      os: device.os,
      tablet: device.tablet
    }).catch(function () {
      // 日志失败静默，不打断主流程
    });
  },

  onCategoryTabTap: function (e) {
    var tab = normalizeString(e.currentTarget.dataset.key || e.currentTarget.dataset.tab) || 'CSA';
    if (tab === this.data.category) return;
    // 切换分类即更换数据表，旧分页实例连同进行中请求一并废弃
    if (this._pagination) {
      this._pagination.dispose();
      this._pagination = null;
    }
    this._category = tab;
    this._activeBrowseFilters = {};
    this._hasQueried = false;
    this.setData({
      category: tab,
      isCsa: tab === 'CSA',
      isParts: tab === 'PARTS',
      showCpCode: tab === 'CSA',
      activeTabIndex: tab === 'PARTS' ? 1 : 0,
      categoryTabs: buildCategoryTabs(tab, 0, false),
      showManyResultTip: false,
      listData: [],
      totalCount: 0,
      hasListError: false,
      listLoadState: 'hidden',
      summaryText: buildSummaryText(0),
      resultTitle: DEFAULT_RESULT_TITLE,
      filterTitle: tab === 'PARTS' ? TEXTS.filterTitleParts : TEXTS.filterTitleCsa,
      filterBU: 0,
      filterCpCode: 0,
      filterNcug: 0,
      filterFuWu: 0,
      filterModel: 0,
      hasLoaded: true,
      isLoading: false,
      emptyTitle: TEXTS.emptyNeedSearch,
      emptyHint: TEXTS.emptyNeedSearchHint,
      isEntered: true
    });
    this.loadSearchOptions({}, { silent: true }).catch(function () {});
  },

  loadSearchOptions: function (selection, options) {
    var self = this;
    var opts = options || {};
    var category = self._category || self.data.category || 'CSA';
    var values = Object.assign(buildFilterSnapshot(self._activeBrowseFilters), selection || {});
    return requestPhilipsPriceApi('/api/CRM/GetPhilipsPriceSearchOptions', {
      category: category,
      bu: isAllToken(values.bu) ? '' : values.bu
    }).then(function (result) {
      var data = result.data || {};
      var buOptions = normalizeOptions(data.buOptions || data.BuOptions);
      var fuWuOptions = normalizeOptions(data.fuWuOptions || data.FuWuOptions);
      var cpCodeOptions = normalizeOptions(data.cpCodeOptions || data.CpCodeOptions);
      var ncugOptions = normalizeOptions(data.ncugOptions || data.NcugOptions);
      var modelOptions = normalizeOptions(data.modelOptions || data.ModelOptions);
      var showCpCode = data.showCpCode !== false && category === 'CSA';
      self.setData({
        showCpCode: showCpCode,
        buOptions: buOptions,
        fuWuOptions: fuWuOptions,
        cpCodeOptions: cpCodeOptions,
        ncugOptions: ncugOptions,
        modelOptions: modelOptions,
        filterBU: findOptionIndex(buOptions, values.bu),
        filterFuWu: findOptionIndex(fuWuOptions, values.fuWu),
        filterCpCode: findOptionIndex(cpCodeOptions, values.cpCode),
        filterNcug: findOptionIndex(ncugOptions, values.ncugCode),
        filterModel: findOptionIndex(modelOptions, values.model)
      });
    }).catch(function (error) {
      self.handleRequestFailure(error, opts.silent ? null : TEXTS.loadOptionsFailed);
      throw error;
    });
  },

  collectFilters: function () {
    return {
      bu: getSelectedOptionValue(this.data.buOptions, this.data.filterBU),
      cpCode: getSelectedOptionValue(this.data.cpCodeOptions, this.data.filterCpCode),
      ncugCode: getSelectedOptionValue(this.data.ncugOptions, this.data.filterNcug),
      fuWu: getSelectedOptionValue(this.data.fuWuOptions, this.data.filterFuWu),
      model: getSelectedOptionValue(this.data.modelOptions, this.data.filterModel)
    };
  },

  // ─── 列表分页：接入 utils/pagination.js（见 docs/pagination-component-guidelines.md）──────
  getListPagination: function () {
    var self = this;
    if (!self._pagination) {
      self._pagination = createPagination({
        pageSize: DEFAULT_PAGE_SIZE,
        fetchPage: function (request) { return self.fetchListPage(request); },
        onChange: function (state, event) { self.applyListPagination(state, event); }
      });
    }
    return self._pagination;
  },

  loadPriceList: function (filters, title) {
    return this.getListPagination().reload({
      category: this._category || this.data.category || 'CSA',
      filters: Object.assign({}, filters || {}),
      title: title || SEARCH_RESULT_TITLE
    });
  },

  retryList: function () {
    return this.getListPagination().retry();
  },

  fetchListPage: function (request) {
    var query = request.query || {};
    var filters = query.filters || {};
    return requestPhilipsPriceApi('/api/CRM/GetPhilipsPriceBrowseList', {
      category: query.category || 'CSA',
      mode: 'search',
      filters: {
        bu: filters.bu,
        cpCode: filters.cpCode,
        ncugCode: filters.ncugCode,
        fuWu: filters.fuWu,
        model: filters.model
      },
      pageNo: request.pageNo,
      pageSize: request.pageSize
    }).then(function (result) {
      var data = result.data || {};
      var rawPage = data.list || data.List || [];
      // 兜底 id 用全局已加载数量，追加页不与首页重复
      var list = decorateList(rawPage, request.loadedCount);
      var responsePageNo = Number(data.pageNo || data.PageNo) || request.pageNo;
      var responsePageSize = Number(data.pageSize || data.PageSize) || request.pageSize;
      var totalCount = Number(data.totalCount || data.TotalCount || 0);
      var safeTotalCount = Math.max(totalCount, request.loadedCount + list.length);
      return {
        list: list,
        pageNo: responsePageNo,
        pageSize: responsePageSize,
        totalCount: safeTotalCount,
        // 服务端明确返回 hasMore 时原样使用，缺失时按原有规则兜底
        hasMore: typeof data.hasMore === 'boolean'
          ? data.hasMore
          : (typeof data.HasMore === 'boolean' ? data.HasMore : responsePageNo * responsePageSize < safeTotalCount)
      };
    });
  },

  applyListPagination: function (state, event) {
    var self = this;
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
      self.setData(event.append ? loadingData : Object.assign({}, loadingData, { showManyResultTip: false }));
      return;
    }

    if (event.type === 'discarded') {
      self.setData(loadingData);
      return;
    }

    var query = event.query || {};
    var category = normalizeString(query.category) || self._category || 'CSA';
    var nextData = Object.assign({}, loadingData, {
      listData: state.list,
      totalCount: state.totalCount,
      hasLoaded: state.hasLoaded,
      summaryText: buildSummaryText(state.totalCount),
      categoryTabs: buildCategoryTabs(category, state.totalCount, true),
      // 旧页超过 100 条 alert 提醒收窄条件；分页展示后改为标题卡片下的常驻提示气泡（对齐 OnlineSupportBrowse）
      showManyResultTip: state.errorPhase !== 'reload' && state.totalCount > MANY_RESULT_THRESHOLD
    });

    if (!event.append && event.type === 'success') {
      self._activeBrowseFilters = Object.assign({}, query.filters || {});
      self._activeBrowseTitle = normalizeString(query.title) || SEARCH_RESULT_TITLE;
      self._hasQueried = true;
      self._awaitingInitialSearch = false;
      nextData.resultTitle = self._activeBrowseTitle;
      nextData.emptyTitle = TEXTS.emptyText;
      nextData.emptyHint = TEXTS.emptyHint;
    }

    self.setData(nextData);

    // 追加页不重播卡片入场动画
    if (!event.append) {
      self.triggerContentEnter();
    }

    if (event.type === 'success' && !event.append) {
      wx.showToast({ title: TEXTS.filterApplied, icon: 'none' });
    }

    if (event.type === 'error') {
      self.handleRequestFailure(state.error, TEXTS.loadListFailed);
    }
  },

  goBack: function () {
    if (this.data.detailVisible) return this.closeDetail();
    if (this.data.filterVisible) return this.closeFilter();
    wx.navigateBack();
  },

  toggleSearchPanel: function () {
    if (this.data.filterVisible) return this.closeFilter();
    this.openFilter();
  },

  openFilter: function () {
    var self = this;
    if (self._filterCloseTimer) clearTimeout(self._filterCloseTimer);
    self.lockPageScroll();
    self.applyFilterSnapshot(self._activeBrowseFilters || {}, { silent: true }).catch(function () {});
    self.setData({
      filterVisible: true,
      filterEntered: false,
      filterTitle: (self._category || self.data.category) === 'PARTS' ? TEXTS.filterTitleParts : TEXTS.filterTitleCsa
    });
    self._filterEnterTimer = setTimeout(function () {
      self._filterEnterTimer = null;
      self.setData({ filterEntered: true });
    }, 24);
  },

  closeFilter: function () {
    var self = this;
    if (self._filterEnterTimer) clearTimeout(self._filterEnterTimer);
    self.setData({ filterEntered: false });
    self._filterCloseTimer = setTimeout(function () {
      self._filterCloseTimer = null;
      self.setData({ filterVisible: false });
      if (!self.data.detailVisible) self.releasePageScrollLock();
      // 首次关闭且未查询：保持空态提示（对齐 UIPrice）
      if (!self._hasQueried) {
        self.setData({
          isLoading: false,
          hasLoaded: true,
          emptyTitle: TEXTS.emptyNeedSearch,
          emptyHint: TEXTS.emptyNeedSearchHint
        });
        self.triggerContentEnter();
      }
    }, DRAWER_ANIMATION_MS);
  },

  applyFilterSnapshot: function (snapshot, options) {
    var next = buildFilterSnapshot(snapshot);
    return this.loadSearchOptions(next, options);
  },

  resetFilter: function () {
    this._activeBrowseFilters = {};
    this.setData({
      filterBU: 0,
      filterCpCode: 0,
      filterNcug: 0,
      filterFuWu: 0,
      filterModel: 0
    });
    this.loadSearchOptions({}, { silent: true }).catch(function () {});
  },

  submitFilter: function () {
    var self = this;
    var filters = self.collectFilters();
    // 标记已提交，避免关抽屉回调（320ms 后）在请求途中把空态重置回「请先设置条件查询」
    self._hasQueried = true;
    // 先关抽屉，成功提示由分页回调发出（对齐 ReimburseBrowse）
    self.closeFilter();
    self.loadPriceList(filters, SEARCH_RESULT_TITLE).catch(function () {});
  },

  onFilterBUChange: function (e) {
    var index = Number(e.detail.value) || 0;
    var snapshot = this.collectFilters();
    snapshot.bu = getSelectedOptionValue(this.data.buOptions, index);
    // 切换 BU 后联动重置其它依赖项（对齐旧 BUselect.change）
    snapshot.cpCode = DEFAULT_ALL_OPTION;
    snapshot.ncugCode = DEFAULT_ALL_OPTION;
    snapshot.fuWu = DEFAULT_ALL_OPTION;
    snapshot.model = DEFAULT_ALL_OPTION;
    this.setData({
      filterBU: index,
      filterCpCode: 0,
      filterNcug: 0,
      filterFuWu: 0,
      filterModel: 0
    });
    this.loadSearchOptions(snapshot, { silent: true }).catch(function () {});
  },

  onFilterCpCodeChange: function (e) {
    this.setData({ filterCpCode: Number(e.detail.value) || 0 });
  },

  onFilterNcugChange: function (e) {
    this.setData({ filterNcug: Number(e.detail.value) || 0 });
  },

  onFilterFuWuChange: function (e) {
    this.setData({ filterFuWu: Number(e.detail.value) || 0 });
  },

  onFilterModelChange: function (e) {
    this.setData({ filterModel: Number(e.detail.value) || 0 });
  },

  onCardTap: function (e) {
    var index = Number(e.currentTarget.dataset.index);
    var item = this.data.listData[index];
    if (!item) return;
    this.openDetail(item);
  },

  openDetail: function (item) {
    var self = this;
    if (self._detailCloseTimer) clearTimeout(self._detailCloseTimer);
    self.lockPageScroll();
    self.setData({
      detailVisible: true,
      detailEntered: false,
      detailItem: item || {}
    });
    self._detailEnterTimer = setTimeout(function () {
      self._detailEnterTimer = null;
      self.setData({ detailEntered: true });
    }, 24);
  },

  closeDetail: function () {
    var self = this;
    if (self._detailEnterTimer) clearTimeout(self._detailEnterTimer);
    self.setData({ detailEntered: false });
    self._detailCloseTimer = setTimeout(function () {
      self._detailCloseTimer = null;
      self.setData({ detailVisible: false, detailItem: {} });
      if (!self.data.filterVisible) self.releasePageScrollLock();
    }, DRAWER_ANIMATION_MS);
  },

  noop: function () {},
  noopTap: function () {},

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

}, {"title":"Philips价格","customNavigation":true}));
