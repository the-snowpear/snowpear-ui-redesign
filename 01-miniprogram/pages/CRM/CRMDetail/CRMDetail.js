const auth = require('../../../utils/auth');
var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');
const { requestQuickApplyApi, getNavLayout, normalizeString, formatFieldValue, decodeRouteValue } = require('../../Apply/quickapply/common');
const { HISTORY_FILTER_ANIMATION_MS, buildVisibleMotionItems, runListMotionUpdate, withMotionState } = require('../../../utils/list-motion');

const HOME_PAGE = '/pages/Home/Home';
const DETAIL_ENDPOINT = '/api/CRM/GetCRMDetail';
const SAVE_HOSPITAL_ENDPOINT = '/api/CRM/SaveCRMHospitalInfo';
const SAVE_TARGET_ENDPOINT = '/api/CRM/SaveCRMTargetInfo';
const SAVE_PERSON_ENDPOINT = '/api/CRM/SaveCRMPersonInfo';
const DEVICE_INFO_ENDPOINT = '/api/CRM/GetCRMDeviceInfo';
const SAVE_DEVICE_ENDPOINT = '/api/CRM/SaveCRMDeviceInfo';
const SAVE_THIRD_ENDPOINT = '/api/CRM/SaveCRMThirdCompany';
const SAVE_PURCHASE_ENDPOINT = '/api/CRM/SaveCRMPurchasePlan';
const SAVE_DEPARTMENT_ENDPOINT = '/api/CRM/SaveCRMOtherDepartment';
const GET_PERIODICAL_TARGET_ENDPOINT = '/api/CRM/GetCRMPeriodicalTarget';
const SAVE_VISIT_RECORD_ENDPOINT = '/api/CRM/SaveCRMVisitRecord';
const VISIT_PLAN_DETAIL_PAGE = '/pages/Home/BlackboardPending/VisitPlanDetail/VisitPlanDetail';
const VISIT_PLAN_APPLY_PAGE = '/pages/Apply/VisitPlanApply/VisitPlanApply';
const ENTER_DELAY_MS = 80;
const TAB_TRANSITION_MS = 160;
const HOSPITAL_MODE_ANIMATION_MS = 360;
const HOSPITAL_HEIGHT_MEASURE_DELAY_MS = 24;
const HOSPITAL_HEIGHT_RELEASE_DELAY_MS = 80;
const HOSPITAL_STAGE_SYNC_TRANSITION_MS = 72;
const EMPTY_STATE_COLLAPSE_MS = 300;
const EMPTY_TEXT_FADE_MS = 220;
const EMPTY_RESERVE_HEIGHT_RPX = 170;
const EMPTY_RESERVE_ANIMATION_MS = 640;
const EMPTY_RESERVE_FRAME_DELAY_MS = 24;
const EMPTY_RESERVE_CURVE = 'cubic-bezier(0.18, 0.86, 0.22, 1)';
const TAB_PLAN = 'plan';
const TAB_HOSPITAL = 'hospital';
const TAB_RESOURCE = 'resource';
const HOSPITAL_TAB_BASE = 'base';
const HOSPITAL_TAB_OTHER = 'other';
const HOSPITAL_POPUP_THIRD = 'third';
const HOSPITAL_POPUP_PURCHASE = 'purchase';
const HOSPITAL_POPUP_DEPARTMENT = 'department';
const RESOURCE_TAB_PERSON = 'person';
const RESOURCE_TAB_DEVICE = 'device';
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
const POPUP_BACKDROP_ALPHA = 0.28;
const POPUP_BACKDROP_BLUR_RPX = 10;

const PLAN_FILTERS = [
  { key: 'progress', label: '进行中', match: '进行中', tone: 'progress', checked: true },
  { key: 'done', label: '结束', match: '结束', tone: 'done', checked: false },
  { key: 'future', label: '未来', match: '未来', tone: 'future', checked: false },
  { key: 'cancel', label: '取消', match: '取消', tone: 'cancel', checked: false }
];

const TEXTS = {
  pageTitle: 'CRM详情',
  loadingText: '加载中...',
  emptyTitle: '未查到 CRM 详情',
  emptySubtitle: '请返回列表后重新选择客户设备',
  loadFailed: '加载 CRM 详情失败',
  bindRequired: '请先绑定员工账号',
  noDeviceId: '缺少设备编号',
  planTab: '设备计划',
  hospitalTab: '医院信息',
  resourceTab: '人员设备',
  overviewTitle: '设备概览',
  targetTitle: '设备目标',
  visitPlanTitle: '计划列表',
  hospitalTitle: '医院信息',
  hospitalBaseTab: '基本信息',
  hospitalOtherTab: '其他信息',
  hospitalBaseSection: '基本信息',
  hospitalBillingSection: '账户与地址',
  thirdInfoTitle: '第三方信息',
  purchasePlanTitle: '最新采购计划',
  otherDepartmentTitle: '其他科室情况',
  personTitle: '人员信息',
  deviceTitle: '设备信息',
  personTab: '人员',
  deviceTab: '设备',
  personAdd: '新增人员',
  personPopupTitle: '医院人员信息',
  personPopupTitleAdd: '新增医院人员信息',
  personPopupTitleEdit: '编辑医院人员信息',
  personAddSubtitle: '新增人员信息',
  personPreviewEmptyName: '请填写姓名',
  devicePopupTitle: '医院设备信息',
  closeText: '关闭',
  saveText: '保存',
  personSaveSuccess: '人员信息保存成功',
  personSaveFailed: '保存人员信息失败',
  personNameRequired: '人员姓名不能为空',
  deviceSaveSuccess: '设备信息保存成功',
  deviceSaveFailed: '保存设备信息失败',
  deviceIdRequired: '设备编号不能为空',
  resourceNoChange: '所有值未修改',
  emptyValue: '--',
  emptyTarget: '暂无设备目标',
  emptyVisitPlan: '暂无符合状态的计划记录',
  emptyHospitalInfo: '暂无相关信息',
  emptyPerson: '暂无人员信息',
  emptyDevice: '暂无设备信息',
  addPlan: '新增计划',
  addRecord: '新增记录',
  recordPopupTitle: '新增记录',
  recordModelLabel: '设备型号',
  recordTypeLabel: '记录类别',
  recordTypePhone: '电话记录',
  recordTypeRecode: '碰单',
  recordPeriodicalLabel: '阶段性目标（痛点）',
  recordInfoLabel: '阻碍（关键人、权利人）',
  recordObjectiveLabel: '具体执行措施（价值和愿景）',
  recordAdviceLabel: '公司意见',
  recordResultLabel: '结果',
  recordPlanLabel: '策略',
  recordInfoPlaceholder: '请输入阻碍：关键人的情况1：老大  2：副院长  3：科长 4：主任  5：其他人（包括和医院关系好的公司及老板）。',
  recordObjectivePlaceholder: '请输入具体执行措施：根据医院的痛点和关键人具体怎么做。拜访前的准备工作-医院情况的了解（通过800，工程师等等）和资料的准备（对关键人重点说什么；医院的项目建议书的准备；公司优势介绍资料的准备；你有别于其他公司优势介绍；）',
  recordResultPlaceholder: '请输入结果：医院关键人的态度；医院实际情况，及需求；医院对痛点的需求的实际情况。',
  recordPlanPlaceholder: '请输入后续计划及应对策略：对关键人的对策；对医院痛点的对策；对整个医院的对策和合理化想法。',
  recordRequired: '结果、阻碍、具体执行措施不能为空！！',
  recordModelRequired: '请选择设备型号',
  recordConfirmTitle: '提示',
  recordConfirmContent: '确认保存吗？',
  recordCancelSave: '已经取消了保存操作。',
  recordSaveSuccess: '新增记录成功',
  recordSaveFailed: '保存时出错！请刷新页面，重新操作。',
  recordNoModel: '暂无可选设备型号',
  editTarget: '编辑目标',
  targetSaveSuccess: '设备目标保存成功',
  targetSaveFailed: '保存设备目标失败',
  targetRequired: '授权、关注度、总目标不能为空',
  migratingAction: '该写入功能暂未迁移',
  openVisitPlanFailed: '缺少计划编号',
  hospitalEdit: '添加修改',
  hospitalCancel: '取消',
  hospitalSave: '保存',
  hospitalSaving: '保存中...',
  hospitalSaveSuccess: '医院信息保存成功',
  hospitalSaveFailed: '保存医院信息失败',
  hospitalConfirmTitle: '提示',
  hospitalConfirmContent: '确认保存吗？',
  hospitalPopupSubtitle: '点击查看详情',
  hospitalPopupAdd: '新增',
  hospitalPopupCancel: '取消',
  hospitalPopupSaving: '保存中...',
  hospitalPopupSaveFailed: '保存医院信息失败',
  thirdSaved: '第三方信息已保存',
  purchaseSaved: '采购计划已保存',
  departmentSaved: '其他科室情况已保存',
  thirdRequired: '公司名称或销售/工程师至少填写一项',
  purchaseRequired: '采购产品或预算至少填写一项',
  departmentRequired: '科室名称或科室情况至少填写一项',
  pickerPlaceholder: '请选择'
};

const HOSPITAL_LEVEL_OPTIONS = ['请选择', '未定级', '三甲', '三乙', '三级', '二甲', '二乙', '二级', '一甲', '一级'];
const HOSPITAL_NATURE_OPTIONS = ['请选择', '公立', '民营'];
const TARGET_STATUS_OPTIONS = ['请选择', '进行中', '完成', '变更', '取消'];
const TARGET_ATTENTION_OPTIONS = ['请选择', 'A', 'B', 'C', 'D'];
const OTHER_DEPARTMENT_OPTIONS = ['请选择', 'CT', 'DR', '核磁', '血管机', '核医学', '手术室', '超声', '介入'];
const DEVICE_LEVEL_OPTIONS = ['请选择', 'M1', 'M2', 'M3', 'M4', 'EOS(EOL)'];
const DEVICE_TUBE_STATUS_OPTIONS = ['请选择', '高危+', '高危', '关注', '跟进'];
const DEVICE_WORKSTATION_OPTIONS = [
  { label: '未知', value: 'W' },
  { label: '有', value: 'Y' },
  { label: '无', value: 'N' }
];
// 医院人员选项：对齐旧 CRMDetail.html 与 VisitPlanDetail 新增人员抽屉
const PERSON_DEPARTMENT_OPTIONS = ['请选择', '院办', '放射科', 'CT', 'MRI', '血管机', 'DR', '核医学', '手术室', '超声', '设备科', '财务科', '临床科室', '其他临床科室', '其他'];
const PERSON_POSITION_OPTIONS = ['请选择', '院长级', '主任级', '科长级', '医生', '技术员', '工程师', '办事员', '其他'];
const PERSON_SCORE_OPTIONS = ['请选择', '10', '9', '8', '7', '6', '5', '4', '3', '2', '1', '0', '-2', '-4', '-6', '-8', '-10'];
const PERSON_ROLE_OPTIONS = ['请选择', '决策人+推动人+叫修人', '决策人+推动人', '决策人+叫修人', '推动人+叫修人', '决策人', '推动人', '叫修人', '信息员', '无'];
const PERSON_WECHAT_OPTIONS = ['请选择', '已添加', '未添加'];

const HOSPITAL_BASE_FIELDS = [
  { key: 'hospitalLevel', label: '医院等级', type: 'picker', options: HOSPITAL_LEVEL_OPTIONS },
  { key: 'hospitalNature', label: '医院属性', type: 'picker', options: HOSPITAL_NATURE_OPTIONS },
  // 年收入在上、床位/门诊在下（对齐旧页常见阅读顺序）
  { key: 'annualRevenue', label: '医院年收入', type: 'input', suffix: '千万元', inputType: 'text' },
  { key: 'imagingRevenue', label: '影像科年收入', type: 'input', suffix: '千万元', inputType: 'text' },
  { key: 'bedCount', label: '床位数', type: 'input', suffix: '张', inputType: 'text' },
  { key: 'outpatientVolume', label: '门诊量', type: 'input', suffix: '人次', inputType: 'text' },
  { key: 'hospitalSpecialty', label: '医院特色', type: 'textarea', isFull: true },
  { key: 'developmentPlan', label: '发展规划', type: 'textarea', isFull: true },
  { key: 'otherInfo', label: '其它', type: 'textarea', isFull: true }
];

const HOSPITAL_BILLING_FIELDS = [
  { key: 'taxRegistration', label: '账户税号', type: 'input', isFull: true },
  { key: 'bankDeposit', label: '开户银行', type: 'input', isFull: true },
  { key: 'bankAccount', label: '银行账号', type: 'input', isFull: true },
  { key: 'receiptPhone', label: '账户电话', type: 'input', isFull: true },
  { key: 'postAddress', label: '邮寄地址', type: 'input', isFull: true },
  { key: 'receiptAddress', label: '账户地址', type: 'input', isFull: true }
];

// 字段顺序/控件对齐 VisitPlanDetail；key 保持 SaveCRMPersonInfo 契约
const RESOURCE_PERSON_FIELDS = [
  { key: 'name', label: '姓名', type: 'input' },
  { key: 'department', label: '科室', type: 'picker', options: PERSON_DEPARTMENT_OPTIONS },
  { key: 'position', label: '职务', type: 'picker', options: PERSON_POSITION_OPTIONS },
  { key: 'birthday', label: '联系人生日', type: 'date' },
  { key: 'phonePrimary', label: '联系方式1', type: 'input' },
  { key: 'phoneSecondary', label: '联系方式2', type: 'input' },
  { key: 'phoneTertiary', label: '联系方式3', type: 'input' },
  { key: 'wechatAdded', label: '是否添加微信', type: 'picker', options: PERSON_WECHAT_OPTIONS },
  { key: 'projectUsage', label: '和公司关系', type: 'picker', options: PERSON_SCORE_OPTIONS },
  { key: 'influence', label: '项目中作用', type: 'picker', options: PERSON_SCORE_OPTIONS },
  { key: 'projectRole', label: '项目中角色', type: 'picker', options: PERSON_ROLE_OPTIONS, isFull: true },
  { key: 'detail', label: '联系人个人详细信息', type: 'textarea', isFull: true },
  { key: 'companyRelation', label: '联系人和公司关系描述', type: 'textarea', isFull: true },
  // 括号告示对齐 VisitPlanDetail / 旧页填写提示
  {
    key: 'relatedCompany',
    label: '常联系公司/人',
    hint: '与该联系人关系较好，和医院有业务往来的公司或人员',
    type: 'textarea',
    isFull: true
  }
];

const TARGET_EDIT_FIELDS = [
  // 日期用 date picker，保证提交 yyyy-MM-dd，避免自由文本导致 SQL 日期转换失败
  { key: 'formulateDate', label: '预计目标达成日期', type: 'date', isFull: true },
  { key: 'generalTarget', label: '总目标', type: 'input', isFull: true },
  { key: 'completeStatus', label: '目标状态', type: 'picker', options: TARGET_STATUS_OPTIONS, isFull: true },
  { key: 'authorization', label: '授权', type: 'input' },
  { key: 'attention', label: '关注度', type: 'picker', options: TARGET_ATTENTION_OPTIONS }
];

const RESOURCE_DEVICE_FIELDS = [
  { key: 'patientVolume', label: '设备病人量(月)', type: 'input', inputType: 'text' },
  { key: 'customerLevel', label: '级别', type: 'picker', options: DEVICE_LEVEL_OPTIONS },
  // 旧设备日期为可编辑输入；保持空值及原录入方式。
  { key: 'installationCompleteDate', label: '设备安装时间', type: 'input' },
  { key: 'warrantyEndDate', label: '设备质保结束时间', type: 'input' },
  { key: 'workstationStatus', label: '工作站情况', type: 'radio', options: DEVICE_WORKSTATION_OPTIONS, isFull: true },
  // 仅工作站情况=有(Y) 时在 buildDeviceEditRows 中展示
  { key: 'workstationBrand', label: '工作站品牌', type: 'input' },
  { key: 'workstationModel', label: '工作站型号', type: 'input' },
  { key: 'deviceUsage', label: '设备主要用途', type: 'textarea', isFull: true },
  { key: 'maintenanceStatus', label: '设备维修现状', type: 'textarea', isFull: true },
  { key: 'contractType', label: '保修情况', type: 'input' },
  { key: 'maintenancePrice', label: '保修价格', type: 'input' },
  { key: 'contractEndDate', label: '保修结束时间', type: 'input' },
  { key: 'maintenanceCompany', label: '保修公司（如为第三方保修）', type: 'textarea', isFull: true },
  { key: 'deviceConfig', label: '设备详细配置', type: 'textarea', isFull: true },
  { key: 'dealer', label: '设备或者球管经销商', type: 'input' },
  { key: 'salesPerson', label: '设备或球管销售员', type: 'input' },
  { key: 'memo', label: '备注（上述未列事项或者其他）', type: 'textarea', isFull: true },
  { key: 'tubeInstallationDate', label: '球管安装时间', type: 'input' },
  { key: 'tubeStatus', label: '球管当前状态', type: 'picker', options: DEVICE_TUBE_STATUS_OPTIONS },
  { key: 'tubeSliceCount', label: '球管当前曝光次数', type: 'input' },
  { key: 'tubeDetail', label: '球管情况详细说明', type: 'textarea', isFull: true }
];

function buildHospitalFormFromInfo(info) {
  const source = info || {};
  return {
    hospitalLevel: pickValue(source, ['HospitalLevel', 'hospitalLevel']),
    hospitalNature: pickValue(source, ['HospitalNature', 'hospitalNature']),
    bedCount: pickValue(source, ['BedCount', 'bedCount']),
    outpatientVolume: pickValue(source, ['OutpatientVolume', 'outpatientVolume']),
    annualRevenue: pickValue(source, ['AnnualRevenue', 'annualRevenue']),
    imagingRevenue: pickValue(source, ['ImagingRevenue', 'imagingRevenue']),
    // 旧 contenteditable 可能含 <br>/HTML，归一为纯文本换行以便 textarea / pre-wrap 展示
    hospitalSpecialty: normalizeHtmlContent(pickValue(source, ['HospitalSpecialty', 'hospitalSpecialty'])),
    developmentPlan: normalizeHtmlContent(pickValue(source, ['DevelopmentPlan', 'developmentPlan'])),
    otherInfo: normalizeHtmlContent(pickValue(source, ['OtherInfo', 'otherInfo'])),
    taxRegistration: pickValue(source, ['TaxRegistration', 'taxRegistration']),
    bankDeposit: pickValue(source, ['BankDeposit', 'bankDeposit']),
    bankAccount: pickValue(source, ['BankAccount', 'bankAccount']),
    receiptPhone: pickValue(source, ['ReceiptPhone', 'receiptPhone']),
    // 账户/邮寄地址旧页亦为 contenteditable，同样做 HTML 归一
    receiptAddress: normalizeHtmlContent(pickValue(source, ['ReceiptAddress', 'receiptAddress'])),
    postAddress: normalizeHtmlContent(pickValue(source, ['PostAddress', 'postAddress']))
  };
}

function pickerIndexOf(options, value) {
  const list = Array.isArray(options) ? options : [];
  const normalized = normalizeString(value);
  if (!normalized) {
    return 0;
  }
  const index = list.indexOf(normalized);
  return index >= 0 ? index : 0;
}

function pickerDisplayValue(options, value) {
  const list = Array.isArray(options) ? options : [];
  const normalized = normalizeString(value);
  if (normalized && list.indexOf(normalized) > 0) {
    return normalized;
  }
  return TEXTS.pickerPlaceholder;
}

function buildHospitalMorphRows(form) {
  const data = form || {};
  return {
    base: buildHospitalMorphRowGroup('hospital-morph-base', HOSPITAL_BASE_FIELDS.map((field) => buildHospitalMorphField(data, field))),
    billing: buildHospitalMorphRowGroup('hospital-morph-billing', HOSPITAL_BILLING_FIELDS.map((field) => buildHospitalMorphField(data, field)))
  };
}

function buildHospitalMorphRowGroup(prefix, fields) {
  const rows = [];
  let pair = [];

  function pushPair() {
    if (!pair.length) {
      return;
    }
    if (pair.length === 1) {
      pair[0].isFull = true;
    }
    rows.push({ id: `${prefix}-${rows.length}`, fields: pair });
    pair = [];
  }

  (Array.isArray(fields) ? fields : []).forEach((field) => {
    if (field.isFull) {
      pushPair();
      rows.push({ id: `${prefix}-${rows.length}`, fields: [field] });
      return;
    }
    pair.push(field);
    if (pair.length === 2) {
      pushPair();
    }
  });
  pushPair();
  return rows;
}

