const downloads = require('../../../utils/cache/downloads');
const cache = require('../../../utils/cache/index');
const identity = require('../../../utils/identity');
const { requestQuickApplyApi, getNavLayout, normalizeString, formatFieldValue, decodeRouteValue } = require('../../Apply/quickapply/common');
const auth = require('../../../utils/auth');
const avatar = require('../../../utils/avatar');
const locationStore = require('../../../utils/location');
const profileCache = require('../../../utils/profile-cache');
var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

const { buildVisibleMotionItems, runListMotionUpdate } = require('../../../utils/list-motion');

const HOME_PAGE = '/pages/Home/Home';
const DETAIL_ENDPOINT = '/api/HomeDashboard/GetEngineerDispatchDetail';
const WORKFLOW_ENDPOINT = '/api/HomeDashboard/GetDispatchWorkflowDetail';
const WORKFLOW_DEFAULTS_ENDPOINT = '/api/HomeDashboard/GetDispatchWorkflowDefaults';
const HISTORY_ENDPOINT = '/api/HomeDashboard/GetBlackboardMaintainDispatchHistory';
const PARTS_ENDPOINT = '/api/HomeDashboard/GetDispatchPartsHistory';
const TRAVEL_SAVE_ENDPOINT = '/api/HomeDashboard/SaveDispatchTravelTime';
const ARRIVAL_CONFIRM_SAVE_ENDPOINT = '/api/HomeDashboard/SaveDispatchArrivalConfirm';
const WORK_TIME_SAVE_ENDPOINT = '/api/HomeDashboard/SaveDispatchWorkTime';
const EXPOSURE_COUNT_SAVE_ENDPOINT = '/api/HomeDashboard/SaveDispatchExposureCount';
const TECH_CLOSE_SAVE_ENDPOINT = '/api/HomeDashboard/SaveDispatchTechClose';
const FEE_SUBMIT_SAVE_ENDPOINT = '/api/HomeDashboard/SaveDispatchFeeSubmit';
const PARTS_WORKFLOW_OPTIONS_ENDPOINT = '/api/HomeDashboard/GetDispatchPartsWorkflowOptions';
const PARTS_WORKFLOW_DETAIL_ENDPOINT = '/api/HomeDashboard/GetDispatchPartsWorkflowDetail';
const PARTS_WORKFLOW_SAVE_ENDPOINT = '/api/HomeDashboard/SaveDispatchPartsWorkflow';
const UPLOAD_PARTS_ATTACHMENT_ENDPOINT = '/api/HomeDashboard/UploadDispatchPartsAttachment';
const REPORT_DETAIL_ENDPOINT = '/api/HomeDashboard/GetBlackboardMaintainReportDetail';
const REPORT_ATTACHMENTS_ENDPOINT = '/api/HomeDashboard/GetBlackboardMaintainReportAttachments';
const UPLOAD_REPORT_ATTACHMENT_ENDPOINT = '/api/HomeDashboard/UploadDispatchReportAttachment';
const DISPATCH_CLOSE_ENDPOINT = '/api/HomeDashboard/CloseDispatch';
const FINANCE_PROJECT_OPTIONS_ENDPOINT = '/api/HomeDashboard/GetDispatchFinanceProjectOptions';
const FINANCE_PROJECT_SAVE_ENDPOINT = '/api/HomeDashboard/SaveDispatchFinanceProject';
const REPORT_PAGE = '/pages/Home/BlackboardPending/ReportDetail/ReportDetail';
const VISIT_PLAN_DETAIL_PAGE = '/pages/Home/BlackboardPending/VisitPlanDetail/VisitPlanDetail';
const REIMBURSE_DETAIL_PAGE = '/pages/Dispatch/ReimburseDetail/ReimburseDetail';
const THEME_ENGINEER = 'engineer';
const THEME_META = {
  [THEME_ENGINEER]: {
    rootBackground: '#F0F6FF',
    background: '#F0F6FF'
  }
};

const ENTER_DELAY_MS = 80;
const TAB_TRANSITION_MS = 160;
const DRAWER_OPEN_DELAY_MS = 24;
const DRAWER_CLOSE_MS = 320;
const DRAWER_REBOUND_MS = 220;
const DRAWER_CLOSE_THRESHOLD = 72;
const DRAWER_EASING = 'cubic-bezier(0.22, 0.61, 0.36, 1)';
const TAB_PROCESS = 'process';
const TAB_HISTORY = 'history';
const TAB_PARTS = 'parts';

const TRAVEL_TIME_TYPE_OPTIONS = ['请选择', '出发', '到达'];
const TRAVEL_TRAFFIC_OPTIONS = ['请选择', '汽车', '火车硬座', '火车硬卧', '火车软卧', '飞机', '轮船'];
const WORK_TIME_TYPE_OPTIONS = ['请选择', '开始', '结束'];
const TECH_CLOSE_STATUS_OPTIONS = ['请选择', '已解决', '未解决', '观察中'];
const TECH_CLOSE_STATUS_VALUES = ['', '已', '未', '中'];
const CONTACT_POST_OPTIONS = ['请选择', '院长', '主任', '医师', '技师', '工程师', '其他'];
const INSTALL_STATUS_OPTIONS = ['请选择', '已完成', '未完成'];
const ACCEPTANCE_STATUS_OPTIONS = ['请选择', '已验收', '未验收'];
const UNFINISHED_REASON_OPTIONS = ['请选择', '商务原因', '销售原因', '图像质量', '周边设备', '培训相关事宜', '代理商原因', '硬件存在问题', '安装延迟', '软件问题', '医院原因', '其它'];
// 旧 FilesUpload.ashx 未限制报告附件扩展名；选择器不预先排除旧系统可上传的文件。
const UPLOAD_FILE_EXTENSIONS = [];
const PARTS_IMAGE_EXTENSIONS = ['jpg', 'jpeg', 'png', 'gif'];
const PARTS_SIGN_STATUS_OPTIONS = ['请选择', '正常', '异常'];
const PARTS_USAGE_STATUS_OPTIONS = ['请选择', '原返', '良返', '售返', '售未', 'DOA'];
const PARTS_RETURN_STATUS_OPTIONS = ['请选择', '发货', '自带', '不返'];

const WORKFLOW_SECTION_ACTIONS = {
  outboundTravel: { actionType: 'travel', travelType: '去程' },
  arrivalConfirm: { actionType: 'arrival' },
  workHours: { actionType: 'work' },
  exposureCount: { actionType: 'exposure' },
  partsSign: { actionType: 'partsSign' },
  partsUsageConfirm: { actionType: 'partsUsageConfirm' },
  partsReturn: { actionType: 'partsReturn' },
  reportUpload: { actionType: 'reportUpload' },
  techClose: { actionType: 'techClose' },
  feeSubmit: { actionType: 'feeSubmit' },
  returnTravel: { actionType: 'travel', travelType: '回程' },
  reportWrite: { actionType: 'report' }
};

const HISTORY_FILTERS = [
  { key: 'repair', label: '维修', prefixes: ['TQA', 'TQC', 'TQP', 'TQU', 'TQX'] },
  { key: 'maintenance', label: '点检', prefixes: ['TQD'] },
  { key: 'install', label: '安装', prefixes: ['TQI'] },
  { key: 'visit', label: '巡访', prefixes: ['TQV'] },
  { key: 'other', label: '其它', prefixes: ['TQR'] }
];

const PARTS_FILTERS = [
  { key: 'sell', label: '售出' },
  { key: 'return', label: '返回' },
  { key: 'doa', label: 'DOA' }
];

const TEXTS = {
  pageTitle: '派工流程',
  loadingText: '加载中...',
  emptyTitle: '未查到派工详情',
  emptySubtitle: '请返回列表后重新选择',
  loadFailed: '加载派工详情失败',
  bindRequired: '请先绑定员工账号',
  processTab: '派工流程',
  historyTab: '派工履历',
  partsTab: '部品履历',
  processTitle: '派工摘要',
  historyTitle: '派工履历',
  partsTitle: '部品履历',
  financeProjectLabel: '财务项目',
  historyTimeLabel: '时间',
  historyTravelLabel: '行程',
  historyResultLabel: '结果',
  historyDescriptionLabel: '描述',
  partsNoLabel: '编号',
  partsRefNoLabel: '申请',
  partsTypeLabel: '销账',
  noRefNo: '缺少派工单号',
  emptyValue: '--',
  emptyHistory: '暂无派工履历',
  emptyParts: '暂无部品履历',
  workflowEmpty: '暂无记录',
  workflowDone: '已录入',
  workflowPending: '待补充',
  reportWriteAction: '查看报告',
  workflowAddAction: '新增',
  travelSheetTitle: '旅途去程',
  travelSheetSubtitle: '记录出发或到达时间',
  travelTimeTypeLabel: '时间类别',
  travelAddressLabel: '地点位置',
  travelTrafficLabel: '交通工具',
  travelReceiptCountLabel: '单据张数',
  travelAmountLabel: '单据金额',
  travelClose: '关闭',
  travelSave: '保存',
  travelAddressPlaceholder: '请输入地点',
  travelReceiptPlaceholder: '请输入张数',
  travelAmountPlaceholder: '请输入金额',
  travelAddressRequired: '请输入地点',
  travelSaveSuccess: '旅途时间已保存',
  travelSaveFailed: '保存旅途时间失败',
  arrivalSheetTitle: '到达确认',
  arrivalSheetSubtitle: '确认当前到达时间',
  arrivalTimeLabel: '确认时间',
  arrivalLinkWorkStartLabel: '到达时间即是工作开始时间',
  arrivalSaveSuccess: '到达确认已保存',
  arrivalSaveFailed: '保存到达确认失败',
  workSheetTitle: '工作时间',
  workSheetSubtitle: '记录开始或结束时间',
  workTimeTypeLabel: '时间类别',
  workContentLabel: '工作内容',
  workContentPlaceholder: '请输入工作内容',
  workEndNotice: '录入结束时间时，请确认已录入相应开始时间，否则会更新最后一次工作记录。',
  workTimeSaveSuccess: '工作时间已保存',
  workTimeSaveFailed: '保存工作时间失败',
  workTimeTypeRequired: '请选择时间类别',
  workContentRequired: '安装派工，请输入当日工作内容',
  exposureSheetTitle: '曝光次数',
  exposureSheetSubtitle: '记录本次曝光次数',
  exposureCountLabel: '曝光次数',
  exposureCountPlaceholder: '请输入曝光次数',
  exposureNoteLabel: '备注',
  exposureNotePlaceholder: '请输入备注',
  exposureCountRequired: '请输入曝光次数',
  exposureCountInvalid: '曝光次数只能输入数字',
  exposureSaveSuccess: '曝光次数已保存',
  exposureSaveFailed: '保存曝光次数失败',
  reportUploadSheetTitle: '报告上传',
  reportUploadSheetSubtitle: '上传派工报告附件',
  reportFileLabel: '报告附件',
  reportChooseFile: '选择文件',
  reportNoFile: '暂未选择文件',
  reportFileRequired: '请选择报告附件',
  reportUploadSuccess: '报告附件已上传',
  reportUploadFailed: '上传报告附件失败',
  noBaseUrl: '接口地址未配置',
  noSession: '登录状态已失效',
  selectFileFailed: '当前环境不支持选择文件',
  partsOptionLabel: '出库/发货号',
  partsOptionPlaceholder: '请选择出库/发货号',
  partsItemStatusLabel: '状态',
  partsItemMemoLabel: '情况说明',
  partsDeliveryWayLabel: '发货方式',
  partsDeliveryCompanyLabel: '运输公司',
  partsDeliveryNoLabel: '货运单号',
  partsDeliveryDateLabel: '收货日期',
  partsDeliveryMemoLabel: '相关说明',
  partsReturnWayLabel: '发货方式',
  partsReturnNoLabel: '货运单号',
  partsReturnAcceptLabel: '收货人',
  partsReturnDateLabel: '发货日期',
  partsReturnMemoLabel: '相关说明',
  partsAttachmentLabel: '照片附件',
  partsChooseImage: '选择照片',
  partsNoAttachment: '暂未选择照片',
  partsLoadingOptions: '加载部品单据中...',
  partsLoadingDetail: '加载部品明细中...',
  partsNoOptions: '暂无可处理部品单据',
  partsSelectRequired: '请选择出库/发货号',
  partsStatusRequired: '请完整选择每个部品的状态',
  partsSignDateRequired: '请输入收货时间',
  partsSignAbnormalMemoRequired: '部品情况异常时，必须输入情况说明',
  partsUsageMemoRequired: '部品情况为售未和DOA时，必须输入情况说明',
  partsReturnMemoRequired: '不返的部品，必须输入情况说明',
  partsReturnSaleMemoRequired: '售返的部品，必须输入不良品序列号',
  partsReturnWayRequired: '请输入发货方式',
  partsReturnAcceptRequired: '请输入收货人',
  partsReturnDateRequired: '请输入发货日期',
  partsSaveSuccess: '部品流程已保存',
  partsSaveFailed: '保存部品流程失败',
  partsAttachmentUploadFailed: '上传部品附件失败',
  techCloseSheetTitle: '技术关闭',
  techCloseSheetSubtitle: '提交技术关闭信息',
  solvedStatusLabel: '解决状态',
  contactNameLabel: '联系人姓名',
  contactPostLabel: '联系人职务',
  contactPhoneLabel: '联系人电话',
  installedStatusLabel: '安装完成',
  acceptanceStatusLabel: '验收情况',
  acceptanceTimeLabel: '验收时间',
  reasonTypeLabel: '未完成原因',
  reasonDetailLabel: '原因说明',
  solvedStatusRequired: '请选择解决状态',
  techCloseSaveSuccess: '技术关闭已保存',
  techCloseSaveFailed: '保存技术关闭失败',
  feeSubmitSheetTitle: '费用提交',
  feeSubmitSheetSubtitle: '提交收费或不收费信息',
  feeModeLabel: '收费类型',
  feeChargeLabel: '收费',
  feeNoChargeLabel: '不收费',
  partsFeeLabel: '部品费',
  workFeeLabel: '工时费',
  travelFeeLabel: '差旅费',
  otherFeeLabel: '其它费',
  personInChargeLabel: '责任人',
  feeTotalLabel: '费用合计',
  feeMemoLabel: '备注',
  noChargeReasonLabel: '不收费理由',
  feePersonRequired: '请输入责任人',
  noChargeReasonRequired: '请输入不收费理由',
  feeSubmitSaveSuccess: '费用已提交',
  feeSubmitSaveFailed: '提交费用失败',
  dispatchCloseAction: '关闭派工',
  dispatchCloseHint: '全部流程已完成',
  dispatchCloseConfirmTitle: '关闭派工',
  dispatchCloseConfirmContent: '确认关闭当前派工？',
  dispatchCloseSuccess: '派工已关闭',
  dispatchCloseFailed: '关闭派工失败',
  dispatchReimburseAction: '报销',
  dispatchReimburseHint: '进入差旅报销单',
  reimburseOwnerOnly: '只有本人才能提交、查看！'
};

TEXTS.historyNoLabel = '\u7f16\u53f7';
TEXTS.historyRequesterLabel = '\u7528\u6237';
TEXTS.reportPopupTitle = '\u62a5\u544a\u67e5\u770b';
TEXTS.reportPopupClose = '\u5173\u95ed';
TEXTS.reportPopupLoading = '\u52a0\u8f7d\u62a5\u544a\u4e2d...';
TEXTS.reportPopupEmpty = '\u672a\u67e5\u5230\u62a5\u544a\u5185\u5bb9';
TEXTS.reportSectionTitle = '\u62a5\u544a\u5185\u5bb9';
TEXTS.attachmentSectionTitle = '\u9644\u4ef6';
TEXTS.faultTypeLabel = '\u6545\u969c\u5927\u7c7b';
TEXTS.faultSubTypeLabel = '\u6545\u969c\u5c0f\u7c7b';
TEXTS.modelStatusLabel = '\u8bbe\u5907\u72b6\u6001';
TEXTS.descriptionLabel = '\u6545\u969c\u63cf\u8ff0';
TEXTS.solutionLabel = '\u5de5\u4f5c\u5185\u5bb9';
TEXTS.memoLabel = '\u7ef4\u4fee\u5907\u6ce8';
TEXTS.noAttachment = '\u6682\u65e0\u9644\u4ef6';
TEXTS.openAttachmentFailed = '\u6253\u5f00\u9644\u4ef6\u5931\u8d25';

