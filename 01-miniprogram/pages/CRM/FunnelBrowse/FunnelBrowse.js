'use strict';

var auth = require('../../../utils/auth');
var avatar = require('../../../utils/avatar');
var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');
var createPagination = require('../../../utils/pagination').createPagination;

var PAGE_TITLE = 'F/P';
var DEFAULT_RESULT_TITLE = '最近新增 F/P';
var SEARCH_RESULT_TITLE = 'F/P 查询结果';
var DEFAULT_ALL_OPTION = 'All';
var DETAIL_PAGE = '/pages/CRM/FunnelDetail/FunnelDetail';
var DEFAULT_PAGE_SIZE = 20;
var REQUEST_TIMEOUT_MS = 15000;
var ENTER_DELAY_MS = 80;
var DRAWER_ANIMATION_MS = 320;
var SKELETON_ROWS = [0, 1, 2];
// 旧页查询到超过 100 条时 alert 提醒收窄条件（FunnelBrowse.html:454-497）
var MANY_RESULT_THRESHOLD = 100;
// 对齐旧 Uselog Page=location.pathname；小程序记真实 route
var USED_LOG_PAGE = '/pages/CRM/FunnelBrowse/FunnelBrowse';

var TEXTS = {
  filterTitle: '筛选条件',
  keywordLabel: '关键字',
  keywordSearchAction: '搜索',
  keywordHint: '关键字检索与下方筛选条件互斥：点这里只按关键字查，点底部「查询」只按筛选条件查',
  keywordPlaceholder: '搜索客户、设备、方案',
  cardCustomer: '客户',
  cardModel: '设备',
  cardOwner: '负责人',
  cardSubmit: '提交',
  cardFunnel: 'F/P',
  cardProgress: '进度',
  cardScheme: '方案',
  emptyText: '暂无 F/P 记录',
  emptyHint: '当前筛选条件下没有匹配的 F/P',
  retryHint: '请检查网络后重试',
  retryAction: '重试刷新',
  filterArea: '区域',
  filterRegion: '省份',
  filterBu: 'BU',
  filterProducer: '厂家',
  // 以下标签对齐旧页搜索面板（FunnelBrowse.html:111-208）（MIG-016）
  filterCustomerName: '用户名称关键字',
  filterModel: '设备型号',
  filterWorker: '责任人',
  filterStatus: '状态',
  filterClass: '重要性',
  filterApplyDateFrom: '提交日期 从',
  filterApplyDateTo: '提交日期 至',
  targetMonth: '预计结单月份',
  selectDate: '选择日期',
  selectMonth: '选择月份',
  submit: '查询',
  defaultQuery: '默认查询',
  countPrefix: '共 ',
  countSuffix: ' 条记录',
  loadingMore: '加载中...',
  noMoreData: '没有更多了',
  loadMoreFailed: '加载失败，请上拉或点击重试',
  manyResultTip: '查询到记录数超 100 个，为更好浏览，请选择合适条件查询！',
  filterApplied: '已应用搜索条件',
  keywordApplied: '已按关键字检索',
  keywordRequired: '请先输入关键字',
  requestFailed: '请求失败',
  missingApiBaseUrl: '未配置服务地址',
  missingSession: '登录状态已失效',
  invalidResponse: '服务返回格式不正确',
  htmlResponse: '服务端返回了错误页面',
  loadPageFailed: '加载 F/P 数据失败',
  loadOptionsFailed: '加载筛选条件失败',
  loadListFailed: '加载 F/P 列表失败',
  statusInProgress: '进行中',
  // 旧页状态选项为「完成」（FunnelBrowse.html:176），不是「结束」（MIG-013）
  statusFinished: '完成',
  statusCanceled: '取消'
};

var FUNNEL_TONES = {
  normal: {
    accent: '#06B6D4',
    cardStyle: 'background: linear-gradient(145deg, rgba(236, 254, 255, 0.98) 0%, rgba(255, 255, 255, 0.96) 100%);',
    pillStyle: 'background: rgba(6, 182, 212, 0.16); color: #0E7490;'
  },
  important: {
    accent: '#22C55E',
    cardStyle: 'background: linear-gradient(145deg, rgba(240, 253, 244, 0.98) 0%, rgba(255, 255, 255, 0.96) 100%);',
    pillStyle: 'background: rgba(34, 197, 94, 0.16); color: #15803D;'
  },
  urgent: {
    accent: '#EC4899',
    cardStyle: 'background: linear-gradient(145deg, rgba(253, 242, 248, 0.98) 0%, rgba(255, 255, 255, 0.96) 100%);',
    pillStyle: 'background: rgba(236, 72, 153, 0.16); color: #BE185D;'
  },
  default: {
    accent: '#CBD5E1',
    cardStyle: 'background: #FFFFFF;',
    pillStyle: 'background: rgba(148, 163, 184, 0.14); color: #475569;'
  }
};

