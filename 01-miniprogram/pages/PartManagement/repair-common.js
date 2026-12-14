'use strict';

const common = require('../Apply/quickapply/common');
const auth = require('../../utils/auth');
const avatar = require('../../utils/avatar');
const EASING = 'cubic-bezier(0.22, 0.61, 0.36, 1)';
const panelStyle = (y, ms) => 'transform:translateY(' + y + ');transition:transform ' + ms + 'ms ' + EASING + ';';
const backdropStyle = (progress, ms) => 'opacity:' + progress + ';transition:opacity ' + ms + 'ms ' + EASING + ';';

function checkResult(page, result, context) {
  if (page._disposed || !auth.isCurrentSession(context)) throw Object.assign(new Error('请求已失效'), { discarded: true });
  if (!result || result.success !== true) {
    if (result && (result.resultType === 'session_invalid' || result.resultType === 'bind_required')) {
      auth.handleUnauthorized({ route: '/' + page.route, query: page.options || {}, context,
        message: result.msg, isCurrent: () => !page._disposed });
    }
    throw Object.assign(new Error(result && result.msg || '请求失败，请重试'), { result });
  }
  return result.data;
}

function requestApi(action, payload) {
  const context = auth.captureSessionContext();
  return common.requestQuickApplyApi('/api/PartsRepair/' + action, payload || {})
    .then(result => checkResult(this, result, context));
}

function saveUsedLog(page) {
  return common.requestQuickApplyApi('/api/Document/SaveUsedlog', { page: '/' + page.route, platform: 'miniprogram' }).catch(() => {});
}

function uploadImage(page, file, ids) {
  const context = auth.captureSessionContext();
  return new Promise((resolve, reject) => wx.uploadFile({
    url: avatar.joinApiUrl('/api/PartsRepair/UploadRepairImage', avatar.getApiBaseUrl()),
    filePath: file.path, name: 'file', formData: Object.assign({ sessionId: auth.getSessionId() }, ids),
    success(response) {
      try {
        if (response.statusCode !== 200) throw new Error('图片上传失败，请重试');
        resolve(checkResult(page, JSON.parse(response.data), context));
      } catch (error) { reject(error); }
    }, fail: reject
  }));
}

// 复制待办看板的常驻抽屉模型：仅手柄拖动，遮罩透明度随位移变化。
const sheetData = {
  showBackTop: false,
  sheetVisible: false, sheetEntered: false,
  sheetPanelStyle: panelStyle('100%', 320), sheetBackdropStyle: backdropStyle(0, 320)
};
const sheetMethods = {
  noop() {},
  onPageScroll(e) { const show = Number(e.scrollTop) > 400; if (show !== this.data.showBackTop) this.setData({ showBackTop: show }); },
  backToTop() { wx.pageScrollTo({ scrollTop: 0, duration: 300 }); },
  openSheet() {
    if (this._sheetTimer) clearTimeout(this._sheetTimer);
    this._sheetClosing = false;
    this._sheetDragging = false;
    this.setData({ sheetVisible: true, sheetEntered: true, sheetPanelStyle: panelStyle('0', 320), sheetBackdropStyle: backdropStyle(1, 320) });
  },
  closeSheet() {
    if (this.data.saving || this.data.uploading) return false;
    if (!this.data.sheetVisible || this._sheetClosing) return;
    this._sheetClosing = true;
    this._sheetDragging = false;
    this.setData({ sheetEntered: false, sheetPanelStyle: panelStyle('100%', 320), sheetBackdropStyle: backdropStyle(0, 320) });
    this._sheetTimer = setTimeout(() => {
      if (this._disposed) return;
      this._sheetClosing = false;
      this.setData({ sheetVisible: false });
      if (this.onSheetClosed) this.onSheetClosed();
    }, 320);
  },
  onSheetTouchStart(e) {
    if (this._sheetClosing) return;
    const touch = e.touches && e.touches[0];
    if (!touch) return;
    this._sheetStart = { x: touch.clientX, y: touch.clientY };
    this._sheetDragging = true;
  },
  onSheetTouchMove(e) {
    if (!this._sheetDragging) return;
    const touch = e.touches && e.touches[0];
    if (!touch) return;
    const dx = touch.clientX - this._sheetStart.x;
    const dy = touch.clientY - this._sheetStart.y;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 12) return;
    const offset = Math.max(0, dy);
    this.setData({ sheetPanelStyle: panelStyle(offset + 'px', 0), sheetBackdropStyle: backdropStyle(Math.max(0, 1 - offset / 216), 0) });
  },
  onSheetTouchEnd(e) {
    if (!this._sheetDragging) return;
    this._sheetDragging = false;
    const touch = e.changedTouches && e.changedTouches[0];
    const dx = touch ? touch.clientX - this._sheetStart.x : 0;
    const dy = touch ? touch.clientY - this._sheetStart.y : 0;
    if (e.type !== 'touchcancel' && dy > 72 && dy > Math.abs(dx) && this.closeSheet() !== false) return;
    this.setData({ sheetPanelStyle: panelStyle('0', 220), sheetBackdropStyle: backdropStyle(1, 220) });
  },
  getOpenOverlayClosers() { return this.data.sheetVisible ? [() => this.closeSheet()] : []; }
};

function loadState(state) {
  return !state.list.length || state.isLoading ? 'hidden' : state.isLoadingMore ? 'loading'
    : state.errorPhase === 'more' ? 'error' : !state.hasMore ? 'finished' : 'hidden';
}
function tone(status) { return ({ '修复': 'done', '未修复': 'failed', '维修中': 'active', '待修': 'waiting' })[status] || 'neutral'; }
function dispose(page) {
  page._disposed = true;
  if (page._sheetTimer) clearTimeout(page._sheetTimer);
}

module.exports = { requestApi, saveUsedLog, uploadImage, sheetData, sheetMethods, loadState, tone, dispose };
