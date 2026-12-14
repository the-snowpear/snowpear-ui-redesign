'use strict';

var auth = require('../../../utils/auth');
var avatar = require('../../../utils/avatar');
var createPagination = require('../../../utils/pagination').createPagination;

var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

var PAGE_TITLE = '联影价格';
var DEFAULT_RESULT_TITLE = '联影价格查询';
var SEARCH_RESULT_TITLE = '查询结果';
var DEFAULT_ALL_OPTION = 'All';
var REQUEST_TIMEOUT_MS = 15000;
var ENTER_DELAY_MS = 80;
var DRAWER_ANIMATION_MS = 320;
var INITIAL_SEARCH_DELAY_MS = 420;
var SKELETON_ROWS = [0, 1, 2];
var DEFAULT_PAGE_SIZE = 20;
// 旧页查询到超过 100 条时 alert 提醒收窄条件（UIPriceBrowse.html:623/751）
var MANY_RESULT_THRESHOLD = 100;
// 使用日志页面标识：对齐旧页 Uselog 的 window.location.pathname
var USED_LOG_PAGE = '/pages/CRM/UIPriceBrowse/UIPriceBrowse';

var TEXTS = {
  tab2022: '2022年',
  tab2024: '2024年',
  filterTitle2022: '2022年价格查询条件',
  filterTitle2024: '2024年价格查询条件',
  cardClass: '服务类型',
  cardCondition: '条件',
  cardPrice: '价格',
  cardMemo: '备注',
  emptyText: '暂无价格记录',
  emptyHint: '请设置筛选条件后查询',
  emptyNeedSearch: '请先设置条件查询',
  emptyNeedSearchHint: '关闭搜索后可点击右上角搜索图标重新筛选',
  emptyNeedBu: '请选择 BU 查询',
  keywordLabel: '关键字',
  keywordPlaceholder2022: '搜索型号、BU、类型、价格、备注等',
  keywordPlaceholder2024: '搜索型号、BU',
  filterBu: 'BU',
  filterModel: 'Model',
  filterCategory: '服务类别',
  filterClass: '服务类型',
  reset: '重置',
  submit: '查询',
  countPrefix: '共 ',
  countSuffix: ' 条',
  loadingMore: '加载中...',
  noMoreData: '没有更多了',
  filterApplied: '已应用搜索条件',
  requestFailed: '请求失败',
  missingApiBaseUrl: '未配置服务地址',
  missingSession: '登录状态已失效',
  invalidResponse: '服务返回格式不正确',
  htmlResponse: '服务端返回了错误页面',
  loadPageFailed: '加载价格数据失败',
  loadOptionsFailed: '加载筛选条件失败',
  loadListFailed: '加载价格列表失败',
  needBu: '请选择BU查询！',
  retryHint: '请检查网络后重试',
  retryAction: '重试刷新',
  // 旧页 alert 原文（UIPriceBrowse.html:647/1203）；分页后改为标题区常驻提示气泡（对齐 OnlineSupportBrowse）
  manyResultTip: '查询到记录数超100个，请选择合适条件查询！',
  detailTitle: '价格信息',
  detailBu: 'BU',
  detailModel: '设备型号',
  detailQty: '数量',
  detailScan: '扫描条件',
  detailPrice: '产品价格(人民币含税)(元)',
  close: '关闭'
};

// 两个年份各自维护计数：已查询的 Tab 显示真实总数，未查询的非当前 Tab 显示占位
function buildYearTabs(activeKey, tabViews) {
  var views = tabViews || {};
  return ['2022', '2024'].map(function (key) {
    var view = views[key];
    var count;
    if (view && view.hasQueried) {
      count = String(Math.max(0, Number(view.totalCount) || 0));
    } else {
      count = key === activeKey ? '0' : '—';
    }
    return { key: key, label: key === '2022' ? TEXTS.tab2022 : TEXTS.tab2024, count: count };
  });
}

