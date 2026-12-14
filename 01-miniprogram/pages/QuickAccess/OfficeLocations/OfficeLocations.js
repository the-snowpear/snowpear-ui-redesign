const auth = require('../../../utils/auth');
const avatar = require('../../../utils/avatar');
const { saveLegacyPageUseLog } = require('../used-log');
const REQUEST_TIMEOUT_MS = 15000;
const OFFICE_ENDPOINT = '/api/QuickApply/GetOfficeLocations';
const ENTER_DELAY_MS = 80;
const SKELETON_ROWS = [0, 1, 2];
// 骨架屏里的 6 个邮编格
const SKELETON_POSTCODE_BOXES = [0, 1, 2, 3, 4, 5];
// 城市邮票：按办事处名称中的城市关键字匹配图案（images/office-stamp-*.svg）与配色（WXSS .office-stamp-inner.is-*），未匹配时用通用楼宇图案
const CITY_STAMPS = [
  { keyword: '北京', key: 'beijing' },
  { keyword: '上海', key: 'shanghai' },
  { keyword: '成都', key: 'chengdu' },
  { keyword: '广州', key: 'guangzhou' },
  { keyword: '沈阳', key: 'shenyang' },
  { keyword: '武汉', key: 'wuhan' },
  { keyword: '西安', key: 'xian' },
  { keyword: '哈尔滨', key: 'harbin' }
];
const DEFAULT_STAMP_KEY = 'default';

const TEXTS = {
  pageTitle: '\u529e\u4e8b\u5904',
  sectionTitle: '\u529e\u4e8b\u5904\u5730\u5740',
  countPrefix: '\u5171 ',
  countSuffix: ' \u4e2a\u529e\u4e8b\u5904',
  officeType: '\u529e\u4e8b\u5904',
  managerLabel: '\u7ecf\u7406',
  telephoneLabel: '\u7535\u8bdd',
  otherNoLabel: '\u514d\u8d39',
  faxLabel: '\u4f20\u771f',
  postcodeLabel: '\u90ae\u7f16',
  addressLabel: '\u5730\u5740',
  emptyValue: '--',
  missingApiBaseUrl: '\u672a\u914d\u7f6e\u670d\u52a1\u5730\u5740\uff0c\u8bf7\u68c0\u67e5\u767b\u5f55\u73af\u5883',
  missingSession: '\u767b\u5f55\u72b6\u6001\u5df2\u5931\u6548\uff0c\u8bf7\u91cd\u65b0\u767b\u5f55',
  invalidResponse: '\u670d\u52a1\u8fd4\u56de\u683c\u5f0f\u4e0d\u6b63\u786e',
  htmlResponse: '\u670d\u52a1\u7aef\u8fd4\u56de\u4e86\u9519\u8bef\u9875\u9762',
  requestFailed: '\u8bf7\u6c42\u5931\u8d25',
  loadFailed: '\u52a0\u8f7d\u529e\u4e8b\u5904\u5217\u8868\u5931\u8d25',
  emptyTitle: '\u6682\u65e0\u529e\u4e8b\u5904\u4fe1\u606f',
  emptySubtitle: '\u8bf7\u7a0d\u540e\u4e0b\u62c9\u91cd\u65b0\u52a0\u8f7d',
  bindRequired: '\u8bf7\u5148\u7ed1\u5b9a\u5458\u5de5\u8d26\u53f7'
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

function formatFieldValue(value) {
  const normalized = normalizeString(value);
  return normalized || TEXTS.emptyValue;
}

function getStampKey(unitName) {
  const matched = CITY_STAMPS.find((item) => unitName.indexOf(item.keyword) >= 0);
  return matched ? matched.key : DEFAULT_STAMP_KEY;
}

// 邮编为 6 位数字时拆成逐格显示的数字，其余（含「--」）按原文显示
function getPostcodeDigits(postcode) {
  return /^\d{6}$/.test(postcode)
    ? postcode.split('').map((value, index) => ({ key: `d${index}`, value }))
    : [];
}

function normalizeOffice(item, index) {
  const badgeSeed = normalizeString(item.IndexNo || item.indexNo || item.ID || item.id);
  const badgeText = badgeSeed || String(index + 1).padStart(2, '0');
  const unitName = formatFieldValue(item.UnitName || item.unitName);
  const postcode = formatFieldValue(item.Postcode || item.postcode);

  return {
    id: normalizeString(item.ID || item.id || badgeText),
    badgeText,
    unitName,
    stampKey: getStampKey(unitName),
    manager: formatFieldValue(item.Manager || item.manager),
    telephone: formatFieldValue(item.Telephone || item.telephone),
    otherNo: formatFieldValue(item.OtherNo || item.otherNo),
    fax: formatFieldValue(item.Fax || item.fax),
    postcode,
    postcodeDigits: getPostcodeDigits(postcode),
    address: formatFieldValue(item.Address || item.address)
  };
}

function requestOfficeApi(path, data) {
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
    skeletonRows: SKELETON_ROWS,
    skeletonPostcodeBoxes: SKELETON_POSTCODE_BOXES,
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    isEntered: false,
    isLoading: false,
    hasLoaded: false,
    officeCount: 0,
    offices: []
  },

  onLoad() {
    this.syncNavLayout();
    saveLegacyPageUseLog('/TQM/home/DiligentiaOfficeAddress.html');
    this.loadOfficeLocations();
  },

  onShow() {
    this.syncNavLayout();
  },

  onPullDownRefresh() {
    this.loadOfficeLocations();
  },

  onUnload() {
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

  async loadOfficeLocations() {
    if (this.data.isLoading) {
      return;
    }

    this.setData({ isLoading: true });

    try {
      const result = await requestOfficeApi(OFFICE_ENDPOINT);
      if (!result?.success) {
        this.handleRequestFailure(result, TEXTS.loadFailed);
        this.setData({
          offices: [],
          officeCount: 0,
          hasLoaded: true
        });
        // 业务失败同样触发进入动画，否则首次加载失败时内容区一直透明，看不到加载失败的空信封提示
        this.triggerContentEnter();
        return;
      }

      const list = Array.isArray(result?.data?.list) ? result.data.list : [];
      const offices = list.map((item, index) => normalizeOffice(item, index));
      const officeCount = Number(result?.data?.totalCount) || offices.length;

      this.setData({
        offices,
        officeCount,
        hasLoaded: true
      });
      this.triggerContentEnter();
    } catch (error) {
      this.setData({
        offices: [],
        officeCount: 0,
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

  goBack() {
    const pages = getCurrentPages();
    if (Array.isArray(pages) && pages.length > 1) {
      wx.navigateBack({ delta: 1 });
      return;
    }

    wx.reLaunch({ url: '/pages/Home/Home' });
  }
}, {"title":"办事处","customNavigation":true}));
