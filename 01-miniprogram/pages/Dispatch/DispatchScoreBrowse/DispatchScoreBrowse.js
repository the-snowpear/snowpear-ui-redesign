'use strict';

var auth = require('../../../utils/auth');
var avatar = require('../../../utils/avatar');
var identity = require('../../../utils/identity');
var downloads = require('../../../utils/cache/downloads');
var createPagination = require('../../../utils/pagination').createPagination;
var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

var PAGE_TITLE = '派工评分';
var DEFAULT_RESULT_TITLE = '评分查询结果';
var STATS_RESULT_TITLE = '评分统计结果';
var REQUEST_TIMEOUT_MS = 15000;
var DEFAULT_ALL_OPTION = 'All';
var DEFAULT_PAGE_SIZE = 20;
var ENTER_DELAY_MS = 80;
var FILTER_CLOSE_THRESHOLD_PX = 72;
var FILTER_PANEL_TRANSITION = 'transform 320ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var FILTER_REBOUND_TRANSITION = 'transform 220ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var DETAIL_CLOSE_THRESHOLD_PX = 72;
var DETAIL_PROGRESS_DISTANCE_PX = DETAIL_CLOSE_THRESHOLD_PX * 3;
var DETAIL_PANEL_TRANSITION = 'transform 320ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var DETAIL_REBOUND_TRANSITION = 'transform 220ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var DETAIL_BACKDROP_TRANSITION = 'background 320ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter 320ms cubic-bezier(0.22, 0.61, 0.36, 1), -webkit-backdrop-filter 320ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var DETAIL_BACKDROP_REBOUND_TRANSITION = 'background 220ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter 220ms cubic-bezier(0.22, 0.61, 0.36, 1), -webkit-backdrop-filter 220ms cubic-bezier(0.22, 0.61, 0.36, 1)';
var DETAIL_BACKDROP_ALPHA = 0.28;
var DETAIL_BACKDROP_BLUR_RPX = 10;
var DETAIL_TAB_TRANSITION_MS = 160;
var SKELETON_ROWS = [0, 1, 2];
var UPLOAD_FILE_EXTENSIONS = ['jpg', 'jpeg', 'png', 'gif', 'pdf'];

var TEXTS = {
  filterTitle: '筛选条件',
  statsFilterTitle: '统计筛选',
  cardWorker: '工程师',
  cardModel: '机型',
  cardDispatchDate: '派工',
  cardReport: '报告',
  cardReportScore: '报告评分',
  cardTechScore: '技术评分',
  cardManagerScore: '综合评分',
  statsName: '姓名',
  statsCount: '次数',
  statsTech: '技术',
  statsZongHe: '综合',
  statsTotal: '总分',
  emptyText: '暂无评分记录',
  emptyHint: '执行搜索或统计后将在这里显示结果',
  retryHint: '请检查网络后重试',
  retryAction: '重试刷新',
  filterArea: '区域',
  filterAreaType: '区域类型',
  filterWorker: '出差人',
  filterRefNo: 'RefNo',
  filterCustomer: '用户',
  filterReportStatus: '报告状况',
  filterScoreStatus: '评分情况',
  filterDateFrom: '派工日期 From',
  filterDateTo: '派工日期 To',
  refNoPlaceholder: '输入单号',
  customerPlaceholder: '输入用户关键字',
  selectDate: '选择日期',
  reset: '重置',
  submit: '查询',
  submitStats: '统计',
  countPrefix: '共 ',
  countSuffix: ' 条记录',
  missingApiBaseUrl: '未配置服务地址',
  missingSession: '登录状态已失效',
  invalidResponse: '服务返回格式不正确',
  htmlResponse: '服务端返回了错误页面',
  requestFailed: '请求失败',
  loadListFailed: '加载评分列表失败',
  loadOptionsFailed: '加载筛选条件失败',
  loadStatsFailed: '加载统计数据失败',
  loadingMore: '加载中...',
  noMoreData: '没有更多了',
  filterApplied: '已应用搜索条件',
  statsApplied: '已生成统计结果',
  detailPopupTitle: '派工总结评价',
  detailEmptyText: '暂无详情数据',
  loadDetailFailed: '加载评分详情失败',
  statsRequireAreaDate: '必须选择区域且输入统计开始日期、结束日期',
  pleaseSelect: '请选择',
  faultInputPlaceholder: '如无所选项目，请输入！',
  saveReport: '总结报告保存',
  savingReport: '保存中...',
  saveReportFailed: '保存派工报告失败',
  reportNoPermission: '只有经理、文员、专家和本人有权修改！',
  attachmentTitle: '附件',
  noAttachment: '暂无附件',
  uploadAction: '上传',
  uploadingText: '上传中...',
  uploadFailed: '上传附件失败',
  selectFileFailed: '选择文件失败',
  openAttachmentFailed: '打开附件失败',
  readTimesSuffix: ' 次阅读',
  scorePlaceholder: '评分功能暂未开放，请前往旧系统网页评分',
  scoreGateNotClosed: '派工未关闭，不能评分！！',
  scoreGateForcedClosed: '强制关闭的派工，没有评分！！',
  scoreBtnReport: '报告评价',
  scoreBtnQuality: '维修评价',
  scoreBtnManager: '经理评价'
};

var DEFAULT_STATUS_OPTIONS = [{ value: DEFAULT_ALL_OPTION, label: DEFAULT_ALL_OPTION }];
var DETAIL_TABS = [
  { key: 'report', label: '总结报告' },
  { key: 'workflow', label: '派工信息' },
  { key: 'support', label: '报修信息' },
  { key: 'score', label: '评分' }
];
// 旧页统计弹窗：区域类型（用户 CustomerArea / 工程师 EngneerArea）
var AREA_TYPE_OPTIONS = [
  { value: 'CustomerArea', label: '用户' },
  { value: 'EngneerArea', label: '工程师' }
];
// 旧页报告表单：维修结束时设备状态
var MODEL_STATUS_OPTIONS = [
  { value: '', label: '请选择' },
  { value: 'D', label: '正常' },
  { value: 'A', label: '主要功能正常' },
  { value: 'B', label: '部分功能正常' },
  { value: 'C', label: '停机' }
];
var EMPTY_FAULT_OPTIONS = [{ value: '', label: '请选择', workTime: '' }];

