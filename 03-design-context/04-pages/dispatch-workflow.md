# 工单派工流程资料包

基线2026-11-29当前工作区。本文是业务链清单，不补造报修、校准、结单生命周期；节点可见、节点可新增、关单必需是三种独立规则。未改源码、未运行提交/DB、未采非Home样式。

## 派工流程 — `pages/Home/DispatchDetail/DispatchDetail`

### 1. 页面定位与用户目标

员工按RefNo看派工摘要、补旅途/到达/工作/曝光/部品/报告/技术关闭/费用，满足本类型要求后关闭派工，已关闭本人可进报销。一秒核心客户设备、派工号、出差人、财务项目、各必需流程是否真的合格。

读取只员工session与RefNo，未加列表范围权限。普通节点新增按钮：LoginName当前登录本人且CloseDate空；前端比较允许一边无域限定、一边有域限定时按账号末段匹配，不用RequesterBy同名代替。报告填写例外：后端canWriteReport（LoginName本人或SPECIAL_ACCOUNT_HR），关闭后仍可写。财务项目按钮始终展示，写权限由后端本人姓名或Authority含M/S/FD判断。关闭按钮当前**不核本人**，只未关闭且所需节点全部合格；CloseDispatch接口也只员工session+节点资格。部品/费用写在事务内再核LoginName本人未关闭；旅途/到达/工作/曝光/技术关闭/报告上传接口当前仅员工session+参数/TEST校验，没同等服务端本人/关闭复验，必须记录此UI/API边界差异。

### 2. 入口与出口

- 来源：DispatchBrowse、TravelList两category、NoArrivalDispatch、NoFinishDispatch；参数 `refNo`必需并decodeRouteValue，后端去空格精确匹配号，不LIKE拉另一个单。
- 标题客户可点 `/pages/CRM/CRMDetail/CRMDetail?sApparatusId=`，设备ID缺失不跳，TQW分支实际有`refNo含TQW且refNo.indexOf('TQR')!==1`拦截，按现代码不概括成普通“所有客户可跳”。
- 派工履历TQV→VisitPlanDetail?refNo；其他→ReportDetail?refNo&mode=view。
- 报告填写节点：当前号TQV→VisitPlanDetail?refNo；其余有canWriteReport→ReportDetail?refNo&mode=edit；保存回调handleReportDetailSaved重载本页并恢复滚动。
- 已关闭显示报销卡，点击先校验本人LoginName，必要时auth.checkSession复核后跳 `/pages/Dispatch/ReimburseDetail/ReimburseDetail?refNo=`；不是非本人可点即有权。财务/报销独立页归其它包，这里仅记录跨页接口。
- 本页所有成功流程保存重读整详情/流程/履历并恢复滚动，再关闭抽屉；财务项目只同步摘要不整页重载。返回上一层，短栈Home。onShow只同步导航，没有返回其他页面的通用自动刷新；报告有专属回调，下拉可重载。

### 3. 信息模块与字段全量表

普通空显示`--`，字符串trim；读API没有卡片视觉省略决定，不假设长文被截掉。流程时间只读到分，表单当前时间只是预览，实际写时间均服务端now。

#### W1 详情27键（精确源DispatchDetailAllView）

|业务名|准确detail/API键|类型、格式、单位|层级、显示/编辑与空|
|---|---|---|---|
|派工号|refNo|string|核心Hero只读、所有API定位|
|用户|customerName|string|核心Hero，只读可跳CRM|
|设备|apparatusModel|string|核心Hero只读|
|派工工程师|dispatchEngineer|string|隐藏候选/出差人回退|
|派工登录|loginName|string|隐藏本人授权，不以姓名替代|
|派工时间|dispatchDateText|yyyy-MM-dd HH:mm|核心摘要/状态横幅|
|关闭时间|closeDate|yyyy-MM-dd HH:mm|次摘要，有值才创建该字段行；控制报销|
|解决时间|solvedDateText|timestamp|返回但本页摘要不显示，不能当closeDate|
|出发时间|startDateText|timestamp|返回详情，主要流程另取去/回程记录|
|到达时间|endDateText|timestamp|返回详情，主要流程另取去/回程业务记录|
|结果|resultText|string|状态横幅优先，空回退solvedStatus|
|解决状态|solvedStatus|string|只读，不同于DsipatchStatus关单码|
|描述|description|string长文|返回但当前摘要无故障描述行，历史子卡有自己的描述|
|设备ID|sApparatusId|string|隐、客户跳转/同设备履历/费用设备|
|区域|area|string|隐、通知和费用上下文|
|省份|region|string|隐、通知上下文|
|BU|bu|string|隐、CT节点可见性判断|
|厂家|producer|string|隐、项目/流程上下文|
|合同号|contractNo|string|返回未在摘要显示|
|责任业务人|personInChargeSales|string|摘要责任人，非责任人picker当前选择值的唯一来源|
|关联销售08|personInChargeSales08|string|返回未显示|
|关联销售09|personInChargeSales09|string|返回未显示|
|出差人|requesterBy|string|核心摘要，空回退dispatchEngineer|
|建议工时|workHours|string小时|返回未在摘要单独显示|
|服务类型|serviceType|string|摘要显示字面ServiceType；含Contract影响不收费理由|
|财务项目码|systemStatus|string|核心摘要；编辑弹窗可改；code+字典名|
|SWO|swo|string|次摘要；空字段按createInfoRow原规则保留--|

