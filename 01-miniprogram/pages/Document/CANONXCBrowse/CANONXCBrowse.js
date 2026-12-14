const downloads = require('../../../utils/cache/downloads');
'use strict';

var auth = require('../../../utils/auth');
var avatar = require('../../../utils/avatar');
var createPagination = require('../../../utils/pagination').createPagination;
var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

var PAGE_TITLE = 'CANON XC';
var DEFAULT_RESULT_TITLE = '查询结果';
var SEARCH_RESULT_TITLE = '查询结果';
var REQUEST_TIMEOUT_MS = 20000;
var ENTER_DELAY_MS = 80;
var DRAWER_ANIMATION_MS = 320;
var DRAWER_REBOUND_MS = 220;
var DRAWER_CLOSE_THRESHOLD = 72;
var DRAWER_VERTICAL_RATIO = 1.2;
var DRAWER_PROGRESS_DISTANCE = DRAWER_CLOSE_THRESHOLD * 3;
var DRAWER_HIDDEN_TRANSLATE = '100%';
var DRAWER_OPEN_TRANSLATE = '0px';
var DRAWER_PANEL_TRANSITION = 'transform ' + DRAWER_ANIMATION_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var DRAWER_REBOUND_TRANSITION = 'transform ' + DRAWER_REBOUND_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var DRAWER_BACKDROP_TRANSITION = 'background ' + DRAWER_ANIMATION_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter ' + DRAWER_ANIMATION_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1), -webkit-backdrop-filter ' + DRAWER_ANIMATION_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var DRAWER_BACKDROP_REBOUND_TRANSITION = 'background ' + DRAWER_REBOUND_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter ' + DRAWER_REBOUND_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1), -webkit-backdrop-filter ' + DRAWER_REBOUND_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var FILTER_ENTER_DELAY_MS = 24;
var FILTER_CONTENT_ENTER_DELAY_MS = 220;
var FILTER_BACKDROP_MAX_ALPHA = 0.42;
var FILTER_BACKDROP_MAX_BLUR_RPX = 20;
var INITIAL_SEARCH_DELAY_MS = 420;
var SKELETON_ROWS = [0, 1, 2];
var DEFAULT_PAGE_SIZE = 50;
var WARN_THRESHOLD = 100;
var DESC_PREVIEW_LEN = 80;
var USED_LOG_PAGE = '/pages/Document/CANONXCBrowse/CANONXCBrowse';
var FLOWCHART_LEGACY_BASE_PATH = '/TQM/document/CANONXCBrowse.html';

// 第几位：UI 显示 1–10，DB CodeLocation = 9–18
var POSITION_LABELS = ['请选择', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];

var TEXTS = {
  tab42: '42KW',
  tab72: '72KW',
  filterTitle42: 'SPELLMAN 42KW 错误代码',
  filterTitle72: 'SPELLMAN 72KW ErrorCode',
  filterSubtitle42: '按位数与 ErrorCode 精确匹配',
  filterSubtitle72: '关键字优先；可按代码或掩码筛选',
  formTitle42: '42KW 条件',
  formTitle72: '72KW 条件',
  modeTabCode: '代码 C',
  modeTabMask: '掩码 R',
  cardDetail: 'Detail',
  cardType: 'Error Type',
  cardDescription: 'Description',
  cardFlowchart: 'Flowchart',
  flowchartAvailable: '可查看排障流程',
  emptyText: '未查询到相关记录',
  emptyHint: '请调整条件后重新查询',
  emptyNeedSearch: '请先设置条件查询',
  emptyNeedSearchHint: '关闭搜索后可点击右上角搜索图标重新筛选',
  filterPosition: '第几位',
  filterErrorCode: 'ErrorCode',
  filterErrorCodeC: 'ErrorCode (C)',
  filterErrorCodeR: 'ErrorCode (R 掩码)',
  filterKeyword: '关键字',
  keywordPriorityHint: '关键字不为空时，仅查询关键字！',
  errorCode42Placeholder: '例如 3f',
  errorCode72Placeholder: '例如 40404040,40404040,...',
  mask72Placeholder: '例如 FFFFFFFFFFFFF',
  keywordPlaceholder: '搜索 code / detail / description',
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
  loadListFailed: '加载错误码失败',
  retryHint: '请检查网络后重试',
  retryAction: '重试刷新',
  retrying: '正在加载...',
  warnManyText: '结果超过100条，已分页展示，可上滑继续加载',
  detailTitle: '错误码详情',
  detailDisplayCode: '显示码',
  detailCode: 'Code',
  detailDetail: 'Detail',
  detailType: 'Error Type',
  detailDescription: 'Description',
  detailNote: 'Note',
  detailLocation: 'CodeLocation',
  detailHex: 'HexCode',
  flowchartOpen: 'Troubleshooting flowchart',
  flowchartCopy: '复制流程图链接',
  flowchartEmpty: '无流程图链接',
  flowchartCopied: '链接已复制',
  flowchartOpenFail: '无法直接打开，已复制链接',
  resultNormal: '结果正常！',
  positionRequired: '请选择第几位！',
  errorCode42Invalid: 'ErrorCode输入错误！请输入“3X”。',
  forbiddenToken: '不能为‘4’、‘0’、‘40’！',
  needCondition: '请选择条件查询！',
  maskTooLong: '错误代码长度超过13个字符，只查询前13个有效字符！',
  close: '关闭'
};

