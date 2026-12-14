const cache = require('../../../../utils/cache/index');
const {
  ENDPOINTS,
  REQUEST_TIMEOUT_MS,
  auth,
  avatar,
  normalizeString,
  getNavLayout,
  request,
  getResultMessage,
  isTrue
} = require('../common');

const MAX_ATTACHMENTS = 9;
const MAX_ATTACHMENT_BYTES = 20 * 1024 * 1024;

function formatFileSize(value) {
  const size = Math.max(0, Number(value) || 0);
  if (!size) return '大小未知';
  if (size >= 1024 * 1024) return `${(size / 1024 / 1024).toFixed(1)} MB`;
  if (size >= 1024) return `${Math.ceil(size / 1024)} KB`;
  return `${size} B`;
}

function decorateWorkerGroups(groups, query, selectedLogins) {
  const normalizedQuery = normalizeString(query).toLowerCase();
  return (groups || []).map((group, index) => {
    const workers = (group.Workers || group.workers || group.allWorkers || []).map((worker) => {
      const login = normalizeString(worker.Login || worker.login);
      const name = normalizeString(worker.Name || worker.name) || login;
      return {
        login,
        name,
        initial: name.slice(0, 1),
        checked: selectedLogins.has(login)
      };
    }).filter((worker) => worker.login);
    const visibleWorkers = normalizedQuery
      ? workers.filter((worker) =>
        worker.name.toLowerCase().indexOf(normalizedQuery) >= 0
        || worker.login.toLowerCase().indexOf(normalizedQuery) >= 0)
      : workers;
    return {
      department: normalizeString(group.Department || group.department) || '未分组',
      allWorkers: workers,
      visibleWorkers,
      expanded: group.expanded !== undefined ? group.expanded : index === 0,
      selectedCount: workers.filter((worker) => selectedLogins.has(worker.login)).length
    };
  }).filter((group) => group.visibleWorkers.length || !normalizedQuery);
}

function normalizeNoticeOptions(options) {
  return (options || []).map((item) => ({
    value: normalizeString(item.Value || item.value),
    label: normalizeString(item.Label || item.label)
  })).filter((item) => item.value);
}

// 旧页要求登录，所有进入路径先通过公共准入再初始化业务。
const { withPageAuth } = require('../../../../utils/page-auth');

