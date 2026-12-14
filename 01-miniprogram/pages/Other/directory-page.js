'use strict';

const { createPagination } = require('../../utils/pagination');
const overlayBackIntercept = require('../../behaviors/overlay-back-intercept');
const shared = require('./directory-common');
const text = (key, label, hint) => ({ key, label, type: 'text', hint: hint || '请输入' + label });
const select = (key, label, options, values) => ({ key, label, type: 'select', options, values });
const all = ['All'];
const config = {
  user: { title: '用户查询', caption: '客户资料', detail: 'UserDetail', fields: [
    text('name', '用户名称', '关键字用 + 连接，同时匹配'), select('area', '区域', 'areas'), select('region', '省份', 'regions'),
    select('city', '城市', 'cities'), select('district', '区县', 'districts'), text('id', '用户编号'), text('code', '天勤编码')] },
  company: { title: '供应代理商', caption: '合作单位', detail: 'CompanyDetail', fields: [
    text('name', '公司名称', '关键字用 + 连接，同时匹配'), select('classify', '公司分类', '', ['All', '供应商', '代理商', '供应商+代理商']),
    text('specialty', '公司专长'), select('grade', '公司级别', '', ['All', 'A', 'B', 'C', 'D']), select('region', '省份', 'regions'), select('city', '城市', 'cities'),
    text('keywords', '综合关键字', '产品、专长、联系人等；用 + 连接')] },
  device: { title: '设备查询', caption: '安装设备', detail: 'DeviceDetail', fields: [
    select('area', '区域', 'areas'), select('region', '省份', 'regions'), select('city', '城市', 'cities'), text('name', '用户名称'),
    select('producer', '品牌', 'producers'), select('bu', 'BU', 'bus'), select('model', '设备型号', 'models'),
    select('idField', '编号类型', '', ['SeriesNo', 'SApparatusID']), text('identity', '设备 SN / ID'),
    select('status', '使用状态', '', ['All', '使用中', '备用', '移机', '转售', '淘汰', '退机', '立项取消']),
    select('engineer', '责任人', 'engineers'), select('sales', '销售', 'workers'),
    select('dateField', '日期类型', '', ['GetInsCheckDate', 'SiteCheckDate', 'FromDate', 'ToDate', 'InstallationCompleteDate', 'SWDate']),
    { key: 'dateFrom', label: '开始日期', type: 'date' }, { key: 'dateTo', label: '结束日期', type: 'date' },
    text('deviceNo', '配置设备编号'), text('deviceSerial', '配置设备 SN')] },
  product: { title: '产品查询', caption: '产品目录', fields: [text('name', '产品名称'), text('model', '规格型号'),
    select('category', '产品类别', 'categories'), select('classify', '分类', 'classifies'), select('sort', '小类', 'sorts'), select('producer', '厂家', 'producers')] }
};
const labels = { All: '全部', SeriesNo: '设备 SN', SApparatusID: '设备 ID', GetInsCheckDate: '立项日期', SiteCheckDate: '机房检查日期', FromDate: '安装开始日期', ToDate: '安装结束日期', InstallationCompleteDate: '验收日期', SWDate: '出保日期' };
function initial(kind) {
  const form = {};
  config[kind].fields.forEach(field => { form[field.key] = field.type === 'select' ? (field.values || all)[0] : ''; });
  if (kind === 'device') form.status = '使用中';
  return form;
}
function createDirectoryPage(kind, extension = {}) {
  const meta = config[kind];
  const definition = Object.assign({}, shared.sheetMethods, {
    behaviors: [overlayBackIntercept], requestApi: shared.requestApi,
    data: Object.assign({}, shared.sheetData, { kind, pageTitle: meta.title, caption: meta.caption, form: initial(kind), filterFields: [],
      list: [], totalCount: 0, hasLoaded: false, isLoading: false, isLoadingMore: false, hasListError: false,
      listLoadState: 'hidden', summary: '', skeletons: [1, 2, 3], optionsLoading: false, optionsError: false, sheetMode: 'filter' }),
    onLoad(options) {
      this._disposed = false; this._options = {}; this._optionsSequence = 0;
      this._initialProductId = kind === 'product' ? String(options && options.id || '') : '';
      this._pagination = createPagination({ pageSize: 20, fetchPage: request => this.fetchPage(request), onChange: (state, event) => this.applyPage(state, event) });
      this.syncFields(); this.loadOptions(); shared.saveUsedLog(this);
      if (this.initializeProduct) this.initializeProduct();
    },
    onReady() { this._initialTimer = setTimeout(() => {
      if (this._disposed) return;
      // 供应商产品卡片直达同一详情抽屉，仍等待原生进页动画结束。
      if (this._initialProductId) this.openProduct(this._initialProductId);
      else this.openFilter();
    }, 420); },
    onShow() { if (this._returnRefresh && this._applied) { this._returnRefresh = false; this._pagination.reload(this._applied); } },
    onUnload() { shared.dispose(this); clearTimeout(this._initialTimer); ++this._optionsSequence; this._pagination?.dispose(); this.disposeProduct?.(); },
    onPullDownRefresh() { if (this.data.sheetVisible || !this._applied) { wx.stopPullDownRefresh(); return; } return this._pagination.reload(this._applied); },
    onReachBottom() { if (!this.data.sheetVisible) return this._pagination.loadMore(); },
    retryList() { return this._pagination.retry(); },
    async fetchPage(request) {
      const data = await this.requestApi('GetBrowseList', { kind, filters: request.query, pageNo: request.pageNo, pageSize: request.pageSize });
      if (!Array.isArray(data.list)) throw new Error('列表格式不正确，请重试');
      return Object.assign({}, data, { list: data.list.map((item, index) => Object.assign({}, item, { ordinal: String(request.loadedCount + index + 1).padStart(2, '0') })) });
    },
    applyPage(state, event) {
      this.setData({ list: state.list, totalCount: state.totalCount, hasLoaded: state.hasLoaded, isLoading: state.isLoading, isLoadingMore: state.isLoadingMore,
        hasListError: state.errorPhase === 'reload', listLoadState: shared.loadState(state) });
      if (event.type !== 'start' && event.isCurrent()) wx.stopPullDownRefresh();
    },
    async loadOptions() {
      const sequence = ++this._optionsSequence;
      this.setData({ optionsLoading: true, optionsError: false });
      try {
        const data = await this.requestApi('GetSearchOptions', { kind, filters: this.data.form });
        if (sequence !== this._optionsSequence || this._disposed) return;
        this._options = data; this.setData({ optionsLoading: false }); this.syncFields();
      } catch (error) { if (sequence === this._optionsSequence && !this._disposed && !error.discarded) this.setData({ optionsLoading: false, optionsError: true }); }
    },
    syncFields() {
      this.setData({ filterFields: meta.fields.map(field => {
        let values = field.values || ['All'].concat(this._options[field.options] || []);
        const value = this.data.form[field.key] || '';
        // 保留已选历史值，字典暂缺时不静默清空查询条件。
        if (value && !values.includes(value)) values = values.concat(value);
        return Object.assign({}, field, { value, values, labels: values.map(x => labels[x] || x), index: Math.max(0, values.indexOf(value)) });
      }) });
    },
    openFilter() { clearTimeout(this._initialTimer); this.setData({ sheetMode: 'filter', form: Object.assign({}, this._applied || initial(kind)) }); this.syncFields(); this.loadOptions(); this.openSheet(); },
    onInput(e) { const key = e.currentTarget.dataset.field; if (!meta.fields.some(f => f.key === key)) return; this.setData({ form: Object.assign({}, this.data.form, { [key]: e.detail.value }) }); this.syncFields(); },
    onPicker(e) {
      const key = e.currentTarget.dataset.field, field = this.data.filterFields.find(f => f.key === key);
      if (!field || field.values[Number(e.detail.value)] === undefined) return;
      const patch = { [key]: field.values[Number(e.detail.value)] };
      // 仅设备型号下拉随厂家重置；产品型号是自由文本，保留原值且不能写入哨兵 All。
      const reset = { area: ['region', 'city', 'district'], region: ['city', 'district'], city: ['district'], category: ['classify', 'sort'], classify: ['sort'], bu: ['model'], producer: kind === 'device' ? ['model'] : [] };
      (reset[key] || []).forEach(name => { if (Object.prototype.hasOwnProperty.call(this.data.form, name)) patch[name] = 'All'; });
      this.setData({ form: Object.assign({}, this.data.form, patch) }); this.syncFields(); this.loadOptions();
    },
    clearDate(e) { this.setData({ form: Object.assign({}, this.data.form, { [e.currentTarget.dataset.field]: '' }) }); this.syncFields(); },
    resetFilter() { this.setData({ form: initial(kind) }); this.syncFields(); this.loadOptions(); },
    submitFilter() {
      const form = Object.assign({}, this.data.form);
      // 旧产品页把名称/型号作为自由文本 LIKE；字面 All 不表示下拉“不限”。
      const active = meta.fields.filter(f => !['idField', 'dateField'].includes(f.key) && form[f.key] !== '' &&
        (form[f.key] !== 'All' || (kind === 'product' && (f.key === 'name' || f.key === 'model'))));
      if (kind !== 'company' && !active.length) return wx.showToast({ title: '请选择条件查询！', icon: 'none' });
      this._applied = form;
      this.setData({ summary: active.map(f => f.label + '：' + (kind === 'product' && (f.key === 'name' || f.key === 'model') && form[f.key] === 'All' ? form[f.key] : labels[form[f.key]] || form[f.key])).join(' · ') });
      this.closeSheet(); return this._pagination.reload(form);
    },
    onSheetClosed() {
      // 无条件查询只对旧页允许的供应商列表生效；其它页保持“先设置条件”。
      if (kind === 'company' && !this._applied && this.data.sheetMode === 'filter') { this._applied = initial(kind); this._pagination.reload(this._applied); }
    },
    openDetail(e) {
      const item = this.data.list[Number(e.currentTarget.dataset.index)]; if (!item) return;
      if (kind === 'product') return this.openProduct(item.id);
      this._returnRefresh = true; wx.navigateTo({ url: '/pages/Other/' + meta.detail + '/' + meta.detail + '?id=' + encodeURIComponent(item.id) });
    },
    addRecord() { if (kind === 'product') return this.newProduct(); this._returnRefresh = true; wx.navigateTo({ url: '/pages/Other/' + meta.detail + '/' + meta.detail }); },
    showError(error) { if (!this._disposed && !error.discarded) wx.showToast({ title: error.message || '操作未完成，请重试', icon: 'none' }); }
  });
  const baseData = definition.data;
  Object.assign(definition, extension);
  definition.data = Object.assign({}, baseData, extension.data || {});
  return definition;
}
module.exports = { createDirectoryPage, initial, config };
