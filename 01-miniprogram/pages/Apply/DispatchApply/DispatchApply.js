const { getNavLayout } = require('../common/nav-layout');
const auth = require('../../../utils/auth');
const ENTER_DELAY_MS = 220;
// 入场动画最长 840ms（enter-depth-far），动画结束后关闭 transform 过渡，避免点击输入/选择框时 reflow 触发卡片弹动
const ENTER_MOTION_DONE_DELAY_MS = 900;

function getApiBaseUrl() {
  return getApp()?.globalData?.apiBaseUrl || wx.getStorageSync('domainName') || '';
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
      reject(new Error('请先登录'));
      return;
    }

    wx.request({
      url: apiBaseUrl + '/api/ApplicationAcceptance/' + action,
      method: 'POST',
      header: { 'content-type': 'application/json' },
      data: Object.assign({ sessionId }, data || {}),
      success: (res) => {
        // 仅接受 HTTP 成功且业务明确成功，避免错误页或异常响应被当作保存完成。
        if (!(res.statusCode >= 200 && res.statusCode < 300)) {
          reject(new Error('请求失败 (' + res.statusCode + ')'));
          return;
        }
        const result = res.data;
        if (!result || typeof result !== 'object' || Array.isArray(result)) {
          reject(new Error('服务返回格式不正确'));
          return;
        }
        if (result.success !== true) {
          reject(new Error(result.msg || '请求失败'));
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
    pageTitle: '\u7ef4\u4fee\u53d7\u7406',
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',

    // Enter animation
    isEntered: false,
    enterMotionDone: false,

    // Active field highlight (focus glow)
    activeFieldKey: '',

    // Search
    keywords: '',

    // Customer dropdown
    customerList: [],
    customerNames: [],
    customerIndex: -1,
    selectedCustomerId: '',

    // Device dropdown
    modelList: [],
    modelNames: [],
    modelIndex: -1,
    selectedSApparatusID: '',

    // Apply source dropdown
    sourceOptions: ['医院报修', '厂家派单', '残件受付', '代理商报修', 'CMC800报修', '维修商务报修', '维修营业报修'],
    sourceIndex: -1,

    // OriRefNo dropdown
    oriRefNoList: [],
    oriRefNoNames: [],
    oriRefNoIndex: -1,
    showOriRefNo: false,

    // Alert
    showRefNoAlert: false,
    refNoAlertText: '该设备有未完成的残件，默认按残件派工！请选择正确的OriRefNo！如果不是同一故障，请在下面《受付来源》处选择正确的来源。',

    // Contact info
    contactName: '',
    positionOptions: ['院长', '科主任', '医师', '设备科长', '工程师', '技师', '其他'],
    positionIndex: -1,
    contactPhone: '',

    // PHILIPS fields
    showPhilips: false,
    swo: '',
    swoDate: '',

    // Note
    note: '',

    // Submit button visibility
    showSubmitBtn: true,

    // Producer (internal state)
    producer: '',

    // Loading state
    submitting: false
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

  // --- Input handlers ---

  onKeywordsInput(e) {
    this.setData({ keywords: e.detail.value || '' });
  },

  onContactNameInput(e) {
    this.setData({ contactName: e.detail.value || '' });
  },

  onContactPhoneInput(e) {
    this.setData({ contactPhone: e.detail.value || '' });
  },

  onSwoInput(e) {
    this.setData({ swo: e.detail.value || '' });
  },

  onSwoDateChange(e) {
    this.clearActiveField('swoDate');
    this.setData({ swoDate: e.detail.value || '' });
  },

  onNoteInput(e) {
    this.setData({ note: e.detail.value || '' });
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
    // 标记"刚点击字段"，阻止本次 tap 冒泡到 page 时被 onPageTap 误清高亮；
    // 正常 picker 随后弹出抽屉由 change/cancel 清，disabled picker / input 由后续点空白（onPageTap）清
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

  // --- Keyword search ---

  onKeywordSearch() {
    const keywords = this.data.keywords.trim();
    if (!keywords) {
      this.setData({
        customerList: [],
        customerNames: [],
        customerIndex: -1,
        selectedCustomerId: '',
        modelList: [],
        modelNames: [],
        modelIndex: -1,
        selectedSApparatusID: ''
      });
      return;
    }

    this.setData({
      modelList: [],
      modelNames: [],
      modelIndex: -1,
      selectedSApparatusID: ''
    });

    wx.showLoading({ title: '查询中...' });
    requestApplicationApi('SearchCustomers', {
      keyword: keywords
    }).then((result) => {
      const data = result && result.data ? result.data : {};
      const list = Array.isArray(data.list) ? data.list : [];
      const names = list.map((item) => item.displayText || item.customerName || item.customerId || '');
      this.setData({
        customerList: list,
        customerNames: names,
        customerIndex: -1,
        selectedCustomerId: ''
      });
    }).catch((err) => {
      wx.showToast({ title: err && err.message ? err.message : '查询失败，请重试', icon: 'none' });
    }).finally(() => {
      wx.hideLoading();
    });
  },

  // --- Customer selection ---

  onCustomerChange(e) {
    this.clearActiveField('customer');
    const index = Number(e.detail.value);
    const customer = this.data.customerList[index];
    if (!customer) return;

    const customerId = customer.customerId || customer.CustomerID || '';

    this.setData({
      customerIndex: index,
      selectedCustomerId: customerId
    });

    this.getApparatusModel(customerId);
  },

  // --- Get device list ---

  getApparatusModel(customerId) {
    wx.showLoading({ title: '加载设备...' });
    requestApplicationApi('GetCustomerDevices', {
      customerId
    }).then((result) => {
      const data = result && result.data ? result.data : {};
      const list = Array.isArray(data.list) ? data.list : [];
      const names = list.map((item) => item.displayText || item.apparatusModel || item.sApparatusId || '');
      this.setData({
        modelList: list,
        modelNames: names,
        modelIndex: -1,
        selectedSApparatusID: ''
      });
    }).catch((err) => {
      wx.showToast({ title: err && err.message ? err.message : '加载设备失败', icon: 'none' });
      this.setData({
        modelList: [],
        modelNames: [],
        modelIndex: -1,
        selectedSApparatusID: ''
      });
    }).finally(() => {
      wx.hideLoading();
    });
  },

  // --- Device selection ---

  onModelChange(e) {
    this.clearActiveField('model');
    const index = Number(e.detail.value);
    const model = this.data.modelList[index];
    if (!model) return;

    const sApparatusId = model.sApparatusId || model.SApparatusID || '';

    this.setData({
      modelIndex: index,
      selectedSApparatusID: sApparatusId
    });

    this.getMaintenanceRelate(sApparatusId);
  },

  // --- Check device status (contact, PHILIPS, duplicates, parts) ---

  getMaintenanceRelate(sApparatusID) {
    wx.showLoading({ title: '检查设备...' });
    requestApplicationApi('GetMaintenanceRelate', {
      sApparatusId: sApparatusID
    }).then((result) => {
      const data = result && result.data ? result.data : {};
      const duplicateCount = Number(data.ccNoCount || 0);
      const contacts = data.contact && Array.isArray(data.contact.root) ? data.contact.root : [];
      const oriList = data.orirefno && Array.isArray(data.orirefno.root) ? data.orirefno.root : [];
      const philipsList = data.philips && Array.isArray(data.philips.root) ? data.philips.root : [];

      if (duplicateCount === 0) {
        const nextState = { showSubmitBtn: true };

        if (contacts.length > 0) {
          const c = contacts[0];
          const contactTitle = c.contactTitle || c.联系人职务 || '';
          const posIdx = this.data.positionOptions.indexOf(contactTitle);
          nextState.contactName = c.contactName || c.联系人姓名 || '';
          nextState.contactPhone = c.contactPhone || c.联系人电话 || '';
          nextState.positionIndex = posIdx >= 0 ? posIdx : -1;
        }

        if (Number(data.tatol || 0) === 0) {
          nextState.showRefNoAlert = false;
          nextState.showOriRefNo = false;
          nextState.oriRefNoList = [];
          nextState.oriRefNoNames = [];
          nextState.oriRefNoIndex = -1;
          nextState.sourceIndex = -1;
        } else {
          const oriNames = oriList.map((item) => item.oriRefNo || item.OriRefNo || '');
          const sourceIdx = this.data.sourceOptions.indexOf('残件受付');
          nextState.showRefNoAlert = true;
          nextState.refNoAlertText = '该设备有未完成的残件，默认按残件派工！请选择正确的OriRefNo！如果不是同一故障，请在下面《受付来源》处选择正确的来源。';
          nextState.showOriRefNo = true;
          nextState.oriRefNoList = oriList;
          nextState.oriRefNoNames = oriNames;
          nextState.oriRefNoIndex = -1;
          nextState.sourceIndex = sourceIdx >= 0 ? sourceIdx : -1;
        }

        // 对齐旧页：旧页对 philips 结果集循环覆盖，以最后一行 Producer 为准
        const producer = philipsList.length > 0 ? (philipsList[philipsList.length - 1].producer || philipsList[philipsList.length - 1].Producer || '') : '';
        const applysource = nextState.sourceIndex >= 0 ? this.data.sourceOptions[nextState.sourceIndex] : (this.data.sourceIndex >= 0 ? this.data.sourceOptions[this.data.sourceIndex] : '');
        nextState.producer = producer;
        nextState.showPhilips = producer === 'PHILIPS' || applysource === '厂家派单';

        this.setData(nextState);
      } else {
        wx.showModal({
          title: '提示',
          content: '已有报修案件正在处理中！请不要重复受付。',
          showCancel: false
        });
        this.setData({ showSubmitBtn: false });
      }
    }).catch((err) => {
      wx.showToast({ title: err && err.message ? err.message : '检查设备失败', icon: 'none' });
    }).finally(() => {
      wx.hideLoading();
    });
  },

  // --- Source selection ---

  onSourceChange(e) {
    this.clearActiveField('source');
    const index = Number(e.detail.value);
    this.setData({ sourceIndex: index });

    const selectedSource = this.data.sourceOptions[index];

    if (selectedSource === '残件受付') {
      this.getOriRefNoList();
    } else {
      this.setData({
        showRefNoAlert: false,
        showOriRefNo: false
      });
    }

    if (selectedSource === '厂家派单') {
      this.setData({ showPhilips: true });
    } else {
      if (this.data.producer !== 'PHILIPS') {
        this.setData({ showPhilips: false });
      }
    }
  },

  // --- Get OriRefNo list ---

  getOriRefNoList() {
    const sApparatusID = this.data.selectedSApparatusID;
    if (!sApparatusID) return;

    requestApplicationApi('GetMaintenanceOriRefNoList', {
      sApparatusId: sApparatusID
    }).then((result) => {
      const data = result && result.data ? result.data : {};
      const list = Array.isArray(data.list) ? data.list : (Array.isArray(data.root) ? data.root : []);

      if (Number(data.tatol || 0) === 0) {
        this.setData({
          showRefNoAlert: true,
          showOriRefNo: false,
          refNoAlertText: '此设备没有可受付残件!',
          oriRefNoList: [],
          oriRefNoNames: [],
          oriRefNoIndex: -1
        });
      } else {
        const oriNames = list.map((item) => item.oriRefNo || item.OriRefNo || '');
        this.setData({
          showRefNoAlert: false,
          showOriRefNo: true,
          oriRefNoList: list,
          oriRefNoNames: oriNames,
          oriRefNoIndex: -1
        });
      }
    }).catch((err) => {
      wx.showToast({ title: err && err.message ? err.message : '获取残件列表失败', icon: 'none' });
    });
  },

  // --- OriRefNo selection ---

  onOriRefNoChange(e) {
    this.clearActiveField('oriRefNo');
    this.setData({ oriRefNoIndex: Number(e.detail.value) });
  },

  // --- Position selection ---

  onPositionChange(e) {
    this.clearActiveField('position');
    this.setData({ positionIndex: Number(e.detail.value) });
  },

  // --- Submit ---

  onSubmit() {
    if (this.data.submitting) return;

    // Validation
    const errors = [];

    if (!this.data.selectedSApparatusID) {
      errors.push('请选择设备！');
    }

    const applysource = this.data.sourceIndex >= 0 ? this.data.sourceOptions[this.data.sourceIndex] : '';

    if (applysource === '残件受付' && this.data.oriRefNoIndex < 0) {
      errors.push('残件受付,必须选择母号码！');
    }

    if (!this.data.contactName || this.data.positionIndex < 0 || !this.data.contactPhone) {
      errors.push('联系人信息不完整！');
    }

    if (errors.length > 0) {
      wx.showModal({
        title: '提示',
        content: errors.join('\n'),
        showCancel: false
      });
      return;
    }

    // Confirmation
    wx.showModal({
      title: '确认',
      content: '确实要保存维修受付吗？',
      success: (res) => {
        if (res.confirm) {
          this.doSave();
        } else {
          wx.showToast({ title: '已取消保存', icon: 'none' });
        }
      }
    });
  },

  doSave() {
    this.setData({ submitting: true });

    const applysource = this.data.sourceIndex >= 0 ? this.data.sourceOptions[this.data.sourceIndex] : '';
    const oriRefNo = this.data.oriRefNoIndex >= 0 && this.data.oriRefNoList[this.data.oriRefNoIndex]
      ? (this.data.oriRefNoList[this.data.oriRefNoIndex].oriRefNo || this.data.oriRefNoList[this.data.oriRefNoIndex].OriRefNo || '')
      : '';
    const contactselect = this.data.positionIndex >= 0 ? this.data.positionOptions[this.data.positionIndex] : '';

    wx.showLoading({ title: '保存中...' });
    requestApplicationApi('SaveMaintenanceAcceptance', {
      sApparatusId: this.data.selectedSApparatusID,
      applySource: applysource,
      oriRefNo: oriRefNo,
      contactName: this.data.contactName,
      contactTitle: contactselect,
      contactPhone: this.data.contactPhone,
      note: this.data.note,
      swo: this.data.swo,
      swoDate: this.data.swoDate
    }).then((result) => {
      wx.showModal({
        title: '提示',
        content: result.msg || '操作完成',
        showCancel: false,
        success: () => {
          wx.navigateBack();
        }
      });
    }).catch((err) => {
      wx.showModal({
        title: '错误',
        content: err && err.message ? err.message : '保存时出错，请返回重试！',
        showCancel: false
      });
    }).finally(() => {
      wx.hideLoading();
      this.setData({ submitting: false });
    });
  }
}, {"title":"维修受付","customNavigation":true}));
