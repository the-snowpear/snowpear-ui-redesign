const downloads = require('../../../utils/cache/downloads');
const auth = require('../../../utils/auth');
const avatar = require('../../../utils/avatar');
const { saveLegacyPageUseLog } = require('../used-log');
const REQUEST_TIMEOUT_MS = 15000;
const HELP_ENDPOINT = '/api/QuickApply/GetHelpResources';
const ENTER_DELAY_MS = 80;
const SKELETON_GROUPS = [0, 1, 2];
const IMAGE_EXTENSIONS = {
  png: true,
  jpg: true,
  jpeg: true,
  gif: true,
  bmp: true,
  webp: true
};

const TEXTS = {
  pageTitle: '\u4f7f\u7528\u5e2e\u52a9',
  heroTitle: '\u5e38\u7528\u64cd\u4f5c\u6307\u5f15',
  heroSubtitle: '\u6309\u4e3b\u9898\u67e5\u770b\u5c0f\u7a0b\u5e8f\u5e38\u7528\u64cd\u4f5c\u622a\u56fe\u4e0e\u8d44\u6599\uff0c\u66f4\u65b9\u4fbf\u5feb\u901f\u4e0a\u624b\u3002',
  categoryCountSuffix: '\u4e2a\u6a21\u5757',
  resourceCountSuffix: '\u4efd\u8d44\u6599',
  missingApiBaseUrl: '\u672a\u914d\u7f6e\u670d\u52a1\u5730\u5740\uff0c\u8bf7\u68c0\u67e5\u767b\u5f55\u73af\u5883',
  missingSession: '\u767b\u5f55\u72b6\u6001\u5df2\u5931\u6548\uff0c\u8bf7\u91cd\u65b0\u767b\u5f55',
  invalidResponse: '\u670d\u52a1\u8fd4\u56de\u683c\u5f0f\u4e0d\u6b63\u786e',
  htmlResponse: '\u670d\u52a1\u7aef\u8fd4\u56de\u4e86\u9519\u8bef\u9875\u9762',
  requestFailed: '\u8bf7\u6c42\u5931\u8d25',
  loadFailed: '\u52a0\u8f7d\u4f7f\u7528\u5e2e\u52a9\u5931\u8d25',
  emptyTitle: '\u6682\u65e0\u4f7f\u7528\u5e2e\u52a9',
  emptySubtitle: '\u8bf7\u7a0d\u540e\u4e0b\u62c9\u91cd\u65b0\u52a0\u8f7d',
  bindRequired: '\u8bf7\u5148\u7ed1\u5b9a\u5458\u5de5\u8d26\u53f7',
  pendingCategory: '\u8be5\u6a21\u5757\u8d44\u6599\u6b63\u5728\u6574\u7406\u4e2d',
  imageMeta: '\u70b9\u51fb\u53ef\u9884\u89c8\u56fe\u7247',
  pdfMeta: '\u70b9\u51fb\u4e0b\u8f7d\u540e\u6253\u5f00 PDF',
  fileMetaPrefix: '\u70b9\u51fb\u6253\u5f00 ',
  downloading: '\u6253\u5f00\u4e2d',
  downloadingShort: '\u52a0\u8f7d\u4e2d',
  openFailed: '\u6253\u5f00\u8d44\u6599\u5931\u8d25',
  fileUnavailable: '\u8d44\u6599\u5730\u5740\u6682\u4e0d\u53ef\u7528',
  viewAction: '\u67e5\u770b',
  openAction: '\u6253\u5f00'
};

