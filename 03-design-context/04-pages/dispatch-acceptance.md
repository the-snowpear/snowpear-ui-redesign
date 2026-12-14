# 派工受理资料包

采集基线：2026-11-29 当前工作区，包含未提交修改；未修改业务源码，未连接数据库或运行旧接口。只记录业务绑定，不采集样式。移动旧源为 `待移植/TQM/apply/`，其实际请求的 `/tools/Handler.ashx`、`HandlerU.ashx` 取 `待移植/tools/`，不替换成外部 webdatabase 同名版本。

本文件字段计数按唯一业务键计；picker 下标、动画、鉴权挂载等技术态不计。操作计数按下列有编号操作计，不把每个普通输入事件另算按钮。

## 维修受付 — `pages/Apply/DispatchApply/DispatchApply`

### 1. 页面定位与用户目标

登录且具备员工准入资格的用户为一台在用设备登记维修受付。没有经理/专家专属页面门槛；业务权限来自 `withPageAuth` 与后端 session。核心信息是已选设备、是否存在正在处理的报修、是否必须关联残件母号。这里仅创建受付，不等同已派工。

### 2. 入口与出口

- Home“受付申请→维修受理”及派工查询页新增按钮均跳此 route，无业务参数。
- 返回直接 `wx.navigateBack()`，没有短栈回 Home 兜底。
- 保存成功显示后端 `msg` 的不可取消提示框，关闭后返回上一层；没有主动标记 Home/在线列表缓存失效。派工查询页自身 onShow 会静默重查。
- 链路：页面 `requestApplicationApi` → `/api/ApplicationAcceptance/{action}`（POST，统一附 `sessionId`）→ `ApplicationAcceptanceController` → `ApplicationAcceptanceLookupRepository` / `MaintenanceAcceptanceRepository`。

### 3. 信息模块与字段全量表

|业务名|准确键名/出站键|类型、格式、单位|层次/可编辑/必填|来源、枚举与空值行为|
|---|---|---|---|---|
|客户查询词|`keywords` → `keyword`|string|次要、输入、选客户前使用|空词清客户和设备，不请求；只 trim 查询词|
|客户编号|`selectedCustomerId` → `customerId`|string|核心、选择、依赖字段|`SearchCustomers.data.list[].customerId`；隐藏实际值|
|客户名称|`customerNames[]`/`customerList[].customerName`|string|核心、显示/选择|`displayText` 优先，再名称、编号；无结果 picker 禁用，无独立空结果提示|
|设备编号|`selectedSApparatusID` → `sApparatusId`|string|核心、选择、必填|`GetCustomerDevices`；`SaledApparatusTable.SApparatusID LIKE 客户ID%` 且 `StatusInUse='使用中'`|
|设备型号|`modelNames[]`/`modelList[].apparatusModel`|string|核心、显示/选择|`displayText` 优先；无设备 picker 禁用；只显示型号，编号是隐藏提交键|
|受付来源|`sourceIndex` → `applySource`|string enum|核心、可编辑、实际非必填|医院报修、厂家派单、残件受付、代理商报修、CMC800报修、维修商务报修、维修营业报修；未选服务端写旧占位字面量 `select`|
|残件母号码|`oriRefNoList[].oriRefNo` → `oriRefNo`|string|条件核心、选择、来源为残件受付必填|`残件派工_FindRefNoFromSApparatusID`；设备精确匹配，母号倒序；无项提示“此设备没有可受付残件!”|
|联系人姓名|`contactName`|string|核心、可编辑、必填|最近一次 `CallCenterReceiptTable` 联系人默认；请求/保存服务端 trim|
|联系人职务|`positionOptions[positionIndex]` → `contactTitle`|string enum|核心、可编辑、必填|院长、科主任、医师、设备科长、工程师、技师、其他；旧职务不在枚举则不选|
|联系人电话|`contactPhone`|string text|核心、可编辑、必填|不做电话号码格式或长度校验；不是拨号按钮|
|厂家|`producer`|string|隐藏派生、不可编辑|关联查询 `philips.root[]` 最后一条 `producer/Producer`；与厂家派单来源共同控制 PHILIPS 条件块|
|厂家工单号|`swo`|string|条件核心、可编辑、实际非必填|厂家 PHILIPS 或来源厂家派单时显示；有提示“请输入工单号及派单日期！”但 onSubmit/Controller 不强制|
|厂家派单日期|`swoDate`|yyyy-MM-dd|条件核心、可编辑、实际非必填|厂家PHILIPS或来源厂家派单时显示；服务端无法解析时写 NULL，不报日期格式错误|
|备注|`note`|string，最多150字符|次要、可编辑、选填|保留输入原文，服务端 trim，空写 NULL|
|正在处理受付数量|`ccNoCount`|int|核心告警、只读|`GetSubCCNoView` 按设备 `COUNT(OriCCNo)`；>0 隐藏确认按钮|
|残件数量|`tatol`|int（接口保留拼写）|隐藏控制字段|为残件列表数，不是 `total`；>0 自动预选残件受付并展开母号|
|新受付号|返回 `data.ccNo`|string|隐藏结果|先读 GetSubCCNoView 的 OriCCNo/CountCCNo，否则 CallCenterReceiptTable 最大号码加1；前端只展示 msg，不展示该编号|

