# 派工评分资料包

基线2026-11-29当前代码。旧移动源与PC源分别记录，不把移动端被注释的评分弹层当成PC也停用。未运行服务/写DB，未采样式。

## 派工评分 — `pages/Dispatch/DispatchScoreBrowse/DispatchScoreBrowse`

### 1. 页面定位与用户目标

员工按区域、人员、报告/评分状况查派工总结，读报告、流程、报修、已有评分；可修改报告及上传附件者另受报告权限限制，当前**三个评分按钮只有占位toast，没有可填写评分表单**。一秒核心是客户、RefNo、工程师、报告/三种评分时间，统计模式看人/次数/技术/综合/总分。

列表权限：Authority大小写敏感含GM/GS/FD/TP全国；否则含AS/M限本负责区域，区域picker锁定；其余本人RequesterBy LIKE姓名，人员下拉仅本人无All。报告编辑/上传另为含M/S/TP或RequesterBy=本人姓名（大小写不敏感）；不是所有能查的人都能改。详情读取只员工session+RefNo，Service未将列表范围再加详情查询。

### 2. 入口与出口

Home派工“派工评分”，无query，初始只加载筛选项、不自动查列表。搜索/统计/4Tab详情都内部弹层，无独立注册score详情route。点卡按RefNo调API，所有详情都留本页；返回优先关详情再筛选，最后navigateBack，无短栈兜底。报告保存后只刷新当前详情，**不重载列表**；附件上传即关联，不等报告保存。

### 3. 信息模块与字段全量表

#### 列表与统计

|组|业务名与准确键|格式、信息层级、显示/编辑/空值|
|---|---|---|
|列表13键|`refNo`单号、`requesterBy`工程师、`customerName`用户（API cusName）、`model`机型、`dispatchDate`派工时间、`recordDate`报告时间、`reviewDate`报告评分时间、`approveDate`技术评分时间、`managerScoreDate`综合评分时间、`appId`设备ID、`area`区域、`bu`BU、`hasScore`已有任一评分标识|前9键显示；3评分时间仅非空显示；appId/area/bu隐藏；hasScore派生任意ReviewDate/审批时间/MangerScoreDate非空。日期后端到秒、前端去秒到分；空普通值空字符串，customerName空回退refNo；非编辑|
|统计5键|`name`姓名、`count`次数、`techScore`技术、`zongHeScore`综合、`totalScore`总分|全显示，number；非法数字转0；最后summaryTotal追加合计，`_isTotal`技术标志；摘要条数包含合计行，不是实际工程师人数|

#### 详情各组字段

全部动态详情字段来自返回header/report/support/score字典，日期displayValue到分，报修日期displayDateOnly只日，空保留空字符串而非统一--。`detailPermissions`和门控另在操作章节。

|组及数量|业务名→准确前端/源键|格式/层级/编辑规则|
|---|---|---|
|概要10键|工程师→header.RequesterBy；用户→CusName；设备→Model/Modele/ApparatusModel；派工时间→DispatchDate；区域→Area；BU→BU；设备ID→AppID；SWO→SWO；关闭时间→CloseDate；强制关闭→ForcedClosed|前8核心/次要只读；CloseDate仅非空追加；ForcedClosed true/'1'才显示“是”；概要不是审批历史|
|报告7键|大类→reportForm.faultType（usabstract）；小类→faultSubType（detail）；设备状态→modelStatus；故障描述→description；工作内容/解决方法→solution；维修备注→memo；标准工时→workTime（标准工时）|前6可编辑，故障大/小类支持picker+手输；状态D正常/A主要功能正常/B部分功能正常/C停机；workTime隐藏由小类选项带回。描述/方案/类别/状态必填，备注选填。WXML textarea没显式maxlength=-1，不能声称不限长|
|报修22键|受付号→support.CCNo；受付人→受付人；受付时间→受付时间；受付来源→报修工程师；联系人→联系人姓名；职务→联系人职务；电话→联系人电话；故障时间→故障日期；故障级别→故障级别；大类→故障大类；小类→故障小类；故障描述→故障描述；专家建议→专家建议；处理结果→处理结果；在线专家→受付专家；在线时间→受付开始时间；标准工时→标准工时；建议工时→在线专家建议标准工时；案件性质→案件性质；故障性质→故障性质；SWO→SWO；派单时间→派单日期|全只读；电话非拨号按钮；故障级别A显示“A,停机”、B“B,影响某些功能的故障”、C“C,不影响使用的小故障”，D/其他原文；原始RefNo含/时只取/前段查报修信息|
|报告评价6键|总分→score.ReportScoreTotal；报告主项→main；附件评分→attach；专家支持→ExpertSupport；评价人→report.Reviewer；评价时间→report.ReviewDate|全只读；总分仅ReviewDate存在显示；bool true/1=是，其余非空否；总分main+attach+(ExpertSupport?10:0)|
|维修评价7键|总分→QualityScoreTotal；设备系数→modelcont；完成质量→basefen；难度→nandu；在线支持真实性→Online_Real；审批人→审批人；审批时间→审批时间/ApproveDate|全只读；有审批时间才显示总分；总分basefen*nandu*modelcont+(Online_Real?10:0)|
|经理评价3键|经理综合评分→区域经理综合评分/ManagerScore；区域经理→区域经理；经理评价日期→区域经理评价日期/MangerScoreDate|全只读；保留Manger拼写兼容；经理/审批人字段后端从原评分表补齐|
|附件5业务键|`fileName`原名；`url`Location；`uploadTime`时间；`uploader`上传者；`readTimes`阅读数|原名/上传人时间/阅读次数均显示，url隐藏；id附件标识不计普通字段；空readTimes→0；上传支持jpg/jpeg/png/gif/pdf|
|流程子记录5键|`key`节点键；`title`节点名；`done`已完成bool；`visible`bool；`lines[]`业务文本行|只读；lines内容已在下一节12节点逐项展开，不能把“12流程块”当省略字段|

