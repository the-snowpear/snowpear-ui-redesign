const cache = require('../../../../utils/cache/index');
const {
  ENDPOINTS,
  normalizeString,
  getNavLayout,
  request,
  getResultMessage,
  isTrue,
  openAttachment
} = require('../common');

const SKELETON_ROWS = [0, 1, 2, 3];

function normalizeDetail(raw) {
  const item = raw || {};
  const type = normalizeString(item.Type || item.type) || '信息';
  const isRead = isTrue(item.IsRead !== undefined ? item.IsRead : item.isRead);
  return {
    id: normalizeString(item.Id || item.id),
    title: normalizeString(item.Title || item.title) || '未命名信息',
    contents: normalizeString(item.Contents || item.contents || item.content || item.detail),
    type,
    tone: type === '提醒' ? 'amber' : type === '私信' ? 'teal' : 'blue',
    noticeType: normalizeString(item.NoticeType || item.noticeType) || 'No',
    senderName: normalizeString(item.SenderName || item.senderName || item.name) || '--',
    senderLogin: normalizeString(item.SenderLogin || item.senderLogin),
    createdAtText: normalizeString(item.CreatedAtText || item.createdAtText || item.dateText) || '--',
    isRead,
    readStateText: isRead ? '已阅' : '未阅',
    readTimeText: normalizeString(item.ReadTimeText || item.readTimeText),
    recipientCount: Number(item.RecipientCount || item.recipientCount) || 0,
    readCount: Number(item.ReadCount || item.readCount) || 0
  };
}

function normalizeRecipient(raw, index) {
  const item = raw || {};
  const name = normalizeString(item.Name || item.name) || normalizeString(item.Login || item.login) || '--';
  const isRead = isTrue(item.IsRead !== undefined ? item.IsRead : item.isRead);
  return {
    id: normalizeString(item.Id || item.id || `recipient-${index}`),
    login: normalizeString(item.Login || item.login),
    name,
    initial: name.slice(0, 1),
    isRead,
    stateText: isRead ? '已阅读' : '未阅读',
    readTimeText: normalizeString(item.ReadTimeText || item.readTimeText),
    isCurrentUser: isTrue(item.IsCurrentUser !== undefined ? item.IsCurrentUser : item.isCurrentUser)
  };
}