function normalizeString(v) { return String(v == null ? '' : v).trim(); }
function toNumber(v) { var n = Number(v); return isFinite(n) ? n : 0; }
function first() {
  for (var i = 0; i < arguments.length; i += 1) {
    var value = normalizeString(arguments[i]);
    if (value) return value;
  }
  return '';
}
function joinText(list, separator) {
  return (Array.isArray(list) ? list : []).map(normalizeString).filter(Boolean).join(separator || ' ');
}
function getRecord(obj, key) {
  var source = obj || {};
  return source[key] || source[key && key.charAt(0).toUpperCase() + key.slice(1)] || {};
}
function getText(obj, keys) {
  var source = obj || {};
  var map = null;
  for (var i = 0; i < keys.length; i += 1) {
    var key = keys[i];
    if (Object.prototype.hasOwnProperty.call(source, key)) return normalizeString(source[key]);
    if (!map) {
      map = {};
      Object.keys(source).forEach(function (name) { map[name.toLowerCase()] = name; });
    }
    var actual = map[key.toLowerCase()];
    if (actual) return normalizeString(source[actual]);
  }
  return '';
}
// 后端字典里的日期为 ISO 文本，展示时对齐旧页 formatTime（精确到分）
function displayValue(v) {
  var s = normalizeString(v);
  var m = s.match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::(\d{2}))?/);
  if (m) return m[1] + '-' + m[2] + '-' + m[3] + ' ' + m[4] + ':' + m[5];
  return s;
}
// 旧页报修信息使用 formatDate（仅日期）
function displayDateOnly(v) {
  var s = displayValue(v);
  return s.length >= 10 ? s.slice(0, 10) : s;
}
function isTrueText(v) {
  var s = normalizeString(v).toLowerCase();
  return s === 'true' || s === '1';
}
function boolText(v) {
  var s = normalizeString(v);
  if (!s) return '';
  return isTrueText(s) ? '是' : '否';
}
// 旧页 getByteLen：中文按 2 字节计
function legacyByteLen(v) {
  var s = normalizeString(v);
  var len = 0;
  for (var i = 0; i < s.length; i += 1) {
    len += s.charCodeAt(i) > 0xFF ? 2 : 1;
  }
  return len;
}
function pairRows(rows) {
  var pairs = [];
  var pending = null;
  (Array.isArray(rows) ? rows : []).forEach(function (row) {
    var item = {
      id: row.id || ('detail-row-' + pairs.length),
      label: row.label,
      value: normalizeString(row.value),
      wide: !!row.wide
    };
    if (item.wide) {
      if (pending) { pairs.push({ id: pending.id, left: pending, right: null, single: true }); pending = null; }
      pairs.push({ id: item.id, left: item, right: null, wide: true });
      return;
    }
    if (!pending) { pending = item; return; }
    pairs.push({ id: pending.id + '-' + item.id, left: pending, right: item });
    pending = null;
  });
  if (pending) pairs.push({ id: pending.id, left: pending, right: null, single: true });
  return pairs;
}
function buildDrawerPanelStyle(offset, transition) {
  var resolvedOffset = typeof offset === 'number' ? (offset > 0 ? offset + 'px' : '0px') : (normalizeString(offset) || '0px');
  return 'transform: translate3d(0,' + resolvedOffset + ',0);transition:' + (transition || 'none') + ';';
}
function clampProgress(progress) { return Math.max(0, Math.min(1, Number(progress) || 0)); }
function buildDrawerBackdropStyle(progress, transition) {
  var p = clampProgress(progress);
  var alpha = (DETAIL_BACKDROP_ALPHA * p).toFixed(3);
  var blur = (DETAIL_BACKDROP_BLUR_RPX * p).toFixed(2);
  return 'background: rgba(15, 23, 42, ' + alpha + ');backdrop-filter: blur(' + blur + 'rpx);-webkit-backdrop-filter: blur(' + blur + 'rpx);transition:' + (transition || 'none') + ';';
}
function getDrawerBackdropProgress(offset) {
  return 1 - clampProgress((Number(offset) || 0) / DETAIL_PROGRESS_DISTANCE_PX);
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
    var nb = fallback.statusBarHeight + fallback.gap * 2 + fallback.capsuleHeight;
    return {
      topNavShellStyle: 'padding-top:' + fallback.statusBarHeight + 'px;height:' + nb + 'px;',
      topNavRowStyle: 'height:' + (fallback.gap * 2 + fallback.capsuleHeight) + 'px;padding:' + fallback.gap + 'px ' + fallback.sideInset + 'px;',
      topNavSideStyle: 'width:' + fallback.capsuleWidth + 'px;height:' + fallback.capsuleHeight + 'px;',
      topNavTitleWrapStyle: 'height:' + fallback.capsuleHeight + 'px;',
      topNavPlaceholderStyle: 'height:' + nb + 'px;'
    };
  }
}

function requestDispatchApi(path, data) {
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
        if (res.statusCode < 200 || res.statusCode >= 300) { reject(new Error(TEXTS.requestFailed + ' (' + res.statusCode + ')')); return; }
        if (typeof result === 'string') { reject(new Error(result.indexOf('<html') >= 0 ? TEXTS.htmlResponse : TEXTS.invalidResponse)); return; }
        if (!result || typeof result !== 'object' || Array.isArray(result)) { reject(new Error(TEXTS.invalidResponse)); return; }
        if (result.success === false) { reject(new Error(result.msg || TEXTS.requestFailed)); return; }
        auth.touchActiveTime();
        resolve(result);
      },
      fail: reject
    });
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

// 旧页其他人员的出差人下拉仅本人，无 All
function normalizeSelfOnlyOptions(values) {
  var list = [];
  var map = Object.create(null);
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
  var seen = { all: true };
  (Array.isArray(values) ? values : []).forEach(function (item) {
    var value = normalizeString(item && (item.value || item.Value));
    var label = normalizeString(item && (item.label || item.Label)) || value;
    if (!value || seen[value.toLowerCase()]) return;
    seen[value.toLowerCase()] = true;
    list.push({ value: value, label: label });
  });
  return list;
}

function normalizeFaultOptions(values) {
  var list = [{ value: '', label: TEXTS.pleaseSelect, workTime: '' }];
  var seen = { '': true };
  (Array.isArray(values) ? values : []).forEach(function (item) {
    var value = normalizeString(item && (item.value || item.Value));
    var label = normalizeString(item && (item.label || item.Label)) || value;
    if (!value || seen[value.toLowerCase()]) return;
    seen[value.toLowerCase()] = true;
    list.push({ value: value, label: label, workTime: normalizeString(item && (item.workTime || item.WorkTime)) });
  });
  return list;
}

function findFaultIndex(options, value) {
  var nv = normalizeString(value);
  if (!nv) return 0;
  var list = Array.isArray(options) ? options : [];
  for (var i = 0; i < list.length; i += 1) {
    if (normalizeString(list[i] && list[i].label) === nv || normalizeString(list[i] && list[i].value) === nv) return i;
  }
  return 0;
}

function findOptionIndex(options, value) {
  var nv = normalizeString(value);
  var list = Array.isArray(options) ? options : [];
  for (var i = 0; i < list.length; i += 1) {
    if (normalizeString(list[i]) === nv) return i;
  }
  return 0;
}

function selected(options, index) {
  var list = Array.isArray(options) && options.length ? options : [DEFAULT_ALL_OPTION];
  return normalizeString(list[index]) || DEFAULT_ALL_OPTION;
}

function selectedStatus(options, index) {
  var list = Array.isArray(options) && options.length ? options : DEFAULT_STATUS_OPTIONS;
  return normalizeString((list[index] || list[0]).value) || DEFAULT_ALL_OPTION;
}

function buildSummaryText(totalCount) { return TEXTS.countPrefix + totalCount + TEXTS.countSuffix; }
function buildFilterPanelStyle(offset, transition) {
  var resolvedOffset = typeof offset === 'number' ? (offset > 0 ? offset + 'px' : '0px') : (normalizeString(offset) || '0px');
  return 'transform: translateY(' + resolvedOffset + ');transition:' + (transition || 'none') + ';';
}
function shouldCloseFilterGesture(deltaX, deltaY) {
  return deltaY >= FILTER_CLOSE_THRESHOLD_PX && Math.abs(deltaY) > Math.abs(deltaX) * 1.2;
}
function shouldCloseDetailGesture(deltaX, deltaY) {
  return deltaY >= DETAIL_CLOSE_THRESHOLD_PX && Math.abs(deltaY) > Math.abs(deltaX) * 1.2;
}

// 旧页卡片日期 formatTime 精确到分，后端列表日期为 yyyy-MM-dd HH:mm:ss
function trimSeconds(v) {
  var s = normalizeString(v);
  return s.length > 16 && s.charAt(16) === ':' ? s.slice(0, 16) : s;
}

