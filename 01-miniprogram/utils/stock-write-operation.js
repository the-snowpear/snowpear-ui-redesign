'use strict';
const identity = require('./identity');
const auth = require('./auth');
const ACTIONS = ['SaveStockIn', 'SaveStockOut', 'EditStock'];
function clone(value) { return JSON.parse(JSON.stringify(value)); }
function scopeKey() {
  const scope = identity.getCacheContext();
  if (!scope.ownerKey || !scope.envKey) throw new Error('请先确认登录状态后操作');
  return scope.envKey + ':' + scope.ownerKey;
}
function requireContext(context, key) {
  if (!context || !auth.isCurrentSession(context) || key !== scopeKey())
    throw Object.assign(new Error('账号或环境已变化，请重新确认库存操作'), { discarded: true });
}
function prepare(action, payload, context) {
  context = context || auth.captureSessionContext();
  const key = scopeKey();
  requireContext(context, key);
  if (ACTIONS.indexOf(action) < 0) throw new Error('不支持的库存操作');
  const snapshot = clone(payload || {});
  delete snapshot.sessionId;
  delete snapshot.SessionId;
  delete snapshot.operationId;
  delete snapshot.OperationId;
  return { key, action, payload: snapshot, context, sent: false };
}
async function send(operation, request) {
  requireContext(operation.context, operation.key);
  // 与旧页一样每次明确提交只发一次。无持久回执时不恢复重放，也不承诺超时重试去重。
  if (operation.sent) throw new Error('本次操作已提交，请先查询库存及操作履历核对结果');
  operation.sent = true;
  try {
    const result = await request('/api/PartManagement/' + operation.action, clone(operation.payload), '提交结果未确认，请先查询库存及操作履历，避免重复提交');
    requireContext(operation.context, operation.key);
    if (!result || result.success !== true) throw new Error('提交结果未确认，请先查询库存及操作履历');
    return result;
  } catch (error) {
    requireContext(operation.context, operation.key);
    if (!(error && error.result) || error.result.resultType === 'request_failed')
      error.message = '提交结果未确认，请先查询库存及操作履历，避免重复提交';
    throw error;
  }
}
module.exports = { prepare, send };
