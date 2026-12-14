/**
 * 抽屉 / sheet / popup 打开时拦截系统侧滑返回与安卓物理返回：
 * 先关闭最顶层遮罩，全部关闭后再允许离开页面。
 *
 * 页面接入：
 * 1. behaviors: [require('.../behaviors/overlay-back-intercept')]
 * 2. 实现 getOpenOverlayClosers()，按「顶层优先」返回 close 函数数组
 * 3. WXML 增加透明 page-container（见 docs/drawer-sheet-guidelines.md）
 *
 * 注意：禁止在 setData 上强制挂 callback（会破坏批量渲染，导致骨架屏/进场动画白屏）。
 * 仅在 payload 含遮罩相关字段时，于下一 macrotask 同步 backInterceptShow。
 */
'use strict';

// 遮罩显隐字段：searchVisible / isPopupVisible / showEntryModal 等
var OVERLAY_KEY_RE = /(Visible|Modal|Sheet|Popup|Drawer)$|showEntryModal|showStatsModal|locationDialog|pendingDialog/i;

function safeClosers(page) {
  if (!page || typeof page.getOpenOverlayClosers !== 'function') {
    return [];
  }
  try {
    var list = page.getOpenOverlayClosers();
    return Array.isArray(list) ? list : [];
  } catch (err) {
    return [];
  }
}

function payloadNeedsOverlaySync(data) {
  if (!data || typeof data !== 'object') {
    return false;
  }
  var keys = Object.keys(data);
  for (var i = 0; i < keys.length; i++) {
    var key = keys[i];
    // 支持 'searchForm.x' 式路径：只看最后一段
    var leaf = key.indexOf('.') >= 0 ? key.slice(key.lastIndexOf('.') + 1) : key;
    if (OVERLAY_KEY_RE.test(leaf) || OVERLAY_KEY_RE.test(key)) {
      return true;
    }
  }
  return false;
}

module.exports = Behavior({
  data: {
    // 透明 page-container 是否处于可拦截返回状态
    backInterceptShow: false
  },

  methods: {
    onLoad: function () {
      this._installOverlayBackSetDataHook();
      // 首屏不要立刻二次 setData，避免干扰骨架/进场；仅装钩子
    },

    onShow: function () {
      this._installOverlayBackSetDataHook();
      // 从其他页返回时对齐一次（异步，不插入当前同步渲染）
      this._scheduleOverlayBackSync();
    },

    /**
     * 轻量钩住 setData：
     * - 不改写原 setData 的 callback 语义（不强制加 callback）
     * - 仅当 payload 含遮罩字段时，延后同步 backInterceptShow
     */
    _installOverlayBackSetDataHook: function () {
      if (this.__overlayBackHooked) {
        return;
      }
      this.__overlayBackHooked = true;
      var raw = this.setData.bind(this);
      this.__overlayBackRawSetData = raw;
      var self = this;
      this.setData = function (data, callback) {
        // 原样转发，保留微信批量更新与无 callback 快路径
        var ret = raw(data, callback);
        if (payloadNeedsOverlaySync(data)) {
          self._scheduleOverlayBackSync();
        }
        return ret;
      };
    },

    _scheduleOverlayBackSync: function () {
      var self = this;
      if (this.__overlayBackSyncTimer) {
        clearTimeout(this.__overlayBackSyncTimer);
      }
      // 等本轮业务 setData 落盘后再读 this.data，且不嵌进 setData callback
      this.__overlayBackSyncTimer = setTimeout(function () {
        self.__overlayBackSyncTimer = null;
        self._syncOverlayBackInterceptFromData();
      }, 0);
    },

    _syncOverlayBackInterceptFromData: function () {
      var closers = safeClosers(this);
      var show = closers.length > 0;
      if (this.data.backInterceptShow === show) {
        return;
      }
      var raw = this.__overlayBackRawSetData || this.setData.bind(this);
      // 只用 raw，避免再进业务 setData 包装逻辑
      raw.call(this, { backInterceptShow: show });
    },

    /** 供页面在 open/close 后显式调用（钩子已覆盖多数路径） */
    syncOverlayBackIntercept: function () {
      this._installOverlayBackSetDataHook();
      this._scheduleOverlayBackSync();
    },

    /** page-container bind:beforeleave —— 系统返回时只关最顶层遮罩 */
    onOverlayBackBeforeLeave: function () {
      this._installOverlayBackSetDataHook();
      var closers = safeClosers(this);
      if (closers.length && typeof closers[0] === 'function') {
        try {
          closers[0]();
        } catch (err) {
          // ignore；afterleave 会再同步
        }
      }
    },

    /** page-container bind:afterleave —— 若仍有遮罩则重新挂上拦截 */
    onOverlayBackAfterLeave: function () {
      var self = this;
      setTimeout(function () {
        self.syncOverlayBackIntercept();
      }, 0);
    }
  }
});
