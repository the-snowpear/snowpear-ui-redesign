const cache = require('../../../utils/cache/index');
'use strict';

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
const ENTER_DELAY_MS = 80;
const SEARCH_TRANSITION_MS = 320;
const SEARCH_ENTER_DELAY_MS = 24;
const INITIAL_SEARCH_OPEN_DELAY_MS = 420;
const DEFAULT_PAGE_SIZE = 50;
const SEARCH_BACKDROP_ALPHA = 0.32;
const SEARCH_BACKDROP_BLUR_RPX = 10;
const SEARCH_REBOUND_TRANSITION = 'transform 220ms cubic-bezier(0.22, 0.61, 0.36, 1)';
const SEARCH_PANEL_TRANSITION = 'transform 320ms cubic-bezier(0.22, 0.61, 0.36, 1)';
const SEARCH_BACKDROP_TRANSITION = 'background 320ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter 320ms cubic-bezier(0.22, 0.61, 0.36, 1), -webkit-backdrop-filter 320ms cubic-bezier(0.22, 0.61, 0.36, 1)';
const SEARCH_BACKDROP_REBOUND_TRANSITION = 'background 220ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter 220ms cubic-bezier(0.22, 0.61, 0.36, 1), -webkit-backdrop-filter 220ms cubic-bezier(0.22, 0.61, 0.36, 1)';
const SEARCH_HIDDEN_TRANSLATE = '100%';
const SEARCH_OPEN_TRANSLATE = '0';
const SEARCH_CLOSE_THRESHOLD = 72;
const SEARCH_VERTICAL_RATIO = 1.2;
const SEARCH_PROGRESS_DISTANCE = SEARCH_CLOSE_THRESHOLD * 3;
const SEARCH_LINKAGE_FIELDS = ['area', 'region', 'bu', 'producer'];
const REQUEST_ENDPOINTS = {
  list: '/api/Dispatch/GetMaintainBrowseList',
  searchOptions: '/api/Dispatch/GetMaintainBrowseSearchOptions'
};
const DETAIL_PAGE = '/pages/Dispatch/MaintainDetail/MaintainDetail';
// 旧页查询到超过 100 条时 alert 提醒收窄条件（MaintainBrowse.html:439-442）
const MANY_RESULT_THRESHOLD = 100;
// 对齐旧 Uselog Page=location.pathname；小程序记真实 route
const USED_LOG_PAGE = '/pages/Dispatch/MaintainBrowse/MaintainBrowse';

const TEXTS = {
  pageTitle: '点检保养案件',
  sectionTitle: '点检保养案件',
  countPrefix: '共 ',
  countSuffix: ' 条记录',
  searchTitle: '条件搜索',
  searchSubtitle: '抽屉顶部支持关键词搜索，下方字段与旧页搜索条件保持一致',
  keywordLabel: '关键字',
  keywordPlaceholder: '搜索合同号、RefNo、客户、设备、区域或工程师',
  keywordSearchAction: '搜索',
  keywordHint: '关键字检索与下方筛选条件互斥：点这里只按关键字查，点底部「开始查询」只按筛选条件查',
  keywordRequired: '请输入关键字查询！',
  keywordApplied: '已按关键字检索',
  filterApplied: '已应用搜索条件',
  searchSubmitAction: '开始查询',
  searchResetAction: '重置条件',
  allOption: 'All',
  areaLabel: '区域',
  regionLabel: '省份',
  buLabel: 'BU',
  producerLabel: '厂家',
  contractNoLabel: '合同号码',
  refNoLabel: 'RefNo',
  customerLabel: '用户',
  apparatusModelLabel: '设备',
  workerLabel: '工程师',
  resultLabel: '案件状态',
  applyDateFromLabel: '点检预安排日期从',
  applyDateToLabel: '点检预安排日期至',
  inputPlaceholder: '输入关键字',
  emptyTitle: '暂无点检保养案件',
  emptySubtitle: '可以调整搜索条件后重新查询',
  retryHint: '请检查网络后重试',
  retryAction: '重试刷新',
  loadingMore: '加载更多中...',
  noMoreData: '已经到底了',
  loadMoreFailed: '加载失败，请上拉或点击重试',
  loadFailed: '加载点检保养列表失败',
  searchOptionsFailed: '加载搜索条件失败',
  bindRequired: '请先绑定员工账号',
  invalidResponse: '服务返回格式不正确',
  customerLineLabel: '用户',
  apparatusLineLabel: '设备',
  planLineLabel: '计划',
  dispatchLineLabel: '派工',
  scopeLineLabel: '范围',
  pendingDispatchText: '暂未派工',
  // 旧页查询到记录数超 100 个时的 alert 原文（MaintainBrowse.html:439-442）
  manyResultTip: '查询到记录数超100个，为便于查看，请选择合适条件查询！'
};

