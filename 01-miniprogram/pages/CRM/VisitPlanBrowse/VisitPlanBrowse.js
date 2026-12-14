'use strict';

var auth = require('../../../utils/auth');
var avatar = require('../../../utils/avatar');
var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');
var createPagination = require('../../../utils/pagination').createPagination;

var PAGE_TITLE = '本人未结束计划';
var DEFAULT_RESULT_TITLE = '本人未结束计划';
var SEARCH_RESULT_TITLE = '计划查询';
var FILTER_TITLE = '搜索条件';
var REQUEST_TIMEOUT_MS = 15000;
var DEFAULT_ALL_OPTION = 'All';
var DEFAULT_PAGE_SIZE = 20;
var VISIT_PLAN_DETAIL_PAGE = '/pages/Home/BlackboardPending/VisitPlanDetail/VisitPlanDetail';
// 旧页查询到超过 100 条时 alert 提醒收窄条件（VisitPlanBrowse.html:463-466）
var MANY_RESULT_THRESHOLD = 100;
// 旧页右下角 scrollup 回到顶部按钮（VisitPlanBrowse.html:230）；滚动超过该高度显示
var BACK_TOP_THRESHOLD_PX = 400;
// 对齐旧 Uselog Page=location.pathname；小程序记真实 route
var USED_LOG_PAGE = '/pages/CRM/VisitPlanBrowse/VisitPlanBrowse';

var TEXTS = {
  actionAdd: '新增',
  actionSearch: '搜索',
  filterTitle: FILTER_TITLE,
  keywordLabel: '关键字',
  keywordSearchAction: '搜索',
  keywordHint: '关键字检索与下方筛选条件互斥：点这里只按关键字查，点底部「查询」只按筛选条件查',
  keywordPlaceholder: '搜索计划人、用户、设备、目的、阻碍、厂家、地区或 RefNo',
  cardUser: '用户',
  cardModel: '设备',
  cardPlan: '目的',
  cardTime: '计划',
  cardResult: '结果',
  emptyText: '暂无计划记录',
  emptyHint: '当前筛选条件下没有匹配的计划',
  retryHint: '请检查网络后重试',
  retryAction: '重试刷新',
  filterArea: '区域',
  filterRegion: '省份',
  filterBu: 'BU',
  filterProducer: '厂家',
  filterModel: '设备型号',
  filterWorker: '计划人',
  filterStatus: '状态',
  filterCustomerName: '用户名',
  filterRefNo: 'RefNo',
  filterApplyDateFrom: '申请日期 从',
  filterApplyDateTo: '申请日期 至',
  filterScheduleDateFrom: '计划日期 从',
  filterScheduleDateTo: '计划日期 至',
  selectDate: '选择日期',
  reset: '重置',
  submit: '查询',
  inputPlaceholder: '输入关键字',
  defaultSummaryPrefix: '默认显示本人未结束计划，共 ',
  defaultSummarySuffix: ' 条',
  resultSummaryPrefix: '共 ',
  resultSummarySuffix: ' 条计划记录',
  missingApiBaseUrl: '未配置服务地址，请检查登录环境',
  missingSession: '登录状态已失效，请重新登录',
  invalidResponse: '服务返回格式不正确',
  htmlResponse: '服务端返回了错误页面',
  requestFailed: '请求失败',
  loadPageFailed: '加载计划数据失败',
  loadOptionsFailed: '加载筛选条件失败',
  loadListFailed: '加载计划列表失败',
  loadingMore: '加载中...',
  noMoreData: '没有更多了',
  loadMoreFailed: '加载失败，请上拉或点击重试',
  manyResultTip: '查询到记录数超 100 个，为更好浏览，请选择合适条件查询！',
  filterApplied: '已应用搜索条件',
  keywordApplied: '已按关键字检索',
  keywordRequired: '请先输入关键字',
  cardTapPrefix: '计划单号：',
  statusUnknown: '未知',
  statusInProgress: '进行中',
  statusFinished: '结束',
  statusCanceled: '取消',
  tagFinished: '已结束',
  tagCanceled: '已取消',
  dateSeparator: '，',
  modelPlaceholder: '输入设备型号',
  customerPlaceholder: '输入用户名'
};

