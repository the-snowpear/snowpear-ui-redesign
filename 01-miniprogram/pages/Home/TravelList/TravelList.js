const auth = require('../../../utils/auth');
const cache = require('../../../utils/cache/index');
const avatar = require('../../../utils/avatar');
const REQUEST_TIMEOUT_MS = 15000;
const TRAVEL_ENDPOINT = '/api/HomeDashboard/GetTravelList';
const ENTER_DELAY_MS = 80;
const SKELETON_ROWS = [0, 1, 2];
const HOME_PAGE = '/pages/Home/Home';
const DISPATCH_DETAIL_PAGE = '/pages/Home/DispatchDetail/DispatchDetail';
const TRAVEL_PAGE_ROUTE = '/pages/Home/TravelList/TravelList';
const USED_LOG_PAGE = TRAVEL_PAGE_ROUTE;

const MODE_CONFIGS = {
  engineer: {
    key: 'engineer',
    pageTitle: '\u7ef4\u4fee\u5de5\u7a0b\u5e08',
    sectionTitle: '\u6b63\u5728\u7ef4\u4fee\u5de5\u7a0b\u5e08',
    countPrefix: '\u5171 ',
    countSuffix: ' \u6761\u5728\u9014\u7ef4\u4fee',
    summaryTitle: '\u5728\u9014\u7ef4\u4fee',
    personLabel: '\u5de5\u7a0b\u5e08',
    customerLabel: '\u7528\u6237',
    modelLabel: '\u8bbe\u5907',
    descriptionLabel: '故障',
    failureDateLabel: '故障日期',
    travelDateLabel: '出发日期',
    emptyTitle: '\u6682\u65e0\u5728\u9014\u7ef4\u4fee\u8bb0\u5f55',
    emptySubtitle: '\u5f53\u524d\u65e0\u6b63\u5728\u8fdb\u884c\u7684\u5728\u9014\u4efb\u52a1\uff0c\u8bf7\u7a0d\u540e\u4e0b\u62c9\u91cd\u65b0\u5237\u65b0\u83b7\u53d6\u6700\u65b0\u6570\u636e',
    accentStart: '#3B82F6',
    accentEnd: '#60A5FA',
    accentSoft: 'rgba(59, 130, 246, 0.12)',
    badgeBg: 'rgba(59, 130, 246, 0.16)',
    badgeColor: '#1D4ED8'
  },
  business: {
    key: 'business',
    pageTitle: '\u5de1\u8bbf\u4e1a\u52a1',
    sectionTitle: '\u6b63\u5728\u5de1\u8bbf\u4e1a\u52a1',
    countPrefix: '\u5171 ',
    countSuffix: ' \u6761\u5728\u9014\u5de1\u8bbf',
    summaryTitle: '\u5728\u9014\u5de1\u8bbf',
    personLabel: '\u4e1a\u52a1',
    customerLabel: '\u7528\u6237',
    modelLabel: '\u8bbe\u5907',
    descriptionLabel: '目的',
    failureDateLabel: '申请日期',
    travelDateLabel: '出发日期',
    emptyTitle: '\u6682\u65e0\u5728\u9014\u5de1\u8bbf\u8bb0\u5f55',
    emptySubtitle: '\u5f53\u524d\u65e0\u6b63\u5728\u8fdb\u884c\u7684\u5728\u9014\u4efb\u52a1\uff0c\u8bf7\u7a0d\u540e\u4e0b\u62c9\u91cd\u65b0\u5237\u65b0\u83b7\u53d6\u6700\u65b0\u6570\u636e',
    accentStart: '#10B981',
    accentEnd: '#34D399',
    accentSoft: 'rgba(16, 185, 129, 0.12)',
    badgeBg: 'rgba(16, 185, 129, 0.16)',
    badgeColor: '#047857'
  }
};

