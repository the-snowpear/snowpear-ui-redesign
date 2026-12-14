# 暂未开放的目录入口

两条route均由 `pages/Other/reserved-page.js` + `withPageAuth`创建；`docs/legacy-page-source-map.json:12-13`明确reservedByUserDecision=true，本次只记录已确认暂未开放状态，不擅自新增业务。未读取非Home样式，不生成UI。

# /pages/Other/WechatVerify/WechatVerify

## 1. 页面定位与用户目标

“微信认证”保留入口，告诉进入者当前功能未开放，返回工作台；不执行微信实名、员工绑定、手机号认证或证书管理。旧源PC `D:/Project/webdatabase/TQ/index.html:77`“微信认证管理...”实际href=/Building.html；仓库移动index:759-766也只有无绑定卡。一级模块“其他/微信认证”。

## 2. 入口与出口

Home其他/微信认证→此route，无业务query；`goHome`→`wx.reLaunch('/pages/Home/Home')`；工厂另有goBack供原生/上层调用，栈多时navigateBack，无栈Home，但WXML可见操作只有返回工作台。没有选择器/回传/返回刷新或后端调用。

## 3. 信息模块与字段全量表

|业务中文/API或data键|类型/优先级|展示、编辑、必填、来源|
|---|---|---|
|页面标题 pageTitle|string P0|固定微信认证，只读，无API|
|状态文案|固定string P1|暂未开放/此功能暂未开放|
|说明 description|string P1|“微信认证管理暂未开放。当前员工登录与工作台可正常使用。”|
|返回工作台按钮文案|固定string P0|只读标签，不是业务数据|

无业务数据字段、无隐藏表单、无文件/认证票据/手机号码/账号输入。pageAuthState/pageAuthMessage/pageAuthMounted是统一准入壳，不是认证业务结果。

## 4. 筛选搜索排序与Tab

没有筛选、搜索、排序、分页或Tab；onLoad只填导航布局；不自动发数据查询。用户query没有被工厂解析成认证操作。

## 5. 交互操作清单

唯一可见核心操作“返回工作台”reLaunch Home，无确认。auth-state准入失败可点其统一重试；不提供认证提交、撤销、审核、上传、删除、ActionSheet或扫码。

## 6. 状态与边界场景

准入checking/authenticated/登录失效及重试由withPageAuth承载；业务内容仅“暂未开放”，不存在业务loading/空数据/提交失败/重复提交/状态禁用。没有接口就不编造API失败提示。微信绑定流程在独立EmployeeBind页，不与此保留页混淆。

## 7. Web端对照说明

|分类|旧具体操作 vs 当前|证据|
|---|---|---|
|已还原|旧PC Building/移动静态无动作入口的“未开放”语义，当前明确暂未开放并可返回|source-map reservedByUserDecision；PC index:77；仓库index:759-766|
|新增|旧移动卡无点击业务，当前注册route/统一员工准入/返回工作台|WechatVerify.js/WXML、reserved-page.js:3-11|
|无法确认|没有证据表明Building后藏已上线认证handler，不能把名称当完整认证需求|本次源码范围无认证API调用；若另有产品实现必须提供确切来源，不凭空补业务|

# /pages/Other/MessageBoard/MessageBoard

## 1. 页面定位与用户目标

“留言本”保留入口，显示留言功能暂未开放，并建议日常通知使用工作台公告。一级模块“其他/留言本”；旧权威仓库 `待移植/TQM/index.html:247-251,816-823`均静态卡，无href/onclick业务。不是已有消息/通知列表。

## 2. 入口与出口

Home其他/留言本→此route，无业务query；可见“返回工作台”reLaunch `/pages/Home/Home`，并未直接跳Announcement。工厂goBack的栈/无栈兜底与微信认证工厂相同，完整行为为栈>1 navigateBack，否则reLaunch Home；本route无选择器返回/刷新协议。

## 3. 信息模块与字段全量表

|业务中文/API或data键|类型/优先级|展示、编辑、必填、来源|
|---|---|---|
|标题 pageTitle|string P0|固定留言本，只读|
|状态|固定string P1|暂未开放/此功能暂未开放|
|说明 description|string P1|“留言功能暂未开放。需要查看工作通知，可返回工作台进入公告通知。”|
|返回工作台|固定按钮string P0|可点击，非数据字段|

无留言id/作者/时间/正文/图片/已读/未读数据，没有隐藏草稿输入、文件、业务DTO或数据库表依赖。

## 4. 筛选搜索排序与Tab

无筛选/搜索/排序/分页/Tab，无自动业务请求。说明提到公告但没有生成公告筛选条件或直达链接。

## 5. 交互操作清单

核心返回工作台；auth-state统一重试。没有发表、回复、编辑、删除、标已读、上传、分享、ActionSheet或危险操作，也没有提交确认文案。

## 6. 状态与边界场景

只有统一登录准入检查/失败/重试和已授权的暂未开放静态状态；无业务加载/空/接口失败/重复提交。换号由页面准入壳重新挂载，文案不冒充个人消息数据。

## 7. Web端对照说明

|分类|旧具体操作 vs 当前|证据|
|---|---|---|
|已还原|旧留言本只是无绑定占位入口，当前仍不提供留言写功能，符合source-map已确认保留状态|仓库TQM/index:247-251,816-823；docs/legacy-page-source-map.json:13|
|新增|当前独立注册页、明确说明和返回工作台按钮，不再点击无反应|MessageBoard.js/WXML、reserved-page.js|
|无法确认|无证据存在已上线留言列表/发表handler，不由名称推断遗漏数据库表|本route无API调用；外部TQM不是替代权威版本|
