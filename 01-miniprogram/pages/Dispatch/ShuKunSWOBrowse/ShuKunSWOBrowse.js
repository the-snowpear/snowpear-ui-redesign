const pageCache = require('../../../utils/page-cache');
'use strict';

var auth = require('../../../utils/auth');
var createPagination = require('../../../utils/pagination').createPagination;
var avatar = require('../../../utils/avatar');
var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

var PAGE_TITLE = '数坤派单';
var DEFAULT_RESULT_TITLE = '数坤到场窗口';
var SEARCH_RESULT_TITLE = '数坤工单查询';
var KEYWORD_RESULT_TITLE = '关键字查询结果';
var FILTER_TITLE = '筛选条件';
var REQUEST_TIMEOUT_MS = 15000;
var ENTER_DELAY_MS = 80;
var DEFAULT_PAGE_SIZE = 20;
var ALL = 'All';
var SKELETON_ROWS = [0, 1, 2];

var DRAWER_ANIMATION_MS = 320;
var DRAWER_REBOUND_MS = 220;
var DRAWER_OPEN_DELAY_MS = 24;
var DRAWER_CLOSE_THRESHOLD = 72;
var DRAWER_VERTICAL_RATIO = 1.2;
var DRAWER_PROGRESS_DISTANCE = DRAWER_CLOSE_THRESHOLD * 3;
var DRAWER_HIDDEN_TRANSLATE = '100%';
var DRAWER_OPEN_TRANSLATE = '0px';
var DRAWER_PANEL_TRANSITION = 'transform ' + DRAWER_ANIMATION_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var DRAWER_REBOUND_TRANSITION = 'transform ' + DRAWER_REBOUND_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var DRAWER_BACKDROP_TRANSITION = 'background ' + DRAWER_ANIMATION_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter ' + DRAWER_ANIMATION_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var DRAWER_BACKDROP_REBOUND_TRANSITION = 'background ' + DRAWER_REBOUND_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter ' + DRAWER_REBOUND_MS + 'ms cubic-bezier(0.22, 0.61, 0.36, 1)';

var DRAWER_CONFIGS = {
  search: {
    visibleField: 'searchVisible',
    enteredField: 'searchEntered',
    styleField: 'searchPanelStyle',
    backdropStyleField: 'searchBackdropStyle',
    backdropMaxAlpha: 0.32,
    backdropMaxBlurRpx: 10,
    enterTimerProp: '_searchEnterTimer',
    closeTimerProp: '_searchCloseTimer'
  },
  detail: {
    visibleField: 'detailVisible',
    enteredField: 'detailEntered',
    styleField: 'detailPanelStyle',
    backdropStyleField: 'detailBackdropStyle',
    backdropMaxAlpha: 0.34,
    backdropMaxBlurRpx: 12,
    enterTimerProp: '_detailEnterTimer',
    closeTimerProp: '_detailCloseTimer'
  }
};

var API = {
  list: '/api/Dispatch/GetShuKunBrowseList',
  options: '/api/Dispatch/GetShuKunSearchOptions',
  detail: '/api/Dispatch/GetShuKunDetail',
  customers: '/api/Dispatch/SearchShuKunCustomers',
  devices: '/api/Dispatch/GetShuKunCustomerDevices',
  save: '/api/Dispatch/SaveShuKunSwo',
  saveStatus: '/api/Dispatch/SaveShuKunSwoStatus',
  saveDispatch: '/api/Dispatch/SaveShuKunSwoRefNo',
  logs: '/api/Dispatch/GetShuKunSystemLogs'
};

var TEXTS = {
  filterTitle: FILTER_TITLE,
  cardLocation: '位置',
  cardSwo: '工单',
  cardCreate: '创建',
  cardPlan: '场地',
  cardStatus: '状态',
  cardMemo: '备注',
  emptyTitle: '暂无数坤派单',
  emptyHint: '当前条件下没有匹配记录',
  loadingMore: '加载中...',
  noMoreData: '没有更多了',
  selectDate: '选择日期',
  keywordLabel: '关键字',
  keywordPlaceholder: '搜索大区、单号、SWO、用户、备注、状态',
  filterArea: '区域',
  filterRegion: '省份',
  filterCity: '城市',
  filterType: '工单类别',
  filterStatus: '工单状态',
  filterDispose: '处理结果',
  filterCustomerName: '用户名称',
  filterSwo: '工单编号',
  filterCreateFrom: '创建从',
  filterCreateTo: '创建至',
  filterPlanFrom: '到场从',
  filterPlanTo: '到场至',
  customerPlaceholder: '输入用户名称',
  swoPlaceholder: '输入 SWO',
  actionDefault: '默认查询',
  actionKeyword: '关键字搜索',
  actionFilter: '条件查询',
  actionCancel: '取消',
  actionClose: '关闭',
  emptyValue: '-',
  filterSubtitle: '留空则不限制',
  detailLoading: '加载中',
  detailLoadingHint: '正在读取数坤工单详情',
  detailSubtitleEdit: '查看并编辑数坤工单',
  detailSubtitleAdd: '请填写新工单信息',
  detailSubtitleDispatch: '请确认派工信息后提交',
  heroEditHint: '工单基础信息',
  heroDispatchHint: '请确认派工信息后提交',
  tabInfo: '工单信息',
  tabConfig: '配置信息',
  tabLogs: '系统日志',
  sectionBase: '工单基础',
  sectionStatus: '工单处理',
  sectionDispatch: '派工信息',
  sectionLogs: '系统日志',
  fieldCustomer: '用户',
  fieldTqCustomer: '数坤用户',
  fieldArea: '数坤大区',
  fieldTqArea: '客户区域',
  fieldRegion: '客户省份',
  fieldSkRegion: '数坤区域',
  fieldSwo: 'SWO',
  fieldType: '类别',
  fieldCreator: '创建人',
  fieldCreateTime: '创建时间',
  fieldStatus: '工单状态',
  fieldPlanDate: '到场日期',
  fieldWorker: '场地工程师',
  fieldMobile: '联系方式',
  fieldMemo: '备注',
  fieldAcceptWorker: '接单工程师',
  fieldRefuseType: '拒绝原因',
  fieldRefuseDetail: '详细原因',
  fieldDispatchWorker: '出差工程师',
  fieldDispatchDate: '出发日期',
  fieldDispatchHours: '建议工时',
  fieldDispatchMemo: '注意事项',
  placeholderCustomer: '输入用户名称',
  placeholderTqCustomer: '输入数坤系统用户名称',
  placeholderWorker: '输入工程师姓名',
  placeholderMemo: '输入备注或注意事项',
  placeholderHours: '建议工时（数字）',
  placeholderRefuseDetail: '请填写拒绝详细原因',
  statusNormal: '正常',
  statusDelay: '延迟',
  statusCancel: '取消',
  disposeAccept: '接单',
  disposeRefuse: '拒绝',
  saveAdd: '新增保存',
  saveEdit: '修改保存',
  saveStatus: '提交处理结果',
  saveDispatch: '保存派工',
  configTitle: '配置/附件功能暂未开放',
  configSub: '该模块在 Web 端历史版本中已停用，移动端 1:1 对齐保留入口占位',
  logsEmpty: '暂无系统日志',
  detailTitleEdit: '工单详情',
  detailTitleAdd: '新增工单',
  detailTitleDispatch: '数坤工单派工',
  saveOk: '保存成功',
  loadFailed: '加载失败',
  saveFailed: '保存失败',
  missingApiBaseUrl: '未配置服务地址',
  missingSession: '登录状态已失效',
  invalidResponse: '服务返回格式不正确',
  htmlResponse: '服务端返回了错误页面',
  requestFailed: '请求失败',
  inputKeywordHint: '请输入关键字',
  selectRefuseHint: '请选择拒绝原因',
  fillRefuseHint: '请填写详细原因',
  fillAcceptWorker: '请填写接单工程师',
  fillDispatchHint: '请填写工程师、日期和工时'
};

var STATUS_PALETTE = {
  Normal: { accent: '#22C55E', pill: 'background:rgba(22,163,74,0.14);color:#15803D;' },
  Delay: { accent: '#F59E0B', pill: 'background:rgba(245,158,11,0.14);color:#B45309;' },
  Cancel: { accent: '#94A3B8', pill: 'background:rgba(148,163,184,0.16);color:#475569;' },
  default: { accent: '#3B82F6', pill: 'background:rgba(37,99,235,0.12);color:#1D4ED8;' }
};

