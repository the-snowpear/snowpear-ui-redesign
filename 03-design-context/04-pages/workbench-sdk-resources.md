# SDK 演示、日志占位与资源验收路由业务输入包

> 采集：2026-11-29；仅读当前 JS/WXML/注册和服务源码，未联网运行。以下七个路由均已注册，不能因无生产业务而删出交付清单。它们不是任务管理、任务评论或业务日志系统。P0=核心，P1=主要，P2=技术上下文。前端路径根 `Senparc.Weixin.WxOpen.AppDemo/`；后端路径根 `Senparc.Weixin.Sample.WxOpen/`。

## /pages/index/index

### 1. 定位、目标、使用者与核心信息

- Senparc SDK 演示首页兼业务入口，页内 motto 为 `Senparc.Weixin SDK Demo v2022.1.21`；不是 Home 工作台。用于演示请求、订阅、手机号、运动、二维码、实时通信和推流。生产业务入口只是其中“登录并进入/进入工作台”“Home页”“个人信息”。
- auth 将本路由视为公共页；没有 withPageAuth。不能把全页按钮等同于已认证员工权限。
- 一秒核心信息：SDK示例性质、是否可进入业务、当前客户端时间。无业务 KPI、任务或日志统计。
- 源 `pages/index/index.js:6-18,404-469`、WXML全文件；`app.json:4`。

### 2. 入口出口与刷新

- 已注册主包；未发现 Home菜单进入本页；可深链接，微信订阅示例消息的page也为此路由。
- 头像/昵称点击→`/pages/logs/logs`；WebSocket→`/pages/websocket_signalr/websocket_signalr`；个人信息→`/pages/Profile/PersonalInfo/PersonalInfo`；Home页/登录入口→`/pages/Home/Home`（经 auth.enterPage，未登录先EmployeeBind携returnTo）。
- 二维码1/2→`/pages/QrCode/QrCode?codeType=1|2`；Live Pusher→`/pages/LivePusher/LivePusher`。客服为微信contact能力，不是业务route。
- onShow以identity已确认状态改变入口文字；1秒刷新客户端时钟；onUnload清时钟。无下拉刷新列表。

### 3. 全量字段

|业务中文/键|类型格式|优先级|展示/可编辑/必填|来源与空值|
|---|---|---|---|---|
|SDK版本 `motto`|string固定值|P0|只读|本地常量|
|头像 `userInfo.avatarUrl`|URL string|P1|只读|全局微信userInfo或旧getUserInfo；无本页编辑|
|昵称 `userInfo.nickName`|string|P1|只读|同一来源，缺失无专门替代|
|授权展示分支 `hasUserInfo/canIUse`|boolean|P1|隐藏条件|`!hasUserInfo && canIUse`显示登录按钮，否则头像块|
|登录入口文字 `loginButtonText`|string|P0|只读|“登录并进入”或“进入工作台”|
|进入中 `entering`|boolean|P0|按钮禁用/loading|业务导航并发合并|
|进入失败 `entryError`|string|P0|非空展示与重试|服务器不可用或“页面打开失败，请重试”|
|客户端时间 `time`|toLocaleTimeString string|P1|只读|每秒客户端Date，不是服务器时间|
|请求昵称 `nickName`|string|P2|隐藏|RequestData取userInfo.nickName|
|微信会话 `sessionId`|string|P2|隐藏|auth.getSessionId；相关SDK请求使用|
|手机号授权 `encryptedData/iv/code`|string|P2|微信授权回调|旧解密与新code两条示例；拒绝授权未做前置拦截|
|订阅模板 `templateId`|string固定配置|P2|隐藏|requestSubscribeMessage模板；本文不复制运行环境凭据|
|订阅结果 `acceptResult`|accept/reject/ban|P1|弹窗展示|仅accept才请求发送|
|运动数据 `runData`|JSON对象|P1|弹窗全文JSON|wx.getWeRunData→服务解密|
|支付包 `timeStamp/nonceStr/package/signType/paySign`|string|P2|隐藏/部分弹窗|后端返回，页面有支付示例但WXML标记隐藏|

无用户文本表单；隐式发送字段不是员工档案新增项。

