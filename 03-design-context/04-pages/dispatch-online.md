# 在线受付与案件资料包

基线2026-11-29当前工作区。本文只记业务数据和行为，不采样式、不运行接口、不探数据库。统一POST附sessionId；`requestQuickApplyApi` 与 `withPageAuth` 是身份准入和跨身份写回屏障。旧移动权威源为待移植TQM，非外部webdatabase/TQM。

## 待在线受付 — `pages/Home/OnlineSupportList/OnlineSupportList`

### 1. 页面定位与用户目标

员工从待办进入待处理在线受付清单，找CCNo并进入处理。当前没有M/AS/本人列表范围过滤，只员工准入和 `CallCenter_OnlineSupportReceiptView` 自身集合；受付日期>=2026-01-01。旧audit/OnlineSupport.html区域过滤块被注释，不能把报告中角色概括当现行权限。一秒核心为客户、设备、CCNo、受付日期、区域。

### 2. 入口与出口

Home“待在线受付”待办或审核确认“在线受付”进入；无业务query。卡片 `/pages/Home/OnlineSupportList/Detail/Detail?ccNo=<编码ID>`。详情保存会遍历栈中同route标 `_onlineSupportNeedsRefresh=true`；本页onShow消费后重载。返回上一层，短栈reLaunch Home。

### 3. 信息模块与字段全量表

|业务名|API键→前端|格式/单位|层级、读写|来源、null和长文本|
|---|---|---|---|---|
|受付号|`CCNo/ccNo`→ccNo/id|string|核心只读、导航键|视图CCNo；显示空为--，id缺号用online-N技术兜底（不能视为有效业务号）|
|客户|`CustomerName/customerName`→customerName|string|核心只读|空--|
|设备|`ApparatusModel/apparatusModel`→apparatusModel|string|核心只读|空--|
|受付时间|`AcceptDateText/acceptDateText`→acceptDateText|日期文本|核心只读|Controller ResolveDateText；不编辑|
|区域|`Area/area`→areaText|string|次只读|空--|

业务字段 **5**。总数totalCount=完整查询COUNT，不是首页人数或仅当前页数。

### 4. 筛选搜索排序与Tab

无筛选、keyword、Tab、排序控件。进页即查 `/api/HomeDashboard/GetOnlineSupportReceiptList{pageNo,pageSize}`，前端每页100，后端NormalizePaging最大100，回传pageSize参与后续翻页。日期>=2026-01-01；按受付时间DESC、CCNo DESC；视图是否排除已受付由视图定义负责，未探DB不臆测内层SQL。

### 5. 交互操作清单

1. 进页自动加载。2. 点卡进入ccNo详情（导航失败toast）。3. 下拉刷新第一页。4. 触底加载下一页。5. 首屏/底部错误重试。6. 返回。**6项**；无新增、复制、拨号、附件、批量。

### 6. 状态与边界场景

首次骨架，成功空“暂无待在线受付案件/请稍后下拉重新加载”；失败“加载失败/请重试刷新”可点重试；追加错误保留已有卡片，list-load-state；无更多结束。身份错误统一登录，普通错误主要内联状态，不额外泛toast；卸载dispose分页。无可编辑日期/金额/数量，数量只是条数。

### 7. Web端对照说明

**已还原**：旧audit/OnlineSupport.html卡片客户/设备/CCNo/日期与实际全国范围，现Controller:394-502同源视图；**新增功能**：当前卡片额外显示区域，旧SELECT和旧卡片都没有Area，不说旧区域字段已还原；**部分还原**：旧日期粒度受付时间严格>2026-01-01，当前>=2026-01-01，额外包含截止当天；**平台差异/需确认替代方案**：旧全量改分页、旧ID query改ccNo；**无法确认**：真实待办视图过滤及首页计数边界未查DB；不能把列表总数与Home统计强行等同。旧一级模块**审核audit/在线受付**，实际HandlerU查询；本页面没有经理独占。

## 在线受付详情 — `pages/Home/OnlineSupportList/Detail/Detail`

### 1. 页面定位与用户目标

