'use strict';

// 收费单新增页：迁移自旧网页 待移植/TQM/finance/ChargesBrowse.html 的「收费单新增」弹窗
// 弹窗结构见旧页 249-396 行，新增/部品明细/金额大写逻辑见旧页 826-1280 行
const auth = require('../../../utils/auth');
const cache = require('../../../utils/cache/index');
const overlayBackIntercept = require('../../../behaviors/overlay-back-intercept');
const { withPageAuth } = require('../../../utils/page-auth');
const { createPagination } = require('../../../utils/pagination');
const {
  getNavLayout,
  normalizeString,
  requestQuickApplyApi
} = require('../../Apply/quickapply/common');

const HOME_PAGE = '/pages/Home/Home';
const BROWSE_PAGE = '/pages/FinanceManagement/ChargesBrowse/ChargesBrowse';
const ENTER_DELAY_MS = 80;
const SHEET_OPEN_DELAY_MS = 24;
const SHEET_CLOSE_MS = 260;
// 用户关键字输入防抖（旧页为 input 事件即查，这里防抖 400ms）
const CUSTOMER_SEARCH_DEBOUNCE_MS = 400;
// 「有无派工」第一项固定值（对齐旧页 <option value="NO">无派工</option>）
const NO_DISPATCH_VALUE = 'NO';

const ENDPOINTS = {
  options: '/api/FinanceManagement/GetChargesAddOptions',
  create: '/api/FinanceManagement/CreateCharges'
};

const TEXTS = {
  pageTitle: '收费单新增',
  userDeviceTitle: '用户与设备',
  keywordLabel: '输入用户关键字查询',
  keywordPlaceholder: '请输入用户关键字',
  search: '搜索',
  customerLabel: '用户名称',
  customerPlaceholder: '请输入关键字搜索',
  moreCustomers: '加载更多用户',
  noCustomers: '没有匹配的用户',
  modelLabel: '设备型号',
  modelPlaceholder: '请选择',
  refNoLabel: '有无派工',
  refNoPlaceholder: '请选择',
  noDispatch: '无派工',
  workerLabel: '责任人',
  workerPlaceholder: '请选择',
  xiangmuLabel: '收费项目',
  sfdNoLabel: '收费单编号',
  partsTitle: '收费部品明细表',
  addPart: '添加部品',
  editPart: '编辑部品',
  partSheetSubtitle: '维护本次收费单的部品费用',
  partsFeeLabel: '部品价格',
  emptyParts: '暂无部品明细',
  partName: '零件名称',
  partNo: '零件型号',
  partSN: '管理编号',
  partQty: '数量',
  partPrice: '单价(元)',
  partTotal: '小计',
  feeTitle: '费用信息',
  travelFee: '差旅费',
  manHourFee: '工时费',
  otherFee: '其它费',
  feeSum: '收费总计',
  amountChinese: '大写(人民币)',
  noteLabel: '备注',
  notePlaceholder: '请输入备注',
  save: '保　存',
  saving: '保存中...',
  saveSuccess: '保存成功',
  cancel: '取消',
  confirm: '确定',
  delete: '删除',
  yuan: '元',
  emptyValue: '--',
  keywordRequired: '请输入关键字查询',
  partRequired: '部品名称,单价必须填写！',
  partDeleteConfirm: '确实要移出该明细吗？',
  refNoCharged: '该派工单号已经提交收费单，请确认！',
  modelRequired: '请选择设备型号',
  workerRequired: '请选择责任人',
  sfdNoRequired: '没有生成收费单号，请检查',
  saveConfirmTitle: '新增收费单',
  saveConfirmContent: '确实新增收费单吗？',
  saveFailed: '新增收费单保存时出错！请检查输入项目，重新操作。',
  optionsFailed: '加载选项失败'
};

