const auth = require('../../../utils/auth');
const avatar = require('../../../utils/avatar');
var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');
const createPagination = require('../../../utils/pagination').createPagination;

const PAGE_TITLE = 'CRM';
const DEFAULT_RESULT_TITLE = '最近更新';
const SEARCH_RESULT_TITLE = 'CRM查询';
const FILTER_TITLE = '搜索条件';
const REQUEST_TIMEOUT_MS = 15000;
const DEFAULT_ALL_OPTION = 'All';
const DEFAULT_PAGE_SIZE = 20;
const DEFAULT_RECENT_LIMIT = 50;
// 旧页查询到超过 100 条时 alert 提醒收窄条件（CRMBrowse.html:462,500-502）
const MANY_RESULT_THRESHOLD = 100;
// 对齐旧 Uselog Page=location.pathname；小程序记真实 route
const USED_LOG_PAGE = '/pages/CRM/CRMBrowse/CRMBrowse';
const FILTER_ANIMATION_MS = 320;
const FILTER_REBOUND_MS = 220;
const FILTER_CLOSE_THRESHOLD = 72;
const FILTER_VERTICAL_RATIO = 1.2;
const FILTER_PROGRESS_DISTANCE = FILTER_CLOSE_THRESHOLD * 3;
const FILTER_HIDDEN_TRANSLATE = '100%';
const FILTER_OPEN_TRANSLATE = '0px';
const FILTER_PANEL_TRANSITION = `transform ${FILTER_ANIMATION_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
const FILTER_REBOUND_TRANSITION = `transform ${FILTER_REBOUND_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
const FILTER_BACKDROP_TRANSITION = `background ${FILTER_ANIMATION_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter ${FILTER_ANIMATION_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
const FILTER_BACKDROP_REBOUND_TRANSITION = `background ${FILTER_REBOUND_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter ${FILTER_REBOUND_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
const FILTER_BACKDROP_ALPHA = 0.32;
const FILTER_BACKDROP_BLUR_RPX = 10;

const TEXTS = {
  sectionTitle: PAGE_TITLE,
  actionSearch: '搜索',
  filterTitle: FILTER_TITLE,
  cardModel: '设备',
  cardProducer: '厂家',
  cardWorker: '责任',
  cardStatus: '现状',
  emptyText: '暂无 CRM 记录',
  emptyHint: '当前筛选条件下没有匹配的客户设备记录',
  keywordLabel: '关键字',
  keywordPlaceholder: '搜索用户、设备、责任、区域、厂家等',
  filterArea: '区域',
  filterRegion: '省份',
  filterBu: 'BU',
  filterProducer: '厂家',
  filterModel: '设备型号',
  filterWorker: '责任人',
  filterClass: '事件级别',
  filterAttention: '关注度',
  filterAuthorization: '授权',
  filterCustomerName: '用户名',
  selectDate: '选择日期',
  reset: '重置',
  submit: '查询',
  defaultSummaryPrefix: '最近更新 50 条，当前显示 ',
  defaultSummarySuffix: ' 条',
  resultSummaryPrefix: '共 ',
  resultSummarySuffix: ' 条 CRM 记录',
  missingApiBaseUrl: '未配置服务地址，请检查登录环境',
  missingSession: '登录状态已失效，请重新登录',
  invalidResponse: '服务返回格式不正确',
  htmlResponse: '服务端返回了错误页面',
  requestFailed: '请求失败',
  loadPageFailed: '加载 CRM 数据失败',
  loadOptionsFailed: '加载筛选条件失败',
  loadListFailed: '加载 CRM 列表失败',
  loadMoreFailed: '加载失败，请上拉或点击重试',
  retryHint: '请检查网络后重试',
  retryAction: '重试刷新',
  loadingMore: '加载中...',
  noMoreData: '没有更多了',
  manyResultTip: '查询到记录数超 100 个，为更好浏览，请选择合适条件查询！',
  filterApplied: '已应用搜索条件',
  modelPlaceholder: '输入设备型号',
  customerPlaceholder: '输入用户名'
};


function getNavLayout() {
  const fallback = {
    statusBarHeight: 20,
    gap: 6,
    sideInset: 12,
    capsuleWidth: 88,
    capsuleHeight: 32
  };

  try {
    const menuBtn = typeof wx.getMenuButtonBoundingClientRect === 'function'
      ? wx.getMenuButtonBoundingClientRect()
      : null;
    const windowInfo = typeof wx.getWindowInfo === 'function'
      ? wx.getWindowInfo()
      : {};
    const appBaseInfo = typeof wx.getAppBaseInfo === 'function'
      ? wx.getAppBaseInfo()
      : {};
    const screenWidth = Number(
      (windowInfo && windowInfo.screenWidth)
      || (windowInfo && windowInfo.windowWidth)
    ) || 375;
    const statusBarHeight = Number(
      (windowInfo && windowInfo.statusBarHeight)
      || (appBaseInfo && appBaseInfo.statusBarHeight)
    ) || fallback.statusBarHeight;
    const capsuleHeight = menuBtn && Number(menuBtn.height) > 0 ? Number(menuBtn.height) : fallback.capsuleHeight;
    const capsuleWidth = menuBtn && Number(menuBtn.width) > 0 ? Number(menuBtn.width) : fallback.capsuleWidth;
    const gap = menuBtn && Number(menuBtn.top) >= statusBarHeight ? Math.max(fallback.gap, Number(menuBtn.top) - statusBarHeight) : fallback.gap;
    const sideInset = menuBtn && Number(menuBtn.right) > 0 ? Math.max(fallback.sideInset, screenWidth - Number(menuBtn.right)) : fallback.sideInset;
    const navBarHeight = statusBarHeight + gap * 2 + capsuleHeight;
    const navRowHeight = gap * 2 + capsuleHeight;

    return {
      topNavShellStyle: `padding-top:${statusBarHeight}px;height:${navBarHeight}px;`,
      topNavRowStyle: `height:${navRowHeight}px;padding:${gap}px ${sideInset}px;`,
      topNavSideStyle: `width:${capsuleWidth}px;height:${capsuleHeight}px;`,
      topNavTitleWrapStyle: `height:${capsuleHeight}px;`,
      topNavPlaceholderStyle: `height:${navBarHeight}px;`
    };
  } catch (e) {
    const navBarHeight = fallback.statusBarHeight + fallback.gap * 2 + fallback.capsuleHeight;
    const navRowHeight = fallback.gap * 2 + fallback.capsuleHeight;

    return {
      topNavShellStyle: `padding-top:${fallback.statusBarHeight}px;height:${navBarHeight}px;`,
      topNavRowStyle: `height:${navRowHeight}px;padding:${fallback.gap}px ${fallback.sideInset}px;`,
      topNavSideStyle: `width:${fallback.capsuleWidth}px;height:${fallback.capsuleHeight}px;`,
      topNavTitleWrapStyle: `height:${fallback.capsuleHeight}px;`,
      topNavPlaceholderStyle: `height:${navBarHeight}px;`
    };
  }
}

function normalizeString(value) {
  return String(value == null ? '' : value).trim();
}

function normalizeOptions(values) {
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

// 责任人下拉：后端已按「部门升序 + 组内姓名」去重排好（对齐旧 GetWorkerListwithGroup），
// 这里不再二次去重排序，只把提交值(workerOptions)与展示文案(workerOptionLabels)成对补上 All 并保持下标对齐。
function normalizeWorkerOptions(values, labels) {
  const valueList = [DEFAULT_ALL_OPTION];
  const labelList = [DEFAULT_ALL_OPTION];

  (Array.isArray(values) ? values : []).forEach((item, index) => {
    const value = normalizeString(item);
    if (!value || value.toLowerCase() === 'all') {
      return;
    }
    const label = Array.isArray(labels) ? normalizeString(labels[index]) : '';
    valueList.push(value);
    labelList.push(label || value);
  });

  return { values: valueList, labels: labelList };
}

function findOptionIndex(options, value) {
  const normalizedValue = normalizeString(value);
  const index = (options || []).findIndex((item) => normalizeString(item) === normalizedValue);
  return index >= 0 ? index : 0;
}

function getSelectedOptionValue(options, index) {
  const list = Array.isArray(options) && options.length ? options : [DEFAULT_ALL_OPTION];
  return normalizeString(list[index]) || DEFAULT_ALL_OPTION;
}

function buildSummaryText(title, totalCount) {
  const count = title === DEFAULT_RESULT_TITLE
    ? Math.min(Math.max(Number(totalCount) || 0, 0), DEFAULT_RECENT_LIMIT)
    : Math.max(Number(totalCount) || 0, 0);
  return '共 ' + count + ' 条记录';
}

function buildFilterPanelStyle(translateY, transition) {
  const normalizedTranslate = typeof translateY === 'number'
    ? `${Math.max(0, translateY)}px`
    : (translateY || FILTER_OPEN_TRANSLATE);
  return `transform: translate3d(0, ${normalizedTranslate}, 0); transition: ${transition || 'none'};`;
}

function clampFilterProgress(progress) {
  return Math.max(0, Math.min(1, Number(progress) || 0));
}

function buildFilterBackdropStyle(progress, transition) {
  const normalizedProgress = clampFilterProgress(progress);
  const alpha = (FILTER_BACKDROP_ALPHA * normalizedProgress).toFixed(3);
  const blur = (FILTER_BACKDROP_BLUR_RPX * normalizedProgress).toFixed(2);
  return `background: rgba(15, 23, 42, ${alpha}); backdrop-filter: blur(${blur}rpx); -webkit-backdrop-filter: blur(${blur}rpx); transition: ${transition || 'none'};`;
}

function buildFixedPageLockStyle(scrollTop) {
  const normalizedTop = Math.max(0, Number(scrollTop) || 0);
  return `overflow:hidden;height:100vh;position:fixed;left:0;right:0;top:-${normalizedTop}px;width:100%;`;
}

function getFilterBackdropProgress(offset) {
  return 1 - clampFilterProgress((Number(offset) || 0) / FILTER_PROGRESS_DISTANCE);
}

function shouldCloseFilter(deltaX, deltaY) {
  return deltaY > FILTER_CLOSE_THRESHOLD && Math.abs(deltaY) > Math.abs(deltaX) * FILTER_VERTICAL_RATIO;
}

function getCardAccent(itemClass) {
  const value = normalizeString(itemClass);
  if (value === '一般') {
    return {
      accentClass: 'level-normal',
      tagText: value,
      levelText: value
    };
  }
  if (value === '重要') {
    return {
      accentClass: 'level-important',
      tagText: value,
      levelText: value
    };
  }
  if (value === '紧急') {
    return {
      accentClass: 'level-urgent',
      tagText: value,
      levelText: value
    };
  }
  return {
    accentClass: 'level-default',
    tagText: value || '普通',
    levelText: value || '普通'
  };
}

function buildFilterSnapshot(source) {
  const snapshot = source || {};
  return {
    keyword: normalizeString(snapshot.keyword || snapshot.Keyword),
    area: normalizeString(snapshot.area || snapshot.Area) || DEFAULT_ALL_OPTION,
    region: normalizeString(snapshot.region || snapshot.Region) || DEFAULT_ALL_OPTION,
    bu: normalizeString(snapshot.bu || snapshot.Bu) || DEFAULT_ALL_OPTION,
    producer: normalizeString(snapshot.producer || snapshot.Producer) || DEFAULT_ALL_OPTION,
    apparatusModel: normalizeString(snapshot.apparatusModel || snapshot.ApparatusModel) || DEFAULT_ALL_OPTION,
    worker: normalizeString(snapshot.worker || snapshot.Worker) || DEFAULT_ALL_OPTION,
    itemClass: normalizeString(snapshot.itemClass || snapshot.ItemClass) || DEFAULT_ALL_OPTION,
    attention: normalizeString(snapshot.attention || snapshot.Attention) || DEFAULT_ALL_OPTION,
    authorization: normalizeString(snapshot.authorization || snapshot.Authorization) || DEFAULT_ALL_OPTION,
    customerName: normalizeString(snapshot.customerName || snapshot.CustomerName),
    updateDateFrom: normalizeString(snapshot.updateDateFrom || snapshot.UpdateDateFrom),
    updateDateTo: normalizeString(snapshot.updateDateTo || snapshot.UpdateDateTo)
  };
}

function requestCRMApi(path, data) {
  const apiBaseUrl = avatar.getApiBaseUrl();
  const sessionId = auth.getSessionId();
  const url = avatar.joinApiUrl(path, apiBaseUrl);

  if (!apiBaseUrl) {
    return Promise.reject(new Error(TEXTS.missingApiBaseUrl));
  }

  if (!sessionId) {
    return Promise.reject(new Error(TEXTS.missingSession));
  }

  return new Promise((resolve, reject) => {
    wx.request({
      url,
      method: 'POST',
      timeout: REQUEST_TIMEOUT_MS,
      data: Object.assign({ sessionId }, data || {}),
      header: { 'content-type': 'application/json' },
      success(res) {
        const result = res.data;

        if (res.statusCode < 200 || res.statusCode >= 300) {
          reject(new Error(TEXTS.requestFailed + ' (' + res.statusCode + ')'));
          return;
        }

        if (typeof result === 'string') {
          if (result.indexOf('<!DOCTYPE html') >= 0 || result.indexOf('<html') >= 0) {
            reject(new Error(TEXTS.htmlResponse));
            return;
          }
          reject(new Error(TEXTS.invalidResponse));
          return;
        }

        if (!result || typeof result !== 'object' || Array.isArray(result)) {
          reject(new Error(TEXTS.invalidResponse));
          return;
        }

        if (result.success === false) {
          reject(new Error(result.msg || TEXTS.requestFailed));
          return;
        }

        auth.touchActiveTime();
        resolve(result);
      },
      fail: reject
    });
  });
}

function decorateCRMList(list) {
  return (Array.isArray(list) ? list : []).map((item, index) => {
    const customerName = normalizeString(item.customerName || item.CustomerName);
    const modelSN = normalizeString(item.modelSN || item.ModelSN);
    const apparatusModel = normalizeString(item.apparatusModel || item.ApparatusModel);
    const producer = normalizeString(item.producer || item.Producer);
    const type = normalizeString(item.type || item.TYPE);
    const authorization = normalizeString(item.authorization || item.Authorization);
    const attention = normalizeString(item.attention || item.Attention);
    const worker = normalizeString(item.worker || item.Worker);
    const maintenanceStatus = normalizeString(item.maintenanceStatus || item.MaintenanceStatus);
    const itemClass = normalizeString(item.itemClass || item.ItemClass);
    const accent = getCardAccent(itemClass);

    return {
      id: normalizeString(item.id || item.Id || item.sApparatusId || item.SApparatusId || ('crm-' + index)),
      sApparatusId: normalizeString(item.sApparatusId || item.SApparatusId),
      customerName,
      modelSN,
      apparatusModel,
      producer,
      type,
      authorization,
      attention,
      worker,
      maintenanceStatus,
      itemClass,
      area: normalizeString(item.area || item.Area),
      region: normalizeString(item.region || item.Region),
      updateDate: normalizeString(item.updateDate || item.UpdateDate),
      accentClass: accent.accentClass,
      levelText: accent.levelText,
      titleText: customerName || normalizeString(item.hospital || item.Hospital || item.customer || item.Customer) || '未命名医院',
      deviceText: [modelSN, apparatusModel].filter(Boolean).join('--'),
      producerText: [producer, type].filter(Boolean).join('--'),
      workerText: [authorization, attention, worker].filter(Boolean).join('--'),
      statusText: maintenanceStatus || '---'
    };
  });
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  behaviors: [overlayBackIntercept],

  data: {
    texts: TEXTS,
    pageTitle: PAGE_TITLE,
    resultTitle: DEFAULT_RESULT_TITLE,
    summaryText: buildSummaryText(DEFAULT_RESULT_TITLE, 0),
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    pageLockStyle: '',
    pageContentLockStyle: '',
    isEntered: false,
    isContentMounted: false,
    isLoading: false,
    hasLoaded: false,
    listData: [],
    totalCount: 0,
    pageNo: 1,
    pageSize: DEFAULT_PAGE_SIZE,
    hasMore: false,
    isLoadingMore: false,
    isRefreshingList: false,
    hasListError: false,
    listLoadState: 'hidden',
    showManyResultTip: false,
    filterVisible: false,
    filterEntered: false,
    filterPanelStyle: buildFilterPanelStyle(FILTER_HIDDEN_TRANSLATE, FILTER_PANEL_TRANSITION),
    filterBackdropStyle: buildFilterBackdropStyle(0, FILTER_BACKDROP_TRANSITION),
    filterKeyword: '',
    filterArea: 0,
    filterRegion: 0,
    filterBU: 0,
    filterProducer: 0,
    filterApparatusModel: 0,
    filterWorker: 0,
    filterClass: 0,
    filterAttention: 0,
    filterAuthorization: 0,
    filterCustomerName: '',
    filterUpdateDateFrom: '',
    filterUpdateDateTo: '',
    filterWorkerLocked: false,
    areaOptions: [DEFAULT_ALL_OPTION],
    regionOptions: [DEFAULT_ALL_OPTION],
    buOptions: [DEFAULT_ALL_OPTION],
    producerOptions: [DEFAULT_ALL_OPTION],
    apparatusModelOptions: [DEFAULT_ALL_OPTION],
    workerOptions: [DEFAULT_ALL_OPTION],
    workerOptionLabels: [DEFAULT_ALL_OPTION],
    classOptions: [DEFAULT_ALL_OPTION],
    attentionOptions: [DEFAULT_ALL_OPTION],
    authorizationOptions: [DEFAULT_ALL_OPTION]
  },

  onLoad() {
    this._activeBrowseMode = 'default';
    this._activeBrowseFilters = {};
    this._activeBrowseTitle = DEFAULT_RESULT_TITLE;
    this._initialFilterSnapshot = null;
    this._pendingSubmitToast = '';
    this.syncNavLayout();
    this.startEnterAnimation();
    this.initializePageData();
  },

  onShow() {
    this.syncNavLayout();
  },

  onPageScroll(e) {
    this._pageScrollTop = Math.max(0, Number((e && e.scrollTop) || 0));
  },

  onReachBottom() {
    if (this.data.filterVisible) {
      return;
    }
    // 页码、互斥与「没有更多」判断都交给公共分页工具，这里不再自行推算下一页。
    this.getBrowsePagination().loadMore();
  },

  onUnload() {
    if (this._pagination) {
      this._pagination.dispose();
      this._pagination = null;
    }
    if (this._mountTimer) {
      clearTimeout(this._mountTimer);
      this._mountTimer = null;
    }
    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }
    if (this._filterEnterTimer) {
      clearTimeout(this._filterEnterTimer);
      this._filterEnterTimer = null;
    }
    if (this._filterCloseTimer) {
      clearTimeout(this._filterCloseTimer);
      this._filterCloseTimer = null;
    }
    this.resetFilterDragState();
    if (this.data.filterVisible) {
      this.releasePageScrollLock();
    }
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

  startEnterAnimation() {
    this.setData({ isEntered: false, isContentMounted: false });
    this._mountTimer = setTimeout(() => {
      this._mountTimer = null;
      this.setData({ isContentMounted: true });
      this._enterTimer = setTimeout(() => {
        this._enterTimer = null;
        this.setData({ isEntered: true });
      }, 50);
    }, 30);
  },

  initializePageData() {
    // 对齐旧页 document.ready → Uselog()；失败静默，不打断主流程
    this.saveUsedLog();
    Promise.all([
      this.loadSearchOptions({}, { silent: true, useInitialSnapshotSelection: true }),
      this.restoreDefaultList({ silent: true })
    ]).catch((error) => {
      this.handleRequestError(error, TEXTS.loadPageFailed);
    });
  },

  /**
   * 对齐旧 UntitledTQ.Uselog → tqaj.SaveUsedlog → UsedlogTable（CRMBrowse.html:294）。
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

    return requestCRMApi('/api/Document/SaveUsedlog', {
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

  handleRequestError(error, fallbackMessage) {
    const message = error && error.message ? error.message : fallbackMessage;
    wx.showToast({ title: message || TEXTS.requestFailed, icon: 'none' });
  },

  getInitialFilterSnapshot() {
    return buildFilterSnapshot(this._initialFilterSnapshot);
  },

  applyFilterSnapshot(snapshot, options) {
    const nextSnapshot = buildFilterSnapshot(snapshot);
    this.setData({
      filterKeyword: nextSnapshot.keyword,
      filterCustomerName: nextSnapshot.customerName,
      filterUpdateDateFrom: nextSnapshot.updateDateFrom,
      filterUpdateDateTo: nextSnapshot.updateDateTo
    });
    return this.loadSearchOptions(nextSnapshot, options);
  },

  collectSelectionValues() {
    return {
      area: getSelectedOptionValue(this.data.areaOptions, this.data.filterArea),
      region: getSelectedOptionValue(this.data.regionOptions, this.data.filterRegion),
      bu: getSelectedOptionValue(this.data.buOptions, this.data.filterBU),
      producer: getSelectedOptionValue(this.data.producerOptions, this.data.filterProducer),
      apparatusModel: getSelectedOptionValue(this.data.apparatusModelOptions, this.data.filterApparatusModel),
      // 旧页对普通人员禁用责任人下拉并固定本人；锁定值在选项下发时固定，onFilterWorkerChange 忽略改动
      worker: getSelectedOptionValue(this.data.workerOptions, this.data.filterWorker),
      itemClass: getSelectedOptionValue(this.data.classOptions, this.data.filterClass),
      attention: getSelectedOptionValue(this.data.attentionOptions, this.data.filterAttention),
      authorization: getSelectedOptionValue(this.data.authorizationOptions, this.data.filterAuthorization)
    };
  },

  loadSearchOptions(selection, options) {
    const opts = options || {};
    const hadInitialSnapshot = !!this._initialFilterSnapshot;
    const values = Object.assign(buildFilterSnapshot(this.getInitialFilterSnapshot()), selection || {});
    const seq = (this._optionsRequestSeq || 0) + 1;
    this._optionsRequestSeq = seq;

    return requestCRMApi('/api/CRM/GetCRMSearchOptions', {
      area: values.area,
      region: values.region,
      bu: values.bu,
      producer: values.producer
    }).then((result) => {
      if (seq !== this._optionsRequestSeq) {
        return;
      }

      const data = result.data || {};
      const defaultFilters = buildFilterSnapshot(data.defaultFilters || data.DefaultFilters);
      const appliedValues = opts.useInitialSnapshotSelection && !hadInitialSnapshot ? defaultFilters : values;
      const workerLocked = !!(data.workerLocked || data.WorkerLocked);
      const nextAreaOptions = normalizeOptions(data.areaOptions || data.AreaOptions || [DEFAULT_ALL_OPTION]);
      const nextRegionOptions = normalizeOptions(data.regionOptions || data.RegionOptions || [DEFAULT_ALL_OPTION]);
      const nextBuOptions = normalizeOptions(data.buOptions || data.BuOptions || [DEFAULT_ALL_OPTION]);
      const nextProducerOptions = normalizeOptions(data.producerOptions || data.ProducerOptions || [DEFAULT_ALL_OPTION]);
      const nextApparatusModelOptions = normalizeOptions(data.apparatusModelOptions || data.ApparatusModelOptions || [DEFAULT_ALL_OPTION]);
      // 责任人：展示用 workerOptionLabels（部门 · 姓名），提交值仍取 workerOptions（对齐 VisitPlanBrowse）
      const nextWorker = normalizeWorkerOptions(
        data.workerOptions || data.WorkerOptions || [],
        data.workerOptionLabels || data.WorkerOptionLabels || []
      );
      const nextClassOptions = normalizeOptions(data.classOptions || data.ClassOptions || [DEFAULT_ALL_OPTION]);
      const nextAttentionOptions = normalizeOptions(data.attentionOptions || data.AttentionOptions || [DEFAULT_ALL_OPTION]);
      const nextAuthorizationOptions = normalizeOptions(data.authorizationOptions || data.AuthorizationOptions || [DEFAULT_ALL_OPTION]);

      // 旧页对普通人员禁用责任人下拉并固定本人（CRMBrowse.html:321-323）
      const workerValue = workerLocked ? defaultFilters.worker : appliedValues.worker;

      if (!this._initialFilterSnapshot) {
        this._initialFilterSnapshot = defaultFilters;
      }

      this.setData({
        areaOptions: nextAreaOptions,
        regionOptions: nextRegionOptions,
        buOptions: nextBuOptions,
        producerOptions: nextProducerOptions,
        apparatusModelOptions: nextApparatusModelOptions,
        workerOptions: nextWorker.values,
        workerOptionLabels: nextWorker.labels,
        classOptions: nextClassOptions,
        attentionOptions: nextAttentionOptions,
        authorizationOptions: nextAuthorizationOptions,
        filterWorkerLocked: workerLocked,
        filterKeyword: appliedValues.keyword,
        filterArea: findOptionIndex(nextAreaOptions, appliedValues.area),
        filterRegion: findOptionIndex(nextRegionOptions, appliedValues.region),
        filterBU: findOptionIndex(nextBuOptions, appliedValues.bu),
        filterProducer: findOptionIndex(nextProducerOptions, appliedValues.producer),
        filterApparatusModel: findOptionIndex(nextApparatusModelOptions, appliedValues.apparatusModel),
        filterWorker: findOptionIndex(nextWorker.values, workerValue),
        filterClass: findOptionIndex(nextClassOptions, appliedValues.itemClass),
        filterAttention: findOptionIndex(nextAttentionOptions, appliedValues.attention),
        filterAuthorization: findOptionIndex(nextAuthorizationOptions, appliedValues.authorization)
      });
    }).catch((error) => {
      if (!opts.silent) {
        this.handleRequestError(error, TEXTS.loadOptionsFailed);
      }
      throw error;
    });
  },

  // ─── 列表分页：接入 utils/pagination.js（见 docs/pagination-component-guidelines.md）──────
  getBrowsePagination() {
    if (!this._pagination) {
      this._pagination = createPagination({
        pageSize: this.data.pageSize || DEFAULT_PAGE_SIZE,
        fetchPage: (request) => this.fetchBrowsePage(request),
        onChange: (state, event) => this.applyBrowsePagination(state, event)
      });
    }
    return this._pagination;
  },

  /**
   * 提交一次新查询。追加只走 loadMore()，不再读取仍在编辑的抽屉条件。
   * mode：default=进入页面（最近更新 50）、search=搜索面板查询（对齐旧页 SearchSumbit）。
   */
  fetchBrowseList(mode, filters, title, options) {
    const opts = options || {};
    return this.getBrowsePagination().reload(
      { mode, filters: Object.assign({}, filters || {}), title },
      { silent: !!opts.silent }
    );
  },

  restoreDefaultList(options) {
    return this.fetchBrowseList('default', {}, DEFAULT_RESULT_TITLE, options);
  },

  retryBrowseList() {
    return this.getBrowsePagination().retry();
  },

  fetchBrowsePage(request) {
    const query = request.query || {};
    const requestFilters = Object.assign({}, query.filters || {});
    // keyword 走顶层字段，不混进 filters DTO；default 模式对齐旧页 keywords="50" 约定
    const requestKeyword = query.mode === 'default'
      ? String(DEFAULT_RECENT_LIMIT)
      : normalizeString(requestFilters.keyword || requestFilters.Keyword);
    delete requestFilters.keyword;
    delete requestFilters.Keyword;

    return requestCRMApi('/api/CRM/GetCRMBrowseList', {
      mode: query.mode,
      keyword: requestKeyword,
      filters: requestFilters,
      pageNo: request.pageNo,
      pageSize: request.pageSize
    }).then((result) => {
      const data = result.data || {};
      const rawList = data.list || data.List || [];
      const responsePageNo = Number(data.pageNo || data.PageNo) || request.pageNo;
      const responsePageSize = Number(data.pageSize || data.PageSize) || request.pageSize;
      const totalCount = Number(data.totalCount || data.TotalCount);
      const list = decorateCRMList(rawList);
      const safeTotalCount = Math.max(
        totalCount >= 0 ? totalCount : 0,
        request.loadedCount + list.length
      );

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

  applyBrowsePagination(state, event) {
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
      isRefreshingList: state.isLoading,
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
    const title = query.title || DEFAULT_RESULT_TITLE;

    this._activeBrowseMode = query.mode || 'default';
    this._activeBrowseFilters = Object.assign({}, query.filters || {});
    this._activeBrowseTitle = title;

    this.setData(Object.assign({}, loadingData, {
      listData: state.list,
      totalCount: state.totalCount,
      resultTitle: title,
      summaryText: buildSummaryText(title, state.totalCount),
      pageNo: state.pageNo,
      pageSize: state.pageSize,
      hasMore: state.hasMore,
      hasLoaded: state.hasLoaded,
      // 旧页超过 100 条会 alert 提醒收窄条件；分页展示后改为标题卡片下的常驻提示气泡
      showManyResultTip: state.errorPhase !== 'reload' && state.totalCount > MANY_RESULT_THRESHOLD
    }));

    if (event.type === 'error') {
      if (!event.meta || !event.meta.silent) {
        this.handleRequestError(state.error, TEXTS.loadListFailed);
      }
      return;
    }

    if (submitToast) {
      wx.showToast({ title: submitToast, icon: 'none' });
    }
  },

  collectFilters() {
    const selections = this.collectSelectionValues();
    return {
      keyword: normalizeString(this.data.filterKeyword),
      area: selections.area,
      region: selections.region,
      bu: selections.bu,
      producer: selections.producer,
      apparatusModel: selections.apparatusModel,
      worker: selections.worker,
      itemClass: selections.itemClass,
      attention: selections.attention,
      authorization: selections.authorization,
      customerName: normalizeString(this.data.filterCustomerName),
      updateDateFrom: normalizeString(this.data.filterUpdateDateFrom),
      updateDateTo: normalizeString(this.data.filterUpdateDateTo)
    };
  },

  goBack() {
    if (this.data.filterVisible) {
      this.closeFilter();
      return;
    }
    wx.navigateBack();
  },

  toggleSearchPanel() {
    if (this.data.filterVisible) {
      this.closeFilter();
      return;
    }
    this.openFilter();
  },

  onCardTap(e) {
    const sApparatusId = e && e.currentTarget && e.currentTarget.dataset
      ? normalizeString(e.currentTarget.dataset.sappid)
      : '';
    if (!sApparatusId) {
      wx.showToast({ title: '缺少设备编号', icon: 'none' });
      return;
    }
    wx.navigateTo({ url: `/pages/CRM/CRMDetail/CRMDetail?sApparatusId=${encodeURIComponent(sApparatusId)}` });
  },

  lockPageScroll() {
    this._pageLockScrollTop = Math.max(0, Number(this._pageScrollTop) || 0);
    const lockStyle = buildFixedPageLockStyle(this._pageLockScrollTop);
    if (this.data.pageLockStyle === lockStyle && this.data.pageContentLockStyle === lockStyle) {
      return;
    }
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
    const restoreTop = Math.max(0, Number(this._pageLockScrollTop) || 0);
    this.setData({
      pageLockStyle: '',
      pageContentLockStyle: ''
    }, () => {
      this.restorePageScroll(restoreTop);
    });
  },

  resetFilterDragState() {
    this._filterTouchStartX = 0;
    this._filterTouchStartY = 0;
    this._filterDragOffset = 0;
    this._filterDragging = false;
  },

  setFilterVisualState(translateY, panelTransition, backdropProgress, backdropTransition) {
    this.setData({
      filterPanelStyle: buildFilterPanelStyle(translateY, panelTransition),
      filterBackdropStyle: buildFilterBackdropStyle(backdropProgress, backdropTransition)
    });
  },

  openFilter() {
    if (this._filterCloseTimer) {
      clearTimeout(this._filterCloseTimer);
      this._filterCloseTimer = null;
    }
    if (this._filterEnterTimer) {
      clearTimeout(this._filterEnterTimer);
      this._filterEnterTimer = null;
    }

    // 回填上次已应用的查询条件；无历史则用初始默认（对齐 VisitPlanBrowse）
    const hasActiveFilters = !!(this._activeBrowseFilters && Object.keys(this._activeBrowseFilters).length);
    const activeFilters = hasActiveFilters
      ? this._activeBrowseFilters
      : this.getInitialFilterSnapshot();
    this.applyFilterSnapshot(activeFilters, {
      silent: true,
      useInitialSnapshotSelection: !hasActiveFilters
    }).catch(() => {});
    this.resetFilterDragState();
    this.lockPageScroll();
    this.setData({
      filterVisible: true,
      filterEntered: false,
      filterPanelStyle: buildFilterPanelStyle(FILTER_HIDDEN_TRANSLATE, FILTER_PANEL_TRANSITION),
      filterBackdropStyle: buildFilterBackdropStyle(0, FILTER_BACKDROP_TRANSITION)
    });

    this._filterEnterTimer = setTimeout(() => {
      this._filterEnterTimer = null;
      this.setData({ filterEntered: true });
      this.setFilterVisualState(FILTER_OPEN_TRANSLATE, FILTER_PANEL_TRANSITION, 1, FILTER_BACKDROP_TRANSITION);
    }, 24);
  },

  closeFilter() {
    if (!this.data.filterVisible && !this._filterCloseTimer) {
      return false;
    }
    if (this._filterEnterTimer) {
      clearTimeout(this._filterEnterTimer);
      this._filterEnterTimer = null;
    }
    if (this._filterCloseTimer) {
      clearTimeout(this._filterCloseTimer);
      this._filterCloseTimer = null;
    }

    this.resetFilterDragState();
    this.setData({ filterEntered: false });
    this.setFilterVisualState(FILTER_HIDDEN_TRANSLATE, FILTER_PANEL_TRANSITION, 0, FILTER_BACKDROP_TRANSITION);

    this._filterCloseTimer = setTimeout(() => {
      this._filterCloseTimer = null;
      this.setData({
        filterVisible: false,
        filterPanelStyle: buildFilterPanelStyle(FILTER_HIDDEN_TRANSLATE, FILTER_PANEL_TRANSITION),
        filterBackdropStyle: buildFilterBackdropStyle(0, FILTER_BACKDROP_TRANSITION)
      }, () => {
        this.releasePageScrollLock();
      });
    }, FILTER_ANIMATION_MS);
    return true;
  },

  handleFilterTouchStart(e) {
    const touch = e && e.touches && e.touches[0];
    if (!touch || !this.data.filterVisible) {
      return;
    }
    this._filterTouchStartX = Number(touch.clientX) || 0;
    this._filterTouchStartY = Number(touch.clientY) || 0;
    this._filterDragOffset = 0;
    this._filterDragging = true;
    this.setFilterVisualState(0, 'none', 1, 'none');
  },

  handleFilterTouchMove(e) {
    if (!this._filterDragging) {
      return;
    }

    const touch = e && e.touches && e.touches[0];
    if (!touch) {
      return;
    }

    const deltaY = (Number(touch.clientY) || 0) - (Number(this._filterTouchStartY) || 0);
    const offset = Math.max(0, deltaY);
    this._filterDragOffset = offset;
    this.setFilterVisualState(offset, 'none', getFilterBackdropProgress(offset), 'none');
  },

  handleFilterTouchEnd(e) {
    if (!this._filterDragging) {
      return;
    }

    const touch = e && e.changedTouches && e.changedTouches[0];
    const startX = this._filterTouchStartX;
    const startY = this._filterTouchStartY;
    const offset = this._filterDragOffset || 0;
    this.resetFilterDragState();

    if (!touch || (!startX && !startY)) {
      this.setFilterVisualState(0, FILTER_REBOUND_TRANSITION, 1, FILTER_BACKDROP_REBOUND_TRANSITION);
      return;
    }

    const deltaX = (Number(touch.clientX) || 0) - startX;
    const deltaY = (Number(touch.clientY) || 0) - startY;
    if (shouldCloseFilter(deltaX, deltaY)) {
      if (this.closeFilter() === false) {
        this.setFilterVisualState(0, FILTER_REBOUND_TRANSITION, 1, FILTER_BACKDROP_REBOUND_TRANSITION);
      }
      return;
    }

    if (offset > 0) {
      this.setFilterVisualState(0, FILTER_REBOUND_TRANSITION, 1, FILTER_BACKDROP_REBOUND_TRANSITION);
      return;
    }

    this.setFilterVisualState(0, FILTER_PANEL_TRANSITION, 1, FILTER_BACKDROP_TRANSITION);
  },

  handleFilterTouchCancel(e) {
    this.handleFilterTouchEnd(e);
  },

  /**
   * 联动筛选项：先用新 index 算出 snapshot 再请求 options。
   * 不能 setData 后立刻读 this.data（小程序 setData 异步）。
   */
  updateLinkedFilterOptions(dataKey, optionsKey, snapshotKey, index) {
    const nextData = {};
    const overrides = {};
    nextData[dataKey] = index;
    overrides[snapshotKey] = getSelectedOptionValue(this.data[optionsKey], index);
    this.setData(nextData);
    this.loadSearchOptions(this.buildCurrentFilterSnapshot(overrides), { silent: true }).catch(() => {});
  },

  buildCurrentFilterSnapshot(overrides) {
    const selections = this.collectSelectionValues();
    return Object.assign({
      keyword: normalizeString(this.data.filterKeyword),
      area: selections.area,
      region: selections.region,
      bu: selections.bu,
      producer: selections.producer,
      apparatusModel: selections.apparatusModel,
      worker: selections.worker,
      itemClass: selections.itemClass,
      attention: selections.attention,
      authorization: selections.authorization,
      customerName: normalizeString(this.data.filterCustomerName),
      updateDateFrom: normalizeString(this.data.filterUpdateDateFrom),
      updateDateTo: normalizeString(this.data.filterUpdateDateTo)
    }, overrides || {});
  },

  // 区域/BU/厂家变化时联动刷新下游选项
  onFilterAreaChange(e) {
    this.updateLinkedFilterOptions('filterArea', 'areaOptions', 'area', Number(e.detail.value) || 0);
  },
  onFilterRegionChange(e) { this.setData({ filterRegion: Number(e.detail.value) || 0 }); },
  onFilterBUChange(e) {
    this.updateLinkedFilterOptions('filterBU', 'buOptions', 'bu', Number(e.detail.value) || 0);
  },
  onFilterProducerChange(e) {
    this.updateLinkedFilterOptions('filterProducer', 'producerOptions', 'producer', Number(e.detail.value) || 0);
  },
  onFilterApparatusModelChange(e) { this.setData({ filterApparatusModel: Number(e.detail.value) || 0 }); },
  onFilterWorkerChange(e) {
    if (this.data.filterWorkerLocked) {
      return;
    }
    this.setData({ filterWorker: Number(e.detail.value) || 0 });
  },
  onFilterClassChange(e) { this.setData({ filterClass: Number(e.detail.value) || 0 }); },
  onFilterAttentionChange(e) { this.setData({ filterAttention: Number(e.detail.value) || 0 }); },
  onFilterAuthorizationChange(e) { this.setData({ filterAuthorization: Number(e.detail.value) || 0 }); },
  onFilterCustomerInput(e) { this.setData({ filterCustomerName: e.detail.value || '' }); },
  onFilterKeywordInput(e) { this.setData({ filterKeyword: e.detail.value || '' }); },
  onKeywordConfirm() { this.submitFilter(); },
  onUpdateDateFromChange(e) { this.setData({ filterUpdateDateFrom: e.detail.value || '' }); },
  onUpdateDateToChange(e) { this.setData({ filterUpdateDateTo: e.detail.value || '' }); },

  clearFilterInput(e) {
    const field = e && e.currentTarget && e.currentTarget.dataset ? normalizeString(e.currentTarget.dataset.field) : '';
    if (!field) {
      return;
    }
    const nextData = {};
    nextData[field] = '';
    this.setData(nextData);
  },

  /**
   * 结构化查询。对齐旧页 SearchSumbit（CRMBrowse.html:799-868）：
   * 提交面板条件；旧页先隐藏搜索视图再查询，成功提示由分页回调发出，失败时不误报成功。
   */
  submitFilter() {
    this.closeFilter();
    this._pendingSubmitToast = TEXTS.filterApplied;
    this.fetchBrowseList('search', this.collectFilters(), SEARCH_RESULT_TITLE);
  },

  resetFilter() {
    this.applyFilterSnapshot(this.getInitialFilterSnapshot(), { silent: true, useInitialSnapshotSelection: true }).catch(() => {});
  },

  noopTap() {},

  // 系统返回/侧滑：顶层遮罩优先关闭
  getOpenOverlayClosers: function () {
    var list = [];
    var self = this;
    if (self.data.filterVisible && typeof self.closeFilter === 'function') {
      list.push(function () { self.closeFilter(); });
    }
    return list;
  },

}, {"title":"CRM","customNavigation":true}));
