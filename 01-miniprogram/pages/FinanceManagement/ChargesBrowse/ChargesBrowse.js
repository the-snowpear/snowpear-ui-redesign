'use strict';

var auth = require('../../../utils/auth');
var common = require('../../Apply/quickapply/common');
var createPagination = require('../../../utils/pagination').createPagination;

var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

var DEFAULT_ALL = 'All';
var DEFAULT_PAGE_SIZE = 20;
// 旧页查询结果超 100 条时 alert 提醒收窄条件（ChargesBrowse.html:617-620）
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
var REQUEST_ENDPOINTS = {
  list: '/api/FinanceManagement/GetChargesBrowseList',
  options: '/api/FinanceManagement/GetChargesSearchOptions'
};
var DETAIL_PAGE = '/pages/FinanceManagement/ChargesDetail/ChargesDetail';
var ADD_PAGE = '/pages/FinanceManagement/ChargesAdd/ChargesAdd';
// 新增页保存成功后写入该标记，本页 onShow 时按当前查询快照重载
var cache = require('../../../utils/cache/index');
var USED_LOG_PAGE = '/TQM/finance/ChargesBrowse.html';

var TEXTS = {
  pageTitle: '收费单台账',
  resultTitle: '收费单',
  searchResultTitle: '收费单查询结果',
  filterTitle: '筛选条件',
  keywordLabel: '关键字',
  keywordPlaceholder: '搜索客户、设备、RefNo、提交人',
  keywordSearch: '关键字查询',
  keywordRequired: '请输入关键字查询！',
  keywordHint: '关键字单独查询；下方条件使用“条件查询”',
  areaLabel: '区域',
  producerLabel: '设备厂家',
  customerLabel: '用户',
  customerPlaceholder: '输入用户名',
  refNoLabel: 'RefNo或收费单号',
  refNoPlaceholder: '输入单号',
  workerLabel: '相关人',
  submitDateFromLabel: '提交日期 从',
  submitDateToLabel: '提交日期 至',
  areaConfirmLabel: '区域确认',
  financeConfirmLabel: '财务确认',
  projectLabel: '项目',
  costLabel: '费用情况',
  receiptLabel: '发票情况',
  incomeLabel: '到款情况',
  selectDate: '选择日期',
  clearDate: '清空',
  optionsLoading: '正在加载筛选选项…',
  optionsRetry: '选项加载失败，点击重试',
  defaultQuery: '默认查询',
  submit: '条件查询',
  reset: '重置',
  countPrefix: '共 ',
  countSuffix: ' 条记录',
  emptyText: '暂无收费单',
  emptyHint: '当前条件下没有匹配的收费单',
  loadFailed: '加载收费单列表失败',
  optionsFailed: '加载筛选条件失败',
  filterApplied: '已应用搜索条件',
  manyResultTip: '查询结果超过100个，为便于浏览，请选择条件，缩小查询范围！',
  retryHint: '请检查网络后重试',
  retryAction: '重试刷新',
  loadingMore: '加载中...',
  noMoreData: '没有更多了',
  userLabel: '用户',
  deviceLabel: '设备',
  recorderLabel: '提交',
  noteLabel: '备注',
  feeLabel: '费用',
  emptyValue: common.DEFAULT_EMPTY_TEXT,
  currencyLabel: '元'
};

var DEFAULT_OPTIONS = {
  areaOptions: [DEFAULT_ALL],
  producerOptions: [DEFAULT_ALL],
  workerOptions: [DEFAULT_ALL],
  projectOptions: [DEFAULT_ALL],
  confirmOptions: [{ value: DEFAULT_ALL, label: DEFAULT_ALL }],
  costOptions: [{ value: DEFAULT_ALL, label: DEFAULT_ALL }],
  receiptOptions: [{ value: DEFAULT_ALL, label: DEFAULT_ALL }],
  incomeOptions: [{ value: DEFAULT_ALL, label: DEFAULT_ALL }]
};

