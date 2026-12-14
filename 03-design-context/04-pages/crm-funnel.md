# F/P查询与详情

权威旧源仓库 `待移植/TQM/crm/FunnelBrowse.html`、`FunnelDetail.html`，一级模块CRM/Funnel-Pipeline；旧数据 `待移植/tools/HandlerU.ashx:GetFunnelList/GetQueryResult`。当前三个价格页不在本组，不在本文写价格资料。

# /pages/CRM/FunnelBrowse/FunnelBrowse

## 1. 页面定位与用户目标

标题“F/P”，按客户设备查询商业机会/方案/预计结单，进入F/P详情。当前 `/api/CRM/GetFunnelBrowseList`、GetFunnelSearchOptions；首选FunnelPipelineView，缺视图才fallback SIMENSPipelineTable（缺部分展示列可能为空，不等于完整视图已还原）。列表固定SApparatusID IS NOT NULL。

服务端scope：Authority含GM全国；否则M或AS→Area精确myarea（空值也是范围，不回退所在区）；其它三销售列PersonInChargeSales/08/09 LIKE本人OR（列均缺失才fallback Recoder）。无总部/特殊login全国、无工程师责任列。当前判断IgnoreCase，旧indexOf区分大小写。证据Controller.Funnel:217-295,391-417；旧FunnelBrowse:276-301。

## 2. 入口与出口

Home CRM F/P入口→此route无query；整卡→`/pages/CRM/FunnelDetail/FunnelDetail?pipelineId={id}&sApparatusId={设备id}`。旧FunnelClick把“流水ID&SApparatusID=设备ID”编码放ID query，新用分离query，不把设备id当pipeline主键。返回先关筛选否则navigateBack；详情返回列表onShow只同步导航，不自动refresh。无新建/选择器回传/eventChannel。

## 3. 信息模块与字段全量表

全部只读/非必填，P0识别、P1业务、P2元数据；API数值转string、空字串保持占位/合并时略过。

|业务中文/API键 ← 源列|类型/格式/单位|优先级/展示|
|---|---|---|
|F/P编号 pipelineId ← SIMENSPipeline_id|string P0|导航/内部id，列表未单列|
|设备编号 sApparatusId ← SApparatusID|string P0|导航隐藏|
|客户 customerName ← CustomerName|string P0|卡标题|
|厂家 producer ← Producer|string P1|设备合并字段|
|类型 type ← TYPE/BU|string P1|设备合并字段|
|设备型号 apparatusModel ← ApparatusModel|string P1|设备合并字段，__连接|
|提交人 recoder ← Recoder|string P1|提交合并字段|
|提交日期 recoderDate ← RecoderDate|yyyy-MM-dd P2|提交合并字段|
|重要性 itemClass ← Class|string P1|提交字段及标签|
|状态 status ← Status|string P1|提交字段；含结束/完成均显示完成，进行显示进行中，取消显示取消，其它保原|
|成单概率 progressShort ← ProgressShort|百分数字符串 P1|F/P行|
|预计结单月 targetMonth ← MC_Target_Month|yyyy-MM P1|前7位，与金额/进度合并|
|预计金额 benefit ← Benefit|数值string，元 P1|非空附“元”|
|方案 scheme ← Scheme|长文 P1|完整卡正文，无固定截断|
|总数 totalCount|整数条 P1|标题|

API有但JS未保留/列表未显示：area/region/city（区域/省市）、personInCharge工程师、personInChargeSales销售、personInChargeSales08关联人员；详情另外显示。RowNo分页内部键。旧HandlerU还取Service_Type、Needs、Remarks、合同金额/起止日期，旧列表卡没显示而旧详情/履历有；不能把旧SELECT所有列称旧列表展示。

## 4. 筛选搜索排序与Tab

|中文/filters键|默认/来源/锁定|匹配方式|
|---|---|---|
|关键词 keyword（顶层）|空；独立搜索|OR全文LIKE：PipelineId/SApparatusID（新增两ID）、PersonInChargeSales、CustomerName、ApparatusModel、Needs、Scheme、Remarks、Producer、Service_Type、Progress、Area、Region、City|
|区域 area|仅AS不含M锁myarea，其余All；AreaIndexTable按IndexNo全量|Area LIKE且叠scope等值|
|省份 region|All；同源视图scope及area/region/bu/producer筛distinct|Region LIKE|
|BU bu|All；源TYPE/BU|BU优先列LIKE（通常TYPE）|
|厂家 producer|All；源视图distinct|Producer LIKE|
|用户名称关键字 customerName|空文本|CustomerName LIKE|
|设备型号 apparatusModel|All；源视图distinct，仅picker|ApparatusModel LIKE|
|责任人 worker|普通锁本人；M/AS可All，HR部门·姓名|三销售列OR LIKE|
|状态 status|进行中；All/完成/进行中/取消（列表无延迟候选）|Status LIKE|
|重要性 itemClass|All/紧急/重要/一般|Class LIKE|
|提交从 applyDateFrom|空date|源RecoderDate CONVERT datetime >= 起日|
|提交至 applyDateTo|空date|CONVERT datetime <= 止日00:00，非含全天|
|预计结单月 targetMonth|空，month picker|[月初,下月初)范围|

