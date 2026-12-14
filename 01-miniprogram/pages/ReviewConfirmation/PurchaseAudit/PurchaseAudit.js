const auth = require('../../../utils/auth');
var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');
const { createPagination } = require('../../../utils/pagination');

const {
  DEFAULT_EMPTY_TEXT,
  formatFieldValue,
  getNavLayout,
  normalizeString,
  requestQuickApplyApi
} = require('../../Apply/quickapply/common');

const HOME_PAGE = '/pages/Home/Home';
const DEFAULT_PAGE_SIZE = 50;
const ENTER_DELAY_MS = 80;
const SEARCH_TRANSITION_MS = 220;
const LOADING_EXIT_MS = 260;
const POPUP_ENTER_DELAY_MS = 24;
const POPUP_CONTENT_ENTER_DELAY_MS = 220;
const POPUP_EXIT_MS = 320;
const DRAWER_REBOUND_MS = 220;
const DRAWER_CLOSE_THRESHOLD = 72;
const DRAWER_VERTICAL_RATIO = 1.2;
const DRAWER_PROGRESS_DISTANCE = DRAWER_CLOSE_THRESHOLD * 3;
const DRAWER_HIDDEN_TRANSLATE = '100%';
const DRAWER_OPEN_TRANSLATE = '0px';
const DRAWER_PANEL_TRANSITION = `transform ${POPUP_EXIT_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
const DRAWER_REBOUND_TRANSITION = `transform ${DRAWER_REBOUND_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
const DRAWER_BACKDROP_TRANSITION = `background ${POPUP_EXIT_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter ${POPUP_EXIT_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
const DRAWER_BACKDROP_REBOUND_TRANSITION = `background ${DRAWER_REBOUND_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter ${DRAWER_REBOUND_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
const FILTER_ALL = 'all';
const FILTER_MINE = 'mine';

const REQUEST_ENDPOINTS = {
  list: '/api/ReviewConfirmation/GetPurchaseAuditList',
  detail: '/api/ReviewConfirmation/GetPurchaseAuditDetail',
  history: '/api/ReviewConfirmation/GetPurchaseAuditHistory',
  save: '/api/ReviewConfirmation/SavePurchaseAudit'
};

const RESULT_OPTIONS = ['\u8bf7\u9009\u62e9', '\u540c\u610f', '\u4e0d\u540c\u610f'];

const TEXTS = {
  pageTitle: '\u91c7\u8d2d\u5ba1\u6279',
  sectionTitle: '\u5f85\u5ba1\u6279\u91c7\u8d2d',
  searchPlaceholder: '\u641c\u7d22\u91c7\u8d2d\u5355\u53f7\u3001\u90e8\u95e8\u3001\u7533\u8bf7\u4eba\u3001\u7c7b\u522b\u3001\u65b9\u5f0f\u3001\u5ba1\u6838\u4eba\u6216\u5185\u5bb9',
  searchAction: '\u641c\u7d22',
  clearAction: '\u6e05\u7a7a',
  countPrefix: '\u5171 ',
  countSuffix: ' \u6761\u5f85\u5ba1\u6279',
  filterAll: '\u5168\u90e8',
  filterMine: '\u672c\u4eba',
  paidLabel: '\u91c7\u8d2d\u5355\u53f7',
  applyLabel: '\u7533\u8bf7',
  typeLabel: '\u7c7b\u522b',
  contentLabel: '\u5185\u5bb9',
  auditLabel: '\u5ba1\u6838',
  departmentLabel: '\u7533\u8bf7\u90e8\u95e8',
  applyerLabel: '\u7533\u8bf7\u4eba',
  applyDateLabel: '\u7533\u8bf7\u65e5\u671f',
  applyTypeLabel: '\u91c7\u8d2d\u7c7b\u522b',
  applyWayLabel: '\u91c7\u8d2d\u65b9\u5f0f',
  applyStatusLabel: '\u91c7\u8d2d\u7533\u8bf7\u5355\u72b6\u6001',
  auditStatusLabel: '\u5ba1\u6838\u72b6\u6001',
  auditSequenceLabel: '\u5ba1\u6838\u6b21\u5e8f',
  auditorLabel: '\u5ba1\u6838\u4eba',
  applyReasonLabel: '\u91c7\u8d2d\u539f\u56e0\u3001\u7528\u9014',
  arriveDateLabel: '\u5e0c\u671b\u5230\u8d27\u65e5\u671f',
  applyNoteLabel: '\u5907\u6ce8',
  recorderLabel: '\u5f55\u5165\u4eba',
  recordDateLabel: '\u5f55\u5165\u65e5\u671f',
  cargoTitle: '\u91c7\u8d2d\u90e8\u54c1\u660e\u7ec6',
  cargoNameLabel: '\u91c7\u8d2d\u7269\u54c1',
  cargoSpecLabel: '\u89c4\u683c\u578b\u53f7/\u53c2\u6570/\u63cf\u8ff0',
  unitLabel: '\u5355\u4f4d',
  priceLabel: '\u5355\u4ef7',
  amountLabel: '\u6570\u91cf',
  historyTitle: '\u91c7\u8d2d\u5ba1\u6279',
  resultLabel: '\u5ba1\u6838\u7ed3\u679c',
  opinionLabel: '\u5ba1\u6838\u610f\u89c1',
  auditDateLabel: '\u5ba1\u6838\u65f6\u95f4',
  emptyTitle: '\u6682\u65e0\u5f85\u5ba1\u6279\u91c7\u8d2d',
  emptySubtitle: '\u53ef\u5c1d\u8bd5\u5207\u6362\u7b5b\u9009\u6216\u8f93\u5165\u5173\u952e\u5b57\u91cd\u65b0\u641c\u7d22',
  loadFailed: '\u52a0\u8f7d\u91c7\u8d2d\u5ba1\u6279\u5217\u8868\u5931\u8d25',
  detailFailed: '\u52a0\u8f7d\u91c7\u8d2d\u8be6\u60c5\u5931\u8d25',
  detailLoading: '\u8be6\u60c5\u52a0\u8f7d\u4e2d...',
  saveFailed: '\u63d0\u4ea4\u91c7\u8d2d\u5ba1\u6279\u5931\u8d25',
  saveSuccess: '\u91c7\u8d2d\u5ba1\u6279\u5df2\u63d0\u4ea4',
  bindRequired: '\u8bf7\u5148\u7ed1\u5b9a\u5458\u5de5\u8d26\u53f7',
  invalidResponse: '\u670d\u52a1\u8fd4\u56de\u683c\u5f0f\u4e0d\u6b63\u786e',
  resultRequired: '\u8bf7\u9009\u62e9\u5ba1\u6838\u7ed3\u679c',
  popupTitle: '\u91c7\u8d2d\u5ba1\u6279',
  popupSubtitle: '\u91c7\u8d2d\u4fe1\u606f',
  formTitle: '\u91c7\u8d2d\u5ba1\u6279',
  detailTitle: '\u91c7\u8d2d\u4fe1\u606f',
  closeAction: '\u5173\u95ed',
  submitAction: '\u786e\u8ba4',
  submittingAction: '\u63d0\u4ea4\u4e2d...',
  // MIG-005：分页加载状态与失败重试文案
  retryHint: '加载失败，请重试',
  retryRefresh: '重试刷新',
  retrying: '正在加载...',
  loadingMore: '加载中...',
  noMore: '没有更多了',
  // MIG-006：对齐旧页空关键字提示
  keywordRequired: '请输入关键字查询！',
  // MIG-004：对齐旧页提交前确认与取消提示
  confirmSaveContent: '确实要审批吗？',
  cancelSaveNotice: '已经取消了审批操作',
  emptyValue: DEFAULT_EMPTY_TEXT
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

function joinText(parts, separator, fallback) {
  const values = (parts || []).map((item) => normalizeString(item)).filter(Boolean);
  if (!values.length) {
    return typeof fallback === 'undefined' ? DEFAULT_EMPTY_TEXT : fallback;
  }
  return values.join(typeof separator === 'string' ? separator : ' / ');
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
  return data.detail || data.item || data.record || data.data || data;
}

function unwrapList(data) {
  if (Array.isArray(data)) {
    return data;
  }
  if (!data || typeof data !== 'object') {
    return [];
  }
  return data.list || data.items || data.rows || data.records || [];
}

function resolveTotalCount(data, fallbackCount) {
  const item = data || {};
  const count = Number(item.totalCount || item.count || item.total || item.recordCount || fallbackCount);
  return Number.isFinite(count) ? count : fallbackCount;
}

function formatAmount(value) {
  const raw = normalizeString(value);
  if (!raw) {
    return '';
  }
  const numeric = Number(String(raw).replace(/,/g, ''));
  if (!Number.isFinite(numeric)) {
    return raw;
  }
  return `\u00a5${numeric.toLocaleString('en-US', {
    minimumFractionDigits: numeric % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2
  })}`;
}

function buildListCard(item, index) {
  const paid = getText(item, ['PAID', 'paid', 'Id', 'id']);
  const department = formatFieldValue(getText(item, ['Department', 'department']));
  const applyer = formatFieldValue(getText(item, ['Applyer', 'applyer', 'Applier', 'applier']));
  const applyDate = formatFieldValue(getText(item, ['ApplyDate', 'applyDate', 'ApplyDate1', 'applyDate1']));
  const applyType = formatFieldValue(getText(item, ['ApplyType', 'applyType']));
  const applyWay = formatFieldValue(getText(item, ['ApplyWay', 'applyWay']));
  const auditSequence = formatFieldValue(getText(item, ['AuditSequence', 'auditSequence']));
  const auditor = formatFieldValue(getText(item, ['Auditor', 'auditor']));
  const reason = formatFieldValue(normalizeHtmlContent(getText(item, ['ApplyReason', 'applyReason', 'ApplyReason1', 'applyReason1'])));
  const note = formatFieldValue(normalizeHtmlContent(getText(item, ['ApplyNote', 'applyNote', 'ApplyNote1', 'applyNote1'])));

  return {
    id: normalizeString(paid || `purchase-audit-${index + 1}`),
    paid: normalizeString(paid),
    titleText: formatFieldValue(paid),
    applySummary: joinText([department, applyer, applyDate], ' / '),
    typeSummary: joinText([applyType, applyWay], ' / '),
    reason,
    note,
    auditSummary: joinText([auditSequence, auditor], ' / '),
    auditSequence: normalizeString(getText(item, ['AuditSequence', 'auditSequence'])),
    auditor,
    raw: item,
    accentStyle: 'background: linear-gradient(180deg, #2563EB 0%, #60A5FA 100%);',
    pillStyle: 'background: rgba(37, 99, 235, 0.16); color: #1D4ED8;'
  };
}

function buildDetailRows(detail) {
  const rows = [
    { label: TEXTS.applyStatusLabel, value: getText(detail, ['ApplyStatus', 'applyStatus']) },
    { label: TEXTS.departmentLabel, value: getText(detail, ['Department', 'department']) },
    { label: TEXTS.applyTypeLabel, value: getText(detail, ['ApplyType', 'applyType']), wide: true },
    { label: TEXTS.applyWayLabel, value: getText(detail, ['ApplyWay', 'applyWay']) },
    { label: TEXTS.arriveDateLabel, value: getText(detail, ['ApplyArriveDate', 'applyArriveDate', 'ApplyArriveDate1', 'applyArriveDate1']) },
    { label: TEXTS.applyerLabel, value: getText(detail, ['Applyer', 'applyer', 'Applier', 'applier']) },
    { label: TEXTS.applyDateLabel, value: getText(detail, ['ApplyDate', 'applyDate', 'ApplyDate1', 'applyDate1']) },
    { label: TEXTS.applyReasonLabel, value: normalizeHtmlContent(getText(detail, ['ApplyReason', 'applyReason', 'ApplyReason1', 'applyReason1'])), wide: true },
    { label: TEXTS.applyNoteLabel, value: normalizeHtmlContent(getText(detail, ['ApplyNote', 'applyNote', 'ApplyNote1', 'applyNote1'])), wide: true },
    { label: TEXTS.recorderLabel, value: getText(detail, ['Recorder', 'recorder']) },
    { label: TEXTS.recordDateLabel, value: getText(detail, ['RecordDate', 'recordDate']) }
  ];

  return rows
    .map((row) => ({
      label: row.label,
      value: formatFieldValue(row.value),
      wide: Boolean(row.wide)
    }))
    .filter((row) => row.value !== DEFAULT_EMPTY_TEXT);
}

function buildCargoItems(items) {
  return unwrapList(items).map((item, index) => ({
    id: normalizeString(getText(item, ['Id', 'id', 'ID']) || `cargo-${index + 1}`),
    rows: [
      { label: TEXTS.cargoNameLabel, value: formatFieldValue(getText(item, ['CargoName', 'cargoName'])) },
      { label: TEXTS.cargoSpecLabel, value: formatFieldValue(getText(item, ['CargoSpeci', 'cargoSpeci'])) },
      { label: TEXTS.unitLabel, value: formatFieldValue(getText(item, ['Unit', 'unit'])) },
      { label: TEXTS.amountLabel, value: formatFieldValue(getText(item, ['Amount', 'amount'])) },
      { label: TEXTS.priceLabel, value: formatFieldValue(getText(item, ['Price', 'price'])) }
    ].filter((row) => row.value !== DEFAULT_EMPTY_TEXT)
  }));
}

function buildHistoryItems(items) {
  return unwrapList(items).map((item, index) => ({
    id: normalizeString(getText(item, ['Id', 'id', 'ID']) || `history-${index + 1}`),
    rows: [
      { label: TEXTS.auditSequenceLabel, value: formatFieldValue(getText(item, ['AuditSequence', 'auditSequence'])) },
      { label: TEXTS.auditorLabel, value: formatFieldValue(getText(item, ['Auditor', 'auditor'])) },
      { label: TEXTS.opinionLabel, value: formatFieldValue(normalizeHtmlContent(getText(item, ['AuditAdvice', 'auditAdvice']))) },
      { label: TEXTS.resultLabel, value: formatFieldValue(getText(item, ['AuditResult', 'auditResult'])) },
      { label: TEXTS.auditDateLabel, value: formatFieldValue(getText(item, ['AuditDate', 'auditDate'])) }
    ].filter((row) => row.value !== DEFAULT_EMPTY_TEXT)
  }));
}

function getAuditorText(detail, fallbackCard) {
  return formatFieldValue(
    getText(detail, ['Auditor', 'auditor']) ||
    getText(fallbackCard && fallbackCard.raw, ['Auditor', 'auditor']) ||
    (fallbackCard && fallbackCard.auditor)
  );
}

function getAuditSequenceText(detail, fallbackCard) {
  return formatFieldValue(
    getText(detail, ['AuditSequence', 'auditSequence']) ||
    getText(fallbackCard && fallbackCard.raw, ['AuditSequence', 'auditSequence']) ||
    (fallbackCard && fallbackCard.auditSequence)
  );
}

function buildDetailRowPairs(rows) {
  const pairs = [];
  let left = null;

  rows.forEach((row) => {
    if (row.wide) {
      if (left) {
        pairs.push({ id: left.label, left, right: null, single: true });
        left = null;
      }
      pairs.push({ id: row.label, left: row, right: null, wide: true });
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
  const alpha = (0.28 * normalizedProgress).toFixed(3);
  const blur = (10 * normalizedProgress).toFixed(2);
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

function createInitialFormData() {
  return {
    auditSequence: '',
    auditor: '',
    auditResult: '',
    auditOpinion: ''
  };
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  behaviors: [overlayBackIntercept],

  data: {
    texts: TEXTS,
    resultOptions: RESULT_OPTIONS,
    skeletonRows: [0, 1, 2],
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    pageLockStyle: '',
    pageContentLockStyle: '',
    keyword: '',
    isSearchVisible: false,
    filterMode: FILTER_ALL,
    isSearchExpanded: false,
    isEntered: false,
    isLoading: false,
    isLoadingMore: false,
    hasListError: false,
    listLoadState: 'hidden',
    showLoadingOverlay: false,
    hasLoaded: false,
    listData: [],
    totalCount: 0,
    // MIG-011：弹窗标题动态拼接采购单号，对齐旧弹窗"采购审批__PA-..."
    popupTitle: TEXTS.popupTitle,
    isPopupVisible: false,
    isPopupEntered: false,
    popupPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
    popupBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
    isPopupContentEntered: false,
    isDetailLoading: false,
    isSubmitting: false,
    activeIndex: -1,
    activeCard: null,
    detailInfo: {},
    detailRows: [],
    detailRowPairs: [],
    cargoItems: [],
    historyItems: [],
    resultIndex: 0,
    formData: createInitialFormData()
  },

  onLoad() {
    this.syncNavLayout();
    this.loadList();
  },

  onShow() {
    this.syncNavLayout();
  },

  onPageScroll(e) {
    this._pageScrollTop = Math.max(0, Number((e && e.scrollTop) || 0));
  },

  onPullDownRefresh() {
    // 下拉刷新沿用已提交的关键字快照，不读取正在编辑的输入
    this.loadList(this._committedKeyword || '');
  },

  onReachBottom() {
    if (this.data.isPopupVisible) {
      return;
    }
    this.getPurchasePagination().loadMore();
  },

  onUnload() {
    ['_enterTimer', '_searchTimer', '_loadingOverlayTimer', '_popupEnterTimer', '_popupCloseTimer', '_popupContentTimer'].forEach((key) => {
      if (this[key]) {
        clearTimeout(this[key]);
        this[key] = null;
      }
    });
    this._disposed = true;
    if (this._pagination) {
      this._pagination.dispose();
      this._pagination = null;
    }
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

  triggerContentEnter() {
    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }
    this.setData({ isEntered: false });
    this._enterTimer = setTimeout(() => {
      this._enterTimer = null;
      this.setData({ isEntered: true });
    }, ENTER_DELAY_MS);
  },

  clearPopupTimers() {
    ['_popupEnterTimer', '_popupCloseTimer', '_popupContentTimer'].forEach((key) => {
      if (this[key]) {
        clearTimeout(this[key]);
        this[key] = null;
      }
    });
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
    if (!touch || (!this._popupTouchStartX && !this._popupTouchStartY)) {
      return;
    }
    const deltaX = (Number(touch.clientX) || 0) - this._popupTouchStartX;
    const deltaY = (Number(touch.clientY) || 0) - this._popupTouchStartY;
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
      this.closePopup();
      return;
    }
    if (offset > 0) {
      this.setPopupVisualState(0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      return;
    }
    this.setPopupVisualState(0, DRAWER_PANEL_TRANSITION, 1, DRAWER_BACKDROP_TRANSITION);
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
      popupPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
      popupBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
      isPopupContentEntered: false,
      isDetailLoading: false,
      isSubmitting: false,
      activeIndex: -1,
      activeCard: null,
      popupTitle: TEXTS.popupTitle,
      detailInfo: {},
      detailRows: [],
      detailRowPairs: [],
      cargoItems: [],
      historyItems: [],
      resultIndex: 0,
      formData: createInitialFormData()
    }, extraData || {}));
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

  handleRequestFailure(result, fallbackMessage) {
    if (auth.isAuthFailure(result)) {
      auth.handleUnauthorized({ message: result.msg || '登录状态已失效，请重新登录', context: result.context, isCurrent: () => !this._disposed });
      return true;
    }
    wx.showToast({ title: (result && result.msg) || fallbackMessage || TEXTS.loadFailed, icon: 'none' });
    return true;
  },

  onFilterTap(e) {
    const mode = normalizeString(e.currentTarget.dataset.mode) || FILTER_ALL;
    if (mode === this.data.filterMode) {
      return;
    }
    this.setData({
      filterMode: mode,
      hasLoaded: false
    });
    this.loadList();
  },

  onKeywordInput(e) {
    this.setData({ keyword: normalizeString(e.detail.value) });
  },

  onKeywordConfirm() {
    this.submitSearch();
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
    // MIG-006：对齐旧页 btnsearchclick，空关键字提示且不发请求
    const keyword = normalizeString(this.data.keyword);
    if (!keyword) {
      wx.showToast({ title: TEXTS.keywordRequired, icon: 'none' });
      return;
    }
    this.loadList(keyword);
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

  getPurchasePagination() {
    if (!this._pagination) {
      this._pagination = createPagination({
        pageSize: DEFAULT_PAGE_SIZE,
        fetchPage: (request) => this.fetchPurchasePage(request),
        onChange: (state, event) => this.applyPurchasePagination(state, event)
      });
    }
    return this._pagination;
  },

  loadList(keywordOverride) {
    if (this._disposed) {
      return Promise.resolve();
    }
    // 关键字在提交时写入快照，追加与失败重试只使用快照，不读取正在编辑的输入
    const keyword = typeof keywordOverride === 'string'
      ? normalizeString(keywordOverride)
      : normalizeString(this.data.keyword);
    this._committedKeyword = keyword;
    return this.getPurchasePagination().reload({ filterMode: this.data.filterMode, keyword });
  },

  retryPurchaseList() {
    if (this._disposed || this.data.isLoading || this.data.isLoadingMore) {
      return;
    }
    return this.getPurchasePagination().retry();
  },

  async fetchPurchasePage({ query, pageNo, pageSize, loadedCount }) {
    const result = await requestQuickApplyApi(REQUEST_ENDPOINTS.list, {
      filterMode: query.filterMode,
      keyword: query.keyword,
      pageNo,
      pageSize
    });
    if (!result || typeof result !== 'object' || result.success === false) {
      const error = new Error((result && result.msg) || TEXTS.loadFailed);
      error.result = result;
      throw error;
    }

    const data = result.data || {};
    const list = unwrapList(data).map((item, index) => buildListCard(item, loadedCount + index));
    const totalCount = resolveTotalCount(data, loadedCount + list.length);
    const safeTotalCount = Math.max(totalCount, loadedCount + list.length);
    return {
      list,
      pageNo: Number(data.pageNo) || pageNo,
      pageSize: Number(data.pageSize) || pageSize,
      totalCount: safeTotalCount,
      hasMore: typeof data.hasMore === 'boolean' ? data.hasMore : pageNo * pageSize < safeTotalCount
    };
  },

  applyPurchasePagination(state, event) {
    let listLoadState = 'hidden';
    if (state.list.length && !state.isLoading) {
      listLoadState = state.isLoadingMore ? 'loading' : state.errorPhase === 'more' ? 'error' : !state.hasMore ? 'finished' : 'hidden';
    }
    const loadingData = {
      isLoading: state.isLoading,
      isLoadingMore: state.isLoadingMore,
      hasListError: state.errorPhase === 'reload',
      listLoadState
    };
    if (event.type === 'start') {
      // 新查询使上一轮入场动画失效，旧卡片保留到新结果就绪；首屏/刷新显示骨架遮罩
      if (this._enterTimer) {
        clearTimeout(this._enterTimer);
        this._enterTimer = null;
      }
      if (state.isLoading) {
        if (this._loadingOverlayTimer) {
          clearTimeout(this._loadingOverlayTimer);
          this._loadingOverlayTimer = null;
        }
        this.setData(Object.assign({}, loadingData, { showLoadingOverlay: true }));
        return;
      }
      this.setData(loadingData);
      return;
    }
    if (event.type === 'discarded') {
      this.setData(loadingData);
      wx.stopPullDownRefresh();
      return;
    }

    this.setData(Object.assign({}, loadingData, {
      listData: state.list,
      totalCount: state.totalCount,
      hasLoaded: state.hasLoaded
    }));
    // 骨架遮罩延迟退出，沿用原 LOADING_EXIT_MS
    if (this._loadingOverlayTimer) {
      clearTimeout(this._loadingOverlayTimer);
    }
    this._loadingOverlayTimer = setTimeout(() => {
      this._loadingOverlayTimer = null;
      this.setData({ showLoadingOverlay: false });
    }, LOADING_EXIT_MS);
    if (event.type === 'error') {
      // 普通失败由空态/底部组件提示；登录失效继续走原业务处理
      const result = state.error && state.error.result;
      if (result && auth.isAuthFailure(result)) {
        this.handleRequestFailure(result, TEXTS.loadFailed);
      }
    }
    if (event.type === 'success' && !event.append) {
      this.triggerContentEnter();
    }
    wx.stopPullDownRefresh();
  },

  async onCardTap(e) {
    const index = Number(e.currentTarget.dataset.index);
    const activeCard = this.data.listData[index];
    if (!activeCard) {
      return;
    }

    this.clearPopupTimers();
    this.resetPopupDragState();
    this.lockPageScroll();
    this.resetPopupState({
      isPopupVisible: true,
      isPopupEntered: false,
      popupPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
      popupBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
      isDetailLoading: true,
      activeIndex: index,
      activeCard,
      // MIG-011：对齐旧弹窗标题"采购审批__PA-..."
      popupTitle: activeCard.paid ? `${TEXTS.popupTitle}__${activeCard.paid}` : TEXTS.popupTitle,
      detailInfo: {},
      detailRows: [],
      detailRowPairs: [],
      cargoItems: [],
      historyItems: [],
      resultIndex: 0,
      formData: createInitialFormData()
    });
    this._popupEnterTimer = setTimeout(() => {
      this._popupEnterTimer = null;
      if (this.data.isPopupVisible) {
        this.setData({ isPopupEntered: true });
        this.setPopupVisualState(DRAWER_OPEN_TRANSLATE, DRAWER_PANEL_TRANSITION, 1, DRAWER_BACKDROP_TRANSITION);
      }
    }, POPUP_ENTER_DELAY_MS);

    await this.loadPopupData(activeCard);
  },

  async loadPopupData(card) {
    const raw = (card && card.raw) || {};
    const paid = normalizeString(getText(raw, ['PAID', 'paid']) || card.paid || card.id);

    try {
      const detailResult = await this.requestApi(
        REQUEST_ENDPOINTS.detail,
        { paid, PAID: paid, id: paid },
        TEXTS.detailFailed
      );

      if (!this.data.isPopupVisible || this._popupCloseTimer) {
        return;
      }
      if (!detailResult) {
        this.closePopup();
        return;
      }

      const detailData = detailResult.data || {};
      const detailInfo = Object.assign({}, raw, unwrapRecord(detailData));
      const detailRows = buildDetailRows(detailInfo);
      const cargoItems = buildCargoItems(detailData.items || detailData.Items || detailData.cargoItems);
      let historyItems = [];
      const historyResult = await this.requestApi(
        REQUEST_ENDPOINTS.history,
        { paid, PAID: paid, id: paid },
        TEXTS.detailFailed
      );
      if (historyResult) {
        historyItems = buildHistoryItems((historyResult.data || {}).list || historyResult.data);
      }
      this.setData({
        isDetailLoading: false,
        detailInfo,
        detailRows,
        detailRowPairs: buildDetailRowPairs(detailRows),
        cargoItems,
        historyItems,
        formData: Object.assign(createInitialFormData(), {
          auditSequence: getAuditSequenceText(detailInfo, card),
          auditor: getAuditorText(detailInfo, card)
        })
      });
      if (!this.data.isPopupContentEntered) {
        this.triggerPopupContentEnter(POPUP_CONTENT_ENTER_DELAY_MS);
      }
    } catch (error) {
      if (!this.data.isPopupVisible || this._popupCloseTimer) {
        return;
      }
      this.setData({ isDetailLoading: false });
      wx.showToast({ title: (error && error.message) || TEXTS.detailFailed, icon: 'none' });
    }
  },

  onResultChange(e) {
    const resultIndex = Number(e.detail.value) || 0;
    const auditResult = normalizeString(RESULT_OPTIONS[resultIndex]);
    this.setData({
      resultIndex,
      'formData.auditResult': resultIndex > 0 ? auditResult : ''
    });
  },

  onAuditOpinionInput(e) {
    this.setData({
      'formData.auditOpinion': normalizeString(e.detail.value)
    });
  },

  async submitAudit() {
    if (this.data.isDetailLoading || this.data.isSubmitting) {
      return;
    }

    const formData = this.data.formData || createInitialFormData();
    const auditResult = normalizeString(formData.auditResult);
    if (!auditResult) {
      wx.showToast({ title: TEXTS.resultRequired, icon: 'none' });
      return;
    }

    // MIG-004：对齐旧网页 confirm("确实要审批吗？")，取消时提示"已经取消了审批操作"
    const confirmed = await new Promise((resolve) => {
      wx.showModal({
        title: '提示',
        content: TEXTS.confirmSaveContent,
        confirmText: '确定',
        cancelText: '取消',
        success: (res) => resolve(!!res.confirm),
        fail: () => resolve(false)
      });
    });
    if (!confirmed) {
      wx.showToast({ title: TEXTS.cancelSaveNotice, icon: 'none' });
      return;
    }

    const activeCard = this.data.activeCard || {};
    const raw = activeCard.raw || {};
    const paid = normalizeString(getText(raw, ['PAID', 'paid']) || activeCard.paid || activeCard.id);
    const auditOpinion = normalizeString(formData.auditOpinion);

    this.setData({ isSubmitting: true });

    try {
      const result = await this.requestApi(
        REQUEST_ENDPOINTS.save,
        {
          paid,
          PAID: paid,
          id: paid,
          auditSequence: normalizeString(formData.auditSequence || getText(raw, ['AuditSequence', 'auditSequence']) || activeCard.auditSequence),
          auditResult,
          adultResult: auditResult,
          auditAdvice: auditOpinion,
          adultAdvice: auditOpinion,
          auditOpinion,
          remark: auditOpinion,
          remarks: auditOpinion
        },
        TEXTS.saveFailed
      );

      if (!result) {
        return;
      }

      wx.showToast({ title: result.msg || TEXTS.saveSuccess, icon: 'success' });
      this.closePopup();
      await this.loadList(this._committedKeyword || '');
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.saveFailed, icon: 'none' });
    } finally {
      this.setData({ isSubmitting: false });
    }
  },

  closePopup() {
    if (!this.data.isPopupVisible) {
      return;
    }

    this.clearPopupTimers();
    this.resetPopupDragState();
    this.setData({
      isPopupEntered: false,
      isDetailLoading: false,
      isSubmitting: false
    });
    this.setPopupVisualState(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION, 0, DRAWER_BACKDROP_TRANSITION);
    this._popupCloseTimer = setTimeout(() => {
      this._popupCloseTimer = null;
      this.resetPopupState();
      this.releasePageScrollLock();
    }, POPUP_EXIT_MS);
  },

  noop() {},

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
    if (self.data.isSearchVisible) {
      list.push(function () {
        var payload = {};
        payload['isSearchVisible'] = false;
        payload['isSearchExpanded'] = false;
        self.setData(payload);
      });
    }
    return list;
  },

}, {"title":"采购审批","customNavigation":true}));
