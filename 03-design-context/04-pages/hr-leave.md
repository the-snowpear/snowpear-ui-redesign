# 休假余额、休假申请与换休业务输入包

> 采集：2026-11-29。范围为三条HumanResources注册route，不含独立LeaveAudit路由；本页内嵌审批必须保留。只核当前源码，未请求接口、未查生产库、未做DB写入。前端根 `Senparc.Weixin.WxOpen.AppDemo/`，后端根 `Senparc.Weixin.Sample.WxOpen/`。P0核心决策、P1主要内容、P2支撑或隐藏字段。所有“经理/文员/财务”均引用实际提示，真正准入以代码子串条件为准，不自行映射岗位。

## /pages/HumanResources/LeaveBrowse/LeaveBrowse

### 1. 定位、目标、使用者与一秒信息

- 查看员工年度休假额度、已用分类和余额；有管理条件的人新增或修改年假/放射假/备注。余额不是工资、补贴或出勤率。
- 页面 `withPageAuth` 要求员工会话；列表仅验证登录，没有按本人/所在区域追加数据限制。任一有效员工可按筛选查看HRLeaveView；写权限 `Authority.IndexOf(M)>=0 || IndexOf(S)>=0 || IndexOf(FD)>=0`，所以GM/AS可能命中，不可改写为独立角色集合。
- 一秒核心：姓名、年度、剩余天数。剩余=年假+放射假+换休−审批同意且未取消的事假天数；不扣病假或其它。已休总计又包含其他类别，不能将两者混成同一分子。
- 数据链：JS ENDPOINTS→`HumanResourcesController.GetLeaveBrowseList/GetLeaveBrowseOptions/UpsertLeaveBalance/UpdateLeaveBalance`→`LeaveBrowseService`→HRLeaveView、HRLeaveTable、HRLeaveApplyTable、HRPersonalInfoTable、AreaIndexTable。关键SQL `LeaveBrowseService.cs:63-155,159-199,314-371`。

### 2. 入口出口、query、返回刷新

- Home休假考勤模块“休假查询”→完整route，无query。深链接同样准入；无独立详情route，卡片在本页开view/edit/add抽屉。
- 返回先由overlay-back-intercept关闭顶层详情或搜索；页面返回栈长>1 navigateBack，否则Home。
- 首次onLoad取选项，onReady延时打开条件搜索；首次关搜索才按默认查询加载，提交则按已应用快照加载。关闭抽屉不保存草稿。保存成功重读选项与当前查询；编辑回填刷新后的同ID或login+annual详情，记录不在当前结果就关详情。
- 下拉刷新保持appliedSearchForm，触底20/50页契约见第4节。`LeaveBrowse.js:277-284,385-499,695-725,887-955`。

### 3. 所有字段与来源

|中文/准确键（接口camelCase）|类型/格式/单位|优先级|展示/编辑/必填|来源、空值与长文本行为|
|---|---|---|---|---|
|记录ID `id`|string|P2|隐藏、编辑提交必需|HRLeaveView.ID；无ID前端用login-annual-index兜底，不是可写数据库ID|
|登录名 `login`|string|P1|详情/新增选员工；新增必填，编辑只读|HRLeaveView.login；workerOptions.login|
|姓名 `name` → nameText|提取string|P0|卡片/详情只读|空→login→未命名员工|
|部门 `department`|string|P1|卡片只读|技术部且myArea非空，合并“技术部 / 区域”；空—|
|区域 `myArea`|string|P1|卡片合并/筛选|HRLeaveView.myarea|
|年度 `annual`|string年份|P0|卡片/详情；新增可选必填，编辑锁定|默认当前自然年；空“未设置年度”|
|年假 `annualLeave`|decimal，天|P1|卡片、详情、编辑digit|空/非数来源按0；输入可空但新增不能与放射假同时空；后端未限制非负|
|放射假 `radiationLeave`|decimal，天|P1|卡片/详情/编辑digit|来源空/非数按0；输入可空，但新增时不可与年假同时空；后端未限制非负|
|换休 `swapLeaveDays`|decimal，天|P1|只读|HRLeaveView.sDays，不能在本表单修改|
|可休合计 `availableTotal`|decimal，天|P0|只读|annualLeave+radiationLeave+sDays|
|剩余 `remainingDays`|decimal，天|P0|只读|可休合计−usedPersonal；允许负值|
|已休合计 `usedTotal`|decimal，天|P1|卡片只读|下述已批准且未cancel记录days之和，不过滤将来日期|
|已休事假 `usedPersonal`|decimal，天|P1|卡片/详情只读|class=事假|
|已休病假 `usedSick`|decimal，天|P1|卡片/详情只读|class=病假|
|已休其它 `usedOther`|decimal，天|P1|卡片/详情只读|class非事假且非病假；SQL NULL类别不纳入其它|
|婚假 `usedMarriage`|decimal，天|P2|接口有、当前WXML无独立项|class=婚假|
|产假 `usedMaternity`|decimal，天|P2|接口有、当前WXML无独立项|class=产假|
|陪产 `usedPaternity`|decimal，天|P2|接口有、当前WXML无独立项|class=陪产|
|丧假 `usedBereavement`|decimal，天|P2|接口有、当前WXML无独立项|class=丧假|
|备注 `remarks`|string，表单maxlength255|P1|详情展示，新增/编辑可填非必填|空“暂无”；前端草稿保留换行/首尾空格，后端trim；追加操作履历后总长截255|
|头像 `photoFile` → avatarUrl|路径string|P2|卡片预览，只读|缺/加载失败统一默认头像，不按性别构造业务数据|
|性别 `gender`|string|P2|接口有、WXML无文字|HRLeaveView.性别|
|写权限 `canManage`|boolean|P1|隐藏动作校验|选项响应；不是列表过滤|
|员工选项 `workerOptions[].login/name/department`|3个string|P1|新增选择|HR在职状态非离职/退休，department须属于有正式员工的部门；姓名中文排序、login次序|
|筛选模式 `scopeMode`|myarea/department|P1|切换|切模式清scopeValue|
|区域部门值 `scopeValue`|string/空=All|P1|picker|区域AreaIndexTable按IndexNo；部门HR正式/试用distinct|
|人员模式 `personMode`|name/login|P1|切换|切模式清personValue|
|人员内容 `personValue`|string|P1|编辑搜索|提交去所有空白，选中列LIKE|
|关键字 `keyword`|string|P1|编辑搜索|提交去所有空白；九列匹配见第4节|
|分页 `pageNo/pageSize/totalCount/hasMore`|int/int/int/bool|P2|总数展示，其余隐藏|计数与列表同where|
|表单员工显示 `workerName`|string|P2|只读镜像|仅前端辅助，新建DTO不接此键|
|会话 `sessionId`|string|P2|隐藏必填|所有接口POST自动携带|

