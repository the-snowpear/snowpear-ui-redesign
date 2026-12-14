const cache = require('../../../utils/cache/index');
const pageCache = require('../../../utils/page-cache');
const downloads = require('../../../utils/cache/downloads');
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
const PANEL_TRANSITION = 'transform 320ms cubic-bezier(0.22,0.61,0.36,1)';
const POPUP_CONTENT_ENTER_DELAY_MS = 220;
const DEFAULT_PAGE_SIZE = 20;

const ENDPOINTS = {
  list: '/api/HumanResources/GetLeaveApplyBrowseList',
  options: '/api/HumanResources/GetLeaveApplyBrowseOptions',
  detail: '/api/HumanResources/GetLeaveApplyDetail',
  save: '/api/HumanResources/SaveLeaveApply',
  end: '/api/HumanResources/EndLeaveApply',
  update: '/api/HumanResources/UpdateLeaveApply',
  upload: '/api/HumanResources/UploadLeaveApplyAttachment',
  deleteAttach: '/api/HumanResources/DeleteLeaveApplyAttachment',
  // 审批写复用已迁移 LeaveAudit 接口
  auditSave: '/api/ReviewConfirmation/SaveLeaveAudit'
};

const TEXTS = {
  pageTitle: '休假申请',
  sectionTitle: '休假申请查询',
  searchTitle: '条件搜索',
  keywordLabel: '关键字',
  keywordPlaceholder: '搜索姓名、登录名、部门、区域、类别、理由或备注',
  countPrefix: '共 ',
  countSuffix: ' 条记录',
  emptyTitle: '暂无休假申请',
  emptySubtitle: '可以调整搜索条件后重新查询',
  resetBtn: '重置条件',
  submitBtn: '开始查询'
};

const SCOPE_MODE_OPTIONS = [
  { value: 'myarea', label: '区域' },
  { value: 'department', label: '部门' }
];
const PERSON_MODE_OPTIONS = [
  { value: 'name', label: '姓名' },
  { value: 'login', label: '登录名' }
];

// 旧页类别 value=陪产 展示「配偶陪产假」
const CLASS_OPTIONS = [
  { value: '', label: 'All' },
  { value: '事假', label: '事假' },
  { value: '病假', label: '病假' },
  { value: '婚假', label: '婚假' },
  { value: '产假', label: '产假' },
  { value: '陪产', label: '配偶陪产假' },
  { value: '丧假', label: '丧假' }
];
const CLASS_FORM_OPTIONS = [
  { value: '', label: '请选择' },
  { value: '事假', label: '事假' },
  { value: '病假', label: '病假' },
  { value: '婚假', label: '婚假' },
  { value: '产假', label: '产假' },
  { value: '陪产', label: '配偶陪产假' },
  { value: '丧假', label: '丧假' }
];
const APPLY_STATUS_OPTIONS = [
  { value: '', label: '请选择' },
  { value: 'normal', label: '正常' },
  { value: 'cancel', label: '取消申请' },
  { value: 'end', label: '结束休假' }
];
// 对齐旧页 Status 下拉：All / 休假中 / 已休假 / 待休假 / 取消（不含计算展示态扩展项）
const DISPLAY_STATUS_OPTIONS = ['All', '休假中', '已休假', '待休假', '取消'];
const AUDIT_STATUS_OPTIONS = ['All', '审批同意', '审批不同意', '已审批完成', '审批中'];
const RESULT_OPTIONS = ['请选择', '同意', '不同意'];

function str(value) {
  return value === null || value === undefined ? '' : String(value).trim();
}

function defaultSearch() {
  return {
    scopeMode: 'myarea',
    scopeValue: '',
    personMode: 'name',
    personValue: '',
    annual: String(new Date().getFullYear()),
    leaveClass: '',
    applyDisplayStatus: '',
    auditStatus: '',
    dateFrom: '',
    dateTo: '',
    keyword: ''
  };
}

function emptyForm() {
  return {
    id: '',
    leaveClass: '',
    leaveDays: '',
    dateLeaveFm: '',
    dateLeaveTo: '',
    reason: '',
    applyStatus: 'normal'
  };
}

/** 用列表卡片先填详情，避免抽屉先空白/加载中再整块刷新 */
function formFromCard(selected) {
  const item = selected || {};
  const reason = item.remarks != null && item.remarks !== undefined
    ? String(item.remarks)
    : str(item.remarksText);
  return {
    id: str(item.id || item.Id),
    leaveClass: str(item.class || item.Class),
    leaveDays: str(item.days || item.Days),
    dateLeaveFm: str(item.starDate || item.StarDate),
    dateLeaveTo: str(item.endDate || item.EndDate),
    reason: reason,
    applyStatus: str(item.applyStatus || item.ApplyStatus) || 'normal'
  };
}

