const app = getApp();
const { getNavLayout } = require('../common/nav-layout');
const auth = require('../../../utils/auth');
const identity = require('../../../utils/identity');
const downloads = require('../../../utils/cache/downloads');
const formState = require('./form-state');

const DELIVERY_TYPES = ['\u8bf7\u9009\u62e9', '\u81ea\u63d0', '\u5feb\u9012', '\u822a\u7a7a', '\u4e2d\u94c1', '\u7269\u6d41', '\u6c7d\u8fd0'];
const SEARCH_TYPES = ['PartsNo', 'PartsName'];
const SEARCH_TYPE_LABELS = ['\u90e8\u54c1\u7f16\u53f7', '\u90e8\u54c1\u540d\u79f0'];
const MODE_SWITCH_DURATION = 320;
const TAB_TRANSITION_MS = 160;
const PENDING_OUTSTOCK_MESSAGE = '\u8be5\u6d3e\u5de5\u6709\u5f85\u51fa\u5e93\u7684\u90e8\u54c1\u7533\u8bf7\u5355\uff0c\u8bf7\u5728\u90e8\u54c1\u7533\u8bf7\u67e5\u8be2\u9875\u9762\u67e5\u8be2\u64cd\u4f5c\uff01';
const PENDING_OUTSTOCK_CHECK_FAILED = '\u6821\u9a8c\u5f85\u51fa\u5e93\u8bb0\u5f55\u5931\u8d25\uff0c\u8bf7\u7a0d\u540e\u91cd\u8bd5';
const PARTS_AUDIT_PAGE = '/pages/ReviewConfirmation/PartsAudit/PartsAudit';
const UPLOAD_ATTACHMENT_ENDPOINT = '/api/ApplicationAcceptance/UploadPartsApplyAttachment';

const SKELETON_ROWS = [0, 1, 2];
const SELF_PICKUP_INDEX = 1;
const DELIVERY_FILE_EXTENSIONS = []; // 旧页不限制业务附件格式。

function getApiBaseUrl() {
  return (app && app.globalData && app.globalData.apiBaseUrl) || wx.getStorageSync('domainName') || '';
}

function getSessionId() {
  return auth.getSessionId();
}



// wx.uploadFile 返回的 data 是字符串，统一解析为对象
function parseUploadResponse(raw) {
  if (!raw) {
    return {};
  }
  if (typeof raw === 'object') {
    return raw;
  }
  try {
    return JSON.parse(raw);
  } catch (e) {
    return {};
  }
}

function normalizeDeliveryAttachment(file, index) {
  var safe = file || {};
  var filePath = safe.path || safe.tempFilePath || '';
  var fileName = safe.name || ('attachment-' + (index + 1));
  var lowerName = fileName.toLowerCase();
  var extMatch = lowerName.match(/\.([a-z0-9]+)$/);

  return {
    id: 'delivery-' + Date.now() + '-' + index,
    fileName: fileName,
    filePath: filePath,
    fileType: extMatch ? extMatch[1] : '',
    isImage: /\.(png|jpg|jpeg|gif|bmp|webp)$/i.test(lowerName),
    isPdf: /\.pdf$/i.test(lowerName)
  };
}
function requestApplicationApi(action, data) {
  const apiBaseUrl = getApiBaseUrl();
  const sessionId = getSessionId();
  const context = auth.captureSessionContext();
  return new Promise((resolve, reject) => {
    if (!apiBaseUrl || !sessionId) { reject(new Error('登录状态已失效，请重新登录')); return; }
    wx.request({
      url: apiBaseUrl + (action.indexOf('/api/') === 0 ? action : '/api/ApplicationAcceptance/' + action),
      method: 'POST', data: Object.assign({ sessionId }, data || {}),
      header: { 'content-type': 'application/json' },
      success(res) {
        if (!auth.isCurrentSession(context)) {
          const error = new Error('请求上下文已失效'); error.discarded = true; reject(error); return;
        }
        const result = res.data;
        if ((res.statusCode && (res.statusCode < 200 || res.statusCode >= 300)) || !result || result.success !== true) {
          if (result && auth.isAuthFailure(result)) auth.handleUnauthorized({ context });
          reject(new Error(result && result.msg || '请求失败，请稍后重试')); return;
        }
        resolve(result);
      },
      fail(error) { reject(new Error(error.errMsg || '网络请求失败，请稍后重试')); }
    });
  });
}

function normalizeDispatchItem(item) {
  var safe = item || {};
  var refNo = safe.RefNo || safe.refNo || '';
  var customerName = safe.CustomerName || safe.customerName || '';
  var apparatusModel = safe.ApparatusModel || safe.apparatusModel || '';
  var dispatchDate = safe.DispatchDate || safe.dispatchDate || '';
  var sApparatusId = safe.SApparatusID || safe.sApparatusID || safe.sApparatusId || '';

  return Object.assign({}, safe, {
    RefNo: refNo,
    CustomerName: customerName,
    ApparatusModel: apparatusModel,
    DispatchDate: dispatchDate,
    SApparatusID: sApparatusId,
    refNo: refNo,
    customerName: customerName,
    apparatusModel: apparatusModel,
    dispatchDate: dispatchDate,
    sApparatusID: sApparatusId,
    sApparatusId: sApparatusId
  });
}

function getInputModeIndex(mode) {
  return mode === 'manual' ? 1 : 0;
}

function getModeIndicatorStyle(mode) {
  return 'transform: translateX(' + (getInputModeIndex(mode) * 100) + '%);';
}

function trimText(value) {
  return value == null ? '' : String(value).trim();
}