共13控件含keyword，所有单选；无Tab。区域/省份/BU/厂家改变联动候选；责任人候选HR非离职退休、有正式员工部门、按部门/name去重；下发areaLocked/workerLocked，前端disabled并忽略事件。keyword模式只scope+关键词；结构query清keyword；按钮“默认查询”不是重置草稿，是立即default查询。

当前default直接全scope分页（20条，max100），固定RecoderDate DESC,流水ID DESC，不加状态“进行中”，也不TOP50；标题虽“最近新增F/P”。旧ready keywords=50且HandlerU TOP50，差异必须记录。无下拉刷新实现，reachBottom/重试追加。

## 5. 交互操作清单

核心默认列表、打开/关闭搜索、13控件编辑、清用户名、关键词搜索（空词Toast“请先输入关键字”）、结构查询、默认查询、卡详情、上拉、失败重试、返回。全部只读，无保存确认/删除/新增F/P/导出/ActionSheet。

查询调用GetFunnelBrowseList(mode,keyword,filters,pageNo,pageSize)，候选GetFunnelSearchOptions(area,region,bu,producer)。提交先关抽屉，成功才Toast“已应用搜索条件/已按关键字检索”；>100显示提示并保留分页。默认查询无toast。抽屉取消不提交；系统返回先关。

## 6. 状态与边界场景

首次骨架、暂无F/P记录、整页失败重试刷新、追加错误保留已加载、无更多。统一withPageAuth；requestFunnelApi业务success=false仅throwError，统一前台检查仍负责失效准入，不宣称中途失败一定立刻重登。默认视图缺失可fallback物理表，但缺列可能空候选/字段；未测schema。无效日期/月格式被列表过滤helper忽略，反区间自然0条；scope空myarea保留Area=''；状态选项不含延迟但keyword/默认可见延迟记录。

## 7. Web端对照说明

|分类|旧具体内容 vs 当前|证据/取舍|
|---|---|---|
|已还原|GM/M-AS/普通三销售范围、非空设备键、客户/设备/提交/金额月概率/方案卡、关键词/结构互斥|旧FunnelBrowse:276-322,440-558；HandlerU:2494-2519；新Controller.Funnel|
|部分还原|旧初始最近50；当前default全权限范围分页无50上限，标题仍最近新增|旧ready:293-301和HandlerU:2502-2504；新BuildFunnelBrowseWhereSql:271-274；是否保留扩展列表由产品决定|
|部分还原|旧型号editableSelect可输入，但旧SearchSumbit读型号后未拼型号where；当前仅picker但会实际过滤型号|旧FunnelBrowse:505-530,737-801；新WXML:257、Controller.Funnel:288；输入能力减少/筛选生效增加分开记录|
|平台差异|旧申请日期>起日/<止日，当前>=/<=00:00；预计月旧=月初，当前月范围（非月初异常行也纳入）|旧:739-757；新Controller.Funnel:510-561；数据恒月初只注释非本次DB实测|
|新增|关键词新增两个ID列、全文方案/需求不裁200、服务端准入/权限、分页错误重试|旧HandlerU:2507无ID；新AddFunnelKeywordFilter|
|平台差异|旧>=100不绘卡并alert；当前>100提示仍分页；旧空keyword回最近50，当前空不提交需点默认查询|旧:454-497,545-550；新submitKeywordSearch/showManyResultTip|
|无法确认|视图缺失时fallback真实列完整性、权限码大小写与月初数据分布|本次未查DB、未调用旧站|

# /pages/CRM/FunnelDetail/FunnelDetail

## 1. 页面定位与用户目标

查看/修改既有商业Funnel-Pipeline、同院F/P履历；不是新增机会入口。当前 `/api/CRM/GetFunnelDetail/GetFunnelHistory/SaveFunnelDetail` → FunnelDetailService → FunnelPipelineView/SIMENSPipelineTable/SaledApparatusMessageUpdateTable。详情按pipelineId精确，不套FunnelBrowse区域/销售列表scope；编辑权为Authority含M或AS，或当前姓名==原记录Recoder，服务端二次检查。

旧完整FunnelDetail.html通过HandlerU.GetQueryResult按流水ID取FunnelPipelineView；保存请求t=planFPsave发HandlerTemp.ashx，但仓库待移植/tools全量检索无planFPsave分支/方法，本次不能确认旧写handler真实实现，不能偷偷借外部版本补证据。

