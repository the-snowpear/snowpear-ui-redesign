# /pages/PartManagement/PartStockBrowse/PartStockBrowse — 部品库存查询、详情与出入库

> 2026-11-29静态业务快照。此**一个注册route**承接库存查询、旧PartDetail详情、库存修改、附件、入库与批量出库，不把弹层当遗漏路由。未运行微信、旧站、数据库；只写资料、不改业务源码。

## 1. 定位、用户目标与一秒核心信息

- Home一级“部品管理→库存查询”。目标：识别具体库存件，判断在库/贷出/未记录，查询历史，入库或把已选件按借出/返修/归还/移库出库。
- 一秒信息：部品名称/号、SN/防伪、在库`now_stock`与贷出`last_stock`、状态、库房/棚架。**没有独立可用量/预占量/在途量字段**；不能把贷出解释成在途，也不能把两数相加当可用库存。
- 查询/详情无角色/区域/本人数据where；入库、库存编辑、上传/选主图仅需有效员工；出库要求Authority字符串含GM或PD；删附件含GM或PM。按钮不全部按权限隐藏，实际点击/后台再拒绝，不能编“库管角色”。
- 数据链`/api/PartManagement/*` → `PartManagementController.cs/.Stock.cs` → Contracts/PartManagementContracts.cs、PartStockOperationContracts.cs → `CanonPartsBrowseService`多个partial。
- 主要对象：PartsStockTable、PriceTableView（本页不读价格）、PartsModelTMSCLastTable、StorehouseTable、CustomerTable、HRPersonalInfoTable、PartsOrderApplyView、PartsApply_DetailTable、PartsDeliver_MainTable/DetailTable、PartsDeliver_DetailView、Parts_AttachFileTable、PartsStock_DetailTable、Parts_UpdateTable。
- 证据入口JS:278-325、筛选390-448；stock-actions.js:42-281；stock-form.js:4-24,85-101；stock-detail.js:48-239；Service/CanonPartsBrowseService.cs:88-252,328-425、PartStockWriteService.cs:16-17,70-260、PartStockOptionsService.cs:8-92、PartStockAttachmentService.cs:28-174。

## 2. 入口、出口、query、返回与刷新

- Home.js:660无query进入。初始只加载搜索/操作选项及日志，不自动查全表、不自动打开筛选；当前空态“暂无库存记录”。点查询或重置查询才有列表。
- 设备详情部品履历可进入 `/pages/PartManagement/PartStockBrowse/PartStockBrowse?nameId=<库存件ID>`（DeviceDetail.js:255）；公共准入完成后直接openDetail弹层，不另建PartDetail route；身份失效不打开旧上下文。
- 卡片点击openDetail `{id:nameId}`请求GetPartsDetail；图片点击previewImage不冒泡卡片；旧PartDetail已折入本页信息/附件/履历/日志四Tab。
- 所有保存成功静默refreshStockList，用当前mode/filters刷新库存；详情修改/附件成功再重载详情（附件保持attach Tab）；不是关闭页面回传eventChannel。
- 返回优先顺序：附件上传→出库→入库→详情→筛选→navigateBack；系统侧滑走同层拦截。关闭出库保留outParts篮子，重新打开清配送/申请选择，不清篮子。
- 下拉刷新当前active条件，初始active default也能查全表；触底在筛选/详情/入库/出库均关闭且hasMore时追加。没有跳PartsDeliverBrowse、DOA报告、维修详情或派工流程的现成点击边。

## 3. 字段全量表

### A. 库存列表与详情/编辑（按业务字段合并列出，键不混用）

“核心/次要/详情”是内容优先级，不是权限。展示缺值一般`--`，数量原null不等于0；只读字段无展示必填。编辑22列用`changes`字典**旧数据库列名**，不是DTO别名。

