const downloads = require('../../../../utils/cache/downloads');
const cache = require('../../../../utils/cache/index');
const identity = require('../../../../utils/identity');
const auth = require('../../../../utils/auth');
const avatar = require('../../../../utils/avatar');
const {
  DEFAULT_EMPTY_TEXT,
  decodeRouteValue,
  formatFieldValue,
  getNavLayout,
  normalizeString,
  requestQuickApplyApi
} = require('../../../Apply/quickapply/common');

const REPORT_DETAIL_ENDPOINT = '/api/HomeDashboard/GetBlackboardMaintainReportDetail';
const REPORT_ATTACHMENTS_ENDPOINT = '/api/HomeDashboard/GetBlackboardMaintainReportAttachments';
const REPORT_OPTIONS_ENDPOINT = '/api/HomeDashboard/GetBlackboardMaintainReportFaultOptions';
const SAVE_REPORT_ENDPOINT = '/api/HomeDashboard/SaveBlackboardMaintainReport';
const UPLOAD_REPORT_ATTACHMENT_ENDPOINT = '/api/HomeDashboard/UploadBlackboardMaintainReportAttachment';
const MODE_VIEW = 'view';
const MODE_EDIT = 'edit';
const UPLOAD_FILE_EXTENSIONS = [];

const MODEL_STATUS_OPTIONS = [
  { value: '', label: '\u8bf7\u9009\u62e9' },
  { value: 'D', label: '\u6b63\u5e38' },
  { value: 'A', label: '\u4e3b\u8981\u529f\u80fd\u6b63\u5e38' },
  { value: 'B', label: '\u90e8\u5206\u529f\u80fd\u6b63\u5e38' },
  { value: 'C', label: '\u505c\u673a' }
];

const TEXTS = {
  viewPageTitle: '\u62a5\u544a\u67e5\u770b',
  editPageTitle: '\u62a5\u544a\u586b\u5199',
  loadingText: '\u52a0\u8f7d\u4e2d...',
  savingText: '\u4fdd\u5b58\u4e2d...',
  uploadingText: '\u4e0a\u4f20\u4e2d...',
  loadFailed: '\u52a0\u8f7d\u62a5\u544a\u5931\u8d25',
  saveFailed: '\u4fdd\u5b58\u62a5\u544a\u5931\u8d25',
  saveSuccess: '\u62a5\u544a\u5df2\u4fdd\u5b58',
  uploadFailed: '\u4e0a\u4f20\u9644\u4ef6\u5931\u8d25',
  uploadSuccess: '\u9644\u4ef6\u4e0a\u4f20\u6210\u529f',
  noWritePermission: '\u5f53\u524d\u8d26\u53f7\u6682\u65e0\u6743\u9650\u586b\u5199\u8be5\u62a5\u544a',
  emptyTitle: '\u672a\u67e5\u5230\u62a5\u544a\u5185\u5bb9',
  emptySubtitle: '\u8bf7\u8fd4\u56de\u540e\u91cd\u65b0\u9009\u62e9',
  bindRequired: '\u8bf7\u5148\u7ed1\u5b9a\u5458\u5de5\u8d26\u53f7',
  reportSectionTitle: '\u62a5\u544a\u5185\u5bb9',
  attachmentSectionTitle: '\u9644\u4ef6',
  faultTypeLabel: '\u6545\u969c\u5927\u7c7b',
  faultSubTypeLabel: '\u6545\u969c\u5c0f\u7c7b',
  modelStatusLabel: '\u8bbe\u5907\u72b6\u6001',
  descriptionLabel: '\u6545\u969c\u63cf\u8ff0',
  solutionLabel: '工作内容、解决方法（维修类不少于50字）',
  memoLabel: '\u7ef4\u4fee\u5907\u6ce8',
  noAttachment: '\u6682\u65e0\u9644\u4ef6',
  openAttachmentFailed: '\u6253\u5f00\u9644\u4ef6\u5931\u8d25',
  uploadAction: '\u9009\u62e9\u5e76\u4e0a\u4f20\u9644\u4ef6',
  uploadHint: '附件上传后可取消勾选，保存报告时关联所选附件',
  saveAction: '\u4fdd\u5b58\u62a5\u544a',
  editModeHint: '\u8bf7\u586b\u5199\u62a5\u544a',
  viewModeHint: '\u8bf7\u67e5\u770b\u62a5\u544a',
  selectFileFailed: '\u9009\u62e9\u6587\u4ef6\u5931\u8d25',
  noSession: '\u767b\u5f55\u72b6\u6001\u5df2\u5931\u6548\uff0c\u8bf7\u91cd\u65b0\u767b\u5f55',
  noBaseUrl: '\u672a\u914d\u7f6e\u670d\u52a1\u5730\u5740',
  faultTypeRequired: '\u8bf7\u8f93\u5165\u6545\u969c\u5927\u7c7b',
  faultSubTypeRequired: '\u8bf7\u8f93\u5165\u6545\u969c\u5c0f\u7c7b',
  descriptionRequired: '\u8bf7\u8f93\u5165\u6545\u969c\u63cf\u8ff0',
  solutionRequired: '\u8bf7\u8f93\u5165\u5de5\u4f5c\u5185\u5bb9',
  chooseFileAction: '\u91cd\u65b0\u9009\u62e9',
  attachmentUploadedAt: '已上传',
  pendingAttachments: '本次待提交附件',
  retry: '重试',
  retryUploads: '重试上传失败的附件',
  attachmentLoadFailed: '附件加载失败，请重试',
  optionsLoadFailed: '故障分类加载失败，可重试或手工填写',
  waitForUploads: '请等待附件上传完成',
  failedAttachments: '请重试上传失败的附件，或取消勾选后保存',
  missingRefNo: '未提供报告编号，请返回重新选择'
};