按CCNo读取受付、填写在线专家处理、查看同设备在线与派工履历。保存条件是详情未有DispatchDate；获取默认值另须Authority含M/AS（Controller覆盖Service默认true）。保存本身无M/TP专属角色门槛，不能把“在线专家”文案编成准入角色。核心为客户设备、CCNo、故障与处理结果；已派工显示横幅并隐藏保存动作。

### 2. 入口与出口

来自待在线受付、在线案件查询、同设备在线履历。必须 `ccNo`，decodeRouteValue解码；缺参数只显示空态。在线履历点击切**当前页**ccNo并回受付信息Tab，不增栈；派工履历TQV跳 `/pages/Home/BlackboardPending/VisitPlanDetail/VisitPlanDetail?refNo=&visitPlanId=`（有id才带），其他跳 `/pages/Home/BlackboardPending/ReportDetail/ReportDetail?refNo=&mode=view`。

保存成功500ms返回 `delta=min(2,栈长-1)`（旧history.go(-2)）；单页栈reLaunch待在线列表。保存前标栈内待在线列表刷新；从OnlineSupportBrowse入口保存没有给该route刷新标。普通返回delta1，短栈回待在线列表。从巡访计划详情返回本页时onShow只同步导航，不自动重载在线或派工履历。

### 3. 信息模块与字段全量表

<a id="online-detail-fields"></a>
#### 受付/设备详情（29键，按当前normalizeDetail保留的业务键；原始raw别名不另算）

全部只读，空--；设备信息`detailRows`过滤掉空字段，不留空行；有换行标multiline。键名明确如下。

|业务名|detail键|格式、来源|层级/显示条件|
|---|---|---|---|
|CCNo|ccNo|string，路由补入|核心头部|
|RefNo|refNo|string，详情视图/服务行|核心头部/已派工横幅|
|母号|oriRefNo|string，OriRefNo|次，非空详情行|
|用户|customerName|string CustomerName/CusName|核心标题|
|设备|apparatusModel|string ApparatusModel/Model|核心副标题|
|设备ID|apparatusId|string SApparatusID|隐藏履历关联，不显示详情行|
|姓名|name|string|隐藏提交，Service目前未赋值时是--，出站会转空|
|区域|area|string Area|次非空行，提交areaRaw原值|
|省份|region|string Region|次非空行，提交regionRaw原值|
|城市|city|string City|次非空行|
|BU|bu|string BU|次非空行|
|厂家|producer|string Producer|次非空行|
|厂家分类|producerCategory|string；兼容映射account_fzarea/ProducerCategory|当前DetailSql未SELECT这两个键，正常真实详情为空且该行被过滤；映射名不证明生产列存在、业务含义或值域，不用厂家/厂家编号替代|
|厂家编号|producerNo|string ModelSeries/SeriesNo|次非空行|
|维修类型|serviceType|string 保修类型|次非空行，不是派工状态|
|报修来源|repairSource|string 报修工程师|次非空行|
|SWO|swo|string SWO|次非空行|
|派单日期|swoDate|yyyy-MM-dd 派单日期1|次非空行，不能用内部DispatchDate替代|
|受付时间|receiveTime|日期文本 受付时间1|次非空行|
|受付人|receivePerson|string 受付人|次非空行|
|受付专家|receiveExpert|string 受付专家|次非空行|
|报修工程师|reporterEngineer|string 报修工程师|次非空行，与来源同源显示但独立标签|
|负责人|personInCharge|string PersonInCharge|次非空行|
|业务员|salesName|string PersonInChargeSales|次非空行|
|联系人|contactName|string|次非空行，无拨打能力|
|联系人职务|contactDuty|string|次非空行|
|联系电话|contactPhone|string|次非空行|
|备注|remarks|string；CallCenter_OnlineSupportDetailView.备注清洗后别名remarks|次非空行；与表单读取同一详情值，任何保存结果分支均不写备注|
|解决状态|solvedStatus|string 处理结果/SolvedStatus|只读状态，非独立详情行|

另 `dispatchDate`（日期、只读门控）和`dispatchedText`（已派工：号---日期）为2个业务衍生字段，合计主详情 **31键**。

#### 在线处理表单（13键）

