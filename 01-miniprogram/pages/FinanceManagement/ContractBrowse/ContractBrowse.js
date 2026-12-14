'use strict';

var auth = require('../../../utils/auth');
var avatar = require('../../../utils/avatar');
var createPagination = require('../../../utils/pagination').createPagination;
var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

var PAGE_TITLE = '合同台账';
var DEFAULT_RESULT_TITLE = '合同查询';
var SEARCH_RESULT_TITLE = '合同查询结果';
var FILTER_TITLE = '合同筛选';
var DETAIL_PAGE = '/pages/FinanceManagement/ContractDetail/ContractDetail';
// 对齐旧页 document.ready → Uselog()（ContractBrowse.html:325）
var USED_LOG_PAGE = '/pages/FinanceManagement/ContractBrowse/ContractBrowse';
var REQUEST_TIMEOUT_MS = 15000;
var ENTER_DELAY_MS = 80;
var DEFAULT_ALL_OPTION = 'All';
var DEFAULT_PAGE_SIZE = 20;
// 旧页查询结果超 100 条时 alert 提醒收窄条件（ContractBrowse.html:493-496）
var MANY_RESULT_THRESHOLD = 100;
var SKELETON_ROWS = [0, 1, 2];
var DRAWER_OPEN_DELAY_MS = 24;
var INITIAL_FILTER_OPEN_DELAY_MS = 420;
var DRAWER_CLOSE_MS = 320;
var DRAWER_REBOUND_MS = 220;
var DRAWER_CLOSE_THRESHOLD = 72;
var DRAWER_PROGRESS_DISTANCE = DRAWER_CLOSE_THRESHOLD * 3;
var DRAWER_PANEL_TRANSITION = 'transform 320ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var DRAWER_REBOUND_TRANSITION = 'transform 220ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var DRAWER_BACKDROP_TRANSITION = 'background 320ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter 320ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var DRAWER_BACKDROP_REBOUND_TRANSITION = 'background 220ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter 220ms cubic-bezier(0.22, 0.61, 0.36, 1)';

var TEXTS = {
  actionAdd: '新增',
  actionSearch: '搜索',
  filterTitle: FILTER_TITLE,
  cardContract: '合同',
  cardDevice: '设备',
  cardSign: '签订',
  cardClass: '分类',
  cardContent: '内容',
  cardSpecial: '特殊',
  cardMemo: '备注',
  cardAudit: '审核',
  emptyText: '暂无合同记录',
  emptyHint: '当前筛选条件下没有匹配的合同',
  keywordLabel: '关键字',
  keywordSearchAction: '搜索',
  keywordHint: '点「搜索」只按关键字查，点底部「查询」只按下方筛选条件查',
  keywordRequired: '请输入关键字查询！',
  keywordApplied: '已按关键字检索',
  keywordPlaceholder: '搜索合同号、客户、设备、内容',
  filterArea: '区域',
  filterProducer: '厂家',
  filterContractId: '合同号',
  filterClass: '合同大类',
  filterCustomerName: '用户',
  filterCompany: '签订公司',
  filterWorker: '签订人',
  filterSignDateFrom: '签订日期 从',
  filterSignDateTo: '签订日期 至',
  filterEndDateFrom: '终止日期 从',
  filterEndDateTo: '终止日期 至',
  filterStatus: '合同状态',
  filterAdult: '审批状态',
  inputContractId: '输入合同号',
  inputCustomerName: '输入用户名',
  selectDate: '选择日期',
  clearDate: '清空',
  loadingOptions: '筛选选项加载中...',
  retryOptions: '重新加载选项',
  defaultQuery: '默认查询',
  submit: '查询',
  close: '关闭',
  countPrefix: '共 ',
  countSuffix: ' 条记录',
  loadPageFailed: '加载合同数据失败',
  loadOptionsFailed: '加载筛选条件失败',
  loadListFailed: '加载合同列表失败',
  requestFailed: '请求失败',
  missingApiBaseUrl: '未配置服务地址，请检查登录环境',
  missingSession: '登录状态已失效，请重新登录',
  invalidResponse: '服务返回格式不正确',
  htmlResponse: '服务端返回了错误页面',
  loadingMore: '加载中...',
  noMoreData: '没有更多了',
  filterApplied: '已应用搜索条件',
  addPending: '合同新增功能完善中......',
  manyResultTip: '查询结果超过100个，为便于浏览，请选择条件，缩小查询范围！',
  retryHint: '请检查网络后重试',
  retryAction: '重试刷新',
  emptyValue: '—'
};