### 4. 搜索、筛选、排序、分页

- 搜索无、筛选无、Tab无、排序无、分页无。SDK示例按钮不是过滤器。
- hasUserInfo是微信资料显示分支，不可替代员工会话服务器验证。

### 5. 操作与反馈（15个可见/条件入口，1个隐藏支付入口）

|入口/事件|行为/接口|确认、反馈与限制|
|---|---|---|
|登录并进入 `getUserInfo`|auth.enterPage(Home)|当前不再弹微信个人资料授权；进入中防重|
|头像昵称 `bindViewTap`|navigateTo logs|条件显示，无业务数据提交|
|WebSocket|navigateTo SignalR页|无确认|
|进入客服|open-type contact|发送示例消息卡标题/图片/路径，由微信管理|
|获取数据 `doRequest`|POST `/WxOpen/RequestData` `{nickName}` form|弹窗“收到消息”，内容为服务器时间+昵称；fail无用户提示|
|订阅消息|wx.requestSubscribeMessage；accept才POST `/WxOpen/SubscribeMessage` `{sessionId,templateId}`|先“您点击了按钮”展示acceptResult，后“操作成功/操作失败”展示msg；真实调用会发送订阅消息，不在本采集执行|
|个人信息|auth.enterPage(PersonalInfo)|表单submit事件不传员工资料|
|Home页|auth.enterPage(Home)|入口失效可重试|
|获取手机号|POST `/WxOpen/DecryptPhoneNumber` `{sessionId,iv,encryptedData}`|失败“解密过程发生异常”；成功展示手机号、纯号码、国别号、水印JSON；隐私敏感|
|获取手机号(code)|GET `/WxOpen/GetUserPhoneNumber?code=...`|同类结果弹窗；无员工档案绑定副作用|
|获取运动步数|wx.getWeRunData→POST `/WxOpen/DecryptRunData` `{sessionId,encryptedData,iv}`|“成功获得步数信息！”JSON或“获取步数信息失败！”；隐私授权示例|
|生成二维码1|QrCode codeType=1|无业务申请|
|生成二维码2|QrCode codeType=2|无业务申请|
|Live Pusher|navigateTo推流页|占位资源见该route|
|重试进入 `retryEntry`|重试上次目标，默认Home|仅entryError时显示|
|隐藏 微信支付(1分钱) `wxPay`|POST GetPrepayid→wx.requestPayment→TemplateTest|危险：真实支付调用。当前后端signType=RSA，前端写死MD5；示例不可视为可上线财务能力|

`formTemplateMessageSubmit` 不被当前WXML绑定，调用只弹“模板消息 API 已过期：2020年01月10日起，新发布的小程序将不能使用模板消息，请使用‘订阅消息’功能。”然后return。支付后TemplateTest的当前实现未检索到，不把注释当有效业务。

### 6. 边界与风险

- SDK普通按钮缺统一loading/超时/重试；业务进入独立处理前台轮次、失效、网络不可用与导航失败，不能用其质量推断其他SDK能力可用。
- 手机号/运动/订阅/摄像头由微信能力与用户授权限制，未验证真实权限。页面没有隐私范围统一确认表单。SDK链接使用运行配置域名；本文不复制地址/会话值。
- 不以 `TEST` 默认通信文本等同 BusinessTestMode测试卡；本页无 TEST只读业务对象分支。隐藏支付可触发真实副作用，不应为采集而执行。
- 实际后端 `WxOpenController.cs:118-125,245-325,333-359,499-574` 是SDK/微信接口调用，无TQ业务SQL；未发现本项目当前SenparcHub自定义实现，网络依赖的服务行为无法仅静态保证。

### 7. Web对照

- 权威待移植TQM无本SDK页面对应。归类“新增功能/非迁移SDK示例”；不是旧index业务工作台替代。
- 无旧业务字段、筛选、任务、评论、批量、导出、审批的已还原承诺。业务入口的新认证链路见 identity-login-profile 包，SDK页仍完整保留当前真实功能与无对应Web事实。

## /pages/logs/logs

### 1. 定位、目标与核心信息

