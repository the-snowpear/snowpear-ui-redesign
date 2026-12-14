'use strict';

var auth = require('../../../utils/auth');
var avatar = require('../../../utils/avatar');
var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');
var createPagination = require('../../../utils/pagination').createPagination;

var PAGE_TITLE = '\u672c\u4eba\u672a\u5173\u95ed\u6d3e\u5de5';
var DEFAULT_RESULT_TITLE = '\u672c\u4eba\u672a\u5173\u95ed';
var SEARCH_RESULT_TITLE = '\u6d3e\u5de5\u67e5\u8be2\u7ed3\u679c';
var FILTER_TITLE = '\u7b5b\u9009\u6761\u4ef6';
var REQUEST_TIMEOUT_MS = 15000;
var BROWSE_SEARCH_TIMEOUT_MS = 45000;
var ENTER_DELAY_MS = 80;
var DEFAULT_ALL_OPTION = 'All';
var DEFAULT_PAGE_SIZE = 20;
// 旧 DispatchBrowse.html:492-495 查询到超过 100 条时 alert 提醒收窄条件
var MANY_RESULT_THRESHOLD = 100;
var DISPATCH_DETAIL_PAGE = '/pages/Home/DispatchDetail/DispatchDetail';
var BROWSE_PAGE_ROUTE = '/pages/Dispatch/DispatchBrowse/DispatchBrowse';
var USED_LOG_PAGE = BROWSE_PAGE_ROUTE;
var SKELETON_ROWS = [0, 1, 2];
var SCROLL_RESTORE_TOLERANCE = 20;
var FILTER_TRANSITION_MS = 320;
var FILTER_ENTER_DELAY_MS = 24;
var FILTER_BACKDROP_ALPHA = 0.32;
var FILTER_BACKDROP_BLUR_RPX = 10;
var FILTER_REBOUND_TRANSITION = 'transform 220ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var FILTER_PANEL_TRANSITION = 'transform 320ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var FILTER_BACKDROP_TRANSITION = 'background 320ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter 320ms cubic-bezier(0.22, 0.61, 0.36, 1), -webkit-backdrop-filter 320ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var FILTER_BACKDROP_REBOUND_TRANSITION = 'background 220ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter 220ms cubic-bezier(0.22, 0.61, 0.36, 1), -webkit-backdrop-filter 220ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var FILTER_HIDDEN_TRANSLATE = '100%';
var FILTER_OPEN_TRANSLATE = '0';
var FILTER_CLOSE_THRESHOLD = 72;
var FILTER_VERTICAL_RATIO = 1.2;
var FILTER_PROGRESS_DISTANCE = FILTER_CLOSE_THRESHOLD * 3;

var TEXTS = {
  filterTitle: FILTER_TITLE,
  cardTime: '\u65f6\u95f4',
  cardDescription: '\u63cf\u8ff0',
  emptyText: '\u6682\u65e0\u6d3e\u5de5\u8bb0\u5f55',
  emptyHint: '\u5f53\u524d\u7b5b\u9009\u6761\u4ef6\u4e0b\u6ca1\u6709\u5339\u914d\u7684\u6d3e\u5de5\u5355',
  filterArea: '\u533a\u57df',
  filterRegion: '\u7701\u4efd',
  filterBu: 'BU',
  filterProducer: '\u5382\u5bb6',
  filterRefNo: '\u6d3e\u5de5\u5355\u53f7',
  filterWorker: '\u51fa\u5dee\u4eba',
  filterCustomerName: '\u7528\u6237\u540d',
  filterModel: '\u8bbe\u5907\u578b\u53f7',
  filterCloseStatus: '\u662f\u5426\u5173\u95ed',
  filterFeeStatus: '\u8d39\u7528\u60c5\u51b5',
  filterDateFrom: '\u6d3e\u5de5\u65e5\u671f \u4ece',
  filterDateTo: '\u6d3e\u5de5\u65e5\u671f \u81f3',
  filterCloseDateFrom: '\u5173\u95ed\u65e5\u671f \u4ece',
  filterCloseDateTo: '\u5173\u95ed\u65e5\u671f \u81f3',
  keywordLabel: '\u5173\u952e\u5b57',
  keywordPlaceholder: '\u641c\u7d22\u5ba2\u6237\u3001\u8bbe\u5907\u3001\u6d3e\u5de5\u5355\u53f7',
  refNoPlaceholder: '\u8f93\u5165\u5355\u53f7',
  customerPlaceholder: '\u8f93\u5165\u7528\u6237\u540d',
  modelPlaceholder: '\u8f93\u5165\u8bbe\u5907\u578b\u53f7',
  selectDate: '\u9009\u62e9\u65e5\u671f',
  defaultQuery: '\u9ed8\u8ba4\u67e5\u8be2',
  submit: '\u67e5\u8be2',
  countPrefix: '\u5171 ',
  countSuffix: ' \u6761\u8bb0\u5f55',
  missingApiBaseUrl: '\u672a\u914d\u7f6e\u670d\u52a1\u5730\u5740\uff0c\u8bf7\u68c0\u67e5\u767b\u5f55\u73af\u5883',
  missingSession: '\u767b\u5f55\u72b6\u6001\u5df2\u5931\u6548\uff0c\u8bf7\u91cd\u65b0\u767b\u5f55',
  invalidResponse: '\u670d\u52a1\u8fd4\u56de\u683c\u5f0f\u4e0d\u6b63\u786e',
  htmlResponse: '\u670d\u52a1\u7aef\u8fd4\u56de\u4e86\u9519\u8bef\u9875\u9762',
  requestFailed: '\u8bf7\u6c42\u5931\u8d25',
  loadOptionsFailed: '\u52a0\u8f7d\u7b5b\u9009\u6761\u4ef6\u5931\u8d25',
  loadListFailed: '\u52a0\u8f7d\u6d3e\u5de5\u5217\u8868\u5931\u8d25',
  searchTimeout: '\u67e5\u8be2\u8d85\u65f6\uff0c\u8bf7\u7f29\u5c0f\u6761\u4ef6\u540e\u91cd\u8bd5',
  filterSubmitting: '\u67e5\u8be2\u4e2d...',
  loadingMore: '\u52a0\u8f7d\u4e2d...',
  noMoreData: '\u6ca1\u6709\u66f4\u591a\u4e86',
  // 旧 DispatchBrowse.html:493 alert 原文为“为便于查看”
  manyResultTip: '查询到记录数超 100 个，为便于查看，请选择合适条件查询！',
  filterApplied: '\u5df2\u5e94\u7528\u641c\u7d22\u6761\u4ef6',
  retryHint: '\u8bf7\u68c0\u67e5\u7f51\u7edc\u540e\u91cd\u8bd5',
  retryAction: '\u91cd\u8bd5\u5237\u65b0',
  dateSeparator: '\uff0c'
};