function normalizeString(value) {
  return String(value == null ? '' : value).trim();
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

function findOptionIndex(options, value) {
  var normalized = normalizeString(value);
  var index = (options || []).findIndex(function (item) {
    return normalizeString(item) === normalized;
  });
  return index >= 0 ? index : 0;
}

function getSelectedOptionValue(options, index) {
  var list = Array.isArray(options) && options.length ? options : [DEFAULT_ALL_OPTION];
  return normalizeString(list[index]) || DEFAULT_ALL_OPTION;
}

function isAllToken(value) {
  var text = normalizeString(value);
  return !text || text.toLowerCase() === 'all' || text === '全部';
}

function buildSummaryText(totalCount) {
  return TEXTS.countPrefix + totalCount + TEXTS.countSuffix;
}

function buildFilterSnapshot(source) {
  var snapshot = source || {};
  return {
    keyword: normalizeString(snapshot.keyword || snapshot.Keyword),
    bu: normalizeString(snapshot.bu || snapshot.Bu) || DEFAULT_ALL_OPTION,
    model: normalizeString(snapshot.model || snapshot.Model) || DEFAULT_ALL_OPTION,
    category: normalizeString(snapshot.category || snapshot.Category) || DEFAULT_ALL_OPTION,
    serviceClass: normalizeString(snapshot.serviceClass || snapshot.ServiceClass || snapshot.class || snapshot.Class) || DEFAULT_ALL_OPTION
  };
}

function requestUIPriceApi(path, data) {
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

function decorate2022List(list) {
  return (Array.isArray(list) ? list : []).map(function (item, index) {
    var bu = normalizeString(item.bu || item.Bu || item.BU);
    var model = normalizeString(item.model || item.Model);
    var category = normalizeString(item.category || item.Category);
    var serviceClass = normalizeString(item.serviceClass || item.ServiceClass || item.class1 || item.Class1 || item.class || item.Class);
    var qty = normalizeString(item.qty || item.Qty);
    var scan = normalizeString(item.scanCondition || item.ScanCondition);
    var price = normalizeString(item.price || item.Price);
    var memo = normalizeString(item.memo || item.Memo);
    var id = normalizeString(item.id || item.Id || item.ID) || ('ui22-' + index);
    var conditionParts = [qty, scan].filter(Boolean);
    return {
      id: id,
      bu: bu,
      model: model,
      category: category,
      serviceClass: serviceClass,
      qty: qty,
      scanCondition: scan,
      price: price,
      memo: memo,
      _titleText: [bu, model].filter(Boolean).join(' · ') || model || bu || '—',
      _conditionText: conditionParts.join(' / ') || '—',
      _priceText: price ? price + ' 元' : '—'
    };
  });
}

function cell(text, width, rowKey, cellIndex) {
  var w = width || 110;
  return {
    text: normalizeString(text) || '',
    width: w,
    cellKey: String(rowKey || 'r') + '-' + String(cellIndex || 0),
    cellStyle: 'min-width:' + w + 'rpx;flex:1;'
  };
}

function headRow(labels, width, rowKey) {
  var key = rowKey || 'head';
  return {
    isHead: true,
    rowKey: key,
    cells: (labels || []).map(function (label, i) {
      return cell(label, width, key, i);
    })
  };
}

function dataRow(values, width, rowKey) {
  var key = rowKey || 'row';
  return {
    isHead: false,
    rowKey: key,
    cells: (values || []).map(function (value, i) {
      return cell(value, width, key, i);
    })
  };
}

function pickRowField(row, key) {
  if (!row) return '';
  var map = {
    year: row.year || row.Year,
    q0: row.q0 || row.Q0,
    q1: row.q1 || row.Q1,
    q2: row.q2 || row.Q2,
    q3: row.q3 || row.Q3,
    q4: row.q4 || row.Q4,
    q5: row.q5 || row.Q5,
    yb: row.yb || row.Yb || row.YB,
    sb1: row.sb1 || row.Sb1 || row.SB1,
    sb2: row.sb2 || row.Sb2 || row.SB2,
    sb3: row.sb3 || row.Sb3 || row.SB3,
    sb4: row.sb4 || row.Sb4 || row.SB4,
    ab: row.ab || row.Ab || row.AB,
    fb1: row.fb1 || row.Fb1 || row.FB1,
    fb2: row.fb2 || row.Fb2 || row.FB2,
    fb3: row.fb3 || row.Fb3 || row.FB3,
    pbd: row.pbd || row.Pbd || row.PBD,
    pbs: row.pbs || row.Pbs || row.PBS,
    uSpace: row.uSpace || row.USpace || row.uspace,
    pb: row.pb || row.Pb || row.PB
  };
  return normalizeString(map[key]);
}

function makeSection(key, label, minWidth, rows) {
  return {
    key: key,
    label: label || '',
    minWidth: minWidth || 640,
    tableStyle: 'min-width:' + (minWidth || 640) + 'rpx;',
    rows: rows || []
  };
}

function buildCTSections(rows) {
  var first = rows[0] || {};
  var top = makeSection('ct-top', '', 880, [
    // 表头对齐旧页（UIPriceBrowse.html:804-817）：随心保-探测器模块 等保留完整业务文案
    headRow(['用心保', '随心保-基础', '随心保-探测器模块', '随心保-高压', '安心保', '焕新-4次', '焕新-2次', '焕新-1次'], 110, 'ct-h1'),
    dataRow([
      pickRowField(first, 'yb'),
      pickRowField(first, 'sb1'),
      pickRowField(first, 'sb2'),
      pickRowField(first, 'sb3'),
      pickRowField(first, 'ab'),
      pickRowField(first, 'fb1'),
      pickRowField(first, 'fb2'),
      pickRowField(first, 'fb3')
    ], 110, 'ct-d1')
  ]);
  var fullRows = [
    headRow(['年限', '10万/年', '15万/年', '20万/年', '25万/年', '30万/年', '不限扫'], 100, 'ct-h2')
  ];
  rows.forEach(function (row, i) {
    fullRows.push(dataRow([
      pickRowField(row, 'year'),
      pickRowField(row, 'q1'),
      pickRowField(row, 'q2'),
      pickRowField(row, 'q3'),
      pickRowField(row, 'q4'),
      pickRowField(row, 'q5'),
      pickRowField(row, 'q0')
    ], 100, 'ct-r' + i));
  });
  return [top, makeSection('ct-full', '全心保', 700, fullRows)];
}

function buildMRSections(rows) {
  var first = rows[0] || {};
  var top = makeSection('mr-top', '', 520, [
    headRow(['安心保', '焕新-4次', '焕新-2次', '焕新-1次'], 130, 'mr-h1'),
    dataRow([
      pickRowField(first, 'ab'),
      pickRowField(first, 'fb1'),
      pickRowField(first, 'fb2'),
      pickRowField(first, 'fb3')
    ], 130, 'mr-d1')
  ]);
  var fullRows = [
    headRow(['年限', '全心保', '用心保', '随心-基础', '磁体及液氦', '冷头及更换', '压缩机吸附器'], 110, 'mr-h2')
  ];
  rows.forEach(function (row, i) {
    fullRows.push(dataRow([
      pickRowField(row, 'year'),
      pickRowField(row, 'q0'),
      pickRowField(row, 'yb'),
      pickRowField(row, 'sb1'),
      pickRowField(row, 'sb2'),
      pickRowField(row, 'sb3'),
      pickRowField(row, 'sb4')
    ], 110, 'mr-r' + i));
  });
  return [top, makeSection('mr-full', '', 770, fullRows)];
}

function buildDRUASections(rows) {
  var tableRows = [
    headRow(['年限', '全心保', '用心保', '安心保', '焕新保养', '平板保(单板)', 'uSpace'], 110, 'drua-h')
  ];
  rows.forEach(function (row, i) {
    var year = pickRowField(row, 'year');
    tableRows.push(dataRow([
      year ? year + '年' : '',
      pickRowField(row, 'q0'),
      pickRowField(row, 'yb'),
      pickRowField(row, 'ab'),
      pickRowField(row, 'fb3'),
      pickRowField(row, 'pbd'),
      pickRowField(row, 'uSpace')
    ], 110, 'drua-r' + i));
  });
  return [makeSection('dr-ua', '', 770, tableRows)];
}

function buildDR2Sections(rows) {
  var tableRows = [
    // 表头对齐旧页（UIPriceBrowse.html:1010-1023）：舒心保含「按次人工(2次起)」「单次人工+保养」条件
    headRow(['年限', '全心保', '用心保', '安心保', '焕新保养', '舒心-按次人工(2次起)', '舒心-单次人工+保养', '平板-单板'], 120, 'dr2-h')
  ];
  rows.forEach(function (row, i) {
    var year = pickRowField(row, 'year');
    var sb1 = pickRowField(row, 'sb1');
    tableRows.push(dataRow([
      year ? year + '年' : '',
      pickRowField(row, 'q0'),
      pickRowField(row, 'yb'),
      pickRowField(row, 'ab'),
      pickRowField(row, 'fb3'),
      sb1 ? sb1 + '/次' : '',
      pickRowField(row, 'sb2'),
      pickRowField(row, 'pbd')
    ], 120, 'dr2-r' + i));
  });
  return [makeSection('dr-2', '', 960, tableRows)];
}

function buildDR3Sections(rows) {
  var tableRows = [
    // 表头对齐旧页（UIPriceBrowse.html:1058-1074）：舒心保含「按次人工(2次起)」「单次人工+保养」条件
    headRow(['年限', '全心保', '用心-含电池', '用心-不含电池', '安心保', '焕新保养', '舒心-按次人工(2次起)', '舒心-单次人工+保养', '平板-单板', '平板-双板'], 120, 'dr3-h')
  ];
  rows.forEach(function (row, i) {
    var year = pickRowField(row, 'year');
    var yb = pickRowField(row, 'yb');
    var ybNum = Number(yb);
    var noBattery = !isNaN(ybNum) && yb !== '' ? String(ybNum - 1.5) : '';
    var sb1 = pickRowField(row, 'sb1');
    tableRows.push(dataRow([
      year ? year + '年' : '',
      pickRowField(row, 'q0'),
      yb,
      noBattery,
      pickRowField(row, 'ab'),
      pickRowField(row, 'fb3'),
      sb1 ? sb1 + '/次' : '',
      pickRowField(row, 'sb2'),
      pickRowField(row, 'pbd'),
      pickRowField(row, 'pbs')
    ], 120, 'dr3-r' + i));
  });
  return [makeSection('dr-3', '', 1200, tableRows)];
}

function buildDRDefaultSections(rows) {
  var tableRows = [
    // 表头对齐旧页（UIPriceBrowse.html:1138-1150）：舒心保含「按次人工(2次起)」「单次人工+保养」条件
    headRow(['年限', '全心保', '用心保', '安心保', '焕新保养', '舒心-按次人工(2次起)', '舒心-单次人工+保养', '平板-单板', '平板-双板'], 120, 'drd-h')
  ];
  rows.forEach(function (row, i) {
    var pb = pickRowField(row, 'pb');
    var year = pickRowField(row, 'year');
    var strp = '';
    if (pb === 'd') strp = '单板';
    if (pb === 's') strp = '双板';
    strp += year;
    var sb1 = pickRowField(row, 'sb1');
    var strs = sb1 ? sb1 + '/次' : '';
    tableRows.push(dataRow([
      strp ? strp + '年' : (year ? year + '年' : ''),
      pickRowField(row, 'q0'),
      pickRowField(row, 'yb'),
      pickRowField(row, 'ab'),
      pickRowField(row, 'fb3'),
      strs,
      pickRowField(row, 'sb2'),
      pickRowField(row, 'pbd'),
      pickRowField(row, 'pbs')
    ], 120, 'drd-r' + i));
  });
  return [makeSection('dr-default', '', 1080, tableRows)];
}

function groupRowsByModel(list) {
  var groups = [];
  var map = Object.create(null);
  (Array.isArray(list) ? list : []).forEach(function (item) {
    var model = normalizeString(item.model || item.Model);
    var bu = normalizeString(item.bu || item.Bu || item.BU);
    var key = bu + '||' + model;
    if (!map[key]) {
      map[key] = { bu: bu, model: model, rows: [] };
      groups.push(map[key]);
    }
    map[key].rows.push(item);
  });
  return groups;
}

function build2024Cards(list) {
  return groupRowsByModel(list).map(function (group, index) {
    var bu = normalizeString(group.bu).toUpperCase();
    var model = normalizeString(group.model);
    var rows = group.rows || [];
    var sections = [];
    if (bu === 'CT') {
      sections = buildCTSections(rows);
    } else if (bu === 'MR') {
      sections = buildMRSections(rows);
    } else if (bu === 'DR') {
      if (model.indexOf('uA') >= 0) {
        sections = buildDRUASections(rows);
      } else if (model.indexOf('uDR 2') >= 0 || model.indexOf('uM') >= 0) {
        sections = buildDR2Sections(rows);
      } else if (model.indexOf('uDR 3') >= 0) {
        sections = buildDR3Sections(rows);
      } else {
        sections = buildDRDefaultSections(rows);
      }
    } else {
      // 未知 BU：用通用表头兜底
      sections = buildDRDefaultSections(rows);
    }
    return {
      id: 'ui24-' + index + '-' + model,
      bu: group.bu,
      model: model,
      sections: sections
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
    filterTitle: TEXTS.filterTitle2022,
    keywordPlaceholder: TEXTS.keywordPlaceholder2022,
    emptyTitle: TEXTS.emptyNeedSearch,
    emptyHint: TEXTS.emptyNeedSearchHint,
    yearTab: '2022',
    isYear2022: true,
    isYear2024: false,
    activeTabIndex: 0,
    yearTabs: buildYearTabs('2022'),
    showManyResultTip: false,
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
    hasListError: false,
    listLoadState: 'hidden',
    filterVisible: false,
    filterEntered: false,
    filterKeyword: '',
    filterBU: 0,
    filterModel: 0,
    filterCategory: 0,
    filterClass: 0,
    buOptions: [DEFAULT_ALL_OPTION],
    modelOptions: [DEFAULT_ALL_OPTION],
    categoryOptions: [DEFAULT_ALL_OPTION, '保修合同', '现场服务'],
    classOptions: [DEFAULT_ALL_OPTION],
    detailVisible: false,
    detailEntered: false,
    detailItem: {}
  },

  onLoad: function () {
    this._yearTab = '2022';
    this._activeBrowseFilters = {};
    this._activeBrowseTitle = DEFAULT_RESULT_TITLE;
    this._hasQueried = false;
    // 两个年份 Tab 各持独立分页实例与视图缓存，切回时恢复结果（对齐旧页双 tab 内容常驻）
    this._paginations = {};
    this._tabViews = {};
    this._pageScrollTop = 0;
    this._pageLockScrollTop = 0;
    this._awaitingInitialSearch = true;
    this._pendingSubmitToast = '';
    this.syncNavLayout();
    // 对齐旧页 document.ready → Uselog()（UIPriceBrowse.html:395）；失败静默，不打断主流程
    this.saveUsedLog();
    this.setData({
      isLoading: true,
      hasLoaded: false,
      emptyTitle: TEXTS.emptyNeedSearch,
      emptyHint: TEXTS.emptyNeedSearchHint,
      yearTabs: buildYearTabs('2022'),
      showManyResultTip: false
    });
    this.loadSearchOptions({}, { silent: true }).catch(function () {});
  },

  onReady: function () {
    var self = this;
    if (self._initialSearchTimer) clearTimeout(self._initialSearchTimer);
    self._initialSearchTimer = setTimeout(function () {
      self._initialSearchTimer = null;
      if (self._awaitingInitialSearch) {
        self.openFilter();
      }
    }, INITIAL_SEARCH_DELAY_MS);
  },

  onShow: function () {
    this.syncNavLayout();
  },

  onUnload: function () {
    var self = this;
    if (self._paginations) {
      Object.keys(self._paginations).forEach(function (key) {
        self._paginations[key].dispose();
      });
      self._paginations = {};
    }
    [this._enterTimer, this._filterEnterTimer, this._filterCloseTimer, this._detailEnterTimer, this._detailCloseTimer, this._initialSearchTimer].forEach(function (timer) {
      if (timer) clearTimeout(timer);
    });
    this._pendingSubmitToast = '';
  },

  onReachBottom: function () {
    if (this.data.filterVisible || this.data.detailVisible) return;
    // 页码、互斥与「没有更多」判断都交给公共分页工具
    this.getBrowsePagination(this._yearTab).loadMore();
  },

  onPageScroll: function (e) {
    if (!this.data.filterVisible && !this.data.detailVisible) {
      this._pageScrollTop = e && typeof e.scrollTop === 'number' ? e.scrollTop : 0;
    }
  },

  syncNavLayout: function () {
    this.setData(getNavLayout());
  },

  lockPageScroll: function () {
    var top = Math.max(0, Number(this._pageScrollTop) || 0);
    this._pageLockScrollTop = top;
    var style = 'overflow:hidden;position:fixed;left:0;right:0;width:100%;top:-' + top + 'px;';
    this.setData({ pageLockStyle: style, pageContentLockStyle: style });
  },

  releasePageScrollLock: function () {
    var restoreTop = this._pageLockScrollTop || 0;
    this.setData({ pageLockStyle: '', pageContentLockStyle: '' }, function () {
      wx.nextTick(function () {
        wx.pageScrollTo({ scrollTop: restoreTop, duration: 0 });
      });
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

  /**
   * 对齐旧 UntitledTQ.Uselog → SaveUsedlog → UsedlogTable（UIPriceBrowse.html:395）。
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

    return requestUIPriceApi('/api/Document/SaveUsedlog', {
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

  onYearTabTap: function (e) {
    var tab = normalizeString(e.currentTarget.dataset.key || e.currentTarget.dataset.tab) || '2022';
    if (tab === this.data.yearTab) return;
    this._yearTab = tab;
    // 目标年份查过则恢复其视图缓存（对齐旧页双 tab 结果常驻），否则回到待搜索空态
    var view = this._tabViews && this._tabViews[tab];
    var restored = !!(view && view.hasQueried);
    this._activeBrowseFilters = restored ? Object.assign({}, view.filters) : {};
    this._activeBrowseTitle = restored ? view.title : DEFAULT_RESULT_TITLE;
    this._hasQueried = restored;
    this._pendingSubmitToast = '';

    var nextData = {
      yearTab: tab,
      isYear2022: tab === '2022',
      isYear2024: tab === '2024',
      activeTabIndex: tab === '2024' ? 1 : 0,
      yearTabs: buildYearTabs(tab, this._tabViews),
      filterTitle: tab === '2024' ? TEXTS.filterTitle2024 : TEXTS.filterTitle2022,
      keywordPlaceholder: tab === '2024' ? TEXTS.keywordPlaceholder2024 : TEXTS.keywordPlaceholder2022,
      isLoading: false,
      isLoadingMore: false,
      isEntered: true
    };

    if (restored) {
      Object.assign(nextData, {
        listData: view.listData,
        totalCount: view.totalCount,
        pageNo: view.pageNo,
        hasMore: view.hasMore,
        summaryText: buildSummaryText(view.totalCount),
        resultTitle: view.title,
        showManyResultTip: view.showManyResultTip,
        hasLoaded: view.hasLoaded,
        hasListError: view.hasListError,
        listLoadState: view.listLoadState,
        emptyTitle: TEXTS.emptyText,
        emptyHint: TEXTS.emptyHint
      });
    } else {
      Object.assign(nextData, {
        showManyResultTip: false,
        listData: [],
        totalCount: 0,
        pageNo: 1,
        hasMore: false,
        hasListError: false,
        listLoadState: 'hidden',
        summaryText: buildSummaryText(0),
        resultTitle: DEFAULT_RESULT_TITLE,
        filterKeyword: '',
        filterBU: 0,
        filterModel: 0,
        filterCategory: 0,
        filterClass: 0,
        hasLoaded: true,
        emptyTitle: TEXTS.emptyNeedSearch,
        emptyHint: TEXTS.emptyNeedSearchHint
      });
    }
    this.setData(nextData);
    this.loadSearchOptions(restored ? view.filters : {}, { silent: true }).catch(function () {});
  },

  loadSearchOptions: function (selection, options) {
    var self = this;
    var opts = options || {};
    var yearTab = self._yearTab || self.data.yearTab || '2022';
    var values = Object.assign(buildFilterSnapshot(self._activeBrowseFilters), selection || {});
    return requestUIPriceApi('/api/CRM/GetUIPriceSearchOptions', {
      yearTab: yearTab,
      bu: isAllToken(values.bu) ? '' : values.bu,
      model: isAllToken(values.model) ? '' : values.model,
      category: isAllToken(values.category) ? '' : values.category
    }).then(function (result) {
      var data = result.data || {};
      var buOptions = normalizeOptions(data.buOptions || data.BuOptions);
      var modelOptions = normalizeOptions(data.modelOptions || data.ModelOptions);
      var categoryOptions = normalizeOptions(data.categoryOptions || data.CategoryOptions || ['保修合同', '现场服务']);
      var classOptions = normalizeOptions(data.classOptions || data.ClassOptions);
      self.setData({
        buOptions: buOptions,
        modelOptions: modelOptions,
        categoryOptions: categoryOptions,
        classOptions: classOptions,
        filterBU: findOptionIndex(buOptions, values.bu),
        filterModel: findOptionIndex(modelOptions, values.model),
        filterCategory: findOptionIndex(categoryOptions, values.category),
        filterClass: findOptionIndex(classOptions, values.serviceClass),
        filterKeyword: values.keyword || ''
      });
    }).catch(function (error) {
      if (!opts.silent) self.handleRequestError(error, TEXTS.loadOptionsFailed);
      throw error;
    });
  },

  collectFilters: function () {
    return {
      keyword: normalizeString(this.data.filterKeyword),
      bu: getSelectedOptionValue(this.data.buOptions, this.data.filterBU),
      model: getSelectedOptionValue(this.data.modelOptions, this.data.filterModel),
      category: getSelectedOptionValue(this.data.categoryOptions, this.data.filterCategory),
      serviceClass: getSelectedOptionValue(this.data.classOptions, this.data.filterClass)
    };
  },

  // ─── 列表分页：接入 utils/pagination.js（见 docs/pagination-component-guidelines.md）──────
  // 两个年份 Tab 各持独立实例，互不影响页码与已加载列表
  getBrowsePagination: function (tab) {
    var self = this;
    var key = normalizeString(tab) || '2022';
    if (!self._paginations) self._paginations = {};
    if (!self._paginations[key]) {
      self._paginations[key] = createPagination({
        pageSize: DEFAULT_PAGE_SIZE,
        fetchPage: function (request) { return self.fetchBrowsePage(key, request); },
        onChange: function (state, event) { self.applyBrowsePagination(key, state, event); }
      });
    }
    return self._paginations[key];
  },

  /**
   * 提交一次新查询。追加只走 loadMore()，不再读取仍在编辑的抽屉条件。
   */
  fetchBrowseList: function (filters, title) {
    var tab = this._yearTab || this.data.yearTab || '2022';
    var requestFilters = Object.assign({}, filters || {});
    // 旧 SearchSumbit24：2024 必须选 BU（UIPriceBrowse.html:727-739）
    if (tab === '2024' && isAllToken(requestFilters.bu)) {
      return Promise.reject(new Error(TEXTS.needBu));
    }
    return this.getBrowsePagination(tab).reload({
      filters: requestFilters,
      title: title || SEARCH_RESULT_TITLE
    });
  },

  retryBrowseList: function () {
    return this.getBrowsePagination(this._yearTab).retry();
  },

  fetchBrowsePage: function (tab, request) {
    var query = request.query || {};
    var filters = query.filters || {};
    var keyword = normalizeString(filters.keyword);

    return requestUIPriceApi('/api/CRM/GetUIPriceBrowseList', {
      yearTab: tab,
      mode: 'search',
      keyword: keyword,
      filters: {
        bu: filters.bu,
        model: filters.model,
        category: filters.category,
        serviceClass: filters.serviceClass
      },
      pageNo: request.pageNo,
      pageSize: request.pageSize
    }).then(function (result) {
      var data = result.data || {};
      var rawPage = data.list || data.List || [];
      var responsePageNo = Number(data.pageNo || data.PageNo) || request.pageNo;
      var responsePageSize = Number(data.pageSize || data.PageSize) || request.pageSize;
      var totalCount = Number(data.totalCount || data.TotalCount);
      var safeTotalCount = Math.max(
        totalCount >= 0 ? totalCount : 0,
        request.loadedCount + rawPage.length
      );
      var hasMore = typeof data.hasMore === 'boolean'
        ? data.hasMore
        : (typeof data.HasMore === 'boolean' ? data.HasMore : responsePageNo * responsePageSize < safeTotalCount);

      // 原始行交给分页工具拼接；卡片/矩阵在 applyBrowsePagination 按全量已加载行统一加工
      return {
        list: rawPage,
        pageNo: responsePageNo,
        pageSize: responsePageSize,
        totalCount: safeTotalCount,
        hasMore: hasMore
      };
    });
  },

  applyBrowsePagination: function (tab, state, event) {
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
      if (tab === this._yearTab) {
        this.setData(event.append ? loadingData : Object.assign({}, loadingData, { showManyResultTip: false }));
      }
      return;
    }

    if (event.type === 'discarded') {
      if (tab === this._yearTab) {
        this._pendingSubmitToast = '';
        this.setData(loadingData);
      }
      return;
    }

    // 提交查询的成功提示只在本次请求确实成功后发出，追加分页不重复提示
    var submitToast = !event.append && tab === this._yearTab ? normalizeString(this._pendingSubmitToast) : '';
    if (!event.append && tab === this._yearTab) {
      this._pendingSubmitToast = '';
    }

    var query = event.query || {};
    var title = normalizeString(query.title) || SEARCH_RESULT_TITLE;
    // 2024 矩阵按已加载全部行重算，避免分页截断同 Model 的 Year 行
    var decorated = tab === '2024' ? build2024Cards(state.list) : decorate2022List(state.list);

    // 无论是否当前 Tab 都先更新视图缓存，切回时可整体恢复
    this._tabViews[tab] = {
      hasQueried: true,
      filters: Object.assign({}, query.filters || {}),
      title: title,
      listData: decorated,
      totalCount: state.totalCount,
      pageNo: state.pageNo,
      hasMore: state.hasMore,
      hasLoaded: state.hasLoaded,
      hasListError: state.errorPhase === 'reload',
      listLoadState: listLoadState,
      // 旧页超过 100 条 alert 提醒收窄条件；分页展示后改为常驻提示气泡（对齐 OnlineSupportBrowse）
      showManyResultTip: state.errorPhase !== 'reload' && state.totalCount > MANY_RESULT_THRESHOLD
    };

    if (tab !== this._yearTab) {
      // 非当前 Tab 的请求回来：只刷新徽标计数，不打扰当前列表
      this.setData({ yearTabs: buildYearTabs(this._yearTab, this._tabViews) });
      return;
    }

    this._activeBrowseFilters = Object.assign({}, query.filters || {});
    this._activeBrowseTitle = title;
    this._hasQueried = true;
    this._awaitingInitialSearch = false;

    this.setData(Object.assign({}, loadingData, {
      listData: decorated,
      totalCount: state.totalCount,
      pageNo: state.pageNo,
      pageSize: state.pageSize,
      hasMore: state.hasMore,
      hasLoaded: state.hasLoaded,
      resultTitle: title,
      summaryText: buildSummaryText(state.totalCount),
      yearTabs: buildYearTabs(tab, this._tabViews),
      emptyTitle: TEXTS.emptyText,
      emptyHint: TEXTS.emptyHint,
      showManyResultTip: this._tabViews[tab].showManyResultTip
    }));

    if (!event.append) {
      this.triggerContentEnter();
    }

    if (event.type === 'error') {
      this.handleRequestError(state.error, TEXTS.loadListFailed);
      return;
    }

    if (submitToast) {
      wx.showToast({ title: submitToast, icon: 'none' });
    }
  },

  goBack: function () {
    if (this.data.detailVisible) return this.closeDetail();
    if (this.data.filterVisible) return this.closeFilter();
    wx.navigateBack();
  },

  toggleSearchPanel: function () {
    if (this.data.filterVisible) return this.closeFilter();
    this.openFilter();
  },

  openFilter: function () {
    var self = this;
    if (self._filterCloseTimer) clearTimeout(self._filterCloseTimer);
    self.lockPageScroll();
    self.applyFilterSnapshot(self._activeBrowseFilters || {}, { silent: true }).catch(function () {});
    self.setData({
      filterVisible: true,
      filterEntered: false,
      filterTitle: (self._yearTab || self.data.yearTab) === '2024' ? TEXTS.filterTitle2024 : TEXTS.filterTitle2022
    });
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
      if (!self.data.detailVisible) self.releasePageScrollLock();
      // 首次关闭且未查询：保持空态提示
      if (!self._hasQueried) {
        self.setData({
          isLoading: false,
          hasLoaded: true,
          emptyTitle: TEXTS.emptyNeedSearch,
          emptyHint: TEXTS.emptyNeedSearchHint
        });
        self.triggerContentEnter();
      }
    }, DRAWER_ANIMATION_MS);
  },

  applyFilterSnapshot: function (snapshot, options) {
    var next = buildFilterSnapshot(snapshot);
    this.setData({ filterKeyword: next.keyword });
    return this.loadSearchOptions(next, options);
  },

  resetFilter: function () {
    this._activeBrowseFilters = {};
    this.setData({
      filterKeyword: '',
      filterBU: 0,
      filterModel: 0,
      filterCategory: 0,
      filterClass: 0
    });
    this.loadSearchOptions({}, { silent: true }).catch(function () {});
  },

  submitFilter: function () {
    var filters = this.collectFilters();
    if ((this._yearTab || this.data.yearTab) === '2024' && isAllToken(filters.bu)) {
      wx.showToast({ title: TEXTS.needBu, icon: 'none' });
      return;
    }
    // 旧页点查询后收起搜索弹窗再出列表；成功提示由分页回调发出，失败时不误报成功
    this._hasQueried = true;
    this.closeFilter();
    this._pendingSubmitToast = TEXTS.filterApplied;
    this.fetchBrowseList(filters, SEARCH_RESULT_TITLE);
  },

  onFilterBUChange: function (e) {
    var index = Number(e.detail.value) || 0;
    var snapshot = this.collectFilters();
    snapshot.bu = getSelectedOptionValue(this.data.buOptions, index);
    snapshot.model = DEFAULT_ALL_OPTION;
    snapshot.serviceClass = DEFAULT_ALL_OPTION;
    this.setData({ filterBU: index, filterModel: 0, filterClass: 0 });
    this.loadSearchOptions(snapshot, { silent: true }).catch(function () {});
  },

  onFilterModelChange: function (e) {
    var index = Number(e.detail.value) || 0;
    var snapshot = this.collectFilters();
    snapshot.model = getSelectedOptionValue(this.data.modelOptions, index);
    snapshot.serviceClass = DEFAULT_ALL_OPTION;
    this.setData({ filterModel: index, filterClass: 0 });
    if ((this._yearTab || this.data.yearTab) === '2022') {
      this.loadSearchOptions(snapshot, { silent: true }).catch(function () {});
    }
  },

  onFilterCategoryChange: function (e) {
    var index = Number(e.detail.value) || 0;
    var snapshot = this.collectFilters();
    snapshot.category = getSelectedOptionValue(this.data.categoryOptions, index);
    snapshot.serviceClass = DEFAULT_ALL_OPTION;
    this.setData({ filterCategory: index, filterClass: 0 });
    this.loadSearchOptions(snapshot, { silent: true }).catch(function () {});
  },

  onFilterClassChange: function (e) {
    this.setData({ filterClass: Number(e.detail.value) || 0 });
  },

  onKeywordConfirm: function () {
    this.submitFilter();
  },

  onFilterFieldInput: function (e) {
    var field = normalizeString(e.currentTarget.dataset.field);
    if (!field) return;
    var next = {};
    next[field] = e.detail.value;
    this.setData(next);
  },

  onCardTap: function (e) {
    if ((this._yearTab || this.data.yearTab) !== '2022') return;
    var index = Number(e.currentTarget.dataset.index);
    var item = this.data.listData[index];
    if (!item) return;
    this.openDetail(item);
  },

  openDetail: function (item) {
    var self = this;
    if (self._detailCloseTimer) clearTimeout(self._detailCloseTimer);
    self.lockPageScroll();
    self.setData({
      detailVisible: true,
      detailEntered: false,
      detailItem: item || {}
    });
    self._detailEnterTimer = setTimeout(function () {
      self._detailEnterTimer = null;
      self.setData({ detailEntered: true });
    }, 24);
  },

  closeDetail: function () {
    var self = this;
    if (self._detailEnterTimer) clearTimeout(self._detailEnterTimer);
    self.setData({ detailEntered: false });
    self._detailCloseTimer = setTimeout(function () {
      self._detailCloseTimer = null;
      self.setData({ detailVisible: false, detailItem: {} });
      if (!self.data.filterVisible) self.releasePageScrollLock();
    }, DRAWER_ANIMATION_MS);
  },

  noop: function () {},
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

}, {"title":"联影价格","customNavigation":true}));
