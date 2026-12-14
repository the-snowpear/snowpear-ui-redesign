const auth = require('../../../../utils/auth');
const avatar = require('../../../../utils/avatar');
const {
  formatFieldValue,
  getNavLayout,
  getWindowMetrics,
  normalizeString,
  requestQuickApplyApi
} = require('../common');

const DETAIL_ENDPOINT = '/api/QuickApply/GetEmployeeDirectoryProfile';
const PROFILE_LOADING_MIN_DURATION = 520;
const PROFILE_LOADING_EXIT_DURATION = 340;
const CONTENT_ENTER_TRIGGER_DELAY = 90;
const LOADER_ROWS = [0, 1, 2, 3, 4];
const PANEL_WIDTH_FALLBACK = 375;

const ACCOUNT_SCHEMA = [
  { label: '\u767b\u5f55\u540d', key: 'login' },
  { label: '\u6240\u5728\u5730\u533a', key: 'area' },
  { label: '\u4e1a\u52a1\u5206\u7c7b', key: 'businessType' },
  { label: '\u804c\u52a1', key: 'positionTitle' },
  { label: '\u8d1f\u8d23\u533a\u57df', key: 'dutyArea' },
  { label: '\u8d1f\u8d23\u7701\u4efd', key: 'dutyRegion' },
  { label: '\u5de5\u4f5c\u7535\u8bdd', key: 'workPhone' },
  { label: '\u5728\u804c\u72b6\u6001', key: 'employmentStatus' },
  { label: '\u5165\u804c\u65f6\u95f4', key: 'entryDate' },
  { label: '\u8f6c\u6b63\u65f6\u95f4', key: 'regularDate' },
  { label: '\u5de5\u4f5c Email', key: 'workEmail' }
];

const PERSONAL_SCHEMA = [
  { label: '\u6027\u522b', key: 'gender' },
  { label: '\u751f\u65e5', key: 'birthday' },
  { label: '\u6c11\u65cf', key: 'nation' },
  { label: '\u653f\u6cbb\u9762\u8c8c', key: 'politicalStatus' },
  { label: '\u8eab\u4efd\u8bc1\u53f7\u7801', key: 'idCardNo' },
  { label: '\u4e2a\u4eba Email', key: 'personalEmail' },
  { label: '\u5a5a\u59fb\u72b6\u6001', key: 'maritalStatus' },
  { label: '\u4e2a\u4eba\u7535\u8bdd', key: 'personalPhone' },
  { label: '\u6237\u53e3\u6240\u5728\u5730', key: 'hukouLocation' },
  { label: '\u5b66\u5386', key: 'education' },
  { label: '\u5916\u8bed', key: 'foreignLanguage' },
  { label: '\u7d27\u6025\u8054\u7cfb\u4eba', key: 'emergencyContact' },
  { label: '\u8054\u7cfb\u4eba\u5173\u7cfb', key: 'emergencyRelation' },
  { label: '\u8054\u7cfb\u4eba\u7535\u8bdd', key: 'emergencyPhone' },
  { label: '\u5bb6\u5ead\u4f4f\u5740', key: 'homeAddress' }
];

const TEXTS = {
  pageTitle: '\u5458\u5de5\u8be6\u60c5',
  accountTab: '\u8d26\u6237\u4fe1\u606f',
  personalTab: '\u4e2a\u4eba\u4fe1\u606f',
  accountPanelTitle: 'ACCOUNT PROFILE',
  personalPanelTitle: 'PERSONAL PROFILE',
  loadingKicker: 'SYNCING PROFILE',
  bindRequired: '\u8bf7\u5148\u7ed1\u5b9a\u5458\u5de5\u8d26\u53f7',
  loadFailed: '\u52a0\u8f7d\u5458\u5de5\u8be6\u60c5\u5931\u8d25',
  invalidLogin: '\u7f3a\u5c11\u5458\u5de5\u6807\u8bc6',
  emptyValue: '--',
  backTop: 'TOP \u8fd4\u56de\u9876\u90e8'
};