var DISPOSE_PALETTE = {
  Accept: { accent: '#22C55E', pill: 'background:rgba(22,163,74,0.14);color:#15803D;' },
  RefNo: { accent: '#0EA5E9', pill: 'background:rgba(14,165,233,0.14);color:#0369A1;' },
  Refuse: { accent: '#EF4444', pill: 'background:rgba(239,68,68,0.12);color:#B91C1C;' }
};

var REFUSE_REASONS = ['请选择', '距离太远', '时间不符合', '工单重复指派', '人员指派错误', 'OPS系统已经完成工单'];

var STATUS_VALUE_OPTIONS = [ALL, 'Normal', 'Delay', 'Cancel'];
var STATUS_LABEL_OPTIONS = [ALL, '正常', '延迟', '取消'];
var DISPOSE_VALUE_OPTIONS = [ALL, 'Accept', 'RefNo', 'Refuse'];
var DISPOSE_LABEL_OPTIONS = [ALL, '接单', '派工', '拒绝'];

var DETAIL_TABS = [
  { key: 'info', label: '工单信息' },
  { key: 'config', label: '配置信息' },
  { key: 'logs', label: '系统日志' }
];

var STATUS_DETAIL_OPEN_MS = 540;
var STATUS_DETAIL_CLOSE_MS = 420;
var STATUS_BODY_FADE_MS = 200;
var STATUS_DETAIL_SCROLL_ID = 'shukun-status-card';

var TAB_TRANSITION_MS = 160;

function tabIndexOf(key) {
  for (var i = 0; i < DETAIL_TABS.length; i += 1) {
    if (DETAIL_TABS[i].key === key) return i;
  }
  return 0;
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
    var h = fallback.statusBarHeight + fallback.gap * 2 + fallback.capsuleHeight;
    return {
      topNavShellStyle: 'padding-top:' + fallback.statusBarHeight + 'px;height:' + h + 'px;',
      topNavRowStyle: 'height:' + (fallback.gap * 2 + fallback.capsuleHeight) + 'px;padding:' + fallback.gap + 'px ' + fallback.sideInset + 'px;',
      topNavSideStyle: 'width:' + fallback.capsuleWidth + 'px;height:' + fallback.capsuleHeight + 'px;',
      topNavTitleWrapStyle: 'height:' + fallback.capsuleHeight + 'px;',
      topNavPlaceholderStyle: 'height:' + h + 'px;'
    };
  }
}

function normalize(value) {
  return String(value == null ? '' : value).trim();
}

function read(obj, names) {
  obj = obj || {};
  for (var i = 0; i < names.length; i += 1) {
    var v = obj[names[i]];
    if (v != null && v !== '') return v;
  }
  return '';
}

function allOptions(list) {
  var arr = Array.isArray(list) ? list : [];
  var out = [ALL];
  var seen = Object.create(null);
  seen[ALL.toLowerCase()] = true;
  for (var i = 0; i < arr.length; i += 1) {
    var v = normalize(arr[i]);
    var key = v.toLowerCase();
    if (!v || seen[key]) continue;
    seen[key] = true;
    out.push(v);
  }
  return out;
}

function optionValue(list, index) {
  return normalize((list || [])[Number(index) || 0]);
}

function isAll(value) {
  var v = normalize(value);
  return !v || v === ALL;
}

function joinParts(parts, sep) {
  var out = [];
  for (var i = 0; i < parts.length; i += 1) {
    var v = normalize(parts[i]);
    if (v) out.push(v);
  }
  return out.length ? out.join(sep || '，') : '-';
}

function formatStatus(value) {
  var v = normalize(value);
  if (v === 'Normal') return TEXTS.statusNormal;
  if (v === 'Delay') return TEXTS.statusDelay;
  if (v === 'Cancel') return TEXTS.statusCancel;
  return v ? '未知' : '';
}

function formatDispose(value) {
  var v = normalize(value);
  if (v === 'Accept') return TEXTS.disposeAccept;
  if (v === 'Refuse') return TEXTS.disposeRefuse;
  if (v === 'RefNo') return '派工';
  return v ? '未定' : '';
}

function clampProgress(progress) {
  return Math.max(0, Math.min(1, Number(progress) || 0));
}

function buildDrawerPanelStyle(translateY, transition) {
  var t = typeof translateY === 'number' ? Math.max(0, translateY) + 'px' : (translateY || DRAWER_OPEN_TRANSLATE);
  return 'transform: translate3d(0, ' + t + ', 0); transition: ' + (transition || 'none') + ';';
}

function buildDrawerBackdropStyle(progress, transition, maxAlpha, maxBlurRpx) {
  var p = clampProgress(progress);
  var alpha = ((Number(maxAlpha) || 0) * p).toFixed(3);
  var blur = ((Number(maxBlurRpx) || 0) * p).toFixed(2);
  return 'background: rgba(15, 23, 42, ' + alpha + '); backdrop-filter: blur(' + blur + 'rpx); -webkit-backdrop-filter: blur(' + blur + 'rpx); transition: ' + (transition || 'none') + ';';
}

function getDrawerBackdropProgress(offset) {
  return 1 - clampProgress((Number(offset) || 0) / DRAWER_PROGRESS_DISTANCE);
}

function shouldCloseDrawer(deltaX, deltaY) {
  return deltaY > DRAWER_CLOSE_THRESHOLD && Math.abs(deltaY) > Math.abs(deltaX) * DRAWER_VERTICAL_RATIO;
}

function paletteFor(status, dispose) {
  var s = normalize(status);
  var d = normalize(dispose);
  if (d === 'Refuse') return DISPOSE_PALETTE.Refuse;
  if (d === 'RefNo') return DISPOSE_PALETTE.RefNo;
  if (d === 'Accept') return DISPOSE_PALETTE.Accept;
  if (s === 'Cancel') return STATUS_PALETTE.Cancel;
  if (s === 'Delay') return STATUS_PALETTE.Delay;
  if (s === 'Normal' && !d) return STATUS_PALETTE.Delay;
  return STATUS_PALETTE.default;
}

function canDispatchItem(item) {
  // 查询范围与派工资格分开；按钮、详情和提交统一使用服务端给出的资格。
  return normalize(read(item || {}, ['dispose', 'Dispose'])) === 'Accept'
    && read(item || {}, ['canDispatch', 'CanDispatch']) === true;
}

function decorateItem(raw, index) {
  var item = raw || {};
  var status = normalize(read(item, ['status', 'Status']));
  var dispose = normalize(read(item, ['dispose', 'Dispose']));
  var customerName = normalize(read(item, ['customerName', 'CustomerName'])) || '-';
  var refNo = normalize(read(item, ['refNo', 'RefNo']));
  var swo = normalize(read(item, ['swo', 'Swo', 'SWO']));
  var area = normalize(read(item, ['area', 'Area']));
  var region = normalize(read(item, ['region', 'Region']));
  var city = normalize(read(item, ['city', 'City']));
  var type = normalize(read(item, ['type', 'Type']));
  var creator = normalize(read(item, ['creator', 'Creator']));
  var createTime = normalize(read(item, ['createTimeText', 'CreateTimeText', 'createTime', 'CreateTime']));
  var planDate = normalize(read(item, ['planDateText', 'PlanDateText', 'planDate', 'PlanDate']));
  var worker = normalize(read(item, ['worker', 'Worker']));
  var mobile = normalize(read(item, ['mobile', 'Mobile']));
  var tqWorker = normalize(read(item, ['tqWorker', 'TqWorker']));
  var memo = normalize(read(item, ['memo', 'Memo']));
  var palette = paletteFor(status, dispose);
  var statusZh = formatStatus(status) || '未知';
  var disposeZh = formatDispose(dispose) || '未定';

  return {
    id: normalize(read(item, ['id', 'Id'])),
    refNo: refNo,
    customerName: customerName,
    refLabel: refNo || swo || '-',
    areaText: joinParts([area, region, city]),
    swoTypeText: joinParts([swo, type]),
    creatorText: joinParts([creator, createTime]),
    planText: joinParts([planDate, worker, mobile]),
    statusText: joinParts([statusZh, disposeZh, tqWorker]),
    memoText: memo || '-',
    hasMemo: !!memo,
    canDispatch: canDispatchItem(item),
    accentStyle: 'background:' + palette.accent + ';',
    pillStyle: palette.pill,
    _motionDelay: 120 + index * 84 + (index % 3) * 28,
    raw: item
  };
}