| 中文名 | 列表/详情API键；编辑changes键 | 类型/格式/单位 | 优先级 | 展示/编辑/必填 | 来源与特殊语义 |
| --- | --- | --- | --- | --- | --- |
| 库存件ID | `nameId`；请求`nameId` | string正整数 | 核心 | 列表隐藏身份键；详情信息Tab以`name_id`只读显示 | name_id，身份必需、不可改 |
| 部品名称 | `partsName` | string长文本 | 核心 | 列表/详情只读 | PartsName；编辑不改名称 |
| 部品编号 | `partsNo` | string长文本 | 核心 | 列表/详情只读 | PartsNo，不是Group |
| 序列号 | `seriesNo`；`SeriesNo` | string，去全部空白 | 核心 | 列表/详情/编辑 | CG时SN/防伪至少一项；非空改变查重 |
| 防伪号 | `captcha`；`CAPTCHA` | string，去全部空白 | 核心 | 列表/详情/编辑 | 与SN各自唯一探测，不自动生成条码 |
| BU | 详情`bu`；`type` | code | 次要 | 详情/编辑picker | N27=CL、N22=CT、N28=MR、N24=NM、N23=US、N21=XR、N99=OTH；本页MR而目录页MRI |
| 部品状态 | `status`；`Status` | string | 核心 | 列表/详情/编辑 | 良、不良、DOA、待试、未知；历史未知选项追加保留 |
| 当前在库 | `nowStock`；`now_stock` | 原string/编辑整数，件 | 核心 | 列表/详情/编辑可空 | SQL NULL→空；编辑可空或0..intMax、CG≤1；失焦空→0 |
| 贷出 | `lastStock`；`last_stock` | 原string/编辑整数，件 | 核心 | 列表/详情/编辑可空 | 不是累计已贷出总量；出库时覆盖为本次数，不是累加 |
| 摘要 | `abstract`；`Abstract` | string | 次要 | 列表/详情/编辑picker | 编辑候选PartsStockTable DISTINCT Abstract，包含空/历史原文 |
| 部品分类 | 详情`class`；`Class` | CG/GJ/SL | 核心 | 详情/编辑 | CG=常规(有序列号，唯一)、GJ=工具、SL=小零件(多个) |
| 库房 | `storeHouse`；`StoreHouse` | code string | 核心 | 列表/详情/编辑picker | StorehouseTable.Code，label Name(Code)；改非空需有效字典 |
| 棚架 | `address`；`address` | string | 核心 | 列表/详情/编辑必填 | 不trim存储但以空白判空；没有独立仓位编码/批次 |
| 归属 | 详情`belongTo`；`BelongTo` | 北京/上海或历史原值 | 次要 | 详情/编辑picker | 与Owner来源不同 |
| CMC部品 | 详情`cmcPart`；`CMCPart` | N/T/Q | 次要 | 详情/编辑 | N否、T是/TQ直接申请、Q是/从区域购买 |
| 适用机型 | `systemName`；`SystemName` | string长文本 | 次要 | 列表/详情/编辑 | SystemName |
| 适用部位 | `systemUnit`；`SystemUnit` | string长文本 | 次要 | 列表/详情/编辑 | SystemUnit |
| 制造商Name | 详情`producerName`；`制造商Name` | string | 详情 | 详情/编辑 | 原中文列名 |
| 制造商Model | 详情`producerModel`；`制造商Model` | string | 详情 | 详情/编辑 | 不合并适用机型 |
| 制造商PN | 详情`producerPN`；`制造商PN` | string | 详情 | 详情/编辑 | JS大小写不敏感取值 |
| 来源 | 列表`owner`、详情`source`；`Owner` | string | 次要 | API列表有但不显示；详情/编辑 | 原Owner=部品来源；不是BelongTo |
| 标签 | 详情`label`；`label` | textarea长文本 | 详情 | 详情/编辑 | 不作条码扫描 |
| 备注 | 列表`memos1`、详情`memos`；`memos` | textarea长文本 | 次要 | 列表非空/详情/编辑 | 读SQL去LF/CR/TAB/空格，编辑新值原文保存 |
| Description | 详情`description`；`Description` | textarea长文本 | 详情 | 详情/编辑 | 可空 |
| note | 详情`note`；`note` | textarea长文本 | 详情 | 详情/编辑 | 与memos不合并 |
| 盘库结果 | 详情`stockTakingResult` | string | 详情 | 详情只读 | 原盘库结果；当前无盘点提交 |
| 历史贷出1 | 列表`lastStock1` | string | 详情 | API有、页面未消费 | 原last_stock1，与last_stock独立，不能替换 |
| 主图片 | 列表`picture` | URL/path | 次要 | 非空图片预览 | PartsStockTable.Picture，旧Upload路径转API域；非图片不造占位业务 |

编辑字段22个：SeriesNo、CAPTCHA、type、Status、now_stock、last_stock、Abstract、Class、StoreHouse、address、BelongTo、CMCPart、SystemName、SystemUnit、制造商Name、制造商Model、制造商PN、Owner、label、memos、Description、note。`changes`只传实际变化；请求DTO有`stockTakingResult`但当前页面不发/Service不使用；`operationId`已退役，非空后端明确拒绝，不是现用幂等字段。

