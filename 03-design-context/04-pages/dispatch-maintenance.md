# 点检详情双入口资料包

基线2026-11-29当前工作区。两条已注册route不是把一页当别名略写：各自完整七节；紧耦合字段、枚举和SQL规则定义在包内公共章节，差异在各route展开。未采样式、未连接DB/运行写入。

<a id="maintain-field-contract"></a>
## 点检公共字段契约

所有字符串trim；普通只读值空为`--`，编辑值把`--`转空。标准工时和建议工时用nullish读取，显式0不能丢；PMS空保持空而非0；没有依据把缺值补造为“未派工”。

### M1 详情与派工字段（31键）

|业务名|准确detail键/源|格式/单位|信息层级、展示/编辑、必填|
|---|---|---|---|
|点检号|refNo / RefNo|string|核心头部、只读、请求标识|
|用户|customerName / CustomerName|string|核心头部只读|
|设备|apparatusModel / ApparatusModel|string|核心头部只读|
|合同号|contractNo / ContractNo|string|核心合同组只读|
|合同状态|contractStatus / ContractStatus|string|核心合同组/权限判断，只读|
|合同类型|contractType / Type|string|次要合同组只读|
|点检次数|pms / PMS|string计数，空保持空|次要只读，不编计划频率|
|合同开始|beginDate / BeginDate|yyyy-MM-dd|次要只读|
|合同结束|endDate / EndDate|yyyy-MM-dd|次要只读|
|签定人|signer / Signer|string|次要只读|
|签定日期|signDate / SignDate|yyyy-MM-dd|次要只读|
|区域|area / Area|string|次要设备组只读|
|省份|region / Region|string|次要设备组只读|
|厂家|producer / Producer|string|次要设备组只读，派工隐藏提交|
|BU|bu / BU|string|次要设备组只读|
|设备编号|sApparatusId / SApparatusID|string|设备组显示、履历关联和隐藏提交|
|厂家编号|seriesNo / SeriesNo|string|次要只读|
|负责人|personInCharge / PersonInCharge|string|次要只读|
|业务员|personInChargeSales / PersonInChargeSales|string|次要只读|
|本单派工日期|dispatchDate / DispatchDate|yyyy-MM-dd|核心表单日期、可编辑、派工必填；同时状态依据|
|随维修派工日期|followRepairDispatchDate / 派工时间|yyyy-MM-dd|条件值；TimeSpan已随维修进行时派工form显示此日，不能当成本单已派工|
|点检工程师|worker / Engineer1，随维修时取派工工程师|string姓名|核心picker、派工必填|
|工程师登录|workerLogin / WorkerLogin等兼容键|string|隐藏身份键，选择HR员工带回；当前详情SQL未SELECT该键，常为空由姓名回显|
|建议工时|suggestedManhour / BU经理建议标准工时|string小时|核心可编辑、派工非空必填，前后端没有统一>0数值校验|
|标准工时|standardWorkhours / 标准时间|string小时|次要只读disabled；空不补0，出站携带但派工写SQL主要用建议工时|
|备注/注意事项|memo；旧请求别名Attention，保存列ServiceTable.Remarks|string多行≤300字符|派工可编辑选填；当前DetailSelectSql未取Memo/Remarks/Attention，正常真实详情不回显历史派工备注；不与跟踪trackRemark或报告memo混同|
|随维修母单|branchRefNo / BranchRefNo|string|条件横幅，非独立输入|
|时间/问题状态|timeSpan / TimeSpan|string|隐藏核心决策，可在横幅体现|
|解决状态|solvedStatus / SolvedStatus|string 已/中/未或含字文本|只读状态；已→已完成，中→观察中，未→未完成，三个独立判断按旧顺序|
|派工关闭时间|closeDate / CloseDate|yyyy-MM-dd|非空在已派工横幅追加“已关闭派工！”|
|合同ID|contractId / ContractID|string|隐藏写入财务变更日志关联，不是合同号|

