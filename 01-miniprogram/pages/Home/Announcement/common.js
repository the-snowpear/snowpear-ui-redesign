const downloads = require('../../../utils/cache/downloads');
const cache = require('../../../utils/cache/index');
const auth = require('../../../utils/auth');
const avatar = require('../../../utils/avatar');

const REQUEST_TIMEOUT_MS = 15000;

const ENDPOINTS = {
  list: '/api/HomeAnnouncement/GetAnnouncementList',
  options: '/api/HomeAnnouncement/GetAnnouncementOptions',
  detail: '/api/HomeAnnouncement/GetAnnouncementDetail',
  create: '/api/HomeAnnouncement/CreateAnnouncement',
  markRead: '/api/HomeAnnouncement/MarkAnnouncementRead',
  upload: '/api/HomeAnnouncement/UploadAnnouncementAttachment'
};

function normalizeString(value) {
  return value === undefined || value === null ? '' : String(value).trim();
}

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
    const windowInfo = typeof wx.getWindowInfo === 'function'
      ? wx.getWindowInfo()
      : null;
    const appBaseInfo = typeof wx.getAppBaseInfo === 'function'
      ? wx.getAppBaseInfo()
      : null;
    const screenWidth = Number(
      (windowInfo && (windowInfo.windowWidth || windowInfo.screenWidth))
    ) || 375;
    const statusBarHeight = Number(
      (windowInfo && windowInfo.statusBarHeight)
      || (appBaseInfo && appBaseInfo.statusBarHeight)
    ) || fallback.statusBarHeight;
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
    return {
      topNavShellStyle: `padding-top:${fallback.statusBarHeight}px;height:${navBarHeight}px;`,
      topNavRowStyle: `height:${fallback.gap * 2 + fallback.capsuleHeight}px;padding:${fallback.gap}px ${fallback.sideInset}px;`,
      topNavSideStyle: `width:${fallback.capsuleWidth}px;height:${fallback.capsuleHeight}px;`,
      topNavTitleWrapStyle: `height:${fallback.capsuleHeight}px;`,
      topNavPlaceholderStyle: `height:${navBarHeight}px;`
    };
  }
}

function request(path, data, method = 'POST') {
  const contextToken = cache.captureContext();
  const sessionContext = auth.captureSessionContext();
  const apiBaseUrl = avatar.getApiBaseUrl();
  const sessionId = auth.getSessionId();
  const url = avatar.joinApiUrl(path, apiBaseUrl);

  if (!apiBaseUrl) {
    return Promise.reject(new Error('未配置服务地址，请检查登录环境'));
  }
  if (!sessionId) {
    auth.handleUnauthorized({ context: sessionContext });
    return Promise.reject(Object.assign(new Error('登录状态已失效，请重新登录'), { discarded: true }));
  }

  return new Promise((resolve, reject) => {
    wx.request({
      url,
      method,
      timeout: REQUEST_TIMEOUT_MS,
      data: Object.assign({ sessionId }, data || {}),
      header: { 'content-type': 'application/json' },
      success: (res) => {
        if (!cache.isCurrent(contextToken)) {
          const error = new Error('请求上下文已失效');
          error.discarded = true;
          reject(error);
          return;
        }
        let result = res.data;
        if (res.statusCode === 401 || auth.isAuthFailure(result)) {
          auth.handleUnauthorized({ context: sessionContext, message: getResultMessage(result, '登录状态已失效，请重新登录') });
          reject(Object.assign(new Error('登录状态已失效，请重新登录'), { discarded: true }));
          return;
        }
        if (res.statusCode < 200 || res.statusCode >= 300) {
          reject(new Error(`请求失败（${res.statusCode}）`));
          return;
        }
        if (typeof result === 'string') {
          try {
            result = JSON.parse(result);
          } catch (error) {
            reject(new Error('服务返回格式不正确'));
            return;
          }
        }
        if (!result || typeof result !== 'object' || Array.isArray(result)) {
          reject(new Error('服务返回格式不正确'));
          return;
        }
        if (auth.isAuthFailure(result)) {
          auth.handleUnauthorized({ context: sessionContext, message: getResultMessage(result, '登录状态已失效，请重新登录') });
          reject(Object.assign(new Error('登录状态已失效，请重新登录'), { discarded: true }));
          return;
        }
        auth.touchActiveTime();
        resolve(result);
      },
      fail: (error) => reject(cache.isCurrent(contextToken)
        ? error : Object.assign(new Error('请求上下文已失效'), { discarded: true }))
    });
  });
}

function getResultMessage(result, fallback) {
  return normalizeString(result && (result.message || result.msg)) || fallback;
}

function isTrue(value) {
  return value === true || value === 1 || value === '1'
    || normalizeString(value).toLowerCase() === 'true';
}

function joinResourceUrl(path) {
  const normalized = normalizeString(path);
  if (!normalized) return '';
  return avatar.joinApiUrl(normalized, avatar.getApiBaseUrl());
}

function openAttachment(item, options = {}) {
  const fileName = normalizeString(item && (item.fileName || item.FileName));
  const resourcePath = normalizeString(
    item && (item.resourcePath || item.ResourcePath || item.location || item.Location)
  );
  const url = joinResourceUrl(resourcePath);
  if (!url) {
    wx.showToast({ title: '附件地址为空', icon: 'none' });
    return;
  }

  if (/\.(jpg|jpeg|png|gif|bmp|webp)(?:\?|#|$)/i.test(fileName || url)) {
    wx.previewImage({ current: url, urls: [url] });
    return;
  }

  wx.showLoading({ title: '打开中…' });
  downloads.downloadFile({
    isCurrent: options.isCurrent,
    url,
    success: (res) => {
      wx.hideLoading();
      if (res.statusCode === 200) {
        wx.openDocument({ filePath: res.tempFilePath, showMenu: true });
        return;
      }
      wx.showToast({ title: '附件下载失败', icon: 'none' });
    },
    fail: () => {
      wx.hideLoading();
      wx.showToast({ title: '附件下载失败', icon: 'none' });
    }
  });
}

module.exports = {
  ENDPOINTS,
  REQUEST_TIMEOUT_MS,
  auth,
  avatar,
  normalizeString,
  getNavLayout,
  request,
  getResultMessage,
  isTrue,
  joinResourceUrl,
  openAttachment
};
