'use strict';

var auth = require('../../../utils/auth');
var avatar = require('../../../utils/avatar');
var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');
var createPagination = require('../../../utils/pagination').createPagination;

var PAGE_TITLE = '报销单';
var DEFAULT_RESULT_TITLE = '本人最近报销';
var SEARCH_RESULT_TITLE = '报销查询结果';
var STATS_RESULT_TITLE = '报销统计结果';
var FILTER_TITLE = '筛选条件';
var STATS_FILTER_TITLE = '统计筛选';
var REQUEST_TIMEOUT_MS = 15000;
var ENTER_DELAY_MS = 80;
var DEFAULT_ALL_OPTION = 'All';
var DEFAULT_PAGE_SIZE = 20;
var REIMBURSE_DETAIL_PAGE = '/pages/Dispatch/ReimburseDetail/ReimburseDetail';
var SKELETON_ROWS = [0, 1, 2];
var FILTER_CLOSE_THRESHOLD_PX = 72;
var FILTER_PANEL_TRANSITION = 'transform 320ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var FILTER_REBOUND_TRANSITION = 'transform 220ms cubic-bezier(0.22, 0.61, 0.36, 1)';
// 旧页查询结果超 100 条时 alert 提醒收窄条件（ReimburseBrowse.html:445-448）
var MANY_RESULT_THRESHOLD = 100;

var TEXTS = {
  actionStats: '统计',
  actionSearch: '搜索',
  filterTitle: FILTER_TITLE,
  statsFilterTitle: STATS_FILTER_TITLE,
  cardReason: '事由',
  cardTrip: '行程',
  cardSubmit: '提交',
  cardVerify: '审核',
  cardAudit: '审批',
  cardReimburse: '报销',
  statsDays: '出差天数',
  statsAllowance: '补助金额',
  statsTotal: '报销总额',
  tripSep: '至',
  tripDays: ' 共 ',
  tripDaysSuffix: ' 天',
  emptyText: '暂无报销记录',
  emptyHint: '当前筛选条件下没有匹配的报销单',
  retryHint: '请检查网络后重试',
  retryAction: '重试刷新',
  filterArea: '区域',
  filterWorker: '报销人',
  filterRefNo: 'RefNo',
  filterStatus: '报销单状态',
  filterReason: '事由',
  filterDateFrom: '提交日期 从',
  filterDateTo: '提交日期 至',
  refNoPlaceholder: '输入单号',
  reasonPlaceholder: '输入事由关键字',
  selectDate: '选择日期',
  reset: '重置',
  submit: '查询',
  submitStats: '统计',
  countPrefix: '共 ',
  countSuffix: ' 条记录',
  missingApiBaseUrl: '未配置服务地址，请检查登录环境',
  missingSession: '登录状态已失效，请重新登录',
  invalidResponse: '服务返回格式不正确',
  htmlResponse: '服务端返回了错误页面',
  requestFailed: '请求失败',
  loadListFailed: '加载报销列表失败',
  loadOptionsFailed: '加载筛选条件失败',
  loadStatsFailed: '加载统计数据失败',
  loadingMore: '加载中...',
  noMoreData: '没有更多了',
  loadMoreFailed: '加载失败，请上拉或点击重试',
  // 旧页 alert 原文（ReimburseBrowse.html:446-447）
  manyResultTip: '查询结果超过100个，为便于浏览，请选择条件，缩小查询范围！',
  filterApplied: '已应用搜索条件',
  statsApplied: '已生成统计结果'
};

var DEFAULT_OPTION_DATA = {
  areaOptions: [DEFAULT_ALL_OPTION],
  workerOptions: [DEFAULT_ALL_OPTION],
  statusOptions: [DEFAULT_ALL_OPTION]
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
    var nb = fallback.statusBarHeight + fallback.gap * 2 + fallback.capsuleHeight;
    var nr = fallback.gap * 2 + fallback.capsuleHeight;
    return {
      topNavShellStyle: 'padding-top:' + fallback.statusBarHeight + 'px;height:' + nb + 'px;',
      topNavRowStyle: 'height:' + nr + 'px;padding:' + fallback.gap + 'px ' + fallback.sideInset + 'px;',
      topNavSideStyle: 'width:' + fallback.capsuleWidth + 'px;height:' + fallback.capsuleHeight + 'px;',
      topNavTitleWrapStyle: 'height:' + fallback.capsuleHeight + 'px;',
      topNavPlaceholderStyle: 'height:' + nb + 'px;'
    };
  }
}

