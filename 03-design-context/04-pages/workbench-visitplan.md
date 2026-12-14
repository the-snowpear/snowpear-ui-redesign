# 工作计划申请业务输入包

> 2026-11-29静态源码采集，未调用接口、未写计划或数据库。仅此route，不覆盖CRM计划浏览/详情/审核业务组。前端根 `Senparc.Weixin.WxOpen.AppDemo/`，后端根 `Senparc.Weixin.Sample.WxOpen/`。P0=提交核心，P1=业务背景，P2=隐藏/支撑。无视觉内容。

## /pages/Apply/VisitPlanApply/VisitPlanApply

### 1. 页面定位、目标、谁何场景与一秒信息

- 当前员工为一台已安装、使用中设备申请新工作计划，选择计划日期/执行状态，写阻碍与执行措施，查看总目标并可改阶段性目标。不是任务列表、评论/任务日志，也不是差旅财务申请。
- 所有有效绑定员工可进入，页面与SearchCustomers/GetCustomerDevices/目标/保存接口未追加区域/权限码/负责设备范围。申请人不输入，后台以session→HR姓名记录Recoder；不能以“医院”placeholder推成只有维修岗位可用。
- 一秒核心：给哪位客户哪台设备、哪天、现状执行还是未来执行，计划内容是否可提交。总目标只读，阶段性目标是新计划关联背景，不是独立KPI。
- 数据链：ApplicationAcceptanceController.SearchCustomers/GetCustomerDevices/GetPlanGeneralTarget/GetPlanPeriodicalTarget/JudgeOnlyPlanOne/JudgeInprogressOne/SaveVisitPlanApply；Contracts/ApplicationAcceptanceContracts.cs；LookupRepository；表CustomerTable、SaledApparatusTable、TargetGeneralTable、TargetPeriodicalTable、CustomerVisitTable、CustomerVisitPlanView、SaledApparatusMessageUpdateTable、HRPersonalInfoTable、WeChatUserInfo。`ApplicationAcceptanceController.cs:295-460,723-869`。

### 2. 入口出口、query与返回刷新

- Home受付申请“新计划”、CRM计划浏览新增、CRM详情计划按钮均navigateTo完整route，无query，不预选客户/设备。CRMDetail.js:2260-2262只设置父页`_refreshAfterReturn`，并未传sApparatusId；本页onLoad不读取options。
- 页面返回直接wx.navigateBack()，无栈空Home兜底；成功弹“提交成功”，确认后 `wx.navigateBack({delta:2})`，继承旧history.go(-2)，不是固定返回CRM详情/计划浏览。直接从Home进去时也退2，单栈失败没有fallback；必须按当前代码标注而不自行重定向。
- 提交成功未设置通用refresh tag/eventChannel/storage刷新键。CRM父详情自己有返回刷新标记，但delta2可能越过它；CRM计划浏览onShow只同步页面，不自动重查。业务返回后的真实刷新需以实际入口栈验收。
- onShow重新确认会话但保留表单，切后台/卸载清入场timer。认证失效重定向EmployeeBind并保留route，无业务query可恢复；内存输入不跨reLaunch保存。

### 3. 所有字段与准确契约

|业务中文/页面键 → 请求或响应准确键|类型格式单位|优先级|展示/编辑/必填|来源/枚举/空/长文行为|
|---|---|---|---|---|
|客户关键字 `keyword`|string，trim首尾|P0|搜索输入必填才搜|CustomerName LIKE；不是全字段搜索|
|客户ID `customerList[].customerId` → `customerId`|string|P2|客户picker可选择的隐藏键，间接必需；不是只读控件|CustomerTable.CustomerID；空ID不入选项；选定值用于获取设备，出站但保存SQL不使用|
|客户名 `customerList[].customerName/displayText` → customerNames|string|P0|选择必需，输入不可手填新客户|CustomerName去普通空格，displayText回ID|
|设备ID `deviceList[].sApparatusId` → `modelId`|string|P0|设备picker隐藏值，必填|SaledApparatusTable.SApparatusID，不是机型ID|
|设备型号 `deviceList[].apparatusModel/displayText` → deviceNames|string|P0|picker显示|空型号回设备ID；多个同型号仍按不同ID选|
|总目标 `generalTarget`|长string|P1|只读，非必填|TargetGeneralTable该SApparatusID最新ID DESC的GeneralTarget；空“选择设备后自动获取”|
|阶段性目标 `periodicalTarget`|string|P1|input可改，非必填|TargetPeriodicalTable最新PeriodicalTarget；WXML未显式maxlength，提交只trim首尾|
|计划日期 `scheduleDate`|yyyy-MM-dd|P0|date picker必填|默认空；无min/max、过去日或未来日限制|
|计划类型 `planTypeIndex` → `planType`|进行中/未来|P0|picker，默认进行中|显示现状执行(进行中)/未来执行(未来)|
|阻碍 `obstacle` → `scheduleInfo`|长string|P0|textarea必填|maxlength=-1；提示当前情况、关键人、权利人；提交去HTML标签、压所有空白为单空格并trim|
|执行措施 `measures` → `scheduleObjective`|长string|P0|textarea必填|maxlength=-1；提交与阻碍同纯文本规范|
|会话 `sessionId`|string|P2|隐藏必填|统一auth运行会话|
|目标回值 `data.value`|string|P1|前端取值|两种目标接口同形，无目标ID回传至本页|
|判重回值 `data.exists`|bool|P0|提示/改选择|异步检查，不是提交时必然原子保证|
|保存回执 `data.visitPlanId/periodicalTargetId`|int / int?|P2|隐藏|成功创建的计划与阶段目标，页面仅显示msg|
|提交中 `submitting`|bool|P0|loading，事件阻重复|WXML按钮未disabled但onSubmit检查|

