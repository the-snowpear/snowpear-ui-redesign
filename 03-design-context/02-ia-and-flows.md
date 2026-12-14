# 02 · 信息架构、全局契约与真实业务流

> 来源采集：2026-11-29；入口/边界收口：2026-11-30。用途：给后续设计者提供可离线使用的业务与导航上下文，不是设计稿、重构建议或迁移合格证明。除Home的独立视觉资料外，本文件只记录业务结构，不采集其他页面旧UI样式。

## 1. 阅读约定与证据边界

- 本文件自包含登录、身份、菜单、权限、导航和核心流程。字段、类型、候选与样本见 [03 领域数据与枚举](03-domain-data-and-enums.md)、[03a 字段契约](03a-field-contracts.md)、[03a 内联契约](03a-inline-contracts.md)、[03a 枚举和状态转移](03a-enums-and-transitions.md)、[03a 样本目录](03a-sample-catalog.md)；逐路由业务入口见 [05 来源与覆盖表](05-source-map-and-coverage.md)，差异/未核实项归 [06 账本](06-gaps-and-open-questions.md)，旧字段/动作的定向消歧见 [06a 语义映射](06a-legacy-field-action-map.md)。Home 现行视觉见 [01](01-home-visual-dna.md) 与 [01a](01a-home-style-reference.md)；[07 全包结构/有限语义审计](07-completeness-and-validation.md)、[07a Home](07a-home-validation.md)、[07b 备件](07b-parts-validation.md) 与 [validation.json](validation.json) 分层记录验证，不视为全量业务运行通过。
- 03最终登记为82个固定候选组、18个动态字典来源组、84类实体/子实体、254条顶层样本，真实数据库样本0。填稿主库是 [domain-samples.json](samples/domain-samples.json)；另4份 [directory](samples/directory-sample-definitions.json)、[dispatch-parts](samples/dispatch-parts-sample-definitions.json)、[documents-prices](samples/documents-prices-sample-definitions.json)、[finance-hr](samples/finance-hr-sample-definitions.json) 是构建definition，不重复计样本或充当真实字典全集。
- 06a的382条是06附B自动未唯一匹配输入（306字段+76动作）的逐条语义消歧，不是382项缺陷或新页面。A可定位303、B非业务包装3、C明确无等价/旧未生效/停用/平台差异73、D旧值链静态不明3；可读/隐藏/转独立详情/当前停用分开使用，映射完成不代表04对应补丁已终验。平台注册仍为99、非Home独立七节模板仍为98。
- 证据根 `WX` = `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/`；`BE` = `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/`；`OLD` = `D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/`。后面的 `路径:行号` 仅说明采集依据，不是使用资料包需要打开的依赖。
- 以当前工作树为准，含用户任务开始前未提交的业务修改。未读旧 design-previews，未启动服务、微信开发者工具、旧网站或数据库；未执行任何业务写入。源码有接口、SQL 或返回字段，不等于该接口已在生产环境成功运行。
- 本资料不把硬编码账号或姓名升级为角色。`SPECIAL_ACCOUNT_A/B` 分别表示当前代码中两个固定 username 例外；`SPECIAL_ACCOUNT_HR` 是另一固定账号，报告/派工工作流/库房的同原值例外也复用该别名。`SPECIAL_ACTOR_NAME_A/B` 表示审批范围中的两个固定姓名例外；`SPECIAL_FINANCE_NAME` 表示发票服务中的固定姓名例外；`SPECIAL_TECH_NAME_A/B` 表示休假审批中的两个固定技术部负责人姓名。部品申请首个固定审核姓名/login分别用`SPECIAL_PARTS_REVIEWER_A`/`SPECIAL_PARTS_REVIEWER_ACCOUNT_A`，另一个姓名/login复用`SPECIAL_FINANCE_NAME`/`SPECIAL_ACCOUNT_HR`，不误当Home A/B或审批范围NAME_A/B。别名保留条件差异，不披露原账号/姓名；同原值统一别名，不代表姓名与账号条件可互换或是一种正式角色。

## 2. 系统范围与真实入口

这是内部员工业务工作台，业务包括受理申请、维修/非维修/点检/拜访执行、审核确认、CRM、合同收费开票与报销、部品申请库存出入库维修 DOA、人事日历休假、资料检索、客户/安装设备/供应商/产品基础资料和公告。

### 2.1 实际启动、一级入口与非业务页

1. **当前默认启动页是 `pages/Home/Home`**，因为它是 `app.json.pages[0]`。`pages/index/index` 仍注册，含 SDK 示例和“进入工作台/个人信息”的公共入口，但不是当前首项启动路由。
2. **没有 `tabBar`，也没有自定义 tabBar**。Home 的侧边抽屉是页内锚点导航，9 个业务分区加 Home 锚点，不是 10 个 tab 页面。
3. Home 页面内定义顶部导航；`components/home-top-nav/` 是空目录，不可当作运行中的导航组件。
4. `pages/logs/logs` 是空生命周期占位；`websocket`、`websocket_signalr`、`LivePusher`、`QrCode` 是已注册 SDK 示例。它们不是未注册残留，更不能冒称完整生产业务功能。
5. `pages/Home/WeatherSky/WeatherSky` 是已注册的本地天气分包验收页，可选 11 天气场景 × 4 时段；不请求业务接口、不读取账号。它既不是新业务模块，也不是未注册测试文件。
6. `Other/WechatVerify` 与 `Other/MessageBoard` 是明确“暂未开放”的已注册占位页，不能在设计中虚构认证管理或留言增删改查。

**证据**：`WX/app.json:2-19,20-203`；`WX/pages/index/index.js:6-14,112-147`；`WX/pages/Home/Home.js:533-731,940-950`；`WX/pages/Home/WeatherSky/WeatherSky.js:1-4,27-44`；`WX/pages/Other/WechatVerify/WechatVerify.js:1-3`；`WX/pages/Other/MessageBoard/MessageBoard.js:1-3`。

### 2.2 当前准入接入审计

99 个注册页面的静态接入分类为：

| 类别 | 数量 | 含义 |
| --- | ---: | --- |
| 显式 `withPageAuth` 页面 | 90 | 业务页先确认员工会话，再运行原业务生命周期 |
| 专用入口/协调器 | 3 | Home、index、EmployeeBind；不是公共包装器遗漏 |
| SDK 示例/空日志页 | 5 | logs、websocket、websocket_signalr、LivePusher、QrCode；未见直接业务准入器 |
| 天气验收页 | 1 | 本地资源验收，不读账号 |
| 合计 | 99 | 90 + 3 + 5 + 1 |

`auth.PUBLIC_PAGES` 只列 index 与 EmployeeBind；这不意味着所有其余 Page 都被全局替换或自动加守卫。本项目没有全局替换 `Page`/`wx.request`。需要区分“公共工具认定的公开路由”和“实际已显式接入的页面”。

**证据**：`WX/utils/auth.js:18-26`；`WX/utils/page-auth.js:7-9,19,120-180`；对 `app.json` 全部路由 JS 的静态检查。该计数不证明所有业务请求的细粒度动作权限一致。

## 3. 登录、绑定、会话过期与身份隔离

### 3.1 当前正常登录链