主响应业务字段22个（含id、头像、性别与四个隐藏分类）；6个搜索键含annual；新增写键login/annual/annualLeave/radiationLeave/remarks，编辑写键id/annualLeave/radiationLeave/remarks。新增“当前数据”预览仅在已加载listData中按login+annual精确找，找不到不等于数据库无额度。

### 4. 搜索、默认、排序、分页

- 默认scopeMode=myarea、personMode=name、annual=客户端当前年，其他空。重置恢复这一默认；All将annual清空。年度选项固定2026–2035（另prepend All），不是动态年份全集。
- 人员name/login与区域myarea/department均LIKE包含；年度精确。关键字OR匹配department、login、name、myarea、annual、annualLeave、radiationLeave、sDays、remarks（数字转文本），与其他条件AND。
- `HRLeaveView`按login ASC、ID ASC稳定分页；前端pageSize50，后端缺省20且最大50；公共pagination管理查询快照、过期响应、触底和失败页重试。无Tab、无批量操作。
- 用量CTE按HRLeaveApplyTable.login+YEAR(starDate)归年，不用物理annual；auditStatus精确审批同意，applyStatus非cancel（含NULL/空），days转decimal兼容值。未查日期是否已经发生。

### 5. 全部操作、确认、表单与反馈

1. 打开/关闭搜索、拖拽搜索向下超过72px且纵向>横向1.2倍、遮罩/关闭按钮/系统返回关闭；重置条件、开始查询、键盘搜索、区域部门切换、姓名登录名切换、对应picker与文本输入。
2. 卡片打开详情；头像单独previewImage；详情关闭、编辑。编辑入口不隐藏权限，save时检查canManage，失败“只有经理、财务、文员才有权限！”；编辑仅年假/放射假/备注，员工与年度锁定。
3. 新增先重新loadOptions，失败“新增休假所需数据加载失败，请稍后重试。”；无权限“只有经理、财务、文员有权限新增休假！”。选员工/年度会更新本页列表预览。
4. 新增验证“请选择姓名！”“请选择年度！”“放射假和年假天数不能都为空！”，确认“确实要保存休假信息吗？”；POST UpsertLeaveBalance。相同login+annual改原HRLeaveTable，不重复新增；append操作者时间来源说明。
5. 编辑保存POST UpdateLeaveBalance，无二次确认；后端比较三项，无变更“值未变，无需保存”；变更追加原值>>>新值履历。没有删除额度、修改换休/已用量按钮。
6. 新增取消关闭，编辑取消“返回详情”；保存中isSaving锁关闭与二次保存。成功Toast并刷新；失败提示模态保留表单。列表初载失败“加载休假列表失败/请检查网络后重试/重试刷新”，追加失败list-load-state重试；下拉刷新、触底加载、认证重试。

操作计数：17种业务/导航/恢复动作族（搜索开关、筛选重置、查询、两个模式切换、筛选输入/选择、详情、头像、新增、员工年度选择、编辑、表单输入、保存、取消、返回、刷新/续页、失败重试）；明确无ActionSheet、无批量保存、无危险删除。

### 6. 边界与TEST