function toMoneyNumber(value) {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : 0;
  }
  const text = normalizeString(value).replace(/,/g, '').replace(/[^\d.-]/g, '');
  const amount = Number(text || 0);
  return Number.isFinite(amount) ? amount : 0;
}

function normalizeAmount(value) {
  const amount = toMoneyNumber(value);
  return Math.abs(amount) < 0.005 ? 0 : amount;
}

function formatMoney(value) {
  return normalizeAmount(value).toFixed(2);
}

// 旧 OrderArrayDisplay 判断数量原文，只有空和字面0按一件，00等其它零文本按零。
function calcPartTotal(qty, price) {
  const text = String(qty == null ? '' : qty);
  const unitPrice = toMoneyNumber(price);
  return (text === '' || text === '0' ? 1 : toMoneyNumber(text)) * unitPrice;
}

function isValidPartQuantity(value) {
  const text = String(value == null ? '' : value).trim();
  if (!text) return true;
  // 旧 Qty 为 int，原字符串不能保存小数或越界值，不能因改传数字而放行。
  const amount = Number(text);
  return /^[+-]?\d+$/.test(text) && Number.isInteger(amount) && amount >= -2147483648 && amount <= 2147483647;
}

function sumPartsFee(list) {
  return (Array.isArray(list) ? list : []).reduce((total, item) => total + calcPartTotal(item.qty, item.price), 0);
}

// 无派工选项（「有无派工」picker 第一项固定）
function buildNoDispatchOption() {
  return { value: NO_DISPATCH_VALUE, label: TEXTS.noDispatch, requestDate: '' };
}

//************************* 把数字金额转换成中文大写数字的函数(可处理负值) *********************************//
// 原样移植自旧页 changeNumMoneyToChinese（仅把 alert 换成 wx.showToast）
function changeNumMoneyToChinese(money) {
  const cnNums = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖']; // 汉字的数字
  const cnIntRadice = ['', '拾', '佰', '仟']; // 基本单位
  const cnIntUnits = ['', '万', '亿', '兆']; // 对应整数部分扩展单位
  const cnDecUnits = ['角', '分', '毫', '厘']; // 对应小数部分单位
  const cnInteger = '整'; // 整数金额时后面跟的字符
  const cnIntLast = '元'; // 整型完以后的单位
  const maxNum = 999999999999999.9999; // 最大处理的数字
  let IntegerNum; // 金额整数部分
  let DecimalNum; // 金额小数部分
  let ChineseStr = ''; // 输出的中文金额字符串
  let parts; // 分离金额后用的数组，预定义
  let Symbol = ''; // 正负值标记
  if (money === '') {
    return '';
  }

  money = parseFloat(money);
  if (money >= maxNum) {
    wx.showToast({ title: '超出最大处理数字', icon: 'none' });
    return '';
  }
  if (money === 0) {
    ChineseStr = cnNums[0] + cnIntLast + cnInteger;
    return ChineseStr;
  }
  if (money < 0) {
    money = -money;
    Symbol = '负 ';
  }
  money = money.toString(); // 转换为字符串
  if (money.indexOf('.') === -1) {
    IntegerNum = money;
    DecimalNum = '';
  } else {
    parts = money.split('.');
    IntegerNum = parts[0];
    DecimalNum = parts[1].substr(0, 4);
  }
  if (parseInt(IntegerNum, 10) > 0) { // 获取整型部分转换
    let zeroCount = 0;
    const IntLen = IntegerNum.length;
    for (let i = 0; i < IntLen; i++) {
      const n = IntegerNum.substr(i, 1);
      const p = IntLen - i - 1;
      const q = p / 4;
      const m = p % 4;
      if (n === '0') {
        zeroCount++;
      } else {
        if (zeroCount > 0) {
          ChineseStr += cnNums[0];
        }
        zeroCount = 0; // 归零
        ChineseStr += cnNums[parseInt(n, 10)] + cnIntRadice[m];
      }
      if (m === 0 && zeroCount < 4) {
        ChineseStr += cnIntUnits[q];
      }
    }
    ChineseStr += cnIntLast;
    // 整型部分处理完毕
  }
  if (DecimalNum !== '') { // 小数部分
    const decLen = DecimalNum.length;
    for (let i = 0; i < decLen; i++) {
      const n = DecimalNum.substr(i, 1);
      if (n !== '0') {
        ChineseStr += cnNums[Number(n)] + cnDecUnits[i];
      }
    }
  }
  if (ChineseStr === '') {
    ChineseStr += cnNums[0] + cnIntLast + cnInteger;
  } else if (DecimalNum === '') {
    ChineseStr += cnInteger;
  }
  ChineseStr = Symbol + ChineseStr;

  return ChineseStr;
}