### M2 跟踪表单（5键）

|业务名|前端trackForm键→出站|类型/必填/条件|完整选项或规则|
|---|---|---|---|
|问题分类|trackType→trackType|string，必选|未派且非随修：不派工、变更点检时间、已随维修进行、其它；已派或随修：进行中、路途中、到达确认、技术关闭、其它|
|时间|timeInput→timeInput|yyyy-MM-dd|变更点检时间/到达确认/技术关闭时显示且必填；其它类别清空隐藏|
|跟随RefNo|relatedRefNo→refNoInput|string|已随维修进行时显示必选；ServiceTable精确设备ID、RefNo不以TQD开头、号倒序；Schema不支持才回退Dispatch视图LIKE设备|
|解决状态|relatedStatus→refNoStatus|string|技术关闭时必选；显示已完成/观察中/未解决；服务端归一已/中/未|
|跟踪内容|remark→trackRemark|string多行≤300字符|除已随维修进行外必填；随修可空|

切问题分类清时间/母号/解决状态，备注保留；“已随维修进行”即拉跟随工单。ServiceTable与STD_Table写完后**始终**插跟踪履历 `PM_区域派工状况跟踪`。

### M3 履历与计划字段（27键）

|组|准确字段键（每项业务含义）|格式/可见性/来源|
|---|---|---|
|跟踪4键|`trackType`问题分类；`trackTime`跟踪时间；`content`跟踪内容；`operatorName`输入者|全部显示，时间到秒、空--，同RefNo LIKE %号%；旧没有排序，现不新增排序；id技术键不计|
|计划9键|`refNo`点检号；`contractNo`合同号；`receiveDate`计划日；`timeSpan`状态；`worker`工程师；`dispatchDate`派工日；`status`状态；`submitToAreaDate`提交区域日；`questionType`问题分类|卡片显示前6键：号、合同、receiveDate+timeSpan、worker+dispatchDate；后3只normalize未绑定。按同设备保修合同点检StatusView、ReceiveDate倒序；id导航键不计|
|派工14键|`refNo`显示号；`rawRefNo`原始号；`visitPlanId`巡访计划ID；`dispatchType`分类；`typeCode`前三位；`requesterBy`人员；`dispatchDate`派工日；`solvedDate`解决日；`startDate`出发；`endDate`到达；`technicalCloseDate`技术关闭时间；`resultText`结果标签；`description`描述；`solvedStatus`原码|前5用于导航过滤，rawRefNo等不额外显示；其余全显示，日期日/旅途与技术关闭到分，空--；DispatchDetailAllView AppID LIKE %设备%且RefNo非NULL，DispatchDate倒序；描述按旧SQL清空格换行制表并反斜杠换_|

每route业务字段计 **63**=31+5+27（分组内相同名是不同记录实体，不去重）。route额外入参`id`是视图记录标识，不算普通显示字段。M1表单worker/date/hour/memo与detail相同语义不再重复计。

<a id="maintain-write-contract"></a>
## 点检公共动作与落库契约

所有POST前缀 `/api/HomeDashboard/`；请求统一附sessionId：