- 空“暂无休假记录/可以调整搜索条件后重新查询”；加载骨架、reload/more两类失败分开。选项失败optionsLoaded=false，新增不可继续；列表数据不因此虚构。
- 额度天数服务允许空作0、科学记数/千位数字解析，未明示非负/半天粒度。余额和用量展示整数或最多2位小数，不是强制0.5单位。备注服务255截断可能裁掉追加履历。
- 测试模式由后端BusinessTestMode在真实第1页结果前置测试项并调整count/hasMore；选项/统计不注入。Upsert检查login/annual，Update检查id为TEST/test-card-debug则拒写“测试数据不能提交保存”；不能凭前端可见编辑宣称测试项可保存。
- 动态视图依赖未查询生产定义，HRLeaveView.sDays实际视图计算尚未在本轮执行验证；不把源码SQL注释当本轮查库结果。

### 7. 旧Web逐项对照

旧源 `待移植/TQM/hr/LeaveBrowse.html:355-357,531-654,702-840`；实际handler `HandlerU.ashx:GetQueryResult/execstrSQL(4996-5013)`、`tqaj.ashx:addLeaveSave(1364+)`；一级模块休假考勤。

|旧有内容/动作|当前|分类|
|---|---|---|
|余额、年度、可休年假/放射假/换休、已休事假/病假/其它|全部字段存在，剩余只减事假|已还原；旧392-399,676-693；新SQL133-134|
|年度按HRLeaveApplyTable.annual分组|改YEAR(starDate)|部分还原/口径差异；旧612-620；新86-109。服务注释称物理annual均NULL不是本轮实查，需只读比对两口径再由业务确认|
|有条件才查，无条件提示“请选择条件查询，缩小查询结果！”|All且其余空也能全表分页|新增放行/需确认；旧556-590；新BuildWhere可空|
|新增同login+annual更新、权限M/S/FD子串、可编辑3字段|同规则、服务端再次验证|已还原；旧355-357,725-781；新CanManage/Upsert|
|编辑动态SQL追加履历、不变拒绝|参数化Update、备注255截断|已还原核心；截断为当前明确边界|
|性别决定缺头像默认图|统一默认头像|平台差异，不推断角色|
|旧SQL结果无分页|50/页、重试、触底|平台差异/新增功能|

## /pages/HumanResources/LeaveApplyBrowse/LeaveApplyBrowse

### 1. 定位、目标、权限与核心信息

- 查询休假申请，新增本人申请，按状态修改/提前结束，查看审批链与附件，并在本页完成当前节点审批。不是只读HR统计页。
- 有效员工会话可查整份筛选列表（未追加本人/区域限制）。新增员工身份强制取服务器context本人；详情CanEdit/CanEndOnly由状态决定，没有申请人本人限制，当前允许代改。附件上传本人或Authority中M/S位置>0；删除仅申请人本人。
- 审批列表按钮只以auditStatus包含“审批中”为可见条件；真正节点可审由节点status=审批中且auditor=当前姓名，或当前login为源码指定特例账号（脱敏，证据 `LeaveApplyBrowseService.cs:1089-1091`）。不能把卡片canAudit当服务端授权。
- 一秒核心：谁、休假类别/天数、起止、展示状态与审批状态。链：HRLeaveApplyView/HRLeaveApplyTable、AuditTable(source=leaveApply)、BasicAttachFileTable(Type=leaveApply)、BasicUpdateTable、SendMessageTable、SC_CalendarTable；`LeaveApplyBrowseService.cs`、`ReviewConfirmationAuditService.SaveLeaveAuditAsync`。

### 2. 入口出口与刷新

- Home休假考勤“休假申请”→完整route，无query；任何卡片/新增/审批都本页抽屉，无子route。
- 首次选项+自动搜索抽屉；关闭初次抽屉按默认查询；提交查询按快照；下拉刷新、触底20条/页。详情先由卡片预填，再GetLeaveApplyDetail软回填，关闭/换记录后旧响应丢弃。
- 保存/提前结束/审批成功关详情并重载当前列表；上传/删附件只软刷新当前详情；返回先关顶层overlay，最后栈返回/Home。当前onShow不自动全表刷新。

### 3. 全量字段

