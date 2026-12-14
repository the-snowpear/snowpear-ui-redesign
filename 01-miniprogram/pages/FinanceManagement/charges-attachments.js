'use strict';

// 沿用 PartsApply / ManualBrowse 的公共下载与微信原生预览，不缓存跨账号文件路径。
const downloads = require('../../utils/cache/downloads');
const DOCUMENT_TYPES = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx'];
const IMAGE_TYPES = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'];

function fileName(url, name) {
  const path = String(url || '').split(/[?#]/)[0];
  let fromUrl = path.substring(path.lastIndexOf('/') + 1);
  try { fromUrl = decodeURIComponent(fromUrl); } catch (_) { /* 保留未编码的文件名。 */ }
  const supplied = String(name || '').trim();
  return String((supplied && supplied !== '--' ? supplied : fromUrl) || '附件').replace(/[\\/\r\n]/g, '_');
}

function invoke(method, options) {
  return new Promise((resolve, reject) => wx[method](Object.assign({}, options, { success: resolve, fail: reject })));
}

function cancelled(error) {
  return /cancel/i.test(error && error.errMsg || '');
}

async function fallback(url, name, filePath, isCurrent) {
  if (!isCurrent()) return;
  const canShare = !!filePath && typeof wx.shareFileMessage === 'function';
  const itemList = canShare ? ['转发文件到聊天', '复制链接，用浏览器打开'] : ['复制链接，用浏览器打开'];
  try {
    const selected = await invoke('showActionSheet', {
      alertText: canShare ? '微信暂时无法预览，可转发后从文件菜单选择其他应用打开' : '附件下载失败，可复制链接到浏览器打开', itemList
    });
    if (!isCurrent()) return;
    if (canShare && selected.tapIndex === 0) {
      // 微信没有通用的任意外部App跳转API；由用户在聊天文件菜单选择可用应用。
      await invoke('shareFileMessage', { filePath, fileName: name });
    } else {
      await invoke('setClipboardData', { data: url });
      if (isCurrent()) wx.showToast({ title: '链接已复制，可粘贴到浏览器打开', icon: 'none' });
    }
  } catch (error) {
    if (!isCurrent() || cancelled(error)) return;
    // 分享失败仍可自行选复制链接，不自动覆盖用户剪贴板。
    const result = await invoke('showModal', { title: '打开附件', content: '文件暂时无法转发，是否复制链接到浏览器打开？', confirmText: '复制链接' }).catch(() => null);
    if (result && result.confirm && isCurrent()) await invoke('setClipboardData', { data: url }).catch(() => {});
  }
}

async function openChargeAttachment({ url, name, isCurrent = () => true }) {
  if (!isCurrent()) return;
  const safeName = fileName(url, name);
  const extension = (safeName.match(/\.([a-z0-9]+)$/i) || String(url).split(/[?#]/)[0].match(/\.([a-z0-9]+)$/i) || [])[1];
  const type = (extension || '').toLowerCase();
  if (IMAGE_TYPES.includes(type) && typeof wx.previewImage === 'function') {
    try { await invoke('previewImage', { current: url, urls: [url] }); return; }
    catch (error) { if (!isCurrent() || cancelled(error)) return; }
  }
  if (['mp4', 'mov', 'webm'].includes(type) && typeof wx.previewMedia === 'function') {
    try { await invoke('previewMedia', { sources: [{ url, type: 'video' }] }); return; }
    catch (error) { if (!isCurrent() || cancelled(error)) return; }
  }

  let filePath = '';
  wx.showLoading({ title: '正在打开附件…', mask: true });
  try {
    const downloaded = await downloads.fetch(url, { isCurrent });
    if (isCurrent()) filePath = downloaded.tempFilePath;
  } catch (error) {
    if (error.discarded || !isCurrent()) return;
  } finally { wx.hideLoading(); }
  if (!isCurrent()) return;
  if (filePath && DOCUMENT_TYPES.includes(type) && typeof wx.openDocument === 'function') {
    try {
      await invoke('openDocument', { filePath, fileType: type, showMenu: true });
      return;
    } catch (error) { if (!isCurrent() || cancelled(error)) return; }
  }
  await fallback(url, safeName, filePath, isCurrent);
}

module.exports = { openChargeAttachment };
