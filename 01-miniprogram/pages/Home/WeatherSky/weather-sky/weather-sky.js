// 组件与天气图同在 WeatherSky 分包，首页经分包异步化（componentPlaceholder）加载；
// 纯计算模块留在主包，与首页天气管理器共用（分包可以引用主包 JS）。
const { buildViewState } = require('../../../../components/weather-sky/sky-view-state');
const { getAssetGroups, WEATHER_ASSET_ROOT } = require('../../../../components/weather-sky/weather-assets');
const TRANSITION_MS = 3000;

Component({
  properties: {
    weather: { type: Object, value: null },
    presentation: { type: Object, value: null },
    currentTime: { type: Number, value: 0 },
    active: { type: Boolean, value: false },
    pixelRatio: { type: Number, value: 1 },
    height: { type: Number, value: 300 },
    surface: { type: Object, value: null }
  },
  data: { layers: [], paused: true },
  observers: {
    active() { this.syncAnimation(); },
    currentTime() { this.updateWeather(); },
    // One page setData can change weather, height and landing surface together; rebuild once, not per field.
    'weather, height, surface, presentation'() { this.updateWeather(); }
  },
  lifetimes: {
    attached() {
      this._mounted = true;
      this.syncAnimation();
    },
    ready() { this._viewReady = true; this.syncAnimation(); },
    detached() { this._mounted = false; this.stopTimers(); }
  },
  pageLifetimes: {
    hide() { this._hidden = true; this.syncAnimation(); },
    show() { this._hidden = false; this.syncAnimation(); }
  },
  methods: {
    stopTimers() {
      // CSS 与清理计时器使用同一段可见时间，后台停留不消耗过渡进度。
      if (this._transitionTimer) {
        this._transitionRemaining = Math.max(0, this._transitionRemaining - (Date.now() - this._transitionStarted));
      }
      clearInterval(this._phaseTimer); this._phaseTimer = null;
      clearTimeout(this._transitionTimer); this._transitionTimer = null;
      clearTimeout(this._loadTimer); this._loadTimer = null;
      clearTimeout(this._effectsTimer); this._effectsTimer = null;
    },
    syncAnimation() {
      if (!this._mounted) return;
      const paused = this._hidden || !this.properties.active;
      if (this.data.paused !== !!paused) this.setData({ paused: !!paused });
      if (paused) this.stopTimers(); else this.updateWeather();
    },
    updateWeather() {
      if (!this._mounted || this._hidden || !this.properties.active) return;
      const weather = this.properties.weather;
      const presentation = this.properties.presentation || {};
      // 正在播放的目标不被测量、分钟回调或新数据打断；结束后再检查最新属性。
      if (weather && this._transitionRevision) { this.resumeTransition(); return; }
      // Lighting already refreshes once a minute; whole-minute time keeps repeated layout/asset
      // callbacks within a minute byte-identical, so commitState can skip them entirely.
      const heldTime = Number.isFinite(presentation.holdTime) ? presentation.holdTime : null;
      // 首页传入与时钟一致的时间，避免旧天气的校准偏移让天空停在其它时段。
      const currentTime = Number.isFinite(this.properties.currentTime) && this.properties.currentTime > 0
        ? this.properties.currentTime : Date.now() + (Number(weather && weather.clientClockOffset) || 0);
      const now = Math.floor((heldTime === null ? currentTime : heldTime) / 60000) * 60000;
      const state = buildViewState(weather, now, WEATHER_ASSET_ROOT,
        Object.assign({height:this.properties.height},this.properties.surface||{}), true);
      if (!state) {
        this.stopTimers(); this.setData({ layers: [] }); this._signature = '';
        this._desiredState = null;
        this._transitionRevision = null;
        this.triggerEvent('transition', {running:false});
        this.triggerEvent('availability', { visible: false }); return;
      }
      state.weather = weather;
      state.renderedAt = now;
      state.held = heldTime !== null;
      const groups = getAssetGroups(state);
      state.primaryAssets = groups.primary; state.assets = groups.all;
      if (!this._phaseTimer) this._phaseTimer = setInterval(()=>this.updateWeather(),60000);
      // Failed decoration can retry later without turning layout observers into a retry loop.
      if (this._failedRevision === this._revision && this._signature === state.signature
          && Date.now() < this._retryAfter) return;
      const current = this.data.layers[this.data.layers.length-1];
      this._desiredState = state;
      // 跨日释放缓存光照也走一次完整过渡；普通每分钟光照仍复用现有节点。
      const releaseLighting = current && current.ready && current.held && !state.held
        && ['period','daylight','morningOpacity','eveningOpacity','skies'].some(key => JSON.stringify(current[key]) !== JSON.stringify(state[key]));
      if (!current || this._signature !== state.signature || releaseLighting || this._failedRevision === this._revision) {
        clearTimeout(this._transitionTimer);
        clearTimeout(this._loadTimer); this._loadTimer = null;
        clearTimeout(this._effectsTimer); this._effectsTimer = null;
        this._signature = state.signature;
        const previous = this.data.layers.filter(layer=>layer.ready).slice(-1);
        const next = Object.assign({}, state, {
          revision:(this._revision || 0)+1, ready:false, baseReady:false, effectsMounted:false, sources:{},
          // 入场类先随隐藏节点挂载，图片完成时只解除暂停，避免先露出完整天气再起播。
          motion:previous.length ? 'enter' : 'initial', targetFair:state.scene === 'clear' || state.scene === 'cloudy'
        });
        this._revision = next.revision;
        this._assetLoads = { [next.revision]: new Set() };
        this._effectsStarted = false;
        this.setData({ layers:previous.concat(next) });
      }
      this.loadAssets(this._revision, state.primaryAssets);
      this.commitState(this._revision);
      this.watchLoad(this._revision);
    },
    assetsLoaded(revision, assets) {
      const loaded = this._assetLoads && this._assetLoads[revision];
      return !!loaded && assets.every(src=>loaded.has(src));
    },
    loadAssets(revision, urls) {
      const index = this.data.layers.findIndex(layer=>layer.revision===revision);
      if (index < 0 || revision !== this._revision) return;
      const layer = this.data.layers[index], sources = Object.assign({}, layer.sources);
      let changed = false;
      urls.forEach(url => {
        if (sources[url]) return;
        // Binding the package path starts local decoding, never an HTTP/cache download.
        sources[url] = url; changed = true;
      });
      if (changed) this.setData({ ['layers['+index+'].sources']:sources });
    },
    startEffects(revision) {
      if (!this._viewReady || !this._mounted || this._hidden || !this.properties.active) return;
      if (this._effectsStarted) { this.loadAssets(revision, this._desiredState.assets); return; }
      if (this._effectsTimer) return;
      // Give the first background and Home's content a paint before decoding large sprites.
      this._effectsTimer = setTimeout(() => {
        this._effectsTimer = null;
        if (!this._mounted || this._hidden || !this.properties.active || revision !== this._revision) return;
        this._effectsStarted = true;
        const index = this.data.layers.findIndex(layer=>layer.revision===revision);
        if (index < 0) return;
        this.setData({ ['layers['+index+'].effectsMounted']:true });
        this.loadAssets(revision, this._desiredState.assets);
      }, 80);
    },
    commitState(revision) {
      const index = this.data.layers.findIndex(layer=>layer.revision===revision);
      if (index < 0 || !this._desiredState || this._hidden || !this.properties.active || this._transitionRevision) return;
      const current = this.data.layers[index], state = this._desiredState;
      const primaryReady = this.assetsLoaded(revision, state.primaryAssets);
      const complete = this.assetsLoaded(revision, state.assets);
      // Preload a newly needed time-of-day plate under the existing zero-opacity node.
      // Keep the prior lighting until it decodes, preserving both the sky and cloud nodes.
      const next = Object.assign({}, complete || !current.ready ? state : current, {
        revision, sources:current.sources, baseReady:current.baseReady || primaryReady,
        ready:current.ready, effectsMounted:current.effectsMounted, motion:current.motion
      });
      const committed = () => {
        if (!this._mounted || this._hidden || !this.properties.active || revision !== this._revision) return;
        // setData 回调晚于新的属性观察器时，旧缓存的解码回调不能启动过时的入场。
        if (state !== this._desiredState) { this.commitState(revision); return; }
        if (primaryReady) {
          if (!current.baseReady) { clearTimeout(this._loadTimer); this._loadTimer = null; }
          this.startEffects(revision);
        }
        if (complete) this.finishTransition(revision);
        else this.watchLoad(revision);
      };
      // Layout observers and decode callbacks usually leave most of the layer untouched. Send only the
      // fields that differ, so a base-plate decode costs one flag instead of every particle/star style.
      const patch = {};
      Object.keys(next).forEach(key => {
        if (JSON.stringify(next[key]) !== JSON.stringify(current[key])) patch['layers['+index+'].'+key] = next[key];
      });
      if (!Object.keys(patch).length) { committed(); return; }
      this.setData(patch, committed);
    },
    watchLoad(revision) {
      if (this._loadTimer || !this._desiredState || this.assetsLoaded(revision, this._desiredState.assets)) return;
      this._loadTimer = setTimeout(()=>{
        this._loadTimer = null;
        if (this._mounted && !this._hidden && this.properties.active) this.failScene(revision);
      },20000);
    },
    onAssetLoad(event) {
      if (!this._mounted) return;
      const revision = Number(event.currentTarget.dataset.revision), layers = this.data.layers.slice();
      const index = layers.findIndex(layer=>layer.revision===revision);
      if (index < 0 || index !== layers.length-1) return;
      const loaded = this._assetLoads && this._assetLoads[revision];
      if (!loaded) return;
      const { asset } = event.currentTarget.dataset;
      if (!layers[index].sources[asset]) return;
      if (loaded.has(asset)) return;
      loaded.add(asset);
      if (this._hidden || !this.properties.active || this._failedRevision === revision || this._transitionRevision) return;
      const state = this._desiredState;
      // 夜间缓存改为白天目标时，主图完成后还需继续加载新需要的太阳等装饰。
      if (this.assetsLoaded(revision, state.primaryAssets)) this.commitState(revision);
    },
    notifyVisible(layer) {
      if (!this._mounted || this._hidden || !this.properties.active || !this.data.layers.some(current=>current.revision===layer.revision && current.ready)) return;
      if (this._visibleRevision === layer.revision && this._visibleWeather === layer.weather && this._visibleTime === layer.renderedAt) return;
      this._visibleRevision = layer.revision; this._visibleWeather = layer.weather;
      this._visibleTime = layer.renderedAt;
      this.triggerEvent('availability', { visible:true, weather:layer.weather, displayedAt:new Date(layer.renderedAt).toISOString() });
    },
    finishTransition(revision) {
      clearTimeout(this._loadTimer); this._loadTimer = null;
      const current = this.data.layers.find(layer=>layer.revision===revision);
      if (!current || this._transitionRevision) return;
      if (current.ready) { this.notifyVisible(current); return; }
      // 缓存只做冷启动预加载，不能在定位/API 尚未结束时先露出一次旧天气。
      if ((this.properties.presentation || {}).pending) return;
      const targetFair = current.scene === 'clear' || current.scene === 'cloudy';
      const patch = {};
      this.data.layers.forEach((layer,index) => {
        patch['layers['+index+'].ready'] = true;
        patch['layers['+index+'].targetFair'] = targetFair;
        if (layer.revision !== revision) patch['layers['+index+'].motion'] = 'exit';
      });
      this._transitionRevision = revision;
      this._transitionRemaining = TRANSITION_MS;
      this.triggerEvent('transition', {running:true});
      // 同一次提交挂上各组关键帧，延迟由 CSS 编排，图片逐张完成不会重新起播。
      this.setData(patch, () => this.resumeTransition());
    },
    resumeTransition() {
      if (!this._mounted || this._hidden || !this.properties.active || !this._transitionRevision || this._transitionTimer) return;
      if (!this._phaseTimer) this._phaseTimer = setInterval(()=>this.updateWeather(),60000);
      const revision = this._transitionRevision;
      this._transitionStarted = Date.now();
      this._transitionTimer = setTimeout(() => {
        this._transitionTimer = null;
        if (!this._mounted || this._hidden || !this.properties.active || this._transitionRevision !== revision) return;
        const current = this.data.layers.find(layer=>layer.revision===revision);
        if (!current) return;
        const stable = Object.assign({}, current, {motion:''});
        // 单层首进只清理状态字段，不整棵回写 layers，保持云节点及其慢速漂移时钟。
        const patch = this.data.layers.length === 1 ? {'layers[0].motion':''} : {layers:[stable]};
        this.setData(patch, () => {
          if (!this._mounted || this._transitionRevision !== revision) return;
          this._transitionRevision = null;
          if (this._hidden || !this.properties.active) return;
          this.notifyVisible(stable);
          this.triggerEvent('transition', {running:false});
          this.updateWeather();
        });
      }, this._transitionRemaining);
    },
    onAssetError(event) {
      if (!this._mounted) return;
      const revision = Number(event.currentTarget.dataset.revision);
      if (revision !== this._revision) return;
      const index = this.data.layers.findIndex(layer=>layer.revision===revision);
      if (index < 0) return;
      this.failScene(revision);
    },
    failScene(revision) {
      if (revision !== this._revision) return;
      this._failedRevision = revision;
      this._retryAfter = Date.now()+60000;
      clearTimeout(this._loadTimer); this._loadTimer = null;
      clearTimeout(this._effectsTimer); this._effectsTimer = null;
      if (this._hidden || !this.properties.active) return;
      const previous = this.data.layers.filter(layer=>layer.revision!==revision && layer.ready);
      if (previous.length) this.setData({ layers:previous });
      const visible = previous[0] || this.data.layers.find(layer=>layer.ready);
      if (visible) this.notifyVisible(visible);
      else this.triggerEvent('availability', {visible:false});
    }
  }
});