1. Home 或受保护页调用 `auth.ensureAuthorizedPage`。服务器短期成功结果可复用，否则 `POST /api/WeChatLogin/CheckSession`，请求 `{ sessionId }`。
2. 没有凭据或服务器明确返回 `session_invalid`/`bind_required`，才清理当前身份并去 `pages/Login/EmployeeBind/EmployeeBind?returnTo=...&message=...`。
3. EmployeeBind 先 `checkSession` 尝试自动恢复；**只在明确未登录时挂载登录表单**。网络失败处于 unavailable 并重试，不把正常凭据删掉。
4. 用户输入员工登录名和密码；前端 `wx.login` 取 code，密码做 `util.sha256`；正常按钮直接调用 `POST /api/WeChatLogin/EmployeeLogin`，发送 `{ code, login, password }`。
5. 后端以微信 code 换身份，再从 `HRPersonalInfoTable` 校验账号、密码及在职状态“正式/试用”，将员工 Login、SessionId 与微信 OpenId 关联，写登录日志和最后登录时间。
6. 前端只认成功响应中的 `login`，不把输入框值当已确认 owner。若成功响应缺员工 login，强制 `CheckSession` 补确认。成功后 `reLaunch` 回原业务路径；导航失败回 Home。

**证据**：`WX/pages/Login/EmployeeBind/EmployeeBind.js:31-44,84-142,188-217`；`BE/Controllers/WeChatLoginController.cs:576-705`；`WX/utils/auth.js:155-200,308-371,408-440`。

### 3.2 仍存在但不是正常按钮链的兼容接口

- 登录页保留 `ensureSessionId` → `CompleteLogin`、`checkBindStatus` 方法；当前 `onBindTap` 不调用它们，不能把正常流程写成“先 CompleteLogin、再 CheckBindStatus、再 BindEmployee”。
- 后端仍有 `CompleteLogin`、`CheckBindStatus`、`BindEmployee`；这些是兼容能力。`app.js` 中旧 getUserProfile/getUserInfo 登录实现整段注释停用。
- `app.js` 注释中的 `pages/Login/Login.js` 不是已注册页面，实际员工登录 route 是 EmployeeBind。

**证据**：`WX/pages/Login/EmployeeBind/EmployeeBind.js:219-264`；`WX/app.js:78-81`；`BE/Controllers/WeChatLoginController.cs:192,1022,1072`。

### 3.3 会话有效期与异常语义

| 服务端结果 | 客户端处理 |
| --- | --- |
| 成功，且员工 login、serverTime、expiresAt 合法 | 建立已确认身份，放行 |
| 缺失/不存在的 SessionId、缺 OpenId/活动时间、超过 14 天无活动、续期时身份映射变化 | 明确 session_invalid，清理并回登录 |
| 微信会话未绑定员工 | bind_required，回员工登录 |
| 网络失败、503、非对象/异常业务响应 | unavailable，保留凭据，显示重试 |
| 页面/会话/前台轮次已变 | discarded，迟到响应不得导航或写当前页面 |

- 后端有效期是 **14 天无活动**。恰好 14 天仍有效；超过才失效。时间基准是服务器 `WeChatUserInfo.LastLoginTime`，不是设备时间或本地镜像。
- 续期 UPDATE 同时限定原 SessionId、OpenId、Login、有效活动时间，必须以 UPDATE OUTPUT 的当前映射成功为准。
- 会话恢复不额外重新查询在职状态；密码登录有正式/试用门槛。部分新业务服务自己的 Actor 解析又检查正式/试用，这属于业务动作层，不可合并成全局会话规则。
- 成功结果只在本次进程内复用 60 秒；进入前台增加轮次，尚有效的近期成功结果不延长原 checkedAt；在途旧轮次结果作废。同一轮请求合并。
- 业务 `authorization` 缓存是独立的账号内存缓存，5 分钟新鲜期。CheckSession 与 GetDashboard 没有合并：前者确认身份，后者取权限、待办、统计等。

**证据**：`BE/Services/Auth/BusinessSessionService.cs:10-39`、`BusinessSessionRepository.cs:14-45`；`BE/Controllers/WeChatLoginController.cs:723-752`；`WX/utils/auth.js:18,219-245,400-476`；`WX/utils/cache/policies.js:190-195`。

### 3.4 页面准入、换号、退出

- `withPageAuth` 在确认后才执行原 `onLoad`；异步 onLoad 完成后再调用原 onShow，原 onReady 等业务正文实际挂载后交付。
- 同账号复查保持正文、筛选与滚动；冻结交互而不是反复拆正文。换号重建目标页，旧 session 的 setData 和用户事件失去资格。
- Home 有专用 `ensureHomeReady`，确认后初始化天气、时钟、待办及定位；再次显示可刷新，不用普通页包装器替换其时序。
- Home 退出先确认，再 `auth.clearLoginState`，清 session、确认 owner、账号缓存、历史身份镜像及账号定位记录；递增 generation，防迟到响应污染；去登录时 returnTo=Home。
- 未发现正常退出按钮调用后端注销接口。因此这里只能说“客户端撤销并清理身份”，不能说服务器 SessionId 已被注销失效。

**证据**：`WX/utils/page-auth.js:45-117,128-179`；`WX/pages/Home/Home.js:1038-1090,1728-1745`；`WX/utils/auth.js:94-146`。

### 3.5 returnTo、页面返回与遮罩协议

- returnTo 仅允许 `/pages/...` 内部路径；公开入口或非法格式回 Home。查询参数逐项 encode；已是内部路径时不整串二次 decode，以免破坏值里的 `&`。
- 登录跳转当前有页面栈则 redirectTo，否则 reLaunch；登录成功一律 reLaunch 目标，失败回 Home。相同导航合并，不同导航排队。
- 大量业务详情优先 navigateBack，短栈时回所属列表或 Home。没有一个适用于所有页面的统一“保存后退一层”规则。
- `behaviors/overlay-back-intercept.js` 通过各页 `getOpenOverlayClosers()` 的顶层优先数组拦截返回，优先关面板/弹层；不要设计成所有返回键立刻离页。
- 未发现全局 eventChannel 业务总线。刷新由页面 onShow、私有标记、上一页方法调用和服务端重新加载各自实现。

**证据**：`WX/utils/auth.js:254-341`；`WX/behaviors/overlay-back-intercept.js:18-25,46-132`；第 8 节列出具体返回例外。

## 4. Home 菜单和信息架构

### 4.1 主模块是静态入口，不是按角色隐藏的菜单

`buildModuleGroups` 构造 9 分区、61 个入口；`applyModuleBadgeData` 只补角标，不按 Authority 删除入口。快捷操作同样静态构造。能看到入口，不等于能操作、能看全国或通过业务 API。

| 分区 | 当前业务入口（按代码顺序） |
| --- | --- |
| 受理申请（4） | 维修受理、新非维修、新计划、申请部品 |
| 审核确认（11） | 在线受理、维修派工、非维修确认、计划审核、部品审核、合同审核、费用确认、无收费确认、采购审批、付款审批、休假审批 |
| 派工管理（7） | 在线案件、数坤派单、派工查询、点检项目、小黑板、报销单、派工评分 |
| CRM（6） | CRM、计划、F/P、联影价格、Philips 价格、SIMENS 价格 |
| 台账管理（8） | 合同、收费单、发票、到款、领用、采购、付款、数电发票 |
| 部品管理（5） | 部品查询、库存查询、出库部品、维修部品、DOA 部品 |
| 休假考勤（4） | 工作日历、休假查询、休假申请、换休查询 |
| 资料文档（8） | CANON XC、手册、FSM、维修报告、MX-16、AccessCT、HOLOGIC、公司文献 |
| 其他（8） | 微信认证、用户查询、设备查询、供应代理商、产品查询、公告通知、使用帮助、留言本 |

**命名注意**：Other 的“用户”是客户资料而非员工；设备查询是安装设备。员工通讯录是另一套 QuickApply 入口。业务源和真实对象见 03/05，不能按路由英文名误认。