业务字段共 **83**=13+5+10+7+22+6+7+3+5+5，技术id/下标/样式不计。ScorePills与按钮分数复用已列总分，不另计。

#### 12流程节点的全部业务文本和条件

1. 旅途去程ltqc：工程师派工单旅途时间View，去程，出发地点/出发时间、到达地点/到达时间；累计小时>0.1完成；TQW隐藏。
2. 达到确认ddqr（后端标题实际“达到”）：GetArrivedTimeView.到达医院时间，非空完成；TQW隐藏。
3. 工作时间gzsj：工程师派工单工作时间View.到达时间/结束时间/小时，显示时段与小时，累计>0.1完成；始终显示。
4. 曝光次数bgcs：TubeSliceCountTable.slicecount/recoderdate最近一条，有记录日完成；仅BU=CT且非TQW/TQR。
5. 报告上传bgsc：Report_AttachFileTable最近UploadTime，非空完成；TQV/TQW/TQR/含/隐藏。
6. 技术关闭jsgb：GetTechCloseTimeView.SolvedStatus/技术关闭时间，时间非空完成；TQV/TQW/TQR隐藏。
7. 费用提交fytj：STD_Table.ShouFeiDan/JDEImportDate，显示收费或无收费---日期；日期非空完成；TQV/TQR/含/隐藏，TQW仍可能显示。
8. 旅途回程lthc：去程同字段，旅途类别回程，累计>0.1；TQW隐藏。
9. 报告填写bgtx：TQV取CustomerVisitTable.ReportDate，其他service_report.recorddate，非空完成。
10. 部品签收bpqs：仅有PartsDeliver_MainTable RefNo记录才出现；无任何客户签收时间NULL后才列每个零件领用申请单号：客户签收时间并完成，否则无文本未完。
11. 部品使用确认bpqr：同有部品门槛；无使用状态确认日期NULL后按发货号码+RefNo最大ID列发货号码：确认日期，有行完成。
12. 部品返回bpfh：同门槛；无分站返回_接收日期NULL后同最大ID列发货号：日期，有行完成。

这些只读节点**没有新增/保存流程按钮**；交互写流程属于dispatch-workflow.md独立route。

### 4. 筛选搜索排序与Tab

