# CRM详情完整字段契约（非独立route）

本文件展开 `/pages/CRM/CRMDetail/CRMDetail` 第3节。来源 `Controllers/Contracts/CRMDetailContracts.cs:30-205`、`Contracts/CRMContracts.cs:3-131`、`Services/CRM/CRMDetailService.Read.cs:181-475`、`Write.cs:143-316`、`pages/CRM/CRMDetail/CRMDetail.js:166-264,1267-1548`；旧来源仓库 `待移植/TQM/crm/CRMDetail.html`、`待移植/tools/HandlerT.ashx:1570-1792`、`HandlerU.ashx:2353-2364`。

## 公共数据和文本规则

P0=身份/主键，P1=主要业务，P2=元数据。API所有值为string；日期展示yyyy-MM-dd、记录时间yyyy-MM-dd HH:mm:ss。普通空/NULL→空串→“--”；不把占位符写入。以下除标只读，打开对应表单可编辑；无应用层长度上限（WXML输入/textarea maxlength=-1，后端参数NVARCHAR(MAX)），实际数据库列容量未查；不能据此断言任意长文数据库必能写入。

富文本历史显示去script/style/tag并解一层实体，br/div/p变换行；编辑textarea保留行尾换行。未改文本 `preserveOriginalText`原样回交旧存储值；改过人员/设备/第三方长文HTML转义并将换行变br；医院长文改后交纯文本；新增记录另用sanitizeMultiline去标签/实体保换行。接口数据、本页可见文本和存库形式三者不能混为一谈。

## 设备概览 detail（只读19键）

|业务中文/API键 ← 视图列|格式/优先级|显示位置/差异|
|---|---|---|
|内部ID id ← SApparatusID|string P0|不另显示|
|设备编号 sApparatusId ← SApparatusID|string P0|顶部/概览/路由|
|客户 customerName ← CustomerName|string P0|顶部/概览|
|机型SN modelSN ← ModelSN|string P1|概览与型号合并|
|设备型号 apparatusModel ← ApparatusModel|string P1|顶部/概览|
|厂家 producer ← Producer|string P1|概览与type合并|
|类型 type ← TYPE|string P1|概览|
|授权 authorization ← shouquan|string P1|概览；目标编辑另取目标行|
|关注 attention ← guanzhudu|string P1|概览|
|责任人 worker ← PersonInChargeSales|string P1|顶部meta/概览|
|维修现状 maintenanceStatus ← 维修情况|长文 P1|顶部meta|
|事件级别 itemClass ← Class|string P1|概览|
|区域 area ← Area|string P1|概览区域合并|
|省份 region ← Region|string P1|概览区域合并|
|城市 city ← City|string P1|概览区域合并|
|保修类型 warrantyType ← 保修类型|string P1|概览|
|最近结果 scheduleResult ← ScheduleResult|长文 P1|概览|
|后续策略 schedulePlan ← SchedulePlan|长文 P1|概览|
|更新 updateDate ← Date|date P2|顶部meta|

源CustomerRelationMannageView1按设备精确TOP1，无记录仍返回设备id壳，不阻断旧医院资料读取。概览是当前新增整合模块，不当作旧详情准入条件。

## 设备目标 targetList（同院所有未结束设备目标）

|业务中文/API键 ← TargetGeneralView列|格式/优先级|展示/编辑/必填|
|---|---|---|
|目标ID id ← id|string P0|隐藏定位，不能用前端target-合成id提交|
|设备编号 sApparatusId ← SApparatusID|string P0|卡厂家行/隐藏提交|
|设备型号 apparatusModel ← ApparatusModel|string P1|卡标题/隐藏提交|
|厂家 producer ← Producer|string P1|卡厂家行|
|BU bu ← BU|string P1|卡厂家行|
|总目标 generalTarget ← GeneralTarget|input P1|卡可见、表单必填|
|授权 authorization ← shouquan|input P1|卡/表单必填；修改有额外权限|
|关注度 attention ← guanzhudu|picker P1|卡/表单必选A/B/C/D|
|预计目标达成日期 formulateDate ← FormulateDate|date P1|仅编辑表单显示；可空|
|目标状态 completeStatus ← CompleteStatus|picker P1|仅编辑表单；进行中/完成/变更/取消；新目标未选默认进行中|
|责任销售 worker ← PersonInChargeSales|string P1|隐藏回传personInChargeSales；后端不信任它做权限|

只取SApparatusID LIKE前8位客户号+'%'，CompleteDate IS NULL（列存在时），FormulateDate DESC。卡片不显示日期/状态，但抽屉显示，不可遗漏。隐藏原快照originalFormulateDate/originalGeneralTarget/originalCompleteStatus/originalAuthorization/originalAttention随请求，服务端实际读库判变更。授权/关注权限为Authority含M/S或真实目标视图Worker==当前姓名；总目标修改本身无此角色限制。

