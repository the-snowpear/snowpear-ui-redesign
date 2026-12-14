const cache = require('../../../utils/cache/index');
const auth = require('../../../utils/auth');
const { buildVisibleMotionItems, runListMotionUpdate } = require('../../../utils/list-motion');
const {
  DEFAULT_EMPTY_TEXT,
  decodeRouteValue,
  formatFieldValue,
  getNavLayout,
  normalizeString,
  requestQuickApplyApi
} = require('../../Apply/quickapply/common');

const DETAIL_ENDPOINT = '/api/HomeDashboard/GetBlackboardMaintainDetail';
const WORKERS_ENDPOINT = '/api/HomeDashboard/GetBlackboardMaintainWorkers';
const SAVE_DISPATCH_ENDPOINT = '/api/HomeDashboard/SaveBlackboardMaintainDispatch';
const TRACK_HISTORY_ENDPOINT = '/api/HomeDashboard/GetBlackboardMaintainTrackHistory';
const SAVE_TRACK_ENDPOINT = '/api/HomeDashboard/SaveBlackboardMaintainTrack';
const TRACK_REFNOS_ENDPOINT = '/api/HomeDashboard/GetBlackboardMaintainTrackRefNos';
const PLAN_HISTORY_ENDPOINT = '/api/HomeDashboard/GetBlackboardMaintainPlanHistory';
const DISPATCH_HISTORY_ENDPOINT = '/api/HomeDashboard/GetBlackboardMaintainDispatchHistory';
const DETAIL_PAGE = '/pages/Dispatch/MaintainDetail/MaintainDetail';
const LIST_PAGE = '/pages/Dispatch/MaintainBrowse/MaintainBrowse';
const VISIT_PLAN_DETAIL_PAGE = '/pages/Home/BlackboardPending/VisitPlanDetail/VisitPlanDetail';
const REPORT_DETAIL_PAGE = '/pages/Home/BlackboardPending/ReportDetail/ReportDetail';
const ENTER_DELAY_MS = 80;
const TAB_TRANSITION_MS = 160;
const TAB_DISPATCH = 'dispatch';
const TAB_TRACK = 'track';
const TAB_PLAN = 'plan';
const TAB_HISTORY = 'history';
const TRACK_TYPE_FOLLOW_REPAIR = '已随维修进行';
const TRACK_TYPE_CHANGE_PLAN = '变更点检时间';
const TRACK_TYPE_ARRIVAL = '到达确认';
const TRACK_TYPE_TECH_CLOSE = '技术关闭';

const HISTORY_FILTERS = [
  { key: 'repair', label: '维修', prefixes: ['TQA', 'TQC', 'TQP', 'TQU', 'TQX'] },
  { key: 'maintenance', label: '点检', prefixes: ['TQD'] },
  { key: 'install', label: '安装', prefixes: ['TQI'] },
  { key: 'visit', label: '巡访', prefixes: ['TQV'] },
  { key: 'other', label: '其它', prefixes: ['TQR'] }
];

const TEXTS = {
  pageTitle: '点检详情',
  backAction: '返回',
  loadingText: '加载中...',
  emptyTitle: '未查到点检详情',
  emptySubtitle: '请返回列表后重新选择',
  loadFailed: '加载点检详情失败',
  bindRequired: '请先绑定员工账号',
  dispatchTab: '派工',
  trackTab: '跟踪',
  planTab: '计划',
  historyTab: '派工履历',
  dispatchFormTitle: '派工处理',
  contractSectionTitle: '合同信息',
  apparatusSectionTitle: '设备信息',
  trackFormTitle: '跟踪处理',
  trackHistoryTitle: '跟踪履历',
  planHistoryTitle: '点检计划',
  dispatchHistoryTitle: '派工履历',
  reportSectionTitle: '报告内容',
  attachmentSectionTitle: '附件',
  reportTitlePrefix: '报告查看',
  reportEmpty: '暂无报告内容',
  noAttachment: '暂无附件',
  trackEmpty: '暂无跟踪记录',
  planEmpty: '暂无点检计划',
  historyEmpty: '暂无派工履历',
  submitAction: '保存',
  closeAction: '关闭',
  dispatchBannerDefault: '未派工',
  workerLabel: '点检工程师',
  dispatchDateLabel: '点检日期',
  manhourLabel: '建议工时',
  standardHourLabel: '标准工时',
  memoLabel: '备注',
  memoPlaceholder: '请输入备注',
  contractNoLabel: '合同号码',
  contractStatusLabel: '合同状态',
  contractTypeLabel: '合同类型',
  pmsLabel: '点检次数',
  beginDateLabel: '合同开始',
  endDateLabel: '合同结束',
  signerLabel: '签定人',
  signDateLabel: '签定日期',
  areaLabel: '区域',
  regionLabel: '省份',
  producerLabel: '厂家',
  buLabel: 'BU',
  apparatusIdLabel: '设备ID',
  seriesNoLabel: '厂家编号',
  personInChargeLabel: '负责人',
  salesLabel: '业务员',
  trackTypeLabel: '问题分类',
  trackTimeLabel: '时间',
  trackInputerLabel: '输入者',
  relatedRefNoLabel: 'RefNo',
  relatedStatusLabel: '解决状态',
  trackRemarkLabel: '备注',
  trackRemarkPlaceholder: '请输入跟踪内容',
  selectPlaceholder: '请选择',
  dispatchSaveSuccess: '派工保存成功',
  dispatchSaveFailed: '派工保存失败',
  trackSaveSuccess: '跟踪保存成功',
  trackSaveFailed: '跟踪保存失败',
  workerRequired: '请选择出差人',
  dispatchDateRequired: '请输入计划出差日期',
  manhourRequired: '请输入建议工时',
  trackTypeRequired: '请选择问题分类',
  trackTypeChanged: '当前点检状态已变更，请重新选择问题分类',
  trackTimeRequired: '请输入时间',
  relatedRefNoRequired: '请选择跟随工单',
  relatedStatusRequired: '请选择解决状态',
  trackRemarkRequired: '请备注跟踪内容',
  openAttachmentFailed: '打开附件失败',
  resultLabel: '结果',
  descriptionLabel: '描述',
  scheduleLabel: '计划',
  historyDispatchLabel: '派工',
  reportFaultTypeLabel: '故障大类',
  reportFaultSubTypeLabel: '故障小类',
  reportModelStatusLabel: '设备状态',
  reportDescriptionLabel: '故障描述',
  reportSolutionLabel: '工作内容',
  reportMemoLabel: '维修备注',
  planContractLabel: '\u5408\u540c',
  planScheduleLabel: '\u8ba1\u5212',
  planEngineerLabel: '\u5de5\u7a0b\u5e08',
  planDispatchLabel: '\u6d3e\u5de5',
  historyTimeLabel: '\u65f6\u95f4',
  historyTravelLabel: '\u884c\u7a0b'
};

