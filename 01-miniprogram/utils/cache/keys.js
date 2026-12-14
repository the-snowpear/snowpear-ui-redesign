// 稳定 key 编码。逻辑 key = namespace + schemaVersion + envKey + ownerKey + normalizedParams。
//
// 规则（见计划 §4.7）：
// - 对象字段稳定排序；数组顺序保留；
// - null / 空串 / 0 / false 按接口契约区分，**禁止**统一 lowerCase 或 trim 业务参数；
// - 筛选 key 与发往接口的规范对象必须由同一个函数产生（由调用方保证传入同一对象）；
// - 禁止把 sessionId 或任何私有字符串放进 key。

const env = require('../env');

/**
 * 确定性序列化：对象键排序，数组保序，保留 null / '' / 0 / false 的区别。
 */
function stableStringify(value) {
  if (value === null || value === undefined) {
    return 'null';
  }

  const type = typeof value;
  if (type === 'number') {
    return Number.isFinite(value) ? String(value) : 'null';
  }
  if (type === 'boolean') {
    return value ? 'true' : 'false';
  }
  if (type === 'string') {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return `[${value.map(stableStringify).join(',')}]`;
  }
  if (type === 'object') {
    const keys = Object.keys(value).filter(key => value[key] !== undefined).sort();
    return `{${keys.map(key => `${JSON.stringify(key)}:${stableStringify(value[key])}`).join(',')}}`;
  }

  return JSON.stringify(String(value));
}

/**
 * 构建逻辑缓存 key。context 至少提供 envKey / ownerKey，可选 schemaVersion。
 */
function buildCacheKey(namespace, params, context = {}) {
  const version = Number(context.schemaVersion) || 1;
  const envKey = String(context.envKey || '');
  const ownerKey = String(context.ownerKey || '');
  const normalized = stableStringify(params === undefined ? null : params);

  return [
    String(namespace || ''),
    `v${version}`,
    `env:${envKey}`,
    `owner:${ownerKey}`,
    `p:${normalized}`
  ].join('|');
}

/**
 * 文件 key = 规范化后的原始远程 URL + 版本 / scope。
 * 禁止把 wxfile://、http://usr/... 、/usr/... 当远程 key（由调用方先用 isRemoteIcon 过滤）。
 */
function buildFileKey(url, scope = 'device') {
  return `file|${String(scope || 'device')}|${String(url || '').trim()}`;
}

function buildEnvKey(baseUrl) {
  return env.buildEnvKey(baseUrl);
}

module.exports = {
  stableStringify,
  buildCacheKey,
  buildFileKey,
  buildEnvKey
};
