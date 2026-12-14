'use strict';

const { withPageAuth } = require('../../../utils/page-auth');
const { createPagination } = require('../../../utils/pagination');
const overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');
const common = require('../../Apply/quickapply/common');
const repair = require('../repair-common');
const { createRichContent } = require('../repair-rich-content');
const SECTIONS = [{ field: 'appearance', title: '外观', note: '维修前 · 拍照记录' },
  { field: 'fault', title: '故障现象描述', note: '维修前' }, { field: 'test', title: '现场测试过程及结果', note: '维修前' },
  { field: 'analysis', title: '故障前期分析', note: '维修前' }];

Page(withPageAuth(Object.assign({}, repair.sheetMethods, {
  behaviors: [overlayBackIntercept],
  data: Object.assign({}, repair.sheetData, {
    loading: true, detailError: '', detail: null, sections: [], activeTab: 'info',
    processList: [], historyList: [], processCount: 0, historyCount: 0,
    processLoading: false, historyLoading: false, processError: false, historyError: false,
    processLoaded: false, historyLoaded: false, processLoadState: 'hidden', historyLoadState: 'hidden',
    editTitle: '', editField: '', editProcessId: '', editHtml: '', canEdit: true,
    repairDate: '', resultIndex: 0, results: ['维修中', '修复', '未修复'], saving: false, uploading: false,
    editorMounted: false, editorReady: false, editError: '', imageExtensions: ['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp']
  }),
  requestApi: repair.requestApi,
  onLoad(query) {
    this._ids = { nameId: common.decodeRouteValue(query.name_id), pddId: common.decodeRouteValue(query.ID) };
    this._rich = createRichContent();
    this._pagers = {};
    ['process', 'history'].forEach(kind => {
      this._pagers[kind] = createPagination({ pageSize: 20,
        fetchPage: async request => {
          const data = await this.requestApi(kind === 'process' ? 'GetProcessList' : 'GetHistoryList', Object.assign({}, request.query, { pageNo: request.pageNo, pageSize: request.pageSize }));
          data.list = (data.list || []).map((item, index) => Object.assign({}, item, { ordinal: request.loadedCount + index + 1, tone: repair.tone(item.result) }));
          return data;
        }, onChange: (state, event) => {
          // 内嵌照片可能很大，原始正文保留在实例内，不通过 setData 传到卡片层。
          if (kind === 'process') this._processItems = state.list;
          const displayList = kind === 'process' ? state.list.map(item => { const display = Object.assign({}, item); delete display.detail; return display; }) : state.list;
          this.setData({ [kind + 'List']: displayList, [kind + 'Count']: state.totalCount, [kind + 'Loading']: state.isLoading,
            [kind + 'Error']: state.errorPhase === 'reload', [kind + 'Loaded']: state.hasLoaded, [kind + 'LoadState']: repair.loadState(state) });
          if (event.type !== 'start' && event.isCurrent() && this.data.activeTab === kind) wx.stopPullDownRefresh();
        } });
    });
    repair.saveUsedLog(this);
    this.loadDetail();
    this.saveEntryLocation();
  },
  onUnload() {
    repair.dispose(this);
    this._detailVersion = (this._detailVersion || 0) + 1;
    Object.values(this._pagers || {}).forEach(pager => pager.dispose());
    if (this._rich) this._rich.dispose();
  },
  async loadDetail() {
    const version = this._detailVersion = (this._detailVersion || 0) + 1;
    this.setData({ loading: true, detailError: '' });
    try {
      const detail = await this.requestApi('GetDetail', this._ids);
      const sections = [];
      for (const section of SECTIONS) sections.push(Object.assign({}, section, { html: await this._rich.prepare(detail[section.field]) }));
      if (this._disposed || version !== this._detailVersion) return;
      this._detail = detail;
      const summary = Object.assign({}, detail, { tone: repair.tone(detail.status) });
      SECTIONS.forEach(section => { delete summary[section.field]; });
      this.setData({ detail: summary, sections, loading: false });
    } catch (error) {
      if (!this._disposed && version === this._detailVersion && !error.discarded) this.setData({ loading: false, detail: null, detailError: error.message || '详情加载失败' });
    } finally { if (!this._disposed && version === this._detailVersion) wx.stopPullDownRefresh(); }
  },
  switchTab(e) {
    const tab = e.currentTarget.dataset.tab;
    if (!['info', 'process', 'history'].includes(tab)) return;
    this.setData({ activeTab: tab });
    if (this._pagers[tab]) this._pagers[tab].reload(this._ids);
  },
  onReachBottom() { const pager = this._pagers[this.data.activeTab]; if (pager && !this.data.sheetVisible) pager.loadMore(); },
  onPullDownRefresh() {
    if (this.data.sheetVisible) { wx.stopPullDownRefresh(); return; }
    const pager = this._pagers[this.data.activeTab];
    if (pager) pager.reload(this._ids); else this.loadDetail();
  },
  retryRelated() { const pager = this._pagers[this.data.activeTab]; if (pager) pager.retry(); },
  async openEdit(e) {
    const field = e.currentTarget.dataset.field;
    const section = SECTIONS.find(s => s.field === field);
    if (!this.data.detail || !section) return;
    return this.prepareEditor({ field, title: section.title, html: this._detail[field] || '', canEdit: true });
  },
  addProcess() { return this.prepareEditor({ field: 'process', title: '新增维修过程', html: '', canEdit: true }); },
  editProcess(e) {
    const item = (this._processItems || [])[Number(e.currentTarget.dataset.index)];
    if (!item) return;
    return this.prepareEditor({ field: 'process', title: '第 ' + item.ordinal + ' 次维修', html: item.detail || '',
      id: item.id, date: item.repairDate, result: item.result, canEdit: item.canEdit,
      load: () => this.requestApi('GetProcessDetail', Object.assign({}, this._ids, { id: item.id })) });
  },
  async prepareEditor(options) {
    if (this.data.sheetVisible) return;
    const version = this._editVersion = (this._editVersion || 0) + 1;
    this._editor = null;
    this._originalHtml = options.html;
    this._editorDirty = false;
    this.setData({ editField: options.field, editTitle: options.title, editProcessId: options.id || '', canEdit: options.canEdit,
      repairDate: options.date || '', resultIndex: Math.max(0, this.data.results.indexOf(options.result)), editError: '', editorReady: false, editHtml: '' });
    this.openSheet();
    try {
      if (options.load) {
        const item = await options.load();
        if (this._disposed || !this.data.sheetEntered || version !== this._editVersion) return;
        options.html = item.detail || '';
        this._originalHtml = options.html;
        this.setData({ canEdit: item.canEdit, repairDate: item.repairDate || '', resultIndex: Math.max(0, this.data.results.indexOf(item.result)) });
      }
      const html = await this._rich.prepare(options.html);
      if (this._disposed || !this.data.sheetEntered || version !== this._editVersion) return;
      this.setData({ editHtml: html, editorMounted: true });
    } catch (error) {
      if (!error.discarded && !this._disposed && version === this._editVersion) this.setData({ editError: error.message || '正文加载失败，请关闭后重试' });
    }
  },
  onEditorReady() {
    const version = this._editVersion;
    wx.createSelectorQuery().in(this).select('#repair-editor').context(result => {
      if (this._disposed || !this.data.sheetEntered || version !== this._editVersion || !result || !result.context) return;
      this._editor = result.context;
      this._editor.setContents({ html: this.data.editHtml, success: () => { if (!this._disposed && this.data.sheetEntered && version === this._editVersion) this.setData({ editorReady: true }); },
        fail: () => { if (!this._disposed && version === this._editVersion) this.setData({ editError: '编辑器初始化失败，请关闭后重试' }); } });
    }).exec();
  },
  onEditorInput() { if (this.data.editorReady) this._editorDirty = true; },
  formatEditor(e) { if (this._editor) this._editor.format(e.currentTarget.dataset.format); },
  onDate(e) { this.setData({ repairDate: e.detail.value }); },
  onResult(e) { this.setData({ resultIndex: Number(e.detail.value) }); },
  onSheetClosed() { this._editVersion = (this._editVersion || 0) + 1; this._editor = null; this.setData({ editorMounted: false, editorReady: false }); },
  async selectImages(e) {
    if (!this._editor || !this.data.canEdit || this.data.uploading) return;
    this.setData({ uploading: true, editError: '' });
    try {
      for (const file of e.detail.files || []) {
        const data = await repair.uploadImage(this, file, this._ids);
        const html = await this._rich.prepare('<img src="' + data.src + '">');
        const match = html.match(/src="([^"]+)"/);
        if (this._disposed || !match) return;
        await new Promise((resolve, reject) => this._editor.insertImage({ src: match[1], width: '100%', success: resolve, fail: reject }));
        this._editorDirty = true;
      }
    } catch (error) {
      if (!error.discarded && !this._disposed) this.setData({ editError: error.message || '图片上传失败，请重试' });
    } finally { if (!this._disposed) this.setData({ uploading: false }); }
  },
  async saveEdit() {
    if (!this._editor || !this.data.canEdit || this.data.saving || this.data.uploading) return;
    if (this.data.editField === 'process' && !this.data.repairDate) { this.setData({ editError: '请输入维修日期' }); return; }
    this.setData({ saving: true, editError: '' });
    try {
      const content = await new Promise((resolve, reject) => this._editor.getContents({ success: resolve, fail: reject }));
      const html = this._editorDirty ? this._rich.restore(content.html) : this._originalHtml;
      if (!html || (!/<img\b/i.test(html) && !String(content.text || '').trim())) throw new Error('内容为空，无需保存');
      await this.requestApi('SaveRepair', Object.assign({}, this._ids, { id: this.data.detail.id,
        field: this.data.editField, processId: this.data.editProcessId, html,
        repairDate: this.data.repairDate, result: this.data.results[this.data.resultIndex] }));
      if (this._disposed) return;
      this.setData({ saving: false });
      this.closeSheet();
      wx.showToast({ title: '已成功保存', icon: 'success' });
      this.loadDetail();
      if (this.data.editField === 'process') this._pagers.process.reload(this._ids);
    } catch (error) {
      if (!error.discarded && !this._disposed) this.setData({ editError: error.message || '保存失败，请重试' });
    } finally { if (!this._disposed) this.setData({ saving: false }); }
  },
  saveEntryLocation() {
    // 对应旧详情进入时的位置记录；失败不阻断维修查看。
    if (typeof wx.getLocation !== 'function') return;
    const location = require('../../../utils/location');
    const cache = require('../../../utils/cache/index');
    const token = cache.captureContext();
    wx.getLocation({ type: 'gcj02', success: value => {
      if (this._disposed || !cache.isCurrent(token)) return;
      location.saveLocationToServer(location.buildLocationRecordFromWxLocation(value,
        { token, route: '/' + this.route, source: 'parts-repair', coordinateType: 'gcj02' })).then(result => {
        if (this._disposed || !cache.isCurrent(token) || !result.success || !result.data || !result.data.id) return;
        return common.requestQuickApplyApi('/api/WeChatLogin/ResolveLocationAddress', { locationId: result.data.id, pageRoute: '/' + this.route });
      }).catch(() => {});
    }, fail() {} });
  }
}), { title: '部品维修详情', customNavigation: false }));
