const auth = require('./auth');
// 页面短期选项/详情共用协调器；页面仍负责当前弹层与选择版本。
const cache = require('./cache/index');
function discarded() {
  const error = new Error('页面上下文已失效');
  error.discarded = true;
  return error;
}
async function load(endpoint, params, loader, options = {}) {
  const session = await auth.checkSession();
  if (session.status === 'discarded' || !auth.isCurrentSession(session.context)) throw discarded();
  if (session.status !== 'authenticated') {
    if (session.status === 'unauthenticated') auth.handleUnauthorized({ message: session.msg, context: session.context });
    // 临时网络失败需要进入调用方的重试分支，不能冒充“旧请求被丢弃”。
    const error = new Error(session.msg || '暂时无法检测登录状态，请重试');
    error.result = session;
    throw error;
  }
  const result = await cache.getOrLoad('page.options', { endpoint, params }, async () => {
    const value = await loader();
    if (value && value.success === false) {
      const error = new Error(value.msg || value.message || '加载失败');
      error.result = value;
      throw error;
    }
    return value;
  }, options);
  if (result.status !== 'fresh' || !cache.isCurrent(result.token)) throw discarded();
  return result;
}
module.exports = { load, isCurrent: cache.isCurrent };
