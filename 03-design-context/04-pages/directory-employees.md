# 员工通讯录与员工资料

来源是仓库 `待移植/TQM/home/Directories.html`、`待移植/TQM/home/PersonalInfo.html` 及 `待移植/tools/HandlerU.ashx/GetQueryResult`，不是PC TQ客户页面；新端为QuickApply接口，不用Other/directory-page工厂。只读采集，未查DB。目录资料含身份证/住址等敏感字段，下文仅列字段不放真实人员数据。

# /pages/Apply/quickapply/Directories/Directories

## 1. 页面定位与用户目标

“通讯簿/员工通讯录”，查员工基本联系信息，按权限进入详细资料。API `/api/QuickApply/GetEmployeeDirectoryList`→HRPersonalInfoTable；当前在职筛选排“离职、挂”，不是排退休。无地区/部门数据范围，所有合法员工会话可看基础列表。详情能力另外按Authority含GM/AM/S计算，列表仍返回所有基础卡片。

证据 `pages/Apply/quickapply/Directories/Directories.js:13-552`、`Controllers/QuickApplyController.cs:170-224,1388-1401,1581-1697,1882-2036`、`Controllers/Contracts/QuickApplyContracts.cs`。

## 2. 入口与出口

Home快捷通讯录入口→此route，无query；卡片→`/pages/Apply/quickapply/DirectoryProfile/DirectoryProfile?login={encodeURIComponent(login)}`。不具备详情权限时点击Toast“当前账号暂无权限查看详情”，不导航；无员工选择返回协议，不回传姓名/login给上一页。返回前页，不存在栈时reLaunch Home。

onHide缓存directory.ui（草稿keyword+原请求params）并销毁分页；onShow逐页验证directory.list缓存仍fresh/同账号环境，恢复列表、页码、hasMore、canViewDetail；过期/换号清旧权限和结果重载，不能用UI快照延长真实数据抓取时间。directory.list内存fresh/retain均5分钟、max100项/max1000行、10查询组/每组10页；directory.ui内存fresh/retain30分钟仅1项，不延长列表5分钟（utils/cache/policies.js:60-85）。没有修改返回事件；只读详情回来通常恢复列表滚动/筛选。

## 3. 信息模块与字段全量表

P0识别，P1联系，P2补充；所有业务字段只读、非必填，null/空显示“--”，不进入编辑表单。

|业务名/API键|类型/格式/来源|优先级/展示|
|---|---|---|
|员工ID id ← ID|原ID字符串，空回退Login|P0内部wx:key，不独立展示|
|登录名 login ← Login|string，HR login|P0卡可见/详情定位|
|姓名 name ← Name|string，优先姓名/name/Name/login候选列|P0卡可见|
|职务 positionTitle ← PositionTitle|string，职务|P1与部门合并metaText|
|部门 department ← Department|string，department/二级部门等候选列|P1合并metaText|
|地区 area ← Area|string，area/myarea/地区|P1非空显示tag；与部门可重复|
|电话 phone ← Phone|string，phone/携带电话/个人携带电话|P1可见，不支持点拨号|
|邮箱 emailAddress ← EmailAddress|string，EmailAddress/WorkEmail|P1可见，不复制/发邮件|
|入职 entryDate ← EntryDate|yyyy-MM-dd|P2可见|
|原头像 photoFile ← PhotoFile|string URL|P2内部解析/缓存；空或失败默认头像|
|头像 avatarUrl|解析后的本地或URL|string P2可见image，无头像预览/修改|
|总员工数 totalCount|整数人|P1标题/摘要|
|当前排序/方向|activeSortKey/activeSortDirection|枚举string|P2摘要|
|已提交关键词 submittedKeyword|trimstring|P2摘要；keyword是未提交输入值|
|详情权限 canViewDetail|bool|P0控制箭头/点击，非数据字段|

接口没有返回身份证/生日等供本地过滤；非空关键词服务端在内存检索返回上述基础字段。与旧关键字能匹配的敏感字段存在差异，见第7节。接口pageNo/pageSize/hasMore分页元数据不显示表单。

## 4. 筛选搜索排序与Tab

- 关键词默认空；输入260ms防抖自动查询，键盘搜索/“查询”立即查，重置清关键词但保留排序/方向。
- 当前实际非空keyword必走服务端内存过滤：姓名、姓名拼音全拼/首字母、login、部门、职务、电话数字、邮箱、入职日期。文本大小写不敏感，空白压缩后仍可匹配；电话只提取数字；日期数字关键词至少4位，兼容 `/ .`→`-`。不按+拆词，不搜地区/个人电话/性别/生日/身份证/婚姻/民族。
- 排序4项：login账号（默认asc）、name姓名、department部门、entryDate入职；独立升/降切换。SQL空词路径主列+login/name去重兜底；非空内存路径相应排序；分页20（后端NormalizePaging把pageNo<=0设1、size<=0设20、size>50夹50）；列表初进立即查空关键词，不自动开筛选抽屉，无Tab。
- 后端status条件 `ISNULL/trim状态 NOT IN(离职,挂)`会保留NULL/空状态（旧SQL直接<>会排NULL），见差异。