SDK日志占位页，当前只有静态文字 `pages/logs/logs.wxml`，不是员工任务日志，也不展示登录历史。无数据可供生产用户完成业务。

### 2. 入口出口

app.json主包注册；SDK index头像/昵称→本页；可直接深链，无query。页面无自定义返回事件，使用微信系统返回。没有导航到任务详情或工作日报。

### 3. 字段

|业务中文/键|类型|优先级|展示/编辑/必填|来源、空值行为|
|---|---|---|---|---|
|占位文字（无绑定键）|固定string|P0|展示只读|WXML唯一内容|

业务字段0，输入0。`app.js:56-60`虽将启动时间写入cache logs，当前logs.js没有读取；不能把它包装成启动日志列表。

### 4. 筛选与分页

搜索无、筛选无、Tab无、排序无、分页无。

### 5. 操作

自定义操作0。onLoad/onReady/onShow/onHide/onUnload/onPullDownRefresh/onReachBottom/onShareAppMessage均空函数；无提交API、无确认文案、无危险操作。

### 6. 边界

无加载、空数据、失败、重试、任务状态或评论实现；页面未接withPageAuth。注册不代表有生产日志能力。无测试卡数据、无DB访问。

### 7. Web对照

旧Web对应无；性质为SDK占位/新增非业务页。所有任务日志、评论和状态流在本route均“无”，不根据名称补造。

## /pages/websocket/websocket

### 1. 定位、目标与核心信息

原生WebSocket通信演示，显示连接提示与服务器消息，允许发送文字。无业务权限守卫；sessionId为可选SDK消息参数。核心为当前连接提示与最近消息。

### 2. 入口出口

主包注册；SDK index当前按钮指向SignalR页，并未指向本页。它是可深链接的注册页，无query、无自定义返回、无路由刷新约定。onLoad连接运行配置wss域名`/SenparcHub`。

### 3. 字段

|中文/准确键|类型/默认|优先级|展示/编辑/必填|来源与空值|
|---|---|---|---|---|
|连接提示 `messageTip`|string默认空|P0|只读|连接成功/发送时未连接提示|
|消息正文 `messageTextArr[].content`|string|P0|只读|服务器JSON.content|
|消息时间 `messageTextArr[].time`|string无格式化|P1|只读|服务器JSON.time|
|消息序号 `messageTextArr[].index`|number|P2|隐藏|每次长度+1，新消息unshift|
|发送内容 `messageContent` / form.messageContent|string默认TEST|P0|输入|代码注释必填，但未执行非空校验|
|SDK会话 `SessionId`|string|P2|隐藏、可选|auth.getSessionId|
|表单标识 `FormId`|string|P2|隐藏、可选|e.detail.formId，旧模板消息字段|
|发送键 `Message`|string|P0|隐藏提交键|取输入内容，准确大小写不可改为content|

### 4. 筛选分页

无筛选、搜索、Tab、分页；消息内存数组只增不截断，新消息在前。scroll-view upper/lower/scroll绑定的函数在JS中未实现，不构成加载更多能力。

### 5. 操作

- 发送1项：仅socketOpen=true时 `wx.sendSocketMessage({data:JSON.stringify({Message,SessionId,FormId})})`，随后清空输入；无确认、无发送失败提示、无持久化业务SQL。
- 自动连接与消息接收是生命周期动作；成功“WebSocket 连接成功！”，未连接发送“WebSocket 链接失败，请重新连接！”。无重新连接按钮。
- 关闭socket/错误事件仅console与socketOpen标志，不反馈业务状态。

### 6. 边界

JSON.parse无异常捕获；无主动stop/解绑监听onUnload，模块级socketOpen可能沿用；无网络重试、分页、账号数据范围、TEST只读拒写。未运行网络或推送。当前源码未找到对应Hub实现，真实服务端消息与权限为无法确认项。

### 7. Web对照

旧TQM/PC业务对应无；新增SDK演示。不是公告私信、客户沟通、任务评论替代；消息字段不构成这些业务的已还原证据。

## /pages/websocket_signalr/websocket_signalr

### 1. 定位、目标与核心信息

.NET Core SignalR SDK实时通信演示，默认“正在连接中，请等待...”。无withPageAuth；用途、参与人仅SDK调用者，不编造企业岗位。