### B. 入库表单与隐藏联动

| 中文名 | 入库payload键 | 类型/默认/单位 | 编辑与必填/来源 |
| --- | --- | --- | --- |
| 新旧来源 | `newOrOld` | New/Old，初始空 | 隐藏必需，由在库查询/型号选择决定 |
| 库存ID | `nameId` | string | Old隐藏必需，不能手输 |
| 型号ID | `modelId` | string | New隐藏必需，来自PartsModelTMSCLastTable.ID |
| 部品名称 | `partsName` | string | 只读回填，必有；服务端重新取真实型号/库存值 |
| 部品编号 | `partsNo` | string | 只读回填，必有 |
| 数量 | `quantity` | int，默认1，件 | 必填≥1，CG只能1，其他可多件；拒绝小数 |
| 序列号 | `seriesNo` | string | 编辑，CG与captcha至少一项；去全部空白 |
| 防伪号 | `captcha` | string | 编辑，与seriesNo联动查重 |
| 部品分类 | `partsClass` | CG/GJ/SL，初始空 | picker必选 |
| 部品状态 | `partsStatus` | 良/不良/DOA/待试/未知，初始空 | 必选；Old回填后特意清空，不沿用旧状态 |
| 入库摘要 | `abstract` | 进货/借用/暂存/购买/返修/返回，初始空 | 必选；不是详情旧“送修”固定项 |
| 是否CMC | `cmcPart` | N/T/Q，初始空 | 必选，上述code/label；同时后台TMCpart=(值!=N) |
| 归属 | `partsOwner` | 北京/上海，初始空 | 必选 |
| 库房 | `storeHouse` | code，初始空 | 必选有效StorehouseTable |
| 棚架 | `address` | string | 必填非空白 |
| 来源 | `source` | string | 可空，自由输入，不是归属picker |
| 适用机型 | `systemName` | string | 回填可编辑 |
| 适用部位 | `systemUnit` | string | 回填可编辑 |
| 制造商名称 | `producerName` | string | 可编辑/可空 |
| 制造商型号 | `producerModel` | string | 可编辑/可空 |
| 制造商PN | `producerPn` | string | 可编辑/可空 |
| BU | `bu` | code | 隐藏由型号Modality或库存type回填，不在入库字段行编辑 |
| 受付号 | `refNo` | string | 可选文本，未验证派工/受付存在 |
| 备注 | `remarks` | textarea长文本 | 可空、maxlength=-1 |
| 原在库 | `nowStock` | string/可空 | Old隐藏回填，后台锁后重读，不信客户端数量 |
| 原贷出 | 本地`lastStock` | string/可空 | Old隐藏回填，后台锁后重读 |
| 原SN/原防伪 | `seriesNoOld`、`captchaOld` | string | 隐藏；未变标识跳过历史重复校验 |
| 在库查询字段/文本 | 本地`identifierSelector/identifier`→请求`selector/keyword` | SC/CAPTCHA/SeriesNo；默认SC | SC=序列号或防伪号，CAPTCHA防伪号，SeriesNo序列号；精确匹配，输入去所有空白 |
| 型号查询字段/文本 | 本地`modelSelector/modelKeyword`→请求`selector/keyword` | PartsName/PartsNo，默认PartsName | **前缀**匹配；允许空关键字查全目录分页；选择后GetPartModel回填 |

入库没有label/Description/note编辑；不因为详情有字段就补进入库请求。CG新件零库存、Old存量校验的细节见第6节。

### C. 出库表单

