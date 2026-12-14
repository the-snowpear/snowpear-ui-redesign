# 派工报告独立页资料包

采集2026-11-29当前工作区；此route承接旧工单/在线/点检页面的报告查看弹窗和报告填写，不把它凭空对应成不存在的旧独立ReportDetail.html。没有修改源码或运行接口。

## 报告查看/报告填写 — `pages/Home/BlackboardPending/ReportDetail/ReportDetail`

### 1. 页面定位与用户目标

按RefNo阅读历史报告（含正文HTML图片链接和附件），或有权限时填写报告并关联本次上传附件。一秒核心RefNo、故障大/小类、设备状态、故障描述、工作方案。读取只要求非空RefNo及员工session，不要求派工视图仍有记录；写必须派工LoginName本人或特定login `SPECIAL_ACCOUNT_HR`，不以同姓名代替登录；已关闭派工仍可写。不能复用派工评分页M/S/TP/本人报告权限，这里是另一旧入口规则。

### 2. 入口与出口

- 点检详情/在线详情/派工履历跳`?refNo=<编码>&mode=view`（mode不传默认view）；工单流程报告填写跳`mode=edit`，TQV工单改跳VisitPlanDetail而不是本route。
- 入参仅refNo、mode（忽略大小写只edit有效）。请求edit但后端canWriteReport=false时降为view并toast“当前账号暂无权限填写该报告”。没有本页“切编辑”按钮。
- 保存成功 `_reportSaved=true`防重，清本次待提交列表，通知上一页 `handleReportDetailSaved({refNo})`，否则调用 `refreshWorkflowSections()`；通知刷新失败不把已成功保存误报失败。500ms返回delta1，单页栈Home。
- 普通返回delta1，单页栈reLaunch Home；上传未保存附件不会自动关联，不弹未保存离开确认。

### 3. 信息模块与字段全量表

|业务名|准确键名|类型/格式/单位|核心/次要、编辑与必填|来源/null/长文本|
|---|---|---|---|---|
|派工号|`refNo`|string|核心只读、必需route/API键|decodeRouteValue；缺失提示未提供报告编号|
|故障大类|`reportForm.faultType` / `reportDetail.faultType`|string|核心、edit可输入或选、必填|service_report.usabstract；字典选项faultType；空/字面select拒绝，展示--|
|故障小类|`faultSubType`|string|核心、可输入/选、必填|service_report.detail；字典随大类过滤|
|设备状态|`modelStatus`、显示`modelStatusText`|D/A/B/C/空 string|核心、可选择、实际允许空|D正常、A主要功能正常、B部分功能正常、C停机；无值--，未知显示原code；非空非法后端拒绝|
|故障描述|`description` / `descriptionHtml`|string多行/安全HTML|核心、edit必填|后端descriptionText用于编辑，descriptionHtml用于rich-text；textarea maxlength=-1|
|工作内容/解决方法|`solution` / `solutionHtml`|string多行/安全HTML|核心、edit必填|界面标签“维修类不少于50字”，但本route前后端仅非空校验，无50字门槛；不可把文案当实际校验|
|维修备注|`memo` / `memoHtml`|string多行/安全HTML|次、edit选填|view安全HTML，edit纯文本；textarea maxlength=-1|
|标准工时|`reportForm.workHours`|整数小时string|隐藏、选小类自动填、未选默认0|createEditableReportForm无条件workHours='0'，不恢复既有报告工时；未重选小类而成功保存会写0并覆盖原值，重选才采用字典项工时；后端ParseWorkHours空/select/请选择→0，非整数拒绝|
|分类字典|`faultOptions[].faultType,faultSubType,workHours`|string,string,int string|次、下拉源|GetBlackboardMaintainReportFaultOptions返回全字典；大类去重，小类按当前大类；手输仍可|
|附件标识|`reportAttachments[].id`|string|隐只读|ServiceReport_AttachFileTable|
|附件原文件名|`fileName`|string|核心附件行|空fallback空，displayText可备用但WXML只文件名|
|附件种类|`fileType`|string扩展名/链接|次附件行|非空且非--显示；链接影响打开逻辑|
|附件地址|`url`（后端Location）|URL|隐，只读|后端保护ticket下载URL，非公开直拼路径；用于图片/文件预览|
|附件展示文本|`displayText`|string|契约返回、当前行未绑|回退fileName|
|附件上传时间|`uploadedAt`（UploadTime）|datetime文本|契约返回、当前行未绑|不能称此页显示上传人时间|
|待提交凭据|`pendingAttachments[].token`|不透明string|隐，关联必需|上传先Stage绑定refNo+login+物理文件；不能借另一单或账号token|
|本次勾选|`selected`|bool默认true|次、可编辑|取消勾选可带着失败项保存其他项；保存仅selected ready+token|
|本次上传状态|`status`|queued/uploading/ready/failed|核心反馈只读|待上传/进度/已上传待保存/失败错误|
|上传进度|`progress`|0-100 % number|次只读|wx.uploadFile.onProgressUpdate|
|上传错误|`error`|string|次只读|失败时显示，可重试|
|正文嵌入附件|`embeddedFiles[]`|同附件id/name/url/type|核心条件集合|后端解析description/solution/memo中的img与a，正文下另列“正文中的图片和链接”；不是新录入字段|

