'use strict';

// HOLOGIC 错误码查询页：对齐 document/HologicErrorBrowse.html
// 壳参考 Mx16Browse（自动搜索抽屉 + 分页 + warnMany）；单表单 category，去掉多 Tab 状态。
var auth = require('../../../utils/auth');
var createPagination = require('../../../utils/pagination').createPagination;
var avatar = require('../../../utils/avatar');
var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

var PAGE_TITLE = 'HOLOGIC Error';
var DEFAULT_RESULT_TITLE = 'HOLOGIC Error';
var SEARCH_RESULT_TITLE = '查询结果';
var DEFAULT_ALL_OPTION = 'All';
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

// 对齐旧 Uselog Page=location.pathname；小程序记真实 route
var USED_LOG_PAGE = '/pages/Document/HologicErrorBrowse/HologicErrorBrowse';

var TEXTS = {
  pageTitle: PAGE_TITLE,
  filterTitle: 'HOLOGIC Error 查询',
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
  loadListFailed: '加载 HOLOGIC 错误码失败',
  loadOptionsFailed: '加载筛选项失败',
  filterApplied: '已应用搜索条件',
  filterKeyword: '关键字',
  filterGroup: 'Group',
  filterString: 'String',
  filterLookup: 'Lookup',
  keywordPlaceholder: '多列关键字搜索',
  // 卡片字段标签
  cardGroup: 'Group',
  cardLookup: 'Lookup',
  cardDisplayString: 'Display String',
  cardDescription: 'Description',
  cardRecommendedAction: 'Recommended Action',
  cardCode: 'Code',
  cardAbortsExposure: 'Aborts Exposure',
  cardPreventsExposure: 'Prevents Exposure',
  cardInternalClearable: 'Internal Clearable',
  cardExternalClearable: 'External Clearable',
  cardResend: 'Resend',
  cardService: 'Service',
  cardDisplaytoUser: 'Display to User',
  cardFault: 'Fault',
  cardString: 'String',
  cardSn: 'S/N'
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

function fieldHas(value) {
  return !!normalizeString(value);
}

function decorateList(list) {
  return (Array.isArray(list) ? list : []).map(function (item, index) {
    var id = normalizeString(item.id || item.Id) || ('hologic-' + index);
    var name = normalizeString(item.name || item.Name) || (item.code || item.Code || '—');
    var group = normalizeString(item.strGroup || item.StrGroup);
    var lookup = normalizeString(item.lookup || item.Lookup);
    var code = normalizeString(item.code || item.Code);
    var displayString = normalizeString(item.displayString || item.DisplayString);
    var description = normalizeString(item.description || item.Description);
    var recommendedAction = normalizeString(item.recommendedAction || item.RecommendedAction);
    return {
      id: id,
      titleText: name,
      group: group,
      lookup: lookup,
      code: code,
      displayString: displayString,
      description: description,
      recommendedAction: recommendedAction,
      // 12 个 flag 字段（多列网格）
      abrtsExposure: normalizeString(item.abortsExposure || item.AbortsExposure),
      preventsExposure: normalizeString(item.preventsExposure || item.PreventsExposure),
      internalClearable: normalizeString(item.internalClearable || item.InternalClearable),
      externalClearable: normalizeString(item.externalClearable || item.ExternalClearable),
      resend: normalizeString(item.resend || item.Resend),
      service: normalizeString(item.service || item.Service),
      displaytoUser: normalizeString(item.displaytoUser || item.DisplaytoUser),
      fault: normalizeString(item.fault || item.Fault),
      string: normalizeString(item.string || item.String),
      sn: normalizeString(item.sn || item.Sn),
      showGroup: fieldHas(group),
      showLookup: fieldHas(lookup),
      showCode: fieldHas(code),
      showDisplayString: fieldHas(displayString),
      showDescription: fieldHas(description),
      showRecommendedAction: fieldHas(recommendedAction),
      showFlags: true
    };
  });
}

function getEmptyFilters() {
  return {
    keyword: '',
    group: DEFAULT_ALL_OPTION,
    string: DEFAULT_ALL_OPTION,
    lookup: DEFAULT_ALL_OPTION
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

function requestHologicErrorApi(path, data) {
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
    // 搜索表单
    filterKeyword: '',
    filterGroupIndex: 0,
    filterStringIndex: 0,
    filterLookupIndex: 0,
    groupOptions: [DEFAULT_ALL_OPTION],
    stringOptions: [DEFAULT_ALL_OPTION],
    lookupOptions: [DEFAULT_ALL_OPTION]
  },

  onLoad: function () {
    this._disposed = false;
    this._pagination = null;
    this._hasQueried = false;
    this._filters = null;
    this._initialSearchPromptActive = true;
    this._pageScrollTop = 0;
    this._pageLockScrollTop = 0;
    this.syncNavLayout();
    this.setData({
      isLoading: true,
      hasLoaded: false,
      emptyTitle: TEXTS.emptyNeedSearch,
      emptyHint: TEXTS.emptyNeedSearchHint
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
      device.tablet = '';
    } catch (e) {
      // 设备信息失败仍尝试写日志
    }

    return requestHologicErrorApi('/api/Document/SaveUsedlog', {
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
    return this.getPagination().loadMore();
  },

  onUnload: function () {
    this._disposed = true;
    if (this._pagination) this._pagination.dispose();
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
        route: '/pages/Document/HologicErrorBrowse/HologicErrorBrowse',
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
    return requestHologicErrorApi('/api/Document/GetHologicErrorSearchOptions', {}).then(function (result) {
      if (self._disposed) return;
      var data = result.data || {};
      self.setData({
        groupOptions: normalizeOptions(data.groups || data.Groups),
        stringOptions: normalizeOptions(data.strings || data.Strings),
        lookupOptions: normalizeOptions(data.lookups || data.Lookups)
      });
    }).catch(function (error) {
      if (!opts.silent) self.handleRequestError(error, TEXTS.loadOptionsFailed);
      throw error;
    });
  },

  collectFilters: function () {
    return {
      keyword: normalizeString(this.data.filterKeyword),
      group: getSelectedOptionValue(this.data.groupOptions, this.data.filterGroupIndex),
      string: getSelectedOptionValue(this.data.stringOptions, this.data.filterStringIndex),
      lookup: getSelectedOptionValue(this.data.lookupOptions, this.data.filterLookupIndex)
    };
  },

  applyFiltersToForm: function (filters) {
    var f = filters || getEmptyFilters();
    return {
      filterKeyword: normalizeString(f.keyword),
      filterGroupIndex: findOptionIndex(this.data.groupOptions, f.group),
      filterStringIndex: findOptionIndex(this.data.stringOptions, f.string),
      filterLookupIndex: findOptionIndex(this.data.lookupOptions, f.lookup)
    };
  },

  // 与 FSMBrowse 一致：公共工具持有查询快照，页面只处理业务字段与展示。
  getPagination: function () {
    var self = this;
    if (this._pagination) return this._pagination;
    this._pagination = createPagination({
      pageSize: DEFAULT_PAGE_SIZE,
      fetchPage: function (request) {
        return requestHologicErrorApi('/api/Document/GetHologicErrorBrowseList', {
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
        if (event.type === 'start') {
          self._hasQueried = true;
          self.setData({
            isLoading: state.isLoading, isLoadingMore: state.isLoadingMore,
            hasListError: state.errorPhase === 'reload',
            listLoadState: event.append && state.list.length ? 'loading' : 'hidden'
          });
          return;
        }
        if (event.type === 'discarded') {
          self.setData({ isLoading: false, isLoadingMore: false, listLoadState: 'hidden' });
          return;
        }
        var failed = state.errorPhase === 'reload';
        self._filters = Object.assign({}, event.query.filters);
        self.setData({
          listData: decorateList(state.list),
          totalCount: state.totalCount, pageNo: state.pageNo, pageSize: state.pageSize,
          hasMore: state.hasMore, isLoading: false, isLoadingMore: false,
          hasLoaded: true, isEntered: true, hasListError: failed,
          showManyWarning: state.totalCount > WARN_THRESHOLD || (!failed && !!event.meta.responseInfo.warnMany),
          summaryText: buildSummaryText(state.totalCount),
          resultTitle: event.meta.responseInfo.resultTitle || SEARCH_RESULT_TITLE,
          emptyTitle: failed ? TEXTS.loadFailed : TEXTS.emptyText,
          emptyHint: failed ? TEXTS.retryHint : TEXTS.emptyHint,
          listLoadState: !state.list.length ? 'hidden'
            : (state.errorPhase === 'more' ? 'error' : (!state.hasMore ? 'finished' : 'hidden'))
        });
        if (event.type === 'error' && auth.isAuthFailure(state.error && state.error.result)) {
          self.handleRequestError(state.error);
        }
        if (event.type === 'success' && !event.append && event.meta.fromFilter) {
          wx.showToast({ title: TEXTS.filterApplied, icon: 'none' });
        }
      }
    });
    return this._pagination;
  },

  fetchBrowseList: function (filters, options) {
    var opts = options || {};
    if (opts.append) return this.getPagination().loadMore();
    this._initialSearchPromptActive = false;
    return this.getPagination().reload({
      filters: Object.assign({}, filters || getEmptyFilters())
    }, { fromFilter: !!opts.fromFilter, responseInfo: {} });
  },

  retryList: function () {
    return this.getPagination().retry();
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
    var formPatch = self.applyFiltersToForm(self._filters || getEmptyFilters());
    var patch = Object.assign({
      filterVisible: true,
      filterEntered: false,
      filterTitle: TEXTS.filterTitle,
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
      // 关抽屉未查询：保持空态（文档页特例，对齐旧页/Mx16Browse/CANONXC）
      if (self._initialSearchPromptActive) {
        self._initialSearchPromptActive = false;
        if (!self._hasQueried) {
          self.setData({
            isLoading: false,
            hasLoaded: true,
            listData: [],
            emptyTitle: TEXTS.emptyNeedSearch,
            emptyHint: TEXTS.emptyNeedSearchHint,
            summaryText: buildSummaryText(0)
          });
          self.triggerContentEnter();
        }
      }
    }, FILTER_ANIMATION_MS);
  },

  resetFilter: function () {
    this.setData(this.applyFiltersToForm(getEmptyFilters()));
  },

  submitFilter: function () {
    var filters = this.collectFilters();
    this.closeFilter();
    return this.fetchBrowseList(filters, { fromFilter: true });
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

  onFilterGroupChange: function (e) {
    this.setData({ filterGroupIndex: Number(e.detail.value) || 0 });
  },
  onFilterStringChange: function (e) {
    this.setData({ filterStringIndex: Number(e.detail.value) || 0 });
  },
  onFilterLookupChange: function (e) {
    this.setData({ filterLookupIndex: Number(e.detail.value) || 0 });
  },

  // ---- 抽屉拖拽（对齐 Mx16Browse / FSMBrowse）----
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
}, {"title":"HOLOGIC Error","customNavigation":true}));
