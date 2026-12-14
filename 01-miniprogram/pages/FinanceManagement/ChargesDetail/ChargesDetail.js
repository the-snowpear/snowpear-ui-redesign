const auth = require('../../../utils/auth');
const pageCache = require('../../../utils/page-cache');
const cache = require('../../../utils/cache/index');
const env = require('../../../utils/env');
const { calcPartTotal, moneyToChinese } = require('../charges-detail-values');
const { openChargeAttachment } = require('../charges-attachments');
var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');
const {
  decodeRouteValue,
  formatFieldValue,
  getNavLayout,
  normalizeString,
  requestQuickApplyApi
} = require('../../Apply/quickapply/common');
const HOME_PAGE = '/pages/Home/Home';
const BROWSE_PAGE = '/pages/FinanceManagement/ChargesBrowse/ChargesBrowse';
const INVOICE_PAGE = '/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply';
const ENTER_DELAY_MS = 80;
const TAB_TRANSITION_MS = 160;
const SHEET_OPEN_DELAY_MS = 24;
const SHEET_CLOSE_MS = 260;
const TAB_DETAIL = 'detail';
const TAB_CHARGE_HISTORY = 'chargeHistory';
const TAB_RECEIPT_HISTORY = 'receiptHistory';
const SHEET_PART = 'part';
const SHEET_RELATION = 'relation';

const ENDPOINTS = {
  detail: '/api/FinanceManagement/GetChargesDetail',
  save: '/api/FinanceManagement/SaveChargesDetail',
  relation: '/api/FinanceManagement/SaveChargesRelation',
  options: '/api/FinanceManagement/GetChargesEditOptions'
};

const TEXTS = {
  pageTitle: '\u6536\u8d39\u5355\u8be6\u60c5',
  loadingText: '\u52a0\u8f7d\u4e2d...',
  emptyTitle: '\u672a\u67e5\u5230\u6536\u8d39\u5355\u8be6\u60c5',
  emptySubtitle: '\u8bf7\u8fd4\u56de\u5217\u8868\u540e\u91cd\u65b0\u9009\u62e9\u6536\u8d39\u5355',
  loadFailed: '\u52a0\u8f7d\u6536\u8d39\u5355\u8be6\u60c5\u5931\u8d25',
  bindRequired: '\u8bf7\u5148\u7ed1\u5b9a\u5458\u5de5\u8d26\u53f7',
  noChargeKey: '\u7f3a\u5c11\u6536\u8d39\u5355\u7f16\u53f7',
  detailTab: '\u8be6\u60c5',
  chargeHistoryTab: '\u6536\u8d39\u5c65\u5386',
  receiptHistoryTab: '\u53d1\u7968\u5c65\u5386',
  overviewTitle: '\u6536\u8d39\u5355\u6982\u89c8',
  costTitle: '\u8d39\u7528\u4fe1\u606f',
  partsTitle: '\u90e8\u54c1\u660e\u7ec6',
  ownerTitle: '\u8d23\u4efb\u4e0e\u9879\u76ee',
  confirmTitle: '\u63d0\u4ea4\u4e0e\u786e\u8ba4',
  attachTitle: '\u9644\u4ef6',
  updateTitle: '\u66f4\u65b0\u8bb0\u5f55',
  edit: '\u7f16\u8f91',
  cancel: '\u53d6\u6d88',
  save: '\u4fdd\u5b58',
  invoice: '\u5f00\u7968',
  relation: '\u5173\u8054\u53f7\u7801',
  managerAudit: '\u533a\u57df\u786e\u8ba4',
  financeAudit: '\u8d22\u52a1\u786e\u8ba4',
  readonlyHint: '\u9ed8\u8ba4\u53ea\u8bfb\uff0c\u70b9\u51fb\u7f16\u8f91\u540e\u53ef\u8c03\u6574\u8d39\u7528\u3001\u8d23\u4efb\u4eba\u4e0e\u5907\u6ce8',
  emptyParts: '\u6682\u65e0\u90e8\u54c1\u660e\u7ec6',
  emptyAttach: '\u6682\u65e0\u9644\u4ef6',
  emptyChargeHistory: '\u6682\u65e0\u6536\u8d39\u5c65\u5386',
  emptyReceiptHistory: '\u6682\u65e0\u53d1\u7968\u5c65\u5386',
  copyAttachment: '点击打开附件',
  attachmentCopied: '\u9644\u4ef6\u94fe\u63a5\u5df2\u590d\u5236',
  attachmentNoUrl: '\u9644\u4ef6\u6682\u65e0\u94fe\u63a5',
  amountTotal: '\u5408\u8ba1',
  amountPaid: '\u5df2\u5230\u6b3e',
  amountUnpaid: '\u672a\u5230\u6b3e',
  partsFee: '\u90e8\u54c1\u8d39',
  manHourFee: '\u5de5\u65f6\u8d39',
  travelFee: '\u5dee\u65c5\u8d39',
  otherFee: '\u5176\u5b83\u8d39',
  feeSum: '\u8d39\u7528\u5408\u8ba1',
  amountChinese: '\u5927\u5199\u4eba\u6c11\u5e01',
  feeStatus: '\u8d39\u7528\u60c5\u51b5',
  chargeProject: '\u6536\u8d39\u9879\u76ee',
  projectCode: '\u9879\u76ee\u7f16\u7801',
  personInCharge: '\u8d23\u4efb\u4eba',
  swo: 'SWO',
  note: '\u5907\u6ce8',
  partSheetTitle: '\u90e8\u54c1',
  partSheetSubtitle: '\u7ef4\u62a4\u5f53\u524d\u6536\u8d39\u5355\u7684\u90e8\u54c1\u8d39\u7528',
  relationSheetTitle: '\u5173\u8054\u53f7\u7801',
  relationSheetSubtitle: '\u9009\u62e9\u6216\u5f55\u5165\u9700\u8981\u5173\u8054\u7684\u5408\u540c\u6216\u6536\u8d39\u5355',
  addPart: '\u65b0\u589e\u90e8\u54c1',
  editPart: '\u7f16\u8f91\u90e8\u54c1',
  partName: '\u5546\u54c1\u540d\u79f0',
  partNo: '\u89c4\u683c\u578b\u53f7',
  partSN: '\u7f16\u53f7SN',
  partQty: '\u6570\u91cf',
  partPrice: '\u5355\u4ef7',
  partTotal: '\u91d1\u989d',
  delete: '\u5220\u9664',
  confirm: '\u786e\u5b9a',
  close: '\u5173\u95ed',
  relationType: '\u5173\u8054\u7c7b\u522b',
  relationId: '\u5173\u8054ID',
  relationNo: '\u5173\u8054\u53f7\u7801',
  relationKeyword: '\u5173\u952e\u5b57',
  relationCustomer: '\u7528\u6237\u540d\u79f0',
  relationSelect: '\u5173\u8054\u9009\u62e9',
  manualRelationInput: '\u624b\u52a8\u8f93\u5165\u5173\u8054\u53f7\u7801',
  saveSuccess: '\u4fdd\u5b58\u6210\u529f',
  saveFailed: '\u4fdd\u5b58\u6536\u8d39\u5355\u5931\u8d25',
  relationSaved: '\u5173\u8054\u5df2\u4fdd\u5b58',
  relationFailed: '\u4fdd\u5b58\u5173\u8054\u5931\u8d25',
  auditConfirmTitle: '\u786e\u8ba4\u5ba1\u6838',
  auditConfirmContent: '\u786e\u5b9a\u63d0\u4ea4\u5f53\u524d\u786e\u8ba4\u64cd\u4f5c\u5417\uff1f',
  auditSuccess: '\u5ba1\u6838\u5df2\u63d0\u4ea4',
  auditFailed: '\u5ba1\u6838\u63d0\u4ea4\u5931\u8d25',
  optionsFailed: '\u52a0\u8f7d\u7f16\u8f91\u9009\u9879\u5931\u8d25',
  partRequired: '\u8bf7\u586b\u5199\u90e8\u54c1\u540d\u79f0',
  relationRequired: '\u8bf7\u9009\u62e9\u6216\u8f93\u5165\u5173\u8054\u53f7\u7801',
  backToList: '\u8fd4\u56de\u5217\u8868',
  saving: '\u4fdd\u5b58\u4e2d...',
  yuan: '\u5143',
  unconfirmed: '\u672a\u786e\u8ba4',
  emptyValue: '--'
};