function normalizeString(value) {
  return String(value == null ? '' : value).trim();
}

function compactJoin(parts, separator) {
  return (Array.isArray(parts) ? parts : [])
    .map(normalizeString)
    .filter(Boolean)
    .join(separator || '__');
}

function normalizeTargetMonth(value) {
  var text = normalizeString(value);
  return text.length >= 7 ? text.substring(0, 7) : text;
}

function normalizeFunnelStatus(value) {
  var status = normalizeString(value);
  if (status.indexOf('进行') >= 0) return TEXTS.statusInProgress;
  if (status.indexOf('完成') >= 0 || status.indexOf('结束') >= 0) return TEXTS.statusFinished;
  if (status.indexOf('取消') >= 0) return TEXTS.statusCanceled;
  return status;
}

function getFunnelTone(status, itemClass) {
  if (normalizeFunnelStatus(status) !== TEXTS.statusInProgress) return FUNNEL_TONES.default;
  var normalizedClass = normalizeString(itemClass);
  if (normalizedClass.indexOf('紧急') >= 0) return FUNNEL_TONES.urgent;
  if (normalizedClass.indexOf('重要') >= 0) return FUNNEL_TONES.important;
  if (normalizedClass.indexOf('一般') >= 0) return FUNNEL_TONES.normal;
  return FUNNEL_TONES.default;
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

// 责任人下拉：后端已按「部门升序 + 组内姓名」去重排好，这里不再二次去重排序，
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
  var normalized = normalizeString(value);
  var index = (options || []).findIndex(function (item) { return normalizeString(item) === normalized; });
  return index >= 0 ? index : 0;
}

function getSelectedOptionValue(options, index) {
  var list = Array.isArray(options) && options.length ? options : [DEFAULT_ALL_OPTION];
  return normalizeString(list[index]) || DEFAULT_ALL_OPTION;
}

function buildSummaryText(totalCount) {
  return TEXTS.countPrefix + totalCount + TEXTS.countSuffix;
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
    itemClass: normalizeString(snapshot.itemClass || snapshot.ItemClass) || DEFAULT_ALL_OPTION,
    customerName: normalizeString(snapshot.customerName || snapshot.CustomerName),
    applyDateFrom: normalizeString(snapshot.applyDateFrom || snapshot.ApplyDateFrom),
    applyDateTo: normalizeString(snapshot.applyDateTo || snapshot.ApplyDateTo),
    targetMonth: normalizeString(snapshot.targetMonth || snapshot.TargetMonth)
  };
}

function buildFunnelDetailUrl(item) {
  var source = item || {};
  var query = [
    'pipelineId=' + encodeURIComponent(normalizeString(source.PipelineId || source.pipelineId || source.id)),
    'sApparatusId=' + encodeURIComponent(normalizeString(source.SApparatusId || source.sApparatusId))
  ];
  return DETAIL_PAGE + '?' + query.join('&');
}

