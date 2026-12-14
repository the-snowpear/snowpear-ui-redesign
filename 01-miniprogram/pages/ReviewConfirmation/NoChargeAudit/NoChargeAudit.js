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
const REQUEST_ENDPOINTS = {
  list: '/api/ReviewConfirmation/GetNoChargeAuditList',
  detail: '/api/ReviewConfirmation/GetNoChargeAuditDetail',
  save: '/api/ReviewConfirmation/SaveNoChargeAudit'
};

const DETAIL_TABS = [
  { key: 'audit', label: '\u6536\u8d39\u5355\u786e\u8ba4' },
  { key: 'info', label: '\u8be6\u60c5' },
  { key: 'history', label: '\u8d39\u7528\u5c65\u5386' }
];

const TEXTS = {
  pageTitle: '\u65e0\u6536\u8d39\u786e\u8ba4',
  sectionTitle: '\u5f85\u786e\u8ba4\u65e0\u6536\u8d39',
  searchPlaceholder: '\u641c\u7d22\u5ba2\u6237\u3001\u8bbe\u5907\u3001\u63d0\u4ea4\u4eba\u6216 RefNo',
  searchButton: '\u641c\u7d22',
  clearButton: '\u6e05\u7a7a',
  countPrefix: '\u5171 ',
  countSuffix: ' \u6761\u5f85\u786e\u8ba4',
  emptyTitle: '\u6682\u65e0\u5f85\u786e\u8ba4\u5355\u636e',
  emptySubtitle: '\u53ef\u4ee5\u4f7f\u7528\u641c\u7d22\u6761\u4ef6\u91cd\u65b0\u7b5b\u9009',
  loadFailed: '\u52a0\u8f7d\u65e0\u6536\u8d39\u786e\u8ba4\u5217\u8868\u5931\u8d25',
  retryHint: '\u52a0\u8f7d\u5931\u8d25\uff0c\u8bf7\u91cd\u8bd5',
  retryRefresh: '\u91cd\u8bd5\u5237\u65b0',
  retrying: '\u6b63\u5728\u52a0\u8f7d...',
  loadingMore: '\u52a0\u8f7d\u4e2d...',
  noMore: '\u6ca1\u6709\u66f4\u591a\u4e86',
  detailFailed: '\u52a0\u8f7d\u65e0\u6536\u8d39\u8be6\u60c5\u5931\u8d25',
  detailLoading: '\u8be6\u60c5\u52a0\u8f7d\u4e2d...',
  confirmingText: '\u786e\u8ba4\u4e2d...',
  saveConfirmTitle: '\u786e\u8ba4\u4fdd\u5b58',
  saveConfirmContent: '\u786e\u5b9e\u8981\u4fdd\u5b58\u5ba1\u6838\u5417\uff1f',
  saveCancelText: '\u4f60\u5df2\u53d6\u6d88\u4fdd\u5b58',
  saveFailed: '\u786e\u8ba4\u65e0\u6536\u8d39\u5931\u8d25',
  saveSuccess: '\u65e0\u6536\u8d39\u5df2\u786e\u8ba4',
  bindRequired: '\u8bf7\u5148\u7ed1\u5b9a\u5458\u5de5\u8d26\u53f7',
  invalidResponse: '\u670d\u52a1\u8fd4\u56de\u683c\u5f0f\u4e0d\u6b63\u786e',
  popupTitle: '\u65e0\u6536\u8d39\u786e\u8ba4',
  popupSubtitle: '\u8bf7\u6838\u5bf9\u65e0\u6536\u8d39\u63d0\u4ea4\u4fe1\u606f',
  confirmTitle: '\u6536\u8d39\u5355\u786e\u8ba4',
  detailTitle: '\u76f8\u5173\u4fe1\u606f',
  historyTitle: '\u8d39\u7528\u5c65\u5386',
  historyEmpty: '\u6682\u65e0\u8d39\u7528\u5c65\u5386',
  submitterLabel: '\u63d0\u4ea4\u4eba',
  submitTimeLabel: '\u63d0\u4ea4\u65f6\u95f4',
  customerLabel: '\u533b\u9662\u540d\u79f0',
  deviceLabel: '\u8bbe\u5907\u578b\u53f7',
  refNoLabel: 'RefNo',
  requestDateLabel: '\u6d3e\u5de5\u65e5\u671f',
  serviceTypeLabel: '\u7ef4\u4fee\u7c7b\u578b',
  areaLabel: '\u533a\u57df',
  regionLabel: '\u7701\u4efd',
  cityLabel: '\u57ce\u5e02',
  buLabel: 'BU',
  apparatusIdLabel: '\u8bbe\u5907\u7f16\u53f7',
  noChargeReasonLabel: '\u65e0\u6536\u8d39\u7406\u7531',
  troubleDescriptionLabel: '\u6545\u969c\u5185\u5bb9',
  confirmButton: '\u786e\u8ba4',
  closeButton: '\u5173\u95ed',
  cancelButton: '\u53d6\u6d88',
  submitLineLabel: '\u63d0\u4ea4',
  reasonLineLabel: '\u7406\u7531',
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

function joinText(parts, fallback = DEFAULT_EMPTY_TEXT) {
  const values = (parts || []).map((item) => normalizeString(item)).filter(Boolean);
  return values.length ? values.join(' / ') : fallback;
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
  const count = Number(
    item.totalCount
    || item.count
    || item.total
    || item.recordCount
    || fallbackCount
  );
  return Number.isFinite(count) ? count : fallbackCount;
}

function clampDrawerProgress(progress) {
  const value = Number(progress);
  if (!Number.isFinite(value)) {
    return 0;
  }
  return Math.max(0, Math.min(1, value));
}

function buildDrawerPanelStyle(translateY, transition) {
  const normalizedTranslate = typeof translateY === 'number'
    ? `${Math.max(0, translateY)}px`
    : (translateY || DRAWER_OPEN_TRANSLATE);

  return `transform: translate3d(0, ${normalizedTranslate}, 0); transition: ${transition || 'none'};`;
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

function buildListCard(item, index) {
  const refNo = getText(item, ['RefNo', 'refNo']);
  const customerName = formatFieldValue(getText(item, ['CustomerName', 'customerName']));
  const apparatusModel = formatFieldValue(getText(item, ['ApparatusModel', 'apparatusModel']));
  const submitter = formatFieldValue(getText(item, ['JDEImportPerson', 'jdeImportPerson', 'Submitter', 'submitter']));
  const submitTime = formatFieldValue(getText(item, ['JDEImportDate', 'jdeImportDate', 'SubmitTime', 'submitTime']));
  const noChargeReason = formatFieldValue(getText(item, ['NoChargeReason', 'noChargeReason']));
  const troubleDescription = formatFieldValue(getText(item, ['TroubleDescription', 'troubleDescription']));
  const requesterBy = formatFieldValue(getText(item, ['RequesterBy', 'requesterBy', 'Requester', 'requester']));
  const sApparatusId = normalizeString(getText(item, ['SApparatusID', 'sApparatusID', 'SApparatusId', 'sApparatusId']));

  return {
    id: normalizeString(refNo || sApparatusId || `no-charge-${index + 1}`),
    refNo,
    customerName,
    apparatusModel,
    submitter,
    submitTime,
    noChargeReason,
    troubleDescription,
    requesterBy,
    sApparatusId,
    titleText: customerName || refNo || requesterBy,
    submitText: joinText([submitter, submitTime]),
    reasonText: noChargeReason || troubleDescription || DEFAULT_EMPTY_TEXT,
    accentStyle: 'background: #0EA5E9;',
    pillStyle: 'background: rgba(14, 165, 233, 0.16); color: #0369A1;'
  };
}

function buildConfirmRows(detail) {
  return [
    { label: TEXTS.submitterLabel, value: getText(detail, ['JDEImportPerson', 'jdeImportPerson']) },
    { label: TEXTS.submitTimeLabel, value: getText(detail, ['JDEImportDate', 'jdeImportDate']) }
  ].map((row) => ({
    label: row.label,
    value: formatFieldValue(row.value)
  }));
}

function buildFormData(detail) {
  return {
    noChargeReason: normalizeHtmlContent(getText(detail, ['NoChargeReason', 'noChargeReason'])),
    troubleDescription: normalizeHtmlContent(getText(detail, ['TroubleDescription', 'troubleDescription']))
  };
}

function buildRelatedRows(detail) {
  const rows = [
    { label: TEXTS.customerLabel, value: getText(detail, ['CustomerName', 'customerName']) },
    { label: TEXTS.deviceLabel, value: getText(detail, ['ApparatusModel', 'apparatusModel']) },
    { label: TEXTS.areaLabel, value: getText(detail, ['Area', 'area']) },
    { label: TEXTS.regionLabel, value: getText(detail, ['Region', 'region']) },
    { label: TEXTS.cityLabel, value: getText(detail, ['City', 'city']) },
    { label: TEXTS.buLabel, value: getText(detail, ['BU', 'bu']) },
    { label: TEXTS.requestDateLabel, value: getText(detail, ['RequestDate', 'requestDate']) },
    { label: TEXTS.serviceTypeLabel, value: getText(detail, ['ServiceType', 'serviceType']) },
    { label: TEXTS.refNoLabel, value: getText(detail, ['RefNo', 'refNo']) },
    { label: TEXTS.apparatusIdLabel, value: getText(detail, ['SApparatusID', 'sApparatusID', 'SApparatusId', 'sApparatusId']) }
  ];

  return rows.map((row) => ({
    label: row.label,
    value: formatFieldValue(row.value)
  }));
}

function buildDetailRowPairs(rows) {
  const pairs = [];
  let left = null;

  (rows || []).forEach((row) => {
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

function buildDetailHeaderRefNo(card, detail) {
  return normalizeString(getText(detail, ['RefNo', 'refNo']) || (card && card.refNo));
}

function confirmSaveAudit() {
  return new Promise((resolve) => {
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
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  behaviors: [overlayBackIntercept],

  data: {
    texts: TEXTS,
    detailTabs: DETAIL_TABS,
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
    isSearchExpanded: false,
    isEntered: false,
    isLoading: false,
    isLoadingMore: false,
    hasListError: false,
    listLoadState: 'hidden',
    hasLoaded: false,
    listData: [],
    totalCount: 0,
    isPopupVisible: false,
    isPopupEntered: false,
    isPopupContentEntered: false,
    popupPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
    popupBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
    isDetailLoading: false,
    isSubmitting: false,
    activeIndex: -1,
    activeCard: null,
    detailHeaderRefNo: '',
    detailTab: 'audit',
    detailTabIndex: 0,
    detailTabContentVisible: true,
    detailInfo: {},
    confirmRows: [],
    formData: buildFormData({}),
    relatedRows: [],
    relatedRowPairs: [],
    historyItems: []
  },

  onLoad() {
    this.syncNavLayout();
    this.loadList();
  },

  onShow() {
    this.syncNavLayout();
  },

  onPullDownRefresh() {
    // 下拉刷新沿用已提交的关键字快照，不读取正在编辑的输入
    this.loadList(this._committedKeyword || '');
  },

  onReachBottom() {
    if (this.data.isPopupVisible) {
      return;
    }
    this.getNoChargePagination().loadMore();
  },

  onPageScroll(e) {
    this._pageScrollTop = Math.max(0, Number((e && e.scrollTop) || 0));
  },

  onUnload() {
    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }

    if (this._searchTimer) {
      clearTimeout(this._searchTimer);
      this._searchTimer = null;
    }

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
      isDetailLoading: false,
      isSubmitting: false,
      activeIndex: -1,
      activeCard: null,
      detailHeaderRefNo: '',
      detailTab: 'audit',
      detailTabIndex: 0,
      detailTabContentVisible: true,
      detailInfo: {},
      confirmRows: [],
      formData: buildFormData({}),
      relatedRows: [],
      relatedRowPairs: [],
      historyItems: [],
      popupPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
      popupBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION)
    }, extraData || {}));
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

  handleRequestFailure(result, fallbackMessage) {
    if (auth.isAuthFailure(result)) {
      auth.handleUnauthorized({ message: result.msg || '登录状态已失效，请重新登录', context: result.context, isCurrent: () => !this._disposed });
      return true;
    }


    wx.showToast({ title: (result && result.msg) || fallbackMessage || TEXTS.loadFailed, icon: 'none' });
    return true;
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

  onDetailTabTap(e) {
    const nextTab = normalizeString(e.currentTarget.dataset.tab);
    if (!nextTab || nextTab === this.data.detailTab) {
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

  getNoChargePagination() {
    if (!this._pagination) {
      this._pagination = createPagination({
        pageSize: DEFAULT_PAGE_SIZE,
        fetchPage: (request) => this.fetchNoChargePage(request),
        onChange: (state, event) => this.applyNoChargePagination(state, event)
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
    return this.getNoChargePagination().reload({ keyword });
  },

  retryNoChargeList() {
    if (this._disposed || this.data.isLoading || this.data.isLoadingMore) {
      return;
    }
    return this.getNoChargePagination().retry();
  },

  async fetchNoChargePage({ query, pageNo, pageSize, loadedCount }) {
    const result = await requestQuickApplyApi(REQUEST_ENDPOINTS.list, {
      pageNo,
      pageSize,
      keyword: query.keyword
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

  applyNoChargePagination(state, event) {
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

  async onCardTap(event) {
    const index = Number(event.currentTarget.dataset.index);
    const activeCard = this.data.listData[index];
    if (!activeCard) {
      return;
    }

    this.openPopup({
      activeIndex: index,
      activeCard,
      isDetailLoading: true,
      detailHeaderRefNo: buildDetailHeaderRefNo(activeCard, {}),
      detailTab: 'audit',
      detailTabIndex: 0,
      detailTabContentVisible: true,
      detailInfo: {},
      confirmRows: [],
      formData: buildFormData({}),
      relatedRows: [],
      relatedRowPairs: [],
      historyItems: []
    });

    await this.loadDetail(activeCard);
  },

  async loadDetail(card) {
    try {
      const detailResult = await this.requestApi(
        REQUEST_ENDPOINTS.detail,
        {
          refNo: normalizeString(card.refNo),
          sApparatusId: normalizeString(card.sApparatusId)
        },
        TEXTS.detailFailed
      );

      if (!detailResult) {
        this.closePopup();
        return;
      }

      if (!this.data.isPopupVisible || this._popupCloseTimer) {
        return;
      }

      const detail = unwrapRecord(detailResult.data || {});
      const relatedRows = buildRelatedRows(detail);
      this.setData({
        detailInfo: detail,
        detailHeaderRefNo: buildDetailHeaderRefNo(card, detail),
        confirmRows: buildConfirmRows(detail),
        formData: buildFormData(detail),
        relatedRows,
        relatedRowPairs: buildDetailRowPairs(relatedRows),
        historyItems: []
      });
      if (!this.data.isPopupContentEntered && this.data.isPopupVisible) {
        this.triggerPopupContentEnter(POPUP_CONTENT_ENTER_DELAY_MS);
      }
    } catch (error) {
      if (!this.data.isPopupVisible || this._popupCloseTimer) {
        return;
      }

      wx.showToast({ title: (error && error.message) || TEXTS.detailFailed, icon: 'none' });
      this.closePopup();
    } finally {
      if (!this.data.isPopupVisible || this._popupCloseTimer) {
        return;
      }

      this.setData({ isDetailLoading: false });
    }
  },

  onNoChargeReasonInput(e) {
    this.setData({
      formData: Object.assign({}, this.data.formData, {
        noChargeReason: normalizeString(e.detail.value)
      })
    });
  },

  onTroubleDescriptionInput(e) {
    this.setData({
      formData: Object.assign({}, this.data.formData, {
        troubleDescription: normalizeString(e.detail.value)
      })
    });
  },

  async submitAudit() {
    if (this.data.isSubmitting) {
      return;
    }

    const confirmed = await confirmSaveAudit();
    if (!confirmed) {
      wx.showToast({ title: TEXTS.saveCancelText, icon: 'none' });
      return;
    }

    const detailInfo = this.data.detailInfo || {};
    const activeCard = this.data.activeCard || {};

    this.setData({ isSubmitting: true });
    try {
      const result = await this.requestApi(
        REQUEST_ENDPOINTS.save,
        {
          refNo: normalizeString(activeCard.refNo || getText(detailInfo, ['RefNo', 'refNo'])),
          sApparatusId: normalizeString(activeCard.sApparatusId || getText(detailInfo, ['SApparatusID', 'sApparatusID', 'SApparatusId', 'sApparatusId']))
        },
        TEXTS.saveFailed
      );

      if (!result) {
        return;
      }

      wx.showToast({ title: result.msg || TEXTS.saveSuccess, icon: 'success' });
      this.closePopup();
      this.loadList(this._committedKeyword || '');
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.saveFailed, icon: 'none' });
    } finally {
      this.setData({ isSubmitting: false });
    }
  },

  closePopup() {
    if (!this.data.isPopupVisible || this._popupCloseTimer) {
      return false;
    }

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

}, {"title":"无收费确认","customNavigation":true}));