var DEFAULT_OPTION_DATA = {
  areaOptions: [DEFAULT_ALL_OPTION],
  producerOptions: [DEFAULT_ALL_OPTION],
  classOptions: [DEFAULT_ALL_OPTION],
  companyOptions: [DEFAULT_ALL_OPTION],
  workerOptions: [DEFAULT_ALL_OPTION],
  statusOptions: [DEFAULT_ALL_OPTION, '签定中', '正常', '过期', '终止', '作废'],
  adultOptions: [DEFAULT_ALL_OPTION, '未提交', '审批中', '审批同意', '审批不同意']
};

function getNavLayout() {
  var fallback = { statusBarHeight: 20, gap: 6, sideInset: 12, capsuleWidth: 88, capsuleHeight: 32 };
  try {
    var menuBtn = typeof wx.getMenuButtonBoundingClientRect === 'function' ? wx.getMenuButtonBoundingClientRect() : null;
    var windowInfo = typeof wx.getWindowInfo === 'function' ? wx.getWindowInfo() : {};
    var appBaseInfo = typeof wx.getAppBaseInfo === 'function' ? wx.getAppBaseInfo() : {};
    var screenWidth = Number(
      windowInfo.screenWidth
      || windowInfo.windowWidth
    ) || 375;
    var statusBarHeight = Number(
      windowInfo.statusBarHeight
      || appBaseInfo.statusBarHeight
    ) || fallback.statusBarHeight;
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
    var navBarHeightFallback = fallback.statusBarHeight + fallback.gap * 2 + fallback.capsuleHeight;
    var navRowHeightFallback = fallback.gap * 2 + fallback.capsuleHeight;
    return {
      topNavShellStyle: 'padding-top:' + fallback.statusBarHeight + 'px;height:' + navBarHeightFallback + 'px;',
      topNavRowStyle: 'height:' + navRowHeightFallback + 'px;padding:' + fallback.gap + 'px ' + fallback.sideInset + 'px;',
      topNavSideStyle: 'width:' + fallback.capsuleWidth + 'px;height:' + fallback.capsuleHeight + 'px;',
      topNavTitleWrapStyle: 'height:' + fallback.capsuleHeight + 'px;',
      topNavPlaceholderStyle: 'height:' + navBarHeightFallback + 'px;'
    };
  }
}

function normalizeString(value) {
  return String(value == null ? '' : value).trim();
}

