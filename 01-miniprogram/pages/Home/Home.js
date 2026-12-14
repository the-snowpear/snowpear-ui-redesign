const auth = require('../../utils/auth');
const profileCache = require('../../utils/profile-cache');
const cache = require('../../utils/cache/index');
const identity = require('../../utils/identity');
const locationStore = require('../../utils/location');
const { createHomeWeather, buildFallbackStyle } = require('../../utils/home-weather');
var overlayBackIntercept = require('../../behaviors/overlay-back-intercept');

const {
  DEFAULT_AVATAR,
  getApiBaseUrl,
  normalizeAvatarUrl,
  resolveAvatarUrl,
  normalizeAvatarKey
} = require('../../utils/avatar');
const app = getApp();
const LOCATION_ROUTE = locationStore.HOME_LOCATION_ROUTE;
const LOCATION_NOTICE_TITLE = '\u5b9a\u4f4d\u63d0\u793a';
const LOCATION_FRESH_MS = locationStore.LOCATION_FRESH_MS;
const LOCATION_RETRY_COOLDOWN_MS = 5000;
const REQUEST_TIMEOUT_MS = locationStore.LOCATION_REQUEST_TIMEOUT_MS;
const DASHBOARD_ENDPOINT = '/api/HomeDashboard/GetDashboard';
const INITIAL_PENDING_DIALOG_DELAY_MS = 420;
const PENDING_DIALOG_ENTER_DELAY_MS = 24;
const PERSONAL_INFO_ENDPOINT = '/api/UserInfo/GetPersonalInfo';
const HOME_NAV_TITLE = '\u670d\u52a1\u5de5\u4f5c\u53f0';
const HOME_MY_PENDING_ICON = '/images/Home_Icons/home-my-pending-icon.png';
const HOME_CALENDAR_ICON = '/images/Home_Icons/home-calendar-icon.png';
const HOME_LOCATION_ACTION_ICON = '/images/Home_Icons/home-location-action-icon.png';
const HOME_DIRECTORY_ICON = '/images/Home_Icons/home-directory-icon.png';
const HOME_HELP_ICON = '/images/Home_Icons/home-help-icon.png';
const HOME_BOARD_ICON = '/images/Home_Icons/home-board-icon.png';
const HOME_OFFICE_ICON = '/images/Home_Icons/home-office-icon.png';
const HOME_PROFILE_ICON = '/images/Home_Icons/home-profile-icon.png';
const PH = {
  wrench: '\uE5D4',
  file_plus: '\uE236',
  calendar_plus: '\uE714',
  package: '\uE390',
  headset: '\uE584',
  house: '\uE2C2',
  truck: '\uE4B4',
  seal_check: '\uE606',
  calendar_check: '\uE712',
  check_square: '\uE186',
  scales: '\uE750',
  receipt: '\uE3EC',
  receipt_x: '\uED40',
  shopping_cart: '\uE41E',
  credit_card: '\uE1D2',
  calendar_x: '\uE10C',
  magnifying_glass: '\uE30C',
  folder_open: '\uE256',
  paper_plane_tilt: '\uE398',
  stethoscope: '\uE7EA',
  user_gear: '\uE4CC',
  gear_six: '\uE272',
  chalkboard: '\uE5FC',
  star: '\uE46A',
  users_three: '\uE68E',
  funnel: '\uE266',
  tag: '\uE478',
  file_text: '\uE23A',
  hand_coins: '\uEA8C',
  hand_arrow_down: '\uEA4E',
  monitor: '\uE32E',
  warehouse: '\uECD4',
  clipboard_text: '\uE198',
  list_bullets: '\uE2F2',
  calendar_blank: '\uE10A',
  airplane_takeoff: '\uE504',
  arrows_clockwise: '\uE094',
  book_bookmark: '\uE0E4',
  book_open: '\uE0E6',
  newspaper: '\uE344',
  books: '\uE758',
  key: '\uE2D6',
  warning: '\uE4E0',
  archive: '\uE00C',
  bell: '\uE0CE',
  shield_check: '\uE40C',
  users: '\uE4D6',
  desktop_tower: '\uE562',
  storefront: '\uE470',
  shopping_bag_open: '\uE418',
  megaphone: '\uE324',
  question: '\uE3E8',
  notebook: '\uE34E',
  tray: '\uE4AA',
  bookmarks: '\uE0EC',
  folders: '\uE260',
  list_dashes: '\uE2F4',
  moon: '\uE330',
  sun_horizon: '\uE5B6',
  sun: '\uE472'
};
const OFFICE_LOCATIONS_PAGE = '/pages/QuickAccess/OfficeLocations/OfficeLocations';
const DIRECTORY_PAGE = '/pages/Apply/quickapply/Directories/Directories';
const HELP_CENTER_PAGE = '/pages/QuickAccess/HelpCenter/HelpCenter';
const REALTIME_TRAVEL_PAGE = '/pages/Home/TravelList/TravelList';
const ANNOUNCEMENT_PAGE = '/pages/Home/Announcement/List/List';
const PENDING_ARRANGEMENT_PAGE = '/pages/Home/BlackboardPending/BlackboardPending';
const ONLINE_SUPPORT_LIST_PAGE = '/pages/Home/OnlineSupportList/OnlineSupportList';
const MANAGER_DISPATCH_PAGE = '/pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch';
const NO_SERVICE_AUDIT_PAGE = '/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit';
const NO_CHARGE_AUDIT_PAGE = '/pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit';
const VISIT_PLAN_AUDIT_PAGE = '/pages/ReviewConfirmation/VisitPlanAudit/VisitPlanAudit';
const PARTS_AUDIT_PAGE = '/pages/ReviewConfirmation/PartsAudit/PartsAudit';
const CONTRACT_AUDIT_PAGE = '/pages/ReviewConfirmation/ContractAudit/ContractAudit';
const PURCHASE_AUDIT_PAGE = '/pages/ReviewConfirmation/PurchaseAudit/PurchaseAudit';
const PAYMENT_AUDIT_PAGE = '/pages/ReviewConfirmation/PaymentAudit/PaymentAudit';
const LEAVE_AUDIT_PAGE = '/pages/ReviewConfirmation/LeaveAudit/LeaveAudit';
const CHARGES_AUDIT_PAGE = '/pages/ReviewConfirmation/ChargesAudit/ChargesAudit';
const NO_ARRIVAL_DISPATCH_PAGE = '/pages/Home/NoArrivalDispatch/NoArrivalDispatch';
const NO_FINISH_DISPATCH_PAGE = '/pages/Home/NoFinishDispatch/NoFinishDispatch';
const DISPATCH_BROWSE_PAGE = '/pages/Dispatch/DispatchBrowse/DispatchBrowse';
const CRM_BROWSE_PAGE = '/pages/CRM/CRMBrowse/CRMBrowse';
const VISIT_PLAN_BROWSE_PAGE = '/pages/CRM/VisitPlanBrowse/VisitPlanBrowse';
const FUNNEL_BROWSE_PAGE = '/pages/CRM/FunnelBrowse/FunnelBrowse';
const UI_PRICE_BROWSE_PAGE = '/pages/CRM/UIPriceBrowse/UIPriceBrowse';
const PHILIPS_PRICE_BROWSE_PAGE = '/pages/CRM/PhilipsPriceBrowse/PhilipsPriceBrowse';
const SIMENS_PRICE_BROWSE_PAGE = '/pages/CRM/SimensPriceBrowse/SimensPriceBrowse';

function logHomeDebug(step, extra) {
  // 常规运行不记录用户会话、定位响应或设备错误上下文。
  if (!app.globalData || app.globalData.isDebug !== true) return;
  if (typeof extra === 'undefined') {
    console.log(`[HomeDebug] ${step}`);
    return;
  }
  console.log(`[HomeDebug] ${step}`, extra);
}

function normalizeDrawerCountry(value) {
  const raw = String(value || '').trim();

  if (!raw || /^(china|cn)$/i.test(raw)) {
    return '\u4e2d\u56fd';
  }

  return raw;
}

function normalizeDrawerScope(value) {
  const raw = String(value || '').trim();

  if (!raw || /^(all|nationwide|global)$/i.test(raw)) {
    return '\u5168\u56fd';
  }

  return raw;
}

function updateServerUserInfo(patch = {}) {
  return profileCache.mergeServerUserInfo(patch);
}

function requestApi(path, data, method = 'POST') {
  const apiBaseUrl = getApiBaseUrl();

  if (!apiBaseUrl) {
    return Promise.reject(new Error('\u672a\u914d\u7f6e\u670d\u52a1\u5730\u5740'));
  }

  return new Promise((resolve, reject) => {
    wx.request({
      url: `${apiBaseUrl}${path}`,
      method,
      timeout: REQUEST_TIMEOUT_MS,
      data,
      header: {
        'content-type': 'application/json'
      },
      success: (res) => resolve(res.data || {}),
      fail: reject
    });
  });
}

function syncDashboardStorage(context = {}, fetchedAt) {
  const profileSummary = profileCache.getProfileSummary();
  const department = context.department || context.myArea || '';
  const myArea = context.myArea || '';
  const locatedArea = context.locatedArea || '';
  const authority = context.authority || '';
  const avatarUrl = normalizeAvatarUrl(profileSummary.avatarUrl || profileSummary.photoFile);
  const nickName = context.name || profileSummary.nickName || '';

  const nextPatch = {
    nickName,
    department,
    myArea,
    locatedArea,
    role: authority
  };
  if (avatarUrl) {
    nextPatch.avatarUrl = avatarUrl;
  }

  updateServerUserInfo(nextPatch);

  identity.acceptAuthorization(context, null, fetchedAt);
  identity.writeIdentityMirror({ myarea: myArea, area: locatedArea, department, name: nickName });
}

function includesAny(text, keywords) {
  const value = String(text || '').toLowerCase();
  return keywords.some((keyword) => value.indexOf(String(keyword).toLowerCase()) >= 0);
}

function isLocationAuthorizationDenied(error) {
  const errMsg = error && error.errMsg ? String(error.errMsg) : '';
  return includesAny(errMsg, ['auth deny', 'permission denied', 'authorize']);
}

function getLocationFailureMessage(error) {
  const errMsg = error && error.errMsg ? String(error.errMsg) : '';

  if (isLocationAuthorizationDenied(error)) {
    return '\u5fae\u4fe1\u5b9a\u4f4d\u6743\u9650\u672a\u5f00\u542f\uff0c\u8bf7\u5728\u624b\u673a\u6216\u5fae\u4fe1\u8bbe\u7f6e\u4e2d\u5141\u8bb8\u5b9a\u4f4d\uff0c\u5426\u5219\u4f1a\u5f71\u54cd\u4f60\u540e\u7eed\u5de5\u4f5c\u3002';
  }

  if (includesAny(errMsg, ['timeout'])) {
    return '\u5b9a\u4f4d\u8d85\u65f6\uff0c\u8bf7\u786e\u8ba4\u624b\u673a\u7f51\u7edc\u548c\u7cfb\u7edf\u5b9a\u4f4d\u670d\u52a1\u5df2\u5f00\u542f\uff0c\u7136\u540e\u91cd\u8bd5\uff0c\u5426\u5219\u4f1a\u5f71\u54cd\u4f60\u540e\u7eed\u5de5\u4f5c\u3002';
  }

  if (includesAny(errMsg, ['system permission', 'location service', 'system deny'])) {
    return '\u624b\u673a\u7cfb\u7edf\u5b9a\u4f4d\u670d\u52a1\u672a\u5f00\u542f\uff0c\u8bf7\u5148\u5728\u7cfb\u7edf\u8bbe\u7f6e\u4e2d\u6253\u5f00\u5b9a\u4f4d\uff0c\u5426\u5219\u4f1a\u5f71\u54cd\u4f60\u540e\u7eed\u5de5\u4f5c\u3002';
  }

  return '\u6682\u65f6\u65e0\u6cd5\u83b7\u53d6\u4f4d\u7f6e\uff0c\u8bf7\u68c0\u67e5\u624b\u673a\u5b9a\u4f4d\u8bbe\u7f6e\u540e\u91cd\u8bd5\uff0c\u5426\u5219\u4f1a\u5f71\u54cd\u4f60\u540e\u7eed\u5de5\u4f5c\u3002';
}

