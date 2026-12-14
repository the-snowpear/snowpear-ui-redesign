'use strict';
const { withPageAuth } = require('../../../utils/page-auth');
const auth = require('../../../utils/auth');
const env = require('../../../utils/env');
const downloads = require('../../../utils/cache/downloads');
const api = require('../../Apply/quickapply/common');
const { createPagination } = require('../../../utils/pagination');
const motion = require('../../../utils/list-motion');
const shared = require('../directory-common');
const overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');
const clone = value => JSON.parse(JSON.stringify(value));
const field = (key, label, type = 'text', maxLength = 100) => ({ key, label, type, maxLength, value: '' });
const tabs = [{ key: 'basic', label: '设备信息' }, { key: 'installation', label: '安装信息' }, { key: 'manufacturer', label: '厂家资料' }, { key: 'files', label: '相关附件' }, { key: 'devices', label: 'Device List' }, { key: 'parts', label: 'Parts List' }, { key: 'dispatch', label: '派工履历' }, { key: 'partsUsed', label: '部品借用' }, { key: 'contracts', label: '合同履历' }, { key: 'charges', label: '收费单' }, { key: 'receipts', label: '发票履历' }, { key: 'slices', label: '曝光次数' }, { key: 'logs', label: '系统日志' }];
const filterSets = { dispatch: [['repair', '维修'], ['Maintenance', '点检'], ['install', '安装'], ['visit', '巡访'], ['other', '其他']], partsUsed: [['sell', '销售'], ['return', '返还'], ['doa', 'DOA']] };
function createFields() { return [field('CustomerId', '用户', 'lookup'), field('BU', 'BU', 'select'), field('ApparatusTable_id', '设备型号', 'lookup'), field('SeriesNo', '设备序列号', 'text', 20), field('PersonInCharge_login', '责任人', 'select'), field('PersonInChargeSales_login', '销售负责人', 'select'), field('Contact', '联系人', 'text', 20), field('Extension', '联系方式', 'text', 20), field('FromDate', '安装开始日期', 'date'), field('ToDate', '安装结束日期', 'date'), field('InstallationCompleteDate', '验收日期', 'date'), field('SWDate', '出保日期', 'date'), field('Remarks', '备注', 'textarea')]; }
function childFields(kind) {
  return kind === 'devices' ? [field('DeviceNo', 'DeviceNo', 'text', 250), field('SeriesNo', 'SeriesNo', 'text', 50), field('Description', 'Description'), field('Status', 'Status', 'select'), field('InstallDate', '安装日期', 'date'), field('BrokenDate', '停用日期', 'date'), field('SliceCountBegin', '起始曝光次数', 'number'), field('SliceCountEnd', '结束曝光次数', 'number'), field('RefNo', '关联单号', 'text', 20), field('Remark', '备注', 'textarea')]
    : [field('PartsName', '部品名称', 'lookup'), field('PartsNo', '部品编号', 'text', 50), field('SeriesNo', '序列号', 'text', 50), field('CAPTCHA', '防伪号', 'text', 20), field('Unit', 'Unit', 'text', 20), field('Status', '状态', 'select'), field('RefNo', '关联单号', 'text', 20), field('InstallDate', '安装日期', 'date'), field('RemoveDate', '更换日期', 'date'), field('RemoveReason', '更换原因', 'textarea', 200), field('Remark', '备注', 'textarea')];
}
const definition = Object.assign({}, shared.sheetMethods, {
  behaviors: [overlayBackIntercept],
  data: Object.assign({}, shared.sheetData, { pageTitle: '设备详情', id: '', isNew: false, loading: false, loadError: '', device: null, tabs, tab: 'basic', tabLabel: '设备信息', formFields: [], formValues: {}, displayLabels: {}, editKind: '', childId: '', childNew: false,
    list: [], visibleList: [], filters: [], listLoading: false, listError: false, listLoadState: 'hidden', totalCount: 0, hasMore: false,
    sheetMode: 'edit', sheetTitle: '', candidateId: '', saving: false, uploading: false, pendingFiles: [], existingFiles: [], lookupList: [], lookupLoading: false, lookupError: false, lookupLoadState: 'hidden', lookupKeyword: '', lookupKind: '', canEdit: false }),
  onLoad(query) {
    this._disposed = false; this._version = 0; this._editVersion = 0; this._createIdVersion = 0; this._options = {};
    this.setData({ id: query.id || '', isNew: !query.id, pageTitle: query.id ? '设备详情' : '新增设备' });
    this._preselectedCustomer = query.customerId || '';
    this._paging = createPagination({ pageSize: 20, fetchPage: r => this.requestApi('GetDeviceCards', Object.assign({}, r.query, { pageNo: r.pageNo, pageSize: r.pageSize })), onChange: (state, event) => {
      if (this._disposed || event.query.kind !== this.data.tab) return;
      this.setData({ list: state.list, totalCount: state.totalCount || 0, hasMore: state.hasMore, listLoading: state.isLoading, listError: state.errorPhase === 'reload', listLoadState: shared.loadState(state) });
      if (event.type !== 'start') {
        if (this._filterChanged && event.type !== 'error') { this._filterChanged = false; motion.runListMotionUpdate(this, { nextItems: state.list, visibleKey: 'visibleList', timerKey: '_filterTimer' }); }
        else this.setData({ visibleList: motion.buildVisibleMotionItems(state.list) });
        wx.stopPullDownRefresh();
      }
    } });
    this.resetLookupPaging();
    return this.load();
  },
  onUnload() { ++this._version; ++this._editVersion; this._paging?.dispose(); this._lookupPaging?.dispose(); clearTimeout(this._filterTimer); shared.dispose(this); },
  onPullDownRefresh() { if (this.data.sheetVisible) { wx.stopPullDownRefresh(); return; } return this.load(); },
  onReachBottom() { if (!this.data.sheetVisible && !['basic', 'installation', 'manufacturer'].includes(this.data.tab)) return this._paging.loadMore(); },
  async requestApi(action, payload) {
    if (this._disposed || (this._pageAuth && !this._pageAuth.visible)) throw Object.assign(new Error('页面上下文已失效'), { discarded: true });
    const context = auth.captureSessionContext();
    const result = await api.requestQuickApplyApi(action.startsWith('/api/') ? action : '/api/LegacyDevice/' + action, payload || {});
    if (this._disposed || !auth.isCurrentSession(context)) throw Object.assign(new Error('请求上下文已失效'), { discarded: true });
    if (!result || !result.success) {
      if (auth.isAuthFailure(result)) auth.handleUnauthorized({ route: '/' + this.route, query: this.options || {}, context, message: result?.msg });
      throw Object.assign(new Error(result?.msg || '操作未完成，请重试'), { result });
    }
    return result.data;
  },
  showError(error) { if (!this._disposed && !error?.discarded) wx.showToast({ title: error?.message || '操作未完成，请重试', icon: 'none' }); },
  async load() {
    const version = ++this._version; this.setData({ loading: true, loadError: '' });
    try {
      this._options = await this.requestApi('GetDeviceOptions', {});
      if (version !== this._version) return;
      if (this.data.isNew) { this.beginCreate(); return; }
      const device = await this.requestApi('GetDevice', { id: this.data.id });
      if (version !== this._version) return;
      this.setData({ device, canEdit: true });
      if (!['basic', 'installation', 'manufacturer'].includes(this.data.tab)) await this.reloadCards();
    } catch (error) { if (!error.discarded && version === this._version) this.setData({ loadError: error.message }); }
    finally { if (version === this._version) this.setData({ loading: false }); wx.stopPullDownRefresh(); }
  },
  selectTab(e) {
    if (this.data.saving || this.data.uploading) return;
    const tab = e.currentTarget.dataset.key; const selected = tabs.find(item => item.key === tab); if (!selected) return;
    ++this._editVersion;
    this.setData({ tab, tabLabel: selected.label, list: [], visibleList: [], filters: (filterSets[tab] || []).map(([key, label]) => ({ key, label, checked: true })) });
    if (!['basic', 'installation', 'manufacturer'].includes(tab)) this.reloadCards();
  },
  reloadCards() { return this._paging.reload({ id: this.data.id, kind: this.data.tab, types: this.data.filters.filter(item => item.checked).map(item => item.key) }).catch(() => {}); },
  toggleFilter(e) { const key = e.currentTarget.dataset.key; this._filterChanged = true; this.setData({ filters: this.data.filters.map(item => item.key === key ? Object.assign({}, item, { checked: !item.checked }) : item) }); return this.reloadCards(); },
  retryList() { return this._paging.retry(); },
  beginCreate() {
    this._fieldDefinitions = createFields(); const formValues = Object.fromEntries(this._fieldDefinitions.map(item => [item.key, '']));
    formValues.CustomerId = this._preselectedCustomer;
    this.setData({ editKind: 'create', formValues, candidateId: '', displayLabels: { CustomerId: this._preselectedCustomer }, sheetMode: 'edit', sheetTitle: '新增安装设备', pendingFiles: [], existingFiles: [] });
    ++this._editVersion; this.syncFields(); this.openSheet();
  },
  editGroup(e) {
    if (!this.data.device) return;
    const kind = e.currentTarget.dataset.kind; if (!['basic', 'installation'].includes(kind)) return;
    this._fieldDefinitions = clone(this.data.device[kind]);
    this.setData({ editKind: kind, formValues: Object.fromEntries(this._fieldDefinitions.map(item => [item.key, item.value])), displayLabels: {}, sheetMode: 'edit', sheetTitle: kind === 'basic' ? '编辑设备信息' : '编辑安装信息', pendingFiles: [], existingFiles: [] });
    ++this._editVersion; this.syncFields(); this.openSheet();
  },
  syncFields() {
    this.setData({ formFields: (this._fieldDefinitions || []).map(item => {
      const value = this.data.formValues[item.key] || ''; let options = [];
      if (item.key === 'StatusInUse') options = (this._options.statuses || []).map(v => ({ value: v, label: v || '请选择' }));
      else if (item.key === 'Status') options = this.data.editKind === 'devices' ? this._options.deviceStatuses || [] : this._options.partStatuses || [];
      else if (item.key === 'BU') options = (this._options.businessUnits || []).map(v => ({ value: v.label || v.Label, label: v.label || v.Label }));
      else if (item.type === 'select') options = (this._options.workers || []).map(v => ({ value: item.key.endsWith('_login') ? v.login : v.name, label: v.label }));
      if (item.type === 'select') { options = [{ value: '', label: '请选择' }].concat(options.filter(v => v.value)); if (value && !options.some(v => v.value === value)) options.push({ value, label: value }); }
      return Object.assign({}, item, { value, displayValue: this.data.displayLabels[item.key] || value, options, labels: options.map(v => v.label), index: Math.max(0, options.findIndex(v => v.value === value)) });
    }) });
  },
  onInput(e) { if (this.data.saving || this.data.uploading) return; const key = e.currentTarget.dataset.key; this.setData({ formValues: Object.assign({}, this.data.formValues, { [key]: e.detail.value }) }); this.syncFields(); },
  onPicker(e) { const key = e.currentTarget.dataset.key; const f = this.data.formFields.find(item => item.key === key); const selected = f?.options[Number(e.detail.value)]; if (!selected) return; const patch = { [key]: selected.value }; if (key === 'BU') { ++this._createIdVersion; patch.ApparatusTable_id = ''; this.setData({ candidateId: '', displayLabels: Object.assign({}, this.data.displayLabels, { ApparatusTable_id: '' }) }); } this.setData({ formValues: Object.assign({}, this.data.formValues, patch) }); this.syncFields(); },
  clearDate(e) { this.onInput({ currentTarget: e.currentTarget, detail: { value: '' } }); },
  openLookup(e) {
    const target = e.currentTarget.dataset.key; const kind = target === 'CustomerId' ? 'customers' : target === 'ApparatusTable_id' ? 'models' : 'parts';
    if (kind === 'models' && !this.data.formValues.BU) return this.showError(new Error('请先选择 BU'));
    this.resetLookupPaging();
    this._lookupTarget = target; this.setData({ sheetMode: 'lookup', lookupKind: kind, lookupKeyword: '', lookupList: [], lookupError: false });
    if (kind === 'models') this.searchLookup();
  },
  onLookupInput(e) { this.setData({ lookupKeyword: e.detail.value }); },
  searchLookup() { return this._lookupPaging.reload({ kind: this.data.lookupKind, keyword: this.data.lookupKeyword, bu: this.data.formValues.BU || '' }).catch(() => {}); },
  moreLookup() { return this._lookupPaging.loadMore().catch(() => {}); },
  retryLookup() { return this._lookupPaging.retry(); },
  resetLookupPaging() {
    this._lookupPaging?.dispose();
    this._lookupPaging = createPagination({ pageSize: 20, fetchPage: r => this.requestApi('GetDeviceLookup', Object.assign({}, r.query, { pageNo: r.pageNo, pageSize: r.pageSize })), onChange: (state, event) => {
      if (!this._disposed && this.data.sheetMode === 'lookup' && event.query.kind === this.data.lookupKind)
        this.setData({ lookupList: state.list, lookupLoading: state.isLoading, lookupError: state.errorPhase === 'reload', lookupLoadState: shared.loadState(state) });
    } });
  },
  closeLookup() { this.resetLookupPaging(); this.setData({ sheetMode: 'edit', lookupList: [], lookupError: false, lookupLoading: false, lookupLoadState: 'hidden' }); },
  chooseLookup(e) {
    const selected = this.data.lookupList[Number(e.currentTarget.dataset.index)]; if (!selected) return;
    const patch = { [this._lookupTarget]: selected.value }; if (this.data.lookupKind === 'parts') { patch.PartsName = selected.partsName; patch.PartsNo = selected.partsNo; }
    this.setData({ formValues: Object.assign({}, this.data.formValues, patch), displayLabels: Object.assign({}, this.data.displayLabels, { [this._lookupTarget]: selected.label }), sheetMode: 'edit' }); this.syncFields();
    if (this.data.editKind === 'create') this.refreshCreateId();
  },
  async refreshCreateId() {
    const version = this._createIdVersion = (this._createIdVersion || 0) + 1; const values = clone(this.data.formValues); this.setData({ candidateId: '' });
    if (!values.CustomerId || !values.ApparatusTable_id) return;
    try { const result = await this.requestApi('GetCreateId', { customerId: values.CustomerId, values }); if (version === this._createIdVersion && this.data.editKind === 'create') this.setData({ candidateId: result.id }); } catch (error) { this.showError(error); }
  },
  async openCard(e) {
    const item = this.data.list.find(row => row.id === e.currentTarget.dataset.id); if (!item) return;
    if (this.data.tab === 'files') return this.openFile(item.id, 'files');
    if (!['devices', 'parts'].includes(this.data.tab)) return this.openRelatedRecord(item);
    const version = ++this._editVersion; const kind = this.data.tab;
    try { const data = await this.requestApi('GetChild', { id: this.data.id, kind, childId: item.id }); if (version !== this._editVersion) return; this._fieldDefinitions = childFields(kind); const values = data.values || {}; this.setData({ editKind: kind, childId: data.id, childNew: false, formValues: Object.fromEntries(this._fieldDefinitions.map(f => [f.key, f.type === 'date' ? String(values[f.key] || '').split(' ')[0] : values[f.key] || ''])), displayLabels: {}, sheetMode: 'edit', sheetTitle: kind === 'devices' ? '配置设备详情' : '配置部品详情', pendingFiles: [], existingFiles: data.attachments || [] }); this.syncFields(); this.openSheet(); } catch (error) { this.showError(error); }
  },
  async addChild() { const kind = this.data.tab; if (!['devices', 'parts'].includes(kind)) return; const version = ++this._editVersion;
    try { const next = await this.requestApi('GetNextChildId', { id: this.data.id, kind }); if (version !== this._editVersion || kind !== this.data.tab) return;
      this._fieldDefinitions = childFields(kind); this.setData({ editKind: kind, childId: next.id, childNew: true, formValues: Object.fromEntries(this._fieldDefinitions.map(item => [item.key, ''])), displayLabels: {}, sheetMode: 'edit', sheetTitle: kind === 'devices' ? '新增配置设备' : '新增配置部品', pendingFiles: [], existingFiles: [] }); this.syncFields(); this.openSheet();
    } catch (error) { this.showError(error); }
  },
  async saveForm() {
    if (this.data.saving || this.data.uploading) return;
    const context = auth.captureSessionContext(); const version = this._editVersion; const kind = this.data.editKind;
    if (kind === 'create' && !this.data.candidateId) return this.showError(new Error('请先选择用户和型号，等待设备编号生成'));
    const requestId = kind === 'create' ? this.data.candidateId : this.data.id;
    const values = clone(this.data.formValues); this.setData({ saving: true }); let saved = false;
    try {
      const confirmed = await new Promise(resolve => wx.showModal({ title: '确认保存', content: '确认保存当前设备信息吗？', success: r => resolve(!!r.confirm), fail: () => resolve(false) }));
      if (!confirmed || version !== this._editVersion || !auth.isCurrentSession(context)) return;
      const action = kind === 'create' || kind === 'basic' ? 'SaveBasic' : kind === 'installation' ? 'SaveInstallation' : 'SaveChild';
      const data = await this.requestApi(action, { id: requestId, isNew: kind === 'create' || (['devices', 'parts'].includes(kind) && this.data.childNew), customerId: values.CustomerId || '', kind, childId: this.data.childId, values: kind === 'create' ? Object.fromEntries(Object.entries(values).filter(([key]) => key !== 'CustomerId')) : values,
        attachmentTokens: this.data.pendingFiles.filter(file => file.selected).map(file => file.token) });
      if (version !== this._editVersion) return;
      if (kind === 'create') this.setData({ id: data.id, isNew: false, pageTitle: '设备详情' });
      wx.showToast({ title: data.message || '保存成功', icon: 'none' }); saved = true;
    } catch (error) { this.showError(error); }
    finally { this.setData({ saving: false }); }
    if (saved) { this.closeSheet(); await this.load(); }
  },
  openFilesUpload() { ++this._editVersion; this.setData({ editKind: 'files', sheetMode: 'files', sheetTitle: '上传相关附件', pendingFiles: [], existingFiles: [] }); this.openSheet(); },
  async onFileSelect(e) {
    if (this.data.uploading || this.data.saving) return;
    const context = auth.captureSessionContext(); const version = this._editVersion; const kind = this.data.editKind; const id = this.data.id; const childId = kind === 'files' ? '' : this.data.childId;
    this.setData({ uploading: true });
    try {
      for (const file of e.detail.files || []) {
        if (!auth.isCurrentSession(context) || version !== this._editVersion) return;
        const result = await new Promise((resolve, reject) => wx.uploadFile({ url: env.joinApiUrl('/api/LegacyDevice/UploadFile'), filePath: file.path || file.tempFilePath, name: 'file', formData: { sessionId: context.sessionId, id, kind, childId, originalName: file.name || '' },
          success: r => { try { const data = typeof r.data === 'string' ? JSON.parse(r.data) : r.data; if (r.statusCode !== 200 || !data?.success) throw new Error(data?.msg || '上传失败'); resolve(data.data); } catch (error) { reject(error); } }, fail: reject }));
        if (!auth.isCurrentSession(context) || version !== this._editVersion || this._disposed) return;
        this.setData({ pendingFiles: this.data.pendingFiles.concat([Object.assign({}, result, { selected: true })]) });
      }
    } catch (error) { this.showError(error); } finally { this.setData({ uploading: false }); }
  },
  togglePending(e) { if (!this.data.saving && !this.data.uploading) this.setData({ pendingFiles: this.data.pendingFiles.map((file, index) => index === Number(e.currentTarget.dataset.index) ? Object.assign({}, file, { selected: !file.selected }) : file) }); },
  async saveFiles() {
    if (this.data.saving || this.data.uploading) return;
    this.setData({ saving: true }); let saved = false;
    try { await this.requestApi('SaveFiles', { id: this.data.id, kind: 'files', tokens: this.data.pendingFiles.filter(file => file.selected).map(file => file.token) }); saved = true; wx.showToast({ title: '附件已保存', icon: 'none' }); } catch (error) { this.showError(error); } finally { this.setData({ saving: false }); }
    if (saved) { this.closeSheet(); await this.reloadCards(); }
  },
  async deleteFile(e) {
    if (this.data.saving) return; const id = this.data.id; const context = auth.captureSessionContext(); const version = this._editVersion; const item = this.data.list.find(row => row.id === e.currentTarget.dataset.id); if (!item) return;
    this.setData({ saving: true });
    try {
      const confirm = await new Promise(resolve => wx.showModal({ title: '删除附件', content: '确认删除该设备附件记录吗？', success: r => resolve(!!r.confirm), fail: () => resolve(false) }));
      if (!confirm || this._disposed || version !== this._editVersion || id !== this.data.id || !auth.isCurrentSession(context)) return;
      await this.requestApi('DeleteFile', { id, kind: 'files', attachmentId: item.id }); await this.reloadCards();
    } catch (error) { this.showError(error); } finally { this.setData({ saving: false }); }
  },
  openExistingFile(e) { const file = this.data.existingFiles[Number(e.currentTarget.dataset.index)]; if (file) return this.openFile(String(file.ID || file.id), this.data.editKind, this.data.childId); },
  async openFile(attachmentId, kind, childId = '') {
    const context = auth.captureSessionContext(), id = this.data.id, version = this._editVersion;
    const current = () => !this._disposed && (!this._pageAuth || this._pageAuth.visible) && id === this.data.id
      && version === this._editVersion && auth.isCurrentSession(context);
    let file, url = '';
    try {
      file = await this.requestApi('GetFileLocation', { id, kind, childId, attachmentId });
      if (!current()) return;
      url = env.joinApiUrl(file.url);
      const result = await downloads.fetch(url, { isCurrent: current });
      if (!current()) return;
      const fallback = () => { if (current()) this.offerFileActions(file, url, result.tempFilePath, current); };
      if (/\.(png|jpe?g|gif|webp)$/i.test(file.fileName)) wx.previewImage({ urls: [result.tempFilePath], current: result.tempFilePath, fail: fallback });
      else if (/\.(pdf|docx?|xlsx?|pptx?)$/i.test(file.fileName) && typeof wx.openDocument === 'function')
        wx.openDocument({ filePath: result.tempFilePath, fileType: (file.fileName.split('.').pop() || '').toLowerCase(), showMenu: true, fail: fallback });
      else fallback();
    } catch (error) {
      if (!current() || error?.discarded) return;
      if (file && url) this.offerFileActions(file, url, '', current);
      else this.showError(error);
    }
  },
  offerFileActions(file, url, filePath, current) {
    if (!current()) return;
    // 沿用产品/用户附件的转发、复制替代；只在用户明确选择后使用原下载链接，不自动写剪贴板。
    const canShare = !!filePath && typeof wx.shareFileMessage === 'function';
    wx.showActionSheet({
      itemList: canShare ? ['转发文件', '复制下载链接'] : ['复制下载链接'],
      success: answer => {
        if (!current()) return;
        if (canShare && answer.tapIndex === 0) {
          wx.shareFileMessage({ filePath, fileName: file.fileName, fail: error => {
            if (current() && !/cancel/i.test(error?.errMsg || '')) this.showError(new Error('转发未完成，可以重新打开附件后选择复制链接'));
          } });
        } else if (answer.tapIndex === (canShare ? 1 : 0)) wx.setClipboardData({ data: url });
      },
      fail: () => {} // 取消不转发、不复制，也不改变已保存附件。
    });
  },

  async openRelatedRecord(item) {
    if (this.data.tab === 'partsUsed') return this.openStockRecord(item);
    if (this.data.tab === 'receipts') {
      // 与用户资料页相同，关联发票进入完整详情；旧页面身份不继续导航。
      if (this._disposed || !auth.isCurrentSession(this._pageAuth?.session) || !item?.id) return;
      wx.navigateTo({ url: '/pages/FinanceManagement/ReceiptDetail/ReceiptDetail?id=' + encodeURIComponent(item.id), fail: error => this.showError(error) });
      return;
    }
    const routes = { charges: '/pages/FinanceManagement/ChargesDetail/ChargesDetail?id=', contracts: '/pages/FinanceManagement/ContractDetail/ContractDetail?id=', dispatch: '/pages/Home/DispatchDetail/DispatchDetail?refNo=' };
    const route = routes[this.data.tab]; if (route) wx.navigateTo({ url: route + encodeURIComponent(item.id), fail: error => this.showError(error) });
  },
  openStock(e) { const item = this.data.list.find(row => row.id === e.currentTarget.dataset.id); if (item) this.openStockRecord(item); },
  openStockRecord(item) {
    // 原部品名称链接使用 NameID，不能把发货明细的 ID 当成库存编号。
    const nameId = (item.fields || []).find(value => value.key === 'NameID')?.value;
    if (nameId == null || String(nameId).trim() === '') return this.showError(new Error('该记录没有可打开的部品编号'));
    wx.navigateTo({ url: '/pages/PartManagement/PartStockBrowse/PartStockBrowse?nameId=' + encodeURIComponent(nameId), fail: error => this.showError(error) });
  },
  openDispatch(e) {
    const item = this.data.list.find(row => row.id === e.currentTarget.dataset.id);
    const refNo = (item?.fields || []).find(value => value.key === 'RefNo')?.value;
    if (refNo) wx.navigateTo({ url: '/pages/Home/DispatchDetail/DispatchDetail?refNo=' + encodeURIComponent(refNo), fail: error => this.showError(error) });
  },
  getOpenOverlayClosers() { return this.data.sheetVisible ? [() => this.data.sheetMode === 'lookup' ? this.closeLookup() : this.closeSheet()] : []; }
});
Page(withPageAuth(definition, { title: '设备详情', customNavigation: false }));