function normalizeAttachment(raw, index) {
  const item = raw || {};
  const fileName = normalizeString(item.FileName || item.fileName) || `附件 ${index + 1}`;
  const type = normalizeString(item.FileType || item.fileType);
  return {
    id: normalizeString(item.Id || item.id || `attachment-${index}`),
    fileName,
    fileType: type,
    fileBadge: (type || fileName.split('.').pop() || 'FILE').slice(0, 5).toUpperCase(),
    resourcePath: normalizeString(item.ResourcePath || item.resourcePath || item.Location || item.location),
    uploadTimeText: normalizeString(item.UploadTimeText || item.uploadTimeText),
    uploader: normalizeString(item.Uploader || item.uploader) || '--'
  };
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
    skeletonRows: SKELETON_ROWS,
    id: '',
    isLoading: true,
    hasLoaded: false,
    isEntered: false,
    isMarking: false,
    canMarkRead: false,
    detail: null,
    recipients: [],
    attachments: []
  },

  onLoad(options) {
    const id = normalizeString(options && options.id);
    this.setData({ id });
    this.syncNavLayout();
    if (!id) {
      this.setData({ isLoading: false, hasLoaded: true });
      wx.showToast({ title: '公告 ID 不能为空', icon: 'none' });
      return;
    }
    this.loadDetail();
  },

  onShow() {
    this.syncNavLayout();
  },

  onPullDownRefresh() {
    this.loadDetail({ stopRefresh: true });
  },

  onUnload() {
    this._disposed = true;
    if (this._enterTimer) clearTimeout(this._enterTimer);
  },

  goBack() {
    wx.navigateBack({
      delta: 1,
      fail: () => wx.reLaunch({ url: '/pages/Home/Announcement/List/List' })
    });
  },

  syncNavLayout() {
    this.setData(getNavLayout());
  },

  async loadDetail(options = {}) {
    const seq = this._detailSeq = (this._detailSeq || 0) + 1;
    const token = cache.captureContext();
    const isCurrent = () => !this._disposed && seq === this._detailSeq && cache.isCurrent(token);
    this.setData({ isLoading: true });
    try {
      const result = await request(ENDPOINTS.detail, { id: this.data.id });
      if (!isCurrent()) return;
      if (!result.success) throw new Error(getResultMessage(result, '加载公告详情失败'));
      const data = result.data || {};
      const detail = normalizeDetail(data.Detail || data.detail || data.Item || data.item);
      const recipients = (data.Recipients || data.recipients || [])
        .map(normalizeRecipient);
      const attachments = (data.Attachments || data.attachments || [])
        .map(normalizeAttachment);
      this.setData({
        detail,
        recipients,
        attachments,
        canMarkRead: isTrue(data.CanMarkRead !== undefined ? data.CanMarkRead : data.canMarkRead),
        hasLoaded: true
      });
      this.triggerEnter(isCurrent);
    } catch (error) {
      if (!isCurrent() || error.discarded) return;
      this.setData({ detail: null, recipients: [], attachments: [], hasLoaded: true });
      wx.showToast({ title: (error && error.message) || '加载公告详情失败', icon: 'none' });
    } finally {
      if (!isCurrent()) return;
      this.setData({ isLoading: false });
      if (options.stopRefresh) wx.stopPullDownRefresh();
    }
  },

  triggerEnter(isCurrent = () => !this._disposed) {
    if (this._enterTimer) clearTimeout(this._enterTimer);
    this.setData({ isEntered: false });
    this._enterTimer = setTimeout(() => {
      this._enterTimer = null;
      if (isCurrent()) this.setData({ isEntered: true });
    }, 40);
  },

  onAttachmentTap(e) {
    const index = Number(e.currentTarget.dataset.index);
    const item = this.data.attachments[index];
    if (item) openAttachment(item, { isCurrent: () => !this._disposed });
  },

  markRead() {
    if (!this.data.canMarkRead || this.data.isMarking) return;
    wx.showModal({
      title: '确认已读',
      content: '确认已阅读这条公告通知吗？',
      confirmText: '确认阅读',
      confirmColor: '#2563EB',
      success: async (res) => {
        if (!res.confirm || this._disposed || this.data.isMarking || !this.data.canMarkRead) return;
        const contextToken = cache.captureContext();
        this.setData({ isMarking: true });
        try {
          const result = await request(ENDPOINTS.markRead, { id: this.data.id });
          if (this._disposed || !cache.isCurrent(contextToken)) return;
          if (!result.success) throw new Error(getResultMessage(result, '确认已读失败'));
          const data = result.data || {};
          const readTimeText = normalizeString(data.ReadTimeText || data.readTimeText);
          const detail = Object.assign({}, this.data.detail, {
            isRead: true,
            readStateText: '已阅',
            readTimeText,
            readCount: Math.min(
              this.data.detail.recipientCount,
              this.data.detail.readCount + 1
            )
          });
          const recipients = this.data.recipients.map((item) =>
            item.isCurrentUser
              ? Object.assign({}, item, { isRead: true, stateText: '已阅读', readTimeText })
              : item);
          cache.invalidateTags(['announcements']);
          this.setData({ detail, recipients, canMarkRead: false });
          wx.showToast({ title: '已确认阅读', icon: 'success' });
        } catch (error) {
          if (this._disposed || error.discarded || !cache.isCurrent(contextToken)) return;
          wx.showToast({ title: (error && error.message) || '确认已读失败', icon: 'none' });
        } finally {
          if (!this._disposed && cache.isCurrent(contextToken)) this.setData({ isMarking: false });
        }
      }
    });
  }
}, { title: '公告详情', customNavigation: true }));