计数口径：普通报告8键（RefNo+6业务内容+workHours；modelStatusText/HTML是同语义显示别名不重复），分类字典3键、附件6键、本次凭据/勾选/状态/进度/错误5键，**合计22**；嵌入附件复用附件模型不另计技术id生成/文件选择源。

### 4. 筛选搜索排序与Tab

无列表筛选/Tab/分页。故障字典加载时picker禁用，失败可重试或手填；选大类清小类下标、工时0并生成该类小类；代码没清既有 `reportForm.faultSubType` 文本，若只切大类不再选小类，旧文本可能保留，需业务确认是否允许自由组合。选小类填标准工时。展示正文和附件并行请求、各自独立失败；不让附件失败遮住正文。附件查询当前没有额外排序，按旧集合。

### 5. 交互操作清单

1. 自动读取正文 `GetBlackboardMaintainReportDetail{refNo}`→`{detail,canWriteReport}`。2. 正文失败重试。3. 独立读取/重试附件 `GetBlackboardMaintainReportAttachments{refNo}`。4. 读取/重试故障字典 `{refNo}`。5. 选大类/小类联动（同时允许手填）。6. 选设备状态。7. edit输入6正文业务值，长文本不限长。8. 选择并上传附件（公共file-upload-picker，count9，extensions空不预筛格式，保留本地文件能力）；每个文件排队串行Stage，逐个显示成功/失败，后来失败不丢先前token。9. 勾选/取消本次附件（上传/保存中禁改）。10. 重试所选未ready附件。11. 打开已存/本次ready/正文附件：图片previewImage；fileType链接→复制URL并提示浏览器打开；mp4/mov/webm→previewMedia，失败复制；文档pdf/doc/docx/xls/xlsx/ppt/pptx→下载缓存+openDocument(showMenu)；其他→shareFileMessage，有能力才用，否则复制链接。12. 保存报告（核心写，**无额外确认框**）：等上传完，所选必须ready+token，故障大/小类/描述/方案非空；`SaveBlackboardMaintainReport{refNo,faultType,faultSubType,modelStatus,description,solution,memo,workHours,attachmentTokens[]}`；成功回刷上一页再返回，失败保留编辑和token。13. 返回。**13项**，没有删除已存附件、审批、评分、拨号或批量业务。

上传 `/api/HomeDashboard/UploadBlackboardMaintainReportAttachment` form `{sessionId,refNo,originalFileName,uploader,file}`，服务端实际上传身份用session不是任意前端uploader。正文/附件读同HomeDashboard分部Controller，附件GET `OpenBlackboardMaintainReportAttachment?ticket=`负责历史本地文件/旧基址重定向和正文嵌入文件，404明确缺文件。

保存事务锁service_report：有则更新6内容+标准工时（不重写原录入人日）；无则插bu/录入人日，并STD_Table.report=1；选中token按Location去重插ServiceReport_AttachFileTable。Stage是.bin文件惰性落盘，保存才关联数据库。取消勾选只是取消关联，不是删除磁盘文件。

### 6. 状态与边界场景

- 未带RefNo停止loading显示“未提供报告编号，请返回重新选择”；无报告行可返回空正文，而不是阻止本人新写。
- 正文独立isLoading/detailError、附件独立attachmentsLoading/attachmentsError，字典独立optionsLoading/optionsError；各有重试；view正文空--，附件空暂无附件；不把网络失败报无附件。
- 权限：写只本人LoginName/特定账号，已关闭仍能写；TEST正文可读测试数据，TEST上传/保存拒绝。edit降级有提示，没有M专享假设。
- 上传期间禁止保存“请等待附件上传完成”；失败勾选项“请重试上传失败的附件，或取消勾选后保存”；并发保存isSaving/_reportSaved拦截；卸载abort当前upload。
- 自由字段不限长；编辑标准工时初始化0，不重选小类而成功保存即写0覆盖原值，后端只整数、不拒负整数；状态空允许；没有金额字段。Stage只检查文件非空/名字有效，没有本模块显式大小上限；整体服务器上传限制未运行验证，不编10MB阈值。
- ticket绑定报告和账号并验证文件，当前Stage ExpiresUtc=DateTime.MaxValue，不说有固定24小时过期；失效错误包括凭据无效/不属于当前报告/文件不存在。

