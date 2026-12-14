'use strict';
var auth = require('../../../utils/auth');
var common = require('../../Apply/quickapply/common');

var requestQuickApplyApi = common.requestQuickApplyApi;
var getNavLayout = common.getNavLayout;
var normalizeString = common.normalizeString;
var decodeRouteValue = common.decodeRouteValue;
var formatFieldValue = common.formatFieldValue;
var listMotion = require('../../../utils/list-motion');
var buildVisibleMotionItems = listMotion.buildVisibleMotionItems;
var runListMotionUpdate = listMotion.runListMotionUpdate;

var LIST_PAGE = '/pages/CRM/FunnelBrowse/FunnelBrowse';
var DETAIL_ENDPOINT = '/api/CRM/GetFunnelDetail';
var SAVE_ENDPOINT = '/api/CRM/SaveFunnelDetail';
var HISTORY_ENDPOINT = '/api/CRM/GetFunnelHistory';
var ENTER_DELAY_MS = 80;
var TAB_TRANSITION_MS = 160;
var FP_MODE_ANIMATION_MS = 360;
var FP_HEIGHT_MEASURE_DELAY_MS = 24;
var FP_HEIGHT_RELEASE_DELAY_MS = 80;
var FP_STAGE_SYNC_TRANSITION_MS = 72;
var TAB_DETAIL = 'detail';
var TAB_HISTORY = 'history';
var TAB_LEDGER = 'ledger';
var PLACEHOLDER = '--';

var TEXTS = {
  pageTitle: 'F/P\u8be6\u60c5',
  loadingText: '\u52a0\u8f7d\u4e2d...',
  emptyTitle: '\u672a\u67e5\u5230 F/P \u8be6\u60c5',
  emptySubtitle: '\u8bf7\u8fd4\u56de\u5217\u8868\u540e\u91cd\u65b0\u9009\u62e9',
  detailTab: 'F/P\u8be6\u60c5',
  historyTab: 'F/P\u5c65\u5386',
  ledgerTab: '\u53f0\u8d26',
  detailSection: 'F/P\u4fe1\u606f',
  fpBaseSection: '\u6210\u5355\u4fe1\u606f',
  fpDecisionSection: '\u72b6\u6001\u4e0e\u65b9\u6848',
  displaySection: '\u57fa\u672c\u4fe1\u606f',
  historySection: 'F/P\u5c65\u5386',
  ledgerSection: '\u53f0\u8d26',
  editAction: '\u7f16\u8f91\u4fee\u6539',
  cancelAction: '\u53d6\u6d88',
  saveAction: '\u4fdd\u5b58',
  savingText: '\u4fdd\u5b58\u4e2d...',
  saveSuccess: '\u4fdd\u5b58\u6210\u529f',
  saveFailed: '\u4fdd\u5b58\u5931\u8d25',
  confirmTitle: '\u63d0\u793a',
  confirmContent: '\u786e\u8ba4\u4fdd\u5b58\u5417\uff1f',
  loadFailed: '\u52a0\u8f7d F/P \u8be6\u60c5\u5931\u8d25',
  bindRequired: '\u8bf7\u5148\u7ed1\u5b9a\u5458\u5de5\u8d26\u53f7',
  missingParam: '\u7f3a\u5c11 F/P \u53c2\u6570',
  reasonRequired: '\u5ef6\u8fdf\u6216\u53d6\u6d88\u65f6\u8bf7\u586b\u5199\u539f\u56e0',
  selectPlaceholder: '\u8bf7\u9009\u62e9',
  noHistory: '\u6682\u65e0 F/P \u5c65\u5386',
  noLedger: '\u6682\u65e0\u529f\u80fd',
  historyCountPrefix: '\u5171\u6709\u8bb0\u5f55',
  fpStatusFilterLabel: 'F/P\u72b6\u6001',
  customerLabel: '\u5ba2\u6237',
  deviceLabel: '\u8bbe\u5907',
  submitLabel: '\u63d0\u4ea4',
  statusLabel: '\u72b6\u6001',
  funnelLabel: 'F/P',
  contractLabel: '\u5408\u540c',
  needsLabel: '\u9700\u6c42',
  schemeLabel: '\u65b9\u6848',
  contentLabel: '\u5185\u5bb9'
};

var SERVICE_TYPE_OPTIONS = [TEXTS.selectPlaceholder, 'Labor', 'Standard', 'Platinum', 'Tube', 'IBD', 'Spare Part', 'Playjob'];
var CLASS_OPTIONS = [TEXTS.selectPlaceholder, '\u7d27\u6025', '\u91cd\u8981', '\u4e00\u822c'];
var PROGRESS_OPTIONS = [TEXTS.selectPlaceholder, '10%', '20%', '30%', '40%', '50%', '60%', '70%', '80%', '90%', '100%'];
var STATUS_OPTIONS = [TEXTS.selectPlaceholder, '\u5b8c\u6210', '\u8fdb\u884c\u4e2d', '\u5ef6\u8fdf', '\u53d6\u6d88'];
var BIDDING_OPTIONS = [TEXTS.selectPlaceholder, '\u516c\u5f00\u62db\u6807', '\u7535\u5b50\u5356\u573a', '\u9662\u5185\u8bae\u6807', '\u76f4\u63a5\u91c7\u8d2d', '\u5f85\u5b9a'];
var FP_STATUS_FILTERS = [
  { key: 'done', label: '\u5b8c\u6210', status: '\u5b8c\u6210', checked: false },
  { key: 'progress', label: '\u8fdb\u884c\u4e2d', status: '\u8fdb\u884c\u4e2d', checked: true },
  { key: 'delay', label: '\u5ef6\u8fdf', status: '\u5ef6\u8fdf', checked: false },
  { key: 'cancel', label: '\u53d6\u6d88', status: '\u53d6\u6d88', checked: false }
];
var REASON_OPTIONS = [
  TEXTS.selectPlaceholder,
  'Lose - \u4e22\u5355ISO',
  'Lose - ISM\u6258\u7ba1\u533b\u9662',
  'Lose - \u8bbe\u5907\u62a5\u5e9f',
  'Lose - \u9879\u76ee\u53d6\u6d88',
  'Lose - Warranty Issue',
  'Lose - EOS/Producer\u4e0d\u80fd\u7ef4\u4fee',
  'Lose - \u8bbe\u5907\u81ea\u6108/\u8bca\u65ad\u9519\u8bef',
  'Lose - \u533b\u9662\u81ea\u884c\u7ef4\u4fee',
  'Lose - \u5176\u4ed6',
  'Pending - \u51b3\u7b56\u4eba\u53d8\u52a8',
  'Pending - 意愿不急',
  'Pending - \u91c7\u8d2d\u5f62\u5f0f\u53d8\u5316',
  'Pending - \u9884\u7b97\u53d8\u5316',
  'Pending - \u5176\u4ed6'
];