### 2. 入口出口

主包注册；SDK index WebSocket按钮与客服示例消息卡指向本页。无query；系统返回。onShow每次build连接`wssDomainName + /SenparcHub`，未见onHide/onUnload断开。

### 3. 字段

|中文/键|类型与默认|优先级|展示/编辑/必填|来源|
|---|---|---|---|---|
|连接提示 `messageTip`|string初始“正在连接中，请等待...”|P0|只读|onStart或发送失败|
|接收正文 `messageTextArr[].content`|string|P0|只读|ReceiveMessage结果JSON|
|接收时间 `messageTextArr[].time`|string|P1|只读|服务器原值|
|序号 `messageTextArr[].index`|number|P2|隐藏|长度+1，前置|
|发送内容 `messageContent`|string默认TEST|P0|输入|form.messageContent，无实际空值校验|
|提交 `Message/SessionId/FormId`|string三键|P2|隐藏|封装由senparc.websocket.2.0.js生成|

### 4. 筛选分页

无搜索、筛选、Tab、排序控制、分页；内存消息新在前、无截断。scroll-view三种绑定事件无同名实现。

### 5. 操作

- 发送1项：socketOpen才 `senparcWebsocket.sendMessage(text,sessionId,formId)`；封装invoke `ReceiveMessage`，成功路径立即清空输入，不等待业务确认；异常仅console。
- 自动onStart将socketOpen=true并显示“WebSocket 连接成功！”。关闭置false；发送时未连提示“WebSocket 链接失败，请重新连接！”。没有显式重连/删除消息/任务状态操作。

### 6. 边界

`utils/senparc.websocket.2.0.js:11` 调用 `start(onStart())`，回调会在启动前立即执行，因此“连接成功”文案不能作为握手成功证据。没有自动重连（代码注释），无主动断线清理。未执行发送验证。无TQ业务SQL、无测试卡写防护，TEST只是默认文本。

### 7. Web对照

旧Web业务页对应无；新增SDK示例。与旧任务日志、公告及评论均无可证映射，不能视为业务通信还原。

## /pages/LivePusher/LivePusher

### 1. 定位、目标与核心信息

推流演示占位：WXML放置live-pusher，JS data与生命周期空。不是生产视频工单或远程维修页面。核心信息为资源未接真实业务。

### 2. 入口出口

主包注册，SDK index“Live Pusher”navigateTo进入；支持深链，无query；系统返回，无业务刷新约定。

### 3. 字段

|中文/键|类型|优先级|展示/编辑/必填|实际契约|
|---|---|---|---|---|
|推流地址 `live-pusher.url`|固定占位URL|P0|只读|`https://domain/push_stream`，不是可用生产地址|
|模式 `mode`|RTC|P1|只读|autopush=true|
|推流控件 `id`|string|P2|隐藏|值pusher，JS未createLivePusherContext|

用户输入0；业务返回字段0；无API/SQL。

### 4. 筛选分页

搜索无、筛选无、Tab无、排序无、分页无。

### 5. 操作

WXML有5个按钮“播放推流、暂停推流、停止推流、恢复推流、切换前后摄像头”，分别绑定bindStart/bindPause/bindStop/bindResume/bindSwitchCamera；还有statechange事件。JS全部未实现，所以5项为可见但未接线入口，不记录成可用操作。无确认、无提交。

### 6. 边界

真实摄像头/麦克风/直播类目限制均未在页内处理，不能推断授权成功；占位URL、缺事件导致无法验证推流。无loading/error/retry、无员工守卫。不得为了采集开启摄像头或网络。

### 7. Web对照

旧Web对应无；新增未完成SDK演示。真实业务迁移承诺无；需要用户确认该示例在生产构建中的保留性质，不在本轮改route。

## /pages/QrCode/QrCode

### 1. 定位、目标与核心信息

小程序码生成/扫码scene示例。核心是当前scene与二维码图；不是业务二维码核验、设备码或收款码。无员工页面守卫；服务GetQrCode要求SDK SessionContainer中的session。

### 2. 入口出口

