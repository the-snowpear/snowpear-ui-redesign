# 身份登录与个人资料业务输入包

> 采集日期：2026-11-29；仅静态源码核验，未运行微信、未调用接口、未连接数据库。本文不包含视觉要求。前端根为 `Senparc.Weixin.WxOpen.AppDemo/`，后端根为 `Senparc.Weixin.Sample.WxOpen/`。P0=当前决策必需，P1=主要内容，P2=补充/技术上下文；优先级是业务阅读顺序，不是新增权限。文中“只读”仅指表单能力，不代表静态资源具备服务端下载鉴权。

## /pages/Login/EmployeeBind/EmployeeBind

### 1. 页面定位、目标与使用者

- 名为 EmployeeBind，当前主流程是“企业账号登录”，不是先取得微信昵称再单独绑员工。未有有效员工会话的人输入公司账号；已有服务器确认的员工会话的人自动恢复原业务页。
- 一秒核心信息：正在检测登录／可输入账号／登录服务不可用，及本次登录是否成功。不能从 `Authority` 推断职业；本页不区分维修、销售或财务角色。
- 实际链路：`EmployeeBind.js:84-143` → `wx.login` → POST `/api/WeChatLogin/EmployeeLogin` → `WeChatLoginController.cs:576-705`。查询 `HRPersonalInfoTable` 的 login、password、在职状态；只接收正式或试用员工。成功写 `WeChatLoginLog`、更新 `WeChatUserInfo.Login/SessionId/LastLoginTime`。
- 身份与隐私：发送微信登录 code、员工登录名和 SHA256 密码；主流程不索取昵称、微信头像、手机号、定位。页面“保持消息同步”是文案，不等于已经授予订阅消息授权。没有隐私政策复选框或注销员工账号操作。

### 2. 入口、出口与刷新

- 公共路由，可直接深链接；业务页守卫将当前完整 route/query 编入 `?returnTo=<encodeURIComponent(内部完整URL)>&message=<提示>`，用 redirectTo 打开。公共页仅本页与 `/pages/index/index`。
- `returnTo` 经 `auth.normalizeReturnUrl`，仅允许 `/pages/...` 内部路径；自身和 index 不能成为返回目标，非法值回 `/pages/Home/Home`。保留业务 query，已是内部路径时不再整体二次解码。
- onShow 检查 `/api/WeChatLogin/CheckSession`。成功 `reLaunch(returnTo)`；目标导航失败再尝试 Home；仍失败呈现“页面打开失败，请重试”。不回到已销毁业务实例，不保留其内存表单。
- 手动登录成功后的目的地取前端 returnTo，不采用后端 `redirectUrl=/pages/index/index`。没有单独返回、忘记密码、注册、解除绑定按钮。
- 源证据：`utils/auth.js:20-26,254-342,408-441`；`EmployeeBind.js:31-45,188-217`。

### 3. 全量字段

|业务中文与准确键|类型/格式/单位|优先级|展示/编辑/必填|来源、空值和长文本行为|
|---|---|---|---|---|
|登录名 `login`|string，输入实时 trim|P0|展示、编辑、必填|公司账号；无显式 maxlength；空时禁止提交|
|密码 `password`|string，保留原输入空格；提交 SHA256|P0|展示为掩码，可切换、必填|无显式 maxlength；不以明文写缓存；空时禁止提交|
|密码可见 `showPassword`|boolean，默认 false|P1|眼睛操作修改|只影响 `password` 属性，不改变提交值|
|微信一次性 code `code`|string|P2|隐藏、必填|wx.login 成功 code；缺失提示“微信登录失败，请重试”|
|返回页 `returnTo`|内部 URL，可含 query|P2|隐藏、可选|路由参数；缺失默认 Home|
|返回提示 `message` → `_returnMessage`|URI 编码字符串|P1|有内容时展示|解码失败视空；默认“请登录员工账号”不重复显示|
|认证状态 `authState`|checking / unauthenticated / authenticated / unavailable|P0|状态展示|只有 unauthenticated 才挂输入表单；unavailable 可重试，不误判退出|
|认证提示 `authMessage`|string|P0|状态展示|服务器／网络结果；空时不额外展示|
|状态结果 `statusType/statusMessage/statusVisible`|error 或 success、字符串、boolean|P0|状态展示|“请输入登录名和密码”“登录成功，正在进入...”或错误；不自动裁剪|
|提交状态 `loading`|boolean|P0|按钮 loading/disabled|按钮文案“登录中...”/“确认登录并进入”|
|服务会话 `data.sessionId`|string|P2|隐藏、成功必须非空|服务返回；缺失“登录状态失效，请重试”|
|员工归属 `data.login`|string，trim|P1|隐藏|必须采用成功响应而非输入值；缺失再强制 CheckSession|
|服务器时钟 `data.serverTime/expiresAt`|Unix 毫秒 number|P2|隐藏|CheckSession 成功必须有限数且 expiresAt≥serverTime；不以设备时钟判断过期|
|微信标识 `data.openId`|string|P2|隐藏|后端返回，页面不展示|

