# /pages/Other/DeviceDetail/DeviceDetail

## 1. 页面定位与用户目标

安装设备档案查看/新增/编辑，维护安装资料、配置Device/Parts与设备附件，并进入关联派工/合同/收费/发票/库存。权威旧PC源 `D:/Project/webdatabase/TQ/SaledApparatusDetail.html`，新增来自SaledApparatusBrowse及CustomerDetail；一级模块“安装设备管理”。当前专用DeviceDetail不是通用客户detail factory，API `/api/LegacyDevice/*` → LegacyDeviceService多个partial文件。

读取现有源码含完整JS264行、WXML29行、Controller79行、Contracts39行及Service/Queries/Collections/Writes/Create/Files。当前合法正式/试用员工可查改，未按区域/部门/设备负责人限制；仅主设备附件删除Authority含M/S，服务端再次验证。

## 2. 入口与出口

- `?id={11位SApparatusID}`查详情；无id新建；可带 `?customerId={8位CustomerID}`预选医院。此页不decode query值（与UserDetail不同），调用方encodeURIComponent，微信route参数解析后使用。
- 设备查询/客户安装设备卡进入；旧额外Producer query已不需要，数据库查真实厂家分支。
- 派工卡→`/pages/Home/DispatchDetail/DispatchDetail?refNo={卡id}`；合同→`/pages/FinanceManagement/ContractDetail/ContractDetail?id={卡id}`；收费→`/pages/FinanceManagement/ChargesDetail/ChargesDetail?id={卡id}`；发票→`/pages/FinanceManagement/ReceiptDetail/ReceiptDetail?id={卡id}`。
- 部品借用卡整卡及字段PartsName/NameID→`/pages/PartManagement/PartStockBrowse/PartStockBrowse?nameId={fields.NameID}`；NameID空Toast“该记录没有可打开的部品编号”。收费/发票RefNo非空字段另→派工refNo（本页不排除SFD）。不能把交付ID当库存编号。
- 新建/编辑/候选是页内抽屉，无eventChannel返回。页面没有goBack专用按钮事件（原生导航）；系统返回有overlay优先关闭，lookup时先回edit抽屉，非lookup时关sheet。子详情返回没有onShow自动刷新，手动下拉或顶部刷新。

## 3. 信息模块与字段全量表

P0识别、P1主业务、P2补充。主详情响应 `{id,title,model,producer,bu,header[],basic[],installation[],manufacturerGroups[],canDeleteAttachment}`；每field为`{key,label,value,type,maxLength}`。数值/DateTime转字符串，空→—。标题CustomerName；model/producer/bu副标题都显示（空仍有分隔字符）。

### 头部只读10字段

|中文/API key|类型/优先级|来源|
|---|---|---|
|设备编号 SApparatusID|string11 P0|customerappqry|
|设备型号 ApparatusModel|string P1|customerappqry|
|NASU型号 ModelForNASU|string P2|customerappqry|
|BU BU|string P1|customerappqry|
|生产商 Producer|string P1|customerappqry|
|区域 Area|string P1|customerappqry|
|省份 Region|string P1|customerappqry|
|城市 City|string P1|customerappqry|
|区县 District|string P2|customerappqry|
|地址 StreetApt|string完整长文 P1|customerappqry|

### 设备信息12字段（basic编辑组）

|中文/API key=物理列|类型/上限/优先级|编辑/必填/候选|
|---|---|---|
|使用状态 StatusInUse|select10 P1|可空；使用中/备用/移机/转售/淘汰/退机/立项取消；历史未知原值可不变保存|
|责任工程师 PersonInCharge|select15 P1|姓名候选；HR非离职退休且部门有正式员工|
|销售负责人 PersonInChargeSales|select10 P1|姓名候选；同名保存取HR最后一条login，非前端传login|
|授权 天勤区域|text50 P1|自由文本，不等于actor负责区域|
|SKNo SKNo|text10 P2|自由文本|
|序列号 SeriesNo|text20 P0|可空，不转数字|
|软件版本 SoftwareVersionForCT|text20 P1|自由文本|
|联系人 Contact|text20 P1|自由文本|
|职务 职务|text20 P2|自由文本|
|联系方式 Extension|text20 P1|自由文本|
|院方联系 医院联系人手机|text20 P1|自由文本，无拨号|
|备注 Remarks|textarea100 P2|多行；空存NULL|