const STATUS_OPTIONS = [
  { value: 'SF', label: '\u6b63\u5e38\u6536\u8d39' },
  { value: 'DD', label: '\u8d39\u7528\u5f85\u5b9a' },
  { value: 'JS', label: '\u5382\u5bb6\u7ed3\u7b97' },
  { value: 'WS', label: '\u4e0d\u6536\u8d39' }
];

const RELATION_TYPE_OPTIONS = [
  { value: 'HT', label: '\u5408\u540c' },
  { value: 'SF', label: '\u6536\u8d39\u5355' }
];

function pickValue(source, keys) {
  const data = source || {};
  for (let index = 0; index < keys.length; index += 1) {
    const value = data[keys[index]];
    if (value !== undefined && value !== null && normalizeString(value) !== '') {
      return value;
    }
  }
  return '';
}

function getList(source, key) {
  const data = source || {};
  const direct = data[key];
  const upper = data[key.charAt(0).toUpperCase() + key.slice(1)];
  return Array.isArray(direct) ? direct : (Array.isArray(upper) ? upper : []);
}

function displayValue(value) {
  return formatFieldValue(value, TEXTS.emptyValue);
}

function cleanValue(value) {
  const text = normalizeString(value);
  return text === TEXTS.emptyValue ? '' : text;
}

function toMoneyNumber(value) {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : 0;
  }
  const text = normalizeString(value).replace(/,/g, '').replace(/[^\d.-]/g, '');
  const amount = Number(text || 0);
  return Number.isFinite(amount) ? amount : 0;
}

function cleanLegacyDetailText(value) {
  // 旧详情/履历 SQL 只移除空格、CR/LF、Tab，并把反斜杠转下划线；不截断正文。
  return normalizeString(value).replace(/[\r\n\t ]/g, '').replace(/\\/g, '_');
}

function validAmount(value) {
  const text = normalizeString(value);
  return text === '' || (/^-?(?:\d+(?:\.\d*)?|\.\d+)$/.test(text) && Number.isFinite(Number(text)));
}

function normalizeAmount(value) {
  const amount = toMoneyNumber(value);
  return Math.abs(amount) < 0.005 ? 0 : amount;
}

function formatMoney(value) {
  return normalizeAmount(value).toFixed(2);
}

function formatMoneyText(value) {
  return formatMoney(value) + TEXTS.yuan;
}

// 保留API的空值含义；明确的0仍显示金额，合计/大写继续使用原零金额展示。
function hasMoneyValue(value) {
  return value !== null && value !== undefined && normalizeString(value) !== '';
}

function optionalMoneyText(value) {
  return hasMoneyValue(value) ? formatMoneyText(value) : TEXTS.emptyValue;
}

function joinText(parts, separator) {
  return (parts || []).map(normalizeString).filter(Boolean).join(separator || '');
}

function formatLabelValue(label, value) {
  const text = normalizeString(value);
  return text ? label + '\uff1a' + text : '';
}

function findStatusIndex(value) {
  const normalized = normalizeString(value);
  const index = STATUS_OPTIONS.findIndex((item) => item.value === normalized || item.label === normalized);
  return index;
}

function formatFeeStatus(value) {
  const normalized = normalizeString(value);
  const item = STATUS_OPTIONS.find((option) => option.value === normalized || option.label === normalized);
  return item ? item.label : (normalized || TEXTS.emptyValue);
}

function formatConfirmText(value, dateValue) {
  const valueText = normalizeString(value);
  const dateText = normalizeString(dateValue);
  const validDate = dateText && dateText.indexOf('1905') === -1 ? dateText : '';
  if (valueText && validDate) {
    return valueText + ' / ' + validDate;
  }
  if (validDate) {
    return validDate;
  }
  return valueText || TEXTS.unconfirmed;
}

function pairRows(prefix, fields) {
  const rows = [];
  let pair = [];

  function pushPair() {
    if (!pair.length) return;
    if (pair.length === 1) pair[0].isFull = true;
    rows.push({ id: prefix + '-' + rows.length, fields: pair, isFull: pair.length === 1 });
    pair = [];
  }

  (fields || []).forEach((field) => {
    const next = Object.assign({}, field, { value: displayValue(field.value) });
    if (next.isFull) {
      pushPair();
      rows.push({ id: prefix + '-' + rows.length, fields: [next], isFull: true });
      return;
    }
    pair.push(next);
    if (pair.length === 2) {
      pushPair();
    }
  });
  pushPair();
  return rows;
}


function sumPartTotals(list) {
  return (Array.isArray(list) ? list : []).reduce((total, item) => total + toMoneyNumber(item.total), 0);
}

function buildHeader(detail) {
  const feeStatus = pickValue(detail, ['FeeStatus', 'feeStatus', 'ManagerAdvice', 'managerAdvice']);
  return {
    id: normalizeString(pickValue(detail, ['Id', 'id'])),
    refNo: displayValue(pickValue(detail, ['RefNo', 'refNo'])),
    rawRefNo: normalizeString(pickValue(detail, ['RefNo', 'refNo'])),
    customerName: displayValue(pickValue(detail, ['CustomerName', 'customerName'])),
    apparatusModel: displayValue(pickValue(detail, ['ApparatusModel', 'apparatusModel'])),
    sApparatusId: normalizeString(pickValue(detail, ['SApparatusId', 'sApparatusId', 'SApparatusID'])),
    area: displayValue(pickValue(detail, ['Area', 'area'])),
    bu: displayValue(pickValue(detail, ['BU', 'bu'])),
    producer: displayValue(pickValue(detail, ['Producer', 'producer'])),
    feeSum: formatMoney(pickValue(detail, ['FeeSum', 'feeSum', 'FeeSUM', 'FeeSUM1'])),
    feeSumText: formatMoneyText(pickValue(detail, ['FeeSum', 'feeSum', 'FeeSUM', 'FeeSUM1'])),
    feeStatus: formatFeeStatus(feeStatus)
  };
}

function normalizePartItems(list) {
  return (Array.isArray(list) ? list : []).map((item, index) => {
    const qtyValue = toMoneyNumber(pickValue(item, ['Amount', 'amount', 'Qty', 'qty']));
    const priceValue = toMoneyNumber(pickValue(item, ['Price', 'price']));
    const source = normalizeString(pickValue(item, ['Source', 'source']));
    const totalValue = calcPartTotal(qtyValue, priceValue, source);
    return {
      id: normalizeString(pickValue(item, ['Id', 'id'])) || 'part-' + index,
      name: displayValue(pickValue(item, ['PartsName', 'partsName', 'name'])),
      no: displayValue(pickValue(item, ['PartsNo', 'partsNo', 'no'])),
      sn: displayValue(pickValue(item, ['PartsSN', 'partsSN', 'sn'])),
      qty: formatMoney(qtyValue),
      price: formatMoney(priceValue),
      total: formatMoney(totalValue),
      source: displayValue(pickValue(item, ['Source', 'source'])),
      notWrittenOffCount: Number(pickValue(item, ['NotWrittenOffCount', 'notWrittenOffCount'])) || 0
    };
  });
}

function splitRelationText(value) {
  return normalizeString(value).split(',').map(normalizeString).filter(Boolean);
}