## 5. 交互操作清单

|操作|触发/接口|反馈|
|---|---|---|
|核心查员工|进页空词/输入防抖/查询/键盘搜索→GetEmployeeDirectoryList(keyword,sortBy,sortDirection,pageNo,pageSize)|新筛选第1页；旧请求generation丢弃|
|重置|清keyword，保留排序|静默重载|
|排序/升降|4排序chip、方向切换|重载第1页，摘要同步成功快照|
|核心员工详情|canViewDetail且login非空|导航DirectoryProfile?login；无权限Toast|
|头像失败回退|binderror|失效缓存清理，换默认头像，不提示业务失败|
|刷新/更多/重试|下拉force，reachBottom追加，list-load-state重试|保留已提交快照、pageNo和返回权限|
|返回|navigateBack或Home兜底|只读不确认|

没有新增/编辑/删除员工、批量/导出、复制电话、拨号、上传、ActionSheet。旧通讯录也无人员写表单；旧PersonalInfo头像写入在下一route对照。

## 6. 状态与边界场景

首次骨架、0条“暂无通讯录信息/请调整搜索条件或下拉重新加载”、整页失败“加载失败/重试刷新”、追加错误与无更多；无权限详情箭头隐藏但整卡仍可点得到明确Toast。统一withPageAuth和ensureEmployeeSession双检查，旧上下文回包discarded静默，后台权限过期不复用。下拉可force缓存；搜索输入同已提交且排序相同不重复防抖；onHide清定时器/销毁分页防迟到追加。

## 7. Web端对照说明

|分类|旧具体内容 vs 当前|证据/需决策|
|---|---|---|
|已还原|姓名/login/职务/部门/电话/邮箱/入职/头像与GM/AM/S可看详情|旧Directories:161-237；当前QuickApply BuildAuthorityScope及Directory WXML|
|新增|当前4种排序、升降、拼音/首字母、邮箱检索、自动搜索、分页缓存和错误重试；旧固定login asc一次全量|旧:168；新JS:20-25,272-332、QuickApply:1932-2036|
|未还原|旧关键词OR含个人携带电话、性别、出生日期、身份证号码、婚姻状态、民族；当前内存路径未选/未匹配这些列|旧Directories:163-166；新QuickApply:1682-1697,1937-1956；两端无替代筛选；是否恢复敏感字段检索需产品明确取舍|
|部分还原|旧状态 `(状态<>离职 AND 状态<>挂)`排NULL，当前ISNULL成空后NOT IN纳入NULL；退休两端均不主动排|旧:163；新QuickApply:1882-1890；实际NULL行存在与影响未查DB|
|平台差异|旧搜索执行后清输入并隐藏搜索栏；当前保留输入/摘要；浏览器跳转→小程序navigate|旧:221-226；新submitSearch/缓存|
|无法确认|数据库真实姓名/携带电话候选列优先选择、拼音多音字结果、大小写权限码数据|源码列fallback已读，真实schema/分布未查；不要求用户猜代码|

# /pages/Apply/quickapply/DirectoryProfile/DirectoryProfile

## 1. 页面定位与用户目标

只读“员工详情”，看被选员工的账户和个人资料；不是自己个人资料编辑页面。API `/api/QuickApply/GetEmployeeDirectoryProfile`→HRPersonalInfoTable。后端必须Authority包含GM/AM/S（当前IgnoreCase），无本人例外；直接route绕过列表也被permission_denied。来源旧 `home/PersonalInfo.html?login=`，旧目录入口同样GM/AM/S限制。

## 2. 入口与出口

只接query.login，trim但不decodeRouteValue；缺login Toast“缺少员工标识”并400ms后返回，不默认自己。Directories整卡按encodeURIComponent传login。返回navigateBack或Home兜底，两个Tab切换本地无导航；下拉重新读当前login，不修改名单缓存；没有eventChannel返回。

## 3. 信息模块与字段全量表

全部只读、非必填，P0识别、P1账户/个人资料、P2补充；null/空→“--”，日期yyyy-MM-dd；不得在文档放真实身份证/联系电话。

