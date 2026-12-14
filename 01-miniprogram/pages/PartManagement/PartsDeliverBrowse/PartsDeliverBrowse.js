'use strict';

const auth = require('../../../utils/auth');
const common = require('../../Apply/quickapply/common');
const { withPageAuth } = require('../../../utils/page-auth');
const { createPagination } = require('../../../utils/pagination');
const overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');
const warehouseActions = require('./warehouse-actions')(setTimeout, clearTimeout);

const ROUTE = '/pages/PartManagement/PartsDeliverBrowse/PartsDeliverBrowse';
const API = '/api/PartsDeliver/';
const STATUS_OPTIONS = ['原返', '良返', '售返', '售未', '售租', '续借', 'DOA', '归还', '移库'];
const FLOW_FIELDS = [
  { key: 'delivered', label: '已发货' }, { key: 'signed', label: '已签收' },
  { key: 'confirmed', label: '已确认' }, { key: 'returned', label: '已返回' },
  { key: 'returnSigned', label: '已回签' }, { key: 'writtenOff', label: '已销账' }
];
const DATE_FIELDS = [
  { key: 'outDate', label: '出库' }, { key: 'deliveryDate', label: '发货' },
  { key: 'signDate', label: '签收' }, { key: 'confirmDate', label: '确认' },
  { key: 'returnDate', label: '返回' }, { key: 'returnSignDate', label: '回签' },
  { key: 'writeoffDate', label: '销账' }
];
const DRAWER_ANIMATION_MS = 320;
const DRAWER_CLOSE_THRESHOLD = 72;
const EASING = 'cubic-bezier(0.22, 0.61, 0.36, 1)';
const PANEL_TRANSITION = 'transform ' + DRAWER_ANIMATION_MS + 'ms ' + EASING;
const BACKDROP_TRANSITION = 'opacity ' + DRAWER_ANIMATION_MS + 'ms ' + EASING;
const text = common.normalizeString;
const display = value => text(value) || '—';
const clone = value => JSON.parse(JSON.stringify(value));

function emptyForm() {
  return {
    partsSelector: 'PartsNo', name: '', snSelector: 'CAPTCHA', serialNumber: '',
    area: 'All', worker: 'All', customerName: '', models: [], statuses: [], refNo: '', deliveryNo: '',
    outDateFrom: '', outDateTo: '', writeoffDateFrom: '', writeoffDateTo: '',
    delivered: '', signed: '', confirmed: '', returned: '', returnSigned: '', writtenOff: ''
  };
}
function buildDrawerPanelStyle(translateY, transition) {
  const normalized = typeof translateY === 'number' ? Math.max(0, translateY) + 'px' : translateY;
  return 'transform: translate3d(0, ' + normalized + ', 0); transition: ' + (transition || 'none') + ';';
}
function buildDrawerBackdropStyle(progress, transition) {
  return 'opacity: ' + Math.max(0, Math.min(1, Number(progress) || 0)).toFixed(3) + '; transition: ' + (transition || 'none') + ';';
}
function decorateOrders(orders, loadedCount) {
  return orders.map((order, index) => ({
    ...order,
    key: text(order.deliveryNo) || 'order-' + (loadedCount + index),
    sequence: String(loadedCount + index + 1).padStart(2, '0'),
    deliveryNoText: display(order.deliveryNo), refNoText: display(order.refNo),
    customerNameText: display(order.customerName), modelText: display(order.apparatusModel),
    areaText: display(order.area), applicantText: display(order.applicant),
    parts: (order.parts || []).map((part, partIndex) => ({
      ...part, key: String(partIndex), nameText: display(part.partsName), numberText: display(part.partsNo),
      serialText: display(part.seriesNo), captchaText: display(part.captcha), quantityText: display(part.qty),
      operatorText: display(part.operator), statusText: text(part.status) || '未标注',
      tone: !text(part.status) ? 'pending' : text(part.status).includes('售') ? 'sale' : 'returned',
      dates: DATE_FIELDS.map(field => ({
        key: field.key, label: field.label, done: !!text(part[field.key]),
        // 旧视图也返回英文月份等文本，只有 ISO 日期可安全裁为十位。
        value: /^\d{4}-\d{2}-\d{2}/.test(text(part[field.key])) ? text(part[field.key]).slice(0, 10) : display(part[field.key])
      }))
    }))
  }));
}
function filterSummary(form) {
  const items = [];
  if (text(form.name)) items.push((form.partsSelector === 'PartsName' ? '名称 ' : '部品号 ') + text(form.name));
  if (text(form.serialNumber)) items.push((form.snSelector === 'SeriesNo' ? '序列号 ' : '防伪号 ') + text(form.serialNumber));
  if (form.area !== 'All') items.push(form.area);
  if (form.worker !== 'All') items.push('申请人 ' + form.worker);
  if (text(form.customerName)) items.push(form.customerName);
  if (form.models.length) items.push('型号 ' + form.models.join('、'));
  if (form.statuses.length) items.push(form.statuses.join('、'));
  if (text(form.refNo)) items.push('RefNo ' + text(form.refNo));
  if (text(form.deliveryNo)) items.push('出库单 ' + text(form.deliveryNo));
  if (form.outDateFrom || form.outDateTo) items.push('出库 ' + (form.outDateFrom || '不限') + ' ～ ' + (form.outDateTo || '不限'));
  if (form.writeoffDateFrom || form.writeoffDateTo) items.push('销账 ' + (form.writeoffDateFrom || '不限') + ' ～ ' + (form.writeoffDateTo || '不限'));
  FLOW_FIELDS.forEach(field => { if (form[field.key]) items.push(field.label + '：' + (form[field.key] === 'Y' ? '是' : '否')); });
  return items;
}

