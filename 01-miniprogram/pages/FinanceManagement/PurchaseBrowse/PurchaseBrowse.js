'use strict';

var auth = require('../../../utils/auth');
var common = require('../../Apply/quickapply/common');
var createPagination = require('../../../utils/pagination').createPagination;

var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

var DEFAULT_ALL = 'All';
var DEFAULT_PAGE_SIZE = 20;
var USED_LOG_PAGE = '/TQM/finance/PurchaseBrowse.html';
// 旧页查询到超过 100 条时 alert 提醒收窄条件（PurchaseBrowse.html:383-386）
var MANY_RESULT_THRESHOLD = 100;
var ENTER_DELAY_MS = 80;
var DRAWER_OPEN_DELAY_MS = 24;
var INITIAL_FILTER_OPEN_DELAY_MS = 420;
var DRAWER_ANIMATION_MS = 320;
var DRAWER_REBOUND_MS = 220;
var DRAWER_CLOSE_THRESHOLD = 72;
var DRAWER_PROGRESS_DISTANCE = DRAWER_CLOSE_THRESHOLD * 3;
var DRAWER_PANEL_TRANSITION = 'transform ' + DRAWER_ANIMATION_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var DRAWER_REBOUND_TRANSITION = 'transform ' + DRAWER_REBOUND_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var DRAWER_BACKDROP_TRANSITION = 'background ' + DRAWER_ANIMATION_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter ' + DRAWER_ANIMATION_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1), -webkit-backdrop-filter ' + DRAWER_ANIMATION_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var DRAWER_BACKDROP_REBOUND_TRANSITION = 'background ' + DRAWER_REBOUND_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter ' + DRAWER_REBOUND_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1), -webkit-backdrop-filter ' + DRAWER_REBOUND_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var ENDPOINTS = {
  list: '/api/FinanceManagement/GetPurchaseBrowseList',
  options: '/api/FinanceManagement/GetPurchaseSearchOptions',
  usedlog: '/api/Document/SaveUsedlog'
};

var TEXTS = {
  pageTitle: '\u91c7\u8d2d\u53f0\u8d26',
  resultTitle: '\u91c7\u8d2d\u7533\u8bf7\u67e5\u8be2',
  searchResultTitle: '\u91c7\u8d2d\u7533\u8bf7\u67e5\u8be2\u7ed3\u679c',
  filterTitle: '\u7b5b\u9009\u6761\u4ef6',
  keywordLabel: '\u5173\u952e\u5b57',
  keywordPlaceholder: '\u641c\u7d22\u5355\u53f7\u3001\u90e8\u95e8\u3001\u7533\u8bf7\u4eba\u3001\u7c7b\u522b\u3001\u65b9\u5f0f\u6216\u5907\u6ce8',
  departmentLabel: '\u91c7\u8d2d\u533a\u57df\u3001\u90e8\u95e8',
  paidLabel: '\u5355\u636e\u53f7',
  paidPlaceholder: '\u91c7\u8d2d\u7533\u8bf7\u5355\u53f7',
  cargoLabel: '\u91c7\u8d2d\u7269\u54c1',
  cargoPlaceholder: '\u8bf7\u8f93\u5165\u91c7\u8d2d\u7269\u54c1\u5173\u952e\u5b57',
  typeLabel: '\u91c7\u8d2d\u7c7b\u522b',
  wayLabel: '\u91c7\u8d2d\u65b9\u5f0f',
  dateFromLabel: '\u7533\u8bf7\u65e5\u671f \u4ece',
  dateToLabel: '\u7533\u8bf7\u65e5\u671f \u81f3',
  workerLabel: '\u7533\u8bf7\u4eba',
  adultLabel: '\u5ba1\u6838\u7ed3\u679c',
  selectDate: '\u9009\u62e9\u65e5\u671f',
  defaultQuery: '\u9ed8\u8ba4\u67e5\u8be2',
  submit: '\u67e5\u8be2',
  close: '\u5173\u95ed',
  addPending: '\u91c7\u8d2d\u65b0\u589e\u5b8c\u5584\u4e2d......',
  countPrefix: '\u5171 ',
  countSuffix: ' \u6761\u8bb0\u5f55',
  cardPurchase: '\u91c7\u8d2d',
  cardApply: '\u7533\u8bf7',
  cardReason: '\u7406\u7531',
  cardNote: '\u5907\u6ce8',
  emptyText: '\u6682\u65e0\u91c7\u8d2d\u7533\u8bf7',
  emptyHint: '\u5f53\u524d\u6761\u4ef6\u4e0b\u6ca1\u6709\u5339\u914d\u7684\u91c7\u8d2d\u7533\u8bf7',
  loadFailed: '\u52a0\u8f7d\u91c7\u8d2d\u5217\u8868\u5931\u8d25',
  optionsFailed: '\u52a0\u8f7d\u7b5b\u9009\u6761\u4ef6\u5931\u8d25',
  filterApplied: '\u5df2\u5e94\u7528\u641c\u7d22\u6761\u4ef6',
  loadingMore: '\u52a0\u8f7d\u4e2d...',
  noMoreData: '\u6ca1\u6709\u66f4\u591a\u4e86',
  manyResultTip: '查询结果超过100个，为便于浏览，请选择条件，缩小查询范围！',
  retryHint: '请检查网络后重试',
  retryAction: '重试刷新',
  detailPending: '采购详情完善中......',
  clearDate: '清空',
  combinedFilterHint: '关键字与其他筛选条件同时生效',
  usedlogFailed: '保存使用日志失败，请重新进入页面重试',
  emptyValue: common.DEFAULT_EMPTY_TEXT
};

