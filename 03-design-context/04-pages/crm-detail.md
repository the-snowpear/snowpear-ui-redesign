# /pages/CRM/CRMDetail/CRMDetail

## 1. 页面定位与用户目标

客户设备CRM详情，按设备看医院目标/拜访记录，并维护医院、人员、设备商业资料、第三方、采购意向与科室情况。一级模块CRM。权威旧来源仓库 `待移植/TQM/crm/CRMDetail.html` + `待移植/tools/HandlerT.ashx`、`HandlerU.ashx`，不使用外部落后TQM。

当前专用CRMDetail.js4072行全部业务逻辑与WXML1003行已按字段/绑定/事件读取；后端CRMController.Detail、CRMDetailContracts、CRMDetailService.Read/Write/Device。GetCRMDetail不套CRM列表角色范围：主设备精确、医院与同院资料按前8位CustomerID读取；主概览无行仍返回id壳，不能误记“必须有CRM视图记录才能看详情”。除授权/关注修改外，各资料写入未添加角色/区域/部门/本人限制，仍必须有效员工会话。

## 2. 入口与出口

- query按优先级sApparatusId/SApparatusId/ID/id解析，decodeRouteValue最多3层解码，当前主设备 `_sApparatusId`；CRMBrowse传规范sApparatusId。旧ID混入&Model拼串新调用方已改，不依靠型号query。
- 目标卡点击→页内目标编辑抽屉，同时 `switchPlanDevice(目标设备id)`仅刷新计划区；活动设备 `_activePlanSApparatusId`与入口设备可不同但同院。
- 计划卡优先唯一id→`/pages/Home/BlackboardPending/VisitPlanDetail/VisitPlanDetail?source=crm&visitPlanId=`；无id且RefNo不等于电话记录/碰单时fallback refNo；无有效键提示缺少计划编号，不能用类别RefNo误开其它记录。
- 新增计划→`/pages/Apply/VisitPlanApply/VisitPlanApply`，未带预选医院/设备。两种离页都设 `_refreshAfterReturn=true`，onShow返回自动全详情刷新，保留planFilters但医院/resource子Tab重建为初始状态。
- 新增记录/目标/人员/设备/第三方/采购/科室全是本页抽屉，无eventChannel选择回传。返回若开抽屉按record→resource→hospital→target优先关闭，保存中拒绝；否则navigateBack，无栈reLaunch Home。

## 3. 信息模块与字段全量表

所有字段中文名/API键/源列、类型单位、优先级、必填、枚举、隐藏/接口未显项已完整展开在包内 [CRM详情完整字段契约](crm-detail-fields.md)，不是源码指针替代内容。本route数据包含：detail概览、hospitalInfo、persons、devices、thirdCompanies、purchasePlans、otherDepartments、visitPlans、targetList，九个根键。

- 设备概览19键：id、sApparatusId、customerName、modelSN、apparatusModel、producer、type、authorization、attention、worker、maintenanceStatus、itemClass、area、region、city、warrantyType、scheduleResult、schedulePlan、updateDate。
- 医院信息16键（含customerId），人员17键（含id/录入人/时间），设备全部基础/商业/球管/工作站资料见字段契约，不以列表摘要省掉抽屉；第三方7键、采购6键、科室5键；目标11键、计划19键。
- 用户在卡片摘要未见的电话2/3、生日、微信、关系描述、工作站品牌型号、球管详情、元数据都在抽屉有定义；医院收入单位为千万元，门诊量人次、床位张；设备保修价格和采购预算仅文本，不能自行按元处理。
- 本页无附件上传/文件列表/下载API，不能因设备详情另有附件而声称CRM也有上传。

## 4. 筛选搜索排序与Tab

3主Tab：plan设备计划（默认）、hospital医院信息、resource人员设备。医院子Tab base基本信息（默认）/other其他信息；资源子Tab person人员（默认）/device设备。徽标按嵌套集合长度，医院计数固定1+第三方/采购/科室数，不代表字段数。

