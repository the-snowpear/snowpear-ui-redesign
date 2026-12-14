const DEFAULT_AVATAR = '/images/default-avatar.png';
const localIconCache = require('./cache/files');
const env = require('./env');

// 受管头像统一走后端缩略图接口，控制下载体积并便于本地缓存
const AVATAR_THUMBNAIL_API = '/api/UserInfo/GetAvatarThumbnail';
const AVATAR_THUMBNAIL_SIZE = 256;
const AVATAR_THUMBNAIL_VERSION = 1;

// 保留既有页面的四个地址方法签名，行为唯一实现位于 env.js；新增代码直接引用 env。
// 这是无独立状态的兼容入口，保留理由和调用范围见 docs/cache-system.md。
const getApiBaseUrl = env.getApiBaseUrl;
const trimTrailingSlash = env.trimTrailingSlash;
const getBaseUrlParts = env.getBaseUrlParts;
const joinApiUrl = env.joinApiUrl;

function getUploadPublicPath(value) {
  const normalized = String(value || '').trim().replace(/\\/g, '/').replace(/^~+/, '').replace(/^\/+/, '');
  if (!normalized) {
    return '';
  }

  const uploadIndex = normalized.toLowerCase().indexOf('upload/');
  if (uploadIndex < 0) {
    return '';
  }

  return `/${normalized.slice(uploadIndex).replace(/^\/+/, '')}`;
}

/**
 * 从相对路径或 URL pathname 中提取受管头像路径。
 * 支持 /PersonalInfo/... 与 /Upload/PersonalInfo/...（可带站点 PathBase）。
 * 返回不含前导 / 的稳定 path 参数，例如 Upload/PersonalInfo/2024/a.jpg
 */
function extractManagedAvatarPath(value, baseUrl = getApiBaseUrl()) {
  let raw = String(value || '').trim().replace(/\\/g, '/');
  if (!raw) {
    return '';
  }

  // 已是缩略图 URL 时解析 path 参数
  if (/\/api\/UserInfo\/GetAvatarThumbnail(?:\?|$)/i.test(raw)) {
    try {
      const abs = /^https?:\/\//i.test(raw)
        ? raw
        : joinApiUrl(raw.startsWith('/') ? raw : `/${raw}`, baseUrl);
      const parsed = new URL(abs);
      const pathParam = parsed.searchParams.get('path') || '';
      return pathParam ? decodeURIComponent(pathParam) : '';
    } catch (error) {
      const match = raw.match(/[?&]path=([^&]+)/i);
      if (match && match[1]) {
        try {
          return decodeURIComponent(match[1]);
        } catch (decodeError) {
          return match[1];
        }
      }
      return '';
    }
  }

  let pathname = raw;
  if (/^https?:\/\//i.test(raw)) {
    try {
      pathname = new URL(raw).pathname || '';
    } catch (error) {
      return '';
    }
  } else if (/^\/\//.test(raw)) {
    try {
      pathname = new URL(`https:${raw}`).pathname || '';
    } catch (error) {
      return '';
    }
  }

  pathname = String(pathname || '')
    .replace(/\\/g, '/')
    .replace(/^~+/, '');

  let relative = pathname.replace(/^\/+/, '');
  const { basePath } = getBaseUrlParts(baseUrl);
  if (basePath) {
    const baseLower = basePath.toLowerCase();
    const relLower = relative.toLowerCase();
    if (relLower === baseLower) {
      relative = '';
    } else if (relLower.indexOf(`${baseLower}/`) === 0) {
      relative = relative.slice(basePath.length + 1);
    }
  }

  const lower = relative.toLowerCase();
  const uploadPersonalIndex = lower.indexOf('upload/personalinfo/');
  if (uploadPersonalIndex >= 0) {
    return relative.slice(uploadPersonalIndex);
  }

  // 仅 PersonalInfo/ 时补齐 Upload/ 前缀，保证 path 参数稳定
  const personalIndex = lower.indexOf('personalinfo/');
  if (personalIndex >= 0) {
    return `Upload/${relative.slice(personalIndex)}`;
  }

  if (lower === 'upload/personalinfo' || lower === 'personalinfo') {
    return lower === 'personalinfo' ? 'Upload/PersonalInfo' : relative;
  }

  return '';
}

