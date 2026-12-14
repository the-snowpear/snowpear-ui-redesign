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
const DEFAULT_PAGE_SIZE = 20;

const REQUEST_ENDPOINTS = {
  list: '/api/ReviewConfirmation/GetPaymentAuditList',
  detail: '/api/ReviewConfirmation/GetPaymentAuditDetail',
  save: '/api/ReviewConfirmation/SavePaymentAudit'
};

const RESULT_OPTIONS = ['\u8bf7\u9009\u62e9', '\u540c\u610f', '\u4e0d\u540c\u610f'];

const TEXTS = {
  pageTitle: '\u4ed8\u6b3e\u5ba1\u6279',
  sectionTitle: '\u5f85\u5ba1\u6279\u4ed8\u6b3e',
  searchPlaceholder: '\u641c\u7d22\u5173\u8054\u53f7\u7801\u3001\u5ba2\u6237\u3001\u4ed8\u6b3e\u65b9\u5f0f\u3001\u7533\u8bf7\u4eba\u3001\u533a\u57df\u6216\u6536\u6b3e\u4fe1\u606f',
  searchAction: '\u641c\u7d22',
  clearAction: '\u6e05\u7a7a',
  countPrefix: '\u5171 ',
  countSuffix: ' \u6761\u5f85\u5ba1\u6279',
  filterAll: '\u5168\u90e8',
  filterMine: '\u672c\u4eba',
  refNoLabel: '\u5173\u8054\u53f7\u7801',
  customerLabel: '\u7528\u6237\u540d\u79f0',
  paymentLabel: '\u4ed8\u6b3e',
  applyLabel: '\u7533\u8bf7',
  auditorLabel: '\u5ba1\u6838\u4eba',
  remarksLabel: '\u5907\u6ce8',
  purchaseTypeLabel: '\u91c7\u8d2d\u7c7b\u522b',
  deadlineLabel: '\u4ed8\u6b3e\u671f\u9650',
  paymentTypeLabel: '\u4ed8\u6b3e\u65b9\u5f0f',
  amountLabel: '\u4ed8\u6b3e\u91d1\u989d',
  recorderLabel: '\u7533\u8bf7\u4eba',
  areaLabel: '\u4ed8\u6b3e\u533a\u57df',
  recoderDateLabel: '\u7533\u8bf7\u65e5\u671f',
  acceptNameLabel: '\u6536\u6b3e\u4eba',
  acceptBankLabel: '\u6536\u6b3e\u94f6\u884c',
  acceptAccountLabel: '\u6536\u6b3e\u8d26\u6237',
  resultLabel: '\u5ba1\u6838\u7ed3\u679c',
  opinionLabel: '\u5ba1\u6838\u610f\u89c1',
  emptyTitle: '\u6682\u65e0\u5f85\u5ba1\u6279\u4ed8\u6b3e',
  emptySubtitle: '\u53ef\u5c1d\u8bd5\u5207\u6362\u7b5b\u9009\u6216\u8f93\u5165\u5173\u952e\u5b57\u91cd\u65b0\u641c\u7d22',
  loadFailed: '\u52a0\u8f7d\u4ed8\u6b3e\u5ba1\u6279\u5217\u8868\u5931\u8d25',
  detailFailed: '\u52a0\u8f7d\u4ed8\u6b3e\u8be6\u60c5\u5931\u8d25',
  detailLoading: '\u8be6\u60c5\u52a0\u8f7d\u4e2d...',
  saveFailed: '\u63d0\u4ea4\u4ed8\u6b3e\u5ba1\u6279\u5931\u8d25',
  saveSuccess: '\u4ed8\u6b3e\u5ba1\u6279\u5df2\u63d0\u4ea4',
  bindRequired: '\u8bf7\u5148\u7ed1\u5b9a\u5458\u5de5\u8d26\u53f7',
  invalidResponse: '\u670d\u52a1\u8fd4\u56de\u683c\u5f0f\u4e0d\u6b63\u786e',
  resultRequired: '\u8bf7\u9009\u62e9\u5ba1\u6838\u7ed3\u679c',
  popupTitle: '\u4ed8\u6b3e\u7533\u8bf7\u5ba1\u6279',
  popupSubtitle: '\u7533\u8bf7\u4fe1\u606f',
  formTitle: '\u4ed8\u6b3e\u5ba1\u6279',
  detailTitle: '\u7533\u8bf7\u4fe1\u606f',
  closeAction: '\u5173\u95ed',
  submitAction: '\u786e\u8ba4',
  submittingAction: '\u63d0\u4ea4\u4e2d...',
  loadingMore: '加载中...',
  noMore: '没有更多了',
  retryHint: '加载失败，请重试',
  retryRefresh: '重试刷新',
  retrying: '正在加载...',
  confirmAuditContent: '确实要审批吗？',
  cancelAuditNotice: '已经取消了审批操作',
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
  const paymentId = getText(item, ['PaymentId', 'paymentId', 'Payment_ID', 'payment_ID']);
  const refNoId = formatFieldValue(getText(item, ['RefNoID', 'refNoID', 'RefNoId', 'refNoId', 'RefNo', 'refNo']));
  const customerName = formatFieldValue(getText(item, ['Customer', 'customer', 'CustomerName', 'customerName']));
  const purchaseType = formatFieldValue(getText(item, ['PurchaseType', 'purchaseType']));
  const paymentType = formatFieldValue(getText(item, ['PaymentType', 'paymentType']));
  const amountText = formatFieldValue(formatAmount(getText(item, ['ApplyAmount', 'applyAmount'])));
  const deadlineRaw = normalizeString(getText(item, ['Deadline', 'deadline', 'Deadline1', 'deadline1']));
  // 对齐旧页卡片文案：付款期限带“前”后缀（MIG-007）
  const deadline = formatFieldValue(deadlineRaw ? `${deadlineRaw}前` : '');
  const recoder = formatFieldValue(getText(item, ['Recoder', 'recoder', 'Recorder', 'recorder']));
  const recoderDate = formatFieldValue(getText(item, ['RecoderDate', 'recoderDate', 'RecoderDate1', 'recoderDate1']));
  const area = formatFieldValue(getText(item, ['FKArea', 'fkArea', 'Area', 'area']));
  const auditor = formatFieldValue(getText(item, ['AdultWorker', 'adultWorker', 'Auditor', 'auditor']));
  const remarksRaw = normalizeHtmlContent(getText(item, ['Remarks', 'remarks', 'Remarks1', 'remarks1']));
  const remarks = formatFieldValue(remarksRaw);

  return {
    id: normalizeString(paymentId || getText(item, ['Id', 'id']) || `payment-audit-${index + 1}`),
    paymentId: normalizeString(paymentId),
    refNoId,
    customerName,
    requestSummary: joinText([area, recoder, recoderDate], ' / '),
    paymentSummary: joinText([paymentType, deadline], ' / '),
    contentSummary: joinText([purchaseType, amountText], ' / '),
    auditor,
    remarks,
    hasRemarks: Boolean(remarksRaw),
    raw: item,
    accentStyle: 'background: linear-gradient(180deg, #2563EB 0%, #60A5FA 100%);',
    pillStyle: 'background: rgba(37, 99, 235, 0.16); color: #1D4ED8;'
  };
}

