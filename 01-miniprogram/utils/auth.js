const cache = require('./cache/index');
const identity = require('./identity');
const storage = require('./cache/storage');
const env = require('./env');
const LOGOUT_MARKER = 'auth:loggedOut';
let runtimeSession = null;
let sessionTask = null;
let lastCheck = null;
let foregroundVersion = 0;
let navigationTask = null;
let lastUnavailableToastAt = -Infinity;

const AUTH_KEYS = {
  sessionId: 'sessionId',
  lastActiveAt: 'auth_last_active_at'
};

const CHECK_REUSE_MS = 60 * 1000;
const REQUEST_TIMEOUT_MS = 15000;
const INDEX_PAGE = '/pages/index/index';
const LOGIN_PAGE = '/pages/Login/EmployeeBind/EmployeeBind';
const HOME_PAGE = '/pages/Home/Home';
const PUBLIC_PAGES = {
  [INDEX_PAGE]: true,
  [LOGIN_PAGE]: true
};
const AUTH_STORAGE_KEYS = [
  'isEmployeeBound',
  'employeeLogin',
  'Authority',
  'myarea',
  'area',
  'department',
  'name',
  'country',
  'drawerScope',
  // 历史身份别名：Calendar.js:202 把 login 排在 employeeLogin 之前读取，
  // DispatchDetail.js:1384-1386 也会兜底读这三个。不清理会让残留身份优先于当前身份。
  'login',
  'Login',
  'LoginName',
  'serverUserProfile',
  // 账号绑定的定位记录（服务器位置 ID、上传状态、地址）必须随登出清除
  'homeLastLocation'
];

// 会话代次：账号切换、会话轮换、退出登录都递增，使旧会话发出的在途任务失去提交资格。
let sessionGeneration = 0;

function getAppInstance() {
  try {
    return getApp();
  } catch (error) {
    return null;
  }
}

function normalizeRoute(route = '') {
  const raw = String(route || '').trim().split('?')[0].replace(/^\/+/, '');
  return raw ? `/${raw}` : '';
}

function getCurrentRoute() {
  try {
    const pages = getCurrentPages();
    if (!pages || !pages.length) {
      return '';
    }

    const currentPage = pages[pages.length - 1] || {};
    return normalizeRoute(currentPage.route);
  } catch (error) {
    return '';
  }
}

function syncGlobalSession(sessionId = '') {
  const app = getAppInstance();
  if (app && app.globalData) {
    app.globalData.sessionId = sessionId || null;
  }
}

function resetGlobalLoginState() {
  const app = getAppInstance();
  if (app && app.globalData) {
    app.globalData.userInfo = null;
    app.globalData.sessionId = null;
    app.globalData.serverUserInfo = null;
    app.globalData.loginStats = null;
  }
}

function getSessionId() {
  if (runtimeSession !== null) return runtimeSession;
  if (storage.readValue(LOGOUT_MARKER)) return '';
  const stored = storage.readValue(AUTH_KEYS.sessionId);
  // 已读到的凭据保留在本次进程；磁盘临时读失败不能使在途检测丢失自己的会话。
  if (typeof stored === 'string' && stored) runtimeSession = stored;
  return runtimeSession || '';
}

function setSession(sessionId) {
  const next = String(sessionId || '');
  if (next !== getSessionId()) {
    sessionTask = null;
    lastCheck = null;
    sessionGeneration += 1;
    identity.confirmOwner('');
    cache.setContext({ envKey: identity.getEnvKey(), ownerKey: '', sessionGeneration });
  }
  runtimeSession = next;
  const saved = storage.write(AUTH_KEYS.sessionId, next);
  if (next && saved.ok) storage.remove(LOGOUT_MARKER);
  syncGlobalSession(sessionId || '');
}

function touchActiveTime() {
  storage.write(AUTH_KEYS.lastActiveAt, Date.now());
}

function clearSession() {
  return clearLoginState();
}