var DEFAULT_OPTION_DATA = {
  areaOptions: [DEFAULT_ALL_OPTION],
  regionOptions: [DEFAULT_ALL_OPTION],
  buOptions: [DEFAULT_ALL_OPTION],
  producerOptions: [DEFAULT_ALL_OPTION],
  workerOptions: [DEFAULT_ALL_OPTION],
  closeStatusOptions: [DEFAULT_ALL_OPTION, '\u5df2\u5173\u95ed', '\u672a\u5173\u95ed'],
  feeStatusOptions: [DEFAULT_ALL_OPTION, '\u6709\u6536\u8d39', '\u65e0\u6536\u8d39', '\u5df2\u63d0\u4ea4', '\u672a\u63d0\u4ea4']
};

function getNavLayout() {
  var fallback = {
    statusBarHeight: 20,
    gap: 6,
    sideInset: 12,
    capsuleWidth: 88,
    capsuleHeight: 32
  };

  try {
    var menuBtn = typeof wx.getMenuButtonBoundingClientRect === 'function'
      ? wx.getMenuButtonBoundingClientRect()
      : null;
    var windowInfo = typeof wx.getWindowInfo === 'function'
      ? wx.getWindowInfo()
      : {};
    var appBaseInfo = typeof wx.getAppBaseInfo === 'function'
      ? wx.getAppBaseInfo()
      : {};
    var screenWidth = Number(
      (windowInfo && windowInfo.screenWidth)
      || (windowInfo && windowInfo.windowWidth)
    ) || 375;
    var statusBarHeight = Number(
      (windowInfo && windowInfo.statusBarHeight)
      || (appBaseInfo && appBaseInfo.statusBarHeight)
    ) || fallback.statusBarHeight;
    var capsuleHeight = menuBtn && Number(menuBtn.height) > 0
      ? Number(menuBtn.height)
      : fallback.capsuleHeight;
    var capsuleWidth = menuBtn && Number(menuBtn.width) > 0
      ? Number(menuBtn.width)
      : fallback.capsuleWidth;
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
    var navBarHeight = fallback.statusBarHeight + fallback.gap * 2 + fallback.capsuleHeight;
    var navRowHeight = fallback.gap * 2 + fallback.capsuleHeight;

    return {
      topNavShellStyle: 'padding-top:' + fallback.statusBarHeight + 'px;height:' + navBarHeight + 'px;',
      topNavRowStyle: 'height:' + navRowHeight + 'px;padding:' + fallback.gap + 'px ' + fallback.sideInset + 'px;',
      topNavSideStyle: 'width:' + fallback.capsuleWidth + 'px;height:' + fallback.capsuleHeight + 'px;',
      topNavTitleWrapStyle: 'height:' + fallback.capsuleHeight + 'px;',
      topNavPlaceholderStyle: 'height:' + navBarHeight + 'px;'
    };
  }
}

function normalizeString(value) {
  return String(value == null ? '' : value).trim();
}

// 卡片字段对齐旧 DispatchBrowse.html:509-516：申请人、单号、用户、设备、时间、描述。
// 旧页按 item.PlanStatus 给卡片配色，但旧 SQL 并未查询该列，配色分支实际从未生效，
// 这里不再保留对应的状态配色/标签数据。
function decorateDispatchList(list) {
  return (Array.isArray(list) ? list : []).map(function (item, index) {
    var normalized = {
      id: normalizeString(item.id || item.Id || item.refNo1 || item.RefNo1 || ('dispatch-' + index)),
      RefNo1: normalizeString(item.refNo1 || item.RefNo1),
      RequesterBy: normalizeString(item.requesterBy || item.RequesterBy),
      CusName: normalizeString(item.cusName || item.CusName),
      Model: normalizeString(item.model || item.Model),
      DispatchDate1: normalizeString(item.dispatchDate1 || item.DispatchDate1),
      SolvedDate1: normalizeString(item.solvedDate1 || item.SolvedDate1),
      Description1: normalizeString(item.description1 || item.Description1),
      SolvedStatus: normalizeString(item.solvedStatus || item.SolvedStatus),
      DsipatchStatus: normalizeString(item.dsipatchStatus || item.DsipatchStatus),
      Area: normalizeString(item.area || item.Area),
      Region: normalizeString(item.region || item.Region),
      BU: normalizeString(item.bu || item.BU),
      Producer: normalizeString(item.producer || item.Producer),
      FeeStatus: normalizeString(item.feeStatus || item.FeeStatus)
    };

    normalized._timeText = normalized.DispatchDate1
      ? normalized.DispatchDate1 + (normalized.SolvedDate1 ? TEXTS.dateSeparator + normalized.SolvedDate1 : '')
      : normalized.SolvedDate1;

    return normalized;
  });
}

function normalizeOptions(values) {
  var map = Object.create(null);
  var list = [DEFAULT_ALL_OPTION];

  (Array.isArray(values) ? values : []).forEach(function (item) {
    var value = normalizeString(item);
    var key = value.toLowerCase();
    if (!value || key === 'all' || map[key]) {
      return;
    }
    map[key] = true;
    list.push(value);
  });

  return list;
}

// 出差人下拉：显示文本带部门（对应旧页 optgroup 分组），提交值仍是姓名。
// 两个数组必须按同一下标去重，不能各自 normalizeOptions，否则标签与取值会错位。
function normalizePairedOptions(labels, values) {
  var labelList = Array.isArray(labels) ? labels : [];
  var valueList = Array.isArray(values) ? values : [];
  var map = Object.create(null);
  var result = { labels: [DEFAULT_ALL_OPTION], values: [DEFAULT_ALL_OPTION] };
  var index;
  var label;
  var value;
  var key;

  for (index = 0; index < labelList.length; index += 1) {
    label = normalizeString(labelList[index]);
    value = normalizeString(valueList[index]) || label;
    key = label.toLowerCase();
    if (!label || !value || key === 'all' || map[key]) {
      continue;
    }
    map[key] = true;
    result.labels.push(label);
    result.values.push(value);
  }

  return result;
}

