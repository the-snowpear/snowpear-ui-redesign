const auth = require('../../../utils/auth');
const profileCache = require('../../../utils/profile-cache');
const cache = require('../../../utils/cache/index');
const {
  DEFAULT_AVATAR,
  getApiBaseUrl,
  trimTrailingSlash,
  normalizeAvatarUrl,
  resolveAvatarUrl,
  normalizeAvatarKey,
  isLocalAvatarUrl,
  invalidateAvatarCache
} = require('../../../utils/avatar');
const { getNavLayout } = require('../../Apply/quickapply/common');

const AVATAR_UPLOAD_ENDPOINT = '/api/UserInfo/UploadAvatar';
const REQUEST_TIMEOUT_MS = 15000;
const PROFILE_LOADING_MIN_DURATION = 520;
const PROFILE_LOADING_EXIT_DURATION = 340;
const CONTENT_ENTER_TRIGGER_DELAY = 90;
const LOADER_ROWS = [0, 1, 2, 3, 4];
const TEXTS = {
  pageTitle: '\u4e2a\u4eba\u4fe1\u606f'
};

const ACCOUNT_SCHEMA = [
  { label: '登录名', key: 'login' },
  { label: '区域', key: 'area' },
  { label: '业务分类', key: 'businessType' },
  { label: '职务范围', key: 'positionTitle' },
  { label: '负责区域', key: 'dutyArea' },
  { label: '负责省份', key: 'dutyRegion' },
  { label: '工作电话', key: 'workPhone' },
  { label: '在职状态', key: 'employmentStatus' },
  { label: '入职时间', key: 'entryDate' },
  { label: '转正时间', key: 'regularDate' },
  { label: '工作Email', key: 'workEmail' }
];

const PERSONAL_SCHEMA = [
  { label: '性别', key: 'gender' },
  { label: '生日', key: 'birthday' },
  { label: '民族', key: 'nation' },
  { label: '政治面貌', key: 'politicalStatus' },
  { label: '身份证号码', key: 'idCardNo' },
  { label: '私人Email', key: 'personalEmail' },
  { label: '婚姻状态', key: 'maritalStatus' },
  { label: '个人电话', key: 'personalPhone' },
  { label: '户口所在地', key: 'hukouLocation' },
  { label: '学历', key: 'education' },
  { label: '外语', key: 'foreignLanguage' },
  { label: '紧急联系人', key: 'emergencyContact' },
  { label: '联系人关系', key: 'emergencyRelation' },
  { label: '联系人电话', key: 'emergencyPhone' },
  { label: '家庭住址', key: 'homeAddress' }
];

function formatValue(value) {
  if (value === null || value === undefined || value === '') {
    return '--';
  }
  return String(value);
}

function makeItems(schema, source) {
  return schema.map((item) => ({
    label: item.label,
    value: formatValue(source?.[item.key])
  }));
}