function getUploadFailureMessage(error) {
  const sessionId = auth.getSessionId();
  const statusCode = error && error.statusCode ? Number(error.statusCode) : 0;
  const errMsg = error && error.errMsg ? String(error.errMsg) : '';
  const apiBaseUrl = getApiBaseUrl();

  if (!sessionId) {
    return '\u5f53\u524d\u767b\u5f55\u72b6\u6001\u5df2\u5931\u6548\uff0c\u8bf7\u91cd\u65b0\u767b\u5f55\u540e\u518d\u8bd5\uff0c\u5426\u5219\u4f1a\u5f71\u54cd\u4f60\u540e\u7eed\u5de5\u4f5c\u3002';
  }

  if (statusCode === 400) {
    return '\u5f53\u524d\u4f4d\u7f6e\u4fe1\u606f\u4e0d\u5b8c\u6574\uff0c\u8bf7\u91cd\u8bd5\u4e00\u6b21\uff1b\u5982\u4ecd\u5931\u8d25\uff0c\u8bf7\u91cd\u65b0\u8fdb\u5165\u9875\u9762\u540e\u518d\u64cd\u4f5c\uff0c\u5426\u5219\u4f1a\u5f71\u54cd\u4f60\u540e\u7eed\u5de5\u4f5c\u3002';
  }

  if (statusCode >= 500) {
    return '\u670d\u52a1\u5668\u6682\u65f6\u5f02\u5e38\uff0c\u5f53\u524d\u4f4d\u7f6e\u65e0\u6cd5\u4e0a\u4f20\uff0c\u8bf7\u7a0d\u540e\u91cd\u8bd5\uff0c\u5426\u5219\u4f1a\u5f71\u54cd\u4f60\u540e\u7eed\u5de5\u4f5c\u3002';
  }

  if (includesAny(errMsg, ['timeout', 'request:fail', 'fail url not in domain list', 'ssl', 'certificate'])) {
    return '\u7f51\u7edc\u8fde\u63a5\u5f02\u5e38\uff0c\u5f53\u524d\u4f4d\u7f6e\u6682\u65f6\u65e0\u6cd5\u4e0a\u4f20\uff0c\u8bf7\u68c0\u67e5\u7f51\u7edc\u540e\u91cd\u8bd5\uff0c\u5426\u5219\u4f1a\u5f71\u54cd\u4f60\u540e\u7eed\u5de5\u4f5c\u3002';
  }

  if (apiBaseUrl && apiBaseUrl.indexOf('http://') === 0) {
    return '\u5f53\u524d\u670d\u52a1\u8fde\u63a5\u914d\u7f6e\u5f02\u5e38\uff0c\u6682\u65f6\u65e0\u6cd5\u4e0a\u4f20\u4f4d\u7f6e\uff0c\u8bf7\u8054\u7cfb\u7ba1\u7406\u5458\u68c0\u67e5\u670d\u52a1\u914d\u7f6e\uff0c\u5426\u5219\u4f1a\u5f71\u54cd\u4f60\u540e\u7eed\u5de5\u4f5c\u3002';
  }

  return '\u5f53\u524d\u4f4d\u7f6e\u4e0a\u4f20\u5931\u8d25\uff0c\u8bf7\u7a0d\u540e\u91cd\u8bd5\uff1b\u5982\u591a\u6b21\u5931\u8d25\uff0c\u8bf7\u5237\u65b0\u9875\u9762\u540e\u91cd\u65b0\u64cd\u4f5c\uff0c\u5426\u5219\u4f1a\u5f71\u54cd\u4f60\u540e\u7eed\u5de5\u4f5c\u3002';
}

function getGreeting(date = new Date()) {
  const hour = date.getHours();
  if (hour < 6) return { text: '\u51cc\u6668\u597d', icon: PH.moon, period: 'night' };
  if (hour < 12) return { text: '\u65e9\u4e0a\u597d', icon: PH.sun_horizon, period: 'morning' };
  if (hour < 18) return { text: '\u4e0b\u5348\u597d', icon: '\uD83C\uDF24\uFE0F', period: 'afternoon' };
  return { text: '\u665a\u4e0a\u597d', icon: PH.moon, period: 'night' };
}

function formatToday(date) {
  const weekdays = ['\u5468\u65e5', '\u5468\u4e00', '\u5468\u4e8c', '\u5468\u4e09', '\u5468\u56db', '\u5468\u4e94', '\u5468\u516d'];
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekday = weekdays[date.getDay()];
  return {
    full: `${month}\u6708${day}\u65e5 ${weekday}`,
    dateLabel: `${month}\u6708${day}\u65e5`,
    weekLabel: weekday.replace('\u5468', '\u661f\u671f'),
    month: String(month),
    day: String(day),
    weekday
  };
}

function formatClock(date) {
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}

function formatClockSeconds(date) {
  return String(date.getSeconds()).padStart(2, '0');
}

// 只保留 WXML 实际绑定的字段；原 greetIcon/greetPeriod/todayLabel/timeGlowStyle/timeShadowStyle 页面未使用，
// 却随秒表每秒下发，其中两个样式串每秒都在变化
function buildTimeCardState(date = new Date()) {
  const today = formatToday(date);
  const greet = getGreeting(date);

  return {
    greetText: greet.text,
    todayDateLabel: today.dateLabel,
    todayWeekLabel: today.weekLabel,
    lastUpdatedText: formatClock(date),
    timeSecondsText: formatClockSeconds(date),
    // 天气与时钟共用当前分钟，休眠恢复后由下一次时钟更新同步昼夜。
    weatherTime: Math.floor(date.getTime() / 60000) * 60000
  };
}

function getHomeNavLayout() {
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
      : {};
    const appBaseInfo = typeof wx.getAppBaseInfo === 'function'
      ? wx.getAppBaseInfo()
      : {};
    const screenWidth = Number(
      (windowInfo && windowInfo.screenWidth)
      || (windowInfo && windowInfo.windowWidth)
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
      navBarHeight,
      weatherPixelRatio: Math.min(2, Math.max(1, Number(windowInfo && windowInfo.pixelRatio) || 1)),
      topNavShellStyle: `padding-top:${statusBarHeight}px;height:${navBarHeight}px;`,
      topNavRowStyle: `height:${navRowHeight}px;padding:${gap}px ${sideInset}px;`,
      topNavSideStyle: `width:${capsuleWidth}px;height:${capsuleHeight}px;`,
      topNavTitleWrapStyle: `height:${capsuleHeight}px;`,
      topNavPlaceholderStyle: `height:${navBarHeight}px;`,
      drawerToggleStyle: `width:${capsuleHeight}px;height:${capsuleHeight}px;`,
      // 抽屉悬浮卡片顶在导航行下方 8px，与胶囊、× 都不重叠
      drawerPanelStyle: `top:${navBarHeight + 8}px;`
    };
  } catch (error) {
    const navBarHeight = fallback.statusBarHeight + fallback.gap * 2 + fallback.capsuleHeight;
    const navRowHeight = fallback.gap * 2 + fallback.capsuleHeight;

    return {
      navBarHeight,
      weatherPixelRatio: 1,
      topNavShellStyle: `padding-top:${fallback.statusBarHeight}px;height:${navBarHeight}px;`,
      topNavRowStyle: `height:${navRowHeight}px;padding:${fallback.gap}px ${fallback.sideInset}px;`,
      topNavSideStyle: `width:${fallback.capsuleWidth}px;height:${fallback.capsuleHeight}px;`,
      topNavTitleWrapStyle: `height:${fallback.capsuleHeight}px;`,
      topNavPlaceholderStyle: `height:${navBarHeight}px;`,
      drawerToggleStyle: `width:${fallback.capsuleHeight}px;height:${fallback.capsuleHeight}px;`,
      drawerPanelStyle: `top:${navBarHeight + 8}px;`
    };
  }
}

function sumValues(items) {
  return items.reduce((sum, item) => sum + toSafeNumber(item.value), 0);
}

function padValue(value) {
  return String(value).padStart(2, '0');
}

function toSafeNumber(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function formatMetricValue(value) {
  return padValue(toSafeNumber(value));
}

function formatBadgeValue(value) {
  const parsed = toSafeNumber(value);
  return parsed > 0 ? padValue(parsed) : '';
}

function sumPositiveValues() {
  let total = 0;
  for (let i = 0; i < arguments.length; i += 1) {
    total += Math.max(0, toSafeNumber(arguments[i]));
  }
  return total;
}

function parseHexColor(hex) {
  const value = String(hex || '').replace('#', '').trim();
  if (value.length !== 6) return null;

  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);

  if ([r, g, b].some(Number.isNaN)) return null;
  return { r, g, b };
}

function hexToRgba(hex, alpha) {
  const color = parseHexColor(hex);
  if (!color) return hex;
  return `rgba(${color.r}, ${color.g}, ${color.b}, ${alpha})`;
}