字段口径：2 个用户输入；5 个请求/路由字段（login、password、code、returnTo、message）；认证与结果状态列为交互支撑，不算新的员工档案字段。

### 4. 筛选、默认、排序与分页

- 筛选无、搜索无、列表无、分页无、Tab 无。默认 login/password 空，密码隐藏；onShow 优先恢复会话，而非预填历史密码。
- 检测结果在当前前台轮次内最多复用 60 秒；CheckSession 以当前持久化 SessionId、非空 OpenId、LastLoginTime 校验，14 天未活跃过期，成功检测续期。并发检测合并；网络故障不清凭据。证据 `BusinessSessionService.cs:10-39`、`auth.js:400-441`。

### 5. 全部操作、确认与结果

|操作|条件/校验|请求或结果|核心/危险|
|---|---|---|---|
|输入登录名|实时 trim|写 login|核心输入|
|输入密码|保留原值|写 password|核心输入|
|显示/隐藏密码|点击眼睛|切 showPassword，无 API|隐私敏感|
|确认登录并进入|仅 unauthenticated、未 loading、未完成导航；两框非空|先 wx.login，再 POST EmployeeLogin `{code,login,password:sha256(...)}`；15秒超时|核心、绑定身份写入|
|重试认证|auth-state retry|强制 CheckSession；认证成功自动导航，失败保留对应态|核心恢复|

- 原校验文案“请输入登录名和密码”。错误码映射：user_not_found→“登录名不存在”，password_error→“密码错误”，bind_failed→后端 msg 或“登录失败”。服务非2xx/非对象→“登录服务暂时不可用，请稍后重试”；缺服务地址→“未配置服务地址，请检查 app.js 配置”。没有提交确认弹窗。
- 文件内 `ensureSessionId`、`checkBindStatus` 是保留 helper，主按钮不调用；它们对应 CompleteLogin 默认微信用户/头像与 CheckBindStatus，不能误写成当前必须经过的授权流程。
- 退出不在本页。实际 Home 抽屉“退出登录”→确认控件→`auth.clearLoginState`→登录页，`Home.js:1728-1745`。它只清客户端会话、账号缓存/镜像、homeLastLocation，不调用服务端解绑或撤销接口；并不清空 `WeChatUserInfo.Login`。本页没有“注销”能力。

### 6. 边界与限制

- 凭据/环境/账号代次变化、页面卸载时丢弃旧登录响应。切后台不取消成功凭据接收，但不可在后台导航；回前台重新检查恢复。双击由 loading 与 navigationDone 防重。
- 正式/试用以外的账号，新接口表现为 user_not_found；不会区分离职与不存在。密码验证兼容库内直接值、trim 后直接值、对输入再次 SHA256 的 hex/0xhex/base64；前端已经发送 SHA256，不能把协议画为明文密码传输。
- 失败保留输入允许重试；成功会话只有来自服务器确认的 login 才能成为缓存 owner。账号切换清除前任账号缓存，未完成请求不能污染新身份。
- 本页面无 TEST/test-card-debug 卡片逻辑。登录名中若输入这些字符串，仅按普通员工登录查询，不生成测试身份；业务测试开关不等于认证旁路。
- 未验证：生产微信域名和隐私声明配置、真实员工密码储存形式、微信 API 返回、服务部署。所有信息来自静态源码。