function normalizeRelations(list, detail) {
  const sourceList = Array.isArray(list) && list.length ? list : [];
  const relationNo = pickValue(detail, ['RelationNo', 'relationNo']);
  const relationId = pickValue(detail, ['RelationID', 'relationID', 'RelationId', 'relationId']);
  const relationType = pickValue(detail, ['RelationType', 'relationType']);
  const merged = sourceList.slice();
  if (!sourceList.length && (normalizeString(relationNo) || normalizeString(relationId))) {
    const types = splitRelationText(relationType);
    const ids = splitRelationText(relationId);
    const nos = splitRelationText(relationNo);
    const count = Math.max(types.length, ids.length, nos.length);
    for (let index = 0; index < count; index += 1) {
      merged.push({
        RelationType: types[index] || types[0] || 'HT',
        RelationID: ids[index] || '',
        RelationNo: nos[index] || ''
      });
    }
  }

  const seen = {};
  return merged.map((item, index) => {
    const type = normalizeString(pickValue(item, ['RelationType', 'relationType'])) || 'HT';
    const id = normalizeString(pickValue(item, ['RelationID', 'relationID', 'RelationId', 'relationId']));
    const no = normalizeString(pickValue(item, ['RelationNo', 'relationNo', 'RefNo', 'refNo']));
    return {
      id: type + '-' + (id || no || index),
      type,
      typeText: type === 'SF' ? RELATION_TYPE_OPTIONS[1].label : RELATION_TYPE_OPTIONS[0].label,
      relationId: id,
      relationNo: displayValue(no)
    };
  }).filter((item) => {
    const key = item.type + ':' + item.relationId + ':' + item.relationNo;
    if (seen[key]) return false;
    seen[key] = true;
    return item.relationId || item.relationNo !== TEXTS.emptyValue;
  });
}

function buildOverviewRows(detail, relations) {
  const relationText = (relations || []).map((item) => item.typeText + ' / ' + item.relationNo).join('\n');
  return pairRows('overview', [
    { key: 'customer', label: '\u7528\u6237', value: pickValue(detail, ['CustomerName', 'customerName']), isFull: true },
    { key: 'model', label: '\u8bbe\u5907', value: pickValue(detail, ['ApparatusModel', 'apparatusModel']), isFull: true },
    { key: 'refNo', label: 'RefNo', value: pickValue(detail, ['RefNo', 'refNo']) },
    { key: 'apparatusId', label: '\u8bbe\u5907\u7f16\u53f7', value: pickValue(detail, ['SApparatusId', 'sApparatusId', 'SApparatusID']) },
    { key: 'area', label: '\u533a\u57df', value: pickValue(detail, ['Area', 'area']) },
    { key: 'bu', label: 'BU', value: pickValue(detail, ['BU', 'bu']) },
    { key: 'producer', label: '\u8bbe\u5907\u5382\u5bb6', value: pickValue(detail, ['Producer', 'producer']) },
    { key: 'contractType', label: '\u4fdd\u4fee\u7c7b\u578b', value: pickValue(detail, ['ContractType', 'contractType']) },
    { key: 'relation', label: TEXTS.relationNo, value: relationText, isFull: true }
  ]);
}

function buildAmountState(detail, partItems) {
  const rawPartsFee = pickValue(detail, ['PartsFee', 'partsFee']);
  const partTotal = sumPartTotals(partItems);
  const partsFee = normalizeString(rawPartsFee) ? toMoneyNumber(rawPartsFee) : partTotal;
  const manHourFee = toMoneyNumber(pickValue(detail, ['ManHourFee', 'manHourFee']));
  const travelFee = toMoneyNumber(pickValue(detail, ['TravelFee', 'travelFee']));
  const otherFee = toMoneyNumber(pickValue(detail, ['OtherFee', 'otherFee']));
  const rawFeeSum = pickValue(detail, ['FeeSum', 'feeSum', 'FeeSUM', 'FeeSUM1']);
  const computedFeeSum = partsFee + manHourFee + travelFee + otherFee;
  const feeSum = normalizeString(rawFeeSum) ? toMoneyNumber(rawFeeSum) : computedFeeSum;
  return {
    partsFee,
    manHourFee,
    travelFee,
    otherFee,
    feeSum,
    computedFeeSum,
    feeSumChinese: moneyToChinese(feeSum)
  };
}

function buildCostRows(detail, amounts) {
  return pairRows('cost', [
    { key: 'partsFee', label: TEXTS.partsFee, value: formatMoneyText(amounts.partsFee) },
    { key: 'manHourFee', label: TEXTS.manHourFee, value: formatMoneyText(amounts.manHourFee) },
    { key: 'travelFee', label: TEXTS.travelFee, value: formatMoneyText(amounts.travelFee) },
    { key: 'otherFee', label: TEXTS.otherFee, value: formatMoneyText(amounts.otherFee) },
    { key: 'feeSum', label: TEXTS.feeSum, value: formatMoneyText(amounts.feeSum) },
    { key: 'feeStatus', label: TEXTS.feeStatus, value: formatFeeStatus(pickValue(detail, ['FeeStatus', 'feeStatus', 'ManagerAdvice', 'managerAdvice'])) },
    { key: 'amountChinese', label: TEXTS.amountChinese, value: amounts.feeSumChinese, isFull: true },
    { key: 'fpsum', label: '\u5f00\u7968\u91d1\u989d', value: optionalMoneyText(pickValue(detail, ['Fpsum', 'fpsum'])) },
    { key: 'daokuan', label: '\u5230\u6b3e\u91d1\u989d', value: optionalMoneyText(pickValue(detail, ['Daokuan', 'daokuan'])) }
  ]);
}

function buildOwnerRows(detail) {
  return pairRows('owner', [
    { key: 'xiangmu', label: '\u6536\u8d39\u9879\u76ee', value: pickValue(detail, ['Xiangmu', 'xiangmu']) },
    { key: 'xiangmuCode', label: '\u9879\u76ee\u7f16\u7801', value: pickValue(detail, ['XiangmuCode', 'xiangmuCode']) },
    { key: 'personInCharge', label: TEXTS.personInCharge, value: pickValue(detail, ['PersonInChargeSales', 'personInChargeSales']) },
    { key: 'swo', label: TEXTS.swo, value: pickValue(detail, ['SWO', 'swo']) },
    { key: 'note', label: TEXTS.note, value: cleanLegacyDetailText(pickValue(detail, ['Note', 'note'])), isFull: true }
  ]);
}

function buildConfirmRows(detail) {
  return pairRows('confirm', [
    { key: 'recorder', label: '\u63d0\u4ea4\u4eba', value: pickValue(detail, ['Recorder', 'recorder']) },
    { key: 'recorderDate', label: '\u63d0\u4ea4\u65e5\u671f', value: pickValue(detail, ['RecorderDate', 'recorderDate']) },
    { key: 'managerConfirm', label: '\u533a\u57df\u786e\u8ba4', value: formatConfirmText(pickValue(detail, ['ManagerConfirm', 'managerConfirm']), pickValue(detail, ['ManagerConfirmDate', 'managerConfirmDate'])), isFull: true },
    { key: 'financeConfirm', label: '\u8d22\u52a1\u786e\u8ba4', value: formatConfirmText(pickValue(detail, ['FinanceConfirm', 'financeConfirm']), pickValue(detail, ['FinanceConfirmDate', 'financeConfirmDate'])), isFull: true }
  ]);
}

function normalizeAttachmentItems(list) {
  return (Array.isArray(list) ? list : []).map((item, index) => ({
    id: normalizeString(pickValue(item, ['Id', 'id'])) || 'attach-' + index,
    title: displayValue(pickValue(item, ['FileName', 'fileName', 'title'])),
    location: normalizeString(pickValue(item, ['Location', 'location']))
  }));
}

