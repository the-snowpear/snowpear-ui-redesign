const auth = require('../../../utils/auth');
const contractActions = require('./contract-actions');
const { requestQuickApplyApi, getNavLayout, normalizeString, formatFieldValue, decodeRouteValue } = require('../../Apply/quickapply/common');

const HOME_PAGE = '/pages/Home/Home';
const BROWSE_PAGE = '/pages/FinanceManagement/ContractBrowse/ContractBrowse';
const DETAIL_ENDPOINT = '/api/FinanceManagement/GetContractDetail';
// MIG-003/004：按用户要求停用新增主合同保存，旧页保存本来仅为提示。
// const SAVE_DETAIL_ENDPOINT = '/api/FinanceManagement/SaveContractDetail';
const RECEIPT_ENDPOINT = '/api/FinanceManagement/GetChargesReceiptApplyDetail';
const RECEIPT_PAGE = '/pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply';
const ENTER_DELAY_MS = 80;
const TAB_TRANSITION_MS = 160;
const DETAIL_MODE_ANIMATION_MS = 360;
const DETAIL_HEIGHT_MEASURE_DELAY_MS = 40;
const DETAIL_STAGE_SYNC_TRANSITION_MS = 120;
const DETAIL_HEIGHT_RELEASE_DELAY_MS = 80;
const TAB_DETAIL = 'detail';
const TAB_CONTRACT_HISTORY = 'contractHistory';
const TAB_RECEIPT_HISTORY = 'receiptHistory';
const CONTRACT_DETAIL_MODES = {
  view: 'view',
  edit: 'edit'
};
const DETAIL_ACTIONS = [
  { key: 'edit', label: '编辑', tone: 'edit' },
  { key: 'verify', label: '复核', tone: 'verify' },
  { key: 'receipt', label: '开票', tone: 'receipt' },
  { key: 'payment', label: '付款', tone: 'payment' },
  { key: 'relation', label: '关联', tone: 'relation' }
];

const TEXTS = {
  pageTitle: '合同详情',
  loadingText: '加载中...',
  emptyTitle: '未查到合同详情',
  emptySubtitle: '请返回列表后重新选择合同',
  loadFailed: '加载合同详情失败',
  bindRequired: '请先绑定员工账号',
  noContractId: '缺少合同编号',
  detailTab: '详情',
  contractHistoryTab: '合同履历',
  receiptHistoryTab: '发票履历',
  contractInfoTitle: '合同详情',
  paymentTitle: '付款时间',
  auditTitle: '合同审核',
  maintainTitle: '点检计划',
  emptyMaintain: '暂无点检计划',
  receiptTitle: '发票与到款',
  attachTitle: '附件',
  emptyPayment: '暂无付款计划',
  emptyAudit: '暂无合同审核',
  emptyReceipt: '暂无发票到款',
  emptyAttach: '暂无附件',
  emptyContractHistory: '暂无合同履历',
  emptyReceiptHistory: '暂无发票履历',
  attachmentCopied: '附件链接已复制',
  attachmentNoUrl: '附件暂无链接',
  copyAttachment: '查看附件',
  amountTotal: '合计',
  amountPaid: '已付',
  amountUnpaid: '未付',
  yuan: '元',
  migratingAction: '该功能暂未迁移',
  saveContractSuccess: '合同详情已保存',
  saveContractFailed: '保存合同详情失败',
  emptyValue: '--'
};

const CONTRACT_STATUS_OPTIONS = ['请选择', '签定中', '正常', '过期', '未执行', '作废'];
const MODEL_STATUS_OPTIONS = ['请选择', '良好', '小故障', '故障（无部品）', '故障（部品）', '故障（大件）'];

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

function formatMoney(value) {
  const normalized = normalizeString(value);
  if (!normalized) {
    return TEXTS.emptyValue;
  }
  const amount = Number(normalized.replace(/,/g, ''));
  if (!Number.isFinite(amount)) {
    return normalized;
  }
  return amount.toFixed(2);
}

function formatMoneyText(value) {
  const text = formatMoney(value);
  return text === TEXTS.emptyValue ? text : text + TEXTS.yuan;
}

function displayValue(value) {
  return formatFieldValue(value, TEXTS.emptyValue);
}