字段总计 **17**。`showSubmitBtn` 是可提交控制态，不是业务状态码。

### 4. 筛选搜索排序与Tab

- 无列表 Tab、排序或分页。客户名称模糊 `CustomerTable.CustomerName LIKE %keyword%`，名称及编号升序；显示名称去空格。此页不传 pageNo/pageSize，后端全量返回。
- 选客户后查询该客户在用设备，按型号、编号升序；不限制区域/负责人。
- 选设备后 `GetMaintenanceRelate{sApparatusId}` 同时返回 `ccNoCount,tatol,contact.root,philips.root,orirefno.root`。残件来源切换另调 `GetMaintenanceOriRefNoList`。
- 联系人默认取受付时间最新一条；厂家循环最后条覆盖符合旧代码。无联系人时当前表单值未主动清空，切设备可能保留前一设备联系人，不能把它描述为必然正确的自动带入。

### 5. 交互操作清单

1. **查询客户**：按钮或键盘确认；空词只清选项；请求前清设备，失败 toast，loading 关闭。
2. **选择客户**：保存 customerId，加载设备；失败清设备列表。
3. **选择设备/关联检查**：带入联系人、残件、厂家；`ccNoCount>0` 弹“已有报修案件正在处理中！请不要重复受付。”，不可取消，并隐藏确认。
4. **选择受付来源**：残件受付重新取母号；其他来源隐藏残件告警和母号；厂家派单强制显示 SWO 区，其他来源只有设备非 PHILIPS 才隐藏。
5. **选择母号、职务、日期**：native picker；隐藏后的 `swo/swoDate` 没有清空，保存仍出站；母号即便隐藏也可能仍保存在数组状态。
6. **确认保存（核心写）**：设备必选；残件来源必须母号；姓名/职务/电话完整。错误合并换行显示“提示”框。随后确认“确实要保存维修受付吗？”，取消 toast“已取消保存”。`SaveMaintenanceAcceptance{sApparatusId,applySource,oriRefNo,contactName,contactTitle,contactPhone,note,swo,swoDate}`；成功提示后返回，失败错误框保留表单。
7. **返回**：navigateBack。无复制、拨号、附件或批量功能。

保存事务按设备 `sp_getapplock` 排他锁（15秒），锁内重复检查，插入 `CallCenterReceiptTable`（受付类型固定在线支持、受付人服务端员工姓名、受付时间服务器现在），再插 `OnlineSupport_ServiceTable(CCNo)`。这是去重、防误触核心，不能用按钮隐藏替代。前端 submitting 仅在确认后的 doSave 才上锁，确认弹窗阶段没有专属重入锁；后端设备锁兜底重复受付。

### 6. 状态与边界场景

- 准入：公共鉴权底壳 checking/authenticated/unauthenticated/unavailable，身份确认后才初始化正文；重试公共鉴权。接口包装把业务失败转普通 Error，仅显示 msg，没有保留 resultType 后再调用统一过期处理，与部分其他页不同。
- 查询 loading、网络失败 toast，设备检查失败不清旧关联状态；未明确提供检查失败后的再次点击入口，重选设备可重试。
- 无设备不可提交；重复报修不能提交。厂家 SWO 提示不是实际必填规则，不可自行升级为必填。
- 日期没有 picker min/max；联系资料没有格式约束。备注150字符；前端空白联系人字符串可能通过布尔检查，服务端 IsNullOrWhiteSpace 会拒绝。
- 本页不显示正在处理工单明细，只告知存在重复；返回错误不会自动清表。

### 7. Web端对照说明

|状态|旧行为与现状逐项|证据|
|---|---|---|
|已还原|旧用户→在用设备→GetMaintenanceRelate→残件母号/联系资料/PHILIPS分支，现为对应 API 和 picker；旧 ccNoCount>0 隐藏保存，现服务端又做锁内去重|旧 DispatchApply.html:289-474、HandlerU.ashx:1831/1878；现 DispatchApply.js:296-531、MaintenanceAcceptanceRepository.cs:48-155|
|已还原|旧保存设备、来源、母号、联系资料、备注、SWO、派单日；未选来源保存 select；现出站字段及 NULL 处理保留|旧 DispatchApply.html:481-533；现 JS:549-630、Repository:78-129|
|平台差异/需确认替代方案|旧 success history.go 返回浏览器页；现提示后 navigateBack，没有显式刷新缓存协议|现 JS:613-619|
|部分还原/需确认|旧页面 SWO/日期亦只提示，不应凭 PHILIPS 标识擅自定必填；现厂家字段隐藏仍提交旧草稿，是否应清空需业务决定|现 JS:488-494、602-611|
|无法确认|旧运行时 session/IIS 二次权限、同名联系人和设备视图真实行数未连接验证；本包不把历史报告角色解释当实际权限|静态证据范围声明|

