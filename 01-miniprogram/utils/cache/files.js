const storage = require('./storage');
const cacheContext = require('./index');
const imagePolicy = require('./policies').get('image.small');
const avatarPolicy = require('./policies').get('image.avatar');
/**
 * 本地图标/头像缓存 v2
 * - 元数据键：localIconCache:v2（启动时从 v1 平滑迁移）
 * - 上限：30MB / 180 项 / 30 天
 * - 单文件：默认 ≤2MB；头像缩略图 ≤256KB
 * - 低频维护：首次使用 + 每 6 小时扫描过期 / LRU / 孤儿文件
 */
const CACHE_STORAGE_KEY_V1 = 'localIconCache:v1';
const CACHE_STORAGE_KEY = 'localIconCache:v2';
const CACHE_META_STORAGE_KEY = 'localIconCacheMeta:v2';
const CACHE_DIR_NAME = 'local-icon-cache';

const MAX_CACHE_ITEMS = imagePolicy.maxEntries;
const MAX_CACHE_BYTES = imagePolicy.maxBytes;
const MAX_AGE_MS = imagePolicy.freshMs;
const SCAN_INTERVAL_MS = 6 * 60 * 60 * 1000;
const MAX_FILE_BYTES_DEFAULT = imagePolicy.maxFileBytes;
const MAX_FILE_BYTES_AVATAR = avatarPolicy.maxFileBytes;
const DEFAULT_EXT = 'png';
const IMAGE_EXT_RE = /\.(png|jpg|jpeg|gif|webp|svg)(?:[?#].*)?$/i;
const AVATAR_THUMB_URL_RE = /\/api\/UserInfo\/GetAvatarThumbnail(?:\?|$)/i;

const inflightTasks = {};
let maintenanceInFlight = false;
let lastMaintenanceAt = 0;
let migratedFromV1 = false;
let memoryIndex = null;
let memoryMeta = null;
let indexPersisted = true;
let flushTimer = null;
let fileGeneration = 0;
let nextTask = 0;
const urlGenerations = new Map();
const activePaths = new Set();
function generation(url) { return urlGenerations.get(url) || 0; }
function flush() {
  if (flushTimer) { clearTimeout(flushTimer); flushTimer = null; }
  if (memoryIndex && !indexPersisted) writeCache(memoryIndex);
}
function scheduleFlush() {
  indexPersisted = false;
  if (!flushTimer) flushTimer = setTimeout(flush, 1000);
}

function getWx() {
  return typeof wx !== 'undefined' ? wx : null;
}

function getFs() {
  const wxApi = getWx();
  if (!wxApi || typeof wxApi.getFileSystemManager !== 'function') {
    return null;
  }

  try {
    return wxApi.getFileSystemManager();
  } catch (error) {
    return null;
  }
}

function getCacheDir() {
  const wxApi = getWx();
  const userDataPath = wxApi && wxApi.env ? wxApi.env.USER_DATA_PATH : '';
  return userDataPath ? `${userDataPath}/${CACHE_DIR_NAME}` : '';
}

function isLocalIconPath(value) {
  const raw = String(value || '').trim();
  if (raw.indexOf('wxfile://') === 0 || raw.indexOf('data:') === 0) {
    return true;
  }

  // 部分平台的本地文件使用 http://usr，必须按 USER_DATA_PATH 判断，不能当网络地址下载。
  const wxApi = getWx();
  const userDataPath = String(wxApi && wxApi.env && wxApi.env.USER_DATA_PATH || '').replace(/\/+$/, '');
  return !!userDataPath && (raw === userDataPath || raw.indexOf(`${userDataPath}/`) === 0);
}

function normalizeRemoteUrl(value) {
  const raw = String(value || '').trim().replace(/^['"]+|['"]+$/g, '');
  if (isLocalIconPath(raw)) {
    return '';
  }
  return /^https?:\/\//i.test(raw) ? raw : '';
}

function isRemoteIcon(value) {
  return !!normalizeRemoteUrl(value);
}

function isAvatarThumbnailUrl(value) {
  return AVATAR_THUMB_URL_RE.test(String(value || ''));
}

function hashString(value) {
  let hash = 2166136261;
  const text = String(value || '');

  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  return (hash >>> 0).toString(36);
}

function getIconExtension(url) {
  const cleanUrl = String(url || '').split('#')[0].split('?')[0];
  const match = cleanUrl.match(IMAGE_EXT_RE);
  return match ? match[1].toLowerCase().replace('jpeg', 'jpg') : DEFAULT_EXT;
}

function getLocalFilePath(url) {
  const dir = getCacheDir();
  if (!dir) {
    return '';
  }

  // 头像缩略图统一用 webp 后缀（接口无路径扩展名时避免落到 png）
  const ext = isAvatarThumbnailUrl(url) ? 'webp' : getIconExtension(url);
  return `${dir}/icon-${hashString(url)}.${ext}`;
}

function safeObject(value) {
  return value && typeof value === 'object' ? value : {};
}

function getFileSize(filePath) {
  const fs = getFs();
  if (!fs || !filePath) {
    return 0;
  }

  try {
    if (typeof fs.statSync === 'function') {
      const stat = fs.statSync(filePath);
      return Number(stat && stat.size) || 0;
    }
  } catch (error) {
    // ignore
  }

  return 0;
}

function fileExists(filePath) {
  const fs = getFs();
  if (!fs || !filePath) {
    return false;
  }

  try {
    fs.accessSync(filePath);
    return true;
  } catch (error) {
    return false;
  }
}

function ensureCacheDir() {
  const fs = getFs();
  const dir = getCacheDir();
  if (!fs || !dir) {
    return false;
  }

  if (fileExists(dir)) {
    return true;
  }

  try {
    fs.mkdirSync(dir, true);
    return true;
  } catch (error) {
    try {
      fs.mkdirSync(dir);
      return true;
    } catch (innerError) {
      return false;
    }
  }
}

function removeFile(filePath) {
  const fs = getFs();
  if (!fs || !filePath || !filePath.startsWith(getCacheDir() + '/') || filePath.includes('/../') || filePath.includes('\\')) {
    return;
  }

  try {
    fs.unlinkSync(filePath);
  } catch (error) {
    // Missing files are fine.
  }
}

function readStorageObject(key) {
  const result = storage.read(key);
  return result.status === 'ok' ? result.value : {};
}
function writeStorageObject(key, value) { return storage.write(key, safeObject(value)).ok; }
function removeStorageKey(key) { return storage.remove(key).ok; }

function normalizeRecord(rawRecord, now) {
  const record = safeObject(rawRecord);
  const localPath = String(record.localPath || '').trim();
  if (!localPath) {
    return null;
  }

  const createdAt = Number(record.createdAt || 0) || now;
  const lastAccessed =
    Number(record.lastAccessed || record.lastAccessedAt || 0) || createdAt || now;
  const expires =
    Number(record.expires || record.expiresAt || 0) || lastAccessed + MAX_AGE_MS;
  let size = Number(record.size || 0);
  if (!(size > 0) && fileExists(localPath)) {
    size = getFileSize(localPath);
  }

  return {
    localPath,
    size: size > 0 ? size : 0,
    expires,
    lastAccessed,
    createdAt,
    hitCount: Number(record.hitCount || 0) || 0
  };
}

function migrateFromV1IfNeeded() {
  if (migratedFromV1) return;
  migratedFromV1 = true;
  const v2 = readStorageObject(CACHE_STORAGE_KEY);
  const v1 = readStorageObject(CACHE_STORAGE_KEY_V1);
  memoryIndex = { ...v2 };
  Object.keys(v1).forEach(url => {
    if (!memoryIndex[url]) {
      const entry = normalizeRecord(v1[url], Date.now());
      if (entry) memoryIndex[url] = entry;
    }
  });
  if (Object.keys(v1).length) {
    indexPersisted = writeStorageObject(CACHE_STORAGE_KEY, memoryIndex);
    if (indexPersisted) removeStorageKey(CACHE_STORAGE_KEY_V1);
  }
}
function readMeta() {
  if (!memoryMeta) memoryMeta = readStorageObject(CACHE_META_STORAGE_KEY);
  return memoryMeta;
}
function writeMeta(meta) {
  memoryMeta = meta;
  return writeStorageObject(CACHE_META_STORAGE_KEY, meta);
}
function readCache() {
  migrateFromV1IfNeeded();
  return memoryIndex;
}
function writeCache(cache) {
  memoryIndex = cache;
  indexPersisted = writeStorageObject(CACHE_STORAGE_KEY, cache);
  if (indexPersisted) removeStorageKey(CACHE_STORAGE_KEY_V1);
  return indexPersisted;
}

function listCacheDirFiles() {
  const fs = getFs();
  const dir = getCacheDir();
  if (!fs || !dir || typeof fs.readdirSync !== 'function') {
    return [];
  }

  try {
    const names = fs.readdirSync(dir) || [];
    return names
      .map((name) => {
        const fileName = typeof name === 'string' ? name : (name && name.name) || '';
        return fileName ? `${dir}/${fileName}` : '';
      })
      .filter(Boolean);
  } catch (error) {
    return [];
  }
}

function sumCacheBytes(cache) {
  return Object.keys(cache).reduce((total, url) => {
    const size = Number(safeObject(cache[url]).size || 0);
    return total + (size > 0 ? size : 0);
  }, 0);
}

/**
 * 按过期时间与 LRU 裁剪，必要时激进收缩到约 70% 容量。
 */
function pruneCacheEntries(cache, options = {}) {
  const now = Date.now();
  const aggressive = !!options.aggressive;
  const maxItems = aggressive
    ? Math.max(20, Math.floor(MAX_CACHE_ITEMS * 0.7))
    : MAX_CACHE_ITEMS;
  const maxBytes = aggressive
    ? Math.max(1024 * 1024, Math.floor(MAX_CACHE_BYTES * 0.7))
    : MAX_CACHE_BYTES;

  const next = safeObject(cache);
  const urls = Object.keys(next);

  // 1) 失效 / 过期 / 文件丢失
  urls.forEach((url) => {
    const record = normalizeRecord(next[url], now);
    if (!record) {
      delete next[url];
      return;
    }

    if (record.expires > 0 && record.expires <= now) {
      removeFile(record.localPath);
      delete next[url];
      return;
    }

    if (!fileExists(record.localPath)) {
      delete next[url];
      return;
    }

    // 回写归一化字段，保证 size/expires/lastAccessed 完整
    next[url] = record;
  });

  // 2) 条目数 + 总字节 LRU
  let entries = Object.keys(next).map((url) => ({
    url,
    record: safeObject(next[url])
  }));

  entries.sort(
    (a, b) =>
      Number(a.record.lastAccessed || 0) - Number(b.record.lastAccessed || 0)
  );

  while (entries.length > maxItems) {
    const oldest = entries.shift();
    if (!oldest) {
      break;
    }
    removeFile(oldest.record.localPath);
    delete next[oldest.url];
  }

  let totalBytes = sumCacheBytes(next);
  if (totalBytes > maxBytes) {
    entries = Object.keys(next).map((url) => ({
      url,
      record: safeObject(next[url])
    }));
    entries.sort(
      (a, b) =>
        Number(a.record.lastAccessed || 0) - Number(b.record.lastAccessed || 0)
    );

    while (totalBytes > maxBytes && entries.length) {
      const oldest = entries.shift();
      if (!oldest) {
        break;
      }
      const size = Number(oldest.record.size || 0);
      removeFile(oldest.record.localPath);
      delete next[oldest.url];
      totalBytes -= size > 0 ? size : 0;
    }
  }

  return next;
}

function removeOrphanFiles(cache) {
  const knownPaths = {};
  Object.keys(cache).forEach((url) => {
    const localPath = String(safeObject(cache[url]).localPath || '').trim();
    if (localPath) {
      knownPaths[localPath] = true;
    }
  });

  listCacheDirFiles().forEach((filePath) => {
    if (!knownPaths[filePath] && !activePaths.has(filePath)) {
      removeFile(filePath);
    }
  });
}

/**
 * 低频维护：清理过期、LRU 超限、孤儿文件。
 * force=true 时忽略 6 小时节流。
 */
function runMaintenance(options = {}) {
  const force = !!options.force;
  const now = Date.now();

  if (!force && lastMaintenanceAt && now - lastMaintenanceAt < SCAN_INTERVAL_MS) {
    return readCache();
  }

  if (maintenanceInFlight && !force) {
    return readCache();
  }

  maintenanceInFlight = true;
  try {
    const meta = readMeta();
    const metaLast = Number(meta.lastMaintenanceAt || 0);
    if (!force && metaLast && now - metaLast < SCAN_INTERVAL_MS) {
      lastMaintenanceAt = metaLast;
      return readCache();
    }

    const cache = pruneCacheEntries(readCache(), { aggressive: !!options.aggressive });
    const saved = writeCache(cache, { allowRetry: false });
    if (saved) removeOrphanFiles(cache);

    lastMaintenanceAt = now;
    writeMeta({
      ...meta,
      lastMaintenanceAt: now,
      version: 2
    });

    return cache;
  } finally {
    maintenanceInFlight = false;
  }
}

function maybeRunMaintenance() {
  try {
    runMaintenance({ force: false });
  } catch (error) {
    // 维护失败不影响展示
  }
}

function resolveMaxFileBytes(url, options = {}) {
  if (Number(options.maxBytes) > 0) {
    return Number(options.maxBytes);
  }
  if (options.isAvatar || options.kind === 'avatar' || isAvatarThumbnailUrl(url)) {
    return MAX_FILE_BYTES_AVATAR;
  }
  return MAX_FILE_BYTES_DEFAULT;
}

function getCachedIconPath(url, options = {}) {
  maybeRunMaintenance();

  const remoteUrl = normalizeRemoteUrl(url);
  if (!remoteUrl) {
    return '';
  }

  const cache = readCache();
  const record = normalizeRecord(cache[remoteUrl], Date.now());
  const localPath = record ? record.localPath : '';

  if (!record || !localPath || !fileExists(localPath)) {
    if (cache[remoteUrl]) {
      delete cache[remoteUrl];
      writeCache(cache);
    }
    return '';
  }

  if (record.expires > 0 && record.expires <= Date.now()) {
    removeFile(localPath);
    delete cache[remoteUrl];
    writeCache(cache);
    return '';
  }

  if (options.touch !== false) {
    const now = Date.now();
    cache[remoteUrl] = {
      ...record,
      localPath,
      lastAccessed: now,
      hitCount: Number(record.hitCount || 0) + 1,
      // 访问时续期，保持热点资源不过早过期
      expires: now + MAX_AGE_MS
    };
    scheduleFlush();
  }

  return localPath;
}

function downloadFile(url) {
  const wxApi = getWx();
  if (!wxApi || typeof wxApi.downloadFile !== 'function') {
    return Promise.reject(new Error('downloadFile unavailable'));
  }

  return new Promise((resolve, reject) => {
    wxApi.downloadFile({
      url,
      success: (res) => {
        const statusCode = Number(res && res.statusCode);
        if (!Number.isFinite(statusCode) || statusCode < 200 || statusCode >= 300) {
          reject(new Error(`download failed: ${statusCode}`));
          return;
        }

        const tempFilePath = res && res.tempFilePath ? res.tempFilePath : '';
        if (!tempFilePath) {
          reject(new Error('download missing tempFilePath'));
          return;
        }

        resolve(tempFilePath);
      },
      fail: reject
    });
  });
}

function isLikelyQuotaError(error) {
  const msg = String(
    (error && (error.errMsg || error.message || error.errCode)) || error || ''
  ).toLowerCase();
  if (!msg) {
    return false;
  }
  // 英文常见：saveFile:fail the maximum size of the file storage limit is exceeded
  // 中文常见：配额不足 / 空间不足 / 超出限制 / 存储空间已满 等
  return (
    msg.indexOf('quota') >= 0 ||
    msg.indexOf('maximum size') >= 0 ||
    msg.indexOf('storage limit') >= 0 ||
    msg.indexOf('exceed') >= 0 ||
    (msg.indexOf('savefile') >= 0 && msg.indexOf('fail') >= 0 && msg.indexOf('limit') >= 0) ||
    msg.indexOf('配额') >= 0 ||
    msg.indexOf('空间不足') >= 0 ||
    msg.indexOf('超出限制') >= 0 ||
    msg.indexOf('存储空间') >= 0 ||
    msg.indexOf('空间已满') >= 0 ||
    msg.indexOf('超限') >= 0 ||
    msg.indexOf('上限') >= 0
  );
}

/**
 * 将临时文件落到缓存目录。
 * 若 saveFile 因配额失败：激进清理缓存文件后仅重试一次（retried 防死循环）。
 */
function saveTempFile(tempFilePath, targetFilePath, retried) {
  const wxApi = getWx();
  const fs = getFs();
  const alreadyRetried = !!retried;

  const retryAfterAggressiveCleanup = (error) => {
    if (alreadyRetried || !isLikelyQuotaError(error)) {
      return Promise.reject(error);
    }
    try {
      // 清真实文件 + 元数据，不只是 storage
      runMaintenance({ force: true, aggressive: true });
    } catch (maintenanceError) {
      // 清理失败仍尝试一次 save，由第二次失败终结
    }
    return saveTempFile(tempFilePath, targetFilePath, true);
  };

  if (fs && typeof fs.saveFile === 'function' && targetFilePath) {
    removeFile(targetFilePath);
    return new Promise((resolve, reject) => {
      fs.saveFile({
        tempFilePath,
        filePath: targetFilePath,
        success: (res) => resolve((res && res.savedFilePath) || targetFilePath),
        fail: (error) => {
          retryAfterAggressiveCleanup(error).then(resolve, reject);
        }
      });
    });
  }

  if (wxApi && typeof wxApi.saveFile === 'function') {
    return new Promise((resolve, reject) => {
      wxApi.saveFile({
        tempFilePath,
        success: (res) => resolve((res && res.savedFilePath) || tempFilePath),
        fail: (error) => {
          retryAfterAggressiveCleanup(error).then(resolve, reject);
        }
      });
    });
  }

  return Promise.resolve(tempFilePath);
}

function assertFileWithinLimit(filePath, maxBytes) {
  const size = getFileSize(filePath);
  if (maxBytes > 0 && size > maxBytes) {
    removeFile(filePath);
    const error = new Error(`icon file too large: ${size}`);
    error.code = 'FILE_TOO_LARGE';
    error.size = size;
    throw error;
  }
  return size;
}

function rememberIcon(remoteUrl, localPath, size) {
  const now = Date.now();
  const cache = readCache();
  const previous = normalizeRecord(cache[remoteUrl], now) || {};
  const resolvedSize = Number(size) > 0 ? Number(size) : getFileSize(localPath);

  cache[remoteUrl] = {
    localPath,
    size: resolvedSize > 0 ? resolvedSize : 0,
    expires: now + MAX_AGE_MS,
    lastAccessed: now,
    createdAt: previous.createdAt || now,
    hitCount: Number(previous.hitCount || 0) + 1
  };

  const pruned = pruneCacheEntries(cache);
  writeCache(pruned);
  return localPath;
}

function resolveLocalIcon(value, options = {}) {
  maybeRunMaintenance();

  const remoteUrl = normalizeRemoteUrl(value);
  if (!remoteUrl) {
    return Promise.resolve(String(value || ''));
  }

  const cachedPath = getCachedIconPath(remoteUrl);
  if (cachedPath) {
    return Promise.resolve(cachedPath);
  }

  if (inflightTasks[remoteUrl] && inflightTasks[remoteUrl].isCurrent()) {
    return inflightTasks[remoteUrl].promise;
  }

  const startedGeneration = generation(remoteUrl);
  const startedClear = fileGeneration;
  const startedEnvironment = cacheContext.getContext().environmentGeneration;
  // 公开图片可跨账号共享；环境变化和资源失效仍会撤销旧任务。
  const isCurrentTask = () => startedClear === fileGeneration && startedGeneration === generation(remoteUrl) &&
    startedEnvironment === cacheContext.getContext().environmentGeneration;
  // 每个任务独享文件名，旧任务清理不会删除新任务的文件。
  const targetFilePath = getLocalFilePath(remoteUrl).replace(/(\.[^.]+)$/, '-' + Date.now() + '-' + (++nextTask) + '$1');
  activePaths.add(targetFilePath);
  const maxBytes = resolveMaxFileBytes(remoteUrl, options);

  const task = Promise.resolve()
    .then(() => {
      if (!ensureCacheDir() && targetFilePath) {
        return '';
      }
      return downloadFile(remoteUrl);
    })
    .then((tempFilePath) => {
      if (!tempFilePath) {
        return remoteUrl;
      }

      if (!isCurrentTask()) return remoteUrl;
      // 下载临时文件先做体积门禁，避免把超大文件写入用户目录
      assertFileWithinLimit(tempFilePath, maxBytes);
      return saveTempFile(tempFilePath, targetFilePath);
    })
    .then((localPath) => {
      if (!localPath || localPath === remoteUrl) {
        return remoteUrl;
      }

      if (!isCurrentTask()) { removeFile(localPath); return remoteUrl; }
      const size = assertFileWithinLimit(localPath, maxBytes);
      return rememberIcon(remoteUrl, localPath, size);
    })
    .catch((error) => {
      if (options.fallbackToSource === false) {
        throw error;
      }
      return remoteUrl;
    })
    .finally(() => {
      activePaths.delete(targetFilePath);
      if (inflightTasks[remoteUrl] && inflightTasks[remoteUrl].promise === task) delete inflightTasks[remoteUrl];
    });

  inflightTasks[remoteUrl] = { promise: task, isCurrent: isCurrentTask };
  return task;
}

function primeLocalIcon(value, options = {}) {
  return resolveLocalIcon(value, options).then(() => undefined);
}

/**
 * 使一条或多条远程 URL 的本地缓存失效（删文件 + 元数据）。
 */
function invalidateLocalIcon(urlOrUrls) {
  const list = Array.isArray(urlOrUrls) ? urlOrUrls : [urlOrUrls];
  if (!list.length) {
    return 0;
  }

  const cache = readCache();
  let removed = 0;

  list.forEach((item) => {
    const remoteUrl = normalizeRemoteUrl(item) || String(item || '').trim();
    if (remoteUrl) urlGenerations.set(remoteUrl, generation(remoteUrl) + 1);
    if (!remoteUrl || !cache[remoteUrl]) {
      return;
    }

    removeFile(safeObject(cache[remoteUrl]).localPath);
    delete cache[remoteUrl];
    removed += 1;
  });

  if (removed > 0) {
    writeCache(cache);
  }

  return removed;
}

// 兼容短名
function invalidate(urlOrUrls) {
  return invalidateLocalIcon(urlOrUrls);
}

function pruneLocalIconCache(options = {}) {
  return runMaintenance({ force: true, aggressive: !!options.aggressive });
}

function prune(options = {}) {
  return pruneLocalIconCache(options);
}

function getCacheStats() {
  maybeRunMaintenance();
  const cache = readCache();
  const urls = Object.keys(cache);
  let totalSize = 0;
  let validCount = 0;
  const now = Date.now();

  urls.forEach((url) => {
    const record = normalizeRecord(cache[url], now);
    if (!record) {
      return;
    }
    validCount += 1;
    totalSize += Number(record.size || 0) > 0 ? Number(record.size) : 0;
  });

  return {
    version: 2,
    count: validCount,
    totalSize,
    maxItems: MAX_CACHE_ITEMS,
    maxBytes: MAX_CACHE_BYTES,
    maxAgeMs: MAX_AGE_MS,
    maxFileBytesDefault: MAX_FILE_BYTES_DEFAULT,
    maxFileBytesAvatar: MAX_FILE_BYTES_AVATAR,
    persisted: indexPersisted,
    lastMaintenanceAt: lastMaintenanceAt || Number(readMeta().lastMaintenanceAt || 0) || 0
  };
}

function stats() {
  return getCacheStats();
}

function clearLocalIconCache() {
  fileGeneration += 1;
  const cache = readCache();
  Object.keys(cache).forEach((url) => {
    removeFile(safeObject(cache[url]).localPath);
  });

  // 清空目录内残留
  listCacheDirFiles().forEach((filePath) => {
    removeFile(filePath);
  });

  writeCache({}, { allowRetry: false });
  writeMeta({ lastMaintenanceAt: Date.now(), version: 2 });
  lastMaintenanceAt = Date.now();
}

// 兼容旧 pruneCache 命名（内部用）
function pruneCache(cache) {
  return pruneCacheEntries(safeObject(cache));
}

module.exports = {
  flush,
  CACHE_STORAGE_KEY,
  CACHE_STORAGE_KEY_V1,
  MAX_CACHE_ITEMS,
  MAX_CACHE_BYTES,
  MAX_AGE_MS,
  MAX_FILE_BYTES_DEFAULT,
  MAX_FILE_BYTES_AVATAR,
  isLocalIconPath,
  isRemoteIcon,
  normalizeRemoteUrl,
  isAvatarThumbnailUrl,
  getCachedIconPath,
  resolveLocalIcon,
  primeLocalIcon,
  clearLocalIconCache,
  invalidateLocalIcon,
  invalidate,
  pruneLocalIconCache,
  prune,
  getCacheStats,
  stats,
  runMaintenance,
  // 保留旧内部名，避免外部误用时直接挂掉
  pruneCache
};