var STATUS_TONES = {
  '进行中': {
    accent: '#A78BFA',
    tint: 'rgba(109, 40, 217, 0.12)',
    refPillStyle: 'background: rgba(124, 58, 237, 0.14); color: #6D28D9;',
    statusPillStyle: 'background: rgba(109, 40, 217, 0.2); color: #5B21B6;'
  },
  '结束': {
    accent: '#86EFAC',
    tint: 'rgba(34, 197, 94, 0.08)',
    refPillStyle: 'background: rgba(34, 197, 94, 0.12); color: #15803D;',
    statusPillStyle: 'background: rgba(34, 197, 94, 0.18); color: #166534;'
  },
  '取消': {
    accent: '#FCD34D',
    tint: 'rgba(245, 158, 11, 0.08)',
    refPillStyle: 'background: rgba(245, 158, 11, 0.12); color: #B45309;',
    statusPillStyle: 'background: rgba(245, 158, 11, 0.18); color: #92400E;'
  },
  default: {
    accent: '#D1D5DB',
    tint: 'rgba(148, 163, 184, 0.08)',
    refPillStyle: 'background: rgba(148, 163, 184, 0.14); color: #475569;',
    statusPillStyle: 'background: rgba(148, 163, 184, 0.2); color: #334155;'
  }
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
      windowInfo.screenWidth
      || windowInfo.windowWidth
    ) || 375;
    var statusBarHeight = Number(
      windowInfo.statusBarHeight
      || appBaseInfo.statusBarHeight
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

function normalizeSingleLineText(value) {
  return normalizeString(value)
    .replace(/&nbsp;/gi, ' ')
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<\/div>/gi, ' ')
    .replace(/<\/p>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&amp;/gi, '&')
    .replace(/[\r\n]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizePlanStatus(value) {
  var status = normalizeString(value);
  if (!status) {
    return '';
  }
  if (status.indexOf('取消') >= 0) {
    return TEXTS.statusCanceled;
  }
  if (status.indexOf('结束') >= 0) {
    return TEXTS.statusFinished;
  }
  if (status.indexOf('进行') >= 0 || status.indexOf('未结束') >= 0) {
    return TEXTS.statusInProgress;
  }
  return status;
}

function buildStatusTag(planStatus) {
  switch (planStatus) {
    case TEXTS.statusInProgress:
      return TEXTS.statusInProgress;
    case TEXTS.statusFinished:
      return TEXTS.tagFinished;
    case TEXTS.statusCanceled:
      return TEXTS.tagCanceled;
    default:
      return TEXTS.statusUnknown;
  }
}

function getStatusTone(planStatus) {
  var key = normalizeString(planStatus);
  return STATUS_TONES[key] || STATUS_TONES.default;
}

function decorateVisitPlanList(list) {
  return (Array.isArray(list) ? list : []).map(function (item, index) {
    var planStatus = normalizePlanStatus(item.PlanStatus || item.planStatus);
    var normalized = {
      id: normalizeString(item.id || item.Id || ('visit-plan-' + index)),
      RefNo: normalizeString(item.refNo || item.RefNo),
      Recoder: normalizeString(item.recoder || item.Recoder),
      CustomerName: normalizeSingleLineText(item.customerName || item.CustomerName),
      ApparatusModel: normalizeSingleLineText(item.apparatusModel || item.ApparatusModel),
      ScheduleObjective: normalizeSingleLineText(item.scheduleObjective || item.ScheduleObjective),
      ScheduleResult: normalizeSingleLineText(item.scheduleResult || item.ScheduleResult),
      ScheduleDate: normalizeString(item.scheduleDate || item.ScheduleDate),
      PlanStatus: planStatus,
      Area: normalizeString(item.area || item.Area),
      Region: normalizeString(item.region || item.Region),
      BU: normalizeString(item.bu || item.BU),
      Producer: normalizeString(item.producer || item.Producer),
      RecoderDate: normalizeString(item.recoderDate || item.RecoderDate),
      CloseDate: normalizeString(item.closeDate || item.CloseDate)
    };
    var tone = getStatusTone(planStatus);
    var timeParts = [];

    if (normalized.ScheduleDate) {
      timeParts.push(normalized.ScheduleDate);
    }
    if (normalized.RefNo) {
      timeParts.push(normalized.RefNo);
    }

    normalized._statusColor = tone.accent;
    normalized._accentColor = tone.accent;
    normalized._tint = tone.tint;
    normalized._statusTag = buildStatusTag(planStatus);
    normalized._refPillStyle = tone.refPillStyle;
    normalized._statusPillStyle = tone.statusPillStyle;
    normalized._timeText = timeParts.join(TEXTS.dateSeparator);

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

// 申请人下拉：后端已按「部门升序 + 组内姓名」去重排好，这里不再二次去重排序，
// 只把提交值(workerOptions)与展示文案(workerOptionLabels)成对补上 All 并保持下标对齐。
function normalizeWorkerOptions(values, labels) {
  var valueList = [DEFAULT_ALL_OPTION];
  var labelList = [DEFAULT_ALL_OPTION];

  (Array.isArray(values) ? values : []).forEach(function (item, index) {
    var value = normalizeString(item);
    if (!value || value.toLowerCase() === 'all') {
      return;
    }
    var label = Array.isArray(labels) ? normalizeString(labels[index]) : '';
    valueList.push(value);
    labelList.push(label || value);
  });

  return { values: valueList, labels: labelList };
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
  return TEXTS.resultSummaryPrefix + totalCount + ' 条记录';
}

function buildFilterSnapshot(source) {
  var snapshot = source || {};

  return {
    keyword: normalizeString(snapshot.keyword || snapshot.Keyword),
    area: normalizeString(snapshot.area || snapshot.Area) || DEFAULT_ALL_OPTION,
    region: normalizeString(snapshot.region || snapshot.Region) || DEFAULT_ALL_OPTION,
    bu: normalizeString(snapshot.bu || snapshot.Bu) || DEFAULT_ALL_OPTION,
    producer: normalizeString(snapshot.producer || snapshot.Producer) || DEFAULT_ALL_OPTION,
    apparatusModel: normalizeString(snapshot.apparatusModel || snapshot.ApparatusModel) || DEFAULT_ALL_OPTION,
    worker: normalizeString(snapshot.worker || snapshot.Worker) || DEFAULT_ALL_OPTION,
    status: normalizeString(snapshot.status || snapshot.Status) || DEFAULT_ALL_OPTION,
    customerName: normalizeString(snapshot.customerName || snapshot.CustomerName),
    refNo: normalizeString(snapshot.refNo || snapshot.RefNo),
    applyDateFrom: normalizeString(snapshot.applyDateFrom || snapshot.ApplyDateFrom),
    applyDateTo: normalizeString(snapshot.applyDateTo || snapshot.ApplyDateTo),
    scheduleDateFrom: normalizeString(snapshot.scheduleDateFrom || snapshot.ScheduleDateFrom),
    scheduleDateTo: normalizeString(snapshot.scheduleDateTo || snapshot.ScheduleDateTo)
  };
}

function requestVisitPlanApi(path, data) {
  var apiBaseUrl = avatar.getApiBaseUrl();
  var sessionId = auth.getSessionId();
  var url = avatar.joinApiUrl(path, apiBaseUrl);

  if (!apiBaseUrl) {
    return Promise.reject(new Error(TEXTS.missingApiBaseUrl));
  }

  if (!sessionId) {
    return Promise.reject(new Error(TEXTS.missingSession));
  }

  return new Promise(function (resolve, reject) {
    wx.request({
      url: url,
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

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  behaviors: [overlayBackIntercept],

  data: {
    texts: TEXTS,
    skeletonRows: [0, 1, 2],
    pageTitle: PAGE_TITLE,
    resultTitle: DEFAULT_RESULT_TITLE,
    summaryText: buildSummaryText(0),
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    isEntered: false,
    isContentMounted: false,
    isLoading: false,
    hasLoaded: false,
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
    showBackTop: false,
    filterVisible: false,
    filterEntered: false,
    filterKeyword: '',
    filterArea: 0,
    filterRegion: 0,
    filterBU: 0,
    filterProducer: 0,
    filterApparatusModel: 0,
    filterWorker: 0,
    filterStatus: 0,
    filterCustomerName: '',
    filterRefNo: '',
    filterApplyDateFrom: '',
    filterApplyDateTo: '',
    filterScheduleDateFrom: '',
    filterScheduleDateTo: '',
    areaOptions: [DEFAULT_ALL_OPTION],
    regionOptions: [DEFAULT_ALL_OPTION],
    buOptions: [DEFAULT_ALL_OPTION],
    producerOptions: [DEFAULT_ALL_OPTION],
    apparatusModelOptions: [DEFAULT_ALL_OPTION],
    workerOptions: [DEFAULT_ALL_OPTION],
    workerOptionLabels: [DEFAULT_ALL_OPTION],
    statusOptions: [DEFAULT_ALL_OPTION, TEXTS.statusInProgress, TEXTS.statusFinished, TEXTS.statusCanceled],
    // 旧页对 AS 禁用区域、对非 M/AS 禁用申请人；由后端按 Authority 下发
    areaLocked: false,
    workerLocked: false
  },

  onLoad: function () {
    this._activeBrowseMode = 'default';
    this._activeBrowseFilters = {};
    this._activeBrowseTitle = DEFAULT_RESULT_TITLE;
    this._initialFilterSnapshot = null;
    this._pendingSubmitToast = '';
    this.syncNavLayout();
    this.startEnterAnimation();
    this.initializePageData();
  },

  onShow: function () {
    this.syncNavLayout();
  },

  onReachBottom: function () {
    if (this.data.filterVisible) {
      return;
    }
    // 页码、互斥与「没有更多」判断都交给公共分页工具，这里不再自行推算下一页。
    this.getBrowsePagination().loadMore();
  },

  onPageScroll: function (e) {
    var scrollTop = Math.max(0, Number(e && e.scrollTop) || 0);
    var showBackTop = scrollTop > BACK_TOP_THRESHOLD_PX;
    if (showBackTop !== this.data.showBackTop) {
      this.setData({ showBackTop: showBackTop });
    }
  },

  // 回到顶部：对齐旧页 scrollup 按钮（VisitPlanBrowse.html:230）
  scrollToTop: function () {
    wx.pageScrollTo({ scrollTop: 0, duration: 300 });
  },

  onUnload: function () {
    if (this._pagination) {
      this._pagination.dispose();
      this._pagination = null;
    }
    if (this._mountTimer) {
      clearTimeout(this._mountTimer);
      this._mountTimer = null;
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
    this._activeBrowseMode = 'default';
    this._activeBrowseFilters = {};
    this._activeBrowseTitle = DEFAULT_RESULT_TITLE;
    this._initialFilterSnapshot = null;
    this._pendingSubmitToast = '';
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

  startEnterAnimation: function () {
    var self = this;
    self.setData({ isEntered: false, isContentMounted: false });
    self._mountTimer = setTimeout(function () {
      self._mountTimer = null;
      self.setData({ isContentMounted: true });
      self._enterTimer = setTimeout(function () {
        self._enterTimer = null;
        self.setData({ isEntered: true });
      }, 50);
    }, 30);
  },

  initializePageData: function () {
    var self = this;
    // 对齐旧页 document.ready → Uselog()；失败静默，不打断主流程
    self.saveUsedLog();
    Promise.all([
      self.loadSearchOptions({}, { silent: true, useInitialSnapshotSelection: true }),
      self.restoreDefaultList({ silent: true })
    ]).catch(function (error) {
      self.handleRequestError(error, TEXTS.loadPageFailed);
    });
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

    return requestVisitPlanApi('/api/Document/SaveUsedlog', {
      page: USED_LOG_PAGE,
      platform: device.platform,
      width: device.width,
      height: device.height,
      mobile: device.mobile,
      phone: device.phone,
      os: device.os,
      tablet: device.tablet
    }).catch(function () {
      // 旧页 error 会 alert；只读查询页静默失败，避免打扰
    });
  },

  handleRequestError: function (error, fallbackMessage) {
    var message = error && error.message ? error.message : fallbackMessage;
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
      filterCustomerName: nextSnapshot.customerName,
      filterRefNo: nextSnapshot.refNo,
      filterApplyDateFrom: nextSnapshot.applyDateFrom,
      filterApplyDateTo: nextSnapshot.applyDateTo,
      filterScheduleDateFrom: nextSnapshot.scheduleDateFrom,
      filterScheduleDateTo: nextSnapshot.scheduleDateTo
    });

    return self.loadSearchOptions(nextSnapshot, options);
  },

  collectSelectionValues: function () {
    return {
      area: getSelectedOptionValue(this.data.areaOptions, this.data.filterArea),
      region: getSelectedOptionValue(this.data.regionOptions, this.data.filterRegion),
      bu: getSelectedOptionValue(this.data.buOptions, this.data.filterBU),
      producer: getSelectedOptionValue(this.data.producerOptions, this.data.filterProducer),
      apparatusModel: getSelectedOptionValue(this.data.apparatusModelOptions, this.data.filterApparatusModel),
      worker: getSelectedOptionValue(this.data.workerOptions, this.data.filterWorker),
      status: getSelectedOptionValue(this.data.statusOptions, this.data.filterStatus)
    };
  },

  buildCurrentFilterSnapshot: function (overrides) {
    var selections = this.collectSelectionValues();

    return Object.assign({
      keyword: normalizeString(this.data.filterKeyword),
      area: selections.area,
      region: selections.region,
      bu: selections.bu,
      producer: selections.producer,
      apparatusModel: selections.apparatusModel,
      worker: selections.worker,
      status: selections.status,
      customerName: normalizeString(this.data.filterCustomerName),
      refNo: normalizeString(this.data.filterRefNo),
      applyDateFrom: normalizeString(this.data.filterApplyDateFrom),
      applyDateTo: normalizeString(this.data.filterApplyDateTo),
      scheduleDateFrom: normalizeString(this.data.filterScheduleDateFrom),
      scheduleDateTo: normalizeString(this.data.filterScheduleDateTo)
    }, overrides || {});
  },

  loadSearchOptions: function (selection, options) {
    var self = this;
    var opts = options || {};
    var hadInitialSnapshot = !!self._initialFilterSnapshot;
    var values = Object.assign(buildFilterSnapshot(self.getInitialFilterSnapshot()), selection || {});
    var seq = (self._optionsRequestSeq || 0) + 1;

    self._optionsRequestSeq = seq;

    return requestVisitPlanApi('/api/CRM/GetVisitPlanSearchOptions', {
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
      var nextAreaOptions = normalizeOptions(data.areaOptions || data.AreaOptions || [DEFAULT_ALL_OPTION]);
      var nextRegionOptions = normalizeOptions(data.regionOptions || data.RegionOptions || [DEFAULT_ALL_OPTION]);
      var nextBuOptions = normalizeOptions(data.buOptions || data.BuOptions || [DEFAULT_ALL_OPTION]);
      var nextProducerOptions = normalizeOptions(data.producerOptions || data.ProducerOptions || [DEFAULT_ALL_OPTION]);
      var nextApparatusModelOptions = normalizeOptions(data.apparatusModelOptions || data.ApparatusModelOptions || [DEFAULT_ALL_OPTION]);
      var nextWorker = normalizeWorkerOptions(
        data.workerOptions || data.WorkerOptions || [],
        data.workerOptionLabels || data.WorkerOptionLabels || []
      );
      var nextStatusOptions = normalizeOptions(data.statusOptions || data.StatusOptions || [DEFAULT_ALL_OPTION, TEXTS.statusInProgress, TEXTS.statusFinished, TEXTS.statusCanceled]);
      var areaLocked = !!(data.areaLocked || data.AreaLocked);
      var workerLocked = !!(data.workerLocked || data.WorkerLocked);
      // 旧页锁定的下拉恒按本人/本区域提交，不接受界面上的临时改动
      var areaValue = areaLocked ? defaultFilters.area : appliedValues.area;
      var workerValue = workerLocked ? defaultFilters.worker : appliedValues.worker;

      if (!self._initialFilterSnapshot) {
        self._initialFilterSnapshot = defaultFilters;
      }

      self.setData({
        areaOptions: nextAreaOptions,
        regionOptions: nextRegionOptions,
        buOptions: nextBuOptions,
        producerOptions: nextProducerOptions,
        apparatusModelOptions: nextApparatusModelOptions,
        workerOptions: nextWorker.values,
        workerOptionLabels: nextWorker.labels,
        statusOptions: nextStatusOptions,
        areaLocked: areaLocked,
        workerLocked: workerLocked,
        filterArea: findOptionIndex(nextAreaOptions, areaValue),
        filterRegion: findOptionIndex(nextRegionOptions, appliedValues.region),
        filterBU: findOptionIndex(nextBuOptions, appliedValues.bu),
        filterProducer: findOptionIndex(nextProducerOptions, appliedValues.producer),
        filterApparatusModel: findOptionIndex(nextApparatusModelOptions, appliedValues.apparatusModel),
        filterWorker: findOptionIndex(nextWorker.values, workerValue),
        filterStatus: findOptionIndex(nextStatusOptions, appliedValues.status)
      });
    }).catch(function (error) {
      if (!opts.silent) {
        self.handleRequestError(error, TEXTS.loadOptionsFailed);
      }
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
   * mode 对应旧页三个入口：default=进入页面、keyword=顶部关键字、search=搜索面板查询。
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

  retryBrowseList: function () {
    return this.getBrowsePagination().retry();
  },

  fetchBrowsePage: function (request) {
    var query = request.query || {};
    var filters = Object.assign({}, query.filters || {});
    var keyword = normalizeString(filters.keyword || filters.Keyword);

    delete filters.keyword;
    delete filters.Keyword;

    return requestVisitPlanApi('/api/CRM/GetVisitPlanBrowseList', {
      mode: query.mode,
      keyword: keyword,
      filters: filters,
      pageNo: request.pageNo,
      pageSize: request.pageSize
    }).then(function (result) {
      var data = result.data || {};
      var rawList = data.list || data.List || [];
      var responsePageNo = Number(data.pageNo || data.PageNo) || request.pageNo;
      var responsePageSize = Number(data.pageSize || data.PageSize) || request.pageSize;
      var totalCount = Number(data.totalCount || data.TotalCount);
      var list = decorateVisitPlanList(rawList);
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
      isRefreshingList: state.isLoading,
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

    this._activeBrowseMode = query.mode || 'default';
    this._activeBrowseFilters = Object.assign({}, query.filters || {});
    this._activeBrowseTitle = title;

    this.setData(Object.assign({}, loadingData, {
      listData: state.list,
      totalCount: state.totalCount,
      resultTitle: title,
      summaryText: buildSummaryText(state.totalCount),
      pageNo: state.pageNo,
      pageSize: state.pageSize,
      hasMore: state.hasMore,
      hasLoaded: state.hasLoaded,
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

  collectFilters: function () {
    return this.buildCurrentFilterSnapshot();
  },

  goBack: function () {
    if (this.data.filterVisible) {
      this.closeFilter();
      return;
    }
    wx.navigateBack();
  },

  goAdd: function () {
    wx.navigateTo({ url: '/pages/Apply/VisitPlanApply/VisitPlanApply' });
  },

  toggleSearchPanel: function () {
    if (this.data.filterVisible) {
      this.closeFilter();
      return;
    }
    this.openFilter();
  },

  onCardTap: function (e) {
    var dataset = e && e.currentTarget && e.currentTarget.dataset
      ? e.currentTarget.dataset
      : {};
    var refNo = normalizeString(dataset.refno);
    var visitPlanId = normalizeString(dataset.visitplanid);
    var query = [];

    if (!refNo && !visitPlanId) {
      wx.showToast({ title: TEXTS.requestFailed, icon: 'none' });
      return;
    }

    if (refNo) {
      query.push('refNo=' + encodeURIComponent(refNo));
    }
    if (visitPlanId) {
      query.push('visitPlanId=' + encodeURIComponent(visitPlanId));
    }

    wx.navigateTo({
      url: VISIT_PLAN_DETAIL_PAGE + '?source=crm&' + query.join('&')
    });
  },

  openFilter: function () {
    var self = this;
    var initialFilters = self.getInitialFilterSnapshot();
    var activeFilters = self._activeBrowseFilters || {};
    var hasActiveFilters = Object.keys(activeFilters).length > 0;
    // 关键字检索只记录 keyword，其余项要回到默认快照（如状态仍为「进行中」、锁定的区域/申请人），
    // 而结构化查询会记录全部字段并整体覆盖默认值。
    var restoredFilters = hasActiveFilters
      ? Object.assign({}, initialFilters, activeFilters)
      : initialFilters;
    if (self._filterCloseTimer) {
      clearTimeout(self._filterCloseTimer);
      self._filterCloseTimer = null;
    }
    self.applyFilterSnapshot(restoredFilters, {
      silent: true,
      useInitialSnapshotSelection: !hasActiveFilters
    }).catch(function () {});
    self.setData({ filterVisible: true, filterEntered: false });
    self._filterEnterTimer = setTimeout(function () {
      self._filterEnterTimer = null;
      self.setData({ filterEntered: true });
    }, 24);
  },

  closeFilter: function () {
    var self = this;
    if (self._filterEnterTimer) {
      clearTimeout(self._filterEnterTimer);
      self._filterEnterTimer = null;
    }
    self.setData({ filterEntered: false });
    self._filterCloseTimer = setTimeout(function () {
      self._filterCloseTimer = null;
      self.setData({ filterVisible: false });
    }, 320);
  },

  handleFilterTouchStart: function (e) {
    var touch = e && e.touches && e.touches[0];
    if (!touch) {
      return;
    }
    this._filterTouchStartX = Number(touch.clientX) || 0;
    this._filterTouchStartY = Number(touch.clientY) || 0;
  },

  handleFilterTouchEnd: function (e) {
    var touch = e && e.changedTouches && e.changedTouches[0];
    var startX = this._filterTouchStartX;
    var startY = this._filterTouchStartY;

    this._filterTouchStartX = 0;
    this._filterTouchStartY = 0;

    if (!touch || (!startX && !startY)) {
      return;
    }

    var deltaX = (Number(touch.clientX) || 0) - startX;
    var deltaY = (Number(touch.clientY) || 0) - startY;

    if (Math.abs(deltaX) >= 90 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      this.closeFilter();
    }
  },

  updateLinkedFilterOptions: function (dataKey, optionsKey, snapshotKey, index) {
    var nextData = {};
    var overrides = {};

    nextData[dataKey] = index;
    overrides[snapshotKey] = getSelectedOptionValue(this.data[optionsKey], index);

    this.setData(nextData);
    this.loadSearchOptions(this.buildCurrentFilterSnapshot(overrides), { silent: true }).catch(function () {});
  },

  onFilterAreaChange: function (e) {
    // 旧页对 AS 人员禁用区域选择框；锁定时忽略改动
    if (this.data.areaLocked) {
      return;
    }
    this.updateLinkedFilterOptions('filterArea', 'areaOptions', 'area', Number(e.detail.value) || 0);
  },

  onFilterRegionChange: function (e) {
    this.updateLinkedFilterOptions('filterRegion', 'regionOptions', 'region', Number(e.detail.value) || 0);
  },

  onFilterBUChange: function (e) {
    this.updateLinkedFilterOptions('filterBU', 'buOptions', 'bu', Number(e.detail.value) || 0);
  },

  onFilterProducerChange: function (e) {
    this.updateLinkedFilterOptions('filterProducer', 'producerOptions', 'producer', Number(e.detail.value) || 0);
  },

  onFilterApparatusModelChange: function (e) {
    this.setData({ filterApparatusModel: Number(e.detail.value) || 0 });
  },

  onFilterWorkerChange: function (e) {
    // 旧页对非 M/AS 人员禁用申请人选择框并固定本人；锁定时忽略改动，后端同样强制
    if (this.data.workerLocked) {
      return;
    }
    this.setData({ filterWorker: Number(e.detail.value) || 0 });
  },

  onFilterStatusChange: function (e) {
    this.setData({ filterStatus: Number(e.detail.value) || 0 });
  },

  onFilterFieldInput: function (e) {
    var field = e && e.currentTarget && e.currentTarget.dataset
      ? normalizeString(e.currentTarget.dataset.field)
      : '';
    var nextData;

    if (!field) {
      return;
    }

    nextData = {};
    nextData[field] = normalizeString(e.detail.value);
    this.setData(nextData);
  },

  onFilterFieldBlur: function (e) {
    this.onFilterFieldInput(e);
  },

  onKeywordConfirm: function () {
    this.submitKeywordSearch();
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

  onApplyDateFromChange: function (e) {
    this.setData({ filterApplyDateFrom: e.detail.value || '' });
  },

  onApplyDateToChange: function (e) {
    this.setData({ filterApplyDateTo: e.detail.value || '' });
  },

  onScheduleDateFromChange: function (e) {
    this.setData({ filterScheduleDateFrom: e.detail.value || '' });
  },

  onScheduleDateToChange: function (e) {
    this.setData({ filterScheduleDateTo: e.detail.value || '' });
  },

  /**
   * 关键字检索。对齐旧页顶部放大镜 btnsearchclick（VisitPlanBrowse.html:515-523）：
   * 只带角色范围 + 关键词，不读取搜索面板的任何条件；与「查询」互斥。
   */
  submitKeywordSearch: function () {
    var keyword = normalizeString(this.data.filterKeyword);

    if (!keyword) {
      wx.showToast({ title: TEXTS.keywordRequired, icon: 'none' });
      return;
    }

    // 旧页先隐藏搜索视图再查询；成功提示由分页回调发出，失败时不误报成功
    this.closeFilter();
    this._pendingSubmitToast = TEXTS.keywordApplied;
    this.fetchBrowseList('keyword', { keyword: keyword }, SEARCH_RESULT_TITLE);
  },

  /**
   * 结构化查询。对齐旧页 SearchSumbit（VisitPlanBrowse.html:582-660）：
   * 提交面板条件并清空关键词，与关键字检索互斥。
   */
  submitFilter: function () {
    var filters = this.collectFilters();

    filters.keyword = '';
    this.setData({ filterKeyword: '' });

    this.closeFilter();
    this._pendingSubmitToast = TEXTS.filterApplied;
    this.fetchBrowseList('search', filters, SEARCH_RESULT_TITLE);
  },

  resetFilter: function () {
    var self = this;
    self.applyFilterSnapshot(self.getInitialFilterSnapshot(), {
      silent: true,
      useInitialSnapshotSelection: true
    }).catch(function () {});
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

}, {"title":"本人未结束计划","customNavigation":true}));