function getNavLayout() {
  const fallback = {
    statusBarHeight: 20,
    gap: 6,
    sideInset: 12,
    capsuleWidth: 88,
    capsuleHeight: 32
  };

  try {
    const menuButton = typeof wx.getMenuButtonBoundingClientRect === 'function'
      ? wx.getMenuButtonBoundingClientRect()
      : null;
    const systemInfo = typeof wx.getSystemInfoSync === 'function'
      ? wx.getSystemInfoSync()
      : {};
    const screenWidth = Number(systemInfo.screenWidth) || 375;
    const statusBarHeight = Number(systemInfo.statusBarHeight) || fallback.statusBarHeight;
    const capsuleHeight = menuButton && Number(menuButton.height) > 0
      ? Number(menuButton.height)
      : fallback.capsuleHeight;
    const capsuleWidth = menuButton && Number(menuButton.width) > 0
      ? Number(menuButton.width)
      : fallback.capsuleWidth;
    const gap = menuButton && Number(menuButton.top) >= statusBarHeight
      ? Math.max(fallback.gap, Number(menuButton.top) - statusBarHeight)
      : fallback.gap;
    const sideInset = menuButton && Number(menuButton.right) > 0
      ? Math.max(fallback.sideInset, screenWidth - Number(menuButton.right))
      : fallback.sideInset;
    const navBarHeight = statusBarHeight + gap * 2 + capsuleHeight;
    const navRowHeight = gap * 2 + capsuleHeight;

    return {
      topNavShellStyle: `padding-top:${statusBarHeight}px;height:${navBarHeight}px;`,
      topNavRowStyle: `height:${navRowHeight}px;padding:${gap}px ${sideInset}px;`,
      topNavSideStyle: `width:${capsuleWidth}px;height:${capsuleHeight}px;`,
      topNavTitleWrapStyle: `height:${capsuleHeight}px;`,
      topNavPlaceholderStyle: `height:${navBarHeight}px;`
    };
  } catch (error) {
    const navBarHeight = fallback.statusBarHeight + fallback.gap * 2 + fallback.capsuleHeight;
    const navRowHeight = fallback.gap * 2 + fallback.capsuleHeight;

    return {
      topNavShellStyle: `padding-top:${fallback.statusBarHeight}px;height:${navBarHeight}px;`,
      topNavRowStyle: `height:${navRowHeight}px;padding:${fallback.gap}px ${fallback.sideInset}px;`,
      topNavSideStyle: `width:${fallback.capsuleWidth}px;height:${fallback.capsuleHeight}px;`,
      topNavTitleWrapStyle: `height:${fallback.capsuleHeight}px;`,
      topNavPlaceholderStyle: `height:${navBarHeight}px;`
    };
  }
}

function normalizeString(value) {
  return String(value == null ? '' : value).trim();
}

