const cache = require('../../../utils/cache/index');
const pageCache = require('../../../utils/page-cache');
const auth = require('../../../utils/auth');
const avatar = require('../../../utils/avatar');
const createPagination = require('../../../utils/pagination').createPagination;

var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

const HOME_PAGE = '/pages/Home/Home';
const PANEL_MS = 320;
// 内容切换：先柔和收起，再弹性展开（与 wxss keyframes 时长对齐）
const MODE_HIDE_MS = 260;
const MODE_SHOW_MS = 420;
// 前缀棱镜文字切换（与 leaveFacePrism* keyframes 对齐）
const MODE_FACE_ANIM_MS = 520;
// 姓名与展开同步 → 右上胶囊居中插入 → 下方小卡片稍后浮入
const LAP_FADE_MS = 200;
const LAP_EXPAND_MS = 720;
// 相对「展开/顶栏开始」的延迟（姓名不延迟）
const LAP_REMAIN_IN_DELAY_MS = 120;
const LAP_TILES_IN_DELAY_MS = 240;
const INITIAL_SEARCH_OPEN_DELAY_MS = 420;
const DEFAULT_PAGE_SIZE = 50;
const PANEL_TRANSITION = 'transform 320ms cubic-bezier(0.22,0.61,0.36,1)';
const ENDPOINTS = {
  list: '/api/HumanResources/GetLeaveBrowseList',
  options: '/api/HumanResources/GetLeaveBrowseOptions',
  add: '/api/HumanResources/UpsertLeaveBalance',
  update: '/api/HumanResources/UpdateLeaveBalance'
};
const TEXTS = {
  pageTitle: '休假查询', sectionTitle: '休假余额查询', searchTitle: '条件搜索',
  keywordLabel: '关键字', keywordPlaceholder: '搜索姓名、登录名、部门、区域或备注',
  countPrefix: '共 ', countSuffix: ' 条记录', emptyTitle: '暂无休假记录',
  emptySubtitle: '可以调整搜索条件后重新查询', resetBtn: '重置条件', submitBtn: '开始查询',
  loadingMore: '加载中…', noMoreData: '没有更多了', loadListFailed: '加载休假列表失败',
  retryHint: '请检查网络后重试', retryAction: '重试刷新'
};

// 对齐原 LeaveBrowse 搜索弹窗：区域/部门、姓名/登录名前缀选项
const SCOPE_MODE_OPTIONS = [
  { value: 'myarea', label: '区域' },
  { value: 'department', label: '部门' }
];
const PERSON_MODE_OPTIONS = [
  { value: 'name', label: '姓名' },
  { value: 'login', label: '登录名' }
];

