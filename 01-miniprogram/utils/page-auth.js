const auth = require('./auth');

/**
 * 显式接入的页面共用准入时序：成功缓存同步放行，首次身份确认后才执行原业务生命周期。
 * 同账号复查只冻结交互、不拆卸正文；换号重建页面，旧请求不能把数据写回新身份。
 */
function withPageAuth(definition, options = {}) {
  const original = { ...definition };
  const lifecycle = new Set(['onLoad', 'onShow', 'onReady', 'onHide', 'onUnload', 'onPullDownRefresh', 'onReachBottom']);
  const safeEvents = new Set(['goBack', 'handleBack', 'navigateBack', 'noopTap', 'noop']);

  function getState(page) {
    if (page._pageAuth) return page._pageAuth;
    const state = page._pageAuth = {
      visible: false, disposed: false, loaded: false, initialized: false, rendered: false, ready: false, readyDelivered: false,
      showVersion: 0, deliveredShow: 0, attempt: 0, task: null, foreground: -1,
      session: null, query: {}, status: 'checking', rawSetData: page.setData.bind(page)
    };
    // 只约束此页面提交视图，不替换 wx.request，也不改变业务接口/分页/缓存契约。
    page.setData = function (patch, callback) {
      if (state.disposed || (state.session && !auth.isCurrentSession(state.session))) return;
      if (patch.authState === 'checking' && state.status === 'authenticated') {
        patch = { ...patch, authState: 'authenticated' };
      }
      state.rawSetData(patch, callback);
    };
    return state;
  }

  function canInteract(page) {
    const state = page._pageAuth;
    return !!state && state.visible && state.initialized && !state.disposed && state.status === 'authenticated'
      && auth.isCurrentSession(state.session);
  }

  function deliverReady(page, state) {
    if (!state.rendered || !state.loaded || !state.ready || state.readyDelivered || !canInteract(page)) return;
    state.readyDelivered = true;
    // 业务视图刚完成条件挂载，测量/自动抽屉应等这次渲染提交，不能沿用底壳的 onReady。
    const run = () => { if (canInteract(page)) original.onReady?.call(page); else state.readyDelivered = false; };
    if (typeof wx.nextTick === 'function') wx.nextTick(run);
    else run();
  }

  function enter(page, force = false) {
    const state = getState(page);
    if (!state.visible || state.disposed) return Promise.resolve(false);
    const foreground = auth.getForegroundVersion();
    if (state.task && state.foreground === foreground) return state.task;
    state.foreground = foreground;
    const attempt = ++state.attempt;
    const route = '/' + String(page.route || '').replace(/^\/+/, '');
    const current = () => !state.disposed && state.visible && state.attempt === attempt;
    if (state.session && !auth.isCurrentSession(state.session)) {
      state.rawSetData({ pageAuthMounted: false });
      state.rendered = false;
    }

    // 同一状态不重复跨线程提交；成功状态和正文挂载合并成一次 setData。
    const publish = patch => {
      const changed = {};
      Object.keys(patch).forEach(key => { if (page.data[key] !== patch[key]) changed[key] = patch[key]; });
      if (Object.keys(changed).length) state.rawSetData(changed);
    };
    const startPage = async () => {
      if (!current()) return false;
      if (state.session && !auth.isCurrentSession(state.session)) {
        // 页面闭包、分页器和筛选条件可能仍属于旧账号，完整重建比复用其中一部分可靠。
        return auth.resumeAfterLogin(auth.buildReturnUrl(route, state.query), { isCurrent: current });
      }
      state.session = auth.captureSessionContext();
      state.status = 'authenticated';
      if (!current() || !auth.isCurrentSession(state.session)) return false;
      if (!state.loaded) {
        state.loaded = true;
        state.loadTask = Promise.resolve(original.onLoad?.call(page, state.query));
      }
      // 请求与渲染并行：只让正文测量等待视图提交，onShow/业务加载不等待 setData 回调。
      if (!page.data.pageAuthMounted) {
        state.rawSetData({ pageAuthState: 'authenticated', pageAuthMessage: '', pageAuthMounted: true }, () => {
          if (state.disposed || !auth.isCurrentSession(state.session)) return;
          state.rendered = true;
          deliverReady(page, state);
        });
      } else publish({ pageAuthState: 'authenticated', pageAuthMessage: '' });
      // 部分页面在 async onLoad 确认权限后建立日期/查询上下文，onShow 不能抢先读取。
      await state.loadTask;
      if (!current() || !auth.isCurrentSession(state.session)) return false;
      state.initialized = true;
      let shown;
      if (state.deliveredShow !== state.showVersion) {
        state.deliveredShow = state.showVersion;
        shown = original.onShow?.call(page);
      }
      deliverReady(page, state);
      await shown;
      return current() && auth.isCurrentSession(state.session);
    };
    const reusable = !force && auth.getReusableSessionResult();
    // 不能把所有进入都强行推迟到 await 后：已有服务器确认结果时，在 onLoad 当次就启动原页面。
    const entering = reusable ? startPage() : (async () => {
      const allowed = await auth.ensureAuthorizedPage({
        route, query: state.query, force, isCurrent: current,
        onStateChange(result) {
          if (!current()) return;
          state.status = result.status;
          if (result.status === 'authenticated') return;
          const patch = { pageAuthState: result.status, pageAuthMessage: result.status === 'checking' ? '' : result.msg || '' };
          if (result.status === 'unauthenticated') patch.pageAuthMounted = false;
          publish(patch);
        }
      });
      return allowed && current() ? startPage() : false;
    })();
    const task = entering.finally(() => { if (state.task === task) state.task = null; });
    state.task = task;
    return task;
  }

  const page = {
    ...definition,
    data: {
      ...definition.data,
      pageAuthState: 'checking', pageAuthMessage: '', pageAuthMounted: false,
      pageAuthTitle: options.title || definition.data?.pageTitle || '',
      pageAuthCustomNavigation: options.customNavigation !== false
    },
    onLoad(query = {}) {
      const state = getState(this);
      state.query = query;
      state.visible = true;
      return enter(this);
    },
    onShow() {
      const state = getState(this);
      state.visible = true;
      state.showVersion += 1;
      return enter(this);
    },
    onReady() {
      const state = getState(this);
      state.ready = true;
      deliverReady(this, state);
    },
    onHide() {
      const state = getState(this);
      state.visible = false;
      state.attempt += 1;
      state.task = null;
      if (state.loaded) original.onHide?.call(this);
    },
    onUnload() {
      const state = getState(this);
      state.visible = false;
      state.disposed = true;
      state.attempt += 1;
      state.task = null;
      if (state.loaded) original.onUnload?.call(this);
      this._disposed = true;
    },
    onPullDownRefresh() {
      if (canInteract(this)) return original.onPullDownRefresh?.call(this);
      wx.stopPullDownRefresh?.();
      return enter(this, true);
    },
    onReachBottom() {
      if (canInteract(this)) return original.onReachBottom?.call(this);
    },
    retryPageAuth() { return enter(this, true); }
  };
  // 页面事件仍由原方法处理；复查期间拦住用户操作，内部初始化/清理方法照常调用。
  for (const [name, method] of Object.entries(original)) {
    if (typeof method !== 'function' || lifecycle.has(name) || safeEvents.has(name)) continue;
    page[name] = function (...args) {
      const event = args[0];
      if (event && event.type && (event.currentTarget || event.target) && !canInteract(this)) return;
      return method.apply(this, args);
    };
  }
  return page;
}

module.exports = { withPageAuth };