## 非维修派工申请 — `pages/Apply/NoServiceApply/NoServiceApply`

### 1. 页面定位与用户目标

员工申请非维修工作，服务类型决定客户、设备、原始工单、地址的必填关系。第一屏必须先确认本人未关闭派工总量是否超限，不能直接把页面理解为经理直接派工。

### 2. 入口与出口

Home 受付申请“新非维修”，无业务 query；返回 navigateBack，无短栈兜底。成功显示“提交成功”和后端 msg，确认后返回；不主动失效其他列表标签。客户/设备是本页内部选择抽屉，不是独立 route。审核归 `/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit`，本页不直接跳审核页。

### 3. 信息模块与字段全量表

|业务名|准确键名/出站键|类型、格式、单位|层次、可编辑、必填|来源、空值与依赖|
|---|---|---|---|---|
|服务类型|`selectedServiceType` → `serviceType`|string enum|核心、必选|协同工作、培训学习、库房、第三方、非特定出差；切类型清条件字段但不清工作内容|
|库房|`warehouseList[warehouseIndex]` → `warehouse`|string enum|库房时核心必选|北京办公室、北京牛栏山、上海办公室、上海设备库、成都办公室、广州办公室、沈阳办公室、西安办公室|
|用户类型|`userType`|TM/TC/FT|非特定出差时必选|TM特定用户设备（该服务类型初始默认）、TC特定用户未知设备、FT非特定用户；切换清客户/设备/地址|
|客户查询词|`optionKeyword` → `keyword`|string|抽屉辅助输入|空词清选项，不请求；第三方额外传 accountOnly=true|
|客户编号|`selectedCustomerId` → `customerId`|string|条件核心、选择|第三方/协同/TM/TC；接口选择结果|
|客户名称|`selectedCustomerName` → `customerName`|string|条件核心、选择/展示|第三方、协同工作、非特定出差TM/TC时必选；服务端优先从客户表读名称|
|设备编号|`selectedDeviceId` → `deviceId`|string|协同/TM必选|GetCustomerDevices，客户编号前缀且使用中|
|设备型号|`selectedDeviceModel` → `deviceModel`|string|次要、随设备只读|界面显示型号，提交同时带型号；服务端优先设备表|
|原始工单|`selectedOriRefNo` → `oriRefNo`|string|协同工作必选|GetNoServiceOriRefNoList，显示 `oriRefNo / refNo`；选设备后加载，换客户/设备清空|
|目标地址|`targetAddress`|string|培训学习/FT必填|输入 trim；无数值和长度限制|
|工作内容|`workContent`|string，多行不限长|核心、所有类型必填|trim；textarea maxlength=-1|
|未关闭数量|`unclosedCount` / 返回 `count`|int，件|核心告警只读|STD_Table RequesterBy LIKE 本人 且 DsipatchStatus=0，**不限定非维修**；>0显示提醒，>10锁服务类型/内容并隐藏提交|
|新派工申请号|返回 `data.refNo`|string|隐藏结果|协同为原母号/两位序号；库房/第三方 TQW-四位；培训/非特定 TQR-四位|
|新原始号|返回 `data.oriRefNo`|string|隐藏结果|无原始号时填自身 RefNo；前端不展示新号码|

字段总计 **14**。抽屉每项显示 `displayText`，key/总数属于选择列表的技术和辅助统计态。

### 4. 筛选搜索排序与Tab

无业务 Tab。客户抽屉先输入关键字；每页30，型号设备抽屉每页80；公共 pagination 互斥、触底追加、失败原页重试。第三方客户额外 `CustomerTable.AccountIF='Y'`，其他类型不加；客户名 LIKE、名称与ID升序。设备按型号、ID升序。与维修受付复用同 API，但此页显式分页，不能把维修受付也描述为分页。

### 5. 交互操作清单