function resolveDetailTitle(detailMode, selected) {
  if (detailMode === 'audit') {
    return ((selected && selected.nameText) || '') + '休假申请审批';
  }
  return '休假申请详情';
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
    annualIndex: findOptionIndex(annualOptions, form.annual),
    classIndex: Math.max(0, CLASS_OPTIONS.findIndex(function(o) { return o.value === str(form.leaveClass); })),
    displayStatusIndex: findOptionIndex(DISPLAY_STATUS_OPTIONS, form.applyDisplayStatus || 'All'),
    auditStatusIndex: findOptionIndex(AUDIT_STATUS_OPTIONS, form.auditStatus || 'All')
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

function statusAccent(tone) {
  if (tone === 'red') return 'background:linear-gradient(180deg,#F43F5E,#FB7185);';
  if (tone === 'blue') return 'background:linear-gradient(180deg,#2563EB,#60A5FA);';
  if (tone === 'green') return 'background:linear-gradient(180deg,#10B981,#34D399);';
  if (tone === 'orange') return 'background:linear-gradient(180deg,#F59E0B,#FBBF24);';
  return 'background:linear-gradient(180deg,#94A3B8,#CBD5E1);';
}

function statusPill(tone) {
  if (tone === 'red') return 'background:rgba(244,63,94,0.14);color:#BE123C;';
  if (tone === 'blue') return 'background:rgba(37,99,235,0.14);color:#1D4ED8;';
  if (tone === 'green') return 'background:rgba(16,185,129,0.14);color:#047857;';
  if (tone === 'orange') return 'background:rgba(245,158,11,0.16);color:#B45309;';
  return 'background:rgba(148,163,184,0.18);color:#475569;';
}

function classLabel(value) {
  const v = str(value);
  if (v === '陪产') return '配偶陪产假';
  return v || '—';
}

function mapCard(item, index) {
  const tone = str(item.statusTone || item.StatusTone) || 'gray';
  const avatarUrl = avatar.normalizeAvatarUrl(item.photoFile || item.PhotoFile || '') || avatar.DEFAULT_AVATAR;
  return Object.assign({}, item, {
    id: str(item.id || item.Id) || ('row-' + index),
    nameText: str(item.name || item.Name) || str(item.login || item.Login) || '未命名',
    classText: classLabel(item.class || item.Class),
    daysText: str(item.days || item.Days) || '0',
    starDateText: str(item.starDate || item.StarDate) || '—',
    endDateText: str(item.endDate || item.EndDate) || '—',
    annualText: str(item.annual || item.Annual) || '—',
    applyDateText: str(item.applyDate || item.ApplyDate) || '—',
    auditStatusText: str(item.auditStatus || item.AuditStatus) || '—',
    displayStatusText: str(item.displayStatus || item.DisplayStatus) || '—',
    remarksText: str(item.remarks || item.Remarks),
    canAudit: !!(item.canAudit || item.CanAudit),
    accentStyle: statusAccent(tone),
    pillStyle: statusPill(tone),
    avatarUrl: avatarUrl,
    cardSurfaceStyle: 'background:linear-gradient(145deg,rgba(255,255,255,0.96) 0%,rgba(248,250,252,0.94) 100%);border:1rpx solid rgba(226,232,240,0.92);box-shadow:inset 0 1rpx 0 rgba(255,255,255,0.9),0 12rpx 28rpx rgba(148,163,184,0.08);'
  });
}

/** 结束日算法对齐旧 contEndDates：days-1，有小数再 +0.5 */
function computeEndDate(startYmd, daysText) {
  const start = str(startYmd);
  const daysRaw = str(daysText);
  if (!start || !daysRaw) return '';
  const daysNum = Number(daysRaw);
  if (!isFinite(daysNum) || daysNum <= 0) return '';
  let add = daysNum - 1;
  if (add < 0) add = 0;
  else if (String(add).indexOf('.') >= 0) add += 0.5;
  const d = new Date(start.replace(/-/g, '/'));
  if (isNaN(d.getTime())) return '';
  d.setDate(d.getDate() + Math.floor(add));
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return y + '-' + m + '-' + day;
}

function resolveAttachUrl(location) {
  const loc = str(location);
  if (!loc) return '';
  if (/^https?:\/\//i.test(loc)) return loc;
  const app = getApp();
  const base = (app.globalData && app.globalData.apiBaseUrl) || wx.getStorageSync('domainName') || '';
  // 旧路径 ../../Upload/PersonalInfo/xxx → /Upload/PersonalInfo/xxx
  let path = loc.replace(/^\.\.\//g, '/').replace(/\/+/g, '/');
  if (path.indexOf('Upload/') >= 0) {
    path = '/' + path.substring(path.indexOf('Upload/'));
  }
  if (!path.startsWith('/')) path = '/' + path;
  return (base || '').replace(/\/$/, '') + path;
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
    optionsLoaded: false,
    areaOptions: ['All'],
    departmentOptions: ['All'],
    scopeValueOptions: ['All'],
    annualOptions: ['All'],
    classOptions: CLASS_OPTIONS,
    classFormOptions: CLASS_FORM_OPTIONS,
    applyStatusOptions: APPLY_STATUS_OPTIONS,
    displayStatusOptions: DISPLAY_STATUS_OPTIONS,
    auditStatusOptions: AUDIT_STATUS_OPTIONS,
    resultOptions: RESULT_OPTIONS,
    scopeModeOptions: SCOPE_MODE_OPTIONS,
    personModeOptions: PERSON_MODE_OPTIONS,
    scopeModeIndex: 0,
    personModeIndex: 0,
    scopeValueIndex: 0,
    annualIndex: 0,
    classIndex: 0,
    displayStatusIndex: 0,
    auditStatusIndex: 0,
    formClassIndex: 0,
    formApplyStatusIndex: 1,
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
    detailTitle: '休假申请详情',
    detailSubtitle: '',
    detailScrollTop: 0,
    isPopupContentEntered: false,
    selected: null,
    form: emptyForm(),
    detailInfo: null,
    auditFlow: [],
    attachments: [],
    canEdit: false,
    canEndOnly: false,
    canUpload: false,
    showUploadAction: false,
    canDeleteAttachment: false,
    memo: '',
    isSaving: false,
    isDetailLoading: false,
    auditResultIndex: 0,
    auditOpinion: '',
    activeAuditNodeId: ''
  },

  onLoad: function() {
    this._pageScrollTop = 0;
    this.syncNavLayout();
    this.loadOptions();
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
    if (this.data.searchVisible || this.data.detailVisible) return;
    this.getListPagination().loadMore();
  },
  onPageScroll: function(e) {
    if (!this.data.searchVisible && !this.data.detailVisible) {
      this._pageScrollTop = Math.max(0, Number(e.scrollTop) || 0);
    }
  },
  onUnload: function() { this._disposed = true;
    if (this._pagination) { this._pagination.dispose(); this._pagination = null; }
    [
      '_enterTimer', '_panelTimer', '_initialSearchTimer', '_modeTimer', '_modeShowTimer',
      '_scopeFaceTimer', '_personFaceTimer', '_scopeBumpTimer', '_personBumpTimer', '_popupContentTimer'
    ].forEach(function(key) {
      if (this[key]) clearTimeout(this[key]);
    }.bind(this));
  },

  goBack: function() {
    const pages = getCurrentPages();
    if (pages.length > 1) wx.navigateBack();
    else wx.reLaunch({ url: HOME_PAGE });
  },
  noop: function() {},
  syncNavLayout: function() {
    this.setData(navLayout());
  },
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
      wx.nextTick(function() {
        wx.pageScrollTo({ scrollTop: top, duration: 0 });
      });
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
    if (name === 'detail') data.detailBackdropStyle = backdropStyle(0);
    else if (name === 'search') data.searchBackdropStyle = backdropStyle(0);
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
    if (name === 'detail') {
      this._reasonDraft = null;
      this._detailRecordId = null;
      this._detailRequestId = (this._detailRequestId || 0) + 1;
    }
    clearTimeout(this._panelTimer);
    clearTimeout(this._modeTimer);
    clearTimeout(this._modeShowTimer);
    clearTimeout(this._popupContentTimer);
    this._drag = null;
    const next = {};
    next[name + 'Entered'] = false;
    next[name + 'PanelStyle'] = panelStyle('100%', PANEL_TRANSITION);
    if (name === 'detail') {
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
        done.isSaving = false;
        done.isDetailLoading = false;
      }
      this.setData(done, function() {
        this.releasePageScrollLock();
        if (typeof afterClose === 'function') afterClose.call(this);
      });
    }.bind(this), PANEL_MS);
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
      const form = this.data.searchForm || defaultSearch();
      const indexes = buildSearchIndexes(form, areaOptions, departmentOptions, annualOptions);
      this.setData(Object.assign({
        optionsLoaded: true,
        areaOptions: areaOptions,
        departmentOptions: departmentOptions,
        annualOptions: annualOptions
      }, indexes));
      return true;
    } catch (e) {
      if (e.discarded || this._disposed || selection !== this._optionsSeq) return false;
      this.setData({ optionsLoaded: false });
      wx.showToast({ title: e.message, icon: 'none' });
      return false;
    }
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
    if (event.type === 'start' || event.type === 'discarded') {
      this.setData(base);
      if (event.type === 'discarded') wx.stopPullDownRefresh();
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
      return;
    }
    if (field === 'leaveClass') {
      const opt = CLASS_OPTIONS[index] || CLASS_OPTIONS[0];
      this.setData({ 'searchForm.leaveClass': opt.value, classIndex: index });
      return;
    }
    if (field === 'applyDisplayStatus') {
      const value = index === 0 ? '' : str(DISPLAY_STATUS_OPTIONS[index] || '');
      this.setData({ 'searchForm.applyDisplayStatus': value, displayStatusIndex: index });
      return;
    }
    if (field === 'auditStatus') {
      const value = index === 0 ? '' : str(AUDIT_STATUS_OPTIONS[index] || '');
      this.setData({ 'searchForm.auditStatus': value, auditStatusIndex: index });
    }
  },
  onSearchDateChange: function(e) {
    const field = e.currentTarget.dataset.field;
    this.setData({ ['searchForm.' + field]: str(e.detail.value) });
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

  onCardTap: function(e) {
    const selected = this.data.listData[+e.currentTarget.dataset.index] || null;
    if (!selected) return;
    this.openDetail(selected, 'view');
  },
  onCardAuditTap: function(e) {
    const selected = this.data.listData[+e.currentTarget.dataset.index] || null;
    if (!selected) return;
    this.openDetail(selected, 'audit');
  },

  openDetail: async function(selected, mode) {
    const detailMode = mode || 'view';
    if (!selected) return;
    const formSeed = formFromCard(selected);
    const isFirstOpen = !this.data.detailVisible || this._detailRecordId !== formSeed.id;
    if (isFirstOpen) {
      // 草稿只属于当前记录的本次打开，不能带到另一条申请或新增会话。
      this._reasonDraft = null;
      this._detailRecordId = formSeed.id;
    }
    const formClassIndex = Math.max(0, CLASS_FORM_OPTIONS.findIndex(function(o) {
      return o.value === formSeed.leaveClass;
    }));
    const formApplyStatusIndex = Math.max(0, APPLY_STATUS_OPTIONS.findIndex(function(o) {
      return o.value === formSeed.applyStatus;
    }));

    // 首次打开：列表数据立即渲染 + 只播一次进入动画；勿整页「加载中」再替换
    if (isFirstOpen) {
      this.openPanel('detail', {
        detailMode: detailMode,
        contentPhase: 'shown',
        selected: selected,
        detailInfo: selected,
        detailTitle: resolveDetailTitle(detailMode, selected),
        detailSubtitle: '',
        detailScrollTop: 0,
        isSaving: false,
        isDetailLoading: false,
        isPopupContentEntered: false,
        form: formSeed,
        formClassIndex: formClassIndex,
        formApplyStatusIndex: formApplyStatusIndex > 0 ? formApplyStatusIndex : 1,
        auditFlow: [],
        attachments: [],
        memo: '',
        canEdit: false,
        canEndOnly: false,
        canUpload: false,
        showUploadAction: false,
        canDeleteAttachment: false,
        auditResultIndex: 0,
        auditOpinion: '',
        activeAuditNodeId: ''
      });
      this.scheduleContentEnter();
      await this.loadDetailData(selected, detailMode, { soft: true });
      return;
    }

    // 抽屉已开（附件上传/删除后刷新）：只软更新数据，不重播抽屉/内容动画
    this.setData({
      detailMode: detailMode,
      selected: selected,
      detailInfo: selected,
      detailTitle: resolveDetailTitle(detailMode, selected),
      isDetailLoading: false
    });
    await this.loadDetailData(selected, detailMode, { soft: true });
  },

  /**
   * soft=true：不打断已展示内容与进入动画（详情二次刷新 / 首次列表预填后的接口回填）
   */
  loadDetailData: async function(selected, detailMode, options) {
    const soft = !!(options && options.soft);
    const requestId = this._detailRequestId = (this._detailRequestId || 0) + 1;
    try {
      const data = await request(ENDPOINTS.detail, { id: selected.id });
      if (this._disposed || !this.data.detailVisible) return;
      // 丢弃过期响应，避免慢请求回写造成二次刷新
      if (this._detailRequestId !== requestId) return;
      const detail = data.detail || data.Detail || {};
      const card = mapCard(Object.assign({}, selected, detail), 0);
      const form = {
        id: str(detail.id || detail.Id || selected.id),
        leaveClass: str(detail.class || detail.Class),
        leaveDays: str(detail.days || detail.Days),
        dateLeaveFm: str(detail.starDate || detail.StarDate),
        dateLeaveTo: str(detail.endDate || detail.EndDate),
        reason: this._reasonDraft != null ? this._reasonDraft : (detail.remarks != null ? String(detail.remarks) : ''),
        applyStatus: str(detail.applyStatus || detail.ApplyStatus) || 'normal'
      };
      const formClassIndex = Math.max(0, CLASS_FORM_OPTIONS.findIndex(function(o) {
        return o.value === form.leaveClass;
      }));
      const formApplyStatusIndex = Math.max(0, APPLY_STATUS_OPTIONS.findIndex(function(o) {
        return o.value === form.applyStatus;
      }));
      const auditFlow = (data.auditFlow || data.AuditFlow || []).map(function(row) {
        return {
          id: str(row.id || row.Id),
          status: str(row.status || row.Status),
          sequence: str(row.sequence || row.Sequence),
          auditDate: str(row.auditDate || row.AuditDate),
          auditResult: str(row.auditResult || row.AuditResult),
          comments: str(row.comments || row.Comments),
          auditor: str(row.auditor || row.Auditor),
          auditLogin: str(row.auditLogin || row.AuditLogin),
          canAudit: !!(row.canAudit || row.CanAudit),
          resultText: str(row.auditResult || row.AuditResult) === 'Y' ? '同意'
            : (str(row.auditResult || row.AuditResult) === 'N' ? '不同意' : '—')
        };
      });
      const attachments = (data.attachments || data.Attachments || []).map(function(row) {
        const location = str(row.location || row.Location);
        return {
          id: str(row.id || row.Id),
          fileName: str(row.fileName || row.FileName) || '附件',
          location: location,
          url: resolveAttachUrl(location)
        };
      });
      const activeNode = auditFlow.find(function(n) { return n.canAudit; }) || null;
      const terminalStatus = ['已休假', '审批未通过', '未审批'].indexOf(card.displayStatusText) >= 0;
      this.setData({
        selected: card,
        detailInfo: card,
        form: form,
        formClassIndex: formClassIndex,
        formApplyStatusIndex: formApplyStatusIndex > 0 ? formApplyStatusIndex : 1,
        auditFlow: auditFlow,
        attachments: attachments,
        canEdit: !!(data.canEdit || data.CanEdit),
        canEndOnly: !!(data.canEndOnly || data.CanEndOnly),
        canUpload: !!(data.canUpload || data.CanUpload),
        // 旧页非本人仍可看到上传入口，点击时再提示无权限；终态仍隐藏上传入口。
        showUploadAction: !terminalStatus,
        canDeleteAttachment: !!(data.canDeleteAttachment || data.CanDeleteAttachment),
        memo: str(data.memo || data.Memo) || '',
        isDetailLoading: false,
        activeAuditNodeId: activeNode ? activeNode.id : '',
        detailMode: detailMode
      });
      // 仅非 soft 且尚未进入时补一次进入动画；soft 路径禁止重播，避免“刷新一下”
      if (!soft && !this.data.isPopupContentEntered) {
        this.scheduleContentEnter();
      }
    } catch (e) {
      if (this._disposed || !this.data.detailVisible) return;
      if (this._detailRequestId !== requestId) return;
      this.setData({
        isDetailLoading: false,
        memo: e.message || '加载详情失败'
      });
      if (!soft && !this.data.isPopupContentEntered) {
        this.scheduleContentEnter();
      }
      wx.showToast({ title: e.message || '加载详情失败', icon: 'none' });
    }
  },

  scheduleContentEnter: function() {
    clearTimeout(this._popupContentTimer);
    // 已是未进入态时不要再 setData false，减少多余渲染抖动
    if (this.data.isPopupContentEntered) {
      this.setData({ isPopupContentEntered: false });
    }
    const self = this;
    this._popupContentTimer = setTimeout(function() {
      if (self.data.detailVisible) self.setData({ isPopupContentEntered: true });
    }, POPUP_CONTENT_ENTER_DELAY_MS);
  },

  closeDetail: function() {
    if (this.data.isSaving) return;
    this.closePanel('detail');
  },

  onAddTap: function() {
    this._reasonDraft = null;
    this._detailRecordId = null;
    this._detailRequestId = (this._detailRequestId || 0) + 1;
    const form = emptyForm();
    this.openPanel('detail', {
      detailMode: 'add',
      contentPhase: 'shown',
      selected: null,
      detailInfo: null,
      detailTitle: '新增休假申请',
      detailSubtitle: '休假申请只能本人申请',
      detailScrollTop: 0,
      isSaving: false,
      isDetailLoading: false,
      isPopupContentEntered: true,
      form: form,
      formClassIndex: 0,
      formApplyStatusIndex: 1,
      auditFlow: [],
      attachments: [],
      canEdit: true,
      canEndOnly: false,
      canUpload: false,
      canDeleteAttachment: false,
      memo: '休假申请只能本人申请，休病假连续 2 天（含 2 天）以上时须上传二级以上医院的病假条。审批同意后会自动加入工作日历！'
    });
  },

  enterEditMode: function() {
    if (!this.data.canEdit && !this.data.canEndOnly) {
      wx.showToast({ title: this.data.memo || '当前不可修改', icon: 'none' });
      return;
    }
    this.setData({ detailMode: 'edit', detailTitle: (this.data.selected && this.data.selected.nameText || '') + '编辑休假申请' });
  },

  onFormInput: function(e) {
    const field = e.currentTarget.dataset.field;
    const raw = e.detail.value == null ? '' : String(e.detail.value);
    if (field === 'reason') {
      if (this.data.form) this.data.form.reason = raw;
      this._reasonDraft = raw;
      return;
    }
    const patch = { ['form.' + field]: raw };
    if (field === 'leaveDays') {
      patch['form.dateLeaveTo'] = computeEndDate(this.data.form.dateLeaveFm, raw);
    }
    this.setData(patch);
  },
  onReasonBlur: function(e) {
    const raw = e.detail.value == null
      ? (this._reasonDraft != null ? this._reasonDraft : ((this.data.form && this.data.form.reason) || ''))
      : String(e.detail.value);
    this._reasonDraft = raw;
    if (this.data.form) this.data.form.reason = raw;
    this.setData({ 'form.reason': raw });
  },
  onFormPickerChange: function(e) {
    const field = e.currentTarget.dataset.field;
    const index = +e.detail.value || 0;
    if (field === 'leaveClass') {
      const opt = CLASS_FORM_OPTIONS[index] || CLASS_FORM_OPTIONS[0];
      this.setData({ 'form.leaveClass': opt.value, formClassIndex: index });
      return;
    }
    if (field === 'applyStatus') {
      const opt = APPLY_STATUS_OPTIONS[index] || APPLY_STATUS_OPTIONS[0];
      this.setData({ 'form.applyStatus': opt.value, formApplyStatusIndex: index });
    }
  },
  onFormDateChange: function(e) {
    const field = e.currentTarget.dataset.field;
    const value = str(e.detail.value);
    const patch = { ['form.' + field]: value };
    if (field === 'dateLeaveFm') {
      patch['form.dateLeaveTo'] = computeEndDate(value, this.data.form.leaveDays);
    }
    this.setData(patch);
  },

  showMessage: function(content) {
    return new Promise(function(resolve) {
      wx.showModal({ title: '提示', content: content, showCancel: false, confirmColor: '#EC4899', complete: resolve });
    });
  },

  saveForm: async function() {
    if (this.data.isSaving) return;
    const f = Object.assign({}, this.data.form || emptyForm());

    if (this.data.detailMode === 'add') {
      let message = '';
      if (!str(f.leaveClass)) message += '请选择休假类别！';
      if (!str(f.leaveDays)) message += '请输入休假天数！';
      if (!str(f.dateLeaveFm) || !str(f.dateLeaveTo)) message += '休假开始日期、结束日期不能都为空！';
      if (message) {
        await this.showMessage(message);
        return;
      }
      const ok = await new Promise(function(resolve) {
        wx.showModal({
          title: '确认保存',
          content: '确实要保存休假申请吗？',
          confirmColor: '#EC4899',
          success: function(r) { resolve(!!r.confirm); },
          fail: function() { resolve(false); }
        });
      });
      if (!ok) return;
      this.setData({ isSaving: true });
      try {
        const result = await request(ENDPOINTS.save, {
          leaveClass: f.leaveClass,
          leaveDays: f.leaveDays,
          dateLeaveFm: f.dateLeaveFm,
          dateLeaveTo: f.dateLeaveTo,
          reason: f.reason
        });
        wx.showToast({ title: result.message || result.auditor || '已保存', icon: 'success' });
        this.setData({ isSaving: false });
        this.closeDetail();
        await this.loadList();
      } catch (e) {
        this.setData({ isSaving: false });
        await this.showMessage(e.message || '保存失败');
      }
      return;
    }

    // 编辑 / 结束
    if (this.data.canEndOnly) {
      if (str(f.applyStatus) !== 'end') {
        await this.showMessage('休假中的申请可以提前结束休假，如需延长休假等请再行申请！！');
        return;
      }
      const okEnd = await new Promise(function(resolve) {
        wx.showModal({
          title: '确认保存',
          content: '确实要保存休假申请吗？',
          confirmColor: '#EC4899',
          success: function(r) { resolve(!!r.confirm); },
          fail: function() { resolve(false); }
        });
      });
      if (!okEnd) return;
      this.setData({ isSaving: true });
      try {
        const result = await request(ENDPOINTS.end, {
          id: f.id,
          leaveDays: f.leaveDays,
          dateLeaveTo: f.dateLeaveTo,
          reason: f.reason,
          applyStatus: 'end'
        });
        wx.showToast({ title: result.message || '已保存', icon: 'success' });
        this.setData({ isSaving: false });
        this.closeDetail();
        await this.loadList();
      } catch (e) {
        this.setData({ isSaving: false });
        await this.showMessage(e.message || '保存失败');
      }
      return;
    }

    const okUpd = await new Promise(function(resolve) {
      wx.showModal({
        title: '确认保存',
        content: '确实要保存休假申请吗？',
        confirmColor: '#EC4899',
        success: function(r) { resolve(!!r.confirm); },
        fail: function() { resolve(false); }
      });
    });
    if (!okUpd) return;
    this.setData({ isSaving: true });
    try {
      const result = await request(ENDPOINTS.update, {
        id: f.id,
        leaveClass: f.leaveClass,
        leaveDays: f.leaveDays,
        dateLeaveFm: f.dateLeaveFm,
        dateLeaveTo: f.dateLeaveTo,
        reason: f.reason,
        applyStatus: f.applyStatus
      });
      wx.showToast({ title: result.message || '已保存', icon: 'success' });
      this.setData({ isSaving: false });
      this.closeDetail();
      await this.loadList();
    } catch (e) {
      this.setData({ isSaving: false });
      await this.showMessage(e.message || '保存失败');
    }
  },

  onAuditResultChange: function(e) {
    this.setData({ auditResultIndex: +e.detail.value || 0 });
  },
  onAuditOpinionInput: function(e) {
    this.setData({ auditOpinion: e.detail.value == null ? '' : String(e.detail.value) });
  },
  submitAudit: async function() {
    if (this.data.isSaving) return;
    const node = (this.data.auditFlow || []).find(function(n) { return n.canAudit; });
    if (!node) {
      await this.showMessage('不是审批人本人，无权审核！');
      return;
    }
    const resultIndex = this.data.auditResultIndex || 0;
    if (resultIndex <= 0) {
      await this.showMessage('请选择审批结果！');
      return;
    }
    const auditResult = RESULT_OPTIONS[resultIndex];
    const ok = await new Promise(function(resolve) {
      wx.showModal({
        title: '确认审核',
        content: '确实要保存审核吗？',
        confirmColor: '#EC4899',
        success: function(r) { resolve(!!r.confirm); },
        fail: function() { resolve(false); }
      });
    });
    if (!ok) return;

    const detail = this.data.detailInfo || this.data.selected || {};
    const form = Object.assign({}, this.data.form || {});
    this.setData({ isSaving: true });
    try {
      // 字段兼容 LeaveAudit 的 SaveLeaveAuditRequest
      await request(ENDPOINTS.auditSave, {
        id: str(detail.id),
        strID: str(detail.id),
        sequence: node.sequence,
        auditSequence: node.sequence,
        auditResult: auditResult,
        auditOpinion: str(this.data.auditOpinion),
        auditAdvice: str(this.data.auditOpinion),
        advice: str(this.data.auditOpinion),
        'class': str(form.leaveClass || detail.class || detail.Class || ''),
        days: str(form.leaveDays || detail.days || detail.Days || detail.daysText || ''),
        starDate: str(form.dateLeaveFm || detail.starDate || detail.StarDate || detail.starDateText || ''),
        endDate: str(form.dateLeaveTo || detail.endDate || detail.EndDate || detail.endDateText || ''),
        applyLogin: str(detail.login || detail.Login || '')
      });
      wx.showToast({ title: '已完成审核', icon: 'success' });
      this.setData({ isSaving: false });
      this.closeDetail();
      await this.loadList();
    } catch (e) {
      this.setData({ isSaving: false });
      await this.showMessage(e.message || '审核失败');
    }
  },

  onAttachmentTap: function(e) {
    const url = str(e.currentTarget.dataset.url);
    const fileName = str(e.currentTarget.dataset.name);
    if (!url) {
      wx.showToast({ title: '附件地址无效', icon: 'none' });
      return;
    }
    const lower = (fileName || url).toLowerCase();
    if (/\.(jpg|jpeg|png|gif|bmp|webp)$/i.test(lower)) {
      wx.previewImage({ current: url, urls: [url] });
      return;
    }
    wx.showLoading({ title: '打开中…' });
    downloads.downloadFile({
      isCurrent: () => !this._disposed,
      url: url,
      success: function(res) {
        wx.hideLoading();
        if (res.statusCode === 200) {
          wx.openDocument({ filePath: res.tempFilePath, showMenu: true });
        } else {
          wx.showToast({ title: '打开失败', icon: 'none' });
        }
      },
      fail: function() {
        wx.hideLoading();
        wx.showToast({ title: '打开失败', icon: 'none' });
      }
    });
  },

  onAttachSelect: async function(e) {
    if (!this.data.canUpload) {
      wx.showToast({ title: '只有本人、经理、文员有权上传！', icon: 'none' });
      return;
    }
    const files = (e.detail && e.detail.files) || [];
    if (!files.length) return;
    const id = str(this.data.form && this.data.form.id) || str(this.data.selected && this.data.selected.id);
    if (!id) {
      wx.showToast({ title: '请先保存申请后再上传附件', icon: 'none' });
      return;
    }
    const sessionId = auth.getSessionId();
    const app = getApp();
    const base = (app.globalData && app.globalData.apiBaseUrl) || wx.getStorageSync('domainName') || '';
    wx.showLoading({ title: '上传中…' });
    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const filePath = file.path || file.tempFilePath || '';
        if (!filePath) continue;
        await new Promise(function(resolve, reject) {
          wx.uploadFile({
            url: base + ENDPOINTS.upload,
            filePath: filePath,
            name: 'file',
            formData: { sessionId: sessionId, id: id },
            success: function(res) {
              try {
                const body = typeof res.data === 'string' ? JSON.parse(res.data) : (res.data || {});
                if (body.success) resolve(body.data);
                else reject(new Error(body.message || body.msg || '上传失败'));
              } catch (err) {
                reject(err);
              }
            },
            fail: function() { reject(new Error('网络连接失败')); }
          });
        });
      }
      wx.hideLoading();
      wx.showToast({ title: '上传成功', icon: 'success' });
      // 刷新详情附件
      const selected = this.data.selected;
      if (selected) await this.openDetail(selected, this.data.detailMode);
    } catch (err) {
      wx.hideLoading();
      wx.showToast({ title: (err && err.message) || '上传失败', icon: 'none' });
    }
  },

  onDeleteAttach: async function(e) {
    if (!this.data.canDeleteAttachment) {
      wx.showToast({ title: '只有申请人本人可以删除附件', icon: 'none' });
      return;
    }
    const attachId = str(e.currentTarget.dataset.id);
    const fileName = str(e.currentTarget.dataset.name);
    const applyId = str(this.data.form && this.data.form.id) || str(this.data.selected && this.data.selected.id);
    const ok = await new Promise(function(resolve) {
      wx.showModal({
        title: '确认删除',
        content: '确实要删除吗？',
        confirmColor: '#EC4899',
        success: function(r) { resolve(!!r.confirm); },
        fail: function() { resolve(false); }
      });
    });
    if (!ok) return;
    try {
      await request(ENDPOINTS.deleteAttach, {
        id: applyId,
        attachmentId: attachId,
        fileName: fileName
      });
      wx.showToast({ title: '已删除', icon: 'success' });
      const selected = this.data.selected;
      if (selected) await this.openDetail(selected, this.data.detailMode);
    } catch (err) {
      wx.showToast({ title: (err && err.message) || '删除失败', icon: 'none' });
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

}, {"title":"休假申请","customNavigation":true}));
