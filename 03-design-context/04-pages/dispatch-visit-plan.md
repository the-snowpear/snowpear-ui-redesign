# 巡访计划详情资料包

基线2026-11-29当前代码，包含所有内部编辑模式与5类抽屉，不以“与CRM同类”省略。只记录业务绑定和数据源；未采样式、未运行接口/DB。旧移动源两条实际页面 `待移植/TQM/dispatch/VisitPlanDetail.html` 与 `待移植/TQM/crm/VisitPlanDetail.html`，source不同确实影响派工，不可合并抹平。

## 巡访计划详情 — `pages/Home/BlackboardPending/VisitPlanDetail/VisitPlanDetail`

### 1. 页面定位与用户目标

查看一份巡访计划及同医院基础/人员设备资料；计划可编辑、审核、小结、申请电话/实际巡访派工、维护关联F/P。核心是一份计划的客户设备、总目标/阶段目标、计划日、阻碍与措施、状态/结果，以及是否已派工。

权限分离：
- 页面读取只员工session+有效计划标识，未再套列表区域/本人权限。
- 计划编辑/小结/派工/F/P查看：申请录入姓名本人，或Authority大小写敏感含M/AS；服务端事务内复验计划录入人，非仅前端隐藏。
- 计划审核只Authority含M（前端requireAuditPermission，提交ReviewConfirmation后端），不是AS。
- 医院基础、人员、设备、第三方、采购、科室资料**独立开放给能进详情的员工**，没有套计划申请人限制；服务端约束子记录属于当前医院/计划，不把全开放等同跨医院改写。
- 已有F/P另要求其录入人本人或M/AS，新F/P可由合资格计划操作者建。

### 2. 入口与出口

入参 `visitPlanId`或`refNo`至少一个；refNo decode，visitPlanId字符串。`source=crm`仅精确小写字面匹配，其余前端转dispatch；所有requestApi再附source传后台，Controller/Policy只接受空/crm/dispatch。

入口包括点检/工单/在线派工履历TQV、CRM计划列表（source=crm）、计划审核相关详情。TQV履历尽量带visitPlanId，否则服务端按RefNo解析。Hero无RefNo才显示派工入口，有号或“电话拜访”显示只读值；不在此页打开工单流程。所有医院/人员/设备/F/P都是本页抽屉，不再注册route。普通返回上一层，短栈Home；保存计划/医院资料在本页reload，**没有统一invalidateTags/跨页list刷新标记**。CRMDetail依打开计划前自设的`_refreshAfterReturn`在返回时重查；CRM列表、CRM计划列表及已核历史入口（Home/独立点检、在线详情、工单详情）onShow只同步导航，不自动重查，不采用独立报告页的父页保存回调。

### 3. 信息模块与字段全量表

统一：只读普通空`--`，编辑空字符串；金额和数量来自数据库先转字符串，不把NULL变0；多行HTML查看rich-text，编辑`richtext.htmlToText`一层解码，未改内容`preserveHtml`原HTML保留，改过才textToHtml换行br；全部主要input/textarea maxlength=-1，不主动截长。

#### V1 计划详情与模式字段（26键，同义raw/display别名不重复计）