function str(value) { return value === null || value === undefined ? '' : String(value).trim(); }
function num(value) {
  const n = Number(value === null || value === undefined || value === '' ? 0 : value);
  return Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
}
function defaultSearch() {
  return { scopeMode: 'myarea', scopeValue: '', personMode: 'name', personValue: '', annual: String(new Date().getFullYear()), keyword: '' };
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
function emptyForm() {
  return { id: '', login: '', workerName: '', annual: '', annualLeave: '', radiationLeave: '', remarks: '' };
}
function formFromSelected(item) {
  if (!item) return emptyForm();
  // 备注保留换行与首尾空格语义：禁止 trim，避免编辑回写异常
  const remarksRaw = item.remarks === null || item.remarks === undefined ? '' : String(item.remarks);
  return {
    id: str(item.id),
    login: str(item.login),
    workerName: str(item.nameText || item.name),
    annual: str(item.annual),
    annualLeave: str(item.annualLeaveText != null ? item.annualLeaveText : item.annualLeave),
    radiationLeave: str(item.radiationText != null ? item.radiationText : item.radiationLeave),
    remarks: remarksRaw
  };
}
function buildDetailChrome(mode, selected, form) {
  if (mode === 'add') {
    return { detailTitle: '新增休假额度', detailSubtitle: '填写员工与年度额度' };
  }
  if (mode === 'edit') {
    const name = str((form && form.workerName) || (selected && selected.nameText) || '');
    const annual = str((form && form.annual) || (selected && selected.annualText) || (selected && selected.annual) || '');
    return {
      detailTitle: '编辑休假额度',
      detailSubtitle: name && annual ? name + ' · ' + annual : (name || annual || '')
    };
  }
  // 查看态姓名/年份已放在顶部 hero，标题区不再重复副标题
  return {
    detailTitle: '休假余额详情',
    detailSubtitle: ''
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
    topNavSideStyle: 'width:' + side + 'px;', topNavTitleWrapStyle: '',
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
      url: base + path, method: 'POST', data: Object.assign({ sessionId: sessionId }, payload || {}),
      success: function(res) {
        if (!cache.isCurrent(requestToken)) { const e = new Error('请求上下文已失效'); e.discarded = true; reject(e); return; }
        const body = res.data || {};
        if (body.success) resolve(body.data || {});
        else { if (body.resultType === 'session_invalid') auth.clearSession(); reject(new Error(body.message || body.msg || '请求失败')); }
      },
      fail: function() { reject(new Error('网络连接失败，请稍后重试')); }
    });
  });
}
function mapCard(item, index) {
  const department = str(item.department);
  const myArea = str(item.myArea);
  const remaining = Number(item.remainingDays || 0);
  const accentStyle = remaining < 0
    ? 'background:linear-gradient(180deg,#F43F5E,#FB7185);'
    : (remaining === 0
      ? 'background:linear-gradient(180deg,#F59E0B,#FACC15);'
      : 'background:linear-gradient(180deg,#0EA5E9,#38BDF8);');
  const avatarUrl = avatar.normalizeAvatarUrl(item.photoFile || item.PhotoFile || '') || avatar.DEFAULT_AVATAR;
  return Object.assign({}, item, {
    id: str(item.id) || str(item.login) + '-' + str(item.annual) + '-' + index,
    nameText: str(item.name) || str(item.login) || '未命名员工', annualText: str(item.annual) || '未设置年度',
    departmentText: department === '技术部' && myArea ? department + ' / ' + myArea : (department || '—'),
    avatarUrl: avatarUrl,
    availableText: num(item.availableTotal), remainingText: num(item.remainingDays), annualLeaveText: num(item.annualLeave),
    radiationText: num(item.radiationLeave), swapText: num(item.swapLeaveDays), usedText: num(item.usedTotal),
    usedPersonalText: num(item.usedPersonal), usedSickText: num(item.usedSick),
    usedMarriageText: num(item.usedMarriage), usedMaternityText: num(item.usedMaternity),
    usedPaternityText: num(item.usedPaternity), usedBereavementText: num(item.usedBereavement),
    usedOtherText: num(item.usedOther),
    accentStyle: accentStyle,
    // 年度胶囊与卡片主题色（accent 天蓝）对齐，避免灰胶囊与卡片脱节
    pillStyle: 'background:rgba(14,165,233,0.16);color:#0369A1;',
    cardSurfaceStyle: 'background:linear-gradient(145deg,rgba(255,255,255,0.96) 0%,rgba(248,250,252,0.94) 100%);border:1rpx solid rgba(226,232,240,0.92);box-shadow:inset 0 1rpx 0 rgba(255,255,255,0.9),0 12rpx 28rpx rgba(148,163,184,0.08);'
  });
}

/** 预览用年份：未选 / All 时默认当前自然年 */
function resolvePreviewAnnual(annual) {
  const a = str(annual);
  if (a && a.toLowerCase() !== 'all') return a;
  return String(new Date().getFullYear());
}

