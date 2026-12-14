// 唯一 JSON 缓存协调层。身份由 auth 注入，不反向依赖业务模块。
const env = require('../env');
const keys = require('./keys');
const storage = require('./storage');
const policies = require('./policies');
const PREFIX = storage.RECORD_PREFIX;
const LEGACY_REFRESH_KEYS = {
  maintainBrowseShouldRefresh: 'maintenance-list',
  announcementNeedsRefresh: 'announcements',
  chargesBrowseNeedsRefresh: 'charges-list',
  blackboardPendingShouldRefresh: 'pending-arrangements'
};
let context = { envKey: '', ownerKey: '', sessionGeneration: 0 };
let contextGeneration = 0;
let environmentGeneration = 0;
let nextResourceId = 0;
const scopeGenerations = { account: 0, device: 0 };
const memory = new Map();
const resources = new Map();
const resourceIds = new Map();
const inflight = new Map();
const blockedReads = new Set();
const tagVersions = new Map();
const counters = new Map();

function policyOf(namespace) {
  const policy = policies.get(namespace);
  if (!policy) throw new Error(`未登记的缓存 namespace: ${namespace}`);
  return policy;
}
function count(namespace, field) {
  if (!counters.has(namespace)) counters.set(namespace, {});
  const counter = counters.get(namespace);
  counter[field] = (counter[field] || 0) + 1;
}
function clone(value) { return value === undefined ? undefined : JSON.parse(JSON.stringify(value)); }
function ready(policy) { return policy.scope !== 'account' || !!context.ownerKey; }
function buildKey(namespace, params) {
  const policy = policyOf(namespace);
  return keys.buildCacheKey(namespace, params, {
    envKey: context.envKey, ownerKey: policy.scope === 'account' ? context.ownerKey : '', schemaVersion: policy.version
  });
}
function resource(namespace, key) {
  if (!resources.has(key)) {
    const state = { id: ++nextResourceId, key, namespace, revision: 0 };
    resources.set(key, state);
    resourceIds.set(state.id, state);
  }
  return resources.get(key);
}
function getTagVersion(tag) { return tagVersions.get(tag) || 0; }
function hasTagChanged(tag, version) { return getTagVersion(tag) !== Number(version || 0); }
function tagsFor(policy) {
  const snapshot = {};
  (policy.tags || []).forEach(tag => { snapshot[tag] = getTagVersion(tag); });
  return snapshot;
}
function captureContext() { return { contextGeneration, environmentGeneration }; }
function capture(namespace, params) {
  const policy = policyOf(namespace);
  const state = resource(namespace, buildKey(namespace, params));
  return {
    namespace, resourceId: state.id, revision: state.revision,
    contextGeneration, environmentGeneration,
    scopeGeneration: scopeGenerations[policy.scope], tagVersions: tagsFor(policy)
  };
}
function isCurrent(token) {
  if (!token || token.environmentGeneration !== environmentGeneration) return false;
  if (!token.namespace) return token.contextGeneration === contextGeneration;
  const policy = policies.get(token.namespace);
  const state = resourceIds.get(token.resourceId);
  return !!(policy && ready(policy) && state && state.namespace === token.namespace &&
    state.revision === token.revision && token.scopeGeneration === scopeGenerations[policy.scope] &&
    (policy.scope !== 'account' || token.contextGeneration === contextGeneration) &&
    Object.keys(token.tagVersions || {}).every(tag => !hasTagChanged(tag, token.tagVersions[tag])));
}
function empty(namespace, status = 'miss', source = 'memory') {
  return { namespace, status, value: undefined, fetchedAt: 0, freshUntil: 0, expiresAt: 0, source, persisted: false, token: null };
}
function result(record, source, status = 'fresh') {
  return {
    namespace: record.namespace, status, value: clone(record.value),
    fetchedAt: record.fetchedAt, freshUntil: record.freshUntil, expiresAt: record.expiresAt,
    source, persisted: record.persisted === true, token: capture(record.namespace, record.params)
  };
}
function validate(policy, value) {
  if (value === undefined || value === null || (value && value.success === false)) return { ok: false, reason: 'empty_or_failure' };
  try {
    // 拷贝同时拒绝 Promise、循环对象；不共享调用方的可变引用。
    if (typeof value.then === 'function') return { ok: false, reason: 'promise' };
    const copied = clone(value);
    return policy.validate ? policy.validate(copied) : { ok: true, value: copied };
  } catch (_) { return { ok: false, reason: 'invalid_json' }; }
}
function validRecord(record, namespace, key) {
  const policy = policyOf(namespace);
  const now = Date.now();
  return !!(record && !record.invalidated && record.namespace === namespace && record.key === key &&
    record.schemaVersion === policy.version && record.envKey === context.envKey &&
    record.ownerKey === (policy.scope === 'account' ? context.ownerKey : '') &&
    Number.isFinite(record.fetchedAt) && record.fetchedAt > 0 && record.fetchedAt <= now &&
    Number.isFinite(record.freshUntil) && Number.isFinite(record.expiresAt) &&
    record.freshUntil === record.fetchedAt + policy.freshMs &&
    record.expiresAt === record.fetchedAt + policy.retainMs &&
    validate(policy, record.value).ok && buildKey(namespace, record.params) === key);
}
function deleteRecord(key) {
  memory.delete(key);
  blockedReads.add(key);
  const removed = storage.remove(PREFIX + key);
  // 删除失败可用墓碑覆盖；两者均失败时仍保证当前运行不复活旧条目。
  return removed.ok || storage.write(PREFIX + key, { invalidated: true }).ok;
}
function readRecord(namespace, key) {
  const policy = policyOf(namespace);
  if (memory.has(key)) return { record: memory.get(key), source: 'memory' };
  if (blockedReads.has(key) || policy.storage !== 'persistent') return null;
  const stored = storage.read(PREFIX + key);
  if (stored.status !== 'ok') return null;
  if (!validRecord(stored.value, namespace, key)) { deleteRecord(key); return null; }
  const record = clone(stored.value);
  record.persisted = true;
  memory.set(key, record);
  return { record, source: 'storage' };
}
function persist(record) {
  if (policyOf(record.namespace).storage !== 'persistent') return false;
  const written = storage.write(PREFIX + record.key, { ...record, persisted: true });
  record.persisted = written.ok;
  if (!written.ok) count(record.namespace, written.quota ? 'quotaFailures' : 'writeFailures');
  return written.ok;
}
function allStoredRecords() {
  return storage.listKeys(PREFIX).map(key => ({ storageKey: key, stored: storage.read(key) }))
    .filter(item => item.stored.status === 'ok').map(item => ({ ...item.stored.value, storageKey: item.storageKey }));
}
function bump(namespace, key) { resource(namespace, key).revision += 1; }
function enforceBudget() {
  const ordered = [...memory.values()].sort((a, b) => a.lastAccessed - b.lastAccessed);
  const groups = new Map();
  ordered.forEach(record => {
    const groupKey = record.namespace + '|' + record.envKey + '|' + record.ownerKey;
    if (!groups.has(groupKey)) groups.set(groupKey, []);
    groups.get(groupKey).push(record);
  });
  groups.forEach(records => {
    const policy = policyOf(records[0].namespace);
    if (policy.groupParams) {
      const queries = new Map();
      records.forEach(record => {
        const key = keys.stableStringify(policy.groupParams(record.params));
        if (!queries.has(key)) queries.set(key, []);
        queries.get(key).push(record);
      });
      const orderedQueries = [...queries.values()].sort((a, b) => a[a.length - 1].lastAccessed - b[b.length - 1].lastAccessed);
      while (orderedQueries.length > policy.maxGroups) orderedQueries.shift().forEach(record => deleteRecord(record.key));
      orderedQueries.forEach(pages => {
        while (pages.length > policy.maxEntriesPerGroup) deleteRecord(pages.shift().key);
      });
      records = records.filter(record => memory.has(record.key));
    }
    let rows = records.reduce((n, r) => n + (Array.isArray(r.value.list) ? r.value.list.length : 0), 0);
    while (records.length > policy.maxEntries || (policy.maxRows && rows > policy.maxRows)) {
      const removed = records.shift();
      rows -= Array.isArray(removed.value.list) ? removed.value.list.length : 0;
      deleteRecord(removed.key);
    }
  });
  let bytes = [...memory.values()].reduce((sum, r) => sum + r.size, 0);
  ordered.forEach(record => {
    if (bytes <= policies.JSON_TOTAL_BUDGET_BYTES || !memory.has(record.key)) return;
    deleteRecord(record.key);
    bytes -= record.size;
  });
}
function setContext(next = {}) {
  const nextContext = {
    envKey: typeof next.envKey === 'string' ? next.envKey : env.buildEnvKey(),
    ownerKey: typeof next.ownerKey === 'string' ? next.ownerKey : context.ownerKey,
    sessionGeneration: Number.isFinite(next.sessionGeneration) ? next.sessionGeneration : context.sessionGeneration
  };
  const envChanged = nextContext.envKey !== context.envKey;
  const ownerChanged = nextContext.ownerKey !== context.ownerKey;
  if (envChanged || ownerChanged || nextContext.sessionGeneration !== context.sessionGeneration || next.forceGeneration) contextGeneration += 1;
  if (envChanged) environmentGeneration += 1;
  context = nextContext;
  if (envChanged || ownerChanged) {
    // 切上下文才扫描持久目录；普通命中不枚举 Storage。未确认身份时不销毁待验证的同环境资料。
    allStoredRecords().forEach(record => {
      const policy = policies.get(record.namespace);
      if (!policy) return;
      if (record.envKey !== context.envKey || (context.ownerKey && policy.scope === 'account' && record.ownerKey !== context.ownerKey)) deleteRecord(record.key);
    });
    [...memory.values()].forEach(record => {
      const policy = policyOf(record.namespace);
      if (record.envKey !== context.envKey || (policy.scope === 'account' && record.ownerKey !== context.ownerKey)) memory.delete(record.key);
    });
  }
  return getContext();
}
function getContext() { return { ...context, contextGeneration, environmentGeneration }; }
function peek(namespace, params, options = {}) {
  const policy = policyOf(namespace);
  if (!ready(policy)) return empty(namespace);
  const found = readRecord(namespace, buildKey(namespace, params));
  if (found) {
    const record = found.record;
    const now = Date.now();
    if (record.fetchedAt <= now && (policy.state || record.freshUntil > now)) {
      record.lastAccessed = now;
      count(namespace, 'hits');
      return result(record, found.source);
    }
    if (record.fetchedAt <= now && record.expiresAt > now && (policy.allowStale || options.allowExpired)) return result(record, found.source, 'stale');
  }
  count(namespace, 'misses');
  return empty(namespace);
}
function makeRecord(namespace, params, value, options = {}) {
  const policy = policyOf(namespace);
  const now = Date.now();
  const fetchedAt = Number.isFinite(options.fetchedAt) ? options.fetchedAt : now;
  return {
    namespace, key: buildKey(namespace, params), params: clone(params === undefined ? null : params),
    schemaVersion: policy.version, envKey: context.envKey,
    ownerKey: policy.scope === 'account' ? context.ownerKey : '', value,
    fetchedAt, freshUntil: fetchedAt + policy.freshMs, expiresAt: fetchedAt + policy.retainMs,
    lastAccessed: now, size: storage.estimateBytes(value), persisted: false
  };
}
function storeRecord(record) {
  const policy = policyOf(record.namespace);
  // 超大合法响应照常返回，预算只决定是否保留，不截断业务内容。
  if (record.size > policies.JSON_RECORD_BUDGET_BYTES || policy.noReuse) { deleteRecord(record.key); return; }
  blockedReads.delete(record.key);
  memory.set(record.key, record);
  persist(record);
  enforceBudget();
  count(record.namespace, 'writes');
}
function set(namespace, params, value, options = {}) {
  const policy = policyOf(namespace);
  const key = buildKey(namespace, params);
  const expected = options.token && resourceIds.get(options.token.resourceId);
  if (!ready(policy) || (options.token && (!isCurrent(options.token) || !expected || expected.key !== key))) return { status: 'rejected', reason: 'context', persisted: false, token: null };
  const checked = validate(policy, value);
  if (!checked.ok) return { status: 'rejected', reason: checked.reason, persisted: false, token: null };
  if (options.fetchedAt !== undefined && (!Number.isFinite(options.fetchedAt) || options.fetchedAt <= 0 || options.fetchedAt > Date.now())) {
    return { status: 'rejected', reason: 'timestamp', persisted: false, token: null };
  }
  if (options.force) bump(namespace, key);
  const record = makeRecord(namespace, params, checked.value, options);
  storeRecord(record);
  return { status: policy.storage === 'persistent' && !record.persisted ? 'degraded' : 'ok', persisted: record.persisted, token: capture(namespace, params) };
}
function getOrLoad(namespace, params, loader, options = {}) {
  const policy = policyOf(namespace);
  if (!ready(policy)) return Promise.resolve(empty(namespace));
  if (typeof loader !== 'function') return Promise.reject(new Error('getOrLoad 需要 loader'));
  if (!options.force) {
    const hit = peek(namespace, params);
    if (hit.status === 'fresh') return Promise.resolve(hit);
  }
  const key = buildKey(namespace, params);
  if (options.force) bump(namespace, key);
  const existing = inflight.get(key);
  if (existing && isCurrent(existing.token)) { count(namespace, 'deduped'); return existing.promise; }
  const task = { token: capture(namespace, params) };
  let loaded;
  try { loaded = loader({ namespace, params, token: task.token }); } catch (error) { loaded = Promise.reject(error); }
  task.promise = Promise.resolve(loaded).then(value => {
    if (!isCurrent(task.token)) { count(namespace, 'discarded'); return empty(namespace, 'discarded', 'network'); }
    const checked = validate(policy, value);
    if (!checked.ok) {
      invalidate(namespace, params);
      count(namespace, 'rejected');
      return { ...empty(namespace, 'rejected', 'network'), reason: checked.reason };
    }
    const record = makeRecord(namespace, params, checked.value);
    storeRecord(record);
    return result(record, 'network');
  }, error => {
    // 旧账号错误不能进入当前账号的鉴权/提示流程。
    if (!isCurrent(task.token)) return empty(namespace, 'discarded', 'network');
    if (error && (error.result?.success === false || [401, 403].includes(error.statusCode) ||
      ['AUTH_EXPIRED', 'FORBIDDEN'].includes(error.code))) {
      // 明确的服务器拒绝会撤销原记录；网络故障不能被伪装成这类授权结果。
      invalidate(namespace, params);
    }
    throw error;
  }).finally(() => { if (inflight.get(key) === task) inflight.delete(key); });
  inflight.set(key, task);
  return task.promise;
}
function invalidate(namespace, params) {
  const key = buildKey(namespace, params);
  bump(namespace, key);
  return { persisted: deleteRecord(key) };
}
function invalidateTags(tags) {
  const list = (Array.isArray(tags) ? tags : [tags]).filter(Boolean);
  list.forEach(tag => tagVersions.set(tag, getTagVersion(tag) + 1));
  const affected = record => {
    const policy = policies.get(record.namespace);
    return policy && (policy.tags || []).some(tag => list.includes(tag)) && record.envKey === context.envKey &&
      (policy.scope !== 'account' || record.ownerKey === context.ownerKey);
  };
  [...memory.values(), ...allStoredRecords()].filter(affected).forEach(record => deleteRecord(record.key));
  return list;
}
function clearScope(scope) {
  scopeGenerations[scope] = (scopeGenerations[scope] || 0) + 1;
  let removed = 0;
  [...memory.values(), ...allStoredRecords()].forEach(record => {
    const policy = policies.get(record.namespace);
    if (policy && policy.scope === scope) { deleteRecord(record.key); removed += 1; }
  });
  return removed;
}
function flush() {
  let written = 0;
  blockedReads.forEach(key => { if (storage.remove(PREFIX + key).ok) blockedReads.delete(key); });
  memory.forEach(record => { if (!record.persisted && policyOf(record.namespace).storage === 'persistent' && persist(record)) written += 1; });
  return { written };
}
function maintenance() {
  allStoredRecords().forEach(record => {
    const policy = policies.get(record.namespace);
    if (!policy || record.invalidated) return;
    if (!validRecord(record, record.namespace, record.key) || (!policy.state && record.expiresAt <= Date.now())) deleteRecord(record.key);
    else if (!memory.has(record.key) && !blockedReads.has(record.key)) memory.set(record.key, { ...record, persisted: true });
  });
  memory.forEach(record => { if (!policyOf(record.namespace).state && record.expiresAt <= Date.now()) deleteRecord(record.key); });
  enforceBudget();
  // 无数据和任务的资源退出索引，旧 token 随之失效；ID 单调分配避免旧 token 碰撞。
  resources.forEach((state, key) => {
    if (!memory.has(key) && !inflight.has(key)) { resources.delete(key); resourceIds.delete(state.id); }
  });
  return flush();
}
function stats() {
  const namespaces = {};
  counters.forEach((value, key) => { namespaces[key] = { ...value }; });
  return { context: { hasEnv: !!context.envKey, hasOwner: !!context.ownerKey, contextGeneration }, namespaces,
    storage: storage.stats(), inflightKeys: inflight.size, memoryEntries: memory.size };
}
function consumeLegacyRefreshKeys() {
  const changed = [];
  Object.keys(LEGACY_REFRESH_KEYS).forEach(key => {
    if (!storage.readValue(key)) return;
    const tag = LEGACY_REFRESH_KEYS[key];
    invalidateTags([tag]);
    storage.remove(key);
    changed.push(tag);
  });
  return changed;
}
module.exports = {
  LEGACY_REFRESH_KEYS, initialize: setContext, setContext, getContext,
  capture, captureContext, isCurrent, peek, getOrLoad, set, invalidate, invalidateTags,
  getTagVersion, hasTagChanged, clearScope, flush, maintenance, stats, consumeLegacyRefreshKeys
};
