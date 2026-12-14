const auth = require('../../../utils/auth');
const cache = require('../../../utils/cache/index');
const avatar = require('../../../utils/avatar');

const REQUEST_TIMEOUT_MS = 15000;
const DEFAULT_EMPTY_TEXT = '--';
const WINDOW_INFO_FALLBACK = {
  windowWidth: 375,
  screenWidth: 375,
  statusBarHeight: 20
};

function getWindowMetrics() {
  try {
    const windowInfo = typeof wx.getWindowInfo === 'function'
      ? wx.getWindowInfo()
      : null;
    const deviceInfo = typeof wx.getDeviceInfo === 'function'
      ? wx.getDeviceInfo()
      : null;
    const appBaseInfo = typeof wx.getAppBaseInfo === 'function'
      ? wx.getAppBaseInfo()
      : null;
    const screenWidth = Number(
      (windowInfo && windowInfo.screenWidth) ||
      (deviceInfo && deviceInfo.screenWidth) ||
      (windowInfo && windowInfo.windowWidth)
    ) || WINDOW_INFO_FALLBACK.screenWidth;
    const windowWidth = Number(
      (windowInfo && windowInfo.windowWidth) ||
      screenWidth
    ) || WINDOW_INFO_FALLBACK.windowWidth;
    const statusBarHeight = Number(
      (windowInfo && windowInfo.statusBarHeight) ||
      (appBaseInfo && appBaseInfo.statusBarHeight)
    ) || WINDOW_INFO_FALLBACK.statusBarHeight;

    return {
      screenWidth,
      windowWidth,
      statusBarHeight
    };
  } catch (error) {
    return {
      screenWidth: WINDOW_INFO_FALLBACK.screenWidth,
      windowWidth: WINDOW_INFO_FALLBACK.windowWidth,
      statusBarHeight: WINDOW_INFO_FALLBACK.statusBarHeight
    };
  }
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
    const windowMetrics = getWindowMetrics();
    const screenWidth = Number(windowMetrics.screenWidth) || WINDOW_INFO_FALLBACK.screenWidth;
    const statusBarHeight = Number(windowMetrics.statusBarHeight) || fallback.statusBarHeight;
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

function decodeRouteValue(value) {
  let normalized = normalizeString(value);
  if (!normalized) {
    return '';
  }

  for (let index = 0; index < 3; index += 1) {
    if (!/%[0-9A-Fa-f]{2}/.test(normalized)) {
      break;
    }

    try {
      const decoded = decodeURIComponent(normalized);
      if (decoded === normalized) {
        break;
      }
      normalized = normalizeString(decoded);
    } catch (error) {
      break;
    }
  }

  return normalized;
}

function formatFieldValue(value, fallback = DEFAULT_EMPTY_TEXT) {
  const normalized = normalizeString(value);
  return normalized || fallback;
}

function requestQuickApplyApi(path, data) {
  const token = cache.captureContext();
  const apiBaseUrl = avatar.getApiBaseUrl();
  const sessionId = auth.getSessionId();
  const url = avatar.joinApiUrl(path, apiBaseUrl);

  if (!apiBaseUrl) {
    return Promise.reject(new Error('\u672a\u914d\u7f6e\u670d\u52a1\u5730\u5740\uff0c\u8bf7\u68c0\u67e5\u767b\u5f55\u73af\u5883'));
  }

  if (!sessionId) {
    return Promise.reject(new Error('\u767b\u5f55\u72b6\u6001\u5df2\u5931\u6548\uff0c\u8bf7\u91cd\u65b0\u767b\u5f55'));
  }

  return new Promise((resolve, reject) => {
    wx.request({
      url,
      method: 'POST',
      timeout: REQUEST_TIMEOUT_MS,
      data: Object.assign({ sessionId }, data || {}),
      header: { 'content-type': 'application/json' },
      success: (res) => {
        if (!cache.isCurrent(token)) {
          const error = new Error('请求上下文已失效');
          error.discarded = true;
          reject(error);
          return;
        }
        const result = res.data;

        if (res.statusCode < 200 || res.statusCode >= 300) {
          reject(new Error(`\u8bf7\u6c42\u5931\u8d25 (${res.statusCode})`));
          return;
        }

        if (typeof result === 'string') {
          if (result.indexOf('<!DOCTYPE html') >= 0 || result.indexOf('<html') >= 0) {
            reject(new Error('\u670d\u52a1\u7aef\u8fd4\u56de\u4e86\u9519\u8bef\u9875\u9762'));
            return;
          }

          reject(new Error('\u670d\u52a1\u8fd4\u56de\u683c\u5f0f\u4e0d\u6b63\u786e'));
          return;
        }

        if (!result || typeof result !== 'object' || Array.isArray(result)) {
          reject(new Error('\u670d\u52a1\u8fd4\u56de\u683c\u5f0f\u4e0d\u6b63\u786e'));
          return;
        }

        auth.touchActiveTime();
        resolve(result);
      },
      fail: reject
    });
  });
}

module.exports = {
  DEFAULT_EMPTY_TEXT,
  decodeRouteValue,
  formatFieldValue,
  getNavLayout,
  getWindowMetrics,
  normalizeString,
  requestQuickApplyApi
};