function formatText(value, fallback = DEFAULT_EMPTY_TEXT) {
  return formatFieldValue(value, fallback);
}

function keepEditableValue(value) {
  const normalized = normalizeString(value);
  return normalized === DEFAULT_EMPTY_TEXT ? '' : normalized;
}

function getModelStatusLabel(value) {
  const normalized = normalizeString(value).toUpperCase();
  if (!normalized) {
    return DEFAULT_EMPTY_TEXT;
  }

  const matched = MODEL_STATUS_OPTIONS.find((item) => item.value === normalized || item.label === value);
  return matched ? matched.label : normalized;
}

function getModelStatusIndex(value) {
  const normalized = normalizeString(value).toUpperCase();
  const index = MODEL_STATUS_OPTIONS.findIndex((item) => item.value === normalized || item.label === value);
  return index >= 0 ? index : 0;
}

function getPageTitle(mode) {
  return mode === MODE_EDIT ? TEXTS.editPageTitle : TEXTS.viewPageTitle;
}

function createDefaultReportDetail() {
  return {
    faultType: DEFAULT_EMPTY_TEXT,
    faultSubType: DEFAULT_EMPTY_TEXT,
    modelStatus: DEFAULT_EMPTY_TEXT,
    modelStatusText: DEFAULT_EMPTY_TEXT,
    description: DEFAULT_EMPTY_TEXT,
    solution: DEFAULT_EMPTY_TEXT,
    memo: DEFAULT_EMPTY_TEXT
  };
}

function createEditableReportForm(detail) {
  const source = detail || {};
  return {
    workHours: '0',
    faultType: normalizeString(source.faultType),
    faultSubType: normalizeString(source.faultSubType),
    modelStatus: normalizeString(source.modelStatus),
    description: String(source.description ?? ''),
    solution: String(source.solution ?? ''),
    memo: String(source.memo ?? '')
  };
}

function normalizeReportDetail(item) {
  const source = item || {};
  const modelStatus = keepEditableValue(source.modelStatus || source.ModelStatus);
  return {
    faultType: normalizeString(source.faultType || source.usAbstract || source.usabstract || source.UsAbstract || source.Usabstract),
    faultSubType: normalizeString(source.faultSubType || source.detail || source.Detail),
    modelStatus,
    modelStatusText: formatText(getModelStatusLabel(modelStatus)),
    // 正文由后端解析历史 HTML；编辑和查看各用对应字段，不二次截取或清洗。
    description: String(source.descriptionText ?? source.description ?? source.Description ?? ''),
    solution: String(source.solutionText ?? source.solution ?? source.solution1 ?? source.Solution ?? ''),
    memo: String(source.memoText ?? source.memo ?? source.Memo ?? ''),
    descriptionHtml: source.descriptionHtml || '--',
    solutionHtml: source.solutionHtml || '--',
    memoHtml: source.memoHtml || '--'
  };
}