### 4.2 非模块入口

- 快捷操作 8 项：本人待办（页内弹窗）、工作日历、我的位置、通讯簿、使用帮助、留言板、办事处、我的信息。
- 四待办卡：待安排事项 → 小黑板 `areaScope=located`；待在线受理 → OnlineSupportList；未到达 → NoArrivalDispatch；未完成 → NoFinishDispatch。
- 实时统计：工程师出差与业务出差 → TravelList `category=engineer/business`；未读公告 → 公告列表。
- 模块内“小黑板”使用 `areaScope=responsible`。它与上方待安排事项虽同一路由，**区域口径不同**。
- 本人待办弹窗只显示 count>0 的七种：本人部品审核、合同审核、休假审批、采购审批、付款审批、未关闭派工、未结束计划。默认进入 Home 首次数据与页面就绪后可自动提示；无待办不凭空造空任务。
- 角标不是功能权限。待办总量、本人量、列表默认筛选与搜索后的口径并不必然相同。

**证据**：`WX/pages/Home/Home.js:444-529,533-731,755-837,840-929,1748-1878`。

## 5. 权限：字段、原子条件与数据可见范围

### 5.1 真实身份字段，不存在统一角色枚举

后端从已确认的员工 login 读 HR 档案，返回 context：`login`、`name`、`authority`、`department`、`myArea`、`locatedArea`、`dutyRegion`、头像、电话和值班技术支持。MyArea 是负责区域，LocatedArea 是所在区域；部分服务会回退，部分明确不回退。Name 用于旧业务姓名字段匹配，Login 用于员工账号/会话归属，二者不能替代。

`Authority` 的候选列含 Authority/职务/职位汇总等；`Department`、区域候选列也做元数据兼容。没有查真实库，不能保证生产库最终命中哪一个列。

| 码/字段值 | 源码可确认的业务解释 | 不可推广的边界 |
| --- | --- | --- |
| GM | 总经理/部分全国分支 | 不表示所有页面都只认 GM；有的用 M 子串，有的看总部或账号例外 |
| M | 经理类条件 | 仍大量用子串，会命中 GM/AM/PM 等，不能改写成完整 token 匹配 |
| AS | 文员/区域辅助类条件 | 有的看负责区域，有的看所在区域，有的被 S 子串命中 |
| TP | 技术专家派工/审核类条件 | 可派工不等于任何列表全国 |
| FD | 财务类条件 | 合同全国、费用财务分支、发票操作等不同；收费单列表不因此自动全国 |
| AM | 部分管理/附件删除/非正常合同派工条件 | 无统一正式中文枚举，不能直接命名成一种全站管理员 |
| PM | 部品附件管理条件 | 代码可确认用途；M 子串的额外命中仍存在 |
| PD | 库存出库条件 | 可确认出库能力，正式角色中文名未证实 |
| GS | 合同列表全国条件之一 | 正式角色中文含义未证实 |
| S | 多处文员/管理式子串条件 | 可能读 Authority，也可能读 department，绝非全站同一个角色 |
| G / D | Home 待办的字母子串条件 | 这是旧表达式的原样语义，不是新增正式角色码 |

**证据**：`BE/Controllers/HomeDashboardController.cs:6251-6266,8655-8688`；`BE/Services/PartManagement/PartStockWriteService.cs:16-17`；下列逐业务条件。旧权限报告仅作线索，其“建议改完整集合匹配”不是当前实现事实。

### 5.2 当前可见范围矩阵（不是统一 RBAC 规则）

