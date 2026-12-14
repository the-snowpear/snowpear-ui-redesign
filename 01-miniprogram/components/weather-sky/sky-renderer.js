/* Shared by the Mini Program canvas and the standalone visual verification page. */
(function (root) {
  const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
  const MINUTE = 60000;
  const SCENES = ['clear', 'cloudy', 'overcast', 'rain', 'thunder', 'snow', 'sleet', 'ice', 'fog', 'haze', 'dust'];
  function lightAt(weather, now) {
    const rise = Date.parse(weather.sunrise), set = Date.parse(weather.sunset);
    if (Number.isFinite(rise) && Number.isFinite(set) && rise < set && now > rise - 18 * 3600000 && now < set + 18 * 3600000) {
      const day = clamp((now - rise + 20 * MINUTE) / (40 * MINUTE))
        * clamp((set - now + 20 * MINUTE) / (40 * MINUTE));
      const twilight = clamp(1 - Math.min(Math.abs(now - rise), Math.abs(now - set)) / (20 * MINUTE));
      return { day, twilight };
    }
    const date = new Date(now + (Number(weather.utcOffsetMinutes) || 0) * MINUTE);
    const hour = date.getUTCHours() + date.getUTCMinutes() / 60;
    return { day: clamp((hour - 5.7) / 0.6) * clamp((18.3 - hour) / 0.6), twilight: 0 };
  }
  function assetNames(scene) {
    const base = scene === 'clear' || scene === 'cloudy' ? scene
      : ['rain', 'thunder', 'ice', 'sleet'].includes(scene) ? 'rain' : 'overcast';
    return [...new Set([base, ...(scene === 'clear' || scene === 'cloudy' ? ['night', 'twilight'] : []), 'cloud-layer', 'cloud-layer-night'])];
  }
  function isUsable(weather, now) {
    const age = now - Date.parse(weather && weather.fetchedAt);
    return !!weather && weather.enabled === true && SCENES.includes(weather.scene)
      && Number.isFinite(age) && age >= -MINUTE && age < 60 * MINUTE;
  }

  class SkyRenderer {
    constructor(canvas, options = {}) {
      this.canvas = canvas;
      this.context = canvas.getContext('2d');
      this.requestFrame = options.requestFrame || canvas.requestAnimationFrame.bind(canvas);
      this.cancelFrame = options.cancelFrame || canvas.cancelAnimationFrame.bind(canvas);
      this.now = options.now || Date.now;
      this.onExpired = options.onExpired || (() => {});
      this.fps = 30;
      this.quality = 1;
      this.elapsed = 0;
      this.images = {};
      this.particles = Array.from({ length: 120 }, () => ({ x: Math.random(), y: Math.random(), depth: Math.random(), phase: Math.random() * 6.28 }));
      this.resize(options.width || 375, options.height || 300, options.pixelRatio || 1);
    }
    resize(width, height, pixelRatio) {
      this.width = Math.max(1, width); this.height = Math.max(1, height);
      this.ratio = clamp(pixelRatio, 1, 2);
      this.canvas.width = Math.round(this.width * this.ratio);
      this.canvas.height = Math.round(this.height * this.ratio);
      this.context.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);
      if (this.weather) this.draw(1);
    }
    setWeather(weather, images) {
      if (this.weather === weather && this.images === images) { this.draw(1); return; }
      if (this.weather) this.previous = { weather: this.weather, images: this.images };
      this.weather = weather; this.images = images;
      this.transitionAt = this.elapsed;
      this.draw(this.previous ? 0 : 1);
    }
    start() {
      if (this.running || !this.weather) return;
      if (this.staticMode) { this.draw(1); return; }
      this.running = true; this.lastFrame = 0; this.lastPaint = 0;
      this.sampleStart = 0; this.sampleFrames = 0;
      this.frameId = this.requestFrame(time => this.tick(time));
    }
    stop() {
      this.running = false;
      if (this.frameId != null) this.cancelFrame(this.frameId);
      this.frameId = null;
    }
    dispose() { this.stop(); this.previous = null; this.images = {}; this.weather = null; }
    tick(time) {
      if (!this.running) return;
      if (!isUsable(this.weather, this.now())) { this.stop(); this.onExpired(); return; }
      if (!this.lastPaint || time - this.lastPaint >= 1000 / this.fps - 2) {
        const delta = this.lastPaint ? clamp((time - this.lastPaint) / 1000, 0, 0.1) : 0;
        this.elapsed += delta;
        this.lastPaint = time;
        this.draw(clamp((this.elapsed - this.transitionAt) / 0.8));
        this.sampleFrames++;
      }
      if (!this.sampleStart) this.sampleStart = time;
      if (time - this.sampleStart > 5000) {
        const measured = this.sampleFrames * 1000 / (time - this.sampleStart);
        if (measured < this.fps * 0.65) {
          if (this.fps === 30) { this.fps = 20; this.quality = 0.5; }
          else { this.staticMode = true; this.draw(1); this.stop(); return; }
        }
        this.sampleStart = time; this.sampleFrames = 0;
      }
      this.frameId = this.requestFrame(next => this.tick(next));
    }
    cover(image, alpha = 1) {
      if (!image || alpha <= 0) return;
      const scale = Math.max(this.width / image.width, this.height / image.height);
      const width = image.width * scale, height = image.height * scale;
      this.context.globalAlpha = alpha;
      this.context.drawImage(image, (this.width - width) / 2, (this.height - height) / 2, width, height);
      this.context.globalAlpha = 1;
    }
    scene(weather, images, opacity) {
      const ctx = this.context, w = this.width, h = this.height;
      const light = lightAt(weather, this.now()), scene = weather.scene;
      ctx.save();
      ctx.globalAlpha = opacity;
      // Composite each complete scene off a solid base, then fade the incoming scene over it.
      const fill = (color, alpha) => { ctx.globalAlpha = opacity * alpha; ctx.fillStyle = color; ctx.fillRect(0, 0, w, h); };
      const cover = (image, alpha = 1) => { this.cover(image, opacity * alpha); };
      fill('#162331', 1);
      const base = assetNames(scene)[0];
      cover(images[base]);
      if (scene === 'clear' || scene === 'cloudy') {
        cover(images.night, 1 - light.day);
        if (scene === 'cloudy') {
          // Cloud cover must also obscure stars at night, rather than vanish under them.
          cover(images.cloudy, (1 - light.day) * clamp(Number(weather.cloudCover) || 0.6, 0.45, 0.85));
          fill('#0b172b', (1 - light.day) * 0.32);
        }
        cover(images.twilight, light.twilight * (scene === 'cloudy' ? 0.55 : 0.8));
      } else fill('#060c17', (1 - light.day) * 0.65);
      if (scene === 'rain' || scene === 'thunder') fill('#101820', scene === 'thunder' ? 0.48 : 0.24);
      if (scene === 'haze') fill('#9e9990', 0.43);
      if (scene === 'dust') fill('#b29a70', 0.48);
      if (scene === 'fog') fill('#b5c0c6', 0.42 * light.day + 0.12);
      if (scene !== 'clear' && images['cloud-layer']) {
        const speed = 1.3 + clamp(weather.windSpeed || 0, 0, 20) * 0.15;
        for (let layer = 0; layer < 2; layer++) {
          const width = w * (1.25 + layer * 0.5), height = h * (1.05 + layer * 0.2);
          const offset = (this.elapsed * speed * (layer + 1) + width * (layer ? 0.42 : 0.08)) % width;
          ctx.globalAlpha = opacity * (0.95 - light.day * 0.35) * (layer ? 0.75 : 1);
          for (let tile = -1; tile <= 1; tile++)
            ctx.drawImage(images[light.day < 0.5 ? 'cloud-layer-night' : 'cloud-layer'] || images['cloud-layer'],
              tile * width + offset, -h * 0.16 + layer * h * 0.10, width, height);
        }
      }
      ctx.globalAlpha = opacity;
      this.precipitation(weather, opacity);
      // A soft top/left scrim protects the existing white navigation and clock text.
      const scrim = ctx.createLinearGradient(0, 0, w * 0.85, h);
      scrim.addColorStop(0, 'rgba(6,15,25,0.48)'); scrim.addColorStop(0.5, 'rgba(6,15,25,0.24)'); scrim.addColorStop(1, 'rgba(6,15,25,0.08)');
      ctx.globalAlpha = opacity; ctx.fillStyle = scrim; ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }
    precipitation(weather, opacity) {
      const scene = weather.scene;
      if (!['rain', 'thunder', 'snow', 'sleet', 'ice'].includes(scene)) return;
      const ctx = this.context, w = this.width, h = this.height;
      const heavy = ['307', '308', '310', '311', '312', '316', '317', '318', '402', '403', '410', '303', '304'].includes(weather.conditionCode);
      const strength = clamp((weather.precipitationIntensity || 0) / 8, 0.1, 1);
      const count = Math.min(120, Math.round((heavy ? 110 : 35 + 55 * strength) * clamp(w / 375, 0.7, 1.5) * this.quality));
      for (let i = 0; i < count; i++) {
        const p = this.particles[i], snow = scene === 'snow' || (scene === 'sleet' && i % 2 === 0);
        const speed = snow ? 0.03 + p.depth * 0.10 : 0.42 + p.depth * 0.8;
        const y = ((p.y + this.elapsed * speed) % 1) * (h + 30) - 15;
        const wind = clamp(weather.windSpeed || 0, 0, 20) * (snow ? 0.2 : 0.6);
        const phaseX = p.x + this.elapsed * wind / w + Math.sin(p.phase + this.elapsed * 0.5) * (snow ? 0.015 : 0);
        const x = ((phaseX % 1 + 1) % 1) * w;
        ctx.globalAlpha = opacity * (0.10 + p.depth * 0.30);
        ctx.fillStyle = '#ecf3f8'; ctx.strokeStyle = '#d3e0eb';
        ctx.beginPath();
        if (snow) { ctx.arc(x, y, 0.5 + p.depth * 1.5, 0, Math.PI * 2); ctx.fill(); }
        else {
          const length = (scene === 'ice' ? 4 : 9) + p.depth * 18;
          ctx.lineWidth = 0.4 + p.depth * 0.65;
          ctx.moveTo(x, y); ctx.lineTo(x + wind * 0.5, y + length); ctx.stroke();
        }
      }
      if (scene === 'thunder') {
        const flash = Math.max(0, Math.sin(this.elapsed * 0.23 + 1.7) - 0.996) * 10;
        ctx.globalAlpha = opacity * flash; ctx.fillStyle = '#c8d8e5'; ctx.fillRect(0, 0, w, h * 0.6);
      }
    }
    draw(mix = 1) {
      if (!this.weather) return;
      if (!this.previous) mix = 1;
      this.context.clearRect(0, 0, this.width, this.height);
      if (this.previous && mix < 1) this.scene(this.previous.weather, this.previous.images, 1);
      this.scene(this.weather, this.images, mix);
      if (mix >= 1) this.previous = null;
    }
  }
  const api = { SkyRenderer, lightAt, assetNames, isUsable };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.WeatherSky = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