|业务名|准确detail键/写模式键|格式、层次、展示/编辑/必填/来源|
|---|---|---|
|计划ID|id / visitPlanId|string隐，CustomerVisitPlanView.ID，写接口必带|
|派工/类别|refNoRaw/refNo|string核心；空显示派工入口，电话拜访为字面值，真实TQV为号|
|用户|customerName|string核心头部，只读|
|设备|apparatusModel|string核心头部，空可能不参与titleLine|
|厂家|源producer→titleLine|string次头部；与BU/型号 / 拼，只读|
|BU|bu→titleLine|string次只读，服务端派工属性|
|总目标|generalTarget|HTML核心只读，TargetGeneralTable最新有效记录|
|阶段性目标（痛点）|periodicalTarget / editForm.periodicalTarget|HTML/多行核心，可改选填；TargetPeriodicalTable|
|阶段目标ID|periodicalTargetId|string隐；编辑时服务端从CustomerVisitTable重新取有效ID，无有效ID新建目标|
|计划时间|scheduleDateRaw/scheduleDate / editForm.scheduleDate|yyyy-MM-dd核心，编辑必填|
|计划状态|planStatusRaw/planStatus / resultForm.planStatus|string核心，小结必选：进行中/未来/结束/取消|
|计划完成情况|completeStatus|string核心只读，视图原值|
|阻碍|scheduleInfo / editForm.scheduleInfo|HTML核心，编辑必填|
|执行措施|scheduleObjective / editForm.scheduleObjective|HTML核心，编辑必填，实际派工WorkContent来源|
|公司意见|auditAdvice / auditForm.companyOpinion|HTML核心，审核必填|
|结果|scheduleResult / resultForm.scheduleResult|HTML核心，小结与策略不能同时空|
|策略|schedulePlan / resultForm.schedulePlan|HTML核心，小结时与结果不能同时空|
|申请人|recorderRaw/recorder|string次只读，权限比较原文，API拼写recoder|
|申请日期|recorderDate|yyyy-MM-dd次只读|
|审核时间|auditDateRaw/auditDate|yyyy-MM-dd HH:mm:ss次只读，refno派工门槛|
|汇报时间|reportDate|timestamp次只读|
|结束时间|closeDate|timestamp次只读|
|业务员|sales|string次只读，PersonInChargeSales|
|序列号|seriesNo|string次只读|
|区域|areaRaw|string隐藏，上海来源例外条件|
|设备ID|sApparatusId|string隐藏，医院ID取前8字符，关联全部panel|

计划模式view/edit/audit/result为UI模式，不是数据库PlanStatus；审核结果固定通过，没有拒绝按钮。

#### V2 医院基本信息和账户地址（15键，全部可编辑选填）

|业务名|hospitalForm/Info键|类型格式单位|物理来源/空与校验|
|---|---|---|---|
|医院级别|hospitalLevel|string selector|CustomerTable.医院级别；未定级/三甲/三乙/三级/二甲/二乙/二级/一甲/一级，含请选择空|
|医院属性|hospitalNature|string selector|医院属性；公立/民营，含空|
|年收入|annualRevenue|string整数，万元|年收入；服务端整数，未知可空，非整数拒绝|
|影像收入|imagingRevenue|string整数，万元|TotalImages；服务端整数，未知可空，非整数拒绝|
|床位数量|bedCount|string整数，张|床位数量；服务端整数，未知可空，非整数拒绝|
|门诊量|outpatientVolume|string整数，人次|TotalCilnic；服务端整数，未知可空，非整数拒绝|
|特色|hospitalSpecialty|HTML/多行|tese|
|规划|developmentPlan|HTML/多行|guihua|
|其它|otherInfo|HTML/多行|detail|
|税号|taxRegistration|string|Tax_registration，无格式校验|
|开户银行|bankDeposit|string|Bank_deposit|
|银行账号|bankAccount|string|Bank_account|
|收票电话|receiptPhone|string|Receipt_phone，非拨打按钮|
|收票地址|receiptAddress|string|Receipt_add|
|邮寄地址|postAddress|string|StreetApt|

#### V3 人员新增/编辑（17键）

|业务名|personForm键|类型/必填/来源|
|---|---|---|
|人员ID|personId|string隐，新增空、编辑必须已加载同院记录|
|姓名|name|string核心，唯一前端必填，SaledApparatusPersonTable.SAppMessageH2|
|科室|department|string selector次，SAppMessageH12|
|职务|position|string selector次，SAppMessageH13|
|联系方式1|phonePrimary|string次，SAppMessageH3，无号码格式校验|
|联系方式2|phoneSecondary|string次，SAppMessageH17|
|联系方式3|phoneTertiary|string次，SAppMessageH18|
|和公司关系分|companyRelation|string score selector，SAppMessageH5|
|项目中作用分|projectUsage|string score selector，SAppMessageH4|
|生日|birthday|yyyy-MM-dd选填可清空，SAppMessageH20|
|项目中角色|projectRole|string selector，SAppMessageH15|
|个人详细信息|detail|HTML/多行，SAppMessageH14|
|和公司关系描述|companyRelationDetail|HTML/多行，SAppMessageH6|
|相关公司/人员|relatedCompany|HTML/多行，SAppMessageH16|
|是否加微信|wechatAdded|Y已添加/N未添加/空，SAppMessageH19|
|录入人|recorder|string只读metadata，后端Recoder|
|录入时间|recorderDate|timestamp只读metadata|