财务项目显示名优先API financeProjectName/systemStatusName/projectName，否则静态回退：0101佳能有偿、0102佳能保修、0201豪洛捷有偿、0202豪洛捷保修、0203豪洛捷召回、0301飞利浦商务、0401科医人商务、0501销售、0601其他品牌有偿、0602其他品牌保修、0701巡访佳能、0702巡访豪洛捷、0703巡访飞利浦、0704巡访科医人、0705巡访销售、0706巡访其他、0901其他；静态名仅回退显示，不能当下拉完整枚举，下拉取真实Receipt_ProjectTable id>66。

#### W2 流程返回22键（相同子模型复用不重复计）

|模型|全部键→业务意义|格式、显示、来源|
|---|---|---|
|去/回旅途5键|startAddress出发地、startDate出发时、endAddress到达地、endDate到达时、hours小时|地点+时间全显示，hours用于完成门槛；工程师派工单旅途时间View按旅途类别|
|到达1键|arrivalDate医院到达时间|到分，全显示；GetArrivedTimeView|
|工作5键|startDate工作开始、endDate结束、hours小时、startStatus开始定位码、finishStatus结束定位码|显示时段/小时，两个位置状态合成“开始：…；结束：…”；工程师派工单工作时间View|
|曝光2键|count曝光次数、recordDate录入时间|显示“次数次”+日，TubeSliceCountTable最新一条|
|技术关闭2键|status解决状态、closeDate技术关闭时间|全显示，GetTechCloseTimeView，技术关闭时间非NULL|
|费用3键|chargeStatus收费/不收费、submitDate提交日、totalFee合计元|收费时显示总费用至两位有效小数+提交时；STD与最近ShouFeiDanTable四费相加|
|简单节点1键|text业务行|部品“单号：时间”、报告上传“文件名---UploadTime”、报告填写日期，非空才列；不是含糊未展开的自由JSON|
|全局3键|dispatchType区域派工类型、hasPartsFlow有部品、canWriteReport可写报告|控制可见/关单/报告按钮；区域派工源OnlineSupport_ServiceTable|

定位码穷尽0范围内、1范围外、2定位异常、3医院位置异常、4定位与医院位置异常，未知不贴标签。真实范围不是米制半径：后端经纬度各严格±0.05比较，边界相等视范围外；双方零/无有效坐标分别产生2/3/4，不虚构500米。

#### W3 履历（派工10键、部品9键）

|组|准确键→业务名|展示/类型/空|
|---|---|---|
|派工10|type分类、refNo号、requesterBy人员、dispatchDate派工日、solvedDate解决日、startDate出发、endDate到达、technicalClosedTime技术关闭、description描述、resultText结果|分类隐藏用于筛选；其余全显示。时间组合`派工-解决`、旅途`出发~到达`、结果`标签-技术日`；解决码已/中/未分别已解决/观察中/未解决，空未知；源API另有SolvedStatus，只用于生成标签不保留字段|
|部品9|partsName部品、partsNo编号、seriesNo序列号、captcha验证码、refNo申请号、engineer人员、type销账类型、receiveDateText申请日、usageDateText销账日|全显示，空--；PartsDeliver_DetailUsedView同设备精确ID；列表没有维修/DOA独立报告跳转|

#### W4 全部流程输入表单