|中文/准确键|类型格式单位|优先级|展示/编辑/必填|来源与空值行为|
|---|---|---|---|---|
|申请ID `id`|string|P2|隐藏、修改/附件/审批必需|真实ID或后端测试ID|
|申请登录名 `login`|string|P1|接口/隐藏归属|新增从session取本人，不可选员工|
|姓名 `name`|string|P0|卡片/详情|空回login/未命名|
|部门 `department`|string|P2|接口字段，当前卡片无独立行|HRLeaveApplyView|
|区域 `myArea`|string|P2|接口字段，当前卡片无独立行|HRLeaveApplyView|
|年度 `annual`|string年份|P1|卡片/详情/筛选|空—|
|事由 `remarks` ↔ `form.reason`|长string|P1|卡片、详情、编辑/新增/审批可填，非必填|textarea maxlength=-1；草稿保留换行，服务trim；空—；履历只裁追加预算，不截原长事由|
|天数 `days` ↔ `form.leaveDays`|string数字，天|P0|可编辑，新增必填|后端>0，只检查小数首位0/5，1.01/1.51可通过，非严格0.5粒度；不与休假额度输入规则混同，详见第6节|
|类别 `class` ↔ `form.leaveClass`|string枚举|P0|可编辑，新增必填|事假/病假/婚假/产假/陪产/丧假；陪产显示配偶陪产假|
|申请状态 `applyStatus`|normal/cancel/end|P0|编辑picker|正常/取消申请/结束休假；新增normal隐藏|
|审批状态 `auditStatus`|string|P0|卡片/详情只读|第一审批人审批中、审批中：第X审核人待审批、审批同意、审批不同意|
|开始日期 `starDate` ↔ `form.dateLeaveFm`|yyyy-MM-dd|P0|新增/普通编辑/审批可选，休假中锁定|拼写starDate是契约；必填|
|结束日期 `endDate` ↔ `form.dateLeaveTo`|yyyy-MM-dd|P0|只读自动计算，提交必填|开始日+days−1；小数补0.5再向下取整；无独立picker|
|申请时间 `applyDate`|datetime文本|P1|只读|服务端DateTime.Now，空—|
|展示状态 `displayStatus`|string派生|P0|只读|提前结束/取消/待休假/休假中/已休假/审批未通过/未审批/审批中|
|状态辅助 `statusTone`|string|P2|隐藏|不新增业务枚举|
|头像 `photoFile`|路径string|P2|可预览只读|失败默认头像|
|性别 `gender`|string|P2|接口有，当前文字不展示|视图性别|
|卡片可审 `canAudit`|boolean|P1|审批入口条件|仅auditStatus含审批中|
|可编辑 `canEdit/canEndOnly`|两个bool|P1|详情动作|后台按displayStatus，不按本人|
|可上传 `canUpload`|bool|P1|点击校验|本人或M/S索引>0，再排指定终态|
|可删除 `canDeleteAttachment`|bool|P1|点击校验|owner；删除入口本身未按此隐藏|
|状态说明 `memo`|string长文|P1|详情/表单|病假2天含以上需二级以上医院病假条是提示；无附件强制校验|
|审批节点 `auditFlow[].id/status/sequence/auditDate/auditResult/comments/auditor/auditLogin/canAudit`|9键；结果Y/N，时间文本|P1|链路只读，节点可审作选择|Y→同意，N→不同意，其他—；comments非空展示|
|审核输入 `auditResultIndex/auditOpinion`|枚举index/string|P0|结果必选、意见可空|请选择/同意/不同意；maxlength=-1|
|附件 `attachments[].id/fileName/location`|3个string|P1|打开/删除|路径前端解析为url；无名称“附件”|
|搜索 `scopeMode/scopeValue/personMode/personValue/annual/leaveClass/applyDisplayStatus/auditStatus/dateFrom/dateTo/keyword`|11键|P1|编辑筛选|类型与枚举第4节|
|写凭据 `sessionId`|string|P2|隐藏必填|全部API|

主列表19键；详情控制字段6键（canEdit、canEndOnly、canUpload、canDeleteAttachment、memo与showUploadAction前端派生），节点9键、附件3键、审核输入2项、筛选11键。保存请求键在第5节完整列明。

### 4. 筛选、默认、状态与分页

- 默认当前年、区域模式myarea、人员模式name，其他空；年度固定2026–2035+All。搜索区域/部门与人员均LIKE；年度精确；类别精确；审批状态LIKE包含；日期开始>=dateFrom、结束<=dateTo（包含边界，不是区间相交）。关键字去所有空白，在name/login/department/myarea/remarks/class六列OR，其他条件AND。
- 类别All+六类；申请状态筛选All/休假中/已休假/待休假/取消；审批筛选All/审批同意/审批不同意/已审批完成/审批中。接口还支持提前结束/审批未通过/未审批筛选，但当前picker无这三项。
- 展示优先applyStatus=end→提前结束、cancel→取消；其余按auditStatus及服务器时间。审批同意且将来开始→待休假，起止内→休假中，过结束→已休假；审批不同意→审批未通过；其他过结束→未审批，否则审批中。结束日零点会扩至当日23:59:59。
- 按starDate ASC，后端无同日ID补排序；pageNo默认1/pageSize前端20，后端最大50。公共pagination分初载/追加失败；条件在SQL分页前生效。无Tab、无跨记录批量操作。

### 5. 所有动作、表单、确认、提交

