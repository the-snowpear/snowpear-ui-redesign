const auth = require('./auth');
const { getApiBaseUrl } = require('./env');
const cache = require('./cache/index');
const storage = require('./cache/storage');
const policies = require('./cache/policies');

const LOCATION_STORAGE_KEY = 'homeLastLocation';
const LOCATION_FRESH_MS = policies.get('location.device').freshMs;
let pendingUpload = null;
const LOCATION_REQUEST_TIMEOUT_MS = 15000;
const ADDRESS_RESOLVE_REQUEST_TIMEOUT_MS = 30000;
const HOME_LOCATION_ROUTE = '/pages/Home/Home';
const MY_LOCATION_ROUTE = '/pages/Home/MyLocation/MyLocation';

function normalizeString(value) {
  return String(value || '').trim();
}

// null / undefined / 空串 / boolean 经 Number() 会变成 0 或 1 且通过 isFinite，
// 必须先拒绝，否则 latitude:null 会被当成合法坐标 0 并通过新鲜度判断。
function toNumberOrNull(value) {
  if (value === null || value === undefined || typeof value === 'boolean') {
    return null;
  }
  if (typeof value === 'string' && value.trim() === '') {
    return null;
  }
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function toTimestamp(value) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : 0;
}

function parseBoolean(value) {
  if (typeof value === 'boolean') {
    return value;
  }

  const raw = normalizeString(value).toLowerCase();
  if (!raw) {
    return false;
  }

  return raw === 'true' || raw === '1' || raw === 'yes' || raw === 'y';
}

function pad2(value) {
  return String(value).padStart(2, '0');
}

