const { requestQuickApplyApi, normalizeString } = require('../../Apply/quickapply/common');
const env = require('../../../utils/env');
const downloads = require('../../../utils/cache/downloads');
const cache = require('../../../utils/cache/index');

// 复制 BlackboardPending 的双层动画口径，只有顶部把手可以拖动，关闭完成后才释放背景滚动。
const ANIMATION_MS = 320;
const TRANSITION = '320ms cubic-bezier(0.22, 0.61, 0.36, 1)';
const REBOUND = '220ms cubic-bezier(0.22, 0.61, 0.36, 1)';
function panelStyle(y, transition) {
  return 'transform: translate3d(0,' + (typeof y === 'number' ? Math.max(0, y) + 'px' : y) + ',0); transition: transform ' + transition + ';';
}
function backdropStyle(progress, transition) {
  return 'opacity:' + Math.max(0, Math.min(1, progress)).toFixed(3) + '; transition: opacity ' + transition + ';';
}
function confirm(title, content) {
  return new Promise(resolve => wx.showModal({ title, content, confirmText: '确认', success: result => resolve(result.confirm), fail: () => resolve(false) }));
}
function value(item, key) { return item && (item[key] !== undefined ? item[key] : item[key.charAt(0).toUpperCase() + key.slice(1)]); }
function relations(items) {
  return (items || []).map(item => ({ id: value(item, 'id'), type: value(item, 'type'), contractNo: value(item, 'contractNo') }));
}

const data = {
  actionVisible: false, actionEntered: false, actionKind: '', actionTitle: '', actionSubtitle: '', actionForm: {},
  actionPanelStyle: panelStyle('100%', TRANSITION), actionBackdropStyle: backdropStyle(0, TRANSITION),
  actionSaving: false, actionLoading: false, actionError: '', actionSubmitText: '确认提交',
  paymentAreas: ['北京', '上海'], paymentTypes: ['请选择', '银行转账', '银行汇款', '现金', '其它'],
  purchaseTypes: ['请选择', '购设备', '购配件', '购服务', '其它'], auditResults: ['请选择', '同意', '不同意'],
  relationKeyword: '', relationCustomers: [], relationContracts: [], relationItems: [],
  relationCustomerIndex: 0, relationContractIndex: 0, relationCustomerName: '', relationContractNo: '', relationTargetId: '',
  workerOptions: [], workerOptionsLoading: false
};

