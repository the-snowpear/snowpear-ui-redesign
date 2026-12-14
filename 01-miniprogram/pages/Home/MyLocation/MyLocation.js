const cache = require('../../../utils/cache/index');
const auth = require('../../../utils/auth');
const locationStore = require('../../../utils/location');

const NAV_TITLE = '\u6211\u7684\u4f4d\u7f6e';
const MAP_MARKER_ICON = '/images/location-pin.png';
const DEFAULT_MAP_CENTER = {
  latitude: 31.2304,
  longitude: 121.4737
};
const DEFAULT_MAP_SCALE = 15;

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
    const screenHeight = Number(systemInfo.screenHeight) || Number(systemInfo.windowHeight) || 667;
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
    const rpxToPx = screenWidth / 750;
    const pageVerticalInset = (12 - 40) * rpxToPx;
    const bottomSafeInset = systemInfo.safeArea && Number(systemInfo.safeArea.bottom) > 0
      ? Math.max(0, screenHeight - Number(systemInfo.safeArea.bottom))
      : 0;
    const mapHeight = Math.max(260, Math.floor(screenHeight - navBarHeight - pageVerticalInset - bottomSafeInset));

    return {
      topNavShellStyle: `padding-top:${statusBarHeight}px;height:${navBarHeight}px;`,
      topNavRowStyle: `height:${navRowHeight}px;padding:${gap}px ${sideInset}px;`,
      topNavSideStyle: `width:${capsuleWidth}px;height:${capsuleHeight}px;`,
      topNavTitleWrapStyle: `height:${capsuleHeight}px;`,
      topNavPlaceholderStyle: `height:${navBarHeight}px;`,
      locationMapStyle: `height:${mapHeight}px;`
    };
  } catch (error) {
    const navBarHeight = fallback.statusBarHeight + fallback.gap * 2 + fallback.capsuleHeight;
    const navRowHeight = fallback.gap * 2 + fallback.capsuleHeight;
    const mapHeight = 560;

    return {
      topNavShellStyle: `padding-top:${fallback.statusBarHeight}px;height:${navBarHeight}px;`,
      topNavRowStyle: `height:${navRowHeight}px;padding:${fallback.gap}px ${fallback.sideInset}px;`,
      topNavSideStyle: `width:${fallback.capsuleWidth}px;height:${fallback.capsuleHeight}px;`,
      topNavTitleWrapStyle: `height:${fallback.capsuleHeight}px;`,
      topNavPlaceholderStyle: `height:${navBarHeight}px;`,
      locationMapStyle: `height:${mapHeight}px;`
    };
  }
}

function getLocationFailureState(error) {
  const errMsg = error && error.errMsg ? String(error.errMsg) : '';

  if (/auth deny|permission denied|authorize/i.test(errMsg)) {
    return {
      text: '\u672a\u4e0a\u4f20\u00b7\u672a\u5f00\u542f\u5b9a\u4f4d',
      tone: 'error'
    };
  }

  if (/timeout/i.test(errMsg)) {
    return {
      text: '\u672a\u4e0a\u4f20\u00b7\u5b9a\u4f4d\u8d85\u65f6',
      tone: 'error'
    };
  }

  return {
    text: '\u672a\u4e0a\u4f20\u00b7\u5b9a\u4f4d\u5931\u8d25',
    tone: 'error'
  };
}

function getUploadFailureState(error) {
  const statusCode = error && error.statusCode ? Number(error.statusCode) : 0;
  const errMsg = error && error.errMsg ? String(error.errMsg) : '';

  if (!auth.getSessionId()) {
    return {
      text: '\u672a\u4e0a\u4f20\u00b7\u672a\u767b\u5f55',
      tone: 'warning'
    };
  }

  if (statusCode >= 500 || /timeout|request:fail|ssl|certificate/i.test(errMsg)) {
    return {
      text: '\u672a\u4e0a\u4f20\u00b7\u4fdd\u5b58\u5931\u8d25',
      tone: 'error'
    };
  }

  return {
    text: '\u672a\u4e0a\u4f20\u00b7\u4fdd\u5b58\u5931\u8d25',
    tone: 'error'
  };
}