function decorateScoreList(list) {
  return (Array.isArray(list) ? list : []).map(function (item, index) {
    // 旧页高亮：报告评分(ReviewDate)/技术评分(审批时间)/综合评分(MangerScoreDate) 任一非空
    var hasScore = !!(item.hasScore || item.HasScore || first(item.reviewDate, item.ReviewDate, item.approveDate, item.ApproveDate, item.managerScoreDate, item.ManagerScoreDate));
    var theme = hasScore
      ? { accent: 'background: #10B981;', label: 'color: #047857;', pill: 'background: rgba(16,185,129,0.14); color: #047857;' }
      : { accent: 'background: #3B82F6;', label: 'color: #1E40AF;', pill: 'background: rgba(59,130,246,0.14); color: #1D4ED8;' };
    var refNo = first(item.refNo, item.RefNo);
    return {
      id: first(item.id, item.Id, refNo, 'score-' + index),
      refNo: refNo,
      requesterBy: first(item.requesterBy, item.RequesterBy),
      customerName: first(item.cusName, item.CusName, item.customerName, item.CustomerName) || refNo,
      model: first(item.model, item.Model, item.modele, item.Modele),
      dispatchDate: trimSeconds(first(item.dispatchDate, item.DispatchDate)),
      recordDate: trimSeconds(first(item.recordDate, item.RecordDate)),
      reviewDate: trimSeconds(first(item.reviewDate, item.ReviewDate)),
      approveDate: trimSeconds(first(item.approveDate, item.ApproveDate)),
      managerScoreDate: trimSeconds(first(item.managerScoreDate, item.ManagerScoreDate)),
      appId: first(item.appID, item.AppID),
      area: first(item.area, item.Area),
      bu: first(item.bu, item.BU),
      hasScore: hasScore,
      _accentStyle: theme.accent,
      _labelStyle: theme.label,
      _refPillStyle: theme.pill
    };
  });
}

// 统计行：对齐旧页 姓名/次数/技术/综合/总分
function decorateStatsList(list, summaryTotal) {
  var rows = (Array.isArray(list) ? list : []).map(function (item, index) {
    return {
      id: 'stats-' + index,
      name: first(item.name, item.Name),
      count: toNumber(item.count || item.Count),
      techScore: toNumber(item.techScore || item.TechScore),
      zongHeScore: toNumber(item.zongHeScore || item.ZongHeScore),
      totalScore: toNumber(item.totalScore || item.TotalScore)
    };
  });
  if (summaryTotal) {
    rows.push({
      id: 'stats-total',
      name: first(summaryTotal.name, summaryTotal.Name) || '合计',
      count: toNumber(summaryTotal.count || summaryTotal.Count),
      techScore: toNumber(summaryTotal.techScore || summaryTotal.TechScore),
      zongHeScore: toNumber(summaryTotal.zongHeScore || summaryTotal.ZongHeScore),
      totalScore: toNumber(summaryTotal.totalScore || summaryTotal.TotalScore),
      _isTotal: true
    });
  }
  return rows;
}

function detailRow(id, label, source, keys, wide) {
  return { id: id, label: label, value: displayValue(getText(source, keys)), wide: !!wide };
}

function detailDateRow(id, label, source, keys, wide) {
  return { id: id, label: label, value: displayDateOnly(getText(source, keys)), wide: !!wide };
}

function boolRow(id, label, source, keys, wide) {
  return { id: id, label: label, value: boolText(getText(source, keys)), wide: !!wide };
}

// 派工概览：旧详情 info（DispatchDetailAllView）
function buildHeaderRows(header) {
  var rows = [
    detailRow('requester', '工程师', header, ['RequesterBy', 'requesterBy', '出差人']),
    detailRow('customer', '用户', header, ['CusName', 'CustomerName', 'customerName', '用户'], true),
    detailRow('model', '设备', header, ['Model', 'Modele', 'ApparatusModel', 'apparatusModel'], true),
    detailRow('dispatch-date', '派工时间', header, ['DispatchDate', 'dispatchDate', '派工日期']),
    detailRow('area', '区域', header, ['Area', 'area', 'Areae']),
    detailRow('bu', 'BU', header, ['BU', 'bu', 'BUe']),
    detailRow('app-id', 'AppID', header, ['AppID', 'appID', 'AppId']),
    detailRow('swo', 'SWO', header, ['SWO', 'swo'])
  ];
  // 旧页头部在有关闭时间时追加「关闭」
  if (getText(header, ['CloseDate', 'closeDate'])) {
    rows.push(detailRow('close-date', '关闭时间', header, ['CloseDate', 'closeDate']));
  }
  if (isTrueText(getText(header, ['ForcedClosed', 'forcedClosed']))) {
    rows.push({ id: 'forced-closed', label: '强制关闭', value: '是', wide: false });
  }
  return rows;
}

// 报修信息：对齐旧详情 Cost 页签（CallCenter_OnlineSupportDetailView）
function buildSupportRows(support) {
  var faultLevel = getText(support, ['故障级别', 'Classfy', 'classfy']);
  var faultLevelText = faultLevel;
  if (faultLevel === 'A') faultLevelText = 'A,停机';
  else if (faultLevel === 'B') faultLevelText = 'B,影响某些功能的故障';
  else if (faultLevel === 'C') faultLevelText = 'C,不影响使用的小故障';
  return [
    detailRow('cc-no', '受付号码', support, ['CCNo', 'ccNo']),
    detailRow('online-person', '受付人', support, ['受付人', 'onlinePerson']),
    detailDateRow('online-date', '受付时间', support, ['受付时间', 'onlineDate']),
    detailRow('source', '受付来源', support, ['报修工程师', 'DispatchType', 'dispatchType']),
    detailRow('contact', '联系人姓名', support, ['联系人姓名', 'ContactName', 'contactName']),
    detailRow('duty', '联系人职务', support, ['联系人职务', 'ContactDuty', 'contactDuty']),
    detailRow('phone', '联系人电话', support, ['联系人电话', 'ContactPhone', 'contactPhone']),
    detailDateRow('fault-date', '故障时间', support, ['故障日期', 'FaultDate', 'faultDate']),
    { id: 'fault-level', label: '故障级别', value: faultLevelText, wide: false },
    detailRow('fault-big', '故障大类', support, ['故障大类', 'FaultTypeBig', 'faultbig'], true),
    detailRow('fault-small', '故障小类', support, ['故障小类', 'FaultTypeSmall', 'faultsmall'], true),
    detailRow('fault-desc', '故障描述', support, ['故障描述', 'faultdescribe', 'FaultDescribe'], true),
    detailRow('expert-advice', '专家建议', support, ['专家建议', 'expertadvice', 'ExpertAdvice'], true),
    detailRow('result', '处理结果', support, ['处理结果', 'Result', 'result']),
    detailRow('expert', '在线专家', support, ['受付专家', 'Expertor', 'expertor']),
    detailDateRow('expert-date', '在线时间', support, ['受付开始时间', 'ExpertDate', 'expertDate']),
    detailRow('standard-time', '标准工时', support, ['标准工时', 'StandardWorkHours', 'standatime']),
    detailRow('advice-time', '建议工时', support, ['在线专家建议标准工时', 'AdviceWorkHours', 'advicetime']),
    detailRow('case-properties', '案件性质', support, ['案件性质', 'CaseProperties', 'caseProperties']),
    detailRow('fault-properties', '故障性质', support, ['故障性质', 'faultproperties', 'FaultProperties']),
    detailRow('swo', 'SWO', support, ['SWO', 'swo']),
    detailDateRow('dispatch-order-date', '派单时间', support, ['派单日期', 'DispatchOrderDate', 'dispatchOrderDate'])
  ];
}

