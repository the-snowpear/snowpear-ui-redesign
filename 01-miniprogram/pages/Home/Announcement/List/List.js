const cache = require('../../../../utils/cache/index');
const { createPagination } = require('../../../../utils/pagination');
const {
  ENDPOINTS,
  normalizeString,
  getNavLayout,
  request,
  getResultMessage,
  isTrue
} = require('../common');

const PAGE_SIZE = 20;
const DETAIL_PAGE = '/pages/Home/Announcement/Detail/Detail';
const PUBLISH_PAGE = '/pages/Home/Announcement/Publish/Publish';
const SKELETON_ROWS = [0, 1, 2];

const READ_STATUS_OPTIONS = [
  { value: 'unread', label: '未阅' },
  { value: 'read', label: '已阅' },
  { value: 'all', label: '全部' }
];

function normalizeListItem(raw, index) {
  const item = raw || {};
  const type = normalizeString(item.Type || item.type) || '信息';
  const contents = normalizeString(item.Contents || item.contents);
  const isRead = isTrue(item.IsRead !== undefined ? item.IsRead : item.isRead);
  const recipientCount = Number(item.RecipientCount || item.recipientCount) || 0;
  const readCount = Number(item.ReadCount || item.readCount) || 0;
  const tones = { 公告: 'blue', 提醒: 'amber', 私信: 'teal' };

  const senderName = normalizeString(item.SenderName || item.senderName) || '--';
  return {
    id: normalizeString(item.Id || item.id || `announcement-${index}`),
    title: normalizeString(item.Title || item.title) || '未命名信息',
    contents,
    contentsPreview: contents.length > 92 ? `${contents.slice(0, 92)}…` : contents,
    type,
    tone: tones[type] || 'blue',
    noticeType: normalizeString(item.NoticeType || item.noticeType) || 'No',
    senderName,
    senderInitial: senderName.slice(0, 1),
    senderLogin: normalizeString(item.SenderLogin || item.senderLogin),
    createdAtText: normalizeString(item.CreatedAtText || item.createdAtText) || '--',
    readTimeText: normalizeString(item.ReadTimeText || item.readTimeText),
    isRead,
    readStateText: isRead ? '已阅' : '未阅',
    recipientCount,
    readCount,
    progressText: recipientCount > 0 ? `${readCount}/${recipientCount} 已读` : '接收状态待同步'
  };
}

