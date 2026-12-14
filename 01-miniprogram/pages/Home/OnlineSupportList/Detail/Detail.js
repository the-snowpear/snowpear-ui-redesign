const auth = require('../../../../utils/auth');
const {
  DEFAULT_EMPTY_TEXT,
  decodeRouteValue,
  formatFieldValue,
  getNavLayout,
  normalizeString,
  requestQuickApplyApi
} = require('../../../Apply/quickapply/common');
const { buildVisibleMotionItems, runListMotionUpdate } = require('../../../../utils/list-motion');

const LIST_PAGE = '/pages/Home/OnlineSupportList/OnlineSupportList';
const PAGE_ENDPOINT = '/api/HomeDashboard/GetOnlineSupportDetailPageData';
const FAULT_TYPES_ENDPOINT = '/api/HomeDashboard/GetOnlineSupportFaultTypeOptions';
const DEFAULTS_ENDPOINT = '/api/HomeDashboard/GetOnlineSupportAcceptDefaults';
const SAVE_ENDPOINT = '/api/HomeDashboard/SaveOnlineSupportDetail';
const REPORT_DETAIL_PAGE = '/pages/Home/BlackboardPending/ReportDetail/ReportDetail';

const ENTER_DELAY_MS = 80;
const TAB_TRANSITION_MS = 160;
const TAB_DETAIL = 'detail';
const TAB_ONLINE = 'online';
const TAB_DISPATCH = 'dispatch';

const PICKER_PLACEHOLDER = '请选择';
const FAULT_CLASS_LABELS = [PICKER_PLACEHOLDER, 'A,停机', 'B,影响某些功能的故障', 'C,不影响使用的小故障', 'D,设备正常'];
const FAULT_CLASS_VALUES = ['', 'A', 'B', 'C', 'D'];
const CASE_PROPERTY_OPTIONS = ['请选择', '一般案件', '重要客户', '疑难案件'];
const FAULT_PROPERTY_OPTIONS = ['请选择', '新故障', '老故障'];
const RESULT_OPTIONS = ['请选择', '提交区域处理', '在线已解决', '购买部品', '在线确认中', '用户要求点检', '已受付'];
const DISPATCH_FILTERS = [
  { key: 'repair', label: '维修', checked: true },
  { key: 'maintenance', label: '点检', checked: true },
  { key: 'install', label: '安装', checked: true },
  { key: 'visit', label: '巡访', checked: true },
  { key: 'other', label: '其他', checked: true }
];