用户字段9类（keyword、客户、设备、总目标、阶段目标、日期、类型、阻碍、措施）；其中6类提交必需/间接必需（客户/设备/日期/类型选择/阻碍/措施，类型已有默认）；总目标和阶段目标非必填。完整保存payload9键：sessionId、modelId、customerId、planType、scheduleDate、generalTarget、periodicalTarget、scheduleInfo、scheduleObjective。

注意字段契约不一致：当前SaveVisitPlanApply虽然DTO收customerId/generalTarget，但保存SQL不使用它们；客户归属由所选设备ID隐含，generalTarget仅显示/传递，不更新TargetGeneralTable，也没有写CustomerVisitTable总目标外键。不能画成“申请时同时保存总目标”。

### 4. 搜索、所有校验查询、默认与分页

- 客户查询SearchCustomers `{sessionId,keyword}`：CustomerTable.CustomerName LIKE `%keyword%`，不AccountOnly过滤（本页未传AccountOnly）；非空ID，CustomerName ASC、CustomerID ASC。页面不传pageNo/pageSize，因此后台非分页全量返回，不是TOP或触底列表；CustomerName输出去普通空格但输入仅trim。
- 选客户清设备与两个目标，GetCustomerDevices `{sessionId,customerId}`：SApparatusID LIKE `customerId%`，StatusInUse=使用中；ApparatusModel ASC、SApparatusID ASC；不分页全量返回。不是按独立CustomerID外键等值。
- 选设备并行取总目标/阶段目标（modelId=设备ID），最新ID DESC；同时做唯一日和进行中检查。改日期再查唯一日；改类型为进行中再查进行中，选未来不查。
- JudgeOnlyPlanOne `{sessionId,modelId,scheduleDate}`：CustomerVisitTable同设备、DATEDIFF(dd,ScheduleDate,请求日)=0、Recoder=当前HR姓名，所有记录含已结束都计；exists=true清空scheduleDate并弹“同一台设备、同一个人、同一天只能有一个计划！”。
- JudgeInprogressOne `{sessionId,modelId}`：CustomerVisitPlanView同设备、PlanStatus精确进行中、Recoder=当前HR姓名；exists=true把planTypeIndex改未来并弹“该设备有申请人正在进行中的计划！新计划的状态为未来执行，请及时在计划详情处变更计划状态！”。不限制同设备其他员工计划。
- 无列表状态Tab、日期排序、业务分页、全局计划搜索。初始两picker未选(-1)，日期/目标/长文均空，类型进行中。

### 5. 所有操作、确认、提交与实际写表

动作族11项：关键字输入、客户搜索（含回车）、客户选择、设备选择、阶段目标输入、日期选择、类型选择、阻碍输入、措施输入、提交确认/取消、返回/认证重试。字段focus/blur、picker cancel、点空白只是交互清焦，不是业务保存；无ActionSheet、附件、批量、删除、评论或状态结束入口。

- 搜索空“请输入关键字”；搜索中loading“搜索中...”；没结果“未找到匹配客户”并清客户/设备/目标；普通网络错“搜索失败，请重试”。设备加载失败“加载设备失败”；目标/判重普通错误catch仅处理身份失效，非身份错误可静默，没有强制重试按钮。
- **核心提交**：deviceIndex<0“请选择设备”；无日期“请选择计划日期”；阻碍trim空“请填写阻碍信息”；措施trim空“请填写执行措施”。确认title“确认提交”，content“确定要提交此工作计划申请吗？”，取消Toast“已经取消了保存操作。”。
- 确认后POST SaveVisitPlanApply完整9键见第3节，showLoading“提交中...”；后端验证会话、modelId/date、两个内容非空与日期可解析，服务器姓名作Recoder。
- 保存事务：读取该设备最新TargetPeriodicalTable；阶段目标非空且不同最新文本则INSERT新目标(PeriodicalTarget,SApparatusID,Recoder,RecoderDate)，相同复用最新ID；空阶段目标关联0，不是NULL。随后INSERT CustomerVisitTable(ScheduleDate,ScheduleInfo,ScheduleObjective,PeriodicalTarget_id,SApparatusID,Recoder,RecoderDate,status)，status缺省未来，否则接请求；最后INSERT SaledApparatusMessageUpdateTable，UpdateItems=工作汇报新增计划、action=新增，UpdateDetail含新增目标（若发生）及新增计划ID。
- 成功“提交成功/计划申请保存成功”，确认退2层；失败“提交失败/后端msg”，保留输入释放submitting。没有保存草稿、重置整个申请、独立编辑旧计划或审批按钮。