const FINANCE_PROJECT_NAMES = {
  '0101': '佳能有偿',
  '0102': '佳能保修',
  '0201': '豪洛捷有偿',
  '0202': '豪洛捷保修',
  '0203': '豪洛捷召回',
  '0301': '飞利浦商务',
  '0401': '科医人商务',
  '0501': '销售',
  '0601': '其他品牌有偿',
  '0602': '其他品牌保修',
  '0701': '巡访佳能',
  '0702': '巡访豪洛捷',
  '0703': '巡访飞利浦',
  '0704': '巡访科医人',
  '0705': '巡访销售',
  '0706': '巡访其他',
  '0901': '其他'
};

const WORKFLOW_SECTION_DEFS = [
  // Visibility mirrors legacy DispatchDetail.html LabelDivDisplay().
  { key: 'outboundTravel', title: '旅途去程', kind: 'travel', hidden: (ctx) => ctx.isTQW },
  { key: 'arrivalConfirm', title: '到达确认', kind: 'arrival', hidden: (ctx) => ctx.isTQW },
  { key: 'workHours', title: '工作时间', kind: 'work' },
  { key: 'exposureCount', title: '曝光次数', kind: 'simple', hidden: (ctx) => !ctx.isCT || ctx.isTQW || ctx.isTQR },
  { key: 'partsSign', title: '部品签收', kind: 'simple', hidden: (ctx) => !ctx.hasPartsFlow },
  { key: 'partsUsageConfirm', title: '部品使用确认', kind: 'simple', hidden: (ctx) => !ctx.hasPartsFlow },
  { key: 'partsReturn', title: '部品返回', kind: 'simple', hidden: (ctx) => !ctx.hasPartsFlow },
  { key: 'reportUpload', title: '报告上传', kind: 'simple', hidden: (ctx) => ctx.isTQV || ctx.isTQW || ctx.isTQR || ctx.isCollaborative },
  { key: 'techClose', title: '技术关闭', kind: 'simple', hidden: (ctx) => ctx.isTQV || ctx.isTQW || ctx.isTQR },
  { key: 'feeSubmit', title: '费用提交', kind: 'simple', hidden: (ctx) => ctx.isTQV || ctx.isTQR || ctx.isCollaborative },
  { key: 'returnTravel', title: '旅途回程', kind: 'travel', hidden: (ctx) => ctx.isTQW },
  // 旧页协同巡访仍可从此节点进入计划。
  { key: 'reportWrite', title: '报告填写', kind: 'simple' }
];


function createTabs() {
  return [
    { key: TAB_PROCESS, label: TEXTS.processTab },
    { key: TAB_HISTORY, label: TEXTS.historyTab },
    { key: TAB_PARTS, label: TEXTS.partsTab }
  ];
}

function createHistoryFilters() {
  return HISTORY_FILTERS.map((item) => Object.assign({ checked: true }, item));
}

function createPartsFilters() {
  // 旧网页默认不勾选，空筛选表示当前设备的全部部品履历。
  return PARTS_FILTERS.map((item) => Object.assign({ checked: false }, item));
}

function inferHistoryType(refNo) {
  const prefix = normalizeString(refNo).slice(0, 3).toUpperCase();
  const matched = HISTORY_FILTERS.find((item) => item.prefixes.indexOf(prefix) >= 0);
  // 旧派工履历仅显示列出的类别，TQW 和未知前缀不归入“其它”。
  return matched ? matched.key : '';
}

function resolveHistoryTone(statusText) {
  const status = normalizeString(statusText);
  if (status.indexOf('已') >= 0) {
    return { tone: 'done', resultText: '已解决' };
  }
  if (status.indexOf('中') >= 0 || status.indexOf('观察') >= 0) {
    return { tone: 'progress', resultText: '观察中' };
  }
  if (status.indexOf('未') >= 0) {
    return { tone: 'warning', resultText: '未解决' };
  }
  return { tone: 'plain', resultText: TEXTS.emptyValue };
}

function normalizeHistoryItem(item, index) {
  const refNo = formatFieldValue(item.refNo || item.refNo1 || item.RefNo1 || item.RefNo, TEXTS.emptyValue);
  const rawStatus = item.solvedStatus || item.SolvedStatus;
  const toneResult = resolveHistoryTone(rawStatus);
  const dispatchDate = formatFieldValue(item.dispatchDate || item.dispatchDate1 || item.DispatchDate1 || item.DispatchDate);
  const solvedDate = formatFieldValue(item.solvedDate || item.solvedDate1 || item.SolvedDate1 || item.SolvedDate);
  const startDate = formatFieldValue(item.startDate || item.StartDate || item['出发']);
  const endDate = formatFieldValue(item.endDate || item.EndDate || item['到达']);
  const technicalClosedTime = formatFieldValue(item.technicalClosedTime || item.TechnicalClosedTime || item['技术关闭时间']);
  const rawResultText = formatFieldValue(item.resultText || item.Result || item.result || item['结果']);
  const resultText = toneResult.resultText === TEXTS.emptyValue ? '未知' : toneResult.resultText;

  return {
    id: normalizeString(item.id || item.Id || refNo || `history-${index}`),
    type: inferHistoryType(refNo),
    refNo,
    requesterBy: formatFieldValue(item.requesterBy || item.RequesterBy),
    dispatchDate,
    solvedDate,
    startDate,
    endDate,
    technicalClosedTime,
    description: formatFieldValue(item.description || item.description1 || item.Description1 || item.Description),
    resultText,
    tone: toneResult.tone,
    timeText: `${dispatchDate} - ${solvedDate}`,
    travelText: `${startDate} ~ ${endDate}`,
    resultLineText: `${resultText} - ${technicalClosedTime}`
  };
}

function resolvePartsTone(typeText) {
  return normalizeString(typeText).indexOf('售') >= 0 ? 'done' : 'plain';
}

function normalizePartsItem(item, index) {
  const typeText = formatFieldValue(item.type || item.Type);
  return {
    id: normalizeString(item.id || item.Id || `${item.PartsNo || item.partsNo || 'parts'}-${index}`),
    partsName: formatFieldValue(item.partsName || item.PartsName),
    partsNo: formatFieldValue(item.partsNo || item.PartsNo),
    seriesNo: formatFieldValue(item.seriesNo || item.SeriesNo),
    captcha: formatFieldValue(item.captcha || item.Captcha),
    refNo: formatFieldValue(item.refNo || item.RefNo),
    engineer: formatFieldValue(item.engineer || item.Engineer),
    type: typeText,
    tone: resolvePartsTone(typeText),
    receiveDateText: formatFieldValue(item.receiveDateText || item.ReceiveDateText),
    usageDateText: formatFieldValue(item.usageDateText || item.UsageDateText)
  };
}

function buildDispatchLabel(detail) {
  const result = formatFieldValue(detail.resultText || detail.ResultText || detail.solvedStatus || detail.SolvedStatus, '');
  const dispatchDate = formatFieldValue(detail.dispatchDateText || detail.DispatchDateText, '');
  const parts = [];
  if (dispatchDate) {
    parts.push(`派工：${dispatchDate}`);
  }
  if (result) {
    parts.push(`状态：${result}`);
  }
  return parts.join('，');
}

function formatFinanceProject(detail) {
  const source = detail || {};
  const code = normalizeString(source.systemStatus || source.SystemStatus);
  const name = normalizeString(
    source.financeProjectName ||
    source.FinanceProjectName ||
    source.systemStatusName ||
    source.SystemStatusName ||
    source.projectName ||
    source.ProjectName ||
    FINANCE_PROJECT_NAMES[code]
  );
  if (code && name) {
    return `${code}：${name}`;
  }
  return formatFieldValue(code || name);
}

function createInfoRow(id, fields) {
  const normalizedFields = (Array.isArray(fields) ? fields : [])
    .filter((field) => field && field.label)
    .map((field, index) => ({
      key: `${id}-${index}`,
      label: field.label,
      value: formatFieldValue(field.value),
      subValue: normalizeString(field.subValue),
      badgeText: normalizeString(field.badgeText),
      isFull: !!field.isFull,
      isSummary: normalizeString(field.variant) === 'summary',
      hideLabel: !!field.hideLabel,
      variant: normalizeString(field.variant)
    }));

  if (!normalizedFields.length) {
    return null;
  }

  if (normalizedFields.length === 1) {
    normalizedFields[0].isFull = true;
  }

  return {
    id,
    fields: normalizedFields
  };
}

function createTravelRouteRow(id, startAddress, startDate, endAddress, endDate) {
  return {
    id,
    isTravelRoute: true,
    startTime: formatFieldValue(startDate),
    startPlace: formatFieldValue(startAddress),
    arriveTime: formatFieldValue(endDate),
    arrivePlace: formatFieldValue(endAddress),
    fields: []
  };
}