const TEXTS = {
  reportDetailOpenFailed: '打开报告查看失败，请稍后重试',
  pageTitle: '\u5728\u7ebf\u53d7\u4ed8\u8be6\u60c5',
  backAction: '\u8fd4\u56de',
  savingText: '\u4fdd\u5b58\u4e2d...',
  emptyTitle: '\u672a\u67e5\u5230\u5728\u7ebf\u53d7\u4ed8\u8be6\u60c5',
  emptySubtitle: '\u8bf7\u8fd4\u56de\u5217\u8868\u540e\u91cd\u65b0\u9009\u62e9',
  loadFailed: '\u52a0\u8f7d\u8be6\u60c5\u5931\u8d25',
  saveFailed: '\u4fdd\u5b58\u5931\u8d25',
  saveSuccess: '\u4fdd\u5b58\u6210\u529f',
  bindRequired: '\u8bf7\u5148\u7ed1\u5b9a\u5458\u5de5\u8d26\u53f7',
  detailTab: '\u53d7\u4ed8\u4fe1\u606f',
  onlineTab: '\u5728\u7ebf\u5c65\u5386',
  dispatchTab: '\u6d3e\u5de5\u5c65\u5386',
  acceptTitle: '\u53d7\u4ed8\u5904\u7406',
  deviceTitle: '\u8bbe\u5907\u4fe1\u606f',
  onlineHistoryTitle: '\u5728\u7ebf\u5c65\u5386',
  dispatchHistoryTitle: '\u6d3e\u5de5\u5c65\u5386',
  historyEmpty: '\u6682\u65e0\u8bb0\u5f55',
  selectPlaceholder: '\u8bf7\u9009\u62e9',
  defaultAction: '\u83b7\u53d6\u9ed8\u8ba4\u503c',
  saveAction: '\u4fdd\u5b58',
  visitDetailOpenFailed: '\u6253\u5f00\u5de1\u8bbf\u8be6\u60c5\u5931\u8d25',
  requiredFaultClass: '\u8bf7\u9009\u62e9\u6545\u969c\u7ea7\u522b',
  requiredFaultDate: '\u8bf7\u8f93\u5165\u6545\u969c\u53d1\u751f\u65e5\u671f',
  requiredFaultTypeBig: '\u8bf7\u9009\u62e9\u6216\u8f93\u5165\u6545\u969c\u5927\u7c7b',
  requiredFaultTypeSmall: '\u8bf7\u9009\u62e9\u6216\u8f93\u5165\u6545\u969c\u5c0f\u7c7b',
  requiredFaultDescribe: '\u8bf7\u8f93\u5165\u6545\u969c\u63cf\u8ff0',
  requiredExpertAdvice: '\u8bf7\u8f93\u5165\u4e13\u5bb6\u5efa\u8bae',
  requiredCaseProperties: '\u8bf7\u9009\u62e9\u6848\u4ef6\u5c5e\u6027',
  requiredFaultProperties: '\u8bf7\u9009\u62e9\u6545\u969c\u6027\u8d28',
  requiredFaultOriRefNo: '请选择残件母号',
  requiredResult: '\u8bf7\u9009\u62e9\u5904\u7406\u7ed3\u679c',
  requiredExpertWorkhours: '\u8bf7\u8f93\u5165\u4e13\u5bb6\u5de5\u65f6',
  faultClassLabel: '\u6545\u969c\u7ea7\u522b',
  faultDateLabel: '\u6545\u969c\u53d1\u751f\u65e5\u671f',
  faultTypeLabel: '\u6545\u969c\u5927\u7c7b',
  faultSubTypeLabel: '\u6545\u969c\u5c0f\u7c7b',
  faultTypePlaceholder: '\u8bf7\u8f93\u5165\u6545\u969c\u5927\u7c7b',
  faultSubTypePlaceholder: '\u8bf7\u8f93\u5165\u6545\u969c\u5c0f\u7c7b',
  faultDescriptionLabel: '\u6545\u969c\u63cf\u8ff0',
  faultDescriptionPlaceholder: '\u8bf7\u8f93\u5165\u6545\u969c\u63cf\u8ff0',
  expertAdviceLabel: '\u4e13\u5bb6\u5efa\u8bae',
  expertAdvicePlaceholder: '\u8bf7\u8f93\u5165\u4e13\u5bb6\u5efa\u8bae',
  casePropertyLabel: '\u6848\u4ef6\u5c5e\u6027',
  faultPropertyLabel: '\u6545\u969c\u6027\u8d28',
  originalRefNoLabel: '残件母号',
  standardHoursLabel: '\u6807\u51c6\u5de5\u65f6',
  expertHoursLabel: '\u4e13\u5bb6\u5de5\u65f6',
  expertHoursPlaceholder: '\u8bf7\u8f93\u5165\u4e13\u5bb6\u5de5\u65f6',
  resultLabel: '\u5904\u7406\u7ed3\u679c',
  remarksLabel: '\u5907\u6ce8',
  remarksPlaceholder: '\u8bf7\u8f93\u5165\u5907\u6ce8',
  onlinePrefix: '\u5728\u7ebf',
  timePrefix: '\u65f6\u95f4',
  travelPrefix: '\u65c5\u9014',
  resultPrefix: '\u7ed3\u679c',
  descriptionPrefix: '\u63cf\u8ff0',
};

function createEmptyAcceptForm() {
  return {
    faultClass: '',
    faultDate: '',
    faultTypeBig: '',
    faultTypeSmall: '',
    faultDescribe: '',
    expertAdvice: '',
    caseProperties: '',
    faultProperties: '',
    result: '',
    faultOriRefNo: '',
    standardWorkhours: '',
    expertWorkhours: '',
    remarks: ''
  };
}


function buildTabs(onlineCount, dispatchCount) {
  return [
    { key: TAB_DETAIL, label: TEXTS.detailTab, count: 0 },
    { key: TAB_ONLINE, label: TEXTS.onlineTab, count: Number(onlineCount) || 0 },
    { key: TAB_DISPATCH, label: TEXTS.dispatchTab, count: Number(dispatchCount) || 0 }
  ];
}

function getSolvedStatusTone(solvedStatus) {
  const statusText = normalizeString(solvedStatus);
  if (statusText.indexOf('\u5df2') >= 0) {
    return 'done';
  }
  if (statusText.indexOf('\u4e2d') >= 0) {
    return 'progress';
  }
  if (statusText.indexOf('\u672a') >= 0) {
    return 'warning';
  }
  return 'plain';
}

function isOldFault(value) {
  return normalizeString(value) === '\u8001\u6545\u969c';
}

function pickDetailRawValue(raw, formatted) {
  const normalizedRaw = normalizeString(raw);
  if (normalizedRaw) return normalizedRaw;
  const normalizedFormatted = normalizeString(formatted);
  return normalizedFormatted === normalizeString(DEFAULT_EMPTY_TEXT) ? '' : normalizedFormatted;
}

function getSaveValidationError(form) {
  if (!normalizeString(form.faultClass)) return TEXTS.requiredFaultClass;
  if (!normalizeString(form.faultDate)) return TEXTS.requiredFaultDate;
  if (!normalizeString(form.faultTypeBig)) return TEXTS.requiredFaultTypeBig;
  if (!normalizeString(form.faultTypeSmall)) return TEXTS.requiredFaultTypeSmall;
  if (!normalizeString(form.faultDescribe)) return TEXTS.requiredFaultDescribe;
  if (!normalizeString(form.expertAdvice)) return TEXTS.requiredExpertAdvice;
  if (!normalizeString(form.caseProperties)) return TEXTS.requiredCaseProperties;
  if (!normalizeString(form.faultProperties)) return TEXTS.requiredFaultProperties;
  if (isOldFault(form.faultProperties) && !normalizeString(form.faultOriRefNo)) return TEXTS.requiredFaultOriRefNo;
  if (!normalizeString(form.result)) return TEXTS.requiredResult;
  if (!normalizeString(form.expertWorkhours)) return TEXTS.requiredExpertWorkhours;
  return '';
}