| 中文名 | payload/内部键 | 类型与来源 | 条件/必填 |
| --- | --- | --- | --- |
| 出库类型 | `type` | lend借出/repair返修/return归还/move移库 | 默认lend，必有 |
| 客户查询 | 本地`keyword`→GetStockOutCustomerOptions.keyword | string，CustomerName包含 | 非move显示；清查询先清申请/明细 |
| 客户ID | 本地`customerId` | CustomerTable.CustomerID，默认select | 过滤申请选项，不是直接落主单外键 |
| 接收单位/目标库房 | `customer` | string或库房code | lend/repair可由申请填CustomerName；return自由输入/客户选择必填；move有效库房必填 |
| 部品申请 | `appId` | string正整数 | lend/repair必选，来源审批状态LIKE合格 |
| 受付号 | `refNo` | string | lend/repair由申请真实RefNo；return强制'33'、move强制'11' |
| 接收人 | `receiver` | string | return/move必填可输入/选在职姓名；lend/repair强制清空 |
| 说明 | `memos` | textarea | move必填非空白，其他可空；后台去所有空白 |
| 出库件ID | `parts[].nameId` | string正整数 | 每件必需，不允许重复同库存ID |
| 部品名称/编号 | `parts[].partsName/partsNo` | string | 来自所选库存，后台重读真实值 |
| 出库数量 | `parts[].quantity` | int，件 | 默认当前nowStock，1..加入时maxQuantity；后台再核实时库存 |
| 申请明细 | `parts[].appDetailId` | string正整数 | lend/repair逐件必选且归该appId；return='33'、move='11' |
| 所选件SN/防伪 | 本地`parts[].seriesNo/captcha` | string | 显示核对，不在PartStockOutItem DTO保存 |
| 加入时上限 | 本地`parts[].maxQuantity` | number | 增减边界，不是后台真实库存依据 |

DTO另有`receiveUnit`但当前页面未提交、Service未使用；本地picker索引与customerId/keyword虽然被Object.assign带上请求，DTO未消费，不应当数据库字段设计。

### D. 附件、履历与日志全字段

- 附件API `attachments[]`：`id`隐藏关联ID；`fileType`类型原文；`fileName`名称；`location`原地址（页面会显示）；`downloadUrl`受Session下载地址（本地受管附件才有）；`checked`是否主图（1/true）；`uploadTime`yyyy-MM-dd HH:mm:ss；`uploader`上传员工。8键全部有业务用途。
- 部品履历API `usedItems[]`：`id`行键、`deliverNo`发货号码、`refNo`受付号、`engineer`Engineer1、`partsName`部品名、`partsNo`编号、`nameId`库存ID、`qty`数量文本件、`offsetType`消账类型、`deliverDate`yyyy-MM-dd、`customerSignTime`签收时间、`useConfirmDate`使用确认时间、`returnDate`分站返回接收日期、`offsetDate`消账时间。模板显示refNo/qty/engineer/deliverNo及六段流转/类型，partsName/partsNo/nameId接口保留但JS不带入展示行；无部分剩余量。
- 日志API `logItems[]`：`id`键、`deliverID`出库主单ID、`refNo`、`worker`、`date`yyyy-MM-dd HH:mm:ss、`documentType`zl、`documentNo`hs、`summary`zy、`memo`、`provider`、`action`、`owner`zrr。模板显示refNo/action/date/worker/单据/单号/责任人/摘要/memo；deliverID只隐藏，provider接口有但JS不消费。
- 上传待选本地项：`id,path,fileName,isImage,status,selected,token,error`，ready后加`location,fileType`。不是已关联附件，必须勾选保存。

## 4. 全部搜索、默认、排序、分页与Tab

| 筛选 | 准确filters键 | 默认/匹配列与规则 |
| --- | --- | --- |
| 部品选择器+文本 | `partsSelecter`,`name` | PartsNo/PartsName/All；All查两列OR；文本去全部空白后包含 |
| SN选择器+文本 | `snSelecter`,`sNo` | CAPTCHA/SeriesNo，默认CAPTCHA；去全部空白包含 |
| 适用机型 | `systemName` | 多选逗号串，SystemName每项LIKE OR |
| 适用部位 | `unitName` | 多选，SystemUnit每项LIKE OR |
| 库存状态 | `stockStatus` | All不限；ZK在库=now_stock>0；DC贷出=last_stock>0；WK无库存=now_stock<1 |
| 所在仓库 | `storeHouse` | 多选StoreHouse LIKE OR |
| 棚架 | `address` | 多选address LIKE OR |
| 归属（实际来源） | `owner` | 多选**Owner** LIKE OR，不是BelongTo |
| 部品状态 | `status` | 多选Status LIKE OR，候选为表实际值，不局限写入5状态 |
| 摘要 | `abstract` | 多选Abstract LIKE OR，候选实际值 |
| 入库起/止日 | `dateFrom`,`dateTo` | 以pic日期>=/<=包含当天；可单边；解析失败忽略，不提示日期格式错误 |
| 关键字 | `keyword` | 去所有空白，九列OR：PartsName、PartsNo、SeriesNo、CAPTCHA、memos、制造商Name、制造商Model、制造商PN、Description |