function mixHexWithWhite(hex, amount, alpha) {
  const color = parseHexColor(hex);
  if (!color) return hex;

  const ratio = Math.max(0, Math.min(1, amount));
  const r = Math.round(color.r + (255 - color.r) * ratio);
  const g = Math.round(color.g + (255 - color.g) * ratio);
  const b = Math.round(color.b + (255 - color.b) * ratio);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function buildPendingCards() {
  return [
    { key: 'arrange', label: '\u5f85\u5b89\u6392\u4e8b\u9879', value: '00', detail: '\u5f53\u524d\u5f85\u5206\u914d\u7684\u5de5\u5355\u548c\u5b89\u6392\u4e8b\u9879', page: PENDING_ARRANGEMENT_PAGE + '?areaScope=located', legacy: 'home/BlackBoardBrowse.html', color: '#3B82F6' },
    { key: 'online', label: '\u5f85\u5728\u7ebf\u53d7\u4ed8', value: '00', detail: '\u5f53\u524d\u7b49\u5f85\u5728\u7ebf\u53d7\u4ed8\u7684\u652f\u6301\u8bf7\u6c42', page: ONLINE_SUPPORT_LIST_PAGE, legacy: 'audit/OnlineSupport.html', color: '#8B5CF6' },
    { key: 'arrival', label: '\u672a\u5230\u8fbe\u6d3e\u5de5', value: '00', detail: '\u5f53\u524d\u8d85\u65f6\u672a\u5230\u573a\u7684\u6d3e\u5de5\u4efb\u52a1', page: NO_ARRIVAL_DISPATCH_PAGE, legacy: 'home/RealtimeEngneer.html?strS=noArrive', color: '#F59E0B' },
    { key: 'finish', label: '\u672a\u5b8c\u6210\u6d3e\u5de5', value: '00', detail: '\u5f53\u524d\u5c1a\u672a\u95ed\u73af\u5b8c\u6210\u7684\u6d3e\u5de5\u5de5\u5355', page: NO_FINISH_DISPATCH_PAGE, legacy: 'home/RealtimeEngneer.html?strS=noFinish', color: '#EF4444' }
  ].map((card) => {
    const tintProfile = {
      arrange: { strongMix: 0.88, strongAlpha: 0.82, softMix: 0.96, softAlpha: 0.50 },
      online: { strongMix: 0.89, strongAlpha: 0.82, softMix: 0.965, softAlpha: 0.50 },
      arrival: { strongMix: 0.90, strongAlpha: 0.80, softMix: 0.97, softAlpha: 0.48 },
      finish: { strongMix: 0.91, strongAlpha: 0.78, softMix: 0.975, softAlpha: 0.46 }
    }[card.key] || { strongMix: 0.88, strongAlpha: 0.82, softMix: 0.96, softAlpha: 0.50 };

    return {
      ...card,
      accentColor: {
        arrange: '#1D4ED8',
        online: '#6D28D9',
        arrival: '#B45309',
        finish: '#B91C1C'
      }[card.key] || card.color,
      tintStrong: mixHexWithWhite(card.color, tintProfile.strongMix, tintProfile.strongAlpha),
      tintSoft: mixHexWithWhite(card.color, tintProfile.softMix, tintProfile.softAlpha),
      glowColor: hexToRgba(card.color, 0.12)
    };
  });
}

function getPendingBlobStyle(index) {
  const safeIndex = Number(index) || 0;
  // Keep the active capsule clear of both neighboring dots.
  const step = 24;
  return `transform: translate(${safeIndex * step}rpx, -50%);`;
}

function buildHeroStats(pendingCards) {
  const heroStats = arguments.length > 1 && arguments[1] ? arguments[1] : {};
  const moduleCounts = arguments.length > 2 && arguments[2] ? arguments[2] : {};
  const engineer = toSafeNumber(heroStats.engineer);
  const business = toSafeNumber(heroStats.business);
  const announcementUnread = Object.prototype.hasOwnProperty.call(heroStats, 'announcement')
    ? toSafeNumber(heroStats.announcement)
    : toSafeNumber(moduleCounts.announcementUnread);

  return [
    {
      key: 'engineer',
      label: '\u7ef4\u4fee\u5de5\u7a0b\u5e08',
      value: formatMetricValue(engineer),
      detail: '\u5f53\u524d\u5728\u5916\u6267\u884c\u7684\u5de5\u7a0b\u5e08',
      icon: PH.wrench,
      gradient: 'linear-gradient(135deg, #3B82F6, #60A5FA)',
      page: `${REALTIME_TRAVEL_PAGE}?category=engineer`
    },
    {
      key: 'business',
      label: '\u5de1\u8bbf\u8425\u4e1a',
      value: formatMetricValue(business),
      detail: '\u5f53\u524d\u5916\u51fa\u5de1\u8bbf\u7684\u4e1a\u52a1\u4eba\u5458',
      icon: PH.users_three,
      gradient: 'linear-gradient(135deg, #10B981, #34D399)',
      page: `${REALTIME_TRAVEL_PAGE}?category=business`
    },
    {
      key: 'announcement',
      label: '\u672a\u9605\u516c\u544a',
      value: formatMetricValue(announcementUnread),
      detail: '\u5f53\u524d\u8303\u56f4\u5185\u5c1a\u672a\u9605\u8bfb\u7684\u516c\u544a\u6570\u91cf',
      icon: PH.bell,
      gradient: 'linear-gradient(135deg, #F97316, #FB7185)',
      legacy: 'modal:announcementUnread'
    }
  ];
}

function buildQuickActions() {
  return [
    { key: 'myPending', label: '\u672c\u4eba\u4ee3\u529e', icon: '\u529e', imageSrc: HOME_MY_PENDING_ICON, gradient: 'linear-gradient(135deg, #3B82F6, #6366F1)', legacy: 'modal:myPending' },
    { key: 'calendar', label: '\u5de5\u4f5c\u65e5\u5386', icon: '\u65e5', imageSrc: HOME_CALENDAR_ICON, gradient: 'linear-gradient(135deg, #F59E0B, #F97316)', page: '/pages/Apply/quickapply/Calendar/Calendar', legacy: 'home/calander.html' },
    { key: 'location', label: '\u6211\u7684\u4f4d\u7f6e', icon: '\u4f4d', imageSrc: HOME_LOCATION_ACTION_ICON, gradient: 'linear-gradient(135deg, #EF4444, #F97316)', page: '/pages/Home/MyLocation/MyLocation', legacy: 'home/getlocation.html' },
    { key: 'directory', label: '\u901a\u8baf\u7c3f', icon: '\u7c3f', imageSrc: HOME_DIRECTORY_ICON, gradient: 'linear-gradient(135deg, #8B5CF6, #A78BFA)', page: DIRECTORY_PAGE, legacy: 'home/Directories.html' },
    { key: 'help', label: '\u4f7f\u7528\u5e2e\u52a9', icon: '\u52a9', imageSrc: HOME_HELP_ICON, gradient: 'linear-gradient(135deg, #06B6D4, #22D3EE)', page: HELP_CENTER_PAGE, legacy: 'home/Help.html' },
    { key: 'board', page: '/pages/Other/MessageBoard/MessageBoard', label: '\u7559\u8a00\u677f', icon: '\u677f', imageSrc: HOME_BOARD_ICON, gradient: 'linear-gradient(135deg, #10B981, #34D399)', legacy: 'home/MessageBoard.html' },
    { key: 'office', label: '\u529e\u4e8b\u5904', icon: '\u529e', imageSrc: HOME_OFFICE_ICON, gradient: 'linear-gradient(135deg, #F97316, #FB923C)', page: OFFICE_LOCATIONS_PAGE, legacy: 'home/DiligentiaOfficeAddress.html' },
    { key: 'profile', label: '\u6211\u7684\u4fe1\u606f', icon: '\u6211', imageSrc: HOME_PROFILE_ICON, gradient: 'linear-gradient(135deg, #6366F1, #818CF8)', page: '/pages/Profile/PersonalInfo/PersonalInfo', legacy: 'home/PersonalInfo.html' }
  ];
}

function buildModuleGroups() {
  return [
    {
      drawerKey: 'apply',
      icon: PH.tray,
      anchorId: 'drawer-section-apply',
      title: '\u53d7\u7406\u7533\u8bf7',
      note: '\u7ef4\u4fee\u3001\u975e\u7ef4\u4fee\u3001\u8ba1\u5212\u4e0e\u90e8\u54c1',
      accent: '#0891B2',
      gradientFrom: '#0891B2',
      gradientTo: '#22D3EE',
      bodyTint: 'rgba(8,145,178,0.18)',
      cardTint: 'rgba(8,145,178,0.7)',
      shadowTint: 'rgba(8,145,178,0.4)',
      items: [
        { key: 'dispatchApply', label: '\u7ef4\u4fee\u53d7\u7406', icon: PH.wrench, page: '/pages/Apply/DispatchApply/DispatchApply', legacy: 'apply/DispatchApply.html', badge: '01' },
        { key: 'noServiceApply', label: '\u65b0\u975e\u7ef4\u4fee', icon: PH.file_plus, page: '/pages/Apply/NoServiceApply/NoServiceApply', legacy: 'apply/NoServiceApply.html' },
        { key: 'visitPlanApply', label: '\u65b0\u8ba1\u5212', icon: PH.calendar_plus, page: '/pages/Apply/VisitPlanApply/VisitPlanApply', legacy: 'apply/VisitPlanApply.html' },
        { key: 'partsApply', label: '\u7533\u8bf7\u90e8\u54c1', icon: PH.package, page: '/pages/Apply/PartsApply/PartsApply', legacy: 'apply/PartsApply.html', badge: '03' }
      ]
    },
    {
      drawerKey: 'audit',
      icon: PH.seal_check,
      anchorId: 'drawer-section-audit',
      title: '\u5ba1\u6838\u786e\u8ba4',
      note: '\u5728\u7ebf\u53d7\u7406\u3001\u6d3e\u5de5\u3001\u8d39\u7528\u4e0e\u5408\u540c\u5ba1\u6279',
      accent: '#3B82F6',
      gradientFrom: '#3B82F6',
      gradientTo: '#60A5FA',
      bodyTint: 'rgba(59,130,246,0.18)',
      cardTint: 'rgba(59,130,246,0.7)',
      shadowTint: 'rgba(59,130,246,0.4)',
      items: [
        { key: 'onlineSupport', label: '\u5728\u7ebf\u53d7\u4ed8', icon: PH.stethoscope, page: ONLINE_SUPPORT_LIST_PAGE, legacy: 'audit/OnlineSupport.html', badge: '05' },
        { key: 'managerDispatch', label: '\u7ef4\u4fee\u6d3e\u5de5', icon: PH.user_gear, page: MANAGER_DISPATCH_PAGE, legacy: 'audit/BUManagerDispatch.html', badge: '08' },
        { key: 'noServiceAudit', label: '\u975e\u7ef4\u4fee\u786e\u8ba4', icon: PH.seal_check, page: NO_SERVICE_AUDIT_PAGE, legacy: 'audit/NoServicetobeAudit.html' },
        { key: 'visitPlanAudit', label: '\u8ba1\u5212\u5ba1\u6838', icon: PH.calendar_check, page: VISIT_PLAN_AUDIT_PAGE, legacy: 'audit/VisitPlantobeAudit.html' },
        { key: 'partsAudit', label: '\u90e8\u54c1\u5ba1\u6838', icon: PH.check_square, page: PARTS_AUDIT_PAGE, legacy: 'audit/PartsApplytobeAudit.html', badge: '02' },
        { key: 'contractAudit', label: '\u5408\u540c\u5ba1\u6838', icon: PH.scales, page: CONTRACT_AUDIT_PAGE, legacy: 'audit/ContracttobeAudit.html' },
        { key: 'chargesAudit', label: '\u8d39\u7528\u786e\u8ba4', icon: PH.receipt, page: CHARGES_AUDIT_PAGE, legacy: 'audit/ChargestobeAudit.html', badge: '04' },
        { key: 'noChargesAudit', label: '\u65e0\u6536\u8d39\u786e\u8ba4', icon: PH.receipt_x, page: NO_CHARGE_AUDIT_PAGE, legacy: 'audit/NoChargestobeAudit.html' },
        { key: 'purchaseAudit', label: '\u91c7\u8d2d\u5ba1\u6279', icon: PH.shopping_cart, page: PURCHASE_AUDIT_PAGE, legacy: 'audit/PurchasetobeAudit.html' },
        { key: 'paymentAudit', label: '\u4ed8\u6b3e\u5ba1\u6279', icon: PH.credit_card, page: PAYMENT_AUDIT_PAGE, legacy: 'audit/PaymenttobeAudit.html' },
        { key: 'leaveAudit', label: '\u4f11\u5047\u5ba1\u6279', icon: PH.calendar_x, page: LEAVE_AUDIT_PAGE, legacy: 'audit/LeaveApplytobeAudit.html' }
      ]
    },
    {
      drawerKey: 'dispatch',
      icon: PH.truck,
      anchorId: 'drawer-section-dispatch',
      title: '\u6d3e\u5de5\u7ba1\u7406',
      note: '\u5728\u7ebf\u6848\u4ef6\u3001\u6d3e\u5de5\u67e5\u8be2\u4e0e\u8bc4\u5206',
      accent: '#F59E0B',
      gradientFrom: '#F59E0B',
      gradientTo: '#FBBF24',
      bodyTint: 'rgba(245,158,11,0.18)',
      cardTint: 'rgba(245,158,11,0.7)',
      shadowTint: 'rgba(245,158,11,0.4)',
      items: [
        { key: 'onlineBrowse', label: '\u5728\u7ebf\u6848\u4ef6', icon: PH.folder_open, page: '/pages/Dispatch/OnlineSupportBrowse/OnlineSupportBrowse', legacy: 'dispatch/OnlineSupportBrowse.html' },
        { key: 'shuKunBrowse', label: '数坤派单', icon: PH.truck, page: '/pages/Dispatch/ShuKunSWOBrowse/ShuKunSWOBrowse', legacy: 'dispatch/ShuKunSWOBrowse.html' },
        { key: 'dispatchBrowse', label: '\u6d3e\u5de5\u67e5\u8be2', icon: PH.magnifying_glass, page: '/pages/Dispatch/DispatchBrowse/DispatchBrowse', legacy: 'dispatch/DispatchBrowse.html', badge: '09' },
        { key: 'maintainBrowse', label: '\u70b9\u68c0\u9879\u76ee', icon: PH.gear_six, page: '/pages/Dispatch/MaintainBrowse/MaintainBrowse', legacy: 'dispatch/MaintainBrowse.html' },
        { key: 'boardBrowse', label: '\u5c0f\u9ed1\u677f', icon: PH.chalkboard, page: PENDING_ARRANGEMENT_PAGE + '?areaScope=responsible', legacy: 'dispatch/BlackBoardBrowse.html', badge: '06' },
        { key: 'reimburseBrowse', label: '\u62a5\u9500\u5355', icon: PH.receipt, page: '/pages/Dispatch/ReimburseBrowse/ReimburseBrowse', legacy: 'dispatch/ReimburseBrowse.html' },
        { key: 'scoreBrowse', label: '\u6d3e\u5de5\u8bc4\u5206', icon: PH.star, page: '/pages/Dispatch/DispatchScoreBrowse/DispatchScoreBrowse', legacy: 'dispatch/DispatchScoreBrowse.html' }
      ]
    },
    {
      drawerKey: 'crm',
      icon: PH.users_three,
      anchorId: 'drawer-section-crm',
      title: 'CRM',
      note: '\u5ba2\u6237\u8ddf\u8fdb\u3001\u8ba1\u5212\u4e0e\u4ef7\u683c\u4fe1\u606f',
      accent: '#8B5CF6',
      gradientFrom: '#8B5CF6',
      gradientTo: '#A78BFA',
      bodyTint: 'rgba(139,92,246,0.18)',
      cardTint: 'rgba(139,92,246,0.7)',
      shadowTint: 'rgba(139,92,246,0.4)',
      items: [
        { key: 'crmBrowse', label: 'CRM', icon: PH.users_three, page: CRM_BROWSE_PAGE, legacy: 'crm/CRMBrowse.html' },
        { key: 'visitPlanBrowse', label: '\u8ba1\u5212', icon: PH.calendar_plus, page: VISIT_PLAN_BROWSE_PAGE, legacy: 'crm/VisitPlanBrowse.html', badge: '03' },
        { key: 'funnelBrowse', label: 'F/P', icon: PH.funnel, page: FUNNEL_BROWSE_PAGE, legacy: 'crm/FunnelBrowse.html' },
        { key: 'uiPriceBrowse', label: '\u8054\u5f71\u4ef7\u683c', icon: PH.tag, page: UI_PRICE_BROWSE_PAGE, legacy: 'crm/UIPriceBrowse.html' },
        { key: 'philipsPriceBrowse', label: 'Philips\u4ef7\u683c', icon: PH.tag, page: PHILIPS_PRICE_BROWSE_PAGE, legacy: 'crm/PhilipsPriceBrowse.html' },
        { key: 'simensPriceBrowse', label: 'SIMENS\u4ef7\u683c', icon: PH.tag, page: SIMENS_PRICE_BROWSE_PAGE, legacy: 'crm/SIMENSPriceBrowse.html' },
      ]
    },
    {
      drawerKey: 'finance',
      icon: PH.bookmarks,
      anchorId: 'drawer-section-finance',
      title: '\u53f0\u8d26\u7ba1\u7406',
      note: '\u5408\u540c\u3001\u6536\u8d39\u5355\u3001\u53d1\u7968\u4e0e\u4ed8\u6b3e',
      accent: '#EF4444',
      gradientFrom: '#EF4444',
      gradientTo: '#F87171',
      bodyTint: 'rgba(239,68,68,0.18)',
      cardTint: 'rgba(239,68,68,0.7)',
      shadowTint: 'rgba(239,68,68,0.4)',
      items: [
        { key: 'contractBrowse', label: '\u5408\u540c', icon: PH.file_text, page: '/pages/FinanceManagement/ContractBrowse/ContractBrowse', legacy: 'finance/ContractBrowse.html' },
        { key: 'chargesBrowse', label: '\u6536\u8d39\u5355', icon: PH.receipt, page: '/pages/FinanceManagement/ChargesBrowse/ChargesBrowse', legacy: 'finance/ChargesBrowse.html' },
        { key: 'receiptBrowse', label: '\u53d1\u7968', icon: PH.receipt_x, page: '/pages/FinanceManagement/ReceiptBrowse/ReceiptBrowse', legacy: 'finance/ReceiptBrowse.html' },
        { key: 'incomeBrowse', label: '\u5230\u6b3e', icon: PH.hand_coins, page: '/pages/FinanceManagement/IncomeBrowse/IncomeBrowse', legacy: 'finance/IncomeBrowse.html' },
        { key: 'claimBrowse', label: '\u9886\u7528', icon: PH.hand_arrow_down, page: '/pages/FinanceManagement/ClaimBrowse/ClaimBrowse', legacy: 'finance/ClaimBrowse.html' },
        { key: 'purchaseBrowse', label: '\u91c7\u8d2d', icon: PH.shopping_cart, page: '/pages/FinanceManagement/PurchaseBrowse/PurchaseBrowse', legacy: 'finance/PurchaseBrowse.html' },
        { key: 'paymentBrowse', label: '\u4ed8\u6b3e', icon: PH.credit_card, page: '/pages/FinanceManagement/PaymentBrowse/PaymentBrowse', legacy: 'finance/PaymentBrowse.html' },
        { key: 'invoiceBrowse', label: '\u6570\u7535\u53d1\u7968', icon: PH.monitor, page: '/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse', legacy: 'finance/InvoiceBrowse.html' },
      ]
    },
    {
      drawerKey: 'parts',
      icon: PH.package,
      anchorId: 'drawer-section-parts',
      title: '\u90e8\u54c1\u7ba1\u7406',
      note: '\u90e8\u54c1\u3001\u5e93\u5b58\u4e0e\u51fa\u5165\u5e93\u660e\u7ec6',
      accent: '#10B981',
      gradientFrom: '#10B981',
      gradientTo: '#34D399',
      bodyTint: 'rgba(16,185,129,0.18)',
      cardTint: 'rgba(16,185,129,0.7)',
      shadowTint: 'rgba(16,185,129,0.4)',
      items: [
        { key: 'partsBrowse', label: '\u90e8\u54c1\u67e5\u8be2', icon: PH.package, page: '/pages/PartManagement/PartsBrowse/PartsBrowse', legacy: 'part/canonPartsBrowse.html' },
        { key: 'partStockBrowse', label: '\u5e93\u5b58\u67e5\u8be2', icon: PH.warehouse, page: '/pages/PartManagement/PartStockBrowse/PartStockBrowse', legacy: 'part/PartStockBrowse.html' },
        { key: 'stockOutDocs', label: '出库部品', icon: PH.clipboard_text, page: '/pages/PartManagement/PartsDeliverBrowse/PartsDeliverBrowse', legacy: 'part/PartsDeliverBrowse.html' },
        { key: 'stockOutParts', label: '维修部品', icon: PH.list_bullets, page: '/pages/PartManagement/PartsRepairBrowse/PartsRepairBrowse', legacy: 'part/PartsRepairBrowse.html' },
        { key: 'partHandle', page: '/pages/PartManagement/PartsDoaBrowse/PartsDoaBrowse', label: 'DOA部品', icon: PH.wrench, legacy: 'part/Partsindex.html' },
      ]
    },
    {
      drawerKey: 'leaveAttendance',
      icon: PH.calendar_check,
      anchorId: 'drawer-section-leave-attendance',
      title: '\u4f11\u5047\u8003\u52e4',
      note: '\u5de5\u4f5c\u65e5\u5386\u3001\u4f11\u5047\u7533\u8bf7\u4e0e\u6362\u4f11\u67e5\u8be2',
      accent: '#F472B6',
      gradientFrom: '#F472B6',
      gradientTo: '#F9A8D4',
      bodyTint: 'rgba(244,114,182,0.18)',
      cardTint: 'rgba(244,114,182,0.7)',
      shadowTint: 'rgba(244,114,182,0.4)',
      items: [
        { key: 'workCalendar', label: '\u5de5\u4f5c\u65e5\u5386', icon: PH.calendar_blank, page: '/pages/Apply/quickapply/Calendar/Calendar', legacy: 'home/calander.html' },
        { key: 'leaveBrowse', label: '\u4f11\u5047\u67e5\u8be2', icon: PH.calendar_x, page: '/pages/HumanResources/LeaveBrowse/LeaveBrowse', legacy: 'hr/LeaveBrowse.html' },
        { key: 'leaveApplyBrowse', label: '\u4f11\u5047\u7533\u8bf7', icon: PH.airplane_takeoff, page: '/pages/HumanResources/LeaveApplyBrowse/LeaveApplyBrowse', legacy: 'hr/LeaveApplyBrowse.html' },
        { key: 'swapLeaveBrowse', label: '\u6362\u4f11\u67e5\u8be2', icon: PH.arrows_clockwise, page: '/pages/HumanResources/SwapLeaveBrowse/SwapLeaveBrowse', legacy: 'hr/SwapLeaveBrowse.html' }
      ]
    },
    {
      drawerKey: 'document',
      icon: PH.folders,
      anchorId: 'drawer-section-document',
      title: '\u8d44\u6599\u6587\u6863',
      note: '\u624b\u518c\u3001\u7ef4\u4fee\u603b\u7ed3\u4e0e\u6587\u732e\u8d44\u6599',
      accent: '#06B6D4',
      gradientFrom: '#06B6D4',
      gradientTo: '#22D3EE',
      bodyTint: 'rgba(6,182,212,0.18)',
      cardTint: 'rgba(6,182,212,0.7)',
      shadowTint: 'rgba(6,182,212,0.4)',
      items: [
        { key: 'canonxc', label: 'CANON XC', icon: PH.book_bookmark, page: '/pages/Document/CANONXCBrowse/CANONXCBrowse', legacy: 'document/CANONXCBrowse.html' },
        { key: 'manual', label: '\u624b\u518c', icon: PH.book_open, page: '/pages/Document/ManualBrowse/ManualBrowse', legacy: 'document/ManualBrowse.html' },
        { key: 'fsm', label: 'FSM', icon: PH.newspaper, page: '/pages/Document/FSMBrowse/FSMBrowse', legacy: 'document/FSMBrowse.html' },
        { key: 'report', label: '\u7ef4\u4fee\u62a5\u544a', icon: PH.file_text, page: '/pages/Document/ReportBrowse/ReportBrowse', legacy: 'document/ReportBrowse.html' },
        { key: 'mx16', label: 'MX-16', icon: PH.books, page: '/pages/Document/Mx16Browse/Mx16Browse', legacy: 'document/Mx16Browse.html' },
        { key: 'accessCode', label: 'AccessCT', icon: PH.key, page: '/pages/Document/AccessCTBrowse/AccessCTBrowse', legacy: 'document/AccessCodeBrowse.html' },
        { key: 'hologic', label: 'HOLOGIC', icon: PH.warning, page: '/pages/Document/HologicErrorBrowse/HologicErrorBrowse', legacy: 'document/HologicErrorBrowse.html' },
        { key: 'companyDocument', label: '\u516c\u53f8\u6587\u732e', icon: PH.archive, page: '/pages/Document/CompanyDocumentBrowse/CompanyDocumentBrowse', legacy: 'document/DocumentBrowse.html' },
      ]
    },
    {
      drawerKey: 'other',
      icon: PH.list_dashes,
      anchorId: 'drawer-section-other',
      title: '\u5176\u4ed6',
      note: '\u7cfb\u7edf\u67e5\u8be2\u3001\u516c\u544a\u901a\u77e5\u4e0e\u8f85\u52a9\u5165\u53e3',
      accent: '#6366F1',
      gradientFrom: '#6366F1',
      gradientTo: '#818CF8',
      bodyTint: 'rgba(99,102,241,0.18)',
      cardTint: 'rgba(99,102,241,0.7)',
      shadowTint: 'rgba(99,102,241,0.4)',
      items: [
        { key: 'wechatVerify', page: '/pages/Other/WechatVerify/WechatVerify', label: '\u5fae\u4fe1\u8ba4\u8bc1', icon: PH.shield_check, legacy: 'other/WechatVerify.html' },
        { key: 'userBrowse', page: '/pages/Other/UserBrowse/UserBrowse', label: '\u7528\u6237\u67e5\u8be2', icon: PH.users, legacy: 'other/UserBrowse.html' },
        { key: 'deviceBrowse', page: '/pages/Other/DeviceBrowse/DeviceBrowse', label: '\u8bbe\u5907\u67e5\u8be2', icon: PH.desktop_tower, legacy: 'other/DeviceBrowse.html' },
        { key: 'supplierBrowse', page: '/pages/Other/CompanyBrowse/CompanyBrowse', label: '\u4f9b\u5e94\u4ee3\u7406\u5546', icon: PH.storefront, legacy: 'other/CompanyBrowse.html' },
        { key: 'productBrowse', page: '/pages/Other/ProductBrowse/ProductBrowse', label: '\u4ea7\u54c1\u67e5\u8be2', icon: PH.shopping_bag_open, legacy: 'other/CompanyBrowse.html' },
        { key: 'announcement', label: '\u516c\u544a\u901a\u77e5', icon: PH.megaphone, page: ANNOUNCEMENT_PAGE, legacy: 'home/Announcement.html' },
        { key: 'helpCenter', label: '\u4f7f\u7528\u5e2e\u52a9', icon: PH.question, page: HELP_CENTER_PAGE, legacy: 'home/Help.html' },
        { key: 'messageBook', page: '/pages/Other/MessageBoard/MessageBoard', label: '\u7559\u8a00\u672c', icon: PH.notebook, legacy: 'home/MessageBoard.html' }
      ]
    }
  ];
}

function readUserProfile() {
  const profileSummary = profileCache.getProfileSummary();
  const globalUserInfo = app && app.globalData ? app.globalData.userInfo || {} : {};
  const name = profileSummary.nickName || '\u8bf7\u8bbe\u7f6e\u6635\u79f0';
  const area = profileSummary.department || profileSummary.myArea || '\u6240\u5c5e\u90e8\u95e8';
  const role = profileSummary.role || '\u7ef4\u4fee\u5de5\u7a0b\u5e08';
  const drawerCountry = normalizeDrawerCountry(profileSummary.country || globalUserInfo.country);
  const drawerScope = normalizeDrawerScope(profileSummary.drawerScope);
  return {
    name,
    area,
    role,
    drawerMetaText: `${drawerCountry}\uFF0C${drawerScope}`,
    avatarUrl: normalizeAvatarUrl(profileSummary.avatarUrl || profileSummary.photoFile) || DEFAULT_AVATAR
  };
}

function applyPendingCardData(cards, pendingData = {}) {
  return cards.map((card) => ({
    ...card,
    value: formatMetricValue(pendingData[card.key])
  }));
}

// 对齐旧 index.html GetdaibanCount 弹窗顺序：部品(4)→合同(5)→休假(10)→采购(7)→付款(8)→未关闭派工(6)→未结束计划(9)
function buildMyPendingDialogItems(moduleCounts = {}) {
  return [
    {
      key: 'partsAuditMine',
      title: '\u90e8\u54c1\u5ba1\u6279',
      note: '\u6709\u90e8\u54c1\u7533\u8bf7\u9700\u8981\u4f60\u5ba1\u6279',
      icon: PH.check_square,
      count: toSafeNumber(moduleCounts.partsAuditMine),
      page: PARTS_AUDIT_PAGE,
      legacy: 'audit/PartsApplytobeAudit.html'
    },
    {
      key: 'contractAuditMine',
      title: '\u5408\u540c\u5ba1\u6279',
      note: '\u6709\u5408\u540c\u9700\u8981\u4f60\u5ba1\u6279',
      icon: PH.scales,
      count: toSafeNumber(moduleCounts.contractAuditMine),
      page: CONTRACT_AUDIT_PAGE
    },
    {
      key: 'leaveAuditMine',
      title: '\u4f11\u5047\u5ba1\u6279',
      note: '\u6709\u4f11\u5047\u9700\u8981\u4f60\u5ba1\u6279',
      icon: PH.calendar_x,
      count: toSafeNumber(moduleCounts.leaveAuditMine),
      page: LEAVE_AUDIT_PAGE,
      legacy: 'audit/LeaveApplytobeAudit.html'
    },
    {
      key: 'purchaseAuditMine',
      title: '\u91c7\u8d2d\u5ba1\u6279',
      note: '\u6709\u91c7\u8d2d\u7533\u8bf7\u9700\u8981\u4f60\u5ba1\u6279',
      icon: PH.shopping_cart,
      count: toSafeNumber(moduleCounts.purchaseAuditMine),
      page: PURCHASE_AUDIT_PAGE
    },
    {
      key: 'paymentAuditMine',
      title: '\u4ed8\u6b3e\u5ba1\u6279',
      note: '\u6709\u4ed8\u6b3e\u7533\u8bf7\u9700\u8981\u4f60\u5ba1\u6279',
      icon: PH.credit_card,
      count: toSafeNumber(moduleCounts.paymentAuditMine),
      page: PAYMENT_AUDIT_PAGE
    },
    {
      key: 'noCloseDispatchMine',
      title: '\u672c\u4eba\u672a\u5173\u95ed\u6d3e\u5de5',
      note: '\u70b9\u51fb\u67e5\u770b\u672c\u4eba\u5f53\u524d\u672a\u5173\u95ed\u7684\u6d3e\u5de5',
      icon: PH.truck,
      count: toSafeNumber(moduleCounts.noCloseDispatchMine),
      page: DISPATCH_BROWSE_PAGE
    },
    {
      key: 'visitPlanUnfinishedMine',
      title: '\u672a\u7ed3\u675f\u8ba1\u5212',
      note: '\u672c\u4eba\u4ecd\u6709\u672a\u7ed3\u675f\u7684\u8ba1\u5212',
      icon: PH.calendar_plus,
      count: toSafeNumber(moduleCounts.visitPlanUnfinishedMine),
      page: VISIT_PLAN_BROWSE_PAGE,
      legacy: 'crm/VisitPlanBrowse.html'
    }
  ]
    .filter((item) => item.count > 0)
    .map((item, index) => ({
      ...item,
      motionDelay: 110 + index * 45
    }));
}

function getMyPendingTotal(moduleCounts = {}) {
  return sumPositiveValues(
    moduleCounts.partsAuditMine,
    moduleCounts.contractAuditMine,
    moduleCounts.leaveAuditMine,
    moduleCounts.purchaseAuditMine,
    moduleCounts.paymentAuditMine,
    moduleCounts.noCloseDispatchMine,
    moduleCounts.visitPlanUnfinishedMine
  );
}

function resolveModuleBadgeValues(entryKey, moduleCounts = {}, pendingData = {}) {
  switch (entryKey) {
    case 'onlineSupport':
      return { rightValue: toSafeNumber(pendingData.online), leftValue: 0 };
    case 'managerDispatch':
      return { rightValue: toSafeNumber(moduleCounts.dispatchPending), leftValue: 0 };
    case 'noServiceAudit':
      return { rightValue: toSafeNumber(moduleCounts.noServicePending), leftValue: 0 };
    case 'visitPlanAudit':
      return { rightValue: toSafeNumber(moduleCounts.visitPlanPending), leftValue: 0 };
    case 'partsAudit':
      return {
        rightValue: toSafeNumber(moduleCounts.partsPending),
        leftValue: toSafeNumber(moduleCounts.partsAuditMine)
      };
    case 'contractAudit':
      return {
        rightValue: toSafeNumber(moduleCounts.contractPending),
        leftValue: toSafeNumber(moduleCounts.contractAuditMine)
      };
    case 'chargesAudit':
      return {
        rightValue: toSafeNumber(moduleCounts.chargesAreaPending),
        leftValue: toSafeNumber(moduleCounts.chargesFinancePending)
      };
    case 'noChargesAudit':
      return { rightValue: toSafeNumber(moduleCounts.noChargesPending), leftValue: 0 };
    case 'purchaseAudit':
      return {
        rightValue: toSafeNumber(moduleCounts.purchasePending),
        leftValue: toSafeNumber(moduleCounts.purchaseAuditMine)
      };
    case 'paymentAudit':
      return {
        rightValue: toSafeNumber(moduleCounts.paymentPending),
        leftValue: toSafeNumber(moduleCounts.paymentAuditMine)
      };
    case 'leaveAudit':
      // 旧 index.html 休假申请磁贴：右上 LeaveCount=GetdaibanCount Array[10]（本人待审，auditor LIKE name），
      // 左上 LeaveCountTotal=GetnoFinishCount Array[13]（范围内待审批总量：GM 全部 / M,AS 本区域 / 其他 本人相关）
      return {
        rightValue: toSafeNumber(moduleCounts.leaveAuditMine),
        leftValue: toSafeNumber(moduleCounts.leavePending)
      };
    case 'dispatchBrowse':
      return {
        rightValue: toSafeNumber(moduleCounts.noCloseDispatch),
        leftValue: toSafeNumber(moduleCounts.noCloseDispatchMine)
      };
    case 'boardBrowse':
      return { rightValue: toSafeNumber(pendingData.arrange), leftValue: 0 };
    case 'visitPlanBrowse':
      return {
        rightValue: toSafeNumber(moduleCounts.visitPlanUnfinished),
        leftValue: toSafeNumber(moduleCounts.visitPlanUnfinishedMine)
      };
    case 'announcement':
      return { rightValue: toSafeNumber(moduleCounts.announcementUnread), leftValue: 0 };
    default:
      return { rightValue: 0, leftValue: 0 };
  }
}

function resolveQuickActionBadgeValue(actionKey, moduleCounts = {}) {
  switch (actionKey) {
    case 'myPending':
      return getMyPendingTotal(moduleCounts);
    default:
      return 0;
  }
}

function applyQuickActionData(actions, moduleCounts = {}) {
  return actions.map((action) => ({
    ...action,
    badge: formatBadgeValue(resolveQuickActionBadgeValue(action.key, moduleCounts))
  }));
}

function applyModuleBadgeData(groups, moduleCounts = {}, pendingData = {}) {
  return groups.map((group) => ({
    ...group,
    items: group.items.map((entry) => {
      const badgeValues = resolveModuleBadgeValues(entry.key, moduleCounts, pendingData);
      return {
        ...entry,
        rightBadge: formatBadgeValue(badgeValues.rightValue),
        leftBadge: formatBadgeValue(badgeValues.leftValue)
      };
    })
  }));
}

const PENDING_CARD_TEMPLATES = buildPendingCards();
const PENDING_CARDS = applyPendingCardData(PENDING_CARD_TEMPLATES);
const QUICK_ACTION_TEMPLATES = buildQuickActions();
const QUICK_ACTIONS = applyQuickActionData(QUICK_ACTION_TEMPLATES);
const MODULE_GROUP_TEMPLATES = buildModuleGroups();
const MODULE_GROUPS = applyModuleBadgeData(MODULE_GROUP_TEMPLATES);
const HERO_STATS = buildHeroStats(PENDING_CARDS);
const DRAWER_MENU_ITEMS = [
  { key: 'home', label: 'Home', symbol: PH.house, anchorId: 'drawer-anchor-home' },
  { key: 'apply', label: '\u53d7\u4ed8\u7533\u8bf7', symbol: PH.tray, anchorId: 'drawer-section-apply' },
  { key: 'audit', label: '\u5ba1\u6838\u786e\u8ba4', symbol: PH.seal_check, anchorId: 'drawer-section-audit' },
  { key: 'dispatch', label: '\u6d3e\u5de5\u7ba1\u7406', symbol: PH.truck, anchorId: 'drawer-section-dispatch' },
  { key: 'crm', label: 'CRM', symbol: PH.users_three, anchorId: 'drawer-section-crm' },
  { key: 'finance', label: '\u53f0\u8d26\u7ba1\u7406', symbol: PH.bookmarks, anchorId: 'drawer-section-finance' },
  { key: 'parts', label: '\u90e8\u54c1\u7ba1\u7406', symbol: PH.package, anchorId: 'drawer-section-parts' },
  { key: 'leaveAttendance', label: '\u4f11\u5047\u8003\u52e4', symbol: PH.calendar_check, anchorId: 'drawer-section-leave-attendance' },
  { key: 'document', label: '\u8d44\u6599\u6587\u6863', symbol: PH.folders, anchorId: 'drawer-section-document' },
  { key: 'other', label: '\u5176\u4ed6', symbol: PH.list_dashes, anchorId: 'drawer-section-other' }
];
const DRAWER_ACTIVE_TOP_OFFSET = 156;
// 与 WXSS 中遮罩淡出、卡片滑出的过渡时长一致：动画走完才卸载，不截断淡出
const DRAWER_CLOSE_DURATION = 320;
// 按需挂载后等渲染落定再切到打开态，保证滑入过渡有起点（同 BlackboardPending）
const DRAWER_ENTER_DELAY_MS = 24;
const DRAWER_SCROLL_DURATION = 320;
// 退出确认弹窗与本人待办弹窗共用同一套“先挂载、再打开”的入场节奏
const LOGOUT_DIALOG_ENTER_DELAY_MS = 24;
const LOGOUT_DIALOG_CLOSE_DURATION = 260;

Page({
  behaviors: [overlayBackIntercept],

  data: {
    navBarTitle: HOME_NAV_TITLE,
    weatherSnapshot: null,
    weatherDisplayed: null,
    weatherPresentation: { holdTime: null, restore: false },
    weatherLoading: true,
    weatherFallbackStyle: buildFallbackStyle(null),
    weatherPixelRatio: 1,
    weatherVisible: false,
    weatherActive: false,
    weatherHeight: 300,
    weatherSurface: null,
    weatherNavOpacity: 0,
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    drawerPanelStyle: '',
    greetText: '',
    todayDateLabel: '',
    todayWeekLabel: '',
    lastUpdatedText: '',
    timeSecondsText: '',
    weatherTime: 0,
    isEntered: false,
    authState: 'checking',
    authMessage: '',
    // 服务器确认身份后只挂载一次；检测期间由稳定底壳承接。
    isContentMounted: false,
    user: { name: '请设置昵称', area: '所属部门', role: '', drawerMetaText: '', avatarUrl: DEFAULT_AVATAR },
    techSupportLabel: '',
    heroStats: HERO_STATS,
    pendingCards: PENDING_CARDS,
    quickActions: QUICK_ACTIONS,
    moduleGroups: MODULE_GROUPS,
    drawerMenuItems: DRAWER_MENU_ITEMS,
    drawerToggleStyle: '',
    drawerToggleActive: false,
    drawerVisible: false,
    drawerEntered: false,
    drawerActiveKey: 'home',
    locationDialogVisible: false,
    locationDialogTitle: '',
    locationDialogMessage: '',
    locationDialogKind: '',
    locationDialogRetrySource: '',
    pendingDialogVisible: false,
    pendingDialogEntered: false,
    pendingDialogItems: [],
    pendingDialogTotal: '00',
    logoutDialogVisible: false,
    logoutDialogEntered: false,
    currentPending: 0,
    pendingBlobStyle: getPendingBlobStyle(0)
  },

  onLoad(options = {}) {
    logHomeDebug('onLoad:start');
    this._authQuery = options;
    this._homePageVisible = true;
    this.syncHomeNavLayout();
    return this.ensureHomeReady();
  },

  onShow() {
    logHomeDebug('onShow:start');
    this._homePageVisible = true;
    const refresh = !!this._hasShown;
    this._hasShown = true;
    return this.ensureHomeReady({ refresh });
  },

  ensureHomeReady(options = {}) {
    const foreground = auth.getForegroundVersion();
    if (this._homeEntryTask && this._homeEntryForeground === foreground) return this._homeEntryTask;
    this._homeEntryForeground = foreground;
    const attempt = this._homeEntryAttempt = (this._homeEntryAttempt || 0) + 1;
    const isCurrent = () => !this._disposed && this._homePageVisible && attempt === this._homeEntryAttempt;
    const task = (async () => {
      const allowed = await auth.ensureAuthorizedPage({
        route: auth.HOME_PAGE,
        query: this._authQuery,
        force: !!options.force,
        isCurrent,
        onStateChange: state => {
          if (isCurrent() && (state.status !== 'checking' || !this._homeInitialized)) {
            this.setData({ authState: state.status, authMessage: state.msg || '' });
          }
        }
      });
      if (!allowed || !isCurrent()) return false;
      // 真正换号后重建页面，避免继续显示旧账号的视图数据。
      if (this._homeInitialized && !auth.isCurrentSession(this._homeSessionContext)) {
        return auth.resumeAfterLogin(auth.buildReturnUrl(auth.HOME_PAGE, this._authQuery), { isCurrent });
      }
      const firstEntry = !this._homeInitialized;
      if (firstEntry) {
        this._homeInitialized = true;
        this._homeSessionContext = auth.captureSessionContext();
        this._initialPendingDialogHandled = false;
        this._homeWeather = createHomeWeather(this, requestApi);
        this._drawerSectionTops = { home: 0 };
        this._failedAvatarUrls = {};
        this._lastStableAvatarUrl = normalizeAvatarUrl(this.data.user?.avatarUrl) || DEFAULT_AVATAR;
      }
      this.syncHomeNavLayout();
      this.syncPageData();
      this.startClockTicker();
      this.restartEnterAnimation();
      if (firstEntry || options.refresh) {
        this.loadHomeDashboard({ silentFailure: !firstEntry, allowAutoPendingDialog: true });
        this.syncHomeProfileAvatar();
        this.ensureHomeLocation({ source: firstEntry ? 'enter' : 'show' });
      }
      if (this._pendingDialogReadyAt) this._pendingDialogReadyAt = Date.now() + INITIAL_PENDING_DIALOG_DELAY_MS;
      this.queueInitialPendingDialog();
      if (this._homeWeather) {
        this._homeWeather.show();
        if (this._homeReady) this._homeWeather.measure();
      }
      this.queueDrawerSectionMetrics();
      return true;
    })().finally(() => { if (this._homeEntryTask === task) this._homeEntryTask = null; });
    this._homeEntryTask = task;
    return task;
  },

  retryAuth() {
    return this.ensureHomeReady({ force: true, refresh: true });
  },

  onReady() {
    this._homeReady = true;
    if (this._homeInitialized) this.restartEnterAnimation();
    // 与自动搜索抽屉一致，先等首屏渲染和导航转场，再尝试自动提示。
    this._pendingDialogReadyAt = Date.now() + INITIAL_PENDING_DIALOG_DELAY_MS;
    this.queueInitialPendingDialog();
    this.queueDrawerSectionMetrics(120);
    if (this._homeWeather) {
      this._homeWeather.measure();
    }
  },

  onHide() {
    logHomeDebug('onHide');
    this._homePageVisible = false;
    if (this._initialPendingDialogTimer) {
      clearTimeout(this._initialPendingDialogTimer);
      this._initialPendingDialogTimer = null;
    }
    this.closeMyPendingDialog({ immediate: true });
    this.closeLogoutDialog({ immediate: true });
    this.stopClockTicker();
    if (this._homeWeather) this._homeWeather.hide();
    this.closeDrawer({ immediate: true });
  },

  restartEnterAnimation() {
    if (this._disposed || !this._homeInitialized || this._enteredOnce || this._enterQueued) return;
    this.closeDrawer({ immediate: true });
    const afterMount = () => {
      if (!this._homeReady || !this._homePageVisible || this._disposed) return;
      this._enterQueued = true;
      // 挂载回调后再交给下一次渲染提交，不依赖设备负载相关的 20/40ms 猜测。
      wx.nextTick(() => {
        this._enterQueued = false;
        if (this._disposed || !this._homePageVisible || this._enteredOnce) return;
        this._enteredOnce = true;
        this.setData({ isEntered: true }, () => {
          if (this._homeWeather) this._homeWeather.settle();
        });
        this.queueDrawerSectionMetrics();
      });
    };
    if (!this.data.isContentMounted) {
      this._enterQueued = true;
      this.setData({ isContentMounted: true }, () => {
        this._enterQueued = false;
        afterMount();
      });
    } else afterMount();
  },

  onUnload() {
    this._disposed = true;
    logHomeDebug('onUnload');
    this._homePageVisible = false;
    this._pendingDialogAnimationId = (this._pendingDialogAnimationId || 0) + 1;
    if (this._initialPendingDialogTimer) {
      clearTimeout(this._initialPendingDialogTimer);
      this._initialPendingDialogTimer = null;
    }
    this.stopClockTicker();
    if (this._homeWeather) this._homeWeather.dispose();
    if (this._pendingDialogEnterTimer) {
      clearTimeout(this._pendingDialogEnterTimer);
      this._pendingDialogEnterTimer = null;
    }
    if (this._pendingDialogCloseTimer) {
      clearTimeout(this._pendingDialogCloseTimer);
      this._pendingDialogCloseTimer = null;
    }
    if (this._pendingDialogNavigateTimer) {
      clearTimeout(this._pendingDialogNavigateTimer);
      this._pendingDialogNavigateTimer = null;
    }
    this._logoutDialogAnimationId = (this._logoutDialogAnimationId || 0) + 1;
    if (this._logoutDialogEnterTimer) {
      clearTimeout(this._logoutDialogEnterTimer);
      this._logoutDialogEnterTimer = null;
    }
    if (this._logoutDialogCloseTimer) {
      clearTimeout(this._logoutDialogCloseTimer);
      this._logoutDialogCloseTimer = null;
    }
    if (this._drawerEnterTimer) {
      clearTimeout(this._drawerEnterTimer);
      this._drawerEnterTimer = null;
    }
    if (this._drawerCloseTimer) {
      clearTimeout(this._drawerCloseTimer);
      this._drawerCloseTimer = null;
    }
    if (this._drawerMetricsTimer) {
      clearTimeout(this._drawerMetricsTimer);
      this._drawerMetricsTimer = null;
    }
  },

  onPageScroll(e) {
    this.syncActiveDrawerMenu(e && typeof e.scrollTop === 'number' ? e.scrollTop : 0);
    if (this._homeWeather) this._homeWeather.scroll(e && e.scrollTop);
  },

  onResize() {
    this.syncHomeNavLayout();
    if (this._homeWeather) this._homeWeather.measure();
  },

  onWeatherAvailability(event) {
    if (this._homeWeather) this._homeWeather.availability(event);
  },

  onWeatherTransition(event) {
    if (this._homeWeather) this._homeWeather.transition(event);
  },

  openWeatherSource() {
    if (this._homeWeather) this._homeWeather.source();
  },

  startClockTicker() {
    this.stopClockTicker();
    this._clockTicker = setInterval(() => {
      this.syncTimeCard();
    }, 1000);
  },

  stopClockTicker() {
    if (this._clockTicker) {
      clearInterval(this._clockTicker);
      this._clockTicker = null;
    }
  },

  syncTimeCard() {
    // 每秒触发，只下发有变化的字段（通常只有秒数），减少常驻 setData
    const next = buildTimeCardState(new Date());
    const changed = {};
    Object.keys(next).forEach((key) => {
      if (next[key] !== this.data[key]) changed[key] = next[key];
    });
    if (Object.keys(changed).length > 0) this.setData(changed);
  },

  syncPageData() {
    this.setData({
      user: readUserProfile(),
      ...buildTimeCardState(new Date())
    });
  },

  onHomeAvatarLoad() {
    const avatarUrl = normalizeAvatarUrl(this.data.user?.avatarUrl) || DEFAULT_AVATAR;
    const avatarKey = normalizeAvatarKey(avatarUrl);
    if (avatarKey) {
      delete this._failedAvatarUrls?.[avatarKey];
    }
    this._lastStableAvatarUrl = avatarUrl;
  },

  onHomeAvatarError() {
    const currentAvatarUrl = normalizeAvatarUrl(this.data.user?.avatarUrl);
    const currentAvatarKey = normalizeAvatarKey(currentAvatarUrl);

    if (!currentAvatarKey) {
      return;
    }

    if (!this._failedAvatarUrls) {
      this._failedAvatarUrls = {};
    }

    if (this._failedAvatarUrls[currentAvatarKey]) {
      return;
    }

    this._failedAvatarUrls[currentAvatarKey] = true;

    const lastStableAvatarUrl = normalizeAvatarUrl(this._lastStableAvatarUrl);
    const fallbackAvatarUrl = lastStableAvatarUrl && normalizeAvatarKey(lastStableAvatarUrl) !== currentAvatarKey
      ? lastStableAvatarUrl
      : DEFAULT_AVATAR;
    const serverUserInfo = profileCache.getServerUserInfo();

    if (normalizeAvatarKey(serverUserInfo.avatarUrl) === currentAvatarKey) {
      updateServerUserInfo({ avatarUrl: fallbackAvatarUrl === DEFAULT_AVATAR ? '' : fallbackAvatarUrl });
    }

    profileCache.markProfileDirty('avatar_load_failed');

    this.setData({
      user: {
        ...this.data.user,
        avatarUrl: fallbackAvatarUrl
      }
    });

    this.syncHomeProfileAvatar();
  },

  syncHomeProfileAvatar() {
    const viewToken = cache.captureContext();
    const sessionId = auth.getSessionId();
    if (!sessionId) {
      return null;
    }

    const cachedProfile = profileCache.getCachedProfilePayload();
    if (!profileCache.shouldRefreshProfile()) {
      return resolveAvatarUrl(normalizeAvatarKey(cachedProfile?.avatarUrl || cachedProfile?.photoFile))
        .then(() => {
          if (this._disposed || !cache.isCurrent(viewToken)) return null;
          this.setData({
            user: readUserProfile()
          });
          return cachedProfile;
        });
    }

    return profileCache.runProfileRefresh(() =>
      requestApi(
        `${PERSONAL_INFO_ENDPOINT}?sessionId=${encodeURIComponent(sessionId)}`,
        null,
        'GET'
      )
    )
      .then(async (result) => {
        if (this._disposed || !cache.isCurrent(viewToken)) return null;
        if (!result?.success || !result?.data) {
          return cachedProfile;
        }

        const payload = result.data;
        const avatarUrl = normalizeAvatarKey(payload.avatarUrl || payload.photoFile);
        await resolveAvatarUrl(avatarUrl);
        if (this._disposed || !cache.isCurrent(result.token)) return null;

        const safeCachedPayload = result.data;
        this.setData({
          user: readUserProfile()
        });

        return safeCachedPayload;
      })
      .catch((error) => {
        console.warn('sync home avatar failed', error);
        return cachedProfile;
      });
  },

  onPendingChange(e) {
    const current = e.detail.current || 0;
    this.setData({
      currentPending: current,
      pendingBlobStyle: getPendingBlobStyle(current)
    });
  },

  openProfile() {
    wx.navigateTo({ url: '/pages/Profile/PersonalInfo/PersonalInfo' });
  },

  openWorkCalendar() {
    wx.navigateTo({ url: '/pages/Apply/quickapply/Calendar/Calendar' });
  },

  refreshMockData() {
    this.restartEnterAnimation();
    this.syncPageData();
    this.loadHomeDashboard({
      force: true,
      showSuccessToast: true
    });
  },

  async loadHomeDashboard(options = {}) {
    const { force = false, showSuccessToast = false, silentFailure = false, allowAutoPendingDialog = false } = options;
    const sessionId = auth.getSessionId();
    if (!sessionId) return null;
    const selection = this._dashboardSelection = (this._dashboardSelection || 0) + 1;
    const viewToken = cache.captureContext();
    try {
      const result = await cache.getOrLoad('dashboard', {}, async () => {
        const response = await requestApi(DASHBOARD_ENDPOINT, { sessionId }, 'POST');
        if (!response || !response.success || !response.data) {
          const error = new Error((response && response.msg) || '获取首页数据失败');
          error.result = response || {};
          throw error;
        }
        return response.data;
      }, { force });
      if (this._disposed || selection !== this._dashboardSelection || result.status !== 'fresh' || !cache.isCurrent(result.token)) return null;
      this.applyHomeDashboard(result.value, result.fetchedAt);
      if (allowAutoPendingDialog && !this._initialPendingDialogHandled) this.queueInitialPendingDialog();
      if (showSuccessToast) wx.showToast({ title: '已刷新', icon: 'none' });
      return result.value;
    } catch (error) {
      if (this._disposed || selection !== this._dashboardSelection || !cache.isCurrent(viewToken)) return null;
      const result = error.result || {};
      if (result.resultType === 'session_invalid' || result.resultType === 'bind_required') {
        auth.handleUnauthorized({ route: '/pages/Home/Home', message: result.msg || '请重新登录' });
      } else if (!silentFailure) wx.showToast({ title: error.message || '网络异常，请稍后重试', icon: 'none' });
      return null;
    }
  },

  applyHomeDashboard(payload = {}, fetchedAt) {
    const context = payload.context || {};
    const pendingData = payload.pendingCards || {};
    const heroStats = payload.heroStats || {};
    const moduleCounts = payload.moduleCounts || {};
    const pendingCards = applyPendingCardData(PENDING_CARD_TEMPLATES, pendingData);
    const nextHeroStats = buildHeroStats(pendingCards, heroStats, moduleCounts);
    const quickActions = applyQuickActionData(QUICK_ACTION_TEMPLATES, moduleCounts);
    const moduleGroups = applyModuleBadgeData(MODULE_GROUP_TEMPLATES, moduleCounts, pendingData);

    syncDashboardStorage(context, fetchedAt);
    this._dashboardData = {
      context,
      pendingData,
      heroStats,
      moduleCounts
    };

    this.setData({
      user: readUserProfile(),
      pendingCards,
      heroStats: nextHeroStats,
      quickActions,
      moduleGroups,
      // 旧页顶栏提供值班姓名和电话；集中在首页导航抽屉，值只取正常接口上下文。
      techSupportLabel: [context.techSupportName, context.techSupportPhone].filter(Boolean).join(' ') || '暂无值班信息'
    });

    this.syncPageData();
    this.queueDrawerSectionMetrics();
  },

  queueDrawerSectionMetrics(delay = 90) {
    if (this._drawerMetricsTimer) {
      clearTimeout(this._drawerMetricsTimer);
      this._drawerMetricsTimer = null;
    }

    this._drawerMetricsTimer = setTimeout(() => {
      this._drawerMetricsTimer = null;
      this.syncDrawerSectionMetrics();
    }, delay);
  },

  syncDrawerSectionMetrics(callback) {
    if (!this.data.isContentMounted) {
      if (typeof callback === 'function') {
        callback(this._drawerSectionTops || { home: 0 });
      }
      return;
    }

    const query = wx.createSelectorQuery();
    DRAWER_MENU_ITEMS.forEach((item) => {
      query.select(`#${item.anchorId}`).boundingClientRect();
    });
    query.selectViewport().scrollOffset();

    query.exec((result) => {
      if (!result || !result.length) {
        if (typeof callback === 'function') {
          callback(this._drawerSectionTops || { home: 0 });
        }
        return;
      }

      const scrollInfo = result[result.length - 1] || {};
      const scrollTop = typeof scrollInfo.scrollTop === 'number' ? scrollInfo.scrollTop : 0;
      const sectionTops = { home: 0 };

      DRAWER_MENU_ITEMS.forEach((item, index) => {
        const rect = result[index];
        if (rect && typeof rect.top === 'number') {
          sectionTops[item.key] = rect.top + scrollTop;
        }
      });

      this._drawerSectionTops = sectionTops;
      this.syncActiveDrawerMenu(scrollTop);

      if (typeof callback === 'function') {
        callback(sectionTops);
      }
    });
  },

  syncActiveDrawerMenu(scrollTop = 0) {
    const sectionTops = this._drawerSectionTops || { home: 0 };
    const navBarHeight = this._homeNavBarHeight || 0;
    const threshold = scrollTop + Math.max(DRAWER_ACTIVE_TOP_OFFSET, navBarHeight + 72);
    let activeKey = 'home';

    DRAWER_MENU_ITEMS.forEach((item) => {
      const top = sectionTops[item.key];
      if (typeof top === 'number' && threshold >= top) {
        activeKey = item.key;
      }
    });

    if (activeKey !== this.data.drawerActiveKey) {
      this.setData({ drawerActiveKey: activeKey });
    }
  },

  syncHomeNavLayout() {
    const navLayout = getHomeNavLayout();
    this._homeNavBarHeight = navLayout.navBarHeight || 0;

    const nextData = {};
    const layoutKeys = [
      'weatherPixelRatio',
      'topNavShellStyle',
      'topNavRowStyle',
      'topNavSideStyle',
      'topNavTitleWrapStyle',
      'topNavPlaceholderStyle',
      'drawerToggleStyle',
      'drawerPanelStyle'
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

  toggleDrawer() {
    if (!this._homeInitialized || this.data.authState !== 'authenticated') return;
    if (this.data.drawerToggleActive) {
      this.closeDrawer();
      return;
    }
    this.openDrawer();
  },

  openDrawer() {
    if (this._drawerCloseTimer) {
      clearTimeout(this._drawerCloseTimer);
      this._drawerCloseTimer = null;
    }
    if (this._drawerEnterTimer) {
      clearTimeout(this._drawerEnterTimer);
      this._drawerEnterTimer = null;
    }

    if (this.data.drawerVisible) {
      if (this.data.drawerEntered) {
        return;
      }
      // 抽屉仍挂载（收起动画中途再次点开）：一次 setData 切回打开态；
      // 首次挂载的渲染回调还没到时只恢复开关状态，入场仍交给挂载回调，保证滑入有起点
      this.setData(this._drawerMountPending
        ? { drawerToggleActive: true }
        : { drawerToggleActive: true, drawerEntered: true });
      return;
    }

    // 按需挂载：先以隐藏态挂载，渲染完成（setData 回调）后再切到打开态，保证过渡有起点
    const openSeq = this._drawerOpenSeq = (this._drawerOpenSeq || 0) + 1;
    this._drawerMountPending = true;
    this.queueDrawerSectionMetrics(30);
    this.setData({
      drawerToggleActive: true,
      drawerVisible: true,
      drawerEntered: false
    }, () => {
      // 更早一次打开的迟到回调不再处理
      if (openSeq !== this._drawerOpenSeq) return;
      this._drawerMountPending = false;
      // 挂载期间已被关闭（关闭计时中或已收起）则不再打开
      if (this._disposed || this._drawerCloseTimer || !this.data.drawerVisible || !this.data.drawerToggleActive) return;
      if (this._drawerEnterTimer) clearTimeout(this._drawerEnterTimer);
      this._drawerEnterTimer = setTimeout(() => {
        this._drawerEnterTimer = null;
        this.setData({ drawerEntered: true });
      }, DRAWER_ENTER_DELAY_MS);
    });
  },

  // onUnlocked：关闭的 setData 渲染完成（页面滚动锁已随 drawerToggleActive 解除）后回调，供需要滚动页面的调用方使用
  closeDrawer(options = {}) {
    const { immediate = false, onUnlocked } = options;
    const afterUnlock = typeof onUnlocked === 'function' ? onUnlocked : undefined;

    // 收起动画已在进行：重复点遮罩/标题或系统返回不再重新计时，避免已看不见的遮罩多拦截一段时间
    if (!immediate && this._drawerCloseTimer && !this.data.drawerToggleActive) {
      if (afterUnlock) afterUnlock();
      return;
    }

    if (this._drawerEnterTimer) {
      clearTimeout(this._drawerEnterTimer);
      this._drawerEnterTimer = null;
    }
    if (this._drawerCloseTimer) {
      clearTimeout(this._drawerCloseTimer);
      this._drawerCloseTimer = null;
    }

    if (!this.data.drawerVisible && !this.data.drawerEntered && !this.data.drawerToggleActive) {
      if (afterUnlock) afterUnlock();
      return;
    }

    if (immediate) {
      this.setData({
        drawerToggleActive: false,
        drawerVisible: false,
        drawerEntered: false
      }, afterUnlock);
      return;
    }

    this.setData({
      drawerToggleActive: false,
      drawerEntered: false
    }, afterUnlock);
    if (!this.data.drawerVisible) {
      return;
    }
    this._drawerCloseTimer = setTimeout(() => {
      this._drawerCloseTimer = null;
      this.setData({ drawerVisible: false });
    }, DRAWER_CLOSE_DURATION);
  },

  handleDrawerMenuTap(e) {
    const { key } = e.currentTarget.dataset;
    if (!key) {
      return;
    }

    this.setData({ drawerActiveKey: key });
    // 等关闭的 setData 渲染完成、滚动锁撤掉后再滚到对应分组，滚动与卡片收起仍同时进行
    this.closeDrawer({ onUnlocked: () => this.scrollToDrawerSection(key) });
  },

  scrollToDrawerSection(sectionKey) {
    const targetTop = this._drawerSectionTops ? this._drawerSectionTops[sectionKey] : null;
    const navBarHeight = this._homeNavBarHeight || 0;

    if (typeof targetTop === 'number') {
      wx.pageScrollTo({
        scrollTop: Math.max(0, targetTop - navBarHeight - 12),
        duration: DRAWER_SCROLL_DURATION
      });
      return;
    }

    this.syncDrawerSectionMetrics((sectionTops) => {
      const nextTop = sectionTops ? sectionTops[sectionKey] : null;
      if (typeof nextTop === 'number') {
        wx.pageScrollTo({
          scrollTop: Math.max(0, nextTop - navBarHeight - 12),
          duration: DRAWER_SCROLL_DURATION
        });
      }
    });
  },

  // 退出登录：抽屉底部入口只负责确认，会话清理与跳转统一由 confirmLogout 执行
  openLogoutDialog() {
    if (!this._homePageVisible || this.data.logoutDialogVisible) {
      return;
    }

    if (this._logoutDialogEnterTimer) {
      clearTimeout(this._logoutDialogEnterTimer);
      this._logoutDialogEnterTimer = null;
    }
    if (this._logoutDialogCloseTimer) {
      clearTimeout(this._logoutDialogCloseTimer);
      this._logoutDialogCloseTimer = null;
    }

    const animationId = (this._logoutDialogAnimationId || 0) + 1;
    this._logoutDialogAnimationId = animationId;
    this.setData({ logoutDialogVisible: true, logoutDialogEntered: false }, () => {
      // wx:if 的隐藏初始态渲染完成后再切打开态，保证缩放淡入有起点（同本人待办弹窗）
      if (animationId !== this._logoutDialogAnimationId || !this._homePageVisible) {
        return;
      }
      this._logoutDialogEnterTimer = setTimeout(() => {
        this._logoutDialogEnterTimer = null;
        if (animationId !== this._logoutDialogAnimationId || !this._homePageVisible) {
          return;
        }
        this.setData({ logoutDialogEntered: true });
      }, LOGOUT_DIALOG_ENTER_DELAY_MS);
    });
  },

  closeLogoutDialog(options = {}) {
    if (!this.data.logoutDialogVisible) {
      return;
    }

    // 关闭后让尚未返回的挂载回调失效，快速重开时不串入上一轮动画
    this._logoutDialogAnimationId = (this._logoutDialogAnimationId || 0) + 1;
    if (this._logoutDialogEnterTimer) {
      clearTimeout(this._logoutDialogEnterTimer);
      this._logoutDialogEnterTimer = null;
    }
    if (this._logoutDialogCloseTimer) {
      clearTimeout(this._logoutDialogCloseTimer);
      this._logoutDialogCloseTimer = null;
    }

    if (options.immediate) {
      this.setData({ logoutDialogVisible: false, logoutDialogEntered: false });
      return;
    }

    this.setData({ logoutDialogEntered: false });
    this._logoutDialogCloseTimer = setTimeout(() => {
      this._logoutDialogCloseTimer = null;
      this.setData({ logoutDialogVisible: false });
    }, LOGOUT_DIALOG_CLOSE_DURATION);
  },

  confirmLogout() {
    // 双击保护：清理与跳转只执行一次
    if (this._logoutBusy) {
      return;
    }
    this._logoutBusy = true;
    this.closeLogoutDialog({ immediate: true });
    this.closeDrawer({ immediate: true });

    // 复用缓存/身份清理与登录页跳转，保证与登录过期链路一致
    auth.clearLoginState();
    auth.redirectToLogin({ route: auth.HOME_PAGE, returnTo: auth.HOME_PAGE }).then((opened) => {
      if (!opened && !this._disposed) {
        this.setData({ authState: 'unauthenticated', authMessage: '已退出登录，请重新登录' });
      }
    }).finally(() => {
      this._logoutBusy = false;
    });
  },

  queueInitialPendingDialog() {
    // 数据与页面就绪的先后顺序不固定，两个入口共同检查，且只安排一次。
    if (!this._homePageVisible || !this._pendingDialogReadyAt || !this._dashboardData ||
      this._initialPendingDialogHandled || this._initialPendingDialogTimer) {
      return;
    }

    this._initialPendingDialogTimer = setTimeout(() => {
      this._initialPendingDialogTimer = null;
      if (!this._homePageVisible || this._initialPendingDialogHandled) {
        return;
      }
      this._initialPendingDialogHandled = true;
      this.openMyPendingDialog({ silentEmpty: true });
    }, Math.max(0, this._pendingDialogReadyAt - Date.now()));
  },

  openMyPendingDialog(options = {}) {
    if (!this._homePageVisible || (this.data.pendingDialogVisible && !this._pendingDialogCloseTimer)) {
      return;
    }
    const { silentEmpty = false } = options;
    const dashboardData = this._dashboardData || {};
    const moduleCounts = dashboardData.moduleCounts || {};
    const items = buildMyPendingDialogItems(moduleCounts);

    if (!items.length) {
      if (!silentEmpty) {
        wx.showToast({ title: '\u5f53\u524d\u6ca1\u6709\u672c\u4eba\u5f85\u529e', icon: 'none' });
      }
      return;
    }

    // 手动打开也消费首次提示，避免自动回调再次重置正在播放的动画。
    this._initialPendingDialogHandled = true;
    if (this._initialPendingDialogTimer) {
      clearTimeout(this._initialPendingDialogTimer);
      this._initialPendingDialogTimer = null;
    }
    if (this._pendingDialogCloseTimer) {
      clearTimeout(this._pendingDialogCloseTimer);
      this._pendingDialogCloseTimer = null;
    }
    if (this._pendingDialogEnterTimer) {
      clearTimeout(this._pendingDialogEnterTimer);
      this._pendingDialogEnterTimer = null;
    }

    const animationId = (this._pendingDialogAnimationId || 0) + 1;
    this._pendingDialogAnimationId = animationId;
    this.setData({
      pendingDialogVisible: true,
      pendingDialogEntered: false,
      pendingDialogItems: items,
      pendingDialogTotal: formatMetricValue(items.reduce((sum, item) => sum + item.count, 0))
    }, () => {
      // wx:if 的隐藏初始态渲染完成后才计时，避免首屏繁忙时两次更新合并。
      if (animationId !== this._pendingDialogAnimationId || !this._homePageVisible) {
        return;
      }
      this._pendingDialogEnterTimer = setTimeout(() => {
        this._pendingDialogEnterTimer = null;
        if (animationId !== this._pendingDialogAnimationId || !this._homePageVisible) {
          return;
        }
        this.setData({ pendingDialogEntered: true });
      }, PENDING_DIALOG_ENTER_DELAY_MS);
    });
  },

  closeMyPendingDialog(options = {}) {
    if (!this.data.pendingDialogVisible) {
      return;
    }

    // 关闭后使尚未返回的挂载回调失效，快速重开时也不能串入上一轮动画。
    this._pendingDialogAnimationId = (this._pendingDialogAnimationId || 0) + 1;
    if (this._pendingDialogEnterTimer) {
      clearTimeout(this._pendingDialogEnterTimer);
      this._pendingDialogEnterTimer = null;
    }
    if (this._pendingDialogCloseTimer) {
      clearTimeout(this._pendingDialogCloseTimer);
      this._pendingDialogCloseTimer = null;
    }

    if (options.immediate) {
      this.setData({ pendingDialogVisible: false, pendingDialogEntered: false });
      return;
    }

    this.setData({
      pendingDialogEntered: false
    });

    this._pendingDialogCloseTimer = setTimeout(() => {
      this._pendingDialogCloseTimer = null;
      this.setData({
        pendingDialogVisible: false
      });
    }, 260);
  },

  handlePendingDialogItemTap(e) {
    const { label, page, legacy } = e.currentTarget.dataset;
    const targetPage = page && page !== 'undefined' && page !== 'null' ? page : '';

    if (this._pendingDialogNavigateTimer) {
      clearTimeout(this._pendingDialogNavigateTimer);
      this._pendingDialogNavigateTimer = null;
    }

    this.closeMyPendingDialog();

    this._pendingDialogNavigateTimer = setTimeout(() => {
      this._pendingDialogNavigateTimer = null;

      if (targetPage) {
        wx.navigateTo({ url: targetPage });
        return;
      }

      wx.showToast({ title: `${label} \u529f\u80fd\u9884\u7559`, icon: 'none' });
      if (legacy) {
        console.log(`Pending dialog feature reserved: ${legacy}`);
      }
    }, 180);
  },

  openAnnouncementSummary() {
    wx.navigateTo({ url: ANNOUNCEMENT_PAGE });
  },

  openLocationDialog(options = {}) {
    const {
      kind = '',
      title = '',
      message = '',
      retrySource = 'retry'
    } = options;

    logHomeDebug('openLocationDialog', { kind, retrySource, title, message });
    if (this._locationDialogVisible) {
      logHomeDebug('openLocationDialog:skip already visible');
      return;
    }

    this._locationDialogVisible = true;

    wx.showModal({
      title: title || LOCATION_NOTICE_TITLE,
      content: message || '\u8bf7\u7a0d\u540e\u91cd\u8bd5',
      confirmText: '\u91cd\u8bd5',
      cancelText: '\u786e\u5b9a',
      success: async (res) => {
        logHomeDebug('openLocationDialog:result', res);
        if (!res || !res.confirm) {
          return;
        }

        if (kind === 'location') {
          await this.requestLocationWithPermissionContext({
            silentSuccess: false,
            source: retrySource || 'retry',
            allowOpenSetting: true
          });
          return;
        }

        if (kind === 'upload') {
          await this.retryLocationUpload(retrySource || 'retryUpload');
        }
      },
      complete: () => {
        this._locationDialogVisible = false;
        this.setData({
          locationDialogVisible: false,
          locationDialogTitle: '',
          locationDialogMessage: '',
          locationDialogKind: '',
          locationDialogRetrySource: ''
        });
      }
    });
  },

  closeLocationDialog() {
    logHomeDebug('closeLocationDialog');
    this._locationDialogVisible = false;
    this.setData({
      locationDialogVisible: false,
      locationDialogTitle: '',
      locationDialogMessage: '',
      locationDialogKind: '',
      locationDialogRetrySource: ''
    });
  },

  handleLocationDialogClose() {
    logHomeDebug('handleLocationDialogClose');
    this.closeLocationDialog();
  },

  async handleLocationDialogRetry() {
    const {
      locationDialogKind,
      locationDialogRetrySource
    } = this.data;

    logHomeDebug('handleLocationDialogRetry', {
      kind: locationDialogKind,
      retrySource: locationDialogRetrySource
    });

    this.closeLocationDialog();

    if (locationDialogKind === 'location') {
      await this.requestLocationWithPermissionContext({
        silentSuccess: false,
        source: locationDialogRetrySource || 'retry',
        allowOpenSetting: true
      });
      return;
    }

    if (locationDialogKind === 'upload') {
      await this.retryLocationUpload(locationDialogRetrySource || 'retryUpload');
    }
  },

  retryLocationUpload(source = 'retryUpload') {
    const cachedLocation = locationStore.readFreshDeviceLocation();
    const hasCachedLocation = !!cachedLocation;

    logHomeDebug('retryLocationUpload:start', { source, hasCachedLocation });

    if (!hasCachedLocation) {
      return this.requestLocationWithPermissionContext({
        silentSuccess: false,
        source,
        allowOpenSetting: true
      });
    }

    this._locationInFlight = true;

    return this.saveLocationToServer(cachedLocation)
      .then((result) => {
        if (this._disposed || !cache.isCurrent(cachedLocation._cacheToken) || !result || result.success === false) return;
        const nextLocationRecord = locationStore.markLocationUploadSuccess(cachedLocation, auth.getSessionId(), result.data || {});
        locationStore.writeCachedLocation(nextLocationRecord);
        logHomeDebug('retryLocationUpload:success');
        wx.showToast({
          title: '\u4f4d\u7f6e\u5df2\u66f4\u65b0',
              icon: 'none'
        });
      })
      .catch((error) => {
        console.warn('[HomeDebug] retry location upload failed', error);
        this.showUploadFailureNotice(error);
      })
      .finally(() => {
        this._locationInFlight = false;
      });
  },

  ensureHomeLocation(options = {}) {
    const { source = 'enter', force = false } = options;
    logHomeDebug('ensureHomeLocation:start', { source, force });

    if (this._locationInFlight) {
      logHomeDebug('ensureHomeLocation:skip in-flight');
      return;
    }

    const now = Date.now();
    const sessionId = auth.getSessionId();
    const cachedLocation = locationStore.readCachedLocation();
    const cachedAt = cachedLocation && cachedLocation.updatedAt ? Number(cachedLocation.updatedAt) : 0;
    const uploadedSessionId = cachedLocation && cachedLocation.uploadedSessionId ? String(cachedLocation.uploadedSessionId) : '';
    const uploadingSessionId = cachedLocation && cachedLocation.uploadingSessionId ? String(cachedLocation.uploadingSessionId) : '';
    const hasFreshLocation = locationStore.hasFreshLocation(cachedLocation, now, LOCATION_FRESH_MS);
    const needsUploadForCurrentSession =
      !!sessionId &&
      !!cachedLocation &&
      uploadedSessionId !== sessionId &&
      uploadingSessionId !== sessionId;

    if (!force && hasFreshLocation && !needsUploadForCurrentSession) {
      logHomeDebug('ensureHomeLocation:skip fresh-cache', {
        cachedAt,
        uploadedSessionId,
        uploadingSessionId,
        hasSessionId: !!sessionId
      });
      return;
    }

    if (!force && hasFreshLocation && needsUploadForCurrentSession) {
      logHomeDebug('ensureHomeLocation:upload cached location', { cachedAt, hasSessionId: !!sessionId });
      this._lastLocationAttemptAt = now;
      this._locationInFlight = true;
      const pendingLocationRecord = locationStore.markLocationUploadPending(cachedLocation, sessionId);
      locationStore.writeCachedLocation(pendingLocationRecord);
      this.saveLocationToServer(pendingLocationRecord)
        .then((result) => {
          const nextLocationRecord = locationStore.markLocationUploadSuccess(
            pendingLocationRecord,
            sessionId,
            result && result.data ? result.data : {}
          );
          locationStore.writeCachedLocation(nextLocationRecord);
          logHomeDebug('ensureHomeLocation:cached upload success');
        })
        .catch((error) => {
          console.warn('[HomeDebug] cached location upload failed', error);
          const failedLocationRecord = locationStore.clearLocationUploading(pendingLocationRecord);
          locationStore.writeCachedLocation(failedLocationRecord);
          this.showUploadFailureNotice(error);
        })
        .finally(() => {
          this._locationInFlight = false;
        });
      return;
    }

    if (!force && this._lastLocationAttemptAt && now - this._lastLocationAttemptAt < LOCATION_RETRY_COOLDOWN_MS) {
      logHomeDebug('ensureHomeLocation:skip cooldown', { lastAttemptAt: this._lastLocationAttemptAt });
      return;
    }

    this._lastLocationAttemptAt = now;
    logHomeDebug('ensureHomeLocation:requestLocation', { source });
    this.requestLocationWithPermissionContext({
      silentSuccess: true,
      source,
      allowOpenSetting: false
    });
  },

  requestLocationWithPermissionContext(options = {}) {
    const nextOptions = Object.assign({}, options);
    // 权限检查也属于本轮定位；天气合并不等待后续业务位置上传。
    const weatherManager = this._homeWeather;
    const weatherToken = weatherManager && weatherManager.locationPending();
    nextOptions.weatherLocationToken = weatherToken;

    return new Promise((resolve) => {
      wx.getSetting({
        success: (res) => {
          const authSetting = res && res.authSetting ? res.authSetting : {};
          nextOptions.permissionState = typeof authSetting['scope.userLocation'] === 'undefined'
            ? 'undetermined'
            : (authSetting['scope.userLocation'] ? 'granted' : 'denied');
          nextOptions.isSystemPromptExpected = nextOptions.permissionState === 'undetermined';
          logHomeDebug('requestLocationWithPermissionContext:getSetting', {
            permissionState: nextOptions.permissionState,
            isSystemPromptExpected: nextOptions.isSystemPromptExpected,
            allowOpenSetting: !!nextOptions.allowOpenSetting
          });
          resolve();
        },
        fail: (error) => {
          logHomeDebug('requestLocationWithPermissionContext:getSetting fail', error);
          nextOptions.permissionState = 'unknown';
          nextOptions.isSystemPromptExpected = false;
          resolve();
        }
      });
    }).then(() => {
      if (nextOptions.source === 'weather-refresh' && nextOptions.permissionState !== 'granted') {
        return false;
      }
      if (nextOptions.permissionState === 'denied' && nextOptions.allowOpenSetting) {
        return this.openLocationSettingAndRequest(nextOptions);
      }

      return this.requestLocation(nextOptions);
    }).finally(() => {
      if (weatherManager) weatherManager.locationSettled(weatherToken);
    });
  },

  openLocationSettingAndRequest(options = {}) {
    const nextOptions = Object.assign({}, options, {
      isSystemPromptExpected: false,
      permissionState: 'denied',
      allowOpenSetting: false
    });

    logHomeDebug('openLocationSettingAndRequest:start', {
      source: nextOptions.source,
      silentSuccess: nextOptions.silentSuccess
    });

    return new Promise((resolve) => {
      wx.openSetting({
        success: (res) => {
          const authSetting = res && res.authSetting ? res.authSetting : {};
          const granted = !!authSetting['scope.userLocation'];
          logHomeDebug('openLocationSettingAndRequest:result', { granted });

          if (!granted) {
            resolve(false);
            return;
          }

          nextOptions.permissionState = 'granted';
          this.requestLocation(nextOptions).then(resolve);
        },
        fail: (error) => {
          logHomeDebug('openLocationSettingAndRequest:fail', error);
          resolve(false);
        }
      });
    });
  },

  requestLocation(options = {}) {
    const contextToken = cache.captureContext();
    const {
      silentSuccess = false,
      source = 'manual',
      isSystemPromptExpected = false,
      permissionState = ''
    } = options;
    logHomeDebug('requestLocation:start', { silentSuccess, source, isSystemPromptExpected, permissionState });

    if (this._locationInFlight) {
      logHomeDebug('requestLocation:skip in-flight');
      return Promise.resolve(false);
    }

    this._locationInFlight = true;

    return new Promise((resolve) => {
      wx.getLocation({
        type: 'gcj02',
        isHighAccuracy: true,
        highAccuracyExpireTime: 15000,
        success: async (res) => {
          if (this._disposed || !cache.isCurrent(contextToken)) { this._locationInFlight = false; resolve(false); return; }
          let locationRecord = locationStore.buildLocationRecordFromWxLocation(res, {
            source,
            route: LOCATION_ROUTE, token: contextToken
          });

          locationStore.writeCachedLocation(locationRecord);

          // 天气独立消费定位结果，不等待业务定位上传。
          if (this._homeWeather) {
            this._homeWeather.location(locationRecord, false, options.weatherLocationToken);
            this._homeWeather.locationSettled(options.weatherLocationToken);
          }

          // 天气定时定位仅更新缓存，不增加业务位置上报记录。
          if (source === 'weather-refresh') {
            this._locationInFlight = false;
            resolve(true);
            return;
          }

          try {
            logHomeDebug('requestLocation:saveLocationToServer');
            const result = await this.saveLocationToServer(locationRecord);
            if (this._disposed || !cache.isCurrent(locationRecord._cacheToken)) { resolve(false); return; }
            const sessionId = auth.getSessionId();
            if (sessionId && result && result.success !== false && !result.skipped) {
              locationRecord = locationStore.markLocationUploadSuccess(
                locationRecord,
                sessionId,
                result && result.data ? result.data : {}
              );
              locationStore.writeCachedLocation(locationRecord);
            }
          } catch (error) {
            console.warn('[HomeDebug] save home location failed', error);
            this.showUploadFailureNotice(error);
          }

          if (!silentSuccess) {
            wx.showToast({
              title: '\u4f4d\u7f6e\u5df2\u66f4\u65b0',
              icon: 'none'
            });
          }

          this._locationInFlight = false;
          logHomeDebug('requestLocation:done success');
          resolve(true);
        },
        fail: (error) => {
          if (this._disposed || !cache.isCurrent(contextToken)) { this._locationInFlight = false; resolve(false); return; }
          if (this._homeWeather) this._homeWeather.locationSettled(options.weatherLocationToken);
          if (source === 'weather-refresh') {
            this._locationInFlight = false;
            resolve(false);
            return;
          }
          if (isSystemPromptExpected && isLocationAuthorizationDenied(error)) {
            this._locationInFlight = false;
            this.exitMiniProgramAfterLocationDeny(error);
            resolve(false);
            return;
          }
          this.showLocationFailureNotice(error);
          this._locationInFlight = false;
          resolve(false);
        }
      });
    });
  },

  exitMiniProgramAfterLocationDeny(error) {
    logHomeDebug('exitMiniProgramAfterLocationDeny', error);

    const fallbackExit = () => {
      wx.showToast({
        title: '\u9700\u8981\u5141\u8bb8\u4f4d\u7f6e\u6388\u6743',
        icon: 'none'
      });

      setTimeout(() => {
        wx.reLaunch({
          url: auth.INDEX_PAGE
        });
      }, 300);
    };

    if (typeof wx.exitMiniProgram !== 'function') {
      fallbackExit();
      return;
    }

    wx.exitMiniProgram({
      fail: (exitError) => {
        logHomeDebug('exitMiniProgramAfterLocationDeny:fail', exitError);
        fallbackExit();
      }
    });
  },

  saveLocationToServer(locationRecord) {
    const apiBaseUrl = getApiBaseUrl();
    const sessionId = auth.getSessionId();
    logHomeDebug('saveLocationToServer:start', {
      hasApiBaseUrl: !!apiBaseUrl,
      hasSessionId: !!sessionId,
      source: locationRecord && locationRecord.source
    });

    return locationStore.saveLocationToServer(locationRecord)
      .then((result) => {
        logHomeDebug('saveLocationToServer:response', result);
        return result;
      })
      .catch((error) => {
        logHomeDebug('saveLocationToServer:fail', error);
        throw error;
      });
  },

  showLocationFailureNotice(error) {
    logHomeDebug('showLocationFailureNotice', error);
    this.openLocationDialog({
      kind: 'location',
      title: '\u83b7\u53d6\u4f4d\u7f6e\u5931\u8d25',
      message: getLocationFailureMessage(error),
      retrySource: 'retry'
    });
  },

  showUploadFailureNotice(error) {
    logHomeDebug('showUploadFailureNotice', error);
    this.openLocationDialog({
      kind: 'upload',
      title: '\u4f4d\u7f6e\u4e0a\u4f20\u5931\u8d25',
      message: getUploadFailureMessage(error),
      retrySource: 'retryUpload'
    });
  },

  noopTap() {},

  handleFeatureTap(e) {
    const { label, page, legacy } = e.currentTarget.dataset;
    let targetPage = page;

    if (!targetPage && legacy === 'home/RealtimeEngneer.html?strS=noFinish') {
      targetPage = NO_FINISH_DISPATCH_PAGE;
    }

    if (targetPage) {
      wx.navigateTo({ url: targetPage });
      return;
    }

    // 本人待办：先用首页已缓存 moduleCounts 秒开弹窗，后台静默刷新角标（不挡 UI）
    if (legacy === 'modal:myPending') {
      this.openMyPendingDialog();
      this.loadHomeDashboard({ force: true, silentFailure: true });
      return;
    }

    if (legacy === 'modal:announcementUnread') {
      this.openAnnouncementSummary();
      return;
    }

    wx.showToast({ title: `${label} \u529f\u80fd\u9884\u7559`, icon: 'none' });
    if (legacy) {
      console.log(`Legacy feature reserved: ${legacy}`);
    }
  },

  // 系统返回/侧滑：顶层遮罩优先关闭
  getOpenOverlayClosers: function () {
    var list = [];
    var self = this;
    if (self.data.logoutDialogVisible && typeof self.closeLogoutDialog === 'function') {
      list.push(function () { self.closeLogoutDialog(); });
    }
    if (self.data.locationDialogVisible && typeof self.closeLocationDialog === 'function') {
      list.push(function () { self.closeLocationDialog(); });
    }
    if (self.data.pendingDialogVisible && typeof self.closeMyPendingDialog === 'function') {
      list.push(function () { self.closeMyPendingDialog(); });
    }
    if (self.data.drawerVisible && typeof self.closeDrawer === 'function') {
      list.push(function () { self.closeDrawer(); });
    }
    return list;
  },

});