function createDefaultSearchForm() {
  return {
    area: '',
    region: '',
    bu: '',
    producer: '',
    contractNo: '',
    refNo: '',
    customerName: '',
    apparatusModel: '',
    worker: '',
    result: '',
    applyDateFrom: '',
    applyDateTo: ''
  };
}

function createDefaultSearchOptionLists() {
  return {
    area: [TEXTS.allOption],
    region: [TEXTS.allOption],
    bu: [TEXTS.allOption],
    producer: [TEXTS.allOption],
    apparatusModel: [TEXTS.allOption],
    worker: [TEXTS.allOption],
    result: [
      TEXTS.allOption,
      '不急',
      '已超期',
      '已派工',
      '不派工',
      '应该提交',
      '必须提交',
      '不能提交'
    ]
  };
}

function createDefaultSearchPickerIndexes() {
  return {
    area: 0,
    region: 0,
    bu: 0,
    producer: 0,
    apparatusModel: 0,
    worker: 0,
    result: 0
  };
}

function clampProgress(progress) {
  return Math.max(0, Math.min(1, Number(progress) || 0));
}

function buildSearchPanelStyle(translateY, transition) {
  const resolvedTranslate = typeof translateY === 'number'
    ? Math.max(0, translateY) + 'px'
    : (translateY || SEARCH_OPEN_TRANSLATE);
  return 'transform: translate3d(0, ' + resolvedTranslate + ', 0); transition: ' + (transition || 'none') + ';';
}

function buildSearchBackdropStyle(progress, transition) {
  const p = clampProgress(progress);
  const alpha = (SEARCH_BACKDROP_ALPHA * p).toFixed(3);
  const blur = (SEARCH_BACKDROP_BLUR_RPX * p).toFixed(2);
  return 'background: rgba(15, 23, 42, ' + alpha + '); backdrop-filter: blur(' + blur + 'rpx); -webkit-backdrop-filter: blur(' + blur + 'rpx); transition: ' + (transition || 'none') + ';';
}

function getSearchBackdropProgress(offset) {
  return 1 - clampProgress((Number(offset) || 0) / SEARCH_PROGRESS_DISTANCE);
}

function buildFixedPageLockStyle(scrollTop) {
  const normalizedTop = Math.max(0, Number(scrollTop) || 0);
  return 'overflow:hidden;height:100vh;position:fixed;left:0;right:0;top:-' + normalizedTop + 'px;width:100%;';
}

function shouldCloseSearch(deltaX, deltaY) {
  return deltaY > SEARCH_CLOSE_THRESHOLD && Math.abs(deltaY) > Math.abs(deltaX) * SEARCH_VERTICAL_RATIO;
}

function cloneSearchForm(form) {
  const source = form || {};
  return {
    area: normalizeString(source.area),
    region: normalizeString(source.region),
    bu: normalizeString(source.bu),
    producer: normalizeString(source.producer),
    contractNo: normalizeString(source.contractNo),
    refNo: normalizeString(source.refNo),
    customerName: normalizeString(source.customerName),
    apparatusModel: normalizeString(source.apparatusModel),
    worker: normalizeString(source.worker),
    result: normalizeString(source.result),
    applyDateFrom: normalizeString(source.applyDateFrom),
    applyDateTo: normalizeString(source.applyDateTo)
  };
}

function normalizeOptionList(values) {
  const unique = [];
  const cache = Object.create(null);

  (Array.isArray(values) ? values : []).forEach((item) => {
    const value = normalizeString(item);
    const key = value.toLowerCase();
    if (!value || key === 'all' || cache[key]) {
      return;
    }

    cache[key] = true;
    unique.push(value);
  });

  return [TEXTS.allOption].concat(unique);
}