### 6. 边界、权限、并发与TEST

- 查询权限仅员工session，不按“负责客户”“设备负责人”过滤；查询成功不证明modelId与customerId提交归属被二次校验，当前SaveSQL直接使用modelId。对合法与非法设备写授权的最终意图需要用户确认，不由设计自定。
- 同人同日与单进行中限制只在独立查询触发，保存事务没有重跑这两项或加唯一锁；并发、跳过前端或多个确认回调可能提交重复计划。doSubmit本身没有submitting二次互斥，仅onSubmit前置检查，两个已开确认框仍可连调，不承诺幂等。
- 客户/设备/目标/判重多条异步未按当前选择序列校验，旧响应可能回填新设备目标或清新日期；withPageAuth阻换账号setData，不等于同账号选择竞态已消失。
- 总目标加载失败仅静默，不阻提交；阶段目标可手填；无空目标创建假数据。HTML清洗导致长文换行压空格，WXML“完整多行输入”不代表保存后保留换行。
- 全局写保护独立于测试展示开关，modelId/customerId等请求键若为TEST/test-card-debug拒“测试数据不能提交保存”；目标/判重不注测试选项；前端无本地测试工厂。
- 未在本轮验证生产字段长限/时区/视图PlanStatus派生、返回delta2实际栈或真实数据库唯一约束。源码未明示的字数/权限不作保证。

### 7. 原Web逐项对照、状态与差异

旧权威 `待移植/TQM/apply/VisitPlanApply.html:249-415,422-492`，入口Application.html/CRMDetail.html/VisitPlanBrowse.html/index.html；实际handler `待移植/tools/Handler.ashx:GetCustomerNameSelectList(610-620)/GetModelSelectList(623-633)`、`HandlerT.ashx:GetDRAddPlanGeneralTarget/GetDRAddPlanPeriodicalTarget/JudgeInprogressOne/JudgeOnlyPlanOne(2100-2143)/DRAddPlanSave(1795-1842)`。一级模块受付申请/新计划，跨CRM入口。

|旧有内容/动作|当前|分类/证据|
|---|---|---|
|客户关键字→客户→使用中设备→最新总目标/阶段目标；日期、两执行状态、阻碍、措施|全部字段与依赖流程存在|已还原；不把设备ID改称型号ID|
|旧目标有隐藏ID和旧文本跟提交，客户端判新旧|新服务端重新取最新目标判新旧，阶段空关联0|已还原核心，平台/并发来源变化|
|旧同设备本人同日、本人单进行中独立AJAX|同范围/同姓名语义查询、前端警告和改未来|已还原；保存仍不原子防重，不能夸大|
|旧阶段目标去全部空白，阻碍/措施去标签/HTML实体再去所有空白|新阶段只trim，阻碍/措施去标签压成单空格，实体不由同一正则去除|部分还原/文本规范差异，旧427,485-491；新259-261,580-591|
|旧确认“确认保存吗？”且先确认后验证|新验证后“确定要提交此工作计划申请吗？”|平台交互/文案差异，不能要求保留旧错误顺序而不记录|
|旧DRAddPlanSave阶段表/计划表/设备履历三写|新同表事务，服务取session姓名，回执新ID|已还原核心；防MAX(ID)竞态为新增修正|
|旧成功history.go(-2)|新navigateBack delta2|已还原但深链/短栈平台边界未有fallback|
|旧客户SQL也返回TQCode/AccountIF，本页只用Customer名/ID|新本页选择只返回客户ID/名称/displayText|当前页面业务无用旧辅助字段不必编造展示；若跨页依赖需以实际引用为证据|
|旧无上传、计划评论/任务日志|当前无|无迁移缺失可证，不新增工单角色/KPI|

## 问题与确认方法

- VP-Q1（事实已核）：customerId随客户picker选择变化，用于获取设备，不是只读控件；generalTarget才是只读背景。两键虽随9键payload提交但不入保存SQL，modelId直接作为设备号且不复核客户/设备归属；总目标不更新、不新增总目标外键，阶段目标另按第5节保存/复用并关联。
- VP-Q2：delta2在Home或CRM入口可能越过直接父页且无自动刷新tag；确认方法静态列入口栈后在获准真实应用中走返回，不执行DB写前可用模拟成功回执专用测试，不在本轮运行。
- VP-Q3：同日/进行中独立预检、重复确认和选择竞态是具体逻辑边界；若要修必须另授权，资料包不修改代码或自行取消唯一性规则。
- VP-Q4：旧去全部空白→新保留空格/压单空格是否接受，需用户确认真实业务长文样本；不因视觉换行自行决定。
- 计数：用户字段9类，完整保存9键，客户选项3键/设备选项3键，业务动作族11；无独立列表/分页/附件/任务评论。