function buildHospitalMorphField(form, field) {
  const editField = buildEditField(form, field);
  let viewValue;
  if (field.type === 'picker' || field.suffix) {
    viewValue = displayHospitalValue(form, field);
  } else if (field.type === 'textarea') {
    // 保留换行（含尾部 \n），避免编辑态重建 morph 时被 formatFieldValue/trim 吃掉
    const raw = form && form[field.key];
    const text = String(raw == null ? '' : raw);
    viewValue = text ? text : TEXTS.emptyValue;
  } else {
    viewValue = formatFieldValue(form && form[field.key]);
  }
  return Object.assign({}, editField, {
    viewValue,
    isTextarea: field.type === 'textarea'
  });
}

function buildHospitalDisplayRows(form) {
  const data = form || {};
  return {
    base: buildInfoRows('hospital-base', HOSPITAL_BASE_FIELDS.map((field) => ({
      label: field.label,
      value: displayHospitalValue(data, field),
      isFull: !!field.isFull
    }))),
    billing: buildInfoRows('hospital-billing', HOSPITAL_BILLING_FIELDS.map((field) => ({
      label: field.label,
      value: formatFieldValue(data[field.key]),
      isFull: !!field.isFull
    })))
  };
}

function displayHospitalValue(form, field) {
  const raw = normalizeString(form && form[field.key]);
  if (!raw) {
    return TEXTS.emptyValue;
  }
  // 数字与单位之间留空格：100 张 / 12 千万元
  if (field.suffix) {
    return raw + ' ' + field.suffix;
  }
  return raw;
}

function buildHospitalEditFields(form) {
  const data = form || {};
  return {
    base: HOSPITAL_BASE_FIELDS.map((field) => buildEditField(data, field)),
    billing: HOSPITAL_BILLING_FIELDS.map((field) => buildEditField(data, field))
  };
}

function buildEditField(form, field) {
  // textarea 不可 trim：updateHospitalDraft 会重建 morph，trim 会把回车产生的尾部 \n 吃掉导致跳回
  const raw = form && form[field.key];
  const value = field.type === 'textarea'
    ? String(raw == null ? '' : raw)
    : normalizeString(raw);
  const result = {
    key: field.key,
    label: field.label,
    type: field.type,
    isFull: !!field.isFull,
    suffix: field.suffix || '',
    inputType: field.inputType || 'text',
    value
  };
  if (field.type === 'picker') {
    const options = field.options || [];
    result.options = options;
    result.optionIndex = pickerIndexOf(options, value);
    result.displayValue = pickerDisplayValue(options, value);
  }
  return result;
}