|业务名|acceptForm键|类型/单位|编辑/必填/条件|枚举/来源|
|---|---|---|---|---|
|故障级别|faultClass|A/B/C/D string|必选|A停机，B影响某些功能，C不影响使用小故障，D设备正常，空请选择|
|故障发生日|faultDate|yyyy-MM-dd|必填|date picker无min/max|
|故障大类|faultTypeBig|string|必填|型号故障表distinct，空则BU回退；无任何大类时自由输入不限长|
|故障小类|faultTypeSmall|string|必填|按大类+型号，空则BU回退；无picker时自由输入|
|故障描述|faultDescribe|string多行不限长|必填|textarea maxlength=-1；读取旧SQL去空格/换行/制表，反斜杠变_|
|专家建议|expertAdvice|string多行不限长|必填|同清洗规则|
|案件属性|caseProperties|string|必选，默认一般案件|一般案件/重要客户/疑难案件|
|故障性质|faultProperties|string|必选|新故障/老故障|
|残件母号|faultOriRefNo|string|老故障时显示且必选|残件派工_FindRefNoFromSApparatusID精确设备|
|标准工时|standardWorkhours|string小时|只读、不强制|仅型号+大/小类标准维修时间，查询有行才覆盖，不能BU回退或无行补0|
|专家工时|expertWorkhours|string小时|必填|自由文本input，前端无数值/非负上限约束|
|处理结果|result|string|必选|提交区域处理、在线已解决、购买部品、在线确认中、用户要求点检、已受付|
|备注|remarks|string多行不限长|可编辑选填|读取详情备注，DTO接收但BuildSaveCommands所有结果分支均不写备注；**提交成功不保存本次备注输入**，重新读取仍取原存储值|

#### 履历子卡（在线6键、派工14键）

- 在线：`id`技术键不计；`ccNo,refNo,solvedStatus,receiveTime,workerName,resultText`，全显示：CCNo----RefNo；在线专家+受付时间；区域派工+解决状态。按同设备精确匹配、受付时间倒序。
- 派工：`refNo,rawRefNo,visitPlanId,typeCode,dispatchType,requesterBy,dispatchDate,solvedDate,startDate,endDate,technicalCloseDate,resultText,description,solvedStatus`，前5中raw/id/type为导航过滤键，其余显示。时间=派工/解决，旅途=出发~到达，结果=已解决/观察中/未解决/未知+技术关闭日，描述保留旧清洗后值。

本route字段合计 **64**=31+13+6+14；技术权限canSave/canUseDefaultValues不是普通业务字段，作为门控明确记录。

### 4. 筛选搜索排序与Tab

三Tab：受付信息detail、在线履历online（总数徽标）、派工履历dispatch（当前筛选数徽标）。派工5多选默认全开：维修TQA/TQC/TQP/TQU/TQX、点检TQD、安装TQI、巡访TQV、其他TQR；服务端按号码包含分别执行，可一个异常号产生多类别卡，前端按dispatchType过滤。全关显示暂无记录，badge0。履历非分页。

大类变化清小类再查；小类变化请求标准工时；当前已有值不在候选时加回，避免旧值丢失。老故障切新故障仅隐藏母号不清值，保存仍传。日期、列表没有用户排序。

### 5. 交互操作清单

1. 三Tab切换。2. 故障级别/属性/性质/结果选择。3. 大类联动小类。4. 小类联动工时。5. 老故障母号选择。6. 获取默认值（M/AS且canSave）：B、今天、OTHERS/OTHERS（仅picker模式）、两段“受付人员代为提交，请区域尽快安排工程师与医院联系！”、一般案件、新故障、提交区域处理；**保留工时/备注/母号**。7. 保存（核心）：13表单除标准工时/备注外必填，老故障母号条件必填；确认“确实要保存吗？”，保存/取消；取消“已经取消了保存操作”；锁覆盖确认、保存、完成后返回，session/ccNo验证防串单。8. 点击在线履历原地换CCNo，当前号不动作。9. 派工履历5过滤。10. 点履历跳巡访或只读报告。11. 返回。**11项**；没有附件上传、拨号、复制、批量。

