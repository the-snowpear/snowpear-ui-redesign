'use strict';
const { createPagination } = require('../../utils/pagination');
const auth = require('../../utils/auth');
const avatar = require('../../utils/avatar');
const downloads = require('../../utils/cache/downloads');
const shared = require('./directory-common');
const fields = [ ['productName', '产品名称', 100], ['productModel', '规格型号', 50], ['producer', '生产厂家', 50], ['description', '产品描述', 250], ['remarks', '备注', 200] ];
const blank = () => ({ id: '', productName: '', productModel: '', category: 'select', classify: 'select', sort: 'select', producer: '', description: '', firstSale: 'Y', remarks: '' });
const confirm = title => new Promise(resolve => wx.showModal({ title, content: '确认后将保存本次操作。', success: r => resolve(!!r.confirm), fail: () => resolve(false) }));
const value = (row, lower, upper) => row[lower] != null ? row[lower] : row[upper] != null ? row[upper] : '';
function captureProduct(page) {
  const context = auth.captureSessionContext(), id = page.data.productId, sequence = page._productSequence;
  const ownsPage = () => !page._disposed && (!page._pageAuth || page._pageAuth.visible) && auth.isCurrentSession(context);
  return { id, ownsPage, current: () => ownsPage() && id === page.data.productId && sequence === page._productSequence };
}
module.exports = {
  data: { product: blank(), productFields: [], productTab: 'base', productLoading: false, productError: '', productDirty: false,
    productId: '', canAudit: false, canDeleteAttachment: false, productStatus: '', editCategories: [], editClassifies: [], editSorts: [],
    categoryIndex: 0, classifyIndex: 0, sortIndex: 0, firstSaleIndex: 0, firstSaleLabels: ['是', '否'],
    attachments: [], history: [], attachmentLoadState: 'hidden', historyLoadState: 'hidden', attachmentError: false, historyError: false,
    stagedFiles: [], fileCategories: ['注册证', '参数表', '手册', '其它'], fileCategoryIndex: 0, fileDateFrom: '', fileDateTo: '', saving: false, uploading: false },
  initializeProduct() { this._productSequence = 0; this._productOptionsSequence = 0; this._cardPagers = {}; },
  disposeProduct() { ++this._productSequence; ++this._productOptionsSequence; Object.values(this._cardPagers).forEach(p => p.dispose()); },
  syncProductFields() {
    this.setData({ productFields: fields.map(([key, label, max]) => ({ key, label, max, value: this.data.product[key] || '' })),
      firstSaleIndex: this.data.product.firstSale === 'N' ? 1 : 0,
      categoryIndex: Math.max(0, this.data.editCategories.indexOf(this.data.product.category)),
      classifyIndex: Math.max(0, this.data.editClassifies.indexOf(this.data.product.classify)),
      sortIndex: Math.max(0, this.data.editSorts.indexOf(this.data.product.sort)) });
  },
  async loadProductOptions() {
    const sequence = ++this._productOptionsSequence;
    try {
      const data = await this.requestApi('GetSearchOptions', { kind: 'product', filters: { editCategory: this.data.product.category, editClassify: this.data.product.classify } });
      if (this._disposed || sequence !== this._productOptionsSequence) return;
      const include = (list, selected) => ['select'].concat(list || []).concat(selected && selected !== 'select' && !(list || []).includes(selected) ? [selected] : []);
      this.setData({ editCategories: include(data.editCategories, this.data.product.category), editClassifies: include(data.editClassifies, this.data.product.classify), editSorts: include(data.editSorts, this.data.product.sort) });
      this.syncProductFields();
    } catch (error) { if (sequence === this._productOptionsSequence) this.showError(error); }
  },
  newProduct() {
    ++this._productSequence; this.resetProductCards();
    this.setData({ sheetMode: 'product', product: blank(), productId: '', productTab: 'base', productLoading: false, productError: '', productDirty: false, canAudit: false, productStatus: '' });
    this.syncProductFields(); this.openSheet(); return this.loadProductOptions();
  },
  async openProduct(id) {
    const sequence = ++this._productSequence; this.resetProductCards();
    this.setData({ sheetMode: 'product', productId: id, productLoading: true, productError: '', productTab: 'base', productDirty: false, product: blank(), canAudit: false }); this.openSheet();
    try {
      const data = await this.requestApi('GetProductDetail', { id });
      if (sequence !== this._productSequence || this._disposed) return;
      const r = data.detail || {}, product = blank(); product.id = id;
      for (const key of Object.keys(product)) if (key !== 'id') product[key] = String(value(r, key, key[0].toUpperCase() + key.slice(1)) || (['category', 'classify', 'sort'].includes(key) ? 'select' : key === 'firstSale' ? 'Y' : ''));
      this.setData({ product, productLoading: false, canAudit: !!data.canAudit, canDeleteAttachment: !!data.canDeleteAttachment, productStatus: String(value(r, 'firstSaleStatus', 'FirstSaleStatus')) });
      this.syncProductFields(); this.loadProductOptions();
    } catch (error) { if (sequence === this._productSequence && !error.discarded && !this._disposed) this.setData({ productLoading: false, productError: error.message }); }
  },
  retryProduct() { return this.openProduct(this.data.productId); },
  onProductInput(e) {
    const key = e.currentTarget.dataset.field;
    if (!fields.some(f => f[0] === key)) return;
    this.setData({ product: Object.assign({}, this.data.product, { [key]: e.detail.value }), productDirty: true }); this.syncProductFields();
  },
  onProductPicker(e) {
    const key = e.currentTarget.dataset.field, index = Number(e.detail.value);
    const choices = { category: this.data.editCategories, classify: this.data.editClassifies, sort: this.data.editSorts, firstSale: ['Y', 'N'] };
    if (!choices[key] || choices[key][index] === undefined) return;
    const patch = { [key]: choices[key][index] };
    if (key === 'category') patch.classify = patch.sort = 'select';
    if (key === 'classify') patch.sort = 'select';
    this.setData({ product: Object.assign({}, this.data.product, patch), productDirty: true }); this.syncProductFields();
    if (key === 'category' || key === 'classify') this.loadProductOptions();
  },
  async saveProduct() {
    if (this.data.saving || this.data.productLoading) return;
    const operation = captureProduct(this), payload = Object.assign({}, this.data.product);
    this.setData({ saving: true });
    try {
      if (!await confirm('确认保存产品资料？') || !operation.current()) return;
      const result = await this.requestApi('SaveProduct', payload);
      if (!operation.current()) return;
      wx.showToast({ title: '产品资料已保存', icon: 'none' });
      if (this._applied) this._pagination.reload(this._applied);
      await this.openProduct(result.id);
    } catch (error) { if (operation.current()) this.showError(error); } finally { if (operation.ownsPage()) this.setData({ saving: false }); }
  },
  async auditProduct() {
    if (this.data.saving || !this.data.canAudit || this.data.productDirty) return;
    const operation = captureProduct(this); this.setData({ saving: true });
    try {
      if (!await confirm('确认首营审核？') || !operation.current()) return;
      await this.requestApi('AuditProduct', { id: operation.id }); if (!operation.current()) return;
      if (this._applied) this._pagination.reload(this._applied); await this.openProduct(operation.id);
    } catch (error) { if (operation.current()) this.showError(error); } finally { if (operation.ownsPage()) this.setData({ saving: false }); }
  },
  resetProductCards() { Object.values(this._cardPagers || {}).forEach(p => p.dispose()); this._cardPagers = {}; this.setData({ attachments: [], history: [], stagedFiles: [], attachmentLoadState: 'hidden', historyLoadState: 'hidden', attachmentError: false, historyError: false }); },
  getProductPager(section) {
    if (this._cardPagers[section]) return this._cardPagers[section];
    const listKey = section === 'history' ? 'history' : 'attachments', stateKey = section === 'history' ? 'historyLoadState' : 'attachmentLoadState', errorKey = section === 'history' ? 'historyError' : 'attachmentError';
    const pager = createPagination({ pageSize: 20, fetchPage: async request => {
      const data = await this.requestApi(section === 'history' ? 'GetProductHistory' : 'GetProductAttachments', { id: request.query.id, pageNo: request.pageNo, pageSize: request.pageSize });
      if (!Array.isArray(data.list)) throw new Error('资料格式不正确'); return data;
    }, onChange: state => this.setData({ [listKey]: state.list, [stateKey]: shared.loadState(state), [errorKey]: state.errorPhase === 'reload', productCardsLoading: state.isLoading }) });
    this._cardPagers[section] = pager; return pager;
  },
  selectProductTab(e) {
    const tab = e.currentTarget.dataset.tab; this.setData({ productTab: tab });
    if (tab !== 'base' && this.data.productId && !this._cardPagers[tab]) this.getProductPager(tab).reload({ id: this.data.productId });
  },
  moreProductCards() { if (this.data.productTab !== 'base') return this.getProductPager(this.data.productTab).loadMore(); },
  retryProductCards() { return this.getProductPager(this.data.productTab).retry(); },
  onFileCategory(e) { this.setData({ fileCategoryIndex: Number(e.detail.value) || 0 }); },
  onFileDate(e) { this.setData({ [e.currentTarget.dataset.field]: e.detail.value }); },
  async chooseProductFiles(e) {
    if (this.data.uploading || !this.data.productId) return;
    this.setData({ uploading: true }); const id = this.data.productId, sequence = this._productSequence, context = auth.captureSessionContext();
    try {
      for (const file of (e.detail && e.detail.files) || []) {
        if (this._disposed || sequence !== this._productSequence || id !== this.data.productId || !auth.isCurrentSession(context)) return;
        const data = await new Promise((resolve, reject) => wx.uploadFile({ url: avatar.joinApiUrl('/api/LegacyDirectory/UploadProductAttachment', avatar.getApiBaseUrl()), filePath: file.path || file.tempFilePath, name: 'file', formData: { sessionId: auth.getSessionId(), id, originalName: file.name || '' },
          success: r => { try { if (r.statusCode !== 200) throw new Error('上传失败'); resolve(shared.checkResult(this, JSON.parse(r.data), context)); } catch (error) { reject(error); } }, fail: reject }));
        if (this._disposed || sequence !== this._productSequence || !auth.isCurrentSession(context)) return;
        this.setData({ stagedFiles: this.data.stagedFiles.concat(Object.assign({}, data, { selected: true })) });
      }
    } catch (error) { if (!this._disposed && auth.isCurrentSession(context)) this.showError(error); }
    finally { if (!this._disposed && auth.isCurrentSession(context)) this.setData({ uploading: false }); }
  },
  toggleStagedFile(e) { const index = Number(e.currentTarget.dataset.index); this.setData({ stagedFiles: this.data.stagedFiles.map((f, i) => i === index ? Object.assign({}, f, { selected: !f.selected }) : f) }); },
  async saveProductFiles() {
    if (this.data.saving || this.data.uploading) return;
    const operation = captureProduct(this), payload = { id: this.data.productId, name: this.data.fileCategories[this.data.fileCategoryIndex], dateFrom: this.data.fileDateFrom, dateTo: this.data.fileDateTo, tokens: this.data.stagedFiles.filter(f => f.selected).map(f => f.token) };
    this.setData({ saving: true });
    try {
      if (!await confirm('确认保存所选附件？') || !operation.current()) return;
      await this.requestApi('SaveProductAttachments', payload); if (!operation.current()) return;
      this.setData({ stagedFiles: [] }); this.getProductPager('attachments').reload({ id: this.data.productId });
    } catch (error) { if (operation.current()) this.showError(error); } finally { if (operation.ownsPage()) this.setData({ saving: false }); }
  },
  async deleteProductFile(e) {
    if (this.data.saving || !this.data.canDeleteAttachment) return; const file = this.data.attachments[Number(e.currentTarget.dataset.index)]; if (!file) return;
    const operation = captureProduct(this); this.setData({ saving: true });
    try {
      if (!await confirm('确认删除此附件关联？') || !operation.current()) return;
      await this.requestApi('DeleteProductAttachment', { id: operation.id, attachmentId: String(file.ID || file.id) });
      if (operation.current()) this.getProductPager('attachments').reload({ id: operation.id });
    } catch (error) { if (operation.current()) this.showError(error); } finally { if (operation.ownsPage()) this.setData({ saving: false }); }
  },
  async openProductFile(e) {
    const file = this.data.attachments[Number(e.currentTarget.dataset.index)]; if (!file) return;
    const context = auth.captureSessionContext(), id = this.data.productId, sequence = this._productSequence;
    const current = () => !this._disposed && (!this._pageAuth || this._pageAuth.visible) && auth.isCurrentSession(context) && id === this.data.productId
      && sequence === this._productSequence && this.data.sheetVisible && this.data.sheetEntered && this.data.sheetMode === 'product';
    try {
      const result = await this.requestApi('GetProductAttachmentLocation', { id, attachmentId: String(file.ID || file.id) });
      if (!current()) return;
      const url = avatar.joinApiUrl(result.url, avatar.getApiBaseUrl());
      if (/\.(png|jpe?g|gif|bmp|webp)(\?|$)/i.test(url)) return wx.previewImage({ current: url, urls: [url] });
      const downloaded = await downloads.fetch(url, { isCurrent: current });
      if (!current()) return;
      wx.openDocument({ filePath: downloaded.tempFilePath, showMenu: true, fail: () => {
        if (!current()) return;
        wx.showModal({ title: '暂不能预览此格式', content: '可以复制附件链接后在浏览器打开。', confirmText: '复制链接',
          success: answer => { if (current() && answer.confirm) wx.setClipboardData({ data: url }); } });
      } });
    } catch (error) { if (current()) this.showError(error); }
  }
};