function normalizeString(v) { return String(v == null ? '' : v).trim(); }

var CARD_THEMES = {
  normal: {
    accentStyle: 'background: #3B82F6;',
    labelStyle: 'color: #1E40AF;',
    pillStyle: 'background: rgba(59, 130, 246, 0.14); color: #1D4ED8;'
  },
  reimbursed: {
    accentStyle: 'background: #10B981;',
    labelStyle: 'color: #047857;',
    pillStyle: 'background: rgba(16, 185, 129, 0.14); color: #047857;'
  },
  stats: {
    accentStyle: 'background: #3B82F6;',
    labelStyle: 'color: #1E40AF;'
  }
};

function decorateReimburseList(list) {
  return (Array.isArray(list) ? list : []).map(function (item, index) {
    var refNo = normalizeString(item.refNo || item.RefNo);
    var name = normalizeString(item.name || item.Name || item['姓名']);
    var leave1 = normalizeString(item.leave1 || item.Leave1);
    var goback1 = normalizeString(item.goback1 || item.Goback1);
    var days = Number(item.days || item.Days) || 0;
    var verifyDate = normalizeString(item.verifyDate || item.VerifyDate);
    var auditDate = normalizeString(item.auditDate || item.AuditDate);
    var reimburseDate = normalizeString(item.reimburseDate || item.ReimburseDate);
    var reimburseName = normalizeString(item.reimburser || item.Reimburser);
    // 旧页卡片高亮按 报销人 非空判定（ReimburseBrowse.html:454-460）；
    // 报销行显示仍按 报销时间 非空判定（ReimburseBrowse.html:477-480），两个条件保持独立
    var cardTheme = reimburseName ? CARD_THEMES.reimbursed : CARD_THEMES.normal;
    var tripText = '';
    if (leave1 || goback1) {
      tripText = leave1 + TEXTS.tripSep + goback1 + TEXTS.tripDays + days + TEXTS.tripDaysSuffix;
    }
    return {
      id: normalizeString(item.id || item.Id || refNo || ('reimburse-' + index)),
      refNo: refNo,
      name: name,
      reason: normalizeString(item.reason || item.Reason || item['事由']),
      leaveDate: leave1,
      goBackDate: goback1,
      days: days,
      submitDate: normalizeString(item.date1 || item.Date1 || item.submitDate || item.SubmitDate),
      verifyName: normalizeString(item.verifier || item.Verifier),
      verifyDate: verifyDate,
      auditName: normalizeString(item.auditor || item.Auditor),
      auditDate: auditDate,
      reimburseName: reimburseName,
      reimburseDate: reimburseDate,
      _tripText: tripText,
      _accentStyle: cardTheme.accentStyle,
      _labelStyle: cardTheme.labelStyle,
      _refPillStyle: cardTheme.pillStyle,
      _hasVerify: !!verifyDate,
      _hasAudit: !!auditDate,
      _hasReimburse: !!reimburseDate
    };
  });
}

function decorateStatsList(list) {
  return (Array.isArray(list) ? list : []).map(function (item, index) {
    return {
      id: 'stats-' + index,
      name: normalizeString(item.name || item.Name),
      days: Number(item.days || item.Days) || 0,
      allowance: Number(item.allowance || item.Allowance) || 0,
      total: Number(item.total || item.Total) || 0,
      _isStats: true,
      _accentStyle: CARD_THEMES.stats.accentStyle,
      _labelStyle: CARD_THEMES.stats.labelStyle
    };
  });
}