function normalizeString(value) {
  return common.normalizeString(value);
}

function formatFieldValue(value) {
  return common.formatFieldValue(value);
}

function amountText(value) {
  // 缺失金额不等于零元，保留后端的 NULL 语义。
  if (value == null || normalizeString(value) === '') return '';
  var amount = Number(value);
  return Number.isFinite(amount) ? amount.toFixed(2) : '';
}

function getText(source, keys) {
  var item = source || {};
  for (var index = 0; index < keys.length; index += 1) {
    var value = normalizeString(item[keys[index]]);
    if (value) return value;
  }
  return '';
}

function normalizeOptions(values) {
  var map = Object.create(null);
  var list = [DEFAULT_ALL];
  (Array.isArray(values) ? values : []).forEach(function (item) {
    var value = normalizeString(item);
    var key = value.toLowerCase();
    if (!value || key === 'all' || map[key]) return;
    map[key] = true;
    list.push(value);
  });
  return list;
}

function normalizeStatusOptions(values) {
  var list = Array.isArray(values) ? values : [];
  return list.length ? list.map(function (item) {
    return {
      value: normalizeString(item.value || item.Value),
      label: normalizeString(item.label || item.Label || item.value || item.Value)
    };
  }) : [{ value: DEFAULT_ALL, label: DEFAULT_ALL }];
}

function findOptionIndex(options, value) {
  var normalized = normalizeString(value);
  var index = (options || []).findIndex(function (item) {
    return normalizeString(item) === normalized;
  });
  return index >= 0 ? index : 0;
}

function findStatusIndex(options, value) {
  var normalized = normalizeString(value);
  var index = (options || []).findIndex(function (item) {
    return normalizeString(item.value) === normalized;
  });
  return index >= 0 ? index : 0;
}

function getSelected(options, index) {
  var list = Array.isArray(options) && options.length ? options : [DEFAULT_ALL];
  return normalizeString(list[index]) || DEFAULT_ALL;
}

function getSelectedStatus(options, index) {
  var list = Array.isArray(options) && options.length ? options : [{ value: DEFAULT_ALL, label: DEFAULT_ALL }];
  return normalizeString((list[index] || list[0]).value) || DEFAULT_ALL;
}

function buildSummaryText(totalCount) {
  return TEXTS.countPrefix + totalCount + TEXTS.countSuffix;
}

function hasConfirmDate(value) {
  var text = normalizeString(value);
  return !!(text && text.indexOf('1905') === -1);
}

function buildHeaderNo(refNo, displayId) {
  if (refNo && displayId && refNo !== displayId) return refNo + '，' + displayId;
  return refNo || displayId || TEXTS.emptyValue;
}

function buildCardToneClass(managerConfirmDate, financeConfirmDate) {
  if (hasConfirmDate(financeConfirmDate)) return 'is-finance-confirmed';
  if (hasConfirmDate(managerConfirmDate)) return 'is-area-confirmed';
  return 'is-unconfirmed';
}

function formatFeeStatus(value) {
  var normalized = normalizeString(value);
  if (normalized === 'SF') return '正常收费';
  if (normalized === 'DD') return '费用待定';
  if (normalized === 'JS') return '厂家结算';
  if (normalized === 'WS') return '不收费';
  return normalized || TEXTS.emptyValue;
}

function buildFeeText(feeStatus, feeSum) {
  var status = feeStatus && feeStatus !== TEXTS.emptyValue ? feeStatus + '，' : '';
  return status + (feeSum ? feeSum + TEXTS.currencyLabel : TEXTS.emptyValue);
}

function buildSubmitText(recorder, recorderDate) {
  var parts = [recorder, recorderDate].filter(function (value) {
    return value && value !== TEXTS.emptyValue;
  });
  return parts.length ? parts.join('，') : TEXTS.emptyValue;
}

