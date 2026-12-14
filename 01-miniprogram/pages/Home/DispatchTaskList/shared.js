const auth = require('../../../utils/auth');
const cache = require('../../../utils/cache/index');
const avatar = require('../../../utils/avatar');
const {
  DEFAULT_EMPTY_TEXT,
  formatFieldValue,
  getNavLayout,
  normalizeString,
  requestQuickApplyApi
} = require('../../Apply/quickapply/common');
const { createPagination } = require('../../../utils/pagination');

const ENTER_DELAY_MS = 80;
const SKELETON_ROWS = [0, 1, 2];
const HOME_PAGE = '/pages/Home/Home';

const DEFAULT_THEME = {
  ambientA: 'rgba(245, 158, 11, 0.10)',
  ambientB: 'rgba(249, 115, 22, 0.08)',
  ambientC: 'rgba(239, 68, 68, 0.06)',
  navArrow: '#EA580C',
  sectionCard: 'linear-gradient(135deg, rgba(245, 158, 11, 0.12) 0%, rgba(249, 115, 22, 0.08) 100%)',
  sectionShadow: 'rgba(245, 158, 11, 0.08)',
  sectionCountColor: '#C2410C',
  sectionCountShadow: 'rgba(245, 158, 11, 0.08)',
  accentGradients: [
    ['#F59E0B', '#FBBF24'],
    ['#F97316', '#FB923C'],
    ['#EF4444', '#F87171']
  ],
  pillStyles: [
    'background: rgba(245, 158, 11, 0.14); color: #B45309;',
    'background: rgba(249, 115, 22, 0.14); color: #C2410C;',
    'background: rgba(239, 68, 68, 0.14); color: #B91C1C;'
  ],
  cardBackground: 'linear-gradient(145deg, rgba(255, 255, 255, 0.92) 0%, rgba(255, 248, 240, 0.88) 100%)',
  cardShadow: 'rgba(245, 158, 11, 0.08)',
  skeletonAccent: 'rgba(253, 186, 116, 0.95)',
  skeletonLine: 'linear-gradient(90deg, rgba(255, 237, 213, 0.74) 0%, rgba(255, 255, 255, 0.96) 48%, rgba(255, 237, 213, 0.74) 100%)'
};

function createCardAccent(theme, index) {
  const pair = (theme.accentGradients || DEFAULT_THEME.accentGradients)[index % 3];
  return `background: linear-gradient(180deg, ${pair[0]} 0%, ${pair[1]} 100%);`;
}

function createPillStyle(theme, index) {
  const styles = theme.pillStyles || DEFAULT_THEME.pillStyles;
  return styles[index % styles.length];
}

function normalizeDispatchItem(item, index, theme, texts, batchIndex) {
  const rawBu = normalizeString(item.BU || item.bu);
  const rawModel = normalizeString(item.ApparatusModel || item.apparatusModel);
  // 设备行对齐旧 RealtimeEngneer 卡片：BU--设备型号
  const modelText = [rawBu, rawModel].filter(Boolean).join('--');
  const requesterBy = formatFieldValue(item.RequesterBy || item.requesterBy, texts.emptyValue);
  // 头像字段不能走 formatFieldValue：空值必须保持空串，否则会被当成可下载的地址
  const photoFile = normalizeString(item.PhotoFile || item.photoFile);
  const avatarUrl = photoFile ? avatar.normalizeAvatarUrl(photoFile) : '';
  // 入场动画按本批位置错峰（与 TravelList 同款公式）；配色轮换仍用跨页延续的 index
  const animationIndex = Number.isInteger(batchIndex) ? batchIndex : index;
  const depthIndex = animationIndex % 3;
  return {
    id: normalizeString(item.RefNo || item.refNo || `dispatch-${index + 1}`),
    refNo: formatFieldValue(item.RefNo || item.refNo, texts.emptyValue),
    depthIndex,
    animationDelay: 120 + animationIndex * 84 + depthIndex * 28,
    requesterBy,
    // 人员职务（HRPersonalInfoTable.职务，如"工程师"）；空值保持空串，由视图决定是否展示
    duty: normalizeString(item.Duty || item.duty),
    // 无档案头像时卡片以姓名首字作占位，不使用头像工具的默认占位图。
    avatarUrl: avatarUrl === avatar.DEFAULT_AVATAR ? '' : avatarUrl,
    requesterInitial: requesterBy === texts.emptyValue ? '?' : requesterBy.slice(0, 1),
    customerName: formatFieldValue(item.CustomerName || item.customerName, texts.emptyValue),
    apparatusModel: formatFieldValue(modelText, texts.emptyValue),
    // BU 与机型拆开展示（型号 + 类型标签），apparatusModel 保留原拼接串供字段式卡片使用
    modelType: formatFieldValue(rawBu, texts.emptyValue),
    modelName: formatFieldValue(rawModel, texts.emptyValue),
    troubleDescription: formatFieldValue(item.TroubleDescription || item.troubleDescription, texts.emptyValue),
    failureDateText: formatFieldValue(item.FailureDateText || item.failureDateText, texts.emptyValue),
    secondaryDateText: formatFieldValue(
      item.SecondaryDateText || item.secondaryDateText || item.TravelDateText || item.travelDateText,
      texts.emptyValue
    ),
    accentStyle: createCardAccent(theme, index),
    pillStyle: createPillStyle(theme, index)
  };
}