// 选项是否包含 All 由后端按权限下发（旧页普通人员报销人下拉仅本人、无 All），前端不再强制前置
function normalizeOptions(values) {
  var map = Object.create(null);
  var list = [];
  (Array.isArray(values) ? values : []).forEach(function (item) {
    var value = normalizeString(item);
    var key = value.toLowerCase();
    if (!value || map[key]) return;
    map[key] = true;
    list.push(value);
  });
  return list.length ? list : [DEFAULT_ALL_OPTION];
}

function normalizeStatusOptions(values) {
  var list = [{ value: DEFAULT_ALL_OPTION, label: DEFAULT_ALL_OPTION }];
  var seen = Object.create(null);
  seen['all'] = true;
  (Array.isArray(values) ? values : []).forEach(function (item) {
    if (!item) return;
    var value = normalizeString(item.value || item.Value);
    var label = normalizeString(item.label || item.Label) || value;
    if (!value) return;
    var key = value.toLowerCase();
    if (seen[key]) return;
    seen[key] = true;
    list.push({ value: value, label: label });
  });
  return list;
}

function findOptionIndex(options, value) {
  var nv = normalizeString(value);
  var idx = (options || []).findIndex(function (opt) { return normalizeString(opt) === nv; });
  return idx >= 0 ? idx : 0;
}

function findStatusIndex(options, value) {
  var nv = normalizeString(value);
  var idx = (options || []).findIndex(function (opt) { return normalizeString(opt && opt.value) === nv; });
  return idx >= 0 ? idx : 0;
}

function getSelectedOptionValue(options, index) {
  var list = Array.isArray(options) && options.length ? options : [DEFAULT_ALL_OPTION];
  return normalizeString(list[index]) || DEFAULT_ALL_OPTION;
}

function getSelectedStatusValue(options, index) {
  var list = Array.isArray(options) && options.length ? options : [{ value: DEFAULT_ALL_OPTION, label: DEFAULT_ALL_OPTION }];
  var item = list[index] || list[0];
  return normalizeString(item && item.value) || DEFAULT_ALL_OPTION;
}

function buildSummaryText(totalCount) {
  return TEXTS.countPrefix + totalCount + TEXTS.countSuffix;
}

function buildFilterPanelStyle(offset, transition) {
  var resolvedOffset = typeof offset === 'number'
    ? (offset > 0 ? offset + 'px' : '0px')
    : (normalizeString(offset) || '0px');
  return 'transform: translateY(' + resolvedOffset + ');transition:' + (transition || 'none') + ';';
}

function shouldCloseFilterGesture(deltaX, deltaY) {
  return deltaY >= FILTER_CLOSE_THRESHOLD_PX && Math.abs(deltaY) > Math.abs(deltaX) * 1.2;
}

