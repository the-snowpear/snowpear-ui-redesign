const auth = require('./auth');
const cache = require('./cache/index');
const storage = require('./cache/storage');
const policies = require('./cache/policies');
const locationStore = require('./location');
const { isUsable } = require('../components/weather-sky/sky-renderer');
const { buildFallbackStyle } = require('../components/weather-sky/weather-assets');
const REFRESH_MS = policies.get('weather.query').freshMs;
const LAST_WEATHER_KEY = 'homeLastWeather:v1';
// Home's entrance (content mount plus 500ms block transitions) is the busiest render window; the sky
// activates only after it. The fallback covers a page that never reports its entrance.
const SETTLE_DELAY_MS = 600;
const SETTLE_FALLBACK_MS = 1500;
const MEASURE_RETRY_LIMIT = 5;
const STARTUP_LIMIT_MS = 30000;

function displaySnapshot(weather) {
  if (!isUsable(weather, Date.parse(weather && weather.fetchedAt))) return null;
  // Persist only background inputs, without account identifiers or location coordinates.
  const snapshot = {};
  for (const key of ['enabled','scene','fetchedAt','sunrise','sunset','utcOffsetMinutes',
    'clientClockOffset','windSpeed','cloudCover','precipitationIntensity','displayedAt']) {
    if (weather[key] !== undefined) snapshot[key] = weather[key];
  }
  return snapshot;
}

function readVisualSnapshot() {
  const cached = cache.peek('weather.visual', {});
  if (cached.status === 'fresh') return displaySnapshot(cached.value);
  const legacy = displaySnapshot(storage.readValue(LAST_WEATHER_KEY, null));
  if (legacy) {
    const saved = cache.set('weather.visual', {}, legacy);
    if (saved.persisted) storage.remove(LAST_WEATHER_KEY);
  }
  return legacy;
}