## 计划列表 visitPlans（按当前活动设备）

|业务名/API键 ← CustomerVisitPlanView列|格式/优先级|显示条件|
|---|---|---|
|计划ID id ← ID|string P0|卡必显ID、导航优先|
|RefNo refNo ← RefNo|string P0|非空才显；可能只是电话记录/碰单类别|
|申请人 recoder ← Recoder|string P1|必显|
|用户 customerName ← CustomerName|string P1|API有，本详情卡不另列|
|型号 apparatusModel ← ApparatusModel|string P1|API有，卡区域当前设备label而非每卡列|
|阶段性目标 periodicalTarget ← PeriodicalTarget1/PeriodicalTarget|长文 P1|非空才显|
|阻碍 scheduleInfo ← ScheduleInfo1/ScheduleInfo|长文 P1|必显占位|
|执行措施 scheduleObjective ← ScheduleObjective1/ScheduleObjective|长文 P1|必显|
|公司意见 auditAdvice ← AuditAdvice1/AuditAdvice|长文 P1|非空才显|
|结果 scheduleResult ← ScheduleResult1/ScheduleResult|长文 P1|非空才显|
|策略 schedulePlan ← SchedulePlan1/SchedulePlan|长文 P1|非空才显|
|状态 planStatus ← PlanStatus|string P1|标签/本地多选过滤|
|区域 area ← Area|string P2|API有未显示|
|省份 region ← Region|string P2|API有未显示|
|BU bu ← BU|string P2|API有未显示|
|厂家 producer ← Producer|string P2|API有未显示|
|申请时间 recoderDate ← RecoderDate|timestamp P2|必显|
|计划时间 scheduleDate ← ScheduleDate1/ScheduleDate|date P1|必显|
|结束时间 closeDate ← CloseDate|timestamp P1|非空才显|

源按设备精确，ScheduleDate DESC,RefNo DESC,ID DESC，无服务端分页（取完整详情嵌套集合）。同院目标点选可切活动设备，只刷新计划区，不替换医院/人员数据；4状态筛选进行中默认选中/结束未来取消默认关，全不选显示全部，多重状态按包含OR，不强行互斥。

## 医院信息 hospitalInfo（15编辑字段+CustomerId）

|业务中文/API键 ← CustomerTable列|类型/单位/优先级|必填/展示|
|---|---|---|
|医院编号 customerId ← CustomerID|string P0|API定位，不作表单|
|医院等级 hospitalLevel ← 医院级别|picker P1|可空；未定级/三甲/三乙/三级/二甲/二乙/二级/一甲/一级|
|医院属性 hospitalNature ← 医院属性|picker P1|可空；公立/民营|
|医院年收入 annualRevenue ← 年收入|int，千万元 P1|可空；允许负整数，非医院目录的非负规则|
|影像科年收入 imagingRevenue ← TotalImages|int，千万元 P1|可空|
|床位数 bedCount ← 床位数量|int，张 P1|可空|
|门诊量 outpatientVolume ← TotalCilnic|int，人次 P1|可空；周期源码未明|
|医院特色 hospitalSpecialty ← tese|textarea P1|可空|
|发展规划 developmentPlan ← guihua|textarea P1|可空|
|其它 otherInfo ← detail|textarea P2|可空|
|账户税号 taxRegistration ← Tax_registration|input P1|可空，无税务至少一项规则|
|开户银行 bankDeposit ← Bank_deposit|input P1|可空|
|银行账号 bankAccount ← Bank_account|input P1|字符串保留0|
|账户电话 receiptPhone ← Receipt_phone|input P1|可空|
|账户地址 receiptAddress ← Receipt_add|input P1|可空；历史HTML显示清洗|
|邮寄地址 postAddress ← StreetApt|input P1|可空|

源按设备前8位CustomerID精确，不另看AccountIF；同列可由Other客户资料页维护，但单位/校验呈现不同，不能合并为一套假定规则。

## 人员 persons（14编辑字段+3记录键）

