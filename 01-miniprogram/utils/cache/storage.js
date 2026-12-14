// 安全存储读写。职责边界：只做读写、结果分类、字节估算、迁移辅助；
// 不了解头像 URL、权限、业务状态（见计划 §8.3）。

const RECORD_PREFIX = 'cacheSystem:record:';
const INDEX_PREFIX = 'cacheSystem:index:';
const failures = { read: 0, write: 0, remove: 0, enumerate: 0 };

function getWx() {
  return typeof wx !== 'undefined' ? wx : null;
}

// 凭据、旧键和配置沿用原始值格式；派生缓存仍用 read 的结构校验。
function readValue(key, fallback = '') {
  const wxApi = getWx();
  try {
    const value = wxApi && wxApi.getStorageSync(key);
    return value === undefined || value === null || value === '' ? fallback : value;
  } catch (_) { failures.read += 1; return fallback; }
}

/**
 * 读取一条持久记录。
 * 必须区分三种结果，**缺失不能被当成“有默认字段的有效缓存”**：
 *   { status: 'missing' }  键不存在
 *   { status: 'invalid', raw }  存在但不是合法 JSON 对象（结构无效）
 *   { status: 'ok', value }     合法对象
 */
function read(key) {
  const wxApi = getWx();
  if (!wxApi || typeof wxApi.getStorageSync !== 'function' || !key) {
    return { status: 'missing' };
  }

  let raw;
  try {
    raw = wxApi.getStorageSync(key);
  } catch (error) {
    failures.read += 1;
    return { status: 'invalid', error, reason: 'read_failed' };
  }

  // 真实 wx 对不存在的键返回 ''；对损坏内容可能返回原始字符串。
  if (raw === '' || raw === null || raw === undefined) {
    return { status: 'missing' };
  }
  if (typeof raw !== 'object' || Array.isArray(raw)) {
    return { status: 'invalid', raw, reason: 'not_object' };
  }
  return { status: 'ok', value: raw };
}

/**
 * 写入一条持久记录。返回 { ok, error, quota }；不抛出，由调用方决定降级策略。
 */
function write(key, value) {
  const wxApi = getWx();
  if (!wxApi || typeof wxApi.setStorageSync !== 'function' || !key) {
    return { ok: false, reason: 'unavailable' };
  }

  try {
    wxApi.setStorageSync(key, value);
    return { ok: true };
  } catch (error) {
    failures.write += 1;
    const message = String((error && (error.errMsg || error.message)) || '');
    const quota = /exceed|quota|storage max size/i.test(message);
    return { ok: false, error, quota, reason: quota ? 'quota' : 'write_failed' };
  }
}

function remove(key) {
  const wxApi = getWx();
  if (!wxApi || typeof wxApi.removeStorageSync !== 'function' || !key) {
    return { ok: false, reason: 'unavailable' };
  }

  try {
    wxApi.removeStorageSync(key);
    return { ok: true };
  } catch (error) {
    failures.remove += 1;
    return { ok: false, error, reason: 'remove_failed' };
  }
}

/**
 * 可控的字节估算（不是精确 UTF-8 长度，用于预算判定）。
 */
function estimateBytes(value) {
  if (value === null || value === undefined) {
    return 0;
  }
  if (typeof value === 'number' || typeof value === 'boolean') {
    return 8;
  }
  if (typeof value === 'string') {
    return value.length * 2;
  }
  if (Array.isArray(value)) {
    return value.reduce((sum, item) => sum + estimateBytes(item), 2);
  }
  if (typeof value === 'object') {
    return Object.keys(value).reduce((sum, key) => sum + key.length * 2 + estimateBytes(value[key]), 2);
  }
  return 8;
}

function listKeys(prefix) {
  const wxApi = getWx();
  if (!wxApi || typeof wxApi.getStorageInfoSync !== 'function') {
    return [];
  }
  try {
    const info = wxApi.getStorageInfoSync() || {};
    const keys = Array.isArray(info.keys) ? info.keys : [];
    return prefix ? keys.filter(key => String(key).indexOf(prefix) === 0) : keys;
  } catch (error) {
    failures.enumerate += 1;
    return [];
  }
}

/**
 * 迁移辅助：先写新位置，成功后再删旧位置。
 * 迁移标志禁止先于数据保存写成成功；中途退出后再次执行必须得到相同结果（幂等）。
 */
function migrateKey(fromKey, toKey, transform) {
  const source = read(fromKey);
  if (source.status !== 'ok') {
    return { status: source.status, migrated: false };
  }

  let next;
  try {
    next = transform ? transform(source.value) : source.value;
  } catch (error) {
    return { status: 'invalid', migrated: false, error };
  }

  const written = write(toKey, next);
  if (!written.ok) {
    // 写失败时禁止删除旧键：那是唯一有效映射。
    return { status: 'write_failed', migrated: false, error: written.error };
  }

  remove(fromKey);
  return { status: 'migrated', migrated: true, value: next };
}

module.exports = {
  stats: () => ({ failures: { ...failures } }),
  RECORD_PREFIX,
  INDEX_PREFIX,
  read,
  readValue,
  write,
  remove,
  estimateBytes,
  listKeys,
  migrateKey
};