| 业务面 | 当前服务端范围 | 核实代码 |
| --- | --- | --- |
| Home 四待办计数 | Authority **含 G 或 D**，或 SPECIAL_ACCOUNT_A/B：全国。其余：安排/在线按负责区域；未到达/未完成 M/AS 按负责区域，其他按 RequesterBy LIKE 姓名 | `BE/Controllers/HomeDashboardController.cs:7671-7699,8655-8688` |
| 小黑板列表/详情弹层 | 全国只认大写 GM 子串或 SPECIAL_ACCOUNT_A/B；非全国按入口 areaScope=located 所在区域、responsible 负责区域；未指定优先所在再负责，空区域保留空等值，不放宽 | 同文件 `:3432,3631-3668` |
| 未到达/未完成列表 | 全国 GM 或 SPECIAL_ACCOUNT_A/B；其余 M/AS 负责区域，其他本人 RequesterBy。与 Home G/D 计数不可强行合并 | 同文件 `:7920-7928` |
| 实时出差 | 通过会话后按 category、在途和时间条件取全国结果；仓储方法不收员工区域 scope | `HomeDashboardController.cs:322-361`；`Services/HomeDashboard/HomeDashboardTravelRepository.cs:52-101` |
| 派工查询 | 大写 M 子串全国；AS 本区域；其他按本人/负责或关联设备。小写 m 不升格 | `BE/Controllers/DispatchController.cs:1165-1187,1344` |
| 点检列表 | 构造全国 scope，区域空；不是照抄派工查询权限 | 同文件 `:1190-1199` |
| 派工评分列表 | 大写 GM/GS/FD/TP 全国；否则 AS/M 区域；其他本人。与派工查询“M 全国”不同 | 同文件 `:44-64` |
| 报销列表 | 大写 GM/GS/FD 全国；否则 AS/M 区域；其他本人；不把含 M 的普通区域经理扩大成全国 | 同文件 `:362-383` |
| 数坤列表 | 构造全国检索；正式派工另验 Accept 且 M/预派本人；配置/附件页仍占位，不能把兼容附件 API 当已开放 UI | 同文件 `:87-100`；`DispatchShuKunService.cs:722-776`；逐页文档已核 WXML |
| CRM 列表与选项 | 仅大写 GM 全国；M/AS 严格 myarea（空值不回退）；其他五列 PersonInCharge、PersonInCharge05、PersonInChargeSales、08、09 LIKE 姓名 | `BE/Controllers/CRMController.cs:956-981,1165-1200` |
| CRM 详情/同院资料 | 按设备及同院前8位读取，不套 CRM 列表的角色 scope；字段/子对象修改另验能力与归属，不能因列表受限就删详情子卡 | `Services/CRM/CRMDetailService.Read.cs:27-82,559-578` |
| 计划列表 | 默认是本人未结束计划（CloseDate NULL、非结束/取消），不叠搜索 scope；搜索 scope GM 全国、M/AS myarea、其他 Recoder/三销售关联，按 IgnoreCase 子串；无总部或 A/B 账号全国特例；区域/人员锁定也是契约 | `CRMController.cs:984-1013,1436-1594` |
| F/P 列表 | GM 全国、M/AS myarea、其他三销售列；不是把 CRM 五列直接复用 | `BE/Controllers/CRMController.Funnel.cs:235-263,391-416` |
| 合同列表 | M/GS/FD 子串全国；AS 区域；其他三销售关联字段；服务 scope 的区域有回退 | `BE/Controllers/FinanceManagementController.cs:934-955`；`Services/FinanceManagement/FinanceContractService.cs:281-296` |
| 收费单列表 | 只认 M 全国，AS 严格 myarea，其余本人关联；不能套合同 GS/FD 全国 | `FinanceManagementController.cs:958-971`；`ChargesBrowseService.cs` |
| 发票浏览 | 大写 M 全国；其他所有人严格 myarea 等值，无 LocatedArea 回退 | `Services/FinanceManagement/ReceiptBrowseService.cs:239-245` |
| 数电发票 | 不论管理角色都限定 InvoiceOwner LIKE 当前姓名；更新也带本人归属条件 | `Services/FinanceManagement/EInvoiceBrowseService.cs:163-166,298-320` |
| 维修派工待办 | 登录后列表只限定未区域派工、四种处理结果与日期，不加区域/本人范围；详情/生成单号/保存再验 M/TP；Home 角标却按 GM 与负责区域分档 | `ReviewConfirmationController.cs:45-85,116-118,2206-2238,3125-3129`；`HomeDashboardController.cs:7931-7938` |
| 非维修确认列表/详情 | 有效已绑定员工会话后，列表/计数读取 NonServiceTobeDispatchListView，服务端 whereSql 为空，不追加 GM/总部、M/AS 区域或本人三档；详情仅 RefNo 等值 + 可选 SApparatusID 等值。当前 WX 与旧 Web 的三档分支均在注释，不是活动范围。视图定义未查，不把“无附加账号/区域过滤”说成任意全库可读；写资格独立 | `BE/Controllers/ReviewConfirmationController.cs:1504-1557,2096-2145`；`BE/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:1750-1814,4027-4048`；`WX/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:823-851`；`OLD/TQM/audit/NoServicetobeAudit.html:394-416` |
| 采购/付款审批列表 | 登录后可见全部待审；filterMode=mine 才追加当前审核人精确匹配；写入 GM 或当前审核人。与 Home 范围角标不同 | 同文件 `:3526-3542,3632-3650,4734-4743` |
| 合同审核 | GM 全国；M/AS 严格 myarea 对 EndArea/Area，无总部例外或空区域回退；其他销售/审核人/客户负责人/签订人关联 | 同文件 `:3458-3495` |
| 计划审核 | GM 全国；M/AS 严格负责区域；其他提交人 LIKE 姓名。总部不是本页全国例外 | `Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:4556-4582` |
| 无收费确认 | GM 全国；M/AS **所在区域 LocatedArea**；其他 RequestBy/RequesterBy LIKE 姓名 | 同文件 `:3998-4024` |
| 部品审核 | GM、总部、两个固定姓名例外全国；TP 负责区域 OR 当前审核人；M/AS 严格 myarea；其他申请人。TP 搜索保留旧 OR 优先级特殊分支 | 同文件 `:3183-3192,3258-3313` |
| 费用确认 | 区域 tab：GM 全部待经理确认；FD 固定 Area='FD'；M/AS myarea；其他录入/工程/销售负责人。财务 tab：GM/FD 全域待财务确认，M/AS myarea，其他本人关联 | 同文件 `:4156-4238` |
| 休假审批列表 | 按顺序：GM 全国；否则 SPECIAL_TECH_NAME_A/B 仅技术部；否则 M/AS 严格 myarea；其他申请人 name OR 审核人 auditor LIKE 姓名。不能用总部替代全国，也不能忽略分支顺序 | `ReviewConfirmationAuditService.cs:1250-1296` |
| HR 休假/换休浏览 | 列表方法使用传入姓名、部门/区域等筛选，不可假定所有普通人只能读本人；管理写能力另判断 | `Services/HumanResources/LeaveBrowseService.cs:63,319-338`、`SwapLeaveBrowseService.cs:68,465-486` |
| 工作日历 | 管理能力取 Authority 含 M/AS（Ordinal）；全国人员范围却取 **department 含 GM**。非全国管理人员候选 department=本人 myarea；myarea 空或非管理限本人。Events 再校目标 login；统计仅管理门槛+请求 Area 的部门等值，没有额外限本人 myarea；写 Save 强制本人、Edit 校验原记录 owner | `BE/Controllers/QuickApplyController.cs:707-759,902-993,1015-1049` |
| 员工通讯录 | 列表可浏览；详情另需 Authority 含 GM/AM/S，前端 canViewDetail 与 API 二次校验 | 同文件 `:185-215,227-256,1388-1402` |
| 客户/供应商/安装设备/产品 | 各 Actor 要正式/试用；通用基础目录及客户详情不加身份区域/部门 SQL 限制。客户 AccountIF 空/NULL 与供应商 Y 分类不是角色过滤 | `Services/LegacyDirectory/LegacyDirectoryService.cs`；`Services/LegacyCustomer/LegacyCustomerService.cs:22-32` 及 Read；`Services/LegacyDevice/LegacyDeviceService.cs` |
| 价格、库存、资料 | 当前多个查询服务无身份区域分档；仍有员工会话校验、输入/筛选/动作约束。“无区域过滤”不等于匿名接口 | `Services/Document/AccessCTBrowseService.cs:13`、`FsmBrowseService.cs:13`、`ReportBrowseService.cs:14`；价格及部品页见逐页文档 |
| 公告 | 列表始终 INNER JOIN mine.login=本人，接收人过滤只是共同收件 EXISTS，不切他人收件箱；详情收件人或发送人可读并返回全收件阅读状态。未读按本人 is_read，非旧 AnnouncementTable 区域模型 | `Services/HomeAnnouncement/HomeAnnouncementService.cs:145-205,244-286,440-443,803-804` |

### 5.3 动作权限与状态门槛

动作权限必须与“看到列表/菜单”的权限分开。以下是实际规则，不是拟议角色体系：

