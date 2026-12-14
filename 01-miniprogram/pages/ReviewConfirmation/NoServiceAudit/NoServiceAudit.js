const historyPaging = require('../history-pagination');
const auth = require('../../../utils/auth');
var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');
const { createPagination } = require('../../../utils/pagination');
const identity = require('../../../utils/identity');

const {
  DEFAULT_EMPTY_TEXT,
  formatFieldValue,
  getNavLayout,
  normalizeString,
  requestQuickApplyApi
} = require('../../Apply/quickapply/common');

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
const DRAWER_BACKDROP_TRANSITION = `background ${DRAWER_ANIMATION_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter ${DRAWER_ANIMATION_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1), -webkit-backdrop-filter ${DRAWER_ANIMATION_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
const DRAWER_BACKDROP_REBOUND_TRANSITION = `background ${DRAWER_REBOUND_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter ${DRAWER_REBOUND_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1), -webkit-backdrop-filter ${DRAWER_REBOUND_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
const POPUP_ENTER_DELAY_MS = 24;
const POPUP_CONTENT_ENTER_DELAY_MS = 220;
const POPUP_BACKDROP_MAX_ALPHA = 0.42;
const POPUP_BACKDROP_MAX_BLUR_RPX = 20;
const REQUEST_ENDPOINTS = {
  list: '/api/ReviewConfirmation/GetNoServiceAuditList',
  detail: '/api/ReviewConfirmation/GetNoServiceAuditDetail',
  history: '/api/ReviewConfirmation/GetNoServiceAuditHistory',
  financeOptions: '/api/ReviewConfirmation/GetReviewFinanceProjectOptions',
  save: '/api/ReviewConfirmation/SaveNoServiceAudit',
  visitPlan: '/api/ReviewConfirmation/GetNoServiceVisitPlan'
};

const LIST_PAGE_SIZE = 20;
const VISIT_PLAN_DETAIL_PAGE = '/pages/Home/BlackboardPending/VisitPlanDetail/VisitPlanDetail';
const USED_LOG_PAGE = '/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit';
// 对齐旧页财务项目说明（NoServicetobeAudit.html 财务项目 popover）
const FINANCE_PROJECT_DESCRIPTIONS = [
  '0101：佳能有偿：我们自己维修的佳能有偿维修业务；',
  '0102：佳能保修：我们自己维修的佳能保修业务；',
  '0201：豪洛捷有偿：我们自己维修的豪洛捷有偿维修业务；',
  '0202：豪洛捷保修：我们自主维修的豪洛捷保修业务；',
  '0203：豪洛捷召回：豪洛捷设备召回业务；',
  '0301：飞利浦商务：从飞利浦进单的飞利浦维保代理业务；',
  '0401：科医人商务：科医人代理业务；',
  '0501：销售：所有产品销售，球管销售，纯商务的维保销售（飞利浦除外）；',
  '0601：其他品牌有偿：除佳能、豪洛捷外其他品牌的维修业务，包括不从飞利浦进单的维修业务；',
  '0602：其他品牌保修：除佳能、豪洛捷外其他品牌的保修业务，包括不从飞利浦进单的保修业务；',
  '0701：巡访佳能：佳能业务的商务拜访；',
  '0702：巡访豪洛捷：豪洛捷业务的商务拜访；',
  '0703：巡访飞利浦：飞利浦商务的商务拜访；',
  '0704：巡访科医人：科医人业务的商务拜访；',
  '0705：巡访销售：销售业务的商务拜访；',
  '0706：巡访其他：其他品牌维保业务的商务拜访；',
  '0901：其他：无明确用户的等；'
];

const RESULT_OPTIONS = ['请选择', '同意', '不同意'];
const DETAIL_TABS = [
  { key: 'audit', label: '\u6848\u4ef6\u5ba1\u6838' },
  { key: 'apply', label: '\u7533\u8bf7\u4fe1\u606f' },
  { key: 'history', label: '\u7533\u8bf7\u5c65\u5386' }
];

function createDefaultFinanceOptions() {
  return [{ label: '请选择财务项目', value: '' }];
}

const TEXTS = {
  pageTitle: '非维修确认',
  sectionTitle: '待确认非维修案件',
  countPrefix: '共 ',
  countSuffix: ' 条待审核',
  emptyTitle: '暂无待确认单据',
  emptySubtitle: '点击重试或下拉重新加载',
  loadFailed: '加载非维修确认列表失败',
  detailFailed: '加载申请详情失败',
  detailLoading: '详情加载中...',
  historyFailed: '加载申请履历失败',
  financeFailed: '加载财务项目失败',
  saveFailed: '提交非维修确认失败',
  saveSuccess: '非维修确认已提交',
  bindRequired: '请先绑定员工账号',
  invalidResponse: '服务返回格式不正确',
  resultRequired: '请选择审核意见！',
  financeRequired: '请选择财务项目！',
  opinionRequired: '请输入备注',
  popupTitle: '\u975e\u7ef4\u4fee\u6848\u4ef6\u5ba1\u6838',
  popupSubtitle: '',
  basicInfoTitle: '申请信息',
  detailTextTitle: '补充说明',
  formTitle: '案件审核',
  detailTitle: '申请信息',
  historyTitle: '申请履历',
  resultLabel: '审核结论',
  financeLabel: '财务项目',
  opinionLabel: '备注',
  customerLabel: '客户',
  deviceLabel: '设备',
  requesterServiceLabel: '申请人 / 服务类型',
  requestTimeLabel: '申请时间',
  workContentLabel: '\u5de5\u4f5c\u5185\u5bb9',
  refNoLabel: 'RefNo',
  areaLabel: '区域',
  oriRefNoLabel: '关联号码',
  buLabel: 'BU',
  deviceModelLabel: '设备型号',
  hospitalLabel: '医院名称',
  serviceTypeDetailLabel: '派工类别',
  requestByLabel: '申请人',
  requestDateLabel: '申请日期',
  historyApplyLabel: '申请',
  historyDescriptionLabel: '描述',
  historyAuditLabel: '审批',
  historyFinishLabel: '结束',
  agreeLabel: '同意',
  disagreeLabel: '不同意',
  pendingLabel: '未审批',
  historyEmpty: '\u6682\u65e0\u7533\u8bf7\u5c65\u5386',
  closeLabel: '\u53d6\u6d88',
  submitLabel: '\u63d0\u4ea4\u786e\u8ba4',
  submittingLabel: '\u63d0\u4ea4\u4e2d...',
  emptyValue: DEFAULT_EMPTY_TEXT,
  loadingMore: '加载中...',
  noMore: '没有更多了',
  retryRefresh: '重试刷新',
  retrying: '正在加载...',
  retryHint: '请重试刷新列表',
  confirmSubmitTitle: '保存确认',
  confirmSubmitContent: '确实要保存吗？',
  cancelSubmitToast: '已经取消了保存操作！',
  noVisitPlan: '无此派工的计划！',
  financeDescTitle: '财务项目说明',
  financeDescShow: '说明',
  financeDescHide: '收起',
  validationTitle: '提示',
  auditPermissionDenied: '需要本人或者经理审核！'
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

function joinDisplayText(parts, separator = '，', fallback = DEFAULT_EMPTY_TEXT) {
  const values = (parts || []).map((item) => normalizeString(item)).filter(Boolean);
  return values.length ? values.join(separator) : fallback;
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

  return data.list || data.items || data.rows || data.history || data.historyList || data.records || [];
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

function buildListCard(item, index) {
  const refNo = getText(item, ['RefNo', 'refNo']);
  const customerName = formatFieldValue(getText(item, ['CustomerName', 'customerName']));
  const apparatusModel = formatFieldValue(getText(item, ['ApparatusModel', 'apparatusModel']));
  const requesterBy = formatFieldValue(getText(item, ['RequesterBy', 'requesterBy', 'Requester', 'requester']));
  const serviceType = formatFieldValue(getText(item, ['ServiceType', 'serviceType']));
  const requestTime = formatFieldValue(getText(item, ['RequestTime', 'requestTime', 'ApplyTime', 'applyTime', 'CreateTime', 'createTime']));
  const workContent = formatFieldValue(getText(item, ['WorkContent', 'workContent', 'Reason', 'reason', 'Remarks', 'remarks']));
  const sApparatusId = normalizeString(getText(item, ['SApparatusID', 'sApparatusID', 'SApparatusId', 'sApparatusId']));
  const area = formatFieldValue(getText(item, ['Area', 'area']));

  return {
    id: normalizeString(refNo || sApparatusId || `no-service-${index + 1}`),
    refNo,
    customerName,
    apparatusModel,
    requesterBy,
    serviceType,
    requestTime,
    workContent,
    sApparatusId,
    area,
    applyText: [requesterBy, serviceType].filter(Boolean).join('，') || DEFAULT_EMPTY_TEXT,
    timeText: [refNo, requestTime].filter(Boolean).join('，') || DEFAULT_EMPTY_TEXT,
    titleText: customerName || refNo || requesterBy,
    badgeText: String(index + 1).padStart(2, '0'),
    accentStyle: 'background: linear-gradient(180deg, #2563EB 0%, #8B5CF6 100%);',
    pillStyle: 'background: rgba(37, 99, 235, 0.14); color: #2563EB;'
  };
}

function buildApplyInfoRows(detail) {
  const rows = [
    {
      id: 'area-ori-ref',
      left: { label: TEXTS.areaLabel, value: formatFieldValue(getText(detail, ['Area', 'area'])) },
      right: { label: TEXTS.oriRefNoLabel, value: formatFieldValue(getText(detail, ['OriRefNo', 'oriRefNo', 'Ori_RefNo', 'ori_RefNo', 'OriginRefNo', 'originRefNo', 'OriginalRefNo', 'originalRefNo'])) }
    },
    {
      id: 'bu-model',
      left: { label: TEXTS.buLabel, value: formatFieldValue(getText(detail, ['BU', 'bu'])) },
      right: { label: TEXTS.deviceModelLabel, value: formatFieldValue(getText(detail, ['ApparatusModel', 'apparatusModel'])) }
    },
    {
      id: 'customer-name',
      left: { label: TEXTS.hospitalLabel, value: formatFieldValue(getText(detail, ['CustomerName', 'customerName'])) },
      right: null,
      single: true
    },
    {
      id: 'service-request-by',
      left: { label: TEXTS.serviceTypeDetailLabel, value: formatFieldValue(getText(detail, ['ServiceType', 'serviceType'])) },
      right: { label: TEXTS.requestByLabel, value: formatFieldValue(getText(detail, ['RequestBy', 'requestBy', 'RequesterBy', 'requesterBy', 'Requester', 'requester'])) }
    },
    {
      id: 'work-content',
      left: { label: TEXTS.workContentLabel, value: formatFieldValue(normalizeHtmlContent(getText(detail, ['WorkContent', 'workContent', 'Reason', 'reason', 'Content', 'content', 'Remarks', 'remarks', 'Remark', 'remark']))) },
      right: null,
      single: true
    },
    {
      id: 'request-date',
      left: { label: TEXTS.requestDateLabel, value: formatFieldValue(getText(detail, ['RequestDate', 'requestDate', 'RequestTime', 'requestTime', 'ApplyTime', 'applyTime', 'CreateTime', 'createTime'])) },
      right: null,
      single: true
    }
  ];

  return rows;
}

function normalizeAuditResultValue(value) {
  const text = normalizeString(value);
  if (text === '通过') {
    return '同意';
  }
  if (text === '驳回') {
    return '不同意';
  }
  return text;
}

function resolveHistoryTone(auditResult) {
  const text = normalizeAuditResultValue(auditResult);
  if (text === '同意' || text === '通过') {
    return 'agree';
  }
  if (text === '不同意' || text === '驳回') {
    return 'reject';
  }
  return 'pending';
}

function buildHistoryCards(list) {
  return unwrapList(list)
    .map((item, index) => {
      const refNo = getText(item, ['RefNo', 'refNo']);
      const requestBy = getText(item, ['RequestBy', 'requestBy', 'RequesterBy', 'requesterBy', 'Operator', 'operator']);
      const serviceType = getText(item, ['ServiceType', 'serviceType']);
      const requestDate = getText(item, ['RequestDate', 'requestDate', 'Time', 'time', 'AuditTime', 'auditTime', 'CreateTime', 'createTime', 'Date', 'date', 'RecordDate', 'recordDate']);
      const workContent = normalizeHtmlContent(getText(item, ['WorkContent', 'workContent', 'Content', 'content', 'Description', 'description', 'Remark', 'remark', 'Opinion', 'opinion', 'Memo', 'memo']));
      const auditor = getText(item, ['Auditor', 'auditor', 'Operator', 'operator', 'Recorder', 'recorder', 'Recoder', 'recoder']);
      const auditDate = getText(item, ['AuditDate', 'auditDate', 'AuditTime', 'auditTime']);
      const finishDate = getText(item, ['FinishDate', 'finishDate']);
      const auditResult = normalizeAuditResultValue(getText(item, ['AuditResult', 'auditResult', 'Result', 'result', 'Status', 'status']));
      const tone = resolveHistoryTone(auditResult);

      return {
        id: normalizeString(getText(item, ['Id', 'id']) || `history-${index + 1}`),
        refNo: normalizeString(refNo),
        title: formatFieldValue(joinDisplayText([requestBy, refNo], ' ---- ', `记录 ${index + 1}`)),
        applyText: joinDisplayText([serviceType, requestDate]),
        descriptionText: formatFieldValue(workContent),
        auditText: joinDisplayText([auditor, auditDate]),
        finishText: formatFieldValue(finishDate),
        auditResult: formatFieldValue(auditResult || TEXTS.pendingLabel),
        tone,
        toneClass: `is-${tone}`
      };
    })
    .filter((item) => item.title !== DEFAULT_EMPTY_TEXT);
}

function buildDetailHeaderTitle() {
  return TEXTS.popupTitle;
}

function buildDetailHeaderRefNo(card, detail) {
  return normalizeString(getText(detail, ['RefNo', 'refNo']) || (card && card.refNo));
}

function buildDetailHeaderSubtitle(detail, card) {
  return formatFieldValue(getText(detail, ['Customer', 'customer', 'CustomerName', 'customerName']) || (card && card.customerName));
}

function buildDetailTabBadges(historyCards) {
  return {
    history: Array.isArray(historyCards) ? historyCards.length : 0
  };
}

function buildFinanceOptions(list, currentValue) {
  const options = createDefaultFinanceOptions();
  const source = unwrapList(list);
  const seen = new Set(['']);

  source.forEach((item, index) => {
    const label = getText(item, ['Label', 'label', 'Name', 'name', 'ProjectName', 'projectName', 'FinanceProjectName', 'financeProjectName']);
    const value = getText(item, ['Value', 'value', 'Code', 'code', 'ProjectCode', 'projectCode', 'FinanceProject', 'financeProject']) || label;
    const safeLabel = formatFieldValue(label || value || `财务项目 ${index + 1}`);
    const safeValue = normalizeString(value || safeLabel);
    const normalized = normalizeString(safeValue);
    if (!normalized || seen.has(normalized)) {
      return;
    }
    seen.add(normalized);
    options.push({
      label: safeLabel,
      value: safeValue
    });
  });

  const normalizedCurrent = normalizeString(currentValue);
  if (normalizedCurrent && !options.some((item) => normalizeString(item.value) === normalizedCurrent || normalizeString(item.label) === normalizedCurrent)) {
    options.splice(1, 0, {
      label: normalizedCurrent,
      value: normalizedCurrent
    });
  }

  return options;
}

function resolveFinanceProjectText(options, value) {
  const normalizedValue = normalizeString(value);
  if (!normalizedValue) {
    return '';
  }

  const match = (options || []).find((item) => {
    if (!item || typeof item === 'string') {
      return normalizeString(item) === normalizedValue;
    }

    return normalizeString(item.value) === normalizedValue || normalizeString(item.label) === normalizedValue;
  });

  // 提交仍使用代码值，抽屉显示优先使用完整财务项目标签。
  return normalizeString((match && match.label) || normalizedValue);
}

function resolvePickerIndex(options, value) {
  const normalized = normalizeString(value);
  if (!normalized) {
    return 0;
  }

  const index = (options || []).findIndex((item) => {
    if (typeof item === 'string') {
      return normalizeString(item) === normalized;
    }
    return normalizeString(item.value || item.label) === normalized || normalizeString(item.label || item.value) === normalized;
  });

  return index >= 0 ? index : 0;
}

function createInitialFormData() {
  return {
    auditResult: '',
    financeProject: '',
    financeProjectText: '',
    auditOpinion: ''
  };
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
    historyPaging: {},
    texts: TEXTS,
    resultOptions: RESULT_OPTIONS,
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
    isEntered: false,
    isLoading: false,
    hasLoaded: false,
    listData: [],
    totalCount: 0,
    pageNo: 1,
    pageSize: LIST_PAGE_SIZE,
    hasMore: false,
    isLoadingMore: false,
    hasListError: false,
    listLoadState: 'hidden',
    financeDescVisible: false,
    financeDescriptions: FINANCE_PROJECT_DESCRIPTIONS,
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
    detailHeaderTitle: '',
    detailHeaderRefNo: '',
    detailHeaderSubtitle: '',
    applyInfoRows: [],
    historyCards: [],
    detailTabBadges: buildDetailTabBadges([]),
    detailTab: 'audit',
    detailTabIndex: 0,
    detailTabContentVisible: true,
    financeProjectOptions: createDefaultFinanceOptions(),
    resultIndex: 0,
    financeProjectIndex: 0,
    formData: createInitialFormData()
  },

  async onLoad() {
    this._disposed = false;
    // 审核资格判定需要身份镜像（姓名/职务），与同组审核页一致先预热授权
    try { if (!(await auth.ensureAuthorization({ isCurrent: () => !this._disposed }))) return; }
    catch (error) { wx.showToast({ title: error.message || '权限加载失败', icon: 'none' }); return; }
    this.syncNavLayout();
    // 对齐旧页 document.ready → Uselog()；失败静默，不打断主流程
    this.saveUsedLog();
    this.loadList();
  },

  onShow() {
    this.syncNavLayout();
  },

  onPullDownRefresh() {
    this.loadList();
  },

  onReachBottom() {
    this.loadList({ append: true });
  },

  onPageScroll(e) {
    this._pageScrollTop = Math.max(0, Number((e && e.scrollTop) || 0));
  },

  onUnload() {
    historyPaging.disposeHistoryPagers(this);
    this._disposed = true;
    if (this._pagination) {
      this._pagination.dispose();
      this._pagination = null;
    }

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
      detailHeaderTitle: '',
      detailHeaderRefNo: '',
      detailHeaderSubtitle: '',
      applyInfoRows: [],
      historyCards: [],
      detailTabBadges: buildDetailTabBadges([]),
      detailTab: 'audit',
      detailTabIndex: 0,
      detailTabContentVisible: true,
      financeProjectOptions: createDefaultFinanceOptions(),
      resultIndex: 0,
      financeProjectIndex: 0,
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
    historyPaging.disposeHistoryPagers(this);
    this.setData({ historyPaging: {} });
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

  onKeywordInput(e) {
    this.setData({ keyword: normalizeString(e.detail.value) });
  },

  onKeywordConfirm() {
    this.loadList();
  },

  clearKeyword() {
    if (!this.data.keyword) {
      return;
    }

    this.setData({ keyword: '' });
    this.loadList();
  },

  getListPagination() {
    if (!this._pagination) {
      this._pagination = createPagination({
        pageSize: LIST_PAGE_SIZE,
        fetchPage: (request) => this.fetchListPage(request),
        onChange: (state, event) => this.applyListPagination(state, event)
      });
    }

    return this._pagination;
  },

  loadList(options = {}) {
    if (this._disposed) {
      return Promise.resolve();
    }

    const pagination = this.getListPagination();
    // 追加只使用分页实例保存的查询快照
    if (options.append) {
      return pagination.loadMore();
    }

    return pagination.reload({ keyword: normalizeString(this.data.keyword) }, { silent: !!options.silent });
  },

  retryList() {
    if (this._disposed || this.data.isLoading || this.data.isLoadingMore) {
      return;
    }

    return this.getListPagination().retry();
  },

  async fetchListPage({ query, pageNo, pageSize, loadedCount }) {
    // 旧 NoServicetobeAudit.html:GetBUDispatchList 的下列分支本就被注释，迁移后同样保留注释。
    // 原变量名及两个查询条件一并保留便于回查；当前列表不启用这些范围，也不向接口传 SQL。
    /*
    if (department.indexOf("GM") != -1)
    {
        strRefNo = "";
        strNoservice = "";
    }
    else if (department.indexOf("M") != -1 || department.indexOf("AS") != -1)
    {
        if (suozaiarea === "成都"){
            strRefNo = " and (Area = '成都' or Area = '西安')";
            strNoservice = " where Area like '%成都%' or Area like '%西安%' or szArea like '%成都%' or szArea like '%西安%'";
        }
        else{
            strRefNo = " and Area = '" + suozaiarea + "'";
        }
    }
    else{
        strRefNo = " and Area = '" + suozaiarea + "'";
        strNoservice = " where RequestBy like '%" + diliname + "%'";
    }
    */
    const result = await requestQuickApplyApi(REQUEST_ENDPOINTS.list, {
      pageNo,
      pageSize,
      keyword: normalizeString(query && query.keyword)
    });

    if (!result || typeof result !== 'object') {
      throw new Error(TEXTS.invalidResponse);
    }

    if (result.success === false) {
      const error = new Error(result.msg || TEXTS.loadFailed);
      error.result = result;
      throw error;
    }

    const data = result.data || {};
    const list = unwrapList(data).map((item, index) => buildListCard(item, loadedCount + index));
    const totalCount = Math.max(resolveTotalCount(data, loadedCount + list.length), loadedCount + list.length);
    const responsePageNo = Number(data.pageNo) || pageNo;
    const responsePageSize = Number(data.pageSize) || pageSize;

    return {
      list,
      totalCount,
      pageNo: responsePageNo,
      pageSize: responsePageSize,
      hasMore: typeof data.hasMore === 'boolean' ? data.hasMore : responsePageNo * responsePageSize < totalCount
    };
  },

  applyListPagination(state, event) {
    let listLoadState = 'hidden';
    if (state.list.length && !state.isLoading) {
      listLoadState = state.isLoadingMore
        ? 'loading'
        : state.errorPhase === 'more'
          ? 'error'
          : !state.hasMore ? 'finished' : 'hidden';
    }

    const loadingData = {
      isLoading: state.isLoading,
      isLoadingMore: state.isLoadingMore,
      hasListError: state.errorPhase === 'reload',
      listLoadState
    };

    if (event.type === 'start') {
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
      pageNo: state.pageNo,
      pageSize: state.pageSize,
      hasMore: state.hasMore,
      hasLoaded: state.hasLoaded
    }));

    if (!event.append) {
      this.triggerContentEnter();
    }

    if (event.type === 'error') {
      const result = state.error && state.error.result;
      if (result) {
        this.handleRequestFailure(result, TEXTS.loadFailed);
      } else {
        wx.showToast({ title: (state.error && state.error.message) || TEXTS.loadFailed, icon: 'none' });
      }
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
      detailInfo: {},
      detailHeaderTitle: buildDetailHeaderTitle(),
      detailHeaderRefNo: buildDetailHeaderRefNo(activeCard, {}),
      detailHeaderSubtitle: buildDetailHeaderSubtitle({}, activeCard),
      applyInfoRows: [],
      historyCards: [],
      detailTabBadges: buildDetailTabBadges([]),
      detailTab: 'audit',
      detailTabIndex: 0,
      detailTabContentVisible: true,
      financeProjectOptions: createDefaultFinanceOptions(),
      resultIndex: 0,
      financeProjectIndex: 0,
      formData: createInitialFormData()
    });

    await this.loadDetail(activeCard);
  },

  async loadDetail(card) {
    const historyGeneration = this._historyGeneration || 0;
    const isHistoryDetailCurrent = () => !this._disposed && historyGeneration === (this._historyGeneration || 0)
      && this.data.isPopupVisible && !this._popupCloseTimer;
    try {
      const detailResult = await this.requestApi(
        REQUEST_ENDPOINTS.detail,
        {
          refNo: normalizeString(card.refNo),
          sApparatusId: normalizeString(card.sApparatusId)
        },
        TEXTS.detailFailed
      );

      if (!isHistoryDetailCurrent()) return;
      if (!detailResult) {
        this.closePopup();
        return;
      }

      if (!isHistoryDetailCurrent()) {
        return;
      }

      const detailPayload = detailResult.data || {};
      const detail = unwrapRecord(detailPayload);

      const financeEmbedded = unwrapList(detailPayload.financeProjectList || detailPayload.financeProjects || detailPayload.projectList || detailPayload.options);

      let financeSource = financeEmbedded;


      if (!financeSource.length) {
        const financeResult = await this.requestOptionalApi(REQUEST_ENDPOINTS.financeOptions, {
          refNo: normalizeString(card.refNo),
          sApparatusId: normalizeString(card.sApparatusId),
          id: normalizeString(getText(detail, ['Id', 'id']))
        });
        financeSource = unwrapList(financeResult && financeResult.data);
      }

      const auditResult = normalizeAuditResultValue(getText(detail, ['AuditResult', 'auditResult', 'Result', 'result', 'Status', 'status']));
      const financeProject = getText(detail, ['FinanceProject', 'financeProject', 'ProjectCode', 'projectCode', 'FinanceProjectCode', 'financeProjectCode']);
      const auditOpinion = getText(detail, ['AuditOpinion', 'auditOpinion', 'CompanyOpinion', 'companyOpinion', 'AuditRemark', 'auditRemark', 'Remark', 'remark']);
      const financeProjectOptions = buildFinanceOptions(financeSource, financeProject);
      const financeProjectText = resolveFinanceProjectText(financeProjectOptions, financeProject);
      const formData = {
        auditResult,
        financeProject: financeProject || '',
        financeProjectText,
        auditOpinion
      };

      const historyCards = [];

      if (!isHistoryDetailCurrent()) return;
      this.setData({
        detailInfo: detail,
        detailHeaderTitle: buildDetailHeaderTitle(),
        detailHeaderRefNo: buildDetailHeaderRefNo(card, detail),
        detailHeaderSubtitle: buildDetailHeaderSubtitle(detail, card),
        applyInfoRows: buildApplyInfoRows(detail),
        historyCards,
        detailTabBadges: buildDetailTabBadges(historyCards),
        financeProjectOptions,
        resultIndex: resolvePickerIndex(RESULT_OPTIONS, auditResult),
        financeProjectIndex: resolvePickerIndex(financeProjectOptions, financeProject),
        formData
      });
      if (!isHistoryDetailCurrent()) return;
      await historyPaging.loadHistory(this, { key: 'history', endpoint: REQUEST_ENDPOINTS.history,
        listKey: 'historyCards', badgeKey: 'history', mapItems: buildHistoryCards }, {
        refNo: normalizeString(card.refNo), sApparatusId: normalizeString(card.sApparatusId)
      });
    } catch (error) {
      if (!isHistoryDetailCurrent()) {
        return;
      }

      wx.showToast({ title: (error && error.message) || TEXTS.detailFailed, icon: 'none' });
      this.closePopup();
    } finally {
      if (!isHistoryDetailCurrent()) {
        return;
      }

      this.setData({ isDetailLoading: false });
      if (!this.data.isPopupContentEntered) {
        this.triggerPopupContentEnter(POPUP_CONTENT_ENTER_DELAY_MS);
      }
    }
  },

  retryHistory(event) { return historyPaging.retryHistory(this, event); },
  onPopupScrollToLower() { return historyPaging.loadMoreHistory(this, this.data.detailTab); },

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

  onResultChange(e) {
    const index = Number(e.detail.value);
    const value = RESULT_OPTIONS[index] || '';
    const formData = Object.assign({}, this.data.formData, {
      auditResult: index > 0 ? value : ''
    });
    this.setData({
      resultIndex: index,
      formData
    });
  },

  onFinanceProjectChange(e) {
    const index = Number(e.detail.value);
    const option = this.data.financeProjectOptions[index] || null;
    const financeProject = normalizeString(option && option.value);
    const financeProjectText = financeProject ? normalizeString(option && option.label) : '';
    const formData = Object.assign({}, this.data.formData, {
      financeProject,
      financeProjectText
    });
    this.setData({
      financeProjectIndex: index,
      formData
    });
  },

  onAuditOpinionInput(e) {
    const formData = Object.assign({}, this.data.formData, {
      auditOpinion: normalizeString(e.detail.value)
    });
    this.setData({ formData });
  },

  // 旧 NoServiceSumbit：申请人本人（姓名相等）或职务含 M（GM 因含 M 一并放行）才可提交
  canAuditCurrent() {
    const detailInfo = this.data.detailInfo || {};
    const activeCard = this.data.activeCard || {};
    const requestBy = normalizeString(
      getText(detailInfo, ['RequestBy', 'requestBy', 'RequesterBy', 'requesterBy'])
      || activeCard.requesterBy
    );
    // 授权缓存未命中时退回身份镜像（镜像自带 owner 校验），避免误拦本人或经理
    const mirror = identity.readIdentityMirror() || {};
    const name = normalizeString(identity.getDisplayName()) || normalizeString(mirror.name);
    const authority = normalizeString(identity.getAuthority()) || normalizeString(mirror.Authority);

    if (name && name === requestBy) {
      return true;
    }

    return authority.indexOf('M') >= 0;
  },

  // 旧页把权限、审核意见、财务项目三段提示拼接后一次性 alert
  validateBeforeSubmit() {
    const formData = this.data.formData || {};
    let message = '';
    if (!this.canAuditCurrent()) {
      message += TEXTS.auditPermissionDenied;
    }
    if (!normalizeString(formData.auditResult)) {
      message += TEXTS.resultRequired;
    }
    if (!normalizeString(formData.financeProject)) {
      message += TEXTS.financeRequired;
    }

    return message;
  },

  // 旧页 confirm("确实要保存吗？")，取消时 alert("已经取消了保存操作！")
  confirmSubmit() {
    return new Promise((resolve) => {
      wx.showModal({
        title: TEXTS.confirmSubmitTitle,
        content: TEXTS.confirmSubmitContent,
        success: (res) => resolve(!!(res && res.confirm)),
        fail: () => resolve(false)
      });
    });
  },

  async submitAudit() {
    if (this.data.isSubmitting) {
      return;
    }

    const validationMessage = this.validateBeforeSubmit();
    if (validationMessage) {
      wx.showModal({ title: TEXTS.validationTitle, content: validationMessage, showCancel: false });
      return;
    }

    if (!(await this.confirmSubmit())) {
      wx.showToast({ title: TEXTS.cancelSubmitToast, icon: 'none' });
      return;
    }

    const formData = this.data.formData || {};
    const detailInfo = this.data.detailInfo || {};
    const activeCard = this.data.activeCard || {};

    this.setData({ isSubmitting: true });
    try {
      const result = await this.requestApi(
        REQUEST_ENDPOINTS.save,
        {
          id: normalizeString(getText(detailInfo, ['Id', 'id']) || activeCard.id),
          refNo: normalizeString(activeCard.refNo || getText(detailInfo, ['RefNo', 'refNo'])),
          sApparatusId: normalizeString(activeCard.sApparatusId || getText(detailInfo, ['SApparatusID', 'sApparatusID', 'SApparatusId', 'sApparatusId'])),
          auditResult: normalizeString(formData.auditResult),
          financeProject: normalizeString(formData.financeProject),
          auditOpinion: normalizeString(formData.auditOpinion),
          companyOpinion: normalizeString(formData.auditOpinion),
          remark: normalizeString(formData.auditOpinion),
          remarks: normalizeString(formData.auditOpinion)
        },
        TEXTS.saveFailed
      );

      if (!result) {
        return;
      }

      wx.showToast({ title: result.msg || TEXTS.saveSuccess, icon: 'success' });
      this.closePopup();
      this.loadList();
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.saveFailed, icon: 'none' });
    } finally {
      this.setData({ isSubmitting: false });
    }
  },

  closePopup() {
    historyPaging.disposeHistoryPagers(this);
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

  // 对齐旧 RefNoReportClick：按 RefNo 查巡访计划，有则跳详情，无则提示
  async onHistoryCardTap(event) {
    const dataset = (event && event.currentTarget && event.currentTarget.dataset) || {};
    const card = (this.data.historyCards || [])[Number(dataset.index)] || {};
    const refNo = normalizeString(card.refNo);
    if (!refNo) {
      wx.showToast({ title: TEXTS.noVisitPlan, icon: 'none' });
      return;
    }

    const result = await this.requestOptionalApi(REQUEST_ENDPOINTS.visitPlan, { refNo });
    const planId = normalizeString((result && result.data && result.data.planId) || '');
    if (!planId) {
      wx.showToast({ title: TEXTS.noVisitPlan, icon: 'none' });
      return;
    }

    wx.navigateTo({ url: `${VISIT_PLAN_DETAIL_PAGE}?visitPlanId=${encodeURIComponent(planId)}` });
  },

  // 对齐旧页财务项目说明 popover
  toggleFinanceDesc() {
    this.setData({ financeDescVisible: !this.data.financeDescVisible });
  },

  /**
   * 对齐旧 UntitledTQ.Uselog → tqaj.SaveUsedlog → UsedlogTable。
   * Name/Login 由后端 session 解析，设备字段来自小程序系统信息。
   */
  saveUsedLog() {
    const device = { platform: 'miniprogram', width: '', height: '', mobile: '', phone: '', os: '', tablet: '' };

    try {
      const info = typeof wx.getSystemInfoSync === 'function' ? wx.getSystemInfoSync() : {};
      const brand = normalizeString(info.brand);
      const model = normalizeString(info.model);
      device.platform = normalizeString(info.platform) || 'miniprogram';
      device.width = info.screenWidth != null ? String(info.screenWidth) : '';
      device.height = info.screenHeight != null ? String(info.screenHeight) : '';
      device.mobile = [brand, model].filter(Boolean).join(' ') || model || brand;
      device.phone = model;
      device.os = normalizeString(info.system);
      // 旧页 MobileDetect.tablet()；小程序无可靠平板判定，留空
      device.tablet = '';
    } catch (error) {
      // 设备信息失败仍尝试写日志
    }

    return requestQuickApplyApi('/api/Document/SaveUsedlog', {
      page: USED_LOG_PAGE,
      platform: device.platform,
      width: device.width,
      height: device.height,
      mobile: device.mobile,
      phone: device.phone,
      os: device.os,
      tablet: device.tablet
    }).catch(() => {
      // 旧页 error 会 alert；此处静默失败，不打扰审核操作
    });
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

}, {"title":"非维修确认","customNavigation":true}));
