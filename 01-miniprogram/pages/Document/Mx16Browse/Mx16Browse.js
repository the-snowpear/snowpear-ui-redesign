'use strict';

// MX-16 查询页：对齐 document/Mx16Browse.html
// Tab 壳参考 CANONXCBrowse；样式/分页/抽屉参考 FSMBrowse；进页自动 Error 搜索抽屉。
var auth = require('../../../utils/auth');
var createPagination = require('../../../utils/pagination').createPagination;
var avatar = require('../../../utils/avatar');
var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

var PAGE_TITLE = 'MX-16';
var DEFAULT_RESULT_TITLE = 'MX-16';
var SEARCH_RESULT_TITLE = '查询结果';
var DEFAULT_ALL_OPTION = 'All';
var FLAG_OPTIONS = [DEFAULT_ALL_OPTION, 'A', 'N', 'R', 'Y'];
var REQUEST_TIMEOUT_MS = 20000;
var ENTER_DELAY_MS = 80;
var SKELETON_ROWS = [0, 1, 2];
var DEFAULT_PAGE_SIZE = 50;
var WARN_THRESHOLD = 50;
var INITIAL_SEARCH_DELAY_MS = 420;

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
var FILTER_ENTER_DELAY_MS = 24;
var FILTER_BACKDROP_ALPHA = 0.32;
var FILTER_BACKDROP_BLUR_RPX = 10;

var CATEGORY_KEYS = ['error', 'eol', 'parts'];
var CATEGORY_LABELS = {
  error: 'Error Code',
  eol: 'FRU EOL',
  parts: 'FRU LIST'
};
var FILTER_TITLES = {
  error: 'Mx-16错误代码查询',
  eol: 'FRU EOL 查询',
  parts: 'FRU LIST 查询'
};
// 对齐旧 Uselog Page=location.pathname；小程序记真实 route
var USED_LOG_PAGE = '/pages/Document/Mx16Browse/Mx16Browse';