| 动作 | 已确认条件 |
| --- | --- |
| 维修派工 | Authority 含 M 或 TP；`ReviewConfirmationController.CanManagerDispatch:3125-3129` |
| 数坤正式派工 | Dispose=Accept 且（大写 M 子串或当前姓名精确等于 TQWorker）；基础登记与接/拒单无附加角色限制。配置/附件仍预留，不能把隐藏附件 API 算页面操作；`DispatchShuKunService.cs:722-776`、[数坤逐页资料](04-pages/shukun-swo.md) |
| 派工评分与报告 | 专家评分 M/TP，经理评分 M；报告编辑还可 S 或本人，详情/服务端分别核实；`DispatchScoreService.cs:232-267`，详见 [评分逐页资料](04-pages/dispatch-score.md) |
| 点检派工 | 合同状态正常：M/AS；非正常（含空）：GM/AM 或 SPECIAL_ACCOUNT_A/B；`HomeDashboardController.CanDispatchBlackboardMaintain:6416-6440` |
| 计划审核保存 | 仅大写 M 子串（GM 因含 M 命中）；`ReviewConfirmationController.CanVisitPlanAudit:3132-3135` |
| 非维修审核 | Trim后的当前姓名与RequesterBy按Ordinal相等，或Authority.Contains("M",Ordinal)；这里“本人”是姓名比较，不是login比较，AS/总部也不是独立放行条件。`BE/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:2334-2347` |
| 部品审批 | M/TP；第三审核人必须 M；同文件 `:3154-3179` |
| 采购/付款审批 | GM 或当前审核人姓名精确匹配；同文件 `:4734-4743` |
| 休假审批 | 当前审核人姓名或 SPECIAL_ACCOUNT_HR；不是“GM 一律可审”；同文件 `:1372-1376` |
| CRM 目标/授权关注 | 目标本身可保存；授权/关注变更需 Authority 含 M/S 或真实销售本人，否则可能返回 partial_success：目标保存但部分受限字段没变。不能把它显示成全失败并盲目重发；`CRMDetailService.Write.cs:226-316` |
| 计划/F/P 编辑与派工 | 申请人本人或 M/AS；已有 RefNo 不能再派工；需审核时不允许绕过，CRM 来源与 dispatch 来源还有上海例外差异；`HomeDashboardVisitPlanRepository.Policy.cs:13-50`、`FunnelDetailService.cs:61-65` |
| 本人派工执行 | 部品流程与费用提交在服务端锁定当前派工并检查本人 login、未关闭等条件；不能因详情可读而改他人工作流；`HomeDashboardDispatchWorkflowActionService.cs:494-502,649-662`、`.Legacy.cs:230` |
| 报销动作 | 审核 M/S/FD；报销 FD；日补贴编辑 AM/AS/FD 或 SPECIAL_FINANCE_NAME（当前服务区分大小写）；不同于列表的全国范围；`DispatchController.cs:583-588`、`DispatchReimburseService.cs:868-876` |
| 收费单修改/开票 | 录入人本人或 M/S/FD；开票还受金额等条件；关联使用本人或 M/AS/FD，与修改条件不同；`ChargesBrowseService.cs:261-262,1297-1310` |
| 合同 | 当前审核人仅可审其未审节点；canEdit 由签订本人或 M/S/FD 派生，但当前主合同保存仅提示“功能完善中，当前修改尚未提交”，不能称已能编辑落库。开票/付款须已填审核结果拼接**恰好 YY**，非购入开票、购入付款并验具体资格；`FinanceContractService.cs:199-207`、`.Detail.cs:22-28`；前端 `ContractDetail.js:905-910` |
| 完整发票详情 | 未开票号且 Editor 才能编辑；审核 M；开票需 FD 或 SPECIAL_FINANCE_NAME 且审批意见 Y；删附件 FD 或该固定姓名；删尾差仅该固定姓名；删/作废 FD/M/S；确认作废 FD/GM；`ReceiptDetailService.cs:24-26,74-79` |
| 客户/供应商互转 | Authority Contains M/S；首营审核却是 IndexOf(M/S)>0；删附件 AM/GM；改天勤码 FD 或客户特定 HR 账号，供应商生成码仅 FD；`LegacyCustomerService.cs:28-31` |
| 产品审核/附件删除 | 读 **department** 而非 Authority；审核 IndexOf(M/S)>0，删除 Contains M/S；`LegacyDirectoryService.Product.cs:13-15` |
| 安装设备附件删除 | Authority Contains M/S；`LegacyDeviceService.cs:36` |
| 库存出库/附件删除 | 出库 GM/PD；附件删除 GM/PM；`PartStockWriteService.cs:16-17` |
| 部品维修记录 | 当前 worker 与操作者姓名匹配才可编辑；`PartsRepairService.cs:111,127` |
| 休假申请/余额/换休与附件 | 申请 Update/End 按状态但**没有 owner 限制，允许代改**；余额/换休维护取 Authority.IndexOf(M/S/FD)>=0。附件本人可传/删，非本人上传取 IndexOf(M/S)>0；删除仍本人。卡片 CanAudit 只表示审批中可开，真正节点审批另验审核人/特定 HR 账号。休假中仅改结束状态/天数/原因；`LeaveApplyBrowseService.cs:279-299,648-650,785-786,1038-1054,1089-1091,1455-1458`；HR 逐页文档已核余额/换休 |
| 公告发布 | Authority 含 M；删除还校验发送人/发布能力；读状态只改当前 login 的 recipient 行；`HomeAnnouncementService.cs:294,440-443,473-479,803-804` |

**固定身份例外也不统一**：Home 的 SPECIAL_ACCOUNT_A/B 与 G/D/GM 范围判断用 Ordinal 区分大小写；点检非正常合同的同一两个账号例外用 OrdinalIgnoreCase。CRM 列表/计划搜索不能继承 Home 的账号全国例外。客户改编码的 SPECIAL_ACCOUNT_HR 是精确账号相等（仅客户 kind），休假审核的同一别名则按忽略大小写账号匹配；发票与报销中的 SPECIAL_FINANCE_NAME 是姓名条件，不可拿 login 字段替代。部品审核/休假审批中的固定姓名分支仍各有自己的全国/技术部语义，不合并成“特殊管理员”。

**原子语义必须保留**：Contains 与 IndexOf>0 不等价；Ordinal 与 OrdinalIgnoreCase 不等价；空 myarea 不必回退；当前姓名与账号不等价；部门含 GM 与 Authority 含 GM 不等价。不得把旧报告中的“迁移建议”写成当前已经采用完整 token RBAC。

### 5.4 对旧权限报告的回查结论

`docs/待移植原网页权限探索报告.md` 是 2026-06 的只读线索。本次引用到的结论均回查当前实现后才写入上表：

- 入口多数静态展示仍成立，但新模块/占位/新增路由必须以当前 Home 为准。
- “首页总部看全部”不能照搬；当前四待办按 G/D/固定账号，列表又按 GM/固定账号。
- “M/AS 本区域”必须具体到负责区域/所在区域/空值；无收费确认与计划审核就不同。
- “资料/价格/库存未见区域限制”仅限检查到的查询，不推出没有动作权限。
- “部门/Authority 都是角色”不成立；产品、日历确实读取 department，其他服务不同。
- 旧报告未确认的 AM/GS/S 等正式中文定义仍不补造；PD 是新采集到的出库能力码。
- 旧报告中的更改权限模型建议不是本次任务；本次不调整业务权限、不写数据库。

## 6. 权威页面树：99 个完整 route

主包 16 页；18 个分包共 83 页；Home 本体 1，非 Home 98。每个 route 均实查 `.js/.wxml/.json/.wxss` 存在。对应绝对源码位置为 `WX + route + 扩展名`；组件、include 模板、共享 JS 不算页面。

### 主包（16）

```text
pages/Home/Home
pages/index/index
pages/logs/logs
pages/websocket/websocket
pages/LivePusher/LivePusher
pages/QrCode/QrCode
pages/websocket_signalr/websocket_signalr
pages/Login/EmployeeBind/EmployeeBind
pages/Profile/PersonalInfo/PersonalInfo
pages/Apply/DispatchApply/DispatchApply
pages/Apply/NoServiceApply/NoServiceApply
pages/Apply/VisitPlanApply/VisitPlanApply
pages/Apply/PartsApply/PartsApply
pages/Apply/quickapply/Directories/Directories
pages/Apply/quickapply/DirectoryProfile/DirectoryProfile
pages/Apply/quickapply/Calendar/Calendar
```

### 分包 01 · pages/Home/BlackboardPending（4）

```text
pages/Home/BlackboardPending/BlackboardPending
pages/Home/BlackboardPending/Detail/Detail
pages/Home/BlackboardPending/VisitPlanDetail/VisitPlanDetail
pages/Home/BlackboardPending/ReportDetail/ReportDetail
```

### 分包 02 · pages/Home/OnlineSupportList（2）

```text
pages/Home/OnlineSupportList/OnlineSupportList
pages/Home/OnlineSupportList/Detail/Detail
```

### 分包 03 · pages/Home/MyLocation（1）

```text
pages/Home/MyLocation/MyLocation
```

### 分包 04 · pages/Home/TravelList（1）

```text
pages/Home/TravelList/TravelList
```

### 分包 05 · pages/Home/Announcement（3）

```text
pages/Home/Announcement/List/List
pages/Home/Announcement/Detail/Detail
pages/Home/Announcement/Publish/Publish
```

### 分包 06 · pages/Home/NoArrivalDispatch（1）

```text
pages/Home/NoArrivalDispatch/NoArrivalDispatch
```

### 分包 07 · pages/Home/NoFinishDispatch（1）

```text
pages/Home/NoFinishDispatch/NoFinishDispatch
```

### 分包 08 · pages/Home/DispatchDetail（1）

```text
pages/Home/DispatchDetail/DispatchDetail
```

### 分包 09 · pages/Home/WeatherSky（1）

