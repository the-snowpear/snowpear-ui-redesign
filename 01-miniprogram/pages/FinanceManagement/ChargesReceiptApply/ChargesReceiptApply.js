'use strict';

// 表单、部品弹层和返回拦截复用 ChargesAdd/ChargesDetail 的实现方式。
const auth = require('../../../utils/auth');
const cache = require('../../../utils/cache/index');
const overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');
const { withPageAuth } = require('../../../utils/page-auth');
const { getNavLayout, decodeRouteValue, normalizeString, requestQuickApplyApi } = require('../../Apply/quickapply/common');
const { FORM_FIELDS, calcReceiptLineTotal, normalizeReceiptForm, customerReceiptChanged, validateReceiptForm } = require('../receipt-apply-values');
const DETAIL_API = '/api/FinanceManagement/GetChargesReceiptApplyDetail';
const SAVE_API = '/api/FinanceManagement/SaveChargesReceiptApply';
const FIELD_GROUPS = {
  deliveryFields: [
    { key: 'courier', label: '快递方式', max: 20 }, { key: 'recipient', label: '收件人姓名', max: 20 },
    { key: 'phone', label: '收件人联系电话', max: 20 }, { key: 'address', label: '邮寄地址', max: 100, full: true }
  ],
  receiptFields: [
    { key: 'receiptName', label: '发票抬头', max: 50, full: true }, { key: 'taxRegistration', label: '纳税人识别号', max: 50, full: true },
    { key: 'receiptAddress', label: '地址', max: 100, full: true }, { key: 'receiptPhone', label: '电话', max: 20 },
    { key: 'bankDeposit', label: '开户行', max: 50 }, { key: 'bankAccount', label: '银行账户', max: 30, full: true }
  ]
};
function money(value) {
  // 旧申请的单价/合计落入 money 字段，保留最多四位，不能在预览中提前丢掉有效小数。
  return (Number(value) || 0).toFixed(4).replace(/(\.\d{2,}?)0+$/, '$1');
}
function normalizeLine(line, index) {
  const amount = line.amountText != null ? String(line.amountText) : line.amount == null ? '' : String(line.amount);
  return {
    id: normalizeString(line.id) || 'line-' + index, summary: normalizeString(line.summary), specification: normalizeString(line.specification),
    unit: normalizeString(line.unit), amount,
    unitPrice: line.unitPrice === null || line.unitPrice === undefined ? '' : money(line.unitPrice),
    total: money(calcReceiptLineTotal(amount, line.unitPrice))
  };
}