|业务组、计数字段|准确travelForm键|类型格式单位、必填、默认、条件|
|---|---|---|
|旅途6键|travelType、timeType、address、traffic、receiptCount、amount|去程/回程由节点传；时间类别请选择/出发/到达，必选；地点文本必填，默认当前逆地址去中国/空格等现工具转换；到达时才显示交通/票据张数number/金额digit，出发时隐藏但出站仍传这3键；交通请选择/汽车/火车硬座/火车硬卧/火车软卧/飞机/轮船，不强制选；张数/金额选填，未设前端非负/上限|
|定位2键|出站locationDescription、locationId（闭包位置记录）|隐藏，myLocation保存后取得、复制旧LocationTable需本人login；定位未完成时旅途/到达/工作/技术关闭禁止保存，定位失败toast后手填地址仍可请求|
|到达2键|currentTimeText、linkWorkStart|当前时间预览只读，bool默认false；“到达时间即是工作开始时间”，不是可补录任意日期|
|工作2键|workTimeType、workContent|请选择/开始/结束必选；RefNo**包含N**才显示工作内容且必须（安装判定不是只TQI）；结束时警告未开始会更新最后记录|
|曝光2键|exposureCount、exposureNote|次数必填，字符串只能0-9；可0，无上限；备注多行选填|
|技术关闭9键|solvedStatus、contactName、contactPost、contactPhone、installedStatus、acceptanceStatus、acceptanceTime、reasonType、reasonDetail|状态已解决/未解决/观察中→出站已/未/中；姓名职务电话必填，默认来自最近叫修联系资料否则同设备上次技术关闭；职务院长/主任/医师/技师/工程师/其他；安装完成已完成/未完成，仅号含N；验收已验收/未验收，号含Y或N且已完成时显示；已验收必填验收时间（自由文本）；未安装/未验收必填原因类型+说明|
|技术关闭原因枚举（复用reasonType）|reasonType|商务原因、销售原因、图像质量、周边设备、培训相关事宜、代理商原因、硬件存在问题、安装延迟、软件问题、医院原因、其它，前置请选择|
|费用14键|feeIsCharge、partsFee、workFee、travelFee、otherFee、feeTotal、personInCharge、feeMemo、noChargeReason、chargeId、feeSubmitted、feeForceCharge、feeServiceType、financeProjectCode|bool收费默认服务端；四费digit元、合计只读四费相加；责任人picker必选HR部门人员；备注选填但后端零总费强制；不收费理由非Contract必填；chargeId/已提交/强制收费/服务类型/财务码隐藏，服务端defaults；有售部品首次或已收费限制可选模式，feeForceCharge隐藏radio但form值维持收费；已无收费不可再提交同无费|
|售部品8键|id、partsName、partsNo、seriesNo、captcha、quantity、unitPrice、amount|id隐，名称/PN/SN/验证码/件数显示；单价可编辑digit，amount只读数量×单价两位；**出站partPrices是每行amount，不是unitPrice**，旧售价列契约如此|
|单据选项3键|deliveryNo、displayDate、deliverer|下拉label号：日期；deliverer隐藏通知用，按actionType options API取；不编统一全部出库号|
|部品行13键|id、partsName、partsNo、seriesNo、captcha、quantity、signStatus、usageStatus、returnStatus、originalReturnMemo、usageMemo、statusValue、memo|ID隐，前6显示；statusValue依当前action取3种原状态；使用状态/说明仅返回界面追加；originalReturnMemo保留原售返分类校验，不是新状态；memo可编辑；每行quantity只读件数|
|签收物流5键|deliverWay、deliverCompany、deliverDate、deliverNo、deliverMemo|发货方式/运输公司/收货日期/货运单号/相关说明；收货日期必填，无min/max；其他选填|
|返回物流5键|returnWay、returnNo、returnAccept、returnDate、returnMemo|发货方式/单号/收货人/发货日/说明，returnDate默认今天；任何行发货时方式/人/日必填，其他状态可空|
|部品/报告附件4键|fileName、fileType、location、token|已有只读原名/地址/类型；待上传签发token隐；部品Sign签收/Comeback返回，jpg/jpeg/png/gif，使用确认不上传；新文件可删除，已有只预览不能删|
|本地报告选择3键|reportFiles[].name、path、size|原名显示、path/size隐，count9，不限制扩展；删除只从本次选择移除，未上传不改库|
|财务项目候选3键|code、name、id|取Receipt_ProjectTable id>66、Code ASC；code/name显示，选择后仅草稿，按钮确认保存才出站|

本route业务字段总计 **149**=W1 27+W2 22+派工10+部品9+旅途6+定位2+到达2+工作2+曝光2+技术9+费用14+售部品8+选项3+部品行13+双物流10+附件4+本地文件3+财务候选3。同名不同实体按各组计，技术下标/动画不计。

隐藏遗留报告popup：WXML仍含faultType/faultSubType/modelStatus/description/solution/memo六字段、附件fileName/url和关闭/预览；JS.openReportPopup也存在，但当前openHistoryItem/goReport均navigateTo独立页，未发现调用openReportPopup的可达handler，故它是**当前无入口遗留**，不把它计作已可用额外报告能力。正文不因仍有WXML就强制设计成第二套弹窗。

### 4. 筛选搜索排序与Tab

三Tab派工流程process、派工履历history、部品履历parts；后二徽标=筛后条数。派工5分类默认全开：维修TQA/TQC/TQP/TQU/TQX，点检TQD，安装TQI，巡访TQV，其它TQR；未知前缀不归其它。部品3多选默认全**不勾**但代表显示全部，选售出匹配含售，返回匹配原返/良返（不含售返），DOA匹配DOA；全不勾是全量不是空。无分页/关键词/用户排序。

**12节点可见与关单必需完整矩阵**（“必需”不代表有数据即合格）：

|节点key|可见条件|关闭必需条件|合格条件|
|---|---|---|---|
|outboundTravel旅途去程|非TQW|非TQW且非流程豁免类型|全部记录小时和>0.1小时|
|arrivalConfirm到达确认|非TQW|非TQW且非豁免|有非空arrivalDate|
|workHours工作时间|全部|非豁免所有号|累计小时>0.1|
|exposureCount曝光|BU=CT且非TQW/TQR|CT且非TQR/TQV/TQW/协同且非豁免|有count业务记录，0是合法数字文字|
|partsSign签收|hasPartsFlow|有部品始终必需，豁免类型也不免|所有单据客户签收时间非NULL后返回非空业务行|
|partsUsageConfirm使用确认|hasPartsFlow|有部品始终必需|所有行使用确认日期非NULL后返回业务行|
|partsReturn返回|hasPartsFlow|有部品始终必需|所有行分站返回_接收日期非NULL后返回业务行|
|reportUpload报告上传|非TQV/TQW/TQR/协同|非TQR/TQV/TQW/协同且非豁免|Report_AttachFileTable最近上传文件/时间非空|
|techClose技术关闭|非TQV/TQW/TQR|非TQR/TQV/TQW且非豁免|技术关闭日期或状态有业务值|
|feeSubmit费用提交|非TQV/TQR/协同（TQW可能可见）|非TQR/TQV/TQW/协同且非豁免|STD.JDEImportDate有值返回收费/无收费及时间|
|returnTravel回程|非TQW|非TQW且非豁免|累计小时>0.1|
|reportWrite报告填写|全部|非TQR/TQW/协同且非豁免（TQV普通仍必需）|TQV CustomerVisit.ReportDate，否则service_report.recorddate有值|