- 查询动作：搜索开关/遮罩/拖拽/系统返回、重置、开始查询、关键字confirm、区域部门切换（清值）、姓名登录名切换（清值）、各picker与两日期输入；头像预览；卡片查看；审批按钮开audit模式；新增开add模式；编辑开edit模式；关闭/取消/返回。
- **核心新增** POST `/api/HumanResources/SaveLeaveApply` `{sessionId,leaveClass,leaveDays,dateLeaveFm,dateLeaveTo,reason}`。非空验证文案“请选择休假类别！”“请输入休假天数！”“休假开始日期、结束日期不能都为空！”；确认“确实要保存休假申请吗？”。新增总是INSERT，无去重；初始normal/第一审批人审批中，同时生成审核节点并排微信提醒。路线按申请人post：TE→本myarea的TM再AM；SR→本myarea的SM；AS→本myarea的AM；PD→全国PM再固定第二审核账号；FD→全国FM再固定第二审核账号；TM、GS和其余岗位走代码固定审核账号，缺第一审核人还有固定兜底。固定账号是当前源码路由规则，不在资料中复制个人姓名，不允许设计猜替换人。
- **核心修改** POST `/api/HumanResources/UpdateLeaveApply` `{sessionId,id,leaveClass,leaveDays,dateLeaveFm,dateLeaveTo,reason,applyStatus}`；同一确认原文。仅当前展示态待休假/审批中可服务端更新，变化记录履历。类别/天数/起止任一变化重建审核路线（按原申请人而非代改者）；已同意记录先核对有 `RefNo=leaveApply:<id>` 的关联日历行，安全清理失败则 `calendar_unlinked` 拒绝并提示联系管理员。取消也清理明确关联日历。
- **危险提前结束** POST EndLeaveApply `{sessionId,id,leaveDays,dateLeaveTo,reason,applyStatus:'end'}`。仅休假中；类别/开始锁定，状态必须end、天数须变化、结束不能早于当前服务器时刻；确认仍“确实要保存休假申请吗？”。它更新申请days/endDate/applyStatus/remarks，当前未见同步调整已写日历。
- **危险审批** 先找首个auditFlow.canAudit，没有→“不是审批人本人，无权审核！”；结果未选→“请选择审批结果！”。确认“确实要保存审核吗？”。POST `/api/ReviewConfirmation/SaveLeaveAudit` 完整兼容payload：`sessionId,id,strID,sequence,auditSequence,auditResult,auditOpinion,auditAdvice,advice,class,days,starDate,endDate,applyLogin`。多个ID/意见键同义，服务优先Id/AuditSequence/AuditOpinion；结果中文映Y/N。审批弹窗可调整类别/天数/起止/事由，实际审批服务仅以类别/天数/开始参与新日历，不回写申请内容，事由也不提交至审批DTO。事务锁同一申请+当前节点，次序变更拒绝；同意推进下一节点，终审写SC_CalendarTable及消息；拒绝设置审批不同意，后续不用审批；成功“已完成审核”并刷新。
- **上传** `file-upload-picker`四个ActionSheet选项逐项为“打开手机摄像头”“打开本地相册”“打开本地文件”“从聊天记录选取文件”；各自camera/album/localFile/messageFile来源。选择后立即顺序wx.uploadFile，multipart `/api/HumanResources/UploadLeaveApplyAttachment`，file字段`file`，formData `{sessionId,id}`，无上传保存二次确认；须已保存申请。权限失败“只有本人、经理、文员有权上传！”。写BasicAttachFileTable：TID、Type=leaveApply、FileType、FileName、Location、UploadTime、UpLoader；Detail/Name/CreatDate/FileDateFrom/FileDateTo存NULL，BasicUpdateTable附上传日志。
- **附件打开**：图片扩展jpg/jpeg/png/gif/bmp/webp→previewImage；其余下载再openDocument(showMenu=true)，失败“打开失败”。无本地文件API时提示“不支持打开本地文件”，不替换成聊天文件。附件无类别/有效期编辑表单。
- **危险删附件** 点击不满足canDeleteAttachment→“只有申请人本人可以删除附件”；确认“确实要删除吗？”，POST DeleteLeaveApplyAttachment `{sessionId,id,attachmentId,fileName}`。服务限制当前申请TID与Type，删除元数据、写删除履历，未删除物理文件。成功“已删除”软刷新。
- 保存/审批共享isSaving互斥，关闭受阻；上传不共用该锁、删除无独立busy。未提供整条申请删除、批量审批、导出、打印、任务评论。网络/校验失败保留表单并模态/Toast；认证由公共守卫/接口错误处理。

操作计数：22动作族（搜索开关、重置、查询、2模式切换、筛选输入/选择、头像、详情、审批入口、新增、编辑、表单输入、保存新增、保存修改、提前结束、提交审批、选附件、打开附件、删除附件、关闭/取消、返回、刷新/续页/重试）。

### 6. 边界、时间、权限与测试

- 状态已休假/审批未通过/未审批不允许编辑且隐藏上传入口；取消/提前结束的详情ResolveEditFlags仍落canEdit=true，但Update接口只接待休假/审批中，会出现“可点编辑但提交拒绝”的现契约。不能画成这些状态已可修改。
- 本人限制只在新增身份与附件删除/部分上传明确存在，修改/提前结束不校验owner；这是当前真实行为，是否保留代改须用户决定。UI备注“只能本人申请”不限制查询他人。
- “2天病假条”只是提示，服务无缺附件阻止提交。leaveDays校验意图半天，但当小数首位为0/5时可放过如1.01/1.51的长小数（`TryValidateLeaveDays:1436-1449`），不能承诺严格0.5粒度。
- End日期只有yyyy-MM-dd，经DateTime解析为零点再与DateTime.Now比较，当天非零时刻可能拒绝“当天”结束；旧JS还有data1拼写错误。本轮不纠正业务时刻规则。
- 上传服务未加扩展名/大小上限，也未二次拒绝前端隐藏的终态，仅校验申请存在与身份；下载是文件URL直链，不因详情API鉴权就证明物理文件只对收件人可访问。
- 后端测试卡详情完整返回节点/附件结构、CanEdit/CanUpload等false；卡片canAudit可能true但节点false，提交会拒。End/Update/Upload/Delete及全局写保护拒TEST/test-card-debug。不能为测试条目绕开写保护；选项/验证/统计不注入。
- 合成只读先经BusinessTestReadAuthorizationFilter校验真实员工session；本轮未跑接口、未确认生产AuditTable/日历关联存量数据。

