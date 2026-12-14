'use strict';

var auth = require('../../../utils/auth');
var withPageAuth = require('../../../utils/page-auth').withPageAuth;
var avatar = require('../../../utils/avatar');
var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

var ENTER_DELAY_MS = 80;
var REQUEST_TIMEOUT_MS = 15000;
var SHEET_OPEN_DELAY_MS = 24;
var SHEET_CLOSE_MS = 320;
var SHEET_REBOUND_MS = 220;
var SHEET_CLOSE_THRESHOLD = 72;
var SHEET_EASE = 'cubic-bezier(0.22, 0.61, 0.36, 1)';

var TEXTS = {
  pageTitle: '差旅报销单',
  loading: '加载中',
  selectDate: '选择日期',
  selectTime: '选择时间',
  print: '打印',
  verify: '审核',
  audit: '审批',
  reimburse: '报销',
  save: '修改保存',
  saveSubmit: '保存提交',
  edit: '编辑',
  remove: '删除',
  close: '关闭',
  confirm: '确定',
  addTraffic: '新增行程',
  emptyTraffic: '暂无行程交通',
  emptyTrip: '暂无旅途明细',
  missingApiBaseUrl: '未配置服务地址，请检查登录环境',
  missingSession: '登录状态已失效，请重新登录',
  invalidResponse: '服务返回格式不正确',
  requestFailed: '请求失败',
  loadFailed: '加载报销单详情失败',
  saveFailed: '保存失败',
  saveSuccess: '保存成功',
  actionFailed: '操作失败',
  printToast: '小程序端暂不支持打印',
  auditDrawerTitle: '审核',
  auditInstruction: '请确认报销日期内是否有换休的日期，如果有，请逐一选择换休日期，并输入换休天数，然后点击确定，加入换休列表。最后点击审核保存。',
  auditEmptySwap: '暂无换休日期',
  auditDateRequired: '请选择换休日期',
  auditDateRangeMissing: '该报销单缺少出差起止日期，无法添加换休日期',
  auditDateOutside: '换休日期必须在报销日期范围内',
  auditDaysRequired: '请输入有效换休天数',
  auditReasonRequired: '请输入换休理由',
  auditDateResolving: '正在获取日期类型',
  auditDateInfoFailed: '获取换休日期信息失败',
  auditAdded: '已加入换休列表',
  auditSave: '审核保存',
  auditSaveSuccess: '审核成功',
  auditSaveFailed: '审核失败',
  validateDateRange: '出差起止日期无效：出发应早于或等于返回',
  validateTotalZero: '报销总额为 0，无须保存',
  validateTripFields: '行程的出发、到达时间和地点必填',
  validateTripPair: '行程的出发和到达必须成对填写，请补全有误的行程后再保存',
  validateTripOutside: '行程时间必须落在出差日期范围内',
  validateMinTrips: '差旅报销行程信息不完整，至少需要2条行程',
  validateTripStartBoundary: '报销单行程和旅途行程的起始日期不是同一天，无法提交，请修改有误的行程后再提交',
  validateTripEndBoundary: '报销单行程和旅途行程的最后到达日期不是同一天，无法提交，请修改有误的行程后再提交',
  lockedAfterReimburse: '该报销单已完成报销，不允许修改'
};

var TABS = [
  { key: 'summary', label: '单据' },
  { key: 'traffic', label: '行程' },
  { key: 'fees', label: '费用' }
];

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
    var navBar = fallback.statusBarHeight + fallback.gap * 2 + fallback.capsuleHeight;
    var navRow = fallback.gap * 2 + fallback.capsuleHeight;
    return {
      topNavShellStyle: 'padding-top:' + fallback.statusBarHeight + 'px;height:' + navBar + 'px;',
      topNavRowStyle: 'height:' + navRow + 'px;padding:' + fallback.gap + 'px ' + fallback.sideInset + 'px;',
      topNavSideStyle: 'width:' + fallback.capsuleWidth + 'px;height:' + fallback.capsuleHeight + 'px;',
      topNavTitleWrapStyle: 'height:' + fallback.capsuleHeight + 'px;',
      topNavPlaceholderStyle: 'height:' + navBar + 'px;'
    };
  }
}

function decodeRouteValue(value) {
  if (!value) return '';
  try { return decodeURIComponent(String(value)); } catch (e) { return String(value); }
}

function toNum(value) {
  if (value === null || value === undefined || value === '') return 0;
  var n = Number(value);
  return isFinite(n) ? n : 0;
}

function toInt(value) {
  var n = parseInt(value, 10);
  return isFinite(n) ? n : 0;
}

function round2(value) {
  return Math.round(toNum(value) * 100) / 100;
}

function formatMoney(value) {
  return round2(value).toFixed(2);
}

function cleanDecimal(value) {
  var str = String(value == null ? '' : value).replace(/[^0-9.]/g, '');
  var parts = str.split('.');
  if (parts.length > 1) str = parts.shift() + '.' + parts.join('');
  return str.replace(/^0+(\d)/, '$1').replace(/^(\d+)\.(\d\d).*$/, '$1.$2');
}

function cleanInteger(value) {
  // 单据数保留整数部分，不能删除小数点后把 1.5 拼成 15。
  return String(value == null ? '' : value).replace(/[^0-9.]/g, '').split('.')[0].replace(/^0+(\d)/, '$1');
}

function cleanOneDecimal(value) {
  var str = String(value || '').replace(/[^0-9.]/g, '');
  var parts = str.split('.');
  if (parts.length > 1) str = parts.shift() + '.' + parts.join('');
  return str.replace(/^0+(\d)/, '$1').replace(/^(\d+)\.(\d).*$/, '$1.$2');
}

function hasText(value) {
  return String(value || '').trim() !== '';
}

function parseDateOnly(value) {
  if (!value) return null;
  var str = String(value).trim();
  var m = str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (!m) return null;
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

function toDateKey(date) {
  if (!date) return '';
  var month = date.getMonth() + 1;
  var day = date.getDate();
  return date.getFullYear() + '-' + (month < 10 ? '0' + month : month) + '-' + (day < 10 ? '0' + day : day);
}

function compareDateKey(a, b) {
  if (!a || !b) return 0;
  if (a === b) return 0;
  return a > b ? 1 : -1;
}

function parseDateTime(value) {
  if (!value) return null;
  var str = String(value).trim();
  if (!str) return null;
  var m = str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{1,2}))?/);
  if (!m) return null;
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4] || 0), Number(m[5] || 0));
}

function daysBetweenInclusive(start, end) {
  var s = parseDateOnly(start);
  var e = parseDateOnly(end);
  if (!s || !e) return 0;
  var days = Math.round((e.getTime() - s.getTime()) / 86400000);
  return days >= 0 ? days + 1 : 0;
}

function splitDateTime(value) {
  var str = String(value || '').trim();
  return {
    date: str.length >= 10 ? str.substring(0, 10) : '',
    time: str.length >= 16 ? str.substring(11, 16) : '00:00'
  };
}