function requestDispatchApi(path, data) {
  var apiBaseUrl = avatar.getApiBaseUrl();
  var sessionId = auth.getSessionId();
  var url = avatar.joinApiUrl(path, apiBaseUrl);
  if (!apiBaseUrl) return Promise.reject(new Error(TEXTS.missingApiBaseUrl));
  if (!sessionId) return Promise.reject(new Error(TEXTS.missingSession));
  return new Promise(function (resolve, reject) {
    wx.request({
      url: url,
      method: 'POST',
      timeout: REQUEST_TIMEOUT_MS,
      data: Object.assign({ sessionId: sessionId }, data || {}),
      header: { 'content-type': 'application/json' },
      success: function (res) {
        var result = res.data;
        if (res.statusCode < 200 || res.statusCode >= 300) { reject(new Error(TEXTS.requestFailed + ' (' + res.statusCode + ')')); return; }
        if (typeof result === 'string') {
          if (result.indexOf('<!DOCTYPE html') >= 0 || result.indexOf('<html') >= 0) { reject(new Error(TEXTS.htmlResponse)); return; }
          reject(new Error(TEXTS.invalidResponse)); return;
        }
        if (!result || typeof result !== 'object' || Array.isArray(result)) { reject(new Error(TEXTS.invalidResponse)); return; }
        if (result.success === false) { reject(new Error(result.msg || TEXTS.requestFailed)); return; }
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
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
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
    showManyResultTip: false,
    isStatsMode: false,
    filterVisible: false,
    filterEntered: false,
    filterPanelStyle: '',
    filterMode: 'search',
    filterArea: 0,
    filterWorker: 0,
    filterStatus: 0,
    filterRefNo: '',
    filterReason: '',
    filterDateFrom: '',
    filterDateTo: '',
    // 旧页对 AS/M 人员禁用区域选择框并固定本区域；由后端按 Authority 下发
    areaLocked: false,
    areaOptions: DEFAULT_OPTION_DATA.areaOptions.slice(),
    workerOptions: DEFAULT_OPTION_DATA.workerOptions.slice(),
    statusOptions: [{ value: DEFAULT_ALL_OPTION, label: DEFAULT_ALL_OPTION }]
  },

  onLoad: function () {
    this._pendingSubmitToast = '';
    this.syncNavLayout();
    this.loadSearchOptions({ silent: true }).catch(function () {});
    this.restoreDefaultList({ silent: true }).catch(function () {});
  },

  onShow: function () { this.syncNavLayout(); },

  onReachBottom: function () {
    if (this.data.filterVisible || this.data.isStatsMode) return;
    // 页码、互斥与「没有更多」判断都交给公共分页工具，这里不再自行推算下一页
    this.getBrowsePagination().loadMore();
  },

  onUnload: function () {
    if (this._pagination) { this._pagination.dispose(); this._pagination = null; }
    if (this._enterTimer) { clearTimeout(this._enterTimer); this._enterTimer = null; }
    if (this._filterEnterTimer) { clearTimeout(this._filterEnterTimer); this._filterEnterTimer = null; }
    if (this._filterCloseTimer) { clearTimeout(this._filterCloseTimer); this._filterCloseTimer = null; }
    if (this._filterReboundTimer) { clearTimeout(this._filterReboundTimer); this._filterReboundTimer = null; }
    this._statsRequestSeq = 0;
    this._optionsRequestSeq = 0;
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
    if (self._enterTimer) { clearTimeout(self._enterTimer); self._enterTimer = null; }
    self.setData({ isEntered: false });
    self._enterTimer = setTimeout(function () {
      self._enterTimer = null;
      self.setData({ isEntered: true });
    }, ENTER_DELAY_MS);
  },

  handleRequestError: function (error, fallbackMessage) {
    var message = error && error.message ? error.message : fallbackMessage;
    wx.showToast({ title: message || TEXTS.requestFailed, icon: 'none' });
  },

  loadSearchOptions: function (options) {
    var self = this;
    var opts = options || {};
    var seq = (self._optionsRequestSeq || 0) + 1;
    self._optionsRequestSeq = seq;
    return requestDispatchApi('/api/Dispatch/GetReimburseSearchOptions', {}).then(function (result) {
      if (seq !== self._optionsRequestSeq) return;
      var data = result.data || {};
      var areaOptions = normalizeOptions(data.areaOptions || data.AreaOptions || DEFAULT_OPTION_DATA.areaOptions);
      var workerOptions = normalizeOptions(data.workerOptions || data.WorkerOptions || DEFAULT_OPTION_DATA.workerOptions);
      var statusOptions = normalizeStatusOptions(data.statusOptions || data.StatusOptions);
      // 旧页对 AS/M 人员禁用区域下拉并锁定本区域（ReimburseBrowse.html:257-259）
      var areaLocked = !!(data.areaLocked || data.AreaLocked);
      var lockArea = normalizeString(data.lockArea || data.LockArea);
      self.setData({
        areaOptions: areaOptions,
        workerOptions: workerOptions,
        statusOptions: statusOptions,
        areaLocked: areaLocked,
        filterArea: areaLocked
          ? findOptionIndex(areaOptions, lockArea)
          : Math.min(self.data.filterArea, areaOptions.length - 1),
        filterWorker: Math.min(self.data.filterWorker, workerOptions.length - 1),
        filterStatus: Math.min(self.data.filterStatus, statusOptions.length - 1)
      });
    }).catch(function (error) {
      if (!opts.silent) self.handleRequestError(error, TEXTS.loadOptionsFailed);
      throw error;
    });
  },

  getBrowsePagination: function () {
    var self = this;
    if (!self._pagination) {
      self._pagination = createPagination({
        pageSize: self.data.pageSize || DEFAULT_PAGE_SIZE,
        fetchPage: function (request) { return self.fetchBrowsePage(request); },
        onChange: function (state, event) { self.applyBrowsePagination(state, event); }
      });
    }
    return self._pagination;
  },

  /**
   * 提交一次新查询。追加只走 loadMore()，不再读取仍在编辑的抽屉条件。
   * mode 对应旧页两个入口：default=进入页面（本人最近报销）、search=搜索面板查询。
   */
  fetchBrowseList: function (mode, filters, title, options) {
    var opts = options || {};
    return this.getBrowsePagination().reload(
      { mode: mode, filters: Object.assign({}, filters || {}), title: title },
      { silent: !!opts.silent }
    );
  },

  retryBrowseList: function () {
    return this.getBrowsePagination().retry();
  },

  fetchBrowsePage: function (request) {
    var query = request.query || {};
    return requestDispatchApi('/api/Dispatch/GetReimburseBrowseList', {
      mode: query.mode,
      filters: query.filters || {},
      pageNo: request.pageNo,
      pageSize: request.pageSize
    }).then(function (result) {
      var data = result.data || {};
      var rawList = data.list || data.List || [];
      var responsePageNo = Number(data.pageNo || data.PageNo) || request.pageNo;
      var responsePageSize = Number(data.pageSize || data.PageSize) || request.pageSize;
      var totalCount = Number(data.totalCount || data.TotalCount);
      var list = decorateReimburseList(rawList);
      var safeTotalCount = Math.max(
        totalCount >= 0 ? totalCount : 0,
        request.loadedCount + list.length
      );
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
    var title = query.title || DEFAULT_RESULT_TITLE;

    if (!this.data.hasLoaded) this.triggerContentEnter();

    this.setData(Object.assign({}, loadingData, {
      listData: state.list,
      totalCount: state.totalCount,
      resultTitle: title,
      summaryText: buildSummaryText(state.totalCount),
      pageNo: state.pageNo,
      pageSize: state.pageSize,
      hasMore: state.hasMore,
      hasLoaded: state.hasLoaded,
      isStatsMode: false,
      // 旧页超过 100 条会 alert 提醒收窄条件；分页展示后改为标题卡片下的常驻提示气泡
      showManyResultTip: state.errorPhase !== 'reload' && state.totalCount > MANY_RESULT_THRESHOLD
    }));

    if (event.type === 'error') {
      if (!event.meta.silent) {
        this.handleRequestError(state.error, TEXTS.loadListFailed);
      }
      return;
    }

    if (submitToast) {
      wx.showToast({ title: submitToast, icon: 'none' });
    }
  },

  fetchStatistics: function (filters) {
    var self = this;
    var seq = (self._statsRequestSeq || 0) + 1;
    self._statsRequestSeq = seq;
    self.setData({ isLoading: !self.data.hasLoaded });
    return requestDispatchApi('/api/Dispatch/GetReimburseStatistics', filters || {}).then(function (result) {
      if (seq !== self._statsRequestSeq) return;
      var data = result.data || {};
      var list = data.list || data.List || [];
      if (!self.data.hasLoaded) self.triggerContentEnter();
      var decorated = decorateStatsList(list);
      self.setData({
        listData: decorated,
        totalCount: decorated.length,
        resultTitle: STATS_RESULT_TITLE,
        summaryText: buildSummaryText(decorated.length),
        isLoading: false,
        hasLoaded: true,
        hasMore: false,
        isLoadingMore: false,
        hasListError: false,
        listLoadState: 'hidden',
        showManyResultTip: false,
        isStatsMode: true
      });
    }).catch(function (error) {
      if (seq === self._statsRequestSeq) {
        self.setData({ isLoading: false });
        self.handleRequestError(error, TEXTS.loadStatsFailed);
      }
      throw error;
    });
  },

  restoreDefaultList: function (options) {
    return this.fetchBrowseList('default', {}, DEFAULT_RESULT_TITLE, options);
  },

  collectFilters: function () {
    return {
      area: getSelectedOptionValue(this.data.areaOptions, this.data.filterArea),
      worker: getSelectedOptionValue(this.data.workerOptions, this.data.filterWorker),
      status: getSelectedStatusValue(this.data.statusOptions, this.data.filterStatus),
      refNo: normalizeString(this.data.filterRefNo),
      customerName: normalizeString(this.data.filterReason),
      dateFrom: normalizeString(this.data.filterDateFrom),
      dateTo: normalizeString(this.data.filterDateTo)
    };
  },

  goBack: function () {
    if (this.data.filterVisible) { this.closeFilter(); return; }
    wx.navigateBack();
  },

  goStats: function () {
    this.openFilter('stats');
  },

  toggleSearchPanel: function () {
    if (this.data.filterVisible) { this.closeFilter(); return; }
    this.openFilter('search');
  },

  onCardTap: function (e) {
    if (this.data.isStatsMode) return;
    var refNo = normalizeString(e && e.currentTarget && e.currentTarget.dataset ? e.currentTarget.dataset.refno : '');
    if (!refNo) { wx.showToast({ title: TEXTS.requestFailed, icon: 'none' }); return; }
    wx.navigateTo({ url: REIMBURSE_DETAIL_PAGE + '?refNo=' + encodeURIComponent(refNo) });
  },

  openFilter: function (mode) {
    var self = this;
    if (self._filterCloseTimer) { clearTimeout(self._filterCloseTimer); self._filterCloseTimer = null; }
    if (self._filterReboundTimer) { clearTimeout(self._filterReboundTimer); self._filterReboundTimer = null; }
    self.setData({ filterVisible: true, filterEntered: false, filterPanelStyle: '', filterMode: mode || 'search' });
    self._filterEnterTimer = setTimeout(function () {
      self._filterEnterTimer = null;
      self.setData({ filterEntered: true });
    }, 24);
  },

  closeFilter: function (styleOverride) {
    var self = this;
    if (self._filterEnterTimer) { clearTimeout(self._filterEnterTimer); self._filterEnterTimer = null; }
    if (self._filterReboundTimer) { clearTimeout(self._filterReboundTimer); self._filterReboundTimer = null; }
    self._filterDragging = false;
    self._filterDragOffset = 0;
    self._filterTouchStartX = 0;
    self._filterTouchStartY = 0;
    self.setData({
      filterEntered: false,
      filterPanelStyle: typeof styleOverride === 'string' ? styleOverride : ''
    });
    self._filterCloseTimer = setTimeout(function () {
      self._filterCloseTimer = null;
      self.setData({ filterVisible: false, filterPanelStyle: '' });
    }, 320);
  },

  handleFilterTouchStart: function (e) {
    var touch = e && e.touches && e.touches[0];
    if (!touch) return;
    if (this._filterReboundTimer) { clearTimeout(this._filterReboundTimer); this._filterReboundTimer = null; }
    this._filterTouchStartX = Number(touch.clientX) || 0;
    this._filterTouchStartY = Number(touch.clientY) || 0;
    this._filterDragOffset = 0;
    this._filterDragging = true;
    this.setData({ filterPanelStyle: buildFilterPanelStyle(0) });
  },

  handleFilterTouchMove: function (e) {
    if (!this._filterDragging) return;
    var touch = e && e.touches && e.touches[0];
    var startX = this._filterTouchStartX;
    var startY = this._filterTouchStartY;
    if (!touch || (!startX && !startY)) return;
    var dx = (Number(touch.clientX) || 0) - startX;
    var dy = (Number(touch.clientY) || 0) - startY;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 12) return;
    this._filterDragOffset = Math.max(0, dy);
    this.setData({ filterPanelStyle: buildFilterPanelStyle(this._filterDragOffset) });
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
      this.setData({ filterPanelStyle: '' });
      return;
    }
    var dx = (Number(touch.clientX) || 0) - startX;
    var dy = (Number(touch.clientY) || 0) - startY;
    if (shouldCloseFilterGesture(dx, dy)) {
      this.closeFilter(buildFilterPanelStyle('100%', FILTER_PANEL_TRANSITION));
      return;
    }
    if (offset > 0) {
      var self = this;
      this.setData({ filterPanelStyle: buildFilterPanelStyle(0, FILTER_REBOUND_TRANSITION) });
      this._filterReboundTimer = setTimeout(function () {
        self._filterReboundTimer = null;
        if (self.data.filterVisible && self.data.filterEntered) {
          self.setData({ filterPanelStyle: '' });
        }
      }, 220);
      return;
    }
    this.setData({ filterPanelStyle: '' });
  },

  handleFilterTouchCancel: function (e) {
    this.handleFilterTouchEnd(e);
  },

  onFilterAreaChange: function (e) {
    // 旧页对 AS/M 人员禁用区域选择框；锁定时忽略改动
    if (this.data.areaLocked) return;
    this.setData({ filterArea: Number(e.detail.value) || 0 });
    /*
    // 旧页 ReimburseBrowse.html:403-432 的区域联动报销人逻辑整段处于注释状态、不生效，这里同样以注释保留对齐：
    // Area 改变时重拉报销人——Area 为 "All" 时取全部按区域分组的在职人员（旧 Getworkerselect），
    // 否则按所选区域过滤（旧 SQL：HRPersonalInfoTable 在职状态 <> '离职' 且 二级部门 = 所选区域，按 login 排序），
    // 报销人选择重置为 All。
    var self = this;
    self.setData({ filterWorker: 0 });
    self.loadSearchOptions({ silent: true }).catch(function () {});
    */
  },

  onFilterWorkerChange: function (e) { this.setData({ filterWorker: Number(e.detail.value) || 0 }); },
  onFilterStatusChange: function (e) { this.setData({ filterStatus: Number(e.detail.value) || 0 }); },
  onFilterRefNoInput: function (e) { this.setData({ filterRefNo: e.detail.value }); },
  onFilterReasonInput: function (e) { this.setData({ filterReason: e.detail.value }); },
  onDateFromChange: function (e) { this.setData({ filterDateFrom: e.detail.value }); },
  onDateToChange: function (e) { this.setData({ filterDateTo: e.detail.value }); },

  clearFilterInput: function (e) {
    var field = e && e.currentTarget && e.currentTarget.dataset ? normalizeString(e.currentTarget.dataset.field) : '';
    if (!field) return;
    var next = {}; next[field] = '';
    this.setData(next);
  },

  submitFilter: function () {
    var self = this;
    if (self.data.filterMode === 'stats') {
      var filters = self.collectFilters();
      // 旧页统计提交后即关闭弹窗（ReimburseBrowse.html:639），结果提示由请求回调发出
      self.closeFilter();
      self.fetchStatistics({
        area: filters.area,
        worker: filters.worker,
        dateFrom: filters.dateFrom,
        dateTo: filters.dateTo
      }).then(function () {
        wx.showToast({ title: TEXTS.statsApplied, icon: 'none' });
      }).catch(function () {});
      return;
    }
    // 旧页先隐藏搜索弹窗再查询（ReimburseBrowse.html:493）；成功提示由分页回调发出，失败时不误报成功
    self.closeFilter();
    self._pendingSubmitToast = TEXTS.filterApplied;
    self.fetchBrowseList('search', self.collectFilters(), SEARCH_RESULT_TITLE);
  },

  resetFilter: function () {
    this.setData({
      filterWorker: 0,
      filterStatus: 0,
      filterRefNo: '',
      filterReason: '',
      filterDateFrom: '',
      filterDateTo: ''
    });
    // 区域锁定（AS/M）时重置不改变旧页锁定的本区域选择
    if (!this.data.areaLocked) {
      this.setData({ filterArea: 0 });
    }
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

}, {"title":"报销单","customNavigation":true}));