function pairRows(prefix, fields) {
  const rows = [];
  let pair = [];

  function pushPair() {
    if (!pair.length) {
      return;
    }
    if (pair.length === 1) {
      pair[0].isFull = true;
    }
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

function getHeader(data) {
  const source = data || {};
  return source.header || source.Header || {};
}

function getList(data, key) {
  const source = data || {};
  const lower = source[key];
  const upper = source[key.charAt(0).toUpperCase() + key.slice(1)];
  return Array.isArray(lower) ? lower : (Array.isArray(upper) ? upper : []);
}

function buildHeroMetaText(header) {
  const items = [
    pickValue(header, ['Class', 'class']),
    pickValue(header, ['Type', 'type']),
    pickValue(header, ['Status', 'status'])
  ].map(normalizeString).filter(Boolean);
  return items.join(' · ');
}

function createContractEditForm(header) {
  const data = header || {};
  return {
    contractID1: normalizeString(pickValue(data, ['ContractID1', 'contractID1', 'ContractId', 'contractId'])),
    status: normalizeString(pickValue(data, ['Status', 'status'])),
    contractAmount1: normalizeString(pickValue(data, ['ContractAmount1', 'contractAmount1'])),
    maintenance1: normalizeString(pickValue(data, ['Maintenance1', 'maintenance1'])),
    specialItem1: normalizeString(pickValue(data, ['SpecialItem1', 'specialItem1'])),
    modelStatus: normalizeString(pickValue(data, ['ModelStatus', 'modelStatus'])),
    signWorker: normalizeString(pickValue(data, ['SignWorker', 'signWorker', 'SignedBy', 'signedBy'])),
    signDate1: normalizeString(pickValue(data, ['SignDate1', 'signDate1'])),
    beginDate1: normalizeString(pickValue(data, ['BeginDate1', 'beginDate1'])),
    endDate1: normalizeString(pickValue(data, ['EndDate1', 'endDate1'])),
    uptime: normalizeString(pickValue(data, ['Uptime', 'uptime'])),
    pms: normalizeString(pickValue(data, ['PMS', 'pms'])),
    partsDiscount: normalizeString(pickValue(data, ['PartsDiscount', 'partsDiscount'])),
    memo1: normalizeString(pickValue(data, ['Memo1', 'memo1']))
  };
}

function makeDetailField(field, form, isEditMode) {
  const next = Object.assign({}, field);
  const formValue = next.formKey ? normalizeString(form && form[next.formKey]) : '';
  const rawValue = next.editable && isEditMode ? formValue : normalizeString(next.value);
  next.value = next.format === 'money' ? formatMoneyText(rawValue) : displayValue(rawValue);
  next.editValue = next.format === 'money' ? formValue.replace(/,/g, '') : formValue;
  next.isEditable = Boolean(next.editable);
  next.isMultiline = next.control === 'textarea' || next.isFull;
  if (next.control === 'picker') {
    const options = next.options || [];
    next.optionIndex = Math.max(0, (next.values || options).findIndex((item) => item === formValue));
    if (next.optionIndex < 0) next.optionIndex = 0;
  }
  next.isVisible = isEditMode || !next.hideWhenEmpty || normalizeString(rawValue) !== '';
  return next;
}

function buildContractDetailRows(header, form, isEditMode, workerOptions) {
  const data = header || {};
  const editForm = form || createContractEditForm(data);
  const signLabel = '签订方' + (normalizeString(pickValue(data, ['CustomerAttr', 'customerAttr'])) ? ' · ' + normalizeString(pickValue(data, ['CustomerAttr', 'customerAttr'])) : '');
  const workers = Array.isArray(workerOptions) ? workerOptions : [];
  const fields = [
    { key: 'customer', label: signLabel, value: pickValue(data, ['CustomerName', 'customerName']), isFull: true },
    { key: 'endCustomer', label: '最终用户', value: pickValue(data, ['EndCustomerName', 'endCustomerName']), isFull: true },
    { key: 'model', label: '用户设备型号', value: pickValue(data, ['ApparatusModel', 'apparatusModel']), isFull: true },
    { key: 'contractId', label: '合同号码', value: pickValue(data, ['ContractID1', 'contractID1', 'ContractId', 'contractId']), editable: true, formKey: 'contractID1', control: 'input' },
    { key: 'company', label: '签订公司', value: pickValue(data, ['Company', 'company']) },
    { key: 'class', label: '合同分类', value: pickValue(data, ['Class', 'class']) },
    { key: 'type', label: '分类项目', value: pickValue(data, ['Type', 'type']) },
    { key: 'status', label: '合同状态', value: pickValue(data, ['Status', 'status']), editable: true, formKey: 'status', control: 'picker', options: CONTRACT_STATUS_OPTIONS },
    { key: 'amount', label: '合同金额', value: pickValue(data, ['ContractAmount1', 'contractAmount1']), editable: true, formKey: 'contractAmount1', control: 'input', inputType: 'digit', format: 'money' },
    { key: 'maintenance', label: '合同内容', value: pickValue(data, ['Maintenance1', 'maintenance1']), editable: true, formKey: 'maintenance1', control: 'textarea', isFull: true, hideWhenEmpty: true },
    { key: 'specialItem', label: '特殊条款', value: pickValue(data, ['SpecialItem1', 'specialItem1']), editable: true, formKey: 'specialItem1', control: 'textarea', isFull: true, hideWhenEmpty: true },
    { key: 'modelStatus', label: '设备现状', value: pickValue(data, ['ModelStatus', 'modelStatus']), editable: true, formKey: 'modelStatus', control: 'picker', options: MODEL_STATUS_OPTIONS },
    { key: 'relationNo', label: '关联号码', value: pickValue(data, ['RelationNo', 'relationNo']) },
    { key: 'signWorker', label: '签订人', value: pickValue(data, ['SignWorker', 'signWorker', 'SignedBy', 'signedBy']), editable: true, formKey: 'signWorker', control: 'picker', options: ['请选择'].concat(workers.map(item => item.label)), values: [''].concat(workers.map(item => item.name)) },
    { key: 'signDate', label: '签订时间', value: pickValue(data, ['SignDate1', 'signDate1']), editable: true, formKey: 'signDate1', control: 'date' },
    { key: 'beginDate', label: '开始日期', value: pickValue(data, ['BeginDate1', 'beginDate1']), editable: true, formKey: 'beginDate1', control: 'date', hideWhenEmpty: true },
    { key: 'endDate', label: '结束日期', value: pickValue(data, ['EndDate1', 'endDate1']), editable: true, formKey: 'endDate1', control: 'date', hideWhenEmpty: true },
    { key: 'uptime', label: '开机率', value: pickValue(data, ['Uptime', 'uptime']), editable: true, formKey: 'uptime', control: 'input', hideWhenEmpty: true },
    { key: 'pms', label: '点检次数（年）', value: pickValue(data, ['PMS', 'pms']), editable: true, formKey: 'pms', control: 'input', hideWhenEmpty: true },
    { key: 'partsDiscount', label: '部品折扣', value: pickValue(data, ['PartsDiscount', 'partsDiscount']), editable: true, formKey: 'partsDiscount', control: 'input', hideWhenEmpty: true },
    { key: 'memo', label: '备注', value: pickValue(data, ['Memo1', 'memo1']), editable: true, formKey: 'memo1', control: 'textarea', isFull: true, hideWhenEmpty: true }
  ].map((field) => makeDetailField(field, editForm, isEditMode)).filter((field) => field.isVisible);

  return pairRows('contract-detail', fields);
}

function normalizePaymentPlans(list) {
  return (Array.isArray(list) ? list : []).map((item, index) => ({
    id: normalizeString(pickValue(item, ['Id', 'id'])) || 'payment-' + index,
    title: displayValue(pickValue(item, ['PayDate1', 'payDate1'])),
    amount: formatMoneyText(pickValue(item, ['PayAmount1', 'payAmount1'])),
    rows: pairRows('payment-' + index, [
      { key: 'date', label: '付款日期', value: pickValue(item, ['PayDate1', 'payDate1']) },
      { key: 'amount', label: '付款金额', value: formatMoneyText(pickValue(item, ['PayAmount1', 'payAmount1'])) }
    ])
  }));
}

function normalizeAuditItems(list) {
  return (Array.isArray(list) ? list : []).map((item, index) => ({
    id: normalizeString(pickValue(item, ['Id', 'id'])) || 'audit-' + index,
    sequence: normalizeString(pickValue(item, ['Sequence', 'sequence'])),
    auditor: normalizeString(pickValue(item, ['Auditor', 'auditor'])),
    audited: !!normalizeString(pickValue(item, ['AuditTime', 'auditTime'])),
    canAudit: !!contractActions.value(item, 'canAudit'),
    title: displayValue(pickValue(item, ['Sequence', 'sequence'])),
    status: normalizeString(pickValue(item, ['Result', 'result'])) || '审核中',
    rows: pairRows('audit-' + index, [
      { key: 'auditor', label: '审核人', value: pickValue(item, ['Auditor', 'auditor']) },
      { key: 'time', label: '审核时间', value: pickValue(item, ['AuditTime', 'auditTime']) },
      { key: 'advice', label: '审核意见', value: pickValue(item, ['Advice', 'advice']), isFull: true }
    ])
  }));
}

function normalizeReceiptItems(list) {
  return (Array.isArray(list) ? list : []).map((item, index) => ({
    id: normalizeString(pickValue(item, ['Id', 'id'])) || 'receipt-' + index,
    title: displayValue(pickValue(item, ['FpNo1', 'fpNo1'])),
    status: formatMoneyText(pickValue(item, ['Summary1', 'summary1'])),
    rows: pairRows('receipt-' + index, [
      { key: 'fpDate', label: '申请日期', value: pickValue(item, ['FpDate1', 'fpDate1']) },
      { key: 'kaipiaoDate', label: '开票日期', value: pickValue(item, ['FpKaipiaoDate1', 'fpKaipiaoDate1']) },
      { key: 'worker', label: '申请人', value: pickValue(item, ['FpWorker', 'fpWorker']) },
      { key: 'danwei', label: '开票单位', value: pickValue(item, ['FpDanwei', 'fpDanwei']) },
      { key: 'summary', label: '金额', value: formatMoneyText(pickValue(item, ['Summary1', 'summary1'])) },
      { key: 'income', label: '到款', value: formatMoneyText(pickValue(item, ['IncomeAmount1', 'incomeAmount1'])) },
      { key: 'weikuan', label: '未付', value: formatMoneyText(pickValue(item, ['Weikuan1', 'weikuan1'])) },
      { key: 'xiangmu', label: '项目', value: pickValue(item, ['FpXiangmu', 'fpXiangmu']) },
      { key: 'content', label: '内容', value: pickValue(item, ['FpNeirong', 'fpNeirong']), isFull: true }
    ])
  }));
}

function normalizeMaintainItems(list) {
  return (list || []).map((item, index) => {
    const rows = [
      { key: 'planDate', label: '计划日期', value: pickValue(item, ['ReceiveDate1', 'receiveDate1']) },
      { key: 'requester', label: '计划人员', value: pickValue(item, ['RequesterBy1', 'requesterBy1']) }
    ];
    if (normalizeString(pickValue(item, ['RequestDate', 'requestDate']))) rows.push(
      { key: 'dispatchDate', label: '派工日期', value: pickValue(item, ['RequestDate', 'requestDate']) },
      { key: 'closedDate', label: '技术关闭', value: pickValue(item, ['TechnicalCloseTime', 'technicalCloseTime']) }
    );
    return { id: 'maintain-' + index, title: displayValue(pickValue(item, ['RefNo1', 'refNo1'])), rows: pairRows('maintain-' + index, rows) };
  });
}

function normalizeAttachFiles(list) {
  return (Array.isArray(list) ? list : []).map((item, index) => ({
    id: normalizeString(pickValue(item, ['Id', 'id'])) || 'attach-' + index,
    title: displayValue(pickValue(item, ['FileName1', 'fileName1'])),
    location: normalizeString(pickValue(item, ['Location', 'location'])),
    rows: pairRows('attach-' + index, [
      { key: 'fileName', label: '文件名', value: pickValue(item, ['FileName1', 'fileName1']) },
      { key: 'location', label: '文件位置', value: pickValue(item, ['Location', 'location']), isFull: true }
    ])
  }));
}

function resolveContractHistoryTone(status) {
  const text = normalizeString(status);
  if (text.indexOf('正常') >= 0) {
    return 'normal';
  }
  if (text.indexOf('签定中') >= 0 || text.indexOf('签订中') >= 0) {
    return 'warning';
  }
  return 'plain';
}

function normalizeContractHistory(list) {
  return (Array.isArray(list) ? list : []).map((item, index) => ({
    id: normalizeString(pickValue(item, ['Id', 'id'])) || 'contract-history-' + index,
    title: displayValue(pickValue(item, ['ContractID', 'contractID', 'ContractId', 'contractId'])),
    status: displayValue(pickValue(item, ['Status', 'status'])),
    tone: resolveContractHistoryTone(pickValue(item, ['Status', 'status'])),
    rows: buildContractHistoryRows(item, index)
  }));
}

function buildContractHistoryRows(item, index) {
  const rows = [
    {
      key: 'class',
      label: '分类',
      value: joinText([
        pickValue(item, ['Class', 'class']),
        pickValue(item, ['Type', 'type'])
      ], '，')
    },
    {
      key: 'contract',
      label: '合同',
      value: joinText([
        formatMoneyText(pickValue(item, ['ContractAmount1', 'contractAmount1'])),
        pickValue(item, ['Status', 'status'])
      ], '，')
    },
    {
      key: 'sign',
      label: '签订',
      value: joinText([
        pickValue(item, ['PersonInChargeSales', 'personInChargeSales']),
        pickValue(item, ['SignDate1', 'signDate1'])
      ], '，')
    }
  ];
  const periodRow = buildOriginalPeriodRow(item);
  const maintenance = pickValue(item, ['Maintenance', 'maintenance', 'Maintenance1', 'maintenance1']);
  const memo = pickValue(item, ['Memo1', 'memo1']);

  if (periodRow) {
    rows.push(periodRow);
  }
  if (normalizeString(maintenance)) {
    rows.push({ key: 'maintenance', label: '内容', value: maintenance });
  }
  if (normalizeString(memo)) {
    rows.push({ key: 'memo', label: '备注', value: memo });
  }

  return buildHistoryRows('contract-history-' + index, rows);
}

function buildHistoryRows(prefix, fields) {
  return (fields || []).map((field, index) => {
    if (Array.isArray(field.fields)) {
      return {
        id: prefix + '-' + index,
        fields: field.fields.map((child) => Object.assign({}, child, { value: displayValue(child.value) })),
        isFull: field.isFull || field.fields.length === 1
      };
    }

    return {
      id: prefix + '-' + index,
      isFull: true,
      fields: [
        Object.assign({}, field, {
          value: displayValue(field.value)
        })
      ]
    };
  });
}

function toAmount(value) {
  const parsed = Number(normalizeString(value).replace(/,/g, '') || 0);
  return Number.isFinite(parsed) ? parsed : 0;
}

function normalizeAmountDelta(value) {
  const amount = Number(value) || 0;
  return Math.abs(amount) < 0.005 ? 0 : amount;
}

function resolveReceiptHistoryTone(summaryAmount, incomeAmount) {
  const paidAmount = normalizeAmountDelta(incomeAmount);
  const unpaidAmount = normalizeAmountDelta(summaryAmount - incomeAmount);

  if (paidAmount === 0) {
    return { tone: 'warning', statusText: '未到款' };
  }

  if (unpaidAmount !== 0) {
    return { tone: 'info', statusText: '部分到款' };
  }

  return { tone: 'done', statusText: '已付清' };
}

function normalizeReceiptHistory(list) {
  return (Array.isArray(list) ? list : []).map((item, index) => {
    const summaryAmount = toAmount(pickValue(item, ['Summary1', 'summary1']));
    const incomeAmount = toAmount(pickValue(item, ['IncomeAmount1', 'incomeAmount1']));
    const unpaidAmount = normalizeAmountDelta(summaryAmount - incomeAmount);
    const receiptTone = resolveReceiptHistoryTone(summaryAmount, incomeAmount);

    return {
      id: normalizeString(pickValue(item, ['Id', 'id'])) || 'receipt-history-' + index,
      title: displayValue(pickValue(item, ['RefNo', 'refNo'])),
      status: receiptTone.statusText,
      statusText: receiptTone.statusText,
      tone: receiptTone.tone,
      summaryAmountValue: summaryAmount,
      incomeAmountValue: incomeAmount,
      unpaidAmountValue: unpaidAmount,
      rows: buildReceiptHistoryRows(item, index, summaryAmount, incomeAmount)
    };
  });
}

function buildOriginalPeriodRow(item) {
  const begin = normalizeString(pickValue(item, ['BeginDate1', 'beginDate1']));
  const end = normalizeString(pickValue(item, ['EndDate1', 'endDate1']));
  if (!begin) {
    return null;
  }
  return {
    fields: [
      { key: 'beginDate', label: '开始', value: begin },
      { key: 'endDate', label: '结束', value: end || TEXTS.emptyValue }
    ]
  };
}

function buildReceiptHistoryRows(item, index, summaryAmount, incomeAmount) {
  const rows = [
    {
      key: 'fpNo',
      label: '票号',
      value: pickValue(item, ['FpNo1', 'fpNo1'])
    },
    {
      key: 'kaipiaoDate',
      label: '开票',
      value: pickValue(item, ['FpKaipiaoDate1', 'fpKaipiaoDate1'])
    },
    {
      key: 'amount',
      label: '金额',
      value: formatMoneyText(summaryAmount)
    },
    {
      key: 'income',
      label: '到款',
      value: formatMoneyText(incomeAmount)
    },
    {
      key: 'apply',
      label: '申请',
      value: pickValue(item, ['FpWorker', 'fpWorker'])
    },
    {
      key: 'time',
      label: '时间',
      value: pickValue(item, ['FpDate1', 'fpDate1'])
    }
  ];
  const memo = pickValue(item, ['FpMemo1', 'fpMemo1']);

  if (normalizeString(memo)) {
    rows.push({ key: 'memo', label: '备注', value: memo, isFull: true });
  }

  return pairRows('receipt-history-' + index, rows);
}

function joinText(parts, separator) {
  return (parts || []).map(normalizeString).filter(Boolean).join(separator || '');
}

function sumMoney(list, keys) {
  return (Array.isArray(list) ? list : []).reduce((total, item) => {
    const raw = normalizeString(pickValue(item, keys));
    const value = Number(raw.replace(/,/g, ''));
    return Number.isFinite(value) ? total + value : total;
  }, 0);
}

function buildReceiptSummary(rawReceiptHistory) {
  const summary = sumMoney(rawReceiptHistory, ['Summary1', 'summary1']);
  const income = sumMoney(rawReceiptHistory, ['IncomeAmount1', 'incomeAmount1']);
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
    { key: TAB_CONTRACT_HISTORY, label: TEXTS.contractHistoryTab, count: data.contractHistory || 0 },
    { key: TAB_RECEIPT_HISTORY, label: TEXTS.receiptHistoryTab, count: data.receiptHistory || 0 }
  ];
}

function buildPageState(data) {
  const header = getHeader(data);
  const rawPaymentPlans = getList(data, 'paymentPlans');
  const rawAuditItems = getList(data, 'auditItems');
  const rawReceiptItems = getList(data, 'receiptItems');
  const rawAttachFiles = getList(data, 'attachFiles');
  const rawMaintainItems = getList(data, 'maintainItems');
  const sectionErrors = getList(data, 'sectionErrors').map(item => ({ key: contractActions.value(item, 'key'), message: contractActions.value(item, 'message') }));
  const sectionErrorMap = {};
  sectionErrors.forEach(item => { sectionErrorMap[item.key] = item.message; });
  const rawContractHistory = getList(data, 'contractHistory');
  const rawReceiptHistory = getList(data, 'receiptHistory');
  const detailCount = rawPaymentPlans.length + rawAuditItems.length + rawReceiptItems.length + rawAttachFiles.length + rawMaintainItems.length;
  const contractEditForm = createContractEditForm(header);

  return {
    detail: data || {},
    header,
    canEdit: !!contractActions.value(data, 'canEdit'),
    canRelate: !!contractActions.value(data, 'canRelate'),
    canPayment: !!contractActions.value(data, 'canPayment'),
    canReceipt: !!contractActions.value(data, 'canReceipt'),
    actionBlockReason: contractActions.value(data, 'actionBlockReason') || '',
    auditSummary: contractActions.value(data, 'auditSummary') || '',
    relations: contractActions.relations(getList(data, 'relations')),
    maintainItems: normalizeMaintainItems(rawMaintainItems), sectionErrors, sectionErrorMap,
    detailActions: DETAIL_ACTIONS.filter(item => item.key !== (normalizeString(pickValue(header, ['Class', 'class'])) === '购入类' ? 'receipt' : 'payment')),
    loadError: '',
    heroMetaText: buildHeroMetaText(header),
    contractEditMode: CONTRACT_DETAIL_MODES.view,
    contractModeAnimating: false,
    contractModeEntering: false,
    contractModeStageStyle: '',
    isSavingContract: false,
    contractEditForm,
    contractDetailRows: buildContractDetailRows(header, contractEditForm, false),
    paymentPlans: normalizePaymentPlans(rawPaymentPlans),
    auditItems: normalizeAuditItems(rawAuditItems),
    receiptItems: normalizeReceiptItems(rawReceiptItems),
    attachFiles: normalizeAttachFiles(rawAttachFiles),
    contractHistory: normalizeContractHistory(rawContractHistory),
    receiptHistory: normalizeReceiptHistory(rawReceiptHistory),
    receiptSummary: buildReceiptSummary(rawReceiptHistory),
    tabs: createTabs({
      detail: detailCount,
      contractHistory: rawContractHistory.length,
      receiptHistory: rawReceiptHistory.length
    })
  };
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  behaviors: [require('../../../behaviors/overlay-back-intercept')],
  data: {
    ...contractActions.data,
    canEdit: false, canRelate: false, canPayment: false, canReceipt: false,
    actionBlockReason: '', auditSummary: '', relations: [], maintainItems: [], sectionErrors: [], sectionErrorMap: {}, loadError: '',
    texts: TEXTS,
    detailActions: DETAIL_ACTIONS,
    tabs: createTabs(),
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    isEntered: false,
    isLoading: false,
    hasLoaded: false,
    activeTab: TAB_DETAIL,
    activeTabIndex: 0,
    tabContentVisible: true,
    detail: null,
    header: null,
    heroMetaText: '',
    contractEditMode: CONTRACT_DETAIL_MODES.view,
    contractModeAnimating: false,
    contractModeEntering: false,
    contractModeStageStyle: '',
    isSavingContract: false,
    contractEditForm: createContractEditForm(),
    contractDetailRows: [],
    paymentPlans: [],
    auditItems: [],
    receiptItems: [],
    attachFiles: [],
    contractHistory: [],
    receiptHistory: [],
    receiptSummary: { summary: TEXTS.emptyValue, income: TEXTS.emptyValue, unpaid: TEXTS.emptyValue }
  },

  onLoad(options) {
    this._contractId = decodeRouteValue((options && (options.contractId || options.ContractId || options.contractID || options.ContractID)) || '');
    this._id = decodeRouteValue((options && (options.id || options.ID)) || '');
    this.syncNavLayout();
    this.saveUsedLog();
    this.loadPageData();
  },

  onShow() {
    this.syncNavLayout();
    if (this._invoiceOpened && this.data.hasLoaded) {
      this._invoiceOpened = false;
      this.loadPageData();
    }
  },

  onPullDownRefresh() {
    if (this.data.actionVisible || this.data.contractEditMode === CONTRACT_DETAIL_MODES.edit) { wx.stopPullDownRefresh(); return; }
    this.loadPageData();
  },

  onUnload() {
    this._disposed = true;
    this._loadSeq = (this._loadSeq || 0) + 1;
    this.clearActionTimers();
    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }
    if (this._tabTimer) {
      clearTimeout(this._tabTimer);
      this._tabTimer = null;
    }
    this.clearContractModeTimers();
  },

  syncNavLayout() {
    this.setData(getNavLayout());
  },

  triggerEnter() {
    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
    }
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

  async loadPageData() {
    if (!this._id && !this._contractId) {
      this.setData({ hasLoaded: true, detail: null, isLoading: false, loadError: TEXTS.noContractId });
      wx.stopPullDownRefresh();
      return;
    }
    const sequence = this._loadSeq = (this._loadSeq || 0) + 1;
    const current = () => !this._disposed && sequence === this._loadSeq;
    this.setData({ isLoading: true, loadError: '' });
    try {
      const result = await requestQuickApplyApi(DETAIL_ENDPOINT, { id: this._id, contractId: this._contractId });
      if (!current()) return;
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.loadFailed);
        const missing = result && result.resultType === 'not_found';
        this.setData({ hasLoaded: true, loadError: missing ? '' : (result && result.msg) || TEXTS.loadFailed,
          detail: missing ? null : this.data.detail });
        return;
      }
      this.setData(Object.assign({}, buildPageState(result.data || {}), { hasLoaded: true }));
      this.triggerEnter();
    } catch (error) {
      if (current() && !error.discarded) this.setData({ hasLoaded: true, loadError: error.message || TEXTS.loadFailed });
    } finally {
      if (current()) { this.setData({ isLoading: false }); wx.stopPullDownRefresh(); }
    }
  },

  switchTab(key) {
    const normalizedKey = normalizeString(key);
    const tabs = this.data.tabs || [];
    const index = tabs.findIndex((item) => item.key === normalizedKey);
    if (index < 0 || normalizedKey === this.data.activeTab) {
      return;
    }
    if (this._tabTimer) {
      clearTimeout(this._tabTimer);
      this._tabTimer = null;
    }
    this.setData({ tabContentVisible: false, activeTabIndex: index });
    this._tabTimer = setTimeout(() => {
      this._tabTimer = null;
      this.setData({ activeTab: normalizedKey, tabContentVisible: true });
    }, TAB_TRANSITION_MS);
  },

  onTabTap(e) {
    this.switchTab(normalizeString(e.currentTarget.dataset.key));
  },

  setContractModeStageHeight(height, transitionMs) {
    const normalizedHeight = Number(height) > 0 ? Math.ceil(Number(height)) : 0;
    this.setData({
      contractModeStageStyle: normalizedHeight
        ? `height: ${normalizedHeight}px; transition-duration: ${Math.max(0, transitionMs || 0)}ms;`
        : ''
    });
  },

  measureContractModeHeight() {
    return new Promise((resolve) => {
      wx.createSelectorQuery()
        .in(this)
        .select('.contract-detail-mode-inner')
        .boundingClientRect((rect) => {
          resolve(rect && rect.height ? rect.height : 0);
        })
        .exec();
    });
  },

  clearContractModeTimers() {
    if (this._contractMeasureTimer) {
      clearTimeout(this._contractMeasureTimer);
      this._contractMeasureTimer = null;
    }
    if (this._contractModeTimer) {
      clearTimeout(this._contractModeTimer);
      this._contractModeTimer = null;
    }
    if (this._contractReleaseTimer) {
      clearTimeout(this._contractReleaseTimer);
      this._contractReleaseTimer = null;
    }
    (this._contractStageSyncTimers || []).forEach((timer) => {
      clearTimeout(timer);
    });
    this._contractStageSyncTimers = [];
  },

  syncContractStageDuringSwitch() {
    const timer = setTimeout(async () => {
      const currentHeight = await this.measureContractModeHeight();
      if (!currentHeight) {
        return;
      }
      this.setContractModeStageHeight(currentHeight, DETAIL_STAGE_SYNC_TRANSITION_MS);
    }, Math.round(DETAIL_MODE_ANIMATION_MS / 2));
    this._contractStageSyncTimers = this._contractStageSyncTimers || [];
    this._contractStageSyncTimers.push(timer);
  },

  async enterContractDetailMode(nextMode, extraData) {
    const mode = nextMode === CONTRACT_DETAIL_MODES.edit ? CONTRACT_DETAIL_MODES.edit : CONTRACT_DETAIL_MODES.view;
    if (this._contractModeSwitching || this.data.contractModeAnimating || mode === this.data.contractEditMode) {
      return false;
    }
    this._contractModeSwitching = true;
    this.clearContractModeTimers();
    const nextForm = extraData && extraData.contractEditForm ? extraData.contractEditForm : this.data.contractEditForm;
    const isEnteringEdit = mode !== CONTRACT_DETAIL_MODES.view;
    const fromHeight = isEnteringEdit ? await this.measureContractModeHeight() : 0;
    if (isEnteringEdit) {
      this.setContractModeStageHeight(fromHeight, 0);
    } else {
      this.setData({ contractModeStageStyle: '' });
    }
    this.setData(Object.assign({
      contractEditMode: mode,
      contractModeAnimating: true,
      contractModeEntering: false,
      contractDetailRows: buildContractDetailRows(this.data.header, nextForm, mode === CONTRACT_DETAIL_MODES.edit, this.data.workerOptions)
    }, extraData || {}));
    if (isEnteringEdit) {
      this._contractMeasureTimer = setTimeout(async () => {
        this._contractMeasureTimer = null;
        const nextHeight = await this.measureContractModeHeight();
        this.setContractModeStageHeight(nextHeight || fromHeight, Math.max(0, DETAIL_MODE_ANIMATION_MS - DETAIL_HEIGHT_MEASURE_DELAY_MS));
        this.syncContractStageDuringSwitch();
      }, DETAIL_HEIGHT_MEASURE_DELAY_MS);
    }
    this._contractModeTimer = setTimeout(async () => {
      this._contractModeTimer = null;
      this.clearContractModeTimers();
      if (isEnteringEdit) {
        const finalHeight = await this.measureContractModeHeight();
        this.setContractModeStageHeight(finalHeight || 0, DETAIL_STAGE_SYNC_TRANSITION_MS);
      }
      this.setData({ contractModeAnimating: false });
      this._contractReleaseTimer = setTimeout(() => {
        this._contractReleaseTimer = null;
        this.setData({ contractModeStageStyle: '' });
      }, DETAIL_HEIGHT_RELEASE_DELAY_MS);
      this._contractModeSwitching = false;
    }, DETAIL_MODE_ANIMATION_MS);
    return true;
  },

  beginContractEdit() {
    if (!this.data.canEdit) { wx.showToast({ title: '只有签订者本人、经理、文员及财务有权限', icon: 'none' }); return; }
    if (!this.data.header || this.data.contractModeAnimating) {
      return;
    }
    const contractEditForm = createContractEditForm(this.data.header);
    this.enterContractDetailMode(CONTRACT_DETAIL_MODES.edit, { contractEditForm });
    this.loadWorkerOptions();
  },

  cancelContractEdit() {
    if (this.data.contractModeAnimating || this.data.isSavingContract) {
      return;
    }
    const contractEditForm = createContractEditForm(this.data.header);
    this.enterContractDetailMode(CONTRACT_DETAIL_MODES.view, { contractEditForm });
  },

  getContractFieldByFormKey(formKey) {
    const rows = this.data.contractDetailRows || [];
    for (let rowIndex = 0; rowIndex < rows.length; rowIndex += 1) {
      const fields = rows[rowIndex].fields || [];
      for (let fieldIndex = 0; fieldIndex < fields.length; fieldIndex += 1) {
        if (fields[fieldIndex].formKey === formKey) {
          return fields[fieldIndex];
        }
      }
    }
    return null;
  },

  updateContractEditForm(formKey, value, shouldRefreshRows) {
    const key = normalizeString(formKey);
    if (!key || this.data.contractEditMode !== CONTRACT_DETAIL_MODES.edit) {
      return;
    }
    const contractEditForm = Object.assign({}, this.data.contractEditForm, {
      [key]: normalizeString(value)
    });
    const nextData = { contractEditForm };
    if (shouldRefreshRows) {
      nextData.contractDetailRows = buildContractDetailRows(this.data.header, contractEditForm, true, this.data.workerOptions);
    }
    this.setData(nextData);
  },

  onContractEditInput(e) {
    const formKey = e.currentTarget && e.currentTarget.dataset ? e.currentTarget.dataset.field : '';
    const value = e.detail ? e.detail.value : '';
    this.updateContractEditForm(formKey, value, false);
  },

  onContractDateChange(e) {
    const formKey = e.currentTarget && e.currentTarget.dataset ? e.currentTarget.dataset.field : '';
    const value = e.detail ? e.detail.value : '';
    this.updateContractEditForm(formKey, value, true);
  },

  onContractPickerChange(e) {
    const formKey = e.currentTarget && e.currentTarget.dataset ? e.currentTarget.dataset.field : '';
    const field = this.getContractFieldByFormKey(formKey);
    const index = Number(e.detail ? e.detail.value : 0);
    const options = field && Array.isArray(field.values || field.options) ? (field.values || field.options) : [];
    this.updateContractEditForm(formKey, options[index] || '', true);
  },

  clearContractDate(e) {
    this.updateContractEditForm(e.currentTarget.dataset.field, '', true);
  },

  async loadWorkerOptions() {
    this.setData({ workerOptionsLoading: true });
    try {
      const result = await requestQuickApplyApi('/api/FinanceManagement/GetContractDetailOptions', { id: this.contractIdentity() });
      if (this._disposed || this.data.contractEditMode !== CONTRACT_DETAIL_MODES.edit) return;
      if (!result || !result.success) { this.handleRequestFailure(result, '人员选项加载失败'); return; }
      const workerOptions = (contractActions.value(result.data, 'workers') || []).map(item => ({
        name: contractActions.value(item, 'name'), label: contractActions.value(item, 'label')
      }));
      this.setData({ workerOptions, contractDetailRows: buildContractDetailRows(this.data.header, this.data.contractEditForm, true, workerOptions) });
    } catch (error) { if (!this._disposed && !error.discarded) this.handleRequestFailure(error.result, '人员选项加载失败'); }
    finally { if (!this._disposed) this.setData({ workerOptionsLoading: false }); }
  },

  saveContractEdit() {
    // 与旧页 Sumbit 一致；保留下方新增写入代码，但暂不执行，后端也同步停用。
    wx.showModal({ title: '合同编辑', content: '功能完善中，当前修改尚未提交。', showCancel: false });
  },

  /* MIG-003/004：用户确认注释停用新增的合同保存与改号。
async saveContractEdit() {
    if (this.data.isSavingContract || this.data.contractModeAnimating || this.data.contractEditMode !== CONTRACT_DETAIL_MODES.edit) {
      return;
    }
    const form = this.data.contractEditForm || {};
    const header = this.data.header || {};
    this.setData({ isSavingContract: true });
    try {
      const result = await requestQuickApplyApi(SAVE_DETAIL_ENDPOINT, {
        id: this._id || pickValue(header, ['Id', 'id']),
        contractId: this._contractId || pickValue(header, ['ContractId', 'contractId']),
        contractID1: form.contractID1,
        status: form.status,
        contractAmount1: form.contractAmount1,
        maintenance1: form.maintenance1,
        specialItem1: form.specialItem1,
        modelStatus: form.modelStatus,
        signWorker: form.signWorker,
        signDate1: form.signDate1,
        beginDate1: form.beginDate1,
        endDate1: form.endDate1,
        uptime: form.uptime,
        pms: form.pms,
        partsDiscount: form.partsDiscount,
        memo1: form.memo1
      });
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.saveContractFailed);
        return;
      }
      wx.showToast({ title: result.msg || TEXTS.saveContractSuccess, icon: 'none' });
      this._contractId = normalizeString(form.contractID1) || this._contractId;
      await this.loadPageData();
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.saveContractFailed, icon: 'none' });
    } finally {
      this.setData({ isSavingContract: false });
    }
  },
  */


  showMigratingToast(e) {
    const name = e && e.currentTarget && e.currentTarget.dataset ? normalizeString(e.currentTarget.dataset.name) : '';
    wx.showToast({ title: name ? `${name}功能暂未迁移` : TEXTS.migratingAction, icon: 'none' });
  },

  async openInvoice() {
    if (!this.data.canReceipt) { wx.showToast({ title: this.data.actionBlockReason || '当前合同不能申请发票', icon: 'none' }); return; }
    if (this.data.isLoading || this.data.isSavingContract || this._checkingReceipt) return;
    const id = normalizeString(pickValue(this.data.header || {}, ['id', 'Id'])) || this._id;
    if (!id) { this.handleRequestFailure(null, '缺少合同编号'); return; }
    this._checkingReceipt = true;
    try {
      // 与收费详情一样先确认能否开票；审核 YY 和本人/M/S/FD 由后端复核，不依赖前端隐藏。
      const result = await requestQuickApplyApi(RECEIPT_ENDPOINT, { id, source: 'HT' });
      if (this._disposed) return;
      if (!result || !result.success) { this.handleRequestFailure(result, '无法申请合同发票'); return; }
      this._invoiceOpened = true;
      wx.navigateTo({ url: RECEIPT_PAGE + '?source=HT&id=' + encodeURIComponent(id) });
    } catch (error) {
      if (!this._disposed) this.handleRequestFailure(error.result, error.message || '读取合同开票信息失败');
    } finally { this._checkingReceipt = false; }
  },

  onDetailActionTap(e) {
    const key = e && e.currentTarget && e.currentTarget.dataset ? normalizeString(e.currentTarget.dataset.key) : '';
    if (key === 'edit') {
      this.beginContractEdit();
      return;
    }
    if (key === 'receipt') { this.openInvoice(); return; }
    if (key === 'payment') { this.openContractPayment(); return; }
    if (key === 'relation') { this.openContractRelations(); return; }
    if (key === 'verify') this.verifyContract();
  },

  ...contractActions.methods,

  goBack() {
    if (this.data.actionVisible) { this.closeActionSheet(); return; }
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
  }
}, {"title":"合同详情","customNavigation":true}));
