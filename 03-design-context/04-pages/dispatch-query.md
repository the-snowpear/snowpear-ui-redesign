# 派工查询与点检查询资料包

基线：2026-11-29 当前工作区。未采样式、未连接DB、未运行提交。旧移动页使用 `待移植/TQM/dispatch/` 及页面实际 `/tools/` 待移植同版本 handler。以下字段以API业务键计，合成展示键另外说明。

## 本人未关闭派工/派工查询 — `pages/Dispatch/DispatchBrowse/DispatchBrowse`

### 1. 页面定位与用户目标

员工默认查看本人未关闭派工，也可进入查询模式搜索其允许范围内派工。标题始终“本人未关闭派工”，查询后结果标题变“派工查询结果”。一秒核心是申请/出差人、单号、客户设备、派工与解决时间、描述；不能从标题推断查询模式仅本人。

默认模式 `RequesterBy LIKE %姓名% AND DsipatchStatus='0'`；搜索模式 Authority大小写敏感含M→全国，否则含AS→负责区域，否则 RequesterBy/PersonInChargeSales/PersonInChargeSales08/09 四列任一LIKE本人。经理/文员的“角色含义”只是代码范围，不编使用占比。

### 2. 入口与出口

Home派工查询、Home本人未关闭计数进入，无业务query；新增跳 `/pages/Apply/DispatchApply/DispatchApply`；卡片以原RefNo1编码跳 `/pages/Home/DispatchDetail/DispatchDetail?refNo=`。onShow在已加载且空闲时按原mode/filters静默重查第一页并恢复滚动（用户自行移动超过20px放弃恢复）；返回先关筛选，随后navigateBack，无短栈Home兜底。日志 `/api/Document/SaveUsedlog` 失败静默。

### 3. 信息模块与字段全量表

|业务名|API键→前端键|类型/格式/单位|层级/可编辑/必填|来源、空长文本|
|---|---|---|---|---|
|标识|`id`→`id`|string|隐只读|RefNo表达式，无业务id另生成|
|派工号|`refNo1`→`RefNo1`|string|核心只读、导航必需|DispatchDetailAllView.RefNo trim；无值点击报请求失败|
|出差人/申请人|`requesterBy`→`RequesterBy`|string|核心只读|RequesterBy；空显示空，不自动--|
|用户|`cusName`→`CusName`|string|核心只读|CusName|
|设备|`model`→`Model`|string|核心只读|Model|
|派工时间|`dispatchDate1`→`DispatchDate1`|日期文本|核心只读|DispatchDate；和解决日以中文逗号组成_timeText|
|解决时间|`solvedDate1`→`SolvedDate1`|日期文本|核心只读|SolvedDate；派工空时只显示解决时间|
|描述|`description1`→`Description1`|string长文本|核心只读|Description清旧空白/转义规则，长文本保留，不读CSS推断截断|
|解决状态|`solvedStatus`→`SolvedStatus`|string|隐，未绑显示|不是本页独立状态标签|
|派工关闭码|`dsipatchStatus`→`DsipatchStatus`|0/1 string|隐|保留旧拼写Dsipatch；0未关闭1已关闭|
|区域|`area`→`Area`|string|隐|未在卡片显示|
|省份|`region`→`Region`|string|隐|未显示|
|BU|`bu`→`BU`|string|隐|未显示|
|厂家|`producer`→`Producer`|string|隐|未显示|
|费用状态|`feeStatus`→`FeeStatus`|string|隐|FEI含未→未提交、含有→有收费、含无→无收费，否则原值|
|计划状态|后端`planStatus`|string|返回未消费|取消/结束/进行中/空；旧SQL未选该列，当前前端明确不保留旧无效状态配色|
|结果|后端`result`|string|返回未消费|结果/Result|
|技术关闭时间|后端`technicalClosedTime`|string|返回未消费|与派工关闭日期不同|

字段 **18**（本页可见7个源键，不计id；15个筛选另列）。显示非空字符串trim，无统一缺省符；无编辑表单。

### 4. 筛选搜索排序与Tab

