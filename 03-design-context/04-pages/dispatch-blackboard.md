# 小黑板安排资料包

基线2026-11-29当前工作区，业务来源双入口旧移动页；未读取非Home样式/旧design-previews，未运行服务或DB。本文件只拥有当前注册小黑板route，TQD独立详情见包内dispatch-maintenance.md完整模板。

## 小黑板待安排事项 — `pages/Home/BlackboardPending/BlackboardPending`

### 1. 页面定位与用户目标

员工查看短期安排和点检组合视图，从计划识别客户设备、项目、工程师、时间、合同状态，非TQD可修改/转真实派工，TQD进专用点检详情。核心为客户/项目/工程师/开始日/是否已派。数据源 `ShorttermArrangementsTatolView`；写短期安排表不是直接UPDATE组合视图。

范围：Authority大小写敏感含GM或login精确`SPECIAL_ACCOUNT_A/SPECIAL_ACCOUNT_B`全国；其余**所有角色**限区域，不是M全国。`areaScope=located`所在区域，`responsible`负责区域；无scope所在优先负责兜底，两者空则Area=''，不放宽全国。技术支持负责人全国分支停用，不能复活旧注释权限。新增无额外经理门槛；编辑/转派工先按当前可见区域取记录，没有另一个M/TP门槛。

### 2. 入口与出口

- Home待安排入口可传`areaScope=located`，派工管理小黑板入口可传`areaScope=responsible`，参数只接受这两值，其他转空。所有list/detail/options/save持续传原scope，不能打开详情后丢入口范围。
- 卡片RefNo**包含**TQD（不是仅前缀）→ `/pages/Home/BlackboardPending/Detail/Detail?refNo=<>&id=<>`；非TQD打开当前页内部“Edit/RefNo”详情弹层，新增也是内部抽屉。
- onShow消费legacy刷新键与 `pending-arrangements` 标签，变化后原筛选/排序静默第一页重查；本页新增/改/派成功自身重查；返回上一层，短栈Home。没有后台自动轮询。

### 3. 信息模块与字段全量表

#### 列表和非TQD详情（21键）

|业务名|源API→前端键|格式/单位|核心/次要、读写、空长文本|
|---|---|---|---|
|记录标识|Id→id|string|隐、只读、非TQD实际表id|
|参考号|RefNo→refNo|string|核心，空--，TQD导航判定；非TQD可能无号|
|用户|CustomerName→customerName|string|核心标题只读|
|设备|ApparatusModel→apparatusModel|string|核心只读|
|项目|Projection→projection|string|核心列表，详情可改，新建必填|
|合同状态|ContractStatus→contractStatus|string|核心判断，详情只读；含正常与严格精确正常权限不是同义（此页只展示）|
|厂家|Producer→producer|string|次，和BU合成producerText，用 /|
|BU|BU→bu|string|次，派工服务端决定号前缀|
|状态|Status→status|string自由文本|详情可改；占位“例如：是 / 否”；新建/改空后端默认否，不是固定selector枚举|
|工程师|Engineer→engineer（表Engneer）|string姓名|核心列表，新增/改picker选填|
|备注|Memo→memo|string多行≤300|次，详情可改，列表当前票据**不显示备注**；空--，编辑转空|
|开始日期|StartDateText→startDateText|yyyy-MM-dd|核心，新增/修改必填|
|结束日期|EndDateText→endDateText|yyyy-MM-dd|核心，选填；后端不得早于开始|
|实际派工日|DispatchDateText→dispatchDateText|日期文本|核心派工状态；非空标签已派工、详情只读|
|SWO|Swo→swo|string|次，新增/修改选填，详情与派单日合并|
|派单日期|SwoDateText→swoDateText|yyyy-MM-dd|次，选填|
|设备ID|SApparatusId→sApparatusId|string|隐关联；新建必选，详情不可换|
|区域|Area→area|string|次，列表locationText第一段|
|省份|Region→region|string|次，location第二段|
|城市|City→city|string|次，location第三段|
|合同号|后端ContractNo|string|后端keyword匹配源，本页normalize不保留/列表与详情均无合同号行；API与搜索源脱节明确保留|

列表字段展开：号、客户、型号、厂家/BU、项目、工程师、区域/省/市、日期、合同/已派工标签。日期派生 `ticketDate{year,month,day,week,end,relative,hot}`：开始日合法YYYY-MM-DD才分解；结束日晚于开始才显示至某日；相对日绝对值>99不显示，今天/明天/后天/昨天/前后N天；hot仅今天或明天且非已派工，**不定义业务到期告警**。基础字段空--，组合去空 /；不依据视觉状态丢弃原值。

#### 新增/修改/正式派工全部字段