const TEXTS = {
  emptyValue: '--',
  missingApiBaseUrl: '\u672a\u914d\u7f6e\u670d\u52a1\u5730\u5740\uff0c\u8bf7\u68c0\u67e5\u767b\u5f55\u73af\u5883',
  missingSession: '\u767b\u5f55\u72b6\u6001\u5df2\u5931\u6548\uff0c\u8bf7\u91cd\u65b0\u767b\u5f55',
  invalidResponse: '\u670d\u52a1\u8fd4\u56de\u683c\u5f0f\u4e0d\u6b63\u786e',
  htmlResponse: '\u670d\u52a1\u7aef\u8fd4\u56de\u4e86\u9519\u8bef\u9875\u9762',
  requestFailed: '\u8bf7\u6c42\u5931\u8d25',
  loadFailed: '\u52a0\u8f7d\u5b9e\u65f6\u51fa\u5dee\u5217\u8868\u5931\u8d25',
  bindRequired: '\u8bf7\u5148\u7ed1\u5b9a\u5458\u5de5\u8d26\u53f7',
  employeeIneligible: '\u5f53\u524d\u8d26\u53f7\u4e0d\u5177\u5907\u7cfb\u7edf\u8bbf\u95ee\u8d44\u683c',
  refNoLabel: 'RefNo'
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
    const windowInfo = typeof wx.getWindowInfo === 'function'
      ? wx.getWindowInfo()
      : null;
    const appBaseInfo = typeof wx.getAppBaseInfo === 'function'
      ? wx.getAppBaseInfo()
      : null;
    const screenWidth = Number(
      (windowInfo && windowInfo.windowWidth)
      || (windowInfo && windowInfo.screenWidth)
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

function normalizeCategory(value) {
  return String(value || '').trim().toLowerCase() === 'business' ? 'business' : 'engineer';
}

function buildAreaText(item) {
  const areaParts = [
    normalizeString(item.Area || item.area),
    normalizeString(item.Region || item.region),
    normalizeString(item.BU || item.bu)
  ].filter(Boolean);

  return formatFieldValue(areaParts.join(' / '));
}

function normalizeTravelItem(item, index, modeConfig, canAnimate) {
  // 跳转必须用原始 RefNo：展示态的空值占位符 '--' 不能带进详情页参数
  const rawRefNo = normalizeString(item.RefNo || item.refNo);
  const rawBu = normalizeString(item.BU || item.bu);
  const requesterBy = formatFieldValue(item.RequesterBy || item.requesterBy);
  const photoFile = normalizeString(item.PhotoFile || item.photoFile);
  const avatarUrl = photoFile ? avatar.normalizeAvatarUrl(photoFile) : '';
  const apparatusModel = normalizeString(item.ApparatusModel || item.apparatusModel);
  const depthIndex = index % 3;
  return {
    id: rawRefNo || `travel-${index + 1}`,
    badgeText: String(index + 1).padStart(2, '0'),
    rawRefNo,
    refNo: formatFieldValue(rawRefNo),
    depthIndex,
    animationDelay: 120 + index * 84 + depthIndex * 28,
    canAnimate: canAnimate !== false,
    requesterBy,
    // 无档案头像时保留姓名首字，不使用头像工具的默认占位图。
    avatarUrl: avatarUrl === avatar.DEFAULT_AVATAR ? '' : avatarUrl,
    requesterInitial: requesterBy === TEXTS.emptyValue ? '?' : requesterBy.slice(0, 1),
    customerName: formatFieldValue(item.CustomerName || item.customerName),
    // 机型拆成"名称 + 类型胶囊"两段展示，与未到达派工卡一致
    deviceName: formatFieldValue(apparatusModel),
    deviceType: formatFieldValue(rawBu),
    troubleDescription: formatFieldValue(item.TroubleDescription || item.troubleDescription),
    failureDateText: formatFieldValue(item.FailureDateText || item.failureDateText),
    travelDateText: formatFieldValue(item.TravelDateText || item.travelDateText),
    areaText: buildAreaText(item),
    accentStyle: `background: linear-gradient(180deg, ${modeConfig.accentStart} 0%, ${modeConfig.accentEnd} 100%);`,
    pillStyle: `background:${modeConfig.badgeBg};color:${modeConfig.badgeColor};`,
    glowStyle: `background:${modeConfig.accentSoft};`
  };
}

function requestTravelApi(path, data) {
  const contextToken = cache.captureContext();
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
        if (!cache.isCurrent(contextToken)) {
          const error = new Error('请求上下文已失效');
          error.discarded = true;
          reject(error);
          return;
        }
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

        // 只有成功响应才续期会话，避免失败的日志请求掩盖会话失效。
        if (!result || result.success !== false) {
          auth.touchActiveTime();
        }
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
    modeKey: 'engineer',
    modeConfig: MODE_CONFIGS.engineer,
    skeletonRows: SKELETON_ROWS,
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    isEntered: false,
    authState: 'checking',
    authMessage: '',
    isLoading: false,
    hasLoaded: false,
    travelCount: 0,
    travelItems: []
  },

  onLoad(options) {
    this._authQuery = options || {};
    this._pageVisible = true;
    this.setMode(normalizeCategory(options && options.category));
    this.syncNavLayout();
    return this.ensureTravelReady();
  },

  onShow() {
    this._pageVisible = true;
    const refresh = !!this._hasShown;
    this._hasShown = true;
    return this.ensureTravelReady({ refresh });
  },

  onHide() { this._pageVisible = false; },

  ensureTravelReady(options = {}) {
    const foreground = auth.getForegroundVersion();
    if (this._travelEntryTask && this._travelEntryForeground === foreground) return this._travelEntryTask;
    this._travelEntryForeground = foreground;
    const attempt = this._travelEntryAttempt = (this._travelEntryAttempt || 0) + 1;
    const isCurrent = () => !this._disposed && this._pageVisible && attempt === this._travelEntryAttempt;
    const task = (async () => {
      if (!(await auth.ensureAuthorizedPage({
        route: TRAVEL_PAGE_ROUTE,
        query: this._authQuery,
        force: !!options.force,
        isCurrent,
        onStateChange: state => {
          if (isCurrent() && (state.status !== 'checking' || !this._travelInitialized)) {
            this.setData({ authState: state.status, authMessage: state.msg || '' });
          }
        }
      })) || !isCurrent()) return false;
      if (this._travelInitialized && !auth.isCurrentSession(this._travelSessionContext)) {
        return auth.resumeAfterLogin(auth.buildReturnUrl(TRAVEL_PAGE_ROUTE, this._authQuery), { isCurrent });
      }
      this.syncNavLayout();
      if (!this._travelInitialized) {
        this._travelInitialized = true;
        this._travelSessionContext = auth.captureSessionContext();
        this.saveUsedLog();
        this.loadTravelList();
      } else if (options.refresh) {
        // 返回详情后静默刷新，不重放入场动画或重置滚动位置。
        this.loadTravelList({ silent: true });
      }
      return true;
    })().finally(() => { if (this._travelEntryTask === task) this._travelEntryTask = null; });
    this._travelEntryTask = task;
    return task;
  },

  retryAuth() {
    return this.ensureTravelReady({ force: true, refresh: true });
  },

  onPullDownRefresh() {
    return this.ensureTravelReady({ force: true, refresh: true }).finally(() => wx.stopPullDownRefresh());
  },

  /**
   * 对齐旧页 Uselog -> SaveUsedlog -> UsedlogTable；日志失败不影响只读列表。
   */
  saveUsedLog() {
    const device = {
      platform: 'miniprogram',
      width: '',
      height: '',
      mobile: '',
      phone: '',
      os: '',
      tablet: ''
    };

    try {
      const info = typeof wx.getSystemInfoSync === 'function' ? wx.getSystemInfoSync() : {};
      const brand = normalizeString(info.brand);
      const model = normalizeString(info.model);
      const system = normalizeString(info.system);
      device.platform = normalizeString(info.platform) || 'miniprogram';
      device.width = info.screenWidth != null ? String(info.screenWidth) : '';
      device.height = info.screenHeight != null ? String(info.screenHeight) : '';
      device.mobile = [brand, model].filter(Boolean).join(' ') || model || brand;
      device.phone = model;
      device.os = system;
      // 小程序没有与旧 MobileDetect.tablet() 完全对应的可靠值，保持为空。
    } catch (error) {
      // 设备信息读取失败仍尝试写入访问日志。
    }

    requestTravelApi('/api/Document/SaveUsedlog', {
      page: USED_LOG_PAGE,
      platform: device.platform,
      width: device.width,
      height: device.height,
      mobile: device.mobile,
      phone: device.phone,
      os: device.os,
      tablet: device.tablet
    }).then((result) => {
      if (result && result.resultType === 'session_invalid') {
        auth.handleUnauthorized({
          route: TRAVEL_PAGE_ROUTE,
          message: result.msg || TEXTS.missingSession
        });
      } else if (result && result.resultType === 'employee_ineligible') {
        auth.handleUnauthorized({
          route: TRAVEL_PAGE_ROUTE,
          message: result.msg || TEXTS.employeeIneligible
        });
      }
    }).catch(() => {
      // 使用日志失败不应阻断实时出差列表。
    });
  },

  onUnload() {
    this._disposed = true;
    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }
  },

  setMode(category) {
    const modeKey = normalizeCategory(category);
    const modeConfig = MODE_CONFIGS[modeKey] || MODE_CONFIGS.engineer;
    this._modeKey = modeKey;
    this._modeConfig = modeConfig;
    this.setData({
      modeKey,
      modeConfig
    });
  },

  onCardTap(event) {
    const index = Number(event.currentTarget.dataset.index);
    const item = this.data.travelItems[index];
    if (!item || !item.rawRefNo) {
      return;
    }

    wx.navigateTo({
      url: `${DISPATCH_DETAIL_PAGE}?refNo=${encodeURIComponent(item.rawRefNo)}`
    });
  },
  onAvatarError(event) {
    if (this._disposed) return;
    const index = Number(event.currentTarget.dataset.index);
    const item = this.data.travelItems[index];
    if (!item || item.avatarUrl !== event.currentTarget.dataset.src) {
      return;
    }

    // 仅回退当前图片，避免刷新前旧图片的失败事件清掉新头像。
    this.setData({ ['travelItems[' + index + '].avatarUrl']: '' });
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

  async loadTravelList(options) {
    const silent = !!(options && options.silent);
    const viewToken = cache.captureContext();
    const isCurrent = () => !this._disposed && cache.isCurrent(viewToken);

    if (this.data.isLoading) {
      wx.stopPullDownRefresh();
      return;
    }

    this.setData({ isLoading: true });

    try {
      const result = await requestTravelApi(TRAVEL_ENDPOINT, { category: this._modeKey || 'engineer' });
      if (!isCurrent()) return;
      if (!result || result.success === false) {
        this.handleRequestFailure(result, TEXTS.loadFailed, silent);
        // 静默刷新失败时保留当前列表，避免返回页面后内容被清空
        if (!silent) {
          this.setData({
            travelItems: [],
            travelCount: 0,
            hasLoaded: true
          });
          this.triggerContentEnter();
        }
        return;
      }

      const list = Array.isArray(result && result.data && result.data.list) ? result.data.list : [];
      const modeConfig = this._modeConfig || MODE_CONFIGS.engineer;
      const travelItems = await Promise.all(list.map(async (item, index) => {
        const card = normalizeTravelItem(item, index, modeConfig, !silent);
        if (card.avatarUrl) {
          // 共用头像文件池；下载失败仍保留远程地址，完成后由下方视图凭据检查决定是否提交。
          card.avatarUrl = await avatar.resolveAvatarUrl(card.avatarUrl) || card.avatarUrl;
        }
        return card;
      }));
      const travelCount = Number(result && result.data && result.data.totalCount) || travelItems.length;

      if (!isCurrent()) return;
      this.setData({
        travelItems,
        travelCount,
        hasLoaded: true
      });
      if (!silent) {
        this.triggerContentEnter();
      }
    } catch (error) {
      if (!isCurrent() || error.discarded) return;
      if (error && error.message === TEXTS.missingSession) {
        auth.handleUnauthorized({
          route: TRAVEL_PAGE_ROUTE,
          message: TEXTS.missingSession
        });
        return;
      }

      if (silent) {
        return;
      }

      this.setData({
        travelItems: [],
        travelCount: 0,
        hasLoaded: true
      });
      wx.showToast({
        title: (error && error.message) || TEXTS.loadFailed,
        icon: 'none'
      });
      this.triggerContentEnter();
    } finally {
      if (isCurrent()) {
        this.setData({ isLoading: false });
        wx.stopPullDownRefresh();
      }
    }
  },

  // silent 只压制通用失败提示；会话失效与未绑定必须照常处理，否则静默刷新会吞掉登录态问题
  handleRequestFailure(result, fallbackMessage, silent) {
    if (auth.isAuthFailure(result)) {
      auth.handleUnauthorized({
        route: TRAVEL_PAGE_ROUTE,
        message: result.msg || TEXTS.missingSession,
        context: result.context,
        isCurrent: () => !this._disposed
      });
      return true;
    }

    if (result && result.resultType === 'employee_ineligible') {
      auth.handleUnauthorized({
        route: TRAVEL_PAGE_ROUTE,
        message: result.msg || TEXTS.employeeIneligible
      });
      return true;
    }

    if (!silent) {
      wx.showToast({
        title: (result && result.msg) || fallbackMessage,
        icon: 'none'
      });
    }
    return true;
  },

  goBack() {
    const pages = getCurrentPages();
    if (Array.isArray(pages) && pages.length > 1) {
      wx.navigateBack({ delta: 1 });
      return;
    }

    wx.reLaunch({ url: HOME_PAGE });
  }
}, {"title":"实时出差","customNavigation":true}));
