(function(root) {
  const core = typeof module !== 'undefined' && module.exports ? require('./sky-renderer') : root.WeatherSky;
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const MINUTE = 60000, HOUR = 60 * MINUTE;
  function smooth(start, end, value) {
    const t = clamp((value-start)/(end-start),0,1);
    return t*t*(3-2*t);
  }
  function timeOfDay(weather, now) {
    // Use the location's solar day; stale/missing astronomy falls back to local 06:00/18:00.
    const offset = Number.isFinite(weather.utcOffsetMinutes) ? weather.utcOffsetMinutes : 480;
    const midnight = Math.floor((now+offset*MINUTE)/(24*HOUR))*24*HOUR-offset*MINUTE;
    let sunrise = Date.parse(weather.sunrise), sunset = Date.parse(weather.sunset);
    const span = sunset-sunrise;
    const astronomical = Number.isFinite(span) && span >= 2*HOUR && span <= 23*HOUR
      && sunrise >= midnight && sunrise < midnight+24*HOUR;
    if (!astronomical) { sunrise = midnight+6*HOUR; sunset = midnight+18*HOUR; }
    const dayLength = sunset-sunrise;
    const dawnStart = sunrise-35*MINUTE, duskEnd = sunset+45*MINUTE;
    const morningEnd = sunrise+dayLength*0.375;
    const eveningStart = sunset-Math.min(2*HOUR,dayLength*0.25);
    const daylight = smooth(dawnStart,sunrise+25*MINUTE,now)*(1-smooth(sunset-10*MINUTE,duskEnd,now));
    // Independent continuous weights avoid color jumps at the four named period boundaries.
    const morning = daylight*(1-smooth(sunrise+Math.min(90*MINUTE,dayLength*0.15),morningEnd,now));
    const evening = smooth(eveningStart,sunset-5*MINUTE,now)*(1-smooth(sunset+10*MINUTE,duskEnd,now));
    const period = now < dawnStart || now >= duskEnd ? 'night'
      : now < morningEnd ? 'morning' : now < eveningStart ? 'noon' : 'evening';
    const solarProgress = clamp((now-sunrise)/dayLength,0,1);
    const sunVisibility = smooth(sunrise,sunrise+8*MINUTE,now)*(1-smooth(sunset-8*MINUTE,sunset,now));
    return {period,daylight,morning,evening,astronomical,solarProgress,sunVisibility};
  }
  const CLOUDS = [
    ['cloud-far-01',58,-8,180,0.32], ['cloud-lit-far-02',64,8,165,0.76],
    ['cloud-lit-mid-01',82,-12,126,0.58], ['cloud-lit-mid-02',78,18,114,0.24],
    ['cloud-lit-near-01',104,34,88,0.43], ['cloud-lit-near-02',92,24,78,0.8]
  ];
  const STORM = [
    ['cloud-storm-01',122,-28,124,0.42], ['cloud-storm-02',116,-14,102,0.8],
    ['cloud-storm-01',98,34,78,0.24]
  ];
  function cloudLayers(scene, light, wind, cover, url) {
    if (['fog','haze','dust'].includes(scene)) return [];
    const fair = scene === 'clear' || scene === 'cloudy';
    const lowStratus = [['cloud-far-02',160,-8,150,0.43],['cloud-far-02',174,28,128,0.76]];
    const templates = scene === 'clear' ? CLOUDS.slice(0,2) : fair ? CLOUDS : scene==='thunder' ? STORM
      : ['rain','sleet'].includes(scene) ? [STORM[0],STORM[2]] : lowStratus;
    const brightness = fair ? 0.32+0.68*light.daylight : 0.4+0.5*light.daylight;
    const warmth = fair ? light.evening*0.55+light.morning*0.12 : light.evening*0.08;
    return templates.map(([name,width,top,seconds,phase],i)=>{
      const duration = seconds/(0.8+wind*0.065);
      const opacity = scene === 'clear' ? 0.3 : fair ? (i<2?0.7:0.98)
        : ['overcast','snow','ice'].includes(scene) ? 0.32 : 0.78;
      const size = width*(scene==='cloudy' ? 0.68+cover*0.3 : 1);
      // Each full-width lane crosses the viewport independently; wrapping happens fully offscreen.
      return {id:i,src:url+name+'.png',style:'--cloud-width:'+size.toFixed(2)+'%;top:'+top+'%;'
        +'animation-duration:'+duration.toFixed(2)+'s;animation-delay:-'+(duration*phase).toFixed(2)+'s;'
        +'opacity:'+opacity+';filter:brightness('+brightness.toFixed(3)+') sepia('+warmth.toFixed(3)+');'};
    });
  }
  function landingAt(x, surface) {
    const card = surface.card;
    if (!card || x<card.left || x>card.right) return {x,y:surface.height-1,surface:'bottom'};
    const radius = card.radius, edge = Math.min(x-card.left,card.right-x);
    // The circle equation matches the card's rounded upper corners.
    const curve = edge<radius ? radius-Math.sqrt(Math.max(0,radius*radius-(radius-edge)*(radius-edge))) : 0;
    return {x,y:card.top+curve,surface:'card'};
  }
  function surfaceLayout(layout) {
    const width = clamp(Number(layout.width)||375,160,2400), height = clamp(Number(layout.height)||300,100,1600);
    const card = Number.isFinite(layout.cardTop) && Number.isFinite(layout.cardLeft) && Number.isFinite(layout.cardRight)
      && layout.cardRight>layout.cardLeft && layout.cardTop>0 && layout.cardTop<height ? {
        left:clamp(layout.cardLeft,0,width),right:clamp(layout.cardRight,0,width),top:layout.cardTop,
        radius:clamp(Number(layout.cardRadius)||0,0,(layout.cardRight-layout.cardLeft)/2)
      } : null;
    return {width,height,card};
  }
  function particlesFor(scene, wind, intensity, daylight, surface) {
    if (!['rain','thunder','snow','sleet','ice'].includes(scene)) return [];
    const snow = scene==='snow', count = snow ? 24 : scene==='thunder' ? 44 : 28+Math.round(intensity*12);
    return Array.from({length:count},(_,i)=>{
      const kind = snow || (scene==='sleet' && i%2===0) ? 'snow' : scene==='ice' ? 'ice' : 'rain';
      const depth = (i%4)/3, flake = kind==='snow';
      const duration = flake ? 6.8-depth*2.7 : kind==='ice' ? 1.8-depth*0.4 : 1.8-depth*0.5-intensity*0.15;
      const opacity = (0.42+depth*0.4)*(0.8+daylight*0.2);
      let x = ((i*37+7)%100)/100*surface.width;
      if (surface.card && i%8===0) x=surface.card.left*(0.25+(i%3)*0.25);
      if (surface.card && i%8===4) x=surface.card.right+(surface.width-surface.card.right)*(0.25+(i%3)*0.25);
      const landing = landingAt(x,surface), drift = 8+wind*3+depth*14;
      const width = flake?3+depth*3.5:kind==='ice'?2.4:1.3+depth*1.1;
      const height = flake?width:kind==='ice'?6+depth*5:20+depth*23;
      return {id:i,kind,landing,duration,impact:!flake,
        style:'left:'+x.toFixed(2)+'px;top:'+landing.y.toFixed(2)+'px;'
          +'--cycle-duration:'+duration.toFixed(2)+'s;--cycle-delay:-'+(i*0.47).toFixed(2)+'s;'
          +'--particle-opacity:'+opacity.toFixed(3)+';--particle-width:'+width.toFixed(1)+'px;'
          +'--particle-height:'+height.toFixed(1)+'px;--fall-start-y:-'+(landing.y+height+8).toFixed(2)+'px;'
          +'--fall-start-x:-'+drift.toFixed(1)+'px;--rain-angle:'+(-2-wind*0.65).toFixed(1)+'deg;'
          +'--splash-height:'+(kind==='ice'?7+depth*5:10+depth*9).toFixed(1)+'px;'
          +'--splash-spread:'+(5+depth*8).toFixed(1)+'px;--splash-size:'+(1.7+depth*1.2).toFixed(1)+'px;'};
    });
  }
  function snowEdges(scene,surface,url) {
    if (!['snow','sleet'].includes(scene)) return [];
    const card=surface.card, edges=[];
    if(card)edges.push({id:'card',left:card.left+card.radius*0.6,width:card.right-card.left-card.radius*1.2,top:card.top});
    const margin=card?Math.max(1,card.left):surface.width;
    edges.push({id:'bottom-left',left:0,width:margin,top:surface.height});
    if(card)edges.push({id:'bottom-right',left:card.right,width:surface.width-card.right,top:surface.height});
    return edges.filter(e=>e.width>0).map(e=>({id:e.id,src:url+'snow-ledge.png',
      style:'left:'+e.left+'px;width:'+e.width+'px;top:'+e.top+'px;height:'+(scene==='sleet'?15:22)+'px;'}));
  }
  function buildViewState(weather, now, baseUrl, layout = {}, allowStale = false) {
    // A retained background can be old, while its solar lighting still follows the current time.
    if (!core.isUsable(weather, allowStale ? Date.parse(weather && weather.fetchedAt) : now)) return null;
    const scene = weather.scene, light = timeOfDay(weather, now), day = light.daylight;
    const url = baseUrl.replace(/\/+$/, '')+'/', fair = scene==='clear' || scene==='cloudy';
    const wind = clamp(Number(weather.windSpeed)||0,0,20);
    const cover = clamp(Number.isFinite(weather.cloudCover)?weather.cloudCover:0.65,0.2,1);
    const intensity = clamp((Number(weather.precipitationIntensity)||0)/8,0,1);
    const surface = surfaceLayout(layout);
    const nightExposure = {overcast:0.4,rain:0.45,thunder:0.55,snow:0.36,sleet:0.45,ice:0.4,fog:0.4,haze:0.42,dust:0.45}[scene]||0.4;
    // 微信上传白名单没有 webp：不透明底图用 JPG，其余透明图层用 PNG。
    const base = url+(fair?'sky-noon':'weather-'+scene)+'.jpg';
    const skies = fair ? [
      {id:'morning',src:url+'sky-morning.jpg',opacity:light.morning},
      {id:'evening',src:url+'sky-evening.jpg',opacity:light.evening},
      {id:'night',src:url+'sky-night.jpg',opacity:1-day}
    ] : [];
    const clouds = cloudLayers(scene,light,wind,cover,url);
    const veils = ['dust','snow','sleet'].includes(scene) ? [0,1].map(i=>({
      id:i,src:url+(scene==='dust'?'dust-veil':'fog-veil')+'.png',
      style:'top:'+(i===0?2:44)+'%;--cloud-width:'+(i===0?140:170)+'%;'
        +'animation-duration:'+(i===0?95:65)+'s;animation-delay:-'+(i===0?48:14)+'s;'
        +'opacity:'+(scene==='dust'?0.7:0.3)+';filter:brightness('+(0.35+0.65*day).toFixed(3)+');'
    })) : [];
    const fog = scene==='fog', haze = scene==='haze';
    // Broad overlapping volumes never move completely offscreen like isolated clouds do.
    const mists = fog || haze ? [0,1,2].slice(0,fog?3:2).map(i=>({
      id:i,src:url+(fog?'fog-volume':'haze-volume')+'.png',
      style:'left:'+(-28+i*7)+'%;top:'+(-30+i*12)+'%;width:'+(150+i*12)+'%;height:'+(145+i*8)+'%;'
        +'opacity:'+((fog?0.68:0.4)-i*0.12).toFixed(2)+';filter:brightness('+((fog?0.5:0.45)+(fog?0.5:0.55)*day).toFixed(3)+');'
        +'animation-duration:'+((fog?36:92)+i*19)+'s;animation-delay:-'+(11+i*17)+'s;'
        +'--mist-travel:'+(i%2===0?7:-6)+'%;',
      imageStyle:i%2 ? 'transform:scaleX(-1);' : ''
    })) : [];
    const atmosphere = fog || haze ? {color:fog?'#bacbd4':'#b9ad96',opacity:(fog?0.12:0.08)+(fog?0.15:0.1)*day} : null;
    const bolts = scene==='thunder' ? [
      {id:0,src:url+'lightning-01.png',style:'--strike-delay:-12.4s;',imageStyle:'left:49%;top:-8%;width:45%;height:91%;'},
      {id:1,src:url+'lightning-02.png',style:'--strike-delay:-4.4s;',imageStyle:'left:21%;top:-12%;width:42%;height:86%;'}
    ] : [];
    // Keep the arc below navigation while traversing the full sky from left to right.
    const solarTop = Math.min(surface.height*0.6,Math.max(40,(Number(layout.navHeight)||88)+7));
    const solarBottom = Math.max(solarTop+24,(surface.card?surface.card.top:surface.height)-8);
    const sun = fair ? {
      high:url+'sun-high.png',low:url+'sun-low.png',opacity:light.sunVisibility,
      lowOpacity:1-smooth(0.12,0.5,Math.sin(Math.PI*light.solarProgress)),
      x:8+84*light.solarProgress,
      y:100*(solarBottom-(solarBottom-solarTop)*Math.sin(Math.PI*light.solarProgress))/surface.height
    } : null;
    const stars = fair ? Array.from({length:38},(_,i)=>({id:i,style:
      'left:'+(3+(i*37.31)%94).toFixed(2)+'%;top:'+(4+(i*i*17.67)%84).toFixed(2)+'%;'
      +'width:'+(1.4+(i%4)*0.5)+'px;height:'+(1.4+(i%4)*0.5)+'px;opacity:'+(0.55+(i%3)*0.18)+';'})) : [];
    const snow = snowEdges(scene,surface,url);
    const state = {
      signature:scene+'|'+url,validUntil:Date.parse(weather.fetchedAt)+HOUR,
      scene,period:light.period,daylight:day,base,skies,sun,clouds,veils,mists,atmosphere,bolts,stars,starsOpacity:1-day,snow,surface,
      snowBrightness:0.72+day*0.28,
      baseStyle:fair?'':'filter:brightness('+(nightExposure+(1-nightExposure)*day).toFixed(3)+');',
      morningOpacity:fair?0:light.morning*0.045,
      eveningOpacity:fair?0:light.evening*0.075,
      lightning:scene==='thunder',particles:particlesFor(scene,wind,intensity,day,surface)
    };
    state.assets = [...new Set([base,...skies.map(x=>x.src),...clouds.map(x=>x.src),...veils.map(x=>x.src),
      ...mists.map(x=>x.src),...bolts.map(x=>x.src),...snow.map(x=>x.src),...(sun?[sun.high,sun.low]:[])])];
    return state;
  }
  const api={buildViewState,timeOfDay,landingAt};
  if(typeof module !== 'undefined' && module.exports) module.exports=api; else root.WeatherSkyView=api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
