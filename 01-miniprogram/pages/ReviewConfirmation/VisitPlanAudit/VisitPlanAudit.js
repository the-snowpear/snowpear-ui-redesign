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
const FUNNEL_DETAIL_PAGE = '/pages/CRM/FunnelDetail/FunnelDetail';
const DEFAULT_PAGE_SIZE = 20;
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
const HISTORY_FILTER_ANIMATION_MS = 660;
const POPUP_BACKDROP_MAX_ALPHA = 0.42;
const POPUP_BACKDROP_MAX_BLUR_RPX = 20;
const REQUEST_ENDPOINTS = {
  list: '/api/ReviewConfirmation/GetVisitPlanAuditList',
  detail: '/api/ReviewConfirmation/GetVisitPlanAuditDetail',
  history: '/api/ReviewConfirmation/GetVisitPlanAuditHistory',
  fpHistory: '/api/ReviewConfirmation/GetVisitPlanAuditFpHistory',
  save: '/api/ReviewConfirmation/SaveVisitPlanAudit'
};

const DEFAULT_AUDIT_RESULT = '通过';
const DETAIL_TABS = [
  { key: 'audit', label: '计划审核' },
  { key: 'history', label: '计划履历' },
  { key: 'fp', label: 'F/P履历' }
];

const PLAN_HISTORY_FILTERS = [
  {
    key: 'ended',
    label: '\u7ed3\u675f',
    tone: 'done',
    checkedDefault: false,
    terms: ['\u7ed3\u675f', '\u5b8c\u6210', '\u5df2', '\u5173\u95ed', '\u901a\u8fc7', 'done', 'success', 'close', 'end']
  },
  {
    key: 'progress',
    label: '\u8fdb\u884c\u4e2d',
    tone: 'progress',
    checkedDefault: true,
    terms: ['\u8fdb\u884c', '\u8fdb\u884c\u4e2d', '\u672a', '\u5f85', '\u7533\u8bf7', '\u8ba1\u5212', '\u89c2\u5bdf', 'open', 'pipeline', 'progress']
  },
  {
    key: 'cancel',
    label: '\u53d6\u6d88',
    tone: 'warning',
    checkedDefault: false,
    terms: ['\u53d6\u6d88', '\u9a73\u56de', '\u5931\u8d25', '\u4e22', '\u5f02\u5e38', '\u8d85\u671f', 'cancel', 'fail', 'loss', 'lost']
  }
];

const FP_HISTORY_FILTERS = [
  {
    key: 'done',
    label: '\u5b8c\u6210',
    tone: 'done',
    checkedDefault: false,
    terms: ['\u5b8c\u6210', '\u5df2', '\u7b7e', '\u8d62', '\u5173\u95ed', '\u6210\u529f', 'done', 'win', 'success', 'close']
  },
  {
    key: 'progress',
    label: '\u8fdb\u884c\u4e2d',
    tone: 'progress',
    checkedDefault: true,
    terms: ['\u8fdb\u884c', '\u8fdb\u884c\u4e2d', '\u672a', '\u5f85', '\u7533\u8bf7', '\u8ba1\u5212', '\u8ddf\u8fdb', 'open', 'pipeline', 'progress']
  },
  {
    key: 'cancel',
    label: '\u53d6\u6d88',
    tone: 'warning',
    checkedDefault: false,
    terms: ['\u53d6\u6d88', '\u9a73\u56de', '\u5931\u8d25', '\u4e22', '\u5f02\u5e38', '\u8d85\u671f', 'cancel', 'fail', 'loss', 'lost']
  }
];