function decorateList(list, indexOffset) {
  var offset = Number(indexOffset) || 0;
  return (Array.isArray(list) ? list : []).map(function (item, index) {
    var refNo = getText(item, ['RefNo', 'refNo']);
    var displayId = getText(item, ['Id', 'id']);
    var id = displayId || refNo || ('charges-' + (offset + index));
    var recorder = formatFieldValue(getText(item, ['Recorder', 'recorder']));
    var recorderDate = formatFieldValue(getText(item, ['RecorderDate', 'recorderDate']));
    var managerConfirmDate = getText(item, ['ManagerConfirmDate', 'managerConfirmDate']);
    var financeConfirmDate = getText(item, ['FinanceConfirmDate', 'financeConfirmDate']);
    var note = getText(item, ['Note', 'note']);
    var feeStatus = formatFeeStatus(getText(item, ['ManagerAdvice', 'managerAdvice']));
    var feeSum = amountText(item.FeeSum !== undefined ? item.FeeSum : item.feeSum);
    return {
      id: id,
      // 旧视图会返回同 ID 的多行；保留全部行与业务 ID，渲染 key 使用查询内全局序号。
      rowKey: id + ':' + (offset + index),
      refNo: refNo,
      headerNo: buildHeaderNo(refNo, displayId),
      customerName: formatFieldValue(getText(item, ['CustomerName', 'customerName'])),
      apparatusModel: formatFieldValue(getText(item, ['ApparatusModel', 'apparatusModel'])),
      recorder: recorder,
      recorderDate: recorderDate,
      submitText: buildSubmitText(recorder, recorderDate),
      note: formatFieldValue(note),
      hasNote: !!note,
      feeSum: feeSum,
      feeStatus: feeStatus,
      feeText: buildFeeText(feeStatus, feeSum),
      area: formatFieldValue(getText(item, ['Area', 'area'])),
      producer: formatFieldValue(getText(item, ['Producer', 'producer'])),
      bu: formatFieldValue(getText(item, ['BU', 'bu'])),
      sApparatusId: getText(item, ['SApparatusId', 'sApparatusId', 'SApparatusID']),
      _cardToneClass: buildCardToneClass(managerConfirmDate, financeConfirmDate)
    };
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
    pageTitle: TEXTS.pageTitle,
    resultTitle: TEXTS.resultTitle,
    summaryText: buildSummaryText(0),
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
    optionsLoading: false,
    optionsError: false,
    filterVisible: false,
    filterEntered: false,
    filterPanelStyle: buildDrawerPanelStyle('100%', DRAWER_PANEL_TRANSITION),
    filterBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
    filterKeyword: '',
    filterArea: 0,
    filterProducer: 0,
    filterCustomerName: '',
    filterRefNo: '',
    filterWorker: 0,
    filterDateFrom: '',
    filterDateTo: '',
    filterAreaConfirm: 0,
    filterFinanceConfirm: 0,
    filterProject: 0,
    filterCost: 0,
    filterReceipt: 0,
    filterIncome: 0,
    areaOptions: DEFAULT_OPTIONS.areaOptions,
    producerOptions: DEFAULT_OPTIONS.producerOptions,
    workerOptions: DEFAULT_OPTIONS.workerOptions,
    projectOptions: DEFAULT_OPTIONS.projectOptions,
    confirmOptions: DEFAULT_OPTIONS.confirmOptions,
    costOptions: DEFAULT_OPTIONS.costOptions,
    receiptOptions: DEFAULT_OPTIONS.receiptOptions,
    incomeOptions: DEFAULT_OPTIONS.incomeOptions,
    pageRouteReady: true
  },

  onLoad: function () {
    this._disposed = false;
    this._chargesTagVersion = cache.getTagVersion('charges-list');
    this._activeQuery = { mode: 'default', filters: {} };
    this.saveUsedLog();
    this.syncNavLayout();
    this.prepareInitialFilterDialog();
    this.loadOptions();
  },

  onReady: function () {
    this.openInitialFilterDialog();
  },

  onShow: function () {
    this.syncNavLayout();
    // 各实例独立观察变更，避免一个列表消费刷新标记后其它列表保留旧记录。
    cache.consumeLegacyRefreshKeys();
    if (cache.hasTagChanged('charges-list', this._chargesTagVersion)) {
      this._chargesTagVersion = cache.getTagVersion('charges-list');
      if (this.data.hasLoaded) this.loadChargesList(this._activeQuery || { mode: 'default', filters: {} });
    }
  },

  onPullDownRefresh: function () {
    // 下拉刷新沿用上一次提交的查询快照，页码与互斥交给公共分页工具
    this.loadChargesList(this._activeQuery || { mode: 'default', filters: {} });
  },

  onReachBottom: function () {
    if (this.data.filterVisible) return;
    // 页码、互斥与「没有更多」判断都交给公共分页工具
    this.getChargesPagination().loadMore();
  },

  onUnload: function () {
    this._disposed = true;
    if (this._pagination) {
      this._pagination.dispose();
      this._pagination = null;
    }
    ['_enterTimer', '_initialFilterTimer', '_filterEnterTimer', '_filterCloseTimer'].forEach(function (key) {
      if (this[key]) clearTimeout(this[key]);
      this[key] = null;
    }, this);
  },

  syncNavLayout: function () {
    var layout = common.getNavLayout();
    this.setData(layout);
  },

  requestApi: function (path, payload, fallbackMessage) {
    return common.requestQuickApplyApi(path, payload || {}).then(function (result) {
      if (!result || typeof result !== 'object') throw new Error(fallbackMessage);
      if (result.success === false) {
        var error = new Error(result.msg || fallbackMessage);
        error.result = result;
        throw error;
      }
      return result;
    });
  },

  // 复制 ReceiptBrowse 的旧 Uselog 迁移链路；身份由服务器 session 解析。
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
      device.tablet = '';
    } catch (e) {
      // 设备信息不可用时仍记录页面访问。
    }
    common.requestQuickApplyApi('/api/Document/SaveUsedlog', {
      page: USED_LOG_PAGE, platform: device.platform, width: device.width, height: device.height,
      mobile: device.mobile, phone: device.phone, os: device.os, tablet: device.tablet
    }).catch(function () {});
  },

  triggerEnter: function () {
    var self = this;
    if (self._enterTimer) clearTimeout(self._enterTimer);
    self.setData({ isEntered: false });
    self._enterTimer = setTimeout(function () {
      self.setData({ isEntered: true });
    }, ENTER_DELAY_MS);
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
    if (self._optionsTask) return self._optionsTask;
    self.setData({ optionsLoading: true, optionsError: false });
    var pending = self.requestApi(REQUEST_ENDPOINTS.options, {}, TEXTS.optionsFailed).then(function (result) {
      if (self._disposed) return;
      var data = result.data || {};
      var patch = { optionsError: false };
      // 参考 ReceiptBrowse 按返回时的值重定位原生 picker，避免请求期间编辑被覆盖。
      [
        ['areaOptions', 'AreaOptions', 'filterArea'],
        ['producerOptions', 'ProducerOptions', 'filterProducer'],
        ['workerOptions', 'WorkerOptions', 'filterWorker'],
        ['projectOptions', 'ProjectOptions', 'filterProject']
      ].forEach(function (keys) {
        var selected = getSelected(self.data[keys[0]], self.data[keys[2]]);
        var values = normalizeOptions(data[keys[0]] || data[keys[1]]);
        if (values.indexOf(selected) < 0) values.push(selected);
        patch[keys[0]] = values;
        patch[keys[2]] = findOptionIndex(values, selected);
      });
      [
        ['confirmOptions', 'ConfirmOptions', ['filterAreaConfirm', 'filterFinanceConfirm']],
        ['costOptions', 'CostOptions', ['filterCost']],
        ['receiptOptions', 'ReceiptOptions', ['filterReceipt']],
        ['incomeOptions', 'IncomeOptions', ['filterIncome']]
      ].forEach(function (keys) {
        var values = normalizeStatusOptions(data[keys[0]] || data[keys[1]]);
        keys[2].forEach(function (field) {
          patch[field] = findStatusIndex(values, getSelectedStatus(self.data[keys[0]], self.data[field]));
        });
        patch[keys[0]] = values;
      });
      self.setData(patch);
    }).catch(function (error) {
      if (self._disposed || (error && error.discarded)) return;
      self.setData({ optionsError: true });
      self.handleChargesListFailure(error);
    }).finally(function () {
      if (self._optionsTask === pending) self._optionsTask = null;
      if (!self._disposed) self.setData({ optionsLoading: false });
    });
    self._optionsTask = pending;
    return pending;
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
  getChargesPagination: function () {
    if (!this._pagination) {
      this._pagination = createPagination({
        pageSize: DEFAULT_PAGE_SIZE,
        fetchPage: (request) => this.fetchChargesPage(request),
        onChange: (state, event) => this.applyChargesPagination(state, event)
      });
    }
    return this._pagination;
  },

  loadChargesList: function (query, meta) {
    var snapshot = {
      mode: query && query.mode === 'search' ? 'search' : 'default',
      filters: Object.assign({}, (query && query.filters) || {})
    };
    this._activeQuery = snapshot;
    return this.getChargesPagination().reload(snapshot, meta);
  },

  retryChargesList: function () {
    return this.getChargesPagination().retry();
  },

  fetchChargesPage: function (request) {
    var query = request.query || {};
    return common.requestQuickApplyApi(REQUEST_ENDPOINTS.list, {
      mode: query.mode === 'search' ? 'search' : 'default',
      filters: query.filters || {},
      pageNo: request.pageNo,
      pageSize: request.pageSize
    }).then(function (result) {
      if (!result || typeof result !== 'object') throw new Error(TEXTS.loadFailed);
      if (result.success === false) {
        // 保留原响应，错误回调里按 resultType 走登录失效处理
        var error = new Error(result.msg || TEXTS.loadFailed);
        error.result = result;
        throw error;
      }
      var data = result.data || {};
      // 卡片兜底 id 追加全局已加载数量，避免追加页与首页重复
      var list = decorateList(data.list || data.List || [], request.loadedCount);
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

  applyChargesPagination: function (state, event) {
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
      resultTitle: query.mode === 'search' ? TEXTS.searchResultTitle : TEXTS.resultTitle,
      hasLoaded: state.hasLoaded,
      // 旧页超 100 条 alert 提醒收窄条件；分页展示后改为标题卡片下的常驻提示气泡（对齐 OnlineSupportBrowse/PaymentBrowse）
      showManyResultTip: state.errorPhase !== 'reload' && state.totalCount > MANY_RESULT_THRESHOLD
    }));

    // 追加页不重播卡片入场动画
    if (!event.append) this.triggerEnter();

    if (event.type === 'success' && !event.append && event.meta && event.meta.toast) {
      wx.showToast({ title: event.meta.toast, icon: 'none' });
    }

    if (event.type === 'error') {
      this.handleChargesListFailure(state.error);
    }

    wx.stopPullDownRefresh();
  },

  handleChargesListFailure: function (error) {
    if (error && error.result && auth.isAuthFailure(error.result)) {
      auth.handleUnauthorized({ message: error.result.msg || '登录状态已失效，请重新登录', context: error.result.context, isCurrent: () => !this._disposed });
      return;
    }
    wx.showToast({ title: (error && error.message) || TEXTS.loadFailed, icon: 'none' });
  },

  collectFilters: function () {
    return {
      // 旧页高级查询不携带顶栏关键字；两个入口各有独立的查询快照。
      keyword: '',
      area: getSelected(this.data.areaOptions, this.data.filterArea),
      producer: getSelected(this.data.producerOptions, this.data.filterProducer),
      customerName: normalizeString(this.data.filterCustomerName),
      refNo: normalizeString(this.data.filterRefNo),
      worker: getSelected(this.data.workerOptions, this.data.filterWorker),
      dateFrom: normalizeString(this.data.filterDateFrom),
      dateTo: normalizeString(this.data.filterDateTo),
      areaConfirm: getSelectedStatus(this.data.confirmOptions, this.data.filterAreaConfirm),
      financeConfirm: getSelectedStatus(this.data.confirmOptions, this.data.filterFinanceConfirm),
      project: getSelected(this.data.projectOptions, this.data.filterProject),
      costStatus: getSelectedStatus(this.data.costOptions, this.data.filterCost),
      receiptStatus: getSelectedStatus(this.data.receiptOptions, this.data.filterReceipt),
      incomeStatus: getSelectedStatus(this.data.incomeOptions, this.data.filterIncome)
    };
  },

  submitFilter: function () {
    var self = this;
    var filters = self.collectFilters();
    self._initialFilterPromptActive = false;
    self.closeFilter();
    self.loadListAfterInitialSkeleton(function () {
      // 成功提示由分页回调按 meta 发出
      self.loadChargesList({ mode: 'search', filters: filters }, { toast: TEXTS.filterApplied });
    });
  },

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
      this.loadChargesList({ mode: 'search', filters: { keyword: keyword } });
    });
  },

  resetFilter: function () {
    this.setData({
      filterKeyword: '',
      filterArea: 0,
      filterProducer: 0,
      filterCustomerName: '',
      filterRefNo: '',
      filterWorker: 0,
      filterDateFrom: '',
      filterDateTo: '',
      filterAreaConfirm: 0,
      filterFinanceConfirm: 0,
      filterProject: 0,
      filterCost: 0,
      filterReceipt: 0,
      filterIncome: 0
    });
  },

  runDefaultFilterQuery: function () {
    var self = this;
    self.resetFilter();
    self._initialFilterPromptActive = false;
    self.closeFilter();
    self.loadListAfterInitialSkeleton(function () {
      self.loadChargesList({ mode: 'default', filters: {} });
    });
  },

  openFilter: function () {
    // 旧 SearchClick 每次重查并重建厂家/项目，这两项恢复 All，其余表单条件保留。
    this.setData({ filterProducer: 0, filterProject: 0 });
    if (this._hasOpenedFilter || this.data.optionsError) this.loadOptions();
    this._hasOpenedFilter = true;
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
        if (prefix === 'filter' && this._initialFilterPromptActive && !this.data.hasLoaded && this.loadListAfterInitialSkeleton) {
          this._initialFilterPromptActive = false;
          this.loadListAfterInitialSkeleton(function () {
            this.loadChargesList({ mode: 'default', filters: {} });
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
  toggleSearchPanel: function () {
    if (this.data.filterVisible) this.closeFilter();
    else this.openFilter();
  },

  // MIG-001：新增收费单入口（对齐旧页 Add 按钮）
  goAdd: function () {
    wx.navigateTo({ url: ADD_PAGE });
  },

  onCardTap: function (e) {
    var index = Number(e.currentTarget.dataset.index);
    var card = this.data.listData[index];
    if (!card) return;
    var query = [
      'id=' + encodeURIComponent(card.id || ''),
      'refNo=' + encodeURIComponent(card.refNo || ''),
      'sApparatusId=' + encodeURIComponent(card.sApparatusId || '')
    ].join('&');
    wx.navigateTo({ url: DETAIL_PAGE + '?' + query });
  },

  goBack: function () {
    if (this.data.filterVisible) {
      this.closeFilter();
      return;
    }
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

  onDateChange: function (e) {
    this.onInput(e);
  },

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

}, {"title":"收费单","customNavigation":true}));
