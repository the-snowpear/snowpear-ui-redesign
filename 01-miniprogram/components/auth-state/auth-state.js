// 鉴权只保留返回与错误重试，加载骨架由业务页面自己展示，避免两套加载态接力。
Component({
  properties: {
    state: { type: String, value: 'checking' },
    message: { type: String, value: '' },
    pageMode: { type: Boolean, value: false },
    mounted: { type: Boolean, value: false },
    title: { type: String, value: '' },
    customNavigation: { type: Boolean, value: true }
  },
  data: { statusBarHeight: 20, navHeight: 44 },
  observers: {
    'pageMode, state, mounted'() {
      if (this._attached) this.syncNavLayout();
    }
  },
  lifetimes: {
    attached() {
      this._attached = true;
      this.syncNavLayout();
    },
    detached() { this._attached = false; }
  },
  methods: {
    syncNavLayout() {
      // 成功缓存直接进入时组件不可见，不为隐藏的鉴权导航另做测量/渲染提交。
      if (this._navLayoutReady || !this.data.pageMode || !this.data.customNavigation
        || (this.data.mounted && this.data.state === 'authenticated')) return;
      try {
        const windowInfo = typeof wx.getWindowInfo === 'function' ? wx.getWindowInfo() : wx.getSystemInfoSync();
        const menu = wx.getMenuButtonBoundingClientRect();
        const statusBarHeight = Number(windowInfo.statusBarHeight) || 20;
        const navHeight = Math.max(44, ((Number(menu.top) || statusBarHeight + 6) - statusBarHeight) * 2 + (Number(menu.height) || 32));
        this._navLayoutReady = true;
        this.setData({ statusBarHeight, navHeight });
      } catch (error) { /* 宿主测量不可用时仍显示可操作的静态底壳。 */ }
    },
    retry() {
      if (this.data.state === 'unavailable') this.triggerEvent('retry');
    },
    noop() {},
    goBack() {
      if (getCurrentPages().length > 1) wx.navigateBack();
      else wx.reLaunch({ url: '/pages/index/index' });
    }
  }
});