function getTrafficDateBoundary(list) {
  var start = null;
  var end = null;
  (list || []).forEach(function (item) {
    var itemStart = parseDateTime(item && item.startDate);
    var itemEnd = parseDateTime(item && item.arriveDate);
    if (itemStart && (!start || itemStart.getTime() < start.getTime())) start = itemStart;
    if (itemEnd && (!end || itemEnd.getTime() > end.getTime())) end = itemEnd;
  });
  return {
    startDate: toDateKey(start),
    endDate: toDateKey(end)
  };
}

function getAuditDateRange(header, trafficList, tripList) {
  var h = header || {};
  var leave = h.leave1 || '';
  var back = h.goback1 || '';
  if (leave && back) {
    return { startDate: leave, endDate: back };
  }
  var trafficRange = getTrafficDateBoundary(trafficList || []);
  if (trafficRange.startDate && trafficRange.endDate) {
    return trafficRange;
  }
  return getTrafficDateBoundary(tripList || []);
}

function getDefaultAuditForm(range) {
  var dateRange = range || {};
  var date = dateRange.startDate && dateRange.endDate ? dateRange.startDate : '';
  return {
    date: date,
    days: '1',
    reason: '',
    dateType: '',
    dateTypeText: '',
    message: '',
    reasonRequired: false,
    reasonReadonly: false,
    resolving: false
  };
}

function isTrafficEndpointPaired(item) {
  var traffic = item || {};
  var hasStart = hasText(traffic.startDate) || hasText(traffic.startAddress);
  var hasArrive = hasText(traffic.arriveDate) || hasText(traffic.arriveAddress);
  return hasStart === hasArrive;
}

function combineDateTime(date, time) {
  if (!date) return '';
  return date + ' ' + (time || '00:00');
}

function numberToChineseMoney(amount) {
  var value = round2(amount);
  if (value === 0) return '零元整';
  var negative = value < 0;
  value = Math.abs(value);
  var whole = Math.floor(value);
  var fraction = Math.round((value - whole) * 100);
  if (fraction >= 100) { whole += 1; fraction -= 100; }
  var jiao = Math.floor(fraction / 10);
  var fen = fraction % 10;
  var digits = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖'];
  var unitsLow = ['', '拾', '佰', '仟'];
  var unitsHigh = ['', '万', '亿', '兆'];
  var wholeStr = '';

  if (whole === 0) {
    wholeStr = '零';
  } else {
    var groups = [];
    var n = whole;
    while (n > 0) {
      groups.push(n % 10000);
      n = Math.floor(n / 10000);
    }
    var prevZero = false;
    for (var gi = groups.length - 1; gi >= 0; gi--) {
      var group = groups[gi];
      if (group === 0) { prevZero = true; continue; }
      var part = '';
      var inZero = false;
      var wrote = false;
      for (var pos = 3; pos >= 0; pos--) {
        var base = Math.pow(10, pos);
        var d = Math.floor(group / base) % 10;
        if (d === 0) {
          inZero = true;
        } else {
          if ((inZero || prevZero) && (wrote || wholeStr)) part += '零';
          part += digits[d] + unitsLow[pos];
          inZero = false;
          prevZero = false;
          wrote = true;
        }
      }
      wholeStr += part + unitsHigh[gi];
    }
  }

  var result = (negative ? '负' : '') + wholeStr + '元';
  if (jiao === 0 && fen === 0) return result + '整';
  if (jiao > 0) result += digits[jiao] + '角';
  else if (whole > 0 && fen > 0) result += '零';
  if (fen > 0) result += digits[fen] + '分';
  return result;
}

function requestApi(path, data) {
  var apiBaseUrl = avatar.getApiBaseUrl();
  var sessionId = auth.getSessionId();
  var context = auth.captureSessionContext();
  if (!apiBaseUrl) return Promise.reject(new Error(TEXTS.missingApiBaseUrl));
  if (!sessionId) {
    auth.handleUnauthorized({ context: context, message: TEXTS.missingSession });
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
          reject(Object.assign(new Error('请求身份已失效'), { discarded: true }));
          return;
        }
        var result = res.data;
        if (res.statusCode < 200 || res.statusCode >= 300) {
          reject(new Error(TEXTS.requestFailed + ' (' + res.statusCode + ')'));
          return;
        }
        if (!result || typeof result !== 'object') {
          reject(new Error(TEXTS.invalidResponse));
          return;
        }
        if (auth.isAuthFailure(result)) {
          auth.handleUnauthorized({ context: context, message: result.msg || TEXTS.missingSession });
          reject(Object.assign(new Error(result.msg || TEXTS.missingSession), { discarded: true }));
          return;
        }
        if (result.success === false) {
          reject(new Error(result.msg || TEXTS.requestFailed));
          return;
        }
        auth.touchActiveTime();
        resolve(result);
      },
      fail: function (err) {
        if (!auth.isCurrentSession(context)) {
          reject(Object.assign(new Error('请求身份已失效'), { discarded: true }));
          return;
        }
        reject(err || new Error(TEXTS.requestFailed));
      }
    });
  });
}

function pickValue(source, camel, pascal) {
  return source[camel] !== undefined ? source[camel] : source[pascal];
}

function nullableNumber(value) {
  return value === null || value === undefined || value === '' ? null : toNum(value);
}

function inputNumber(value, money) {
  return value === null || value === undefined || value === '' ? '' : (money ? formatMoney(value) : toNum(value));
}

function writableTraffic(list) {
  // 服务端下发的通用写能力决定是否参与业务汇总/保存，不识别测试标识。
  return (list || []).filter(function (item) { return item.canSave !== false; });
}

function saveSnapshot(header, list) {
  var h = header || {};
  var fields = ['days', 'stayDays', 'trafficDays', 'otherDays', 'overtimeDays',
    'dayAllowance', 'stayAllowance', 'trafficAllowance', 'otherAllowance', 'overtime',
    'receiptStay', 'amountStay', 'receiptTaxi', 'amountTaxi', 'receiptPost', 'amountPost',
    'receiptOffice', 'amountOffice', 'receiptOther', 'amountOther'];
  return JSON.stringify({
    values: fields.map(function (key) { return nullableNumber(h[key]); }),
    traffic: writableTraffic(list).map(function (row) {
      return [row.id, row.startDate, row.startAddress, row.arriveDate, row.arriveAddress,
        row.traffic, nullableNumber(row.receipt), nullableNumber(row.amount)];
    })
  });
}