豁免类型精确3值：部品销售(不派工)、订购部品(暂不派工)、保修赠送(不派工)；只豁免普通节点，部品仍按有无流程要求。可见与必需有区别，例如TQV CT曝光能显示却不必需、TQW费用能显示却不必需。前端小时先四舍五入两位再>0.1，后端原decimal和>0.1，0.101等边界可能资格差异，需确认不能擅用“已录入”代替合格。

### 5. 交互操作清单

#### 全局与跨页（1-12）

1. 读取摘要`GetEngineerDispatchDetail{refNo}`→detail/canWriteReport后，流程`GetDispatchWorkflowDetail{refNo}`、同设备派工履历`GetBlackboardMaintainDispatchHistory{refNo,sApparatusId}`、部品履历`GetDispatchPartsHistory{sApparatusId,types:[]}`并行。2. 下拉重载。3. 三Tab切换。4. 五派工履历过滤。5. 三部品过滤。6. 点派工履历跳TQV计划或只读报告。7. 点用户跳CRM（按入口拦截）。8. 修改财务项目打开/读取/错误重新加载 `GetDispatchFinanceProjectOptions{refNo}`。9. 选择项目不立即写，未改变或有error时按钮禁用；确认保存 `SaveDispatchFinanceProject{refNo,originalCode,selectedCode}`，无需额外modal；后端检查本人姓名或M/S/FD、拒TEST，更新STD.SystemStatus+FinanceMessageUpdateTable日志；当前接口未验证selectedCode确在字典/未比较原code并发。10. 关闭派工（危险）：仅所有必需合格且CloseDate空显示；confirm“关闭派工/确认关闭当前派工？”，确认键“关闭派工”；`CloseDispatch{refNo}`，后台再查缺项，返回missing[]及msg，不合格保持；成功重载，已关闭幂等成功；STD.DsipatchStatus=1/CloseDate=now，TQV唯一未关闭计划同步CloseDate/status=结束。11. 已关闭报销跳转并校验本人。12. 页面返回（顶层弹层优先，最后上一层或Home）。

#### 普通流程表单与提交（13-26）

13. 按每节点+打开对应表单，非本人/已关通常无+。14. 旅途选择出发/到达、地点、到达时交通/张数/金额，保存 `SaveDispatchTravelTime{refNo,travelType,timeType,address,traffic,receiptCount,amount,locationDescription,locationId}`；前端地点/时间类别必填，服务器去/回、出发/到达枚举验证；当天同旅途类别未到达记录出发重复=更新，否则新增旅途明细表；到达更新最近未到达，没有出发提示“请先确认出发时间”。15. 到达开关是否同时工作，保存 `SaveDispatchArrivalConfirm{refNo,address,locationDescription,locationId,linkWorkStart}`；STD到达时间=服务器now；同时工作只在该RefNo工作记录总数=0时插开始（不是每天新开）。16. 工作选择开始/结束，安装内容必填，`SaveDispatchWorkTime{refNo,timeType,address,workContent,locationDescription,locationId}`；开始会补缺失到达，今日未结束工作存在就更新开始，否则新建；结束更新此RefNo最后一条**不限是否结束/日期**，无记录拒绝。TQW结束同时PrlblemSolved=1、技术关闭、ForcedClosed=1、原因库房、派工关闭。17. 曝光数字输入与备注，`SaveDispatchExposureCount{refNo,exposureCount,note}`→TubeSliceCountTable，非法字符拒，0可存。

18. 技术关闭打开默认联系资料、选择状态/职务及条件安装验收。19. 技术关闭保存 `SaveDispatchTechClose{refNo,solvedStatus,contactName,contactPost,contactPhone,installedStatus,acceptanceStatus,acceptanceTime,reasonType,reasonDetail,locationDescription,locationId}`：状态和联系人完整；N未装原因必需；N已装/Y验收号须验收状态，已验收须时间、未验收须原因类型说明。后端上次SolvedDate距现在**>=24小时**拒再次关闭，未满24可更新；STD设备解决码/ObserveYN/确认联系人/技术关闭时间，Service存在则FinishDate，否则NonService.FinishDate；N安装完成更新Installation/SaledApparatus.ToDate；只有同时含N与Y才写验收InstallationDelayHistory（保留旧AND，不自行改OR）；排队工作/技术通知。

20. 费用打开defaults `GetDispatchWorkflowDefaults{refNo}`（同接口也返回techClose）；未首次确认部品先提示“部品未使用确认！请先确认部品使用状态！”不打开。21. 费用收费/不收费选择（强制模式不能改），编辑四费/责任人/备注/无费原因。22. 售部品单价编辑自动算每行金额（数量×价），但手动四费合计另算，不把售价输入自动混同部品费。23. 费用保存 `SaveDispatchFeeSubmit{refNo,isCharge,chargeId,partsFee,workFee,travelFee,otherFee,personInCharge,memo,noChargeReason,partPrices:[{id,amount}]}`；收费必须责任人+已保存财务项目，零四费合计后端必须备注；非Contract无费必须理由；已无费再次无费拒。事务按同RefNo收费分配锁，与收费列表新增共用；仅本人未关闭；已有收费必须匹配chargeId，过期/重复拒；只改工时费而其余全不变时旧diff口径仍报“内容没有变化”（代码刻意保留旧WorkFee!=WorkFee漏项），需确认是否允许此历史行为。新增ShouFeiDan+STD提交字段；修改重置Manager_confirm/Finance_confirm和STD确认人再次发起确认，界面有“该收费已经提交，如果再次提交保存，将会重新发起区域、财务确认！”提示；PartPrices逐行金额写PartsDeliver_DetailTable.售价。