function makeEmptyForm() {
  return {
    id: '',
    refNo: '',
    customerId: '',
    customerName: '',
    tqCustomerName: '',
    sApparatusId: '',
    apparatusModel: '',
    area: '',
    tqArea: '',
    region: '',
    skRegion: '',
    city: '',
    swo: '',
    type: '',
    creator: '',
    createTimeText: '',
    status: 'Normal',
    dispose: '',
    worker: '',
    mobile: '',
    tqWorker: '',
    planDate: '',
    memo: '',
    bu: '',
    oriRefNo: '',
    repairSource: '',
    modelType: '',
    areaSummary: ''
  };
}

function formFromDetail(detail) {
  var d = detail || {};
  var planDateRaw = normalize(read(d, ['planDateText', 'PlanDateText', 'planDate', 'PlanDate']));
  var planDate = planDateRaw ? planDateRaw.slice(0, 10) : '';
  var area = normalize(read(d, ['area', 'Area']));
  var region = normalize(read(d, ['region', 'Region']));
  var city = normalize(read(d, ['city', 'City']));
  return {
    id: normalize(read(d, ['id', 'Id'])),
    refNo: normalize(read(d, ['refNo', 'RefNo'])),
    customerId: normalize(read(d, ['customerId', 'CustomerId'])),
    customerName: normalize(read(d, ['customerName', 'CustomerName'])),
    tqCustomerName: normalize(read(d, ['tqCustomerName', 'TqCustomerName'])),
    sApparatusId: normalize(read(d, ['sApparatusId', 'SApparatusId', 'SApparatusID'])),
    apparatusModel: normalize(read(d, ['apparatusModel', 'ApparatusModel'])),
    area: area,
    tqArea: normalize(read(d, ['tqArea', 'TqArea'])),
    region: region,
    skRegion: normalize(read(d, ['skRegion', 'SkRegion'])),
    city: city,
    swo: normalize(read(d, ['swo', 'Swo', 'SWO'])),
    type: normalize(read(d, ['type', 'Type'])),
    creator: normalize(read(d, ['creator', 'Creator'])),
    createTimeText: normalize(read(d, ['createTimeText', 'CreateTimeText', 'createTime', 'CreateTime'])),
    status: normalize(read(d, ['status', 'Status'])) || 'Normal',
    dispose: normalize(read(d, ['dispose', 'Dispose'])),
    worker: normalize(read(d, ['worker', 'Worker'])),
    mobile: normalize(read(d, ['mobile', 'Mobile'])),
    tqWorker: normalize(read(d, ['tqWorker', 'TqWorker'])),
    planDate: planDate,
    memo: normalize(read(d, ['memo', 'Memo'])),
    bu: normalize(read(d, ['bu', 'Bu'])),
    oriRefNo: normalize(read(d, ['oriRefNo', 'OriRefNo'])),
    repairSource: normalize(read(d, ['repairSource', 'RepairSource'])),
    modelType: normalize(read(d, ['modelType', 'ModelType'])),
    areaSummary: joinParts([area, region, city])
  };
}

function findIndex(list, value) {
  var v = normalize(value);
  if (!v) return 0;
  var arr = list || [];
  for (var i = 0; i < arr.length; i += 1) {
    if (normalize(arr[i]) === v) return i;
  }
  return 0;
}

function requestApi(path, data) {
  var apiBaseUrl = avatar.getApiBaseUrl();
  var sessionId = auth.getSessionId();
  var context = auth.captureSessionContext();
  if (!apiBaseUrl) return Promise.reject(new Error(TEXTS.missingApiBaseUrl));
  if (!sessionId) {
    auth.handleUnauthorized({ context: context });
    return Promise.reject(Object.assign(new Error(TEXTS.missingSession), { discarded: true }));
  }
  return new Promise(function (resolve, reject) {
    wx.request({
      url: avatar.joinApiUrl(path, apiBaseUrl),
      method: 'POST',
      timeout: REQUEST_TIMEOUT_MS,
      header: { 'content-type': 'application/json' },
      data: Object.assign({ sessionId: sessionId }, data || {}),
      success: function (res) {
        if (!auth.isCurrentSession(context)) {
          reject(Object.assign(new Error('请求身份已变更'), { discarded: true }));
          return;
        }
        var body = res.data;
        if (res.statusCode === 401 || auth.isAuthFailure(body)) {
          auth.handleUnauthorized({ context: context });
          reject(Object.assign(new Error(TEXTS.missingSession), { discarded: true }));
          return;
        }
        if (res.statusCode < 200 || res.statusCode >= 300) {
          reject(new Error(TEXTS.requestFailed + ' (' + res.statusCode + ')'));
          return;
        }
        if (typeof body === 'string') {
          reject(new Error(body.indexOf('<html') >= 0 ? TEXTS.htmlResponse : TEXTS.invalidResponse));
          return;
        }
        if (!body || body.success === false) {
          reject(new Error((body && (body.message || body.msg || body.resultType)) || TEXTS.requestFailed));
          return;
        }
        auth.touchActiveTime && auth.touchActiveTime();
        resolve(body.data || body.Data || {});
      },
      fail: function (error) {
        if (!auth.isCurrentSession(context)) {
          reject(Object.assign(new Error('请求身份已变更'), { discarded: true }));
          return;
        }
        reject(new Error(error && error.errMsg ? error.errMsg : TEXTS.requestFailed));
      }
    });
  });
}