人员列表卡全显示：姓名+联系方式1；科室+职务+项目角色；个人详细信息（br换行），id用于点开；其他电话/分数只在抽屉，不说不存在。

完整人员枚举：科室院办/放射科/CT/MRI/血管机/DR/核医学/手术室/超声/设备科/财务科/临床科室/其他临床科室/其他；职务院长级/主任级/科长级/医生/技术员/工程师/办事员/其他；两评分10,9,8,7,6,5,4,3,2,1,0,-2,-4,-6,-8,-10；角色决策人+推动人+叫修人、决策人+推动人、决策人+叫修人、推动人+叫修人、决策人、推动人、叫修人、信息员、无。所有selector另有请选择空，不擅自删负分。

#### V4 设备编辑（28键）

|业务名|deviceForm键|类型/格式/单位|读写/来源/条件|
|---|---|---|---|
|设备号|sApparatusId|string|核心只读，编辑范围同院前8字符|
|厂家|producer|string|只读摘要|
|BU|bu|string|只读摘要|
|型号|apparatusModel|string|只读摘要|
|序列号|sn|string|只读摘要|
|病人量/月|patientVolume|string|可编辑，未数值强制，SAppMessage2|
|级别|customerLevel|string selector|M1/M2/M3/M4/EOS(EOL)，可空，SAppMessage11|
|设备安装日|installationCompleteDate|yyyy-MM-dd|选填可清；SAppMessage20，无值才按厂家来源补|
|质保结束|warrantyEndDate|yyyy-MM-dd|选填可清；SAppMessage22，无值才按厂家来源补|
|工作站状态|workstationStatus|string|SAppMessage23；W未知/Y有/N无，默认W；仅Y显示品牌型号|
|工作站品牌|workstationBrand|string|SAppMessage24；条件可编辑，隐藏时值仍出站|
|工作站型号|workstationModel|string|SAppMessage25；工作站Y时可编辑，W/N隐藏但原值仍出站|
|主要用途|deviceUsage|HTML/多行|SAppMessage4；可编辑，完整保留换行|
|维修现状|maintenanceStatus|HTML/多行|可编辑，SAppMessage6|
|保修情况|contractType|string|可编辑，SAppMessage19|
|保修价格|maintenancePrice|string金额文本|可编辑，未强制数字/币种/精度，不补元格式|
|保修结束|contractEndDate|yyyy-MM-dd|选填可清，SAppMessage21，空时合同/厂家回退|
|维修公司|maintenanceCompany|HTML/输入text|SAppMessage9，可编辑|
|详细配置|deviceConfig|HTML/多行|可编辑，SAppMessage16|
|设备/球管经销商|dealer|string|SAppMessage14，可编辑|
|设备/球管销售员|salesPerson|string|SAppMessage15，可编辑|
|备注|memo|HTML/多行|可编辑，Other|
|球管安装日|tubeInstallationDate|yyyy-MM-dd|SAppMessage17，选填可清|
|球管当前状态|tubeStatus|string selector|SAppMessage26；高危+/高危/关注/跟进/空|
|球管曝光次数|tubeSliceCount|string整数|可编辑；变化后服务端须int，写TubeSliceCountTable；无前端非负上限|
|球管情况详细说明|tubeDetail|HTML/多行|SAppMessage18，可编辑|
|录入人|recorder|string|只读metadata|
|录入时间|recorderDate|timestamp|只读metadata|

设备列表卡显示BU+型号、厂家+TYPE+SN、维修现状+保修情况+保修结束、备注。列表源还有`type`（TYPE）只读，属于额外 **1键**；摘要表没有type输入，不能丢掉此列表展示字段。