### 7. 旧 Web 逐项对照

权威源 `待移植/TQM/page-login.html:81-147` → 相对 `/tools/tqaj.ashx` 的 `LoginCheck`，本地权威实现 `待移植/tools/tqaj.ashx:124-149`。一级模块：登录/系统入口。

|旧 Web 字段/动作|当前小程序|状态与证据|
|---|---|---|
|登录名、密码、浏览器 SHA256；非空 alert|两框与 SHA256；合并非空提示|已还原，旧81-105；新84-106|
|HRPersonalInfoTable，正式/试用校验|同表同在职条件；错误映射有差异|部分还原：旧先查账号存在，密码或在职不符均“密码不正确”；新非在职按不存在，Controller621-635|
|localStorage 保存 login/loginDate/name/Authority/area/myarea/department/phone/post/PhotoFile|SessionId+服务器确认员工归属；权限/资料另接口获取|平台差异/需确认替代方案；并非漏掉一张用户输入表|
|currentUrl 自动回原页、否则 index|内部 returnTo 自动回原 route/query、否则 Home|已还原业务目的；平台差异：拒外链，auth254-328|
|240分钟 checkLogin 超时|服务器14天活跃会话，60秒检测结果复用|平台差异/需用户确认会话时长；旧 `待移植/tools/checkLogin.js:19`，新 BusinessSessionService10|
|忘记密码链接 href=#，无业务 handler|无忘记密码入口|无可确认有效旧业务，不能补造重置流程|
|浏览器账号登录不绑定微信|微信 OpenId 与员工 Login 映射|新增功能；EmployeeLogin640-688|
|退出浏览器身份|Home 清客户端身份，服务端微信映射保留|契约需确认：退出是否还要求服务端撤销/解绑；确认方法是产品明确“退出/解绑/注销”的语义并在授权测试环境验证旧 token 是否仍可用，不能以当前按钮名称推断|

## /pages/Profile/PersonalInfo/PersonalInfo

### 1. 页面定位、目标与使用者

- 当前登录员工查看本人公司档案与敏感个人资料，只能修改头像。账户行虽有箭头，但无 bindtap，不是可编辑字段。
- 一秒核心信息：本人姓名、部门/区域、档案是否已取得。无其他员工选择器，无角色假设，无统计 KPI。
- `withPageAuth` 准入；GET `/api/UserInfo/GetPersonalInfo?sessionId=...` → `UserInfoController.GetPersonalInfo` → `HRPersonalInfoTable WHERE login=@Login`。服务从 WeChatUserInfo 的 SessionId 解析绑定员工，14天未活跃失效。姓名、证件、住址、紧急联系人均完整返回，不做脱敏；本文不抄真实值。

### 2. 入口、出口与刷新

- Home 我的信息快捷入口及头像入口，SDK index 的“个人信息”；完整 route 无 query。旧 Web `?login=` 的跨员工读取未被本页支持。
- 返回：栈长>1 navigateBack(delta1)，否则 reLaunch `/pages/Home/Home`。
- onLoad/onShow 均尝试 loadPersonalInfo，并发去重；有账号隔离的缓存先呈现，未过期可复用，刷新由 profile-cache 合并。无缓存首次等待加载；资料缓存已过期/换账号时本实例先清空，防止显示旧员工资料。
- 头像成功同步服务器引用至 profile-cache 和 Home 可用摘要，不通过路由 query 传头像。证据 `PersonalInfo.js:110-133,257-370,744-752`。

### 3. 全量字段

统一：以下全部为 string、只读、非用户必填，空/null/undefined→`--`；日期后端 `yyyy-MM-dd`，电话/证件当文本，不做数字化；没有显式文本截断或输入长度限制。P0为姓名；P1为账户主要字段；P2为敏感个人档案。数据库候选列按顺序取第一个实际存在列，不是跨列合并。`UserInfoController.cs:719-770`。