function normalizeHtmlContent(value) {
  // 与计划详情的清洗方式一致：先去标签，再只解码一层实体，保留可读换行。
  return normalizeString(value)
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<br\b[^>]*>/gi, '\n')
    .replace(/<\/div>/gi, '\n')
    .replace(/<\/p>/gi, '\n')
    .replace(/<(?:[^>"']|"[^"]*"|'[^']*')*>/g, '')
    .replace(/&(#x[0-9a-f]+|#\d+|nbsp|lt|gt|amp|quot|apos);/gi, (original, entity) => {
      const named = { nbsp: ' ', lt: '<', gt: '>', amp: '&', quot: '"', apos: "'" };
      if (entity[0] !== '#') return named[entity.toLowerCase()];
      const hex = entity[1].toLowerCase() === 'x';
      const code = parseInt(entity.slice(hex ? 2 : 1), hex ? 16 : 10);
      return code > 0 && code <= 0x10FFFF && !(code >= 0xD800 && code <= 0xDFFF) ? String.fromCodePoint(code) : original;
    })
    .replace(/\r/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function escapeHtml(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function editorTextToHtml(value) {
  // 延续已有存储格式；显示清洗后再次保存时，文字中的<、&不能被误当成标签。
  return escapeHtml(value).replace(/\r\n?/g, '\n').replace(/\n/g, '<br/>');
}

function hasFormChanges(form, original, keys) {
  return keys.some((key) => String(form[key] == null ? '' : form[key]) !== String((original || {})[key] == null ? '' : original[key]));
}

function preserveOriginalText(value, source, key, encodeHtml = true) {
  const raw = source && (source[key] != null ? source[key] : source[key.charAt(0).toUpperCase() + key.slice(1)]);
  return raw != null && normalizeHtmlContent(raw) === String(value == null ? '' : value)
    ? String(raw) : (encodeHtml ? editorTextToHtml(value) : String(value == null ? '' : value));
}

function createEmptyPersonForm() {
  return {
    personId: '',
    name: '',
    department: '',
    position: '',
    projectRole: '',
    influence: '',
    detail: '',
    phonePrimary: '',
    phoneSecondary: '',
    phoneTertiary: '',
    companyRelation: '',
    projectUsage: '',
    birthday: '',
    wechatAdded: '',
    relatedCompany: ''
  };
}

// 存库 Y/N ↔ 表单「已添加/未添加」（对齐旧页 select value）
function mapWechatToDisplay(value) {
  const normalized = normalizeString(value);
  if (normalized === 'Y' || normalized === '已添加') {
    return '已添加';
  }
  if (normalized === 'N' || normalized === '未添加') {
    return '未添加';
  }
  return '';
}

function mapWechatToStore(value) {
  const normalized = normalizeString(value);
  if (normalized === 'Y' || normalized === '已添加') {
    return 'Y';
  }
  if (normalized === 'N' || normalized === '未添加') {
    return 'N';
  }
  return '';
}

// 生日尽量归一为 yyyy-MM-dd，供 date picker 使用
function normalizePersonBirthday(value) {
  const raw = normalizeString(value);
  if (!raw) {
    return '';
  }
  const match = raw.match(/(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
  if (match) {
    const month = match[2].length === 1 ? `0${match[2]}` : match[2];
    const day = match[3].length === 1 ? `0${match[3]}` : match[3];
    return `${match[1]}-${month}-${day}`;
  }
  return raw.length >= 10 ? raw.slice(0, 10) : raw;
}

function normalizePersonDetail(item, fallbackId) {
  const source = item || {};
  return {
    personId: normalizeString(source.personId || source.PersonId || source.id || source.Id || source.ID || fallbackId || ''),
    name: normalizeString(source.name || source.Name),
    department: normalizeString(source.department || source.Department),
    position: normalizeString(source.position || source.Position),
    projectRole: normalizeString(source.projectRole || source.ProjectRole),
    influence: normalizeString(source.influence || source.Influence),
    detail: normalizeHtmlContent(source.detail || source.Detail),
    phonePrimary: normalizeString(source.phonePrimary || source.PhonePrimary),
    phoneSecondary: normalizeString(source.phoneSecondary || source.PhoneSecondary),
    phoneTertiary: normalizeString(source.phoneTertiary || source.PhoneTertiary),
    companyRelation: normalizeHtmlContent(source.companyRelation || source.CompanyRelation),
    projectUsage: normalizeString(source.projectUsage || source.ProjectUsage),
    birthday: normalizePersonBirthday(source.birthday || source.Birthday),
    wechatAdded: mapWechatToDisplay(source.wechatAdded || source.WechatAdded),
    relatedCompany: normalizeHtmlContent(source.relatedCompany || source.RelatedCompany),
    // 录入人/日期：供抽屉标题「谁于何时提交」
    recorder: normalizeString(source.recoder || source.Recoder || source.recorder || source.Recorder),
    recorderDate: normalizeString(source.recoderDate || source.RecoderDate || source.recorderDate || source.RecorderDate || source.Recoddate || source.recoddate)
  };
}

function createEmptyDeviceForm() {
  return {
    sApparatusId: '',
    patientVolume: '',
    customerLevel: '',
    tubeSliceCount: '',
    maintenanceStatus: '',
    deviceUsage: '',
    maintenancePrice: '',
    maintenanceCompany: '',
    dealer: '',
    salesPerson: '',
    deviceConfig: '',
    tubeInstallationDate: '',
    tubeDetail: '',
    contractType: '',
    installationCompleteDate: '',
    contractEndDate: '',
    warrantyEndDate: '',
    workstationStatus: 'W',
    workstationBrand: '',
    workstationModel: '',
    tubeStatus: '',
    memo: ''
  };
}

function normalizeDeviceDetail(item, fallbackId) {
  const source = item || {};
  return {
    sApparatusId: normalizeString(source.sApparatusId || source.SApparatusId || source.SApparatusID || fallbackId || ''),
    patientVolume: normalizeString(source.patientVolume || source.PatientVolume || source.SAppMessage2 || source.sAppMessage2),
    customerLevel: normalizeString(source.customerLevel || source.CustomerLevel || source.SAppMessage11 || source.sAppMessage11),
    tubeSliceCount: normalizeString(source.tubeSliceCount || source.TubeSliceCount || source.SAppMessage3 || source.sAppMessage3),
    maintenanceStatus: normalizeHtmlContent(source.maintenanceStatus || source.MaintenanceStatus || source.SAppMessage6 || source.sAppMessage6),
    deviceUsage: normalizeHtmlContent(source.deviceUsage || source.DeviceUsage || source.SAppMessage4 || source.sAppMessage4),
    maintenancePrice: normalizeString(source.maintenancePrice || source.MaintenancePrice || source.WarrantyPrice || source.warrantyPrice || source.SAppMessage7 || source.sAppMessage7),
    maintenanceCompany: normalizeHtmlContent(source.maintenanceCompany || source.MaintenanceCompany || source.WarrantyCompany || source.warrantyCompany || source.SAppMessage9 || source.sAppMessage9),
    dealer: normalizeString(source.dealer || source.Dealer || source.SAppMessage14 || source.sAppMessage14),
    salesPerson: normalizeString(source.salesPerson || source.SalesPerson || source.salesperson || source.Salesperson || source.SAppMessage15 || source.sAppMessage15),
    deviceConfig: normalizeHtmlContent(source.deviceConfig || source.DeviceConfig || source.SAppMessage16R || source.sAppMessage16R || source.SAppMessage16 || source.sAppMessage16),
    tubeInstallationDate: normalizeString(source.tubeInstallationDate || source.TubeInstallationDate || source.TubeInstallDate || source.tubeInstallDate || source.SAppMessage17R || source.sAppMessage17R || source.SAppMessage17 || source.sAppMessage17),
    tubeDetail: normalizeHtmlContent(source.tubeDetail || source.TubeDetail || source.SAppMessage18 || source.sAppMessage18),
    contractType: normalizeString(source.contractType || source.ContractType || source.WarrantyType || source.warrantyType || source.SAppMessage19 || source.sAppMessage19),
    installationCompleteDate: normalizeString(source.installationCompleteDate || source.InstallationCompleteDate || source.SAppMessage20R || source.sAppMessage20R || source.SAppMessage20 || source.sAppMessage20),
    contractEndDate: normalizeString(source.contractEndDate || source.ContractEndDate || source.SAppMessage21R || source.sAppMessage21R || source.SAppMessage21 || source.sAppMessage21),
    warrantyEndDate: normalizeString(source.warrantyEndDate || source.WarrantyEndDate || source.SAppMessage22R || source.sAppMessage22R || source.SAppMessage22 || source.sAppMessage22),
    workstationStatus: normalizeString(source.workstationStatus || source.WorkstationStatus || source.Workstation || source.workstation || source.SAppMessage23 || source.sAppMessage23) || 'W',
    workstationBrand: normalizeString(source.workstationBrand || source.WorkstationBrand || source.SAppMessage24 || source.sAppMessage24),
    workstationModel: normalizeString(source.workstationModel || source.WorkstationModel || source.SAppMessage25 || source.sAppMessage25),
    tubeStatus: normalizeString(source.tubeStatus || source.TubeStatus || source.SAppMessage26 || source.sAppMessage26),
    memo: normalizeHtmlContent(source.memo || source.Memo || source.OtherR || source.otherR || source.Other || source.other),
    // 录入人/日期：供设备抽屉标题 meta
    recorder: normalizeString(source.recoder || source.Recoder || source.recorder || source.Recorder),
    recorderDate: normalizeString(source.recoderDate || source.RecoderDate || source.recorderDate || source.RecorderDate || source.Recoddate || source.recoddate)
  };
}

function buildPersonEditRows(form) {
  const data = form || {};
  return buildPersonEditRowGroup('resource-person', RESOURCE_PERSON_FIELDS.map((field) => buildPersonEditField(data, field)));
}

function buildDeviceEditRows(form) {
  const data = form || {};
  // 旧页/VisitPlanDetail：工作站仅「有」(Y) 时显示品牌、型号；未知(W)/无(N) 隐藏
  const workstationStatus = normalizeString(data.workstationStatus) || 'W';
  const fields = RESOURCE_DEVICE_FIELDS.filter((field) => {
    if (field.key === 'workstationBrand' || field.key === 'workstationModel') {
      return workstationStatus === 'Y';
    }
    return true;
  });
  return buildPersonEditRowGroup('resource-device', fields.map((field) => buildResourceEditField(data, field)));
}

function buildPersonEditRowGroup(prefix, fields) {
  const rows = [];
  let pair = [];

  function pushPair() {
    if (!pair.length) {
      return;
    }
    if (pair.length === 1) {
      pair[0].isFull = true;
    }
    rows.push({ id: `${prefix}-${rows.length}`, fields: pair });
    pair = [];
  }

  (Array.isArray(fields) ? fields : []).forEach((field) => {
    if (field.isFull) {
      pushPair();
      rows.push({ id: `${prefix}-${rows.length}`, fields: [field] });
      return;
    }
    pair.push(field);
    if (pair.length === 2) {
      pushPair();
    }
  });
  pushPair();
  return rows;
}

function buildPersonEditField(form, field) {
  return buildResourceEditField(form, field);
}

// 预览整行交叉淡入防抖（连续输入/长按删除时合并为一次切换）
const PREVIEW_FADE_DEBOUNCE_MS = 160;

// 顶部预览文案：与列表人员卡 title/subtitle 规则一致
function computePersonPreviewText(form) {
  const data = form || {};
  const name = normalizeString(data.name);
  const phone = normalizeString(data.phonePrimary);
  const department = normalizeString(data.department);
  const position = normalizeString(data.position);
  const projectRole = normalizeString(data.projectRole);
  const titleIsPlaceholder = !name;
  const title = name
    ? joinOptionalValues([name, phone], ' -- ')
    : (phone ? joinOptionalValues([TEXTS.personPreviewEmptyName, phone], ' -- ') : TEXTS.personPreviewEmptyName);
  const subtitle = joinOptionalValues([department, position, projectRole], ' -- ') || TEXTS.emptyValue;
  return { title, subtitle, titleIsPlaceholder };
}

// 双层同文案、active=0，用于打开/重置（不触发交叉切换）
function createPersonCrossfadeState(form) {
  const text = computePersonPreviewText(form);
  return {
    previewTitle0: text.title,
    previewTitle1: text.title,
    previewTitlePh0: text.titleIsPlaceholder,
    previewTitlePh1: text.titleIsPlaceholder,
    previewTitleActive: 0,
    previewSubtitle0: text.subtitle,
    previewSubtitle1: text.subtitle,
    previewSubtitleActive: 0,
    resourcePopupSubtitle: text.title,
    resourcePopupSummary: text.subtitle
  };
}

function buildResourceEditField(form, field) {
  // textarea 不可 trim：否则 bindinput 后重建 rows 时行尾 \n 被吃掉，表现为无法换行
  const raw = form && form[field.key];
  const value = field.type === 'textarea'
    ? String(raw == null ? '' : raw)
    : normalizeString(raw);
  const result = {
    key: field.key,
    label: field.label,
    hint: field.hint || '',
    type: field.type || 'input',
    inputType: field.inputType || 'text',
    isFull: !!field.isFull,
    isTextarea: field.type === 'textarea',
    isPicker: field.type === 'picker',
    isDate: field.type === 'date',
    isRadio: field.type === 'radio',
    value,
    viewValue: formatFieldValue(value)
  };
  if (field.type === 'picker') {
    result.options = field.options || [];
    result.optionIndex = pickerIndexOf(result.options, value);
    // 历史脏值不在 options 时仍展示原值，避免误显示「请选择」
    if (value && result.options.indexOf(value) < 0) {
      result.displayValue = value;
    } else {
      result.displayValue = pickerDisplayValue(result.options, value);
    }
  }
  if (field.type === 'date') {
    result.displayValue = value || TEXTS.pickerPlaceholder;
  }
  if (field.type === 'radio') {
    result.options = (field.options || []).map((option) => Object.assign({}, option, {
      checked: normalizeString(option.value) === value
    }));
  }
  return result;
}

function createEmptyTargetForm() {
  return {
    targetId: '',
    sApparatusId: '',
    apparatusModel: '',
    personInChargeSales: '',
    formulateDate: '',
    generalTarget: '',
    completeStatus: '',
    authorization: '',
    attention: '',
    originalFormulateDate: '',
    originalGeneralTarget: '',
    originalCompleteStatus: '',
    originalAuthorization: '',
    originalAttention: ''
  };
}

/** 把各类日期文本尽量规范成 yyyy-MM-dd，供 date picker / 后端解析 */
function normalizeDateInput(value) {
  const raw = normalizeString(value);
  if (!raw || raw === '--' || raw === '请选择' || raw === 'null' || raw === 'undefined') {
    return '';
  }
  const match = raw
    .replace(/年|\/|\./g, '-')
    .replace(/月/g, '-')
    .replace(/日/g, '')
    .match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (!match) {
    return raw;
  }
  const y = match[1];
  const m = String(Number(match[2])).padStart(2, '0');
  const d = String(Number(match[3])).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function normalizeTargetDetail(item, fallbackId) {
  const source = item || {};
  // 只取真实库主键；禁止把列表合成 id（target-xxx）当 targetId 提交
  let targetId = normalizeString(source.id || source.Id || source.ID || '');
  if (!targetId) {
    const fallback = normalizeString(fallbackId || '');
    if (fallback && fallback.indexOf('target-') !== 0) {
      targetId = fallback;
    }
  }
  const form = {
    targetId,
    sApparatusId: normalizeString(source.sApparatusId || source.SApparatusId || source.SApparatusID || source.SApparatusId),
    apparatusModel: normalizeString(source.apparatusModel || source.ApparatusModel),
    personInChargeSales: normalizeString(source.worker || source.Worker || source.PersonInChargeSales),
    formulateDate: normalizeDateInput(source.formulateDate || source.FormulateDate || source.FormulateDate1),
    generalTarget: normalizeString(source.generalTarget || source.GeneralTarget),
    completeStatus: normalizeString(source.completeStatus || source.CompleteStatus),
    authorization: normalizeString(source.authorization || source.Authorization || source.shouquan),
    attention: normalizeString(source.attention || source.Attention || source.guanzhudu)
  };
  return Object.assign(createEmptyTargetForm(), form, {
    originalFormulateDate: form.formulateDate,
    originalGeneralTarget: form.generalTarget,
    originalCompleteStatus: form.completeStatus,
    originalAuthorization: form.authorization,
    originalAttention: form.attention
  });
}

function buildTargetEditRows(form) {
  const data = form || {};
  return buildPersonEditRowGroup('target-edit', TARGET_EDIT_FIELDS.map((field) => buildResourceEditField(data, field)));
}

function buildDeviceChangeLog(originalForm, nextForm) {
  const original = Object.assign(createEmptyDeviceForm(), originalForm || {});
  const next = Object.assign(createEmptyDeviceForm(), nextForm || {});
  const changes = [];
  RESOURCE_DEVICE_FIELDS.forEach((field) => {
    const oldText = normalizeString(original[field.key]);
    const newText = normalizeString(next[field.key]);
    if (oldText !== newText) {
      changes.push(`${field.label}：${oldText}>>>${newText}`);
    }
  });
  return changes.join(';');
}

function createEmptyHospitalPopupForm(type) {
  if (type === HOSPITAL_POPUP_THIRD) {
    return {
      thirdCompanyId: '',
      companyName: '',
      engineer: '',
      detail: '',
      plan: '',
      recorder: '',
      recorderDate: ''
    };
  }
  if (type === HOSPITAL_POPUP_PURCHASE) {
    return {
      purchasePlanId: '',
      product: '',
      budget: '',
      memo: '',
      recorder: '',
      recorderDate: ''
    };
  }
  if (type === HOSPITAL_POPUP_DEPARTMENT) {
    return {
      otherDepartmentId: '',
      departmentName: '',
      detail: '',
      recorder: '',
      recorderDate: ''
    };
  }
  return {};
}

function normalizeThirdCompanyDetail(item) {
  const source = item || {};
  return {
    thirdCompanyId: normalizeString(source.id || source.Id || source.ID || source.thirdCompanyId || source.ThirdCompanyId),
    companyName: normalizeString(source.companyName || source.CompanyName),
    engineer: normalizeString(source.engineer || source.Engineer),
    detail: normalizeHtmlContent(source.detail || source.Detail),
    plan: normalizeHtmlContent(source.plan || source.Plan),
    recorder: normalizeString(source.recoder || source.Recoder || source.recorder || source.Recorder),
    recorderDate: normalizeString(source.recoderDate || source.RecoderDate || source.recorderDate || source.RecorderDate)
  };
}

function normalizePurchaseDetail(item) {
  const source = item || {};
  return {
    purchasePlanId: normalizeString(source.id || source.Id || source.ID || source.purchasePlanId || source.PurchasePlanId),
    product: normalizeString(source.product || source.Product),
    budget: normalizeString(source.budget || source.Budget),
    memo: normalizeHtmlContent(source.memo || source.Memo),
    recorder: normalizeString(source.recoder || source.Recoder || source.recorder || source.Recorder),
    recorderDate: normalizeString(source.recoderDate || source.RecoderDate || source.recorderDate || source.RecorderDate)
  };
}

function normalizeOtherDepartmentDetail(item) {
  const source = item || {};
  return {
    otherDepartmentId: normalizeString(source.id || source.Id || source.ID || source.otherDepartmentId || source.OtherDepartmentId),
    departmentName: normalizeString(source.departmentName || source.DepartmentName),
    detail: normalizeHtmlContent(source.detail || source.Detail),
    recorder: normalizeString(source.recoder || source.Recoder || source.recorder || source.Recorder),
    recorderDate: normalizeString(source.recoderDate || source.RecoderDate || source.recorderDate || source.RecorderDate)
  };
}

function buildHospitalPopupTitle(type, mode) {
  const isCreate = mode === 'create';
  if (type === HOSPITAL_POPUP_THIRD) {
    return isCreate ? '新增第三方信息' : '编辑第三方信息';
  }
  if (type === HOSPITAL_POPUP_PURCHASE) {
    return isCreate ? '新增采购计划' : '编辑采购计划';
  }
  return isCreate ? '新增其他科室情况' : '编辑其他科室情况';
}

// 对齐 VisitPlanDetail：有录入人时显示「姓名 于 yyyy-MM-dd 提交」
function buildMetaText(recorder, recorderDate) {
  const name = normalizeString(recorder);
  if (!name) {
    return '';
  }
  const dateText = normalizeString(recorderDate) || '--';
  return `${name} 于 ${dateText} 提交`;
}

function createPlanFilters() {
  return PLAN_FILTERS.map((item) => Object.assign({}, item));
}

/** 对齐旧 getHtmlText：去标签/实体 + 去全部空白（仅适合单行短字段） */
function getHtmlText(val) {
  const raw = val == null ? '' : String(val);
  if (!raw) {
    return '';
  }
  return raw.replace(/<.+?>|&.+?;/g, '').replace(/\s/g, '');
}

/**
 * 多行长文本清洗（对齐 VisitPlanDetail / SaveVisitPlanApply）：
 * 去标签与实体，保留换行与行内空格，避免阻碍/措施等被压成一行。
 */
function sanitizeMultilineText(val) {
  let text = val == null ? '' : String(val);
  if (!text) {
    return '';
  }
  text = text
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n')
    .replace(/<\/div>/gi, '\n')
    .replace(/<.+?>|&.+?;/g, '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return text;
}

function createEmptyRecordForm() {
  return {
    sApparatusId: '',
    modelLabel: '',
    type: 'phone',
    periodicalTarget: '',
    periodicalTargetOld: '',
    periodicalTargetId: '',
    scheduleInfo: '',
    scheduleObjective: '',
    auditAdvice: '',
    scheduleResult: '',
    schedulePlan: ''
  };
}

function buildRecordModelOptions(targetRows) {
  const list = Array.isArray(targetRows) ? targetRows : [];
  const options = [{ id: '', label: '请选择', sApparatusId: '' }];
  list.forEach((item) => {
    const source = (item && item.source) || item || {};
    const sApparatusId = normalizeString(
      source.SApparatusId || source.sApparatusId || source.SApparatusID ||
      (item && (item.sApparatusId || item.SApparatusId)) || ''
    );
    if (!sApparatusId) {
      return;
    }
    const model = normalizeString(
      source.ApparatusModel || source.apparatusModel || (item && item.title) || sApparatusId
    );
    options.push({
      id: sApparatusId,
      label: model,
      sApparatusId
    });
  });
  return options;
}

function createTabs(counts) {
  const data = counts || {};
  return [
    { key: TAB_PLAN, label: TEXTS.planTab, count: data.plan || 0 },
    { key: TAB_HOSPITAL, label: TEXTS.hospitalTab, count: data.hospital || 0 },
    { key: TAB_RESOURCE, label: TEXTS.resourceTab, count: data.resource || 0 }
  ];
}

function createHospitalTabs(counts) {
  const data = counts || {};
  return [
    { key: HOSPITAL_TAB_BASE, label: TEXTS.hospitalBaseTab, count: data.base || 0 },
    { key: HOSPITAL_TAB_OTHER, label: TEXTS.hospitalOtherTab, count: data.other || 0 }
  ];
}

function createResourceTabs(counts) {
  const data = counts || {};
  return [
    { key: RESOURCE_TAB_PERSON, label: TEXTS.personTab, count: data.person || 0 },
    { key: RESOURCE_TAB_DEVICE, label: TEXTS.deviceTab, count: data.device || 0 }
  ];
}

function buildResourceMotionRows(type, rows) {
  const normalizedType = type === RESOURCE_TAB_DEVICE ? RESOURCE_TAB_DEVICE : RESOURCE_TAB_PERSON;
  return (Array.isArray(rows) ? rows : []).map((row, index) => Object.assign({}, row, {
    id: `${normalizedType}-${row.id || index}`,
    sourceId: row.id || '',
    sourceIndex: index,
    sourceType: normalizedType
  }));
}

function buildEnteringMotionItems(items) {
  return (items || []).map((item, index) => withMotionState(item, 'entering', index));
}

function getResourceEmptyText(type) {
  return type === RESOURCE_TAB_DEVICE ? TEXTS.emptyDevice : TEXTS.emptyPerson;
}

function makeHospitalLine(key, value) {
  // 旧 contenteditable 可能含 <br/>：归一为 \n 后 pre-wrap 正常换行，不露标签、不压成一行
  const text = normalizeHtmlContent(value);
  return {
    key,
    text: text || TEXTS.emptyValue
  };
}

function normalizeHospitalInfoCard(item, index, type) {
  const source = item || {};
  const id = normalizeString(source.id || source.Id || source.ID || `${type}-${index}`);
  if (type === 'third') {
    return {
      id,
      source,
      sourceType: type,
      title: joinValues([
        pickValue(source, ['CompanyName', 'companyName']),
        pickValue(source, ['Engineer', 'engineer'])
      ], ' -- '),
      lines: [
        makeHospitalLine(`${id}-detail`, pickValue(source, ['Detail', 'detail'])),
        makeHospitalLine(`${id}-plan`, pickValue(source, ['Plan', 'plan']))
      ],
      foot: joinOptionalValues([
        pickValue(source, ['Recoder', 'recoder', 'Recorder', 'recorder']),
        pickValue(source, ['RecoderDate', 'recoderDate', 'RecorderDate', 'recorderDate'])
      ], ' ')
    };
  }
  if (type === 'purchase') {
    return {
      id,
      source,
      sourceType: type,
      title: joinValues([
        pickValue(source, ['Product', 'product']),
        pickValue(source, ['Budget', 'budget'])
      ], ' -- '),
      lines: [
        makeHospitalLine(`${id}-memo`, pickValue(source, ['Memo', 'memo']))
      ],
      foot: joinOptionalValues([
        pickValue(source, ['Recoder', 'recoder', 'Recorder', 'recorder']),
        pickValue(source, ['RecoderDate', 'recoderDate', 'RecorderDate', 'recorderDate'])
      ], ' ')
    };
  }
  return {
    id,
    source,
    sourceType: type,
    title: displayValue(source, ['DepartmentName', 'departmentName']),
    lines: [
      makeHospitalLine(`${id}-detail`, pickValue(source, ['Detail', 'detail']))
    ],
    foot: joinOptionalValues([
      pickValue(source, ['Recoder', 'recoder', 'Recorder', 'recorder']),
      pickValue(source, ['RecoderDate', 'recoderDate', 'RecorderDate', 'recorderDate'])
    ], ' ')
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
  const alpha = (POPUP_BACKDROP_ALPHA * normalizedProgress).toFixed(3);
  const blur = (POPUP_BACKDROP_BLUR_RPX * normalizedProgress).toFixed(2);
  return `background: rgba(15, 23, 42, ${alpha}); backdrop-filter: blur(${blur}rpx); -webkit-backdrop-filter: blur(${blur}rpx); transition: ${transition || 'none'};`;
}

function buildFixedPageLockStyle(scrollTop) {
  const normalizedTop = Math.max(0, Number(scrollTop) || 0);
  return `overflow:hidden;height:100vh;position:fixed;left:0;right:0;top:-${normalizedTop}px;width:100%;`;
}

function buildFixedPageContentLockStyle(scrollTop) {
  const normalizedTop = Math.max(0, Number(scrollTop) || 0);
  return `position:fixed;left:0;right:0;top:-${normalizedTop}px;width:100%;`;
}

function getDrawerBackdropProgress(offset) {
  return 1 - clampDrawerProgress((Number(offset) || 0) / DRAWER_PROGRESS_DISTANCE);
}

function shouldCloseDrawer(deltaX, deltaY) {
  return deltaY > DRAWER_CLOSE_THRESHOLD && Math.abs(deltaY) > Math.abs(deltaX) * DRAWER_VERTICAL_RATIO;
}

function pickValue(source, candidates) {
  const item = source || {};
  for (let index = 0; index < candidates.length; index += 1) {
    const key = candidates[index];
    if (Object.prototype.hasOwnProperty.call(item, key)) {
      const value = normalizeString(item[key]);
      if (value) {
        return value;
      }
    }
  }
  return '';
}

function displayValue(source, candidates, fallback) {
  return formatFieldValue(pickValue(source, candidates), fallback == null ? TEXTS.emptyValue : fallback);
}

function joinValues(values, separator) {
  const list = (Array.isArray(values) ? values : [])
    .map((value) => formatFieldValue(value, ''))
    .filter(Boolean);
  return list.length ? list.join(separator || ' / ') : TEXTS.emptyValue;
}

function joinOptionalValues(values, separator) {
  const list = (Array.isArray(values) ? values : [])
    .map((value) => formatFieldValue(value, ''))
    .filter(Boolean);
  return list.length ? list.join(separator || ' / ') : '';
}

function makeField(label, value, isFull) {
  return {
    label,
    value: formatFieldValue(value),
    isFull: !!isFull
  };
}

function makeOptionalField(label, source, candidates, isFull) {
  const value = pickValue(source, candidates);
  return value ? makeField(label, value, isFull) : null;
}

// 计划列表半宽单行约可容纳的中文宽度单位（略保守，避免半宽内换行）
const VISIT_PLAN_HALF_ROW_MAX_UNITS = 8;

function estimateTextDisplayUnits(text) {
  const str = normalizeString(text);
  let units = 0;
  for (let i = 0; i < str.length; i += 1) {
    const ch = str.charAt(i);
    if (ch === '\n' || ch === '\r') {
      return VISIT_PLAN_HALF_ROW_MAX_UNITS + 1;
    }
    const code = str.charCodeAt(i);
    // 中文/全角等按 1，半角英文数字按约半宽
    units += code > 0x00ff ? 1 : 0.55;
  }
  return units;
}

// 半宽下会折成多行（或本身含换行）的字段 → 升为整行
function shouldVisitPlanFieldBeFull(value) {
  const text = normalizeString(value);
  if (!text) {
    return false;
  }
  if (/[\r\n]/.test(text)) {
    return true;
  }
  return estimateTextDisplayUnits(text) > VISIT_PLAN_HALF_ROW_MAX_UNITS;
}

function makeVisitPlanField(label, value) {
  const raw = normalizeString(value);
  // isLong：内容偏长，视觉上用整行内容块；isFull：排版占满一行（含末尾奇数短字段）
  const isLong = raw ? shouldVisitPlanFieldBeFull(raw) : false;
  return {
    label,
    value: formatFieldValue(value),
    isFull: isLong,
    isLong
  };
}

function makeOptionalVisitPlanField(label, source, candidates) {
  const value = pickValue(source, candidates);
  return value ? makeVisitPlanField(label, value) : null;
}

function buildInfoRows(prefix, fields) {
  const rows = [];
  let pair = [];

  function pushPair() {
    if (!pair.length) {
      return;
    }
    if (pair.length === 1) {
      pair[0].isFull = true;
    }
    rows.push({ id: `${prefix}-${rows.length}`, fields: pair });
    pair = [];
  }

  (Array.isArray(fields) ? fields : []).forEach((field, index) => {
    if (!field || !field.label) {
      return;
    }
    const normalized = {
      key: `${prefix}-${index}`,
      label: field.label,
      value: formatFieldValue(field.value),
      isFull: !!field.isFull,
      isLong: !!field.isLong
    };
    if (normalized.isFull) {
      pushPair();
      rows.push({ id: `${prefix}-${rows.length}`, fields: [normalized] });
      return;
    }
    pair.push(normalized);
    if (pair.length === 2) {
      pushPair();
    }
  });

  pushPair();
  return rows;
}

function buildHeroMetaText(detail) {
  const areaText = joinValues([
    pickValue(detail, ['Area', 'area']),
    pickValue(detail, ['Region', 'region']),
    pickValue(detail, ['City', 'city'])
  ]);
  const parts = [];
  const status = displayValue(detail, ['MaintenanceStatus', 'maintenanceStatus'], '');
  const worker = displayValue(detail, ['Worker', 'worker'], '');
  const updateDate = displayValue(detail, ['UpdateDate', 'updateDate'], '');
  if (areaText !== TEXTS.emptyValue) parts.push(`区域：${areaText}`);
  if (worker) parts.push(`责任：${worker}`);
  if (status) parts.push(`现状：${status}`);
  if (updateDate) parts.push(`更新：${updateDate}`);
  return parts.join('，');
}

function buildPlanDeviceLabel(detail) {
  return joinOptionalValues([
    pickValue(detail, ['ApparatusModel', 'apparatusModel']),
    pickValue(detail, ['SApparatusId', 'SApparatusID', 'sApparatusId'])
  ], '--');
}

function buildOverviewRows(detail) {
  const modelText = joinValues([
    pickValue(detail, ['ModelSN', 'modelSN']),
    pickValue(detail, ['ApparatusModel', 'apparatusModel'])
  ], ' -- ');
  const producerText = joinValues([
    pickValue(detail, ['Producer', 'producer']),
    pickValue(detail, ['TYPE', 'Type', 'type'])
  ], ' -- ');
  const areaText = joinValues([
    pickValue(detail, ['Area', 'area']),
    pickValue(detail, ['Region', 'region']),
    pickValue(detail, ['City', 'city'])
  ]);

  return buildInfoRows('overview', [
    makeField('客户', displayValue(detail, ['CustomerName', 'customerName'])),
    makeField('设备编号', displayValue(detail, ['SApparatusId', 'SApparatusID', 'sApparatusId'])),
    makeField('设备型号', modelText),
    makeField('厂家/类型', producerText),
    makeField('授权', displayValue(detail, ['Authorization', 'authorization'])),
    makeField('关注度', displayValue(detail, ['Attention', 'attention'])),
    makeField('责任人', displayValue(detail, ['Worker', 'worker'])),
    makeField('事件级别', displayValue(detail, ['ItemClass', 'itemClass'])),
    makeField('区域', areaText),
    makeField('保修类型', displayValue(detail, ['WarrantyType', 'warrantyType'])),
    makeField('最近结果', displayValue(detail, ['ScheduleResult', 'scheduleResult']), true),
    makeField('后续策略', displayValue(detail, ['SchedulePlan', 'schedulePlan']), true)
  ]);
}

function normalizeTargetItem(item, index) {
  const source = item || {};
  const rawId = normalizeString(source.id || source.Id || source.ID);
  const sApparatusId = normalizeString(pickValue(source, ['SApparatusId', 'SApparatusID', 'sApparatusId']));
  const id = `target-${rawId || sApparatusId || index}-${index}`;
  const producerText = joinValues([
    pickValue(source, ['Producer', 'producer']),
    pickValue(source, ['Bu', 'BU', 'bu']),
    sApparatusId
  ], ' --- ');
  return {
    id,
    source,
    title: displayValue(source, ['ApparatusModel', 'apparatusModel']),
    rows: buildInfoRows(`target-${id}`, [
      makeField('厂家', producerText, true),
      makeField('授权', displayValue(source, ['Authorization', 'authorization'])),
      makeField('关注度', displayValue(source, ['Attention', 'attention'])),
      makeField('总目标', displayValue(source, ['GeneralTarget', 'generalTarget']), true)
    ])
  };
}

function inferPlanFilterKey(statusText) {
  const status = normalizeString(statusText);
  if (status.indexOf('结束') >= 0) return 'done';
  if (status.indexOf('取消') >= 0) return 'cancel';
  if (status.indexOf('未来') >= 0) return 'future';
  if (status.indexOf('进行中') >= 0) return 'progress';
  return 'unknown';
}

// 四态独立色：进行中 progress / 未来 future / 结束 done / 取消 cancel
function resolvePlanTone(filterKey) {
  if (filterKey === 'done') return 'done';
  if (filterKey === 'cancel') return 'cancel';
  if (filterKey === 'future') return 'future';
  if (filterKey === 'progress') return 'progress';
  return 'plain';
}

function normalizeVisitPlanItem(item, index) {
  const source = item || {};
  const refNo = displayValue(source, ['RefNo', 'refNo'], '');
  const rawId = normalizeString(source.id || source.Id || source.ID);
  const visitPlanId = displayValue(source, ['Id', 'ID', 'id'], '');
  const id = `visit-${rawId || normalizeString(visitPlanId) || normalizeString(refNo) || index}-${index}`;
  const status = displayValue(source, ['PlanStatus', 'planStatus']);
  const filterKey = inferPlanFilterKey(status);
  return {
    id,
    refNo,
    visitPlanId,
    title: refNo || visitPlanId || id,
    status,
    filterKey,
    tone: resolvePlanTone(filterKey),
    // 计划列表：默认一行两字段；半宽下会换行的内容自动升为整行（见 shouldVisitPlanFieldBeFull）
    rows: buildInfoRows(`visit-${id}`, [
      makeVisitPlanField('ID', visitPlanId),
      makeOptionalVisitPlanField('RefNo', source, ['RefNo', 'refNo']),
      makeOptionalVisitPlanField('阶段性目标', source, ['PeriodicalTarget1', 'periodicalTarget1', 'PeriodicalTarget', 'periodicalTarget']),
      makeVisitPlanField('申请人', pickValue(source, ['Recoder', 'recoder'])),
      makeVisitPlanField('申请时间', pickValue(source, ['RecoderDate', 'recoderDate'])),
      makeVisitPlanField('计划时间', pickValue(source, ['ScheduleDate1', 'scheduleDate1', 'ScheduleDate', 'scheduleDate'])),
      makeOptionalVisitPlanField('结束时间', source, ['CloseDate', 'closeDate']),
      makeVisitPlanField('阻碍', pickValue(source, ['ScheduleInfo1', 'scheduleInfo1', 'ScheduleInfo', 'scheduleInfo'])),
      makeVisitPlanField('执行措施', pickValue(source, ['ScheduleObjective1', 'scheduleObjective1', 'ScheduleObjective', 'scheduleObjective'])),
      makeOptionalVisitPlanField('公司意见', source, ['AuditAdvice1', 'auditAdvice1', 'AuditAdvice', 'auditAdvice', 'CompanyOpinion', 'companyOpinion']),
      makeOptionalVisitPlanField('结果', source, ['ScheduleResult1', 'scheduleResult1', 'ScheduleResult', 'scheduleResult']),
      makeOptionalVisitPlanField('策略', source, ['SchedulePlan1', 'schedulePlan1', 'SchedulePlan', 'schedulePlan'])
    ])
  };
}

function filterVisitPlans(list, filters) {
  const activeKeys = (Array.isArray(filters) ? filters : [])
    .filter((item) => item && item.checked)
    .map((item) => item.key);
  // 旧页全不选时不附加WHERE；每个LIKE独立命中，不能强制归为单一状态。
  const rows = Array.isArray(list) ? list : [];
  if (!activeKeys.length) return rows;
  const matches = filters.filter((item) => item.checked).map((item) => item.match);
  return rows.filter((item) => matches.some((match) => normalizeString(item.status).includes(match)));
}

function normalizePersonItem(item, index) {
  const source = item || {};
  const id = normalizeString(source.id || source.Id || source.ID || `person-${index}`);
  const name = displayValue(source, ['Name', 'name']);
  const phonePrimary = displayValue(source, ['PhonePrimary', 'phonePrimary'], '');
  const department = displayValue(source, ['Department', 'department'], '');
  const position = displayValue(source, ['Position', 'position'], '');
  const projectRole = displayValue(source, ['ProjectRole', 'projectRole'], '');
  const detail = displayValue(source, ['Detail', 'detail'], '');
  return {
    id,
    type: RESOURCE_TAB_PERSON,
    title: joinValues([name, phonePrimary], ' -- '),
    subtitle: joinValues([department, position, projectRole], ' -- '),
    summary: formatFieldValue(normalizeHtmlContent(detail)),
    source,
    rows: buildInfoRows(`person-${id}`, [
      makeField('项目角色', displayValue(source, ['ProjectRole', 'projectRole'])),
      makeField('项目作用', displayValue(source, ['Influence', 'influence'])),
      makeField('联系方式1', displayValue(source, ['PhonePrimary', 'phonePrimary'])),
      makeField('联系方式2', displayValue(source, ['PhoneSecondary', 'phoneSecondary'])),
      makeField('联系方式3', displayValue(source, ['PhoneTertiary', 'phoneTertiary'])),
      makeField('生日', displayValue(source, ['Birthday', 'birthday'])),
      makeField('是否添加微信', displayValue(source, ['WechatAdded', 'wechatAdded'])),
      makeField('科室', displayValue(source, ['Department', 'department'])),
      makeField('职务', displayValue(source, ['Position', 'position'])),
      makeField('和公司关系', displayValue(source, ['ProjectUsage', 'projectUsage'])),
      makeField('联系人详细信息', displayValue(source, ['Detail', 'detail']), true),
      makeField('关系描述', displayValue(source, ['CompanyRelation', 'companyRelation']), true),
      makeField('常联系公司/人', displayValue(source, ['RelatedCompany', 'relatedCompany']), true)
    ])
  };
}

function normalizeDeviceItem(item, index) {
  const source = item || {};
  const id = normalizeString(source.sApparatusId || source.SApparatusId || source.SApparatusID || `device-${index}`);
  const maintenanceStatus = displayValue(source, ['MaintenanceStatus', 'maintenanceStatus'], '');
  const contractType = displayValue(source, ['ContractType', 'contractType', 'WarrantyType', 'warrantyType', 'SAppMessage19', 'sAppMessage19'], '');
  const contractEndDate = displayValue(source, ['ContractEndDate', 'contractEndDate', 'SAppMessage21R', 'sAppMessage21R'], '');
  return {
    id,
    type: RESOURCE_TAB_DEVICE,
    title: joinValues([pickValue(source, ['Bu', 'BU', 'bu']), pickValue(source, ['ApparatusModel', 'apparatusModel'])], ' / '),
    subtitle: joinValues([pickValue(source, ['Producer', 'producer']), pickValue(source, ['Type', 'TYPE', 'type']), pickValue(source, ['Sn', 'SN', 'sn'])], ' -- '),
    summary: joinValues([normalizeHtmlContent(maintenanceStatus), contractType, contractEndDate], ' -- '),
    source,
    rows: buildInfoRows(`device-${id}`, [
      makeField('设备编号', displayValue(source, ['SApparatusId', 'SApparatusID', 'sApparatusId'])),
      makeField('设备病人量(月)', displayValue(source, ['PatientVolume', 'patientVolume', 'SAppMessage2', 'sAppMessage2'])),
      makeField('级别', displayValue(source, ['CustomerLevel', 'customerLevel', 'SAppMessage11', 'sAppMessage11'])),
      makeField('设备安装时间', displayValue(source, ['InstallationCompleteDate', 'installationCompleteDate', 'SAppMessage20R', 'sAppMessage20R'])),
      makeField('设备质保结束时间', displayValue(source, ['WarrantyEndDate', 'warrantyEndDate', 'SAppMessage22R', 'sAppMessage22R'])),
      makeField('工作站情况', displayValue(source, ['WorkstationStatus', 'workstationStatus', 'Workstation', 'workstation', 'SAppMessage23', 'sAppMessage23'])),
      makeField('工作站品牌', displayValue(source, ['WorkstationBrand', 'workstationBrand', 'SAppMessage24', 'sAppMessage24'])),
      makeField('工作站型号', displayValue(source, ['WorkstationModel', 'workstationModel', 'SAppMessage25', 'sAppMessage25'])),
      makeField('设备主要用途', displayValue(source, ['DeviceUsage', 'deviceUsage', 'MainUsage', 'mainUsage', 'SAppMessage4', 'sAppMessage4']), true),
      makeField('维修现状', displayValue(source, ['MaintenanceStatus', 'maintenanceStatus']), true),
      makeField('保修情况', contractType || TEXTS.emptyValue),
      makeField('保修价格', displayValue(source, ['MaintenancePrice', 'maintenancePrice', 'WarrantyPrice', 'warrantyPrice', 'SAppMessage7', 'sAppMessage7'])),
      makeField('保修结束时间', contractEndDate || TEXTS.emptyValue),
      makeField('保修公司', displayValue(source, ['MaintenanceCompany', 'maintenanceCompany', 'WarrantyCompany', 'warrantyCompany', 'SAppMessage9', 'sAppMessage9']), true),
      makeField('设备详细配置', displayValue(source, ['DeviceConfig', 'deviceConfig', 'SAppMessage16R', 'sAppMessage16R']), true),
      makeField('设备或者球管经销商', displayValue(source, ['Dealer', 'dealer', 'SAppMessage14', 'sAppMessage14'])),
      makeField('设备或球管销售员', displayValue(source, ['SalesPerson', 'salesPerson', 'Salesperson', 'salesperson', 'SAppMessage15', 'sAppMessage15'])),
      makeField('备注', displayValue(source, ['Memo', 'memo', 'OtherR', 'otherR']), true),
      makeField('球管安装时间', displayValue(source, ['TubeInstallationDate', 'tubeInstallationDate', 'TubeInstallDate', 'tubeInstallDate', 'SAppMessage17R', 'sAppMessage17R'])),
      makeField('球管当前状态', displayValue(source, ['TubeStatus', 'tubeStatus', 'SAppMessage26', 'sAppMessage26'])),
      makeField('球管当前曝光次数', displayValue(source, ['TubeSliceCount', 'tubeSliceCount', 'SAppMessage3', 'sAppMessage3'])),
      makeField('球管情况详细说明', displayValue(source, ['TubeDetail', 'tubeDetail', 'SAppMessage18', 'sAppMessage18']), true)
    ])
  };
}

function buildTabCounts(targetRows, visitPlanRows, personRows, deviceRows, hospitalOtherCount) {
  return {
    plan: targetRows.length + visitPlanRows.length,
    hospital: 1 + (Number(hospitalOtherCount) || 0),
    resource: personRows.length + deviceRows.length
  };
}

function buildPageState(data, planFilters) {
  const source = data || {};
  const detail = source.detail || {};
  const filters = Array.isArray(planFilters) ? planFilters : createPlanFilters();
  const targetRows = (Array.isArray(source.targetList) ? source.targetList : []).map(normalizeTargetItem);
  const visitPlanRows = (Array.isArray(source.visitPlans) ? source.visitPlans : []).map(normalizeVisitPlanItem);
  const personRows = (Array.isArray(source.persons) ? source.persons : []).map(normalizePersonItem);
  const deviceRows = (Array.isArray(source.devices) ? source.devices : []).map(normalizeDeviceItem);
  const thirdCompanies = (Array.isArray(source.thirdCompanies) ? source.thirdCompanies : []).map((item, index) => normalizeHospitalInfoCard(item, index, 'third'));
  const purchasePlans = (Array.isArray(source.purchasePlans) ? source.purchasePlans : []).map((item, index) => normalizeHospitalInfoCard(item, index, 'purchase'));
  const otherDepartments = (Array.isArray(source.otherDepartments) ? source.otherDepartments : []).map((item, index) => normalizeHospitalInfoCard(item, index, 'department'));
  const hospitalOtherCount = thirdCompanies.length + purchasePlans.length + otherDepartments.length;
  const filteredVisitPlans = filterVisitPlans(visitPlanRows, filters);
  const hospitalForm = buildHospitalFormFromInfo(source.hospitalInfo || {});
  const hospitalMorphRows = buildHospitalMorphRows(hospitalForm);

  return {
    detail,
    heroMetaText: buildHeroMetaText(detail),
    planDeviceLabel: buildPlanDeviceLabel(detail),
    overviewRows: buildOverviewRows(detail),
    targetRows,
    visitPlanRows,
    filteredVisitPlans: buildVisibleMotionItems(filteredVisitPlans),
    visiblePlanCount: filteredVisitPlans.length,
    planEmptyMode: filteredVisitPlans.length ? 'hidden' : 'visible',
    planEmptyText: filteredVisitPlans.length ? '' : TEXTS.emptyVisitPlan,
    planReserveMode: '',
    planReserveStyle: '',
    hospitalForm,
    hospitalDraft: Object.assign({}, hospitalForm),
    hospitalMorphRows,
    hospitalBaseRows: hospitalMorphRows.base,
    hospitalBillingRows: hospitalMorphRows.billing,
    hospitalEditing: false,
    hospitalSaving: false,
    hospitalModeStageStyle: '',
    hospitalAnimating: false,
    hospitalControlsReady: false,
    hospitalModeDirection: 'forward',
    hospitalEditFields: buildHospitalEditFields(hospitalForm),
    hospitalTabs: createHospitalTabs({ base: 1, other: hospitalOtherCount }),
    activeHospitalTabIndex: 0,
    activeHospitalTab: HOSPITAL_TAB_BASE,
    hospitalTabContentVisible: true,
    thirdCompanies,
    purchasePlans,
    otherDepartments,
    personRows,
    deviceRows,
    visibleResourceRows: buildVisibleMotionItems(buildResourceMotionRows(RESOURCE_TAB_PERSON, personRows)),
    resourceEmptyMode: personRows.length ? 'hidden' : 'visible',
    resourceEmptyText: personRows.length ? '' : TEXTS.emptyPerson,
    resourceReserveMode: '',
    resourceReserveStyle: '',
    resourceTabs: createResourceTabs({ person: personRows.length, device: deviceRows.length }),
    planFilters: filters,
    tabs: createTabs(buildTabCounts(targetRows, visitPlanRows, personRows, deviceRows, hospitalOtherCount))
  };
}

function buildPlanOnlyState(data, planFilters, currentState) {
  const source = data || {};
  const state = currentState || {};
  const detail = source.detail || {};
  const filters = Array.isArray(planFilters) ? planFilters : createPlanFilters();
  const visitPlanRows = (Array.isArray(source.visitPlans) ? source.visitPlans : []).map(normalizeVisitPlanItem);
  const filteredVisitPlans = filterVisitPlans(visitPlanRows, filters);
  const targetRows = Array.isArray(state.targetRows) ? state.targetRows : [];
  const personRows = Array.isArray(state.personRows) ? state.personRows : [];
  const deviceRows = Array.isArray(state.deviceRows) ? state.deviceRows : [];
  const hospitalOtherCount = (Array.isArray(state.thirdCompanies) ? state.thirdCompanies.length : 0)
    + (Array.isArray(state.purchasePlans) ? state.purchasePlans.length : 0)
    + (Array.isArray(state.otherDepartments) ? state.otherDepartments.length : 0);

  return {
    planDeviceLabel: buildPlanDeviceLabel(detail),
    visitPlanRows,
    filteredVisitPlans: buildVisibleMotionItems(filteredVisitPlans),
    visiblePlanCount: filteredVisitPlans.length,
    planEmptyMode: filteredVisitPlans.length ? 'hidden' : 'visible',
    planEmptyText: filteredVisitPlans.length ? '' : TEXTS.emptyVisitPlan,
    planReserveMode: '',
    planReserveStyle: '',
    tabs: createTabs(buildTabCounts(targetRows, visitPlanRows, personRows, deviceRows, hospitalOtherCount))
  };
}

function rpxToPx(value) {
  const systemInfo = wx.getSystemInfoSync ? wx.getSystemInfoSync() : {};
  const windowWidth = Number(systemInfo.windowWidth) || 375;
  return (Number(value) || 0) * windowWidth / 750;
}

function buildListReserveStyle(heightPx, animated) {
  const normalizedHeight = Math.max(0, Number(heightPx) || 0);
  const transition = animated
    ? `height ${EMPTY_RESERVE_ANIMATION_MS}ms ${EMPTY_RESERVE_CURVE}`
    : 'none';
  return `height: ${normalizedHeight}px; transition: ${transition};`;
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  behaviors: [overlayBackIntercept],

  data: {
    texts: TEXTS,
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
    hasLoaded: false,
    activeTabIndex: 0,
    activeTab: TAB_PLAN,
    tabContentVisible: true,
    detail: null,
    heroMetaText: '',
    planDeviceLabel: '',
    overviewRows: [],
    targetRows: [],
    visitPlanRows: [],
    filteredVisitPlans: [],
    planEmptyMode: 'visible',
    planEmptyText: TEXTS.emptyVisitPlan,
    planReserveMode: '',
    planReserveStyle: '',
    planFilters: createPlanFilters(),
    hospitalForm: buildHospitalFormFromInfo({}),
    hospitalDraft: buildHospitalFormFromInfo({}),
    hospitalBaseRows: [],
    hospitalBillingRows: [],
    hospitalMorphRows: buildHospitalMorphRows({}),
    hospitalEditing: false,
    hospitalSaving: false,
    hospitalModeStageStyle: '',
    hospitalAnimating: false,
    hospitalControlsReady: false,
    hospitalModeDirection: 'forward',
    hospitalEditFields: buildHospitalEditFields({}),
    hospitalTabs: createHospitalTabs(),
    activeHospitalTabIndex: 0,
    activeHospitalTab: HOSPITAL_TAB_BASE,
    hospitalTabContentVisible: true,
    thirdCompanies: [],
    purchasePlans: [],
    otherDepartments: [],
    personRows: [],
    deviceRows: [],
    visibleResourceRows: [],
    resourceEmptyMode: 'visible',
    resourceEmptyText: TEXTS.emptyPerson,
    resourceReserveMode: '',
    resourceReserveStyle: '',
    resourceTabs: createResourceTabs(),
    activeResourceTabIndex: 0,
    activeResourceTab: RESOURCE_TAB_PERSON,
    resourceTabContentVisible: true,
    isTargetPopupVisible: false,
    isTargetPopupEntered: false,
    isTargetPopupContentEntered: false,
    targetPopupPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
    targetPopupBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
    targetPopupTitle: '',
    targetPopupSubtitle: '',
    targetForm: createEmptyTargetForm(),
    targetEditRows: buildTargetEditRows(createEmptyTargetForm()),
    targetPopupSaving: false,
    isResourcePopupVisible: false,
    isResourcePopupEntered: false,
    isResourcePopupContentEntered: false,
    resourcePopupPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
    resourcePopupBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
    resourcePopupType: RESOURCE_TAB_PERSON,
    resourcePopupTitle: TEXTS.personPopupTitle,
    resourcePopupMetaText: '',
    resourcePopupSubtitle: '',
    resourcePopupSummary: '',
    // 人员预览卡：整行双层交叉淡入
    previewTitle0: TEXTS.personPreviewEmptyName,
    previewTitle1: TEXTS.personPreviewEmptyName,
    previewTitlePh0: true,
    previewTitlePh1: true,
    previewTitleActive: 0,
    previewSubtitle0: TEXTS.emptyValue,
    previewSubtitle1: TEXTS.emptyValue,
    previewSubtitleActive: 0,
    resourcePopupRows: [],
    resourcePersonForm: createEmptyPersonForm(),
    resourcePersonRows: buildPersonEditRows(createEmptyPersonForm()),
    resourceDeviceForm: createEmptyDeviceForm(),
    resourceDeviceOriginalForm: createEmptyDeviceForm(),
    resourceDeviceRows: buildDeviceEditRows(createEmptyDeviceForm()),
    resourcePopupSourceId: '',
    resourcePopupSaving: false,
    otherDepartmentOptions: OTHER_DEPARTMENT_OPTIONS,
    isHospitalPopupVisible: false,
    isHospitalPopupEntered: false,
    isHospitalPopupContentEntered: false,
    hospitalPopupPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
    hospitalPopupBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
    hospitalPopupType: '',
    hospitalPopupTitle: '',
    hospitalPopupMetaText: '',
    hospitalPopupForm: createEmptyHospitalPopupForm(),
    activeHospitalItemId: '',
    isSavingHospitalPopup: false,
    isRecordPopupVisible: false,
    isRecordPopupEntered: false,
    isRecordPopupContentEntered: false,
    recordPopupPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
    recordPopupBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
    recordForm: createEmptyRecordForm(),
    recordModelOptions: [{ id: '', label: '请选择', sApparatusId: '' }],
    recordModelLabels: ['请选择'],
    recordModelIndex: 0,
    recordPopupSaving: false
  },

  onLoad(options) {
    this._pageScrollTop = 0;
    this._pageLockScrollTop = 0;
    this._sApparatusId = decodeRouteValue((options && (options.sApparatusId || options.SApparatusId || options.ID || options.id)) || '');
    this._activePlanSApparatusId = this._sApparatusId;
    this._pendingPlanSApparatusId = '';
    this._planDeviceRequestSeq = 0;
    this.syncNavLayout();
    this.loadPageData();
  },

  onShow() {
    this.syncNavLayout();
    if (this._refreshAfterReturn) {
      this._refreshAfterReturn = false;
      this.loadPageData();
    }
  },

  onPullDownRefresh() {
    this.loadPageData();
  },

  onPageScroll(e) {
    this._pageScrollTop = e && typeof e.scrollTop === 'number' ? e.scrollTop : 0;
  },

  onUnload() {
    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }
    if (this._tabTimer) {
      clearTimeout(this._tabTimer);
      this._tabTimer = null;
    }
    if (this._planFilterTimer) {
      clearTimeout(this._planFilterTimer);
      this._planFilterTimer = null;
    }
    if (this._planEmptyTimer) {
      clearTimeout(this._planEmptyTimer);
      this._planEmptyTimer = null;
    }
    this.clearReserveShrinkTimers('plan');
    if (this._resourceTabTimer) {
      clearTimeout(this._resourceTabTimer);
      this._resourceTabTimer = null;
    }
    if (this._hospitalTabTimer) {
      clearTimeout(this._hospitalTabTimer);
      this._hospitalTabTimer = null;
    }
    if (this._resourceMotionTimer) {
      clearTimeout(this._resourceMotionTimer);
      this._resourceMotionTimer = null;
    }
    if (this._resourceEmptyTimer) {
      clearTimeout(this._resourceEmptyTimer);
      this._resourceEmptyTimer = null;
    }
    this.clearReserveShrinkTimers('resource');
    if (this._hospitalModeTimer) {
      clearTimeout(this._hospitalModeTimer);
      this._hospitalModeTimer = null;
    }
    if (this._hospitalModeEnterTimer) {
      clearTimeout(this._hospitalModeEnterTimer);
      this._hospitalModeEnterTimer = null;
    }
    if (this._hospitalHeightReleaseTimer) {
      clearTimeout(this._hospitalHeightReleaseTimer);
      this._hospitalHeightReleaseTimer = null;
    }
    if (this._hospitalControlTimer) {
      clearTimeout(this._hospitalControlTimer);
      this._hospitalControlTimer = null;
    }
    this.clearHospitalStageSyncTimers();
    ['_targetPopupEnterTimer', '_targetPopupCloseTimer', '_targetPopupContentTimer'].forEach((key) => {
      if (this[key]) {
        clearTimeout(this[key]);
        this[key] = null;
      }
    });
    this.clearResourcePopupTimers();
    this.clearHospitalPopupTimers();
    this.clearRecordPopupTimers();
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

  clearReserveShrinkTimers(type) {
    if ((!type || type === 'plan') && this._planReserveTimer) {
      clearTimeout(this._planReserveTimer);
      this._planReserveTimer = null;
    }
    if ((!type || type === 'resource') && this._resourceReserveTimer) {
      clearTimeout(this._resourceReserveTimer);
      this._resourceReserveTimer = null;
    }
  },

  prepareReserveShrink(selector, styleKey, done) {
    if (!selector || !styleKey) {
      if (done) done();
      return;
    }
    const reservePx = rpxToPx(EMPTY_RESERVE_HEIGHT_RPX);
    const query = this.createSelectorQuery();
    query.select(selector).boundingClientRect();
    query.exec((res) => {
      const rect = res && res[0];
      const startHeight = Math.max(Number(rect && rect.height) || 0, reservePx);
      const startData = {};
      startData[styleKey] = buildListReserveStyle(startHeight, false);
      this.setData(startData, () => {
        if (done) done();
      });
    });
  },

  startReserveShrink(styleKey, timerKey) {
    if (!styleKey || !timerKey) {
      return;
    }
    if (this[timerKey]) {
      clearTimeout(this[timerKey]);
    }
    this[timerKey] = setTimeout(() => {
      this[timerKey] = null;
      const shrinkData = {};
      shrinkData[styleKey] = buildListReserveStyle(rpxToPx(EMPTY_RESERVE_HEIGHT_RPX), true);
      this.setData(shrinkData);
    }, EMPTY_RESERVE_FRAME_DELAY_MS);
  },

  handleRequestFailure(result, fallbackMessage) {
    if (auth.isAuthFailure(result)) {
      auth.handleUnauthorized({ message: result.msg || '登录状态已失效，请重新登录', context: result.context, isCurrent: () => !this._disposed });
      return true;
    }
    wx.showToast({ title: (result && result.msg) || fallbackMessage, icon: 'none' });
    return true;
  },

  async confirmSave(savingField, ready) {
    if (!ready || this._disposed || this.data[savingField] || this._confirmingSave) return false;
    this._confirmingSave = true;
    const session = auth.captureSessionContext();
    try {
      const confirmed = await new Promise((resolve) => wx.showModal({
        title: '确认', content: '确认保存吗？', confirmText: '保存', cancelText: '取消',
        success: (res) => resolve(!!res.confirm), fail: () => resolve(false)
      }));
      return confirmed && !this._disposed && auth.isCurrentSession(session);
    } finally {
      this._confirmingSave = false;
    }
  },

  async showSaveResult(result, fallback) {
    // 目标可能只保存总目标、拒绝授权修改，完整展示结果，不能统一提示全部成功。
    await new Promise((resolve) => wx.showModal({
      title: result.resultType === 'partial_success' ? '部分内容未保存' : '保存结果',
      content: result.msg || fallback, showCancel: false, complete: resolve
    }));
  },

  async loadPageData(options = {}) {
    if (!this._sApparatusId) {
      this.setData({ hasLoaded: true, detail: null, isLoading: false });
      wx.showToast({ title: TEXTS.noDeviceId, icon: 'none' });
      wx.stopPullDownRefresh();
      return;
    }
    const activeId = normalizeString(options.sApparatusId) || this._activePlanSApparatusId || this._sApparatusId;
    const requestSeq = (this._pageRequestSeq || 0) + 1;
    this._pageRequestSeq = requestSeq;
    this._planDeviceRequestSeq = (this._planDeviceRequestSeq || 0) + 1;
    this.setData({ isLoading: true });
    try {
      const result = await requestQuickApplyApi(DETAIL_ENDPOINT, { sApparatusId: activeId });
      if (this._disposed || requestSeq !== this._pageRequestSeq) return;
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.loadFailed);
        this.setData({ hasLoaded: true, detail: null });
        return;
      }

      this._hospitalOriginalInfo = (result.data || {}).hospitalInfo || {};
      const pageState = buildPageState(result.data || {}, this.data.planFilters);
      this._activePlanSApparatusId = activeId;
      this._pendingPlanSApparatusId = '';
      this.setData(Object.assign({}, pageState, { hasLoaded: true }));
      this.triggerEnter();
    } catch (error) {
      if (this._disposed || requestSeq !== this._pageRequestSeq || (error && error.discarded)) return;
      wx.showToast({ title: (error && error.message) || TEXTS.loadFailed, icon: 'none' });
      this.setData({ hasLoaded: true, detail: null });
    } finally {
      if (!this._disposed && requestSeq === this._pageRequestSeq) {
        this.setData({ isLoading: false });
        wx.stopPullDownRefresh();
      }
    }
  },

  async switchPlanDevice(sApparatusId) {
    const nextSApparatusId = normalizeString(sApparatusId);
    if (!nextSApparatusId
      || nextSApparatusId === this._pendingPlanSApparatusId) {
      return;
    }
    if (nextSApparatusId === this._activePlanSApparatusId) {
      // 切B尚未完成又点回A时，取消B的迟到响应。
      this._planDeviceRequestSeq = (this._planDeviceRequestSeq || 0) + 1;
      this._pendingPlanSApparatusId = '';
      return;
    }

    const requestSeq = (this._planDeviceRequestSeq || 0) + 1;
    this._planDeviceRequestSeq = requestSeq;
    this._pendingPlanSApparatusId = nextSApparatusId;

    try {
      const result = await requestQuickApplyApi(DETAIL_ENDPOINT, { sApparatusId: nextSApparatusId });
      if (this._disposed || requestSeq !== this._planDeviceRequestSeq) {
        return;
      }
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.loadFailed);
        return;
      }

      const planState = buildPlanOnlyState(result.data || {}, this.data.planFilters, this.data);
      this._activePlanSApparatusId = nextSApparatusId;
      this.setData(planState);
    } catch (error) {
      if (requestSeq === this._planDeviceRequestSeq) {
        wx.showToast({ title: (error && error.message) || TEXTS.loadFailed, icon: 'none' });
      }
    } finally {
      if (this._pendingPlanSApparatusId === nextSApparatusId) {
        this._pendingPlanSApparatusId = '';
      }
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

  switchHospitalTab(key) {
    const normalizedKey = normalizeString(key);
    const tabs = this.data.hospitalTabs || [];
    const index = tabs.findIndex((item) => item.key === normalizedKey);
    if (index < 0 || normalizedKey === this.data.activeHospitalTab) {
      return;
    }

    if (this._hospitalTabTimer) {
      clearTimeout(this._hospitalTabTimer);
      this._hospitalTabTimer = null;
    }

    this.setData({ hospitalTabContentVisible: false, activeHospitalTabIndex: index });
    this._hospitalTabTimer = setTimeout(() => {
      this._hospitalTabTimer = null;
      this.setData({ activeHospitalTab: normalizedKey, hospitalTabContentVisible: true });
    }, TAB_TRANSITION_MS);
  },

  onHospitalTabTap(e) {
    this.switchHospitalTab(normalizeString(e.currentTarget.dataset.key));
  },

  switchResourceTab(key) {
    const normalizedKey = normalizeString(key);
    const tabs = this.data.resourceTabs || [];
    const index = tabs.findIndex((item) => item.key === normalizedKey);
    if (index < 0 || normalizedKey === this.data.activeResourceTab) {
      return;
    }

    if (this._resourceTabTimer) {
      clearTimeout(this._resourceTabTimer);
      this._resourceTabTimer = null;
    }

    const nextRows = normalizedKey === RESOURCE_TAB_DEVICE
      ? buildResourceMotionRows(RESOURCE_TAB_DEVICE, this.data.deviceRows)
      : buildResourceMotionRows(RESOURCE_TAB_PERSON, this.data.personRows);
    const currentRows = this.data.visibleResourceRows || [];
    const isNextEmpty = nextRows.length === 0;
    const isCurrentEmpty = currentRows.length === 0;
    const isEmptyToRows = isCurrentEmpty && !isNextEmpty;
    const shouldEnterFromTop = !isCurrentEmpty && !isNextEmpty
      && nextRows.length > currentRows.length
      && (currentRows[0] && currentRows[0].sourceType) !== normalizedKey;

    if (this._resourceEmptyTimer) {
      clearTimeout(this._resourceEmptyTimer);
      this._resourceEmptyTimer = null;
    }
    this.clearReserveShrinkTimers('resource');

    const runResourceMotion = () => {
      if (shouldEnterFromTop) {
        this.setData({ visibleResourceRows: buildEnteringMotionItems(nextRows) });
        if (this._resourceMotionTimer) {
          clearTimeout(this._resourceMotionTimer);
        }
        this._resourceMotionTimer = setTimeout(() => {
          this._resourceMotionTimer = null;
          if (this.data.activeResourceTab === normalizedKey) {
            this.setData({ visibleResourceRows: buildVisibleMotionItems(nextRows) });
          }
        }, HISTORY_FILTER_ANIMATION_MS);
        return;
      }

      runListMotionUpdate(this, {
        nextItems: nextRows,
        visibleKey: 'visibleResourceRows',
        timerKey: '_resourceMotionTimer'
      });
    };

    this.setData({
      activeResourceTabIndex: index,
      activeResourceTab: normalizedKey,
      resourceTabContentVisible: true,
      resourceEmptyMode: isNextEmpty && isCurrentEmpty ? 'visible' : (isEmptyToRows ? 'fading' : 'hidden'),
      resourceEmptyText: isNextEmpty && isCurrentEmpty ? getResourceEmptyText(normalizedKey) : (isEmptyToRows ? this.data.resourceEmptyText : ''),
      resourceReserveMode: isNextEmpty && !isCurrentEmpty ? 'empty' : '',
      resourceReserveStyle: isNextEmpty && !isCurrentEmpty ? this.data.resourceReserveStyle : ''
    }, () => {
      if (isNextEmpty && isCurrentEmpty) {
        runResourceMotion();
        return;
      }

      if (isNextEmpty) {
        this.prepareReserveShrink('.crm-resource-motion-list', 'resourceReserveStyle', () => {
          runResourceMotion();
          this.startReserveShrink('resourceReserveStyle', '_resourceReserveTimer');
          this._resourceEmptyTimer = setTimeout(() => {
            this._resourceEmptyTimer = null;
            if (this.data.activeResourceTab === normalizedKey) {
              this.setData({
                resourceReserveMode: '',
                resourceReserveStyle: '',
                resourceEmptyMode: 'placeholder'
              }, () => {
                this._resourceEmptyTimer = setTimeout(() => {
                  this._resourceEmptyTimer = null;
                  if (this.data.activeResourceTab === normalizedKey) {
                    this.setData({
                      resourceEmptyMode: 'visible',
                      resourceEmptyText: getResourceEmptyText(normalizedKey)
                    });
                  }
                }, EMPTY_STATE_COLLAPSE_MS);
              });
            }
          }, EMPTY_RESERVE_ANIMATION_MS + EMPTY_RESERVE_FRAME_DELAY_MS);
        });
        return;
      }

      if (isEmptyToRows) {
        this._resourceEmptyTimer = setTimeout(() => {
          this._resourceEmptyTimer = null;
          if (this.data.activeResourceTab === normalizedKey) {
            this.setData({
              resourceReserveMode: 'handoff',
              resourceReserveStyle: '',
              resourceEmptyMode: 'hidden',
              resourceEmptyText: ''
            }, () => {
              runResourceMotion();
              this._resourceEmptyTimer = setTimeout(() => {
                this._resourceEmptyTimer = null;
                if (this.data.activeResourceTab === normalizedKey) {
                  this.setData({ resourceReserveMode: '' });
                }
              }, HISTORY_FILTER_ANIMATION_MS);
            });
          }
        }, EMPTY_TEXT_FADE_MS);
        return;
      }

      runResourceMotion();
    });
  },

  onResourceTabTap(e) {
    this.switchResourceTab(normalizeString(e.currentTarget.dataset.key));
  },

  togglePlanFilter(e) {
    const key = normalizeString(e.currentTarget.dataset.key);
    const planFilters = (this.data.planFilters || []).map((item) => item.key === key
      ? Object.assign({}, item, { checked: !item.checked })
      : item);
    const nextItems = filterVisitPlans(this.data.visitPlanRows, planFilters);
    const isNextEmpty = nextItems.length === 0;
    const isCurrentEmpty = (this.data.filteredVisitPlans || []).length === 0;
    const isEmptyToRows = isCurrentEmpty && !isNextEmpty;

    if (this._planEmptyTimer) {
      clearTimeout(this._planEmptyTimer);
      this._planEmptyTimer = null;
    }
    this.clearReserveShrinkTimers('plan');

    const runPlanMotion = () => {
      runListMotionUpdate(this, {
        nextItems,
        visibleKey: 'filteredVisitPlans',
        timerKey: '_planFilterTimer'
      });
    };

    this.setData({
      planFilters,
      visiblePlanCount: nextItems.length,
      planEmptyMode: isNextEmpty && isCurrentEmpty ? 'visible' : (isEmptyToRows ? 'fading' : 'hidden'),
      planEmptyText: isNextEmpty && isCurrentEmpty ? TEXTS.emptyVisitPlan : (isEmptyToRows ? this.data.planEmptyText : ''),
      planReserveMode: isNextEmpty && !isCurrentEmpty ? 'empty' : '',
      planReserveStyle: isNextEmpty && !isCurrentEmpty ? this.data.planReserveStyle : ''
    }, () => {
      if (isNextEmpty && isCurrentEmpty) {
        runPlanMotion();
        return;
      }

      if (isNextEmpty) {
        this.prepareReserveShrink('.crm-plan-motion-list', 'planReserveStyle', () => {
          runPlanMotion();
          this.startReserveShrink('planReserveStyle', '_planReserveTimer');
          this._planEmptyTimer = setTimeout(() => {
            this._planEmptyTimer = null;
            this.setData({
              planReserveMode: '',
              planReserveStyle: '',
              planEmptyMode: 'placeholder'
            }, () => {
              this._planEmptyTimer = setTimeout(() => {
                this._planEmptyTimer = null;
                this.setData({
                  planEmptyMode: 'visible',
                  planEmptyText: TEXTS.emptyVisitPlan
                });
              }, EMPTY_STATE_COLLAPSE_MS);
            });
          }, EMPTY_RESERVE_ANIMATION_MS + EMPTY_RESERVE_FRAME_DELAY_MS);
        });
        return;
      }

      if (isEmptyToRows) {
        this._planEmptyTimer = setTimeout(() => {
          this._planEmptyTimer = null;
          this.setData({
            planReserveMode: 'handoff',
            planReserveStyle: '',
            planEmptyMode: 'hidden',
            planEmptyText: ''
          }, () => {
            runPlanMotion();
            this._planEmptyTimer = setTimeout(() => {
              this._planEmptyTimer = null;
              this.setData({ planReserveMode: '' });
            }, HISTORY_FILTER_ANIMATION_MS);
          });
        }, EMPTY_TEXT_FADE_MS);
        return;
      }

      runPlanMotion();
    });
  },

  openVisitPlan(e) {
    const refNo = normalizeString(e.currentTarget.dataset.refno);
    const visitPlanId = normalizeString(e.currentTarget.dataset.id);
    // RefNo可能只是“电话记录/碰单”类别；旧页以唯一ID进入详情。
    if (visitPlanId) {
      this._refreshAfterReturn = true;
      wx.navigateTo({ url: `${VISIT_PLAN_DETAIL_PAGE}?source=crm&visitPlanId=${encodeURIComponent(visitPlanId)}` });
      return;
    }
    if (refNo && refNo !== '电话记录' && refNo !== '碰单') {
      this._refreshAfterReturn = true;
      wx.navigateTo({ url: `${VISIT_PLAN_DETAIL_PAGE}?source=crm&refNo=${encodeURIComponent(refNo)}` });
      return;
    }
    wx.showToast({ title: TEXTS.openVisitPlanFailed, icon: 'none' });
  },

  goVisitPlanApply() {
    this._refreshAfterReturn = true;
    wx.navigateTo({ url: VISIT_PLAN_APPLY_PAGE });
  },

  clearResourcePopupTimers() {
    ['_resourcePopupEnterTimer', '_resourcePopupCloseTimer', '_resourcePopupContentTimer', '_previewFadeTimer'].forEach((key) => {
      if (this[key]) {
        clearTimeout(this[key]);
        this[key] = null;
      }
    });
  },

  resetResourcePopupDragState() {
    this._resourcePopupTouchStartX = 0;
    this._resourcePopupTouchStartY = 0;
    this._resourcePopupDragOffset = 0;
    this._resourcePopupDragging = false;
  },

  getCurrentPageScrollTop(callback) {
    const fallbackTop = Math.max(0, Number(this._pageScrollTop) || 0);
    if (typeof wx === 'undefined' || !wx.createSelectorQuery) {
      callback(fallbackTop);
      return;
    }
    const query = wx.createSelectorQuery();
    query.selectViewport().scrollOffset();
    query.exec((result) => {
      const viewport = result && result[0];
      const scrollTop = viewport && typeof viewport.scrollTop === 'number'
        ? viewport.scrollTop
        : fallbackTop;
      this._pageScrollTop = Math.max(0, Number(scrollTop) || 0);
      callback(this._pageScrollTop);
    });
  },

  lockPageScroll(scrollTop) {
    const lockTop = Math.max(0, Number(typeof scrollTop === 'number' ? scrollTop : this._pageScrollTop) || 0);
    const lockStyle = buildFixedPageLockStyle(lockTop);
    if (this.data.pageLockStyle === lockStyle) {
      return;
    }
    this._pageScrollTop = lockTop;
    this._pageLockScrollTop = lockTop;
    this.setData({
      pageLockStyle: lockStyle,
      pageContentLockStyle: buildFixedPageContentLockStyle(lockTop)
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
    this._pageScrollTop = restoreTop;
    this.setData({
      pageLockStyle: '',
      pageContentLockStyle: ''
    }, () => {
      this.restorePageScroll(restoreTop);
    });
  },

  clearTargetPopupTimers() {
    ['_targetPopupEnterTimer', '_targetPopupCloseTimer', '_targetPopupContentTimer'].forEach((key) => {
      if (this[key]) {
        clearTimeout(this[key]);
        this[key] = null;
      }
    });
  },

  resetTargetPopupDragState() {
    this._targetPopupTouchStartX = 0;
    this._targetPopupTouchStartY = 0;
    this._targetPopupDragOffset = 0;
    this._targetPopupDragging = false;
  },

  setTargetPopupVisualState(translateY, panelTransition, backdropProgress, backdropTransition) {
    this.setData({
      targetPopupPanelStyle: buildDrawerPanelStyle(translateY, panelTransition),
      targetPopupBackdropStyle: buildDrawerBackdropStyle(backdropProgress, backdropTransition)
    });
  },

  triggerTargetPopupContentEnter(delay) {
    if (this._targetPopupContentTimer) {
      clearTimeout(this._targetPopupContentTimer);
      this._targetPopupContentTimer = null;
    }
    this.setData({ isTargetPopupContentEntered: false });
    this._targetPopupContentTimer = setTimeout(() => {
      this._targetPopupContentTimer = null;
      if (this.data.isTargetPopupVisible) {
        this.setData({ isTargetPopupContentEntered: true });
      }
    }, typeof delay === 'number' ? delay : POPUP_CONTENT_ENTER_DELAY_MS);
  },

  resetTargetPopupState() {
    const emptyForm = createEmptyTargetForm();
    this.setData({
      isTargetPopupVisible: false,
      isTargetPopupEntered: false,
      isTargetPopupContentEntered: false,
      targetPopupPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
      targetPopupBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
      targetPopupTitle: '',
      targetPopupSubtitle: '',
      targetForm: emptyForm,
      targetEditRows: buildTargetEditRows(emptyForm),
      targetPopupSaving: false
    });
  },

  openTargetPopup(e) {
    const itemId = normalizeString(e.currentTarget.dataset.itemId);
    const index = Number(e.currentTarget.dataset.index);
    const row = (this.data.targetRows || []).find((item) => item.id === itemId) || (this.data.targetRows || [])[index];
    if (!row) {
      return;
    }
    const targetForm = normalizeTargetDetail(row.source || row, row.id);
    if (!targetForm.sApparatusId) {
      targetForm.sApparatusId = this._sApparatusId || '';
    }
    this.switchPlanDevice(targetForm.sApparatusId);
    this.clearTargetPopupTimers();
    this.resetTargetPopupDragState();
    this.getCurrentPageScrollTop((scrollTop) => {
      this.lockPageScroll(scrollTop);
      this.setData({
        isTargetPopupVisible: true,
        isTargetPopupEntered: false,
        isTargetPopupContentEntered: false,
        targetPopupPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
        targetPopupBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
        targetPopupTitle: row.title || TEXTS.emptyValue,
        targetPopupSubtitle: joinOptionalValues([
          targetForm.authorization,
          targetForm.attention ? `关注度 ${targetForm.attention}` : '',
          targetForm.completeStatus
        ], ' / '),
        targetForm,
        targetEditRows: buildTargetEditRows(targetForm),
        targetPopupSaving: false
      });
      this._targetPopupEnterTimer = setTimeout(() => {
        this._targetPopupEnterTimer = null;
        if (!this.data.isTargetPopupVisible) {
          return;
        }
        this.setData({ isTargetPopupEntered: true });
        this.setTargetPopupVisualState(DRAWER_OPEN_TRANSLATE, DRAWER_PANEL_TRANSITION, 1, DRAWER_BACKDROP_TRANSITION);
        this.triggerTargetPopupContentEnter();
      }, POPUP_ENTER_DELAY_MS);
    });
  },

  openTargetEdit(e) {
    this.openTargetPopup(e);
  },

  handleTargetPopupTouchStart(e) {
    const touch = e && e.touches && e.touches[0];
    if (!touch) {
      return;
    }
    this._targetPopupTouchStartX = Number(touch.clientX) || 0;
    this._targetPopupTouchStartY = Number(touch.clientY) || 0;
    this._targetPopupDragOffset = 0;
    this._targetPopupDragging = true;
    this.setTargetPopupVisualState(0, 'none', 1, 'none');
  },

  handleTargetPopupTouchMove(e) {
    if (!this._targetPopupDragging) {
      return;
    }
    const touch = e && e.touches && e.touches[0];
    if (!touch) {
      return;
    }
    const deltaX = (Number(touch.clientX) || 0) - this._targetPopupTouchStartX;
    const deltaY = (Number(touch.clientY) || 0) - this._targetPopupTouchStartY;
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 12) {
      return;
    }
    const offset = Math.max(0, deltaY);
    this._targetPopupDragOffset = offset;
    this.setTargetPopupVisualState(offset, 'none', getDrawerBackdropProgress(offset), 'none');
  },

  finishTargetPopupTouch(e) {
    const touch = e && e.changedTouches && e.changedTouches[0];
    const startX = this._targetPopupTouchStartX;
    const startY = this._targetPopupTouchStartY;
    const offset = this._targetPopupDragOffset || 0;
    this.resetTargetPopupDragState();
    if (!touch || (!startX && !startY)) {
      this.setTargetPopupVisualState(0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      return;
    }
    const deltaX = (Number(touch.clientX) || 0) - startX;
    const deltaY = (Number(touch.clientY) || 0) - startY;
    if (shouldCloseDrawer(deltaX, deltaY)) {
      this.closeTargetPopup();
      return;
    }
    if (offset > 0) {
      this.setTargetPopupVisualState(0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      return;
    }
    this.setTargetPopupVisualState(0, DRAWER_PANEL_TRANSITION, 1, DRAWER_BACKDROP_TRANSITION);
  },

  handleTargetPopupTouchEnd(e) {
    this.finishTargetPopupTouch(e);
  },

  handleTargetPopupTouchCancel(e) {
    this.finishTargetPopupTouch(e);
  },

  closeTargetPopup(options) {
    if (options && options.currentTarget) {
      options = null;
    }
    if (!this.data.isTargetPopupVisible || this.data.targetPopupSaving) {
      return false;
    }
    this.clearTargetPopupTimers();
    this.resetTargetPopupDragState();
    this.setData({
      isTargetPopupEntered: false,
      isTargetPopupContentEntered: false
    });
    this.setTargetPopupVisualState(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION, 0, DRAWER_BACKDROP_TRANSITION);
    this._targetPopupCloseTimer = setTimeout(() => {
      this._targetPopupCloseTimer = null;
      this.resetTargetPopupState();
      this.releasePageScrollLock();
    }, DRAWER_ANIMATION_MS);
    return true;
  },

  updateTargetPopupField(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field || !this.data.isTargetPopupVisible) {
      return;
    }
    const form = Object.assign(createEmptyTargetForm(), this.data.targetForm || {});
    form[field] = e.detail && e.detail.value;
    this.setData({
      targetForm: form,
      targetEditRows: buildTargetEditRows(form)
    });
  },

  updateTargetPopupPicker(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field || !this.data.isTargetPopupVisible) {
      return;
    }
    const fieldConfig = TARGET_EDIT_FIELDS.find((item) => item.key === field);
    const options = fieldConfig && Array.isArray(fieldConfig.options) ? fieldConfig.options : [];
    const index = Number(e.detail && e.detail.value);
    const form = Object.assign(createEmptyTargetForm(), this.data.targetForm || {});
    form[field] = normalizeString(options[index]);
    if (form[field] === TEXTS.pickerPlaceholder || form[field] === '请选择') {
      form[field] = '';
    }
    this.setData({
      targetForm: form,
      targetEditRows: buildTargetEditRows(form)
    });
  },

  updateTargetPopupDate(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field || !this.data.isTargetPopupVisible) {
      return;
    }
    const form = Object.assign(createEmptyTargetForm(), this.data.targetForm || {});
    form[field] = normalizeDateInput(e.detail && e.detail.value);
    this.setData({
      targetForm: form,
      targetEditRows: buildTargetEditRows(form)
    });
  },

  async saveTargetPopup() {
    if (!this._sApparatusId || this.data.targetPopupSaving) {
      return;
    }
    const form = Object.assign(createEmptyTargetForm(), this.data.targetForm || {});
    if (!normalizeString(form.authorization) || !normalizeString(form.attention) || !normalizeString(form.generalTarget)) {
      wx.showToast({ title: TEXTS.targetRequired, icon: 'none' });
      return;
    }

    if (!(await this.confirmSave('targetPopupSaving', this.data.isTargetPopupVisible))) return;
    this.setData({ targetPopupSaving: true });
    try {
      const result = await requestQuickApplyApi(SAVE_TARGET_ENDPOINT, {
        sApparatusId: normalizeString(form.sApparatusId || this._sApparatusId),
        targetId: normalizeString(form.targetId),
        apparatusModel: normalizeString(form.apparatusModel),
        personInChargeSales: normalizeString(form.personInChargeSales),
        formulateDate: normalizeDateInput(form.formulateDate),
        generalTarget: normalizeString(form.generalTarget),
        completeStatus: normalizeString(form.completeStatus),
        authorization: normalizeString(form.authorization),
        attention: normalizeString(form.attention),
        originalFormulateDate: normalizeDateInput(form.originalFormulateDate),
        originalGeneralTarget: normalizeString(form.originalGeneralTarget),
        originalCompleteStatus: normalizeString(form.originalCompleteStatus),
        originalAuthorization: normalizeString(form.originalAuthorization),
        originalAttention: normalizeString(form.originalAttention)
      });
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.targetSaveFailed);
        return;
      }
      await this.showSaveResult(result, TEXTS.targetSaveSuccess);
      this.setData({ targetPopupSaving: false });
      this.closeTargetPopup();
      await this.loadPageData({ sApparatusId: form.sApparatusId });
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.targetSaveFailed, icon: 'none' });
    } finally {
      if (this.data.targetPopupSaving) {
        this.setData({ targetPopupSaving: false });
      }
    }
  },

  setResourcePopupVisualState(translateY, panelTransition, backdropProgress, backdropTransition) {
    this.setData({
      resourcePopupPanelStyle: buildDrawerPanelStyle(translateY, panelTransition),
      resourcePopupBackdropStyle: buildDrawerBackdropStyle(backdropProgress, backdropTransition)
    });
  },

  triggerResourcePopupContentEnter(delay) {
    if (this._resourcePopupContentTimer) {
      clearTimeout(this._resourcePopupContentTimer);
      this._resourcePopupContentTimer = null;
    }
    this.setData({ isResourcePopupContentEntered: false });
    this._resourcePopupContentTimer = setTimeout(() => {
      this._resourcePopupContentTimer = null;
      if (this.data.isResourcePopupVisible) {
        this.setData({ isResourcePopupContentEntered: true });
      }
    }, typeof delay === 'number' ? delay : POPUP_CONTENT_ENTER_DELAY_MS);
  },

  resetResourcePopupState() {
    this._previewTitleShown = '';
    this._previewSubtitleShown = '';
    this._previewPendingForm = null;
    this.setData(Object.assign({
      isResourcePopupVisible: false,
      isResourcePopupEntered: false,
      isResourcePopupContentEntered: false,
      resourcePopupPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
      resourcePopupBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
      resourcePopupType: RESOURCE_TAB_PERSON,
      resourcePopupTitle: TEXTS.personPopupTitle,
      resourcePopupMetaText: '',
      resourcePopupRows: [],
      resourcePersonForm: createEmptyPersonForm(),
      resourcePersonRows: buildPersonEditRows(createEmptyPersonForm()),
      resourceDeviceForm: createEmptyDeviceForm(),
      resourceDeviceOriginalForm: createEmptyDeviceForm(),
      resourceDeviceRows: buildDeviceEditRows(createEmptyDeviceForm()),
      resourcePopupSourceId: '',
      resourcePopupSaving: false
    }, createPersonCrossfadeState(createEmptyPersonForm())));
  },

  // 初始化双层预览（打开时不切换 active，避免二次闪）
  initPersonPreviewCrossfade(form) {
    const state = createPersonCrossfadeState(form);
    this._previewTitleShown = state.previewTitle0;
    this._previewSubtitleShown = state.previewSubtitle0;
    this._previewPendingForm = form;
    return state;
  },

  // 整行交叉淡入：文本字段防抖，picker/日期可 immediate
  applyPersonPreviewCrossfade(form, options) {
    const immediate = !!(options && options.immediate);
    this._previewPendingForm = form || this.data.resourcePersonForm;
    const run = () => {
      this._previewFadeTimer = null;
      if (!this.data.isResourcePopupVisible || this.data.resourcePopupType !== RESOURCE_TAB_PERSON) {
        return;
      }
      const latest = this._previewPendingForm || this.data.resourcePersonForm || {};
      const next = computePersonPreviewText(latest);
      const patch = {
        resourcePopupSubtitle: next.title,
        resourcePopupSummary: next.subtitle
      };
      let changed = false;
      if (next.title !== this._previewTitleShown) {
        const tNext = this.data.previewTitleActive === 0 ? 1 : 0;
        patch[`previewTitle${tNext}`] = next.title;
        patch[`previewTitlePh${tNext}`] = next.titleIsPlaceholder;
        patch.previewTitleActive = tNext;
        this._previewTitleShown = next.title;
        changed = true;
      }
      if (next.subtitle !== this._previewSubtitleShown) {
        const sNext = this.data.previewSubtitleActive === 0 ? 1 : 0;
        patch[`previewSubtitle${sNext}`] = next.subtitle;
        patch.previewSubtitleActive = sNext;
        this._previewSubtitleShown = next.subtitle;
        changed = true;
      }
      if (changed) {
        this.setData(patch);
      }
    };
    if (this._previewFadeTimer) {
      clearTimeout(this._previewFadeTimer);
      this._previewFadeTimer = null;
    }
    if (immediate) {
      run();
      return;
    }
    this._previewFadeTimer = setTimeout(run, PREVIEW_FADE_DEBOUNCE_MS);
  },

  openResourcePopup(row, type, options) {
    const opts = options || {};
    const isAdd = !!opts.isAdd;
    const isDevice = type === RESOURCE_TAB_DEVICE;
    if (!isAdd && !row) {
      return;
    }
    const personForm = isDevice
      ? createEmptyPersonForm()
      : (isAdd
        ? createEmptyPersonForm()
        : Object.assign(createEmptyPersonForm(), normalizePersonDetail(row.source || row, row.id)));
    const deviceForm = isDevice
      ? Object.assign(createEmptyDeviceForm(), normalizeDeviceDetail(row.source || row, row.id))
      : createEmptyDeviceForm();
    this._personOriginalForm = Object.assign({}, personForm);
    this._personOriginalSource = !isDevice && row ? row.source : null;
    this._deviceOriginalSource = isDevice && row ? (row.originalSource || row.source) : null;
    const personTitle = isAdd ? TEXTS.personPopupTitleAdd : TEXTS.personPopupTitleEdit;
    const personCrossfade = isDevice ? null : this.initPersonPreviewCrossfade(personForm);
    // 新增无录入信息；编辑态标题下显示「谁于何时提交」
    const resourcePopupMetaText = isAdd
      ? ''
      : (isDevice
        ? buildMetaText(deviceForm.recorder, deviceForm.recorderDate)
        : buildMetaText(personForm.recorder, personForm.recorderDate));
    this.clearResourcePopupTimers();
    this.resetResourcePopupDragState();
    this.getCurrentPageScrollTop((scrollTop) => {
      this.lockPageScroll(scrollTop);
      this.setData(Object.assign({
        isResourcePopupVisible: true,
        isResourcePopupEntered: false,
        isResourcePopupContentEntered: false,
        resourcePopupPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
        resourcePopupBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
        resourcePopupType: isDevice ? RESOURCE_TAB_DEVICE : RESOURCE_TAB_PERSON,
        resourcePopupTitle: isDevice ? TEXTS.devicePopupTitle : personTitle,
        resourcePopupMetaText,
        // 设备：列表行 title/subtitle；人员由 crossfade 状态覆盖
        resourcePopupSubtitle: isDevice
          ? ((row && row.title) || TEXTS.emptyValue)
          : personCrossfade.resourcePopupSubtitle,
        resourcePopupSummary: isDevice
          ? ((row && row.subtitle) || TEXTS.emptyValue)
          : personCrossfade.resourcePopupSummary,
        resourcePopupRows: (row && row.rows) || [],
        resourcePersonForm: personForm,
        resourcePersonRows: buildPersonEditRows(personForm),
        resourceDeviceForm: deviceForm,
        resourceDeviceOriginalForm: isDevice ? normalizeDeviceDetail(row.originalSource || row.source || row, row.id) : createEmptyDeviceForm(),
        resourceDeviceRows: buildDeviceEditRows(deviceForm),
        resourcePopupSourceId: isAdd ? '' : ((row && row.id) || ''),
        resourcePopupSaving: false
      }, isDevice ? {} : personCrossfade));
      this._resourcePopupEnterTimer = setTimeout(() => {
        this._resourcePopupEnterTimer = null;
        if (!this.data.isResourcePopupVisible) {
          return;
        }
        this.setData({ isResourcePopupEntered: true });
        this.setResourcePopupVisualState(DRAWER_OPEN_TRANSLATE, DRAWER_PANEL_TRANSITION, 1, DRAWER_BACKDROP_TRANSITION);
        this.triggerResourcePopupContentEnter();
      }, POPUP_ENTER_DELAY_MS);
    });
  },

  // 新增人员：空表单 + 空 personId，样式复用本页资源抽屉
  openPersonAddPopup() {
    if (!this._sApparatusId) {
      return;
    }
    this.openResourcePopup(null, RESOURCE_TAB_PERSON, { isAdd: true });
  },

  openPersonDetail(e) {
    const sourceId = normalizeString(e.currentTarget.dataset.sourceid);
    const rows = this.data.personRows || [];
    const index = Number(e.currentTarget.dataset.index);
    const row = rows.find((item) => item.id === sourceId) || rows[index];
    this.openResourcePopup(row, RESOURCE_TAB_PERSON);
  },

  async openDeviceDetail(e) {
    const sourceId = normalizeString(e.currentTarget.dataset.sourceid);
    const rows = this.data.deviceRows || [];
    const index = Number(e.currentTarget.dataset.index);
    const row = rows.find((item) => item.id === sourceId) || rows[index];
    if (!row || this._loadingDeviceInfo) return;
    this._loadingDeviceInfo = true;
    try {
      const result = await requestQuickApplyApi(DEVICE_INFO_ENDPOINT, { sApparatusId: row.id });
      if (this._disposed) return;
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.loadFailed);
        return;
      }
      this.openResourcePopup(Object.assign({}, row, { source: result.data, originalSource: row.source }), RESOURCE_TAB_DEVICE);
    } catch (error) {
      if (!this._disposed && !(error && error.discarded)) wx.showToast({ title: error.message || TEXTS.loadFailed, icon: 'none' });
    } finally {
      this._loadingDeviceInfo = false;
    }
  },

  openResourceDetail(e) {
    const type = normalizeString(e.currentTarget.dataset.type);
    if (type === RESOURCE_TAB_DEVICE) {
      this.openDeviceDetail(e);
      return;
    }
    this.openPersonDetail(e);
  },

  handleResourcePopupTouchStart(e) {
    const touch = e && e.touches && e.touches[0];
    if (!touch) {
      return;
    }
    this._resourcePopupTouchStartX = Number(touch.clientX) || 0;
    this._resourcePopupTouchStartY = Number(touch.clientY) || 0;
    this._resourcePopupDragOffset = 0;
    this._resourcePopupDragging = true;
    this.setResourcePopupVisualState(0, 'none', 1, 'none');
  },

  handleResourcePopupTouchMove(e) {
    if (!this._resourcePopupDragging) {
      return;
    }
    const touch = e && e.touches && e.touches[0];
    if (!touch) {
      return;
    }
    const deltaX = (Number(touch.clientX) || 0) - this._resourcePopupTouchStartX;
    const deltaY = (Number(touch.clientY) || 0) - this._resourcePopupTouchStartY;
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 12) {
      return;
    }
    const offset = Math.max(0, deltaY);
    this._resourcePopupDragOffset = offset;
    this.setResourcePopupVisualState(offset, 'none', getDrawerBackdropProgress(offset), 'none');
  },

  finishResourcePopupTouch(e) {
    const touch = e && e.changedTouches && e.changedTouches[0];
    const startX = this._resourcePopupTouchStartX;
    const startY = this._resourcePopupTouchStartY;
    const offset = this._resourcePopupDragOffset || 0;
    this.resetResourcePopupDragState();
    if (!touch || (!startX && !startY)) {
      this.setResourcePopupVisualState(0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      return;
    }
    const deltaX = (Number(touch.clientX) || 0) - startX;
    const deltaY = (Number(touch.clientY) || 0) - startY;
    if (shouldCloseDrawer(deltaX, deltaY)) {
      this.closeResourcePopup();
      return;
    }
    if (offset > 0) {
      this.setResourcePopupVisualState(0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      return;
    }
    this.setResourcePopupVisualState(0, DRAWER_PANEL_TRANSITION, 1, DRAWER_BACKDROP_TRANSITION);
  },

  handleResourcePopupTouchEnd(e) {
    this.finishResourcePopupTouch(e);
  },

  handleResourcePopupTouchCancel(e) {
    this.finishResourcePopupTouch(e);
  },

  closeResourcePopup(options) {
    if (options && options.currentTarget) {
      options = null;
    }
    if (!this.data.isResourcePopupVisible || this.data.resourcePopupSaving) {
      return false;
    }
    this.clearResourcePopupTimers();
    this.resetResourcePopupDragState();
    this.setData({
      isResourcePopupEntered: false,
      isResourcePopupContentEntered: false
    });
    this.setResourcePopupVisualState(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION, 0, DRAWER_BACKDROP_TRANSITION);
    this._resourcePopupCloseTimer = setTimeout(() => {
      this._resourcePopupCloseTimer = null;
      this.resetResourcePopupState();
      this.releasePageScrollLock();
    }, DRAWER_ANIMATION_MS);
    return true;
  },

  clearHospitalPopupTimers() {
    ['_hospitalPopupEnterTimer', '_hospitalPopupCloseTimer', '_hospitalPopupContentTimer'].forEach((key) => {
      if (this[key]) {
        clearTimeout(this[key]);
        this[key] = null;
      }
    });
  },

  resetHospitalPopupDragState() {
    this._hospitalPopupTouchStartX = 0;
    this._hospitalPopupTouchStartY = 0;
    this._hospitalPopupDragOffset = 0;
    this._hospitalPopupDragging = false;
  },

  setHospitalPopupVisualState(translateY, panelTransition, backdropProgress, backdropTransition) {
    this.setData({
      hospitalPopupPanelStyle: buildDrawerPanelStyle(translateY, panelTransition),
      hospitalPopupBackdropStyle: buildDrawerBackdropStyle(backdropProgress, backdropTransition)
    });
  },

  triggerHospitalPopupContentEnter(delay) {
    if (this._hospitalPopupContentTimer) {
      clearTimeout(this._hospitalPopupContentTimer);
      this._hospitalPopupContentTimer = null;
    }
    this.setData({ isHospitalPopupContentEntered: false });
    this._hospitalPopupContentTimer = setTimeout(() => {
      this._hospitalPopupContentTimer = null;
      if (this.data.isHospitalPopupVisible) {
        this.setData({ isHospitalPopupContentEntered: true });
      }
    }, typeof delay === 'number' ? delay : POPUP_CONTENT_ENTER_DELAY_MS);
  },

  resetHospitalPopupState() {
    this.setData({
      isHospitalPopupVisible: false,
      isHospitalPopupEntered: false,
      isHospitalPopupContentEntered: false,
      hospitalPopupPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
      hospitalPopupBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
      hospitalPopupType: '',
      hospitalPopupTitle: '',
      hospitalPopupMetaText: '',
      hospitalPopupForm: createEmptyHospitalPopupForm(),
      activeHospitalItemId: '',
      isSavingHospitalPopup: false
    });
  },

  openThirdPopupForCreate() {
    this.openHospitalPopupForCreate(HOSPITAL_POPUP_THIRD);
  },

  openPurchasePopupForCreate() {
    this.openHospitalPopupForCreate(HOSPITAL_POPUP_PURCHASE);
  },

  openDepartmentPopupForCreate() {
    this.openHospitalPopupForCreate(HOSPITAL_POPUP_DEPARTMENT);
  },

  openHospitalPopupForCreate(type) {
    this.openHospitalPopup(type, null, true);
  },

  openThirdPopup(e) {
    const itemId = normalizeString(e.currentTarget.dataset.itemId);
    const index = Number(e.currentTarget.dataset.index);
    const item = (this.data.thirdCompanies || []).find((row) => row.id === itemId) || (this.data.thirdCompanies || [])[index];
    this.openHospitalPopup(HOSPITAL_POPUP_THIRD, item, false);
  },

  openPurchasePopup(e) {
    const itemId = normalizeString(e.currentTarget.dataset.itemId);
    const index = Number(e.currentTarget.dataset.index);
    const item = (this.data.purchasePlans || []).find((row) => row.id === itemId) || (this.data.purchasePlans || [])[index];
    this.openHospitalPopup(HOSPITAL_POPUP_PURCHASE, item, false);
  },

  openDepartmentPopup(e) {
    const itemId = normalizeString(e.currentTarget.dataset.itemId);
    const index = Number(e.currentTarget.dataset.index);
    const item = (this.data.otherDepartments || []).find((row) => row.id === itemId) || (this.data.otherDepartments || [])[index];
    this.openHospitalPopup(HOSPITAL_POPUP_DEPARTMENT, item, false);
  },

  openHospitalPopup(type, item, isCreate) {
    const normalizedType = type === HOSPITAL_POPUP_PURCHASE
      ? HOSPITAL_POPUP_PURCHASE
      : (type === HOSPITAL_POPUP_DEPARTMENT ? HOSPITAL_POPUP_DEPARTMENT : HOSPITAL_POPUP_THIRD);
    const mode = isCreate ? 'create' : 'edit';
    this._hospitalPopupOriginalSource = item ? item.source : null;
    let form = createEmptyHospitalPopupForm(normalizedType);
    if (!isCreate && item) {
      if (normalizedType === HOSPITAL_POPUP_THIRD) {
        form = Object.assign(form, normalizeThirdCompanyDetail(item.source || item));
      } else if (normalizedType === HOSPITAL_POPUP_PURCHASE) {
        form = Object.assign(form, normalizePurchaseDetail(item.source || item));
      } else {
        form = Object.assign(form, normalizeOtherDepartmentDetail(item.source || item));
      }
    }

    this.clearHospitalPopupTimers();
    this.resetHospitalPopupDragState();
    this.getCurrentPageScrollTop((scrollTop) => {
      this.lockPageScroll(scrollTop);
      this.setData({
        isHospitalPopupVisible: true,
        isHospitalPopupEntered: false,
        isHospitalPopupContentEntered: false,
        hospitalPopupPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
        hospitalPopupBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
        hospitalPopupType: normalizedType,
        hospitalPopupTitle: buildHospitalPopupTitle(normalizedType, mode),
        hospitalPopupMetaText: buildMetaText(form.recorder, form.recorderDate),
        hospitalPopupForm: form,
        hospitalPopupOriginalForm: Object.assign({}, form),
        activeHospitalItemId: normalizeString((item && item.id) || ''),
        isSavingHospitalPopup: false
      });
      this._hospitalPopupEnterTimer = setTimeout(() => {
        this._hospitalPopupEnterTimer = null;
        if (!this.data.isHospitalPopupVisible) {
          return;
        }
        this.setData({ isHospitalPopupEntered: true });
        this.setHospitalPopupVisualState(DRAWER_OPEN_TRANSLATE, DRAWER_PANEL_TRANSITION, 1, DRAWER_BACKDROP_TRANSITION);
        this.triggerHospitalPopupContentEnter();
      }, POPUP_ENTER_DELAY_MS);
    });
  },

  handleHospitalPopupTouchStart(e) {
    const touch = e && e.touches && e.touches[0];
    if (!touch) {
      return;
    }
    this._hospitalPopupTouchStartX = Number(touch.clientX) || 0;
    this._hospitalPopupTouchStartY = Number(touch.clientY) || 0;
    this._hospitalPopupDragOffset = 0;
    this._hospitalPopupDragging = true;
    this.setHospitalPopupVisualState(0, 'none', 1, 'none');
  },

  handleHospitalPopupTouchMove(e) {
    if (!this._hospitalPopupDragging) {
      return;
    }
    const touch = e && e.touches && e.touches[0];
    if (!touch) {
      return;
    }
    const deltaX = (Number(touch.clientX) || 0) - this._hospitalPopupTouchStartX;
    const deltaY = (Number(touch.clientY) || 0) - this._hospitalPopupTouchStartY;
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 12) {
      return;
    }
    const offset = Math.max(0, deltaY);
    this._hospitalPopupDragOffset = offset;
    this.setHospitalPopupVisualState(offset, 'none', getDrawerBackdropProgress(offset), 'none');
  },

  finishHospitalPopupTouch(e) {
    const touch = e && e.changedTouches && e.changedTouches[0];
    const startX = this._hospitalPopupTouchStartX;
    const startY = this._hospitalPopupTouchStartY;
    const offset = this._hospitalPopupDragOffset || 0;
    this.resetHospitalPopupDragState();
    if (!touch || (!startX && !startY)) {
      this.setHospitalPopupVisualState(0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      return;
    }
    const deltaX = (Number(touch.clientX) || 0) - startX;
    const deltaY = (Number(touch.clientY) || 0) - startY;
    if (shouldCloseDrawer(deltaX, deltaY)) {
      this.closeHospitalPopup();
      return;
    }
    if (offset > 0) {
      this.setHospitalPopupVisualState(0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      return;
    }
    this.setHospitalPopupVisualState(0, DRAWER_PANEL_TRANSITION, 1, DRAWER_BACKDROP_TRANSITION);
  },

  handleHospitalPopupTouchEnd(e) {
    this.finishHospitalPopupTouch(e);
  },

  handleHospitalPopupTouchCancel(e) {
    this.finishHospitalPopupTouch(e);
  },

  closeHospitalPopup(options) {
    if (options && options.currentTarget) {
      options = null;
    }
    if (!this.data.isHospitalPopupVisible || this.data.isSavingHospitalPopup) {
      return false;
    }
    this.clearHospitalPopupTimers();
    this.resetHospitalPopupDragState();
    this.setData({
      isHospitalPopupEntered: false,
      isHospitalPopupContentEntered: false
    });
    this.setHospitalPopupVisualState(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION, 0, DRAWER_BACKDROP_TRANSITION);
    this._hospitalPopupCloseTimer = setTimeout(() => {
      this._hospitalPopupCloseTimer = null;
      this.resetHospitalPopupState();
      this.releasePageScrollLock();
    }, DRAWER_ANIMATION_MS);
    return true;
  },

  measureHospitalModeHeight(selector) {
    return new Promise((resolve) => {
      wx.createSelectorQuery()
        .in(this)
        .select(selector)
        .boundingClientRect((rect) => {
          resolve(rect && rect.height ? rect.height : 0);
        })
        .exec();
    });
  },

  setHospitalStageHeight(height, transitionMs) {
    const normalizedHeight = Math.max(0, Number(height) || 0);
    const transitionStyle = typeof transitionMs === 'number'
      ? ` transition-duration: ${Math.max(0, transitionMs)}ms;`
      : '';
    this.setData({
      hospitalModeStageStyle: normalizedHeight > 0 ? `height: ${normalizedHeight}px;${transitionStyle}` : ''
    });
  },

  clearHospitalStageSyncTimers() {
    (this._hospitalStageSyncTimers || []).forEach((timer) => {
      clearTimeout(timer);
    });
    this._hospitalStageSyncTimers = [];
  },

  syncHospitalStageDuringSwitch() {
    this.clearHospitalStageSyncTimers();
    const delay = Math.round(HOSPITAL_MODE_ANIMATION_MS / 2);
    const timer = setTimeout(async () => {
      const currentHeight = await this.measureHospitalModeHeight('.crm-hospital-morph-layer');
      if (!currentHeight) {
        return;
      }
      this.setHospitalStageHeight(currentHeight, HOSPITAL_STAGE_SYNC_TRANSITION_MS);
    }, delay);
    this._hospitalStageSyncTimers.push(timer);
  },

  async animateHospitalModeSwitch(nextEditing, options) {
    const settings = options || {};
    if (this._hospitalModeSwitching || this.data.hospitalAnimating || this.data.hospitalEditing === nextEditing) {
      return false;
    }
    this._hospitalModeSwitching = true;
    if (this._hospitalModeTimer) {
      clearTimeout(this._hospitalModeTimer);
      this._hospitalModeTimer = null;
    }
    if (this._hospitalModeEnterTimer) {
      clearTimeout(this._hospitalModeEnterTimer);
      this._hospitalModeEnterTimer = null;
    }
    if (this._hospitalHeightReleaseTimer) {
      clearTimeout(this._hospitalHeightReleaseTimer);
      this._hospitalHeightReleaseTimer = null;
    }
    if (this._hospitalControlTimer) {
      clearTimeout(this._hospitalControlTimer);
      this._hospitalControlTimer = null;
    }
    this.clearHospitalStageSyncTimers();
    const fromHeight = nextEditing ? await this.measureHospitalModeHeight('.crm-hospital-morph-layer') : 0;
    if (nextEditing) {
      this.setHospitalStageHeight(fromHeight, 0);
    } else {
      this.setData({ hospitalModeStageStyle: '' });
    }
    this.setData(Object.assign({
      hospitalEditing: nextEditing,
      hospitalAnimating: true,
      hospitalControlsReady: nextEditing,
      hospitalModeDirection: settings.direction || 'forward'
    }, settings.beforeEnterData || {}));
    if (nextEditing) {
      this._hospitalModeEnterTimer = setTimeout(async () => {
        this._hospitalModeEnterTimer = null;
        const toHeight = await this.measureHospitalModeHeight('.crm-hospital-morph-layer');
        const stageTransitionMs = Math.max(0, HOSPITAL_MODE_ANIMATION_MS - HOSPITAL_HEIGHT_MEASURE_DELAY_MS);
        this.setHospitalStageHeight(toHeight || fromHeight, stageTransitionMs);
        this.syncHospitalStageDuringSwitch();
      }, HOSPITAL_HEIGHT_MEASURE_DELAY_MS);
    }
    this._hospitalModeTimer = setTimeout(async () => {
      this._hospitalModeTimer = null;
      this.clearHospitalStageSyncTimers();
      if (nextEditing) {
        const finalHeight = await this.measureHospitalModeHeight('.crm-hospital-morph-layer');
        this.setHospitalStageHeight(finalHeight || 0, HOSPITAL_STAGE_SYNC_TRANSITION_MS);
      }
      this.setData({
        hospitalAnimating: false,
        hospitalControlsReady: nextEditing
      });
      this._hospitalHeightReleaseTimer = setTimeout(() => {
        this._hospitalHeightReleaseTimer = null;
        this.setData({ hospitalModeStageStyle: '' });
      }, HOSPITAL_HEIGHT_RELEASE_DELAY_MS);
      this._hospitalModeSwitching = false;
    }, HOSPITAL_MODE_ANIMATION_MS);
    return true;
  },

  startHospitalEdit() {
    if (this.data.hospitalEditing || this.data.hospitalSaving || this.data.hospitalAnimating) {
      return;
    }
    const draft = Object.assign({}, this.data.hospitalForm || {});
    this.animateHospitalModeSwitch(true, {
      direction: 'forward',
      beforeEnterData: {
        hospitalDraft: draft,
        hospitalMorphRows: buildHospitalMorphRows(draft),
        hospitalEditFields: buildHospitalEditFields(draft)
      }
    });
  },

  cancelHospitalEdit() {
    if (!this.data.hospitalEditing || this.data.hospitalSaving || this.data.hospitalAnimating) {
      return;
    }
    const form = this.data.hospitalForm || {};
    const draft = Object.assign({}, form);
    this.animateHospitalModeSwitch(false, {
      direction: 'backward',
      beforeEnterData: {
        hospitalDraft: draft,
        hospitalMorphRows: buildHospitalMorphRows(draft),
        hospitalEditFields: buildHospitalEditFields(draft)
      }
    });
  },

  onHospitalInputChange(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) {
      return;
    }
    // textarea 不可 trim：否则回车产生的尾部 \n 会被吃掉，表现为无法换行
    const fieldDef = HOSPITAL_BASE_FIELDS.find((item) => item.key === field)
      || HOSPITAL_BILLING_FIELDS.find((item) => item.key === field);
    const raw = e.detail && e.detail.value;
    const value = fieldDef && fieldDef.type === 'textarea'
      ? String(raw == null ? '' : raw)
      : normalizeString(raw);
    this.updateHospitalDraft(field, value);
  },

  onHospitalPickerChange(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) {
      return;
    }
    const fieldDef = HOSPITAL_BASE_FIELDS.find((item) => item.key === field);
    if (!fieldDef || fieldDef.type !== 'picker') {
      return;
    }
    const options = fieldDef.options || [];
    const index = Number(e.detail && e.detail.value);
    const safeIndex = index > 0 && index < options.length ? index : 0;
    const value = safeIndex === 0 ? '' : options[safeIndex];
    this.updateHospitalDraft(field, value);
  },

  updateHospitalDraft(field, value) {
    const draft = Object.assign({}, this.data.hospitalDraft || {});
    draft[field] = value;
    this.setData({
      hospitalDraft: draft,
      hospitalMorphRows: buildHospitalMorphRows(draft),
      hospitalEditFields: buildHospitalEditFields(draft)
    });
  },

  async saveHospitalEdit() {
    if (!this._sApparatusId || this.data.hospitalSaving || this.data.hospitalAnimating) {
      return;
    }
    const confirmResult = await new Promise((resolve) => {
      wx.showModal({
        title: TEXTS.hospitalConfirmTitle,
        content: TEXTS.hospitalConfirmContent,
        success: (res) => resolve(!!res.confirm),
        fail: () => resolve(false)
      });
    });
    if (!confirmResult) {
      return;
    }

    const draft = Object.assign({}, this.data.hospitalDraft || {});
    this.setData({ hospitalSaving: true });
    try {
      const payload = Object.assign({ sApparatusId: this._activePlanSApparatusId || this._sApparatusId }, draft);
      ['hospitalSpecialty', 'developmentPlan', 'otherInfo', 'receiptAddress', 'postAddress'].forEach((key) => {
        payload[key] = preserveOriginalText(draft[key], this._hospitalOriginalInfo, key, false);
      });
      const result = await requestQuickApplyApi(SAVE_HOSPITAL_ENDPOINT, payload);
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.hospitalSaveFailed);
        return;
      }
      const displayRows = buildHospitalDisplayRows(draft);
      this.animateHospitalModeSwitch(false, {
        direction: 'backward',
        beforeEnterData: {
          hospitalForm: draft,
          hospitalDraft: Object.assign({}, draft),
          hospitalMorphRows: buildHospitalMorphRows(draft),
          hospitalBaseRows: displayRows.base,
          hospitalBillingRows: displayRows.billing,
          hospitalEditFields: buildHospitalEditFields(draft)
        }
      });
      await this.showSaveResult(result, TEXTS.hospitalSaveSuccess);
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.hospitalSaveFailed, icon: 'none' });
    } finally {
      this.setData({ hospitalSaving: false });
    }
  },

  updateHospitalPopupField(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) {
      return;
    }
    const form = Object.assign({}, this.data.hospitalPopupForm || {});
    form[field] = e.detail && e.detail.value;
    this.setData({ hospitalPopupForm: form });
  },

  onHospitalPopupPickerChange(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) {
      return;
    }
    const index = Number(e.detail && e.detail.value);
    const value = OTHER_DEPARTMENT_OPTIONS[index] || '';
    const form = Object.assign({}, this.data.hospitalPopupForm || {});
    form[field] = value === OTHER_DEPARTMENT_OPTIONS[0] ? '' : value;
    this.setData({ hospitalPopupForm: form });
  },

  async refreshHospitalOtherInfo() {
    const keepTab = {
      activeTabIndex: this.data.activeTabIndex,
      activeTab: this.data.activeTab,
      activeHospitalTabIndex: this.data.activeHospitalTabIndex,
      activeHospitalTab: this.data.activeHospitalTab
    };
    await this.loadPageData();
    this.setData(Object.assign({}, keepTab, {
      tabContentVisible: true,
      hospitalTabContentVisible: true
    }));
  },

  async refreshResourceInfo() {
    const keepTab = {
      activeTabIndex: this.data.activeTabIndex,
      activeTab: this.data.activeTab,
      activeResourceTabIndex: this.data.activeResourceTabIndex,
      activeResourceTab: this.data.activeResourceTab
    };
    await this.loadPageData();
    const resourceRows = keepTab.activeResourceTab === RESOURCE_TAB_DEVICE
      ? buildResourceMotionRows(RESOURCE_TAB_DEVICE, this.data.deviceRows)
      : buildResourceMotionRows(RESOURCE_TAB_PERSON, this.data.personRows);
    this.setData(Object.assign({}, keepTab, {
      tabContentVisible: true,
      resourceTabContentVisible: true,
      visibleResourceRows: buildVisibleMotionItems(resourceRows),
      resourceEmptyMode: resourceRows.length ? 'hidden' : 'visible',
      resourceEmptyText: resourceRows.length ? '' : getResourceEmptyText(keepTab.activeResourceTab),
      resourceReserveMode: '',
      resourceReserveStyle: ''
    }));
  },

  updateResourcePersonField(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field || this.data.resourcePopupType !== RESOURCE_TAB_PERSON) {
      return;
    }
    const form = Object.assign({}, this.data.resourcePersonForm || {});
    // textarea 保留原始字符串（含行尾换行）；其它输入再规范化
    const fieldDef = RESOURCE_PERSON_FIELDS.find((item) => item.key === field);
    const raw = e.detail && e.detail.value;
    form[field] = fieldDef && fieldDef.type === 'textarea'
      ? String(raw == null ? '' : raw)
      : (raw == null ? '' : raw);
    // 禁止全量 rebuild rows：连续输入/长按删除时整表回写会导致 input 回弹
    this.setData({ resourcePersonForm: form });
    this.applyPersonPreviewCrossfade(form, { immediate: false });
  },

  updateResourcePopupField(e) {
    if (this.data.resourcePopupType === RESOURCE_TAB_DEVICE) {
      this.updateResourceDeviceField(e);
      return;
    }
    this.updateResourcePersonField(e);
  },

  updateResourceDeviceField(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field || this.data.resourcePopupType !== RESOURCE_TAB_DEVICE) {
      return;
    }
    const form = Object.assign({}, this.data.resourceDeviceForm || {});
    const fieldDef = RESOURCE_DEVICE_FIELDS.find((item) => item.key === field);
    const raw = e.detail && e.detail.value;
    // textarea 不 trim；输入路径不 rebuild rows，避免受控回写回弹
    form[field] = fieldDef && fieldDef.type === 'textarea'
      ? String(raw == null ? '' : raw)
      : (raw == null ? '' : raw);
    this.setData({ resourceDeviceForm: form });
  },

  // 人员/设备共用：selector picker 回写
  updateResourcePopupPicker(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) {
      return;
    }
    const isDevice = this.data.resourcePopupType === RESOURCE_TAB_DEVICE;
    const fieldConfig = (isDevice ? RESOURCE_DEVICE_FIELDS : RESOURCE_PERSON_FIELDS)
      .find((item) => item.key === field);
    const options = fieldConfig && Array.isArray(fieldConfig.options) ? fieldConfig.options : [];
    const index = Number(e.detail && e.detail.value);
    let nextValue = normalizeString(options[index]);
    if (nextValue === TEXTS.pickerPlaceholder || nextValue === '请选择') {
      nextValue = '';
    }
    if (isDevice) {
      const form = Object.assign({}, this.data.resourceDeviceForm || {});
      form[field] = nextValue;
      this.setData({
        resourceDeviceForm: form,
        resourceDeviceRows: buildDeviceEditRows(form)
      });
      return;
    }
    const form = Object.assign({}, this.data.resourcePersonForm || {});
    form[field] = nextValue;
    // picker 低频：可 rebuild 以刷新 optionIndex/displayValue
    this.setData({
      resourcePersonForm: form,
      resourcePersonRows: buildPersonEditRows(form)
    });
    this.applyPersonPreviewCrossfade(form, { immediate: true });
  },

  // 兼容旧 bind 名（若有残留调用）
  updateResourceDevicePicker(e) {
    this.updateResourcePopupPicker(e);
  },

  // 人员生日 / 设备各日期 date picker
  updateResourcePopupDate(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) {
      return;
    }
    const nextDate = normalizeString(e.detail && e.detail.value);
    if (this.data.resourcePopupType === RESOURCE_TAB_DEVICE) {
      const form = Object.assign({}, this.data.resourceDeviceForm || {});
      form[field] = nextDate;
      this.setData({
        resourceDeviceForm: form,
        resourceDeviceRows: buildDeviceEditRows(form)
      });
      return;
    }
    if (this.data.resourcePopupType !== RESOURCE_TAB_PERSON) {
      return;
    }
    const form = Object.assign({}, this.data.resourcePersonForm || {});
    form[field] = nextDate;
    this.setData({
      resourcePersonForm: form,
      resourcePersonRows: buildPersonEditRows(form)
    });
    this.applyPersonPreviewCrossfade(form, { immediate: true });
  },

  updateResourceDeviceRadio(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field || this.data.resourcePopupType !== RESOURCE_TAB_DEVICE) {
      return;
    }
    const form = Object.assign({}, this.data.resourceDeviceForm || {});
    form[field] = normalizeString(e.detail && e.detail.value) || 'W';
    // 旧页仅隐藏品牌/型号，切换状态时保留原值。
    this.setData({
      resourceDeviceForm: form,
      resourceDeviceRows: buildDeviceEditRows(form)
    });
  },

  async saveResourcePersonPopup() {
    if (!this._sApparatusId || this.data.resourcePopupSaving || this.data.resourcePopupType !== RESOURCE_TAB_PERSON) {
      return;
    }
    const form = Object.assign(createEmptyPersonForm(), this.data.resourcePersonForm || {});
    const name = normalizeString(form.name);
    if (!name) {
      wx.showToast({ title: TEXTS.personNameRequired, icon: 'none' });
      return;
    }

    if (!hasFormChanges(form, this._personOriginalForm, RESOURCE_PERSON_FIELDS.map((field) => field.key))) {
      wx.showToast({ title: TEXTS.resourceNoChange, icon: 'none' });
      return;
    }
    if (!(await this.confirmSave('resourcePopupSaving', this.data.isResourcePopupVisible))) return;
    this.setData({ resourcePopupSaving: true });
    try {
      const result = await requestQuickApplyApi(SAVE_PERSON_ENDPOINT, {
        sApparatusId: this._activePlanSApparatusId || this._sApparatusId,
        // 新增时 personId / sourceId 均为空 → 后端 INSERT
        personId: normalizeString(form.personId || this.data.resourcePopupSourceId),
        name,
        department: normalizeString(form.department),
        position: normalizeString(form.position),
        projectRole: normalizeString(form.projectRole),
        influence: normalizeString(form.influence),
        detail: preserveOriginalText(form.detail, this._personOriginalSource, 'detail'),
        phonePrimary: normalizeString(form.phonePrimary),
        phoneSecondary: normalizeString(form.phoneSecondary),
        phoneTertiary: normalizeString(form.phoneTertiary),
        companyRelation: preserveOriginalText(form.companyRelation, this._personOriginalSource, 'companyRelation'),
        projectUsage: normalizeString(form.projectUsage),
        birthday: normalizeString(form.birthday),
        wechatAdded: mapWechatToStore(form.wechatAdded),
        relatedCompany: preserveOriginalText(form.relatedCompany, this._personOriginalSource, 'relatedCompany')
      });
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.personSaveFailed);
        return;
      }
      await this.showSaveResult(result, TEXTS.personSaveSuccess);
      this.setData({ resourcePopupSaving: false });
      this.closeResourcePopup();
      await this.refreshResourceInfo();
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.personSaveFailed, icon: 'none' });
    } finally {
      if (this.data.resourcePopupSaving) {
        this.setData({ resourcePopupSaving: false });
      }
    }
  },

  async saveResourceDevicePopup() {
    if (!this._sApparatusId || this.data.resourcePopupSaving || this.data.resourcePopupType !== RESOURCE_TAB_DEVICE) {
      return;
    }
    const form = Object.assign(createEmptyDeviceForm(), this.data.resourceDeviceForm || {});
    const sApparatusId = normalizeString(form.sApparatusId || this.data.resourcePopupSourceId);
    if (!sApparatusId) {
      wx.showToast({ title: TEXTS.deviceIdRequired, icon: 'none' });
      return;
    }
    const workstationStatus = normalizeString(form.workstationStatus) || 'W';
    const changeLog = buildDeviceChangeLog(this.data.resourceDeviceOriginalForm, form);
    if (!changeLog) {
      wx.showToast({ title: TEXTS.resourceNoChange, icon: 'none' });
      return;
    }

    if (!(await this.confirmSave('resourcePopupSaving', this.data.isResourcePopupVisible))) return;
    this.setData({ resourcePopupSaving: true });
    try {
      const result = await requestQuickApplyApi(SAVE_DEVICE_ENDPOINT, {
        sApparatusId,
        patientVolume: normalizeString(form.patientVolume),
        customerLevel: normalizeString(form.customerLevel),
        tubeSliceCount: normalizeString(form.tubeSliceCount),
        maintenanceStatus: preserveOriginalText(form.maintenanceStatus, this._deviceOriginalSource, 'maintenanceStatus'),
        deviceUsage: preserveOriginalText(form.deviceUsage, this._deviceOriginalSource, 'deviceUsage'),
        maintenancePrice: normalizeString(form.maintenancePrice),
        maintenanceCompany: preserveOriginalText(form.maintenanceCompany, this._deviceOriginalSource, 'maintenanceCompany'),
        dealer: normalizeString(form.dealer),
        salesPerson: normalizeString(form.salesPerson),
        deviceConfig: preserveOriginalText(form.deviceConfig, this._deviceOriginalSource, 'deviceConfig'),
        tubeInstallationDate: normalizeString(form.tubeInstallationDate),
        tubeDetail: preserveOriginalText(form.tubeDetail, this._deviceOriginalSource, 'tubeDetail'),
        contractType: normalizeString(form.contractType),
        installationCompleteDate: normalizeString(form.installationCompleteDate),
        contractEndDate: normalizeString(form.contractEndDate),
        warrantyEndDate: normalizeString(form.warrantyEndDate),
        workstationStatus,
        workstationBrand: normalizeString(form.workstationBrand),
        workstationModel: normalizeString(form.workstationModel),
        tubeStatus: normalizeString(form.tubeStatus),
        memo: preserveOriginalText(form.memo, this._deviceOriginalSource, 'memo'),
        changeLog
      });
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.deviceSaveFailed);
        return;
      }
      await this.showSaveResult(result, TEXTS.deviceSaveSuccess);
      this.setData({ resourcePopupSaving: false });
      this.closeResourcePopup();
      await this.refreshResourceInfo();
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.deviceSaveFailed, icon: 'none' });
    } finally {
      if (this.data.resourcePopupSaving) {
        this.setData({ resourcePopupSaving: false });
      }
    }
  },

  async submitHospitalPopup() {
    if (!this._sApparatusId || this.data.isSavingHospitalPopup) {
      return;
    }

    const type = this.data.hospitalPopupType;
    const form = this.data.hospitalPopupForm || {};
    const companyName = normalizeString(form.companyName);
    const engineer = normalizeString(form.engineer);
    const product = normalizeString(form.product);
    const budget = normalizeString(form.budget);
    const departmentName = normalizeString(form.departmentName);
    const departmentDetail = normalizeString(form.detail);

    if (type === HOSPITAL_POPUP_THIRD && !companyName && !engineer) {
      wx.showToast({ title: TEXTS.thirdRequired, icon: 'none' });
      return;
    }
    if (type === HOSPITAL_POPUP_PURCHASE && !product && !budget) {
      wx.showToast({ title: TEXTS.purchaseRequired, icon: 'none' });
      return;
    }
    if (type === HOSPITAL_POPUP_DEPARTMENT && !departmentName && !departmentDetail) {
      wx.showToast({ title: TEXTS.departmentRequired, icon: 'none' });
      return;
    }

    const fields = type === HOSPITAL_POPUP_THIRD ? ['companyName', 'engineer', 'detail', 'plan']
      : type === HOSPITAL_POPUP_PURCHASE ? ['product', 'budget', 'memo'] : ['departmentName', 'detail'];
    if (!hasFormChanges(form, this.data.hospitalPopupOriginalForm, fields)) {
      wx.showToast({ title: TEXTS.resourceNoChange, icon: 'none' });
      return;
    }
    if (!(await this.confirmSave('isSavingHospitalPopup', this.data.isHospitalPopupVisible))) return;
    let endpoint = SAVE_THIRD_ENDPOINT;
    let payload = { sApparatusId: this._activePlanSApparatusId || this._sApparatusId };
    let successText = TEXTS.thirdSaved;
    if (type === HOSPITAL_POPUP_THIRD) {
      payload.thirdCompanyId = normalizeString(form.thirdCompanyId);
      payload.companyName = companyName;
      payload.engineer = engineer;
      payload.detail = preserveOriginalText(form.detail, this._hospitalPopupOriginalSource, 'detail');
      payload.plan = preserveOriginalText(form.plan, this._hospitalPopupOriginalSource, 'plan');
    } else if (type === HOSPITAL_POPUP_PURCHASE) {
      endpoint = SAVE_PURCHASE_ENDPOINT;
      successText = TEXTS.purchaseSaved;
      payload.purchasePlanId = normalizeString(form.purchasePlanId);
      payload.product = product;
      payload.budget = budget;
      payload.memo = preserveOriginalText(form.memo, this._hospitalPopupOriginalSource, 'memo');
    } else {
      endpoint = SAVE_DEPARTMENT_ENDPOINT;
      successText = TEXTS.departmentSaved;
      payload.otherDepartmentId = normalizeString(form.otherDepartmentId);
      payload.departmentName = departmentName;
      payload.detail = preserveOriginalText(form.detail, this._hospitalPopupOriginalSource, 'detail');
    }

    this.setData({ isSavingHospitalPopup: true });
    try {
      const result = await requestQuickApplyApi(endpoint, payload);
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.hospitalPopupSaveFailed);
        return;
      }
      await this.showSaveResult(result, successText);
      this.setData({ isSavingHospitalPopup: false });
      this.closeHospitalPopup();
      await this.refreshHospitalOtherInfo();
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.hospitalPopupSaveFailed, icon: 'none' });
    } finally {
      if (this.data.isSavingHospitalPopup) {
        this.setData({ isSavingHospitalPopup: false });
      }
    }
  },

  showMigratingToast(e) {
    const name = e && e.currentTarget && e.currentTarget.dataset ? normalizeString(e.currentTarget.dataset.name) : '';
    wx.showToast({ title: name ? `${name}暂未迁移` : TEXTS.migratingAction, icon: 'none' });
  },

  clearRecordPopupTimers() {
    ['_recordPopupEnterTimer', '_recordPopupCloseTimer', '_recordPopupContentTimer'].forEach((key) => {
      if (this[key]) {
        clearTimeout(this[key]);
        this[key] = null;
      }
    });
  },

  resetRecordPopupDragState() {
    this._recordPopupTouchStartX = 0;
    this._recordPopupTouchStartY = 0;
    this._recordPopupDragOffset = 0;
    this._recordPopupDragging = false;
  },

  setRecordPopupVisualState(translateY, panelTransition, backdropProgress, backdropTransition) {
    this.setData({
      recordPopupPanelStyle: buildDrawerPanelStyle(translateY, panelTransition),
      recordPopupBackdropStyle: buildDrawerBackdropStyle(backdropProgress, backdropTransition)
    });
  },

  triggerRecordPopupContentEnter(delay) {
    if (this._recordPopupContentTimer) {
      clearTimeout(this._recordPopupContentTimer);
      this._recordPopupContentTimer = null;
    }
    this.setData({ isRecordPopupContentEntered: false });
    this._recordPopupContentTimer = setTimeout(() => {
      this._recordPopupContentTimer = null;
      if (this.data.isRecordPopupVisible) {
        this.setData({ isRecordPopupContentEntered: true });
      }
    }, typeof delay === 'number' ? delay : POPUP_CONTENT_ENTER_DELAY_MS);
  },

  resetRecordPopupState() {
    this.setData({
      isRecordPopupVisible: false,
      isRecordPopupEntered: false,
      isRecordPopupContentEntered: false,
      recordPopupPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
      recordPopupBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
      recordForm: createEmptyRecordForm(),
      recordModelIndex: 0,
      recordPopupSaving: false
    });
  },

  openRecordPopup() {
    const options = buildRecordModelOptions(this.data.targetRows);
    if (options.length <= 1) {
      wx.showToast({ title: TEXTS.recordNoModel, icon: 'none' });
      return;
    }
    const labels = options.map((item) => item.label || item.sApparatusId || '请选择');
    this.clearRecordPopupTimers();
    this.resetRecordPopupDragState();
    this.getCurrentPageScrollTop((scrollTop) => {
      this.lockPageScroll(scrollTop);
      this.setData({
        isRecordPopupVisible: true,
        isRecordPopupEntered: false,
        isRecordPopupContentEntered: false,
        recordPopupPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
        recordPopupBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
        recordForm: createEmptyRecordForm(),
        recordModelOptions: options,
        recordModelLabels: labels,
        recordModelIndex: 0,
        recordPopupSaving: false
      });
      this._recordPopupEnterTimer = setTimeout(() => {
        this._recordPopupEnterTimer = null;
        if (!this.data.isRecordPopupVisible) {
          return;
        }
        this.setData({ isRecordPopupEntered: true });
        this.setRecordPopupVisualState(DRAWER_OPEN_TRANSLATE, DRAWER_PANEL_TRANSITION, 1, DRAWER_BACKDROP_TRANSITION);
        this.triggerRecordPopupContentEnter();
      }, POPUP_ENTER_DELAY_MS);
    });
  },

  handleRecordPopupTouchStart(e) {
    const touch = e && e.touches && e.touches[0];
    if (!touch) {
      return;
    }
    this._recordPopupTouchStartX = Number(touch.clientX) || 0;
    this._recordPopupTouchStartY = Number(touch.clientY) || 0;
    this._recordPopupDragOffset = 0;
    this._recordPopupDragging = true;
    this.setRecordPopupVisualState(0, 'none', 1, 'none');
  },

  handleRecordPopupTouchMove(e) {
    if (!this._recordPopupDragging) {
      return;
    }
    const touch = e && e.touches && e.touches[0];
    if (!touch) {
      return;
    }
    const deltaX = (Number(touch.clientX) || 0) - this._recordPopupTouchStartX;
    const deltaY = (Number(touch.clientY) || 0) - this._recordPopupTouchStartY;
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 12) {
      return;
    }
    const offset = Math.max(0, deltaY);
    this._recordPopupDragOffset = offset;
    this.setRecordPopupVisualState(offset, 'none', getDrawerBackdropProgress(offset), 'none');
  },

  finishRecordPopupTouch(e) {
    const touch = e && e.changedTouches && e.changedTouches[0];
    const startX = this._recordPopupTouchStartX;
    const startY = this._recordPopupTouchStartY;
    const offset = this._recordPopupDragOffset || 0;
    this.resetRecordPopupDragState();
    if (!touch || (!startX && !startY)) {
      this.setRecordPopupVisualState(0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      return;
    }
    const deltaX = (Number(touch.clientX) || 0) - startX;
    const deltaY = (Number(touch.clientY) || 0) - startY;
    if (shouldCloseDrawer(deltaX, deltaY)) {
      this.closeRecordPopup();
      return;
    }
    if (offset > 0) {
      this.setRecordPopupVisualState(0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      return;
    }
    this.setRecordPopupVisualState(0, DRAWER_PANEL_TRANSITION, 1, DRAWER_BACKDROP_TRANSITION);
  },

  handleRecordPopupTouchEnd(e) {
    this.finishRecordPopupTouch(e);
  },

  handleRecordPopupTouchCancel(e) {
    this.finishRecordPopupTouch(e);
  },

  closeRecordPopup(options) {
    if (options && options.currentTarget) {
      options = null;
    }
    if (!this.data.isRecordPopupVisible || this.data.recordPopupSaving) {
      return false;
    }
    this.clearRecordPopupTimers();
    this.resetRecordPopupDragState();
    this.setData({
      isRecordPopupEntered: false,
      isRecordPopupContentEntered: false
    });
    this.setRecordPopupVisualState(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION, 0, DRAWER_BACKDROP_TRANSITION);
    this._recordPopupCloseTimer = setTimeout(() => {
      this._recordPopupCloseTimer = null;
      this.resetRecordPopupState();
      this.releasePageScrollLock();
    }, DRAWER_ANIMATION_MS);
    return true;
  },

  updateRecordField(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) {
      return;
    }
    const form = Object.assign({}, this.data.recordForm || createEmptyRecordForm());
    form[field] = e.detail && e.detail.value;
    this.setData({ recordForm: form });
  },

  onRecordTypeChange(e) {
    const type = normalizeString(e.currentTarget.dataset.type) || normalizeString(e.detail && e.detail.value) || 'phone';
    const form = Object.assign({}, this.data.recordForm || createEmptyRecordForm());
    form.type = type === 'recode' ? 'recode' : 'phone';
    this.setData({ recordForm: form });
  },

  async onRecordModelChange(e) {
    const index = Number(e.detail && e.detail.value);
    const options = this.data.recordModelOptions || [];
    const safeIndex = index >= 0 && index < options.length ? index : 0;
    const selected = options[safeIndex] || options[0] || { sApparatusId: '', label: '请选择' };
    const form = Object.assign({}, this.data.recordForm || createEmptyRecordForm(), {
      sApparatusId: normalizeString(selected.sApparatusId),
      modelLabel: normalizeString(selected.label),
      periodicalTarget: '',
      periodicalTargetOld: '',
      periodicalTargetId: ''
    });
    this.setData({
      recordModelIndex: safeIndex,
      recordForm: form
    });

    const sApparatusId = form.sApparatusId;
    if (!sApparatusId) {
      return;
    }

    try {
      const result = await requestQuickApplyApi(GET_PERIODICAL_TARGET_ENDPOINT, { sApparatusId });
      if (!result || result.success === false) {
        return;
      }
      const data = (result && result.data) || {};
      const targetText = normalizeString(data.periodicalTarget || data.PeriodicalTarget);
      const targetId = normalizeString(data.id || data.Id);
      // 仅当用户仍停留在同一型号时回填，避免快速切换串数据
      if (normalizeString(this.data.recordForm && this.data.recordForm.sApparatusId) !== sApparatusId) {
        return;
      }
      this.setData({
        recordForm: Object.assign({}, this.data.recordForm, {
          periodicalTarget: targetText,
          periodicalTargetOld: targetText,
          periodicalTargetId: targetId
        })
      });
    } catch (error) {
      // 联动失败不阻断填写，保持空目标
    }
  },

  async saveRecordPopup() {
    if (!this.data.isRecordPopupVisible || this.data.recordPopupSaving) {
      return;
    }
    const form = Object.assign(createEmptyRecordForm(), this.data.recordForm || {});
    const sApparatusId = normalizeString(form.sApparatusId);
    if (!sApparatusId) {
      wx.showToast({ title: TEXTS.recordModelRequired, icon: 'none' });
      return;
    }

    // 长文本保留换行（勿用 getHtmlText 去全部空白）
    const scheduleInfo = sanitizeMultilineText(form.scheduleInfo);
    const scheduleObjective = sanitizeMultilineText(form.scheduleObjective);
    const scheduleResult = sanitizeMultilineText(form.scheduleResult);
    const auditAdvice = sanitizeMultilineText(form.auditAdvice);
    const schedulePlan = sanitizeMultilineText(form.schedulePlan);
    if (!scheduleInfo || !scheduleObjective || !scheduleResult) {
      wx.showToast({ title: TEXTS.recordRequired, icon: 'none' });
      return;
    }

    const confirmResult = await new Promise((resolve) => {
      wx.showModal({
        title: TEXTS.recordConfirmTitle,
        content: TEXTS.recordConfirmContent,
        success: (res) => resolve(!!res.confirm),
        fail: () => resolve(false)
      });
    });
    if (!confirmResult) {
      wx.showToast({ title: TEXTS.recordCancelSave, icon: 'none' });
      return;
    }

    this.setData({ recordPopupSaving: true });
    try {
      const result = await requestQuickApplyApi(SAVE_VISIT_RECORD_ENDPOINT, {
        sApparatusId,
        detailSApparatusId: this._sApparatusId,
        type: form.type === 'recode' ? 'recode' : 'phone',
        periodicalTarget: normalizeString(form.periodicalTarget),
        periodicalTargetOld: normalizeString(form.periodicalTargetOld),
        periodicalTargetId: normalizeString(form.periodicalTargetId),
        scheduleInfo,
        scheduleObjective,
        auditAdvice,
        scheduleResult,
        schedulePlan
      });
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.recordSaveFailed);
        return;
      }
      wx.showToast({ title: (result && result.msg) || TEXTS.recordSaveSuccess, icon: 'success' });
      this.setData({ recordPopupSaving: false });
      this.closeRecordPopup();
      // 新记录 status=结束：先勾选「结束」筛选，再刷新详情（buildPageState 会沿用 planFilters）
      const planFilters = (this.data.planFilters || []).map((item) => (
        item.key === 'done' ? Object.assign({}, item, { checked: true }) : item
      ));
      this.setData({ planFilters });
      await this.loadPageData({ sApparatusId });
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.recordSaveFailed, icon: 'none' });
    } finally {
      if (this.data.recordPopupSaving) {
        this.setData({ recordPopupSaving: false });
      }
    }
  },

  saveResourcePopup() {
    if (this.data.resourcePopupType === RESOURCE_TAB_PERSON) {
      this.saveResourcePersonPopup();
      return;
    }
    this.saveResourceDevicePopup();
  },

  goBack() {
    const pages = getCurrentPages();
    if (Array.isArray(pages) && pages.length > 1) {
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
    if (self.data.isRecordPopupVisible && typeof self.closeRecordPopup === 'function') {
      list.push(function () { self.closeRecordPopup(); });
    }
    if (self.data.isResourcePopupVisible && typeof self.closeResourcePopup === 'function') {
      list.push(function () { self.closeResourcePopup(); });
    }
    if (self.data.isHospitalPopupVisible && typeof self.closeHospitalPopup === 'function') {
      list.push(function () { self.closeHospitalPopup(); });
    }
    if (self.data.isTargetPopupVisible && typeof self.closeTargetPopup === 'function') {
      list.push(function () { self.closeTargetPopup(); });
    }
    return list;
  },

}, {"title":"CRMDetail","customNavigation":true}));
