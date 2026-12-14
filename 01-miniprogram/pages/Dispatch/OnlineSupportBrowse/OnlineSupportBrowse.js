const auth = require('../../../utils/auth');
var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');
var createPagination = require('../../../utils/pagination').createPagination;

const {
  DEFAULT_EMPTY_TEXT,
  formatFieldValue,
  getNavLayout,
  normalizeString,
  requestQuickApplyApi
} = require('../../Apply/quickapply/common');

const HOME_PAGE = '/pages/Home/Home';
const DETAIL_PAGE = '/pages/Home/OnlineSupportList/Detail/Detail';
const ENTER_DELAY_MS = 80;
// 每页条数：后端 GetOnlineSupportList 上限 50，沿用原首屏 50 条作为页大小
const DEFAULT_PAGE_SIZE = 50;
// 旧页查询到超过 100 条时 alert 提醒收窄条件（OnlineSupportBrowse.html:475-477）
const MANY_RESULT_THRESHOLD = 100;
const SEARCH_TRANSITION_MS = 320;
const SEARCH_ENTER_DELAY_MS = 24;
const INITIAL_SEARCH_OPEN_DELAY_MS = 420;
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
  list: '/api/Dispatch/GetOnlineSupportList',
  searchOptions: '/api/Dispatch/GetOnlineSupportSearchOptions'
};

const TEXTS = {
  pageTitle: '\u5728\u7ebf\u6848\u4ef6',
  sectionTitle: '\u5728\u7ebf\u652f\u6301\u6848\u4ef6',
  searchTitle: '\u6761\u4ef6\u641c\u7d22',
  keywordLabel: '\u5173\u952e\u5b57',
  keywordPlaceholder: '\u641c\u7d22\u5ba2\u6237\u3001\u8bbe\u5907\u3001CCNo \u6216 RefNo',
  areaLabel: '\u533a\u57df',
  regionLabel: '\u7701\u4efd',
  buLabel: 'BU',
  producerLabel: '\u5382\u5bb6',
  deviceSearchLabel: '\u8bbe\u5907',
  workerSearchLabel: '\u5728\u7ebf\u4e13\u5bb6',
  resultSearchLabel: '\u5728\u7ebf\u5904\u7406\u7ed3\u679c',
  customerLabel: '\u7528\u6237',
  dateFromLabel: '\u53d7\u4ed8\u65e5\u671f from',
  dateToLabel: '\u53d7\u4ed8\u65e5\u671f to',
  inputPlaceholder: '\u8f93\u5165\u5173\u952e\u5b57',
  allOption: 'All',
  retryHint: '请检查网络后重试',
  retryAction: '重试刷新',
  loadingMore: '加载中...',
  noMoreData: '没有更多了',
  manyResultTip: '查询到记录数超 100 个，为更好浏览，请选择合适条件查询！',
  resetBtn: '\u91cd\u7f6e\u6761\u4ef6',
  submitBtn: '\u5f00\u59cb\u67e5\u8be2',
  countPrefix: '\u5171 ',
  countSuffix: ' \u6761\u8bb0\u5f55',
  emptyTitle: '\u6682\u65e0\u5728\u7ebf\u6848\u4ef6',
  emptySubtitle: '\u53ef\u4ee5\u8c03\u6574\u641c\u7d22\u6761\u4ef6\u540e\u91cd\u65b0\u67e5\u8be2',
  loadFailed: '\u52a0\u8f7d\u5728\u7ebf\u6848\u4ef6\u5217\u8868\u5931\u8d25',
  searchOptionsFailed: '\u52a0\u8f7d\u5728\u7ebf\u6848\u4ef6\u641c\u7d22\u6761\u4ef6\u5931\u8d25',
  detailFailed: '\u52a0\u8f7d\u6848\u4ef6\u8be6\u60c5\u5931\u8d25',
  bindRequired: '\u8bf7\u5148\u7ed1\u5b9a\u5458\u5de5\u8d26\u53f7',
  invalidResponse: '\u670d\u52a1\u8fd4\u56de\u683c\u5f0f\u4e0d\u6b63\u786e',
  ccNoLabel: 'CCNo',
  refNoLabel: 'RefNo',
  deviceLabel: '\u8bbe\u5907',
  workerLabel: '\u5728\u7ebf\u4e13\u5bb6',
  resultLabel: '\u7ed3\u679c'
};