function requestFunnelApi(path, data) {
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

function decorateFunnelList(list) {
  return (Array.isArray(list) ? list : []).map(function (item, index) {
    var status = normalizeFunnelStatus(item.status || item.Status);
    var itemClass = normalizeString(item.itemClass || item.ItemClass || item.class || item.Class);
    var targetMonth = normalizeTargetMonth(item.targetMonth || item.TargetMonth || item.mC_Target_Month1 || item.MC_Target_Month1 || item.mC_Target_Month || item.MC_Target_Month);
    var benefit = normalizeString(item.benefit || item.Benefit);
    var tone = getFunnelTone(status, itemClass);
    var normalized = {
      id: normalizeString(item.pipelineId || item.PipelineId || item.simensPipelineId || item.SIMENSPipeline_id || item.id || item.Id || ('funnel-' + index)),
      PipelineId: normalizeString(item.pipelineId || item.PipelineId || item.simensPipelineId || item.SIMENSPipeline_id),
      SApparatusId: normalizeString(item.sApparatusId || item.SApparatusId),
      CustomerName: normalizeString(item.customerName || item.CustomerName),
      Producer: normalizeString(item.producer || item.Producer),
      Type: normalizeString(item.type || item.Type || item.TYPE),
      ApparatusModel: normalizeString(item.apparatusModel || item.ApparatusModel),
      Recoder: normalizeString(item.recoder || item.Recoder),
      RecoderDate: normalizeString(item.recoderDate || item.RecoderDate || item.recoderDate1 || item.RecoderDate1),
      ItemClass: itemClass,
      Status: status,
      ProgressShort: normalizeString(item.progressShort || item.ProgressShort),
      TargetMonth: targetMonth,
      Benefit: benefit,
      Scheme: normalizeString(item.scheme || item.Scheme || item.scheme1 || item.Scheme1)
    };
    normalized._accentStyle = 'background: ' + tone.accent + ';';
    normalized._cardMainStyle = tone.cardStyle;
    normalized._refPillStyle = tone.pillStyle;
    normalized._deviceText = compactJoin([normalized.Producer, normalized.Type, normalized.ApparatusModel]);
    normalized._submitText = compactJoin([normalized.Recoder, normalized.RecoderDate, normalized.ItemClass, normalized.Status]);
    normalized._fpText = compactJoin([normalized.TargetMonth, benefit ? benefit + '元' : '', normalized.ProgressShort]);
    normalized._timeText = compactJoin([normalized.Status, normalized.TargetMonth], ' / ');
    return normalized;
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
    filterClass: 0,
    filterCustomerName: '',
    filterApplyDateFrom: '',
    filterApplyDateTo: '',
    filterTargetMonth: '',
    areaOptions: [DEFAULT_ALL_OPTION],
    regionOptions: [DEFAULT_ALL_OPTION],
    buOptions: [DEFAULT_ALL_OPTION],
    producerOptions: [DEFAULT_ALL_OPTION],
    apparatusModelOptions: [DEFAULT_ALL_OPTION],
    workerOptions: [DEFAULT_ALL_OPTION],
    workerOptionLabels: [DEFAULT_ALL_OPTION],
    statusOptions: [DEFAULT_ALL_OPTION, TEXTS.statusFinished, TEXTS.statusInProgress, TEXTS.statusCanceled],
    classOptions: [DEFAULT_ALL_OPTION, '紧急', '重要', '一般'],
    // 旧页对 AS 禁用区域、对非 M/AS 禁用责任人；由后端按 Authority 下发
    areaLocked: false,
    workerLocked: false
  },

  onLoad: function () {
    this._activeBrowseMode = 'default';
    this._activeBrowseFilters = {};
    this._activeBrowseTitle = DEFAULT_RESULT_TITLE;
    this._initialFilterSnapshot = null;
    this._pendingSubmitToast = '';
    this._optionsRequestSeq = 0;
    this.syncNavLayout();
    this.initializePageData();
  },

  onShow: function () {
    this.syncNavLayout();
  },

  onUnload: function () {
    if (this._pagination) {
      this._pagination.dispose();
      this._pagination = null;
    }
    [this._enterTimer, this._filterEnterTimer, this._filterCloseTimer].forEach(function (timer) {
      if (timer) clearTimeout(timer);
    });
    this._optionsRequestSeq = 0;
    this._activeBrowseMode = 'default';
    this._activeBrowseFilters = {};
    this._activeBrowseTitle = DEFAULT_RESULT_TITLE;
    this._initialFilterSnapshot = null;
    this._pendingSubmitToast = '';
  },

  onReachBottom: function () {
    if (this.data.filterVisible) return;
    // 页码、互斥与「没有更多」判断都交给公共分页工具，这里不再自行推算下一页。
    this.getBrowsePagination().loadMore();
  },

  onPageScroll: function (e) {
    this._pageScrollTop = e && typeof e.scrollTop === 'number' ? e.scrollTop : 0;
  },

  syncNavLayout: function () {
    this.setData(getNavLayout());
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

  initializePageData: function () {
    var self = this;
    // 对齐旧页 document.ready → Uselog()；失败静默，不打断主流程（MIG-015）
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

    return requestFunnelApi('/api/Document/SaveUsedlog', {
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

  getInitialFilterSnapshot: function () {
    return buildFilterSnapshot(this._initialFilterSnapshot);
  },

  applyFilterSnapshot: function (snapshot, options) {
    var next = buildFilterSnapshot(snapshot);
    this.setData({
      filterKeyword: next.keyword,
      filterCustomerName: next.customerName,
      filterApplyDateFrom: next.applyDateFrom,
      filterApplyDateTo: next.applyDateTo,
      filterTargetMonth: next.targetMonth
    });
    return this.loadSearchOptions(next, options);
  },

  collectSelectionValues: function () {
    return {
      area: getSelectedOptionValue(this.data.areaOptions, this.data.filterArea),
      region: getSelectedOptionValue(this.data.regionOptions, this.data.filterRegion),
      bu: getSelectedOptionValue(this.data.buOptions, this.data.filterBU),
      producer: getSelectedOptionValue(this.data.producerOptions, this.data.filterProducer),
      apparatusModel: getSelectedOptionValue(this.data.apparatusModelOptions, this.data.filterApparatusModel),
      worker: getSelectedOptionValue(this.data.workerOptions, this.data.filterWorker),
      status: getSelectedOptionValue(this.data.statusOptions, this.data.filterStatus),
      itemClass: getSelectedOptionValue(this.data.classOptions, this.data.filterClass)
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
      itemClass: selections.itemClass,
      customerName: normalizeString(this.data.filterCustomerName),
      applyDateFrom: normalizeString(this.data.filterApplyDateFrom),
      applyDateTo: normalizeString(this.data.filterApplyDateTo),
      targetMonth: normalizeString(this.data.filterTargetMonth)
    }, overrides || {});
  },

  collectFilters: function () {
    return this.buildCurrentFilterSnapshot();
  },

  loadSearchOptions: function (selection, options) {
    var self = this;
    var opts = options || {};
    var hadInitialSnapshot = !!self._initialFilterSnapshot;
    var values = Object.assign(self.getInitialFilterSnapshot(), selection || {});
    var seq = (self._optionsRequestSeq || 0) + 1;
    self._optionsRequestSeq = seq;

    return requestFunnelApi('/api/CRM/GetFunnelSearchOptions', {
      area: values.area,
      region: values.region,
      bu: values.bu,
      producer: values.producer
    }).then(function (result) {
      if (seq !== self._optionsRequestSeq) return;

      var data = result.data || {};
      var defaultFilters = buildFilterSnapshot(data.defaultFilters || data.DefaultFilters);
      var applied = opts.useInitialSnapshotSelection && !hadInitialSnapshot ? defaultFilters : values;
      if (!self._initialFilterSnapshot) self._initialFilterSnapshot = defaultFilters;

      var areaOptions = normalizeOptions(data.areaOptions || data.AreaOptions);
      var regionOptions = normalizeOptions(data.regionOptions || data.RegionOptions);
      var buOptions = normalizeOptions(data.buOptions || data.BuOptions);
      var producerOptions = normalizeOptions(data.producerOptions || data.ProducerOptions);
      var apparatusModelOptions = normalizeOptions(data.apparatusModelOptions || data.ApparatusModelOptions);
      var nextWorker = normalizeWorkerOptions(
        data.workerOptions || data.WorkerOptions || [],
        data.workerOptionLabels || data.WorkerOptionLabels || []
      );
      var statusOptions = normalizeOptions(data.statusOptions || data.StatusOptions || [TEXTS.statusFinished, TEXTS.statusInProgress, TEXTS.statusCanceled]);
      var classOptions = normalizeOptions(data.classOptions || data.ClassOptions || ['紧急', '重要', '一般']);
      var areaLocked = !!(data.areaLocked || data.AreaLocked);
      var workerLocked = !!(data.workerLocked || data.WorkerLocked);
      // 旧页锁定的下拉恒按本区域/本人提交，不接受界面上的临时改动
      var areaValue = areaLocked ? defaultFilters.area : applied.area;
      var workerValue = workerLocked ? defaultFilters.worker : applied.worker;

      self.setData({
        areaOptions: areaOptions,
        regionOptions: regionOptions,
        buOptions: buOptions,
        producerOptions: producerOptions,
        apparatusModelOptions: apparatusModelOptions,
        workerOptions: nextWorker.values,
        workerOptionLabels: nextWorker.labels,
        statusOptions: statusOptions,
        classOptions: classOptions,
        areaLocked: areaLocked,
        workerLocked: workerLocked,
        filterArea: findOptionIndex(areaOptions, areaValue),
        filterRegion: findOptionIndex(regionOptions, applied.region),
        filterBU: findOptionIndex(buOptions, applied.bu),
        filterProducer: findOptionIndex(producerOptions, applied.producer),
        filterApparatusModel: findOptionIndex(apparatusModelOptions, applied.apparatusModel),
        filterWorker: findOptionIndex(nextWorker.values, workerValue),
        filterStatus: findOptionIndex(statusOptions, applied.status),
        filterClass: findOptionIndex(classOptions, applied.itemClass)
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

    return requestFunnelApi('/api/CRM/GetFunnelBrowseList', {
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
      var list = decorateFunnelList(rawList);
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

    // 首屏成功或失败都要放行入场动画，否则空态/失败态不可见
    if (!this.data.hasLoaded) this.triggerContentEnter();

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
    var initialFilters = self.getInitialFilterSnapshot();
    var activeFilters = self._activeBrowseFilters || {};
    var hasActiveFilters = Object.keys(activeFilters).length > 0;
    // 关键字检索只记录 keyword，其余项要回到默认快照（如状态仍为「进行中」、锁定的区域/责任人），
    // 而结构化查询会记录全部字段并整体覆盖默认值。（MIG-004）
    var restoredFilters = hasActiveFilters
      ? Object.assign({}, initialFilters, activeFilters)
      : initialFilters;
    if (self._filterCloseTimer) clearTimeout(self._filterCloseTimer);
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
    if (self._filterEnterTimer) clearTimeout(self._filterEnterTimer);
    self.setData({ filterEntered: false });
    self._filterCloseTimer = setTimeout(function () {
      self._filterCloseTimer = null;
      self.setData({ filterVisible: false });
    }, DRAWER_ANIMATION_MS);
  },

  handleFilterTouchStart: function (e) {
    var touch = e && e.touches && e.touches[0];
    if (!touch) return;
    this._filterTouchStartX = Number(touch.clientX) || 0;
    this._filterTouchStartY = Number(touch.clientY) || 0;
  },

  handleFilterTouchEnd: function (e) {
    var touch = e && e.changedTouches && e.changedTouches[0];
    var startX = this._filterTouchStartX;
    var startY = this._filterTouchStartY;

    this._filterTouchStartX = 0;
    this._filterTouchStartY = 0;

    if (!touch || (!startX && !startY)) return;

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
    if (this.data.areaLocked) return;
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
    // 旧页对非 M/AS 人员禁用责任人选择框并固定本人；锁定时忽略改动，后端同样强制
    if (this.data.workerLocked) return;
    this.setData({ filterWorker: Number(e.detail.value) || 0 });
  },

  onFilterStatusChange: function (e) {
    this.setData({ filterStatus: Number(e.detail.value) || 0 });
  },

  onFilterClassChange: function (e) {
    this.setData({ filterClass: Number(e.detail.value) || 0 });
  },

  onApplyDateFromChange: function (e) {
    this.setData({ filterApplyDateFrom: e.detail.value || '' });
  },

  onApplyDateToChange: function (e) {
    this.setData({ filterApplyDateTo: e.detail.value || '' });
  },

  onTargetMonthChange: function (e) {
    this.setData({ filterTargetMonth: e.detail.value || '' });
  },

  onFilterFieldInput: function (e) {
    var field = normalizeString(e.currentTarget && e.currentTarget.dataset ? e.currentTarget.dataset.field : '');
    if (!field) return;
    var nextData = {};
    nextData[field] = normalizeString(e.detail.value);
    this.setData(nextData);
  },

  onFilterFieldBlur: function (e) {
    this.onFilterFieldInput(e);
  },

  clearFilterInput: function (e) {
    var field = normalizeString(e.currentTarget && e.currentTarget.dataset ? e.currentTarget.dataset.field : '');
    if (!field) return;
    var nextData = {};
    nextData[field] = '';
    this.setData(nextData);
  },

  onKeywordConfirm: function () {
    this.submitKeywordSearch();
  },

  /**
   * 关键字检索。对齐旧页顶部放大镜 btnsearchclick（FunnelBrowse.html:545-558）：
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
   * 结构化查询。对齐旧页 SearchSumbit（FunnelBrowse.html:737-808）：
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

  runDefaultFilterQuery: function () {
    this.closeFilter();
    this.fetchBrowseList('default', {}, DEFAULT_RESULT_TITLE);
  },

  onCardTap: function (e) {
    var index = Number(e.currentTarget.dataset.index);
    var item = this.data.listData[index];
    if (!item) return;
    wx.navigateTo({ url: buildFunnelDetailUrl(item) });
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
  }

}, {"title":"F/P","customNavigation":true}));
