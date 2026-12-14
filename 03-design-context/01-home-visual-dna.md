# 01 · Home 当前视觉 DNA（不可改动锚点）

> 采集对象：当前工作区活动首页；HEAD `0e6f96e`。采集日期：2026-11-29。本文是**源码级精确提取，不是真机像素验收，也不是新设计稿**。没有启动服务、连接开发者工具、调用真实接口、获取用户资料或读取旧 `design-previews/`。
>
> 自包含阅读包：本文 + [01a 全文样式/结构/动态参数参考](01a-home-style-reference.md) + `assets/home/`。01a 保留完整原始 WXSS、内嵌字库原串、当前 WXML 和视觉计算/交互代码摘录；所有复原所需值在包内，证据路径只是溯源，不要求下游回读源码。

## 0. 范围、证据写法与采集边界

下文代码证据路径相对 **`Senparc.Weixin.WxOpen.AppDemo/`**；例如 `pages/Home/Home.wxss:578–586` 的实际仓库路径是 `Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.wxss:578–586`。01a 的每个源块都另列完整仓库相对路径和原始行范围、SHA256。

表格中的统一缩写：`Home.js/Home.wxss/Home.wxml/Home.json`＝`pages/Home/`下同名文件；`auth-state.*`＝`components/auth-state/auth-state.*`；`sky-view-state.js/weather-assets.js/sky-renderer.js`＝`components/weather-sky/`下同名文件；“天气`.wxss/.wxml/.js`”＝`pages/Home/WeatherSky/weather-sky/weather-sky.*`。这是路径别名，不是省略包内必要内容。

| 已核实事实 | 当前证据 |
| --- | --- |
| 启动页是 `pages/Home/Home`，不是 `index` | `app.json:2–18` |
| Home 用自定义导航；页级背景四项均为 `#EEF1F5`，导航文字声明为 white；标题解码后为“服务工作台” | `pages/Home/Home.json:2–8` |
| Home 直接使用 2 个组件：`auth-state`、异步 `weather-sky`；后者 placeholder 为 `view` | `pages/Home/Home.json:9–15` |
| WeatherSky 分包实际承载组件和图片，Home 预下载 `network: all`；素材不从服务器下载 | `app.json:75–80,196–202`；`components/weather-sky/weather-assets.js:3–5` |
| **无底部 TabBar，也无 custom-tab-bar**：当前 `app.json` 没有 `tabBar` 配置；前端目录无该组件目录，Home 也无调用 | `app.json:1–222`；`pages/Home/Home.wxml:1–453`；`pages/Home/Home.js:1–2382` |
| **无 Home WXS、sticky 工具行、FLIP、抽屉拖拽或回弹机制**。这里只有固定导航、侧栏锚点滚动及 CSS 入场/过渡，不应借用其他业务页实现 | `pages/Home/Home.wxml:1–453`；`pages/Home/Home.js:1195–1203,1435–1666`；`pages/Home/Home.wxss:102–281` |
| 当前天气是 `view/image` 分层，不是 Canvas。`sky-renderer.js` 仅被复用 `isUsable` 校验函数；其中 Canvas 类、旧配色/粒子预算不生效 | `pages/Home/WeatherSky/weather-sky/weather-sky.js:1–5,66–67`；`components/weather-sky/sky-view-state.js:2,111–114`；`utils/home-weather.js:6` |
| 不存在跟随 OS 的完整深色主题切换。深色 Hero/导航与浅色正文同时存在；天气按太阳时段变化不等于 dark mode | `app.json:1–222`；`pages/Home/Home.wxss:3–14,578–586`；`components/weather-sky/sky-view-state.js:9–30` |

前端全局 `app.wxss` 只有 `.container`，Home 没用该 class，不能把它的 `padding:50rpx 0` 套到 Home。`app.json` 的全局蓝色窗口背景 `#D6E9FF / #EBF5FF / #C4DEFF` 被 Home 页级配置与 `page-meta` 覆盖；不是 Home 当前正文背景。证据：`app.wxss:1–10`；`app.json:204–212`；`pages/Home/Home.json:4–8`；`pages/Home/Home.wxml:4`。

## 1. 页面层级与显示字段（不是改造建议）

```text
page-meta：root/background #EEF1F5；只有 drawerToggleActive 时 overflow:hidden
home-page（relative，z=0，min-height:100vh，overflow-x:hidden）
├─home-weather-background（absolute，z=0，高 weatherHeight px，pointer-events:none）
│ └─weather-sky（仅 weatherSnapshot 非空；内部最多旧/新两幅场景）
├─home-top-nav-shell（fixed，z=18，statusBar/capsule 实测计算）
│ └─row：左菜单/× | 居中“服务工作台” | 与胶囊同宽的空白右侧
├─home-top-nav-placeholder（流内导航等高占位，z=1）
├─home-auth-shell（fixed z=100；鉴权未完成或正文尚未入场）
│ └─导航等高空白 + auth-state（checking/unavailable）
├─home-drawer-mask（按需挂载，fixed z=16，catchtouchmove）
│ ├─backdrop（独立暗化/模糊）
│ └─floating panel（navBarHeight+8px 起；79% 宽边界；safe-area 底）
│   ├─深色头像/姓名·部门/role/技术支持头
│   ├─10 项目录 scroll-view（当前项橙色激活）
│   ├─虚线撕口 + 退出登录/SIGN OUT/ESC
│   └─V2.4.0 / INTERNAL
├─isContentMounted 后的正文
│ ├─Hero（z=1）：头像/问候/“在岗”/部门|角色；HH:mm + ss；M月D日/星期X/工作日历
│ ├─stats-enter（z=3，-66rpx 叠上 Hero）：维修工程师 / 巡访营业 / 未阅公告
│ ├─待办概览：4 张横向轮播卡 + 液滴式索引点
│ ├─快捷入口：8 项，4 列 × 2 行；只有本人代办能显示数量徽标
│ ├─9 张 module-group：每组标题/说明/项数 + 4 列磁贴（共61项）
│ └─页脚“服务工作台 · 企业内部系统”；天气可见时附和风署名
├─pending-dialog（z=98；居中本人待办）
├─logout-dialog（z=100；居中退出确认）
└─location-dialog 声明（z=99，但当前 JS 不把 visible 置 true，实际走系统 wx.showModal）
page-container：尺寸0、透明、overlay=false、duration=0；只拦截系统返回
```

证据：`pages/Home/Home.wxml:4–453`；关键结构全文在 01a。姓名、部门、角色、头像、值班信息和统计来自正常资料/看板链路，本文只保留字段，不含真实账号标识或业务记录。

### 1.1 颜色/材质的有效状态索引（级联后）

| 状态/选择器组合 | **最终有效值与例外** | 证据 |
| --- | --- | --- |
| `.home-page` / `page` 常态 | 正文背景 `#EEF1F5`；默认文字 `#18222E`；Hero 为深色渐变；导航/占位为 `#0B1826` | `pages/Home/Home.wxss:3–14,103–163,578–595` |
| `!has-weather` | 天气背景 `visibility:hidden`；深色 Hero 的点阵、环、橙色光束可见 | `pages/Home/Home.wxss:25–54` |
| `weatherLoading || weatherVisible` → `.has-weather` | 导航变 `rgba(11, 24, 38, var(--weather-nav-opacity, 0))`；Hero 和占位 `background:transparent`；Hero 点阵 `::before`、rings、beam `display:none`。这些更高特异性规则胜过文件后部的基础 Hero 背景 | `pages/Home/Home.wxml:5,11`；`pages/Home/Home.wxss:41–54,578–595` |
| 上项且 `weatherDisplayed.scene` 为 `clear/cloudy` → `.has-fair-weather` | Hero 和导航标题加 `text-shadow:0 1px 2px rgba(13, 47, 79, 0.38)`；不是加整屏暗罩 | `pages/Home/Home.wxml:5`；`pages/Home/Home.wxss:56–60` |
| 天气 API disabled | 清空 snapshot/displayed，loading=false/visible=false，恢复非天气深色 Hero；不是长期保留天空 | `utils/home-weather.js:193–203` |
| `.stat-engineer/business/announcement` | 基础 `--stat-tint rgba(232,98,26,.06)` 被各类覆为 `.07`；accent 分别 `#E8621A/#159A91/#315F91` | `pages/Home/Home.wxss:870–921` |
| `.pending-card` 的内联 CSS 变量 | `--pending-color` 与 `--pending-accent` **都绑定 accentColor**；数值/去处理/徽标用较深 accent，不是原始 card.color。卡底仍白色，无 tintStrong/tintSoft 底渐变 | `pages/Home/Home.wxml:220–222`；`pages/Home/Home.wxss:1044–1138`；`pages/Home/Home.js:444–469` |
| `.module-group-title/count/icon` | 内联 `group.accent/bodyTint` 覆盖基础 CSS 的 `#18222E/#51637A/#EEF2F7/#46586E/#F1F4F8`；标题和计数/图标按九组色 | `pages/Home/Home.wxml:295–300,317`；`pages/Home/Home.wxss:1397–1465` |
| `.home-drawer-item.is-active` | 行 `color:#C74E0F;background:#FCEBDF;font-weight:600`；内部图标独立 `#E8621A`，箭头仍独立 `#B7C1CE`（不随行继承） | `pages/Home/Home.wxss:387–441` |
| `.home-drawer-item-hover` 与 active 同时存在 | active 的 `.home-drawer-item.is-active` 特异性较高，因此背景仍 `#FCEBDF`；普通 hover 才是 `#F2F5F9` | `pages/Home/Home.wxss:400–408` |
| `.pending-dialog-mask/.logout-dialog-mask.is-visible` | mask opacity 0→1，`blur(0)`→`blur(8rpx)`；面板各自 0→1 与 translate/scale 复位 | `pages/Home/Home.wxss:1537–1578,1848–1886` |
| `@media(max-width:360px)` | Hero左右padding=28rpx，问候28rpx，在岗pill隐藏；stat左右padding=12rpx；水印图标wrap108rpx、right -14rpx/bottom -18rpx、字形100rpx | `pages/Home/Home.wxss:2093–2122` |
| 天气 `prefers-reduced-motion:reduce` | 大部分天气分组 enter/leave 改160ms ease both；**例外**：`.is-entering.towards-fair .sky-base-group` 特异性更高，仍保留duration1800ms/delay400ms（名字仍sky-reveal）；云/粒子/雾/闪电/水花循环paused，闪电display:none；scene/image/sun/cloud transition取消，但stars/time-light/scrim和sun内部image未被此取消选择器覆盖。Home本体入场/轮播/索引点/对话框没有reduce分支 | `pages/Home/WeatherSky/weather-sky/weather-sky.wxss:20–25,40–50,69,109–116` |

### 1.2 未生效/不应误采为当前外观的内容

- `Home.js` 的 `heroStats.gradient`、`quickActions.gradient`、模块 `gradientFrom/gradientTo/cardTint/shadowTint/icon`、`pendingCards.tintStrong/tintSoft` 均没有被当前 WXML 绑定为外观；不能把这些旧彩色渐变当作当前卡底。当前模块 `bodyTint`、`accent` 生效。证据：`pages/Home/Home.js:444–729` 对照 `pages/Home/Home.wxml:178–329`。
- 模块模板里的旧 `badge:'01'` 等不是当前徽标显示源；当前绑定 `leftBadge/rightBadge`，由接口计数格式化。`greetIcon/greetPeriod/todayLabel/timeGlowStyle/timeShadowStyle` 明确已不在绑定内。证据：`pages/Home/Home.js:296–309,919–929`；`pages/Home/Home.wxml:320–321`。
- `user.drawerMetaText` 仍被组装，但 WXML 展示的是 `user.role`；不能把“中国，全国”加进当前抽屉。`home-drawer-tech` 只是 WXML 类名，无额外 WXSS，继承 `.home-drawer-meta`。证据：`pages/Home/Home.js:734–748`；`pages/Home/Home.wxml:65–68`。
- `auth-state` 的 `pageMode` 默认 false，Home 未传 page-mode。其 `.auth-page-*` 高层级页壳/返回箭头/标题不是 Home 激活外观；Home 用自己的 `home-auth-shell`。证据：`components/auth-state/auth-state.js:3–11`；`pages/Home/Home.wxml:36–39`。
- `location-dialog-*` WXSS/WXML 虽保留，但 `locationDialogVisible` 初始 false，相关 JS 只有 false 回写；`openLocationDialog` 实际调用 `wx.showModal`，系统模态框配色/字体由微信宿主决定。01a 保留这些声明但标为“非激活声明”。证据：`pages/Home/Home.js:1007–1011,1881–1943`；`pages/Home/Home.wxml:426–440`。
- 天气 `is-night`、`is-base-ready` 被生成/写入，但现有 WXSS 无对应专用视觉规则；最终 ready 才让整个 scene opacity=1。`WeatherSky/WeatherSky.*` 是独立验收页，不是 Home 挂载页面，其 `.weather-preview-*` 外观不纳入锚点。证据：`pages/Home/WeatherSky/weather-sky/weather-sky.wxml:3`；同目录 `.wxss:1–116`；`app.json:75–80` 与 Home `.json:11`。