## 2. 入口与出口

FunnelBrowse传 `?pipelineId={正整数}&sApparatusId={设备}`；onLoad两值decode，加载只凭pipelineId，服务端从真实F/P查设备；sApparatusId用于保存一致性校验，不控制读范围。旧 `?ID={编码串}&SApparatusID=`拆混合参数已被规范新契约替代。

履历卡点击页内切换当前_pipelineId、加载新详情并回detail Tab，不navigate新页；只有成功回包才提交目标id，失败留旧记录防串保存。返回navigateBack，无栈reLaunch FunnelBrowse；无选择器回传。保存刷新本页，列表父页不自动刷新。

## 3. 信息模块与字段全量表

P0识别、P1业务、P2记录；空值“--”；源NULL日期先convert再ISNULL保持空，不伪造1900。

### 只读头部/基本信息（14个元数据键）

pipelineId ← SIMENSPipeline_id（string P0，顶部）；sApparatusId ← SApparatusID（string P0，标题备用/隐藏保存）；customerName（P0，顶部/客户行）；producer（P1）、type ← TYPE（P1）、apparatusModel（P1）合并设备；area/region/city（各P1）合并区域；recoder（P1提交人）、recoderDate（yyyy-MM-dd HH:mm P2）；personInCharge（P1责任工程师）、personInChargeSales（P1业务员）、personInChargeSales08（P1关联人，字面select不显示，空非select时显示--）。均只读，非表单必填。

### F/P编辑14字段

|业务中文/API键 ← 物理列|类型/格式/单位|优先级/必填/枚举|
|---|---|---|
|成单类型 serviceType ← Service_Type|pickerstring|P1必选；Labor/Standard/Platinum/Tube/IBD/Spare Part/Playjob|
|预计结单月份 targetMonth ← MC_Target_Month|month yyyy-MM|P1必填；保存月初日期，year≥1753|
|F/P分级 pipelineClass ← Class|picker|P1必选；紧急/重要/一般|
|成单概率 progress ← Progress|picker百分比|P1必选；10%/20%/30%/40%/50%/60%/70%/80%/90%/100%|
|预计进单金额 benefit ← Benefit|digit/decimal，元|P1必填；允许带正负号小数，money范围|
|合同金额 totalMcWithVat ← Total_MC_w_VAT|digit/decimal，元|P1可空→NULL；读decimal13,2，写money可4小数|
|合同开始时间 startDate ← FC_MC_Start_Date|date yyyy-MM-dd|P1可空可清；year≥1753|
|合同结束时间 endDate ← FC_MC_End_Date|date yyyy-MM-dd|P1可空可清；无开始<=结束校验|
|客户需求 needs ← Needs|textarea原文，maxlength=-1|P1必填，不trim全文/不删除空格|
|可提供解决方案 scheme ← Scheme|textarea原文，maxlength=-1|P1必填|
|F/P状态 status ← Status|picker|P1必选；完成/进行中/延迟/取消|
|项目完成方式 biddingProcedure ← BiddingProcedure|picker|P1必选；公开招标/电子卖场/院内议标/直接采购/待定|
|延迟/取消原因 reason ← Reason|picker|P1仅status延迟/取消显示且必选；其它状态隐藏并清空|
|备注 remarks ← Remarks|textarea原文，maxlength=-1|P2可空→NULL|

原因14候选完整：Lose - 丢单ISO；Lose - ISM托管医院；Lose - 设备报废；Lose - 项目取消；Lose - Warranty Issue；Lose - EOS/Producer不能维修；Lose - 设备自愈/诊断错误；Lose - 医院自行维修；Lose - 其他；Pending - 决策人变动；Pending - 意愿不急；Pending - 采购形式变化；Pending - 预算变化；Pending - 其他。新建/编辑表单候选均前置请选择，未选交空；未知历史枚举可文字显示，但保存必须合法固定选项。

### 同院F/P履历卡

API每项pipelineId/sApparatusId/customerName/producer/type/apparatusModel/recoder/recoderDate、serviceType/pipelineClass/status/progress/targetMonth/benefit/totalMcWithVat/startDate/endDate/needs/scheme共19业务键；继承FunnelForm的biddingProcedure/reason/remarks在SQL未选默认空，不在履历卡呈现。

可见字段：厂家__类型__型号标题；提交人__日期；成单类型__分级__状态；进度__预计月__金额元；合同金额元__开始~结束（3项都非空才整行显示）；需求长文；方案长文。需求/方案显示清HTML、保可读换行；SQL方案已删CR/LF/tab/空格、反斜杠变_，不是原编辑文本。客户名是标题兜底，流水/设备键内部导航不独立列。