- `GetBlackboardMaintainDetail{refNo,id}` → `{detail,allowDispatch,dispatchLabel,dispatchButtonVisible,trackTypeOptions}`，权限在detail同级，不能只读detail内部。
- `GetBlackboardMaintainWorkers{}` → list `{login,name,department}`，HR非离职/退休、只含有正式员工的部门，按部门升序；显示“姓名 / 部门”，不擅自按职位限工程师。
- `GetBlackboardMaintainTrackHistory{refNo}`；`GetBlackboardMaintainPlanHistory{refNo,sApparatusId}`；`GetBlackboardMaintainDispatchHistory{refNo,id,sApparatusId}`；均返回list，总数仅派工徽标用法有入口差异。
- **派工保存** `SaveBlackboardMaintainDispatch{refNo,id,contractId,contractNo,sApparatusId,worker,workerLogin,dispatchDate,suggestedManhour,standardWorkhours,memo,producer}`。必须工程师/日期/建议工时非空；确认“确实要保存吗？”，取消“已经取消了保存操作”。服务端重新读详情判权限、派工状态、随修状态，拒TEST。
- 合同状态精确“正常”：Authority含M或AS可派；非正常（含空）：仅含GM/AM或特定login `SPECIAL_ACCOUNT_A/B`。Contains大小写不敏感，保留旧子串继承；不是通用RBAC枚举。
- 派工事务更新ServiceTable.FailureDate/Engineer1/Remarks/BXDJ_区域派工结果=派工/BXDJ_区域派工时间=现在；STD无则插，Requesterby/LoginName/RequestDate/DispatchDate/ApprovedBy/ApproveDate/ServiceType=保修/建议工时/SystemStatus/DispatchCoordinater=PM；FinanceMessageUpdateTable插合同派工变更日志。提交后微信通知失败不回滚。
- **跟踪保存** `SaveBlackboardMaintainTrack{refNo,id,sApparatusId,trackType,timeInput,refNoInput,refNoStatus,trackRemark}`。权限为员工准入，没有额外派工资格检查；服务端确认trackType仍属于当前状态允许集合，拒TEST；有日期要能解析。
- 跟踪副作用穷尽：变更点检时间→ServiceTable.ReceiveDate；到达确认→STD.到达医院时间；技术关闭→STD.技术关闭时间/SolvedStatus已中未及Service.FinishDate；随维修→Service.BranchRefNo/BXDJ_区域派工结果=已随维修进行；不派工→Service.BXDJ_区域派工结果=不派工；进行中/路途中/其它只写履历。到达/技术关闭无STD仍写履历，内容前缀“该点检未派工，无需到达确认或技术关闭！”。

<a id="maintain-ui-rules"></a>
## 点检公共Tab、操作、边界

4Tab：派工dispatch、跟踪track、计划plan（徽标计划数）、派工履历history。派工下含派工处理、合同信息、设备信息；跟踪下含表单和履历；计划卡可原地切同页另一点检单并回派工Tab；履历默认全开5分类：维修TQA/TQC/TQP/TQU/TQX、点检TQD、安装TQI、巡访TQV、其它TQR。全关列表空。

核心动作编号供两个route明确复用（12项）：1四Tab切换；2选择派工人员；3选择派工日期/输入建议工时备注；4确认保存派工；5切问题分类；6选择时间/跟随号/解决状态及填跟踪；7确认保存跟踪；8切换计划卡（同号只回派工Tab）；9五履历多选过滤；10履历TQV跳巡访计划、其余跳报告查看；11返回；12首次记录加载（含人员与三履历并行、失败toast）。无新增跟踪删除、附件、复制、拨号、批量操作；“附件”只在跳出的报告页，不是本页隐藏上传。

初始加载骨架；未查到详情显示空与返回；无专属详情重试按钮。计划/跟踪/派工各空文案。子请求初次silent失败不toast，可能表现为空而非有error区。保存中独立isSavingDispatch/isSavingTrack。日期无min/max，备注300；建议工时仅非空，没严格数字/正数/上限断言；标准工时disabled。状态不是客户端推演完成链。

## Home小黑板点检详情 — `pages/Home/BlackboardPending/Detail/Detail`

### 1. 页面定位与用户目标

