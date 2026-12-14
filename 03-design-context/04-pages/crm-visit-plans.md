# /pages/CRM/VisitPlanBrowse/VisitPlanBrowse

## 1. 页面定位与用户目标

“本人未结束计划”默认列表，检索本人/权限范围内的客户拜访计划并进入记录或新增。一级模块CRM；权威旧仓库 `待移植/TQM/crm/VisitPlanBrowse.html` + `待移植/tools/HandlerU.ashx:GetVisitPlanList`。当前API `/api/CRM/GetVisitPlanBrowseList` 与GetVisitPlanSearchOptions，源CustomerVisitPlanView。

默认与搜索范围不同：default只Recoder LIKE本人、CloseDate IS NULL、PlanStatus NOT IN结束/取消，不叠角色范围，NULL PlanStatus仍按SQL三值排除；keyword/search才加GM全国、M/AS=Area精确myarea、其它Recoder或三销售列OR LIKE本人。总部/特殊login无独立全国分支。当前角色Contains IgnoreCase，旧indexOf区分大小写，真实权限码分布未查。

## 2. 入口与出口

Home CRM计划入口→此route，无业务query。新增→`/pages/Apply/VisitPlanApply/VisitPlanApply`，无预选设备。卡片→`/pages/Home/BlackboardPending/VisitPlanDetail/VisitPlanDetail?source=crm&refNo={可选}&visitPlanId={可选}`，至少一键，双键通常都有；不能把显示RefNo当唯一主键。旧VisitPlanClick是 `VisitPlanDetail.html?ID=`。

返回按钮开筛选先关，否则navigateBack，无兜底。新增/详情返回本列表onShow仅同步导航，无返回自动重载；需重新查询。没有选择器回传/eventChannel。

## 3. 信息模块与字段全量表

P0识别、P1业务、P2元数据；只读、非必填。卡显示纯文本：去HTML标签、解部分实体、CRLF/多空白压空格；原文长段在详情另查，不把卡单行覆盖原文。

|业务名/API键 ← 源列|类型/格式/优先级|可见/隐藏|
|---|---|---|
|计划ID id ← ID|string P0|内部key/导航，不独立卡列|
|RefNo refNo ← RefNo|string P0|卡标签与计划时间合并；可为电话记录/碰单|
|计划人 recoder ← Recoder|string P1|卡标题|
|用户 customerName ← CustomerName|string P0|卡用户行|
|设备型号 apparatusModel ← ApparatusModel|string P1|卡设备行|
|目的/措施 scheduleObjective ← ScheduleObjective1/ScheduleObjective|长文 P1|卡目的行，清为单行|
|结果 scheduleResult ← ScheduleResult1/ScheduleResult|长文 P1|卡结果行|
|计划时间 scheduleDate ← ScheduleDate1/ScheduleDate|yyyy-MM-dd P1|与RefNo用逗号连接|
|状态 planStatus ← PlanStatus|string P1|包含取消→取消；结束→结束；进行/未结束→进行中；其它原样；标签已取消/已结束/进行中/未知|
|区域 area ← Area|string P2|JS保留但WXML未显示|
|省份 region ← Region|string P2|JS保留未显示|
|BU bu ← BU|string P2|JS保留未显示|
|厂家 producer ← Producer|string P2|JS保留未显示|
|申请日期 recoderDate ← RecoderDate1/RecoderDate|yyyy-MM-dd P2|JS保留未显示|
|关闭日期 closeDate ← CloseDate|yyyy-MM-dd P1|JS保留未显示|
|总数 totalCount|整数条 P1|标题计数|

接口额外未被decorate保留/未显示的4长文：periodicalTarget阶段目标、scheduleInfo阻碍、auditAdvice公司意见、schedulePlan策略；源NVARCHAR(MAX)完整读取，不截200。分页pageNo/pageSize/hasMore不显示。全部详情字段由计划详情route所属组采集，不能说本列表已显示公司意见。

## 4. 筛选搜索排序与Tab

|中文/filters键|默认/候选/依赖|匹配|
|---|---|---|
|关键字 keyword（顶层）|空，独立搜索|Recoder/CustomerName/ApparatusModel/RefNo/Producer/Area/Region/City、ScheduleObjective/ScheduleInfo/ScheduleResult OR LIKE，以及ScheduleDate格式yyyy-MM-dd；正文NVARCHAR(MAX)|
|区域 area|仅AS而不含M时默认myarea并禁用，其余All|Area LIKE且仍叠scope精确区域|
|省份 region|All；源视图去重受scope/area/region/bu/producer|Region LIKE|
|BU bu|All；源视图去重|BU LIKE|
|厂家 producer|All；源视图去重|Producer LIKE|
|设备型号 apparatusModel|All；源视图去重picker|ApparatusModel LIKE|
|计划人 worker|不含M/AS锁本人；其余All；HR部门·姓名|Recoder LIKE；普通员工后端再次强制本人|
|状态 status|进行中；All/进行中/结束/取消|PlanStatus LIKE|
|用户名 customerName|空文本|CustomerName LIKE|
|RefNo refNo|空文本|RefNo LIKE|
|申请日期从 applyDateFrom|空date|CONVERT(date,RecoderDate)>=|
|申请日期至 applyDateTo|空date|CONVERT(date,RecoderDate)<=|
|计划日期从 scheduleDateFrom|空date|CONVERT(date,ScheduleDate)>=|
|计划日期至 scheduleDateTo|空date|CONVERT(date,ScheduleDate)<=|