## 4. 筛选搜索排序与Tab

3Tab：detail F/P详情（默认）、history F/P履历（徽标数量）、ledger台账。台账固定“暂无功能”，无API/业务数据，不能写成财务台账已迁移。

履历按当前F/P真实设备前8位同院SApparatusID LIKE，SApparatusID IS NOT NULL，不叠列表scope；RecoderDate DESC，无分页。四多选完成/进行中/延迟/取消，默认仅进行中；全不选不加状态条件；请求带statuses，前端再过滤。每次进入history、切状态都GetFunnelHistory；初次GetDetail也取筛后履历。

detail点击编辑才可用控件；切Tab退出编辑但保留未保存form（旧CancelInput语义）；取消编辑也只退出不还原；下拉重新加载会回数据库表单。状态非延迟/取消时隐藏原因且清空；日期/月可清。

## 5. 交互操作清单

|操作|条件/确认/API|结果|
|---|---|---|
|核心读详情/下拉|pipelineId必有，GetFunnelDetail(pipelineId,statuses)|成功填detail/form/history/canEdit；失败空态/Toast|
|核心编辑修改|canEdit，非saving/loading/switching|不具权Toast“只有申请者本人或者经理及文员有权限修改”；进入编辑|
|取消编辑/切Tab|非saving|退出但保留草稿，无确认|
|14字段输入/清日期|仅编辑态，WXML disabled保护|同步form，未保存不影响数据库|
|核心保存|前端9必填+合法枚举/月/金额/原因，错误modal“请完善F/P信息”列全部错误；先锁isSaving再确认“确认保存吗？”；SaveFunnelDetail(pipelineId,sApparatusId,14字段)|后端读锁定原行、真实编辑权/设备一致/无变化检查，更新SIMENSPipelineTable+日志同事务；成功Toast保存成功并reload|
|履历查看/筛选/重试|GetFunnelHistory(pipelineId,statuses)|失败清履历并显示historyError点击重试；非当前ID回包丢弃|
|履历切当前详情|点卡pipelineId|页内回detail并加载，成功才切真正保存目标，失败保旧表单|
|台账Tab|无数据功能|固定暂无功能，无财务动作|
|返回|navigateBack或FunnelBrowse兜底|不发保存，无全局脏确认|

无新增F/P按钮、删除/审批/批量/导出/附件/ActionSheet；旧空详情明确提示去计划页选计划点FP新增，该入口在计划详情所属组。

## 6. 状态与边界场景

初次骨架；缺pipelineId Toast缺少F/P参数后空态；找不到原记录后端not_found；详情失败未单独重试按钮，可下拉。履历loading/empty/error单独，切卡加载骨架isTabDetailLoading不先清原保存id；saving阻止Tab/下拉/切记录，确认阶段已锁，避免重复提交。

统一withPageAuth；业务handleRequestFailure对鉴权失败直接处理重登；common请求上下文隔离。后端TEST写拒绝，读GetDetail本身RequireId也拒TEST（测试数据通常由middleware响应）；不自己制造测试卡。金额可负、合同起止可反向、无全局离页dirty提示；实际DB约束未查。

## 7. Web端对照说明

|分类|旧具体内容 vs 当前|证据/需确认|
|---|---|---|
|已还原|14字段、所有固定候选/必填、延期取消原因、原申请者或M/AS编辑、同院履历四状态、台账暂无功能|旧FunnelDetail:460-620、709-998；新FunnelDetailService:13-20,61-65,95-195、WXML|
|已还原|只读关联人字面select不显，合同履历3要素齐全才显；点击履历切当前详情不叠新route|旧dateobjDisplay/GetFunnelList/FunnelClick；当前buildDetailRows/normalizeHistoryItem/openFunnelHistory|
|平台差异|旧Needs/Scheme/Remarks保存去全部空白，当前保留原文/换行并不限应用长度；字段schema容量未核|旧FunnelDetail:831-842；新FunnelDetailService:120-123，前端maxlength=-1；不自行裁定清洗取舍|
|新增|当前服务端权/参数化、事务更新日志、设备与pipeline一致、确认锁定及失败不换ID|新SaveAsync:172-194；旧前端权限和无同级证据handler不同|
|无法确认|旧保存t=planFPsave实际handler实现：仓库HandlerTemp.ashx及整个待移植/tools无同名分支，无法确认旧SQL写副作用/强权限|旧FunnelDetail:976-979真实请求；本次不以外部不同版handler替代。需要完整运行版本HandlerTemp或后端路由证据，不是让用户猜前端规则|
|无法确认|FunnelPipelineView实际字段/金额精度、旧IIS额外权限及日期异常分布|本次禁止DB未查，不把新服务注释当库实测|