function buildThemeStyle(theme) {
  return [
    `--dispatch-ambient-a:${theme.ambientA};`,
    `--dispatch-ambient-b:${theme.ambientB};`,
    `--dispatch-ambient-c:${theme.ambientC};`,
    `--dispatch-nav-arrow:${theme.navArrow};`,
    `--dispatch-section-card:${theme.sectionCard};`,
    `--dispatch-section-shadow:${theme.sectionShadow};`,
    `--dispatch-section-count-color:${theme.sectionCountColor};`,
    `--dispatch-section-count-shadow:${theme.sectionCountShadow};`,
    `--dispatch-card-background:${theme.cardBackground};`,
    `--dispatch-card-shadow:${theme.cardShadow};`,
    `--dispatch-skeleton-accent:${theme.skeletonAccent};`,
    `--dispatch-skeleton-line:${theme.skeletonLine};`
  ].join('');
}

function createDispatchTaskPage(options) {
  const endpoint = options.endpoint;
  const detailPage = normalizeString(options.detailPage);
  const texts = Object.assign({
    pageTitle: '',
    sectionTitle: '',
    countPrefix: '共',
    countSuffix: '',
    emptyTitle: '',
    emptySubtitle: '请稍后下拉刷新重新加载',
    loadFailed: '加载列表失败',
    bindRequired: '请先绑定员工账号',
    requestFailed: '请求失败',
    customerLabel: '用户',
    modelLabel: '设备',
    troubleLabel: '故障',
    failureDateLabel: '故障日期',
    secondaryDateLabel: '',
    emptyValue: DEFAULT_EMPTY_TEXT,
    clickHint: '详情功能待补充',
    loadingMore: '加载中...',
    noMore: '没有更多了',
    retryHint: '加载失败，请重试',
    retryRefresh: '重试刷新',
    retrying: '正在加载'
  }, options.texts || {});
  const theme = Object.assign({}, DEFAULT_THEME, options.theme || {});

  return {
    data: {
      texts,
      skeletonRows: SKELETON_ROWS,
      pageStyleVars: buildThemeStyle(theme),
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
      totalCount: 0,
      listData: []
    },

    onLoad() {
      this.syncNavLayout();
      this.loadList();
    },

    onShow() {
      this.syncNavLayout();
    },

    onPullDownRefresh() {
      this.loadList();
    },

    onUnload() {
      this._disposed = true;
      if (this._enterTimer) {
        clearTimeout(this._enterTimer);
        this._enterTimer = null;
      }
      if (this._pagination) {
        this._pagination.dispose();
        this._pagination = null;
      }
    },

    onReachBottom() {
      // 触底追加下一页；重复触底与加载互斥由分页工具处理
      this.loadList({ append: true });
    },

    syncNavLayout() {
      const navLayout = getNavLayout();
      const nextData = {};
      [
        'topNavShellStyle',
        'topNavRowStyle',
        'topNavSideStyle',
        'topNavTitleWrapStyle',
        'topNavPlaceholderStyle'
      ].forEach((key) => {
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

    getDispatchPagination() {
      if (!this._pagination) {
        this._pagination = createPagination({
          pageSize: 20,
          fetchPage: (request) => this.fetchDispatchPage(request),
          onChange: (state, event) => this.applyDispatchPagination(state, event)
        });
      }
      return this._pagination;
    },

    loadList(options = {}) {
      const pagination = this.getDispatchPagination();
      // 追加只使用分页实例保存的查询快照；首屏与下拉刷新走 reload
      if (options.append) return pagination.loadMore();
      return pagination.reload({}, { silent: !!options.silent });
    },

    retryList() {
      if (this.data.isLoading || this.data.isLoadingMore) return;
      return this.getDispatchPagination().retry();
    },

    async fetchDispatchPage({ pageNo, pageSize, loadedCount }) {
      const viewToken = cache.captureContext();
      const result = await requestQuickApplyApi(endpoint, { pageNo, pageSize });
      if (!result || result.success === false) {
        const error = new Error((result && result.msg) || texts.loadFailed);
        error.result = result;
        throw error;
      }
      const data = result.data || {};
      const rawList = Array.isArray(data.list) ? data.list : [];
      // 追加页的全局序号延续已加载数量，卡片配色轮换与上一页衔接；末位传本批序号供入场动画错峰
      const list = rawList.map((item, index) => normalizeDispatchItem(item, loadedCount + index, theme, texts, index));
      // 共用头像文件池；下载失败仍保留远程地址，完成后由下方视图凭据检查决定是否提交。
      const items = await Promise.all(list.map(async (card) => {
        if (!card.avatarUrl) return card;
        card.avatarUrl = await avatar.resolveAvatarUrl(card.avatarUrl) || card.avatarUrl;
        return card;
      }));
      // 账号切换/会话轮换会让在途结果作废，抛 discarded 交分页工具收尾（不弹业务错误）。
      if (!cache.isCurrent(viewToken)) {
        const staleError = new Error('请求上下文已失效');
        staleError.discarded = true;
        throw staleError;
      }
      const totalCount = Number(data.totalCount) >= 0 ? Number(data.totalCount) : loadedCount + items.length;
      const safeTotalCount = Math.max(totalCount, loadedCount + items.length);
      const responsePageNo = Number(data.pageNo) || pageNo;
      const responsePageSize = Number(data.pageSize) || pageSize;
      return {
        list: items,
        totalCount: safeTotalCount,
        pageNo: responsePageNo,
        pageSize: responsePageSize,
        hasMore: typeof data.hasMore === 'boolean' ? data.hasMore : responsePageNo * responsePageSize < safeTotalCount
      };
    },

    applyDispatchPagination(state, event) {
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
        // 新查询使上一轮入场动画失效，等待新结果提交
        if (this._enterTimer) {
          clearTimeout(this._enterTimer);
          this._enterTimer = null;
        }
        this.setData(loadingData);
        return;
      }
      if (event.type === 'discarded') {
        this.setData(loadingData);
        wx.stopPullDownRefresh();
        return;
      }
      const nextData = Object.assign({}, loadingData, {
        listData: state.list,
        totalCount: state.totalCount,
        hasLoaded: state.hasLoaded
      });
      this.setData(nextData);
      if (!event.append) {
        // 追加不重播卡片入场动画
        this.triggerContentEnter();
      }
      if (event.type === 'error') {
        const result = state.error && state.error.result;
        if (result && (result.resultType === 'session_invalid' || result.resultType === 'bind_required')) {
          this.handleRequestFailure(result, texts.loadFailed);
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

    onCardTap(event) {
      const index = Number(event.currentTarget.dataset.index);
      const item = this.data.listData[index];
      if (!item) {
        return;
      }

      const refNo = normalizeString(item.refNo);
      if (detailPage && refNo && refNo !== texts.emptyValue) {
        wx.navigateTo({
          url: `${detailPage}?refNo=${encodeURIComponent(refNo)}`
        });
        return;
      }

      wx.showToast({
        title: `${texts.clickHint}\uff1a${item.refNo}`,
        icon: 'none'
      });
    },

    onAvatarError(event) {
      if (this._disposed) return;
      const index = Number(event.currentTarget.dataset.index);
      const item = this.data.listData[index];
      if (!item || item.avatarUrl !== event.currentTarget.dataset.src) {
        return;
      }

      // 仅回退当前图片，避免刷新前旧图片的失败事件清掉新头像。
      this.setData({ ['listData[' + index + '].avatarUrl']: '' });
    },

    goBack() {
      const pages = getCurrentPages();
      if (Array.isArray(pages) && pages.length > 1) {
        wx.navigateBack({ delta: 1 });
        return;
      }

      wx.reLaunch({ url: HOME_PAGE });
    }
  };
}

module.exports = {
  createDispatchTaskPage
};
