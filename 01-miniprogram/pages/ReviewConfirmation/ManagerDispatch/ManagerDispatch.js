const historyPaging = require('../history-pagination');
const identity = require('../../../utils/identity');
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
const REPORT_DETAIL_PAGE = '/pages/Home/BlackboardPending/ReportDetail/ReportDetail';
const VISIT_PLAN_DETAIL_PAGE = '/pages/Home/BlackboardPending/VisitPlanDetail/VisitPlanDetail';
const CHARGES_DETAIL_PAGE = '/pages/FinanceManagement/ChargesDetail/ChargesDetail';
const MAINTAIN_DETAIL_PAGE = '/pages/Dispatch/MaintainDetail/MaintainDetail';
const ENTER_DELAY_MS = 80;
const LIST_PAGE_SIZE = 20;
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
const SKELETON_ROWS = [0, 1, 2];
const REQUEST_ENDPOINTS = {
  list: '/api/ReviewConfirmation/GetManagerDispatchList',
  detail: '/api/ReviewConfirmation/GetManagerDispatchDetail',
  history: '/api/ReviewConfirmation/GetManagerDispatchHistory',
  charges: '/api/ReviewConfirmation/GetManagerDispatchChargesHistory',
  near: '/api/ReviewConfirmation/GetManagerDispatchNearMaintains',
  refNo: '/api/ReviewConfirmation/CreateDispatchRefNo',
  departments: '/api/ReviewConfirmation/GetDepartments',
  workers: '/api/ReviewConfirmation/GetWorkersByArea',
  validateWorker: '/api/ReviewConfirmation/ValidateWorkerOpenDispatch',
  financeOptions: '/api/ReviewConfirmation/GetReviewFinanceProjectOptions',
  save: '/api/ReviewConfirmation/SaveManagerDispatch'
};
const DETAIL_TABS = [
  { key: 'dispatch', label: '\u6d3e\u5de5' },
  { key: 'history', label: '\u5c65\u5386' },
  { key: 'charges', label: '\u8d39\u7528' },
  { key: 'near', label: '\u90bb\u8fd1' }
];
const DISPATCH_TYPE_FILTERS = [
  { key: 'repair', label: '\u7ef4\u4fee', prefixes: ['TQA', 'TQC', 'TQP', 'TQX', 'TQU', 'TQS'], checked: true },
  { key: 'maintenance', label: '\u70b9\u68c0', prefixes: ['TQD'], checked: true },
  { key: 'install', label: '\u5b89\u88c5', prefixes: ['TQI'], checked: true },
  { key: 'visit', label: '\u5de1\u8bbf', prefixes: ['TQV'], checked: true },
  { key: 'other', label: '\u5176\u5b83', prefixes: ['TQR'], checked: true }
];
const RESULT_OPTIONS = [
  '请选择',
  '正常派工',
  '延迟派工',
  '收购设备',
  '部品销售(不派工)',
  '订购部品(暂不派工)',
  '保修赠送(不派工)',
  '不派工'
];
// 财务项目说明，内容对齐旧页面 XMselect 的 popover 文案
const FINANCE_PROJECT_HELP_TEXT = [
  '0101：佳能有偿——我们自己维修的佳能有偿维修业务',
  '0102：佳能保修——我们自己维修的佳能保修业务',
  '0201：豪洛捷有偿——我们自己维修的豪洛捷有偿维修业务',
  '0202：豪洛捷保修——我们自主维修的豪洛捷保修业务',
  '0203：豪洛捷召回——豪洛捷设备召回业务',
  '0301：飞利浦商务——从飞利浦进单的飞利浦维保代理业务',
  '0401：科医人商务——科医人代理业务',
  '0501：销售——所有产品销售，球管销售，纯商务的维保销售（飞利浦除外）',
  '0601：其他品牌有偿——除佳能、豪洛捷外其他品牌的维修业务，包括不从飞利浦进单的维修业务',
  '0602：其他品牌保修——除佳能、豪洛捷外其他品牌的保修业务，包括不从飞利浦进单的保修业务',
  '0701：巡访佳能——佳能业务的商务拜访',
  '0702：巡访豪洛捷——豪洛捷业务的商务拜访',
  '0703：巡访飞利浦——飞利浦商务的商务拜访',
  '0704：巡访科医人——科医人业务的商务拜访',
  '0705：巡访销售——销售业务的商务拜访',
  '0706：巡访其他——其他品牌维保业务的商务拜访',
  '0901：其他——无明确用户的等'
].join('\n');
const TEXTS = {
  pageTitle: '维修派工',
  sectionTitle: '待维修派工案件',
  countPrefix: '共 ',
  countSuffix: ' 条待处理案件',
  emptyTitle: '暂无待维修派工案件',
  emptySubtitle: '请稍后下拉重新加载',
  loadFailed: '加载维修派工列表失败',
  loadingMore: '加载中...',
  noMore: '没有更多了',
  retryHint: '加载失败，请检查网络后重试',
  retryRefresh: '重试刷新',
  retrying: '正在加载…',
  detailFailed: '加载派工详情失败',
  departmentFailed: '加载部门列表失败',
  workerFailed: '加载工程师列表失败',
  saveFailed: '提交派工失败',
  validateFailed: '校验工程师派工状态失败',
  refNoFailed: '生成派工单号失败',
  financeProjectFailed: '加载财务项目失败',
  bindRequired: '请先绑定员工账号',
  missingDetail: '请先选择要派工的案件',
  invalidDispatchResult: '请选择处理结果',
  invalidDispatchDate: '请选择派工日期',
  invalidArea: '请选择派工区域',
  invalidWorker: '请选择派工工程师',
  invalidRefNo: '请先生成派工单号',
  invalidXmCode: '未匹配到项目代码，暂不能提交',
  invalidAdviceHours: '请输入有效的建议工时',
  saveSuccess: '派工提交成功',
  saveConfirmTitle: '确认保存',
  saveConfirmContent: '确实要保存吗？',
  popupTitle: '派工详情',
  popupSubtitle: '请确认案件信息后完成派工',
  basicInfoTitle: '基本信息',
  faultInfoTitle: '故障与专家建议',
  formTitle: '派工表单',
  customerLabel: '用户',
  ccNoLabel: 'CCNo',
  modelLabel: '设备',
  acceptTimeLabel: '受付时间',
  areaLabel: '区域',
  submitLabel: '提交派工',
  closeLabel: '取消',
  detailLoading: '详情加载中…',
  resultLabel: '处理结果',
  refNoLabel: '派工单号',
  dispatchDateLabel: '派工日期',
  hourLabel: '经理建议工时',
  xmCodeLabel: '财务项目',
  xmCodePlaceholder: '请选择财务项目',
  xmCodeHelpLabel: '查看说明',
  xmCodeAutoMatchedHint: '已按设备自动匹配，可手动修改',
  xmCodeMissingHint: '未匹配到项目代码，请先检查设备档案',
  departmentLabel: '区域',
  workerLabel: '工程师',
  remarksLabel: '派工备注',
  remarksPlaceholder: '请填写派工说明或补充信息',
  emptyValue: DEFAULT_EMPTY_TEXT
};
const DETAIL_FIELDS = [
  { label: '用户', key: 'CustomerName' },
  { label: 'CCNo', key: 'CCNo' },
  { label: '设备型号', key: 'ApparatusModel' },
  { label: '受付人', key: '受付人' },
  { label: '受付时间', key: '受付时间1' },
  { label: '联系人姓名', key: '联系人姓名' },
  { label: '联系人职务', key: '联系人职务' },
  { label: '联系人电话', key: '联系人电话' },
  { label: '区域', key: 'Area' },
  { label: 'BU', key: 'BU' },
  { label: '机型系列', key: 'ModelSeries' },
  { label: 'Region', key: 'Region' },
  { label: 'City', key: 'City' },
  { label: '营业担当', key: 'PersonInChargeSales' },
  { label: 'SWO', key: 'SWO' },
  { label: '派单日期', key: '派单日期1' },
  { label: '保修类型', key: '保修类型' },
  { label: 'faultdate', key: 'faultdate' },
  { label: '故障级别', key: '故障级别' },
  { label: '故障大类', key: '故障大类' },
  { label: '故障小类', key: '故障小类' },
  { label: '处理结果', key: '处理结果' },
  { label: '受付专家', key: '受付专家' },
  { label: 'faultproperties', key: 'faultproperties' },
  { label: '\u6848\u4ef6\u6027\u8d28', key: '案件性质' },
  { label: '标准工时', key: '标准工时' },
  { label: '在线专家建议标准工时', key: '在线专家建议标准工时' },
  { label: '报修工程师', key: '报修工程师' },
  { label: 'OriRefNo', key: 'OriRefNo' }
];
const LONG_TEXT_FIELDS = [
  { label: '故障描述', key: 'faultdescribe' },
  { label: '专家建议', key: 'expertadvice' },
  { label: '备注', key: 'remarks' }
];
const REPAIR_INFO_ROW_GROUPS = [
  [
    { label: '\u7ef4\u4fee\u7c7b\u578b', key: '\u4fdd\u4fee\u7c7b\u578b' },
    { label: '\u4e1a\u52a1\u5458', key: 'PersonInChargeSales' }
  ],
  [
    { label: '\u7701\u4efd', key: 'Region' },
    { label: '\u57ce\u5e02', key: 'City' }
  ],
  [
    { label: '\u53d7\u4ed8\u65f6\u95f4', key: '\u53d7\u4ed8\u65f6\u95f41' },
    { label: '\u6545\u969c\u65e5\u671f', key: 'faultdate' }
  ],
  [
    { label: '\u6545\u969c\u7ea7\u522b', key: '\u6545\u969c\u7ea7\u522b' },
    { label: '\u53d7\u4ed8\u4eba', key: '\u53d7\u4ed8\u4eba' }
  ],
  [{ label: '\u6545\u969c\u5927\u7c7b', key: '\u6545\u969c\u5927\u7c7b' }],
  [{ label: '\u6545\u969c\u5c0f\u7c7b', key: '\u6545\u969c\u5c0f\u7c7b' }],
  [{ label: '\u6545\u969c\u63cf\u8ff0', key: 'faultdescribe' }],
  [{ label: '\u4e13\u5bb6\u5efa\u8bae', key: 'expertadvice' }],
  [
    { label: '\u5904\u7406\u7ed3\u679c', key: '\u5904\u7406\u7ed3\u679c' },
    { label: '\u5728\u7ebf\u4e13\u5bb6', key: '\u53d7\u4ed8\u4e13\u5bb6' }
  ],
  [
    { label: '\u6848\u4ef6\u6027\u8d28', key: '\u6848\u4ef6\u6027\u8d28' },
    { label: '\u6545\u969c\u6027\u8d28', key: 'faultproperties' }
  ],
  [
    { label: '\u62a5\u4fee\u6765\u6e90', key: '\u62a5\u4fee\u5de5\u7a0b\u5e08' },
    { label: '\u8054\u7cfb\u4eba', key: '\u8054\u7cfb\u4eba\u59d3\u540d' }
  ],
  [
    { label: '\u8054\u7cfb\u4eba\u804c\u52a1', key: '\u8054\u7cfb\u4eba\u804c\u52a1' },
    { label: '\u8054\u7cfb\u4eba\u7535\u8bdd', key: '\u8054\u7cfb\u4eba\u7535\u8bdd' }
  ],
  [
    { label: 'Philips SWO', key: 'SWO' },
    { label: '\u6d3e\u5355\u65e5\u671f', key: '\u6d3e\u5355\u65e5\u671f1' }
  ]
];