var FIELD_DEFS = [
  { key: 'serviceType', label: '\u6210\u5355\u7c7b\u578b', type: 'picker', options: SERVICE_TYPE_OPTIONS, indexKey: 'serviceTypeIndex' },
  { key: 'targetMonth', label: '\u9884\u8ba1\u7ed3\u5355\u6708\u4efd', type: 'month' },
  { key: 'pipelineClass', label: 'F/P\u5206\u7ea7(\u91cd\u8981\u7a0b\u5ea6)', type: 'picker', options: CLASS_OPTIONS, indexKey: 'classIndex' },
  { key: 'progress', label: '\u6210\u5355\u6982\u7387', type: 'picker', options: PROGRESS_OPTIONS, indexKey: 'progressIndex' },
  { key: 'benefit', label: '\u9884\u8ba1\u8fdb\u5355\u91d1\u989d(\u5143)', type: 'input', inputType: 'digit' },
  { key: 'totalMcWithVat', label: '\u5408\u540c\u91d1\u989d(\u5143)', type: 'input', inputType: 'digit' },
  { key: 'startDate', label: '\u5408\u540c\u5f00\u59cb\u65f6\u95f4', type: 'date' },
  { key: 'endDate', label: '\u5408\u540c\u7ed3\u675f\u65f6\u95f4', type: 'date' },
  { key: 'needs', label: '\u5ba2\u6237\u9700\u6c42', type: 'textarea', isFull: true },
  { key: 'scheme', label: '\u53ef\u63d0\u4f9b\u89e3\u51b3\u65b9\u6848', type: 'textarea', isFull: true },
  { key: 'status', label: 'F/P\u72b6\u6001', type: 'picker', options: STATUS_OPTIONS, indexKey: 'statusIndex' },
  { key: 'biddingProcedure', label: '\u9879\u76ee\u5b8c\u6210\u65b9\u5f0f', type: 'picker', options: BIDDING_OPTIONS, indexKey: 'biddingIndex' },
  { key: 'reason', label: '\u5ef6\u8fdf/\u53d6\u6d88\u539f\u56e0', type: 'picker', options: REASON_OPTIONS, indexKey: 'reasonIndex', isFull: true },
  { key: 'remarks', label: '\u5907\u6ce8', type: 'textarea', isFull: true }
];

function pick(source, keys) {
  var item = source || {};
  for (var index = 0; index < keys.length; index += 1) {
    var key = keys[index];
    if (Object.prototype.hasOwnProperty.call(item, key)) {
      var value = normalizeString(item[key]);
      if (value) return value;
    }
  }
  return '';
}

// 旧 contenteditable / 网页字段可能含 <br/> 等 HTML：归一为纯文本换行，便于 textarea 与 pre-wrap 展示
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

function joinValues(values, separator) {
  var list = (Array.isArray(values) ? values : []).map(function (value) {
    return normalizeString(value);
  }).filter(Boolean);
  return list.length ? list.join(separator || ' / ') : '';
}

function normalizeDate(value) {
  var text = normalizeString(value);
  return text.length >= 10 ? text.substring(0, 10) : text;
}

function normalizeDateMinute(value) {
  var text = normalizeString(value).replace('T', ' ');
  return text.length >= 16 ? text.substring(0, 16) : text;
}