```text
pages/Home/WeatherSky/WeatherSky
```

### 分包 10 · pages/ReviewConfirmation（10）

```text
pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch
pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit
pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit
pages/ReviewConfirmation/ChargesAudit/ChargesAudit
pages/ReviewConfirmation/VisitPlanAudit/VisitPlanAudit
pages/ReviewConfirmation/PartsAudit/PartsAudit
pages/ReviewConfirmation/ContractAudit/ContractAudit
pages/ReviewConfirmation/PurchaseAudit/PurchaseAudit
pages/ReviewConfirmation/PaymentAudit/PaymentAudit
pages/ReviewConfirmation/LeaveAudit/LeaveAudit
```

### 分包 11 · pages/QuickAccess（2）

```text
pages/QuickAccess/OfficeLocations/OfficeLocations
pages/QuickAccess/HelpCenter/HelpCenter
```

### 分包 12 · pages/Dispatch（8）

```text
pages/Dispatch/DispatchBrowse/DispatchBrowse
pages/Dispatch/MaintainBrowse/MaintainBrowse
pages/Dispatch/MaintainDetail/MaintainDetail
pages/Dispatch/OnlineSupportBrowse/OnlineSupportBrowse
pages/Dispatch/ReimburseBrowse/ReimburseBrowse
pages/Dispatch/ReimburseDetail/ReimburseDetail
pages/Dispatch/DispatchScoreBrowse/DispatchScoreBrowse
pages/Dispatch/ShuKunSWOBrowse/ShuKunSWOBrowse
```

### 分包 13 · pages/FinanceManagement（13）

```text
pages/FinanceManagement/ChargesBrowse/ChargesBrowse
pages/FinanceManagement/ChargesAdd/ChargesAdd
pages/FinanceManagement/ChargesDetail/ChargesDetail
pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply
pages/FinanceManagement/ReceiptBrowse/ReceiptBrowse
pages/FinanceManagement/ReceiptDetail/ReceiptDetail
pages/FinanceManagement/IncomeBrowse/IncomeBrowse
pages/FinanceManagement/ClaimBrowse/ClaimBrowse
pages/FinanceManagement/ContractBrowse/ContractBrowse
pages/FinanceManagement/ContractDetail/ContractDetail
pages/FinanceManagement/PurchaseBrowse/PurchaseBrowse
pages/FinanceManagement/PaymentBrowse/PaymentBrowse
pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse
```

### 分包 14 · pages/PartManagement（7）

```text
pages/PartManagement/PartsBrowse/PartsBrowse
pages/PartManagement/PartStockBrowse/PartStockBrowse
pages/PartManagement/PartsDeliverBrowse/PartsDeliverBrowse
pages/PartManagement/PartsRepairBrowse/PartsRepairBrowse
pages/PartManagement/PartsRepairDetail/PartsRepairDetail
pages/PartManagement/PartsDoaBrowse/PartsDoaBrowse
pages/PartManagement/PartsDoaDetail/PartsDoaDetail
```

### 分包 15 · pages/CRM（8）

```text
pages/CRM/CRMBrowse/CRMBrowse
pages/CRM/CRMDetail/CRMDetail
pages/CRM/VisitPlanBrowse/VisitPlanBrowse
pages/CRM/FunnelBrowse/FunnelBrowse
pages/CRM/FunnelDetail/FunnelDetail
pages/CRM/UIPriceBrowse/UIPriceBrowse
pages/CRM/PhilipsPriceBrowse/PhilipsPriceBrowse
pages/CRM/SimensPriceBrowse/SimensPriceBrowse
```

### 分包 16 · pages/HumanResources（3）

```text
pages/HumanResources/LeaveBrowse/LeaveBrowse
pages/HumanResources/LeaveApplyBrowse/LeaveApplyBrowse
pages/HumanResources/SwapLeaveBrowse/SwapLeaveBrowse
```

### 分包 17 · pages/Document（8；name=document）

```text
pages/Document/CANONXCBrowse/CANONXCBrowse
pages/Document/ManualBrowse/ManualBrowse
pages/Document/FSMBrowse/FSMBrowse
pages/Document/ReportBrowse/ReportBrowse
pages/Document/Mx16Browse/Mx16Browse
pages/Document/AccessCTBrowse/AccessCTBrowse
pages/Document/HologicErrorBrowse/HologicErrorBrowse
pages/Document/CompanyDocumentBrowse/CompanyDocumentBrowse
```

### 分包 18 · pages/Other（9）

```text
pages/Other/UserBrowse/UserBrowse
pages/Other/UserDetail/UserDetail
pages/Other/DeviceBrowse/DeviceBrowse
pages/Other/DeviceDetail/DeviceDetail
pages/Other/CompanyBrowse/CompanyBrowse
pages/Other/CompanyDetail/CompanyDetail
pages/Other/ProductBrowse/ProductBrowse
pages/Other/WechatVerify/WechatVerify
pages/Other/MessageBoard/MessageBoard
```

### 分包与资源约束

- Home 关联命名空间共 16 页 = Home 本体 + 9 个关联分包的 15 页，不将 weather-sky 组件另算一页。
- `WeatherSky` 分包预加载由 `app.json.preloadRule` 配置；Home 用 usingComponents + componentPlaceholder 异步引用分包组件。天气 31 图由 `project.config.json.packOptions.include` 强制打包。
- 主包与各分包的归属是发布边界，不是业务页面层级。CRM 价格页在路由上属 CRM 分包，在本资料责任划分中属备件价格组，不改变源码归属。
- `Page(...)` 活动源码 99 处均在注册集合；未发现未注册 Page。另有共享 JS 工厂、5 个非页面 WXML include 模板、4 个真实组件，不可用文件数量代替页面数。

## 7. 跨页导航和入口参数协议

下表列的是源码实际存在的路由链接或 onLoad 契约；列表内部的弹层、查找、编辑不另造页面。没有参数的路由不代表页面没有状态，筛选多为页内数据和 API 请求参数。