Page(withPageAuth({
  behaviors: [overlayBackIntercept],
  data: {
    ...FIELD_GROUPS, detail: null, isLoading: false, isSaving: false, isEntered: false,
    sourceLabel: '收费单编号', projectLabel: '收费项目',
    form: {}, invoiceTypes: [], invoiceCompanies: [], invoiceContents: [],
    typeIndex: 0, companyIndex: 0, contentIndex: 0,
    items: [], total: '0.00', customerChanged: false,
    sheetVisible: false, sheetEntered: false, editingIndex: -1,
    draft: { summary: '', specification: '', unit: '', amount: '', unitPrice: '', total: '0.00' }
  },

  onLoad(options) {
    this._id = decodeRouteValue((options || {}).id || '');
    this._source = decodeRouteValue((options || {}).source || 'SF').toUpperCase();
    this.setData(Object.assign({}, getNavLayout(), {
      sourceLabel: this._source === 'HT' ? '合同号码' : '收费单编号',
      projectLabel: this._source === 'HT' ? '合同项目' : '收费项目'
    }));
    this.saveUsedLog();
    this.loadDetail();
  },
  onShow() { this.setData(getNavLayout()); },
  onUnload() {
    this._disposed = true;
    clearTimeout(this._enterTimer);
    clearTimeout(this._sheetTimer);
    clearTimeout(this._sheetCloseTimer);
  },
  failure(result, fallback) {
    if (auth.isAuthFailure(result)) {
      auth.handleUnauthorized({ message: result.msg, context: result.context, isCurrent: () => !this._disposed });
      return;
    }
    wx.showModal({ title: '提示', content: (result && result.msg) || fallback, showCancel: false });
  },
  // 复制 ReceiptBrowse 的日志接入：身份由服务端解析，SF/HT 都保留旧共用页面标识。
  saveUsedLog() {
    const device = { platform: 'miniprogram', width: '', height: '', mobile: '', phone: '', os: '', tablet: '' };
    try {
      const info = typeof wx.getSystemInfoSync === 'function' ? wx.getSystemInfoSync() : {};
      const brand = normalizeString(info.brand);
      const model = normalizeString(info.model);
      device.platform = normalizeString(info.platform) || 'miniprogram';
      device.width = info.screenWidth != null ? String(info.screenWidth) : '';
      device.height = info.screenHeight != null ? String(info.screenHeight) : '';
      device.mobile = [brand, model].filter(Boolean).join(' ') || model || brand;
      device.phone = model;
      device.os = normalizeString(info.system);
    } catch (error) { /* 设备信息失败仍尝试写日志。 */ }
    return requestQuickApplyApi('/api/Document/SaveUsedlog', Object.assign({ page: '/TQM/finance/ReceiptApply.html' }, device))
      .catch(() => { /* 与已接入的查询页一致，日志失败不打断申请。 */ });
  },
  async loadDetail() {
    if (!['SF', 'HT'].includes(this._source)) { this.failure(null, '只能通过合同或者收费单申请发票！'); return; }
    if (!this._id) { this.failure(null, this._source === 'HT' ? '缺少合同编号' : '缺少收费单编号'); return; }
    this.setData({ isLoading: true });
    try {
      const result = await requestQuickApplyApi(DETAIL_API, { id: this._id, source: this._source });
      if (this._disposed) return;
      if (!result || !result.success) { this.failure(result, '加载开票信息失败'); return; }
      const detail = result.data;
      const form = normalizeReceiptForm(Object.assign({ keepCustomerInfo: false }, detail.form));
      const invoiceTypes = ['请选择'].concat(detail.invoiceTypes || []);
      const invoiceCompanies = ['请选择'].concat(detail.invoiceCompanies || []);
      const invoiceContents = ['请选择'].concat(detail.invoiceContents || []);
      this._originalForm = Object.assign({}, form);
      this.setData({
        detail, form, items: (detail.items || []).map(normalizeLine), customerChanged: false,
        invoiceTypes, invoiceCompanies, invoiceContents,
        typeIndex: Math.max(0, invoiceTypes.indexOf(form.invoiceType)),
        companyIndex: Math.max(0, invoiceCompanies.indexOf(form.invoiceCompany)),
        contentIndex: Math.max(0, invoiceContents.indexOf(form.invoiceContent))
      }, () => this.recalculate());
      this._enterTimer = setTimeout(() => this.setData({ isEntered: true }), 80);
    } catch (error) { if (!this._disposed) this.failure(error.result, error.message || '加载开票信息失败'); }
    finally { if (!this._disposed) this.setData({ isLoading: false }); }
  },
  onFormInput(e) {
    if (this.data.isSaving) return;
    const key = e.currentTarget.dataset.field;
    if (!FORM_FIELDS.includes(key)) return;
    this.setData({ ['form.' + key]: e.detail.value }, () => {
      this.setData({ customerChanged: customerReceiptChanged(this.data.form, this._originalForm) });
    });
  },
  onPickerChange(e) {
    if (this.data.isSaving) return;
    const kind = e.currentTarget.dataset.kind;
    const options = { type: ['invoiceTypes', 'invoiceType'], company: ['invoiceCompanies', 'invoiceCompany'], content: ['invoiceContents', 'invoiceContent'] }[kind];
    if (!options) return;
    const index = Number(e.detail.value) || 0;
    this.setData({ [kind + 'Index']: index, ['form.' + options[1]]: index ? this.data[options[0]][index] : '' });
  },
  onKeepCustomerChange(e) { this.setData({ 'form.keepCustomerInfo': e.detail.value.includes('keep') }); },
  recalculate() {
    const items = this.data.items.map(item => Object.assign({}, item, { total: money(calcReceiptLineTotal(item.amount, item.unitPrice)) }));
    const total = items.reduce((sum, item) => sum + calcReceiptLineTotal(item.amount, item.unitPrice), 0);
    this.setData({ items, total: money(total) });
  },
  openLine(e) {
    if (this.data.isSaving || this.data.isLoading) return;
    const index = Number(e.currentTarget.dataset.index);
    const item = Number.isInteger(index) && index >= 0 ? this.data.items[index] : null;
    clearTimeout(this._sheetCloseTimer);
    this.setData({
      editingIndex: item ? index : -1, sheetVisible: true, sheetEntered: false,
      draft: item ? Object.assign({}, item) : { summary: '', specification: '', unit: '', amount: '', unitPrice: '', total: '0.00' }
    }, () => { this._sheetTimer = setTimeout(() => this.setData({ sheetEntered: true }), 24); });
  },
  onLineInput(e) {
    const field = e.currentTarget.dataset.field;
    if (!['summary', 'specification', 'unit', 'amount', 'unitPrice'].includes(field)) return;
    this.setData({ ['draft.' + field]: e.detail.value }, () => {
      this.setData({ 'draft.total': money(calcReceiptLineTotal(this.data.draft.amount, this.data.draft.unitPrice)) });
    });
  },
  saveLine() {
    const draft = this.data.draft;
    if (!normalizeString(draft.summary) || normalizeString(draft.unitPrice) === '') {
      this.failure(null, '货物或应税劳务、服务名称，单价必须填写！'); return;
    }
    if (!Number.isFinite(Number(draft.unitPrice)) || !Number.isFinite(Number(draft.amount || 0))) {
      this.failure(null, '数量和单价必须是有效数字'); return;
    }
    if (Math.abs(Number(draft.unitPrice) * 10000 - Math.round(Number(draft.unitPrice) * 10000)) > 0.000001) {
      this.failure(null, '发票单价最多支持四位小数'); return;
    }
    const items = this.data.items.slice();
    const item = Object.assign({}, draft, { id: draft.id || 'line-' + Date.now() });
    if (this.data.editingIndex < 0) items.push(item);
    else items[this.data.editingIndex] = item;
    this.setData({ items }, () => { this.recalculate(); this.closeLine(); });
  },
  removeLine() {
    if (this.data.editingIndex < 0) return;
    wx.showModal({ title: '删除明细', content: '确实要移出该明细吗？', success: result => {
      if (!result.confirm) { this.failure(null, '你已取消移出该明细！！'); return; }
      const items = this.data.items.slice();
      items.splice(this.data.editingIndex, 1);
      this.setData({ items }, () => { this.recalculate(); this.closeLine(); });
    } });
  },
  closeLine() {
    clearTimeout(this._sheetTimer);
    this.setData({ sheetEntered: false });
    this._sheetCloseTimer = setTimeout(() => this.setData({ sheetVisible: false }), 260);
  },
  async save() {
    if (this.data.isSaving || this._confirmingSave || this.data.isLoading || !this.data.detail) return;
    this._confirmingSave = true;
    const confirmed = await new Promise(resolve => wx.showModal({
      title: '发票申请', content: '确认保存吗？', success: result => resolve(result.confirm), fail: () => resolve(false)
    }));
    this._confirmingSave = false;
    if (this._disposed || this.data.isSaving) return;
    if (!confirmed) { this.failure(null, '已经取消了保存操作。'); return; }
    const form = normalizeReceiptForm(this.data.form);
    const errors = validateReceiptForm(form, this.data.items);
    if (errors.length) { this.failure(null, errors.join('\n')); return; }
    this.setData({ isSaving: true });
    wx.showLoading({ title: '保存中…', mask: true });
    try {
      const result = await requestQuickApplyApi(SAVE_API, {
        id: this._id, source: this._source, form,
        customerInfoChanged: customerReceiptChanged(form, this._originalForm),
        items: this.data.items.map(item => ({
          id: item.id, summary: item.summary, specification: item.specification, unit: item.unit,
          amount: item.amount === '' ? null : Number(item.amount), amountText: item.amount, unitPrice: Number(item.unitPrice)
        }))
      });
      if (!result || !result.success) { this.failure(result, '保存发票申请失败'); return; }
      if (this._source === 'SF') cache.invalidateTags(['charges-list']);
      wx.hideLoading();
      // 旧页 alert 完整保存回执后才返回，让用户知道客户资料与通知的处理结果。
      await new Promise(resolve => wx.showModal({
        title: '发票申请', content: result.msg || '已成功提交发票申请！', showCancel: false, complete: resolve
      }));
      if (this._disposed) return;
      const pages = getCurrentPages();
      if (pages.length > 2) wx.navigateBack({ delta: 2 });
      else if (pages.length > 1) wx.navigateBack({ delta: 1 });
      else wx.redirectTo({ url: this._source === 'HT' ? '/pages/FinanceManagement/ContractBrowse/ContractBrowse' : '/pages/FinanceManagement/ChargesBrowse/ChargesBrowse' });
    } catch (error) { this.failure(error.result, error.message || '保存发票申请失败'); }
    finally { wx.hideLoading(); if (!this._disposed) this.setData({ isSaving: false }); }
  },
  goBack() {
    if (this.data.sheetVisible) { this.closeLine(); return; }
    if (this.data.isSaving) return;
    if (getCurrentPages().length > 1) wx.navigateBack({ delta: 1 });
    else wx.redirectTo({ url: (this._source === 'HT' ? '/pages/FinanceManagement/ContractDetail/ContractDetail?id=' : '/pages/FinanceManagement/ChargesDetail/ChargesDetail?id=') + encodeURIComponent(this._id) });
  },
  getOpenOverlayClosers() { return this.data.sheetVisible ? [() => this.closeLine()] : []; },
  noop() {}
}, { title: '发票申请', customNavigation: true }));