function normalizeSaveDate(value) {
  return normalizeString(value).replace(/\//g, '-');
}

function normalizeSaveMonth(value) {
  return normalizeString(value).replace(/\//g, '-');
}

function rawText(source, lower, upper) {
  var value = Object.prototype.hasOwnProperty.call(source, lower) ? source[lower] : source[upper];
  return value == null ? '' : String(value);
}

function requiresReason(status) {
  return status === '延迟' || status === '取消';
}

function validateForm(form) {
  var errors = [];
  var required = ['serviceType', 'pipelineClass', 'progress', 'targetMonth', 'benefit', 'biddingProcedure', 'needs', 'scheme', 'status'];
  FIELD_DEFS.forEach(function (field) {
    var value = normalizeString(form[field.key]);
    if (required.indexOf(field.key) >= 0 && (!value || value === 'select' || value === TEXTS.selectPlaceholder)) {
      errors.push('请填写' + field.label);
    } else if (required.indexOf(field.key) >= 0 && field.options && field.options.indexOf(value) < 1) {
      errors.push('请选择有效的' + field.label);
    }
  });
  if (form.targetMonth && !/^\d{4}-(0[1-9]|1[0-2])$/.test(form.targetMonth)) errors.push('预计结单月份格式应为 yyyy-MM');
  ['benefit', 'totalMcWithVat'].forEach(function (key) {
    if (form[key] && !/^[+-]?\d+(\.\d+)?$/.test(form[key])) errors.push(key === 'benefit' ? '预计进单金额格式无效' : '合同金额格式无效');
  });
  if (requiresReason(form.status) && REASON_OPTIONS.indexOf(form.reason) < 1) errors.push(TEXTS.reasonRequired);
  return errors.join('；');
}

function normalizeMonth(value) {
  var text = normalizeString(value);
  return text.length >= 7 ? text.substring(0, 7) : text;
}

function findOptionIndex(options, value) {
  var normalized = normalizeString(value);
  var list = Array.isArray(options) ? options : [];
  var index = list.findIndex(function (item) { return normalizeString(item) === normalized; });
  return index >= 0 ? index : 0;
}

function optionValue(options, index) {
  var value = normalizeString((options || [])[Number(index) || 0]);
  return value === TEXTS.selectPlaceholder ? '' : value;
}

function displayFormFieldValue(value) {
  return formatFieldValue(normalizeString(value), PLACEHOLDER);
}

function showSaveConfirm() {
  return new Promise(function (resolve) {
    wx.showModal({
      title: TEXTS.confirmTitle,
      content: TEXTS.confirmContent,
      success: function (res) { resolve(!!res.confirm); },
      fail: function () { resolve(false); }
    });
  });
}

function createEmptyForm() {
  return {
    serviceType: '',
    pipelineClass: '',
    progress: '',
    targetMonth: '',
    benefit: '',
    biddingProcedure: '',
    totalMcWithVat: '',
    startDate: '',
    endDate: '',
    needs: '',
    scheme: '',
    status: '',
    reason: '',
    remarks: ''
  };
}

function buildTabs(historyCount) {
  return [
    { key: TAB_DETAIL, label: TEXTS.detailTab, count: 0 },
    { key: TAB_HISTORY, label: TEXTS.historyTab, count: Number(historyCount) || 0 },
    { key: TAB_LEDGER, label: TEXTS.ledgerTab, count: 0 }
  ];
}

function normalizeDetail(source) {
  var item = source || {};
  var detail = {
    pipelineId: pick(item, ['pipelineId', 'PipelineId', 'SIMENSPipeline_id', 'simensPipelineId']),
    sApparatusId: pick(item, ['sApparatusId', 'SApparatusId', 'SApparatusID']),
    customerName: pick(item, ['customerName', 'CustomerName']),
    producer: pick(item, ['producer', 'Producer']),
    type: pick(item, ['type', 'Type', 'TYPE']),
    apparatusModel: pick(item, ['apparatusModel', 'ApparatusModel']),
    area: pick(item, ['area', 'Area']),
    region: pick(item, ['region', 'Region']),
    city: pick(item, ['city', 'City']),
    recoder: pick(item, ['recoder', 'Recoder']),
    recoderDate: normalizeDateMinute(pick(item, ['recoderDate', 'RecoderDate'])),
    personInCharge: pick(item, ['personInCharge', 'PersonInCharge']),
    personInChargeSales: pick(item, ['personInChargeSales', 'PersonInChargeSales']),
    personInChargeSales08: pick(item, ['personInChargeSales08', 'PersonInChargeSales08']),
    serviceType: pick(item, ['serviceType', 'ServiceType']),
    pipelineClass: pick(item, ['pipelineClass', 'PipelineClass', 'itemClass', 'ItemClass', 'class', 'Class']),
    progress: pick(item, ['progress', 'Progress', 'progressShort', 'ProgressShort']),
    targetMonth: normalizeMonth(pick(item, ['targetMonth', 'TargetMonth', 'mC_Target_Month', 'MC_Target_Month'])),
    benefit: pick(item, ['benefit', 'Benefit']),
    biddingProcedure: pick(item, ['biddingProcedure', 'BiddingProcedure']),
    totalMcWithVat: pick(item, ['totalMcWithVat', 'TotalMcWithVat']),
    startDate: normalizeDate(pick(item, ['startDate', 'StartDate'])),
    endDate: normalizeDate(pick(item, ['endDate', 'EndDate'])),
    needs: rawText(item, 'needs', 'Needs'),
    scheme: rawText(item, 'scheme', 'Scheme'),
    status: pick(item, ['status', 'Status']),
    reason: pick(item, ['reason', 'Reason']),
    remarks: rawText(item, 'remarks', 'Remarks')
  };
  detail.deviceText = joinValues([detail.producer, detail.type, detail.apparatusModel], '__') || detail.sApparatusId;
  detail.summaryText = joinValues([detail.status, detail.targetMonth, detail.progress], ' / ');
  return detail;
}

function makeFormFromDetail(detail) {
  var source = detail || {};
  return {
    serviceType: source.serviceType || '',
    pipelineClass: source.pipelineClass || '',
    progress: source.progress || '',
    targetMonth: source.targetMonth || '',
    benefit: source.benefit || '',
    biddingProcedure: source.biddingProcedure || '',
    totalMcWithVat: source.totalMcWithVat || '',
    startDate: source.startDate || '',
    endDate: source.endDate || '',
    needs: source.needs || '',
    scheme: source.scheme || '',
    status: source.status || '',
    reason: source.reason || '',
    remarks: source.remarks || ''
  };
}

function buildSavePayload(form) {
  var payload = Object.assign({}, form || {});
  payload.targetMonth = normalizeSaveMonth(payload.targetMonth);
  payload.startDate = normalizeSaveDate(payload.startDate);
  payload.endDate = normalizeSaveDate(payload.endDate);
  if (!requiresReason(payload.status)) payload.reason = '';
  return payload;
}

function isLegacySelectPlaceholder(value) {
  // 旧页下拉未选时库内常写字面量 select，展示态应隐藏该字段
  return normalizeString(value).toLowerCase() === 'select';
}

function buildDetailRows(detail) {
  var device = joinValues([detail.producer, detail.type, detail.apparatusModel], '__');
  var area = joinValues([detail.area, detail.region, detail.city]);
  var rows = [
    { label: TEXTS.customerLabel, value: formatFieldValue(detail.customerName, PLACEHOLDER) },
    { label: TEXTS.deviceLabel, value: formatFieldValue(device || detail.sApparatusId, PLACEHOLDER) },
    { label: '\u533a\u57df', value: formatFieldValue(area, PLACEHOLDER) },
    { label: '\u63d0\u4ea4\u4eba', value: formatFieldValue(detail.recoder, PLACEHOLDER) },
    { label: '\u63d0\u4ea4\u65e5\u671f', value: formatFieldValue(normalizeDateMinute(detail.recoderDate), PLACEHOLDER) },
    { label: '\u8d23\u4efb\u4eba', value: formatFieldValue(detail.personInCharge, PLACEHOLDER) },
    { label: '\u4e1a\u52a1\u5458', value: formatFieldValue(detail.personInChargeSales, PLACEHOLDER) }
  ];
  // 关联人为旧下拉占位 select 时不展示该字段
  if (!isLegacySelectPlaceholder(detail.personInChargeSales08)) {
    rows.push({ label: '\u5173\u8054\u4eba', value: formatFieldValue(detail.personInChargeSales08, PLACEHOLDER) });
  }
  return rows;
}

function buildDetailRowGroups(rows) {
  var groups = [];
  var pair = [];

  function pushPair() {
    if (!pair.length) return;
    groups.push({ id: 'detail-row-' + groups.length, fields: pair });
    pair = [];
  }

  (rows || []).forEach(function (row) {
    pair.push(row);
    if (pair.length === 2) pushPair();
  });
  pushPair();
  return groups;
}

function buildFormFields(form, state) {
  var data = state || {};
  return FIELD_DEFS.filter(function (field) {
    return field.key !== 'reason' || requiresReason(form.status);
  }).map(function (field) {
    // textarea 不可 trim：onInput 会重建 morph，trim 会把回车产生的尾部 \n 吃掉导致跳回
    var raw = form && form[field.key];
    var value = field.type === 'textarea'
      ? String(raw == null ? '' : raw)
      : normalizeString(raw);
    var item = Object.assign({}, field, {
      value: value,
      inputType: field.inputType || 'text',
      isTextarea: field.type === 'textarea'
    });
    if (field.type === 'picker') {
      item.index = Number(data[field.indexKey]) || findOptionIndex(field.options, item.value);
      item.optionIndex = item.index;
    }
    item.displayValue = item.value || TEXTS.selectPlaceholder;
    item.viewValue = displayFormFieldValue(item.value);
    return item;
  });
}

function buildRowsFromFields(prefix, fields) {
  var rows = [];
  var pair = [];

  function pushPair() {
    if (!pair.length) return;
    rows.push({ id: prefix + '-' + rows.length, fields: pair, isFull: pair.length === 1 && pair[0].isFull });
    pair = [];
  }

  (fields || []).forEach(function (field) {
    if (field.isFull) {
      pushPair();
      rows.push({ id: prefix + '-' + rows.length, fields: [field], isFull: true });
      return;
    }
    pair.push(field);
    if (pair.length === 2) pushPair();
  });
  pushPair();
  return rows;
}

function buildFpMorphRows(form, state) {
  var fields = buildFormFields(form, state);
  return {
    base: buildRowsFromFields('fp-base', fields.slice(0, 8)),
    decision: buildRowsFromFields('fp-decision', fields.slice(8))
  };
}

function buildIndices(form) {
  return {
    serviceTypeIndex: findOptionIndex(SERVICE_TYPE_OPTIONS, form.serviceType),
    classIndex: findOptionIndex(CLASS_OPTIONS, form.pipelineClass),
    progressIndex: findOptionIndex(PROGRESS_OPTIONS, form.progress),
    statusIndex: findOptionIndex(STATUS_OPTIONS, form.status),
    biddingIndex: findOptionIndex(BIDDING_OPTIONS, form.biddingProcedure),
    reasonIndex: findOptionIndex(REASON_OPTIONS, form.reason)
  };
}

function getHistoryStatusKey(status) {
  var text = normalizeString(status);
  if (text === '\u5b8c\u6210') return 'done';
  if (text === '\u8fdb\u884c\u4e2d') return 'progress';
  if (text === '\u5ef6\u8fdf') return 'delay';
  if (text === '\u53d6\u6d88') return 'cancel';
  return '';
}

function getHistoryTone(status, classText) {
  if (normalizeString(status) !== '\u8fdb\u884c\u4e2d') return 'plain';
  var level = normalizeString(classText);
  if (level === '\u7d27\u6025') return 'urgent';
  if (level === '\u91cd\u8981') return 'important';
  if (level === '\u4e00\u822c') return 'general';
  return 'progress';
}

function normalizeHistoryItem(item, index) {
  var source = item || {};
  var producer = pick(source, ['producer', 'Producer']);
  var type = pick(source, ['type', 'Type', 'TYPE']);
  var model = pick(source, ['apparatusModel', 'ApparatusModel']);
  var targetMonth = normalizeMonth(pick(source, ['targetMonth', 'TargetMonth']));
  var benefit = pick(source, ['benefit', 'Benefit']);
  var total = pick(source, ['totalMcWithVat', 'TotalMcWithVat']);
  var start = normalizeDate(pick(source, ['startDate', 'StartDate']));
  var end = normalizeDate(pick(source, ['endDate', 'EndDate']));
  var status = pick(source, ['status', 'Status']);
  var classText = pick(source, ['pipelineClass', 'PipelineClass', 'itemClass', 'ItemClass', 'class', 'Class', 'title', 'Title']);
  var serviceType = pick(source, ['serviceType', 'ServiceType']);
  var progress = pick(source, ['progressShort', 'ProgressShort', 'progress', 'Progress']);
  var contractText = total && start && end ? total + '\u5143__' + start + '~' + end : '';
  return {
    id: pick(source, ['pipelineId', 'PipelineId']) || ('history-' + index),
    pipelineId: pick(source, ['pipelineId', 'PipelineId']),
    sApparatusId: pick(source, ['sApparatusId', 'SApparatusId', 'SApparatusID']),
    title: joinValues([producer, type, model], '__') || pick(source, ['customerName', 'CustomerName', 'title', 'Title']) || TEXTS.historyTab,
    deviceText: joinValues([producer, type, model], '__'),
    submitText: joinValues([pick(source, ['recoder', 'Recoder']), normalizeDate(pick(source, ['recoderDate', 'RecoderDate']))], '__'),
    statusText: joinValues([serviceType, classText, status], '__'),
    funnelText: joinValues([progress, targetMonth, benefit ? benefit + '\u5143' : ''], '__'),
    contractText: contractText,
    needs: normalizeHtmlContent(pick(source, ['needs', 'Needs'])),
    scheme: normalizeHtmlContent(pick(source, ['scheme', 'Scheme'])),
    statusKey: getHistoryStatusKey(status),
    tone: getHistoryTone(status, classText)
  };
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  data: {
    texts: TEXTS,
    tabs: buildTabs(0, 0),
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    isEntered: false,
    isLoading: false,
    isSaving: false,
    canEdit: false,
    isHistoryLoading: false,
    historyError: '',
    historyCount: 0,
    isEditing: false,
    fpModeStageStyle: '',
    fpAnimating: false,
    fpControlsReady: false,
    hasLoaded: false,
    activeTab: TAB_DETAIL,
    activeTabIndex: 0,
    tabContentVisible: true,
    isTabDetailLoading: false,
    detail: null,
    detailRows: [],
    detailRowGroups: [],
    form: createEmptyForm(),
    fpMorphRows: buildFpMorphRows(createEmptyForm(), {}),
    serviceTypeIndex: 0,
    classIndex: 0,
    progressIndex: 0,
    statusIndex: 0,
    biddingIndex: 0,
    reasonIndex: 0,
    fpHistory: [],
    filteredFpHistory: [],
    fpHistoryFilters: FP_STATUS_FILTERS,
    ledger: []
  },

  onLoad: function (options) {
    this._pipelineId = decodeRouteValue(options && options.pipelineId);
    this._sApparatusId = decodeRouteValue(options && options.sApparatusId);
    this.syncNavLayout();
    this.loadPageData();
  },

  onShow: function () {
    this.syncNavLayout();
  },

  onPullDownRefresh: function () {
    if (this.data.isSaving) { wx.stopPullDownRefresh(); return; }
    this.loadPageData();
  },

  onUnload: function () {
    this._disposed = true;
    this._detailRequestSeq = (this._detailRequestSeq || 0) + 1;
    this._historyRequestSeq = (this._historyRequestSeq || 0) + 1;
    if (this._enterTimer) clearTimeout(this._enterTimer);
    if (this._tabTimer) clearTimeout(this._tabTimer);
    if (this._fpHistoryFilterTimer) clearTimeout(this._fpHistoryFilterTimer);
    if (this._fpModeTimer) clearTimeout(this._fpModeTimer);
    if (this._fpModeEnterTimer) clearTimeout(this._fpModeEnterTimer);
    if (this._fpHeightReleaseTimer) clearTimeout(this._fpHeightReleaseTimer);
    this.clearFpStageSyncTimers();
  },

  syncNavLayout: function () {
    this.setData(getNavLayout());
  },

  triggerEnter: function () {
    var self = this;
    if (self._enterTimer) clearTimeout(self._enterTimer);
    self.setData({ isEntered: false });
    self._enterTimer = setTimeout(function () {
      self._enterTimer = null;
      self.setData({ isEntered: true });
    }, ENTER_DELAY_MS);
  },

  handleRequestFailure: function (result, fallbackMessage) {
    if (auth.isAuthFailure(result)) {
      auth.handleUnauthorized({ message: result.msg || '登录状态已失效，请重新登录', context: result.context, isCurrent: () => !this._disposed });
      return true;
    }
    wx.showToast({ title: (result && result.msg) || fallbackMessage, icon: 'none' });
    return true;
  },

  loadPageData: function (options) {
    var self = this;
    var settings = options || {};
    var pipelineId = settings.pipelineId || self._pipelineId;
    if (!pipelineId) {
      self.setData({ hasLoaded: true, detail: null, canEdit: false, isLoading: false, isTabDetailLoading: false });
      wx.showToast({ title: TEXTS.missingParam, icon: 'none' });
      wx.stopPullDownRefresh();
      return Promise.resolve();
    }
    var requestId = self._detailRequestSeq = (self._detailRequestSeq || 0) + 1;
    self._historyRequestSeq = (self._historyRequestSeq || 0) + 1;
    if (self._fpHistoryFilterTimer) clearTimeout(self._fpHistoryFilterTimer);
    function current() { return !self._disposed && requestId === self._detailRequestSeq; }
    self.setData({ isLoading: !settings.switching, isTabDetailLoading: !!settings.switching, isHistoryLoading: false });
    return requestQuickApplyApi(DETAIL_ENDPOINT, {
      pipelineId: pipelineId,
      statuses: self.historyStatuses()
    }).then(function (result) {
      if (!current()) return;
      if (!result || result.success === false) {
        self.handleRequestFailure(result, TEXTS.loadFailed);
        if (!settings.switching) self.setData({ hasLoaded: true, detail: null, canEdit: false });
        return;
      }
      // 只有成功响应才提交记录 ID，失败时旧表单和旧保存目标保持一致。
      self.applyPageData(result.data || {});
      self.setData({ hasLoaded: true });
      self.triggerEnter();
      if (!self._usedLogSaved) { self._usedLogSaved = true; self.saveUsedLog(); }
    }).catch(function (error) {
      if (!current() || error.discarded) return;
      wx.showToast({ title: error.message || TEXTS.loadFailed, icon: 'none' });
      if (!settings.switching) self.setData({ hasLoaded: true, detail: null, canEdit: false });
    }).finally(function () {
      if (!current()) return;
      self.setData({ isLoading: false, isTabDetailLoading: false });
      wx.stopPullDownRefresh();
    });
  },

  // 复用现有页面使用日志接口；设备信息失败不影响业务读取。
  saveUsedLog: function () {
    var device = { platform: 'miniprogram', width: '', height: '', mobile: '', phone: '', os: '', tablet: '' };
    try {
      var info = typeof wx.getSystemInfoSync === 'function' ? wx.getSystemInfoSync() : {};
      device.platform = normalizeString(info.platform) || device.platform;
      device.width = info.screenWidth == null ? '' : String(info.screenWidth);
      device.height = info.screenHeight == null ? '' : String(info.screenHeight);
      device.mobile = [normalizeString(info.brand), normalizeString(info.model)].filter(Boolean).join(' ');
      device.phone = normalizeString(info.model);
      device.os = normalizeString(info.system);
    } catch (e) { /* 页面访问日志不阻断详情。 */ }
    requestQuickApplyApi('/api/Document/SaveUsedlog', Object.assign({ page: '/TQM/crm/FunnelDetail.html' }, device)).catch(function () {});
  },

  historyStatuses: function () {
    return (this.data.fpHistoryFilters || []).filter(function (item) { return item.checked; }).map(function (item) { return item.status; });
  },

  loadHistory: function () {
    var self = this;
    if (!self._pipelineId || self.data.isTabDetailLoading || self.data.isSaving) return Promise.resolve();
    var requestId = self._historyRequestSeq = (self._historyRequestSeq || 0) + 1;
    if (self._fpHistoryFilterTimer) clearTimeout(self._fpHistoryFilterTimer);
    var pipelineId = self._pipelineId;
    function current() { return !self._disposed && requestId === self._historyRequestSeq && pipelineId === self._pipelineId; }
    self.setData({ isHistoryLoading: true, historyError: '' });
    return requestQuickApplyApi(HISTORY_ENDPOINT, { pipelineId: pipelineId, statuses: self.historyStatuses() }).then(function (result) {
      if (!current()) return;
      if (!result || result.success === false) {
        self.handleRequestFailure(result, '加载 F/P 履历失败');
        throw new Error((result && result.msg) || '加载 F/P 履历失败');
      }
      var history = ((result.data || {}).fpHistory || []).map(normalizeHistoryItem);
      var filtered = self.filterFpHistory(history, self.data.fpHistoryFilters);
      self.setData({ fpHistory: history, historyCount: filtered.length, tabs: buildTabs(filtered.length) });
      runListMotionUpdate(self, { nextItems: filtered, visibleKey: 'filteredFpHistory', timerKey: '_fpHistoryFilterTimer' });
    }).catch(function (error) {
      if (!current() || error.discarded) return;
      self.setData({ fpHistory: [], filteredFpHistory: [], historyCount: 0, tabs: buildTabs(0), historyError: error.message || '加载失败，请重试' });
    }).finally(function () { if (current()) self.setData({ isHistoryLoading: false }); });
  },

  applyPageData: function (payload) {
    var source = payload || {};
    var detail = normalizeDetail(source.detail || source.Detail || {});
    var form = makeFormFromDetail(detail);
    var indices = buildIndices(form);
    var fpHistory = (source.fpHistory || source.FpHistory || []).map(normalizeHistoryItem);
    var filteredFpHistory = this.filterFpHistory(fpHistory, this.data.fpHistoryFilters);
    var detailRows = buildDetailRows(detail);
    this._pipelineId = detail.pipelineId;
    this._sApparatusId = detail.sApparatusId;
    this.setData(Object.assign({}, indices, {
      detail: detail,
      canEdit: source.canEdit === true || source.CanEdit === true,
      historyError: '',
      detailRows: detailRows,
      detailRowGroups: buildDetailRowGroups(detailRows),
      form: form,
      fpMorphRows: buildFpMorphRows(form, indices),
      fpHistory: fpHistory,
      historyCount: filteredFpHistory.length,
      filteredFpHistory: buildVisibleMotionItems(filteredFpHistory),
      ledger: [],
      tabs: buildTabs(filteredFpHistory.length),
      isEditing: false,
      fpModeStageStyle: '',
      fpAnimating: false,
      fpControlsReady: false
    }));
  },

  filterFpHistory: function (list, filters) {
    var enabled = (filters || []).filter(function (item) { return item.checked; }).map(function (item) { return item.key; });
    if (!enabled.length) return list || [];
    return (list || []).filter(function (item) { return enabled.indexOf(item.statusKey) >= 0; });
  },

  onTabTap: function (e) {
    var key = normalizeString(e.currentTarget.dataset.key);
    var index = [TAB_DETAIL, TAB_HISTORY, TAB_LEDGER].indexOf(key);
    if (index < 0 || this.data.isSaving || this.data.isTabDetailLoading) return;
    if (key === TAB_HISTORY) this.loadHistory();
    if (key === this.data.activeTab) return;
    var self = this;
    // 旧页切标签调用 CancelInput：退出编辑但保留尚未保存的输入。
    self.clearFpStageSyncTimers();
    if (self._fpModeTimer) clearTimeout(self._fpModeTimer);
    if (self._fpModeEnterTimer) clearTimeout(self._fpModeEnterTimer);
    self._fpModeSwitching = false;
    self.setData({ activeTabIndex: index, tabContentVisible: false, isEditing: false, fpAnimating: false, fpControlsReady: false, fpModeStageStyle: '' });
    if (self._tabTimer) clearTimeout(self._tabTimer);
    self._tabTimer = setTimeout(function () {
      self._tabTimer = null;
      self.setData({ activeTab: key, tabContentVisible: true });
    }, TAB_TRANSITION_MS);
  },

  toggleFpHistoryFilter: function (e) {
    if (this.data.isSaving || this.data.isTabDetailLoading) return;
    var key = normalizeString(e.currentTarget.dataset.key);
    var filters = (this.data.fpHistoryFilters || []).map(function (item) {
      return item.key === key ? Object.assign({}, item, { checked: !item.checked }) : item;
    });
    this.setData({ fpHistoryFilters: filters });
    return this.loadHistory();
  },

  openFunnelHistory: function (e) {
    if (this.data.isSaving) return;
    var pipelineId = normalizeString(e.currentTarget.dataset.pipelineId);
    if (!pipelineId) return;
    if (this._tabTimer) clearTimeout(this._tabTimer);
    this.setData({ activeTabIndex: 0, activeTab: TAB_DETAIL, tabContentVisible: true });
    return this.loadPageData({ pipelineId: pipelineId, switching: true });
  },

  measureFpModeHeight: function (selector) {
    return new Promise(function (resolve) {
      wx.createSelectorQuery()
        .in(this)
        .select(selector)
        .boundingClientRect(function (rect) {
          resolve(rect && rect.height ? rect.height : 0);
        })
        .exec();
    }.bind(this));
  },

  setFpStageHeight: function (height, transitionMs) {
    var normalizedHeight = Math.max(0, Number(height) || 0);
    var transitionStyle = typeof transitionMs === 'number'
      ? ' transition-duration: ' + Math.max(0, transitionMs) + 'ms;'
      : '';
    this.setData({
      fpModeStageStyle: normalizedHeight > 0 ? 'height: ' + normalizedHeight + 'px;' + transitionStyle : ''
    });
  },

  clearFpStageSyncTimers: function () {
    (this._fpStageSyncTimers || []).forEach(function (timer) {
      clearTimeout(timer);
    });
    this._fpStageSyncTimers = [];
  },

  syncFpStageDuringSwitch: function () {
    var self = this;
    var delay = Math.round(FP_MODE_ANIMATION_MS / 2);
    self.clearFpStageSyncTimers();
    var timer = setTimeout(function () {
      self.measureFpModeHeight('.crm-hospital-morph-layer').then(function (currentHeight) {
        if (!currentHeight) return;
        self.setFpStageHeight(currentHeight, FP_STAGE_SYNC_TRANSITION_MS);
      });
    }, delay);
    self._fpStageSyncTimers.push(timer);
  },

  animateFpModeSwitch: async function (nextEditing, options) {
    var settings = options || {};
    if (this._fpModeSwitching || this.data.fpAnimating || this.data.isEditing === nextEditing) {
      return false;
    }
    this._fpModeSwitching = true;
    if (this._fpModeTimer) {
      clearTimeout(this._fpModeTimer);
      this._fpModeTimer = null;
    }
    if (this._fpModeEnterTimer) {
      clearTimeout(this._fpModeEnterTimer);
      this._fpModeEnterTimer = null;
    }
    if (this._fpHeightReleaseTimer) {
      clearTimeout(this._fpHeightReleaseTimer);
      this._fpHeightReleaseTimer = null;
    }
    this.clearFpStageSyncTimers();
    var fromHeight = nextEditing ? await this.measureFpModeHeight('.crm-hospital-morph-layer') : 0;
    if (nextEditing) {
      this.setFpStageHeight(fromHeight, 0);
    } else {
      this.setData({ fpModeStageStyle: '' });
    }
    this.setData(Object.assign({
      isEditing: nextEditing,
      fpAnimating: true,
      fpControlsReady: nextEditing
    }, settings.beforeEnterData || {}));
    if (nextEditing) {
      this._fpModeEnterTimer = setTimeout(function () {
        this._fpModeEnterTimer = null;
        this.measureFpModeHeight('.crm-hospital-morph-layer').then(function (toHeight) {
          var stageTransitionMs = Math.max(0, FP_MODE_ANIMATION_MS - FP_HEIGHT_MEASURE_DELAY_MS);
          this.setFpStageHeight(toHeight || fromHeight, stageTransitionMs);
          this.syncFpStageDuringSwitch();
        }.bind(this));
      }.bind(this), FP_HEIGHT_MEASURE_DELAY_MS);
    }
    this._fpModeTimer = setTimeout(function () {
      this._fpModeTimer = null;
      this.clearFpStageSyncTimers();
      var finishSwitch = function () {
        this.setData({
          fpAnimating: false,
          fpControlsReady: nextEditing
        });
        this._fpHeightReleaseTimer = setTimeout(function () {
          this._fpHeightReleaseTimer = null;
          this.setData({ fpModeStageStyle: '' });
        }.bind(this), FP_HEIGHT_RELEASE_DELAY_MS);
        this._fpModeSwitching = false;
      }.bind(this);
      if (!nextEditing) {
        finishSwitch();
        return;
      }
      this.measureFpModeHeight('.crm-hospital-morph-layer').then(function (finalHeight) {
        this.setFpStageHeight(finalHeight || 0, FP_STAGE_SYNC_TRANSITION_MS);
      }.bind(this));
      finishSwitch();
    }.bind(this), FP_MODE_ANIMATION_MS);
    return true;
  },

  startEdit: function () {
    if (this.data.isSaving || this.data.fpAnimating || this.data.isLoading || this.data.isTabDetailLoading) return;
    if (!this.data.canEdit) {
      wx.showToast({ title: '只有申请者本人或者经理及文员有权限修改', icon: 'none' });
      return;
    }
    this.animateFpModeSwitch(true);
  },

  cancelEdit: function () {
    if (this.data.isSaving) return;
    // 与旧 CancelInput 一致：只退出编辑，重新编辑仍可继续尚未保存的输入。
    this.animateFpModeSwitch(false);
  },

  clearDate: function (e) {
    if (!this.data.isEditing || this.data.isSaving) return;
    var field = normalizeString(e.currentTarget.dataset.field);
    if (['startDate', 'endDate', 'targetMonth'].indexOf(field) < 0) return;
    this.onInput({ currentTarget: { dataset: { field: field } }, detail: { value: '' } });
  },

  onInput: function (e) {
    var field = normalizeString(e.currentTarget.dataset.field);
    if (!field) return;
    // textarea 不可 trim：否则回车产生的尾部 \n 会被吃掉，表现为无法换行
    var fieldDef = FIELD_DEFS.find(function (item) { return item.key === field; });
    var raw = e.detail && e.detail.value;
    var value = fieldDef && fieldDef.type === 'textarea'
      ? String(raw == null ? '' : raw)
      : normalizeString(raw);
    var form = Object.assign({}, this.data.form || {});
    form[field] = value;
    this.setData({
      form: form,
      fpMorphRows: buildFpMorphRows(form, this.data)
    });
  },

  onDateChange: function (e) {
    var field = normalizeString(e.currentTarget.dataset.field);
    if (!field) return;
    var form = Object.assign({}, this.data.form || {});
    form[field] = field === 'targetMonth' ? normalizeMonth(e.detail.value) : normalizeDate(e.detail.value);
    this.setData({
      form: form,
      fpMorphRows: buildFpMorphRows(form, this.data)
    });
  },

  onPickerChange: function (e) {
    var field = normalizeString(e.currentTarget.dataset.field);
    var def = FIELD_DEFS.find(function (item) { return item.key === field; });
    if (!def || !def.options) return;
    var index = Number(e.detail.value) || 0;
    var form = Object.assign({}, this.data.form || {});
    var nextState = {};
    form[field] = optionValue(def.options, index);
    if (field === 'status' && !requiresReason(form.status)) { form.reason = ''; nextState.reasonIndex = 0; }
    nextState[def.indexKey] = index;
    nextState.form = form;
    nextState.fpMorphRows = buildFpMorphRows(form, Object.assign({}, this.data, nextState));
    this.setData(nextState);
  },

  saveDetail: function () {
    var self = this;
    if (self.data.isSaving || self.data.isLoading || self.data.isTabDetailLoading || !self.data.isEditing) return;
    if (!self.data.canEdit) { wx.showToast({ title: '无权限修改该 F/P', icon: 'none' }); return; }
    var form = Object.assign({}, self.data.form || {});
    var errorMessage = validateForm(form);
    if (errorMessage) { wx.showModal({ title: '请完善 F/P 信息', content: errorMessage, showCancel: false }); return; }
    var identity = { pipelineId: self._pipelineId, sApparatusId: self._sApparatusId };
    // 确认框打开即锁定当前表单，避免重复提交或在确认期间切换到其他记录。
    self.setData({ isSaving: true });
    return showSaveConfirm().then(function (confirmed) {
      if (!confirmed || self._disposed) return;
      return requestQuickApplyApi(SAVE_ENDPOINT, Object.assign(identity, buildSavePayload(form)));
    }).then(function (result) {
      if (!result || self._disposed) return;
      if (result.success === false) { self.handleRequestFailure(result, TEXTS.saveFailed); return; }
      wx.showToast({ title: TEXTS.saveSuccess, icon: 'success' });
      return self.loadPageData();
    }).catch(function (error) {
      if (!self._disposed && !error.discarded) wx.showToast({ title: error.message || TEXTS.saveFailed, icon: 'none' });
    }).finally(function () { if (!self._disposed) self.setData({ isSaving: false }); });
  },

  goBack: function () {
    var pages = getCurrentPages();
    if (Array.isArray(pages) && pages.length > 1) {
      wx.navigateBack({ delta: 1 });
      return;
    }
    wx.reLaunch({ url: LIST_PAGE });
  },

  noop: function () {}
}, {"title":"F/P详情","customNavigation":true}));
