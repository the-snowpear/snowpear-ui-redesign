const app = getApp();
const { getNavLayout } = require('../common/nav-layout');
const auth = require('../../../utils/auth');
const ENTER_DELAY_MS = 220;
// 入场动画最长 840ms（enter-depth-far），动画结束后关闭 transform 过渡，避免点击输入/选择框时 reflow 触发卡片弹动
const ENTER_MOTION_DONE_DELAY_MS = 900;
// 页面路由：登录态检测与登录后回跳使用
const PAGE_ROUTE = 'pages/Apply/VisitPlanApply/VisitPlanApply';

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
      reject(new Error('未配置服务地址'));
      return;
    }

    if (!sessionId) {
      const err = new Error('请先登录');
      err.resultType = 'session_invalid';
      reject(err);
      return;
    }

    wx.request({
      url: apiBaseUrl + '/api/ApplicationAcceptance/' + action,
      method: 'POST',
      header: { 'content-type': 'application/json' },
      data: Object.assign({ sessionId }, data || {}),
      success: (res) => {
        // HTTP 非 2xx 或响应不是 JSON 对象时不能当成成功（旧页 jQuery 会走 error 分支）
        if (!res || res.statusCode < 200 || res.statusCode >= 300 || !res.data || typeof res.data !== 'object') {
          reject(new Error('服务响应异常，请稍后重试'));
          return;
        }
        const result = res.data;
        // 必须明确 success === true 才算成功；失败结果带 resultType，供页面识别登录失效
        if (result.success !== true) {
          const err = new Error(result.msg || '请求失败');
          err.resultType = result.resultType || '';
          reject(err);
          return;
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
    pageTitle: '\u5de5\u4f5c\u8ba1\u5212\u7533\u8bf7',
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',

    // 登录态（auth-state 组件）：checking / authenticated / unavailable
    authState: 'checking',
    authMessage: '',

    // Search
    keyword: '',

    // Customer
    customerList: [],
    customerNames: [],
    customerIndex: -1,

    // Device
    deviceList: [],
    deviceNames: [],
    deviceIndex: -1,

    // Targets
    generalTarget: '',
    periodicalTarget: '',

    // Schedule
    scheduleDate: '',

    // Plan type: 0 = 现状执行(进行中), 1 = 未来执行(未来)；提交值对齐旧页 option value：进行中/未来
    planTypeNames: ['现状执行(进行中)', '未来执行(未来)'],
    planTypeValues: ['进行中', '未来'],
    planTypeIndex: 0,

    // Textareas
    obstacle: '',
    measures: '',

    // Submit state
    submitting: false,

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
    this.ensurePageAuth();
  },

  onReady() {
    this._pageReady = true;
    this.scheduleContentEnter();
  },

  onShow() {
    if (this._pageReady) {
      this.scheduleContentEnter();
    }
    this.ensurePageAuth();
  },

  onHide() {
    this.clearEnterTimer();
    this.setData({ isEntered: false, enterMotionDone: false });
  },

  onUnload() {
    this._disposed = true;
    this.clearEnterTimer();
    if (this._fieldJustTappedTimer) {
      clearTimeout(this._fieldJustTappedTimer);
      this._fieldJustTappedTimer = null;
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

  // ---------- 登录态检测（auth-state 组件，对齐 TravelList 模式） ----------

  ensurePageAuth(options = {}) {
    const foreground = auth.getForegroundVersion();
    if (this._authEntryTask && this._authEntryForeground === foreground) return this._authEntryTask;
    this._authEntryForeground = foreground;
    const attempt = this._authAttempt = (this._authAttempt || 0) + 1;
    const isCurrent = () => !this._disposed && attempt === this._authAttempt;
    const task = (async () => {
      const ok = await auth.ensureAuthorizedPage({
        route: PAGE_ROUTE,
        force: !!options.force,
        isCurrent,
        onStateChange: (state) => {
          // 已进入过页面后，后台续期检测的 checking 状态不再打断表单显示
          if (isCurrent() && (state.status !== 'checking' || !this._authResolved)) {
            this.setData({ authState: state.status, authMessage: state.msg || '' });
          }
        }
      });
      if (ok && isCurrent()) {
        this._authResolved = true;
      }
      return ok;
    })().finally(() => { if (this._authEntryTask === task) this._authEntryTask = null; });
    this._authEntryTask = task;
    return task;
  },

  retryAuth() {
    return this.ensurePageAuth({ force: true });
  },

  // 请求返回登录失效时统一跳登录页；返回 true 表示已接管
  handleAuthFailure(err) {
    if (err && auth.isAuthFailure(err)) {
      auth.handleUnauthorized({ route: PAGE_ROUTE, message: err.message });
      return true;
    }
    return false;
  },

  // ---------- Helpers ----------

  getSelectedDeviceId() {
    const device = this.data.deviceList[this.data.deviceIndex];
    return device ? (device.sApparatusId || device.Value || device.value || device.Id || device.id || '') : '';
  },

  getSelectedCustomerId() {
    const customer = this.data.customerList[this.data.customerIndex];
    return customer ? (customer.customerId || customer.Value || customer.value || customer.Id || customer.id || '') : '';
  },

  /**
   * Strip HTML tags and collapse whitespace.
   */
  getHtmlText(html) {
    if (!html) return '';
    return html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  },

  // ---------- Search ----------

  onKeywordInput(e) {
    this.setData({ keyword: e.detail.value || '' });
  },

  onSearch() {
    const keyword = this.data.keyword.trim();
    if (!keyword) {
      wx.showToast({ title: '请输入关键字', icon: 'none' });
      return;
    }
    this.loadCustomerList(keyword);
  },

  loadCustomerList(keyword) {
    wx.showLoading({ title: '搜索中...' });

    requestApplicationApi('SearchCustomers', {
      keyword
    }).then((result) => {
      const data = result && result.data ? result.data : {};
      const list = Array.isArray(data.list) ? data.list : [];
      if (!list.length) {
        wx.showToast({ title: '未找到匹配客户', icon: 'none' });
        this.setData({
          customerList: [],
          customerNames: [],
          customerIndex: -1,
          deviceList: [],
          deviceNames: [],
          deviceIndex: -1,
          generalTarget: '',
          periodicalTarget: ''
        });
        return;
      }

      const names = list.map((item) => item.displayText || item.customerName || item.customerId || '');

      this.setData({
        customerList: list,
        customerNames: names,
        customerIndex: -1,
        deviceList: [],
        deviceNames: [],
        deviceIndex: -1,
        generalTarget: '',
        periodicalTarget: ''
      });
    }).catch((err) => {
      if (this.handleAuthFailure(err)) return;
      wx.showToast({ title: '搜索失败，请重试', icon: 'none' });
    }).finally(() => {
      wx.hideLoading();
    });
  },

  // ---------- Customer Change ----------

  onCustomerChange(e) {
    this.clearActiveField('customer');
    const index = Number(e.detail.value);
    this.setData({
      customerIndex: index,
      deviceList: [],
      deviceNames: [],
      deviceIndex: -1,
      generalTarget: '',
      periodicalTarget: ''
    });
    this.loadDeviceList(index);
  },

  loadDeviceList(customerIndex) {
    const customer = this.data.customerList[customerIndex];
    if (!customer) return;

    const customerId = customer.customerId || customer.Value || customer.value || customer.Id || customer.id || '';
    if (!customerId) return;

    wx.showLoading({ title: '加载设备...' });

    requestApplicationApi('GetCustomerDevices', {
      customerId
    }).then((result) => {
      const data = result && result.data ? result.data : {};
      const list = Array.isArray(data.list) ? data.list : [];
      const names = list.map((item) => item.displayText || item.apparatusModel || item.sApparatusId || '');

      this.setData({
        deviceList: list,
        deviceNames: names,
        deviceIndex: -1,
        generalTarget: '',
        periodicalTarget: ''
      });
    }).catch((err) => {
      if (this.handleAuthFailure(err)) return;
      wx.showToast({ title: '加载设备失败', icon: 'none' });
    }).finally(() => {
      wx.hideLoading();
    });
  },

  // ---------- Device Change ----------

  onDeviceChange(e) {
    this.clearActiveField('device');
    const index = Number(e.detail.value);
    this.setData({ deviceIndex: index });
    this.loadTargets(index);
    this.judgeOnlyPlanOne();
    this.judgeInprogressOne();
  },

  loadTargets(deviceIndex) {
    const device = this.data.deviceList[deviceIndex];
    if (!device) return;

    const deviceId = device.sApparatusId || device.Value || device.value || device.Id || device.id || '';
    if (!deviceId) return;

    requestApplicationApi('GetPlanGeneralTarget', {
      modelId: deviceId
    }).then((result) => {
      const data = result && result.data ? result.data : {};
      this.setData({ generalTarget: data.value || '' });
    }).catch((err) => { this.handleAuthFailure(err); });

    requestApplicationApi('GetPlanPeriodicalTarget', {
      modelId: deviceId
    }).then((result) => {
      const data = result && result.data ? result.data : {};
      this.setData({ periodicalTarget: data.value || '' });
    }).catch((err) => { this.handleAuthFailure(err); });
  },

  // ---------- Periodical Target Input ----------

  onPeriodicalTargetInput(e) {
    this.setData({ periodicalTarget: e.detail.value || '' });
  },

  // ---------- Date Change ----------

  onDateChange(e) {
    this.clearActiveField('scheduleDate');
    this.setData({ scheduleDate: e.detail.value || '' });
    this.judgeOnlyPlanOne();
  },

  // ---------- Plan Type Change ----------

  onPlanTypeChange(e) {
    this.clearActiveField('planType');
    const index = Number(e.detail.value);
    this.setData({ planTypeIndex: index });
    this.judgeInprogressOne();
  },

  // ---------- Textareas ----------

  onObstacleInput(e) {
    this.setData({ obstacle: e.detail.value || '' });
  },

  onMeasuresInput(e) {
    this.setData({ measures: e.detail.value || '' });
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

  // ---------- Uniqueness Check: same device + same person + same day ----------

  judgeOnlyPlanOne() {
    const deviceId = this.getSelectedDeviceId();
    const scheduleDate = this.data.scheduleDate;
    if (!deviceId || !scheduleDate) return;

    requestApplicationApi('JudgeOnlyPlanOne', {
      modelId: deviceId,
      scheduleDate
    }).then((result) => {
      const data = result && result.data ? result.data : {};
      if (data.exists) {
        this.setData({ scheduleDate: '' });
        wx.showModal({
          title: '提示',
          content: '同一台设备、同一个人、同一天只能有一个计划！',
          showCancel: false
        });
      }
    }).catch((err) => { this.handleAuthFailure(err); });
  },

  // ---------- In-progress Check: device already has an in-progress plan ----------

  judgeInprogressOne() {
    const deviceId = this.getSelectedDeviceId();
    if (!deviceId) return;
    // 对齐旧页：仅当前选中“进行中”时才检查（已选“未来执行”不查也不弹）
    if (this.data.planTypeIndex !== 0) return;

    requestApplicationApi('JudgeInprogressOne', {
      modelId: deviceId
    }).then((result) => {
      const data = result && result.data ? result.data : {};
      if (data.exists) {
        this.setData({ planTypeIndex: 1 });
        wx.showModal({
          title: '提示',
          content: '该设备有申请人正在进行中的计划！新计划的状态为未来执行，请及时在计划详情处变更计划状态！',
          showCancel: false
        });
      }
    }).catch((err) => { this.handleAuthFailure(err); });
  },

  // ---------- Submit ----------

  onSubmit() {
    if (this.data.submitting) return;

    // Validation
    if (this.data.deviceIndex < 0) {
      wx.showModal({ title: '提示', content: '请选择设备', showCancel: false });
      return;
    }
    if (!this.data.scheduleDate) {
      wx.showModal({ title: '提示', content: '请选择计划日期', showCancel: false });
      return;
    }
    if (!this.data.obstacle.trim()) {
      wx.showModal({ title: '提示', content: '请填写阻碍信息', showCancel: false });
      return;
    }
    if (!this.data.measures.trim()) {
      wx.showModal({ title: '提示', content: '请填写执行措施', showCancel: false });
      return;
    }

    wx.showModal({
      title: '确认提交',
      content: '确定要提交此工作计划申请吗？',
      success: (res) => {
        if (res.confirm) {
          this.doSubmit();
        } else {
          // 对齐旧页：取消确认时给出反馈
          wx.showToast({ title: '已经取消了保存操作。', icon: 'none' });
        }
      }
    });
  },

  doSubmit() {
    this.setData({ submitting: true });
    wx.showLoading({ title: '提交中...' });

    const deviceId = this.getSelectedDeviceId();
    const customerId = this.getSelectedCustomerId();
    const planType = this.data.planTypeValues[this.data.planTypeIndex];
    const obstacle = this.getHtmlText(this.data.obstacle);
    const measuresTxt = this.getHtmlText(this.data.measures);

    requestApplicationApi('SaveVisitPlanApply', {
      modelId: deviceId,
      customerId,
      planType,
      scheduleDate: this.data.scheduleDate,
      generalTarget: this.data.generalTarget,
      periodicalTarget: this.data.periodicalTarget,
      scheduleInfo: obstacle,
      scheduleObjective: measuresTxt
    }).then((result) => {
      wx.hideLoading();
      this.setData({ submitting: false });
      wx.showModal({
        title: '提交成功',
        content: result.msg || '工作计划申请已提交成功。',
        showCancel: false,
        success: () => {
          wx.navigateBack({ delta: 2 });
        }
      });
    }).catch((err) => {
      wx.hideLoading();
      this.setData({ submitting: false });
      if (this.handleAuthFailure(err)) return;
      wx.showModal({
        title: '提交失败',
        content: err && err.message ? err.message : '提交失败，请重试',
        showCancel: false
      });
    });
  }
}, {"title":"工作计划申请","customNavigation":true}));