区域候选单独AreaIndexTable按IndexNo全量，不随scope联动；其余视图distinct按scope+area/region/bu/producer。人员候选HR非离职退休且所在部门有正式员工、部门/name排序、姓名去重。区域/省份/BU/厂家改变刷新options，保留当前snapshot。

无Tab；default只本人未结束，keyword只scope+关键词（不读下方状态/日期），search清空keyword仅结构条件；顶部搜索空词Toast“请先输入关键字”（旧空词有行为差异见第7节）。重置回服务端defaultFilters，仅清草稿不查询。默认/关键词/结构化都20条，后端max100，ScheduleDate DESC,RefNo DESC,ID DESC，上拉；无下拉onPullDownRefresh/JSON启用。

## 5. 交互操作清单

核心初进查本人未结束、打开/关闭搜索抽屉、14筛选控件、清用户名/RefNo、关键词搜索、结构化查询、重置、计划详情、新增计划、上拉、失败重试、返回顶部、返回。只读查询无确认、无审核/取消/结果填写/删除/导出入口；这些应进入计划详情而非本页弹窗。

- GetVisitPlanSearchOptions只传area/region/bu/producer；筛选候选锁由后端下发areaLocked/workerLocked，UI disabled且事件忽略改动。
- 查询先关抽屉；成功才Toast“已应用搜索条件/已按关键字检索”；失败不误报成功。当前实际totalCount>100才显示建议收窄提示，仍显示分页记录。
- 滚动>400且抽屉未开显示回顶部；wx.pageScrollTo。drawer开时reachBottom不追加；系统返回优先关。

## 6. 状态与边界场景

加载骨架、0条“暂无计划记录/当前筛选条件下没有匹配的计划”、整页失败重试刷新、追加失败可上拉/点击重试、无更多；有已加载卡片不因追加失败丢。统一withPageAuth；本页requestVisitPlanApi遇success=false只throwError，业务列表中途鉴权失败通常Toast，不单独调用handleUnauthorized；统一前台准入仍再检查。初次并行候选/列表失败Toast；分页generation/卸载dispose阻旧回包。

默认SQL状态NULL被NOT IN排除；空状态可能纳入；myarea空不回退其它区。日期无倒序检查、服务端无效日期忽略；全空结构仍状态默认进行中，不等于本人默认。旧/新均需区分“我未结束”与“权限范围进行中”。未连接数据库验证视图是否复制状态/行。

## 7. Web端对照说明

|分类|旧具体内容 vs 当前|证据/需确认|
|---|---|---|
|已还原|默认本人CloseDate空且非结束取消，搜索三档scope、普通计划人锁本人、AS区域锁、卡计划人/医院/设备/目的/日期/结果|旧VisitPlanBrowse:279-325、GetVisitPlanList；HandlerU:1974-1989；新Controller:991-1013,1436-1483|
|已还原|关键词和下方结构条件互斥、状态枚举、14项过滤、按计划日期DESC|旧:515-523,582-659；新submitKeywordSearch/submitFilter|
|部分还原|旧结构控件ApparatusModel读了值但SearchSumbit没有追加型号条件；当前picker实际追加型号LIKE|旧:621后至653无型号where；新Controller:1472；属于新生效过滤，不能称旧已严格同条件|
|平台差异|旧申请/计划日期严格>、<，且计划截止错误判断ApplyDateF；当前四日期独立含全天>=/<=|旧VisitPlanBrowse:584-607；新Controller:1663-1679；行为变化已确证，是否保留新口径需产品决策|
|新增|当前keyword还匹配ScheduleResult，旧Handler关键词未列结果；计划日期从隐式datetime样式改yyyy-MM-dd|旧HandlerU:1981；新Controller:1511-1530；扩大匹配，不误称旧原样|
|平台差异|旧计划记录数>100只alert后仍继续绘卡（与CRM/Funnel两页不同）；当前相同阈值改常驻提示并上拉分页；旧空关键词查询scope全部，当前空词要求输入|旧VisitPlanBrowse:460-501,515-523；当前showManyResultTip/submitKeywordSearch；不误写旧页超100阻断|
|无法确认|权限码大小写数据、CustomerVisitPlanView完整表和状态派生、IIS会话额外限制|本次不查DB、不启动服务|