日期回退源穷尽：SIMENS安装SIMENSCustomerTable.DelDate、质保Start_up、合同MCType/MC_End；PHILIPS安装PhilipsTQIBTable.Created_on、质保Expired_Warranty_Start、合同CSA_Type/End_Date；UNITED IMAGING安装UnitedImagingCustomerTable.warranty开始时间、质保warranty结束时间、合同保修状态/保修合同结束时间；其他SaledApparatusTable.InstallationCompleteDate/SWDate；合同优先有效合同View，空才厂家来源。设备日期1900-01-01视为空。未运行TQ验证真实列，只标代码依赖。

#### V5 F/P（17键）

|业务名|fpForm键|格式/必填/枚举|
|---|---|---|
|F/P ID|pipelineId|string隐，SIMENSPipeline_id，关联VP_id当前计划|
|成单类型|serviceType|string必选：Labor/Standard/Platinum/Tube/IBD/Spare Part/Playjob|
|F/P分级|pipelineClass|string必选：紧急/重要/一般|
|概率|progress|string必选：10%至100%每10个百分点，不能自主插0%|
|预计结单月|targetMonth|yyyy-MM必填，picker月|
|预计进单金额|benefit|string元、必填；服务端按文本保留，不限制正负/小数|
|完成方式|biddingProcedure|string必选：公开招标/电子卖场/院内议标/直接采购/待定|
|合同金额|totalMcWithVat|string decimal元、选填，去逗号后须可解析数字|
|合同开始|startDate|yyyy-MM-dd可空/清|
|合同结束|endDate|yyyy-MM-dd可空/清；代码无明确先后约束|
|医院需求|needs|HTML/多行必填|
|解决方案|scheme|HTML/多行必填|
|状态|status|string必选：完成/进行中/延迟/取消|
|延迟取消原因|reason|string，仅延迟/取消显示且必选；切其他状态清空|
|备注|remarks|HTML/多行选填|
|录入人|recorder|string只读，控制已有F/P再编辑|
|录入时间|recorderDate|timestamp只读|

原因完整14值：Lose - 丢单ISO、Lose - ISM托管医院、Lose - 设备报废、Lose - 项目取消、Lose - Warranty Issue、Lose - EOS/Producer不能维修、Lose - 设备自愈/诊断错误、Lose - 医院自行维修、Lose - 其他、Pending - 决策人变动、Pending - 意愿不急、Pending - 采购形式变化、Pending - 预算变化、Pending - 其他；均前置请选择空。

#### V6 三类医院子卡和编辑（第三方7、采购6、科室5键）

|组|全部键→业务名|读写与必填、显示规则|
|---|---|---|
|第三方|thirdCompanyId→ID；companyName→公司名称；engineer→销售/工程师；detail→简介/背景；plan→维修方案；recorder→录入人；recorderDate→录入时间|前ID隐藏，后两metadata只读，其余可改；公司/工程师至少一项非空。列表标题公司+工程师，正文简介+维修方案，foot录入人日|
|最新采购计划|purchasePlanId→ID；product→计划采购产品；budget→采购预算；memo→备注；recorder；recorderDate|产品或预算至少一项；预算自由文本，无元/数字约束。列表标题产品+预算，正文备注、foot录入人日|
|其它科室|otherDepartmentId→ID；departmentName→科室；detail→详细情况；recorder；recorderDate|科室或详情至少一项；科室CT/DR/核磁/血管机/核医学/手术室/超声/介入，含空。列表标题科室、正文详情、foot人日|

三类都可新增/编辑，没有删除；既有ID不存在/不属当前院必须失败，不悄悄改成新增。

#### V7 派工抽屉（3键）

`dispatchMode`=phone电话拜访/refno派工（默认phone）；`dispatchDraftRefNo`生成号（dispatch来源可手改、crm只读）；`financeProjectCode`财务项目（仅source=crm显示，选项含code/name，空可由服务端旧select口径保存）。警告文本warningMessage只读反馈不计业务字段。