- plan过滤4独立多选：进行中默认true，结束/未来/取消默认false；对PlanStatus字符串包含OR；全不选显示全部，不把未知状态硬归进行中；后端一次取完整嵌套列表，无分页和reachBottom。
- 目标同院未CompleteDate，FormulateDate DESC；计划当前活动设备，ScheduleDate DESC/RefNo DESC/ID DESC；人员同院姓名ASC；设备同院BU ASC；第三方同院名称ASC；采购/科室同院记录时间DESC。
- 枚举、日期和工作站联动完整在字段契约。人员/设备picker历史未知值仍原文显示；选“请选择”交空；微信显示已/未添加↔存Y/N；工作站非Y只隐藏品牌型号，不清值。新增记录候选来自目标卡同院未结束设备，不是全库机型；选型号清旧目标再GetCRMPeriodicalTarget，迟到回包仅同型号回填，失败保持空目标可继续填。
- 无全文搜索/排序工具条。Tab切换不做全局脏确认；医院取消回原值，抽屉关闭丢草稿。

## 5. 交互操作清单

|操作|条件、完整表单来源、确认、接口|结果/副作用|
|---|---|---|
|核心加载/下拉|GetCRMDetail(sApparatusId)|加载九集合，初次骨架；失败Toast并detail=null空态|
|目标卡/编辑目标|同院目标；5可编辑：预计日期、总目标、状态、授权、关注；隐藏id/设备/销售/原值|开抽屉同时切该设备计划；保存必填授权/关注/总目标；统一确认“确认保存吗？”（保存/取消）；SaveCRMTargetInfo|
|核心保存目标|新目标GeneralTarget原空→INSERT，未选状态默认进行中；目标文案/日期变→UPDATE并强制状态变更；只改状态不触发更新|授权/关注独立按Authority M/S或真实销售本人，可部分拒绝；返回partial_success modal标题“部分内容未保存”，保留完整说明，不统一冒充全成功；刷新目标设备详情|
|医院添加修改/取消|15字段见字段契约；数字空NULL，整数可负；无必填组合|编辑复制draft，取消还原；确认“确认保存吗？”；SaveCRMHospitalInfo写CustomerTable同院前缀，日志同事务；成功就地回展示并modal完整结果|
|核心新增/编辑人员|新增空personId、仅姓名必填；14业务字段见完整契约|未变Toast“所有值未修改”；confirmSave统一保存/取消；SaveCRMPersonInfo；按CustomerID校验行归属、INSERT/UPDATE+日志；关闭抽屉并保留资源当前Tab刷新|
|核心编辑设备|点设备先GetCRMDeviceInfo补空建议值；21个业务编辑字段，设备ID只读|变更日志为空不发；统一确认；SaveCRMDeviceInfo；物理MessageTable新增/更新+日志，曝光非空且不同最新记录再插TubeSliceCountTable；关闭刷新资源|
|新增/编辑第三方|companyName/engineer至少一项；detail/plan两长文|统一确认；SaveCRMThirdCompany；主设备前8位校验同院旧行，原创建人/日期不重写；日志+刷新医院other|
|新增/编辑采购计划|product/budget至少一项，memo可空|统一确认；SaveCRMPurchasePlan；CustomerID精确，日志+刷新|
|新增/编辑其他科室|departmentName/detail至少一项|统一确认；SaveCRMOtherDepartment；CustomerID精确，日志+刷新|
|核心新增计划|点击新增计划|导航独立申请页，不是SaveVisitRecord；返回标记刷新|
|核心新增记录|8可见字段（设备、电话记录/碰单、阶段目标、阻碍、措施、公司意见、结果、策略）；设备/阻碍/措施/结果必填|确认“确认保存吗？”，取消Toast“已经取消了保存操作。”；SaveCRMVisitRecord，固定status结束、RefNo中文类别、时间和录入人真实会话；事务可新建阶段性目标、写CustomerVisitTable、写SaledApparatusMessageUpdateTable；成功勾结束并刷新所选设备计划|
|计划详情|优先visitPlanId，再非类别RefNo|navigate并返回刷新，不能用电话记录作为唯一单号|
|抽屉关闭/取消/返回|遮罩、×、关闭按钮、手柄、系统返回|saving对应标记true时close=false；无删除人员/设备资料/目标、无批量/导出/ActionSheet|