|业务中文|准确响应键|来源列/枚举|优先级、展示规则|
|---|---|---|---|
|姓名|`name`|姓名 / name / login|P0；空“个人信息”|
|页头部门|`department` → displayArea|地区 / department / area / myarea|P1；空 `--`|
|头像|`avatarUrl`,`photoFile`|PhotoFile|P1；原图引用与缩略图URL分离，空默认头像；唯一可改档案项|
|登录名|`account.login`|login|P1；账户Tab|
|区域|`account.area`|与 department 相同的解析结果|P1；标签“区域”并非另取数据库 area|
|业务分类|`account.businessType`|业务分类|P1|
|职务范围|`account.positionTitle`|职务|P1；不是 post/Authority 的权限码|
|负责区域|`account.dutyArea`|负责区域 / myarea|P1|
|负责省份|`account.dutyRegion`|负责省份 / myregion / region|P1|
|工作电话|`account.workPhone`|携带电话 / phone|P1|
|在职状态|`account.employmentStatus`|在职状态|P1；只展示库值，无页面枚举|
|入职时间|`account.entryDate`|入职时间|P1；yyyy-MM-dd|
|转正时间|`account.regularDate`|转正时间|P1；yyyy-MM-dd|
|工作Email|`account.workEmail`|EmailAddress|P1|
|性别|`personal.gender`|性别|P2；库值不强制男/女枚举|
|生日|`personal.birthday`|出生日期|P2；yyyy-MM-dd|
|民族|`personal.nation`|民族|P2|
|政治面貌|`personal.politicalStatus`|政治面貌|P2|
|身份证号码|`personal.idCardNo`|身份证号码|P2；原文完整展示|
|私人Email|`personal.personalEmail`|免费EmailAddress|P2|
|婚姻状态|`personal.maritalStatus`|婚姻状态|P2|
|个人电话|`personal.personalPhone`|个人携带电话|P2|
|户口所在地|`personal.hukouLocation`|户口所在地|P2|
|学历|`personal.education`|最高学历|P2|
|外语|`personal.foreignLanguage`|应用外语|P2|
|紧急联系人|`personal.emergencyContact`|紧急时联络人|P2|
|联系人关系|`personal.emergencyRelation`|联络人关系|P2|
|联系人电话|`personal.emergencyPhone`|紧急联络电话|P2|
|家庭住址|`personal.homeAddress`|家庭住址|P2；长文本完整绑定|
|认证凭据|`sessionId`|auth运行会话|隐藏，GET query或上传formData；必须有效|
|头像文件|`avatarFile`|chooseAvatar 的临时 filePath|隐藏文件输入、上传必填|

字段计数：账户11项、个人15项、姓名/页头部门/头像3项，共29个业务展示项；技术凭据与上传文件2项另列。顶层 login 与 account.login同义，不重复计数。

### 4. 搜索、Tab与分页

- 搜索无、筛选无、排序无、分页无。默认 activeTab=account；两个Tab为“账户信息”“个人信息”。左右滑动切换同一份数据，不向服务器请求其他员工。
- 水平手势判定：移动超过8px且横向>纵向1.15倍；最终位移进度≥0.18或速度绝对值≥0.55可切换；取消手势亦结算。只冻结页面滚动，不提交档案。

### 5. 全部操作与提交

|操作|规则|API/结果|核心/危险|
|---|---|---|---|
|查看账户信息|点击账户Tab或右滑|11项只读|核心|
|查看个人信息|点击个人Tab或左滑|15项敏感档案只读|核心、隐私敏感|
|选择头像并立即上传|button open-type=chooseAvatar；上传期间忽略再次选择|POST multipart `/api/UserInfo/UploadAvatar`，file名avatarFile，formData.sessionId；15秒超时|核心写入，无确认弹窗|
|头像加载/失败|图片load/error|记录稳定引用；失败按本地预览、服务器、上次成功、默认头像依次降级，并标资料脏|恢复|
|返回|栈判断|上一页或Home|导航|
|返回顶部|滚动>420时出现，动画未结束不可再触发|pageScrollTo(0)|辅助|
|认证重试|通用auth-state|强制员工会话检查后重试初始化|恢复|