## 2. 精确色值与语义

完整**可检索的色值 → 选择器 → 原行号**索引在 01a；以下为级联后语义主表。所有 alpha 都是源码原值，不以截图吸色代替。

### 2.1 基底、文字、描边与状态

| 用途/有效选择器 | 原值 | 状态说明 / 证据 |
| --- | --- | --- |
| page / home-page / auth shell / page-meta | `#EEF1F5` | 固定浅底；`Home.wxss:3–23`、`Home.wxml:4` |
| 主要正文/统计数/待办标题/分组基础标题/弹窗标题 | `#18222E` | `Home.wxss:9,963,1066,1397–1403,1615–1620` |
| 导航/Hero/白按钮字、快捷图标底内字、徽标字 | `#FFFFFF` | `Home.wxss:110,150,583,1317,1332,1481,1748` |
| 正文次级 / stat-label / pending-detail / 弹窗说明 | `#5C6B7D` | `Home.wxss:966–971,1091–1098,1622–1626,2011–2016` |
| 弱文本/说明/section-more/抽屉版本 | `#8C99A9` | `Home.wxss:559–569,1012–1015,1405–1413,1608–1613,1703–1711` |
| 快捷入口标签 | `#39465A` | `Home.wxss:1342–1353` |
| 模块磁贴标签 | `#3B4759` | `Home.wxss:1504–1517` |
| 页脚正文 / 分隔线 | `#A7B2C0` / `#D5DCE4` | `Home.wxss:1519–1534` |
| 天气署名/鉴权文字与spinner实线 | `#647282` | `Home.wxss:62–69`；`auth-state.wxss:8–18` |
| 白色主要卡面（不含深色头部） | `#FFFFFF` | stats/待办/quick/module/pending/logout/drawer主体；drawer/logout头为各自深色渐变，不能整卡涂白；`Home.wxss:263–291,858–868,1044–1055,1242–1250,1360–1367,1559–1573,1870–1881` |
| 主要卡边/统计分隔线/抽屉脚线 | `#E3E8EF` | 描边 `1rpx`；`Home.wxss:562,861,893,1050,1244,1362,2073` |
| 普通抽屉图标 / 箭头 / hover背景 | `#52637A` / `#B7C1CE` / `#F2F5F9` | `Home.wxss:400–441` |
| 信号橙：刷新/装饰/默认操作/右徽标 | `#E8621A` | 不是全局科技蓝；`Home.wxss:1001–1009,1026–1027,1333,1493,1749` |
| 橙色深文本 / 橙淡底 | `#C74E0F` / `#FCEBDF` | 抽屉激活/刷新/本人待办数字；`Home.wxss:404–408,1026–1027,1724–1725` |
| 在岗绿点 / 点光 | `#34D399` / `0 0 12rpx #34D399` | 文案“在岗”始终静态显示；`Home.wxss:736–742`；`Home.wxml:141–144` |
| 左徽标绿 | `#2FA36B` | `Home.wxss:1497–1502` |
| 通用柔和面板/取消按钮/关闭框 | `#F1F4F8` | `Home.wxss:1635–1636,1676–1677,2070–2074` |
| 抽屉遮罩/定位声明遮罩 | `rgba(9,16,26,0.48)` | 抽屉生效、定位自绘不激活；`Home.wxss:248,1774` |
| 本人待办/退出遮罩 | `rgba(9,16,26,0.42)` | `Home.wxss:1546,1857` |
| Hero 次级白字层次 | metadata `.62`、clock label `.42`、seconds `.5`、week `.58`、chevron `.4`，均 `rgba(255,255,255,alpha)` | `Home.wxss:744–820` |
| 在岗pill白字/底 | `rgba(255,255,255,.86)` / `rgba(255,255,255,.13)` | `Home.wxss:724–734` |
| 抽屉name/meta/头像描边 | `rgba(255,255,255,.94)` / `.52` / `.9` | `Home.wxss:335–377` |
| 退出条暖色 | label `#96351F`、meta `#BCA096`、power `#B04330`、plate `#F9E8E2`/`#F1D6CC`边、row `#F0E1DB`边；hover `#FCEFEA`/`#EBCFC5`边；ESC底 `#FBF7F4`/边`#E7D9D2`/字`#A9887C`；虚线`#D9E0E9` | `Home.wxss:443–557` |
| 退出确认账户块 | 底 `#F5F7FA`、边 `#E9EEF4`、label `#8C99A9`、value `#18222E` | `Home.wxss:2018–2046` |
| 鉴权spinner淡边 / 重试底/字/hover | `rgba(100,114,130,.18)` / `#18222E` / `#FFFFFF` / opacity`.75` | `components/auth-state/auth-state.wxss:11–29` |

> 此表内 `Home.wxss` / `Home.wxml` 仍指 `pages/Home/` 下同名文件，`auth-state.wxss` 指 `components/auth-state/`；完整路径索引见 01a，表内每个值均有原始声明全文。

### 2.2 数据驱动的实际色板

**统计卡**（`pages/Home/Home.wxss:908–921`）：engineer `#E8621A` + `rgba(232,98,26,.07)`；business `#159A91` + `rgba(21,154,145,.07)`；announcement `#315F91` + `rgba(49,95,145,.07)`。水印整体 opacity`.28`。

**待办卡**（`pages/Home/Home.js:444–469`；绑定 `pages/Home/Home.wxml:220–222`）：

| key / 显示标题 | 实际 accent＝数值/徽标/去处理 | 原 card.color（不直接作数值） | 实际 glowColor（徽标阴影） |
| --- | --- | --- | --- |
| arrange / 待安排事项 | `#1D4ED8` | `#3B82F6` | `rgba(59,130,246,0.12)` |
| online / 待在线受付 | `#6D28D9` | `#8B5CF6` | `rgba(139,92,246,0.12)` |
| arrival / 未到达派工 | `#B45309` | `#F59E0B` | `rgba(245,158,11,0.12)` |
| finish / 未完成派工 | `#B91C1C` | `#EF4444` | `rgba(239,68,68,0.12)` |

**快捷入口实色底**（不是 JS 保留的 gradient；`pages/Home/Home.wxss:1268–1308`）：

| key / 文案 | 背景 | 图像（显示57rpx×57rpx，均源图256×256 PNG RGBA） |
| --- | --- | --- |
| myPending / 本人代办 | `#E8621A` | `home-my-pending-icon.png` |
| calendar / 工作日历 | `#3B82C4` | `home-calendar-icon.png` |
| location / 我的位置 | `#3D9A6C` | `home-location-action-icon.png` |
| directory / 通讯簿 | `#7A6FD0` | `home-directory-icon.png` |
| help / 使用帮助 | `#3A9BB5` | `home-help-icon.png` |
| board / 留言板 | `#C98F2D` | `home-board-icon.png` |
| office / 办事处 | `#4A6A8A` | `home-office-icon.png` |
| profile / 我的信息 | `#C4677C` | `home-profile-icon.png` |

完整源路径：`images/Home_Icons/<文件名>`；副本：`assets/home/quick/<文件名>`。证据：`pages/Home/Home.js:27–34,520–530`。

**九组模块颜色**（标题、计数文本、图标字形＝accent；计数底/90rpx图标底＝bodyTint；`pages/Home/Home.js:533–729`；`pages/Home/Home.wxml:295–317`）：

| 组 / key | accent | bodyTint（原串） | 项数 / 说明 |
| --- | --- | --- | --- |
| 受理申请 / apply | `#0891B2` | `rgba(8,145,178,0.18)` | 4 / 维修、非维修、计划与部品 |
| 审核确认 / audit | `#3B82F6` | `rgba(59,130,246,0.18)` | 11 / 在线受理、派工、费用与合同审批 |
| 派工管理 / dispatch | `#F59E0B` | `rgba(245,158,11,0.18)` | 7 / 在线案件、派工查询与评分 |
| CRM / crm | `#8B5CF6` | `rgba(139,92,246,0.18)` | 6 / 客户跟进、计划与价格信息 |
| 台账管理 / finance | `#EF4444` | `rgba(239,68,68,0.18)` | 8 / 合同、收费单、发票与付款 |
| 部品管理 / parts | `#10B981` | `rgba(16,185,129,0.18)` | 5 / 部品、库存与出入库明细 |
| 休假考勤 / leaveAttendance | `#F472B6` | `rgba(244,114,182,0.18)` | 4 / 工作日历、休假申请与换休查询 |
| 资料文档 / document | `#06B6D4` | `rgba(6,182,212,0.18)` | 8 / 手册、维修总结与文献资料 |
| 其他 / other | `#6366F1` | `rgba(99,102,241,0.18)` | 8 / 系统查询、公告通知与辅助入口 |

## 3. 完整渐变、阴影、材质与叠放

01a 中的 WXSS **完整原文**是所有渐变、阴影和每层参数的规范参考；没有删减成 token。以下列主要实际组合及约束。

| 位置 | 完整字符串 / 叠放说明 | 证据 |
| --- | --- | --- |
| 非天气 Hero | `linear-gradient(180deg, #0B1826 0%, #0F2135 54%, #14334F 100%)` | `pages/Home/Home.wxss:578–586` |
| 抽屉头 / 退出确认头 | `linear-gradient(180deg, #0B1826 0%, #0F2135 58%, #14334F 100%)` | `pages/Home/Home.wxss:284–291,1899–1907` |
| Hero点阵 | `radial-gradient(circle at 1rpx 1rpx, rgba(255, 255, 255, 0.055) 1rpx, transparent 0)`；tile=`34rpx 34rpx`；没有外部纹理图 | `pages/Home/Home.wxss:588–595` |
| 两处头像圈 | `linear-gradient(135deg, #F4832F, #E15A10)`；Hero边白`.38`、抽屉边白`.9` | `pages/Home/Home.wxss:335–345,680–691` |
| Hero底光束 | `linear-gradient(90deg, transparent, rgba(232, 98, 26, 0.85) 28%, rgba(255, 158, 90, 0.96) 50%, rgba(232, 98, 26, 0.85) 72%, transparent)`；高3rpx；shadow=`0 0 22rpx rgba(232,98,26,.55)` | `pages/Home/Home.wxss:841–849` |
| 统计每格 | `linear-gradient(160deg, rgba(255, 255, 255, 0) 48%, var(--stat-tint) 100%)`；底部46×4rpx accent短线；shadow=`0 -4rpx 12rpx -4rpx var(--stat-accent)` | `pages/Home/Home.wxss:870–906` |
| 当前轮播索引滴 | `linear-gradient(90deg, #CF4F13 0%, #E8621A 58%, #F38A46 100%)`；shadow两层=`inset 0 1rpx 0 rgba(255,255,255,.34), 0 4rpx 10rpx -5rpx rgba(207,79,19,.58)` | `pages/Home/Home.wxss:1178–1195` |
| 抽屉退出条 | `linear-gradient(180deg, #FFFDFC 0%, #FBF5F2 100%)`；shadow=`inset 0 1rpx 0 rgba(255,255,255,.9)` | `pages/Home/Home.wxss:456–468` |
| 本人待办数字圆 | `linear-gradient(180deg, #FFF3EA 0%, #FCEBDF 100%)`；shadow两层=`inset 0 1rpx 0 rgba(255,255,255,.76), 0 4rpx 10rpx rgba(199,78,15,.08)` | `pages/Home/Home.wxss:1713–1729` |
| 本人待办顶光条 | `linear-gradient(90deg, transparent, #E8621A 28%, #FF9A5C 50%, #E8621A 72%, transparent)`；shadow=`0 0 18rpx rgba(232,98,26,.45)`；高5rpx | `pages/Home/Home.wxss:1580–1589` |
| 退出确认顶光条 | `linear-gradient(90deg, transparent, #B04330 28%, #E8765C 50%, #B04330 72%, transparent)`；shadow=`0 0 18rpx rgba(176,67,48,.5)` | `pages/Home/Home.wxss:1888–1897` |
| 退出确认电源圆 / 按钮 | `linear-gradient(135deg, #D86248, #A93222)` / `linear-gradient(180deg, #CF5138 0%, #A93222 100%)` | `pages/Home/Home.wxss:1944–1959,2076–2080` |
| 统计总卡 | `0 28rpx 52rpx -28rpx rgba(16,32,51,.28)` | `pages/Home/Home.wxss:858–868` |
| 快捷卡 / 模块卡 | `0 16rpx 34rpx -28rpx rgba(16,32,51,.3)` / `0 16rpx 36rpx -32rpx rgba(16,32,51,.34)` | `pages/Home/Home.wxss:1242–1250,1360–1367` |
| 抽屉浮卡 | `0 28rpx 72rpx -28rpx rgba(9,16,26,.6)` | `pages/Home/Home.wxss:263–277` |
| 待办/退出居中弹窗 | `0 48rpx 100rpx -34rpx rgba(9,16,26,.58)` | `pages/Home/Home.wxss:1559–1573,1870–1881` |
| Hero头像 / 抽屉头像 | `0 8rpx 24rpx rgba(0,0,0,.3)` / `0 8rpx 20rpx -10rpx rgba(232,98,26,.9)` | `pages/Home/Home.wxss:335–345,680–691` |

