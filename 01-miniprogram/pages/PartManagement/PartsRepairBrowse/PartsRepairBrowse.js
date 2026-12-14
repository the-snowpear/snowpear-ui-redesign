'use strict';

const { withPageAuth } = require('../../../utils/page-auth');
const { createPagination } = require('../../../utils/pagination');
const overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');
const repair = require('../repair-common');

function emptyFilters() {
  return { partsSelector: 'PartsNo', name: '', snSelector: 'CAPTCHA', sNo: '', worker: 'All', status: 'All', dateFrom: '', dateTo: '', keyword: '' };
}
function hasFilter(f) { return !!(f.name.replace(/\s+/g, '') || f.sNo.replace(/\s+/g, '') || f.keyword || f.dateFrom || f.dateTo || f.worker !== 'All' || f.status !== 'All'); }
function summarize(f) {
  return [f.name, f.sNo, f.worker !== 'All' ? f.worker : '', f.status !== 'All' ? f.status : '',
    f.dateFrom || f.dateTo ? (f.dateFrom || '不限') + ' 至 ' + (f.dateTo || '不限') : '', f.keyword].filter(Boolean).join(' · ');
}

Page(withPageAuth(Object.assign({}, repair.sheetMethods, {
  behaviors: [overlayBackIntercept],
  data: Object.assign({}, repair.sheetData, {
    form: emptyFilters(), list: [], totalCount: 0, hasLoaded: false, isLoading: false, isLoadingMore: false,
    hasListError: false, listLoadState: 'hidden', summary: '', skeletons: [0, 1, 2],
    partsLabels: ['部品编号包含', '部品名称包含'], snLabels: ['防伪号包含', '序列号包含'],
    partsIndex: 0, snIndex: 0, workerIndex: 0, statusIndex: 0,
    workers: [{ value: 'All', label: '全部维修人' }], statuses: ['All', '修复', '待修', '维修中', '未修复'],
    statusLabels: ['全部状态', '修复', '待修', '维修中', '未修复'], optionsLoading: false, optionsError: false
  }),
  requestApi: repair.requestApi,
  onLoad() {
    this._applied = null;
    this._pagination = createPagination({ pageSize: 20,
      fetchPage: request => this.fetchPage(request), onChange: (state, event) => this.applyPage(state, event) });
    repair.saveUsedLog(this);
    this.loadOptions();
  },
  onReady() {
    // 等原生转场稳定后再打开；关闭时仍保持旧页“不查不显示”。
    this._initialTimer = setTimeout(() => { if (!this._disposed && !this._applied && !this.data.sheetVisible) this.openFilter(); }, 420);
  },
  onShow() {
    if (this._returnRefresh && this._applied) { this._returnRefresh = false; this._pagination.reload(this._applied); }
  },
  onUnload() { repair.dispose(this); clearTimeout(this._initialTimer); clearTimeout(this._optionTimer); if (this._pagination) this._pagination.dispose(); },
  onPullDownRefresh() {
    if (this.data.sheetVisible || !this._applied) { wx.stopPullDownRefresh(); return; }
    return this._pagination.reload(this._applied);
  },
  onReachBottom() { if (!this.data.sheetVisible) return this._pagination.loadMore(); },
  retryList() { return this._pagination.retry(); },
  async fetchPage(request) {
    const data = await this.requestApi('GetBrowseList', { filters: request.query, pageNo: request.pageNo, pageSize: request.pageSize });
    return Object.assign({}, data, { list: (data.list || []).map((item, index) => Object.assign({}, item,
      { tone: repair.tone(item.status), ordinal: String(request.loadedCount + index + 1).padStart(2, '0') })) });
  },
  applyPage(state, event) {
    this.setData({ list: state.list, totalCount: state.totalCount, hasLoaded: state.hasLoaded,
      isLoading: state.isLoading, isLoadingMore: state.isLoadingMore, hasListError: state.errorPhase === 'reload',
      listLoadState: repair.loadState(state) });
    if (event.type !== 'start' && event.isCurrent()) wx.stopPullDownRefresh();
  },
  async loadOptions() {
    if (this.data.optionsLoading) return;
    this.setData({ optionsLoading: true, optionsError: false });
    try {
      const data = await this.requestApi('GetSearchOptions');
      this._workers = [{ value: 'All', label: '全部维修人' }].concat(data.workers || []);
      // 避免选项返回打断滑入动画，保留正在编辑的表单。
      if (this.data.sheetEntered) {
        this._optionTimer = setTimeout(() => { if (!this._disposed) this.applyOptions(); }, 320);
      } else this.applyOptions();
    } catch (error) {
      if (!error.discarded && !this._disposed) this.setData({ optionsLoading: false, optionsError: true });
    }
  },
  applyOptions() { this.setData({ workers: this._workers, optionsLoading: false, workerIndex: Math.max(0, this._workers.findIndex(w => w.value === this.data.form.worker)) }); },
  openFilter() {
    if (this._initialTimer) clearTimeout(this._initialTimer);
    this.setData({ form: Object.assign({}, this._applied || emptyFilters()) });
    this.syncIndexes();
    this.openSheet();
  },
  onSheetClosed() { this.setData({ form: Object.assign({}, this._applied || emptyFilters()) }); this.syncIndexes(); },
  syncIndexes() {
    const f = this.data.form;
    this.setData({ partsIndex: f.partsSelector === 'PartsName' ? 1 : 0, snIndex: f.snSelector === 'SeriesNo' ? 1 : 0,
      workerIndex: Math.max(0, this.data.workers.findIndex(w => w.value === f.worker)), statusIndex: Math.max(0, this.data.statuses.indexOf(f.status)) });
  },
  onInput(e) {
    const key = e.currentTarget.dataset.field;
    if (Object.prototype.hasOwnProperty.call(emptyFilters(), key)) this.setData({ form: Object.assign({}, this.data.form, { [key]: e.detail.value }) });
  },
  onPicker(e) {
    const key = e.currentTarget.dataset.field;
    const index = Number(e.detail.value);
    const values = { partsSelector: ['PartsNo', 'PartsName'], snSelector: ['CAPTCHA', 'SeriesNo'],
      worker: this.data.workers.map(w => w.value), status: this.data.statuses };
    if (!values[key] || values[key][index] === undefined) return;
    this.setData({ form: Object.assign({}, this.data.form, { [key]: values[key][index] }) });
    this.syncIndexes();
  },
  clearDate(e) { this.setData({ form: Object.assign({}, this.data.form, { [e.currentTarget.dataset.field]: '' }) }); },
  resetFilter() { this.setData({ form: emptyFilters() }); this.syncIndexes(); },
  submitFilter() {
    const form = Object.assign({}, this.data.form, { name: this.data.form.name.replace(/\s+/g, ''), sNo: this.data.form.sNo.replace(/\s+/g, '') });
    if (!hasFilter(form)) { wx.showToast({ title: '请选择或输入至少一个查询条件', icon: 'none' }); return; }
    this._applied = form;
    this.setData({ summary: summarize(form) });
    this.closeSheet();
    return this._pagination.reload(form);
  },
  openDetail(e) {
    const item = this.data.list[Number(e.currentTarget.dataset.index)];
    if (!item) return;
    this._returnRefresh = true;
    wx.navigateTo({ url: '/pages/PartManagement/PartsRepairDetail/PartsRepairDetail?ID=' + encodeURIComponent(item.pddId) + '&name_id=' + encodeURIComponent(item.nameId) });
  }
}), { title: '维修部品', customNavigation: false }));
