'use strict';
var form = require('./stock-form');
var createPagination = require('../../../utils/pagination').createPagination;
var stockOperation = require('../../../utils/stock-write-operation');
var auth = require('../../../utils/auth');
var API = '/api/PartManagement/';
function clone(value) { return JSON.parse(JSON.stringify(value)); }
function errorText(error) { return error && error.message || '操作失败，请重试'; }

module.exports = {
  sendStockWrite: function (action, payload, context) {
    return stockOperation.send(stockOperation.prepare(action, payload, context), this.requestApi.bind(this));
  },
  stockActive: function () { return !this._disposed && (!this._pageAuth || this._pageAuth.visible); },
  stockError: function (error) { if (this.stockActive() && !(error && error.discarded)) wx.showToast({ title: errorText(error), icon: 'none' }); },
  stockConfirm: function (content) { return new Promise(function (resolve) { wx.showModal({ title: '确认操作', content: content, success: function (r) { resolve(!!r.confirm); }, fail: function () { resolve(false); } }); }); },
  refreshStockList: function () { if (this._disposed) return Promise.resolve(); return this.loadList(this._activeMode, this._activeFilters, { silent: true }).catch(function () {}); },
  loadStockOperationOptions: function () {
    var self = this;
    if (self._stockOptionsLoaded) return Promise.resolve(self.data.operationOptions);
    if (self._stockOptionsTask) return self._stockOptionsTask;
    self._stockOptionsTask = self.requestApi(API + 'GetPartStockOperationOptions', {}, '加载操作选项失败').then(function (result) {
      var data = result.data || {};
      var options = { storeHouses: form.options(data.storeHouses || data.StoreHouses), abstracts: form.options(data.abstracts || data.Abstracts, false), receivers: form.options(data.receivers || data.Receivers) };
      self._stockOptionsLoaded = true;
      self.setData({ operationOptions: options, canOperate: !!(data.canOut || data.CanOut), canDeleteAttachment: !!(data.canDeleteAttachment || data.CanDeleteAttachment) });
      if (self.data.inVisible) self.setStockIn(self.data.inForm);
      if (self.data.detailVisible && self._rawDetail) self.renderStockDetail();
      return options;
    }).finally(function () { self._stockOptionsTask = null; });
    return self._stockOptionsTask;
  },
  saveStockUsedLog: function (page) {
    var device = { platform: 'miniprogram', width: '', height: '', mobile: '', phone: '', os: '', tablet: '' };
    try {
      var info = wx.getSystemInfoSync();
      device.platform = info.platform || 'miniprogram'; device.width = String(info.screenWidth || ''); device.height = String(info.screenHeight || '');
      device.mobile = [info.brand, info.model].filter(Boolean).join(' '); device.phone = info.model || ''; device.os = info.system || '';
    } catch (e) { /* 设备信息失败不影响使用日志。 */ }
    return this.requestApi('/api/Document/SaveUsedlog', Object.assign({ page: page }, device), '').catch(function () {});
  },
  setStockIn: function (value) { this.setData({ inForm: value, inFields: form.fieldRows(value, 'in', this.data.operationOptions) }); },
  openStockIn: function () {
    this.resetStockModels();
    this._inVersion = (this._inVersion || 0) + 1;
    this.setData({ inVisible: true, inEntered: false, inMessage: '', modelOptions: [], modelIndex: 0, identifierIndex: 0, modelSelectorIndex: 0 });
    this.setStockIn(form.emptyIn()); this.enterStockOverlay('in');
    this.loadStockOperationOptions().catch(this.stockError.bind(this));
  },
  closeStockIn: function () { this._inVersion = (this._inVersion || 0) + 1; this.resetStockModels(); this.closeStockOverlay('in'); },
  onStockInInput: function (e) {
    if (this.data.stockSaving) return;
    var key = e.currentTarget.dataset.field;
    this.setStockIn(Object.assign({}, this.data.inForm, { [key]: e.detail.value }));
  },
  onStockInPicker: function (e) {
    if (this.data.stockSaving) return;
    var key = e.currentTarget.dataset.field, row = this.data.inFields.find(function (x) { return x.key === key; });
    if (row) this.setStockIn(Object.assign({}, this.data.inForm, { [key]: row.options[Number(e.detail.value)].value }));
  },
  onIdentifierSelector: function (e) {
    var index = Number(e.detail.value); this.setData({ identifierIndex: index });
    this.setStockIn(Object.assign({}, this.data.inForm, { identifierSelector: this.data.identifierOptions[index].value }));
  },
  onModelSelector: function (e) {
    var index = Number(e.detail.value); this.setData({ modelSelectorIndex: index });
    this.setStockIn(Object.assign({}, this.data.inForm, { modelSelector: this.data.modelSelectorOptions[index].value }));
  },
  findExistingStock: async function () {
    var input = clone(this.data.inForm), version = ++this._inVersion;
    if (!form.compact(input.identifier)) { this.stockError(new Error('请输入序列号或者防伪号后再查询！')); return; }
    // 先清掉旧部品身份，查询失败也不会把上一条记录再次保存。
    this.resetStockModels();
    this.setStockIn(Object.assign(form.emptyIn(), { identifier: input.identifier, identifierSelector: input.identifierSelector, modelSelector: input.modelSelector }));
    this.setData({ inMessage: '', modelOptions: [], modelIndex: 0 });
    try {
      var result = await this.requestApi(API + 'FindStockByIdentifier', { selector: input.identifierSelector, keyword: form.compact(input.identifier) }, '在库查询失败');
      if (!this.data.inVisible || version !== this._inVersion) return;
      var item = result.data;
      if (!item || !form.get(item, 'nameId')) { this.setStockIn(Object.assign({}, this.data.inForm, { newOrOld: 'New' })); this.setData({ inMessage: '该部品不在库，请查询并选择部品型号入库。' }); return; }
      var next = Object.assign({}, this.data.inForm, { newOrOld: 'Old', nameId: form.get(item, 'nameId') });
      ['partsName','partsNo','seriesNo','captcha','systemName','systemUnit','storeHouse','address','remarks','nowStock','lastStock','partsClass','partsOwner','source','cmcPart','bu','producerName','producerModel','producerPn'].forEach(function (key) { next[key] = form.get(item, key); });
      next.seriesNoOld = next.seriesNo; next.captchaOld = next.captcha;
      // 旧入库回填后仍由用户明确选择本次状态/摘要，不套用新品硬编码默认值。
      next.partsStatus = ''; next.abstract = '';
      this.setStockIn(next);
      this.setData({ inMessage: Number(next.nowStock) > 0 || Number(next.lastStock) > 0 ? '该部品目前在库或贷出，不能从这里入库！' : '该部品库存为0，请修改相应项目后保存。' });
    } catch (e) { if (version === this._inVersion) this.stockError(e); }
  },
  resetStockModels: function () {
    this._modelGeneration = (this._modelGeneration || 0) + 1;
    if (this._modelPagination) this._modelPagination.dispose();
    this._modelPagination = null;
    this.setData({ modelOptions: [], modelIndex: 0, modelHasLoaded: false, modelLoading: false, modelHasMore: false, modelTotal: 0, modelLoadedCount: 0, modelLoadState: 'hidden', modelError: '' });
  },
  getStockModelPagination: function () {
    var self = this;
    if (!this._modelPagination) this._modelPagination = createPagination({ pageSize: 20,
      fetchPage: function (request) {
        return self.requestApi(API + 'SearchPartModels', { selector: request.query.selector, keyword: request.query.keyword, pageNo: request.pageNo, pageSize: request.pageSize }, '部品查询失败').then(function (result) { return result.data; });
      },
      onChange: function (state, event) {
        if (self._disposed || !self.data.inVisible || event.query.generation !== self._modelGeneration) return;
        var list = [{ value: '', label: '请选择部品型号' }].concat(state.list.map(function (x) { return { value: form.get(x, 'id'), label: ('label' in x || 'Label' in x) ? form.get(x, 'label') : form.get(x, 'partsName') + '(' + form.get(x, 'partsNo') + ')' }; }));
        self.setData({ modelOptions: state.list.length ? list : [], modelIndex: Math.max(0, list.findIndex(function (x) { return x.value === self.data.inForm.modelId; })), modelHasLoaded: state.hasLoaded, modelLoading: state.isLoading || state.isLoadingMore, modelTotal: state.totalCount || 0, modelLoadedCount: state.list.length, modelHasMore: state.hasMore, modelError: state.error ? state.error.message : '', modelLoadState: state.errorPhase ? 'error' : ((state.isLoading || state.isLoadingMore) ? 'loading' : (state.list.length && !state.hasMore ? 'finished' : 'hidden')) });
      }
    });
    return this._modelPagination;
  },
  searchPartModels: function () {
    var input = clone(this.data.inForm); this._inVersion++;
    this._modelGeneration = (this._modelGeneration || 0) + 1;
    return this.getStockModelPagination().reload({ selector: input.modelSelector, keyword: input.modelKeyword || '', generation: this._modelGeneration }).catch(function () {});
  },
  loadMoreStockModels: function () { if (!this.data.stockSaving) return this.getStockModelPagination().loadMore().catch(function () {}); },
  retryStockModels: function () { return this.getStockModelPagination().retry().catch(function () {}); },
  onModelSelected: async function (e) {
    var index = Number(e.detail.value), selected = this.data.modelOptions[index], input = this.data.inForm, version = ++this._inVersion;
    this.setData({ modelIndex: index, inMessage: '' });
    this.setStockIn(Object.assign(form.emptyIn(), { identifier: input.identifier, identifierSelector: input.identifierSelector, modelSelector: input.modelSelector, modelKeyword: input.modelKeyword }));
    if (!selected || !selected.value) return;
    try {
      var result = await this.requestApi(API + 'GetPartModel', { id: selected.value }, '加载部品型号失败');
      if (!this.data.inVisible || version !== this._inVersion) return;
      var item = result.data;
      if (!item) throw new Error('部品型号不存在，请重新选择');
      this.setStockIn(Object.assign({}, this.data.inForm, { newOrOld: 'New', modelId: selected.value, partsName: form.get(item, 'partsName'), partsNo: form.get(item, 'partsNo'), systemName: form.get(item, 'systemName'), systemUnit: form.get(item, 'systemUnit'), bu: form.get(item, 'modality') }));
      this.setData({ modelIndex: Math.max(0, this.data.modelOptions.findIndex(function (x) { return x.value === selected.value; })) });
    } catch (error) { if (version === this._inVersion) this.stockError(error); }
  },
  checkStockFormIdentifiers: async function (mode) {
    var original = mode === 'edit' ? this.data.editForm : this.data.inForm;
    var sn = form.compact(original[mode === 'edit' ? 'SeriesNo' : 'seriesNo']), captcha = form.compact(original[mode === 'edit' ? 'CAPTCHA' : 'captcha']);
    if (mode === 'edit' && this._editOriginal) {
      if (sn === form.compact(this._editOriginal.SeriesNo)) sn = '';
      if (captcha === form.compact(this._editOriginal.CAPTCHA)) captcha = '';
    }
    if (mode === 'in' && original.newOrOld === 'Old') {
      if (sn === form.compact(original.seriesNoOld)) sn = '';
      if (captcha === form.compact(original.captchaOld)) captcha = '';
    }
    var nameId = mode === 'edit' ? this.data.detailHeader.nameId : (original.newOrOld === 'Old' ? original.nameId : '');
    var result = await this.requestApi(API + 'CheckStockIdentifiers', { nameId: nameId, seriesNo: sn, captcha: captcha }, '校验序列号失败');
    var data = result.data || {};
    return data.seriesNoExists || data.captchaExists ? '该序列号或防伪号的部品已在库，请确认后再操作！' : '';
  },
  onStockIdentifierBlur: async function (e) {
    if (!e.currentTarget.dataset.check || this.data.stockSaving) return;
    var mode = e.currentTarget.dataset.mode, key = e.currentTarget.dataset.field;
    var version = mode === 'edit' ? this._detailVersion : this._inVersion;
    var value = mode === 'edit' ? this.data.editForm[key] : this.data.inForm[key];
    if (!form.compact(value)) return;
    try {
      var message = await this.checkStockFormIdentifiers(mode);
      if (!message || version !== (mode === 'edit' ? this._detailVersion : this._inVersion)) return;
      if (value !== (mode === 'edit' ? this.data.editForm[key] : this.data.inForm[key])) return;
      if (mode === 'edit') this.setStockEdit(Object.assign({}, this.data.editForm, { [key]: this._editOriginal[key] || '' }));
      else this.setStockIn(Object.assign({}, this.data.inForm, { [key]: '' }));
      this.stockError(new Error(message));
    } catch (error) { this.stockError(error); }
  },
  saveStockIn: async function () {
    if (this.data.stockSaving) return;
    var context = auth.captureSessionContext();
    if (!auth.isCurrentSession(context)) return;
    var value = clone(this.data.inForm), version = this._inVersion, message = form.validateIn(value);
    if (message) { this.stockError(new Error(message)); return; }
    this.setData({ stockSaving: true });
    try {
      message = await this.checkStockFormIdentifiers('in'); if (!auth.isCurrentSession(context)) return; if (message) throw new Error(message);
      if (!await this.stockConfirm('确认保存入库吗？') || !auth.isCurrentSession(context) || version !== this._inVersion || !this.data.inVisible) return;
      value.quantity = Number(value.quantity); value.seriesNo = form.compact(value.seriesNo); value.captcha = form.compact(value.captcha);
      await this.sendStockWrite('SaveStockIn', value, context);
      if (version === this._inVersion) { this.closeStockIn(); wx.showToast({ title: '部品入库成功！', icon: 'none' }); }
      await this.refreshStockList();
    } catch (error) { this.stockError(error); } finally { if (!this._disposed) this.setData({ stockSaving: false }); }
  },
  addStockOutPart: async function (e) {
    var item = this.data.listData[Number(e.currentTarget.dataset.index)];
    if (!item || !(Number(item.nowStock) > 0)) return;
    if (this.data.outParts.some(function (part) { return part.nameId === item.nameId; })) { this.stockError(new Error('该部品已经在出库列表里！')); return; }
    if (!await this.stockConfirm('确定将该部品加入出库列表吗？') || !this.stockActive()) return;
    if (this.data.outParts.some(function (part) { return part.nameId === item.nameId; })) return;
    this.setData({ outParts: this.data.outParts.concat([{ nameId: item.nameId, partsName: item.partsName, partsNo: item.partsNo, seriesNo: item.seriesNo, captcha: item.captcha, quantity: Number(item.nowStock), maxQuantity: Number(item.nowStock), appDetailId: '', appDetailIndex: 0 }]) });
  },
  openStockOut: async function () {
    try {
      await this.loadStockOperationOptions(); if (!this.stockActive()) return;
      if (!this.data.canOperate) throw new Error('你无权限操作！');
      if (!this.data.outParts.length) throw new Error('请先选择部品并加入列表！');
      this._outVersion = (this._outVersion || 0) + 1;
      this.setData({ outVisible: true, outEntered: false, outTypeIndex: 0, outForm: { type: 'lend', appId: '', refNo: '', customer: '', receiver: '', memos: '', keyword: '', customerId: 'select' }, outCustomerOptions: form.options([]), outCustomerIndex: 0, outApplicationOptions: [{ id: '', label: '请选择部品申请' }], outApplicationIndex: 0, outDetailOptions: form.options([]), outStoreIndex: 0, outReceiverIndex: 0 });
      this.clearStockOutDetails(); this.enterStockOverlay('out'); await this.loadStockOutApplications();
    } catch (error) { this.stockError(error); }
  },
  closeStockOut: function () { this._outVersion = (this._outVersion || 0) + 1; this.closeStockOverlay('out'); },
  clearStockOutDetails: function () { this.setData({ outParts: this.data.outParts.map(function (p) { return Object.assign({}, p, { appDetailId: '', appDetailIndex: 0 }); }), outDetailOptions: form.options([]) }); },
  onOutTypeChange: function (e) {
    var index = Number(e.detail.value); this._outVersion++;
    this.setData({ outTypeIndex: index, outForm: Object.assign({}, this.data.outForm, { type: this.data.outTypeOptions[index].value, appId: '', refNo: '', customer: '', receiver: '', customerId: 'select' }), outApplicationIndex: 0, outStoreIndex: 0, outCustomerIndex: 0 });
    this.clearStockOutDetails();
    if (index < 2) this.loadStockOutApplications().catch(this.stockError.bind(this));
  },
  onStockOutInput: function (e) { if (!this.data.stockSaving) this.setData({ outForm: Object.assign({}, this.data.outForm, { [e.currentTarget.dataset.field]: e.detail.value }) }); },
  removeStockOutPart: async function (e) {
    if (this.data.stockSaving) return;
    var id = e.currentTarget.dataset.id;
    if (await this.stockConfirm('确实要移出该部品吗？')) this.setData({ outParts: this.data.outParts.filter(function (x) { return x.nameId !== id; }) });
  },
  changeStockOutQuantity: function (e) {
    if (this.data.stockSaving) return;
    var id = e.currentTarget.dataset.id, delta = Number(e.currentTarget.dataset.delta), item = this.data.outParts.find(function (x) { return x.nameId === id; });
    if (!item) return;
    var quantity = item.quantity + delta;
    if (quantity < 1 || quantity > item.maxQuantity) { this.stockError(new Error(quantity < 1 ? '部品数量至少为1，可使用移除按钮删除。' : '申请数量不能超过库存！')); return; }
    this.setData({ outParts: this.data.outParts.map(function (x) { return x === item ? Object.assign({}, x, { quantity: quantity }) : x; }) });
  },
  searchStockOutCustomers: async function () {
    var keyword = this.data.outForm.keyword || '', version = ++this._outVersion;
    this.setData({ outCustomerOptions: form.options([]), outCustomerIndex: 0, outApplicationOptions: [{ id: '', label: '请选择部品申请' }], outApplicationIndex: 0, outForm: Object.assign({}, this.data.outForm, { customerId: 'select', appId: '', refNo: '' }) });
    this.clearStockOutDetails(); if (!keyword) return;
    try {
      var result = await this.requestApi(API + 'GetStockOutCustomerOptions', { keyword: keyword }, '客户查询失败');
      if (this.data.outVisible && version === this._outVersion) this.setData({ outCustomerOptions: form.options(result.data) });
    } catch (error) { if (version === this._outVersion) this.stockError(error); }
  },
  onStockOutCustomer: function (e) {
    var index = Number(e.detail.value), option = this.data.outCustomerOptions[index]; this._outVersion++;
    this.setData({ outCustomerIndex: index, outForm: Object.assign({}, this.data.outForm, { customerId: option.value || 'select', customer: option.value ? option.label : '', appId: '', refNo: '' }) });
    this.clearStockOutDetails(); if (this.data.outForm.type !== 'return') this.loadStockOutApplications().catch(this.stockError.bind(this));
  },
  loadStockOutApplications: async function () {
    var version = this._outVersion, customerId = this.data.outForm.customerId || 'select';
    var result = await this.requestApi(API + 'GetStockOutApplicationOptions', { customerId: customerId }, '加载部品申请失败');
    if (!this.data.outVisible || version !== this._outVersion) return;
    this.setData({ outApplicationOptions: [{ id: '', label: '请选择部品申请' }].concat(result.data || []), outApplicationIndex: 0 });
  },
  onStockOutApplication: async function (e) {
    var index = Number(e.detail.value), selected = this.data.outApplicationOptions[index], version = ++this._outVersion;
    this.setData({ outApplicationIndex: index, outForm: Object.assign({}, this.data.outForm, { appId: selected.id, refNo: selected.refNo || '', customer: selected.customerName || this.data.outForm.customer }) });
    this.clearStockOutDetails(); if (!selected.id) return;
    try {
      var result = await this.requestApi(API + 'GetStockOutDetailOptions', { appId: selected.id }, '加载申请明细失败');
      if (this.data.outVisible && version === this._outVersion) this.setData({ outDetailOptions: form.options(result.data) });
    } catch (error) { if (version === this._outVersion) this.stockError(error); }
  },
  onStockOutDetail: function (e) {
    var id = e.currentTarget.dataset.id, index = Number(e.detail.value), selected = this.data.outDetailOptions[index];
    this.setData({ outParts: this.data.outParts.map(function (p) { return p.nameId === id ? Object.assign({}, p, { appDetailId: selected.value, appDetailIndex: index }) : p; }) });
  },
  onStockOutStore: function (e) {
    var index = Number(e.detail.value), selected = this.data.operationOptions.storeHouses[index];
    this.setData({ outStoreIndex: index, outForm: Object.assign({}, this.data.outForm, { customer: selected.value }) });
  },
  onStockOutReceiver: function (e) {
    var index = Number(e.detail.value), selected = this.data.operationOptions.receivers[index];
    this.setData({ outReceiverIndex: index, outForm: Object.assign({}, this.data.outForm, { receiver: selected.value }) });
  },
  saveStockOut: async function () {
    if (this.data.stockSaving) return;
    var context = auth.captureSessionContext();
    if (!auth.isCurrentSession(context)) return;
    var value = clone(this.data.outForm), parts = clone(this.data.outParts), version = this._outVersion;
    var message = !parts.length ? '请先选择部品并加入列表！' : '';
    if (value.type === 'lend' || value.type === 'repair') {
      if (!value.appId || !value.refNo || parts.some(function (x) { return !x.appDetailId; })) message = '请选择部品申请和每个部品的申请明细！';
      value.receiver = '';
    } else {
      if (!value.customer || !value.receiver || (value.type === 'move' && !form.compact(value.memos))) message = value.type === 'move' ? '请选择目标库房、接收人并填写移库说明！' : '请输入接收单位和接收人！';
      value.appId = value.refNo = value.type === 'return' ? '33' : '11';
      parts.forEach(function (p) { p.appDetailId = value.appId; });
    }
    if (message) { this.stockError(new Error(message)); return; }
    this.setData({ stockSaving: true });
    try {
      if (!await this.stockConfirm('确认保存出库吗？') || !auth.isCurrentSession(context) || version !== this._outVersion || !this.data.outVisible) return;
      await this.sendStockWrite('SaveStockOut', Object.assign({}, value, { parts: parts }), context);
      this.setData({ outParts: [] });
      if (version === this._outVersion) { this.closeStockOut(); wx.showToast({ title: '部品出库成功！', icon: 'none' }); }
      await this.refreshStockList();
    } catch (error) { this.stockError(error); } finally { if (!this._disposed) this.setData({ stockSaving: false }); }
  }
};