### 3.1 玻璃与 Backdrop Root 约束

- **玻璃只在遮罩模糊，不存在正文卡片折射玻璃**。当前正文卡是实色白。抽屉 mask 自身无 opacity/filter/backdrop-filter/background；它的首子层 `.home-drawer-backdrop` 用 `rgba(9,16,26,.48)` + `backdrop-filter:blur(8rpx)`（同时声明 `-webkit-`）固定终态，再只过渡 opacity。若给 mask 加 `blur(0)` 或 opacity，会改变 Backdrop Root，不能当同等结构。证据：`pages/Home/Home.wxss:227–258`。
- 导航壳没有 `backdrop-filter`；是背景 alpha 随滚动变化。抽屉打开时导航 z18 保持在 mask z16 上方，标题/×清晰，天空一起被其下方遮罩压暗；导航行 `pointer-events:none`，只有×恢复 auto，点标题可穿到 mask。证据：`pages/Home/Home.wxss:103–122,218–238`。
- 天气在抽屉打开时**继续播放**；抽屉不参与 `weatherActive` 计算。此时遮罩模糊会采样移动云。证据：`pages/Home/Home.wxml:6–8`；`utils/home-weather.js:97`；`docs/drawer-sheet-guidelines.md:116–126`。
- Home 只存在天气雪沿的 mask：`linear-gradient(90deg, transparent, #000 3%, #000 97%, transparent)`，双前缀；无 `mix-blend-mode`。点阵、环、光条、CSS电源符号均为原始样式，不另绘图片。证据：`pages/Home/WeatherSky/weather-sky/weather-sky.wxss:67`；`pages/Home/Home.wxss:488–509,588–669`。

### 3.2 层级（不是跨 stacking context 的绝对比较）

`home-page z0` 内：天气 absolute z0；普通 enter-block/placeholder/hero z1；统计 z3；侧栏 mask z16；fixed导航 z18；pending z98；location自绘声明 z99；auth与logout各z100。Hero内部用户和钟表z2；统计copy z1；徽标z2；索引滴z1。`enter-block` 的 opacity/transform 会形成合成/叠放上下文，不能只按内部数字跨层排序。天气每场景组内 z0..7（base/celestial/cloud/mist/discharge/scrim/water/snow），外层 scene 过渡不替代这些组次序。证据：`pages/Home/Home.wxss:6–23,26–35,80–87,103–113,231–277,671–677,763–770,852–868,1473–1488,1537–1573,1848–1881`；天气 `.wxss:1–38`。

## 4. 字体、字号与排版

### 4.1 字体栈的真实边界

- **正文/中文没有声明 font-family**，从微信宿主继承；不能把设计工具里的某种中文字体说成源码指定字体。OS/微信渲染器不同，实际字体、字面和基线会不同。
- `N`：`"Bahnschrift", "DIN Alternate", "Segoe UI", sans-serif`（钟表、统计、徽标、英文微标签/版本）。字体只声明名字，包内没有这些字体文件。
- `D`：`"DIN Alternate", "SF Pro Display", "Helvetica Neue", sans-serif`（本人待办数字圆）。同样依赖系统可用字体。
- `P`：`"Phosphor"`。`Home.wxss:1` 导入 `HomeIcons.wxss` 的内嵌 WOFF2；已原样放入 01a，并无损解码为 `assets/home/fonts/Phosphor-home.woff2`（非重绘、非替代字库）。
- 下表“继承”表示该属性没有在该选择器或其已知专用父级声明，仍由宿主/上级决定，不擅自填 400 或固定 line-height。图标轮廓不以系统 emoji 替代。

### 4.2 实际文字类别参数

单位未注明者为 rpx；行高 `1/1.2/…` 是无单位倍数。完整每条声明及位置在 01a；本表覆盖当前可见文本类别，非激活 location/auth-page 另见 01a 标记。

| 选择器 / 类别 | family | size | weight | line-height | letter-spacing | 原文件证据 |
| --- | --- | --- | --- | --- | --- | --- |
| `.home-top-nav-title` | 宿主 | 30 | 600 | 1 | 3 | `pages/Home/Home.wxss:143–154` |
| `.home-drawer-name` / `.home-drawer-meta`（含tech） | 宿主 | 26 / 18 | 600 / 继承 | 继承 | 继承 | `pages/Home/Home.wxss:359–377` |
| `.home-drawer-item-label` / arrow | 宿主 | 25 / 32 | active=600 / 继承 | 继承 / 1 | 1 / 继承 | `pages/Home/Home.wxss:404–441` |
| `.home-drawer-item-icon-text` | P | 34 | 继承 | 1 | 继承 | `pages/Home/Home.wxss:424–428` |
| `.home-drawer-logout-label` | 宿主 | 25 | 600 | 1.2 | 1 | `pages/Home/Home.wxss:518–524` |
| `.home-drawer-logout-meta` / ESC | N | 15 / 15 | 继承 | 1 | 3 / 1 | `pages/Home/Home.wxss:526–557` |
| `.home-drawer-foot` | N | 18 | 继承 | 继承 | 2 | `pages/Home/Home.wxss:559–570` |
| `.greeting` | 宿主 | 31；≤360px=28 | 600 | 1.3 | 1 | `pages/Home/Home.wxss:713–722,2099–2101` |
| `.duty-pill` | 宿主 | 18 | 继承 | 继承 | 继承 | `pages/Home/Home.wxss:724–734` |
| `.header-meta` | 宿主 | 21 | 继承 | 1.35 | 1 | `pages/Home/Home.wxss:744–754` |
| `.hero-chevron` | 宿主 | 36 | 继承 | 1 | 继承 | `pages/Home/Home.wxss:756–761` |
| `.hero-clock-label` | N | 16 | 继承 | 继承 | 5 | `pages/Home/Home.wxss:772–779` |
| `.hero-clock-value` | N | 70 | 600 | 1 | 4 | `pages/Home/Home.wxss:781–789` |
| `.hero-clock-seconds` | N（继承） | 28 | 500 | 1（继承） | 2 | `pages/Home/Home.wxss:791–797` |
| `.hero-date-main` / week | 宿主 | 24 / 20 | 600 / 继承 | 继承 | 1 / 继承 | `pages/Home/Home.wxss:810–820` |
| `.calendar-pill` / arrow | 宿主 | 18 / 22 | 继承 | 继承 / 1 | 1（箭头继承） | `pages/Home/Home.wxss:822–839` |
| `.stat-icon-text` | P | 112；≤360px=100 | 继承 | 1 | 继承 | `pages/Home/Home.wxss:937–942,2119–2121` |
| `.stat-value` / label | N / 宿主 | 40 / 20 | 600 / 继承 | 1 / 1.2 | 1 / 继承 | `pages/Home/Home.wxss:957–972` |
| `.section-title` / more | 宿主 | 28 / 20 | 600 / 继承 | 1.3 / 继承 | 1 / 继承 | `pages/Home/Home.wxss:991–1015` |
| `.refresh-text` | 宿主 | 22 | 600 | 1.2 | 继承 | `pages/Home/Home.wxss:1031–1036` |
| `.pending-label` / detail | 宿主 | 27 / 21 | 600 / 继承 | 继承 / 1.5 | 1 / 继承 | `pages/Home/Home.wxss:1062–1098` |
| `.pending-badge` | N | 20 | 600 | 继承 | 继承 | `pages/Home/Home.wxss:1070–1089` |
| `.pending-value` / unit | N / 宿主 | 52 / 19 | 700 / 继承 | 1 / 继承 | 1 / 继承 | `pages/Home/Home.wxss:1115–1128` |
| `.pending-go` / arrow | 宿主 | 24 / 52 | 600（箭头继承） | 1 | 继承 | `pages/Home/Home.wxss:1130–1148` |
| `.quick-icon-text`（仅缺imageSrc时） | 宿主 | 27 | 600 | 继承 | 继承 | `pages/Home/Home.wxss:1316–1320` |
| `.quick-badge` / label | N / 宿主 | 18 / 20 | 600 / 继承 | 29rpx / 1.3 | 继承 | `pages/Home/Home.wxss:1322–1353` |
| `.module-group-title` / note | 宿主 | 30 / 20 | 600 / 继承 | 1.25 / 1.4 | 1 / 继承 | `pages/Home/Home.wxss:1397–1413` |
| `.module-group-count` / value | 宿主 / N | 18 / 21 | 继承 / 600 | 继承 | 继承 | `pages/Home/Home.wxss:1415–1432` |
| `.module-icon-text` | P | 44 | 继承 | 1 | 继承 | `pages/Home/Home.wxss:1467–1471` |
| `.module-badge` / item-label | N / 宿主 | 17 / 20 | 600 / 继承 | 28rpx / 1.32 | 继承 | `pages/Home/Home.wxss:1473–1517` |
| `.page-footer` / weather-source | 宿主 | 18 / 20 | 继承 | 继承 / 1.5 | 2 / **0** | `pages/Home/Home.wxss:62–69,1519–1527` |
| `.pending-dialog-eyebrow` / title / subtitle | N / 宿主 / 宿主 | 16 / 32 / 22 | 继承 / 600 / 继承 | 继承 | 4 / 继承 / 继承 | `pages/Home/Home.wxss:1608–1626` |
| `.pending-dialog-close-text` | 宿主 | 36 | 继承 | 1 | 继承 | `pages/Home/Home.wxss:1640–1643` |
| `.pending-dialog-item-icon-text` | P | 31 | 继承 | 1 | 继承 | `pages/Home/Home.wxss:1681–1685` |
| `.pending-dialog-item-title` / note | 宿主 | 25 / 19 | 600 / 继承 | 继承 / 1.35 | 继承 | `pages/Home/Home.wxss:1697–1711` |
| `.pending-dialog-count-text` | D | 28 | 700 | 1 | 1 | `pages/Home/Home.wxss:1732–1739` |
| `.pending-dialog-btn-text` | 宿主 | 27 | 600 | 继承 | 2 | `pages/Home/Home.wxss:1758–1762` |
| `.logout-dialog-eyebrow` / title | N / 宿主 | 15 / 31 | 继承 / 600 | 继承 | 4 / 1 | `pages/Home/Home.wxss:1990–2005` |
| `.logout-dialog-message` | 宿主 | 23 | 继承 | 1.65 | 继承 | `pages/Home/Home.wxss:2011–2016` |
| `.logout-dialog-account-label` / value | 宿主 | 18 / 22 | 继承 / 600 | 继承 | 1 / 继承 | `pages/Home/Home.wxss:2030–2046` |
| `.logout-dialog-btn-text` | 宿主 | 26 | 600 | 继承 | 2 | `pages/Home/Home.wxss:2082–2091` |
| `.auth-state-text` / retry | 宿主 | 26 / 26 | 继承 | 1.65 / 2.6 | 继承 | `components/auth-state/auth-state.wxss:10,19–27` |