function makeItems(schema, source) {
  return schema.map((item) => ({
    label: item.label,
    value: formatFieldValue(source && source[item.key])
  }));
}

function getPanelWidthFallback() {
  const windowMetrics = getWindowMetrics();
  return Number(windowMetrics.windowWidth) || PANEL_WIDTH_FALLBACK;
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../../utils/page-auth');

Page(withPageAuth({
  data: {
    texts: TEXTS,
    loaderRows: LOADER_ROWS,
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    activeTab: 'account',
    isEntered: false,
    slideProgress: 0,
    snapDuration: 520,
    isSwiping: false,
    pageStyle: '',
    showBackTop: false,
    currentScrollTop: 0,
    isBackTopAnimating: false,
    showProfileLoader: true,
    profileLoaderLeaving: false,
    hasLoaded: false,
    isLoading: false,
    avatarUrl: avatar.DEFAULT_AVATAR,
    displayName: TEXTS.emptyValue,
    displayLogin: TEXTS.emptyValue,
    displayDepartment: TEXTS.emptyValue,
    displayArea: '',
    accountItems: makeItems(ACCOUNT_SCHEMA),
    personalItems: makeItems(PERSONAL_SCHEMA)
  },

  onLoad(options) {
    this._targetLogin = normalizeString(options && options.login);
    this.syncNavLayout();

    if (!this._targetLogin) {
      wx.showToast({
        title: TEXTS.invalidLogin,
        icon: 'none'
      });
      setTimeout(() => {
        this.goBack();
      }, 400);
      return;
    }

    this.loadDirectoryDetail();
  },

  onShow() {
    this.syncNavLayout();
  },

  onReady() {
    this._pageReady = true;
    this.initPanelMetrics();

    if (this._pendingContentEnter) {
      this._pendingContentEnter = false;
      this.triggerContentEnter();
      return;
    }

    if (!this.data.showProfileLoader && !this.data.isEntered) {
      this.triggerContentEnter();
    }
  },

  onPullDownRefresh() {
    this.loadDirectoryDetail({ silent: true });
  },

  onPageScroll(e) {
    this.setData({
      currentScrollTop: e.scrollTop,
      showBackTop: e.scrollTop > 420
    });
  },

  onUnload() {
    this.setPageScrollLocked(false);
    this.clearProfileLoaderTimers();

    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }

    if (this._scrollAnimTimer) {
      clearTimeout(this._scrollAnimTimer);
      this._scrollAnimTimer = null;
    }

    this._requestSeq = 0;
  },

  syncNavLayout() {
    const navLayout = getNavLayout();
    const nextData = {};
    const keys = [
      'topNavShellStyle',
      'topNavRowStyle',
      'topNavSideStyle',
      'topNavTitleWrapStyle',
      'topNavPlaceholderStyle'
    ];

    keys.forEach((key) => {
      if (navLayout[key] !== this.data[key]) {
        nextData[key] = navLayout[key];
      }
    });

    if (Object.keys(nextData).length > 0) {
      this.setData(nextData);
    }
  },

  applyProfilePayload(payload) {
    const account = payload.account || {};
    const personal = payload.personal || {};
    const avatarUrl = avatar.normalizeAvatarUrl(payload.avatarUrl || payload.photoFile || '') || avatar.DEFAULT_AVATAR;
    const displayDepartment = formatFieldValue(payload.department);
    const displayArea = formatFieldValue(account.area);

    this.setData({
      avatarUrl,
      displayName: formatFieldValue(payload.name),
      displayLogin: formatFieldValue(payload.login),
      displayDepartment,
      displayArea:
        !displayArea || displayArea === TEXTS.emptyValue || displayArea === displayDepartment ? '' : displayArea,
      accountItems: makeItems(ACCOUNT_SCHEMA, account),
      personalItems: makeItems(PERSONAL_SCHEMA, personal),
      hasLoaded: true
    });
  },

  async loadDirectoryDetail(options = {}) {
    if (!this._targetLogin || this.data.isLoading) {
      wx.stopPullDownRefresh();
      return;
    }
    const seq = (this._requestSeq || 0) + 1;
    this._requestSeq = seq;

    const needsInitialLoader = !this.data.hasLoaded;
    if (!needsInitialLoader && this.data.showProfileLoader) {
      this.dismissProfileLoaderImmediately();
    }

    const loadingStartedAt = needsInitialLoader ? this.prepareProfileLoader() : 0;
    this.setData({ isLoading: true });
    let didLoadProfile = false;

    try {
      const result = await requestQuickApplyApi(DETAIL_ENDPOINT, {
        login: this._targetLogin
      });

      if (seq !== this._requestSeq) {
        return;
      }

      if (!result || result.success === false || !result.data) {
        this.handleRequestFailure(result, TEXTS.loadFailed);
        return;
      }

      const avatarUrl = await avatar.resolveAvatarUrl(result.data.avatarUrl || result.data.photoFile || '');
      this.applyProfilePayload(Object.assign({}, result.data, {
        avatarUrl: avatarUrl || result.data.avatarUrl || result.data.photoFile || ''
      }));
      didLoadProfile = true;
    } catch (error) {
      if (seq === this._requestSeq && !options.silent) {
        wx.showToast({
          title: (error && error.message) || TEXTS.loadFailed,
          icon: 'none'
        });
      }
    } finally {
      if (seq === this._requestSeq) {
        this.setData({ isLoading: false });

        if (needsInitialLoader) {
          this.finishProfileLoader(loadingStartedAt, didLoadProfile);
        } else if (didLoadProfile && !this.data.isEntered) {
          this.triggerContentEnter();
        }
      }

      wx.stopPullDownRefresh();
    }
  },

  prepareProfileLoader() {
    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }

    this.clearProfileLoaderTimers();
    this.setData({
      showProfileLoader: true,
      profileLoaderLeaving: false,
      isEntered: false
    });
    return Date.now();
  },

  dismissProfileLoaderImmediately() {
    this.clearProfileLoaderTimers();
    this._pendingContentEnter = true;

    this.setData(
      {
        showProfileLoader: false,
        profileLoaderLeaving: false,
        hasLoaded: true,
        isEntered: false
      },
      () => {
        if (this._pageReady) {
          this._pendingContentEnter = false;
          this.triggerContentEnter();
        }
      }
    );
  },

  finishProfileLoader(startedAt, didLoadProfile) {
    this.clearProfileLoaderTimers();

    const elapsed = Math.max(0, Date.now() - startedAt);
    const delay = Math.max(0, PROFILE_LOADING_MIN_DURATION - elapsed);

    this._profileLoaderTimer = setTimeout(() => {
      this._profileLoaderTimer = null;

      this.setData(
        {
          profileLoaderLeaving: true,
          hasLoaded: didLoadProfile || this.data.hasLoaded
        },
        () => {
          this.triggerContentEnter();
        }
      );

      this._profileLoaderExitTimer = setTimeout(() => {
        this._profileLoaderExitTimer = null;
        this.setData({
          showProfileLoader: false,
          profileLoaderLeaving: false,
          hasLoaded: didLoadProfile || this.data.hasLoaded
        });
      }, PROFILE_LOADING_EXIT_DURATION);
    }, delay);
  },

  clearProfileLoaderTimers() {
    if (this._profileLoaderTimer) {
      clearTimeout(this._profileLoaderTimer);
      this._profileLoaderTimer = null;
    }

    if (this._profileLoaderExitTimer) {
      clearTimeout(this._profileLoaderExitTimer);
      this._profileLoaderExitTimer = null;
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
    }, CONTENT_ENTER_TRIGGER_DELAY);
  },

  switchTab(e) {
    const tab = e.currentTarget.dataset.tab;
    if (!tab || tab === this.data.activeTab) {
      return;
    }

    this.snapToTab(tab, false);
  },

  initPanelMetrics() {
    const query = this.createSelectorQuery();
    query.select('.panel-shell').boundingClientRect((rect) => {
      if (rect && rect.width) {
        this._panelWidth = rect.width;
      }
    });
    query.exec();
  },

  snapToTab(tab, fromSwipe, options = {}) {
    const targetProgress = tab === 'personal' ? 1 : 0;
    const duration = options.flick ? 280 : fromSwipe ? 420 : 520;

    if (fromSwipe && this.data.isSwiping) {
      this.setData(
        {
          isSwiping: false,
          snapDuration: duration
        },
        () => {
          wx.nextTick(() => {
            this.setData({
              activeTab: tab,
              slideProgress: targetProgress,
              isSwiping: false
            });
          });
        }
      );
    } else {
      this.setData({
        activeTab: tab,
        slideProgress: targetProgress,
        snapDuration: duration,
        isSwiping: false
      });
    }

    if (fromSwipe) {
      this._gestureDirection = '';
      this._isGestureDragging = false;
    }
  },

  onSwipeStart(e) {
    const point = e.touches && e.touches[0];
    if (!point) {
      return;
    }

    const now = Date.now();
    this._touchStartX = point.pageX;
    this._touchStartY = point.pageY;
    this._touchStartProgress = this.data.slideProgress;
    this._touchStartTime = now;
    this._lastMoveX = point.pageX;
    this._lastMoveTime = now;
    this._velocityX = 0;
    this._gestureDirection = '';
    this._isGestureDragging = false;
    this.setPageScrollLocked(false);

    if (!this._panelWidth) {
      this.initPanelMetrics();
    }
  },

  onSwipeMove(e) {
    const point = e.touches && e.touches[0];
    if (!point || this._touchStartX == null || this._touchStartY == null) {
      return;
    }

    const now = Date.now();
    const deltaX = point.pageX - this._touchStartX;
    const deltaY = point.pageY - this._touchStartY;
    const absX = Math.abs(deltaX);
    const absY = Math.abs(deltaY);

    if (!this._gestureDirection) {
      if (absX < 8 && absY < 8) {
        return;
      }

      this._gestureDirection = absX > absY * 1.15 ? 'horizontal' : 'vertical';
      this.setPageScrollLocked(this._gestureDirection === 'horizontal');
    }

    if (this._gestureDirection !== 'horizontal') {
      return;
    }

    if (!this._panelWidth) {
      this._panelWidth = getPanelWidthFallback();
    }

    const nextProgress = this.clampProgress(this._touchStartProgress - deltaX / this._panelWidth);
    if (!this.data.isSwiping) {
      this.setData({
        isSwiping: true,
        slideProgress: nextProgress
      });
    } else if (Math.abs(nextProgress - this.data.slideProgress) > 0.0015) {
      this.setData({ slideProgress: nextProgress });
    }

    const dt = now - (this._lastMoveTime || now);
    if (dt > 0) {
      const vx = (point.pageX - (this._lastMoveX || point.pageX)) / dt;
      this._velocityX = this._velocityX * 0.68 + vx * 0.32;
    }

    this._lastMoveX = point.pageX;
    this._lastMoveTime = now;
    this._isGestureDragging = true;
  },

  onSwipeEnd(e) {
    this.finishSwipe(e);
  },

  onSwipeCancel(e) {
    this.finishSwipe(e);
  },

  finishSwipe(e) {
    const endPoint = (e && e.changedTouches && e.changedTouches[0]) || (e && e.touches && e.touches[0]);
    const now = Date.now();

    if (endPoint && this._touchStartX != null) {
      const totalDx = endPoint.pageX - this._touchStartX;
      const totalDy = endPoint.pageY - this._touchStartY;
      const absX = Math.abs(totalDx);
      const absY = Math.abs(totalDy);

      if (!this._gestureDirection && absX > absY * 1.1 && absX > 8) {
        this._gestureDirection = 'horizontal';
      }

      if (this._gestureDirection === 'horizontal') {
        if (!this._panelWidth) {
          this._panelWidth = getPanelWidthFallback();
        }

        const nextProgress = this.clampProgress(this._touchStartProgress - totalDx / this._panelWidth);
        this.setData({ slideProgress: nextProgress });
        this._isGestureDragging = true;
      }

      const dt = now - (this._lastMoveTime || this._touchStartTime || now);
      if (dt > 0) {
        const tailVx = (endPoint.pageX - (this._lastMoveX || endPoint.pageX)) / dt;
        this._velocityX = this._velocityX * 0.58 + tailVx * 0.42;
      }
    }

    if (!this._isGestureDragging || this._gestureDirection !== 'horizontal') {
      this._touchStartX = null;
      this._touchStartY = null;
      this._touchStartProgress = this.data.slideProgress;
      this._touchStartTime = null;
      this._lastMoveX = null;
      this._lastMoveTime = null;
      this._velocityX = 0;
      this._gestureDirection = '';
      this.setPageScrollLocked(false);
      return;
    }

    const start = this._touchStartProgress || 0;
    const current = this.data.slideProgress;
    const delta = current - start;
    const threshold = 0.18;
    const flickThreshold = 0.55;
    const isFlick = Math.abs(this._velocityX) >= flickThreshold;
    let target = start;

    if (isFlick) {
      target = this._velocityX < 0 ? 1 : 0;
    } else if (Math.abs(delta) >= threshold) {
      target = delta > 0 ? 1 : 0;
    } else {
      target = current > 0.5 ? 1 : 0;
    }

    const targetTab = target >= 0.5 ? 'personal' : 'account';
    this.snapToTab(targetTab, true, { flick: isFlick });

    this._touchStartX = null;
    this._touchStartY = null;
    this._touchStartProgress = target;
    this._touchStartTime = null;
    this._lastMoveX = null;
    this._lastMoveTime = null;
    this._velocityX = 0;
    this.setPageScrollLocked(false);
  },

  clampProgress(value) {
    if (value < 0) {
      return 0;
    }

    if (value > 1) {
      return 1;
    }

    return value;
  },

  setPageScrollLocked(locked) {
    if (this._pageScrollLocked === locked) {
      return;
    }

    this._pageScrollLocked = locked;
    this.setData({
      pageStyle: locked ? 'overflow: hidden;' : ''
    });
  },

  backToTop() {
    if (this.data.isBackTopAnimating) {
      return;
    }

    const startTop = this.data.currentScrollTop;
    if (startTop <= 0) {
      return;
    }

    const duration = 420;
    const startTime = Date.now();
    this.setData({ isBackTopAnimating: true });

    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
    const step = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = easeOutCubic(progress);
      const nextTop = Math.round(startTop * (1 - eased));

      wx.pageScrollTo({
        scrollTop: nextTop,
        duration: 0
      });

      if (progress < 1) {
        this._scrollAnimTimer = setTimeout(step, 16);
      } else {
        this._scrollAnimTimer = null;
        this.setData({
          isBackTopAnimating: false,
          currentScrollTop: 0,
          showBackTop: false
        });
      }
    };

    step();
  },

  handleRequestFailure(result, fallbackMessage) {
    if (auth.isAuthFailure(result)) {
      auth.handleUnauthorized({ message: result.msg || '登录状态已失效，请重新登录', context: result.context, isCurrent: () => !this._disposed });
      return true;
    }


    wx.showToast({
      title: (result && result.msg) || fallbackMessage,
      icon: 'none'
    });
    return true;
  },

  noop() {},

  goBack() {
    const pages = getCurrentPages();
    if (Array.isArray(pages) && pages.length > 1) {
      wx.navigateBack({ delta: 1 });
      return;
    }

    wx.reLaunch({ url: '/pages/Home/Home' });
  }
}, {"title":"Directory Profile","customNavigation":true}));