### 安装信息23字段（installation编辑组）

|中文/API key|格式/上限/优先级|编辑说明|
|---|---|---|
|获得立项申请单日期 GetInsCheckDate|date P1|可空可清|
|获得配置单日期 GetConfigDate|date P1|可空|
|获得维修协议复印件日期 GetServiceXYDate|date P1|可空|
|获得装船单日期 GetShippingSheetDate|date P1|可空|
|装船日期 BLDate|date P1|可空|
|设备到医院日期 ETADate|date P1|可空|
|获得特殊条款单日期 GetSpecialItemDate|date P1|可空|
|获得维修协议书原件日期 GetServiceXYOriginalDate|date P1|可空|
|现场检查结束日期 SiteCheckDate|date P1|可空|
|现场验收责任人 SiteCheckPerson|text10 P1|不是picker|
|培训申请日期 TrainingProposeDate|date P1|可空|
|设备生产日期 RBLDate|date P1|可空|
|安装开始时间 FromDate|date P1|可空|
|安装开始责任人 ENG1|text10 P1|标签对应原列，勿凭ENG命名改义|
|安装工程师 InstallBeginPerson|text10 P1|当前映射如此|
|安装结束时间 ToDate|date P1|可空|
|安装结束责任人 InstallEndPerson|text10 P1|自由文本|
|应用培训结束日期 TrainingFinishDate|date P1|可空|
|应用培训责任人 TrainingPerson|text10 P1|自由文本|
|签字验收时间 InstallationCompleteDate|date P1|可空|
|签字验收责任人 InstallCompletePerson|text10 P1|自由文本|
|佳能保修结束日期 TWDate|date P1|可空；字段名不是Canon机型枚举|
|CMC保修结束日期 SWDate|date P1|与列表称“出保”同列|

所有日期API yyyy-MM-dd，服务端精确解析且year≥1753；未约束开始<=结束。6个人员列保存text10，其它date。

### 新建专用13字段

`CustomerId`用户lookup必选、`BU`选择、`ApparatusTable_id`设备型号lookup必选、`SeriesNo`序列号text20、`PersonInCharge_login`责任人select必选、`PersonInChargeSales_login`销售select可空、`Contact`联系人20、`Extension`联系方式20、`FromDate`安装开始date、`ToDate`安装结束date、`InstallationCompleteDate`验收date、`SWDate`出保date、`Remarks`备注textarea100。

新建没有手填使用状态，后端固定使用中；Area/CustomerName/Region/City/经度/纬度从CustomerTable复制，BU/型号/BUID从ApparatusTable读、CompanyIncharge固定TQ、Recoder/RecordDate取会话/当前时间。隐藏 `candidateId`由GetCreateId生成，UI未单独显示；前端须等待非空才能保存。新编号=8位CustomerID+1位BUID+2位序号；MAX原号算法，必须11位/匹配prefix；最新编号已变化拒绝防并发重复。

### Device/Parts与厂家/履历

- 配置Device可编辑10字段：DeviceNo250、SeriesNo50、Description100、Status枚举、InstallDate、BrokenDate、SliceCountBegin整数、SliceCountEnd整数、RefNo20、Remark100。DeviceNo/SeriesNo/Status必填；整数允许符号、不做非负或起止大小关系校验。
- 配置Parts可编辑11字段：PartsName100、PartsNo50、SeriesNo50、CAPTCHA20、Unit20、Status枚举、RefNo20、InstallDate、RemoveDate、RemoveReason200、Remark100。PartsName/PartsNo/Status必填，SeriesNo并非当前后端必填。PartsName选择部品时同时写PartsNo；Unit是文本，虽options接口有units但UI未接picker。
- 每个集合、附件、厂家条件与全量字段在 [安装设备关联和厂家资料](equipment-records.md)逐项展开；包括PHILIPS US SELECT*不明列的确认边界，不编造Canon型号或状态。