function normalizeChargeHistory(list) {
  return (Array.isArray(list) ? list : []).map((item, index) => {
    const fpsum = pickValue(item, ['Fpsum', 'fpsum']);
    const daokuan = pickValue(item, ['Daokuan', 'daokuan']);
    const tone = hasMoneyValue(fpsum) ? (hasMoneyValue(daokuan) ? 'done' : 'info') : 'plain';
    return {
      id: normalizeString(pickValue(item, ['Id', 'id'])) || 'charge-history-' + index,
      refNo: displayValue(pickValue(item, ['RefNo', 'refNo'])),
      rawRefNo: normalizeString(pickValue(item, ['RefNo', 'refNo'])),
      sApparatusId: normalizeString(pickValue(item, ['SApparatusId', 'sApparatusId', 'SApparatusID'])),
      feeSum: formatMoneyText(pickValue(item, ['FeeSum', 'feeSum', 'FeeSUM', 'FeeSUM1'])),
      tone,
      rows: [
        {
          id: 'charge-history-' + index + '-invoice',
          label: TEXTS.costTitle,
          value: joinText([
            formatLabelValue('\u5f00\u7968', hasMoneyValue(fpsum) ? formatMoneyText(fpsum) : ''),
            formatLabelValue('\u5230\u6b3e', hasMoneyValue(daokuan) ? formatMoneyText(daokuan) : '')
          ], ' / ') || formatFeeStatus(pickValue(item, ['FeeStatus', 'feeStatus', 'ManagerAdvice', 'managerAdvice']))
        },
        {
          id: 'charge-history-' + index + '-submit',
          label: '\u63d0\u4ea4',
          value: joinText([
            pickValue(item, ['Recorder', 'recorder']),
            pickValue(item, ['RecorderDate', 'recorderDate'])
          ], ' / ')
        },
        {
          id: 'charge-history-' + index + '-confirm',
          label: '\u786e\u8ba4',
          value: joinText([
            formatLabelValue('\u533a\u57df', formatConfirmText('', pickValue(item, ['ManagerConfirmDate', 'managerConfirmDate']))),
            formatLabelValue('\u8d22\u52a1', formatConfirmText('', pickValue(item, ['FinanceConfirmDate', 'financeConfirmDate'])))
          ], ' / ')
        },
        {
          id: 'charge-history-' + index + '-note',
          label: TEXTS.note,
          value: cleanLegacyDetailText(pickValue(item, ['Note', 'note']))
        }
      ].filter((row) => normalizeString(row.value)).map((row) => Object.assign({}, row, { value: displayValue(row.value) }))
    };
  });
}

function resolveReceiptTone(summary, income) {
  if (income === 0) {
    return { tone: 'warning', statusText: '\u672a\u5230\u6b3e' };
  }
  if (Math.abs(summary - income) > 0.005) {
    return { tone: 'info', statusText: '\u90e8\u5206\u5230\u6b3e' };
  }
  return { tone: 'done', statusText: '\u5df2\u5230\u6b3e' };
}

function normalizeReceiptHistory(list) {
  return (Array.isArray(list) ? list : []).map((item, index) => {
    const summary = toMoneyNumber(pickValue(item, ['Summary', 'summary', 'summaryAmount', 'Summary1', 'summary1']));
    const income = toMoneyNumber(pickValue(item, ['IncomeAmount', 'incomeAmount', 'income', 'IncomeAmount1', 'incomeAmount1']));
    const unpaid = summary - income;
    const receiptTone = resolveReceiptTone(summary, income);
    return {
      id: normalizeString(pickValue(item, ['Id', 'id'])) || 'receipt-history-' + index,
      title: '票号：' + displayValue(cleanLegacyDetailText(pickValue(item, ['FpNo', 'fpNo', 'FpNo1', 'fpNo1']))),
      statusText: receiptTone.statusText,
      tone: receiptTone.tone,
      summary: formatMoneyText(summary),
      income: formatMoneyText(income),
      unpaid: formatMoneyText(unpaid),
      rows: [
        { id: 'receipt-history-' + index + '-date', label: '开票日期', value: displayValue(pickValue(item, ['FpKaipiaoDate', 'fpKaipiaoDate', 'FpKaipiaoDate1', 'fpKaipiaoDate1'])) },
        { id: 'receipt-history-' + index + '-apply-date', label: '申请日期', value: displayValue(pickValue(item, ['FpDate', 'fpDate', 'dateText'])) },
        { id: 'receipt-history-' + index + '-amount', label: '金额', value: formatMoneyText(summary) },
        { id: 'receipt-history-' + index + '-income', label: '到款', value: formatMoneyText(income) },
        { id: 'receipt-history-' + index + '-worker', label: '\u7533\u8bf7', value: joinText([pickValue(item, ['FpWorker', 'fpWorker', 'workerText']), pickValue(item, ['FpDanwei', 'fpDanwei'])], ' / ') },
        { id: 'receipt-history-' + index + '-content', label: '\u5185\u5bb9', value: pickValue(item, ['FpNeirong', 'fpNeirong', 'contentText']) },
        { id: 'receipt-history-' + index + '-memo', label: TEXTS.note, value: cleanLegacyDetailText(pickValue(item, ['FpMemo', 'fpMemo', 'memoText'])) }
      ].filter((row) => normalizeString(row.value)).map((row) => Object.assign({}, row, { value: displayValue(row.value) }))
    };
  });
}

function buildReceiptSummary(receipts) {
  const summary = (receipts || []).reduce((total, item) => total + toMoneyNumber(item.summary), 0);
  const income = (receipts || []).reduce((total, item) => total + toMoneyNumber(item.income), 0);
  return {
    summary: formatMoneyText(summary),
    income: formatMoneyText(income),
    unpaid: formatMoneyText(summary - income)
  };
}

function createTabs(counts) {
  const data = counts || {};
  return [
    { key: TAB_DETAIL, label: TEXTS.detailTab, count: data.detail || 0 },
    { key: TAB_CHARGE_HISTORY, label: TEXTS.chargeHistoryTab, count: data.chargeHistory || 0 },
    { key: TAB_RECEIPT_HISTORY, label: TEXTS.receiptHistoryTab, count: data.receiptHistory || 0 }
  ];
}

function buildEditForm(detail, amounts) {
  const statusValue = normalizeString(pickValue(detail, ['FeeStatus', 'feeStatus', 'ManagerAdvice', 'managerAdvice']));
  return {
    partsFee: formatMoney(amounts.partsFee),
    manHourFee: formatMoney(amounts.manHourFee),
    travelFee: formatMoney(amounts.travelFee),
    otherFee: formatMoney(amounts.otherFee),
    feeSum: formatMoney(amounts.feeSum),
    feeSumChinese: moneyToChinese(amounts.feeSum),
    feeStatus: statusValue,
    xiangmu: normalizeString(pickValue(detail, ['Xiangmu', 'xiangmu'])),
    xiangmuCode: normalizeString(pickValue(detail, ['XiangmuCode', 'xiangmuCode'])),
    // 旧详情责任人控件默认绑定销售负责人，保持原页面映射。
    personInCharge: normalizeString(pickValue(detail, ['PersonInChargeSales', 'personInChargeSales'])),
    swo: normalizeString(pickValue(detail, ['SWO', 'swo'])),
    note: cleanLegacyDetailText(pickValue(detail, ['Note', 'note'])),
    relationType: normalizeString(pickValue(detail, ['RelationType', 'relationType'])) || 'HT',
    relationId: normalizeString(pickValue(detail, ['RelationID', 'relationID', 'RelationId', 'relationId'])),
    relationNo: normalizeString(pickValue(detail, ['RelationNo', 'relationNo']))
  };
}

function buildHeroMetaText(header) {
  return joinText([
    header.area === TEXTS.emptyValue ? '' : header.area,
    header.bu === TEXTS.emptyValue ? '' : header.bu,
    header.feeStatus === TEXTS.emptyValue ? '' : header.feeStatus
  ], ' / ');
}