function buildMapState(record) {
  if (!locationStore.hasCoordinates(record)) {
    return {
      mapLatitude: DEFAULT_MAP_CENTER.latitude,
      mapLongitude: DEFAULT_MAP_CENTER.longitude,
      mapScale: DEFAULT_MAP_SCALE,
      markers: [],
      circles: []
    };
  }

  const accuracy = Number(record.accuracy);
  const radius = Number.isFinite(accuracy)
    ? Math.max(20, Math.min(accuracy, 240))
    : 60;

  return {
    mapLatitude: Number(record.latitude),
    mapLongitude: Number(record.longitude),
    mapScale: radius > 180 ? 14 : radius > 90 ? 15 : 17,
    markers: [{
      id: Number(record.id) || 1,
      latitude: Number(record.latitude),
      longitude: Number(record.longitude),
      iconPath: MAP_MARKER_ICON,
      width: 42,
      height: 42
    }],
    circles: [{
      latitude: Number(record.latitude),
      longitude: Number(record.longitude),
      radius,
      strokeWidth: 2,
      color: 'rgba(59,130,246,0.28)',
      fillColor: 'rgba(59,130,246,0.12)'
    }]
  };
}

function getUploadState(record, options = {}) {
  if (options.uploadStateText) {
    return {
      text: options.uploadStateText,
      tone: options.uploadTone || 'muted'
    };
  }

  if (!locationStore.hasCoordinates(record)) {
    return {
      text: '\u672a\u4e0a\u4f20\u00b7\u7b49\u5f85\u5b9a\u4f4d',
      tone: 'muted'
    };
  }

  if (record && record.uploadingSessionId) {
    return {
      text: '\u4e0a\u4f20\u4e2d\u00b7\u6b63\u5728\u4fdd\u5b58\u4f4d\u7f6e',
      tone: 'loading'
    };
  }

  if (record && record.uploadedSessionId) {
    return {
      text: '\u5df2\u4e0a\u4f20\u00b7\u5df2\u4fdd\u5b58\u5230\u670d\u52a1\u7aef',
      tone: 'success'
    };
  }

  return {
    text: '\u672a\u4e0a\u4f20\u00b7\u7b49\u5f85\u540c\u6b65',
    tone: 'warning'
  };
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  data: {
    navBarTitle: NAV_TITLE,
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    locationMapStyle: '',
    isEntered: false,
    isContentMounted: true,
    backSymbol: '<',
    heroEyebrow: 'MY LOCATION',
    heroTitle: '\u6211\u7684\u4f4d\u7f6e',
    primaryActionText: '\u91cd\u65b0\u5b9a\u4f4d',
    secondaryActionText: '\u6253\u5f00\u7cfb\u7edf\u5730\u56fe',
    longitudeLabel: '\u5f53\u524d\u7ecf\u5ea6',
    latitudeLabel: '\u5f53\u524d\u7eac\u5ea6',
    longitudeText: '--',
    latitudeText: '--',
    currentAddress: '',
    uploadStateText: '\u672a\u4e0a\u4f20\u00b7\u7b49\u5f85\u5b9a\u4f4d',
    uploadTone: 'muted',
    mapLatitude: DEFAULT_MAP_CENTER.latitude,
    mapLongitude: DEFAULT_MAP_CENTER.longitude,
    mapScale: DEFAULT_MAP_SCALE,
    markers: [],
    circles: []
  },

  async onLoad() {
    if (!(await auth.ensureEmployeeSession({ isCurrent: () => !this._disposed })) || this._disposed) return;
    this.syncNavLayout();
    this.restartEnterAnimation();
    this.showCachedLocation();
    this.locateCurrentPosition();
  },

  onShow() {
    this.syncNavLayout();
  },

  onPullDownRefresh() {
    this.locateCurrentPosition({ stopPullDown: true });
  },

  onUnload() {
    this._disposed = true;
    // 让仍在等待中的地址请求失效，避免页面销毁后继续回写状态。
    this._locationGeneration = (this._locationGeneration || 0) + 1;

    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }
    if (this._enterMountTimer) {
      clearTimeout(this._enterMountTimer);
      this._enterMountTimer = null;
    }
  },

  restartEnterAnimation() {
    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }
    if (this._enterMountTimer) {
      clearTimeout(this._enterMountTimer);
      this._enterMountTimer = null;
    }

    this.setData({ isEntered: false, isContentMounted: false });
    this._enterMountTimer = setTimeout(() => {
      this._enterMountTimer = null;
      this.setData({ isContentMounted: true });
      this._enterTimer = setTimeout(() => {
        this._enterTimer = null;
        this.setData({ isEntered: true });
      }, 40);
    }, 20);
  },

  syncNavLayout() {
    this.setData(getNavLayout());
  },

  goBack() {
    const pages = getCurrentPages();
    if (pages.length > 1) {
      wx.navigateBack({ delta: 1 });
      return;
    }

    wx.reLaunch({ url: '/pages/Home/Home' });
  },

  showCachedLocation() {
    const cachedRecord = locationStore.readCachedLocation();
    if (!locationStore.hasCoordinates(cachedRecord)) {
      return;
    }

    this.applyMapRecord(cachedRecord);
    this.setStatus(NAV_TITLE);
  },

  locateCurrentPosition(options = {}) {
    const contextToken = cache.captureContext();
    if (this._locating) {
      if (options.stopPullDown) {
        wx.stopPullDownRefresh();
      }
      return;
    }

    const locationGeneration = (this._locationGeneration || 0) + 1;
    this._locationGeneration = locationGeneration;
    this._locating = true;
    this.setStatus('\u6211\u7684\u4f4d\u7f6e');
    this.setUploadIndicator('\u4e0a\u4f20\u4e2d\u00b7\u6b63\u5728\u83b7\u53d6\u4f4d\u7f6e', 'loading');

    wx.getLocation({
      type: 'gcj02',
      isHighAccuracy: true,
      highAccuracyExpireTime: 15000,
      success: async (res) => {
        if (this._disposed || !cache.isCurrent(contextToken)) { this.finishLocate(options.stopPullDown); return; }
        let locationRecord = locationStore.buildLocationRecordFromWxLocation(res, {
          source: 'myLocationPage',
          token: contextToken, route: locationStore.MY_LOCATION_ROUTE
        });
        const sessionId = auth.getSessionId();

        if (sessionId) {
          locationRecord = locationStore.markLocationUploadPending(locationRecord, sessionId);
        }

        locationStore.writeCachedLocation(locationRecord);
        this.applyMapRecord(locationRecord, sessionId ? {
          uploadStateText: '\u4e0a\u4f20\u4e2d\u00b7\u6b63\u5728\u4fdd\u5b58\u5f53\u524d\u4f4d\u7f6e',
          uploadTone: 'loading'
        } : {
          uploadStateText: '\u672a\u4e0a\u4f20\u00b7\u672a\u767b\u5f55',
          uploadTone: 'warning'
        });
        this.setStatus('\u6211\u7684\u4f4d\u7f6e');

        try {
          const result = await locationStore.saveLocationToServer(locationRecord);

          if (this._disposed || locationGeneration !== this._locationGeneration || !cache.isCurrent(locationRecord._cacheToken)) return;
          if (sessionId && result && result.success !== false && !result.skipped) {
            locationRecord = locationStore.markLocationUploadSuccess(
              locationRecord,
              sessionId,
              result && result.data ? result.data : {}
            );
            locationStore.writeCachedLocation(locationRecord);
            this.applyMapRecord(locationRecord, {
              uploadStateText: '\u5df2\u4e0a\u4f20\u00b7\u5f53\u524d\u4f4d\u7f6e\u5df2\u4fdd\u5b58',
              uploadTone: 'success'
            });
            if (!locationRecord.address) {
              // 地址解析是静默增强：成功后补充显示，失败不改变已上传状态。
              this.resolveSavedLocationAddress(locationRecord, locationGeneration);
            }
            this.setStatus(NAV_TITLE);
          } else {
            this.applyMapRecord(locationRecord, {
              uploadStateText: '\u672a\u4e0a\u4f20\u00b7\u672a\u767b\u5f55',
              uploadTone: 'warning'
            });
            this.setStatus('\u6211\u7684\u4f4d\u7f6e');
          }
        } catch (error) {
          console.warn('[MyLocation] save location failed', error);
          const uploadFailureState = getUploadFailureState(error);
          this.applyMapRecord(locationRecord, {
            uploadStateText: uploadFailureState.text,
            uploadTone: uploadFailureState.tone
          });
          this.setStatus('\u6211\u7684\u4f4d\u7f6e');
        } finally {
          this.finishLocate(options.stopPullDown);
        }
      },
      fail: (error) => {
        console.warn('[MyLocation] wx.getLocation failed', error);
        const locationFailureState = getLocationFailureState(error);
        const cachedRecord = locationStore.readCachedLocation();
        if (locationStore.hasCoordinates(cachedRecord)) {
          this.applyMapRecord(cachedRecord, {
            uploadStateText: locationFailureState.text,
            uploadTone: locationFailureState.tone
          });
          this.setStatus(NAV_TITLE);
        } else {
          this.applyMapRecord(null, {
            uploadStateText: locationFailureState.text,
            uploadTone: locationFailureState.tone
          });
          this.setStatus('\u6211\u7684\u4f4d\u7f6e');
        }
        this.finishLocate(options.stopPullDown);
      }
    });
  },

  finishLocate(stopPullDown) {
    this._locating = false;
    if (stopPullDown) {
      wx.stopPullDownRefresh();
    }
  },

  async resolveSavedLocationAddress(locationRecord, locationGeneration) {
    const locationId = Number(locationRecord && locationRecord.id);
    if (!Number.isFinite(locationId) || locationId <= 0) {
      return;
    }

    try {
      const result = await locationStore.resolveLocationAddressToServer(locationId);
      if (this._disposed || !cache.isCurrent(locationRecord._cacheToken) || locationGeneration !== this._locationGeneration) {
        return;
      }
      if (result && result.skipped) {
        throw new Error(result.resultType || 'address_resolve_skipped');
      }

      const cachedRecord = locationStore.readCachedLocation();
      if (!cachedRecord || Number(cachedRecord.id) !== locationId) {
        return;
      }

      const resolvedRecord = locationStore.markLocationAddressResolved(
        cachedRecord,
        result && result.data ? result.data : {}
      );
      if (!resolvedRecord.address) {
        throw new Error('address_missing');
      }

      locationStore.writeCachedLocation(resolvedRecord);
      this.applyMapRecord(resolvedRecord, {
        uploadStateText: '\u5df2\u4e0a\u4f20\u00b7\u5f53\u524d\u4f4d\u7f6e\u5df2\u4fdd\u5b58',
        uploadTone: 'success'
      });
    } catch (error) {
      if (locationGeneration !== this._locationGeneration) {
        return;
      }

      console.warn('[MyLocation] resolve location address failed', error);
    }
  },

  applyMapRecord(record, options = {}) {
    const normalizedRecord = locationStore.normalizeLocationRecord(record);
    const uploadState = getUploadState(normalizedRecord, options);

    this.setData(Object.assign({}, buildMapState(normalizedRecord), {
      longitudeText: locationStore.hasCoordinates(normalizedRecord)
        ? locationStore.formatCoordinate(normalizedRecord.longitude)
        : '--',
      latitudeText: locationStore.hasCoordinates(normalizedRecord)
        ? locationStore.formatCoordinate(normalizedRecord.latitude)
        : '--',
      currentAddress: normalizedRecord.address,
      uploadStateText: uploadState.text,
      uploadTone: uploadState.tone
    }));
  },

  setStatus(title) {
    this.setData({
      heroTitle: title
    });
  },

  setUploadIndicator(text, tone) {
    this.setData({
      uploadStateText: text,
      uploadTone: tone || 'muted'
    });
  },

  refreshLocation() {
    this.locateCurrentPosition();
  },

  openSystemMap() {
    if (!this.data.markers.length) {
      wx.showToast({
        title: '\u6682\u65e0\u53ef\u7528\u4f4d\u7f6e',
        icon: 'none'
      });
      return;
    }

    wx.openLocation({
      latitude: Number(this.data.mapLatitude),
      longitude: Number(this.data.mapLongitude),
      scale: 18,
      name: this.data.currentAddress || NAV_TITLE,
      address: this.data.currentAddress,
      fail: () => {
        wx.showToast({
          title: '\u6253\u5f00\u5730\u56fe\u5931\u8d25',
          icon: 'none'
        });
      }
    });
  }
}, {"title":"我的位置","customNavigation":true}));