// 旧页要求登录，所有进入路径先通过公共准入再初始化业务。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  behaviors: [overlayBackIntercept],

  data: Object.assign({
    pageTitle: PAGE_TITLE,
    resultTitle: DEFAULT_RESULT_TITLE,
    summaryText: '',
    detailTitle: TEXTS.detailTitleEdit,
    detailSubtitle: '',
    texts: TEXTS,
    refuseReasons: REFUSE_REASONS,
    refuseTypeIndex: 0,
    skeletonRows: SKELETON_ROWS,
    isEntered: false,
    hasLoaded: false,
    hasListError: false,
    listLoadState: 'hidden',
    isSaving: false,
    isLoading: false,
    isLoadingMore: false,
    hasMore: true,
    pageNo: 1,
    pageSize: DEFAULT_PAGE_SIZE,
    totalCount: 0,
    listData: [],
    mode: 'default',
    keyword: '',
    searchVisible: false,
    searchEntered: false,
    searchPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
    searchBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION, DRAWER_CONFIGS.search.backdropMaxAlpha, DRAWER_CONFIGS.search.backdropMaxBlurRpx),
    detailVisible: false,
    detailEntered: false,
    detailPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
    detailBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION, DRAWER_CONFIGS.detail.backdropMaxAlpha, DRAWER_CONFIGS.detail.backdropMaxBlurRpx),
    areaOptions: [ALL],
    regionOptions: [ALL],
    cityOptions: [ALL],
    typeOptions: [ALL],
    statusOptions: STATUS_VALUE_OPTIONS.slice(),
    statusLabels: STATUS_LABEL_OPTIONS.slice(),
    disposeOptions: DISPOSE_VALUE_OPTIONS.slice(),
    disposeLabels: DISPOSE_LABEL_OPTIONS.slice(),
    filterArea: 0,
    filterRegion: 0,
    filterCity: 0,
    filterType: 0,
    filterStatus: 0,
    filterDispose: 0,
    filterCustomerName: '',
    filterSwo: '',
    filterCreateFrom: '',
    filterCreateTo: '',
    filterPlanFrom: '',
    filterPlanTo: '',
    detailLoaded: false,
    dispatchOnly: false,
    activeTab: 'info',
    detailTabs: DETAIL_TABS,
    detailTabIndex: 0,
    showDetailTabs: false,
    detailRefLabel: '',
    isPopupContentEntered: false,
    detailContentVisible: true,
    detail: {},
    form: makeEmptyForm(),
    customerKeyword: '',
    customerOptions: [{ customerId: '', customerName: '', displayText: '请选择用户' }],
    customerIndex: 0,
    deviceOptions: [{ sApparatusId: '', displayText: '请选择数坤设备' }],
    deviceIndex: 0,
    customersLoading: false,
    devicesLoading: false,
    statusForm: { status: 'Normal', dispose: '', acceptWorker: '', refuseType: '', refuseDetail: '' },
    dispatchForm: { dispatchWorker: '', dispatchDate: '', dispatchHours: '', dispatchMemo: '' },
    statusDetailMotionState: 'collapsed', // collapsed | opening | open | closing
    statusBodyMotionState: '',           // '' | visible | fading-in | fading-out
    detailScrollIntoView: '',
    logList: []
  }, getNavLayout()),

  onLoad: function () {
    this._optionsSeq = 0;
    this._detailSeq = 0;
    this._logsSeq = 0;
    this.syncNavLayout();
    this.loadOptions().catch(function () {});
    this.loadList({ reset: true, mode: 'default' }).catch(function () {});
  },

  onShow: function () {
    this.syncNavLayout();
  },

  onUnload: function () {
    this._disposed = true;
    if (this._pagination) this._pagination.dispose();
    this._detailSeq = (this._detailSeq || 0) + 1;
    this.clearTimer('_enterTimer');
    this.clearTimer('_contentEnterTimer');
    this.clearTimer('_tabTransitionTimer');
    this.clearTimer('_statusBodySwitchTimer');
    this.clearTimer('_statusDetailMotionTimer');
    this.clearTimer('_statusScrollTimer');
    this.clearTimer(DRAWER_CONFIGS.search.enterTimerProp);
    this.clearTimer(DRAWER_CONFIGS.search.closeTimerProp);
    this.clearTimer(DRAWER_CONFIGS.detail.enterTimerProp);
    this.clearTimer(DRAWER_CONFIGS.detail.closeTimerProp);
  },

  onPullDownRefresh: function () {
    return this.loadList({ reset: true, useApplied: true, stopRefresh: true });
  },

  onReachBottom: function () {
    if (!this.data.hasMore || this.data.isLoadingMore || this.data.isLoading) return;
    if (this.data.searchVisible || this.data.detailVisible) return;
    this.loadList({ reset: false, mode: this.data.mode }).catch(function () {});
  },

  goBack: function () {
    if (this.data.detailVisible) { this.closeDetail(); return; }
    if (this.data.searchVisible) { this.closeSearch(); return; }
    if (getCurrentPages().length > 1) wx.navigateBack();
    else wx.reLaunch({ url: '/pages/Home/Home' });
  },

  noop: function () {},

  syncNavLayout: function () {
    this.setData(getNavLayout());
  },

  triggerContentEnter: function (isCurrent) {
    var self = this;
    self.clearTimer('_enterTimer');
    self.setData({ isEntered: false });
    self._enterTimer = setTimeout(function () {
      self._enterTimer = null;
      if ((!isCurrent || isCurrent()) && !self._disposed) self.setData({ isEntered: true });
    }, ENTER_DELAY_MS);
  },

  clearTimer: function (key) {
    if (this[key]) {
      clearTimeout(this[key]);
      this[key] = null;
    }
  },

  /* ====================== drawer base ====================== */

  resetDrawerDragState: function (drawerKey) {
    this['_' + drawerKey + 'TouchStartX'] = 0;
    this['_' + drawerKey + 'TouchStartY'] = 0;
    this['_' + drawerKey + 'DragOffset'] = 0;
    this['_' + drawerKey + 'Dragging'] = false;
  },

  setDrawerVisualState: function (drawerKey, translateY, panelTransition, backdropProgress, backdropTransition) {
    var config = DRAWER_CONFIGS[drawerKey];
    if (!config) return;
    var nextData = {};
    nextData[config.styleField] = buildDrawerPanelStyle(translateY, panelTransition);
    nextData[config.backdropStyleField] = buildDrawerBackdropStyle(backdropProgress, backdropTransition, config.backdropMaxAlpha, config.backdropMaxBlurRpx);
    this.setData(nextData);
  },

  openDrawer: function (drawerKey, extraData) {
    var config = DRAWER_CONFIGS[drawerKey];
    if (!config) return;
    var self = this;
    self.clearTimer(config.closeTimerProp);
    self.clearTimer(config.enterTimerProp);
    self.resetDrawerDragState(drawerKey);
    var nextData = Object.assign({}, extraData || {});
    nextData[config.visibleField] = true;
    nextData[config.enteredField] = false;
    nextData[config.styleField] = buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION);
    nextData[config.backdropStyleField] = buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION, config.backdropMaxAlpha, config.backdropMaxBlurRpx);
    self.setData(nextData);
    self[config.enterTimerProp] = setTimeout(function () {
      self[config.enterTimerProp] = null;
      var enteredData = {};
      enteredData[config.enteredField] = true;
      self.setData(enteredData);
      self.setDrawerVisualState(drawerKey, DRAWER_OPEN_TRANSLATE, DRAWER_PANEL_TRANSITION, 1, DRAWER_BACKDROP_TRANSITION);
    }, DRAWER_OPEN_DELAY_MS);
  },

  closeDrawer: function (drawerKey) {
    if (drawerKey === 'detail') this._detailSeq = (this._detailSeq || 0) + 1;
    var config = DRAWER_CONFIGS[drawerKey];
    if (!config) return;
    var self = this;
    self.clearTimer(config.enterTimerProp);
    self.clearTimer(config.closeTimerProp);
    self.resetDrawerDragState(drawerKey);
    var enteredData = {};
    enteredData[config.enteredField] = false;
    self.setData(enteredData);
    self.setDrawerVisualState(drawerKey, DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION, 0, DRAWER_BACKDROP_TRANSITION);
    self[config.closeTimerProp] = setTimeout(function () {
      self[config.closeTimerProp] = null;
      var hideData = {};
      hideData[config.visibleField] = false;
      hideData[config.styleField] = buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION);
      hideData[config.backdropStyleField] = buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION, config.backdropMaxAlpha, config.backdropMaxBlurRpx);
      // page-meta 按 visible 锁背景到关闭结束，不固定根节点或回滚滚动位置。
      self.setData(hideData);
    }, DRAWER_ANIMATION_MS);
  },

  handleDrawerTouchStart: function (drawerKey, e) {
    var t = e && e.touches && e.touches[0];
    if (!t) return;
    this['_' + drawerKey + 'TouchStartX'] = Number(t.clientX) || 0;
    this['_' + drawerKey + 'TouchStartY'] = Number(t.clientY) || 0;
    this['_' + drawerKey + 'DragOffset'] = 0;
    this['_' + drawerKey + 'Dragging'] = true;
    this.setDrawerVisualState(drawerKey, 0, 'none', 1, 'none');
  },

  handleDrawerTouchMove: function (drawerKey, e) {
    if (!this['_' + drawerKey + 'Dragging']) return;
    var t = e && e.touches && e.touches[0];
    var startX = this['_' + drawerKey + 'TouchStartX'];
    var startY = this['_' + drawerKey + 'TouchStartY'];
    if (!t || (!startX && !startY)) return;
    var deltaX = (Number(t.clientX) || 0) - startX;
    var deltaY = (Number(t.clientY) || 0) - startY;
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 12) return;
    var offset = Math.max(0, deltaY);
    this['_' + drawerKey + 'DragOffset'] = offset;
    this.setDrawerVisualState(drawerKey, offset, 'none', getDrawerBackdropProgress(offset), 'none');
  },

  finishDrawerTouch: function (drawerKey, e) {
    var t = e && e.changedTouches && e.changedTouches[0];
    var startX = this['_' + drawerKey + 'TouchStartX'];
    var startY = this['_' + drawerKey + 'TouchStartY'];
    var offset = this['_' + drawerKey + 'DragOffset'] || 0;
    this['_' + drawerKey + 'TouchStartX'] = 0;
    this['_' + drawerKey + 'TouchStartY'] = 0;
    this['_' + drawerKey + 'DragOffset'] = 0;
    this['_' + drawerKey + 'Dragging'] = false;
    if (!t || (!startX && !startY)) {
      this.setDrawerVisualState(drawerKey, 0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      return;
    }
    var deltaX = (Number(t.clientX) || 0) - startX;
    var deltaY = (Number(t.clientY) || 0) - startY;
    if (shouldCloseDrawer(deltaX, deltaY)) {
      if (drawerKey === 'search') this.closeSearch();
      else this.closeDetail();
      return;
    }
    if (offset > 0) {
      this.setDrawerVisualState(drawerKey, 0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      return;
    }
    this.setDrawerVisualState(drawerKey, 0, DRAWER_PANEL_TRANSITION, 1, DRAWER_BACKDROP_TRANSITION);
  },

  /* ====================== search drawer ====================== */

  openSearch: function () {
    if (this.data.searchVisible) return;
    this.openDrawer('search');
  },

  closeSearch: function () {
    if (!this.data.searchVisible) return;
    this.closeDrawer('search');
  },

  handleSearchTouchStart: function (e) { this.handleDrawerTouchStart('search', e); },
  handleSearchTouchMove: function (e) { this.handleDrawerTouchMove('search', e); },
  finishSearchTouch: function (e) { this.finishDrawerTouch('search', e); },

  /* ====================== detail drawer ====================== */

  openAddDetail: function () {
    this._detailSeq = (this._detailSeq || 0) + 1;
    this._customerSeq = (this._customerSeq || 0) + 1;
    this._deviceSeq = (this._deviceSeq || 0) + 1;
    this.clearTimer('_tabTransitionTimer');
    var nextData = {
      detailLoaded: true,
      dispatchOnly: false,
      activeTab: 'info',
      detailTabIndex: 0,
      showDetailTabs: false,
      detailRefLabel: '',
      isPopupContentEntered: false,
      detailContentVisible: true,
      detail: {},
      form: makeEmptyForm(),
      customerKeyword: '',
      customerOptions: [{ customerId: '', customerName: '', displayText: '请选择用户' }],
      customerIndex: 0,
      deviceOptions: [{ sApparatusId: '', displayText: '请选择数坤设备' }],
      deviceIndex: 0,
      customersLoading: false,
      devicesLoading: false,
      statusForm: { status: 'Normal', dispose: '', acceptWorker: '', refuseType: '', refuseDetail: '' },
      dispatchForm: { dispatchWorker: '', dispatchDate: '', dispatchHours: '', dispatchMemo: '' },
      statusDetailMotionState: 'collapsed',
      statusBodyMotionState: '',
      detailScrollIntoView: '',
      logList: [],
      detailTitle: TEXTS.detailTitleAdd,
      detailSubtitle: TEXTS.detailSubtitleAdd,
      refuseTypeIndex: 0
    };
    this.openDrawer('detail', nextData);
    this.scheduleContentEnter();
  },

  openDetail: function (e) {
    var index = Number(e.currentTarget.dataset.index) || 0;
    var item = this.data.listData[index];
    if (!item) return;
    this.clearTimer('_tabTransitionTimer');
    this.openDrawer('detail', {
      detailLoaded: false,
      dispatchOnly: false,
      activeTab: 'info',
      detailTabIndex: 0,
      showDetailTabs: true,
      detailRefLabel: item.refLabel,
      isPopupContentEntered: false,
      detailContentVisible: true,
      detail: item.raw || {},
      form: formFromDetail(item.raw || {}),
      statusForm: { status: 'Normal', dispose: '', acceptWorker: '', refuseType: '', refuseDetail: '' },
      dispatchForm: { dispatchWorker: '', dispatchDate: '', dispatchHours: '', dispatchMemo: '' },
      statusDetailMotionState: 'collapsed',
      statusBodyMotionState: '',
      detailScrollIntoView: '',
      logList: [],
      detailTitle: TEXTS.detailTitleEdit,
      detailSubtitle: TEXTS.detailSubtitleEdit,
      refuseTypeIndex: 0
    });
    this.fetchDetail(item);
  },

  openDispatchDetail: function (e) {
    var index = Number(e.currentTarget.dataset.index) || 0;
    var item = this.data.listData[index];
    if (!item) return;
    if (!canDispatchItem(item.raw)) {
      wx.showToast({ title: '必须工程师为本人或者经理派工', icon: 'none' });
      return;
    }
    this.clearTimer('_tabTransitionTimer');
    this.openDrawer('detail', {
      detailLoaded: false,
      dispatchOnly: true,
      activeTab: 'info',
      detailTabIndex: 0,
      showDetailTabs: false,
      detailRefLabel: item.refLabel,
      isPopupContentEntered: false,
      detailContentVisible: true,
      detail: item.raw || {},
      form: formFromDetail(item.raw || {}),
      dispatchForm: { dispatchWorker: '', dispatchDate: '', dispatchHours: '', dispatchMemo: '' },
      statusDetailMotionState: 'collapsed',
      statusBodyMotionState: '',
      detailScrollIntoView: '',
      logList: [],
      detailTitle: TEXTS.detailTitleDispatch,
      detailSubtitle: TEXTS.detailSubtitleDispatch,
      refuseTypeIndex: 0
    });
    this.fetchDetail(item, true);
  },

  closeDetail: function () {
    if (!this.data.detailVisible) return;
    // 关闭抽屉立即失效详情请求和待确认的保存，不能在确认返回后写入已经离开的工单。
    this._detailSeq = (this._detailSeq || 0) + 1;
    this.clearTimer('_contentEnterTimer');
    this.clearTimer('_tabTransitionTimer');
    this.clearTimer('_statusBodySwitchTimer');
    this.setData({ isPopupContentEntered: false, statusDetailMotionState: 'collapsed', statusBodyMotionState: '', detailScrollIntoView: '' });
    this.closeDrawer('detail');
  },

  scheduleContentEnter: function () {
    var self = this;
    self.clearTimer('_contentEnterTimer');
    self.setData({ isPopupContentEntered: false });
    self._contentEnterTimer = setTimeout(function () {
      self._contentEnterTimer = null;
      if (self.data.detailVisible) {
        self.setData({ isPopupContentEntered: true });
      }
    }, 220);
  },

  handleDetailTouchStart: function (e) { this.handleDrawerTouchStart('detail', e); },
  handleDetailTouchMove: function (e) { this.handleDrawerTouchMove('detail', e); },
  finishDetailTouch: function (e) { this.finishDrawerTouch('detail', e); },

  fetchDetail: function (item, isDispatch) {
    var self = this;
    var seq = (this._detailSeq || 0) + 1;
    this._detailSeq = seq;
    return pageCache.load(API.detail, { id: item.id, refNo: item.refNo }, () => requestApi(API.detail, { id: item.id, refNo: item.refNo })).then(function (loaded) {
      if (self._disposed || !pageCache.isCurrent(loaded.token) || !self.data.detailVisible) return;
      var detail = loaded.value;
      if (seq !== self._detailSeq) return;
      if (isDispatch && !canDispatchItem(detail)) {
        self.closeDetail();
        wx.showToast({ title: '工单状态或派工资格已变化，请刷新列表', icon: 'none' });
        return;
      }
      var form = formFromDetail(detail);
      var statusForm = {
        status: form.status,
        dispose: form.dispose,
        acceptWorker: form.tqWorker,
        refuseType: normalize(read(detail, ['refuseType', 'RefuseType'])),
        refuseDetail: normalize(read(detail, ['refuseDetail', 'RefuseDetail']))
      };
      var dispatchForm = isDispatch
        ? { dispatchWorker: form.tqWorker || form.worker, dispatchDate: '', dispatchHours: '', dispatchMemo: '' }
        : self.data.dispatchForm;
      self.setData({
        detail: detail,
        form: form,
        statusForm: statusForm,
        dispatchForm: dispatchForm,
        detailLoaded: true,
        detailRefLabel: form.swo || form.refNo || self.data.detailRefLabel || '',
        refuseTypeIndex: findIndex(REFUSE_REASONS, statusForm.refuseType),
        statusDetailMotionState: statusForm.dispose ? 'open' : 'collapsed',
        statusBodyMotionState: statusForm.dispose ? 'visible' : ''
      });
      self.scheduleContentEnter();
    }).catch(function (error) {
      if (error.discarded || self._disposed || seq !== self._detailSeq || !self.data.detailVisible) return;
      self.setData({ detailLoaded: false });
      self.scheduleContentEnter();
      wx.showToast({ title: error.message || TEXTS.loadFailed, icon: 'none' });
    });
  },

  /* ====================== tabs ====================== */

  switchTab: function (e) {
    var tab = e.currentTarget.dataset.tab;
    if (!tab || tab === this.data.activeTab) return;
    var nextIndex = tabIndexOf(tab);
    var self = this;
    this.clearTimer('_tabTransitionTimer');
    this.setData({ detailTabIndex: nextIndex, detailContentVisible: false });
    this._tabTransitionTimer = setTimeout(function () {
      self._tabTransitionTimer = null;
      self.setData({ activeTab: tab, detailContentVisible: true });
      if (tab === 'logs') self.loadLogs().catch(function () {});
    }, TAB_TRANSITION_MS);
  },

  /* ====================== options + list ====================== */

  loadOptions: function () {
    var self = this;
    var seq = (this._optionsSeq || 0) + 1;
    this._optionsSeq = seq;
    return requestApi(API.options, {}).then(function (data) {
      if (seq !== self._optionsSeq) return;
      self.setData({
        areaOptions: allOptions(data.areaOptions || data.AreaOptions),
        regionOptions: allOptions(data.regionOptions || data.RegionOptions),
        cityOptions: allOptions(data.cityOptions || data.CityOptions),
        typeOptions: allOptions(data.typeOptions || data.TypeOptions)
      });
    });
  },

  buildFilters: function () {
    var filters = {
      area: optionValue(this.data.areaOptions, this.data.filterArea),
      region: optionValue(this.data.regionOptions, this.data.filterRegion),
      city: optionValue(this.data.cityOptions, this.data.filterCity),
      type: optionValue(this.data.typeOptions, this.data.filterType),
      status: optionValue(this.data.statusOptions, this.data.filterStatus),
      dispose: optionValue(this.data.disposeOptions, this.data.filterDispose),
      customerName: normalize(this.data.filterCustomerName),
      swo: normalize(this.data.filterSwo),
      createTimeFrom: normalize(this.data.filterCreateFrom),
      createTimeTo: normalize(this.data.filterCreateTo),
      planDateFrom: normalize(this.data.filterPlanFrom),
      planDateTo: normalize(this.data.filterPlanTo)
    };
    Object.keys(filters).forEach(function (key) {
      if (key !== 'customerName' && key !== 'swo' && isAll(filters[key])) filters[key] = '';
    });
    return filters;
  },

  resolveResultTitle: function (mode) {
    if (mode === 'keyword') return KEYWORD_RESULT_TITLE;
    if (mode === 'filter') return SEARCH_RESULT_TITLE;
    return DEFAULT_RESULT_TITLE;
  },

  getPagination: function () {
    var self = this;
    if (!this._pagination) this._pagination = createPagination({
      pageSize: DEFAULT_PAGE_SIZE,
      fetchPage: function (request) { return self.fetchListPage(request); },
      onChange: function (state, event) { self.applyPagination(state, event); }
    });
    return this._pagination;
  },

  loadList: function (opts) {
    opts = opts || {};
    if (opts.reset === false) return this.getPagination().loadMore();
    this.clearTimer('_contentEnterTimer');
    this.clearTimer('_enterTimer');
    var mode = opts.mode || this.data.mode || 'default';
    var query = opts.useApplied && this._appliedQuery ? this._appliedQuery : {
      mode: mode, keyword: mode === 'keyword' ? this.data.keyword : '',
      filters: mode === 'filter' ? this.buildFilters() : {}
    };
    this._appliedQuery = JSON.parse(JSON.stringify(query));
    this.setData({ mode: query.mode });
    return this.getPagination().reload(query, { stopRefresh: !!opts.stopRefresh });
  },

  retryList: function () { return this.getPagination().retry(); },

  fetchListPage: function (request) {
    return requestApi(API.list, Object.assign({}, request.query, {
      pageNo: request.pageNo, pageSize: request.pageSize
    })).then(function (data) {
      var list = (data.list || data.List || []).map(decorateItem);
      var totalCount = Math.max(Number(data.totalCount || data.TotalCount) || 0, request.loadedCount + list.length);
      return { list: list, pageNo: Number(data.pageNo || data.PageNo) || request.pageNo,
        pageSize: Number(data.pageSize || data.PageSize) || request.pageSize, totalCount: totalCount,
        hasMore: typeof data.hasMore === 'boolean' ? data.hasMore
          : typeof data.HasMore === 'boolean' ? data.HasMore : request.loadedCount + list.length < totalCount };
    });
  },

  applyPagination: function (state, event) {
    var patch = { isLoading: state.isLoading, isLoadingMore: state.isLoadingMore,
      hasListError: state.errorPhase === 'reload',
      listLoadState: !state.list.length || state.isLoading ? 'hidden' : state.isLoadingMore ? 'loading'
        : state.errorPhase === 'more' ? 'error' : !state.hasMore ? 'finished' : 'hidden' };
    if (event.type === 'start' || event.type === 'discarded') { this.setData(patch); return; }
    Object.assign(patch, { listData: state.list, pageNo: state.pageNo, pageSize: state.pageSize,
      totalCount: state.totalCount, hasMore: state.hasMore, hasLoaded: state.hasLoaded,
      resultTitle: this.resolveResultTitle(event.query.mode), summaryText: '共 ' + state.totalCount + ' 条记录' });
    this.setData(patch);
    if (!event.append) this.triggerContentEnter(event.isCurrent);
    if (event.meta.stopRefresh) wx.stopPullDownRefresh();
  },

  loadLogs: function () {
    var self = this;
    var form = this.data.form || {};
    if (!form.id && !form.refNo) return Promise.resolve();
    var seq = (this._logsSeq || 0) + 1;
    this._logsSeq = seq;
    return requestApi(API.logs, { shuKunId: form.id, refNo: form.refNo, top: 50 }).then(function (data) {
      if (seq !== self._logsSeq) return;
      var rawList = data.list || data.List || [];
      var logList = rawList.map(function (raw) {
        var content = normalize(read(raw, ['content', 'Content']));
        var recorder = normalize(read(raw, ['recorder', 'Recorder']));
        var time = normalize(read(raw, ['recordTimeText', 'RecordTimeText', 'recordTime', 'RecordTime']));
        return {
          id: normalize(read(raw, ['id', 'Id'])) || ('log-' + Math.random().toString(36).slice(2, 8)),
          content: content || '-',
          metaText: joinParts([recorder, time], ' · ')
        };
      });
      self.setData({ logList: logList });
    });
  },

  /* ====================== form input handlers ====================== */

  onKeywordInput: function (e) {
    this.setData({ keyword: e.detail.value || '' });
  },

  onTextInput: function (e) {
    var field = e.currentTarget.dataset.field;
    var next = {}; next[field] = e.detail.value || '';
    this.setData(next);
  },

  clearTextInput: function (e) {
    var field = e.currentTarget.dataset.field;
    if (!field) return;
    var next = {}; next[field] = '';
    this.setData(next);
  },

  onPickerChange: function (e) {
    var field = e.currentTarget.dataset.field;
    var next = {}; next[field] = Number(e.detail.value) || 0;
    this.setData(next);
  },

  onDateChange: function (e) {
    var field = e.currentTarget.dataset.field;
    var next = {}; next[field] = e.detail.value || '';
    this.setData(next);
  },

  onCustomerKeywordInput: function (e) {
    this._customerSeq = (this._customerSeq || 0) + 1;
    this.setData({ customerKeyword: e.detail.value || '', customersLoading: false });
  },

  searchCustomers: function () {
    if (this.data.form.id || this.data.isSaving) return;
    var self = this;
    var keyword = normalize(this.data.customerKeyword);
    var seq = this._customerSeq = (this._customerSeq || 0) + 1;
    var detailSeq = this._detailSeq;
    this._deviceSeq = (this._deviceSeq || 0) + 1;
    // 重查和切换客户立即清设备，旧请求即使晚到也不能把设备串到另一个客户。
    this.setData({
      customerOptions: [{ customerId: '', customerName: '', displayText: '请选择用户' }], customerIndex: 0,
      deviceOptions: [{ sApparatusId: '', displayText: '请选择数坤设备' }], deviceIndex: 0,
      customersLoading: !!keyword, devicesLoading: false,
      form: Object.assign({}, this.data.form, { customerId: '', tqCustomerName: '', sApparatusId: '', apparatusModel: '', bu: '', modelType: '' })
    });
    if (!keyword) return Promise.resolve();
    var isCurrent = function () {
      return !self._disposed && self.data.detailVisible && !self.data.form.id
        && seq === self._customerSeq && detailSeq === self._detailSeq;
    };
    return requestApi(API.customers, { keyword: keyword, top: 100 }).then(function (data) {
      if (!isCurrent()) return;
      var list = (data.list || data.List || []).map(function (item) {
        return {
          customerId: normalize(read(item, ['customerId', 'CustomerId'])),
          customerName: normalize(read(item, ['customerName', 'CustomerName'])),
          displayText: normalize(read(item, ['displayText', 'DisplayText', 'customerName', 'CustomerName']))
        };
      });
      self.setData({ customerOptions: self.data.customerOptions.slice(0, 1).concat(list) });
      if (!list.length) wx.showToast({ title: '未找到匹配用户', icon: 'none' });
    }).catch(function (error) {
      if (isCurrent() && !error.discarded) wx.showToast({ title: error.message || TEXTS.loadFailed, icon: 'none' });
    }).finally(function () {
      if (isCurrent()) self.setData({ customersLoading: false });
    });
  },

  onCustomerChange: function (e) {
    if (this.data.form.id || this.data.isSaving) return;
    var self = this;
    var index = Number(e.detail.value) || 0;
    var customer = this.data.customerOptions[index] || this.data.customerOptions[0];
    var customerId = normalize(customer.customerId);
    var seq = this._deviceSeq = (this._deviceSeq || 0) + 1;
    var detailSeq = this._detailSeq;
    this.setData({
      customerIndex: index, deviceIndex: 0,
      deviceOptions: [{ sApparatusId: '', displayText: '请选择数坤设备' }], devicesLoading: !!customerId,
      form: Object.assign({}, this.data.form, {
        customerId: customerId, tqCustomerName: normalize(customer.customerName),
        sApparatusId: '', apparatusModel: '', bu: '', modelType: ''
      })
    });
    if (!customerId) return Promise.resolve();
    var isCurrent = function () {
      return !self._disposed && self.data.detailVisible && !self.data.form.id
        && seq === self._deviceSeq && detailSeq === self._detailSeq && self.data.form.customerId === customerId;
    };
    return requestApi(API.devices, { customerId: customerId }).then(function (data) {
      if (!isCurrent()) return;
      var list = (data.list || data.List || []).map(function (item) {
        return {
          sApparatusId: normalize(read(item, ['sApparatusId', 'SApparatusId'])),
          apparatusModel: normalize(read(item, ['apparatusModel', 'ApparatusModel'])),
          bu: normalize(read(item, ['bu', 'Bu'])), modelType: normalize(read(item, ['modelType', 'ModelType'])),
          displayText: normalize(read(item, ['displayText', 'DisplayText', 'apparatusModel', 'ApparatusModel']))
        };
      });
      self.setData({ deviceOptions: self.data.deviceOptions.slice(0, 1).concat(list) });
      if (!list.length) wx.showToast({ title: '该用户无数坤设备，请先添加数坤设备', icon: 'none' });
    }).catch(function (error) {
      if (isCurrent() && !error.discarded) wx.showToast({ title: error.message || TEXTS.loadFailed, icon: 'none' });
    }).finally(function () {
      if (isCurrent()) self.setData({ devicesLoading: false });
    });
  },

  onDeviceChange: function (e) {
    if (this.data.form.id || this.data.devicesLoading || this.data.isSaving) return;
    var index = Number(e.detail.value) || 0;
    var device = this.data.deviceOptions[index] || this.data.deviceOptions[0];
    this.setData({ deviceIndex: index, form: Object.assign({}, this.data.form, {
      sApparatusId: normalize(device.sApparatusId), apparatusModel: normalize(device.apparatusModel),
      bu: normalize(device.bu), modelType: normalize(device.modelType)
    }) });
  },

  onFormInput: function (e) {
    var form = Object.assign({}, this.data.form);
    form[e.currentTarget.dataset.field] = e.detail.value || '';
    this.setData({ form: form });
  },

  onFormDateChange: function (e) {
    var field = e.currentTarget.dataset.field;
    var form = Object.assign({}, this.data.form);
    form[field] = e.detail.value || '';
    this.setData({ form: form });
  },

  onFormStatusToggle: function (e) {
    var status = normalize(e.currentTarget.dataset.status) || 'Normal';
    var form = Object.assign({}, this.data.form, { status: status });
    this.setData({ form: form });
  },

  onStatusInput: function (e) {
    var statusForm = Object.assign({}, this.data.statusForm);
    statusForm[e.currentTarget.dataset.field] = e.detail.value || '';
    this.setData({ statusForm: statusForm });
  },

  chooseStatusResult: function (e) {
    var self = this;
    var nextDispose = e.currentTarget.dataset.dispose || '';
    var prevDispose = (this.data.statusForm && this.data.statusForm.dispose) || '';
    var baseStatusForm = Object.assign({}, this.data.statusForm, { dispose: nextDispose });
    if (nextDispose === 'Accept') {
      baseStatusForm.refuseType = '';
      baseStatusForm.refuseDetail = '';
    } else if (nextDispose === 'Refuse') {
      baseStatusForm.acceptWorker = '';
    }
    var nextRefuseIndex = nextDispose === 'Refuse' ? this.data.refuseTypeIndex : 0;

    self.clearTimer('_statusBodySwitchTimer');
    self.clearTimer('_statusDetailMotionTimer');
    self.clearTimer('_statusScrollTimer');

    // 场景 1: 首次展开（prev 空 → next 非空）
    if (!prevDispose && nextDispose) {
      self.setData({
        statusForm: baseStatusForm,
        refuseTypeIndex: nextRefuseIndex,
        statusDetailMotionState: 'opening',
        statusBodyMotionState: 'fading-in'
      });
      // 开始展开后立即触发 scroll-into-view, scroll-with-animation 让滚动节奏与展开同步
      self.triggerStatusCardScroll();
      // 展开动画结束后切到稳定 open 态
      self._statusDetailMotionTimer = setTimeout(function () {
        self._statusDetailMotionTimer = null;
        self.setData({
          statusDetailMotionState: 'open',
          statusBodyMotionState: 'visible'
        });
        // 再触发一次滚动, 兜底确保完全展开后底部对齐
        self.triggerStatusCardScroll();
      }, STATUS_DETAIL_OPEN_MS);
      return;
    }

    // 场景 2: 切换（Accept ↔ Refuse）— body 淡出, setData, body 淡入；外壳保持 open
    if (prevDispose && nextDispose && prevDispose !== nextDispose) {
      self.setData({ statusBodyMotionState: 'fading-out' });
      self._statusBodySwitchTimer = setTimeout(function () {
        self._statusBodySwitchTimer = null;
        self.setData({
          statusForm: baseStatusForm,
          refuseTypeIndex: nextRefuseIndex,
          statusBodyMotionState: 'fading-in'
        });
        self._statusBodySwitchTimer = setTimeout(function () {
          self._statusBodySwitchTimer = null;
          self.setData({ statusBodyMotionState: 'visible' });
        }, STATUS_BODY_FADE_MS + 80);
      }, STATUS_BODY_FADE_MS);
      return;
    }

    // 其他: 同选项重复点击 / 收起
    if (prevDispose && !nextDispose) {
      self.setData({
        statusForm: baseStatusForm,
        refuseTypeIndex: nextRefuseIndex,
        statusDetailMotionState: 'closing',
        statusBodyMotionState: 'fading-out'
      });
      self._statusDetailMotionTimer = setTimeout(function () {
        self._statusDetailMotionTimer = null;
        self.setData({
          statusDetailMotionState: 'collapsed',
          statusBodyMotionState: ''
        });
      }, STATUS_DETAIL_CLOSE_MS);
      return;
    }

    self.setData({ statusForm: baseStatusForm, refuseTypeIndex: nextRefuseIndex });
  },

  // scroll-into-view 触发: 通过把 detailScrollIntoView 先清空再设回 ID, 兜过同 ID 不重新滚动的问题
  triggerStatusCardScroll: function () {
    var self = this;
    self.clearTimer('_statusScrollTimer');
    if (self.data.detailScrollIntoView === STATUS_DETAIL_SCROLL_ID) {
      self.setData({ detailScrollIntoView: '' });
    }
    self._statusScrollTimer = setTimeout(function () {
      self._statusScrollTimer = null;
      if (self.data.detailVisible) {
        self.setData({ detailScrollIntoView: STATUS_DETAIL_SCROLL_ID });
      }
    }, 24);
  },

  onRefuseTypeChange: function (e) {
    var index = Number(e.detail.value) || 0;
    var statusForm = Object.assign({}, this.data.statusForm, { refuseType: index > 0 ? REFUSE_REASONS[index] : '' });
    this.setData({ refuseTypeIndex: index, statusForm: statusForm });
  },

  onDispatchInput: function (e) {
    var dispatchForm = Object.assign({}, this.data.dispatchForm);
    dispatchForm[e.currentTarget.dataset.field] = e.detail.value || '';
    this.setData({ dispatchForm: dispatchForm });
  },

  onDispatchDateChange: function (e) {
    var dispatchForm = Object.assign({}, this.data.dispatchForm, { dispatchDate: e.detail.value || '' });
    this.setData({ dispatchForm: dispatchForm });
  },

  /* ====================== submit ====================== */

  runDefaultSearch: function () {
    this.setData({ keyword: '', mode: 'default' });
    this.closeSearch();
    this.loadList({ reset: true, mode: 'default' }).catch(function () {});
  },

  runKeywordSearch: function () {
    if (!normalize(this.data.keyword)) {
      wx.showToast({ title: TEXTS.inputKeywordHint, icon: 'none' });
      return;
    }
    this.setData({ mode: 'keyword' });
    this.closeSearch();
    this.loadList({ reset: true, mode: 'keyword' }).catch(function () {});
  },

  submitFilter: function () {
    this.setData({ mode: 'filter' });
    this.closeSearch();
    this.loadList({ reset: true, mode: 'filter' }).catch(function () {});
  },

  saveSwo: function () {
    var self = this;
    if (this._saveTask) return this._saveTask;
    var form = Object.assign({}, this.data.form);
    if (!normalize(form.customerName)) {
      wx.showToast({ title: '请填写数坤用户名称', icon: 'none' });
      return;
    }
    if (!normalize(form.sApparatusId) || (!form.id && (!normalize(form.customerId) || this.data.devicesLoading))) {
      wx.showToast({ title: '请选择用户及数坤设备', icon: 'none' });
      return;
    }
    if (!normalize(form.swo)) {
      wx.showToast({ title: '请输入数坤派单号码', icon: 'none' });
      return;
    }
    if (!normalize(form.type)) {
      wx.showToast({ title: '请输入数坤派单类别', icon: 'none' });
      return;
    }
    // 旧页新增和编辑均要求业务创建时间，空值不向保存接口出站。
    if (!normalize(form.createTimeText)) {
      wx.showToast({ title: '请输入数坤派单创建时间', icon: 'none' });
      return;
    }
    // 旧 Region 保存参数对应工单区域（详情 SKRegion），不是客户省份（详情 Region）。
    // 保持原 DTO 兼容；客户区域/省份仅展示，基础保存也不夹带接拒单或正式派工快照。
    var payload = {
      id: form.id, refNo: form.refNo, customerId: form.customerId, customerName: form.customerName,
      sApparatusId: form.sApparatusId, area: form.area, region: form.skRegion,
      swo: form.swo, type: form.type, creator: form.creator, createTime: form.createTimeText,
      status: form.status, planDate: form.planDate, worker: form.worker, mobile: form.mobile, memo: form.memo
    };
    return this.runSave(API.save, payload, function (data) {
      var nextForm = Object.assign({}, form, data || {});
      self.setData({ form: nextForm });
    });
  },

  saveStatus: function () {
    var self = this;
    if (this._saveTask) return this._saveTask;
    var s = this.data.statusForm;
    var form = this.data.form;
    if (!s.dispose) {
      wx.showToast({ title: '请选择处理结果', icon: 'none' });
      return;
    }
    if (s.dispose === 'Accept' && !normalize(s.acceptWorker)) {
      wx.showToast({ title: TEXTS.fillAcceptWorker, icon: 'none' });
      return;
    }
    if (s.dispose === 'Refuse' && !normalize(s.refuseType)) {
      wx.showToast({ title: TEXTS.selectRefuseHint, icon: 'none' });
      return;
    }
    if (s.dispose === 'Refuse' && !normalize(s.refuseDetail)) {
      wx.showToast({ title: TEXTS.fillRefuseHint, icon: 'none' });
      return;
    }
    return this.runSave(API.saveStatus, {
      id: form.id,
      refNo: form.refNo,
      dispose: s.dispose,
      engineer: s.dispose === 'Accept' ? s.acceptWorker : '',
      refuseType: s.dispose === 'Refuse' ? s.refuseType : '',
      refuseDetail: s.dispose === 'Refuse' ? s.refuseDetail : ''
    }, function () {
      self.closeDetail();
    });
  },

  saveDispatch: function () {
    var self = this;
    if (this._saveTask) return this._saveTask;
    if (!this.data.detailLoaded || !canDispatchItem(this.data.detail)) {
      wx.showToast({ title: '工单尚未加载或没有派工资格', icon: 'none' });
      return;
    }
    var d = this.data.dispatchForm;
    var form = this.data.form;
    if (!normalize(d.dispatchWorker) || !normalize(d.dispatchDate) || !normalize(d.dispatchHours)) {
      wx.showToast({ title: TEXTS.fillDispatchHint, icon: 'none' });
      return;
    }
    return this.runSave(API.saveDispatch, {
      id: form.id,
      refNo: form.refNo,
      dispatchResult: 'RefNo',
      dispatchDate: d.dispatchDate,
      dispatchHours: d.dispatchHours,
      dispatchWorker: d.dispatchWorker,
      dispatchMemo: d.dispatchMemo
    }, function () {
      self.closeDetail();
    });
  },

  runSave: function (path, payload, onSuccess) {
    if (this._disposed || this._saveTask) return this._saveTask || Promise.resolve();
    var self = this;
    var context = auth.captureSessionContext();
    var detailSeq = self._detailSeq || 0;
    var snapshot = JSON.parse(JSON.stringify(payload));
    var isSessionCurrent = function () { return !self._disposed && auth.isCurrentSession(context); };
    var isCurrent = function () {
      return isSessionCurrent() && detailSeq === (self._detailSeq || 0)
        && normalize(snapshot.id) === normalize(self.data.form.id);
    };
    // 一个锁覆盖确认和网络请求；重复/跨动作点击不重复弹窗，取消或身份变化时零请求。
    this.setData({ isSaving: true });
    this._saveTask = Promise.resolve().then(function () {
      if (!isCurrent()) return false;
      return new Promise(function (resolve) {
        wx.showModal({
          title: '确认保存',
          content: path === API.saveDispatch ? '确认保存派工吗？' : '确认保存吗？',
          showCancel: true,
          confirmText: '保存',
          cancelText: '取消',
          success: function (result) { resolve(!!result.confirm); },
          fail: function () { resolve(false); }
        });
      });
    }).then(function (confirmed) {
      if (!confirmed || !isCurrent()) return;
      return requestApi(path, snapshot).then(function (data) {
        if (!isCurrent()) return;
        onSuccess(data);
        wx.showToast({ title: TEXTS.saveOk, icon: 'none' });
        self.loadList({ reset: true, useApplied: true }).catch(function () {});
      });
    }).catch(function (error) {
      if (!isCurrent() || error.discarded) return;
      wx.showToast({ title: error.message || TEXTS.saveFailed, icon: 'none' });
    }).finally(function () {
      self._saveTask = null;
      // 抽屉成功关闭也需释放按钮；这里只清锁，不把旧表单/响应带入新身份。
      if (!self._disposed) self.setData({ isSaving: false });
    });
    return this._saveTask;
  },

  // 系统返回/侧滑：顶层遮罩优先关闭
  getOpenOverlayClosers: function () {
    var list = [];
    var self = this;
    if (self.data.detailVisible && typeof self.closeDetail === 'function') {
      list.push(function () { self.closeDetail(); });
    }
    if (self.data.searchVisible && typeof self.closeSearch === 'function') {
      list.push(function () { self.closeSearch(); });
    }
    return list;
  },

}, {"title": "数坤派单", "customNavigation": true}));