function buildPageState(payload) {
  const data = payload || {};
  const detail = data.detail || data.Detail || {};
  const partItems = normalizePartItems(getList(data, 'parts'));
  const relations = normalizeRelations(getList(data, 'relations'), detail);
  const attachments = normalizeAttachmentItems(getList(data, 'attachments'));
  const chargeHistory = normalizeChargeHistory(getList(data, 'chargesHistory'));
  const receiptHistory = normalizeReceiptHistory(getList(data, 'receiptHistory'));
  const amounts = buildAmountState(detail, partItems);
  const header = buildHeader(detail);
  const editForm = buildEditForm(detail, amounts);
  const sectionErrors = getList(data, 'sectionErrors').map(item => ({
    key: normalizeString(item.key || item.Key), message: normalizeString(item.message || item.Message)
  }));
  const sectionErrorMessages = {};
  sectionErrors.forEach(item => { sectionErrorMessages[item.key] = item.message; });
  const partsLoaded = data.partsLoaded !== false && data.PartsLoaded !== false && !sectionErrorMessages.parts;
  const overviewRows = buildOverviewRows(detail, relations);
  const costRows = buildCostRows(detail, amounts);
  // 部品未加载时不拿记录值或空集合冒充当前合计；已加载的其它信息仍可阅读。
  if (!partsLoaded) {
    header.feeSumText = '金额未加载完整';
    costRows.forEach(row => row.fields.forEach(field => {
      if (['partsFee', 'feeSum', 'amountChinese'].includes(field.key)) field.value = '加载失败，请重试';
    }));
  }
  overviewRows.forEach(row => row.fields.forEach(field => {
    if (field.key === 'relation' && sectionErrorMessages.relations) field.value = sectionErrorMessages.relations;
    if (field.key === 'contractType' && sectionErrorMessages.contractType) field.value = sectionErrorMessages.contractType;
  }));

  return {
    detail,
    header,
    heroMetaText: buildHeroMetaText(header),
    overviewRows,
    costRows,
    sectionErrors,
    sectionErrorMessages,
    partsLoaded,
    ownerRows: buildOwnerRows(detail),
    confirmRows: buildConfirmRows(detail),
    updateDetail: displayValue(cleanLegacyDetailText(pickValue(detail, ['UpdateDetail', 'updateDetail']))),
    partItems,
    relations,
    attachmentItems: attachments,
    chargeHistory,
    receiptHistory,
    receiptSummary: buildReceiptSummary(receiptHistory),
    editForm,
    editStatusIndex: findStatusIndex(editForm.feeStatus),
    tabs: createTabs({
      detail: sectionErrorMessages.parts || sectionErrorMessages.attachments || sectionErrorMessages.relations ? '--' : partItems.length + attachments.length + relations.length,
      chargeHistory: sectionErrorMessages.chargesHistory ? '--' : chargeHistory.length,
      receiptHistory: sectionErrorMessages.receiptHistory ? '--' : receiptHistory.length
    }),
    currentUserName: normalizeString(data.currentUserName || data.CurrentUserName),
    currentAuthority: normalizeString(data.currentAuthority || data.CurrentAuthority),
    partSource: normalizeString(data.partSource || data.PartSource),
    partNotWrittenOffCount: Number(data.partNotWrittenOffCount || data.PartNotWrittenOffCount) || 0,
    canEdit: partsLoaded && (data.canEdit === true || data.CanEdit === true),
    canInvoice: partsLoaded && (data.canInvoice === true || data.CanInvoice === true),
    canRelate: !sectionErrorMessages.relations && (data.canRelate === true || data.CanRelate === true)
  };
}


function cloneItems(list) {
  return (Array.isArray(list) ? list : []).map((item) => Object.assign({}, item));
}

function normalizeStringList(list) {
  const map = {};
  return (Array.isArray(list) ? list : []).map(normalizeString).filter((item) => {
    if (!item || map[item]) return false;
    map[item] = true;
    return true;
  });
}

function normalizeRelationCustomers(list) {
  return (Array.isArray(list) ? list : []).map((item, index) => ({
    id: normalizeString(pickValue(item, ['CustomerId', 'customerId', 'Id', 'id'])) || 'customer-' + index,
    label: displayValue(pickValue(item, ['CustomerName', 'customerName', 'Name', 'name']))
  }));
}