单行截断实际使用 `white-space:nowrap;overflow:hidden;text-overflow:ellipsis`，适用于导航、问候、metadata、抽屉name、快捷/模块标签、分组note、退出账户值等；pending-detail 只有 `min-height:62rpx` 与 overflow:hidden，没有 line-clamp，不能自行改成固定两行。证据：`pages/Home/Home.wxss:143–154,364–371,713–722,744–754,1091–1098,1342–1353,1405–1413,1504–1517,2037–2046`。

## 5. 几何、间距与设备适配

### 5.1 页面/卡片/工具结构的原单位

01a 包含**全部** margin/padding/gap/radius/width/height 原声明。下面是重建页面布局最容易漏掉的几何索引。

| 元素 | 原始几何值 | 证据 |
| --- | --- | --- |
| 导航row / title | gap18rpx；title左右padding18rpx；row与side尺寸由胶囊公式生成 | `pages/Home/Home.wxss:115–154` |
| 菜单按钮 | 外框为 capsuleHeight px 正方形；plate radius18rpx；三线34×3rpx，中线24rpx宽、margin-left -5rpx；三线中心Y偏移 -11/0/+11rpx | `pages/Home/Home.js:358–365`；`Home.wxss:165–216` |
| Hero | min-height318rpx；padding `24rpx 34rpx 104rpx`；overflow:hidden；≤360px左右变28rpx | `pages/Home/Home.wxss:578–586,2093–2097` |
| Hero avatar / user row | 圈92×92rpx，padding4rpx、border3rpx、border-box；user gap22rpx；greeting gap14rpx；metadata上距8rpx | `pages/Home/Home.wxss:671–754` |
| 在岗pill / dot | padding5rpx 14rpx、gap8rpx、radius999rpx；dot11×11rpx；≤360px整pill隐藏 | `pages/Home/Home.wxss:724–742,2103–2105` |
| Hero钟表 / 日期 | row上距38rpx；label下距10rpx；seconds左距10rpx；week上距6rpx；calendar-pill上距12rpx、padding6rpx 16rpx、gap5rpx、border1rpx、radius999rpx | `pages/Home/Home.wxss:763–839` |
| Hero装饰环 | 容器480×480rpx，top -68/right -136；环448/344/244/146rpx、边2rpx；signal344rpx、边5rpx、rotate(-40deg)；cross长448/厚2rpx | `pages/Home/Home.wxss:597–669` |
| 浮动统计总卡 | `.stats-enter margin:-66rpx 28rpx 0`；卡min-height120rpx、border1rpx、radius28rpx；每格等分min-width0 | `pages/Home/Home.wxss:852–884` |
| 统计格 | min-height120rpx、padding18rpx 16rpx 16rpx；copy top5rpx；divider上下18rpx、宽1rpx；accent条left16rpx、46×4rpx；label上距5rpx | `pages/Home/Home.wxss:870–906,944–972` |
| 统计水印 | wrap122×122rpx、right -12/bottom -22rpx；字112rpx；小屏wrap108、right -14/bottom -18、字100rpx | `pages/Home/Home.wxss:923–942,2107–2121` |
| 通用section | margin `36rpx 28rpx 0`；section-bar下距18rpx；quick-section-bar下距10rpx；title左padding18rpx，竖条6rpx宽、top/bottom5rpx、radius4rpx | `pages/Home/Home.wxss:975–1010` |
| 刷新 | min-height52rpx、padding0 20rpx、radius999rpx | `pages/Home/Home.wxss:1017–1036` |
| 待办swiper / 卡片 | swiper高232rpx、overflow:visible；next-margin132rpx；每卡height100%、右margin16rpx、padding25rpx 27rpx 22rpx、border1rpx、radius28rpx | `pages/Home/Home.wxml:209–217`；`Home.wxss:1039–1055` |
| 待办细节 | label右padding70rpx；badge top22/right24、min-width38、高38、padding0 11、radius999；detail上距12/min-height62；footer左右27/bottom25；unit左6；go gap12；文字translateY(-8rpx)作光学对齐 | `pages/Home/Home.wxss:1062–1148` |
| 索引点 | 容器96×24rpx、margin18rpx auto 0、padding0 8rpx、gap16；普通dot8×8；blob24×10rpx，top50%，JS translate(index×24rpx,-50%) | `pages/Home/Home.wxss:1150–1239`；`Home.js:473–478` |
| 快捷卡/单项 | 卡padding28rpx 12rpx 24rpx、border1、radius28；每项25%宽、padding14rpx 0；icon88×88、radius27；image57×57；label上11 | `pages/Home/Home.wxss:1242–1353` |
| 快捷徽标 | top -10/right -12；min-width32、高32；padding0 8；border3白；radius999 | `pages/Home/Home.wxss:1322–1340` |
| module-group | padding26rpx 24rpx 28rpx、border1、radius28、border-box；head gap18；copy左padding8；note上8；count上2/padding6 16/gap4/radius999 | `pages/Home/Home.wxss:1356–1432` |
| 模块网格/磁贴 | grid上距16；item25%宽/padding14 0；icon90×90/radius26；label上11/padding0 3；badge min-width31/high31/padding0 7/border3/radius999；左右badge各top -9、left或right -13 | `pages/Home/Home.wxss:1434–1517` |
| 页脚 | padding48rpx 0 70rpx；线62×1rpx、下距18；天气署名上距12 | `pages/Home/Home.wxss:62–69,1519–1534` |
| 抽屉浮卡 | left24rpx；width `calc(79% - 24rpx)`；top navHeight+8px；bottom `calc(12rpx + env(safe-area-inset-bottom, 0px))`；radius32rpx；flex column | `pages/Home/Home.wxss:263–277`；`Home.js:365` |
| 抽屉头 | padding32rpx 30rpx 34rpx；品牌gap18；avatar68×68/padding3/border3/box-sizing:border-box；meta上6；rings容器310rpx、top -92/right -100、环290/204/116、边2 | `pages/Home/Home.wxss:284–377` |
| 抽屉目录 | list flex1/min-height0/padding16 16 24rpx；row min-height78/padding0 16/radius18/gap18；icon42×42；label flex1 | `pages/Home/Home.wxss:379–441` |
| 抽屉退出/脚 | session padding6 16 10；虚线上方border1、margin0 14 14；row min-height88/padding12 16/border1/radius20/gap16；plate52×52/边1；ESC min-width60/high34/padding0 10/边1、底3/radius10；foot padding20 30/顶边1 | `pages/Home/Home.wxss:443–570` |
| 本人待办mask/面板 | mask padding40rpx 30rpx；panel width100%/max640/max-height80vh/padding36 30 28/radius32；head gap20；close52×52/radius16；list max-height50vh/上距22 | `pages/Home/Home.wxss:1537–1649` |
| 本人待办item/按钮 | item min-height86/padding14 4/底边1/gap16；icon62×62/radius18；note上5；count圆54×54/padding0/radius50%；button高82/上24/radius22 | `pages/Home/Home.wxss:1651–1762` |
| 退出确认面板 | mask padding40 30；panel width100%/max620/radius32；head padding36 30 30/gap20；power64×64/边3；body padding28 30 30；account上22/padding16 18/边1/radius16/gap14；actions上26/gap16；按钮各flex1、高80/radius20 | `pages/Home/Home.wxss:1848–2080` |
| 鉴权状态 | padding120rpx 48rpx/gap28；spinner34×34/border3；retry padding0 40/radius40 | `components/auth-state/auth-state.wxss:1–30` |

> 表内缩写文件名仍按第0节路径根解析。未标单位的数字在该行均沿用 rpx，只有明确标 px/%/vh 或公式的项例外。

### 5.2 状态栏、胶囊、安全区的计算公式

来自 `pages/Home/Home.js:313–383`，完整函数在 01a。全部结果采用 **px（逻辑 CSS 像素）**，不是固定 rpx，也不是本文测出的设备值。

```text
fallback = {statusBarHeight:20, gap:6, sideInset:12, capsuleWidth:88, capsuleHeight:32}
screenWidth = Number(windowInfo.screenWidth || windowInfo.windowWidth) || 375
statusBarHeight = Number(windowInfo.statusBarHeight || appBaseInfo.statusBarHeight) || 20
capsuleHeight/Width = 有效 menuButton.height/width（>0）否则32/88
gap = menuButton.top >= statusBarHeight ? max(6, menuButton.top-statusBarHeight) : 6
sideInset = menuButton.right > 0 ? max(12, screenWidth-menuButton.right) : 12
navRowHeight = gap*2 + capsuleHeight
navBarHeight = statusBarHeight + navRowHeight
shell = padding-top:statusBarHeight px; height:navBarHeight px
row = height:navRowHeight px; padding:gap px sideInset px
左右side = width:capsuleWidth px; height:capsuleHeight px
标题wrap / menu toggle高度 = capsuleHeight px；toggle宽也等于capsuleHeight
placeholder = navBarHeight px
drawerPanel.top = navBarHeight+8 px
weatherPixelRatio = min(2,max(1,windowInfo.pixelRatio||1))；异常catch=1
```

异常 fallback 推导：navRow=44px、navBar=64px、drawer.top=72px；**这只是代码兜底计算，不代表某台手机实测**。正常设备值来自 `wx.getMenuButtonBoundingClientRect/getWindowInfo/getAppBaseInfo`。自定义导航本身没有底部safe-area处理；抽屉底部才使用 `env(safe-area-inset-bottom,0px)`。Home底部无TabBar占位。

### 5.3 rpx 与天气 px 的适配边界

- 理想布局公式：`CSS px = rpx × windowWidth / 750`；物理像素理想值再乘 DPR。实际小程序编译器/布局引擎的逐值取整、分数像素和设备像素对齐可能产生差异，本文没有真机逐项测量，不能用理想值宣称实测像素。
- 示例仅为计算：windowWidth375 时28rpx→14 CSS px、390时→14.56、430时→16.0533…；radius28rpx与margin28rpx分别取整，不保证合成结果等于先求和后换算。
- 主页面绝大多数尺寸是 rpx；导航动态计算、天气太阳/星/粒子/落点参数是 **px**，不会自动按同一rpx比例缩放。天气组件像素比 property 目前没有进入 `buildViewState` 的尺寸计算，不应套用旧 Canvas 的 `canvas.width=width×ratio` 机制。证据：`pages/Home/WeatherSky/weather-sky/weather-sky.js:8–15,66–67`。
- 仅有一条 Home 宽度断点 `max-width:360px`；没有按角色或 OS 的额外几何断点。`prefers-reduced-motion` 仅天气组件实现。

## 6. 动效、状态触发、滚动与触摸

### 6.1 Home 本体完整参数索引