var TEXTS = {
  pageTitle: PAGE_TITLE,
  warnManyText: '查询结果超过50条，已分页展示，可上滑继续加载或缩小条件',
  loadingMore: '加载中...',
  loadFailed: '加载失败',
  retryHint: '请检查网络后重试',
  retryAction: '重试刷新',
  noMoreData: '没有更多了',
  emptyText: '未查询到相关记录',
  emptyHint: '请调整条件后重新查询',
  emptyNeedSearch: '请先设置条件查询',
  emptyNeedSearchHint: '关闭搜索后可点击右上角搜索图标重新筛选',
  reset: '重置',
  submit: '查询',
  countPrefix: '共 ',
  countSuffix: ' 条',
  missingApiBaseUrl: '未配置服务地址',
  missingSession: '登录状态已失效',
  invalidResponse: '服务返回格式不正确',
  htmlResponse: '服务端返回了错误页面',
  requestFailed: '请求失败',
  loadListFailed: '加载 MX-16 数据失败',
  loadOptionsFailed: '加载筛选项失败',
  filterApplied: '已应用搜索条件',
  // Error
  filterSeverity: 'Severity',
  filterCatalog: 'Catalog',
  filterErrorCode: 'ErrorCode',
  filterDefine: 'Define',
  filterCause: 'Cause',
  filterMeasure: 'Measure',
  errorCodePlaceholder: '输入 ErrorCode',
  definePlaceholder: 'Define ENG/CHN',
  causePlaceholder: 'Cause ENG/CHN',
  measurePlaceholder: 'Measure ENG/CHN',
  cardDefine: 'Define',
  cardCause: 'Cause',
  cardMeasure: 'Measure',
  // EOL
  filterAction: 'Action',
  filterNumber: 'Number',
  filterSuccessor: 'Successor',
  filterNDescription: 'Number Description',
  filterSDescription: 'Successor Description',
  filterComments: 'Comments',
  numberPlaceholder: '输入 Number',
  successorPlaceholder: '输入 Successor',
  nDescPlaceholder: 'Number 描述',
  sDescPlaceholder: 'Successor 描述',
  commentsPlaceholder: '输入 Comments',
  cardDescription: 'Description',
  cardSlissd: 'SLISSD',
  cardAction: 'action',
  cardSuccessor: 'Successor',
  cardSuccessorDesc: 'Successor\nDescription',
  cardComments: 'Comments',
  // Parts
  filterPartDescription: 'Part Description',
  filterCritical: 'Critical',
  filterSbom: 'SBOM',
  filterEspf: 'eSPF',
  filterPvmb: 'Physical View - Main Block',
  filterIcg: 'ICG & LHG Combination',
  filterBuar: 'BU Approval Required',
  filterKeywords: '关键字',
  partDescPlaceholder: '零件描述',
  keywordsPlaceholder: '多列关键字搜索',
  cardPartDesc: 'Part Description',
  cardCritical: 'Critical',
  cardSbom: 'SBOM',
  cardEspf: 'eSPF',
  cardPvmb: 'Main Block',
  cardTech: 'Technical Data',
  cardDisposition: 'Disposition of Predecessor',
  cardIcg: 'ICG & LHG',
  cardPredecessor: 'Predecessor Material',
  cardQty: 'Qty per System',
  cardBuar: 'BU Approval'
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

function normalizeOptions(values) {
  var map = Object.create(null);
  var list = [DEFAULT_ALL_OPTION];
  (Array.isArray(values) ? values : []).forEach(function (item) {
    var value = normalizeString(item);
    var key = value.toLowerCase();
    if (!value || key === 'all' || map[key]) return;
    map[key] = true;
    list.push(value);
  });
  return list;
}

function findOptionIndex(options, value) {
  var normalizedValue = normalizeString(value);
  var index = (options || []).findIndex(function (item) {
    return normalizeString(item) === normalizedValue;
  });
  return index >= 0 ? index : 0;
}

function getSelectedOptionValue(options, index) {
  var list = Array.isArray(options) && options.length ? options : [DEFAULT_ALL_OPTION];
  return normalizeString(list[index]) || DEFAULT_ALL_OPTION;
}

function buildSummaryText(totalCount) {
  return TEXTS.countPrefix + Math.max(0, Number(totalCount) || 0) + TEXTS.countSuffix;
}

function createTabState() {
  return {
    hasQueried: false,
    filters: null,
    list: [],
    totalCount: 0,
    pageNo: 1,
    hasMore: false,
    showManyWarning: false,
    resultTitle: DEFAULT_RESULT_TITLE
  };
}

function buildCategoryTabs(states) {
  return CATEGORY_KEYS.map(function (key) {
    var st = states && states[key] ? states[key] : createTabState();
    return {
      key: key,
      label: CATEGORY_LABELS[key],
      count: st.hasQueried ? String(Math.max(0, Number(st.totalCount) || 0)) : '—'
    };
  });
}

function categoryIndex(key) {
  var idx = CATEGORY_KEYS.indexOf(key);
  return idx >= 0 ? idx : 0;
}

function bilingualText(eng, chn) {
  var e = normalizeString(eng);
  var c = normalizeString(chn);
  if (e && c) return e + '（' + c + '）';
  return e || c || '';
}

function severityTone(severity) {
  var s = normalizeString(severity);
  if (s.indexOf('Info') >= 0) return 'info';
  if (s.indexOf('Warning') >= 0) return 'warning';
  return 'danger';
}

function decorateList(category, list) {
  var cat = category || 'error';
  return (Array.isArray(list) ? list : []).map(function (item, index) {
    var id = normalizeString(item.id || item.Id) || (cat + '-' + index);
    if (cat === 'error') {
      var severity = normalizeString(item.severity || item.Severity);
      var catalog = normalizeString(item.catalog || item.Catalog);
      var errorCode = normalizeString(item.errorCode || item.ErrorCode);
      var tone = severityTone(severity);
      return {
        id: id,
        kind: 'error',
        titleText: severity + ': ' + catalog + '--' + errorCode,
        accentClass: 'is-' + tone,
        defineText: bilingualText(item.defineEng || item.DefineEng, item.defineChn || item.DefineChn),
        causeText: bilingualText(item.causeEng || item.CauseEng, item.causeChn || item.CauseChn),
        measureText: bilingualText(item.measureEng || item.MeasureEng, item.measureChn || item.MeasureChn)
      };
    }
    if (cat === 'eol') {
      var number = normalizeString(item.number || item.Number);
      var slissd = normalizeString(item.slissd || item.Slissd);
      var successor = normalizeString(item.successor || item.Successor);
      var description1 = normalizeString(item.description1 || item.Description1);
      var comments = normalizeString(item.comments || item.Comments);
      return {
        id: id,
        kind: 'eol',
        titleText: number || '—',
        accentClass: '',
        description: normalizeString(item.description || item.Description),
        action: normalizeString(item.action || item.Action),
        slissd: slissd,
        successor: successor,
        description1: description1,
        comments: comments,
        showSlissd: !!slissd,
        showSuccessor: !!successor,
        showDescription1: !!description1,
        showComments: !!comments
      };
    }
    var pNumber = normalizeString(item.number || item.Number);
    var technicalData = normalizeString(item.technicalData || item.TechnicalData);
    var disposition = normalizeString(item.dispositionOfPredecessor || item.DispositionOfPredecessor);
    var icg = normalizeString(item.icgLhgCombination || item.IcgLhgCombination);
    var predecessor = normalizeString(item.predecessorMaterial || item.PredecessorMaterial);
    var qty = normalizeString(item.qtyPerSystem || item.QtyPerSystem);
    var buar = normalizeString(item.buApprovalRequired || item.BuApprovalRequired);
    return {
      id: id,
      kind: 'parts',
      titleText: pNumber || '—',
      accentClass: '',
      partDescription: normalizeString(item.partDescription || item.PartDescription),
      critical: normalizeString(item.critical || item.Critical),
      sbom: normalizeString(item.sbom || item.Sbom || item.SBOM),
      espf: normalizeString(item.espf || item.Espf || item.eSPF),
      physicalViewMainBlock: normalizeString(item.physicalViewMainBlock || item.PhysicalViewMainBlock),
      technicalData: technicalData,
      dispositionOfPredecessor: disposition,
      icgLhgCombination: icg,
      predecessorMaterial: predecessor,
      qtyPerSystem: qty,
      buApprovalRequired: buar,
      showTechnicalData: !!technicalData,
      showDisposition: !!disposition,
      showIcg: !!icg,
      showPredecessor: !!predecessor,
      showQty: !!qty,
      showBuar: !!buar
    };
  });
}

function getEmptyFilters(category) {
  if (category === 'eol') {
    return {
      action: DEFAULT_ALL_OPTION,
      number: '',
      successor: '',
      nDescription: '',
      sDescription: '',
      comments: ''
    };
  }
  if (category === 'parts') {
    return {
      number: '',
      partDescription: '',
      critical: DEFAULT_ALL_OPTION,
      sbom: DEFAULT_ALL_OPTION,
      espf: DEFAULT_ALL_OPTION,
      physicalViewMainBlock: DEFAULT_ALL_OPTION,
      icgLhgCombination: DEFAULT_ALL_OPTION,
      buApprovalRequired: DEFAULT_ALL_OPTION,
      keywords: ''
    };
  }
  return {
    severity: DEFAULT_ALL_OPTION,
    catalog: DEFAULT_ALL_OPTION,
    errorCode: '',
    define: '',
    cause: '',
    measure: ''
  };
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

function requestMx16Api(path, data) {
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
          var error = new Error(result.msg || result.message || TEXTS.requestFailed);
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

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  behaviors: [overlayBackIntercept],

  data: {
    texts: TEXTS,
    pageTitle: PAGE_TITLE,
    resultTitle: DEFAULT_RESULT_TITLE,
    summaryText: buildSummaryText(0),
    emptyTitle: TEXTS.emptyNeedSearch,
    emptyHint: TEXTS.emptyNeedSearchHint,
    activeCategory: 'error',
    activeTabIndex: 0,
    categoryTabs: buildCategoryTabs(null),
    filterTitle: FILTER_TITLES.error,
    showManyWarning: false,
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
    // Error
    filterSeverityIndex: 0,
    filterCatalogIndex: 0,
    filterErrorCode: '',
    filterDefine: '',
    filterCause: '',
    filterMeasure: '',
    severityOptions: [DEFAULT_ALL_OPTION],
    catalogOptions: [DEFAULT_ALL_OPTION],
    // EOL
    filterActionIndex: 0,
    filterNumber: '',
    filterSuccessor: '',
    filterNDescription: '',
    filterSDescription: '',
    filterComments: '',
    actionOptions: [DEFAULT_ALL_OPTION],
    // Parts
    filterPNumber: '',
    filterPartDescription: '',
    filterCriticalIndex: 0,
    filterSbomIndex: 0,
    filterEspfIndex: 0,
    filterPvmbIndex: 0,
    filterIcgIndex: 0,
    filterBuarIndex: 0,
    filterKeywords: '',
    flagOptions: FLAG_OPTIONS,
    pvmbOptions: [DEFAULT_ALL_OPTION],
    icgOptions: [DEFAULT_ALL_OPTION],
    buarOptions: [DEFAULT_ALL_OPTION]
  },

  onLoad: function () {
    this._disposed = false;
    this._paginations = {};
    this._category = 'error';
    this._tabState = {
      error: createTabState(),
      eol: createTabState(),
      parts: createTabState()
    };
    this._awaitingInitialSearch = true;
    this._initialSearchPromptActive = true;
    this._pageScrollTop = 0;
    this._pageLockScrollTop = 0;
    this.syncNavLayout();
    this.setData({
      isLoading: true,
      hasLoaded: false,
      emptyTitle: TEXTS.emptyNeedSearch,
      emptyHint: TEXTS.emptyNeedSearchHint,
      categoryTabs: buildCategoryTabs(this._tabState)
    });
    // 对齐旧页 document.ready → Uselog()；失败静默，不打断主流程
    this.saveUsedLog();
    this.loadSearchOptions({ silent: true }).catch(function () {});
  },

  /**
   * 对齐旧 UntitledTQ.Uselog → tqaj.SaveUsedlog → UsedlogTable。
   * Name/Login 由后端 session 写入；设备信息取自系统 API。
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
      var system = normalizeString(info.system);
      var platform = normalizeString(info.platform) || 'miniprogram';
      device.platform = platform;
      device.width = info.screenWidth != null ? String(info.screenWidth) : '';
      device.height = info.screenHeight != null ? String(info.screenHeight) : '';
      device.mobile = [brand, model].filter(Boolean).join(' ') || model || brand;
      device.phone = model;
      device.os = system;
      // 旧页 MobileDetect.tablet()；小程序无可靠平板判定，留空
      device.tablet = '';
    } catch (e) {
      // 设备信息失败仍尝试写日志
    }

    return requestMx16Api('/api/Document/SaveUsedlog', {
      page: USED_LOG_PAGE,
      platform: device.platform,
      width: device.width,
      height: device.height,
      mobile: device.mobile,
      phone: device.phone,
      os: device.os,
      tablet: device.tablet
    }).catch(function () {
      // 旧页 error 会 alert；小程序只读查询页静默失败，避免打扰
    });
  },

  onReady: function () {
    var self = this;
    if (this._initialSearchTimer) clearTimeout(this._initialSearchTimer);
    this._initialSearchTimer = setTimeout(function () {
      self._initialSearchTimer = null;
      if (self._initialSearchPromptActive && !self.data.filterVisible) {
        self.openFilter();
      }
    }, INITIAL_SEARCH_DELAY_MS);
  },

  onShow: function () {
    this.syncNavLayout();
  },

  onPageScroll: function (e) {
    this._pageScrollTop = Math.max(0, Number(e && e.scrollTop) || 0);
  },

  onReachBottom: function () {
    if (this.data.filterVisible) return;
    return this.getPagination(this._category || 'error').loadMore();
  },

  onUnload: function () {
    this._disposed = true;
    Object.keys(this._paginations || {}).forEach(function (key) { this._paginations[key].dispose(); }, this);
    if (this._filterEnterTimer) clearTimeout(this._filterEnterTimer);
    if (this._filterCloseTimer) clearTimeout(this._filterCloseTimer);
    if (this._enterTimer) clearTimeout(this._enterTimer);
    if (this._initialSearchTimer) clearTimeout(this._initialSearchTimer);
  },

  syncNavLayout: function () {
    this.setData(getNavLayout());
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
        route: '/pages/Document/Mx16Browse/Mx16Browse',
        query: this._authQuery, context: error.context,
        isCurrent: function () { return !this._disposed; }.bind(this), message: error.message
      });
    }
    var message = normalizeString(error && error.message) || fallback || TEXTS.requestFailed;
    wx.showToast({ title: message.slice(0, 40), icon: 'none' });
  },

  loadSearchOptions: function (options) {
    var opts = options || {};
    var self = this;
    return requestMx16Api('/api/Document/GetMx16SearchOptions', {}).then(function (result) {
      if (self._disposed) return;
      var data = result.data || {};
      self.setData({
        severityOptions: normalizeOptions(data.severities || data.Severities),
        catalogOptions: normalizeOptions(data.catalogs || data.Catalogs),
        actionOptions: normalizeOptions(data.actions || data.Actions),
        pvmbOptions: normalizeOptions(data.physicalViewMainBlocks || data.PhysicalViewMainBlocks),
        icgOptions: normalizeOptions(data.icgLhgCombinations || data.IcgLhgCombinations),
        buarOptions: normalizeOptions(data.buApprovalRequireds || data.BuApprovalRequireds)
      });
    }).catch(function (error) {
      if (!opts.silent) self.handleRequestError(error, TEXTS.loadOptionsFailed);
      throw error;
    });
  },

  applyTabToView: function (category) {
    var cat = category || 'error';
    var state = this._tabState[cat] || createTabState();
    var listData = decorateList(cat, state.list || []);
    var failed = state.errorPhase === 'reload';
    this.setData({
      activeCategory: cat, activeTabIndex: categoryIndex(cat),
      categoryTabs: buildCategoryTabs(this._tabState), listData: listData,
      totalCount: state.totalCount || 0, pageNo: state.pageNo || 1,
      pageSize: state.pageSize || DEFAULT_PAGE_SIZE, hasMore: !!state.hasMore,
      showManyWarning: !!state.showManyWarning,
      summaryText: buildSummaryText(state.totalCount || 0),
      resultTitle: state.hasQueried ? (state.resultTitle || SEARCH_RESULT_TITLE) : DEFAULT_RESULT_TITLE,
      filterTitle: FILTER_TITLES[cat] || FILTER_TITLES.error,
      hasLoaded: true, isLoading: !!state.isLoading, isLoadingMore: !!state.isLoadingMore,
      hasListError: failed,
      listLoadState: !listData.length || state.isLoading ? 'hidden' : (state.isLoadingMore ? 'loading'
        : (state.errorPhase === 'more' ? 'error' : (!state.hasMore ? 'finished' : 'hidden'))),
      emptyTitle: failed ? TEXTS.loadFailed : (state.hasQueried ? TEXTS.emptyText : TEXTS.emptyNeedSearch),
      emptyHint: failed ? TEXTS.retryHint : (state.hasQueried ? TEXTS.emptyHint : TEXTS.emptyNeedSearchHint),
      isEntered: true
    });
  },

  onCategoryTabTap: function (e) {
    var tab = normalizeString(e.currentTarget.dataset.key) || 'error';
    if (tab === this._category) return;
    this._category = tab;
    this.applyTabToView(tab);
  },

  collectFilters: function () {
    var cat = this._category || this.data.activeCategory || 'error';
    if (cat === 'eol') {
      return {
        action: getSelectedOptionValue(this.data.actionOptions, this.data.filterActionIndex),
        number: normalizeString(this.data.filterNumber),
        successor: normalizeString(this.data.filterSuccessor),
        nDescription: normalizeString(this.data.filterNDescription),
        sDescription: normalizeString(this.data.filterSDescription),
        comments: normalizeString(this.data.filterComments)
      };
    }
    if (cat === 'parts') {
      return {
        number: normalizeString(this.data.filterPNumber),
        partDescription: normalizeString(this.data.filterPartDescription),
        critical: getSelectedOptionValue(this.data.flagOptions, this.data.filterCriticalIndex),
        sbom: getSelectedOptionValue(this.data.flagOptions, this.data.filterSbomIndex),
        espf: getSelectedOptionValue(this.data.flagOptions, this.data.filterEspfIndex),
        physicalViewMainBlock: getSelectedOptionValue(this.data.pvmbOptions, this.data.filterPvmbIndex),
        icgLhgCombination: getSelectedOptionValue(this.data.icgOptions, this.data.filterIcgIndex),
        buApprovalRequired: getSelectedOptionValue(this.data.buarOptions, this.data.filterBuarIndex),
        keywords: normalizeString(this.data.filterKeywords)
      };
    }
    return {
      severity: getSelectedOptionValue(this.data.severityOptions, this.data.filterSeverityIndex),
      catalog: getSelectedOptionValue(this.data.catalogOptions, this.data.filterCatalogIndex),
      errorCode: normalizeString(this.data.filterErrorCode),
      define: normalizeString(this.data.filterDefine),
      cause: normalizeString(this.data.filterCause),
      measure: normalizeString(this.data.filterMeasure)
    };
  },

  applyFiltersToForm: function (category, filters) {
    var f = filters || getEmptyFilters(category);
    if (category === 'eol') {
      return {
        filterActionIndex: findOptionIndex(this.data.actionOptions, f.action),
        filterNumber: normalizeString(f.number),
        filterSuccessor: normalizeString(f.successor),
        filterNDescription: normalizeString(f.nDescription),
        filterSDescription: normalizeString(f.sDescription),
        filterComments: normalizeString(f.comments)
      };
    }
    if (category === 'parts') {
      return {
        filterPNumber: normalizeString(f.number),
        filterPartDescription: normalizeString(f.partDescription),
        filterCriticalIndex: findOptionIndex(this.data.flagOptions, f.critical),
        filterSbomIndex: findOptionIndex(this.data.flagOptions, f.sbom),
        filterEspfIndex: findOptionIndex(this.data.flagOptions, f.espf),
        filterPvmbIndex: findOptionIndex(this.data.pvmbOptions, f.physicalViewMainBlock),
        filterIcgIndex: findOptionIndex(this.data.icgOptions, f.icgLhgCombination),
        filterBuarIndex: findOptionIndex(this.data.buarOptions, f.buApprovalRequired),
        filterKeywords: normalizeString(f.keywords)
      };
    }
    return {
      filterSeverityIndex: findOptionIndex(this.data.severityOptions, f.severity),
      filterCatalogIndex: findOptionIndex(this.data.catalogOptions, f.catalog),
      filterErrorCode: normalizeString(f.errorCode),
      filterDefine: normalizeString(f.define),
      filterCause: normalizeString(f.cause),
      filterMeasure: normalizeString(f.measure)
    };
  },

  // 与 FSMBrowse 一致：公共工具持有查询快照，页面只处理业务字段与展示。
  getPagination: function (category) {
    var self = this;
    var cat = category || 'error';
    if (this._paginations[cat]) return this._paginations[cat];
    this._paginations[cat] = createPagination({
      pageSize: DEFAULT_PAGE_SIZE,
      fetchPage: function (request) {
        return requestMx16Api('/api/Document/GetMx16BrowseList', {
          category: cat,
          pageNo: request.pageNo,
          pageSize: request.pageSize,
          filters: request.query.filters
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
        var view = self._tabState[cat] || createTabState();
        view.filters = Object.assign({}, event.query.filters);
        view.isLoading = state.isLoading;
        view.isLoadingMore = state.isLoadingMore;
        view.errorPhase = state.errorPhase;
        view.hasQueried = true;
        if (event.type === 'success' || event.type === 'error') {
          view.list = state.list;
          view.totalCount = state.totalCount;
          view.pageNo = state.pageNo;
          view.pageSize = state.pageSize;
          view.hasMore = state.hasMore;
          view.showManyWarning = state.totalCount > WARN_THRESHOLD
            || (state.errorPhase !== 'reload' && !!event.meta.responseInfo.warnMany);
          view.resultTitle = event.meta.responseInfo.resultTitle || SEARCH_RESULT_TITLE;
        }
        self._tabState[cat] = view;
        // 隐藏标签只更新自身快照，迟到响应不能切换用户当前标签。
        if (self._category === cat) self.applyTabToView(cat);
        else self.setData({ categoryTabs: buildCategoryTabs(self._tabState) });
        if (event.type === 'error' && auth.isAuthFailure(state.error && state.error.result)) {
          self.handleRequestError(state.error);
        }
        if (event.type === 'success' && !event.append && event.meta.fromFilter && self._category === cat) {
          wx.showToast({ title: TEXTS.filterApplied, icon: 'none' });
        }
      }
    });
    return this._paginations[cat];
  },

  fetchBrowseList: function (category, filters, options) {
    var opts = options || {};
    var cat = category || 'error';
    if (opts.append) return this.getPagination(cat).loadMore();
    this._initialSearchPromptActive = false;
    this._awaitingInitialSearch = false;
    return this.getPagination(cat).reload({ category: cat, filters: Object.assign({}, filters || getEmptyFilters(cat)) },
      { fromFilter: !!opts.fromFilter, responseInfo: {} });
  },

  retryList: function () {
    return this.getPagination(this._category || 'error').retry();
  },

  goBack: function () {
    if (this.data.filterVisible) return this.closeFilter();
    wx.navigateBack();
  },

  toggleSearchPanel: function () {
    if (this.data.filterVisible) return this.closeFilter();
    this.openFilter();
  },

  openFilter: function () {
    var self = this;
    self.clearFilterTimers();
    self.resetFilterDragState();
    self.lockPageScroll();
    var cat = self._category || self.data.activeCategory || 'error';
    var state = self._tabState[cat];
    var formPatch = self.applyFiltersToForm(cat, state && state.filters ? state.filters : getEmptyFilters(cat));
    var patch = Object.assign({
      filterVisible: true,
      filterEntered: false,
      filterTitle: FILTER_TITLES[cat] || FILTER_TITLES.error,
      activeCategory: cat,
      filterPanelStyle: buildFilterPanelStyle(FILTER_HIDDEN_TRANSLATE, FILTER_PANEL_TRANSITION),
      filterBackdropStyle: buildFilterBackdropStyle(0, FILTER_BACKDROP_TRANSITION)
    }, formPatch);
    self.setData(patch);

    self._filterEnterTimer = setTimeout(function () {
      self._filterEnterTimer = null;
      if (!self.data.filterVisible) return;
      self.setData({ filterEntered: true });
      self.setFilterVisualState(FILTER_OPEN_TRANSLATE, FILTER_PANEL_TRANSITION, 1, FILTER_BACKDROP_TRANSITION);
    }, FILTER_ENTER_DELAY_MS);
  },

  closeFilter: function () {
    var self = this;
    if (!self.data.filterVisible || self._filterCloseTimer) return;
    self.clearFilterTimers();
    self.resetFilterDragState();
    self.setFilterVisualState(FILTER_HIDDEN_TRANSLATE, FILTER_PANEL_TRANSITION, 0, FILTER_BACKDROP_TRANSITION);
    self.setData({ filterEntered: false });

    self._filterCloseTimer = setTimeout(function () {
      self._filterCloseTimer = null;
      self.setData({ filterVisible: false });
      self.unlockPageScroll();
      // 关抽屉未查询：保持空态（文档页特例，对齐旧页/CANONXC）
      if (self._initialSearchPromptActive) {
        self._initialSearchPromptActive = false;
        self._awaitingInitialSearch = false;
        var cat = self._category || 'error';
        var state = self._tabState[cat] || createTabState();
        if (!state.hasQueried) {
          self.setData({
            isLoading: false,
            hasLoaded: true,
            listData: [],
            emptyTitle: TEXTS.emptyNeedSearch,
            emptyHint: TEXTS.emptyNeedSearchHint,
            summaryText: buildSummaryText(0),
            categoryTabs: buildCategoryTabs(self._tabState)
          });
          self.triggerContentEnter();
        }
      }
    }, FILTER_ANIMATION_MS);
  },

  resetFilter: function () {
    var cat = this._category || this.data.activeCategory || 'error';
    var patch = this.applyFiltersToForm(cat, getEmptyFilters(cat));
    this.setData(patch);
  },

  submitFilter: function () {
    var cat = this._category || this.data.activeCategory || 'error';
    var filters = this.collectFilters();
    this.closeFilter();
    return this.fetchBrowseList(cat, filters, { fromFilter: true });
  },

  onFilterTextInput: function (e) {
    var field = normalizeString(e.currentTarget.dataset.field);
    if (!field) return;
    var patch = {};
    patch[field] = e.detail && e.detail.value != null ? String(e.detail.value) : '';
    this.setData(patch);
  },

  clearFilterInput: function (e) {
    var field = normalizeString(e.currentTarget.dataset.field);
    if (!field) return;
    var patch = {};
    patch[field] = '';
    this.setData(patch);
  },

  onFilterSeverityChange: function (e) {
    this.setData({ filterSeverityIndex: Number(e.detail.value) || 0 });
  },
  onFilterCatalogChange: function (e) {
    this.setData({ filterCatalogIndex: Number(e.detail.value) || 0 });
  },
  onFilterActionChange: function (e) {
    this.setData({ filterActionIndex: Number(e.detail.value) || 0 });
  },
  onFilterCriticalChange: function (e) {
    this.setData({ filterCriticalIndex: Number(e.detail.value) || 0 });
  },
  onFilterSbomChange: function (e) {
    this.setData({ filterSbomIndex: Number(e.detail.value) || 0 });
  },
  onFilterEspfChange: function (e) {
    this.setData({ filterEspfIndex: Number(e.detail.value) || 0 });
  },
  onFilterPvmbChange: function (e) {
    this.setData({ filterPvmbIndex: Number(e.detail.value) || 0 });
  },
  onFilterIcgChange: function (e) {
    this.setData({ filterIcgIndex: Number(e.detail.value) || 0 });
  },
  onFilterBuarChange: function (e) {
    this.setData({ filterBuarIndex: Number(e.detail.value) || 0 });
  },

  // ---- 抽屉拖拽（对齐 FSMBrowse）----
  clearFilterTimers: function () {
    if (this._filterEnterTimer) {
      clearTimeout(this._filterEnterTimer);
      this._filterEnterTimer = null;
    }
    if (this._filterCloseTimer) {
      clearTimeout(this._filterCloseTimer);
      this._filterCloseTimer = null;
    }
  },

  resetFilterDragState: function () {
    this._filterDragging = false;
    this._filterStartX = 0;
    this._filterStartY = 0;
    this._filterOffsetY = 0;
  },

  setFilterVisualState: function (translateY, panelTransition, backdropProgress, backdropTransition) {
    this.setData({
      filterPanelStyle: buildFilterPanelStyle(translateY, panelTransition),
      filterBackdropStyle: buildFilterBackdropStyle(backdropProgress, backdropTransition)
    });
  },

  lockPageScroll: function () {
    var top = Math.max(0, Number(this._pageScrollTop) || 0);
    this._pageLockScrollTop = top;
    this.setData({
      pageLockStyle: buildFixedPageLockStyle(top),
      pageContentLockStyle: buildFixedPageLockStyle(top)
    });
  },

  unlockPageScroll: function () {
    var restoreTop = Math.max(0, Number(this._pageLockScrollTop) || 0);
    var self = this;
    this.setData({
      pageLockStyle: '',
      pageContentLockStyle: ''
    }, function () {
      wx.nextTick(function () {
        wx.pageScrollTo({ scrollTop: restoreTop, duration: 0 });
      });
    });
  },

  handleFilterTouchStart: function (e) {
    if (!this.data.filterVisible || !this.data.filterEntered) return;
    var touch = e.touches && e.touches[0];
    if (!touch) return;
    this._filterDragging = true;
    this._filterStartX = touch.clientX;
    this._filterStartY = touch.clientY;
    this._filterOffsetY = 0;
  },

  handleFilterTouchMove: function (e) {
    if (!this._filterDragging || !this.data.filterVisible) return;
    var touch = e.touches && e.touches[0];
    if (!touch) return;
    var deltaX = touch.clientX - this._filterStartX;
    var deltaY = touch.clientY - this._filterStartY;
    if (deltaY < 0) deltaY = 0;
    if (Math.abs(deltaX) > Math.abs(deltaY) * FILTER_VERTICAL_RATIO) return;
    this._filterOffsetY = deltaY;
    this.setFilterVisualState(deltaY, 'none', getFilterBackdropProgress(deltaY), 'none');
  },

  handleFilterTouchEnd: function (e) {
    if (!this._filterDragging) return;
    this._filterDragging = false;
    var touch = (e.changedTouches && e.changedTouches[0]) || null;
    var deltaX = touch ? touch.clientX - this._filterStartX : 0;
    var deltaY = this._filterOffsetY || (touch ? Math.max(0, touch.clientY - this._filterStartY) : 0);
    if (shouldCloseFilter(deltaX, deltaY)) {
      this.closeFilter();
      return;
    }
    this.setFilterVisualState(FILTER_OPEN_TRANSLATE, FILTER_REBOUND_TRANSITION, 1, FILTER_BACKDROP_REBOUND_TRANSITION);
    this._filterOffsetY = 0;
  },

  handleFilterTouchCancel: function () {
    if (!this._filterDragging) return;
    this._filterDragging = false;
    this._filterOffsetY = 0;
    this.setFilterVisualState(FILTER_OPEN_TRANSLATE, FILTER_REBOUND_TRANSITION, 1, FILTER_BACKDROP_REBOUND_TRANSITION);
  },

  noopTap: function () {},

  // 系统返回：先关抽屉
  getOpenOverlayClosers: function () {
    var self = this;
    var closers = [];
    if (this.data.filterVisible) {
      closers.push(function () { self.closeFilter(); });
    }
    return closers;
  }
}, {"title":"MX-16","customNavigation":true}));