function normalizeRelationRefs(list) {
  return (Array.isArray(list) ? list : []).map((item, index) => ({
    id: normalizeString(pickValue(item, ['Id', 'id', 'RelationID', 'relationID', 'RelationId', 'relationId'])) || 'relation-ref-' + index,
    label: displayValue(pickValue(item, ['RefNo', 'refNo', 'RelationNo', 'relationNo'])),
    relationNo: normalizeString(pickValue(item, ['RefNo', 'refNo', 'RelationNo', 'relationNo'])),
    relationType: normalizeString(pickValue(item, ['RelationType', 'relationType'])) || 'HT'
  }));
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  behaviors: [overlayBackIntercept],

  data: {
    texts: TEXTS,
    statusOptions: STATUS_OPTIONS,
    relationTypeOptions: RELATION_TYPE_OPTIONS,
    tabs: createTabs(),
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    pageLockStyle: '',
    pageContentLockStyle: '',
    isEntered: false,
    isLoading: false,
    loadError: '',
    sectionErrors: [],
    sectionErrorMessages: {},
    partsLoaded: true,
    hasLoaded: false,
    isSaving: false,
    activeTab: TAB_DETAIL,
    activeTabIndex: 0,
    tabContentVisible: true,
    detail: null,
    header: null,
    heroMetaText: '',
    overviewRows: [],
    costRows: [],
    ownerRows: [],
    confirmRows: [],
    updateDetail: TEXTS.emptyValue,
    partItems: [],
    relations: [],
    attachmentItems: [],
    chargeHistory: [],
    receiptHistory: [],
    receiptSummary: { summary: formatMoneyText(0), income: formatMoneyText(0), unpaid: formatMoneyText(0) },
    currentUserName: '',
    currentAuthority: '',
    partSource: '',
    partNotWrittenOffCount: 0,
    canEdit: false,
    canInvoice: false,
    canRelate: false,
    isEditing: false,
    editForm: buildEditForm({}, buildAmountState({}, [])),
    editStatusIndex: 0,
    editWorkerOptions: [],
    editWorkerIndex: 0,
    editOptionsReady: false,
    sheetVisible: false,
    sheetEntered: false,
    activeSheet: '',
    sheetTitle: '',
    sheetSubtitle: '',
    partEditingIndex: -1,
    partDraft: {
      id: '',
      name: '',
      no: '',
      sn: '',
      qty: '1.00',
      price: '0.00',
      total: '0.00'
    },
    relationDraft: {
      relationType: 'HT',
      relationId: '',
      relationNo: '',
      keyword: ''
    },
    relationTypeIndex: 0,
    relationCustomers: [],
    relationCustomerIndex: 0,
    relationRefs: [],
    relationRefIndex: 0,
    relationItemsDraft: [],
    isRelationSaving: false,
    optionsLoading: false
  },

  onLoad(options) {
    const query = options || {};
    this._id = decodeRouteValue(query.id || query.ID || '');
    this._refNo = decodeRouteValue(query.refNo || query.RefNo || query.refno || '');
    this._sApparatusId = decodeRouteValue(query.sApparatusId || query.SApparatusId || query.SApparatusID || '');
    this.syncNavLayout();
    this.loadPageData({ resetTab: true });
  },

  onShow() {
    this.syncNavLayout();
    if (this._invoiceOpened && this.data.hasLoaded) {
      this._invoiceOpened = false;
      this.loadPageData();
    }
  },

  onPullDownRefresh() {
    if (this.data.isEditing || this.data.isSaving || this.data.sheetVisible) {
      wx.stopPullDownRefresh();
      return;
    }
    this.loadPageData();
  },

  onUnload() {
    this._disposed = true;
    ['_enterTimer', '_tabTimer', '_sheetEnterTimer', '_sheetCloseTimer', '_relationSearchTimer'].forEach((key) => {
      if (this[key]) clearTimeout(this[key]);
      this[key] = null;
    });
  },

  syncNavLayout() {
    this.setData(getNavLayout());
  },

  triggerEnter() {
    if (this._enterTimer) clearTimeout(this._enterTimer);
    this.setData({ isEntered: false });
    this._enterTimer = setTimeout(() => {
      this._enterTimer = null;
      this.setData({ isEntered: true });
    }, ENTER_DELAY_MS);
  },

  handleRequestFailure(result, fallbackMessage) {
    if (auth.isAuthFailure(result)) {
      auth.handleUnauthorized({ message: result.msg || '登录状态已失效，请重新登录', context: result.context, isCurrent: () => !this._disposed });
      return true;
    }
    wx.showToast({ title: (result && result.msg) || fallbackMessage, icon: 'none' });
    return true;
  },

  updateRouteKeys(state) {
    const header = (state && state.header) || {};
    const detail = (state && state.detail) || {};
    this._id = normalizeString(header.id || pickValue(detail, ['Id', 'id']) || this._id);
    this._refNo = normalizeString(header.rawRefNo || pickValue(detail, ['RefNo', 'refNo']) || this._refNo);
    this._sApparatusId = normalizeString(header.sApparatusId || pickValue(detail, ['SApparatusId', 'sApparatusId', 'SApparatusID']) || this._sApparatusId);
  },

  async loadPageData(options) {
    const selection = this._detailSeq = (this._detailSeq || 0) + 1;
    const opts = options || {};
    if (!this._id && !this._refNo && !this._sApparatusId) {
      this.setData({ hasLoaded: true, detail: null, isLoading: false });
      wx.showToast({ title: TEXTS.noChargeKey, icon: 'none' });
      wx.stopPullDownRefresh();
      return;
    }

    if (opts.resetTab) {
      this.setData({ activeTab: TAB_DETAIL, activeTabIndex: 0, tabContentVisible: true });
    }
    this.setData({ isLoading: true, loadError: '' });
    try {
      const result = await requestQuickApplyApi(ENDPOINTS.detail, {
        id: this._id,
        refNo: this._refNo,
        sApparatusId: this._sApparatusId
      });
      if (this._disposed || selection !== this._detailSeq) return;
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.loadFailed);
        this.setData({ hasLoaded: true, loadError: result && result.resultType === 'not_found' ? '' : TEXTS.loadFailed,
          detail: result && (result.resultType === 'not_found' || auth.isAuthFailure(result)) ? null : this.data.detail });
        return;
      }
      const state = buildPageState(result.data || {});
      this.updateRouteKeys(state);
      this.setData(Object.assign({}, state, {
        hasLoaded: true,
        isEditing: false
      }));
      this.triggerEnter();
    } catch (error) {
      if (this._disposed || selection !== this._detailSeq || error.discarded) return;
      wx.showToast({ title: (error && error.message) || TEXTS.loadFailed, icon: 'none' });
      this.setData({ hasLoaded: true, loadError: TEXTS.loadFailed });
    } finally {
      if (!this._disposed && selection === this._detailSeq) this.setData({ isLoading: false });
      wx.stopPullDownRefresh();
    }
  },

  retryDetailSections() {
    if (this.data.isLoading || this.data.isSaving || this.data.isRelationSaving) return;
    if (this.data.isEditing || this.data.sheetVisible) {
      wx.showToast({ title: '请先保存或取消编辑并关闭弹层', icon: 'none' });
      return;
    }
    return this.loadPageData();
  },

  switchTab(key) {
    const normalizedKey = normalizeString(key);
    const tabs = this.data.tabs || [];
    const index = tabs.findIndex((item) => item.key === normalizedKey);
    if (index < 0 || normalizedKey === this.data.activeTab) return;
    if (this._tabTimer) clearTimeout(this._tabTimer);
    this.setData({ tabContentVisible: false, activeTabIndex: index });
    this._tabTimer = setTimeout(() => {
      this._tabTimer = null;
      this.setData({ activeTab: normalizedKey, tabContentVisible: true });
    }, TAB_TRANSITION_MS);
  },

  onTabTap(e) {
    this.switchTab(e.currentTarget.dataset.key);
  },

  onChargeHistoryTap(e) {
    if (this.data.isLoading || this.data.isSaving || this.data.isEditing) {
      wx.showToast({ title: '请先保存或取消当前编辑', icon: 'none' });
      return;
    }
    const dataset = e.currentTarget.dataset || {};
    this._id = decodeRouteValue(dataset.id || '');
    this._refNo = decodeRouteValue(dataset.refno || '');
    this._sApparatusId = decodeRouteValue(dataset.sapparatusid || '');
    this.setData({ detail: null, hasLoaded: false, isEditing: false, activeTab: TAB_DETAIL, activeTabIndex: 0, tabContentVisible: true });
    this.loadPageData({ resetTab: true });
  },

  async openAttachment(e) {
    const location = normalizeString(e.currentTarget.dataset.location);
    if (!location) {
      wx.showToast({ title: TEXTS.attachmentNoUrl, icon: 'none' });
      return;
    }
    if (this._openingAttachment) return;
    this._openingAttachment = true;
    const token = cache.captureContext();
    const detailVersion = this._detailSeq;
    try {
      await openChargeAttachment({ url: env.joinApiUrl(location), name: e.currentTarget.dataset.name,
        isCurrent: () => !this._disposed && detailVersion === this._detailSeq && cache.isCurrent(token) });
    } finally { this._openingAttachment = false; }
  },

  beginEdit() {
    if (this.data.isLoading || this.data.isSaving) return;
    if (!this.data.partsLoaded) {
      wx.showToast({ title: '部品明细未加载完整，请重试', icon: 'none' });
      return;
    }
    if (!this.data.canEdit) {
      wx.showToast({ title: '只有提交者本人、经理、文员及财务有权限', icon: 'none' });
      return;
    }
    this._editSnapshot = {
      editForm: Object.assign({}, this.data.editForm),
      partItems: cloneItems(this.data.partItems),
      editStatusIndex: this.data.editStatusIndex
    };
    this.setData({ isEditing: true, editWorkerOptions: [], editWorkerIndex: 0, editOptionsReady: false });
    this.loadEditOptions({ silent: true });
  },

  cancelEdit() {
    const snapshot = this._editSnapshot || {};
    this.setData({
      isEditing: false,
      editForm: snapshot.editForm || this.data.editForm,
      partItems: snapshot.partItems || this.data.partItems,
      editStatusIndex: typeof snapshot.editStatusIndex === 'number' ? snapshot.editStatusIndex : this.data.editStatusIndex
    });
    this._editSnapshot = null;
  },

  async saveDetail() {
    if (this.data.isSaving || this.data.isLoading || !this.data.isEditing || !this.data.canEdit) return;
    if (this.data.optionsLoading || !this.data.editOptionsReady) {
      wx.showToast({ title: '请等待人员选项加载完成；加载失败时请取消后重新编辑', icon: 'none' });
      return;
    }
    if (['manHourFee', 'travelFee', 'otherFee'].some(key => !validAmount(this.data.editForm[key]))) {
      wx.showToast({ title: '费用必须是有效数字', icon: 'none' });
      return;
    }
    this.setData({ isSaving: true });
    wx.showLoading({ title: TEXTS.saving, mask: true });
    try {
      const result = await requestQuickApplyApi(ENDPOINTS.save, this.buildSavePayload());
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.saveFailed);
        return;
      }
      wx.showToast({ title: result.msg || TEXTS.saveSuccess, icon: 'success' });
      this._editSnapshot = null;
      cache.invalidateTags(['charges-list']);
      this.setData({ isEditing: false });
      this.loadPageData();
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.saveFailed, icon: 'none' });
    } finally {
      wx.hideLoading();
      this.setData({ isSaving: false });
    }
  },

  buildSavePayload() {
    const form = this.data.editForm || {};
    return {
      id: this._id,
      refNo: this._refNo,
      sApparatusId: this._sApparatusId,
      partSource: normalizeString(this.data.partSource),
      partsLoaded: this.data.partsLoaded && this.data.hasLoaded && !this.data.isLoading && !!this.data.detail,
      partsFee: toMoneyNumber(form.partsFee),
      manHourFee: toMoneyNumber(form.manHourFee),
      travelFee: toMoneyNumber(form.travelFee),
      otherFee: toMoneyNumber(form.otherFee),
      feeSum: toMoneyNumber(form.feeSum),
      feeStatus: normalizeString(form.feeStatus),
      xiangmu: normalizeString(form.xiangmu),
      xiangmuCode: normalizeString(form.xiangmuCode),
      personInCharge: normalizeString(form.personInCharge),
      swo: normalizeString(form.swo),
      note: normalizeString(form.note),
      parts: (this.data.partItems || []).map((item) => ({
        id: normalizeString(item.id),
        partsName: cleanValue(item.name),
        partsNo: cleanValue(item.no),
        partsSN: cleanValue(item.sn),
        amount: toMoneyNumber(item.qty),
        price: toMoneyNumber(item.price)
      }))
    };
  },

  onEditInput(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) return;
    const data = {};
    data[field] = e.detail.value;
    this.setData(data);
  },

  onAmountInput(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) return;
    const data = {};
    data[field] = e.detail.value;
    this.setData(data, () => {
      this.recalculateEditAmounts();
    });
  },

  onStatusPickerChange(e) {
    const index = Number(e.detail.value) || 0;
    const option = STATUS_OPTIONS[index] || STATUS_OPTIONS[0];
    this.setData({
      editStatusIndex: index,
      'editForm.feeStatus': option.value
    });
  },

  recalculateEditAmounts() {
    const form = this.data.editForm || {};
    const partItems = this.data.partItems || [];
    const partTotal = sumPartTotals(partItems);
    const feeSum = partTotal + toMoneyNumber(form.manHourFee) + toMoneyNumber(form.travelFee) + toMoneyNumber(form.otherFee);
    this.setData({
      'editForm.partsFee': formatMoney(partTotal),
      'editForm.feeSum': formatMoney(feeSum),
      'editForm.feeSumChinese': moneyToChinese(feeSum)
    });
  },

  openInvoice() {
    if (this.data.isLoading || this.data.isSaving) return;
    if (!this.data.partsLoaded) {
      wx.showToast({ title: '部品明细未加载完整，请重试', icon: 'none' });
      return;
    }
    if (!this.data.canInvoice) {
      wx.showToast({ title: this.data.canEdit ? '收费单金额为0，不能开票，请修改金额后再申请发票' : '只有提交者本人、经理、文员及财务有权限', icon: 'none' });
      return;
    }
    this._invoiceOpened = true;
    wx.navigateTo({ url: INVOICE_PAGE + '?id=' + encodeURIComponent(this._id) });
  },


  async loadEditOptions(options) {
    const contextToken = cache.captureContext();
    const opts = options || {};
    const selection = this._optionsSeq = (this._optionsSeq || 0) + 1;
    const params = {
      keyword: normalizeString(opts.keyword),
      customerId: normalizeString(opts.customerId),
      relationType: normalizeString(opts.relationType || this.data.relationDraft.relationType) || 'HT'
    };
    this.setData({ optionsLoading: true });
    try {
      const loaded = await pageCache.load(ENDPOINTS.options, { ...params, entity: this._id || this._refNo },
        () => requestQuickApplyApi(ENDPOINTS.options, params), { force: !!opts.force });
      if (this._disposed || selection !== this._optionsSeq || !pageCache.isCurrent(loaded.token)) return;
      const result = loaded.value;
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.optionsFailed);
        return;
      }
      const data = result.data || {};
      const workers = ['请选择'].concat(normalizeStringList(data.workerOptions || data.WorkerOptions));
      const workerIndex = Math.max(0, workers.indexOf(this.data.editForm.personInCharge));
      const nextData = {
        editWorkerOptions: workers,
        editWorkerIndex: workerIndex,
        editOptionsReady: true,
        'editForm.personInCharge': workerIndex ? workers[workerIndex] : ''
      };
      if (this.data.isEditing && nextData.editWorkerIndex === 0)
        nextData['editForm.personInCharge'] = '';
      if (opts.updateCustomers !== false) {
        nextData.relationCustomers = [{ id: '', label: '请选择' }].concat(normalizeRelationCustomers(data.relationCustomers || data.RelationCustomers));
        nextData.relationCustomerIndex = 0;
      }
      if (opts.updateRefs !== false) {
        nextData.relationRefs = [{ id: '', label: '请选择', relationNo: '' }].concat(normalizeRelationRefs(data.relationRefs || data.RelationRefs));
        nextData.relationRefIndex = 0;
        nextData['relationDraft.relationId'] = '';
        nextData['relationDraft.relationNo'] = '';
      }
      this.setData(nextData);
    } catch (error) {
      if (this._disposed || error.discarded || selection !== this._optionsSeq) return;
      this.handleRequestFailure(error.result || { msg: error.message }, TEXTS.optionsFailed);
    } finally {
      if (!this._disposed && selection === this._optionsSeq && cache.isCurrent(contextToken))
        this.setData({ optionsLoading: false });
    }
  },

  onWorkerPickerChange(e) {
    const index = Number(e.detail.value) || 0;
    this.setData({ editWorkerIndex: index, 'editForm.personInCharge': index ? this.data.editWorkerOptions[index] : '' });
  },

  openPartSheet(e) {
    if (!this.data.isEditing) return;
    const index = Number(e.currentTarget.dataset.index);
    const item = Number.isFinite(index) && index >= 0 ? this.data.partItems[index] : null;
    if (this.data.partSource === 'WX' && !item) return;
    this.setData({
      partEditingIndex: item ? index : -1,
      partDraft: item ? Object.assign({}, item) : {
        id: '',
        name: '',
        no: '',
        sn: '',
        qty: '1.00',
        price: '0.00',
        total: '0.00'
      },
      sheetTitle: item ? TEXTS.editPart : TEXTS.addPart,
      sheetSubtitle: TEXTS.partSheetSubtitle
    });
    this.openSheet(SHEET_PART);
  },

  onPartDraftInput(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field || (this.data.partSource === 'WX' && field !== 'partDraft.price')) return;
    const data = {};
    data[field] = e.detail.value;
    this.setData(data, () => {
      if (field === 'partDraft.qty' || field === 'partDraft.price') {
        const draft = this.data.partDraft || {};
        this.setData({ 'partDraft.total': formatMoney(calcPartTotal(draft.qty, draft.price, this.data.partSource)) });
      }
    });
  },

  savePartDraft() {
    const draft = this.data.partDraft || {};
    if (!validAmount(draft.qty) || !validAmount(draft.price)) {
      wx.showToast({ title: '数量和单价必须是有效数字', icon: 'none' });
      return;
    }
    const previous = this.data.partEditingIndex >= 0 ? this.data.partItems[this.data.partEditingIndex] : null;
    if (this.data.partSource !== 'WX' && !cleanValue(draft.name) && (!previous || cleanValue(previous.name))) {
      wx.showToast({ title: TEXTS.partRequired, icon: 'none' });
      return;
    }
    if (!Number.isInteger(toMoneyNumber(draft.qty))) {
      wx.showToast({ title: '部品数量必须为整数', icon: 'none' });
      return;
    }
    const item = Object.assign({}, draft, {
      id: normalizeString(draft.id) || 'part-local-' + Date.now(),
      name: normalizeString(draft.name),
      no: displayValue(draft.no),
      sn: displayValue(draft.sn),
      qty: formatMoney(draft.qty),
      price: formatMoney(draft.price),
      total: formatMoney(calcPartTotal(draft.qty, draft.price, this.data.partSource))
    });
    const list = cloneItems(this.data.partItems);
    if (this.data.partEditingIndex >= 0) {
      list[this.data.partEditingIndex] = item;
    } else {
      list.push(item);
    }
    this.setData({ partItems: list }, () => {
      this.recalculateEditAmounts();
      this.closeActiveSheet();
    });
  },

  deletePartDraft() {
    if (this.data.partSource === 'WX' || this.data.partEditingIndex < 0) return;
    wx.showModal({
      title: '删除部品', content: '确实要移出该明细吗？保存收费单后生效。',
      success: (result) => {
        if (!result.confirm) return;
        const list = cloneItems(this.data.partItems);
        list.splice(this.data.partEditingIndex, 1);
        this.setData({ partItems: list }, () => {
          this.recalculateEditAmounts();
          this.closeActiveSheet();
        });
      }
    });
  },

  openRelationSheet() {
    if (this.data.isLoading || this.data.isSaving || this.data.isEditing) return;
    if (this.data.sectionErrorMessages.relations) {
      wx.showToast({ title: '关联号码未加载完整，请重试', icon: 'none' });
      return;
    }
    if (!this.data.canRelate) {
      wx.showToast({ title: '只有提交者本人、经理、文员及财务有权限', icon: 'none' });
      return;
    }
    const customerId = normalizeString(this._sApparatusId).substring(0, 8);
    const customerName = cleanValue(this.data.header.customerName);
    this.setData({
      relationDraft: { relationType: 'HT', relationId: '', relationNo: '', keyword: customerName },
      relationTypeIndex: 0,
      relationItemsDraft: cloneItems(this.data.relations),
      relationCustomers: customerId ? [{ id: customerId, label: customerName }] : [{ id: '', label: '请选择' }],
      relationCustomerIndex: 0,
      relationRefs: [],
      relationRefIndex: 0,
      sheetTitle: TEXTS.relationSheetTitle,
      sheetSubtitle: '可连续选择多个号码，解除或新增后统一保存'
    });
    this.openSheet(SHEET_RELATION);
    this.loadEditOptions({ customerId, relationType: 'HT', updateCustomers: false, force: true });
  },

  onRelationInput(e) {
    if (e.currentTarget.dataset.field !== 'relationDraft.keyword') return;
    this.setData({ 'relationDraft.keyword': e.detail.value });
    // 输入新客户关键字时，立刻使旧客户/号码及旧异步结果失效。
    this._optionsSeq = (this._optionsSeq || 0) + 1;
    this.setData({
      relationCustomers: [], relationCustomerIndex: 0, relationRefs: [], relationRefIndex: 0,
      'relationDraft.relationId': '', 'relationDraft.relationNo': '', optionsLoading: false
    });
    if (this._relationSearchTimer) clearTimeout(this._relationSearchTimer);
    this._relationSearchTimer = setTimeout(() => { this._relationSearchTimer = null; this.searchRelationOptions(); }, 360);
  },

  searchRelationOptions() {
    const keyword = normalizeString(this.data.relationDraft.keyword);
    if (!keyword) return;
    this.loadEditOptions({ keyword, relationType: this.data.relationDraft.relationType, force: true });
  },

  onRelationTypePickerChange(e) {
    const index = Number(e.detail.value) || 0;
    const option = RELATION_TYPE_OPTIONS[index] || RELATION_TYPE_OPTIONS[0];
    this.setData({
      relationTypeIndex: index, 'relationDraft.relationType': option.value,
      'relationDraft.relationId': '', 'relationDraft.relationNo': '', relationRefs: [], relationRefIndex: 0
    });
    const customer = this.data.relationCustomers[this.data.relationCustomerIndex];
    this.loadEditOptions({ customerId: customer ? customer.id : '', relationType: option.value, updateCustomers: false, force: true });
  },

  onRelationCustomerPickerChange(e) {
    const index = Number(e.detail.value) || 0;
    const customer = this.data.relationCustomers[index];
    this.setData({
      relationCustomerIndex: index, relationRefs: [], relationRefIndex: 0,
      'relationDraft.relationId': '', 'relationDraft.relationNo': ''
    });
    this.loadEditOptions({ customerId: customer ? customer.id : '', relationType: this.data.relationDraft.relationType, updateCustomers: false, force: true });
  },

  onRelationRefPickerChange(e) {
    const item = this.data.relationRefs[Number(e.detail.value) || 0];
    if (!item || !item.id) return;
    if (item.relationType === 'SF' && item.id === this._id) {
      wx.showToast({ title: '不能关联收费单自身', icon: 'none' });
      return;
    }
    const list = cloneItems(this.data.relationItemsDraft);
    if (list.some(row => row.type === item.relationType && row.relationId === item.id)) {
      wx.showToast({ title: '该号码已在关联列表中', icon: 'none' });
      return;
    }
    list.push({ id: item.relationType + '-' + item.id, type: item.relationType,
      typeText: item.relationType === 'SF' ? '收费单' : '合同', relationId: item.id, relationNo: item.relationNo });
    this.setData({ relationItemsDraft: list, relationRefIndex: 0 });
  },

  removeRelationDraft(e) {
    const index = Number(e.currentTarget.dataset.index);
    if (!Number.isInteger(index) || this.data.isRelationSaving) return;
    wx.showModal({
      title: '解除关联', content: '确实要解除该号码的关联吗？还需按下方保存键完成操作。',
      success: (result) => {
        if (!result.confirm) return;
        const list = cloneItems(this.data.relationItemsDraft);
        list.splice(index, 1);
        this.setData({ relationItemsDraft: list });
      }
    });
  },

  async saveRelation() {
    if (this.data.isRelationSaving || this.data.optionsLoading || !this.data.canRelate) return;
    const key = list => JSON.stringify((list || []).map(item => [item.type, item.relationId, cleanValue(item.relationNo)].join(':')).sort());
    if (key(this.data.relationItemsDraft) === key(this.data.relations)) {
      wx.showToast({ title: '关联号码没有改变', icon: 'none' });
      return;
    }
    const confirmed = await new Promise(resolve => wx.showModal({
      title: '保存关联', content: '确实要保存关联操作吗？', success: result => resolve(result.confirm), fail: () => resolve(false)
    }));
    if (!confirmed || this.data.isRelationSaving) return;
    this.setData({ isRelationSaving: true });
    try {
      const result = await requestQuickApplyApi(ENDPOINTS.relation, {
        sourceId: this._id, sourceNo: this._refNo,
        relations: this.data.relationItemsDraft.map(item => ({
          relationType: item.type, relationID: item.relationId, relationNo: cleanValue(item.relationNo)
        }))
      });
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.relationFailed);
        return;
      }
      wx.showToast({ title: result.msg || TEXTS.relationSaved, icon: 'success' });
      cache.invalidateTags(['charges-list']);
      this.setData({ isRelationSaving: false });
      this.closeActiveSheet();
      this.loadPageData();
    } catch (error) {
      this.handleRequestFailure(error.result || { msg: error.message }, TEXTS.relationFailed);
    } finally {
      this.setData({ isRelationSaving: false });
    }
  },

  openSheet(type) {
    if (this._sheetCloseTimer) clearTimeout(this._sheetCloseTimer);
    if (this._sheetEnterTimer) clearTimeout(this._sheetEnterTimer);
    this.setData({
      activeSheet: type,
      sheetVisible: true,
      sheetEntered: false,
      pageLockStyle: 'overflow:hidden;',
      pageContentLockStyle: ''
    });
    this._sheetEnterTimer = setTimeout(() => {
      this._sheetEnterTimer = null;
      this.setData({ sheetEntered: true });
    }, SHEET_OPEN_DELAY_MS);
  },

  closeActiveSheet() {
    if (this.data.isRelationSaving) return;
    this._optionsSeq = (this._optionsSeq || 0) + 1;
    if (this._relationSearchTimer) clearTimeout(this._relationSearchTimer);
    if (this._sheetEnterTimer) clearTimeout(this._sheetEnterTimer);
    this.setData({ sheetEntered: false });
    this._sheetCloseTimer = setTimeout(() => {
      this._sheetCloseTimer = null;
      this.setData({
        sheetVisible: false,
        activeSheet: '',
        pageLockStyle: '',
        pageContentLockStyle: ''
      });
    }, SHEET_CLOSE_MS);
  },

  goBack() {
    if (this.data.sheetVisible) {
      this.closeActiveSheet();
      return;
    }
    const pages = getCurrentPages();
    if (Array.isArray(pages) && pages.length > 1) {
      wx.navigateBack({ delta: 1 });
      return;
    }
    wx.redirectTo({
      url: BROWSE_PAGE,
      fail: () => {
        wx.reLaunch({ url: HOME_PAGE });
      }
    });
  },

  noop() {},

  // 系统返回/侧滑：顶层遮罩优先关闭
  getOpenOverlayClosers: function () {
    var list = [];
    var self = this;
    if (self.data.sheetVisible && typeof self.closeActiveSheet === 'function') {
      list.push(function () { self.closeActiveSheet(); });
    }
    return list;
  },

}, {"title":"ChargesDetail","customNavigation":true}));