const TEXTS = {
  pageTitle: '计划审核',
  sectionTitle: '待审核计划',
  searchPlaceholder: '搜索客户、设备、申请人或 RefNo',
  searchActionLabel: '\u641c\u7d22',
  clearActionLabel: '\u6e05\u7a7a',
  countPrefix: '共 ',
  countSuffix: ' 条待审核',
  emptyTitle: '暂无待审核计划',
  emptySubtitle: '输入关键字后可重新筛选列表',
  loadFailed: '加载计划审核列表失败',
  retryHint: '加载失败，请重试',
  retryRefresh: '重试刷新',
  retrying: '正在加载...',
  loadingMore: '加载中...',
  noMore: '没有更多了',
  detailFailed: '加载计划详情失败',
  detailLoading: '详情加载中...',
  historyFailed: '加载计划履历失败',
  fpHistoryFailed: '加载 F/P 履历失败',
  saveFailed: '提交计划审核失败',
  saveSuccess: '计划审核已提交',
  bindRequired: '请先绑定员工账号',
  invalidResponse: '服务返回格式不正确',
  opinionRequired: '请输入公司意见',
  confirmSaveContent: '确实要保存审核吗？',
  cancelSaveNotice: '你已取消保存！！',
  popupTitle: '计划审核',
  popupSubtitle: '请核对计划信息后填写公司意见',
  basicInfoTitle: '计划审核',
  formTitle: '审核信息',
  relatedInfoTitle: '相关信息',
  historyTitle: '计划履历',
  fpHistoryTitle: 'F/P 履历',
  cardDeviceLabel: '\u8bbe\u5907',
  cardObjectiveLabel: '\u76ee\u7684',
  cardPlanLabel: '\u8ba1\u5212',
  opinionLabel: '公司意见',
  periodicalTargetLabel: '阶段性目标',
  recoderDateLabel: '申请时间',
  requesterLabel: '申请人',
  customerLabel: '医院名称',
  deviceLabel: '设备型号',
  planTimeLabel: '计划时间',
  refNoLabel: 'RefNo',
  scheduleInfoLabel: '阻碍',
  scheduleObjectiveLabel: '执行措施',
  areaLabel: '区域',
  regionLabel: '省份',
  cityLabel: '城市',
  hospitalPropertyLabel: '医院属性',
  producerLabel: '厂家',
  buLabel: 'BU',
  salesOwnerLabel: '业务员',
  historyEmpty: '\u6682\u65e0\u8ba1\u5212\u5c65\u5386',
  fpHistoryEmpty: '\u6682\u65e0 F/P \u5c65\u5386',
  closeLabel: '\u53d6\u6d88',
  submitLabel: '\u63d0\u4ea4\u5ba1\u6838',
  submittingLabel: '\u63d0\u4ea4\u4e2d...',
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

function joinLegacyParts(parts, separator = '__', fallback = DEFAULT_EMPTY_TEXT) {
  const values = (parts || []).map((item) => normalizeString(item)).filter(Boolean);
  return values.length ? values.join(separator) : fallback;
}

function formatMonthText(value) {
  const text = normalizeString(value);
  return text.length > 7 ? text.substring(0, 7) : text;
}

function formatAmountText(value) {
  const text = normalizeString(value);
  return text ? `${text}\u5143` : '';
}

function containsAny(value, terms) {
  const text = normalizeString(value).toLowerCase();
  return (terms || []).some((term) => text.indexOf(String(term).toLowerCase()) >= 0);
}

function findFilterDefinition(filters, key) {
  return (filters || []).find((item) => item.key === key) || null;
}

function resolveFixedFilterKey(value, filters, fallbackKey) {
  const text = normalizeString(value);
  const matchOrder = ['cancel', 'progress', 'ended', 'done'];
  for (let index = 0; index < matchOrder.length; index += 1) {
    const filter = findFilterDefinition(filters, matchOrder[index]);
    if (filter && containsAny(text, filter.terms)) {
      return filter.key;
    }
  }
  return fallbackKey;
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

  return data.list || data.items || data.rows || data.history || data.historyList || data.fpHistory || data.fpHistoryList || data.records || [];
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
  const id = normalizeString(getText(item, ['Id', 'id', 'ID']));
  const refNo = getText(item, ['RefNo', 'refNo']);
  const requesterBy = formatFieldValue(getText(item, ['RequesterBy', 'requesterBy', 'Requester', 'requester', 'Applicant', 'applicant']));
  const customerName = formatFieldValue(getText(item, ['CustomerName', 'customerName']));
  const apparatusModel = formatFieldValue(getText(item, ['ApparatusModel', 'apparatusModel']));
  const planTime = formatFieldValue(getText(item, ['PlanTime', 'planTime', 'ScheduleDate', 'scheduleDate', 'ApplyTime', 'applyTime', 'CreateTime', 'createTime']));
  const scheduleObjective = formatFieldValue(getText(item, ['ScheduleObjective', 'scheduleObjective', 'Purpose', 'purpose']));
  const sApparatusId = normalizeString(getText(item, ['SApparatusID', 'sApparatusID', 'SApparatusId', 'sApparatusId']));

  return {
    id: normalizeString(id || refNo || sApparatusId || `visit-plan-${index + 1}`),
    auditId: id,
    refNo,
    requesterBy,
    customerName,
    apparatusModel,
    planTime,
    scheduleObjective,
    sApparatusId,
    titleText: [requesterBy, customerName].filter(Boolean).join('--') || refNo,
    planText: [planTime, refNo].filter(Boolean).join('，') || DEFAULT_EMPTY_TEXT,
    badgeText: String(index + 1).padStart(2, '0'),
    accentStyle: 'background: #0EA5E9;',
    pillStyle: 'background: rgba(255, 255, 255, 0.72); color: #0F766E;'
  };
}

function buildDetailHeaderRefNo(card, detail) {
  const detailId = getText(detail, ['ID', 'Id', 'id']);
  const cardId = card ? normalizeString(card.auditId) : '';
  return normalizeString(detailId || cardId || getText(detail, ['RefNo', 'refNo']) || (card && card.refNo));
}

function buildDetailRows(detail) {
  const rows = [
    { label: TEXTS.customerLabel, value: getText(detail, ['CustomerName', 'customerName']) },
    { label: TEXTS.deviceLabel, value: getText(detail, ['ApparatusModel', 'apparatusModel']) },
    { label: TEXTS.areaLabel, value: getText(detail, ['Area', 'area']) },
    { label: TEXTS.regionLabel, value: getText(detail, ['Region', 'region', 'Province', 'province']) },
    { label: TEXTS.cityLabel, value: getText(detail, ['City', 'city']) },
    { label: TEXTS.hospitalPropertyLabel, value: getText(detail, ['医院属性', 'HospitalProperty', 'hospitalProperty']) },
    { label: TEXTS.producerLabel, value: getText(detail, ['Producer', 'producer']) },
    { label: TEXTS.buLabel, value: getText(detail, ['BU', 'bu']) },
    { label: TEXTS.salesOwnerLabel, value: getText(detail, ['PersonInChargeSales', 'personInChargeSales']) },
    { label: TEXTS.requesterLabel, value: getText(detail, ['Recoder', 'recoder', 'RequesterBy', 'requesterBy', 'Requester', 'requester', 'Applicant', 'applicant']) }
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

function buildPlanRows(detail) {
  const rows = [
    { label: TEXTS.periodicalTargetLabel, value: normalizeHtmlContent(getText(detail, ['PeriodicalTarget', 'periodicalTarget'])) },
    { label: TEXTS.recoderDateLabel, value: getText(detail, ['RecoderDate', 'recoderDate', 'ApplyTime', 'applyTime', 'CreateTime', 'createTime']) },
    { label: TEXTS.planTimeLabel, value: getText(detail, ['PlanTime', 'planTime', 'ScheduleDate', 'scheduleDate', 'ScheduleDate1', 'scheduleDate1']) },
    { label: TEXTS.scheduleInfoLabel, value: normalizeHtmlContent(getText(detail, ['ScheduleInfo', 'scheduleInfo', 'ScheduleInfo1', 'scheduleInfo1'])) },
    { label: TEXTS.scheduleObjectiveLabel, value: normalizeHtmlContent(getText(detail, ['ScheduleObjective', 'scheduleObjective', 'ScheduleObjective1', 'scheduleObjective1'])) }
  ];

  return rows.map((row) => ({
    label: row.label,
    value: formatFieldValue(row.value)
  }));
}

function buildPlanRowPairs(rows) {
  const normalizedRows = rows || [];
  return normalizedRows.map((row, index) => {
    if (index === 1 && normalizedRows[2]) {
      return { id: `${row.label}-${normalizedRows[2].label}`, left: row, right: normalizedRows[2] };
    }

    if (index === 2) {
      return null;
    }

    return { id: row.label, left: row, right: null, single: true };
  }).filter(Boolean);
}

function buildFixedFilterPackage(items, filters, previousFilters, fallbackKey, sourceSelector) {
  const previousByKey = {};
  (previousFilters || []).forEach((item) => {
    previousByKey[item.key] = item.checked !== false;
  });

  const normalizedFilters = (filters || []).map((item) => Object.assign({}, item, {
    checked: Object.prototype.hasOwnProperty.call(previousByKey, item.key)
      ? previousByKey[item.key]
      : item.checkedDefault !== false,
    count: 0
  }));

  const mappedItems = (items || []).map((item) => {
    const filterKey = resolveFixedFilterKey(sourceSelector ? sourceSelector(item) : item.filterText, normalizedFilters, fallbackKey);
    const filter = findFilterDefinition(normalizedFilters, filterKey) || findFilterDefinition(normalizedFilters, fallbackKey);
    if (filter) {
      filter.count += 1;
    }

    return Object.assign({}, item, {
      filterKey,
      tone: filter ? filter.tone : 'plain'
    });
  });

  return { items: mappedItems, filters: normalizedFilters };
}

function filterItemsByFilters(items, filters) {
  const activeKeys = (filters || []).filter((item) => item.checked).map((item) => item.key);
  if (!activeKeys.length) {
    return [];
  }

  return (items || []).filter((item) => activeKeys.indexOf(item.filterKey) >= 0);
}

function getHistoryMotionKey(item) {
  return normalizeString(item && item.id);
}

function withHistoryMotionState(item, state, index, gapClass) {
  return Object.assign({}, item, {
    _motionState: state || 'visible',
    _motionIndex: index,
    _motionDelayClass: `delay-${Math.min(index || 0, 5)}`,
    _motionGapClass: gapClass || (index === 0 ? 'is-gapless' : '')
  });
}

function buildVisibleHistoryItems(items) {
  return (items || []).map((item, index) => withHistoryMotionState(item, 'visible', index));
}

function buildHistoryMotionItems(currentItems, nextItems) {
  const current = currentItems || [];
  const next = nextItems || [];
  const currentByKey = {};
  const nextByKey = {};
  let hasLeaving = false;
  let hasEntering = false;

  current.forEach((item) => {
    const key = getHistoryMotionKey(item);
    if (key) {
      currentByKey[key] = item;
    }
  });

  next.forEach((item) => {
    const key = getHistoryMotionKey(item);
    if (key) {
      nextByKey[key] = item;
      if (!currentByKey[key] || currentByKey[key]._motionState === 'leaving') {
        hasEntering = true;
      }
    }
  });

  current.forEach((item) => {
    const key = getHistoryMotionKey(item);
    if (key && !nextByKey[key]) {
      hasLeaving = true;
    }
  });

  if (hasLeaving) {
    const firstNextKey = getHistoryMotionKey(next[0]);
    const motionItems = current.map((item, index) => {
      const key = getHistoryMotionKey(item);
      const state = !nextByKey[key]
        ? 'leaving'
        : item._motionState === 'leaving'
          ? 'entering'
          : 'visible';
      const gapClass = index === 0 || key === firstNextKey ? 'is-gapless' : '';
      return withHistoryMotionState(nextByKey[key] || item, state, index, gapClass);
    });

    next.forEach((item, index) => {
      const key = getHistoryMotionKey(item);
      if (!currentByKey[key]) {
        motionItems.push(withHistoryMotionState(
          item,
          'entering',
          index,
          key === firstNextKey ? 'is-gapless' : ''
        ));
      }
    });

    return {
      needsFinish: true,
      items: motionItems,
      finalItems: buildVisibleHistoryItems(next)
    };
  }

  if (hasEntering) {
    return {
      needsFinish: true,
      items: next.map((item, index) => {
        const currentItem = currentByKey[getHistoryMotionKey(item)];
        return withHistoryMotionState(item, currentItem && currentItem._motionState !== 'leaving' ? 'visible' : 'entering', index);
      }),
      finalItems: buildVisibleHistoryItems(next)
    };
  }

  return {
    needsFinish: false,
    items: buildVisibleHistoryItems(next),
    finalItems: buildVisibleHistoryItems(next)
  };
}

function buildHistoryItems(list) {
  return unwrapList(list)
    .map((item, index) => {
      const planStatus = getText(item, ['PlanStatus', 'planStatus', 'Status', 'status', 'Title', 'title']);
      const periodicalTarget = normalizeHtmlContent(getText(item, ['PeriodicalTarget', 'periodicalTarget']));
      const scheduleDate = getText(item, ['ScheduleDate1', 'scheduleDate1', 'ScheduleDate', 'scheduleDate', 'Time', 'time']);
      const recoderDate = getText(item, ['RecoderDate', 'recoderDate']);
      const closeDate = getText(item, ['CloseDate', 'closeDate']);
      const scheduleResult = normalizeHtmlContent(getText(item, ['ScheduleResult1', 'scheduleResult1', 'ScheduleResult', 'scheduleResult', 'Result', 'result']));
      const rows = [
        { label: TEXTS.periodicalTargetLabel, value: periodicalTarget, keepEmpty: true },
        { label: TEXTS.planTimeLabel, value: scheduleDate },
        { label: TEXTS.recoderDateLabel, value: recoderDate },
        { label: TEXTS.refNoLabel, value: getText(item, ['RefNo', 'refNo']) },
        { label: '\u7ed3\u675f\u65f6\u95f4', value: closeDate },
        { label: TEXTS.scheduleInfoLabel, value: normalizeHtmlContent(getText(item, ['ScheduleInfo1', 'scheduleInfo1', 'ScheduleInfo', 'scheduleInfo'])) },
        { label: TEXTS.scheduleObjectiveLabel, value: normalizeHtmlContent(getText(item, ['ScheduleObjective1', 'scheduleObjective1', 'ScheduleObjective', 'scheduleObjective'])) },
        { label: TEXTS.opinionLabel, value: normalizeHtmlContent(getText(item, ['AuditAdvice1', 'auditAdvice1', 'AuditAdvice', 'auditAdvice', 'CompanyOpinion', 'companyOpinion'])) },
        { label: '\u7ed3\u679c', value: scheduleResult },
        { label: '\u7b56\u7565', value: normalizeHtmlContent(getText(item, ['SchedulePlan1', 'schedulePlan1', 'SchedulePlan', 'schedulePlan'])) }
      ].map((row) => ({
        label: row.label,
        value: row.keepEmpty ? (normalizeString(row.value) || DEFAULT_EMPTY_TEXT) : formatFieldValue(row.value),
        keepEmpty: row.keepEmpty === true
      })).filter((row) => row.keepEmpty || row.value !== DEFAULT_EMPTY_TEXT);

      return {
        id: normalizeString(getText(item, ['Id', 'id']) || `history-${index + 1}`),
        title: '',
        meta: '',
        rows,
        content: DEFAULT_EMPTY_TEXT,
        filterText: planStatus
      };
    })
    .filter((item) => item.title !== DEFAULT_EMPTY_TEXT || item.meta || item.rows.length || item.content !== DEFAULT_EMPTY_TEXT);
}

function buildFpHistoryItems(list) {
  return unwrapList(list)
    .map((item, index) => {
      const title = formatFieldValue(joinLegacyParts([
        getText(item, ['Producer', 'producer']),
        getText(item, ['TYPE', 'type', 'Type']),
        getText(item, ['ApparatusModel', 'apparatusModel'])
      ]));
      const recoder = getText(item, ['Recoder', 'recoder', 'Operator', 'operator']);
      const recoderDate = getText(item, ['RecoderDate1', 'recoderDate1', 'RecoderDate', 'recoderDate', 'Time', 'time']);
      const pipelineClass = getText(item, ['Class', 'class', 'PipelineClass', 'pipelineClass']);
      const progress = getText(item, ['ProgressShort', 'progressShort', 'Progress', 'progress']);
      const status = getText(item, ['Status', 'status']);
      const targetMonth = formatMonthText(getText(item, ['MC_Target_Month1', 'mc_Target_Month1', 'MC_Target_Month', 'mc_Target_Month', 'TargetMonth', 'targetMonth']));
      const benefit = formatAmountText(getText(item, ['Benefit', 'benefit']));
      const totalMc = formatAmountText(getText(item, ['Total_MC_w_VAT1', 'total_MC_w_VAT1', 'Total_MC_w_VAT', 'total_MC_w_VAT', 'TotalMcWithVat', 'totalMcWithVat']));
      const startDate = getText(item, ['FC_MC_Start_Date1', 'fc_MC_Start_Date1', 'FC_MC_Start_Date', 'fc_MC_Start_Date', 'StartDate', 'startDate']);
      const endDate = getText(item, ['FC_MC_End_Date1', 'fc_MC_End_Date1', 'FC_MC_End_Date', 'fc_MC_End_Date', 'EndDate', 'endDate']);
      const rows = [
        { label: '\u63d0\u4ea4', value: joinLegacyParts([recoder, recoderDate]) },
        { label: '\u72b6\u6001', value: joinLegacyParts([pipelineClass, progress, status]) },
        { label: 'F/P', value: joinLegacyParts([getText(item, ['Service_Type', 'service_Type', 'ServiceType', 'serviceType']), targetMonth, benefit]) },
        { label: '\u5408\u540c', value: joinLegacyParts([totalMc, joinLegacyParts([startDate, endDate], '~', '')]) },
        { label: '\u9700\u6c42', value: normalizeHtmlContent(getText(item, ['Needs1', 'needs1', 'Needs', 'needs'])) },
        { label: '\u65b9\u6848', value: normalizeHtmlContent(getText(item, ['Scheme1', 'scheme1', 'Scheme', 'scheme'])) }
      ].map((row) => ({
        label: row.label,
        value: formatFieldValue(row.value)
      })).filter((row) => row.value !== DEFAULT_EMPTY_TEXT);

      return {
        id: normalizeString(getText(item, ['Id', 'id', 'PipelineId', 'pipelineId']) || `fp-${index + 1}`),
        title,
        meta: '',
        rows,
        content: DEFAULT_EMPTY_TEXT,
        filterText: status
      };
    })
    .filter((item) => item.title !== DEFAULT_EMPTY_TEXT || item.meta || item.rows.length || item.content !== DEFAULT_EMPTY_TEXT);
}

function buildDetailTabBadges(historyItems, fpHistoryItems) {
  return {
    audit: 0,
    history: (historyItems || []).length,
    fp: (fpHistoryItems || []).length
  };
}

function createInitialFormData() {
  return {
    auditResult: DEFAULT_AUDIT_RESULT,
    companyOpinion: ''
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
    detailInfo: {},
    detailHeaderRefNo: '',
    planRows: [],
    planRowPairs: [],
    relatedRows: [],
    relatedRowPairs: [],
    historyItems: [],
    filteredHistoryItems: [],
    visibleHistoryItems: [],
    historyFilters: [],
    fpHistoryItems: [],
    filteredFpHistoryItems: [],
    visibleFpHistoryItems: [],
    fpFilters: [],
    detailTabBadges: buildDetailTabBadges([], []),
    detailTab: 'audit',
    detailTabIndex: 0,
    detailTabContentVisible: true,
    formData: createInitialFormData()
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
    this.getVisitPlanPagination().loadMore();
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

    this._disposed = true;

    if (this._pagination) {
      this._pagination.dispose();
      this._pagination = null;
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

    if (this._historyFilterTimer) {
      clearTimeout(this._historyFilterTimer);
      this._historyFilterTimer = null;
    }

    if (this._fpFilterTimer) {
      clearTimeout(this._fpFilterTimer);
      this._fpFilterTimer = null;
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
      planRows: [],
      planRowPairs: [],
      relatedRows: [],
      relatedRowPairs: [],
      historyItems: [],
      filteredHistoryItems: [],
      visibleHistoryItems: [],
      historyFilters: [],
      fpHistoryItems: [],
      filteredFpHistoryItems: [],
      visibleFpHistoryItems: [],
      fpFilters: [],
      detailTabBadges: buildDetailTabBadges([], []),
      detailTab: 'audit',
      detailTabIndex: 0,
      detailTabContentVisible: true,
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

  getVisitPlanPagination() {
    if (!this._pagination) {
      this._pagination = createPagination({
        pageSize: DEFAULT_PAGE_SIZE,
        fetchPage: (request) => this.fetchVisitPlanPage(request),
        onChange: (state, event) => this.applyVisitPlanPagination(state, event)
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
    return this.getVisitPlanPagination().reload({ keyword });
  },

  retryVisitPlanList() {
    if (this._disposed || this.data.isLoading || this.data.isLoadingMore) {
      return;
    }
    return this.getVisitPlanPagination().retry();
  },

  async fetchVisitPlanPage({ query, pageNo, pageSize, loadedCount }) {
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

  applyVisitPlanPagination(state, event) {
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
      detailInfo: {},
      detailHeaderRefNo: buildDetailHeaderRefNo(activeCard, {}),
      planRows: [],
      planRowPairs: [],
      relatedRows: [],
      relatedRowPairs: [],
      historyItems: [],
      filteredHistoryItems: [],
      visibleHistoryItems: [],
      historyFilters: [],
      fpHistoryItems: [],
      filteredFpHistoryItems: [],
      visibleFpHistoryItems: [],
      fpFilters: [],
      detailTabBadges: buildDetailTabBadges([], []),
      detailTab: 'audit',
      detailTabIndex: 0,
      detailTabContentVisible: true,
      formData: createInitialFormData()
    });

    await this.loadDetail(activeCard);
  },

  async loadDetail(card) {
    try {
      const detailResult = await this.requestApi(
        REQUEST_ENDPOINTS.detail,
        {
          id: normalizeString(getText(card, ['id', 'Id'])),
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

      const detailPayload = detailResult.data || {};
      const detail = unwrapRecord(detailPayload);
      const historyEmbedded = unwrapList(detailPayload.historyList || detailPayload.history || detailPayload.auditHistory || detailPayload.records);
      const fpEmbedded = unwrapList(detailPayload.fpHistoryList || detailPayload.fpHistory || detailPayload.fPHistory || detailPayload.fphistory);
      let historySource = historyEmbedded;
      let fpSource = fpEmbedded;

      if (!historySource.length) {
        const historyResult = await this.requestOptionalApi(REQUEST_ENDPOINTS.history, {
          id: normalizeString(getText(detail, ['Id', 'id']) || card.id),
          refNo: normalizeString(card.refNo),
          sApparatusId: normalizeString(card.sApparatusId)
        });
        historySource = unwrapList(historyResult && historyResult.data);
      }

      if (!fpSource.length) {
        const fpResult = await this.requestOptionalApi(REQUEST_ENDPOINTS.fpHistory, {
          id: normalizeString(getText(detail, ['Id', 'id']) || card.id),
          refNo: normalizeString(card.refNo),
          sApparatusId: normalizeString(card.sApparatusId)
        });
        fpSource = unwrapList(fpResult && fpResult.data);
      }

      const companyOpinion = normalizeHtmlContent(getText(detail, ['CompanyOpinion', 'companyOpinion', 'AuditAdvice', 'auditAdvice', 'Opinion', 'opinion', 'Remark', 'remark', 'Remarks', 'remarks']));
      const planRows = buildPlanRows(detail);
      const relatedRows = buildDetailRows(detail);
      const historyItems = buildHistoryItems(historySource);
      const fpHistoryItems = buildFpHistoryItems(fpSource);
      const historyPackage = buildFixedFilterPackage(historyItems, PLAN_HISTORY_FILTERS, this.data.historyFilters, 'progress');
      const fpPackage = buildFixedFilterPackage(fpHistoryItems, FP_HISTORY_FILTERS, this.data.fpFilters, 'progress');
      const filteredHistoryItems = filterItemsByFilters(historyPackage.items, historyPackage.filters);
      const filteredFpHistoryItems = filterItemsByFilters(fpPackage.items, fpPackage.filters);
      const formData = {
        auditResult: DEFAULT_AUDIT_RESULT,
        companyOpinion
      };

      this.setData({
        detailInfo: detail,
        detailHeaderRefNo: buildDetailHeaderRefNo(card, detail),
        planRows,
        planRowPairs: buildPlanRowPairs(planRows),
        relatedRows,
        relatedRowPairs: buildDetailRowPairs(relatedRows),
        historyItems: historyPackage.items,
        filteredHistoryItems,
        visibleHistoryItems: buildVisibleHistoryItems(filteredHistoryItems),
        historyFilters: historyPackage.filters,
        fpHistoryItems: fpPackage.items,
        filteredFpHistoryItems,
        visibleFpHistoryItems: buildVisibleHistoryItems(filteredFpHistoryItems),
        fpFilters: fpPackage.filters,
        detailTabBadges: buildDetailTabBadges(filteredHistoryItems, filteredFpHistoryItems),
        formData
      });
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

      this.setData({
        isDetailLoading: false,
        isPopupContentEntered: false
      }, () => {
        this.triggerPopupContentEnter(POPUP_CONTENT_ENTER_DELAY_MS);
      });
    }
  },

  onCompanyOpinionInput(e) {
    const formData = Object.assign({}, this.data.formData, {
      companyOpinion: normalizeString(e.detail.value)
    });
    this.setData({ formData });
  },

  updateHistoryVisibleItems(options) {
    const nextItems = options.nextItems || [];
    const visibleKey = options.visibleKey;
    const timerKey = options.timerKey;
    const transition = buildHistoryMotionItems(this.data[visibleKey], nextItems);
    const nextData = {};
    nextData[visibleKey] = transition.items;

    if (this[timerKey]) {
      clearTimeout(this[timerKey]);
      this[timerKey] = null;
    }

    this.setData(nextData);
    if (transition.needsFinish) {
      this[timerKey] = setTimeout(() => {
        this[timerKey] = null;
        const finalData = {};
        finalData[visibleKey] = transition.finalItems;
        this.setData(finalData);
      }, HISTORY_FILTER_ANIMATION_MS);
    }
  },

  toggleHistoryFilter(e) {
    const key = normalizeString(e.currentTarget.dataset.key);
    const historyFilters = (this.data.historyFilters || []).map((item) => item.key === key
      ? Object.assign({}, item, { checked: !item.checked })
      : item);
    const filteredHistoryItems = filterItemsByFilters(this.data.historyItems, historyFilters);
    this.setData({
      historyFilters,
      filteredHistoryItems,
      detailTabBadges: buildDetailTabBadges(filteredHistoryItems, this.data.filteredFpHistoryItems)
    }, () => {
      this.updateHistoryVisibleItems({
        nextItems: filteredHistoryItems,
        visibleKey: 'visibleHistoryItems',
        timerKey: '_historyFilterTimer'
      });
    });
  },

  toggleFpFilter(e) {
    const key = normalizeString(e.currentTarget.dataset.key);
    const fpFilters = (this.data.fpFilters || []).map((item) => item.key === key
      ? Object.assign({}, item, { checked: !item.checked })
      : item);
    const filteredFpHistoryItems = filterItemsByFilters(this.data.fpHistoryItems, fpFilters);
    this.setData({
      fpFilters,
      filteredFpHistoryItems,
      detailTabBadges: buildDetailTabBadges(this.data.filteredHistoryItems, filteredFpHistoryItems)
    }, () => {
      this.updateHistoryVisibleItems({
        nextItems: filteredFpHistoryItems,
        visibleKey: 'visibleFpHistoryItems',
        timerKey: '_fpFilterTimer'
      });
    });
  },

  // 对齐旧 FunnelClick：点击 F/P 卡片跳转漏斗详情页
  onFpCardTap(e) {
    const index = Number(e.currentTarget.dataset.index);
    const item = this.data.visibleFpHistoryItems[index];
    if (!item) {
      return;
    }

    const pipelineId = normalizeString(item.id);
    if (!pipelineId) {
      return;
    }

    const sApparatusId = normalizeString(getText(this.data.detailInfo, ['SApparatusID', 'sApparatusID', 'SApparatusId', 'sApparatusId']))
      || normalizeString(this.data.activeCard && this.data.activeCard.sApparatusId);
    wx.navigateTo({
      url: FUNNEL_DETAIL_PAGE + '?pipelineId=' + encodeURIComponent(pipelineId) + '&sApparatusId=' + encodeURIComponent(sApparatusId)
    });
  },

  validateBeforeSubmit() {
    const formData = this.data.formData || {};
    if (!normalizeString(formData.companyOpinion)) {
      return TEXTS.opinionRequired;
    }
    return '';
  },

  async submitAudit() {
    if (this.data.isSubmitting) {
      return;
    }

    const validationMessage = this.validateBeforeSubmit();
    if (validationMessage) {
      wx.showToast({ title: validationMessage, icon: 'none' });
      return;
    }

    const formData = this.data.formData || {};
    const detailInfo = this.data.detailInfo || {};
    const activeCard = this.data.activeCard || {};

    // 对齐旧网页 confirm("确实要保存审核吗？")，取消时提示"你已取消保存！！"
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

    this.setData({ isSubmitting: true });
    try {
      const result = await this.requestApi(
        REQUEST_ENDPOINTS.save,
        {
          id: normalizeString(getText(detailInfo, ['Id', 'id']) || activeCard.id),
          refNo: normalizeString(activeCard.refNo || getText(detailInfo, ['RefNo', 'refNo'])),
          sApparatusId: normalizeString(activeCard.sApparatusId || getText(detailInfo, ['SApparatusID', 'sApparatusID', 'SApparatusId', 'sApparatusId'])),
          auditResult: normalizeString(formData.auditResult) || DEFAULT_AUDIT_RESULT,
          companyOpinion: normalizeString(formData.companyOpinion),
          auditOpinion: normalizeString(formData.companyOpinion),
          opinion: normalizeString(formData.companyOpinion),
          remark: normalizeString(formData.companyOpinion),
          remarks: normalizeString(formData.companyOpinion)
        },
        TEXTS.saveFailed
      );

      if (!result) {
        return;
      }

      wx.showToast({ title: result.msg || TEXTS.saveSuccess, icon: 'none' });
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

}, {"title":"计划审核","customNavigation":true}));