### 7. Web逐项对照

旧源 `待移植/TQM/hr/LeaveApplyBrowse.html`，实际调用 `HandlerU.ashx/GetQueryResult/execstrSQL`、`Temp.ashx/addLeaveApplySave/endLeaveApplySave/HRLeaveApplyAdultSave`、`HandlerBasic.ashx/BsaicAttachFileSave/BsaicAttachFileDelete`、`FilesUpload.ashx`。一级模块休假考勤；不是薪资/报销。

|旧有字段/动作|当前对应|状态与证据|
|---|---|---|
|姓名、类别天数、起止、状态、审批、年度、申请时间、备注、头像|全部主内容保留|已还原，旧602-684；新mapCard/WXML|
|区域/部门、姓名/登录名、年度/类别|当前同键筛选|已还原|
|旧Status/auditStatus/日期有控件但Search_Click未参与SQL，Keywords分支注释|新11键全部有效，关键字六列|新增功能，不把旧控件误说成原来已生效；旧593-596及实际strSearchFactor|
|旧checkStatus以结束零点判断|新末日延至23:59:59|平台/业务边界差异，旧707-729；新985-1025，需确认当天算休假中|
|新增写HRLeaveApplyTable、AuditTable、SendMessageTable，岗位路线|同逻辑，取session真实身份|已还原；Temp300-440、新303-406|
|旧待休假/审批中修改SQL误写HRLeaveTable，status键也非applyStatus|新改HRLeaveApplyTable，重审与明确日历清理|新增修正/需用户确认实际期望；旧1206，新495-619。不能宣称逐字等价|
|旧提前结束更新申请不改日历|当前相同|已还原当前副作用；是否应调整日历另需业务决定|
|旧详情状态决定可编辑，不按本人限制；当前节点auditor或特例可审|新同类限制且后台复核|已还原；旧807-830,920；新ResolveEditFlags/LoadAuditFlow|
|旧审批调整表单值写日历、不回写申请|当前类别/天数/开始用于日历，事由不写申请|已还原/契约易误解，ReviewConfirmationAuditService1146-1174|
|旧附件先上传暂存、勾选、再“确实要保存吗？”|选择后即时上传关联|平台差异/需确认替代方案；无暂存待确认阶段|
|旧本人/经理/文员上传以M/S index>0，本人删除|当前按同index>0，服务端再次校验|已还原；权限码处于首字符不算他人上传权限，勿写>=0|
|旧打开文件浏览器直链；旧删除只元数据并写日志|小程序预览/文档打开；删除元数据日志|平台差异/已还原核心|

## /pages/HumanResources/SwapLeaveBrowse/SwapLeaveBrowse

### 1. 定位、目标、权限与一秒信息

- 查看换休记录、按日期规则给员工积累换休、维护理由/RefNo/状态。不是休假申请；法定节假日选择会给3天换休。
- 有效员工可查全筛选范围；管理写权限Authority包含M或S或FD（子串）。非管理也能打开记录编辑，但保存拒绝，不能替其他人编辑视作已获权。
- 一秒核心：员工、换休天数、换休日期、理由。数据源HRSwapLeaveView；写HRSwapLeaveTable，日期字典HolidaysTable，RefNo取DispatchBrowAllView，同会话WeChatUserInfo/HRPersonalInfoTable。

### 2. 入口出口与刷新

Home休假考勤“换休查询”→完整route无query；详情/新增/编辑同页抽屉。首次自动搜索，初次关闭按默认当前年加载；搜索快照、下拉刷新、触底50页；保存后关抽屉重载。关闭清空draftList与日期/RefNo异步身份；系统返回先关抽屉，最后栈返回/Home。进页记录Document.SaveUsedlog，失败不阻断查询。

### 3. 所有字段

