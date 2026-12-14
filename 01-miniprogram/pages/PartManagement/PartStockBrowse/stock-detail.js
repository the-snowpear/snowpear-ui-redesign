'use strict';
var form = require('./stock-form');
var auth = require('../../../utils/auth');
var downloads = require('../../../utils/cache/downloads');
var avatar = require('../../../utils/avatar');
var API = '/api/PartManagement/';
function fileUrl(value) {
  var raw = form.text(value).trim();
  if (!raw || /^https?:\/\//i.test(raw)) return raw;
  var index = raw.toLowerCase().indexOf('upload/');
  return avatar.joinApiUrl(index >= 0 ? '/' + raw.slice(index) : (raw[0] === '/' ? raw : '/' + raw), avatar.getApiBaseUrl());
}
function clone(value) { return JSON.parse(JSON.stringify(value)); }
function rows(items, keys) {
  return (items || []).map(function (item) { var row = {}; keys.forEach(function (key) { row[key] = form.get(item, key); }); return row; });
}

module.exports = {
  enterStockOverlay: function (name) {
    var self = this; this._stockTimers = this._stockTimers || {}; this._stockClosing = this._stockClosing || {};
    clearTimeout(this._stockTimers[name]);
    this._stockClosing[name] = false;
    this.setData({ [name + 'Entered']: false }, function () {
      if (self._disposed || self._stockClosing[name] || !self.data[name + 'Visible']) return;
      self._stockTimers[name] = setTimeout(function () { if (!self._disposed && !self._stockClosing[name] && self.data[name + 'Visible']) self.setData({ [name + 'Entered']: true }); }, 24);
    });
  },
  closeStockOverlay: function (name, patch) {
    var self = this; this._stockTimers = this._stockTimers || {}; this._stockClosing = this._stockClosing || {};
    if (this._stockClosing[name]) return;
    this._stockClosing[name] = true;
    clearTimeout(this._stockTimers[name]);
    this.setData({ [name + 'Entered']: false });
    this._stockTimers[name] = setTimeout(function () { self._stockClosing[name] = false; if (!self._disposed) self.setData(Object.assign({ [name + 'Visible']: false }, patch || {})); }, 320);
  },
  disposeStockActions: function () {
    if (this._modelPagination) this._modelPagination.dispose();
    this._detailVersion = (this._detailVersion || 0) + 1;
    this._inVersion = (this._inVersion || 0) + 1; this._outVersion = (this._outVersion || 0) + 1;
    Object.keys(this._stockTimers || {}).forEach(function (key) { clearTimeout(this._stockTimers[key]); }, this);
    (this._stockUploadTasks || []).forEach(function (task) { if (task && task.abort) task.abort(); });
    this._stockUploadTasks = [];
  },
  renderStockDetail: function () {
    if (!this._rawDetail) return;
    this.setData({ detailRowPairs: form.detailRows(this._rawDetail, this.data.operationOptions), editFields: form.fieldRows(this.data.editForm || {}, 'edit', this.data.operationOptions) });
  },
  openDetail: async function (card, options) {
    var id = card.nameId || card.id, version = (this._detailVersion || 0) + 1;
    this._detailVersion = version; this._rawDetail = null; this._editOriginal = null;
    this.setData({ detailVisible: true, detailEntered: false, detailLoading: true, detailTab: options && options.tab || 'info', detailHeader: { nameId: id, partsName: card.partsName || '', partsNo: card.partsNo || '' }, detailRowPairs: [], attachmentItems: [], usedItems: [], logItems: [], editVisible: false, editForm: {}, editFields: [], pendingAttachments: [], attachmentUploadVisible: false });
    this.enterStockOverlay('detail');
    if (!(options && options.refresh)) this.saveStockUsedLog('/TQM/part/PartDetail.html');
    this.loadStockOperationOptions().catch(this.stockError.bind(this));
    try {
      var result = await this.requestApi(API + 'GetPartsDetail', { id: id }, '加载部品详情失败');
      if (version !== this._detailVersion || !this.data.detailVisible) return;
      var data = result.data || {}, detail = data.detail || data.Detail || {};
      this._rawDetail = detail;
      var attachments = rows(data.attachments || data.Attachments, ['id','fileType','fileName','location','downloadUrl','checked','uploadTime','uploader']);
      attachments.forEach(function (item) { item.location = fileUrl(item.location); item.downloadUrl = fileUrl(item.downloadUrl); item.checked = /^(1|true)$/i.test(item.checked); item.isImage = /^(jpg|jpeg|png|gif|bmp|webp|svg)$/i.test(item.fileType); });
      this.setData({ detailLoading: false, detailHeader: { nameId: form.get(detail, 'nameId'), partsName: form.get(detail, 'partsName'), partsNo: form.get(detail, 'partsNo'), buText: form.get(detail, 'bu') }, attachmentItems: attachments,
        usedItems: rows(data.usedItems || data.UsedItems, ['id','refNo','engineer','deliverNo','qty','deliverDate','customerSignTime','useConfirmDate','returnDate','offsetType','offsetDate']),
        logItems: rows(data.logItems || data.LogItems, ['id','deliverId','refNo','worker','date','documentType','documentNo','summary','memo','owner','action']) });
      this.renderStockDetail();
    } catch (error) { if (version === this._detailVersion) { this.stockError(error); this.closeDetail(); } }
  },
  closeDetail: function () {
    this._detailVersion = (this._detailVersion || 0) + 1;
    (this._stockUploadTasks || []).forEach(function (task) { if (task && task.abort) task.abort(); });
    this._stockUploadTasks = []; this._rawDetail = null; this._editOriginal = null;
    this.setData({ editVisible: false, editForm: {}, editFields: [], pendingAttachments: [], attachmentUploadVisible: false });
    this.closeStockOverlay('detail', { detailLoading: false });
  },
  switchDetailTab: function (e) { this.setData({ detailTab: e.currentTarget.dataset.tab }); },
  setStockEdit: function (value) { this.setData({ editForm: value, editFields: form.fieldRows(value, 'edit', this.data.operationOptions) }); },
  toggleEditDetail: function () {
    if (this.data.stockSaving || this.data.detailLoading || !this._rawDetail) return;
    if (this.data.editVisible) { this._editOriginal = null; this.setData({ editVisible: false, editForm: {}, editFields: [] }); return; }
    this._editOriginal = form.editForm(this._rawDetail);
    this.setData({ editVisible: true, detailTab: 'info' }); this.setStockEdit(clone(this._editOriginal));
  },
  onEditInput: function (e) { if (!this.data.stockSaving) this.setStockEdit(Object.assign({}, this.data.editForm, { [e.currentTarget.dataset.field]: e.detail.value })); },
  onEditFieldBlur: function (e) {
    var key = e.currentTarget.dataset.field;
    if (this.data.stockSaving) return;
    if (key !== 'now_stock' && key !== 'last_stock') return this.onStockIdentifierBlur(e);
    var raw = form.compact(this.data.editForm[key]), value = raw.replace(/[^\d]/g, '');
    if (!raw) value = '0';
    else if (!value) { value = this._editOriginal[key] || '0'; this.stockError(new Error('库存与贷出只能输入整数数字！')); }
    if (this.data.editForm.Class === 'CG' && Number(value) > 1) { value = '1'; this.stockError(new Error('常规部品库存和贷出数量最多为1！')); }
    this.setStockEdit(Object.assign({}, this.data.editForm, { [key]: value }));
  },
  onEditPicker: function (e) {
    if (this.data.stockSaving) return;
    var key = e.currentTarget.dataset.field, row = this.data.editFields.find(function (x) { return x.key === key; });
    if (row) this.setStockEdit(Object.assign({}, this.data.editForm, { [key]: row.options[Number(e.detail.value)].value }));
  },
  saveDetail: async function () {
    if (this.data.stockSaving || !this.data.editVisible || !this._editOriginal) return;
    var context = auth.captureSessionContext();
    if (!auth.isCurrentSession(context)) return;
    var next = clone(this.data.editForm), id = this.data.detailHeader.nameId, version = this._detailVersion;
    next.SeriesNo = form.compact(next.SeriesNo); next.CAPTCHA = form.compact(next.CAPTCHA);
    var message = form.validateEdit(next); if (message) { this.stockError(new Error(message)); return; }
    var changes = {}, original = this._editOriginal;
    Object.keys(next).forEach(function (key) { if (next[key] !== original[key]) changes[key] = next[key]; });
    if (!Object.keys(changes).length) { this.toggleEditDetail(); return; }
    this.setData({ stockSaving: true });
    try {
      message = await this.checkStockFormIdentifiers('edit'); if (!auth.isCurrentSession(context)) return; if (message) throw new Error(message);
      if (!await this.stockConfirm('确认保存修改吗？') || !auth.isCurrentSession(context) || version !== this._detailVersion || !this.data.detailVisible) return;
      await this.sendStockWrite('EditStock', { nameId: id, changes: changes }, context);
      if (version === this._detailVersion) { wx.showToast({ title: '保存成功', icon: 'none' }); await this.openDetail({ nameId: id }, { refresh: true }); }
      await this.refreshStockList();
    } catch (error) { if (version === this._detailVersion) this.stockError(error); } finally { if (!this._disposed) this.setData({ stockSaving: false }); }
  },
  finishDetailAction: function () { if (this.data.editVisible) return this.saveDetail(); this.closeDetail(); },
  openAttachmentUpload: function () {
    this.setData({ attachmentUploadVisible: true, attachmentUploadEntered: false }); this.enterStockOverlay('attachmentUpload');
  },
  closeAttachmentUpload: function () { this.closeStockOverlay('attachmentUpload'); },
  onPendingAttachmentChange: function (e) {
    var selected = e.detail.value || [];
    this.setData({ pendingAttachments: this.data.pendingAttachments.map(function (item) { return Object.assign({}, item, { selected: selected.indexOf(item.id) >= 0 }); }) });
  },
  setPendingAttachment: function (id, patch) {
    this.setData({ pendingAttachments: this.data.pendingAttachments.map(function (item) { return item.id === id ? Object.assign({}, item, patch) : item; }) });
  },
  onAttachmentSelect: async function (e) {
    if (this.data.stockSaving) return;
    var files = e.detail && e.detail.files || [], version = this._detailVersion;
    for (var i = 0; i < files.length; i++) {
      if (!this.data.detailVisible || version !== this._detailVersion) return;
      var file = files[i], id = 'upload-' + Date.now() + '-' + (++this._uploadSerial || (this._uploadSerial = 1));
      var item = { id: id, path: file.path || file.tempFilePath, fileName: file.name || file.fileName || '附件', isImage: /\.(jpg|jpeg|png|gif|bmp|webp)$/i.test(file.name || file.path || ''), status: 'uploading', selected: true, token: '', error: '' };
      this.setData({ pendingAttachments: this.data.pendingAttachments.concat([item]) });
      await this.uploadPendingStockAttachment(item, version);
    }
  },
  retryPendingAttachment: function (e) {
    var item = this.data.pendingAttachments.find(function (x) { return x.id === e.currentTarget.dataset.id; });
    if (item && item.status !== 'uploading') return this.uploadPendingStockAttachment(item, this._detailVersion);
  },
  uploadPendingStockAttachment: async function (item, version) {
    var self = this, nameId = this.data.detailHeader.nameId, context = auth.captureSessionContext();
    function current() { return !self._disposed && self.data.detailVisible && version === self._detailVersion && self.data.detailHeader.nameId === nameId && auth.isCurrentSession(context); }
    this.setPendingAttachment(item.id, { status: 'uploading', error: '' });
    try {
      var result = await new Promise(function (resolve, reject) {
        var task = wx.uploadFile({ url: avatar.joinApiUrl(API + 'UploadStockAttachment', avatar.getApiBaseUrl()), filePath: item.path, name: 'file', formData: { sessionId: auth.getSessionId(), nameId: nameId, originalName: item.fileName },
          success: function (res) {
            if (!current()) { var stale = new Error('请求上下文已失效'); stale.discarded = true; reject(stale); return; }
            try {
              if (res.statusCode < 200 || res.statusCode >= 300) throw new Error('上传失败 (' + res.statusCode + ')');
              var data = typeof res.data === 'string' ? JSON.parse(res.data) : res.data;
              if (!data || data.success !== true || !data.data || !data.data.token) {
                if (auth.isAuthFailure(data)) auth.handleUnauthorized({ context: context, route: self.route, message: data.msg });
                throw new Error(data && data.msg || '上传失败，请重试');
              }
              resolve(data.data);
            } catch (error) { reject(error); }
          }, fail: function () { reject(new Error('上传失败，请重试')); } });
        self._stockUploadTasks = self._stockUploadTasks || []; self._stockUploadTasks.push(task);
      });
      if (current()) this.setPendingAttachment(item.id, { token: result.token, fileName: result.fileName, location: fileUrl(result.location), fileType: result.fileType, status: 'ready' });
    } catch (error) { if (current()) { this.setPendingAttachment(item.id, { status: 'failed', error: error.message }); this.stockError(error); } }
  },
  saveStockAttachments: async function () {
    if (this.data.stockSaving) return;
    var selected = this.data.pendingAttachments.filter(function (item) { return item.selected; }), version = this._detailVersion, id = this.data.detailHeader.nameId;
    if (!selected.length || selected.some(function (item) { return item.status !== 'ready' || !item.token; })) { this.stockError(new Error('文件未加载完成或者未选择文件，请确认后保存！')); return; }
    this.setData({ stockSaving: true });
    try {
      await this.requestApi(API + 'SaveStockAttachments', { nameId: id, tokens: selected.map(function (item) { return item.token; }) }, '保存附件失败');
      if (version === this._detailVersion) { wx.showToast({ title: '附件保存成功', icon: 'none' }); await this.openDetail({ nameId: id }, { refresh: true, tab: 'attach' }); }
      await this.refreshStockList();
    } catch (error) { if (version === this._detailVersion) this.stockError(error); } finally { if (!this._disposed) this.setData({ stockSaving: false }); }
  },
  previewAttachment: function (e) {
    var item = this.data.attachmentItems[Number(e.currentTarget.dataset.index)], self = this;
    if (item && item.location) wx.previewImage({ current: item.location, urls: [item.location], fail: function () { self.stockError(new Error('图片无法打开，请确认文件是否存在')); } });
  },
  previewPendingAttachment: function (e) {
    var item = this.data.pendingAttachments.find(function (x) { return x.id === e.currentTarget.dataset.id; });
    if (item) wx.previewImage({ current: item.path, urls: [item.path] });
  },
  downloadAttachment: function (e) {
    var item = this.data.attachmentItems[Number(e.currentTarget.dataset.index)], self = this, version = this._detailVersion;
    if (!item || !(item.downloadUrl || item.location)) return;
    var context = auth.captureSessionContext();
    return downloads.downloadFile({ url: item.downloadUrl || item.location, header: item.downloadUrl ? { 'X-Session-Id': auth.getSessionId() } : {},
      isCurrent: function () { return !self._disposed && version === self._detailVersion && auth.isCurrentSession(context); }, success: function (res) {
      if (self._disposed || version !== self._detailVersion || !auth.isCurrentSession(context)) return;
      if (res.statusCode === 401 && item.downloadUrl) { auth.handleUnauthorized({ context: context, route: self.route, message: '登录状态已失效，请重新登录' }); return; }
      if (res.statusCode !== 200) { self.stockError(new Error(res.statusCode === 404 ? '服务器文件不存在（404）' : '下载失败 (' + res.statusCode + ')')); return; }
      var fail = function () { self.stockError(new Error('文件打开或保存失败，请重试')); };
      if (/^(jpg|jpeg|png|gif|bmp|webp)$/i.test(item.fileType)) wx.saveImageToPhotosAlbum({ filePath: res.tempFilePath, success: function () { wx.showToast({ title: '已保存到相册', icon: 'none' }); }, fail: fail });
      else if (/^(pdf|doc|docx|xls|xlsx|ppt|pptx)$/i.test(item.fileType)) wx.openDocument({ filePath: res.tempFilePath, fileType: item.fileType.toLowerCase(), showMenu: true, fail: fail });
      else if (typeof wx.shareFileMessage === 'function') wx.shareFileMessage({ filePath: res.tempFilePath, fileName: item.fileName, fail: fail });
      else wx.saveFile({ tempFilePath: res.tempFilePath, success: function () { wx.showToast({ title: '已保存文件', icon: 'none' }); }, fail: fail });
    }, fail: function (error) {
      if (error.statusCode === 401 && item.downloadUrl) { auth.handleUnauthorized({ context: context, route: self.route, message: '登录状态已失效，请重新登录' }); return; }
      self.stockError(new Error(error.statusCode === 404 ? '服务器文件不存在（404）' : '下载失败，请重试'));
    } });
  },
  deleteAttachment: async function (e) {
    var item = this.data.attachmentItems[Number(e.currentTarget.dataset.index)], id = this.data.detailHeader.nameId, version = this._detailVersion;
    if (!item || this.data.stockSaving) return;
    try {
      if (!await this.stockConfirm('确实要删除吗？') || version !== this._detailVersion) return;
      await this.loadStockOperationOptions(); if (version !== this._detailVersion) return;
      if (!this.data.canDeleteAttachment) throw new Error('你无权限删除！');
      this.setData({ stockSaving: true });
      await this.requestApi(API + 'DeleteStockAttachment', { nameId: id, attachmentId: item.id }, '删除失败');
      if (version === this._detailVersion) await this.openDetail({ nameId: id }, { refresh: true, tab: 'attach' });
      await this.refreshStockList();
    } catch (error) { if (version === this._detailVersion) this.stockError(error); } finally { if (!this._disposed) this.setData({ stockSaving: false }); }
  },
  selectAttachment: async function (e) {
    var item = this.data.attachmentItems[Number(e.currentTarget.dataset.index)], id = this.data.detailHeader.nameId, version = this._detailVersion;
    if (!item || this.data.stockSaving) return;
    this.setData({ stockSaving: true });
    try {
      await this.requestApi(API + 'SelectStockAttachment', { nameId: id, attachmentId: item.id }, '设置主图失败');
      if (version === this._detailVersion) await this.openDetail({ nameId: id }, { refresh: true, tab: 'attach' });
      await this.refreshStockList();
    } catch (error) { if (version === this._detailVersion) this.stockError(error); } finally { if (!this._disposed) this.setData({ stockSaving: false }); }
  },
  goBack: function () { var closers = this.getOpenOverlayClosers(); if (closers.length) closers[0](); else wx.navigateBack(); },
  noop: function () {},
  getOpenOverlayClosers: function () {
    var self = this, closers = [];
    // 返回按遮罩的实际层级关闭；上传面板覆盖详情，不能先关详情。
    [['attachmentUploadVisible','closeAttachmentUpload'],['outVisible','closeStockOut'],['inVisible','closeStockIn'],['detailVisible','closeDetail'],['filterVisible','closeFilter']].forEach(function (pair) {
      if (self.data[pair[0]]) closers.push(function () { self[pair[1]](); });
    });
    return closers;
  }
};