function clearLoginState() {
  // 先撤销内存资格；任何单键删除失败都不能中断退出。
  runtimeSession = '';
  sessionGeneration += 1;
  sessionTask = null;
  lastCheck = null;
  identity.confirmOwner('');
  cache.setContext({ envKey: identity.getEnvKey(), ownerKey: '', sessionGeneration });
  cache.clearScope('account');
  resetGlobalLoginState();
  const marker = storage.write(LOGOUT_MARKER, { loggedOut: true });
  const credential = storage.remove(AUTH_KEYS.sessionId);
  const failedKeys = [];
  [AUTH_KEYS.lastActiveAt].concat(AUTH_STORAGE_KEYS, ['serverUserInfo', 'serverUserProfileCache', 'serverUserProfileMeta']).forEach(key => {
    if (!storage.remove(key).ok) failedKeys.push(key);
  });
  const logoutPersistenceFailed = !marker.ok && !credential.ok;
  if (logoutPersistenceFailed && typeof wx.showToast === 'function') {
    wx.showToast({ title: '退出状态未能保存，请重试', icon: 'none' });
  }
  return { logoutPersistenceFailed, cleanupPending: failedKeys.length > 0 };
}

/**
 * 提交服务器确认的身份；普通复查不改变同一身份的代次。
 * 覆盖手动登录、CheckSession 与 CompleteLogin 三条链路。
 * 手动登录必须以**成功响应里的 login** 为准，不能直接把输入框内容当最终 owner；
 * 响应缺 login 时走现有身份确认流程，不猜测。
 */
function acceptAuthenticatedSession(options = {}) {
  const previousOwner = identity.getOwnerKey();
  const previousSession = getSessionId();
  const previousEnv = cache.getContext().envKey;
  const sessionId = options.sessionId === undefined ? getSessionId() : String(options.sessionId || '');
  if (sessionId !== getSessionId()) {
    setSession(sessionId);
  }

  const providedOwner = String(options.employeeLogin || '').trim();
  // 禁止从姓名 / 昵称 / 旧 login storage 兜底判定 owner。
  const ownerKey = sessionId ? providedOwner : '';
  if (previousOwner && previousOwner !== ownerKey) {
    cache.clearScope('account');
    identity.clearIdentityMirror();
  }
  identity.confirmOwner(ownerKey);

  const mirrorPatch = {};
  identity.IDENTITY_MIRROR_KEYS.forEach((key) => {
    if (Object.prototype.hasOwnProperty.call(options, key)) {
      mirrorPatch[key] = options[key];
    }
  });
  if (Object.keys(mirrorPatch).length) {
    identity.writeIdentityMirror(mirrorPatch);
  }

  if (sessionId === previousSession && (previousOwner !== ownerKey || previousEnv !== identity.getEnvKey() || options.freshLogin)) {
    sessionGeneration += 1;
  }
  const context = cache.setContext({
    envKey: identity.getEnvKey(),
    ownerKey,
    sessionGeneration
  });
  lastCheck = null;
  if (sessionId && ownerKey) {
    touchActiveTime();
    rememberAuthenticated({ login: ownerKey, serverTime: options.serverTime, expiresAt: options.expiresAt });
  }
  return context;
}

/**
 * 刷新缓存层上下文（不改会话）。用于会话确认后把服务器确认的员工同步进缓存层。
 */
function syncCacheContext() {
  return cache.setContext({
    envKey: identity.getEnvKey(),
    ownerKey: identity.getOwnerKey(),
    sessionGeneration
  });
}

function getSessionGeneration() {
  return sessionGeneration;
}

function isPublicPage(route = '') {
  const normalizedRoute = normalizeRoute(route);
  return !!PUBLIC_PAGES[normalizedRoute];
}

function captureSessionContext() {
  return { sessionId: getSessionId(), generation: sessionGeneration, envKey: identity.getEnvKey() };
}

function isCurrentSession(context) {
  return !!context && context.sessionId === getSessionId() && context.generation === sessionGeneration && context.envKey === identity.getEnvKey();
}

// 换前台轮次会撤销旧请求；短暂离开可保留尚未过期的成功结果，绝不延长原检查时间。
function invalidateSessionCheck(options = {}) {
  const reusable = options.reuseRecent && getReusableSessionResult();
  foregroundVersion += 1;
  if (reusable) lastCheck.foregroundVersion = foregroundVersion;
  else lastCheck = null;
}

function getForegroundVersion() { return foregroundVersion; }

function rememberAuthenticated(data) {
  const result = { status: 'authenticated', success: true, resultType: 'success', data, context: captureSessionContext() };
  lastCheck = { result, checkedAt: Date.now(), foregroundVersion };
  return result;
}