|组|准确form键|读写/必填/来源|
|---|---|---|
|客户查找|`customerKeyword`|选项搜索输入，空词清客户设备；不是结构筛选keyword|
|新增关联|`form.customerId`,`form.customerName`,`form.sApparatusId`,`form.apparatusModel`|客户/设备picker，实际提交只sApparatusId；名称只显示，设备必选；客户换选清设备|
|新增计划|`form.projection,status,engineer,startDate,endDate,swo,swoDate,memo`|与上表同业务键；projection/startDate必填，其余选填；备注300|
|修改计划|`detailForm.projection,engineer,engineerLogin,startDate,endDate,status,memo,swo,swoDate`|同业务字段复用；engineerLogin选择带出但Edit出站不带，部门姓名显示|
|正式派工|`detailForm.refNoDate`出发日、`refNoEngineer`出差人、`refNoEngineerLogin`登录、`refNoManhour`建议工时|前2必填，login隐藏picker带出，工时只文本不强制；该组打开为空、不自动借用计划日人|

新增/修改复用21字段不重复计，额外customerKeyword/customerId、engineerLogin与正式派工4键，独立业务字段口径 **28**；客户名称在新增选择与详情复用时本计数不重复，按id/tag定位的技术键不额外算。筛选13键另列。每个API键已展开，不用计数代替表单定义。

### 4. 筛选搜索排序与Tab

- 初始：includeDispatched=false，`SApparatusID IS NOT NULL`，开始日与今天日差[-15,+15]，派工时间IS NULL，加区域范围；20/页，后端最大50。
- 任意显式搜索或includeDispatched=true进入搜索模式，**去掉±15日和未派工限定**。当前查询即使全部空也传includeDispatched=true，可查范围内全量已派/未派。
- 13条件全量：`keyword,area,region,bu,producer,customerName,apparatusModel,projection,status,startDateFrom,startDateTo,endDateFrom,endDateTo`。默认空/All；8非keyword文本LIKE；keyword OR13列ContractNo、RefNo、Area、Region、BU、Producer、CustomerName、Memo、ApparatusModel、Projection、Status、Engneer、City，与结构条件AND，**不再像旧keyword入口覆盖权限**。
- 日期日粒度严格`StartDate > from,< to`与`EndDate > from,< to`，排除整边界日；无效格式参数不加条件。各selector候选按area/region/bu/producer/projection/status联动，型号也参与请求，目标列不限制自身；选项缓存键含areaScope，变身份/参数不串范围。
- 排序4选项：名称customerName、位置region（Region后City）、设备apparatusModel、时间startDate；默认startDate desc。各自升/降独立按钮，次级StartDate DESC/id DESC，时间本身则id DESC。
- 无页面Tab；非TQD详情两个模式Edit、RefNo，不是两个route。搜索抽屉关闭恢复已应用条件；重置只草稿，空态清筛选会直接按空条件重查且保留includeDispatched现态。

### 5. 交互操作清单

1. 初次自动查询。2. 点击四排序项。3. 切升/降。4. 打开筛选。5. 地域/BU/厂家/项目/状态联动选择。6. 型号选择及客户/keyword/四日期输入。7. 重置条件（草稿）。8. 查询/键盘确认（收起后原排序重查，含已派）。9. 搜索遮罩/关闭/下拉/系统返回取消并恢复已应用。10. 空态清筛选或调整条件。11. 添加安排打开新增表单。12. 查询/选择客户，加载在用设备。13. 选设备/工程师。14. 新增保存（核心）：设备、项目、开始日必填；确认标题“小黑板新增”，正文“确认保存当前小黑板记录吗？”，保存/取消；成功关新增并原查询静默刷，失败保留。15. 点击TQD跳点检。16. 点击其他卡拉详情。17. Edit/RefNo模式切换。18. Edit保存（写，无确认框）：项目、开始日必填，提交 `{id,action:'Edit',areaScope,projection,engineer,startDate,endDate,status,memo,swo,swoDate}`。19. RefNo保存（核心/需防误触）：出发日/出差人必填，确认“保存提醒/确实要保存吗？”，取消“已经取消了保存操作”；出站 `{id,action:'RefNo',areaScope,memo,refNoDate,refNoEngineer,refNoEngineerLogin,refNoManhour}`，**不传SWO/SWODate**。20. 关闭新增/详情（取消丢草稿，无未保存确认）。21. 触底/失败重试。22. 下拉刷新。23. 滚动>400出现回到顶部，点击pageScrollTo。24. 返回。**24项**；无复制/拨打/附件/批量/删除。