|业务中文/API键 ← SaledApparatusPersonTable列|类型/优先级|表单/卡片/候选|
|---|---|---|
|人员ID id/personId ← SAppPerson_id|string P0|隐藏；新建空→INSERT|
|姓名 name ← SAppMessageH2|input P0|唯一必填；与电话1合并卡标题|
|科室 department ← SAppMessageH12|picker P1|卡副题；院办/放射科/CT/MRI/血管机/DR/核医学/手术室/超声/设备科/财务科/临床科室/其他临床科室/其他|
|职务 position ← SAppMessageH13|picker P1|卡副题；院长级/主任级/科长级/医生/技术员/工程师/办事员/其他|
|生日 birthday ← SAppMessageH20|date P1|可空，选择yyyy-MM-dd|
|联系方式1 phonePrimary ← SAppMessageH3|input P1|卡标题/抽屉|
|联系方式2 phoneSecondary ← SAppMessageH17|input P1|抽屉|
|联系方式3 phoneTertiary ← SAppMessageH18|input P1|抽屉|
|是否添加微信 wechatAdded ← SAppMessageH19|picker P1|显示已添加/未添加，保存Y/N；空也允许|
|和公司关系 projectUsage ← SAppMessageH5|picker P1|10/9/8/7/6/5/4/3/2/1/0/-2/-4/-6/-8/-10；API去空格|
|项目中作用 influence ← SAppMessageH4|picker P1|相同精确评分候选；名称不能与projectUsage交换|
|项目中角色 projectRole ← SAppMessageH15|picker P1|卡副题；决策人+推动人+叫修人/决策人+推动人/决策人+叫修人/推动人+叫修人/决策人/推动人/叫修人/信息员/无|
|联系人个人详细信息 detail ← SAppMessageH14|textarea P1|卡summary清洗，抽屉完整|
|联系人和公司关系描述 companyRelation ← SAppMessageH6|textarea P1|抽屉|
|常联系公司/人 relatedCompany ← SAppMessageH16|textarea P1|提示与该联系人关系较好、和医院有业务往来的公司或人员|
|记录人 recoder ← Recoder/Recorder|string P2|编辑抽屉meta“姓名于日期提交”|
|记录时间 recoderDate ← RecoderDate/Recoddate/RecorderDate|timestamp P2|抽屉meta|

按CustomerID精确，SAppMessageH2 ASC；无分页。普通历史未知picker值仍可显示原文，前端非选项时不强制清掉；服务端除姓名必填不校验评分/角色集合，数据库接受情况未测。

## 设备 devices（21编辑字段+8只读键/元数据）

|业务中文/API键 ← SaledApparatusMessageView/物理表列|类型/单位/优先级|展示/编辑规则|
|---|---|---|
|设备编号 sApparatusId ← SApparatusID|string P0|只读隐藏目标|
|BU bu ← BU|string P1|卡标题|
|型号 apparatusModel ← ApparatusModel|string P1|卡标题|
|厂家 producer ← Producer|string P1|卡副题|
|类型 type ← TYPE|string P1|卡副题|
|SN sn ← SN|string P0|卡副题，不编辑序列号|
|设备病人量(月) patientVolume ← SAppMessage2|input P1|文本，非服务端数字限制|
|级别 customerLevel ← SAppMessage11|picker P1|M1/M2/M3/M4/EOS(EOL)|
|设备安装时间 installationCompleteDate ← SAppMessage20|input日期 P1|旧录入文本方式，后端解析year≥1753；可空|
|设备质保结束时间 warrantyEndDate ← SAppMessage22|input日期 P1|可空|
|工作站情况 workstationStatus ← SAppMessage23|radio P1|W未知/Y有/N无；默认W|
|工作站品牌 workstationBrand ← SAppMessage24|input P1|仅Y显示，切W/N保留原值仍提交|
|工作站型号 workstationModel ← SAppMessage25|input P1|仅Y显示，保留逻辑相同|
|设备主要用途 deviceUsage ← SAppMessage4|textarea P1|可空|
|设备维修现状 maintenanceStatus ← SAppMessage6|textarea P1|卡summary/抽屉|
|保修情况 contractType ← SAppMessage19|input P1|卡summary/抽屉|
|保修价格 maintenancePrice ← SAppMessage7|input P1|无强制金额单位/精度，不擅加元|
|保修结束时间 contractEndDate ← SAppMessage21|input日期 P1|卡summary/抽屉|
|第三方保修公司 maintenanceCompany ← SAppMessage9|textarea P1|可空|
|设备详细配置 deviceConfig ← SAppMessage16|textarea P1|可空|
|设备或者球管经销商 dealer ← SAppMessage14|input P1|可空|
|设备或球管销售员 salesPerson ← SAppMessage15|input P1|可空|
|备注 memo ← Other|textarea P2|可空|
|球管安装时间 tubeInstallationDate ← SAppMessage17|input日期 P1|可空|
|球管当前状态 tubeStatus ← SAppMessage26|picker P1|高危+/高危/关注/跟进|
|球管当前曝光次数 tubeSliceCount ← SAppMessage3|input P1|文本；变更还插TubeSliceCountTable，不擅限制非负|
|球管情况详细说明 tubeDetail ← SAppMessage18|textarea P1|可空|
|记录人 recoder ← m.Recoder|string P2|抽屉meta|
|记录时间 recoderDate ← m.Recoddate|timestamp P2|抽屉meta|