function isSameSiteAbsoluteUrl(absoluteUrl, baseUrl = getApiBaseUrl()) {
  const { origin } = getBaseUrlParts(baseUrl);
  if (!origin) {
    return false;
  }

  try {
    return new URL(absoluteUrl).origin.toLowerCase() === origin.toLowerCase();
  } catch (error) {
    return false;
  }
}

function buildAvatarThumbnailUrl(managedPath, baseUrl = getApiBaseUrl()) {
  const pathParam = String(managedPath || '').replace(/^\/+/, '');
  if (!pathParam) {
    return '';
  }

  const query =
    `path=${encodeURIComponent(pathParam)}` +
    `&size=${AVATAR_THUMBNAIL_SIZE}` +
    `&v=${AVATAR_THUMBNAIL_VERSION}`;

  return joinApiUrl(`${AVATAR_THUMBNAIL_API}?${query}`, baseUrl);
}

function normalizeAvatarSourceUrl(value, baseUrl = getApiBaseUrl()) {
  const raw = String(value || '').trim().replace(/^['"]+|['"]+$/g, '');

  if (!raw) {
    return '';
  }

  // 包内静态图（含默认头像）保持本地路径，不进远程缓存
  if (raw.startsWith('/images/') || raw.startsWith('images/')) {
    return raw.startsWith('/') ? raw : `/${raw}`;
  }

  if (isLocalAvatarUrl(raw)) {
    return raw;
  }

  // 已是缩略图接口：规范为当前站点 + 固定 size/v
  if (/\/api\/UserInfo\/GetAvatarThumbnail(?:\?|$)/i.test(raw)) {
    const managedPath = extractManagedAvatarPath(raw, baseUrl);
    if (managedPath) {
      return buildAvatarThumbnailUrl(managedPath, baseUrl);
    }
    if (/^https?:\/\//i.test(raw)) {
      return raw;
    }
    return joinApiUrl(raw.startsWith('/') ? raw : `/${raw}`, baseUrl);
  }

  // 协议相对 URL：补全当前 apiBaseUrl 的 scheme 后再按绝对 URL 处理
  if (/^\/\//i.test(raw)) {
    const { origin } = getBaseUrlParts(baseUrl);
    const schemeMatch = String(origin || baseUrl || '').match(/^(https?):/i);
    const scheme = schemeMatch ? schemeMatch[1] : 'https';
    return normalizeAvatarSourceUrl(`${scheme}:${raw}`, baseUrl);
  }

  // 绝对 URL：仅改写「本站」受管头像；外部普通图片保持原样
  if (/^https?:\/\//i.test(raw)) {
    const managedPath = extractManagedAvatarPath(raw, baseUrl);
    if (managedPath && isSameSiteAbsoluteUrl(raw, baseUrl)) {
      return buildAvatarThumbnailUrl(managedPath, baseUrl);
    }

    try {
      const absoluteUrl = new URL(raw);
      // 非 PersonalInfo 的同站 Upload 资源仍走公开路径归一
      if (isSameSiteAbsoluteUrl(raw, baseUrl)) {
        const uploadPath = getUploadPublicPath(absoluteUrl.pathname);
        if (uploadPath) {
          return `${absoluteUrl.origin}${uploadPath}`;
        }
      }
    } catch (error) {
      return raw;
    }

    return raw;
  }

  const normalized = raw.replace(/\\/g, '/');
  const normalizedRelativePath = normalized
    .replace(/^~+/, '')
    .replace(/^\/+/, '');

  // 相对受管头像 → 缩略图 API
  const managedPath = extractManagedAvatarPath(normalized, baseUrl);
  if (managedPath) {
    return buildAvatarThumbnailUrl(managedPath, baseUrl);
  }

  const { origin, basePath } = getBaseUrlParts(baseUrl);
  if (basePath && normalizedRelativePath.startsWith(`${basePath}/`)) {
    return origin ? `${origin}/${normalizedRelativePath}` : `/${normalizedRelativePath}`;
  }

  const uploadPath = getUploadPublicPath(normalizedRelativePath);
  if (uploadPath) {
    return origin ? `${origin}${uploadPath}` : uploadPath;
  }

  return joinApiUrl(normalizedRelativePath || normalized, baseUrl);
}

function normalizeAvatarUrl(value, baseUrl = getApiBaseUrl()) {
  const normalizedUrl = normalizeAvatarSourceUrl(value, baseUrl);
  if (!normalizedUrl || normalizedUrl === DEFAULT_AVATAR) {
    return normalizedUrl || DEFAULT_AVATAR;
  }

  if (!localIconCache.isRemoteIcon(normalizedUrl)) {
    return normalizedUrl;
  }

  return localIconCache.getCachedIconPath(normalizedUrl) || normalizedUrl;
}

function resolveAvatarUrl(value, baseUrl = getApiBaseUrl()) {
  const normalizedUrl = normalizeAvatarSourceUrl(value, baseUrl);
  if (!normalizedUrl) {
    return Promise.resolve(DEFAULT_AVATAR);
  }

  if (normalizedUrl === DEFAULT_AVATAR || !localIconCache.isRemoteIcon(normalizedUrl)) {
    return Promise.resolve(normalizedUrl);
  }

  // 头像缩略图使用 256KB 上限（缓存层也会按 URL 自动识别）
  return localIconCache.resolveLocalIcon(normalizedUrl, {
    isAvatar: true,
    maxBytes: localIconCache.MAX_FILE_BYTES_AVATAR
  });
}

function normalizeAvatarKey(value, baseUrl = getApiBaseUrl()) {
  return normalizeAvatarSourceUrl(value, baseUrl) || String(value || '').trim();
}

function isLocalAvatarUrl(value) {
  return localIconCache.isLocalIconPath(value);
}

/**
 * 上传/更换头像后使旧远程头像的本地缓存失效。
 * 同时尝试原始值与归一化后的缩略图 URL，避免旧图残留。
 */
function invalidateAvatarCache(value, baseUrl = getApiBaseUrl()) {
  if (value == null || value === '') {
    return 0;
  }

  const raw = String(value).trim();
  if (!raw || raw === DEFAULT_AVATAR || isLocalAvatarUrl(raw)) {
    return 0;
  }

  let removed = 0;
  const normalized = normalizeAvatarSourceUrl(raw, baseUrl);
  if (normalized && localIconCache.isRemoteIcon(normalized)) {
    removed += localIconCache.invalidateLocalIcon(normalized) || 0;
  }

  if (localIconCache.isRemoteIcon(raw) && raw !== normalized) {
    removed += localIconCache.invalidateLocalIcon(raw) || 0;
  }

  // 原始相对路径可能曾被直接缓存（兼容历史）
  if (raw !== normalized && raw !== DEFAULT_AVATAR) {
    const joined = joinApiUrl(raw.startsWith('/') ? raw : `/${raw}`, baseUrl);
    if (joined && joined !== normalized && joined !== raw && localIconCache.isRemoteIcon(joined)) {
      removed += localIconCache.invalidateLocalIcon(joined) || 0;
    }
  }

  return removed;
}

module.exports = {
  DEFAULT_AVATAR,
  AVATAR_THUMBNAIL_API,
  AVATAR_THUMBNAIL_SIZE,
  AVATAR_THUMBNAIL_VERSION,
  getApiBaseUrl,
  trimTrailingSlash,
  joinApiUrl,
  extractManagedAvatarPath,
  buildAvatarThumbnailUrl,
  normalizeAvatarSourceUrl,
  normalizeAvatarUrl,
  resolveAvatarUrl,
  normalizeAvatarKey,
  isLocalAvatarUrl,
  invalidateAvatarCache
};