function readTextField(source, keys) {
  var safe = source || {};
  for (var i = 0; i < keys.length; i++) {
    if (Object.prototype.hasOwnProperty.call(safe, keys[i])) {
      var value = trimText(safe[keys[i]]);
      if (value) {
        return value;
      }
    }
  }
  return '';
}

function joinHistoryText(parts) {
  return parts.map(trimText).filter(Boolean).join(', ');
}

function normalizeApplyHistoryItem(item) {
  var safe = item || {};
  var partsName = readTextField(safe, ['PartsName', 'partsName']);
  var partsNo = readTextField(safe, ['PartsNo', 'partsNo']);
  var refNo = readTextField(safe, ['RefNo', 'refNo']);
  var applicant = readTextField(safe, ['Applicant', 'applicant', 'ApplyBy', 'applyBy', '\u7533\u8bf7\u4eba']);
  var applyDate = readTextField(safe, ['ApplyDate', 'applyDate', '\u7533\u8bf7\u65e5\u671f1', '\u7533\u8bf7\u65e5\u671f']);
  var trouble = readTextField(safe, ['TroubleDescription', 'troubleDescription', 'TroubleDescription1', 'troubleDescription1', 'FaultDescription', 'faultDescription']);

  return Object.assign({}, safe, {
    TitleText: joinHistoryText([partsName, partsNo]),
    ApplyText: joinHistoryText([refNo, applicant, applyDate]),
    TroubleText: trouble || '\u6682\u65e0\u6545\u969c\u63cf\u8ff0'
  });
}

function resolveUsageHistoryKind(typeText) {
  var type = trimText(typeText);
  if (!type) {
    return 'default';
  }
  if (type.indexOf('DOA') !== -1) {
    return 'doa';
  }
  if (type.indexOf('\u539f\u8fd4') !== -1 || type.indexOf('\u826f\u8fd4') !== -1) {
    return 'return';
  }
  if (type.indexOf('\u552e') !== -1) {
    return 'sold';
  }
  return 'default';
}

function getUsageHistoryToneClass(kind) {
  if (kind === 'sold') {
    return 'tone-sold';
  }
  if (kind === 'doa') {
    return 'tone-doa';
  }
  return '';
}

function normalizeUsageHistoryItem(item) {
  var safe = item || {};
  var refNo = readTextField(safe, ['RefNo', 'refNo']);
  var engineer = readTextField(safe, ['Engineer', 'engineer', 'Engineer1', 'engineer1', 'Worker', 'worker']);
  var partsName = readTextField(safe, ['PartsName', 'partsName']);
  var partsNo = readTextField(safe, ['PartsNo', 'partsNo']);
  var receiveDate = readTextField(safe, ['ReceiveDate', 'receiveDate', 'ReceiveDate1', 'receiveDate1']);
  var usageDate = readTextField(safe, ['UsageDate', 'usageDate']);
  var settleDate = readTextField(safe, ['SettleDate', 'settleDate', 'ClearDate', 'clearDate', '\u6d88\u8d26\u65e5\u671f1', '\u6d88\u8d26\u65e5\u671f']);
  var type = readTextField(safe, ['Type', 'type', 'UsageType', 'usageType', '\u6d88\u8d26\u7c7b\u578b']);
  var seriesNo = readTextField(safe, ['SeriesNo', 'seriesNo', 'SerialNo', 'serialNo', 'SN', 'sn']);
  var captcha = readTextField(safe, ['CAPTCHA', 'captcha', 'Captcha', 'QRNo', 'qrNo']);
  var kind = resolveUsageHistoryKind(type);
  var displayDate = receiveDate || usageDate;

  return Object.assign({}, safe, {
    Type: type,
    DisplayDate: displayDate,
    TitleText: joinHistoryText([partsName, partsNo]),
    SerialText: joinHistoryText([seriesNo || '-', captcha || '-']),
    ApplyText: joinHistoryText([refNo, engineer, displayDate]),
    SettleText: settleDate ? (type + '\uff0c' + settleDate) : type,
    usageKind: kind,
    toneClass: getUsageHistoryToneClass(kind)
  });
}

function normalizeSearchResultItem(item) {
  var safe = item || {};
  var partsName = readTextField(safe, ['PartsName', 'partsName']);
  var partsNo = readTextField(safe, ['PartsNo', 'partsNo']);

  // API JSON is camelCase by default, while the WXML template uses legacy field names.
  return Object.assign({}, safe, {
    PartsName: partsName,
    PartsNo: partsNo,
    partsName: partsName,
    partsNo: partsNo
  });
}

