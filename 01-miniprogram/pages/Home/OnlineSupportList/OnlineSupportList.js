const auth = require('../../../utils/auth');
const { createPagination } = require('../../../utils/pagination');
const {
  formatFieldValue,
  getNavLayout,
  normalizeString,
  requestQuickApplyApi
} = require('../../Apply/quickapply/common');

const HOME_PAGE = '/pages/Home/Home';
const ENTER_DELAY_MS = 80;
const LIST_ENDPOINT = '/api/HomeDashboard/GetOnlineSupportReceiptList';
const DETAIL_PAGE = '/pages/Home/OnlineSupportList/Detail/Detail';

const TEXTS = {
  pageTitle: '\u5f85\u5728\u7ebf\u53d7\u4ed8',
  sectionTitle: '\u5f85\u53d7\u4ed8\u5728\u7ebf\u6848\u4ef6',
  countPrefix: '\u5171 ',
  countSuffix: ' \u6761\u5f85\u53d7\u4ed8\u8bb0\u5f55',
  customerLabel: '\u7528\u6237',
  modelLabel: '\u8bbe\u5907',
  areaLabel: '\u533a\u57df',
  timeLabel: '\u65f6\u95f4',
  emptyTitle: '\u6682\u65e0\u5f85\u5728\u7ebf\u53d7\u4ed8\u6848\u4ef6',
  emptySubtitle: '\u8bf7\u7a0d\u540e\u4e0b\u62c9\u91cd\u65b0\u52a0\u8f7d',
  loadFailed: '\u52a0\u8f7d\u5f85\u5728\u7ebf\u53d7\u4ed8\u5217\u8868\u5931\u8d25',
  bindRequired: '\u8bf7\u5148\u7ed1\u5b9a\u5458\u5de5\u8d26\u53f7',
  invalidResponse: '\u670d\u52a1\u8fd4\u56de\u683c\u5f0f\u4e0d\u6b63\u786e'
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
  const count = Number(
    (data && (data.totalCount || data.count || data.total || data.recordCount))
    || fallbackCount
  );
  return Number.isFinite(count) ? count : fallbackCount;
}

function buildListCard(item, index) {
  const ccNo = getText(item, ['CCNo', 'ccNo']);
  const customerName = formatFieldValue(getText(item, ['CustomerName', 'customerName']));
  const apparatusModel = formatFieldValue(getText(item, ['ApparatusModel', 'apparatusModel']));
  const acceptDateText = formatFieldValue(getText(item, ['AcceptDateText', 'acceptDateText']));
  const areaText = formatFieldValue(getText(item, ['Area', 'area']));
  const depthIndex = index % 3;

  return {
    id: normalizeString(ccNo || ('online-' + (index + 1))),
    ccNo: formatFieldValue(ccNo),
    customerName,
    apparatusModel,
    acceptDateText,
    areaText,
    depthIndex,
    // 入场节奏与 TravelList 一致：基础延迟 + 序号错落 + 深度补偿
    animationDelay: 120 + index * 84 + depthIndex * 28
  };
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  data: {
    texts: TEXTS,
    skeletonRows: [0, 1, 2],
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    isEntered: false,
    isLoading: false,
    hasLoaded: false,
    isLoadingMore: false,
    hasListError: false,
    listLoadState: 'hidden',
    totalCount: 0,
    listData: []
  },

  onLoad() {
    this.syncNavLayout();
    this.loadList();
  },

  onShow() {
    this.syncNavLayout();
    if (this._onlineSupportNeedsRefresh) {
      this._onlineSupportNeedsRefresh = false;
      this.loadList();
    }
  },

  onPullDownRefresh() {
    this.loadList();
  },

  onReachBottom() {
    return this.getPagination().loadMore();
  },

  onUnload() {
    this._disposed = true;
    if (this._pagination) this._pagination.dispose();
    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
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

  triggerContentEnter(isCurrent = () => !this._disposed) {
    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }

    this.setData({ isEntered: false });
    this._enterTimer = setTimeout(() => {
      this._enterTimer = null;
      if (isCurrent()) this.setData({ isEntered: true });
    }, ENTER_DELAY_MS);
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

  getPagination() {
    if (!this._pagination) this._pagination = createPagination({
      pageSize: 100,
      fetchPage: (request) => this.fetchListPage(request),
      onChange: (state, event) => this.applyPagination(state, event)
    });
    return this._pagination;
  },

  loadList() {
    if (this._enterTimer) clearTimeout(this._enterTimer);
    return this.getPagination().reload({});
  },

  retryList() { return this.getPagination().retry(); },

  async fetchListPage({ pageNo, pageSize, loadedCount }) {
    const result = await requestQuickApplyApi(LIST_ENDPOINT, { pageNo, pageSize });
    if (!result || result.success === false) {
      const error = new Error(result && result.msg || TEXTS.loadFailed);
      error.result = result;
      throw error;
    }
    const data = result.data || {};
    const list = unwrapList(data).map((item, index) => buildListCard(item, loadedCount + index));
    const totalCount = Math.max(resolveTotalCount(data, loadedCount + list.length), loadedCount + list.length);
    return { list, pageNo: Number(data.pageNo) || pageNo, pageSize: Number(data.pageSize) || pageSize,
      totalCount, hasMore: typeof data.hasMore === 'boolean' ? data.hasMore : pageNo * pageSize < totalCount };
  },

  applyPagination(state, event) {
    const patch = { isLoading: state.isLoading, isLoadingMore: state.isLoadingMore,
      hasListError: state.errorPhase === 'reload',
      listLoadState: !state.list.length || state.isLoading ? 'hidden' : state.isLoadingMore ? 'loading'
        : state.errorPhase === 'more' ? 'error' : !state.hasMore ? 'finished' : 'hidden' };
    if (event.type === 'start' || event.type === 'discarded') { this.setData(patch); return; }
    Object.assign(patch, { listData: state.list, totalCount: state.totalCount, hasLoaded: state.hasLoaded });
    this.setData(patch);
    if (!event.append) this.triggerContentEnter(event.isCurrent);
    if (event.type === 'error' && state.error && auth.isAuthFailure(state.error.result)) {
      this.handleRequestFailure(state.error.result, TEXTS.loadFailed);
    }
    wx.stopPullDownRefresh();
  },

  onCardTap(event) {
    const index = Number(event.currentTarget.dataset.index);
    const card = this.data.listData[index];
    if (!card) {
      return;
    }

    const ccNo = encodeURIComponent(normalizeString(card.id));
    const url = `${DETAIL_PAGE}?ccNo=${ccNo}`;
    wx.navigateTo({
      url,
      fail: () => {
        wx.showToast({ title: TEXTS.loadFailed, icon: 'none' });
      }
    });
  },

  goBack() {
    const pages = getCurrentPages();
    if (Array.isArray(pages) && pages.length > 1) {
      wx.navigateBack({ delta: 1 });
      return;
    }

    wx.reLaunch({ url: HOME_PAGE });
  }
}, {"title":"待在线受付","customNavigation":true}));
