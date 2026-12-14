const identity = require('../../../utils/identity');
const auth = require('../../../utils/auth');
const { createPagination } = require('../../../utils/pagination');
var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

const {
  DEFAULT_EMPTY_TEXT,
  formatFieldValue,
  getNavLayout,
  normalizeString,
  requestQuickApplyApi
} = require('../../Apply/quickapply/common');
const {
  buildVisibleMotionItems,
  buildMotionTransition,
  runListMotionUpdate,
  HISTORY_FILTER_ANIMATION_MS
} = require('../../../utils/list-motion');

const HOME_PAGE = '/pages/Home/Home';
const ENTER_DELAY_MS = 80;
const TAB_TRANSITION_MS = 160;
const DRAWER_ANIMATION_MS = 320;
const DRAWER_REBOUND_MS = 220;
const DRAWER_CLOSE_THRESHOLD = 72;
const DRAWER_VERTICAL_RATIO = 1.2;
const DRAWER_PROGRESS_DISTANCE = DRAWER_CLOSE_THRESHOLD * 3;
const DRAWER_HIDDEN_TRANSLATE = '100%';
const DRAWER_OPEN_TRANSLATE = '0px';
const DRAWER_PANEL_TRANSITION = `transform ${DRAWER_ANIMATION_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
const DRAWER_REBOUND_TRANSITION = `transform ${DRAWER_REBOUND_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
const DRAWER_BACKDROP_TRANSITION = `background ${DRAWER_ANIMATION_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter ${DRAWER_ANIMATION_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
const DRAWER_BACKDROP_REBOUND_TRANSITION = `background ${DRAWER_REBOUND_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter ${DRAWER_REBOUND_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
const POPUP_ENTER_DELAY_MS = 24;
const POPUP_CONTENT_ENTER_DELAY_MS = 220;
const POPUP_BACKDROP_MAX_ALPHA = 0.42;
const POPUP_BACKDROP_MAX_BLUR_RPX = 20;
const SEARCH_TRANSITION_MS = 220;
const CHARGE_PAGE_SIZE = 20;

const REQUEST_ENDPOINTS = {
  list: '/api/ReviewConfirmation/GetPartsAuditList',
  detail: '/api/ReviewConfirmation/GetPartsAuditDetail',
  history: '/api/ReviewConfirmation/GetPartsAuditHistory',
  chargeHistory: '/api/ReviewConfirmation/GetPartsAuditChargeHistory',
  save: '/api/ReviewConfirmation/SavePartsAudit'
};

const FILTER_ALL = 'all';
const FILTER_MINE = 'mine';
const DETAIL_TABS = [
  { key: 'audit', label: '部品审批' },
  { key: 'history', label: '部品履历' },
  { key: 'charge', label: '费用履历' }
];
const HISTORY_FILTERS = [
  { key: 'sell', label: '售出', tone: 'done' },
  { key: 'return', label: '返回', tone: 'progress' },
  { key: 'doa', label: 'DOA', tone: 'warning' }
];
const AUDIT_RESULT_OPTIONS = [
  { label: '请选择', value: '' },
  { label: '同意', value: '同意' },
  { label: '不同意', value: '不同意' }
];

const TEXTS = {
  pageTitle: '部品审核',
  sectionTitle: '待审核部品',
  countPrefix: '共 ',
  countSuffix: ' 条待审核',
  filterAll: '所有',
  filterMine: '本人',
  searchPlaceholder: '搜索医院、设备、申请人或 RefNo',
  searchActionLabel: '搜索',
  clearActionLabel: '清空',
  refNoLabel: '派工',
  modelLabel: '设备',
  applierLabel: '申请人',
  applyDateLabel: '申请日期',
  auditorLabel: '审核人',
  emptyTitle: '暂无待审核部品',
  emptySubtitle: '请稍后下拉重新加载',
  loadFailed: '加载待审核部品列表失败',
  detailFailed: '加载部品审核详情失败',
  historyFailed: '加载部品履历失败',
  chargeHistoryFailed: '加载费用履历失败',
  saveFailed: '保存部品审核失败',
  saveSuccess: '部品审核已提交',
  permissionDenied: '你没有审批的权限',
  thirdAuditorDenied: '你没有第三审核人审核权限',
  detailLoading: '详情加载中...',
  bindRequired: '请先绑定员工账号',
  invalidResponse: '服务返回格式不正确',
  popupTitle: '部品审核',
  popupSubtitle: '请按原审批口径确认部品与审核信息',
  auditBlockTitle: '审批信息',
  partsBlockTitle: '部品信息',
  flowBlockTitle: '审核信息',
  applyBlockTitle: '申请信息',
  historyBlockTitle: '部品履历',
  chargeBlockTitle: '费用履历',
  auditSequenceLabel: '审核次序',
  auditResultLabel: '审核结果',
  auditResultPlaceholder: '请选择审核结果',
  auditOpinionLabel: '审核意见',
  submitLabel: '确 认',
  submittingLabel: '提交中...',
  partsEmpty: '暂无部品明细',
  flowEmpty: '暂无审核流信息',
  historyEmpty: '暂无部品履历',
  chargeEmpty: '暂无费用履历',
  customerLabel: '医院名称',
  areaLabel: '区域',
  regionLabel: '省份',
  shippingAddressLabel: '发货地址',
  receiverLabel: '收货人',
  receiverPhoneLabel: '收货人电话',
  shippingMethodLabel: '发货方式',
  expectedArrivalTimeLabel: '希望到货时间',
  deviceLabel: 'Device',
  seriesNoLabel: 'SeriesNo',
  troubleDescriptionLabel: '英文故障描述',
  remarksLabel: '备注',
  weekendSupplementLabel: '周末发货补申请',
  partNameLabel: '部品',
  partNoLabel: '料号',
  qtyLabel: '数量',
  flowStatusLabel: '状态',
  flowTimeLabel: '审核时间',
  flowResultLabel: '审核结果',
  flowOpinionLabel: '审核意见',
  historySerialLabel: '编号',
  historyApplyLabel: '申请',
  historyWriteOffLabel: '销账',
  historyReceiveDateLabel: '申请时间',
  historyRefNoLabel: 'RefNo',
  historyEngineerLabel: '工程师',
  chargeSubmitLabel: '提交',
  chargeAreaConfirmLabel: '区域确认',
  chargeFinanceConfirmLabel: '财务确认',
  chargeInvoiceLabel: '开票金额',
  chargeReceivedLabel: '到款金额',
  chargeNoteLabel: '备注',
  chargeLoadingMore: '费用履历加载中...',
  chargeNoMore: '已加载全部费用履历',
  chargeLoadFailed: '费用履历加载失败，点击重试',
  saveConfirmTitle: '确认保存',
  saveConfirmContent: '确实要保存审核吗？',
  confirmButton: '确认',
  cancelButton: '取消',
  emptyValue: DEFAULT_EMPTY_TEXT,
  // 同意可留空；不同意必须填写审核意见
  opinionRequired: '审核结果为不同意时，请输入审核意见',
  auditOpinionPlaceholder: '同意时可留空，不同意时必填',
  auditResultRequired: '请选择审核结果'
};

function getText(source, keys) {
  const item = source || {};
  for (let index = 0; index < keys.length; index += 1) {
    const value = normalizeString(item[keys[index]]);
    if (value) {
      return value;
    }
  }
  return '';
}

function getAuthority() {
  return normalizeString(identity.getAuthority());
}

function canAuditParts() {
  const authority = getAuthority();
  return authority.indexOf('M') >= 0 || authority.indexOf('TP') >= 0;
}

function canAuditThirdParts() {
  return getAuthority().indexOf('M') >= 0;
}

function getCheckedHistoryFilterKeys(filters) {
  return (filters || []).filter((item) => item.checked).map((item) => item.key);
}

function normalizeHtmlContent(value) {
  return normalizeString(value)
    .replace(/&nbsp;/gi, ' ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/div>/gi, '\n')
    .replace(/<\/p>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&amp;/gi, '&')
    .replace(/\r/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function unwrapRecord(data) {
  if (!data || typeof data !== 'object') {
    return {};
  }
  return data.Detail || data.detail || data.item || data.record || data.data || data;
}

function unwrapList(data) {
  if (Array.isArray(data)) {
    return data;
  }
  if (!data || typeof data !== 'object') {
    return [];
  }
  return data.List || data.list || data.items || data.rows || data.records || [];
}

function resolveTotalCount(data, fallbackCount) {
  const item = data || {};
  const count = Number(item.totalCount || item.TotalCount || item.count || item.total || item.recordCount || fallbackCount);
  return Number.isFinite(count) ? count : fallbackCount;
}

function createInitialFormData() {
  return {
    auditResult: '',
    auditOpinion: ''
  };
}

function getAuditResultIndex(value) {
  const target = normalizeString(value);
  const index = AUDIT_RESULT_OPTIONS.findIndex((item) => item.value === target);
  return index >= 0 ? index : 0;
}

function buildListCard(item, index) {
  const appId = normalizeString(getText(item, ['AppID', 'appId', 'Id', 'id']));
  const customerName = formatFieldValue(getText(item, ['CustomerName', 'customerName']));
  const refNo = formatFieldValue(getText(item, ['RefNo', 'refNo']));
  const apparatusModel = formatFieldValue(getText(item, ['ApparatusModel', 'apparatusModel']));
  const applier = formatFieldValue(getText(item, ['申请人', 'Applier', 'applier']));
  const applyDate = formatFieldValue(getText(item, ['申请日期1', '申请日期', 'ApplyDate', 'applyDate']));
  const auditSeq = formatFieldValue(getText(item, ['审核次序', 'AuditSequence', 'auditSequence']));
  const auditor = formatFieldValue(getText(item, ['审核人', 'Auditor', 'auditor']));
  const sApparatusId = normalizeString(getText(item, ['SApparatusID', 'sApparatusID', 'SApparatusId', 'sApparatusId']));

  return {
    id: appId || `parts-audit-${index + 1}`,
    appId,
    badgeText: String(index + 1).padStart(2, '0'),
    customerName,
    refNo,
    apparatusModel,
    applier,
    applyDate,
    auditSeq,
    auditor,
    sApparatusId,
    raw: item,
    accentStyle: 'background: linear-gradient(180deg, #8B5CF6 0%, #A78BFA 100%);',
    pillStyle: 'background: rgba(139, 92, 246, 0.16); color: #6D28D9;'
  };
}

function buildDetailHeaderRefNo(card, detail) {
  return normalizeString(
    getText(detail, ['RefNo', 'refNo'])
    || (card && card.refNo)
    || getText(detail, ['AppID', 'appId', 'Id', 'id'])
    || (card && card.appId)
    || (card && card.id)
  );
}

function buildDetailTabBadges(historyItems, chargeItems, chargeTotalCount) {
  const chargeCount = typeof chargeTotalCount === 'number' && Number.isFinite(chargeTotalCount)
    ? chargeTotalCount
    : (chargeItems || []).length;
  return {
    audit: 0,
    history: (historyItems || []).length,
    charge: chargeCount
  };
}

function buildRowPairs(rows) {
  const pairs = [];
  let left = null;
  (rows || []).forEach((row) => {
    if (row.wide) {
      if (left) {
        pairs.push({ id: left.label, left, right: null, single: true });
        left = null;
      }
      pairs.push({ id: row.label, left: row, right: null, single: true, wide: true });
      return;
    }
    if (!left) {
      left = row;
      return;
    }
    pairs.push({ id: `${left.label}-${row.label}`, left, right: row });
    left = null;
  });
  if (left) {
    pairs.push({ id: left.label, left, right: null, single: true });
  }
  return pairs;
}

function buildApplyRows(detail) {
  const rows = [
    { label: TEXTS.customerLabel, value: getText(detail, ['CustomerName', 'customerName']), wide: true },
    { label: TEXTS.modelLabel, value: getText(detail, ['ApparatusModel', 'apparatusModel']) },
    { label: TEXTS.refNoLabel, value: getText(detail, ['RefNo', 'refNo']) },
    { label: TEXTS.areaLabel, value: getText(detail, ['Area', 'area']) },
    { label: TEXTS.regionLabel, value: getText(detail, ['Region', 'region']) },
    { label: TEXTS.applierLabel, value: getText(detail, ['Applier', 'applier', '申请人']) },
    { label: TEXTS.applyDateLabel, value: getText(detail, ['ApplyDate', 'applyDate', '申请日期']) },
    { label: TEXTS.shippingAddressLabel, value: getText(detail, ['ShippingAddress', 'shippingAddress']), wide: true },
    { label: TEXTS.receiverLabel, value: getText(detail, ['Receiver', 'receiver']) },
    { label: TEXTS.receiverPhoneLabel, value: getText(detail, ['ReceiverPhone', 'receiverPhone']) },
    { label: TEXTS.shippingMethodLabel, value: getText(detail, ['ShippingMethod', 'shippingMethod']) },
    { label: TEXTS.expectedArrivalTimeLabel, value: getText(detail, ['ExpectedArrivalTime', 'expectedArrivalTime']) },
    { label: TEXTS.deviceLabel, value: getText(detail, ['Device', 'device']) },
    { label: TEXTS.seriesNoLabel, value: getText(detail, ['SeriesNo', 'seriesNo']) },
    { label: TEXTS.troubleDescriptionLabel, value: normalizeHtmlContent(getText(detail, ['TroubleDescription', 'troubleDescription'])), wide: true },
    { label: TEXTS.remarksLabel, value: normalizeHtmlContent(getText(detail, ['Remarks', 'remarks', 'Remark', 'remark'])), wide: true }
  ];

  const weekendSupplement = normalizeHtmlContent(getText(detail, ['WeekendSupplement', 'weekendSupplement']));
  if (weekendSupplement) {
    rows.push({ label: TEXTS.weekendSupplementLabel, value: weekendSupplement, wide: true });
  }

  return rows.map((row) => ({
    label: row.label,
    value: formatFieldValue(row.value),
    wide: !!row.wide
  }));
}

function resolveFlowTone(item) {
  const result = getText(item, ['AuditResult', 'auditResult']);
  const status = getText(item, ['Status', 'status']);
  const text = `${status} ${result}`;
  if (text.indexOf('不同意') >= 0) {
    return 'warning';
  }
  if (text.indexOf('审批中') >= 0) {
    return 'progress';
  }
  if (text.indexOf('已审核') >= 0 || text.indexOf('同意') >= 0) {
    return 'done';
  }
  return 'plain';
}

function buildPartsItems(list) {
  return unwrapList(list).map((item, index) => ({
    id: normalizeString(getText(item, ['PartsNo', 'partsNo', 'PartsName', 'partsName']) || `part-${index + 1}`),
    partsName: formatFieldValue(getText(item, ['PartsName', 'partsName'])),
    partsNo: formatFieldValue(getText(item, ['PartsNo', 'partsNo'])),
    qty: formatFieldValue(getText(item, ['Qty', 'qty']))
  }));
}

function buildFlowItems(list) {
  return unwrapList(list).map((item, index) => {
    const auditSequence = formatFieldValue(getText(item, ['AuditSequence', 'auditSequence']));
    const auditor = formatFieldValue(getText(item, ['Auditor', 'auditor']));
    const status = formatFieldValue(getText(item, ['Status', 'status']));
    const auditResult = formatFieldValue(getText(item, ['AuditResult', 'auditResult']));
    const auditOpinion = formatFieldValue(normalizeHtmlContent(getText(item, ['AuditOpinion', 'auditOpinion'])));

    return {
      id: normalizeString(getText(item, ['AuditSequence', 'auditSequence']) || `flow-${index + 1}`),
      title: auditSequence,
      auditor,
      status,
      result: auditResult,
      opinion: auditOpinion,
      meta: formatFieldValue(getText(item, ['AuditTime', 'auditTime'])),
      tone: resolveFlowTone(item)
    };
  });
}

function resolveHistoryFilterKey(item) {
  const writeOffType = getText(item, ['WriteOffType', 'writeOffType']).toUpperCase();
  if (writeOffType.indexOf('DOA') >= 0) {
    return 'doa';
  }
  // 与后端口径对齐：仅「原返/良返」归入返回，其他含「返」类型（如返修返回）不计入
  if (writeOffType.indexOf('原返') >= 0 || writeOffType.indexOf('良返') >= 0) {
    return 'return';
  }
  if (writeOffType.indexOf('售') >= 0) {
    return 'sell';
  }
  return 'other';
}

function buildHistoryTone(filterKey) {
  if (filterKey === 'sell') {
    return 'done';
  }
  if (filterKey === 'return') {
    return 'progress';
  }
  if (filterKey === 'doa') {
    return 'warning';
  }
  return 'plain';
}

function buildHistoryItems(list) {
  return unwrapList(list).map((item, index) => {
    const filterKey = resolveHistoryFilterKey(item);
    const writeOffType = formatFieldValue(getText(item, ['WriteOffType', 'writeOffType']));
    const writeOffDate = formatFieldValue(getText(item, ['WriteOffDate', 'writeOffDate']));
    const writeOffText = writeOffType !== DEFAULT_EMPTY_TEXT
      ? `${writeOffType}，${writeOffDate}`
      : '未销账。';

    return {
      id: normalizeString(getText(item, ['Id', 'id']) || `history-${index + 1}`),
      title: `${formatFieldValue(getText(item, ['PartsName', 'partsName']))}，${formatFieldValue(getText(item, ['PartsNo', 'partsNo']))}`,
      meta: '',
      tone: buildHistoryTone(filterKey),
      filterKey,
      rows: [
        {
          label: TEXTS.historySerialLabel,
          value: `${formatFieldValue(getText(item, ['SeriesNo', 'seriesNo']))}，${formatFieldValue(getText(item, ['Captcha', 'captcha', 'CAPTCHA']))}`
        },
        {
          label: TEXTS.historyApplyLabel,
          value: `${formatFieldValue(getText(item, ['RefNo', 'refNo']))}，${formatFieldValue(getText(item, ['Engineer', 'engineer']))}，${formatFieldValue(getText(item, ['ReceiveDate', 'receiveDate']))}`
        },
        {
          label: TEXTS.historyWriteOffLabel,
          value: writeOffText
        }
      ]
    };
  });
}

function buildHistoryFilterPackage(items, previousFilters, countItems) {
  const previousByKey = {};
  (previousFilters || []).forEach((item) => {
    previousByKey[item.key] = !!item.checked;
  });

  const filters = HISTORY_FILTERS.map((item) => Object.assign({}, item, {
    checked: Object.prototype.hasOwnProperty.call(previousByKey, item.key) ? previousByKey[item.key] : false,
    count: 0
  }));

  (countItems || items || []).forEach((item) => {
    const target = filters.find((filter) => filter.key === item.filterKey);
    if (target) {
      target.count += 1;
    }
  });

  return filters;
}

function filterHistoryItems(items, filters) {
  const activeKeys = (filters || []).filter((item) => item.checked).map((item) => item.key);
  if (!activeKeys.length) {
    return items || [];
  }
  return (items || []).filter((item) => activeKeys.indexOf(item.filterKey) >= 0);
}

const buildVisibleHistoryItems = buildVisibleMotionItems;
const buildHistoryMotionItems = buildMotionTransition;

function formatConfirmDate(value) {
  const text = normalizeString(value);
  if (!text || text.indexOf('1905') >= 0) {
    return '未确认';
  }
  return text;
}

function resolveChargeTone(item) {
  const receivedAmount = normalizeString(getText(item, ['ReceivedAmount', 'receivedAmount']));
  const invoiceAmount = normalizeString(getText(item, ['InvoiceAmount', 'invoiceAmount']));
  if (receivedAmount) {
    return 'done';
  }
  if (invoiceAmount) {
    return 'warning';
  }
  return 'plain';
}

function buildChargeHistoryItems(list) {
  return unwrapList(list).map((item, index) => ({
    id: normalizeString(getText(item, ['Id', 'id']) || `charge-${index + 1}`),
    title: `RefNo：${formatFieldValue(getText(item, ['RefNo', 'refNo']))}`,
    amountPill: `${formatFieldValue(getText(item, ['FeeSum', 'feeSum']))}元`,
    meta: '',
    tone: resolveChargeTone(item),
    rows: [
      {
        key: 'amounts',
        type: 'pair',
        left: { label: TEXTS.chargeInvoiceLabel, value: formatFieldValue(getText(item, ['InvoiceAmount', 'invoiceAmount'])) },
        right: { label: TEXTS.chargeReceivedLabel, value: formatFieldValue(getText(item, ['ReceivedAmount', 'receivedAmount'])) }
      },
      {
        key: 'submit',
        label: TEXTS.chargeSubmitLabel,
        value: `${formatFieldValue(getText(item, ['Recorder', 'recorder']))}，${formatFieldValue(getText(item, ['RecorderDate', 'recorderDate']))}`
      },
      {
        key: 'confirms',
        type: 'pair',
        left: {
          label: TEXTS.chargeAreaConfirmLabel,
          value: formatFieldValue(formatConfirmDate(getText(item, ['ManagerConfirmDate', 'managerConfirmDate'])))
        },
        right: {
          label: TEXTS.chargeFinanceConfirmLabel,
          value: formatFieldValue(formatConfirmDate(getText(item, ['FinanceConfirmDate', 'financeConfirmDate'])))
        }
      },
      {
        key: 'note',
        label: TEXTS.chargeNoteLabel,
        value: formatFieldValue(normalizeHtmlContent(getText(item, ['Note', 'note'])))
      }
    ]
  }));
}

function buildDrawerPanelStyle(translateY, transition) {
  const normalizedTranslate = typeof translateY === 'number'
    ? `${Math.max(0, translateY)}px`
    : (translateY || DRAWER_OPEN_TRANSLATE);
  return `transform: translate3d(0, ${normalizedTranslate}, 0); transition: ${transition || 'none'};`;
}

function clampDrawerProgress(progress) {
  return Math.max(0, Math.min(1, Number(progress) || 0));
}

function buildDrawerBackdropStyle(progress, transition) {
  const normalizedProgress = clampDrawerProgress(progress);
  const alpha = (POPUP_BACKDROP_MAX_ALPHA * normalizedProgress).toFixed(3);
  const blur = (POPUP_BACKDROP_MAX_BLUR_RPX * normalizedProgress).toFixed(2);
  return `background: rgba(15, 23, 42, ${alpha}); backdrop-filter: blur(${blur}rpx); -webkit-backdrop-filter: blur(${blur}rpx); transition: ${transition || 'none'};`;
}

function buildFixedPageLockStyle(scrollTop) {
  const normalizedTop = Math.max(0, Number(scrollTop) || 0);
  return `overflow:hidden;height:100vh;position:fixed;left:0;right:0;top:-${normalizedTop}px;width:100%;`;
}

function getDrawerBackdropProgress(offset) {
  return 1 - clampDrawerProgress((Number(offset) || 0) / DRAWER_PROGRESS_DISTANCE);
}

function shouldCloseDrawer(deltaX, deltaY) {
  return deltaY > DRAWER_CLOSE_THRESHOLD && Math.abs(deltaY) > Math.abs(deltaX) * DRAWER_VERTICAL_RATIO;
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  behaviors: [overlayBackIntercept],

  data: {
    texts: TEXTS,
    detailTabs: DETAIL_TABS,
    auditResultOptions: AUDIT_RESULT_OPTIONS,
    skeletonRows: [0, 1, 2],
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
    hasListError: false,
    listLoadState: 'hidden',
    chargeHasListError: false,
    chargeListLoadState: 'hidden',
    listData: [],
    totalCount: 0,
    filterMode: FILTER_ALL,
    keyword: '',
    isSearchVisible: false,
    isSearchExpanded: false,
    isPopupVisible: false,
    isPopupEntered: false,
    isPopupContentEntered: false,
    popupPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
    popupBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
    isDetailLoading: false,
    isSubmitting: false,
    activeIndex: -1,
    activeCard: null,
    detailInfo: {},
    detailHeaderRefNo: '',
    applyRows: [],
    applyRowPairs: [],
    partsItems: [],
    flowItems: [],
    historyItems: [],
    historyAllItems: [],
    visibleHistoryItems: [],
    historyFilters: [],
    chargeItems: [],
    chargePageNo: 1,
    chargeTotalCount: 0,
    chargeHasMore: false,
    chargeLoading: false,
    chargeLoadFailed: false,
    activeSApparatusId: '',
    detailTabBadges: buildDetailTabBadges([], []),
    detailTab: 'audit',
    activeDetailTab: 'audit',
    detailTabIndex: 0,
    detailTabContentVisible: true,
    auditResultIndex: 0,
    selectedAuditResultLabel: '',
    formData: createInitialFormData()
  },

  async onLoad() {
    try { if (!(await auth.ensureAuthorization({ isCurrent: () => !this._disposed }))) return; }
    catch (error) { wx.showToast({ title: error.message || '权限加载失败', icon: 'none' }); return; }
    this.syncNavLayout();
    this.loadList();
  },

  onShow() {
    this.syncNavLayout();
  },

  onPullDownRefresh() {
    return this.loadList(this._committedKeyword || '');
  },

  onReachBottom() {
    if (!this.data.isPopupVisible) return this.getPagination().loadMore();
  },

  onPageScroll(e) {
    this._pageScrollTop = Math.max(0, Number((e && e.scrollTop) || 0));
  },

  onUnload() {
    this._disposed = true;
    this._historyFilterRequestSeq = (this._historyFilterRequestSeq || 0) + 1;
    if (this._pagination) this._pagination.dispose();
    if (this._chargePagination) this._chargePagination.dispose();
    this._detailSeq = (this._detailSeq || 0) + 1;
    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }
    this.clearPopupTimers();
  },

  syncNavLayout() {
    const navLayout = getNavLayout();
    const nextData = {};
    ['topNavShellStyle', 'topNavRowStyle', 'topNavSideStyle', 'topNavTitleWrapStyle', 'topNavPlaceholderStyle'].forEach((key) => {
      if (navLayout[key] !== this.data[key]) {
        nextData[key] = navLayout[key];
      }
    });
    if (Object.keys(nextData).length > 0) {
      this.setData(nextData);
    }
  },

  triggerContentEnter(isCurrent = () => !this._disposed) {
    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }
    this.setData({ isEntered: false });
    this._enterTimer = setTimeout(() => {
      this._enterTimer = null;
      if (isCurrent()) this.setData({ isEntered: true });
    }, ENTER_DELAY_MS);
  },

  clearPopupTimers() {
    if (this._popupEnterTimer) {
      clearTimeout(this._popupEnterTimer);
      this._popupEnterTimer = null;
    }
    if (this._popupCloseTimer) {
      clearTimeout(this._popupCloseTimer);
      this._popupCloseTimer = null;
    }
    if (this._popupContentTimer) {
      clearTimeout(this._popupContentTimer);
      this._popupContentTimer = null;
    }
    if (this._detailTabTimer) {
      clearTimeout(this._detailTabTimer);
      this._detailTabTimer = null;
    }
    if (this._historyFilterTimer) {
      clearTimeout(this._historyFilterTimer);
      this._historyFilterTimer = null;
    }
  },

  triggerPopupContentEnter(delay) {
    if (this._popupContentTimer) {
      clearTimeout(this._popupContentTimer);
      this._popupContentTimer = null;
    }
    this.setData({ isPopupContentEntered: false });
    this._popupContentTimer = setTimeout(() => {
      this._popupContentTimer = null;
      if (this.data.isPopupVisible && !this.data.isDetailLoading) {
        this.setData({ isPopupContentEntered: true });
      }
    }, typeof delay === 'number' ? delay : POPUP_CONTENT_ENTER_DELAY_MS);
  },

  resetPopupState(extraData) {
    this.setData(Object.assign({
      isPopupVisible: false,
      isPopupEntered: false,
      isPopupContentEntered: false,
      popupPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
      popupBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
      isDetailLoading: false,
      isSubmitting: false,
      activeIndex: -1,
      activeCard: null,
      detailInfo: {},
      detailHeaderRefNo: '',
      applyRows: [],
      applyRowPairs: [],
      partsItems: [],
      flowItems: [],
      historyItems: [],
      visibleHistoryItems: [],
      historyFilters: [],
      chargeItems: [],
      chargePageNo: 1,
      chargeTotalCount: 0,
      chargeHasMore: false,
      chargeLoading: false,
      chargeLoadFailed: false,
      detailTabBadges: buildDetailTabBadges([], []),
      detailTab: 'audit',
      activeDetailTab: 'audit',
      detailTabIndex: 0,
      detailTabContentVisible: true,
      auditResultIndex: 0,
      selectedAuditResultLabel: '',
      formData: createInitialFormData()
    }, extraData));
  },

  lockPageScroll() {
    const lockStyle = buildFixedPageLockStyle(this._pageScrollTop);
    if (this.data.pageLockStyle === lockStyle) {
      return;
    }
    this._pageLockScrollTop = Math.max(0, Number(this._pageScrollTop) || 0);
    this.setData({
      pageLockStyle: lockStyle,
      pageContentLockStyle: lockStyle
    });
  },

  restorePageScroll(scrollTop = this._pageLockScrollTop) {
    const targetTop = Math.max(0, Number(scrollTop) || 0);
    wx.nextTick(() => {
      wx.pageScrollTo({
        scrollTop: targetTop,
        duration: 0
      });
    });
  },

  releasePageScrollLock() {
    if (this.data.isPopupVisible) {
      return;
    }
    const restoreTop = this._pageLockScrollTop;
    this._pageLockScrollTop = Math.max(0, Number(this._pageScrollTop) || 0);
    this.setData({
      pageLockStyle: '',
      pageContentLockStyle: ''
    }, () => {
      this.restorePageScroll(restoreTop);
    });
  },

  resetPopupDragState() {
    this._popupTouchStartX = 0;
    this._popupTouchStartY = 0;
    this._popupDragOffset = 0;
    this._popupDragging = false;
  },

  setPopupVisualState(translateY, panelTransition, backdropProgress, backdropTransition) {
    this.setData({
      popupPanelStyle: buildDrawerPanelStyle(translateY, panelTransition),
      popupBackdropStyle: buildDrawerBackdropStyle(backdropProgress, backdropTransition)
    });
  },

  openPopup(nextData) {
    this._historyFilterRequestSeq = (this._historyFilterRequestSeq || 0) + 1;
    this._detailSeq = (this._detailSeq || 0) + 1;
    if (this._chargePagination) this._chargePagination.dispose();
    this._chargePagination = null;
    this.clearPopupTimers();
    this.resetPopupDragState();
    this.lockPageScroll();
    this.setData(Object.assign({}, nextData, {
      isPopupVisible: true,
      isPopupEntered: false,
      isPopupContentEntered: false,
      popupPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
      popupBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION)
    }));

    this._popupEnterTimer = setTimeout(() => {
      this._popupEnterTimer = null;
      if (!this.data.isPopupVisible) {
        return;
      }
      this.setData({ isPopupEntered: true });
      this.setPopupVisualState(DRAWER_OPEN_TRANSLATE, DRAWER_PANEL_TRANSITION, 1, DRAWER_BACKDROP_TRANSITION);
    }, POPUP_ENTER_DELAY_MS);
  },

  async requestApi(path, payload, fallbackMessage) {
    const result = await requestQuickApplyApi(path, payload || {});
    if (!result || typeof result !== 'object') {
      throw new Error(TEXTS.invalidResponse);
    }
    if (result.success === false) {
      this.handleRequestFailure(result, fallbackMessage);
      return null;
    }
    return result;
  },

  async requestOptionalApi(path, payload) {
    try {
      const result = await requestQuickApplyApi(path, payload || {});
      if (!result || typeof result !== 'object' || result.success === false) {
        return null;
      }
      return result;
    } catch (error) {
      return null;
    }
  },

  handleRequestFailure(result, fallbackMessage) {
    if (auth.isAuthFailure(result)) {
      auth.handleUnauthorized({ message: result.msg || '登录状态已失效，请重新登录', context: result.context, isCurrent: () => !this._disposed });
      return true;
    }
    wx.showToast({ title: (result && result.msg) || fallbackMessage || TEXTS.loadFailed, icon: 'none' });
    return true;
  },

  onFilterTap(event) {
    const mode = event.currentTarget.dataset.mode;
    if (mode === this.data.filterMode) {
      return;
    }
    this.setData({ filterMode: mode });
    this.loadList();
  },

  onKeywordInput(event) {
    this.setData({ keyword: normalizeString(event.detail.value) });
  },

  onKeywordConfirm() {
    this.loadList();
  },

  toggleSearchPanel() {
    if (this._searchTimer) {
      clearTimeout(this._searchTimer);
      this._searchTimer = null;
    }
    if (this.data.isSearchExpanded) {
      this.setData({ isSearchExpanded: false });
      this._searchTimer = setTimeout(() => {
        this._searchTimer = null;
        this.setData({ isSearchVisible: false });
      }, SEARCH_TRANSITION_MS);
      return;
    }

    if (this.data.isSearchVisible) {
      this.setData({ isSearchExpanded: true });
      return;
    }

    this.setData({ isSearchVisible: true });
    this._searchTimer = setTimeout(() => {
      this._searchTimer = null;
      this.setData({ isSearchExpanded: true });
    }, 20);
  },

  submitSearch() {
    this.loadList();
  },

  clearKeyword() {
    if (!this.data.keyword) {
      return;
    }

    if (this._searchTimer) {
      clearTimeout(this._searchTimer);
      this._searchTimer = null;
    }

    this.setData({ keyword: '', isSearchExpanded: false });
    this._searchTimer = setTimeout(() => {
      this._searchTimer = null;
      this.setData({ isSearchVisible: false });
    }, SEARCH_TRANSITION_MS);
    this.loadList('');
  },

  onDetailTabTap(event) {
    const nextTab = normalizeString(event.currentTarget.dataset.tab);
    if (!nextTab || nextTab === this.data.activeDetailTab) {
      return;
    }
    const nextIndex = DETAIL_TABS.findIndex((item) => item.key === nextTab);
    if (nextIndex < 0) {
      return;
    }
    if (this._detailTabTimer) {
      clearTimeout(this._detailTabTimer);
      this._detailTabTimer = null;
    }
    this.setData({
      activeDetailTab: nextTab,
      detailTabIndex: nextIndex,
      detailTabContentVisible: false
    });
    this._detailTabTimer = setTimeout(() => {
      this._detailTabTimer = null;
      this.setData({
        detailTab: nextTab,
        detailTabContentVisible: true
      });
    }, TAB_TRANSITION_MS);
  },

  onAuditResultChange(event) {
    const nextIndex = Number(event.detail.value) || 0;
    const option = AUDIT_RESULT_OPTIONS[nextIndex] || AUDIT_RESULT_OPTIONS[0];
    const formData = Object.assign({}, this.data.formData, {
      auditResult: option.value
    });
    this.setData({
      auditResultIndex: nextIndex,
      selectedAuditResultLabel: option.label,
      formData
    });
  },

  onAuditOpinionInput(event) {
    const formData = Object.assign({}, this.data.formData, {
      auditOpinion: normalizeString(event.detail.value)
    });
    this.setData({ formData });
  },

  updateHistoryVisibleItems(options) {
    runListMotionUpdate(this, options);
  },

  async toggleHistoryFilter(event) {
    const key = normalizeString(event.currentTarget.dataset.key);
    const historyFilters = (this.data.historyFilters || []).map((item) => item.key === key
      ? Object.assign({}, item, { checked: !item.checked })
      : item);

    const filterKeys = getCheckedHistoryFilterKeys(historyFilters);
    const sApparatusId = normalizeString(this.data.activeSApparatusId);
    const requestSeq = (this._historyFilterRequestSeq || 0) + 1;
    this._historyFilterRequestSeq = requestSeq;
    this.setData({ historyFilters });

    if (!sApparatusId) {
      this.setData({
        historyItems: [],
        detailTabBadges: buildDetailTabBadges([], this.data.chargeItems)
      }, () => {
        this.updateHistoryVisibleItems({
          nextItems: [],
          visibleKey: 'visibleHistoryItems',
          timerKey: '_historyFilterTimer'
        });
      });
      return;
    }

    try {
      const historyResult = await this.requestApi(REQUEST_ENDPOINTS.history, {
        sApparatusId,
        sApparatusID: sApparatusId,
        historyFilters: filterKeys
      }, TEXTS.historyFailed);

      if (!historyResult) {
        return;
      }
      if (this._disposed || requestSeq !== this._historyFilterRequestSeq) {
        return;
      }

      const historyItems = buildHistoryItems(historyResult.data && (historyResult.data.list || historyResult.data.List || historyResult.data));
      const nextFilters = buildHistoryFilterPackage(historyItems, historyFilters, this.data.historyAllItems);
      this.setData({
        historyItems,
        historyFilters: nextFilters,
        detailTabBadges: buildDetailTabBadges(historyItems, this.data.chargeItems)
      }, () => {
        this.updateHistoryVisibleItems({
          nextItems: historyItems,
          visibleKey: 'visibleHistoryItems',
          timerKey: '_historyFilterTimer'
        });
      });
    } catch (error) {
      if (this._disposed || error.discarded || requestSeq !== this._historyFilterRequestSeq) return;
      wx.showToast({ title: (error && error.message) || TEXTS.historyFailed, icon: 'none' });
    }
  },

  getPagination() {
    if (!this._pagination) this._pagination = createPagination({
      pageSize: 50,
      fetchPage: (request) => this.fetchPartsPage(request),
      onChange: (state, event) => this.applyPartsPagination(state, event)
    });
    return this._pagination;
  },

  loadList(keywordOverride) {
    const keyword = typeof keywordOverride === 'string' ? normalizeString(keywordOverride) : normalizeString(this.data.keyword);
    this._committedKeyword = keyword;
    if (this._enterTimer) clearTimeout(this._enterTimer);
    return this.getPagination().reload({ filterMode: this.data.filterMode, keyword });
  },

  retryList() { return this.getPagination().retry(); },

  async fetchPartsPage(request) {
    const result = await requestQuickApplyApi(REQUEST_ENDPOINTS.list, Object.assign({}, request.query, {
      pageNo: request.pageNo, pageSize: request.pageSize
    }));
    if (!result || result.success === false) {
      const error = new Error(result && result.msg || TEXTS.loadFailed); error.result = result; throw error;
    }
    const data = result.data || {};
    const list = unwrapList(data.list || data.List || data).map((item, index) => buildListCard(item, request.loadedCount + index));
    const totalCount = Math.max(resolveTotalCount(data, request.loadedCount + list.length), request.loadedCount + list.length);
    return { list, pageNo: Number(data.pageNo) || request.pageNo, pageSize: Number(data.pageSize) || request.pageSize,
      totalCount, hasMore: typeof data.hasMore === 'boolean' ? data.hasMore : request.pageNo * request.pageSize < totalCount };
  },

  applyPartsPagination(state, event) {
    const patch = { isLoading: state.isLoading, hasListError: state.errorPhase === 'reload',
      listLoadState: !state.list.length || state.isLoading ? 'hidden' : state.isLoadingMore ? 'loading'
        : state.errorPhase === 'more' ? 'error' : !state.hasMore ? 'finished' : 'hidden' };
    if (event.type === 'start' || event.type === 'discarded') { this.setData(patch); return; }
    this.setData(Object.assign(patch, { listData: state.list, totalCount: state.totalCount, hasLoaded: state.hasLoaded }));
    if (!event.append) this.triggerContentEnter(event.isCurrent);
    if (event.type === 'error' && state.error && auth.isAuthFailure(state.error.result)) this.handleRequestFailure(state.error.result, TEXTS.loadFailed);
    wx.stopPullDownRefresh();
  },

  async onCardTap(event) {
    if (!canAuditParts()) {
      wx.showToast({ title: TEXTS.permissionDenied, icon: 'none' });
      return;
    }

    const index = Number(event.currentTarget.dataset.index);
    const activeCard = this.data.listData[index];
    if (!activeCard) {
      return;
    }

    this.openPopup({
      activeIndex: index,
      activeCard,
      isDetailLoading: true,
      detailInfo: {},
      detailHeaderRefNo: buildDetailHeaderRefNo(activeCard, {}),
      applyRows: [],
      applyRowPairs: [],
      partsItems: [],
      flowItems: [],
      historyItems: [],
      historyAllItems: [],
      visibleHistoryItems: [],
      historyFilters: [],
      chargeItems: [],
      chargePageNo: 1,
      chargeTotalCount: 0,
      chargeHasMore: false,
      chargeLoading: false,
      chargeLoadFailed: false,
      activeSApparatusId: '',
      detailTabBadges: buildDetailTabBadges([], []),
      detailTab: 'audit',
      activeDetailTab: 'audit',
      detailTabIndex: 0,
      detailTabContentVisible: true,
      auditResultIndex: 0,
      selectedAuditResultLabel: '',
      formData: createInitialFormData()
    });

    await this.loadDetail(activeCard);
  },

  async loadDetail(card) {
    const seq = this._detailSeq = (this._detailSeq || 0) + 1;
    const isCurrent = () => !this._disposed && seq === this._detailSeq && this.data.isPopupVisible && !this._popupCloseTimer;
    if (this._chargePagination) this._chargePagination.dispose();
    this._chargePagination = null;
    this.setData({ chargeHasListError: false, chargeListLoadState: 'hidden' });
    try {
      const appId = normalizeString(getText(card.raw, ['AppID', 'appId']) || card.appId || card.id);
      const detailResult = await this.requestApi(REQUEST_ENDPOINTS.detail, {
        id: appId,
        appId,
        refNo: normalizeString(card.refNo),
        sApparatusId: normalizeString(card.sApparatusId)
      }, TEXTS.detailFailed);

      if (!isCurrent()) return;
      if (!detailResult) {
        this.closePopup();
        return;
      }

      if (!isCurrent()) {
        return;
      }

      const detailPayload = detailResult.data || {};
      const detail = unwrapRecord(detailPayload);
      const partsItems = buildPartsItems(detailPayload.Parts || detailPayload.parts || detail.parts || detail.Parts);
      const flowItems = buildFlowItems(detailPayload.AuditFlow || detailPayload.auditFlow || detail.auditFlow || detail.AuditFlow);
      const sApparatusId = normalizeString(
        getText(detail, ['SApparatusID', 'sApparatusID', 'SApparatusId', 'sApparatusId']) || card.sApparatusId
      );

      let historyItems = [];
      let chargeItems = [];
      let chargeTotalCount = 0;
      let chargeHasMore = false;
      if (sApparatusId) {
        const historyResult = await this.requestOptionalApi(REQUEST_ENDPOINTS.history, {
          sApparatusId,
          sApparatusID: sApparatusId,
          historyFilters: []
        });
        if (!isCurrent()) return;
        this.setData({ activeSApparatusId: sApparatusId });
        await this.getChargePagination().reload({ sApparatusId });
        if (!isCurrent()) return;
        historyItems = buildHistoryItems(historyResult && (historyResult.data && (historyResult.data.list || historyResult.data.List || historyResult.data)));
        chargeItems = this.data.chargeItems;
        chargeTotalCount = this.data.chargeTotalCount;
        chargeHasMore = this.data.chargeHasMore;
      }

      const historyFilters = buildHistoryFilterPackage(historyItems, this.data.historyFilters, historyItems);
      const visibleHistoryItems = historyItems;
      const formData = createInitialFormData();

      this.setData({
        detailInfo: detail,
        activeSApparatusId: sApparatusId,
        detailHeaderRefNo: buildDetailHeaderRefNo(card, detail),
        applyRows: buildApplyRows(detail),
        applyRowPairs: buildRowPairs(buildApplyRows(detail)),
        partsItems,
        flowItems,
        historyItems,
        historyAllItems: historyItems,
        visibleHistoryItems: buildVisibleHistoryItems(visibleHistoryItems),
        historyFilters,
        chargeItems,
        chargePageNo: 1,
        chargeTotalCount,
        chargeHasMore,
        chargeLoading: false,
        detailTabBadges: buildDetailTabBadges(visibleHistoryItems, chargeItems, chargeTotalCount),
        auditResultIndex: getAuditResultIndex(formData.auditResult),
        selectedAuditResultLabel: '',
        formData
      });
    } catch (error) {
      if (!isCurrent()) {
        return;
      }
      wx.showToast({ title: (error && error.message) || TEXTS.detailFailed, icon: 'none' });
      this.closePopup();
    } finally {
      if (!isCurrent()) {
        return;
      }
      this.setData({
        isDetailLoading: false,
        isPopupContentEntered: false
      }, () => {
        this.triggerPopupContentEnter(POPUP_CONTENT_ENTER_DELAY_MS);
      });
    }
  },

  onPopupScrollToLower() {
    if (this.data.detailTab !== 'charge') {
      return;
    }
    this.loadMoreChargeHistory();
  },

  getChargePagination() {
    if (!this._chargePagination) this._chargePagination = createPagination({
      pageSize: CHARGE_PAGE_SIZE,
      fetchPage: (request) => this.fetchChargePage(request),
      onChange: (state, event) => this.applyChargePagination(state, event)
    });
    return this._chargePagination;
  },

  async fetchChargePage(request) {
    const result = await requestQuickApplyApi(REQUEST_ENDPOINTS.chargeHistory, {
      sApparatusId: request.query.sApparatusId, sApparatusID: request.query.sApparatusId,
      pageNo: request.pageNo, pageSize: request.pageSize
    });
    if (!result || result.success === false) {
      const error = new Error(result && result.msg || TEXTS.chargeHistoryFailed); error.result = result; throw error;
    }
    const data = result.data || {};
    const list = buildChargeHistoryItems(data.list || data.List || data);
    const totalCount = Math.max(resolveTotalCount(data, request.loadedCount + list.length), request.loadedCount + list.length);
    return { list, pageNo: Number(data.pageNo) || request.pageNo, pageSize: Number(data.pageSize) || request.pageSize,
      totalCount, hasMore: typeof data.hasMore === 'boolean' ? data.hasMore : request.loadedCount + list.length < totalCount };
  },

  applyChargePagination(state, event) {
    const patch = { chargeLoading: state.isLoading || state.isLoadingMore,
      chargeHasListError: state.errorPhase === 'reload', chargeLoadFailed: !!state.errorPhase,
      chargeListLoadState: !state.list.length || state.isLoading ? 'hidden' : state.isLoadingMore ? 'loading'
        : state.errorPhase === 'more' ? 'error' : !state.hasMore ? 'finished' : 'hidden' };
    if (event.type !== 'start' && event.type !== 'discarded') Object.assign(patch, {
      chargeItems: state.list, chargePageNo: state.pageNo, chargeTotalCount: state.totalCount,
      chargeHasMore: state.hasMore,
      detailTabBadges: buildDetailTabBadges(this.data.historyItems, state.list, state.totalCount)
    });
    this.setData(patch);
    if (event.type === 'error' && state.error && auth.isAuthFailure(state.error.result)) this.handleRequestFailure(state.error.result, TEXTS.chargeHistoryFailed);
  },

  loadMoreChargeHistory() {
    if (!this.data.isPopupVisible || this._popupCloseTimer) return;
    return this.getChargePagination().loadMore();
  },
  retryChargeHistory() { return this.getChargePagination().retry(); },

  validateBeforeSubmit() {
    const formData = this.data.formData || {};
    const auditResult = normalizeString(formData.auditResult);
    if (!auditResult) {
      return TEXTS.auditResultRequired;
    }
    // 仅「不同意」时审核意见必填；「同意」可留空
    const isRejected = auditResult.indexOf('不同意') >= 0;
    if (isRejected && !normalizeString(formData.auditOpinion)) {
      return TEXTS.opinionRequired;
    }
    return '';
  },

  async submitAudit() {
    if (this.data.isSubmitting) {
      return;
    }
    if (!canAuditParts()) {
      wx.showToast({ title: TEXTS.permissionDenied, icon: 'none' });
      return;
    }

    const detailInfo = this.data.detailInfo || {};
    const activeCard = this.data.activeCard || {};
    const auditSequence = normalizeString(
      getText(detailInfo, ['AuditSequence', 'auditSequence', '审核次序'])
    );
    if (!auditSequence) { wx.showToast({ title: '审核步骤缺失，请刷新详情后重试', icon: 'none' }); return; }
    if (auditSequence === '第三审核人' && !canAuditThirdParts()) {
      wx.showToast({ title: TEXTS.thirdAuditorDenied, icon: 'none' });
      return;
    }

    const validationMessage = this.validateBeforeSubmit();
    if (validationMessage) {
      wx.showToast({ title: validationMessage, icon: 'none' });
      return;
    }

    const formData = this.data.formData || {};
    const appId = normalizeString(getText(detailInfo, ['AppID', 'appId', 'Id', 'id']) || activeCard.appId || activeCard.id);
    const auditResult = normalizeString(formData.auditResult);
    const auditOpinion = normalizeString(formData.auditOpinion);
    const context = auth.captureSessionContext();
    const ownsContext = () => !this._disposed && auth.isCurrentSession(context) && !this._pageAuth?.disposed &&
      this.data.activeCard === activeCard && this.data.detailInfo === detailInfo;
    const current = () => ownsContext() && this._pageAuth?.visible !== false && this.data.isPopupVisible && !this._popupCloseTimer;
    // 确认框也是提交的一部分，先互斥再等待用户决定，并固定本次详情与步骤。
    this.setData({ isSubmitting: true });
    try {
      const confirmed = await new Promise((resolve) => {
        wx.showModal({
          title: TEXTS.saveConfirmTitle,
          content: TEXTS.saveConfirmContent,
          confirmText: TEXTS.confirmButton,
          cancelText: TEXTS.cancelButton,
          success: (result) => {
            resolve(Boolean(result && result.confirm));
          },
          fail: () => {
            resolve(false);
          }
        });
      });
      if (!confirmed || !current()) return;
      const result = await this.requestApi(REQUEST_ENDPOINTS.save, {
        id: appId,
        appId,
        refNo: normalizeString(getText(detailInfo, ['RefNo', 'refNo']) || activeCard.refNo),
        expectedAuditSequence: auditSequence,
        auditResult,
        auditOpinion,
        companyOpinion: auditOpinion,
        opinion: auditOpinion,
        remark: auditOpinion,
        remarks: auditOpinion
      }, TEXTS.saveFailed);

      if (!result || !current()) {
        return;
      }

      wx.showToast({ title: result.msg || TEXTS.saveSuccess, icon: 'success' });
      this.closePopup();
      this.loadList();
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.saveFailed, icon: 'none' });
    } finally {
      if (ownsContext()) this.setData({ isSubmitting: false });
    }
  },

  closePopup() {
    if (!this.data.isPopupVisible || this._popupCloseTimer) {
      return false;
    }

    this._detailSeq = (this._detailSeq || 0) + 1;
    this._historyFilterRequestSeq = (this._historyFilterRequestSeq || 0) + 1;
    if (this._chargePagination) this._chargePagination.dispose();
    this._chargePagination = null;
    this.clearPopupTimers();
    this.resetPopupDragState();
    this.setData({
      isPopupEntered: false,
      isPopupContentEntered: false,
      isDetailLoading: false,
      isSubmitting: false
    });
    this.setPopupVisualState(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION, 0, DRAWER_BACKDROP_TRANSITION);
    this._popupCloseTimer = setTimeout(() => {
      this._popupCloseTimer = null;
      this.resetPopupState();
      this.releasePageScrollLock();
    }, DRAWER_ANIMATION_MS);
    return true;
  },

  noop() {},

  handlePopupTouchStart(e) {
    const touch = e && e.touches && e.touches[0];
    if (!touch) {
      return;
    }
    this._popupTouchStartX = Number(touch.clientX) || 0;
    this._popupTouchStartY = Number(touch.clientY) || 0;
    this._popupDragOffset = 0;
    this._popupDragging = true;
    this.setPopupVisualState(0, 'none', 1, 'none');
  },

  handlePopupTouchMove(e) {
    if (!this._popupDragging) {
      return;
    }
    const touch = e && e.touches && e.touches[0];
    const startX = this._popupTouchStartX;
    const startY = this._popupTouchStartY;
    if (!touch || (!startX && !startY)) {
      return;
    }
    const deltaX = (Number(touch.clientX) || 0) - startX;
    const deltaY = (Number(touch.clientY) || 0) - startY;
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 12) {
      return;
    }
    const offset = Math.max(0, deltaY);
    this._popupDragOffset = offset;
    this.setPopupVisualState(offset, 'none', getDrawerBackdropProgress(offset), 'none');
  },

  finishPopupTouch(e) {
    const touch = e && e.changedTouches && e.changedTouches[0];
    const startX = this._popupTouchStartX;
    const startY = this._popupTouchStartY;
    const offset = this._popupDragOffset || 0;

    this.resetPopupDragState();

    if (!touch || (!startX && !startY)) {
      this.setPopupVisualState(0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      return;
    }

    const deltaX = (Number(touch.clientX) || 0) - startX;
    const deltaY = (Number(touch.clientY) || 0) - startY;

    if (shouldCloseDrawer(deltaX, deltaY)) {
      if (this.closePopup() === false) {
        this.setPopupVisualState(0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      }
      return;
    }

    if (offset > 0) {
      this.setPopupVisualState(0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      return;
    }

    this.setPopupVisualState(0, DRAWER_PANEL_TRANSITION, 1, DRAWER_BACKDROP_TRANSITION);
  },

  handlePopupTouchEnd(e) {
    this.finishPopupTouch(e);
  },

  handlePopupTouchCancel(e) {
    this.finishPopupTouch(e);
  },

  goBack() {
    const pages = getCurrentPages();
    if (Array.isArray(pages) && pages.length > 1) {
      wx.navigateBack({ delta: 1 });
      return;
    }
    wx.reLaunch({ url: HOME_PAGE });
  },

  // 系统返回/侧滑：顶层遮罩优先关闭
  getOpenOverlayClosers: function () {
    var list = [];
    var self = this;
    if (self.data.isPopupVisible && typeof self.closePopup === 'function') {
      list.push(function () { self.closePopup(); });
    }
    return list;
  },

}, {"title":"部品审核","customNavigation":true}));