- 筛选维度AND，维度内多值OR；逗号是旧多选分隔符，选值不trim，包含字面All时整维不限（不只等于All），All与具体值同选时All优先。
- 七组多选候选来自PartsStockTable distinct原值，前置All；仅重算未选/含All的维度，保留具体已选候选；候选级联只受机型/部位/仓库/棚架/Owner/状态/摘要和ZK/DC影响，**不受文本/日期/关键字影响，WK也不限制候选**。
- 初次不查；点击查询允许空条件查整张库存表；重置清全部筛选、重新取选项并立即default整表查询；无“至少一条件”阻止。
- 排序PartsName ASC,name_id ASC，用户不可改；20/页，Controller最多50，totalCount与list同where，hasMore明示。共享分页工具负责查询快照/互斥/旧响应失效。
- >100提示“查询结果超过100个，为更好浏览，请选择合适条件查询！”，非拦截；恰100无提示。
- 详情Tab info信息/attach附件/used履历/log日志；详情一次取全部，不给这三集合分页。附件UploadTime ASC,ID ASC；履历发货日DESC,ID DESC；日志rq DESC,ID DESC。入库型号查询独立20/页，后台50上限、按PartsName+'('+PartsNo+')',ID ASC，不截50条总集合。

## 5. 全部动作、弹层、确认、API与副作用

### 查询/详情/编辑

- 搜索、日期/多选/文本输入、重置/查询、首屏和追加重试、下拉、触底、卡片详情、图片预览、详情四Tab、关闭/返回。
- 详情“修改/取消修改”打开22字段编辑；取消清修改。保存先本地校验→标识CheckStockIdentifiers→modal“确认保存修改吗？”→`EditStock {nameId,changes}`，只发有变化字段；无变化直接退出编辑。
- EditStock后台锁定库存，合并旧值再验证；更新白名单字段，写PartsStock_DetailTable action/zy=修改及Parts_UpdateTable审计；没有乐观expectedVersion，后保存可以覆盖已改字段。成功“保存成功”，详情/库存刷新。

### 入库（核心写操作）

- “入库”无GM/PD前置，打开空表单；“在库查询”要求标识非空，先清旧选择再`FindStockByIdentifier`精确找SN/防伪；历史多行命中取末行。无命中标New并提示去查型号，有命中Old回填身份/库存/来源等，清本次状态与摘要。
- “部品查询”→SearchPartModels前缀查；下拉选一型号→GetPartModel填名称/号/机型/部位/BU；查询/选择新对象不混用上一条身份。型号“加载更多/重试”独立分页。
- SN/防伪失焦CheckStockIdentifiers，重复时新入库字段清空、编辑恢复原值；保存还在事务中查重，不仅靠失焦。
- 保存本地必填/整数/CG校验→再次查标识→modal原文“确认保存入库吗？”→SaveStockIn；成功“部品入库成功！”关层刷新。取消没有额外“已取消”弹窗。
- New从真实型号创建PartsStockTable；Old数量加到ISNULL(now_stock,0)，更新pic=GETDATE及属性；写PartsStock_DetailTable io=0/action=入库/数量/受付/来源/责任人及Parts_UpdateTable审计。Old标识改变另写差异日志。

### 出库篮子与出库（核心/危险写操作）

- 仅卡片`Number(nowStock)>0`有“加入出库”；modal“确定将该部品加入出库列表吗？”，同nameId拒绝“该部品已经在出库列表里！”。默认把**全部当前在库数**放入quantity/maxQuantity，不默认1。
- “出库”按钮始终显示，点击先加载CanOut；无权限“你无权限操作！”，空篮子“请先选择部品并加入列表！”。打开默认lend，拉申请、清客户/关联/接收资料。
- 每件增减只能1..maxQuantity，超限“申请数量不能超过库存！”，下限“部品数量至少为1，可使用移除按钮删除。”；移除modal“确实要移出该部品吗？”。没有批量全选、扫码加入、直接数量输入框。
- type切换清appId/refNo/customer/receiver和全部appDetailId；lend/repair加载申请。客户查询CustomerName包含→客户picker→申请范围刷新；申请选项默认最近10条未关闭且审批状态LIKE合格，选客户后SApparatusID LIKE CustomerID+'%'且合格、不再CloseDate限制、不截10；标签RefNo--申请人--医院---机型。
- 选择申请后GetStockOutDetailOptions列该AppID全部PartsApply_DetailTable.ID/PartsName--PartsNo，每件必须选一明细；不额外核部品型号相同，也不限制申请Qty剩余，不能编“可领数=申请剩余”。
- return接收单位/人必填，appId/refNo/appDetailId强制33；move目标有效库房/接收人/说明必填，三关联强制11。接收人可手输或HR非离职/退休姓名选项；lend/repair receiver清空。
- modal“确认保存出库吗？”→SaveStockOut；后端GM/PD再鉴权、正整数去重、锁库存实时核充足，生成lend PL/repair PS/return PR/move PM-yyyymmdd-两位序号，写PartsDeliver_MainTable与每件Detail，now_stock-=quantity、**last_stock=本次数量覆盖**、Abstract=英文type，写库存日志/审计。成功“部品出库成功！”清篮子关层刷新。