## 4. 筛选搜索排序与Tab

13Tab：basic设备信息、installation安装信息、manufacturer厂家资料、files相关附件、devices Device List、parts Parts List、dispatch派工履历、partsUsed部品借用、contracts合同履历、charges收费单、receipts发票履历、slices曝光次数、logs系统日志。无id时不展示详情Tab，自动打开新建抽屉。

- dispatch初始全选：repair TQA/TQC/TQP/TQU/TQX、Maintenance TQD（大小写与客户端一致）、install TQI、visit TQV、other TQR。partsUsed初始全选sell/return/doa：售/原返或良返/DOA；全部取消不附加类型过滤。
- 列表20条max50，ROW_NUMBER稳定排序/同where计数；Tab切换清列表重载，保存/上传时禁止Tab切；无其它搜索/排序。
- 用户lookup CustomerTable CustomerName LIKE关键词，返回value CustomerID、label去空格CustomerName、code去空格TQCode，不过滤AccountIF（可能包含公司）；用户/部品打开不自动查，输入后查询；model lookup须先BU否则“请先选择 BU”，打开立即查BU下全部型号。型号源ApparatusTable按BU精确+Model LIKE，返回数值id和Model，不编Canon候选。
- 部品lookup PartsModelTMSCLastTable PartsName OR PartsNo LIKE，按PartsName/PartsNo/ID；用户按CustomerName/CustomerID，型号按Model/ID；均20条。查找框placeholder说“名称或编号”，但用户实际只搜CustomerName，不搜CustomerID/TQCode；需保留该不一致。
- BU改变清型号、候选编号和型号显示；选择用户/型号后GetCreateId，序号请求version防串。basic编辑的责任人按姓名，create按login，两种模式不同。

## 5. 交互操作清单

|操作|表单/条件/确认/接口|结果|
|---|---|---|
|核心加载/刷新|先GetDeviceOptions，再有id GetDevice；新建beginCreate|顶部↻及下拉；失败显示loadError和重新加载|
|核心编辑设备/安装|对应Tab“编辑”→抽屉字段表；确认标题“确认保存”、正文“确认保存当前设备信息吗？”|SaveBasic(isNew=false)或SaveInstallation；保存成功Toast，关sheet并load，未变“信息没有变化！”|
|核心新增安装设备|先用户+BU+型号+责任人，等待candidateId；同确认|SaveBasic(isNew=true,customerId,values不含CustomerId)；后端重新读客户机型/员工和最新ID；成功切本页详情，不新开route|
|核心新增/编辑Device/Parts|Tab新增先GetNextChildId；点卡GetChild（values+attachments）；见第3节字段及必填|SaveChild(isNew,kind,childId,values,attachmentTokens)；同确认；子编号主设备11位+Device2位/Parts3位流水，99/999上限；事务保存附件/日志|
|选择用户/机型/部品|打开lookup、输入、查询、追加、重试、返回edit|GetDeviceLookup；点候选写value/label，Parts同时写名称和编号|
|上传主设备附件|files Tab“上传附件”→file-upload-picker、已上传勾选|UploadFile multipart id/kind=files/childId空；保存SaveFiles(id,kind,tokens)，此动作无二次确认；至少1选中，否则服务端提示|
|上传子配置附件|仅editKind devices/parts表单显示existingFiles与pendingFiles|UploadFile绑定childId/kind；随SaveChild确认，不能单独SaveFiles；既有附件仅打开，无子附件删除入口|
|打开附件|GetFileLocation(id,kind,childId,attachmentId)|本地返回10分钟票据OpenFile，远程历史返回上传链接；下载后图片previewImage、Office/PDF openDocument(showMenu)；失败走ActionSheet|
|ActionSheet替代|下载成功且shareFileMessage可用：转发文件/复制下载链接；无本地可分享文件：复制下载链接|用户明确点后才转发/复制；取消不写剪贴板、不改附件；转发失败提示可重开复制|
|危险删除主附件|canDeleteAttachment；确认“确认删除该设备附件记录吗？”|DeleteFile(id,kind=files,attachmentId)，实际删除Install_AttachFileTable当前设备关联+日志|
|核心进入关联单据|见第2节、equipment-records.md|无额外保存，返回本页不自动重查|
|关闭/取消/系统返回|saving/uploading时closeSheet=false；lookup先回edit|未保存编辑直接丢弃，无dirty确认|