| 动效/反馈 | 参数与触发 | 证据 |
| --- | --- | --- |
| 正文首次入场 | `.enter-block` opacity0→1、translateY28rpx→0；`opacity 500ms ease, transform 500ms cubic-bezier(0.22,0.8,0.3,1)`；will-change opacity/transform。内容先mount，setData回调后 `wx.nextTick` 置isEntered；只首次，`_enteredOnce` 阻止刷新/回前台重播 | `pages/Home/Home.wxss:79–92`；`Home.js:1123–1147` |
| stagger | Hero0ms、统计100ms、待办200ms、快捷320ms；9组 `440+index×80ms`＝440/520/600/680/760/840/920/1000/1080；footer1160ms。最后块500ms结束理论1660ms（以各自class提交时刻为起点） | `pages/Home/Home.wxml:122,179,204,256,290,332` |
| 通用按下态 | card-hover/icon-hover/hero-press/nav-press=`opacity:.84;transform:scale(.97)`；WXML hover-stay-time80ms。配置了transition的可点单元通常为 `transform 120ms cubic-bezier(.32,.72,.28,1),opacity 120ms ease`；并非所有hover节点都有transition，完整声明见01a | `pages/Home/Home.wxss:94–100,165–171,671–677,870–884,1017–1029,1044–1055,1252–1262,1440–1450`；`Home.wxml` |
| 菜单↔× | 顶/底线translate到中心后rotate45deg/-45deg，中线opacity0；线transition=`transform 220ms cubic-bezier(.22,.61,.36,1),opacity 180ms ease` | `pages/Home/Home.wxss:180–216` |
| 侧栏打开 | visible先true、entered=false隐藏挂载；渲染回调后24ms entered=true。panel translateX(-120%)→0；backdrop opacity0→1；两者320ms `cubic-bezier(.22,.61,.36,1)`；`_drawerOpenSeq/_drawerMountPending` 防旧回调；关闭中再次点击可反转过渡 | `pages/Home/Home.js:953–957,1543–1585`；`Home.wxss:242–281` |
| 侧栏关闭 | 立即toggleActive=false/entered=false；320ms后visible=false。重复关闭不重置计时。immediate路径直接卸载。无drag阈值、无spring/rebound | `pages/Home/Home.js:1587–1632` |
| 背景滚动锁 | `page-meta.page-style` 仅跟drawerToggleActive；关闭开始即解除，不等320ms；mask保留期间catchtouchmove继续挡手势。菜单点击从关闭setData的onUnlocked回调执行pageScrollTo；没有fixed-root锁、没有关闭后滚动位置恢复 | `pages/Home/Home.wxml:1–4,43–54`；`Home.js:1587–1666` |
| 目录激活阈值 | `threshold=scrollTop+max(156,navBarHeight+72)`，顺序选最后一个 `sectionTop<=threshold`；测量sectionTop=rect.top+viewport.scrollTop；默认量测延迟90ms，ready120ms，打开30ms | `pages/Home/Home.js:1435–1505,1568` |
| 锚点滚动 | `max(0,targetTop-navBarHeight-12)` px；duration320ms；fixed导航始终固定，不存在滚到阈值才切sticky的第二套控件 | `pages/Home/Home.js:1645–1666` |
| 轮播 | circular/autoplay；interval3800ms、duration420ms、next-margin132rpx；change更新currentPending与索引滴translate(index×24rpx,-50%) | `pages/Home/Home.wxml:209–217`；`Home.js:473–478,1347–1353` |
| 索引dot | 普通 opacity.82；active opacity0/scale.45；transition `opacity 260ms ease, transform 320ms cubic-bezier(.22,1,.36,1)` | `pages/Home/Home.wxss:1163–1176` |
| 索引blob | transform过渡460ms `cubic-bezier(.4,0,.2,1)`；animation460ms同曲线、fill-mode both、默认单次。索引0..3分别切换四个同内容keyframes以重启：0/100%24×10/radius999；44%32×9/radius60%40%40%60%；70%24×10；86%23×11/radius47%53%52%48% | `pages/Home/Home.wxss:1178–1239` |
| 本人待办自动提示 | ready后420ms并且看板已返回；同次进页只提示一次；仅count>0的7类候选；空时自动silent，手动toast“当前没有本人待办” | `pages/Home/Home.js:23–24,758–825,1748–1779` |
| 本人待办/退出入场 | 先visible隐藏mount，渲染回调后24ms entered；mask opacity220ms ease、blur0→8rpx同220ms；panel opacity220ms ease、transform300ms `cubic-bezier(.32,.72,.28,1)`，起点translateY26rpx scale.94，终点0/1；无animation-fill-mode，因是transition | `pages/Home/Home.js:1669–1697,1796–1815`；`Home.wxss:1537–1578,1848–1886` |
| 本人待办条目 | opacity0→1、translateY14rpx→0；opacity220ms ease/transform300ms同上；delay=`110+index×45ms`，关闭delay0 | `pages/Home/Home.js:821–825`；`Home.wxml:357–358`；`Home.wxss:1651–1667` |
| 本人待办/退出关闭 | 先entered=false，260ms后visible=false（比panel声明300ms短40ms，**照录现状，不修正**）；pending点击条目180ms后导航；快速重开用animationId使旧回调失效 | `pages/Home/Home.js:1700–1725,1818–1875` |
| 底部确认按钮/退出按钮hover | opacity.86、scale.98；logout按钮transition opacity120ms ease/transform120ms ease；pending-btn无单独transition声明 | `pages/Home/Home.wxss:1753–1762,2054–2068` |
| 时钟 | 每1000ms仅setData变化字段；HH:mm、独立两位ss；weatherTime整分钟；hide停表/show重启 | `pages/Home/Home.js:286–310,1109–1120,1217–1246` |
| 鉴权spinner | `auth-state-spin 850ms linear infinite`，to rotate360deg；无额外delay/fill声明 | `components/auth-state/auth-state.wxss:11–30` |

**触摸/系统返回**：Home侧栏mask `catchtouchmove=noopTap`，panel只catchtap，不在整panel绑定touchmove，内部目录用 `scroll-view scroll-y enhanced show-scrollbar=false`。本人待办/退出mask只bindtap，未绑定catchtouchmove，也不参与page-meta锁，不能声称其拥有侧栏同等滚动锁。透明page-container用共享behavior在下一macrotask同步，返回按 logout→location声明→pending→drawer 优先关闭；没有永久disableSwipeBack。证据：`pages/Home/Home.wxml:43–89,340–341,387–392,443–453`；`pages/Home/Home.js:2364–2379`；`behaviors/overlay-back-intercept.js:69–108,116–135`。

## 7. 天气层完整视觉模型

### 7.1 场景/时段、资源依赖与样式

天气输入字段仅为背景用途：`enabled/scene/fetchedAt/sunrise/sunset/utcOffsetMinutes/clientClockOffset/windSpeed/cloudCover/precipitationIntensity/displayedAt`；未采真实坐标或接口响应。有效新数据需 enabled=true、scene属于11类、age≥-60,000ms且age<3,600,000ms。已显示背景允许保留过期图，并按当前时间更新光照。证据：`utils/home-weather.js:17–25,115–120`；`components/weather-sky/sky-renderer.js:23–27`；`sky-view-state.js:111–114`。

| scene | 底图 | 活动层/数量；时间变体 | 证据 |
| --- | --- | --- | --- |
| clear | sky-noon.jpg + morning/evening/night混合 | 2云（far-01/lit-far-02）、太阳high/low、38星；无降水 | `components/weather-sky/sky-view-state.js:32–59,122–128,153–173` |
| cloudy | 同上 | 6云（CLOUDS全组）、太阳high/low、38星；无降水 | 同上 |
| overcast | weather-overcast.jpg | 2低层云（far-02复用）；无星/太阳 | `sky-view-state.js:44–52,120–128` |
| rain | weather-rain.jpg | 2 storm-01云；28..40雨粒子（随intensity） | `sky-view-state.js:37–46,77–99` |
| thunder | weather-thunder.jpg | 3 storm云（01/02/01）、2闪电；44雨粒子 | `sky-view-state.js:37–46,77–99,146–149` |
| snow | weather-snow.jpg | 2低层云；2 fog-veil；24雪粒子；雪沿最多3条 | `sky-view-state.js:77–109,129–134` |
| sleet | weather-sleet.jpg | 2 storm-01云；2 fog-veil；28..40雨雪交错粒子；雪沿最多3条（15px高） | 同上 |
| ice | weather-ice.jpg | 2低层云；28..40冰粒子 | `sky-view-state.js:44–52,77–99` |
| fog | weather-fog.jpg | 3 fog-volume雾体，atmosphere `#bacbd4`；无云独立飞行/降水 | `sky-view-state.js:135–145` |
| haze | weather-haze.jpg | 2 haze-volume雾体，atmosphere `#b9ad96`；无独立云/降水 | 同上 |
| dust | weather-dust.jpg | 2 dust-veil飞行帷幕；无降水 | `sky-view-state.js:129–134` |

四个命名时段是 `morning/noon/evening/night`，**不是固定6/12/18点硬切换素材**。精确公式在01a的 `timeOfDay`：

```text
offset = 有限 utcOffsetMinutes，否则480；以当地太阳日算 midnight
日出/日落跨度须在2h..23h，且sunrise在当日本地日内，才采用天文值
否则 sunrise=当地06:00，sunset=18:00
dawnStart=sunrise-35min；duskEnd=sunset+45min
morningEnd=sunrise+dayLength×0.375
eveningStart=sunset-min(2h,dayLength×0.25)
night = now<dawnStart 或 now>=duskEnd；其余按morningEnd/eveningStart分段
smooth(a,b,x)：t=clamp((x-a)/(b-a),0,1)，返回t²(3-2t)
daylight=smooth(dawnStart,sunrise+25min,now)×(1-smooth(sunset-10min,duskEnd,now))
morning=daylight×[1-smooth(sunrise+min(90min,dayLength×.15),morningEnd,now)]
evening=smooth(eveningStart,sunset-5min,now)×[1-smooth(sunset+10min,duskEnd,now)]
```

源证据：`components/weather-sky/sky-view-state.js:3–30`。`night`/`daylight`为连续光照计算，不触发OS暗主题。

**本地fallback完整渐变**（`components/weather-sky/weather-assets.js:7–20`）：

- morning：`background:linear-gradient(180deg,#466f94,#a5bbc7);`
- noon：`background:linear-gradient(180deg,#3879b1,#8eafc4);`
- evening：`background:linear-gradient(180deg,#595d85,#b78e82);`
- night：`background:linear-gradient(180deg,#172d49,#39506b);`
- daylight>0 且非clear/cloudy：dust/haze用 `background:linear-gradient(180deg,#696657,#b4a78e);`，其余用 `background:linear-gradient(180deg,#526b7d,#9cabb4);`。

图片ready前先靠上述本地渐变，无网络图片占位假装已齐全。

### 7.2 天空自身的精确滤镜与透明度

源码完整公式/每个 `style` 生成串已装入01a（`components/weather-sky/sky-view-state.js:32–173`）；关键值如下：

- 云模板 `[name,width%,top%,baseSeconds,phase]`：
  - CLOUDS：`[cloud-far-01,58,-8,180,.32]`、`[cloud-lit-far-02,64,8,165,.76]`、`[cloud-lit-mid-01,82,-12,126,.58]`、`[cloud-lit-mid-02,78,18,114,.24]`、`[cloud-lit-near-01,104,34,88,.43]`、`[cloud-lit-near-02,92,24,78,.8]`。
  - STORM：`[cloud-storm-01,122,-28,124,.42]`、`[cloud-storm-02,116,-14,102,.8]`、`[cloud-storm-01,98,34,78,.24]`；低层云：`[cloud-far-02,160,-8,150,.43]`、`[cloud-far-02,174,28,128,.76]`。
  - wind clamp0..20；duration=`baseSeconds/(.8+wind×.065)`；delay=`-duration×phase`。cloudy宽度再乘`.68+cover×.3`，cover clamp.2..1（缺省.65）。brightness=fair`.32+.68×daylight`，否则`.4+.5×daylight`；sepia=fair `evening×.55+morning×.12`，否则`evening×.08`。透明度clear`.3`、cloudy前两层`.7`/其他`.98`、overcast/snow/ice`.32`、其他`.78`。
- 非晴底图brightness=`nightExposure+(1-nightExposure)×daylight`；nightExposure：overcast.4、rain.45、thunder.55、snow.36、sleet.45、ice.4、fog.4、haze.42、dust.45。
- fog/haze雾体：i从0起，left=`-28+i×7`%、top=`-30+i×12`%、width=`150+i×12`%、height=`145+i×8`%；opacity=fog`.68-i×.12` / haze`.4-i×.12`；brightness=fog`.5+.5×daylight` / haze`.45+.55×daylight`；duration fog`36+i×19`s/haze`92+i×19`s，delay=`-(11+i×17)s`，travel偶数7%/奇数-6%；奇数image `scaleX(-1)`。atmosphere opacity=fog`.12+.15×daylight` / haze`.08+.1×daylight`。
- dust/snow/sleet的两层veil：top2%/44%、width140%/170%、duration95s/65s、delay-48s/-14s；opacity dust.7/雪雨夹雪.3，brightness`.35+.65×daylight`。
- stars：38颗，直径`1.4+(i%4)×.5 px`＝1.4/1.9/2.4/2.9px；各自opacity`.55+(i%3)×.18`；整体opacity`1-daylight`；颜色`#e5edff`、shadow`0 0 3px rgba(212,230,255,.5)`；位置生成公式在01a。
- sun：120×120px，translate(-50%,-50%)，high/low原图384px；solarProgress=clamp((now-sunrise)/dayLength,0,1)，x=`8+84×progress`%；sunVisibility为日出/日落前后8min smooth乘积；弧线y、solarTop/Bottom及lowOpacity公式全文见01a，不是随意摆放太阳。
- 非fair天光叠层：morning `#ceddec` opacity=`morning×.045`，evening `#c79a76` opacity=`evening×.075`；fair时这两层opacity0，改用图片混合。
- 雪沿：snow高22px/sleet15px、translateY(-100%)；按统计卡顶与两侧底边生成；brightness=`.72+daylight×.28`。落点的圆角通过圆方程计算，不是矩形任意停落。