SaveOnlineSupportDetail出站：`ccNo,area,region,name,customerName,apparatusModel,serviceType` 加13处理表单。后端事务：始终更新OnlineSupport_ServiceTable的结果、受付开始/结束=服务器now、受付人=身份姓名；result为“已受付”或“用户要求点检”**不更新故障/工时等10字段**，其他结果更新；所有结果分支均不写remarks，13键出站不等于13键全部落库。老故障另改CallCenterReceiptTable报修工程师=残件受付、OriRefNo。所有结果均写SendMessageTable，按省份串contains匹配南北固定账号，msg仍称区域经理和区域派工经理。不是发完消息后才能保存。

### 6. 状态与边界场景

详情加载骨架；不存在/失败落未查到详情+返回（缺专属retry按钮）；履历各空“暂无记录”。派工日期非空隐藏两保存按钮，但form控件仍可编辑，服务器Save接口本身未重新锁查DispatchDate状态，不能称完全只读保护。TEST标识拒绝。表单无日期上下限；工时只非空，服务端必填校验同级，未做decimal边界。

鉴权过期统一处理；确认中换身份/ccNo会放弃；错误保留草稿，完成后_saveCompleted避免重复。当前loadPageData无专属详情请求序列，快速在线履历换单的异步最终状态需要运行验证，不能用旧报告声称已彻底竞态安全。

### 7. Web端对照说明

- **已还原**：旧dispatch/OnlineSupportDetail.html字段、3Tab、5分类履历、M/AS默认值门槛、已派工隐藏保存、两特殊结果只更新受付结果，现Service/Controller分层保留。
- **已还原**：旧默认覆盖集合不含工时备注母号，当前useDefaultValues精确合并；标准工时只按型号，老故障母号关联保留。
- **部分还原/需确认**：旧派工后输入仍可改只是无保存入口；当前也如此且API未二次状态拒绝。是否应加服务端状态保护属产品/行为决定，不擅改。
- **已核实的契约缺口**：在线备注从详情视图备注列读取，可改、可传参，但保存命令所有分支均不写；提交成功不保存本次备注。厂家分类映射account_fzarea/ProducerCategory，但固定DetailSql两键均未取，正常真实详情为空并过滤该行；旧移动页只有节点，回调未填、旧handler也未取该值，不能改用Producer或ModelSeries替代。
- **外部验证边界**：厂家分类真实列是否存在、视图派生含义归V-02，实际值域归V-03，不要求用户猜SQL列。证据：HomeDashboardOnlineSupportDetailService.Sql.cs:6、HomeDashboardOnlineSupportDetailService.cs:84-116,176-178,202-219；旧待移植/TQM/dispatch/OnlineSupportDetail.html:277-278,579-672、待移植/tools/HandlerU.ashx:751-756。
- **平台差异/需确认替代方案**：旧履历报告弹窗改独立ReportDetail只读route，保留附件读取；保存history.go(-2)改安全delta最多2。
- 证据：当前 Detail.js:99-341,465-761，WXML:80-277；HomeDashboardController.cs:506-654，HomeDashboardOnlineSupportDetailService.cs:19-115,131-255，`.Sql.cs`；旧页:492-527,579-923,945-1240与待移植HandlerU。

## 在线案件查询 — `pages/Dispatch/OnlineSupportBrowse/OnlineSupportBrowse`

### 1. 页面定位与用户目标

员工全国检索在线支持案件，不同于待在线受付清单：源 `SearchOnlineSupportView`，默认只CCNo非空，不按区域/本人限制。一秒核心客户设备、CCNo/RefNo、在线专家时间、区域处理和解决状态。可从已处理历史进入同一受付详情，保存能力由详情DispatchDate决定。

### 2. 入口与出口

Home派工管理“在线案件”；卡片 `/pages/Home/OnlineSupportList/Detail/Detail?ccNo=`，id是CCNo；返回短栈Home。onShow只同步导航，没有返回自动刷新协议；详情保存只标待在线列表，此查询页可能保留旧结果，需手动下拉。内部筛选无route。

### 3. 信息模块与字段全量表