function normalizeAttachmentItem(item, index) {
  const source = item || {};
  const location = normalizeString(source.url || source.Url || source.location || source.Location);
  const url = location ? avatar.joinApiUrl(location) : '';
  const fileName = formatText(source.fileName || source.FileName, '');
  const lowerName = normalizeString(fileName).toLowerCase();
  return {
    id: normalizeString(source.id || source.Id || `attach-${index}`),
    token: normalizeString(source.token || source.Token),
    fileName,
    url,
    fileType: formatText(source.fileType || source.FileType, ''),
    displayText: formatText(source.displayText || source.DisplayText || fileName),
    uploadedAt: formatText(source.uploadTime || source.UploadTime, ''),
    isPdf: lowerName.endsWith('.pdf'),
    isLink: (source.fileType || source.FileType) === '链接',
    isImage: /\.(png|jpg|jpeg|gif|bmp|webp)$/i.test(lowerName)
  };
}

function parseUploadResponse(rawResponse) {
  if (!rawResponse) {
    throw new Error(TEXTS.uploadFailed);
  }

  const parsed = typeof rawResponse === 'string' ? JSON.parse(rawResponse) : rawResponse;
  if (!parsed || typeof parsed !== 'object') {
    throw new Error(TEXTS.uploadFailed);
  }

  return parsed;
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../../utils/page-auth');

Page(withPageAuth({
  data: {
    texts: TEXTS,
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    isLoading: true,
    isEntered: false,
    hasLoaded: false,
    isEditMode: false,
    pageTitleText: TEXTS.viewPageTitle,
    modeHintText: TEXTS.viewModeHint,
    refNo: '',
    reportDetail: createDefaultReportDetail(),
    reportForm: createEditableReportForm(),
    reportAttachments: [],
    embeddedFiles: [],
    pendingAttachments: [],
    detailError: '',
    attachmentsError: '',
    optionsError: '',
    attachmentsLoading: false,
    optionsLoading: false,
    faultOptions: [],
    faultTypeOptions: ['请选择'],
    faultSubTypeOptions: ['请选择'],
    faultTypeIndex: 0,
    faultSubTypeIndex: 0,
    uploadFileExtensions: UPLOAD_FILE_EXTENSIONS,
    modelStatusDisplayOptions: MODEL_STATUS_OPTIONS.map((item) => item.label),
    modelStatusIndex: 0,
    isSaving: false,
    isUploading: false,
    uploadStatusText: ''
  },

  onLoad(options) {
    this.syncNavLayout();

    const mode = normalizeString(options && options.mode).toLowerCase() === MODE_EDIT ? MODE_EDIT : MODE_VIEW;
    const refNo = decodeRouteValue(options && options.refNo);
    this._requestedEditMode = mode === MODE_EDIT;

    this.setData({
      refNo,
      isEditMode: mode === MODE_EDIT,
      pageTitleText: getPageTitle(mode),
      modeHintText: mode === MODE_EDIT ? TEXTS.editModeHint : TEXTS.viewModeHint
    });

    if (!refNo) {
      this.setData({ isLoading: false, hasLoaded: true, isEntered: true, isEditMode: false, detailError: TEXTS.missingRefNo });
      return;
    }

    this.loadPageData();
  },

  onShow() {
    this.syncNavLayout();
  },

  onUnload() {
    this._disposed = true;
    if (this._saveBackTimer) clearTimeout(this._saveBackTimer);
    if (this._activeUploadTask && typeof this._activeUploadTask.abort === 'function') this._activeUploadTask.abort();
  },

  syncNavLayout() {
    const navLayout = getNavLayout();
    const nextData = {};
    ['topNavShellStyle', 'topNavRowStyle', 'topNavSideStyle', 'topNavTitleWrapStyle', 'topNavPlaceholderStyle'].forEach((key) => {
      if (this.data[key] !== navLayout[key]) {
        nextData[key] = navLayout[key];
      }
    });
    if (Object.keys(nextData).length) {
      this.setData(nextData);
    }
  },

  handleRequestFailure(result, fallbackMessage) {
    if (auth.isAuthFailure(result)) {
      auth.handleUnauthorized({ message: result.msg || '登录状态已失效，请重新登录', context: result.context, isCurrent: () => !this._disposed });
      return true;
    }
    wx.showToast({ title: (result && result.msg) || fallbackMessage, icon: 'none' });
    return true;
  },

  async loadPageData() {
    // 正文、附件互不依赖。附件失败时仍可阅读/编辑已经加载的报告。
    await Promise.allSettled([this.loadReportDetail(), this.loadAttachments()]);
  },

  async loadReportDetail() {
    if (!this.data.refNo || this._detailLoading) return;
    this._detailLoading = true;
    // 正文区域独立显示骨架，首次加载与失败重试保持同一反馈。
    this.setData({ isLoading: true, detailError: '', isEditMode: false });
    try {
      const result = await requestQuickApplyApi(REPORT_DETAIL_ENDPOINT, { refNo: this.data.refNo });
      if (this._disposed) return;
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.loadFailed);
        throw new Error((result && result.msg) || TEXTS.loadFailed);
      }
      const data = result.data || {};
      const detail = normalizeReportDetail(data.detail || data.item || data);
      const canWrite = data.canWriteReport === true || data.CanWriteReport === true;
      const isEditMode = this._requestedEditMode && canWrite;
      this._reportDetail = detail;
      // 长正文只向当前模式提交一份，避免同时复制到隐藏的查看区和编辑区。
      this.setData({
        isEditMode,
        pageTitleText: getPageTitle(isEditMode ? MODE_EDIT : MODE_VIEW),
        modeHintText: isEditMode ? TEXTS.editModeHint : TEXTS.viewModeHint,
        reportDetail: isEditMode ? createDefaultReportDetail() : { ...detail, description: '', solution: '', memo: '' },
        reportForm: isEditMode ? createEditableReportForm(detail) : createEditableReportForm(),
        embeddedFiles: Array.isArray((data.detail || data).embeddedFiles) ? (data.detail || data).embeddedFiles.map(normalizeAttachmentItem) : [],
        modelStatusIndex: getModelStatusIndex(detail.modelStatus),
        detailError: ''
      });
      if (this._requestedEditMode && !canWrite) wx.showToast({ title: TEXTS.noWritePermission, icon: 'none' });
      if (isEditMode) this.loadFaultOptions();
    } catch (error) {
      if (!this._disposed && !error.discarded) this.setData({ detailError: error.message || TEXTS.loadFailed, isEditMode: false });
    } finally {
      this._detailLoading = false;
      if (!this._disposed) this.setData({ isLoading: false, hasLoaded: true, isEntered: true });
    }
  },

  async loadAttachments() {
    if (!this.data.refNo || this.data.attachmentsLoading) return;
    this.setData({ attachmentsLoading: true, attachmentsError: '' });
    try {
      const result = await requestQuickApplyApi(REPORT_ATTACHMENTS_ENDPOINT, { refNo: this.data.refNo });
      if (this._disposed) return;
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.attachmentLoadFailed);
        throw new Error((result && result.msg) || TEXTS.attachmentLoadFailed);
      }
      const list = result.data && result.data.list;
      this.setData({ reportAttachments: Array.isArray(list) ? list.map(normalizeAttachmentItem) : [] });
    } catch (error) {
      if (!this._disposed && !error.discarded) this.setData({ attachmentsError: error.message || TEXTS.attachmentLoadFailed });
    } finally {
      if (!this._disposed) this.setData({ attachmentsLoading: false });
    }
  },

  async loadFaultOptions() {
    if (this.data.optionsLoading || !this.data.isEditMode) return;
    this.setData({ optionsLoading: true, optionsError: '' });
    try {
      const result = await requestQuickApplyApi(REPORT_OPTIONS_ENDPOINT, { refNo: this.data.refNo });
      if (this._disposed) return;
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.optionsLoadFailed);
        throw new Error((result && result.msg) || TEXTS.optionsLoadFailed);
      }
      const rows = (result.data && result.data.list) || [];
      const faultOptions = Array.isArray(rows) ? rows : [];
      this.setData({
        faultOptions,
        faultTypeOptions: ['请选择'].concat([...new Set(faultOptions.map(item => normalizeString(item.faultType)).filter(Boolean))])
      });
    } catch (error) {
      if (!this._disposed && !error.discarded) this.setData({ optionsError: error.message || TEXTS.optionsLoadFailed });
    } finally {
      if (!this._disposed) this.setData({ optionsLoading: false });
    }
  },

  onFaultTypeChange(e) {
    const index = Number(e.detail.value) || 0;
    const faultType = index ? this.data.faultTypeOptions[index] : '';
    const rows = this.data.faultOptions.filter(item => normalizeString(item.faultType) === faultType);
    this._faultSubTypeRows = rows;
    this.setData({ faultTypeIndex: index, faultSubTypeIndex: 0,
      faultSubTypeOptions: ['请选择'].concat(rows.map(item => item.faultSubType)),
      'reportForm.faultType': faultType, 'reportForm.workHours': '0' });
  },

  onFaultSubTypeChange(e) {
    const index = Number(e.detail.value) || 0;
    const row = index ? (this._faultSubTypeRows || [])[index - 1] : null;
    this.setData({ faultSubTypeIndex: index, 'reportForm.faultSubType': row ? row.faultSubType : '',
      'reportForm.workHours': row ? normalizeString(row.workHours) : '0' });
  },

  onFieldInput(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) {
      return;
    }

    this.setData({
      [`reportForm.${field}`]: e.detail.value || ''
    });
  },

  onModelStatusChange(e) {
    const index = Number(e.detail.value);
    const selected = MODEL_STATUS_OPTIONS[index] || MODEL_STATUS_OPTIONS[0];
    this.setData({
      modelStatusIndex: index,
      'reportForm.modelStatus': selected.value
    });
  },

  validateReportForm() {
    const form = this.data.reportForm || {};
    if (!normalizeString(form.faultType) || normalizeString(form.faultType) === 'select') {
      return TEXTS.faultTypeRequired;
    }
    if (!normalizeString(form.faultSubType) || normalizeString(form.faultSubType) === 'select') {
      return TEXTS.faultSubTypeRequired;
    }
    if (!normalizeString(form.description)) {
      return TEXTS.descriptionRequired;
    }
    if (!normalizeString(form.solution)) {
      return TEXTS.solutionRequired;
    }
    return '';
  },

  async saveReport() {
    if (!this.data.isEditMode || this.data.isSaving || this._reportSaved) return;
    if (this.data.isUploading) {
      wx.showToast({ title: TEXTS.waitForUploads, icon: 'none' });
      return;
    }
    const selected = (this.data.pendingAttachments || []).filter(item => item.selected);
    if (selected.some(item => item.status !== 'ready' || !item.token)) {
      wx.showToast({ title: TEXTS.failedAttachments, icon: 'none' });
      return;
    }
    const validationMessage = this.validateReportForm();
    if (validationMessage) {
      wx.showToast({ title: validationMessage, icon: 'none' });
      return;
    }
    const form = this.data.reportForm || {};
    this.setData({ isSaving: true });
    try {
      const result = await requestQuickApplyApi(SAVE_REPORT_ENDPOINT, {
        refNo: this.data.refNo, faultType: form.faultType, faultSubType: form.faultSubType,
        modelStatus: form.modelStatus, description: form.description, solution: form.solution,
        memo: form.memo, workHours: form.workHours,
        attachmentTokens: selected.map(item => item.token)
      });
      if (this._disposed) return;
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.saveFailed);
        return;
      }
      this._reportSaved = true;
      this.setData({ pendingAttachments: [] });
      wx.showToast({ title: result.msg || TEXTS.saveSuccess, icon: 'success' });
      // 回刷失败不应把已成功提交的报告误报为保存失败，也不再重发附件关联。
      try { await this.notifyEntryPageReportSaved(); } catch (_) { /* 返回后可重新进入刷新 */ }
      this._saveBackTimer = setTimeout(() => { if (!this._disposed) this.goBack(); }, 500);
    } catch (error) {
      if (!this._disposed && !error.discarded) wx.showToast({ title: error.message || TEXTS.saveFailed, icon: 'none' });
    } finally {
      if (!this._disposed) this.setData({ isSaving: false });
    }
  },

  async notifyEntryPageReportSaved() {
    const pages = getCurrentPages();
    if (!Array.isArray(pages) || pages.length < 2) {
      return;
    }

    const entryPage = pages[pages.length - 2];
    if (entryPage && typeof entryPage.handleReportDetailSaved === 'function') {
      await entryPage.handleReportDetailSaved({ refNo: this.data.refNo });
      return;
    }

    if (entryPage && typeof entryPage.refreshWorkflowSections === 'function') {
      await entryPage.refreshWorkflowSections();
    }
  },

  async chooseAndUploadAttachment(e) {
    if (!this.data.isEditMode || this.data.isUploading || this.data.isSaving || this._reportSaved) return;
    const files = e && e.detail && Array.isArray(e.detail.files) ? e.detail.files : [];
    if (!files.length) return;
    this._pendingFiles = this._pendingFiles || {};
    const added = files.map(file => {
      const id = 'pending-' + Date.now() + '-' + (this._fileSequence = (this._fileSequence || 0) + 1);
      this._pendingFiles[id] = file;
      return { id, fileName: file.name || '附件', selected: true, status: 'queued', progress: 0, token: '', url: '' };
    });
    this.setData({ pendingAttachments: (this.data.pendingAttachments || []).concat(added) });
    await this.uploadPendingAttachments();
  },

  updatePendingAttachment(id, changes) {
    if (this._disposed) return;
    this.setData({ pendingAttachments: this.data.pendingAttachments.map(item => item.id === id ? { ...item, ...changes } : item) });
  },

  onPendingSelectionChange(e) {
    if (this.data.isUploading || this.data.isSaving) return;
    const selected = (e.detail && e.detail.value) || [];
    this.setData({ pendingAttachments: this.data.pendingAttachments.map(item => ({ ...item, selected: selected.indexOf(item.id) >= 0 })) });
  },

  async uploadPendingAttachments() {
    if (this.data.isUploading || this.data.isSaving || !this.data.isEditMode || this._reportSaved) return;
    const queue = this.data.pendingAttachments.filter(item => item.selected && item.status !== 'ready');
    if (!queue.length) return;
    this.setData({ isUploading: true, uploadStatusText: TEXTS.uploadingText });
    let failed = 0;
    try {
      for (const item of queue) {
        if (this._disposed) break;
        this.updatePendingAttachment(item.id, { status: 'uploading', progress: 0, error: '' });
        try {
          const uploaded = await this.uploadAttachmentFile(this._pendingFiles[item.id],
            progress => this.updatePendingAttachment(item.id, { progress }));
          if (this._disposed) break;
          // 成功一个即显示一个；后续失败不丢失已经上传的暂存凭据。
          this.updatePendingAttachment(item.id, { ...uploaded, id: item.id, status: 'ready', progress: 100 });
        } catch (error) {
          if (this._disposed || error.discarded) break;
          failed++;
          this.updatePendingAttachment(item.id, { status: 'failed', error: error.message || TEXTS.uploadFailed });
        }
      }
    } finally {
      if (!this._disposed) {
        const ready = this.data.pendingAttachments.filter(item => item.status === 'ready').length;
        this.setData({ isUploading: false, uploadStatusText: '已上传 ' + ready + ' 个，保存报告后关联' + (failed ? '；有附件失败，请重试或取消勾选' : '') });
      }
    }
  },

  onAttachmentChooseFailed(e) {
    if (!e || !e.detail || !e.detail.message) {
      wx.showToast({ title: TEXTS.selectFileFailed, icon: 'none' });
    }
  },

  uploadAttachmentFile(file, onProgress) {
    const apiBaseUrl = avatar.getApiBaseUrl();
    const sessionId = auth.getSessionId();
    const refNo = this.data.refNo;
    if (!apiBaseUrl) return Promise.reject(new Error(TEXTS.noBaseUrl));
    if (!sessionId) return Promise.reject(new Error(TEXTS.noSession));
    if (!refNo || !file) return Promise.reject(new Error(TEXTS.uploadFailed));
    const context = cache.captureContext();
    const isCurrent = () => !this._disposed && cache.isCurrent(context);
    return new Promise((resolve, reject) => {
      const task = wx.uploadFile({
        url: avatar.joinApiUrl(UPLOAD_REPORT_ATTACHMENT_ENDPOINT, apiBaseUrl),
        filePath: file.path || file.tempFilePath || '', name: 'file',
        formData: { sessionId, refNo, originalFileName: file.name || '', uploader: identity.getDisplayName() },
        success: res => {
          if (!isCurrent()) {
            const error = new Error('请求上下文已失效'); error.discarded = true; reject(error); return;
          }
          try {
            if (res.statusCode && (res.statusCode < 200 || res.statusCode >= 300)) throw new Error(TEXTS.uploadFailed);
            const result = parseUploadResponse(res.data);
            if (!result.success) {
              this.handleRequestFailure(result, TEXTS.uploadFailed);
              throw new Error(result.msg || TEXTS.uploadFailed);
            }
            const raw = result.data && (result.data.item || result.data.attachment || result.data);
            const item = normalizeAttachmentItem(raw || {}, Date.now());
            if (!item.token) throw new Error('附件未取得待提交凭据，请重试');
            auth.touchActiveTime();
            resolve(item);
          } catch (error) { reject(error); }
        },
        fail: error => reject(new Error(error.errMsg || TEXTS.uploadFailed)),
        complete: () => { this._activeUploadTask = null; }
      });
      this._activeUploadTask = task;
      if (task && typeof task.onProgressUpdate === 'function') task.onProgressUpdate(event => {
        if (isCurrent() && onProgress) onProgress(event.progress);
      });
    });
  },

  async openAttachment(e) {
    const index = Number(e.currentTarget.dataset.index);
    const scope = e.currentTarget.dataset.scope;
    const list = scope === 'pending' ? this.data.pendingAttachments : scope === 'body' ? this.data.embeddedFiles : this.data.reportAttachments;
    const attachment = (list || [])[index];
    if (!attachment || !attachment.url) {
      wx.showToast({ title: '附件尚未上传完成或地址不可用', icon: 'none' });
      return;
    }

    if (attachment.isImage) {
      wx.previewImage({
        current: attachment.url,
        urls: [attachment.url]
      });
      return;
    }
    if (attachment.isLink) {
      wx.setClipboardData({ data: attachment.url, success: () => wx.showToast({ title: '链接已复制，可在浏览器打开', icon: 'none' }) });
      return;
    }

    const extension = (attachment.fileName.split('.').pop() || '').toLowerCase();
    if (['mp4', 'mov', 'webm'].indexOf(extension) >= 0 && typeof wx.previewMedia === 'function') {
      wx.previewMedia({ sources: [{ url: attachment.url, type: 'video' }], fail: () => {
        wx.setClipboardData({ data: attachment.url });
      } });
      return;
    }

    wx.showLoading({ title: TEXTS.loadingText, mask: true });
    const viewToken = cache.captureContext();
    const isCurrent = () => !this._disposed && cache.isCurrent(viewToken);
    try {
      const downloadResult = await downloads.fetch(attachment.url, { isCurrent });
      if (!isCurrent()) return;

      const filePath = downloadResult && downloadResult.tempFilePath;
      if (!filePath) {
        throw new Error(TEXTS.openAttachmentFailed);
      }

      if (['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx'].indexOf(extension) >= 0) {
        await new Promise((resolve, reject) => wx.openDocument({
          filePath, fileType: extension, showMenu: true, success: resolve, fail: reject
        }));
      } else if (typeof wx.shareFileMessage === 'function') {
        await new Promise((resolve, reject) => wx.shareFileMessage({
          filePath, fileName: attachment.fileName, success: resolve, fail: reject
        }));
      } else {
        wx.setClipboardData({ data: attachment.url });
        wx.showToast({ title: '文件链接已复制，可在浏览器打开', icon: 'none' });
      }
    } catch (error) {
      if (!isCurrent() || error.discarded) return;
      wx.showToast({ title: (error && error.message) || TEXTS.openAttachmentFailed, icon: 'none' });
    } finally {
      if (isCurrent()) wx.hideLoading();
    }
  },

  goBack() {
    if (getCurrentPages().length > 1) {
      wx.navigateBack({ delta: 1 });
      return;
    }
    wx.reLaunch({ url: '/pages/Home/Home' });
  }
}, {"title":"ReportDetail","customNavigation":true}));
