const auth = require('../../../utils/auth');
const profileCache = require('../../../utils/profile-cache');
const util = require('../../../utils/util');
const {
  DEFAULT_AVATAR,
  normalizeAvatarKey,
  resolveAvatarUrl
} = require('../../../utils/avatar');

const DEFAULT_NICKNAME = '微信用户';

function normalizeString(value) {
  return String(value == null ? '' : value).trim();
}

Page({
  data: {
    loading: false,
    login: '',
    password: '',
    showPassword: false,
    statusType: '',
    statusMessage: '',
    statusVisible: false,
    statusAnimatingOut: false,
    authState: 'checking',
    authMessage: '',
    isEntered: false
  },

  onLoad(options = {}) {
    this._returnTo = auth.normalizeReturnUrl(options.returnTo);
    try { this._returnMessage = decodeURIComponent(options.message || ''); }
    catch (error) { this._returnMessage = ''; }
  },

  onReady() {
    this._pageReady = true;
    this.enterLoginForm();
  },

  onShow() {
    this._authVisible = true;
    return this.tryAutoLogin();
  },

  onHide() { this._authVisible = false; },

  enterLoginForm() {
    if (!this._pageReady || this._disposed || this.data.authState !== 'unauthenticated') return;
    if (typeof wx.setNavigationBarTitle === 'function') wx.setNavigationBarTitle({ title: '员工登录' });
    if (typeof wx.setNavigationBarColor === 'function') wx.setNavigationBarColor({ frontColor: '#ffffff', backgroundColor: '#2A74FF' });
    wx.nextTick(() => {
      if (!this._disposed && this._authVisible !== false && this.data.authState === 'unauthenticated') this.setData({ isEntered: true });
    });
  },

  onUnload() {
    this._disposed = true;
    if (this._statusTimer) {
      clearTimeout(this._statusTimer);
      this._statusTimer = null;
    }
  },

  onLoginInput(event) {
    this.setData({
      login: (event.detail?.value || '').trim()
    });
  },

  onPasswordInput(event) {
    this.setData({
      password: event.detail?.value || ''
    });
  },

  onTogglePassword() {
    this.setData({
      showPassword: !this.data.showPassword
    });
  },

  async onBindTap() {
    if (this.data.loading || this._loginNavigationDone || this.data.authState !== 'unauthenticated') {
      return;
    }

    if (!this.data.login || !this.data.password) {
      this.showStatus('error', '请输入登录名和密码');
      return;
    }

    this.setData({ loading: true });
    let loginContext = auth.captureSessionContext();
    // 切后台不是取消登录：仍接收本次身份的成功凭据，页面再次可见时再完成导航。
    const isCurrent = () => !this._disposed && auth.isCurrentSession(loginContext);

    try {
      const loginRes = await this.wxLogin();
      if (!isCurrent()) return;
      const result = await this.request('/api/WeChatLogin/EmployeeLogin', {
        code: loginRes.code,
        login: this.data.login,
        password: util.sha256(this.data.password)
      });
      if (!isCurrent()) return;

      if (!result.success) {
        this.showStatus('error', this.resolveErrorMessage(result));
        return;
      }

      const sessionId = result.data?.sessionId || '';
      if (!sessionId) {
        this.showStatus('error', '登录状态失效，请重试');
        return;
      }
      const employeeLogin = normalizeString(result.data?.login);
      auth.acceptAuthenticatedSession({ sessionId, employeeLogin, isEmployeeBound: !!employeeLogin, freshLogin: true,
        serverTime: result.data?.serverTime, expiresAt: result.data?.expiresAt });
      loginContext = auth.captureSessionContext();
      if (!employeeLogin) {
        const checked = await auth.checkSession({ force: true });
        if (this._disposed || checked.status === 'discarded' || !auth.isCurrentSession(checked.context)) return;
        loginContext = checked.context;
        if (checked.status !== 'authenticated') {
          if (checked.status === 'unavailable') this.setData({ authState: 'unavailable', authMessage: checked.msg });
          else this.showStatus('error', checked.msg || '员工身份未确认，请重试');
          return;
        }
      }
      if (!isCurrent() || this._authVisible === false) return;
      this.showStatus('success', '登录成功，正在进入...');
      this._loginNavigationDone = await auth.resumeAfterLogin(this._returnTo, { isCurrent: () => isCurrent() && this._authVisible !== false });
      if (!this._loginNavigationDone && isCurrent()) this.setData({ authState: 'unavailable', authMessage: '页面打开失败，请重试' });
    } catch (error) {
      if (!isCurrent()) return;
      this.showStatus('error', error?.message || '登录失败，请稍后重试');
    } finally {
      if (!this._disposed && !this._loginNavigationDone) this.setData({ loading: false });
    }
  },

  showStatus(statusType, statusMessage) {
    const STATUS_ANIMATION_MS = 460;

    if (this._statusTimer) {
      clearTimeout(this._statusTimer);
      this._statusTimer = null;
    }

    const isAnimatedStatus = (type) => type === 'error' || type === 'success';
    const shouldReplayStatus =
      this.data.statusVisible &&
      isAnimatedStatus(this.data.statusType) &&
      isAnimatedStatus(statusType);

    if (shouldReplayStatus) {
      this.setData({ statusAnimatingOut: true }, () => {
        this._statusTimer = setTimeout(() => {
          this._statusTimer = null;
          this.setData(
            {
              statusType,
              statusMessage
            },
            () => {
              this._statusTimer = setTimeout(() => {
                this._statusTimer = null;
                this.setData({ statusAnimatingOut: false });
              }, 16);
            }
          );
        }, STATUS_ANIMATION_MS);
      });
      return;
    }

    this.setData({
      statusType,
      statusMessage,
      statusVisible: true,
      statusAnimatingOut: false
    });
  },

  tryAutoLogin(options = {}) {
    const foreground = auth.getForegroundVersion();
    if (this._authTask && this._authTaskForeground === foreground) return this._authTask;
    if (this.data.loading || this._loginNavigationDone) return Promise.resolve(false);
    this._authTaskForeground = foreground;
    const attempt = this._authAttempt = (this._authAttempt || 0) + 1;
    const hadSession = !!auth.getSessionId();
    const isCurrent = () => !this._disposed && this._authVisible !== false && attempt === this._authAttempt;
    this.setData({ authState: 'checking', authMessage: '' });
    const task = auth.checkSession({ force: !!options.force }).then(async result => {
      if (!isCurrent() || result.status === 'discarded' || !auth.isCurrentSession(result.context)) return false;
      if (result.status === 'authenticated') {
        this._loginNavigationDone = await auth.resumeAfterLogin(this._returnTo, { isCurrent });
        if (!this._loginNavigationDone && isCurrent()) this.setData({ authState: 'unavailable', authMessage: '页面打开失败，请重试' });
        return this._loginNavigationDone;
      }
      this.setData({ authState: result.status, authMessage: result.msg || '' }, () => this.enterLoginForm());
      if (result.status === 'unauthenticated') {
        const message = this._returnMessage || (hadSession ? result.msg : '');
        if (message && message !== '请登录员工账号') this.showStatus('error', message);
      }
      return false;
    }).finally(() => { if (this._authTask === task) this._authTask = null; });
    this._authTask = task;
    return task;
  },

  retryAuth() {
    return this.tryAutoLogin({ force: true });
  },

  async ensureSessionId() {
    const current = auth.getSessionId();
    if (current) {
      return current;
    }

    const loginRes = await this.wxLogin();
    const loginResult = await this.request('/api/WeChatLogin/CompleteLogin', {
      code: loginRes.code,
      nickName: DEFAULT_NICKNAME,
      avatarUrl: DEFAULT_AVATAR
    });

    if (!loginResult?.success) {
      throw new Error(loginResult?.msg || '微信登录失败，请重试');
    }

    const sessionId = loginResult.data?.sessionId || '';
    if (!sessionId) {
      throw new Error('登录会话创建失败，请重试');
    }

    auth.acceptAuthenticatedSession({ sessionId, employeeLogin: loginResult.data?.login || '' });
    const serverUserInfo = loginResult.data?.userInfo || {};
    const nextServerUserInfo = {
      ...serverUserInfo,
      nickName: serverUserInfo.nickName || DEFAULT_NICKNAME
    };
    const resolvedAvatarUrl = normalizeAvatarKey(serverUserInfo.avatarUrl || serverUserInfo.photoFile);
    if (resolvedAvatarUrl) {
      await resolveAvatarUrl(resolvedAvatarUrl);
      nextServerUserInfo.avatarUrl = resolvedAvatarUrl;
    }

    profileCache.mergeServerUserInfo(nextServerUserInfo);

    return sessionId;
  },

  checkBindStatus(sessionId) {
    return this.request(
      `/api/WeChatLogin/CheckBindStatus?sessionId=${encodeURIComponent(sessionId || '')}`,
      null,
      'GET'
    );
  },

  wxLogin() {
    return new Promise((resolve, reject) => {
      wx.login({
        success: (res) => {
          if (!res.code) {
            reject(new Error('微信登录失败，请重试'));
            return;
          }
          resolve(res);
        },
        fail: reject
      });
    });
  },

  resolveErrorMessage(result) {
    const map = {
      user_not_found: '登录名不存在',
      password_error: '密码错误',
      bind_failed: result.msg || '登录失败'
    };

    return map[result.resultType] || result.msg || '登录失败';
  },

  request(path, data, method = 'POST') {
    const app = getApp();
    const apiBaseUrl = app?.globalData?.apiBaseUrl || wx.getStorageSync('domainName') || '';

    if (!apiBaseUrl) {
      return Promise.reject(new Error('未配置服务地址，请检查 app.js 配置'));
    }

    return new Promise((resolve, reject) => {
      wx.request({
        url: `${apiBaseUrl}${path}`,
        method,
        timeout: 15000,
        data,
        header: {
          'content-type': 'application/json'
        },
        success: (res) => {
          if (res.statusCode < 200 || res.statusCode >= 300 || !res.data || typeof res.data !== 'object') {
            reject(new Error('登录服务暂时不可用，请稍后重试'));
            return;
          }
          resolve(res.data);
        },
        fail: reject
      });
    });
  }
});