- 查询9键：area、worker、bu、reportStatus、scoreStatus、refNo、customerName、dateFrom、dateTo。All不限制，文本LIKE；区域匹配Areae、BU匹配BUe、客户CusName、人员RequesterBy；日期DispatchDate>=起日/<止日次日。无keyword。
- 报告状况：All/Y完成（report=1）/N未完（report IS NULL）。评分状况All/AY全部已评分（区域经理评价日期及techDate都非NULL）/AN全部未评分（两者NULL）/WY维修已评分/WN维修未评分/JY经理已评分/JN经理未评分；不是以列表三评分时间任意非空替代筛选。
- options：区域来自HR正式员工部门、BU ApparatusTable distinct、人员非离职/退休的含正式员工部门；其他人仅姓名一个无All；AS/M区域锁负责区域，重置亦不解锁。
- 统计5键：areaType=CustomerArea用户或EngneerArea工程师（保留旧错拼）；area具体区域必选非All、worker选填、dateFrom/dateTo必填。统计日期>=from且<=to当日**00:00**，不含截止日其余时间；按人员COUNT(RefNo)、SUM tech、SUM ZHF、两和总分，姓名升序，非分页。
- 查询20/页最大50；DispatchScoreView先按原权限条件快照临时表再count/list，日期倒序。统计按钮切另一种筛选弹层；重置清草稿不立刻查。
- 详情4Tab：总结报告report、派工信息workflow、报修信息support、评分score；默认report；原页可见字段不因Tab先后丢弃。

### 5. 交互操作清单

1. 打开查询筛选。2. 打开统计筛选。3. 选择全部枚举/输入条件。4. 重置。5. 提交查询（关筛选，成功toast，仅本次成功提示）。6. 提交统计（区域与双日必需，失败保留筛选，成功“已生成统计结果”）。7. 关闭筛选（遮罩/关闭/下拉/系统返回）。8. 列表触底追加与失败重试（统计禁翻页）。9. 点击卡片按RefNo打开详情。10. 4Tab切换。11. 大类选择清小类和workTime再加载小类，小类选择回填标准工时；自由输入仍可。12. 保存总结报告（核心写）：权限canEditReport检查，描述/方案/两类别/状态必填；RefNo含TQC/TQX时方案旧字节长>=100（中文每字符2字节，约50中文）；POST `SaveDispatchScoreReport{refNo,report:{faultType,faultSubType,modelStatus,description,solution,memo,workTime}}`，无确认框；成功刷新当前详情。13. 选择并上传附件（权限同报告，公共selector count9、上述5扩展）；串行逐个调用UploadDispatchScoreReportAttachment form `{sessionId,refNo,uploader,file}`，**立即写附件表**并追加卡；失败后已成功文件仍在库但本次chain最终失败时前端已上传结果可能未追加，重新开详情可见。14. 打开附件并记阅读：先MarkDispatchScoreAttachmentRead{refNo,attachmentId}（失败静默），本地readTimes先+1，图片previewImage，其他下载+openDocument；没有复制兜底。15. 报告评价按钮。16. 维修评价按钮。17. 经理评价按钮。后三全部仅toast“评分功能暂未开放，请前往旧系统网页评分”，不按按钮type发API。18. 关闭详情/返回（遮罩/关闭/下拉/系统返回，详情优先）。**18项**；无附件删除、批量、导出、拨号。

评分门控：ForcedClosed真→“强制关闭的派工，没有评分！！”并无按钮；否则CloseDate空→“派工未关闭，不能评分！！”；否则3按钮全部出现，带各已评分总分，未评分空，不以detailPermissions.canRate*隐藏。后端存在未被UI调用的SaveDispatchScoreReportRating(Main,Attach,ExpertSupport)、QualityRating(Modelcont,Basefen,Nandu,OnlineReal)、ManagerRating(ManagerScore)接口，前两含M/TP、经理含M；本页占位不能算这些能力已交付。