SDK index二维码1/2带 `?codeType=1|2`；扫码启动支持 `?scene=<URI编码的sceneCode#codeType>`，先decodeURIComponent再按#分割，scene覆盖codeType。默认1。系统返回，无刷新。

### 3. 字段

|中文/键|类型|优先级|展示/编辑/必填|来源与空值|
|---|---|---|---|---|
|二维码图 `qrCodeImg`|URL string|P0|只读|domainName + `/WxOpen/GetQrCode?sessionId=...&codeType=...`|
|码类型 `codeType`|string默认1|P1|隐藏|query，scene第2段优先；无枚举校验|
|扫码场景 `sceneCode`|string/null|P0|非空展示|scene第1段；服务构造OpenId后缀，不抄真实标识|
|SDK凭据 `sessionId`|string|P2|隐藏、接口必需|auth.getSessionId|

后端场景 `OpenIdSuffix:<OpenId末10位>#<codeType>`，page固定 `pages/QrCode/QrCode`，调用微信无限小程序码API；codeType=2仅改变SDK生成参数，不代表业务分类。`WxOpenController.cs:292-324`。

### 4. 筛选分页

搜索无、筛选无、Tab无、排序无、分页无。query是演示参数而非业务筛选。

### 5. 操作

- 图片点击1项→viewQrCode→wx.previewImage；当前image未给data-src，JS却读取dataset.src，故实际预览地址可能undefined（确切绑定差异：QrCode.wxml:10；QrCode.js:17）。
- 图片长按show-menu-by-longpress为微信提供保存/识码菜单，非自定义导出接口。自动图片加载生成，无确认和业务写操作。

### 6. 边界

未登录后端返回JSON“请先登录！”而不是图片；页面无binderror、重试按钮或loading；scene解码错误未捕获；OpenId长度假设未在示例做防护。服务用SDK内存session，不等同TQ持久化员工鉴权。无TEST卡分支，生成码会调用微信API但本采集未执行。

### 7. Web对照

旧TQM/PC对应无；新增SDK演示。无设备、工单、库存字段恢复关系；预览缺dataset需记录为真实实现缺口，不能在资料包中把其画为已验证预览。

## /pages/Home/WeatherSky/WeatherSky

### 1. 定位、目标与核心信息

天气分包验收页和分包资源承载route，非生产天气业务/统计页面；Home预加载 `pages/Home/WeatherSky` 分包，本路由只本地造天气数据给weather-sky组件，不读取账号、不调后端。核心为场景、时段和资源加载结果。视觉提取不在本文。

### 2. 入口出口

app.json注册Home/WeatherSky分包页面；preloadRule由Home预加载（不等于自动navigateTo）。源码注明开发编译启动或深链 `?scene=rain&period=night`；无Home菜单导航。没有自定义返回事件，使用系统返回。onUnload清超时。

### 3. 字段

|中文/键|类型/默认|优先级|展示/编辑/必填|来源与范围|
|---|---|---|---|---|
|场景 `weather.scene`|enum，默认clear|P0|由按钮轮换|clear/cloudy/overcast/rain/thunder/snow/sleet/ice/fog/haze/dust|
|场景文本 `sceneLabel`|晴/多云/阴/雨/雷雨/雪/雨夹雪/冻雨/雾/霾/沙尘|P0|只读|与scene对应|
|时段 `period`/`periodLabel`|morning/noon/evening/night，默认noon|P0|按钮轮换|8/12/17.5/22时；文本早上/中午/傍晚/夜晚|
|启用 `weather.enabled`|true|P2|隐藏|本地常量|
|本次时间 `weather.fetchedAt`|ISO string|P2|隐藏|每次切换新生成，用于区别过期组件回报|
|时区 `weather.utcOffsetMinutes`|number 480分钟|P2|隐藏|固定北京时间|
|风速 `weather.windSpeed`|number 3|P2|隐藏|本地样本，不能当真实天气|
|云量 `weather.cloudCover`|number .65|P2|隐藏|本地样本|
|降水 `weather.precipitationIntensity`|number 3|P2|隐藏|本地样本，无业务单位标签|
|固定时刻 `presentation.holdTime`|epoch毫秒|P2|隐藏|北京时间当日指定小时|
|恢复 `presentation.restore`|false|P2|隐藏|固定本地配置|
|状态 `statusText`|加载中/已显示/切换中/图片加载失败/加载超时，图片可能缺失|P0|只读|组件availability与21秒超时|
|承载高度 `skyHeight`|number px|P2|隐藏|视口高*.6取整，只为资源验收，不是业务字段|