const methods = {
  contractIdentity() { return normalizeString(value(this.data.header, 'id') || this._id); },
  getOpenOverlayClosers() { return this.data.actionVisible ? [this.closeActionSheet.bind(this)] : []; },
  noop() {},
  clearActionTimers() {
    ['_actionEnterTimer', '_actionCloseTimer', '_actionSettleTimer'].forEach(key => { clearTimeout(this[key]); this[key] = null; });
    this._actionOptionsSeq = (this._actionOptionsSeq || 0) + 1;
  },
  setActionVisual(y, transition, progress) {
    this.setData({ actionPanelStyle: panelStyle(y, transition), actionBackdropStyle: backdropStyle(progress, transition) });
  },
  openActionSheet(kind, title, form, extras) {
    if (this.data.actionSaving || this.data.isLoading) return;
    this.clearActionTimers();
    this._actionDrag = null;
    this._actionSettled = false;
    this.setData(Object.assign({ actionKind: kind, actionTitle: title, actionForm: form || {}, actionError: '',
      actionVisible: true, actionEntered: false, actionLoading: false,
      actionSubtitle: normalizeString(value(this.data.header, 'contractID1') || value(this.data.header, 'contractId')),
      actionPanelStyle: panelStyle('100%', TRANSITION), actionBackdropStyle: backdropStyle(0, TRANSITION),
      actionSubmitText: kind === 'relation' ? '添加关联' : kind === 'audit' ? '确认审核' : '提交申请'
    }, extras), () => {
      if (this._disposed || this._actionCloseTimer || !this.data.actionVisible) return;
      this._actionEnterTimer = setTimeout(() => {
        this._actionEnterTimer = null;
        this.setData({ actionEntered: true, actionPanelStyle: panelStyle(0, TRANSITION), actionBackdropStyle: backdropStyle(1, TRANSITION) });
        this._actionSettleTimer = setTimeout(() => {
          this._actionSettled = true;
          if (this._actionPendingOptions) { const apply = this._actionPendingOptions; this._actionPendingOptions = null; apply(); }
        }, ANIMATION_MS);
      }, 24);
    });
  },
  closeActionSheet() {
    if (this.data.actionSaving) return false;
    if (!this.data.actionVisible || this._actionCloseTimer) return true;
    this.clearActionTimers();
    this._actionPendingOptions = null;
    this._actionDrag = null;
    if (wx.hideKeyboard) wx.hideKeyboard({ fail() {} });
    this.setData({ actionEntered: false, actionPanelStyle: panelStyle('100%', TRANSITION), actionBackdropStyle: backdropStyle(0, TRANSITION) });
    this._actionCloseTimer = setTimeout(() => {
      this._actionCloseTimer = null;
      if (!this._disposed) this.setData({ actionVisible: false });
    }, ANIMATION_MS);
    return true;
  },
  onActionHandleStart(e) {
    const touch = e.touches && e.touches[0];
    if (!touch || this.data.actionSaving) return;
    this._actionDrag = { x: touch.clientX, y: touch.clientY, offset: 0 };
    this.setActionVisual(0, 'none', 1);
  },
  onActionHandleMove(e) {
    const touch = e.touches && e.touches[0], drag = this._actionDrag;
    if (!touch || !drag) return;
    const dx = touch.clientX - drag.x, dy = touch.clientY - drag.y;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 12) return;
    drag.offset = Math.max(0, dy);
    this.setActionVisual(drag.offset, 'none', 1 - drag.offset / 216);
  },
  onActionHandleEnd(e) {
    const drag = this._actionDrag, touch = e.changedTouches && e.changedTouches[0];
    if (!drag) return;
    this._actionDrag = null;
    if (touch && touch.clientY - drag.y > 72 && Math.abs(touch.clientY - drag.y) > Math.abs(touch.clientX - drag.x)
      && this.closeActionSheet() !== false) return;
    this.setActionVisual(0, REBOUND, 1);
  },
  onActionHandleCancel() { this._actionDrag = null; this.setActionVisual(0, REBOUND, 1); },
  onAuditChoice(e) {
    if (!this.data.actionSaving) this.setData({ 'actionForm.result': e.currentTarget.dataset.result, actionError: '' });
  },
  onActionInput(e) {
    const key = e.currentTarget.dataset.field;
    if (this.data.actionSaving || !key) return;
    this.setData({ ['actionForm.' + key]: e.detail.value, actionError: '' });
  },
  onActionPicker(e) {
    const key = e.currentTarget.dataset.field, source = e.currentTarget.dataset.options;
    const list = this.data[source] || [];
    if (!this.data.actionSaving) this.setData({ ['actionForm.' + key]: list[Number(e.detail.value)] || '', actionError: '' });
  },
  openContractAudit(e) {
    const item = this.data.auditItems[Number(e.currentTarget.dataset.index)];
    if (!item) return;
    if (!item.canAudit) { wx.showToast({ title: item.audited ? '已经审批，不用再审' : '你不是审核人本人，无权审批', icon: 'none' }); return; }
    this.openActionSheet('audit', '合同审核', { sequence: item.sequence, auditor: item.auditor, result: '请选择', advice: '' });
  },
  openContractPayment() {
    if (!this.data.canPayment) { wx.showToast({ title: this.data.actionBlockReason || '当前合同不能申请付款', icon: 'none' }); return; }
    const header = this.data.header || {};
    this.openActionSheet('payment', '付款申请', {
      area: '北京', amount: normalizeString(value(header, 'contractAmount1')), paymentType: '请选择', purchaseType: '请选择',
      deadline: '', acceptName: normalizeString(value(header, 'customerName')), acceptBank: '', acceptAccount: '', receiptInfo: ''
    });
  },
  async verifyContract() {
    if (this._verifying || this.data.actionSaving || this.data.isLoading) return;
    this._verifying = true;
    try {
      const verified = normalizeString(value(this.data.header, 'verify'));
      if (!await confirm('合同复核', verified ? '该合同已有复核记录，确认再次复核并确认合同信息无误？' : '确认合同信息无误？')) return;
      const result = await requestQuickApplyApi('/api/FinanceManagement/SaveContractVerification', { id: this.contractIdentity() });
      if (this._disposed) return;
      if (!result || !result.success) { this.handleRequestFailure(result, '复核失败'); return; }
      wx.showToast({ title: result.msg || '已复核', icon: 'none' });
      await this.loadPageData();
    } catch (error) { if (!this._disposed && !error.discarded) this.handleRequestFailure(error.result, error.message || '复核失败'); }
    finally { this._verifying = false; }
  },
  openContractRelations() {
    if (!this.data.canRelate) { wx.showToast({ title: '只有经理、文员有合同关联权限', icon: 'none' }); return; }
    this.openActionSheet('relation', '合同关联', {}, { relationKeyword: '', relationCustomers: [], relationContracts: [],
      relationCustomerName: '', relationContractNo: '', relationTargetId: '', relationCustomerIndex: 0, relationContractIndex: 0,
      relationItems: relations(this.data.relations) });
    this.loadRelationOptions('', '');
  },
  onRelationKeyword(e) { this.setData({ relationKeyword: e.detail.value }); },
  searchRelationCustomers() {
    if (!normalizeString(this.data.relationKeyword)) { this.setData({ actionError: '请输入用户关键字' }); return; }
    this.setData({ relationCustomerName: '', relationContractNo: '', relationTargetId: '', relationContracts: [] });
    this.loadRelationOptions(this.data.relationKeyword, '');
  },
  onRelationCustomerChange(e) {
    const index = Number(e.detail.value), customer = this.data.relationCustomers[index];
    if (!customer) return;
    this.setData({ relationCustomerIndex: index, relationCustomerName: value(customer, 'customerName'), relationContractNo: '', relationTargetId: '' });
    this.loadRelationOptions('', value(customer, 'customerId'));
  },
  onRelationContractChange(e) {
    const index = Number(e.detail.value), contract = this.data.relationContracts[index];
    if (!contract) return;
    this.setData({ relationContractIndex: index, relationTargetId: contract.id, relationContractNo: contract.contractNo, actionError: '' });
  },
  async loadRelationOptions(keyword, customerId) {
    const sequence = this._actionOptionsSeq = (this._actionOptionsSeq || 0) + 1;
    const current = () => !this._disposed && this.data.actionVisible && this.data.actionKind === 'relation' && sequence === this._actionOptionsSeq;
    this.setData({ actionLoading: true, actionError: '' });
    try {
      const result = await requestQuickApplyApi('/api/FinanceManagement/GetContractDetailOptions', { id: this.contractIdentity(), keyword, customerId });
      if (!current()) return;
      if (!result || !result.success) { this.handleRequestFailure(result, '关联选项加载失败'); this.setData({ actionError: '关联选项加载失败，请重试', actionLoading: false }); return; }
      const options = result.data || {};
      const apply = () => {
        if (!current()) return;
        const customers = value(options, 'customers') || [];
        const patch = { actionLoading: false, relationContracts: relations(value(options, 'contracts')), relationTargetId: '', relationContractNo: '' };
        if (!customerId) {
          patch.relationCustomers = customers.map(item => ({ customerId: value(item, 'customerId'), customerName: value(item, 'customerName') }));
          patch.relationCustomerIndex = 0;
          patch.relationCustomerName = !keyword && customers.length ? value(customers[0], 'customerName') : '';
        }
        if (value(options, 'relationsLoaded')) patch.relationItems = relations(value(options, 'relations'));
        this.setData(patch);
      };
      if (this._actionSettled) apply(); else this._actionPendingOptions = apply;
    } catch (error) {
      if (current() && !error.discarded) this.setData({ actionLoading: false, actionError: error.message || '关联选项加载失败，请重试' });
    }
  },
  retryRelationOptions() {
    const customer = this.data.relationCustomers[this.data.relationCustomerIndex];
    this.loadRelationOptions(this.data.relationKeyword, this.data.relationCustomerName && customer ? value(customer, 'customerId') : '');
  },
  async removeContractRelation(e) {
    const item = this.data.relationItems[Number(e.currentTarget.dataset.index)];
    if (!item || this.data.actionSaving) return;
    await this.submitContractAction('/api/FinanceManagement/SaveContractRelation', { targetId: item.id, targetType: item.type, remove: true },
      '解除关联', '确认解除与 ' + item.contractNo + ' 的关联？', true);
  },
  async submitActionSheet() {
    if (this.data.actionSaving || this.data.actionLoading) return;
    const form = this.data.actionForm || {};
    let endpoint, payload, prompt;
    if (this.data.actionKind === 'audit') {
      if (!['同意', '不同意'].includes(form.result)) { this.setData({ actionError: '请选择审核结果' }); return; }
      endpoint = 'SaveContractDetailAudit'; payload = form; prompt = '确认保存本次审核结果？';
    } else if (this.data.actionKind === 'payment') {
      const missing = ['amount', 'deadline', 'acceptName', 'acceptBank', 'acceptAccount'].some(key => !normalizeString(form[key]));
      if (missing || !Number.isFinite(Number(form.amount)) || Number(form.amount) === 0 || form.paymentType === '请选择' || form.purchaseType === '请选择') {
        this.setData({ actionError: '请填写非零付款金额、付款方式、交易类型、截止时间及完整收款信息' }); return;
      }
      endpoint = 'SaveContractPaymentApply'; payload = form; prompt = '确认提交这份付款申请？';
    } else {
      if (!this.data.relationTargetId) { this.setData({ actionError: '请选择需要关联的合同' }); return; }
      endpoint = 'SaveContractRelation'; payload = { targetId: this.data.relationTargetId, targetType: 'HT', remove: false }; prompt = '确认添加所选合同关联？';
    }
    await this.submitContractAction('/api/FinanceManagement/' + endpoint, payload, this.data.actionTitle, prompt, this.data.actionKind === 'relation');
  },
  async submitContractAction(endpoint, payload, title, prompt, keepOpen) {
    if (this.data.actionSaving || this._actionConfirming) return;
    this._actionConfirming = true;
    try {
      if (!await confirm(title, prompt) || this._disposed || !this.data.actionVisible) return;
      this.setData({ actionSaving: true, actionError: '' });
      const result = await requestQuickApplyApi(endpoint, Object.assign({}, payload, { id: this.contractIdentity() }));
      if (this._disposed) return;
      if (!result || !result.success) { this.handleRequestFailure(result, '提交失败'); this.setData({ actionError: result && result.msg || '提交失败，请重试' }); return; }
      wx.showToast({ title: result.msg || '操作成功', icon: 'none' });
      this.setData({ actionSaving: false });
      if (!keepOpen) this.closeActionSheet();
      await this.loadPageData();
      if (keepOpen && this.data.actionVisible) this.retryRelationOptions();
    } catch (error) {
      if (!this._disposed && !error.discarded) this.setData({ actionError: error.message || '提交失败，请重试' });
    } finally {
      this._actionConfirming = false;
      if (!this._disposed) this.setData({ actionSaving: false });
    }
  },
  async openAttachment(e) {
    const url = env.joinApiUrl(normalizeString(e.currentTarget.dataset.location));
    const name = normalizeString(e.currentTarget.dataset.name);
    if (!e.currentTarget.dataset.location || !/^https?:\/\//i.test(url)) { wx.showToast({ title: '附件地址不可用', icon: 'none' }); return; }
    const extension = (name.split('.').pop() || '').toLowerCase();
    if (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(extension)) { wx.previewImage({ current: url, urls: [url] }); return; }
    if (!['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx'].includes(extension)) { wx.setClipboardData({ data: url }); return; }
    const token = cache.captureContext();
    const current = () => !this._disposed && cache.isCurrent(token);
    wx.showLoading({ title: '打开附件', mask: true });
    try {
      const file = await downloads.fetch(url, { isCurrent: current });
      if (!current()) return;
      await new Promise((resolve, reject) => wx.openDocument({ filePath: file.tempFilePath, fileType: extension, showMenu: true, success: resolve, fail: reject }));
    } catch (error) {
      if (current()) wx.hideLoading();
      if (current() && !error.discarded && await confirm('附件未能预览', '可复制完整附件链接，在浏览器中打开。是否复制？')) wx.setClipboardData({ data: url });
    } finally { if (current()) wx.hideLoading(); }
  },
  saveUsedLog() {
    let info = {};
    try { info = wx.getSystemInfoSync ? wx.getSystemInfoSync() : {}; } catch (_) {}
    requestQuickApplyApi('/api/Document/SaveUsedlog', {
      page: '/TQM/finance/ContractDetail.html', platform: info.platform || 'miniprogram',
      width: info.screenWidth == null ? '' : String(info.screenWidth), height: info.screenHeight == null ? '' : String(info.screenHeight),
      mobile: [info.brand, info.model].filter(Boolean).join(' '), phone: info.model || '', os: info.system || '', tablet: ''
    }).catch(() => {});
  }
};

module.exports = { data, methods, value, relations };