### 7.3 保护白字的遮光渐变（完整串）

来源：`pages/Home/WeatherSky/weather-sky/weather-sky.wxss:68–74`。同一属性中第一层渐变覆盖在第二层之上。

```css
/* 通用：fair时opacity=1-daylight；fog/haze时0；其他场景1 */
.sky-scrim {
  background: linear-gradient(180deg, rgba(3,7,12,0.36), transparent 33%, rgba(3,7,12,0.2) 65%, rgba(3,7,12,0.5)), linear-gradient(90deg, rgba(3,7,12,0.48), rgba(3,7,12,0.1) 64%, rgba(3,7,12,0.25));
}
/* clear/cloudy的本层opacity=daylight */
.sky-clear-scrim {
  background: linear-gradient(180deg, rgba(10,66,124,0.16), rgba(10,66,124,0) 32%, rgba(10,66,124,0.02) 65%, rgba(10,66,124,0.035)), linear-gradient(90deg, rgba(7,47,98,0.2), rgba(7,47,98,0.015) 62%, rgba(7,47,98,0.035));
}
.sky-cloudy-scrim {
  background: linear-gradient(180deg, rgba(20,48,83,0.18), rgba(20,48,83,0.025) 34%, rgba(20,48,83,0.045) 70%, rgba(20,48,83,0.065)), linear-gradient(90deg, rgba(17,41,70,0.23), rgba(17,41,70,0.02) 65%, rgba(17,41,70,0.1));
}
.sky-fog-scrim {
  background: linear-gradient(180deg, rgba(22,43,56,0.3), rgba(22,43,56,0.02) 36%, rgba(22,43,56,0.13)), linear-gradient(90deg, rgba(22,43,56,0.43), rgba(22,43,56,0.11) 64%, rgba(22,43,56,0.26));
}
.sky-haze-scrim {
  background: linear-gradient(180deg, rgba(48,44,36,0.3), rgba(48,44,36,0.02) 38%, rgba(48,44,36,0.15)), linear-gradient(90deg, rgba(48,44,36,0.42), rgba(48,44,36,0.08) 64%, rgba(48,44,36,0.24));
}
```

### 7.4 天气动画、粒子与生命周期

**循环与关键帧**完整原文在01a天气WXSS；以下给全部时序类型，不以“缓慢漂移”代替参数。

| 类型 | 参数 / 触发 | 证据 |
| --- | --- | --- |
| 第一次天空入场 | 全部motion-group `sky-reveal 3000ms ease both`；闪电组隐藏、循环暂停 | 天气`.wxss:15–19` |
| 更换天气入场 | base/scrim reveal1000ms ease both；朝fair时base改1800ms、delay400；celestial1200ms ease delay1800；cloud arrive1600ms `cubic-bezier(.22,.61,.36,1)` delay600；mist2200ms ease delay600；water/snow1200ms ease delay1800 | 天气`.wxss:20–27` |
| 旧天空退出 | celestial conceal900ms；cloud depart1800ms ease delay400；mist conceal1800ms ease delay400；water/snow conceal700ms；scrim conceal1000ms；均both。cloud arrive从translateX(-28%) opacity0到0/1；depart从0/1到translateX24%/0 | 天气`.wxss:28–38` |
| 图片/光照渐变 | sky-image opacity/filter1800ms linear；stars/sun/solar image/time light/scrim的opacity1800ms linear；cloud filter/opacity1800ms linear | 天气`.wxss:39–50,69` |
| 云 | sky-cloud-flight linear infinite；默认120s被内联duration/delay覆盖；from translate3d(calc(0% - var(--cloud-width)),0,0)到translate3d(100%,0,0)；每个lane独立，从屏外回卷 | 天气`.wxss:46–47,84`；`sky-view-state.js:41–59` |
| 雾 | sky-mist-drift ease-in-out infinite alternate，基础40s被内联duration覆盖；from translate3d(0,0,0) scale1→translate3d(var(--mist-travel),4%,0) scale1.06 | 天气`.wxss:51,106` |
| 雷电 | sky-lightning-strike17s linear infinite，两个delay -12.4s/-4.4s；0/88.9/91.8/100% opacity0，89.15%=.9，90.3%=.2；组在首进/进出时隐藏、暂停 | 天气`.wxss:18–27,53,107–108`；`sky-view-state.js:146–149` |
| 雨/冰/雪循环 | `sky-rain-fall` 或 `sky-snow-fall var(--cycle-duration) linear var(--cycle-delay) infinite`；i延迟=`-i×.47s`。depth=(i%4)/3；雪duration=6.8-depth×2.7s，冰1.8-depth×.4，雨1.8-depth×.5-intensity×.15；70%统一落点 | 天气`.wxss:56–64,85–105`；`sky-view-state.js:77–99` |
| 粒子几何/颜色 | width：雪3+depth×3.5px/冰2.4px/雨1.3+depth×1.1px；height雪同宽/冰6+depth×5/雨20+depth×23；opacity=(.42+depth×.4)×(.8+daylight×.2)；angle=-2-wind×.65deg。雨 `linear-gradient(transparent, rgba(213,229,243,.9))`；雪`#edf4fa`；冰`rgba(214,231,240,.8)` | 天气`.wxss:57–60`；`sky-view-state.js:77–99` |
| 水花/涟漪 | impact只在非雪粒子上；splash-size=1.7+depth×1.2px，spread=5+depth×8px，height冰7+depth×5/雨10+depth×9px；同循环时钟，70%开始、77.5/85/92.5/100%抛物线回落；rain才有ring。水花`#d7e9f5`；ring6×2px、1px `rgba(214,235,248,.8)`边、70%opacity.65，88/100% scale(2.6,.6)/opacity0 | 天气`.wxss:61–64,97–105`；`sky-view-state.js:91–98` |
| 页面/滚动暂停 | active=`shown && settled && scrollTop<weatherHeight`；scroll输入clamp非负；离开天空区域/后台暂停CSS循环与分组时钟；抽屉开不暂停。`weatherNavOpacity=min(1,round(scrollTop/80×20)/20)`，即约4px一档.05，80px到1 | `utils/home-weather.js:97,287`；天气组件`.js:37–52` |
| 全生命周期时序 | Home入场提交后settle600ms；未报告入场则fallback1500ms；startup最长30,000ms只交一个最终目标。天空测量80ms延迟/最多5次重试；主图片后等80ms再挂大型效果；加载20,000ms超时；失败60,000ms后可重试；两场景切换总清理时钟3000ms，后台停留不消耗剩余时间 | `utils/home-weather.js:10–15,98–149,238–268`；天气组件`.js:5,37–45,125–177,202–264` |

高度/落点不是写死300px：`weatherHeight=ceil(headerRect.height+homeNavBarHeight)`；surface记录页面宽、统计卡left/right、`cardTop=height+stats-enter.margin-top`、cardRadius；量测排除入场transform位移。surface缺失时按width375/height300兜底并不画卡片雪沿。源：`utils/home-weather.js:122–149`；`components/weather-sky/sky-view-state.js:60–76,101–109`。

首次过渡完成才发 `availability.visible=true`、写displayedAt并缓存真正画过的背景；过渡过程中不被分钟更新/新数据打断，结束后再处理最新属性。缓存holdTime先预解码，不在本轮定位/API结束前闪现一次旧天气；普通每分钟光照尽量复用节点。源：天气组件`.js:53–108,140–171,195–243`；`utils/home-weather.js:49–65,98–109,288–301`。

## 8. 图标体系与全部映射

### 8.1 资源/轮廓原则

- 快捷入口8图为原PNG，保留原始像素，不重新画SVG。图标容器88rpx，图像57rpx（aspectFit），文件256×256 RGBA。实际stroke已烘焙在PNG里，**没有可恢复的stroke-width或viewBox属性**；不能编造“2px描边”。
- 其余业务/目录/统计/待办图标为Phosphor字形，不是SVG。字库为WOFF2、7732字节、60个映射字形/总61glyph、unitsPerEm1024，head bbox=`0,-32,1025,928`，无SVG table；没有CSS stroke/viewBox。仅字体字号控制em框，glyph真实轮廓/advance由已复制的原字库决定。例如wrench advance1024/bbox96,32,928,864；users_three bbox32,63,992,768；bell bbox128,32,896,864；house bbox128,64,896,864（均font units，不是屏幕px）。依据：`pages/Home/HomeIcons.wxss:1–4`原WOFF2无损解析；原字库与SHA见资源清单。
- 菜单三线、×、电源符号是原CSS几何：抽屉power24×24rpx、3rpx边/顶部transparent，伪元素3×13rpx、top -5/left50%/margin-left -1.5；退出确认power glyph26×26rpx、伪元素高14rpx；箭头“›”/关闭“×”是宿主文字，非统一描边图标。证据：`pages/Home/Home.wxss:180–216,488–509,1961–1981`。

### 8.2 目录、统计与弹窗映射

| 使用位置 | 显示文案 / 字形codepoint | 证据 |
| --- | --- | --- |
| 统计3项 | 维修工程师 wrench U+E5D4；巡访营业 users_three U+E68E；未阅公告 bell U+E0CE | `pages/Home/Home.js:480–518` |
| 抽屉10项（按顺序） | Home house U+E2C2；受付申请 tray U+E4AA；审核确认 seal_check U+E606；派工管理 truck U+E4B4；CRM users_three U+E68E；台账管理 bookmarks U+E0EC；部品管理 package U+E390；休假考勤 calendar_check U+E712；资料文档 folders U+E260；其他 list_dashes U+E2F4 | `pages/Home/Home.js:940–950` |
| 本人待办候选7项（只显示count>0） | 部品审批 check_square U+E186；合同审批 scales U+E750；休假审批 calendar_x U+E10C；采购审批 shopping_cart U+E41E；付款审批 credit_card U+E1D2；本人未关闭派工 truck U+E4B4；未结束计划 calendar_plus U+E714 | `pages/Home/Home.js:758–825` |

注意抽屉文案是“**受付申请**”，分组标题是“**受理申请**”；快捷文案是“**本人代办**”，弹窗标题是“**本人待办**”，这里只照录当前代码，不校正。

### 8.3 全61个模块磁贴映射

同组的色板、90rpx容器、44rpx Phosphor字形统一，以下保留全部标签/顺序/字形，不采目标业务页样式。

| 分组 | 标签 → codepoint（顺序即当前布局） | 证据 |
| --- | --- | --- |
| 受理申请 4 | 维修受理 E5D4；新非维修 E236；新计划 E714；申请部品 E390 | `pages/Home/Home.js:547–552` |
| 审核确认 11 | 在线受付 E7EA；维修派工 E4CC；非维修确认 E606；计划审核 E712；部品审核 E186；合同审核 E750；费用确认 E3EC；无收费确认 ED40；采购审批 E41E；付款审批 E1D2；休假审批 E10C | `pages/Home/Home.js:566–578` |
| 派工管理 7 | 在线案件 E256；数坤派单 E4B4；派工查询 E30C；点检项目 E272；小黑板 E5FC；报销单 E3EC；派工评分 E46A | `pages/Home/Home.js:592–600` |
| CRM 6 | CRM E68E；计划 E714；F/P E266；联影价格 E478；Philips价格 E478；SIMENS价格 E478 | `pages/Home/Home.js:614–621` |
| 台账管理 8 | 合同 E23A；收费单 E3EC；发票 ED40；到款 EA8C；领用 EA4E；采购 E41E；付款 E1D2；数电发票 E32E | `pages/Home/Home.js:635–644` |
| 部品管理 5 | 部品查询 E390；库存查询 ECD4；出库部品 E198；维修部品 E2F2；DOA部品 E5D4 | `pages/Home/Home.js:658–664` |
| 休假考勤 4 | 工作日历 E10A；休假查询 E10C；休假申请 E504；换休查询 E094 | `pages/Home/Home.js:678–683` |
| 资料文档 8 | CANON XC E0E4；手册 E0E6；FSM E344；维修报告 E23A；MX-16 E758；AccessCT E2D6；HOLOGIC E4E0；公司文献 E00C | `pages/Home/Home.js:697–706` |
| 其他 8 | 微信认证 E40C；用户查询 E4D6；设备查询 E562；供应代理商 E470；产品查询 E418；公告通知 E324；使用帮助 E3E8；留言本 E34E | `pages/Home/Home.js:720–728` |