Home小黑板中RefNo含TQD的点检专用详情，履行点检派工/跟踪/看同设备计划及派工履历。谁可派工按[点检公共动作与落库契约](#maintain-write-contract)，非派工人员仍可读详情和填跟踪，不能把allowDispatch扩大成整页访问权限。一秒核心用户设备、点检号与派工横幅。

### 2. 入口与出口

BlackboardPending卡片含TQD→本页 `?refNo=<>&id=<>`；两值皆空不加载。计划卡切单在本页loadPageData传新refNo/id；履历TQV→ `/pages/Home/BlackboardPending/VisitPlanDetail/VisitPlanDetail?refNo=&visitPlanId=`，非TQV→ `/pages/Home/BlackboardPending/ReportDetail/ReportDetail?refNo=`默认view。成功保存失效标签 **pending-arrangements**，重载本页全部数据；返回上一层，短栈reLaunch BlackboardPending。

### 3. 信息模块与字段全量表

本route完整63字段定义为[M1/M2/M3点检公共字段契约](#maintain-field-contract)，三个分组分别31/5/27已全部展开；此引用在资料包内，不要求回源码。Home入口人员picker只显示 `workerDisplayOptions[dispatchWorkerIndex]`，如果详情worker不在当前HR候选，显示“请选择”而不是详情原姓名；独立点检入口可回退原姓名，这是实质显示差异。Home模板派工保存只看dispatchButtonVisible，正常后端值已含allowDispatch；初始data.allowDispatch=true是技术初值，读取以后以后端顶层布尔为准。

### 4. 筛选搜索排序与Tab

完整4Tab和5类履历过滤见[点检公共Tab、操作、边界](#maintain-ui-rules)。Home派工履历徽标初始用后端totalCount（回退原list长），筛选后仅换列表，**不重算该total**；全关可能列表空但徽标仍总数。没有搜索框/分页；计划ReceiveDate倒序、派工DispatchDate倒序、跟踪无排序；跟随号非TQD的精确设备Service集合。

### 5. 交互操作清单

采用[公共12项编号操作](#maintain-ui-rules)及[各API完整出站契约](#maintain-write-contract)，本route实际按钮全部在此定义。派工前端只检查_detailLoading/isSavingDispatch和字段，不再显式if allowDispatch（模板隐藏）；跟踪与派工确认期间没有`_confirming*`锁。技术关闭前端把已完成/观察中/未解决转已/中/未再出站。成功失效pending-arrangements。不得把独立点检页更严的换单防护复制为本页现状。

### 6. 状态与边界场景

[公共边界](#maintain-ui-rules)全部适用。Home确认期间可能重复弹保存确认，或计划切单timer存在时继续确认，当前没有独立页的 `_planLoadTimer`拦截与payload深快照；后端状态再查能拒一部分重复派工，但本轮未运行竞态测试。标准工时0保留、PMS空不补数。子请求失效序列已存在，不应称完全没有防串单。

### 7. Web端对照说明

- **已还原**：旧dispatch/MaintainDetail.html:598-714合同/设备/派工横幅与角色分支，:781-945五/四跟踪枚举及条件字段，:945后同设备计划与派工履历；当前公共API落原业务表，不UPDATE视图。
- **平台差异/需确认替代方案**：旧报告弹窗改ReportDetail独立页；计划卡旧跳MaintainDetail?ID，现在原地切单。
- **部分还原**：历史工程师未命中HR候选时，Home显示“请选择”，独立点检详情回退非空原姓名；历史为空仍占位，均不扩大可新选名单。Home派工履历徽标仍是原总数非筛后数；徽标是否改筛后数是另项，不与历史人员回显混同。
- **已核实的契约缺口**：派工备注memo保存映射ServiceTable.Remarks，Attention是旧请求别名；固定DetailSelectSql未取备注列，正常真实详情不回显历史派工备注。标准工时无行保持空、建议工时仅非空，不新增工时数值规则。证据：HomeDashboardMaintainDetailService.cs:8-26、HomeDashboardController.cs:4044-4051；旧待移植/tools/HandlerH.ashx:1376-1382。

## 派工模块点检详情 — `pages/Dispatch/MaintainDetail/MaintainDetail`

### 1. 页面定位与用户目标

点检保养案件查询结果的独立详情，与HomeTQD详情共用后端但独立route与返回刷新协议。员工可读，派工角色按[公共契约](#maintain-write-contract)；核心用户、设备、点检号、合同状态、是否已派/随修。不是维修工单通用流程页。

### 2. 入口与出口

MaintainBrowse→`?refNo=<>&id=<>`（id可能省略）；缺两参只空态。计划卡原地切详情，TQV履历带可选visitPlanId跳巡访，其余ReportDetail默认view。成功保存失效 **maintenance-list**，重载本页；返回上一层，短栈reLaunch `/pages/Dispatch/MaintainBrowse/MaintainBrowse`，不是Home小黑板。

### 3. 信息模块与字段全量表

完整63字段逐项采用[M1/M2/M3公共字段表](#maintain-field-contract)，没有省略详情分组。区别：工程师picker无法匹配候选时回退 `dispatchForm.worker` 原姓名；权限初值false，显示按钮要求 `allowDispatch && dispatchButtonVisible`，后端顶层字段优先。跟踪技术关闭前端直接发显示文本，服务端NormalizeMaintainSolvedStatusForSave仍归一旧码。

### 4. 筛选搜索排序与Tab

[公共四Tab/五类枚举/排序](#maintain-ui-rules)全部适用。此入口每次筛选重算dispatchHistoryTotal=当前可见列表长，首次亦用过滤后list长，故全关徽标0；不使用Home后端totalCount逻辑。无分页、无搜索；计划9键和履历14键的未显示字段仍列在公共表。

### 5. 交互操作清单

完整12项采用[公共编号操作](#maintain-ui-rules)及[全部请求/落库规则](#maintain-write-contract)。独立页额外防误触不增加业务动作：`_detailLoading/_planLoadTimer/isSaving*/_confirming*`互斥；确认前复制form与recordId，确认后复核当前详情序列及权限/按钮；取消给旧取消文案；成功只有序列仍当前才显示/重载。切跟随类别清候选，晚回时还核trackType=已随维修进行。履历过滤用公共list-motion但不改变业务集合。

### 6. 状态与边界场景

完整加载/空/错误/日期/300字符/非空工时规则见[公共边界](#maintain-ui-rules)。本页保存锁覆盖确认，换计划单timer期间不出站，重复按钮不重复确认。后端派工资格和已派/随修阻止均有效；并未查DB确认事务内同一计划跨客户端并发是否有专属排他锁，不能声称并发锁已覆盖所有来源。

### 7. Web端对照说明

- **已还原**：真实旧源仍是待移植dispatch/MaintainDetail.html，非新增业务设计；合同字段、4Tab、所有跟踪类型、母号集合和落库副作用已在本包公共章节保留。
- **新增功能**：独立route按maintenance-list刷新，较Home实现新增确认+换单互斥和筛后徽标，不把这项当旧Web原行为。
- **平台差异/需确认替代方案**：旧ID query映射为refNo/id兼容，报告弹窗改完整报告页；后端TEST卡写保护为平台业务测试机制。
- **无法确认/需拍板**：旧非正常合同提示要求备注派工理由，但当前memo选填未校验，原页也是以提示为主。要强制理由需用户定，不凭“必须”文本自动改变校验。

## 证据和旧模块清单

- 当前前端：Home/BlackboardPending/Detail/Detail.js:255-1180与WXML；Dispatch/MaintainDetail/MaintainDetail.js:268-1186与WXML。两文件只读diff核过，未替换业务源码。
- 当前后端：HomeDashboardController.cs:3776-4226、4311-4640、5625-5720、6411-6468、6910-7055；HomeDashboardMaintainDetailService.cs（完整固定SELECT与Worker/Track规则）。
- 旧Web一级模块 **派工dispatch**：MaintainDetail.html，关联VisitPlanDetail.html；旧实际HandlerU.ashx（TrackSave/GetQueryResult）、HandlerH.ashx（SaveDJRefNo）、Handler.ashx（人员）。不同版本同名handler不互换。
- 2route，字段63/63，操作12/12；未做真机、实际派工、数据库列/视图定义或消息发送验证。