function shouldRefreshDependentOptions(selectedValue) {
  return normalizeString(selectedValue) === DEFAULT_ALL_OPTION;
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

function buildSummaryText(title, totalCount) {
  return TEXTS.countPrefix + totalCount + TEXTS.countSuffix;
}

function clampProgress(progress) {
  return Math.max(0, Math.min(1, Number(progress) || 0));
}

function buildFilterPanelStyle(translateY, transition) {
  var resolvedTranslate = typeof translateY === 'number'
    ? Math.max(0, translateY) + 'px'
    : (translateY || FILTER_OPEN_TRANSLATE);
  return 'transform: translate3d(0, ' + resolvedTranslate + ', 0); transition: ' + (transition || 'none') + ';';
}

function buildFilterBackdropStyle(progress, transition) {
  var p = clampProgress(progress);
  var alpha = (FILTER_BACKDROP_ALPHA * p).toFixed(3);
  var blur = (FILTER_BACKDROP_BLUR_RPX * p).toFixed(2);
  return 'background: rgba(15, 23, 42, ' + alpha + '); backdrop-filter: blur(' + blur + 'rpx); -webkit-backdrop-filter: blur(' + blur + 'rpx); transition: ' + (transition || 'none') + ';';
}

function getFilterBackdropProgress(offset) {
  return 1 - clampProgress((Number(offset) || 0) / FILTER_PROGRESS_DISTANCE);
}

function buildFixedPageLockStyle(scrollTop) {
  var normalizedTop = Math.max(0, Number(scrollTop) || 0);
  return 'overflow:hidden;height:100vh;position:fixed;left:0;right:0;top:-' + normalizedTop + 'px;width:100%;';
}

function shouldCloseFilter(deltaX, deltaY) {
  return deltaY > FILTER_CLOSE_THRESHOLD && Math.abs(deltaY) > Math.abs(deltaX) * FILTER_VERTICAL_RATIO;
}

function buildFilterSnapshot(source) {
  var snapshot = source || {};

  return {
    area: normalizeString(snapshot.area || snapshot.Area) || DEFAULT_ALL_OPTION,
    region: normalizeString(snapshot.region || snapshot.Region) || DEFAULT_ALL_OPTION,
    bu: normalizeString(snapshot.bu || snapshot.Bu) || DEFAULT_ALL_OPTION,
    producer: normalizeString(snapshot.producer || snapshot.Producer) || DEFAULT_ALL_OPTION,
    worker: normalizeString(snapshot.worker || snapshot.Worker) || DEFAULT_ALL_OPTION,
    closeStatus: normalizeString(snapshot.closeStatus || snapshot.CloseStatus) || DEFAULT_ALL_OPTION,
    feeStatus: normalizeString(snapshot.feeStatus || snapshot.FeeStatus) || DEFAULT_ALL_OPTION,
    keyword: normalizeString(snapshot.keyword || snapshot.Keyword),
    refNo: normalizeString(snapshot.refNo || snapshot.RefNo),
    customerName: normalizeString(snapshot.customerName || snapshot.CustomerName),
    model: normalizeString(snapshot.model || snapshot.Model),
    dateFrom: normalizeString(snapshot.dateFrom || snapshot.DateFrom),
    dateTo: normalizeString(snapshot.dateTo || snapshot.DateTo),
    closeDateFrom: normalizeString(snapshot.closeDateFrom || snapshot.CloseDateFrom),
    closeDateTo: normalizeString(snapshot.closeDateTo || snapshot.CloseDateTo)
  };
}

function requestDispatchApi(path, data, options) {
  var apiBaseUrl = avatar.getApiBaseUrl();
  var sessionId = auth.getSessionId();
  var url = avatar.joinApiUrl(path, apiBaseUrl);
  var opts = options || {};
  var timeoutMs = Number(opts.timeoutMs) > 0 ? Number(opts.timeoutMs) : REQUEST_TIMEOUT_MS;

  if (!apiBaseUrl) {
    return Promise.reject(new Error(TEXTS.missingApiBaseUrl));
  }

  if (!sessionId) {
    // 本地已无会话时也按失效处理，交给 auth 统一跳登录，避免停在空白页反复 toast。
    var sessionError = new Error(TEXTS.missingSession);
    sessionError.result = { resultType: 'session_invalid', msg: TEXTS.missingSession };
    return Promise.reject(sessionError);
  }

  return new Promise(function (resolve, reject) {
    wx.request({
      url: url,
      method: 'POST',
      timeout: timeoutMs,
      data: Object.assign({ sessionId: sessionId }, data || {}),
      header: { 'content-type': 'application/json' },
      success: function (res) {
        var result = res.data;

        if (res.statusCode < 200 || res.statusCode >= 300) {
          reject(new Error(TEXTS.requestFailed + ' (' + res.statusCode + ')'));
          return;
        }

        if (typeof result === 'string') {
          if (result.indexOf('<!DOCTYPE html') >= 0 || result.indexOf('<html') >= 0) {
            reject(new Error(TEXTS.htmlResponse));
            return;
          }

          reject(new Error(TEXTS.invalidResponse));
          return;
        }

        if (!result || typeof result !== 'object' || Array.isArray(result)) {
          reject(new Error(TEXTS.invalidResponse));
          return;
        }

        if (result.success === false) {
          // 保留原响应，页面才能按 resultType 走 auth.handleUnauthorized（旧页由 checkLogin.js 跳登录页）。
          var businessError = new Error(result.msg || TEXTS.requestFailed);
          businessError.result = result;
          reject(businessError);
          return;
        }

        auth.touchActiveTime();
        resolve(result);
      },
      fail: function (err) {
        var errMsg = err && err.errMsg ? String(err.errMsg) : '';
        if (/timeout/i.test(errMsg)) {
          reject(new Error(TEXTS.searchTimeout));
          return;
        }
        reject(err || new Error(TEXTS.requestFailed));
      }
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
    summaryText: buildSummaryText(DEFAULT_RESULT_TITLE, 0),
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
    isRefreshingList: false,
    hasListError: false,
    listLoadState: 'hidden',
    showManyResultTip: false,
    isFilterSubmitting: false,
    filterVisible: false,
    filterEntered: false,
    filterPanelStyle: buildFilterPanelStyle(FILTER_HIDDEN_TRANSLATE, FILTER_PANEL_TRANSITION),
    filterBackdropStyle: buildFilterBackdropStyle(0, FILTER_BACKDROP_TRANSITION),
    filterArea: 0,
    filterRegion: 0,
    filterBU: 0,
    filterProducer: 0,
    filterWorker: 0,
    filterCloseStatus: 0,
    filterFeeStatus: 0,
    filterKeyword: '',
    filterRefNo: '',
    filterCustomerName: '',
    filterModel: '',
    filterDateFrom: '',
    filterDateTo: '',
    filterCloseDateFrom: '',
    filterCloseDateTo: '',
    areaOptions: DEFAULT_OPTION_DATA.areaOptions.slice(),
    regionOptions: DEFAULT_OPTION_DATA.regionOptions.slice(),
    buOptions: DEFAULT_OPTION_DATA.buOptions.slice(),
    producerOptions: DEFAULT_OPTION_DATA.producerOptions.slice(),
    workerOptions: DEFAULT_OPTION_DATA.workerOptions.slice(),
    workerValues: DEFAULT_OPTION_DATA.workerOptions.slice(),
    closeStatusOptions: DEFAULT_OPTION_DATA.closeStatusOptions.slice(),
    feeStatusOptions: DEFAULT_OPTION_DATA.feeStatusOptions.slice()
  },

  onLoad: function () {
    this._disposed = false;
    this._pageScrollTop = 0;
    this._pageLockScrollTop = 0;
    this._restoreScrollTop = null;
    this._activeBrowseMode = 'default';
    this._activeBrowseFilters = {};
    this._activeBrowseTitle = DEFAULT_RESULT_TITLE;
    this._initialFilterSnapshot = null;
    this.syncNavLayout();
    this.initializePageData();
    this.saveUsedLog();
  },

  // 旧页由浏览器返回重新执行 document.ready 重查列表；小程序返回不会再走 onLoad。
  // 详情页可以关闭派工、提交费用，直接影响“本人未关闭”列表，这里返回本页时静默重查，
  // 并在数据提交后把滚动位置放回离开时的位置，避免先跳到顶部再跳回来。
  onShow: function () {
    var self = this;
    self.syncNavLayout();

    if (!self.data.hasLoaded || self.data.isLoading || self.data.isLoadingMore || self.data.isRefreshingList) {
      return;
    }

    self._restoreScrollTop = self._pageScrollTop;
    self.refreshActiveList({ silent: true });
  },

  onReachBottom: function () {
    if (this.data.filterVisible) {
      return;
    }
    // 页码、互斥与「没有更多」判断都交给公共分页工具，这里不再自行推算下一页。
    this.getBrowsePagination().loadMore();
  },

  onPageScroll: function (e) {
    if (this.data.filterVisible) {
      return;
    }

    this._pageScrollTop = Math.max(0, Number(e.scrollTop) || 0);
    // 回刷期间用户已自己滚动（或列表变短被系统回弹），就放弃拉回离开时的位置。
    if (typeof this._restoreScrollTop === 'number'
      && Math.abs(this._pageScrollTop - this._restoreScrollTop) > SCROLL_RESTORE_TOLERANCE) {
      this._restoreScrollTop = null;
    }
  },

  onUnload: function () {
    this._disposed = true;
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
    this._optionsRequestSeq = 0;
    this._restoreScrollTop = null;
    this._activeBrowseMode = 'default';
    this._activeBrowseFilters = {};
    this._activeBrowseTitle = DEFAULT_RESULT_TITLE;
    this._initialFilterSnapshot = null;
    this._filterTouchStartX = 0;
    this._filterTouchStartY = 0;
    this._filterDragOffset = 0;
    this._filterDragging = false;
  },

  syncNavLayout: function () {
    var layout = getNavLayout();
    this.setData({
      topNavShellStyle: layout.topNavShellStyle,
      topNavRowStyle: layout.topNavRowStyle,
      topNavSideStyle: layout.topNavSideStyle,
      topNavTitleWrapStyle: layout.topNavTitleWrapStyle,
      topNavPlaceholderStyle: layout.topNavPlaceholderStyle
    });
  },

  triggerContentEnter: function () {
    var self = this;
    if (self._enterTimer) {
      clearTimeout(self._enterTimer);
      self._enterTimer = null;
    }
    self.setData({ isEntered: false });
    self._enterTimer = setTimeout(function () {
      self._enterTimer = null;
      self.setData({ isEntered: true });
    }, ENTER_DELAY_MS);
  },

  initializePageData: function () {
    var self = this;
    // 筛选项失败保持静默：下拉退回 All 仍可用，列表失败已有空态和重试入口，不重复弹同一类提示。
    self.loadSearchOptions({
      area: DEFAULT_ALL_OPTION,
      region: DEFAULT_ALL_OPTION,
      bu: DEFAULT_ALL_OPTION,
      producer: DEFAULT_ALL_OPTION,
      worker: DEFAULT_ALL_OPTION,
      closeStatus: DEFAULT_ALL_OPTION,
      feeStatus: DEFAULT_ALL_OPTION
    }, { silent: true }).catch(function () {});
    self.restoreDefaultList().catch(function () {});
  },

  /**
   * 对齐旧 UntitledTQ.Uselog → tqaj.SaveUsedlog → UsedlogTable。
   * Name/Login 由后端 session 写入；设备信息取自系统 API，日志失败不影响只读查询。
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
      device.platform = normalizeString(info.platform) || 'miniprogram';
      device.width = info.screenWidth != null ? String(info.screenWidth) : '';
      device.height = info.screenHeight != null ? String(info.screenHeight) : '';
      device.mobile = [brand, model].filter(Boolean).join(' ') || model || brand;
      device.phone = model;
      device.os = system;
      // 旧页 MobileDetect.tablet()；小程序无可靠平板判定，留空。
      device.tablet = '';
    } catch (e) {
      // 设备信息读取失败仍尝试写访问日志。
    }

    return requestDispatchApi('/api/Document/SaveUsedlog', {
      page: USED_LOG_PAGE,
      platform: device.platform,
      width: device.width,
      height: device.height,
      mobile: device.mobile,
      phone: device.phone,
      os: device.os,
      tablet: device.tablet
    }).catch(function () {
      // 使用日志失败不影响主流程。
    });
  },

  handleRequestError: function (error, fallbackMessage, options) {
    var self = this;
    var opts = options || {};
    var result = error && error.result;
    var message = fallbackMessage || TEXTS.requestFailed;
    var errMsg = '';

    // 旧页 checkLogin.js 在登录态失效时直接跳登录页；这里交给公共登录态处理。
    if (auth.isAuthFailure(result)) {
      auth.handleUnauthorized({
        route: BROWSE_PAGE_ROUTE,
        message: result.msg || TEXTS.missingSession,
        context: result.context,
        isCurrent: function () { return !self._disposed; }
      });
      return;
    }

    if (opts.silent) {
      return;
    }

    if (error) {
      if (error.message) {
        errMsg = String(error.message);
      } else if (error.errMsg) {
        errMsg = String(error.errMsg);
      }
    }

    if (errMsg) {
      if (/timeout/i.test(errMsg) || errMsg.indexOf(TEXTS.searchTimeout) >= 0) {
        message = TEXTS.searchTimeout;
      } else {
        message = errMsg;
      }
    }

    wx.showToast({ title: message || TEXTS.requestFailed, icon: 'none' });
  },

  getInitialFilterSnapshot: function () {
    return buildFilterSnapshot(this._initialFilterSnapshot);
  },

  applyFilterSnapshot: function (snapshot, options) {
    var self = this;
    var nextSnapshot = buildFilterSnapshot(snapshot);

    self.setData({
      filterKeyword: nextSnapshot.keyword,
      filterRefNo: nextSnapshot.refNo,
      filterCustomerName: nextSnapshot.customerName,
      filterModel: nextSnapshot.model,
      filterDateFrom: nextSnapshot.dateFrom,
      filterDateTo: nextSnapshot.dateTo,
      filterCloseDateFrom: nextSnapshot.closeDateFrom,
      filterCloseDateTo: nextSnapshot.closeDateTo
    });

    return self.loadSearchOptions({
      area: nextSnapshot.area,
      region: nextSnapshot.region,
      bu: nextSnapshot.bu,
      producer: nextSnapshot.producer,
      worker: nextSnapshot.worker,
      closeStatus: nextSnapshot.closeStatus,
      feeStatus: nextSnapshot.feeStatus
    }, options);
  },

  collectSelectionValues: function () {
    return {
      area: getSelectedOptionValue(this.data.areaOptions, this.data.filterArea),
      region: getSelectedOptionValue(this.data.regionOptions, this.data.filterRegion),
      bu: getSelectedOptionValue(this.data.buOptions, this.data.filterBU),
      producer: getSelectedOptionValue(this.data.producerOptions, this.data.filterProducer),
      worker: getSelectedOptionValue(this.data.workerValues, this.data.filterWorker),
      closeStatus: getSelectedOptionValue(this.data.closeStatusOptions, this.data.filterCloseStatus),
      feeStatus: getSelectedOptionValue(this.data.feeStatusOptions, this.data.filterFeeStatus)
    };
  },

  loadSearchOptions: function (selection, options) {
    var self = this;
    var opts = options || {};
    var hadInitialSnapshot = !!self._initialFilterSnapshot;
    var values = Object.assign({
      area: getSelectedOptionValue(self.data.areaOptions, self.data.filterArea),
      region: getSelectedOptionValue(self.data.regionOptions, self.data.filterRegion),
      bu: getSelectedOptionValue(self.data.buOptions, self.data.filterBU),
      producer: getSelectedOptionValue(self.data.producerOptions, self.data.filterProducer),
      worker: getSelectedOptionValue(self.data.workerValues, self.data.filterWorker),
      closeStatus: getSelectedOptionValue(self.data.closeStatusOptions, self.data.filterCloseStatus),
      feeStatus: getSelectedOptionValue(self.data.feeStatusOptions, self.data.filterFeeStatus)
    }, selection || {});
    var seq = (self._optionsRequestSeq || 0) + 1;

    self._optionsRequestSeq = seq;

    return requestDispatchApi('/api/Dispatch/GetSearchOptions', {
      area: values.area,
      region: values.region,
      bu: values.bu,
      producer: values.producer
    }).then(function (result) {
      if (seq !== self._optionsRequestSeq) {
        return;
      }

      var data = result.data || {};
      var defaultFilters = buildFilterSnapshot(data.defaultFilters || data.DefaultFilters);
      var appliedValues = opts.useInitialSnapshotSelection && !hadInitialSnapshot
        ? defaultFilters
        : values;
      var nextAreaOptions = normalizeOptions(data.areaOptions || data.AreaOptions || DEFAULT_OPTION_DATA.areaOptions);
      var nextRegionOptions = shouldRefreshDependentOptions(values.region)
        ? normalizeOptions(data.regionOptions || data.RegionOptions || DEFAULT_OPTION_DATA.regionOptions)
        : (self.data.regionOptions && self.data.regionOptions.length ? self.data.regionOptions : DEFAULT_OPTION_DATA.regionOptions.slice());
      var nextBuOptions = shouldRefreshDependentOptions(values.bu)
        ? normalizeOptions(data.buOptions || data.BuOptions || DEFAULT_OPTION_DATA.buOptions)
        : (self.data.buOptions && self.data.buOptions.length ? self.data.buOptions : DEFAULT_OPTION_DATA.buOptions.slice());
      var nextProducerOptions = shouldRefreshDependentOptions(values.producer)
        ? normalizeOptions(data.producerOptions || data.ProducerOptions || DEFAULT_OPTION_DATA.producerOptions)
        : (self.data.producerOptions && self.data.producerOptions.length ? self.data.producerOptions : DEFAULT_OPTION_DATA.producerOptions.slice());
      // 出差人：显示文本带部门（旧页 optgroup），提交值是姓名，两个数组按同一下标配对去重。
      var nextWorkerPairs = normalizePairedOptions(
        data.workerOptions || data.WorkerOptions || DEFAULT_OPTION_DATA.workerOptions,
        data.workerValues || data.WorkerValues || data.workerOptions || data.WorkerOptions || DEFAULT_OPTION_DATA.workerOptions
      );
      var nextWorkerOptions = nextWorkerPairs.labels;
      var nextWorkerValues = nextWorkerPairs.values;
      var nextCloseStatusOptions = normalizeOptions(data.closeStatusOptions || data.CloseStatusOptions || DEFAULT_OPTION_DATA.closeStatusOptions);
      var nextFeeStatusOptions = normalizeOptions(data.feeStatusOptions || data.FeeStatusOptions || DEFAULT_OPTION_DATA.feeStatusOptions);

      if (!self._initialFilterSnapshot) {
        self._initialFilterSnapshot = defaultFilters;
      }

      self.setData({
        areaOptions: nextAreaOptions,
        regionOptions: nextRegionOptions,
        buOptions: nextBuOptions,
        producerOptions: nextProducerOptions,
        workerOptions: nextWorkerOptions,
        workerValues: nextWorkerValues,
        closeStatusOptions: nextCloseStatusOptions,
        feeStatusOptions: nextFeeStatusOptions,
        filterArea: findOptionIndex(nextAreaOptions, appliedValues.area),
        filterRegion: findOptionIndex(nextRegionOptions, appliedValues.region),
        filterBU: findOptionIndex(nextBuOptions, appliedValues.bu),
        filterProducer: findOptionIndex(nextProducerOptions, appliedValues.producer),
        filterWorker: findOptionIndex(nextWorkerValues, appliedValues.worker),
        filterCloseStatus: findOptionIndex(nextCloseStatusOptions, appliedValues.closeStatus),
        filterFeeStatus: findOptionIndex(nextFeeStatusOptions, appliedValues.feeStatus)
      });
    }).catch(function (error) {
      if (!opts.silent) {
        self.handleRequestError(error, TEXTS.loadOptionsFailed);
      }
      throw error;
    });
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
   * mode 对应旧页两个入口：default=进入页面的 strInit（本人未关闭）、search=搜索面板 SearchSumbit。
   */
  fetchBrowseList: function (mode, filters, title, options) {
    var opts = options || {};
    return this.getBrowsePagination().reload(
      { mode: mode, filters: Object.assign({}, filters || {}), title: title },
      { silent: !!opts.silent }
    );
  },

  restoreDefaultList: function (options) {
    return this.fetchBrowseList('default', {}, DEFAULT_RESULT_TITLE, options);
  },

  // 返回本页时按上次提交的模式与条件重查，默认模式和搜索模式都不回到第一屏之外的状态。
  refreshActiveList: function (options) {
    return this.fetchBrowseList(
      this._activeBrowseMode || 'default',
      this._activeBrowseFilters || {},
      this._activeBrowseTitle || DEFAULT_RESULT_TITLE,
      options
    );
  },

  retryBrowseList: function () {
    return this.getBrowsePagination().retry();
  },

  fetchBrowsePage: function (request) {
    var query = request.query || {};
    var mode = normalizeString(query.mode) || 'default';
    var requestTimeoutMs = mode === 'search' ? BROWSE_SEARCH_TIMEOUT_MS : REQUEST_TIMEOUT_MS;

    return requestDispatchApi('/api/Dispatch/GetBrowseList', {
      mode: mode,
      filters: query.filters || {},
      pageNo: request.pageNo,
      pageSize: request.pageSize
    }, {
      timeoutMs: requestTimeoutMs
    }).then(function (result) {
      var data = result.data || {};
      var list = decorateDispatchList(data.list || data.List || []);
      var responsePageNo = Number(data.pageNo || data.PageNo) || request.pageNo;
      var responsePageSize = Number(data.pageSize || data.PageSize) || request.pageSize;
      var rawTotalCount = Number(data.totalCount);
      var totalCount = rawTotalCount >= 0 ? rawTotalCount : request.loadedCount + list.length;
      var safeTotalCount = Math.max(totalCount, request.loadedCount + list.length);

      return {
        list: list,
        pageNo: responsePageNo,
        pageSize: responsePageSize,
        totalCount: safeTotalCount,
        hasMore: typeof data.hasMore === 'boolean'
          ? data.hasMore
          : responsePageNo * responsePageSize < safeTotalCount
      };
    });
  },

  applyBrowsePagination: function (state, event) {
    var self = this;
    var query = event.query || {};
    var title = normalizeString(query.title) || DEFAULT_RESULT_TITLE;
    var listLoadState = 'hidden';
    var loadingData;
    var nextData;

    if (state.list.length && !state.isLoading) {
      if (state.isLoadingMore) {
        listLoadState = 'loading';
      } else if (state.errorPhase === 'more') {
        listLoadState = 'error';
      } else if (!state.hasMore) {
        listLoadState = 'finished';
      }
    }

    loadingData = {
      isLoading: state.isLoading,
      isLoadingMore: state.isLoadingMore,
      isRefreshingList: state.isLoading,
      hasListError: state.errorPhase === 'reload',
      listLoadState: listLoadState
    };

    if (event.type === 'start') {
      // 新查询期间先撤掉上一轮的超量提示，避免与尚未返回的结果不符（追加页保留）
      self.setData(event.append ? loadingData : Object.assign({}, loadingData, { showManyResultTip: false }));
      return;
    }

    if (event.type === 'discarded') {
      self._restoreScrollTop = null;
      self.setData(loadingData);
      return;
    }

    self._activeBrowseMode = normalizeString(query.mode) || 'default';
    self._activeBrowseFilters = Object.assign({}, query.filters || {});
    self._activeBrowseTitle = title;

    nextData = Object.assign({}, loadingData, {
      listData: state.list,
      totalCount: state.totalCount,
      pageNo: state.pageNo,
      pageSize: state.pageSize,
      hasMore: state.hasMore,
      hasLoaded: state.hasLoaded,
      resultTitle: title,
      summaryText: buildSummaryText(title, state.totalCount),
      // 旧 DispatchBrowse.html:492-495 超过 100 条 alert 提醒收窄条件；分页后改为标题卡片下的常驻提示气泡
      showManyResultTip: state.errorPhase !== 'reload' && state.totalCount > MANY_RESULT_THRESHOLD
    });

    self.setData(nextData, function () {
      // 返回本页的静默重查结束后，把滚动位置放回离开时的位置。
      self.restoreScrollAfterRefresh(event.isCurrent);
    });

    // 首次加载结束（无论成功或失败）都要放行入场动画，否则整页停留在 opacity:0。
    if (!self.data.isEntered) {
      self.triggerContentEnter();
    }

    if (event.type === 'error') {
      self.handleRequestError(state.error, TEXTS.loadListFailed, { silent: !!event.meta.silent });
    }
  },

  restoreScrollAfterRefresh: function (isCurrent) {
    var top = this._restoreScrollTop;

    this._restoreScrollTop = null;
    if (typeof top !== 'number' || top <= 0) {
      return;
    }
    if (this._disposed || (isCurrent && !isCurrent())) {
      return;
    }

    wx.pageScrollTo({ scrollTop: top, duration: 0 });
  },

  collectFilters: function () {
    var selections = this.collectSelectionValues();
    return {
      area: selections.area,
      region: selections.region,
      bu: selections.bu,
      producer: selections.producer,
      worker: selections.worker,
      keyword: normalizeString(this.data.filterKeyword),
      refNo: normalizeString(this.data.filterRefNo),
      customerName: normalizeString(this.data.filterCustomerName),
      model: normalizeString(this.data.filterModel),
      closeStatus: selections.closeStatus,
      feeStatus: selections.feeStatus,
      dateFrom: normalizeString(this.data.filterDateFrom),
      dateTo: normalizeString(this.data.filterDateTo),
      closeDateFrom: normalizeString(this.data.filterCloseDateFrom),
      closeDateTo: normalizeString(this.data.filterCloseDateTo)
    };
  },

  goBack: function () {
    if (this.data.filterVisible) {
      this.closeFilter();
      return;
    }
    wx.navigateBack();
  },

  goAdd: function () {
    wx.navigateTo({ url: '/pages/Apply/DispatchApply/DispatchApply' });
  },

  toggleSearchPanel: function () {
    if (this.data.filterVisible) {
      this.closeFilter();
      return;
    }
    this.openFilter();
  },

  onCardTap: function (e) {
    var refNo = normalizeString(e && e.currentTarget && e.currentTarget.dataset
      ? e.currentTarget.dataset.refno
      : '');

    if (!refNo) {
      wx.showToast({ title: TEXTS.requestFailed, icon: 'none' });
      return;
    }

    wx.navigateTo({
      url: DISPATCH_DETAIL_PAGE + '?refNo=' + encodeURIComponent(refNo)
    });
  },

  lockPageScroll: function () {
    var lockStyle = buildFixedPageLockStyle(this._pageScrollTop);
    if (this.data.pageLockStyle === lockStyle) {
      return;
    }
    this._pageLockScrollTop = Math.max(0, Number(this._pageScrollTop) || 0);
    this.setData({
      pageLockStyle: lockStyle,
      pageContentLockStyle: lockStyle
    });
  },

  releasePageScrollLock: function () {
    var restoreTop = this._pageLockScrollTop;
    this.setData({
      pageLockStyle: '',
      pageContentLockStyle: ''
    }, function () {
      wx.nextTick(function () {
        wx.pageScrollTo({ scrollTop: restoreTop, duration: 0 });
      });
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
    var self = this;
    var restoreSnapshot = (self._activeBrowseMode === 'search' && self._activeBrowseFilters)
      ? self._activeBrowseFilters
      : self.getInitialFilterSnapshot();
    if (self._filterCloseTimer) {
      clearTimeout(self._filterCloseTimer);
      self._filterCloseTimer = null;
    }
    self.applyFilterSnapshot(restoreSnapshot, {
      silent: true,
      useInitialSnapshotSelection: true
    }).catch(function () {});
    self.resetFilterDragState();
    self.lockPageScroll();
    self.setData({
      filterVisible: true,
      filterEntered: false,
      filterPanelStyle: buildFilterPanelStyle(FILTER_HIDDEN_TRANSLATE, FILTER_PANEL_TRANSITION),
      filterBackdropStyle: buildFilterBackdropStyle(0, FILTER_BACKDROP_TRANSITION)
    });
    self._filterEnterTimer = setTimeout(function () {
      self._filterEnterTimer = null;
      self.setData({ filterEntered: true });
      self.setFilterVisualState(FILTER_OPEN_TRANSLATE, FILTER_PANEL_TRANSITION, 1, FILTER_BACKDROP_TRANSITION);
    }, FILTER_ENTER_DELAY_MS);
  },

  closeFilter: function () {
    var self = this;
    if (!self.data.filterVisible) {
      return false;
    }
    if (self._filterEnterTimer) {
      clearTimeout(self._filterEnterTimer);
      self._filterEnterTimer = null;
    }
    if (self._filterCloseTimer) {
      clearTimeout(self._filterCloseTimer);
      self._filterCloseTimer = null;
    }
    self.resetFilterDragState();
    self.setData({ filterEntered: false });
    self.setFilterVisualState(FILTER_HIDDEN_TRANSLATE, FILTER_PANEL_TRANSITION, 0, FILTER_BACKDROP_TRANSITION);
    self._filterCloseTimer = setTimeout(function () {
      self._filterCloseTimer = null;
      self.setData({
        filterVisible: false,
        filterPanelStyle: buildFilterPanelStyle(FILTER_HIDDEN_TRANSLATE, FILTER_PANEL_TRANSITION),
        filterBackdropStyle: buildFilterBackdropStyle(0, FILTER_BACKDROP_TRANSITION)
      }, function () {
        self.releasePageScrollLock();
      });
    }, FILTER_TRANSITION_MS);
    return true;
  },

  handleFilterTouchStart: function (e) {
    var touch = e && e.touches && e.touches[0];
    if (!touch) {
      return;
    }
    this._filterTouchStartX = Number(touch.clientX) || 0;
    this._filterTouchStartY = Number(touch.clientY) || 0;
    this._filterDragOffset = 0;
    this._filterDragging = true;
    this.setFilterVisualState(0, 'none', 1, 'none');
  },

  handleFilterTouchMove: function (e) {
    if (!this._filterDragging) {
      return;
    }

    var touch = e && e.touches && e.touches[0];
    var startX = this._filterTouchStartX;
    var startY = this._filterTouchStartY;
    if (!touch || (!startX && !startY)) {
      return;
    }

    var deltaX = (Number(touch.clientX) || 0) - startX;
    var deltaY = (Number(touch.clientY) || 0) - startY;
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 12) {
      return;
    }

    var offset = Math.max(0, deltaY);
    this._filterDragOffset = offset;
    this.setFilterVisualState(offset, 'none', getFilterBackdropProgress(offset), 'none');
  },

  handleFilterTouchEnd: function (e) {
    var touch = e && e.changedTouches && e.changedTouches[0];
    var startX = this._filterTouchStartX;
    var startY = this._filterTouchStartY;
    var offset = this._filterDragOffset || 0;

    this._filterTouchStartX = 0;
    this._filterTouchStartY = 0;
    this._filterDragOffset = 0;
    this._filterDragging = false;

    if (!touch || (!startX && !startY)) {
      this.setFilterVisualState(0, FILTER_REBOUND_TRANSITION, 1, FILTER_BACKDROP_REBOUND_TRANSITION);
      return;
    }

    var deltaX = (Number(touch.clientX) || 0) - startX;
    var deltaY = (Number(touch.clientY) || 0) - startY;

    if (shouldCloseFilter(deltaX, deltaY)) {
      this.closeFilter();
      return;
    }
    if (offset > 0) {
      this.setFilterVisualState(0, FILTER_REBOUND_TRANSITION, 1, FILTER_BACKDROP_REBOUND_TRANSITION);
    }
  },

  handleFilterTouchCancel: function (e) {
    this.handleFilterTouchEnd(e);
  },

  onFilterAreaChange: function (e) {
    var selection = this.collectSelectionValues();
    selection.area = getSelectedOptionValue(this.data.areaOptions, Number(e.detail.value) || 0);
    this.loadSearchOptions(selection, { silent: true }).catch(function () {});
  },

  onFilterRegionChange: function (e) {
    var selection = this.collectSelectionValues();
    selection.region = getSelectedOptionValue(this.data.regionOptions, Number(e.detail.value) || 0);
    this.loadSearchOptions(selection, { silent: true }).catch(function () {});
  },

  onFilterBUChange: function (e) {
    var selection = this.collectSelectionValues();
    selection.bu = getSelectedOptionValue(this.data.buOptions, Number(e.detail.value) || 0);
    this.loadSearchOptions(selection, { silent: true }).catch(function () {});
  },

  onFilterProducerChange: function (e) {
    var selection = this.collectSelectionValues();
    selection.producer = getSelectedOptionValue(this.data.producerOptions, Number(e.detail.value) || 0);
    this.loadSearchOptions(selection, { silent: true }).catch(function () {});
  },

  onFilterWorkerChange: function (e) {
    this.setData({ filterWorker: Number(e.detail.value) || 0 });
  },

  onFilterCloseStatusChange: function (e) {
    this.setData({ filterCloseStatus: Number(e.detail.value) || 0 });
  },

  onFilterFeeStatusChange: function (e) {
    this.setData({ filterFeeStatus: Number(e.detail.value) || 0 });
  },

  onFilterRefNoInput: function (e) {
    this.setData({ filterRefNo: e.detail.value });
  },

  onFilterKeywordInput: function (e) {
    this.setData({ filterKeyword: normalizeString(e.detail.value) });
  },

  onFilterKeywordBlur: function (e) {
    this.onFilterKeywordInput(e);
  },

  onKeywordConfirm: function () {
    this.submitFilter();
  },

  onFilterCustomerInput: function (e) {
    this.setData({ filterCustomerName: e.detail.value });
  },

  onFilterModelInput: function (e) {
    this.setData({ filterModel: e.detail.value });
  },

  clearFilterInput: function (e) {
    var field = e && e.currentTarget && e.currentTarget.dataset
      ? normalizeString(e.currentTarget.dataset.field)
      : '';
    var nextData;

    if (!field) {
      return;
    }

    nextData = {};
    nextData[field] = '';
    this.setData(nextData);
  },

  onDateFromChange: function (e) {
    this.setData({ filterDateFrom: e.detail.value });
  },

  onDateToChange: function (e) {
    this.setData({ filterDateTo: e.detail.value });
  },

  onCloseDateFromChange: function (e) {
    this.setData({ filterCloseDateFrom: e.detail.value });
  },

  onCloseDateToChange: function (e) {
    this.setData({ filterCloseDateTo: e.detail.value });
  },

  submitFilter: function () {
    var self = this;
    if (self.data.isFilterSubmitting || self.data.isRefreshingList) {
      return;
    }

    self.setData({ isFilterSubmitting: true });
    wx.showLoading({ title: TEXTS.filterSubmitting, mask: true });
    self.fetchBrowseList('search', self.collectFilters(), SEARCH_RESULT_TITLE).then(function () {
      self.setData({ isFilterSubmitting: false });
      wx.hideLoading();
      // 查询失败时保留抽屉，用户可以直接改条件重试。
      if (self.data.hasListError) {
        return;
      }
      self.closeFilter();
      wx.showToast({ title: TEXTS.filterApplied, icon: 'none' });
    }).catch(function () {
      self.setData({ isFilterSubmitting: false });
      wx.hideLoading();
    });
  },

  runDefaultFilterQuery: function () {
    var self = this;
    if (self.data.isFilterSubmitting || self.data.isRefreshingList) {
      return;
    }

    self.setData({ isFilterSubmitting: true });
    self.applyFilterSnapshot(self.getInitialFilterSnapshot(), {
      silent: true,
      useInitialSnapshotSelection: true
    }).catch(function () {});
    self.restoreDefaultList().then(function () {
      self.setData({ isFilterSubmitting: false });
      if (self.data.hasListError) {
        return;
      }
      self.closeFilter();
    }).catch(function () {
      self.setData({ isFilterSubmitting: false });
    });
  },

  noopTap: function () {},

  // 系统返回/侧滑：顶层遮罩优先关闭
  getOpenOverlayClosers: function () {
    var list = [];
    var self = this;
    if (self.data.filterVisible && typeof self.closeFilter === 'function') {
      list.push(function () { self.closeFilter(); });
    }
    return list;
  },

}, {"title":"本人未关闭派工","customNavigation":true}));