业务字段0，测试/承载数据13项。

### 4. 筛选分页

无搜索、筛选、Tab、排序、分页。query非法scene回clear，非法period回noon；本地循环序列固定。

### 5. 操作

2个按钮“切换天气”“切换时段”；各自循环对应索引并重建样本。availability事件只有本次fetchedAt且visible才“已显示”；旧场景回报为“切换中”；无API、无SQL、无写入、无确认。

### 6. 边界

资源21秒未完成显示“加载超时，图片可能缺失”；visible=false显示“图片加载失败”。没有账号数据或TEST/test-card-debug业务对象；本地天气样本是明确验收用途，不是禁止的业务卡片工厂。未开server、未开微信开发者工具、未做图片实际可用性断言。

### 7. Web对照

旧业务Web对应无；新增非生产验收/分包承载页。不能以它的scene样本推导Home天气实时服务口径，Home实际天气数据契约由Home依赖包处理；本文仅明确此route自身没有后端天气请求。

## 本包计数与需确认事项

|route尾段|业务字段/输入|操作计数口径|性质|
|---|---:|---:|---|
|index/index|8主要显示状态；0文本输入|15可见或条件入口+1隐藏支付|SDK业务入口混合|
|logs/logs|0业务字段|0|日志占位|
|websocket/websocket|5消息展示/输入项；3提交键|1发送|原生通信演示|
|websocket_signalr/websocket_signalr|5消息展示/输入项；3提交键|1发送|SignalR演示|
|LivePusher/LivePusher|0业务字段|5未接线按钮|推流占位|
|QrCode/QrCode|3展示/参数项；1凭据|1图片预览+平台长按|二维码演示|
|WeatherSky/WeatherSky|0业务字段；13验收项|2|资源验收|

- SDK-Q1：是否在生产入口保留SDK能力，尤其手机号/运动/订阅/隐藏支付，需用户给出范围；本轮不删路由。确认依据不是页面名称，而是上述事件实际调用的外部能力。
- SDK-Q2：LivePusher五个缺失事件、QrCode缺data-src、SignalR过早成功文案均为源码确证，需在独立修复授权后处理；本轮只记载、不修改。
- SDK-Q3：本组未找到可用任务列表/任务评论/业务日志注册route。logs是占位，不能宣称已恢复；如总控指认其他页内嵌任务能力，应按真实归属另列而非给本页编造。

## 本组28路由覆盖与计数总表

计数口径：字段按各route主内容/DTO准确源键计，嵌套集合单独计，纯前端展示派生不重复；表单与请求另列。事件数为静态逐WXML扫描的唯一bind/catch处理名，去除noop/noopTap，包含重试、手势、图片回调、行为注入与未接线事件，不等于业务操作按钮数；业务操作族在各route第5节全部枚举。自动生命周期、下拉与触底另写在正文，不在WXML事件数内。核对时app.json共99注册route，此组独占28，没有写其它组页面。