function findOptionIndex(options, value) {
  const normalizedValue = normalizeString(value);
  if (!normalizedValue) {
    return 0;
  }

  const list = Array.isArray(options) ? options : [];
  const index = list.findIndex((item) => normalizeString(item) === normalizedValue);
  return index >= 0 ? index : 0;
}

function buildSearchOptionState(form, lists) {
  const nextForm = cloneSearchForm(form);
  const nextIndexes = createDefaultSearchPickerIndexes();
  Object.keys(nextIndexes).forEach((field) => {
    const index = findOptionIndex(lists[field], nextForm[field]);
    nextIndexes[field] = index;
    if (nextForm[field] && index === 0) {
      nextForm[field] = '';
    }
  });

  return {
    searchForm: nextForm,
    searchPickerIndexes: nextIndexes,
    searchOptionLists: lists
  };
}

function resolveTimeSpanTone(timeSpan) {
  const value = normalizeString(timeSpan);
  if (value.indexOf('超') >= 0) {
    return {
      pillStyle: 'background:#EF4444;color:#FFFFFF;',
      accentStyle: 'background:#EF4444;',
      tagStyle: 'background:rgba(239,68,68,0.14);color:#B91C1C;'
    };
  }

  if (value.indexOf('本月') >= 0) {
    return {
      pillStyle: 'background:#F59E0B;color:#FFFFFF;',
      accentStyle: 'background:#F59E0B;',
      tagStyle: 'background:rgba(245,158,11,0.14);color:#B45309;'
    };
  }

  if (value.indexOf('下月') >= 0) {
    return {
      pillStyle: 'background:#3B82F6;color:#FFFFFF;',
      accentStyle: 'background:#3B82F6;',
      tagStyle: 'background:rgba(59,130,246,0.12);color:#1D4ED8;'
    };
  }

  return {
    pillStyle: 'background:rgba(148,163,184,0.18);color:#475569;',
    accentStyle: 'background:#94A3B8;',
    tagStyle: 'background:rgba(148,163,184,0.14);color:#475569;'
  };
}

// 对齐旧页整卡颜色规则（MaintainBrowse.html:448-458）：
// 已派工（派工时间非空）=无色；合同状态含「正常」=绿（可以派工）；其它=黄（必须区域经理派工）
function resolveContractStatusTone(contractStatus, dispatchDate) {
  if (normalizeString(dispatchDate)) {
    return {
      tagStyle: 'background:rgba(148,163,184,0.14);color:#475569;',
      accentStyle: 'background:#94A3B8;'
    };
  }

  if (normalizeString(contractStatus).indexOf('正常') >= 0) {
    return {
      tagStyle: 'background:rgba(34,197,94,0.16);color:#15803D;',
      accentStyle: 'background:#22C55E;'
    };
  }

  return {
    tagStyle: 'background:rgba(245,158,11,0.18);color:#B45309;',
    accentStyle: 'background:#F59E0B;'
  };
}

function buildDispatchText(item) {
  const engineer = normalizeString(item.DispatchEngineer || item.dispatchEngineer);
  const dispatchDate = normalizeString(item.DispatchDate1 || item.dispatchDate1);
  if (!engineer && !dispatchDate) {
    return TEXTS.pendingDispatchText;
  }

  return [engineer, dispatchDate].filter(Boolean).join(' / ');
}