function findOptionIndex(options, value, labels) {
  const target = normalizeString(value);
  const list = Array.isArray(options) ? options : [];
  const labelList = Array.isArray(labels) ? labels : [];
  const index = list.findIndex((item, itemIndex) => {
    const optionValue = normalizeString(item);
    const optionLabel = normalizeString(labelList[itemIndex]);
    return optionValue === target || optionLabel === target;
  });
  return index >= 0 ? index : 0;
}

function mapOptionLabels(list) {
  return (Array.isArray(list) ? list : []).map((item) => formatFieldValue(item.label || item.value || item, ''));
}

function mapOptionValues(list) {
  return (Array.isArray(list) ? list : []).map((item) => normalizeString(item.value || item.label || item));
}

function buildPickerOptions(list, selectedValue, fallbackValue) {
  const labels = mapOptionLabels(list);
  const values = mapOptionValues(list);
  const pairs = [];
  values.forEach((value, index) => {
    const normalizedValue = normalizeString(value);
    if (!normalizedValue) return;
    if (pairs.some((item) => normalizeString(item.value) === normalizedValue)) return;
    pairs.push({ value: normalizedValue, label: normalizeString(labels[index]) || normalizedValue });
  });

  // 旧网页会把当前值先塞回下拉框，避免已有值不在预设表时丢失对应关系。
  [selectedValue].forEach((value) => {
    const normalizedValue = normalizeString(value);
    if (normalizedValue && !pairs.some((item) => normalizeString(item.value) === normalizedValue)) {
      pairs.push({ value: normalizedValue, label: normalizedValue });
    }
  });
  const normalizedFallback = normalizeString(fallbackValue);
  const normalizedSelected = normalizeString(selectedValue);
  if (normalizedFallback && (pairs.length === 0 || normalizedSelected === normalizedFallback) && !pairs.some((item) => normalizeString(item.value) === normalizedFallback)) {
    pairs.push({ value: normalizedFallback, label: normalizedFallback });
  }

  return {
    labels: [PICKER_PLACEHOLDER].concat(pairs.map((item) => item.label)),
    values: [''].concat(pairs.map((item) => item.value))
  };
}

function buildDetailRows(detail) {
  const rows = [
    ['\u533a\u57df', detail.area],
    ['\u7701\u4efd', detail.region],
    ['\u57ce\u5e02', detail.city],
    ['维修类型', detail.serviceType],
    ['BU', detail.bu],
    ['\u5382\u5bb6', detail.producer],
    ['\u5382\u5bb6\u5206\u7c7b', detail.producerCategory],
    ['\u5382\u5bb6\u7f16\u53f7', detail.producerNo],
    ['\u62a5\u4fee\u6765\u6e90', detail.repairSource],
    ['SWO', detail.swo],
    ['派单日期', detail.swoDate],
    ['\u53d7\u4ed8\u65f6\u95f4', detail.receiveTime],
    ['\u53d7\u4ed8\u4eba', detail.receivePerson],
    ['\u53d7\u4ed8\u4e13\u5bb6', detail.receiveExpert],
    ['\u62a5\u4fee\u5de5\u7a0b\u5e08', detail.reporterEngineer],
    ['\u8d1f\u8d23\u4eba', detail.personInCharge],
    ['\u4e1a\u52a1\u5458', detail.salesName],
    ['\u8054\u7cfb\u4eba', detail.contactName],
    ['\u8054\u7cfb\u4eba\u804c\u52a1', detail.contactDuty],
    ['\u8054\u7cfb\u7535\u8bdd', detail.contactPhone],
    ['OriRefNo', detail.oriRefNo],
    ['\u5907\u6ce8', detail.remarks]
  ];

  return rows
    .map((item) => ({ label: item[0], value: formatFieldValue(item[1]), multiline: formatFieldValue(item[1]).indexOf('\n') >= 0 }))
    .filter((item) => item.value !== DEFAULT_EMPTY_TEXT);
}