Page(withPageAuth({
  behaviors: [overlayBackIntercept],
  data: {
    ...warehouseActions.data,
    pageTitle: '出库部品', listData: [], totalCount: 0, totalPartCount: 0,
    isLoading: false, isLoadingMore: false, hasLoaded: false, hasListError: false,
    listErrorMessage: '', listLoadState: 'hidden', isEntered: false, skeletonRows: [0, 1],
    filterVisible: false, filterEntered: false,
    filterPanelStyle: buildDrawerPanelStyle('100%', PANEL_TRANSITION),
    filterBackdropStyle: buildDrawerBackdropStyle(0, BACKDROP_TRANSITION),
    form: emptyForm(), appliedChips: [], partsSelectorLabels: ['PartsNo 包含', 'PartsName 包含'],
    snSelectorLabels: ['防伪号包含', '序列号包含'],
    areas: ['All'], areaLabels: ['不限区域'], areaIndex: 0,
    workers: [{ value: 'All', label: '不限申请人' }], workerIndex: 0,
    models: [], modelChoices: [], modelsExpanded: false, modelKeyword: '',
    statusChoices: STATUS_OPTIONS.map(value => ({ value, selected: false })),
    flows: FLOW_FIELDS.map(field => ({ ...field, value: '' })),
    flowOptions: [{ value: '', label: '不限' }, { value: 'Y', label: '是' }, { value: 'N', label: '否' }],
    optionsLoading: false, optionsError: '', showScrollTop: false
  },

  onLoad() {
    this._disposed = false;
    this._optionsSeq = 0;
    this._appliedForm = emptyForm();
    this.setData(common.getNavLayout());
    // 旧查询页进页只加载筛选选项，用户提交后才执行列表查询。
    this.loadOptions();
    this.saveUsedLog();
  },
  onReady() {
    this._enterTimer = setTimeout(() => { if (!this._disposed) this.setData({ isEntered: true }); }, 80);
  },
  onShow() { this.setData(common.getNavLayout()); this.warehouseOnShow(); },
  onHide() { this.warehouseOnHide(); },
  onUnload() {
    this._disposed = true;
    this.disposeWarehouse();
    this._optionsSeq += 1;
    if (this._pagination) this._pagination.dispose();
    ['_enterTimer', '_filterCloseTimer', '_drawerSettleTimer'].forEach(key => { clearTimeout(this[key]); this[key] = null; });
    this._drawerSettleQueue = [];
  },
  onPullDownRefresh() {
    if (this.data.filterVisible || this.data.warehouseVisible || !this._activeQuery) { wx.stopPullDownRefresh(); return; }
    return this.getPagination().reload(this._activeQuery);
  },
  onReachBottom() { if (!this.data.filterVisible && !this.data.warehouseVisible && this._activeQuery) return this.getPagination().loadMore(); },
  onPageScroll(event) {
    const visible = Number(event.scrollTop) > 400;
    if (!this._disposed && visible !== this.data.showScrollTop) this.setData({ showScrollTop: visible });
  },
  scrollToTop() { wx.pageScrollTo({ scrollTop: 0, duration: 300 }); },

  requestApi(path, payload) {
    const context = auth.captureSessionContext();
    return common.requestQuickApplyApi(path, payload).then(result => {
      if (this._disposed || !auth.isCurrentSession(context)) throw Object.assign(new Error('请求已失效'), { discarded: true });
      if (result.success !== true) {
        const error = new Error(result.msg || '查询失败，请重试');
        error.result = result;
        error.sessionContext = context;
        throw error;
      }
      return result.data || {};
    });
  },
  handleRequestError(error) {
    if (!error || error.discarded || this._disposed) return;
    const result = error.result || {};
    if (['session_invalid', 'bind_required'].includes(result.resultType)) {
      auth.handleUnauthorized({ route: ROUTE, context: error.sessionContext, message: result.msg, isCurrent: () => !this._disposed });
    }
  },
  saveUsedLog() {
    const device = { platform: 'miniprogram', width: '', height: '', mobile: '', phone: '', os: '', tablet: '' };
    try {
      const info = typeof wx.getSystemInfoSync === 'function' ? wx.getSystemInfoSync() : {};
      Object.assign(device, {
        platform: text(info.platform) || 'miniprogram', width: text(info.screenWidth), height: text(info.screenHeight),
        mobile: [info.brand, info.model].filter(Boolean).join(' '), phone: text(info.model), os: text(info.system)
      });
    } catch (error) { /* 系统信息不可用时仍可记录页面访问。 */ }
    return this.requestApi('/api/Document/SaveUsedlog', { page: ROUTE, ...device }).catch(error => this.handleRequestError(error));
  },
  getPagination() {
    if (!this._pagination) this._pagination = createPagination({
      pageSize: 20, fetchPage: request => this.fetchPage(request),
      onChange: (state, event) => this.applyPagination(state, event)
    });
    return this._pagination;
  },
  fetchPage(request) {
    return this.requestApi(API + 'GetBrowseList', {
      filters: request.query.filters, pageNo: request.pageNo, pageSize: request.pageSize
    }).then(data => {
      const list = decorateOrders(data.list || [], request.loadedCount);
      // 页码、总单数及 hasMore 直接沿用后端；部品记录数独立保存，不参与按单分页。
      const result = { list, pageNo: data.pageNo, pageSize: data.pageSize, totalCount: data.totalCount, hasMore: data.hasMore };
      // 分页工具复制数组后仍保留卡片对象引用，首条随当前有效响应带回摘要。
      list.forEach(item => { item.queryPartCount = Number(data.totalPartCount) || 0; });
      return result;
    });
  },
  applyPagination(state, event) {
    if (!event.isCurrent()) return;
    let listLoadState = 'hidden';
    if (state.list.length && !state.isLoading) {
      listLoadState = state.isLoadingMore ? 'loading' : state.errorPhase === 'more' ? 'error' : !state.hasMore ? 'finished' : 'hidden';
    }
    const patch = {
      isLoading: state.isLoading, isLoadingMore: state.isLoadingMore,
      hasListError: state.errorPhase === 'reload', listLoadState,
      listErrorMessage: state.error ? state.error.message || '查询失败，请重试' : ''
    };
    if (event.type !== 'start') Object.assign(patch, {
      listData: state.list, totalCount: state.totalCount, hasLoaded: state.hasLoaded,
      totalPartCount: state.list.length ? state.list[state.list.length - 1].queryPartCount : 0
    });
    this.setData(patch);
    if (event.type === 'error') this.handleRequestError(state.error);
    if (event.type !== 'start') wx.stopPullDownRefresh();
  },
  retryList() { return this.getPagination().retry(); },

  loadOptions() {
    const sequence = ++this._optionsSeq;
    const area = this.data.form.area;
    this.setData({ optionsLoading: true, optionsError: '' });
    return this.requestApi(API + 'GetSearchOptions', { area }).then(data => {
      this.runAfterDrawerSettled(() => {
        if (this._disposed || sequence !== this._optionsSeq || area !== this.data.form.area) return;
        const areas = ['All'].concat((data.areas || []).filter(item => item !== 'All'));
        const workers = [{ value: 'All', label: '不限申请人' }].concat(data.workers || []);
        this.setData({
          areas, areaLabels: areas.map(value => value === 'All' ? '不限区域' : value), workers,
          models: data.models || [], optionsLoading: false, optionsError: ''
        });
        this._optionsArea = area;
        this.syncForm();
      });
    }).catch(error => {
      if (this._disposed || sequence !== this._optionsSeq || error.discarded) return;
      this.handleRequestError(error);
      this.setData({ optionsLoading: false, optionsError: error.message || '筛选选项加载失败，请重试' });
    });
  },
  syncForm(form) {
    form = form || this.data.form;
    const keyword = text(this.data.modelKeyword).toLowerCase();
    // 已选型号不因区域切换或选项请求而丢失，对齐旧页保留具体型号选择的行为。
    const models = Array.from(new Set(form.models.concat(this.data.models)));
    this.setData({
      form,
      areaIndex: Math.max(0, this.data.areas.indexOf(form.area)),
      workerIndex: Math.max(0, this.data.workers.findIndex(item => item.value === form.worker)),
      statusChoices: STATUS_OPTIONS.map(value => ({ value, selected: form.statuses.includes(value) })),
      modelChoices: models.filter(value => !keyword || value.toLowerCase().includes(keyword)).map(value => ({ value, selected: form.models.includes(value) })),
      flows: FLOW_FIELDS.map(field => ({ ...field, value: form[field.key] }))
    });
  },
  onTextInput(event) {
    const field = event.currentTarget.dataset.field;
    if (!Object.prototype.hasOwnProperty.call(this.data.form, field)) return;
    this.setData({ form: { ...this.data.form, [field]: event.detail.value } });
  },
  onSelectorChange(event) {
    const field = event.currentTarget.dataset.field;
    const index = Number(event.detail.value);
    if (field === 'partsSelector') this.syncForm({ ...this.data.form, partsSelector: index ? 'PartsName' : 'PartsNo' });
    if (field === 'snSelector') this.syncForm({ ...this.data.form, snSelector: index ? 'SeriesNo' : 'CAPTCHA' });
    if (field === 'area') {
      this.syncForm({ ...this.data.form, area: this.data.areas[index] || 'All' });
      // 旧页已选具体型号时不重载型号范围。
      if (!this.data.form.models.length) this.loadOptions();
    }
    if (field === 'worker') this.syncForm({ ...this.data.form, worker: (this.data.workers[index] || {}).value || 'All' });
  },
  onDateChange(event) { this.onTextInput(event); },
  clearDate(event) {
    const field = event.currentTarget.dataset.field;
    this.syncForm({ ...this.data.form, [field]: '' });
  },
  toggleStatus(event) {
    const value = event.currentTarget.dataset.value;
    const values = this.data.form.statuses;
    this.syncForm({ ...this.data.form, statuses: values.includes(value) ? values.filter(item => item !== value) : values.concat(value) });
  },
  clearStatuses() { this.syncForm({ ...this.data.form, statuses: [] }); },
  toggleModels() { this.setData({ modelsExpanded: !this.data.modelsExpanded }); },
  onModelKeyword(event) { this.setData({ modelKeyword: event.detail.value }); this.syncForm(); },
  toggleModel(event) {
    const value = event.currentTarget.dataset.value;
    const values = this.data.form.models;
    this.syncForm({ ...this.data.form, models: values.includes(value) ? values.filter(item => item !== value) : values.concat(value) });
    if (!this.data.form.models.length) this.loadOptions();
  },
  clearModels() { this.syncForm({ ...this.data.form, models: [] }); this.loadOptions(); },
  selectFlow(event) {
    const { field, value } = event.currentTarget.dataset;
    this.syncForm({ ...this.data.form, [field]: value });
  },
  resetFilter() {
    this.setData({ modelKeyword: '', modelsExpanded: false });
    this.syncForm(emptyForm());
    this.loadOptions();
  },
  submitFilter() {
    const form = clone(this.data.form);
    const pairs = [['outDateFrom', 'outDateTo'], ['writeoffDateFrom', 'writeoffDateTo']];
    if (pairs.some(([start, end]) => form[start] && form[end] && form[start] > form[end])) {
      wx.showToast({ title: '开始日期不能晚于结束日期', icon: 'none' }); return;
    }
    this._appliedForm = clone(form);
    this._activeQuery = { filters: form };
    this.setData({ appliedChips: filterSummary(form) });
    this.closeFilter();
    return this.getPagination().reload(this._activeQuery);
  },

  // 复制待办看板的常驻抽屉：面板位移 + 独立遮罩透明度，关闭动画结束后才释放页面滚动。
  startDrawerSettleWindow() {
    clearTimeout(this._drawerSettleTimer);
    this._drawerSettleTimer = setTimeout(() => {
      this._drawerSettleTimer = null;
      const queue = this._drawerSettleQueue || [];
      this._drawerSettleQueue = [];
      if (!this._disposed) queue.forEach(fn => fn());
    }, DRAWER_ANIMATION_MS);
  },
  runAfterDrawerSettled(fn) {
    if (!this._drawerSettleTimer) { fn(); return; }
    this._drawerSettleQueue = (this._drawerSettleQueue || []).concat(fn);
  },
  setDrawerVisualState(translateY, panelTransition, progress, backdropTransition) {
    this.setData({ filterPanelStyle: buildDrawerPanelStyle(translateY, panelTransition), filterBackdropStyle: buildDrawerBackdropStyle(progress, backdropTransition) });
  },
  openFilter() {
    if (this.data.filterVisible || this.data.warehouseVisible) return;
    clearTimeout(this._filterCloseTimer);
    this._drag = null;
    this.startDrawerSettleWindow();
    this.setData({
      filterVisible: true, filterEntered: true,
      filterPanelStyle: buildDrawerPanelStyle('0px', PANEL_TRANSITION),
      filterBackdropStyle: buildDrawerBackdropStyle(1, BACKDROP_TRANSITION)
    });
    if (this.data.optionsError || (!this.data.optionsLoading && this._optionsArea !== this.data.form.area)) this.loadOptions();
  },
  closeFilter() {
    if (!this.data.filterVisible || this._filterCloseTimer) return;
    this._drag = null;
    if (typeof wx.hideKeyboard === 'function') wx.hideKeyboard({ fail() {} });
    this.setData({ filterEntered: false });
    this.setDrawerVisualState('100%', PANEL_TRANSITION, 0, BACKDROP_TRANSITION);
    this._filterCloseTimer = setTimeout(() => {
      this._filterCloseTimer = null;
      if (this._disposed) return;
      this._optionsSeq += 1;
      this.setData({ filterVisible: false, modelsExpanded: false, modelKeyword: '', optionsLoading: false });
      this.resetDrawerScroll();
      const changedArea = this.data.form.area !== this._appliedForm.area;
      this.syncForm(clone(this._appliedForm));
      if (changedArea || this._optionsArea !== this.data.form.area) this.loadOptions();
    }, DRAWER_ANIMATION_MS);
  },
  resetDrawerScroll() {
    const selector = wx.createSelectorQuery().in(this).select('.filter-scroll');
    if (typeof selector.node !== 'function') return;
    selector.node().exec(result => {
      if (this._disposed) return;
      const scrollView = result && result[0] && result[0].node;
      if (scrollView && typeof scrollView.scrollTo === 'function') scrollView.scrollTo({ top: 0, animated: false });
    });
  },
  handleDrawerTouchStart(event) {
    const touch = event.touches && event.touches[0];
    if (!touch || this._filterCloseTimer) return;
    this._drag = { x: touch.clientX, y: touch.clientY };
    this.setDrawerVisualState(0, 'none', 1, 'none');
  },
  handleDrawerTouchMove(event) {
    const touch = event.touches && event.touches[0];
    if (!touch || !this._drag) return;
    const dx = touch.clientX - this._drag.x;
    const dy = touch.clientY - this._drag.y;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 12) return;
    const offset = Math.max(0, dy);
    this.setDrawerVisualState(offset, 'none', 1 - Math.min(1, offset / (DRAWER_CLOSE_THRESHOLD * 3)), 'none');
  },
  finishDrawerTouch(event) {
    if (!this._drag) return;
    const touch = event.changedTouches && event.changedTouches[0];
    const dx = touch ? touch.clientX - this._drag.x : 0;
    const dy = touch ? touch.clientY - this._drag.y : 0;
    this._drag = null;
    if (dy >= DRAWER_CLOSE_THRESHOLD && dy > Math.abs(dx) * 1.2) { this.closeFilter(); return; }
    this.setDrawerVisualState(0, 'transform 220ms ' + EASING, 1, 'opacity 220ms ' + EASING);
  },
  cancelDrawerTouch() {
    if (!this._drag) return;
    this._drag = null;
    this.setDrawerVisualState(0, 'transform 220ms ' + EASING, 1, 'opacity 220ms ' + EASING);
  },
  ...warehouseActions.methods,
  getOpenOverlayClosers() {
    if (this.data.warehouseVisible) return [() => this.closeWarehouse()];
    return this.data.filterVisible ? [() => this.closeFilter()] : [];
  },
  copyDeliveryNo(event) {
    const value = text(event.currentTarget.dataset.value);
    if (value) wx.setClipboardData({ data: value });
  },
  goBack() {
    if (this.data.warehouseVisible) { this.closeWarehouse(); return; }
    if (this.data.filterVisible) { this.closeFilter(); return; }
    if (getCurrentPages().length > 1) wx.navigateBack({ delta: 1 });
    else wx.reLaunch({ url: '/pages/Home/Home' });
  },
  noop() {}
}, { title: '出库部品' }));