|业务名|源键→显示键|格式/层级|读写/空值|
|---|---|---|---|
|客户|CustomerName→customerName|string核心|只读，空--|
|设备|ApparatusModel→apparatusModel|string核心|只读，空--|
|CCNo|CCNo→ccNo/id|string核心导航|只读，空--；优先ccNo作为id|
|RefNo|RefNo→refNo|string核心|只读，空--|
|解决状态|SolvedStatus→solvedStatus|string核心|只读原文，非固定码，空--|
|专家|姓名/WorkerName→workerText第一段|string核心|与时间 / 拼|
|受付时间|受付时间/ReceiveTime→workerText第二段|yyyy-MM-dd HH:mm:ss|与专家合并空段去除|
|区域派工|区域派工/处理结果→resultText第一段|string核心|与SolvedStatus合成结果文本|

字段 **8**；只读，长字段不主动截断。后端映射 `姓名`,`受付时间`,`区域派工` 是真实中文属性，不能按英语猜字段。

### 4. 筛选搜索排序与Tab

13筛选键：keyword、area、region、bu、producer、customerName、ccNo、refNo、apparatusModel、worker、result、dateFrom、dateTo。默认全空/All；与点检不同，keyword与结构**同时AND**。keyword OR9列CCNo/RefNo/Area/Region/BU/Producer/CustomerName/姓名/ApparatusModel；地域、编号、客户、型号、人均LIKE；结果未处理→处理结果NULL或trim空，其他5固定值购买部品/提交区域处理/用户要求点检/在线确认中/在线已解决→LIKE。日期受付时间>=起日且<止日次日，无效忽略。

四项area/region/bu/producer联动后台distinct，其余型号/worker亦随范围刷新；不在新候选的已选项清空。列表按受付时间DESC、CCNo DESC，50/页最大50。无Tab。初进自动搜索抽屉，初次取消后全量查。

### 5. 交互操作清单

1. 自动/手工打开筛选。2. 关闭（遮罩/关闭/下拉/系统返回），回滚已应用表单，初次关闭触发默认。3. 重置条件仅草稿。4. 选择四联动项。5. 设备/专家/结果选择。6. 输入keyword、客户、两编号、两日期。7. 查询/键盘确认，同一组合载荷 `/api/Dispatch/GetOnlineSupportList{keyword,pageNo,pageSize,filters:{其余12键}}`。8. 点卡进详情。9. 新增按钮只toast“新建在线案件功能尚未开放”，**没有写API**。10. 下拉重载。11. 触底/失败重试。12. 返回。**12项**。

### 6. 状态与边界场景

首次骨架，空“暂无在线案件/可以调整搜索条件后重新查询”，错误重试，分页失败保留旧卡；>100提示“查询到记录数超100个，为更好浏览，请选择合适条件查询！”。无金额/可编辑数量边界；日期无min/max。登录失效统一auth。关闭筛选会恢复已应用草稿；新查询先撤旧>100提示，成功新计数再显示。

### 7. Web端对照说明

**已还原**：旧OnlineSupportBrowse实际空权限、9列keyword、12结构条件、6结果选项、卡片8源字段，源视图保持；**部分还原**：旧顶栏关键词与高级互斥，现AND组合；旧严格>起/<止改闭日区间；旧未处理只IS NULL，当前同时含空串/空格；**未还原/需确认**：当前“新增”仅占位；旧页面:103 Add真实相对链接为`MaintenanceApply.html`，在待移植/TQM范围未找到该目标文件（不是可证明的有效维修受付入口），需确认旧运行服务器是否另有该页或应映射已实现DispatchApply，不把损坏旧链接当成可用能力；**平台差异**：旧一次全量和alert改50分页及常驻提醒。证据当前OnlineSupportBrowse.js:81-132,308-332,536-589,724-866,934-963，Service:138-285；旧HTML:291-298,427-497,610-676。

## 源、依赖及计数

3route；字段分别5/64/8，编号操作6/11/12。旧Web一级模块：**审核audit**（OnlineSupport.html）与**派工dispatch**（OnlineSupportBrowse.html、OnlineSupportDetail.html）。后端依赖视图CallCenter_OnlineSupportReceiptView、CallCenter_OnlineSupportDetailView、SearchOnlineSupportView、DispatchDetailAllView，表OnlineSupport_ServiceTable、CallCenterReceiptTable、故障分类及标准工时表、残件派工_FindRefNoFromSApparatusID、CustomerVisitTable、SendMessageTable。未确认视图定义、生产数据、消息消费者或微信运行。