|完整注册route|本文档目录下实际文件|字段/输入计数|WXML唯一事件名数|
|---|---|---|---:|
|/pages/index/index|workbench-sdk-resources.md|8展示/状态项；无文本表单；SDK请求键见逐项表|14|
|/pages/logs/logs|workbench-sdk-resources.md|0业务字段/0输入|0|
|/pages/websocket/websocket|workbench-sdk-resources.md|5消息/输入项，3提交键|4（含3未实现滚动事件）|
|/pages/LivePusher/LivePusher|workbench-sdk-resources.md|0业务字段，3资源属性|6（均未实现）|
|/pages/QrCode/QrCode|workbench-sdk-resources.md|3页面参数/展示项，1会话键|1|
|/pages/websocket_signalr/websocket_signalr|workbench-sdk-resources.md|5消息/输入项，3提交键|4（含3未实现滚动事件）|
|/pages/Login/EmployeeBind/EmployeeBind|identity-login-profile.md|2用户输入，5请求/路由键|5|
|/pages/Profile/PersonalInfo/PersonalInfo|identity-login-profile.md|29业务展示项；头像为唯一档案写入|11|
|/pages/Apply/VisitPlanApply/VisitPlanApply|workbench-visitplan.md|9用户字段类，9保存键|18|
|/pages/Apply/quickapply/Calendar/Calendar|statistics-calendar.md|16事件键、9表单项、17保存键、15统计响应键|34|
|/pages/Home/MyLocation/MyLocation|workbench-location-quickaccess.md|3显性位置类，11请求键+可选address|4|
|/pages/Home/Announcement/List/List|workbench-announcements.md|12条目键，8过滤键|14|
|/pages/Home/Announcement/Detail/Detail|workbench-announcements.md|12主键、6收件人键、7附件键、1许可|4|
|/pages/Home/Announcement/Publish/Publish|workbench-announcements.md|5正文/对象输入类、1人员搜索、8附件元数据键|14|
|/pages/Home/WeatherSky/WeatherSky|workbench-sdk-resources.md|0业务字段，13本地验收项|3|
|/pages/QuickAccess/OfficeLocations/OfficeLocations|workbench-location-quickaccess.md|9源键，7可见业务文字类|2|
|/pages/QuickAccess/HelpCenter/HelpCenter|workbench-location-quickaccess.md|6分组键、7资源键；9组8真实资源|3|
|/pages/HumanResources/LeaveBrowse/LeaveBrowse|hr-leave.md|22条目键、6搜索键，新增5/编辑4写键|27|
|/pages/HumanResources/LeaveApplyBrowse/LeaveApplyBrowse|hr-leave.md|19条目键、9节点键、3附件键、11搜索键|35|
|/pages/HumanResources/SwapLeaveBrowse/SwapLeaveBrowse|hr-leave.md|15条目键、8搜索键、每新增5/编辑5写键|34|
|/pages/Document/CANONXCBrowse/CANONXCBrowse|files-errorcodes.md|12条目键、6接口过滤键（1兼容不在表单）|25|
|/pages/Document/ManualBrowse/ManualBrowse|files-library.md|6节点业务键；75目录/330文件；1搜索|10|
|/pages/Document/FSMBrowse/FSMBrowse|files-library.md|8条目键、7过滤键|23|
|/pages/Document/ReportBrowse/ReportBrowse|files-library.md|10列表键、8详情主键、4附件键、11过滤键|33|
|/pages/Document/Mx16Browse/Mx16Browse|files-errorcodes.md|30条目并集键、20过滤并集键|25|
|/pages/Document/AccessCTBrowse/AccessCTBrowse|files-errorcodes.md|9条目并集键、6过滤键|17|
|/pages/Document/HologicErrorBrowse/HologicErrorBrowse|files-errorcodes.md|18条目键、4过滤键|18|
|/pages/Document/CompanyDocumentBrowse/CompanyDocumentBrowse|files-library.md|16条目键、7过滤键|22|

旧Web一级模块汇总：登录→page-login；个人→home/PersonalInfo；新计划→apply/VisitPlanApply（CRM亦有入口）；工作日历/位置/办事处/帮助→home对应HTML；公告三route→home/Announcement一个旧页内功能拆分；HR三route→hr三HTML；资料八route→document八HTML（AccessCT对应AccessCodeBrowse，公司文献对应DocumentBrowse）；七个SDK/验收路由无旧业务Web对应。全部旧移动Web证据取待移植/TQM与待移植/tools实际handler；本组无source-map要求的PC主来源route，未拿落后外部TQM替代。

自检：9文档、28唯一完整route标题、每route七节1–7、均属于app.json注册集合；UTF-8严格解码、无BOM、无U+FFFD、尾换行；未写业务代码/用户已有改动，未git写入，未创建HTML/UI，未开server/微信开发工具，未部署/DB写入。新增目标开始均不存在，无原文件备份对象。未验证项为实际数据库列/视图、微信授权/文件访问与网络/写入端到端；所有源码可确定差异和需决策项在所属包末尾列出。