function isAuthFailure(result) {
  return result && (result.resultType === 'session_invalid' || result.resultType === 'bind_required');
}

function notifyUnavailable(message) {
  const now = Date.now();
  if (now >= lastUnavailableToastAt && now - lastUnavailableToastAt < 1500) return;
  lastUnavailableToastAt = now;
  if (typeof wx.showToast === 'function') wx.showToast({ title: message || '暂时无法检测登录状态，请重试', icon: 'none' });
}

/** 只允许小程序内部路径。不存在的内部页由导航失败分支回退 Home。 */
function normalizeReturnUrl(value) {
  let raw = String(value || '').trim();
  // onLoad 参数可能仍经过编码；已是内部路径时不能再解码整串，以免破坏查询值中的 &。
  if (raw && raw[0] !== '/') {
    try { raw = decodeURIComponent(raw); } catch (error) { return HOME_PAGE; }
  }
  const route = raw.split('?')[0];
  if (!/^\/pages(?:\/[A-Za-z0-9_-]+)+$/.test(route) || isPublicPage(route)) return HOME_PAGE;
  return raw;
}

function buildReturnUrl(route, query) {
  const raw = String(route || getCurrentRoute() || HOME_PAGE);
  let params = query;
  if (params === undefined && raw.indexOf('?') < 0) {
    try {
      const pages = getCurrentPages();
      const current = pages[pages.length - 1];
      if (current && normalizeRoute(current.route) === normalizeRoute(raw)) params = current.options;
    } catch (error) { /* 页面栈尚未建立时使用调用方传入的路径。 */ }
  }
  if (params && typeof params === 'object') {
    const search = Object.keys(params).filter(key => params[key] !== undefined && params[key] !== null)
      .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(String(params[key]))}`).join('&');
    return normalizeReturnUrl(raw.split('?')[0] + (search ? `?${search}` : ''));
  }
  return normalizeReturnUrl(raw);
}

function navigateOnce(url, method, isCurrent) {
  if (isCurrent && !isCurrent()) return Promise.resolve(false);
  if (navigationTask) {
    if (navigationTask.url === url && navigationTask.method === method) return navigationTask.promise;
    // 正在打开业务页时可能收到明确失效；不同目标必须排队，不能误认原导航已打开登录页。
    return navigationTask.promise.then(() => navigateOnce(url, method, isCurrent));
  }
  const task = { url, method };
  let finish;
  task.promise = new Promise(resolve => {
    finish = value => {
      if (navigationTask === task) navigationTask = null;
      resolve(value);
    };
  });
  navigationTask = task;
  try {
    wx[method]({ url, success: () => finish(true), fail: () => finish(false), complete: result => finish(!result || !result.errMsg || result.errMsg.indexOf(':fail') < 0) });
  } catch (error) {
    finish(false);
  }
  return task.promise;
}

function redirectToLogin(options = {}) {
  const currentRoute = getCurrentRoute() || normalizeRoute(options.route);
  if (currentRoute === LOGIN_PAGE) return Promise.resolve(false);
  const context = options.context || captureSessionContext();
  const isCurrent = () => isCurrentSession(context) && (!options.isCurrent || options.isCurrent());
  const returnTo = buildReturnUrl(options.returnTo || options.route, options.query);
  const message = options.message ? `&message=${encodeURIComponent(options.message)}` : '';
  const url = `${LOGIN_PAGE}?returnTo=${encodeURIComponent(returnTo)}${message}`;
  return navigateOnce(url, currentRoute ? 'redirectTo' : 'reLaunch', isCurrent).then(ok => {
    if (!ok && isCurrent()) notifyUnavailable('登录页打开失败，请重试');
    return ok;
  });
}

async function resumeAfterLogin(returnTo, options = {}) {
  const context = captureSessionContext();
  const isCurrent = () => isCurrentSession(context) && identity.isConfirmed() && (!options.isCurrent || options.isCurrent());
  const url = normalizeReturnUrl(returnTo);
  const ok = await navigateOnce(url, 'reLaunch', isCurrent);
  if (!ok && url !== HOME_PAGE && isCurrent()) return navigateOnce(HOME_PAGE, 'reLaunch', isCurrent);
  return ok;
}

function reLaunchHome() { return resumeAfterLogin(HOME_PAGE); }

function handleUnauthorized(options = {}) {
  if (options.context && !isCurrentSession(options.context)) return Promise.resolve(false);
  if (options.isCurrent && !options.isCurrent()) return Promise.resolve(false);
  const route = options.route || getCurrentRoute();
  const returnTo = buildReturnUrl(options.returnTo || route, options.query);
  // 多个业务请求同时失效时只撤销一次代次，避免后续失败取消正在进行的登录跳转。
  if (getSessionId() || identity.isConfirmed()) clearLoginState();
  if (isPublicPage(getCurrentRoute() || route) && !options.returnTo) return Promise.resolve(false);
  return redirectToLogin({ ...options, route, returnTo, query: undefined, context: captureSessionContext() });
}

async function ensureAuthorizedPage(options = {}) {
  const isCurrent = () => !options.isCurrent || options.isCurrent();
  if (!isCurrent()) return false;
  // 命中本次运行的成功结果时不先切到 checking，避免 wx:if 拆掉已挂载内容。
  if (options.onStateChange && (options.force || !getReusableSessionResult())) {
    options.onStateChange({ status: 'checking', msg: '正在检测登录状态...' });
  }
  const result = await checkSession({ force: !!options.force });
  if (!isCurrent() || result.status === 'discarded' || !isCurrentSession(result.context)) return false;
  if (options.onStateChange) options.onStateChange(result);
  if (result.status === 'authenticated') return true;
  if (result.status === 'unauthenticated') {
    if (!isPublicPage(options.route || getCurrentRoute()) || options.returnTo) {
      const opened = await redirectToLogin({ ...options, message: result.msg, context: result.context });
      if (!opened && isCurrent() && isCurrentSession(result.context) && getCurrentRoute() !== LOGIN_PAGE && options.onStateChange) {
        options.onStateChange({ status: 'unavailable', msg: '登录页打开失败，请重试' });
      }
    }
  } else if (!options.onStateChange) notifyUnavailable(result.msg);
  return false;
}

async function enterPage(returnTo, options = {}) {
  const target = normalizeReturnUrl(returnTo);
  const allowed = await ensureAuthorizedPage({ ...options, route: target.split('?')[0], returnTo: target });
  if (!allowed || (options.isCurrent && !options.isCurrent())) return false;
  const context = captureSessionContext();
  return navigateOnce(target, 'navigateTo', () => isCurrentSession(context) && (!options.isCurrent || options.isCurrent()));
}

function request(path, data, method = 'POST') {
  const apiBaseUrl = env.getApiBaseUrl();

  if (!apiBaseUrl) {
    return Promise.reject(new Error('未配置服务地址，请检查 app.js 配置'));
  }

  return new Promise((resolve, reject) => {
    wx.request({
      url: `${apiBaseUrl}${path}`,
      method,
      timeout: REQUEST_TIMEOUT_MS,
      data,
      header: { 'content-type': 'application/json' },
      success: (res) => {
        if (res.statusCode < 200 || res.statusCode >= 300 || !res.data || typeof res.data !== 'object') {
          reject(new Error('暂时无法检测登录状态，请稍后重试'));
          return;
        }
        resolve(res.data);
      },
      fail: reject
    });
  });
}

// 只读本次运行内、服务器已确认的短期结果；不会从磁盘身份镜像推断是否放行。
function getReusableSessionResult() {
  const age = lastCheck ? Date.now() - lastCheck.checkedAt : Infinity;
  return lastCheck && lastCheck.foregroundVersion === foregroundVersion && isCurrentSession(lastCheck.result.context)
    && identity.isConfirmed() && age >= 0 && age < CHECK_REUSE_MS ? lastCheck.result : null;
}

/** 一个入口同时检测和续期；普通失败不清凭据，结果携带可供调用方复核的会话上下文。 */
function checkSession(options = {}) {
  const context = captureSessionContext();
  const makeResult = (status, resultType, msg) => ({ status, success: false, resultType, msg, context: captureSessionContext() });
  if (!context.sessionId) {
    if (identity.isConfirmed()) clearLoginState();
    return Promise.resolve(makeResult('unauthenticated', 'session_invalid', '请登录员工账号'));
  }
  const reusable = !options.force && getReusableSessionResult();
  if (reusable) return Promise.resolve(reusable);
  if (sessionTask && isCurrentSession(sessionTask.context) && sessionTask.foregroundVersion === foregroundVersion) return sessionTask.promise;

  lastCheck = null;
  const task = { context, foregroundVersion };
  const isCurrent = () => isCurrentSession(context) && task.foregroundVersion === foregroundVersion;
  task.promise = request('/api/WeChatLogin/CheckSession', { sessionId: context.sessionId }).then(result => {
    if (!isCurrent()) return makeResult('discarded', 'discarded', '检测上下文已变化');
    const data = result.data || {};
    if (result.success === true && typeof data.login === 'string' && data.login.trim()
      && Number.isFinite(data.serverTime) && Number.isFinite(data.expiresAt) && data.expiresAt >= data.serverTime) {
      acceptAuthenticatedSession({ sessionId: context.sessionId, employeeLogin: data.login, isEmployeeBound: true,
        serverTime: data.serverTime, expiresAt: data.expiresAt });
      return lastCheck.result;
    }
    if (result.success === false && isAuthFailure(result)) {
      clearLoginState();
      return makeResult('unauthenticated', result.resultType, result.msg || '登录状态已失效，请重新登录');
    }
    return makeResult('unavailable', 'service_unavailable', result.msg || '暂时无法检测登录状态，请重试');
  }).catch(error => isCurrent()
    ? makeResult('unavailable', 'service_unavailable', '暂时无法检测登录状态，请检查网络后重试')
    : makeResult('discarded', 'discarded', '检测上下文已变化'))
    .finally(() => { if (sessionTask === task) sessionTask = null; });
  sessionTask = task;
  return task.promise;
}

// 兼容已有调用签名：三个方法都复用同一任务，不再发 ValidateSession → TouchSession 两次请求。
function validateSession(options = {}) { return checkSession(options); }
function touchSession(options = {}) { return checkSession(options); }
function ensureEmployeeSession(options = {}) { return ensureAuthorizedPage(options); }

async function ensureAuthorization(options = {}) {
  if (!(await ensureEmployeeSession(options))) return false;
  const isCurrent = () => !options.isCurrent || options.isCurrent();
  const token = cache.captureContext();
  const sessionContext = captureSessionContext();
  let result;
  try {
    result = await cache.getOrLoad('authorization', {}, async () => {
      const response = await request('/api/HomeDashboard/GetDashboard', { sessionId: getSessionId() });
      if (!response.success || !response.data || !response.data.context) {
        const error = new Error(response.msg || '获取权限失败');
        error.result = response;
        throw error;
      }
      return response.data.context;
    });
  } catch (error) {
    if (!isCurrent()) return false;
    // 权限请求可被多个页面共享；由仍有效的调用者处理失效，不能绑定到首个页面的生命周期。
    if (isAuthFailure(error.result) && cache.isCurrent(token)) {
      await handleUnauthorized({ ...options, context: sessionContext, message: error.message, isCurrent });
      return false;
    }
    throw error;
  }
  if (!isCurrent() || result.status !== 'fresh' || !cache.isCurrent(token) || !cache.isCurrent(result.token)) return false;
  identity.acceptAuthorization(result.value, result.token);
  return true;
}

module.exports = {
  AUTH_KEYS,
  INDEX_PAGE,
  LOGIN_PAGE,
  HOME_PAGE,
  CHECK_REUSE_MS,
  getSessionId,
  setSession,
  touchActiveTime,
  clearSession,
  clearLoginState,
  acceptAuthenticatedSession,
  syncCacheContext,
  getSessionGeneration,
  captureSessionContext,
  isCurrentSession,
  invalidateSessionCheck,
  getForegroundVersion,
  isAuthFailure,
  isPublicPage,
  getCurrentRoute,
  redirectToLogin,
  normalizeReturnUrl,
  buildReturnUrl,
  resumeAfterLogin,
  enterPage,
  reLaunchHome,
  handleUnauthorized,
  ensureAuthorizedPage,
  getReusableSessionResult,
  checkSession,
  validateSession,
  ensureEmployeeSession,
  ensureAuthorization,
  touchSession
};