筛选全量**15键**：`keyword,area,region,bu,producer,refNo,worker,customerName,model,closeStatus,feeStatus,dateFrom,dateTo,closeDateFrom,closeDateTo`，四个日期键分别独立。默认均All或空，**默认查询不是把这些All发search，而是mode=default**。

- 区域/省份/BU/厂家/出差人：选择。区域首取AreaIndexTable按IndexNo，否则全视图；其他distinct服从搜索范围和四选项联动（目标列自身不参与过滤）。前端非All选中项保留原候选列表，只在该项All时更新其下拉；人员列表HR正式员工部门内非离职/退休，NULL在职不入选，显示“姓名（部门）”，出站worker只姓名。
- 单号、用户、型号、worker及地域项均LIKE包含。keyword同时匹配12列：RefNo、CusName、Model、DispatchDate、SolvedDate、Description、Producer、RequesterBy、AppID、StreetApt、District、City；当前是完整长文本，不按疑似单号缩范围。
- closeStatus=All/已关闭/未关闭→DsipatchStatus不限制/1/0；feeStatus=All/有收费/无收费/已提交/未提交→FEI不限制/含有/含无/(有或无)/含未。
- UI“派工日期”实际过滤RequestDate，列不存在才回退DispatchDate；“关闭日期”过滤SolvedDate（不是CloseDate）。dateFrom>=起日，dateTo<次日；无效日期静默不加条件，无前端倒置校验。
- 后端COUNT与列表相同where，DispatchDate DESC、RefNo DESC；每页20最大50，公共pagination触底、错误重试、快照。无Tab。

### 5. 交互操作清单

1. 新增维修受付（跨页）。2. 打开/关闭筛选（遮罩、关闭、下拉、系统返回）。3. 四项联动选择（area/region/bu/producer）。4. 出差人/关闭/费用选择。5. 清空单号/用户/型号。6. 关键词键盘确认或底部查询→mode search与全15条件同发；加载mask“查询中...”，互斥 `isFilterSubmitting/isRefreshingList`，失败保留抽屉，成功关闭toast“已应用搜索条件”。7. 默认查询→恢复初始快照、mode default本人未关闭；失败不关闭。8. 卡片进入工单流程。9. 触底加载。10. 首次/追加失败重试。11. 页面返回（筛选优先）。**11项**，无批量、附件、复制、拨号、导出。

### 6. 状态与边界场景

首次骨架；空“暂无派工记录/当前筛选条件下没有匹配的派工单”，可默认查询；首次错误“加载派工列表失败/请检查网络后重试”，重试；追加错误保留数据；无更多显示底部文案。总数>100常驻提示“查询到记录数超100个，为便于查看，请选择合适条件查询！”。默认请求15秒、search45秒；SQL命令30秒；timeout提示收窄。身份失败统一auth.handleUnauthorized，缺服务地址/HTML/非对象分别报错。已关闭/取消不在客户端删行，只由模式与筛选决定。

### 7. Web端对照说明

- **已还原**：旧DispatchBrowse.html:293-317本人默认/搜索范围三分支；旧HandlerU.GetDispatchList12列keyword；现Controller:1165-1456。旧卡片申请人/号/客户/型号/日期/描述已全保留。
- **平台差异/需确认替代方案**：旧一次全结果+>100alert，现分页+常驻提醒；旧浏览器返回重载，现onShow静默刷新。
- **部分还原**：旧顶栏keyword单独查询，当前与结构化筛选同发AND；旧严格日期>起/<止，现明确闭日区间（Controller注释称既有用户确认，但本轮未重获确认，不擅改）。需要确认是否接受组合搜索/日期既定差异。
- **无法确认**：字段动态候选依部署schema决定，未连接TQ确认底层视图定义/线上权限；不把已读DTO当数据库验证。

## 点检保养案件 — `pages/Dispatch/MaintainBrowse/MaintainBrowse`

### 1. 页面定位与用户目标

员工查询保修合同点检计划，识别计划时间与案件状态、合同状态、是否派工并进详情。当前Controller.BuildLegacyMaintainBrowseScope固定全国查询，不继承派工查询的M/AS/本人范围；与旧页生效 `strAuthority=''` 对齐。一秒核心为RefNo、客户设备、TimeSpan、计划日、派工人日。

