// 环境地址与 envKey 的唯一来源。
//
// 从 utils/avatar.js 迁出：定位模块原先经头像模块取环境地址（utils/location.js:2），
// 而 envKey 的唯一来源若留在头像模块里，keys.js 要么复制一份 base-url 解析、
// 要么反向依赖 avatar 形成环。这里只依赖运行时配置和安全存储，不依赖业务模块。
const storage = require('./cache/storage');

function getApiBaseUrl() {
  try {
    const app = getApp();
    return app?.globalData?.apiBaseUrl || storage.readValue('domainName');
  } catch (error) {
    return storage.readValue('domainName');
  }
}

function trimTrailingSlash(value) {
  return String(value || '').replace(/\/+$/, '');
}

function getBaseUrlParts(baseUrl = getApiBaseUrl()) {
  const normalizedBaseUrl = trimTrailingSlash(baseUrl);
  const originMatch = normalizedBaseUrl.match(/^https?:\/\/[^/]+/i);
  const origin = originMatch ? originMatch[0] : '';
  const basePath = normalizedBaseUrl.slice(origin.length).replace(/^\/+|\/+$/g, '');

  return {
    baseUrl: normalizedBaseUrl,
    origin,
    basePath
  };
}

function joinApiUrl(path, baseUrl = getApiBaseUrl()) {
  const { baseUrl: normalizedBaseUrl, origin, basePath } = getBaseUrlParts(baseUrl);
  const rawPath = String(path || '').trim();

  if (!rawPath) {
    return normalizedBaseUrl;
  }

  if (/^(https?:)?\/\//i.test(rawPath) || rawPath.indexOf('wxfile://') === 0 || rawPath.indexOf('data:') === 0) {
    return rawPath;
  }

  if (!normalizedBaseUrl) {
    return rawPath;
  }

  const normalizedPath = rawPath.replace(/\\/g, '/');
  if (origin && normalizedPath.indexOf(origin) === 0) {
    return normalizedPath;
  }

  if (origin && basePath && normalizedPath.indexOf(`${basePath}/`) === 0) {
    return `${origin}${normalizedPath}`;
  }

  if (normalizedPath.startsWith('/')) {
    return `${normalizedBaseUrl}${normalizedPath}`;
  }

  return `${normalizedBaseUrl}/${normalizedPath.replace(/^\/+/, '')}`;
}

/**
 * 组装 envKey：scheme + host + port + 实际 PathBase。
 * 用途：防止 dev / prod 构建在同一台设备上互相污染缓存。
 * 本项目没有运行期环境切换入口（domainName 只在 app.js 启动时写死），
 * 因此只需要“env 不符即视为 miss”，不需要实现环境切换生命周期。
 */
function buildEnvKey(baseUrl = getApiBaseUrl()) {
  const { origin, basePath } = getBaseUrlParts(baseUrl);
  if (!origin) {
    return basePath ? `relative:${basePath}` : '';
  }

  let parsed;
  try {
    parsed = new URL(origin);
  } catch (error) {
    return `${origin.toLowerCase()}${basePath ? `/${basePath}` : ''}`;
  }

  const scheme = String(parsed.protocol || '').replace(/:$/, '').toLowerCase();
  const host = String(parsed.hostname || '').toLowerCase();
  const explicitPort = String(parsed.port || '');
  const defaultPort = scheme === 'https' ? '443' : scheme === 'http' ? '80' : '';
  const port = explicitPort || defaultPort;

  return `${scheme}://${host}${port ? `:${port}` : ''}${basePath ? `/${basePath}` : ''}`;
}

module.exports = {
  getApiBaseUrl,
  trimTrailingSlash,
  getBaseUrlParts,
  joinApiUrl,
  buildEnvKey
};
