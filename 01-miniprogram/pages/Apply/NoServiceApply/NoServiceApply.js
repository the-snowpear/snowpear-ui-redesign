const app = getApp();
const { getNavLayout } = require('../common/nav-layout');
const auth = require('../../../utils/auth');
const { createPagination } = require('../../../utils/pagination');
const overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');

const ENTER_DELAY_MS = 220;

// 入场动画最长 840ms（enter-depth-far），动画结束后关闭 transform 过渡，避免点击输入/选择框时 reflow 触发卡片弹动
const ENTER_MOTION_DONE_DELAY_MS = 900;

const SERVICE_TYPE_LIST = ['协同工作', '培训学习', '库房', '第三方', '非特定出差'];

const WAREHOUSE_LIST = [
  '北京办公室', '北京牛栏山', '上海办公室', '上海设备库',
  '成都办公室', '广州办公室', '沈阳办公室', '西安办公室'
];

// 选项抽屉动画参数沿用 BlackboardPending 搜索抽屉模式
const DRAWER_ANIMATION_MS = 320;
const DRAWER_REBOUND_MS = 220;
const DRAWER_OPEN_DELAY_MS = 24;
const DRAWER_CLOSE_THRESHOLD = 72;
const DRAWER_VERTICAL_RATIO = 1.2;
const DRAWER_PROGRESS_DISTANCE = DRAWER_CLOSE_THRESHOLD * 3;
const DRAWER_HIDDEN_TRANSLATE = '100%';
const DRAWER_OPEN_TRANSLATE = '0px';
const DRAWER_PANEL_TRANSITION = `transform ${DRAWER_ANIMATION_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
const DRAWER_REBOUND_TRANSITION = `transform ${DRAWER_REBOUND_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
const DRAWER_BACKDROP_TRANSITION = `background ${DRAWER_ANIMATION_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter ${DRAWER_ANIMATION_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
const DRAWER_BACKDROP_REBOUND_TRANSITION = `background ${DRAWER_REBOUND_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter ${DRAWER_REBOUND_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
const DRAWER_BACKDROP_MAX_ALPHA = 0.32;
const DRAWER_BACKDROP_MAX_BLUR_RPX = 10;

function buildDrawerPanelStyle(translateY, transition) {
  const normalizedTranslate = typeof translateY === 'number'
    ? `${Math.max(0, translateY)}px`
    : (translateY || DRAWER_OPEN_TRANSLATE);

  return `transform: translate3d(0, ${normalizedTranslate}, 0); transition: ${transition || 'none'};`;
}

function clampDrawerProgress(progress) {
  return Math.max(0, Math.min(1, Number(progress) || 0));
}

function buildDrawerBackdropStyle(progress, transition) {
  const normalizedProgress = clampDrawerProgress(progress);
  const alpha = (DRAWER_BACKDROP_MAX_ALPHA * normalizedProgress).toFixed(3);
  const blur = (DRAWER_BACKDROP_MAX_BLUR_RPX * normalizedProgress).toFixed(2);

  return `background: rgba(15, 23, 42, ${alpha}); backdrop-filter: blur(${blur}rpx); -webkit-backdrop-filter: blur(${blur}rpx); transition: ${transition || 'none'};`;
}

function buildFixedPageLockStyle(scrollTop) {
  const normalizedTop = Math.max(0, Number(scrollTop) || 0);
  return `overflow:hidden;height:100vh;position:fixed;left:0;right:0;top:-${normalizedTop}px;width:100%;`;
}

function getDrawerBackdropProgress(offset) {
  return 1 - clampDrawerProgress((Number(offset) || 0) / DRAWER_PROGRESS_DISTANCE);
}

function shouldCloseDrawer(deltaX, deltaY) {
  return deltaY > DRAWER_CLOSE_THRESHOLD && Math.abs(deltaY) > Math.abs(deltaX) * DRAWER_VERTICAL_RATIO;
}


function getApiBaseUrl() {
  return app?.globalData?.apiBaseUrl || wx.getStorageSync('domainName') || '';
}

function getSessionId() {
  return auth.getSessionId();
}

function requestApplicationApi(action, data) {
  const apiBaseUrl = getApiBaseUrl();
  const sessionId = getSessionId();

  return new Promise((resolve, reject) => {
    if (!apiBaseUrl) {
      reject(new Error('未配置服务地址，请检查配置'));
      return;
    }

    if (!sessionId) {
      reject(new Error('请先登录'));
      return;
    }

    wx.request({
      url: apiBaseUrl + '/api/ApplicationAcceptance/' + action,
      method: 'POST',
      header: { 'content-type': 'application/json' },
      data: Object.assign({ sessionId }, data || {}),
      success: (res) => {
        const result = res && res.data;
        // MIG-032：同时校验 HTTP 状态、可解析对象与明确 success=true，避免错误响应被当成保存成功
        if (!res || res.statusCode < 200 || res.statusCode >= 300 || !result || typeof result !== 'object') {
          reject(new Error('服务响应异常，请稍后重试'));
          return;
        }
        if (result.success !== true) {
          reject(new Error(result.msg || '请求失败'));
          return;
        }
        resolve(result);
      },
      fail: () => {
        reject(new Error('网络请求失败，请检查网络后重试'));
      }
    });
  });
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  behaviors: [overlayBackIntercept],

  data: {
    pageTitle: '新非维修',
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',

    // Service type
    serviceTypeList: SERVICE_TYPE_LIST,
    serviceTypeIndex: -1,
    selectedServiceType: '',

    // Warehouse
    warehouseList: WAREHOUSE_LIST,
    warehouseIndex: -1,
    showWarehouse: false,

    // User type (for 非特定出差)
    userType: '',
    showUserType: false,

    // Customer（选项在分页抽屉中选择）
    selectedCustomerName: '',
    selectedCustomerId: '',
    showCustomer: false,

    // Device（选项在分页抽屉中选择）
    selectedDeviceId: '',
    selectedDeviceModel: '',
    showDevice: false,

    // OriRefNo
    oriRefNoList: [],
    oriRefNoDisplayList: [],
    oriRefNoIndex: -1,
    selectedOriRefNo: '',
    showOriRefNo: false,

    // Target address
    targetAddress: '',
    showTargetAddress: false,

    // Work content
    workContent: '',

    // Submit
    showSubmit: false,
    submitting: false,

    // Unclosed dispatch count
    unclosedCount: 0,
    // 对齐旧页：未关闭数量检查通过前（含失败/超限）禁用服务类型与工作内容并隐藏提交
    formLocked: true,

    // 客户/设备选项抽屉（公共分页：触底追加、失败重试）
    optionDrawerVisible: false,
    optionDrawerEntered: false,
    optionDrawerMode: '',
    optionDrawerTitle: '',
    optionKeyword: '',
    optionList: [],
    optionTotalCount: 0,
    optionListLoadState: 'hidden',
    optionLoading: false,
    optionEmptyVisible: false,
    optionEmptyText: '',
    optionEmptyRetry: false,
    optionPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
    optionBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION),

    // 抽屉打开期间的页面滚动锁定
    pageLockStyle: '',
    pageContentLockStyle: '',

    // Enter animation
    isEntered: false,
    enterMotionDone: false,

    // Active field highlight (focus glow)
    activeFieldKey: ''
  },


  onLoad() {
    const layout = getNavLayout();
    this.setData({
      topNavShellStyle: layout.topNavShellStyle,
      topNavRowStyle: layout.topNavRowStyle,
      topNavSideStyle: layout.topNavSideStyle,
      topNavTitleWrapStyle: layout.topNavTitleWrapStyle,
      topNavPlaceholderStyle: layout.topNavPlaceholderStyle
    });

    this.checkUnclosedDispatches();
  },

  onReady() {
    this._pageReady = true;
    this.scheduleContentEnter();
  },

  onShow() {
    if (this._pageReady) {
      this.scheduleContentEnter();
    }
  },

  onHide() {
    this.clearEnterTimer();
    this.setData({ isEntered: false, enterMotionDone: false });
  },

  onUnload() {
    this.clearEnterTimer();
    if (this._fieldJustTappedTimer) {
      clearTimeout(this._fieldJustTappedTimer);
      this._fieldJustTappedTimer = null;
    }
    if (this._optionEnterTimer) {
      clearTimeout(this._optionEnterTimer);
      this._optionEnterTimer = null;
    }
    if (this._optionCloseTimer) {
      clearTimeout(this._optionCloseTimer);
      this._optionCloseTimer = null;
    }
    if (this._customerPagination) {
      this._customerPagination.dispose();
      this._customerPagination = null;
    }
    if (this._devicePagination) {
      this._devicePagination.dispose();
      this._devicePagination = null;
    }
  },


  clearEnterTimer() {
    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }
    if (this._enterMotionDoneTimer) {
      clearTimeout(this._enterMotionDoneTimer);
      this._enterMotionDoneTimer = null;
    }
  },

  scheduleContentEnter() {
    this.clearEnterTimer();
    this.setData({ isEntered: false, enterMotionDone: false });

    const trigger = () => {
      this.triggerContentEnter();
    };

    if (typeof wx.nextTick === 'function') {
      wx.nextTick(trigger);
      return;
    }

    trigger();
  },

  triggerContentEnter() {
    this.clearEnterTimer();

    this._enterTimer = setTimeout(() => {
      this._enterTimer = null;
      this.setData({ isEntered: true });
      // 入场动画结束后锁定 transform，防止后续 reflow（键盘推页、picker 弹出）重放 transform 过渡导致大卡片弹动
      this._enterMotionDoneTimer = setTimeout(() => {
        this._enterMotionDoneTimer = null;
        if (this.data.isEntered) {
          this.setData({ enterMotionDone: true });
        }
      }, ENTER_MOTION_DONE_DELAY_MS);
    }, ENTER_DELAY_MS);
  },

  goBack() {
    wx.navigateBack();
  },

  /**
   * Check for unclosed non-service dispatches and show/hide submit button.
   */
  checkUnclosedDispatches() {
    requestApplicationApi('GetNoServiceUnclosedCount').then((result) => {
      const data = result && result.data ? result.data : {};
      const count = Number(data.count || 0);
      // 对齐旧页 GetNoColse：超过 10 件禁用输入并隐藏提交
      const blocked = count > 10;
      this.setData({
        unclosedCount: count,
        showSubmit: !blocked,
        formLocked: blocked
      });
      if (blocked) {
        wx.showModal({
          title: '提示',
          content: '你本人未关闭派工数量超10件，请完成以前派工后再派！！',
          showCancel: false
        });
      }
    }).catch(() => {
      // 对齐旧页：查询失败时禁用输入并隐藏提交，不开放提交
      this.setData({ showSubmit: false, formLocked: true });
      wx.showModal({
        title: '提示',
        content: '查询本人未关闭派工数量时出错，请刷新页面重试！！',
        showCancel: false
      });
    });
  },

  /**
   * Service type picker change handler.
   * Controls visibility of conditional sections.
   */
  onServiceTypeChange(e) {
    this.clearActiveField('serviceType');
    const index = parseInt(e.detail.value, 10);
    const type = SERVICE_TYPE_LIST[index];

    // Reset dependent fields
    this.setData({
      serviceTypeIndex: index,
      selectedServiceType: type,
      // Reset conditional sections
      showWarehouse: false,
      warehouseIndex: -1,
      showUserType: false,
      userType: '',
      showCustomer: false,
      selectedCustomerName: '',
      selectedCustomerId: '',
      showDevice: false,
      selectedDeviceId: '',
      selectedDeviceModel: '',
      showOriRefNo: false,
      oriRefNoList: [],
      oriRefNoDisplayList: [],
      oriRefNoIndex: -1,
      selectedOriRefNo: '',
      showTargetAddress: false,
      targetAddress: ''
    });

    switch (type) {
      case '协同工作':
        // Show customer search + device（选项在抽屉中分页选择），选设备后加载 OriRefNo
        this.setData({
          showCustomer: true,
          showDevice: true
        });
        break;
      case '培训学习':
        // Show target address
        this.setData({
          showTargetAddress: true
        });
        break;
      case '库房':
        // Show warehouse picker
        this.setData({
          showWarehouse: true
        });
        break;
      case '第三方':
        // Show customer search
        this.setData({
          showCustomer: true
        });
        break;
      case '非特定出差':
        // 对齐旧页：默认选中 TM（特定用户、特定设备）并立即展开客户+设备
        this.setData({
          showUserType: true,
          userType: 'TM',
          showCustomer: true,
          showDevice: true
        });
        break;
    }
  },

  /**
   * Warehouse picker change handler.
   */
  onWarehouseChange(e) {
    this.clearActiveField('warehouse');
    const index = parseInt(e.detail.value, 10);
    this.setData({ warehouseIndex: index });
  },

  /**
   * User type radio change handler (for 非特定出差).
   * TM = 特定用户/特定设备 → show customer + device
   * TC = 特定用户/未知设备 → show customer
   * FT = 非特定用户 → show target address
   */
  onUserTypeChange(e) {
    const value = e.detail.value;

    // Reset dependent fields
    this.setData({
      userType: value,
      showCustomer: false,
      selectedCustomerName: '',
      selectedCustomerId: '',
      showDevice: false,
      selectedDeviceId: '',
      selectedDeviceModel: '',
      showTargetAddress: false,
      targetAddress: ''
    });

    switch (value) {
      case 'TM':
        this.setData({
          showCustomer: true,
          showDevice: true
        });
        break;
      case 'TC':
        this.setData({
          showCustomer: true
        });
        break;
      case 'FT':
        this.setData({
          showTargetAddress: true
        });
        break;
    }
  },

  // --- 客户/设备选项抽屉（接入公共分页：页码请求、触底追加、失败重试） ---

  getCustomerPagination() {
    if (!this._customerPagination) {
      this._customerPagination = createPagination({
        pageSize: 30,
        fetchPage: (request) => this.fetchCustomerPage(request),
        onChange: (state, event) => this.applyOptionPagination('customer', state, event)
      });
    }
    return this._customerPagination;
  },

  getDevicePagination() {
    if (!this._devicePagination) {
      this._devicePagination = createPagination({
        pageSize: 80,
        fetchPage: (request) => this.fetchDevicePage(request),
        onChange: (state, event) => this.applyOptionPagination('device', state, event)
      });
    }
    return this._devicePagination;
  },

  getOptionPagination(mode) {
    return mode === 'device' ? this.getDevicePagination() : this.getCustomerPagination();
  },

  fetchCustomerPage({ query, pageNo, pageSize }) {
    return requestApplicationApi('SearchCustomers', {
      keyword: query.keyword,
      accountOnly: query.accountOnly,
      pageNo,
      pageSize
    }).then((result) => {
      const data = result && result.data ? result.data : {};
      const list = Array.isArray(data.list) ? data.list : [];
      return {
        list: list.map((item) => {
          const customerId = item.customerId || '';
          const customerName = item.customerName || '';
          return {
            key: 'c-' + customerId,
            customerId,
            customerName,
            displayText: item.displayText || customerName || customerId
          };
        }),
        pageNo,
        pageSize,
        // 服务端明确返回 hasMore，原样使用
        totalCount: Number(data.totalCount) || 0,
        hasMore: data.hasMore === true
      };
    });
  },

  fetchDevicePage({ query, pageNo, pageSize }) {
    return requestApplicationApi('GetCustomerDevices', {
      customerId: query.customerId,
      pageNo,
      pageSize
    }).then((result) => {
      const data = result && result.data ? result.data : {};
      const list = Array.isArray(data.list) ? data.list : [];
      return {
        list: list.map((item) => {
          const deviceId = item.sApparatusId || '';
          const deviceModel = item.apparatusModel || '';
          return {
            key: 'd-' + deviceId,
            sApparatusId: deviceId,
            apparatusModel: deviceModel,
            displayText: item.displayText || deviceModel || deviceId
          };
        }),
        pageNo,
        pageSize,
        totalCount: Number(data.totalCount) || 0,
        hasMore: data.hasMore === true
      };
    });
  },

  applyOptionPagination(mode, state, event) {
    if (!event.isCurrent()) {
      return;
    }
    if (this.data.optionDrawerMode !== mode || !this.data.optionDrawerVisible) {
      return;
    }

    const nextData = {};
    if (event.type === 'start') {
      nextData.optionLoading = !event.append;
      if (!event.append) {
        nextData.optionEmptyVisible = false;
        nextData.optionEmptyRetry = false;
      }
    }
    if (event.type === 'success' || event.type === 'error') {
      nextData.optionLoading = false;
      nextData.optionList = state.list;
      nextData.optionTotalCount = state.totalCount;
    }

    // 底部状态映射：无选项或重载中隐藏；追加中 loading；追加失败 error；有选项且没有更多 finished
    if (state.isLoadingMore) {
      nextData.optionListLoadState = 'loading';
    } else if (state.errorPhase === 'more') {
      nextData.optionListLoadState = 'error';
    } else if (state.hasLoaded && state.list.length > 0 && !state.hasMore) {
      nextData.optionListLoadState = 'finished';
    } else {
      nextData.optionListLoadState = 'hidden';
    }

    // 重载失败：清空选项并显示可点击重试的空态；成功空结果显示业务空态
    if (event.type === 'error' && state.errorPhase === 'reload') {
      nextData.optionList = [];
      nextData.optionEmptyVisible = true;
      nextData.optionEmptyText = '加载失败，点击重试';
      nextData.optionEmptyRetry = true;
    } else if (event.type === 'success' && state.list.length === 0) {
      nextData.optionEmptyVisible = true;
      nextData.optionEmptyText = mode === 'customer' ? '未找到匹配客户' : '该客户暂无设备信息';
      nextData.optionEmptyRetry = false;
    }

    this.setData(nextData);
  },

  openOptionDrawer(mode) {
    if (this._optionCloseTimer) {
      clearTimeout(this._optionCloseTimer);
      this._optionCloseTimer = null;
    }
    if (this._optionEnterTimer) {
      clearTimeout(this._optionEnterTimer);
      this._optionEnterTimer = null;
    }

    this.resetOptionDragState();
    this.lockPageScroll();
    this.setData({
      optionDrawerVisible: true,
      optionDrawerEntered: false,
      optionDrawerMode: mode,
      optionDrawerTitle: mode === 'customer' ? '选择客户' : '选择设备',
      optionKeyword: '',
      optionList: [],
      optionTotalCount: 0,
      optionListLoadState: 'hidden',
      optionLoading: false,
      // 客户选项须先输入关键字（对齐旧页空关键字不查询）；设备选项打开即按当前客户加载
      optionEmptyVisible: mode === 'customer',
      optionEmptyText: mode === 'customer' ? '请输入关键字搜索客户' : '',
      optionEmptyRetry: false,
      optionPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
      optionBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION)
    });

    this._optionEnterTimer = setTimeout(() => {
      this._optionEnterTimer = null;
      this.setData({ optionDrawerEntered: true });
      this.setOptionVisualState(DRAWER_OPEN_TRANSLATE, DRAWER_PANEL_TRANSITION, 1, DRAWER_BACKDROP_TRANSITION);
    }, DRAWER_OPEN_DELAY_MS);

    if (mode === 'device') {
      this.getDevicePagination().reload({ customerId: this.data.selectedCustomerId });
    }
  },

  closeOptionDrawer() {
    if (!this.data.optionDrawerVisible) {
      return false;
    }
    if (this._optionEnterTimer) {
      clearTimeout(this._optionEnterTimer);
      this._optionEnterTimer = null;
    }
    if (this._optionCloseTimer) {
      clearTimeout(this._optionCloseTimer);
      this._optionCloseTimer = null;
    }

    this.resetOptionDragState();
    this.setData({ optionDrawerEntered: false });
    this.setOptionVisualState(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION, 0, DRAWER_BACKDROP_TRANSITION);

    this._optionCloseTimer = setTimeout(() => {
      this._optionCloseTimer = null;
      this.setData({
        optionDrawerVisible: false,
        optionPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
        optionBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION)
      }, () => {
        this.releasePageScrollLock();
      });
    }, DRAWER_ANIMATION_MS);
    return true;
  },

  onOptionKeywordInput(e) {
    this.setData({ optionKeyword: (e && e.detail && e.detail.value) || '' });
  },

  onOptionSearchConfirm() {
    const keyword = this.data.optionKeyword.trim();
    if (!keyword) {
      // 对齐旧页：空关键字清空选项，不发请求
      this.setData({
        optionList: [],
        optionListLoadState: 'hidden',
        optionEmptyVisible: true,
        optionEmptyText: '请输入关键字搜索客户',
        optionEmptyRetry: false
      });
      return;
    }
    this.getCustomerPagination().reload({
      keyword,
      accountOnly: this.data.selectedServiceType === '第三方'
    });
  },

  onOptionScrollLower() {
    if (!this.data.optionDrawerVisible) {
      return;
    }
    this.getOptionPagination(this.data.optionDrawerMode).loadMore();
  },

  retryOptionList() {
    this.getOptionPagination(this.data.optionDrawerMode).retry();
  },

  onOptionEmptyTap() {
    if (this.data.optionEmptyRetry) {
      this.retryOptionList();
    }
  },

  onOptionSelect(e) {
    const index = parseInt(e.currentTarget.dataset.index, 10);
    const item = this.data.optionList[index];
    if (!item) {
      return;
    }
    if (this.data.optionDrawerMode === 'customer') {
      this.applyCustomerSelection(item);
    } else if (this.data.optionDrawerMode === 'device') {
      this.applyDeviceSelection(item);
    }
  },

  applyCustomerSelection(customer) {
    this.closeOptionDrawer();
    this.setData({
      selectedCustomerName: customer.customerName,
      selectedCustomerId: customer.customerId,
      // 对齐旧页：换客户后重置设备与原始工单号
      selectedDeviceId: '',
      selectedDeviceModel: '',
      oriRefNoList: [],
      oriRefNoDisplayList: [],
      oriRefNoIndex: -1,
      selectedOriRefNo: '',
      showOriRefNo: false
    });
  },

  applyDeviceSelection(device) {
    this.closeOptionDrawer();
    this.setData({
      selectedDeviceId: device.sApparatusId,
      selectedDeviceModel: device.apparatusModel,
      // 对齐旧页：换设备后重置原始工单号
      oriRefNoList: [],
      oriRefNoDisplayList: [],
      oriRefNoIndex: -1,
      selectedOriRefNo: '',
      showOriRefNo: false
    });

    if (this.data.selectedServiceType === '协同工作' && device.sApparatusId) {
      this.fetchOriRefNoList(device.sApparatusId);
    }
  },

  onCustomerFieldTap() {
    this.setActiveField('customer');
    this.openOptionDrawer('customer');
  },

  onDeviceFieldTap() {
    this.setActiveField('device');
    if (!this.data.selectedCustomerId) {
      wx.showToast({ title: '请先选择客户', icon: 'none' });
      return;
    }
    this.openOptionDrawer('device');
  },

  // --- 抽屉动画与页面滚动锁定（沿用 BlackboardPending 搜索抽屉模式） ---

  noop() {},

  onPageScroll(e) {
    this._pageScrollTop = Math.max(0, Number((e && e.scrollTop) || 0));
  },

  lockPageScroll() {
    const lockStyle = buildFixedPageLockStyle(this._pageScrollTop);
    if (this.data.pageLockStyle === lockStyle) {
      return;
    }

    this._pageLockScrollTop = Math.max(0, Number(this._pageScrollTop) || 0);
    this.setData({
      pageLockStyle: lockStyle,
      pageContentLockStyle: lockStyle
    });
  },

  restorePageScroll(scrollTop = this._pageLockScrollTop) {
    const targetTop = Math.max(0, Number(scrollTop) || 0);
    wx.nextTick(() => {
      wx.pageScrollTo({
        scrollTop: targetTop,
        duration: 0
      });
    });
  },

  releasePageScrollLock() {
    if (this.data.optionDrawerVisible) {
      return;
    }

    const restoreTop = this._pageLockScrollTop;
    this._pageLockScrollTop = Math.max(0, Number(this._pageScrollTop) || 0);
    this.setData({
      pageLockStyle: '',
      pageContentLockStyle: ''
    }, () => {
      this.restorePageScroll(restoreTop);
    });
  },

  resetOptionDragState() {
    this._optionTouchStartX = 0;
    this._optionTouchStartY = 0;
    this._optionDragOffset = 0;
    this._optionDragging = false;
  },

  setOptionVisualState(translateY, panelTransition, backdropProgress, backdropTransition) {
    this.setData({
      optionPanelStyle: buildDrawerPanelStyle(translateY, panelTransition),
      optionBackdropStyle: buildDrawerBackdropStyle(backdropProgress, backdropTransition)
    });
  },

  handleOptionTouchStart(e) {
    const touch = e && e.touches && e.touches[0];
    if (!touch) {
      return;
    }

    this._optionTouchStartX = Number(touch.clientX) || 0;
    this._optionTouchStartY = Number(touch.clientY) || 0;
    this._optionDragOffset = 0;
    this._optionDragging = true;
    this.setOptionVisualState(0, 'none', 1, 'none');
  },

  handleOptionTouchMove(e) {
    if (!this._optionDragging) {
      return;
    }

    const touch = e && e.touches && e.touches[0];
    const startX = this._optionTouchStartX;
    const startY = this._optionTouchStartY;

    if (!touch || (!startX && !startY)) {
      return;
    }

    const deltaX = (Number(touch.clientX) || 0) - startX;
    const deltaY = (Number(touch.clientY) || 0) - startY;

    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 12) {
      return;
    }

    const offset = Math.max(0, deltaY);
    this._optionDragOffset = offset;
    this.setOptionVisualState(offset, 'none', getDrawerBackdropProgress(offset), 'none');
  },

  finishOptionTouch(e) {
    const touch = e && e.changedTouches && e.changedTouches[0];
    const startX = this._optionTouchStartX;
    const startY = this._optionTouchStartY;
    const offset = this._optionDragOffset || 0;

    this.resetOptionDragState();

    if (!touch || (!startX && !startY)) {
      this.setOptionVisualState(0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      return;
    }

    const deltaX = (Number(touch.clientX) || 0) - startX;
    const deltaY = (Number(touch.clientY) || 0) - startY;

    if (shouldCloseDrawer(deltaX, deltaY)) {
      if (this.closeOptionDrawer() === false) {
        this.setOptionVisualState(0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      }
      return;
    }

    if (offset > 0) {
      this.setOptionVisualState(0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      return;
    }

    this.setOptionVisualState(0, DRAWER_PANEL_TRANSITION, 1, DRAWER_BACKDROP_TRANSITION);
  },

  handleOptionTouchEnd(e) {
    this.finishOptionTouch(e);
  },

  handleOptionTouchCancel(e) {
    this.finishOptionTouch(e);
  },

  // 系统侧滑/返回拦截：抽屉打开时先关抽屉，不离开页面
  getOpenOverlayClosers() {
    const list = [];
    if (this.data.optionDrawerVisible) {
      list.push(() => this.closeOptionDrawer());
    }
    return list;
  },

  /**
   * Fetch OriRefNo list for the selected device (协同工作 only).
   */
  fetchOriRefNoList(deviceId) {
    wx.showLoading({ title: '加载工单...' });

    requestApplicationApi('GetNoServiceOriRefNoList', {
      deviceId
    }).then((result) => {
      const data = result && result.data ? result.data : {};
      const list = Array.isArray(data.list) ? data.list : [];
      const displayList = list.map((item) => {
        const oriRefNo = item.oriRefNo || item.OriRefNo || '';
        const refNo = item.refNo || item.RefNo || '';
        return oriRefNo + (refNo ? ' / ' + refNo : '');
      });

      this.setData({
        oriRefNoList: list,
        oriRefNoDisplayList: displayList,
        oriRefNoIndex: -1,
        selectedOriRefNo: '',
        showOriRefNo: true
      });
    }).catch(() => {
      wx.showToast({ title: '加载工单号失败', icon: 'none' });
      this.setData({ showOriRefNo: true });
    }).finally(() => {
      wx.hideLoading();
    });
  },

  /**
   * OriRefNo picker change handler.
   */
  onOriRefNoChange(e) {
    this.clearActiveField('oriRefNo');
    const index = parseInt(e.detail.value, 10);
    const item = this.data.oriRefNoList[index];
    if (!item) {
      return;
    }

    this.setData({
      oriRefNoIndex: index,
      selectedOriRefNo: item.oriRefNo || item.OriRefNo || ''
    });
  },

  /**
   * Target address input handler.
   */
  onTargetAddressInput(e) {
    this.setData({ targetAddress: e.detail.value || '' });
  },

  /**
   * Work content input handler.
   */
  onWorkContentInput(e) {
    this.setData({ workContent: e.detail.value || '' });
  },

  // --- Field focus glow (单一高亮态：同一时刻只允许一个字段外发光) ---

  setActiveField(fieldKey) {
    const next = fieldKey || '';
    if (this.data.activeFieldKey === next) {
      return;
    }
    this.setData({ activeFieldKey: next });
  },

  clearActiveField(fieldKey) {
    const next = fieldKey || '';
    if (next && this.data.activeFieldKey !== next) {
      return;
    }
    if (!next && !this.data.activeFieldKey) {
      return;
    }
    this.setData({ activeFieldKey: '' });
  },

  onFieldFocus(e) {
    this.setActiveField((e.currentTarget && e.currentTarget.dataset && e.currentTarget.dataset.field) || '');
  },

  onFieldBlur(e) {
    this.clearActiveField((e.currentTarget && e.currentTarget.dataset && e.currentTarget.dataset.field) || '');
  },

  onPickerFieldTap(e) {
    this.setActiveField((e.currentTarget && e.currentTarget.dataset && e.currentTarget.dataset.field) || '');
    // 标记"刚点击字段"，阻止本次 tap 冒泡到 page 时被 onPageTap 误清高亮
    this._fieldJustTapped = true;
    if (this._fieldJustTappedTimer) {
      clearTimeout(this._fieldJustTappedTimer);
    }
    this._fieldJustTappedTimer = setTimeout(() => {
      this._fieldJustTapped = false;
      this._fieldJustTappedTimer = null;
    }, 60);
  },

  // picker 取消选择（点外面/返回）时清掉对应字段的高亮
  onPickerCancel(e) {
    this.clearActiveField((e.currentTarget && e.currentTarget.dataset && e.currentTarget.dataset.field) || '');
  },

  // 点击页面空白区域清空高亮：用于 disabled picker（点击高亮但不出抽屉，无 change/cancel 事件）的残留清理
  onPageTap() {
    if (this._fieldJustTapped) {
      return;
    }
    this.clearActiveField('');
  },

  /**
   * Validate the form based on the selected service type.
   * Returns an error message string, or empty string if valid.
   */
  validateForm() {
    const type = this.data.selectedServiceType;

    if (!type) {
      return '请选择服务类型';
    }

    if (this.data.unclosedCount > 10) {
      return '你本人未关闭派工数量超10件，请完成以前派工后再派';
    }

    switch (type) {
      case '协同工作':
        if (!this.data.selectedCustomerName) {
          return '请选择客户';
        }
        if (!this.data.selectedDeviceId) {
          return '请选择设备';
        }
        if (!this.data.selectedOriRefNo) {
          return '请选择原始工单号';
        }
        break;

      case '培训学习':
        if (!this.data.targetAddress.trim()) {
          return '请输入目标地址';
        }
        break;

      case '库房':
        if (this.data.warehouseIndex < 0) {
          return '请选择库房';
        }
        break;

      case '第三方':
        if (!this.data.selectedCustomerName) {
          return '请选择客户';
        }
        break;

      case '非特定出差':
        if (!this.data.userType) {
          return '请选择用户类型';
        }
        if (this.data.userType === 'TM') {
          if (!this.data.selectedCustomerName) {
            return '请选择客户';
          }
          if (!this.data.selectedDeviceId) {
            return '请选择设备';
          }
        } else if (this.data.userType === 'TC') {
          if (!this.data.selectedCustomerName) {
            return '请选择客户';
          }
        } else if (this.data.userType === 'FT') {
          if (!this.data.targetAddress.trim()) {
            return '请输入目标地址';
          }
        }
        break;
    }

    if (!this.data.workContent.trim()) {
      return '请输入工作内容';
    }

    return '';
  },

  /**
   * Build the submit data payload based on form state.
   */
  buildSubmitData() {
    const type = this.data.selectedServiceType;

    const payload = {
      serviceType: type,
      workContent: this.data.workContent.trim()
    };

    switch (type) {
      case '协同工作':
        payload.customerName = this.data.selectedCustomerName;
        payload.customerId = this.data.selectedCustomerId;
        payload.deviceId = this.data.selectedDeviceId;
        payload.deviceModel = this.data.selectedDeviceModel;
        payload.oriRefNo = this.data.selectedOriRefNo;
        break;

      case '培训学习':
        payload.targetAddress = this.data.targetAddress.trim();
        break;

      case '库房':
        payload.warehouse = WAREHOUSE_LIST[this.data.warehouseIndex];
        break;

      case '第三方':
        payload.customerName = this.data.selectedCustomerName;
        payload.customerId = this.data.selectedCustomerId;
        break;

      case '非特定出差':
        payload.userType = this.data.userType;
        if (this.data.userType === 'TM') {
          payload.customerName = this.data.selectedCustomerName;
          payload.customerId = this.data.selectedCustomerId;
          payload.deviceId = this.data.selectedDeviceId;
          payload.deviceModel = this.data.selectedDeviceModel;
        } else if (this.data.userType === 'TC') {
          payload.customerName = this.data.selectedCustomerName;
          payload.customerId = this.data.selectedCustomerId;
        } else if (this.data.userType === 'FT') {
          payload.targetAddress = this.data.targetAddress.trim();
        }
        break;
    }

    return payload;
  },

  /**
   * Submit button tap handler.
   */
  onSubmit() {
    if (this.data.submitting) {
      return;
    }

    const error = this.validateForm();
    if (error) {
      wx.showModal({
        title: '提示',
        content: error,
        showCancel: false
      });
      return;
    }

    wx.showModal({
      title: '确认提交',
      content: '确定要提交此非维修派工申请吗？',
      confirmText: '确定',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm) {
          this.doSubmit();
        }
      }
    });
  },

  /**
   * Perform the actual submission.
   */
  doSubmit() {
    this.setData({ submitting: true });

    const payload = this.buildSubmitData();

    requestApplicationApi('SaveNoServiceApply', payload).then((result) => {
      this.setData({ submitting: false });
      wx.showModal({
        title: '提交成功',
        content: result.msg || '非维修派工申请已成功提交',
        showCancel: false,
        success: () => {
          wx.navigateBack();
        }
      });
    }).catch((err) => {
      this.setData({ submitting: false });
      wx.showModal({
        title: '提交失败',
        content: err && err.message ? err.message : '提交失败，请重试',
        showCancel: false
      });
    });
  }
}, {"title":"非维修派工申请","customNavigation":true}));