function createDefaultDispatchForm() {
  return {
    worker: '',
    workerLogin: '',
    dispatchDate: '',
    suggestedManhour: '',
    standardWorkhours: '',
    memo: ''
  };
}

function createDefaultTrackForm() {
  return {
    trackType: '',
    timeInput: '',
    relatedRefNo: '',
    relatedStatus: '',
    remark: ''
  };
}

function createHistoryFilters() {
  return HISTORY_FILTERS.map((item) => Object.assign({ checked: true }, item));
}

function inferDispatchHistoryType(refNo) {
  const prefix = normalizeString(refNo).slice(0, 3).toUpperCase();
  const matched = HISTORY_FILTERS.find((item) => item.prefixes.includes(prefix));
  return matched ? matched.key : '';
}

function resolveDispatchHistoryResultText(solvedStatus) {
  const statusText = normalizeString(solvedStatus);
  if (statusText.indexOf('\u5df2') >= 0) {
    return '\u5df2\u89e3\u51b3';
  }
  if (statusText.indexOf('\u4e2d') >= 0) {
    return '\u89c2\u5bdf\u4e2d';
  }
  if (statusText.indexOf('\u672a') >= 0) {
    return '\u672a\u89e3\u51b3';
  }
  return '未知';
}

function getDispatchHistoryTone(solvedStatus) {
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

function getTabIndexByKey(key) {
  return [TAB_DISPATCH, TAB_TRACK, TAB_PLAN, TAB_HISTORY].indexOf(normalizeString(key));
}

function createTrackStatusOptions() {
  return ['请选择', '已完成', '观察中', '未解决'];
}

function formatText(value, fallback = DEFAULT_EMPTY_TEXT) {
  return formatFieldValue(value, fallback);
}

function keepEmpty(value) {
  const text = normalizeString(value);
  return text === DEFAULT_EMPTY_TEXT ? '' : text;
}

function joinMeaningfulParts(parts) {
  return parts.filter((item) => item && item !== DEFAULT_EMPTY_TEXT).join(' / ') || DEFAULT_EMPTY_TEXT;
}

function normalizeRefNo(value) {
  return normalizeString(value).replace(/\s+/g, '');
}

function resolveStandardWorkhours(source) {
  const item = source || {};
  // 空标准时间保持空；显式的数值 0 也不能被 || 当作缺省值丢弃。
  return keepEmpty(
    item.standardWorkhours ??
    item.StandardWorkhours ??
    item['标准时间'] ??
    item.standardTime
  );
}

function buildLocalDispatchLabel(detailLike) {
  const timeSpan = normalizeString(detailLike && detailLike.timeSpan);
  const branchRefNo = normalizeString(detailLike && detailLike.branchRefNo);
  const dispatchDate = keepEmpty(detailLike && detailLike.dispatchDate);
  const closeDate = keepEmpty(detailLike && detailLike.closeDate);
  const solvedStatus = keepEmpty(detailLike && detailLike.solvedStatus);

  if (timeSpan === TRACK_TYPE_FOLLOW_REPAIR) {
    return `${TRACK_TYPE_FOLLOW_REPAIR}：${branchRefNo}`;
  }
  if (dispatchDate) {
    let statusText = '';
    if (solvedStatus.indexOf('已') >= 0) statusText = '已完成';
    if (solvedStatus.indexOf('中') >= 0) statusText = '观察中';
    if (solvedStatus.indexOf('未') >= 0) statusText = '未完成';
    let label = `已派工：${statusText}`;
    if (closeDate) {
      label += '，已关闭派工！';
    }
    return label;
  }
  return normalizeString(detailLike && detailLike.contractStatus) !== '正常'
    ? '该保修合同状态非正常，必须区域经理派工。派工时请备注合同状态为何不正常及派工理由！'
    : '';
}

function confirmSaveAction() {
  return new Promise((resolve) => {
    wx.showModal({
      title: '确认',
      content: '确实要保存吗？',
      success: (res) => resolve(!!(res && res.confirm)),
      fail: () => resolve(false)
    });
  });
}

function normalizeMaintainDetail(source) {
  const item = source || {};
  const dispatchDate = keepEmpty(item.dispatchDate || item.DispatchDate || item.DispatchDate1);
  const timeSpan = formatText(item.timeSpan || item.TimeSpan);
  const branchRefNo = formatText(item.branchRefNo || item.BranchRefNo, '');
  const solvedStatus = formatText(item.solvedStatus || item.SolvedStatus, '');
  const closeDate = keepEmpty(item.closeDate || item.CloseDate || item.CloseDate1);
  const dispatchLabel = normalizeString(item.dispatchLabel || item.DispatchLabel);

  const normalized = {
    refNo: normalizeString(item.refNo || item.RefNo),
    customerName: formatText(item.customerName || item.CustomerName),
    apparatusModel: formatText(item.apparatusModel || item.ApparatusModel),
    contractNo: formatText(item.contractNo || item.ContractNO || item.ContractNo),
    contractStatus: formatText(item.contractStatus || item.ContractStatus),
    contractType: formatText(item.contractType || item.Type),
    pms: keepEmpty(item.pms ?? item.PMS),
    beginDate: formatText(item.beginDate || item.BeginDate || item.BeginDate1),
    endDate: formatText(item.endDate || item.EndDate || item.EndDate1),
    signer: formatText(item.signer || item.Signer),
    signDate: formatText(item.signDate || item.SignDate || item.SignDate1),
    area: formatText(item.area || item.Area),
    region: formatText(item.region || item.Region),
    producer: formatText(item.producer || item.Producer),
    bu: formatText(item.bu || item.BU),
    sApparatusId: normalizeString(item.sApparatusId || item.SApparatusID || item.SApparatusId),
    seriesNo: formatText(item.seriesNo || item.SeriesNo),
    personInCharge: formatText(item.personInCharge || item.PersonInCharge),
    personInChargeSales: formatText(item.personInChargeSales || item.PersonInChargeSales),
    dispatchDate,
    followRepairDispatchDate: keepEmpty(item.followRepairDispatchDate ?? item.FollowRepairDispatchDate),
    worker: keepEmpty(item.worker || item.Worker || item.Engineer1 || item.engineer || item['派工工程师']),
    workerLogin: keepEmpty(item.workerLogin || item.WorkerLogin || item.DispatchWorkerLogin),
    suggestedManhour: keepEmpty(item.suggestedManhour ?? item.BUManagerSuggestedManhour ?? item['BU经理建议标准工时']),
    standardWorkhours: resolveStandardWorkhours(item),
    memo: keepEmpty(item.memo || item.Attention || item.Memo),
    branchRefNo,
    timeSpan,
    solvedStatus,
    closeDate,
    contractId: normalizeString(item.contractId || item.ContractID),
    // 默认拒绝派工，权限以后端顶层字段为准。
    allowDispatch: typeof item.allowDispatch === 'boolean' ? item.allowDispatch : false,
    dispatchButtonVisible: typeof item.dispatchButtonVisible === 'boolean'
      ? item.dispatchButtonVisible
      : false,
    dispatchLabel
  };

  if (!normalized.dispatchLabel) {
    normalized.dispatchLabel = buildLocalDispatchLabel(normalized);
  }

  return normalized;
}

function normalizeWorkerItem(item) {
  const name = formatText(item.name || item.Name);
  const department = formatText(item.department || item.Department);
  return {
    login: normalizeString(item.login || item.Login),
    name,
    displayText: department !== DEFAULT_EMPTY_TEXT ? `${name} / ${department}` : name
  };
}

function normalizeTrackHistoryItem(item, index) {
  return {
    id: normalizeString(item.id || item.Id || `track-${index}`),
    trackTime: formatText(item.trackTime || item.TrackTime || item.trackDate),
    operatorName: formatText(item.operatorName || item.inputer || item.Inputer || item.InputBy || item.recorder),
    trackType: formatText(item.trackType || item.TrackType),
    content: formatText(item.content || item.trackContent || item.TrackContent || item.memo)
  };
}

function normalizePlanHistoryItem(item, index) {
  const status = formatText(item.status || item.Status, '');
  const timeSpan = formatText(item.timeSpan || item.TimeSpan);
  const dispatchDate = formatText(item.dispatchDate || item.DispatchDate || item.dispatchDate1 || item.DispatchDate1);
  const submitToAreaDate = formatText(item.submitToAreaDate || item.SubmitToAreaDate || item.bxdjSubmitToAreaDate || item.BXDJSubmitToAreaDate || item.BXDJSubmitToAreaDate1);
  const questionType = formatText(item.questionType || item.QuestionType);
  let tone = 'plain';

  if (timeSpan.indexOf('\u5e94\u8be5\u63d0\u4ea4') >= 0) {
    tone = 'info';
  } else if (timeSpan.indexOf('\u5df2\u6d3e\u5de5') >= 0) {
    tone = 'progress';
  } else if (timeSpan.indexOf('\u5fc5\u987b\u63d0\u4ea4') >= 0) {
    tone = 'warning';
  }

  return {
    id: normalizeString(item.id || item.Id || item.refNo || item.RefNo || `plan-${index}`),
    refNo: formatText(item.refNo || item.RefNo),
    contractNo: formatText(item.contractNo || item.ContractNo || item.ContractNO),
    receiveDate: formatText(item.receiveDate || item.ReceiveDate || item.receiveDate1 || item.ReceiveDate1),
    timeSpan,
    worker: formatText(item.worker || item.dispatchWorker || item.DispatchWorker || item.engineer1 || item.Engineer1),
    dispatchDate,
    status,
    submitToAreaDate,
    questionType,
    tone
  };
}



function normalizeDispatchHistoryItem(item, index) {
  const refNo = normalizeRefNo(item.refNo || item.refNo1 || item.RefNo || item.RefNo1);
  const solvedStatus = formatText(item.solvedStatus || item.SolvedStatus, '');
  const dispatchType = normalizeString(item.dispatchType || item.DispatchType || inferDispatchHistoryType(refNo));
  const tone = getDispatchHistoryTone(solvedStatus);

  const resultText = resolveDispatchHistoryResultText(solvedStatus);

  return {
    id: normalizeString(item.id || item.Id || refNo || `history-${index}`),
    refNo: formatText(refNo),
    rawRefNo: refNo,
    visitPlanId: normalizeString(item.visitPlanId || item.VisitPlanId),
    dispatchType,
    typeCode: refNo.slice(0, 3).toUpperCase(),
    requesterBy: formatText(item.requesterBy || item.RequesterBy),
    dispatchDate: formatText(item.dispatchDate || item.dispatchDate1 || item.DispatchDate || item.DispatchDate1),
    solvedDate: formatText(item.solvedDate || item.solvedDate1 || item.SolvedDate || item.SolvedDate1),
    startDate: formatText(item.startDate || item.StartDate || item.StartDate1 || item.departureDate || item.travelDate),
    endDate: formatText(item.endDate || item.EndDate || item.EndDate1 || item.arriveDate || item.arrivalDate),
    technicalCloseDate: formatText(item.technicalCloseDate || item.technicalClosedTime || item.technicalCloseTime || item.TechnicalCloseDate || item.TechnicalClosedTime),
    resultText,
    description: formatText(item.description || item.description1 || item.Description || item.Description1 || item.troubleDescription),
    solvedStatus,
    tone
  };
}

function findWorkerIndex(workerOptions, name, login) {
  const normalizedName = normalizeString(name);
  const normalizedLogin = normalizeString(login).toLowerCase();
  if (!Array.isArray(workerOptions) || !workerOptions.length) {
    return 0;
  }
  if (normalizedLogin) {
    const loginIndex = workerOptions.findIndex((item) => normalizeString(item.login).toLowerCase() === normalizedLogin);
    if (loginIndex >= 0) {
      return loginIndex + 1;
    }
  }
  if (!normalizedName) {
    return 0;
  }
  const nameIndex = workerOptions.findIndex((item) => normalizeString(item.name) === normalizedName);
  return nameIndex >= 0 ? nameIndex + 1 : 0;
}

function buildTrackTypeOptions(detail, customOptions) {
  if (Array.isArray(customOptions) && customOptions.length) {
    return customOptions.map((item) => normalizeString(item)).filter(Boolean);
  }
  if (detail.timeSpan === TRACK_TYPE_FOLLOW_REPAIR || detail.dispatchDate) {
    return ['进行中', '路途中', TRACK_TYPE_ARRIVAL, TRACK_TYPE_TECH_CLOSE, '其它'];
  }
  return ['不派工', TRACK_TYPE_CHANGE_PLAN, TRACK_TYPE_FOLLOW_REPAIR, '其它'];
}

function buildDispatchForm(detail) {
  return {
    worker: keepEmpty(detail.worker),
    workerLogin: keepEmpty(detail.workerLogin),
    dispatchDate: keepEmpty(detail.timeSpan === TRACK_TYPE_FOLLOW_REPAIR ? detail.followRepairDispatchDate : detail.dispatchDate),
    suggestedManhour: keepEmpty(detail.suggestedManhour),
    standardWorkhours: resolveStandardWorkhours(detail),
    memo: keepEmpty(detail.memo)
  };
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  data: {
    texts: TEXTS,
    tabs: [
      { key: TAB_DISPATCH, label: TEXTS.dispatchTab },
      { key: TAB_TRACK, label: TEXTS.trackTab },
      { key: TAB_PLAN, label: TEXTS.planTab },
      { key: TAB_HISTORY, label: TEXTS.historyTab }
    ],
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    isEntered: false,
    activeTabIndex: 0,
    tabContentVisible: true,
    isLoading: false,
    hasLoaded: false,
    activeTab: TAB_DISPATCH,
    refNo: '',
    recordId: '',
    detail: null,
    dispatchLabel: '',
    allowDispatch: false,
    dispatchButtonVisible: false,
    dispatchForm: createDefaultDispatchForm(),
    workerOptions: [],
    workerDisplayOptions: [TEXTS.selectPlaceholder],
    dispatchWorkerIndex: 0,
    isSavingDispatch: false,
    trackTypeOptions: [],
    trackTypeDisplayOptions: [TEXTS.selectPlaceholder],
    trackTypeIndex: 0,
    trackForm: createDefaultTrackForm(),
    showTrackTimeInput: false,
    showTrackRefNoInput: false,
    showTrackStatusInput: false,
    trackRefNos: [],
    trackRefNoDisplayOptions: [TEXTS.selectPlaceholder],
    trackRefNoIndex: 0,
    trackStatusOptions: createTrackStatusOptions(),
    trackStatusIndex: 0,
    isSavingTrack: false,
    trackHistory: [],
    planHistory: [],
    dispatchHistory: [],
    rawDispatchHistory: [],
    dispatchHistoryTotal: 0,
    historyFilters: createHistoryFilters()
  },

  onLoad(options) {
    this.syncNavLayout();
    this.saveUsedLog();
    this.setData({
      refNo: decodeRouteValue(options && options.refNo),
      recordId: normalizeString(options && options.id)
    });

    if (!this.data.refNo && !this.data.recordId) {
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
    this._detailRequestSeq = (this._detailRequestSeq || 0) + 1;
    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }
    if (this._tabTimer) {
      clearTimeout(this._tabTimer);
      this._tabTimer = null;
    }
    if (this._planLoadTimer) {
      clearTimeout(this._planLoadTimer);
      this._planLoadTimer = null;
    }
    if (this._historyFilterTimer) {
      clearTimeout(this._historyFilterTimer);
      this._historyFilterTimer = null;
    }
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

  // 沿用首页点检详情的日志字段；姓名、登录账号由服务端按会话取得。
  saveUsedLog() {
    const device = { platform: 'miniprogram', width: '', height: '', mobile: '', phone: '', os: '', tablet: '' };
    try {
      const info = typeof wx.getSystemInfoSync === 'function' ? wx.getSystemInfoSync() : {};
      const brand = normalizeString(info.brand);
      const model = normalizeString(info.model);
      device.platform = normalizeString(info.platform) || 'miniprogram';
      device.width = info.screenWidth != null ? String(info.screenWidth) : '';
      device.height = info.screenHeight != null ? String(info.screenHeight) : '';
      device.mobile = [brand, model].filter(Boolean).join(' ') || model || brand;
      device.phone = model;
      device.os = normalizeString(info.system);
      // 对齐已有页面：小程序没有可靠的 MobileDetect.tablet 等价项。
    } catch (_) { /* 设备信息失败仍记录页面访问 */ }
    return requestQuickApplyApi('/api/Document/SaveUsedlog', { page: DETAIL_PAGE, ...device })
      .catch(() => { /* 日志失败不打断详情初始化 */ });
  },

  triggerContentEnter() {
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

  syncTrackFieldVisibility(trackType) {
    const normalized = normalizeString(trackType);
    this.setData({
      showTrackTimeInput: [TRACK_TYPE_CHANGE_PLAN, TRACK_TYPE_ARRIVAL, TRACK_TYPE_TECH_CLOSE].includes(normalized),
      showTrackRefNoInput: normalized === TRACK_TYPE_FOLLOW_REPAIR,
      showTrackStatusInput: normalized === TRACK_TYPE_TECH_CLOSE
    });
  },

  async loadPageData(options) {
    const requestSeq = this._detailRequestSeq = (this._detailRequestSeq || 0) + 1;
    const isCurrent = () => !this._disposed && requestSeq === this._detailRequestSeq;
    this._detailLoading = true;
    const config = options || {};
    const silent = !!config.silent;
    const targetRefNo = normalizeString(Object.prototype.hasOwnProperty.call(config, 'refNo') ? config.refNo : this.data.refNo);
    const targetRecordId = normalizeString(Object.prototype.hasOwnProperty.call(config, 'recordId') ? config.recordId : this.data.recordId);
    if (!silent) {
      this.setData({ isLoading: true });
    }
    try {
      const result = await requestQuickApplyApi(DETAIL_ENDPOINT, {
        refNo: targetRefNo,
        id: targetRecordId
      });
      if (!isCurrent()) return;

      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.loadFailed);
        this.setData({ hasLoaded: true });
        return;
      }

      const payload = result.data || {};
      const detail = normalizeMaintainDetail(payload.detail || payload.item || payload);
      const trackTypeOptions = buildTrackTypeOptions(detail, payload.trackTypeOptions || payload.TrackTypeOptions);
      // 与首页点检详情一致：权限、按钮和标签是 data.detail 的同级字段。
      const allowDispatch = typeof payload.allowDispatch === 'boolean'
        ? payload.allowDispatch
        : detail.allowDispatch;
      const dispatchLabel = normalizeString(payload.dispatchLabel ?? payload.DispatchLabel ?? detail.dispatchLabel);
      const dispatchButtonVisible = allowDispatch && (typeof payload.dispatchButtonVisible === 'boolean'
        ? payload.dispatchButtonVisible
        : (!keepEmpty(detail.dispatchDate) && normalizeString(detail.timeSpan) !== TRACK_TYPE_FOLLOW_REPAIR));
      detail.allowDispatch = allowDispatch;
      detail.dispatchButtonVisible = dispatchButtonVisible;
      detail.dispatchLabel = dispatchLabel;
      const dispatchForm = buildDispatchForm(detail);
      const recordChanged = detail.refNo !== this.data.refNo;
      if (recordChanged && this._historyFilterTimer) {
        clearTimeout(this._historyFilterTimer);
        this._historyFilterTimer = null;
      }

      this.setData({
        refNo: detail.refNo || targetRefNo,
        recordId: targetRecordId,
        detail,
        dispatchLabel,
        allowDispatch,
        dispatchButtonVisible,
        dispatchForm,
        trackTypeOptions,
        trackTypeDisplayOptions: [TEXTS.selectPlaceholder].concat(trackTypeOptions),
        // 旧页每次重建分类；换单同时清空草稿，避免上一单的日期、备注和单号串入。
        trackForm: createDefaultTrackForm(),
        trackTypeIndex: 0,
        trackRefNoIndex: 0,
        trackStatusIndex: 0,
        trackRefNos: [],
        trackRefNoDisplayOptions: [TEXTS.selectPlaceholder],
        showTrackTimeInput: false,
        showTrackRefNoInput: false,
        showTrackStatusInput: false,
        ...(recordChanged ? { trackHistory: [], planHistory: [], rawDispatchHistory: [], dispatchHistory: [], dispatchHistoryTotal: 0 } : {}),
        hasLoaded: true
      });

      await Promise.all([
        this.loadWorkers(true),
        this.loadTrackHistory(true),
        this.loadPlanHistory(true),
        this.loadDispatchHistory(true)
      ]);

      if (isCurrent() && !silent) {
        this.triggerContentEnter();
      }
    } catch (error) {
      if (!isCurrent() || error.discarded) return;
      wx.showToast({ title: (error && error.message) || TEXTS.loadFailed, icon: 'none' });
      this.setData({ hasLoaded: true });
    } finally {
      if (isCurrent()) {
        this._detailLoading = false;
        this.setData({ isLoading: false });
      }
    }
  },

  async loadWorkers(silent) {
    const requestSeq = this._detailRequestSeq;
    try {
      const result = await requestQuickApplyApi(WORKERS_ENDPOINT, {});
      if (this._disposed || requestSeq !== this._detailRequestSeq) return;
      if (!result || result.success === false) {
        if (!silent) {
          this.handleRequestFailure(result, TEXTS.loadFailed);
        }
        return;
      }

      const list = Array.isArray(result.data && result.data.list) ? result.data.list.map(normalizeWorkerItem) : [];
      const form = this.data.dispatchForm || createDefaultDispatchForm();
      this.setData({
        workerOptions: list,
        workerDisplayOptions: [TEXTS.selectPlaceholder].concat(list.map((item) => item.displayText)),
        dispatchWorkerIndex: findWorkerIndex(list, form.worker, form.workerLogin)
      });
    } catch (error) {
      if (!silent) {
        wx.showToast({ title: (error && error.message) || TEXTS.loadFailed, icon: 'none' });
      }
    }
  },

  async loadTrackHistory(silent) {
    const requestSeq = this._detailRequestSeq;
    try {
      const result = await requestQuickApplyApi(TRACK_HISTORY_ENDPOINT, { refNo: this.data.refNo });
      if (this._disposed || requestSeq !== this._detailRequestSeq) return;
      if (!result || result.success === false) {
        if (!silent) {
          this.handleRequestFailure(result, TEXTS.loadFailed);
        }
        return;
      }
      const list = Array.isArray(result.data && result.data.list) ? result.data.list.map(normalizeTrackHistoryItem) : [];
      this.setData({ trackHistory: list });
    } catch (error) {
      if (!silent) {
        wx.showToast({ title: (error && error.message) || TEXTS.loadFailed, icon: 'none' });
      }
    }
  },

  async loadPlanHistory(silent) {
    const requestSeq = this._detailRequestSeq;
    const detail = this.data.detail;
    if (!detail || !detail.sApparatusId) {
      this.setData({ planHistory: [] });
      return;
    }

    try {
      const result = await requestQuickApplyApi(PLAN_HISTORY_ENDPOINT, {
        refNo: this.data.refNo,
        sApparatusId: detail.sApparatusId
      });
      if (this._disposed || requestSeq !== this._detailRequestSeq) return;
      if (!result || result.success === false) {
        if (!silent) {
          this.handleRequestFailure(result, TEXTS.loadFailed);
        }
        return;
      }
      const list = Array.isArray(result.data && result.data.list) ? result.data.list.map(normalizePlanHistoryItem) : [];
      this.setData({ planHistory: list });
    } catch (error) {
      if (!silent) {
        wx.showToast({ title: (error && error.message) || TEXTS.loadFailed, icon: 'none' });
      }
    }
  },

  async loadDispatchHistory(silent) {
    const requestSeq = this._detailRequestSeq;
    const detail = this.data.detail;
    if (!detail || !detail.sApparatusId) {
      this.setData({ rawDispatchHistory: [], dispatchHistory: [], dispatchHistoryTotal: 0 });
      return;
    }

    try {
      const result = await requestQuickApplyApi(DISPATCH_HISTORY_ENDPOINT, {
        refNo: this.data.refNo,
        id: this.data.recordId,
        sApparatusId: detail.sApparatusId
      });
      if (this._disposed || requestSeq !== this._detailRequestSeq) return;
      if (!result || result.success === false) {
        if (!silent) {
          this.handleRequestFailure(result, TEXTS.loadFailed);
        }
        return;
      }
      const list = Array.isArray(result.data && result.data.list) ? result.data.list.map(normalizeDispatchHistoryItem) : [];
      this.setData({ rawDispatchHistory: list }, () => this.applyDispatchHistoryFilters());
    } catch (error) {
      if (!silent) {
        wx.showToast({ title: (error && error.message) || TEXTS.loadFailed, icon: 'none' });
      }
    }
  },

  applyDispatchHistoryFilters() {
    const active = (this.data.historyFilters || []).filter((item) => item.checked);
    if (!active.length) {
      this.setData({ dispatchHistory: buildVisibleMotionItems([]), dispatchHistoryTotal: 0 });
      return;
    }
    const list = (this.data.rawDispatchHistory || []).filter((item) => {
      const dispatchType = normalizeString(item.dispatchType);
      if (dispatchType) {
        return active.some((filter) => filter.key === dispatchType);
      }
      const prefix = normalizeString(item.typeCode).toUpperCase();
      return active.some((filter) => filter.prefixes.includes(prefix));
    });
    this.setData({ dispatchHistory: buildVisibleMotionItems(list), dispatchHistoryTotal: list.length });
  },

  onTabTap(e) {
    const key = normalizeString(e.currentTarget.dataset.key);
    if (!key || key === this.data.activeTab) {
      return;
    }
    this.switchTab(key);
  },

  switchTab(key, options) {
    const normalizedKey = normalizeString(key);
    const index = getTabIndexByKey(normalizedKey);
    if (!normalizedKey || index < 0) {
      return;
    }

    const config = options || {};
    if (this._tabTimer) {
      clearTimeout(this._tabTimer);
      this._tabTimer = null;
    }

    if (config.immediate) {
      this.setData({
        activeTab: normalizedKey,
        activeTabIndex: index,
        tabContentVisible: true
      });
      return;
    }

    this.setData({
      activeTabIndex: index,
      tabContentVisible: false
    });

    this._tabTimer = setTimeout(() => {
      this._tabTimer = null;
      this.setData({
        activeTab: normalizedKey,
        tabContentVisible: true
      });
    }, TAB_TRANSITION_MS);
  },

  onDispatchWorkerChange(e) {
    const index = Number(e.detail.value) || 0;
    const selected = index > 0 ? this.data.workerOptions[index - 1] : null;
    this.setData({
      dispatchWorkerIndex: index,
      'dispatchForm.worker': selected ? selected.name : '',
      'dispatchForm.workerLogin': selected ? selected.login : ''
    });
  },

  onDispatchFieldInput(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) {
      return;
    }
    this.setData({ [`dispatchForm.${field}`]: normalizeString(e.detail.value) });
  },

  onDispatchDateChange(e) {
    this.setData({ 'dispatchForm.dispatchDate': normalizeString(e.detail.value) });
  },

  async submitDispatch() {
    if (this._detailLoading || this._planLoadTimer || this.data.isSavingDispatch || this._confirmingDispatch) return;
    if (!this.data.allowDispatch || !this.data.dispatchButtonVisible) return;
    const requestSeq = this._detailRequestSeq;
    const detail = this.data.detail;
    const recordId = this.data.recordId;
    const form = { ...(this.data.dispatchForm || createDefaultDispatchForm()) };
    if (!detail || !detail.refNo) {
      wx.showToast({ title: TEXTS.loadFailed, icon: 'none' });
      return;
    }
    if (!normalizeString(form.worker)) {
      wx.showToast({ title: TEXTS.workerRequired, icon: 'none' });
      return;
    }
    if (!normalizeString(form.dispatchDate)) {
      wx.showToast({ title: TEXTS.dispatchDateRequired, icon: 'none' });
      return;
    }
    if (!normalizeString(form.suggestedManhour)) {
      wx.showToast({ title: TEXTS.manhourRequired, icon: 'none' });
      return;
    }

    // 复用旧页确认文案；确认期间锁住重入，换单后的确认不再作用于旧单。
    this._confirmingDispatch = true;
    const confirmed = await confirmSaveAction();
    this._confirmingDispatch = false;
    if (!confirmed) {
      if (!this._disposed) wx.showToast({ title: '已经取消了保存操作', icon: 'none' });
      return;
    }
    if (this._disposed || this._planLoadTimer || this._detailLoading || this.data.isSavingDispatch ||
        requestSeq !== this._detailRequestSeq || !this.data.allowDispatch || !this.data.dispatchButtonVisible) return;

    this.setData({ isSavingDispatch: true });
    try {
      const result = await requestQuickApplyApi(SAVE_DISPATCH_ENDPOINT, {
        refNo: detail.refNo,
        id: recordId,
        contractId: detail.contractId,
        contractNo: detail.contractNo,
        sApparatusId: detail.sApparatusId,
        worker: form.worker,
        workerLogin: form.workerLogin,
        dispatchDate: form.dispatchDate,
        suggestedManhour: form.suggestedManhour,
        standardWorkhours: form.standardWorkhours,
        memo: form.memo,
        producer: detail.producer
      });
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.dispatchSaveFailed);
        return;
      }
      cache.invalidateTags(['maintenance-list']);
      if (this._disposed || requestSeq !== this._detailRequestSeq) return;
      wx.showToast({ title: result.msg || TEXTS.dispatchSaveSuccess, icon: 'success' });
      await this.loadPageData();
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.dispatchSaveFailed, icon: 'none' });
    } finally {
      this.setData({ isSavingDispatch: false });
    }
  },

  onTrackTypeChange(e) {
    const index = Number(e.detail.value) || 0;
    const selected = index > 0 ? (this.data.trackTypeOptions || [])[index - 1] || '' : '';
    this.setData({
      trackTypeIndex: index,
      'trackForm.trackType': selected,
      'trackForm.timeInput': '',
      'trackForm.relatedRefNo': '',
      'trackForm.relatedStatus': '',
      trackRefNoIndex: 0,
      trackStatusIndex: 0,
      trackRefNos: [],
      trackRefNoDisplayOptions: [TEXTS.selectPlaceholder]
    });
    this.syncTrackFieldVisibility(selected);
    if (selected === TRACK_TYPE_FOLLOW_REPAIR) {
      this.loadTrackRefNos();
    }
  },

  onTrackTimeChange(e) {
    this.setData({ 'trackForm.timeInput': normalizeString(e.detail.value) });
  },

  onTrackRefNoChange(e) {
    const index = Number(e.detail.value) || 0;
    const selected = index > 0 ? this.data.trackRefNos[index - 1] : '';
    this.setData({
      trackRefNoIndex: index,
      'trackForm.relatedRefNo': normalizeString(selected)
    });
  },

  onTrackStatusChange(e) {
    const index = Number(e.detail.value) || 0;
    const selected = (this.data.trackStatusOptions || [])[index] || '';
    this.setData({
      trackStatusIndex: index,
      'trackForm.relatedStatus': index > 0 ? normalizeString(selected) : ''
    });
  },

  onTrackRemarkInput(e) {
    this.setData({ 'trackForm.remark': normalizeString(e.detail.value) });
  },

  async loadTrackRefNos() {
    const requestSeq = this._detailRequestSeq;
    const detail = this.data.detail;
    if (!detail || !detail.sApparatusId) {
      return;
    }

    try {
      const result = await requestQuickApplyApi(TRACK_REFNOS_ENDPOINT, {
        sApparatusId: detail.sApparatusId,
        refNo: this.data.refNo
      });
      if (this._disposed || requestSeq !== this._detailRequestSeq ||
          this.data.trackForm.trackType !== TRACK_TYPE_FOLLOW_REPAIR) return;
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.loadFailed);
        return;
      }
      const list = Array.isArray(result.data && result.data.list)
        ? result.data.list.map((item) => normalizeString(item.refNo || item.RefNo || item)).filter(Boolean)
        : [];
      this.setData({
        trackRefNos: list,
        trackRefNoDisplayOptions: [TEXTS.selectPlaceholder].concat(list)
      });
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.loadFailed, icon: 'none' });
    }
  },

  async submitTrack() {
    if (this._detailLoading || this._planLoadTimer || this.data.isSavingTrack || this._confirmingTrack) return;
    const requestSeq = this._detailRequestSeq;
    const detail = this.data.detail;
    const recordId = this.data.recordId;
    const form = { ...(this.data.trackForm || createDefaultTrackForm()) };
    const trackType = normalizeString(form.trackType);
    if (!detail || !detail.refNo) {
      wx.showToast({ title: TEXTS.loadFailed, icon: 'none' });
      return;
    }
    if (!trackType) {
      wx.showToast({ title: TEXTS.trackTypeRequired, icon: 'none' });
      return;
    }
    if (!(this.data.trackTypeOptions || []).includes(trackType)) {
      wx.showToast({ title: TEXTS.trackTypeChanged, icon: 'none' });
      return;
    }
    if (this.data.showTrackTimeInput && !normalizeString(form.timeInput)) {
      wx.showToast({ title: TEXTS.trackTimeRequired, icon: 'none' });
      return;
    }
    if (this.data.showTrackRefNoInput && !normalizeString(form.relatedRefNo)) {
      wx.showToast({ title: TEXTS.relatedRefNoRequired, icon: 'none' });
      return;
    }
    if (this.data.showTrackStatusInput && !normalizeString(form.relatedStatus)) {
      wx.showToast({ title: TEXTS.relatedStatusRequired, icon: 'none' });
      return;
    }
    if (trackType !== TRACK_TYPE_FOLLOW_REPAIR && !normalizeString(form.remark)) {
      wx.showToast({ title: TEXTS.trackRemarkRequired, icon: 'none' });
      return;
    }

    this._confirmingTrack = true;
    const confirmed = await confirmSaveAction();
    this._confirmingTrack = false;
    if (!confirmed) {
      if (!this._disposed) wx.showToast({ title: '已经取消了保存操作', icon: 'none' });
      return;
    }
    if (this._disposed || this._planLoadTimer || this._detailLoading || this.data.isSavingTrack ||
        requestSeq !== this._detailRequestSeq) return;

    this.setData({ isSavingTrack: true });
    try {
      const result = await requestQuickApplyApi(SAVE_TRACK_ENDPOINT, {
        refNo: detail.refNo,
        id: recordId,
        sApparatusId: detail.sApparatusId,
        trackType,
        timeInput: normalizeString(form.timeInput),
        refNoInput: normalizeString(form.relatedRefNo),
        refNoStatus: normalizeString(form.relatedStatus),
        trackRemark: normalizeString(form.remark)
      });
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.trackSaveFailed);
        return;
      }
      cache.invalidateTags(['maintenance-list']);
      if (this._disposed || requestSeq !== this._detailRequestSeq) return;
      wx.showToast({ title: result.msg || TEXTS.trackSaveSuccess, icon: 'success' });
      this.setData({
        trackForm: createDefaultTrackForm(),
        trackTypeIndex: 0,
        showTrackTimeInput: false,
        showTrackRefNoInput: false,
        showTrackStatusInput: false,
        trackRefNoIndex: 0,
        trackStatusIndex: 0
      });
      await Promise.all([this.loadPageData(), this.loadTrackHistory(true)]);
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.trackSaveFailed, icon: 'none' });
    } finally {
      this.setData({ isSavingTrack: false });
    }
  },

  toggleHistoryFilter(e) {
    const key = normalizeString(e.currentTarget.dataset.key);
    const filters = (this.data.historyFilters || []).map((item) => item.key === key ? Object.assign({}, item, { checked: !item.checked }) : item);
    const active = filters.filter((item) => item.checked);
    const list = active.length
      ? (this.data.rawDispatchHistory || []).filter((item) => {
        const dispatchType = normalizeString(item.dispatchType);
        if (dispatchType) {
          return active.some((filter) => filter.key === dispatchType);
        }
        const prefix = normalizeString(item.typeCode).toUpperCase();
        return active.some((filter) => filter.prefixes.includes(prefix));
      })
      : [];
    this.setData({ historyFilters: filters, dispatchHistoryTotal: list.length }, () => {
      runListMotionUpdate(this, {
        nextItems: list,
        visibleKey: 'dispatchHistory',
        timerKey: '_historyFilterTimer'
      });
    });
  },

  openPlanHistoryItem(e) {
    const refNo = normalizeString(e.currentTarget.dataset.refno);
    const id = normalizeString(e.currentTarget.dataset.id);
    if (!refNo) {
      return;
    }
    if (this._planLoadTimer) {
      clearTimeout(this._planLoadTimer);
      this._planLoadTimer = null;
    }
    if (refNo === this.data.refNo) {
      this.switchTab(TAB_DISPATCH);
      return;
    }
    this.switchTab(TAB_DISPATCH);
    this._planLoadTimer = setTimeout(() => {
      this._planLoadTimer = null;
      this.loadPageData({
        silent: true,
        refNo,
        recordId: id
      });
    }, TAB_TRANSITION_MS);
  },

  openDispatchHistoryItem(e) {
    const refNo = normalizeString(e.currentTarget.dataset.rawrefno || e.currentTarget.dataset.refno);
    const visitPlanId = normalizeString(e.currentTarget.dataset.visitplanid);
    const dispatchType = normalizeString(e.currentTarget.dataset.dispatchtype);
    const typeCode = normalizeString(e.currentTarget.dataset.typecode).toUpperCase();
    if (!refNo) {
      return;
    }

    if (dispatchType === 'visit' || typeCode === 'TQV') {
      const query = [`refNo=${encodeURIComponent(refNo)}`];
      if (visitPlanId) {
        query.push(`visitPlanId=${encodeURIComponent(visitPlanId)}`);
      }
      wx.navigateTo({
        url: `${VISIT_PLAN_DETAIL_PAGE}?${query.join('&')}`
      });
      return;
    }

    wx.navigateTo({
      url: `${REPORT_DETAIL_PAGE}?refNo=${encodeURIComponent(refNo)}`
    });
  },

  goBack() {
    const pages = getCurrentPages();
    if (Array.isArray(pages) && pages.length > 1) {
      wx.navigateBack({ delta: 1 });
      return;
    }
    wx.reLaunch({ url: LIST_PAGE });
  }
}, {"title":"MaintainDetail","customNavigation":true}));