本route业务字段 **125**=V1 26+医院15+人员17+设备28+列表TYPE1+F/P17+第三方7+采购6+科室5+派工3；raw/display/模式下同语义字段不重复算，id保留为所属实体业务标识。

### 4. 筛选搜索排序与Tab

三Tab计划详情plan、医院信息hospital、人员设备people；没有全文搜索/分页/用户排序。详情按id或refNo定位。医院panel按当前设备前8字符医院ID聚合，不能仅本台设备：人员按客户ID等值、姓名升序；设备SApparatusID客户前缀、BU升序；第三方设备号客户前缀、公司名升序；采购客户ID等值、录入时间排序；其它科室客户ID范围按当前ReadSql。各列表都有计数，空“暂无相关记录”。没有把所有医院资料折成一个不明“相关信息”。

派工门槛：已有任何RefNo（包括电话拜访）禁止再派；refno模式CRM必须已审核；dispatch来源区域上海可未审核，其余须审核；电话模式不要求审核。草稿4类阻断全部展开：同院今天存在巡访（审批意见NULL或同意）、本人同院未关闭、本人同院未确认、被派工申请人所有未关闭派工>10；任一警告不生成号、保存disabled，重新获取可重试。不是可忽略的温馨提示。

CRM财务项目全字典Receipt_ProjectTable fpxm_id>66、Code ASC；默认用serviceTypeSAView厂家/保修推0701佳能、0702豪洛捷、0703飞利浦、0704科医人、0706其他或0709兜底代码（若不在字典则空），按实际ResolveVisitFinanceProject，不照搬工单的全部财务项目。

### 5. 交互操作清单

1. 首次加载详情并医院panel。2. 详情失败重新加载。3. panel失败重新加载。4. 三Tab切换。5. 编辑模式（权限不符toast“只有申请者本人或者经理及文员有权限操作”）。6. 编辑保存：计划日/阻碍/措施非空，`SaveBlackboardVisitPlanEdit{visitPlanId,refNo,periodicalTarget,scheduleDate,scheduleInfo,scheduleObjective,source}`；服务端维护阶段目标、写计划、日志；成功重新读并回view，“所有值未修改”保持模式。7. 审核模式。8. 审核保存（危险）：公司意见非空，`/api/ReviewConfirmation/SaveVisitPlanAudit{id,auditResult:'通过',companyOpinion,auditAdvice,auditOpinion,opinion,remark,remarks,source}`（后6意见别名同文，不能视为7独立输入）；无拒绝项，成功reload。9. 小结模式。10. 小结状态选择（已派工选取消当场拒绝）。11. 小结保存：结果/策略至少其一+状态必选，`SaveBlackboardVisitPlanResult{visitPlanId,refNo,scheduleResult,schedulePlan,planStatus,source}`；非真实TQV且结果策略都非空后端强制结束；更新ReportDate；真实TQV且申请人本人填小结回写STD.report=1。12. 取消编辑/审核/小结，还原原草稿。

13. 无号点击派工入口。14. 切电话拜访/派工；不满足审核/上海来源门槛提示，不打开实际号。15. 获取/重新获取草稿号及警告 `GetBlackboardVisitPlanDispatchDraft{visitPlanId,refNo,source}`。16. CRM选择财务项目或dispatch修改号。17. 保存派工（核心）：确认“确认保存派工吗？”，`SaveBlackboardVisitPlanDispatch{visitPlanId,refNo,dispatchMode,dispatchRefNo,financeProjectCode,source}`；phone写CustomerVisit.RefNo=电话拜访并记录日志；refno事务重新读取计划、校验草稿4警告、编号排他锁，再写NonServiceTable（PlanID）和计划RefNo，若AuditAdvice包含“派工”则自动审批NonService并生成STD，source决定LoginName/财务项目/通知对象与文案，不同来源不可合并。18. 关闭派工抽屉。

19. 打开F/P（按计划权限）。20. F/P各selector/日期输入联动（非延迟取消清原因）。21. 保存F/P：9必填类型/等级/概率/月/预计额/完成方式/需求/方案/状态，延迟取消原因必填、合同金额可解析；`SaveBlackboardVisitPlanFp`出站V5除只读人日外全部键+visitPlanId/refNo/source；新增或更新SIMENSPipelineTable并VP_id关联、写变更日志；success关，未修改留开。22. 关闭F/P。