function filterUsageHistoryList(list, filter) {
  const selected = filter || {};
  const result = [];
  (Array.isArray(list) ? list : []).map(normalizeUsageHistoryItem).forEach(item => {
    // 旧 DisplayDataObj 是独立 if，顺序为售出、DOA、返回；组合状态按分支重复展示。
    if (selected.sold && item.Type.indexOf('售') !== -1) result.push(Object.assign({}, item, { toneClass: 'tone-sold' }));
    if (selected.doa && item.Type.indexOf('DOA') !== -1) result.push(Object.assign({}, item, { toneClass: 'tone-doa' }));
    if (selected.returned && (item.Type.indexOf('原返') !== -1 || item.Type.indexOf('良返') !== -1))
      result.push(Object.assign({}, item, { toneClass: '' }));
  });
  return result;
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth({
  data: {
    pageTitle: '\u7533\u8bf7\u90e8\u54c1',
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',

    // View state: 'list' or 'detail'
    currentView: 'list',
    loading: false,
    submitting: false,
    repairing: false,
    draftNotice: '',

    // Enter animation
    isEntered: false,

    // Active field highlight (focus glow)
    activeFieldKey: '',

    // Dispatch list
    skeletonRows: SKELETON_ROWS,
    dispatchList: [],

    // Selected dispatch
    selectedDispatch: null,

    // Tab state: 0=闁劌鎼ч悽瀹狀嚞, 1=閻㈠疇顕仦銉ュ坊, 2=娴ｈ法鏁ょ仦銉ュ坊
    activeTab: 0,
    activeTabIndex: 0,
    tabContentVisible: true,

    // Parts input mode: 'search' or 'manual'
    inputMode: 'search',
    modeTabIndicatorStyle: getModeIndicatorStyle('search'),
    partsModeStageStyle: '',
    partsModeAnimating: false,
    partsModeDirection: 'forward',
    partsModeContentVisible: true,

    // Search fields
    searchTypeOptions: SEARCH_TYPE_LABELS,
    searchTypeIndex: 0,
    searchKeyword: '',
    searchResults: [],
    searchDone: false,

    // 搜索结果列表显隐（对齐旧系统 HideClick）
    searchListVisible: true,

    // Manual input fields
    manualPartsName: '',
    manualPartsNo: '',
    manualQty: '',

    // Order array (items added for application)
    orderArray: [],

    // Delivery info
    deliveryTypeOptions: DELIVERY_TYPES,
    deliveryTypeIndex: 0,
    uploadFileExtensions: DELIVERY_FILE_EXTENSIONS,
    deliveryUploading: 0,
    expectedDate: '',
    expectedTime: '',
    consigneeName: '',
    consigneePhone: '',
    consigneeAddress: '',
    note: '',
    deliveryAttachments: [],
    uploadStatusText: '\u672a\u9009\u62e9\u6587\u4ef6',
    uploadProgressPercent: 0,

    // Tab 2: Application history
    applyHistory: [],
    historyLoading: false,
    historyError: '',

    // Tab 3: Usage history
    allUsageHistory: [],
    usageHistory: [],
    usageLoading: false,
    usageError: '',
    usageFilter: {
      sold: true,
      returned: true,
      doa: true
    }
  },

  onLoad: function () {
    this._sessionContext = auth.captureSessionContext();
    this._draftScope = { owner: identity.getOwnerKey(), env: identity.getEnvKey() };
    this._detailVersion = 0;
    this.setData(getNavLayout());
    this.saveUsedLog();
    this.fetchDispatchList();
  },

  onHide: function () { this.persistDraft(); },

  updateForm: function (patch) {
    this.setData(patch);
    this.persistDraft();
  },

  persistDraft: function () {
    const dispatch = this.data.selectedDispatch;
    const key = formState.draftKey(this._draftScope, dispatch && dispatch.RefNo);
    if (!key) return;
    try {
      const saved = require('../../../utils/form-drafts').write(key, { version: 1, form: formState.snapshot(this.data) });
      if (!saved.ok) throw new Error('草稿保存失败');
    } catch (error) {
      if (!this._draftWarningShown) {
        this._draftWarningShown = true;
        wx.showToast({ title: '草稿保存失败，请勿退出页面', icon: 'none' });
      }
    }
  },

  saveUsedLog: function () {
    // 复用公司文献页的旧 Uselog 迁移方式，登录人由后端会话解析。
    const device = { platform: 'miniprogram', width: '', height: '', mobile: '', phone: '', os: '', tablet: '' };
    try {
      const info = wx.getSystemInfoSync();
      const brand = trimText(info.brand), model = trimText(info.model);
      Object.assign(device, { platform: trimText(info.platform) || 'miniprogram',
        width: info.screenWidth == null ? '' : String(info.screenWidth),
        height: info.screenHeight == null ? '' : String(info.screenHeight),
        mobile: [brand, model].filter(Boolean).join(' '), phone: model, os: trimText(info.system),
        tablet: /ipad|tablet/i.test(model) ? model : '' });
    } catch (error) { /* 设备信息不可用时仍记录页面和账号。 */ }
    return requestApplicationApi('/api/Document/SaveUsedlog', Object.assign({ page: '/TQM/apply/PartsApply.html' }, device))
      .catch(() => {});
  },

  onUnload: function () {
    this.persistDraft();
    this._detailVersion = (this._detailVersion || 0) + 1;
    this._disposed = true;
    if (this._activeUploadTask) this._activeUploadTask.abort();
    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }

    if (this._partsModeTimer) {
      clearTimeout(this._partsModeTimer);
      this._partsModeTimer = null;
    }

    if (this._tabTimer) {
      clearTimeout(this._tabTimer);
      this._tabTimer = null;
    }

    if (this._fieldJustTappedTimer) {
      clearTimeout(this._fieldJustTappedTimer);
      this._fieldJustTappedTimer = null;
    }
  },

  triggerContentEnter: function () {
    if (this._enterTimer) {
      clearTimeout(this._enterTimer);
      this._enterTimer = null;
    }

    this.setData({ isEntered: false });
    this._enterTimer = setTimeout(() => {
      this._enterTimer = null;
      this.setData({ isEntered: true });
    }, 80);
  },

  goBack: function () {
    if (this.data.currentView === 'detail') {
      this.onBackToList();
      return;
    }
    wx.navigateBack();
  },

  // ============================
  // View 1: Dispatch List
  // ============================

fetchDispatchList: function () {
    var that = this;

    that.setData({ loading: true });

    requestApplicationApi('GetPartsApplicableDispatchList').then(function (result) {
      var data = result && result.data ? result.data : {};
      var list = Array.isArray(data.list) ? data.list.map(normalizeDispatchItem) : [];
      that.setData({
        dispatchList: list,
        loading: false
      }, function () {
        that.triggerContentEnter();
      });
    }).catch(function (err) {
      that.setData({ loading: false }, function () {
        that.triggerContentEnter();
      });
      wx.showModal({
        title: '\u63d0\u793a',
        content: err && err.message ? err.message : '\u83b7\u53d6\u6d3e\u5de5\u5217\u8868\u5931\u8d25\uff0c\u8bf7\u68c0\u67e5\u7f51\u7edc',
        showCancel: false
      });
    });
  },
  onSelectDispatch: function (e) {
    const dispatch = this.data.dispatchList[e.currentTarget.dataset.index];
    if (!dispatch || this._checkingDispatch || this.data.repairing) return;
    this._checkingDispatch = true;
    const version = this._detailVersion;
    return this.checkApplyOut(dispatch, () => {
      if (!this._disposed && version === this._detailVersion) this.enterDispatchDetail(dispatch);
    }, candidate => {
      if (!this._disposed && version === this._detailVersion) this.confirmRepairPartsApplyAuditFlow(dispatch, candidate);
    }).finally(() => { this._checkingDispatch = false; });
  },

  enterDispatchDetail: function (dispatch) {
    this.persistDraft();
    this._detailVersion = (this._detailVersion || 0) + 1;
    let form = formState.emptyForm(), restored = false;
    try {
      const key = formState.draftKey(this._draftScope, dispatch.RefNo);
      const draft = key && require('../../../utils/form-drafts').read(key);
      if (draft && draft.version === 1 && draft.form) { form = formState.snapshot(draft.form); restored = true; }
    } catch (error) { /* 损坏或不可读的草稿不影响重新申请。 */ }
    this.setData(Object.assign({}, form, {
      selectedDispatch: dispatch, currentView: 'detail', activeTab: 0, activeTabIndex: 0,
      tabContentVisible: true, searchResults: [], searchDone: false, searchListVisible: true,
      modeTabIndicatorStyle: getModeIndicatorStyle(form.inputMode), partsModeStageStyle: '',
      partsModeAnimating: false, partsModeDirection: 'forward', partsModeContentVisible: true,
      deliveryUploading: 0, submitting: false, uploadProgressPercent: 0,
      uploadStatusText: form.deliveryAttachments.length ? '已恢复附件选择' : '未选择文件',
      draftNotice: restored ? '已恢复本机草稿' : '填写内容自动保留为本机草稿',
      applyHistory: [], allUsageHistory: [], usageHistory: [], historyError: '', usageError: '',
      historyLoading: false, usageLoading: false
    }), () => {
      this.fetchApplyHistory(); this.fetchUsageHistory(); this.triggerContentEnter(); this.syncPartsModeStageHeight();
    });
  },
  checkApplyOut: function (dispatch, callback, pendingCallback) {
    return requestApplicationApi('CheckPendingOutstock', { refNo: dispatch.RefNo || dispatch.refNo || '' })
      .then(result => {
        if (this._disposed) return;
        const data = result.data || {};
        if (!data.exists) return callback();
        if (data.repairCandidate && typeof pendingCallback === 'function') pendingCallback(data.repairCandidate);
        else { wx.hideLoading(); wx.showModal({ title: '提示', content: PENDING_OUTSTOCK_MESSAGE, showCancel: false }); }
      }).catch(error => {
        if (!error.discarded && !this._disposed)
          wx.showModal({ title: '提示', content: error.message || PENDING_OUTSTOCK_CHECK_FAILED, showCancel: false });
      });
  },

  confirmRepairPartsApplyAuditFlow: function (dispatch, candidate) {
    if (!candidate || !candidate.appId) return;
    wx.showModal({
      title: '补齐审核流程',
      content: '本人的申请 #' + candidate.appId + '（' + candidate.applyDate + '，' + candidate.detailCount +
        ' 项部品）尚未出库且缺少审核流程。确定为这笔申请补齐审核流程吗？',
      confirmText: '确认修复',
      success: res => { if (res.confirm) this.repairPartsApplyAuditFlow(dispatch, candidate); }
    });
  },

  repairPartsApplyAuditFlow: function (dispatch, candidate) {
    if (this.data.repairing || !candidate) return;
    this.setData({ repairing: true });
    wx.showLoading({ title: '修复中...', mask: true });
    return requestApplicationApi('RepairPartsApplyAuditFlow', {
      refNo: dispatch.RefNo || dispatch.refNo, appId: candidate.appId
    }).then(result => {
      if (this._disposed) return;
      wx.showModal({ title: '提示', content: result.msg, confirmText: '去审核页', cancelText: '留在本页',
        success: res => { if (res.confirm) wx.navigateTo({ url: PARTS_AUDIT_PAGE }); else this.fetchDispatchList(); } });
    }).catch(error => {
      if (!error.discarded && !this._disposed) wx.showModal({ title: '提示', content: error.message, showCancel: false });
    }).finally(() => { wx.hideLoading(); if (!this._disposed) this.setData({ repairing: false }); });
  },

  onBackToList: function () {
    if (this.data.submitting || this.data.deliveryUploading > 0) {
      wx.showToast({ title: '正在保存或上传，请稍候返回', icon: 'none' }); return;
    }
    this.persistDraft();
    this._detailVersion = (this._detailVersion || 0) + 1;
    this.setData({ currentView: 'list', selectedDispatch: null, isEntered: false }, () => this.triggerContentEnter());
  },

  // ============================
  // Tab switching
  // ============================

  onSwitchTab: function (e) {
    var tab = parseInt(e.currentTarget.dataset.tab, 10);
    if (tab === this.data.activeTabIndex) {
      return;
    }

    if (this._tabTimer) {
      clearTimeout(this._tabTimer);
      this._tabTimer = null;
    }

    this.setData({
      activeTabIndex: tab,
      tabContentVisible: false
    });

    this._tabTimer = setTimeout(() => {
      this._tabTimer = null;
      this.setData({
        activeTab: tab,
        tabContentVisible: true
      });
    }, TAB_TRANSITION_MS);

    if (tab === 1 && this.data.applyHistory.length === 0) {
      this.fetchApplyHistory();
    } else if (tab === 2 && this.data.usageHistory.length === 0) {
      this.fetchUsageHistory();
    }
  },

  // ============================
  // Tab 1: Parts Application
  // ============================

  // --- Input mode ---
  onSwitchInputMode: function (e) {
    var mode = e.currentTarget.dataset.mode;
    if (!mode || mode === this.data.inputMode) {
      return;
    }

    this.animatePartsModeSwitch(mode);
  },

  measureCurrentPartsModeHeight: function (callback) {
    var query = this.createSelectorQuery();
    query.select('#partsModeCurrent').boundingClientRect();
    query.exec(function (res) {
      var rect = res && res[0] ? res[0] : null;
      callback(rect && rect.height ? Math.ceil(rect.height) : 0);
    });
  },

  syncPartsModeStageHeight: function () {
    var that = this;
    if (that.data.currentView !== 'detail') {
      return;
    }

    that.measureCurrentPartsModeHeight(function (height) {
      that.setData({
        partsModeStageStyle: height ? ('height:' + height + 'px;') : ''
      });
    });
  },

  animatePartsModeSwitch: function (nextMode) {
    var that = this;
    var currentMode = that.data.inputMode;

    if (!nextMode || nextMode === currentMode) {
      return;
    }

    if (that._partsModeTimer) {
      clearTimeout(that._partsModeTimer);
      that._partsModeTimer = null;
    }

    that.measureCurrentPartsModeHeight(function (currentHeight) {
      var direction = getInputModeIndex(nextMode) > getInputModeIndex(currentMode) ? 'forward' : 'backward';

      that.setData({
        partsModeAnimating: true,
        partsModeDirection: direction,
        partsModeContentVisible: false,
        modeTabIndicatorStyle: getModeIndicatorStyle(nextMode),
        partsModeStageStyle: currentHeight ? ('height:' + currentHeight + 'px;') : ''
      }, function () {
        setTimeout(function () {
          that.setData({
            inputMode: nextMode
          }, function () {
            setTimeout(function () {
              that.measureCurrentPartsModeHeight(function (nextHeight) {
                that.setData({
                  partsModeStageStyle: nextHeight ? ('height:' + nextHeight + 'px;') : '',
                  partsModeContentVisible: true
                });
              });
            }, 24);
          });
        }, 120);

        that._partsModeTimer = setTimeout(function () {
          that._partsModeTimer = null;
          that.setData({
            partsModeAnimating: false,
            partsModeContentVisible: true
          }, function () {
            that.syncPartsModeStageHeight();
          });
        }, MODE_SWITCH_DURATION);
      });
    });
  },

  // --- Search ---
  onSearchTypeChange: function (e) {
    this.clearActiveField('searchType');
    this.updateForm({ searchTypeIndex: parseInt(e.detail.value, 10) });
  },

  onSearchKeywordInput: function (e) {
    this.updateForm({ searchKeyword: e.detail.value || '' });
  },
  onSearchParts: async function () {
    const keyword = this.data.searchKeyword.trim();
    if (!keyword) { wx.showModal({ title: '提示', content: '请输入搜索关键字', showCancel: false }); return; }
    const version = this._detailVersion, serial = this._searchRequest = (this._searchRequest || 0) + 1;
    const current = () => !this._disposed && version === this._detailVersion && serial === this._searchRequest;
    wx.showLoading({ title: '搜索中...' });
    try {
      const result = await requestApplicationApi('SearchParts', { searchType: SEARCH_TYPES[this.data.searchTypeIndex], keyword });
      if (!current()) return;
      const data = result.data || {};
      if (data.totalCount >= 50) {
        this.setData({ searchResults: [], searchDone: false, searchListVisible: false });
        wx.showModal({ title: '提示', content: '查询到部品超50件，共：' + data.totalCount + '件，请缩小范围查询！', showCancel: false });
      } else {
        this.setData({ searchResults: (data.list || []).map(item => Object.assign(normalizeSearchResultItem(item), { qty: '1' })),
          searchDone: true, searchListVisible: true }, () => this.syncPartsModeStageHeight());
      }
    } catch (error) {
      if (current() && !error.discarded) wx.showModal({ title: '提示', content: error.message, showCancel: false });
    } finally { if (serial === this._searchRequest) wx.hideLoading(); }
  },

  onSearchResultQtyInput: function (e) {
    const list = this.data.searchResults.slice();
    if (!list[e.currentTarget.dataset.index]) return;
    list[e.currentTarget.dataset.index].qty = e.detail.value;
    this.setData({ searchResults: list });
  },

  onAddFromSearch: function (e) {
    const part = this.data.searchResults[e.currentTarget.dataset.index];
    if (!part) return;
    // 旧 OrderClick 每次追加独立行；重复编号和名称也不合并。
    const orderArray = this.data.orderArray.concat([{
      partsName: formState.legacyPartText(part.PartsName || part.partsName),
      partsNo: formState.legacyPartText(part.PartsNo || part.partsNo),
      qty: part.qty == null ? '1' : String(part.qty)
    }]);
    this.updateForm({ orderArray, searchListVisible: false });
    wx.showToast({ title: '已添加', icon: 'success', duration: 1000 });
  },

  // 旧系统 HideClick：隐藏部品搜索结果列表
  onHideSearchResults: function () {
    this.setData({ searchListVisible: false });
  },

  // --- Manual input ---
  onManualPartsNameInput: function (e) {
    this.updateForm({ manualPartsName: e.detail.value || '' });
  },

  onManualPartsNoInput: function (e) {
    this.updateForm({ manualPartsNo: e.detail.value || '' });
  },

  onManualQtyInput: function (e) {
    this.updateForm({ manualQty: e.detail.value || '' });
  },

  onAddFromManual: function () {
    const name = formState.legacyPartText(this.data.manualPartsName);
    const no = formState.legacyPartText(this.data.manualPartsNo);
    const qty = this.data.manualQty;
    if (name === '' || no === '' || qty === '') {
      wx.showModal({ title: '提示', content: 'PartsName,PartsNo,数量都必须填写！', showCancel: false }); return;
    }
    this.updateForm({ orderArray: this.data.orderArray.concat([{ partsName: name, partsNo: no, qty: String(qty) }]) });
    wx.showToast({ title: '已添加', icon: 'success', duration: 1000 });
  },

  // --- Order list operations ---
  onQtyMinus: function (e) {
    const index = e.currentTarget.dataset.index, orderArray = this.data.orderArray.slice();
    if (!orderArray[index]) return;
    if (String(orderArray[index].qty) === '1') {
      wx.showModal({ title: '提示', content: '部品数量最少1件，如不申请该部品，请点击删除按钮！', showCancel: false }); return;
    }
    orderArray[index] = Object.assign({}, orderArray[index], { qty: String(parseInt(orderArray[index].qty, 10) - 1) });
    this.updateForm({ orderArray });
  },

  onQtyPlus: function (e) {
    const index = e.currentTarget.dataset.index, orderArray = this.data.orderArray.slice();
    if (!orderArray[index]) return;
    orderArray[index] = Object.assign({}, orderArray[index], { qty: String(parseInt(orderArray[index].qty, 10) + 1) });
    this.updateForm({ orderArray });
  },

  onDeleteOrder: function (e) {
    var that = this;
    var index = e.currentTarget.dataset.index;
    var item = that.data.orderArray[index];

    wx.showModal({
      title: '\u786e\u8ba4\u5220\u9664',
      content: '确实要移出该部品吗？',
      success: function (res) {
        if (res.confirm) {
          var orderArray = that.data.orderArray.slice();
          orderArray.splice(index, 1);
          that.updateForm({ orderArray: orderArray });
        } else {
          // 旧系统 DeleteClick：取消移出时给出提示
          wx.showModal({ title: '提示', content: '你已取消移出该部品！！', showCancel: false });
        }
      }
    });
  },

  // --- Delivery info ---
  onDeliveryTypeChange: function (e) {
    this.clearActiveField('deliveryType');
    this.updateForm({
      deliveryTypeIndex: parseInt(e.detail.value, 10)
    });
  },

  onExpectedTimeChange: function (e) {
    this.clearActiveField('expectedDate');
    this.updateForm({ expectedTime: e.detail.value || '' });
  },

  onExpectedDateChange: function (e) {
    this.clearActiveField('expectedDate');
    this.updateForm({ expectedDate: e.detail.value || '' });
  },

  // --- Field focus glow (单一高亮态：同一时刻只允许一个字段外发光) ---

  setActiveField: function (fieldKey) {
    var next = fieldKey || '';
    if (this.data.activeFieldKey === next) {
      return;
    }
    this.setData({ activeFieldKey: next });
  },

  clearActiveField: function (fieldKey) {
    var next = fieldKey || '';
    if (next && this.data.activeFieldKey !== next) {
      return;
    }
    if (!next && !this.data.activeFieldKey) {
      return;
    }
    this.setData({ activeFieldKey: '' });
  },

  onFieldFocus: function (e) {
    this.setActiveField((e.currentTarget && e.currentTarget.dataset && e.currentTarget.dataset.field) || '');
  },

  onFieldBlur: function (e) {
    this.clearActiveField((e.currentTarget && e.currentTarget.dataset && e.currentTarget.dataset.field) || '');
  },

  onPickerFieldTap: function (e) {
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
  onPickerCancel: function (e) {
    this.clearActiveField((e.currentTarget && e.currentTarget.dataset && e.currentTarget.dataset.field) || '');
  },

  // 点击页面空白区域清空高亮：用于 picker 点击高亮后取消选择的残留清理
  onPageTap: function () {
    if (this._fieldJustTapped) {
      return;
    }
    this.clearActiveField('');
  },

  onConsigneeNameInput: function (e) {
    this.updateForm({ consigneeName: e.detail.value || '' });
  },

  onConsigneePhoneInput: function (e) {
    this.updateForm({ consigneePhone: e.detail.value || '' });
  },

  onConsigneeAddressInput: function (e) {
    this.updateForm({ consigneeAddress: e.detail.value || '' });
  },

  onNoteInput: function (e) {
    this.updateForm({ note: e.detail.value || '' });
  },

  onChooseDeliveryFile: function (e) {
    if (this.data.deliveryUploading || this.data.submitting) return;
    const files = e && e.detail && Array.isArray(e.detail.files) ? e.detail.files : [];
    const added = files.map((file, index) => Object.assign(normalizeDeliveryAttachment(file, index), {
      selected: true, status: 'pending', progress: 0, token: '', error: ''
    }));
    this.updateForm({ deliveryAttachments: this.data.deliveryAttachments.concat(added) });
    return this.uploadDeliveryFileQueue();
  },

  uploadDeliveryFileQueue: async function () {
    if (this.data.deliveryUploading || this.data.submitting || !this.data.selectedDispatch) return;
    const version = this._detailVersion;
    const queue = this.data.deliveryAttachments.filter(file => file.selected && file.status !== 'ready');
    const isCurrent = () => !this._disposed && version === this._detailVersion && auth.isCurrentSession(this._sessionContext);
    if (!queue.length) return;
    this.setData({ deliveryUploading: queue.length });
    for (const file of queue) {
      if (!isCurrent()) break;
      this.updateDeliveryFile(file.id, { status: 'uploading', error: '', progress: 0 });
      try {
        const result = await this.uploadDeliveryFile(file, progress => {
          if (isCurrent()) {
            this.updateDeliveryFile(file.id, { progress });
            this.setData({ uploadProgressPercent: progress });
          }
        });
        if (!isCurrent()) break;
        this.updateDeliveryFile(file.id, Object.assign({}, result, { status: 'ready', progress: 100, error: '' }));
      } catch (error) {
        if (!isCurrent()) break;
        this.updateDeliveryFile(file.id, { status: 'failed', error: error.message || '上传失败，请重试' });
      } finally {
        if (isCurrent()) this.setData({ deliveryUploading: Math.max(0, this.data.deliveryUploading - 1) });
      }
    }
    if (isCurrent()) {
      this.setData({ deliveryUploading: 0, uploadStatusText: '已上传 ' +
        this.data.deliveryAttachments.filter(file => file.status === 'ready').length + ' 个文件' });
      this.persistDraft();
    }
  },

  updateDeliveryFile: function (id, patch) {
    this.updateForm({ deliveryAttachments: this.data.deliveryAttachments.map(item => item.id === id ? Object.assign({}, item, patch) : item) });
  },

  uploadDeliveryFile: function (file, onProgress) {
    const context = auth.captureSessionContext();
    const refNo = this.data.selectedDispatch.RefNo;
    return new Promise((resolve, reject) => {
      const task = wx.uploadFile({
        url: getApiBaseUrl() + UPLOAD_ATTACHMENT_ENDPOINT, filePath: file.filePath, name: 'file',
        formData: { sessionId: getSessionId(), refNo, originalFileName: file.fileName },
        success: res => {
          if (!auth.isCurrentSession(context)) { const error = new Error('身份已变化'); error.discarded = true; reject(error); return; }
          const result = parseUploadResponse(res.data), data = result.data || {};
          if ((res.statusCode && (res.statusCode < 200 || res.statusCode >= 300)) || result.success !== true || !data.token || !data.url) {
            reject(new Error(result.msg || '附件未取得有效凭据，请重试')); return;
          }
          resolve(data);
        },
        fail: error => reject(new Error(error.errMsg || '上传失败，请重试')),
        complete: () => { this._activeUploadTask = null; }
      });
      this._activeUploadTask = task;
      if (task && task.onProgressUpdate) task.onProgressUpdate(event => onProgress(event.progress));
    });
  },

  onChooseDeliveryFileFailed: function (e) {
    if (!e || !e.detail || !e.detail.message) {
      wx.showToast({ title: '\u9009\u62e9\u6587\u4ef6\u5931\u8d25', icon: 'none' });
    }
  },

  onPreviewDeliveryFile: async function (e) {
    const item = this.data.deliveryAttachments[Number(e.currentTarget.dataset.index)];
    if (!item || item.status !== 'ready' || !item.url) { wx.showToast({ title: '请先完成附件上传', icon: 'none' }); return; }
    const url = /^https?:\/\//i.test(item.url) ? item.url : getApiBaseUrl() + item.url;
    const extension = (item.fileName.split('.').pop() || '').toLowerCase();
    if (item.isImage) { wx.previewImage({ current: url, urls: [url] }); return; }
    if (['mp4', 'mov', 'webm'].includes(extension) && typeof wx.previewMedia === 'function') {
      wx.previewMedia({ sources: [{ url, type: 'video' }] }); return;
    }
    const version = this._detailVersion;
    const isCurrent = () => !this._disposed && version === this._detailVersion && auth.isCurrentSession(this._sessionContext);
    wx.showLoading({ title: '打开中...', mask: true });
    try {
      const downloaded = await downloads.fetch(url, { isCurrent });
      if (!isCurrent()) return;
      if (['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx'].includes(extension)) {
        await new Promise((resolve, reject) => wx.openDocument({
          filePath: downloaded.tempFilePath, fileType: extension, showMenu: true, success: resolve, fail: reject
        }));
      } else if (typeof wx.shareFileMessage === 'function') {
        await new Promise((resolve, reject) => wx.shareFileMessage({
          filePath: downloaded.tempFilePath, fileName: item.fileName, success: resolve, fail: reject
        }));
      } else wx.setClipboardData({ data: url });
    } catch (error) {
      if (!error.discarded && isCurrent()) wx.showToast({ title: '打开附件失败，请重试', icon: 'none' });
    } finally { wx.hideLoading(); }
  },

  onDeliverySelectionChange: function (e) {
    if (this.data.deliveryUploading || this.data.submitting) return;
    const selected = e.detail.value || [];
    this.updateForm({ deliveryAttachments: this.data.deliveryAttachments.map(item =>
      Object.assign({}, item, { selected: selected.indexOf(item.id) >= 0 })) });
  },

  clearExpectedTime: function () { this.updateForm({ expectedDate: '', expectedTime: '' }); },

  // --- Submit ---
  onSubmit: async function () {
    if (this.data.submitting) return;
    const notice = content => wx.showModal({ title: '提示', content, showCancel: false });
    if (this.data.deliveryUploading) { notice('附件上传中，请稍候再提交'); return; }
    if (!this.data.orderArray.length) { notice('你还未选择部品！'); return; }
    const type = this.data.deliveryTypeIndex, date = this.data.expectedDate, time = this.data.expectedTime;
    if (!type) { notice('请选择发货方式！'); return; }
    if (type !== SELF_PICKUP_INDEX && (!this.data.consigneeName.trim() || !this.data.consigneePhone.trim()
      || !this.data.consigneeAddress.trim() || !date || !time)) {
      notice('收货人姓名、地址、电话、希望收货时间等信息不完整！'); return;
    }
    if ((date && !time) || (!date && time)) { notice('请完整选择日期和时间，或清空取货时间'); return; }
    const attachments = this.data.deliveryAttachments.filter(item => item.selected);
    if (attachments.some(item => item.status !== 'ready' || !item.token)) {
      notice('请重试上传未完成的附件，或取消勾选后提交'); return;
    }
    const dispatch = this.data.selectedDispatch;
    if (!dispatch) { notice('请先选择派工记录'); return; }
    const payload = {
      refNo: dispatch.RefNo, sApparatusId: dispatch.SApparatusID || '',
      deliveryType: DELIVERY_TYPES[type], expectedDate: date && time ? date + ' ' + time : '',
      consigneeName: this.data.consigneeName, consigneePhone: this.data.consigneePhone,
      consigneeAddress: this.data.consigneeAddress, note: this.data.note,
      partsItems: this.data.orderArray.map(item => ({ partsName: item.partsName, partsNo: item.partsNo, qty: String(item.qty) })),
      attachments: attachments.map(item => ({ token: item.token }))
    };
    this.persistDraft();
    this.setData({ submitting: true });
    wx.showLoading({ title: '检查中...', mask: true });
    try {
      await this.checkApplyOut(dispatch, () => new Promise(resolve => {
        wx.hideLoading();
        wx.showModal({ title: '确认提交', content: '确实要保存该部品申请吗？共 ' + payload.partsItems.length + ' 项部品',
          success: res => {
            if (res.confirm) this.doSubmit(payload).finally(resolve);
            else { notice('你已取消保存！！'); resolve(); }
          }, fail: resolve });
      }));
    } finally {
      wx.hideLoading();
      if (!this._disposed) this.setData({ submitting: false });
    }
  },
  doSubmit: async function (payload) {
    if (this._saveStarted) return;
    this._saveStarted = true;
    wx.showLoading({ title: '提交中...', mask: true });
    try {
      const result = await requestApplicationApi('SavePartsApply', payload);
      // 服务端成功后才移除这一派工草稿；查询失败、取消、保存失败都保留。
      const key = formState.draftKey(this._draftScope, payload.refNo);
      if (key) require('../../../utils/form-drafts').remove(key);
      if (this._disposed) return;
      this._detailVersion++;
      this.setData({ currentView: 'list', selectedDispatch: null, orderArray: [], deliveryAttachments: [],
        uploadStatusText: '未选择文件', uploadProgressPercent: 0, draftNotice: '' });
      wx.hideLoading();
      wx.showModal({ title: '提示', content: result.msg || '部品申请提交成功', showCancel: false });
      this.fetchDispatchList();
    } catch (error) {
      if (!this._disposed && !error.discarded) wx.showModal({ title: '提示', content: error.message || '保存失败，请稍后重试', showCancel: false });
    } finally { this._saveStarted = false; wx.hideLoading(); }
  },

  // ============================
  // Tab 2: Application History
  // ============================

  fetchApplyHistory: async function () {
    const dispatch = this.data.selectedDispatch;
    if (!dispatch) return;
    const version = this._detailVersion, serial = this._applyRequest = (this._applyRequest || 0) + 1;
    const current = () => !this._disposed && version === this._detailVersion && serial === this._applyRequest;
    this.setData({ historyLoading: true, historyError: '' });
    try {
      const result = await requestApplicationApi('GetPartsApplyHistory', { refNo: dispatch.RefNo, sApparatusId: dispatch.SApparatusID || '' });
      if (current()) this.setData({ applyHistory: ((result.data || {}).list || []).map(normalizeApplyHistoryItem) });
    } catch (error) {
      if (current() && !error.discarded) this.setData({ applyHistory: [], historyError: error.message || '申请履历加载失败' });
    } finally { if (current()) this.setData({ historyLoading: false }); }
  },

  // ============================
  // Tab 3: Usage History
  // ============================
  fetchUsageHistory: async function () {
    const dispatch = this.data.selectedDispatch;
    if (!dispatch) return;
    const version = this._detailVersion, serial = this._usageRequest = (this._usageRequest || 0) + 1;
    const current = () => !this._disposed && version === this._detailVersion && serial === this._usageRequest;
    this.setData({ usageLoading: true, usageError: '' });
    try {
      const result = await requestApplicationApi('GetPartsUsageHistory', { refNo: dispatch.RefNo, sApparatusId: dispatch.SApparatusID || '' });
      const list = (result.data || {}).list || [];
      if (current()) this.setData({ allUsageHistory: list, usageHistory: filterUsageHistoryList(list, this.data.usageFilter) });
    } catch (error) {
      if (current() && !error.discarded) this.setData({ allUsageHistory: [], usageHistory: [], usageError: error.message || '使用履历加载失败' });
    } finally { if (current()) this.setData({ usageLoading: false }); }
  },

  onToggleUsageFilter: function (e) {
    var key = e.currentTarget.dataset.key;
    var filter = Object.assign({}, this.data.usageFilter);
    filter[key] = !filter[key];
    this.setData({
      usageFilter: filter,
      usageHistory: filterUsageHistoryList(this.data.allUsageHistory, filter)
    });
  }
}, {"title":"部品申请","customNavigation":true}));