Page(withPageAuth({
  data: {
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    isLoading: true,
    hasLoaded: false,
    isSaving: false,
    canPublish: false,
    title: '',
    contents: '',
    typeOptions: [],
    typeIndex: 0,
    noticeOptions: [],
    noticeIndex: 0,
    workerQuery: '',
    workerGroups: [],
    selectedCount: 0,
    attachments: []
  },

  onLoad() {
    this._selectedLogins = new Set();
    this.syncNavLayout();
    this.loadOptions();
  },

  onShow() {
    this.syncNavLayout();
  },

  onUnload() {
    this._disposed = true;
    if (this._returnTimer) clearTimeout(this._returnTimer);
  },

  goBack() {
    if (this.data.isSaving) return;
    wx.navigateBack({
      delta: 1,
      fail: () => wx.reLaunch({ url: '/pages/Home/Announcement/List/List' })
    });
  },

  syncNavLayout() {
    this.setData(getNavLayout());
  },

  async loadOptions() {
    const token = cache.captureContext();
    const isCurrent = () => !this._disposed && cache.isCurrent(token);
    this.setData({ isLoading: true });
    try {
      const result = await request(ENDPOINTS.options, {});
      if (!isCurrent()) return;
      if (!result.success) throw new Error(getResultMessage(result, '加载发布配置失败'));
      const data = result.data || {};
      const canPublish = isTrue(data.CanPublish !== undefined ? data.CanPublish : data.canPublish);
      if (!canPublish) {
        this.setData({ canPublish: false, hasLoaded: true });
        wx.showModal({
          title: '没有发布权限',
          content: '旧系统仅允许 Authority 包含 M 的人员发布公告通知。',
          showCancel: false,
          success: () => this.goBack()
        });
        return;
      }

      const types = (data.Types || data.types || [])
        .map((value) => ({ value: normalizeString(value), label: normalizeString(value) }))
        .filter((item) => item.value);
      const notices = normalizeNoticeOptions(data.NoticeTypes || data.noticeTypes);
      const rawGroups = data.WorkerGroups || data.workerGroups || [];
      this._workerGroups = rawGroups.map((group, index) => ({
        Department: group.Department || group.department,
        Workers: group.Workers || group.workers || [],
        expanded: index === 0
      }));
      this.setData({
        canPublish: true,
        typeOptions: types,
        noticeOptions: notices,
        workerGroups: decorateWorkerGroups(this._workerGroups, '', this._selectedLogins),
        hasLoaded: true
      });
    } catch (error) {
      if (!isCurrent() || error.discarded) return;
      this.setData({ hasLoaded: true });
      wx.showToast({ title: (error && error.message) || '加载发布配置失败', icon: 'none' });
    } finally {
      if (isCurrent()) this.setData({ isLoading: false });
    }
  },

  onTitleInput(e) {
    this.setData({ title: e.detail.value });
  },

  onContentsInput(e) {
    this.setData({ contents: e.detail.value });
  },

  onTypeChange(e) {
    this.setData({ typeIndex: Number(e.detail.value) || 0 });
  },

  onNoticeChange(e) {
    this.setData({ noticeIndex: Number(e.detail.value) || 0 });
  },

  onWorkerSearchInput(e) {
    const workerQuery = e.detail.value;
    this.setData({
      workerQuery,
      workerGroups: decorateWorkerGroups(this._workerGroups, workerQuery, this._selectedLogins)
    });
  },

  toggleGroup(e) {
    const department = normalizeString(e.currentTarget.dataset.department);
    this._workerGroups = (this._workerGroups || []).map((group) =>
      normalizeString(group.Department) === department
        ? Object.assign({}, group, { expanded: !group.expanded })
        : group);
    this.setData({
      workerGroups: decorateWorkerGroups(
        this._workerGroups,
        this.data.workerQuery,
        this._selectedLogins
      )
    });
  },

  onRecipientChange(e) {
    const department = normalizeString(e.currentTarget.dataset.department);
    const selectedValues = new Set((e.detail.value || []).map(normalizeString));
    const group = (this.data.workerGroups || []).find((item) => item.department === department);
    if (!group) return;

    group.visibleWorkers.forEach((worker) => {
      if (selectedValues.has(worker.login)) {
        this._selectedLogins.add(worker.login);
      } else {
        this._selectedLogins.delete(worker.login);
      }
    });
    this.refreshWorkerSelection();
  },

  selectAllVisible() {
    (this.data.workerGroups || []).forEach((group) => {
      group.visibleWorkers.forEach((worker) => this._selectedLogins.add(worker.login));
    });
    this.refreshWorkerSelection();
  },

  clearSelected() {
    this._selectedLogins.clear();
    this.refreshWorkerSelection();
  },

  refreshWorkerSelection() {
    this.setData({
      selectedCount: this._selectedLogins.size,
      workerGroups: decorateWorkerGroups(
        this._workerGroups,
        this.data.workerQuery,
        this._selectedLogins
      )
    });
  },

  onAttachmentSelect(e) {
    const incoming = (e.detail && e.detail.files) || [];
    if (!incoming.length) return;
    const accepted = incoming
      .filter((file) => !file.size || Number(file.size) <= MAX_ATTACHMENT_BYTES)
      .map((file) => Object.assign({}, file, { displaySize: formatFileSize(file.size) }));
    if (accepted.length !== incoming.length) {
      wx.showToast({ title: '已忽略超过 20MB 的附件', icon: 'none' });
    }
    const current = this.data.attachments || [];
    const next = current.concat(accepted).slice(0, MAX_ATTACHMENTS);
    this.setData({ attachments: next });
    if (current.length + accepted.length > MAX_ATTACHMENTS) {
      wx.showToast({ title: `最多选择 ${MAX_ATTACHMENTS} 个附件`, icon: 'none' });
    }
  },

  removeAttachment(e) {
    if (this.data.isSaving) return;
    const index = Number(e.currentTarget.dataset.index);
    const attachments = (this.data.attachments || []).filter((_, itemIndex) => itemIndex !== index);
    this.setData({ attachments });
  },

  submit() {
    if (this.data.isSaving || this._announcementCreated) return;
    const title = normalizeString(this.data.title);
    const contents = normalizeString(this.data.contents);
    const type = this.data.typeOptions[this.data.typeIndex] || {};
    const notice = this.data.noticeOptions[this.data.noticeIndex] || {};
    if (!title || !contents || !type.value || !notice.value || !this._selectedLogins.size) {
      wx.showToast({ title: '请完整填写标题、内容、类别和接收人员', icon: 'none' });
      return;
    }

    wx.showModal({
      title: '确认发布',
      content: `将向 ${this._selectedLogins.size} 人发布“${title}”，确实要继续吗？`,
      confirmText: '确认发布',
      confirmColor: '#2563EB',
      success: (res) => {
        if (res.confirm) this.createAnnouncement(title, contents, type.value, notice.value);
      }
    });
  },

  async createAnnouncement(title, contents, type, noticeType) {
    // 多个确认弹窗回调可能连续触发，写入入口再次互斥。
    if (this._disposed || this.data.isSaving || this._announcementCreated) return;
    const token = cache.captureContext();
    const isCurrent = () => !this._disposed && cache.isCurrent(token);
    this.setData({ isSaving: true });
    wx.showLoading({ title: '正在发布…', mask: true });
    try {
      const result = await request(ENDPOINTS.create, {
        title,
        contents,
        type,
        noticeType,
        recipientLogins: Array.from(this._selectedLogins)
      });
      if (!isCurrent()) return;
      if (!result.success) throw new Error(getResultMessage(result, '发布失败'));
      // 实体一旦创建，附件失败或延迟返回窗口都不能再次创建；isSaving 只表示上传仍在进行。
      this._announcementCreated = true;
      const data = result.data || {};
      const id = normalizeString(data.Id || data.id);
      if (!id) throw new Error('服务未返回公告 ID');

      const failedFiles = [];
      for (let index = 0; index < this.data.attachments.length; index += 1) {
        const file = this.data.attachments[index];
        try {
          await this.uploadAttachment(id, file);
          if (!isCurrent()) return;
        } catch (error) {
          if (!isCurrent() || error.discarded) return;
          failedFiles.push(normalizeString(file.name) || `附件 ${index + 1}`);
        }
      }

      wx.hideLoading();
      cache.invalidateTags(['announcements']);
      if (failedFiles.length) {
        wx.showModal({
          title: '信息已发布',
          content: `公告已保存，但以下附件上传失败：${failedFiles.join('、')}。`,
          showCancel: false,
          confirmText: '返回列表',
          success: () => this.goBack()
        });
        return;
      }

      wx.showToast({ title: '发布成功', icon: 'success', duration: 900 });
      this._returnTimer = setTimeout(() => { if (isCurrent()) this.goBack(); }, 800);
    } catch (error) {
      if (!isCurrent() || error.discarded) return;
      wx.hideLoading();
      wx.showToast({ title: (error && error.message) || '发布失败', icon: 'none' });
    } finally {
      if (isCurrent()) { wx.hideLoading(); this.setData({ isSaving: false }); }
    }
  },

  uploadAttachment(id, file) {
    const context = auth.captureSessionContext();
    const apiBaseUrl = avatar.getApiBaseUrl();
    const sessionId = auth.getSessionId();
    const filePath = normalizeString(file && (file.path || file.tempFilePath));
    if (!apiBaseUrl || !sessionId || !filePath) {
      return Promise.reject(new Error('附件上传参数不完整'));
    }

    return new Promise((resolve, reject) => {
      wx.uploadFile({
        url: avatar.joinApiUrl(ENDPOINTS.upload, apiBaseUrl),
        filePath,
        name: 'file',
        timeout: REQUEST_TIMEOUT_MS,
        formData: { sessionId, id },
        success: (res) => {
          if (this._disposed || !auth.isCurrentSession(context)) {
            reject(Object.assign(new Error('请求身份已变更'), { discarded: true })); return;
          }
          if (res.statusCode === 401) {
            auth.handleUnauthorized({ context });
            reject(Object.assign(new Error('登录状态已失效'), { discarded: true })); return;
          }
          try {
            const body = typeof res.data === 'string' ? JSON.parse(res.data) : res.data;
            if (auth.isAuthFailure(body)) {
              auth.handleUnauthorized({ context });
              reject(Object.assign(new Error('登录状态已失效'), { discarded: true })); return;
            }
            if (res.statusCode >= 200 && res.statusCode < 300 && body && body.success) {
              resolve(body.data);
              return;
            }
            reject(new Error(getResultMessage(body, '附件上传失败')));
          } catch (error) {
            reject(new Error('附件上传响应格式不正确'));
          }
        },
        fail: (error) => reject(this._disposed || !auth.isCurrentSession(context)
          ? Object.assign(new Error('请求身份已变更'), { discarded: true }) : error)
      });
    });
  }
}, {"title": "发布公告", "customNavigation": true}));
