'use strict';

const auth = require('../../utils/auth');
const avatar = require('../../utils/avatar');
const cache = require('../../utils/cache/index');
const downloads = require('../../utils/cache/downloads');
const { createPagination } = require('../../utils/pagination');
const common = require('../Apply/quickapply/common');
const directory = require('./directory-common');
const receiptInfo = require('./receipt-info');
const overlayBackIntercept = require('../../behaviors/overlay-back-intercept');

const FILE_TYPES = { user: ['营业执照', '医疗机构执业许可证', '辐射安全许可证', '其它'], company: ['营业执照', '备案凭证', '经营许可证', '辐射安全许可证', '其它'] };
const FILTERS = {
  dispatch: [{ value: 'repair', label: '维修' }, { value: 'maintenance', label: '点检' }, { value: 'install', label: '安装' }, { value: 'visit', label: '巡访' }, { value: 'other', label: '其它' }],
  parts: [{ value: 'sell', label: '销售' }, { value: 'return', label: '返回' }, { value: 'doa', label: 'DOA' }]
};
const text = value => String(value == null ? '' : value).trim();

module.exports = function customerPage(kind) {
  return {
    behaviors: [overlayBackIntercept],
    data: Object.assign({}, directory.sheetData, {
      kind, title: kind === 'company' ? '供应商详情' : '用户详情', id: '', section: 'basic', sectionLabel: '基本资料',
      sections: [], fields: [], values: {}, capabilities: {}, firstSaleStatus: '', editingSection: true,
      loading: false, loaded: false, error: '', saving: false, list: [], totalCount: 0, listError: false,
      listLoading: false, listLoadState: 'hidden', filterOptions: [], selectedTypes: [], listTotals: [],
      sheetMode: '', sheetTitle: '', sheetError: '', geoLevel: 0, geoOptions: [], geoLoading: false, receiptFields: [], receiptLoading: false,
      categories: [], classifies: [], sorts: [], category: '', classify: '', sort: '',
      candidateKeyword: '', candidateList: [], candidateTotal: 0, candidateState: 'hidden', candidateError: false,
      selectedProduct: '', selectedProductLabel: '', productRemark: '',
      creditOptions: ['优（10）', '良（8）', '中（4）', '差（0）'], creditIndex: 0,
      technicalOptions: ['0 什么都不会', '1 初级：基本原理和操作', '2 初级：电话指导处理', '3 初级：指导后维修', '4 中级：一般故障', '5 中级：多数故障', '6 中级：指导处理难题', '7 高级：解决难题', '8 高级：一般技术支持', '9 高级：技术支持', '10 专家：培训讲解'], technicalIndex: 0,
      priceOptions: ['很贵（1）', '偏贵（3）', '适中（5）', '优惠（8）', '廉价（10）'], priceIndex: 2, evaluationRemark: '',
      fileTypes: FILE_TYPES[kind], fileTypeIndex: 0, fileCreated: '', fileFrom: '', fileTo: '', files: [], uploading: false
    }),
    ...directory.sheetMethods,
    closeSheet() {
      const result = directory.sheetMethods.closeSheet.call(this);
      if (result !== false && this._sheetClosing) {
        this._sheetVersion = (this._sheetVersion || 0) + 1;
        this._geoSeq = (this._geoSeq || 0) + 1;
        if (this._candidates) this._candidates.dispose(); this._candidates = null;
      }
      return result;
    },
    isBusinessCurrent() { return !this._disposed && !!this._businessContext && auth.isCurrentSession(this._businessContext); },
    async request(action, payload = {}) {
      // 确认弹窗、候选查询和上传间隙可能换号；发请求前就拒绝旧页面，不能只丢弃回包。
      if (!this.isBusinessCurrent()) throw Object.assign(new Error('页面身份已改变，请重新进入'), { discarded: true });
      const context = auth.captureSessionContext();
      const result = await common.requestQuickApplyApi('/api/LegacyCustomer/' + action,
        Object.assign({ kind, id: this.data.id }, payload));
      if (this._disposed || !auth.isCurrentSession(context)) throw Object.assign(new Error('请求已失效'), { discarded: true });
      if (!result || result.success !== true) {
        if (auth.isAuthFailure(result)) auth.handleUnauthorized({ context, route: '/' + this.route, query: this.options, message: result.msg });
        throw Object.assign(new Error(result && result.msg || '请求失败，请重试'), { result });
      }
      return result.data;
    },
    onLoad(query) {
      this._pagers = {}; this._states = {}; this._filters = { dispatch: FILTERS.dispatch.map(x => x.value), parts: [] }; this._disposed = false;
      this._businessContext = auth.captureSessionContext();
      this.setData({ id: common.decodeRouteValue(query && query.id || '') });
      directory.saveUsedLog(this); return this.loadDetail();
    },
    onUnload() {
      directory.dispose(this); Object.values(this._pagers || {}).forEach(p => p.dispose());
      if (this._candidates) this._candidates.dispose(); this._detailVersion = (this._detailVersion || 0) + 1;
      this._sheetVersion = (this._sheetVersion || 0) + 1;
    },
    onPullDownRefresh() { return this.loadDetail().finally(() => wx.stopPullDownRefresh()); },
    onReachBottom() { if (!this.data.editingSection && !this.data.sheetVisible) return this.pager(this.data.section).loadMore(); },
    async loadDetail() {
      const seq = this._detailVersion = (this._detailVersion || 0) + 1;
      const section = this.data.section;
      this.setData({ loading: true, error: '' });
      try {
        const result = await this.request('GetDetail', { section });
        if (this._disposed || seq !== this._detailVersion) return;
        this._original = Object.assign({}, result.values);
        const selected = result.sections.find(x => x.key === section) || result.sections[0];
        const fields = (result.fields || []).map(f => {
          // 注册候选只提供旧固定值；未知历史文字继续展示，但不能作为新的下拉选项提交。
          const options = kind === 'company' && section === 'registration' && ['Type', 'Class', 'PaymentMethod'].includes(f.key)
            ? ['请选择'].concat(f.options || []) : (f.options || []);
          return Object.assign({}, f, { options, optionIndex: Math.max(0, options.indexOf(result.values[f.key])), choices: options.map(value => ({ value, checked: String(result.values[f.key] || '').split(',').includes(value) })) });
        });
        this.setData({ title: result.title || (kind === 'company' ? '新增供应商' : '新增用户'), fields,
          sections: result.sections, values: result.values, capabilities: result.capabilities,
          firstSaleStatus: result.firstSaleStatus, sectionLabel: selected.label, editingSection: selected.editable,
          loaded: true, filterOptions: (FILTERS[section] || []).map(x => Object.assign({}, x, { checked: (this._filters[section] || []).includes(x.value) })), selectedTypes: this._filters[section] || [] });
        if (!selected.editable && this.data.id) await this.pager(section).reload({ types: (this._filters[section] || []).join(',') });
      } catch (error) { if (!this._disposed && seq === this._detailVersion && !error.discarded) this.setData({ error: error.message, loaded: true }); }
      finally { if (!this._disposed && seq === this._detailVersion) this.setData({ loading: false }); }
    },
    dirty() { return (this.data.fields || []).some(f => !f.readOnly && text(this.data.values[f.key]) !== text((this._original || {})[f.key])); },
    async onSectionTap(e) {
      const section = e.currentTarget.dataset.section;
      if (section === this.data.section || this.data.saving) return;
      if (!this.data.id && section !== 'basic') { this.notice('请先保存基本资料'); return; }
      if (this.dirty() && !await this.confirm('尚有未保存的修改，确认切换栏目？')) return;
      this.setData({ section, list: [], totalCount: 0, listLoadState: 'hidden', listError: false, listTotals: [] });
      return this.loadDetail();
    },
    notice(message) { wx.showToast({ title: String(message || '操作失败').slice(0, 60), icon: 'none' }); },
    confirm(content) { return new Promise(resolve => wx.showModal({ title: '请确认', content, success: result => resolve(!!result.confirm), fail: () => resolve(false) })); },
    onFieldInput(e) { if (!this.data.saving) this.setData({ values: Object.assign({}, this.data.values, { [e.currentTarget.dataset.key]: e.detail.value }) }); },
    onFieldPick(e) {
      const key = e.currentTarget.dataset.key; const fields = this.data.fields.map(f => f.key === key ? Object.assign({}, f, { optionIndex: Number(e.detail.value) }) : f);
      const field = fields.find(f => f.key === key);
      if (field) this.setData({ fields, values: Object.assign({}, this.data.values, { [key]: field.options[Number(e.detail.value)] }) });
    },
    onFieldSwitch(e) { const key = e.currentTarget.dataset.key; this.setData({ values: Object.assign({}, this.data.values, { [key]: key === 'FirstSale' ? (e.detail.value ? 'Y' : 'N') : (e.detail.value ? 'True' : 'False') }) }); },
    onMultiField(e) { const key = e.currentTarget.dataset.key; this.setData({ values: Object.assign({}, this.data.values, { [key]: e.detail.value.join(',') }), fields: this.data.fields.map(f => f.key === key ? Object.assign({}, f, { choices: f.choices.map(choice => Object.assign({}, choice, { checked: e.detail.value.includes(choice.value) })) }) : f) }); },
    clearDate(e) { this.setData({ values: Object.assign({}, this.data.values, { [e.currentTarget.dataset.key]: '' }) }); },
    async saveDetail() {
      if (this.data.saving || this.data.loading || this._confirming) return;
      const values = {}; this.data.fields.filter(f => !f.readOnly).forEach(f => { values[f.key] = this.data.values[f.key] || ''; });
      if (kind === 'company' && this.data.capabilities.canGenerateCode) values.TQCode = this.data.values.TQCode || '';
      if (!this.data.id) values.DistrictId = this.data.values.DistrictId || '';
      const missing = this.data.fields.find(f => !f.readOnly && f.required && ['', 'select', '请选择'].includes(text(values[f.key])));
      if (missing) { this.notice('请填写' + missing.label); return; }
      const version = this._detailVersion, id = this.data.id, section = this.data.section, original = Object.assign({}, this._original);
      this._confirming = true; const ok = await this.confirm('确认保存当前资料？'); this._confirming = false;
      if (!ok || !this.isBusinessCurrent() || version !== this._detailVersion) return;
      this.setData({ saving: true });
      try {
        const result = await this.request('SaveDetail', { id, section, values, original });
        if (this._disposed) return;
        this.setData({ id: result.id }); cache.invalidateTags(['customer-directory']); this.notice(result.message);
        await this.loadDetail();
      } catch (error) { if (!error.discarded) this.notice(error.message); }
      finally { if (!this._disposed) this.setData({ saving: false }); }
    },
    async runAction(action, message, payload) {
      if (this.data.saving || this._confirming) return;
      const version = this._detailVersion, sheetVersion = this._sheetVersion;
      const snapshot = Object.assign({ id: this.data.id }, JSON.parse(JSON.stringify(payload || {})));
      this._confirming = true; const ok = await this.confirm(message); this._confirming = false;
      if (!ok || !this.isBusinessCurrent() || version !== this._detailVersion || sheetVersion !== this._sheetVersion) return;
      this.setData({ saving: true });
      try {
        const result = await this.request(action, snapshot); this.notice(result.message); cache.invalidateTags(['customer-directory']);
        if (action === 'ConvertCustomer') {
          wx.redirectTo({ url: '/pages/Other/' + (result.kind === 'company' ? 'CompanyDetail/CompanyDetail' : 'UserDetail/UserDetail') + '?id=' + encodeURIComponent(this.data.id) });
        } else { this.setData({ saving: false }); if (this.data.sheetVisible) this.closeSheet(); await this.loadDetail(); }
      } catch (error) { if (!error.discarded) this.notice(error.message); }
      finally { if (!this._disposed) this.setData({ saving: false }); }
    },
    convertCustomer() { return this.runAction('ConvertCustomer', kind === 'company' ? '确认转换为医院用户？' : '确认转换为供应商、代理商？'); },
    auditFirstSale() { if (kind === 'user') { this.notice('旧用户首营审核入口未接通，请联系管理员'); return; } return this.runAction('AuditFirstSale', '确认进行首营审核？'); },
    async generateCode() { try { const data = await this.request('GenerateTQCode', { filters: { region: this.data.values.Region || '' } }); this.setData({ values: Object.assign({}, this.data.values, { TQCode: data.code }) }); } catch (e) { if (!e.discarded) this.notice(e.message); } },
    pager(section) {
      if (!this._pagers[section]) this._pagers[section] = createPagination({ pageSize: 20,
        fetchPage: async req => { const result = await this.request('GetCards', { section, filters: req.query, pageNo: req.pageNo, pageSize: req.pageSize }); return Object.assign({}, result, { list: result.list.map((row, i) => Object.assign({}, row, { _key: row.id + '-' + (req.loadedCount + i) })) }); },
        onChange: (state) => { this._states[section] = state; if (this.data.section === section) this.applyList(state); } });
      return this._pagers[section];
    },
    applyList(state) {
      // 旧表 footer 对当前已展示行求和；无限列表按已加载行展示合计，不冒充全库统计。
      const labels = { charges: ['费用', '开票', '到款'], receipts: ['开票金额', '到款金额'], contracts: ['合同金额', '到款金额', '开票金额'] }[this.data.section] || [];
      const listTotals = labels.map(label => ({ label, value: state.list.reduce((sum, row) => {
        const field = (row.fields || []).find(f => f.label === label); const number = Number(field && field.value || 0);
        return sum + (Number.isFinite(number) ? number : 0);
      }, 0).toFixed(2) }));
      this.setData({ list: state.list, totalCount: state.totalCount, listLoading: state.isLoading, listError: state.errorPhase === 'reload', listLoadState: directory.loadState(state), listTotals });
    },
    retryList() { return this.pager(this.data.section).retry(); },
    onTypeFilter(e) { this._filters[this.data.section] = e.detail.value; this.setData({ selectedTypes: e.detail.value, filterOptions: this.data.filterOptions.map(x => Object.assign({}, x, { checked: e.detail.value.includes(x.value) })) }); return this.pager(this.data.section).reload({ types: e.detail.value.join(',') }); },
    openCard(e) { const card = this.data.list[Number(e.currentTarget.dataset.index)]; if (card && card.route) wx.navigateTo({ url: card.route }); },
    openCardAction(e) {
      const card = this.data.list[Number(e.currentTarget.dataset.index)];
      const action = card && (card.actions || [])[Number(e.currentTarget.dataset.action)];
      if (!action) return;
      if (action.route) wx.navigateTo({ url: action.route });
      else if (action.message === 'receipt-info') {
        // Q08：历史卡片进入完整发票详情，保留摘要方法供已有资料抽屉使用。
        if (!this.isBusinessCurrent() || !text(card.id)) return;
        wx.navigateTo({ url: '/pages/FinanceManagement/ReceiptDetail/ReceiptDetail?id=' + encodeURIComponent(card.id) });
      } else wx.showModal({ title: action.label, content: action.message, showCancel: false });
    },
    async openReceiptInfo(id) {
      if (!this.isBusinessCurrent()) return;
      this._receiptId = id; this.openPanel('receipt', '发票资料'); this.setData({ receiptLoading: true, receiptFields: [] });
      const version = this._sheetVersion; const context = this._businessContext;
      try {
        const result = await common.requestQuickApplyApi('/api/FinanceManagement/GetReceiptDetail', { id });
        if (!this.isBusinessCurrent() || version !== this._sheetVersion) return;
        if (!result || !result.success) { if (auth.isAuthFailure(result)) auth.handleUnauthorized({ context, route: '/' + this.route, query: this.options }); throw new Error(result && result.msg || '发票资料加载失败'); }
        this.setData({ receiptFields: receiptInfo.fields(result.data) });
      } catch (e) { if (this.isBusinessCurrent() && version === this._sheetVersion && !e.discarded) this.setData({ sheetError: e.message }); }
      finally { if (this.isBusinessCurrent() && version === this._sheetVersion) this.setData({ receiptLoading: false }); }
    },
    retryReceiptInfo() { return this.openReceiptInfo(this._receiptId); },
    addDevice() { wx.navigateTo({ url: '/pages/Other/DeviceDetail/DeviceDetail?customerId=' + encodeURIComponent(this.data.id) }); },
    openGeo() { this._geo = {}; this.openPanel('geo', '选择省份、城市、区县'); return this.loadGeo('', 0); },
    openPanel(mode, title) { this._sheetVersion = (this._sheetVersion || 0) + 1; this.setData({ sheetMode: mode, sheetTitle: title, sheetError: '' }); this.openSheet(); },
    onSheetClosed() { this._sheetVersion = (this._sheetVersion || 0) + 1; if (this._candidates) this._candidates.dispose(); this._candidates = null; },
    async loadGeo(parent, level) {
      const version = this._sheetVersion, seq = this._geoSeq = (this._geoSeq || 0) + 1;
      const current = () => this.isBusinessCurrent() && version === this._sheetVersion && seq === this._geoSeq;
      this.setData({ geoLoading: true, geoLevel: level, geoOptions: [], sheetError: '' });
      try { const data = await this.request('GetOptions', { filters: { group: 'geo', parent } }); if (current()) this.setData({ geoOptions: data.options }); }
      catch (e) { if (current() && !e.discarded) this.setData({ sheetError: e.message }); }
      finally { if (current()) this.setData({ geoLoading: false }); }
    },
    async chooseGeo(e) {
      const option = this.data.geoOptions[Number(e.currentTarget.dataset.index)]; if (!option) return;
      const level = this.data.geoLevel; this._geo[['Region', 'City', 'District'][level]] = option.label;
      if (level < 2) return this.loadGeo(option.value, level + 1);
      this._geo.DistrictId = option.value;
      const version = this._sheetVersion, seq = this._geoSeq;
      try { const result = await this.request('GetOptions', { filters: { group: 'area', region: this._geo.Region, city: this._geo.City } }); if (version !== this._sheetVersion || seq !== this._geoSeq || this._sheetClosing) return; this._geo.Area = result.area;
        this.setData({ values: Object.assign({}, this.data.values, this._geo) }); this.closeSheet();
      } catch (error) { if (!error.discarded && this.isBusinessCurrent() && version === this._sheetVersion && seq === this._geoSeq && !this._sheetClosing) this.setData({ sheetError: error.message }); }
    },
    geoRestart() { return this.loadGeo('', 0); },
    async openProduct() { this.openPanel('product', '添加供应产品'); this.setData({ selectedProduct: '', selectedProductLabel: '', productRemark: '', candidateKeyword: '' }); await this.loadProductOptions(); return this.searchCandidates(); },
    async loadProductOptions() {
      const version = this._sheetVersion, seq = this._productOptionsSeq = (this._productOptionsSeq || 0) + 1;
      try { const data = await this.request('GetOptions', { filters: { category: this.data.category, classify: this.data.classify } }); if (version === this._sheetVersion && seq === this._productOptionsSeq) this.setData({ categories: ['全部类别'].concat(data.categories), classifies: ['全部分类'].concat(data.classifies), sorts: ['全部小类'].concat(data.sorts) }); }
      catch (error) { if (!error.discarded && version === this._sheetVersion && seq === this._productOptionsSeq) this.setData({ sheetError: error.message }); }
    },
    async onProductFilter(e) { const key = e.currentTarget.dataset.key; const array = this.data[{ category: 'categories', classify: 'classifies', sort: 'sorts' }[key]]; const patch = { [key]: Number(e.detail.value) ? array[Number(e.detail.value)] : '', selectedProduct: '', selectedProductLabel: '' }; if (key === 'category') Object.assign(patch, { classify: '', sort: '' }); if (key === 'classify') patch.sort = ''; this.setData(patch); const version = this._sheetVersion; await this.loadProductOptions(); if (version === this._sheetVersion && !this._sheetClosing) return this.searchCandidates(); },
    onCandidateKeyword(e) { this.setData({ candidateKeyword: e.detail.value }); },
    searchCandidates() {
      if (!this._candidates) this._candidates = createPagination({ pageSize: 20,
        fetchPage: req => this.request('GetCandidates', { filters: req.query, pageNo: req.pageNo, pageSize: req.pageSize }),
        onChange: state => this.setData({ candidateList: state.list, candidateTotal: state.totalCount, candidateState: directory.loadState(state), candidateError: state.errorPhase === 'reload' }) });
      return this._candidates.reload({ candidate: 'product', keyword: this.data.candidateKeyword, category: this.data.category, classify: this.data.classify, sort: this.data.sort });
    },
    loadMoreCandidates() { if (this._candidates) return this._candidates.loadMore(); },
    retryCandidates() { if (this._candidates) return this._candidates.retry(); },
    chooseProduct(e) { const row = this.data.candidateList[Number(e.currentTarget.dataset.index)]; if (row) this.setData({ selectedProduct: row.value, selectedProductLabel: row.label }); },
    onLocalInput(e) { const key = e.currentTarget.dataset.key; if (['productRemark', 'evaluationRemark', 'fileCreated', 'fileFrom', 'fileTo'].includes(key)) this.setData({ [key]: e.detail.value }); },
    onLocalPicker(e) { const key = e.currentTarget.dataset.key; if (['creditIndex', 'technicalIndex', 'priceIndex', 'fileTypeIndex'].includes(key)) this.setData({ [key]: Number(e.detail.value) }); },
    saveProduct() { if (!this.data.selectedProduct) { this.notice('请先选择产品'); return; } return this.runAction('SaveCompanyProduct', '确认添加所选产品？', { values: { PMID: this.data.selectedProduct, Remark: this.data.productRemark } }); },
    openEvaluation() { this.openPanel('evaluation', '新增合作评价'); this.setData({ evaluationRemark: '' }); },
    saveEvaluation() { return this.runAction('SaveEvaluation', '确认保存合作评价？', { values: { Credit: String([10, 8, 4, 0][this.data.creditIndex]), Tec: String(this.data.technicalIndex), Price: String([1, 3, 5, 8, 10][this.data.priceIndex]), Remarks: this.data.evaluationRemark } }); },
    openFiles() { this.openPanel('files', '上传资质文件'); this.setData({ files: [], fileCreated: '', fileFrom: '', fileTo: '', fileTypeIndex: 0 }); },
    async selectFiles(e) {
      if (this.data.uploading || this.data.saving) return;
      const incoming = e.detail && e.detail.files || []; if (!incoming.length) return;
      const version = this._sheetVersion; this.setData({ uploading: true });
      try { for (const file of incoming) {
        const row = { name: file.name || file.fileName || '附件', selected: true, status: '上传中', token: '' };
        const index = this.data.files.length; this.setData({ files: this.data.files.concat([row]) });
        try { const uploaded = await this.uploadFile(file); if (version !== this._sheetVersion) return; row.token = uploaded.token; row.status = '上传完成'; }
        catch (error) { if (error.discarded) return; row.status = error.message || '上传失败，请重选'; row.selected = false; }
        if (version === this._sheetVersion) this.setData({ files: this.data.files.map((item, i) => i === index ? Object.assign({}, row) : item) });
      } } finally { if (!this._disposed && version === this._sheetVersion) this.setData({ uploading: false }); }
    },
    uploadFile(file) {
      if (!this.isBusinessCurrent()) return Promise.reject(Object.assign(new Error('页面身份已改变'), { discarded: true }));
      const context = auth.captureSessionContext();
      return new Promise((resolve, reject) => wx.uploadFile({ url: avatar.joinApiUrl('/api/LegacyCustomer/UploadAttachment', avatar.getApiBaseUrl()),
        filePath: file.path || file.tempFilePath, name: 'file', formData: { sessionId: auth.getSessionId(), id: this.data.id, originalName: file.name || file.fileName || '' },
        success: response => { if (this._disposed || !auth.isCurrentSession(context)) { reject(Object.assign(new Error('请求身份已改变'), { discarded: true })); return; }
          try { const result = typeof response.data === 'string' ? JSON.parse(response.data) : response.data;
            if (response.statusCode === 401 || auth.isAuthFailure(result)) { auth.handleUnauthorized({ context }); throw Object.assign(new Error('登录失效'), { discarded: true }); }
            if (response.statusCode !== 200 || !result.success) throw new Error(result.msg || '上传失败'); resolve(result.data);
          } catch (error) { reject(error); }
        }, fail: reject }));
    },
    onFileSelection(e) { const selected = e.detail.value; this.setData({ files: this.data.files.map((f, index) => Object.assign({}, f, { selected: selected.includes(String(index)) })) }); },
    saveFiles() { const files = this.data.files.filter(f => f.selected && f.token); if (!files.length) { this.notice('请先上传并选择附件'); return; } return this.runAction('SaveAttachments', '确认保存选中的资质文件？', { name: this.data.fileTypes[this.data.fileTypeIndex], createdDate: this.data.fileCreated, dateFrom: this.data.fileFrom, dateTo: this.data.fileTo, tokens: files.map(f => f.token) }); },
    deleteFile(e) { return this.runAction('DeleteAttachment', '确认删除该资质附件？', { attachmentId: e.currentTarget.dataset.id }); },
    async openFile(e) {
      try { const file = await this.request('GetAttachmentLocation', { attachmentId: e.currentTarget.dataset.id });
        const context = auth.captureSessionContext(); wx.showLoading({ title: '正在下载' });
        downloads.downloadFile({ url: avatar.joinApiUrl(file.url, avatar.getApiBaseUrl()), isCurrent: () => !this._disposed && auth.isCurrentSession(context),
          success: result => { const ext = (file.fileName.split('.').pop() || '').toLowerCase();
            if (/^(jpg|jpeg|png|gif|webp)$/.test(ext)) wx.previewImage({ urls: [result.tempFilePath] });
            else if (/^(pdf|doc|docx|xls|xlsx|ppt|pptx)$/.test(ext)) wx.openDocument({ filePath: result.tempFilePath, fileType: ext, showMenu: true, fail: () => this.notice('文件无法打开，请重试') });
            else if (wx.shareFileMessage) wx.shareFileMessage({ filePath: result.tempFilePath, fileName: file.fileName });
            else this.notice('当前设备不支持此文件类型'); }, fail: () => this.notice('下载失败，请重试'), complete: () => wx.hideLoading() });
      } catch (error) { if (!error.discarded) this.notice(error.message); }
    },
    goBack() { if (this.data.sheetVisible) return this.closeSheet(); wx.navigateBack({ fail: () => wx.reLaunch({ url: '/pages/Home/Home' }) }); }
  };
};