### 2. 入口与出口

Home派工“点检项目”；无query；卡片跳 `/pages/Dispatch/MaintainDetail/MaintainDetail?refNo=<>&id=<>`（id与号相同不传id）。返回navigateBack，短栈reLaunch Home。详情成功使 `maintenance-list` 标签失效，本页onShow消费Legacy刷新并在标签变化时按原query静默重查。日志SaveUsedlog静默。

### 3. 信息模块与字段全量表

|业务名|API键→前端键|类型/单位|层级、编辑|来源/空处理|
|---|---|---|---|---|
|标识|`id`→id|string|隐只读|后端使用RefNo为id，不是视图ID|
|点检号|`refNo`→refNo|string|核心只读|保修合同点检StatusView.RefNo，空--|
|合同号|`contractNo`→contractNo|string|核心只读|ContractNo，空--|
|用户|`customerName`|string|核心只读|CustomerName，空--|
|设备|`apparatusModel`|string|核心只读|ApparatusModel/Model|
|案件时间状态|`timeSpan`|string|核心只读|TimeSpan；不急/已超期/已派工/不派工/应该提交/必须提交/不能提交以及视图其他原值|
|派工工程师|`dispatchEngineer`|string|核心只读|派工工程师优先，工程师回退，与dispatchDate1合成dispatchText|
|计划日|`receiveDate1`→receiveDate|yyyy-MM-dd|核心只读|ReceiveDate|
|状态|`status`|string|返回未消费|不是卡片TimeSpan|
|提交区域日|`bxdjSubmitToAreaDate1`|yyyy-MM-dd|返回未消费|BXDJSubmitToAreaDate|
|派工日|`dispatchDate1`|yyyy-MM-dd|核心只读|派工时间/DispatchDate；人日皆空为暂未派工|
|问题分类|`issueCategory`|string|返回未消费|问题分类|
|合同状态|`contractStatus`|string|核心只读|正常与否及已派工识别；空--|
|设备ID|`sApparatusID`|string|返回未消费|SApparatusID；基础WHERE非空|
|区域|`area`|string|次只读|与省份合成areaRegionText|
|省份|`region`|string|次只读|与区域拼areaRegionText，空段去除|
|BU|`bu`|string|次只读|与厂家合成producerBuText|
|厂家|`producer`|string|次只读|与BU拼producerBuText，空段去除|

字段 **18**；空显示--，合并源字段去空再拼 /，不读CSS推断长文本省略。前端`buildListCard`没有保留Status/IssueCategory/设备ID/提交区域日，它们虽在API中但不会被本页下游复用。

### 4. 筛选搜索排序与Tab

- 进入先自动打开条件抽屉，尚未查询时显示骨架；初次取消抽屉才默认全量查询。每页50，最大50；ReceiveDate DESC、RefNo DESC。
- keyword独立入口，非空必填，仅OR匹配13列：ContractNo、RefNo、Area、Region、BU、Producer、CustomerName、派工工程师、工程师、ApparatusModel、TimeSpan、问题分类、City。点关键词搜索清结构filters；底部开始查询清keyword。
- 12结构键：area/region/bu/producer/contractNo/refNo/customerName/apparatusModel/worker/result/applyDateFrom/applyDateTo。全部选填，前10LIKE包含；result映射TimeSpan，固定All、不急、已超期、已派工、不派工、应该提交、必须提交、不能提交；日期ReceiveDate>=起日且<止日次日。
- 四地域/BU/厂家刷新候选，型号distinct也随联动；worker取HR在含正式员工的部门里非离职/退休的姓名升序。无Tab，无列表新增按钮。

### 5. 交互操作清单

1. 打开筛选（自动/搜索图标）。2. 关闭（遮罩/关闭/下拉/系统返回）并恢复已应用结构表单，初次关闭默认查。3. 独立keyword搜索/键盘确认，空词“请输入关键字查询！”。4. 选择四联动项。5. 选择设备/工程师/状态。6. 重置条件只清草稿并加载候选，不立即查。7. 结构查询，成功提示“已应用搜索条件”，关键词成功“已按关键字检索”。8. 点卡进独立点检详情。9. 触底追加。10. 首屏/追加失败重试。11. 返回。**11项**，无写、附件、复制、拨号、批量。