function normalizeHeader(source) {
  var h = source || {};
  return {
    id: h.id || h.Id || '',
    refNo: h.refNo || h.RefNo || '',
    customerId: h.customerId || h.CustomerId || '',
    baoxiaoCode: h.baoxiaoCode || h.BaoxiaoCode || '',
    area: h.area || h.Area || '',
    name: h.name || h.Name || '',
    reason: h.reason || h.Reason || '',
    leave1: h.leave1 || h.Leave1 || '',
    goback1: h.goback1 || h.Goback1 || '',
    days: inputNumber(pickValue(h, 'days', 'Days'), false),
    date1: h.date1 || h.Date1 || '',
    verifier: h.verifier || h.Verifier || '',
    auditor: h.auditor || h.Auditor || '',
    reimburser: h.reimburser || h.Reimburser || '',
    verifyDate: h.verifyDate || h.VerifyDate || '',
    auditDate: h.auditDate || h.AuditDate || '',
    reimburseDate: h.reimburseDate || h.ReimburseDate || '',
    stayDays: inputNumber(pickValue(h, 'stayDays', 'StayDays'), false),
    trafficDays: inputNumber(pickValue(h, 'trafficDays', 'TrafficDays'), false),
    otherDays: inputNumber(pickValue(h, 'otherDays', 'OtherDays'), false),
    overtimeDays: inputNumber(pickValue(h, 'overtimeDays', 'OvertimeDays'), false),
    dayAllowance: inputNumber(pickValue(h, 'dayAllowance', 'DayAllowance'), true),
    stayAllowance: inputNumber(pickValue(h, 'stayAllowance', 'StayAllowance'), true),
    trafficAllowance: inputNumber(pickValue(h, 'trafficAllowance', 'TrafficAllowance'), true),
    otherAllowance: inputNumber(pickValue(h, 'otherAllowance', 'OtherAllowance'), true),
    overtime: inputNumber(pickValue(h, 'overtime', 'Overtime'), true),
    receiptStay: inputNumber(pickValue(h, 'receiptStay', 'ReceiptStay'), false),
    amountStay: inputNumber(pickValue(h, 'amountStay', 'AmountStay'), true),
    receiptTaxi: inputNumber(pickValue(h, 'receiptTaxi', 'ReceiptTaxi'), false),
    amountTaxi: inputNumber(pickValue(h, 'amountTaxi', 'AmountTaxi'), true),
    receiptPost: inputNumber(pickValue(h, 'receiptPost', 'ReceiptPost'), false),
    amountPost: inputNumber(pickValue(h, 'amountPost', 'AmountPost'), true),
    receiptOffice: inputNumber(pickValue(h, 'receiptOffice', 'ReceiptOffice'), false),
    amountOffice: inputNumber(pickValue(h, 'amountOffice', 'AmountOffice'), true),
    receiptOther: inputNumber(pickValue(h, 'receiptOther', 'ReceiptOther'), false),
    amountOther: inputNumber(pickValue(h, 'amountOther', 'AmountOther'), true),
    prepay: inputNumber(pickValue(h, 'prepay', 'Prepay'), true),
    canVerify: h.canVerify !== undefined ? !!h.canVerify : (h.CanVerify !== undefined ? !!h.CanVerify : false),
    canAudit: h.canAudit !== undefined ? !!h.canAudit : (h.CanAudit !== undefined ? !!h.CanAudit : false),
    canConfirm: h.canConfirm !== undefined ? !!h.canConfirm : (h.CanConfirm !== undefined ? !!h.CanConfirm : false),
    canEditDayAllowance: h.canEditDayAllowance !== undefined ? !!h.canEditDayAllowance : (h.CanEditDayAllowance !== undefined ? !!h.CanEditDayAllowance : false)
  };
}

function buildDepartmentDisplay(header) {
  var h = header || {};
  var code = String(h.baoxiaoCode || '').trim();
  var refNo = String(h.refNo || '').trim();
  if (code.indexOf('/') !== -1) return code;
  if (code && refNo) return code + '/' + refNo;
  return code || refNo || String(h.area || '').trim();
}

function normalizeTraffic(list) {
  return (list || []).map(function (item, index) {
    var t = item || {};
    var amount = nullableNumber(pickValue(t, 'amount', 'Amount'));
    return {
      canSave: pickValue(t, 'canSave', 'CanSave') !== false,
      id: t.id || t.Id || ('row_' + index),
      startDate: t.startDate || t.StartDate || '',
      startAddress: t.startAddress || t.StartAddress || '',
      arriveDate: t.arriveDate || t.ArriveDate || '',
      arriveAddress: t.arriveAddress || t.ArriveAddress || '',
      traffic: t.traffic || t.Traffic || '',
      receipt: inputNumber(pickValue(t, 'receipt', 'Receipt'), false),
      amount: amount === null ? '' : amount,
      amountText: inputNumber(amount, true)
    };
  });
}

function computeTotals(header, trafficList) {
  var h = header || {};
  var trafficAmount = 0;
  var trafficReceipt = 0;
  writableTraffic(trafficList).forEach(function (item) {
    trafficAmount += toNum(item.amount);
    trafficReceipt += toInt(item.receipt);
  });
  trafficAmount = round2(trafficAmount);

  var subsidy = round2(
    toNum(h.dayAllowance) +
    toNum(h.stayAllowance) +
    toNum(h.trafficAllowance) +
    toNum(h.otherAllowance) +
    toNum(h.overtime)
  );
  var other = round2(
    toNum(h.amountStay) +
    toNum(h.amountTaxi) +
    toNum(h.amountPost) +
    toNum(h.amountOffice) +
    toNum(h.amountOther)
  );
  var otherReceipt =
    toInt(h.receiptStay) +
    toInt(h.receiptTaxi) +
    toInt(h.receiptPost) +
    toInt(h.receiptOffice) +
    toInt(h.receiptOther);
  var totalReceipt = trafficReceipt + otherReceipt + 1;
  var total = round2(trafficAmount + subsidy + other);

  return {
    trafficAmount: trafficAmount,
    trafficAmountText: formatMoney(trafficAmount),
    trafficReceipt: trafficReceipt,
    subsidy: subsidy,
    subsidyText: subsidy ? formatMoney(subsidy) : '',
    other: other,
    otherText: other ? formatMoney(other) : '',
    otherReceipt: otherReceipt,
    totalReceipt: totalReceipt,
    total: total,
    totalText: total ? formatMoney(total) : '',
    totalInWords: total ? numberToChineseMoney(total) : ''
  };
}

function getAllowanceRate(refNo) {
  var prefix = String(refNo || '').substring(0, 3);
  if (prefix === 'TQV') return 100;
  if (['TQC', 'TQD', 'TQP', 'TQU', 'TQX', 'TQI'].indexOf(prefix) >= 0) return 150;
  return 0;
}

function buildSheetPanelStyle(offset, duration, hidden) {
  var transition = duration > 0 ? 'transition:transform ' + duration + 'ms ' + SHEET_EASE + ';' : 'transition:none;';
  var translate = hidden ? '100%' : Math.max(0, offset || 0) + 'px';
  return 'transform:translateY(' + translate + ');' + transition;
}

function buildSheetBackdropStyle(progress, duration) {
  var p = Math.max(0, Math.min(1, progress || 0));
  var alpha = (0.38 * p).toFixed(3);
  var blur = Math.round(14 * p);
  var transition = duration > 0 ? 'transition:background ' + duration + 'ms ' + SHEET_EASE + ',backdrop-filter ' + duration + 'ms ' + SHEET_EASE + ';' : 'transition:none;';
  return 'background:rgba(15,23,42,' + alpha + ');backdrop-filter:blur(' + blur + 'rpx);-webkit-backdrop-filter:blur(' + blur + 'rpx);' + transition;
}

function getBackdropProgress(offset) {
  return 1 - Math.min(1, Math.max(0, offset || 0) / (SHEET_CLOSE_THRESHOLD * 3));
}