按同院SApparatusID前8位LIKE，BU ASC；物理SaledApparatusMessageTable OUTER APPLY TOP1 SAppMessage_id DESC取记录人日期。该表完整列出21编辑字段及8个只读身份/录入元数据字段，共29个API键。

打开设备编辑会单独GetCRMDeviceInfo：空曝光从TubeSliceCountTable TOP1（无排序）补；空安装日期SIMENS DelDate/PHILIPS Created_on/联影warranty开始时间/其它SaledApparatus.InstallationCompleteDate；空合同结束先有效合同View最后一行，再SIMENS MC_End/PHILIPS End_Date/联影保修合同结束时间；空质保结束SIMENS Start_up/PHILIPS Expired_Warranty_Start/联影warranty结束时间/其它SWDate。仅建议回填，不自动存；原列表值保留用于变更比较。

## 第三方信息 thirdCompanies

id/thirdCompanyId ← ThirdCompany_id（P0隐藏）；公司名称companyName ← ThirdCompanyName（input P1，卡标题）；销售/工程师engineer ← ThirdCompanyEngneer（input P1，卡标题）；该公司简介/背景detail ← ThirdCompanyDetail（textarea P1，卡正文）；该公司维修方案plan ← ThirdCompanyPlan（textarea P1，卡正文）；记录人recoder（P2）；记录时间recoderDate（timestamp P2）。公司名称/工程师至少一项；两长文可空。源SaledApparatusThirdCompanyTable按同院设备前缀LIKE，ThirdCompanyName ASC，记录人时间卡footer+抽屉meta。

## 最新采购计划 purchasePlans

id/purchasePlanId ← PurchasePlan_id（P0隐藏）；计划采购产品product ← PurchaseProduct（input P1，卡标题）；采购预算budget ← PurchaseBudged（input文本 P1，卡标题，单位未明不编金额）；备注memo ← PurchaseMemo（textarea P1，卡正文）；recoder（P2）；recoderDate（timestamp P2）。产品或预算至少一项；源PurchasePlanTable CustomerID精确，RecoderDate DESC。无删除/采购单审批动作。

## 其他科室 otherDepartments

id/otherDepartmentId ← OtherDepartment_id（P0隐藏）；科室名称departmentName ← OtherDepartment（picker P1，卡标题）；科室详细情况detail ← OtherDepartmentDetail（textarea P1，卡正文）；recoder（P2）；recoderDate（timestamp P2）。科室名或情况至少一项；候选CT/DR/核磁/血管机/核医学/手术室/超声/介入，历史未知值原样显示。源OtherDepartmentTable CustomerID精确，RecoderDate DESC。

## 新增记录 recordForm（8可见字段+3隐藏关联）

|业务中文/API键|类型/优先级|必填/联动|
|---|---|---|
|设备型号 sApparatusId/modelLabel|picker P0|必选；候选targetRows同院未结束设备，value=设备ID、label=型号|
|记录类别 type|phone/recode P1|默认phone电话记录；recode碰单，后端RefNo存中文类别|
|阶段性目标（痛点） periodicalTarget|input P1|可空，选型号GetCRMPeriodicalTarget取最新目标|
|阻碍（关键人、权利人） scheduleInfo|textarea P1|必填；提示老大/副院长/科长/主任/其他人情况|
|具体执行措施（价值和愿景） scheduleObjective|textarea P1|必填；提示痛点、拜访准备/医院建议/公司优势|
|公司意见 auditAdvice|textarea P1|可空|
|结果 scheduleResult|textarea P1|必填；关键人态度/实际情况/需求|
|策略 schedulePlan|textarea P1|可空；后续对策/合理化想法|
|旧阶段性目标 periodicalTargetOld|隐藏string P2|与加载值比较|
|阶段性目标ID periodicalTargetId|隐藏string P0|未变则复用；改变插新目标|
|详情入口设备 detailSApparatusId|隐藏string P0|服务端校验选设备与详情设备前8位同院|

日期/录入人/状态不让用户填：ScheduleDate/RecoderDate=当前时间，Recoder=真实会话姓名，status=结束，RefNo=电话记录/碰单。空阶段性目标令关联ID NULL；非空有变化插TargetPeriodicalTable并关联，未变无ID时后端查最新ID；CustomerVisitTable与SaledApparatusMessageUpdateTable事务写入。