// 评分三区：报告/维修/经理，分项与总分口径同旧页
function buildScoreSections(score, report) {
  // 对齐旧页：总分仅在对应评价完成后展示，未评价空白
  var reviewDate = first(getText(report, ['ReviewDate', 'reviewDate']), getText(score, ['ReviewDate', 'reviewDate']));
  var approveDate = getText(score, ['审批时间', 'ApproveDate', 'approveDate']);
  return [
    {
      id: 'report-score',
      title: '报告评价',
      rows: pairRows([
        { id: 'report-total', label: '总分', value: reviewDate ? getText(score, ['ReportScoreTotal']) : '' },
        detailRow('report-main', '报告主项', score, ['main', 'Main']),
        detailRow('report-attach', '附件评分', score, ['attach', 'Attach']),
        boolRow('expert-support', '专家支持', score, ['ExpertSupport', 'expertSupport']),
        detailRow('report-reviewer', '评价人', report, ['Reviewer', 'reviewer']),
        detailRow('report-review-date', '评价时间', report, ['ReviewDate', 'reviewDate'])
      ])
    },
    {
      id: 'quality-score',
      title: '维修评价',
      rows: pairRows([
        { id: 'quality-total', label: '总分', value: approveDate ? getText(score, ['QualityScoreTotal']) : '' },
        detailRow('quality-model', '设备系数', score, ['modelcont', 'Modelcont']),
        detailRow('quality-base', '完成质量', score, ['basefen', 'Basefen']),
        detailRow('quality-difficulty', '难度', score, ['nandu', 'Nandu']),
        boolRow('quality-online', '在线支持真实性', score, ['Online_Real', 'online_Real', 'onlineReal']),
        detailRow('quality-reviewer', '审批人', score, ['审批人']),
        detailRow('quality-date', '审批时间', score, ['审批时间', 'ApproveDate', 'approveDate'])
      ])
    },
    {
      id: 'manager-score',
      title: '经理评价',
      rows: pairRows([
        detailRow('manager-score', '经理综合评分', score, ['区域经理综合评分', 'ManagerScore', 'managerScore']),
        detailRow('manager', '区域经理', score, ['区域经理', 'Manager']),
        detailRow('manager-date', '经理评价日期', score, ['区域经理评价日期', 'MangerScoreDate', 'ManagerScoreDate'])
      ])
    }
  ];
}

// 评分徽标：对齐旧页仅评价完成后展示分数，未评价时空白
function buildScorePills(score, report) {
  var reviewDate = first(getText(report, ['ReviewDate', 'reviewDate']), getText(score, ['ReviewDate', 'reviewDate']));
  var approveDate = getText(score, ['审批时间', 'ApproveDate', 'approveDate']);
  var managerDate = first(getText(score, ['MangerScoreDate', 'ManagerScoreDate']), getText(score, ['区域经理评价日期']));
  return [
    { id: 'report', label: '报告评价', value: reviewDate ? first(getText(score, ['ReportScoreTotal']), reviewDate) : '' },
    { id: 'quality', label: '维修评价', value: approveDate ? first(getText(score, ['QualityScoreTotal']), approveDate) : '' },
    { id: 'manager', label: '经理评价', value: managerDate ? first(getText(score, ['区域经理综合评分', 'ManagerScore']), managerDate) : '' }
  ];
}

// 评分门控与按钮：对齐旧页 强制关闭/未关闭 提示，按钮带已评分数徽标
function buildScoreGate(header, score) {
  if (isTrueText(getText(header, ['ForcedClosed', 'forcedClosed']))) {
    return { text: TEXTS.scoreGateForcedClosed, buttons: [] };
  }
  if (!getText(header, ['CloseDate', 'closeDate'])) {
    return { text: TEXTS.scoreGateNotClosed, buttons: [] };
  }
  var hasReview = !!getText(score, ['ReviewDate', 'reviewDate']);
  var hasApprove = !!getText(score, ['审批时间', 'ApproveDate', 'approveDate']);
  var hasManager = !!getText(score, ['MangerScoreDate', 'ManagerScoreDate', '区域经理评价日期']);
  return {
    text: '',
    buttons: [
      { type: 'report', label: TEXTS.scoreBtnReport, score: hasReview ? getText(score, ['ReportScoreTotal']) : '' },
      { type: 'quality', label: TEXTS.scoreBtnQuality, score: hasApprove ? getText(score, ['QualityScoreTotal']) : '' },
      { type: 'manager', label: TEXTS.scoreBtnManager, score: hasManager ? getText(score, ['区域经理综合评分', 'ManagerScore', 'managerScore']) : '' }
    ]
  };
}

function buildReportForm(report) {
  return {
    faultType: getText(report, ['usabstract', 'Usabstract', 'FaultType', 'faultType']),
    faultSubType: getText(report, ['detail', 'Detail', 'FaultSubType', 'faultSubType']),
    modelStatus: getText(report, ['ModelStatus', 'modelStatus']),
    description: getText(report, ['description', 'Description', 'description1']),
    solution: getText(report, ['solution', 'Solution', 'solution1']),
    memo: getText(report, ['memo', 'Memo']),
    workTime: getText(report, ['标准工时', 'WorkTime', 'workTime'])
  };
}

function modelStatusIndexOf(value) {
  var nv = normalizeString(value).toUpperCase();
  for (var i = 0; i < MODEL_STATUS_OPTIONS.length; i += 1) {
    if (MODEL_STATUS_OPTIONS[i].value.toUpperCase() === nv) return i;
  }
  return 0;
}

