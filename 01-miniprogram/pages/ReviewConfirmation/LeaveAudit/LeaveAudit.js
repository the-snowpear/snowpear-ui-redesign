const pageCache = require('../../../utils/page-cache');
const cache = require('../../../utils/cache/index');
const downloads = require('../../../utils/cache/downloads');
const auth = require('../../../utils/auth');
const identity = require('../../../utils/identity');
const avatar = require('../../../utils/avatar');
const { createPagination } = require('../../../utils/pagination');
var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

const {
  DEFAULT_EMPTY_TEXT,
  formatFieldValue,
  getNavLayout,
  normalizeString,
  requestQuickApplyApi
} = require('../../Apply/quickapply/common');

const HOME_PAGE = '/pages/Home/Home';
const ENTER_DELAY_MS = 80;
const SEARCH_TRANSITION_MS = 220;
const LOADING_EXIT_MS = 260;
const POPUP_ENTER_DELAY_MS = 24;
const POPUP_CONTENT_ENTER_DELAY_MS = 220;
const POPUP_EXIT_MS = 320;
const DRAWER_REBOUND_MS = 220;
const DRAWER_CLOSE_THRESHOLD = 72;
const DRAWER_VERTICAL_RATIO = 1.2;
const DRAWER_PROGRESS_DISTANCE = DRAWER_CLOSE_THRESHOLD * 3;
const DRAWER_HIDDEN_TRANSLATE = '100%';
const DRAWER_OPEN_TRANSLATE = '0px';
const DRAWER_PANEL_TRANSITION = `transform ${POPUP_EXIT_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
const DRAWER_REBOUND_TRANSITION = `transform ${DRAWER_REBOUND_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
const DRAWER_BACKDROP_TRANSITION = `background ${POPUP_EXIT_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter ${POPUP_EXIT_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
const DRAWER_BACKDROP_REBOUND_TRANSITION = `background ${DRAWER_REBOUND_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter ${DRAWER_REBOUND_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
const FILTER_ALL = 'all';
const FILTER_MINE = 'mine';
const DETAIL_TAB_FLOW = 'flow';
const DETAIL_TAB_AREA = 'area';
const DETAIL_TAB_YEAR = 'year';
const DEFAULT_PAGE_SIZE = 50;
const USED_LOG_PAGE = '/pages/ReviewConfirmation/LeaveAudit/LeaveAudit';

const REQUEST_ENDPOINTS = {
  list: '/api/ReviewConfirmation/GetLeaveAuditList',
  detail: '/api/ReviewConfirmation/GetLeaveAuditDetail',
  save: '/api/ReviewConfirmation/SaveLeaveAudit',
  history: '/api/ReviewConfirmation/GetLeaveAuditHistory',
  attachments: '/api/ReviewConfirmation/GetLeaveAuditAttachments',
  areaView: '/api/ReviewConfirmation/GetLeaveAuditAreaView',
  historyView: '/api/ReviewConfirmation/GetLeaveAuditHistoryView',
  // 附件删除复用休假申请页已迁移接口（对齐旧 HandlerBasic.ashx BsaicAttachFileDelete）
  deleteAttachment: '/api/HumanResources/DeleteLeaveApplyAttachment'
};

const RESULT_OPTIONS = ['请选择', '同意', '不同意'];

// 对齐旧页 #addClass 下拉：value 为提交值，label 为显示文案（陪产→配偶陪产假）
const LEAVE_CLASS_OPTIONS = [
  { value: '事假', label: '事假' },
  { value: '病假', label: '病假' },
  { value: '婚假', label: '婚假' },
  { value: '产假', label: '产假' },
  { value: '陪产', label: '配偶陪产假' },
  { value: '丧假', label: '丧假' }
];

const TEXTS = {
  pageTitle: '休假审批',
  sectionTitle: '待审批休假',
  searchPlaceholder: '搜索申请人、类别、审核人、登录名或审批次序',
  searchAction: '搜索',
  clearAction: '清空',
  countPrefix: '共 ',
  countSuffix: ' 条待审批',
  filterAll: '全部',
  filterMine: '本人',
  applicantLabel: '申请人',
  classLabel: '休假类别',
  daysLabel: '休假天数',
  startLabel: '开始',
  endLabel: '结束',
  formStartLabel: '休假时间（开始）',
  formEndLabel: '休假时间（结束）',
  annualLabel: '年度',
  applyDateLabel: '申请日期',
  areaLabel: '区域',
  sequenceLabel: '审批次序',
  auditorLabel: '审核人',
  auditStatusLabel: '审批状态',
  reasonLabel: '休假事由',
  remarksLabel: '备注',
  resultLabel: '审核结果',
  opinionLabel: '审核意见',
  emptyTitle: '暂无待审批休假',
  emptySubtitle: '可尝试切换筛选或输入关键字重新搜索',
  loadFailed: '加载休假审批列表失败',
  retryHint: '加载失败，请重试',
  retryRefresh: '重试刷新',
  retrying: '正在加载...',
  loadingMore: '加载中...',
  noMore: '没有更多了',
  detailFailed: '加载休假审批详情失败',
  historyFailed: '加载审批流程失败',
  attachFailed: '加载附件失败',
  areaViewFailed: '加载区域休假失败',
  yearViewFailed: '加载年度休假失败',
  detailLoading: '详情加载中...',
  saveFailed: '提交休假审批失败',
  saveSuccess: '休假审批已提交',
  invalidResponse: '服务返回格式不正确',
  resultRequired: '请选择审核结果',
  attachOpenFailed: '附件打开失败',
  popupTitle: '休假申请审批',
  popupSubtitle: '申请信息',
  formTitle: '休假审批',
  detailTitle: '申请信息',
  historyTitle: '审批流程',
  attachmentTitle: '附件',
  areaTabTitle: '区域休假',
  yearTabTitle: '年度休假',
  flowTabTitle: '审批流程',
  closeAction: '关闭',
  submitAction: '确认',
  submittingAction: '提交中...',
  viewAction: '查看',
  deleteAction: '删除',
  emptyInline: '暂无数据',
  emptyValue: DEFAULT_EMPTY_TEXT,
  // 对齐旧页 AuditClick/auditClick 的拦截与 adultSave 的确认文案
  noPermission: '你不是审核人本人，无权审批！！',
  saveConfirm: '确实要保存审核吗？',
  saveCanceled: '你已取消保存！！',
  // 对齐旧页 #memos：病假提示病假条要求，其余类别通用提示
  memosSick: '该申请休病假，连续 2 天（含 2 天）以上的病假必须上传二级以上医院的病假条；审批同意后会自动加入工作日历！',
  memosPrefix: '该申请休',
  memosSuffix: '，审批同意后会自动加入工作日历！',
  // 对齐旧页 attachDeleteClick：仅申请人本人可删除
  deleteConfirm: '确实要删除吗？',
  deleteCanceled: '已经取消了删除操作',
  deleteNoPermission: '你无权限删除！',
  deleteFailed: '删除附件失败',
  deleteSuccess: '已成功删除上传文件！'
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

function joinText(parts, separator, fallback) {
  const values = (parts || []).map((item) => normalizeString(item)).filter(Boolean);
  if (!values.length) {
    return typeof fallback === 'undefined' ? DEFAULT_EMPTY_TEXT : fallback;
  }
  return values.join(typeof separator === 'string' ? separator : ' / ');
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
  return data.list || data.items || data.rows || data.records || [];
}

function resolveTotalCount(data, fallbackCount) {
  const item = data || {};
  const count = Number(item.totalCount || item.count || item.total || item.recordCount || fallbackCount);
  return Number.isFinite(count) ? count : fallbackCount;
}

function formatResultText(value) {
  const raw = normalizeString(value);
  if (raw === 'Y') {
    return '同意';
  }
  if (raw === 'N') {
    return '不同意';
  }
  return raw;
}

// 旧页 hr 分色：审批中红 / 已休假蓝 / 休假中绿 / 待休假橙，其余默认
function legacyViewStatusCls(text) {
  if (text === '已休假') {
    return 'is-done';
  }
  if (text === '休假中') {
    return 'is-active';
  }
  if (text === '待休假') {
    return 'is-wait';
  }
  if (text === '审批中') {
    return 'is-pending';
  }
  return '';
}

function resolveViewStatus(item) {
  // 对齐旧页：applyStatus 非空时直接原样显示，否则按 auditStatus + 日期计算
  const applyStatus = normalizeString(getText(item, ['applyStatus', 'ApplyStatus']));
  if (applyStatus) {
    return { text: applyStatus, cls: legacyViewStatusCls(applyStatus) };
  }
  const auditStatus = normalizeString(getText(item, ['auditStatus', 'AuditStatus']));
  if (auditStatus === '审批同意') {
    const starDate = getText(item, ['starDate', 'StarDate', '开始']);
    const endDate = getText(item, ['endDate', 'EndDate', '结束']);
    const today = formatToday();
    // 旧版用含时间的当前时刻与日期零点比较：结束日当天即算“已休假”
    if (starDate && today < starDate) {
      return { text: '待休假', cls: 'is-wait' };
    }
    if (endDate && today >= endDate) {
      return { text: '已休假', cls: 'is-done' };
    }
    return { text: '休假中', cls: 'is-active' };
  }
  if (auditStatus === '审批不同意') {
    return { text: '审批未通过', cls: 'is-pending' };
  }
  return { text: '审批中', cls: 'is-pending' };
}

function formatToday() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

function currentYear() {
  return String(new Date().getFullYear());
}

// 归一化头像地址；包内默认头像不入缓存，空值/默认头像返回空串走姓名首字兜底
function resolveCardAvatarUrl(photoFile) {
  const raw = normalizeString(photoFile);
  if (!raw) {
    return '';
  }
  const normalized = avatar.normalizeAvatarUrl(raw);
  return normalized === avatar.DEFAULT_AVATAR ? '' : normalized;
}

async function resolveCardAvatars(cards) {
  // 共用头像文件池；下载失败保留远程地址兜底，不阻塞列表渲染
  return Promise.all((cards || []).map(async (card) => {
    if (card && card.avatarUrl) {
      card.avatarUrl = await avatar.resolveAvatarUrl(card.avatarUrl) || card.avatarUrl;
    }
    return card;
  }));
}

function buildListCard(item, index) {
  const id = getText(item, ['Id', 'ID', 'id']);
  const rawName = normalizeString(getText(item, ['Name', 'name', '姓名']));
  const applicantName = formatFieldValue(rawName);
  const className = formatFieldValue(getText(item, ['Class', 'class']));
  const daysRaw = getText(item, ['Days', 'days']);
  const daysText = daysRaw ? `${daysRaw}天` : '';
  const sequence = formatFieldValue(getText(item, ['Sequence', 'sequence']));
  const auditor = formatFieldValue(getText(item, ['Auditor', 'auditor', '审核人']));
  const starDate = formatFieldValue(getText(item, ['StarDate', 'starDate', '开始']));
  const endDate = formatFieldValue(getText(item, ['EndDate', 'endDate', '结束']));
  const annual = formatFieldValue(getText(item, ['Annual', 'annual']));
  const applyDate = formatFieldValue(getText(item, ['ApplyDate', 'applyDate']));
  const remarks = formatFieldValue(normalizeHtmlContent(getText(item, ['Remarks', 'remarks'])));
  const applyLogin = normalizeString(getText(item, ['Login', 'login']));
  const myArea = normalizeString(getText(item, ['MyArea', 'myarea']));

  return {
    id: normalizeString(id || `leave-audit-${index + 1}`),
    leaveId: normalizeString(id),
    applicantName,
    applicantInitial: rawName ? rawName.charAt(0) : '',
    avatarUrl: resolveCardAvatarUrl(getText(item, ['PhotoFile', 'photoFile'])),
    className,
    daysText,
    sequence,
    auditor,
    starDate,
    endDate,
    annual,
    applyDate,
    remarks,
    hasRemarks: normalizeString(getText(item, ['Remarks', 'remarks'])) !== '',
    applyLogin,
    myArea,
    leaveSummary: joinText([className, daysText], ' / '),
    dateSummary: joinText([starDate, endDate], '~'),
    requestSummary: joinText([sequence, auditor], ' / '),
    raw: item,
    accentStyle: 'background: linear-gradient(180deg, #2563EB 0%, #60A5FA 100%);',
    pillStyle: 'background: rgba(37, 99, 235, 0.16); color: #1D4ED8;'
  };
}

// 类别/天数/开始/结束/事由已在审批表单中可编辑展示（对齐旧页弹窗），详情网格不再重复
function buildDetailRows(detail) {
  const rows = [
    { label: TEXTS.applicantLabel, value: getText(detail, ['Name', 'name', '姓名']) },
    { label: TEXTS.annualLabel, value: getText(detail, ['Annual', 'annual']) },
    { label: TEXTS.applyDateLabel, value: getText(detail, ['ApplyDate', 'applyDate']) },
    { label: TEXTS.areaLabel, value: getText(detail, ['MyArea', 'myarea', 'Area', 'area']) },
    { label: TEXTS.sequenceLabel, value: getText(detail, ['Sequence', 'sequence']) },
    { label: TEXTS.auditorLabel, value: getText(detail, ['Auditor', 'auditor', '审核人']) },
    { label: TEXTS.auditStatusLabel, value: getText(detail, ['AuditStatus', 'auditStatus']) }
  ];

  return rows
    .map((row) => ({
      label: row.label,
      value: formatFieldValue(row.value),
      wide: Boolean(row.wide)
    }))
    .filter((row) => row.value !== DEFAULT_EMPTY_TEXT);
}

function buildHistoryRow(item) {
  return {
    id: normalizeString(getText(item, ['Id', 'ID', 'id']) || Math.random().toString(36)),
    sequence: formatFieldValue(getText(item, ['Sequence', 'sequence'])),
    status: formatFieldValue(getText(item, ['Status', 'status'])),
    auditor: formatFieldValue(getText(item, ['Auditor', 'auditor', '审核人'])),
    auditDate: formatFieldValue(getText(item, ['AuditDate', 'auditDate'])),
    auditResult: formatResultText(getText(item, ['AuditResult', 'auditResult'])),
    comments: normalizeHtmlContent(getText(item, ['Comments', 'comments']))
  };
}

function buildAttachmentRow(item) {
  return {
    id: normalizeString(getText(item, ['Id', 'ID', 'id']) || Math.random().toString(36)),
    fileName: formatFieldValue(getText(item, ['FileName', 'filename'])),
    location: normalizeString(getText(item, ['Location', 'location']))
  };
}

function buildViewRow(item) {
  const statusInfo = resolveViewStatus(item);
  const daysRaw = getText(item, ['days', 'Days']);
  const rawName = normalizeString(getText(item, ['Name', 'name', '姓名']));
  return {
    id: normalizeString(getText(item, ['Id', 'ID', 'id']) || Math.random().toString(36)),
    name: formatFieldValue(rawName),
    nameInitial: rawName ? rawName.charAt(0) : '',
    avatarUrl: resolveCardAvatarUrl(getText(item, ['PhotoFile', 'photoFile'])),
    summary: joinText([getText(item, ['Class', 'class']), daysRaw ? `${daysRaw}天` : ''], ' / '),
    starDate: formatFieldValue(getText(item, ['starDate', 'StarDate', '开始'])),
    endDate: formatFieldValue(getText(item, ['endDate', 'EndDate', '结束'])),
    auditStatus: formatFieldValue(getText(item, ['auditStatus', 'AuditStatus'])),
    annual: formatFieldValue(getText(item, ['annual', 'Annual'])),
    applyDate: formatFieldValue(getText(item, ['applyDate', 'ApplyDate'])),
    remarks: normalizeHtmlContent(getText(item, ['remarks', 'Remarks'])),
    statusText: statusInfo.text,
    statusCls: statusInfo.cls
  };
}

function getAuditorText(detail, fallbackCard) {
  return formatFieldValue(
    getText(detail, ['Auditor', 'auditor', '审核人']) ||
    getText(fallbackCard && fallbackCard.raw, ['Auditor', 'auditor', '审核人']) ||
    (fallbackCard && fallbackCard.auditor)
  );
}

// 旧版下拉外的历史类别原样保留为首项，避免打开弹窗时被误清空
function buildClassOptions(currentClass) {
  const options = LEAVE_CLASS_OPTIONS.slice();
  const current = normalizeString(currentClass);
  if (current && !options.some((option) => option.value === current)) {
    options.unshift({ value: current, label: current });
  }
  return options;
}

// 对齐旧页 #memos：按类别给出红色提示
function buildMemos(leaveClass) {
  const cls = normalizeString(leaveClass);
  if (!cls) {
    return '';
  }
  if (cls === '病假') {
    return TEXTS.memosSick;
  }
  return `${TEXTS.memosPrefix}${cls}${TEXTS.memosSuffix}`;
}

function buildDetailRowPairs(rows) {
  const pairs = [];
  let left = null;

  rows.forEach((row) => {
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
  const alpha = (0.28 * normalizedProgress).toFixed(3);
  const blur = (10 * normalizedProgress).toFixed(2);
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

function createInitialFormData() {
  return {
    auditor: '',
    leaveClass: '',
    leaveDays: '',
    starDate: '',
    endDate: '',
    reason: '',
    auditResult: '',
    auditOpinion: ''
  };
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  behaviors: [overlayBackIntercept],

  data: {
    texts: TEXTS,
    resultOptions: RESULT_OPTIONS,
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
    filterMode: FILTER_ALL,
    isSearchExpanded: false,
    isEntered: false,
    isLoading: false,
    isLoadingMore: false,
    hasListError: false,
    listLoadState: 'hidden',
    showLoadingOverlay: false,
    hasLoaded: false,
    listData: [],
    totalCount: 0,
    isPopupVisible: false,
    isPopupEntered: false,
    popupPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
    popupBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
    isPopupContentEntered: false,
    isDetailLoading: false,
    isSubmitting: false,
    activeIndex: -1,
    activeCard: null,
    detailInfo: {},
    detailRows: [],
    detailRowPairs: [],
    detailHistory: [],
    detailAttachments: [],
    detailTab: DETAIL_TAB_FLOW,
    detailAreaView: [],
    detailYearView: [],
    areaViewLoaded: false,
    yearViewLoaded: false,
    resultIndex: 0,
    classOptions: [],
    classIndex: 0,
    memos: '',
    formData: createInitialFormData()
  },

  onLoad() {
    this.syncNavLayout();
    this.loadList();
    this.saveUsedLog();
  },

  onShow() {
    this.syncNavLayout();
  },

  onPageScroll(e) {
    this._pageScrollTop = Math.max(0, Number((e && e.scrollTop) || 0));
  },

  onPullDownRefresh() {
    // 下拉刷新沿用已提交的查询快照，不读取正在编辑的输入
    this.getLeavePagination().reload(this._committedQuery || { filterMode: this.data.filterMode, keyword: '' });
  },

  onReachBottom() {
    if (this.data.isPopupVisible) {
      return;
    }
    this.getLeavePagination().loadMore();
  },

  onUnload() {
    this._disposed = true;
    ['_enterTimer', '_searchTimer', '_loadingOverlayTimer', '_popupEnterTimer', '_popupCloseTimer', '_popupContentTimer', '_attachTimer'].forEach((key) => {
      if (this[key]) {
        clearTimeout(this[key]);
        this[key] = null;
      }
    });
    if (this._pagination) {
      this._pagination.dispose();
      this._pagination = null;
    }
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

  /**
   * 对齐旧 UntitledTQ.Uselog → tqaj.SaveUsedlog → UsedlogTable。
   * Name/Login 由后端 session 解析，设备字段来自小程序系统信息。
   */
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
      // 旧页 MobileDetect.tablet()；小程序无可靠平板判定，留空
      device.tablet = '';
    } catch (error) {
      // 设备信息失败仍尝试写日志
    }

    return requestQuickApplyApi('/api/Document/SaveUsedlog', {
      page: USED_LOG_PAGE,
      platform: device.platform,
      width: device.width,
      height: device.height,
      mobile: device.mobile,
      phone: device.phone,
      os: device.os,
      tablet: device.tablet
    }).catch(() => {
      // 旧页 error 会 alert；此处静默失败，不打扰审核操作
    });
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

  scheduleLoadingOverlayExit() {
    if (this._loadingOverlayTimer) {
      clearTimeout(this._loadingOverlayTimer);
      this._loadingOverlayTimer = null;
    }
    this._loadingOverlayTimer = setTimeout(() => {
      this._loadingOverlayTimer = null;
      this.setData({ showLoadingOverlay: false });
    }, LOADING_EXIT_MS);
  },

  clearPopupTimers() {
    ['_popupEnterTimer', '_popupCloseTimer', '_popupContentTimer'].forEach((key) => {
      if (this[key]) {
        clearTimeout(this[key]);
        this[key] = null;
      }
    });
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
    if (!touch || (!this._popupTouchStartX && !this._popupTouchStartY)) {
      return;
    }
    const deltaX = (Number(touch.clientX) || 0) - this._popupTouchStartX;
    const deltaY = (Number(touch.clientY) || 0) - this._popupTouchStartY;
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
      this.closePopup();
      return;
    }
    if (offset > 0) {
      this.setPopupVisualState(0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      return;
    }
    this.setPopupVisualState(0, DRAWER_PANEL_TRANSITION, 1, DRAWER_BACKDROP_TRANSITION);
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
      popupPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
      popupBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
      isPopupContentEntered: false,
      isDetailLoading: false,
      isSubmitting: false,
      activeIndex: -1,
      activeCard: null,
      detailInfo: {},
      detailRows: [],
      detailRowPairs: [],
      detailHistory: [],
      detailAttachments: [],
      detailTab: DETAIL_TAB_FLOW,
      detailAreaView: [],
      detailYearView: [],
      areaViewLoaded: false,
      yearViewLoaded: false,
      resultIndex: 0,
      classOptions: [],
      classIndex: 0,
      memos: '',
      formData: createInitialFormData()
    }, extraData || {}));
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

  handleRequestFailure(result, fallbackMessage) {
    if (auth.isAuthFailure(result)) {
      auth.handleUnauthorized({ message: result.msg || '登录状态已失效，请重新登录', context: result.context, isCurrent: () => !this._disposed });
      return true;
    }
    wx.showToast({ title: (result && result.msg) || fallbackMessage || TEXTS.loadFailed, icon: 'none' });
    return true;
  },

  onFilterTap(e) {
    if (this.data.isLoading) {
      return;
    }
    const mode = normalizeString(e.currentTarget.dataset.mode) || FILTER_ALL;
    if (mode === this.data.filterMode) {
      return;
    }
    this.setData({ filterMode: mode });
    this.loadList();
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

  getLeavePagination() {
    if (!this._pagination) {
      this._pagination = createPagination({
        pageSize: DEFAULT_PAGE_SIZE,
        fetchPage: (request) => this.fetchLeavePage(request),
        onChange: (state, event) => this.applyLeavePagination(state, event)
      });
    }
    return this._pagination;
  },

  loadList(keywordOverride) {
    if (this._disposed) {
      return Promise.resolve();
    }
    // 筛选与关键字在提交时写入快照，追加与失败重试只使用快照，不读取正在编辑的输入
    const keyword = typeof keywordOverride === 'string'
      ? normalizeString(keywordOverride)
      : normalizeString(this.data.keyword);
    const query = { filterMode: this.data.filterMode, keyword };
    this._committedQuery = query;
    return this.getLeavePagination().reload(query);
  },

  retryLeaveList() {
    if (this._disposed || this.data.isLoading || this.data.isLoadingMore) {
      return;
    }
    return this.getLeavePagination().retry();
  },

  async fetchLeavePage({ query, pageNo, pageSize, loadedCount }) {
    const result = await requestQuickApplyApi(REQUEST_ENDPOINTS.list, {
      filterMode: query.filterMode,
      keyword: query.keyword,
      pageNo,
      pageSize
    });
    if (!result || typeof result !== 'object' || result.success === false) {
      const error = new Error((result && result.msg) || TEXTS.loadFailed);
      error.result = result;
      throw error;
    }

    const data = result.data || {};
    const list = await resolveCardAvatars(unwrapList(data).map((item, index) => buildListCard(item, loadedCount + index)));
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

  applyLeavePagination(state, event) {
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
      if (this._loadingOverlayTimer) {
        clearTimeout(this._loadingOverlayTimer);
        this._loadingOverlayTimer = null;
      }
      this.setData(Object.assign({}, loadingData, state.isLoading ? { showLoadingOverlay: true } : {}));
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
    this.scheduleLoadingOverlayExit();
    wx.stopPullDownRefresh();
  },

  // 对齐旧页 AuditClick：仅审核人本人或 tianxiuwan 可打开审批弹窗
  canAuditCard(card) {
    const raw = (card && card.raw) || {};
    const auditor = normalizeString(getText(raw, ['Auditor', 'auditor', '审核人']));
    const myLogin = identity.getOwnerKey();
    if (myLogin === 'tianxiuwan') {
      return true;
    }
    const myName = identity.getDisplayName();
    return !!myName && !!auditor && myName === auditor;
  },

  async onCardTap(e) {
    const index = Number(e.currentTarget.dataset.index);
    const activeCard = this.data.listData[index];
    if (!activeCard) {
      return;
    }

    if (!this.canAuditCard(activeCard)) {
      wx.showModal({ title: '提示', content: TEXTS.noPermission, showCancel: false, confirmText: '确定' });
      return;
    }

    this.clearPopupTimers();
    this.resetPopupDragState();
    this.lockPageScroll();
    this.resetPopupState({
      isPopupVisible: true,
      isPopupEntered: false,
      popupPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
      popupBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
      isDetailLoading: true,
      activeIndex: index,
      activeCard,
      detailInfo: {},
      detailRows: [],
      detailRowPairs: [],
      detailHistory: [],
      detailAttachments: [],
      detailTab: DETAIL_TAB_FLOW,
      detailAreaView: [],
      detailYearView: [],
      areaViewLoaded: false,
      yearViewLoaded: false,
      resultIndex: 0,
      classOptions: [],
      classIndex: 0,
      memos: '',
      formData: createInitialFormData()
    });
    this._popupEnterTimer = setTimeout(() => {
      this._popupEnterTimer = null;
      if (this.data.isPopupVisible) {
        this.setData({ isPopupEntered: true });
        this.setPopupVisualState(DRAWER_OPEN_TRANSLATE, DRAWER_PANEL_TRANSITION, 1, DRAWER_BACKDROP_TRANSITION);
      }
    }, POPUP_ENTER_DELAY_MS);

    await this.loadPopupData(activeCard);
  },

  async loadPopupData(card) {
    const raw = (card && card.raw) || {};
    const id = normalizeString(getText(raw, ['Id', 'ID', 'id']) || card.leaveId || card.id);

    try {
      const [detailResult, historyResult, attachResult] = await Promise.all([
        this.requestApi(REQUEST_ENDPOINTS.detail, { id, strID: id }, TEXTS.detailFailed).catch(() => null),
        this.requestApi(REQUEST_ENDPOINTS.history, { id, strID: id }, TEXTS.historyFailed).catch(() => null),
        this.requestApi(REQUEST_ENDPOINTS.attachments, { id, strID: id }, TEXTS.attachFailed).catch(() => null)
      ]);

      if (!this.data.isPopupVisible || this._popupCloseTimer) {
        return;
      }
      if (!detailResult) {
        this.closePopup();
        return;
      }

      const detailInfo = Object.assign({}, raw, unwrapRecord(detailResult.data));
      const detailRows = buildDetailRows(detailInfo);
      const detailHistory = historyResult ? unwrapList(historyResult.data).map(buildHistoryRow) : [];
      const detailAttachments = attachResult ? unwrapList(attachResult.data).map(buildAttachmentRow) : [];

      // 对齐旧页弹窗：类别/天数/起止/事由回显为可编辑表单初值
      const detailClass = normalizeString(getText(detailInfo, ['Class', 'class']));
      const classOptions = buildClassOptions(detailClass);
      const classIndex = Math.max(0, classOptions.findIndex((option) => option.value === detailClass));

      this.setData({
        isDetailLoading: false,
        detailInfo,
        detailRows,
        detailRowPairs: buildDetailRowPairs(detailRows),
        detailHistory,
        detailAttachments,
        classOptions,
        classIndex,
        memos: buildMemos(detailClass),
        formData: Object.assign(createInitialFormData(), {
          auditor: getAuditorText(detailInfo, card),
          leaveClass: detailClass,
          leaveDays: getText(detailInfo, ['Days', 'days']),
          starDate: getText(detailInfo, ['StarDate', 'starDate', '开始']),
          endDate: getText(detailInfo, ['EndDate', 'endDate', '结束']),
          reason: normalizeHtmlContent(getText(detailInfo, ['Remarks', 'remarks']))
        })
      });
      if (!this.data.isPopupContentEntered) {
        this.triggerPopupContentEnter(POPUP_CONTENT_ENTER_DELAY_MS);
      }
    } catch (error) {
      if (!this.data.isPopupVisible || this._popupCloseTimer) {
        return;
      }
      this.setData({ isDetailLoading: false });
      wx.showToast({ title: (error && error.message) || TEXTS.detailFailed, icon: 'none' });
    }
  },

  onDetailTabTap(e) {
    const tab = normalizeString(e.currentTarget.dataset.tab) || DETAIL_TAB_FLOW;
    if (tab === this.data.detailTab) {
      return;
    }
    this.setData({ detailTab: tab });
    if (tab === DETAIL_TAB_AREA) {
      this.loadAreaView();
    }
    if (tab === DETAIL_TAB_YEAR) {
      this.loadYearView();
    }
  },

  async loadAreaView() {
    const selection = this._viewSeq = (this._viewSeq || 0) + 1;
    const card = this.data.activeCard || {};
    const myArea = normalizeString(card.myArea || getText(this.data.detailInfo, ['MyArea', 'myarea', 'Area', 'area']));
    if (!myArea) {
      this.setData({ detailAreaView: [], areaViewLoaded: true });
      return;
    }
    try {
      const loaded = await pageCache.load(REQUEST_ENDPOINTS.areaView, { myArea, annual: currentYear() }, () => this.requestApi(REQUEST_ENDPOINTS.areaView, { myArea, annual: currentYear() }, TEXTS.areaViewFailed));
      if (!pageCache.isCurrent(loaded.token)) return;
      const result = loaded.value;
      if (this._disposed || selection !== this._viewSeq || !this.data.isPopupVisible) {
        return;
      }
      const list = result ? await resolveCardAvatars(unwrapList(result.data).map(buildViewRow)) : [];
      if (this._disposed || selection !== this._viewSeq || !this.data.isPopupVisible) {
        return;
      }
      this.setData({ detailAreaView: list, areaViewLoaded: true });
    } catch (error) {
      if (error.discarded) return;
      if (this._disposed || selection !== this._viewSeq || !this.data.isPopupVisible) {
        return;
      }
      this.setData({ detailAreaView: [], areaViewLoaded: false });
      wx.showToast({ title: (error && error.message) || TEXTS.areaViewFailed, icon: 'none' });
    }
  },

  async loadYearView() {
    const selection = this._viewSeq = (this._viewSeq || 0) + 1;
    const card = this.data.activeCard || {};
    const applyLogin = normalizeString(card.applyLogin || getText(this.data.detailInfo, ['Login', 'login']));
    if (!applyLogin) {
      this.setData({ detailYearView: [], yearViewLoaded: true });
      return;
    }
    try {
      const loaded = await pageCache.load(REQUEST_ENDPOINTS.historyView, { applyLogin, annual: currentYear() }, () => this.requestApi(REQUEST_ENDPOINTS.historyView, { applyLogin, annual: currentYear() }, TEXTS.yearViewFailed));
      if (!pageCache.isCurrent(loaded.token)) return;
      const result = loaded.value;
      if (this._disposed || selection !== this._viewSeq || !this.data.isPopupVisible) {
        return;
      }
      const list = result ? await resolveCardAvatars(unwrapList(result.data).map(buildViewRow)) : [];
      if (this._disposed || selection !== this._viewSeq || !this.data.isPopupVisible) {
        return;
      }
      this.setData({ detailYearView: list, yearViewLoaded: true });
    } catch (error) {
      if (error.discarded) return;
      if (this._disposed || selection !== this._viewSeq || !this.data.isPopupVisible) {
        return;
      }
      this.setData({ detailYearView: [], yearViewLoaded: false });
      wx.showToast({ title: (error && error.message) || TEXTS.yearViewFailed, icon: 'none' });
    }
  },

  onAttachmentTap(e) {
    const location = normalizeString(e.currentTarget.dataset.location);
    if (!location) {
      wx.showToast({ title: TEXTS.attachOpenFailed, icon: 'none' });
      return;
    }
    wx.showLoading({ title: '下载中...' });
    downloads.downloadFile({
      isCurrent: () => !this._disposed,
      url: location,
      success: (res) => {
        wx.hideLoading();
        if (res.statusCode === 200) {
          wx.openDocument({
            filePath: res.tempFilePath,
            showMenu: true,
            fail: () => {
              wx.showToast({ title: TEXTS.attachOpenFailed, icon: 'none' });
            }
          });
        } else {
          wx.showToast({ title: TEXTS.attachOpenFailed, icon: 'none' });
        }
      },
      fail: () => {
        wx.hideLoading();
        wx.showToast({ title: TEXTS.attachOpenFailed, icon: 'none' });
      }
    });
  },

  // 对齐旧页 attachDeleteClick：仅申请人本人可删除，删除前确认，成功后刷新附件列表
  async onAttachmentDelete(e) {
    const attachId = normalizeString(e.currentTarget.dataset.id);
    const fileName = normalizeString(e.currentTarget.dataset.name);
    if (!attachId) {
      return;
    }
    const activeCard = this.data.activeCard || {};
    const raw = activeCard.raw || {};
    const leaveId = normalizeString(getText(raw, ['Id', 'ID', 'id']) || activeCard.leaveId || activeCard.id);
    const applyLogin = normalizeString(getText(this.data.detailInfo, ['Login', 'login']) || activeCard.applyLogin);
    if (!applyLogin || applyLogin !== identity.getOwnerKey()) {
      wx.showToast({ title: TEXTS.deleteNoPermission, icon: 'none' });
      return;
    }

    const confirmed = await new Promise((resolve) => {
      wx.showModal({
        title: '提示',
        content: TEXTS.deleteConfirm,
        success: (res) => resolve(!!res.confirm),
        fail: () => resolve(false)
      });
    });
    if (!confirmed) {
      wx.showToast({ title: TEXTS.deleteCanceled, icon: 'none' });
      return;
    }

    try {
      const result = await this.requestApi(
        REQUEST_ENDPOINTS.deleteAttachment,
        { id: leaveId, attachmentId: attachId, fileName },
        TEXTS.deleteFailed
      );
      if (!result) {
        return;
      }
      wx.showToast({ title: result.msg || TEXTS.deleteSuccess, icon: 'success' });
      await this.reloadAttachments(leaveId);
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.deleteFailed, icon: 'none' });
    }
  },

  async reloadAttachments(leaveId) {
    const attachResult = await this.requestApi(REQUEST_ENDPOINTS.attachments, { id: leaveId, strID: leaveId }, TEXTS.attachFailed).catch(() => null);
    if (!this.data.isPopupVisible || this._popupCloseTimer) {
      return;
    }
    if (attachResult) {
      this.setData({ detailAttachments: unwrapList(attachResult.data).map(buildAttachmentRow) });
    }
  },

  onListAvatarError(e) {
    const index = Number(e.currentTarget.dataset.index);
    const item = this.data.listData[index];
    if (!item || item.avatarUrl !== e.currentTarget.dataset.src) {
      return;
    }
    const payload = {};
    payload[`listData[${index}].avatarUrl`] = '';
    this.setData(payload);
  },

  onViewAvatarError(e) {
    const tab = normalizeString(e.currentTarget.dataset.tab);
    const index = Number(e.currentTarget.dataset.index);
    const key = tab === DETAIL_TAB_YEAR ? 'detailYearView' : 'detailAreaView';
    const list = this.data[key] || [];
    const item = list[index];
    if (!item || item.avatarUrl !== e.currentTarget.dataset.src) {
      return;
    }
    const payload = {};
    payload[`${key}[${index}].avatarUrl`] = '';
    this.setData(payload);
  },

  onClassChange(e) {
    const classIndex = Number(e.detail.value) || 0;
    const option = this.data.classOptions[classIndex];
    const leaveClass = option ? option.value : '';
    this.setData({
      classIndex,
      'formData.leaveClass': leaveClass,
      memos: buildMemos(leaveClass)
    });
  },

  onLeaveDaysInput(e) {
    this.setData({
      'formData.leaveDays': normalizeString(e.detail.value)
    });
  },

  onStarDateChange(e) {
    this.setData({
      'formData.starDate': normalizeString(e.detail.value)
    });
  },

  onReasonInput(e) {
    this.setData({
      'formData.reason': normalizeString(e.detail.value)
    });
  },

  onResultChange(e) {
    const resultIndex = Number(e.detail.value) || 0;
    const auditResult = normalizeString(RESULT_OPTIONS[resultIndex]);
    this.setData({
      resultIndex,
      'formData.auditResult': resultIndex > 0 ? auditResult : ''
    });
  },

  onAuditOpinionInput(e) {
    this.setData({
      'formData.auditOpinion': normalizeString(e.detail.value)
    });
  },

  async submitAudit() {
    if (this.data.isDetailLoading || this.data.isSubmitting) {
      return;
    }

    const formData = this.data.formData || createInitialFormData();
    const auditResult = normalizeString(formData.auditResult);
    if (!auditResult) {
      wx.showToast({ title: TEXTS.resultRequired, icon: 'none' });
      return;
    }

    // 对齐旧页 adultSave：提交前确认，取消则提示
    const confirmed = await new Promise((resolve) => {
      wx.showModal({
        title: '提示',
        content: TEXTS.saveConfirm,
        success: (res) => resolve(!!res.confirm),
        fail: () => resolve(false)
      });
    });
    if (!confirmed) {
      wx.showToast({ title: TEXTS.saveCanceled, icon: 'none' });
      return;
    }

    const activeCard = this.data.activeCard || {};
    const raw = activeCard.raw || {};
    const id = normalizeString(getText(raw, ['Id', 'ID', 'id']) || activeCard.leaveId || activeCard.id);
    const sequence = normalizeString(getText(raw, ['Sequence', 'sequence']) || activeCard.sequence);
    const auditOpinion = normalizeString(formData.auditOpinion);
    const detailInfo = this.data.detailInfo || {};

    this.setData({ isSubmitting: true });

    try {
      const result = await this.requestApi(
        REQUEST_ENDPOINTS.save,
        {
          id,
          strID: id,
          auditSequence: sequence,
          sequence,
          auditResult,
          auditAdvice: auditOpinion,
          advice: auditOpinion,
          auditOpinion,
          remark: auditOpinion,
          remarks: auditOpinion,
          // 对齐旧页 adultSave：类别/天数/起止取审核人修改后的表单值（事由旧版不回传，保持一致）
          class: normalizeString(formData.leaveClass),
          days: normalizeString(formData.leaveDays),
          starDate: normalizeString(formData.starDate),
          endDate: normalizeString(formData.endDate),
          applyLogin: getText(detailInfo, ['Login', 'login']) || activeCard.applyLogin
        },
        TEXTS.saveFailed
      );

      if (!result) {
        return;
      }

      wx.showToast({ title: result.msg || TEXTS.saveSuccess, icon: 'success' });
      this.closePopup();
      await this.loadList();
    } catch (error) {
      wx.showToast({ title: (error && error.message) || TEXTS.saveFailed, icon: 'none' });
    } finally {
      this.setData({ isSubmitting: false });
    }
  },

  closePopup() {
    this._viewSeq = (this._viewSeq || 0) + 1;
    if (!this.data.isPopupVisible) {
      return;
    }

    this.clearPopupTimers();
    this.resetPopupDragState();
    this.setData({
      isPopupEntered: false,
      isDetailLoading: false,
      isSubmitting: false
    });
    this.setPopupVisualState(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION, 0, DRAWER_BACKDROP_TRANSITION);
    this._popupCloseTimer = setTimeout(() => {
      this._popupCloseTimer = null;
      this.resetPopupState();
      this.releasePageScrollLock();
    }, POPUP_EXIT_MS);
  },

  noop() {},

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

}, {"title":"休假审批","customNavigation":true}));