### 附件与主图

- 附件Tab上传→独立上传层，picker每次9。ActionSheet四项“打开手机摄像头”“打开本地相册”“打开本地文件”“从聊天记录选取文件”；wx.chooseFile能力检测，不支持明示；取消静默。
- 选择逐个UploadStockAttachment `{nameId,originalName,file}`暂存，未关联DB；本地状态uploading/ready/failed，图片可预览、失败可“重试上传”、复选默认勾选。保存所选要求至少一件且全ready/token，错误“文件未加载完成或者未选择文件，请确认后保存！”。
- SaveStockAttachments `{nameId,tokens}`验证当前本人/件、去重token+既有关联location，关联Parts_AttachFileTable Type=Stock并审计；如果没有主图，自动取第一张图片设主图。成功“附件保存成功”重载attach和列表。
- 主图“已选择”仅文字；图片未选时“设为主图”→SelectStockAttachment `{nameId,attachmentId}`，清其他Checked、写当前Checked及库存picture，审计；无确认modal。
- 所有附件显示“删除”，点击modal“确实要删除吗？”后检查PM/GM，后台再鉴权→DeleteStockAttachment；删除仅关联行+审计，不删除物理文件、不清库存Picture。取消无追加提示。
- 图片previewImage；下载受管附件GET DownloadStockAttachment?attachmentId=，Header X-Session-Id；外部location直接取。图片保存相册、Office/PDF openDocument(showMenu)、其他shareFileMessage，未支持则saveFile；成功“已保存到相册/已保存文件”；401统一登录、404“服务器文件不存在（404）”，其余失败可重试。

## 6. 加载、空、权限、禁用、重复与数量边界

- withPageAuth/auth-state+本页ensureAuthorizedPage认证，错误可重试。PartManagement后端SessionId/Login/LastLoginTime14天；操作GetStockActor必须有姓名。CanOut字符串contains GM/PD，删附件contains GM/PM，不是完整枚举集合，保留实际条件。
- 查询首次/刷新loading，成功空正常空态；reload失败清列表/计数、显示加载失败+“重试刷新”；more失败保留已有；选项失败toast，详情失败toast并关闭详情；并发detailVersion/inVersion/outVersion阻旧响应回填。
- 数量显示：now>0优先“在库”，否则last>0“贷出”，now为空且last不正“库存未记录”，其余“无库存”。WK now<1包含负数、0但**不含NULL**，标签不是完全互斥数据分类；在库与贷出筛选可分别命中同一件。
- Old入库：实时now>0或last>0拒绝；CG必须now明确=0，NULL/负数不准常规件重复入库。GJ/SL只挡正库存/正贷出，历史负now可加数量，未有额外负库存修复确认；数量加法未见独立int溢出保护，数据库错误整体回滚。
- CG数量入库=1；编辑now/last可0或1，允许两者都1（没有互斥禁止）。编辑失焦去全部非数字字符，`-1`可能被改成`1`、空→0；如果绕过失焦后端校验非负int。新/改SN/防伪查全库存不限定在库>0，旧标识未变跳过历史重复限制。
- Out对每件≥1且不能重复ID，后端按整数ID规范化防01/+1等重复；锁后校库存，不允许扣成负，但last_stock覆盖可能与历史累计/last_stock1不一致，这是旧契约不是可用量计算。
- 写按钮stockSaving互斥，跨账号/环境不发后续写；stock-write-operation每次明确提交只发一次，退役operationId不会重放。**网络结果不明提示“提交结果未确认，请先查询库存及操作履历，避免重复提交”**，没有持久幂等回执，不承诺手动重试去重。
- 入/出/改在事务中做校验与日志、失败回滚；无撤销/回滚按钮、作废库存/出库单、部分归还余量拆单或再次消账动作（消账在另一页）。
- 库存长文本读NVARCHAR(MAX)，不统一1000截断；编辑多数字段maxlength=-1，无前端最大业务长度（实际DB容量未现场查）。附件名称>200或空/扩展空或>10/路径非法拒绝；无显式单文件MiB限制代码，受宿主请求体约束；token绑定账号与库存、不得跨件使用。SVG作为主图类型支持，但微信previewImage/相册对SVG不保证，失败提示保留。
- 本组没有价格权限或库存低于N预警；唯一查询阈值total>100。测试ID写拒绝；后台测试响应按普通列表/详情使用，不前端造数据。