function normalizeAttachmentUrl(location) {
  var raw = normalizeString(location).replace(/\\/g, '/');
  if (!raw) return '';
  if (/^https?:\/\//i.test(raw)) return raw;
  var uploadIndex = raw.toLowerCase().indexOf('upload/');
  var path = uploadIndex >= 0 ? raw.slice(uploadIndex) : raw.replace(/^\.{1,2}\//g, '').replace(/^\/+/, '');
  return avatar.joinApiUrl('/' + path);
}

function normalizeAttachments(list) {
  return (Array.isArray(list) ? list : []).map(function (item, index) {
    var source = item || {};
    var fileName = first(source.fileName, source.FileName);
    var lowerName = fileName.toLowerCase();
    return {
      id: first(source.id, source.Id, 'attach-' + index),
      fileName: fileName,
      url: normalizeAttachmentUrl(first(source.location, source.Location, source.url, source.Url)),
      uploadTime: displayValue(first(source.uploadTime, source.UploadTime)),
      uploader: first(source.uploader, source.Uploader),
      readTimes: first(source.readTimes, source.ReadTimes) || '0',
      isPdf: lowerName.slice(-4) === '.pdf',
      isImage: /\.(png|jpg|jpeg|gif|bmp|webp)$/.test(lowerName)
    };
  });
}

function buildDetailSections(data, tabKey) {
  var header = getRecord(data, 'header');
  var report = getRecord(data, 'report');
  var support = getRecord(data, 'support');
  var score = getRecord(data, 'score');
  if (tabKey === 'support') {
    return [{ id: 'support-info', title: '报修信息', rows: pairRows(buildSupportRows(support)), depth: 0 }];
  }
  if (tabKey === 'score') {
    return buildScoreSections(score, report).map(function (section, index) {
      return Object.assign({ depth: index }, section);
    });
  }
  return [];
}

function buildDetailViewState(data, tabKey) {
  var source = data || {};
  var header = getRecord(source, 'header');
  var report = getRecord(source, 'report');
  var score = getRecord(source, 'score');
  var refNo = first(getText(header, ['RefNo', 'refNo']), source.refNo);
  var title = refNo || PAGE_TITLE;
  var subtitle = joinText([
    getText(header, ['CusName', 'CustomerName', 'customerName']),
    getText(header, ['Model', 'Modele', 'ApparatusModel']),
    displayValue(getText(header, ['DispatchDate', 'dispatchDate']))
  ], ' · ');
  var gate = buildScoreGate(header, score);
  var reportForm = buildReportForm(report);
  return {
    detailTitle: title,
    detailHeaderRefNo: refNo,
    detailHeaderTitle: title,
    detailHeaderSubtitle: subtitle,
    detailScorePills: buildScorePills(score, report),
    detailSummaryRows: pairRows(buildHeaderRows(header)),
    detailWorkflowSections: normalizeWorkflowSections(source.workflow || source.Workflow),
    detailPermissions: getRecord(source, 'permissions'),
    scoreGateText: gate.text,
    scoreButtons: gate.buttons,
    reportForm: reportForm,
    modelStatusIndex: modelStatusIndexOf(reportForm.modelStatus),
    attachments: normalizeAttachments(source.attachments || source.Attachments),
    detailSections: buildDetailSections(source, tabKey || 'report')
  };
}

// 派工流程区块：后端已按旧 GetWorkFlowforRefNo 组装
function normalizeWorkflowSections(workflow) {
  return (Array.isArray(workflow) ? workflow : []).map(function (item, index) {
    var source = item || {};
    var lines = source.lines || source.Lines;
    return {
      key: first(source.key, source.Key, 'section-' + index),
      title: first(source.title, source.Title),
      done: !!(source.done || source.Done),
      visible: source.visible !== false && source.Visible !== false,
      lines: (Array.isArray(lines) ? lines : []).map(normalizeString).filter(Boolean)
    };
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
    hasLoaded: true,
    skeletonRows: SKELETON_ROWS,
    listData: [],
    totalCount: 0,
    pageSize: DEFAULT_PAGE_SIZE,
    hasMore: false,
    isLoadingMore: false,
    listLoadState: 'hidden',
    hasListError: false,
    isStatsMode: false,
    filterVisible: false,
    filterEntered: false,
    filterPanelStyle: '',
    filterMode: 'search',
    filterArea: 0,
    filterWorker: 0,
    filterBu: 0,
    filterReportStatus: 0,
    filterScoreStatus: 0,
    filterAreaType: 0,
    filterRefNo: '',
    filterCustomerName: '',
    filterDateFrom: '',
    filterDateTo: '',
    areaOptions: [DEFAULT_ALL_OPTION],
    workerOptions: [DEFAULT_ALL_OPTION],
    buOptions: [DEFAULT_ALL_OPTION],
    reportStatusOptions: DEFAULT_STATUS_OPTIONS,
    scoreStatusOptions: DEFAULT_STATUS_OPTIONS,
    areaTypeOptions: AREA_TYPE_OPTIONS,
    areaLocked: false,
    defaultArea: '',
    detailVisible: false,
    detailEntered: false,
    detailPanelStyle: buildDrawerPanelStyle('100%', DETAIL_PANEL_TRANSITION),
    detailBackdropStyle: buildDrawerBackdropStyle(0, DETAIL_BACKDROP_TRANSITION),
    detailTitle: '',
    detailHeaderRefNo: '',
    detailHeaderTitle: '',
    detailHeaderSubtitle: '',
    detailScorePills: [],
    detailTabs: DETAIL_TABS,
    detailTab: 'report',
    detailTabIndex: 0,
    detailTabContentVisible: true,
    isDetailContentEntered: false,
    detailSummaryRows: [],
    detailWorkflowSections: [],
    detailPermissions: {},
    scoreGateText: '',
    scoreButtons: [],
    reportForm: { faultType: '', faultSubType: '', modelStatus: '', description: '', solution: '', memo: '', workTime: '' },
    faultTypeOptions: EMPTY_FAULT_OPTIONS,
    faultSubTypeOptions: EMPTY_FAULT_OPTIONS,
    faultTypeIndex: 0,
    faultSubTypeIndex: 0,
    modelStatusOptions: MODEL_STATUS_OPTIONS,
    modelStatusIndex: 0,
    attachments: [],
    uploadFileExtensions: UPLOAD_FILE_EXTENSIONS,
    isSavingReport: false,
    isUploading: false,
    detailSections: []
  },

  onLoad: function () {
    this._optionsRequestSeq = 0;
    this._detailRequestSeq = 0;
    this._detailData = null;
    this._detailRefNo = '';
    this._pendingSubmitToast = '';
    this.syncNavLayout();
    // 旧页进入后不自动查询，只加载筛选项并展示空态提示
    this.loadSearchOptions({ silent: true }).catch(function () {});
    this.triggerContentEnter();
  },

  onShow: function () { this.syncNavLayout(); },

  onUnload: function () {
    // 清理全部定时器，避免延迟回调写入已销毁页面
    var timerKeys = ['_enterTimer', '_filterEnterTimer', '_filterCloseTimer', '_filterReboundTimer', '_detailEnterTimer', '_detailCloseTimer', '_detailContentTimer', '_detailTabTimer'];
    for (var i = 0; i < timerKeys.length; i += 1) {
      if (this[timerKeys[i]]) { clearTimeout(this[timerKeys[i]]); this[timerKeys[i]] = null; }
    }
    if (this._pagination) {
      this._pagination.dispose();
      this._pagination = null;
    }
    this._optionsRequestSeq = 0;
    this._detailRequestSeq = 0;
  },

  onReachBottom: function () {
    if (this.data.filterVisible || this.data.detailVisible || this.data.isStatsMode) return;
    this.getScorePagination().loadMore();
  },

  syncNavLayout: function () {
    this.setData(getNavLayout());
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

  /* ====================== 分页列表（公共分页工具） ====================== */

  getScorePagination: function () {
    var self = this;
    if (!self._pagination) {
      self._pagination = createPagination({
        pageSize: self.data.pageSize || DEFAULT_PAGE_SIZE,
        fetchPage: function (request) { return self.fetchScorePage(request); },
        onChange: function (state, event) { self.applyScorePagination(state, event); }
      });
    }
    return self._pagination;
  },

  fetchScorePage: function (request) {
    var filters = (request.query && request.query.filters) || {};
    return requestDispatchApi('/api/Dispatch/GetDispatchScoreBrowseList', {
      filters: filters,
      pageNo: request.pageNo,
      pageSize: request.pageSize
    }).then(function (result) {
      var data = result.data || {};
      var list = decorateScoreList(data.list || data.List || []);
      var totalCount = Number(data.totalCount || data.TotalCount);
      var safeTotal = totalCount >= 0 ? Math.max(totalCount, request.loadedCount + list.length) : request.loadedCount + list.length;
      var pageNo = Number(data.pageNo || data.PageNo) || request.pageNo;
      var pageSize = Number(data.pageSize || data.PageSize) || request.pageSize;
      return {
        list: list,
        pageNo: pageNo,
        pageSize: pageSize,
        totalCount: safeTotal,
        hasMore: typeof data.hasMore === 'boolean' ? data.hasMore : pageNo * pageSize < safeTotal
      };
    });
  },

  applyScorePagination: function (state, event) {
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
      this.setData(loadingData);
      return;
    }
    if (event.type === 'discarded') {
      this._pendingSubmitToast = '';
      this.setData(loadingData);
      return;
    }
    // 提交查询的成功提示只在本次请求确实成功后发出，追加分页不重复提示
    var submitToast = !event.append ? normalizeString(this._pendingSubmitToast) : '';
    if (!event.append) this._pendingSubmitToast = '';
    this.setData(Object.assign({}, loadingData, {
      listData: state.list,
      totalCount: state.totalCount,
      summaryText: buildSummaryText(state.totalCount),
      resultTitle: DEFAULT_RESULT_TITLE,
      hasMore: state.hasMore,
      hasLoaded: state.hasLoaded,
      isStatsMode: false
    }));
    if (!event.append) this.triggerContentEnter();
    if (event.type === 'success' && submitToast) {
      wx.showToast({ title: submitToast, icon: 'none' });
    }
  },

  retryScoreList: function () {
    this.getScorePagination().retry();
  },

  loadSearchOptions: function (options) {
    var self = this;
    var opts = options || {};
    var seq = (self._optionsRequestSeq || 0) + 1;
    self._optionsRequestSeq = seq;
    return requestDispatchApi('/api/Dispatch/GetDispatchScoreSearchOptions', {
      area: selected(self.data.areaOptions, self.data.filterArea),
      bu: selected(self.data.buOptions, self.data.filterBu)
    }).then(function (result) {
      if (seq !== self._optionsRequestSeq) return;
      var data = result.data || {};
      var areaOptions = normalizeOptions(data.areaOptions || data.AreaOptions);
      // 旧页其他人员：出差人下拉仅本人（无 All）
      var selfOnly = !!(data.selfOnly || data.SelfOnly);
      var workerOptions = selfOnly
        ? normalizeSelfOnlyOptions(data.workerOptions || data.WorkerOptions)
        : normalizeOptions(data.workerOptions || data.WorkerOptions);
      var buOptions = normalizeOptions(data.buOptions || data.BuOptions);
      // 旧页 AS/M：区域下拉锁定本区域并禁用
      var areaLocked = !!(data.areaLocked || data.AreaLocked);
      var defaultArea = normalizeString(data.defaultArea || data.DefaultArea);
      var nextData = {
        areaOptions: areaOptions,
        workerOptions: workerOptions,
        buOptions: buOptions,
        reportStatusOptions: normalizeStatusOptions(data.reportStatusOptions || data.ReportStatusOptions),
        scoreStatusOptions: normalizeStatusOptions(data.scoreStatusOptions || data.ScoreStatusOptions),
        areaLocked: areaLocked,
        defaultArea: defaultArea,
        // 选项刷新后回收越界下标，避免 picker 显示空值
        filterArea: Math.min(self.data.filterArea, areaOptions.length - 1),
        filterWorker: Math.min(self.data.filterWorker, workerOptions.length - 1),
        filterBu: Math.min(self.data.filterBu, buOptions.length - 1)
      };
      if (areaLocked && defaultArea) {
        nextData.filterArea = findOptionIndex(areaOptions, defaultArea);
      }
      self.setData(nextData);
    }).catch(function (error) {
      if (!opts.silent) self.handleRequestError(error, TEXTS.loadOptionsFailed);
      throw error;
    });
  },

  fetchStatistics: function (filters) {
    var self = this;
    self.setData({ isLoading: true });
    return requestDispatchApi('/api/Dispatch/GetDispatchScoreStatistics', filters || {}).then(function (result) {
      var data = result.data || {};
      var decorated = decorateStatsList(data.list || data.List, data.summaryTotal || data.SummaryTotal);
      self.setData({
        listData: decorated,
        totalCount: decorated.length,
        resultTitle: STATS_RESULT_TITLE,
        summaryText: buildSummaryText(decorated.length),
        isLoading: false,
        hasLoaded: true,
        hasMore: false,
        isLoadingMore: false,
        listLoadState: 'hidden',
        hasListError: false,
        isStatsMode: true
      });
    }).catch(function (error) {
      self.setData({ isLoading: false });
      self.handleRequestError(error, TEXTS.loadStatsFailed);
      throw error;
    });
  },

  collectFilters: function () {
    return {
      area: selected(this.data.areaOptions, this.data.filterArea),
      worker: selected(this.data.workerOptions, this.data.filterWorker),
      bu: selected(this.data.buOptions, this.data.filterBu),
      reportStatus: selectedStatus(this.data.reportStatusOptions, this.data.filterReportStatus),
      scoreStatus: selectedStatus(this.data.scoreStatusOptions, this.data.filterScoreStatus),
      refNo: normalizeString(this.data.filterRefNo),
      customerName: normalizeString(this.data.filterCustomerName),
      dateFrom: normalizeString(this.data.filterDateFrom),
      dateTo: normalizeString(this.data.filterDateTo)
    };
  },

  goBack: function () {
    if (this.data.detailVisible) { this.closeDetail(); return; }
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
    this.openDetail(refNo);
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

  onFilterAreaChange: function (e) { this.setData({ filterArea: Number(e.detail.value) || 0, filterWorker: 0 }); },
  onFilterWorkerChange: function (e) { this.setData({ filterWorker: Number(e.detail.value) || 0 }); },
  onFilterBuChange: function (e) { this.setData({ filterBu: Number(e.detail.value) || 0 }); },
  onFilterReportStatusChange: function (e) { this.setData({ filterReportStatus: Number(e.detail.value) || 0 }); },
  onFilterScoreStatusChange: function (e) { this.setData({ filterScoreStatus: Number(e.detail.value) || 0 }); },
  onFilterAreaTypeChange: function (e) { this.setData({ filterAreaType: Number(e.detail.value) || 0 }); },
  onFilterRefNoInput: function (e) { this.setData({ filterRefNo: e.detail.value }); },
  onFilterCustomerInput: function (e) { this.setData({ filterCustomerName: e.detail.value }); },
  onDateFromChange: function (e) { this.setData({ filterDateFrom: e.detail.value }); },
  onDateToChange: function (e) { this.setData({ filterDateTo: e.detail.value }); },

  submitFilter: function () {
    var self = this;
    var filters = self.collectFilters();
    if (self.data.filterMode === 'stats') {
      // 旧页统计强制要求区域（非 All）与起止日期，后端同样校验
      if (!filters.area || filters.area === DEFAULT_ALL_OPTION || !filters.dateFrom || !filters.dateTo) {
        wx.showToast({ title: TEXTS.statsRequireAreaDate, icon: 'none' });
        return;
      }
      self.fetchStatistics({
        areaType: selectedStatus(self.data.areaTypeOptions, self.data.filterAreaType),
        area: filters.area,
        worker: filters.worker,
        dateFrom: filters.dateFrom,
        dateTo: filters.dateTo
      }).then(function () {
        self.closeFilter();
        wx.showToast({ title: TEXTS.statsApplied, icon: 'none' });
      }).catch(function () {});
      return;
    }
    self._pendingSubmitToast = TEXTS.filterApplied;
    self.closeFilter();
    self.getScorePagination().reload({ filters: filters }, {});
  },

  resetFilter: function () {
    this.setData({
      // 锁区账号重置后仍使用服务端默认区域，全国权限账号仍回到 All。
      filterArea: this.data.areaLocked ? findOptionIndex(this.data.areaOptions, this.data.defaultArea) : 0,
      filterWorker: 0,
      filterBu: 0,
      filterReportStatus: 0,
      filterScoreStatus: 0,
      filterAreaType: 0,
      filterRefNo: '',
      filterCustomerName: '',
      filterDateFrom: '',
      filterDateTo: ''
    });
  },

  /* ====================== 详情抽屉 ====================== */

  openDetail: function (refNo) {
    var self = this;
    if (self._detailCloseTimer) { clearTimeout(self._detailCloseTimer); self._detailCloseTimer = null; }
    self._detailRequestSeq = (self._detailRequestSeq || 0) + 1;
    self._detailData = null;
    self._detailRefNo = refNo;
    self.resetDetailDrag();
    self.setData({
      detailVisible: true,
      detailEntered: false,
      detailPanelStyle: buildDrawerPanelStyle('100%', 'none'),
      detailBackdropStyle: buildDrawerBackdropStyle(0, 'none'),
      detailTab: DETAIL_TABS[0].key,
      detailTabIndex: 0,
      detailTabContentVisible: true,
      isDetailContentEntered: false,
      detailTitle: refNo,
      detailHeaderRefNo: refNo,
      detailHeaderTitle: refNo,
      detailHeaderSubtitle: '',
      detailScorePills: [],
      detailSummaryRows: [],
      detailWorkflowSections: [],
      detailPermissions: {},
      scoreGateText: '',
      scoreButtons: [],
      reportForm: { faultType: '', faultSubType: '', modelStatus: '', description: '', solution: '', memo: '', workTime: '' },
      faultTypeOptions: EMPTY_FAULT_OPTIONS,
      faultSubTypeOptions: EMPTY_FAULT_OPTIONS,
      faultTypeIndex: 0,
      faultSubTypeIndex: 0,
      modelStatusIndex: 0,
      attachments: [],
      isSavingReport: false,
      isUploading: false,
      detailSections: []
    });
    self._detailEnterTimer = setTimeout(function () {
      self._detailEnterTimer = null;
      self.setData({
        detailEntered: true,
        detailPanelStyle: buildDrawerPanelStyle(0, DETAIL_PANEL_TRANSITION),
        detailBackdropStyle: buildDrawerBackdropStyle(1, DETAIL_BACKDROP_TRANSITION)
      });
    }, 24);
    self.fetchDetail(refNo).catch(function () {});
  },

  closeDetail: function () {
    var self = this;
    if (!self.data.detailVisible) return;
    if (self._detailEnterTimer) { clearTimeout(self._detailEnterTimer); self._detailEnterTimer = null; }
    if (self._detailContentTimer) { clearTimeout(self._detailContentTimer); self._detailContentTimer = null; }
    if (self._detailTabTimer) { clearTimeout(self._detailTabTimer); self._detailTabTimer = null; }
    // 使进行中的详情请求回调失效
    self._detailRequestSeq = (self._detailRequestSeq || 0) + 1;
    self.resetDetailDrag();
    self.setData({
      detailEntered: false,
      isDetailContentEntered: false,
      detailPanelStyle: buildDrawerPanelStyle('100%', DETAIL_PANEL_TRANSITION),
      detailBackdropStyle: buildDrawerBackdropStyle(0, DETAIL_BACKDROP_TRANSITION)
    });
    self._detailCloseTimer = setTimeout(function () {
      self._detailCloseTimer = null;
      self.setData({ detailVisible: false });
    }, 320);
  },

  fetchDetail: function (refNo) {
    var self = this;
    var seq = (self._detailRequestSeq || 0) + 1;
    self._detailRequestSeq = seq;
    // 故障大类选项与详情并行加载（后端按 RefNo 解析机型/BU）
    self.loadFaultTypeOptions(refNo, '');
    return requestDispatchApi('/api/Dispatch/GetDispatchScoreDetail', { refNo: refNo }).then(function (result) {
      if (seq !== self._detailRequestSeq || !self.data.detailVisible) return;
      var data = result.data || {};
      self._detailData = data;
      self.setData(buildDetailViewState(data, self.data.detailTab));
      // 报告已填故障大类时联动小类选项
      var faultType = normalizeString(self.data.reportForm.faultType);
      if (faultType) self.loadFaultTypeOptions(refNo, faultType);
      self.scheduleDetailContentEnter();
    }).catch(function (error) {
      if (seq !== self._detailRequestSeq || !self.data.detailVisible) return;
      self.handleRequestError(error, TEXTS.loadDetailFailed);
      throw error;
    });
  },

  loadFaultTypeOptions: function (refNo, faultType) {
    var self = this;
    return requestDispatchApi('/api/Dispatch/GetDispatchScoreFaultTypes', { refNo: refNo, faultType: faultType || '' }).then(function (result) {
      if (!self.data.detailVisible) return;
      var data = result.data || {};
      var options = normalizeFaultOptions(data.options || data.Options);
      if (faultType) {
        self.setData({ faultSubTypeOptions: options, faultSubTypeIndex: findFaultIndex(options, self.data.reportForm.faultSubType) });
      } else {
        self.setData({ faultTypeOptions: options, faultTypeIndex: findFaultIndex(options, self.data.reportForm.faultType) });
      }
    }).catch(function () {});
  },

  scheduleDetailContentEnter: function () {
    var self = this;
    if (self._detailContentTimer) { clearTimeout(self._detailContentTimer); self._detailContentTimer = null; }
    self.setData({ isDetailContentEntered: false });
    self._detailContentTimer = setTimeout(function () {
      self._detailContentTimer = null;
      if (self.data.detailVisible) self.setData({ isDetailContentEntered: true });
    }, 60);
  },

  switchDetailTab: function (e) {
    var key = normalizeString(e && e.currentTarget && e.currentTarget.dataset ? e.currentTarget.dataset.key : '');
    if (!key || key === this.data.detailTab) return;
    var index = 0;
    for (var i = 0; i < DETAIL_TABS.length; i += 1) {
      if (DETAIL_TABS[i].key === key) { index = i; break; }
    }
    var self = this;
    if (self._detailTabTimer) { clearTimeout(self._detailTabTimer); self._detailTabTimer = null; }
    self.setData({ detailTabIndex: index, detailTabContentVisible: false });
    self._detailTabTimer = setTimeout(function () {
      self._detailTabTimer = null;
      self.setData({
        detailTab: key,
        detailSections: buildDetailSections(self._detailData, key),
        detailTabContentVisible: true
      });
    }, DETAIL_TAB_TRANSITION_MS);
  },

  /* ====================== 报告表单与附件（对齐旧详情页） ====================== */

  onFaultTypeChange: function (e) {
    var index = Number(e.detail.value) || 0;
    var option = this.data.faultTypeOptions[index] || {};
    var label = normalizeString(option.label);
    var value = label === TEXTS.pleaseSelect ? '' : label;
    this.setData({
      faultTypeIndex: index,
      'reportForm.faultType': value,
      'reportForm.faultSubType': '',
      'reportForm.workTime': '',
      faultSubTypeOptions: EMPTY_FAULT_OPTIONS,
      faultSubTypeIndex: 0
    });
    // 旧页联动：大类变化后按机型加载小类（含标准维修时间）
    if (value) this.loadFaultTypeOptions(this._detailRefNo, value);
  },

  onFaultSubTypeChange: function (e) {
    var index = Number(e.detail.value) || 0;
    var option = this.data.faultSubTypeOptions[index] || {};
    var label = normalizeString(option.label);
    this.setData({
      faultSubTypeIndex: index,
      'reportForm.faultSubType': label === TEXTS.pleaseSelect ? '' : label,
      'reportForm.workTime': normalizeString(option.workTime)
    });
  },

  onModelStatusChange: function (e) {
    var index = Number(e.detail.value) || 0;
    var option = MODEL_STATUS_OPTIONS[index] || MODEL_STATUS_OPTIONS[0];
    this.setData({ modelStatusIndex: index, 'reportForm.modelStatus': option.value });
  },

  onReportInput: function (e) {
    var field = normalizeString(e && e.currentTarget && e.currentTarget.dataset ? e.currentTarget.dataset.field : '');
    if (!field) return;
    var next = {};
    next['reportForm.' + field] = e.detail.value;
    this.setData(next);
  },

  saveReport: function () {
    var self = this;
    if (self.data.isSavingReport) return;
    // 旧页：只有经理、文员、专家和本人有权修改
    if (!self.data.detailPermissions.canEditReport) {
      wx.showToast({ title: TEXTS.reportNoPermission, icon: 'none' });
      return;
    }
    var form = self.data.reportForm;
    var refNo = self._detailRefNo || '';
    // 旧页保存校验
    if (!normalizeString(form.description)) { wx.showToast({ title: '故障描述不能为空！', icon: 'none' }); return; }
    if (!normalizeString(form.solution)) { wx.showToast({ title: '工作内容、解决方法不能为空！', icon: 'none' }); return; }
    if ((refNo.indexOf('TQC') >= 0 || refNo.indexOf('TQX') >= 0) && legacyByteLen(form.solution) < 100) {
      wx.showToast({ title: '维修派工的工作内容、解决方法字数不得少于50！', icon: 'none' });
      return;
    }
    if (!normalizeString(form.faultType)) { wx.showToast({ title: '请选择或者输入故障大类！', icon: 'none' }); return; }
    if (!normalizeString(form.faultSubType)) { wx.showToast({ title: '请选择或者输入故障小类！', icon: 'none' }); return; }
    if (!normalizeString(form.modelStatus)) { wx.showToast({ title: '请选择设备维修后状态！', icon: 'none' }); return; }
    self.setData({ isSavingReport: true });
    requestDispatchApi('/api/Dispatch/SaveDispatchScoreReport', {
      refNo: refNo,
      report: {
        faultType: normalizeString(form.faultType),
        faultSubType: normalizeString(form.faultSubType),
        modelStatus: normalizeString(form.modelStatus),
        description: normalizeString(form.description),
        solution: normalizeString(form.solution),
        memo: normalizeString(form.memo),
        workTime: toNumber(form.workTime)
      }
    }).then(function (result) {
      self.setData({ isSavingReport: false });
      wx.showToast({ title: normalizeString(result && result.msg) || TEXTS.saveReport, icon: 'none' });
      // 保存成功后刷新详情（含流程「报告填写」状态）
      self.fetchDetail(refNo).catch(function () {});
    }).catch(function (error) {
      self.setData({ isSavingReport: false });
      self.handleRequestError(error, TEXTS.saveReportFailed);
    });
  },

  chooseAndUploadAttachment: function (e) {
    var self = this;
    // 旧页在保存时校验权限，这里在选择时拦截并提示同文案
    if (!self.data.detailPermissions.canEditReport) {
      wx.showToast({ title: TEXTS.reportNoPermission, icon: 'none' });
      return;
    }
    if (self.data.isUploading) return;
    var files = e && e.detail && Array.isArray(e.detail.files) ? e.detail.files : [];
    if (!files.length) return;
    self.setData({ isUploading: true });
    var chain = Promise.resolve([]);
    files.forEach(function (file) {
      chain = chain.then(function (uploaded) {
        return self.uploadAttachmentFile(file).then(function (item) {
          return item ? uploaded.concat([item]) : uploaded;
        });
      });
    });
    chain.then(function (uploaded) {
      self.setData({ isUploading: false });
      if (uploaded.length) {
        self.setData({ attachments: (self.data.attachments || []).concat(uploaded) });
        wx.showToast({ title: '附件已保存！', icon: 'none' });
      }
    }).catch(function (error) {
      self.setData({ isUploading: false });
      var message = error && error.errMsg && error.errMsg.indexOf('cancel') >= 0 ? '' : (error && error.message) || TEXTS.uploadFailed;
      if (message) wx.showToast({ title: message, icon: 'none' });
    });
  },

  onAttachmentChooseFailed: function (e) {
    if (!e || !e.detail || !e.detail.message) {
      wx.showToast({ title: TEXTS.selectFileFailed, icon: 'none' });
    }
  },

  uploadAttachmentFile: function (file) {
    var apiBaseUrl = avatar.getApiBaseUrl();
    var sessionId = auth.getSessionId();
    var refNo = this._detailRefNo;
    if (!apiBaseUrl) return Promise.reject(new Error(TEXTS.missingApiBaseUrl));
    if (!sessionId) return Promise.reject(new Error(TEXTS.missingSession));
    if (!refNo) return Promise.reject(new Error(TEXTS.loadDetailFailed));
    var url = avatar.joinApiUrl('/api/Dispatch/UploadDispatchScoreReportAttachment', apiBaseUrl);
    var filePath = file.path || file.tempFilePath || '';
    return new Promise(function (resolve, reject) {
      wx.uploadFile({
        url: url,
        filePath: filePath,
        name: 'file',
        formData: { sessionId: sessionId, refNo: refNo, uploader: identity.getDisplayName() },
        success: function (res) {
          try {
            var result = typeof res.data === 'string' ? JSON.parse(res.data) : res.data;
            if (!result || result.success === false) {
              reject(new Error((result && result.msg) || TEXTS.uploadFailed));
              return;
            }
            auth.touchActiveTime();
            var item = result.data && (result.data.item || result.data.Item);
            var normalized = normalizeAttachments([item || {}])[0];
            resolve(normalized);
          } catch (error) {
            reject(error);
          }
        },
        fail: reject
      });
    });
  },

  openAttachment: function (e) {
    var self = this;
    var index = Number(e && e.currentTarget && e.currentTarget.dataset ? e.currentTarget.dataset.index : -1);
    var attachment = (self.data.attachments || [])[index];
    if (!attachment || !attachment.url) return;
    // 旧页点击附件先写阅读记录再打开
    requestDispatchApi('/api/Dispatch/MarkDispatchScoreAttachmentRead', { refNo: self._detailRefNo, attachmentId: attachment.id }).catch(function () {});
    var nextAttachments = (self.data.attachments || []).slice();
    nextAttachments[index] = Object.assign({}, attachment, { readTimes: String(toNumber(attachment.readTimes) + 1) });
    self.setData({ attachments: nextAttachments });
    if (attachment.isImage) {
      wx.previewImage({ current: attachment.url, urls: [attachment.url] });
      return;
    }
    wx.showLoading({ title: '加载中...', mask: true });
    downloads.fetch(attachment.url, {}).then(function (result) {
      wx.hideLoading();
      var filePath = result && result.tempFilePath;
      if (!filePath) { wx.showToast({ title: TEXTS.openAttachmentFailed, icon: 'none' }); return; }
      wx.openDocument({ filePath: filePath, showMenu: true, fail: function () {
        wx.showToast({ title: TEXTS.openAttachmentFailed, icon: 'none' });
      } });
    }).catch(function (error) {
      wx.hideLoading();
      if (error && error.discarded) return;
      wx.showToast({ title: (error && error.message) || TEXTS.openAttachmentFailed, icon: 'none' });
    });
  },

  onScoreActionTap: function () {
    // 旧页评分按钮的点击处理整体被注释（弹窗不可达），小程序保留按钮与占位提示
    wx.showToast({ title: TEXTS.scorePlaceholder, icon: 'none' });
  },

  resetDetailDrag: function () {
    this._detailTouchStartX = 0;
    this._detailTouchStartY = 0;
    this._detailDragOffset = 0;
    this._detailDragging = false;
  },

  handleDetailTouchStart: function (e) {
    var touch = e && e.touches && e.touches[0];
    if (!touch) return;
    this._detailTouchStartX = Number(touch.clientX) || 0;
    this._detailTouchStartY = Number(touch.clientY) || 0;
    this._detailDragOffset = 0;
    this._detailDragging = true;
    this.setData({
      detailPanelStyle: buildDrawerPanelStyle(0, 'none'),
      detailBackdropStyle: buildDrawerBackdropStyle(1, 'none')
    });
  },

  handleDetailTouchMove: function (e) {
    if (!this._detailDragging) return;
    var touch = e && e.touches && e.touches[0];
    var startX = this._detailTouchStartX;
    var startY = this._detailTouchStartY;
    if (!touch || (!startX && !startY)) return;
    var dx = (Number(touch.clientX) || 0) - startX;
    var dy = (Number(touch.clientY) || 0) - startY;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 12) return;
    this._detailDragOffset = Math.max(0, dy);
    this.setData({
      detailPanelStyle: buildDrawerPanelStyle(this._detailDragOffset, 'none'),
      detailBackdropStyle: buildDrawerBackdropStyle(getDrawerBackdropProgress(this._detailDragOffset), 'none')
    });
  },

  handleDetailTouchEnd: function (e) {
    var touch = e && e.changedTouches && e.changedTouches[0];
    var startX = this._detailTouchStartX;
    var startY = this._detailTouchStartY;
    var offset = this._detailDragOffset || 0;
    this.resetDetailDrag();
    if (!touch || (!startX && !startY)) {
      this.setData({
        detailPanelStyle: buildDrawerPanelStyle(0, DETAIL_REBOUND_TRANSITION),
        detailBackdropStyle: buildDrawerBackdropStyle(1, DETAIL_BACKDROP_REBOUND_TRANSITION)
      });
      return;
    }
    var dx = (Number(touch.clientX) || 0) - startX;
    var dy = (Number(touch.clientY) || 0) - startY;
    if (shouldCloseDetailGesture(dx, dy)) { this.closeDetail(); return; }
    this.setData({
      detailPanelStyle: buildDrawerPanelStyle(0, offset > 0 ? DETAIL_REBOUND_TRANSITION : DETAIL_PANEL_TRANSITION),
      detailBackdropStyle: buildDrawerBackdropStyle(1, offset > 0 ? DETAIL_BACKDROP_REBOUND_TRANSITION : DETAIL_BACKDROP_TRANSITION)
    });
  },

  handleDetailTouchCancel: function (e) { this.handleDetailTouchEnd(e); },

  noopTap: function () {},

  // 系统返回/侧滑：顶层遮罩优先关闭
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
  },

}, {"title":"派工评分","customNavigation":true}));