| 出发/目标 | 参数或实际处理 |
| --- | --- |
| 任意受保护业务页 → EmployeeBind → 原页 | returnTo（保留查询）、message；登录成功 reLaunch；路由参数不携带身份凭证 |
| Home 待安排/模块小黑板 → BlackboardPending | areaScope=located / responsible；不可互换 |
| Home 出差统计 → TravelList | category=engineer / business |
| 通讯簿 → DirectoryProfile | login=目标员工账号；服务端校验 canViewDetail |
| 公告 List → Detail / Publish | Detail 的 id；Publish 无业务 route 参数 |
| 小黑板 TQD 卡 → BlackboardPending/Detail | refNo 与 id；非 TQD 卡走同页详情/编辑/派工弹层，不是另一个 Page |
| 点检列表 → MaintainDetail | refNo、id；两个详情是不同注册路由，不能合并计数 |
| 小黑板/点检详情 → VisitPlanDetail | refNo 或 visitPlanId，来源区分 source=dispatch/crm（具体调用保留） |
| CRM 详情/计划列表 → VisitPlanDetail | source=crm；优先唯一 visitPlanId，非“电话记录/碰单”再以 refNo 兜底 |
| 相关履历 → ReportDetail | refNo；只读入口带 mode=view，编辑入口由当前页/权限决定 |
| 在线待受理/在线查询 → OnlineSupportList/Detail | ccNo；两列表复用一个详情 route |
| 派工列表、未到达、未完成、出差等 → DispatchDetail | refNo |
| DispatchDetail → ReimburseDetail | refNo，先核本人资格；报销详情兼容 refNo/RefNo 和 id/ID |
| DispatchDetail → ReportDetail | refNo、编辑/查看模式；报告保存有上一页刷新回调 |
| CRM 列表 → CRMDetail | sApparatusId；详情兼容 SApparatusId/ID/id |
| CRMDetail → VisitPlanApply | 当前链接只传 route，不传设备/客户 ID；不可承诺自动带入当前设备 |
| F/P 列表 → FunnelDetail | pipelineId + sApparatusId，两个维度共同关联 |
| 收费列表 → ChargesAdd / ChargesDetail | Add 无来源 ID；Detail 读 id/ID、refNo/RefNo/refno、sApparatusId/SApparatusId/SApparatusID |
| 收费详情 → ChargesReceiptApply | id；source 默认 SF |
| 合同列表 → ContractDetail | contractId 及大小写别名或 id/ID |
| 合同详情 → ChargesReceiptApply | source=HT + id；不能套用收费 SF 的字段/回退入口 |
| 发票列表/关联卡 → ReceiptDetail | id；详情关联卡动态拼 ReceiptDetail/ContractDetail/ChargesDetail，均为已注册 route |
| 客户/供应商列表 → 对应 Detail | id；无 id 时新建；不是员工个人详情 |
| 客户详情 → DeviceDetail | customerId；已有设备以 id 进详情 |
| 客户/供应商类型转换 | 同页保存后 redirectTo 对方 detail?id=...；AccountIF 类型改变时原列表语义不再适用 |
| 维修部品列表 → PartsRepairDetail | ID（维修明细）与 name_id（库存标识）；不可只传其中一种代替 |
| DOA 列表 → PartsDoaDetail | id、deliveryNo、appDetailId；服务端校验主从归属，不是任意 ID 拼接 |
| 库存关联入口 → PartStockBrowse | nameId，可带库存标识深链 |
| 维修报告/文献/手册等附件 | 宿主 previewImage/previewMedia/openDocument/分享或复制链接，不是小程序 web-view 新页面 |
| QrCode SDK 示例 | codeType、scene，仅示例能力，不编造成业务扫码流程 |
| WeatherSky 验收 | scene、period；本地场景切换，无业务身份 |

**证据**：`WX/pages/CRM/CRMDetail/CRMDetail.js:2243-2263`；`pages/CRM/VisitPlanBrowse/VisitPlanBrowse.js:925`；`pages/Home/BlackboardPending/BlackboardPending.js:1731-1754`；`pages/Dispatch/MaintainBrowse/MaintainBrowse.js:1051`；`pages/Home/DispatchDetail/DispatchDetail.js:2625-2631`；`pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply.js:49-57`；`pages/FinanceManagement/ReceiptDetail/ReceiptDetail.js:150-155`；`pages/Other/directory-page.js:119-121`；`pages/PartManagement/PartsRepairBrowse/PartsRepairBrowse.js:113-114`；`pages/PartManagement/PartsDoaBrowse/PartsDoaBrowse.js:29`。入口参数还通过语法树限定真实 onLoad 提取，未把辅助函数的 options 当 route 参数。

## 8. 代码确有的端到端流程与返回刷新

这里区分 **页面跳转** 与 **同一业务记录跨入口流转**。受理保存成功后“回上一页”，不等于自动跳到审核；审核页通过待办/列表读取同一记录。

### 8.1 登录返回原业务页

业务页准入 → CheckSession → 明确失效 → EmployeeBind(returnTo) → wx.login + EmployeeLogin → 已确认员工身份 → reLaunch 原 route 与参数。网络失败停留重试；不会自动清空凭据。换号时重建页面，不复用原账号筛选闭包。

### 8.2 维修受理、在线处理、区域派工、本人执行

Home 维修受理 → DispatchApply 选择客户/设备、填受理信息并保存 → 原页面返回；在线待受理列表/在线查询读取案件 → 共用 ccNo 详情，保存在线故障/建议/结果 → 维修派工列表由有资格的 M/TP 选择人员等派工 → 派工查询或本人待办 → DispatchDetail(refNo)。

DispatchDetail 内实际有：出差时间、到达、工作时间、曝光次数、报告、部品签收/使用确认/返回、技术关闭和费用提交等分支。并非每张单都顺序经历全部动作；安装/验收相关输入受派工编号和分支控制。**没有证据支持把它统一命名为“报修→校准→验收”业务链。**

在线详情保存使用 `markListForRefresh()` 标记已在栈内的待受理列表；返回采用 `Math.min(2, pages.length-1)`，短栈 reLaunch 列表。不是统一退一层。

### 8.3 报告编辑与主详情回刷

DispatchDetail/点检或履历入口 → ReportDetail(refNo,mode) → 获取报告/附件 → 保存成功 → `notifyEntryPageReportSaved()` 调上一页 `handleReportDetailSaved`，无该方法时尝试 `refreshWorkflowSections` → 延迟返回。回刷失败不把已经提交成功的报告误报为保存失败，也不重发附件关联。

**证据**：`WX/pages/Home/BlackboardPending/ReportDetail/ReportDetail.js:447-477`；`pages/Home/DispatchDetail/DispatchDetail.js:2630-2631`。

### 8.4 小黑板与点检

Home 待安排（所在区域）或模块小黑板（负责区域） → 同一 BlackboardPending 列表。TQD 进入独立详情；其他事项留在列表弹层编辑/派工。点检项目列表另有 MaintainDetail。详情关联计划/报告；派工资格受合同是否正常收紧，不可因为列表全国可读就开放派工。

### 8.5 CRM、计划、拜访与 F/P

CRM 列表（角色范围）→ CRMDetail(安装设备) → 医院/人员/设备/第三方/采购/科室/目标/计划历史 → VisitPlanDetail(source=crm,visitPlanId 优先) → 结果、策略、状态/F/P 等保存或电话/派工分支。计划编辑须本人或 M/AS；已派工不可重复，未审核的派工受来源及区域条件限制。

CRMDetail 去计划详情或新申请前置 `_refreshAfterReturn=true`，onShow 重新加载；新计划申请当前未传当前设备 ID，保存后原代码 `navigateBack({delta:2})`。保留这一现状，不把它改述为“保存后一定回 CRM 当前设备详情”。其他 CRM 列表与 FunnelDetail 的返回 onShow 主要同步布局，并不自动重查；不要泛化 CRMDetail 的刷新协议。F/P 列表按 pipelineId 与设备 ID 进入独立详情；延迟/取消须原因。

### 8.6 收费、合同、开票与发票追溯

收费查询 → 新建/详情 → 修改费用与部品、关联 → 开票申请(source 默认 SF,id)。合同台账 → 合同详情 → 审核/复核/关联/款项等动作 → 非购入且审核结果恰好 YY 的开票申请(source=HT,id)，或购入合同付款分支。合同主表可进入编辑态，但当前保存仅显示“功能完善中，当前修改尚未提交”，新增保存与改号代码注释停用；不要把 canEdit 标志或可输入控件当成保存已开放。

开票申请依据 SF/HT 加载不同来源详情与字段，保存回栈内上一页；短栈回相应浏览页，返回键短栈回相应详情。发票浏览 → 完整发票详情 → 原来源合同/收费及关联发票，动态路由都落在已注册 FinanceManagement route。真实数电发票是另一 InvoiceBrowse 模块，不能和 ReceiptDetail 混为一页。

### 8.7 报销及费用审核

本人派工详情 → ReimburseDetail(refNo)，或报销列表 → 同详情；报销明细、补贴和审核/报销动作按不同资格判断。费用确认的区域/财务两个 tab 权限与字段不同。采购/付款审批的当前审核人身份不是“所有经理可审”。