function flattenWorkers(groups) {
  const workers = [];
  (groups || []).forEach((group) => {
    (group.Workers || group.workers || []).forEach((worker) => {
      const login = normalizeString(worker.Login || worker.login);
      const name = normalizeString(worker.Name || worker.name) || login;
      if (login) workers.push({ value: login, label: name });
    });
  });
  return [{ value: 'All', label: '全部接收人' }].concat(workers);
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../../utils/page-auth');

Page(withPageAuth({
  data: {
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    skeletonRows: SKELETON_ROWS,
    isEntered: false,
    isLoading: false,
    isLoadingMore: false,
    hasLoaded: false,
    hasListError: false,
    listLoadState: 'hidden',
    filterExpanded: false,
    canPublish: false,
    list: [],
    totalCount: 0,
    pageNo: 1,
    hasMore: false,
    typeOptions: [{ value: 'All', label: '全部类别' }],
    typeIndex: 0,
    readStatusOptions: READ_STATUS_OPTIONS,
    readStatusIndex: 0,
    recipientOptions: [{ value: 'All', label: '全部接收人' }],
    recipientIndex: 0,
    filters: {
      keyword: '',
      title: '',
      contents: '',
      dateFrom: '',
      dateTo: ''
    },
    resultSummary: '查看发给我的未读信息'
  },

  onLoad() {
    this.syncNavLayout();
    this.loadInitialData();
  },

  onShow() {
    this.syncNavLayout();
    cache.consumeLegacyRefreshKeys();
    if (cache.hasTagChanged('announcements', this._refreshTagVersion)) {
      this._refreshTagVersion = cache.getTagVersion('announcements');
      this.loadList({ reset: true, useApplied: true });
    }
  },

  onPullDownRefresh() {
    return this.loadList({ reset: true, stopRefresh: true, useApplied: true });
  },

  onReachBottom() {
    if (this.data.hasMore && !this.data.isLoading && !this.data.isLoadingMore) {
      this.loadList({ reset: false });
    }
  },

  onUnload() {
    this._disposed = true;
    if (this._pagination) this._pagination.dispose();
    if (this._enterTimer) clearTimeout(this._enterTimer);
  },

  goBack() {
    wx.navigateBack({
      delta: 1,
      fail: () => wx.reLaunch({ url: '/pages/Home/Home' })
    });
  },

  syncNavLayout() {
    this.setData(getNavLayout());
  },

  async loadInitialData() {
    this.setData({ isLoading: true });
    try {
      const result = await request(ENDPOINTS.options, {});
      if (!result.success) throw new Error(getResultMessage(result, '加载筛选条件失败'));
      if (this._disposed) return;
      const data = result.data || {};
      const types = (data.Types || data.types || []).map((type) => ({
        value: normalizeString(type),
        label: normalizeString(type)
      })).filter((item) => item.value);
      this.setData({
        canPublish: isTrue(data.CanPublish !== undefined ? data.CanPublish : data.canPublish),
        typeOptions: [{ value: 'All', label: '全部类别' }].concat(types),
        recipientOptions: flattenWorkers(data.WorkerGroups || data.workerGroups)
      });
    } catch (error) {
      if (this._disposed || error.discarded) return;
      wx.showToast({ title: (error && error.message) || '加载筛选条件失败', icon: 'none' });
    } finally {
      if (!this._disposed) this.setData({ isLoading: false });
    }
    await this.loadList({ reset: true });
  },

  buildFilters() {
    const typeOption = this.data.typeOptions[this.data.typeIndex] || {};
    const statusOption = this.data.readStatusOptions[this.data.readStatusIndex] || READ_STATUS_OPTIONS[0];
    const recipientOption = this.data.recipientOptions[this.data.recipientIndex] || {};
    const filters = this.data.filters || {};
    return {
      keyword: normalizeString(filters.keyword),
      type: typeOption.value || 'All',
      readStatus: statusOption.value || 'unread',
      title: normalizeString(filters.title),
      contents: normalizeString(filters.contents),
      recipientLogin: recipientOption.value || 'All',
      dateFrom: normalizeString(filters.dateFrom),
      dateTo: normalizeString(filters.dateTo)
    };
  },

  getPagination() {
    if (!this._pagination) {
      this._pagination = createPagination({
        pageSize: PAGE_SIZE,
        fetchPage: (request) => this.fetchListPage(request),
        onChange: (state, event) => this.applyPagination(state, event)
      });
    }
    return this._pagination;
  },

  loadList(options = {}) {
    if (options.reset === false) return this.getPagination().loadMore();
    if (this._enterTimer) clearTimeout(this._enterTimer);
    const query = options.useApplied && this._appliedQuery ? this._appliedQuery : {
      filters: this.buildFilters(),
      statusLabel: (this.data.readStatusOptions[this.data.readStatusIndex] || READ_STATUS_OPTIONS[0]).label,
      typeLabel: (this.data.typeOptions[this.data.typeIndex] || { label: '全部类别' }).label
    };
    this._appliedQuery = JSON.parse(JSON.stringify(query));
    return this.getPagination().reload(query, { stopRefresh: !!options.stopRefresh });
  },

  retryList() {
    return this.getPagination().retry();
  },

  async fetchListPage({ query, pageNo, pageSize, loadedCount }) {
    const result = await request(ENDPOINTS.list, { filters: query.filters, pageNo, pageSize });
    if (!result.success) throw new Error(getResultMessage(result, '加载公告通知失败'));
    const data = result.data || {};
    const list = (data.List || data.list || []).map((item, index) => normalizeListItem(item, loadedCount + index));
    const totalCount = Math.max(Number(data.TotalCount || data.totalCount) || 0, loadedCount + list.length);
    // 响应附加信息按查询与页码隔离，旧查询不得改变发布权限与结果提示。
    this._responseMeta = this._responseMeta || new Map();
    this._responseMeta.set(JSON.stringify([query, pageNo]), data);
    return { list, pageNo, pageSize, totalCount,
      hasMore: isTrue(data.HasMore !== undefined ? data.HasMore : data.hasMore) };
  },

  applyPagination(state, event) {
    const listLoadState = !state.list.length || state.isLoading ? 'hidden'
      : state.isLoadingMore ? 'loading' : state.errorPhase === 'more' ? 'error'
        : !state.hasMore ? 'finished' : 'hidden';
    const patch = { isLoading: state.isLoading, isLoadingMore: state.isLoadingMore,
      hasListError: state.errorPhase === 'reload', listLoadState };
    if (event.type === 'start' || event.type === 'discarded') {
      this.setData(patch);
      return;
    }
    Object.assign(patch, { list: state.list, totalCount: state.totalCount, pageNo: state.pageNo,
      hasMore: state.hasMore, hasLoaded: state.hasLoaded,
      resultSummary: `${event.query.statusLabel} · ${event.query.typeLabel} · 共 ${state.totalCount} 条` });
    if (event.type === 'success') {
      const key = JSON.stringify([event.query, state.pageNo]);
      const data = this._responseMeta.get(key) || {};
      this._responseMeta.delete(key);
      patch.canPublish = isTrue(data.CanPublish !== undefined ? data.CanPublish : data.canPublish);
      if (isTrue(data.WarnMany !== undefined ? data.WarnMany : data.warnMany) && !this._warnedMany) {
        this._warnedMany = true;
        wx.showToast({ title: '结果超过 100 条，建议增加筛选条件', icon: 'none' });
      }
    }
    this.setData(patch);
    if (!event.append) this.triggerEnter(event.isCurrent);
    if (event.meta.stopRefresh) wx.stopPullDownRefresh();
  },

  triggerEnter(isCurrent = () => !this._disposed) {
    if (this._enterTimer) clearTimeout(this._enterTimer);
    this.setData({ isEntered: false });
    this._enterTimer = setTimeout(() => {
      this._enterTimer = null;
      if (isCurrent()) this.setData({ isEntered: true });
    }, 40);
  },

  toggleFilter() {
    this.setData({ filterExpanded: !this.data.filterExpanded });
  },

  onFilterInput(e) {
    const key = normalizeString(e.currentTarget.dataset.key);
    if (!key) return;
    this.setData({ [`filters.${key}`]: e.detail.value });
  },

  onKeywordConfirm() {
    this.loadList({ reset: true });
  },

  onTypeChange(e) {
    this.setData({ typeIndex: Number(e.detail.value) || 0 });
  },

  onReadStatusChange(e) {
    this.setData({ readStatusIndex: Number(e.detail.value) || 0 });
  },

  onRecipientChange(e) {
    this.setData({ recipientIndex: Number(e.detail.value) || 0 });
  },

  onDateChange(e) {
    const key = normalizeString(e.currentTarget.dataset.key);
    if (!key) return;
    this.setData({ [`filters.${key}`]: e.detail.value });
  },

  resetFilters() {
    this._warnedMany = false;
    this.setData({
      typeIndex: 0,
      readStatusIndex: 0,
      recipientIndex: 0,
      filters: { keyword: '', title: '', contents: '', dateFrom: '', dateTo: '' }
    }, () => this.loadList({ reset: true }));
  },

  applyFilters() {
    this._warnedMany = false;
    this.setData({ filterExpanded: false }, () => this.loadList({ reset: true }));
  },

  openDetail(e) {
    const id = normalizeString(e.currentTarget.dataset.id);
    if (!id) return;
    wx.navigateTo({ url: `${DETAIL_PAGE}?id=${encodeURIComponent(id)}` });
  },

  openPublish() {
    if (!this.data.canPublish) {
      wx.showToast({ title: '只有经理权限人员可以发布', icon: 'none' });
      return;
    }
    wx.navigateTo({ url: PUBLISH_PAGE });
  }
}, {"title":"公告通知","customNavigation":true}));