/** 新增抽屉顶部预览：按 login + 年份精确匹配列表；无则空态 */
function emptyAddPreview(emptyText, nameText, annualText) {
  return {
    hasData: false,
    emptyText: emptyText || '请先选择员工，预览其假期额度',
    nameText: str(nameText),
    annualText: str(annualText),
    remainingText: '—',
    annualLeaveText: '—',
    radiationText: '—',
    swapText: '—',
    availableText: '—',
    usedPersonalText: '—',
    usedSickText: '—',
    usedOtherText: '—'
  };
}
function buildAddPreview(listData, login, annual, workerName) {
  const loginKey = str(login);
  const annualKey = resolvePreviewAnnual(annual);
  const nameHint = str(workerName);
  if (!loginKey) {
    return emptyAddPreview('请先选择员工，预览其假期额度', '', annualKey);
  }
  const list = listData || [];
  // 仅 login + 年份精确匹配，不再回退到该人其它年度
  const item = list.find(function(row) {
    return str(row.login) === loginKey && str(row.annual) === annualKey;
  }) || null;
  const who = nameHint || loginKey;
  if (!item) {
    return emptyAddPreview(
      who + ' · ' + annualKey + ' 年暂无假期数据',
      who,
      annualKey
    );
  }
  return {
    hasData: true,
    emptyText: '',
    nameText: str(item.nameText || item.name || nameHint || loginKey),
    // 顶部年份与选择器一致（默认当前年 / 所选年）
    annualText: annualKey,
    remainingText: item.remainingText != null ? item.remainingText : num(item.remainingDays),
    annualLeaveText: item.annualLeaveText != null ? item.annualLeaveText : num(item.annualLeave),
    radiationText: item.radiationText != null ? item.radiationText : num(item.radiationLeave),
    swapText: item.swapText != null ? item.swapText : num(item.swapLeaveDays),
    availableText: item.availableText != null ? item.availableText : num(item.availableTotal),
    usedPersonalText: item.usedPersonalText != null ? item.usedPersonalText : num(item.usedPersonal),
    usedSickText: item.usedSickText != null ? item.usedSickText : num(item.usedSick),
    usedOtherText: item.usedOtherText != null ? item.usedOtherText : num(item.usedOther)
  };
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  behaviors: [overlayBackIntercept],

  data: {
    texts: TEXTS, skeletonRows: [0,1,2], topNavShellStyle: '', topNavRowStyle: '', topNavSideStyle: '', topNavTitleWrapStyle: '', topNavPlaceholderStyle: '',
    pageLockStyle: '', pageContentLockStyle: '', isEntered: false, isLoading: true, hasLoaded: false, listData: [], totalCount: 0,
    canManage: false, optionsLoaded: false, hasListError: false, listLoadState: 'hidden',
    areaOptions: ['All'], departmentOptions: ['All'], scopeValueOptions: ['All'],
    workerOptions: [{ name: '请选择', login: '', department: '' }], annualOptions: ['All'],
    scopeModeOptions: SCOPE_MODE_OPTIONS, personModeOptions: PERSON_MODE_OPTIONS,
    scopeModeIndex: 0, personModeIndex: 0, scopeValueIndex: 0, annualIndex: 0,
    // 前缀双层面：A=默认态，B=切换态；class 驱动棱镜动画
    scopeFaceAText: '区域', scopeFaceBText: '部门',
    scopeFaceAClass: 'is-show', scopeFaceBClass: 'is-hide',
    scopePrefixWide: false, scopePrefixBump: false,
    personFaceAText: '姓名', personFaceBText: '登录名',
    personFaceAClass: 'is-show', personFaceBClass: 'is-hide',
    personPrefixWide: false, personPrefixBump: false,
    pageNo: 1, hasMore: false, isLoadingMore: false,
    searchForm: defaultSearch(), appliedSearchForm: defaultSearch(),
    searchVisible: false, searchEntered: false, searchPanelStyle: panelStyle('100%', PANEL_TRANSITION), searchBackdropStyle: backdropStyle(0),
    detailVisible: false, detailEntered: false, detailPanelStyle: panelStyle('100%', PANEL_TRANSITION), detailBackdropStyle: backdropStyle(0),
    detailMode: 'view', contentPhase: 'shown', detailTitle: '休假余额详情', detailSubtitle: '', detailScrollTop: 0,
    selected: null, formMode: 'add', form: emptyForm(), isSaving: false,
    addPreview: emptyAddPreview(),
    lapPhase: 'empty',
    lapHeadFade: 'in',
    lapRemainFade: 'in',
    lapTilesFade: 'in'
  },
  onLoad: function() { this._pageScrollTop = 0; this.syncNavLayout(); this.loadOptions(); this.prepareInitialSearchDialog(); },
  onReady: function() { this.openInitialSearchDialog(); },
  onShow: function() { this.syncNavLayout(); },
  onPullDownRefresh: function() { this.loadList(); },
  onReachBottom: function() {
    if (this.data.searchVisible || this.data.detailVisible) return;
    this.getListPagination().loadMore();
  },
  onPageScroll: function(e) { if (!this.data.searchVisible && !this.data.detailVisible) this._pageScrollTop = Math.max(0, Number(e.scrollTop) || 0); },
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
    clearTimeout(this._lapAnimTimer);
    clearTimeout(this._lapFadeTimer);
    clearTimeout(this._lapRemainTimer);
    clearTimeout(this._lapTilesTimer);
  },
  syncNavLayout: function() { this.setData(navLayout()); },
  triggerContentEnter: function() { clearTimeout(this._enterTimer); this.setData({isEntered:false}); this._enterTimer=setTimeout(function(){this.setData({isEntered:true});}.bind(this),80); },
  prepareInitialSearchDialog:function(){this._initialSearchPromptActive=true;if(!this.data.hasLoaded&&!this.data.isLoading)this.setData({isLoading:true});},
  openInitialSearchDialog:function(){
    if(!this._initialSearchPromptActive)return;
    clearTimeout(this._initialSearchTimer);
    wx.nextTick(function(){this._initialSearchTimer=setTimeout(function(){if(!this.data.searchVisible&&!this.data.hasLoaded)this.openSearchDialog();else this._initialSearchPromptActive=false;}.bind(this),INITIAL_SEARCH_OPEN_DELAY_MS);}.bind(this));
  },
  lockPageScroll: function() {
    const top=Math.max(0,Number(this._pageScrollTop)||0); this._lockTop=top;
    const style='overflow:hidden;height:100vh;position:fixed;left:0;right:0;top:-'+top+'px;width:100%;'; this.setData({pageLockStyle:style,pageContentLockStyle:style});
  },
  releasePageScrollLock: function() { const top=this._lockTop||0; this.setData({pageLockStyle:'',pageContentLockStyle:''},function(){wx.nextTick(function(){wx.pageScrollTo({scrollTop:top,duration:0});});}); },
  openPanel: function(name, extra) {
    clearTimeout(this._panelTimer);
    this.lockPageScroll();
    this._drag = null;
    const data = Object.assign({}, extra || {});
    data[name + 'Visible'] = true;
    data[name + 'Entered'] = false;
    data[name + 'PanelStyle'] = panelStyle('100%', PANEL_TRANSITION);
    if (name === 'detail') {
      data.detailBackdropStyle = backdropStyle(0);
    } else if (name === 'search') {
      data.searchBackdropStyle = backdropStyle(0);
    }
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
    this._drag = null;
    const next = {};
    next[name + 'Entered'] = false;
    next[name + 'PanelStyle'] = panelStyle('100%', PANEL_TRANSITION);
    if (name === 'detail') next.detailBackdropStyle = backdropStyle(0);
    if (name === 'search') next.searchBackdropStyle = backdropStyle(0);
    this.setData(next);
    this._panelTimer = setTimeout(function() {
      const done = {};
      done[name + 'Visible'] = false;
      if (name === 'detail') {
        done.detailMode = 'view';
        done.contentPhase = 'shown';
        done.isSaving = false;
      }
      this.setData(done, function() {
        this.releasePageScrollLock();
        if (typeof afterClose === 'function') afterClose.call(this);
      });
    }.bind(this), PANEL_MS);
  },
  handlePanelTouchStart: function(e) { const t=e.touches&&e.touches[0],name=e.currentTarget.dataset.panel;if(t&&name)this._drag={name:name,x:+t.clientX||0,y:+t.clientY||0,offset:0}; },
  handlePanelTouchMove: function(e) { if(!this._drag)return;const t=e.touches&&e.touches[0];if(!t)return;const o=Math.max(0,(+t.clientY||0)-this._drag.y);this._drag.offset=o;const n={};n[this._drag.name+'PanelStyle']=panelStyle(o,'none');this.setData(n); },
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
  // ─── 列表分页：使用公共工具统一处理查询快照、追加、重试和过期响应 ───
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
      // 重试期间保留失败态，直到新请求成功；查询快照由分页工具保存。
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
    this.loadList();
  },
  onSearchFieldInput: function(e) {
    this.setData({ ['searchForm.' + e.currentTarget.dataset.field]: str(e.detail.value) });
  },
  // 方案1：前缀切换 + 棱镜文字动画 + 宽度弹性；⇄ 跟模式保持旋转
  onScopeModeToggle: function() {
    if (this._scopeFaceBusy) return;
    const mode = this.data.searchForm.scopeMode === 'department' ? 'myarea' : 'department';
    const toB = mode === 'department';
    const scopeValueOptions = buildScopeValueOptions(mode, this.data.areaOptions, this.data.departmentOptions);
    this._scopeFaceBusy = true;
    if (this._scopeFaceTimer) clearTimeout(this._scopeFaceTimer);
    if (this._scopeBumpTimer) clearTimeout(this._scopeBumpTimer);
    // A 出 / B 进，或反向；同步业务 mode 与 ⇄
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
    if (this._personBumpTimer) clearTimeout(this._personBumpTimer);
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
      selected: selected,
      formMode: 'edit',
      form: formFromSelected(selected),
      detailScrollTop: 0,
      isSaving: false
    }, chrome));
  },
  closeDetail: function() {
    if (this.data.isSaving) return;
    this.closePanel('detail');
  },
  // 抽屉内 view ↔ edit/add 内容切换（淡出后换内容再淡入，不关抽屉）
  switchDetailMode: function(mode, extra) {
    if (this.data.isSaving || this._modeSwitching) return;
    const nextMode = mode || 'view';
    if (nextMode === this.data.detailMode && !extra) return;
    this._modeSwitching = true;
    clearTimeout(this._modeTimer);
    clearTimeout(this._modeShowTimer);
    this.setData({ contentPhase: 'hiding' });
    this._modeTimer = setTimeout(function() {
      const form = (extra && extra.form) || this.data.form;
      const selected = (extra && Object.prototype.hasOwnProperty.call(extra, 'selected'))
        ? extra.selected
        : this.data.selected;
      const chrome = buildDetailChrome(nextMode, selected, form);
      const payload = Object.assign({
        detailMode: nextMode,
        contentPhase: 'showing',
        detailScrollTop: 0,
        formMode: nextMode === 'add' ? 'add' : 'edit'
      }, chrome, extra || {});
      // 强制 scroll-top 先置非 0 再回 0，确保小程序重新滚到顶部
      payload.detailScrollTop = 1;
      this.setData(payload, function() {
        this.setData({ detailScrollTop: 0 });
      }.bind(this));
      this._modeShowTimer = setTimeout(function() {
        this.setData({ contentPhase: 'shown' });
        this._modeSwitching = false;
      }.bind(this), MODE_SHOW_MS);
    }.bind(this), MODE_HIDE_MS);
  },
  enterEditMode: function() {
    const item = this.data.selected;
    if (!item) return;
    const form = formFromSelected(item);
    this._remarksDraft = form.remarks || '';
    this.switchDetailMode('edit', {
      formMode: 'edit',
      form: form
    });
  },
  cancelEditMode: function() {
    if (this.data.isSaving) return;
    // 新增取消直接关抽屉；维护取消回到详情查看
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
      await this.showMessage('新增休假所需数据加载失败，请稍后重试。');
      return;
    }
    if (!this.data.canManage) {
      wx.showModal({ title: '提示', content: '只有经理、财务、文员有权限新增休假！', showCancel: false, confirmColor: '#EC4899' });
      return;
    }
    const form = Object.assign(emptyForm(), {
      annual: String(new Date().getFullYear())
    });
    this._remarksDraft = '';
    const chrome = buildDetailChrome('add', null, form);
    this.openPanel('detail', Object.assign({
      detailMode: 'add',
      contentPhase: 'shown',
      selected: null,
      formMode: 'add',
      form: form,
      detailScrollTop: 0,
      isSaving: false,
      addPreview: emptyAddPreview('请先选择员工，预览其假期额度'),
      lapPhase: 'empty',
      lapHeadFade: 'in',
      lapRemainFade: 'in',
      lapTilesFade: 'in'
    }, chrome));
  },
  /**
   * 时序：展开 + 姓名同步 → 右上胶囊（居中时刻）→ 下方小卡片（更晚更慢）
   */
  applyAddPreview: function(preview, extra) {
    const next = preview || emptyAddPreview();
    const was = !!(this.data.addPreview && this.data.addPreview.hasData);
    const now = !!next.hasData;
    const extraPatch = extra || {};
    if (this._lapAnimTimer) {
      clearTimeout(this._lapAnimTimer);
      this._lapAnimTimer = null;
    }
    if (this._lapFadeTimer) {
      clearTimeout(this._lapFadeTimer);
      this._lapFadeTimer = null;
    }
    if (this._lapRemainTimer) {
      clearTimeout(this._lapRemainTimer);
      this._lapRemainTimer = null;
    }
    if (this._lapTilesTimer) {
      clearTimeout(this._lapTilesTimer);
      this._lapTilesTimer = null;
    }
    const self = this;
    // 启动：姓名立即 in，胶囊/小卡片按延迟 in（相对同一 t0）
    function startStaggerIn() {
      self.setData({ lapHeadFade: 'in' });
      self._lapRemainTimer = setTimeout(function() {
        self.setData({ lapRemainFade: 'in' });
      }, LAP_REMAIN_IN_DELAY_MS);
      self._lapTilesTimer = setTimeout(function() {
        self.setData({ lapTilesFade: 'in' });
      }, LAP_TILES_IN_DELAY_MS);
    }
    // 姓名切换（有数据→有数据）
    if (was && now) {
      this.setData(Object.assign({}, extraPatch, {
        lapHeadFade: 'out',
        lapRemainFade: 'out',
        lapTilesFade: 'out'
      }));
      this._lapFadeTimer = setTimeout(function() {
        self.setData(Object.assign({}, extraPatch, {
          addPreview: next,
          lapPhase: 'expanded',
          lapHeadFade: 'hold',
          lapRemainFade: 'hold',
          lapTilesFade: 'hold'
        }));
        self._lapAnimTimer = setTimeout(function() {
          startStaggerIn();
        }, 40);
      }, LAP_FADE_MS);
      return;
    }
    if (!was && now) {
      // 空→有：展开 + 姓名同步；胶囊夹在中间；小卡片最晚
      this.setData(Object.assign({}, extraPatch, {
        addPreview: next,
        lapPhase: 'expand-from',
        lapHeadFade: 'hold',
        lapRemainFade: 'hold',
        lapTilesFade: 'hold'
      }));
      this._lapAnimTimer = setTimeout(function() {
        self.setData({ lapPhase: 'expanded' });
        startStaggerIn();
      }, 40);
      return;
    }
    if (was && !now) {
      this.setData(Object.assign({}, extraPatch, {
        lapHeadFade: 'out',
        lapRemainFade: 'out',
        lapTilesFade: 'out',
        lapPhase: 'collapse'
      }));
      this._lapFadeTimer = setTimeout(function() {
        self.setData(Object.assign({}, extraPatch, {
          addPreview: next,
          lapPhase: 'empty',
          lapHeadFade: 'hold',
          lapRemainFade: 'hold',
          lapTilesFade: 'hold'
        }));
        self._lapAnimTimer = setTimeout(function() {
          self.setData({ lapHeadFade: 'in' });
        }, 40);
      }, LAP_EXPAND_MS);
      return;
    }
    this.setData(Object.assign({}, extraPatch, {
      addPreview: next,
      lapPhase: 'empty',
      lapHeadFade: 'in',
      lapRemainFade: 'in',
      lapTilesFade: 'in'
    }));
  },
  // 根据已选员工 + 年度刷新新增预览区
  refreshAddPreview: function(formOverride) {
    const form = formOverride || this.data.form || emptyForm();
    const preview = buildAddPreview(
      this.data.listData,
      form.login,
      form.annual,
      form.workerName
    );
    this.applyAddPreview(preview);
  },
  onFormInput: function(e) {
    const field = e.currentTarget.dataset.field;
    const raw = e.detail.value == null ? '' : String(e.detail.value);
    // 备注：输入中不 setData 回写，避免受控 textarea 换行时内容翻倍
    if (field === 'remarks') {
      if (this.data.form) this.data.form.remarks = raw;
      this._remarksDraft = raw;
      return;
    }
    this.setData({ ['form.' + field]: raw });
  },
  // 失焦再同步渲染层（此时回写安全）
  onRemarksBlur: function(e) {
    const raw = e.detail.value == null
      ? (this._remarksDraft != null ? this._remarksDraft : ((this.data.form && this.data.form.remarks) || ''))
      : String(e.detail.value);
    this._remarksDraft = raw;
    if (this.data.form) this.data.form.remarks = raw;
    this.setData({ 'form.remarks': raw });
  },
  onFormPickerChange: function(e) {
    const field = e.currentTarget.dataset.field;
    const index = +e.detail.value || 0;
    if (field === 'login') {
      const worker = this.data.workerOptions[index] || {};
      const login = index === 0 ? '' : str(worker.login);
      const workerName = index === 0 ? '' : str(worker.name);
      const nextForm = Object.assign({}, this.data.form, { login: login, workerName: workerName });
      const preview = buildAddPreview(this.data.listData, login, nextForm.annual, workerName);
      this.applyAddPreview(preview, {
        'form.login': login,
        'form.workerName': workerName
      });
      return;
    }
    if (field === 'annual') {
      const annual = index === 0 ? '' : str(this.data.annualOptions[index]);
      const form = this.data.form || emptyForm();
      const preview = buildAddPreview(this.data.listData, form.login, annual, form.workerName);
      this.applyAddPreview(preview, { 'form.annual': annual });
      return;
    }
    this.setData({ ['form.' + field]: index === 0 ? '' : str(this.data.annualOptions[index]) });
  },
  showMessage: function(content) {
    return new Promise(function(resolve) {
      wx.showModal({ title: '提示', content: content, showCancel: false, confirmColor: '#EC4899', complete: resolve });
    });
  },
  saveForm: async function() {
    if (this.data.isSaving) return;
    if (!this.data.canManage) {
      await this.showMessage('只有经理、财务、文员才有权限！');
      return;
    }
    // 备注可能仅存在于 _remarksDraft / 非 setData 路径，保存前强制合并
    const f = Object.assign({}, this.data.form || emptyForm());
    if (this._remarksDraft != null) f.remarks = this._remarksDraft;
    else if (this.data.form && this.data.form.remarks != null) f.remarks = this.data.form.remarks;
    const isAdd = this.data.detailMode === 'add' || this.data.formMode === 'add';
    if (isAdd) {
      let message = '';
      if (!str(f.login)) message += '请选择姓名！';
      if (!str(f.annual)) message += '请选择年度！';
      if (!str(f.annualLeave) && !str(f.radiationLeave)) message += '放射假和年假天数不能都为空！';
      if (message) {
        await this.showMessage(message);
        return;
      }
      const ok = await new Promise(function(resolve) {
        wx.showModal({
          title: '确认保存',
          content: '确实要保存休假信息吗？',
          confirmColor: '#EC4899',
          success: function(r) { resolve(!!r.confirm); },
          fail: function() { resolve(false); }
        });
      });
      if (!ok) return;
    }
    this.setData({ isSaving: true });
    try {
      const result = await request(isAdd ? ENDPOINTS.add : ENDPOINTS.update, f);
      wx.showToast({ title: result.message || '已成功保存', icon: 'success' });
      await this.loadOptions();
      await this.loadList();
      // 先释放 isSaving，否则 switchDetailMode / closeDetail 会被拦截
      this.setData({ isSaving: false });
      if (isAdd) {
        this.closeDetail();
      } else {
        // 维护成功后用最新列表回填 selected，再动画回到查看态
        const id = str(f.id);
        const login = str(f.login);
        const annual = str(f.annual);
        const source = this.data.listData || [];
        const refreshed = source.find(function(item) {
          return (id && str(item.id) === id) || (str(item.login) === login && str(item.annual) === annual);
        }) || null;
        if (refreshed) {
          this.switchDetailMode('view', {
            selected: refreshed,
            form: formFromSelected(refreshed)
          });
        } else {
          this.closeDetail();
        }
      }
    } catch (e) {
      this.setData({ isSaving: false });
      await this.showMessage(e.message || '保存时出错！请刷新页面，重新操作。');
    }
  },
  noop: function() {},
  goBack: function() {
    const pages = getCurrentPages();
    if (pages.length > 1) wx.navigateBack({ delta: 1 });
    else wx.reLaunch({ url: HOME_PAGE });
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

}, {"title":"休假查询","customNavigation":true}));