所有写API参数均有会话，主键TEST拒绝。一般子记录更新要求id确属当前医院，不因客户端换ID越院；写入与日志事务。总目标后端使用真实原行和责任销售，不信任前端Old/销售身份，原文/角色规则不是按UI隐藏估计。

## 6. 状态与边界场景

主加载骨架/未查到CRM详情空态；目标/计划/医院其它/人员/设备分别空提示。详情失败无独立重试按钮，支持下拉；同院设备补值请求失败Toast。统一auth-state准入，业务 `auth.isAuthFailure`→handleUnauthorized；cache上下文丢弃换号回包；主详情/计划切换有requestSeq防串。

各子弹层saving锁+`confirmSave`的_confirmingSave防重复确认，人员/设备/第三方/采购/科室/目标使用该入口；医院主保存、记录保存分别自建确认框，busy在确认后才置，不能声称确认期间也统一互斥。文档仅记录边界，未运行并发复现。没有统一离页dirty保护。长期目标状态picker可选完成/取消，但单改状态旧/新都无有效保存分支；清空总目标取消的旧handler分支因两端UI非空校验不可从正常表单触发。勿把不可达旧分支当已开放功能。

多数文本不设应用长度上限，DB容量/触发器未查；医院数值须int；设备日期后端ParseDate year≥1753；没有工作站品牌必填、球管计数非负、价格数值、采购金额数值替代验证。以实际规则描述，不按常识补限制。

## 7. Web端对照说明

|分类|旧具体字段/操作 vs 当前|证据与确认边界|
|---|---|---|
|已还原|同院目标、活动设备计划、多状态过滤、医院15字段、人员14字段、设备21字段及条件工作站、第三方/采购/科室新增编辑|旧CRMDetail控件:166-973、事件:1097-2665；旧HandlerT:1570-1792；新字段契约和Write各Save|
|已还原|授权/关注额外M/S或销售本人权限，目标可部分保存并提示拒绝，不把目标编辑一律禁掉|旧HandlerT:1762-1786；新Write:278-316和showSaveResult|
|已还原|新增记录phone/recode→电话记录/碰单、结果阻碍措施必填、关联阶段性目标、固定结束|旧CRMDetail:1274-1353；HandlerT:1845-1897；新Controller:446-861、JS:3780-4029|
|新增|记录唯一id导航避免类别RefNo误开；按设备前8位校验同院、真实会话录入人/新ID OUTPUT、写日志同事务|旧计划点击ID:1390-1393；新openVisitPlan:2243-2257、Controller:485-492,693-705|
|平台差异|旧文本保存getHtmlText/replace全空白，当前保留可读多行和未变原始HTML；代码有意保留原文，不自行清理|旧CRMDetail:1312-1327,2666起；新normalizeHtmlContent/preserveOriginalText/sanitizeMultilineText|
|新增|设备概览整合19字段、录入人日期meta补物理表、厂家日期补空建议值只在编辑使用|新Read.BuildCRMDetailSql、BuildCRMDevicesSql、Device.GetDeviceInfoAsync；旧ModelClick同样补空但具体别名错误修复已体现|
|已还原/边界|只改长期目标状态不更新目标（旧也如此）；旧清空目标取消handler分支被正常前端非空限制挡住，新UI同样不开放取消|旧前端:1501-1503，HandlerT:1718-1756；新Write.TargetAction/SaveTarget:230-277；这是代码事实，不要求用户猜；若产品要状态单改另作决策|
|无法确认|所有SELECT*/动态列fallback真实列、未限制长文数据库容量、历史HTML和日期分布|本次不查DB；不得写“数据库一定接受错误值”|