上表codepoint统一为Unicode `U+` 前缀；完整PH名称映射原文在01a。Home不使用getGreeting返回的日/月emoji图标，只有greetText绑定，因此不额外采emoji资源。

## 9. 显示条件、权限关联与失败/空态穷举

下列枚举覆盖 Home WXML 的13个 `wx:if` + 1个 `wx:else`、天气 WXML 的18个 `wx:if`，以及关键JS状态门。完整WXML在01a，便于逐条件检索。

| 分支/状态 | 当前显示/反馈（不扩展跨页业务） | 证据 |
| --- | --- | --- |
| 鉴权checking | 固定浅色auth shell；“正在进入...”+34rpx spinner；正文未mount；导航菜单不可用 | `pages/Home/Home.wxml:36–39`；`auth-state.wxml:13–16`；`Home.js:1534–1535` |
| authenticated但!isEntered | 仍由auth shell承接，并把auth-state传成checking；一次setData入场时撤壳，避免移位 | `Home.wxml:36–39`；`Home.js:1123–1147` |
| unauthenticated | 当前Home不提供未登录业务卡；auth helper跳员工登录页；若登录页打开失败转unavailable。Home auth-state对unauthenticated本身不画提示内容 | `utils/auth.js:344–363`；`components/auth-state/auth-state.wxml:13–16` |
| unavailable/鉴权网络失败 | shell内message或“暂时无法进入，请检查网络后重试”；重试按钮；force再鉴权 | 同上；`Home.js:1093–1095` |
| authenticated/普通显示 | 同一套3统计、4待办、8快捷、9组61模块；Home前端**没有按role裁剪模块/换色/换图**；role仅显示文本，范围差异由正常看板context/各目标页权限决定 | `Home.js:734–748,933–950,1403–1429`；`Home.wxml:178–329` |
| 看板首次请求未回 / 计数0 | 初始统计/待办显示“00”；快捷/模块角标为空不渲染；模块不因零计数消失。formatMetricValue=String(安全数字).padStart(2,'0')；徽标仅>0才有值，无“99+”截断 | `Home.js:389–405,751–755,903–938`；`Home.wxml:279,320–321` |
| 看板失败/刷新 | 保留已显示数据；初次可toast失败信息，silentFailure时无toast；session_invalid/bind_required交回登录链；刷新成功toast“已刷新”，不强制重播首次入场 | `Home.js:1363–1400` |
| 本人待办正数 / 空 | 七类仅count>0；total格式化为两位起；自动一次silentEmpty；手动空toast，不展示空白弹窗 | `Home.js:758–837,1748–1815` |
| 模块双角标 | leftBadge/rightBadge独立条件；左绿、右橙，0不显示。值由各类moduleCounts/pendingData映射，详见01a的原函数；没有“统一全员相同数量”的假设 | `Home.js:840–930`；`Home.wxml:320–321` |
| 头像 | user.avatarUrl为空用本地默认头像；远程失败先尝试lastStable，再默认；同一失败key防反复；正常头像来自资料/本地缓存，角色不限固定头像集合 | `utils/avatar.js:1,224–250`；`Home.js:1248–1294` |
| 技术支持 | 只在authenticated且techSupportLabel非空时加一行、selectable=true；接口上下文姓名/电话拼接，空为“暂无值班信息”。本包不保存任何真实值 | `Home.wxml:68`；`Home.js:1427–1428` |
| 日期/问候 | HH:mm/ss每秒更新；M月D日无前置0；星期日..六；问候h<6凌晨好，6..11早上好，12..17下午好，≥18晚上好。无周末/节假日额外颜色分支 | `Home.js:263–310` |
| weatherLoading但无snapshot | `.has-weather`成立；本地时间fallback渐变；无weather-sky节点；Hero点阵/环/beam已隐藏；非“天空素材已加载” | `Home.wxml:5–8`；`Home.js:967–977` |
| weatherSnapshot非空、组件异步未ready | placeholder view +fallback；图片本地解码，未ready层opacity0、动画paused；baseReady本身无专用显示规则 | Home`.json:11–15`；天气`.wxml:3–8`、`.wxss:3–4,75–80` |
| 天气visible / 晴或多云（fair） | 页脚署名显示；clear/cloudy才有fair文字阴影、太阳/星/三张时段叠图；sun、skies各自opacity按时间；其余9种各用指定底图/效果 | `Home.wxml:5,335`；天气`.wxml:5–16,42–45`；`sky-view-state.js:111–173` |
| 天气层资源尚未绑定 | 每个image均检查 `layer.sources[asset]`；effectsMounted后才有太阳云雾/闪电/降水/雪沿块；粒子impact只非雪；ring仅rain | 天气`.wxml:5–65` |
| 天气缺失/超时/接口不可用 | 有已ready旧层则保留旧层；无可见层发visible=false，保留fallback/按snapshot决定loading；API disabled清空并回深Hero。错误没有新增业务错误页/全屏天气弹窗 | 天气`.js:172–177,245–264`；`utils/home-weather.js:193–225,288–301` |
| 已显示天气过期/跨日 | 视觉快照可以保留旧scene，光照仍更新；后台恢复先hold显示过的天光再做完整过渡，不先闪昨天/今天两次；每分钟检查，天气请求freshMs=10min | `utils/home-weather.js:115–120,248–268`；`utils/cache/policies.js:117–136`；天气`.js:61–88` |
| 抽屉关闭/打开/关闭中/中途重开 | visible负责挂载，entered负责过渡，toggleActive负责×与滚动锁；关闭中mask尚在；中途重开可取消close timer恢复entered；不做拖动回弹 | `Home.js:1543–1632` |
| 滚动到天空以外 / 负回弹 | weather scrollTop clamp≥0；top≥height暂停；导航alpha 0..1分档；侧栏active随锚点阈值；无自定义 overscroll 回弹动画 | `utils/home-weather.js:97,287`；`Home.js:1195–1203,1489–1505` |
| 退出弹窗 | 点击退出条只打开确认（抽屉仍在背后）；取消/点mask关闭；确认双击保护、即时关弹窗/抽屉、清会话并跳登录；宿主跳转失败只更新auth状态，不生成新样式 | `Home.js:1669–1745` |
| 定位授权未决定/拒绝/失败 | 未决定可出微信系统定位授权；首次系统授权明确拒绝会exitMiniProgram，API不支持/失败则toast“需要允许位置授权”后300ms回index；其他失败走系统wx.showModal（重试/确定） | `Home.js:2088–2128,2166–2287` |
| 定位上传失败 / 重试 | 系统wx.showModal，title“位置上传失败”；内容按无登录/400/≥500/网络/http/通用分支；retry按location/upload处理；权限已拒绝且允许时可openSetting。系统模态框非本包可控像素外观 | `Home.js:234–260,1881–1932,2131–2164,2310–2327` |
| 页面hide/unload / 返回 | hide立即关自绘弹窗/抽屉、停时钟/天气；unload取消各timer；系统返回先顶层overlay再离页；微信/HarmonyOS是否拦截需宿主实测 | `Home.js:1109–1120,1149–1193,2364–2379`；`behaviors/overlay-back-intercept.js:116–135` |

## 10. 自包含资产清单、完整性与联网条件

资源只复制**当前 Home 引用**的集合：8个快捷PNG、1个默认头像PNG、31个WeatherSky PNG/JPG、1个从当前内嵌base64无损取出的原WOFF2。天气覆盖11场景×四时段（44种命名组合），不删减大图；不复制旧预览、未引用SVG/WebP、业务附件、用户头像或配置。

天气全局资源集合来自 `buildViewState(...).assets` 对11场景的并集；组件实际每时刻再用 `getAssetGroups` 按opacity裁剪primary/sun，不代表未当场加载的夜景文件可以不交付。源：`components/weather-sky/sky-view-state.js:172–173`；`weather-assets.js:22–32`。**资源原尺寸/格式/SHA256逐项表已列于第12节。**

### 10.1 本地齐全与外部未知

- 本地齐全的是打包用图片与内嵌图标字体，不等于登录后界面数据齐全。真实头像是动态用户资料/缩略图或外部URL、可能本地文件缓存，本包只交匿名默认头像；没有任何真实头像/姓名/电话/账号值。缩略图大小参数256、version1；服务地址由应用环境决定，**不复制环境配置或域名凭据**。证据：`utils/avatar.js:1,5–8,127–138,141–198,224–250`。
- 真实天气数据需要正常登录、有效定位、天气服务启用、后端/和风网络与配额可用；素材本身在分包本地，分包首次分发/预下载仍需微信包加载条件。没有联网采接口样本，也未验证线上分包文件可达。
- 天气署名点击只 `wx.setClipboardData({data:'https://www.qweather.com'})`，不是内嵌网页、没有下载外链天气图。证据：`utils/home-weather.js:303`。
- 未打包的数字/英文字体取决于系统；只有Phosphor是真正自包含字体。没有Home外链纹理或SVG依赖，CSS点阵/环/雪mask保留原参数。

## 11. 自检记录与无法确认点

### 11.1 已读规范与边界

已完整读取全局 `~/.claude/CLAUDE.md`、`~/.codex/AGENTS.md`（CODEX_HOME未设置；使用用户目录别名避免在交付物保留系统账号名）、项目根 `AGENTS.md`/`CLAUDE.md`、`.claude/CLAUDE.md`。祖先 `D:/`、`D:/Project/` 未发现 AGENTS/CLAUDE；前端及本交付目录未发现下级 AGENTS/CLAUDE。按需参照 `docs/drawer-sheet-guidelines.md`（尤其Home专节）及 `docs/local-icon-cache-guidelines.md`，不把其他页示例样式当Home锚点。

开始时根 `design-context/` 与本代理目标文件/资源目录均不存在，因此这次是新建，无原文件可备份；不会覆盖其他代理文档。仅产出第12节列出的两份文档与`assets/home/`资源，未改既有业务代码、现有用户改动、项目规则或Git分支/暂存/提交。

### 11.2 已完成与未验证

- 完整提取Home样式、异步天气样式、HomeIcons内嵌字库、auth-state有效/非激活规则；保留全部原文及结构/动态样式计算。颜色/字体/间距/阴影/动画的全部细值可在01a全文检索，不需要源码仓库。
- 在隔离的只读纯函数计算中验证9组/61模块/8快捷/3统计/4待办/10侧栏；天气11场景的资源并集31张，44命名时段组合的资源可由同一集合覆盖。此计算不是界面运行验收。
- 源文件清单、摘录范围、原始SHA与交付资产SHA/字节/尺寸、编码与副本比对结果见01a和第12节。必要的完整素材不因体量被省略。
- 最终只读自检已通过：23源文件/42原文块按原行内容和SHA一致；5份WXSS全文2292行/1593条声明/16关键帧，250条颜色声明索引；相关JS语法11/11、完整JSON解析4/4、WXML标签闭合3/3；41资产校验与44天气组合闭包通过。所有参数提取验证均不替代宿主渲染验收。
- **未做真机/开发者工具验收**：未测胶囊/状态栏实际值、OS字体替换、中文baseline、rpx逐值舍入、组件隔离下宿主字体、image aspectFill裁切、blur性能/合成、iOS/Android/HarmonyOS返回拦截、减弱动态媒体查询支持、真机分包上传/加载、系统Modal/定位授权框样式。不能把源码声明当成测量结果。
- **无法静态确认**：真实角色/区域所见计数与文本长度、实时头像资源、真实太阳时/天气返回、用户系统主题/字体/无障碍设置、加载时序受设备负载影响的实际帧。这里没有为这些未知制造样本UI、取值或新视觉规则。

## 12. 交付文件与逐项资源清单

### 12.1 文件与资源体量

- `01-home-visual-dna.md`：当前外观、级联、结构、状态、边界和资源清单。
- `01a-home-style-reference.md`：全文原始WXSS/WXML、动态视觉代码与来源哈希。
- `assets/home/`：**41份资源，共1,765,240字节（1.683 MiB）**；天气31张、快捷8张、匿名默认头像1张、原WOFF2字库1份。

### 12.2 逐项资源清单

原始路径相对仓库根；复制路径相对`design-context/`。用途的场景对应关系详见第7节，quick对应中文标签详见第2.2节。P模式为原PNG调色板格式，保持透明索引/原编码，不转码。

