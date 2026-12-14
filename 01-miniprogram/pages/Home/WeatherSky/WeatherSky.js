// 天气分包验收页：分包配置至少需要一个页面，这里同时用于在真机上逐个检查分包内的天气图片。
// 入口：开发者工具「编译模式」的启动页面填 pages/Home/WeatherSky/WeatherSky（可带 scene=rain&period=night），预览后扫码。
// 页面只用本地构造的天气数据驱动背景，不请求接口，也不读取账号数据。
const SCENES = ['clear', 'cloudy', 'overcast', 'rain', 'thunder', 'snow', 'sleet', 'ice', 'fog', 'haze', 'dust'];
const SCENE_LABELS = {
  clear: '晴', cloudy: '多云', overcast: '阴', rain: '雨', thunder: '雷雨', snow: '雪',
  sleet: '雨夹雪', ice: '冻雨', fog: '雾', haze: '霾', dust: '沙尘'
};
const PERIODS = [
  { key: 'morning', label: '早上', hour: 8 },
  { key: 'noon', label: '中午', hour: 12 },
  { key: 'evening', label: '傍晚', hour: 17.5 },
  { key: 'night', label: '夜晚', hour: 22 }
];
const HOUR = 60 * 60 * 1000;
const UTC_OFFSET_MINUTES = 480;
// 组件对未完成的场景最多等待 20 秒，超过后仍未显示多半是图片缺失。
const LOAD_TIMEOUT_MS = 21000;

// 取北京时间今天的指定时刻；组件按 presentation.holdTime 固定光照，便于检查各时段素材。
function holdTimeAt(hour) {
  const offset = UTC_OFFSET_MINUTES * 60 * 1000;
  const midnight = Math.floor((Date.now() + offset) / (24 * HOUR)) * 24 * HOUR - offset;
  return midnight + hour * HOUR;
}

Page({
  data: {
    weather: null,
    presentation: null,
    skyHeight: 320,
    sceneLabel: '',
    periodLabel: '',
    statusText: ''
  },

  onLoad(options = {}) {
    const windowInfo = typeof wx.getWindowInfo === 'function' ? wx.getWindowInfo() : {};
    const periodIndex = PERIODS.findIndex(period => period.key === options.period);
    this._sceneIndex = Math.max(0, SCENES.indexOf(options.scene));
    this._periodIndex = periodIndex < 0 ? 1 : periodIndex;
    this.setData({ skyHeight: Math.round((Number(windowInfo.windowHeight) || 640) * 0.6) });
    this.applyWeather();
  },

  onUnload() {
    clearTimeout(this._statusTimer);
  },

  applyWeather() {
    const scene = SCENES[this._sceneIndex];
    const period = PERIODS[this._periodIndex];
    // 每次切换都生成新的 fetchedAt，组件回报时原样带回；据此区分本次请求与切换动画结束时才回报的上一个场景/时段。
    const fetchedAt = new Date().toISOString();
    this._requestedAt = fetchedAt;
    this.setData({
      // fetchedAt 取当前时间以通过有效期判断；风速、云量、降水强度取中等值。
      weather: {
        enabled: true, scene, fetchedAt, utcOffsetMinutes: UTC_OFFSET_MINUTES,
        windSpeed: 3, cloudCover: 0.65, precipitationIntensity: 3
      },
      presentation: { holdTime: holdTimeAt(period.hour), restore: false },
      sceneLabel: SCENE_LABELS[scene],
      periodLabel: period.label,
      statusText: '加载中'
    });
    clearTimeout(this._statusTimer);
    // 本次请求显示成功或报告失败时会清除计时器；到期仍未清除（包括停在“切换中”）说明图片缺失或加载过慢。
    this._statusTimer = setTimeout(() => {
      this.setData({ statusText: '加载超时，图片可能缺失' });
    }, LOAD_TIMEOUT_MS);
  },

  nextScene() {
    this._sceneIndex = (this._sceneIndex + 1) % SCENES.length;
    this.applyWeather();
  },

  nextPeriod() {
    this._periodIndex = (this._periodIndex + 1) % PERIODS.length;
    this.applyWeather();
  },

  // 组件在整幅场景的图片全部就绪后报告 visible:true；没有任何已显示场景时图片失败报告 visible:false。
  onAvailability(event) {
    const detail = event.detail || {};
    // 只认本次请求的 weather：旧场景或旧时段在动画结束时的回报只算“切换中”，不能提前清除超时。
    const shown = detail.visible && detail.weather && detail.weather.fetchedAt === this._requestedAt;
    if (shown || !detail.visible) clearTimeout(this._statusTimer);
    const statusText = !detail.visible ? '图片加载失败' : (shown ? '已显示' : '切换中');
    if (statusText !== this.data.statusText) this.setData({ statusText });
  }
});