function formatTimestamp(timestamp) {
  const safeTimestamp = toTimestamp(timestamp);
  if (!safeTimestamp) {
    return '--';
  }

  const date = new Date(safeTimestamp);
  if (Number.isNaN(date.getTime())) {
    return '--';
  }

  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())} ${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`;
}

function parseServerDateTime(value) {
  const raw = normalizeString(value);
  if (!raw) {
    return 0;
  }

  const normalized = raw.replace(/-/g, '/');
  const timestamp = Date.parse(normalized);
  return Number.isFinite(timestamp) ? timestamp : 0;
}

function normalizeWechatRoute(route) {
  const raw = normalizeString(route).replace(/^\/+/, '');
  if (!raw) {
    return 'Wechat/pages/Home/Home';
  }

  return raw.indexOf('Wechat/') === 0 ? raw : `Wechat/${raw}`;
}

// 坐标必须是真实数值且落在地理范围内。真实数值 0 是合法坐标，
// 因此不能用 truthy 判断坐标是否存在。
function hasCoordinates(record) {
  const latitude = toNumberOrNull(record && record.latitude);
  const longitude = toNumberOrNull(record && record.longitude);
  return (
    latitude !== null &&
    longitude !== null &&
    latitude >= -90 &&
    latitude <= 90 &&
    longitude >= -180 &&
    longitude <= 180
  );
}

function normalizeLocationRecord(record = {}) {
  const source = record && typeof record === 'object' ? record : {};
  const updatedAt = toTimestamp(source.updatedAt);
  return {
    _cacheToken: source._cacheToken,
    id: toNumberOrNull(source.id),
    latitude: toNumberOrNull(source.latitude),
    longitude: toNumberOrNull(source.longitude),
    accuracy: toNumberOrNull(source.accuracy),
    horizontalAccuracy: toNumberOrNull(source.horizontalAccuracy),
    verticalAccuracy: toNumberOrNull(source.verticalAccuracy),
    speed: toNumberOrNull(source.speed),
    coordinateType: normalizeString(source.coordinateType) || 'gcj02',
    isConverted: parseBoolean(source.isConverted),
    uploadedSessionId: normalizeString(source.uploadedSessionId),
    uploadedAt: toTimestamp(source.uploadedAt) || null,
    uploadingSessionId: normalizeString(source.uploadingSessionId),
    source: normalizeString(source.source),
    route: normalizeString(source.route) || HOME_LOCATION_ROUTE,
    // Keep old cache records without updatedAt as stale, so Home can re-request location.
    updatedAt: updatedAt || 0,
    address: normalizeString(source.address),
    locationTime: normalizeString(source.locationTime),
    pageRoute: normalizeWechatRoute(source.pageRoute || source.route || source.url || HOME_LOCATION_ROUTE)
  };
}

function buildLocationRecordFromWxLocation(wxLocation = {}, options = {}) {
  return normalizeLocationRecord({
    _cacheToken: options.token || cache.captureContext(),
    latitude: wxLocation.latitude,
    longitude: wxLocation.longitude,
    accuracy: wxLocation.accuracy,
    horizontalAccuracy: wxLocation.horizontalAccuracy,
    verticalAccuracy: wxLocation.verticalAccuracy,
    speed: wxLocation.speed,
    coordinateType: normalizeString(options.coordinateType) || 'gcj02',
    isConverted: parseBoolean(wxLocation.isConverted),
    uploadedSessionId: '',
    uploadedAt: null,
    uploadingSessionId: '',
    source: normalizeString(options.source) || 'manual',
    route: normalizeString(options.route) || HOME_LOCATION_ROUTE,
    updatedAt: typeof options.updatedAt === 'number' ? options.updatedAt : Date.now(),
    address: normalizeString(options.address),
    locationTime: normalizeString(options.locationTime)
  });
}

function readCachedLocation() {
  return readFreshDeviceLocation();
}

function fingerprint(record) {
  return [record.updatedAt, record.latitude, record.longitude, record.coordinateType].join('|');
}
function getCurrentAccountUpload(record) {
  const found = cache.peek('location.upload', { fingerprint: fingerprint(record) });
  return found.status === 'fresh' ? found.value : null;
}
function readLocation(allowExpired) {
  const found = cache.peek('location.device', {}, { allowExpired });
  if (found.status === 'miss') return null;
  const upload = found.status === 'fresh' ? getCurrentAccountUpload(found.value) : null;
  const uploadingSessionId = pendingUpload && cache.isCurrent(pendingUpload.token) && pendingUpload.fingerprint === fingerprint(found.value)
    ? pendingUpload.sessionId : '';
  return normalizeLocationRecord({ ...found.value, ...(upload || {}), uploadingSessionId, _cacheToken: found.token });
}
function readFreshDeviceLocation() { return readLocation(false); }
function readLastDeviceLocation() { return readLocation(true); }

function writeCachedLocation(record) {
  const normalized = normalizeLocationRecord(record);
  if (!cache.getContext().ownerKey || !hasCoordinates(normalized) || normalized.updatedAt > Date.now() || normalized.updatedAt <= 0) return null;
  if (record._cacheToken && !cache.isCurrent(record._cacheToken)) return null;
  const current = cache.peek('location.device', {}, { allowExpired: true });
  if (current.value && current.value.updatedAt > normalized.updatedAt) return null;
  const changed = !current.value || fingerprint(current.value) !== fingerprint(normalized);
  if (changed) cache.invalidateTags(['location']);
  const { id, uploadedSessionId, uploadedAt, uploadingSessionId, _cacheToken, ...device } = normalized;
  cache.set('location.device', {}, device, { fetchedAt: normalized.updatedAt });
  if (id && uploadedSessionId === auth.getSessionId()) {
    cache.set('location.upload', { fingerprint: fingerprint(normalized) }, { id, uploadedSessionId, uploadedAt }, { fetchedAt: normalized.updatedAt });
  }
  pendingUpload = uploadingSessionId ? { sessionId: uploadingSessionId, fingerprint: fingerprint(normalized), token: cache.captureContext() } : null;
  storage.remove(LOCATION_STORAGE_KEY);
  // 调用方后续上传/逆编码的补丁继承本次位置的资源代次。
  record._cacheToken = cache.capture('location.device', {});
  return readLocation(true);
}

function clearCachedLocation() {
  pendingUpload = null;
  cache.invalidateTags(['location']);
  storage.remove(LOCATION_STORAGE_KEY);
}

function hasFreshLocation(record, now = Date.now(), freshMs = LOCATION_FRESH_MS) {
  const normalized = normalizeLocationRecord(record || {});
  const age = now - normalized.updatedAt;
  // age < 0 表示时间戳在未来（设备时钟回拨或脏数据），不能算新鲜
  return hasCoordinates(normalized) && normalized.updatedAt > 0 && age >= 0 && age < freshMs;
}

function markLocationUploadPending(record, sessionId) {
  return normalizeLocationRecord(Object.assign({}, normalizeLocationRecord(record), {
    uploadingSessionId: normalizeString(sessionId)
  }));
}

function clearLocationUploading(record) {
  return normalizeLocationRecord(Object.assign({}, normalizeLocationRecord(record), {
    uploadingSessionId: ''
  }));
}

function markLocationUploadSuccess(record, sessionId, data = {}) {
  const existing = normalizeLocationRecord(record);
  const serverTime = normalizeString(data.serverTime || data.locationTime);
  const parsedTime = parseServerDateTime(serverTime);
  const nextId = toNumberOrNull(data.id);
  const nextAddress = normalizeString(data.address) || existing.address;

  return normalizeLocationRecord(Object.assign({}, existing, {
    id: nextId || existing.id,
    uploadedSessionId: normalizeString(sessionId),
    uploadedAt: parsedTime || Date.now(),
    uploadingSessionId: '',
    address: nextAddress,
    locationTime: serverTime || existing.locationTime
  }));
}

function markLocationAddressResolved(record, data = {}) {
  const existing = normalizeLocationRecord(record);
  const nextId = toNumberOrNull(data.id);
  const nextAddress = normalizeString(data.address);

  return normalizeLocationRecord(Object.assign({}, existing, {
    id: nextId || existing.id,
    address: nextAddress || existing.address
  }));
}

function formatCoordinate(value) {
  const number = toNumberOrNull(value);
  return number === null ? '--' : number.toFixed(6);
}

function formatAccuracy(value) {
  const number = toNumberOrNull(value);
  return number === null ? '--' : `${Math.round(number)}m`;
}

function request(path, data, method = 'POST', timeout = LOCATION_REQUEST_TIMEOUT_MS) {
  const apiBaseUrl = getApiBaseUrl();

  if (!apiBaseUrl) {
    return Promise.resolve({
      success: false,
      skipped: true,
      resultType: 'api_missing'
    });
  }

  return new Promise((resolve, reject) => {
    wx.request({
      url: `${apiBaseUrl}${path}`,
      method,
      timeout,
      data,
      header: {
        'content-type': 'application/json'
      },
      success: (res) => {
        const payload = res && res.data ? res.data : {};
        if (res && res.statusCode >= 200 && res.statusCode < 300 && payload.success !== false) {
          resolve(payload);
          return;
        }

        reject(Object.keys(payload).length ? payload : res);
      },
      fail: reject
    });
  });
}

function saveLocationToServer(locationRecord) {
  const sessionId = auth.getSessionId();
  if (!sessionId) {
    return Promise.resolve({
      success: false,
      skipped: true,
      resultType: 'session_missing'
    });
  }

  const normalized = normalizeLocationRecord(locationRecord);
  if (!hasFreshLocation(normalized) || (normalized._cacheToken && !cache.isCurrent(normalized._cacheToken))) {
    return Promise.resolve({ success: false, skipped: true, resultType: 'location_stale' });
  }
  const token = cache.capture('location.device', {});
  const payload = {
    sessionId,
    latitude: normalized.latitude,
    longitude: normalized.longitude,
    accuracy: normalized.accuracy,
    horizontalAccuracy: normalized.horizontalAccuracy,
    verticalAccuracy: normalized.verticalAccuracy,
    speed: normalized.speed,
    coordinateType: normalized.coordinateType || 'gcj02',
    isConverted: normalized.isConverted,
    pageRoute: normalizeWechatRoute(normalized.route),
    source: normalized.source
  };

  if (normalized.address) {
    payload.address = normalized.address;
  }

  return request('/api/WeChatLogin/SaveLocation', payload, 'POST').then(result => {
    if (!cache.isCurrent(token)) return { success: false, resultType: 'discarded' };
    return result;
  });
}

function resolveLocationAddressToServer(locationId) {
  const sessionId = auth.getSessionId();
  const normalizedLocationId = toNumberOrNull(locationId);
  const location = readFreshDeviceLocation();
  const token = cache.capture('location.device', {});

  if (!sessionId || !normalizedLocationId || !location || location.id !== normalizedLocationId) {
    return Promise.resolve({
      success: false,
      skipped: true,
      resultType: !sessionId ? 'session_missing' : 'location_missing'
    });
  }

  return request('/api/WeChatLogin/ResolveLocationAddress', {
    sessionId,
    locationId: normalizedLocationId,
    pageRoute: normalizeWechatRoute(location.route)
  }, 'POST', ADDRESS_RESOLVE_REQUEST_TIMEOUT_MS).then(result => cache.isCurrent(token) ? result : { success: false, resultType: 'discarded' });
}

module.exports = {
  LOCATION_STORAGE_KEY,
  LOCATION_FRESH_MS,
  LOCATION_REQUEST_TIMEOUT_MS,
  ADDRESS_RESOLVE_REQUEST_TIMEOUT_MS,
  HOME_LOCATION_ROUTE,
  MY_LOCATION_ROUTE,
  normalizeWechatRoute,
  normalizeLocationRecord,
  buildLocationRecordFromWxLocation,
  readCachedLocation,
  readFreshDeviceLocation,
  readLastDeviceLocation,
  getCurrentAccountUpload,
  writeCachedLocation,
  clearCachedLocation,
  hasCoordinates,
  hasFreshLocation,
  markLocationUploadPending,
  markLocationUploadSuccess,
  markLocationAddressResolved,
  clearLocationUploading,
  parseServerDateTime,
  formatTimestamp,
  formatCoordinate,
  formatAccuracy,
  saveLocationToServer,
  resolveLocationAddressToServer
};
