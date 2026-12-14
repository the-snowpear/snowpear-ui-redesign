// 附件默认只合并同时进行的同一授权资源，不新增跨打开/跨重启的文件缓存。
const cache = require('./index');

function unavailable(code) {
  const error = new Error(code === 'discarded' ? '下载上下文已失效' : '下载失败');
  error.code = code;
  error.discarded = code === 'discarded';
  return error;
}
async function fetch(url, options = {}) {
  if (options.isCurrent && !options.isCurrent()) throw unavailable('discarded');
  if (!cache.getContext().ownerKey) throw unavailable('session_missing');
  const params = { url: String(url || ''), header: options.header || {} };
  const result = await cache.getOrLoad('attachments', params, () => new Promise((resolve, reject) => {
    wx.downloadFile({
      url: params.url, header: options.header, timeout: options.timeout || 30000,
      success(response) {
        if (!response || response.statusCode < 200 || response.statusCode >= 300 || !response.tempFilePath) {
          const error = unavailable('invalid_response');
          // 仅保留状态码供页面区分失效与文件不存在，不传播响应体或私有地址。
          error.statusCode = response && response.statusCode;
          reject(error);
          return;
        }
        resolve(response);
      },
      fail: reject
    });
  }));
  if (result.status !== 'fresh' || !cache.isCurrent(result.token) ||
    (options.isCurrent && !options.isCurrent())) throw unavailable('discarded');
  return result.value;
}

// 保持页面现有 success/fail/complete 交互，迁移不改变打开方式或复制链接文案。
function downloadFile(options) {
  let cancelled = false;
  const contextToken = cache.captureContext();
  const canConsume = () => !cancelled && cache.isCurrent(contextToken) &&
    (!options.isCurrent || options.isCurrent());
  const promise = fetch(options.url, options).then(value => {
    if (!canConsume()) return;
    if (options.success) options.success(value);
    return value;
  }, error => {
    // 迟到失败也属于旧调用者，不能触发新账号的复制链接或提示兜底。
    if (canConsume() && !error.discarded && options.fail) options.fail(error);
  }).finally(() => { if (canConsume() && options.complete) options.complete(); });
  // 一个调用者退出只停止自身消费；不能取消其它页面共用的底层下载。
  return { abort() { cancelled = true; }, promise };
}
module.exports = { fetch, downloadFile };