Page(withPageAuth({
  behaviors: [overlayBackIntercept],

  data: {
    texts: TEXTS,
    tabs: TABS,
    activeTab: 'summary',
    activeTabIndex: 0,
    tabContentVisible: true,
    refNo: '',
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    pageLockStyle: '',
    pageContentLockStyle: '',
    isLoading: true,
    loadError: '',
    isSaving: false,
    sheetReadOnly: false,
    isEntered: false,
    hasLoaded: false,
    isNew: false,
    mode: 'detail',
    isLocked: false,
    saveButtonText: TEXTS.save,
    auditPickerStart: '',
    auditPickerEnd: '',
    header: null,
    trafficList: [],
    tripList: [],
    totals: computeTotals({}, []),
    sheetVisible: false,
    sheetEntered: false,
    sheetPanelStyle: buildSheetPanelStyle(0, 0, true),
    sheetBackdropStyle: buildSheetBackdropStyle(0, 0),
    sheetMode: 'add',
    sheetIndex: -1,
    sheetForm: {
      startDate: '',
      startTime: '00:00',
      startAddress: '',
      arriveDate: '',
      arriveTime: '00:00',
      arriveAddress: '',
      traffic: '',
      receipt: '',
      amount: ''
    },
    auditSheetVisible: false,
    auditSheetEntered: false,
    auditSheetPanelStyle: buildSheetPanelStyle(0, 0, true),
    auditSheetBackdropStyle: buildSheetBackdropStyle(0, 0),
    auditForm: getDefaultAuditForm(),
    auditSwapList: []
  },

  onLoad: function (options) {
    var refNo = decodeRouteValue(options && (options.refNo || options.RefNo));
    this._refNo = refNo;
    this._id = decodeRouteValue(options && (options.id || options.ID));
    this._disposed = false;
    this._pageScrollTop = 0;
    this.syncNavLayout();
    this.setData({ refNo: refNo });
    this.triggerEnter();
    this.saveUsedLog();
    this.loadDetail();
  },

  onShow: function () {
    this.syncNavLayout();
  },

  onUnload: function () {
    this._disposed = true;
    this._loadVersion = (this._loadVersion || 0) + 1;
    if (this._enterTimer) clearTimeout(this._enterTimer);
    if (this._sheetTimer) clearTimeout(this._sheetTimer);
    if (this._auditSheetTimer) clearTimeout(this._auditSheetTimer);
    this.releasePageScrollLock();
  },

  onPageScroll: function (e) {
    this._pageScrollTop = e && Number(e.scrollTop) >= 0 ? Number(e.scrollTop) : 0;
  },

  syncNavLayout: function () {
    this.setData(getNavLayout());
  },

  triggerEnter: function () {
    var self = this;
    if (this._enterTimer) clearTimeout(this._enterTimer);
    this._enterTimer = setTimeout(function () {
      self._enterTimer = null;
      self.setData({ isEntered: true });
    }, ENTER_DELAY_MS);
  },

  goBack: function () {
    wx.navigateBack();
  },

  onTabTap: function (e) {
    var key = e.currentTarget.dataset.key;
    if (!key || key === this.data.activeTab) return;
    var index = TABS.findIndex(function (item) { return item.key === key; });
    var self = this;
    this.setData({ tabContentVisible: false });
    setTimeout(function () {
      self.setData({
        activeTab: key,
        activeTabIndex: index < 0 ? 0 : index,
        tabContentVisible: true
      });
    }, 120);
  },

  loadDetail: function () {
    var self = this;
    if (!this._refNo && !this._id) {
      this.setData({ isLoading: false, hasLoaded: true, loadError: '缺少 RefNo 或 ID' });
      wx.showToast({ title: '缺少 RefNo 或 ID', icon: 'none' });
      return;
    }
    var version = this._loadVersion = (this._loadVersion || 0) + 1;
    this.setData({ isLoading: true, loadError: '' });
    return requestApi('/api/Dispatch/GetReimburseDetail', { refNo: this._id ? '' : this._refNo, id: this._id || '' }).then(function (res) {
      if (self._disposed || version !== self._loadVersion) return;
      var data = (res && res.data) || {};
      self.applyDetail({
        isNew: data.isNew !== undefined ? !!data.isNew : !!data.IsNew,
        mode: data.mode || data.Mode || '',
        header: data.header || data.Header,
        trafficList: data.trafficList || data.TrafficList || [],
        tripList: data.tripList || data.TripList || []
      });
    }).catch(function (err) {
      if (self._disposed || version !== self._loadVersion || (err && err.discarded)) return;
      self.setData({ isLoading: false, hasLoaded: true, loadError: (err && err.message) || TEXTS.loadFailed });
    });
  },

  applyDetail: function (detail) {
    var header = normalizeHeader(detail && detail.header);
    var isNew = !!(detail && detail.isNew);
    var mode = (detail && detail.mode) || (isNew ? 'add' : 'detail');
    var trafficList = normalizeTraffic(detail && detail.trafficList);
    var tripList = normalizeTraffic(detail && detail.tripList);
    if (isNew && !trafficList.length && tripList.length) {
      trafficList = normalizeTraffic(tripList);
    }
    var auditRange = getAuditDateRange(header, trafficList, tripList);
    var refNo = header.refNo || this._refNo || this.data.refNo;
    header.refNo = refNo;
    header.departmentDisplay = buildDepartmentDisplay(header);
    header.verifyText = header.verifier ? (header.verifier + (header.verifyDate ? '，' + header.verifyDate : '')) : '未审核';
    header.auditText = header.auditor ? (header.auditor + (header.auditDate ? '，' + header.auditDate : '')) : '未审批';
    header.reimburseText = header.reimburser ? (header.reimburser + (header.reimburseDate ? '，' + header.reimburseDate : '')) : '未报销';
    var isLocked = !!header.reimburser;
    this._refNo = refNo;
    this._id = header.id || '';
    this._savedSnapshot = saveSnapshot(header, trafficList);
    this.setData({
      refNo: refNo,
      isLoading: false,
      hasLoaded: true,
      isNew: isNew,
      mode: mode,
      isLocked: isLocked,
      saveButtonText: isNew ? TEXTS.saveSubmit : TEXTS.save,
      auditPickerStart: /^\d{4}-\d{2}-\d{2}$/.test(auditRange.startDate || '') ? auditRange.startDate : '',
      auditPickerEnd: /^\d{4}-\d{2}-\d{2}$/.test(auditRange.endDate || '') ? auditRange.endDate : '',
      header: header,
      trafficList: trafficList,
      tripList: tripList,
      totals: computeTotals(header, trafficList)
    });
  },

  // 复用 ContractBrowse 的设备字段与日志接口，身份由后端会话解析。
  saveUsedLog: function () {
    var device = { platform: 'miniprogram', width: '', height: '', mobile: '', phone: '', os: '', tablet: '' };
    try {
      var info = typeof wx.getSystemInfoSync === 'function' ? wx.getSystemInfoSync() : {};
      device.platform = String(info.platform || 'miniprogram');
      device.width = info.screenWidth == null ? '' : String(info.screenWidth);
      device.height = info.screenHeight == null ? '' : String(info.screenHeight);
      device.mobile = [info.brand, info.model].filter(Boolean).join(' ');
      device.phone = String(info.model || '');
      device.os = String(info.system || '');
    } catch (e) { /* 设备信息缺失不影响进页日志。 */ }
    return requestApi('/api/Document/SaveUsedlog', Object.assign({
      page: '/TQM/dispatch/ReimburseDetail.html'
    }, device)).catch(function () {});
  },

  recompute: function () {
    this.setData({ totals: computeTotals(this.data.header || {}, this.data.trafficList || []) });
  },

  isEditLocked: function (showToast) {
    if (!this.data.isLocked) return false;
    if (showToast) wx.showToast({ title: TEXTS.lockedAfterReimburse, icon: 'none' });
    return true;
  },

  /* 旧页姓名、事由及出差日期不提供编辑，暂停扩展事件并保留实现。
  onHeaderInput: function (e) {
    if (this.isEditLocked(true)) return;
    var field = e.currentTarget.dataset.field;
    if (!field) return;
    var header = Object.assign({}, this.data.header || {});
    header[field] = e.detail.value;
    this.setData({ header: header });
  },

  onHeaderDateChange: function (e) {
    if (this.isEditLocked(true)) return;
    var field = e.currentTarget.dataset.field;
    if (!field) return;
    var header = Object.assign({}, this.data.header || {});
    header[field] = e.detail.value;
    if (field === 'leave1' || field === 'goback1') {
      var days = daysBetweenInclusive(header.leave1, header.goback1);
      if (days > 0) {
        header.days = days;
        this.applyDayAllowance(header);
      }
    }
    this.setData({ header: header });
    this.recompute();
  },

  */

  onNumberInput: function (e) {
    var field = e.currentTarget.dataset.field;
    if (!field) return;
    var header = Object.assign({}, this.data.header || {});
    header[field] = cleanDecimal(e.detail.value);
    this.setData({ header: header });
    this.recompute();
  },

  onIntInput: function (e) {
    var field = e.currentTarget.dataset.field;
    if (!field) return;
    var header = Object.assign({}, this.data.header || {});
    if (/[^\d]/.test(String(e.detail.value))) wx.showToast({ title: '单据张数只能输入整数数字', icon: 'none' });
    header[field] = cleanInteger(e.detail.value);
    if (field === 'days') this.applyDayAllowance(header);
    this.setData({ header: header });
    this.recompute();
  },

  onDaysInput: function (e) {
    var field = e.currentTarget.dataset.field;
    if (!field) return;
    var header = Object.assign({}, this.data.header || {});
    header[field] = cleanOneDecimal(e.detail.value);
    if (field === 'days') this.applyDayAllowance(header);
    this.setData({ header: header });
    this.recompute();
  },

  applyDayAllowance: function (header) {
    var rate = getAllowanceRate(this._refNo || header.refNo);
    header.dayAllowance = formatMoney(rate * toNum(header.days));
  },

  onAddTraffic: function () {
    if (this.isEditLocked(true)) return;
    this.setData({ sheetReadOnly: false });
    this.openSheet('add', -1, {
      startDate: '',
      startTime: '00:00',
      startAddress: '',
      arriveDate: '',
      arriveTime: '00:00',
      arriveAddress: '',
      traffic: '',
      receipt: '',
      amount: ''
    });
  },

  onEditTraffic: function (e) {
    var index = Number(e.currentTarget.dataset.index);
    var item = (this.data.trafficList || [])[index];
    if (!item) return;
    this.setData({ sheetReadOnly: item.canSave === false });
    var start = splitDateTime(item.startDate);
    var arrive = splitDateTime(item.arriveDate);
    this.openSheet('edit', index, {
      startDate: start.date,
      startTime: start.time,
      startAddress: item.startAddress || '',
      arriveDate: arrive.date,
      arriveTime: arrive.time,
      arriveAddress: item.arriveAddress || '',
      traffic: item.traffic || '',
      receipt: item.receipt == null ? '' : String(item.receipt),
      amount: item.amount == null ? '' : String(item.amount)
    });
  },

  onRemoveTraffic: function (e) {
    var index = Number(e.currentTarget.dataset.index);
    this.confirmRemoveTraffic(index);
  },

  confirmRemoveTraffic: function (index) {
    var self = this;
    if (!this.data.trafficList[index] || this.data.trafficList[index].canSave === false) return;
    wx.showModal({
      title: '提示',
      content: '确实要移出该行程吗？',
      success: function (res) {
        if (!res.confirm) return;
        var list = (self.data.trafficList || []).slice();
        list.splice(index, 1);
        self.setData({ trafficList: list });
        self.recompute();
      }
    });
  },

  onSheetFormInput: function (e) {
    if (this.data.sheetReadOnly || this.isEditLocked(true)) return;
    var field = e.currentTarget.dataset.field;
    if (!field) return;
    var form = Object.assign({}, this.data.sheetForm || {});
    if (field === 'receipt') {
      if (/[^\d]/.test(String(e.detail.value))) wx.showToast({ title: '单据张数只能输入整数数字', icon: 'none' });
      form[field] = cleanInteger(e.detail.value);
    }
    else if (field === 'amount') form[field] = cleanDecimal(e.detail.value);
    else form[field] = e.detail.value;
    this.setData({ sheetForm: form });
  },

  onSheetPickerChange: function (e) {
    if (this.data.sheetReadOnly || this.isEditLocked(true)) return;
    var field = e.currentTarget.dataset.field;
    if (!field) return;
    var form = Object.assign({}, this.data.sheetForm || {});
    form[field] = e.detail.value;
    this.setData({ sheetForm: form });
  },

  onSheetSubmit: function () {
    if (this.data.sheetReadOnly || this.isEditLocked(true)) return;
    var form = this.data.sheetForm || {};
    if (!form.startDate || !form.startAddress || !form.arriveDate || !form.arriveAddress) {
      wx.showToast({ title: TEXTS.validateTripFields, icon: 'none' });
      return;
    }
    var item = {
      id: this.data.sheetMode === 'edit' ? ((this.data.trafficList[this.data.sheetIndex] || {}).id || ('new_' + Date.now())) : ('new_' + Date.now()),
      startDate: combineDateTime(form.startDate, form.startTime),
      startAddress: String(form.startAddress).replace(/,/g, ''),
      arriveDate: combineDateTime(form.arriveDate, form.arriveTime),
      arriveAddress: String(form.arriveAddress).replace(/,/g, ''),
      traffic: form.traffic || '',
      receipt: nullableNumber(form.receipt),
      amount: nullableNumber(form.amount),
      amountText: inputNumber(form.amount, true)
    };
    var list = (this.data.trafficList || []).slice();
    if (this.data.sheetMode === 'edit' && this.data.sheetIndex >= 0) {
      list[this.data.sheetIndex] = item;
    } else {
      list.push(item);
      // 旧页只在新增时按到达时间排序；只读展示行保持在前。
      list.sort(function (a, b) {
        var da = parseDateTime(a.arriveDate);
        var db = parseDateTime(b.arriveDate);
        if (a.canSave === false) return b.canSave === false ? 0 : -1;
        if (b.canSave === false) return 1;
        return (da ? da.getTime() : 0) - (db ? db.getTime() : 0);
      });
    }
    this.setData({ trafficList: list });
    this.recompute();
    this.closeSheet();
  },

  onSheetDelete: function () {
    if (this.data.sheetReadOnly || this.isEditLocked(true)) return;
    var index = this.data.sheetIndex;
    if (this.data.sheetMode !== 'edit' || index < 0) {
      this.closeSheet();
      return;
    }
    this.closeSheet();
    this.confirmRemoveTraffic(index);
  },

  openSheet: function (mode, index, form) {
    var self = this;
    if (this._sheetTimer) clearTimeout(this._sheetTimer);
    this.lockPageScroll();
    this.resetSheetDragState();
    this.setData({
      sheetVisible: true,
      sheetEntered: false,
      sheetMode: mode,
      sheetIndex: index,
      sheetForm: form,
      sheetPanelStyle: buildSheetPanelStyle(0, 0, true),
      sheetBackdropStyle: buildSheetBackdropStyle(0, 0)
    });
    this._sheetTimer = setTimeout(function () {
      self._sheetTimer = null;
      self.setData({
        sheetEntered: true,
        sheetPanelStyle: buildSheetPanelStyle(0, SHEET_CLOSE_MS, false),
        sheetBackdropStyle: buildSheetBackdropStyle(1, SHEET_CLOSE_MS)
      });
    }, SHEET_OPEN_DELAY_MS);
  },

  closeSheet: function () {
    var self = this;
    if (!this.data.sheetVisible) return;
    if (this._sheetTimer) clearTimeout(this._sheetTimer);
    this.resetSheetDragState();
    this.setData({
      sheetEntered: false,
      sheetPanelStyle: buildSheetPanelStyle(0, SHEET_CLOSE_MS, true),
      sheetBackdropStyle: buildSheetBackdropStyle(0, SHEET_CLOSE_MS)
    });
    this._sheetTimer = setTimeout(function () {
      self._sheetTimer = null;
      self.setData({ sheetVisible: false });
      if (!self.data.auditSheetVisible) self.releasePageScrollLock();
    }, SHEET_CLOSE_MS);
  },

  /* 新增审核换休暂停：旧页审核只有确认和审核人/时间写入。
  openAuditSheet: function () {
    if (this.isEditLocked(true)) return;
    var self = this;
    var auditRange = getAuditDateRange(this.data.header || {}, this.data.trafficList || [], this.data.tripList || []);
    var form = getDefaultAuditForm(auditRange);
    if (this._auditSheetTimer) clearTimeout(this._auditSheetTimer);
    this.lockPageScroll();
    this.resetAuditSheetDragState();
    this.setData({
      auditSheetVisible: true,
      auditSheetEntered: false,
      auditSheetPanelStyle: buildSheetPanelStyle(0, 0, true),
      auditSheetBackdropStyle: buildSheetBackdropStyle(0, 0),
      auditPickerStart: /^\d{4}-\d{2}-\d{2}$/.test(auditRange.startDate || '') ? auditRange.startDate : '',
      auditPickerEnd: /^\d{4}-\d{2}-\d{2}$/.test(auditRange.endDate || '') ? auditRange.endDate : '',
      auditForm: form,
      auditSwapList: []
    });
    this._auditSheetTimer = setTimeout(function () {
      self._auditSheetTimer = null;
      self.setData({
        auditSheetEntered: true,
        auditSheetPanelStyle: buildSheetPanelStyle(0, SHEET_CLOSE_MS, false),
        auditSheetBackdropStyle: buildSheetBackdropStyle(1, SHEET_CLOSE_MS)
      });
      if (form.date) self.resolveAuditSwapDate(form.date);
    }, SHEET_OPEN_DELAY_MS);
  },

  closeAuditSheet: function () {
    var self = this;
    if (!this.data.auditSheetVisible) return;
    if (this._auditSheetTimer) clearTimeout(this._auditSheetTimer);
    this.resetAuditSheetDragState();
    this.setData({
      auditSheetEntered: false,
      auditSheetPanelStyle: buildSheetPanelStyle(0, SHEET_CLOSE_MS, true),
      auditSheetBackdropStyle: buildSheetBackdropStyle(0, SHEET_CLOSE_MS)
    });
    this._auditSheetTimer = setTimeout(function () {
      self._auditSheetTimer = null;
      self.setData({ auditSheetVisible: false });
      if (!self.data.sheetVisible) self.releasePageScrollLock();
    }, SHEET_CLOSE_MS);
  },

  resetAuditSheetDragState: function () {
    this._auditSheetDragging = false;
    this._auditSheetStartX = 0;
    this._auditSheetStartY = 0;
    this._auditSheetDragOffset = 0;
  },

  onAuditSheetDragStart: function (e) {
    var touch = e.touches && e.touches[0];
    if (!touch) return;
    this._auditSheetDragging = true;
    this._auditSheetStartX = touch.clientX;
    this._auditSheetStartY = touch.clientY;
    this._auditSheetDragOffset = 0;
  },

  onAuditSheetDragMove: function (e) {
    if (!this._auditSheetDragging) return;
    var touch = e.touches && e.touches[0];
    if (!touch) return;
    var offset = Math.max(0, touch.clientY - this._auditSheetStartY);
    this._auditSheetDragOffset = offset;
    this.setData({
      auditSheetPanelStyle: buildSheetPanelStyle(offset, 0, false),
      auditSheetBackdropStyle: buildSheetBackdropStyle(getBackdropProgress(offset), 0)
    });
  },

  onAuditSheetDragEnd: function (e) {
    if (!this._auditSheetDragging) return;
    var touch = (e.changedTouches && e.changedTouches[0]) || {};
    var dx = Math.abs((touch.clientX || this._auditSheetStartX) - this._auditSheetStartX);
    var dy = Math.max(0, (touch.clientY || this._auditSheetStartY) - this._auditSheetStartY);
    this.resetAuditSheetDragState();
    if (dy >= SHEET_CLOSE_THRESHOLD && dy > dx) {
      this.closeAuditSheet();
      return;
    }
    this.setData({
      auditSheetPanelStyle: buildSheetPanelStyle(0, SHEET_REBOUND_MS, false),
      auditSheetBackdropStyle: buildSheetBackdropStyle(1, SHEET_REBOUND_MS)
    });
  },

  validateAuditDateRange: function (date) {
    var range = getAuditDateRange(this.data.header || {}, this.data.trafficList || [], this.data.tripList || []);
    if (!range.startDate || !range.endDate) {
      wx.showToast({ title: TEXTS.auditDateRangeMissing, icon: 'none' });
      return false;
    }
    if (compareDateKey(date, range.startDate) < 0 || compareDateKey(date, range.endDate) > 0) {
      wx.showToast({ title: TEXTS.auditDateOutside, icon: 'none' });
      return false;
    }
    return true;
  },

  onAuditDateChange: function (e) {
    if (this.isEditLocked(true)) return;
    var date = e.detail.value || '';
    if (!this.validateAuditDateRange(date)) return;
    var form = Object.assign({}, this.data.auditForm || {}, {
      date: date,
      days: '1',
      reason: '',
      dateType: '',
      dateTypeText: '',
      message: '',
      reasonRequired: false,
      reasonReadonly: false
    });
    this.setData({ auditForm: form });
    this.resolveAuditSwapDate(date);
  },

  onAuditDaysInput: function (e) {
    if (this.isEditLocked(true)) return;
    var form = Object.assign({}, this.data.auditForm || {});
    form.days = cleanDecimal(e.detail.value);
    this.setData({ auditForm: form });
  },

  onAuditReasonInput: function (e) {
    if (this.isEditLocked(true)) return;
    var form = Object.assign({}, this.data.auditForm || {});
    if (form.reasonReadonly) return;
    form.reason = e.detail.value;
    this.setData({ auditForm: form });
  },

  resolveAuditSwapDate: function (date) {
    var self = this;
    if (!date || !this.validateAuditDateRange(date)) return;
    var token = Date.now() + '_' + date;
    this._auditDateToken = token;
    this.setData({ 'auditForm.resolving': true, 'auditForm.message': TEXTS.auditDateResolving });
    requestApi('/api/Dispatch/GetReimburseSwapDateInfo', { date: date }).then(function (res) {
      if (self._auditDateToken !== token) return;
      var data = (res && res.data) || {};
      var reasonRequired = data.reasonRequired !== undefined ? !!data.reasonRequired : !!data.ReasonRequired;
      var defaultReason = data.defaultReason || data.DefaultReason || '';
      var message = data.message || data.Message || '';
      var form = Object.assign({}, self.data.auditForm || {});
      form.days = String(data.defaultDays || data.DefaultDays || form.days || '1');
      form.dateType = data.dateType || data.DateType || '';
      form.dateTypeText = data.dateTypeText || data.DateTypeText || form.dateType || '';
      form.reasonRequired = reasonRequired;
      form.reasonReadonly = !reasonRequired;
      form.message = message;
      form.resolving = false;
      form.reason = reasonRequired ? '' : defaultReason;
      self.setData({ auditForm: form });
    }).catch(function (err) {
      if (self._auditDateToken !== token) return;
      var form = Object.assign({}, self.data.auditForm || {});
      form.resolving = false;
      form.message = (err && err.message) || TEXTS.auditDateInfoFailed;
      self.setData({ auditForm: form });
      wx.showToast({ title: form.message, icon: 'none' });
    });
  },

  onAuditSwapAdd: function () {
    if (this.isEditLocked(true)) return;
    var form = this.data.auditForm || {};
    var date = form.date || '';
    if (!date) {
      wx.showToast({ title: TEXTS.auditDateRequired, icon: 'none' });
      return;
    }
    if (!this.validateAuditDateRange(date)) return;
    if (form.resolving) {
      wx.showToast({ title: TEXTS.auditDateResolving, icon: 'none' });
      return;
    }
    if (!form.dateType) {
      wx.showToast({ title: TEXTS.auditDateInfoFailed, icon: 'none' });
      this.resolveAuditSwapDate(date);
      return;
    }
    var days = round2(form.days);
    if (days <= 0) {
      wx.showToast({ title: TEXTS.auditDaysRequired, icon: 'none' });
      return;
    }
    var reason = String(form.reason || '').trim();
    if (form.reasonRequired && !reason) {
      wx.showToast({ title: TEXTS.auditReasonRequired, icon: 'none' });
      return;
    }
    var item = {
      date: date,
      days: days,
      daysText: String(days),
      reason: reason,
      dateTypeText: form.dateTypeText || form.dateType || ''
    };
    var list = (this.data.auditSwapList || []).slice();
    var index = list.findIndex(function (swap) { return swap.date === date; });
    if (index >= 0) list[index] = item;
    else list.push(item);
    list.sort(function (a, b) { return compareDateKey(a.date, b.date); });
    this.setData({ auditSwapList: list });
    wx.showToast({ title: TEXTS.auditAdded, icon: 'success' });
  },

  onAuditSwapRemove: function (e) {
    if (this.isEditLocked(true)) return;
    var index = Number(e.currentTarget.dataset.index);
    var list = (this.data.auditSwapList || []).slice();
    if (index < 0 || index >= list.length) return;
    list.splice(index, 1);
    this.setData({ auditSwapList: list });
  },

  onAuditSave: function () {
    var self = this;
    if (this.isEditLocked(true)) return;
    if (!this._refNo) return;
    var form = this.data.auditForm || {};
    if (form.resolving) {
      wx.showToast({ title: TEXTS.auditDateResolving, icon: 'none' });
      return;
    }
    var swapList = (this.data.auditSwapList || []).map(function (item) {
      return {
        date: item.date || '',
        days: round2(item.days),
        reason: item.reason || ''
      };
    });
    wx.showLoading({ title: '处理中', mask: true });
    requestApi('/api/Dispatch/VerifyReimburse', {
      refNo: this._refNo,
      swapList: swapList
    }).then(function () {
      wx.hideLoading();
      wx.showToast({ title: TEXTS.auditSaveSuccess, icon: 'success' });
      self.closeAuditSheet();
      self.loadDetail();
    }).catch(function (err) {
      wx.hideLoading();
      wx.showToast({ title: (err && err.message) || TEXTS.auditSaveFailed, icon: 'none' });
    });
  },

  */

  lockPageScroll: function () {
    var scrollTop = this._pageScrollTop || 0;
    this._lockedScrollTop = scrollTop;
    this.setData({
      pageLockStyle: 'overflow:hidden;height:100vh;',
      pageContentLockStyle: 'position:fixed;left:0;right:0;top:-' + scrollTop + 'px;width:100%;'
    });
  },

  releasePageScrollLock: function () {
    var scrollTop = this._lockedScrollTop || 0;
    this.setData({ pageLockStyle: '', pageContentLockStyle: '' });
    if (typeof wx.pageScrollTo === 'function') {
      wx.pageScrollTo({ scrollTop: scrollTop, duration: 0 });
    }
  },

  resetSheetDragState: function () {
    this._sheetDragging = false;
    this._sheetStartX = 0;
    this._sheetStartY = 0;
    this._sheetDragOffset = 0;
  },

  onSheetDragStart: function (e) {
    var touch = e.touches && e.touches[0];
    if (!touch) return;
    this._sheetDragging = true;
    this._sheetStartX = touch.clientX;
    this._sheetStartY = touch.clientY;
    this._sheetDragOffset = 0;
  },

  onSheetDragMove: function (e) {
    if (!this._sheetDragging) return;
    var touch = e.touches && e.touches[0];
    if (!touch) return;
    var offset = Math.max(0, touch.clientY - this._sheetStartY);
    this._sheetDragOffset = offset;
    this.setData({
      sheetPanelStyle: buildSheetPanelStyle(offset, 0, false),
      sheetBackdropStyle: buildSheetBackdropStyle(getBackdropProgress(offset), 0)
    });
  },

  onSheetDragEnd: function (e) {
    if (!this._sheetDragging) return;
    var touch = (e.changedTouches && e.changedTouches[0]) || {};
    var dx = Math.abs((touch.clientX || this._sheetStartX) - this._sheetStartX);
    var dy = Math.max(0, (touch.clientY || this._sheetStartY) - this._sheetStartY);
    this.resetSheetDragState();
    if (dy >= SHEET_CLOSE_THRESHOLD && dy > dx) {
      this.closeSheet();
      return;
    }
    this.setData({
      sheetPanelStyle: buildSheetPanelStyle(0, SHEET_REBOUND_MS, false),
      sheetBackdropStyle: buildSheetBackdropStyle(1, SHEET_REBOUND_MS)
    });
  },

  noop: function () {},

  onPrintTap: function () {
    if (this.data.isNew) return;
    wx.showModal({ title: '打印', content: '暂不支持打印', showCancel: false });
  },

  onVerifyTap: function () {
    if (this.data.isNew || !this.data.header.canVerify) return;
    if (this.isEditLocked(true)) return;
    this.executeAction('/api/Dispatch/VerifyReimburse', TEXTS.verify);
  },

  onAuditTap: function () {
    if (this.data.isNew || !this.data.header.canAudit) return;
    if (this.isEditLocked(true)) return;
    this.executeAction('/api/Dispatch/AuditReimburse', TEXTS.audit);
  },

  onReimburseTap: function () {
    this.executeAction('/api/Dispatch/ConfirmReimburse', TEXTS.reimburse);
  },

  executeAction: function (path, label) {
    var self = this;
    var context = auth.captureSessionContext();
    if (path !== '/api/Dispatch/ConfirmReimburse' && this.isEditLocked(true)) return;
    if (!this._refNo || this.data.isNew) return;
    wx.showModal({
      title: '确认' + label,
      content: '确认' + label + '该报销单？',
      success: function (res) {
        if (!res.confirm || self._disposed || !auth.isCurrentSession(context)) return;
        wx.showLoading({ title: '处理中', mask: true });
        requestApi(path, { refNo: self._refNo }).then(function () {
          wx.hideLoading();
          if (self._disposed) return;
          wx.showToast({ title: label + '成功', icon: 'success' });
          self.loadDetail();
        }).catch(function (err) {
          wx.hideLoading();
          if (self._disposed || (err && err.discarded)) return;
          wx.showToast({ title: (err && err.message) || TEXTS.actionFailed, icon: 'none' });
        });
      }
    });
  },

  validateBeforeSave: function () {
    var h = this.data.header || {};
    var traffic = writableTraffic(this.data.trafficList);
    var trips = this.data.tripList || [];
    var message = '';
    if (this.data.isNew && (!this._refNo || !hasText(h.baoxiaoCode) || !hasText(h.name) || !hasText(h.reason))) {
      message = '差旅报销数据不全，无法提交';
    } else if (traffic.length < 2) {
      message = TEXTS.validateMinTrips;
    } else if (!trips.length || !traffic[0].startDate || traffic[0].startDate.substring(0, 10) !== String(trips[0].startDate || '').substring(0, 10)) {
      message = TEXTS.validateTripStartBoundary;
    } else if (!traffic[traffic.length - 1].arriveDate || traffic[traffic.length - 1].arriveDate.substring(0, 10) !== String(trips[trips.length - 1].arriveDate || '').substring(0, 10)) {
      message = TEXTS.validateTripEndBoundary;
    } else if (Number(this.data.totals.total) === 0) {
      message = TEXTS.validateTotalZero;
    } else if (!this.data.isNew && saveSnapshot(h, traffic) === this._savedSnapshot) {
      message = '差旅信息未改变，无须保存';
    }
    if (message) wx.showModal({ title: '提示', content: message, showCancel: false });
    return !message;
  },

  onSaveTap: function () {
    var self = this;
    var context = auth.captureSessionContext();
    if (this.data.isSaving || this.isEditLocked(true)) return;
    if (!this._refNo || !this.validateBeforeSave()) return;
    var h = this.data.header || {};
    var payload = {
      id: h.id || '',
      customerId: h.customerId || '',
      area: h.area || '',
      name: h.name || '',
      baoxiaoCode: h.baoxiaoCode || '',
      reason: h.reason || '',
      leave: h.leave1 || '',
      goback: h.goback1 || '',
      days: nullableNumber(h.days),
      stayDays: nullableNumber(h.stayDays),
      trafficDays: nullableNumber(h.trafficDays),
      otherDays: nullableNumber(h.otherDays),
      overtimeDays: nullableNumber(h.overtimeDays),
      dayAllowance: nullableNumber(h.dayAllowance),
      stayAllowance: nullableNumber(h.stayAllowance),
      trafficAllowance: nullableNumber(h.trafficAllowance),
      otherAllowance: nullableNumber(h.otherAllowance),
      overtime: nullableNumber(h.overtime),
      receiptStay: nullableNumber(h.receiptStay),
      amountStay: nullableNumber(h.amountStay),
      receiptTaxi: nullableNumber(h.receiptTaxi),
      amountTaxi: nullableNumber(h.amountTaxi),
      receiptPost: nullableNumber(h.receiptPost),
      amountPost: nullableNumber(h.amountPost),
      receiptOffice: nullableNumber(h.receiptOffice),
      amountOffice: nullableNumber(h.amountOffice),
      receiptOther: nullableNumber(h.receiptOther),
      amountOther: nullableNumber(h.amountOther),
      // 预借不参与本页保存，原列由后端保留。
      total: round2(this.data.totals.total),
      totalInWords: this.data.totals.totalInWords || ''
    };
    var trafficList = writableTraffic(this.data.trafficList).map(function (item) {
      return {
        id: item.id || '',
        startDate: item.startDate || '',
        startAddress: item.startAddress || '',
        arriveDate: item.arriveDate || '',
        arriveAddress: item.arriveAddress || '',
        traffic: item.traffic || '',
        receipt: nullableNumber(item.receipt),
        amount: nullableNumber(item.amount)
      };
    });

    wx.showModal({
      title: '确认保存',
      content: this.data.isNew ? '确定要提交差旅报销单吗？' : '确定要保存差旅报销单吗？',
      success: function (result) {
        if (!result.confirm || self.data.isSaving || self._disposed || !auth.isCurrentSession(context)) return;
        self.setData({ isSaving: true });
        wx.showLoading({ title: '保存中', mask: true });
        requestApi('/api/Dispatch/SaveReimburse', {
          refNo: self._refNo,
          payload: payload,
          trafficList: trafficList
        }).then(function () {
          wx.hideLoading();
          self.setData({ isSaving: false });
          if (self._disposed) return;
          wx.showToast({ title: TEXTS.saveSuccess, icon: 'success' });
          self.loadDetail();
        }).catch(function (err) {
          wx.hideLoading();
          self.setData({ isSaving: false });
          if (self._disposed || (err && err.discarded)) return;
          wx.showToast({ title: (err && err.message) || TEXTS.saveFailed, icon: 'none' });
        });
      }
    });
  },

  // 系统返回/侧滑：顶层遮罩优先关闭
  getOpenOverlayClosers: function () {
    var list = [];
    var self = this;
    if (self.data.auditSheetVisible && typeof self.closeAuditSheet === 'function') {
      list.push(function () { self.closeAuditSheet(); });
    }
    if (self.data.sheetVisible && typeof self.closeSheet === 'function') {
      list.push(function () { self.closeSheet(); });
    }
    return list;
  },

}, { title: '差旅报销单', customNavigation: true }));
