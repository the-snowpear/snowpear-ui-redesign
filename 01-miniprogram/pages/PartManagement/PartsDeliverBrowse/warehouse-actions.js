'use strict';

const auth = require('../../../utils/auth');
const API = '/api/PartsDeliver/';
const text = value => value == null ? '' : String(value).trim();
const clone = value => JSON.parse(JSON.stringify(value));
const EASING = 'cubic-bezier(0.22, 0.61, 0.36, 1)';
const panelStyle = (y, ms) => 'transform:translate3d(0,' + y + ',0);transition:transform ' + ms + 'ms ' + EASING + ';';
const backdropStyle = (progress, ms) => 'opacity:' + Math.max(0, Math.min(1, progress)).toFixed(3) + ';transition:opacity ' + ms + 'ms ' + EASING + ';';
const dateValue = value => /^\d{4}-\d{2}-\d{2}/.test(text(value)) ? text(value).slice(0, 10) : '';
const timeValue = value => (text(value).match(/[ T](\d{2}:\d{2})/) || [])[1] || '';
const shipmentFields = [
  { key: 'receiver', label: '收货人', required: true }, { key: 'way', label: '发货方式', required: true },
  { key: 'date', label: '发货日期', required: true, date: true }, { key: 'expectedDate', label: '预计到货日期', date: true },
  { key: 'company', label: '运输公司' }, { key: 'trackingNo', label: '运单号' },
  { key: 'boxCount', label: '发货箱数' }, { key: 'sender', label: '发货人' },
  { key: 'contact', label: '运输公司联系人' }, { key: 'phone', label: '运输公司联系电话' }
];
function choices(values) { return (values || []).map(value => typeof value === 'string' ? { value, label: value } : value); }
function shipmentRows(form) {
  return shipmentFields.map(field => ({ ...field, value: text(form[field.key]), dateValue: dateValue(form[field.key]), timeValue: timeValue(form[field.key]),
    // 预计到货的旧列允许文本；明确展示保留原值，不能让日期控件误显为空。
    legacyValue: field.date && !dateValue(form[field.key]) ? text(form[field.key]) : '' }));
}
function pickerFields(form, detail) {
  return [
    { key: 'summary', label: '消账摘要', options: choices(detail.summaries) },
    { key: 'status', label: '部品状态', options: choices(detail.statuses) },
    { key: 'storeHouse', label: '存放库房', options: choices(detail.storeHouses) }
  ].map(field => {
    const options = [{ value: '', label: '请选择' }].concat(field.options);
    // 历史字段值未在选项内时仅展示原值，不擅自替用户改为第一项。
    if (text(form[field.key]) && !options.some(option => option.value === form[field.key])) options.push({ value: form[field.key], label: form[field.key] });
    return { ...field, options, index: Math.max(0, options.findIndex(option => option.value === form[field.key])) };
  });
}