function createDefaultSearchForm() {
  return {
    keyword: '',
    area: '',
    region: '',
    bu: '',
    producer: '',
    customerName: '',
    ccNo: '',
    refNo: '',
    apparatusModel: '',
    worker: '',
    result: '',
    dateFrom: '',
    dateTo: ''
  };
}

function createDefaultResultOptions() {
  return [
    TEXTS.allOption,
    '\u672a\u5904\u7406',
    '\u8d2d\u4e70\u90e8\u54c1',
    '\u63d0\u4ea4\u533a\u57df\u5904\u7406',
    '\u7528\u6237\u8981\u6c42\u70b9\u68c0',
    '\u5728\u7ebf\u786e\u8ba4\u4e2d',
    '\u5728\u7ebf\u5df2\u89e3\u51b3'
  ];
}

function createDefaultSearchOptionLists() {
  return {
    area: [TEXTS.allOption],
    region: [TEXTS.allOption],
    bu: [TEXTS.allOption],
    producer: [TEXTS.allOption],
    apparatusModel: [TEXTS.allOption],
    worker: [TEXTS.allOption],
    result: createDefaultResultOptions()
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
    keyword: normalizeString(source.keyword),
    area: normalizeString(source.area),
    region: normalizeString(source.region),
    bu: normalizeString(source.bu),
    producer: normalizeString(source.producer),
    customerName: normalizeString(source.customerName),
    ccNo: normalizeString(source.ccNo),
    refNo: normalizeString(source.refNo),
    apparatusModel: normalizeString(source.apparatusModel),
    worker: normalizeString(source.worker),
    result: normalizeString(source.result),
    dateFrom: normalizeString(source.dateFrom),
    dateTo: normalizeString(source.dateTo)
  };
}