24. 报告上传选择公共file-upload-picker（count9、不筛扩展）、删除本次待传文件。25. 保存报告上传：必须有文件，并发上传 `UploadDispatchReportAttachment` form `{sessionId,refNo,originalFileName,uploader,file}`，立即关联**Report_AttachFileTable**（不是总结报告ServiceReport表）；任一失败会保留表单，已成功文件可能已落库，重试可重复上传（无本页逐个token幂等）；成功reload/关。26. 报告填写节点跳完整ReportDetail edit，TQV跳计划；不在本页旧popup填报告。

这些普通保存无额外确认modal（关闭派工除外），点抽屉“保存”即写；`travelForm.isSaving`禁重复，保存中关闭return false；失败保留输入并toast，成功reload保持滚动再关。

#### 部品签收/使用确认/分站返回（27-38）

27. 任一部品节点+后 `GetDispatchPartsWorkflowOptions{refNo,actionType}`，显示出库/发货号:日期；签收options取PartsDeliver_MainTable同RefNo的零件领用申请单号/客户签收时间/发货人，ID升序；使用确认与返回取PartsDeliver_DetailTable按发货号码+RefNo分组MAX(ID)，同RefNo，分别用使用状态确认日期或分站返回_接收日期，通知人取库管员，ID升序。28. 选单号取`GetDispatchPartsWorkflowDetail{refNo,actionType,deliveryNo}`→items、物流默认、附件：三动作明细均从PartsDeliver_DetailListView按发货号码精确取、ID升序，当前read SQL没有再附RefNo（writes会核）；签收默认物流取Main同单号，deliverDate故意空；返回状态空且UsageStatus为售未/售租时默认不返，返回物流取本单最后ID且提货标签发货的记录；照片取PartsDeliver_AttachFileTable同单号+文件种类Sign/Comeback、ID升序。失败保留/提示，不放空明细写入。29. 签收每行正常/异常选择，异常必须说明并选照片，全单收货日期必填。30. 使用确认每行原返/良返/售返/售未/DOA，售未或DOA必须说明；不显示照片上传。31. 返回每行发货/自带/不返；不返必须说明；原originalReturnMemo=售返必须填不良SN说明并照片；含发货行时returnWay/returnAccept/returnDate必填。32. 编辑签收5物流或返回5物流字段，日期仅日。33. 选照片（count9、jpg/jpeg/png/gif）。34. 删除本次待传照片。35. 打开已有照片（image preview，其他下载openDocument），无删除已存。36. 保存部品：若有新照片先 `UploadDispatchPartsAttachment` form `{sessionId,refNo,deliveryNo,attachmentKind:'Sign'|'Comeback',originalFileName,uploader,deferBinding:true,file}`→签名token；然后 `SaveDispatchPartsWorkflow{refNo,actionType,deliveryNo,deliverer,deliverWay,deliverCompany,deliverDate,deliverNo,deliverMemo,returnWay,returnNo,returnAccept,returnDate,returnMemo,attachments:[{fileName,fileType,location,token}],items:[{id,status,memo,usageStatus,originalReturnMemo}]}`。后端id必须正整数且不重复，明细RefNo+发货号必须匹配，未知状态仅与历史原状态完全相等时允许改说明；签收异常照片再验；附件凭据绑定账号/派工/单号/Sign或Comeback。37. 成功保存reload节点和履历，关抽屉；失败留表单。38. 关闭抽屉/遮罩/下拉/系统返回，保存中不能关。

三部品写实际落点：签收→Detail.部品状况/signMemo/到达分站日期，Main.运单号/发货方式/运输公司/预计到货日期/出库备注/客户签收时间/签收人，关联Sign照片并通知；使用确认→Detail.使用状态/情况说明/确认日期人，给相关发货/销售人员通知；返回→Detail.提货标签/提货不良返部品号/分站返回物流列/分站返回_接收日期=**服务器现在**/提货备注（returnDate表单已验证但当前SQL不写该值，实际输入日期与落库脱节），关联Comeback照片并通知。部品可见门槛有Main记录；写权限事务内**仅本人未关闭**，PD/特定库房账号是旧独立部品页面权限，不可套给此工单页。