function buildDetailRows(detail) {
  const rows = [
    { label: TEXTS.customerLabel, value: getText(detail, ['Customer', 'customer', 'CustomerName', 'customerName']) },
    { label: TEXTS.refNoLabel, value: getText(detail, ['RefNoID', 'refNoID', 'RefNoId', 'refNoId', 'RefNo', 'refNo']) },
    { label: TEXTS.purchaseTypeLabel, value: getText(detail, ['PurchaseType', 'purchaseType']) },
    { label: TEXTS.paymentTypeLabel, value: getText(detail, ['PaymentType', 'paymentType']) },
    { label: TEXTS.amountLabel, value: formatAmount(getText(detail, ['ApplyAmount', 'applyAmount'])) },
    { label: TEXTS.areaLabel, value: getText(detail, ['FKArea', 'fkArea', 'Area', 'area']) },
    { label: TEXTS.deadlineLabel, value: getText(detail, ['Deadline', 'deadline', 'Deadline1', 'deadline1']) },
    { label: TEXTS.acceptNameLabel, value: getText(detail, ['AcceptName', 'acceptName']) },
    { label: TEXTS.acceptBankLabel, value: getText(detail, ['AcceptBank', 'acceptBank']) },
    { label: TEXTS.acceptAccountLabel, value: getText(detail, ['AcceptAccount', 'acceptAccount']) },
    { label: TEXTS.recorderLabel, value: getText(detail, ['Recoder', 'recoder', 'Recorder', 'recorder']) },
    { label: TEXTS.recoderDateLabel, value: getText(detail, ['RecoderDate', 'recoderDate', 'RecoderDate1', 'recoderDate1']) },
    { label: TEXTS.remarksLabel, value: normalizeHtmlContent(getText(detail, ['Remarks', 'remarks', 'Remarks1', 'remarks1'])), wide: true }
  ];

  // 对齐旧页申请信息：字段固定展示，空值显示占位不隐藏（MIG-006）
  return rows
    .map((row) => ({
      label: row.label,
      value: formatFieldValue(row.value),
      wide: Boolean(row.wide)
    }));
}

