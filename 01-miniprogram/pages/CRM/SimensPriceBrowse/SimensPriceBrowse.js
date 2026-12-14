'use strict';

var auth = require('../../../utils/auth');
var avatar = require('../../../utils/avatar');
var createPagination = require('../../../utils/pagination').createPagination;

var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

var PAGE_TITLE = 'SIMENS价格';
var DEFAULT_RESULT_TITLE = 'SIMENS价格查询';
var SEARCH_RESULT_TITLE = '查询结果';
var DEFAULT_ALL_OPTION = 'All';
var REQUEST_TIMEOUT_MS = 15000;
var ENTER_DELAY_MS = 80;
var DRAWER_ANIMATION_MS = 320;
var INITIAL_SEARCH_DELAY_MS = 420;
var SKELETON_ROWS = [0, 1, 2];
var DEFAULT_PAGE_SIZE = 20;
// 旧页查询到超过 100 条时 alert 提醒收窄条件（SIMENSPriceBrowse.html:458/497）
var MANY_RESULT_THRESHOLD = 100;
// 使用日志页面标识：对齐旧页 Uselog 的 window.location.pathname
var USED_LOG_PAGE = '/pages/CRM/SimensPriceBrowse/SimensPriceBrowse';

var TEXTS = {
  tabService: '合同 + 服务',
  tabMaintenance: '工时',
  filterTitleService: '合同 + 服务 查询条件',
  filterTitleMaintenance: '工时 查询条件',
  cardServiceType: '服务类型',
  cardEquipment: '设备',
  cardPrice: '价格',
  cardFy20Mp: 'FY20 MP',
  cardBpTp: 'BP TP',
  cardLabor: '2 times labor MC BP TP',
  emptyText: '暂无价格记录',
  emptyHint: '请设置筛选条件后查询',
  emptyNeedSearch: '请先设置条件查询',
  emptyNeedSearchHint: '关闭搜索后可点击右上角搜索图标重新筛选',
  filterBl: '产品类别BL',
  filterEquipment: '产品型号描述Equipment',
  filterService: '服务类型Service',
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
  manyResultTip: '查询到记录数超100个，请选择合适条件查询！',
  detailTitle: '价格信息',
  detailService: '服务',
  detailServiceType: '服务类型',
  detailBl: '产品类别BL',
  detailEquipment: '产品型号描述',
  detailPrice: '价格(元)',
  detailFy20Mp: 'FY20 MP',
  detailBpTp: 'BP TP',
  detailLabor: '2 times labor MC BP TP',
  close: '关闭'
};

function buildCategoryTabs(activeKey, totalCount, hasQueried) {
  var countText = hasQueried ? String(Math.max(0, Number(totalCount) || 0)) : '0';
  return [
    { key: 'Service', label: TEXTS.tabService, count: activeKey === 'Service' ? countText : '—' },
    { key: 'Maintenance', label: TEXTS.tabMaintenance, count: activeKey === 'Maintenance' ? countText : '—' }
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
      topNavRowStyle: 'height:' + (fallback.statusBarHeight + fallback.gap * 2 + fallback.capsuleHeight) + 'px;padding:' + fallback.gap + 'px ' + fallback.sideInset + 'px;',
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
    bl: normalizeString(snapshot.bl || snapshot.Bl || snapshot.BL) || DEFAULT_ALL_OPTION,
    equipment: normalizeString(snapshot.equipment || snapshot.Equipment) || DEFAULT_ALL_OPTION,
    service: normalizeString(snapshot.service || snapshot.Service) || DEFAULT_ALL_OPTION
  };
}

function formatYuan(value) {
  var text = normalizeString(value);
  if (!text) return '—';
  if (/元$/.test(text)) return text;
  return text + ' 元';
}

function requestSimensPriceApi(path, data) {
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
          reject(new Error(result.msg || TEXTS.requestFailed));
          return;
        }
        auth.touchActiveTime();
        resolve(result);
      },
      fail: reject
    });
  });
}