function getExtensionFromPath(path) {
  const normalized = normalizeString(path);
  const match = normalized.match(/\.([^.\/?#]+)(?:[?#].*)?$/);
  return match ? normalizeString(match[1]).toLowerCase() : '';
}

function getFileType(value, extension) {
  const normalizedType = normalizeString(value).toLowerCase();
  const normalizedExtension = normalizeString(extension).toLowerCase();

  if (normalizedType === 'image' || IMAGE_EXTENSIONS[normalizedExtension]) {
    return 'image';
  }

  if (normalizedType === 'pdf' || normalizedExtension === 'pdf') {
    return 'pdf';
  }

  return normalizedType || 'file';
}

function getBadgeText(fileType, extension) {
  if (fileType === 'image') {
    return 'IMG';
  }

  if (fileType === 'pdf') {
    return 'PDF';
  }

  const normalizedExtension = normalizeString(extension).toUpperCase();
  return normalizedExtension || 'FILE';
}

function getMetaText(fileType, extension) {
  if (fileType === 'image') {
    return TEXTS.imageMeta;
  }

  if (fileType === 'pdf') {
    return TEXTS.pdfMeta;
  }

  return `${TEXTS.fileMetaPrefix}${normalizeString(extension).toUpperCase() || 'FILE'}`;
}

function normalizeHelpItem(item, index) {
  const resourcePath = normalizeString(item.ResourcePath || item.resourcePath || item.Path || item.path);
  const extension = normalizeString(item.Extension || item.extension || getExtensionFromPath(resourcePath)).toLowerCase();
  const fileType = getFileType(item.FileType || item.fileType, extension);
  const title = normalizeString(item.Title || item.title || item.Name || item.name) || `FILE ${index + 1}`;
  const id = normalizeString(item.Id || item.id) || `help-item-${index + 1}`;

  return {
    id,
    title,
    name: title,
    resourcePath,
    extension,
    fileType,
    badgeText: getBadgeText(fileType, extension),
    metaText: getMetaText(fileType, extension),
    actionText: fileType === 'image' ? TEXTS.viewAction : TEXTS.openAction
  };
}

function normalizeHelpCategory(category, index) {
  const rawItems = Array.isArray(category?.Items)
    ? category.Items
    : Array.isArray(category?.items)
      ? category.items
      : [];
  const items = rawItems.map((item, itemIndex) => normalizeHelpItem(item, itemIndex));
  const title = normalizeString(category?.Title || category?.title || category?.Name || category?.name) || `GROUP ${index + 1}`;
  const subtitle = normalizeString(category?.Subtitle || category?.subtitle) || TEXTS.pendingCategory;
  const key = normalizeString(category?.Key || category?.key) || `group-${index + 1}`;
  const itemCount = Number(category?.ItemCount || category?.itemCount);

  return {
    key,
    title,
    subtitle,
    items,
    itemCount: Number.isFinite(itemCount) ? itemCount : items.length,
    accentIndex: index % 4
  };
}

function requestHelpApi(path, data) {
  const apiBaseUrl = avatar.getApiBaseUrl();
  const sessionId = auth.getSessionId();
  const url = avatar.joinApiUrl(path, apiBaseUrl);

  if (!apiBaseUrl) {
    return Promise.reject(new Error(TEXTS.missingApiBaseUrl));
  }

  if (!sessionId) {
    return Promise.reject(new Error(TEXTS.missingSession));
  }

  return new Promise((resolve, reject) => {
    wx.request({
      url,
      method: 'POST',
      timeout: REQUEST_TIMEOUT_MS,
      data: Object.assign({ sessionId }, data || {}),
      header: { 'content-type': 'application/json' },
      success: (res) => {
        const result = res.data;

        if (res.statusCode < 200 || res.statusCode >= 300) {
          reject(new Error(`${TEXTS.requestFailed} (${res.statusCode})`));
          return;
        }

        if (typeof result === 'string') {
          if (result.indexOf('<!DOCTYPE html') >= 0 || result.indexOf('<html') >= 0) {
            reject(new Error(TEXTS.htmlResponse));
            return;
          }

          reject(new Error(TEXTS.invalidResponse));
          return;
        }

        if (!result || typeof result !== 'object' || Array.isArray(result)) {
          reject(new Error(TEXTS.invalidResponse));
          return;
        }

        auth.touchActiveTime();
        resolve(result);
      },
      fail: reject
    });
  });
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  data: {
    texts: TEXTS,
    skeletonGroups: SKELETON_GROUPS,
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    isEntered: false,
    isLoading: false,
    hasLoaded: false,
    activeDownloadId: '',
    categoryCount: 0,
    resourceCount: 0,
    categories: []
  },

  onLoad() {
    this.syncNavLayout();
    saveLegacyPageUseLog('/TQM/home/Help.html');
    this.loadHelpResources();
  },

  onShow() {
    this.syncNavLayout();
  },

  onPullDownRefresh() {
    this.loadHelpResources();
  },

  onUnload() {
    this._disposed = true;
    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }
  },

  syncNavLayout() {
    const navLayout = getNavLayout();
    const nextData = {};
    const layoutKeys = [
      'topNavShellStyle',
      'topNavRowStyle',
      'topNavSideStyle',
      'topNavTitleWrapStyle',
      'topNavPlaceholderStyle'
    ];

    layoutKeys.forEach((key) => {
      if (navLayout[key] !== this.data[key]) {
        nextData[key] = navLayout[key];
      }
    });

    if (Object.keys(nextData).length > 0) {
      this.setData(nextData);
    }
  },

  triggerContentEnter() {
    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }

    this.setData({ isEntered: false });
    this._enterTimer = setTimeout(() => {
      this._enterTimer = null;
      this.setData({ isEntered: true });
    }, ENTER_DELAY_MS);
  },

  async loadHelpResources() {
    if (this.data.isLoading) {
      return;
    }

    this.setData({ isLoading: true });

    try {
      const result = await requestHelpApi(HELP_ENDPOINT);
      if (!result?.success) {
        this.handleRequestFailure(result, TEXTS.loadFailed);
        this.setData({
          categories: [],
          categoryCount: 0,
          resourceCount: 0,
          hasLoaded: true
        });
        return;
      }

      const list = Array.isArray(result?.data?.list) ? result.data.list : [];
      const categories = list.map((item, index) => normalizeHelpCategory(item, index));
      const categoryCount = Number(result?.data?.totalCount) || categories.length;
      const resourceCount = Number(result?.data?.resourceCount) || categories.reduce((sum, item) => sum + item.itemCount, 0);

      this.setData({
        categories,
        categoryCount,
        resourceCount,
        hasLoaded: true
      });
      this.triggerContentEnter();
    } catch (error) {
      this.setData({
        categories: [],
        categoryCount: 0,
        resourceCount: 0,
        hasLoaded: true
      });
      wx.showToast({
        title: error?.message || TEXTS.loadFailed,
        icon: 'none'
      });
      this.triggerContentEnter();
    } finally {
      this.setData({ isLoading: false });
      wx.stopPullDownRefresh();
    }
  },

  handleRequestFailure(result, fallbackMessage) {
    if (auth.isAuthFailure(result)) {
      auth.handleUnauthorized({ message: result.msg || '登录状态已失效，请重新登录', context: result.context, isCurrent: () => !this._disposed });
      return true;
    }


    wx.showToast({
      title: result?.msg || fallbackMessage,
      icon: 'none'
    });
    return true;
  },

  buildResourceUrl(resourcePath) {
    const normalizedPath = normalizeString(resourcePath);
    if (!normalizedPath) {
      return '';
    }

    const joinedUrl = avatar.joinApiUrl(normalizedPath, avatar.getApiBaseUrl());
    return encodeURI(joinedUrl);
  },

  openHelpResource(e) {
    const categoryIndex = Number(e.currentTarget.dataset.categoryIndex);
    const itemIndex = Number(e.currentTarget.dataset.itemIndex);
    const category = this.data.categories[categoryIndex];
    const item = category?.items?.[itemIndex];

    if (!item || !item.resourcePath) {
      wx.showToast({
        title: TEXTS.fileUnavailable,
        icon: 'none'
      });
      return;
    }

    if (item.fileType === 'image') {
      this.previewHelpImage(category, item);
      return;
    }

    this.downloadAndOpenResource(item);
  },

  previewHelpImage(category, item) {
    const current = this.buildResourceUrl(item.resourcePath);
    const urls = (category?.items || [])
      .filter((entry) => entry.fileType === 'image' && entry.resourcePath)
      .map((entry) => this.buildResourceUrl(entry.resourcePath))
      .filter(Boolean);

    if (!current) {
      wx.showToast({
        title: TEXTS.fileUnavailable,
        icon: 'none'
      });
      return;
    }

    wx.previewImage({
      current,
      urls: urls.indexOf(current) >= 0 ? urls : [current].concat(urls)
    });
  },

  downloadAndOpenResource(item) {
    const url = this.buildResourceUrl(item.resourcePath);

    if (!url) {
      wx.showToast({
        title: TEXTS.fileUnavailable,
        icon: 'none'
      });
      return;
    }

    if (this.data.activeDownloadId === item.id) {
      return;
    }

    this.setData({ activeDownloadId: item.id });
    wx.showLoading({
      title: TEXTS.downloadingShort,
      mask: true
    });

    downloads.downloadFile({
      isCurrent: () => !this._disposed,
      url,
      timeout: REQUEST_TIMEOUT_MS,
      success: (res) => {
        if (res.statusCode < 200 || res.statusCode >= 300 || !res.tempFilePath) {
          wx.showToast({
            title: `${TEXTS.openFailed} (${res.statusCode})`,
            icon: 'none'
          });
          return;
        }

        wx.openDocument({
          filePath: res.tempFilePath,
          showMenu: true,
          fileType: item.fileType === 'pdf' ? 'pdf' : undefined,
          fail: () => {
            wx.showToast({
              title: TEXTS.openFailed,
              icon: 'none'
            });
          }
        });
      },
      fail: (error) => {
        wx.showToast({
          title: error?.errMsg || TEXTS.openFailed,
          icon: 'none'
        });
      },
      complete: () => {
        wx.hideLoading();
        this.setData({ activeDownloadId: '' });
      }
    });
  },

  goBack() {
    const pages = getCurrentPages();
    if (Array.isArray(pages) && pages.length > 1) {
      wx.navigateBack({ delta: 1 });
      return;
    }

    wx.reLaunch({ url: '/pages/Home/Home' });
  }
}, {"title":"使用帮助","customNavigation":true}));