function formatAmount(value) {
  var raw = normalizeString(value);
  var num = Number(String(raw).replace(/,/g, ''));
  if (!raw) return '';
  if (!isFinite(num)) return raw;
  return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function getStatusTone(status) {
  var text = normalizeString(status);
  if (text.indexOf('正常') >= 0) return 'normal';
  if (text.indexOf('签') >= 0) return 'pending';
  if (text.indexOf('过期') >= 0 || text.indexOf('终止') >= 0 || text.indexOf('作废') >= 0) return 'muted';
  return 'default';
}

function getStatusPillStyle(tone) {
  if (tone === 'normal') return 'background: rgba(22, 163, 74, 0.14); color: #15803D;';
  if (tone === 'pending') return 'background: rgba(245, 158, 11, 0.16); color: #B45309;';
  if (tone === 'muted') return 'background: rgba(148, 163, 184, 0.18); color: #475569;';
  return 'background: rgba(15, 118, 110, 0.14); color: #0F766E;';
}

function decorateContractList(list, indexOffset) {
  var offset = Number(indexOffset) || 0;
  return (Array.isArray(list) ? list : []).map(function (item, index) {
    // API 实际返回 camelCase 数值；0 是金额，不能用 || 当成字段缺失。
    var amount = formatAmount(Object.prototype.hasOwnProperty.call(item, 'contractAmount1') ? item.contractAmount1 : item.ContractAmount1);
    var contractId = normalizeString(item.contractId || item.ContractId || item.contractID || item.ContractID);
    var normalized = {
      // 卡片兜底 id 追加全局已加载数量，避免追加页与首页重复
      id: normalizeString(item.id || item.Id || ('contract-' + (offset + index))),
      ContractId: contractId,
      CustomerName: normalizeString(item.customerName || item.CustomerName),
      ApparatusModel: normalizeString(item.apparatusModel || item.ApparatusModel),
      Status: normalizeString(item.status || item.Status),
      Class: normalizeString(item.class || item.Class),
      Type: normalizeString(item.type || item.Type),
      PersonInChargeSales: normalizeString(item.personInChargeSales || item.PersonInChargeSales),
      SignedBy: normalizeString(item.signedBy || item.SignedBy),
      SignDate1: normalizeString(item.signDate1 || item.SignDate1),
      BeginDate1: normalizeString(item.beginDate1 || item.BeginDate1),
      EndDate1: normalizeString(item.endDate1 || item.EndDate1),
      Memo1: normalizeString(item.memo1 || item.Memo1),
      Company: normalizeString(item.company || item.Company),
      Adult: normalizeString(item.adult || item.Adult),
      Maintenance1: normalizeString(item.maintenance1 || item.Maintenance1),
      SpecialItem1: normalizeString(item.specialItem1 || item.SpecialItem1),
      ContractAmount1: amount,
      Area: normalizeString(item.area || item.Area),
      Region: normalizeString(item.region || item.Region),
      BU: normalizeString(item.bu || item.BU),
      Producer: normalizeString(item.producer || item.Producer)
    };
    // 视图可能一对多返回相同合同 ID；保留业务 ID 与全部行，单独标识每个展示项。
    normalized._listKey = normalized.id + ':' + (offset + index);
    normalized._contractText = [normalized.Class, normalized.ContractId, amount].filter(Boolean).join('，');
    // 对齐旧页：签订行只显示 Signedby（旧页无负责人回退）
    normalized._signText = [normalized.SignedBy, normalized.SignDate1].filter(Boolean).join('，');
    // 对齐旧页：仅保修类合同显示「分类：Type，Begin~~End」行
    normalized._periodText = normalized.Class === '保修类'
      ? normalized.Type + '，' + normalized.BeginDate1 + '~~' + normalized.EndDate1
      : '';
    normalized._tone = getStatusTone(normalized.Status);
    normalized._refPillStyle = getStatusPillStyle(normalized._tone);
    return normalized;
  });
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
  var index = (options || []).findIndex(function (item) { return normalizeString(item) === normalizedValue; });
  return index >= 0 ? index : 0;
}

function getSelectedOptionValue(options, index) {
  var list = Array.isArray(options) && options.length ? options : [DEFAULT_ALL_OPTION];
  return normalizeString(list[index]) || DEFAULT_ALL_OPTION;
}

function buildSummaryText(totalCount) {
  return TEXTS.countPrefix + totalCount + TEXTS.countSuffix;
}

function normalizeQueryMode(mode) {
  return mode === 'keyword' || mode === 'search' ? mode : 'default';
}

function buildFilterSnapshot(source) {
  var snapshot = source || {};
  return {
    keyword: normalizeString(snapshot.keyword || snapshot.Keyword),
    area: normalizeString(snapshot.area || snapshot.Area) || DEFAULT_ALL_OPTION,
    producer: normalizeString(snapshot.producer || snapshot.Producer) || DEFAULT_ALL_OPTION,
    contractId: normalizeString(snapshot.contractId || snapshot.ContractId),
    className: normalizeString(snapshot.className || snapshot.class || snapshot.Class) || DEFAULT_ALL_OPTION,
    customerName: normalizeString(snapshot.customerName || snapshot.CustomerName),
    company: normalizeString(snapshot.company || snapshot.Company) || DEFAULT_ALL_OPTION,
    worker: normalizeString(snapshot.worker || snapshot.Worker) || DEFAULT_ALL_OPTION,
    signDateFrom: normalizeString(snapshot.signDateFrom || snapshot.SignDateFrom),
    signDateTo: normalizeString(snapshot.signDateTo || snapshot.SignDateTo),
    endDateFrom: normalizeString(snapshot.endDateFrom || snapshot.EndDateFrom),
    endDateTo: normalizeString(snapshot.endDateTo || snapshot.EndDateTo),
    status: normalizeString(snapshot.status || snapshot.Status) || DEFAULT_ALL_OPTION,
    adult: normalizeString(snapshot.adult || snapshot.Adult) || DEFAULT_ALL_OPTION
  };
}

function requestFinanceApi(path, data) {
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
          // 保留原响应，错误回调里按 resultType 走登录失效处理
          var error = new Error(result.msg || TEXTS.requestFailed);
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
    listLoadState: 'hidden',
    hasListError: false,
    showManyResultTip: false,
    filterVisible: false,
    filterEntered: false,
    filterOptionsLoading: false,
    filterOptionsError: false,
    filterPanelStyle: buildDrawerPanelStyle('100%', DRAWER_PANEL_TRANSITION),
    filterBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
    filterKeyword: '',
    filterArea: 0,
    filterProducer: 0,
    filterContractId: '',
    filterClass: 0,
    filterCustomerName: '',
    filterCompany: 0,
    filterWorker: 0,
    filterSignDateFrom: '',
    filterSignDateTo: '',
    filterEndDateFrom: '',
    filterEndDateTo: '',
    filterStatus: 0,
    filterAdult: 0,
    areaOptions: DEFAULT_OPTION_DATA.areaOptions.slice(),
    producerOptions: DEFAULT_OPTION_DATA.producerOptions.slice(),
    classOptions: DEFAULT_OPTION_DATA.classOptions.slice(),
    companyOptions: DEFAULT_OPTION_DATA.companyOptions.slice(),
    workerOptions: DEFAULT_OPTION_DATA.workerOptions.slice(),
    statusOptions: DEFAULT_OPTION_DATA.statusOptions.slice(),
    adultOptions: DEFAULT_OPTION_DATA.adultOptions.slice()
  },

  onLoad: function () {
    this._disposed = false;
    this._initialFilterSnapshot = null;
    this._optionsRequestId = 0;
    this._filterAreaEdited = false;
    this.syncNavLayout();
    this.prepareInitialFilterDialog();
    this.initializePageData();
  },

  onReady: function () {
    this.openInitialFilterDialog();
  },

  onShow: function () {
    this.syncNavLayout();
  },

  onReachBottom: function () {
    if (this.data.filterVisible) return;
    // 页码、互斥与「没有更多」判断都交给公共分页工具
    this.getContractPagination().loadMore();
  },

  onUnload: function () {
    this._disposed = true;
    this._optionsRequestId += 1;
    if (this._pagination) {
      this._pagination.dispose();
      this._pagination = null;
    }
    ['_enterTimer', '_initialFilterTimer', '_filterOpenTimer', '_filterCloseTimer'].forEach(function (key) {
      if (this[key]) clearTimeout(this[key]);
      this[key] = null;
    }, this);
  },

  syncNavLayout: function () {
    var layout = getNavLayout();
    this.setData(layout);
  },

  initializePageData: function () {
    var self = this;
    // 对齐旧页 document.ready → Uselog()；失败静默，不打断主流程
    self.saveUsedLog();
  },

  /**
   * 对齐旧 UntitledTQ.Uselog → tqaj.SaveUsedlog → UsedlogTable（ContractBrowse.html:325）。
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

    return requestFinanceApi('/api/Document/SaveUsedlog', {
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

  triggerContentEnter: function () {
    var self = this;
    if (self._enterTimer) clearTimeout(self._enterTimer);
    self.setData({ isEntered: false });
    self._enterTimer = setTimeout(function () {
      self._enterTimer = null;
      self.setData({ isEntered: true });
    }, ENTER_DELAY_MS);
  },

  handleRequestError: function (error, fallbackMessage) {
    wx.showToast({ title: (error && error.message) || fallbackMessage || TEXTS.requestFailed, icon: 'none' });
  },

  prepareInitialFilterDialog: function () {
    this._initialFilterPromptActive = true;
    if (!this.data.hasLoaded && !this.data.isLoading) {
      this.setData({ isLoading: true });
    }
  },

  openInitialFilterDialog: function () {
    if (!this._initialFilterPromptActive) return;
    if (this._initialFilterTimer) {
      clearTimeout(this._initialFilterTimer);
      this._initialFilterTimer = null;
    }

    wx.nextTick(function () {
      this._initialFilterTimer = setTimeout(function () {
        this._initialFilterTimer = null;
        if (!this._initialFilterPromptActive) return;
        if (!this.data.filterVisible && !this.data.hasLoaded) {
          this.openFilter();
        } else if (this.data.hasLoaded) {
          this._initialFilterPromptActive = false;
        }
      }.bind(this), INITIAL_FILTER_OPEN_DELAY_MS);
    }.bind(this));
  },

  loadSearchOptions: function () {
    var self = this;
    var requestId = ++self._optionsRequestId;
    var isCurrent = function () { return !self._disposed && requestId === self._optionsRequestId && self.data.filterVisible; };
    self.setData({ filterOptionsLoading: true, filterOptionsError: false });
    return requestFinanceApi('/api/FinanceManagement/GetContractSearchOptions', {}).then(function (result) {
      if (!isCurrent()) return;
      var data = result.data || {};
      var defaults = buildFilterSnapshot(data.defaultFilters || data.DefaultFilters);
      var applyDefaultArea = !self._initialFilterSnapshot && !self._filterAreaEdited;
      if (!self._initialFilterSnapshot) self._initialFilterSnapshot = defaults;
      var patch = { filterOptionsLoading: false, filterOptionsError: false };
      // 参考 ReceiptBrowse：按响应到达时的当前值恢复索引，不能覆盖请求期间的编辑。
      [
        ['areaOptions', 'AreaOptions', 'filterArea'],
        ['producerOptions', 'ProducerOptions', 'filterProducer'],
        ['classOptions', 'ClassOptions', 'filterClass'],
        ['companyOptions', 'CompanyOptions', 'filterCompany'],
        ['workerOptions', 'WorkerOptions', 'filterWorker'],
        ['statusOptions', 'StatusOptions', 'filterStatus'],
        ['adultOptions', 'AdultOptions', 'filterAdult']
      ].forEach(function (keys) {
        var selected = keys[2] === 'filterArea' && applyDefaultArea
          ? defaults.area : getSelectedOptionValue(self.data[keys[0]], self.data[keys[2]]);
        var values = normalizeOptions(data[keys[0]] || data[keys[1]] || self.data[keys[0]]);
        if (values.indexOf(selected) < 0) values.push(selected);
        patch[keys[0]] = values;
        patch[keys[2]] = findOptionIndex(values, selected);
      });
      self.setData(patch);
    }).catch(function (error) {
      if (!isCurrent()) return;
      self.setData({ filterOptionsLoading: false, filterOptionsError: true });
      if (error && error.result && auth.isAuthFailure(error.result)) self.handleContractListFailure(error);
      else self.handleRequestError(error, TEXTS.loadOptionsFailed);
    });
  },

  retrySearchOptions: function () {
    if (!this.data.filterOptionsLoading) return this.loadSearchOptions();
  },

  loadListAfterInitialSkeleton: function (loadFn) {
    if (typeof loadFn !== 'function') return;
    if (this.data.isLoading && !this.data.hasLoaded) {
      this.setData({ isLoading: false }, function () {
        loadFn.call(this);
      }.bind(this));
      return;
    }

    loadFn.call(this);
  },

  // ─── 列表分页：接入 utils/pagination.js（见 docs/pagination-component-guidelines.md）──────
  getContractPagination: function () {
    if (!this._pagination) {
      this._pagination = createPagination({
        pageSize: DEFAULT_PAGE_SIZE,
        fetchPage: (request) => this.fetchContractPage(request),
        onChange: (state, event) => this.applyContractPagination(state, event)
      });
    }
    return this._pagination;
  },

  loadContractList: function (query, meta) {
    var snapshot = {
      mode: normalizeQueryMode(query && query.mode),
      filters: Object.assign({}, (query && query.filters) || {})
    };
    return this.getContractPagination().reload(snapshot, meta);
  },

  retryContractList: function () {
    return this.getContractPagination().retry();
  },

  fetchContractPage: function (request) {
    var query = request.query || {};
    return requestFinanceApi('/api/FinanceManagement/GetContractBrowseList', {
      mode: normalizeQueryMode(query.mode),
      filters: query.filters || {},
      pageNo: request.pageNo,
      pageSize: request.pageSize
    }).then(function (result) {
      var data = result.data || {};
      var list = decorateContractList(data.list || data.List || [], request.loadedCount);
      var responsePageNo = Number(data.pageNo || data.PageNo) || request.pageNo;
      var responsePageSize = Number(data.pageSize || data.PageSize) || request.pageSize;
      var totalCount = Math.max(Number(data.totalCount || data.TotalCount) || 0, request.loadedCount + list.length);
      return {
        list: list,
        pageNo: responsePageNo,
        pageSize: responsePageSize,
        totalCount: totalCount,
        hasMore: typeof data.hasMore === 'boolean' ? data.hasMore : responsePageNo * responsePageSize < totalCount
      };
    });
  },

  applyContractPagination: function (state, event) {
    var listLoadState = 'hidden';
    if (state.list.length && !state.isLoading) {
      if (state.isLoadingMore) {
        listLoadState = 'loading';
      } else if (state.errorPhase === 'more') {
        listLoadState = 'error';
      } else if (!state.hasMore) {
        listLoadState = 'finished';
      }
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
    this.setData(Object.assign({}, loadingData, {
      listData: state.list,
      totalCount: state.totalCount,
      summaryText: buildSummaryText(state.totalCount),
      resultTitle: query.mode === 'default' ? DEFAULT_RESULT_TITLE : SEARCH_RESULT_TITLE,
      hasLoaded: state.hasLoaded,
      // 旧页超 100 条 alert 提醒收窄条件；分页展示后改为标题卡片下的常驻提示气泡（对齐 OnlineSupportBrowse）
      showManyResultTip: state.errorPhase !== 'reload' && state.totalCount > MANY_RESULT_THRESHOLD
    }));

    // 追加页不重播卡片入场动画
    if (!event.append) this.triggerContentEnter();

    if (event.type === 'success' && !event.append && event.meta && event.meta.toast) {
      wx.showToast({ title: event.meta.toast, icon: 'none' });
    }

    if (event.type === 'error') {
      this.handleContractListFailure(state.error);
    }
  },

  handleContractListFailure: function (error) {
    if (error && error.result && auth.isAuthFailure(error.result)) {
      auth.handleUnauthorized({ message: error.result.msg || TEXTS.missingSession, context: error.result.context, isCurrent: () => !this._disposed });
      return;
    }
    wx.showToast({ title: (error && error.message) || TEXTS.loadListFailed, icon: 'none' });
  },

  collectFilters: function () {
    return {
      area: getSelectedOptionValue(this.data.areaOptions, this.data.filterArea),
      producer: getSelectedOptionValue(this.data.producerOptions, this.data.filterProducer),
      contractId: normalizeString(this.data.filterContractId),
      class: getSelectedOptionValue(this.data.classOptions, this.data.filterClass),
      customerName: normalizeString(this.data.filterCustomerName),
      company: getSelectedOptionValue(this.data.companyOptions, this.data.filterCompany),
      worker: getSelectedOptionValue(this.data.workerOptions, this.data.filterWorker),
      signDateFrom: normalizeString(this.data.filterSignDateFrom),
      signDateTo: normalizeString(this.data.filterSignDateTo),
      endDateFrom: normalizeString(this.data.filterEndDateFrom),
      endDateTo: normalizeString(this.data.filterEndDateTo),
      status: getSelectedOptionValue(this.data.statusOptions, this.data.filterStatus),
      adult: getSelectedOptionValue(this.data.adultOptions, this.data.filterAdult)
    };
  },

  goBack: function () {
    if (this.data.filterVisible) { this.closeFilter(); return; }
    wx.navigateBack();
  },

  goAdd: function () {
    wx.showToast({ title: TEXTS.addPending, icon: 'none' });
  },

  toggleSearchPanel: function () {
    if (this.data.filterVisible) this.closeFilter();
    else this.openFilter();
  },

  openFilter: function () {
    if (this.data.filterVisible) return;
    // 旧 SearchClick 每次重建这三项并回到 All；在打开时重置，避免响应迟到覆盖用户后续选择。
    this.setData({ filterProducer: 0, filterCompany: 0, filterWorker: 0 });
    this.openDrawer('filter');
    this.loadSearchOptions();
  },

  closeFilter: function () {
    this.closeDrawer('filter');
  },

  onCardTap: function (e) {
    var index = Number(e.currentTarget.dataset.index);
    var item = this.data.listData[index];
    if (!item) return;
    this.openDetailPage(item);
  },

  openDetailPage: function (item) {
    var id = normalizeString(item && item.id);
    var contractId = normalizeString(item && item.ContractId);
    var params = [];
    if (id) params.push('id=' + encodeURIComponent(id));
    if (contractId) params.push('contractId=' + encodeURIComponent(contractId));
    wx.navigateTo({ url: DETAIL_PAGE + (params.length ? '?' + params.join('&') : '') });
  },

  openDrawer: function (prefix, extraData) {
    var visibleKey = prefix + 'Visible';
    var enteredKey = prefix + 'Entered';
    var panelKey = prefix + 'PanelStyle';
    var backdropKey = prefix + 'BackdropStyle';
    var timerKey = '_' + prefix + 'OpenTimer';
    var closeTimerKey = '_' + prefix + 'CloseTimer';
    var next = {};
    if (this[closeTimerKey]) clearTimeout(this[closeTimerKey]);
    next[visibleKey] = true;
    next[enteredKey] = false;
    next[panelKey] = buildDrawerPanelStyle('100%', DRAWER_PANEL_TRANSITION);
    next[backdropKey] = buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION);
    this.setData(Object.assign(next, extraData || {}));
    this[timerKey] = setTimeout(function () {
      var data = {};
      this[timerKey] = null;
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
    var openTimerKey = '_' + prefix + 'OpenTimer';
    var closeTimerKey = '_' + prefix + 'CloseTimer';
    var next = {};
    if (!this.data[visibleKey]) return;
    if (prefix === 'filter') {
      this._optionsRequestId += 1;
      next.filterOptionsLoading = false;
    }
    if (this[openTimerKey]) clearTimeout(this[openTimerKey]);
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
        if (prefix === 'filter' && this._initialFilterPromptActive && !this.data.hasLoaded) {
          this._initialFilterPromptActive = false;
          this.loadListAfterInitialSkeleton(function () {
            this.loadContractList({ mode: 'default', filters: {} });
          });
        }
      }.bind(this));
    }.bind(this), DRAWER_CLOSE_MS);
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
    this.setDrawerVisualState(prefix, 0, 'none', 1, 'none');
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
      this.setDrawerVisualState(prefix, 0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      return;
    }
    var deltaX = (Number(touch.clientX) || 0) - startX;
    var deltaY = (Number(touch.clientY) || 0) - startY;
    if (deltaY > DRAWER_CLOSE_THRESHOLD && Math.abs(deltaY) > Math.abs(deltaX) * 1.2) {
      this.closeDrawer(prefix);
      return;
    }
    if (offset > 0) this.setDrawerVisualState(prefix, 0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
  },

  onFilterKeywordInput: function (e) { this.setData({ filterKeyword: normalizeString(e.detail.value) }); },
  onFilterContractIdInput: function (e) { this.setData({ filterContractId: e.detail.value }); },
  onFilterCustomerInput: function (e) { this.setData({ filterCustomerName: e.detail.value }); },
  onFilterAreaChange: function (e) { this._filterAreaEdited = true; this.setData({ filterArea: Number(e.detail.value) || 0 }); },
  onFilterProducerChange: function (e) { this.setData({ filterProducer: Number(e.detail.value) || 0 }); },
  onFilterClassChange: function (e) { this.setData({ filterClass: Number(e.detail.value) || 0 }); },
  onFilterCompanyChange: function (e) { this.setData({ filterCompany: Number(e.detail.value) || 0 }); },
  onFilterWorkerChange: function (e) { this.setData({ filterWorker: Number(e.detail.value) || 0 }); },
  onFilterStatusChange: function (e) { this.setData({ filterStatus: Number(e.detail.value) || 0 }); },
  onFilterAdultChange: function (e) { this.setData({ filterAdult: Number(e.detail.value) || 0 }); },
  onSignDateFromChange: function (e) { this.setData({ filterSignDateFrom: e.detail.value }); },
  onSignDateToChange: function (e) { this.setData({ filterSignDateTo: e.detail.value }); },
  onEndDateFromChange: function (e) { this.setData({ filterEndDateFrom: e.detail.value }); },
  onEndDateToChange: function (e) { this.setData({ filterEndDateTo: e.detail.value }); },
  onKeywordConfirm: function () { this.submitKeywordSearch(); },

  // 参考 FunnelBrowse 独立关键字入口；合同旧页此入口不带高级条件，查询后清空关键字。
  submitKeywordSearch: function () {
    var keyword = normalizeString(this.data.filterKeyword);
    if (!keyword) {
      wx.showToast({ title: TEXTS.keywordRequired, icon: 'none' });
      return;
    }
    this.setData({ filterKeyword: '' });
    this._initialFilterPromptActive = false;
    this.closeFilter();
    this.loadListAfterInitialSkeleton(function () {
      this.loadContractList({ mode: 'keyword', filters: { keyword: keyword } }, { toast: TEXTS.keywordApplied });
    });
  },

  clearFilterInput: function (e) {
    var field = e && e.currentTarget && e.currentTarget.dataset ? normalizeString(e.currentTarget.dataset.field) : '';
    var data = {};
    if (!field) return;
    data[field] = '';
    this.setData(data);
  },

  submitFilter: function () {
    var self = this;
    var filters = self.collectFilters();
    self.setData({ filterKeyword: '' });
    self._initialFilterPromptActive = false;
    self.closeFilter();
    self.loadListAfterInitialSkeleton(function () {
      // 成功提示由分页回调按 meta 发出
      self.loadContractList({ mode: 'search', filters: filters }, { toast: TEXTS.filterApplied });
    });
  },

  // 重置筛选表单为后端下发的默认条件（AS 用户区域默认本人区域）
  resetFilterForm: function () {
    var defaults = this._initialFilterSnapshot || buildFilterSnapshot({});
    this.setData({
      filterKeyword: '',
      filterArea: findOptionIndex(this.data.areaOptions, defaults.area),
      filterProducer: findOptionIndex(this.data.producerOptions, defaults.producer),
      filterContractId: '',
      filterClass: findOptionIndex(this.data.classOptions, defaults.className),
      filterCustomerName: '',
      filterCompany: findOptionIndex(this.data.companyOptions, defaults.company),
      filterWorker: findOptionIndex(this.data.workerOptions, defaults.worker),
      filterSignDateFrom: '',
      filterSignDateTo: '',
      filterEndDateFrom: '',
      filterEndDateTo: '',
      filterStatus: findOptionIndex(this.data.statusOptions, defaults.status),
      filterAdult: findOptionIndex(this.data.adultOptions, defaults.adult)
    });
  },

  runDefaultFilterQuery: function () {
    var self = this;
    self.resetFilterForm();
    self._initialFilterPromptActive = false;
    self.closeFilter();
    self.loadListAfterInitialSkeleton(function () {
      self.loadContractList({ mode: 'default', filters: {} });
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

}, {"title":"合同台账","customNavigation":true}));