function decorateList(list, category, loadedCount) {
  var isService = category === 'Service';
  var offset = Number(loadedCount) || 0;
  return (Array.isArray(list) ? list : []).map(function (item, index) {
    var bl = normalizeString(item.bl || item.Bl || item.BL);
    var equipment = normalizeString(item.equipment || item.Equipment);
    var service = normalizeString(item.service || item.Service);
    var serviceType = normalizeString(item.serviceType || item.ServiceType || item.Service_Type);
    var price = normalizeString(item.price || item.Price);
    var fy20Mp = normalizeString(item.fy20Mp || item.Fy20Mp || item.FY20_MP);
    var bpTp = normalizeString(item.bpTp || item.BpTp || item.BP_TP);
    var labor = normalizeString(
      item.twoTimesLaborMcBpTp || item.TwoTimesLaborMcBpTp || item.two_times_labor_MC_BP_TP
    );
    var baseId = normalizeString(item.id || item.Id || item.ID);
    // 工时表存在 BL+Equipment 完全重复行（2026-09-22 查库确认 4 组 9 行），key 追加全局序号保证唯一
    var id = (baseId || 'simens') + '-' + (offset + index);
    var deviceText = [bl, equipment].filter(Boolean).join('__') || '—';
    return {
      id: id,
      bl: bl,
      equipment: equipment,
      service: service,
      serviceType: serviceType,
      price: price,
      fy20Mp: fy20Mp,
      bpTp: bpTp,
      twoTimesLaborMcBpTp: labor,
      _titleText: isService ? (service || deviceText) : deviceText,
      _deviceText: deviceText,
      _priceText: formatYuan(price),
      _fy20MpText: formatYuan(fy20Mp),
      _bpTpText: formatYuan(bpTp),
      _laborText: formatYuan(labor)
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
    filterTitle: TEXTS.filterTitleService,
    emptyTitle: TEXTS.emptyNeedSearch,
    emptyHint: TEXTS.emptyNeedSearchHint,
    category: 'Service',
    isService: true,
    isMaintenance: false,
    showServiceFilter: true,
    activeTabIndex: 0,
    categoryTabs: buildCategoryTabs('Service', 0, false),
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
    skeletonRows: SKELETON_ROWS,
    listData: [],
    totalCount: 0,
    pageNo: 1,
    pageSize: DEFAULT_PAGE_SIZE,
    hasMore: false,
    isLoadingMore: false,
    hasListError: false,
    listLoadState: 'hidden',
    filterVisible: false,
    filterEntered: false,
    filterBL: 0,
    filterEquipment: 0,
    filterService: 0,
    blOptions: [DEFAULT_ALL_OPTION],
    equipmentOptions: [DEFAULT_ALL_OPTION],
    serviceOptions: [DEFAULT_ALL_OPTION],
    detailVisible: false,
    detailEntered: false,
    detailItem: {}
  },

  onLoad: function () {
    this._category = 'Service';
    this._activeBrowseFilters = {};
    this._activeBrowseTitle = DEFAULT_RESULT_TITLE;
    this._hasQueried = false;
    this._pageScrollTop = 0;
    this._pageLockScrollTop = 0;
    this._awaitingInitialSearch = true;
    this._pendingSubmitToast = '';
    this.syncNavLayout();
    // 对齐旧页 document.ready → Uselog()；失败静默，不打断主流程
    this.saveUsedLog();
    this.setData({
      isLoading: true,
      hasLoaded: false,
      emptyTitle: TEXTS.emptyNeedSearch,
      emptyHint: TEXTS.emptyNeedSearchHint,
      categoryTabs: buildCategoryTabs('Service', 0, false),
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
    if (this._pagination) {
      this._pagination.dispose();
      this._pagination = null;
    }
    [this._enterTimer, this._filterEnterTimer, this._filterCloseTimer, this._detailEnterTimer, this._detailCloseTimer, this._initialSearchTimer].forEach(function (timer) {
      if (timer) clearTimeout(timer);
    });
    this._pendingSubmitToast = '';
  },

  onReachBottom: function () {
    if (this.data.filterVisible || this.data.detailVisible) return;
    // 页码、互斥与「没有更多」判断都交给公共分页工具
    this.getBrowsePagination().loadMore();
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

  /**
   * 对齐旧 UntitledTQ.Uselog → SaveUsedlog → UsedlogTable（SIMENSPriceBrowse.html:217）。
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

    return requestSimensPriceApi('/api/Document/SaveUsedlog', {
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

  handleRequestError: function (error, fallbackMessage) {
    wx.showToast({ title: (error && error.message) || fallbackMessage || TEXTS.requestFailed, icon: 'none' });
  },

  onCategoryTabTap: function (e) {
    var tab = normalizeString(e.currentTarget.dataset.key || e.currentTarget.dataset.tab) || 'Service';
    if (tab === this.data.category) return;
    // 切换分类即换结果集：旧分页实例作废，避免跨分类串用页码与列表
    if (this._pagination) {
      this._pagination.dispose();
      this._pagination = null;
    }
    this._category = tab;
    this._activeBrowseFilters = {};
    this._activeBrowseTitle = DEFAULT_RESULT_TITLE;
    this._hasQueried = false;
    this._pendingSubmitToast = '';
    this.setData({
      category: tab,
      isService: tab === 'Service',
      isMaintenance: tab === 'Maintenance',
      showServiceFilter: tab === 'Service',
      activeTabIndex: tab === 'Maintenance' ? 1 : 0,
      categoryTabs: buildCategoryTabs(tab, 0, false),
      showManyResultTip: false,
      listData: [],
      totalCount: 0,
      pageNo: 1,
      hasMore: false,
      isLoadingMore: false,
      hasListError: false,
      listLoadState: 'hidden',
      summaryText: buildSummaryText(0),
      resultTitle: DEFAULT_RESULT_TITLE,
      filterTitle: tab === 'Maintenance' ? TEXTS.filterTitleMaintenance : TEXTS.filterTitleService,
      filterBL: 0,
      filterEquipment: 0,
      filterService: 0,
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
    var category = self._category || self.data.category || 'Service';
    var values = Object.assign(buildFilterSnapshot(self._activeBrowseFilters), selection || {});
    return requestSimensPriceApi('/api/CRM/GetSimensPriceSearchOptions', {
      category: category,
      bl: isAllToken(values.bl) ? '' : values.bl,
      equipment: isAllToken(values.equipment) ? '' : values.equipment
    }).then(function (result) {
      var data = result.data || {};
      var blOptions = normalizeOptions(data.blOptions || data.BlOptions);
      var equipmentOptions = normalizeOptions(data.equipmentOptions || data.EquipmentOptions);
      var serviceOptions = normalizeOptions(data.serviceOptions || data.ServiceOptions);
      var showServiceFilter = data.showServiceFilter !== false && category === 'Service';
      self.setData({
        showServiceFilter: showServiceFilter,
        blOptions: blOptions,
        equipmentOptions: equipmentOptions,
        serviceOptions: serviceOptions,
        filterBL: findOptionIndex(blOptions, values.bl),
        filterEquipment: findOptionIndex(equipmentOptions, values.equipment),
        filterService: findOptionIndex(serviceOptions, values.service)
      });
    }).catch(function (error) {
      if (!opts.silent) self.handleRequestError(error, TEXTS.loadOptionsFailed);
      throw error;
    });
  },

  collectFilters: function () {
    return {
      bl: getSelectedOptionValue(this.data.blOptions, this.data.filterBL),
      equipment: getSelectedOptionValue(this.data.equipmentOptions, this.data.filterEquipment),
      service: getSelectedOptionValue(this.data.serviceOptions, this.data.filterService)
    };
  },

  // ─── 列表分页：接入 utils/pagination.js（见 docs/pagination-component-guidelines.md）──────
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

  /**
   * 提交一次新查询。追加只走 loadMore()，不再读取仍在编辑的抽屉条件。
   */
  fetchBrowseList: function (filters, title) {
    return this.getBrowsePagination().reload({
      category: this._category || this.data.category || 'Service',
      filters: Object.assign({}, filters || {}),
      title: title || SEARCH_RESULT_TITLE
    });
  },

  retryBrowseList: function () {
    return this.getBrowsePagination().retry();
  },

  fetchBrowsePage: function (request) {
    var query = request.query || {};
    var filters = query.filters || {};
    var category = normalizeString(query.category) || 'Service';

    return requestSimensPriceApi('/api/CRM/GetSimensPriceBrowseList', {
      category: category,
      mode: 'search',
      filters: {
        bl: filters.bl,
        equipment: filters.equipment,
        service: filters.service
      },
      pageNo: request.pageNo,
      pageSize: request.pageSize
    }).then(function (result) {
      var data = result.data || {};
      var rawPage = data.list || data.List || [];
      var responsePageNo = Number(data.pageNo || data.PageNo) || request.pageNo;
      var responsePageSize = Number(data.pageSize || data.PageSize) || request.pageSize;
      var totalCount = Number(data.totalCount || data.TotalCount);
      // 卡片兜底 id 用全局已加载数量，追加页不与首页重复（工时表存在 BL+Equipment 重复行）
      var list = decorateList(rawPage, category, request.loadedCount);
      var safeTotalCount = Math.max(
        totalCount >= 0 ? totalCount : 0,
        request.loadedCount + list.length
      );
      var hasMore = typeof data.hasMore === 'boolean'
        ? data.hasMore
        : (typeof data.HasMore === 'boolean' ? data.HasMore : responsePageNo * responsePageSize < safeTotalCount);

      return {
        list: list,
        pageNo: responsePageNo,
        pageSize: responsePageSize,
        totalCount: safeTotalCount,
        hasMore: hasMore
      };
    });
  },

  applyBrowsePagination: function (state, event) {
    var listLoadState = 'hidden';
    if (state.list.length && !state.isLoading) {
      listLoadState = state.isLoadingMore
        ? 'loading'
        : state.errorPhase === 'more'
          ? 'error'
          : !state.hasMore ? 'finished' : 'hidden';
    }

    var loadingData = {
      isLoading: state.isLoading,
      isLoadingMore: state.isLoadingMore,
      hasListError: state.errorPhase === 'reload',
      listLoadState: listLoadState
    };

    if (event.type === 'start') {
      // 新查询期间先撤掉上一轮的超量提示，避免与尚未返回的结果不符
      this.setData(event.append ? loadingData : Object.assign({}, loadingData, { showManyResultTip: false }));
      return;
    }

    if (event.type === 'discarded') {
      this._pendingSubmitToast = '';
      this.setData(loadingData);
      return;
    }

    // 提交查询的成功提示只在本次请求确实成功后发出，追加分页不重复提示
    var submitToast = !event.append ? normalizeString(this._pendingSubmitToast) : '';
    if (!event.append) {
      this._pendingSubmitToast = '';
    }

    var query = event.query || {};
    var category = normalizeString(query.category) || this._category || 'Service';
    var title = normalizeString(query.title) || SEARCH_RESULT_TITLE;

    this._activeBrowseFilters = Object.assign({}, query.filters || {});
    this._activeBrowseTitle = title;
    this._hasQueried = true;
    this._awaitingInitialSearch = false;

    this.setData(Object.assign({}, loadingData, {
      listData: state.list,
      totalCount: state.totalCount,
      pageNo: state.pageNo,
      pageSize: state.pageSize,
      hasMore: state.hasMore,
      hasLoaded: state.hasLoaded,
      resultTitle: title,
      summaryText: buildSummaryText(state.totalCount),
      categoryTabs: buildCategoryTabs(category, state.totalCount, true),
      emptyTitle: TEXTS.emptyText,
      emptyHint: TEXTS.emptyHint,
      // 旧页超过 100 条会 alert 提醒收窄条件；分页展示后改为标题卡片下的常驻提示气泡
      showManyResultTip: state.errorPhase !== 'reload' && state.totalCount > MANY_RESULT_THRESHOLD
    }));

    if (!event.append) {
      this.triggerContentEnter();
    }

    if (event.type === 'error') {
      this.handleRequestError(state.error, TEXTS.loadListFailed);
      return;
    }

    if (submitToast) {
      wx.showToast({ title: submitToast, icon: 'none' });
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
      filterTitle: (self._category || self.data.category) === 'Maintenance'
        ? TEXTS.filterTitleMaintenance
        : TEXTS.filterTitleService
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
      // 首次关闭且未查询：保持空态（对齐 Philips/旧页，避免全表拉数）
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
      filterBL: 0,
      filterEquipment: 0,
      filterService: 0
    });
    this.loadSearchOptions({}, { silent: true }).catch(function () {});
  },

  submitFilter: function () {
    var filters = this.collectFilters();

    // 旧页点查询后收起搜索视图再出列表；成功提示由分页回调发出，失败时不误报成功
    this._hasQueried = true;
    this.closeFilter();
    this._pendingSubmitToast = TEXTS.filterApplied;
    this.fetchBrowseList(filters, SEARCH_RESULT_TITLE);
  },

  onFilterBLChange: function (e) {
    var index = Number(e.detail.value) || 0;
    var snapshot = this.collectFilters();
    snapshot.bl = getSelectedOptionValue(this.data.blOptions, index);
    // 切换 BL 后联动重置 Equipment/Service（对齐旧 BLselect.change）
    snapshot.equipment = DEFAULT_ALL_OPTION;
    snapshot.service = DEFAULT_ALL_OPTION;
    this.setData({
      filterBL: index,
      filterEquipment: 0,
      filterService: 0
    });
    this.loadSearchOptions(snapshot, { silent: true }).catch(function () {});
  },

  onFilterEquipmentChange: function (e) {
    var index = Number(e.detail.value) || 0;
    var snapshot = this.collectFilters();
    snapshot.equipment = getSelectedOptionValue(this.data.equipmentOptions, index);
    // Equipment 变更时刷新 Service 选项（仅 Service 分类有效）
    snapshot.service = DEFAULT_ALL_OPTION;
    this.setData({
      filterEquipment: index,
      filterService: 0
    });
    this.loadSearchOptions(snapshot, { silent: true }).catch(function () {});
  },

  onFilterServiceChange: function (e) {
    this.setData({ filterService: Number(e.detail.value) || 0 });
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

}, {"title":"SIMENS价格","customNavigation":true}));