function buildListCard(item, index) {
  const refNo = normalizeString(item.RefNo || item.refNo);
  const contractNo = formatFieldValue(item.ContractNo || item.contractNo);
  const customerName = formatFieldValue(item.CustomerName || item.customerName);
  const apparatusModel = formatFieldValue(item.ApparatusModel || item.apparatusModel);
  const timeSpan = formatFieldValue(item.TimeSpan || item.timeSpan);
  const receiveDate = formatFieldValue(item.ReceiveDate1 || item.receiveDate1);
  const contractStatus = formatFieldValue(item.ContractStatus || item.contractStatus);
  const area = normalizeString(item.Area || item.area);
  const region = normalizeString(item.Region || item.region);
  const bu = normalizeString(item.BU || item.bu);
  const producer = normalizeString(item.Producer || item.producer);
  const tones = resolveTimeSpanTone(timeSpan);
  const statusTones = resolveContractStatusTone(item.ContractStatus || item.contractStatus, item.DispatchDate1 || item.dispatchDate1);

  return {
    id: normalizeString(item.Id || item.id || refNo || `maintain-${index + 1}`),
    refNo: refNo || DEFAULT_EMPTY_TEXT,
    contractNo,
    customerName,
    apparatusModel,
    timeSpan,
    receiveDate,
    dispatchText: buildDispatchText(item),
    contractStatus,
    areaRegionText: [area, region].filter(Boolean).join(' / ') || DEFAULT_EMPTY_TEXT,
    producerBuText: [producer, bu].filter(Boolean).join(' / ') || DEFAULT_EMPTY_TEXT,
    pillStyle: tones.pillStyle,
    accentStyle: statusTones.accentStyle,
    tagStyle: statusTones.tagStyle
  };
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  behaviors: [overlayBackIntercept],

  data: {
    texts: TEXTS,
    skeletonRows: [0, 1, 2],
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    pageLockStyle: '',
    pageContentLockStyle: '',
    keyword: '',
    isEntered: false,
    isLoading: false,
    isLoadingMore: false,
    hasLoaded: false,
    hasListError: false,
    listLoadState: 'hidden',
    showManyResultTip: false,
    listData: [],
    totalCount: 0,
    pageNo: 1,
    pageSize: DEFAULT_PAGE_SIZE,
    hasMore: false,
    searchVisible: false,
    searchEntered: false,
    searchPanelStyle: buildSearchPanelStyle(SEARCH_HIDDEN_TRANSLATE, SEARCH_PANEL_TRANSITION),
    searchBackdropStyle: buildSearchBackdropStyle(0, SEARCH_BACKDROP_TRANSITION),
    searchForm: createDefaultSearchForm(),
    appliedSearchForm: createDefaultSearchForm(),
    searchOptionLists: createDefaultSearchOptionLists(),
    searchPickerIndexes: createDefaultSearchPickerIndexes()
  },

  onLoad() {
    this._pageScrollTop = 0;
    this._pageLockScrollTop = 0;
    this._disposed = false;
    this._activeQuery = null;
    this._pendingSubmitToast = '';
    this.syncNavLayout();
    // 对齐旧页 document.ready → Uselog()；失败静默，不打断主流程
    this.saveUsedLog();
    this.prepareInitialSearchDialog();
  },

  onReady() {
    this.openInitialSearchDialog();
  },

  onShow() {
    this.syncNavLayout();
    cache.consumeLegacyRefreshKeys();
    if (cache.hasTagChanged('maintenance-list', this._refreshTagVersion)) {
      this._refreshTagVersion = cache.getTagVersion('maintenance-list');
      if (this.data.hasLoaded) {
        this.fetchMaintainList(this._activeQuery || this.buildDefaultQuery(), { silent: true });
      }
    }
  },

  onReachBottom() {
    if (this.data.searchVisible) {
      return;
    }

    // 页码、互斥与「没有更多」判断都交给公共分页工具，这里不再自行推算下一页
    this.getMaintainPagination().loadMore();
  },

  onPageScroll(e) {
    if (!this.data.searchVisible) {
      this._pageScrollTop = Math.max(0, Number(e.scrollTop) || 0);
    }
  },

  onUnload() {
    this._disposed = true;
    if (this._pagination) {
      this._pagination.dispose();
      this._pagination = null;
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

    if (this._initialSearchTimer) {
      clearTimeout(this._initialSearchTimer);
      this._initialSearchTimer = null;
    }

    this._searchTouchStart = null;
    this._searchDragOffset = 0;
    this._searchDragging = false;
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

  releasePageScrollLock() {
    const restoreTop = this._pageLockScrollTop;
    this.setData({
      pageLockStyle: '',
      pageContentLockStyle: ''
    }, () => {
      wx.nextTick(() => {
        wx.pageScrollTo({ scrollTop: restoreTop, duration: 0 });
      });
    });
  },

  resetSearchDragState() {
    this._searchTouchStart = null;
    this._searchDragOffset = 0;
    this._searchDragging = false;
  },

  setSearchVisualState(translateY, panelTransition, backdropProgress, backdropTransition) {
    this.setData({
      searchPanelStyle: buildSearchPanelStyle(translateY, panelTransition),
      searchBackdropStyle: buildSearchBackdropStyle(backdropProgress, backdropTransition)
    });
  },

  prepareInitialSearchDialog() {
    this._initialSearchPromptActive = true;
    if (!this.data.hasLoaded && !this.data.isLoading) {
      this.setData({ isLoading: true });
    }
  },

  openInitialSearchDialog() {
    if (!this._initialSearchPromptActive) {
      return;
    }
    if (this._initialSearchTimer) {
      clearTimeout(this._initialSearchTimer);
      this._initialSearchTimer = null;
    }

    wx.nextTick(() => {
      this._initialSearchTimer = setTimeout(() => {
        this._initialSearchTimer = null;
        if (!this.data.searchVisible && !this.data.hasLoaded) {
          this.openSearchDialog();
        } else {
          this._initialSearchPromptActive = false;
        }
      }, INITIAL_SEARCH_OPEN_DELAY_MS);
    });
  },

  /**
   * 对齐旧 UntitledTQ.Uselog → tqaj.SaveUsedlog → UsedlogTable。
   * Name/Login 由后端 session 解析，设备字段来自小程序系统信息。
   */
  saveUsedLog() {
    const device = {
      platform: 'miniprogram',
      width: '',
      height: '',
      mobile: '',
      phone: '',
      os: '',
      tablet: ''
    };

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
    } catch (e) {
      // 设备信息失败仍尝试写日志
    }

    requestQuickApplyApi('/api/Document/SaveUsedlog', {
      page: USED_LOG_PAGE,
      platform: device.platform,
      width: device.width,
      height: device.height,
      mobile: device.mobile,
      phone: device.phone,
      os: device.os,
      tablet: device.tablet
    }).catch(() => {
      // 旧页 error 会 alert；只读查询页静默失败，避免打扰
    });
  },

  async requestApi(path, payload, fallbackMessage) {
    const result = await requestQuickApplyApi(path, payload || {});
    if (!result || typeof result !== 'object' || Array.isArray(result)) {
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

  buildDefaultQuery() {
    return { keyword: '', filters: createDefaultSearchForm() };
  },

  buildListRequestPayload(query, pageNo, pageSize) {
    const safeForm = cloneSearchForm((query && query.filters) || {});
    return {
      keyword: normalizeString(query && query.keyword),
      pageNo: Number(pageNo) || 1,
      pageSize: Number(pageSize) || DEFAULT_PAGE_SIZE,
      filters: {
        area: safeForm.area,
        region: safeForm.region,
        bu: safeForm.bu,
        producer: safeForm.producer,
        contractNo: safeForm.contractNo,
        refNo: safeForm.refNo,
        customerName: safeForm.customerName,
        apparatusModel: safeForm.apparatusModel,
        worker: safeForm.worker,
        result: safeForm.result,
        applyDateFrom: safeForm.applyDateFrom,
        applyDateTo: safeForm.applyDateTo
      }
    };
  },

  getMaintainPagination() {
    if (!this._pagination) {
      this._pagination = createPagination({
        pageSize: this.data.pageSize || DEFAULT_PAGE_SIZE,
        fetchPage: (request) => this.fetchMaintainPage(request),
        onChange: (state, event) => this.applyMaintainPagination(state, event)
      });
    }
    return this._pagination;
  },

  // 提交一次新查询。追加只走 loadMore()，不再读取仍在编辑的抽屉条件。
  fetchMaintainList(query, options) {
    const opts = options || {};
    const safeQuery = {
      keyword: normalizeString(query && query.keyword),
      filters: cloneSearchForm((query && query.filters) || {})
    };
    return this.getMaintainPagination().reload(safeQuery, { silent: !!opts.silent });
  },

  retryMaintainList() {
    return this.getMaintainPagination().retry();
  },

  fetchMaintainPage(request) {
    const payload = this.buildListRequestPayload(request.query, request.pageNo, request.pageSize);
    return requestQuickApplyApi(REQUEST_ENDPOINTS.list, payload).then((result) => {
      if (!result || typeof result !== 'object' || Array.isArray(result)) {
        throw new Error(TEXTS.invalidResponse);
      }

      if (result.success === false) {
        // 保留原响应，由分页回调处理登录失效/绑定要求
        const error = new Error(result.msg || TEXTS.loadFailed);
        error.result = result;
        throw error;
      }

      const data = result.data || {};
      const rawList = Array.isArray(data.list) ? data.list : [];
      const list = rawList.map((item, index) => buildListCard(item, request.loadedCount + index));
      const totalCount = Number(data.totalCount);
      const safeTotalCount = totalCount >= 0
        ? Math.max(totalCount, request.loadedCount + list.length)
        : request.loadedCount + list.length;
      const responsePageNo = Number(data.pageNo) || request.pageNo;
      const responsePageSize = Number(data.pageSize) || request.pageSize;

      return {
        list,
        pageNo: responsePageNo,
        pageSize: responsePageSize,
        totalCount: safeTotalCount,
        hasMore: typeof data.hasMore === 'boolean'
          ? data.hasMore
          : responsePageNo * responsePageSize < safeTotalCount
      };
    });
  },

  applyMaintainPagination(state, event) {
    let listLoadState = 'hidden';
    if (state.list.length && !state.isLoading) {
      listLoadState = state.isLoadingMore
        ? 'loading'
        : state.errorPhase === 'more'
          ? 'error'
          : !state.hasMore ? 'finished' : 'hidden';
    }

    const loadingData = {
      isLoading: state.isLoading,
      isLoadingMore: state.isLoadingMore,
      hasListError: state.errorPhase === 'reload',
      listLoadState
    };

    if (event.type === 'start') {
      // 新查询期间先撤掉上一轮的超量提示，避免与尚未返回的结果不符
      this.setData(event.append ? loadingData : Object.assign({}, loadingData, { showManyResultTip: false }));
      return;
    }

    if (event.type === 'discarded') {
      this._pendingSubmitToast = '';
      this.setData(loadingData);
      return;
    }

    // 提交查询的成功提示只在本次请求确实成功后发出，追加分页不重复提示
    const submitToast = !event.append ? normalizeString(this._pendingSubmitToast) : '';
    if (!event.append) {
      this._pendingSubmitToast = '';
    }

    const query = event.query || {};
    this._activeQuery = {
      keyword: normalizeString(query.keyword),
      filters: cloneSearchForm(query.filters)
    };

    this.setData(Object.assign({}, loadingData, {
      listData: state.list,
      totalCount: state.totalCount,
      pageNo: state.pageNo,
      pageSize: state.pageSize,
      hasMore: state.hasMore,
      hasLoaded: state.hasLoaded,
      keyword: normalizeString(query.keyword),
      appliedSearchForm: cloneSearchForm(query.filters),
      // 旧页超过 100 条会 alert 提醒收窄条件；分页展示后改为标题卡片下的常驻提示气泡
      showManyResultTip: state.errorPhase !== 'reload' && state.totalCount > MANY_RESULT_THRESHOLD
    }));

    if (!event.append) {
      this.triggerContentEnter();
    }

    if (event.type === 'error') {
      const result = state.error && state.error.result;
      if (result && auth.isAuthFailure(result)) {
        auth.handleUnauthorized({ message: result.msg || '登录状态已失效，请重新登录', context: result.context, isCurrent: () => !this._disposed });
        return;
      }
      if (!event.meta.silent) {
        wx.showToast({ title: (state.error && state.error.message) || TEXTS.loadFailed, icon: 'none' });
      }
      return;
    }

    if (submitToast) {
      wx.showToast({ title: submitToast, icon: 'none' });
    }
  },

  async loadSearchOptions(form) {
    const safeForm = cloneSearchForm(form);
    const result = await this.requestApi(
      REQUEST_ENDPOINTS.searchOptions,
      {
        area: safeForm.area,
        region: safeForm.region,
        bu: safeForm.bu,
        producer: safeForm.producer
      },
      TEXTS.searchOptionsFailed
    );

    if (!result) {
      return false;
    }

    const data = result.data || {};
    const lists = {
      area: normalizeOptionList(data.areaOptions),
      region: normalizeOptionList(data.regionOptions),
      bu: normalizeOptionList(data.buOptions),
      producer: normalizeOptionList(data.producerOptions),
      apparatusModel: normalizeOptionList(data.apparatusModelOptions),
      worker: normalizeOptionList(data.workerOptions),
      result: normalizeOptionList(data.resultOptions && data.resultOptions.length ? data.resultOptions : createDefaultSearchOptionLists().result)
    };

    this.setData(buildSearchOptionState(safeForm, lists));
    return true;
  },

  openSearchDialog() {
    if (this._searchCloseTimer) {
      clearTimeout(this._searchCloseTimer);
      this._searchCloseTimer = null;
    }

    if (this._searchEnterTimer) {
      clearTimeout(this._searchEnterTimer);
      this._searchEnterTimer = null;
    }

    const nextForm = cloneSearchForm(this.data.appliedSearchForm);
    this.resetSearchDragState();
    this.lockPageScroll();
    this.setData({
      searchVisible: true,
      searchEntered: false,
      searchPanelStyle: buildSearchPanelStyle(SEARCH_HIDDEN_TRANSLATE, SEARCH_PANEL_TRANSITION),
      searchBackdropStyle: buildSearchBackdropStyle(0, SEARCH_BACKDROP_TRANSITION),
      searchForm: nextForm
    });

    this.loadSearchOptions(nextForm).catch(() => {});

    this._searchEnterTimer = setTimeout(() => {
      this._searchEnterTimer = null;
      this.setData({ searchEntered: true });
      this.setSearchVisualState(SEARCH_OPEN_TRANSLATE, SEARCH_PANEL_TRANSITION, 1, SEARCH_BACKDROP_TRANSITION);
    }, SEARCH_ENTER_DELAY_MS);
  },

  closeSearchDialog() {
    if (!this.data.searchVisible) {
      return false;
    }

    if (this._searchEnterTimer) {
      clearTimeout(this._searchEnterTimer);
      this._searchEnterTimer = null;
    }

    if (this._searchCloseTimer) {
      clearTimeout(this._searchCloseTimer);
      this._searchCloseTimer = null;
    }

    this.resetSearchDragState();
    this.setData({ searchEntered: false });
    this.setSearchVisualState(SEARCH_HIDDEN_TRANSLATE, SEARCH_PANEL_TRANSITION, 0, SEARCH_BACKDROP_TRANSITION);
    this._searchCloseTimer = setTimeout(() => {
      this._searchCloseTimer = null;
      this.setData({
        searchVisible: false,
        searchPanelStyle: buildSearchPanelStyle(SEARCH_HIDDEN_TRANSLATE, SEARCH_PANEL_TRANSITION),
        searchBackdropStyle: buildSearchBackdropStyle(0, SEARCH_BACKDROP_TRANSITION),
        searchForm: cloneSearchForm(this.data.appliedSearchForm)
      }, () => {
        this.releasePageScrollLock();
        if (this._initialSearchPromptActive && !this.data.hasLoaded) {
          this._initialSearchPromptActive = false;
          this.fetchMaintainList(this.buildDefaultQuery());
        }
      });
    }, SEARCH_TRANSITION_MS);
    return true;
  },

  resetSearchDialog() {
    const searchForm = createDefaultSearchForm();
    this.setData({
      keyword: '',
      searchForm,
      searchOptionLists: createDefaultSearchOptionLists(),
      searchPickerIndexes: createDefaultSearchPickerIndexes()
    });
    this.loadSearchOptions(searchForm).catch(() => {});
  },

  async onSearchPickerChange(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) {
      return;
    }

    const index = Number(e.detail.value) || 0;
    const options = this.data.searchOptionLists[field] || [];
    const nextValue = index > 0 ? normalizeString(options[index]) : '';
    const nextForm = cloneSearchForm(this.data.searchForm);
    nextForm[field] = nextValue;

    this.setData({
      [`searchPickerIndexes.${field}`]: index,
      [`searchForm.${field}`]: nextValue
    });

    if (SEARCH_LINKAGE_FIELDS.indexOf(field) >= 0) {
      await this.loadSearchOptions(nextForm);
    }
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

  onSearchDateChange(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) {
      return;
    }

    this.setData({
      [`searchForm.${field}`]: normalizeString(e.detail.value)
    });
  },

  onKeywordInput(e) {
    this.setData({
      keyword: normalizeString(e.detail.value)
    });
  },

  onKeywordConfirm() {
    this.submitKeywordSearch();
  },

  /**
   * 关键字检索。对齐旧页顶栏 btnsearchclick（MaintainBrowse.html:492-505）：
   * 只带关键字，不读取抽屉内的任何筛选条件；与「开始查询」互斥。
   */
  submitKeywordSearch() {
    const keyword = normalizeString(this.data.keyword);
    if (!keyword) {
      // 旧页空关键字 alert「请输入关键字查询！」且不查询
      wx.showToast({ title: TEXTS.keywordRequired, icon: 'none' });
      return;
    }

    this._initialSearchPromptActive = false;
    this.closeSearchDialog();
    this._pendingSubmitToast = TEXTS.keywordApplied;
    this.fetchMaintainList({ keyword, filters: createDefaultSearchForm() });
  },

  /**
   * 结构化查询。对齐旧页 SearchSumbit（MaintainBrowse.html:604-669）：
   * 只按抽屉条件查询并清空关键字，与关键字检索互斥。
   */
  submitSearchDialog() {
    const searchForm = cloneSearchForm(this.data.searchForm);
    this._initialSearchPromptActive = false;
    this.closeSearchDialog();
    this._pendingSubmitToast = TEXTS.filterApplied;
    this.fetchMaintainList({ keyword: '', filters: searchForm });
  },

  handleSearchTouchStart(e) {
    const touch = e && e.touches && e.touches[0];
    this._searchTouchStart = touch ? {
      x: Number(touch.clientX) || 0,
      y: Number(touch.clientY) || 0
    } : null;
    this._searchDragOffset = 0;
    this._searchDragging = !!touch;
    if (touch) {
      this.setSearchVisualState(0, 'none', 1, 'none');
    }
  },

  handleSearchTouchMove(e) {
    if (!this._searchDragging || !this._searchTouchStart) {
      return;
    }

    const touch = e && e.touches && e.touches[0];
    if (!touch) {
      return;
    }

    const deltaX = (Number(touch.clientX) || 0) - this._searchTouchStart.x;
    const deltaY = (Number(touch.clientY) || 0) - this._searchTouchStart.y;
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 12) {
      return;
    }

    const offset = Math.max(0, deltaY);
    this._searchDragOffset = offset;
    this.setSearchVisualState(offset, 'none', getSearchBackdropProgress(offset), 'none');
  },

  handleSearchTouchEnd(e) {
    const start = this._searchTouchStart;
    const offset = this._searchDragOffset || 0;
    this._searchTouchStart = null;
    this._searchDragOffset = 0;
    this._searchDragging = false;
    if (!start) {
      this.setSearchVisualState(0, SEARCH_REBOUND_TRANSITION, 1, SEARCH_BACKDROP_REBOUND_TRANSITION);
      return;
    }

    const touch = e && e.changedTouches && e.changedTouches[0];
    if (!touch) {
      this.setSearchVisualState(0, SEARCH_REBOUND_TRANSITION, 1, SEARCH_BACKDROP_REBOUND_TRANSITION);
      return;
    }

    const deltaX = (Number(touch.clientX) || 0) - start.x;
    const deltaY = (Number(touch.clientY) || 0) - start.y;
    if (shouldCloseSearch(deltaX, deltaY)) {
      this.closeSearchDialog();
      return;
    }
    if (offset > 0) {
      this.setSearchVisualState(0, SEARCH_REBOUND_TRANSITION, 1, SEARCH_BACKDROP_REBOUND_TRANSITION);
    }
  },

  handleSearchTouchCancel(e) {
    this.handleSearchTouchEnd(e);
  },

  onCardTap(event) {
    const index = Number(event.currentTarget.dataset.index);
    const item = this.data.listData[index];
    if (!item) {
      return;
    }

    const query = [`refNo=${encodeURIComponent(item.refNo)}`];
    if (item.id && item.id !== item.refNo) {
      query.push(`id=${encodeURIComponent(item.id)}`);
    }

    wx.navigateTo({
      url: `${DETAIL_PAGE}?${query.join('&')}`
    });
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
    if (self.data.searchVisible && typeof self.closeSearchDialog === 'function') {
      list.push(function () { self.closeSearchDialog(); });
    }
    return list;
  },

}, {"title":"点检保养案件","customNavigation":true}));
