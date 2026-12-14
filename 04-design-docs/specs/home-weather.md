# 首页天气背景

维护日期：2026-10-14。本文描述当前工作区的实现与维护入口；以往故障定位、发布记录、素材方案和验证结果移至 [天气历史记录](archive/weather/home-weather-2026-10-14.md)。历史通过记录不代表本次重新验收或线上已更新。

## 当前结构

首页使用普通 `image/view` 与 CSS 动画绘制天气背景，业务内容位于其上方。背景不创建 Canvas 或视频；天气来源入口位于首页底部。

| 位置（相对项目根目录） | 职责 |
| --- | --- |
| `Senparc.Weixin.WxOpen.AppDemo/utils/home-weather.js` | 首页天气请求、缓存、定位与可见性协调 |
| `Senparc.Weixin.WxOpen.AppDemo/components/weather-sky/` | 主包共享的状态计算、素材分组与时间工具 |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/weather-sky/` | 天气分包中的实际组件 |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/` | 随分包发布的 PNG/JPG 素材 |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/WeatherSky` | 本地天气场景预览页，不调用实况接口 |
| `Senparc.Weixin.Sample.WxOpen/Services/Weather/` | 实况查询、场景映射、服务端缓存和凭据配置 |
| `tools/home-weather/` | 素材导出、离线检查与浏览器预览 |

`Home.json` 通过异步组件引用天气分包，`componentPlaceholder` 使用 `view`；`app.json` 在进入首页时预加载该分包。`project.config.json` 的 `packOptions.include` 明确包含天气图片目录。移动资源或改分包时同时检查这三处，遵循 [分包规范](wxopen-subpackage-guidelines.md)。

当前使用 31 张 PNG/JPG；旧的主包 `images/weather/*.webp` 和主包内 `weather-sky.*` 组件路径已退出。服务器 `wwwroot/weather/generated-v2/` 保留为素材导出来源及旧版本兼容，当前组件不从服务器下载图片。包体积随代码变化，以 `verify-assets.cjs` 的实际输出为准。

## 配置与发布

私有配置位于后端目录 `appsettings.Weather.local.json`，由 Git 忽略，不能放在 `wwwroot`。该文件在默认配置后加载，环境变量和命令行优先级更高；修改后需重启后端。服务器操作统一遵循 [server-operations.md](server-operations.md)。

| 环境变量 | 用途 |
| --- | --- |
| `Weather__Enabled` | 是否启用天气 |
| `Weather__ApiHost` | 和风专属域名，不带协议、端口或路径 |
| `Weather__ApiKey` | 服务端 API Key；有值时优先使用 |
| `Weather__DeveloperId` | JWT 的 `iss` |
| `Weather__ProjectId` | JWT 的 `sub` |
| `Weather__CredentialId` | JWT 的 `kid` |
| `Weather__PrivateKeyPath` | 静态目录与仓库之外的 Ed25519 PEM 私钥绝对路径 |

当前 `HomeWeatherOptions.IsConfigured()` 只检查启用开关、域名和 API Key/JWT 必需配置。`FreeTierVerifiedUntil` 已从源码移除，不再按人工维护的日期停用；`AccountId`、`MonthlyLimit` 也不参与当前天气请求的额度控制。无需创建 `HomeWeatherQuota` 表。

若目标服务器仍运行含有效期判断的旧 DLL，兼容处理和当时部署边界见历史记录的“持续启用”章节；应先核对实际版本，不能把工作区源码状态当作线上状态。

发布小程序时包含完整天气分包；需要更新服务端行为时按实际后端改动发布。历史记录中的“本轮无需更新 DLL”“同步 WebP 到服务器”等指令仅适用于当次任务。

## 数据与生命周期

- 接口为 `POST /api/HomeWeather/GetCurrent`；请求包含 `sessionId`、`latitude`、`longitude`、`coordinateType`、`locatedAt`（毫秒时间戳）。后端校验绑定员工会话、十四天活跃期限及五分钟内的定位结果。
- 后端实况缓存十分钟，地区信息缓存七天，日出日落按地点和当地日期缓存；相同网格的并发请求合并，失败后冷却两分钟。缓存与锁有数量上限。
- 首页复用已有定位流程，仅在可见且需要刷新时检查天气；天气定位不上传业务位置，也不注册持续定位监听。
- 上次成功背景保存在 `homeLastWeather:v1`，不包含账号标识或定位坐标。请求失败时保留可用背景并继续刷新；后端明确关闭天气时清空背景和缓存。
- 背景按地点时区、日出日落和当前时间区分早上、中午、傍晚与夜晚；天文数据无效时回退到当地 06:00/18:00。首页每分钟同步时钟，休眠恢复后校正天光。
- 组件按场景分组加载素材，保留当前与切换目标两幅场景。隐藏、滚离顶部或卸载时暂停动画及计时器，丢弃过时回调；失败时保留已显示背景。
- 场景映射以 `HomeWeatherService.MapScene` 为准；图层、太阳轨迹、云、雨雪和雾效以 `sky-view-state.js` 及分包组件为准。

## 验证入口

在项目根目录按改动范围执行：

```powershell
dotnet run --project tools/home-weather/WeatherChecks/WeatherChecks.csproj
node tools/home-weather/verify-lifecycle.cjs
node tools/home-weather/verify-component.cjs
node tools/home-weather/verify-first-entry.cjs
node tools/home-weather/verify-preview-page.cjs
node tools/home-weather/verify-assets.cjs
node tools/home-weather/verify-periods.cjs
node tools/home-weather/verify-source.cjs
```

浏览器预览单独启动：

```powershell
node tools/home-weather/preview-server.cjs
```

默认地址为 `http://127.0.0.1:8877`，可通过 `WEATHER_PREVIEW_PORT` 改端口。启动后再运行 `verify-visual.cjs`、`verify-scene-effects.cjs` 等视觉脚本。生成可独立打开的快照使用 `build-preview.cjs`；快照不会自动跟随源码更新。浏览器模拟不能替代微信真机表现。

素材维护使用 `prepare-bundled-assets.cjs` 导出小程序 PNG/JPG。生成来源见 `tools/home-weather/generated-assets.json`、`generated-refinements.json`、`generated-selected-prompts.json`；早期设计提示词见 [weather-generation-prompts.md](weather-generation-prompts.md)。
