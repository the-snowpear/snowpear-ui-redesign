const downloads = require('../../../utils/cache/downloads');
'use strict';

// FSM 文档查询页（对齐 document/FSMBrowse.html）
var auth = require('../../../utils/auth');
var avatar = require('../../../utils/avatar');
var createPagination = require('../../../utils/pagination').createPagination;
var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

var PAGE_TITLE = 'FSM';
/** 顶部列表区标题固定为 FSM（与导航一致）；旧页动态标题仅作列表语义，不再展示在顶卡 */
var SECTION_TITLE = 'FSM';
var DEFAULT_RESULT_TITLE = 'FSM最近的更新';
var SEARCH_RESULT_TITLE = 'FSM查询结果';
var FILTER_TITLE = 'FSM查询条件';
var DEFAULT_ALL_OPTION = 'All';
var REQUEST_TIMEOUT_MS = 20000;
var OPEN_FILE_TIMEOUT_MS = 45000;
var ENTER_DELAY_MS = 80;
var SKELETON_ROWS = [0, 1, 2];
var DEFAULT_PAGE_SIZE = 50;
var WARN_THRESHOLD = 100;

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
var FILTER_BACKDROP_ALPHA = 0.32;
var FILTER_BACKDROP_BLUR_RPX = 10;

var TEXTS = {
  pageTitle: PAGE_TITLE,
  sectionTitle: SECTION_TITLE,
  filterTitle: FILTER_TITLE,
  cardSubject: 'subject',
  cardModel: 'Model',
  cardCategory: 'category',
  cardParts: 'Parts Related',
  emptyText: '未查询到相关记录',
  emptyHint: '请调整条件后重新查询',
  warnManyText: '当前显示超过100条，请应用搜索条件',
  loadingMore: '加载中...',
  noMoreData: '没有更多了',
  filterFsmNo: 'FSM_No',
  filterModel: 'Model',
  filterSubject: 'subject',
  filterDateFrom: 'issue_date from',
  filterDateTo: 'issue_date to',
  filterCategory: 'category',
  filterParts: 'parts related',
  fsmNoPlaceholder: '输入 FSM_No',
  subjectPlaceholder: '输入 subject',
  partsPlaceholder: '输入 parts related',
  selectDate: '选择日期',
  reset: '重置',
  submit: '查询',
  countPrefix: '共 ',
  countSuffix: ' 条',
  missingApiBaseUrl: '未配置服务地址',
  missingSession: '登录状态已失效',
  invalidResponse: '服务返回格式不正确',
  htmlResponse: '服务端返回了错误页面',
  requestFailed: '请求失败',
  loadListFailed: '加载 FSM 文档失败',
  loadOptionsFailed: '加载筛选项失败',
  filterApplied: '已应用搜索条件',
  fileUnavailable: '文件地址暂不可用',
  downloading: '打开中',
  openFailed: '打开文件失败',
  openFailedCopy: '无法直接打开，已复制链接',
  linkCopied: '链接已复制',
  retryAction: '重试刷新',
  tooManyDefault: '查询结果超过50个，为便于浏览，请选择条件，缩小查询范围！'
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
    // 布局信息：getWindowInfo / getAppBaseInfo（微信新 API）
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

function requestFsmApi(path, data) {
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
          var err = new Error(result.msg || result.message || TEXTS.requestFailed);
          err.resultType = result.resultType || result.ResultType || '';
          err.result = result;
          reject(err);
          return;
        }
        auth.touchActiveTime();
        resolve(result);
      },
      fail: reject
    });
  });
}

function decorateFsmList(list) {
  return (Array.isArray(list) ? list : []).map(function (item, index) {
    var fsmNo = normalizeString(item.fsmNo || item.FsmNo);
    var issueDate = normalizeString(item.issueDate || item.IssueDate);
    var subject = normalizeString(item.subject || item.Subject);
    var model = normalizeString(item.model || item.Model);
    var category = normalizeString(item.category || item.Category);
    var location = normalizeString(item.location || item.Location);
    var partsnum = normalizeString(item.partsnum || item.Partsnum || item.PartsNum);
    var id = normalizeString(item.id || item.Id || item.ID) || ('fsm-' + index + '-' + fsmNo);
    // 标题：FSM_No；日期：右侧胶囊（对齐 CANONXCBrowse title + pill）
    return {
      id: id,
      fsmNo: fsmNo,
      issueDate: issueDate,
      subject: subject,
      model: model,
      category: category,
      location: location,
      partsnum: partsnum,
      titleText: fsmNo || '—'
    };
  });
}