function updateServerUserInfo(patch = {}) {
  return profileCache.mergeServerUserInfo(patch);
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  data: {
    texts: TEXTS,
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    avatarUrl: DEFAULT_AVATAR,
    serverAvatarUrl: DEFAULT_AVATAR,
    displayName: '个人信息',
    displayArea: '--',
    loadingProfile: false,
    uploadingAvatar: false,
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
    hasLoadedProfile: false,
    loaderRows: LOADER_ROWS,
    accountItems: makeItems(ACCOUNT_SCHEMA),
    personalItems: makeItems(PERSONAL_SCHEMA)
  },

  onLoad() {
    this.syncNavLayout();
    const profileSummary = profileCache.getProfileSummary();
    const initialAvatarUrl = normalizeAvatarUrl(profileSummary.avatarUrl || profileSummary.photoFile) || DEFAULT_AVATAR;
    this._failedAvatarUrls = {};
    this._lastStableAvatarUrl = initialAvatarUrl;
    this.setData({
      avatarUrl: initialAvatarUrl,
      serverAvatarUrl: initialAvatarUrl
    });

    const cachedProfile = profileCache.getCachedProfilePayload();
    if (cachedProfile) {
      this.applyProfilePayload(cachedProfile);
      this.dismissProfileLoaderImmediately();
    }

    this.loadPersonalInfo();
  },

  onShow() {
    this.syncNavLayout();
    this.loadPersonalInfo();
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

  async onChooseAvatar(e) {
    const viewToken = cache.captureContext();
    const avatarUrl = normalizeAvatarUrl(e.detail?.avatarUrl) || e.detail?.avatarUrl;
    if (!avatarUrl || this.data.uploadingAvatar) {
      return;
    }

    const previousAvatarUrl = this.data.avatarUrl || DEFAULT_AVATAR;
    this._localAvatarPreviewUrl = avatarUrl;

    this.setData({
      avatarUrl,
      uploadingAvatar: true
    });

    this._avatarLoadingVisible = true;
    wx.showLoading({
      title: '\u4e0a\u4f20\u4e2d',
      mask: true
    });

    try {
      const result = await this.uploadAvatar(avatarUrl);
      if (this._disposed || !cache.isCurrent(viewToken)) return;
      if (!result?.success || !result?.data) {
        this.handleRequestFailure(result, '\u5934\u50cf\u4e0a\u4f20\u5931\u8d25');
        this.setData({ avatarUrl: previousAvatarUrl });
        return;
      }

      // 上传成功后先失效旧头像本地缓存，再解析新 URL，避免仍显示旧缩略图
      const previousServerAvatarUrl = this.data.serverAvatarUrl || '';
      if (previousServerAvatarUrl && !isLocalAvatarUrl(previousServerAvatarUrl)) {
        invalidateAvatarCache(previousServerAvatarUrl);
      }
      if (
        previousAvatarUrl &&
        previousAvatarUrl !== DEFAULT_AVATAR &&
        !isLocalAvatarUrl(previousAvatarUrl) &&
        previousAvatarUrl !== previousServerAvatarUrl
      ) {
        invalidateAvatarCache(previousAvatarUrl);
      }

      // 展示用缩略图归一化；缓存必须保留后端原始相对路径，禁止把 thumbnail API 写入 photoFile
      const rawPhotoFile = String(result.data.photoFile || '').trim();
      const rawAvatarFromApi = String(result.data.avatarUrl || '').trim();
      const cacheAvatarRef = rawAvatarFromApi || rawPhotoFile;
      const remoteAvatarUrl = normalizeAvatarKey(cacheAvatarRef);
      await resolveAvatarUrl(remoteAvatarUrl);
      if (this._disposed || !cache.isCurrent(viewToken)) return;
      const nextDisplayAvatarUrl = isLocalAvatarUrl(avatarUrl)
        ? avatarUrl
        : normalizeAvatarUrl(remoteAvatarUrl) || remoteAvatarUrl || avatarUrl || previousAvatarUrl;
      const nextServerAvatarUrl = cacheAvatarRef || previousAvatarUrl;

      this.setData({
        avatarUrl: nextDisplayAvatarUrl,
        serverAvatarUrl: nextServerAvatarUrl
      });
      profileCache.syncAvatarToCache(nextServerAvatarUrl, {
        ...(rawPhotoFile ? { photoFile: rawPhotoFile } : {})
      }, viewToken);

      wx.showToast({
        title: '\u5934\u50cf\u5df2\u66f4\u65b0',
        icon: 'success'
      });
    } catch (error) {
      if (this._disposed || !cache.isCurrent(viewToken)) return;
      this._localAvatarPreviewUrl = '';
      this.setData({ avatarUrl: previousAvatarUrl });
      wx.showToast({
        title: error?.message || '\u5934\u50cf\u4e0a\u4f20\u5931\u8d25',
        icon: 'none'
      });
    } finally {
      if (this._disposed || !cache.isCurrent(viewToken)) return;
      if (this._avatarLoadingVisible) {
        wx.hideLoading();
        this._avatarLoadingVisible = false;
      }
      this.setData({ uploadingAvatar: false });
    }
  },

  applyProfilePayload(payload) {
    const account = payload.account || {};
    const personal = payload.personal || {};
    const nextServerAvatarUrl =
      normalizeAvatarKey(payload.avatarUrl || payload.photoFile || this.data.serverAvatarUrl || this.data.avatarUrl) ||
      DEFAULT_AVATAR;
    const nextAvatarUrl = normalizeAvatarUrl(nextServerAvatarUrl) || nextServerAvatarUrl;
    const serverAvatarUrl = this._failedAvatarUrls?.[normalizeAvatarKey(nextServerAvatarUrl)]
      ? DEFAULT_AVATAR
      : nextServerAvatarUrl;
    const avatarUrl =
      this._localAvatarPreviewUrl && isLocalAvatarUrl(this.data.avatarUrl)
        ? this.data.avatarUrl
        : (serverAvatarUrl === DEFAULT_AVATAR ? DEFAULT_AVATAR : nextAvatarUrl);

    this.setData({
      avatarUrl,
      serverAvatarUrl,
      displayName: payload.name || '\u4e2a\u4eba\u4fe1\u606f',
      displayArea: payload.department || '--',
      hasLoadedProfile: true,
      accountItems: makeItems(ACCOUNT_SCHEMA, account),
      personalItems: makeItems(PERSONAL_SCHEMA, personal)
    });
  },

  async loadPersonalInfo() {
    if (this._disposed) return;
    if (!profileCache.getCachedProfilePayload() && this.data.hasLoadedProfile) {
      // 严格模式下，页面实例也不能保留已过期或属于旧账号的资料。
      this._localAvatarPreviewUrl = '';
      this._lastStableAvatarUrl = DEFAULT_AVATAR;
      this._failedAvatarUrls = {};
      this.setData({ avatarUrl: DEFAULT_AVATAR, serverAvatarUrl: DEFAULT_AVATAR,
        displayName: '个人信息', displayArea: '--', hasLoadedProfile: false,
        accountItems: makeItems(ACCOUNT_SCHEMA), personalItems: makeItems(PERSONAL_SCHEMA) });
    }
    if (!(await auth.ensureEmployeeSession({ isCurrent: () => !this._disposed })) || this._disposed) return;
    const viewToken = cache.captureContext();
    if (this.data.loadingProfile && cache.isCurrent(this._profileContext)) {
      return;
    }
    this._profileContext = viewToken;

    const cachedProfile = profileCache.getCachedProfilePayload();
    if (cachedProfile && !this.data.hasLoadedProfile) {
      this.applyProfilePayload(cachedProfile);
    }

    const needsInitialLoader = !this.data.hasLoadedProfile;
    if (!needsInitialLoader && this.data.showProfileLoader) {
      this.dismissProfileLoaderImmediately();
    }

    const loadingStartedAt = needsInitialLoader ? this.prepareProfileLoader() : 0;
    const sessionId = auth.getSessionId();
    if (!sessionId) {
      if (needsInitialLoader) {
        this.finishProfileLoader(loadingStartedAt, false);
      }
      return;
    }

    this.setData({ loadingProfile: true });
    let didLoadProfile = false;

    try {
      if (!profileCache.shouldRefreshProfile() && cachedProfile) {
        await resolveAvatarUrl(normalizeAvatarKey(cachedProfile.avatarUrl || cachedProfile.photoFile));
        if (this._disposed || !cache.isCurrent(viewToken)) return;
        this.applyProfilePayload(cachedProfile);
        didLoadProfile = true;
        return cachedProfile;
      }

      const result = await profileCache.runProfileRefresh(() =>
        this.request(
          `/api/UserInfo/GetPersonalInfo?sessionId=${encodeURIComponent(sessionId)}`,
          null,
          'GET'
        )
      );

      if (this._disposed || !cache.isCurrent(viewToken) || result.resultType === 'discarded') return;
      if (!result?.success || !result?.data) {
        this.handleRequestFailure(result, '\u83b7\u53d6\u4e2a\u4eba\u4fe1\u606f\u5931\u8d25');
        return;
      }

      const payload = result.data;
      const normalizedAvatarUrl =
        normalizeAvatarKey(payload.avatarUrl || payload.photoFile || this.data.serverAvatarUrl || this.data.avatarUrl) ||
        DEFAULT_AVATAR;
      await resolveAvatarUrl(normalizedAvatarUrl);
      if (this._disposed || !cache.isCurrent(result.token)) return;
      const safeCachedPayload = result.data;
      this.applyProfilePayload(safeCachedPayload);
      didLoadProfile = true;

      return safeCachedPayload;
    } catch (error) {
      if (this._disposed || !cache.isCurrent(viewToken)) return;
      if (auth.isAuthFailure(error.result)) this.handleRequestFailure(error.result, error.message);

      wx.showToast({
        title: error?.message || '网络异常，请稍后重试',
        icon: 'none'
      });
    } finally {
      if (this._disposed || !cache.isCurrent(viewToken)) return;
      this.setData({ loadingProfile: false });
      if (needsInitialLoader) {
        this.finishProfileLoader(loadingStartedAt, didLoadProfile);
      }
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
        hasLoadedProfile: true,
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
          hasLoadedProfile: didLoadProfile || this.data.hasLoadedProfile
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
          hasLoadedProfile: didLoadProfile || this.data.hasLoadedProfile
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
      if (rect?.width) {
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
    const point = e.touches?.[0];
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
    const point = e.touches?.[0];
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
      this._panelWidth = wx.getSystemInfoSync().windowWidth || 375;
    }
    const panelWidth = this._panelWidth;
    const nextProgress = this.clampProgress(this._touchStartProgress - deltaX / panelWidth);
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
    const endPoint = e?.changedTouches?.[0] || e?.touches?.[0];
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
          this._panelWidth = wx.getSystemInfoSync().windowWidth || 375;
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

  onPageScroll(e) {
    this.setData({
      currentScrollTop: e.scrollTop,
      showBackTop: e.scrollTop > 420
    });
  },

  onAvatarLoad(e) {
    const loadedAvatarUrl = normalizeAvatarUrl(e.currentTarget?.dataset?.src || this.data.avatarUrl) || this.data.avatarUrl;
    if (loadedAvatarUrl) {
      if (this._failedAvatarUrls) {
        delete this._failedAvatarUrls[normalizeAvatarKey(loadedAvatarUrl)];
      }
      this._lastStableAvatarUrl = loadedAvatarUrl;
    }
  },

  onAvatarError(e) {
    const failedAvatarUrl = normalizeAvatarUrl(e.currentTarget?.dataset?.src || this.data.avatarUrl) || this.data.avatarUrl;
    if (!this._failedAvatarUrls) {
      this._failedAvatarUrls = {};
    }
    this._failedAvatarUrls[normalizeAvatarKey(failedAvatarUrl)] = true;
    profileCache.markProfileDirty('avatar_load_failed');

    const candidates = [
      this._localAvatarPreviewUrl,
      this.data.serverAvatarUrl,
      this._lastStableAvatarUrl,
      DEFAULT_AVATAR
    ].filter((item, index, list) => {
      const key = normalizeAvatarKey(item);
      return item && key !== normalizeAvatarKey(failedAvatarUrl) && !this._failedAvatarUrls[key] && list.indexOf(item) === index;
    });

    if (!candidates.length) {
      if (this.data.avatarUrl !== DEFAULT_AVATAR) {
        this.setData({
          avatarUrl: DEFAULT_AVATAR,
          serverAvatarUrl: this.data.serverAvatarUrl === failedAvatarUrl ? DEFAULT_AVATAR : this.data.serverAvatarUrl
        });
      }
      return;
    }

    this.setData({
      avatarUrl: candidates[0],
      serverAvatarUrl: this.data.serverAvatarUrl === failedAvatarUrl ? DEFAULT_AVATAR : this.data.serverAvatarUrl
    });
  },

  noop() {},

  goBack() {
    const pages = getCurrentPages();
    if (Array.isArray(pages) && pages.length > 1) {
      wx.navigateBack({ delta: 1 });
      return;
    }

    wx.reLaunch({ url: '/pages/Home/Home' });
  },

  onUnload() {
    this._disposed = true;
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
      title: result?.msg || fallbackMessage,
      icon: 'none'
    });
    return true;
  },

  uploadAvatar(filePath) {
    const sessionId = auth.getSessionId();
    if (!sessionId) {
      return Promise.resolve({
        success: false,
        resultType: 'session_invalid',
        msg: '\u767b\u5f55\u72b6\u6001\u5df2\u5931\u6548'
      });
    }

    const apiBaseUrl = trimTrailingSlash(getApiBaseUrl());
    if (!apiBaseUrl) {
      return Promise.reject(new Error('\u672a\u914d\u7f6e\u670d\u52a1\u5730\u5740'));
    }

    return new Promise((resolve, reject) => {
      wx.uploadFile({
        url: `${apiBaseUrl}${AVATAR_UPLOAD_ENDPOINT}`,
        filePath,
        name: 'avatarFile',
        timeout: REQUEST_TIMEOUT_MS,
        formData: {
          sessionId
        },
        success: (res) => {
          let payload = {};

          try {
            payload = JSON.parse(res.data || '{}');
          } catch (error) {
            reject(new Error('\u5934\u50cf\u4e0a\u4f20\u8fd4\u56de\u89e3\u6790\u5931\u8d25'));
            return;
          }

          if (Number(res.statusCode) >= 400) {
            reject(new Error(payload?.msg || '\u5934\u50cf\u4e0a\u4f20\u5931\u8d25'));
            return;
          }

          resolve(payload || {});
        },
        fail: reject
      });
    });
  },

  request(path, data, method = 'POST') {
    const app = getApp();
    const apiBaseUrl = app?.globalData?.apiBaseUrl || wx.getStorageSync('domainName') || '';
    if (!apiBaseUrl) {
      return Promise.reject(new Error('未配置服务地址，请检查 app.js'));
    }

    return new Promise((resolve, reject) => {
      wx.request({
        url: `${apiBaseUrl}${path}`,
        method,
        timeout: REQUEST_TIMEOUT_MS,
        data,
        header: { 'content-type': 'application/json' },
        success: (res) => resolve(res.data || {}),
        fail: reject
      });
    });
  }
}, {"title":"个人信息","customNavigation":true}));
