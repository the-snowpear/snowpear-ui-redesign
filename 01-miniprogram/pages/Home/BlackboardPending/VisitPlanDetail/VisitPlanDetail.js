const identity = require('../../../../utils/identity');
const richtext = require('./richtext');
const auth = require('../../../../utils/auth');
var overlayBackIntercept = require('../../../../behaviors/overlay-back-intercept');

const {
  DEFAULT_EMPTY_TEXT,
  decodeRouteValue,
  formatFieldValue,
  getNavLayout,
  normalizeString,
  requestQuickApplyApi: requestVisitPlanApi
} = require('../../../Apply/quickapply/common');

const DETAIL_ENDPOINT = '/api/HomeDashboard/GetBlackboardVisitPlanDetail';
const PANELS_ENDPOINT = '/api/HomeDashboard/GetBlackboardVisitPlanPanels';
const SAVE_EDIT_ENDPOINT = '/api/HomeDashboard/SaveBlackboardVisitPlanEdit';
const SAVE_RESULT_ENDPOINT = '/api/HomeDashboard/SaveBlackboardVisitPlanResult';
const SAVE_AUDIT_ENDPOINT = '/api/ReviewConfirmation/SaveVisitPlanAudit';
const DISPATCH_DRAFT_ENDPOINT = '/api/HomeDashboard/GetBlackboardVisitPlanDispatchDraft';
const SAVE_DISPATCH_ENDPOINT = '/api/HomeDashboard/SaveBlackboardVisitPlanDispatch';
const FP_DETAIL_ENDPOINT = '/api/HomeDashboard/GetBlackboardVisitPlanFpDetail';
const SAVE_FP_ENDPOINT = '/api/HomeDashboard/SaveBlackboardVisitPlanFp';
const SAVE_HOSPITAL_INFO_ENDPOINT = '/api/HomeDashboard/SaveBlackboardVisitPlanHospitalInfo';
const PERSON_DETAIL_ENDPOINT = '/api/HomeDashboard/GetBlackboardVisitPlanPersonDetail';
const SAVE_PERSON_ENDPOINT = '/api/HomeDashboard/SaveBlackboardVisitPlanPerson';
const DEVICE_DETAIL_ENDPOINT = '/api/HomeDashboard/GetBlackboardVisitPlanDeviceDetail';
const SAVE_DEVICE_ENDPOINT = '/api/HomeDashboard/SaveBlackboardVisitPlanDevice';
const THIRD_DETAIL_ENDPOINT = '/api/HomeDashboard/GetBlackboardVisitPlanThirdCompanyDetail';
const SAVE_THIRD_ENDPOINT = '/api/HomeDashboard/SaveBlackboardVisitPlanThirdCompany';
const PURCHASE_DETAIL_ENDPOINT = '/api/HomeDashboard/GetBlackboardVisitPlanPurchaseDetail';
const SAVE_PURCHASE_ENDPOINT = '/api/HomeDashboard/SaveBlackboardVisitPlanPurchase';
const DEPARTMENT_DETAIL_ENDPOINT = '/api/HomeDashboard/GetBlackboardVisitPlanOtherDepartmentDetail';
const SAVE_DEPARTMENT_ENDPOINT = '/api/HomeDashboard/SaveBlackboardVisitPlanOtherDepartment';

const ENTER_DELAY_MS = 80;
const TAB_TRANSITION_MS = 160;
const MODE_MOTION_MS = 320;
const MODE_MOTION_FRAME_MS = 24;
const DRAWER_OPEN_DELAY_MS = 24;
const DRAWER_CLOSE_MS = 320;
const DRAWER_REBOUND_MS = 220;
const DRAWER_CLOSE_THRESHOLD = 72;
const DRAWER_EASING = 'cubic-bezier(0.22, 0.61, 0.36, 1)';
const TAB_KEYS = ['plan', 'hospital', 'people'];
const PAGE_MODES = {
  view: 'view',
  edit: 'edit',
  audit: 'audit',
  result: 'result'
};
const DEFAULT_AUDIT_RESULT = '通过';
const VISIT_DRAWER_CONFIGS = {
  dispatch: {
    visibleField: 'dispatchSheetVisible',
    panelStyleField: 'dispatchPanelStyle',
    backdropStyleField: 'dispatchBackdropStyle',
    timerProp: '_dispatchDrawerTimer'
  },
  fp: {
    visibleField: 'fpSheetVisible',
    panelStyleField: 'fpPanelStyle',
    backdropStyleField: 'fpBackdropStyle',
    timerProp: '_fpDrawerTimer'
  },
  person: {
    visibleField: 'personSheetVisible',
    panelStyleField: 'personPanelStyle',
    backdropStyleField: 'personBackdropStyle',
    timerProp: '_personDrawerTimer'
  },
  device: {
    visibleField: 'deviceSheetVisible',
    panelStyleField: 'devicePanelStyle',
    backdropStyleField: 'deviceBackdropStyle',
    timerProp: '_deviceDrawerTimer'
  },
  hospital: {
    visibleField: 'isHospitalPopupVisible',
    enteredField: 'isHospitalPopupEntered',
    panelStyleField: 'hospitalPopupPanelStyle',
    backdropStyleField: 'hospitalPopupBackdropStyle',
    timerProp: '_hospitalDrawerTimer'
  }
};
const PLAN_STATUS_OPTIONS = ['请选择', '进行中', '未来', '结束', '取消'];
const PERSON_DEPARTMENT_OPTIONS = ['请选择', '院办', '放射科', 'CT', 'MRI', '血管机', 'DR', '核医学', '手术室', '超声', '设备科', '财务科', '临床科室', '其他临床科室', '其他'];
const PERSON_POSITION_OPTIONS = ['请选择', '院长级', '主任级', '科长级', '医生', '技术员', '工程师', '办事员', '其他'];
const PERSON_SCORE_OPTIONS = ['请选择', '10', '9', '8', '7', '6', '5', '4', '3', '2', '1', '0', '-2', '-4', '-6', '-8', '-10'];
const PERSON_ROLE_OPTIONS = ['请选择', '决策人+推动人+叫修人', '决策人+推动人', '决策人+叫修人', '推动人+叫修人', '决策人', '推动人', '叫修人', '信息员', '无'];
const PERSON_WECHAT_OPTIONS = [
  { value: '', label: '请选择' },
  { value: 'Y', label: '已添加' },
  { value: 'N', label: '未添加' }
];
const DEVICE_LEVEL_OPTIONS = ['请选择', 'M1', 'M2', 'M3', 'M4', 'EOS(EOL)'];
const DEVICE_WORKSTATION_OPTIONS = [
  { value: 'W', label: '未知' },
  { value: 'Y', label: '有' },
  { value: 'N', label: '无' }
];
const DEVICE_TUBE_STATUS_OPTIONS = ['请选择', '高危+', '高危', '关注', '跟进'];
const FP_SERVICE_TYPE_OPTIONS = ['请选择', 'Labor', 'Standard', 'Platinum', 'Tube', 'IBD', 'Spare Part', 'Playjob'];
const FP_CLASS_OPTIONS = ['请选择', '紧急', '重要', '一般'];
const FP_PROGRESS_OPTIONS = ['请选择', '10%', '20%', '30%', '40%', '50%', '60%', '70%', '80%', '90%', '100%'];
const FP_STATUS_OPTIONS = ['请选择', '完成', '进行中', '延迟', '取消'];
const FP_BIDDING_PROCEDURE_OPTIONS = ['请选择', '公开招标', '电子卖场', '院内议标', '直接采购', '待定'];
const FP_REASON_OPTIONS = [
  '请选择',
  'Lose - 丢单ISO',
  'Lose - ISM托管医院',
  'Lose - 设备报废',
  'Lose - 项目取消',
  'Lose - Warranty Issue',
  'Lose - EOS/Producer不能维修',
  'Lose - 设备自愈/诊断错误',
  'Lose - 医院自行维修',
  'Lose - 其他',
  'Pending - 决策人变动',
  'Pending - 意愿不急',
  'Pending - 采购形式变化',
  'Pending - 预算变化',
  'Pending - 其他'
];
const OTHER_DEPARTMENT_OPTIONS = ['请选择', 'CT', 'DR', '核磁', '血管机', '核医学', '手术室', '超声', '介入'];
const HOSPITAL_LEVEL_OPTIONS = ['请选择', '未定级', '三甲', '三乙', '三级', '二甲', '二乙', '二级', '一甲', '一级'];
const HOSPITAL_NATURE_OPTIONS = ['请选择', '公立', '民营'];
const HOSPITAL_BASE_FIELDS = [
  { key: 'hospitalLevel', label: '医院级别', type: 'picker', options: HOSPITAL_LEVEL_OPTIONS },
  { key: 'hospitalNature', label: '医院属性', type: 'picker', options: HOSPITAL_NATURE_OPTIONS },
  { key: 'annualRevenue', label: '年收入', type: 'input', suffix: '万元', inputType: 'digit' },
  { key: 'imagingRevenue', label: '影像收入', type: 'input', suffix: '万元', inputType: 'digit' },
  { key: 'bedCount', label: '床位数量', type: 'input', suffix: '张', inputType: 'digit' },
  { key: 'outpatientVolume', label: '门诊量', type: 'input', suffix: '人次', inputType: 'digit' },
  { key: 'hospitalSpecialty', label: '特色', type: 'textarea', isFull: true },
  { key: 'developmentPlan', label: '规划', type: 'textarea', isFull: true },
  { key: 'otherInfo', label: '其它', type: 'textarea', isFull: true }
];
const HOSPITAL_BILLING_FIELDS = [
  { key: 'taxRegistration', label: '税号', type: 'input' },
  { key: 'bankDeposit', label: '银行', type: 'input' },
  { key: 'bankAccount', label: '账号', type: 'input' },
  { key: 'receiptPhone', label: '收票电话', type: 'input' },
  { key: 'receiptAddress', label: '收票地址', type: 'input', isFull: true },
  { key: 'postAddress', label: '邮寄地址', type: 'input', isFull: true }
];

const TEXTS = {
  pageTitle: '巡访计划详情',
  loadingText: '加载中...',
  loadFailed: '加载巡访计划详情失败',
  emptyTitle: '未查到巡访计划详情',
  emptySubtitle: '请返回上一页重新选择',
  bindRequired: '请先绑定员工账号',
  emptyList: '暂无相关记录',
  selectPlaceholder: '请选择',
  dispatchTitle: '巡访派工',
  fpTitle: 'Funnel / Pipeline',
  permissionDenied: '只有申请者本人或者经理及文员有权限操作',
  dispatchNoAudit: '该计划未审核，请先联系经理审核后再申请派工',
  dispatchSaved: '派工已保存',
  fpSaved: 'F/P 已保存',
  personTitle: '人员信息',
  deviceTitle: '设备信息',
  personSaved: '人员信息已保存',
  deviceSaved: '设备信息已保存',
  thirdTitle: '第三方信息',
  purchaseTitle: '采购计划',
  departmentTitle: '其它科室信息',
  thirdSaved: '第三方信息已保存',
  purchaseSaved: '采购计划已保存',
  departmentSaved: '其它科室信息已保存'
};

function text(value, fallback = DEFAULT_EMPTY_TEXT) {
  return formatFieldValue(value, fallback);
}

function join(parts, fallback = DEFAULT_EMPTY_TEXT) {
  const values = (parts || []).filter((item) => item && item !== DEFAULT_EMPTY_TEXT);
  return values.length ? values.join(' / ') : fallback;
}

function normalizeHtmlContent(value) {
  return richtext.htmlToText(value);
}

function resolvePickerOptionValue(options, index) {
  const option = (options || [])[index];
  if (!option) {
    return '';
  }
  const value = typeof option === 'object' && Object.prototype.hasOwnProperty.call(option, 'value') ? option.value : option;
  return value === '请选择' ? '' : normalizeString(value);
}

function resolvePickerOptionLabel(options, value) {
  const normalized = normalizeString(value);
  const option = (options || []).find((item) => {
    if (typeof item === 'object') {
      return normalizeString(item.value || item.label) === normalized;
    }
    return normalizeString(item) === normalized;
  });
  if (!option) {
    return normalized;
  }
  return typeof option === 'object' ? normalizeString(option.label || option.value) : normalizeString(option);
}

function preserveField(form, key, source) {
  const original = source || {};
  const capitalized = key.charAt(0).toUpperCase() + key.slice(1);
  return richtext.preserveHtml(form[key], original[key] == null ? original[capitalized] : original[key]);
}

function buildDrawerPanelStyle(translateY, duration = DRAWER_CLOSE_MS) {
  const value = typeof translateY === 'number' ? `${translateY}px` : translateY;
  return `transform: translateY(${value}); transition: transform ${duration}ms ${DRAWER_EASING};`;
}

function buildDrawerBackdropStyle(progress, duration = DRAWER_CLOSE_MS) {
  const safeProgress = Math.max(0, Math.min(1, Number(progress) || 0));
  // 与 BlackboardPending 一致：固定底层模糊，只动画透明度，避免逐帧重算整屏模糊。
  return `opacity: ${safeProgress.toFixed(3)}; transition: opacity ${duration}ms ${DRAWER_EASING};`;
}

function getDrawerBackdropProgress(offsetY) {
  const offset = Math.max(0, Number(offsetY) || 0);
  return Math.max(0, 1 - offset / (DRAWER_CLOSE_THRESHOLD * 3));
}

function getVisitDrawerConfig(drawerKey) {
  return VISIT_DRAWER_CONFIGS[drawerKey] || null;
}

