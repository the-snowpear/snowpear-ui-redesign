'use strict';

// 旧 wangEditor 将照片嵌在 HTML 中；小程序先落入临时本地文件显示，保存时还原原始 data URI。
function createRichContent() {
  const sources = new Map();
  const files = new Map();
  const imageTags = new Map();
  const prefix = 'repair-' + Date.now() + '-' + Math.random().toString(36).slice(2);
  let disposed = false;
  let nextFile = 0;
  async function prepare(html) {
    let result = String(html || '');
    const matches = Array.from(result.matchAll(/src\s*=\s*(["'])(data:image\/(png|jpe?g|gif|webp|bmp);base64,([^"']+))\1/gi));
    for (const match of matches) {
      if (disposed) throw Object.assign(new Error('页面已关闭'), { discarded: true });
      const src = match[2];
      if (!sources.has(src)) {
        const path = wx.env.USER_DATA_PATH + '/' + prefix + '-' + (++nextFile) + '.' + match[3];
        await new Promise((resolve, reject) => wx.getFileSystemManager().writeFile({ filePath: path, data: match[4], encoding: 'base64', success: resolve, fail: reject }));
        if (disposed) { wx.getFileSystemManager().unlink({ filePath: path, fail() {} }); throw Object.assign(new Error('页面已关闭'), { discarded: true }); }
        sources.set(src, path); files.set(path, src);
      }
      result = result.split(src).join(sources.get(src));
    }
    // 保留历史图片在旧站点的解析基准，不能将相对 Upload 路径指向新 API。
    result = result.replace(/src\s*=\s*(["'])((?:\.\.\/)*Upload\/[^"']+|\/Upload\/[^"']+)\1/gi,
      (_, quote, url) => 'src=' + quote + 'https://www.tqaj.online:8000/' + url.replace(/^(?:\.\.\/)+|^\//g, '') + quote);
    return result.replace(/<img\b[^>]*>/gi, tag => {
      const sized = /\sstyle\s*=\s*(["'])(.*?)\1/i.test(tag)
        ? tag.replace(/\sstyle\s*=\s*(["'])(.*?)\1/i, (_, quote, style) => ' style=' + quote + style + ';max-width:100%;height:auto;' + quote)
        : tag.replace(/\s*\/?>$/, ' style="max-width:100%;height:auto;">');
      imageTags.set(sized, tag);
      return sized;
    });
  }
  function restore(html) {
    let result = String(html || '');
    imageTags.forEach((original, rendered) => { result = result.split(rendered).join(original); });
    files.forEach((source, path) => { result = result.split(path).join(source); });
    return result;
  }
  function dispose() {
    disposed = true;
    files.forEach((_, path) => wx.getFileSystemManager().unlink({ filePath: path, fail() {} }));
    files.clear(); sources.clear(); imageTags.clear();
  }
  return { prepare, restore, dispose };
}
module.exports = { createRichContent };