function getTodayText() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function buildListCard(item, index) {
  const customerName = formatFieldValue(item.CustomerName || item.customerName);
  const ccNo = formatFieldValue(item.CCNo || item.ccNo);
  const apparatusModel = formatFieldValue(item.ApparatusModel || item.apparatusModel);
  const acceptTime = formatFieldValue(item['受付时间1'] || item.AcceptTimeText || item.acceptTimeText);
  const apparatusId = normalizeString(item.SApparatusID || item.sApparatusID);

  return {
    id: normalizeString(item.CCNo || item.ccNo || `manager-dispatch-${index + 1}`),
    badgeText: String(index + 1).padStart(2, '0'),
    customerName,
    ccNo,
    apparatusModel,
    acceptTime,
    apparatusId,
    raw: item,
    accentStyle: 'background: linear-gradient(180deg, #3B82F6 0%, #60A5FA 100%);',
    pillStyle: 'background: rgba(59, 130, 246, 0.16); color: #1D4ED8;'
  };
}

function buildDetailRows(detail) {
  return DETAIL_FIELDS
    .map((item) => ({
      label: item.label,
      value: formatFieldValue(detail[item.key])
    }))
    .filter((item) => item.value !== DEFAULT_EMPTY_TEXT);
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

function buildLongTextRows(detail) {
  return LONG_TEXT_FIELDS
    .map((item) => ({
      label: item.label,
      value: formatFieldValue(detail[item.key])
    }))
    .filter((item) => item.value !== DEFAULT_EMPTY_TEXT);
}

function buildRepairInfoRowPairs(detail) {
  return REPAIR_INFO_ROW_GROUPS.map((group, index) => {
    const left = {
      label: group[0].label,
      value: formatFieldValue(detail[group[0].key])
    };
    const right = group[1]
      ? {
          label: group[1].label,
          value: formatFieldValue(detail[group[1].key])
        }
      : null;

    return {
      id: `repair-info-${index}`,
      left,
      right,
      single: !right
    };
  });
}

function buildDepartmentOptions(list) {
  const source = Array.isArray(list) ? list : [];
  const options = source.map((item, index) => {
    const area = normalizeString(item.Area || item.area || item.Department || item.department || item.Name || item.name);
    const bu = normalizeString(item.BU || item.bu);
    const label = area || bu || `区域${index + 1}`;
    return {
      label: bu ? `${label} / ${bu}` : label,
      value: area || label,
      raw: item
    };
  }).filter((item) => item.value);

  if (!options.length) {
    return [{ label: '暂无区域', value: '', raw: null }];
  }

  return options;
}

function buildWorkerOptions(list) {
  const source = Array.isArray(list) ? list : [];
  const options = source.map((item, index) => {
    const login = normalizeString(item.login1 || item.Login1 || item.Login || item.login || item.UserLogin);
    const name = normalizeString(item.DispatchWorker || item.WorkerName || item.Name || item.name || item.workerName);
    const label = name && login ? `${name}（${login}）` : (name || login || `工程师${index + 1}`);
    return {
      label,
      value: name || login,
      login,
      raw: item
    };
  }).filter((item) => item.value || item.login);

  if (!options.length) {
    return [{ label: '暂无工程师', value: '', login: '', raw: null }];
  }

  return options;
}

function createFinanceProjectPlaceholder() {
  return { label: TEXTS.xmCodePlaceholder, value: '', raw: null };
}

function buildFinanceProjectOptions(list, currentValue) {
  const source = Array.isArray(list) ? list : [];
  const options = [createFinanceProjectPlaceholder()];
  const seen = new Set(['']);

  source.forEach((item, index) => {
    const label = getText(item, ['label', 'Label', 'name', 'Name', 'ProjectName', 'projectName', 'FinanceProjectName', 'financeProjectName', 'fpxm_name']);
    const value = getText(item, ['value', 'Value', 'code', 'Code', 'ProjectCode', 'projectCode', 'FinanceProjectCode', 'financeProjectCode', 'FinanceProject', 'financeProject']) || label;
    const safeValue = normalizeString(value);
    if (!safeValue || seen.has(safeValue)) {
      return;
    }

    seen.add(safeValue);
    options.push({
      label: formatFieldValue(label || value || `财务项目${index + 1}`),
      value: safeValue,
      raw: item
    });
  });

  const normalizedCurrent = normalizeString(currentValue);
  if (normalizedCurrent && !seen.has(normalizedCurrent)) {
    options.splice(1, 0, {
      label: normalizedCurrent,
      value: normalizedCurrent,
      raw: null
    });
  }

  return options;
}

function resolveFinanceProjectIndex(options, value) {
  const normalized = normalizeString(value);
  if (!normalized) {
    return 0;
  }

  const index = (options || []).findIndex((item) => {
    const optionValue = normalizeString(item && item.value);
    const optionLabel = normalizeString(item && item.label);
    return optionValue === normalized || optionLabel === normalized;
  });

  return index >= 0 ? index : 0;
}

function getFinanceProjectLabel(options, value) {
  const index = resolveFinanceProjectIndex(options, value);
  const option = (options || [])[index] || null;
  return normalizeString(option && option.value) ? formatFieldValue((option && option.label) || (option && option.value)) : '';
}

function cloneFormData(formData) {
  return Object.assign({}, formData || {});
}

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

function readDispatchDetailFields(detailInfo) {
  return {
    bu: getText(detailInfo, ['BU', 'bu']),
    oriRefNo: getText(detailInfo, ['OriRefNo', 'oriRefNo']),
    repairSource: getText(detailInfo, ['RepairSource', 'repairSource', '报修工程师']) || '在线支持',
    modelSeries: getText(detailInfo, ['ModelSeries', 'modelSeries'])
  };
}

function buildSavePayload(formData, detailInfo, activeCard) {
  const detailFields = readDispatchDetailFields(detailInfo);
  return {
    RefNo: normalizeString(formData.RefNo),
    CCNo: normalizeString(activeCard.ccNo || getText(detailInfo, ['CCNo', 'ccNo'])),
    SApparatusID: normalizeString(getText(detailInfo, ['SApparatusID', 'sApparatusID']) || activeCard.apparatusId),
    Area: normalizeString(getText(detailInfo, ['Area', 'area']) || formData.DispatchArea),
    BU: detailFields.bu,
    OriRefNo: detailFields.oriRefNo,
    ModelSeries: detailFields.modelSeries,
    RepairSource: detailFields.repairSource,
    xmCode: normalizeString(formData.xmCode),
    DispatchResult: normalizeString(formData.DispatchResult),
    DispatchDate: normalizeString(formData.DispatchDate),
    AdviceWorkHours: normalizeString(formData.AdviceWorkHours),
    DispatchWorker: normalizeString(formData.DispatchWorker),
    DispatchRemarks: normalizeString(formData.DispatchRemarks),
    DispatchWorker_login: normalizeString(formData.DispatchWorker_login)
  };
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

function buildDetailTabBadges(historyItems, chargeItems, nearItems) {
  return {
    history: String((historyItems || []).length),
    charges: String((chargeItems || []).length),
    near: String((nearItems || []).length)
  };
}

function cloneDispatchFilters(previousFilters) {
  const checkedMap = {};
  (previousFilters || []).forEach((item) => {
    checkedMap[item.key] = item.checked !== false;
  });
  return DISPATCH_TYPE_FILTERS.map((item) => Object.assign({}, item, {
    checked: Object.prototype.hasOwnProperty.call(checkedMap, item.key) ? checkedMap[item.key] : item.checked
  }));
}

function resolveHistoryType(refNo) {
  const prefix = normalizeString(refNo).substring(0, 3).toUpperCase();
  const matched = DISPATCH_TYPE_FILTERS.find((item) => item.prefixes.indexOf(prefix) >= 0);
  return matched ? matched.key : 'repair';
}

function filterHistoryItems(items, filters) {
  const enabled = {};
  (filters || []).forEach((item) => {
    if (item.checked !== false) {
      enabled[item.key] = true;
    }
  });
  return (items || []).filter((item) => enabled[item.typeKey]);
}

// 履历结果文本对齐旧 Sethtml：按 SolvedStatus 派生 已解决/观察中/未解决/未知
function resolveHistoryResultText(solvedStatus) {
  const status = normalizeString(solvedStatus);
  if (status.indexOf('已') !== -1) {
    return '已解决';
  }
  if (status.indexOf('中') !== -1) {
    return '观察中';
  }
  if (status.indexOf('未') !== -1) {
    return '未解决';
  }
  return '未知';
}

function buildHistoryItems(list) {
  return unwrapList(list).map((item, index) => {
    const refNo = getText(item, ['RefNo', 'RefNo1', 'refNo']) || `history-${index + 1}`;
    const requester = getText(item, ['RequesterBy', 'requesterBy']);
    const dispatchDate = getText(item, ['DispatchDate1', 'DispatchDate', 'dispatchDate']);
    const solvedDate = getText(item, ['SolvedDate1', 'SolvedDate', 'solvedDate']);
    const startDate = getText(item, ['\u51fa\u53d1', 'StartDate', 'StartDate1', 'startDate']);
    const endDate = getText(item, ['\u5230\u8fbe', 'EndDate', 'EndDate1', 'endDate']);
    const closeDate = getText(item, ['\u6280\u672f\u5173\u95ed\u65f6\u95f4', 'TechnicalCloseDate', 'technicalCloseDate']);
    const result = resolveHistoryResultText(getText(item, ['SolvedStatus', 'solvedStatus']));
    const description = getText(item, ['Description1', 'Description', 'description']);
    const typeKey = resolveHistoryType(refNo);
    return {
      id: getText(item, ['Id', 'ID', 'id']) || refNo,
      refNo,
      visitPlanId: getText(item, ['VisitPlanId', 'visitPlanId']),
      typeKey,
      titleText: requester || refNo,
      metaText: requester ? refNo : '',
      title: [requester, refNo].filter(Boolean).join('----') || refNo,
      rows: [
        { label: '\u65f6\u95f4', value: [dispatchDate, solvedDate].filter(Boolean).join('\uff0c') },
        { label: '\u884c\u7a0b', value: [startDate, endDate].filter(Boolean).join('~') },
        { label: '\u7ed3\u679c', value: [result, closeDate].filter(Boolean).join('\uff0c') },
        { label: '\u63cf\u8ff0', value: description }
      ].map((row) => ({ label: row.label, value: formatFieldValue(row.value) })).filter((row) => row.value !== DEFAULT_EMPTY_TEXT)
    };
  });
}

function formatMoney(value) {
  const numberValue = Number(value);
  return Number.isFinite(numberValue) ? numberValue : 0;
}

function normalizeTitleParts(items) {
  return (items || []).map((item) => {
    if (!item || item.titleText || item.metaText) {
      return item;
    }
    const title = normalizeString(item.title);
    const parts = title.split('----');
    if (parts.length < 2) {
      return item;
    }
    return Object.assign({}, item, {
      titleText: parts[0],
      metaText: parts.slice(1).join('----')
    });
  });
}

// 旧系统 bit 列经接口返回布尔值，兼容 'True'/'true'/'1' 等历史形态
function isLegacyTrueFlag(value) {
  if (value === true || value === 1) {
    return true;
  }
  const text = normalizeString(value).toLowerCase();
  return text === 'true' || text === '1';
}

// 旧费用履历确认日期：空或含 1905 视为未确认，否则取前 10 位日期
function formatChargeConfirmDate(value) {
  const text = normalizeString(value);
  if (!text || text.indexOf('1905') !== -1) {
    return '未确认';
  }
  return text.substring(0, 10);
}

// 弹窗头部上次收费警告，对齐旧 GetDispatchChargesList 的 lastone/lasttwo 逻辑
function buildLastChargesWarning(list) {
  let warning = '';
  unwrapList(list).forEach((item, index) => {
    if (index > 1) {
      return;
    }
    const serviceType = normalizeString(item.ServiceType || item.serviceType);
    if (serviceType.indexOf('Contract') !== -1) {
      return;
    }
    const total = formatMoney(item.ManHourFee || item.manHourFee)
      + formatMoney(item.PartsFee || item.partsFee)
      + formatMoney(item.TravelFee || item.travelFee)
      + formatMoney(item.OtherFee || item.otherFee);
    if (total !== 0) {
      return;
    }
    const imported = isLegacyTrueFlag(item.JdeImported || item.JDEImport || item.jdeImported);
    const hasCharge = isLegacyTrueFlag(item.ChargeSource || item.ShouFeiDan || item.chargeSource);
    let reason = '未提交！';
    if (imported) {
      reason = hasCharge ? '费用为0！' : '未收费！';
    }
    warning += index === 0 ? `该设备上次维修为有偿，${reason}` : `该设备上上次维修为有偿，${reason}`;
  });
  return warning;
}

function buildChargeItems(list) {
  return unwrapList(list).map((item, index) => {
    const total = formatMoney(item.ManHourFee || item.manHourFee)
      + formatMoney(item.PartsFee || item.partsFee)
      + formatMoney(item.TravelFee || item.travelFee)
      + formatMoney(item.OtherFee || item.otherFee);
    const imported = isLegacyTrueFlag(item.JdeImported || item.JDEImport || item.jdeImported);
    const hasCharge = isLegacyTrueFlag(item.ChargeSource || item.ShouFeiDan || item.chargeSource);
    const refNo = getText(item, ['RefNo', 'refNo']) || `charges-${index + 1}`;
    const amountText = imported
      ? (hasCharge ? `${total}元` : '无收费')
      : '未提交';
    const personInCharge = getText(item, ['PersonInCharge', 'personInCharge']);
    const invoiceText = isLegacyTrueFlag(item.InvoiceFlag || item.fapiao) ? '已申请发票' : '未申请发票';
    // 行结构对齐旧费用卡片：未提交只显示维修状态；已提交未收费只显示区域确认；已收费显示区域/财务确认与发票状态
    const rows = [
      { label: '维修状态', value: getText(item, ['ServiceType', 'serviceType']) }
    ];
    if (imported) {
      rows.push({ label: '提交', value: [getText(item, ['JdeImportPerson', 'JDEImportPerson']), getText(item, ['JdeImportDate', 'JDEImportDate'])].filter(Boolean).join('，') });
      if (hasCharge) {
        rows.push({ label: '确认', value: `区域:${formatChargeConfirmDate(getText(item, ['ConfirmDate', '确认日期']))}，财务:${formatChargeConfirmDate(getText(item, ['FinanceConfirmDate', 'Finance_confirm_date']))}` });
        rows.push({ label: '责任', value: personInCharge ? `${personInCharge}，${invoiceText}；` : `${invoiceText}；` });
      } else {
        rows.push({ label: '确认', value: formatChargeConfirmDate(getText(item, ['ConfirmDate', '确认日期'])) });
      }
    }
    const note = getText(item, ['Note', 'Note1', 'note']);
    if (note) {
      rows.push({ label: '备注', value: note });
    }
    return {
      id: getText(item, ['Id', 'ID', 'id']) || refNo,
      refNo,
      titleText: refNo,
      metaText: amountText,
      title: `${refNo}----${amountText}`,
      rows: rows.map((row) => ({ label: row.label, value: formatFieldValue(row.value) })).filter((row) => row.value !== DEFAULT_EMPTY_TEXT)
    };
  });
}

function buildNearItems(list) {
  return unwrapList(list).map((item, index) => {
    const refNo = getText(item, ['RefNo', 'refNo']) || `near-${index + 1}`;
    const contractNo = getText(item, ['ContractNo', 'contractNo']);
    return {
      id: refNo,
      refNo,
      titleText: refNo,
      metaText: contractNo,
      title: [refNo, contractNo].filter(Boolean).join('----') || refNo,
      rows: [
        { label: '\u7528\u6237', value: getText(item, ['CustomerName', 'customerName']) },
        { label: '\u8bbe\u5907', value: getText(item, ['ApparatusModel', 'apparatusModel']) },
        { label: '\u8ba1\u5212', value: [getText(item, ['ReceiveDate1', 'ReceiveDate']), getText(item, ['TimeSpan', 'timeSpan'])].filter(Boolean).join('\uff0c') },
        { label: '\u6d3e\u5de5', value: [getText(item, ['\u6d3e\u5de5\u5de5\u7a0b\u5e08', 'DispatchWorker']), getText(item, ['\u6d3e\u5de5\u65f6\u95f41', 'DispatchTime'])].filter(Boolean).join('\uff0c') }
      ].map((row) => ({ label: row.label, value: formatFieldValue(row.value) })).filter((row) => row.value !== DEFAULT_EMPTY_TEXT)
    };
  });
}

function dispatchResultNeedsRefNo(dispatchResult) {
  const value = normalizeString(dispatchResult);
  return !!value && value !== '延迟派工' && value !== '不派工';
}

function canUseManagerDispatch() {
  const authority = normalizeString(identity.getAuthority());
  return authority.indexOf('M') >= 0 || authority.indexOf('TP') >= 0;
}

function isValidAdviceWorkHours(value) {
  const text = normalizeString(value);
  if (!text) {
    return false;
  }

  if (!/^\d+(\.\d{1,2})?$/.test(text)) {
    return false;
  }

  const numberValue = Number(text);
  return Number.isFinite(numberValue) && numberValue > 0 && numberValue <= 999;
}

function buildInitialFormData() {
  return {
    DispatchResult: '',
    RefNo: '',
    DispatchDate: getTodayText(),
    AdviceWorkHours: '',
    xmCode: '',
    DispatchArea: '',
    DispatchWorker: '',
    DispatchWorker_login: '',
    DispatchRemarks: ''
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
    detailTabs: DETAIL_TABS,
    resultOptions: RESULT_OPTIONS,
    skeletonRows: SKELETON_ROWS,
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    pageLockStyle: '',
    pageContentLockStyle: '',
    isEntered: false,
    isLoading: false,
    isLoadingMore: false,
    hasLoaded: false,
    hasMore: false,
    hasListError: false,
    listLoadState: 'hidden',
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
    detailInfo: {},
    popupCaseTitle: '',
    popupCustomerName: '',
    popupApparatusModel: '',
    lastChargesText: '',
    standardWorkHours: DEFAULT_EMPTY_TEXT,
    onlineWorkHours: DEFAULT_EMPTY_TEXT,
    detailRows: [],
    detailRowPairs: [],
    longTextRows: [],
    repairInfoRowPairs: [],
    detailTab: 'dispatch',
    detailTabIndex: 0,
    detailTabContentVisible: true,
    detailTabBadges: buildDetailTabBadges([], [], []),
    dispatchTypeFilters: cloneDispatchFilters(),
    historyItems: [],
    visibleHistoryItems: [],
    chargeItems: [],
    nearItems: [],
    departmentOptions: [],
    workerOptions: [],
    financeProjectOptions: [createFinanceProjectPlaceholder()],
    financeProjectIndex: 0,
    selectedFinanceProjectLabel: '',
    departmentIndex: -1,
    workerIndex: -1,
    resultIndex: 0,
    workerNotice: '',
    formData: buildInitialFormData()
  },

  async onLoad() {
    try { if (!(await auth.ensureAuthorization({ isCurrent: () => !this._disposed }))) return; }
    catch (error) { wx.showToast({ title: error.message || '权限加载失败', icon: 'none' }); return; }
    this.syncNavLayout();
    this.loadList();
    this.loadDepartments();
    this.loadFinanceProjects();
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

    if (this._detailTabTimer) {
      clearTimeout(this._detailTabTimer);
      this._detailTabTimer = null;
    }

    this.clearPopupTimers();
  },

  syncNavLayout() {
    const navLayout = getNavLayout();
    const nextData = {};
    [
      'topNavShellStyle',
      'topNavRowStyle',
      'topNavSideStyle',
      'topNavTitleWrapStyle',
      'topNavPlaceholderStyle'
    ].forEach((key) => {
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
      popupCaseTitle: '',
      popupCustomerName: '',
      popupApparatusModel: '',
      lastChargesText: '',
      standardWorkHours: DEFAULT_EMPTY_TEXT,
      onlineWorkHours: DEFAULT_EMPTY_TEXT,
      detailRows: [],
      detailRowPairs: [],
      longTextRows: [],
      repairInfoRowPairs: [],
      detailTab: 'dispatch',
      detailTabIndex: 0,
      detailTabContentVisible: true,
      detailTabBadges: buildDetailTabBadges([], [], []),
      dispatchTypeFilters: cloneDispatchFilters(),
      historyItems: [],
      visibleHistoryItems: [],
      chargeItems: [],
      nearItems: [],
      workerOptions: [],
      workerIndex: -1,
      resultIndex: 0,
      workerNotice: '',
      departmentIndex: -1,
      formData: buildInitialFormData()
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

  async requestApi(path, payload, isCurrent) {
    const result = await requestQuickApplyApi(path, payload || {});
    if (isCurrent && !isCurrent()) return null;
    if (!result || typeof result !== 'object') {
      throw new Error('服务返回格式不正确');
    }
    if (result.success === false) {
      this.handleRequestFailure(result);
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

  handleRequestFailure(result) {
    if (auth.isAuthFailure(result)) {
      auth.handleUnauthorized({ message: result.msg || '登录状态已失效，请重新登录', context: result.context, isCurrent: () => !this._disposed });
      return;
    }


    const serverDetail = normalizeString(result && (result.error || result.innerError));
    const message = result && result.resultType === 'server_error' && serverDetail
      ? `${result.msg || TEXTS.loadFailed}：${serverDetail}`
      : ((result && result.msg) || TEXTS.loadFailed);
    wx.showToast({ title: message, icon: 'none' });
  },

  // 分页实例由公共分页工具管理：查询快照、追加、互斥与重试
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
    // 追加只使用已提交的查询快照
    if (options.append) {
      return pagination.loadMore();
    }
    return pagination.reload({}, { silent: !!options.silent });
  },

  retryList() {
    if (this._disposed || this.data.isLoading || this.data.isLoadingMore) {
      return;
    }
    return this.getListPagination().retry();
  },

  async fetchListPage({ pageNo, pageSize, loadedCount }) {
    const result = await requestQuickApplyApi(REQUEST_ENDPOINTS.list, { pageNo, pageSize });
    if (!result || result.success === false) {
      const error = new Error((result && result.msg) || TEXTS.loadFailed);
      error.result = result;
      throw error;
    }

    const data = result.data || {};
    const rawList = Array.isArray(data.list) ? data.list : [];
    // 卡片序号按全局已加载数量递增，对齐旧系统全量列表的连续编号
    const list = rawList.map((item, index) => buildListCard(item, loadedCount + index));
    const totalCount = Number(data.totalCount) >= 0 ? Number(data.totalCount) : loadedCount + list.length;
    const safeTotalCount = Math.max(totalCount, loadedCount + list.length);
    const responsePageNo = Number(data.pageNo) || pageNo;
    const responsePageSize = Number(data.pageSize) || pageSize;
    return {
      list,
      totalCount: safeTotalCount,
      pageNo: responsePageNo,
      pageSize: responsePageSize,
      hasMore: typeof data.hasMore === 'boolean' ? data.hasMore : responsePageNo * responsePageSize < safeTotalCount
    };
  },

  applyListPagination(state, event) {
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
      // 刷新期间保留旧卡片，等待新结果替换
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
      if (result && auth.isAuthFailure(result)) {
        this.handleRequestFailure(result);
      }
    }
    wx.stopPullDownRefresh();
  },

  async loadDepartments() {
    try {
      const result = await this.requestApi(REQUEST_ENDPOINTS.departments, {});
      if (!result) {
        return;
      }
      const departmentOptions = buildDepartmentOptions(result.data && result.data.list);
      this.setData({ departmentOptions });
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.departmentFailed, icon: 'none' });
    }
  },

  async loadFinanceProjects() {
    try {
      const result = await this.requestApi(REQUEST_ENDPOINTS.financeOptions, {});
      if (!result) {
        return;
      }

      const currentXmCode = normalizeString(this.data.formData && this.data.formData.xmCode);
      const financeProjectOptions = buildFinanceProjectOptions(result.data && result.data.list, currentXmCode);
      this.setData({
        financeProjectOptions,
        financeProjectIndex: resolveFinanceProjectIndex(financeProjectOptions, currentXmCode),
        selectedFinanceProjectLabel: getFinanceProjectLabel(financeProjectOptions, currentXmCode)
      });
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.financeProjectFailed, icon: 'none' });
    }
  },

  async onCardTap(event) {
    if (!canUseManagerDispatch()) {
      wx.showToast({ title: '你没有派工的权限！', icon: 'none' });
      return;
    }

    const index = Number(event.currentTarget.dataset.index);
    const activeCard = this.data.listData[index];
    if (!activeCard) {
      return;
    }

    const formData = buildInitialFormData();
    formData.xmCode = normalizeString(activeCard.raw && activeCard.raw.xmCode);

    this.openPopup({
      activeIndex: index,
      activeCard,
      popupCaseTitle: `维修案件(${activeCard.ccNo || ''})派工`,
      popupCustomerName: normalizeString(activeCard.raw && activeCard.raw.CustomerName),
      popupApparatusModel: normalizeString(activeCard.raw && activeCard.raw.ApparatusModel),
      isDetailLoading: true,
      formData,
      departmentIndex: -1,
      financeProjectIndex: resolveFinanceProjectIndex(this.data.financeProjectOptions, formData.xmCode),
      selectedFinanceProjectLabel: getFinanceProjectLabel(this.data.financeProjectOptions, formData.xmCode),
      detailTab: 'dispatch',
      detailTabIndex: 0,
      detailTabContentVisible: true,
      detailTabBadges: buildDetailTabBadges([], [], []),
      dispatchTypeFilters: cloneDispatchFilters(this.data.dispatchTypeFilters),
      historyItems: [],
      visibleHistoryItems: [],
      chargeItems: [],
      nearItems: []
    });

    await this.loadDetail(activeCard);
  },

  async loadDetail(card) {
    const historyGeneration = this._historyGeneration || 0;
    const context = auth.captureSessionContext();
    const isHistoryDetailCurrent = () => !this._disposed && auth.isCurrentSession(context)
      && historyGeneration === (this._historyGeneration || 0) && this.data.isPopupVisible && !this._popupCloseTimer;
    try {
      const result = await this.requestApi(REQUEST_ENDPOINTS.detail, {
        CCNo: normalizeString(card.ccNo),
        SApparatusID: normalizeString(card.apparatusId)
      }, isHistoryDetailCurrent);
      if (!isHistoryDetailCurrent()) return;
      if (!result) {
        this.closePopup();
        return;
      }

      if (!isHistoryDetailCurrent()) {
        return;
      }

      const detailInfo = result.data || {};
      const detailRows = buildDetailRows(detailInfo);
      const longTextRows = buildLongTextRows(detailInfo);
      const repairInfoRowPairs = buildRepairInfoRowPairs(detailInfo);
      const formData = cloneFormData(this.data.formData);
      formData.DispatchDate = normalizeString(detailInfo['派单日期1']) || formData.DispatchDate;
      formData.AdviceWorkHours = normalizeString(detailInfo['在线专家建议标准工时'] || detailInfo['标准工时']);
      formData.xmCode = normalizeString(detailInfo.xmCode || formData.xmCode);
      formData.DispatchArea = normalizeString(detailInfo.Area || '');
      formData.RefNo = '';
      formData.DispatchRemarks = normalizeString(detailInfo.remarks);
      const financeProjectOptions = buildFinanceProjectOptions(this.data.financeProjectOptions.slice(1), formData.xmCode);
      const financeProjectIndex = resolveFinanceProjectIndex(financeProjectOptions, formData.xmCode);

      let departmentIndex = -1;
      const departmentOptions = this.data.departmentOptions || [];
      if (formData.DispatchArea) {
        departmentIndex = departmentOptions.findIndex((item) => item.value === formData.DispatchArea);
      }

      this.setData({
        detailInfo,
        popupCustomerName: normalizeString(detailInfo.CustomerName),
        popupApparatusModel: normalizeString(detailInfo.ApparatusModel),
        standardWorkHours: formatFieldValue(detailInfo['\u6807\u51c6\u5de5\u65f6']),
        onlineWorkHours: formatFieldValue(detailInfo['\u5728\u7ebf\u4e13\u5bb6\u5efa\u8bae\u6807\u51c6\u5de5\u65f6']),
        detailRows,
        detailRowPairs: buildDetailRowPairs(detailRows),
        longTextRows,
        repairInfoRowPairs,
        formData,
        departmentIndex,
        financeProjectOptions,
        financeProjectIndex,
        selectedFinanceProjectLabel: getFinanceProjectLabel(financeProjectOptions, formData.xmCode)
      });

      if (formData.DispatchArea) {
        await this.loadWorkersByArea(formData.DispatchArea);
      }
      // 人员等待期间可能已关闭、换单或切号；旧详情不能用新弹层代次接管历史分页器。
      if (!isHistoryDetailCurrent()) return;

      await this.loadRelatedData(detailInfo);

      if (!isHistoryDetailCurrent()) {
        return;
      }

      this.setData({ isDetailLoading: false });
      if (!this.data.isPopupContentEntered) {
        this.triggerPopupContentEnter(POPUP_CONTENT_ENTER_DELAY_MS);
      }
    } catch (error) {
      if (!isHistoryDetailCurrent()) {
        return;
      }

      wx.showToast({ title: (error && error.message) || TEXTS.detailFailed, icon: 'none' });
      this.closePopup();
    }
  },

  async loadRelatedData(detailInfo) {
    const detail = detailInfo || {};
    const query = { SApparatusID: normalizeString(detail.SApparatusID), Region: normalizeString(detail.Region) };
    this._historyQuery = query;
    const history = this.loadDispatchHistory();
    const charges = historyPaging.loadHistory(this, { key: 'charges', endpoint: REQUEST_ENDPOINTS.charges,
      listKey: 'chargeItems', badgeKey: 'charges', mapItems: rows => buildChargeItems(rows).map((item, i) => Object.assign({}, item, { _source: rows[i] })),
      onState: (state) => ({ lastChargesText: buildLastChargesWarning({ list: state.list.map(item => item._source || {}) }) })
    }, query);
    const near = historyPaging.loadHistory(this, { key: 'near', endpoint: REQUEST_ENDPOINTS.near,
      listKey: 'nearItems', badgeKey: 'near', mapItems: buildNearItems }, query);
    await Promise.all([history, charges, near]);
  },

  loadDispatchHistory() {
    const filters = cloneDispatchFilters(this.data.dispatchTypeFilters);
    return historyPaging.loadHistory(this, { key: 'history', pageSize: 80, endpoint: REQUEST_ENDPOINTS.history,
      listKey: 'historyItems', badgeKey: 'history', mapItems: buildHistoryItems,
      onState: (state) => ({ visibleHistoryItems: state.list })
    }, Object.assign({}, this._historyQuery, { dispatchTypes: filters.filter(item => item.checked !== false).map(item => item.key) }));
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

  toggleDispatchTypeFilter(e) {
    const key = normalizeString(e.currentTarget.dataset.key);
    const dispatchTypeFilters = (this.data.dispatchTypeFilters || []).map((item) => item.key === key
      ? Object.assign({}, item, { checked: !item.checked })
      : item);
    this.setData({
      dispatchTypeFilters,
      visibleHistoryItems: filterHistoryItems(this.data.historyItems, dispatchTypeFilters)
    });
    this.loadDispatchHistory();
  },

  onHistoryItemTap(e) {
    const index = Number(e.currentTarget.dataset.index);
    const item = (this.data.visibleHistoryItems || [])[index];
    if (!item) {
      return;
    }

    if (item.typeKey === 'visit') {
      const query = item.visitPlanId
        ? `visitPlanId=${encodeURIComponent(item.visitPlanId)}`
        : `refNo=${encodeURIComponent(item.refNo)}`;
      wx.navigateTo({ url: `${VISIT_PLAN_DETAIL_PAGE}?${query}` });
      return;
    }

    if (!item.refNo) {
      return;
    }
    wx.navigateTo({ url: `${REPORT_DETAIL_PAGE}?mode=view&refNo=${encodeURIComponent(item.refNo)}` });
  },

  onChargeItemTap(e) {
    const index = Number(e.currentTarget.dataset.index);
    const item = (this.data.chargeItems || [])[index];
    if (!item || !item.id) {
      return;
    }

    wx.navigateTo({ url: `${CHARGES_DETAIL_PAGE}?id=${encodeURIComponent(item.id)}` });
  },

  onNearItemTap(e) {
    const index = Number(e.currentTarget.dataset.index);
    const item = (this.data.nearItems || [])[index];
    if (!item || !item.refNo) {
      return;
    }

    wx.navigateTo({ url: `${MAINTAIN_DETAIL_PAGE}?refNo=${encodeURIComponent(item.refNo)}` });
  },

  async loadWorkersByArea(area) {
    const normalizedArea = normalizeString(area);
    const historyGeneration = this._historyGeneration || 0;
    const context = auth.captureSessionContext();
    const requestId = this._workerRequestId = (this._workerRequestId || 0) + 1;
    // 同一设备/部门重开也需隔离；请求序号另外保护同弹层 A→B→A 的部门查询。
    const isCurrent = () => !this._disposed && auth.isCurrentSession(context)
      && historyGeneration === (this._historyGeneration || 0) && requestId === this._workerRequestId
      && this.data.isPopupVisible && !this._popupCloseTimer
      && normalizedArea === normalizeString(this.data.formData && this.data.formData.DispatchArea);
    if (!isCurrent()) return;
    if (!normalizedArea) {
      this.setData({ workerOptions: [], workerIndex: -1 });
      return;
    }

    try {
      const result = await this.requestApi(REQUEST_ENDPOINTS.workers, { Area: normalizedArea }, isCurrent);
      if (!isCurrent()) return;
      if (!result) {
        this.setData({ workerOptions: [], workerIndex: -1 });
        return;
      }

      const workerOptions = buildWorkerOptions(result.data && result.data.list);
      this.setData({ workerOptions, workerIndex: -1 });
    } catch (error) {
      if (!isCurrent() || error.discarded) return;
      this.setData({ workerOptions: [], workerIndex: -1 });
      wx.showToast({ title: (error && error.message) || TEXTS.workerFailed, icon: 'none' });
    }
  },

  async onDispatchResultChange(event) {
    const index = Number(event.detail.value);
    const value = RESULT_OPTIONS[index] || '';
    const formData = cloneFormData(this.data.formData);
    formData.DispatchResult = value === '请选择' ? '' : value;
    formData.RefNo = '';
    this.setData({ formData, resultIndex: index });

    if (!dispatchResultNeedsRefNo(formData.DispatchResult)) {
      return;
    }

    await this.generateRefNo(formData.DispatchResult);
  },

  async generateRefNo(dispatchResult) {
    const normalizedDispatchResult = normalizeString(dispatchResult);
    if (!dispatchResultNeedsRefNo(normalizedDispatchResult)) {
      const formData = cloneFormData(this.data.formData);
      formData.RefNo = '';
      this.setData({ formData });
      return;
    }

    const detailInfo = this.data.detailInfo || {};
    const detailFields = readDispatchDetailFields(detailInfo);
    try {
      const result = await this.requestApi(REQUEST_ENDPOINTS.refNo, {
        DispatchResult: normalizedDispatchResult,
        BU: detailFields.bu,
        OriRefNo: detailFields.oriRefNo,
        RepairSource: detailFields.repairSource,
        ModelType: detailFields.modelSeries
      });
      if (!result) {
        return;
      }

      const formData = cloneFormData(this.data.formData);
      formData.RefNo = normalizeString((result.data && result.data.refNo) || result.status || '');
      this.setData({ formData });
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.refNoFailed, icon: 'none' });
    }
  },

  async onDepartmentChange(event) {
    const index = Number(event.detail.value);
    const option = this.data.departmentOptions[index] || null;
    const formData = cloneFormData(this.data.formData);
    formData.DispatchArea = normalizeString(option && option.value);
    formData.DispatchWorker = '';
    formData.DispatchWorker_login = '';
    this.setData({
      departmentIndex: index,
      workerIndex: -1,
      workerNotice: '',
      formData,
      workerOptions: []
    });

    await this.loadWorkersByArea(formData.DispatchArea);
  },

  async onWorkerChange(event) {
    const index = Number(event.detail.value);
    const option = this.data.workerOptions[index] || null;
    const formData = cloneFormData(this.data.formData);
    formData.DispatchWorker = normalizeString(option && option.value);
    formData.DispatchWorker_login = normalizeString(option && option.login);
    this.setData({ workerIndex: index, formData, workerNotice: '' });

    if (formData.DispatchWorker_login) {
      await this.validateWorker(formData.DispatchWorker_login);
    }
  },

  async validateWorker(login) {
    try {
      const result = await this.requestApi(REQUEST_ENDPOINTS.validateWorker, { login });
      if (!result) {
        return false;
      }

      const data = result.data || {};
      const workerNotice = normalizeString(data.message || '');
      this.setData({ workerNotice });
      if (data.canDispatch === false) {
        wx.showToast({ title: workerNotice || '该工程师当前不可继续派工', icon: 'none' });
        return false;
      }
      return true;
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.validateFailed, icon: 'none' });
      return false;
    }
  },

  onDispatchDateChange(event) {
    const formData = cloneFormData(this.data.formData);
    formData.DispatchDate = normalizeString(event.detail.value);
    this.setData({ formData });
  },

  onFinanceProjectChange(event) {
    const index = Number(event.detail.value);
    const option = this.data.financeProjectOptions[index] || null;
    const formData = cloneFormData(this.data.formData);
    formData.xmCode = normalizeString(option && option.value);
    this.setData({
      financeProjectIndex: index,
      selectedFinanceProjectLabel: getFinanceProjectLabel(this.data.financeProjectOptions, formData.xmCode),
      formData
    });
  },

  // 旧页面财务项目 label 的 popover 说明，小程序以弹窗承载
  showFinanceProjectHelp() {
    wx.showModal({
      title: '财务项目说明',
      content: FINANCE_PROJECT_HELP_TEXT,
      showCancel: false,
      confirmText: '知道了'
    });
  },

  onAdviceHoursInput(event) {
    const formData = cloneFormData(this.data.formData);
    formData.AdviceWorkHours = normalizeString(event.detail.value);
    this.setData({ formData });
  },

  onRemarksInput(event) {
    const formData = cloneFormData(this.data.formData);
    formData.DispatchRemarks = normalizeString(event.detail.value);
    this.setData({ formData });
  },

  validateBeforeSubmit(payload) {
    if (!this.data.activeCard) {
      return TEXTS.missingDetail;
    }
    if (!normalizeString(payload.DispatchResult)) {
      return TEXTS.invalidDispatchResult;
    }
    if (dispatchResultNeedsRefNo(payload.DispatchResult) && !normalizeString(payload.RefNo)) {
      return TEXTS.invalidRefNo;
    }
    if (!normalizeString(payload.DispatchDate)) {
      return TEXTS.invalidDispatchDate;
    }
    if (!isValidAdviceWorkHours(payload.AdviceWorkHours)) {
      return TEXTS.invalidAdviceHours;
    }
    if (!normalizeString(payload.xmCode)) {
      return TEXTS.invalidXmCode;
    }
    if (!normalizeString(payload.Area)) {
      return TEXTS.invalidArea;
    }
    if (!normalizeString(payload.DispatchWorker) || !normalizeString(payload.DispatchWorker_login)) {
      return TEXTS.invalidWorker;
    }
    return '';
  },

  async submitDispatch() {
    if (this.data.isSubmitting) {
      return;
    }

    const formData = this.data.formData || {};
    const detailInfo = this.data.detailInfo || {};
    const activeCard = this.data.activeCard || {};
    const payload = buildSavePayload(formData, detailInfo, activeCard);
    const validationMessage = this.validateBeforeSubmit(payload);
    if (validationMessage) {
      wx.showToast({ title: validationMessage, icon: 'none' });
      return;
    }

    const confirmed = await new Promise((resolve) => {
      wx.showModal({
        title: TEXTS.saveConfirmTitle,
        content: TEXTS.saveConfirmContent,
        confirmText: '确定',
        cancelText: '取消',
        success: (res) => resolve(Boolean(res && res.confirm)),
        fail: () => resolve(false)
      });
    });
    if (!confirmed) {
      return;
    }

    this.setData({ isSubmitting: true });
    try {
      const workerOk = await this.validateWorker(payload.DispatchWorker_login);
      if (!workerOk) {
        return;
      }

      const result = await this.requestApi(REQUEST_ENDPOINTS.save, payload);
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

}, {"title":"维修派工","customNavigation":true}));