| 原始相对路径 | 复制路径 | 用途 | 原尺寸/格式 | 字节 | SHA256 |
| --- | --- | --- | --- | ---: | --- |
| `Senparc.Weixin.WxOpen.AppDemo/images/default-avatar.png` | `assets/home/avatar/default-avatar.png` | 默认匿名头像 | 256×256 / PNG RGBA | 3790 | `5682f98fa53ab9a16ec0174c0b2647f390879b28fac13b818f40ec676d17e6ba` |
| `Senparc.Weixin.WxOpen.AppDemo/images/Home_Icons/home-my-pending-icon.png` | `assets/home/quick/home-my-pending-icon.png` | 快捷入口：my-pending | 256×256 / PNG RGBA | 5512 | `ac67127f803d1c47db6eeb447c9445e654f4766c455cc04ddf7a0be81b2ebd44` |
| `Senparc.Weixin.WxOpen.AppDemo/images/Home_Icons/home-calendar-icon.png` | `assets/home/quick/home-calendar-icon.png` | 快捷入口：calendar | 256×256 / PNG RGBA | 6535 | `ba6cc4aea3a67e2b2a25686d916cee7a0c10fcb8cae528f4187554aaf412a71d` |
| `Senparc.Weixin.WxOpen.AppDemo/images/Home_Icons/home-location-action-icon.png` | `assets/home/quick/home-location-action-icon.png` | 快捷入口：location-action | 256×256 / PNG RGBA | 9461 | `7a31b2b02dfd4de1cc2a9ae175f6510aa6722885c8816fc1609fad7dffefe0aa` |
| `Senparc.Weixin.WxOpen.AppDemo/images/Home_Icons/home-directory-icon.png` | `assets/home/quick/home-directory-icon.png` | 快捷入口：directory | 256×256 / PNG RGBA | 6187 | `86b58145da32395953ca4c7b639058a4165af38baef628b33c5ccb7f422e9c64` |
| `Senparc.Weixin.WxOpen.AppDemo/images/Home_Icons/home-help-icon.png` | `assets/home/quick/home-help-icon.png` | 快捷入口：help | 256×256 / PNG RGBA | 7699 | `5ad3ba3824be7c52a53fe139b3231c99efcafb367d1be318aa2073f319a2a6e8` |
| `Senparc.Weixin.WxOpen.AppDemo/images/Home_Icons/home-board-icon.png` | `assets/home/quick/home-board-icon.png` | 快捷入口：board | 256×256 / PNG RGBA | 6414 | `0db5507a6b7ca4af389d1e99e201a78ee431b83d940f1d25cf62aa953763e0e0` |
| `Senparc.Weixin.WxOpen.AppDemo/images/Home_Icons/home-office-icon.png` | `assets/home/quick/home-office-icon.png` | 快捷入口：office | 256×256 / PNG RGBA | 9763 | `e34e9083dfdbdaa9255d6d88bc24d12b3820c5fb7f397cf6e42c0b30ff4fcc7c` |
| `Senparc.Weixin.WxOpen.AppDemo/images/Home_Icons/home-profile-icon.png` | `assets/home/quick/home-profile-icon.png` | 快捷入口：profile | 256×256 / PNG RGBA | 5525 | `d7f8e592eef3558c2723ad3c90c57a6e103cf94608a585c32952c2fc476b749e` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/cloud-far-01.png` | `assets/home/weather/cloud-far-01.png` | 天气图层：cloud-far-01 | 768×512 / PNG P | 49609 | `7eba988597037310e81491b1e53e0a92e587960d7a98d786ad100e445fa5b447` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/cloud-far-02.png` | `assets/home/weather/cloud-far-02.png` | 天气图层：cloud-far-02 | 768×512 / PNG P | 53757 | `00ac567bcf0e02089ac298f5b6fc099520ddc71f3103fdd9490d946c3e36e050` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/cloud-lit-far-02.png` | `assets/home/weather/cloud-lit-far-02.png` | 天气图层：cloud-lit-far-02 | 768×512 / PNG P | 60298 | `fd17bfe0b37474db8bfb9d88351869a230adb6927ae46ad00b4370006a5eddb7` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/cloud-lit-mid-01.png` | `assets/home/weather/cloud-lit-mid-01.png` | 天气图层：cloud-lit-mid-01 | 768×512 / PNG P | 102660 | `7c6ad4f2c2691a2438b5d3a023fd167157fc7165e1a9be355eeb5637417d626a` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/cloud-lit-mid-02.png` | `assets/home/weather/cloud-lit-mid-02.png` | 天气图层：cloud-lit-mid-02 | 768×512 / PNG P | 107110 | `329571086e8dd1c37644d1ec43a9f12e520094099c39215943e9f8a34680371a` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/cloud-lit-near-01.png` | `assets/home/weather/cloud-lit-near-01.png` | 天气图层：cloud-lit-near-01 | 768×512 / PNG P | 76311 | `9a1512b7feb1ff1e612e7eccbf32cebb7dc88d95a68892ef2c8fea50658eb7f5` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/cloud-lit-near-02.png` | `assets/home/weather/cloud-lit-near-02.png` | 天气图层：cloud-lit-near-02 | 768×512 / PNG P | 97885 | `ab0ee6d190de944f54d11ce0d6f57a37f5abd3d806ef6c2ec432ce07bb581263` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/cloud-storm-01.png` | `assets/home/weather/cloud-storm-01.png` | 天气图层：cloud-storm-01 | 768×512 / PNG P | 71671 | `cd4ba264519b6b42eb668e95277833943107746e6fdb8d3ecf40d197e6ab0dca` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/cloud-storm-02.png` | `assets/home/weather/cloud-storm-02.png` | 天气图层：cloud-storm-02 | 768×512 / PNG P | 100778 | `2179a3371e7d64c7a273e5ef412e4ff7d7a6b5e4c3e8601500e972e59e341f2a` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/dust-veil.png` | `assets/home/weather/dust-veil.png` | 天气图层：dust-veil | 768×384 / PNG P | 64832 | `da9ef1c229f411bbdcd71e0fa02bd2196a03b9312272b8da5b156e894e5ba796` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/fog-veil.png` | `assets/home/weather/fog-veil.png` | 天气图层：fog-veil | 768×384 / PNG P | 75680 | `4146de9430c8979710a4b61bcdbd9635089a867a95a8eeb2fce77926f5178f4f` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/fog-volume.png` | `assets/home/weather/fog-volume.png` | 天气图层：fog-volume | 768×512 / PNG P | 124267 | `37988589d5ce45dc3cfccb9cf4f9ec13a8b342c772dcf231902483a202678e3e` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/haze-volume.png` | `assets/home/weather/haze-volume.png` | 天气图层：haze-volume | 768×512 / PNG P | 117510 | `c7a6ac17762e0d0413a4b055b0daab2a71ce15c4a0751b8c641a7b1bb182a118` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/lightning-01.png` | `assets/home/weather/lightning-01.png` | 天气图层：lightning-01 | 512×768 / PNG P | 52365 | `6819ebb572d1a3fd0c2bbaa06bb7f8cfd4d0f87dfcbf7d51e15ed91d2425759b` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/lightning-02.png` | `assets/home/weather/lightning-02.png` | 天气图层：lightning-02 | 512×768 / PNG P | 74294 | `b37743031ef7caf2d3c975ef0e9e4a97e41023a20fe4f371747ee732ae832cae` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/sky-evening.jpg` | `assets/home/weather/sky-evening.jpg` | 天气图层：sky-evening | 1024×683 / JPEG RGB | 24237 | `da4b95f80e8d3d954696f0e5af3f33ca1a72fa904c24621cb965bb05a2e052b3` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/sky-morning.jpg` | `assets/home/weather/sky-morning.jpg` | 天气图层：sky-morning | 1024×683 / JPEG RGB | 19139 | `6bb433b481d70b1fe8bb8c67fc551e61816246376e94b0aca4baf5bd45d14aca` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/sky-night.jpg` | `assets/home/weather/sky-night.jpg` | 天气图层：sky-night | 1024×683 / JPEG RGB | 7966 | `af40098b6607ad3b699f91d16ba300b018a50dd70a51242fc6d31b536cd3e79f` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/sky-noon.jpg` | `assets/home/weather/sky-noon.jpg` | 天气图层：sky-noon | 1024×683 / JPEG RGB | 12941 | `cca213300d8b948603dda0c25304e31ccd48c28dcb1d41f966b644a82303cc92` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/snow-ledge.png` | `assets/home/weather/snow-ledge.png` | 天气图层：snow-ledge | 768×256 / PNG P | 39747 | `ef98326b332741d2d34d6a518be2b3806b816bc9bcf920b9746115e7a8800ca3` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/sun-high.png` | `assets/home/weather/sun-high.png` | 天气图层：sun-high | 384×384 / PNG P | 24518 | `6ae66a6bebf001a8d5831b8246b4ee901be50f349c4c44fdd7632d41cb39067b` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/sun-low.png` | `assets/home/weather/sun-low.png` | 天气图层：sun-low | 384×384 / PNG P | 30369 | `5a15be99f38a91055f90766eedee32eb597c7ea57f9aec1c73c706cacf02fb98` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/weather-dust.jpg` | `assets/home/weather/weather-dust.jpg` | 天气图层：weather-dust | 1024×683 / JPEG RGB | 27340 | `172a11d60d1360bd27392686a214be0792a5e38f7ce335c7fc917c2efdd141f2` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/weather-fog.jpg` | `assets/home/weather/weather-fog.jpg` | 天气图层：weather-fog | 1024×683 / JPEG RGB | 12677 | `1c5e12013e139d4f3de2fffa7e54a9152d3636b985bc43eb7db57d469eac1316` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/weather-haze.jpg` | `assets/home/weather/weather-haze.jpg` | 天气图层：weather-haze | 1024×683 / JPEG RGB | 9654 | `7862a41019a59b3d6efbd11c7fbe934849699f79e01d46821e73904c12b43ef5` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/weather-ice.jpg` | `assets/home/weather/weather-ice.jpg` | 天气图层：weather-ice | 1024×683 / JPEG RGB | 61532 | `e719021f52bc8066945997b12760b7faab2202d26ad0864dd1b305942b6353f8` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/weather-overcast.jpg` | `assets/home/weather/weather-overcast.jpg` | 天气图层：weather-overcast | 1024×683 / JPEG RGB | 37517 | `de1dae7e3875b04f32f118faa8a94de688ca0bb95e5e8c202d43cb1d83006c71` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/weather-rain.jpg` | `assets/home/weather/weather-rain.jpg` | 天气图层：weather-rain | 1024×683 / JPEG RGB | 30808 | `29ec22d52d7819e48c0616a0d191d26790564d0f3c37553dc2a7edab01b8d330` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/weather-sleet.jpg` | `assets/home/weather/weather-sleet.jpg` | 天气图层：weather-sleet | 1024×683 / JPEG RGB | 34200 | `182ff10a389378dd3edcecc145a2ff02aaff5fd0e7c3055264b946dba73097e0` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/weather-snow.jpg` | `assets/home/weather/weather-snow.jpg` | 天气图层：weather-snow | 1024×683 / JPEG RGB | 34742 | `826cb2d84343cd578111d2634923bb767515f9686176595fd098e8b4d397576d` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/WeatherSky/images/weather-thunder.jpg` | `assets/home/weather/weather-thunder.jpg` | 天气图层：weather-thunder | 1024×683 / JPEG RGB | 60208 | `951ffb6ac4ae4dd282c259c825555fa0589eee85032a0bf696a03a6a6945523d` |
| `Senparc.Weixin.WxOpen.AppDemo/pages/Home/HomeIcons.wxss:3 内嵌base64` | `assets/home/fonts/Phosphor-home.woff2` | 当前原始Phosphor字库；无损解码，未改轮廓 | WOFF2 / unitsPerEm1024 / 61glyph、60cmap | 7732 | `b7f8102f63c6b395767aeba095b214d277eed0d85ccb1f6fdda20b8006b70245` |

### 12.3 本轮交付自检口径

- 40张图片可解码，直接副本逐字节等于当前源；WOFF2等于当前data URI无损解码内容，41份SHA256均在表内。
- 两份Markdown需通过UTF-8无BOM、尾换行、U+FFFD、原文块完整性与业务源未改自检；最终结果见01a末节。
- 未生成HTML/UI稿、未启动server、未连接开发者工具/数据库、未采真实用户/会话/定位/凭据；不声称真机像素已验收。