function getAuditorText(detail, fallbackCard) {
  return formatFieldValue(
    getText(detail, ['AdultWorker', 'adultWorker', 'Auditor', 'auditor']) ||
    getText(fallbackCard && fallbackCard.raw, ['AdultWorker', 'adultWorker', 'Auditor', 'auditor']) ||
    (fallbackCard && fallbackCard.auditor)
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
    showLoadingOverlay: false,
    hasListError: false,
    listLoadState: 'hidden',
    hasLoaded: false,
    listData: [],
    totalCount: 0,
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
    // 下拉刷新沿用已提交的查询快照，不读取正在编辑的输入
    this.loadList(this._committedKeyword || '', this._committedFilterMode || FILTER_ALL);
  },

  onReachBottom() {
    if (this.data.isPopupVisible) {
      return;
    }
    this.getPaymentPagination().loadMore();
  },

  onUnload() {
    this._disposed = true;
    if (this._pagination) {
      this._pagination.dispose();
      this._pagination = null;
    }
    ['_enterTimer', '_searchTimer', '_loadingOverlayTimer', '_popupEnterTimer', '_popupCloseTimer', '_popupContentTimer'].forEach((key) => {
      if (this[key]) {
        clearTimeout(this[key]);
        this[key] = null;
      }
    });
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

  // 首屏/刷新骨架覆盖层：分页 start 时打开，结果就绪后延迟退出
  showListLoadingOverlay() {
    if (this._loadingOverlayTimer) {
      clearTimeout(this._loadingOverlayTimer);
      this._loadingOverlayTimer = null;
    }
    this.setData({ showLoadingOverlay: true });
  },

  hideListLoadingOverlay() {
    if (this._loadingOverlayTimer) {
      clearTimeout(this._loadingOverlayTimer);
    }
    this._loadingOverlayTimer = setTimeout(() => {
      this._loadingOverlayTimer = null;
      this.setData({ showLoadingOverlay: false });
    }, LOADING_EXIT_MS);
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
      detailInfo: {},
      detailRows: [],
      detailRowPairs: [],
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
    if (this.data.isLoading) {
      return;
    }
    const mode = normalizeString(e.currentTarget.dataset.mode) || FILTER_ALL;
    if (mode === this.data.filterMode) {
      return;
    }
    this.setData({ filterMode: mode });
    this.loadList();
  },

  onKeywordInput(e) {
    this.setData({ keyword: normalizeString(e.detail.value) });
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

  getPaymentPagination() {
    if (!this._pagination) {
      this._pagination = createPagination({
        pageSize: DEFAULT_PAGE_SIZE,
        fetchPage: (request) => this.fetchPaymentPage(request),
        onChange: (state, event) => this.applyPaymentPagination(state, event)
      });
    }
    return this._pagination;
  },

  loadList(keywordOverride, filterModeOverride) {
    if (this._disposed) {
      return Promise.resolve();
    }
    // 关键字与筛选在提交时写入快照，追加与失败重试只使用快照，不读取正在编辑的输入
    const keyword = typeof keywordOverride === 'string'
      ? normalizeString(keywordOverride)
      : normalizeString(this.data.keyword);
    const filterMode = normalizeString(filterModeOverride) || normalizeString(this.data.filterMode) || FILTER_ALL;
    this._committedKeyword = keyword;
    this._committedFilterMode = filterMode;
    return this.getPaymentPagination().reload({ filterMode, keyword });
  },

  retryPaymentList() {
    if (this._disposed || this.data.isLoading || this.data.isLoadingMore) {
      return;
    }
    return this.getPaymentPagination().retry();
  },

  async fetchPaymentPage({ query, pageNo, pageSize, loadedCount }) {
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

  applyPaymentPagination(state, event) {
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
      // 新查询使上一轮入场动画失效，旧卡片保留到新结果就绪
      if (this._enterTimer) {
        clearTimeout(this._enterTimer);
        this._enterTimer = null;
      }
      if (!event.append) {
        this.showListLoadingOverlay();
      }
      this.setData(loadingData);
      return;
    }
    if (event.type === 'discarded') {
      this.hideListLoadingOverlay();
      this.setData(loadingData);
      wx.stopPullDownRefresh();
      return;
    }

    this.hideListLoadingOverlay();
    this.setData(Object.assign({}, loadingData, {
      listData: state.list,
      totalCount: state.totalCount,
      hasLoaded: state.hasLoaded
    }));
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
      detailInfo: {},
      detailRows: [],
      detailRowPairs: [],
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
    const id = normalizeString(getText(raw, ['PaymentId', 'paymentId', 'Payment_ID', 'payment_ID']) || card.paymentId || card.id);

    try {
      const detailResult = await this.requestApi(
        REQUEST_ENDPOINTS.detail,
        { id, paymentId: id },
        TEXTS.detailFailed
      );

      if (!this.data.isPopupVisible || this._popupCloseTimer) {
        return;
      }
      if (!detailResult) {
        this.closePopup();
        return;
      }

      const detailInfo = Object.assign({}, raw, unwrapRecord(detailResult.data));
      const detailRows = buildDetailRows(detailInfo);
      this.setData({
        isDetailLoading: false,
        detailInfo,
        detailRows,
        detailRowPairs: buildDetailRowPairs(detailRows),
        formData: Object.assign(createInitialFormData(), {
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

    // 对齐旧网页 confirm("确实要审批吗？")，取消时提示"已经取消了审批操作"（MIG-003）
    const confirmed = await new Promise((resolve) => {
      wx.showModal({
        title: '提示',
        content: TEXTS.confirmAuditContent,
        confirmText: '确定',
        cancelText: '取消',
        success: (res) => resolve(!!res.confirm),
        fail: () => resolve(false)
      });
    });
    if (!confirmed) {
      wx.showToast({ title: TEXTS.cancelAuditNotice, icon: 'none' });
      return;
    }

    const activeCard = this.data.activeCard || {};
    const raw = activeCard.raw || {};
    const id = normalizeString(getText(raw, ['PaymentId', 'paymentId', 'Payment_ID', 'payment_ID']) || activeCard.paymentId || activeCard.id);
    const auditor = normalizeString(formData.auditor || getText(raw, ['AdultWorker', 'adultWorker', 'Auditor', 'auditor']) || activeCard.auditor);
    const auditOpinion = normalizeString(formData.auditOpinion);

    this.setData({ isSubmitting: true });

    try {
      const result = await this.requestApi(
        REQUEST_ENDPOINTS.save,
        {
          id,
          paymentId: id,
          adultWorker: auditor,
          auditor,
          auditResult,
          auditAdvice: auditOpinion,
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
      await this.loadList(this._committedKeyword || '', this._committedFilterMode || FILTER_ALL);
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

}, {"title":"付款审批","customNavigation":true}));