|中文/准确键|类型/格式/单位|优先级|展示/编辑/必填|来源/空值/长文本|
|---|---|---|---|---|
|ID `id`|string|P2|隐藏编辑必需|视图ID|
|登录名 `login`|string|P1|详情只读、新增员工picker必填|workerOptions；编辑锁定|
|姓名 `name`|string|P0|卡片/详情|空回login/未命名员工|
|部门 `department`|string|P1|卡片/详情|空—|
|区域 `myArea`|string|P1|卡片/详情|空—|
|天数 `swapDays`|decimal天|P0|新增日期计算、编辑页只读|法定3，其余1；显示最多2位，后端保存>0；编辑请求仍携带原天数，Update服务可更新所传swapDays，页面只读不等于API天数锁定|
|换休日期 `swapDate`|yyyy-MM-dd|P0|新增可选必填、编辑只读|超过1天卡片显示start~start+ceil(days)−1；并非多条记录|
|RefNo `refNo`|string|P1|新增/编辑可选|空/select显示—；可不选|
|理由 `reason`|string|P0|新增条件可写、编辑可写且必填|工作日/已调休手填，其余自动且disabled|
|状态 `status`|normal/cancel|P1|详情、编辑picker|正常/撤销；空按normal|
|备注 `remarks`|string|P1|卡片非空、详情只读|服务追加操作人/时间/变更履历截500；当前WXML无备注输入|
|录入人 `recoder`|string|P1|卡片/详情|来自当前真实姓名，空—|
|录入时间 `recodeDate`|yyyy-MM-dd HH:mm|P2|详情|服务端时间，空—|
|头像 `photoFile`|路径string|P2|预览|缺/失败默认|
|性别 `gender`|string|P2|接口有，WXML无文字|视图性别|
|可维护 `canManage`|bool|P1|隐藏校验|选项响应|
|日期类型 `dateType/dateTypeText`|enum/string|P1|表单自动|holidays法定节假日、adjusted调休、changed已调休、weekend周末、workday工作日、invalid无效日期|
|默认 `defaultDays/defaultReason/reasonRequired/message`|decimal/string/bool/string|P1|自动推导|GetSwapLeaveDateInfo；reasonReadonly=!required|
|草稿 `draftList[].login/swapDate/swapDays/reason/refNo`|5string键|P0|新增列表核对/移除|workerName/key前端辅助，不提交|
|筛选 `scopeMode/scopeValue/personMode/personValue/annual/dateFrom/dateTo/keyword`|8键|P1|编辑筛选|默认当前年/myarea/name，其余空|
|员工选项 `workerOptions[].login/name/department`|3string键|P1|新增picker|同余额人员范围（非离职/退休且部门有正式员工），中文姓名排序|
|写凭据 `sessionId`|string|P2|隐藏必填|所有POST|

主响应15个字段；搜索8键；新增每草稿5键；编辑提交id/swapDays/reason/refNo/status。form含originalSwapDate/originalSwapDays/originalReason/originalRefNo/originalStatus作原记录镜像，当前提交不传这些键，不能当隐藏写表单。

### 4. 搜索默认、排序分页

- 当前年默认；年度固定2026–2035+All，日期不限。name/login包含；myarea/department包含；YEAR(swapDate)=annual；swapDate格式化日期>=dateFrom且<=dateTo。
- keyword去所有空白，OR匹配department/login/name/myarea/swapDays/swapDate/RefNo/reason/remarks/status/recodeDate，不含recoder；其余条件AND。
- 永久排除status=cancel（新SQL空status也纳入）；默认swapDate DESC、ID DESC；前端50/页，服务默认20/最大50；无Tab、无状态筛选。撤销成功后记录从当前列表消失，不是被删除。

### 5. 操作、日期联动、批量与危险项

- 搜索开关/关闭/遮罩/拖拽/系统返回，重置，查询，姓名登录名切换，区域部门切换（切换均清值），筛选picker/text/date，清除日期；头像预览、卡片详情、关闭、编辑、返回详情、新增/取消、返回、下拉/触底/重试。
- **核心新增**：先loadOptions确认canManage，否则“只有经理、财务、文员有权限新增换休！”。选择员工+日期；日期请求GetSwapLeaveDateInfo `{date}`，按选定年份HolidaysTable.holidays/adjusted/changed逐序contains匹配，再看周末：法定3天理由法定节假日、调休1天理由调休、已调休1天手填、周末1天理由周末、工作日1天手填。并发换日期只认最新结果；失败不准加入列表。
- RefNo接口GetSwapLeaveRefNoOptions `{login,swapDate}`：该login的DispatchBrowAllView.LoginName、RequestDate同年同月，RequestDate ASC；视图不存在返回空不阻断保存，原RefNo不在新选项仍补入。
- “确定加入换休列表”校验姓名、日期、天数与已完成的本次日期解析；理由必须有。加入本地draftList不写库；允许同员工同日重复草稿，文案提醒核对。移除确认“确实要移出吗？”，取消“你已取消移出”。
- **核心批量保存**：空“换休列表为空！”；确认“确实要保存换休信息吗？”。POST `/api/HumanResources/SaveSwapLeaveBatch` `{sessionId,items:[{login,swapDate,swapDays,reason,refNo}]}`；服务一次事务，逐项按login+日期+status=normal加锁找原记录，有则更新days/refNo/reason，无则insert normal+recoder/recodeDate/remarks=换休查询Mobile添加。任一校验/异常整批拒绝/回滚，不是逐条部分成功；完成“换休信息已保存！”并刷新。
- **危险编辑/撤销**：当前WXML姓名、日期、天数只读，页面可改reason/refNo/status；status=cancel即撤销。POST UpdateSwapLeave `{sessionId,id,swapDays,reason,refNo,status}`，swapDays仍带原天数，无swapDate键，无确认弹窗；理由空“换休理由不能为空！！！”；数字>0、状态仅normal/cancel；无变更“值未变，无需保存！”。服务会比较并更新所传swapDays/reason/refNo/status的变化，自动追加审计remarks；日期不写，不能把页面只读推成API天数锁定，也不能把memo“可改换休日期”当真实能力。
- 无持久记录删除、文件上传、打印、导出、申请审批、任务评论。isSaving防重/阻关闭，日期解析isResolvingDate防草稿提前提交。