function createEditForm(detail) {
  const source = detail || {};
  return {
    periodicalTarget: normalizeHtmlContent(source.periodicalTarget),
    scheduleDate: normalizeString(source.scheduleDateRaw || source.scheduleDate),
    scheduleInfo: normalizeHtmlContent(source.scheduleInfo),
    scheduleObjective: normalizeHtmlContent(source.scheduleObjective)
  };
}

function createAuditForm(detail) {
  const source = detail || {};
  return {
    companyOpinion: normalizeHtmlContent(source.auditAdvice || source.AuditAdvice)
  };
}

function createResultForm(detail) {
  const source = detail || {};
  return {
    scheduleResult: normalizeHtmlContent(source.scheduleResult),
    schedulePlan: normalizeHtmlContent(source.schedulePlan),
    planStatus: normalizeString(source.planStatusRaw || source.planStatus)
  };
}

function createEmptyFpForm() {
  return {
    pipelineId: '',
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
    remarks: '',
    recorder: '',
    recorderDate: ''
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
  return TEXTS.selectPlaceholder;
}

function createEmptyHospitalPopupForm(type) {
  if (type === 'third') {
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
  if (type === 'purchase') {
    return {
      purchasePlanId: '',
      product: '',
      budget: '',
      memo: '',
      recorder: '',
      recorderDate: ''
    };
  }
  if (type === 'department') {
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
    thirdCompanyId: normalizeString(source.id || source.Id || source.thirdCompanyId || source.ThirdCompanyId),
    companyName: normalizeString(source.companyName || source.CompanyName),
    engineer: normalizeString(source.engineer || source.Engineer),
    detail: normalizeHtmlContent(source.detail || source.Detail),
    plan: normalizeHtmlContent(source.plan || source.Plan),
    recorder: normalizeString(source.recoder || source.Recoder),
    recorderDate: normalizeString(source.recoderDate || source.RecoderDate)
  };
}

function normalizePurchaseDetail(item) {
  const source = item || {};
  return {
    purchasePlanId: normalizeString(source.id || source.Id || source.purchasePlanId || source.PurchasePlanId),
    product: normalizeString(source.product || source.Product),
    budget: normalizeString(source.budget || source.Budget),
    memo: normalizeHtmlContent(source.memo || source.Memo),
    recorder: normalizeString(source.recoder || source.Recoder),
    recorderDate: normalizeString(source.recoderDate || source.RecoderDate)
  };
}

function normalizeOtherDepartmentDetail(item) {
  const source = item || {};
  return {
    otherDepartmentId: normalizeString(source.id || source.Id || source.otherDepartmentId || source.OtherDepartmentId),
    departmentName: normalizeString(source.departmentName || source.DepartmentName),
    detail: normalizeHtmlContent(source.detail || source.Detail),
    recorder: normalizeString(source.recoder || source.Recoder),
    recorderDate: normalizeString(source.recoderDate || source.RecoderDate)
  };
}

function buildHospitalPopupTitle(type, mode) {
  const isCreate = mode === 'create';
  if (type === 'third') {
    return isCreate ? '新增第三方信息' : '编辑第三方信息';
  }
  if (type === 'purchase') {
    return isCreate ? '新增采购计划' : '编辑采购计划';
  }
  return isCreate ? '新增其它科室信息' : '编辑其它科室信息';
}

function createEmptyPersonForm() {
  return {
    personId: '',
    name: '',
    department: '',
    position: '',
    phonePrimary: '',
    phoneSecondary: '',
    phoneTertiary: '',
    companyRelation: '',
    projectUsage: '',
    birthday: '',
    projectRole: '',
    detail: '',
    companyRelationDetail: '',
    relatedCompany: '',
    wechatAdded: '',
    recorder: '',
    recorderDate: ''
  };
}

function normalizePersonDetail(item) {
  const source = item || {};
  return {
    personId: normalizeString(source.personId || source.PersonId),
    name: normalizeString(source.name || source.Name),
    department: normalizeString(source.department || source.Department),
    position: normalizeString(source.position || source.Position),
    phonePrimary: normalizeString(source.phonePrimary || source.PhonePrimary),
    phoneSecondary: normalizeString(source.phoneSecondary || source.PhoneSecondary),
    phoneTertiary: normalizeString(source.phoneTertiary || source.PhoneTertiary),
    companyRelation: normalizeString(source.companyRelation || source.CompanyRelation),
    projectUsage: normalizeString(source.projectUsage || source.ProjectUsage),
    birthday: normalizeString(source.birthday || source.Birthday),
    projectRole: normalizeString(source.projectRole || source.ProjectRole),
    detail: normalizeHtmlContent(source.detail || source.Detail),
    companyRelationDetail: normalizeHtmlContent(source.companyRelationDetail || source.CompanyRelationDetail),
    relatedCompany: normalizeHtmlContent(source.relatedCompany || source.RelatedCompany),
    wechatAdded: normalizeString(source.wechatAdded || source.WechatAdded),
    recorder: normalizeString(source.recoder || source.Recoder),
    recorderDate: normalizeString(source.recoderDate || source.RecoderDate)
  };
}

function createEmptyDeviceForm() {
  return {
    sApparatusId: '',
    producer: '',
    bu: '',
    apparatusModel: '',
    sn: '',
    patientVolume: '',
    customerLevel: '',
    installationCompleteDate: '',
    warrantyEndDate: '',
    workstationStatus: 'W',
    workstationBrand: '',
    workstationModel: '',
    deviceUsage: '',
    maintenanceStatus: '',
    contractType: '',
    maintenancePrice: '',
    contractEndDate: '',
    maintenanceCompany: '',
    deviceConfig: '',
    dealer: '',
    salesPerson: '',
    memo: '',
    tubeInstallationDate: '',
    tubeStatus: '',
    tubeSliceCount: '',
    tubeDetail: '',
    recorder: '',
    recorderDate: ''
  };
}

function normalizeDeviceDetail(item) {
  const source = item || {};
  return {
    sApparatusId: normalizeString(source.sApparatusId || source.SApparatusId),
    producer: normalizeString(source.producer || source.Producer),
    bu: normalizeString(source.bu || source.Bu || source.BU),
    apparatusModel: normalizeString(source.apparatusModel || source.ApparatusModel),
    sn: normalizeString(source.sn || source.Sn),
    patientVolume: normalizeString(source.patientVolume || source.PatientVolume),
    customerLevel: normalizeString(source.customerLevel || source.CustomerLevel),
    installationCompleteDate: normalizeString(source.installationCompleteDate || source.InstallationCompleteDate),
    warrantyEndDate: normalizeString(source.warrantyEndDate || source.WarrantyEndDate),
    workstationStatus: normalizeString(source.workstationStatus || source.WorkstationStatus || 'W'),
    workstationBrand: normalizeString(source.workstationBrand || source.WorkstationBrand),
    workstationModel: normalizeString(source.workstationModel || source.WorkstationModel),
    deviceUsage: normalizeHtmlContent(source.deviceUsage || source.DeviceUsage),
    maintenanceStatus: normalizeHtmlContent(source.maintenanceStatus || source.MaintenanceStatus),
    contractType: normalizeString(source.contractType || source.ContractType),
    maintenancePrice: normalizeString(source.maintenancePrice || source.MaintenancePrice),
    contractEndDate: normalizeString(source.contractEndDate || source.ContractEndDate),
    maintenanceCompany: normalizeHtmlContent(source.maintenanceCompany || source.MaintenanceCompany),
    deviceConfig: normalizeHtmlContent(source.deviceConfig || source.DeviceConfig),
    dealer: normalizeString(source.dealer || source.Dealer),
    salesPerson: normalizeString(source.salesPerson || source.SalesPerson),
    memo: normalizeHtmlContent(source.memo || source.Memo),
    tubeInstallationDate: normalizeString(source.tubeInstallationDate || source.TubeInstallationDate),
    tubeStatus: normalizeString(source.tubeStatus || source.TubeStatus),
    tubeSliceCount: normalizeString(source.tubeSliceCount || source.TubeSliceCount),
    tubeDetail: normalizeHtmlContent(source.tubeDetail || source.TubeDetail),
    recorder: normalizeString(source.recoder || source.Recoder),
    recorderDate: normalizeString(source.recoderDate || source.RecoderDate)
  };
}

function buildMetaText(recorder, recorderDate) {
  return recorder ? `${recorder} 于 ${recorderDate || '--'} 提交` : '';
}

function normalizeDetail(item) {
  const source = item || {};
  const refNoRaw = normalizeString(source.refNo || source.RefNo);
  const planStatusRaw = normalizeString(source.planStatus || source.PlanStatus);
  const auditDateRaw = normalizeString(source.auditDate || source.AuditDate);
  const scheduleDateRaw = normalizeString(source.scheduleDate || source.ScheduleDate);
  const periodicalTargetText = normalizeHtmlContent(source.periodicalTarget || source.PeriodicalTarget);
  const scheduleInfoText = normalizeHtmlContent(source.scheduleInfo || source.ScheduleInfo);
  const scheduleObjectiveText = normalizeHtmlContent(source.scheduleObjective || source.ScheduleObjective);
  return {
    id: normalizeString(source.id || source.Id),
    refNoRaw,
    refNo: text(refNoRaw),
    customerName: text(source.customerName || source.CustomerName),
    apparatusModel: normalizeString(source.apparatusModel || source.ApparatusModel),
    titleLine: join([source.producer || source.Producer, source.bu || source.Bu || source.BU, source.apparatusModel || source.ApparatusModel]),
    generalTarget: text(source.generalTarget || source.GeneralTarget),
    periodicalTarget: normalizeString(source.periodicalTarget || source.PeriodicalTarget),
    periodicalTargetText: text(periodicalTargetText),
    periodicalTargetId: normalizeString(source.periodicalTargetId || source.PeriodicalTargetId),
    scheduleDateRaw,
    scheduleDate: text(scheduleDateRaw),
    planStatusRaw,
    planStatus: text(planStatusRaw),
    completeStatus: text(source.completeStatus || source.CompleteStatus),
    scheduleInfo: normalizeString(source.scheduleInfo || source.ScheduleInfo),
    scheduleInfoText: text(scheduleInfoText),
    scheduleObjective: normalizeString(source.scheduleObjective || source.ScheduleObjective),
    scheduleObjectiveText: text(scheduleObjectiveText),
    auditAdvice: normalizeString(source.auditAdvice || source.AuditAdvice),
    scheduleResult: normalizeString(source.scheduleResult || source.ScheduleResult),
    schedulePlan: normalizeString(source.schedulePlan || source.SchedulePlan),
    recorder: text(source.recoder || source.Recoder),
    recorderRaw: normalizeString(source.recoder || source.Recoder),
    recorderDate: text(source.recoderDate || source.RecoderDate),
    auditDateRaw,
    auditDate: text(auditDateRaw),
    reportDate: text(source.reportDate || source.ReportDate),
    closeDate: text(source.closeDate || source.CloseDate),
    sales: text(source.personInChargeSales || source.PersonInChargeSales),
    seriesNo: text(source.seriesNo || source.SeriesNo),
    areaRaw: normalizeString(source.area || source.Area),
    sApparatusId: normalizeString(source.sApparatusId || source.SApparatusId),
    bu: normalizeString(source.bu || source.Bu || source.BU)
  };
}

function normalizeHospitalInfo(item) {
  const source = item || {};
  return {
    hospitalLevel: text(source.hospitalLevel || source.HospitalLevel),
    hospitalNature: text(source.hospitalNature || source.HospitalNature),
    annualRevenue: text(source.annualRevenue || source.AnnualRevenue),
    imagingRevenue: text(source.imagingRevenue || source.ImagingRevenue),
    bedCount: text(source.bedCount || source.BedCount),
    outpatientVolume: text(source.outpatientVolume || source.OutpatientVolume),
    hospitalSpecialty: normalizeString(source.hospitalSpecialty || source.HospitalSpecialty),
    developmentPlan: normalizeString(source.developmentPlan || source.DevelopmentPlan),
    otherInfo: normalizeString(source.otherInfo || source.OtherInfo),
    taxRegistration: text(source.taxRegistration || source.TaxRegistration),
    bankDeposit: text(source.bankDeposit || source.BankDeposit),
    bankAccount: text(source.bankAccount || source.BankAccount),
    receiptPhone: text(source.receiptPhone || source.ReceiptPhone),
    receiptAddress: text(source.receiptAddress || source.ReceiptAddress),
    postAddress: text(source.postAddress || source.PostAddress)
  };
}

function editText(value) {
  const normalized = normalizeString(value);
  return normalized === DEFAULT_EMPTY_TEXT ? '' : normalized;
}

function editHtml(value) {
  const normalized = normalizeHtmlContent(value);
  return normalized === DEFAULT_EMPTY_TEXT ? '' : normalized;
}

function createHospitalForm(item) {
  const source = item || {};
  return {
    hospitalLevel: editText(source.hospitalLevel || source.HospitalLevel),
    hospitalNature: editText(source.hospitalNature || source.HospitalNature),
    annualRevenue: editText(source.annualRevenue || source.AnnualRevenue),
    imagingRevenue: editText(source.imagingRevenue || source.ImagingRevenue),
    bedCount: editText(source.bedCount || source.BedCount),
    outpatientVolume: editText(source.outpatientVolume || source.OutpatientVolume),
    hospitalSpecialty: editHtml(source.hospitalSpecialty || source.HospitalSpecialty),
    developmentPlan: editHtml(source.developmentPlan || source.DevelopmentPlan),
    otherInfo: editHtml(source.otherInfo || source.OtherInfo),
    taxRegistration: editText(source.taxRegistration || source.TaxRegistration),
    bankDeposit: editText(source.bankDeposit || source.BankDeposit),
    bankAccount: editText(source.bankAccount || source.BankAccount),
    receiptPhone: editText(source.receiptPhone || source.ReceiptPhone),
    receiptAddress: editText(source.receiptAddress || source.ReceiptAddress),
    postAddress: editText(source.postAddress || source.PostAddress)
  };
}

function buildHospitalMorphRows(info, form) {
  return {
    base: buildHospitalMorphRowGroup('visit-hospital-base', HOSPITAL_BASE_FIELDS.map((field) => buildHospitalMorphField(info, form, field))),
    billing: buildHospitalMorphRowGroup('visit-hospital-billing', HOSPITAL_BILLING_FIELDS.map((field) => buildHospitalMorphField(info, form, field)))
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

function buildHospitalMorphField(info, form, field) {
  const viewSource = info || {};
  const editSource = form || createHospitalForm(viewSource);
  const rawView = viewSource[field.key];
  let viewValue = field.type === 'textarea'
    ? text(normalizeHtmlContent(rawView))
    : text(rawView);
  const valueText = viewValue;
  // 预览态与编辑态对齐：有单位且有有效值时，在预览文案后追加单位（空值不拼单位）
  if (field.suffix && viewValue && viewValue !== DEFAULT_EMPTY_TEXT) {
    viewValue = `${viewValue} ${field.suffix}`;
  }
  // textarea 输入过程中要保留末尾换行，否则按回车会被 trim 立刻吃掉。
  const value = field.type === 'textarea'
    ? String(editSource[field.key] == null ? '' : editSource[field.key])
    : normalizeString(editSource[field.key]);
  const result = {
    key: field.key,
    label: field.label,
    type: field.type,
    isFull: !!field.isFull,
    suffix: field.suffix || '',
    inputType: field.inputType || 'text',
    isTextarea: field.type === 'textarea',
    value,
    viewHtml: normalizeString(rawView) || DEFAULT_EMPTY_TEXT,
    viewValue,
    valueText
  };
  if (field.type === 'picker') {
    const options = field.options || [];
    result.options = options;
    result.optionIndex = pickerIndexOf(options, value);
    result.displayValue = pickerDisplayValue(options, value);
  }
  return result;
}

function normalizeCard(item, index, type) {
  const source = item || {};
  const map = {
    third: {
      title: join([source.companyName || source.CompanyName, source.engineer || source.Engineer]),
      lines: [
        text(normalizeHtmlContent(source.detail || source.Detail)),
        text(normalizeHtmlContent(source.plan || source.Plan))
      ],
      foot: join([source.recoder || source.Recoder, source.recoderDate || source.RecoderDate], '')
    },
    purchase: {
      title: join([source.product || source.Product, source.budget || source.Budget]),
      lines: [text(normalizeHtmlContent(source.memo || source.Memo))],
      foot: join([source.recoder || source.Recoder, source.recoderDate || source.RecoderDate], '')
    },
    department: {
      title: text(source.departmentName || source.DepartmentName),
      lines: [text(normalizeHtmlContent(source.detail || source.Detail))],
      foot: join([source.recoder || source.Recoder, source.recoderDate || source.RecoderDate], '')
    },
    person: {
      title: join([source.name || source.Name, source.phonePrimary || source.PhonePrimary]),
      lines: [
        join([source.department || source.Department, source.position || source.Position, source.projectRole || source.ProjectRole], ''),
        // 底部「个人详细信息」与医院第三方/科室卡一致：br→换行，保留多行，不压成一行
        text(normalizeHtmlContent(source.detail || source.Detail))
      ],
      foot: ''
    },
    device: {
      title: join([source.bu || source.Bu || source.BU, source.apparatusModel || source.ApparatusModel]),
      lines: [
        join([source.producer || source.Producer, source.type || source.Type, source.sn || source.Sn], ''),
        join([source.maintenanceStatus || source.MaintenanceStatus, source.contractType || source.ContractType, source.contractEndDate || source.ContractEndDate], '')
      ],
      foot: text(normalizeHtmlContent(source.memo || source.Memo), '')
    }
  };
  return Object.assign(
    {
      id: normalizeString(source.id || source.Id || source.sApparatusId || source.SApparatusId || `${type}-${index}`),
      source
    },
    map[type]
  );
}

function normalizeFpDetail(item) {
  const source = item || {};
  return {
    pipelineId: normalizeString(source.pipelineId || source.PipelineId),
    serviceType: normalizeString(source.serviceType || source.ServiceType),
    pipelineClass: normalizeString(source.pipelineClass || source.PipelineClass),
    progress: normalizeString(source.progress || source.Progress),
    targetMonth: normalizeString(source.targetMonth || source.TargetMonth),
    benefit: normalizeString(source.benefit || source.Benefit),
    biddingProcedure: normalizeString(source.biddingProcedure || source.BiddingProcedure),
    totalMcWithVat: normalizeString(source.totalMcWithVat || source.TotalMcWithVat),
    startDate: normalizeString(source.startDate || source.StartDate),
    endDate: normalizeString(source.endDate || source.EndDate),
    needs: normalizeHtmlContent(source.needs || source.Needs),
    scheme: normalizeHtmlContent(source.scheme || source.Scheme),
    status: normalizeString(source.status || source.Status),
    reason: normalizeString(source.reason || source.Reason),
    remarks: normalizeHtmlContent(source.remarks || source.Remarks),
    recorder: normalizeString(source.recoder || source.Recoder),
    recorderDate: normalizeString(source.recoderDate || source.RecoderDate)
  };
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../../utils/page-auth');

Page(withPageAuth({
  behaviors: [overlayBackIntercept],

  data: {
    texts: TEXTS,
    tabs: [
      { key: 'plan', label: '计划详情' },
      { key: 'hospital', label: '医院信息' },
      { key: 'people', label: '人员设备' }
    ],
    planStatusOptions: PLAN_STATUS_OPTIONS,
    personDepartmentOptions: PERSON_DEPARTMENT_OPTIONS,
    personPositionOptions: PERSON_POSITION_OPTIONS,
    personScoreOptions: PERSON_SCORE_OPTIONS,
    personRoleOptions: PERSON_ROLE_OPTIONS,
    personWechatOptions: PERSON_WECHAT_OPTIONS,
    deviceLevelOptions: DEVICE_LEVEL_OPTIONS,
    deviceWorkstationOptions: DEVICE_WORKSTATION_OPTIONS,
    deviceTubeStatusOptions: DEVICE_TUBE_STATUS_OPTIONS,
    fpServiceTypeOptions: FP_SERVICE_TYPE_OPTIONS,
    fpClassOptions: FP_CLASS_OPTIONS,
    fpProgressOptions: FP_PROGRESS_OPTIONS,
    fpStatusOptions: FP_STATUS_OPTIONS,
    fpBiddingProcedureOptions: FP_BIDDING_PROCEDURE_OPTIONS,
    fpReasonOptions: FP_REASON_OPTIONS,
    otherDepartmentOptions: OTHER_DEPARTMENT_OPTIONS,
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    activeTab: 'plan',
    activeTabIndex: 0,
    tabContentVisible: true,
    isLoading: false,
    isEntered: false,
    hasLoaded: false,
    refNo: '',
    visitPlanId: '',
    detail: null,
    hospitalInfo: normalizeHospitalInfo(),
    hospitalForm: createHospitalForm(),
    hospitalMorphRows: buildHospitalMorphRows(normalizeHospitalInfo(), createHospitalForm()),
    hospitalEditMode: false,
    isSavingHospitalInfo: false,
    thirdCompanies: [],
    purchasePlans: [],
    otherDepartments: [],
    persons: [],
    devices: [],
    pageMode: PAGE_MODES.view,
    planModeEntering: false,
    morphBusy: false,
    modeMotion: {},
    emptyModeMotion: {},
    isModeRefreshing: false,
    isSavingMode: false,
    editForm: createEditForm(),
    auditForm: createAuditForm(),
    resultForm: createResultForm(),
    userName: '',
    authority: '',
    userCanOperate: false,
    source: 'dispatch',
    detailLoadError: '',
    panelsLoaded: false,
    panelsLoading: false,
    panelsError: '',
    personDetailLoaded: false,
    deviceDetailLoaded: false,
    fpDetailLoaded: false,
    fpCanEdit: false,
    hospitalPopupLoaded: false,
    financeProjectOptions: [],
    financeProjectLabels: ['请选择'],
    financeProjectCode: '',
    financeProjectIndex: 0,
    dispatchSheetVisible: false,
    dispatchMode: 'phone',
    dispatchDraftRefNo: '',
    dispatchDraftLoaded: false,
    dispatchWarningMessage: '',
    isLoadingDispatchDraft: false,
    isSavingDispatch: false,
    dispatchPanelStyle: buildDrawerPanelStyle('100%', 0),
    dispatchBackdropStyle: buildDrawerBackdropStyle(0, 0),
    personSheetVisible: false,
    personSheetClosing: false,
    personSheetMode: 'view',
    personForm: createEmptyPersonForm(),
    activePersonId: '',
    personMetaText: '',
    isLoadingPersonSheet: false,
    isSavingPerson: false,
    personPanelStyle: buildDrawerPanelStyle('100%', 0),
    personBackdropStyle: buildDrawerBackdropStyle(0, 0),
    deviceSheetVisible: false,
    deviceSheetMode: 'view',
    deviceForm: createEmptyDeviceForm(),
    activeDeviceId: '',
    deviceMetaText: '',
    isLoadingDeviceSheet: false,
    isSavingDevice: false,
    devicePanelStyle: buildDrawerPanelStyle('100%', 0),
    deviceBackdropStyle: buildDrawerBackdropStyle(0, 0),
    fpSheetVisible: false,
    isLoadingFp: false,
    isSavingFp: false,
    fpForm: createEmptyFpForm(),
    fpMetaText: '',
    fpPanelStyle: buildDrawerPanelStyle('100%', 0),
    fpBackdropStyle: buildDrawerBackdropStyle(0, 0),
    isHospitalPopupVisible: false,
    isHospitalPopupEntered: false,
    isHospitalPopupContentEntered: false,
    isHospitalPopupLoading: false,
    isSavingHospitalPopup: false,
    hospitalPopupType: '',
    hospitalPopupMode: 'view',
    hospitalPopupTitle: '',
    hospitalPopupReadonly: true,
    hospitalPopupMetaText: '',
    hospitalPopupForm: createEmptyHospitalPopupForm(),
    activeHospitalItemId: '',
    hospitalPopupPanelStyle: buildDrawerPanelStyle('100%', 0),
    hospitalPopupBackdropStyle: buildDrawerBackdropStyle(0, 0)
  },

  async onLoad(options) {
    try { if (!(await auth.ensureAuthorization({ isCurrent: () => !this._disposed }))) return; }
    catch (error) { wx.showToast({ title: error.message || '权限加载失败', icon: 'none' }); return; }
    this.syncNavLayout();
    this.setData({
      source: normalizeString(options && options.source) === 'crm' ? 'crm' : 'dispatch',
      refNo: decodeRouteValue(options && options.refNo),
      visitPlanId: normalizeString(options && options.visitPlanId),
      userName: identity.getDisplayName(),
      authority: normalizeString(identity.getAuthority())
    });
    this.saveUsedLog();
    if (!this.data.refNo && !this.data.visitPlanId) {
      this.setData({ hasLoaded: true });
      return;
    }
    this.loadPageData();
  },

  onShow() {
    this.syncNavLayout();
  },

  onUnload() {
    this._disposed = true;
    this.resetModeMotion(false);
    clearTimeout(this._enterTimer);
    clearTimeout(this._tabTimer);
    Object.keys(VISIT_DRAWER_CONFIGS).forEach((drawerKey) => this.clearVisitDrawerTimer(drawerKey));
    this.releasePageScrollLock(true);
  },

  onPageScroll(e) {
    this._pageScrollTop = e && typeof e.scrollTop === 'number' ? e.scrollTop : 0;
  },

  syncNavLayout() {
    const navLayout = getNavLayout();
    const nextData = {};
    ['topNavShellStyle', 'topNavRowStyle', 'topNavSideStyle', 'topNavTitleWrapStyle', 'topNavPlaceholderStyle'].forEach((key) => {
      if (this.data[key] !== navLayout[key]) {
        nextData[key] = navLayout[key];
      }
    });
    if (Object.keys(nextData).length) {
      this.setData(nextData);
    }
  },

  triggerContentEnter() {
    clearTimeout(this._enterTimer);
    this.setData({ isEntered: false });
    this._enterTimer = setTimeout(() => this.setData({ isEntered: true }), ENTER_DELAY_MS);
  },

  async requestApi(path, payload) {
    try {
      return await requestVisitPlanApi(path, Object.assign({}, payload || {}, { source: this.data.source }));
    } catch (error) {
      return { success: false, discarded: !!(error && error.discarded), resultType: 'request_failed', msg: (error && error.message) || '请求失败，请重试' };
    }
  },

  async confirmSave(savingField, ready, content = '确认保存吗？') {
    if (!ready || this._disposed || this.data[savingField] || this._confirmingSave || this.data.morphBusy) return false;
    this._confirmingSave = true;
    const session = auth.captureSessionContext();
    try {
      const confirmed = await new Promise((resolve) => wx.showModal({
        title: '确认', content, confirmText: '保存', cancelText: '取消',
        success: (res) => resolve(!!res.confirm), fail: () => resolve(false)
      }));
      return confirmed && !this._disposed && auth.isCurrentSession(session);
    } finally {
      this._confirmingSave = false;
    }
  },

  saveUsedLog() {
    // 复用 VisitPlanBrowse 的终端字段；身份由后端会话解析，日志失败不阻塞详情。
    let info = {};
    try { info = wx.getSystemInfoSync() || {}; } catch (error) {}
    return this.requestApi('/api/Document/SaveUsedlog', {
      page: '/' + (this.route || 'pages/Home/BlackboardPending/VisitPlanDetail/VisitPlanDetail'),
      platform: normalizeString(info.platform) || 'miniprogram',
      width: info.screenWidth == null ? '' : String(info.screenWidth),
      height: info.screenHeight == null ? '' : String(info.screenHeight),
      mobile: [info.brand, info.model].filter(Boolean).join(' '),
      phone: normalizeString(info.model), os: normalizeString(info.system), tablet: ''
    });
  },

  retryDetail() { return this.loadPageData(); },
  retryPanels() { return this.loadHospitalPanels(this.data.detail); },

  requireHospitalData() {
    if (!this.data.panelsLoaded || this.data.panelsLoading) {
      wx.showToast({ title: '请先加载医院资料，失败时点击重试', icon: 'none' });
      return false;
    }
    return true;
  },

  clearOptionalDate(e) {
    const { form, field } = e.currentTarget.dataset;
    const allowed = {
      personForm: ['birthday'],
      deviceForm: ['installationCompleteDate', 'warrantyEndDate', 'contractEndDate', 'tubeInstallationDate'],
      fpForm: ['startDate', 'endDate']
    };
    if (!allowed[form] || allowed[form].indexOf(field) < 0 || (form === 'fpForm' && !this.data.fpCanEdit)) return;
    this.setData({ [form]: Object.assign({}, this.data[form], { [field]: '' }) });
  },

  onFinanceProjectChange(e) {
    const index = Number(e.detail.value) || 0;
    const option = this.data.financeProjectOptions[index - 1];
    this.setData({ financeProjectIndex: index, financeProjectCode: option ? normalizeString(option.code || option.Code) : '' });
  },

  handleRequestFailure(result, fallbackMessage) {
    if (this._disposed || (result && result.discarded)) return true;
    if (auth.isAuthFailure(result)) {
      auth.handleUnauthorized({ message: result.msg || '登录状态已失效，请重新登录', context: result.context, isCurrent: () => !this._disposed });
      return true;
    }
    wx.showToast({ title: (result && result.msg) || fallbackMessage, icon: 'none' });
    return false;
  },

  updateOperateState(detail) {
    const recorder = normalizeString(detail && detail.recorderRaw);
    const userName = normalizeString(this.data.userName);
    const authority = normalizeString(this.data.authority);
    const userCanOperate = (!!userName && recorder === userName) || authority.indexOf('M') >= 0 || authority.indexOf('AS') >= 0;
    this.setData({ userCanOperate });
  },

  lockPageScroll() {
    // page-meta 根据抽屉挂载状态锁滚动，不改变文档位置。
  },

  hasActiveVisitDrawer(excludedKey) {
    return Object.keys(VISIT_DRAWER_CONFIGS).some((drawerKey) => {
      if (drawerKey === excludedKey) {
        return false;
      }
      const config = getVisitDrawerConfig(drawerKey);
      return !!(config && this.data[config.visibleField]);
    });
  },

  releasePageScrollLock() {},

  clearVisitDrawerTimer(drawerKey) {
    const config = getVisitDrawerConfig(drawerKey);
    if (!config) {
      return;
    }
    clearTimeout(this[config.timerProp]);
    this[config.timerProp] = null;
    const state = this[`${config.timerProp}State`];
    if (state) {
      state.cancelled = true;
      state.resolve(false);
    }
  },

  // 请求照常并行发出，表单归一化和写回等待滑入完成；关闭时解除等待并丢弃结果。
  waitForVisitDrawerSettled(drawerKey) {
    const config = getVisitDrawerConfig(drawerKey);
    const state = config && this[`${config.timerProp}State`];
    if (state) return state.cancelled ? Promise.resolve(false) : state.ready;
    return Promise.resolve(!!(config && this.data[config.visibleField]));
  },

  resetVisitDrawerDragState(drawerKey) {
    const prefix = `_${drawerKey}Drawer`;
    this[`${prefix}StartX`] = null;
    this[`${prefix}StartY`] = null;
    this[`${prefix}Offset`] = 0;
  },

  buildVisitDrawerHiddenData(drawerKey) {
    const config = getVisitDrawerConfig(drawerKey);
    if (!config) {
      return {};
    }
    const nextData = {
      [config.visibleField]: false,
      [config.panelStyleField]: buildDrawerPanelStyle('100%', 0),
      [config.backdropStyleField]: buildDrawerBackdropStyle(0, 0)
    };
    if (config.enteredField) {
      nextData[config.enteredField] = false;
    }
    return nextData;
  },

  buildAllVisitDrawersHiddenData() {
    const nextData = {};
    Object.keys(VISIT_DRAWER_CONFIGS).forEach((drawerKey) => {
      this.clearVisitDrawerTimer(drawerKey);
      this.resetVisitDrawerDragState(drawerKey);
      Object.assign(nextData, this.buildVisitDrawerHiddenData(drawerKey));
    });
    return nextData;
  },

  hideOtherVisitDrawers(activeKey) {
    const nextData = {};
    Object.keys(VISIT_DRAWER_CONFIGS).forEach((drawerKey) => {
      if (drawerKey === activeKey) {
        return;
      }
      this.clearVisitDrawerTimer(drawerKey);
      this.resetVisitDrawerDragState(drawerKey);
      Object.assign(nextData, this.buildVisitDrawerHiddenData(drawerKey));
    });
    if (Object.keys(nextData).length) {
      this.setData(nextData);
    }
  },

  // 统一复用参考页的底部抽屉动效：面板位移和背景进度始终同步更新。
  setVisitDrawerVisualState(drawerKey, translateY, duration, progress) {
    const config = getVisitDrawerConfig(drawerKey);
    if (!config) {
      return;
    }
    this.setData({
      [config.panelStyleField]: buildDrawerPanelStyle(translateY, duration),
      [config.backdropStyleField]: buildDrawerBackdropStyle(progress, duration)
    });
  },

  openVisitDrawer(drawerKey, extraData) {
    const config = getVisitDrawerConfig(drawerKey);
    if (!config) {
      return;
    }
    this.clearVisitDrawerTimer(drawerKey);
    this.resetVisitDrawerDragState(drawerKey);
    this.hideOtherVisitDrawers(drawerKey);
    this.lockPageScroll();

    const state = { cancelled: false, closing: false };
    state.ready = new Promise((resolve) => { state.resolve = resolve; });
    this[`${config.timerProp}State`] = state;
    const nextData = Object.assign({}, extraData || {}, {
      [config.visibleField]: true,
      [config.panelStyleField]: buildDrawerPanelStyle('100%', 0),
      [config.backdropStyleField]: buildDrawerBackdropStyle(0, 0)
    });
    if (config.enteredField) {
      nextData[config.enteredField] = false;
    }
    // wx:if 的隐藏态必须先渲染完成，慢设备上也不能让起点与终点合并到同一帧。
    this.setData(nextData, () => {
      if (this._disposed || state.cancelled) return;
      this[config.timerProp] = setTimeout(() => {
        this[config.timerProp] = null;
        if (this._disposed || state.cancelled) return;
        const enteredData = {
          [config.panelStyleField]: buildDrawerPanelStyle(0, DRAWER_CLOSE_MS),
          [config.backdropStyleField]: buildDrawerBackdropStyle(1, DRAWER_CLOSE_MS)
        };
        if (config.enteredField) {
          enteredData[config.enteredField] = true;
        }
        this.setData(enteredData, () => {
          if (this._disposed || state.cancelled) return;
          this[config.timerProp] = setTimeout(() => {
            this[config.timerProp] = null;
            state.resolve(true);
          }, DRAWER_CLOSE_MS);
        });
      }, DRAWER_OPEN_DELAY_MS);
    });
  },

  closeVisitDrawer(drawerKey, options = {}) {
    const config = getVisitDrawerConfig(drawerKey);
    if (!config || !this.data[config.visibleField]) {
      return false;
    }
    const state = this[`${config.timerProp}State`];
    if (state && state.closing) return true;
    this.clearVisitDrawerTimer(drawerKey);
    if (state) state.closing = true;
    this.resetVisitDrawerDragState(drawerKey);

    const closingData = Object.assign({}, options.beforeCloseData || {}, {
      [config.panelStyleField]: buildDrawerPanelStyle('100%', DRAWER_CLOSE_MS),
      [config.backdropStyleField]: buildDrawerBackdropStyle(0, DRAWER_CLOSE_MS)
    });
    if (config.enteredField) {
      closingData[config.enteredField] = false;
    }
    this.setData(closingData);

    this[config.timerProp] = setTimeout(() => {
      this[config.timerProp] = null;
      const nextData = Object.assign({}, options.afterCloseData || {}, this.buildVisitDrawerHiddenData(drawerKey));
      this.setData(nextData, () => {
        this.releasePageScrollLock();
        if (typeof options.afterClose === 'function') {
          options.afterClose.call(this);
        }
      });
    }, DRAWER_CLOSE_MS);
    return true;
  },

  closeVisitDrawerByKey(drawerKey) {
    if (drawerKey === 'dispatch') {
      return this.closeDispatchSheet();
    }
    if (drawerKey === 'fp') {
      return this.closeFpSheet();
    }
    if (drawerKey === 'person') {
      return this.closePersonSheet();
    }
    if (drawerKey === 'device') {
      return this.closeDeviceSheet();
    }
    if (drawerKey === 'hospital') {
      return this.closeHospitalPopup();
    }
    return false;
  },

  handleVisitDrawerTouchStart(e) {
    const drawerKey = normalizeString(e.currentTarget.dataset.drawer);
    const config = getVisitDrawerConfig(drawerKey);
    const touch = e.touches && e.touches[0];
    if (!config || !touch) {
      return;
    }
    this[`_${drawerKey}DrawerStartX`] = touch.clientX;
    this[`_${drawerKey}DrawerStartY`] = touch.clientY;
    this[`_${drawerKey}DrawerOffset`] = 0;
  },

  handleVisitDrawerTouchMove(e) {
    const drawerKey = normalizeString(e.currentTarget.dataset.drawer);
    const config = getVisitDrawerConfig(drawerKey);
    const touch = e.touches && e.touches[0];
    const startY = this[`_${drawerKey}DrawerStartY`];
    if (!config || !touch || typeof startY !== 'number') {
      return;
    }
    const startX = this[`_${drawerKey}DrawerStartX`] || 0;
    const deltaX = touch.clientX - startX;
    const deltaY = touch.clientY - startY;
    if (deltaY <= 0 || Math.abs(deltaY) < Math.abs(deltaX)) {
      return;
    }
    const offset = Math.min(deltaY, DRAWER_CLOSE_THRESHOLD * 3);
    this[`_${drawerKey}DrawerOffset`] = offset;
    this.setVisitDrawerVisualState(drawerKey, offset, 0, getDrawerBackdropProgress(offset));
  },

  handleVisitDrawerTouchEnd(e) {
    const drawerKey = normalizeString(e.currentTarget.dataset.drawer);
    const config = getVisitDrawerConfig(drawerKey);
    if (!config) {
      return;
    }
    const offset = this[`_${drawerKey}DrawerOffset`] || 0;
    this.resetVisitDrawerDragState(drawerKey);
    if (offset >= DRAWER_CLOSE_THRESHOLD) {
      const closed = this.closeVisitDrawerByKey(drawerKey);
      if (closed) {
        return;
      }
    }
    this.setVisitDrawerVisualState(drawerKey, 0, DRAWER_REBOUND_MS, 1);
  },

  async loadPageData(savedMode = false) {
    if (this._disposed || this.data.isLoading) return;
    this.resetModeMotion();
    const animateSavedMode = savedMode === true && this.data.pageMode !== PAGE_MODES.view;
    this.setData({ isLoading: true, isModeRefreshing: animateSavedMode, detailLoadError: '', panelsLoaded: false });
    try {
      const payload = {};
      if (this.data.refNo) {
        payload.refNo = this.data.refNo;
      }
      if (this.data.visitPlanId) {
        payload.visitPlanId = this.data.visitPlanId;
      }
      const detailResult = await this.requestApi(DETAIL_ENDPOINT, payload);
      if (!detailResult || detailResult.success === false) {
        this.handleRequestFailure(detailResult, TEXTS.loadFailed);
        this.setData({ hasLoaded: true, detail: null, detailLoadError: (detailResult && detailResult.msg) || TEXTS.loadFailed });
        return;
      }
      const detail = normalizeDetail((detailResult.data && detailResult.data.detail) || detailResult.data || {});
      if (!detail.id) throw new Error(TEXTS.loadFailed);
      this.updateOperateState(detail);
      // 保存后保持当前内容，拿到服务端详情再原位退回展示态，避免骨架屏打断动画。
      if (animateSavedMode) await this.enterPlanMode(PAGE_MODES.view, { detail });
      if (this._disposed) return;
      this.setData(Object.assign({
        detail,
        refNo: detail.refNoRaw || this.data.refNo,
        visitPlanId: detail.id || this.data.visitPlanId,
        pageMode: PAGE_MODES.view,
        planModeEntering: false,
        editForm: createEditForm(detail),
        auditForm: createAuditForm(detail),
        resultForm: createResultForm(detail),
        dispatchSheetVisible: false,
        personSheetVisible: false,
        deviceSheetVisible: false,
        fpSheetVisible: false,
        isHospitalPopupVisible: false,
        isHospitalPopupEntered: false,
        isHospitalPopupContentEntered: false,
        hasLoaded: true
      }, this.buildAllVisitDrawersHiddenData()), () => this.releasePageScrollLock(true));

      await this.loadHospitalPanels(detail);
      if (!animateSavedMode) this.triggerContentEnter();
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.loadFailed, icon: 'none' });
      this.setData({ hasLoaded: true, detail: null, detailLoadError: (error && error.message) || TEXTS.loadFailed });
    } finally {
      if (!this._disposed) this.setData({ isLoading: false, isModeRefreshing: false });
    }
  },

  async loadHospitalPanels(detail) {
    if (!detail || !detail.id) return false;
    const version = this._panelsVersion = (this._panelsVersion || 0) + 1;
    this.setData({ panelsLoading: true, panelsLoaded: false, panelsError: '' });
    const panelsResult = await this.requestApi(PANELS_ENDPOINT, {
      refNo: this.data.refNo || (detail && detail.refNoRaw),
      visitPlanId: this.data.visitPlanId || (detail && detail.id)
    });
    if (this._disposed || version !== this._panelsVersion) return false;
    if (panelsResult && panelsResult.success !== false && panelsResult.data && panelsResult.data.hospitalInfo) {
      if (this.data.modeMotion.kind === 'hospital') this.resetModeMotion();
      const data = panelsResult.data || {};
      const hospitalInfo = normalizeHospitalInfo(data.hospitalInfo);
      const hospitalForm = this.data.hospitalEditMode ? this.data.hospitalForm : createHospitalForm(data.hospitalInfo);
      const hospitalState = {
        panelsLoaded: true, panelsLoading: false, panelsError: '',
        hospitalInfo,
        hospitalMorphRows: buildHospitalMorphRows(hospitalInfo, hospitalForm),
        thirdCompanies: Array.isArray(data.thirdCompanies) ? data.thirdCompanies.map((item, index) => normalizeCard(item, index, 'third')) : [],
        purchasePlans: Array.isArray(data.purchasePlans) ? data.purchasePlans.map((item, index) => normalizeCard(item, index, 'purchase')) : [],
        otherDepartments: Array.isArray(data.otherDepartments) ? data.otherDepartments.map((item, index) => normalizeCard(item, index, 'department')) : [],
        persons: Array.isArray(data.persons) ? data.persons.map((item, index) => normalizeCard(item, index, 'person')) : [],
        devices: Array.isArray(data.devices) ? data.devices.map((item, index) => normalizeCard(item, index, 'device')) : []
      };
      if (!this.data.hospitalEditMode) {
        hospitalState.hospitalForm = hospitalForm;
      }
      this.setData(hospitalState);
      return true;
    }
    this.setData({ panelsLoaded: false, panelsLoading: false, panelsError: (panelsResult && panelsResult.msg) || TEXTS.loadFailed });
    this.handleRequestFailure(panelsResult, TEXTS.loadFailed);
  },

  beginHospitalEdit() {
    if (this.data.isSavingHospitalInfo || this.data.isSavingMode || this.data.morphBusy || !this.requireHospitalData()) return;
    const hospitalForm = createHospitalForm(this.data.hospitalInfo);
    return this.switchModeMotion('hospital', true, Object.assign({
      hospitalForm,
      hospitalMorphRows: buildHospitalMorphRows(this.data.hospitalInfo, hospitalForm),
      pageMode: PAGE_MODES.view,
      planModeEntering: false
    }, this.buildAllVisitDrawersHiddenData()));
  },

  closeHospitalEdit() {
    if (!this.data.hospitalEditMode || this.data.isSavingHospitalInfo) return Promise.resolve(false);
    const hospitalForm = createHospitalForm(this.data.hospitalInfo);
    return this.switchModeMotion('hospital', false, {
      // 先恢复展示内容，输入值等控件完全淡出后再还原。
      hospitalMorphRows: buildHospitalMorphRows(this.data.hospitalInfo, this.data.hospitalForm)
    }, {
      hospitalForm,
      hospitalMorphRows: buildHospitalMorphRows(this.data.hospitalInfo, hospitalForm)
    });
  },

  cancelHospitalEdit() {
    return this.closeHospitalEdit();
  },

  onHospitalFieldInput(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    const hospitalForm = Object.assign({}, this.data.hospitalForm, { [field]: e.detail.value });
    this.setData({
      hospitalForm,
      hospitalMorphRows: buildHospitalMorphRows(hospitalForm, hospitalForm)
    });
  },

  onHospitalPickerChange(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    const fieldDef = HOSPITAL_BASE_FIELDS.find((item) => item.key === field);
    if (!fieldDef || fieldDef.type !== 'picker') {
      return;
    }
    const options = fieldDef.options || [];
    const index = Number(e.detail && e.detail.value);
    const safeIndex = index > 0 && index < options.length ? index : 0;
    const value = safeIndex === 0 ? '' : options[safeIndex];
    const hospitalForm = Object.assign({}, this.data.hospitalForm, { [field]: value });
    this.setData({
      hospitalForm,
      hospitalMorphRows: buildHospitalMorphRows(hospitalForm, hospitalForm)
    });
  },

  async saveHospitalInfo() {
    if (this.data.morphBusy) return;
    const form = this.data.hospitalForm;
    if (!(await this.confirmSave('isSavingHospitalInfo', this.data.panelsLoaded && this.data.hospitalEditMode))) return;
    this.setData({ isSavingHospitalInfo: true });
    try {
      const result = await this.requestApi(SAVE_HOSPITAL_INFO_ENDPOINT, {
        visitPlanId: this.data.visitPlanId,
        refNo: this.data.refNo,
        hospitalLevel: form.hospitalLevel,
        hospitalNature: form.hospitalNature,
        annualRevenue: form.annualRevenue,
        imagingRevenue: form.imagingRevenue,
        bedCount: form.bedCount,
        outpatientVolume: form.outpatientVolume,
        hospitalSpecialty: preserveField(form, 'hospitalSpecialty', this.data.hospitalInfo),
        developmentPlan: preserveField(form, 'developmentPlan', this.data.hospitalInfo),
        otherInfo: preserveField(form, 'otherInfo', this.data.hospitalInfo),
        taxRegistration: form.taxRegistration,
        bankDeposit: form.bankDeposit,
        bankAccount: form.bankAccount,
        receiptPhone: form.receiptPhone,
        receiptAddress: form.receiptAddress,
        postAddress: form.postAddress
      });
      if (!result || result.success === false) {
        this.handleRequestFailure(result, '保存医院基础信息失败');
        return;
      }
      wx.showToast({ title: result.msg || '保存成功', icon: 'none' });
      const hospitalInfo = normalizeHospitalInfo(form);
      await this.switchModeMotion('hospital', false, {
        hospitalInfo,
        hospitalMorphRows: buildHospitalMorphRows(hospitalInfo, form)
      }, { hospitalForm: createHospitalForm(form) });
      if (this._disposed) return;
      await this.loadHospitalPanels(this.data.detail);
    } finally {
      if (!this._disposed) this.setData({ isSavingHospitalInfo: false });
    }
  },

  onTabTap(e) {
    const key = normalizeString(e.currentTarget.dataset.key);
    const index = TAB_KEYS.indexOf(key);
    if (index < 0) {
      return;
    }
    this.resetModeMotion();
    if (this.data.hospitalEditMode && !this.data.isSavingHospitalInfo) {
      const hospitalForm = createHospitalForm(this.data.hospitalInfo);
      this.setData({ hospitalEditMode: false, hospitalForm,
        hospitalMorphRows: buildHospitalMorphRows(this.data.hospitalInfo, hospitalForm) });
    }
    if (key !== 'plan') this.loadHospitalPanels(this.data.detail);
    clearTimeout(this._tabTimer);
    this.setData({ activeTabIndex: index, tabContentVisible: false });
    this._tabTimer = setTimeout(() => {
      this.setData({ activeTab: key, activeTabIndex: index, tabContentVisible: true });
    }, TAB_TRANSITION_MS);
  },

  requireOperatePermission() {
    if (!this.data.userCanOperate) {
      wx.showToast({ title: TEXTS.permissionDenied, icon: 'none' });
      return false;
    }
    return true;
  },

  requireAuditPermission() {
    if (this.data.authority.indexOf('M') < 0) {
      wx.showToast({ title: '只有经理才有审核权限', icon: 'none' });
      return false;
    }
    return true;
  },

  resetModeMotion(writeData = true) {
    this._modeMotionSeq = (this._modeMotionSeq || 0) + 1;
    clearTimeout(this._modeMotionFrame);
    clearTimeout(this._modeMotionEnd);
    if (this._cancelModeMeasure) this._cancelModeMeasure();
    const pending = this._modeMotionPending;
    this._modeMotionPending = null;
    if (writeData && !this._disposed) {
      this.setData(Object.assign({}, pending && pending.patch, pending && pending.finishData,
        { modeMotion: {}, morphBusy: false }));
    }
    if (pending) pending.resolve(false);
  },

  measureModeLayouts(kind) {
    return new Promise((resolve) => {
      let settled = false;
      const finish = (result) => {
        if (settled) return;
        settled = true;
        clearTimeout(timeout);
        this._cancelModeMeasure = null;
        resolve(result);
      };
      const timeout = setTimeout(() => finish(null), 400);
      this._cancelModeMeasure = () => finish(null);
      const root = '.visit-' + kind + '-mode-stage';
      try {
        const query = wx.createSelectorQuery().in(this);
        query.select(root + ' > .visit-morph-inner').boundingClientRect();
        const geometry = { rect: true, size: true, dataset: true, computedStyle: ['border-left-width', 'border-top-width'] };
        query.selectAll(root + ' > .visit-morph-inner .visit-morph-unit').fields(geometry);
        query.select(root + ' > .visit-morph-probe > .visit-morph-inner').boundingClientRect();
        query.selectAll(root + ' > .visit-morph-probe .visit-morph-unit').fields(geometry);
        query.selectAll(root + ' > .visit-morph-inner .visit-morph-part').fields(geometry);
        query.selectAll(root + ' > .visit-morph-probe .visit-morph-part').fields(geometry);
        query.exec(finish);
      } catch (error) {
        finish(null);
      }
    });
  },

  buildModeRectStyles(root, items) {
    const styles = {};
    items.forEach((rect) => {
      // 只移动位置和外壳尺寸，不对文字或原生输入框做 scale。
      const x = rect.left - root.left;
      const y = rect.top - root.top;
      styles[rect.dataset.motionKey] = 'transform:translate3d(' + x + 'px,' + y + 'px,0);width:' + rect.width + 'px;height:' + rect.height + 'px;';
    });
    return styles;
  },

  buildModePartStyles(units, parts) {
    const parents = {};
    units.concat(parts).forEach((rect) => { parents[rect.dataset.motionKey] = rect; });
    const styles = {};
    parts.forEach((rect) => {
      const parent = parents[rect.dataset.motionParent];
      if (!parent) throw new Error('字段动画缺少父级');
      // 子层使用父框内部坐标，避免外框移动和内边距插值重复叠加位移。
      const x = rect.left - parent.left - (parseFloat(parent['border-left-width']) || 0);
      const y = rect.top - parent.top - (parseFloat(parent['border-top-width']) || 0);
      styles[rect.dataset.motionKey] = 'transform:translate3d(' + x + 'px,' + y + 'px,0);width:' + rect.width + 'px;height:' + rect.height + 'px;';
    });
    return styles;
  },

  switchModeMotion(kind, targetMode, targetData = {}, finishData = {}) {
    if (this._disposed || this.data.morphBusy) return Promise.resolve(false);
    const modeKey = kind === 'plan' ? 'pageMode' : 'hospitalEditMode';
    const patch = Object.assign({}, targetData, { [modeKey]: targetMode });
    // 动画文字冻结在起点；退出编辑时使用草稿，取消恢复/保存回填只在交接结束后呈现。
    const motionText = this.buildModeMotionText(kind);
    if (this.data[modeKey] === targetMode || typeof wx.createSelectorQuery !== 'function') {
      this.setData(Object.assign({}, patch, finishData));
      return Promise.resolve(true);
    }
    const seq = this._modeMotionSeq = (this._modeMotionSeq || 0) + 1;
    const current = () => !this._disposed && this._modeMotionSeq === seq;
    if (typeof wx.hideKeyboard === 'function') wx.hideKeyboard({});
    return new Promise((resolve) => {
      this._modeMotionPending = { patch, finishData, resolve };
      const finish = () => {
        if (!current()) return;
        this._modeMotionPending = null;
        this.setData(Object.assign({}, patch, finishData, { modeMotion: {}, morphBusy: false }), () => resolve(true));
      };
      this.setData({ morphBusy: true, modeMotion: { kind, targetMode, targetData, probe: true } }, async () => {
        if (!current()) return;
        const layout = await this.measureModeLayouts(kind);
        if (!current()) return;
        const [from, fromItems, to, toItems, fromParts = [], toParts = []] = layout || [];
        const validRect = (rect) => rect && [rect.left, rect.top, rect.width, rect.height].every(Number.isFinite);
        if (!validRect(from) || !validRect(to) || !from.height || !to.height ||
            !Array.isArray(fromItems) || !Array.isArray(toItems) || !fromItems.length || fromItems.length !== toItems.length ||
            !fromItems.every((rect, index) => validRect(rect) && validRect(toItems[index]) && rect.dataset && toItems[index].dataset && rect.dataset.motionKey === toItems[index].dataset.motionKey)) {
          finish();
          return;
        }
        let startParts, endParts;
        try {
          if (fromParts.length !== toParts.length || !fromParts.every((rect, index) => validRect(rect) && validRect(toParts[index]) && rect.dataset.motionKey === toParts[index].dataset.motionKey)) throw new Error('字段动画测量不完整');
          startParts = this.buildModePartStyles(fromItems, fromParts);
          endParts = this.buildModePartStyles(toItems, toParts);
        } catch (error) {
          finish();
          return;
        }
        const motion = { kind, text: motionText, parts: startParts, hasParts: fromParts.length > 0, phase: 'prepare', probe: false, styles: this.buildModeRectStyles(from, fromItems),
          stageStyle: 'height:' + from.height + 'px;transition:none;' };
        // 先固定当前几何，再在下一渲染帧一次性播放到预先测量的终点。
        this.setData({ modeMotion: motion }, () => {
          if (!current()) return;
          this._modeMotionFrame = setTimeout(() => {
            if (!current()) return;
            this.setData(Object.assign({}, patch, { modeMotion: {
              kind, text: motionText, parts: endParts, hasParts: toParts.length > 0, phase: 'play', probe: false, styles: this.buildModeRectStyles(to, toItems),
              stageStyle: 'height:' + to.height + 'px;transition:height ' + MODE_MOTION_MS + 'ms ' + DRAWER_EASING + ';'
            } }), () => {
              if (!current()) return;
              this._modeMotionEnd = setTimeout(finish, MODE_MOTION_MS);
            });
          }, MODE_MOTION_FRAME_MS);
        });
      });
    });
  },

  buildModeMotionText(kind) {
    if (kind === 'hospital') {
      const info = this.data.hospitalEditMode ? this.data.hospitalForm : this.data.hospitalInfo;
      const rows = buildHospitalMorphRows(info, this.data.hospitalForm);
      const fields = {};
      rows.base.concat(rows.billing).forEach((row) => row.fields.forEach((field) => {
        fields[field.key] = {
          html: this.data.hospitalEditMode && field.isTextarea
            ? richtext.textToHtml(this.data.hospitalForm[field.key] || '') : field.viewHtml,
          value: field.valueText
        };
      }));
      return fields;
    }
    const detail = Object.assign({}, this.data.detail);
    if (this.data.pageMode === PAGE_MODES.edit) {
      ['periodicalTarget', 'scheduleInfo', 'scheduleObjective'].forEach((key) => {
        detail[key] = richtext.textToHtml(this.data.editForm[key] || '');
      });
      detail.scheduleDate = this.data.editForm.scheduleDate;
    } else if (this.data.pageMode === PAGE_MODES.audit) {
      detail.auditAdvice = richtext.textToHtml(this.data.auditForm.companyOpinion || '');
    } else if (this.data.pageMode === PAGE_MODES.result) {
      detail.scheduleResult = richtext.textToHtml(this.data.resultForm.scheduleResult || '');
      detail.schedulePlan = richtext.textToHtml(this.data.resultForm.schedulePlan || '');
      detail.planStatus = this.data.resultForm.planStatus;
    }
    return detail;
  },

  enterPlanMode(nextMode, formData, finishData) {
    return this.switchModeMotion('plan', nextMode, Object.assign({ planModeEntering: false },
      this.buildAllVisitDrawersHiddenData(), formData || {}), finishData);
  },

  beginEditMode() {
    if (this.data.isSavingMode || this.data.isLoading || this.data.morphBusy) return;
    if (!this.requireOperatePermission()) {
      return;
    }
    this.enterPlanMode(PAGE_MODES.edit, {
      editForm: createEditForm(this.data.detail)
    });
  },

  beginResultMode() {
    if (this.data.isSavingMode || this.data.isLoading || this.data.morphBusy) return;
    if (!this.requireOperatePermission()) {
      return;
    }
    this.enterPlanMode(PAGE_MODES.result, {
      resultForm: createResultForm(this.data.detail)
    });
  },

  beginAuditMode() {
    if (this.data.isSavingMode || this.data.isLoading || this.data.morphBusy) return;
    if (!this.requireAuditPermission()) {
      return;
    }
    this.enterPlanMode(PAGE_MODES.audit, {
      auditForm: createAuditForm(this.data.detail)
    });
  },

  cancelMode() {
    if (this.data.isSavingMode || this.data.morphBusy) return;
    return this.enterPlanMode(PAGE_MODES.view, {}, {
      editForm: createEditForm(this.data.detail),
      auditForm: createAuditForm(this.data.detail),
      resultForm: createResultForm(this.data.detail)
    });
  },

  onEditFieldInput(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    const form = Object.assign({}, this.data.editForm, { [field]: e.detail.value });
    this.setData({ editForm: form });
  },

  onEditDateChange(e) {
    this.setData({
      editForm: Object.assign({}, this.data.editForm, { scheduleDate: e.detail.value })
    });
  },

  onResultFieldInput(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    const form = Object.assign({}, this.data.resultForm, { [field]: e.detail.value });
    this.setData({ resultForm: form });
  },

  onAuditFieldInput(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    const form = Object.assign({}, this.data.auditForm, { [field]: e.detail.value });
    this.setData({ auditForm: form });
  },

  onResultPlanStatusChange(e) {
    const value = resolvePickerOptionValue(PLAN_STATUS_OPTIONS, e.detail.value);
    if (value === '取消' && this.data.detail && this.data.detail.refNoRaw) {
      wx.showToast({ title: '该计划已经派工，不能取消', icon: 'none' });
      return;
    }
    this.setData({
      resultForm: Object.assign({}, this.data.resultForm, { planStatus: value })
    });
  },

  async saveMode() {
    if (this.data.pageMode === PAGE_MODES.edit) {
      await this.saveEditMode();
      return;
    }
    if (this.data.pageMode === PAGE_MODES.audit) {
      await this.saveAuditMode();
      return;
    }
    if (this.data.pageMode === PAGE_MODES.result) {
      await this.saveResultMode();
    }
  },

  async saveEditMode() {
    if (this.data.morphBusy) return;
    const form = this.data.editForm;
    if (!form.scheduleDate || !form.scheduleInfo || !form.scheduleObjective) {
      wx.showToast({ title: '计划时间、阻碍、具体执行措施不能为空', icon: 'none' });
      return;
    }
    if (!(await this.confirmSave('isSavingMode', this.data.userCanOperate && this.data.pageMode === PAGE_MODES.edit))) return;
    this.setData({ isSavingMode: true });
    try {
      const result = await this.requestApi(SAVE_EDIT_ENDPOINT, {
        visitPlanId: this.data.visitPlanId,
        refNo: this.data.refNo,
        periodicalTarget: preserveField(form, 'periodicalTarget', this.data.detail),
        scheduleDate: form.scheduleDate,
        scheduleInfo: preserveField(form, 'scheduleInfo', this.data.detail),
        scheduleObjective: preserveField(form, 'scheduleObjective', this.data.detail)
      });
      if (!result || result.success === false) {
        this.handleRequestFailure(result, '保存计划编辑失败');
        return;
      }
      wx.showToast({ title: result.msg || '保存成功', icon: 'none' });
      if ((result.msg || '').indexOf('所有值未修改') >= 0) return;
      await this.loadPageData(true);
    } finally {
      if (!this._disposed) this.setData({ isSavingMode: false });
    }
  },

  async saveAuditMode() {
    if (this.data.morphBusy) return;
    const form = this.data.auditForm || {};
    const companyOpinion = normalizeString(form.companyOpinion);
    if (!companyOpinion) {
      wx.showToast({ title: '请输入公司意见', icon: 'none' });
      return;
    }
    if (!(await this.confirmSave('isSavingMode', this.data.authority.indexOf('M') >= 0 && this.data.pageMode === PAGE_MODES.audit))) return;
    this.setData({ isSavingMode: true });
    try {
      const detail = this.data.detail || {};
      const result = await this.requestApi(SAVE_AUDIT_ENDPOINT, {
        id: this.data.visitPlanId || detail.id,
        auditResult: DEFAULT_AUDIT_RESULT,
        companyOpinion,
        auditAdvice: companyOpinion,
        auditOpinion: companyOpinion,
        opinion: companyOpinion,
        remark: companyOpinion,
        remarks: companyOpinion
      });
      if (!result || result.success === false) {
        this.handleRequestFailure(result, '保存计划审核失败');
        return;
      }
      wx.showToast({ title: result.msg || '保存成功', icon: 'none' });
      await this.loadPageData(true);
    } finally {
      if (!this._disposed) this.setData({ isSavingMode: false });
    }
  },

  async saveResultMode() {
    if (this.data.morphBusy) return;
    const form = this.data.resultForm;
    if ((!form.scheduleResult && !form.schedulePlan) || !form.planStatus) {
      wx.showToast({ title: '结果、策略不能同时为空，且必须选择计划状态', icon: 'none' });
      return;
    }
    if (!(await this.confirmSave('isSavingMode', this.data.userCanOperate && this.data.pageMode === PAGE_MODES.result))) return;
    this.setData({ isSavingMode: true });
    try {
      const result = await this.requestApi(SAVE_RESULT_ENDPOINT, {
        visitPlanId: this.data.visitPlanId,
        refNo: this.data.refNo,
        scheduleResult: preserveField(form, 'scheduleResult', this.data.detail),
        schedulePlan: preserveField(form, 'schedulePlan', this.data.detail),
        planStatus: form.planStatus
      });
      if (!result || result.success === false) {
        this.handleRequestFailure(result, '保存计划小结失败');
        return;
      }
      wx.showToast({ title: result.msg || '保存成功', icon: 'none' });
      if ((result.msg || '').indexOf('所有值未修改') >= 0) return;
      await this.loadPageData(true);
    } finally {
      if (!this._disposed) this.setData({ isSavingMode: false });
    }
  },

  canSelectDispatchRefNo() {
    const detail = this.data.detail || {};
    return (this.data.source !== 'crm' && detail.areaRaw === '上海') || !!detail.auditDateRaw;
  },

  openDispatchSheet() {
    if (!this.requireOperatePermission()) {
      return;
    }
    if (this.data.detail && this.data.detail.refNoRaw) {
      wx.showToast({ title: '该计划已经派工', icon: 'none' });
      return;
    }
    this.resetModeMotion();
    this.openVisitDrawer('dispatch', {
      dispatchMode: 'phone',
      isLoadingDispatchDraft: false,
      dispatchDraftRefNo: '',
      dispatchDraftLoaded: false,
      dispatchWarningMessage: '',
      financeProjectCode: '', financeProjectIndex: 0, financeProjectOptions: [], financeProjectLabels: ['请选择'],
      pageMode: PAGE_MODES.view,
      planModeEntering: false
    });
  },

  closeDispatchSheet(options = {}) {
    if (this.data.isSavingDispatch && !options.force) {
      return false;
    }
    this._draftRequestVersion = (this._draftRequestVersion || 0) + 1;
    return this.closeVisitDrawer('dispatch');
  },

  async onDispatchModeTap(e) {
    const mode = normalizeString(e.currentTarget.dataset.mode);
    if (mode === 'refno' && !this.canSelectDispatchRefNo()) {
      wx.showToast({ title: TEXTS.dispatchNoAudit, icon: 'none' });
      return;
    }
    this.setData({ dispatchMode: mode });
    if (mode === 'refno' && !this.data.dispatchDraftRefNo && !this.data.isLoadingDispatchDraft) {
      await this.loadDispatchDraft();
    }
  },

  onDispatchRefNoInput(e) {
    if (this.data.source === 'crm') return;
    this.setData({ dispatchDraftRefNo: normalizeString(e.detail.value) });
  },

  async loadDispatchDraft() {
    const requestVersion = this._draftRequestVersion = (this._draftRequestVersion || 0) + 1;
    this.setData({ isLoadingDispatchDraft: true, dispatchDraftLoaded: false });
    try {
      const result = await this.requestApi(DISPATCH_DRAFT_ENDPOINT, {
        visitPlanId: this.data.visitPlanId,
        refNo: this.data.refNo
      });
      if (!(await this.waitForVisitDrawerSettled('dispatch'))) return;
      if (this._disposed || requestVersion !== this._draftRequestVersion || !this.data.dispatchSheetVisible) return;
      if (!result || result.success === false) {
        this.handleRequestFailure(result, '生成巡访派工号失败');
        return;
      }
      const draft = (result.data && result.data.draft) || {};
      const financeProjectOptions = draft.financeProjectOptions || draft.FinanceProjectOptions || [];
      const financeProjectCode = normalizeString(draft.financeProjectCode || draft.FinanceProjectCode);
      this.setData({
        dispatchDraftLoaded: true,
        financeProjectOptions, financeProjectCode,
        financeProjectIndex: financeProjectOptions.findIndex((x) => normalizeString(x.code || x.Code) === financeProjectCode) + 1,
        financeProjectLabels: ['请选择'].concat(financeProjectOptions.map((x) => `${x.code || x.Code}：${x.name || x.Name}`)),
        dispatchDraftRefNo: normalizeString(draft.draftRefNo || draft.DraftRefNo),
        dispatchWarningMessage: normalizeString(draft.warningMessage || draft.WarningMessage)
      });
      if (this.data.dispatchWarningMessage && !this.data.dispatchDraftRefNo) {
        wx.showToast({ title: this.data.dispatchWarningMessage, icon: 'none' });
      }
    } finally {
      if (!this._disposed && requestVersion === this._draftRequestVersion && this.data.dispatchSheetVisible) this.setData({ isLoadingDispatchDraft: false });
    }
  },

  async submitDispatch() {
    const mode = this.data.dispatchMode;
    if (mode === 'refno' && !this.data.dispatchDraftRefNo) {
      wx.showToast({ title: '派工号不能为空', icon: 'none' });
      return;
    }
    if (!(await this.confirmSave('isSavingDispatch', this.data.userCanOperate && this.data.dispatchSheetVisible && !this.data.isLoadingDispatchDraft && (mode === 'phone' || (this.data.dispatchDraftLoaded && !this.data.dispatchWarningMessage && !!this.data.dispatchDraftRefNo)), '确认保存派工吗？'))) return;
    this.setData({ isSavingDispatch: true });
    try {
      const result = await this.requestApi(SAVE_DISPATCH_ENDPOINT, {
        visitPlanId: this.data.visitPlanId,
        refNo: this.data.refNo,
        dispatchMode: mode,
        dispatchRefNo: this.data.dispatchDraftRefNo,
        financeProjectCode: this.data.financeProjectCode
      });
      if (!result || result.success === false) {
        this.handleRequestFailure(result, '保存派工失败');
        return;
      }
      wx.showToast({ title: result.msg || TEXTS.dispatchSaved, icon: 'none' });
      this.closeDispatchSheet({ force: true });
      await this.loadPageData();
    } finally {
      this.setData({ isSavingDispatch: false });
    }
  },

  async openPersonAddSheet() {
    const requestVersion = this._personRequestVersion = (this._personRequestVersion || 0) + 1;
    this._personSource = {};
    if (!this.requireHospitalData()) {
      return;
    }
    this.resetModeMotion();
    this.openVisitDrawer('person', {
      personSheetClosing: false,
      personSheetMode: 'add',
      personDetailLoaded: true,
      personForm: createEmptyPersonForm(),
      activePersonId: '',
      personMetaText: '',
      isLoadingPersonSheet: true,
      pageMode: PAGE_MODES.view,
      planModeEntering: false
    });
    if (await this.waitForVisitDrawerSettled('person')) {
      if (!this._disposed && requestVersion === this._personRequestVersion && this.data.personSheetVisible) {
        this.setData({ isLoadingPersonSheet: false });
      }
    }
  },

  async openPersonSheet(e) {
    const requestVersion = this._personRequestVersion = (this._personRequestVersion || 0) + 1;
    const personId = normalizeString(e.currentTarget.dataset.personId);
    if (!personId) {
      return;
    }
    this._personSource = {};
    const personSheetMode = 'edit';
    this.resetModeMotion();
    this.openVisitDrawer('person', {
      personSheetClosing: false,
      personSheetMode,
      personDetailLoaded: false,
      personForm: createEmptyPersonForm(),
      activePersonId: personId,
      personMetaText: '',
      isLoadingPersonSheet: true,
      pageMode: PAGE_MODES.view,
      planModeEntering: false
    });
    try {
      const result = await this.requestApi(PERSON_DETAIL_ENDPOINT, {
        visitPlanId: this.data.visitPlanId,
        refNo: this.data.refNo,
        personId
      });
      if (!(await this.waitForVisitDrawerSettled('person'))) return;
      if (this._disposed || requestVersion !== this._personRequestVersion || !this.data.personSheetVisible) return;
      if (!result || result.success === false) {
        this.handleRequestFailure(result, '获取人员信息失败');
        this.closePersonSheet();
        return;
      }
      if (!result.data || !result.data.personDetail || !normalizeString(result.data.personDetail.personId || result.data.personDetail.PersonId)) {
        this.handleRequestFailure(null, '人员详情未加载，请重试');
        this.closePersonSheet();
        return;
      }
      this._personSource = result.data.personDetail;
      const personDetail = normalizePersonDetail(this._personSource);
      this.setData({
        personDetailLoaded: true,
        personForm: Object.assign(createEmptyPersonForm(), personDetail),
        personMetaText: buildMetaText(personDetail.recorder, personDetail.recorderDate)
      });
    } finally {
      if (!this._disposed && requestVersion === this._personRequestVersion && this.data.personSheetVisible) this.setData({ isLoadingPersonSheet: false });
    }
  },

  closePersonSheet(options = {}) {
    if (this.data.isSavingPerson && !options.force) {
      return false;
    }
    this._personRequestVersion = (this._personRequestVersion || 0) + 1;
    return this.closeVisitDrawer('person', {
      beforeCloseData: { personSheetClosing: false },
      afterCloseData: { personSheetClosing: false }
    });
  },

  onPersonFieldInput(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    this.setData({
      personForm: Object.assign({}, this.data.personForm, { [field]: e.detail.value })
    });
  },

  onPersonPickerChange(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    const optionsKey = normalizeString(e.currentTarget.dataset.optionsKey);
    const value = resolvePickerOptionValue(this.data[optionsKey] || [], e.detail.value);
    this.setData({
      personForm: Object.assign({}, this.data.personForm, { [field]: value })
    });
  },

  onPersonDateChange(e) {
    this.setData({
      personForm: Object.assign({}, this.data.personForm, { birthday: e.detail.value })
    });
  },

  async submitPerson() {
    const form = this.data.personForm;
    if (!form.name) {
      wx.showToast({ title: '人员信息姓名不能为空', icon: 'none' });
      return;
    }
    if (!(await this.confirmSave('isSavingPerson', this.data.personDetailLoaded && this.data.personSheetVisible && (this.data.personSheetMode === 'add' || !!form.personId)))) return;
    this.setData({ isSavingPerson: true });
    try {
      const result = await this.requestApi(SAVE_PERSON_ENDPOINT, {
        visitPlanId: this.data.visitPlanId,
        refNo: this.data.refNo,
        personId: form.personId,
        name: form.name,
        department: form.department,
        position: form.position,
        phonePrimary: form.phonePrimary,
        phoneSecondary: form.phoneSecondary,
        phoneTertiary: form.phoneTertiary,
        companyRelation: form.companyRelation,
        projectUsage: form.projectUsage,
        birthday: form.birthday,
        projectRole: form.projectRole,
        detail: preserveField(form, 'detail', this._personSource),
        companyRelationDetail: preserveField(form, 'companyRelationDetail', this._personSource),
        relatedCompany: preserveField(form, 'relatedCompany', this._personSource),
        wechatAdded: form.wechatAdded
      });
      if (!result || result.success === false) {
        this.handleRequestFailure(result, '保存人员信息失败');
        return;
      }
      wx.showToast({ title: result.msg || TEXTS.personSaved, icon: 'none' });
      if ((result.msg || '').indexOf('所有值未修改') >= 0) {
        return;
      }
      this.closePersonSheet({ force: true });
      await this.loadPageData();
    } finally {
      this.setData({ isSavingPerson: false });
    }
  },

  async openDeviceSheet(e) {
    const requestVersion = this._deviceRequestVersion = (this._deviceRequestVersion || 0) + 1;
    const sApparatusId = normalizeString(e.currentTarget.dataset.sapparatusId);
    if (!sApparatusId) {
      return;
    }
    const deviceSheetMode = 'edit';
    this.resetModeMotion();
    this.openVisitDrawer('device', {
      deviceSheetMode,
      deviceDetailLoaded: false,
      deviceForm: createEmptyDeviceForm(),
      activeDeviceId: sApparatusId,
      deviceMetaText: '',
      isLoadingDeviceSheet: true,
      pageMode: PAGE_MODES.view,
      planModeEntering: false
    });
    try {
      const result = await this.requestApi(DEVICE_DETAIL_ENDPOINT, {
        visitPlanId: this.data.visitPlanId,
        refNo: this.data.refNo,
        sApparatusId
      });
      if (!(await this.waitForVisitDrawerSettled('device'))) return;
      if (this._disposed || requestVersion !== this._deviceRequestVersion || !this.data.deviceSheetVisible) return;
      if (!result || result.success === false) {
        this.handleRequestFailure(result, '获取设备信息失败');
        this.closeDeviceSheet();
        return;
      }
      if (!result.data || !result.data.deviceDetail || !normalizeString(result.data.deviceDetail.sApparatusId || result.data.deviceDetail.SApparatusId)) {
        this.handleRequestFailure(null, '设备详情未加载，请重试');
        this.closeDeviceSheet();
        return;
      }
      this._deviceSource = result.data.deviceDetail;
      const deviceDetail = normalizeDeviceDetail(this._deviceSource);
      this.setData({
        deviceDetailLoaded: true,
        deviceForm: Object.assign(createEmptyDeviceForm(), deviceDetail),
        deviceMetaText: buildMetaText(deviceDetail.recorder, deviceDetail.recorderDate)
      });
    } finally {
      if (!this._disposed && requestVersion === this._deviceRequestVersion && this.data.deviceSheetVisible) this.setData({ isLoadingDeviceSheet: false });
    }
  },

  closeDeviceSheet(options = {}) {
    if (this.data.isSavingDevice && !options.force) {
      return false;
    }
    this._deviceRequestVersion = (this._deviceRequestVersion || 0) + 1;
    return this.closeVisitDrawer('device');
  },

  onDeviceFieldInput(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    this.setData({
      deviceForm: Object.assign({}, this.data.deviceForm, { [field]: e.detail.value })
    });
  },

  onDevicePickerChange(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    const optionsKey = normalizeString(e.currentTarget.dataset.optionsKey);
    const value = resolvePickerOptionValue(this.data[optionsKey] || [], e.detail.value);
    this.setData({
      deviceForm: Object.assign({}, this.data.deviceForm, { [field]: value })
    });
  },

  onDeviceDateChange(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    this.setData({
      deviceForm: Object.assign({}, this.data.deviceForm, { [field]: e.detail.value })
    });
  },

  async submitDevice() {
    const form = this.data.deviceForm;
    if (!(await this.confirmSave('isSavingDevice', this.data.deviceDetailLoaded && this.data.deviceSheetVisible && !!form.sApparatusId))) return;
    this.setData({ isSavingDevice: true });
    try {
      const result = await this.requestApi(SAVE_DEVICE_ENDPOINT, {
        visitPlanId: this.data.visitPlanId,
        refNo: this.data.refNo,
        sApparatusId: form.sApparatusId,
        patientVolume: form.patientVolume,
        customerLevel: form.customerLevel,
        installationCompleteDate: form.installationCompleteDate,
        warrantyEndDate: form.warrantyEndDate,
        workstationStatus: form.workstationStatus,
        workstationBrand: form.workstationBrand,
        workstationModel: form.workstationModel,
        deviceUsage: preserveField(form, 'deviceUsage', this._deviceSource),
        maintenanceStatus: preserveField(form, 'maintenanceStatus', this._deviceSource),
        contractType: form.contractType,
        maintenancePrice: form.maintenancePrice,
        contractEndDate: form.contractEndDate,
        maintenanceCompany: preserveField(form, 'maintenanceCompany', this._deviceSource),
        deviceConfig: preserveField(form, 'deviceConfig', this._deviceSource),
        dealer: form.dealer,
        salesPerson: form.salesPerson,
        memo: preserveField(form, 'memo', this._deviceSource),
        tubeInstallationDate: form.tubeInstallationDate,
        tubeStatus: form.tubeStatus,
        tubeSliceCount: form.tubeSliceCount,
        tubeDetail: preserveField(form, 'tubeDetail', this._deviceSource)
      });
      if (!result || result.success === false) {
        this.handleRequestFailure(result, '保存设备信息失败');
        return;
      }
      wx.showToast({ title: result.msg || TEXTS.deviceSaved, icon: 'none' });
      if ((result.msg || '').indexOf('所有值未修改') >= 0) {
        return;
      }
      this.closeDeviceSheet({ force: true });
      await this.loadPageData();
    } finally {
      this.setData({ isSavingDevice: false });
    }
  },

  async openFpSheet() {
    const requestVersion = this._fpRequestVersion = (this._fpRequestVersion || 0) + 1;
    if (!this.requireOperatePermission()) {
      return;
    }
    this.resetModeMotion();
    this.openVisitDrawer('fp', {
      isLoadingFp: true, fpDetailLoaded: false, fpCanEdit: false,
      fpForm: createEmptyFpForm(),
      fpMetaText: '',
      pageMode: PAGE_MODES.view,
      planModeEntering: false
    });
    try {
      const result = await this.requestApi(FP_DETAIL_ENDPOINT, {
        visitPlanId: this.data.visitPlanId,
        refNo: this.data.refNo
      });
      if (!(await this.waitForVisitDrawerSettled('fp'))) return;
      if (this._disposed || requestVersion !== this._fpRequestVersion || !this.data.fpSheetVisible) return;
      if (!result || result.success === false) {
        this.handleRequestFailure(result, '获取 F/P 详情失败');
        this.closeFpSheet();
        return;
      }
      if (!result.data || !result.data.fpDetail) {
        this.handleRequestFailure(null, 'F/P 详情未加载，请重试');
        this.closeFpSheet();
        return;
      }
      this._fpSource = result.data.fpDetail;
      const fpDetail = normalizeFpDetail(this._fpSource);
      const fpCanEdit = !fpDetail.pipelineId || fpDetail.recorder === this.data.userName || this.data.authority.indexOf('M') >= 0 || this.data.authority.indexOf('AS') >= 0;
      this.setData({
        fpDetailLoaded: true, fpCanEdit: typeof this._fpSource.canEdit === 'boolean' ? this._fpSource.canEdit : fpCanEdit,
        fpForm: Object.assign(createEmptyFpForm(), fpDetail),
        fpMetaText: fpDetail.recorder ? `${fpDetail.recorder} 于 ${fpDetail.recorderDate || '--'} 提交` : ''
      });
    } finally {
      if (!this._disposed && requestVersion === this._fpRequestVersion && this.data.fpSheetVisible) this.setData({ isLoadingFp: false });
    }
  },

  closeFpSheet(options = {}) {
    if (this.data.isSavingFp && !options.force) {
      return false;
    }
    this._fpRequestVersion = (this._fpRequestVersion || 0) + 1;
    return this.closeVisitDrawer('fp');
  },

  onFpFieldInput(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    const form = Object.assign({}, this.data.fpForm, { [field]: e.detail.value });
    this.setData({ fpForm: form });
  },

  onFpPickerChange(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    const options = this.data[normalizeString(e.currentTarget.dataset.optionsKey)] || [];
    const value = resolvePickerOptionValue(options, e.detail.value);
    const form = Object.assign({}, this.data.fpForm, { [field]: value });
    if (field === 'status' && value !== '延迟' && value !== '取消') {
      form.reason = '';
    }
    this.setData({ fpForm: form });
  },

  onFpMonthChange(e) {
    this.setData({
      fpForm: Object.assign({}, this.data.fpForm, { targetMonth: e.detail.value.slice(0, 7) })
    });
  },

  onFpDateChange(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    this.setData({
      fpForm: Object.assign({}, this.data.fpForm, { [field]: e.detail.value })
    });
  },

  async submitFp() {
    const form = this.data.fpForm;
    if (!form.serviceType || !form.pipelineClass || !form.progress || !form.targetMonth ||
        !form.benefit || !form.biddingProcedure || !form.needs || !form.scheme || !form.status) {
      wx.showToast({ title: '请完整填写 F/P 必填信息', icon: 'none' });
      return;
    }
    if ((form.status === '延迟' || form.status === '取消') && !form.reason) {
      wx.showToast({ title: '状态为延迟或取消时，必须选择原因', icon: 'none' });
      return;
    }
    const money = normalizeString(form.totalMcWithVat);
    if (money && !Number.isFinite(Number(money.replace(/,/g, '')))) {
      wx.showToast({ title: '合同金额格式不正确，请输入数字', icon: 'none' });
      return;
    }
    if (!(await this.confirmSave('isSavingFp', this.data.fpDetailLoaded && this.data.fpCanEdit && this.data.fpSheetVisible))) return;
    this.setData({ isSavingFp: true });
    try {
      const result = await this.requestApi(SAVE_FP_ENDPOINT, {
        visitPlanId: this.data.visitPlanId,
        refNo: this.data.refNo,
        pipelineId: form.pipelineId,
        serviceType: form.serviceType,
        pipelineClass: form.pipelineClass,
        progress: form.progress,
        targetMonth: form.targetMonth,
        benefit: form.benefit,
        biddingProcedure: form.biddingProcedure,
        totalMcWithVat: form.totalMcWithVat,
        startDate: form.startDate,
        endDate: form.endDate,
        needs: preserveField(form, 'needs', this._fpSource),
        scheme: preserveField(form, 'scheme', this._fpSource),
        status: form.status,
        reason: form.reason,
        remarks: preserveField(form, 'remarks', this._fpSource)
      });
      if (!result || result.success === false) {
        this.handleRequestFailure(result, '保存 F/P 失败');
        return;
      }
      wx.showToast({ title: result.msg || TEXTS.fpSaved, icon: 'none' });
      if ((result.msg || '').indexOf('所有值未修改') >= 0) return;
      this.closeFpSheet({ force: true });
    } finally {
      this.setData({ isSavingFp: false });
    }
  },

  openThirdPopupForCreate() {
    this.openHospitalPopupForCreate('third');
  },

  openPurchasePopupForCreate() {
    this.openHospitalPopupForCreate('purchase');
  },

  openDepartmentPopupForCreate() {
    this.openHospitalPopupForCreate('department');
  },

  openHospitalPopupForCreate(type) {
    if (!this.requireHospitalData()) {
      return;
    }
    this.openHospitalPopup(type, '', true);
  },

  openThirdPopup(e) {
    this.openHospitalPopup('third', normalizeString(e.currentTarget.dataset.itemId), false);
  },

  openPurchasePopup(e) {
    this.openHospitalPopup('purchase', normalizeString(e.currentTarget.dataset.itemId), false);
  },

  openDepartmentPopup(e) {
    this.openHospitalPopup('department', normalizeString(e.currentTarget.dataset.itemId), false);
  },

  async openHospitalPopup(type, itemId, isCreate) {
    const requestVersion = this._hospitalRequestVersion = (this._hospitalRequestVersion || 0) + 1;
    this.resetModeMotion();
    const readonly = false;
    const popupMode = isCreate ? 'create' : (readonly ? 'view' : 'edit');
    const popupTitle = buildHospitalPopupTitle(type, popupMode);
    this.openVisitDrawer('hospital', {
      isHospitalPopupContentEntered: false,
      isHospitalPopupLoading: true,
      hospitalPopupLoaded: isCreate,
      hospitalPopupType: type,
      hospitalPopupMode: popupMode,
      hospitalPopupTitle: popupTitle,
      hospitalPopupReadonly: readonly,
      hospitalPopupMetaText: '',
      hospitalPopupForm: createEmptyHospitalPopupForm(type),
      activeHospitalItemId: itemId,
      isSavingHospitalPopup: false,
      pageMode: PAGE_MODES.view,
      planModeEntering: false
    });

    if (isCreate || !itemId) {
      this._hospitalPopupSource = {};
      if (!(await this.waitForVisitDrawerSettled('hospital'))) return;
      if (!this._disposed && requestVersion === this._hospitalRequestVersion && this.data.isHospitalPopupVisible) {
        this.setData({ isHospitalPopupContentEntered: true, isHospitalPopupLoading: false });
      }
      return;
    }

    let endpoint = '';
    let payload = {
      visitPlanId: this.data.visitPlanId,
      refNo: this.data.refNo
    };
    if (type === 'third') {
      endpoint = THIRD_DETAIL_ENDPOINT;
      payload.thirdCompanyId = itemId;
    } else if (type === 'purchase') {
      endpoint = PURCHASE_DETAIL_ENDPOINT;
      payload.purchasePlanId = itemId;
    } else {
      endpoint = DEPARTMENT_DETAIL_ENDPOINT;
      payload.otherDepartmentId = itemId;
    }

    let shouldEnterContent = false;
    try {
      const result = await this.requestApi(endpoint, payload);
      if (!(await this.waitForVisitDrawerSettled('hospital'))) return;
      if (this._disposed || requestVersion !== this._hospitalRequestVersion || !this.data.isHospitalPopupVisible) return;
      if (!result || result.success === false) {
        this.handleRequestFailure(result, '获取医院信息详情失败');
        shouldEnterContent = false;
        this.closeHospitalPopup();
        return;
      }
      const data = result.data || {};
      let form = createEmptyHospitalPopupForm(type);
      if (type === 'third') {
        form = Object.assign(form, normalizeThirdCompanyDetail(data.thirdCompanyDetail || data.detail || data));
      } else if (type === 'purchase') {
        form = Object.assign(form, normalizePurchaseDetail(data.purchaseDetail || data.detail || data));
      } else {
        form = Object.assign(form, normalizeOtherDepartmentDetail(data.otherDepartmentDetail || data.detail || data));
      }
      const itemIdLoaded = form.thirdCompanyId || form.purchasePlanId || form.otherDepartmentId;
      if (!itemIdLoaded) {
        shouldEnterContent = false;
        this.handleRequestFailure(null, '资料详情未加载，请重试');
        this.closeHospitalPopup();
        return;
      }
      this._hospitalPopupSource = data.thirdCompanyDetail || data.purchaseDetail || data.otherDepartmentDetail || data.detail || data;
      this.setData({
        hospitalPopupLoaded: true,
        hospitalPopupForm: form,
        hospitalPopupMetaText: buildMetaText(form.recorder, form.recorderDate)
      });
      shouldEnterContent = true;
    } finally {
      if (this._disposed || !shouldEnterContent || requestVersion !== this._hospitalRequestVersion || !this.data.isHospitalPopupVisible) {
        return;
      }
      this.setData({ isHospitalPopupLoading: false, isHospitalPopupContentEntered: true });
    }
  },

  closeHospitalPopup(options = {}) {
    if (this.data.isSavingHospitalPopup && !options.force) {
      return false;
    }
    this._hospitalRequestVersion = (this._hospitalRequestVersion || 0) + 1;
    return this.closeVisitDrawer('hospital', {
      beforeCloseData: { isHospitalPopupContentEntered: false },
      afterCloseData: {
        isHospitalPopupVisible: false,
        isHospitalPopupLoading: false,
        hospitalPopupType: '',
        hospitalPopupMode: 'view',
        hospitalPopupTitle: '',
        hospitalPopupMetaText: '',
        hospitalPopupForm: createEmptyHospitalPopupForm(),
        activeHospitalItemId: '',
        isSavingHospitalPopup: false
      }
    });
  },

  updateHospitalPopupField(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    const current = this.data.hospitalPopupForm || {};
    this.setData({
      hospitalPopupForm: Object.assign({}, current, {
        [field]: e.detail.value
      })
    });
  },

  onHospitalPopupPickerChange(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    const index = Number(e.detail.value || 0);
    const value = resolvePickerOptionValue(OTHER_DEPARTMENT_OPTIONS, index);
    const current = this.data.hospitalPopupForm || {};
    this.setData({
      hospitalPopupForm: Object.assign({}, current, {
        [field]: value
      })
    });
  },

  async submitHospitalPopup() {
    if (this.data.hospitalPopupReadonly || this.data.hospitalPopupMode === 'view') {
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

    if (type === 'third' && !companyName && !engineer) {
      wx.showToast({ title: '公司名称或销售/工程师至少填写一项', icon: 'none' });
      return;
    }
    if (type === 'purchase' && !product && !budget) {
      wx.showToast({ title: '采购产品或预算至少填写一项', icon: 'none' });
      return;
    }
    if (type === 'department' && !departmentName && !departmentDetail) {
      wx.showToast({ title: '科室名称或科室情况至少填写一项', icon: 'none' });
      return;
    }

    let endpoint = '';
    let payload = {
      visitPlanId: this.data.visitPlanId,
      refNo: this.data.refNo
    };
    if (type === 'third') {
      endpoint = SAVE_THIRD_ENDPOINT;
      payload.thirdCompanyId = normalizeString(form.thirdCompanyId);
      payload.companyName = companyName;
      payload.engineer = engineer;
      payload.detail = preserveField(form, 'detail', this._hospitalPopupSource);
      payload.plan = preserveField(form, 'plan', this._hospitalPopupSource);
    } else if (type === 'purchase') {
      endpoint = SAVE_PURCHASE_ENDPOINT;
      payload.purchasePlanId = normalizeString(form.purchasePlanId);
      payload.product = product;
      payload.budget = budget;
      payload.memo = preserveField(form, 'memo', this._hospitalPopupSource);
    } else {
      endpoint = SAVE_DEPARTMENT_ENDPOINT;
      payload.otherDepartmentId = normalizeString(form.otherDepartmentId);
      payload.departmentName = departmentName;
      payload.detail = preserveField(form, 'detail', this._hospitalPopupSource);
    }

    if (!(await this.confirmSave('isSavingHospitalPopup', this.data.hospitalPopupLoaded && this.data.isHospitalPopupVisible))) return;
    this.setData({ isSavingHospitalPopup: true });
    try {
      const result = await this.requestApi(endpoint, payload);
      if (!result || result.success === false) {
        this.handleRequestFailure(result, '保存医院信息失败');
        return;
      }
      const successText = type === 'third'
        ? TEXTS.thirdSaved
        : (type === 'purchase' ? TEXTS.purchaseSaved : TEXTS.departmentSaved);
      wx.showToast({ title: result.msg || successText, icon: 'none' });
      if ((result.msg || '').indexOf('所有值未修改') >= 0) {
        return;
      }
      this.closeHospitalPopup({ force: true });
      await this.loadHospitalPanels(this.data.detail);
    } finally {
      this.setData({ isSavingHospitalPopup: false });
    }
  },

  noop() {},

  goBack() {
    if (getCurrentPages().length > 1) {
      wx.navigateBack({ delta: 1 });
      return;
    }
    wx.reLaunch({ url: '/pages/Home/Home' });
  },

  // 系统返回/侧滑：顶层遮罩优先关闭
  getOpenOverlayClosers: function () {
    var list = [];
    var self = this;
    if (self.data.isHospitalPopupVisible && typeof self.closeHospitalPopup === 'function') {
      list.push(function () { self.closeHospitalPopup(); });
    }
    if (self.data.fpSheetVisible && typeof self.closeFpSheet === 'function') {
      list.push(function () { self.closeFpSheet(); });
    }
    if (self.data.deviceSheetVisible && typeof self.closeDeviceSheet === 'function') {
      list.push(function () { self.closeDeviceSheet(); });
    }
    if (self.data.personSheetVisible && typeof self.closePersonSheet === 'function') {
      list.push(function () { self.closePersonSheet(); });
    }
    if (self.data.dispatchSheetVisible && typeof self.closeDispatchSheet === 'function') {
      list.push(function () { self.closeDispatchSheet(); });
    }
    return list;
  },

}, {"title":"VisitPlanDetail","customNavigation":true}));
