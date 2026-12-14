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
const SEARCH_TRANSITION_MS = 220;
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
const LIST_PAGE_SIZE = 20;

// 对齐旧页 ContracttobeAudit.html 财务项目 popover（L204-214）的 9 条编码说明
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
  '0602：其他品牌保修：除佳能、豪洛捷外其他品牌的保修业务，包括不从飞利浦进单的保修业务；'
];

const REQUEST_ENDPOINTS = {
  list: '/api/ReviewConfirmation/GetContractAuditList',
  detail: '/api/ReviewConfirmation/GetContractAuditDetail',
  history: '/api/ReviewConfirmation/GetContractAuditHistory',
  financeOptions: '/api/ReviewConfirmation/GetReviewFinanceProjectOptions',
  save: '/api/ReviewConfirmation/SaveContractAudit',
  saveFinance: '/api/ReviewConfirmation/SaveContractFinanceProject'
};

const RESULT_OPTIONS = ['\u8bf7\u9009\u62e9', '\u540c\u610f', '\u4e0d\u540c\u610f'];

const TEXTS = {
  pageTitle: '\u5408\u540c\u5ba1\u6838',
  sectionTitle: '\u5f85\u5ba1\u6838\u5408\u540c',
  searchPlaceholder: '\u641c\u7d22\u5408\u540c\u53f7\u3001\u5ba2\u6237\u3001\u5ba1\u6838\u4eba\u3001\u7b7e\u7ea6\u4eba\u6216\u8bbe\u5907',
  searchAction: '\u641c\u7d22',
  clearAction: '\u6e05\u7a7a',
  countPrefix: '\u5171 ',
  countSuffix: ' \u6761\u5f85\u5ba1\u6838',
  filterAll: '\u5168\u90e8',
  filterMine: '\u672c\u4eba',
  contractLabel: '\u5408\u540c',
  signLabel: '\u7b7e\u7ea6',
  auditorLabel: '\u5ba1\u6838',
  customerLabel: '\u5ba2\u6237',
  endCustomerLabel: '\u7ec8\u7aef\u5ba2\u6237',
  deviceLabel: '\u8bbe\u5907',
  companyLabel: '\u5355\u4f4d',
  statusLabel: '\u72b6\u6001',
  classLabel: '\u5408\u540c\u7c7b\u522b',
  typeLabel: '\u5408\u540c\u7c7b\u578b',
  amountLabel: '\u5408\u540c\u91d1\u989d',
  financeLabel: '\u8d22\u52a1\u9879\u76ee',
  signWorkerLabel: '\u7b7e\u7ea6\u4eba',
  salesLabel: '\u9500\u552e\u8d1f\u8d23\u4eba',
  signDateLabel: '\u7b7e\u7ea6\u65e5\u671f',
  beginDateLabel: '\u5f00\u59cb\u65e5\u671f',
  endDateLabel: '\u7ed3\u675f\u65e5\u671f',
  auditSequenceLabel: '\u5ba1\u6838\u6b21\u5e8f',
  maintenanceLabel: '\u7ef4\u62a4\u5185\u5bb9',
  specialItemLabel: '\u7279\u522b\u6761\u6b3e',
  memoLabel: '\u5907\u6ce8',
  resultLabel: '\u5ba1\u6838\u7ed3\u8bba',
  opinionLabel: '\u5ba1\u6838\u610f\u89c1',
  emptyTitle: '\u6682\u65e0\u5f85\u5ba1\u6838\u5408\u540c',
  emptySubtitle: '\u53ef\u5c1d\u8bd5\u5207\u6362\u7b5b\u9009\u6216\u8f93\u5165\u5173\u952e\u5b57\u91cd\u65b0\u641c\u7d22',
  emptyHistory: '\u6682\u65e0\u5386\u53f2\u5408\u540c',
  loadFailed: '\u52a0\u8f7d\u5408\u540c\u5ba1\u6838\u5217\u8868\u5931\u8d25',
  detailFailed: '\u52a0\u8f7d\u5408\u540c\u8be6\u60c5\u5931\u8d25',
  detailLoading: '\u8be6\u60c5\u52a0\u8f7d\u4e2d...',
  historyFailed: '\u52a0\u8f7d\u5408\u540c\u5386\u53f2\u5931\u8d25',
  financeFailed: '\u52a0\u8f7d\u8d22\u52a1\u9879\u76ee\u5931\u8d25',
  saveFailed: '\u63d0\u4ea4\u5408\u540c\u5ba1\u6838\u5931\u8d25',
  saveSuccess: '\u5408\u540c\u5ba1\u6838\u5df2\u63d0\u4ea4',
  saveFinanceFailed: '\u4fdd\u5b58\u8d22\u52a1\u9879\u76ee\u5931\u8d25',
  saveFinanceSuccess: '\u8d22\u52a1\u9879\u76ee\u5df2\u4fdd\u5b58',
  bindRequired: '\u8bf7\u5148\u7ed1\u5b9a\u5458\u5de5\u8d26\u53f7',
  invalidResponse: '\u670d\u52a1\u8fd4\u56de\u683c\u5f0f\u4e0d\u6b63\u786e',
  resultRequired: '\u8bf7\u9009\u62e9\u5ba1\u6838\u7ed3\u8bba',
  financeRequired: '\u8bf7\u9009\u62e9\u8d22\u52a1\u9879\u76ee',
  financeUnchanged: '\u8d22\u52a1\u9879\u76ee\u672a\u53d8\u66f4',
  popupTitle: '\u5408\u540c\u5ba1\u6838',
  popupSubtitle: '\u8bf7\u6838\u5bf9\u5408\u540c\u4fe1\u606f\u540e\u5b8c\u6210\u5ba1\u6838',
  formTitle: '\u5ba1\u6838\u8868\u5355',
  detailTitle: '\u5408\u540c\u4fe1\u606f',
  historyTitle: '\u5386\u53f2\u5408\u540c',
  saveFinanceAction: '\u5355\u72ec\u4fdd\u5b58\u8d22\u52a1\u9879\u76ee',
  savingFinanceAction: '\u4fdd\u5b58\u4e2d...',
  closeAction: '\u5173\u95ed',
  submitAction: '\u63d0\u4ea4\u5ba1\u6838',
  submittingAction: '\u63d0\u4ea4\u4e2d...',
  confirmAuditTitle: '\u63d0\u4ea4\u5ba1\u6838',
  confirmAuditContent: '\u786e\u5b9e\u8981\u4fdd\u5b58\u5ba1\u6838\u5417\uff1f',
  confirmFinanceTitle: '\u4fee\u6539\u8d22\u52a1\u9879\u76ee',
  confirmFinanceContent: '\u786e\u5b9e\u8981\u4fee\u6539\u8d22\u52a1\u9879\u76ee\u5417\uff1f',
  financeDescShow: '\u8bf4\u660e',
  financeDescHide: '\u6536\u8d77',
  financeDescTitle: '\u8d22\u52a1\u9879\u76ee\u8bf4\u660e',
  auditPermissionDenied: '\u4f60\u4e0d\u662f\u5ba1\u6838\u4eba\u672c\u4eba\uff0c\u65e0\u6743\u5ba1\u6279\uff01\uff01',
  loadingMore: '\u52a0\u8f7d\u4e2d\u2026',
  noMore: '\u6ca1\u6709\u66f4\u591a\u4e86',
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

// \u5bf9\u9f50\u65e7\u9875\uff1a\u5217\u8868\u91d1\u989d CONVERT(DECIMAL(13,0)) \u53d6\u6574\u663e\u793a\uff1b\u8be6\u60c5 CONVERT(DECIMAL(13,2)) \u4fdd\u7559\u4e24\u4f4d\u5c0f\u6570
function formatAmountWithFraction(value, fractionDigits) {
  const raw = normalizeString(value);
  if (!raw) {
    return '';
  }

  const numeric = Number(String(raw).replace(/,/g, ''));
  if (!Number.isFinite(numeric)) {
    return raw;
  }

  return `\u00a5${numeric.toLocaleString('en-US', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits
  })}`;
}

function buildListCard(item, index) {
  const contractId = formatFieldValue(getText(item, ['ContractId', 'contractId', 'ContractID', 'contractID']));
  const customerName = formatFieldValue(getText(item, ['CustomerName', 'customerName']));
  const contractClass = formatFieldValue(getText(item, ['ContractClass', 'contractClass', 'Class', 'class']));
  const amountText = formatFieldValue(formatAmountWithFraction(getText(item, ['Amount', 'amount', 'ContractAmount', 'contractAmount']), 0));
  const signWorker = formatFieldValue(getText(item, ['SignWorker', 'signWorker', 'SignedBy', 'signedBy']));
  const signDate = formatFieldValue(getText(item, ['SignDate', 'signDate']));
  const auditSequence = formatFieldValue(getText(item, ['AuditSequence', 'auditSequence']));
  const auditor = formatFieldValue(getText(item, ['Auditor', 'auditor']));
  const apparatusModel = formatFieldValue(getText(item, ['ApparatusModel', 'apparatusModel']));

  return {
    id: normalizeString(getText(item, ['Id', 'id']) || getText(item, ['ContractId', 'contractId']) || `contract-audit-${index + 1}`),
    contractId,
    customerName,
    contractSummary: joinText([contractClass, amountText], ' / '),
    signSummary: joinText([signWorker, signDate], ' / '),
    auditSequence,
    auditSummary: joinText([auditSequence, auditor], ' / '),
    apparatusModel,
    raw: item,
    accentStyle: 'background: linear-gradient(180deg, #2563EB 0%, #60A5FA 100%);',
    pillStyle: 'background: rgba(37, 99, 235, 0.16); color: #1D4ED8;'
  };
}

function buildDetailRows(detail) {
  const rows = [
    { label: TEXTS.contractLabel, value: getText(detail, ['ContractId', 'contractId', 'ContractID', 'contractID']) },
    { label: TEXTS.customerLabel, value: getText(detail, ['CustomerName', 'customerName']) },
    { label: TEXTS.endCustomerLabel, value: getText(detail, ['EndCustomerName', 'endCustomerName']) },
    { label: TEXTS.deviceLabel, value: getText(detail, ['ApparatusModel', 'apparatusModel']) },
    { label: TEXTS.companyLabel, value: getText(detail, ['Company', 'company']) },
    { label: TEXTS.statusLabel, value: getText(detail, ['Status', 'status']) },
    { label: TEXTS.classLabel, value: getText(detail, ['ContractClass', 'contractClass', 'Class', 'class']) },
    { label: TEXTS.typeLabel, value: getText(detail, ['ContractType', 'contractType', 'Type', 'type']) },
    { label: TEXTS.amountLabel, value: formatAmountWithFraction(getText(detail, ['Amount', 'amount', 'ContractAmount', 'contractAmount']), 2) },
    { label: TEXTS.financeLabel, value: joinText([
      getText(detail, ['FinanceProjectCode', 'financeProjectCode']),
      getText(detail, ['FinanceProject', 'financeProject'])
    ], ' / ', '') },
    { label: TEXTS.signWorkerLabel, value: getText(detail, ['SignWorker', 'signWorker', 'SignedBy', 'signedBy']) },
    { label: TEXTS.salesLabel, value: getText(detail, ['PersonInChargeSales', 'personInChargeSales']) },
    { label: TEXTS.signDateLabel, value: getText(detail, ['SignDate', 'signDate']) },
    { label: TEXTS.beginDateLabel, value: getText(detail, ['BeginDate', 'beginDate']) },
    { label: TEXTS.endDateLabel, value: getText(detail, ['EndDate', 'endDate']) },
    { label: TEXTS.auditSequenceLabel, value: joinText([
      getText(detail, ['AuditSequence', 'auditSequence']),
      getText(detail, ['Auditor', 'auditor'])
    ], ' / ', '') },
    { label: TEXTS.maintenanceLabel, value: normalizeHtmlContent(getText(detail, ['Maintenance', 'maintenance'])), wide: true },
    { label: TEXTS.specialItemLabel, value: normalizeHtmlContent(getText(detail, ['SpecialItem', 'specialItem'])), wide: true },
    { label: TEXTS.memoLabel, value: normalizeHtmlContent(getText(detail, ['Memo', 'memo'])), wide: true }
  ];

  return rows
    .map((row) => ({
      label: row.label,
      value: formatFieldValue(row.value),
      wide: Boolean(row.wide)
    }))
    .filter((row) => row.value !== DEFAULT_EMPTY_TEXT);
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

function buildHistoryItems(list) {
  return unwrapList(list)
    .map((item, index) => {
      const title = formatFieldValue(getText(item, ['Title', 'title', 'ContractId', 'contractId']) || `\u8bb0\u5f55 ${index + 1}`);
      const time = getText(item, ['Time', 'time', 'SignDate', 'signDate', 'Date', 'date']);
      const operator = getText(item, ['Operator', 'operator', 'PersonInChargeSales', 'personInChargeSales']);
      const content = normalizeHtmlContent(getText(item, ['Content', 'content', 'Memo', 'memo', 'Remark', 'remark']));

      return {
        id: normalizeString(getText(item, ['Id', 'id']) || `history-${index + 1}`),
        title,
        meta: joinText([time, operator], ' / ', ''),
        content: formatFieldValue(content)
      };
    })
    .filter((item) => item.title !== DEFAULT_EMPTY_TEXT || item.meta || item.content !== DEFAULT_EMPTY_TEXT);
}

function buildFinanceOptions(list, currentCode, currentName) {
  const options = [{ label: '\u8bf7\u9009\u62e9\u8d22\u52a1\u9879\u76ee', value: '' }];
  const source = unwrapList(list);
  const seen = new Set(['']);

  source.forEach((item, index) => {
    const label = getText(item, ['Label', 'label', 'Name', 'name', 'ProjectName', 'projectName', 'FinanceProjectName', 'financeProjectName']);
    const value = getText(item, ['Value', 'value', 'Code', 'code', 'ProjectCode', 'projectCode', 'FinanceProjectCode', 'financeProjectCode']) || label;
    const safeValue = normalizeString(value);
    if (!safeValue || seen.has(safeValue)) {
      return;
    }

    seen.add(safeValue);
    options.push({
      label: formatFieldValue(label || value || `\u8d22\u52a1\u9879\u76ee ${index + 1}`),
      value: safeValue
    });
  });

  const normalizedCurrentCode = normalizeString(currentCode);
  const normalizedCurrentName = normalizeString(currentName);
  if (normalizedCurrentCode && !seen.has(normalizedCurrentCode)) {
    options.splice(1, 0, {
      label: formatFieldValue(normalizedCurrentName || normalizedCurrentCode),
      value: normalizedCurrentCode
    });
  }

  return options;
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

function getFinanceOptionLabel(options, value, fallbackLabel) {
  const normalized = normalizeString(value);
  if (!normalized) {
    return '';
  }

  const matched = (options || []).find((item) => normalizeString(item.value || item.label) === normalized);
  return formatFieldValue((matched && matched.label) || fallbackLabel || normalized);
}

function createInitialFormData() {
  return {
    auditResult: '',
    auditOpinion: '',
    financeProject: '',
    originalFinanceProject: ''
  };
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  behaviors: [overlayBackIntercept],

  data: {
    historyPaging: {},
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
    showLoadingOverlay: false,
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
    isFinanceSaving: false,
    activeIndex: -1,
    activeCard: null,
    detailInfo: {},
    detailRows: [],
    detailRowPairs: [],
    historyItems: [],
    financeProjectOptions: [{ label: '\u8bf7\u9009\u62e9\u8d22\u52a1\u9879\u76ee', value: '' }],
    selectedFinanceProjectLabel: '',
    resultIndex: 0,
    financeProjectIndex: 0,
    formData: createInitialFormData(),
    financeDescriptions: FINANCE_PROJECT_DESCRIPTIONS,
    financeDescVisible: false,
    canAudit: true,
    isLoadingMore: false,
    hasMore: false,
    listLoadState: 'hidden'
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
    this.loadList();
  },

  onReachBottom() {
    this.loadList({ append: true });
  },

  onUnload() {
    historyPaging.disposeHistoryPagers(this);
    if (this._pagination) {
      this._pagination.dispose();
      this._pagination = null;
    }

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
    historyPaging.disposeHistoryPagers(this);
    this.setData({ historyPaging: {} });
    this.setData(Object.assign({
      isPopupVisible: false,
      isPopupEntered: false,
      popupPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
      popupBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
      isPopupContentEntered: false,
      isDetailLoading: false,
      isSubmitting: false,
      isFinanceSaving: false,
      activeIndex: -1,
      activeCard: null,
      detailInfo: {},
      detailRows: [],
      detailRowPairs: [],
      historyItems: [],
      financeProjectOptions: [{ label: '\u8bf7\u9009\u62e9\u8d22\u52a1\u9879\u76ee', value: '' }],
      selectedFinanceProjectLabel: '',
      resultIndex: 0,
      financeProjectIndex: 0,
      formData: createInitialFormData(),
      financeDescVisible: false,
      canAudit: true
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

  async fetchListPage({ query, pageNo, pageSize, loadedCount }) {
    const result = await requestQuickApplyApi(REQUEST_ENDPOINTS.list, {
      filterMode: normalizeString(query && query.filterMode) || FILTER_ALL,
      keyword: normalizeString(query && query.keyword),
      pageNo,
      pageSize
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
      listLoadState,
      showLoadingOverlay: state.isLoading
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

  retryList() {
    if (this.data.isLoading || this.data.isLoadingMore) {
      return;
    }

    return this.getListPagination().retry();
  },

  onFilterTap(e) {
    if (this.data.isLoading) {
      return;
    }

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
    this.loadList({ keyword: '' });
  },

  loadList(options = {}) {
    const pagination = this.getListPagination();
    // 追加只使用分页实例保存的查询快照
    if (options.append) {
      return pagination.loadMore();
    }

    const keyword = typeof options.keyword === 'string'
      ? normalizeString(options.keyword)
      : normalizeString(this.data.keyword);

    return pagination.reload({ filterMode: this.data.filterMode, keyword });
  },

  async onCardTap(e) {
    const index = Number(e.currentTarget.dataset.index);
    const activeCard = this.data.listData[index];
    if (!activeCard) {
      return;
    }

    const raw = activeCard.raw || {};
    const formData = createInitialFormData();
    formData.financeProject = normalizeString(getText(raw, ['FinanceProjectCode', 'financeProjectCode']));
    formData.originalFinanceProject = formData.financeProject;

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
      historyItems: [],
      resultIndex: 0,
      financeProjectIndex: 0,
      selectedFinanceProjectLabel: formatFieldValue(getText(raw, ['FinanceProject', 'financeProject'])),
      financeProjectOptions: buildFinanceOptions([], formData.financeProject, getText(raw, ['FinanceProject', 'financeProject'])),
      financeDescVisible: false,
      canAudit: this.canAuditRaw(raw),
      formData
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
    const historyGeneration = this._historyGeneration || 0;
    const isHistoryDetailCurrent = () => !this._disposed && historyGeneration === (this._historyGeneration || 0)
      && this.data.isPopupVisible && !this._popupCloseTimer;
    const raw = (card && card.raw) || {};
    const id = normalizeString(getText(raw, ['Id', 'id']) || card.id);
    const contractId = normalizeString(getText(raw, ['ContractId', 'contractId', 'ContractID', 'contractID']) || card.contractId);
    const sApparatusID = normalizeString(getText(raw, ['SApparatusID', 'sApparatusID', 'SApparatusId', 'sApparatusId']));
    const financeProjectCode = normalizeString(getText(raw, ['FinanceProjectCode', 'financeProjectCode']));
    const financeProjectName = normalizeString(getText(raw, ['FinanceProject', 'financeProject']));

    try {
      const [detailResult, financeOptionsResult] = await Promise.all([
        this.requestApi(
          REQUEST_ENDPOINTS.detail,
          { id, contractId },
          TEXTS.detailFailed
        ),
        this.requestOptionalApi(REQUEST_ENDPOINTS.financeOptions, {})
      ]);

      if (!isHistoryDetailCurrent()) {
        return;
      }

      if (!detailResult) {
        this.closePopup();
        return;
      }

      const detailInfo = unwrapRecord(detailResult.data);
      const detailFinanceCode = normalizeString(getText(detailInfo, ['FinanceProjectCode', 'financeProjectCode'])) || financeProjectCode;
      const detailFinanceName = normalizeString(getText(detailInfo, ['FinanceProject', 'financeProject'])) || financeProjectName;
      const financeProjectOptions = buildFinanceOptions(
        financeOptionsResult && financeOptionsResult.data,
        detailFinanceCode,
        detailFinanceName
      );
      const financeProjectIndex = resolvePickerIndex(financeProjectOptions, detailFinanceCode);
      const selectedFinanceProjectLabel = getFinanceOptionLabel(financeProjectOptions, detailFinanceCode, detailFinanceName);
      const nextFormData = {
        auditResult: '',
        auditOpinion: '',
        financeProject: detailFinanceCode,
        originalFinanceProject: detailFinanceCode
      };

      if (!isHistoryDetailCurrent()) return;
      const detailRows = buildDetailRows(detailInfo);
      this.setData({
        isDetailLoading: false,
        detailInfo,
        canAudit: this.canAuditRaw(detailInfo),
        detailRows,
        detailRowPairs: buildDetailRowPairs(detailRows),
        historyItems: [],
        financeProjectOptions,
        financeProjectIndex,
        selectedFinanceProjectLabel,
        formData: nextFormData
      });
      await historyPaging.loadHistory(this, { key: 'history', endpoint: REQUEST_ENDPOINTS.history,
        listKey: 'historyItems', mapItems: buildHistoryItems }, { id, contractId, sApparatusID });
      if (!isHistoryDetailCurrent()) return;
      if (!this.data.isPopupContentEntered) {
        this.triggerPopupContentEnter(POPUP_CONTENT_ENTER_DELAY_MS);
      }
    } catch (error) {
      if (!isHistoryDetailCurrent()) {
        return;
      }

      this.setData({ isDetailLoading: false });
      wx.showToast({ title: (error && error.message) || TEXTS.detailFailed, icon: 'none' });
    }
  },

  retryHistory(event) { return historyPaging.retryHistory(this, event); },
  onPopupScrollToLower() { return historyPaging.loadMoreHistory(this, 'history'); },

  onResultChange(e) {
    const resultIndex = Number(e.detail.value) || 0;
    const auditResult = normalizeString(RESULT_OPTIONS[resultIndex]);
    this.setData({
      resultIndex,
      'formData.auditResult': resultIndex > 0 ? auditResult : ''
    });
  },

  onFinanceProjectChange(e) {
    const financeProjectIndex = Number(e.detail.value) || 0;
    const selectedItem = this.data.financeProjectOptions[financeProjectIndex] || { label: '', value: '' };
    const financeProject = normalizeString(selectedItem.value || selectedItem.label);

    this.setData({
      financeProjectIndex,
      selectedFinanceProjectLabel: financeProject ? formatFieldValue(selectedItem.label || selectedItem.value) : '',
      'formData.financeProject': financeProject
    });
  },

  onAuditOpinionInput(e) {
    this.setData({
      'formData.auditOpinion': normalizeString(e.detail.value)
    });
  },

  toggleFinanceDesc() {
    this.setData({ financeDescVisible: !this.data.financeDescVisible });
  },

  // 旧页 ContractAuditClick：仅审核人本人（审核人=姓名）或 login=tianxiuwan 可操作
  canAuditRaw(raw) {
    const source = raw || {};
    const auditor = normalizeString(getText(source, ['Auditor', 'auditor']));
    const mirror = identity.readIdentityMirror() || {};
    const name = normalizeString(identity.getDisplayName()) || normalizeString(mirror.name);
    const login = normalizeString(identity.getOwnerKey());

    if (login && login.toLowerCase() === 'tianxiuwan') {
      return true;
    }

    return !!(name && auditor && name === auditor);
  },

  confirmAction(title, content) {
    return new Promise((resolve) => {
      wx.showModal({
        title,
        content,
        success: (res) => resolve(!!(res && res.confirm)),
        fail: () => resolve(false)
      });
    });
  },

  async saveFinanceProject() {
    if (this.data.isDetailLoading || this.data.isFinanceSaving || this.data.isSubmitting) {
      return;
    }

    if (!this.data.canAudit) {
      wx.showToast({ title: TEXTS.auditPermissionDenied, icon: 'none' });
      return;
    }

    const formData = this.data.formData || createInitialFormData();
    const financeProject = normalizeString(formData.financeProject);
    const originalFinanceProject = normalizeString(formData.originalFinanceProject);
    if (!financeProject) {
      wx.showToast({ title: TEXTS.financeRequired, icon: 'none' });
      return;
    }

    if (financeProject === originalFinanceProject) {
      wx.showToast({ title: TEXTS.financeUnchanged, icon: 'none' });
      return;
    }

    // 旧页 editXMSumbit confirm("确实要修改财务项目吗？")
    if (!(await this.confirmAction(TEXTS.confirmFinanceTitle, TEXTS.confirmFinanceContent))) {
      return;
    }

    const activeCard = this.data.activeCard || {};
    const raw = activeCard.raw || {};
    const selectedOption = this.data.financeProjectOptions[this.data.financeProjectIndex] || {};
    const financeProjectName = normalizeString(selectedOption.label);

    this.setData({ isFinanceSaving: true });

    try {
      const result = await this.requestApi(
        REQUEST_ENDPOINTS.saveFinance,
        {
          id: normalizeString(getText(raw, ['Id', 'id']) || activeCard.id),
          contractId: normalizeString(getText(raw, ['ContractId', 'contractId', 'ContractID', 'contractID']) || activeCard.contractId),
          financeProject,
          financeProjectCode: financeProject,
          financeProjectName,
          originalFinanceProjectCode: originalFinanceProject
        },
        TEXTS.saveFinanceFailed
      );

      if (!result) {
        return;
      }

      wx.showToast({ title: result.msg || TEXTS.saveFinanceSuccess, icon: 'success' });

      const nextRaw = Object.assign({}, raw, {
        FinanceProjectCode: financeProject,
        FinanceProject: financeProjectName
      });
      this.setData({
        activeCard: Object.assign({}, activeCard, { raw: nextRaw }),
        'formData.originalFinanceProject': financeProject
      });

      await this.loadPopupData(Object.assign({}, activeCard, { raw: nextRaw }));
      await this.loadList();
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.saveFinanceFailed, icon: 'none' });
    } finally {
      this.setData({ isFinanceSaving: false });
    }
  },

  async submitAudit() {
    if (this.data.isDetailLoading || this.data.isSubmitting || this.data.isFinanceSaving) {
      return;
    }

    if (!this.data.canAudit) {
      wx.showToast({ title: TEXTS.auditPermissionDenied, icon: 'none' });
      return;
    }

    const formData = this.data.formData || createInitialFormData();
    const auditResult = normalizeString(formData.auditResult);
    if (!auditResult) {
      wx.showToast({ title: TEXTS.resultRequired, icon: 'none' });
      return;
    }

    const activeCard = this.data.activeCard || {};
    const raw = activeCard.raw || {};
    const detailInfo = this.data.detailInfo || {};
    const expectedAuditSequence = normalizeString(getText(detailInfo, ['AuditSequence', 'auditSequence']));
    if (!expectedAuditSequence) {
      wx.showToast({ title: '审核步骤缺失，请刷新详情后重试', icon: 'none' });
      return;
    }
    const context = auth.captureSessionContext();
    const ownsContext = () => auth.isCurrentSession(context) && !this._pageAuth?.disposed &&
      this.data.activeCard === activeCard && this.data.detailInfo === detailInfo;
    const current = () => ownsContext() && this._pageAuth?.visible !== false && this.data.isPopupVisible && !this._popupCloseTimer;
    const auditOpinion = normalizeString(formData.auditOpinion);

    // 确认弹窗也是一次提交的一部分，重复点击不能创建第二个待确认请求。
    this.setData({ isSubmitting: true });

    try {
      if (!(await this.confirmAction(TEXTS.confirmAuditTitle, TEXTS.confirmAuditContent)) || !current()) return;
      const result = await this.requestApi(
        REQUEST_ENDPOINTS.save,
        {
          id: normalizeString(getText(raw, ['Id', 'id']) || activeCard.id),
          contractId: normalizeString(getText(raw, ['ContractId', 'contractId', 'ContractID', 'contractID']) || activeCard.contractId),
          expectedAuditSequence,
          auditResult,
          auditAdvice: auditOpinion,
          auditOpinion,
          companyOpinion: auditOpinion,
          auditRemark: auditOpinion,
          remark: auditOpinion,
          remarks: auditOpinion
        },
        TEXTS.saveFailed
      );

      if (!result || !current()) {
        return;
      }

      wx.showToast({ title: result.msg || TEXTS.saveSuccess, icon: 'success' });
      this.closePopup();
      await this.loadList();
    } catch (error) {
      if (current()) wx.showToast({ title: (error && error.message) || TEXTS.saveFailed, icon: 'none' });
    } finally {
      if (ownsContext()) this.setData({ isSubmitting: false });
    }
  },

  closePopup() {
    historyPaging.disposeHistoryPagers(this);
    if (!this.data.isPopupVisible) {
      return;
    }

    this.clearPopupTimers();
    this.resetPopupDragState();
    this.setData({
      isPopupEntered: false,
      isDetailLoading: false,
      isSubmitting: false,
      isFinanceSaving: false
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

}, {"title":"合同审核","customNavigation":true}));