// 72KW 抽屉内模式标签（对齐 NoServiceAudit 详情抽屉标签栏）
var MODE72_TABS = [
  { key: 'code', label: TEXTS.modeTabCode },
  { key: 'mask', label: TEXTS.modeTabMask }
];

function buildCategoryTabs(activeKey, count42, count72, queried42, queried72) {
  return [
    {
      key: '42KW',
      label: TEXTS.tab42,
      count: queried42 ? String(Math.max(0, Number(count42) || 0)) : '—'
    },
    {
      key: '72KW',
      label: TEXTS.tab72,
      count: queried72 ? String(Math.max(0, Number(count72) || 0)) : '—'
    }
  ];
}

function normalizeString(value) {
  return String(value == null ? '' : value).trim();
}

function compactString(value) {
  return normalizeString(value).replace(/\s+/g, '');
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

function buildSummaryText(totalCount) {
  return TEXTS.countPrefix + totalCount + TEXTS.countSuffix;
}

function isForbiddenToken(value) {
  return value === '4' || value === '0' || value === '40';
}

function previewText(text) {
  var s = String(text || '');
  if (s.length <= DESC_PREVIEW_LEN) return s;
  return s.slice(0, DESC_PREVIEW_LEN) + '…';
}

function resolveFlowchartUrl(value) {
  var raw = normalizeString(value).replace(/\\/g, '/');
  if (!raw) return '';
  if (/^https?:\/\//i.test(raw)) return raw;
  var parts = avatar.getBaseUrlParts();
  if (raw.indexOf('//') === 0) return (parts.origin.match(/^https?:/i) || ['https:'])[0] + raw;
  if (!parts.origin) return '';
  // 相对旧 HTML 所在目录解析，不能拼到后端 /WxOpen 虚拟目录；不依赖小程序全局 URL。
  var path = raw.charAt(0) === '/' ? raw : FLOWCHART_LEGACY_BASE_PATH.slice(0, FLOWCHART_LEGACY_BASE_PATH.lastIndexOf('/') + 1) + raw;
  var suffixIndex = path.search(/[?#]/);
  var suffix = suffixIndex < 0 ? '' : path.slice(suffixIndex);
  if (suffixIndex >= 0) path = path.slice(0, suffixIndex);
  var segments = [];
  path.split('/').forEach(function (part) {
    if (part === '..') segments.pop();
    else if (part && part !== '.') segments.push(part);
  });
  return parts.origin + '/' + segments.join('/') + suffix;
}

function requestCanonXcApi(path, data) {
  var sessionContext = auth.captureSessionContext();
  var apiBaseUrl = avatar.getApiBaseUrl();
  var sessionId = auth.getSessionId();
  if (!apiBaseUrl) return Promise.reject(new Error(TEXTS.missingApiBaseUrl));
  if (!sessionId) {
    var missingSession = new Error(TEXTS.missingSession);
    missingSession.result = { resultType: 'session_invalid' };
    missingSession.context = sessionContext;
    return Promise.reject(missingSession);
  }

  return new Promise(function (resolve, reject) {
    wx.request({
      url: avatar.joinApiUrl(path, apiBaseUrl),
      method: 'POST',
      timeout: REQUEST_TIMEOUT_MS,
      data: Object.assign({ sessionId: sessionId }, data || {}),
      header: { 'content-type': 'application/json' },
      success: function (res) {
        if (!auth.isCurrentSession(sessionContext)) {
          var discarded = new Error('请求上下文已失效');
          discarded.discarded = true;
          reject(discarded);
          return;
        }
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
        // result_ok_normal 也是 success
        if (result.success === false) {
          var error = new Error(result.msg || result.message || TEXTS.requestFailed);
          error.result = result;
          error.context = sessionContext;
          reject(error);
          return;
        }
        auth.touchActiveTime();
        resolve(result);
      },
      fail: function (error) {
        if (!auth.isCurrentSession(sessionContext)) {
          var discarded = new Error('请求上下文已失效');
          discarded.discarded = true;
          reject(discarded);
        } else reject(error);
      }
    });
  });
}

function decorateList(list, loadedCount) {
  return (Array.isArray(list) ? list : []).map(function (item, index) {
    var displayCode = normalizeString(item.displayCode || item.DisplayCode);
    var code = normalizeString(item.code || item.Code);
    var detail = normalizeString(item.detail || item.Detail);
    var description = String(item.description != null ? item.description : (item.Description || ''));
    var type = normalizeString(item.type || item.Type);
    var note = String(item.note != null ? item.note : (item.Note || ''));
    var flowchart = normalizeString(item.flowchart || item.Flowchart);
    var hasFlowchart = !!(item.hasFlowchart || item.HasFlowchart) || !!flowchart;
    var id = normalizeString(item.id || item.Id || item.ID) || ('canonxc-' + ((loadedCount || 0) + index));
    return {
      id: id,
      category: normalizeString(item.category || item.Category),
      codeLocation: normalizeString(item.codeLocation || item.CodeLocation),
      hexCode: normalizeString(item.hexCode || item.HexCode),
      displayCode: displayCode || '—',
      code: code,
      detail: detail,
      description: description,
      descriptionPreview: previewText(description),
      type: type,
      note: note,
      flowchart: resolveFlowchartUrl(flowchart),
      hasFlowchart: hasFlowchart
    };
  });
}

function createTabState() {
  return {
    hasQueried: false,
    filters: null,
    list: [],
    totalCount: 0,
    pageNo: 1,
    hasMore: false,
    hasLoaded: false,
    showManyWarning: false,
    resultTitle: DEFAULT_RESULT_TITLE,
    resultTitleHint: '',
    isLoading: false,
    isLoadingMore: false,
    errorPhase: ''
  };
}

function buildDrawerPanelStyle(translateY, transition) {
  var normalizedTranslate = typeof translateY === 'number'
    ? Math.max(0, translateY) + 'px'
    : (translateY || DRAWER_OPEN_TRANSLATE);
  return 'transform: translate3d(0, ' + normalizedTranslate + ', 0); transition: ' + (transition || 'none') + ';';
}

function clampDrawerProgress(progress) {
  return Math.max(0, Math.min(1, Number(progress) || 0));
}

function buildDrawerBackdropStyle(progress, transition) {
  var normalizedProgress = clampDrawerProgress(progress);
  var alpha = (FILTER_BACKDROP_MAX_ALPHA * normalizedProgress).toFixed(3);
  var blur = (FILTER_BACKDROP_MAX_BLUR_RPX * normalizedProgress).toFixed(2);
  return 'background: rgba(15, 23, 42, ' + alpha + '); backdrop-filter: blur(' + blur + 'rpx); -webkit-backdrop-filter: blur(' + blur + 'rpx); transition: ' + (transition || 'none') + ';';
}

function getDrawerBackdropProgress(offset) {
  return 1 - clampDrawerProgress((Number(offset) || 0) / DRAWER_PROGRESS_DISTANCE);
}

function shouldCloseDrawer(deltaX, deltaY) {
  return deltaY > DRAWER_CLOSE_THRESHOLD && Math.abs(deltaY) > Math.abs(deltaX) * DRAWER_VERTICAL_RATIO;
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
    category: '42KW',
    is42: true,
    activeTabIndex: 0,
    categoryTabs: buildCategoryTabs('42KW', 0, 0, false, false),
    showManyWarning: false,
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    pageLockStyle: '',
    pageContentLockStyle: '',
    isEntered: false,
    // 首屏即骨架：勿等 onLoad setData，否则 isLoading=false 时列表区空白白屏
    isLoading: true,
    hasLoaded: false,
    skeletonRows: SKELETON_ROWS,
    listData: [],
    totalCount: 0,
    pageNo: 1,
    pageSize: DEFAULT_PAGE_SIZE,
    hasMore: false,
    isLoadingMore: false,
    filterVisible: false,
    filterEntered: false,
    isFilterContentEntered: false,
    filterPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
    filterBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
    filterTitle: TEXTS.filterTitle42,
    filterSubtitle: TEXTS.filterSubtitle42,
    // 42KW 表单
    positionLabels: POSITION_LABELS,
    positionIndex: 0,
    errorCode42: '3f',
    // 72KW 表单
    mode72: 'code',
    mode72Index: 0,
    mode72Tabs: MODE72_TABS,
    errorCode72: '40404040,40404040,40404040,40404040',
    mask72: 'FFFFFFFFFFFFF',
    keyword72: '',
    detailVisible: false,
    detailEntered: false,
    detailItem: {},
    listLoadState: 'hidden',
    hasListError: false,
    authState: 'checking',
    authMessage: ''
  },

  onLoad: function (options) {
    this._disposed = false;
    this._pageVisible = true;
    this._authQuery = options || {};
    this._initialized = false;
    this._category = '42KW';
    this._tabState = {
      '42KW': createTabState(),
      '72KW': createTabState()
    };
    this._pageScrollTop = 0;
    this._pageLockScrollTop = 0;
    this._awaitingInitialSearch = true;
    this._paginations = {};
    this.syncNavLayout();
    this.setData({
      isLoading: true,
      hasLoaded: false,
      emptyTitle: TEXTS.emptyNeedSearch,
      emptyHint: TEXTS.emptyNeedSearchHint,
      categoryTabs: buildCategoryTabs('42KW', 0, 0, false, false),
      showManyWarning: false
    });
    return this.ensureReady();
  },

  onReady: function () {
    this._pageReady = true;
    this.openInitialSearchDialog();
  },

  onShow: function () {
    this._pageVisible = true;
    this.syncNavLayout();
    return this.ensureReady();
  },

  onHide: function () { this._pageVisible = false; },

  onUnload: function () {
    this._disposed = true;
    Object.keys(this._paginations || {}).forEach(function (key) {
      this._paginations[key].dispose();
    }, this);
    [this._enterTimer, this._filterEnterTimer, this._filterCloseTimer, this._filterContentEnterTimer, this._detailEnterTimer, this._detailCloseTimer, this._initialSearchTimer].forEach(function (timer) {
      if (timer) clearTimeout(timer);
    });
  },

  ensureReady: function (force) {
    var self = this;
    var foreground = auth.getForegroundVersion();
    if (self._entryTask && self._entryForeground === foreground) return self._entryTask;
    self._entryForeground = foreground;
    var attempt = self._entryAttempt = (self._entryAttempt || 0) + 1;
    var isCurrent = function () { return !self._disposed && self._pageVisible && attempt === self._entryAttempt; };
    var task = (async function () {
      var allowed = await auth.ensureAuthorizedPage({
        route: USED_LOG_PAGE,
        query: self._authQuery,
        force: !!force,
        isCurrent: isCurrent,
        onStateChange: function (state) {
          if (isCurrent() && (state.status !== 'checking' || !self._initialized)) {
            self.setData({ authState: state.status, authMessage: state.msg || '' });
          }
        }
      });
      if (!allowed || !isCurrent()) return false;
      if (self._initialized && !auth.isCurrentSession(self._sessionContext)) {
        return auth.resumeAfterLogin(auth.buildReturnUrl(USED_LOG_PAGE, self._authQuery), { isCurrent: isCurrent });
      }
      if (!self._initialized) {
        self._initialized = true;
        self._sessionContext = auth.captureSessionContext();
        self.saveUsedLog();
      }
      if (self._awaitingInitialSearch && self._pageReady) self.openInitialSearchDialog();
      return true;
    }()).finally(function () {
      if (self._entryTask === task) self._entryTask = null;
    });
    self._entryTask = task;
    return task;
  },

  retryAuth: function () { return this.ensureReady(true); },

  openInitialSearchDialog: function () {
    var self = this;
    if (!self._awaitingInitialSearch || self.data.authState !== 'authenticated') return;
    if (self._initialSearchTimer) clearTimeout(self._initialSearchTimer);
    self._initialSearchTimer = setTimeout(function () {
      self._initialSearchTimer = null;
      if (!self._disposed && self._pageVisible && self.data.authState === 'authenticated' && self._awaitingInitialSearch && !self.data.filterVisible) self.openFilter();
    }, INITIAL_SEARCH_DELAY_MS);
  },

  saveUsedLog: function () {
    var device = { platform: 'miniprogram', width: '', height: '', mobile: '', phone: '', os: '', tablet: '' };
    try {
      var info = typeof wx.getSystemInfoSync === 'function' ? wx.getSystemInfoSync() : {};
      device.platform = normalizeString(info.platform) || device.platform;
      device.width = info.screenWidth == null ? '' : String(info.screenWidth);
      device.height = info.screenHeight == null ? '' : String(info.screenHeight);
      device.mobile = [normalizeString(info.brand), normalizeString(info.model)].filter(Boolean).join(' ');
      device.phone = normalizeString(info.model);
      device.os = normalizeString(info.system);
    } catch (e) { /* 设备信息失败不影响只读页面 */ }
    requestCanonXcApi('/api/Document/SaveUsedlog', Object.assign({ page: USED_LOG_PAGE }, device)).catch(function (error) {
      if (!this._disposed && auth.isAuthFailure(error.result)) this.handleRequestError(error);
    }.bind(this));
  },

  clearFilterTimers: function () {
    [this._filterEnterTimer, this._filterCloseTimer, this._filterContentEnterTimer].forEach(function (timer) {
      if (timer) clearTimeout(timer);
    });
    this._filterEnterTimer = null;
    this._filterCloseTimer = null;
    this._filterContentEnterTimer = null;
  },

  resetFilterDragState: function () {
    this._filterTouchStartX = 0;
    this._filterTouchStartY = 0;
    this._filterDragOffset = 0;
    this._filterDragging = false;
  },

  setFilterVisualState: function (translateY, panelTransition, backdropProgress, backdropTransition) {
    this.setData({
      filterPanelStyle: buildDrawerPanelStyle(translateY, panelTransition),
      filterBackdropStyle: buildDrawerBackdropStyle(backdropProgress, backdropTransition)
    });
  },

  scheduleFilterContentEnter: function () {
    var self = this;
    if (self._filterContentEnterTimer) clearTimeout(self._filterContentEnterTimer);
    self.setData({ isFilterContentEntered: false });
    self._filterContentEnterTimer = setTimeout(function () {
      self._filterContentEnterTimer = null;
      if (!self.data.filterVisible) return;
      self.setData({ isFilterContentEntered: true });
    }, FILTER_CONTENT_ENTER_DELAY_MS);
  },

  onReachBottom: function () {
    if (this.data.authState !== 'authenticated' || this.data.filterVisible || this.data.detailVisible) return;
    var cat = this._category || this.data.category;
    var state = this._tabState[cat];
    if (!state || !state.hasQueried) return;
    this.getCategoryPagination(cat).loadMore().catch(function () {});
  },

  onPullDownRefresh: function () {
    var cat = this._category || this.data.category;
    var state = this._tabState[cat];
    if (this.data.authState !== 'authenticated' || !state || !state.hasQueried || this.data.filterVisible || this.data.detailVisible) {
      wx.stopPullDownRefresh();
      return;
    }
    this._refreshCategory = cat;
    return this.fetchBrowseList(state.filters, { silent: true });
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

  triggerContentEnter: function (isCurrent) {
    var self = this;
    var sessionContext = auth.captureSessionContext();
    var category = self._category;
    var canApply = function () { return !self._disposed && category === self._category && auth.isCurrentSession(sessionContext) && (!isCurrent || isCurrent()); };
    if (!canApply()) return;
    if (self._enterTimer) clearTimeout(self._enterTimer);
    self.setData({ isEntered: false });
    self._enterTimer = setTimeout(function () {
      self._enterTimer = null;
      if (canApply()) self.setData({ isEntered: true });
    }, ENTER_DELAY_MS);
  },

  handleRequestError: function (error, fallbackMessage) {
    if (error && error.discarded) return;
    if (error && auth.isAuthFailure(error.result)) {
      return auth.handleUnauthorized({ route: USED_LOG_PAGE, query: this._authQuery, context: error.context, isCurrent: function () { return !this._disposed; }.bind(this), message: error.message });
    }
    wx.showToast({ title: (error && error.message) || fallbackMessage || TEXTS.requestFailed, icon: 'none' });
  },

  getTabCounts: function () {
    var s42 = this._tabState['42KW'] || createTabState();
    var s72 = this._tabState['72KW'] || createTabState();
    return {
      count42: s42.totalCount,
      count72: s72.totalCount,
      queried42: s42.hasQueried,
      queried72: s72.hasQueried
    };
  },

  getCategoryPagination: function (category) {
    var self = this;
    var cat = category || '42KW';
    if (self._paginations[cat]) return self._paginations[cat];
    self._paginations[cat] = createPagination({
      pageSize: DEFAULT_PAGE_SIZE,
      fetchPage: function (request) {
        return requestCanonXcApi('/api/Document/GetCanonXcBrowseList', {
          category: cat,
          filters: request.query || {},
          pageNo: request.pageNo,
          pageSize: request.pageSize
        }).then(function (result) {
          if (result.resultType === 'result_ok_normal') {
            return { list: [], pageNo: 1, pageSize: request.pageSize, totalCount: 0, hasMore: false };
          }
          var data = result.data || {};
          var list = decorateList(data.list || data.List || [], request.loadedCount);
          var totalCount = Number(data.totalCount != null ? data.totalCount : data.TotalCount);
          if (!Number.isFinite(totalCount)) totalCount = request.loadedCount + list.length;
          var pageNo = Number(data.pageNo || data.PageNo) || request.pageNo;
          var pageSize = Number(data.pageSize || data.PageSize) || request.pageSize;
          return {
            list: list,
            pageNo: pageNo,
            pageSize: pageSize,
            totalCount: totalCount,
            hasMore: typeof data.hasMore === 'boolean' ? data.hasMore : (typeof data.HasMore === 'boolean' ? data.HasMore : pageNo * pageSize < totalCount)
          };
        });
      },
      onChange: function (state, event) {
        var tabState = self._tabState[cat] || createTabState();
        tabState.list = state.list || [];
        tabState.totalCount = state.totalCount || 0;
        tabState.pageNo = state.pageNo || 1;
        tabState.hasMore = !!state.hasMore;
        tabState.isLoading = !!state.isLoading;
        tabState.isLoadingMore = !!state.isLoadingMore;
        tabState.errorPhase = state.errorPhase || '';
        tabState.hasLoaded = state.hasLoaded;
        tabState.hasQueried = true;
        tabState.filters = Object.assign({}, event.query);
        self._tabState[cat] = tabState;
        if (event.type === 'start') {
          if (!event.append) tabState.showManyWarning = false;
          if (cat === self._category) {
            self.setData({ isLoading: !!state.isLoading, isLoadingMore: !!state.isLoadingMore, showManyWarning: tabState.showManyWarning, listLoadState: event.append ? 'loading' : 'hidden' });
          }
          return;
        }
        if (event.type === 'success') {
          tabState.showManyWarning = !!(state.totalCount > WARN_THRESHOLD);
          tabState.resultTitle = SEARCH_RESULT_TITLE;
          tabState.resultTitleHint = !event.query.keyword && event.query.mode === 'mask' ? compactString(event.query.mask).toUpperCase() : '';
          self._awaitingInitialSearch = false;
          if (cat === self._category) {
            self.applyTabToView(cat);
            if (!event.append && !event.meta.silent) self.triggerContentEnter(event.isCurrent);
            if (!event.append && event.meta.fromFilter) {
              self.closeFilter();
              wx.showToast({ title: TEXTS.filterApplied, icon: 'none' });
            }
          } else {
            var counts = self.getTabCounts();
            self.setData({ categoryTabs: buildCategoryTabs(self._category, counts.count42, counts.count72, counts.queried42, counts.queried72) });
          }
        }
        if (event.type === 'error') {
          if (!event.append) { tabState.showManyWarning = false; tabState.resultTitleHint = ''; }
          if (cat === self._category) {
            self.applyTabToView(cat);
            if (!event.append) self.triggerContentEnter(event.isCurrent);
          }
          if (auth.isAuthFailure(state.error && state.error.result) || (!event.append && event.meta.fromFilter)) self.handleRequestError(state.error, TEXTS.loadListFailed);
        }
        if (event.type === 'discarded' && cat === self._category) self.setData({ isLoading: false, isLoadingMore: false, listLoadState: 'hidden' });
        if (self._refreshCategory === cat) {
          self._refreshCategory = '';
          wx.stopPullDownRefresh();
        }
      }
    });
    return self._paginations[cat];
  },

  applyTabToView: function (category) {
    var cat = category || '42KW';
    var state = this._tabState[cat] || createTabState();
    var counts = this.getTabCounts();
    var listData = state.list || [];
    this.setData({
      category: cat,
      is42: cat === '42KW',
      activeTabIndex: cat === '72KW' ? 1 : 0,
      categoryTabs: buildCategoryTabs(cat, counts.count42, counts.count72, counts.queried42, counts.queried72),
      listData: listData,
      totalCount: state.totalCount || 0,
      pageNo: state.pageNo || 1,
      hasMore: !!state.hasMore,
      showManyWarning: !!state.showManyWarning,
      summaryText: buildSummaryText(state.totalCount || 0),
      resultTitle: state.resultTitleHint || state.resultTitle || DEFAULT_RESULT_TITLE,
      filterTitle: cat === '72KW' ? TEXTS.filterTitle72 : TEXTS.filterTitle42,
      hasLoaded: !!state.hasLoaded || !state.isLoading,
      isLoading: !!state.isLoading,
      isLoadingMore: !!state.isLoadingMore,
      hasListError: state.errorPhase === 'reload',
      listLoadState: !listData.length || state.isLoading ? 'hidden' : (state.isLoadingMore ? 'loading' : (state.errorPhase === 'more' ? 'error' : (!state.hasMore ? 'finished' : 'hidden'))),
      emptyTitle: state.errorPhase === 'reload' ? TEXTS.loadListFailed : (state.hasQueried ? TEXTS.emptyText : TEXTS.emptyNeedSearch),
      emptyHint: state.errorPhase === 'reload' ? TEXTS.retryHint : (state.hasQueried ? TEXTS.emptyHint : TEXTS.emptyNeedSearchHint),
      isEntered: true
    });
  },

  onCategoryTabTap: function (e) {
    var tab = normalizeString(e.currentTarget.dataset.key) || '42KW';
    if (tab === this._category) return;
    this._category = tab;
    this.applyTabToView(tab);
  },

  collectFilters: function () {
    var cat = this._category || this.data.category || '42KW';
    if (cat === '42KW') {
      var posIndex = Number(this.data.positionIndex) || 0;
      return {
        positionUi: posIndex > 0 ? posIndex : 0,
        errorCode: compactString(this.data.errorCode42)
      };
    }
    return {
      mode: this.data.mode72 === 'mask' ? 'mask' : 'code',
      errorCode: compactString(this.data.errorCode72),
      mask: compactString(this.data.mask72),
      keyword: compactString(this.data.keyword72)
    };
  },

  validateClientFilters: function (filters) {
    var cat = this._category || this.data.category || '42KW';
    if (cat === '42KW') {
      var message = '';
      if (!filters.positionUi || filters.positionUi < 1 || filters.positionUi > 10) message += TEXTS.positionRequired;
      if (!filters.errorCode || filters.errorCode.length !== 2) message += TEXTS.errorCode42Invalid;
      else if (filters.errorCode.toLowerCase() === '3f') message += TEXTS.resultNormal;
      if (message === TEXTS.resultNormal) {
        return { normal: true, message: TEXTS.resultNormal };
      }
      if (message) return message;
      return null;
    }

    var keyword = filters.keyword || '';
    if (keyword) {
      if (isForbiddenToken(keyword)) return '关键字' + TEXTS.forbiddenToken;
      return null;
    }
    if (filters.mode === 'mask') {
      var mask = filters.mask || '';
      if (!mask) return TEXTS.needCondition;
      if (mask.length > 13) {
        return { warn: TEXTS.maskTooLong };
      }
      return null;
    }
    var code = filters.errorCode || '';
    if (!code) return TEXTS.needCondition;
    if (isForbiddenToken(code)) return '错误代码' + TEXTS.forbiddenToken;
    return null;
  },

  fetchBrowseList: function (filters, options) {
    var opts = options || {};
    var category = this._category || this.data.category || '42KW';
    var pagination = this.getCategoryPagination(category);
    if (opts.append) return pagination.loadMore();
    return pagination.reload(filters || {}, { silent: !!opts.silent, fromFilter: !!opts.fromFilter });
  },

  retryBrowseList: function () {
    var category = this._category || this.data.category || '42KW';
    return this.getCategoryPagination(category).retry().catch(function () {});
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
    if (self.data.authState !== 'authenticated' || self._disposed) return;
    self.clearFilterTimers();
    self.resetFilterDragState();
    self.lockPageScroll();
    var cat = self._category || self.data.category || '42KW';
    var patch = {
      filterVisible: true,
      filterEntered: false,
      isFilterContentEntered: false,
      filterTitle: cat === '72KW' ? TEXTS.filterTitle72 : TEXTS.filterTitle42,
      filterSubtitle: cat === '72KW' ? TEXTS.filterSubtitle72 : TEXTS.filterSubtitle42,
      is42: cat === '42KW',
      filterPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
      filterBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION)
    };
    // 回填上次查询条件（若有）
    var state = self._tabState[cat];
    if (state && state.filters) {
      if (cat === '42KW') {
        patch.positionIndex = state.filters.positionUi || 0;
        patch.errorCode42 = state.filters.errorCode || self.data.errorCode42;
      } else {
        patch.mode72 = state.filters.mode === 'mask' ? 'mask' : 'code';
        patch.mode72Index = patch.mode72 === 'mask' ? 1 : 0;
        patch.errorCode72 = state.filters.errorCode || self.data.errorCode72;
        patch.mask72 = state.filters.mask || self.data.mask72;
        patch.keyword72 = state.filters.keyword || '';
      }
    }
    self.setData(patch);

    self._filterEnterTimer = setTimeout(function () {
      self._filterEnterTimer = null;
      if (!self.data.filterVisible) return;
      self.setData({ filterEntered: true });
      self.setFilterVisualState(DRAWER_OPEN_TRANSLATE, DRAWER_PANEL_TRANSITION, 1, DRAWER_BACKDROP_TRANSITION);
      self.scheduleFilterContentEnter();
    }, FILTER_ENTER_DELAY_MS);
  },

  closeFilter: function () {
    var self = this;
    if (!self.data.filterVisible || self._filterCloseTimer) {
      return false;
    }

    self.clearFilterTimers();
    self.resetFilterDragState();
    self.setData({
      filterEntered: false,
      isFilterContentEntered: false
    });
    self.setFilterVisualState(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION, 0, DRAWER_BACKDROP_TRANSITION);
    self._filterCloseTimer = setTimeout(function () {
      self._filterCloseTimer = null;
      self.setData({
        filterVisible: false,
        filterPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
        filterBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION)
      });
      if (!self.data.detailVisible) self.releasePageScrollLock();
      // 首次关闭且当前 Tab 未查询：保持空态（对齐价格页，避免全表）
      var cat = self._category || self.data.category;
      var state = self._tabState[cat];
      if (!state || !state.hasQueried) {
        self.setData({
          isLoading: false,
          hasLoaded: true,
          emptyTitle: TEXTS.emptyNeedSearch,
          emptyHint: TEXTS.emptyNeedSearchHint
        });
        self.triggerContentEnter();
      }
      self._awaitingInitialSearch = false;
    }, DRAWER_ANIMATION_MS);
    return true;
  },

  handleFilterTouchStart: function (e) {
    var touch = e && e.touches && e.touches[0];
    if (!touch) return;
    this._filterTouchStartX = Number(touch.clientX) || 0;
    this._filterTouchStartY = Number(touch.clientY) || 0;
    this._filterDragOffset = 0;
    this._filterDragging = true;
    this.setFilterVisualState(0, 'none', 1, 'none');
  },

  handleFilterTouchMove: function (e) {
    if (!this._filterDragging) return;
    var touch = e && e.touches && e.touches[0];
    var startX = this._filterTouchStartX;
    var startY = this._filterTouchStartY;
    if (!touch || (!startX && !startY)) return;

    var deltaX = (Number(touch.clientX) || 0) - startX;
    var deltaY = (Number(touch.clientY) || 0) - startY;
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 12) return;

    var offset = Math.max(0, deltaY);
    this._filterDragOffset = offset;
    this.setFilterVisualState(offset, 'none', getDrawerBackdropProgress(offset), 'none');
  },

  finishFilterTouch: function (e) {
    var touch = e && e.changedTouches && e.changedTouches[0];
    var startX = this._filterTouchStartX;
    var startY = this._filterTouchStartY;
    this.resetFilterDragState();

    if (!touch || (!startX && !startY)) {
      this.setFilterVisualState(0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      return;
    }

    var deltaX = (Number(touch.clientX) || 0) - startX;
    var deltaY = (Number(touch.clientY) || 0) - startY;
    if (shouldCloseDrawer(deltaX, deltaY)) {
      if (this.closeFilter() === false) {
        this.setFilterVisualState(0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      }
      return;
    }
    this.setFilterVisualState(0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
  },

  handleFilterTouchEnd: function (e) {
    this.finishFilterTouch(e);
  },

  handleFilterTouchCancel: function (e) {
    this.finishFilterTouch(e);
  },

  resetFilter: function () {
    var cat = this._category || this.data.category || '42KW';
    if (cat === '42KW') {
      this.setData({
        positionIndex: 0,
        errorCode42: '3f'
      });
    } else {
      this.setData({
        mode72: 'code',
        mode72Index: 0,
        errorCode72: '40404040,40404040,40404040,40404040',
        mask72: 'FFFFFFFFFFFFF',
        keyword72: ''
      });
    }
  },

  submitFilter: function () {
    var self = this;
    var filters = self.collectFilters();
    var validation = self.validateClientFilters(filters);

    if (validation && validation.normal) {
      // 旧页 3f/3F 只提示正常，保留原查询结果和搜索弹层，不请求。
      wx.showToast({ title: validation.message || TEXTS.resultNormal, icon: 'none' });
      return;
    }

    if (validation && validation.warn) {
      wx.showToast({ title: validation.warn, icon: 'none' });
      // 仍继续查询（旧页截断前 13）
    } else if (typeof validation === 'string' && validation) {
      wx.showToast({ title: validation, icon: 'none' });
      return;
    }

    self.fetchBrowseList(filters, {
      fromFilter: true
    });
  },

  onPositionChange: function (e) {
    this.setData({ positionIndex: Number(e.detail.value) || 0 });
  },

  onErrorCode42Input: function (e) {
    this.setData({ errorCode42: e.detail.value || '' });
  },

  onMode72TabTap: function (e) {
    var mode = normalizeString(e.currentTarget.dataset.tab || e.currentTarget.dataset.mode) || 'code';
    var next = mode === 'mask' ? 'mask' : 'code';
    if (next === this.data.mode72) return;
    this.setData({
      mode72: next,
      mode72Index: next === 'mask' ? 1 : 0
    });
  },

  onErrorCode72Input: function (e) {
    this.setData({ errorCode72: e.detail.value || '' });
  },

  onMask72Input: function (e) {
    this.setData({ mask72: e.detail.value || '' });
  },

  onKeyword72Input: function (e) {
    this.setData({ keyword72: e.detail.value || '' });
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

  openFlowchart: function () {
    var url = resolveFlowchartUrl(this.data.detailItem && this.data.detailItem.flowchart);
    if (!url) {
      wx.showToast({ title: TEXTS.flowchartEmpty, icon: 'none' });
      return;
    }
    if (/\.(png|jpg|jpeg|gif|webp)(?:\?|$)/i.test(url)) {
      wx.previewImage({
        current: url,
        urls: [url],
        fail: function () {
          wx.setClipboardData({ data: url, success: function () { wx.showToast({ title: TEXTS.flowchartOpenFail, icon: 'none' }); } });
        }
      });
      return;
    }
    // 非图片流程图继续下载并打开文档；失败则复制已解析的完整链接。
    wx.showLoading({ title: '打开中', mask: true });
    downloads.downloadFile({
      isCurrent: () => !this._disposed,
      url: url,
      success: function (res) {
        wx.hideLoading();
        if (res.statusCode >= 200 && res.statusCode < 300 && res.tempFilePath) {
          wx.openDocument({
            filePath: res.tempFilePath,
            showMenu: true,
            fail: function () {
              wx.setClipboardData({
                data: url,
                success: function () {
                  wx.showToast({ title: TEXTS.flowchartOpenFail, icon: 'none' });
                }
              });
            }
          });
        } else {
          wx.setClipboardData({
            data: url,
            success: function () {
              wx.showToast({ title: TEXTS.flowchartOpenFail, icon: 'none' });
            }
          });
        }
      },
      fail: function () {
        wx.hideLoading();
        wx.setClipboardData({
          data: url,
          success: function () {
            wx.showToast({ title: TEXTS.flowchartOpenFail, icon: 'none' });
          }
        });
      }
    });
  },

  copyFlowchart: function () {
    var url = resolveFlowchartUrl(this.data.detailItem && this.data.detailItem.flowchart);
    if (!url) {
      wx.showToast({ title: TEXTS.flowchartEmpty, icon: 'none' });
      return;
    }
    wx.setClipboardData({
      data: url,
      success: function () {
        wx.showToast({ title: TEXTS.flowchartCopied, icon: 'none' });
      }
    });
  },

  noop: function () {},
  noopTap: function () {},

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
  }
}, {"title":"CANON XC","customNavigation":true}));