接口与落库：
- `/api/HomeDashboard/GetPendingArrangementList`载荷query全13筛选+sortBy/sortDirection/includeDispatched/pageNo/pageSize/areaScope→list,totalCount,pageNo,pageSize,hasMore。
- `GetPendingArrangementDetail{id,areaScope}`；`GetPendingArrangementSearchOptions{area,region,bu,producer,apparatusModel,projection,status,areaScope}`。
- `SearchPendingArrangementCustomers{keyword}`→customerId/customerName；`GetPendingArrangementCustomerDevices{customerId}`→sApparatusId/apparatusModel（在用）；`GetPendingArrangementWorkers{}`→login/name/department/displayText（含正式员工部门内非离职/退休）。
- `CreatePendingArrangement{sApparatusId,projection,engineer,startDate,endDate,status,memo,swo,swoDate}`→ShorttermArrangementsTable，空Status默认否，Recoder服务端姓名，日期现在。
- `SavePendingArrangement` Edit更新Projection/Status/StartDate/EndDate/Engneer/Memo/SWO/SWODate；RefNo分支事务生成CCNo、按BU生成维修号、写CallCenterReceiptTable/OnlineSupport_ServiceTable/ServiceTable/STD_Table并回写Shortterm.RefNo、通知队列，不能只写编号。保修TQ保修→Service Contract，否则Rate Service；原SWO不跟进受付，旧NULL口径保留。

### 6. 状态与边界场景

- 首屏骨架、首次失败“加载待安排事项失败/请重试刷新列表”；正常空“暂无待安排记录”，有筛选空“没有找到匹配的安排/试试减少筛选条件”，空态提供添加安排/清除筛选/调整条件；追加失败保留旧列表。
- 合同/已派状态分支穷尽：派工日期非空→已派工并显示日；否则合同状态**包含**正常→合同正常；其余（含空）→需区域经理派工，非空异常合同状态跟在标签。该标签只是业务解释，非本页后端M/AM授权规则。
- loading/submitting禁重复网络；新增isSubmitting在确认之后置true（确认阶段没有专属重入锁）；RefNo `_confirmingDetailSave`+身份/原对象/模式复核，确认期间换单不写。
- 日期格式后端验证，结束<开始拒绝，开始必填；SWODate选填但有值须合法。没有日期未来/历史上限；建议工时没非负/数值边界，缺省0或NULL按落点不同，不能虚构整数限制。
- 字符300限备注，普通input平台默认maxlength未显式禁限；长文本输入memo保留末尾换行，提交trim。旧>100条alert当前此route没有对应MANY_RESULT_THRESHOLD提示；总数不代替提醒。
- 默认与搜索范围变化属核心业务；设计不得把开始日窗口当永远生效或把所有卡点击都改到点检详情。

### 7. Web端对照说明

|状态|旧与当前具体比较|证据/待确认|
|---|---|---|
|已还原|旧home/BlackBoardBrowse按所在区域，dispatch版按负责区域；同default±15日/未派工，现单route areaScope持续透传；GM/特定账号全国|旧两页:479-516；现JS:787-804，Controller:3391-3420,3631-3668|
|已还原|旧TQD跳MaintainDetail，非TQDEdit/RefNo弹窗、新增短期安排；现同分流，字段/生成多表链展开保留|旧home:699-736,944-1158；现JS:1731-1775,1935-2067,2332-2427；Controller:2618-3158|
|部分还原/新增功能|旧查询固定StartDate DESC，没有当前4种排序控件；现保留默认时间倒序并新增名称/位置/设备及升降选择。高级日期严格边界、13keyword列保留，keyword与结构AND差异另列|旧home/BlackBoardBrowse.html:641；Controller:3423-3514,3619-3628|
|部分还原|旧keyword独立覆盖strDispatch甚至可能丢范围，现keyword和结构AND且服务端范围始终保留；属于可见集合差异不能悄悄称逐字相同|旧home:739-748；现BuildWhere|
|部分还原|旧新增和修改都confirm“确实要保存吗？”，现新增新文案、Edit直接写无确认，RefNo保留confirm；旧超100alert当前不提醒|旧home:653,1051,1137；现JS:2011-2036,2374-2383|
|新增功能|当前列表日期拆解年/月/日/星期/相对日，筛选数徽标、独立筛选空态；不影响源日期，不凭这种显示新增业务阈值|JS:525-547|
|无法确认/需拍板|本页非TQD已派记录仍可切RefNo再生成，当前保存代码未见按原RefNo幂等锁定；是否允许二次派工、应如何呈现已派状态需业务确认，不能借TQD更严规则推断|Controller:2949-3158；未实测并发|

## 源与依赖

旧一级模块 **Home home** 与 **派工dispatch**：`待移植/TQM/home/BlackBoardBrowse.html`、`待移植/TQM/dispatch/BlackBoardBrowse.html`，实际Handler.ashx人员客户、HandlerU.ashx查询、HandlerR.ashx ShortterSave（取待移植对应版本）。当前前端BlackboardPending.js/WXML，后端HomeDashboardController.cs:2085-2782,2786-3668。视图/表及通知依赖在正文列全；未查TQ视图定义、未真机/实际保存验证。1route，字段28（筛选13另列），编号操作24。