## 7. 旧Web对照、差异与需用户决定项

权威旧移动`待移植/TQM/part/PartStockBrowse.html`和`PartDetail.html`（部品管理）。普通SQL查询、型号/库房候选用`/tools/HandlerU.ashx t=GetQueryResult`；七维联动候选**另用**`/tools/HandlerPart.ashx t=GetPartsStockCondition`（旧库存页697-717、仓库HandlerPart:494-652）。写实际`/tools/HandlerPart.ashx` PartsInSave/PartsOutSave/PartsEdit/PartsDetailFileUploadSave/PartsDetailFileUploadDel/PartsDetailFileChecked；文件`FilesUpload.ashx`。按仓库版本核对，外部同名版本不混用。

| 能力 | 状态 | 旧与当前具体对照 |
| --- | --- | --- |
| 库存筛选、九列关键字、七多选级联、ZK/DC/WK/pic | 已还原 | 旧979-1098同范围；当前补PartsSelecter=All有效查两列，不把All当SQL列 |
| 初次不查、空筛选查询全表、>100提示 | 已还原 | 旧GetPartsList按PartsName；当前补ID稳定排序、20行分页，不更改结果集合 |
| PartDetail四Tab/22编辑字段/附件/履历/日志 | 已还原 | 旧独立PartDetail?name_id变成本route弹层；字段完整，接口的lastStock1/provider等未展示项明确保留 |
| 入库识别、CG唯一、数量/CMC/归属/库存阻断 | 已还原 | 旧标识精确、型号前缀与新旧写入；当前后台加锁重查与原子日志，旧存在debug alert(ok)不作为业务需求保留 |
| 出库四类型/33/11/PL-PS-PR-PM/last_stock覆盖 | 已还原 | 旧PartsOutSave727-790与当前一致；不是将贷出改累计，也不创建在途字段 |
| 出库GM/PD与删附件GM/PM | 已还原 | 当前前后端均检查；其余入库/改/上传未加新角色门槛 |
| 来源与归属标签 | 部分还原 | 筛选UI“归属”实际查询Owner部品来源，详情source/编辑Owner同属来源；BelongTo另表示北京/上海或历史原值的归属。旧筛选也Owner，现标签不一致是已核事实，不能互换查询字段；真实Owner候选未取样 |
| 盘点结果 | 部分还原 | 旧PartDetail有留库/淘汰/移库picker并提交PKResult；实际HandlerPart.PartsEdit盘库写SQL已注释，当前只读显示盘库结果、不提供盘点保存。不能声称旧有效盘点写入已证明 |
| 超时幂等 | 无法确认 | 旧无持久回执，当前也不增加表；互斥+事务不等于重试必去重。是否需要新幂等属于业务决定 |
| 图片/文件平台 | 平台差异/需确认替代方案 | 旧浏览器下载任意Location；当前图片保存相册、文档打开/其他分享保存，SVG支持受微信影响；不把文件格式限制误认为业务拒绝 |
| 删除主图 | 已还原 | 两端只删附件关联和审计，不清库存Picture/物理文件；可能保留主图引用，是否调整需业务决定，不自行改源码 |
| 整数/历史负库存 | 已还原 | 旧详情失焦只留数字且CG≤1，当前保持；历史NULL/负数/在库贷出并存按真实字段展现，不伪造“健康库存” |

当前没有批次号、条码扫描、价格金额、可用与在途换算、仓库维护CRUD、出库撤销/作废。采购另组，不能因库存有出库就新增采购申请流程。