module.exports = function createWarehouseActions(setTimer, clearTimer) {
  return {
    data: {
      warehouseVisible: false, warehouseEntered: false,
      warehousePanelStyle: panelStyle('100%', 320), warehouseBackdropStyle: backdropStyle(0, 320),
      warehouseLoading: false, warehouseSaving: false, warehouseNeedsQuery: false,
      warehouseError: '', warehouseNotice: '', warehouseDetail: null, warehouseTab: 'shipment',
      warehouseTabs: [{ key: 'shipment', label: '物流发货', number: '01' }, { key: 'receipt', label: '返库接收', number: '02' }, { key: 'writeoff', label: '库存消账', number: '03' }],
      shipmentForm: {}, shipmentFields: [], warehouseParts: [], receiptStatuses: [],
      writeoffPartId: '', writeoffForm: {}, writeoffPart: null, writeoffPickers: [], warehouseActionAllowed: false
    },
    methods: {
      warehouseIsCurrent(sequence) {
        return !this._disposed && !this._warehouseHidden && this.data.warehouseVisible &&
          (sequence == null || sequence === this._warehouseSequence) &&
          !!this._warehouseContext && auth.isCurrentSession(this._warehouseContext);
      },
      warehouseOnShow() {
        const wasHidden = this._warehouseHidden;
        this._warehouseHidden = false;
        if (this._warehouseContext && !auth.isCurrentSession(this._warehouseContext)) {
          this._warehouseSequence = (this._warehouseSequence || 0) + 1;
          this._warehouseContext = null;
          clearTimer(this._warehouseOpenTimer); clearTimer(this._warehouseCloseTimer);
          this.setData({ warehouseVisible: false, warehouseEntered: false, warehouseDetail: null, warehouseParts: [], shipmentForm: {}, writeoffForm: {}, warehouseSaving: false });
          return;
        }
        if (wasHidden && this.data.warehouseVisible && !this._warehouseWritePending && (this.data.warehouseSaving || this.data.warehouseLoading)) {
          // 后台期间到达的响应不写页面；返回后只重查，不重放可能已成功的提交。
          this.setData({ warehouseSaving: false, warehouseNeedsQuery: true, warehouseActionAllowed: false, warehouseNotice: '正在重新查询离开页面期间的办理结果。' });
          return this.loadWarehouseDetail();
        }
      },
      warehouseOnHide() { this._warehouseHidden = true; },
      disposeWarehouse() {
        this._warehouseSequence = (this._warehouseSequence || 0) + 1;
        clearTimer(this._warehouseOpenTimer); clearTimer(this._warehouseCloseTimer);
        this._warehouseContext = null;
      },
      openWarehouse(event) {
        if (this._warehouseWritePending) { wx.showToast({ title: '上次提交仍在处理中，请稍候查询', icon: 'none' }); return; }
        if (this.data.filterVisible || this.data.warehouseVisible) return;
        const order = this.data.listData.find(item => text(item.deliveryNo) === text(event.currentTarget.dataset.deliveryNo));
        if (!order) return;
        this._warehouseTarget = { refNo: text(order.refNo), deliveryNo: text(order.deliveryNo) };
        this._warehouseContext = auth.captureSessionContext();
        this._warehouseHidden = false;
        this._warehouseSequence = (this._warehouseSequence || 0) + 1;
        this.setData({ warehouseVisible: true, warehouseEntered: false, warehouseDetail: null,
          warehouseParts: [], warehouseTab: 'shipment', warehouseError: '', warehouseNotice: '', warehouseNeedsQuery: false,
          warehousePanelStyle: panelStyle('100%', 0), warehouseBackdropStyle: backdropStyle(0, 0) }, () => {
          this._warehouseOpenTimer = setTimer(() => {
            if (!this.warehouseIsCurrent()) return;
            this.setData({ warehouseEntered: true, warehousePanelStyle: panelStyle('0px', 320), warehouseBackdropStyle: backdropStyle(1, 320) });
          }, 24);
        });
        return this.loadWarehouseDetail();
      },
      closeWarehouse() {
        if (!this.data.warehouseVisible || this._warehouseCloseTimer) return;
        clearTimer(this._warehouseOpenTimer);
        this._warehouseSequence = (this._warehouseSequence || 0) + 1;
        this._warehouseDrag = null;
        if (typeof wx.hideKeyboard === 'function') wx.hideKeyboard({ fail() {} });
        this.setData({ warehouseEntered: false, warehousePanelStyle: panelStyle('100%', 320), warehouseBackdropStyle: backdropStyle(0, 320) });
        this._warehouseCloseTimer = setTimer(() => {
          this._warehouseCloseTimer = null;
          if (!this._disposed) this.setData({ warehouseVisible: false, warehouseLoading: false, warehouseSaving: false,
            warehouseDetail: null, warehouseParts: [], shipmentForm: {}, writeoffForm: {}, warehouseError: '', warehouseNotice: '' });
        }, 320);
      },
      loadWarehouseDetail() {
        if (!this.warehouseIsCurrent() || this._warehouseWritePending) return Promise.resolve();
        const sequence = ++this._warehouseSequence;
        this.setData({ warehouseLoading: true, warehouseError: '', warehouseActionAllowed: false });
        return this.requestApi(API + 'GetOperationDetail', clone(this._warehouseTarget)).then(detail => {
          if (!this.warehouseIsCurrent(sequence)) return;
          const shipment = { ...detail.shipment };
          this.setData({ warehouseDetail: detail, warehouseParts: (detail.parts || []).map(part => ({ ...part, selected: false,
            receiptStatusDraft: text(part.receiptStatus), receiptMemoDraft: text(part.receiptMemo) })),
            shipmentForm: shipment, shipmentFields: shipmentRows(shipment),
            receiptStatuses: choices(detail.receiptStatuses), warehouseLoading: false, warehouseNeedsQuery: false,
            warehouseError: '', writeoffPartId: '', writeoffForm: {}, writeoffPart: null, writeoffPickers: [] });
          this.syncWarehouseAction();
        }).catch(error => {
          if (!this.warehouseIsCurrent(sequence) || error.discarded) return;
          this.handleRequestError(error);
          if (!this.warehouseIsCurrent(sequence)) return;
          this.setData({ warehouseLoading: false, warehouseError: error.message || '办理资料加载失败，请重试', warehouseActionAllowed: false });
        });
      },
      syncWarehouseAction() {
        const detail = this.data.warehouseDetail;
        const flag = { shipment: 'canShip', receipt: 'canReceive', writeoff: 'canWriteoff' }[this.data.warehouseTab];
        this.setData({ warehouseActionAllowed: !!(detail && !detail.readOnly && detail[flag] &&
          !this.data.warehouseNeedsQuery && !this.data.warehouseLoading && !this.data.warehouseError) });
      },
      switchWarehouseTab(event) {
        const tab = event.currentTarget.dataset.tab;
        if (!this.warehouseIsCurrent() || this.data.warehouseSaving || !['shipment', 'receipt', 'writeoff'].includes(tab)) return;
        this.setData({ warehouseTab: tab, warehouseNotice: '' }); this.syncWarehouseAction();
      },
      onShipmentInput(event) {
        if (!this.warehouseIsCurrent() || this.data.warehouseSaving) return;
        const field = event.currentTarget.dataset.field;
        if (!shipmentFields.some(item => item.key === field) && field !== 'memo') return;
        const form = { ...this.data.shipmentForm, [field]: event.detail.value };
        this.setData({ shipmentForm: form, shipmentFields: shipmentRows(form) });
      },
      onShipmentDateChange(event) {
        const field = event.currentTarget.dataset.field;
        if (!['date', 'expectedDate'].includes(field)) return;
        // 改日期沿用当前时分秒；从空值开始选择时在控件中明确显示 00:00。
        const time = (text(this.data.shipmentForm[field]).match(/[ T](\d{2}:\d{2}(?::\d{2})?)/) || [])[1] || '00:00';
        this.onShipmentInput({ currentTarget: event.currentTarget, detail: { value: event.detail.value + ' ' + time } });
      },
      onShipmentTimeChange(event) {
        const field = event.currentTarget.dataset.field;
        if (!['date', 'expectedDate'].includes(field)) return;
        const date = dateValue(this.data.shipmentForm[field]);
        if (!date) { wx.showToast({ title: '请先选择日期', icon: 'none' }); return; }
        this.onShipmentInput({ currentTarget: event.currentTarget, detail: { value: date + ' ' + event.detail.value } });
      },
      clearShipmentExpectedDate() {
        this.onShipmentInput({ currentTarget: { dataset: { field: 'expectedDate' } }, detail: { value: '' } });
      },
      toggleWarehouseReceipt(event) {
        if (!this.warehouseIsCurrent() || this.data.warehouseSaving) return;
        const id = text(event.currentTarget.dataset.id);
        this.setData({ warehouseParts: this.data.warehouseParts.map(part => text(part.detailId) === id && part.canReceive ? { ...part, selected: !part.selected } : part) });
      },
      onWarehouseReceiptInput(event) {
        if (!this.warehouseIsCurrent() || this.data.warehouseSaving) return;
        const { id, field, value } = event.currentTarget.dataset;
        if (!['receiptStatusDraft', 'receiptMemoDraft'].includes(field)) return;
        this.setData({ warehouseParts: this.data.warehouseParts.map(part => text(part.detailId) === text(id) && part.canReceive ?
          { ...part, [field]: value == null ? event.detail.value : value } : part) });
      },
      selectWriteoffPart(event) {
        if (!this.warehouseIsCurrent() || this.data.warehouseSaving) return;
        const part = this.data.warehouseParts.find(item => text(item.detailId) === text(event.currentTarget.dataset.id));
        if (!part || !part.canWriteoff || this.data.warehouseDetail.readOnly) return;
        const form = { quantity: text(part.quantity), summary: text(part.writeoffSummary), status: text(part.stockStatus),
          storeHouse: text(part.storeHouse), address: text(part.address), memo: text(part.writeoffMemo) };
        this.setData({ writeoffPartId: text(part.detailId), writeoffPart: part, writeoffForm: form, writeoffPickers: pickerFields(form, this.data.warehouseDetail) });
      },
      onWriteoffInput(event) {
        if (!this.warehouseIsCurrent() || this.data.warehouseSaving) return;
        const field = event.currentTarget.dataset.field;
        if (!['quantity', 'summary', 'status', 'storeHouse', 'address', 'memo'].includes(field)) return;
        const form = { ...this.data.writeoffForm, [field]: event.detail.value };
        this.setData({ writeoffForm: form, writeoffPickers: pickerFields(form, this.data.warehouseDetail) });
      },
      onWriteoffPicker(event) {
        const field = this.data.writeoffPickers.find(item => item.key === event.currentTarget.dataset.field);
        const option = field && field.options[Number(event.detail.value)];
        if (option) this.onWriteoffInput({ currentTarget: event.currentTarget, detail: { value: option.value } });
      },
      async submitWarehouse() {
        if (!this.warehouseIsCurrent() || this.data.warehouseSaving || this._warehouseWritePending || !this.data.warehouseActionAllowed) return;
        const detail = this.data.warehouseDetail, tab = this.data.warehouseTab;
        let path, payload, confirmText, validation = '';
        if (tab === 'shipment') {
          payload = {};
          shipmentFields.concat({ key: 'memo' }).forEach(field => { payload[field.key] = text(this.data.shipmentForm[field.key]); });
          path = 'SaveShipment';
          validation = shipmentFields.filter(field => field.required && !text(payload[field.key])).map(field => '请填写' + field.label).join('、');
          payload.expectedVersion = detail.shipment.version;
          confirmText = '确认保存本单物流发货信息？';
        } else if (tab === 'receipt') {
          const parts = this.data.warehouseParts.filter(part => part.selected && part.canReceive);
          path = 'SaveReturnReceipt'; payload = { items: parts.map(part => ({ detailId: part.detailId, nameId: part.nameId,
            status: text(part.receiptStatusDraft), memo: text(part.receiptMemoDraft), expectedVersion: part.version })) };
          if (!parts.length) validation = '请选择需要返库接收的部品';
          else if (payload.items.some(item => !this.data.receiptStatuses.some(option => option.value === item.status))) validation = '请为所选部品选择接收状态';
          else if (payload.items.some(item => item.status === '异常' && !item.memo)) validation = '异常接收请填写备注';
          confirmText = '确认保存所选 ' + parts.length + ' 条部品的返库接收信息？';
        } else {
          const part = this.data.warehouseParts.find(item => text(item.detailId) === this.data.writeoffPartId && item.canWriteoff);
          if (!part) validation = '请选择需要消账的部品';
          payload = { ...clone(this.data.writeoffForm), detailId: part && part.detailId, nameId: part && part.nameId, expectedVersion: part && part.version };
          path = 'SaveWriteoff';
          if (part && (!/^[1-9]\d*$/.test(text(payload.quantity)) || Number(payload.quantity) > 2147483647)) validation = '消账数量必须为有效正整数';
          else if (part && ['summary', 'status', 'storeHouse', 'address'].some(field => !text(payload[field]))) validation = '请填写消账摘要、状态、库房和棚架';
          confirmText = part ? '本次数量 ' + payload.quantity + '，原出库 ' + part.quantity + '。提交后该明细整行消账，不再保留可继续办理的余量。确认继续？' : '';
          payload.quantity = Number(payload.quantity);
        }
        if (validation) { this.setData({ warehouseNotice: validation }); return; }
        const sequence = this._warehouseSequence, context = this._warehouseContext;
        // 先锁住确认窗口；关闭、切换账号或旧响应均不得发出后续写入。
        this.setData({ warehouseSaving: true, warehouseNotice: '' });
        const confirmed = await new Promise(resolve => wx.showModal({ title: '确认' + ({ shipment: '物流发货', receipt: '返库接收', writeoff: '库存消账' }[tab]), content: confirmText,
          success: result => resolve(!!result.confirm), fail: () => resolve(false) }));
        if (!confirmed || !this.warehouseIsCurrent(sequence) || !auth.isCurrentSession(context)) {
          if (!this._disposed && sequence === this._warehouseSequence) this.setData({ warehouseSaving: false });
          return;
        }
        this._warehouseWritePending = true;
        try {
          const result = await this.requestApi(API + path, { ...this._warehouseTarget, ...payload });
          if (!this.warehouseIsCurrent(sequence)) return;
          this.setData({ warehouseNotice: result.noOp ? '资料未变化，已确认当前记录。' : '保存成功，正在重新查询当前状态。' });
          if (this._activeQuery) this.getPagination().reload(this._activeQuery);
          this._warehouseWritePending = false;
          await this.loadWarehouseDetail();
        } catch (error) {
          if (!this.warehouseIsCurrent(sequence) || error.discarded) return;
          this.handleRequestError(error);
          if (!this.warehouseIsCurrent(sequence)) return;
          // 响应丢失时不能承诺零写；先查现状，绝不自动重放提交。
          const validation = error.result && error.result.resultType === 'validation_failed';
          const readonly = error.result && error.result.resultType === 'testmode_readonly';
          this.setData({ warehouseNeedsQuery: !validation, warehouseActionAllowed: !!validation,
            warehouseNotice: validation ? error.message : readonly ? error.message + '，请重新查询当前资料。' :
              error.result ? error.message + '。请重新查询并核对当前记录，再决定后续操作。' : '提交结果尚未确认。请重新查询并核对当前记录，再决定后续操作。' });
        } finally {
          this._warehouseWritePending = false;
          if (this.warehouseIsCurrent() && sequence <= this._warehouseSequence && auth.isCurrentSession(context)) this.setData({ warehouseSaving: false });
        }
      },
      warehouseHandleStart(event) {
        const touch = event.touches && event.touches[0];
        if (!touch || this._warehouseCloseTimer) return;
        this._warehouseDrag = { x: touch.clientX, y: touch.clientY };
        this.setData({ warehousePanelStyle: panelStyle('0px', 0), warehouseBackdropStyle: backdropStyle(1, 0) });
      },
      warehouseHandleMove(event) {
        const touch = event.touches && event.touches[0];
        if (!touch || !this._warehouseDrag) return;
        const dx = touch.clientX - this._warehouseDrag.x, dy = touch.clientY - this._warehouseDrag.y;
        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 12) return;
        const y = Math.max(0, dy);
        this.setData({ warehousePanelStyle: panelStyle(y + 'px', 0), warehouseBackdropStyle: backdropStyle(1 - y / 216, 0) });
      },
      warehouseHandleEnd(event) {
        if (!this._warehouseDrag) return;
        const touch = event.changedTouches && event.changedTouches[0];
        const dx = touch ? touch.clientX - this._warehouseDrag.x : 0, dy = touch ? touch.clientY - this._warehouseDrag.y : 0;
        this._warehouseDrag = null;
        if (dy >= 72 && dy > Math.abs(dx) * 1.2) { this.closeWarehouse(); return; }
        this.setData({ warehousePanelStyle: panelStyle('0px', 220), warehouseBackdropStyle: backdropStyle(1, 220) });
      },
      warehouseHandleCancel() {
        if (!this._warehouseDrag) return;
        this._warehouseDrag = null;
        this.setData({ warehousePanelStyle: panelStyle('0px', 220), warehouseBackdropStyle: backdropStyle(1, 220) });
      }
    }
  };
};