var DEFAULT_OPTIONS = {
  departmentOptions: [DEFAULT_ALL],
  typeOptions: [DEFAULT_ALL],
  wayOptions: [DEFAULT_ALL],
  workerOptions: [DEFAULT_ALL],
  adultOptions: [
    { value: 'All', label: 'All' },
    { value: 'YES', label: '\u5df2\u5ba1\u6279' },
    { value: 'NO', label: '\u5ba1\u6279\u4e2d' }
  ]
};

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
function normalizeOptions(values, fallback) {
  var map = Object.create(null);
  var list = [DEFAULT_ALL];
  (Array.isArray(values) ? values : fallback || []).forEach(function (item) {
    var value = normalizeString(item);
    var key = value.toLowerCase();
    if (!value || key === 'all' || map[key]) return;
    map[key] = true;
    list.push(value);
  });
  return list;
}
function normalizeStatusOptions(values) {
  var list = Array.isArray(values) ? values : DEFAULT_OPTIONS.adultOptions;
  return list.map(function (item) {
    return {
      value: normalizeString(item.value || item.Value),
      label: normalizeString(item.label || item.Label || item.value || item.Value)
    };
  });
}
function getSelected(options, index) {
  var list = Array.isArray(options) && options.length ? options : [DEFAULT_ALL];
  return normalizeString(list[index]) || DEFAULT_ALL;
}
function getSelectedStatus(options, index) {
  var list = Array.isArray(options) && options.length ? options : DEFAULT_OPTIONS.adultOptions;
  return normalizeString((list[index] || list[0]).value) || DEFAULT_ALL;
}
function buildSummaryText(totalCount) { return TEXTS.countPrefix + totalCount + TEXTS.countSuffix; }
function statusTone(status) {
  var value = normalizeString(status);
  if (value.indexOf('\u5b8c\u6210') >= 0) return 'is-done';
  if (value.indexOf('\u5ba1\u6279') >= 0) return 'is-progress';
  return '';
}
function decorateList(list, indexOffset) {
  var offset = Number(indexOffset) || 0;
  return (Array.isArray(list) ? list : []).map(function (item, index) {
    var paid = getText(item, ['PAID', 'paid']);
    var status = getText(item, ['ApplyStatus', 'applyStatus']);
    return {
      id: paid || ('purchase-' + (offset + index)),
      paid: paid,
      department: formatFieldValue(getText(item, ['Department', 'department'])),
      applyer: formatFieldValue(getText(item, ['Applyer', 'applyer'])),
      applyDate: formatFieldValue(getText(item, ['ApplyDate1', 'applyDate1'])),
      applyType: formatFieldValue(getText(item, ['ApplyType', 'applyType'])),
      applyWay: formatFieldValue(getText(item, ['ApplyWay', 'applyWay'])),
      applyStatus: formatFieldValue(status),
      recorder: formatFieldValue(getText(item, ['Recorder', 'recorder'])),
      applyReason: formatFieldValue(getText(item, ['ApplyReason1', 'applyReason1'])),
      applyArriveDate: formatFieldValue(getText(item, ['ApplyArriveDate1', 'applyArriveDate1'])),
      recordDate: formatFieldValue(getText(item, ['RecordDate1', 'recordDate1'])),
      // 旧页仅在有备注时显示该行；不能先转成占位符再判断有无内容。
      applyNote: getText(item, ['ApplyNote1', 'applyNote1']),
      typeText: [getText(item, ['ApplyType', 'applyType']), getText(item, ['ApplyWay', 'applyWay'])].filter(Boolean).join(' / '),
      applyText: [getText(item, ['Department', 'department']), getText(item, ['Applyer', 'applyer']), getText(item, ['ApplyDate1', 'applyDate1'])].filter(Boolean).join(' / '),
      toneClass: statusTone(status),
      _refPillStyle: statusTone(status) === 'is-done' ? 'background: rgba(22, 163, 74, 0.14); color: #15803D;' : 'background: rgba(245, 158, 11, 0.14); color: #B45309;'
    };
  });
}
// 使用已提交查询生成摘要，编辑未提交的抽屉不会改变当前列表的条件说明。
function buildFilterSummary(query) {
  var filters = query && query.mode === 'search' ? query.filters || {} : {};
  var parts = [];
  function add(label, value, isOption) {
    value = normalizeString(value);
    if (value && (!isOption || value.toLowerCase() !== 'all')) parts.push(label + '：' + value);
  }
  add('关键字', filters.keyword);
  add('部门', filters.department, true);
  add('单号', filters.PAID);
  add('物品', filters.cargo);
  add('类别', filters.applyType, true);
  add('方式', filters.applyWay, true);
  add('申请日期晚于', filters.dateFrom);
  add('申请日期早于', filters.dateTo);
  add('申请人或记录人', filters.worker, true);
  add('审核结果', filters.adult === 'YES' ? '已审批' : filters.adult === 'NO' ? '审批中' : '');
  return '已生效：' + (parts.length ? parts.join('；') : '全部采购申请');
}