function normalizeDetail(source) {
  const item = source || {};
  return {
    ccNo: normalizeString(item.ccNo || item.CcNo),
    refNo: normalizeString(item.refNo || item.RefNo),
    oriRefNo: normalizeString(item.oriRefNo || item.OriRefNo),
    customerName: formatFieldValue(item.customerName || item.CustomerName),
    apparatusModel: formatFieldValue(item.apparatusModel || item.ApparatusModel),
    apparatusId: normalizeString(item.apparatusId || item.ApparatusId),
    name: formatFieldValue(item.name || item.Name),
    area: formatFieldValue(item.area || item.Area),
    areaRaw: normalizeString(item.area || item.Area),
    region: formatFieldValue(item.region || item.Region),
    regionRaw: normalizeString(item.region || item.Region),
    city: formatFieldValue(item.city || item.City),
    bu: formatFieldValue(item.bu || item.Bu),
    producer: formatFieldValue(item.producer || item.Producer),
    producerCategory: formatFieldValue(item.producerCategory || item.ProducerCategory),
    producerNo: formatFieldValue(item.producerNo || item.ProducerNo),
    serviceType: formatFieldValue(item.serviceType || item.ServiceType),
    serviceTypeRaw: normalizeString(item.serviceType || item.ServiceType),
    repairSource: formatFieldValue(item.repairSource || item.RepairSource),
    swo: formatFieldValue(item.swo || item.Swo),
    swoDate: formatFieldValue(item.swoDate || item.SwoDate),
    receiveTime: formatFieldValue(item.receiveTime || item.ReceiveTime),
    receivePerson: formatFieldValue(item.receivePerson || item.ReceivePerson),
    receiveExpert: formatFieldValue(item.receiveExpert || item.ReceiveExpert),
    reporterEngineer: formatFieldValue(item.reporterEngineer || item.ReporterEngineer),
    personInCharge: formatFieldValue(item.personInCharge || item.PersonInCharge),
    salesName: formatFieldValue(item.salesName || item.SalesName),
    contactName: formatFieldValue(item.contactName || item.ContactName),
    contactDuty: formatFieldValue(item.contactDuty || item.ContactDuty),
    contactPhone: formatFieldValue(item.contactPhone || item.ContactPhone),
    remarks: formatFieldValue(item.remarks || item.Remarks),
    solvedStatus: formatFieldValue(item.solvedStatus || item.SolvedStatus),
    dispatchDate: formatFieldValue(item.dispatchDate || item.DispatchDate, ''),
    dispatchedText: formatFieldValue(item.dispatchedText || item.DispatchedText, ''),
    canSave: item.canSave !== false,
    canUseDefaultValues: item.canUseDefaultValues !== false
  };
}

function normalizeAcceptForm(source) {
  const item = source || {};
  return {
    faultClass: normalizeString(item.faultClass || item.FaultClass),
    faultDate: normalizeString(item.faultDate || item.FaultDate),
    faultTypeBig: normalizeString(item.faultTypeBig || item.FaultTypeBig),
    faultTypeSmall: normalizeString(item.faultTypeSmall || item.FaultTypeSmall),
    faultDescribe: normalizeString(item.faultDescribe || item.FaultDescribe),
    expertAdvice: normalizeString(item.expertAdvice || item.ExpertAdvice),
    caseProperties: normalizeString(item.caseProperties || item.CaseProperties) || '一般案件',
    faultProperties: normalizeString(item.faultProperties || item.FaultProperties),
    result: normalizeString(item.result || item.Result),
    faultOriRefNo: normalizeString(item.faultOriRefNo || item.FaultOriRefNo),
    standardWorkhours: normalizeString(item.standardWorkhours || item.StandardWorkhours),
    expertWorkhours: normalizeString(item.expertWorkhours || item.ExpertWorkhours),
    remarks: normalizeString(item.remarks || item.Remarks)
  };
}

function normalizeOnlineHistoryItem(item, index) {
  const solvedStatus = formatFieldValue(item.solvedStatus || item.SolvedStatus);
  return {
    id: normalizeString(item.id || item.Id || `online-${index + 1}`),
    ccNo: normalizeString(item.ccNo || item.CcNo),
    refNo: normalizeString(item.refNo || item.RefNo),
    solvedStatus,
    receiveTime: formatFieldValue(item.receiveTime || item.ReceiveTime),
    workerName: formatFieldValue(item.workerName || item.WorkerName),
    resultText: formatFieldValue(item.resultText || item.ResultText),
    tone: getSolvedStatusTone(solvedStatus)
  };
}

function normalizeDispatchHistoryItem(item, index) {
  const solvedStatus = formatFieldValue(item.solvedStatus || item.SolvedStatus);
  return {
    id: normalizeString(item.id || item.Id || `dispatch-${index + 1}`),
    refNo: normalizeString(item.refNo || item.RefNo),
    rawRefNo: normalizeString(item.rawRefNo || item.RawRefNo || item.refNo || item.RefNo),
    visitPlanId: normalizeString(item.visitPlanId || item.VisitPlanId),
    typeCode: normalizeString(item.typeCode || item.TypeCode),
    dispatchType: normalizeString(item.dispatchType || item.DispatchType),
    requesterBy: formatFieldValue(item.requesterBy || item.RequesterBy),
    dispatchDate: formatFieldValue(item.dispatchDate || item.DispatchDate),
    solvedDate: formatFieldValue(item.solvedDate || item.SolvedDate),
    startDate: formatFieldValue(item.startDate || item.StartDate),
    endDate: formatFieldValue(item.endDate || item.EndDate),
    technicalCloseDate: formatFieldValue(item.technicalCloseDate || item.TechnicalCloseDate),
    resultText: formatFieldValue(item.resultText || item.ResultText),
    description: formatFieldValue(item.description || item.Description),
    solvedStatus,
    tone: getSolvedStatusTone(solvedStatus)
  };
}


// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../../utils/page-auth');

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
    hasLoaded: false,
    ccNo: '',
    detail: null,
    detailRows: [],
    acceptForm: createEmptyAcceptForm(),
    activeTab: TAB_DETAIL,
    activeTabIndex: 0,
    tabContentVisible: true,
    onlineHistory: [],
    dispatchHistory: [],
    filteredDispatchHistory: [],
    dispatchFilters: DISPATCH_FILTERS,
    faultClassOptions: FAULT_CLASS_LABELS,
    casePropertyOptions: CASE_PROPERTY_OPTIONS,
    faultPropertyOptions: FAULT_PROPERTY_OPTIONS,
    resultOptions: RESULT_OPTIONS,
    faultTypeBigLabels: ['Others'],
    faultTypeBigValues: ['Others'],
    faultTypeSmallLabels: ['Others'],
    faultTypeSmallValues: ['Others'],
    faultOriRefNoLabels: [],
    faultOriRefNoValues: [],
    faultClassIndex: 0,
    casePropertyIndex: 0,
    faultPropertyIndex: 0,
    resultIndex: 0,
    faultTypeBigIndex: 0,
    faultTypeSmallIndex: 0,
    faultOriRefNoIndex: 0,
    useFaultTypePicker: true,
    showFaultOriRefNo: false,
  },

  onLoad(options) {
    this.syncNavLayout();
    const ccNo = decodeRouteValue(options && options.ccNo);
    this.setData({ ccNo });
    if (!ccNo) {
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
    this._faultOptionsSeq = (this._faultOptionsSeq || 0) + 1;
    clearTimeout(this._saveBackTimer);
    clearTimeout(this._enterTimer);
    clearTimeout(this._tabTimer);
    if (this._dispatchFilterTimer) {
      clearTimeout(this._dispatchFilterTimer);
      this._dispatchFilterTimer = null;
    }
  },

  syncNavLayout() {
    const navLayout = getNavLayout();
    const nextData = {};
    ['topNavShellStyle', 'topNavRowStyle', 'topNavSideStyle', 'topNavTitleWrapStyle', 'topNavPlaceholderStyle'].forEach((key) => {
      if (this.data[key] !== navLayout[key]) nextData[key] = navLayout[key];
    });
    if (Object.keys(nextData).length) this.setData(nextData);
  },

  triggerContentEnter() {
    clearTimeout(this._enterTimer);
    this.setData({ isEntered: false });
    this._enterTimer = setTimeout(() => this.setData({ isEntered: true }), ENTER_DELAY_MS);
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
    const ccNo = normalizeString(this.data.ccNo);
    this.setData({ isLoading: true });
    try {
      const result = await requestQuickApplyApi(PAGE_ENDPOINT, { ccNo });
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.loadFailed);
        this.setData({ hasLoaded: true });
        return;
      }
      this.applyPageData(result.data || {});
      this.setData({ hasLoaded: true });
      this.triggerContentEnter();
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.loadFailed, icon: 'none' });
      this.setData({ hasLoaded: true });
    } finally {
      this.setData({ isLoading: false });
    }
  },

  applyPageData(payload) {
    const detail = normalizeDetail(payload.detail || payload.Detail || {});
    const acceptForm = normalizeAcceptForm(payload.acceptForm || payload.AcceptForm || {});
    const faultTypeOptions = payload.faultTypeOptions || payload.FaultTypeOptions || {};
    const onlineHistory = (payload.onlineHistory || payload.OnlineHistory || []).map(normalizeOnlineHistoryItem);
    const dispatchHistory = (payload.dispatchHistory || payload.DispatchHistory || []).map(normalizeDispatchHistoryItem);
    const faultTypeBigOptions = buildPickerOptions(faultTypeOptions.bigOptions || faultTypeOptions.BigOptions || [], acceptForm.faultTypeBig);
    const faultTypeSmallOptions = buildPickerOptions(faultTypeOptions.smallOptions || faultTypeOptions.SmallOptions || [], acceptForm.faultTypeSmall);
    const originalRefOptions = buildPickerOptions(faultTypeOptions.faultOriRefNoOptions || faultTypeOptions.FaultOriRefNoOptions || [], acceptForm.faultOriRefNo);
    const filteredDispatchHistory = this.filterDispatchHistory(dispatchHistory, this.data.dispatchFilters);

    this.setData({
      detail,
      detailRows: buildDetailRows(detail),
      acceptForm,
      onlineHistory,
      dispatchHistory,
      filteredDispatchHistory: buildVisibleMotionItems(filteredDispatchHistory),
      useFaultTypePicker: (faultTypeOptions.usePicker ?? faultTypeOptions.UsePicker) !== false,
      showFaultOriRefNo: isOldFault(acceptForm.faultProperties),
      tabs: buildTabs(onlineHistory.length, filteredDispatchHistory.length),
      faultTypeBigLabels: faultTypeBigOptions.labels,
      faultTypeBigValues: faultTypeBigOptions.values,
      faultTypeSmallLabels: faultTypeSmallOptions.labels,
      faultTypeSmallValues: faultTypeSmallOptions.values,
      faultOriRefNoLabels: originalRefOptions.labels,
      faultOriRefNoValues: originalRefOptions.values,
      faultClassIndex: findOptionIndex(FAULT_CLASS_VALUES, acceptForm.faultClass, FAULT_CLASS_LABELS),
      casePropertyIndex: findOptionIndex(CASE_PROPERTY_OPTIONS, acceptForm.caseProperties),
      faultPropertyIndex: findOptionIndex(FAULT_PROPERTY_OPTIONS, acceptForm.faultProperties),
      resultIndex: findOptionIndex(RESULT_OPTIONS, acceptForm.result),
      faultTypeBigIndex: findOptionIndex(faultTypeBigOptions.values, acceptForm.faultTypeBig, faultTypeBigOptions.labels),
      faultTypeSmallIndex: findOptionIndex(faultTypeSmallOptions.values, acceptForm.faultTypeSmall, faultTypeSmallOptions.labels),
      faultOriRefNoIndex: findOptionIndex(originalRefOptions.values, acceptForm.faultOriRefNo)
    });
  },

  filterDispatchHistory(list, filters) {
    const enabled = (filters || []).filter((item) => item.checked).map((item) => item.key);
    return (list || []).filter((item) => enabled.indexOf(item.dispatchType) >= 0);
  },

  onTabTap(e) {
    const key = normalizeString(e.currentTarget.dataset.key);
    if (!key || key === this.data.activeTab) return;
    const index = [TAB_DETAIL, TAB_ONLINE, TAB_DISPATCH].indexOf(key);
    this.setData({ activeTabIndex: index, tabContentVisible: false });
    clearTimeout(this._tabTimer);
    this._tabTimer = setTimeout(() => this.setData({ activeTab: key, tabContentVisible: true }), TAB_TRANSITION_MS);
  },

  onFaultClassChange(e) { this.updatePickerValue('faultClass', FAULT_CLASS_VALUES, Number(e.detail.value), 'faultClassIndex'); },
  onCasePropertyChange(e) { this.updatePickerValue('caseProperties', CASE_PROPERTY_OPTIONS, Number(e.detail.value), 'casePropertyIndex'); },
  onFaultPropertyChange(e) {
    this.updatePickerValue('faultProperties', FAULT_PROPERTY_OPTIONS, Number(e.detail.value), 'faultPropertyIndex');
    const value = FAULT_PROPERTY_OPTIONS[Number(e.detail.value)] || '';
    this.setData({ showFaultOriRefNo: isOldFault(value) });
  },
  onResultChange(e) { this.updatePickerValue('result', RESULT_OPTIONS, Number(e.detail.value), 'resultIndex'); },

  async onFaultTypeBigChange(e) {
    this._faultOptionsSeq = (this._faultOptionsSeq || 0) + 1;
    const index = Number(e.detail.value);
    const value = this.data.faultTypeBigValues[index] || '';
    this.setData({ faultTypeBigIndex: index, 'acceptForm.faultTypeBig': value, 'acceptForm.faultTypeSmall': '', faultTypeSmallIndex: 0 });
    if (value) await this.loadFaultTypeOptions(value, '');
  },

  async onFaultTypeSmallChange(e) {
    this._faultOptionsSeq = (this._faultOptionsSeq || 0) + 1;
    const index = Number(e.detail.value);
    const value = this.data.faultTypeSmallValues[index] || '';
    this.setData({ faultTypeSmallIndex: index, 'acceptForm.faultTypeSmall': value });
    if (this.data.acceptForm.faultTypeBig && value) {
      await this.loadFaultTypeOptions(this.data.acceptForm.faultTypeBig, value);
    }
  },

  onFaultOriRefNoChange(e) {
    const index = Number(e.detail.value);
    this.setData({ faultOriRefNoIndex: index, 'acceptForm.faultOriRefNo': this.data.faultOriRefNoValues[index] || '' });
  },

  updatePickerValue(field, options, index, indexField) {
    const value = options[index] || '';
    this.setData({ [indexField]: index, [`acceptForm.${field}`]: value === PICKER_PLACEHOLDER ? '' : value });
  },

  onDateChange(e) {
    this.setData({ 'acceptForm.faultDate': e.detail.value || '' });
  },

  onInput(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) return;
    this.setData({ [`acceptForm.${field}`]: e.detail.value || '' });
  },

  async loadFaultTypeOptions(faultTypeBig, faultTypeSmall) {
    const requestSeq = this._faultOptionsSeq = (this._faultOptionsSeq || 0) + 1;
    const ccNo = this.data.ccNo;
    try {
      const result = await requestQuickApplyApi(FAULT_TYPES_ENDPOINT, { ccNo, faultTypeBig, faultTypeSmall });
      if (this._disposed || requestSeq !== this._faultOptionsSeq || ccNo !== this.data.ccNo) return;
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.loadFailed);
        return;
      }
      const data = result.data || {};
      const bigOptions = buildPickerOptions(data.bigOptions || data.BigOptions || [], faultTypeBig);
      const smallOptions = buildPickerOptions(data.smallOptions || data.SmallOptions || [], faultTypeSmall);
      const originalRefOptions = buildPickerOptions(data.faultOriRefNoOptions || data.FaultOriRefNoOptions || [], this.data.acceptForm.faultOriRefNo);
      const patch = {
        useFaultTypePicker: (data.usePicker ?? data.UsePicker) !== false,
        faultTypeBigLabels: bigOptions.labels, faultTypeBigValues: bigOptions.values,
        faultTypeSmallLabels: smallOptions.labels, faultTypeSmallValues: smallOptions.values,
        faultOriRefNoLabels: originalRefOptions.labels, faultOriRefNoValues: originalRefOptions.values,
        faultOriRefNoIndex: findOptionIndex(originalRefOptions.values, this.data.acceptForm.faultOriRefNo),
        faultTypeBigIndex: findOptionIndex(bigOptions.values, faultTypeBig, bigOptions.labels),
        faultTypeSmallIndex: findOptionIndex(smallOptions.values, faultTypeSmall, smallOptions.labels)
      };
      if (data.hasStandardWorkhours ?? data.HasStandardWorkhours) {
        patch['acceptForm.standardWorkhours'] = normalizeString(data.standardWorkhours ?? data.StandardWorkhours);
      }
      this.setData(patch);
    } catch (error) {
      if (!this._disposed && requestSeq === this._faultOptionsSeq && !error.discarded) {
        wx.showToast({ title: error.message || TEXTS.loadFailed, icon: 'none' });
      }
    }
  },

  async useDefaultValues() {
    if (!this.data.detail || !this.data.detail.canUseDefaultValues || !this.data.detail.canSave) return;
    const ccNo = this.data.ccNo;
    try {
      const result = await requestQuickApplyApi(DEFAULTS_ENDPOINT, { ccNo });
      if (this._disposed || ccNo !== this.data.ccNo) return;
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.loadFailed);
        return;
      }
      const defaults = normalizeAcceptForm(result.data || {});
      const acceptForm = Object.assign({}, this.data.acceptForm);
      // 复制旧 sumbitforarea 的赋值集合；保留已填工时、备注及母号。
      ['faultClass', 'faultDate', 'faultDescribe', 'expertAdvice', 'caseProperties', 'faultProperties', 'result'].forEach((key) => {
        acceptForm[key] = defaults[key];
      });
      if (this.data.useFaultTypePicker) {
        acceptForm.faultTypeBig = defaults.faultTypeBig;
        acceptForm.faultTypeSmall = defaults.faultTypeSmall;
      }
      const defaultOptions = buildPickerOptions([{ value: 'OTHERS', label: 'Others' }], 'OTHERS');
      this._faultOptionsSeq = (this._faultOptionsSeq || 0) + 1;
      const patch = {
        acceptForm,
        faultClassIndex: findOptionIndex(FAULT_CLASS_VALUES, acceptForm.faultClass, FAULT_CLASS_LABELS),
        casePropertyIndex: findOptionIndex(CASE_PROPERTY_OPTIONS, acceptForm.caseProperties),
        faultPropertyIndex: findOptionIndex(FAULT_PROPERTY_OPTIONS, acceptForm.faultProperties),
        resultIndex: findOptionIndex(RESULT_OPTIONS, acceptForm.result),
        showFaultOriRefNo: isOldFault(acceptForm.faultProperties)
      };
      if (this.data.useFaultTypePicker) {
        Object.assign(patch, {
          faultTypeBigLabels: defaultOptions.labels, faultTypeBigValues: defaultOptions.values,
          faultTypeSmallLabels: defaultOptions.labels, faultTypeSmallValues: defaultOptions.values,
          faultTypeBigIndex: 1, faultTypeSmallIndex: 1
        });
      }
      this.setData(patch);
    } catch (error) {
      if (!this._disposed && !error.discarded) wx.showToast({ title: error.message || TEXTS.loadFailed, icon: 'none' });
    }
  },

  async saveDetail() {
    if (this.data.isSaving || this._confirmingSave || this._saveCompleted || this._disposed || this.data.isLoading || !this.data.detail || !this.data.detail.canSave) return;
    if (this.data.detail.ccNo !== this.data.ccNo) return;
    const form = Object.assign({}, this.data.acceptForm);
    const detail = this.data.detail || {};
    const ccNo = detail.ccNo;
    const validationError = getSaveValidationError(form);
    if (validationError) {
      wx.showToast({ title: validationError, icon: 'none' });
      return;
    }
    this._confirmingSave = true;
    const session = auth.captureSessionContext();
    let confirmed = false;
    try {
      confirmed = await new Promise((resolve) => wx.showModal({
        title: '确认', content: '确实要保存吗？', confirmText: '保存', cancelText: '取消',
        success: (result) => resolve(!!result.confirm), fail: () => resolve(false)
      }));
    } finally { this._confirmingSave = false; }
    if (this._disposed || ccNo !== this.data.ccNo || !auth.isCurrentSession(session)) return;
    if (!confirmed) {
      wx.showToast({ title: '已经取消了保存操作', icon: 'none' });
      return;
    }
    this.setData({ isSaving: true });
    try {
      const result = await requestQuickApplyApi(SAVE_ENDPOINT, {
        ccNo,
        area: pickDetailRawValue(detail.areaRaw, detail.area),
        region: pickDetailRawValue(detail.regionRaw, detail.region),
        name: pickDetailRawValue(detail.name, ''),
        customerName: pickDetailRawValue('', detail.customerName),
        apparatusModel: pickDetailRawValue('', detail.apparatusModel),
        serviceType: pickDetailRawValue(detail.serviceTypeRaw, detail.serviceType),
        faultClass: form.faultClass,
        faultDate: form.faultDate,
        faultTypeBig: form.faultTypeBig,
        faultTypeSmall: form.faultTypeSmall,
        faultDescribe: form.faultDescribe,
        expertAdvice: form.expertAdvice,
        caseProperties: form.caseProperties,
        faultProperties: form.faultProperties,
        result: form.result,
        faultOriRefNo: form.faultOriRefNo,
        standardWorkhours: form.standardWorkhours,
        expertWorkhours: form.expertWorkhours,
        remarks: form.remarks
      });
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.saveFailed);
        return;
      }
      this._saveCompleted = true;
      this.markListForRefresh();
      wx.showToast({ title: result.msg || TEXTS.saveSuccess, icon: 'success' });
      this._saveBackTimer = setTimeout(() => this.returnAfterSave(), 500);
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.saveFailed, icon: 'none' });
    } finally {
      this.setData({ isSaving: false });
    }
  },

  openOnlineHistory(e) {
    if (this.data.isSaving || this._confirmingSave || this._saveCompleted) return;
    const ccNo = normalizeString(e.currentTarget.dataset.ccno);
    if (!ccNo || ccNo === this.data.ccNo) return;
    this.setData({ ccNo, isLoading: true, activeTab: TAB_DETAIL, activeTabIndex: 0, tabContentVisible: true });
    this.loadPageData();
  },

  toggleDispatchFilter(e) {
    const key = normalizeString(e.currentTarget.dataset.key);
    const filters = (this.data.dispatchFilters || []).map((item) => item.key === key ? Object.assign({}, item, { checked: !item.checked }) : item);
    const nextItems = this.filterDispatchHistory(this.data.dispatchHistory, filters);
    this.setData({ dispatchFilters: filters, tabs: buildTabs(this.data.onlineHistory.length, nextItems.length) }, () => {
      runListMotionUpdate(this, {
        nextItems,
        visibleKey: 'filteredDispatchHistory',
        timerKey: '_dispatchFilterTimer'
      });
    });
  },

  onDispatchHistoryTap(e) {
    const refNo = normalizeString(e.currentTarget.dataset.refno || e.currentTarget.dataset.rawRefNo);
    const visitPlanId = normalizeString(e.currentTarget.dataset.visitPlanId);
    if (!refNo) return;

    if (/^TQV/.test(refNo)) {
      const query = visitPlanId
        ? `visitPlanId=${encodeURIComponent(visitPlanId)}&refNo=${encodeURIComponent(refNo)}`
        : `refNo=${encodeURIComponent(refNo)}`;
      wx.navigateTo({
        url: `/pages/Home/BlackboardPending/VisitPlanDetail/VisitPlanDetail?${query}`,
        fail: () => wx.showToast({ title: TEXTS.visitDetailOpenFailed, icon: 'none' })
      });
      return;
    }

    // 与小黑板/点检详情的履历入口一致，复用完整报告页，并明确使用查看模式。
    wx.navigateTo({
      url: `${REPORT_DETAIL_PAGE}?refNo=${encodeURIComponent(refNo)}&mode=view`,
      fail: () => wx.showToast({ title: TEXTS.reportDetailOpenFailed, icon: 'none' })
    });
  },


  markListForRefresh() {
    getCurrentPages().forEach((page) => {
      if (page.route === LIST_PAGE.slice(1)) page._onlineSupportNeedsRefresh = true;
    });
  },

  returnAfterSave() {
    if (this._disposed) return;
    const pages = getCurrentPages();
    this.markListForRefresh();
    // 旧 history.go(-2)；直接进入详情等短栈场景退到可用上一层。
    if (pages.length > 1) wx.navigateBack({ delta: Math.min(2, pages.length - 1) });
    else wx.reLaunch({ url: LIST_PAGE });
  },

  goBack() {
    if (getCurrentPages().length > 1) {
      wx.navigateBack({ delta: 1 });
      return;
    }
    wx.reLaunch({ url: LIST_PAGE });
  }
}, {"title":"Detail","customNavigation":true}));