// 摘要时间统一为 yyyy-MM-dd HH:mm；解析失败则原样展示
function formatDateTimeMinute(value, fallback) {
  const text = normalizeString(value);
  if (!text) {
    return fallback === undefined ? TEXTS.emptyValue : fallback;
  }
  const date = parseWorkflowDate(text);
  if (!date) {
    return formatFieldValue(text, fallback);
  }
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const hh = String(date.getHours()).padStart(2, '0');
  const mi = String(date.getMinutes()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd} ${hh}:${mi}`;
}

function buildProcessSummaryRows(detail) {
  const financeProject = formatFinanceProject(detail);
  // 派工时间：后端已出到分钟；前端再规范一次
  const dispatchDate = formatDateTimeMinute(detail.dispatchDateText || detail.DispatchDateText);
  // 旧页只在 CloseDate 有值时显示派工关闭；技术关闭时间单独显示在流程节点。
  const closeDate = formatDateTimeMinute(
    detail.closeDate ||
    detail.CloseDate,
    ''
  );
  const owner = formatFieldValue(detail.personInChargeSales || detail.PersonInChargeSales);
  const serviceType = formatFieldValue(detail.serviceType || detail.ServiceType, '');
  const traveler = formatFieldValue(
    detail.requesterBy ||
    detail.RequesterBy ||
    detail.dispatchEngineer ||
    detail.DispatchEngineer
  );

  return [
    createInfoRow('summary-1', [
      // 摘要只展示已保存的值；编辑入口单独打开弹窗，不在卡片内修改。
      { label: TEXTS.financeProjectLabel, value: financeProject, variant: 'finance-project' },
      { label: '派工时间', value: dispatchDate }
    ]),
    createInfoRow('summary-2', [
      { label: '出差人', value: traveler },
      { label: '责任人', value: owner }
    ]),
    createInfoRow('summary-3', [
      { label: 'ServiceType', value: serviceType },
      { label: 'SWO', value: formatFieldValue(detail.swo || detail.SWO) },
      { label: '关闭时间', value: closeDate }
    ])
  ].filter(Boolean);
}

function createDefaultReportDetail() {
  return {
    faultType: TEXTS.emptyValue,
    faultSubType: TEXTS.emptyValue,
    modelStatus: TEXTS.emptyValue,
    description: TEXTS.emptyValue,
    solution: TEXTS.emptyValue,
    memo: TEXTS.emptyValue
  };
}

function normalizeReportDetail(item) {
  const source = item || {};
  return {
    faultType: formatFieldValue(source.faultType || source.usAbstract || source.usabstract || source.UsAbstract || source.Usabstract),
    faultSubType: formatFieldValue(source.faultSubType || source.detail || source.Detail),
    modelStatus: formatFieldValue(source.modelStatus || source.ModelStatus),
    description: formatFieldValue(source.description || source.Description),
    solution: formatFieldValue(source.solution || source.solution1 || source.Solution),
    memo: formatFieldValue(source.memo || source.Memo)
  };
}

function normalizeAttachmentItem(item, index) {
  const url = avatar.joinApiUrl(normalizeString(item.url || item.Url || item.location || item.Location));
  const fileName = formatFieldValue(item.fileName || item.FileName, '');
  const lowerName = normalizeString(fileName).toLowerCase();
  return {
    id: normalizeString(item.id || item.Id || `attach-${index}`),
    fileName,
    url,
    isPdf: lowerName.endsWith('.pdf'),
    isImage: /\.(png|jpg|jpeg|gif|bmp|webp)$/i.test(lowerName)
  };
}

function parseUploadResponse(raw) {
  if (!raw) {
    return {};
  }
  if (typeof raw === 'object') {
    return raw;
  }
  try {
    return JSON.parse(raw);
  } catch (error) {
    return {};
  }
}

function buildDrawerPanelStyle(translateY, duration = DRAWER_CLOSE_MS) {
  const value = typeof translateY === 'number' ? `${translateY}px` : translateY;
  return `transform: translateY(${value}); transition: transform ${duration}ms ${DRAWER_EASING};`;
}

function buildDrawerBackdropStyle(progress, duration = DRAWER_CLOSE_MS) {
  const safeProgress = Math.max(0, Math.min(1, Number(progress) || 0));
  const opacity = (0.36 * safeProgress).toFixed(3);
  const blur = Math.round(10 * safeProgress);
  return `background: rgba(15, 23, 42, ${opacity}); backdrop-filter: blur(${blur}rpx); transition: background ${duration}ms ${DRAWER_EASING}, backdrop-filter ${duration}ms ${DRAWER_EASING};`;
}

function getDrawerBackdropProgress(offsetY) {
  const offset = Math.max(0, Number(offsetY) || 0);
  return Math.max(0, 1 - offset / (DRAWER_CLOSE_THRESHOLD * 3));
}

function padTimeNumber(value) {
  return String(value).padStart(2, '0');
}

function formatCurrentDateTime() {
  const now = new Date();
  return `${now.getFullYear()}-${padTimeNumber(now.getMonth() + 1)}-${padTimeNumber(now.getDate())} ${padTimeNumber(now.getHours())}:${padTimeNumber(now.getMinutes())}`;
}

function formatCurrentDate() {
  const now = new Date();
  return `${now.getFullYear()}-${padTimeNumber(now.getMonth() + 1)}-${padTimeNumber(now.getDate())}`;
}

function getOptionIndex(options, value) {
  const text = normalizeString(value);
  const index = (Array.isArray(options) ? options : []).findIndex((item) => normalizeString(item) === text);
  return index >= 0 ? index : 0;
}

function getTechCloseStatusIndex(value) {
  const text = normalizeString(value);
  if (!text) {
    return 0;
  }
  if (text === '已' || text.indexOf('已') >= 0) {
    return 1;
  }
  if (text === '未' || text.indexOf('未') >= 0) {
    return 2;
  }
  if (text === '中' || text.indexOf('观察') >= 0) {
    return 3;
  }
  return 0;
}

function parseFeeNumber(value) {
  const numberValue = Number(normalizeString(value));
  return Number.isFinite(numberValue) ? numberValue : 0;
}

function formatFeeTotalValue(value) {
  const rounded = Math.round(value * 100) / 100;
  return String(rounded).replace(/\.0+$/, '').replace(/(\.\d*[1-9])0+$/, '$1');
}

function calcFeeTotal(form) {
  const source = form || {};
  return formatFeeTotalValue(
    parseFeeNumber(source.partsFee)
    + parseFeeNumber(source.workFee)
    + parseFeeNumber(source.travelFee)
    + parseFeeNumber(source.otherFee)
  );
}

function mergeReportUploadFiles(existingFiles, nextFiles) {
  const merged = [];
  const seen = {};

  (existingFiles || []).concat(nextFiles || []).forEach((file) => {
    const safe = file || {};
    const path = normalizeString(safe.path || safe.tempFilePath);
    const name = normalizeString(safe.name);
    const key = path || `name:${name}`;
    if (!key || seen[key]) {
      return;
    }
    seen[key] = true;
    merged.push(Object.assign({}, safe, { path, name }));
  });

  return merged;
}

function mergeUploadFiles(existingFiles, nextFiles) {
  const merged = [];
  const seen = {};

  (existingFiles || []).concat(nextFiles || []).forEach((file, index) => {
    const safe = file || {};
    const path = normalizeString(safe.path || safe.tempFilePath);
    const name = normalizeString(safe.name) || `file-${index + 1}`;
    const key = path || `name:${name}`;
    if (!key || seen[key]) {
      return;
    }
    seen[key] = true;
    merged.push(Object.assign({}, safe, {
      id: normalizeString(safe.id) || `${Date.now()}-${index}`,
      path,
      name,
      source: normalizeString(safe.source)
    }));
  });

  return merged;
}

function getPartsStatusOptions(actionType) {
  if (actionType === 'partsSign') {
    return PARTS_SIGN_STATUS_OPTIONS;
  }
  if (actionType === 'partsUsageConfirm') {
    return PARTS_USAGE_STATUS_OPTIONS;
  }
  if (actionType === 'partsReturn') {
    return PARTS_RETURN_STATUS_OPTIONS;
  }
  return ['请选择'];
}

function normalizePartsWorkflowOption(item, index) {
  const source = item || {};
  const deliveryNo = normalizeString(source.deliveryNo || source.DeliveryNo);
  const displayDate = normalizeString(source.displayDate || source.DisplayDate);
  const deliverer = normalizeString(source.deliverer || source.Deliverer);
  return {
    id: deliveryNo || `parts-option-${index}`,
    deliveryNo,
    displayDate,
    deliverer,
    label: displayDate ? `${deliveryNo}：${displayDate}` : deliveryNo
  };
}

function normalizePartsWorkflowItem(item, index, actionType) {
  const source = item || {};
  const signStatus = normalizeString(source.signStatus || source.SignStatus);
  const usageStatus = normalizeString(source.usageStatus || source.UsageStatus);
  const returnStatus = normalizeString(source.returnStatus || source.ReturnStatus);
  const statusValue = actionType === 'partsSign'
    ? signStatus
    : (actionType === 'partsUsageConfirm' ? usageStatus : returnStatus);
  const statusOptions = getPartsStatusOptions(actionType);
  return {
    id: normalizeString(source.id || source.Id || `parts-item-${index}`),
    partsName: formatFieldValue(source.partsName || source.PartsName),
    partsNo: formatFieldValue(source.partsNo || source.PartsNo),
    seriesNo: formatFieldValue(source.seriesNo || source.SeriesNo, ''),
    captcha: formatFieldValue(source.captcha || source.Captcha, ''),
    quantity: formatFieldValue(source.quantity || source.Quantity, ''),
    signStatus,
    usageStatus,
    returnStatus,
    originalReturnMemo: normalizeString(source.returnMemo || source.ReturnMemo),
    usageMemo: normalizeString(source.usageMemo || source.UsageMemo),
    statusValue,
    statusIndex: getOptionIndex(statusOptions, statusValue),
    memo: normalizeString(
      actionType === 'partsSign'
        ? (source.signMemo || source.SignMemo)
        : (actionType === 'partsUsageConfirm'
          ? (source.usageMemo || source.UsageMemo)
          : (source.returnMemo || source.ReturnMemo))
    )
  };
}

function normalizePartsAttachmentItem(item, index) {
  const source = item || {};
  return {
    id: normalizeString(source.id || source.Id || `parts-attachment-${index}`),
    name: normalizeString(source.fileName || source.FileName) || `attachment-${index + 1}`,
    location: normalizeString(source.location || source.Location),
    fileType: normalizeString(source.fileType || source.FileType),
    isExisting: true
  };
}

function buildPersonInChargeOptions(options) {
  const list = ['请选择'];
  const source = options || {};
  const candidates = []
    .concat(Array.isArray(source.personInChargeOptions) ? source.personInChargeOptions : [])
    .concat([source.personInCharge]);
  candidates.forEach((item) => {
    const text = normalizeString(item);
    if (text && list.indexOf(text) < 0) {
      list.push(text);
    }
  });
  return list;
}

function calcSoldPartAmount(quantity, unitPrice) {
  if (!normalizeString(unitPrice)) return '';
  const qty = normalizeString(quantity) ? Number(quantity) : 1;
  const amount = qty * Number(unitPrice);
  return Number.isFinite(amount) ? amount.toFixed(2) : '';
}

function createWorkflowActionForm(actionType = 'travel', options = {}) {
  const normalizedActionType = normalizeString(actionType) || 'travel';
  const travelType = normalizeString(options.travelType) || '去程';
  const personInChargeOptions = buildPersonInChargeOptions(options);
  const title = normalizeString(options.title) || (normalizedActionType === 'travel'
    ? (travelType === '回程' ? '旅途回程' : '旅途去程')
    : '');
  const defaultSubtitles = {
    travel: TEXTS.travelSheetSubtitle,
    arrival: TEXTS.arrivalSheetSubtitle,
    work: TEXTS.workSheetSubtitle,
    exposure: TEXTS.exposureSheetSubtitle,
    partsSign: '核对并保存部品签收信息',
    partsUsageConfirm: '确认每个部品的使用状态',
    partsReturn: '填写部品返回方式与返回信息',
    reportUpload: TEXTS.reportUploadSheetSubtitle,
    techClose: TEXTS.techCloseSheetSubtitle,
    feeSubmit: TEXTS.feeSubmitSheetSubtitle
  };
  const defaultTitles = {
    arrival: TEXTS.arrivalSheetTitle,
    work: TEXTS.workSheetTitle,
    exposure: TEXTS.exposureSheetTitle,
    partsSign: '部品签收',
    partsUsageConfirm: '部品使用确认',
    partsReturn: '部品返回',
    reportUpload: TEXTS.reportUploadSheetTitle,
    techClose: TEXTS.techCloseSheetTitle,
    feeSubmit: TEXTS.feeSubmitSheetTitle
  };
  return {
    actionType: normalizedActionType,
    title: title || defaultTitles[normalizedActionType] || TEXTS.travelSheetTitle,
    subtitle: normalizeString(options.subtitle) || defaultSubtitles[normalizedActionType] || TEXTS.travelSheetSubtitle,
    travelType,
    timeType: TRAVEL_TIME_TYPE_OPTIONS[0],
    timeTypeIndex: 0,
    address: normalizeString(options.address),
    traffic: '',
    trafficIndex: 0,
    receiptCount: '',
    amount: '',
    currentTimeText: formatCurrentDateTime(),
    linkWorkStart: false,
    workTimeType: WORK_TIME_TYPE_OPTIONS[0],
    workTimeTypeIndex: 0,
    workContent: '',
    exposureCount: '',
    exposureNote: '',
    reportFiles: [],
    solvedStatus: normalizeString(options.solvedStatus),
    solvedStatusIndex: getTechCloseStatusIndex(options.solvedStatus),
    contactName: normalizeString(options.contactName),
    contactPost: normalizeString(options.contactPost),
    contactPostIndex: getOptionIndex(CONTACT_POST_OPTIONS, options.contactPost),
    contactPhone: normalizeString(options.contactPhone),
    installedStatus: '',
    installedStatusIndex: 0,
    acceptanceStatus: '',
    acceptanceStatusIndex: 0,
    acceptanceTime: '',
    reasonType: '',
    reasonTypeIndex: 0,
    reasonDetail: '',
    feeIsCharge: options.feeIsCharge !== false,
    partsFee: normalizeString(options.partsFee),
    workFee: normalizeString(options.workFee),
    travelFee: normalizeString(options.travelFee),
    otherFee: normalizeString(options.otherFee),
    feeTotal: calcFeeTotal(options),
    personInCharge: normalizeString(options.personInCharge),
    personInChargeIndex: getOptionIndex(personInChargeOptions, options.personInCharge),
    personInChargeOptions,
    feeMemo: normalizeString(options.feeMemo),
    noChargeReason: normalizeString(options.noChargeReason),
    soldParts: (Array.isArray(options.soldParts) ? options.soldParts : []).map((item) => ({
      ...item, amount: calcSoldPartAmount(item.quantity, item.unitPrice)
    })),
    chargeId: normalizeString(options.chargeId),
    feeSubmitted: !!options.feeSubmitted,
    feeForceCharge: !!options.feeForceCharge,
    feeServiceType: normalizeString(options.feeServiceType),
    financeProjectCode: normalizeString(options.financeProjectCode),
    partsOptions: [],
    partsOptionLabels: [TEXTS.partsOptionPlaceholder],
    selectedPartsIndex: 0,
    selectedPartsNo: '',
    selectedPartsDeliverer: '',
    partsItems: [],
    partsStatusOptions: getPartsStatusOptions(normalizedActionType),
    partsAttachments: [],
    partsAttachmentFiles: [],
    partsExistingAttachments: [],
    partsLoadingOptions: false,
    partsLoadingDetail: false,
    deliverWay: '',
    deliverCompany: '',
    deliverDate: '',
    deliverNo: '',
    deliverMemo: '',
    returnWay: '',
    returnNo: '',
    returnAccept: '',
    returnDate: formatCurrentDate(),
    returnMemo: '',
    isSaving: false
  };
}

function getWorkflowList(source, camelKey, pascalKey) {
  const list = source && (source[camelKey] || source[pascalKey]);
  return Array.isArray(list) ? list : [];
}

function formatWorkflowHours(value) {
  const numberValue = Number(value);
  if (!Number.isFinite(numberValue) || numberValue <= 0) {
    return '';
  }
  return `${numberValue.toFixed(1)}小时`;
}

function parseWorkflowDate(value) {
  const text = normalizeString(value);
  if (!text || text === TEXTS.emptyValue) {
    return null;
  }

  const normalized = text.replace(/-/g, '/');
  const date = new Date(normalized);
  return Number.isFinite(date.getTime()) ? date : null;
}

function calculateWorkflowHours(startValue, endValue) {
  const startDate = parseWorkflowDate(startValue);
  const endDate = parseWorkflowDate(endValue);
  if (!startDate || !endDate) {
    return '';
  }

  const diffHours = (endDate.getTime() - startDate.getTime()) / 3600000;
  if (!Number.isFinite(diffHours) || diffHours <= 0) {
    return '';
  }

  return formatWorkflowHours(diffHours);
}

function hasDurationOverMinutes(startValue, endValue, hoursValue, minutes) {
  const thresholdHours = Number(minutes) / 60;
  const hours = Number(hoursValue);
  if (Number.isFinite(hours) && hours > thresholdHours) {
    return true;
  }

  const startDate = parseWorkflowDate(startValue);
  const endDate = parseWorkflowDate(endValue);
  if (!startDate || !endDate) {
    return false;
  }

  const diffMinutes = (endDate.getTime() - startDate.getTime()) / 60000;
  return Number.isFinite(diffMinutes) && diffMinutes > Number(minutes);
}

function hasWorkflowContentValue(value) {
  const text = normalizeString(value);
  return !!text && text !== TEXTS.emptyValue && !/^-+$/.test(text.replace(/\s/g, ''));
}

function formatDispatchLocationDescription(value) {
  // 旧页 myaddress 在省、市、区后加分隔符；完整地址用于业务位置记录。
  return normalizeString(value).replace(/省(?!,)/, '省,').replace(/市(?!,)/g, '市,').replace(/区(?!,)/g, '区,');
}

function formatDispatchWorkflowAddress(value) {
  // 旧页 strAdd 取前两段，供去回程、到达确认和工作时间使用。
  return formatDispatchLocationDescription(value).split(',').map(normalizeString).filter(Boolean).slice(0, 2).join(',');
}

function hasAnyWorkflowContent() {
  return Array.prototype.some.call(arguments, hasWorkflowContentValue);
}

function validatePartsWorkflowForm(form) {
  const actionType = normalizeString(form && form.actionType);
  const selectedPartsNo = normalizeString(form && form.selectedPartsNo);
  const items = (form && form.partsItems) || [];
  const files = (form && form.partsAttachmentFiles) || [];
  if (!selectedPartsNo) {
    return TEXTS.partsSelectRequired;
  }
  if (!items.length) {
    return TEXTS.partsStatusRequired;
  }

  for (let i = 0; i < items.length; i += 1) {
    const item = items[i] || {};
    const status = normalizeString(item.statusValue);
    const memo = normalizeString(item.memo);
    if (actionType === 'partsSign' && status === '异常') {
      if (!memo) {
        return TEXTS.partsSignAbnormalMemoRequired;
      }
      if (!files.length) {
        return '异常的部品，必须拍照上传';
      }
    }
    if (actionType === 'partsUsageConfirm' && (status === 'DOA' || status === '售未') && !memo) {
      return TEXTS.partsUsageMemoRequired;
    }
    if (actionType === 'partsReturn') {
      const originalReturnMemo = normalizeString(item.originalReturnMemo);
      if (originalReturnMemo === '售返') {
        if (!memo) {
          return TEXTS.partsReturnSaleMemoRequired;
        }
        if (!files.length) {
          return '售返的部品，必须上传不良品照片';
        }
      }
      if (status === '不返' && !memo) {
        return TEXTS.partsReturnMemoRequired;
      }
    }
  }

  if (actionType === 'partsSign' && !normalizeString(form.deliverDate)) {
    return TEXTS.partsSignDateRequired;
  }

  if (actionType === 'partsReturn' && items.some((item) => normalizeString(item.statusValue) === '发货')) {
    if (!normalizeString(form.returnWay)) {
      return TEXTS.partsReturnWayRequired;
    }
    if (!normalizeString(form.returnAccept)) {
      return TEXTS.partsReturnAcceptRequired;
    }
    if (!normalizeString(form.returnDate)) {
      return TEXTS.partsReturnDateRequired;
    }
  }

  return '';
}

function readBooleanFlag(source, camelKey, pascalKey) {
  const value = source && source[camelKey] !== undefined ? source[camelKey] : source && source[pascalKey];
  if (value === true) {
    return true;
  }

  const text = normalizeString(value).toLowerCase();
  return text === 'true' || text === 'y' || text === '1';
}

function buildTravelWorkflowRows(list, sectionKey) {
  return list.map((item, index) => {
    const source = item || {};
    const startAddress = source.startAddress || source.StartAddress;
    const startDate = source.startDate || source.StartDate;
    const endAddress = source.endAddress || source.EndAddress;
    const endDate = source.endDate || source.EndDate;
    if (!hasAnyWorkflowContent(startAddress, startDate, endAddress, endDate)) {
      return null;
    }

    return createTravelRouteRow(`${sectionKey}-${index}`, startAddress, startDate, endAddress, endDate);
  }).filter(Boolean);
}

function buildArrivalWorkflowRows(list, sectionKey) {
  return list.map((item, index) => {
    const source = item || {};
    const arrivalDate = source.arrivalDate || source.ArrivalDate;
    if (!hasWorkflowContentValue(arrivalDate)) {
      return null;
    }

    return createInfoRow(`${sectionKey}-${index}`, [
      { label: '到达时间', value: formatFieldValue(arrivalDate) }
    ]);
  }).filter(Boolean);
}

function buildWorkWorkflowRows(list, sectionKey) {
  return list.map((item, index) => {
    const source = item || {};
    const startDate = source.startDate || source.StartDate;
    const endDate = source.endDate || source.EndDate;
    const hoursText = formatWorkflowHours(source.hours || source.Hours) || calculateWorkflowHours(startDate, endDate);
    if (!hasAnyWorkflowContent(startDate, endDate, hoursText)) {
      return null;
    }

    const period = `${formatFieldValue(startDate)}---${formatFieldValue(endDate)}`;
    const labels = { '0': '范围内', '1': '范围外', '2': '定位异常', '3': '医院位置异常', '4': '定位与医院位置异常' };
    const startStatus = labels[source.startStatus || source.StartStatus] || '';
    const finishStatus = labels[source.finishStatus || source.FinishStatus] || '';
    return createInfoRow(`${sectionKey}-${index}`, [
      { label: '工作时段', value: period, badgeText: hoursText, isFull: true,
        subValue: [startStatus ? '开始：' + startStatus : '', finishStatus ? '结束：' + finishStatus : ''].filter(Boolean).join('；') }
    ]);
  }).filter(Boolean);
}

function buildExposureWorkflowRows(list, sectionKey) {
  return list.map((item, index) => {
    const source = item || {};
    const count = source.count || source.Count;
    const recordDate = source.recordDate || source.RecordDate;
    const text = normalizeString(source.text || source.Text);
    if (!hasAnyWorkflowContent(count, recordDate, text)) {
      return null;
    }

    return createInfoRow(`${sectionKey}-${index}`, [
      {
        label: '曝光次数',
        value: hasWorkflowContentValue(count) ? `${count}次` : text,
        subValue: recordDate,
        isFull: true,
        hideLabel: true,
        variant: 'summary'
      }
    ]);
  }).filter(Boolean);
}

function buildTechCloseWorkflowRows(list, sectionKey) {
  return list.map((item, index) => {
    const source = item || {};
    const status = source.status || source.Status;
    const closeDate = source.closeDate || source.CloseDate;
    const text = normalizeString(source.text || source.Text);
    if (!hasAnyWorkflowContent(status, closeDate, text)) {
      return null;
    }

    return createInfoRow(`${sectionKey}-${index}`, [
      {
        label: '技术关闭',
        value: hasWorkflowContentValue(status) ? status : text,
        subValue: closeDate,
        isFull: true,
        hideLabel: true,
        variant: 'summary'
      }
    ]);
  }).filter(Boolean);
}

function formatWorkflowFee(value) {
  const numberValue = Number(value);
  if (!Number.isFinite(numberValue)) {
    return '0';
  }

  return String(Math.round(numberValue * 100) / 100).replace(/\.0+$/, '').replace(/(\.\d*[1-9])0+$/, '$1');
}

function buildFeeSubmitWorkflowRows(list, sectionKey) {
  return list.map((item, index) => {
    const source = item || {};
    const chargeStatus = source.chargeStatus || source.ChargeStatus;
    const submitDate = source.submitDate || source.SubmitDate;
    const totalFee = source.totalFee !== undefined ? source.totalFee : source.TotalFee;
    const text = normalizeString(source.text || source.Text);
    if (!hasAnyWorkflowContent(chargeStatus, submitDate, totalFee, text)) {
      return null;
    }

    const statusText = hasWorkflowContentValue(chargeStatus) ? chargeStatus : text;
    const detailText = statusText === '收费'
      ? `总费用：${formatWorkflowFee(totalFee)}元---${formatFieldValue(submitDate)}`
      : formatFieldValue(submitDate);
    return createInfoRow(`${sectionKey}-${index}`, [
      {
        label: '费用提交',
        value: statusText,
        subValue: detailText,
        isFull: true,
        hideLabel: true,
        variant: 'summary'
      }
    ]);
  }).filter(Boolean);
}

function buildSimpleWorkflowRows(list, sectionKey, sectionTitle) {
  return list.map((item, index) => {
    const source = item || {};
    const text = normalizeString(source.text || source.Text);
    if (!hasWorkflowContentValue(text)) {
      return null;
    }

    const match = text.match(/^([^：:]{1,20})[：:]\s*(.+)$/);
    return createInfoRow(`${sectionKey}-${index}`, [
      match
        ? { label: match[1], value: match[2], isFull: true }
        : { label: sectionTitle, value: formatFieldValue(text), isFull: true }
    ]);
  }).filter(Boolean);
}

function buildWorkflowRows(definition, workflow) {
  const list = getWorkflowList(workflow, definition.key, definition.key.charAt(0).toUpperCase() + definition.key.slice(1));
  if (definition.kind === 'travel') {
    return buildTravelWorkflowRows(list, definition.key);
  }
  if (definition.kind === 'arrival') {
    return buildArrivalWorkflowRows(list, definition.key);
  }
  if (definition.kind === 'work') {
    return buildWorkWorkflowRows(list, definition.key);
  }
  if (definition.key === 'exposureCount') {
    return buildExposureWorkflowRows(list, definition.key);
  }
  if (definition.key === 'techClose') {
    return buildTechCloseWorkflowRows(list, definition.key);
  }
  if (definition.key === 'feeSubmit') {
    return buildFeeSubmitWorkflowRows(list, definition.key);
  }
  return buildSimpleWorkflowRows(list, definition.key, definition.title);
}

function hasQualifiedDurationItem(list) {
  const hours = (Array.isArray(list) ? list : []).reduce((total, item) => {
    const value = Number(item.hours !== undefined ? item.hours : item.Hours);
    return total + (Number.isFinite(value) ? value : 0);
  }, 0);
  return Math.round(hours * 100) / 100 > 0.1;
}

function hasArrivalConfirmValue(list) {
  return (Array.isArray(list) ? list : []).some((item) => {
    const source = item || {};
    return hasWorkflowContentValue(source.arrivalDate || source.ArrivalDate);
  });
}

function hasReportWriteValue(list) {
  return (Array.isArray(list) ? list : []).some((item) => {
    const source = item || {};
    return hasWorkflowContentValue(source.text || source.Text);
  });
}

function isWorkflowSectionQualified(definition, workflow, rows) {
  if (!rows.length) {
    return false;
  }

  const list = getWorkflowList(workflow, definition.key, definition.key.charAt(0).toUpperCase() + definition.key.slice(1));
  const contentQualifiedKeys = ['exposureCount', 'partsSign', 'partsUsageConfirm', 'partsReturn', 'reportUpload', 'techClose', 'feeSubmit'];
  if (definition.key === 'outboundTravel' || definition.key === 'returnTravel' || definition.key === 'workHours') {
    // 旧页按所有记录累计后的小时数判断是否超过 0.1 小时。
    return hasQualifiedDurationItem(list);
  }
  if (definition.key === 'arrivalConfirm') {
    return hasArrivalConfirmValue(list);
  }
  if (definition.key === 'reportWrite') {
    return hasReportWriteValue(list);
  }
  if (contentQualifiedKeys.indexOf(definition.key) >= 0) {
    return true;
  }
  return false;
}

function isWorkflowExemptDispatchType(dispatchType) {
  const value = normalizeString(dispatchType);
  return value === '部品销售(不派工)' || value === '订购部品(暂不派工)' || value === '保修赠送(不派工)';
}

function buildWorkflowContext(workflow, detail) {
  const refNo = normalizeString(detail.refNo || detail.RefNo).toUpperCase();
  const prefix = refNo.slice(0, 3);
  return {
    prefix,
    isCT: normalizeString(detail.bu || detail.BU).toUpperCase() === 'CT',
    isTQV: prefix === 'TQV',
    isTQW: prefix === 'TQW',
    isTQR: prefix === 'TQR',
    isCollaborative: refNo.indexOf('/') >= 0,
    hasPartsFlow: readBooleanFlag(workflow, 'hasPartsFlow', 'HasPartsFlow'),
    canWriteReport: readBooleanFlag(workflow, 'canWriteReport', 'CanWriteReport'),
    dispatchType: normalizeString(workflow.dispatchType || workflow.DispatchType)
  };
}

function canCurrentUserAddWorkflow(detail) {
  const source = detail || {};
  const closeDate = normalizeString(source.closeDate || source.CloseDate);
  if (closeDate) {
    return false;
  }

  // 旧网页按派工工程师 LoginName 判断本人，不以同名的 RequesterBy 代替。
  return isSameLogin(getCurrentEmployeeLogin(), getDispatchOwnerLogin(source));
}

function isCloseRequiredWorkflowSection(key, context) {
  if (context.isWorkflowExempt) {
    return key === 'partsSign' || key === 'partsUsageConfirm' || key === 'partsReturn';
  }

  if (key === 'outboundTravel' || key === 'arrivalConfirm' || key === 'returnTravel') {
    return !context.isTQW;
  }
  if (key === 'workHours') {
    return true;
  }
  if (key === 'exposureCount') {
    return context.isCT && !context.isTQR && !context.isTQV && !context.isTQW && !context.isCollaborative;
  }
  if (key === 'reportUpload' || key === 'feeSubmit') {
    return !context.isTQR && !context.isTQV && !context.isTQW && !context.isCollaborative;
  }
  if (key === 'techClose') {
    return !context.isTQR && !context.isTQV && !context.isTQW;
  }
  if (key === 'reportWrite') {
    // 旧页 TQR、TQW 及含“/”的协同派工不强制报告；TQV 普通派工仍强制。
    return !context.isTQR && !context.isTQW && !context.isCollaborative;
  }
  if (key === 'partsSign' || key === 'partsUsageConfirm' || key === 'partsReturn') {
    return context.hasPartsFlow;
  }
  return false;
}

function buildWorkflowSections(workflow, detail) {
  const source = workflow || {};
  const context = buildWorkflowContext(source, detail || {});
  context.isWorkflowExempt = isWorkflowExemptDispatchType(context.dispatchType);
  context.canAddWorkflow = canCurrentUserAddWorkflow(detail || {});
  return WORKFLOW_SECTION_DEFS
    // 节点显示与是否强制完成分别判断。
    .filter((item) => !(item.hidden && item.hidden(context)))
    .map((item) => {
      const rows = buildWorkflowRows(item, source);
      const action = WORKFLOW_SECTION_ACTIONS[item.key] || null;
      const isQualified = isWorkflowSectionQualified(item, source, rows);
      const isCloseRequired = isCloseRequiredWorkflowSection(item.key, context);
      const canAdd = !!action && (item.key === 'reportWrite' ? context.canWriteReport : context.canAddWorkflow);
      return {
        key: item.key,
        title: item.title,
        canAdd,
        actionType: action ? action.actionType : '',
        actionTravelType: action && action.travelType ? action.travelType : '',
        rows,
        emptyText: TEXTS.workflowEmpty,
        statusText: rows.length ? TEXTS.workflowDone : TEXTS.workflowPending,
        isQualified,
        isCloseRequired,
        toneClass: isQualified ? 'tone-plan-qualified' : (rows.length ? 'tone-plan-done' : 'tone-plan-plain')
      };
    });
}

function canCloseDispatch(detail, workflowSections) {
  const closeDate = normalizeString((detail || {}).closeDate || (detail || {}).CloseDate);
  const sections = Array.isArray(workflowSections) ? workflowSections : [];
  const requiredSections = sections.filter((section) => !!section.isCloseRequired);
  return !closeDate && sections.length > 0 && (!requiredSections.length || requiredSections.every((section) => !!section.isQualified));
}

function canReimburseDispatch(detail) {
  const closeDate = normalizeString((detail || {}).closeDate || (detail || {}).CloseDate);
  return !!closeDate;
}

function getAppServerUserInfo() {
  try {
    const app = typeof getApp === 'function' ? getApp() : null;
    return (app && app.globalData && app.globalData.serverUserInfo) || {};
  } catch (error) {
    return {};
  }
}

function getLoginFromObject(source) {
  const safeSource = source || {};
  return normalizeString(
    safeSource.employeeLogin ||
    safeSource.EmployeeLogin ||
    safeSource.login ||
    safeSource.Login ||
    safeSource.loginName ||
    safeSource.LoginName
  );
}

function getCurrentEmployeeLogin() { return identity.getOwnerKey(); }

function getDispatchOwnerLogin(detail) {
  const source = detail || {};
  return normalizeString(
    source.loginName ||
    source.LoginName ||
    source.engineerLogin ||
    source.EngineerLogin ||
    source.dispatchEngineerLogin ||
    source.DispatchEngineerLogin ||
    source['派工工程师登录名']
  );
}

function normalizeLoginForCompare(value) {
  let text = normalizeString(value).toLowerCase();
  if (!text) {
    return '';
  }

  const slashIndex = Math.max(text.lastIndexOf('\\'), text.lastIndexOf('/'));
  if (slashIndex >= 0) {
    text = text.slice(slashIndex + 1);
  }

  const atIndex = text.indexOf('@');
  if (atIndex > 0) {
    text = text.slice(0, atIndex);
  }

  return normalizeString(text);
}

function hasLoginQualifier(value) {
  const text = normalizeString(value).toLowerCase();
  return text.indexOf('\\') >= 0 || text.indexOf('/') >= 0 || text.indexOf('@') > 0;
}

function isSameLogin(left, right) {
  const leftText = normalizeString(left).toLowerCase();
  const rightText = normalizeString(right).toLowerCase();
  if (!leftText || !rightText) {
    return false;
  }
  if (leftText === rightText) {
    return true;
  }
  if (hasLoginQualifier(leftText) && hasLoginQualifier(rightText)) {
    return false;
  }

  const normalizedLeft = normalizeLoginForCompare(left);
  const normalizedRight = normalizeLoginForCompare(right);
  return !!normalizedLeft && !!normalizedRight && normalizedLeft === normalizedRight;
}

function canOpenReimburseDetail(detail) {
  const closeDate = normalizeString((detail || {}).closeDate || (detail || {}).CloseDate);
  const loginName = getDispatchOwnerLogin(detail);
  const employeeLogin = getCurrentEmployeeLogin();
  return !!closeDate && isSameLogin(loginName, employeeLogin);
}

async function canOpenReimburseDetailBySession(detail) {
  if (canOpenReimburseDetail(detail)) {
    return true;
  }

  const closeDate = normalizeString((detail || {}).closeDate || (detail || {}).CloseDate);
  const loginName = getDispatchOwnerLogin(detail);
  if (!closeDate || !loginName) {
    return false;
  }

  try {
    const result = await auth.checkSession();
    if (result.status === 'discarded' || !auth.isCurrentSession(result.context)) return false;
    if (result.status === 'unauthenticated') auth.handleUnauthorized({ context: result.context, message: result.msg });
    const sessionLogin = getLoginFromObject(result && result.data);
    if (result && result.success && sessionLogin) {
      return isSameLogin(loginName, sessionLogin);
    }
  } catch (error) {
    console.warn('validate reimburse owner failed', error);
  }

  return false;
}

function buildThemeState(refNo) {
  const themeKey = THEME_ENGINEER;
  const themeMeta = THEME_META[THEME_ENGINEER];
  return {
    themeKey,
    pageMetaRootBackground: themeMeta.rootBackground,
    pageMetaBackground: themeMeta.background
  };
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  behaviors: [overlayBackIntercept],

  data: {
    texts: TEXTS,
    tabs: createTabs(),
    themeKey: THEME_ENGINEER,
    pageMetaRootBackground: THEME_META[THEME_ENGINEER].rootBackground,
    pageMetaBackground: THEME_META[THEME_ENGINEER].background,
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    isEntered: false,
    isLoading: false,
    hasLoaded: false,
    refNo: '',
    isInstallDispatch: false,
    isAcceptanceDispatch: false,
    activeTabIndex: 0,
    activeTab: TAB_PROCESS,
    tabContentVisible: true,
    detail: null,
    dispatchLabel: '',
    processSummaryRows: [],
    financeProjectVisible: false,
    financeProjectEntered: false,
    financeProjectForm: {
      originalCode: '', options: [], index: 0, changed: false,
      loading: false, saving: false, error: ''
    },
    uploadFileExtensions: UPLOAD_FILE_EXTENSIONS,
    partsImageExtensions: PARTS_IMAGE_EXTENSIONS,
    workflowSections: [],
    canCloseDispatch: false,
    canReimburseDispatch: false,
    isClosingDispatch: false,
    historyRows: [],
    filteredHistoryRows: [],
    historyFilters: createHistoryFilters(),
    partsRows: [],
    filteredPartsRows: [],
    partsFilters: createPartsFilters(),
    reportPopupVisible: false,
    reportPopupLoading: false,
    reportPopupRefNo: '',
    reportPopupTitle: TEXTS.reportPopupTitle,
    reportPopupDetail: createDefaultReportDetail(),
    reportPopupAttachments: [],
    travelTimeTypeOptions: TRAVEL_TIME_TYPE_OPTIONS,
    travelTrafficOptions: TRAVEL_TRAFFIC_OPTIONS,
    workTimeTypeOptions: WORK_TIME_TYPE_OPTIONS,
    techCloseStatusOptions: TECH_CLOSE_STATUS_OPTIONS,
    contactPostOptions: CONTACT_POST_OPTIONS,
    installedStatusOptions: INSTALL_STATUS_OPTIONS,
    acceptanceStatusOptions: ACCEPTANCE_STATUS_OPTIONS,
    unfinishedReasonOptions: UNFINISHED_REASON_OPTIONS,
    travelSheetVisible: false,
    travelSheetEntered: false,
    travelPanelStyle: buildDrawerPanelStyle('100%', 0),
    travelBackdropStyle: buildDrawerBackdropStyle(0, 0),
    travelForm: createWorkflowActionForm('travel', { travelType: '去程' })
  },

  onLoad(options) {
    this._refNo = decodeRouteValue(options && options.refNo);
    this.setData(buildThemeState(this._refNo));
    this.setData({
      refNo: this._refNo,
      isInstallDispatch: normalizeString(this._refNo).indexOf('N') >= 0,
      isAcceptanceDispatch: normalizeString(this._refNo).indexOf('Y') >= 0
    });
    this.syncNavLayout();
    this.loadPageData();
  },

  onShow() {
    this.syncNavLayout();
  },

  onUnload() {
    this._disposed = true;
    this._disposed = true;
    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }
    if (this._tabTimer) {
      clearTimeout(this._tabTimer);
      this._tabTimer = null;
    }
    if (this._historyFilterTimer) {
      clearTimeout(this._historyFilterTimer);
      this._historyFilterTimer = null;
    }
    if (this._partsFilterTimer) {
      clearTimeout(this._partsFilterTimer);
      this._partsFilterTimer = null;
    }
    if (this._travelSheetTimer) {
      clearTimeout(this._travelSheetTimer);
      this._travelSheetTimer = null;
    }
    clearTimeout(this._financeProjectEnterTimer);
    clearTimeout(this._financeProjectCloseTimer);
    this._financeProjectOptionsSeq = (this._financeProjectOptionsSeq || 0) + 1;
  },

  onPageScroll(e) {
    this._pageScrollTop = e && typeof e.scrollTop === 'number' ? e.scrollTop : 0;
  },

  onPullDownRefresh() {
    this.loadPageData();
  },

  syncNavLayout() {
    const layout = getNavLayout();
    this.setData({
      topNavShellStyle: layout.topNavShellStyle,
      topNavRowStyle: layout.topNavRowStyle,
      topNavSideStyle: layout.topNavSideStyle,
      topNavTitleWrapStyle: layout.topNavTitleWrapStyle,
      topNavPlaceholderStyle: layout.topNavPlaceholderStyle
    });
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
    if (!this._refNo) {
      wx.showToast({ title: TEXTS.noRefNo, icon: 'none' });
      this.setData({ hasLoaded: true });
      return;
    }
    this.setData({ isLoading: true });
    try {
      const detailResult = await requestQuickApplyApi(DETAIL_ENDPOINT, { refNo: this._refNo });
      if (!detailResult || detailResult.success === false) {
        this.handleRequestFailure(detailResult, TEXTS.loadFailed);
        this.setData({ hasLoaded: true });
        return;
      }

      const detail = detailResult.data && detailResult.data.detail ? detailResult.data.detail : {};
      const sApparatusId = normalizeString(detail.sApparatusId || detail.SApparatusId);

      const [workflowResult, historyResult, partsResult] = await Promise.all([
        requestQuickApplyApi(WORKFLOW_ENDPOINT, { refNo: this._refNo }),
        requestQuickApplyApi(HISTORY_ENDPOINT, { refNo: this._refNo, sApparatusId }),
        requestQuickApplyApi(PARTS_ENDPOINT, { sApparatusId, types: [] })
      ]);

      if (workflowResult && workflowResult.success === false) {
        this.handleRequestFailure(workflowResult, TEXTS.loadFailed);
      }
      if (historyResult && historyResult.success === false) {
        this.handleRequestFailure(historyResult, TEXTS.loadFailed);
      }
      if (partsResult && partsResult.success === false) {
        this.handleRequestFailure(partsResult, TEXTS.loadFailed);
      }
      const historyRows = Array.isArray(historyResult && historyResult.data && historyResult.data.list)
        ? historyResult.data.list.map(normalizeHistoryItem)
        : [];
      const partsRows = Array.isArray(partsResult && partsResult.data && partsResult.data.list)
        ? partsResult.data.list.map(normalizePartsItem)
        : [];
      const workflowSections = buildWorkflowSections(workflowResult && workflowResult.data ? workflowResult.data : {}, detail);
      const themeState = buildThemeState(detail.refNo || this._refNo);

      this.setData({
        themeKey: themeState.themeKey,
        pageMetaRootBackground: themeState.pageMetaRootBackground,
        pageMetaBackground: themeState.pageMetaBackground,
        detail,
        refNo: detail.refNo || detail.RefNo || this._refNo,
        isInstallDispatch: normalizeString(detail.refNo || detail.RefNo || this._refNo).indexOf('N') >= 0,
        isAcceptanceDispatch: normalizeString(detail.refNo || detail.RefNo || this._refNo).indexOf('Y') >= 0,
        dispatchLabel: buildDispatchLabel(detail),
        processSummaryRows: buildProcessSummaryRows(detail),
        workflowSections,
        canCloseDispatch: canCloseDispatch(detail, workflowSections),
        canReimburseDispatch: canReimburseDispatch(detail),
        historyRows,
        partsRows,
        hasLoaded: true
      });

      this.ensureDispatchLocation();
      this.applyHistoryFilters();
      this.applyPartsFilters();
      this.triggerEnter();
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.loadFailed, icon: 'none' });
      this.setData({ hasLoaded: true });
    } finally {
      this.setData({ isLoading: false });
      wx.stopPullDownRefresh();
    }
  },

  async reloadPageDataKeepingScroll() {
    const scrollTop = this._pageScrollTop || 0;
    await this.loadPageData();
    wx.nextTick(() => {
      wx.pageScrollTo({ scrollTop, duration: 0 });
      this._pageScrollTop = scrollTop;
    });
  },

  openFinanceProject() {
    if (!this.data.detail || this.data.financeProjectVisible || this._disposed) return;
    const detail = this.data.detail;
    this.setData({
      financeProjectVisible: true,
      financeProjectEntered: false,
      financeProjectForm: {
        originalCode: normalizeString(detail.systemStatus || detail.SystemStatus),
        options: [], index: 0, changed: false, loading: true, saving: false, error: ''
      }
    }, () => {
      // 复用现有弹层的先挂载、再入场时序；关闭期间继续锁定背景滚动。
      if (this._disposed || this._financeProjectCloseTimer || !this.data.financeProjectVisible) return;
      this._financeProjectEnterTimer = setTimeout(() => {
        this._financeProjectEnterTimer = null;
        this.setData({ financeProjectEntered: true });
      }, DRAWER_OPEN_DELAY_MS);
    });
    this.loadFinanceProjectOptions();
  },

  closeFinanceProject() {
    if (!this.data.financeProjectVisible || this.data.financeProjectForm.saving || this._financeProjectCloseTimer) return;
    clearTimeout(this._financeProjectEnterTimer);
    this._financeProjectEnterTimer = null;
    // 取消后的迟到请求不能回填，也不能覆盖下次打开的选择。
    this._financeProjectOptionsSeq = (this._financeProjectOptionsSeq || 0) + 1;
    this.setData({ financeProjectEntered: false });
    this._financeProjectCloseTimer = setTimeout(() => {
      this._financeProjectCloseTimer = null;
      if (!this._disposed) this.setData({ financeProjectVisible: false });
    }, DRAWER_CLOSE_MS);
  },

  async loadFinanceProjectOptions() {
    if (!this.data.financeProjectVisible || this.data.financeProjectForm.saving || this._financeProjectCloseTimer) return;
    const seq = this._financeProjectOptionsSeq = (this._financeProjectOptionsSeq || 0) + 1;
    const isCurrent = () => !this._disposed && this.data.financeProjectVisible && seq === this._financeProjectOptionsSeq;
    this.setData({ 'financeProjectForm.loading': true, 'financeProjectForm.error': '' });
    try {
      const result = await requestQuickApplyApi(FINANCE_PROJECT_OPTIONS_ENDPOINT, { refNo: this._refNo });
      if (!isCurrent()) return;
      if (!result || result.success === false) {
        this.handleRequestFailure(result, '获取财务项目失败');
        this.setData({ 'financeProjectForm.error': '财务项目加载失败，请重试' });
        return;
      }
      const list = result.data && (result.data.list || result.data.List);
      const options = [{ code: '', name: '', label: '请选择财务项目' }].concat(
        (Array.isArray(list) ? list : []).map(item => {
          const code = normalizeString(item.code || item.Code);
          const name = normalizeString(item.name || item.Name) || FINANCE_PROJECT_NAMES[code] || '';
          return { code, name, label: name ? `${code}：${name}` : code };
        }).filter(item => item.code)
      );
      this.setData({
        'financeProjectForm.options': options,
        'financeProjectForm.index': Math.max(0, options.findIndex(item => item.code === this.data.financeProjectForm.originalCode)),
        'financeProjectForm.changed': false,
        'financeProjectForm.error': options.length > 1 ? '' : '暂无可选财务项目，请稍后重试'
      });
    } catch (error) {
      if (isCurrent()) this.setData({ 'financeProjectForm.error': '财务项目加载失败，请重试' });
    } finally {
      if (isCurrent()) this.setData({ 'financeProjectForm.loading': false });
    }
  },

  onFinanceProjectChange(e) {
    const form = this.data.financeProjectForm;
    if (!this.data.financeProjectVisible || this._financeProjectCloseTimer || form.loading || form.saving || form.error) return;
    const index = Number(e.detail.value);
    const selected = form.options[index];
    if (!selected) return;
    this.setData({
      'financeProjectForm.index': index,
      'financeProjectForm.changed': !!selected.code && selected.code !== form.originalCode
    });
  },

  async saveFinanceProject() {
    const form = this.data.financeProjectForm;
    if (!this.data.financeProjectVisible || this._financeProjectCloseTimer || form.loading || form.saving || form.error) return;
    const selected = form.options[form.index];
    if (!selected || !selected.code || selected.code === form.originalCode) return;
    // 弹窗的“确认保存”即明确提交；选择本身和取消均不触发写入。
    this.setData({ 'financeProjectForm.saving': true });
    try {
      const result = await requestQuickApplyApi(FINANCE_PROJECT_SAVE_ENDPOINT, {
        refNo: this._refNo, originalCode: form.originalCode, selectedCode: selected.code
      });
      if (this._disposed) return;
      if (!result || result.success === false) {
        this.handleRequestFailure(result, '修改财务项目失败，请重试');
        return;
      }
      // 接口确认写入后同步摘要，不重载整页，避免关闭弹窗时页面跳动。
      // 收费弹层仍按原流程请求最新默认值，使用已经保存的财务项目。
      const detail = { ...this.data.detail, systemStatus: selected.code, financeProjectName: selected.name || selected.code };
      this.setData({ detail, processSummaryRows: buildProcessSummaryRows(detail), 'financeProjectForm.saving': false });
      this.closeFinanceProject();
      wx.showToast({ title: result.msg || '财务项目修改完成', icon: 'success' });
    } catch (error) {
      if (!this._disposed) wx.showToast({ title: (error && error.message) || '修改财务项目失败，请重试', icon: 'none' });
    } finally {
      if (!this._disposed) this.setData({ 'financeProjectForm.saving': false });
    }
  },

  applyHistoryFilters() {
    const activeKeys = (this.data.historyFilters || []).filter((item) => item.checked).map((item) => item.key);
    const filtered = activeKeys.length
      ? (this.data.historyRows || []).filter((item) => activeKeys.indexOf(item.type) >= 0)
      : [];
    this.setData({ filteredHistoryRows: buildVisibleMotionItems(filtered) });
  },

  applyPartsFilters() {
    const activeKeys = (this.data.partsFilters || []).filter((item) => item.checked).map((item) => item.key);
    const filtered = activeKeys.length
      ? (this.data.partsRows || []).filter((item) => {
        const typeText = normalizeString(item.type).toUpperCase();
        if (activeKeys.indexOf('sell') >= 0 && typeText.indexOf('售') >= 0) return true;
        if (activeKeys.indexOf('return') >= 0 && (typeText.indexOf('原返') >= 0 || typeText.indexOf('良返') >= 0)) return true;
        if (activeKeys.indexOf('doa') >= 0 && typeText.indexOf('DOA') >= 0) return true;
        return false;
      })
      : (this.data.partsRows || []);
    this.setData({ filteredPartsRows: buildVisibleMotionItems(filtered) });
  },

  getDispatchLocation() {
    return cache.isCurrent(this._dispatchLocationContext) ? this._dispatchLocation : null;
  },

  resolveDefaultWorkflowAddress() {
    const location = this.getDispatchLocation();
    return formatDispatchWorkflowAddress(location && location.address);
  },

  applyDispatchLocation(record) {
    this._dispatchLocation = record;
    // 地址晚于抽屉返回时补默认值，用户手填内容（包括主动清空）保持原样。
    if (this.data.travelSheetVisible && !this._workflowAddressEdited && !this.data.travelForm.isSaving) {
      this.setData({ 'travelForm.address': this.resolveDefaultWorkflowAddress() });
    }
  },

  ensureDispatchLocation() {
    const contextToken = cache.captureContext();
    if (this._locationRequesting || typeof wx.getLocation !== 'function') {
      return;
    }
    this._locationRequesting = true;
    this._dispatchLocation = null;
    this._dispatchLocationContext = contextToken;
    wx.getLocation({
      type: 'gcj02',
      isHighAccuracy: true,
      highAccuracyExpireTime: 15000,
      success: async (res) => {
        let record;
        let failureMessage = '保存当前位置失败，请稍后刷新重试';
        try {
          if (this._disposed || !cache.isCurrent(contextToken)) return;
          record = locationStore.buildLocationRecordFromWxLocation(res, {
            token: contextToken,
            source: 'dispatchDetail',
            route: '/pages/Home/DispatchDetail/DispatchDetail'
          });
          record = locationStore.writeCachedLocation(record);
          if (!record) return;
          const sessionId = auth.getSessionId();
          const saved = await locationStore.saveLocationToServer(record);
          if (this._disposed || !cache.isCurrent(contextToken) || !cache.isCurrent(record._cacheToken)) return;
          if (!saved || saved.success === false || saved.skipped) throw new Error(failureMessage);
          record = locationStore.writeCachedLocation(locationStore.markLocationUploadSuccess(record, sessionId, saved.data || saved));
          if (!record) return;
          this.applyDispatchLocation(record);

          // 与旧页一致：坐标保存成功后逆解析，再将地址用于各派工操作。
          if (!normalizeString(record.address)) {
            failureMessage = '解析当前位置地址失败，请稍后刷新重试';
            const resolved = await locationStore.resolveLocationAddressToServer(record.id);
            if (this._disposed || !cache.isCurrent(contextToken) || !cache.isCurrent(record._cacheToken)) return;
            if (!resolved || resolved.success === false || resolved.skipped) throw new Error(failureMessage);
            const resolvedRecord = locationStore.markLocationAddressResolved(record, resolved.data || resolved);
            if (!normalizeString(resolvedRecord.address)) throw new Error(failureMessage);
            record = locationStore.writeCachedLocation(resolvedRecord);
            if (!record) return;
            this.applyDispatchLocation(record);
          }
        } catch (error) {
          if (!this._disposed && cache.isCurrent(contextToken) && (!record || cache.isCurrent(record._cacheToken))) {
            wx.showToast({ title: failureMessage, icon: 'none' });
          }
        } finally {
          this._locationRequesting = false;
        }
      },
      fail: () => {
        this._locationRequesting = false;
        if (!this._disposed && cache.isCurrent(contextToken)) {
          wx.showToast({ title: '获取当前位置失败，请检查定位权限', icon: 'none' });
        }
      }
    });
  },

  openWorkflowAction(e) {
    const actionType = normalizeString(e.currentTarget.dataset.action);
    if (actionType === 'report') {
      this.goReport();
      return;
    }

    if (actionType === 'travel') {
      this.openTravelSheet(e);
      return;
    }

    if (['arrival', 'work', 'exposure', 'reportUpload', 'techClose', 'feeSubmit', 'partsSign', 'partsUsageConfirm', 'partsReturn'].indexOf(actionType) >= 0) {
      this.openTravelSheet(e);
    }
  },

  openTravelSheet(e) {
    const actionType = normalizeString(e.currentTarget.dataset.action) || 'travel';
    const travelType = normalizeString(e.currentTarget.dataset.travelType) || '去程';
    const title = normalizeString(e.currentTarget.dataset.title);
    const detail = this.data.detail || {};
    this.openWorkflowSheetWithDefaults(actionType, travelType, title, detail).catch((error) => wx.showToast({ title: error.message || '加载流程信息失败', icon: 'none' }));
  },

  async loadWorkflowActionDefaults(actionType) {
    if (actionType !== 'techClose' && actionType !== 'feeSubmit') {
      return {};
    }

    try {
      const result = await requestQuickApplyApi(WORKFLOW_DEFAULTS_ENDPOINT, { refNo: this._refNo });
      if (!result || result.success === false) {
        throw new Error(result && result.msg || '加载流程信息失败');
      }
      const data = result.data || {};
      return {
        techClose: data.techClose || data.TechClose || {},
         feeSubmit: data.feeSubmit || data.FeeSubmit || {}
      };
    } catch (error) {
      throw error;
    }
  },

  async openWorkflowSheetWithDefaults(actionType, travelType, title, detail) {
    const defaults = await this.loadWorkflowActionDefaults(actionType);
    const address = this.resolveDefaultWorkflowAddress();
    const techClose = defaults.techClose || {};
    const feeSubmit = defaults.feeSubmit || {};
    if (actionType === 'feeSubmit' && feeSubmit.canSubmit === false) {
      wx.showToast({ title: '部品未使用确认！请先确认部品使用状态！', icon: 'none' });
      return;
    }

    if (this._travelSheetTimer) {
      clearTimeout(this._travelSheetTimer);
      this._travelSheetTimer = null;
    }

    this._workflowAddressEdited = false;
    this._travelDrawerOffset = 0;
    this.setData({
      travelSheetVisible: true,
      travelSheetEntered: false,
      travelPanelStyle: buildDrawerPanelStyle('100%', 0),
      travelBackdropStyle: buildDrawerBackdropStyle(0, 0),
      travelForm: createWorkflowActionForm(actionType, {
        travelType,
        title,
        address,
        solvedStatus: '',
        contactName: techClose.contactName || techClose.ContactName,
        contactPost: techClose.contactPost || techClose.ContactPost,
        contactPhone: techClose.contactPhone || techClose.ContactPhone,
        partsFee: feeSubmit.partsFee || feeSubmit.PartsFee,
        workFee: feeSubmit.workFee || feeSubmit.WorkFee,
        travelFee: feeSubmit.travelFee || feeSubmit.TravelFee,
        otherFee: feeSubmit.otherFee || feeSubmit.OtherFee,
        personInCharge: feeSubmit.personInCharge || feeSubmit.PersonInCharge,
        personInChargeOptions: feeSubmit.personInChargeOptions || feeSubmit.PersonInChargeOptions,
        feeMemo: feeSubmit.memo || feeSubmit.Memo,
        noChargeReason: feeSubmit.noChargeReason || feeSubmit.NoChargeReason,
        feeIsCharge: feeSubmit.isCharge !== undefined ? feeSubmit.isCharge : (feeSubmit.IsCharge !== undefined ? feeSubmit.IsCharge : true),
        soldParts: feeSubmit.soldParts || feeSubmit.SoldParts || [],
        chargeId: feeSubmit.chargeId || feeSubmit.ChargeId,
        feeSubmitted: !!feeSubmit.submitted,
        feeForceCharge: !!feeSubmit.forceCharge,
        feeServiceType: feeSubmit.serviceType || feeSubmit.ServiceType,
        financeProjectCode: feeSubmit.financeProjectCode || feeSubmit.FinanceProjectCode
      })
    });

    this._travelSheetTimer = setTimeout(() => {
      this._travelSheetTimer = null;
      this.setData({
        travelSheetEntered: true,
        travelPanelStyle: buildDrawerPanelStyle(0, DRAWER_CLOSE_MS),
        travelBackdropStyle: buildDrawerBackdropStyle(1, DRAWER_CLOSE_MS)
      });
    }, DRAWER_OPEN_DELAY_MS);

    if (actionType === 'partsSign' || actionType === 'partsUsageConfirm' || actionType === 'partsReturn') {
      this.loadPartsWorkflowOptions(actionType);
    }
  },

  closeTravelSheet() {
    if (this.data.travelForm && this.data.travelForm.isSaving) {
      return;
    }

    if (this._travelSheetTimer) {
      clearTimeout(this._travelSheetTimer);
      this._travelSheetTimer = null;
    }

    this._travelDrawerOffset = 0;
    this.setData({
      travelSheetEntered: false,
      travelPanelStyle: buildDrawerPanelStyle('100%', DRAWER_CLOSE_MS),
      travelBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_CLOSE_MS)
    });

    this._travelSheetTimer = setTimeout(() => {
      this._travelSheetTimer = null;
      this.setData({
        travelSheetVisible: false,
        travelForm: createWorkflowActionForm('travel', { travelType: '去程' })
      });
    }, DRAWER_CLOSE_MS);
  },

  stopTravelSheet() {},

  noop() {},

  handleTravelSheetTouchStart(e) {
    const touch = e.touches && e.touches[0];
    if (!touch) {
      return;
    }
    this._travelDragStartX = touch.clientX;
    this._travelDragStartY = touch.clientY;
    this._travelDrawerOffset = 0;
  },

  handleTravelSheetTouchMove(e) {
    const touch = e.touches && e.touches[0];
    if (!touch || typeof this._travelDragStartY !== 'number') {
      return;
    }

    const deltaX = touch.clientX - (this._travelDragStartX || 0);
    const deltaY = touch.clientY - this._travelDragStartY;
    if (deltaY <= 0 || Math.abs(deltaY) < Math.abs(deltaX)) {
      return;
    }

    const offset = Math.min(deltaY, DRAWER_CLOSE_THRESHOLD * 3);
    this._travelDrawerOffset = offset;
    this.setData({
      travelPanelStyle: buildDrawerPanelStyle(offset, 0),
      travelBackdropStyle: buildDrawerBackdropStyle(getDrawerBackdropProgress(offset), 0)
    });
  },

  handleTravelSheetTouchEnd() {
    const offset = this._travelDrawerOffset || 0;
    this._travelDragStartX = null;
    this._travelDragStartY = null;
    this._travelDrawerOffset = 0;

    if (offset >= DRAWER_CLOSE_THRESHOLD) {
      this.closeTravelSheet();
      return;
    }

    this.setData({
      travelPanelStyle: buildDrawerPanelStyle(0, DRAWER_REBOUND_MS),
      travelBackdropStyle: buildDrawerBackdropStyle(1, DRAWER_REBOUND_MS)
    });
  },

  onTravelTimeTypeChange(e) {
    const index = Number(e.detail.value) || 0;
    const timeType = TRAVEL_TIME_TYPE_OPTIONS[index] || TRAVEL_TIME_TYPE_OPTIONS[0];
    this.setData({
      'travelForm.timeTypeIndex': index,
      'travelForm.timeType': timeType
    });
  },

  onTravelTrafficChange(e) {
    const index = Number(e.detail.value) || 0;
    const traffic = TRAVEL_TRAFFIC_OPTIONS[index] || '';
    this.setData({
      'travelForm.trafficIndex': index,
      'travelForm.traffic': traffic === TRAVEL_TRAFFIC_OPTIONS[0] ? '' : traffic
    });
  },

  onTravelAddressInput(e) {
    this._workflowAddressEdited = true;
    this.setData({ 'travelForm.address': e.detail.value });
  },

  onTravelReceiptInput(e) {
    this.setData({ 'travelForm.receiptCount': e.detail.value });
  },

  onTravelAmountInput(e) {
    this.setData({ 'travelForm.amount': e.detail.value });
  },

  onArrivalLinkChange(e) {
    this.setData({ 'travelForm.linkWorkStart': !!(e.detail && e.detail.value) });
  },

  onWorkTimeTypeChange(e) {
    const index = Number(e.detail.value) || 0;
    const workTimeType = WORK_TIME_TYPE_OPTIONS[index] || WORK_TIME_TYPE_OPTIONS[0];
    this.setData({
      'travelForm.workTimeTypeIndex': index,
      'travelForm.workTimeType': workTimeType
    });
  },

  onWorkContentInput(e) {
    this.setData({ 'travelForm.workContent': e.detail.value });
  },

  onExposureCountInput(e) {
    const value = normalizeString(e.detail.value).replace(/[^\d]/g, '');
    this.setData({ 'travelForm.exposureCount': value });
  },

  onExposureNoteInput(e) {
    this.setData({ 'travelForm.exposureNote': e.detail.value });
  },

  onReportChooseFiles(e) {
    if (this.data.travelForm && this.data.travelForm.isSaving) {
      return;
    }

    const selectedFiles = e && e.detail && Array.isArray(e.detail.files) ? e.detail.files : [];
    const normalizedFiles = selectedFiles.map((file, index) => ({
      id: normalizeString(file.id) || `${Date.now()}-${index}`,
      path: file.path || file.tempFilePath || '',
      name: normalizeString(file.name) || `file-${index + 1}`,
      source: normalizeString(file.source)
    })).filter((file) => file.path);
    if (normalizedFiles.length) {
      this.setData({
        'travelForm.reportFiles': mergeReportUploadFiles(this.data.travelForm && this.data.travelForm.reportFiles, normalizedFiles)
      });
    }
  },

  onReportChooseFailed(e) {
    if (!e || !e.detail || !e.detail.message) {
      wx.showToast({ title: TEXTS.selectFileFailed, icon: 'none' });
    }
  },

  removeReportFile(e) {
    const id = normalizeString(e.currentTarget.dataset.id);
    const files = (this.data.travelForm.reportFiles || []).filter((file) => normalizeString(file.id) !== id);
    this.setData({ 'travelForm.reportFiles': files });
  },

  async loadPartsWorkflowOptions(actionType) {
    this.setData({
      'travelForm.partsLoadingOptions': true,
      'travelForm.partsOptions': [],
      'travelForm.partsOptionLabels': [TEXTS.partsOptionPlaceholder],
      'travelForm.selectedPartsIndex': 0,
      'travelForm.selectedPartsNo': '',
      'travelForm.partsItems': [],
      'travelForm.partsExistingAttachments': [],
      'travelForm.partsAttachmentFiles': []
    });

    try {
      const result = await requestQuickApplyApi(PARTS_WORKFLOW_OPTIONS_ENDPOINT, {
        refNo: this._refNo,
        actionType
      });
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.partsSaveFailed);
        return;
      }

      const options = ((result.data && (result.data.options || result.data.Options)) || []).map(normalizePartsWorkflowOption).filter((item) => item.deliveryNo);
      this.setData({
        'travelForm.partsOptions': options,
        'travelForm.partsOptionLabels': [TEXTS.partsOptionPlaceholder].concat(options.map((item) => item.label || item.deliveryNo))
      });
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.partsSaveFailed, icon: 'none' });
    } finally {
      if (this.data.travelSheetVisible) {
        this.setData({ 'travelForm.partsLoadingOptions': false });
      }
    }
  },

  async onPartsOptionChange(e) {
    const index = Number(e.detail.value) || 0;
    const options = (this.data.travelForm && this.data.travelForm.partsOptions) || [];
    const selected = index > 0 ? options[index - 1] : null;
    this.setData({
      'travelForm.selectedPartsIndex': index,
      'travelForm.selectedPartsNo': selected ? selected.deliveryNo : '',
      'travelForm.selectedPartsDeliverer': selected ? selected.deliverer : '',
      'travelForm.partsItems': [],
      'travelForm.partsExistingAttachments': [],
      'travelForm.partsAttachmentFiles': []
    });

    if (selected && selected.deliveryNo) {
      await this.loadPartsWorkflowDetail(selected.deliveryNo);
    }
  },

  async loadPartsWorkflowDetail(deliveryNo) {
    const actionType = normalizeString(this.data.travelForm && this.data.travelForm.actionType);
    this.setData({ 'travelForm.partsLoadingDetail': true });
    try {
      const result = await requestQuickApplyApi(PARTS_WORKFLOW_DETAIL_ENDPOINT, {
        refNo: this._refNo,
        actionType,
        deliveryNo
      });
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.partsSaveFailed);
        return;
      }

      const data = result.data || {};
      const items = ((data.items || data.Items) || []).map((item, index) => normalizePartsWorkflowItem(item, index, actionType));
      const attachments = ((data.attachments || data.Attachments) || []).map(normalizePartsAttachmentItem);
      this.setData({
        'travelForm.selectedPartsNo': normalizeString(data.deliveryNo || data.DeliveryNo) || deliveryNo,
        'travelForm.selectedPartsDeliverer': normalizeString(data.deliverer || data.Deliverer) || this.data.travelForm.selectedPartsDeliverer,
        'travelForm.deliverWay': normalizeString(data.deliverWay || data.DeliverWay),
        'travelForm.deliverCompany': normalizeString(data.deliverCompany || data.DeliverCompany),
        'travelForm.deliverDate': '',
        'travelForm.deliverNo': normalizeString(data.deliverNo || data.DeliverNo),
        'travelForm.deliverMemo': normalizeString(data.deliverMemo || data.DeliverMemo),
        'travelForm.returnWay': normalizeString(data.returnWay || data.ReturnWay),
        'travelForm.returnNo': normalizeString(data.returnNo || data.ReturnNo),
        'travelForm.returnAccept': normalizeString(data.returnAccept || data.ReturnAccept),
        'travelForm.returnDate': normalizeString(data.returnDate || data.ReturnDate) || formatCurrentDate(),
        'travelForm.returnMemo': normalizeString(data.returnMemo || data.ReturnMemo),
        'travelForm.partsItems': items,
        'travelForm.partsExistingAttachments': attachments
      });
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.partsSaveFailed, icon: 'none' });
    } finally {
      if (this.data.travelSheetVisible) {
        this.setData({ 'travelForm.partsLoadingDetail': false });
      }
    }
  },

  onPartsItemStatusChange(e) {
    const index = Number(e.currentTarget.dataset.index);
    const optionIndex = Number(e.detail.value) || 0;
    const form = this.data.travelForm || {};
    const items = (form.partsItems || []).slice();
    const item = items[index];
    if (!item) {
      return;
    }

    const options = getPartsStatusOptions(form.actionType);
    const statusValue = optionIndex === 0 ? '' : (options[optionIndex] || '');
    items[index] = Object.assign({}, item, {
      statusIndex: optionIndex,
      statusValue,
      signStatus: form.actionType === 'partsSign' ? statusValue : item.signStatus,
      usageStatus: form.actionType === 'partsUsageConfirm' ? statusValue : item.usageStatus,
      returnStatus: form.actionType === 'partsReturn' ? statusValue : item.returnStatus
    });
    this.setData({ 'travelForm.partsItems': items });
  },

  onPartsItemMemoInput(e) {
    const index = Number(e.currentTarget.dataset.index);
    const items = ((this.data.travelForm && this.data.travelForm.partsItems) || []).slice();
    if (!items[index]) {
      return;
    }
    items[index] = Object.assign({}, items[index], { memo: e.detail.value });
    this.setData({ 'travelForm.partsItems': items });
  },

  onPartsFieldInput(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) {
      return;
    }
    this.setData({ [`travelForm.${field}`]: e.detail.value });
  },

  onPartsDateChange(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) {
      return;
    }
    this.setData({ [`travelForm.${field}`]: e.detail.value });
  },

  onPartsChooseFiles(e) {
    if (this.data.travelForm && this.data.travelForm.isSaving) {
      return;
    }

    const selectedFiles = e && e.detail && Array.isArray(e.detail.files) ? e.detail.files : [];
    if (!selectedFiles.length) {
      return;
    }

    this.setData({
      'travelForm.partsAttachmentFiles': mergeUploadFiles(this.data.travelForm && this.data.travelForm.partsAttachmentFiles, selectedFiles)
    });
  },

  onPartsChooseFailed(e) {
    if (!e || !e.detail || !e.detail.message) {
      wx.showToast({ title: TEXTS.selectFileFailed, icon: 'none' });
    }
  },

  removePartsAttachmentFile(e) {
    const id = normalizeString(e.currentTarget.dataset.id);
    const files = ((this.data.travelForm && this.data.travelForm.partsAttachmentFiles) || []).filter((file) => normalizeString(file.id) !== id);
    this.setData({ 'travelForm.partsAttachmentFiles': files });
  },

  onTechCloseStatusChange(e) {
    const index = Number(e.detail.value) || 0;
    const value = TECH_CLOSE_STATUS_VALUES[index] || '';
    this.setData({
      'travelForm.solvedStatusIndex': index,
      'travelForm.solvedStatus': value
    });
  },

  onContactNameInput(e) {
    this.setData({ 'travelForm.contactName': e.detail.value });
  },

  onContactPostChange(e) {
    const index = Number(e.detail.value) || 0;
    const value = CONTACT_POST_OPTIONS[index] || '';
    this.setData({
      'travelForm.contactPostIndex': index,
      'travelForm.contactPost': index === 0 ? '' : value
    });
  },

  onContactPhoneInput(e) {
    this.setData({ 'travelForm.contactPhone': e.detail.value });
  },

  onInstalledStatusChange(e) {
    const index = Number(e.detail.value) || 0;
    const value = INSTALL_STATUS_OPTIONS[index] || '';
    this.setData({
      'travelForm.installedStatusIndex': index,
      'travelForm.installedStatus': index === 0 ? '' : value
    });
  },

  onAcceptanceStatusChange(e) {
    const index = Number(e.detail.value) || 0;
    const value = ACCEPTANCE_STATUS_OPTIONS[index] || '';
    this.setData({
      'travelForm.acceptanceStatusIndex': index,
      'travelForm.acceptanceStatus': index === 0 ? '' : value
    });
  },

  onAcceptanceTimeChange(e) {
    this.setData({ 'travelForm.acceptanceTime': e.detail.value });
  },

  onReasonTypeChange(e) {
    const index = Number(e.detail.value) || 0;
    const value = UNFINISHED_REASON_OPTIONS[index] || '';
    this.setData({
      'travelForm.reasonTypeIndex': index,
      'travelForm.reasonType': index === 0 ? '' : value
    });
  },

  onReasonDetailInput(e) {
    this.setData({ 'travelForm.reasonDetail': e.detail.value });
  },

  onFeeModeChange(e) {
    this.setData({ 'travelForm.feeIsCharge': normalizeString(e.detail.value) === 'charge' });
  },

  onFeeFieldInput(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) {
      return;
    }
    const nextForm = Object.assign({}, this.data.travelForm || {}, { [field]: e.detail.value });
    const data = { [`travelForm.${field}`]: e.detail.value };
    if (['partsFee', 'workFee', 'travelFee', 'otherFee'].indexOf(field) >= 0) {
      data['travelForm.feeTotal'] = calcFeeTotal(nextForm);
    }
    this.setData(data);
  },

  onSoldPartPriceInput(e) {
    const index = Number(e.currentTarget.dataset.index);
    const soldParts = (this.data.travelForm.soldParts || []).map((item, itemIndex) => itemIndex === index
      ? { ...item, unitPrice: e.detail.value, amount: calcSoldPartAmount(item.quantity, e.detail.value) } : item);
    const partsFee = soldParts.reduce((sum, item) => sum + (Number(item.amount) || 0), 0).toFixed(2);
    const next = { ...this.data.travelForm, soldParts, partsFee };
    this.setData({ 'travelForm.soldParts': soldParts, 'travelForm.partsFee': partsFee, 'travelForm.feeTotal': calcFeeTotal(next) });
  },

  onPersonInChargeChange(e) {
    const index = Number(e.detail.value) || 0;
    const options = (this.data.travelForm && this.data.travelForm.personInChargeOptions) || ['请选择'];
    const value = options[index] || '';
    this.setData({
      'travelForm.personInChargeIndex': index,
      'travelForm.personInCharge': index === 0 ? '' : value
    });
  },

  uploadReportAttachmentFile(file) {
    const apiBaseUrl = avatar.getApiBaseUrl();
    const sessionId = auth.getSessionId();
    const refNo = this._refNo;
    const uploader = identity.getDisplayName();
    if (!apiBaseUrl) {
      return Promise.reject(new Error(TEXTS.noBaseUrl));
    }
    if (!sessionId) {
      return Promise.reject(new Error(TEXTS.noSession));
    }
    if (!refNo) {
      return Promise.reject(new Error(TEXTS.noRefNo));
    }

    const url = avatar.joinApiUrl(UPLOAD_REPORT_ATTACHMENT_ENDPOINT, apiBaseUrl);
    return new Promise((resolve, reject) => {
      wx.uploadFile({
        url,
        filePath: file.path || file.tempFilePath || '',
        name: 'file',
        formData: {
          sessionId,
          refNo,
          uploader,
          originalFileName: file.name || ''
        },
        success: (res) => {
          const result = parseUploadResponse(res.data);
          if (!result || result.success === false) {
            this.handleRequestFailure(result, TEXTS.reportUploadFailed);
            reject(new Error((result && result.msg) || TEXTS.reportUploadFailed));
            return;
          }
          auth.touchActiveTime();
          resolve(result);
        },
        fail: reject
      });
    });
  },

  uploadPartsAttachmentFile(file, attachmentKind, deliveryNo) {
    const apiBaseUrl = avatar.getApiBaseUrl();
    const sessionId = auth.getSessionId();
    const refNo = this._refNo;
    const uploader = identity.getDisplayName();
    if (!apiBaseUrl) {
      return Promise.reject(new Error(TEXTS.noBaseUrl));
    }
    if (!sessionId) {
      return Promise.reject(new Error(TEXTS.noSession));
    }
    if (!refNo) {
      return Promise.reject(new Error(TEXTS.noRefNo));
    }
    if (!deliveryNo) {
      return Promise.reject(new Error(TEXTS.partsSelectRequired));
    }

    const url = avatar.joinApiUrl(UPLOAD_PARTS_ATTACHMENT_ENDPOINT, apiBaseUrl);
    return new Promise((resolve, reject) => {
      wx.uploadFile({
        url,
        filePath: file.path || file.tempFilePath || '',
        name: 'file',
        formData: {
          sessionId,
          refNo,
          deliveryNo,
          attachmentKind,
          deferBinding: true,
          uploader,
          originalFileName: file.name || ''
        },
        success: (res) => {
          const result = parseUploadResponse(res.data);
          if (!result || result.success === false) {
            this.handleRequestFailure(result, TEXTS.partsAttachmentUploadFailed);
            reject(new Error((result && result.msg) || TEXTS.partsAttachmentUploadFailed));
            return;
          }
          auth.touchActiveTime();
          resolve(result);
        },
        fail: reject
      });
    });
  },

  async refreshWorkflowSections() {
    const workflowResult = await requestQuickApplyApi(WORKFLOW_ENDPOINT, { refNo: this._refNo });
    if (!workflowResult || workflowResult.success === false) {
      this.handleRequestFailure(workflowResult, TEXTS.loadFailed);
      return;
    }

    const workflowSections = buildWorkflowSections(workflowResult && workflowResult.data ? workflowResult.data : {}, this.data.detail || {});
    this.setData({
      workflowSections,
      canCloseDispatch: canCloseDispatch(this.data.detail || {}, workflowSections),
      canReimburseDispatch: canReimburseDispatch(this.data.detail || {})
    });
  },

  closeDispatch() {
    if (!this.data.canCloseDispatch || this.data.isClosingDispatch) {
      return;
    }

    wx.showModal({
      title: TEXTS.dispatchCloseConfirmTitle,
      content: TEXTS.dispatchCloseConfirmContent,
      confirmText: TEXTS.dispatchCloseAction,
      confirmColor: '#B91C1C',
      success: async (res) => {
        if (!res.confirm) {
          return;
        }

        this.setData({ isClosingDispatch: true });
        try {
          const result = await requestQuickApplyApi(DISPATCH_CLOSE_ENDPOINT, { refNo: this._refNo });
          if (!result || result.success === false) {
            this.handleRequestFailure(result, TEXTS.dispatchCloseFailed);
            return;
          }
          wx.showToast({ title: (result.data && result.data.status) || result.msg || TEXTS.dispatchCloseSuccess, icon: 'none' });
          await this.reloadPageDataKeepingScroll();
        } catch (error) {
          wx.showToast({ title: (error && error.message) || TEXTS.dispatchCloseFailed, icon: 'none' });
        } finally {
          this.setData({ isClosingDispatch: false });
        }
      }
    });
  },

  async goReimburseDetail() {
    const detail = this.data.detail || {};
    const canOpen = await canOpenReimburseDetailBySession(detail);
    if (!canOpen) {
      wx.showToast({ title: TEXTS.reimburseOwnerOnly, icon: 'none' });
      return;
    }

    const refNo = normalizeString(detail.refNo || detail.RefNo || this.data.refNo || this._refNo);
    if (!refNo) {
      wx.showToast({ title: TEXTS.noRefNo, icon: 'none' });
      return;
    }

    wx.navigateTo({
      url: `${REIMBURSE_DETAIL_PAGE}?refNo=${encodeURIComponent(refNo)}`
    });
  },

  async handleReportDetailSaved() {
    await this.reloadPageDataKeepingScroll();
  },

  async saveWorkflowAction() {
    const form = this.data.travelForm || createWorkflowActionForm('travel', { travelType: '去程' });
    const actionType = normalizeString(form.actionType) || 'travel';
    if (form.isSaving) return;
    if (this._locationRequesting && ['travel', 'arrival', 'work', 'techClose'].indexOf(actionType) >= 0) {
      wx.showToast({ title: '正在获取当前位置，请稍后保存', icon: 'none' });
      return;
    }
    const address = normalizeString(form.address);
    if (actionType === 'travel' && !address) {
      wx.showToast({ title: TEXTS.travelAddressRequired, icon: 'none' });
      return;
    }

    if (actionType === 'work' && this.data.isInstallDispatch && !normalizeString(form.workContent)) {
      wx.showToast({ title: TEXTS.workContentRequired, icon: 'none' }); return;
    }
    if (actionType === 'exposure') {
      const exposureCount = normalizeString(form.exposureCount);
      if (!exposureCount) {
        wx.showToast({ title: TEXTS.exposureCountRequired, icon: 'none' });
        return;
      }
      if (!/^\d+$/.test(exposureCount)) {
        wx.showToast({ title: TEXTS.exposureCountInvalid, icon: 'none' });
        return;
      }
    }

    if (actionType === 'reportUpload' && !(form.reportFiles || []).length) {
      wx.showToast({ title: TEXTS.reportFileRequired, icon: 'none' });
      return;
    }

    if (actionType === 'techClose' && !normalizeString(form.solvedStatus)) {
      wx.showToast({ title: TEXTS.solvedStatusRequired, icon: 'none' });
      return;
    }
    if (actionType === 'travel' && TRAVEL_TIME_TYPE_OPTIONS.indexOf(form.timeType) <= 0) {
      wx.showToast({ title: '请选择时间类别！', icon: 'none' });
      return;
    }

    if (actionType === 'techClose') {
      if (!normalizeString(form.contactName) || !normalizeString(form.contactPhone)
        || !normalizeString(form.contactPost) || form.contactPost === '请选择') {
        wx.showToast({ title: '请填全联系人信息！', icon: 'none' });
        return;
      }
      if (this.data.isInstallDispatch) {
        if (!normalizeString(form.installedStatus)) {
          wx.showToast({ title: '请选择主机是否安装完成！', icon: 'none' });
          return;
        }
        if (form.installedStatus === '已完成') {
          if (!normalizeString(form.acceptanceStatus)) {
            wx.showToast({ title: '安装完成设备需选择是否验收！', icon: 'none' });
            return;
          }
          if (form.acceptanceStatus === '已验收' && !normalizeString(form.acceptanceTime)) {
            wx.showToast({ title: '已验收设备需输入验收时间！', icon: 'none' });
            return;
          }
          if (form.acceptanceStatus === '未验收'
            && (!normalizeString(form.reasonType) || !normalizeString(form.reasonDetail))) {
            wx.showToast({ title: '未验收设备需输入未验收原因！', icon: 'none' });
            return;
          }
        } else if (!normalizeString(form.reasonType) || !normalizeString(form.reasonDetail)) {
          wx.showToast({ title: '未安装完成设备需输入未完成原因！', icon: 'none' });
          return;
        }
      } else if (this.data.isAcceptanceDispatch) {
        if (!normalizeString(form.acceptanceStatus)) {
          wx.showToast({ title: '验收派工需选择是否验收！', icon: 'none' });
          return;
        }
        if (form.acceptanceStatus === '已验收' && !normalizeString(form.acceptanceTime)) {
          wx.showToast({ title: '已验收设备需输入验收时间！', icon: 'none' });
          return;
        }
        if (form.acceptanceStatus === '未验收'
          && (!normalizeString(form.reasonType) || !normalizeString(form.reasonDetail))) {
          wx.showToast({ title: '未验收设备需输入未验收原因！', icon: 'none' });
          return;
        }
      }
    }

    if (actionType === 'work' && WORK_TIME_TYPE_OPTIONS.indexOf(form.workTimeType) <= 0) {
      wx.showToast({ title: TEXTS.workTimeTypeRequired, icon: 'none' });
      return;
    }

    if (actionType === 'feeSubmit') {
      if (form.feeIsCharge && !normalizeString(form.personInCharge)) {
        wx.showToast({ title: TEXTS.feePersonRequired, icon: 'none' });
        return;
      }
      if (!form.feeIsCharge && form.feeSubmitted) {
        wx.showToast({ title: '该派工已经提交过无收费！', icon: 'none' }); return;
      }
      if (form.feeIsCharge && !form.financeProjectCode) {
        wx.showToast({ title: '财务项目为空，请先选择财务项目并修改保存！', icon: 'none' }); return;
      }
      if (!form.feeIsCharge && form.feeServiceType.indexOf('Contract') < 0 && !normalizeString(form.noChargeReason)) {
        wx.showToast({ title: TEXTS.noChargeReasonRequired, icon: 'none' });
        return;
      }
    }

    if (actionType === 'partsSign' || actionType === 'partsUsageConfirm' || actionType === 'partsReturn') {
      const validationMessage = validatePartsWorkflowForm(form);
      if (validationMessage) {
        wx.showToast({ title: validationMessage, icon: 'none' });
        return;
      }
    }

    const actionFailedText = {
      arrival: TEXTS.arrivalSaveFailed,
      work: TEXTS.workTimeSaveFailed,
      exposure: TEXTS.exposureSaveFailed,
      partsSign: TEXTS.partsSaveFailed,
      partsUsageConfirm: TEXTS.partsSaveFailed,
      partsReturn: TEXTS.partsSaveFailed,
      reportUpload: TEXTS.reportUploadFailed,
      techClose: TEXTS.techCloseSaveFailed,
      feeSubmit: TEXTS.feeSubmitSaveFailed,
      travel: TEXTS.travelSaveFailed
    }[actionType] || TEXTS.travelSaveFailed;

    this.setData({ 'travelForm.isSaving': true });
    try {
      const location = this.getDispatchLocation();
      const locationDescription = formatDispatchLocationDescription(location && location.address);
      const locationId = normalizeString(location && location.id);
      let result;
      if (actionType === 'arrival') {
        result = await requestQuickApplyApi(ARRIVAL_CONFIRM_SAVE_ENDPOINT, {
          refNo: this._refNo,
          address: address || locationDescription,
          locationDescription,
          locationId,
          linkWorkStart: !!form.linkWorkStart
        });
      } else if (actionType === 'work') {
        result = await requestQuickApplyApi(WORK_TIME_SAVE_ENDPOINT, {
          refNo: this._refNo,
          timeType: normalizeString(form.workTimeType) || WORK_TIME_TYPE_OPTIONS[0],
          address: address || locationDescription,
          workContent: normalizeString(form.workContent),
          locationDescription,
          locationId
        });
      } else if (actionType === 'exposure') {
        result = await requestQuickApplyApi(EXPOSURE_COUNT_SAVE_ENDPOINT, {
          refNo: this._refNo,
          exposureCount: normalizeString(form.exposureCount),
          note: normalizeString(form.exposureNote)
        });
      } else if (actionType === 'reportUpload') {
        const files = form.reportFiles || [];
        await Promise.all(files.map((file) => this.uploadReportAttachmentFile(file)));
        result = { success: true, data: { status: TEXTS.reportUploadSuccess } };
      } else if (actionType === 'partsSign' || actionType === 'partsUsageConfirm' || actionType === 'partsReturn') {
        const attachmentKind = actionType === 'partsReturn' ? 'Comeback' : 'Sign';
        const files = form.partsAttachmentFiles || [];
        let attachments = [];
        if (actionType !== 'partsUsageConfirm' && files.length) {
          const uploaded = await Promise.all(files.map((file) => this.uploadPartsAttachmentFile(file, attachmentKind, normalizeString(form.selectedPartsNo))));
          attachments = uploaded.map(result => result.data);
        }
        result = await requestQuickApplyApi(PARTS_WORKFLOW_SAVE_ENDPOINT, {
          refNo: this._refNo,
          actionType,
          deliveryNo: normalizeString(form.selectedPartsNo),
          deliverer: normalizeString(form.selectedPartsDeliverer),
          deliverWay: normalizeString(form.deliverWay),
          deliverCompany: normalizeString(form.deliverCompany),
          deliverDate: normalizeString(form.deliverDate),
          deliverNo: normalizeString(form.deliverNo),
          deliverMemo: normalizeString(form.deliverMemo),
          returnWay: normalizeString(form.returnWay),
          returnNo: normalizeString(form.returnNo),
          returnAccept: normalizeString(form.returnAccept),
          returnDate: normalizeString(form.returnDate),
          returnMemo: normalizeString(form.returnMemo),
          attachments,
          items: (form.partsItems || []).map((item) => ({
            id: normalizeString(item.id),
            status: normalizeString(item.statusValue) || 'select',
            memo: normalizeString(item.memo),
            usageStatus: normalizeString(item.usageStatus),
            originalReturnMemo: normalizeString(item.originalReturnMemo)
          }))
        });
      } else if (actionType === 'techClose') {
        result = await requestQuickApplyApi(TECH_CLOSE_SAVE_ENDPOINT, {
          refNo: this._refNo,
          solvedStatus: normalizeString(form.solvedStatus),
          contactName: normalizeString(form.contactName),
          contactPost: normalizeString(form.contactPost),
          contactPhone: normalizeString(form.contactPhone),
          installedStatus: normalizeString(form.installedStatus),
          acceptanceStatus: normalizeString(form.acceptanceStatus),
          acceptanceTime: normalizeString(form.acceptanceTime),
          reasonType: normalizeString(form.reasonType),
          reasonDetail: normalizeString(form.reasonDetail),
          locationDescription,
          locationId
        });
      } else if (actionType === 'feeSubmit') {
        result = await requestQuickApplyApi(FEE_SUBMIT_SAVE_ENDPOINT, {
          refNo: this._refNo,
          isCharge: !!form.feeIsCharge,
          chargeId: form.chargeId,
          partsFee: normalizeString(form.partsFee),
          workFee: normalizeString(form.workFee),
          travelFee: normalizeString(form.travelFee),
          otherFee: normalizeString(form.otherFee),
          personInCharge: normalizeString(form.personInCharge),
          memo: normalizeString(form.feeMemo),
          noChargeReason: normalizeString(form.noChargeReason),
          partPrices: (form.soldParts || []).map((item) => ({ id: normalizeString(item.id), amount: normalizeString(item.amount) }))
        });
      } else {
        result = await requestQuickApplyApi(TRAVEL_SAVE_ENDPOINT, {
          refNo: this._refNo,
          travelType: normalizeString(form.travelType) || '去程',
          timeType: normalizeString(form.timeType) || TRAVEL_TIME_TYPE_OPTIONS[0],
          address,
          traffic: normalizeString(form.traffic),
          receiptCount: normalizeString(form.receiptCount),
          amount: normalizeString(form.amount),
          locationDescription,
          locationId
        });
      }

      if (!result || result.success === false) {
        this.handleRequestFailure(result, actionFailedText);
        return;
      }

      await this.reloadPageDataKeepingScroll();
      wx.showToast({ title: (result.data && result.data.status) || result.msg || TEXTS.travelSaveSuccess, icon: 'none' });
      this.setData({ 'travelForm.isSaving': false }, () => {
        this.closeTravelSheet();
      });
    } catch (error) {
      wx.showToast({ title: (error && error.message) || actionFailedText, icon: 'none' });
    } finally {
      if (this.data.travelSheetVisible) {
        this.setData({ 'travelForm.isSaving': false });
      }
    }
  },

  async saveTravelTime() {
    return this.saveWorkflowAction();
  },

  switchTab(key) {
    const normalizedKey = normalizeString(key);
    const index = [TAB_PROCESS, TAB_HISTORY, TAB_PARTS].indexOf(normalizedKey);
    if (!normalizedKey || index < 0 || normalizedKey === this.data.activeTab) {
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

  toggleHistoryFilter(e) {
    const key = normalizeString(e.currentTarget.dataset.key);
    const historyFilters = (this.data.historyFilters || []).map((item) => item.key === key
      ? Object.assign({}, item, { checked: !item.checked })
      : item);
    const activeKeys = historyFilters.filter((item) => item.checked).map((item) => item.key);
    const filtered = activeKeys.length
      ? (this.data.historyRows || []).filter((item) => activeKeys.indexOf(item.type) >= 0)
      : [];
    this.setData({ historyFilters }, () => {
      runListMotionUpdate(this, {
        nextItems: filtered,
        visibleKey: 'filteredHistoryRows',
        timerKey: '_historyFilterTimer'
      });
    });
  },

  togglePartsFilter(e) {
    const key = normalizeString(e.currentTarget.dataset.key);
    const partsFilters = (this.data.partsFilters || []).map((item) => item.key === key
      ? Object.assign({}, item, { checked: !item.checked })
      : item);
    const activeKeys = partsFilters.filter((item) => item.checked).map((item) => item.key);
    const filtered = activeKeys.length
      ? (this.data.partsRows || []).filter((item) => {
        const typeText = normalizeString(item.type).toUpperCase();
        if (activeKeys.indexOf('sell') >= 0 && typeText.indexOf('售') >= 0) return true;
        if (activeKeys.indexOf('return') >= 0 && (typeText.indexOf('原返') >= 0 || typeText.indexOf('良返') >= 0)) return true;
        if (activeKeys.indexOf('doa') >= 0 && typeText.indexOf('DOA') >= 0) return true;
        return false;
      })
      : (this.data.partsRows || []);
    this.setData({ partsFilters }, () => {
      runListMotionUpdate(this, {
        nextItems: filtered,
        visibleKey: 'filteredPartsRows',
        timerKey: '_partsFilterTimer'
      });
    });
  },

  openHistoryItem(e) {
    const refNo = normalizeString(e.currentTarget.dataset.refno);
    if (!refNo || refNo === TEXTS.emptyValue) {
      return;
    }

    if (refNo.indexOf('TQV') === 0) {
      wx.navigateTo({ url: `${VISIT_PLAN_DETAIL_PAGE}?refNo=${encodeURIComponent(refNo)}` });
      return;
    }
    wx.navigateTo({ url: `${REPORT_PAGE}?refNo=${encodeURIComponent(refNo)}&mode=view` });
  },

  openCustomerDetail() {
    const detail = this.data.detail || {};
    const refNo = normalizeString(detail.refNo || detail.RefNo || this._refNo);
    const apparatusId = normalizeString(detail.sApparatusId || detail.SApparatusId);
    if (!apparatusId || (refNo.indexOf('TQW') !== -1 && refNo.indexOf('TQR') !== 1)) return;
    wx.navigateTo({ url: `/pages/CRM/CRMDetail/CRMDetail?sApparatusId=${encodeURIComponent(apparatusId)}` });
  },

  stopReportPopup() {},

  closeReportPopup() {
    this.setData({
      reportPopupVisible: false,
      reportPopupLoading: false,
      reportPopupRefNo: '',
      reportPopupTitle: TEXTS.reportPopupTitle,
      reportPopupDetail: createDefaultReportDetail(),
      reportPopupAttachments: []
    });
  },

  async openReportPopup(refNo) {
    this.setData({
      reportPopupVisible: true,
      reportPopupLoading: true,
      reportPopupRefNo: refNo,
      reportPopupTitle: `${TEXTS.reportPopupTitle}__${refNo}`,
      reportPopupDetail: createDefaultReportDetail(),
      reportPopupAttachments: []
    });

    try {
      const [detailResult, attachmentsResult] = await Promise.all([
        requestQuickApplyApi(REPORT_DETAIL_ENDPOINT, { refNo }),
        requestQuickApplyApi(REPORT_ATTACHMENTS_ENDPOINT, { refNo })
      ]);

      if (!detailResult || detailResult.success === false) {
        this.handleRequestFailure(detailResult, TEXTS.loadFailed);
        this.setData({
          reportPopupLoading: false,
          reportPopupDetail: createDefaultReportDetail(),
          reportPopupAttachments: []
        });
        return;
      }

      if (attachmentsResult && attachmentsResult.success === false) {
        this.handleRequestFailure(attachmentsResult, TEXTS.loadFailed);
      }

      const reportPopupDetail = normalizeReportDetail(
        (detailResult.data && (detailResult.data.detail || detailResult.data.item)) || detailResult.data || {}
      );
      const reportPopupAttachments = Array.isArray(attachmentsResult && attachmentsResult.data && attachmentsResult.data.list)
        ? attachmentsResult.data.list.map(normalizeAttachmentItem)
        : [];

      this.setData({
        reportPopupLoading: false,
        reportPopupDetail,
        reportPopupAttachments
      });
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.loadFailed, icon: 'none' });
      this.setData({ reportPopupLoading: false });
    }
  },

  async openReportAttachment(e) {
    const index = Number(e.currentTarget.dataset.index);
    const attachment = (this.data.reportPopupAttachments || [])[index];
    if (!attachment || !attachment.url) {
      return;
    }

    if (attachment.isImage) {
      wx.previewImage({
        current: attachment.url,
        urls: [attachment.url]
      });
      return;
    }

    wx.showLoading({ title: TEXTS.loadingText, mask: true });
    const viewToken = cache.captureContext();
    const isCurrent = () => !this._disposed && cache.isCurrent(viewToken);
    try {
      const downloadResult = await downloads.fetch(attachment.url, { isCurrent });
      if (!isCurrent()) return;

      const filePath = downloadResult && downloadResult.tempFilePath;
      if (!filePath) {
        throw new Error(TEXTS.openAttachmentFailed);
      }

      if (attachment.isPdf) {
        await new Promise((resolve, reject) => {
          wx.openDocument({
            filePath,
            showMenu: true,
            success: resolve,
            fail: reject
          });
        });
        return;
      }

      wx.previewImage({
        current: filePath,
        urls: [filePath]
      });
    } catch (error) {
      if (!isCurrent() || error.discarded) return;
      wx.showToast({ title: (error && error.message) || TEXTS.openAttachmentFailed, icon: 'none' });
    } finally {
      if (isCurrent()) wx.hideLoading();
    }
  },

  async openPartsAttachment(e) {
    const index = Number(e.currentTarget.dataset.index);
    const attachment = (this.data.travelForm && this.data.travelForm.partsExistingAttachments || [])[index];
    if (!attachment || !attachment.location) return;
    const url = avatar.joinApiUrl(attachment.location, avatar.getApiBaseUrl());
    const isImage = /\.(jpe?g|png|gif|webp)$/i.test(attachment.name || attachment.location);
    if (isImage) {
      wx.previewImage({ current: url, urls: [url] });
      return;
    }
    wx.showLoading({ title: TEXTS.loadingText, mask: true });
    const viewToken = cache.captureContext();
    const isCurrent = () => !this._disposed && cache.isCurrent(viewToken);
    try {
      const result = await downloads.fetch(url, { isCurrent });
      if (!isCurrent()) return;
      if (!result || !result.tempFilePath) throw new Error(TEXTS.openAttachmentFailed);
      await new Promise((resolve, reject) => wx.openDocument({ filePath: result.tempFilePath, showMenu: true, success: resolve, fail: reject }));
    } catch (error) {
      if (isCurrent() && !error.discarded) wx.showToast({ title: (error && error.message) || TEXTS.openAttachmentFailed, icon: 'none' });
    } finally {
      if (isCurrent()) wx.hideLoading();
    }
  },

  goReport() {
    if (normalizeString(this._refNo).indexOf('TQV') === 0) {
      wx.navigateTo({ url: `${VISIT_PLAN_DETAIL_PAGE}?refNo=${encodeURIComponent(this._refNo)}` });
      return;
    }

    const reportSection = (this.data.workflowSections || []).find((item) => item.key === 'reportWrite');
    if (!reportSection || !reportSection.canAdd) {
      wx.showToast({ title: '当前账号暂无权限填写该报告', icon: 'none' });
      return;
    }

    wx.navigateTo({ url: `${REPORT_PAGE}?refNo=${encodeURIComponent(this._refNo)}&mode=edit` });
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
    if (self.data.financeProjectVisible) {
      list.push(function () { self.closeFinanceProject(); });
    }
    if (self.data.reportPopupVisible && typeof self.closeReportPopup === 'function') {
      list.push(function () { self.closeReportPopup(); });
    }
    if (self.data.travelSheetVisible && typeof self.closeTravelSheet === 'function') {
      list.push(function () { self.closeTravelSheet(); });
    }
    return list;
  },

}, {"title":"DispatchDetail","customNavigation":true}));