操作计数：19动作族（搜索开关、重置、查询、2模式切换、条件输入/选择、清日期、头像、详情、新增、选员工日期、选择RefNo、草稿加入、草稿移除、编辑、状态/理由修改、保存新增/编辑、关闭/返回、刷新/续页/重试）。

### 6. 边界与测试

- 空/失败/骨架/追加重试均有；日期失败可重新选择，无需伪造默认成功。日期元数据invalid仍有理由输入标志，但最终保存要能解析日期。
- 编辑页姓名/日期/天数只读，只可改reason/refNo/status；Update DTO无swapDate，服务不更新日期。请求仍携带swapDays且服务支持更新所传天数，因此页面天数只读不等于API锁定。memo称可改日期与当前能力不符；remarks为服务自动追加的只读审计，不与formMemo混同。证据：WXML233-248、JS947-954,1283-1289、SwapLeaveBrowseService.cs:373-415,418-451。
- 新增保存服务接受传入days/reason，不重新用HolidaysTable核算；前端自动日期规则不是服务端强保证。保存同日正常记录更新、撤销记录则新插入，均不是防重复报错。
- 测试列表后端注入；SaveBatch拒任何item.login/refNo测试标识，Update拒id。选项与日期验证不注测试；没有前端测试工厂。日期/RefNo旧响应使用序列和抽屉session丢弃，不回写新草稿。

### 7. Web逐项对照

权威旧源 `待移植/TQM/hr/SwapLeaveBrowse.html:501-633,636-769,772-935`→HandlerU.GetQueryResult/execstrSQL、Handler.GetWorkerloginwithGroup/GetAreaList、tqaj.swapLeaveSave(1437-1484)。一级模块休假考勤。

|旧字段/动作|当前|状态|
|---|---|---|
|15列主记录、年度与范围/日期/keyword搜索|字段完整、精确条件与排序有ID补充|已还原；撤销不显示保持|
|旧全All且其余空不查|新可全表分页|新增放行/需确认|
|旧日期识别法定/调休/已调休/周末/工作日|后台日期信息同优先级、法定3天|已还原；跨年以所选年|
|草稿核对、单项移除、批量save|本地草稿+事务批量|已还原；新原子失败回滚|
|旧同人同日normal更新，select RefNo虽清变量SQL却仍写select|新标准化空RefNo|部分还原/旧实现修正，不宣称逐字等价|
|旧编辑说明姓名日期不改，但日期控件能触发days/reason/refNo联动，最终SQL不改日期|新页面姓名/日期/days只读、理由/RefNo/status可改；Update无日期键但仍可更新所传swapDays，memo称日期可改不实|已核实UI/API及文案差异；旧644,698-769,889-915；新WXML233-248、JS947-954,1283-1289、SwapLeaveBrowseService.cs:373-415,418-451|
|M/S/FD子串维护、保存变更审计、撤销后隐藏|服务端也验证、同规则|已还原|
|旧空status在SQL `status<>'cancel'`被排除|新ISNULL为空后纳入|逻辑边界差异；需同库NULL样本核对，不凭源码注释称等价|

## 本包待确认问题与证据

- HR-Q1 余额年份：旧物理annual vs 新YEAR(starDate)，源已列。确认方法：获准只读比对HRLeaveApplyTable annual分布、YEAR(starDate)及同人跨年样本；若属已确认修正应由总控记录决策，不再重复改变。
- HR-Q2 申请代改：当前Update/End非本人可写，旧前端亦无本人限制；需产品明确是否保留该行为，不以岗位想象收紧。验证方法：两名已授权员工，对同状态申请做只读权限核验；写入验收须另获DB修改授权。
- HR-Q3 提前结束只改申请不改日历、审批表单调整不回写申请、新末日按日末及当天提前结束零点拒绝的组合，可能导致“申请/日历/余额”不一致。确认方法：指定同意/未同意、当天/跨天、整天/半天样本，对三种输出逐项核对；本轮未执行写入。
- HR-Q4（事实已核）换休编辑页只可改理由/RefNo/状态，姓名/日期/天数只读；Update无日期键，但仍接收并可更新swapDays。memo称可改日期不实，页面只读与API可写须分开记录。证据WXML235-248、DTO391-398、JS947-954,1283-1289、SwapLeaveBrowseService.cs:373-415,418-451。
- HR-Q5 三页全All全表放行、换休NULL状态纳入属于源可证明变化；是否接受需用户决定，不能以分页为由自动等价。
- HR-Q6 病假条仅提示，是否缺材料必须阻断仍是既有业务问题；天数则已核为>0且只看小数首位0/5，1.01/1.51可通过，非严格0.5粒度，不反推业务已认可该数值。具体源码1436-1449；实际列精度/舍入留schema验证边界，本文不修订规则。