1. **首次计数** GetNoServiceUnclosedCount，成功 <=10 开放表单，>10弹“你本人未关闭派工数量超10件，请完成以前派工后再派！！”；失败仍锁定并弹重试提示。
2. **服务类型切换**：协同显示客户+设备（选设备后母号）；培训显示目标地址；库房显示库房；第三方只客户；非特定显示用户类型并默认TM客户+设备。
3. **TM/TC/FT切换**：TM客户设备、TC只客户、FT地址。
4. **打开/搜索客户**：新抽屉空词不加载；客户查询带 accountOnly；选择客户关闭抽屉并清设备母号。
5. **打开/选择设备**：没客户 toast“请先选择客户”；打开即按客户加载；选择关闭，协同继续加载母号。
6. **客户/设备翻页与失败重试**：scrolltolower loadMore；首次错误“加载失败，点击重试”，追加错误 list-load-state 重试，空“未找到匹配客户/该客户暂无设备信息”。
7. **选择库房/母号**：native picker；无协同号显示“暂无可用工单号”。
8. **提交（核心写）**：按上述五类型分支校验，所有类型工作内容必填；先不可取消提示单条错误，再确认“确定要提交此非维修派工申请吗？”，按钮确定/取消。`SaveNoServiceApply` 出站基础 `{serviceType,workContent}` 加本分支字段；成功不可取消框后返回；失败保留表单。
9. **关闭抽屉**：遮罩、关闭、下拉、系统返回均先关抽屉；未选即无改变；无全表重置按钮。
10. **返回** navigateBack；无附件、复制、拨号、批量操作。

后端事务写 `NonServiceTable(RefNo,Ori_RefNo,Area,BU,Customer,ApparatusModel,SApparatusID,WorkContent,ServiceType,RequestBy,RequestDate,ReceiveDate,Recoder,RecordDate)`，姓名、区域、登录取服务端身份。非巡访按申请人区域 `AreaManagerTable.NoServiceAudit=1` 找审核人，写 SendMessageTable 微信队列（旧 MsgSource=ChargesBrowse_mobile）。界面五类型中没有巡访，后端另接受巡访 TQV-五位，属于未暴露契约，不是本页按钮。

### 6. 状态与边界场景

- 初始 formLocked=true，计数失败不放行；没有显式“重新查数量”按钮，提示刷新但需重进页。
- >10才阻止，10件允许；>0仅提醒。后端 SaveNoServiceApply 没有再次执行 >10 判断或逐分支客户设备/地址完整校验，只检查服务类型、工作内容、协同母号，前端约束不能当服务端权限。
- submitting在确认之后才置true，确认阶段可重复点击；无跨确认快照锁。本页记录实际行为，不据此改源码。
- 日期、金额输入不存在本页；数量只读。长工作内容不限长；其他普通 input 没有显式 maxlength，平台默认长度需真机确认。
- 过期业务响应的 requestApplicationApi 只抛普通Error，公共准入虽在进页检查，但在页内请求失效主要显示错误框/锁定，不统一跳登录。

### 7. Web端对照说明

|状态|具体旧行为与现状|证据|
|---|---|---|
|已还原|旧 GetNoColse 查所有本人 STD 未关闭 >10 锁定，现保持同阈值和口径；五服务类型及TM/TC/FT依赖已展开|旧 NoServiceApply.html:283-366；现 JS:311-460|
|已还原|旧协同从 GetRefNoForNoServiceInput 选母号、同母号生成子号；旧库房/第三方 TQW，培训/非特定 TQR，现相同|旧 HTML:452-481、HandlerU.ashx:4467；现 Controller:590-684|
|平台差异/需确认替代方案|旧客户设备下拉一次全部返回，现抽屉分页30/80，不减少可达结果|现 JS:464-764|
|部分还原/需确认|旧确认文案误用“确实要保存维修受付吗？”，现改“确定要提交此非维修派工申请吗？”；业务不变但文案不是逐字还原|旧 HTML:550；现 JS:1176|
|无法确认/需拍板|培训地址必填但后端只有 UserType=FT 才把 TargetAddress 写 Customer；培训当前不传 userType，地址不落业务字段。这与后端保留旧TM空客户逻辑有关，需确认旧培训应存地址还是维持空客户，不可替产品决定|现 JS:1126-1128；Controller:618-625、674|
|无法确认|未连接DB确认协同视图、通知队列消费者运行情况；后端未复核超限约束是否由其他层保证需运行时确认|Controller:517-719|

## 本包证据索引与未验证项

- 当前前端：`Senparc.Weixin.WxOpen.AppDemo/pages/Apply/DispatchApply/DispatchApply.{js,wxml}`、`NoServiceApply/NoServiceApply.{js,wxml}`。
- 后端：`Senparc.Weixin.Sample.WxOpen/Controllers/ApplicationAcceptanceController.cs:130-290,465-719`；`Services/ApplicationAcceptance/{ApplicationAcceptanceLookupRepository,MaintenanceAcceptanceRepository}.cs`。
- 旧Web一级模块：**受付申请 apply**；文件 `DispatchApply.html`、`NoServiceApply.html`；旧Handler逐来源为待移植版 Handler/HandlerU。
- 未做真实提交、微信运行、生产权限和数据库 schema 探测；本包是已读源码契约，不宣称线上验证完成。