### 8.8 客户、供应商、安装设备与产品

基础列表 → 客户/供应商详情 → 多种关联卡/档案、附件/收票信息、安装设备等。列表打开详情或新建前 `_returnRefresh=true`，回列表 onShow 重查原 applied 筛选。客户/供应商转换后 redirect 到新的类型详情；安装设备从客户进入可带 customerId，新建与编辑不能混淆。产品详情/编辑在 ProductBrowse 内部，不新增 ProductDetail route。

### 8.9 部品申请、库存、出入库、维修与 DOA

部品申请限定本人 LoginName 的派工，排除 TQV/TQR 和带斜杠编号；提交成功回本页本人派工列表，不自动跳审核。只有“补齐审核流程”成功提示经用户确认才跳 PartsAudit（不带 query）。申请记录与审核、出库是共享数据的业务关系，不是每一步都有跨页点击连边。

库存页包含真实写操作和附件能力，不只是静态查询。出库以主单/明细组织，发货、返库、消账各有归属、状态与重复办理门槛；当前物流动作仅检查正式/试用员工，没有额外角色/申请人限定，不能自行画成只有仓库管理员可用。库存写后静默刷新本页。PartsDeliverBrowse 当前没有跳 DispatchDetail 的点击连边；签收/使用/返回在 DispatchDetail(refNo) 自己的工作流中。

维修部品 → PartsRepairDetail(ID,name_id)，返回以 `_returnRefresh` 重查。DOA 索引 → DOA 报告(id=nameId,deliveryNo,appDetailId)，按段保存与附件流程；DOA 列表没有 onShow 自动刷新协议，不照搬维修列表。当前索引传入的 nameId 与详情主从标识语义须按该页契约保留，不能假定所有 id 都是同一种库存/出库/DOA 编号。三个价格页没有跨页详情，只在当前页显示明细（联影详情仅 2022 分支）。

### 8.10 休假、审批与日历

休假申请页有新建、状态受限的修改、附件和审批流程查看。新增以当前本人身份，Update/End 允许代改但受状态限制；不能把附件 owner 规则套给申请整体。当前审核人或 HR 特定账号才可审批，卡片“审批中可开”不等于节点可保存。

岗位路线在源码中区分：TE → 本 myarea 的 TM 再 AM；SR → SM；AS → AM；PD → 全国 PM 再固定第二审核节点；FD → FM 再固定第二节点；TM/GS/其他另有固定代码路线及兜底。完整节点和天数条件按 [休假逐页资料](04-pages/hr-leave.md) 保留，固定人名/账号不是可复用角色。

审批改类别/天数/开始日期用于日历，不回写原申请；普通申请关键字段修改按原申请人重新构建审核，并清理能明确关联的日历记录。审批同意进入工作日历；休假中只能改结束状态、天数和原因，已休假/审批未通过/未审批等状态不能按一般编辑表单放开。日历查看管理范围与部门 GM 分支独立；看他人的日历详情可开不表示能写，Save 仍强制本人，Edit 检查记录 owner。统计只在抽屉，无独立 route/钻取；合计不含“其它/病假”，也不能把通用出差与四旅行值重复累计。

### 8.11 公告阅读/发布

公告列表始终是本人的收件箱，按未读/已读/全部与条件检索 → Detail(id) 看全文、附件和全收件阅读信息 → 用户显式标记本人已读（打开详情不会自动已读）。发送人即使未选自己仍可直接读其详情，但新消息不在自己的收件列表。

有发布资格时去 Publish 选择接收人员并保存；先 Create 生成实体，再逐附件上传，附件失败不会回滚已发布通知。Detail/Publish 成功会 invalidate announcements，List 根据 tag 变化刷新已应用查询。通知队列只证明 WX/Mail 登记，不保证外部消费者已送达。

## 9. 共享能力与状态契约

- **API**：业务页多经 `pages/Apply/quickapply/common.js.requestQuickApplyApi` 发 POST JSON，自动补 sessionId、检查 HTTP/对象响应和请求上下文。不是所有页都用单一 client：Home、部品申请、公告、基础目录等有自己的封装。所有请求地址不应作为设计资料包运行依赖。
- **分页**：`utils/pagination.js` 与 `components/list-load-state` 提供重载、追加、失败重试及加载状态；每页筛选、计数、hasMore 和默认档口径仍需按页保留。纯分析不顺带改造未接入页面。
- **缓存与身份**：`utils/cache/*`、identity、profile-cache、page-cache 将 env/owner/session generation 分开；显示用身份镜像不是授权来源。退出、换号时账号数据清理，迟到响应检查当前上下文。
- **附件/上传**：`components/file-upload-picker` 发 `{source,files}`，业务接口负责上传；download/cache/openDocument/previewImage 等是宿主能力。不要把“选择聊天文件”当本地文件能力的等价替代。
- **定位**：`utils/location.js` 与 Home/MyLocation、派工工作流关联；需微信隐私权限与系统定位授权。定位拒绝/超时/上传失败/地址解析失败各是业务状态，不是登录失效的同义词。MyLocation页面员工准入不等于SaveLocation API强制员工；`BE/Controllers/WeChatLoginController.cs:792-806,1167-1174` 用requireEmployee=false验有效微信会话，绑定Login空则回退OpenId为记录login。无效/过期会话仍拒绝，不把API边界写成匿名可用；[定位正文](04-pages/workbench-location-quickaccess.md)区分LocationTable/myLocationTable与地址补写。
- **业务测试模式**：项目规范只允许后端BusinessTestMode，测试卡经正常API返回，要求TEST/test-card-debug写入拒绝；选项、统计和写接口按规范不注入。这是规范契约，不是逐写接口运行验证；例如数坤逐页采集尚不能确认全局TEST写保护，不能据规范声称实测。**帮助资源是已核定的具体注入路径**：真实固定元数据9分类/8文件，`BE/Services/TestMode/BusinessTestModeDataFactory.cs:352-355,717-761` 向GetHelpResources首分类items前置测试项、增itemCount/resourceCount；无分类时建测试分类。9/8是元数据库存而非所有开关下的固定响应份数；`BE/Controllers/QuickApplyController.cs:134-168,2362-2409` 与[帮助正文](04-pages/workbench-location-quickaccess.md)可对照。它不等于真实字典或普通用户角色，不据全局“选项不注入”抹掉该资源列表分支。
- **Home 资源**：真实 weather-sky 为异步分包组件；`components/weather-sky/` 三个文件是纯计算支持，不是第二个组件。Home WXML 没有 canvas/WXS；全仓存在的其他页 WXS 或 renderer 内未使用分支不构成 Home 现状。

## 10. 不确定性与不可推出的结论

1. 静态代码不能证实生产库具体列、兼容级别、数据分布、角色真实取值、触发器、通知消费者和文件可达性；本次不查库。
2. “服务端没有附加区域分档”不等于匿名访问或安全审计结论；会话、Actor、对象归属、状态与写入权限仍独立。
3. `Contains`、大小写敏感性、固定账号/姓名、IndexOf>0 和区域空值均是当前行为，不据旧报告建议推断已经统一。
4. 实际菜单静态可见，不证明每个角色每个动作都会成功；不根据常见维修行业流程虚构校准或必经验收。
5. 99 页是平台注册数，不是 99 个生产业务功能，也不是旧 Web 全站迁移完成数。页面/字段/动作细节按相对链接逐页资料使用。
6. 历史仓库文档的 87 页与“index 主入口”等快照已过时。本次仅在包内记录现状，不修改原文档或用户业务代码。