Page(withPageAuth({
  behaviors: [overlayBackIntercept],

  data: {
    texts: TEXTS,
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    isEntered: false,
    isSaving: false,
    // 用户与设备区
    customerKeyword: '',
    customerSearching: false,
    customerOptions: [],
    customerTotalCount: 0,
    customerHasLoaded: false,
    customerLoadState: 'hidden',
    customerCanLoadMore: false,
    customerIndex: -1,
    modelOptions: [],
    modelIndex: -1,
    refNoOptions: [buildNoDispatchOption()],
    refNoIndex: 0,
    workerOptions: [],
    workerIndex: -1,
    xiangmuCode: '',
    xiangmuName: '',
    xiangmuText: '',
    sfdNo: '',
    // 收费部品明细区
    partItems: [],
    partsFeeText: formatMoney(0),
    // 费用区
    travelFee: '',
    manHourFee: '',
    otherFee: '',
    feeSum: '',
    feeSumChinese: '',
    // 备注区
    note: '',
    // 部品编辑底部弹层
    sheetVisible: false,
    sheetEntered: false,
    sheetTitle: '',
    sheetSubtitle: '',
    partEditingIndex: -1,
    partDraft: { id: '', name: '', no: '', sn: '', qty: '', price: '', total: formatMoney(0) }
  },

  onLoad() {
    this._disposed = false;
    // 同类选项请求的序号，避免快速切换时旧响应覆盖新选择
    this._seq = {};
    this.syncNavLayout();
    this.triggerEnter();
    this.loadWorkerOptions();
  },

  onShow() {
    this.syncNavLayout();
  },

  onUnload() {
    this._disposed = true;
    if (this._customerPagination) this._customerPagination.dispose();
    ['_enterTimer', '_sheetEnterTimer', '_sheetCloseTimer', '_customerSearchTimer'].forEach((key) => {
      if (this[key]) clearTimeout(this[key]);
      this[key] = null;
    });
  },

  syncNavLayout() {
    this.setData(getNavLayout());
  },

  triggerEnter() {
    if (this._enterTimer) clearTimeout(this._enterTimer);
    this.setData({ isEntered: false });
    this._enterTimer = setTimeout(() => {
      this._enterTimer = null;
      this.setData({ isEntered: true });
    }, ENTER_DELAY_MS);
  },

  // 统一请求封装：success === false 时抛错显示 msg（与 ChargesBrowse.requestApi 一致）
  requestApi(path, payload, fallbackMessage) {
    return requestQuickApplyApi(path, payload || {}).then((result) => {
      if (!result || typeof result !== 'object') throw new Error(fallbackMessage);
      if (result.success === false) {
        const error = new Error(result.msg || fallbackMessage);
        error.result = result;
        throw error;
      }
      return result;
    });
  },

  handleRequestFailure(error, fallbackMessage) {
    if (this._disposed || (error && error.discarded)) return;
    if ((error && error.result && auth.isAuthFailure(error.result)) || !auth.getSessionId()) {
      auth.handleUnauthorized({
        message: (error && error.message) || '登录状态已失效，请重新登录',
        context: error && error.result && error.result.context,
        isCurrent: () => !this._disposed
      });
      return;
    }
    wx.showToast({ title: (error && error.message) || fallbackMessage, icon: 'none' });
  },

  nextSeq(kind) {
    this._seq[kind] = (this._seq[kind] || 0) + 1;
    return this._seq[kind];
  },

  isCurrentSeq(kind, seq) {
    return !this._disposed && this._seq[kind] === seq;
  },

  // 进页加载责任人选项（kind:'init'）
  async loadWorkerOptions() {
    const seq = this.nextSeq('init');
    try {
      const result = await this.requestApi(ENDPOINTS.options, { kind: 'init' }, TEXTS.optionsFailed);
      if (!this.isCurrentSeq('init', seq)) return;
      const data = result.data || {};
      const list = Array.isArray(data.workerOptions) ? data.workerOptions : [];
      this.setData({ workerOptions: list.map(normalizeString).filter(Boolean) });
    } catch (error) {
      if (!this.isCurrentSeq('init', seq)) return;
      this.handleRequestFailure(error, TEXTS.optionsFailed);
    }
  },

  onCustomerKeywordInput(e) {
    this.setData({ customerKeyword: e.detail.value });
    // 输入变化立即失效旧客户及其下游请求，不能等防抖结束后再阻止旧响应回写。
    if (this._customerPagination) this._customerPagination.dispose();
    this._customerPagination = null;
    this.clearCustomerSelection();
    this.setData({ customerOptions: [], customerTotalCount: 0, customerHasLoaded: false,
      customerSearching: false, customerLoadState: 'hidden', customerCanLoadMore: false });
    if (this._customerSearchTimer) clearTimeout(this._customerSearchTimer);
    this._customerSearchTimer = setTimeout(() => {
      this._customerSearchTimer = null;
      this.searchCustomers();
    }, CUSTOMER_SEARCH_DEBOUNCE_MS);
  },

  onCustomerSearch() {
    if (this._customerSearchTimer) clearTimeout(this._customerSearchTimer);
    this._customerSearchTimer = null;
    this.searchCustomers();
  },

  // 关键字查询用户列表（对齐旧页 KeyWord 的 input 事件）
  searchCustomers() {
    const keyword = normalizeString(this.data.customerKeyword);
    if (!keyword) {
      wx.showToast({ title: TEXTS.keywordRequired, icon: 'none' });
      return;
    }
    this.clearCustomerSelection();
    return this.getCustomerPagination().reload({ keyword });
  },

  clearCustomerSelection() {
    ['models', 'refnos', 'sfdno'].forEach((kind) => this.nextSeq(kind));
    this.setData({ customerIndex: -1, modelOptions: [], modelIndex: -1,
      refNoOptions: [buildNoDispatchOption()], refNoIndex: 0,
      xiangmuCode: '', xiangmuName: '', xiangmuText: '', sfdNo: '' });
  },

  // 客户仍用微信原生选择器；公共分页保存关键字快照、追加、重试和过期响应守卫。
  getCustomerPagination() {
    if (!this._customerPagination) {
      this._customerPagination = createPagination({
        pageSize: 50,
        fetchPage: (request) => this.fetchCustomerPage(request),
        onChange: (state, event) => this.applyCustomerPagination(state, event)
      });
    }
    return this._customerPagination;
  },

  async fetchCustomerPage(request) {
    const result = await this.requestApi(ENDPOINTS.options, {
      kind: 'customers', keyword: request.query.keyword,
      pageNo: request.pageNo, pageSize: request.pageSize
    }, TEXTS.optionsFailed);
    const data = result.data || {};
    return {
      list: (Array.isArray(data.customers) ? data.customers : []).map((item) => ({
        customerId: normalizeString(item.customerId),
        customerName: normalizeString(item.customerName),
        code: normalizeString(item.code),
        accountIF: normalizeString(item.accountIF)
      })).filter((item) => item.customerId),
      pageNo: Number(data.pageNo) || request.pageNo,
      pageSize: Number(data.pageSize) || request.pageSize,
      totalCount: Number(data.totalCount) || 0,
      hasMore: data.hasMore === true
    };
  },

  applyCustomerPagination(state, event) {
    const loading = state.isLoading || state.isLoadingMore;
    const replacing = event.type === 'start' && !event.append;
    this.setData({
      customerSearching: state.isLoading,
      customerOptions: replacing ? [] : state.list,
      customerTotalCount: replacing ? 0 : state.totalCount,
      customerHasLoaded: !replacing && state.hasLoaded,
      customerCanLoadMore: state.hasMore && !loading && !state.errorPhase,
      customerLoadState: loading ? 'loading' : state.errorPhase ? 'error'
        : state.list.length && !state.hasMore ? 'finished' : 'hidden'
    });
    if (event.type === 'error') this.handleRequestFailure(state.error, TEXTS.optionsFailed);
  },

  loadMoreCustomers() {
    return this.getCustomerPagination().loadMore();
  },

  retryCustomers() {
    return this.getCustomerPagination().retry();
  },

  // 用户选定后加载设备型号（对齐旧页 AddUserSelect change）
  onCustomerPickerChange(e) {
    const index = Number(e.detail.value) || 0;
    const customer = this.data.customerOptions[index];
    if (!customer) return;
    this.setData({ customerIndex: index });
    this.loadModels(customer.customerId);
  },

  async loadModels(customerId) {
    const seq = this.nextSeq('models');
    this.nextSeq('refnos');
    this.nextSeq('sfdno');
    // 清空已选设备/派工/项目/单号
    this.setData({
      modelOptions: [],
      modelIndex: -1,
      refNoOptions: [buildNoDispatchOption()],
      refNoIndex: 0,
      xiangmuCode: '',
      xiangmuName: '',
      xiangmuText: '',
      sfdNo: ''
    });
    try {
      const result = await this.requestApi(ENDPOINTS.options, { kind: 'models', customerId }, TEXTS.optionsFailed);
      if (!this.isCurrentSeq('models', seq)) return;
      const data = result.data || {};
      const models = (Array.isArray(data.models) ? data.models : []).map((item) => ({
        sApparatusId: normalizeString(item.sApparatusId),
        apparatusModel: normalizeString(item.apparatusModel)
      })).filter((item) => item.sApparatusId);
      this.setData({ modelOptions: models });
    } catch (error) {
      if (!this.isCurrentSeq('models', seq)) return;
      this.handleRequestFailure(error, TEXTS.optionsFailed);
    }
  },

  // 设备型号选定后加载「有无派工」选项与收费项目（对齐旧页 AddModelSelect change → XiangmuRefNoList）
  onModelPickerChange(e) {
    const index = Number(e.detail.value) || 0;
    const model = this.data.modelOptions[index];
    if (!model) return;
    this.setData({ modelIndex: index });
    this.loadRefNos(model.sApparatusId);
  },

  async loadRefNos(sApparatusId) {
    const seq = this.nextSeq('refnos');
    this.nextSeq('sfdno');
    // 清空已选派工与单号
    this.setData({
      refNoOptions: [buildNoDispatchOption()],
      refNoIndex: 0,
      xiangmuCode: '',
      xiangmuName: '',
      xiangmuText: '',
      sfdNo: ''
    });
    try {
      const result = await this.requestApi(ENDPOINTS.options, { kind: 'refnos', sApparatusId }, TEXTS.optionsFailed);
      if (!this.isCurrentSeq('refnos', seq)) return;
      const data = result.data || {};
      const refNos = (Array.isArray(data.refNos) ? data.refNos : []).map((item) => {
        const refNo = normalizeString(item.refNo);
        const requestDate = normalizeString(item.requestDate);
        return {
          value: refNo,
          label: requestDate ? refNo + '（' + requestDate + '）' : refNo,
          requestDate
        };
      }).filter((item) => item.value);
      const xiangmuCode = normalizeString(data.xiangmuCode);
      const xiangmuName = normalizeString(data.xiangmuName);
      this.setData({
        refNoOptions: [buildNoDispatchOption()].concat(refNos),
        refNoIndex: 0,
        xiangmuCode,
        xiangmuName,
        xiangmuText: xiangmuCode || xiangmuName ? xiangmuCode + '：' + xiangmuName : ''
      });
      // 对齐旧 AddModelSelect change：默认无派工，设备选定后自动生成 SFD 编号。
      this.generateSfdNo();
    } catch (error) {
      if (!this.isCurrentSeq('refnos', seq)) return;
      this.handleRequestFailure(error, TEXTS.optionsFailed);
    }
  },

  // 有无派工选择变化（对齐旧页 AddRefNoSelect change → GetSFDNoXiangmu）
  onRefNoPickerChange(e) {
    const index = Number(e.detail.value) || 0;
    const option = this.data.refNoOptions[index];
    if (!option) return;
    this.setData({ refNoIndex: index, sfdNo: '' });
    if (option.value === NO_DISPATCH_VALUE) {
      // 无派工：生成收费单号（对齐旧页 GetSFDNoforSFD）
      this.generateSfdNo();
      return;
    }
    // 选择具体派工号：先检查是否已提交过收费单（对齐旧页 GetSFDYesNoforRefNo）
    this.checkRefNoCharged(option.value);
  },

  async generateSfdNo() {
    const seq = this.nextSeq('sfdno');
    try {
      const result = await this.requestApi(ENDPOINTS.options, { kind: 'sfdno' }, TEXTS.optionsFailed);
      if (!this.isCurrentSeq('sfdno', seq)) return;
      const data = result.data || {};
      this.setData({ sfdNo: normalizeString(data.sfdNo) });
    } catch (error) {
      if (!this.isCurrentSeq('sfdno', seq)) return;
      this.handleRequestFailure(error, TEXTS.optionsFailed);
    }
  },

  async checkRefNoCharged(refNo) {
    const seq = this.nextSeq('sfdno');
    try {
      const result = await this.requestApi(ENDPOINTS.options, { kind: 'refnocheck', refNo }, TEXTS.optionsFailed);
      if (!this.isCurrentSeq('sfdno', seq)) return;
      const data = result.data || {};
      if (data.refNoExists === true) {
        // 旧页：alert('该派工单号已经提交收费单，请确认！') 且收费单编号留空
        this.setData({ sfdNo: '' });
        wx.showToast({ title: TEXTS.refNoCharged, icon: 'none' });
        return;
      }
      this.setData({ sfdNo: refNo });
    } catch (error) {
      if (!this.isCurrentSeq('sfdno', seq)) return;
      this.handleRequestFailure(error, TEXTS.optionsFailed);
    }
  },

  onWorkerPickerChange(e) {
    this.setData({ workerIndex: Number(e.detail.value) || 0 });
  },

  // ─── 部品明细（对齐旧页 detailAddClick / AddPartsSumbit / EditClick / DeleteClick）──────
  openPartSheet(e) {
    const dataset = (e && e.currentTarget && e.currentTarget.dataset) || {};
    const index = Number(dataset.index);
    const item = Number.isFinite(index) && index >= 0 ? this.data.partItems[index] : null;
    this.setData({
      partEditingIndex: item ? index : -1,
      partDraft: item ? Object.assign({}, item) : {
        id: '',
        name: '',
        no: '',
        sn: '',
        qty: '',
        price: '',
        total: formatMoney(0)
      },
      sheetTitle: item ? TEXTS.editPart : TEXTS.addPart,
      sheetSubtitle: TEXTS.partSheetSubtitle
    });
    this.openSheet();
  },

  onPartDraftInput(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) return;
    const data = {};
    data[field] = e.detail.value;
    this.setData(data, () => {
      if (field === 'partDraft.qty' || field === 'partDraft.price') {
        const draft = this.data.partDraft || {};
        this.setData({ 'partDraft.total': formatMoney(calcPartTotal(draft.qty, draft.price)) });
      }
    });
  },

  savePartDraft() {
    const draft = this.data.partDraft || {};
    // 对齐旧页 AddPartsSumbit：部品名称、单价必填
    if (!normalizeString(draft.name) || !normalizeString(draft.price)) {
      wx.showToast({ title: TEXTS.partRequired, icon: 'none' });
      return;
    }
    if (!isValidPartQuantity(draft.qty)) {
      wx.showToast({ title: '部品数量必须是 int 范围内的整数', icon: 'none' });
      return;
    }
    const item = {
      id: normalizeString(draft.id) || 'part-local-' + Date.now(),
      name: normalizeString(draft.name),
      no: normalizeString(draft.no),
      sn: normalizeString(draft.sn),
      qty: String(draft.qty == null ? '' : draft.qty),
      price: normalizeString(draft.price),
      total: formatMoney(calcPartTotal(draft.qty, draft.price))
    };
    const list = this.data.partItems.map((part) => Object.assign({}, part));
    if (this.data.partEditingIndex >= 0) {
      list[this.data.partEditingIndex] = item;
    } else {
      list.push(item);
    }
    this.setData({ partItems: list }, () => {
      this.recalcFees();
      this.closeActiveSheet();
    });
  },

  deletePartDraft() {
    if (this.data.partEditingIndex < 0) {
      this.closeActiveSheet();
      return;
    }
    wx.showModal({
      title: TEXTS.confirm,
      content: TEXTS.partDeleteConfirm,
      success: (res) => {
        if (!res.confirm) return;
        const list = this.data.partItems.map((part) => Object.assign({}, part));
        list.splice(this.data.partEditingIndex, 1);
        this.setData({ partItems: list }, () => {
          this.recalcFees();
          this.closeActiveSheet();
        });
      }
    });
  },

  // 费用联动：部品合计 + 工时费 + 差旅费 + 其它费；总计为 0 时总计与大写留空（对齐旧页 SumChange）
  recalcFees() {
    const partsFee = sumPartsFee(this.data.partItems);
    const total = partsFee + toMoneyNumber(this.data.manHourFee) + toMoneyNumber(this.data.travelFee) + toMoneyNumber(this.data.otherFee);
    const hasTotal = total !== 0;
    this.setData({
      partsFeeText: formatMoney(partsFee),
      feeSum: hasTotal ? total.toFixed(2) : '',
      feeSumChinese: hasTotal ? changeNumMoneyToChinese(total.toFixed(2)) : ''
    });
  },

  onFeeInput(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (!field) return;
    const data = {};
    data[field] = e.detail.value;
    this.setData(data, () => {
      this.recalcFees();
    });
  },

  onNoteInput(e) {
    this.setData({ note: e.detail.value });
  },

  // 保存（对齐旧页 AddSumbit：校验顺序 → 确认弹窗 → 提交）
  onSaveTap() {
    if (this.data.isSaving) return;
    const model = this.data.modelOptions[this.data.modelIndex];
    if (!model) {
      wx.showToast({ title: TEXTS.modelRequired, icon: 'none' });
      return;
    }
    const worker = this.data.workerOptions[this.data.workerIndex];
    if (!worker) {
      wx.showToast({ title: TEXTS.workerRequired, icon: 'none' });
      return;
    }
    if (!normalizeString(this.data.sfdNo)) {
      wx.showToast({ title: TEXTS.sfdNoRequired, icon: 'none' });
      return;
    }
    wx.showModal({
      title: TEXTS.saveConfirmTitle,
      content: TEXTS.saveConfirmContent,
      success: (res) => {
        if (res.confirm) this.doSave();
      }
    });
  },

  async doSave() {
    if (this.data.isSaving) return;
    const model = this.data.modelOptions[this.data.modelIndex];
    const worker = this.data.workerOptions[this.data.workerIndex];
    const payload = {
      sApparatusId: normalizeString(model && model.sApparatusId),
      personInCharge: normalizeString(worker),
      xiangmu: normalizeString(this.data.xiangmuName),
      xiangmuCode: normalizeString(this.data.xiangmuCode),
      refNo: normalizeString(this.data.sfdNo),
      note: normalizeString(this.data.note),
      manHourFee: toMoneyNumber(this.data.manHourFee),
      travelFee: toMoneyNumber(this.data.travelFee),
      otherFee: toMoneyNumber(this.data.otherFee),
      parts: this.data.partItems.map((item) => ({
        partsName: normalizeString(item.name),
        partsNo: normalizeString(item.no),
        partsSN: normalizeString(item.sn),
        amount: toMoneyNumber(item.qty),
        amountText: String(item.qty == null ? '' : item.qty),
        price: toMoneyNumber(item.price)
      }))
    };
    this.setData({ isSaving: true });
    wx.showLoading({ title: TEXTS.saving, mask: true });
    try {
      const result = await this.requestApi(ENDPOINTS.create, payload, TEXTS.saveFailed);
      if (this._disposed) return;
      wx.hideLoading();
      // 通知列表页按当前查询快照重载
      cache.invalidateTags(['charges-list']);
      // 旧保存后 alert 完整结果；通知失败也必须可读，不能被成功 toast 和自动返回掩盖。
      wx.showModal({
        title: TEXTS.saveSuccess,
        content: result.msg || TEXTS.saveSuccess,
        showCancel: false,
        success: () => {
          if (this._disposed) return;
          wx.navigateBack({
            fail: () => {
              wx.redirectTo({ url: BROWSE_PAGE });
            }
          });
        }
      });
    } catch (error) {
      this.handleRequestFailure(error, TEXTS.saveFailed);
    } finally {
      wx.hideLoading();
      if (!this._disposed) this.setData({ isSaving: false });
    }
  },

  openSheet() {
    if (this._sheetCloseTimer) clearTimeout(this._sheetCloseTimer);
    if (this._sheetEnterTimer) clearTimeout(this._sheetEnterTimer);
    this.setData({
      sheetVisible: true,
      sheetEntered: false
    });
    this._sheetEnterTimer = setTimeout(() => {
      this._sheetEnterTimer = null;
      this.setData({ sheetEntered: true });
    }, SHEET_OPEN_DELAY_MS);
  },

  closeActiveSheet() {
    if (this._sheetEnterTimer) clearTimeout(this._sheetEnterTimer);
    this.setData({ sheetEntered: false });
    this._sheetCloseTimer = setTimeout(() => {
      this._sheetCloseTimer = null;
      this.setData({
        sheetVisible: false
      });
    }, SHEET_CLOSE_MS);
  },

  goBack() {
    if (this.data.sheetVisible) {
      this.closeActiveSheet();
      return;
    }
    const pages = getCurrentPages();
    if (Array.isArray(pages) && pages.length > 1) {
      wx.navigateBack({ delta: 1 });
      return;
    }
    wx.redirectTo({
      url: BROWSE_PAGE,
      fail: () => {
        wx.reLaunch({ url: HOME_PAGE });
      }
    });
  },

  noop() {},

  // 系统返回/侧滑：顶层遮罩优先关闭
  getOpenOverlayClosers: function () {
    var list = [];
    var self = this;
    if (self.data.sheetVisible && typeof self.closeActiveSheet === 'function') {
      list.push(function () { self.closeActiveSheet(); });
    }
    return list;
  },

}, { title: TEXTS.pageTitle, customNavigation: true }));
