const cache = require('../../../utils/cache/index');
const auth = require('../../../utils/auth');
const { createPagination } = require('../../../utils/pagination');
var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

const {
  DEFAULT_EMPTY_TEXT,
  formatFieldValue,
  getNavLayout,
  normalizeString,
  requestQuickApplyApi
} = require('../../Apply/quickapply/common');

const LIST_ENDPOINT = '/api/HomeDashboard/GetPendingArrangementList';
const DETAIL_ENDPOINT = '/api/HomeDashboard/GetPendingArrangementDetail';
const SEARCH_OPTIONS_ENDPOINT = '/api/HomeDashboard/GetPendingArrangementSearchOptions';
const CUSTOMER_ENDPOINT = '/api/HomeDashboard/SearchPendingArrangementCustomers';
const DEVICE_ENDPOINT = '/api/HomeDashboard/GetPendingArrangementCustomerDevices';
const WORKER_ENDPOINT = '/api/HomeDashboard/GetPendingArrangementWorkers';
const CREATE_ENDPOINT = '/api/HomeDashboard/CreatePendingArrangement';
const SAVE_ENDPOINT = '/api/HomeDashboard/SavePendingArrangement';
const ENTER_DELAY_MS = 80;
const LIST_LEAVE_MS = 180;
const DEFAULT_PAGE_SIZE = 20;
const SKELETON_ROWS = [0, 1, 2, 3];
const DEFAULT_ALL_OPTION = 'All';
const DETAIL_PAGE = '/pages/Home/BlackboardPending/Detail/Detail';
const SEARCH_PICKER_FIELDS = ['area', 'region', 'bu', 'producer', 'apparatusModel', 'projection', 'status'];
const SEARCH_LINKAGE_FIELDS = ['area', 'region', 'bu', 'producer', 'projection', 'status'];
const DETAIL_MODE_EDIT = 'edit';
const DETAIL_MODE_DISPATCH = 'dispatch';
const DETAIL_TAB_TRANSITION_MS = 160;
const DRAWER_ANIMATION_MS = 320;
const DRAWER_REBOUND_MS = 220;
// 按需挂载的抽屉：挂载渲染完成后再等一小段才切到打开态，保证过渡有起点
const DRAWER_ENTER_DELAY_MS = 24;
const DRAWER_CLOSE_THRESHOLD = 72;
const DRAWER_VERTICAL_RATIO = 1.2;
const DRAWER_PROGRESS_DISTANCE = DRAWER_CLOSE_THRESHOLD * 3;
const DRAWER_HIDDEN_TRANSLATE = '100%';
const DRAWER_OPEN_TRANSLATE = '0px';
const DRAWER_PANEL_TRANSITION = `transform ${DRAWER_ANIMATION_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
const DRAWER_REBOUND_TRANSITION = `transform ${DRAWER_REBOUND_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
// 遮罩的模糊与压暗固定为终态（写在 WXSS），进度只驱动 opacity：合成层动画，不逐帧重算整屏模糊半径
const DRAWER_BACKDROP_TRANSITION = `opacity ${DRAWER_ANIMATION_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
const DRAWER_BACKDROP_REBOUND_TRANSITION = `opacity ${DRAWER_REBOUND_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;

// persistent：抽屉常驻挂载（WXML 不用 wx:if），打开时只切换可见与位移，不在点击那一帧现建整棵表单；
// scrollSelector：常驻抽屉的内容滚动区，收起后归零
const DRAWER_CONFIGS = {
  search: {
    visibleField: 'searchVisible',
    enteredField: 'searchEntered',
    styleField: 'searchPanelStyle',
    backdropStyleField: 'searchBackdropStyle',
    persistent: true,
    scrollSelector: '.filter-scroll',
    enterTimerProp: '_searchEnterTimer',
    closeTimerProp: '_searchCloseTimer'
  },
  add: {
    visibleField: 'addVisible',
    enteredField: 'addEntered',
    styleField: 'addPanelStyle',
    backdropStyleField: 'addBackdropStyle',
    enterTimerProp: '_addEnterTimer',
    closeTimerProp: '_addCloseTimer'
  }
};

const SORT_OPTIONS = [
  { key: 'customerName', label: '\u540d\u79f0' },
  { key: 'region', label: '\u4f4d\u7f6e' },
  { key: 'apparatusModel', label: '\u8bbe\u5907' },
  { key: 'startDate', label: '\u65f6\u95f4' }
];
const DEFAULT_SORT_KEY = 'startDate';
const DEFAULT_SORT_DIRECTION = 'desc';
// 排序行文字（选项与升降序，23rpx、行高 1）的字面居中校准：行框里的基线按首选字体（多为系统西文字体）的上下伸高取整后摆放，
// 中文字形来自回退字体、画在同一条基线上，字面中心并不在行框正中；偏差随机型字体和字号取整而变（多数偏上零点几到一像素多，也有偏下的），
// 写死偏移量不可靠。中文字面中心在基线上方约 0.36–0.38em（思源黑体 / Noto 为 0.38），按本机实测的基线位置算出下移量（见 measureSortTextShift）
const CJK_FACE_CENTER_EM = 0.37;

// 滚动联动（导航实底、导航数量胶囊、排序吸顶）：Hero 入场稳定后缓存元素相对页面顶部的坐标，
// onPageScroll 内直接比较 scrollTop，只在状态翻转时 setData，不再每次滚动都等一次节点查询。
// 排序行的“跟随与吸住”交给 position: sticky 在渲染层原生完成（零延迟、无换位）；到线换玻璃外观也在渲染层，
// 由 sort-dock.wxs 逐帧判定、同帧切换。逻辑层的 isSortSticky 只用于无障碍属性，并在程序滚动（没有触摸）时提醒 WXS 重新判定。
const NAV_SOLID_SCROLL_TOP = 4;
// 摘要胶囊底边滚入导航后显示导航数量胶囊，保留 4px 容差（与参考稿一致）
const NAV_COUNT_TOLERANCE = 4;
// 导航数量胶囊与吸顶判定的回差：打开后要回退超过这段距离才收起，避免在阈值附近来回翻转（sort-dock.wxs 的 HYSTERESIS 与此一致）
const SCROLL_STATE_HYSTERESIS = 6;
// 回到顶部按钮：滚过这段距离后在右下角出现（与 VisitPlanBrowse 的阈值一致）
const BACK_TOP_SCROLL_TOP = 400;
// 导航数量胶囊按位数定宽（数字等宽），标题整组左移半个“间距 + 胶囊”，组合保持居中；与 WXSS 同步
const NAV_BADGE_GAP_RPX = 10;
const NAV_BADGE_MIN_WIDTH_RPX = 38;
const NAV_BADGE_PADDING_RPX = 20;
const NAV_BADGE_DIGIT_RPX = 12;

const TEXTS = {
  pageTitle: '\u5f85\u5b89\u6392\u4e8b\u9879',
  sectionTitle: '\u5c0f\u9ed1\u677f\u5f85\u5b89\u6392',
  sectionSubtitle: '\u4fdd\u7559\u5217\u8868\u6392\u5e8f\uff0c\u901a\u8fc7\u9876\u90e8\u641c\u7d22\u6309\u94ae\u8fdb\u884c\u6761\u4ef6\u68c0\u7d22',
  countPrefix: '\u5171 ',
  countSuffix: ' \u6761\u5f85\u5b89\u6392',
  // 卡底分色图例：与卡片底色一一对应（绿=合同正常，黄=需区域经理派工，灰=已派工）
  legendSuccess: '合同正常',
  legendWarning: '需区域经理派工',
  legendPlain: '已派工',
  addAction: '\u6dfb\u52a0',
  searchAction: '\u641c\u7d22',
  sortLabel: '\u6392\u5e8f\u65b9\u5f0f',
  sortAsc: '\u5347\u5e8f',
  sortDesc: '\u964d\u5e8f',
  emptyTitle: '\u6682\u65e0\u5f85\u5b89\u6392\u8bb0\u5f55',
  emptySubtitle: '\u53ef\u4ee5\u70b9\u51fb\u641c\u7d22\u8c03\u6574\u6761\u4ef6\uff0c\u6216\u901a\u8fc7\u6dfb\u52a0\u6309\u94ae\u5f55\u5165\u65b0\u8bb0\u5f55',
  // 空状态：命中筛选但无结果时换一套文案与操作
  emptyFilteredTitle: '没有找到匹配的安排',
  emptyFilteredSubtitle: '试试减少筛选条件，或换个关键词再找找',
  emptyAddAction: '添加安排',
  emptyClearAction: '清除筛选',
  emptyAdjustAction: '调整条件',
  loadingMore: '\u52a0\u8f7d\u4e2d...',
  noMore: '\u6ca1\u6709\u66f4\u591a\u4e86',
  loadFailed: '\u52a0\u8f7d\u5f85\u5b89\u6392\u4e8b\u9879\u5931\u8d25',
  retryHint: '请重试刷新列表',
  retryRefresh: '重试刷新',
  retrying: '正在加载...',
  bindRequired: '\u8bf7\u5148\u7ed1\u5b9a\u5458\u5de5\u8d26\u53f7',
  detailTitle: '\u4e8b\u9879\u8be6\u60c5',
  detailEditTitle: '\u5c0f\u9ed1\u677f\u4fee\u6539',
  detailDispatchTitle: '\u5c0f\u9ed1\u677f\u6d3e\u5de5',
  detailEditAction: 'Edit',
  detailDispatchAction: 'RefNo',
  addTitle: '\u5c0f\u9ed1\u677f\u65b0\u589e',
  searchTitle: '\u6761\u4ef6\u641c\u7d22',
  searchSubtitle: '\u6837\u5f0f\u4e0e\u672c\u4eba\u5f85\u529e\u5f39\u5c42\u4fdd\u6301\u4e00\u81f4\uff0c\u7559\u7a7a\u5219\u4e0d\u9650\u5236',
  keywordLabel: '\u5173\u952e\u5b57',
  keywordPlaceholder: '\u641c\u7d22\u5ba2\u6237\u3001\u8bbe\u5907\u3001\u9879\u76ee\u6216 RefNo',
  searchSubmitAction: '\u5f00\u59cb\u67e5\u8be2',
  searchResetAction: '\u91cd\u7f6e\u6761\u4ef6',
  allOption: 'All',
  areaLabel: '\u533a\u57df',
  regionLabel: '\u7701\u4efd',
  buLabel: 'BU',
  producerLabel: '\u5382\u5bb6',
  customerLabel: '\u7528\u6237',
  deviceSearchLabel: '\u8bbe\u5907',
  projectionSearchLabel: '\u9879\u76ee',
  statusSearchLabel: '\u72b6\u6001',
  startDateFromLabel: '\u5f00\u59cb\u65e5\u671f\u4ece',
  startDateToLabel: '\u5f00\u59cb\u65e5\u671f\u81f3',
  endDateFromLabel: '\u7ed3\u675f\u65e5\u671f\u4ece',
  endDateToLabel: '\u7ed3\u675f\u65e5\u671f\u81f3',
  inputPlaceholder: '\u8f93\u5165\u5173\u952e\u5b57',
  projectionPlaceholder: '\u8bf7\u8f93\u5165\u9879\u76ee',
  statusPlaceholder: '\u4f8b\u5982\uff1a\u662f / \u5426',
  customerKeywordLabel: '\u5173\u952e\u8bcd',
  customerKeywordPlaceholder: '\u8f93\u5165\u7528\u6237\u5173\u952e\u8bcd',
  customerSearchAction: '\u67e5\u8be2',
  deviceLabel: '\u8bbe\u5907',
  engineerLabel: '\u5de5\u7a0b\u5e08',
  projectionLabel: '\u9879\u76ee',
  statusLabel: '\u72b6\u6001',
  startDateLabel: '\u5f00\u59cb\u65e5\u671f',
  endDateLabel: '\u7ed3\u675f\u65e5\u671f',
  swoLabel: 'SWO',
  swoDateLabel: '\u6d3e\u5355\u65e5\u671f',
  dispatchDateLabel: '\u51fa\u53d1\u65e5\u671f',
  workTimeLabel: '\u5efa\u8bae\u5de5\u65f6',
  dateSummaryLabel: '\u65e5\u671f',
  closeAction: '\u5173\u95ed',
  memoLabel: '\u5907\u6ce8',
  memoPlaceholder: '\u53ef\u9009\uff0c\u8865\u5145\u76f8\u5173\u8bf4\u660e',
  selectCustomer: '\u8bf7\u5148\u641c\u7d22\u7528\u6237',
  selectDevice: '\u8bf7\u5148\u9009\u62e9\u7528\u6237',
  selectEngineer: '\u8bf7\u9009\u62e9\u5de5\u7a0b\u5e08',
  searchingCustomers: '\u6b63\u5728\u67e5\u627e\u7528\u6237...',
  loadingDevices: '\u6b63\u5728\u52a0\u8f7d\u8bbe\u5907...',
  loadingWorkers: '\u6b63\u5728\u52a0\u8f7d\u5de5\u7a0b\u5e08...',
  submitAction: '\u4fdd\u5b58',
  submittingAction: '\u4fdd\u5b58\u4e2d...',
  cancelAction: '\u53d6\u6d88',
  customerSearchEmpty: '\u8bf7\u5148\u8f93\u5165\u7528\u6237\u5173\u952e\u8bcd',
  customerEmpty: '\u672a\u641c\u5230\u5339\u914d\u7528\u6237',
  deviceEmpty: '\u8be5\u7528\u6237\u6682\u65e0\u5728\u7528\u8bbe\u5907',
  workerEmpty: '\u672a\u67e5\u5230\u53ef\u7528\u5de5\u7a0b\u5e08',
  createSuccess: '\u65b0\u589e\u6210\u529f',
  createFailed: '\u65b0\u589e\u5931\u8d25',
  createConfirmTitle: '\u5c0f\u9ed1\u677f\u65b0\u589e',
  createConfirmContent: '\u786e\u8ba4\u4fdd\u5b58\u5f53\u524d\u5c0f\u9ed1\u677f\u8bb0\u5f55\u5417\uff1f',
  createCancelled: '\u5df2\u53d6\u6d88\u4fdd\u5b58',
  saveSuccess: '\u4fdd\u5b58\u6210\u529f',
  saveFailed: '\u4fdd\u5b58\u5931\u8d25',
  apparatusRequired: '\u8bf7\u5148\u9009\u62e9\u8bbe\u5907',
  projectionRequired: '\u8bf7\u8f93\u5165\u9879\u76ee',
  startDateRequired: '\u8bf7\u9009\u62e9\u5f00\u59cb\u65e5\u671f',
  dispatchDateRequired: '\u8bf7\u9009\u62e9\u51fa\u53d1\u65e5\u671f',
  dispatchEngineerRequired: '\u8bf7\u9009\u62e9\u5de5\u7a0b\u5e08',
  refNoLabel: '\u53c2\u8003\u53f7',
  locationLabel: '\u4f4d\u7f6e',
  producerBuLabel: '\u5382\u5bb6 / BU',
  scheduleLabel: '\u65f6\u95f4',
  contractStatusLabel: '\u5408\u540c\u72b6\u6001',
  dispatchTimeLabel: '\u6d3e\u5de5\u65f6\u95f4',
  dispatchLabel: '\u6d3e\u5de5',
  engineerShortLabel: '\u5de5\u7a0b\u5e08',
  statusShortLabel: '\u72b6\u6001',
  detailMemoLabel: '\u5907\u6ce8',
  detailSummaryTitle: '\u5f53\u524d\u8bb0\u5f55',
  detailEditSectionTitle: '\u4fee\u6539\u4fe1\u606f',
  detailDispatchSectionTitle: '\u6d3e\u5de5\u4fe1\u606f',
  detailLoadFailed: '\u83b7\u53d6\u5c0f\u9ed1\u677f\u8be6\u60c5\u5931\u8d25',
  loadingDetail: '\u52a0\u8f7d\u4e2d...'
};

// 胶囊文案按分色结论取值，与卡底图例同源，避免两处文案漂移
const PENDING_TONE_LABELS = {
  success: TEXTS.legendSuccess,
  warning: TEXTS.legendWarning,
  plain: TEXTS.legendPlain
};

// 卡片入场动画：与 TravelList 同族的三档景深错峰（近/中/远），壳层承载动画
const CARD_DEPTH_COUNT = 3;
const CARD_ENTER_BASE_DELAY_MS = 120;
const CARD_ENTER_STEP_MS = 84;
const CARD_ENTER_DEPTH_STEP_MS = 28;

function createDefaultForm() {
  return {
    customerId: '',
    customerName: '',
    sApparatusId: '',
    apparatusModel: '',
    projection: '',
    status: '',
    engineer: '',
    startDate: '',
    endDate: '',
    swo: '',
    swoDate: '',
    memo: ''
  };
}

function createDefaultDetailForm() {
  return {
    projection: '',
    engineer: '',
    engineerLogin: '',
    startDate: '',
    endDate: '',
    status: '',
    memo: '',
    swo: '',
    swoDate: '',
    refNoDate: '',
    refNoEngineer: '',
    refNoEngineerLogin: '',
    refNoManhour: ''
  };
}

function createDefaultSearchForm() {
  return {
    keyword: '',
    area: '',
    region: '',
    bu: '',
    producer: '',
    customerName: '',
    apparatusModel: '',
    projection: '',
    status: '',
    startDateFrom: '',
    startDateTo: '',
    endDateFrom: '',
    endDateTo: ''
  };
}

function createDefaultSearchOptionLists() {
  return {
    area: [DEFAULT_ALL_OPTION],
    region: [DEFAULT_ALL_OPTION],
    bu: [DEFAULT_ALL_OPTION],
    producer: [DEFAULT_ALL_OPTION],
    apparatusModel: [DEFAULT_ALL_OPTION],
    projection: [DEFAULT_ALL_OPTION],
    status: [DEFAULT_ALL_OPTION]
  };
}

function createDefaultSearchPickerIndexes() {
  return {
    area: 0,
    region: 0,
    bu: 0,
    producer: 0,
    apparatusModel: 0,
    projection: 0,
    status: 0
  };
}

function getDetailModeTabIndex(mode) {
  return mode === DETAIL_MODE_DISPATCH ? 1 : 0;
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

// 遮罩底层（drawer-backdrop）的进度样式：0 = 页面清晰，1 = 终态模糊压暗；拖拽时随面板位置连续变化
function buildDrawerBackdropStyle(progress, transition) {
  return `opacity: ${clampDrawerProgress(progress).toFixed(3)}; transition: ${transition || 'none'};`;
}

// 导航数量胶囊宽度按位数计算；标题平移量取“间距 + 胶囊宽”的一半，标题与胶囊整体居中
function buildNavBadgeLayout(totalCount) {
  const digits = String(Math.max(0, Math.floor(Number(totalCount) || 0))).length;
  const navBadgeWidth = Math.max(NAV_BADGE_MIN_WIDTH_RPX, NAV_BADGE_PADDING_RPX + digits * NAV_BADGE_DIGIT_RPX);
  return {
    navBadgeWidth,
    navTitleShift: (NAV_BADGE_GAP_RPX + navBadgeWidth) / 2
  };
}

// 由页面坐标和当前 scrollTop 直接得出三个滚动状态。排序行的位置由 position: sticky 原生跟随，
// isSortSticky 是逻辑层的吸顶判定（有往返延迟，不直接切换样式，玻璃样式由 sort-dock.wxs 按同样的阈值与回差在渲染层切换）：
// 滚到吸顶线即为 true，回退超过 SCROLL_STATE_HYSTERESIS 才还原（回差），缓慢拖动时手指的细微抖动不会来回翻转。
// Hero 入场前卡片不可见，不显示导航数量胶囊；吸顶行就位前不判定吸顶。
function buildScrollState(metrics, scrollTop, heroEntered, prev) {
  const top = Math.max(0, Number(scrollTop) || 0);
  const slack = (wasOn) => (wasOn ? SCROLL_STATE_HYSTERESIS : 0);
  return {
    isNavSolid: top > NAV_SOLID_SCROLL_TOP,
    isNavCountVisible: !!heroEntered && top > metrics.countAt - slack(prev.isNavCountVisible),
    isSortSticky: !!metrics.dockReady && top >= metrics.stickAt - slack(prev.isSortSticky),
    isBackTopVisible: top > BACK_TOP_SCROLL_TOP - slack(prev.isBackTopVisible)
  };
}

// 计算样式里的 transform 为 none 或单位矩阵：Hero 的入场位移与缩放已经走完，此时测得的坐标才可缓存
function isIdentityTransform(value) {
  const text = normalizeString(value).replace(/\s+/g, '');
  return !text || text === 'none' || text === 'matrix(1,0,0,1,0,0)';
}

function getDrawerBackdropProgress(offset) {
  return 1 - clampDrawerProgress((Number(offset) || 0) / DRAWER_PROGRESS_DISTANCE);
}

function shouldCloseDrawer(deltaX, deltaY) {
  return deltaY > DRAWER_CLOSE_THRESHOLD && Math.abs(deltaY) > Math.abs(deltaX) * DRAWER_VERTICAL_RATIO;
}

function normalizeSearchOptionList(values) {
  const map = Object.create(null);
  const list = [DEFAULT_ALL_OPTION];

  (Array.isArray(values) ? values : []).forEach((item) => {
    const value = normalizeString(item);
    const key = value.toLowerCase();
    if (!value || key === 'all' || map[key]) {
      return;
    }

    map[key] = true;
    list.push(value);
  });

  return list;
}

function findSearchOptionIndex(options, value) {
  const normalizedValue = normalizeString(value);
  if (!normalizedValue) {
    return 0;
  }

  const index = (Array.isArray(options) ? options : []).findIndex((item) => normalizeString(item) === normalizedValue);
  return index >= 0 ? index : 0;
}

function buildSearchOptionsRequest(searchForm) {
  const normalizedForm = cloneSearchForm(searchForm);
  return {
    area: normalizedForm.area,
    region: normalizedForm.region,
    bu: normalizedForm.bu,
    producer: normalizedForm.producer,
    apparatusModel: normalizedForm.apparatusModel,
    projection: normalizedForm.projection,
    status: normalizedForm.status
  };
}

// 两份条件的下拉选项请求参数一致时，选项列表可以互相复用
function isSameSearchOptionsRequest(formA, formB) {
  const a = buildSearchOptionsRequest(formA);
  const b = buildSearchOptionsRequest(formB);
  return Object.keys(a).every((key) => a[key] === b[key]);
}

// 只有 All 的占位列表：选项还没加载过
function isPlaceholderSearchOptionLists(lists) {
  return SEARCH_PICKER_FIELDS.every((field) => !lists || !Array.isArray(lists[field]) || lists[field].length <= 1);
}

function buildSearchOptionLists(data) {
  return {
    area: normalizeSearchOptionList(data.areaOptions || data.AreaOptions),
    region: normalizeSearchOptionList(data.regionOptions || data.RegionOptions),
    bu: normalizeSearchOptionList(data.buOptions || data.BuOptions),
    producer: normalizeSearchOptionList(data.producerOptions || data.ProducerOptions),
    apparatusModel: normalizeSearchOptionList(data.apparatusModelOptions || data.ApparatusModelOptions),
    projection: normalizeSearchOptionList(data.projectionOptions || data.ProjectionOptions),
    status: normalizeSearchOptionList(data.statusOptions || data.StatusOptions)
  };
}

function buildSearchOptionState(searchForm, searchOptionLists) {
  const nextSearchForm = cloneSearchForm(searchForm);
  const searchPickerIndexes = createDefaultSearchPickerIndexes();

  SEARCH_PICKER_FIELDS.forEach((field) => {
    const selectedValue = normalizeString(nextSearchForm[field]);
    const index = findSearchOptionIndex(searchOptionLists[field], selectedValue);

    searchPickerIndexes[field] = index;
    if (selectedValue && index === 0) {
      nextSearchForm[field] = '';
    }
  });

  return {
    searchOptionLists,
    searchPickerIndexes,
    searchForm: nextSearchForm
  };
}

function normalizeSortDirection(direction) {
  return normalizeString(direction).toLowerCase() === 'desc' ? 'desc' : 'asc';
}

function normalizeSearchForm(form) {
  const source = form || {};
  return {
    keyword: normalizeString(source.keyword),
    area: normalizeString(source.area),
    region: normalizeString(source.region),
    bu: normalizeString(source.bu),
    producer: normalizeString(source.producer),
    customerName: normalizeString(source.customerName),
    apparatusModel: normalizeString(source.apparatusModel),
    projection: normalizeString(source.projection),
    status: normalizeString(source.status),
    startDateFrom: normalizeString(source.startDateFrom),
    startDateTo: normalizeString(source.startDateTo),
    endDateFrom: normalizeString(source.endDateFrom),
    endDateTo: normalizeString(source.endDateTo)
  };
}

function cloneSearchForm(form) {
  return Object.assign(createDefaultSearchForm(), normalizeSearchForm(form));
}

function getSearchFilterCount(form) {
  return Object.keys(normalizeSearchForm(form)).reduce((count, key) => {
    return normalizeString(form && form[key]) ? count + 1 : count;
  }, 0);
}

function joinMeaningfulParts(parts) {
  return parts.filter((item) => item && item !== DEFAULT_EMPTY_TEXT).join(' / ') || DEFAULT_EMPTY_TEXT;
}

function formatDateRange(startDate, endDate) {
  const start = formatFieldValue(startDate);
  const end = formatFieldValue(endDate);

  if (start !== DEFAULT_EMPTY_TEXT && end !== DEFAULT_EMPTY_TEXT) {
    return `${start} ~ ${end}`;
  }

  return start !== DEFAULT_EMPTY_TEXT ? start : end;
}

function formatPairSummary(primaryValue, secondaryValue) {
  const primary = formatFieldValue(primaryValue);
  const secondary = formatFieldValue(secondaryValue);

  if (primary !== DEFAULT_EMPTY_TEXT && secondary !== DEFAULT_EMPTY_TEXT) {
    return `${primary} / ${secondary}`;
  }

  return primary !== DEFAULT_EMPTY_TEXT ? primary : secondary;
}

function isTqdRefNo(refNo) {
  return normalizeString(refNo).toUpperCase().includes('TQD');
}

// 按本地日历解析，避免 iOS 对日期字符串的解析差异；只加工展示，不参与查询。
function parseTicketDate(value) {
  const match = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(normalizeString(value));
  if (!match) return null;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return date.getFullYear() === Number(match[1]) && date.getMonth() === Number(match[2]) - 1 && date.getDate() === Number(match[3]) ? date : null;
}

function buildTicketDate(startDateText, endDateText, cardTone) {
  const start = parseTicketDate(startDateText);
  if (!start) return null;
  const end = parseTicketDate(endDateText);
  const today = new Date();
  const dayNumber = (date) => Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
  const diff = dayNumber(start) - dayNumber(today);
  let endText = '';
  if (end && end > start) {
    endText = end.getFullYear() !== start.getFullYear()
      ? `至 ${end.getFullYear()}/${end.getMonth() + 1}/${end.getDate()}`
      : end.getMonth() !== start.getMonth() ? `至 ${end.getMonth() + 1}月${end.getDate()}日` : `至 ${end.getDate()}日`;
  }
  return {
    // 年份始终显示，排在星期下方（票根：月 / 日 / 星期 / 年）
    year: String(start.getFullYear()),
    month: `${start.getMonth() + 1}月`,
    day: start.getDate(),
    week: ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][start.getDay()],
    end: endText,
    relative: Math.abs(diff) > 99 ? '' : diff === 0 ? '今天' : diff === 1 ? '明天' : diff === 2 ? '后天' : diff === -1 ? '昨天' : diff > 0 ? `${diff}天后` : `${-diff}天前`,
    hot: cardTone !== 'plain' && (diff === 0 || diff === 1)
  };
}

function resolvePendingCardTone(source) {
  const dispatchDateText = normalizeString(
    (source && (source.DispatchDateText || source.dispatchDateText || source.dispatchDate)) || ''
  );
  if (dispatchDateText) {
    return 'plain';
  }

  const contractStatus = normalizeString(
    (source && (source.ContractStatus || source.contractStatus)) || ''
  );
  return contractStatus.indexOf('\u6b63\u5e38') >= 0 ? 'success' : 'warning';
}

function normalizeArrangementItem(item, index, fallbackItem, canAnimate) {
  const source = Object.assign({}, fallbackItem || {}, item || {});
  const refNo = formatFieldValue(source.RefNo || source.refNo);
  const area = formatFieldValue(source.Area || source.area);
  const region = formatFieldValue(source.Region || source.region);
  const city = formatFieldValue(source.City || source.city);
  const customerName = formatFieldValue(source.CustomerName || source.customerName);
  const apparatusModel = formatFieldValue(source.ApparatusModel || source.apparatusModel);
  const projection = formatFieldValue(source.Projection || source.projection);
  const contractStatus = formatFieldValue(source.ContractStatus || source.contractStatus);
  const producer = formatFieldValue(source.Producer || source.producer);
  const bu = formatFieldValue(source.BU || source.bu);
  const status = formatFieldValue(source.Status || source.status);
  const engineer = formatFieldValue(source.Engineer || source.engineer);
  const memo = formatFieldValue(source.Memo || source.memo);
  const startDateText = formatFieldValue(source.StartDateText || source.startDateText);
  const endDateText = formatFieldValue(source.EndDateText || source.endDateText);
  const dispatchDateText = formatFieldValue(source.DispatchDateText || source.dispatchDateText);
  const swo = formatFieldValue(source.Swo || source.swo);
  const swoDateText = formatFieldValue(source.SwoDateText || source.swoDateText);
  const sApparatusId = formatFieldValue(source.SApparatusId || source.sApparatusId);
  const cardTone = resolvePendingCardTone(source);
  // 详情弹层复用本函数时 index 可能缺省，取下标 0 只是占位，不影响弹层展示
  const itemIndex = index > 0 ? index : 0;
  const depthIndex = itemIndex % CARD_DEPTH_COUNT;

  return {
    id: normalizeString(source.Id || source.id || `pending-${index}`),
    refNo,
    customerName,
    apparatusModel,
    projection,
    contractStatus,
    producer,
    bu,
    status,
    engineer,
    memo,
    startDateText,
    endDateText,
    dispatchDateText,
    swo,
    swoDateText,
    swoSummaryText: formatPairSummary(swo, swoDateText),
    sApparatusId,
    cardTone,
    ticketDate: buildTicketDate(startDateText, endDateText, cardTone),
    engineerInitial: engineer === DEFAULT_EMPTY_TEXT ? '' : Array.from(engineer)[0],
    toneDetail: cardTone === 'warning' && contractStatus !== DEFAULT_EMPTY_TEXT ? contractStatus
      : cardTone === 'plain' && dispatchDateText !== DEFAULT_EMPTY_TEXT ? dispatchDateText : '',
    // 胶囊文案跟随分色结论（绿=合同正常 / 黄=需区域经理派工 / 灰=已派工）
    toneLabel: PENDING_TONE_LABELS[cardTone] || PENDING_TONE_LABELS.warning,
    // 入场动画：整页加载错峰浮起；翻页追加与静默刷新保持原位，不重播
    depthIndex,
    animationDelay: CARD_ENTER_BASE_DELAY_MS + itemIndex * CARD_ENTER_STEP_MS + depthIndex * CARD_ENTER_DEPTH_STEP_MS,
    canAnimate: !!canAnimate,
    isTqdRefNo: isTqdRefNo(refNo),
    locationText: joinMeaningfulParts([area, region, city]),
    producerText: joinMeaningfulParts([producer, bu]),
    scheduleText: formatDateRange(startDateText, endDateText)
  };
}

function normalizeCustomerItem(item) {
  return {
    customerId: normalizeString(item.CustomerId || item.customerId),
    customerName: formatFieldValue(item.CustomerName || item.customerName)
  };
}

function normalizeDeviceItem(item) {
  return {
    sApparatusId: normalizeString(item.SApparatusId || item.sApparatusId),
    apparatusModel: formatFieldValue(item.ApparatusModel || item.apparatusModel)
  };
}

function normalizeWorkerItem(item) {
  const name = formatFieldValue(item.Name || item.name);
  const department = formatFieldValue(item.Department || item.department);
  const displayText = formatFieldValue(item.DisplayText || item.displayText);
  return {
    login: normalizeString(item.Login || item.login),
    name,
    department,
    displayText: displayText !== DEFAULT_EMPTY_TEXT
      ? displayText
      : (department !== DEFAULT_EMPTY_TEXT ? `${department} / ${name}` : name)
  };
}

function normalizeEditableFieldValue(value) {
  const normalized = normalizeString(value);
  return normalized === DEFAULT_EMPTY_TEXT ? '' : normalized;
}

function createDetailFormFromItem(item) {
  const source = item || {};
  return {
    projection: normalizeEditableFieldValue(source.projection),
    engineer: normalizeEditableFieldValue(source.engineer),
    engineerLogin: '',
    startDate: normalizeEditableFieldValue(source.startDateText),
    endDate: normalizeEditableFieldValue(source.endDateText),
    status: normalizeEditableFieldValue(source.status),
    memo: normalizeEditableFieldValue(source.memo),
    swo: normalizeEditableFieldValue(source.swo),
    swoDate: normalizeEditableFieldValue(source.swoDateText),
    refNoDate: '',
    refNoEngineer: '',
    refNoEngineerLogin: '',
    refNoManhour: ''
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

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  behaviors: [overlayBackIntercept],

  data: {
    texts: TEXTS,
    sortOptions: SORT_OPTIONS,
    skeletonRows: SKELETON_ROWS,
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    isNavSolid: false,
    isSortSticky: false,
    isNavCountVisible: false,
    // 吸顶排序行（sticky）就位：Hero 入场稳定并测得位置后为 true，此后卡内那份只占位
    isSortDockReady: false,
    // sticky 锚点的吸住位置与排序行在锚点下方的偏移（px，由测量得出，见 refreshScrollMetrics）
    sortDockTop: 0,
    sortDockOffset: 0,
    // 排序行文字的字面居中下移量（px，负值为上移；由基线实测得出，见 measureSortTextShift），经页面根节点的 --sort-text-shift 生效
    sortTextShift: 0,
    // 右下角回到顶部按钮（滚过 BACK_TOP_SCROLL_TOP 后出现）
    isBackTopVisible: false,
    ...buildNavBadgeLayout(0),
    isEntered: false,
    isListEntered: false,
    isListLeaving: false,
    isLoading: false,
    isLoadingMore: false,
    hasLoaded: false,
    hasListError: false,
    listLoadState: 'hidden',
    activeSortKey: DEFAULT_SORT_KEY,
    activeSortDirection: DEFAULT_SORT_DIRECTION,
    hasActiveFilters: false,
    // 已应用的筛选条件数，显示在搜索按钮角标上
    activeFilterCount: 0,
    listData: [],
    totalCount: 0,
    pageNo: 1,
    pageSize: DEFAULT_PAGE_SIZE,
    hasMore: false,
    includeDispatched: false,
    detailVisible: false,
    detailEntered: false,
    detailItem: null,
    detailMode: DETAIL_MODE_EDIT,
    detailModeTabIndex: 0,
    detailModeContentVisible: true,
    detailForm: createDefaultDetailForm(),
    detailEditWorkerIndex: 0,
    detailDispatchWorkerIndex: 0,
    isDetailSubmitting: false,
    searchVisible: false,
    searchEntered: false,
    searchPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
    searchBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
    searchForm: createDefaultSearchForm(),
    appliedSearchForm: createDefaultSearchForm(),
    searchOptionLists: createDefaultSearchOptionLists(),
    searchPickerIndexes: createDefaultSearchPickerIndexes(),
    addVisible: false,
    addEntered: false,
    addPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
    addBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),
    isSubmitting: false,
    isSearchingCustomers: false,
    isLoadingDevices: false,
    isLoadingWorkers: false,
    customerKeyword: '',
    customerOptions: [],
    customerDisplayOptions: [TEXTS.selectCustomer],
    customerIndex: 0,
    deviceOptions: [],
    deviceDisplayOptions: [TEXTS.selectDevice],
    deviceIndex: 0,
    workerOptions: [],
    workerDisplayOptions: [TEXTS.selectEngineer],
    workerIndex: 0,
    form: createDefaultForm()
  },

  onLoad(options) {
    // MIG-008 对齐旧系统双入口区域口径：located=所在区域(旧 home/BlackBoardBrowse.html)，responsible=负责区域(旧 dispatch/BlackBoardBrowse.html)
    var entryAreaScope = normalizeString(options && options.areaScope).toLowerCase();
    this._areaScope = (entryAreaScope === 'located' || entryAreaScope === 'responsible') ? entryAreaScope : '';
    this._disposed = false;
    this._searchOptionsSeq = 0;
    this._pageScrollTop = 0;
    this._scrollMetrics = null;
    // 已应用条件对应的下拉选项列表：抽屉收起时据此还原，下次打开无需再改数据（见 buildAppliedSearchState）
    this._appliedSearchOptionLists = null;
    this._drawerSettleQueue = [];
    this.syncNavLayout();
    this.loadArrangementList({
      pageNo: 1,
      sortBy: this.data.activeSortKey,
      sortDirection: this.data.activeSortDirection,
      searchForm: createDefaultSearchForm()
    });
  },

  onShow() {
    this.syncNavLayout();
    // 从其它页面返回时重新测量一次坐标（测量期间沿用旧缓存）并按当前位置同步
    if (this._scrollUiReady) this.refreshScrollMetrics();
    cache.consumeLegacyRefreshKeys();
    if (cache.hasTagChanged('pending-arrangements', this._refreshTagVersion)) {
      this._refreshTagVersion = cache.getTagVersion('pending-arrangements');
      this.loadArrangementList({
        pageNo: 1,
        sortBy: this.data.activeSortKey,
        sortDirection: this.data.activeSortDirection,
        searchForm: this.data.appliedSearchForm,
        silent: true
      });
    }
  },

  // 抽屉打开时只禁止页面滚动（page-meta overflow:hidden），滚动位置不变，这里收到的始终是真实位置
  onPageScroll(e) {
    if (this._disposed) return;
    this._pageScrollTop = Math.max(0, Number((e && e.scrollTop) || 0));
    this.syncScrollUi();
  },

  onReady() {
    this._scrollUiReady = true;
    this.syncScrollUi();
    this.measureSortTextShift();
  },

  onResize() {
    this.syncNavLayout();
    // 尺寸变化后旧坐标失效，等导航样式生效后重新测量；字号随屏宽取整，排序行文字的基线也重新校准
    this._scrollMetrics = null;
    wx.nextTick(() => {
      this.syncScrollUi();
      this.measureSortTextShift();
    });
  },

  // Hero 入场过渡（transform 560ms）期间坐标还在变：每次过渡结束都重新测量，测量时确认 transform 已回到单位矩阵才缓存；
  // 卡内控件的过渡结束事件也会冒泡到这里，重新测量期间沿用旧缓存，不影响滚动响应。
  onHeroTransitionEnd() {
    if (this._disposed || !this.data.isEntered) return;
    this.refreshScrollMetrics();
  },

  syncScrollUi() {
    if (this._disposed) return;
    if (this._scrollMetrics) {
      this.applyScrollState(buildScrollState(this._scrollMetrics, this._pageScrollTop, this.data.isEntered, this.data));
      return;
    }
    // Hero 稳定前没有缓存，退回逐次测量
    this.refreshScrollMetrics();
  },

  // 一次查询得到元素相对页面顶部的坐标（与滚动位置无关）；合并未完成的查询，结果按最新 scrollTop 计算状态。
  // Hero 稳定后顺带算出吸顶排序行的 sticky 参数：锚点在内容区顶部（高 0），排序行按卡内凹槽的偏移摆放，
  // 未吸住时与卡内那份逐像素重合；锚点的吸住位置 = 吸顶线 - 偏移，排序行正好停在吸顶线上。
  refreshScrollMetrics() {
    if (this._disposed) return;
    if (this._scrollMetricsMeasuring) {
      this._scrollMetricsQueued = true;
      return;
    }
    this._scrollMetricsMeasuring = true;
    const query = wx.createSelectorQuery().in(this);
    query.select('.pending-page').boundingClientRect();
    query.select('.top-nav-shell').boundingClientRect();
    query.select('.pending-dock-line').boundingClientRect();
    query.select('.pending-hero-block').fields({ rect: true, computedStyle: ['transform'] });
    query.select('.pending-sort-origin').boundingClientRect();
    query.select('.pending-hero-count').boundingClientRect();
    query.exec((result) => {
      this._scrollMetricsMeasuring = false;
      const queued = this._scrollMetricsQueued;
      this._scrollMetricsQueued = false;
      if (this._disposed) return;
      const [page, nav, dockLine, hero, origin, count] = result || [];
      if (page && nav && dockLine && hero && origin && count) {
        // 导航与吸顶线固定在视口里；其余元素减去页面顶部即页面坐标，与当前滚动位置无关
        const settled = !!this.data.isEntered && isIdentityTransform(hero.transform);
        const metrics = {
          stickAt: origin.top - page.top - dockLine.bottom,
          countAt: count.bottom - page.top - nav.bottom - NAV_COUNT_TOLERANCE,
          dockReady: settled || this.data.isSortDockReady
        };
        const nextState = buildScrollState(metrics, this._pageScrollTop, this.data.isEntered, this.data);
        if (settled) {
          // 锚点与 Hero 块同在内容区顶部，两者之差就是排序行的偏移
          const rowOffset = origin.top - hero.top;
          this._scrollMetrics = metrics;
          Object.assign(nextState, {
            isSortDockReady: true,
            sortDockTop: dockLine.bottom - rowOffset,
            sortDockOffset: rowOffset
          });
        }
        this.applyScrollState(nextState);
      }
      if (queued) this.refreshScrollMetrics();
    });
  },

  // 仅写入有变化的字段
  applyScrollState(state) {
    if (this._disposed) return;
    const changed = {};
    Object.keys(state).forEach((key) => {
      if (this.data[key] !== state[key]) changed[key] = state[key];
    });
    if (Object.keys(changed).length) this.setData(changed);
  },

  // 排序行文字的字面居中校准：探针与选项文字同字号、行高 1（行框高即实际字号），其中宽高为 0 的行内块顶边就是基线；
  // 据基线在行框中的实际位置，算出把中文字面中心挪到行框正中所需的下移量，交给样式变量
  measureSortTextShift() {
    if (this._disposed) return;
    const query = wx.createSelectorQuery().in(this);
    query.select('.pending-sort-text-probe').boundingClientRect();
    query.select('.pending-sort-text-probe-mark').boundingClientRect();
    query.exec((result) => {
      if (this._disposed) return;
      const [line, mark] = result || [];
      if (!line || !mark || !(line.height > 0)) return;
      const shift = Math.round(((0.5 + CJK_FACE_CENTER_EM) * line.height - (mark.top - line.top)) * 100) / 100;
      // 超过字号的四分之一视为测量异常（如节点尚未排版），保持不校准
      if (Math.abs(shift) > line.height / 4) return;
      if (shift !== this.data.sortTextShift) this.setData({ sortTextShift: shift });
    });
  },

  onUnload() {
    this._disposed = true;
    if (this._pagination) this._pagination.dispose();
    this._searchOptionsSeq = (this._searchOptionsSeq || 0) + 1;
    if (this._listLeaveTimer) {
      clearTimeout(this._listLeaveTimer);
      this._listLeaveTimer = null;
    }

    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }

    if (this._searchEnterTimer) {
      clearTimeout(this._searchEnterTimer);
      this._searchEnterTimer = null;
    }

    if (this._searchCloseTimer) {
      clearTimeout(this._searchCloseTimer);
      this._searchCloseTimer = null;
    }

    if (this._addEnterTimer) {
      clearTimeout(this._addEnterTimer);
      this._addEnterTimer = null;
    }

    if (this._addCloseTimer) {
      clearTimeout(this._addCloseTimer);
      this._addCloseTimer = null;
    }

    if (this._detailEnterTimer) {
      clearTimeout(this._detailEnterTimer);
      this._detailEnterTimer = null;
    }

    if (this._detailCloseTimer) {
      clearTimeout(this._detailCloseTimer);
      this._detailCloseTimer = null;
    }

    if (this._detailModeTimer) {
      clearTimeout(this._detailModeTimer);
      this._detailModeTimer = null;
    }

    if (this._drawerSettleTimer) {
      clearTimeout(this._drawerSettleTimer);
      this._drawerSettleTimer = null;
    }
    this._drawerSettleQueue = [];

    this._searchOptionsSeq = 0;
  },

  onPullDownRefresh() {
    return this.loadArrangementList({
      pageNo: 1,
      sortBy: this.data.activeSortKey,
      sortDirection: this.data.activeSortDirection,
      searchForm: this.data.appliedSearchForm,
      silent: true
    });
  },

  onReachBottom() {
    if (this.data.isLoading || this.data.isLoadingMore || this.data.isListLeaving || !this.data.isListEntered || !this.data.hasMore) {
      return;
    }

    return this.loadArrangementList({ append: true });
  },

  syncNavLayout() {
    const navLayout = getNavLayout();
    const nextData = {};
    const keys = [
      'topNavShellStyle',
      'topNavRowStyle',
      'topNavSideStyle',
      'topNavTitleWrapStyle',
      'topNavPlaceholderStyle'
    ];

    keys.forEach((key) => {
      if (this.data[key] !== navLayout[key]) {
        nextData[key] = navLayout[key];
      }
    });

    if (Object.keys(nextData).length) {
      this.setData(nextData);
    }
  },

  // 滑入窗口：抽屉开始滑入后的 DRAWER_ANIMATION_MS 内，推迟的写回在窗口结束时依次执行
  startDrawerSettleWindow() {
    if (this._drawerSettleTimer) clearTimeout(this._drawerSettleTimer);
    this._drawerSettleTimer = setTimeout(() => {
      this._drawerSettleTimer = null;
      const queue = this._drawerSettleQueue || [];
      this._drawerSettleQueue = [];
      queue.forEach((fn) => fn());
    }, DRAWER_ANIMATION_MS);
  },

  // 抽屉滑入期间把非关键的数据写回（如下拉选项）排到滑入结束后，避免大段数据与位移动画抢同一帧；未在滑入中则立即执行
  runAfterDrawerSettled(fn) {
    if (!this._drawerSettleTimer) {
      fn();
      return;
    }
    this._drawerSettleQueue = (this._drawerSettleQueue || []).concat(fn);
  },

  // 常驻抽屉关闭后不销毁：把内容滚动位置归零，下次打开仍从顶部开始（与按需挂载时一致）
  resetDrawerScroll(selector) {
    wx.createSelectorQuery().in(this).select(selector).node().exec((result) => {
      const scrollView = result && result[0] && result[0].node;
      if (scrollView && typeof scrollView.scrollTo === 'function') {
        scrollView.scrollTo({ top: 0, animated: false });
      }
    });
  },

  resetDrawerDragState(drawerKey) {
    this[`_${drawerKey}TouchStartX`] = 0;
    this[`_${drawerKey}TouchStartY`] = 0;
    this[`_${drawerKey}DragOffset`] = 0;
    this[`_${drawerKey}Dragging`] = false;
  },

  setDrawerVisualState(drawerKey, translateY, panelTransition, backdropProgress, backdropTransition) {
    const config = DRAWER_CONFIGS[drawerKey];
    if (!config) {
      return;
    }

    this.setData({
      [config.styleField]: buildDrawerPanelStyle(translateY, panelTransition),
      [config.backdropStyleField]: buildDrawerBackdropStyle(backdropProgress, backdropTransition)
    });
  },

  // 打开抽屉。背景锁定由 WXML 的 page-meta 按各抽屉 visible 派生（overflow:hidden），不改页面根节点、不动滚动位置。
  openDrawer(drawerKey, nextData) {
    const config = DRAWER_CONFIGS[drawerKey];
    if (!config) {
      return;
    }

    if (this[config.closeTimerProp]) {
      clearTimeout(this[config.closeTimerProp]);
      this[config.closeTimerProp] = null;
    }

    if (this[config.enterTimerProp]) {
      clearTimeout(this[config.enterTimerProp]);
      this[config.enterTimerProp] = null;
    }

    this.resetDrawerDragState(drawerKey);
    this.startDrawerSettleWindow();
    // 面板上滑与遮罩淡入在同一次 setData 里开始，两层像一个整体
    const enterData = {
      [config.enteredField]: true,
      [config.styleField]: buildDrawerPanelStyle(DRAWER_OPEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
      [config.backdropStyleField]: buildDrawerBackdropStyle(1, DRAWER_BACKDROP_TRANSITION)
    };

    if (config.persistent) {
      // 常驻抽屉的隐藏态早已渲染（面板停在屏幕下方），一次 setData 切到打开态即可触发过渡，点击后首帧就开始滑入
      this.setData(Object.assign({}, nextData, { [config.visibleField]: true }, enterData));
      return;
    }

    // 按需挂载的抽屉：先以隐藏态挂载，渲染完成（setData 回调）后再切到打开态，保证过渡有起点
    this.setData(Object.assign({}, nextData, {
      [config.visibleField]: true,
      [config.enteredField]: false,
      [config.styleField]: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
      [config.backdropStyleField]: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION)
    }), () => {
      // 挂载期间已被关闭（关闭计时中或已收起）则不再打开
      if (this._disposed || this[config.closeTimerProp] || !this.data[config.visibleField]) return;
      this[config.enterTimerProp] = setTimeout(() => {
        this[config.enterTimerProp] = null;
        this.setData(enterData);
      }, DRAWER_ENTER_DELAY_MS);
    });
  },

  closeDrawer(drawerKey, options = {}) {
    // 关闭即撤销当前选择的回写资格；合法响应仍可进入它自己的缓存。
    if (drawerKey === 'search') this._searchOptionsSeq = (this._searchOptionsSeq || 0) + 1;
    const config = DRAWER_CONFIGS[drawerKey];
    if (!config) {
      return false;
    }

    if (this[config.enterTimerProp]) {
      clearTimeout(this[config.enterTimerProp]);
      this[config.enterTimerProp] = null;
    }

    if (this[config.closeTimerProp]) {
      clearTimeout(this[config.closeTimerProp]);
      this[config.closeTimerProp] = null;
    }

    this.resetDrawerDragState(drawerKey);
    // 常驻抽屉的输入框不会随关闭销毁：键盘若还开着，随面板一起收起
    if (config.persistent && typeof wx.hideKeyboard === 'function') wx.hideKeyboard({ fail() {} });
    // 面板下滑与遮罩变清同一次 setData 提交，同一帧开始
    this.setData(Object.assign({}, options.beforeHideData, {
      [config.enteredField]: false,
      [config.styleField]: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
      [config.backdropStyleField]: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION)
    }));

    this[config.closeTimerProp] = setTimeout(() => {
      this[config.closeTimerProp] = null;
      // 收起后才解除 visible，page-meta 的背景锁定随之解除；滚动位置始终没变，不需要再滚回原处
      this.setData(Object.assign({}, options.afterHideData, {
        [config.visibleField]: false
      }));
      if (config.scrollSelector) this.resetDrawerScroll(config.scrollSelector);

      if (typeof options.afterHide === 'function') {
        options.afterHide.call(this);
      }
    }, DRAWER_ANIMATION_MS);
    return true;
  },

  handleDrawerTouchStart(drawerKey, e) {
    const touch = e && e.touches && e.touches[0];
    if (!touch) {
      return;
    }

    this[`_${drawerKey}TouchStartX`] = Number(touch.clientX) || 0;
    this[`_${drawerKey}TouchStartY`] = Number(touch.clientY) || 0;
    this[`_${drawerKey}DragOffset`] = 0;
    this[`_${drawerKey}Dragging`] = true;
    this.setDrawerVisualState(drawerKey, 0, 'none', 1, 'none');
  },

  handleDrawerTouchMove(drawerKey, e) {
    if (!this[`_${drawerKey}Dragging`]) {
      return;
    }

    const touch = e && e.touches && e.touches[0];
    const startX = this[`_${drawerKey}TouchStartX`];
    const startY = this[`_${drawerKey}TouchStartY`];

    if (!touch || (!startX && !startY)) {
      return;
    }

    const deltaX = (Number(touch.clientX) || 0) - startX;
    const deltaY = (Number(touch.clientY) || 0) - startY;

    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 12) {
      return;
    }

    const offset = Math.max(0, deltaY);
    this[`_${drawerKey}DragOffset`] = offset;
    this.setDrawerVisualState(drawerKey, offset, 'none', getDrawerBackdropProgress(offset), 'none');
  },

  finishDrawerTouch(drawerKey, closeFn, e) {
    const touch = e && e.changedTouches && e.changedTouches[0];
    const startX = this[`_${drawerKey}TouchStartX`];
    const startY = this[`_${drawerKey}TouchStartY`];
    const offset = this[`_${drawerKey}DragOffset`] || 0;

    this[`_${drawerKey}TouchStartX`] = 0;
    this[`_${drawerKey}TouchStartY`] = 0;
    this[`_${drawerKey}DragOffset`] = 0;
    this[`_${drawerKey}Dragging`] = false;

    if (!touch || (!startX && !startY)) {
      this.setDrawerVisualState(drawerKey, 0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      return;
    }

    const deltaX = (Number(touch.clientX) || 0) - startX;
    const deltaY = (Number(touch.clientY) || 0) - startY;

    if (shouldCloseDrawer(deltaX, deltaY)) {
      if (closeFn.call(this) === false) {
        this.setDrawerVisualState(drawerKey, 0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      }
      return;
    }

    if (offset > 0) {
      this.setDrawerVisualState(drawerKey, 0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      return;
    }

    this.setDrawerVisualState(drawerKey, 0, DRAWER_PANEL_TRANSITION, 1, DRAWER_BACKDROP_TRANSITION);
  },

  triggerContentEnter(nextData, canAnimate, isCurrent) {
    if (!isCurrent()) return;
    if (this._listLeaveTimer) {
      clearTimeout(this._listLeaveTimer);
      this._listLeaveTimer = null;
    }
    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }

    if (!canAnimate) {
      this.setData(Object.assign({}, nextData, { isEntered: true, isListEntered: true, isListLeaving: false }));
      return;
    }

    // 新数据与列表隐藏状态同批提交，渲染完成后再入场；标题卡只在首次加载时入场。
    const enterNextList = () => {
      if (!isCurrent()) {
        return;
      }
      this.setData(Object.assign({}, nextData, { isListEntered: false, isListLeaving: false }), () => {
        if (!isCurrent()) {
          return;
        }
        this.alignReplacedListTop();
        this._enterTimer = setTimeout(() => {
          if (!isCurrent()) return;
          this._enterTimer = null;
          this.setData({ isEntered: true, isListEntered: true });
        }, ENTER_DELAY_MS);
      });
    };

    // 接口就绪后先让旧列表退出，退出期间保留原数据；原有入场延迟和错峰不变。
    if (this.data.isListEntered && this.data.listData.length) {
      this.setData({ isListLeaving: true }, () => {
        if (!isCurrent()) {
          return;
        }
        this._listLeaveTimer = setTimeout(() => {
          if (!isCurrent()) return;
          this._listLeaveTimer = null;
          enterNextList();
        }, LIST_LEAVE_MS);
      });
    } else {
      enterNextList();
    }
  },

  // 排序或筛选换了一批数据时，若已滚过吸顶点，把页面落回吸顶点：新列表从第一条开始，紧贴在吸顶排序行下方。
  // 调用时新列表还处于准备入场的隐藏态，直接落位看不到内容跳动；新列表太短时浏览器本就会收回滚动位置。
  alignReplacedListTop() {
    const metrics = this._scrollMetrics;
    if (!metrics || !metrics.dockReady || this._pageScrollTop <= metrics.stickAt) return;
    wx.pageScrollTo({ scrollTop: Math.ceil(metrics.stickAt), duration: 0 });
  },

  onSortTap(e) {
    const key = normalizeString(e.currentTarget.dataset.key);
    if (!key || key === this.data.activeSortKey) {
      return;
    }

    // 控件立即反馈，不等待接口返回后才移动滑块。
    this.setData({ activeSortKey: key });
    this.loadArrangementList({
      pageNo: 1,
      sortBy: key,
      sortDirection: this.data.activeSortDirection,
      searchForm: this.data.appliedSearchForm
    });
  },

  onSortDirectionTap() {
    const sortDirection = this.data.activeSortDirection === 'desc' ? 'asc' : 'desc';
    this.setData({ activeSortDirection: sortDirection });
    this.loadArrangementList({
      pageNo: 1,
      sortBy: this.data.activeSortKey,
      sortDirection,
      searchForm: this.data.appliedSearchForm
    });
  },

  onSearchFieldInput(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) {
      return;
    }

    this.setData({
      [`searchForm.${field}`]: normalizeString(e.detail.value)
    });
  },

  onSearchFieldBlur(e) {
    this.onSearchFieldInput(e);
  },

  onSearchDateChange(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) {
      return;
    }

    this.setData({
      [`searchForm.${field}`]: normalizeString(e.detail.value)
    });
  },

  clearSearchField(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) {
      return;
    }

    this.setData({
      [`searchForm.${field}`]: ''
    });
  },

  onSearchPickerChange(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field || SEARCH_PICKER_FIELDS.indexOf(field) < 0) {
      return;
    }

    const index = Number(e.detail.value) || 0;
    const optionLists = this.data.searchOptionLists || createDefaultSearchOptionLists();
    const nextValue = normalizeString((optionLists[field] || [DEFAULT_ALL_OPTION])[index]);
    const nextSearchForm = Object.assign({}, this.data.searchForm, {
      [field]: nextValue === DEFAULT_ALL_OPTION ? '' : nextValue
    });
    const nextIndexes = Object.assign({}, this.data.searchPickerIndexes, {
      [field]: index
    });
    const previousValue = normalizeString(this.data.searchForm && this.data.searchForm[field]);
    const nextFieldValue = normalizeString(nextSearchForm[field]);

    this.setData({
      searchForm: nextSearchForm,
      searchPickerIndexes: nextIndexes
    });

    if (SEARCH_LINKAGE_FIELDS.indexOf(field) >= 0 && previousValue !== nextFieldValue) {
      this.loadSearchOptions(nextSearchForm, { silent: true }).catch(() => {});
    }
  },

  async loadSearchOptions(searchForm, options = {}) {
    const seq = this._searchOptionsSeq = (this._searchOptionsSeq || 0) + 1;
    const normalizedForm = cloneSearchForm(searchForm);
    // 缓存键与接口复用同一份完整参数，包含型号及入口权限范围。
    const params = { ...buildSearchOptionsRequest(normalizedForm), areaScope: this._areaScope || '' };
    const contextToken = cache.captureContext();
    try {
      if (!(await auth.ensureEmployeeSession({ isCurrent: () => !this._disposed && seq === this._searchOptionsSeq })) || seq !== this._searchOptionsSeq) return;
      const result = await cache.getOrLoad('pending.options', params, async () => {
        const response = await requestQuickApplyApi(SEARCH_OPTIONS_ENDPOINT, params);
        if (!response || response.success === false) {
          const error = new Error(response && response.msg || TEXTS.loadFailed);
          error.result = response;
          throw error;
        }
        return buildSearchOptionLists(response.data || {});
      }, { force: !!options.forceRefresh });
      if (this._disposed || seq !== this._searchOptionsSeq || result.status !== 'fresh' || !cache.isCurrent(result.token)) return;
      // 抽屉滑入期间不写回（整批选项数据会和位移动画抢帧），滑入结束再写；
      // 写回时按抽屉里当前的表单换算下标，等待期间用户输入的关键字等非联动字段不会被覆盖
      this.runAfterDrawerSettled(() => {
        if (this._disposed || seq !== this._searchOptionsSeq || !cache.isCurrent(result.token)) return;
        if (isSameSearchOptionsRequest(normalizedForm, this.data.appliedSearchForm) && !isPlaceholderSearchOptionLists(result.value)) {
          this._appliedSearchOptionLists = result.value;
        }
        this.setData(buildSearchOptionState(this.data.searchForm, result.value));
      });
    } catch (error) {
      if (this._disposed || seq !== this._searchOptionsSeq || !cache.isCurrent(contextToken)) return;
      if (error.result) this.handleRequestFailure(error.result, TEXTS.loadFailed);
      else if (!options.silent) wx.showToast({ title: error.message || TEXTS.loadFailed, icon: 'none' });
    }
  },

  // 抽屉里的表单与下拉列表在收起时已还原为已应用条件（见 closeSearchDialog），打开时不改数据、只做动画；
  // 下拉选项按抽屉当前条件在后台刷新一次，滑入结束后才写回
  openSearchDialog() {
    this.openDrawer('search');
    this.loadSearchOptions(this.data.searchForm, { silent: true }).catch(() => {});
  },

  closeSearchDialog() {
    return this.closeDrawer('search', {
      afterHideData: this.buildAppliedSearchState()
    });
  },

  // 抽屉收起后的数据：表单还原为已应用条件，下拉列表取已应用条件对应的那份（还没有就回到 All 占位，下次打开后台刷新），
  // 这样下次打开时抽屉内容已就绪，点击那一帧只做动画
  buildAppliedSearchState() {
    const searchForm = cloneSearchForm(this.data.appliedSearchForm);
    if (this._appliedSearchOptionLists) {
      return buildSearchOptionState(searchForm, this._appliedSearchOptionLists);
    }
    return {
      searchForm,
      searchOptionLists: createDefaultSearchOptionLists(),
      searchPickerIndexes: createDefaultSearchPickerIndexes()
    };
  },

  resetSearchDialog() {
    const searchForm = createDefaultSearchForm();
    this.setData({
      searchForm,
      searchOptionLists: createDefaultSearchOptionLists(),
      searchPickerIndexes: createDefaultSearchPickerIndexes()
    });

    this.loadSearchOptions(searchForm, { silent: true }).catch(() => {});
  },

  onKeywordConfirm() {
    this.submitSearchDialog();
  },

  submitSearchDialog() {
    const searchForm = normalizeSearchForm(this.data.searchForm);
    // 提交的条件即将成为已应用条件，抽屉里当前的下拉列表就是它对应的那份（仍是 All 占位则不记）
    const optionLists = this.data.searchOptionLists;
    this._appliedSearchOptionLists = isPlaceholderSearchOptionLists(optionLists) ? null : optionLists;
    this.closeDrawer('search', {
      afterHideData: {
        searchForm: cloneSearchForm(searchForm)
      },
      afterHide() {
        this.loadArrangementList({
          pageNo: 1,
          sortBy: this.data.activeSortKey,
          sortDirection: this.data.activeSortDirection,
          searchForm,
          includeDispatched: true
        });
      }
    });
  },

  clearSearch() {
    this.resetSearchDialog();
  },

  // 空状态「清除筛选」：清空条件并重新拉取列表（clearSearch 只重置弹层表单，不会重查）
  onEmptyClearFilters() {
    const searchForm = createDefaultSearchForm();
    // 已应用条件回到默认，旧的选项列表不再对应，等本次加载回来按默认条件重新记录
    this._appliedSearchOptionLists = null;
    this.setData({
      searchForm,
      searchOptionLists: createDefaultSearchOptionLists(),
      searchPickerIndexes: createDefaultSearchPickerIndexes()
    });

    this.loadSearchOptions(searchForm, { silent: true }).catch(() => {});
    this.loadArrangementList({
      pageNo: 1,
      sortBy: this.data.activeSortKey,
      sortDirection: this.data.activeSortDirection,
      searchForm,
      includeDispatched: true
    });
  },

  handleSearchTouchStart(e) {
    this.handleDrawerTouchStart('search', e);
  },

  handleSearchTouchMove(e) {
    this.handleDrawerTouchMove('search', e);
  },

  handleSearchTouchEnd(e) {
    this.finishDrawerTouch('search', this.closeSearchDialog, e);
  },

  handleSearchTouchCancel(e) {
    this.finishDrawerTouch('search', this.closeSearchDialog, e);
  },

  handleAddTouchStart(e) {
    this.handleDrawerTouchStart('add', e);
  },

  handleAddTouchMove(e) {
    this.handleDrawerTouchMove('add', e);
  },

  handleAddTouchEnd(e) {
    this.finishDrawerTouch('add', this.closeAddDialog, e);
  },

  handleAddTouchCancel(e) {
    this.finishDrawerTouch('add', this.closeAddDialog, e);
  },

  getArrangementPagination() {
    if (!this._pagination) {
      this._pagination = createPagination({
        pageSize: DEFAULT_PAGE_SIZE,
        fetchPage: (request) => this.fetchArrangementPage(request),
        onChange: (state, event) => this.applyArrangementPagination(state, event)
      });
    }
    return this._pagination;
  },

  loadArrangementList(options = {}) {
    if (this._disposed) return Promise.resolve();
    const pagination = this.getArrangementPagination();
    // 追加只使用公共实例保存的查询快照，不再读取正在编辑的页面条件。
    if (options.append) return pagination.loadMore();
    const sortBy = normalizeString(options.sortBy || this.data.activeSortKey || DEFAULT_SORT_KEY) || DEFAULT_SORT_KEY;
    const sortDirection = normalizeSortDirection(options.sortDirection || this.data.activeSortDirection);
    const includeDispatched = typeof options.includeDispatched === 'boolean'
      ? options.includeDispatched
      : !!this.data.includeDispatched;
    const searchForm = cloneSearchForm(
      Object.prototype.hasOwnProperty.call(options, 'searchForm')
        ? options.searchForm
        : this.data.appliedSearchForm
    );
    return pagination.reload({ sortBy, sortDirection, includeDispatched, searchForm, areaScope: this._areaScope || '' }, {
      silent: !!options.silent
    });
  },

  retryArrangementList() {
    if (this._disposed || this.data.isLoading || this.data.isLoadingMore) return;
    return this.getArrangementPagination().retry();
  },

  async fetchArrangementPage({ query, pageNo, pageSize, append, loadedCount, meta }) {
    const result = await requestQuickApplyApi(LIST_ENDPOINT, Object.assign({
      sortBy: query.sortBy,
      sortDirection: query.sortDirection,
      includeDispatched: query.includeDispatched,
      pageNo,
      pageSize,
      areaScope: query.areaScope
    }, query.searchForm));
    if (!result || result.success === false) {
      const error = new Error((result && result.msg) || TEXTS.loadFailed);
      error.result = result;
      throw error;
    }
    const data = result.data || {};
    const rawList = Array.isArray(data.list) ? data.list : [];
    const canAnimate = !append && !meta.silent;
    const list = rawList.map((item, index) => normalizeArrangementItem(item, index, null, canAnimate));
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

  applyArrangementPagination(state, event) {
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
      // 新查询使上一轮动画失效，同时恢复旧卡片可见，等待新的替换结果。
      ['_listLeaveTimer', '_enterTimer'].forEach((key) => {
        if (this[key]) clearTimeout(this[key]);
        this[key] = null;
      });
      this.setData(Object.assign({}, loadingData, this.data.listData.length ? { isListLeaving: false, isListEntered: true } : {}));
      return;
    }
    if (event.type === 'discarded') {
      this.setData(loadingData);
      wx.stopPullDownRefresh();
      return;
    }

    const query = event.query;
    const activeFilterCount = getSearchFilterCount(query.searchForm);
    // 导航数量胶囊宽度与总数同批更新，标题平移量随位数变化
    const nextData = Object.assign({}, loadingData, buildNavBadgeLayout(state.totalCount), {
      listData: state.list,
      totalCount: state.totalCount,
      pageNo: state.pageNo,
      pageSize: state.pageSize,
      hasMore: state.hasMore,
      hasLoaded: state.hasLoaded,
      includeDispatched: query.includeDispatched,
      activeSortKey: query.sortBy,
      activeSortDirection: query.sortDirection,
      appliedSearchForm: cloneSearchForm(query.searchForm),
      searchForm: cloneSearchForm(query.searchForm),
      hasActiveFilters: activeFilterCount > 0,
      activeFilterCount
    });
    if (event.append) {
      this.setData(nextData);
    } else {
      // 静默回刷和追加不重播卡片入场；延迟提交与请求共用同一个有效性检查。
      this.triggerContentEnter(nextData, !event.meta.silent, event.isCurrent);
    }
    if (event.type === 'error') {
      const result = state.error && state.error.result;
      if (result && (result.resultType === 'session_invalid' || result.resultType === 'bind_required')) {
        this.handleRequestFailure(result, TEXTS.loadFailed);
      }
    }
    wx.stopPullDownRefresh();
  },

  handleRequestFailure(result, fallbackMessage) {
    if (auth.isAuthFailure(result)) {
      auth.handleUnauthorized({ message: result.msg || '登录状态已失效，请重新登录', context: result.context, isCurrent: () => !this._disposed });
      return true;
    }


    wx.showToast({
      title: (result && result.msg) || fallbackMessage,
      icon: 'none'
    });
    return true;
  },

  buildDetailState(detailItem, options = {}) {
    const detailForm = createDetailFormFromItem(detailItem);
    const workerOptions = this.data.workerOptions || [];
    const detailMode = options.mode || DETAIL_MODE_EDIT;
    return {
      detailVisible: true,
      detailEntered: false,
      detailItem: detailItem || null,
      detailMode,
      detailModeTabIndex: getDetailModeTabIndex(detailMode),
      detailModeContentVisible: true,
      detailForm,
      detailEditWorkerIndex: findWorkerIndex(workerOptions, detailForm.engineer, detailForm.engineerLogin),
      detailDispatchWorkerIndex: findWorkerIndex(workerOptions, detailForm.refNoEngineer, detailForm.refNoEngineerLogin),
      isDetailSubmitting: false
    };
  },

  triggerDetailDialogEnter() {
    if (this._detailEnterTimer) {
      clearTimeout(this._detailEnterTimer);
      this._detailEnterTimer = null;
    }

    if (this._detailCloseTimer) {
      clearTimeout(this._detailCloseTimer);
      this._detailCloseTimer = null;
    }

    this.setData({ detailEntered: false });
    this._detailEnterTimer = setTimeout(() => {
      this._detailEnterTimer = null;
      this.setData({ detailEntered: true });
    }, 24);
  },

  async onCardTap(e) {
    const index = Number(e.currentTarget.dataset.index);
    const item = this.data.listData[index];
    const refNo = normalizeString(item && item.refNo);
    const id = normalizeString(item && item.id);

    if (!item || (!refNo && !id)) {
      return;
    }

    if (isTqdRefNo(refNo)) {
      wx.navigateTo({
        url: `${DETAIL_PAGE}?refNo=${encodeURIComponent(refNo)}&id=${encodeURIComponent(id)}`
      });
      return;
    }

    wx.showLoading({
      title: TEXTS.loadingDetail,
      mask: true
    });

    try {
      const result = await requestQuickApplyApi(DETAIL_ENDPOINT, { id, areaScope: this._areaScope || '' });
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.detailLoadFailed);
        return;
      }

      const data = result.data || {};
      const detailItem = normalizeArrangementItem(data.item || data, index, item);
      this.setData(this.buildDetailState(detailItem));
      this.triggerDetailDialogEnter();

      if (!this.data.workerOptions.length) {
        await this.loadWorkerOptions(true);
      }
    } catch (error) {
      wx.showToast({
        title: (error && error.message) || TEXTS.detailLoadFailed,
        icon: 'none'
      });
    } finally {
      wx.hideLoading();
    }
  },

  closeDetailDialog() {
    if (this._detailEnterTimer) {
      clearTimeout(this._detailEnterTimer);
      this._detailEnterTimer = null;
    }

    if (this._detailCloseTimer) {
      clearTimeout(this._detailCloseTimer);
      this._detailCloseTimer = null;
    }

    if (this._detailModeTimer) {
      clearTimeout(this._detailModeTimer);
      this._detailModeTimer = null;
    }

    this.setData({
      detailEntered: false,
      detailModeContentVisible: false,
      isDetailSubmitting: false
    });

    this._detailCloseTimer = setTimeout(() => {
      this._detailCloseTimer = null;
      this.setData({
        detailVisible: false,
        detailEntered: false,
        detailItem: null,
        detailMode: DETAIL_MODE_EDIT,
        detailModeTabIndex: 0,
        detailModeContentVisible: true,
        detailForm: createDefaultDetailForm(),
        detailEditWorkerIndex: 0,
        detailDispatchWorkerIndex: 0,
        isDetailSubmitting: false
      });
    }, 320);
  },

  switchDetailMode(mode, options = {}) {
    const normalizedMode = mode === DETAIL_MODE_DISPATCH ? DETAIL_MODE_DISPATCH : DETAIL_MODE_EDIT;
    const tabIndex = getDetailModeTabIndex(normalizedMode);

    if (this._detailModeTimer) {
      clearTimeout(this._detailModeTimer);
      this._detailModeTimer = null;
    }

    if (options.immediate) {
      this.setData({
        detailMode: normalizedMode,
        detailModeTabIndex: tabIndex,
        detailModeContentVisible: true
      });
      return;
    }

    this.setData({
      detailModeTabIndex: tabIndex,
      detailModeContentVisible: false
    });

    this._detailModeTimer = setTimeout(() => {
      this._detailModeTimer = null;
      this.setData({
        detailMode: normalizedMode,
        detailModeContentVisible: true
      });
    }, DETAIL_TAB_TRANSITION_MS);
  },

  closeDetailDialogImmediate() {
    if (this._detailEnterTimer) {
      clearTimeout(this._detailEnterTimer);
      this._detailEnterTimer = null;
    }

    if (this._detailCloseTimer) {
      clearTimeout(this._detailCloseTimer);
      this._detailCloseTimer = null;
    }

    if (this._detailModeTimer) {
      clearTimeout(this._detailModeTimer);
      this._detailModeTimer = null;
    }

    this.setData({
      detailVisible: false,
      detailEntered: false,
      detailItem: null,
      detailMode: DETAIL_MODE_EDIT,
      detailModeTabIndex: 0,
      detailModeContentVisible: true,
      detailForm: createDefaultDetailForm(),
      detailEditWorkerIndex: 0,
      detailDispatchWorkerIndex: 0,
      isDetailSubmitting: false
    });
  },

  onDetailModeTap(e) {
    const mode = normalizeString(e.currentTarget.dataset.mode);
    if (mode !== DETAIL_MODE_EDIT && mode !== DETAIL_MODE_DISPATCH) {
      return;
    }

    if (mode === this.data.detailMode) {
      return;
    }

    this.switchDetailMode(mode);
  },

  onDetailFieldInput(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) {
      return;
    }

    this.setData({
      [`detailForm.${field}`]: normalizeString(e.detail.value)
    });
  },

  onDetailDateChange(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) {
      return;
    }

    this.setData({
      [`detailForm.${field}`]: normalizeString(e.detail.value)
    });
  },

  onDetailEngineerPickerChange(e) {
    const mode = normalizeString(e.currentTarget.dataset.mode);
    const index = Number(e.detail.value) || 0;
    const selected = index > 0 ? this.data.workerOptions[index - 1] : null;

    if (mode === DETAIL_MODE_DISPATCH) {
      this.setData({
        detailDispatchWorkerIndex: index,
        'detailForm.refNoEngineer': selected ? selected.name : '',
        'detailForm.refNoEngineerLogin': selected ? selected.login : ''
      });
      return;
    }

    this.setData({
      detailEditWorkerIndex: index,
      'detailForm.engineer': selected ? selected.name : '',
      'detailForm.engineerLogin': selected ? selected.login : ''
    });
  },

  async submitDetailAction() {
    if (this._disposed || this._confirmingDetailSave || this.data.isDetailSubmitting) return;
    const detailItem = this.data.detailItem;
    const detailForm = this.data.detailForm || createDefaultDetailForm();
    const detailMode = this.data.detailMode;

    if (!detailItem || !detailItem.id) {
      wx.showToast({
        title: TEXTS.saveFailed,
        icon: 'none'
      });
      return;
    }

    let payload = null;

    if (detailMode === DETAIL_MODE_DISPATCH) {
      payload = {
        id: detailItem.id,
        action: 'RefNo',
        // MIG-008 区域口径随入口传递；MIG-010 对齐旧系统：派工不传 SWO/派单日期，后端受付记录写 NULL
        areaScope: this._areaScope || '',
        memo: normalizeString(detailForm.memo),
        refNoDate: normalizeString(detailForm.refNoDate),
        refNoEngineer: normalizeString(detailForm.refNoEngineer),
        refNoEngineerLogin: normalizeString(detailForm.refNoEngineerLogin),
        refNoManhour: normalizeString(detailForm.refNoManhour)
      };

      if (!payload.refNoDate) {
        wx.showToast({
          title: TEXTS.dispatchDateRequired,
          icon: 'none'
        });
        return;
      }

      if (!payload.refNoEngineer) {
        wx.showToast({
          title: TEXTS.dispatchEngineerRequired,
          icon: 'none'
        });
        return;
      }
    } else {
      payload = {
        id: detailItem.id,
        action: 'Edit',
        areaScope: this._areaScope || '',
        projection: normalizeString(detailForm.projection),
        engineer: normalizeString(detailForm.engineer),
        startDate: normalizeString(detailForm.startDate),
        endDate: normalizeString(detailForm.endDate),
        status: normalizeString(detailForm.status),
        memo: normalizeString(detailForm.memo),
        swo: normalizeString(detailForm.swo),
        swoDate: normalizeString(detailForm.swoDate)
      };

      if (!payload.projection) {
        wx.showToast({
          title: TEXTS.projectionRequired,
          icon: 'none'
        });
        return;
      }

      if (!payload.startDate) {
        wx.showToast({
          title: TEXTS.startDateRequired,
          icon: 'none'
        });
        return;
      }
    }

    if (detailMode === DETAIL_MODE_DISPATCH) {
      // 非 TQD 派工沿用旧 confirm；固定已校验快照，取消或确认期间换单均不写入。
      const context = auth.captureSessionContext();
      this._confirmingDetailSave = true;
      let confirmed;
      try {
        confirmed = await new Promise((resolve) => {
          wx.showModal({
            title: '保存提醒',
            content: '确实要保存吗？',
            confirmText: TEXTS.submitAction,
            cancelText: TEXTS.cancelAction,
            success: (result) => resolve(!!(result && result.confirm)),
            fail: () => resolve(false)
          });
        });
      } finally {
        this._confirmingDetailSave = false;
      }
      if (this._disposed || !auth.isCurrentSession(context) || !this.data.detailVisible
        || this.data.detailItem !== detailItem || this.data.detailMode !== detailMode) return;
      if (!confirmed) {
        wx.showToast({ title: '已经取消了保存操作', icon: 'none' });
        return;
      }
    }

    this.setData({ isDetailSubmitting: true });

    try {
      const result = await requestQuickApplyApi(SAVE_ENDPOINT, payload);
      if (!result || result.success === false) {
        this.setData({ isDetailSubmitting: false });
        this.handleRequestFailure(result, TEXTS.saveFailed);
        return;
      }

      wx.showToast({
        title: result.msg || TEXTS.saveSuccess,
        icon: 'success'
      });

      this.closeDetailDialogImmediate();

      this.loadArrangementList({
        pageNo: 1,
        sortBy: this.data.activeSortKey,
        sortDirection: this.data.activeSortDirection,
        searchForm: this.data.appliedSearchForm,
        silent: true
      });
    } catch (error) {
      this.setData({ isDetailSubmitting: false });
      wx.showToast({
        title: (error && error.message) || TEXTS.saveFailed,
        icon: 'none'
      });
    }
  },

  openAddDialog() {
    this.openDrawer('add', {
      detailVisible: false,
      detailItem: null,
      customerKeyword: '',
      customerOptions: [],
      customerDisplayOptions: [TEXTS.selectCustomer],
      customerIndex: 0,
      deviceOptions: [],
      deviceDisplayOptions: [TEXTS.selectDevice],
      deviceIndex: 0,
      workerIndex: 0,
      form: createDefaultForm()
    });

    if (!this.data.workerOptions.length) {
      this.loadWorkerOptions(false);
    }
  },

  closeAddDialog() {
    return this.closeDrawer('add', {
      beforeHideData: {
        isSubmitting: false
      }
    });
  },

  onCustomerKeywordInput(e) {
    this.setData({
      customerKeyword: normalizeString(e.detail.value)
    });
  },

  async searchCustomers() {
    const keyword = normalizeString(this.data.customerKeyword);
    if (!keyword) {
      this.setData({
        customerOptions: [],
        customerDisplayOptions: [TEXTS.selectCustomer],
        customerIndex: 0,
        deviceOptions: [],
        deviceDisplayOptions: [TEXTS.selectDevice],
        deviceIndex: 0,
        'form.customerId': '',
        'form.customerName': '',
        'form.sApparatusId': '',
        'form.apparatusModel': ''
      });
      return;
    }

    this.setData({ isSearchingCustomers: true });

    try {
      const result = await requestQuickApplyApi(CUSTOMER_ENDPOINT, { keyword });
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.loadFailed);
        return;
      }

      const data = result.data || {};
      const list = Array.isArray(data.list) ? data.list.map(normalizeCustomerItem) : [];
      const displayOptions = [TEXTS.selectCustomer].concat(list.map((item) => item.customerName));

      this.setData({
        customerOptions: list,
        customerDisplayOptions: displayOptions,
        customerIndex: 0,
        deviceOptions: [],
        deviceDisplayOptions: [TEXTS.selectDevice],
        deviceIndex: 0,
        'form.customerId': '',
        'form.customerName': '',
        'form.sApparatusId': '',
        'form.apparatusModel': ''
      });

      if (!list.length) {
        wx.showToast({
          title: TEXTS.customerEmpty,
          icon: 'none'
        });
      }
    } catch (error) {
      wx.showToast({
        title: (error && error.message) || TEXTS.loadFailed,
        icon: 'none'
      });
    } finally {
      this.setData({ isSearchingCustomers: false });
    }
  },

  async loadWorkerOptions(silent) {
    this.setData({ isLoadingWorkers: true });

    try {
      const result = await requestQuickApplyApi(WORKER_ENDPOINT, {});
      if (!result || result.success === false) {
        if (!silent) {
          this.handleRequestFailure(result, TEXTS.loadFailed);
        }
        return;
      }

      const data = result.data || {};
      const list = Array.isArray(data.list) ? data.list.map(normalizeWorkerItem) : [];
      const detailForm = this.data.detailForm || createDefaultDetailForm();
      this.setData({
        workerOptions: list,
        workerDisplayOptions: [TEXTS.selectEngineer].concat(list.map((item) => item.displayText)),
        workerIndex: findWorkerIndex(list, this.data.form && this.data.form.engineer, ''),
        detailEditWorkerIndex: findWorkerIndex(list, detailForm.engineer, detailForm.engineerLogin),
        detailDispatchWorkerIndex: findWorkerIndex(list, detailForm.refNoEngineer, detailForm.refNoEngineerLogin)
      });

      if (!list.length && !silent) {
        wx.showToast({
          title: TEXTS.workerEmpty,
          icon: 'none'
        });
      }
    } catch (error) {
      if (!silent) {
        wx.showToast({
          title: (error && error.message) || TEXTS.loadFailed,
          icon: 'none'
        });
      }
    } finally {
      this.setData({ isLoadingWorkers: false });
    }
  },

  async onCustomerPickerChange(e) {
    const index = Number(e.detail.value) || 0;

    if (index <= 0) {
      this.setData({
        customerIndex: 0,
        deviceOptions: [],
        deviceDisplayOptions: [TEXTS.selectDevice],
        deviceIndex: 0,
        'form.customerId': '',
        'form.customerName': '',
        'form.sApparatusId': '',
        'form.apparatusModel': ''
      });
      return;
    }

    const selected = this.data.customerOptions[index - 1];
    if (!selected) {
      return;
    }

    this.setData({
      customerIndex: index,
      deviceOptions: [],
      deviceDisplayOptions: [TEXTS.selectDevice],
      deviceIndex: 0,
      'form.customerId': selected.customerId,
      'form.customerName': selected.customerName,
      'form.sApparatusId': '',
      'form.apparatusModel': ''
    });

    await this.loadCustomerDevices(selected.customerId);
  },

  async loadCustomerDevices(customerId) {
    const normalizedCustomerId = normalizeString(customerId);
    if (!normalizedCustomerId) {
      return;
    }

    this.setData({ isLoadingDevices: true });

    try {
      const result = await requestQuickApplyApi(DEVICE_ENDPOINT, {
        customerId: normalizedCustomerId
      });

      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.loadFailed);
        return;
      }

      const data = result.data || {};
      const list = Array.isArray(data.list) ? data.list.map(normalizeDeviceItem) : [];
      this.setData({
        deviceOptions: list,
        deviceDisplayOptions: [TEXTS.selectDevice].concat(list.map((item) => item.apparatusModel)),
        deviceIndex: 0
      });

      if (!list.length) {
        wx.showToast({
          title: TEXTS.deviceEmpty,
          icon: 'none'
        });
      }
    } catch (error) {
      wx.showToast({
        title: (error && error.message) || TEXTS.loadFailed,
        icon: 'none'
      });
    } finally {
      this.setData({ isLoadingDevices: false });
    }
  },

  onDevicePickerChange(e) {
    const index = Number(e.detail.value) || 0;
    const selected = index > 0 ? this.data.deviceOptions[index - 1] : null;

    this.setData({
      deviceIndex: index,
      'form.sApparatusId': selected ? selected.sApparatusId : '',
      'form.apparatusModel': selected ? selected.apparatusModel : ''
    });
  },

  onEngineerPickerChange(e) {
    const index = Number(e.detail.value) || 0;
    const selected = index > 0 ? this.data.workerOptions[index - 1] : null;

    this.setData({
      workerIndex: index,
      'form.engineer': selected ? selected.name : ''
    });
  },

  onFormFieldInput(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) {
      return;
    }

    const rawValue = e && e.detail ? e.detail.value : '';
    const nextValue = field === 'memo'
      ? String(rawValue == null ? '' : rawValue)
      : normalizeString(rawValue);

    this.setData({
      [`form.${field}`]: nextValue
    });
  },

  onDateFieldChange(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) {
      return;
    }

    this.setData({
      [`form.${field}`]: normalizeString(e.detail.value)
    });
  },

  async submitAdd() {
    if (this.data.isSubmitting) {
      return;
    }

    const form = this.data.form || createDefaultForm();
    const payload = {
      sApparatusId: normalizeString(form.sApparatusId),
      projection: normalizeString(form.projection),
      engineer: normalizeString(form.engineer),
      startDate: normalizeString(form.startDate),
      endDate: normalizeString(form.endDate),
      status: normalizeString(form.status),
      memo: normalizeString(form.memo),
      swo: normalizeString(form.swo),
      swoDate: normalizeString(form.swoDate)
    };

    if (!payload.sApparatusId) {
      wx.showToast({
        title: TEXTS.apparatusRequired,
        icon: 'none'
      });
      return;
    }

    if (!payload.projection) {
      wx.showToast({
        title: TEXTS.projectionRequired,
        icon: 'none'
      });
      return;
    }

    if (!payload.startDate) {
      wx.showToast({
        title: TEXTS.startDateRequired,
        icon: 'none'
      });
      return;
    }

    const confirmed = await new Promise((resolve) => {
      wx.showModal({
        title: TEXTS.createConfirmTitle,
        content: TEXTS.createConfirmContent,
        confirmText: TEXTS.submitAction,
        cancelText: TEXTS.cancelAction,
        success: (result) => resolve(!!(result && result.confirm)),
        fail: () => resolve(false)
      });
    });

    if (!confirmed) {
      wx.showToast({
        title: TEXTS.createCancelled,
        icon: 'none'
      });
      return;
    }

    this.setData({ isSubmitting: true });

    try {
      const result = await requestQuickApplyApi(CREATE_ENDPOINT, payload);
      if (!result || result.success === false) {
        this.setData({ isSubmitting: false });
        this.handleRequestFailure(result, TEXTS.createFailed);
        return;
      }

      wx.showToast({
        title: result.msg || TEXTS.createSuccess,
        icon: 'success'
      });

      this.setData({
        addVisible: false,
        isSubmitting: false
      });

      this.loadArrangementList({
        pageNo: 1,
        sortBy: this.data.activeSortKey,
        sortDirection: this.data.activeSortDirection,
        searchForm: this.data.appliedSearchForm,
        silent: true
      });
    } catch (error) {
      this.setData({ isSubmitting: false });
      wx.showToast({
        title: (error && error.message) || TEXTS.createFailed,
        icon: 'none'
      });
    }
  },

  goBack() {
    const pages = getCurrentPages();
    if (Array.isArray(pages) && pages.length > 1) {
      wx.navigateBack({ delta: 1 });
      return;
    }

    wx.reLaunch({ url: '/pages/Home/Home' });
  },

  // 回到顶部：平滑滚回页首（时长与 VisitPlanBrowse 一致）；滚动途中吸顶、导航胶囊和按钮自身照常随 onPageScroll 切换
  scrollToTop() {
    wx.pageScrollTo({ scrollTop: 0, duration: 300 });
  },

  noop() {},

  // 系统返回/侧滑：顶层遮罩优先关闭
  getOpenOverlayClosers: function () {
    var list = [];
    var self = this;
    if (self.data.detailVisible && typeof self.closeDetailDialog === 'function') {
      list.push(function () { self.closeDetailDialog(); });
    }
    if (self.data.addVisible && typeof self.closeAddDialog === 'function') {
      list.push(function () { self.closeAddDialog(); });
    }
    if (self.data.searchVisible && typeof self.closeSearchDialog === 'function') {
      list.push(function () { self.closeSearchDialog(); });
    }
    return list;
  },

}, {"title":"待安排事项","customNavigation":true}));
