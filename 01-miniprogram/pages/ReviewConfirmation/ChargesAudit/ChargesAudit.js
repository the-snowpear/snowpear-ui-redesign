const historyPaging = require('../history-pagination');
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

const HOME_PAGE = '/pages/Home/Home';
const ENTER_DELAY_MS = 80;
const SEARCH_TRANSITION_MS = 220;
const TAB_TRANSITION_MS = 160;
const POPUP_ENTER_DELAY_MS = 24;
const POPUP_CONTENT_ENTER_DELAY_MS = 220;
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
const POPUP_EXIT_MS = DRAWER_ANIMATION_MS;
const POPUP_BACKDROP_ALPHA = 0.28;
const POPUP_BACKDROP_BLUR_RPX = 10;
const LIST_PAGE_SIZE = 30;
const REQUEST_ENDPOINTS = {
  list: '/api/ReviewConfirmation/GetChargesAuditList',
  detail: '/api/ReviewConfirmation/GetChargesAuditDetail',
  parts: '/api/ReviewConfirmation/GetChargesAuditParts',
  submitHistory: '/api/ReviewConfirmation/GetChargesAuditSubmitHistory',
  receiptHistory: '/api/ReviewConfirmation/GetChargesAuditReceiptHistory',
  financeOptions: '/api/ReviewConfirmation/GetReviewFinanceProjectOptions',
  workers: '/api/ReviewConfirmation/GetChargesAuditWorkerOptions',
  save: '/api/ReviewConfirmation/SaveChargesAudit'
};

const FEE_STATUS_OPTIONS = [
  { value: 'SF', label: '\u6B63\u5E38\u6536\u8D39' },
  { value: 'DD', label: '\u8D39\u7528\u5F85\u5B9A' },
  { value: 'JS', label: '\u5382\u5BB6\u7ED3\u7B97' },
  { value: 'WS', label: '\u4E0D\u6536\u8D39' }
];

const AUDIT_TABS = [
  { key: 'area', label: '\u533A\u57DF\u5F85\u786E\u8BA4' },
  { key: 'finance', label: '\u8D22\u52A1\u5F85\u786E\u8BA4' }
];

const DETAIL_TABS = [
  { key: 'detail', label: '\u8BE6\u60C5' },
  { key: 'submit', label: '\u63D0\u4EA4\u5C65\u5386' },
  { key: 'receipt', label: '\u53D1\u7968\u5C65\u5386' }
];