### 6. 状态与边界场景

首屏/追加loading、空数据与筛选空用同“暂无点检保养案件/可以调整搜索条件后重新查询”；失败有重试；总数>100提示“查询到记录数超100个，为便于查看，请选择合适条件查询！”。鉴权错误统一跳登录。日期无min/max和倒置检查；无效日期后端静默忽略。没有金额/可编辑数量。TimeSpan来自视图，不自行重算逾期天数；合同状态“正常”不是本页派工资格裁决，详情服务器另判。

### 7. Web端对照说明

- **已还原**：旧MaintainBrowse.html:297空权限、关键词独立13列、结构12筛选与卡片字段；当前读取同保修合同点检StatusView并保留两种互斥入口。
- **部分还原**：旧高级ReceiveDate严格>起/<止，当前闭日边界>=起/<次日；同款线上既定差异需确认，不擅自抹掉。旧Worker按部门分组，现仅姓名数组，无部门标签，重名人员无法在此区分。
- **平台差异/需确认替代方案**：旧全量+100alert改50分页+常驻提醒；旧浏览器 ID参数改refNo/id，后端支持两种。
- **无法确认**：TimeSpan视图计算、PMS计划生成与真DB权限尚未执行；本页没独立创建点检入口，不能自行增加。

## 关联资料与证据

点检详情独立route的完整字段/跟踪/派工规则见包内 `dispatch-maintenance.md`，不是用该引用替代本页字段。当前文件证据：DispatchBrowse.js:164-192,447-474,936-990,1245-1287及WXML；MaintainBrowse.js:95-141,307-337,615-969,1038-1063及WXML；DispatchController.cs:813-1096,1165-1456；DispatchMaintainBrowseService.cs。旧一级模块：**派工dispatch**，HTML `DispatchBrowse.html`、`MaintainBrowse.html`，handlers `HandlerU.ashx`、`Handler.ashx`。

## 派工组完整交付映射与实际旧源库存

字段计数是每route文档业务表按明确口径展开的键数（可见、隐藏、未消费契约均注明），不是UI控件数；不同实体同名字段分别计，过滤字段在第4节另列；编号操作数是有完整触发/分支/API说明的操作组，不把每个input事件膨胀成操作。PC未实现能力另编号PC-W1至PC-W14，不充作当前能力计数。

|完整注册route|本资料包文件|业务字段|操作|
|---|---|---|---|
|pages/Apply/DispatchApply/DispatchApply|dispatch-acceptance.md|17|7|
|pages/Apply/NoServiceApply/NoServiceApply|dispatch-acceptance.md|14|10|
|pages/Home/BlackboardPending/BlackboardPending|dispatch-blackboard.md|28|24|
|pages/Home/BlackboardPending/Detail/Detail|dispatch-maintenance.md|63|12|
|pages/Home/BlackboardPending/VisitPlanDetail/VisitPlanDetail|dispatch-visit-plan.md|125|43|
|pages/Home/BlackboardPending/ReportDetail/ReportDetail|dispatch-report.md|22|13|
|pages/Home/OnlineSupportList/OnlineSupportList|dispatch-online.md|5|6|
|pages/Home/OnlineSupportList/Detail/Detail|dispatch-online.md|64|11|
|pages/Home/TravelList/TravelList|dispatch-realtime.md|11|7|
|pages/Home/NoArrivalDispatch/NoArrivalDispatch|dispatch-realtime.md|10|7|
|pages/Home/NoFinishDispatch/NoFinishDispatch|dispatch-realtime.md|8|7|
|pages/Home/DispatchDetail/DispatchDetail|dispatch-workflow.md|149|38|
|pages/Dispatch/DispatchBrowse/DispatchBrowse|dispatch-query.md|18|11|
|pages/Dispatch/MaintainBrowse/MaintainBrowse|dispatch-query.md|18|11|
|pages/Dispatch/MaintainDetail/MaintainDetail|dispatch-maintenance.md|63|12|
|pages/Dispatch/OnlineSupportBrowse/OnlineSupportBrowse|dispatch-online.md|8|12|
|pages/Dispatch/DispatchScoreBrowse/DispatchScoreBrowse|dispatch-score.md|83|18|
|pages/Dispatch/ShuKunSWOBrowse/ShuKunSWOBrowse|shukun-swo.md|37|15|