function normalizeOptionList(values) {
  const unique = [];
  const cache = Object.create(null);

  (Array.isArray(values) ? values : []).forEach(function(item) {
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
  const index = list.findIndex(function(item) {
    return normalizeString(item) === normalizedValue;
  });
  return index >= 0 ? index : 0;
}

function buildSearchOptionState(form, lists) {
  const nextForm = cloneSearchForm(form);
  const nextIndexes = createDefaultSearchPickerIndexes();

  Object.keys(nextIndexes).forEach(function(field) {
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

function joinText(parts, fallback) {
  const fb = fallback !== undefined ? fallback : DEFAULT_EMPTY_TEXT;
  const values = (parts || []).map(function(item) {
    return normalizeString(item);
  }).filter(Boolean);
  return values.length ? values.join(' / ') : fb;
}

function unwrapList(data) {
  if (Array.isArray(data)) {
    return data;
  }
  if (!data || typeof data !== 'object') {
    return [];
  }
  return data.list || data.items || data.rows || data.history || data.records || [];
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

function resolveSolvedTone(solvedStatus) {
  const s = normalizeString(solvedStatus);
  if (s.indexOf('\u5df2\u89e3\u51b3') !== -1 || s.indexOf('\u5df2') !== -1) {
    return {
      accentStyle: 'background: linear-gradient(180deg, #22C55E 0%, #10B981 100%);',
      pillStyle: 'background:#22C55E;color:#FFFFFF;',
      cardSurfaceStyle: 'background:linear-gradient(145deg, rgba(247,254,250,0.92) 0%, rgba(222,247,236,0.78) 100%);border:1rpx solid rgba(187,247,208,0.9);box-shadow:0 20rpx 40rpx rgba(34,197,94,0.12), inset 0 1rpx 0 rgba(255,255,255,0.9);'
    };
  }

  if (s.indexOf('\u672a\u89e3\u51b3') !== -1 || s.indexOf('\u672a') !== -1) {
    return {
      accentStyle: 'background: linear-gradient(180deg, #F59E0B 0%, #FACC15 100%);',
      pillStyle: 'background:#F59E0B;color:#FFFFFF;',
      cardSurfaceStyle: 'background:linear-gradient(145deg, rgba(255,251,235,0.94) 0%, rgba(254,240,201,0.82) 100%);border:1rpx solid rgba(253,224,71,0.78);box-shadow:0 20rpx 40rpx rgba(245,158,11,0.12), inset 0 1rpx 0 rgba(255,255,255,0.9);'
    };
  }

  if (s.indexOf('\u4e2d') !== -1 || s.indexOf('\u786e\u8ba4') !== -1) {
    return {
      accentStyle: 'background: linear-gradient(180deg, #38BDF8 0%, #0EA5E9 100%);',
      pillStyle: 'background:#0EA5E9;color:#FFFFFF;',
      cardSurfaceStyle: 'background:linear-gradient(145deg, rgba(240,249,255,0.96) 0%, rgba(224,242,254,0.90) 100%);border:1rpx solid rgba(125,211,252,0.9);box-shadow:inset 0 1rpx 0 rgba(255,255,255,0.9),0 12rpx 28rpx rgba(14,165,233,0.10);'
    };
  }

  return {
    accentStyle: 'background: #94A3B8;',
    pillStyle: 'background:rgba(148,163,184,0.18);color:#475569;',
    cardSurfaceStyle: 'background:linear-gradient(145deg, rgba(255,255,255,0.96) 0%, rgba(248,250,252,0.94) 100%);border:1rpx solid rgba(226,232,240,0.92);box-shadow:inset 0 1rpx 0 rgba(255,255,255,0.9),0 12rpx 28rpx rgba(148,163,184,0.08);'
  };
}

function buildListCard(item, index) {
  const ccNo = getText(item, ['CCNo', 'ccNo']);
  const refNo = getText(item, ['RefNo', 'refNo']);
  const customerName = formatFieldValue(getText(item, ['CustomerName', 'customerName']));
  const apparatusModel = formatFieldValue(getText(item, ['ApparatusModel', 'apparatusModel']));
  const solvedStatus = getText(item, ['SolvedStatus', 'solvedStatus']);
  const workerName = getText(item, ['\u59d3\u540d', 'WorkerName', 'workerName', '\u5728\u7ebf\u4e13\u5bb6']);
  const receiveTime = getText(item, ['\u53d7\u4ed8\u65f6\u95f4', 'ReceiveTime', 'receiveTime', '\u53d7\u4ed8\u65f6\u95f4']);
  const dispatchArea = getText(item, ['\u533a\u57df\u6d3e\u5de5', 'DispatchArea', 'dispatchArea', '\u5904\u7406\u7ed3\u679c']);
  const tone = resolveSolvedTone(solvedStatus);

  return {
    id: normalizeString(ccNo || refNo || ('online-' + (index + 1))),
    ccNo: formatFieldValue(ccNo),
    refNo: formatFieldValue(refNo),
    customerName,
    apparatusModel,
    solvedStatus: formatFieldValue(solvedStatus),
    workerText: joinText([workerName, receiveTime], DEFAULT_EMPTY_TEXT),
    resultText: joinText([dispatchArea, solvedStatus], DEFAULT_EMPTY_TEXT),
    accentStyle: tone.accentStyle,
    pillStyle: tone.pillStyle,
    cardSurfaceStyle: tone.cardSurfaceStyle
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
    searchVisible: false,
    searchEntered: false,
    searchPanelStyle: buildSearchPanelStyle(SEARCH_HIDDEN_TRANSLATE, SEARCH_PANEL_TRANSITION),
    searchBackdropStyle: buildSearchBackdropStyle(0, SEARCH_BACKDROP_TRANSITION),
    isEntered: false,
    isLoading: false,
    hasLoaded: false,
    listData: [],
    totalCount: 0,
    hasListError: false,
    listLoadState: 'hidden',
    showManyResultTip: false,
    searchForm: createDefaultSearchForm(),
    appliedSearchForm: createDefaultSearchForm(),
    searchOptionLists: createDefaultSearchOptionLists(),
    searchPickerIndexes: createDefaultSearchPickerIndexes()
  },

  onLoad: function() {
    this._disposed = false;
    this._pageScrollTop = 0;
    this._pageLockScrollTop = 0;
    this.syncNavLayout();
    this.prepareInitialSearchDialog();
  },

  onReady: function() {
    this.openInitialSearchDialog();
  },

  onShow: function() {
    this.syncNavLayout();
  },

  onPullDownRefresh: function() {
    this.loadList();
  },

  onReachBottom: function() {
    if (this.data.searchVisible) {
      return;
    }
    // 页码、互斥与「没有更多」判断都交给公共分页工具
    this.getListPagination().loadMore();
  },

  onPageScroll: function(e) {
    if (!this.data.searchVisible) {
      this._pageScrollTop = Math.max(0, Number(e.scrollTop) || 0);
    }
  },

  onUnload: function() {
    this._disposed = true;
    if (this._pagination) {
      this._pagination.dispose();
      this._pagination = null;
    }
    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }
    if (this._searchTimer) {
      clearTimeout(this._searchTimer);
      this._searchTimer = null;
    }
    if (this._initialSearchTimer) {
      clearTimeout(this._initialSearchTimer);
      this._initialSearchTimer = null;
    }
    this._searchTouchStart = null;
    this._searchDragOffset = 0;
    this._searchDragging = false;
  },

  syncNavLayout: function() {
    const navLayout = getNavLayout();
    const nextData = {};
    ['topNavShellStyle', 'topNavRowStyle', 'topNavSideStyle', 'topNavTitleWrapStyle', 'topNavPlaceholderStyle'].forEach(function(key) {
      if (navLayout[key] !== this.data[key]) {
        nextData[key] = navLayout[key];
      }
    }.bind(this));
    if (Object.keys(nextData).length > 0) {
      this.setData(nextData);
    }
  },

  triggerContentEnter: function() {
    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }
    this.setData({ isEntered: false });
    this._enterTimer = setTimeout(function() {
      this._enterTimer = null;
      this.setData({ isEntered: true });
    }.bind(this), ENTER_DELAY_MS);
  },

  lockPageScroll: function() {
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

  releasePageScrollLock: function() {
    const restoreTop = this._pageLockScrollTop;
    this.setData({
      pageLockStyle: '',
      pageContentLockStyle: ''
    }, function() {
      wx.nextTick(function() {
        wx.pageScrollTo({ scrollTop: restoreTop, duration: 0 });
      });
    });
  },

  resetSearchDragState: function() {
    this._searchTouchStart = null;
    this._searchDragOffset = 0;
    this._searchDragging = false;
  },

  setSearchVisualState: function(translateY, panelTransition, backdropProgress, backdropTransition) {
    this.setData({
      searchPanelStyle: buildSearchPanelStyle(translateY, panelTransition),
      searchBackdropStyle: buildSearchBackdropStyle(backdropProgress, backdropTransition)
    });
  },

  prepareInitialSearchDialog: function() {
    this._initialSearchPromptActive = true;
    if (!this.data.hasLoaded && !this.data.isLoading) {
      this.setData({ isLoading: true });
    }
  },

  openInitialSearchDialog: function() {
    if (!this._initialSearchPromptActive) {
      return;
    }
    if (this._initialSearchTimer) {
      clearTimeout(this._initialSearchTimer);
      this._initialSearchTimer = null;
    }

    wx.nextTick(function() {
      this._initialSearchTimer = setTimeout(function() {
        this._initialSearchTimer = null;
        if (!this.data.searchVisible && !this.data.hasLoaded) {
          this.openSearchDialog();
        } else {
          this._initialSearchPromptActive = false;
        }
      }.bind(this), INITIAL_SEARCH_OPEN_DELAY_MS);
    }.bind(this));
  },

  requestApi: async function(path, payload, fallbackMessage) {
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

  handleRequestFailure: function(result, fallbackMessage) {
    if (auth.isAuthFailure(result)) {
      auth.handleUnauthorized({ message: result.msg || '登录状态已失效，请重新登录', context: result.context, isCurrent: () => !this._disposed });
      return true;
    }
    wx.showToast({ title: (result && result.msg) || fallbackMessage || TEXTS.loadFailed, icon: 'none' });
    return true;
  },

  // 页码由 utils/pagination.js 管理，请求载荷在 fetchListPage 时按当前页注入
  buildListPayload: function(form, pageNo, pageSize) {
    const safeForm = cloneSearchForm(form);
    return {
      keyword: safeForm.keyword,
      pageNo: pageNo,
      pageSize: pageSize,
      filters: {
        area: safeForm.area,
        region: safeForm.region,
        bu: safeForm.bu,
        producer: safeForm.producer,
        customerName: safeForm.customerName,
        ccNo: safeForm.ccNo,
        refNo: safeForm.refNo,
        apparatusModel: safeForm.apparatusModel,
        worker: safeForm.worker,
        result: safeForm.result,
        dateFrom: safeForm.dateFrom,
        dateTo: safeForm.dateTo
      }
    };
  },

  loadSearchOptions: async function(form) {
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
      result: normalizeOptionList(data.resultOptions && data.resultOptions.length ? data.resultOptions : createDefaultResultOptions())
    };

    this.setData(buildSearchOptionState(safeForm, lists));
    return true;
  },

  openSearchDialog: async function() {
    if (this._searchTimer) {
      clearTimeout(this._searchTimer);
      this._searchTimer = null;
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

    this._searchTimer = setTimeout(function() {
      this._searchTimer = null;
      this.setData({ searchEntered: true });
      this.setSearchVisualState(SEARCH_OPEN_TRANSLATE, SEARCH_PANEL_TRANSITION, 1, SEARCH_BACKDROP_TRANSITION);
    }.bind(this), SEARCH_ENTER_DELAY_MS);

    this.loadSearchOptions(nextForm).catch(function() {});
  },

  closeSearchDialog: function() {
    if (!this.data.searchVisible) {
      return false;
    }

    if (this._searchTimer) {
      clearTimeout(this._searchTimer);
      this._searchTimer = null;
    }

    this.resetSearchDragState();
    this.setData({ searchEntered: false });
    this.setSearchVisualState(SEARCH_HIDDEN_TRANSLATE, SEARCH_PANEL_TRANSITION, 0, SEARCH_BACKDROP_TRANSITION);
    this._searchTimer = setTimeout(function() {
      this._searchTimer = null;
      this.setData({
        searchVisible: false,
        searchPanelStyle: buildSearchPanelStyle(SEARCH_HIDDEN_TRANSLATE, SEARCH_PANEL_TRANSITION),
        searchBackdropStyle: buildSearchBackdropStyle(0, SEARCH_BACKDROP_TRANSITION),
        searchForm: cloneSearchForm(this.data.appliedSearchForm)
      }, function() {
        this.releasePageScrollLock();
        if (this._initialSearchPromptActive && !this.data.hasLoaded) {
          this._initialSearchPromptActive = false;
          this.loadListAfterInitialSkeleton();
        }
      });
    }.bind(this), SEARCH_TRANSITION_MS);
    return true;
  },

  resetSearchDialog: function() {
    const searchForm = createDefaultSearchForm();
    this.setData({
      searchForm: searchForm,
      searchOptionLists: createDefaultSearchOptionLists(),
      searchPickerIndexes: createDefaultSearchPickerIndexes()
    });
    this.loadSearchOptions(searchForm).catch(function() {});
  },

  onSearchPickerChange: async function(e) {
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
      ['searchPickerIndexes.' + field]: index,
      ['searchForm.' + field]: nextValue
    });

    if (SEARCH_LINKAGE_FIELDS.indexOf(field) !== -1) {
      await this.loadSearchOptions(nextForm);
    }
  },

  onSearchFieldInput: function(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) {
      return;
    }

    this.setData({
      ['searchForm.' + field]: normalizeString(e.detail.value)
    });
  },

  onSearchFieldBlur: function(e) {
    this.onSearchFieldInput(e);
  },

  clearSearchField: function(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) {
      return;
    }

    const nextForm = cloneSearchForm(this.data.searchForm);
    nextForm[field] = '';
    this.setData({
      ['searchForm.' + field]: ''
    });

    if (SEARCH_LINKAGE_FIELDS.indexOf(field) !== -1) {
      this.loadSearchOptions(nextForm).catch(function() {});
    }
  },

  onDatePickerChange: function(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) {
      return;
    }

    this.setData({
      ['searchForm.' + field]: normalizeString(e.detail.value)
    });
  },

  onKeywordConfirm: function() {
    this.submitSearchDialog();
  },

  submitSearchDialog: function() {
    const searchForm = cloneSearchForm(this.data.searchForm);
    this._initialSearchPromptActive = false;
    this.closeSearchDialog();
    this.loadListAfterInitialSkeleton({
      searchForm: searchForm
    });
  },

  loadListAfterInitialSkeleton: function(options) {
    if (this.data.isLoading && !this.data.hasLoaded) {
      this.setData({ isLoading: false }, function() {
        this.loadList(options);
      }.bind(this));
      return;
    }

    this.loadList(options);
  },

  // ─── 列表分页：接入 utils/pagination.js（见 docs/pagination-component-guidelines.md）──────
  getListPagination: function() {
    if (!this._pagination) {
      this._pagination = createPagination({
        pageSize: DEFAULT_PAGE_SIZE,
        fetchPage: (request) => this.fetchListPage(request),
        onChange: (state, event) => this.applyListPagination(state, event)
      });
    }
    return this._pagination;
  },

  loadList: function(options) {
    const searchForm = cloneSearchForm((options && options.searchForm) || this.data.appliedSearchForm);
    return this.getListPagination().reload({ form: searchForm });
  },

  retryList: function() {
    return this.getListPagination().retry();
  },

  fetchListPage: function(request) {
    const query = request.query || {};
    const payload = this.buildListPayload(query.form, request.pageNo, request.pageSize);

    return requestQuickApplyApi(REQUEST_ENDPOINTS.list, payload).then(function(result) {
      if (!result || typeof result !== 'object') {
        throw new Error(TEXTS.invalidResponse);
      }
      if (result.success === false) {
        // 保留原响应，错误回调里按 resultType 走登录失效/绑定处理
        const error = new Error(result.msg || TEXTS.loadFailed);
        error.result = result;
        throw error;
      }

      const data = result.data || {};
      // 卡片下标用全局已加载数量，追加页的兜底 id 不与首页重复
      const list = unwrapList(data).map(function(item, index) {
        return buildListCard(item, request.loadedCount + index);
      });
      const responsePageNo = Number(data.pageNo) || request.pageNo;
      const responsePageSize = Number(data.pageSize) || request.pageSize;
      const totalCount = resolveTotalCount(data, request.loadedCount + list.length);
      const safeTotalCount = Math.max(totalCount, request.loadedCount + list.length);

      return {
        list: list,
        pageNo: responsePageNo,
        pageSize: responsePageSize,
        totalCount: safeTotalCount,
        hasMore: typeof data.hasMore === 'boolean'
          ? data.hasMore
          : responsePageNo * responsePageSize < safeTotalCount
      };
    });
  },

  applyListPagination: function(state, event) {
    let listLoadState = 'hidden';
    if (state.list.length && !state.isLoading) {
      if (state.isLoadingMore) {
        listLoadState = 'loading';
      } else if (state.errorPhase === 'more') {
        listLoadState = 'error';
      } else if (!state.hasMore) {
        listLoadState = 'finished';
      }
    }

    const loadingData = {
      isLoading: state.isLoading,
      hasListError: state.errorPhase === 'reload',
      listLoadState: listLoadState
    };

    if (event.type === 'start') {
      // 新查询期间先撤掉上一轮的超量提示，避免与尚未返回的结果不符
      this.setData(event.append ? loadingData : Object.assign({}, loadingData, { showManyResultTip: false }));
      return;
    }

    if (event.type === 'discarded') {
      this.setData(loadingData);
      return;
    }

    const nextData = Object.assign({}, loadingData, {
      listData: state.list,
      totalCount: state.totalCount,
      hasLoaded: state.hasLoaded,
      // 旧页超过 100 条 alert 提醒收窄条件；分页展示后改为标题卡片下的常驻提示气泡
      showManyResultTip: state.errorPhase !== 'reload' && state.totalCount > MANY_RESULT_THRESHOLD
    });

    if (!event.append && event.type === 'success') {
      const form = cloneSearchForm((event.query || {}).form);
      nextData.appliedSearchForm = form;
      nextData.searchForm = cloneSearchForm(form);
    }

    this.setData(nextData);

    // 追加页不重播卡片入场动画
    if (!event.append) {
      this.triggerContentEnter();
    }

    if (event.type === 'error') {
      const errResult = state.error && state.error.result;
      if (errResult) {
        this.handleRequestFailure(errResult, TEXTS.loadFailed);
      } else {
        wx.showToast({ title: (state.error && state.error.message) || TEXTS.loadFailed, icon: 'none' });
      }
    }

    wx.stopPullDownRefresh();
  },

  handleSearchTouchStart: function(e) {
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

  handleSearchTouchMove: function(e) {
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

  handleSearchTouchEnd: function(e) {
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

  handleSearchTouchCancel: function(e) {
    this.handleSearchTouchEnd(e);
  },

  onCardTap: function(event) {
    const index = Number(event.currentTarget.dataset.index);
    const activeCard = this.data.listData[index];
    if (!activeCard) {
      return;
    }

    const ccNo = encodeURIComponent(normalizeString(activeCard.id));
    wx.navigateTo({
      url: DETAIL_PAGE + '?ccNo=' + ccNo,
      fail: function() {
        wx.showToast({ title: TEXTS.detailFailed, icon: 'none' });
      }
    });
  },

  onAddTap: function() {
    wx.showToast({ title: '\u65b0\u5efa\u5728\u7ebf\u6848\u4ef6\u529f\u80fd\u5c1a\u672a\u5f00\u653e', icon: 'none' });
  },

  noop: function() {},

  goBack: function() {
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
    if (self.data.searchVisible && typeof self.closeSearchDialog === 'function') {
      list.push(function () { self.closeSearchDialog(); });
    }
    return list;
  },

}, {"title":"在线案件","customNavigation":true}));
