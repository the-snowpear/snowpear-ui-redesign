// 个人资料领域适配：仅保存后端原始资料；展示头像与授权分别由 avatar/identity 处理。
const cache = require('./cache/index');
const storage = require('./cache/storage');
const policies = require('./cache/policies');
const identity = require('./identity');
const PROFILE_CACHE_TTL = policies.get('profile').freshMs;
const LEGACY_KEYS = ['serverUserInfo', 'serverUserProfileCache', 'serverUserProfileMeta', 'serverUserProfile'];

function getCachedProfilePayload() {
  const result = cache.peek('profile', {});
  return result.status === 'fresh' ? result.value : null;
}
function getServerUserInfo() { return getProfileSummary(); }
function getProfileSummary() {
  if (!identity.isConfirmed()) return {};
  const payload = getCachedProfilePayload() || {};
  const authorization = cache.peek('authorization', {});
  const scope = authorization.status === 'fresh' ? authorization.value : {};
  return {
    ...payload, nickName: payload.name || payload.nickName || scope.name || '',
    avatarUrl: payload.avatarUrl || payload.photoFile || '', photoFile: payload.photoFile || '',
    department: payload.department || scope.department || '', myArea: scope.myArea || '',
    role: scope.authority || '', country: scope.country || '', drawerScope: scope.drawerScope || ''
  };
}
function setCachedProfilePayload(payload, options = {}) {
  const committed = cache.set('profile', {}, payload, options);
  return committed.status === 'rejected' ? null : getCachedProfilePayload();
}
function patchCachedProfilePayload(patch, options = {}) {
  const current = cache.peek('profile', {});
  if (current.status !== 'fresh') return null;
  // 局部补丁保留完整资料抓取时间，避免头像变更替旧资料续期。
  return setCachedProfilePayload({ ...current.value, ...patch }, { ...options, token: options.token || current.token, fetchedAt: current.fetchedAt });
}
function mergeServerUserInfo(patch, options = {}) { return patchCachedProfilePayload(patch, options) || {}; }
function markProfileDirty() { cache.invalidateTags(['profile']); }
function getProfileMeta() {
  const value = cache.peek('profile', {});
  return { lastSyncedAt: value.fetchedAt, dirty: value.status !== 'fresh' };
}
function shouldRefreshProfile(options = {}) { return !!options.force || cache.peek('profile', {}).status !== 'fresh'; }
function syncAvatarToCache(avatarUrl, extraPatch = {}, token) {
  if (token && !cache.isCurrent(token)) return false;
  const current = cache.peek('profile', {});
  cache.invalidateTags(['profile']);
  if (current.status !== 'fresh') return false;
  const raw = String(extraPatch.photoFile || '').trim();
  // 原始 PhotoFile 缺失时保留未知，不从本地路径/缩略图反推。
  const patch = { ...extraPatch, avatarUrl: raw || avatarUrl || '', photoFile: raw || '' };
  cache.set('profile', {}, { ...current.value, ...patch }, { fetchedAt: current.fetchedAt });
  return true;
}
async function runProfileRefresh(taskFactory, options = {}) {
  const result = await cache.getOrLoad('profile', {}, async () => {
    const response = await taskFactory();
    if (!response || !response.success || !response.data) {
      const error = new Error((response && response.msg) || '获取资料失败');
      error.result = response || {};
      throw error;
    }
    const payload = response.data;
    if (payload.login && String(payload.login).trim() !== identity.getOwnerKey()) throw new Error('资料账号不一致');
    return payload;
  }, options);
  if (result.status !== 'fresh') return { success: false, resultType: result.status, token: result.token };
  return { success: true, data: result.value, token: result.token };
}
function clearServerUserCache() {
  cache.invalidateTags(['profile']);
  LEGACY_KEYS.forEach(key => storage.remove(key));
}
module.exports = {
  PROFILE_CACHE_TTL, getServerUserInfo, getCachedProfilePayload, getProfileSummary, getProfileMeta,
  mergeServerUserInfo, markProfileDirty, setCachedProfilePayload, patchCachedProfilePayload,
  syncAvatarToCache, shouldRefreshProfile, runProfileRefresh, clearServerUserCache
};