function buildDrawerPanelStyle(translateY, transition) {
  var normalized = typeof translateY === 'number' ? Math.max(0, translateY) + 'px' : (translateY || '0px');
  return 'transform: translate3d(0, ' + normalized + ', 0); transition: ' + (transition || 'none') + ';';
}

function buildDrawerBackdropStyle(progress, transition) {
  var p = Math.max(0, Math.min(1, Number(progress) || 0));
  var alpha = (0.28 * p).toFixed(3);
  var blur = (10 * p).toFixed(2);
  return 'background: rgba(15, 23, 42, ' + alpha + '); backdrop-filter: blur(' + blur + 'rpx); -webkit-backdrop-filter: blur(' + blur + 'rpx); transition: ' + (transition || 'none') + ';';
}

function getDrawerBackdropProgress(offset) {
  return 1 - Math.max(0, Math.min(1, (Number(offset) || 0) / DRAWER_PROGRESS_DISTANCE));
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
    appliedFilterSummary: '',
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
    listLoadState: 'hidden',
    hasListError: false,
    showManyResultTip: false,
    filterVisible: false,
    filterEntered: false,
    filterPanelStyle: buildDrawerPanelStyle('100%', DRAWER_PANEL_TRANSITION),
    filterBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
    filterKeyword: '',
    filterDepartment: 0,
    filterPaid: '',
    filterCargo: '',
    filterType: 0,
    filterWay: 0,
    filterDateFrom: '',
    filterDateTo: '',
    filterWorker: 0,
    filterAdult: 0,
    departmentOptions: DEFAULT_OPTIONS.departmentOptions,
    typeOptions: DEFAULT_OPTIONS.typeOptions,
    wayOptions: DEFAULT_OPTIONS.wayOptions,
    workerOptions: DEFAULT_OPTIONS.workerOptions,
    adultOptions: DEFAULT_OPTIONS.adultOptions
  },

  onLoad: function () {
    // 最近一次已提交查询（mode + filters），下拉刷新与关闭抽屉的兜底加载复用
    this._appliedQuery = { mode: 'default', filters: {} };
    this.syncNavLayout();
    this.prepareInitialFilterDialog();
    this.loadOptions();
    this.saveUsedLog();
  },
  onReady: function () {
    this.openInitialFilterDialog();
  },
  onShow: function () { this.syncNavLayout(); },

  onPullDownRefresh: function () {
    if (this.data.filterVisible) { wx.stopPullDownRefresh(); return; }
    // 沿用最近一次已提交查询重载第 1 页；结束刷新由分页回调统一处理
    this.loadList();
  },
  onReachBottom: function () {
    if (this.data.filterVisible) return;
    // 页码、互斥与「没有更多」判断都交给公共分页工具
    this.getListPagination().loadMore();
  },
  onUnload: function () {
    if (this._pagination) {
      this._pagination.dispose();
      this._pagination = null;
    }
    ['_enterTimer', '_initialFilterTimer', '_filterEnterTimer', '_filterCloseTimer'].forEach(function (key) {
      if (this[key]) clearTimeout(this[key]);
      this[key] = null;
    }, this);
  },
  syncNavLayout: function () { this.setData(common.getNavLayout()); },
  // 复用认领页的旧 Uselog 迁移方式；身份由服务端会话解析，前端只提交页面与设备信息。
  saveUsedLog: function () {
    var device = { platform: 'miniprogram', width: '', height: '', mobile: '', phone: '', os: '', tablet: '' };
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
      // 与既有页面一致：小程序没有可靠平板判定，保留旧字段并传空值。
    } catch (e) {
      // 设备信息失败仍尝试写日志。
    }
    return this.requestApi(ENDPOINTS.usedlog, Object.assign({ page: USED_LOG_PAGE }, device), TEXTS.usedlogFailed)
      .catch(function (error) {
        if (error && error.discarded) return;
        wx.showToast({ title: TEXTS.usedlogFailed, icon: 'none' });
      });
  },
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
  prepareInitialFilterDialog: function () {
    this._initialFilterPromptActive = true;
    if (!this.data.hasLoaded && !this.data.isLoading) {
      this.setData({ isLoading: true });
    }
  },
  openInitialFilterDialog: function () {
    if (!this._initialFilterPromptActive) return;
    if (this._initialFilterTimer) clearTimeout(this._initialFilterTimer);
    wx.nextTick(function () {
      this._initialFilterTimer = setTimeout(function () {
        this._initialFilterTimer = null;
        if (!this._initialFilterPromptActive) return;
        if (!this.data.filterVisible && !this.data.hasLoaded) this.openFilter();
        else if (this.data.hasLoaded) this._initialFilterPromptActive = false;
      }.bind(this), INITIAL_FILTER_OPEN_DELAY_MS);
    }.bind(this));
  },
  loadOptions: function () {
    var self = this;
    return self.requestApi(ENDPOINTS.options, {}, TEXTS.optionsFailed).then(function (result) {
      var data = result.data || {};
      self.setData({
        departmentOptions: normalizeOptions(data.departmentOptions || data.DepartmentOptions, DEFAULT_OPTIONS.departmentOptions),
        typeOptions: normalizeOptions(data.typeOptions || data.TypeOptions, DEFAULT_OPTIONS.typeOptions),
        wayOptions: normalizeOptions(data.wayOptions || data.WayOptions, DEFAULT_OPTIONS.wayOptions),
        workerOptions: normalizeOptions(data.workerOptions || data.WorkerOptions, DEFAULT_OPTIONS.workerOptions),
        adultOptions: normalizeStatusOptions(data.adultOptions || data.AdultOptions)
      });
    }).catch(function (error) { wx.showToast({ title: (error && error.message) || TEXTS.optionsFailed, icon: 'none' }); });
  },
  restoreDefaultList: function () { return this.loadList({ mode: 'default', filters: {} }); },
  loadListAfterInitialSkeleton: function (loadFn) {
    if (typeof loadFn !== 'function') return;
    if (this.data.isLoading && !this.data.hasLoaded) {
      this.setData({ isLoading: false }, function () { loadFn.call(this); }.bind(this));
      return;
    }
    loadFn.call(this);
  },

  // ─── 列表分页：接入 utils/pagination.js（见 docs/pagination-component-guidelines.md）──────
  getListPagination: function () {
    if (!this._pagination) {
      this._pagination = createPagination({
        pageSize: DEFAULT_PAGE_SIZE,
        fetchPage: (request) => this.fetchListPage(request),
        onChange: (state, event) => this.applyListPagination(state, event)
      });
    }
    return this._pagination;
  },

  loadList: function (query, meta) {
    // query 快照含 mode 与整套筛选条件；缺省沿用最近一次已提交查询
    var nextQuery = query || this._appliedQuery || { mode: 'default', filters: {} };
    this._appliedQuery = {
      mode: nextQuery.mode === 'search' ? 'search' : 'default',
      filters: Object.assign({}, nextQuery.filters || {})
    };
    return this.getListPagination().reload(this._appliedQuery, meta || {});
  },

  retryList: function () {
    return this.getListPagination().retry();
  },

  fetchListPage: function (request) {
    var self = this;
    var query = request.query || {};
    var payload = {
      mode: query.mode === 'search' ? 'search' : 'default',
      filters: Object.assign({}, query.filters || {}),
      pageNo: request.pageNo,
      pageSize: request.pageSize
    };
    return self.requestApi(ENDPOINTS.list, payload, TEXTS.loadFailed).then(function (result) {
      var data = result.data || {};
      // 卡片兜底 id 使用全局已加载数量，避免追加页与首页重复
      var list = decorateList(data.list || data.List || [], request.loadedCount);
      var pageNo = Number(data.pageNo || data.PageNo) || request.pageNo;
      var pageSize = Number(data.pageSize || data.PageSize) || request.pageSize;
      var totalCount = Number(data.totalCount || data.TotalCount);
      if (!Number.isFinite(totalCount) || totalCount < request.loadedCount + list.length) totalCount = request.loadedCount + list.length;
      return {
        list: list,
        pageNo: pageNo,
        pageSize: pageSize,
        totalCount: totalCount,
        hasMore: typeof data.hasMore === 'boolean' ? data.hasMore : (typeof data.HasMore === 'boolean' ? data.HasMore : pageNo * pageSize < totalCount)
      };
    });
  },

  applyListPagination: function (state, event) {
    var listLoadState = 'hidden';
    if (state.list.length && !state.isLoading) {
      if (state.isLoadingMore) listLoadState = 'loading';
      else if (state.errorPhase === 'more') listLoadState = 'error';
      else if (!state.hasMore) listLoadState = 'finished';
    }

    var loadingData = {
      isLoading: state.isLoading,
      hasListError: state.errorPhase === 'reload',
      listLoadState: listLoadState
    };

    if (event.type === 'start') {
      // 新查询期间先撤掉上一轮的超量提示，避免与尚未返回的结果不符
      this.setData(event.append ? loadingData : Object.assign({}, loadingData, { showManyResultTip: false }));
      return;
    }

    if (event.type === 'discarded') {
      this.setData(loadingData);
      return;
    }

    var query = event.query || {};
    var nextData = Object.assign({}, loadingData, {
      listData: state.list,
      totalCount: state.totalCount,
      summaryText: buildSummaryText(state.totalCount),
      appliedFilterSummary: state.errorPhase === 'reload' ? '' : buildFilterSummary(query),
      resultTitle: query.mode === 'search' ? TEXTS.searchResultTitle : TEXTS.resultTitle,
      hasLoaded: state.hasLoaded,
      // 旧页超过 100 条 alert 提醒收窄条件；分页展示后改为标题卡片下的常驻提示气泡
      showManyResultTip: state.errorPhase !== 'reload' && state.totalCount > MANY_RESULT_THRESHOLD
    });
    this.setData(nextData);

    // 追加页不重播卡片入场动画
    if (!event.append) this.triggerEnter();

    if (event.type === 'success' && !event.append && event.meta && event.meta.fromFilter) {
      wx.showToast({ title: TEXTS.filterApplied, icon: 'none' });
    }

    if (event.type === 'error') {
      wx.showToast({ title: (state.error && state.error.message) || TEXTS.loadFailed, icon: 'none' });
    }

    // 仅有效请求的结束事件在此结束下拉刷新提示（start 已提前 return）
    wx.stopPullDownRefresh();
  },
  collectFilters: function () {
    return {
      keyword: normalizeString(this.data.filterKeyword),
      department: getSelected(this.data.departmentOptions, this.data.filterDepartment),
      PAID: normalizeString(this.data.filterPaid),
      cargo: normalizeString(this.data.filterCargo),
      applyType: getSelected(this.data.typeOptions, this.data.filterType),
      applyWay: getSelected(this.data.wayOptions, this.data.filterWay),
      dateFrom: normalizeString(this.data.filterDateFrom),
      dateTo: normalizeString(this.data.filterDateTo),
      worker: getSelected(this.data.workerOptions, this.data.filterWorker),
      adult: getSelectedStatus(this.data.adultOptions, this.data.filterAdult)
    };
  },
  submitFilter: function () {
    var self = this;
    var filters = self.collectFilters();
    self._initialFilterPromptActive = false;
    self.closeFilter();
    self.loadListAfterInitialSkeleton(function () {
      // 成功提示由分页回调按 meta.fromFilter 发出
      self.loadList({ mode: 'search', filters: filters }, { fromFilter: true });
    });
  },
  resetFilter: function () {
    this.setData({ filterKeyword: '', filterDepartment: 0, filterPaid: '', filterCargo: '', filterType: 0, filterWay: 0, filterDateFrom: '', filterDateTo: '', filterWorker: 0, filterAdult: 0 });
  },
  runDefaultFilterQuery: function () {
    var self = this;
    self.resetFilter();
    self._initialFilterPromptActive = false;
    self.closeFilter();
    self.loadListAfterInitialSkeleton(function () {
      self.restoreDefaultList();
    });
  },
  openFilter: function () {
    this.openDrawer('filter');
  },

  closeFilter: function () {
    this.closeDrawer('filter');
  },

  openDrawer: function (prefix, extraData) {
    var visibleKey = prefix + 'Visible';
    var enteredKey = prefix + 'Entered';
    var panelKey = prefix + 'PanelStyle';
    var backdropKey = prefix + 'BackdropStyle';
    var enterTimerKey = '_' + prefix + 'EnterTimer';
    var closeTimerKey = '_' + prefix + 'CloseTimer';
    var next = {};
    if (this[closeTimerKey]) clearTimeout(this[closeTimerKey]);
    if (this[enterTimerKey]) clearTimeout(this[enterTimerKey]);
    next[visibleKey] = true;
    next[enteredKey] = false;
    next[panelKey] = buildDrawerPanelStyle('100%', DRAWER_PANEL_TRANSITION);
    next[backdropKey] = buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION);
    this.setData(Object.assign(next, extraData || {}));
    this[enterTimerKey] = setTimeout(function () {
      var data = {};
      this[enterTimerKey] = null;
      data[enteredKey] = true;
      data[panelKey] = buildDrawerPanelStyle('0px', DRAWER_PANEL_TRANSITION);
      data[backdropKey] = buildDrawerBackdropStyle(1, DRAWER_BACKDROP_TRANSITION);
      this.setData(data);
    }.bind(this), DRAWER_OPEN_DELAY_MS);
  },

  closeDrawer: function (prefix) {
    var visibleKey = prefix + 'Visible';
    var enteredKey = prefix + 'Entered';
    var panelKey = prefix + 'PanelStyle';
    var backdropKey = prefix + 'BackdropStyle';
    var enterTimerKey = '_' + prefix + 'EnterTimer';
    var closeTimerKey = '_' + prefix + 'CloseTimer';
    var next = {};
    if (!this.data[visibleKey]) return;
    if (this[enterTimerKey]) clearTimeout(this[enterTimerKey]);
    this.resetDrawerDragState(prefix);
    next[enteredKey] = false;
    next[panelKey] = buildDrawerPanelStyle('100%', DRAWER_PANEL_TRANSITION);
    next[backdropKey] = buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION);
    this.setData(next);
    this[closeTimerKey] = setTimeout(function () {
      var data = {};
      this[closeTimerKey] = null;
      data[visibleKey] = false;
      this.setData(data, function () {
        if (prefix === 'filter' && this._initialFilterPromptActive && !this.data.hasLoaded && this.loadListAfterInitialSkeleton && this.restoreDefaultList) {
          this._initialFilterPromptActive = false;
          this.loadListAfterInitialSkeleton(function () {
            this.restoreDefaultList().catch(function () {});
          });
        }
      }.bind(this));
    }.bind(this), DRAWER_ANIMATION_MS);
  },

  resetDrawerDragState: function (prefix) {
    this['_' + prefix + 'TouchStartX'] = 0;
    this['_' + prefix + 'TouchStartY'] = 0;
    this['_' + prefix + 'DragOffset'] = 0;
    this['_' + prefix + 'Dragging'] = false;
  },

  setDrawerVisualState: function (prefix, translateY, panelTransition, backdropProgress, backdropTransition) {
    var data = {};
    data[prefix + 'PanelStyle'] = buildDrawerPanelStyle(translateY, panelTransition);
    data[prefix + 'BackdropStyle'] = buildDrawerBackdropStyle(backdropProgress, backdropTransition);
    this.setData(data);
  },

  handleDrawerTouchStart: function (e) {
    var prefix = normalizeString(e.currentTarget.dataset.drawer);
    var touch = e && e.touches && e.touches[0];
    if (!prefix || !touch) return;
    this['_' + prefix + 'TouchStartX'] = Number(touch.clientX) || 0;
    this['_' + prefix + 'TouchStartY'] = Number(touch.clientY) || 0;
    this['_' + prefix + 'DragOffset'] = 0;
    this['_' + prefix + 'Dragging'] = true;
    this.setDrawerVisualState(prefix, '0px', 'none', 1, 'none');
  },

  handleDrawerTouchMove: function (e) {
    var prefix = normalizeString(e.currentTarget.dataset.drawer);
    var touch = e && e.touches && e.touches[0];
    if (!prefix || !this['_' + prefix + 'Dragging'] || !touch) return;
    var deltaY = (Number(touch.clientY) || 0) - this['_' + prefix + 'TouchStartY'];
    var offset = Math.max(0, deltaY);
    this['_' + prefix + 'DragOffset'] = offset;
    this.setDrawerVisualState(prefix, offset, 'none', getDrawerBackdropProgress(offset), 'none');
  },

  finishDrawerTouch: function (e) {
    var prefix = normalizeString(e.currentTarget.dataset.drawer);
    var touch = e && e.changedTouches && e.changedTouches[0];
    if (!prefix) return;
    var startX = this['_' + prefix + 'TouchStartX'];
    var startY = this['_' + prefix + 'TouchStartY'];
    var offset = this['_' + prefix + 'DragOffset'] || 0;
    this.resetDrawerDragState(prefix);
    if (!touch || (!startX && !startY)) {
      this.setDrawerVisualState(prefix, '0px', DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      return;
    }
    var deltaX = (Number(touch.clientX) || 0) - startX;
    var deltaY = (Number(touch.clientY) || 0) - startY;
    if (deltaY > DRAWER_CLOSE_THRESHOLD && Math.abs(deltaY) > Math.abs(deltaX) * 1.2) {
      this.closeDrawer(prefix);
      return;
    }
    if (offset > 0) this.setDrawerVisualState(prefix, '0px', DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
  },
  toggleSearchPanel: function () { if (this.data.filterVisible) this.closeFilter(); else this.openFilter(); },
  goAdd: function () { wx.showToast({ title: TEXTS.addPending, icon: 'none' }); },
  onCardTap: function (e) {
    var card = this.data.listData[Number(e.currentTarget.dataset.index)];
    // 按用户确认回到旧 PurchaseClick 契约，普通卡和后端测试卡都只弹出原提示。
    if (card) wx.showModal({ title: '提示', content: TEXTS.detailPending, showCancel: false });
  },
  goBack: function () {
    if (this.data.filterVisible) { this.closeFilter(); return; }
    wx.navigateBack();
  },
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
  onDateChange: function (e) { this.onInput(e); },
  clearFilterInput: function (e) {
    var field = normalizeString(e.currentTarget.dataset.field);
    var data = {};
    if (!field) return;
    data[field] = '';
    this.setData(data);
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

}, {"title":"采购台账","customNavigation":true}));
