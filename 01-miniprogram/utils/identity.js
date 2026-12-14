// 账号 / 权限的权威读取门面（计划 §8.2）。
//
// 唯一权威来源：**服务器确认的 employeeLogin + 环境**。
// 禁止从姓名、昵称或旧 login storage 兜底判定 owner（§4.7）。
// 本模块不 require auth，避免 auth → identity → auth 成环。

const env = require('./env');
const cache = require('./cache/index');
const storage = require('./cache/storage');
let confirmedOwner = '';
let mirrorSnapshot = {};

const OWNER_KEY = 'employeeLogin';

// 由服务器确认的身份派生的展示 / 权限镜像。它们不是权威来源，只允许由本门面派生写入。
const IDENTITY_MIRROR_KEYS = [
  'isEmployeeBound',
  'name',
  'department',
  'myarea',
  'area',
  'country',
  'drawerScope',
  'Authority'
];

function normalizeString(value) {
  return String(value || '').trim();
}

/** 当前账号的唯一权威标识；未确认时返回 ''。 */
function getOwnerKey() {
  return confirmedOwner;
}

function confirmOwner(owner) {
  const nextOwner = normalizeString(owner);
  if (nextOwner !== confirmedOwner) mirrorSnapshot = {};
  confirmedOwner = nextOwner;
  if (confirmedOwner) storage.write(OWNER_KEY, confirmedOwner);
  else storage.remove(OWNER_KEY);
  return confirmedOwner;
}

function getAuthority() {
  const result = cache.peek('authorization', {});
  return result.status === 'fresh' ? normalizeString(result.value.authority) : '';
}

function acceptAuthorization(value, token, fetchedAt) {
  if (token && !cache.isCurrent(token)) return false;
  if (!confirmedOwner) return false;
  // 已由 authorization loader 提交的结果只派生镜像，读取不续期。
  if (!token || token.namespace !== 'authorization') {
    const current = cache.peek('authorization', {});
    if (current.status === 'fresh' && Number.isFinite(fetchedAt) && current.fetchedAt > fetchedAt) return false;
    // 看板的新授权结果同时撤销独立权限请求；旧看板命中不能回滚更晚的授权。
    const written = cache.set('authorization', {}, value, { fetchedAt, force: true });
    if (written.status === 'rejected') return false;
  }
  writeIdentityMirror({ Authority: normalizeString(value.authority) });
  return true;
}

function isConfirmed() {
  return !!getOwnerKey();
}

function getEnvKey() {
  return env.buildEnvKey();
}

/** 当前环境 + 账号摘要，供缓存层 setContext 使用；不含 sessionId。 */
function getCacheContext() {
  return {
    envKey: getEnvKey(),
    ownerKey: getOwnerKey()
  };
}

function readIdentityMirror() {
  // 老镜像没有 owner，不能在确认新账号后把残留标量认领为新账号的数据。
  return confirmedOwner ? { ...mirrorSnapshot } : {};
}

function getDisplayName() {
  if (!confirmedOwner) return '';
  const profile = cache.peek('profile', {});
  const authorization = cache.peek('authorization', {});
  return normalizeString((profile.status === 'fresh' && (profile.value.name || profile.value.nickName)) ||
    (authorization.status === 'fresh' && authorization.value.name) || mirrorSnapshot.name);
}

/**
 * 派生写入身份镜像。只在服务器确认身份后调用。
 */
function writeIdentityMirror(patch = {}) {
  if (!confirmedOwner) return {};
  const applied = {};
  IDENTITY_MIRROR_KEYS.forEach(key => {
    if (!Object.prototype.hasOwnProperty.call(patch, key)) return;
    mirrorSnapshot[key] = patch[key];
    // 镜像写失败仍保留当前账号的运行时值；失败计数由 Storage 适配器记录。
    storage.write(key, patch[key]);
    applied[key] = patch[key];
  });
  return applied;
}

/** 清理全部身份镜像与权威 owner。 */
function clearIdentityMirror() {
  confirmedOwner = '';
  mirrorSnapshot = {};
  let removed = 0;
  [OWNER_KEY].concat(IDENTITY_MIRROR_KEYS).forEach(key => {
    if (storage.remove(key).ok) removed += 1;
  });
  return removed;
}

module.exports = {
  OWNER_KEY,
  IDENTITY_MIRROR_KEYS,
  getOwnerKey,
  confirmOwner,
  getAuthority,
  getDisplayName,
  acceptAuthorization,
  isConfirmed,
  getEnvKey,
  getCacheContext,
  readIdentityMirror,
  writeIdentityMirror,
  clearIdentityMirror
};
