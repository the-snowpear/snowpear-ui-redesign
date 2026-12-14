const cache = require('../../../../utils/cache/index');
const { createPagination } = require('../../../../utils/pagination');
const auth = require('../../../../utils/auth');
const avatar = require('../../../../utils/avatar');
const {
  DEFAULT_EMPTY_TEXT,
  formatFieldValue,
  getNavLayout,
  normalizeString,
  requestQuickApplyApi
} = require('../common');

const DIRECTORY_ENDPOINT = '/api/QuickApply/GetEmployeeDirectoryList';
const DETAIL_PAGE = '/pages/Apply/quickapply/DirectoryProfile/DirectoryProfile';
const ENTER_DELAY_MS = 80;
const SEARCH_DEBOUNCE_MS = 260;
const DEFAULT_PAGE_SIZE = 20;
const SKELETON_ROWS = [0, 1, 2, 3];

const SORT_OPTIONS = [
  { key: 'login', label: '\u8d26\u53f7' },
  { key: 'name', label: '\u59d3\u540d' },
  { key: 'department', label: '\u90e8\u95e8' },
  { key: 'entryDate', label: '\u5165\u804c' }
];

const TEXTS = {
  pageTitle: '\u901a\u8baf\u7c3f',
  sectionTitle: '\u5458\u5de5\u901a\u8baf\u5f55',
  countPrefix: '\u5171 ',
  countSuffix: ' \u4f4d\u5458\u5de5',
  sortLabel: '\u6392\u5e8f\u65b9\u5f0f',
  sortAsc: '\u5347\u5e8f',
  sortDesc: '\u964d\u5e8f',
  searchPlaceholder: '\u641c\u7d22\u5185\u5bb9',
  searchAction: '\u67e5\u8be2',
  resetAction: '\u91cd\u7f6e',
  phoneLabel: '\u7535\u8bdd',
  emailLabel: '\u90ae\u7bb1',
  entryLabel: '\u5165\u804c',
  bindRequired: '\u8bf7\u5148\u7ed1\u5b9a\u5458\u5de5\u8d26\u53f7',
  loadFailed: '\u52a0\u8f7d\u901a\u8baf\u5f55\u5931\u8d25',
  emptyTitle: '\u6682\u65e0\u901a\u8baf\u5f55\u4fe1\u606f',
  emptySubtitle: '\u8bf7\u8c03\u6574\u641c\u7d22\u6761\u4ef6\u6216\u4e0b\u62c9\u91cd\u65b0\u52a0\u8f7d',
  loadingMore: '\u52a0\u8f7d\u4e2d...',
  noMore: '\u6ca1\u6709\u66f4\u591a\u4e86',
  noPermission: '\u5f53\u524d\u8d26\u53f7\u6682\u65e0\u6743\u9650\u67e5\u770b\u8be6\u60c5',
  sortPrefix: '\u6309',
  sortSuffix: '\u6392\u5e8f',
  summaryJoiner: ' \u00b7 ',
  searchPrefix: '\u641c\u7d22\uff1a'
};

function getSortLabel(sortBy) {
  const match = SORT_OPTIONS.find((item) => item.key === sortBy);
  return match ? match.label : SORT_OPTIONS[0].label;
}

function normalizeSortDirection(direction) {
  return normalizeString(direction).toLowerCase() === 'desc' ? 'desc' : 'asc';
}

function getSortDirectionLabel(sortDirection) {
  return normalizeSortDirection(sortDirection) === 'desc' ? TEXTS.sortDesc : TEXTS.sortAsc;
}

function buildMetaText(positionTitle, department) {
  const parts = [];
  if (positionTitle && positionTitle !== DEFAULT_EMPTY_TEXT) {
    parts.push(positionTitle);
  }
  if (department && department !== DEFAULT_EMPTY_TEXT) {
    parts.push(department);
  }
  return parts.length ? parts.join(' \u00b7 ') : DEFAULT_EMPTY_TEXT;
}

function buildSummaryText(totalCount, keyword, sortBy, sortDirection) {
  const segments = [
    `${TEXTS.countPrefix}${totalCount}${TEXTS.countSuffix}`,
    `${TEXTS.sortPrefix}${getSortLabel(sortBy)}${getSortDirectionLabel(sortDirection)}${TEXTS.sortSuffix}`
  ];

  if (keyword) {
    segments.push(`${TEXTS.searchPrefix}${keyword}`);
  }

  return segments.join(TEXTS.summaryJoiner);
}