// Coordinates and network lifecycle stay outside Home's business/dashboard flow.
function createHomeWeather(page, request) {
  let shown = false, sequence = 0, pendingKey = '', lastKey = '', lastFetched = 0;
  let timer = null, measureTimer = null, scrollTop = 0, height = 300, session = auth.getSessionId();
  let latestLocation = null, lastLocationAttempt = 0, weatherEnabled = true;
  let diagnosticText = '';
  let settled = false, settleTimer = null, measureRetries = 0;
  let startup = true, startupTimer = null, candidate = null, cycle = 1;
  let transitioning = false, resumedTransition = false;
  const locating = new Set();
  function heldPresentation(snapshot) {
    const displayed = Date.parse(snapshot && snapshot.displayedAt);
    const time = Number.isFinite(displayed) ? displayed : Date.parse(snapshot && snapshot.fetchedAt);
    // 冷启动只有缓存数据，没有已经绘制的旧天空；先预解码，等本轮最终目标再入场。
    return {holdTime:Number.isFinite(time) ? time : null, restore:!!snapshot, pending:!page.data.weatherVisible};
  }
  function restoreWeather() {
    if (page.data.weatherSnapshot || !auth.getSessionId()) return;
    try {
      const snapshot = readVisualSnapshot();
      if (snapshot) {
        page.setData({ weatherSnapshot: snapshot, weatherLoading: true,
          weatherDisplayed: snapshot, weatherPresentation: heldPresentation(snapshot),
          weatherFallbackStyle: buildFallbackStyle(snapshot, heldPresentation(snapshot).holdTime - (snapshot.clientClockOffset || 0)) });
        weatherEnabled = true;
        lastFetched = Date.now() - REFRESH_MS;
      }
    } catch (error) { /* Unavailable storage must not block the current weather request. */ }
  }
  // The local paint is ready before location, API requests, or image components can finish.
  page.setData({ weatherLoading: true, weatherFallbackStyle: buildFallbackStyle(page.data.weatherSnapshot) });
  restoreWeather();
  function report(state, details = {}) {
    if (!shown) return;
    // Diagnostic output is deliberately limited to state flags; never log request data.
    const diagnostic = Object.assign({ state }, details);
    const text = JSON.stringify(diagnostic);
    page._weatherDiagnostics = diagnostic;
    if (text !== diagnosticText) console.info('[HomeWeather]', text);
    diagnosticText = text;
  }
  function safeStatus(value) {
    return ['disabled', 'fresh', 'cached', 'stale', 'quota_exhausted', 'weather_unavailable',
      'invalid_response', 'not_configured', 'session_invalid', 'location_invalid', 'credential_invalid',
      'quota_table_missing', 'quota_permission_denied', 'quota_storage_unavailable',
      'provider_timeout', 'provider_network_unavailable', 'provider_invalid_json'].includes(value)
      || /^provider_[0-9]{3}$/.test(value || '') ? value : 'unknown';
  }
  // Objects such as the measured surface are rebuilt on every query; compare by value so an unchanged
  // layout never reaches the component and triggers another layer rebuild.
  const same = (a, b) => a === b
    || (!!a && !!b && typeof a === 'object' && typeof b === 'object' && JSON.stringify(a) === JSON.stringify(b));
  const apply = patch => {
    if (!shown) return;
    const changed = {};
    Object.keys(patch).forEach(key => { if (!same(page.data[key], patch[key])) changed[key] = patch[key]; });
    if (Object.keys(changed).length) page.setData(changed);
  };
  const sync = () => apply({ weatherActive: shown && settled && scrollTop < height, weatherNavOpacity: Math.min(1, Math.round(scrollTop / 80 * 20) / 20) });
  function completeStartup(timeout = false) {
    if (!shown || !startup || (!timeout && (!settled || locating.size || pendingKey))) return;
    startup = false;
    if (!lastFetched) lastFetched = Date.now();
    clearTimeout(startupTimer); startupTimer = null;
    // 进入周期只提交一个最终目标；超时后旧定位和请求均失去提交资格。
    if (timeout) { sequence++; pendingKey = ''; locating.clear(); lastFetched = Date.now(); }
    const target = candidate || page.data.weatherSnapshot;
    candidate = null;
    // 返回时若还在续播上次动画，本轮只续播这一段，不再接播第二个进入目标。
    if (target && !resumedTransition) apply({weatherSnapshot:target, weatherPresentation:{holdTime:null,restore:false}});
  }
  function settle(delay = SETTLE_DELAY_MS) {
    if (settled) return;
    clearTimeout(settleTimer);
    settleTimer = setTimeout(() => { settleTimer = null; settled = true; sync(); completeStartup(); }, delay);
  }
  function expire() {
    const data = page.data.weatherSnapshot;
    if (data && !isUsable(data, Date.now() + (data.clientClockOffset || 0))) {
      // An old snapshot remains a visual fallback; its timestamp still forces a refresh.
      report('expired');
    }
  }
  function measure(retry = false) {
    if (!retry) measureRetries = 0;
    clearTimeout(measureTimer);
    measureTimer = setTimeout(() => {
      if (!shown) return;
      wx.createSelectorQuery().in(page)
        .select('.header-card').boundingClientRect()
        .select('.stats-enter').fields({computedStyle:['margin-top']})
        .select('.stats-row').fields({rect:true,computedStyle:['border-top-left-radius']})
        .select('.home-page').boundingClientRect()
        .exec(results => {
          const [rect,statsEnter,stats,home] = results || [];
          if (!shown) return;
          // Home mounts its content a few frames after entry; retry briefly until the header exists.
          if (!rect) { if (measureRetries < MEASURE_RETRY_LIMIT) { measureRetries++; measure(true); } return; }
          measureRetries = 0;
          // Intrinsic height and margin exclude the header/card entry transforms.
          height = Math.ceil(rect.height + (page._homeNavBarHeight || 0));
          const surface = home && stats && statsEnter ? {
            width:home.width,height,navHeight:page._homeNavBarHeight||0,
            cardLeft:stats.left-home.left,cardRight:stats.right-home.left,
            cardTop:height+(Number.parseFloat(statsEnter['margin-top'])||0),
            cardRadius:Number.parseFloat(stats['border-top-left-radius'])||0
          } : null;
          apply({ weatherHeight: height, weatherSurface: surface });
          sync();
        });
    }, 80);
  }
  async function location(record, force = false, token = null) {
    if (!shown) return;
    if (token && (token.cycle !== cycle || (token.startup && !startup))) return;
    if (!locationStore.hasFreshLocation(record)) {
      report(record ? 'location_stale' : 'location_missing');
      return;
    }
    if (typeof record.latitude !== 'number' || typeof record.longitude !== 'number'
        || !Number.isFinite(record.latitude) || !Number.isFinite(record.longitude)) { report('location_invalid'); return; }
    latestLocation = record;
    const owner = auth.getSessionId();
    const key = owner + ':' + record.coordinateType + ':' + record.latitude.toFixed(2) + ',' + record.longitude.toFixed(2);
    const cached = page.data.weatherSnapshot;
    const hasUsableWeather = isUsable(cached, Date.now() + (cached && cached.clientClockOffset || 0));
    // Disabled/failed responses must not suppress a retry after backend configuration changes.
    if (!owner) { report('session_missing'); return; }
    if (key === pendingKey) { report('requesting'); return; }
    if (!force && hasUsableWeather && key === lastKey && Date.now() - lastFetched < REFRESH_MS) { report('cached'); return; }
    const id = ++sequence, start = Date.now();
    if (startup) candidate = null;
    pendingKey = key;
    report('requesting');
    try {
      const params = { coordinateType: record.coordinateType || 'gcj02', latitude: record.latitude.toFixed(2), longitude: record.longitude.toFixed(2) };
      const loaded = await cache.getOrLoad('weather.query', params, async () => {
        const response = await request('/api/HomeWeather/GetCurrent', {
        sessionId: owner, latitude: record.latitude, longitude: record.longitude,
        coordinateType: record.coordinateType || 'gcj02', locatedAt: record.updatedAt
        }, 'POST');
        if (!response || !response.success || !response.data) {
          const error = new Error('天气请求失败');
          error.result = response;
          throw error;
        }
        return response;
      }, { force: force || !hasUsableWeather });
      if (loaded.status !== 'fresh' || !cache.isCurrent(loaded.token)) return;
      const result = loaded.value;
      if (!shown || id !== sequence || owner !== auth.getSessionId()) return;
      const data = result && result.success && result.data;
      lastFetched = Date.now();
      if (data) weatherEnabled = !!data.enabled;
      if (!data || !data.enabled) {
        if (data && !data.enabled) {
          weatherEnabled = false;
          transitioning = false;
          candidate = null;
          apply({ weatherSnapshot: null, weatherDisplayed:null, weatherVisible: false, weatherLoading: false,
            weatherPresentation:{holdTime:null,restore:false} });
          cache.invalidate('weather.visual', {});
          cache.invalidate('weather.query', params);
          storage.remove(LAST_WEATHER_KEY);
        }
        report(data ? 'disabled' : 'api_rejected', { backendStatus: safeStatus(data ? data.status : result && result.resultType) });
        return;
      }
      const serverTime = Date.parse(data.serverTime);
      data.clientClockOffset = Number.isFinite(serverTime) ? serverTime - (start + Date.now()) / 2 : 0;
      if (isUsable(data, Date.now() + data.clientClockOffset)) {
        lastKey = key; weatherEnabled = true;
        if (startup) candidate = data;
        else apply({ weatherSnapshot: data, weatherLoading: !page.data.weatherVisible,
          weatherPresentation:{holdTime:null,restore:false} });
        report('ready', { backendStatus: safeStatus(data.status) });
      } else {
        cache.invalidate('weather.query', params);
        report('unusable_weather', { backendStatus: safeStatus(data.status), timestampValid: Number.isFinite(Date.parse(data.fetchedAt)) });
      }
    } catch (error) {
      if (!shown || id !== sequence || owner !== auth.getSessionId()) return;
      lastFetched = Date.now();
      expire();
      const reason = /timeout/i.test(error && error.errMsg || '') ? 'timeout' : 'network_error';
      report(reason);
    }
    finally { if (id === sequence) { pendingKey = ''; completeStartup(); } }
  }
  function stop(updateView) {
    shown = false; sequence++; pendingKey = '';
    clearInterval(timer); clearTimeout(measureTimer);
    clearTimeout(settleTimer); settleTimer = null;
    clearTimeout(startupTimer); startupTimer = null;
    cycle++; locating.clear(); candidate = null; startup = true;
    // onUnload must only clean up; its webview may already have been removed.
    if (updateView) page.setData({ weatherActive: false });
  }
  return {
    show() {
      if (shown) return;
      shown = true;
      const owner = auth.getSessionId();
      if (owner !== session) {
        session = owner; lastKey = ''; latestLocation = null; weatherEnabled = true; transitioning = false;
        apply({ weatherSnapshot: null, weatherDisplayed:null, weatherVisible: false, weatherLoading: true,
          weatherFallbackStyle: buildFallbackStyle(null) });
      }
      restoreWeather();
      resumedTransition = transitioning;
      // 返回首页时先冻结已经显示的天光，不先把昨天的天气重绘成今天再切换。
      const displayed = page.data.weatherDisplayed;
      if (displayed && !resumedTransition) apply({weatherSnapshot:displayed, weatherPresentation:heldPresentation(displayed)});
      startupTimer = setTimeout(() => completeStartup(true), STARTUP_LIMIT_MS);
      clearInterval(timer);
      timer = setInterval(() => {
        expire();
        if (!startup && weatherEnabled && lastFetched && Date.now() - lastFetched >= REFRESH_MS && Date.now() - lastLocationAttempt >= REFRESH_MS && scrollTop < height) {
          // Reuse Home's permission/cooldown flow; never register a location watcher.
          lastLocationAttempt = Date.now();
          wx.getSetting({ success: setting => {
            if (shown && setting.authSetting && setting.authSetting['scope.userLocation'] === true)
              page.ensureHomeLocation({ source: 'weather-refresh' });
          } });
          location(locationStore.readCachedLocation());
        }
      }, 60000);
      if (!settled && !settleTimer) settle(SETTLE_FALLBACK_MS);
      expire(); sync(); measure(); location(locationStore.readCachedLocation() || latestLocation);
      completeStartup();
    },
    hide() { stop(true); },
    dispose() { stop(false); },
    // Home calls this once its entrance has rendered; the sky activates after the block transitions.
    settle,
    location,
    locationPending() {
      const token = {cycle, startup};
      locating.add(token);
      return token;
    },
    locationSettled(token) {
      if (!token || token.cycle !== cycle) return;
      locating.delete(token);
      completeStartup();
    },
    measure,
    transition(event) { transitioning = !!(event.detail && event.detail.running); },
    scroll(top) { scrollTop = Math.max(0, Number(top) || 0); sync(); },
    availability(event) {
      if (!shown) return;
      const detail = event.detail || {};
      apply({ weatherVisible: !!detail.visible, weatherLoading: !detail.visible && !!page.data.weatherSnapshot });
      // 组件在图片缺失或解码超时后报告 visible:false；留下状态标志，真机排查时不再只剩渐变而没有线索。
      if (!detail.visible) report('scene_unavailable');
      // Cache a background that actually painted, not a pending replacement scene.
      const snapshot = detail.visible && displaySnapshot(Object.assign({}, detail.weather, {displayedAt:detail.displayedAt}));
      if (snapshot) {
        const time = Date.parse(snapshot.displayedAt);
        apply({weatherDisplayed:snapshot, weatherFallbackStyle:buildFallbackStyle(snapshot,
          Number.isFinite(time) ? time - (snapshot.clientClockOffset || 0) : Date.now())});
        cache.set('weather.visual', {}, snapshot);
      }
    },
    source() { wx.setClipboardData({ data: 'https://www.qweather.com' }); }
  };
}
module.exports = { createHomeWeather, buildFallbackStyle };