- 上传先本地预览；后端成功替换 HRPersonalInfoTable.PhotoFile，写站点旁 `Upload/PersonalInfo/yyyyMMdd/随机名.ext`，返回 `{avatarUrl,photoFile}`；失效旧缩略图缓存；提示“头像已更新”。失败回退之前头像。不存在个人档案保存按钮、电话拨打、复制证件、解除绑定、注销按钮。
- 后端允许 jpg/jpeg/png/gif/webp（文件扩展名或content-type任一命中），最大5MB；空文件“请选择要上传的头像文件”，格式错“仅支持 jpg、png、gif、webp 格式的头像”，超限“头像文件过大，请保持在 5MB 以内”，缺PhotoFile列明确报错。证据 `UserInfoController.cs:137-215,412-481`。

### 6. 边界

- 首次loading与已有缓存后台刷新不同；普通网络失败Toast“网络异常，请稍后重试”，不把临时错误当无员工；资料不存在→user_not_found。无独立资料刷新按钮，重进/onShow触发读取。
- session_invalid/bind_required 走统一清理与回登录；上传前后捕获cache context，换号/离页后不把旧响应写进当前页面。头像正在上传有遮罩，finally清理；上传失败保留旧值。
- 缺数据库候选列以NULL输出→`--`，不是用户未填写的确凿证据；当前服务动态列回退导致“区域”标签可能映射地区而非department，实际列存在顺序尚未查库。
- TEST/test-card-debug没有本页假数据分支；头像写入按当前真实员工，无测试卡入口。下载缩略图接口按路径白名单和版本工作，本页并未提供给他人个人档案查询。
- 未验证实际设备 chooseAvatar、头像文件访问、隐私政策配置及数据库列选中结果。

### 7. 旧 Web 逐项对照

旧源 `待移植/TQM/home/PersonalInfo.html:81-255,315-510` → `HandlerU.ashx/GetQueryResult`、`PaymentUpload.ashx`、`HandlerR.ashx/PersonalInfoUploadSave`；一级模块：我的信息。

|旧字段/操作|当前|状态/证据|
|---|---|---|
|账户11项与个人15项、姓名、部门、头像|对应全部存在|已还原；旧94-251、376-415；新ACCOUNT_SCHEMA/PERSONAL_SCHEMA|
|旧SQL显式 name、department、myarea、myregion、phone|新按候选列顺序解析，可能优先“姓名/地区/负责区域/负责省份/携带电话”|无法确认实际值等价；需在获准只读库比对当前员工两套候选列值，不能只凭标签判定|
|`?login=...` 可查非本人；后续头像按该记录ID保存|无login query，仅本人会话；头像按本人login更新|部分还原/隐私范围改变，旧331-337、376、491-495；新ResolveSession与WHERE login。需用户决定旧跨员工入口是否要保留，不能自行增加|
|上传弹窗、选本地文件、预览复选、关闭/保存、“确实要保存吗？”|微信chooseAvatar后立即上传单头像，无二次保存|平台差异/需确认替代方案；新onChooseAvatar171-255|
|允许PNG/JPG/JPEG/GIF|允许这些格式与webp，另设5MB|新增能力/平台差异|
|旧上传将多路径拼入PhotoFile、成功reload|新单文件原图引用+缩略图URL，更新缓存|平台差异；旧483-500；新215-233|
|账户/个人Tab、浏览器返回、回顶|两个Tab、滑动、栈返回/Home兜底、回顶|已还原且新增滑动能力|

### 待确认问题（不代替业务决策）

- ID-Q1：旧跨员工个人资料读取/改头像是否属于必须迁移能力；证据为旧 login query 与新仅会话本人。确认方法：列出仍依赖该深链接的入口和允许范围，产品确认后再讨论实现。
- ID-Q2：退出仅清客户端是否满足企业账号“退出”的预期；服务端映射/会话未撤销不能当成已解绑。需明确退出与解绑的验收语义。
- ID-Q3：14天会话取代240分钟与完整证件/住址展示是否经业务/隐私审核；本次不提出视觉遮罩或默认脱敏取舍，仅记录当前范围。