上传四来源actionSheet及每个选项的能力检测、取消/失败事件完整定义见包内[公共上传来源契约](dispatch-report.md#upload-source-contract)，本页调用同一组件但扩展限制为jpg/jpeg/png/gif/pdf。不是只提供相册或聊天文件。

### 6. 状态与边界场景

初始提示暂无评分记录/执行搜索或统计后显示；首次/追加loading、失败重试；统计失败保留前内容，仅toast。详情失败没有专属错误重试区，开抽屉后可能为空，关重开重试。API包装15秒，业务失败抛普通Error、不保留resultType统一跳登录，与进页withPageAuth行为不同。

报告isSavingReport锁网络，上传isUploading锁；保存与上传未互锁。细节loadFaultTypeOptions只检查抽屉开而无refNo序列，快速换详情候选回写需运行验证。readTimes乐观+1不等真实记录成功，不能当权威阅读统计。金额仅评分/统计decimal，无前端精度上限；统计日期无倒置检查。报告label50字只有TQC/TQX旧字节规则，其他号不强制。附件后端扩展严格5种，报告正文长度控件未明确放开，长报告边界需确认。

### 7. Web端对照说明

|状态|旧系统vs当前具体差异|证据与确认问题|
|---|---|---|
|已还原|移动评分查询GM/GS/FD/TP全国、M/AS锁区、其他本人，9筛选与5统计字段；6档评分筛选和报告NULL条件|待移植/TQM/dispatch/DispatchScoreBrowse.html:333-355；现Controller.BuildLegacyScoreScope/Service:834-930|
|已还原|移动评分详情三个评分点击内部整体被注释，当前占位符合**移动源实际不可达**，报告和附件读取/已有评分分项可读|待移植DispatchScoreDetail.html:1747-1879；现JS:1486|
|未还原（PC权威能力）|PC `D:/Project/webdatabase/TQ/DispatchScoreDetail.html`的三评分点击**没有注释**，具备真实报告/维修/经理评分；当前3按钮占位全部不能评分。不能以移动注释得出全旧系统评分停用|PC:1914-2101；必须确认本轮重做是否承接PC完整评分，而非只手机旧版|
|未还原（PC字段/通知）|PC报告评价有主项40优秀推荐/30优秀/20较好/10合格/0不合格；附件50优秀总结/40很好/30较好/20一般/10相关资料/0未传；48小时内提交checkbox10分、ReportScoreRemark；维修难度3/2/1.5/1、完成质量10/8/4/1、建议工时内完成checkbox10分及机型系数；经理MangerScores和MangerNote。当前没有这些输入，后端rating DTO也缺两种备注与报告意见微信通知|PC:711-826,1914-2101；外部tools/HTemp.ashx:1143-1198 ReportScoreSave把Remark写ReviewerRemark、非空发SendMessageTable；当前Service:791-821只分值，无备注/通知|
|无法确认/需拍板（权限差异）|PC实际`indexOf('M') > '0'`/`TP > '0'`，排除索引0，和当前后端>=0子串授权不同；不能擅自“修正”旧异常权限。需要指定真实Authority样本及预期|PC:1915,1986,2054；现Controller.HasScoreRole|
|部分还原（布尔业务标签）|同一个ExpertSupport旧PCcheckbox实义是“返回后48小时内提交（10分）”，当前只读标签却是“专家支持”；Online_Real旧PC是“建议工时内完成（10）”，当前只读叫“在线支持真实性”，同值显示成不同业务解释，需确认显示应还原哪个含义|PC:711,792；当前JS.buildScoreSections:520,533|
|已还原|旧报告服务表、STD.report回写、已有评分总分公式、报修22字段、12流程可见规则均按原表源；报告与工单独立ReportDetail权限不能混用|现DispatchScoreService:202-352,529-788|
|平台差异/需确认替代方案|旧文件upload→选择→另点关联保存，现评分页上传即入库，独立ReportDetail则stage+保存关联；用户取消上传后行为不同，需确认是否接受|当前JS:1384-1454及Service.UploadAttachmentAsync|

## 源和后端依赖

- 移动一级模块 **派工dispatch**：待移植/TQM/dispatch/DispatchScoreBrowse.html、DispatchScoreDetail.html，实际待移植tools/Handler、HandlerU、FilesUpload。
- PC根模块 **派工**：外部TQ/DispatchScoreBrowse.html、DispatchScoreDetail.html，实际外部`D:/Project/webdatabase/tools/HTemp.ashx` ReportScoreSave与HandlerU.execstrSQL；**不得用待移植同名handler替代此证据**。
- 当前DispatchController/DispatchScoreContracts/DispatchScoreService与DispatchScoreBrowse.js/WXML；对象DispatchScoreView、DispatchScoreStatisView、DispatchDetailAllView、service_report、派工评分表、派工经理评分Table、CallCenter_OnlineSupportDetailView、ServiceReport_AttachFileTable、ServiceReport_ReadTable、各流程视图/部品表已在正文逐项展开。
- PC设备系数实际由tqtype枚举（非自由推导）决定：4→单双排1；5→4排CT1.5；6→16排CT2；7→64排及以上CT3；8→普通X线1.5；9→模拟定位机2；10→血管机3；11→8排CT2；其余→其它1。证据PC DispatchScoreDetail.html:2178-2217，当前没有填写此系数的可达评分表单。
- 1route，83字段，18操作；未查真实schema/实际评分账号/文件大小和线上通知；完整源差异不因当前UI只读而略去。
