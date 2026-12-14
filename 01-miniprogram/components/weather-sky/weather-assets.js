const { timeOfDay } = require('./sky-view-state');

// 天气图随 WeatherSky 分包发布（上传白名单不含 webp，高清 PNG/JPG 放不进主包），不走服务器下载。
// 只有同分包的 weather-sky 组件引用这些路径；主包页面不能直接使用分包资源。
const WEATHER_ASSET_ROOT = '/pages/Home/WeatherSky/images';

function buildFallbackStyle(weather, now = Date.now()) {
  const light = timeOfDay(weather || {}, now + (Number(weather && weather.clientClockOffset) || 0));
  const palettes = {
    morning: ['#466f94', '#a5bbc7'], noon: ['#3879b1', '#8eafc4'],
    evening: ['#595d85', '#b78e82'], night: ['#172d49', '#39506b']
  };
  let colors = palettes[light.period];
  if (light.daylight > 0 && weather && !['clear', 'cloudy'].includes(weather.scene)) {
    colors = weather.scene === 'dust' || weather.scene === 'haze'
      ? ['#696657', '#b4a78e'] : ['#526b7d', '#9cabb4'];
  }
  // A static, local paint survives slow requests and image decoding without a black frame.
  return 'background:linear-gradient(180deg,' + colors[0] + ',' + colors[1] + ');';
}

function getAssetGroups(state) {
  const skies = state.skies.filter(sky => sky.opacity > 0);
  const opaque = skies.findIndex(sky => sky.opacity === 1);
  const primary = opaque < 0 ? [state.base, ...skies.map(sky => sky.src)]
    : skies.slice(opaque).map(sky => sky.src);
  const sun = state.sun && state.sun.opacity > 0 ? [
    state.sun.lowOpacity < 1 ? state.sun.high : '',
    state.sun.lowOpacity > 0 ? state.sun.low : ''
  ].filter(Boolean) : [];
  const effects = [...state.clouds, ...state.veils, ...state.mists, ...state.bolts, ...state.snow].map(item => item.src);
  return { primary: [...new Set(primary)], all: [...new Set([...primary, ...sun, ...effects])] };
}

module.exports = { buildFallbackStyle, getAssetGroups, WEATHER_ASSET_ROOT };
