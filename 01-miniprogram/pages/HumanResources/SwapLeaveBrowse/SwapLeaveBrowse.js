const cache = require('../../../utils/cache/index');
const pageCache = require('../../../utils/page-cache');
const auth = require('../../../utils/auth');
const avatar = require('../../../utils/avatar');
const createPagination = require('../../../utils/pagination').createPagination;

var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

const HOME_PAGE = '/pages/Home/Home';
const PANEL_MS = 320;
const MODE_HIDE_MS = 260;
const MODE_SHOW_MS = 420;
const MODE_FACE_ANIM_MS = 520;
const INITIAL_SEARCH_OPEN_DELAY_MS = 420;
const DEFAULT_PAGE_SIZE = 50;
const PANEL_TRANSITION = 'transform 320ms cubic-bezier(0.22,0.61,0.36,1)';
// 对齐 LeaveApplyBrowse：抽屉滑入后再触发内容浮入
const POPUP_CONTENT_ENTER_DELAY_MS = 220;

const ENDPOINTS = {
  list: '/api/HumanResources/GetSwapLeaveBrowseList',
  options: '/api/HumanResources/GetSwapLeaveBrowseOptions',
  dateInfo: '/api/HumanResources/GetSwapLeaveDateInfo',
  refNo: '/api/HumanResources/GetSwapLeaveRefNoOptions',
  batch: '/api/HumanResources/SaveSwapLeaveBatch',
  update: '/api/HumanResources/UpdateSwapLeave'
};

const TEXTS = {
  pageTitle: '换休查询',
  sectionTitle: '换休记录查询',
  searchTitle: '条件搜索',
  keywordLabel: '关键字',
  keywordPlaceholder: '搜索姓名、登录名、部门、区域、RefNo、理由或备注',
  countPrefix: '共 ',
  countSuffix: ' 条记录',
  emptyTitle: '暂无换休记录',
  emptySubtitle: '可以调整搜索条件后重新查询',
  resetBtn: '重置条件',
  submitBtn: '开始查询',
  loadingMore: '加载中…',
  noMoreData: '没有更多了',
  loadListFailed: '加载换休列表失败',
  retryHint: '请检查网络后重试',
  retryAction: '重试刷新'
};

const USED_LOG_PAGE = '/pages/HumanResources/SwapLeaveBrowse/SwapLeaveBrowse';

const STATUS_OPTIONS = [
  { value: 'normal', label: '正常' },
  { value: 'cancel', label: '撤销' }
];

// 旧页横条色 → 列表卡片左侧竖条渐变（详情 hero 不再使用彩条）
const REASON_ACCENTS = {
  '法定节假日': {
    bar: 'background:linear-gradient(180deg,#EF4444,#F87171);',
    text: 'color:#DC2626;'
  },
  '调休': {
    bar: 'background:linear-gradient(180deg,#3B82F6,#60A5FA);',
    text: 'color:#2563EB;'
  },
  '周末': {
    bar: 'background:linear-gradient(180deg,#22C55E,#4ADE80);',
    text: 'color:#16A34A;'
  },
  '其它': {
    bar: 'background:linear-gradient(180deg,#F97316,#FB923C);',
    text: 'color:#EA580C;'
  },
  '已调休': {
    bar: 'background:linear-gradient(180deg,#92400E,#B45309);',
    text: 'color:#92400E;'
  }
};
const DEFAULT_ACCENT = {
  bar: 'background:linear-gradient(180deg,#94A3B8,#CBD5E1);',
  text: 'color:#64748B;'
};

function str(value) {
  return value === null || value === undefined ? '' : String(value).trim();
}

function num(value) {
  const n = Number(value === null || value === undefined || value === '' ? 0 : value);
  return Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
}

function defaultSearch() {
  return {
    scopeMode: 'myarea',
    scopeValue: '',
    personMode: 'name',
    personValue: '',
    annual: String(new Date().getFullYear()),
    dateFrom: '',
    dateTo: '',
    keyword: ''
  };
}

function emptyForm() {
  return {
    id: '',
    login: '',
    workerName: '',
    swapDate: '',
    swapDays: '',
    reason: '',
    refNo: '',
    status: 'normal',
    statusLabel: '正常',
    dateType: '',
    dateTypeText: '',
    reasonRequired: false,
    reasonReadonly: true,
    reasonLabel: '换休理由',
    originalSwapDays: '',
    originalReason: '',
    originalRefNo: '',
    originalStatus: 'normal',
    remarks: ''
  };
}

function reasonAccent(reason) {
  return REASON_ACCENTS[str(reason)] || DEFAULT_ACCENT;
}

function statusLabelOf(status) {
  const s = str(status) || 'normal';
  return s === 'cancel' ? '撤销' : '正常';
}

function formFromSelected(item) {
  if (!item) return emptyForm();
  const status = str(item.status) || 'normal';
  return {
    id: str(item.id),
    login: str(item.login),
    workerName: str(item.nameText || item.name),
    swapDate: str(item.swapDateText || item.swapDate),
    swapDays: str(item.swapDaysText != null ? item.swapDaysText : item.swapDays),
    reason: str(item.reasonText || item.reason),
    refNo: str(item.refNo) === 'select' ? '' : str(item.refNo),
    status: status === 'cancel' ? 'cancel' : 'normal',
    statusLabel: statusLabelOf(status),
    dateType: '',
    dateTypeText: str(item.reasonText || item.reason),
    reasonRequired: false,
    reasonReadonly: false,
    reasonLabel: '换休理由',
    originalSwapDate: str(item.swapDateText || item.swapDate),
    originalSwapDays: str(item.swapDaysText != null ? item.swapDaysText : item.swapDays),
    originalReason: str(item.reasonText || item.reason),
    originalRefNo: str(item.refNo) === 'select' ? '' : str(item.refNo),
    originalStatus: status === 'cancel' ? 'cancel' : 'normal',
    remarks: item.remarks == null ? '' : String(item.remarks)
  };
}

function buildDetailChrome(mode, selected, form) {
  if (mode === 'add') {
    return { detailTitle: '新增换休', detailSubtitle: '选择员工与日期，加入列表后保存' };
  }
  if (mode === 'edit') {
    const name = str((form && form.workerName) || (selected && selected.nameText) || '');
    const date = str((form && form.swapDate) || (selected && selected.swapDateText) || '');
    return {
      detailTitle: '编辑换休',
      detailSubtitle: name && date ? name + ' · ' + date : (name || date || '')
    };
  }
  return { detailTitle: '换休详情', detailSubtitle: '' };
}