## 6. 状态与边界场景

首次/刷新骨架、主记录不存在、合法11位英数校验、接口不可用、无厂家记录、无集合记录均有明确文本/重试。lookup正在查询/查询失败/请输入条件状态分离；初始化GetDeviceOptions失败会阻止主详情读取。非正式/试用拒绝；请求前检查page visible，换号回包discarded；保存/上传有锁与editVersion，不把上一配置写到新配置。TEST读是后端数据、所有写拒绝。

本页basic/installation直接覆盖提交字段，没有Original并发比较（与客户详情不同）。主配置状态白名单变更验证，子状态历史未知值只允许不变保存。主/子附件票据都验证账号/设备/子项；物理删除未执行。服务端设备表存在但customerappqry无行时头部可空，basic从物理表仍能读。服务端units候选未接UI，用户lookup编号提示不等价实际可搜编号。所有未运行验证，不能推断DB接受或拒绝边界。

## 7. Web端对照说明

|分类|旧具体内容 vs 当前|证据/确认|
|---|---|---|
|已还原|设备12字段、安装23字段、7类厂家分支、Device/Parts、业务履历、曝光与日志已接入|旧SaledApparatusDetail:3007-4007、4224-5879；新Service/GetDevice/Collection/ManufacturerSql|
|已还原|现部品借用按NameID链接库存、安装医院和真实SN详情数据；不可沿用旧审查称缺链接|旧PartsUsedDisplay:5220起；新DeviceDetail.js:250-255/WXML:17|
|已还原|旧Parts实际if检查PartsName、PartsNo、Status；错误提示虽写SeriesNo但不代表旧序列号必填。当前同样要求PartsName/PartsNo/Status、SeriesNo可空|旧SaledApparatusDetail:4724-4726实际条件与提示不同；新LegacyDeviceWrites.cs:83-84；不把旧文案误判为缺失规则，无需用户猜测|
|平台差异|旧配置部品Unit下拉取DISTINCT Unit，当前API仍返回units但表单为text|旧:4669-4687；新Service.Options:114、DeviceDetail.childFields:18；是否恢复picker由用户决定|
|新增|旧主设备附件删除误删Report_AttachFileTable同ID；当前准确删Install_AttachFileTable且限定设备|旧:4086-4090；新LegacyDeviceFiles:92-102；记录事实，不建议恢复误删|
|新增|当前下载不支持格式ActionSheet转发/复制链接，旧window.open；设备本地文件10分钟票据|新DeviceDetail.js:199-236、Controller:50-78|
|平台差异|旧表合计/footer在收费/发票中存在，当前设备集合未计算任何金额合计；客户详情另有已加载合计|旧ChargesHistoryDisplay/ReceiptHistoryDisplay footer配置；新WXML:14-18只卡片+count；是否需要合计需确认|
|无法确认|PHILIPS US SELECT*额外列、厂家字段有效含义/部分命名标签、真实数据库列容量和状态集合|本次未查DB；全部显式字段已在equipment-records.md展开，不能编造Canon机型|