function buildResourceUrl(resourcePath) {
  var normalizedPath = normalizeString(resourcePath);
  if (!normalizedPath) return '';
  var joinedUrl = avatar.joinApiUrl(normalizedPath, avatar.getApiBaseUrl());
  return encodeURI(joinedUrl);
}

function openDocumentFileType(url) {
  var path = normalizeString(url).split('?')[0].toLowerCase();
  if (path.indexOf('.pdf') >= 0) return 'pdf';
  if (path.indexOf('.docx') >= 0) return 'doc';
  if (path.indexOf('.doc') >= 0) return 'doc';
  if (path.indexOf('.xlsx') >= 0) return 'xls';
  if (path.indexOf('.xls') >= 0) return 'xls';
  if (path.indexOf('.pptx') >= 0) return 'ppt';
  if (path.indexOf('.ppt') >= 0) return 'ppt';
  return undefined;
}

function getInitialFilterSnapshot() {
  return {
    fsmNo: '',
    model: DEFAULT_ALL_OPTION,
    subject: '',
    dateFrom: '',
    dateTo: '',
    category: DEFAULT_ALL_OPTION,
    partsnum: ''
  };
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  behaviors: [overlayBackIntercept],

  data: {
    texts: TEXTS,
    pageTitle: PAGE_TITLE,
    summaryText: buildSummaryText(0),
    isEntered: false,
    isLoading: true,
    hasLoaded: false,
    listData: [],
    totalCount: 0,
    pageNo: 1,
    pageSize: DEFAULT_PAGE_SIZE,
    hasMore: false,
    isLoadingMore: false,
    showManyWarning: false,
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
    filterFsmNo: '',
    filterSubject: '',
    filterPartsnum: '',
    filterDateFrom: '',
    filterDateTo: '',
    filterModelIndex: 0,
    filterCategoryIndex: 0,
    modelOptions: [DEFAULT_ALL_OPTION],
    categoryOptions: [DEFAULT_ALL_OPTION],
    authState: 'checking',
    authMessage: '',
    listLoadState: 'hidden',
    hasListError: false
  },

  onLoad: function (options) {
    this._disposed = false;
    this._pageVisible = true;
    this._authQuery = options || {};
    this._initialized = false;
    this._activeBrowseMode = 'default';
    this._activeBrowseFilters = getInitialFilterSnapshot();
    this._pageScrollTop = 0;
    this._pageLockScrollTop = 0;
    this._pagination = null;
    this.syncNavLayout();
    this.setData({ isLoading: true, hasLoaded: false, authState: 'checking' });
    this.ensureReady();
  },

  onShow: function () {
    this._pageVisible = true;
    this.syncNavLayout();
    this.ensureReady();
  },

  onHide: function () {
    this._pageVisible = false;
  },

  onPageScroll: function (e) {
    this._pageScrollTop = Math.max(0, Number(e && e.scrollTop) || 0);
  },

  onReachBottom: function () {
    if (this.data.authState !== 'authenticated' || this.data.filterVisible) return;
    if (this.getPagination()) this.getPagination().loadMore().catch(function () {});
  },

  onPullDownRefresh: function () {
    if (this.data.authState !== 'authenticated' || this.data.filterVisible) {
      wx.stopPullDownRefresh();
      return;
    }
    var mode = this._activeBrowseMode === 'search' ? 'search' : 'default';
    var filters = mode === 'search' ? this._activeBrowseFilters : getInitialFilterSnapshot();
    this.loadBrowseList(mode, filters, mode === 'search' ? SEARCH_RESULT_TITLE : DEFAULT_RESULT_TITLE, { silent: true })
      .catch(function () {})
      .then(function () { wx.stopPullDownRefresh(); });
  },

  onUnload: function () {
    this._disposed = true;
    this._pageVisible = false;
    if (this._pagination) this._pagination.dispose();
    if (this._filterEnterTimer) clearTimeout(this._filterEnterTimer);
    if (this._filterCloseTimer) clearTimeout(this._filterCloseTimer);
    if (this._enterTimer) clearTimeout(this._enterTimer);
  },

  syncNavLayout: function () {
    var layout = getNavLayout();
    this.setData(layout);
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
    if (error && error.discarded) return;
    if (error && auth.isAuthFailure(error.result)) {
      return auth.handleUnauthorized({
        route: '/pages/Document/FSMBrowse/FSMBrowse',
        query: this._authQuery,
        context: error.context,
        isCurrent: function () { return !this._disposed; }.bind(this),
        message: error.message
      });
    }
    var message = normalizeString(error && error.message) || fallback || TEXTS.requestFailed;
    wx.showToast({ title: message.slice(0, 40), icon: 'none' });
  },

  ensureReady: function (force) {
    var self = this;
    var foreground = auth.getForegroundVersion();
    if (self._entryTask && self._entryForeground === foreground) return self._entryTask;
    self._entryForeground = foreground;
    var attempt = self._entryAttempt = (self._entryAttempt || 0) + 1;
    var isCurrent = function () {
      return !self._disposed && self._pageVisible && attempt === self._entryAttempt;
    };
    var task = (async function () {
      var allowed = await auth.ensureAuthorizedPage({
        route: '/pages/Document/FSMBrowse/FSMBrowse',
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
        return auth.resumeAfterLogin(auth.buildReturnUrl('/pages/Document/FSMBrowse/FSMBrowse', self._authQuery), { isCurrent: isCurrent });
      }
      if (!self._initialized) {
        self._initialized = true;
        self._sessionContext = auth.captureSessionContext();
        self.saveUsedLog();
        self.loadSearchOptions({ silent: true }).catch(function () {});
        self.loadDefaultList().catch(function () {});
      }
      return true;
    }()).finally(function () {
      if (self._entryTask === task) self._entryTask = null;
    });
    self._entryTask = task;
    return task;
  },

  retryAuth: function () {
    return this.ensureReady(true);
  },

  saveUsedLog: function () {
    var device = { platform: 'miniprogram', width: '', height: '', mobile: '', phone: '', os: '', tablet: '' };
    try {
      var info = typeof wx.getSystemInfoSync === 'function' ? wx.getSystemInfoSync() : {};
      var brand = normalizeString(info.brand);
      var model = normalizeString(info.model);
      device.platform = normalizeString(info.platform) || device.platform;
      device.width = info.screenWidth == null ? '' : String(info.screenWidth);
      device.height = info.screenHeight == null ? '' : String(info.screenHeight);
      device.mobile = [brand, model].filter(Boolean).join(' ');
      device.phone = model;
      device.os = normalizeString(info.system);
    } catch (e) { /* 设备信息失败不影响只读页面 */ }
    requestFsmApi('/api/Document/SaveUsedlog', {
      page: '/pages/Document/FSMBrowse/FSMBrowse',
      platform: device.platform,
      width: device.width,
      height: device.height,
      mobile: device.mobile,
      phone: device.phone,
      os: device.os,
      tablet: device.tablet
    }).catch(function () {});
  },

  loadSearchOptions: function (options) {
    var opts = options || {};
    var self = this;
    return requestFsmApi('/api/Document/GetFsmSearchOptions', {}).then(function (result) {
      var data = result.data || {};
      var models = normalizeOptions(data.models || data.Models);
      var categories = normalizeOptions(data.categories || data.Categories);
      self.setData({
        modelOptions: models,
        categoryOptions: categories,
        filterModelIndex: findOptionIndex(models, getSelectedOptionValue(self.data.modelOptions, self.data.filterModelIndex)),
        filterCategoryIndex: findOptionIndex(categories, getSelectedOptionValue(self.data.categoryOptions, self.data.filterCategoryIndex))
      });
    }).catch(function (error) {
      if (!opts.silent || auth.isAuthFailure(error && error.result)) {
        self.handleRequestError(error, TEXTS.loadOptionsFailed);
      }
      throw error;
    });
  },

  loadDefaultList: function () {
    return this.loadBrowseList('default', getInitialFilterSnapshot(), DEFAULT_RESULT_TITLE);
  },

  getPagination: function () {
    var self = this;
    if (self._pagination) return self._pagination;
    self._pagination = createPagination({
      pageSize: DEFAULT_PAGE_SIZE,
      fetchPage: function (request) {
        var query = request.query || {};
        var filters = query.filters || getInitialFilterSnapshot();
        return requestFsmApi('/api/Document/GetFsmBrowseList', {
          mode: query.mode || 'default',
          pageNo: request.pageNo,
          pageSize: request.pageSize,
          filters: {
            fsmNo: normalizeString(filters.fsmNo),
            model: normalizeString(filters.model) || DEFAULT_ALL_OPTION,
            subject: normalizeString(filters.subject),
            dateFrom: normalizeString(filters.dateFrom),
            dateTo: normalizeString(filters.dateTo),
            category: normalizeString(filters.category) || DEFAULT_ALL_OPTION,
            partsnum: normalizeString(filters.partsnum)
          }
        }).then(function (result) {
          var data = result.data || {};
          var list = decorateFsmList(data.list || data.List || []);
          var totalCount = Number(data.totalCount != null ? data.totalCount : data.TotalCount);
          if (!isFinite(totalCount)) totalCount = request.loadedCount + list.length;
          var pageNo = Number(data.pageNo != null ? data.pageNo : data.PageNo) || request.pageNo;
          var pageSize = Number(data.pageSize != null ? data.pageSize : data.PageSize) || request.pageSize;
          return {
            list: list,
            pageNo: pageNo,
            pageSize: pageSize,
            totalCount: totalCount,
            hasMore: typeof data.hasMore === 'boolean'
              ? data.hasMore
              : (typeof data.HasMore === 'boolean' ? data.HasMore : pageNo * pageSize < totalCount)
          };
        });
      },
      onChange: function (state, event) {
        if (event.type === 'start') {
          self.setData({
            isLoading: !!state.isLoading,
            isLoadingMore: !!state.isLoadingMore,
            listLoadState: event.append ? 'loading' : 'hidden',
            hasListError: false,
            showManyWarning: event.append ? self.data.showManyWarning : false
          });
          return;
        }
        if (event.type === 'success') {
          var query = event.query || {};
          self._activeBrowseMode = query.mode === 'search' ? 'search' : 'default';
          self._activeBrowseFilters = Object.assign({}, query.filters || getInitialFilterSnapshot());
          self.setData({
            listData: state.list || [],
            totalCount: state.totalCount || 0,
            pageNo: state.pageNo || 1,
            pageSize: state.pageSize || DEFAULT_PAGE_SIZE,
            hasMore: !!state.hasMore,
            showManyWarning: (state.totalCount || 0) > WARN_THRESHOLD,
            summaryText: buildSummaryText(state.totalCount || 0),
            isLoading: false,
            isLoadingMore: false,
            hasLoaded: true,
            hasListError: false,
            listLoadState: !(state.list || []).length ? 'hidden' : (state.isLoadingMore ? 'loading' : (!state.hasMore ? 'finished' : 'hidden'))
          });
          self.triggerContentEnter(event.isCurrent);
          return;
        }
        if (event.type === 'error') {
          self.setData({
            listData: state.list || [],
            isLoading: false,
            isLoadingMore: false,
            hasLoaded: true,
            hasListError: !event.append,
            listLoadState: event.append ? 'error' : 'hidden'
          });
          if (auth.isAuthFailure(state.error && state.error.result) || (!event.append && event.meta && event.meta.fromFilter)) {
            self.handleRequestError(state.error, TEXTS.loadListFailed);
          }
          return;
        }
        if (event.type === 'discarded') {
          self.setData({ isLoading: false, isLoadingMore: false, listLoadState: 'hidden' });
        }
      }
    });
    return self._pagination;
  },

  loadBrowseList: function (mode, filters, title, options) {
    var query = {
      mode: mode === 'search' ? 'search' : 'default',
      title: title,
      filters: Object.assign({}, filters || getInitialFilterSnapshot())
    };
    var opts = options || {};
    return this.getPagination().reload(query, { silent: !!opts.silent, fromFilter: !!opts.fromFilter });
  },

  retryList: function () {
    if (this.getPagination()) return this.getPagination().retry().catch(function () {});
  },

  collectFilters: function () {
    return {
      fsmNo: normalizeString(this.data.filterFsmNo),
      model: getSelectedOptionValue(this.data.modelOptions, this.data.filterModelIndex),
      subject: normalizeString(this.data.filterSubject),
      dateFrom: normalizeString(this.data.filterDateFrom),
      dateTo: normalizeString(this.data.filterDateTo),
      category: getSelectedOptionValue(this.data.categoryOptions, this.data.filterCategoryIndex),
      partsnum: normalizeString(this.data.filterPartsnum)
    };
  },

  applyFilterSnapshot: function (snapshot) {
    var snap = snapshot || getInitialFilterSnapshot();
    this.setData({
      filterFsmNo: normalizeString(snap.fsmNo),
      filterSubject: normalizeString(snap.subject),
      filterPartsnum: normalizeString(snap.partsnum),
      filterDateFrom: normalizeString(snap.dateFrom),
      filterDateTo: normalizeString(snap.dateTo),
      filterModelIndex: findOptionIndex(this.data.modelOptions, snap.model || DEFAULT_ALL_OPTION),
      filterCategoryIndex: findOptionIndex(this.data.categoryOptions, snap.category || DEFAULT_ALL_OPTION)
    });
  },

  goBack: function () {
    if (this.data.filterVisible) {
      this.closeFilter();
      return;
    }
    wx.navigateBack();
  },

  toggleSearchPanel: function () {
    if (this.data.filterVisible) {
      this.closeFilter();
      return;
    }
    this.openFilter();
  },

  onCardTap: function (e) {
    var index = e && e.currentTarget && e.currentTarget.dataset
      ? Number(e.currentTarget.dataset.index)
      : -1;
    var item = index >= 0 ? (this.data.listData || [])[index] : null;
    if (!item) return;
    this.openLocation(item.location);
  },

  openLocation: function (location) {
    var self = this;
    var url = buildResourceUrl(location);
    if (!url) {
      wx.showToast({ title: TEXTS.fileUnavailable, icon: 'none' });
      return;
    }

    wx.showLoading({ title: TEXTS.downloading, mask: true });
    downloads.downloadFile({
      isCurrent: () => !this._disposed,
      url: url,
      timeout: OPEN_FILE_TIMEOUT_MS,
      success: function (res) {
        wx.hideLoading();
        if (res.statusCode < 200 || res.statusCode >= 300 || !res.tempFilePath) {
          self.copyLinkFallback(url, TEXTS.openFailed + ' (' + (res.statusCode || '') + ')');
          return;
        }
        var fileType = openDocumentFileType(url);
        var openOpts = {
          filePath: res.tempFilePath,
          showMenu: true,
          fail: function () {
            self.copyLinkFallback(url, TEXTS.openFailedCopy);
          }
        };
        if (fileType) openOpts.fileType = fileType;
        wx.openDocument(openOpts);
      },
      fail: function () {
        wx.hideLoading();
        self.copyLinkFallback(url, TEXTS.openFailedCopy);
      }
    });
  },

  copyLinkFallback: function (url, toastTitle) {
    wx.setClipboardData({
      data: url,
      success: function () {
        wx.showToast({ title: toastTitle || TEXTS.linkCopied, icon: 'none' });
      },
      fail: function () {
        wx.showToast({ title: TEXTS.openFailed, icon: 'none' });
      }
    });
  },

  lockPageScroll: function () {
    this._pageLockScrollTop = Math.max(0, Number(this._pageScrollTop) || 0);
    var lockStyle = buildFixedPageLockStyle(this._pageLockScrollTop);
    if (this.data.pageLockStyle === lockStyle && this.data.pageContentLockStyle === lockStyle) {
      return;
    }
    this.setData({
      pageLockStyle: lockStyle,
      pageContentLockStyle: lockStyle
    });
  },

  restorePageScroll: function (scrollTop) {
    var targetTop = Math.max(0, Number(scrollTop != null ? scrollTop : this._pageLockScrollTop) || 0);
    wx.nextTick(function () {
      wx.pageScrollTo({
        scrollTop: targetTop,
        duration: 0
      });
    });
  },

  releasePageScrollLock: function () {
    var self = this;
    var restoreTop = Math.max(0, Number(this._pageLockScrollTop) || 0);
    this.setData({
      pageLockStyle: '',
      pageContentLockStyle: ''
    }, function () {
      self.restorePageScroll(restoreTop);
    });
  },

  resetFilterDragState: function () {
    this._filterTouchStartX = 0;
    this._filterTouchStartY = 0;
    this._filterDragOffset = 0;
    this._filterDragging = false;
  },

  setFilterVisualState: function (translateY, panelTransition, backdropProgress, backdropTransition) {
    this.setData({
      filterPanelStyle: buildFilterPanelStyle(translateY, panelTransition),
      filterBackdropStyle: buildFilterBackdropStyle(backdropProgress, backdropTransition)
    });
  },

  openFilter: function () {
    if (this._filterCloseTimer) {
      clearTimeout(this._filterCloseTimer);
      this._filterCloseTimer = null;
    }
    if (this._filterEnterTimer) {
      clearTimeout(this._filterEnterTimer);
      this._filterEnterTimer = null;
    }

    var hasActiveFilters = !!(this._activeBrowseFilters && this._activeBrowseMode === 'search');
    var activeFilters = hasActiveFilters
      ? this._activeBrowseFilters
      : getInitialFilterSnapshot();
    this.applyFilterSnapshot(activeFilters);
    this.resetFilterDragState();
    this.lockPageScroll();
    this.setData({
      filterVisible: true,
      filterEntered: false,
      filterPanelStyle: buildFilterPanelStyle(FILTER_HIDDEN_TRANSLATE, FILTER_PANEL_TRANSITION),
      filterBackdropStyle: buildFilterBackdropStyle(0, FILTER_BACKDROP_TRANSITION)
    });

    var self = this;
    this._filterEnterTimer = setTimeout(function () {
      self._filterEnterTimer = null;
      self.setData({ filterEntered: true });
      self.setFilterVisualState(FILTER_OPEN_TRANSLATE, FILTER_PANEL_TRANSITION, 1, FILTER_BACKDROP_TRANSITION);
    }, 24);
  },

  closeFilter: function () {
    if (!this.data.filterVisible && !this._filterCloseTimer) {
      return false;
    }
    if (this._filterEnterTimer) {
      clearTimeout(this._filterEnterTimer);
      this._filterEnterTimer = null;
    }
    if (this._filterCloseTimer) {
      clearTimeout(this._filterCloseTimer);
      this._filterCloseTimer = null;
    }

    var self = this;
    this.resetFilterDragState();
    this.setData({ filterEntered: false });
    this.setFilterVisualState(FILTER_HIDDEN_TRANSLATE, FILTER_PANEL_TRANSITION, 0, FILTER_BACKDROP_TRANSITION);

    this._filterCloseTimer = setTimeout(function () {
      self._filterCloseTimer = null;
      self.setData({
        filterVisible: false,
        filterPanelStyle: buildFilterPanelStyle(FILTER_HIDDEN_TRANSLATE, FILTER_PANEL_TRANSITION),
        filterBackdropStyle: buildFilterBackdropStyle(0, FILTER_BACKDROP_TRANSITION)
      }, function () {
        self.releasePageScrollLock();
      });
    }, FILTER_ANIMATION_MS);
    return true;
  },

  handleFilterTouchStart: function (e) {
    var touch = e && e.touches && e.touches[0];
    if (!touch || !this.data.filterVisible) return;
    this._filterTouchStartX = Number(touch.clientX) || 0;
    this._filterTouchStartY = Number(touch.clientY) || 0;
    this._filterDragOffset = 0;
    this._filterDragging = true;
    this.setFilterVisualState(0, 'none', 1, 'none');
  },

  handleFilterTouchMove: function (e) {
    if (!this._filterDragging) return;
    var touch = e && e.touches && e.touches[0];
    if (!touch) return;
    var deltaY = (Number(touch.clientY) || 0) - (Number(this._filterTouchStartY) || 0);
    var offset = Math.max(0, deltaY);
    this._filterDragOffset = offset;
    this.setFilterVisualState(offset, 'none', getFilterBackdropProgress(offset), 'none');
  },

  handleFilterTouchEnd: function (e) {
    if (!this._filterDragging) return;
    var touch = e && e.changedTouches && e.changedTouches[0];
    var startX = this._filterTouchStartX;
    var startY = this._filterTouchStartY;
    var offset = this._filterDragOffset || 0;
    this.resetFilterDragState();

    if (!touch || (!startX && !startY)) {
      this.setFilterVisualState(0, FILTER_REBOUND_TRANSITION, 1, FILTER_BACKDROP_REBOUND_TRANSITION);
      return;
    }

    var deltaX = (Number(touch.clientX) || 0) - startX;
    var deltaY = (Number(touch.clientY) || 0) - startY;
    if (shouldCloseFilter(deltaX, deltaY)) {
      if (this.closeFilter() === false) {
        this.setFilterVisualState(0, FILTER_REBOUND_TRANSITION, 1, FILTER_BACKDROP_REBOUND_TRANSITION);
      }
      return;
    }

    if (offset > 0) {
      this.setFilterVisualState(0, FILTER_REBOUND_TRANSITION, 1, FILTER_BACKDROP_REBOUND_TRANSITION);
      return;
    }

    this.setFilterVisualState(0, FILTER_PANEL_TRANSITION, 1, FILTER_BACKDROP_TRANSITION);
  },

  handleFilterTouchCancel: function (e) {
    this.handleFilterTouchEnd(e);
  },

  onFilterFsmNoInput: function (e) {
    this.setData({ filterFsmNo: e.detail.value || '' });
  },
  onFilterSubjectInput: function (e) {
    this.setData({ filterSubject: e.detail.value || '' });
  },
  onFilterPartsnumInput: function (e) {
    this.setData({ filterPartsnum: e.detail.value || '' });
  },
  onFilterModelChange: function (e) {
    this.setData({ filterModelIndex: Number(e.detail.value) || 0 });
  },
  onFilterCategoryChange: function (e) {
    this.setData({ filterCategoryIndex: Number(e.detail.value) || 0 });
  },
  onFilterDateFromChange: function (e) {
    this.setData({ filterDateFrom: e.detail.value || '' });
  },
  onFilterDateToChange: function (e) {
    this.setData({ filterDateTo: e.detail.value || '' });
  },

  clearFilterInput: function (e) {
    var field = e && e.currentTarget && e.currentTarget.dataset
      ? normalizeString(e.currentTarget.dataset.field)
      : '';
    if (!field) return;
    var nextData = {};
    nextData[field] = '';
    this.setData(nextData);
  },

  submitFilter: function () {
    var self = this;
    return this.loadBrowseList('search', this.collectFilters(), SEARCH_RESULT_TITLE, { fromFilter: true }).then(function () {
      self.closeFilter();
      wx.showToast({ title: TEXTS.filterApplied, icon: 'none' });
    }).catch(function () {
      // 失败时抽屉保持打开，便于改条件重试
    });
  },

  resetFilter: function () {
    this.applyFilterSnapshot(getInitialFilterSnapshot());
  },

  noopTap: function () {},

  getOpenOverlayClosers: function () {
    var list = [];
    var self = this;
    if (self.data.filterVisible && typeof self.closeFilter === 'function') {
      list.push(function () { self.closeFilter(); });
    }
    return list;
  }
}, {"title":"FSM","customNavigation":true}));