function findOptionIndex(list, value) {
  const target = str(value);
  if (!target) return 0;
  const idx = (list || []).indexOf(target);
  return idx >= 0 ? idx : 0;
}

function buildScopeValueOptions(scopeMode, areaOptions, departmentOptions) {
  return scopeMode === 'department' ? (departmentOptions || ['All']) : (areaOptions || ['All']);
}

function buildSearchIndexes(form, areaOptions, departmentOptions, annualOptions) {
  const scopeValueOptions = buildScopeValueOptions(form.scopeMode, areaOptions, departmentOptions);
  return {
    scopeModeIndex: form.scopeMode === 'department' ? 1 : 0,
    personModeIndex: form.personMode === 'login' ? 1 : 0,
    scopeValueOptions: scopeValueOptions,
    scopeValueIndex: findOptionIndex(scopeValueOptions, form.scopeValue),
    annualIndex: findOptionIndex(annualOptions, form.annual)
  };
}

function navLayout() {
  const system = wx.getSystemInfoSync();
  const status = system.statusBarHeight || 20;
  const menu = wx.getMenuButtonBoundingClientRect ? wx.getMenuButtonBoundingClientRect() : {};
  const top = menu.top || status + 6;
  const height = menu.height || 32;
  const gap = menu.right ? system.windowWidth - menu.right : 10;
  const side = Math.max(44, gap + (menu.width || 87));
  const row = Math.max(44, height + (top - status) * 2);
  return {
    topNavShellStyle: 'padding-top:' + status + 'px;height:' + (status + row) + 'px;',
    topNavRowStyle: 'height:' + row + 'px;padding:0 ' + Math.max(12, gap) + 'px;',
    topNavSideStyle: 'width:' + side + 'px;',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: 'height:' + (status + row) + 'px;'
  };
}

function panelStyle(offset, transition) {
  const y = typeof offset === 'number' ? Math.max(0, offset) + 'px' : offset;
  return 'transform:translate3d(0,' + (y || '0') + ',0);transition:' + (transition || 'none') + ';';
}

function backdropStyle(progress) {
  const p = Math.max(0, Math.min(1, Number(progress) || 0));
  return 'background:rgba(15,23,42,' + (0.32 * p).toFixed(3) + ');backdrop-filter:blur(' + (10 * p).toFixed(2) + 'rpx);';
}

function request(path, payload) {
  const requestToken = cache.captureContext();
  const app = getApp();
  const base = (app.globalData && app.globalData.apiBaseUrl) || wx.getStorageSync('domainName') || '';
  const sessionId = auth.getSessionId();
  if (!sessionId) return Promise.reject(new Error('登录状态已失效，请重新登录'));
  return new Promise(function(resolve, reject) {
    wx.request({
      url: base + path,
      method: 'POST',
      data: Object.assign({ sessionId: sessionId }, payload || {}),
      success: function(res) {
        if (!cache.isCurrent(requestToken)) { const e = new Error('请求上下文已失效'); e.discarded = true; reject(e); return; }
        const body = res.data || {};
        if (body.success) resolve(body.data || {});
        else {
          if (body.resultType === 'session_invalid') auth.clearSession();
          reject(new Error(body.message || body.msg || '请求失败'));
        }
      },
      fail: function() { reject(new Error('网络连接失败，请稍后重试')); }
    });
  });
}

/** yyyy-MM-dd + 整天数偏移 → yyyy-MM-dd；非法日期返回空串 */
function addCalendarDays(ymd, offsetDays) {
  const raw = str(ymd);
  if (!raw || !/^\d{4}-\d{2}-\d{2}$/.test(raw)) return '';
  const d = new Date(raw.replace(/-/g, '/') + ' 00:00:00');
  if (isNaN(d.getTime())) return '';
  d.setDate(d.getDate() + (Number(offsetDays) || 0));
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return y + '-' + m + '-' + day;
}

/**
 * 卡片右上日期展示：1 天（含）只显示单日；>1 天显示起止范围（含首尾，如 3 天 = start ~ start+2）。
 * 超出一天一律全写 yyyy-MM-dd~yyyy-MM-dd，不做紧凑缩写。
 */
function buildSwapDateDisplayText(swapDate, swapDays) {
  const start = str(swapDate);
  if (!start) return '—';
  const daysNum = Number(swapDays);
  if (!Number.isFinite(daysNum) || !(daysNum > 1)) return start;
  const span = Math.max(1, Math.ceil(daysNum)) - 1;
  const end = addCalendarDays(start, span);
  if (!end || end === start) return start;
  return start + '~' + end;
}