23. 医院基本“添加修改”。24. 保存医院15字段 `SaveBlackboardVisitPlanHospitalInfo{visitPlanId,refNo,source,...V2}`，无需计划操作者角色；更新CustomerTable及日志，成功刷新panel。25. 取消医院编辑还原。

26. 新增人员。27. 点击人员读详情（必须同院有效personId，失败关抽屉）。28. 修改人员selector/日期/3联系方式/HTML字段。29. 保存人员 `SaveBlackboardVisitPlanPerson{visitPlanId,refNo,source,...V3可写字段}`，姓名非空，成功关并reload全部；未改不关。30. 取消人员。

31. 点击设备拉同院设备详情。32. 修改设备全部V4可写字段，工作站Y才显示品牌型号；日期可清，型号厂家只读。33. 保存设备 `SaveBlackboardVisitPlanDevice{visitPlanId,refNo,source,sApparatusId,...V4可写字段}`，写SaledApparatusMessageTable（无则插），曝光变化写TubeSliceCountTable，成功关/reload，未改保留。34. 取消设备。

35. 新增/点击第三方（内部模式create/edit）。36. 保存第三方 `{thirdCompanyId,companyName,engineer,detail,plan}`+定位/source，至少公司或人一项，更新SaledApparatusThirdCompanyTable。37. 新增/点击采购计划。38. 保存采购 `{purchasePlanId,product,budget,memo}`+定位/source，更新PurchasePlanTable。39. 新增/点击其它科室。40. 保存科室 `{otherDepartmentId,departmentName,detail}`+定位/source，更新OtherDepartmentTable。41. 取消三类资料弹窗。42. 清空可选日期（生日、设备4日期、F/P双日，白名单限制）。43. 系统返回/遮罩/关闭/下拉先关闭顶层抽屉，保存中不关；最后页面返回。**43项**，普通字段input事件不另计；无拨打、复制、附件、批量删除。

除另明审核外所有动作API前缀`/api/HomeDashboard/`，由requestApi补source；保存均统一确认标题“确认”，正文默认“确认保存吗？”，保存/取消，派工例外上述文案；`_confirmingSave`覆盖确认且session未变才放行，isSaving*锁网络，失败保留当前编辑。医院子资料保存权限与计划独立，不因为按钮存在就说只能本人。

### 6. 状态与边界场景

- 准入withPageAuth后再ensureAuthorization；员工session失效统一处理；详情和panel各独立error/retry，panel未加载禁新增与基本编辑；打开子抽屉网络失败关闭，防空详情保存。
- 单个页面只保持一种抽屉，打开其他会关原；保存中拒绝关闭；没有未保存草稿确认，取消丢编辑。确认锁检查身份，但未遍历每个变更字段快照，不能声称跨所有抽屉任意变更已深冻结。
- 医院收入/床位/门诊后端整数，允许空、不主动拒负数；F/P benefit文本，合同额decimal可负、无前端精度限制；预计月必须可解析；合同日期有效但没有排序约束；设备曝光次数变化后int，不编只能非负。
- 日期可清、1900-01-01按空；所有主要长字段不限长，HTML未改保留原样，文字改动转安全实体+br，避免其它字段保存顺带损失原HTML。
- 子记录已删除/跨院ID必须失败，不改成新增；后台事务UPDLOCK计划防并发旧状态派工/取消；CRM号只读并必须等于新草稿、号已占用拒绝。dispatch允许手填编号但后端仍查重复和警告。
- 有RefNo不能取消计划；非真实TQV的小结双值都填会强制结束，选择“进行中”不保证最终状态仍进行中，这是服务端真实规则。

### 7. Web端对照说明