**18route、11文件**。实际目录统一为 `D:/Project/Senparc.Weixin.Sample.WxOpen/design-context/04-pages/`。所有route以独立标题及完整七节存在，不是只在此映射表被提及；Home本体、报销两页、ManagerDispatch及部品独立页不归本包。

### 实际读取旧移动HTML（18个去重）

全部以下路径相对 `D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/`；部分是Grep定位后按业务段读取，不宣称每个样式/第三方脚本已读。

- **受付申请 apply**：`apply/DispatchApply.html`、`apply/NoServiceApply.html`。
- **Home home**：`home/BlackBoardBrowse.html`、`home/RealtimeEngneer.html`、`home/RealtimeBusiness.html`。
- **审核 audit**：`audit/OnlineSupport.html`。
- **派工 dispatch**：`dispatch/BlackBoardBrowse.html`、`dispatch/DispatchBrowse.html`、`dispatch/DispatchDetail.html`、`dispatch/MaintainBrowse.html`、`dispatch/MaintainDetail.html`、`dispatch/OnlineSupportBrowse.html`、`dispatch/OnlineSupportDetail.html`、`dispatch/DispatchScoreBrowse.html`、`dispatch/DispatchScoreDetail.html`、`dispatch/ShuKunSWOBrowse.html`、`dispatch/VisitPlanDetail.html`。
- **CRM crm**：`crm/VisitPlanDetail.html`。

这些页实际请求的待移植版handlers：`Handler.ashx`、`HandlerU.ashx`、`HandlerR.ashx`、`HandlerH.ashx`、`HandlerT.ashx`、`HandlerTemp.ashx`、`HandlerF.ashx`、`FilesUpload.ashx`（上传入口路径；未把底层整个文件当作已逐字审计）。旧GetQueryResult原动态SQL以本包正文列出的业务SQL条件为依据，不用旧审查报告替代现读。

### 实际读取旧PC HTML（3个去重，绝对路径）

1. `D:/Project/webdatabase/TQ/DispatchDetail.html`：实际业务段覆盖7Tab、工具栏、改派/强关/财务/行程/附件/曝光/历史功能；差异完整在dispatch-workflow.md第7节PC-W1至PC-W14。
2. `D:/Project/webdatabase/TQ/DispatchScoreDetail.html`：实际业务段覆盖3可达评分弹窗、枚举、系数、备注及通知提交；差异在dispatch-score.md第7节，**不是移动版注释停用**。
3. `D:/Project/webdatabase/TQ/DispatchScoreBrowse.html`：仅文件头/实际源位置确认，列表权限、SQL等本轮主要以待移植移动源比较；不宣称对该PC列表页完整审计。

按PC页面实际URL读取外部 `D:/Project/webdatabase/tools/HandlerU.ashx`（ServiceDispatchEdit、DispatchForceClose）、`HTemp.ashx`（ReportScoreSave）。没有把待移植版同名handler替成PC证据。PC链接目标PartsOrderApply.html、DailyReport_detail.html、dispatch_report_prn.html仅确认存在位置，未继续扩张采集；独立页能力由相应分组负责。`MaintenanceApply.html`旧相对链接在待移植TQM未找到，标无法确认；旧PartsDeliverDetail DOA/维修深链不能归给PC DispatchDetail。

### 本轮验证边界

全部产物新增前目标不存在，因此没有覆盖旧文件或创建原文件备份。后续修订只动本轮自己新增文档；未改业务源码/用户未提交修改，未git add/commit/reset，未生成HTML/UI，未启动服务器/部署/数据库写入，未调用微信工具。文件以严格UTF-8解析、无BOM、无U+FFFD、无emoji、尾换行与app.json路由注册/18独立七节逐项检查；源码/JSON只读，不做后端构建代替文档业务核验。数据库真实schema、视图内阈值、角色样本、通知消费者和线上交互未验证，文内明确列需确认项，不声称DB不可达。