function mapCard(item, index) {
  const reason = str(item.reason);
  const accent = reasonAccent(reason);
  const refNo = str(item.refNo);
  const swapDate = str(item.swapDate);
  const swapDaysText = num(item.swapDays);
  const avatarUrl = avatar.normalizeAvatarUrl(item.photoFile || item.PhotoFile || '') || avatar.DEFAULT_AVATAR;
  return Object.assign({}, item, {
    id: str(item.id) || (str(item.login) + '-' + swapDate + '-' + index),
    nameText: str(item.name) || str(item.login) || '未命名员工',
    departmentText: str(item.department) || '—',
    myAreaText: str(item.myArea) || '—',
    swapDaysText: swapDaysText,
    swapDateText: swapDate || '—',
    // 右上「天数」下方：单日或范围
    swapDateDisplayText: buildSwapDateDisplayText(swapDate, item.swapDays != null ? item.swapDays : swapDaysText),
    reasonText: reason || '—',
    refNoText: !refNo || refNo === 'select' ? '—' : refNo,
    recoderText: str(item.recoder) || '—',
    recodeDateText: str(item.recodeDate) || '—',
    remarksText: str(item.remarks),
    statusText: statusLabelOf(item.status),
    avatarUrl: avatarUrl,
    accentStyle: accent.bar,
    reasonColorStyle: accent.text,
    cardSurfaceStyle: 'background:linear-gradient(145deg,rgba(255,255,255,0.96) 0%,rgba(248,250,252,0.94) 100%);border:1rpx solid rgba(226,232,240,0.92);box-shadow:inset 0 1rpx 0 rgba(255,255,255,0.9),0 12rpx 28rpx rgba(148,163,184,0.08);'
  });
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
    isEntered: false,
    isLoading: true,
    hasLoaded: false,
    hasListError: false,
    listLoadState: 'hidden',
    listData: [],
    totalCount: 0,
    canManage: false,
    optionsLoaded: false,
    areaOptions: ['All'],
    departmentOptions: ['All'],
    scopeValueOptions: ['All'],
    workerOptions: [{ name: '请选择', login: '', department: '' }],
    annualOptions: ['All'],
    scopeModeIndex: 0,
    personModeIndex: 0,
    scopeValueIndex: 0,
    annualIndex: 0,
    scopeFaceAText: '区域',
    scopeFaceBText: '部门',
    scopeFaceAClass: 'is-show',
    scopeFaceBClass: 'is-hide',
    scopePrefixWide: false,
    scopePrefixBump: false,
    personFaceAText: '姓名',
    personFaceBText: '登录名',
    personFaceAClass: 'is-show',
    personFaceBClass: 'is-hide',
    personPrefixWide: false,
    personPrefixBump: false,
    pageNo: 1,
    hasMore: false,
    isLoadingMore: false,
    searchForm: defaultSearch(),
    appliedSearchForm: defaultSearch(),
    searchVisible: false,
    searchEntered: false,
    searchPanelStyle: panelStyle('100%', PANEL_TRANSITION),
    searchBackdropStyle: backdropStyle(0),
    detailVisible: false,
    detailEntered: false,
    detailPanelStyle: panelStyle('100%', PANEL_TRANSITION),
    detailBackdropStyle: backdropStyle(0),
    detailMode: 'view',
    contentPhase: 'shown',
    isPopupContentEntered: false,
    detailTitle: '换休详情',
    detailSubtitle: '',
    detailScrollTop: 0,
    selected: null,
    form: emptyForm(),
    formMemo: '',
    draftList: [],
    refNoOptions: ['请选择'],
    refNoIndex: 0,
    statusOptions: STATUS_OPTIONS,
    statusIndex: 0,
    isSaving: false,
    isResolvingDate: false,
    authState: 'checking',
    authMessage: ''
  },

  onLoad: function() {
    this._pageScrollTop = 0;
    this._draftSeq = 0;
    this._pageReady = false;
    this.syncNavLayout();
    this.prepareInitialSearchDialog();
    this.ensureReady();
  },
  onReady: function() {
    this._pageReady = true;
    this.openInitialSearchDialog();
  },
  onShow: function() {
    this.syncNavLayout();
    if (this._initialized) this.ensureReady();
  },
  onPullDownRefresh: function() { this.loadList(); },
  onReachBottom: function() {
    if (this.data.searchVisible || this.data.detailVisible) return;
    this.getListPagination().loadMore().catch(function() {});
  },
  onPageScroll: function(e) {
    if (!this.data.searchVisible && !this.data.detailVisible) {
      this._pageScrollTop = Math.max(0, Number(e.scrollTop) || 0);
    }
  },
  onUnload: function() { this._disposed = true;
    if (this._pagination) { this._pagination.dispose(); this._pagination = null; }
    clearTimeout(this._enterTimer);
    clearTimeout(this._panelTimer);
    clearTimeout(this._initialSearchTimer);
    clearTimeout(this._modeTimer);
    clearTimeout(this._modeShowTimer);
    clearTimeout(this._scopeFaceTimer);
    clearTimeout(this._personFaceTimer);
    clearTimeout(this._scopeBumpTimer);
    clearTimeout(this._personBumpTimer);
  },

  ensureReady: async function(force) {
    if (this._entryTask) return this._entryTask;
    const self = this;
    this._entryTask = (async function() {
      const allowed = await auth.ensureAuthorizedPage({
        route: self.route,
        force: !!force,
        isCurrent: function() { return !self._disposed; },
        onStateChange: function(state) {
          self.setData({ authState: state.status, authMessage: state.msg || '' });
        }
      });
      if (!allowed || self._disposed) return false;
      if (!self._initialized) {
        self._initialized = true;
        self.saveUsedLog();
        self.loadOptions();
      }
      if (self._pageReady) self.openInitialSearchDialog();
      return true;
    }()).finally(function() { self._entryTask = null; });
    return this._entryTask;
  },

  retryAuth: function() { return this.ensureReady(true); },

  goBack: function() {
    const pages = getCurrentPages();
    if (pages.length > 1) wx.navigateBack({ delta: 1 });
    else wx.reLaunch({ url: HOME_PAGE });
  },
  noop: function() {},

  syncNavLayout: function() { this.setData(navLayout()); },
  triggerContentEnter: function() {
    clearTimeout(this._enterTimer);
    this.setData({ isEntered: false });
    this._enterTimer = setTimeout(function() {
      this.setData({ isEntered: true });
    }.bind(this), 80);
  },
  prepareInitialSearchDialog: function() {
    this._initialSearchPromptActive = true;
    if (!this.data.hasLoaded && !this.data.isLoading) this.setData({ isLoading: true });
  },
  openInitialSearchDialog: function() {
    if (!this._initialSearchPromptActive) return;
    if (this.data.authState !== 'authenticated') return;
    clearTimeout(this._initialSearchTimer);
    wx.nextTick(function() {
      this._initialSearchTimer = setTimeout(function() {
        if (!this.data.searchVisible && !this.data.hasLoaded) this.openSearchDialog();
        else this._initialSearchPromptActive = false;
      }.bind(this), INITIAL_SEARCH_OPEN_DELAY_MS);
    }.bind(this));
  },

  lockPageScroll: function() {
    const top = Math.max(0, Number(this._pageScrollTop) || 0);
    this._lockTop = top;
    const style = 'overflow:hidden;height:100vh;position:fixed;left:0;right:0;top:-' + top + 'px;width:100%;';
    this.setData({ pageLockStyle: style, pageContentLockStyle: style });
  },
  releasePageScrollLock: function() {
    const top = this._lockTop || 0;
    this.setData({ pageLockStyle: '', pageContentLockStyle: '' }, function() {
      wx.nextTick(function() { wx.pageScrollTo({ scrollTop: top, duration: 0 }); });
    });
  },
  openPanel: function(name, extra) {
    clearTimeout(this._panelTimer);
    this.lockPageScroll();
    this._drag = null;
    const data = Object.assign({}, extra || {});
    data[name + 'Visible'] = true;
    data[name + 'Entered'] = false;
    data[name + 'PanelStyle'] = panelStyle('100%', PANEL_TRANSITION);
    if (name === 'detail') {
      this._detailSessionId = (this._detailSessionId || 0) + 1;
      this._refNoSeq = (this._refNoSeq || 0) + 1;
      this._dateInfoRequest = null;
      this._resolvedDateInfo = null;
      data.isResolvingDate = false;
      data.detailBackdropStyle = backdropStyle(0);
    } else if (name === 'search') data.searchBackdropStyle = backdropStyle(0);
    this.setData(data);
    this._panelTimer = setTimeout(function() {
      const next = {};
      next[name + 'Entered'] = true;
      next[name + 'PanelStyle'] = panelStyle(0, PANEL_TRANSITION);
      if (name === 'detail') next.detailBackdropStyle = backdropStyle(1);
      if (name === 'search') next.searchBackdropStyle = backdropStyle(1);
      this.setData(next);
    }.bind(this), 24);
  },
  closePanel: function(name, afterClose) {
    if (name === 'search') this._optionsSeq = (this._optionsSeq || 0) + 1;
    if (!this.data[name + 'Visible']) return;
    if (name === 'detail' && this.data.isSaving) return;
    clearTimeout(this._panelTimer);
    clearTimeout(this._modeTimer);
    clearTimeout(this._modeShowTimer);
    clearTimeout(this._popupContentTimer);
    this._drag = null;
    const next = {};
    next[name + 'Entered'] = false;
    next[name + 'PanelStyle'] = panelStyle('100%', PANEL_TRANSITION);
    if (name === 'detail') {
      this._detailSessionId = (this._detailSessionId || 0) + 1;
      this._refNoSeq = (this._refNoSeq || 0) + 1;
      this._dateInfoRequest = null;
      this._resolvedDateInfo = null;
      next.isResolvingDate = false;
      next.detailBackdropStyle = backdropStyle(0);
      next.isPopupContentEntered = false;
    }
    if (name === 'search') next.searchBackdropStyle = backdropStyle(0);
    this.setData(next);
    this._panelTimer = setTimeout(function() {
      const done = {};
      done[name + 'Visible'] = false;
      if (name === 'detail') {
        done.detailMode = 'view';
        done.contentPhase = 'shown';
        done.isPopupContentEntered = false;
        done.isSaving = false;
        done.draftList = [];
        done.isResolvingDate = false;
      }
      this.setData(done, function() {
        this.releasePageScrollLock();
        if (typeof afterClose === 'function') afterClose.call(this);
      });
    }.bind(this), PANEL_MS);
  },

  // 详情内容区进入动画（等抽屉滑入后再浮入，对齐 LeaveApplyBrowse）
  scheduleContentEnter: function() {
    clearTimeout(this._popupContentTimer);
    this.setData({ isPopupContentEntered: false });
    const self = this;
    this._popupContentTimer = setTimeout(function() {
      if (self.data.detailVisible) self.setData({ isPopupContentEntered: true });
    }, POPUP_CONTENT_ENTER_DELAY_MS);
  },
  handlePanelTouchStart: function(e) {
    const t = e.touches && e.touches[0];
    const name = e.currentTarget.dataset.panel;
    if (t && name) this._drag = { name: name, x: +t.clientX || 0, y: +t.clientY || 0, offset: 0 };
  },
  handlePanelTouchMove: function(e) {
    if (!this._drag) return;
    const t = e.touches && e.touches[0];
    if (!t) return;
    const o = Math.max(0, (+t.clientY || 0) - this._drag.y);
    this._drag.offset = o;
    const n = {};
    n[this._drag.name + 'PanelStyle'] = panelStyle(o, 'none');
    this.setData(n);
  },
  // 下拉关闭搜索抽屉必须走 closeSearchDialog，才会触发首次关闭后的默认列表加载
  handlePanelTouchEnd: function(e) {
    if (!this._drag) return;
    const d = this._drag;
    this._drag = null;
    const t = e.changedTouches && e.changedTouches[0];
    const dx = t ? (+t.clientX || 0) - d.x : 0;
    const dy = t ? (+t.clientY || 0) - d.y : d.offset;
    if (dy > 72 && Math.abs(dy) > Math.abs(dx) * 1.2) {
      if (d.name === 'search') this.closeSearchDialog();
      else this.closePanel(d.name);
    } else {
      const n = {};
      n[d.name + 'PanelStyle'] = panelStyle(0, 'transform 220ms cubic-bezier(0.22,0.61,0.36,1)');
      this.setData(n);
    }
  },

  loadOptions: async function() {
    const selection = this._optionsSeq = (this._optionsSeq || 0) + 1;
    try {
      const loaded = await pageCache.load(ENDPOINTS.options, {}, () => request(ENDPOINTS.options));
      if (this._disposed || selection !== this._optionsSeq || !pageCache.isCurrent(loaded.token)) return false;
      const d = loaded.value;
      const areaOptions = ['All'].concat(d.areaOptions || []);
      const departmentOptions = ['All'].concat(d.departmentOptions || []);
      const annualOptions = ['All'].concat(d.annualOptions || []);
      const workerOptions = [{ name: '请选择', login: '', department: '' }].concat(d.workerOptions || []);
      const form = this.data.searchForm || defaultSearch();
      const indexes = buildSearchIndexes(form, areaOptions, departmentOptions, annualOptions);
      this.setData(Object.assign({
        canManage: !!d.canManage,
        optionsLoaded: true,
        areaOptions: areaOptions,
        departmentOptions: departmentOptions,
        annualOptions: annualOptions,
        workerOptions: workerOptions
      }, indexes));
      return true;
    } catch (e) {
      if (e.discarded || this._disposed || selection !== this._optionsSeq) return false;
      this.setData({ optionsLoaded: false });
      wx.showToast({ title: e.message, icon: 'none' });
      return false;
    }
  },

  // 对齐旧 UntitledTQ.Uselog → tqaj.SaveUsedlog → UsedlogTable。
  // Name/Login 由服务端 session 解析，设备字段仅用于保留旧日志结构。
  saveUsedLog: function() {
    if (this._usedLogSaved) return;
    this._usedLogSaved = true;
    const device = {
      platform: 'miniprogram', width: '', height: '', mobile: '', phone: '', os: '', tablet: ''
    };
    try {
      const info = typeof wx.getSystemInfoSync === 'function' ? wx.getSystemInfoSync() : {};
      const brand = str(info.brand);
      const model = str(info.model);
      device.platform = str(info.platform) || 'miniprogram';
      device.width = info.screenWidth == null ? '' : String(info.screenWidth);
      device.height = info.screenHeight == null ? '' : String(info.screenHeight);
      device.mobile = [brand, model].filter(Boolean).join(' ') || model || brand;
      device.phone = model;
      device.os = str(info.system);
    } catch (e) {
      // 设备信息失败仍保留页面访问日志。
    }
    request('/api/Document/SaveUsedlog', {
      page: USED_LOG_PAGE,
      platform: device.platform,
      width: device.width,
      height: device.height,
      mobile: device.mobile,
      phone: device.phone,
      os: device.os,
      tablet: device.tablet
    }).catch(function() {
      // 只读查询页的日志失败不打断页面进入。
    });
  },

  // 统一分页：保存查询快照、处理追加/重试，并丢弃过期响应。
  getListPagination: function() {
    const self = this;
    if (!self._pagination) {
      self._pagination = createPagination({
        pageSize: DEFAULT_PAGE_SIZE,
        fetchPage: function(pageRequest) { return self.fetchListPage(pageRequest); },
        onChange: function(state, event) { self.applyListPagination(state, event); }
      });
    }
    return self._pagination;
  },

  loadList: function(reset) {
    if (reset === false) return this.getListPagination().loadMore();
    return this.getListPagination().reload(this.data.appliedSearchForm || defaultSearch());
  },

  retryList: function() {
    return this.getListPagination().retry();
  },

  fetchListPage: function(pageRequest) {
    const query = pageRequest.query || defaultSearch();
    return request(ENDPOINTS.list, {
      filters: query,
      pageNo: pageRequest.pageNo,
      pageSize: pageRequest.pageSize
    }).then(function(data) {
      const rawRows = data.list || [];
      return Promise.all(rawRows.map(function(item, index) {
        const card = mapCard(item, pageRequest.loadedCount + index);
        return avatar.resolveAvatarUrl(card.avatarUrl).then(function(url) {
          card.avatarUrl = url || card.avatarUrl || avatar.DEFAULT_AVATAR;
          return card;
        });
      })).then(function(rows) {
        const responsePageNo = Number(data.pageNo) || pageRequest.pageNo;
        const responsePageSize = Number(data.pageSize) || pageRequest.pageSize;
        const totalCount = Math.max(Number(data.totalCount || 0), pageRequest.loadedCount + rows.length);
        return {
          list: rows,
          pageNo: responsePageNo,
          pageSize: responsePageSize,
          totalCount: totalCount,
          hasMore: typeof data.hasMore === 'boolean'
            ? data.hasMore
            : responsePageNo * responsePageSize < totalCount
        };
      });
    });
  },

  applyListPagination: function(state, event) {
    const listHasRows = state.list.length > 0;
    let listLoadState = 'hidden';
    if (listHasRows && !state.isLoading) {
      if (state.isLoadingMore) listLoadState = 'loading';
      else if (state.errorPhase === 'more') listLoadState = 'error';
      else if (!state.hasMore) listLoadState = 'finished';
    }
    const base = {
      isLoading: state.isLoading,
      isLoadingMore: state.isLoadingMore,
      hasLoaded: state.hasLoaded,
      pageNo: state.pageNo,
      hasMore: state.hasMore,
      listLoadState: listLoadState,
      hasListError: state.errorPhase === 'reload'
    };
    if (event.type === 'start') {
      this.setData(base);
      return;
    }
    if (event.type === 'discarded') {
      this.setData(base);
      wx.stopPullDownRefresh();
      return;
    }
    this.setData(Object.assign({}, base, {
      listData: state.list,
      totalCount: state.totalCount
    }));
    if (!event.append && (event.type === 'success' || event.type === 'error')) this.triggerContentEnter();
    wx.stopPullDownRefresh();
  },

  openSearchDialog: function() {
    const form = Object.assign({}, this.data.appliedSearchForm);
    const indexes = buildSearchIndexes(form, this.data.areaOptions, this.data.departmentOptions, this.data.annualOptions);
    this.openPanel('search', Object.assign({ searchForm: form }, indexes));
  },
  closeSearchDialog: function() {
    this.closePanel('search', function() {
      if (this._initialSearchPromptActive && !this.data.hasLoaded) {
        this._initialSearchPromptActive = false;
        this.loadListAfterInitialSkeleton();
      }
    });
  },
  resetSearchDialog: function() {
    const form = defaultSearch();
    const indexes = buildSearchIndexes(form, this.data.areaOptions, this.data.departmentOptions, this.data.annualOptions);
    this._scopeFaceBusy = false;
    this._personFaceBusy = false;
    if (this._scopeFaceTimer) clearTimeout(this._scopeFaceTimer);
    if (this._personFaceTimer) clearTimeout(this._personFaceTimer);
    this.setData(Object.assign({
      searchForm: form,
      scopeFaceAClass: 'is-show',
      scopeFaceBClass: 'is-hide',
      scopePrefixWide: false,
      scopePrefixBump: false,
      personFaceAClass: 'is-show',
      personFaceBClass: 'is-hide',
      personPrefixWide: false,
      personPrefixBump: false
    }, indexes));
  },
  submitSearchDialog: function() {
    this._initialSearchPromptActive = false;
    this.setData({ appliedSearchForm: Object.assign({}, this.data.searchForm) });
    this.closePanel('search');
    this.loadListAfterInitialSkeleton();
  },
  loadListAfterInitialSkeleton: function() {
    if (this.data.isLoading && !this.data.hasLoaded) {
      this.setData({ isLoading: false }, function() { this.loadList(); });
      return;
    }
    this.loadList();
  },
  onSearchFieldInput: function(e) {
    this.setData({ ['searchForm.' + e.currentTarget.dataset.field]: str(e.detail.value) });
  },
  onSearchDateChange: function(e) {
    const field = e.currentTarget.dataset.field;
    this.setData({ ['searchForm.' + field]: str(e.detail.value) });
  },
  clearSearchDates: function() {
    this.setData({ 'searchForm.dateFrom': '', 'searchForm.dateTo': '' });
  },
  onScopeModeToggle: function() {
    if (this._scopeFaceBusy) return;
    const mode = this.data.searchForm.scopeMode === 'department' ? 'myarea' : 'department';
    const toB = mode === 'department';
    const scopeValueOptions = buildScopeValueOptions(mode, this.data.areaOptions, this.data.departmentOptions);
    this._scopeFaceBusy = true;
    if (this._scopeFaceTimer) clearTimeout(this._scopeFaceTimer);
    this.setData({
      'searchForm.scopeMode': mode,
      'searchForm.scopeValue': '',
      scopeModeIndex: toB ? 1 : 0,
      scopeValueOptions: scopeValueOptions,
      scopeValueIndex: 0,
      scopeFaceAClass: toB ? 'is-exit' : 'is-enter',
      scopeFaceBClass: toB ? 'is-enter' : 'is-exit',
      scopePrefixWide: false,
      scopePrefixBump: true
    });
    const self = this;
    this._scopeFaceTimer = setTimeout(function() {
      self.setData({
        scopeFaceAClass: toB ? 'is-hide' : 'is-show',
        scopeFaceBClass: toB ? 'is-show' : 'is-hide',
        scopePrefixBump: false
      });
      self._scopeFaceBusy = false;
    }, MODE_FACE_ANIM_MS);
  },
  onPersonModeToggle: function() {
    if (this._personFaceBusy) return;
    const mode = this.data.searchForm.personMode === 'login' ? 'name' : 'login';
    const toB = mode === 'login';
    this._personFaceBusy = true;
    if (this._personFaceTimer) clearTimeout(this._personFaceTimer);
    this.setData({
      'searchForm.personMode': mode,
      'searchForm.personValue': '',
      personModeIndex: toB ? 1 : 0,
      personFaceAClass: toB ? 'is-exit' : 'is-enter',
      personFaceBClass: toB ? 'is-enter' : 'is-exit',
      personPrefixWide: toB,
      personPrefixBump: true
    });
    const self = this;
    this._personFaceTimer = setTimeout(function() {
      self.setData({
        personFaceAClass: toB ? 'is-hide' : 'is-show',
        personFaceBClass: toB ? 'is-show' : 'is-hide',
        personPrefixBump: false
      });
      self._personFaceBusy = false;
    }, MODE_FACE_ANIM_MS);
  },
  onSearchPickerChange: function(e) {
    const field = e.currentTarget.dataset.field;
    const index = +e.detail.value || 0;
    if (field === 'scopeValue') {
      const options = this.data.scopeValueOptions || ['All'];
      const value = index === 0 ? '' : str(options[index] || '');
      this.setData({ 'searchForm.scopeValue': value, scopeValueIndex: index });
      return;
    }
    if (field === 'annual') {
      const options = this.data.annualOptions || ['All'];
      const value = index === 0 ? '' : str(options[index] || '');
      this.setData({ 'searchForm.annual': value, annualIndex: index });
    }
  },

  onCardTap: function(e) {
    const selected = this.data.listData[+e.currentTarget.dataset.index] || null;
    if (!selected) return;
    const chrome = buildDetailChrome('view', selected, null);
    this.openPanel('detail', Object.assign({
      detailMode: 'view',
      contentPhase: 'shown',
      isPopupContentEntered: false,
      selected: selected,
      form: formFromSelected(selected),
      formMemo: '',
      draftList: [],
      detailScrollTop: 0,
      isSaving: false
    }, chrome));
    this.scheduleContentEnter();
  },
  closeDetail: function() {
    if (this.data.isSaving) return;
    this.closePanel('detail');
  },
  switchDetailMode: function(mode, extra) {
    if (this.data.isSaving || this._modeSwitching) return;
    const nextMode = mode || 'view';
    if (nextMode === this.data.detailMode && !extra) return;
    this._modeSwitching = true;
    clearTimeout(this._modeTimer);
    clearTimeout(this._modeShowTimer);
    // mode 切换全程保持 isPopupContentEntered=true，结束后用 is-entered 稳定态（无二次浮入）
    this.setData({ contentPhase: 'hiding', isPopupContentEntered: true });
    this._modeTimer = setTimeout(function() {
      const form = (extra && extra.form) || this.data.form;
      const selected = (extra && Object.prototype.hasOwnProperty.call(extra, 'selected'))
        ? extra.selected
        : this.data.selected;
      const chrome = buildDetailChrome(nextMode, selected, form);
      const payload = Object.assign({
        detailMode: nextMode,
        contentPhase: 'showing',
        isPopupContentEntered: true,
        formMode: nextMode === 'add' ? 'add' : 'edit'
      }, chrome, extra || {});
      // 强制 scroll-top 先置非 0 再回 0，确保小程序重新滚到顶部
      payload.detailScrollTop = 1;
      this.setData(payload, function() {
        this.setData({ detailScrollTop: 0 });
      }.bind(this));
      this._modeShowTimer = setTimeout(function() {
        // 直接落到 shown+entered，不再重播内容进入动画
        this.setData({ contentPhase: 'shown', isPopupContentEntered: true });
        this._modeSwitching = false;
      }.bind(this), MODE_SHOW_MS);
    }.bind(this), MODE_HIDE_MS);
  },
  enterEditMode: function() {
    const item = this.data.selected;
    if (!item) return;
    // 旧页任何人可打开编辑弹窗；保存时再校验 M/S/FD
    const form = formFromSelected(item);
    const refNoOptions = form.refNo ? ['请选择', form.refNo] : ['请选择'];
    const refNoIndex = form.refNo ? 1 : 0;
    const statusIndex = form.status === 'cancel' ? 1 : 0;
    this.switchDetailMode('edit', {
      form: form,
      formMemo: '姓名不可改；可改换休日期（联动天数、理由、派工号）、派工号与状态；最后点击保存。',
      refNoOptions: refNoOptions,
      refNoIndex: refNoIndex,
      statusIndex: statusIndex,
      draftList: []
    });
    // 编辑时后台刷新 RefNo；选项未变则不 setData，避免表单二次刷新感
    this.refreshRefNoOptions(form.login, form.swapDate, form.refNo);
  },
  cancelEditMode: function() {
    if (this.data.isSaving) return;
    if (this.data.detailMode === 'add') {
      this.closeDetail();
      return;
    }
    this.switchDetailMode('view');
  },
  previewAvatar: function(e) {
    const item = this.data.listData[+e.currentTarget.dataset.index];
    if (!item || !item.avatarUrl) return;
    wx.previewImage({ current: item.avatarUrl, urls: [item.avatarUrl] });
  },
  onAvatarError: function(e) {
    const index = +e.currentTarget.dataset.index;
    if (!this.data.listData[index]) return;
    this.setData({ ['listData[' + index + '].avatarUrl']: avatar.DEFAULT_AVATAR });
  },

  onAddTap: async function() {
    const token = cache.captureContext();
    const loaded = await this.loadOptions();
    if (this._disposed || !cache.isCurrent(token)) return;
    if (!loaded) {
      await this.showMessage('新增换休所需数据加载失败，请稍后重试。');
      return;
    }
    if (!this.data.canManage) {
      wx.showModal({
        title: '提示',
        content: '只有经理、财务、文员有权限新增换休！',
        showCancel: false,
        confirmColor: '#EC4899'
      });
      return;
    }
    const form = emptyForm();
    const chrome = buildDetailChrome('add', null, form);
    this.openPanel('detail', Object.assign({
      detailMode: 'add',
      contentPhase: 'shown',
      // 新增无二次请求，直接标记 entered 以触发内容浮入
      isPopupContentEntered: true,
      selected: null,
      form: form,
      formMemo: '请选择姓名，再逐一选择换休日期，如有派工，则列出当月派工供选择，工作日必须输入理由，然后点击确定，加入换休列表。并核对列表，不要重复添加，最后点击保存。',
      draftList: [],
      refNoOptions: ['请选择'],
      refNoIndex: 0,
      detailScrollTop: 0,
      isSaving: false,
      isResolvingDate: false
    }, chrome));
  },

  onFormInput: function(e) {
    const field = e.currentTarget.dataset.field;
    const raw = e.detail.value == null ? '' : String(e.detail.value);
    if (this.data.form && this.data.form.reasonReadonly && field === 'reason') return;
    this.setData({ ['form.' + field]: raw });
  },
  onFormWorkerChange: function(e) {
    const index = +e.detail.value || 0;
    const worker = this.data.workerOptions[index] || {};
    const login = index === 0 ? '' : str(worker.login);
    const workerName = index === 0 ? '' : str(worker.name);
    this._refNoSeq = (this._refNoSeq || 0) + 1;
    this.setData({
      'form.login': login,
      'form.workerName': workerName
    });
    this.applyRefNoOptions(['请选择'], '');
    this.refreshRefNoOptions(login, this.data.form.swapDate, '');
  },
  onFormDateChange: async function(e) {
    const swapDate = str(e.detail.value);
    this._refNoSeq = (this._refNoSeq || 0) + 1;
    this.setData({ 'form.swapDate': swapDate });
    this.applyRefNoOptions(['请选择'], '');
    const resolved = await this.applyDateInfo(swapDate);
    if (resolved && this._dateInfoRequest === resolved) {
      await this.refreshRefNoOptions(this.data.form.login, swapDate, this.data.form.refNo);
    }
  },
  onFormRefNoChange: function(e) {
    const index = +e.detail.value || 0;
    const options = this.data.refNoOptions || ['请选择'];
    const value = index === 0 ? '' : str(options[index] || '');
    this.setData({ 'form.refNo': value, refNoIndex: index });
  },
  onFormStatusChange: function(e) {
    const index = +e.detail.value || 0;
    const opt = STATUS_OPTIONS[index] || STATUS_OPTIONS[0];
    this.setData({
      'form.status': opt.value,
      'form.statusLabel': opt.label,
      statusIndex: index
    });
  },

  /**
   * 按日期解析类型/天数/理由规则（对齐旧页 Dateswap change）。
   * keepReason=true：仅同步类型与只读态，保留当前理由（编辑进页用）。
   */
  applyDateInfo: async function(swapDate, options) {
    const keepReason = !!(options && options.keepReason);
    // 每次解析独占身份；关闭/重开会清空身份，同日的新会话也不能接收旧响应。
    const selection = { date: swapDate };
    this._dateInfoRequest = selection;
    this._resolvedDateInfo = null;
    const isCurrent = () => !this._disposed && this.data.detailVisible
      && this._dateInfoRequest === selection && str(this.data.form.swapDate) === swapDate;
    if (!swapDate) {
      const empty = {
        'form.swapDays': '',
        'form.dateType': '',
        'form.dateTypeText': '',
        'form.reasonRequired': false,
        'form.reasonReadonly': true,
        'form.reasonLabel': '换休理由',
        isResolvingDate: false
      };
      if (!keepReason) empty['form.reason'] = '';
      this.setData(empty);
      return;
    }
    this.setData({ isResolvingDate: true, 'form.swapDays': '' });
    try {
      const info = await request(ENDPOINTS.dateInfo, { date: swapDate });
      if (!isCurrent()) return;
      const required = !!info.reasonRequired;
      const defaultReason = str(info.defaultReason);
      const patch = {
        'form.swapDays': num(info.defaultDays != null ? info.defaultDays : 1),
        'form.dateType': str(info.dateType),
        'form.dateTypeText': str(info.dateTypeText),
        'form.reasonRequired': required,
        'form.reasonReadonly': !required,
        'form.reasonLabel': required
          ? (str(info.message) || ('该日期为' + str(info.dateTypeText) + '，必须输入换休理由！'))
          : '换休理由'
      };
      // 用户改日期时按规则自动填/清空理由；编辑进页 keepReason 保留原记录理由
      if (!keepReason) {
        patch['form.reason'] = required ? '' : defaultReason;
      }
      this._resolvedDateInfo = selection;
      this.setData(patch);
      return selection;
    } catch (e) {
      if (isCurrent()) wx.showToast({ title: e.message || '获取换休日期信息失败', icon: 'none' });
    } finally {
      // 只有仍拥有本次解析身份的请求才可释放 loading。
      if (isCurrent()) this.setData({ isResolvingDate: false });
    }
  },
  // 编辑进页：同步日期元数据，不覆盖已有理由
  syncEditDateMeta: function(swapDate, options) {
    return this.applyDateInfo(swapDate, options || { keepReason: true });
  },

  // 仅在选项/索引真的变化时 setData，避免编辑打开后 RefNo 回写导致表单闪一下
  applyRefNoOptions: function(options, preferredRefNo) {
    const preferred = str(preferredRefNo);
    const list = Array.isArray(options) && options.length ? options.slice() : ['请选择'];
    if (list[0] !== '请选择') list.unshift('请选择');
    const idx = preferred ? Math.max(0, list.indexOf(preferred)) : 0;
    const nextRefNo = idx > 0 ? list[idx] : (preferred || '');
    const cur = this.data.refNoOptions || [];
    const sameList = cur.length === list.length && cur.every(function(v, i) { return v === list[i]; });
    if (sameList && this.data.refNoIndex === idx && str(this.data.form && this.data.form.refNo) === nextRefNo) {
      return;
    }
    this.setData({
      refNoOptions: list,
      refNoIndex: idx < 0 ? 0 : idx,
      'form.refNo': nextRefNo
    });
  },
  refreshRefNoOptions: async function(login, swapDate, preferredRefNo) {
    const preferred = str(preferredRefNo);
    const sequence = this._refNoSeq = (this._refNoSeq || 0) + 1;
    const session = this._detailSessionId;
    // 日期解析与派工号是两条异步链；员工/日期切换或关闭后，旧派工号结果同样必须失效。
    const isCurrent = () => !this._disposed && this.data.detailVisible
      && session === this._detailSessionId && sequence === this._refNoSeq
      && str(this.data.form.login) === str(login) && str(this.data.form.swapDate) === str(swapDate);
    if (!isCurrent()) return;
    if (!login || !swapDate) {
      this.applyRefNoOptions(preferred ? ['请选择', preferred] : ['请选择'], preferred);
      return;
    }
    try {
      const d = await request(ENDPOINTS.refNo, { login: login, swapDate: swapDate });
      if (!isCurrent()) return;
      const list = (d.refNoOptions || []).map(str).filter(Boolean);
      let options = ['请选择'].concat(list);
      if (preferred && options.indexOf(preferred) < 0) options = options.concat([preferred]);
      this.applyRefNoOptions(options, preferred);
    } catch (e) {
      if (isCurrent()) this.applyRefNoOptions(preferred ? ['请选择', preferred] : ['请选择'], preferred);
    }
  },

  onAddDraftItem: function() {
    if (this.data.isResolvingDate) return;
    const form = this.data.form || emptyForm();
    if (!form.login || !form.swapDate || !form.swapDays) {
      wx.showToast({ title: '姓名、换休日期、天数都不能为空', icon: 'none' });
      return;
    }
    if (this._resolvedDateInfo !== this._dateInfoRequest || !this._resolvedDateInfo
      || this._resolvedDateInfo.date !== str(form.swapDate)) {
      wx.showToast({ title: '请重新选择换休日期，等待日期信息加载完成', icon: 'none' });
      return;
    }
    if (!str(form.reason)) {
      wx.showToast({ title: '换休理由不能为空', icon: 'none' });
      return;
    }
    this._draftSeq = (this._draftSeq || 0) + 1;
    const item = {
      key: 'd-' + this._draftSeq,
      login: str(form.login),
      workerName: str(form.workerName),
      swapDate: str(form.swapDate),
      swapDays: str(form.swapDays),
      reason: str(form.reason),
      refNo: str(form.refNo)
    };
    const draftList = (this.data.draftList || []).concat([item]);
    this.setData({ draftList: draftList });
    wx.showToast({ title: '已加入列表', icon: 'success' });
  },
  onRemoveDraftItem: function(e) {
    const index = +e.currentTarget.dataset.index;
    const list = (this.data.draftList || []).slice();
    if (index < 0 || index >= list.length) return;
    wx.showModal({
      title: '提示',
      content: '确实要移出吗？',
      confirmColor: '#EC4899',
      success: function(res) {
        if (!res.confirm) {
          wx.showToast({ title: '你已取消移出', icon: 'none' });
          return;
        }
        list.splice(index, 1);
        this.setData({ draftList: list });
      }.bind(this)
    });
  },

  showMessage: function(content) {
    return new Promise(function(resolve) {
      wx.showModal({
        title: '提示',
        content: content,
        showCancel: false,
        confirmColor: '#EC4899',
        complete: resolve
      });
    });
  },

  saveForm: async function() {
    if (this.data.isSaving) return;
    if (!this.data.canManage) {
      await this.showMessage(this.data.detailMode === 'add'
        ? '只有经理、财务、文员有权限新增换休！'
        : '只有经理、财务、文员才有权限！');
      return;
    }

    if (this.data.detailMode === 'add') {
      const draftList = this.data.draftList || [];
      if (!draftList.length) {
        await this.showMessage('换休列表为空！');
        return;
      }
      const confirm = await new Promise(function(resolve) {
        wx.showModal({
          title: '提示',
          content: '确实要保存换休信息吗？',
          confirmColor: '#EC4899',
          success: function(res) { resolve(!!res.confirm); },
          fail: function() { resolve(false); }
        });
      });
      if (!confirm) return;

      this.setData({ isSaving: true });
      try {
        const items = draftList.map(function(row) {
          return {
            login: row.login,
            swapDate: row.swapDate,
            swapDays: row.swapDays,
            reason: row.reason,
            refNo: row.refNo
          };
        });
        await request(ENDPOINTS.batch, { items: items });
        // 先清 isSaving，否则 closePanel 会因 isSaving 守卫直接 return
        this.setData({ isSaving: false });
        await this.showMessage('换休信息已保存！');
        this.closePanel('detail');
        this.loadList();
      } catch (e) {
        this.setData({ isSaving: false });
        await this.showMessage(e.message || '保存时出错！请刷新页面，重新操作。');
      }
      return;
    }

    // 编辑
    const form = this.data.form || emptyForm();
    if (!str(form.swapDate)) {
      await this.showMessage('换休日期不能为空');
      return;
    }
    if (!str(form.reason)) {
      await this.showMessage('换休理由不能为空！！！');
      return;
    }
    this.setData({ isSaving: true });
    try {
      await request(ENDPOINTS.update, {
        id: form.id,
        swapDays: form.swapDays,
        reason: form.reason,
        refNo: form.refNo,
        status: form.status
      });
      // 对齐 LeaveApplyBrowse：成功后先解锁 isSaving 再关抽屉
      this.setData({ isSaving: false });
      await this.showMessage('已成功保存！');
      this.closePanel('detail');
      this.loadList();
    } catch (e) {
      this.setData({ isSaving: false });
      await this.showMessage(e.message || '保存时出错！请刷新页面，重新操作。');
    }
  },

  // 系统返回/侧滑：顶层遮罩优先关闭
  getOpenOverlayClosers: function () {
    var list = [];
    var self = this;
    if (self.data.detailVisible && typeof self.closeDetail === 'function') {
      list.push(function () { self.closeDetail(); });
    }
    if (self.data.searchVisible && typeof self.closeSearchDialog === 'function') {
      list.push(function () { self.closeSearchDialog(); });
    }
    return list;
  },

}, {"title":"换休查询","customNavigation":true}));
