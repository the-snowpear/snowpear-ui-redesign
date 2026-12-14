'use strict';
const { withPageAuth } = require('../../../utils/page-auth');
const auth = require('../../../utils/auth');
const env = require('../../../utils/env');
const cache = require('../../../utils/cache/index');
const downloads = require('../../../utils/cache/downloads');
const common = require('../../Apply/quickapply/common');
const { createPagination } = require('../../../utils/pagination');
const motion = require('../../../utils/list-motion');
const fields = require('./receipt-fields');
const tabs = [{ key: 'basic', label: '申请详情' }, { key: 'tail', label: '尾款跟踪' }, { key: 'void', label: '作废 / 重开' }, { key: 'files', label: '附件' }, { key: 'receipts', label: '发票履历' }, { key: 'contracts', label: '合同履历' }, { key: 'charges', label: '费用履历' }, { key: 'income', label: '到款履历' }, { key: 'logs', label: '系统日志' }];
const clone = value => JSON.parse(JSON.stringify(value));
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
Page(withPageAuth({
  data: { id: '', detail: null, loading: false, loadError: '', values: {}, items: [], basicFields: [], taxFields: [], total: '0.00', tabs, tab: 'basic', list: [], totalCount: 0, listLoading: false, listLoadState: 'hidden', listError: '', editing: false, saving: false, uploading: false, action: '', actionTitle: '', actionFields: [], actionValues: {}, childId: '', keepCustomerInfo: false, customerChanged: false },
  onLoad(query) {
    this._disposed = false; this._version = 0;
    this.setData(Object.assign({}, common.getNavLayout(), { id: common.decodeRouteValue(query.id || '') }));
    this._paging = createPagination({ pageSize: 20, fetchPage: r => this.api('GetCards', Object.assign({}, r.query, { pageNo: r.pageNo, pageSize: r.pageSize })), onChange: (state, event) => {
      if (this._disposed || event.query.kind !== this.data.tab) return;
      this.setData({ list: motion.buildVisibleMotionItems(state.list), totalCount: state.totalCount, listLoading: state.isLoading, listError: state.error?.message || '', listLoadState: state.isLoadingMore ? 'loading' : state.errorPhase === 'more' ? 'error' : state.hasLoaded && !state.hasMore && !state.error ? 'finished' : 'hidden' });
      if (event.type !== 'start') wx.stopPullDownRefresh();
    } });
    return this.load();
  },
  onShow() { this.setData(common.getNavLayout()); },
  onUnload() { this._disposed = true; this._version++; this._paging?.dispose(); },
  onPullDownRefresh() { if (this.data.saving || this.data.uploading || this.data.editing || this.data.action) { wx.stopPullDownRefresh(); return; } return this.load(); },
  onReachBottom() { if (this.data.tab !== 'basic' && !this.data.action) return this._paging.loadMore(); },
  async api(action, payload) {
    const context = auth.captureSessionContext();
    const result = await common.requestQuickApplyApi('/api/FinanceReceipt/' + action, payload);
    if (this._disposed || !auth.isCurrentSession(context)) throw Object.assign(new Error('页面上下文已失效'), { discarded: true });
    if (!result?.success) { if (auth.isAuthFailure(result)) auth.handleUnauthorized({ context, message: result?.msg, route: '/' + this.route, query: this.options || {} }); throw Object.assign(new Error(result?.msg || '操作未完成'), { result }); }
    return result.data;
  },
  showError(error) { if (!this._disposed && !error?.discarded) wx.showModal({ title: '提示', content: error?.message || '操作失败，请重试', showCancel: false }); },
  async load() {
    const version = ++this._version; this.setData({ loading: true, loadError: '' });
    try {
      const detail = await this.api('GetDetail', { id: this.data.id }); if (this._disposed || version !== this._version) return;
      if (!detail || !detail.values || !detail.permissions) throw new Error('发票详情响应不完整，请重新加载');
      detail.claims = Array.isArray(detail.claims) ? detail.claims : [];
      detail.legacyFiles = Array.isArray(detail.legacyFiles) ? detail.legacyFiles : [];
      const values = detail.values || {}; const items = (detail.items || []).map(line => Object.assign({}, line, { amount: line.amountText != null ? String(line.amountText) : line.amount == null ? '' : String(line.amount), unitPrice: line.unitPrice == null ? '' : String(line.unitPrice) }));
      this.setData({ detail, values, items, basicFields: fields.display(fields.basic, values), taxFields: fields.display(fields.tax, values), editing: false, customerChanged: false, keepCustomerInfo: false }); this.recalculate();
      if (this.data.tab !== 'basic') await this.reloadCards();
    } catch (error) { if (!this._disposed && version === this._version && !error.discarded) this.setData({ loadError: error.message, detail: null }); }
    finally { if (!this._disposed && version === this._version) { this.setData({ loading: false }); wx.stopPullDownRefresh(); } }
  },
  switchTab(e) { if (this.data.saving || this.data.uploading || this.data.editing || this.data.action) return; const tab = e.currentTarget.dataset.key; this.setData({ tab, list: [], listError: '', totalCount: 0 }); if (tab !== 'basic') this.reloadCards(); },
  reloadCards() { return this._paging.reload({ id: this.data.id, kind: this.data.tab }); },
  retryCards() { return this._paging.retry(); },
  beginEdit() { if (!this.data.detail?.permissions.canEdit || this.data.saving) return; this.setData({ editing: true, tab: 'basic', action: '' }); },
  cancelEdit() { if (!this.data.saving) return this.load(); },
  onInput(e) {
    if (this.data.saving || this.data.uploading) return;
    const key = e.currentTarget.dataset.key; const action = !!this.data.action;
    if (!action && !this.data.editing) return;
    const definitions = action ? fields.actions[this.data.action]?.fields || [] : fields.basic.concat(fields.tax);
    if (!definitions.some(f => f.key === key && !f.readOnly)) return;
    const values = Object.assign({}, action ? this.data.actionValues : this.data.values, { [key]: e.detail.value });
    if (this.data.action === 'confirmVoid' && key === 'newamount') {
      const before = Number(this.data.values.fp_weikuan || 0);
      values.balance = (before - (this.data.repeatedConfirmation ? 0 : Number(values.amount || 0)) + Number(values.newamount || 0)).toFixed(2);
    }
    this.setData(action ? { actionValues: values, actionFields: fields.display(definitions, values) } : { values, basicFields: fields.display(fields.basic, values), taxFields: fields.display(fields.tax, values), customerChanged: fields.tax.some(f => values[f.key] !== this.data.detail.values[f.key]) });
  },
  onPicker(e) {
    const definitions = this.data.action ? fields.actions[this.data.action]?.fields || [] : fields.basic;
    const f = definitions.find(item => item.key === e.currentTarget.dataset.key); if (!f?.choices) return;
    this.onInput({ currentTarget: e.currentTarget, detail: { value: f.choices[Number(e.detail.value)] || '' } });
  },
  keepCustomer(e) { this.setData({ keepCustomerInfo: e.detail.value.includes('keep') }); },
  onLineInput(e) { if (!this.data.editing || this.data.saving) return; const index = Number(e.currentTarget.dataset.index); const key = e.currentTarget.dataset.key; if (!['summary','specification','unit','amount','unitPrice'].includes(key) || !this.data.items[index]) return; this.setData({ ['items[' + index + '].' + key]: e.detail.value }); this.recalculate(); },
  addLine() {
    if (!this.data.editing || this.data.saving) return;
    const limit = Math.max(6, (this.data.detail?.items || []).length);
    if (this.data.items.length >= limit) return this.showError(new Error('旧页最多六行；已有更多历史明细时请在原数量内修改'));
    this.setData({ items: this.data.items.concat([{ id: '', summary: '', specification: '', unit: '', amount: '', unitPrice: '' }]) }); this.recalculate();
  },
  removeLine(e) { if (this.data.editing && !this.data.saving) { this.setData({ items: this.data.items.filter((_, i) => i !== Number(e.currentTarget.dataset.index)) }); this.recalculate(); } },
  recalculate() { const items = this.data.items.map(line => Object.assign({}, line, { total: fields.lineTotal(line).toFixed(2) })); this.setData({ items, total: items.reduce((sum,line) => sum + fields.lineTotal(line), 0).toFixed(2) }); },
  openAction(e) {
    if (this.data.saving || this.data.uploading || this.data.editing || !this.data.detail) return;
    const action = e.currentTarget.dataset.action; const spec = fields.actions[action]; if (!spec) return;
    const item = this.data.list.find(row => row.id === e.currentTarget.dataset.id); const values = Object.assign({}, item?.values || {}); const v = this.data.values; const actor = this.data.detail.permissions.actorName;
    if (action === 'audit') Object.assign(values, { decision: v.fp_shenpi_yj || 'Y' });
    if (action === 'issue') Object.assign(values, { number: v.fp_no || '', amount: v.kp_sum || v.fp_sum, tax: v.kp_tax || v.fp_type || '6%', date: (v.fp_kaipiao_date || today()).slice(0,10) });
    if (action === 'express') Object.assign(values, { courier: v.fp_kuaidi, number: v.fp_kuaidi_no, date: (v.fp_kuaidi_date || today()).slice(0,10) });
    if (action === 'sign') Object.assign(values, { signer: v.fp_queren, date: (v.fp_queren_date || today()).slice(0,10) });
    if (action === 'tail') { values.weikuan_comfirm ||= actor; values.comfirm_date ||= today(); }
    if (action === 'void' && !item) Object.assign(values, { zfck: 'zf', fp_no: v.fp_no, amount: v.kp_sum, ckamount: v.kp_sum, fp_worker: actor, fp_date: today(), Area: '北京' });
    if (action === 'confirmVoid') {
      // 旧确认面板取 newamount（尚未确认时为空即 0），不把申请 ckamount 当已确认金额。
      values.newamount ||= '0';
      const repeated = !!values.fp_querenren_date; values.balance = repeated ? v.fp_weikuan : (Number(v.fp_weikuan || 0) - Number(values.amount || 0) + (values.zfck === 'ck' ? Number(values.newamount || 0) : 0)).toFixed(2);
      // 已确认记录沿用原人员和时间；首次确认的实际时间由后端在保存时生成。
      if (!repeated) { values.fp_querenren = actor; values.fp_querenren_date = today(); }
      values.remind = values.fp_worker || '';
    }
    this.setData({ action, actionTitle: spec.title, actionFields: fields.display(spec.fields, values), actionValues: values, childId: item?.id || '', repeatedConfirmation: action === 'confirmVoid' && !!item?.values.fp_querenren_date });
    wx.pageScrollTo({ scrollTop: 0, duration: 250 });
  },
  closeAction() { if (!this.data.saving) this.setData({ action: '', actionValues: {}, actionFields: [], childId: '' }); },
  async submit() {
    if (this.data.saving || this.data.uploading || !this.data.detail || (!this.data.editing && !this.data.action)) return;
    const context = auth.captureSessionContext(); const version = this._version; const action = this.data.action || 'edit';
    const items = this.data.items.map(line => ({ id: line.id, summary: line.summary, specification: line.specification, unit: line.unit, amount: line.amount === '' ? null : Number(line.amount), amountText: line.amount, unitPrice: line.unitPrice === '' ? null : Number(line.unitPrice) }));
    if (action === 'edit' && items.some(line => (line.amount != null && !Number.isFinite(line.amount)) || line.unitPrice == null || !Number.isFinite(line.unitPrice))) return this.showError(new Error('请填写有效的数量与单价'));
    const payload = { id: this.data.id, revision: this.data.detail.revision, action, childId: this.data.childId, values: clone(action === 'edit' ? this.data.values : this.data.actionValues), items, keepCustomerInfo: this.data.keepCustomerInfo };
    this.setData({ saving: true });
    try {
      const confirm = await new Promise(resolve => wx.showModal({ title: action === 'edit' ? '保存发票申请' : this.data.actionTitle, content: this.data.repeatedConfirmation ? '该申请已经确认过。请核对共计票款，确认重新保存？' : '确认保存当前内容？', success: r => resolve(!!r.confirm), fail: () => resolve(false) }));
      if (!confirm || this._disposed || !auth.isCurrentSession(context) || version !== this._version) return;
      await this.api('Save', payload); cache.invalidateTags(['charges-list']); this.setData({ action: '', editing: false }); await this.load();
      if (!this._disposed && auth.isCurrentSession(context) && this.data.id === payload.id) wx.showToast({ title: '已保存', icon: 'success' });
    } catch (error) { this.showError(error); }
    finally { if (!this._disposed && auth.isCurrentSession(context)) this.setData({ saving: false }); }
  },
  async deleteRecord(e) {
    if (this.data.saving || this.data.uploading || !this.data.detail) return;
    const context = auth.captureSessionContext(); const version = this._version; const childId = e.currentTarget.dataset.id;
    const action = { tail: 'deleteTail', void: 'deleteVoid', files: 'deleteFile' }[this.data.tab]; if (!action) return;
    this.setData({ saving: true });
    try { const yes = await new Promise(resolve => wx.showModal({ title: '删除记录', content: '确认删除此记录？', success: r => resolve(!!r.confirm), fail: () => resolve(false) }));
      if (!yes || this._disposed || !auth.isCurrentSession(context) || version !== this._version) return;
      await this.api('Save', { id: this.data.id, childId, action, revision: this.data.detail.revision, values: {} }); await this.load();
    } catch (error) { this.showError(error); } finally { if (!this._disposed && auth.isCurrentSession(context)) this.setData({ saving: false }); }
  },
  async onFileSelect(e) {
    if (this.data.saving || this.data.uploading) return; const context = auth.captureSessionContext(); const id = this.data.id; this.setData({ uploading: true });
    try { for (const file of e.detail.files || []) {
      if (!auth.isCurrentSession(context) || this._disposed || this.data.id !== id) return;
      await new Promise((resolve,reject) => wx.uploadFile({ url: env.joinApiUrl('/api/FinanceReceipt/UploadFile'), filePath: file.path || file.tempFilePath, name: 'file', formData: { sessionId: context.sessionId, id, originalFileName: file.name || '' }, success: r => { try {
        if (this._disposed || !auth.isCurrentSession(context) || this.data.id !== id) throw Object.assign(new Error('上传上下文已失效'), { discarded: true });
        const data = typeof r.data === 'string' ? JSON.parse(r.data) : r.data;
        if (r.statusCode === 401 || auth.isAuthFailure(data)) auth.handleUnauthorized({ context, message: data?.msg, route: '/' + this.route, query: this.options || {} });
        if (r.statusCode !== 200 || !data?.success) throw new Error(data?.msg || '上传失败'); resolve(data.data);
      } catch(error) { reject(error); } }, fail: reject }));
    } if (auth.isCurrentSession(context) && !this._disposed) await this.reloadCards();
    } catch(error) { if (auth.isCurrentSession(context) && id === this.data.id) this.showError(error); } finally { if (!this._disposed && auth.isCurrentSession(context)) this.setData({ uploading: false }); }
  },
  async openCard(e) {
    const item = this.data.list.concat(this.data.detail?.legacyFiles || []).find(row => row.id === e.currentTarget.dataset.id); if (!item) return;
    if (this.data.tab === 'files') {
      const context = auth.captureSessionContext(); try { const file = await this.api('GetFile', { id: this.data.id, childId: item.id }); const downloaded = await downloads.fetch(env.joinApiUrl(file.url), { isCurrent: () => !this._disposed && auth.isCurrentSession(context) }); if (this._disposed || !auth.isCurrentSession(context)) return;
        if (/\.(png|jpe?g|gif|webp)$/i.test(file.fileName)) wx.previewImage({ urls: [downloaded.tempFilePath] }); else wx.openDocument({ filePath: downloaded.tempFilePath, fileType: file.fileName.split('.').pop().toLowerCase(), showMenu: true, fail: error => this.showError(error) });
      } catch(error) { this.showError(error); } return;
    }
    const route = { receipts: 'ReceiptDetail', contracts: 'ContractDetail', charges: 'ChargesDetail' }[this.data.tab];
    if (route) wx.navigateTo({ url: '/pages/FinanceManagement/' + route + '/' + route + '?id=' + encodeURIComponent(item.id) });
  },
  openSource() { const v = this.data.values; const route = v.fp_source === 'HT' ? 'ContractDetail' : ['SF','SFD'].includes(v.fp_source) ? 'ChargesDetail' : ''; if (route && v.fp_source_ID) wx.navigateTo({ url: '/pages/FinanceManagement/' + route + '/' + route + '?id=' + encodeURIComponent(v.fp_source_ID) }); },
  goBack() { if (this.data.saving || this.data.uploading) return; if (this.data.action) return this.closeAction(); if (this.data.editing) return this.cancelEdit(); if (getCurrentPages().length > 1) wx.navigateBack(); else wx.redirectTo({ url: '/pages/FinanceManagement/ReceiptBrowse/ReceiptBrowse' }); }
}, { title: '发票详情', customNavigation: true }));