function normalizeDirectoryItem(item, index) {
  const positionTitle = formatFieldValue(item.PositionTitle || item.positionTitle);
  const department = formatFieldValue(item.Department || item.department);
  const area = formatFieldValue(item.Area || item.area);
  const avatarUrl = avatar.normalizeAvatarUrl(item.PhotoFile || item.photoFile || '');

  return {
    id: normalizeString(item.ID || item.id || item.Login || item.login || `directory-${index}`),
    login: formatFieldValue(item.Login || item.login),
    name: formatFieldValue(item.Name || item.name),
    positionTitle,
    department,
    area,
    metaText: buildMetaText(positionTitle, department),
    phone: formatFieldValue(item.Phone || item.phone),
    emailAddress: formatFieldValue(item.EmailAddress || item.emailAddress),
    entryDate: formatFieldValue(item.EntryDate || item.entryDate),
    photoFile: item.PhotoFile || item.photoFile || '',
    avatarUrl: avatarUrl || avatar.DEFAULT_AVATAR,
    tagText: area !== DEFAULT_EMPTY_TEXT ? area : ''
  };
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../../utils/page-auth');

Page(withPageAuth({
  data: {
    texts: TEXTS,
    sortOptions: SORT_OPTIONS,
    skeletonRows: SKELETON_ROWS,
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    isEntered: false,
    isLoading: false,
    isLoadingMore: false,
    hasLoaded: false,
    hasListError: false,
    listLoadState: 'hidden',
    keyword: '',
    submittedKeyword: '',
    activeSortKey: SORT_OPTIONS[0].key,
    activeSortDirection: 'asc',
    summaryText: buildSummaryText(0, '', SORT_OPTIONS[0].key, 'asc'),
    listData: [],
    totalCount: 0,
    pageNo: 1,
    pageSize: DEFAULT_PAGE_SIZE,
    hasMore: false,
    canViewDetail: false
  },

  async onLoad() {
    if (!(await auth.ensureEmployeeSession({ isCurrent: () => !this._disposed })) || this._disposed) return;
    this._directoryContext = cache.captureContext();
    this._activeKeyword = '';
    this._activeSortKey = SORT_OPTIONS[0].key;
    this._activeSortDirection = 'asc';
    this._requestSeq = 0;
    this.syncNavLayout();

    if (this.restorePageState()) {
      return;
    }

    this.loadDirectoryList({
      pageNo: 1,
      keyword: '',
      sortBy: this._activeSortKey,
      sortDirection: this._activeSortDirection
    });
  },

  onShow() {
    this.syncNavLayout();
    if (!this.data.hasLoaded) return;
    const sameContext = cache.isCurrent(this._directoryContext);
    const fresh = sameContext && this._directoryParams &&
      this._directoryParams.every(params => cache.peek('directory.list', params).status === 'fresh');
    if (fresh) {
      // 返回既有页面保留自己的查询；全局 UI 快照可能已被另一个通讯录实例改写。
      if (this._pagination || this.restorePageState({ keyword: this.data.keyword, params: this._directoryParams })) return;
    }
    // 返回页面也检查原抓取时间；隐藏期间过期的列表和权限不能继续作为当前结果。
    const keyword = sameContext ? this.data.submittedKeyword : '';
    const sortBy = sameContext ? this.data.activeSortKey : SORT_OPTIONS[0].key;
    const sortDirection = sameContext ? this.data.activeSortDirection : 'asc';
    this.setData({ listData: [], canViewDetail: false, hasLoaded: false, totalCount: 0,
      keyword, submittedKeyword: keyword, activeSortKey: sortBy, activeSortDirection: sortDirection });
    // 原始列表尚 fresh 但 UI 快照缺失/损坏时，重新查询并重建可继续追加的实例。
    return this.loadDirectoryList({ pageNo: 1, keyword, sortBy, sortDirection, force: !!fresh });
  },

  onHide() {
    this.cachePageState();
    if (this._pagination) this._pagination.dispose();
    this._pagination = null;
    this.clearSearchTimer();
    this._requestSeq = (this._requestSeq || 0) + 1;
    this.setData({
      isLoading: false,
      isLoadingMore: false
    });
  },

  onPullDownRefresh() {
    return this.loadDirectoryList({
      force: true,
      pageNo: 1,
      keyword: this._activeKeyword || '',
      sortBy: this.data.activeSortKey,
      sortDirection: this.data.activeSortDirection,
      silent: true
    });
  },

  onReachBottom() {
    if (this.data.isLoading || this.data.isLoadingMore || !this.data.hasMore) {
      return;
    }

    this.loadDirectoryList({
      pageNo: (Number(this.data.pageNo) || 1) + 1,
      append: true,
      keyword: this.data.submittedKeyword,
      sortBy: this.data.activeSortKey,
      sortDirection: this.data.activeSortDirection,
      silent: true
    });
  },

  onUnload() {
    this.cachePageState();
    this._disposed = true;
    if (this._pagination) this._pagination.dispose();
    this.clearSearchTimer();
    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }
    this._requestSeq = 0;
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

  onKeywordInput(e) {
    const nextKeyword = normalizeString(e.detail && e.detail.value);
    this.setData({
      keyword: nextKeyword
    });
    this.scheduleAutoSearch(nextKeyword);
  },

  submitSearch() {
    this.clearSearchTimer();
    this.loadDirectoryList({
      pageNo: 1,
      keyword: normalizeString(this.data.keyword),
      sortBy: this.data.activeSortKey,
      sortDirection: this.data.activeSortDirection
    });
  },

  resetSearch() {
    this.clearSearchTimer();
    this.setData({ keyword: '' });
    this.loadDirectoryList({
      pageNo: 1,
      keyword: '',
      sortBy: this.data.activeSortKey,
      sortDirection: this.data.activeSortDirection,
      silent: true
    });
  },

  onSortTap(e) {
    const nextSortKey = normalizeString(e.currentTarget.dataset.key);
    if (!nextSortKey || nextSortKey === this.data.activeSortKey) {
      return;
    }

    this.clearSearchTimer();
    this.setData({
      activeSortKey: nextSortKey
    });
    this.loadDirectoryList({
      pageNo: 1,
      keyword: normalizeString(this.data.keyword),
      sortBy: nextSortKey,
      sortDirection: this.data.activeSortDirection
    });
  },

  onSortDirectionTap() {
    const nextSortDirection = this.data.activeSortDirection === 'desc' ? 'asc' : 'desc';
    this.clearSearchTimer();
    this.setData({
      activeSortDirection: nextSortDirection
    });
    this.loadDirectoryList({
      pageNo: 1,
      keyword: normalizeString(this.data.keyword),
      sortBy: this.data.activeSortKey,
      sortDirection: nextSortDirection
    });
  },

  onAvatarError(e) {
    const index = Number(e.currentTarget.dataset.index);
    const target = this.data.listData[index];
    if (!target || target.avatarUrl === avatar.DEFAULT_AVATAR) {
      return;
    }

    // 后端头像地址为空或失效时，回退到本地通讯录默认头像。
    avatar.invalidateAvatarCache(target.photoFile);
    this.setData({
      [`listData[${index}].avatarUrl`]: avatar.DEFAULT_AVATAR
    });
  },

  scheduleAutoSearch(keyword) {
    const nextKeyword = normalizeString(keyword);
    if (
      this.data.hasLoaded &&
      nextKeyword === this.data.submittedKeyword &&
      this.data.activeSortKey === this._activeSortKey &&
      this.data.activeSortDirection === this._activeSortDirection
    ) {
      return;
    }

    this.clearSearchTimer();
    this._searchTimer = setTimeout(() => {
      this._searchTimer = null;
      this.loadDirectoryList({
        pageNo: 1,
        keyword: nextKeyword,
        sortBy: this.data.activeSortKey,
        sortDirection: this.data.activeSortDirection,
        silent: true
      });
    }, SEARCH_DEBOUNCE_MS);
  },

  clearSearchTimer() {
    if (this._searchTimer) {
      clearTimeout(this._searchTimer);
      this._searchTimer = null;
    }
  },

  cachePageState() {
    if (!this._directoryContext || !cache.isCurrent(this._directoryContext) || !this._directoryParams) return;
    // 只保存 UI 与原始查询引用；列表/权限保留各自的抓取时间。
    cache.set('directory.ui', {}, { keyword: this.data.keyword, params: this._directoryParams });
  },

  restorePageState(currentPageState) {
    const snapshot = currentPageState ? { status: 'fresh', value: currentPageState } : cache.peek('directory.ui', {});
    const savedParams = snapshot.value && snapshot.value.params;
    if (snapshot.status !== 'fresh' || !Array.isArray(savedParams) || !savedParams.length) return false;
    const firstParams = savedParams[0];
    if (!firstParams || !Number.isInteger(firstParams.pageSize) || firstParams.pageSize < 1
      || savedParams.some((params, index) => !params || params.pageNo !== index + 1
        || ['keyword', 'sortBy', 'sortDirection', 'pageSize'].some(key => params[key] !== firstParams[key]))) return false;
    const entries = savedParams.map(params => cache.peek('directory.list', params));
    if (entries.some(entry => entry.status !== 'fresh')) return false;
    this._directoryContext = cache.captureContext();
    this._directoryParams = savedParams;
    const params = this._directoryParams[this._directoryParams.length - 1];
    const last = entries[entries.length - 1].value;
    const rawList = entries.flatMap(entry => entry.value.list || []);
    const cards = rawList.map(normalizeDirectoryItem);
    this._activeKeyword = params.keyword;
    this._activeSortKey = params.sortBy;
    this._activeSortDirection = params.sortDirection;
    this.setData({ keyword: snapshot.value.keyword, submittedKeyword: params.keyword,
      activeSortKey: params.sortBy, activeSortDirection: params.sortDirection,
      listData: cards, pageNo: last.pageNo || params.pageNo, pageSize: params.pageSize,
      totalCount: last.totalCount, hasMore: !!last.hasMore, canViewDetail: !!last.canViewDetail,
      hasLoaded: true, isLoading: false, isLoadingMore: false,
      summaryText: buildSummaryText(last.totalCount, params.keyword, params.sortBy, params.sortDirection) });
    if (!this.getPagination().restore({ list: cards, pageNo: Number(last.pageNo) || params.pageNo,
      pageSize: params.pageSize, totalCount: Math.max(Number(last.totalCount) || 0, cards.length),
      hasMore: !!last.hasMore }, { keyword: params.keyword, sortBy: params.sortBy, sortDirection: params.sortDirection })) return false;
    const selection = this._requestSeq = (this._requestSeq || 0) + 1;
    Promise.all(cards.map(async card => ({ ...card, avatarUrl: await avatar.resolveAvatarUrl(card.avatarUrl) }))).then(listData => {
      if (!this._disposed && selection === this._requestSeq && entries.every(entry => cache.isCurrent(entry.token))) this.setData({ listData });
    });
    this.triggerContentEnter();
    return true;
  },

  getPagination() {
    if (!this._pagination) this._pagination = createPagination({
      pageSize: DEFAULT_PAGE_SIZE,
      fetchPage: (request) => this.fetchDirectoryPage(request),
      onChange: (state, event) => this.applyDirectoryPagination(state, event)
    });
    return this._pagination;
  },

  loadDirectoryList(options = {}) {
    this._requestSeq = (this._requestSeq || 0) + 1;
    if (options.append) return this.getPagination().loadMore();
    if (this._enterTimer) clearTimeout(this._enterTimer);
    return this.getPagination().reload({
      keyword: normalizeString(typeof options.keyword === 'string' ? options.keyword : this.data.submittedKeyword),
      sortBy: normalizeString(options.sortBy || this.data.activeSortKey || SORT_OPTIONS[0].key),
      sortDirection: normalizeSortDirection(options.sortDirection || this.data.activeSortDirection)
    }, { force: !!options.force, silent: !!options.silent });
  },

  retryList() { return this.getPagination().retry(); },

  async fetchDirectoryPage(request) {
    if (!(await auth.ensureEmployeeSession({ isCurrent: () => !this._disposed })) || this._disposed) {
      throw Object.assign(new Error('登录状态已变更'), { discarded: true });
    }
    const params = Object.assign({}, request.query, { pageNo: request.pageNo, pageSize: request.pageSize });
    const cached = await cache.getOrLoad('directory.list', params, async () => {
      const response = await requestQuickApplyApi(DIRECTORY_ENDPOINT, params);
      if (!response || response.success === false) {
        const error = new Error(response && response.msg || TEXTS.loadFailed);
        error.result = response;
        throw error;
      }
      return response.data || { list: [] };
    }, { force: !!request.meta.force });
    if (this._disposed || cached.status !== 'fresh' || !cache.isCurrent(cached.token)) {
      throw Object.assign(new Error('请求上下文已失效'), { discarded: true });
    }
    const data = cached.value;
    const list = await Promise.all((data.list || []).map(async (item, index) => {
      const card = normalizeDirectoryItem(item, request.loadedCount + index);
      card.avatarUrl = await avatar.resolveAvatarUrl(card.avatarUrl) || card.avatarUrl || avatar.DEFAULT_AVATAR;
      return card;
    }));
    if (this._disposed || !cache.isCurrent(cached.token)) throw Object.assign(new Error('请求上下文已失效'), { discarded: true });
    this._pageResponseMeta = this._pageResponseMeta || new Map();
    this._pageResponseMeta.set(JSON.stringify([request.query, request.pageNo]), { params, data, token: cached.token });
    const totalCount = Math.max(Number(data.totalCount) || 0, request.loadedCount + list.length);
    const pageNo = Number(data.pageNo) || request.pageNo;
    const pageSize = Number(data.pageSize) || request.pageSize;
    return { list, pageNo, pageSize, totalCount,
      hasMore: typeof data.hasMore === 'boolean' ? data.hasMore : pageNo * pageSize < totalCount };
  },

  applyDirectoryPagination(state, event) {
    // 换号的旧请求完全静默，避免连加载标志也回写到已失效页面。
    if (event.type === 'discarded') return;
    const patch = { isLoading: state.isLoading, isLoadingMore: state.isLoadingMore,
      hasListError: state.errorPhase === 'reload',
      listLoadState: !state.list.length || state.isLoading ? 'hidden' : state.isLoadingMore ? 'loading'
        : state.errorPhase === 'more' ? 'error' : !state.hasMore ? 'finished' : 'hidden' };
    if (event.type === 'start' || event.type === 'discarded') { this.setData(patch); return; }
    const query = event.query;
    Object.assign(patch, { listData: state.list, totalCount: state.totalCount, pageNo: state.pageNo,
      pageSize: state.pageSize, hasMore: state.hasMore, hasLoaded: state.hasLoaded,
      submittedKeyword: query.keyword, activeSortKey: query.sortBy, activeSortDirection: query.sortDirection,
      summaryText: buildSummaryText(state.totalCount, query.keyword, query.sortBy, query.sortDirection) });
    if (event.type === 'success') {
      const key = JSON.stringify([query, state.pageNo]);
      const response = this._pageResponseMeta.get(key);
      this._pageResponseMeta.delete(key);
      this._directoryContext = cache.captureContext();
      this._directoryParams = event.append ? (this._directoryParams || []).concat([response.params]) : [response.params];
      patch.canViewDetail = !!response.data.canViewDetail;
      this._activeKeyword = query.keyword;
      this._activeSortKey = query.sortBy;
      this._activeSortDirection = query.sortDirection;
    } else if (state.errorPhase === 'reload') {
      this._directoryParams = null;
      patch.canViewDetail = false;
    }
    this.setData(patch);
    if (event.type === 'success') this.cachePageState();
    if (!event.append) this.triggerContentEnter(event.isCurrent);
    if (event.type === 'error' && state.error && auth.isAuthFailure(state.error.result)) this.handleRequestFailure(state.error.result, TEXTS.loadFailed);
    if (event.type !== 'restore') wx.stopPullDownRefresh();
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

  onCardTap(e) {
    const login = normalizeString(e.currentTarget.dataset.login);
    if (!login) {
      return;
    }

    if (!this.data.canViewDetail) {
      wx.showToast({
        title: TEXTS.noPermission,
        icon: 'none'
      });
      return;
    }

    wx.navigateTo({
      url: `${DETAIL_PAGE}?login=${encodeURIComponent(login)}`
    });
  },

  goBack() {
    const pages = getCurrentPages();
    if (Array.isArray(pages) && pages.length > 1) {
      wx.navigateBack({ delta: 1 });
      return;
    }

    wx.reLaunch({ url: '/pages/Home/Home' });
  }
}, {"title":"Directory","customNavigation":true}));