公共选择器4来源actionSheet逐项定义见包内[公共上传来源契约](dispatch-report.md#upload-source-contract)：摄像头、本地相册、本地文件、聊天记录文件均保留；本页报告extensions空、部品照片4扩展，后端业务上传API不混用。

操作总计 **38**，每个编号所有分支/API已展开。没有批量选择工单、导出、打印、直接部品维修/DOA报告跳转、拨号或通用复制按钮；文件链接复制能力在独立报告页，本页只有已有附件预览。

### 6. 状态与边界场景

- 首次骨架；缺RefNo toast“缺少派工单号”后空；详情不存在/错误空“未查到派工详情/请返回列表后重新选择”，没有详情error专属重试按钮，下拉可重试。流程/两履历并行任一请求抛错可能整次detail不落；业务success=false子请求toast后该组空，不能称“无记录”一定真实。
- 流程无行“暂无记录”，履历空“暂无派工履历/暂无部品履历”；隐藏节点不是缺功能；只有isQualified满足才关，不以有一条未完成旅途认完成。小时阈值>0.1=6分钟，等于6分钟不合格；前后端取整差需验证。
- 位置GCJ02高精度请求15秒缓存有效参数，需微信scope.userLocation；坐标先存myLocation再逆解析，失败分别提示定位/保存/解析错误；`_locationRequesting`未完不准相关写，失败后手输可继续，不凭0/空值伪造到院。
- 技术关闭再次限>=24小时；日历自动签到条件服务器小时>6且<9（7/8点段），不是9:00也允许；工作/旅途日期不能用户补录，全服务器now；验收time只是字符串未格式强校验。
- 曝光非负整数字符（0可）、单据张数ParseInt失败默认0、金额ParseMoney/ParseDecimal非法默认0、未设负数业务拒绝；收费显示计算至两位，服务器decimal存储依schema，不能编精度或最大额。总额零须备注，不是所有fee必须>0。
- 报告扩展不筛，服务器未知格式.bin存，原文件名类型保留；照片严格4扩展无webp，票据绑定4个维度、无固定小时过期字段；全局HTTP大小限制未探明。
- TEST全部流程写、上传、关单被Controller拒绝。公共准入+cache阻止跨身份UI落旧数据；各普通保存没有“确认期间深快照”，不能拿数坤严格确认锁当此页现状。
- 潜在API边界：UI普通+仅本人未关，但多写API没复验；关单UI/后端本就不以本人为条件。需确认应忠实保持旧入口开放还是升级授权，设计不能自己缩到经理或放宽每个人。

### 7. Web端对照说明

|状态|旧行为vs当前具体说明|证据与确认问题|
|---|---|---|
|已还原|移动DispatchDetail12流程、本人未关+、报告本人/特殊账号已关仍可填、按N/Y号显示安装/验收、费用/部品全部条件表单在当前代码存在并贯通业务表|待移植/TQM/dispatch/DispatchDetail.html:1496-1545,1974-2299,2510-3441,4254-4342；当前JS/WXML和services|
|已还原|>0.1小时、部品全部无NULL才完成、豁免3类型、TQR/TQV/TQW/协同差异，当前关闭后台再验，不把所有号套同一流程|旧DispatchCloseDisplay/Click；当前Controller:8178-8236,8330-8412|
|已还原|技术关闭24小时限制、安装/验收AND历史、收费只改工时费不算diff、售价实际行金额，当前后端刻意保留旧口径，不能以合理性直接改|WorkflowActionService.Legacy.cs:69-161,209-325|
|部分还原/需拍板|输入返回发货日returnDate须填却实际SQL用now写分站返回_接收日期，原意是返回发货日期还是实时接收标记？设计应显示用户输入值还是解释服务器时间，需确认|当前JS:2817-2821，Service:590-622；旧DispatchDetail:3143-3180|
|部分还原/需确认|现财务项目写接口接任意selectedCode、OriginalCode仅日志，UI字典约束不能代替服务器；普通流程写未复验本人/关闭。旧Web是否有IIS/session层附加授权未查，不能断言权限全面还原|Controller:1262-1334,1339-1758与CloseDispatch；Service本人锁只费/部品|
|来源去重澄清|当前工单部品履历无DOA/部品维修深链，但本轮核PC DispatchDetail.html也未发现PartsRepairDetail/PartsDOA直接跳转。旧DOA/维修使用确认深链来自独立PartsDeliverDetail业务源，由部品包记录；不能错安成本工单页遗漏，更不能称整个DOA/维修功能不存在|当前WXML:262-301无bindtap；PC当前已读文件的链接搜索未命中；与部品组交叉核实|
|平台差异/需确认替代方案|旧报告contenteditable弹窗/文件上传改独立ReportDetail及安全文件交付；旧位置浏览器→微信GCJ02定位+当前服务；旧报销open网页改本人校验navigateTo|当前goReport/goReimburseDetail/ensureDispatchLocation；报告另包完整|
|无法确认|真实视图定位时长算法、边界0.101小时、HTTP上传限制、旅途和关闭多客户端并发、所有消息队列消费者未运行；只记录SQL依赖，不宣称线上通过|未运行范围|

#### PC权威工单的额外能力差异（不能用移动源结论覆盖）

实际读取 `D:/Project/webdatabase/TQ/DispatchDetail.html` 后确认7个Tab为：**派工信息、报修信息、派工履历、部品履历、费用履历、发票履历、球管计数**；当前本route只有**派工流程、派工履历、部品履历**。以下缺项逐条保留，能力是否重做需逐项拍板，不自行决定产品取舍。

- **PC-W1 改派未还原**：PC工具栏改派（edit）若旅途去程/到达/工作/技术关闭/曝光/回程任一步已开始，就提示“已经开始派工流程中的一个或者多个流程，不能改派！如确需更换工程师，请将这个派工做未完成关闭，重新做未完成派工！”；未开始可开EditModal。完整字段：DispatchResult处理结果（请选择、正常派工、延迟派工、收购设备、部品销售(不派工)、订购部品(暂不派工)、保修赠送(不派工)、不派工），WorkerEdit工程师分组下拉，WorkTimeEdit派工经理建议工时；隐藏RefNo/CCNo/原RequesterBy/原dispitchClass。3字段必填，无变化阻止。保存外部HandlerU.ServiceDispatchEdit{RefNo,CCNo,Worker,WorkTime,RequesterBy,dispitchClass,Result,name}，更新OnlineSupport服务工程师/建议工时、STD本人登录/建议工时，换人改Service.Engineer1与在线派工履历，结果或人员变追加OnlineSupport_区域派工履历并通知新旧工程师。当前没有改派按钮/表单/对应接口，财务项目编辑不能替代改派。证据PC:4263-4327，外部tools/HandlerU.ashx:2841-2891。
- **PC-W2 经理强制关闭未还原（危险）**：PC未关闭且Authority.indexOf(M)>-1可开forcecloseModal，已关提示“派工已经关闭！！”，非M提示“只有经理有权限强制关闭！”。唯一可写forcecloseMemo（经getHtmlText）必填；空提示“请输入强制关闭原因！”；提交按钮直接外部HandlerU.DispatchForceClose{RefNo,ForceClosedReason:encodeURI(原因)}，没有再次普通confirm，成功整页reload。外部handler置STD.ForcedClosed=1/DsipatchStatus=1/ForceClosedReason/CloseDate，TQV唯一未关闭计划同步结束。当前仅普通全流程合格关闭，TQW工作结束自动ForcedClosed=库房不等价经理手动强关；当前详情API亦没返回强关原因。证据PC:1512-1527,4235-4262；外部HandlerU:2820-2838。
- **PC-W3 部品申请入口未还原**：PC未关闭可window.open PartsOrderApply.html?RefNo=当前号，已关拒“派工已关闭！不能申请部品！”；技术关闭时间非空时GetDetail还隐藏该按钮。当前独立PartsApply页面存在，但此工单route没有预选RefNo的跳转，现PartsApply.onLoad也未消费query refNo，不能等同迁移了此操作上下文。只记录接口去向，不在本组创建领件页。证据PC:1361-1369,1602-1609。
- **PC-W4 服务确认书电子版未承接**：PCprint按钮window.open dispatch_report_prn.html?RefNo=当前号，无本按钮角色分支；文件已在外部TQ根目录定位。当前报告上传/总结报告查看不是这份电子服务确认书生成/查看，需确定微信文件交付或Web替代，不直接称已恢复。PC:1528-1531。
- **PC-W5 总结/汇报入口存在来源替代差异**：PC非TQV打开DispatchScoreDetail.html?RefNo，TQV打开DailyReport_detail.html?SApparatusID；当前非TQV只进入ReportDetail报告6字段而不是整套评分详情，TQV进入VisitPlanDetail以RefNo解析计划，不是按设备打开日报；两个目标能力/定位范围不同需确认。PC:1371-1381，目标文件均已定位，未继续扩张扫独立页。
- **PC-W6 报修信息Tab未在本route还原**：PC点击Tab调外部HandlerU.GetOnlineSupportDetailforRefNo（协同号取/前段），完整显示CCNo、受付人、受付时间、受付来源报修工程师、联系人姓名/职务/电话、故障日期、故障级别A/B/C标签、大类、小类、故障描述、专家建议、处理结果、在线专家、在线时间、标准工时、建议工时、案件性质、故障性质、SWO、厂家派单日期。当前同22字段模型在派工评分页有，但本工单没有该Tab或跳评分入口，因此不能因另页存在宣称此入口已还原。PC:1738-1786。
- **PC-W7 派工信息字段/明细部分缺失**：PC摘要独立显示区域Areae、品牌Producer、ServiceType/SystemStatus、BUe、出差人、派工人ApprovedBy__RequestDate、区域派工类别、到达确认时间、技术关闭时间、报告完成标记report、CloseDate、ForceClosedReason；当前摘要为财务项目/派工时间/出差人/责任人/ServiceType/SWO/关闭时间，区域/品牌/BU仅返回或控制、未摘要显示，ApprovedBy/RequestDate/强关原因未返回。PC工作记录表另显示工作内容/记录ID/原定位码，当前只显示工作时段/小时/定位解释，没有已填安装工作内容回显；不能说提交工作内容后可在本页看到正文。PC:1533-1618,3875-3961。
- **PC-W8 交通行程人工维护未还原**：PC旅途表有ID、旅途类别、双时间/地点、交通工具、单据数量、交通金额；AddLTdate/LTedit/LTdelete以Authority.indexOf(M)>0或S>0许可（索引0被排除是旧实际异常条件，不能自动等于>=0）。新增/改可手填DateLTCF/DateLTDD至分、AddressCF/DD、交通/票张/金额、去回类别；双日双地点必填，未改阻止；confirm“确认保存吗？”→外部HandlerU.SaveLTData{ID,strMust按上述8值&串,RefNo,EditorNew,str_old,name}。删confirm“确实要删除吗？”后execstrSQL删旅途明细并写DispatchUpdateTable，成功刷新。当前只有本人实时now出发/到达，不能人工补录/改/删已存记录。PC:3699-3873。
- **PC-W9 报告附件删除未还原（危险）**：PC Report_AttachFileTable列表原名/上传人/时间及每行删除，confirm“确实要删除吗？”，Authority含M或S才可execstrSQL按id删除，成功刷新；当前只上传新增，不列该上传节点全部附件也无删除（独立总结报告附件是另一张表）。PC:3154-3270。
- **PC-W10 曝光历史编辑未还原**：PC当前RefNo曝光表显示SliceID/slicecount/Remark/recoder/recoderdate，Sliceedit可打开原次数备注，角色判断被注释，非空数字验证后execstrSQL按SliceID更新；当前只插入并展示本单最新一条，不编辑历史。PC:3414-3574。
- **PC-W11 费用履历Tab与上下文详情入口未还原**：PC按设备ID精确查ShoufeidanDetailView，recoder_date DESC，客户端10/15/20/50分页、列可排序；显示RefNo、提交人recoder、提交日、区域确认日、状态SFstatus=Manager_advice、财务确认日、清洗备注Note1、金额FeeSUM1/开票fpsum1/到款daokuan1（均元两位），行“详情”实际转占位Building.html?RefNo=行RefNo，不能写成已可用FinanceChargesDetail（该行是旧未完成目标）。当前收费提交弹层不是同设备全部收费履历，独立财务列表不等于保留工单设备上下文。PC:4794-4954。
- **PC-W12 发票履历Tab与详情入口未还原**：PC同设备ReceiptApplyBrowView，fp_date DESC、同客户端分页；显示票号fp_no1、RefNo、申请人fp_worker、申请日fp_date、开票单位fp_danwei、内容fp_neirong、开票日fp_kaipiao_date、备注fp_memo1、金额SUMMARY1/到款IncomeAmount1（元两位），详情FinanceReceiptDetail.html?ID=行ID。当前工单无对应集合或跳转。PC:4956-5083。
- **PC-W13 球管计数Tab未还原**：PC同设备TubeSliceCountTable，recoderdate DESC、10/15/20/50分页；全列SliceID、RefNo、slicecount、Remark清洗别名Note、recoder、recoderdate。本工单曝光节点仅当前RefNo最新一条，不能替代跨工单同设备历史。PC:5092-5161。
- **PC-W14 同页区域/财务收费确认未承接**：PC收费块有区域确认AM、财务确认FD，选SFstatus=SF正常收费/DD费用待定/JS厂家结算/WS不收费，随四费/责任人/备注/售部品价、当前区域确认日MConfirm一同提交。DD待定、金额为空、部品未消账、FD前未区域确认会拼strOK，confirm变“现在确认只能保存更改，不能完成审核！确实要保存吗？”，非强制取消；外部HandlerU.ChargesAdultSave{ID,name,strAudit,SFstatus,arrayID,arrayPartF,arrayPartFee,strOK,PartsFee,ManHourFee,TravelFee,OtherFee,PersonInCharge,Note,strChange}。当前工单只费用提交/重提，没有AM/FD确认入口；审核/财务独立route主责在财务包，不因此视为同页入口还原。PC:2882-2994。

上述PC-W项是源码实读后的旧能力差异，当前149字段/38操作计数仅针对已实现route，不把旧未实现表单虚增为现能力。旧独立PartsDeliverDetail的DOA/返修路径不归入以上工单源。真实运行角色异常和确认替代方案仍需用户逐项决定。

## 源与依赖全清单

旧一级模块 **派工dispatch**：移动 `待移植/TQM/dispatch/DispatchDetail.html` 请求待移植tools/HandlerU.ashx（GetWorkFlowforRefNo、Travel/Arrival/Work/Exposure/Tech/Fee/Parts/Report/DispatchClose）、HandlerF.ashx财务项目、FilesUpload.ashx文件。PC `D:/Project/webdatabase/TQ/DispatchDetail.html`确实多引用HandlerBasic/F/U/FilesUpload等**外部tools**，不以待移植同名文件替代其未核实逻辑。

当前：DispatchDetail.js/WXML，HomeDashboardController.cs、Contracts/HomeDashboardContracts.cs、HomeDashboardDispatchTravelService.cs、HomeDashboardDispatchWorkflowActionService.cs/.Legacy.cs、DispatchPartsAttachmentTickets.cs、utils/location和cache下载；API路径和payload全部在正文。

DB对象：DispatchDetailAllView、DispatchAllBrowseView、工程师派工单旅途时间View、工程师派工单工作时间View、GetArrivedTimeView、GetTechCloseTimeView、旅途明细表、派工单每日工作时间表、STD_Table、ServiceTable、NonServiceTable、CustomerVisitTable、CustomerTable、HRPersonalInfoTable、myLocationTable、LocationTable、dz_location、SC_CalendarTable、TubeSliceCountTable、Report_AttachFileTable、service_report、ServiceReport_AttachFileTable、PartsDeliver_MainTable、PartsDeliver_DetailTable、PartsDeliver_DetailListView、PartsDeliver_DetailUsedView、PartsDeliver_AttachFileTable、ShouFeiDanTable、Receipt_ProjectTable、FinanceMessageUpdateTable、InstallationTable、SaledApparatusTable、InstallationDelayHistoryTable、GetContactFromCallCenterView、OnlineSupport_ServiceTable、SendMessageTable、a_wx_customer。

1route，149字段，38操作；源码只读证据，不代表真实用户/数据库或微信端交互已验收。