const TEXTS = {
  pageTitle: '\u8D39\u7528\u786E\u8BA4',
  sectionTitle: '\u5F85\u5B8C\u6210\u8D39\u7528\u786E\u8BA4',
  countPrefix: '\u5171 ',
  countSuffix: ' \u6761\u5F85\u786E\u8BA4',
  searchPlaceholder: '\u641C\u7D22\u5BA2\u6237\u3001\u8BBE\u5907\u3001\u63D0\u4EA4\u4EBA\u3001RefNo \u6216\u533A\u57DF',
  searchText: '\u641C\u7D22',
  clearText: '\u6E05\u7A7A',
  emptyTitle: '\u6682\u65E0\u5F85\u786E\u8BA4\u8D39\u7528',
  emptySubtitle: '\u53EF\u4EE5\u5C1D\u8BD5\u5207\u6362\u6807\u7B7E\u6216\u4F7F\u7528\u641C\u7D22\u7B5B\u9009',
  loadFailed: '\u52A0\u8F7D\u8D39\u7528\u786E\u8BA4\u5217\u8868\u5931\u8D25',
  detailFailed: '\u52A0\u8F7D\u8D39\u7528\u8BE6\u60C5\u5931\u8D25',
  partsFailed: '\u52A0\u8F7D\u90E8\u54C1\u660E\u7EC6\u5931\u8D25',
  submitHistoryFailed: '\u52A0\u8F7D\u63D0\u4EA4\u5C65\u5386\u5931\u8D25',
  receiptHistoryFailed: '\u52A0\u8F7D\u53D1\u7968\u5C65\u5386\u5931\u8D25',
  detailLoading: '\u8BE6\u60C5\u52A0\u8F7D\u4E2D...',
  financeProjectFailed: '\u52A0\u8F7D\u6536\u8D39\u9879\u76EE\u5931\u8D25',
  workerFailed: '\u52A0\u8F7D\u8D23\u4EFB\u4EBA\u5217\u8868\u5931\u8D25',
  saveFailed: '\u4FDD\u5B58\u8D39\u7528\u786E\u8BA4\u5931\u8D25',
  saveSuccess: '\u8D39\u7528\u786E\u8BA4\u5DF2\u63D0\u4EA4',
  bindRequired: '\u8BF7\u5148\u7ED1\u5B9A\u5458\u5DE5\u8D26\u53F7',
  invalidResponse: '\u670D\u52A1\u8FD4\u56DE\u683C\u5F0F\u4E0D\u6B63\u786E',
  popupTitle: '\u8D39\u7528\u786E\u8BA4',
  popupTitleArea: '\u6536\u8D39\u5355\u533A\u57DF\u786E\u8BA4',
  popupTitleFinance: '\u6536\u8D39\u5355\u8D22\u52A1\u786E\u8BA4',
  popupSubtitle: '\u8BF7\u6838\u5BF9\u8D39\u7528\u660E\u7EC6\u5E76\u5B8C\u6210\u786E\u8BA4',
  relatedInfoTitle: '\u76F8\u5173\u4FE1\u606F',
  detailTitle: '\u8D39\u7528\u8BE6\u60C5',
  submitHistoryTitle: '\u63D0\u4EA4\u5C65\u5386',
  receiptHistoryTitle: '\u53D1\u7968\u5C65\u5386',
  feeSectionTitle: '\u786E\u8BA4\u4FE1\u606F',
  partSectionTitle: '\u90E8\u54C1\u660E\u7EC6',
  hospitalNameLabel: '\u533B\u9662\u540D\u79F0',
  deviceModelLabel: '\u8BBE\u5907\u578B\u53F7',
  provinceLabel: '\u7701\u4EFD',
  producerLabel: '\u5382\u5BB6',
  buLabel: 'BU',
  salesOwnerLabel: '\u8D1F\u8D23\u4E1A\u52A1\u5458',
  feeSubmitterLabel: '\u8D39\u7528\u63D0\u4EA4\u4EBA',
  customerLabel: '\u5BA2\u6237',
  cardFeeLabel: '\u8D39\u7528',
  deviceLabel: '\u8BBE\u5907',
  refNoLabel: 'RefNo',
  recorderLabel: '\u63D0\u4EA4',
  recordDateLabel: '\u63D0\u4EA4\u65F6\u95F4',
  areaLabel: '\u533A\u57DF',
  producerBuLabel: '\u4EA7\u54C1 / BU',
  contractLabel: '\u4FDD\u4FEE\u7C7B\u578B',
  regionLabel: '\u5927\u533A',
  salesLabel: '\u9500\u552E\u8D1F\u8D23',
  financeProjectLabel: '\u8D22\u52A1\u7F16\u7801',
  chargeProjectLabel: '\u6536\u8D39\u9879\u76EE',
  chargeProjectPlaceholder: '\u8BF7\u9009\u62E9\u6536\u8D39\u9879\u76EE',
  managerConfirmLabel: '\u533A\u57DF\u786E\u8BA4',
  cardManagerConfirmLabel: '\u533A\u57DF',
  managerConfirmDateLabel: '\u533A\u57DF\u786E\u8BA4\u65F6\u95F4',
  areaUnconfirmedText: '\u533A\u57DF\u672A\u786E\u8BA4\uFF01',
  financeConfirmLabel: '\u8D22\u52A1\u786E\u8BA4',
  feeStatusLabel: '\u8D39\u7528\u60C5\u51B5',
  manHourFeeLabel: '\u5DE5\u65F6\u8D39',
  partsFeeLabel: '\u90E8\u54C1\u8D39',
  travelFeeLabel: '\u5DEE\u65C5\u8D39',
  otherFeeLabel: '\u5176\u4ED6\u8D39',
  personLabel: '\u8D23\u4EFB\u4EBA',
  personPlaceholder: '\u8BF7\u9009\u62E9\u8D23\u4EFB\u4EBA',
  noteLabel: '\u5907\u6CE8',
  swoLabel: 'SWO',
  totalFeeLabel: '\u8D39\u7528\u5408\u8BA1',
  quantityLabel: 'Qty',
  priceLabel: '\u5355\u4EF7',
  costLabel: '\u6210\u672C',
  invoiceNoLabel: '\u7968\u53F7',
  invoiceDateLabel: '\u5F00\u7968\u65F6\u95F4',
  applyWorkerLabel: '\u7533\u8BF7\u4EBA',
  applyDateLabel: '\u7533\u8BF7\u65F6\u95F4',
  receiptContentLabel: '\u5F00\u7968\u4FE1\u606F',
  receiptTotalLabel: '\u603B\u989D',
  currencyLabel: '\u5143',
  receiptPaidLabel: '\u5DF2\u4ED8',
  receiptUnpaidLabel: '\u672A\u4ED8',
  receiptPendingTag: '\u672A\u5230\u6B3E',
  receiptPartialTag: '\u90E8\u5206\u5230\u6B3E',
  receiptDoneTag: '\u5DF2\u4ED8\u6E05',
  pendingPartHint: '\u6709\u672A\u9500\u8D26\u90E8\u54C1\uFF0C\u8BF7\u7763\u4FC3\u90E8\u54C1\u5F52\u8FD8\u3001\u9500\u8D26\uFF01',
  lastChargeZeroFeeHint: '\u8BE5\u8BBE\u5907\u6700\u8FD1\u4E00\u6B21\u7EF4\u4FEE\u4E3A\u6709\u507F\uFF0C\u8D39\u7528\u4E3A0\uFF01',
  secondChargeZeroFeeHint: '\u8BE5\u8BBE\u5907\u6700\u8FD1\u7B2C\u4E8C\u6B21\u7EF4\u4FEE\u4E3A\u6709\u507F\uFF0C\u8D39\u7528\u4E3A0\uFF01',
  lastChargeNoFeeHint: '\u8BE5\u8BBE\u5907\u6700\u8FD1\u4E00\u6B21\u7EF4\u4FEE\u4E3A\u6709\u507F\uFF0C\u672A\u6536\u8D39\uFF01',
  secondChargeNoFeeHint: '\u8BE5\u8BBE\u5907\u6700\u8FD1\u7B2C\u4E8C\u6B21\u7EF4\u4FEE\u4E3A\u6709\u507F\uFF0C\u672A\u6536\u8D39\uFF01',
  lastChargeUnsubmittedHint: '\u8BE5\u8BBE\u5907\u6700\u8FD1\u4E00\u6B21\u7EF4\u4FEE\u4E3A\u6709\u507F\uFF0C\u672A\u63D0\u4EA4\uFF01',
  saveConfirmDefault: '\u786E\u5B9E\u8981\u4FDD\u5B58\u5BA1\u6838\u5417\uFF1F',
  saveConfirmWarningSuffix: '\u73B0\u5728\u786E\u8BA4\u53EA\u80FD\u4FDD\u5B58\u66F4\u6539\uFF0C\u4E0D\u80FD\u5B8C\u6210\u5BA1\u6838\uFF01\u786E\u5B9E\u8981\u4FDD\u5B58\u5417\uFF1F',
  saveConfirmTitle: '\u4FDD\u5B58\u786E\u8BA4',
  warningFeeStatusMissing: '\u8D39\u7528\u60C5\u51B5\u672A\u9009\u62E9\uFF01',
  warningFeeZero: '\u6B63\u5E38\u6536\u8D39\u65F6\uFF0C\u8D39\u7528\u4E0D\u80FD\u4E3A\u96F6\uFF01',
  warningFeePending: '\u8D39\u7528\u5F85\u5B9A\uFF01',
  warningPartsPending: '\u6709\u90E8\u54C1\u672A\u9500\u8D26\uFF01',
  warningAreaUnconfirmed: '\u533A\u57DF\u672A\u786E\u8BA4\uFF01',
  secondChargeUnsubmittedHint: '\u8BE5\u8BBE\u5907\u6700\u8FD1\u7B2C\u4E8C\u6B21\u7EF4\u4FEE\u4E3A\u6709\u507F\uFF0C\u672A\u63D0\u4EA4\uFF01',
  emptyHistory: '\u6682\u65E0\u5C65\u5386\u8BB0\u5F55',
  emptyParts: '\u6682\u65E0\u90E8\u54C1\u660E\u7EC6',
  closeText: '\u5173\u95ED',
  submitText: '\u4FDD\u5B58\u786E\u8BA4',
  submittingText: '\u63D0\u4EA4\u4E2D...',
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

  return data.list || data.items || data.rows || data.records || data.history || data.historyList || [];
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

function joinText(parts, separator = ' / ', fallback = DEFAULT_EMPTY_TEXT) {
  const values = (parts || []).map((item) => normalizeString(item)).filter(Boolean);
  return values.length ? values.join(separator) : fallback;
}

function toAmount(value) {
  const parsed = Number(normalizeString(value) || 0);
  return Number.isFinite(parsed) ? parsed : 0;
}

function formatAmount(value) {
  const amount = toAmount(value);
  return amount.toFixed(2);
}

function formatOptionalAmount(value) {
  const amount = toAmount(value);
  return amount > 0 ? amount.toFixed(2) : '';
}

function calculateFeeTotal(formData) {
  const item = formData || {};
  return toAmount(item.manHourFee) + toAmount(item.partsFee) + toAmount(item.travelFee) + toAmount(item.otherFee);
}

function formatFeeStatus(value) {
  const normalized = normalizeString(value);
  const matched = FEE_STATUS_OPTIONS.find((item) => item.value === normalized);
  return matched ? matched.label : formatFieldValue(normalized);
}

function normalizeOptionsPayload(payload) {
  return unwrapList(payload && payload.list ? payload.list : payload);
}

function buildFinanceProjectOptions(payload, selectedValue, selectedLabel) {
  const selected = normalizeString(selectedValue);
  const options = [{ label: TEXTS.chargeProjectPlaceholder, value: '' }];

  normalizeOptionsPayload(payload).forEach((item) => {
    const value = normalizeString(getText(item, ['Value', 'value', 'Code', 'code']));
    const label = normalizeString(getText(item, ['Label', 'label', 'Name', 'name'])) || value;
    if (value && !options.some((option) => option.value === value)) {
      options.push({ label, value });
    }
  });

  if (selected && !options.some((option) => option.value === selected)) {
    options.push({ label: normalizeString(selectedLabel) || selected, value: selected });
  }

  return options;
}

function buildPersonOptions(payload, selectedValue) {
  const selected = normalizeString(selectedValue);
  const options = [{ label: TEXTS.personPlaceholder, value: '' }];

  normalizeOptionsPayload(payload).forEach((item) => {
    const name = normalizeString(getText(item, ['Name', 'name', 'DispatchWorker', 'workerName']));
    const value = name || normalizeString(getText(item, ['Value', 'value', 'Login', 'login', 'login1']));
    if (value && !options.some((option) => option.value === value)) {
      options.push({ label: name || value, value });
    }
  });

  if (selected && !options.some((option) => option.value === selected)) {
    options.push({ label: selected, value: selected });
  }

  return options;
}

function resolvePickerIndex(options, selectedValue) {
  const selected = normalizeString(selectedValue);
  const index = (options || []).findIndex((item) => normalizeString(item.value) === selected);
  return index >= 0 ? index : 0;
}

function buildTabBadges(areaCount, financeCount) {
  return {
    area: Number(areaCount) || 0,
    finance: Number(financeCount) || 0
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

function buildDrawerBackdropStyle(progress, transition, maxAlpha, maxBlurRpx) {
  const normalizedProgress = clampDrawerProgress(progress);
  const alpha = ((Number(maxAlpha) || 0) * normalizedProgress).toFixed(3);
  const blur = ((Number(maxBlurRpx) || 0) * normalizedProgress).toFixed(2);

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

function buildListCard(item, auditTab, index) {
  const refNo = getText(item, ['RefNo', 'refNo']);
  const customerName = formatFieldValue(getText(item, ['CustomerName', 'customerName']));
  const apparatusModel = formatFieldValue(getText(item, ['ApparatusModel', 'apparatusModel']));
  const recorder = formatFieldValue(getText(item, ['Recorder', 'recorder', 'recoder']));
  const recorderDate = formatFieldValue(getText(item, ['RecorderDate', 'recorderDate']));
  const area = formatFieldValue(getText(item, ['Area', 'area']));
  const bu = formatFieldValue(getText(item, ['BU', 'bu']));
  const producer = formatFieldValue(getText(item, ['Producer', 'producer']));
  const feeStatusCode = normalizeString(getText(item, ['FeeStatus', 'feeStatus', 'ManagerAdvice', 'managerAdvice']));
  const feeStatus = feeStatusCode ? formatFeeStatus(feeStatusCode) : '';
  const managerConfirm = formatFieldValue(getText(item, ['ManagerConfirm', 'managerConfirm']));
  const managerConfirmDate = formatFieldValue(getText(item, ['ManagerConfirmDate', 'managerConfirmDate']));
  // 旧页列表直接显示视图 FeeSUM 列；查库发现其与四项合计存在不一致，优先读 FeeSum，缺列时回退四项相加
  const feeSumRaw = normalizeString(getText(item, ['FeeSum', 'feeSum', 'FeeSUM']));
  const feeTotal = feeSumRaw
    ? formatAmount(feeSumRaw)
    : formatAmount(
      toAmount(getText(item, ['ManHourFee', 'manHourFee']))
      + toAmount(getText(item, ['PartsFee', 'partsFee']))
      + toAmount(getText(item, ['TravelFee', 'travelFee']))
      + toAmount(getText(item, ['OtherFee', 'otherFee']))
    );
  const feeSummary = `${feeTotal}${TEXTS.currencyLabel}/${feeStatus}`;

  return {
    id: normalizeString(getText(item, ['Id', 'id']) || refNo || `${auditTab}-${index + 1}`),
    refNo,
    auditTab,
    showManagerConfirm: auditTab === 'finance',
    customerName,
    apparatusModel,
    recorder,
    recorderDate,
    area,
    bu,
    producer,
    managerConfirm,
    managerConfirmDate,
    feeStatus,
    feeStatusCode,
    feeTotal,
    feeSummary,
    sApparatusId: normalizeString(getText(item, ['SApparatusID', 'sApparatusID', 'SApparatusId', 'sApparatusId'])),
    cardTone: auditTab === 'finance' ? 'amber' : 'blue',
    badgeText: String(index + 1).padStart(2, '0')
  };
}

function buildSummaryRows(detail) {
  return [
    { label: TEXTS.deviceModelLabel, value: getText(detail, ['ApparatusModel', 'apparatusModel']), wide: true },
    { label: TEXTS.areaLabel, value: getText(detail, ['Area', 'area']) },
    { label: TEXTS.provinceLabel, value: getText(detail, ['Province', 'province', '\u7701\u4EFD']) },
    { label: TEXTS.producerLabel, value: getText(detail, ['Producer', 'producer']) },
    { label: TEXTS.buLabel, value: getText(detail, ['BU', 'bu']) },
    { label: TEXTS.salesOwnerLabel, value: getText(detail, ['PersonInChargeSales', 'personInChargeSales']) },
    { label: TEXTS.feeSubmitterLabel, value: joinText([getText(detail, ['Recorder', 'recorder', 'recoder']), getText(detail, ['RecorderDate', 'recorderDate'])], ',') }
  ].map((item) => ({
    label: item.label,
    value: formatFieldValue(item.value),
    wide: Boolean(item.wide)
  }));
}

function buildDetailRowPairs(rows) {
  const pairs = [];
  let left = null;

  (rows || []).forEach((row) => {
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

function normalizeAmountDelta(value) {
  const amount = Number(value) || 0;
  return Math.abs(amount) < 0.005 ? 0 : amount;
}

function resolveReceiptHistoryTone(summaryAmount, incomeAmount) {
  const paidAmount = normalizeAmountDelta(incomeAmount);
  const unpaidAmount = normalizeAmountDelta(summaryAmount - incomeAmount);

  if (paidAmount === 0) {
    return { tone: 'warning', statusText: TEXTS.receiptPendingTag };
  }

  if (unpaidAmount !== 0) {
    return { tone: 'info', statusText: TEXTS.receiptPartialTag };
  }

  return { tone: 'done', statusText: TEXTS.receiptDoneTag };
}

function buildReceiptHistorySummary(items) {
  let totalAmount = 0;
  let paidAmount = 0;

  (items || []).forEach((item) => {
    totalAmount += Number(item.summaryAmountValue) || 0;
    paidAmount += Number(item.incomeAmountValue) || 0;
  });

  return {
    totalAmount: formatAmount(totalAmount),
    paidAmount: formatAmount(paidAmount),
    unpaidAmount: formatAmount(normalizeAmountDelta(totalAmount - paidAmount))
  };
}

function buildHistoryField(label, value) {
  return {
    id: label,
    label,
    value: formatFieldValue(value)
  };
}

function buildHistoryRow(id, left, right, single) {
  return {
    id,
    left,
    right: right || null,
    single: Boolean(single || !right)
  };
}

function buildHistoryRowsText(rows) {
  return rows.map((row) => {
    const fields = row.right ? [row.left, row.right] : [row.left];
    return fields.map((field) => `${field.label}\uFF1A${field.value}`).join('\uFF0C');
  }).join('\n');
}

function formatHistoryConfirmDate(value) {
  const text = normalizeString(value);
  if (!text || text.indexOf('1905') !== -1) {
    return '\u672A\u786E\u8BA4';
  }
  return text.length > 10 ? text.slice(0, 10) : text;
}

function buildSubmitHistoryBadge(item) {
  if (!isTruthyFlag(getText(item, ['JdeImported', 'jdeImported', 'JDEImport']))) {
    return '\u672A\u63D0\u4EA4';
  }

  if (!isTruthyFlag(getText(item, ['ChargeSource', 'chargeSource', 'ShouFeiDan']))) {
    return '\u65E0\u6536\u8D39';
  }

  const amount = toAmount(getText(item, ['ManHourFee', 'manHourFee']))
    + toAmount(getText(item, ['PartsFee', 'partsFee']))
    + toAmount(getText(item, ['TravelFee', 'travelFee']))
    + toAmount(getText(item, ['OtherFee', 'otherFee']));
  return `${formatAmount(amount)}${TEXTS.currencyLabel}`;
}

function buildSubmitInvoiceText(item) {
  return isTruthyFlag(getText(item, ['InvoiceFlag', 'invoiceFlag', 'fapiao']))
    ? '\u5DF2\u7533\u8BF7\u53D1\u7968'
    : '\u672A\u7533\u8BF7\u53D1\u7968';
}

function buildSubmitHistoryRows(item) {
  const imported = isTruthyFlag(getText(item, ['JdeImported', 'jdeImported', 'JDEImport']));
  const chargeSource = isTruthyFlag(getText(item, ['ChargeSource', 'chargeSource', 'ShouFeiDan']));
  const note = normalizeHtmlContent(getText(item, ['Note', 'note', 'Note1']));
  const rows = [
    buildHistoryRow('service-type',
      buildHistoryField('\u7EF4\u4FEE\u72B6\u6001', getText(item, ['ServiceType', 'serviceType'])), null, true)
  ];

  if (imported) {
    rows.push(buildHistoryRow('submit',
      buildHistoryField('\u63D0\u4EA4', joinText([
        getText(item, ['JdeImportPerson', 'jdeImportPerson', 'JDEImportPerson']),
        getText(item, ['JdeImportDate', 'jdeImportDate', 'JDEImportDate'])
      ], '\uFF0C')), null, true));

    if (chargeSource) {
      rows.push(buildHistoryRow('confirm-responsibility',
        buildHistoryField('\u786E\u8BA4', `\u533A\u57DF:${formatHistoryConfirmDate(getText(item, ['ConfirmDate', 'confirmDate']))}\uFF0C\u8D22\u52A1:${formatHistoryConfirmDate(getText(item, ['FinanceConfirmDate', 'financeConfirmDate']))}`),
        buildHistoryField('\u8D23\u4EFB', joinText([
          getText(item, ['PersonInCharge', 'personInCharge']),
          buildSubmitInvoiceText(item)
        ], '\uFF0C'))));
    } else {
      rows.push(buildHistoryRow('confirm',
        buildHistoryField('\u786E\u8BA4', formatHistoryConfirmDate(getText(item, ['ConfirmDate', 'confirmDate']))), null, true));
    }
  }

  if (note) {
    rows.push(buildHistoryRow('note', buildHistoryField('\u5907\u6CE8', note), null, true));
  }

  return rows;
}

function buildSubmitHistoryItems(list) {
  return unwrapList(list).map((item, index) => {
    const rows = buildSubmitHistoryRows(item);

    return {
      id: normalizeString(getText(item, ['Id', 'id']) || `submit-${index + 1}`),
      title: formatFieldValue(getText(item, ['RefNo', 'refNo']) || `#${index + 1}`),
      amountBadge: buildSubmitHistoryBadge(item),
      rows,
      content: buildHistoryRowsText(rows)
    };
  });
}

function buildReceiptHistoryItems(list) {
  return unwrapList(list).map((item, index) => {
    const summaryAmountValue = toAmount(getText(item, ['Summary', 'summary', 'SUMMARY1']));
    const incomeAmountValue = toAmount(getText(item, ['IncomeAmount', 'incomeAmount', 'IncomeAmount1']));
    const unpaidAmountValue = normalizeAmountDelta(summaryAmountValue - incomeAmountValue);
    const content = normalizeHtmlContent(getText(item, ['Content', 'content', 'fp_neirong']));
    const memo = normalizeHtmlContent(getText(item, ['Memo', 'memo', 'fp_memo1', 'fp_memo']));
    const toneResult = resolveReceiptHistoryTone(summaryAmountValue, incomeAmountValue);

    return {
      id: normalizeString(getText(item, ['Id', 'id']) || `receipt-${index + 1}`),
      title: joinText([getText(item, ['RefNo', 'refNo']), getText(item, ['UnitName', 'unitName', 'fp_danwei'])], ' / ', `#${index + 1}`),
      meta: joinText([getText(item, ['ApplyDate', 'applyDate', 'fp_date1', 'fp_date']), getText(item, ['ApplyWorker', 'applyWorker', 'fp_worker'])], ' / ', ''),
      tone: toneResult.tone,
      statusText: toneResult.statusText,
      invoiceNo: formatFieldValue(getText(item, ['InvoiceNo', 'invoiceNo', 'fp_no1', 'fp_no'])),
      invoiceDate: formatFieldValue(getText(item, ['InvoiceDate', 'invoiceDate', 'fp_kaipiao_date1', 'fp_kaipiao_date'])),
      applyWorker: formatFieldValue(getText(item, ['ApplyWorker', 'applyWorker', 'fp_worker'])),
      applyDate: formatFieldValue(getText(item, ['ApplyDate', 'applyDate', 'fp_date1', 'fp_date'])),
      content: formatFieldValue(content),
      memo: formatFieldValue(memo),
      rows: [
        buildHistoryRow('invoice-date',
          buildHistoryField('\u7968\u53F7', getText(item, ['InvoiceNo', 'invoiceNo', 'fp_no1', 'fp_no'])),
          buildHistoryField('\u5F00\u7968', getText(item, ['InvoiceDate', 'invoiceDate', 'fp_kaipiao_date1', 'fp_kaipiao_date']))),
        buildHistoryRow('amount-paid',
          buildHistoryField('\u91D1\u989D', `${formatAmount(summaryAmountValue)}${TEXTS.currencyLabel}`),
          buildHistoryField('\u5230\u6B3E', `${formatAmount(incomeAmountValue)}${TEXTS.currencyLabel}`)),
        buildHistoryRow('apply-time',
          buildHistoryField('\u7533\u8BF7', getText(item, ['ApplyWorker', 'applyWorker', 'fp_worker'])),
          buildHistoryField('\u65F6\u95F4', getText(item, ['ApplyDate', 'applyDate', 'fp_date1', 'fp_date'])))
      ].concat(memo ? [
        buildHistoryRow('memo', buildHistoryField('\u5907\u6CE8', memo), null, true)
      ] : []),
      invoiceLine: `\u7968\u53F7: ${formatFieldValue(getText(item, ['InvoiceNo', 'invoiceNo', 'fp_no1', 'fp_no']))}\uFF0C\u5F00\u7968: ${formatFieldValue(getText(item, ['InvoiceDate', 'invoiceDate', 'fp_kaipiao_date1', 'fp_kaipiao_date']))}`,
      amountLine: `\u91D1\u989D: ${formatAmount(summaryAmountValue)}\u5143\uFF0C\u5230\u6B3E: ${formatAmount(incomeAmountValue)}\u5143`,
      applyLine: `\u7533\u8BF7: ${formatFieldValue(getText(item, ['ApplyWorker', 'applyWorker', 'fp_worker']))}\uFF0C\u65F6\u95F4: ${formatFieldValue(getText(item, ['ApplyDate', 'applyDate', 'fp_date1', 'fp_date']))}`,
      contentLine: `${TEXTS.receiptContentLabel}\uFF1A${formatFieldValue(content)}`,
      memoLine: `${TEXTS.noteLabel}\uFF1A${formatFieldValue(memo)}`,
      hasContent: Boolean(content),
      hasMemo: Boolean(memo),
      summaryAmount: formatAmount(summaryAmountValue),
      incomeAmount: formatAmount(incomeAmountValue),
      unpaidAmount: formatAmount(unpaidAmountValue),
      summaryAmountValue,
      incomeAmountValue
    };
  });
}

function buildPartItems(list) {
  return unwrapList(list).map((item, index) => ({
    id: normalizeString(getText(item, ['Id', 'id']) || `part-${index + 1}`),
    partsName: formatFieldValue(getText(item, ['PartsName', 'partsName'])),
    partsNo: formatFieldValue(getText(item, ['PartsNo', 'partsNo'])),
    manageNo: normalizeString(getText(item, ['ManageNo', 'manageNo'])),
    qty: formatFieldValue(getText(item, ['Qty', 'qty'])),
    price: formatAmount(getText(item, ['Price', 'price'])),
    cost: formatFieldValue(getText(item, ['Cost', 'cost']))
  }));
}

function createInitialFormData(detail) {
  const item = detail || {};
  const rawFinanceProjectCode = normalizeString(getText(item, ['FinanceProjectCode', 'financeProjectCode', 'Xiangmu_Code']));
  let rawFinanceProjectLabel = normalizeString(getText(item, ['FinanceProject', 'financeProject', 'Xiangmu']));
  if (rawFinanceProjectCode && rawFinanceProjectLabel === rawFinanceProjectCode) {
    rawFinanceProjectLabel = '';
  }
  const managerConfirmDate = normalizeString(getText(item, ['ManagerConfirmDate', 'managerConfirmDate']));
  const formData = {
    manHourFee: formatAmount(getText(item, ['ManHourFee', 'manHourFee'])),
    partsFee: formatAmount(getText(item, ['PartsFee', 'partsFee'])),
    travelFee: formatAmount(getText(item, ['TravelFee', 'travelFee'])),
    otherFee: formatAmount(getText(item, ['OtherFee', 'otherFee'])),
    personInCharge: normalizeString(getText(item, ['PersonInCharge', 'personInCharge'])),
    financeProject: rawFinanceProjectLabel ? rawFinanceProjectCode : '',
    financeProjectLabel: rawFinanceProjectLabel,
    managerConfirmDate: managerConfirmDate || TEXTS.areaUnconfirmedText,
    note: normalizeHtmlContent(getText(item, ['Note', 'note'])),
    feeStatus: normalizeString(getText(item, ['FeeStatus', 'feeStatus', 'ManagerAdvice', 'managerAdvice'])) || 'SF',
    swo: normalizeString(getText(item, ['SWO', 'swo']))
  };
  formData.feeTotal = formatOptionalAmount(calculateFeeTotal(formData));
  return formData;
}

function buildDetailTabBadges(submitHistoryItems, receiptHistoryItems) {
  return {
    submit: Array.isArray(submitHistoryItems) ? submitHistoryItems.length : 0,
    receipt: Array.isArray(receiptHistoryItems) ? receiptHistoryItems.length : 0
  };
}

function isTruthyFlag(value) {
  const normalized = normalizeString(value).toLowerCase();
  return normalized === 'true' || normalized === '1' || normalized === 'yes' || normalized === '\u662F';
}

function buildChargeHistoryWarning(historyItem, index) {
  const serviceType = normalizeString(getText(historyItem, ['ServiceType', 'serviceType']));
  if (!serviceType || serviceType.indexOf('Contract') >= 0) {
    return '';
  }

  const feeTotal = toAmount(getText(historyItem, ['ManHourFee', 'manHourFee']))
    + toAmount(getText(historyItem, ['PartsFee', 'partsFee']))
    + toAmount(getText(historyItem, ['TravelFee', 'travelFee']))
    + toAmount(getText(historyItem, ['OtherFee', 'otherFee']));
  if (feeTotal !== 0) {
    return '';
  }

  const isFirst = index === 0;
  if (!isTruthyFlag(getText(historyItem, ['JdeImported', 'jdeImported', 'JDEImport']))) {
    return isFirst ? TEXTS.lastChargeUnsubmittedHint : TEXTS.secondChargeUnsubmittedHint;
  }

  if (!isTruthyFlag(getText(historyItem, ['ChargeSource', 'chargeSource', 'ShouFeiDan']))) {
    return isFirst ? TEXTS.lastChargeNoFeeHint : TEXTS.secondChargeNoFeeHint;
  }

  return isFirst ? TEXTS.lastChargeZeroFeeHint : TEXTS.secondChargeZeroFeeHint;
}

function buildPendingPartWarningItems(partsPayload) {
  if (Number(partsPayload && partsPayload.pendingPartCount) > 0) {
    return [{ id: 'pending-parts', text: TEXTS.pendingPartHint }];
  }

  return [];
}

// MIG-004：保存前本地预判警告，条件对齐服务端 SaveChargesAuditAsync 与旧页 AuditSumbit
function buildSubmitWarnings(data) {
  const warnings = [];
  const formData = (data && data.formData) || {};
  const feeStatus = normalizeString(formData.feeStatus);
  const isValidStatus = FEE_STATUS_OPTIONS.some((item) => item.value === feeStatus);
  if (!isValidStatus) {
    warnings.push(TEXTS.warningFeeStatusMissing);
  }
  if (feeStatus === 'SF' && toAmount(formData.feeTotal) <= 0) {
    warnings.push(TEXTS.warningFeeZero);
  }
  if (feeStatus === 'DD') {
    warnings.push(TEXTS.warningFeePending);
  }
  if (Number(data && data.pendingPartCount) > 0) {
    warnings.push(TEXTS.warningPartsPending);
  }
  const card = (data && data.activeCard) || {};
  if (card.auditTab === 'finance' && normalizeString(formData.managerConfirmDate) === TEXTS.areaUnconfirmedText) {
    warnings.push(TEXTS.warningAreaUnconfirmed);
  }
  return warnings;
}

function buildChargeWarningItems(submitHistoryPayload) {
  const warnings = [];
  unwrapList(submitHistoryPayload && submitHistoryPayload.list).slice(0, 2).forEach((item, index) => {
    const text = buildChargeHistoryWarning(item, index);
    if (text) {
      warnings.push({ id: `charge-history-${index}`, text });
    }
  });

  return warnings;
}

function buildPopupDataState(detail, partsPayload, submitHistoryPayload, receiptHistoryPayload, financeOptionsPayload, workerOptionsPayload) {
  const detailSummaryRows = buildSummaryRows(detail);
  const partItems = buildPartItems(partsPayload && partsPayload.list);
  const submitHistoryItems = buildSubmitHistoryItems(submitHistoryPayload && submitHistoryPayload.list);
  const receiptHistoryItems = buildReceiptHistoryItems(receiptHistoryPayload && receiptHistoryPayload.list);
  const receiptHistorySummary = { totalAmount: '--', paidAmount: '--', unpaidAmount: '--' };
  const formData = createInitialFormData(detail);
  const financeProjectOptions = buildFinanceProjectOptions(financeOptionsPayload && financeOptionsPayload.list, formData.financeProject, formData.financeProjectLabel);
  const personOptions = buildPersonOptions(workerOptionsPayload && workerOptionsPayload.list, formData.personInCharge);

  return {
    detailInfo: detail,
    detailHeaderTitle: formatFieldValue(getText(detail, ['RefNo', 'refNo'])),
    detailHeaderSubtitle: formatFieldValue(getText(detail, ['CustomerName', 'customerName'])),
    pendingPartWarningItems: buildPendingPartWarningItems(partsPayload),
    chargeWarningItems: buildChargeWarningItems(submitHistoryPayload),
    detailSummaryRows,
    detailRowPairs: buildDetailRowPairs(detailSummaryRows),
    pendingPartCount: Number(partsPayload && partsPayload.pendingPartCount) || 0,
    partItems,
    submitHistoryItems,
    receiptHistoryItems,
    receiptHistorySummary,
    detailTabBadges: buildDetailTabBadges(submitHistoryItems, receiptHistoryItems),
    financeProjectOptions,
    financeProjectIndex: resolvePickerIndex(financeProjectOptions, formData.financeProject),
    selectedFinanceProjectLabel: financeProjectOptions[resolvePickerIndex(financeProjectOptions, formData.financeProject)].label,
    personOptions,
    personIndex: resolvePickerIndex(personOptions, formData.personInCharge),
    formData
  };
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  behaviors: [overlayBackIntercept],

  data: {
    historyPaging: {},
    texts: TEXTS,
    auditTabs: AUDIT_TABS,
    detailTabs: DETAIL_TABS,
    feeStatusOptions: FEE_STATUS_OPTIONS,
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
    hasLoaded: false,
    hasListError: false,
    listLoadState: 'hidden',
    areaListLoadState: 'hidden',
    financeListLoadState: 'hidden',
    areaListError: false,
    financeListError: false,
    activeAuditTab: 'area',
    auditTabIndex: 0,
    auditTabContentVisible: true,
    areaList: [],
    financeList: [],
    currentList: [],
    areaCount: 0,
    financeCount: 0,
    currentCount: 0,
    totalCount: 0,
    tabBadges: buildTabBadges(0, 0),
    areaPageNo: 1,
    financePageNo: 1,
    areaHasMore: false,
    financeHasMore: false,
    currentHasMore: false,
    isPopupVisible: false,
    isPopupEntered: false,
    isPopupContentEntered: false,
    popupPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
    popupBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION, POPUP_BACKDROP_ALPHA, POPUP_BACKDROP_BLUR_RPX),
    isDetailLoading: false,
    isSubmitting: false,
    activeCard: null,
    popupTitle: '',
    detailInfo: {},
    detailHeaderTitle: '',
    detailHeaderSubtitle: '',
    pendingPartWarningItems: [],
    chargeWarningItems: [],
    detailSummaryRows: [],
    detailRowPairs: [],
    pendingPartCount: 0,
    partItems: [],
    submitHistoryItems: [],
    receiptHistoryItems: [],
    receiptHistorySummary: buildReceiptHistorySummary([]),
    detailTabBadges: buildDetailTabBadges([], []),
    financeProjectOptions: [{ label: TEXTS.chargeProjectPlaceholder, value: '' }],
    financeProjectIndex: 0,
    selectedFinanceProjectLabel: '',
    personOptions: [{ label: TEXTS.personPlaceholder, value: '' }],
    personIndex: 0,
    detailTab: 'detail',
    detailTabIndex: 0,
    detailTabContentVisible: true,
    formData: createInitialFormData()
  },

  onLoad() {
    this._pageScrollTop = 0;
    this._pageLockScrollTop = 0;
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
    this.loadMoreCurrentTab();
  },

  onPageScroll(e) {
    this._pageScrollTop = e && typeof e.scrollTop === 'number' ? e.scrollTop : 0;
  },

  onUnload() {
    historyPaging.disposeHistoryPagers(this);
    this._disposed = true;
    this.invalidateDetailRequest();
    Object.values(this._pagers || {}).forEach(pager => pager.dispose());
    ['_enterTimer', '_searchTimer', '_auditTabTimer', '_detailTabTimer', '_popupEnterTimer', '_popupCloseTimer', '_popupContentTimer'].forEach((key) => {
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
    ['_popupEnterTimer', '_popupCloseTimer', '_popupContentTimer', '_detailTabTimer'].forEach((key) => {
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
      popupPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
      popupBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION, POPUP_BACKDROP_ALPHA, POPUP_BACKDROP_BLUR_RPX),
      isDetailLoading: false,
      isSubmitting: false,
      activeCard: null,
      popupTitle: '',
      detailInfo: {},
      detailHeaderTitle: '',
      detailHeaderSubtitle: '',
      pendingPartWarningItems: [],
      chargeWarningItems: [],
      detailSummaryRows: [],
      detailRowPairs: [],
      pendingPartCount: 0,
      partItems: [],
      submitHistoryItems: [],
      receiptHistoryItems: [],
      receiptHistorySummary: buildReceiptHistorySummary([]),
      detailTabBadges: buildDetailTabBadges([], []),
      financeProjectOptions: [{ label: TEXTS.chargeProjectPlaceholder, value: '' }],
      financeProjectIndex: 0,
      selectedFinanceProjectLabel: '',
      personOptions: [{ label: TEXTS.personPlaceholder, value: '' }],
      personIndex: 0,
      detailTab: 'detail',
      detailTabIndex: 0,
      detailTabContentVisible: true,
      formData: createInitialFormData()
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
      popupBackdropStyle: buildDrawerBackdropStyle(
        backdropProgress,
        backdropTransition,
        POPUP_BACKDROP_ALPHA,
        POPUP_BACKDROP_BLUR_RPX
      )
    });
  },

  // 记录身份与请求代次共同约束异步结果；同一 ID 关闭重开也不能复用旧表单。
  invalidateDetailRequest() {
    this._detailRequestId = (this._detailRequestId || 0) + 1;
    this._loadedDetailRequest = null;
  },

  isCurrentDetailRequest(request) {
    const card = this.data.activeCard;
    return !!(request && card && normalizeString(request.id) && !this._disposed &&
      this.data.isPopupVisible && !this._popupCloseTimer && request.requestId === this._detailRequestId &&
      ['id', 'refNo', 'auditTab', 'sApparatusId'].every(key => normalizeString(card[key]) === normalizeString(request[key])));
  },

  canSubmitAudit(request = this._loadedDetailRequest) {
    return request === this._loadedDetailRequest && this.isCurrentDetailRequest(request) &&
      !this.data.isDetailLoading && !this.data.isSubmitting &&
      getText(this.data.detailInfo, ['Id', 'id', 'ID']) === normalizeString(request.id);
  },

  openPopup(card) {
    historyPaging.disposeHistoryPagers(this);
    this.setData({ historyPaging: {} });
    this.invalidateDetailRequest();
    this.clearPopupTimers();
    this.resetPopupDragState();
    this.lockPageScroll();
    this.setData({
      activeCard: card,
      // 对齐旧页弹窗标题：区分区域确认/财务确认
      popupTitle: card && card.auditTab === 'finance' ? TEXTS.popupTitleFinance : TEXTS.popupTitleArea,
      isPopupVisible: true,
      isPopupEntered: false,
      isPopupContentEntered: false,
      popupPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
      popupBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION, POPUP_BACKDROP_ALPHA, POPUP_BACKDROP_BLUR_RPX),
      isDetailLoading: true,
      isSubmitting: false,
      detailInfo: {},
      detailHeaderTitle: '',
      detailHeaderSubtitle: '',
      pendingPartWarningItems: [],
      chargeWarningItems: [],
      detailSummaryRows: [],
      detailRowPairs: [],
      pendingPartCount: 0,
      partItems: [],
      submitHistoryItems: [],
      receiptHistoryItems: [],
      receiptHistorySummary: buildReceiptHistorySummary([]),
      detailTabBadges: buildDetailTabBadges([], []),
      financeProjectOptions: [{ label: TEXTS.chargeProjectPlaceholder, value: '' }],
      financeProjectIndex: 0,
      selectedFinanceProjectLabel: '',
      personOptions: [{ label: TEXTS.personPlaceholder, value: '' }],
      personIndex: 0,
      detailTab: 'detail',
      detailTabIndex: 0,
      detailTabContentVisible: true,
      formData: createInitialFormData()
    });
    this._popupEnterTimer = setTimeout(() => {
      this._popupEnterTimer = null;
      if (!this.data.isPopupVisible) {
        return;
      }

      this.setData({ isPopupEntered: true });
      this.setPopupVisualState(DRAWER_OPEN_TRANSLATE, DRAWER_PANEL_TRANSITION, 1, DRAWER_BACKDROP_TRANSITION);
    }, POPUP_ENTER_DELAY_MS);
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
    if (!touch) {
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

  handlePopupTouchEnd(e) {
    this.finishPopupTouch(e);
  },

  handlePopupTouchCancel(e) {
    this.finishPopupTouch(e);
  },

  async requestApi(path, payload, fallbackMessage, isCurrent = () => !this._disposed) {
    const result = await requestQuickApplyApi(path, payload || {});
    if (!isCurrent()) {
      return null;
    }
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

  syncCurrentList(nextData) {
    const activeAuditTab = nextData.activeAuditTab || this.data.activeAuditTab;
    const areaList = nextData.areaList || this.data.areaList;
    const financeList = nextData.financeList || this.data.financeList;
    const areaCount = typeof nextData.areaCount === 'number' ? nextData.areaCount : this.data.areaCount;
    const financeCount = typeof nextData.financeCount === 'number' ? nextData.financeCount : this.data.financeCount;
    const areaHasMore = typeof nextData.areaHasMore === 'boolean' ? nextData.areaHasMore : this.data.areaHasMore;
    const financeHasMore = typeof nextData.financeHasMore === 'boolean' ? nextData.financeHasMore : this.data.financeHasMore;
    const currentList = activeAuditTab === 'finance' ? financeList : areaList;
    nextData.currentList = currentList;
    nextData.currentCount = activeAuditTab === 'finance' ? financeCount : areaCount;
    nextData.totalCount = areaCount + financeCount;
    nextData.tabBadges = buildTabBadges(areaCount, financeCount);
    nextData.currentHasMore = activeAuditTab === 'finance' ? financeHasMore : areaHasMore;
    nextData.listLoadState = nextData[activeAuditTab + 'ListLoadState'] || this.data[activeAuditTab + 'ListLoadState'];
    nextData.hasListError = typeof nextData[activeAuditTab + 'ListError'] === 'boolean'
      ? nextData[activeAuditTab + 'ListError'] : this.data[activeAuditTab + 'ListError'];
    return nextData;
  },

  getPagination(tab) {
    this._pagers = this._pagers || {};
    if (!this._pagers[tab]) this._pagers[tab] = createPagination({
      pageSize: LIST_PAGE_SIZE,
      fetchPage: (request) => this.fetchAuditPage(tab, request),
      onChange: (state, event) => this.applyAuditPagination(tab, state, event)
    });
    return this._pagers[tab];
  },

  loadList(keywordOverride, append) {
    if (append) return this.getPagination(this.data.activeAuditTab).loadMore();
    if (this._enterTimer) clearTimeout(this._enterTimer);
    const keyword = typeof keywordOverride === 'string' ? normalizeString(keywordOverride) : normalizeString(this.data.keyword);
    this._committedKeyword = keyword;
    const batchId = this._auditBatchId = (this._auditBatchId || 0) + 1;
    return Promise.all(['area', 'finance'].map(tab => this.getPagination(tab).reload({ keyword }, { batchId })));
  },

  // 同一响应含两组列表：首屏合并网络请求，各分页实例仅消费自己的列表与 hasMore。
  async fetchAuditPage(tab, request) {
    const params = { pageNo: request.pageNo, pageSize: request.pageSize, keyword: request.query.keyword };
    // 同批次双标签合并；重查和保存回刷即使条件相同，也必须重新读取服务端。
    const key = JSON.stringify([request.meta.batchId, params]);
    this._pendingAuditPages = this._pendingAuditPages || new Map();
    if (!this._pendingAuditPages.has(key)) {
      const pending = requestQuickApplyApi(REQUEST_ENDPOINTS.list, params).finally(() => {
        if (this._pendingAuditPages.get(key) === pending) this._pendingAuditPages.delete(key);
      });
      this._pendingAuditPages.set(key, pending);
    }
    const result = await this._pendingAuditPages.get(key);
    if (!result || result.success === false) {
      const error = new Error(result && result.msg || TEXTS.loadFailed); error.result = result; throw error;
    }
    const data = result.data || {};
    const list = unwrapList(data[tab + 'List']).map((item, index) => buildListCard(item, tab, request.loadedCount + index));
    const totalCount = Math.max(Number(data[tab + 'Count']) || 0, request.loadedCount + list.length);
    return { list, pageNo: Number(data.pageNo) || request.pageNo, pageSize: Number(data.pageSize) || request.pageSize,
      totalCount, hasMore: typeof data[tab + 'HasMore'] === 'boolean' ? data[tab + 'HasMore'] : request.pageNo * request.pageSize < totalCount };
  },

  applyAuditPagination(tab, state, event) {
    this._pagerStates = this._pagerStates || {};
    this._pagerStates[tab] = state;
    const patch = { isLoading: Object.values(this._pagerStates).some(item => item.isLoading),
      [tab + 'ListError']: state.errorPhase === 'reload',
      [tab + 'ListLoadState']: !state.list.length || state.isLoading ? 'hidden' : state.isLoadingMore ? 'loading'
        : state.errorPhase === 'more' ? 'error' : !state.hasMore ? 'finished' : 'hidden' };
    if (event.type === 'start' || event.type === 'discarded') {
      this.setData(this.syncCurrentList(patch)); return;
    }
    Object.assign(patch, { [tab + 'List']: state.list, [tab + 'Count']: state.totalCount,
      [tab + 'PageNo']: state.pageNo, [tab + 'HasMore']: state.hasMore, hasLoaded: state.hasLoaded });
    this.setData(this.syncCurrentList(patch));
    if (!event.append) this.triggerContentEnter(event.isCurrent);
    if (event.type === 'error' && state.error && auth.isAuthFailure(state.error.result)) {
      this.handleRequestFailure(state.error.result, TEXTS.loadFailed);
    }
    if (!Object.values(this._pagerStates).some(item => item.isLoading || item.isLoadingMore)) wx.stopPullDownRefresh();
  },

  loadMoreCurrentTab() { return this.getPagination(this.data.activeAuditTab).loadMore(); },
  retryList() { return this.getPagination(this.data.activeAuditTab).retry(); },

  onAuditTabTap(e) {
    const nextTab = normalizeString(e.currentTarget.dataset.tab);
    if (!nextTab || nextTab === this.data.activeAuditTab) {
      return;
    }

    if (this._auditTabTimer) {
      clearTimeout(this._auditTabTimer);
      this._auditTabTimer = null;
    }

    this.setData(this.syncCurrentList({
      activeAuditTab: nextTab,
      auditTabIndex: nextTab === 'finance' ? 1 : 0,
      auditTabContentVisible: false
    }));
    this._auditTabTimer = setTimeout(() => {
      this._auditTabTimer = null;
      this.setData({ auditTabContentVisible: true });
    }, TAB_TRANSITION_MS);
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

  async onCardTap(e) {
    const index = Number(e.currentTarget.dataset.index);
    const card = this.data.currentList[index];
    if (!card) {
      return;
    }

    this.openPopup(card);
    await this.loadDetail(card);
  },

  async loadDetail(card) {
    this.invalidateDetailRequest();
    const request = Object.assign({}, card, { requestId: this._detailRequestId });
    const isCurrent = () => this.isCurrentDetailRequest(request);
    try {
      const detailResult = await this.requestApi(
        REQUEST_ENDPOINTS.detail,
        {
          id: card.id,
          refNo: card.refNo,
          auditTab: card.auditTab,
          sApparatusId: card.sApparatusId
        },
        TEXTS.detailFailed,
        isCurrent
      );

      if (!isCurrent()) {
        return;
      }
      if (!detailResult) {
        this.closePopup();
        return;
      }

      const detail = unwrapRecord(detailResult.data);
      if (getText(detail, ['Id', 'id', 'ID']) !== normalizeString(request.id)) {
        throw new Error(TEXTS.detailFailed);
      }
      const [partsResult, financeOptionsResult, workerOptionsResult] = await Promise.all([
        this.requestOptionalApi(REQUEST_ENDPOINTS.parts, {
          id: card.id,
          refNo: card.refNo,
          auditTab: card.auditTab,
          sApparatusId: card.sApparatusId
        }),
        this.requestOptionalApi(REQUEST_ENDPOINTS.financeOptions, {}),
        this.requestOptionalApi(REQUEST_ENDPOINTS.workers, {})
      ]);

      const partsPayload = partsResult && partsResult.data ? partsResult.data : {};
      const submitHistoryPayload = {};
      const receiptHistoryPayload = {};
      const financeOptionsPayload = financeOptionsResult && financeOptionsResult.data ? financeOptionsResult.data : {};
      const workerOptionsPayload = workerOptionsResult && workerOptionsResult.data ? workerOptionsResult.data : {};

      if (!isCurrent()) {
        return;
      }

      this.setData(buildPopupDataState(detail, partsPayload, submitHistoryPayload, receiptHistoryPayload, financeOptionsPayload, workerOptionsPayload));
      this._loadedDetailRequest = request;
      await this.loadAuditHistories(card);
      if (!isCurrent()) return;
      if (!this.data.isPopupContentEntered) {
        this.triggerPopupContentEnter(POPUP_CONTENT_ENTER_DELAY_MS);
      }
    } catch (error) {
      if (!isCurrent()) {
        return;
      }
      wx.showToast({ title: (error && error.message) || TEXTS.detailFailed, icon: 'none' });
      this.closePopup();
    } finally {
      if (isCurrent()) {
        this.setData({ isDetailLoading: false });
      }
    }
  },

  loadAuditHistories(card) {
    const query = { id: card.id, refNo: card.refNo, sApparatusId: card.sApparatusId };
    const submit = historyPaging.loadHistory(this, { key: 'submit', endpoint: REQUEST_ENDPOINTS.submitHistory,
      listKey: 'submitHistoryItems', badgeKey: 'submit', mapItems: buildSubmitHistoryItems,
      onState: (state, event, payload) => event.type === 'success' && !event.append
        ? { chargeWarningItems: buildChargeWarningItems(payload) } : {}
    }, query);
    const receipt = historyPaging.loadHistory(this, { key: 'receipt', endpoint: REQUEST_ENDPOINTS.receiptHistory,
      listKey: 'receiptHistoryItems', badgeKey: 'receipt', mapItems: buildReceiptHistoryItems,
      onState: (state, event, payload) => {
        if (event.type === 'error' && !event.append) return { receiptHistorySummary: { totalAmount: '--', paidAmount: '--', unpaidAmount: '--' } };
        if (event.type !== 'success') return {};
        const stats = payload && (payload.stats || payload.Stats);
        // 合计必须来自同筛选全量 SQL，不能把已加载页伪装成全部。
        return { receiptHistorySummary: stats ? {
          totalAmount: formatAmount(stats.totalAmount == null ? stats.TotalAmount : stats.totalAmount),
          paidAmount: formatAmount(stats.paidAmount == null ? stats.PaidAmount : stats.paidAmount),
          unpaidAmount: formatAmount(stats.unpaidAmount == null ? stats.UnpaidAmount : stats.unpaidAmount)
        } : { totalAmount: '--', paidAmount: '--', unpaidAmount: '--' } };
      }
    }, query);
    return Promise.all([submit, receipt]);
  },

  retryHistory(event) { return historyPaging.retryHistory(this, event); },
  onPopupScrollToLower() { return historyPaging.loadMoreHistory(this, this.data.detailTab); },

  onFormInput(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) {
      return;
    }

    const formData = Object.assign({}, this.data.formData, {
      [field]: normalizeString(e.detail.value)
    });
    formData.feeTotal = formatOptionalAmount(calculateFeeTotal(formData));
    this.setData({
      formData
    });
  },

  onFeeStatusTap(e) {
    const value = normalizeString(e.currentTarget.dataset.value);
    this.setData({
      'formData.feeStatus': value
    });
  },

  onFinanceProjectChange(e) {
    const financeProjectIndex = Number(e.detail.value) || 0;
    const selectedItem = this.data.financeProjectOptions[financeProjectIndex] || { label: '', value: '' };
    const financeProject = normalizeString(selectedItem.value);

    this.setData({
      financeProjectIndex,
      selectedFinanceProjectLabel: financeProject ? formatFieldValue(selectedItem.label || selectedItem.value) : '',
      'formData.financeProject': financeProject,
      'formData.financeProjectLabel': normalizeString(selectedItem.label)
    });
  },

  onPersonInChargeChange(e) {
    const personIndex = Number(e.detail.value) || 0;
    const selectedItem = this.data.personOptions[personIndex] || { label: '', value: '' };

    this.setData({
      personIndex,
      'formData.personInCharge': normalizeString(selectedItem.value)
    });
  },

  onPartPriceInput(e) {
    const index = Number(e.currentTarget.dataset.index);
    if (!Number.isInteger(index) || index < 0 || index >= this.data.partItems.length) {
      return;
    }

    const partItems = (this.data.partItems || []).map((item, itemIndex) => Object.assign({}, item, {
      price: itemIndex === index ? normalizeString(e.detail.value) : item.price
    }));
    const partsTotal = partItems.reduce((sum, item) => sum + toAmount(item.price), 0);
    const formData = Object.assign({}, this.data.formData);
    if (partsTotal > 0) {
      formData.partsFee = formatAmount(partsTotal);
    }
    formData.feeTotal = formatOptionalAmount(calculateFeeTotal(formData));
    this.setData({
      partItems,
      formData
    });
  },

  submitAudit() {
    if (!this.canSubmitAudit()) {
      return;
    }
    // 确认框也绑定本次详情，避免确认期间切换记录后保存另一张单据。
    const request = this._loadedDetailRequest;

    // MIG-004：对齐旧页 AuditSumbit 二次确认；警告条件与服务端 SaveChargesAuditAsync 一致
    const warnings = buildSubmitWarnings(this.data);
    const content = warnings.length
      ? warnings.join('') + TEXTS.saveConfirmWarningSuffix
      : TEXTS.saveConfirmDefault;

    wx.showModal({
      title: TEXTS.saveConfirmTitle,
      content,
      showCancel: true,
      success: (res) => {
        if (res && res.confirm) {
          this.doSubmitAudit(request);
        }
      }
    });
  },

  async doSubmitAudit(request = this._loadedDetailRequest) {
    if (!this.canSubmitAudit(request)) {
      return;
    }

    const card = request;
    const payload = {
      id: card.id,
      refNo: card.refNo,
      auditTab: card.auditTab,
      sApparatusId: card.sApparatusId,
      manHourFee: this.data.formData.manHourFee,
      partsFee: this.data.formData.partsFee,
      travelFee: this.data.formData.travelFee,
      otherFee: this.data.formData.otherFee,
      personInCharge: this.data.formData.personInCharge,
      note: this.data.formData.note,
      feeStatus: this.data.formData.feeStatus,
      swo: this.data.formData.swo,
      parts: (this.data.partItems || []).map((item) => ({
        id: item.id,
        manageNo: item.manageNo,
        price: item.price
      }))
    };

    this.setData({ isSubmitting: true });
    try {
      const result = await this.requestApi(REQUEST_ENDPOINTS.save, payload, TEXTS.saveFailed, () => this.isCurrentDetailRequest(request));
      if (!result || !this.isCurrentDetailRequest(request)) {
        return;
      }

      wx.showToast({
        title: result.msg || TEXTS.saveSuccess,
        icon: 'none',
        duration: 2200
      });
      this.closePopup();
      await this.loadList(this._committedKeyword || '');
    } catch (error) {
      if (this.isCurrentDetailRequest(request)) {
        wx.showToast({ title: (error && error.message) || TEXTS.saveFailed, icon: 'none' });
      }
    } finally {
      if (this.isCurrentDetailRequest(request)) {
        this.setData({ isSubmitting: false });
      }
    }
  },

  closePopup(options) {
    historyPaging.disposeHistoryPagers(this);
    if (options && options.currentTarget) {
      options = null;
    }

    this.invalidateDetailRequest();
    if (!this.data.isPopupVisible) {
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
    }, POPUP_EXIT_MS);
    return true;
  },

  goBack() {
    if (getCurrentPages().length > 1) {
      wx.navigateBack({ delta: 1 });
      return;
    }

    wx.reLaunch({ url: HOME_PAGE });
  },

  noop() {},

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

}, {"title":"费用确认","customNavigation":true}));