### 7. Web端对照说明

|状态|旧行为与现状具体对照|证据/确认问题|
|---|---|---|
|已还原|旧dispatch/DispatchDetail报告弹窗6正文项、故障字典/自由输入、设备状态、文件先上传后勾选关联，现独立完整route承接|旧DispatchDetail.html:4080-4342及GetReport/FilesUpload；现ReportDetail.js/WXML、MaintainReportService|
|已还原|旧工单LoginName本人或SPECIAL_ACCOUNT_HR不论关闭可写；同设备历史报告只按RefNo读，现CanWrite/CanRead分开保留|旧DispatchDetail.html:1537-1545；现Controller:5950-5983|
|平台差异/需确认替代方案|旧contenteditable HTML变安全rich-text展示/纯文本编辑；正文图片链接提取附件，任意历史格式通过安全GET交付，小程序不直接渲染浏览器活动内容；旧弹窗回刷改上一页回调|MaintainReportService:65-139,277-328；JS:463-478,583-642|
|部分还原/需确认|标签“维修类不少于50字”在本route不是实际校验；旧DispatchDetail本入口本来只非空，不应把评分详情的100字节校验混套。若要统一需另拍板|旧DispatchDetail:4282-4306，现Service.Validate:146-156；评分另包|
|已核实的契约缺口|既有标准工时未进入editable form，默认0；未重选小类而成功保存会写service_report标准工时0并覆盖原值，重选小类才采用字典项工时，不代表已批准改变保存规则|现JS:createEditableReportForm:122-132；Service:243-259|
|无法确认|上传临时文件清理、旧基址实际文件存在性、总体上传大小/格式策略、正文数据规模均未运行验证；旧PC DispatchDetail还引用外部tools，不能当待移植同名handler完全同版本|本轮只读源码|

<a id="upload-source-contract"></a>
## 公共上传来源actionSheet完整契约

此公共业务能力定义供本页、派工评分和工单流程资料包内部引用。点击未禁用的file-upload-picker后，`wx.showActionSheet.itemList`按固定顺序提供4个选项：

1. 打开手机摄像头（source=camera）→wx.chooseImage，sourceType=camera，sizeType=compressed。
2. 打开本地相册（source=album）→wx.chooseImage，sourceType=album，sizeType=compressed。
3. 打开本地文件（source=localFile）→能力检测wx.chooseFile，不存在提示“当前微信环境不支持打开本地文件”，不会冒充聊天文件；存在则type=all并按调用页extensions传过滤。
4. 从聊天记录选取文件（source=messageFile）→能力检测wx.chooseMessageFile，不存在提示“当前微信环境不支持从聊天记录选取文件”，存在则type=file及extensions过滤。

四种选择的count来自调用页（本组上传场景都是9）；组件normalize结果为`{id,path,tempFilePath,name,size,type,source}`，触发select事件`{source,files}`交页面各自上传。相机/相册缺文件名生成camera-N或image-N加扩展，其他file-N；没有path的项过滤。系统取消静默不报错；其他失败组件toast并触发fail `{source,message,error}`，页面只有缺消息时另补选择失败toast，避免重复。组件disabled时点按零动作。该actionSheet不是业务类型选择，不把4个来源错写成4个上传API。

<a id="shared-auth-pagination"></a>
## 公共准入和分页实际状态

withPageAuth先checking底壳，成功authenticated挂正文后才调用业务onLoad/onReady；未登录unauthenticated重定向员工登录并编码保留route/query，网络或登录跳转失败unavailable可retryPageAuth。后台失败码只有session_invalid/bind_required被auth.isAuthFailure认作登录问题，其他业务错误不一概清身份。同账号复查冻结交互不拆正文，换身份重建并丢旧setData，内部安全返回可用。

pagination.reload保存JSON查询快照并使旧代次无效；loadMore在首次未加载/无更多/首屏失败/加载中不重复请求；retry只在errorPhase=reload或more时重新请求，无错误时不作为“刷新”；dispose后不回写。首次错误清列表，追加错误保留旧列表，discarded只收尾不当业务失败。list-load-state只接受hidden/loading/error/finished，只有error状态点击发retry，具体文案可由各页覆盖。没有本地假测试卡注入。

## 源文件与计数

当前 `pages/Home/BlackboardPending/ReportDetail/ReportDetail.{js,wxml,json}`；`Controllers/HomeDashboardController.MaintainReport.cs`；`Services/HomeDashboard/HomeDashboardMaintainReportService.cs`；Controller.CanWriteMaintainReport。旧一级模块 **派工dispatch**：DispatchDetail.html、MaintainDetail.html、OnlineSupportDetail.html中的报告弹层，读取service_report和ServiceReport_AttachFileTable，旧HandlerU/FilesUpload均取页面所处源版本。1route，22字段，13项操作。