|状态|旧行为vs当前逐项|证据/需确认|
|---|---|---|
|已还原|dispatch/CRM两旧页计划/医院/人员设备3Tab、编辑小结、F/P与医院全部子弹层，现一个route以source保留差别；不是只计划字段还原|旧dispatch:1251-1458,1468-2056,2103后；旧crm:1307-1519,1537后；现JS/WXML完整字段V1-V7|
|已还原|计划本人/M/AS，审核M，已有F/P录入人/M/AS；医院资料独立开放；现Policy和Repository同样分离且同院校验|旧EditClick/FPClick/BasicEdit；现Policy:13-50、Repository各Save|
|已还原|电话拜访与真实派工、上海dispatch未审核例外，CRM审核和财务项目；4草稿阻断和>10真实阈值；现服务端再次核验且按source通知|旧DRplanRefNo/DRplanRefNoSave；现Repository.cs:214-331、.Dispatch.cs:63-163|
|已还原|设备日期/合同厂家回退、工作站条件字段、曝光新增记录、全部负分/角色枚举保留；NULL不默认0|ReadSql与Repository厂家helpers；现JS:86-146,385-494|
|部分还原/需确认|旧医院资料contenteditable保留HTML编辑能力，现rich-text查看+纯文本编辑，未改保留HTML；改变正文会转br，不提供插图/富文本工具，需确认是否接受平台替代|richtext.js:9-35；旧页面getHtmlText/encodeURI|
|新增功能|当前计划详情有审核模式直调ReviewConfirmation SaveVisitPlanAudit（旧两个VisitPlanDetail是否具同页审核入口需进一步按旧按钮核对，本轮只定位旧计划审核独立页），不能把它默认为旧同页操作|现JS:1662-1787；审核入口由旧Audit域另包主责|
|已核实的跨页协议|保存仅刷新本页；CRMDetail依自有返回标记重查，CRM列表/计划列表及Home点检、独立点检、在线详情、工单详情返回不自动重查。source未传默认dispatch，仍影响历史巡访的电话/派工资格；不据此改变业务|各Save reload；CRMDetail.js:2243-2263；历史入口onShow：Home/BlackboardPending/Detail/Detail.js:537-539、Dispatch/MaintainDetail/MaintainDetail.js:516-518、Home/OnlineSupportList/Detail/Detail.js:404-406、Home/DispatchDetail/DispatchDetail.js:1570-1572；onLoad:882、requestApi:934。真实栈体验未运行|
|无法确认|真实schema、历史无效ID/1900日期样本、负额是否业务允许、预算自由文本单位/币种均未查TQ；不替产品升级成必填或正数|静态范围|

## 源和数据库依赖全清单

旧一级模块 **派工dispatch、CRM crm**：两VisitPlanDetail.html；实际移动handlers取待移植版HandlerU（详情/DRplanRefNo；dispatch派工保存）、HandlerT（总目标/计划/结果/医院/人/设备/CRM派工保存）、HandlerTemp（SIMENSPipelineAddSave）、HandlerF（CRM财务项目）、Handler（身份）。不能因同名把外部tools替代。

当前Controller.HomeDashboard/GetBlackboardVisitPlan* + Contracts.HomeDashboardContracts；Services/HomeDashboard/HomeDashboardVisitPlanRepository.cs、.Policy.cs、.ReadSql.cs、.Dispatch.cs。依赖对象：CustomerVisitPlanView、CustomerVisitTable、TargetGeneralTable、TargetPeriodicalTable、SaledApparatusMessageUpdateTable、HRPersonalInfoTable、NonServiceTable、STD_Table、SendMessageTable、CustomerTable、FunnelPipelineView、SIMENSPipelineTable、SaledApparatusPersonTable、SaledApparatusMessageTable、SaledApparatusMessageView、TubeSliceCountTable、有效合同View、SIMENSCustomerTable、PhilipsTQIBTable、UnitedImagingCustomerTable、SaledApparatusTable、SaledApparatusThirdCompanyTable、PurchasePlanTable、OtherDepartmentTable、Receipt_ProjectTable、serviceTypeSAView。只提依赖不宣称数据库存在性已实测。

1route，125业务字段，43操作；未运行前后端、真实权限、并发提交或旧移动/IIS会话。