|业务中文名/API键|类型/优先级|来源/展示条件|
|---|---|---|
|姓名 name|string P0|头部|
|部门 department|string P1|头部；account.department也返回但ACCOUNT_SCHEMA未单列|
|头像 avatarUrl/photoFile|string P2|解析头像；默认图，无bindtap上传|
|登录名 account.login|string P0|账户Tab；顶级login另存displayLogin但头部未呈现|
|所在地区 account.area|string P1|账户Tab；若与部门相同/空不显示头部地区chip|
|业务分类 account.businessType|string P1|业务分类/BusinessType|
|职务 account.positionTitle|string P1|职务/PositionTitle|
|负责区域 account.dutyArea|string P1|负责区域/DutyArea/myarea|
|负责省份 account.dutyRegion|string P1|负责省份/DutyRegion/myregion/region|
|工作电话 account.workPhone|string P1|优先携带电话，再phone，再个人携带电话；与列表phone可能不同|
|在职状态 account.employmentStatus|string P1|原文，不编字典|
|入职时间 account.entryDate|date P1|入职时间/EntryDate|
|转正时间 account.regularDate|date P1|转正时间/RegularDate|
|工作Email account.workEmail|string P1|EmailAddress/WorkEmail|
|性别 personal.gender|string P1|性别/Gender|
|生日 personal.birthday|date P1|出生日期/Birthday|
|民族 personal.nation|string P1|民族/Nation|
|政治面貌 personal.politicalStatus|string P1|政治面貌/PoliticalStatus|
|身份证号码 personal.idCardNo|string P0敏感|身份证号码/IdCardNo，未掩码|
|个人Email personal.personalEmail|string P1|免费EmailAddress/PersonalEmail|
|婚姻状态 personal.maritalStatus|string P1|婚姻状态/MaritalStatus|
|个人电话 personal.personalPhone|string P1|个人携带电话/PersonalPhone/phone|
|户口所在地 personal.hukouLocation|string P1|户口所在地/HukouLocation|
|学历 personal.education|string P1|最高学历/Education|
|外语 personal.foreignLanguage|string P1|应用外语/ForeignLanguage|
|紧急联系人 personal.emergencyContact|string P1|紧急时联络人/EmergencyContact|
|联系人关系 personal.emergencyRelation|string P1|联络人关系/EmergencyRelation|
|联系人电话 personal.emergencyPhone|string P1|紧急联络电话/EmergencyPhone|
|家庭住址 personal.homeAddress|string300 P1|家庭住址/HomeAddress，完整文本|

账户11字段、个人15字段；头像/name/department是头部3项；顶级login/photoFile别名、account.department接口有但不另显示，不能重复当不同业务。SQL文本100/邮箱200/住址300/头像500转换会截断超长源值；没有编辑提交。

## 4. 筛选搜索排序与Tab

2Tab account账户信息（默认）/personal个人信息。可点击也可水平滑动；不进行API筛选，无列表分页/排序。顶部头像与部门常驻，个人资料在personal显示。滚动>420出现回顶部；请求刷新不切login。

## 5. 交互操作清单

核心加载GetEmployeeDirectoryProfile(login)；下拉silent重读；账户/个人Tab点击或滑动；返回顶部；返回上一页/Home。无保存、修改头像、电话拨号、身份证复制、导出、ActionSheet。无操作确认；不能把旧源码里的头像上传函数当当前已开放。

## 6. 状态与边界场景

首次加载loader；hasLoaded后再刷新不重新遮全部，isLoading互斥；头像异步解析后再apply。缺login退出；员工不存在或无权限结果Toast；登录失效走auth.handleUnauthorized。加载失败清loader后仍显示默认“--”项，没有独立业务错误面板/重试按钮，用户可下拉再试；不要把“--”认成数据库空资料。页面准入auth-state本身有重试。onUnload请求序号失效；回到列表按其缓存机制恢复。

## 7. Web端对照说明

|分类|旧具体内容 vs 当前|证据/需确认|
|---|---|---|
|已还原|账户11字段、个人15字段和头像/部门，目录选人login进入|旧PersonalInfo:90-253、375-425；新DirectoryProfile.ACCOUNT_SCHEMA/PERSONAL_SCHEMA、QuickApply:1700-1745|
|部分还原|旧account_area实际显示department，当前展示area，头部另外显示department；旧工作电话phone，当前优先携带电话|旧PersonalInfo:390-396；新QuickApply:1707,1712；不是同字段重命名，需确认口径|
|平台差异|旧无login默认自己，当前必须login；本人资料另有/pages/Profile/PersonalInfo/PersonalInfo，不在本route|旧PersonalInfo:331-337；新DirectoryProfile:110-125；不能以此认定全系统个人资料丢失|
|未还原（此route）|旧头像可点击打开上传modal、选PNG/JPG/JPEG/GIF、PaymentUpload+HandlerR保存；当前无头像点击/上传|旧PersonalInfo:69-74、258-277、436-505；新DirectoryProfile WXML头像仅image；本人头像是否由Profile页覆盖交该页所属组确认，未替用户裁定允许替别人改头像|
|新增|后端强制GM/AM/S看他人详情，旧限制在Directories前端，PersonalInfo直接URL源码未见二次角色检查|旧Directories:229-235/PersonalInfo GetLoginInfo；新QuickApply:253-256|
|无法确认|旧IIS HandlerU/HandlerR是否额外拒绝权限、头像保存是否目标login或本人、真实HR别名列分布|需服务/只读schema核验；本次不查DB不调用旧站|
