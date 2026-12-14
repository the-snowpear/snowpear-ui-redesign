# 03 业务实体、字段契约、枚举、状态与样本

> 取证基线：2026-11-29 当前工作区（包括未提交修复），不是生产发布版本。只读取业务源码、旧 Web 和操作规范；没有修改业务源码、切分支、提交、启动服务或部署。

## 1. 使用范围与证据强度

本包的正文与附件合在一起可独立用于设计，不需要设计师先反查源码才能知道字段、候选或条件。`path:line` 是可审计出处，不是将解释工作交给下游。

- **当前已实现**：JS 实际请求、Controller/Contract、Service 的映射与写入条件。
- **Web 有、当前缺失/不同**：必须给出具体版本根；不能将 PC 与移动页的同名 handler 当成同一实现。
- **平台差异**：附件暂存凭据、原生选择器、只读状态等不自动等于迁移缺失。
- **需产品确认**：仅列现存冲突的最小选择；不在此制定新业务规则。
- **证据边界**：实时字典、真实型号、数据库类型/可空性/主外键未核验不是产品决策，不能要求用户为未查到的数据“定规则”。

### 1.1 本包文件

| 文件 | 内容 |
| --- | --- |
| `03-domain-data-and-enums.md` | 实体语义、关联、编号/日期/精度/空值、数据作用域、差异与边界 |
| `03a-field-contracts.md` | Controllers/Contracts 的705个公共类型、4736个声明字段/位置record参数；类型、默认值、继承、精确出处，供检索补充，不替代本文语义 |
| `03a-inline-contracts.md` | 其余Controller内联31个公共类型/274个声明字段（含联影矩阵），另列3个Contracts只读计算属性 |
| `03a-enums-and-transitions.md` | 去重后的固定枚举、动态字典来源、Web/JS/后端对照、实际写操作转移 |
| `samples/domain-samples.json` | 每类核心实体 3 条完整一致结构的填稿数据；逐类记录来源、脱敏和一致性说明 |
| `03a-sample-catalog.md` | 样本目录、字段定义与来源索引、数量和使用边界 |

### 1.2 路径记号（均为绝对根）

为使证据表可读，以下前缀是路径展开规则，不是另一份外部索引。

- `R` = `D:/Project/Senparc.Weixin.Sample.WxOpen/`
- `B` = `R` + `Senparc.Weixin.Sample.WxOpen/`
- `F` = `R` + `Senparc.Weixin.WxOpen.AppDemo/`
- `M` = `R` + `待移植/`（仓库移动旧站：页面在 `TQM/`，handler 在 `tools/`）
- `P` = `D:/Project/webdatabase/TQ/`（PC 页面）
- `H` = `D:/Project/webdatabase/tools/`（PC 页真实引用的 handler 根）

例如 `BServices/LegacyDevice/LegacyDeviceService.cs:48` 即 `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/LegacyDevice/LegacyDeviceService.cs:48`。旧 PC 来源以 `Rdocs/legacy-page-source-map.json:2-13` 为已核定位：客户、安装设备、公司、产品、财务发票详情及 DOA 使用 `P`，不能用外部较旧的 `D:/Project/webdatabase/TQM/` 代替。`H` 与 `Mtools/` 的同名 handler 不是相同版本；本包只对已读条件作结论，不宣称任意一套就是部署事实。

### 1.3 数据库只读查询执行结果

已完整读 `Rdocs/server-operations.md:1-117` 与 `R.claude/skills/wechat-miniprogram-migration-review/references/sqlserver-inspection.md:1-254`。按授权仅做既有 SSH 入口连通性检查，`ssh -o BatchMode=yes -o ConnectTimeout=15 workserver "hostname"` 返回 `127.0.0.1:2222: Connection refused`，失败发生在认证前。

**本次 SQL 执行数为 0**；数据库名、服务器版本、兼容级别、列类型、NULL/default、对象存在性、真实枚举、计数和业务样本都没有在线核实。没有更换端口、绕过主机密钥、恢复隧道、安装组件、远程写文件或执行 DDL/DML。可行后续方式是既有映射恢复后，先只读 `DB_NAME()/SERVERPROPERTY('ProductVersion')/compatibility_level`，再针对本文命名对象做最小元数据/有限去标识聚合；本包没有把该步骤写成已完成，也未附带任何凭据。

历史源码注释中的“已查库”只代表历史开发记录，例如 `BServices/Dispatch/DispatchReimburseService.cs:157-159` 的空串行数量说明，**不是本次查询结果**，不用于样本比例或真实分布。

## 2. 统一字段解释与禁止推断

### 2.1 不存在统一全局字典

当前没有可据以认定业务真值的单一 dictionary/formatter/api 模块。固定候选分散在页面 JS 与 Service；动态候选来自接口/表/视图。共享 `Fpages/Apply/quickapply/common.js:104-135` 只负责字符串修剪、路由解码和空展示；`:138-193` 负责 JSON POST/会话注入及响应外形检查，**不会统一状态**，HTTP 成功也不等于业务成功。

- `normalizeString(null/undefined)` → `""`；`formatFieldValue` 空值 → `--` 是显示占位，不得反写数据库。
- `Fpages/Other/directory-common.js:9-24` / `Fpages/PartManagement/repair-common.js:10-25` 再要求 `success === true`；`session_invalid/bind_required/employee_ineligible` 属准入结果，不是工单状态。
- JSON 内部键可能是 camelCase、PascalCase 或中文；通用页面有大小写容错，不可因此随意改字段名。付款 `RefNo_ID` 与 `RefNoID` 是显式不同 JSON 键（`BControllers/Contracts/FinanceManagementContracts.cs:612-616`）。

### 2.2 编号与关联键

| 键 | 已实现含义和规则 | 证据 |
| --- | --- | --- |
| `CustomerID` | 8 位字母数字；新建用 6 位 `ok_geo.id` + 同区县 2 位序号，最多 99；不是医院名称或内部 `ID` | `BServices/LegacyCustomer/LegacyCustomerService.cs:20-21`；`BServices/LegacyCustomer/LegacyCustomerService.Write.cs:47-50` |
| `SApparatusID` | 11 位字母数字安装设备号；许多历史关联按前 8 位医院前缀查，不是精确设备外键 | `BServices/LegacyDevice/LegacyDeviceService.cs:19-23`；`BServices/LegacyCustomer/LegacyCustomerService.Read.cs:18-23,31` |
| `SaledDeviceID` / `ApparatusPartsID` | 设备号 + 2 位/3 位明细序号；分别最多 99/999；服务端锁内重新校验下一号 | `BServices/LegacyDevice/LegacyDeviceWrites.cs:85-106,125-134` |
| `PMID` | 产品业务编号 `PM-yyyyMMdd-NN`，每日最多 99，计数取号并跳过冲突 | `BServices/LegacyDirectory/LegacyDirectoryService.Product.cs:55-64` |
| `RefNo` | 派工业务号，跨 ServiceTable/NonServiceTable/STD_Table/收费/部品/报告关联；不要把它与各表整数 `ID` 合并 | `BServices/HomeDashboard/HomeDashboardDispatchWorkflowActionService.cs:15-23`；`BServices/HomeDashboard/HomeDashboardDispatchWorkflowActionService.Legacy.cs:98-104` |
| `CCNo` | 报修/在线受付号，不是 RefNo；在线受付与区域派工是两个实体 | `BControllers/Contracts/ReviewConfirmationContracts.cs:64-89`；`BServices/HomeDashboard/HomeDashboardOnlineSupportDetailService.Sql.cs:6-8` |
| 数坤 `SWO`、`id`、`RefNo` | 厂家工单号、数坤记录主键、内部派工号三个键；不能用任何一个替代另两个 | `BControllers/Contracts/DispatchShuKunContracts.cs:51-79,99-136` |
| 数坤内部号 | 生成派工为 `TQS-00000` 风格；创建关联受付为 `S-00000` 风格，取号策略只按源码解释，不构造完整工单编码标准 | `BServices/Dispatch/DispatchShuKunService.cs:1718,1741` |
| 出库号 | `lend→PL`、`repair→PS`、`return→PR`、`move→PM`，形如 `PL-yyyyMMdd-NN`；`DeliverNo` 在不同表可能是主表整数 ID 或可读发货号 | `BServices/PartManagement/PartStockWriteService.cs:193-207` |
| `NameID/name_id` | 库存主键；`PartsNo` 是型号零件号，`SeriesNo/CAPTCHA` 是可查重单件标识，不能互换 | `BServices/PartManagement/PartStockOptionsService.cs:29-50` |
| `PAID`、`Payment_ID` | 采购业务号与付款主键，`PAID` 不是付款已付的状态代码；付款状态代码恰另有 `PAID/PART/UNPAID` | `BControllers/Contracts/FinanceManagementContracts.cs:590-639` |
| `ContractId`、`ContractID1`、`ID` | 列表业务号、详情另一个合同号字段与数据库主键同时存在；不要合成一个“合同编号”字段 | `BControllers/Contracts/FinanceManagementContracts.cs:936-954,974-999,1033-1049` |
| `fp_source_ID/RefNo_ID/RefID` | 各来源表内部主键；界面业务号由 RefNo/ContractID/fp_no 等生成；多态来源不能只拿主键做跳转 | `BServices/FinanceManagement/ReceiptDetailService.Actions.cs:82-84`；`BServices/FinanceManagement/PaymentBrowseService.cs:174-178` |

> 这些是源码应用约束，不是在线数据库主键/外键已证实。带 `LIKE prefix`、姓名 `LIKE`、逗号文本的关系不冒充数据库外键。

### 2.3 日期、时区、精度与空值

1. **日期形态**：大部分日期为 `yyyy-MM-dd`，分钟时间 `yyyy-MM-dd HH:mm`，审计时间可到秒；SQL `CONVERT(...,23/120/121/126)` 返回无时区文本。业务操作多用 `DateTime.Now/GETDATE()`，未证明服务器时区就是 UTC+8，设计不得给所有历史时间补 `Z` 或做 UTC 偏移。附件 ticket 的 `ExpiresUtc` 是明确例外（`BControllers/Contracts/MaintainReportContracts.cs:4-10`）。
2. **范围不统一**：收费日期是含首尾日（`BServices/FinanceManagement/ChargesBrowseService.cs:791-799`）；付款截止日严格 `<`（`BServices/FinanceManagement/PaymentBrowseService.cs:235-238`）；FSM 申请 DTO 明说严格 `>/<`（`BControllers/Contracts/DocumentContracts.cs:165-169`）；数坤创建/到场严格 from/to helper（`BServices/Dispatch/DispatchShuKunService.cs:1146-1149`），不能统一成 UI 自选的“闭区间”。数坤默认到场窗口 `DATEDIFF(day,GETDATE(),PlanDate) BETWEEN -4 AND 7`（`:1109-1115`）。
3. **NULL ≠ 0**：合同金额、付款申请/实付金额、收费总额、目录价格为 `decimal?`（可空接口类型，并非数据库已核类型）；返回 null 时留空/未知，不展示 `0.00`。发票/到款若 SQL 明确 `ISNULL(...,0)` 才是接口零值。证据 `BControllers/Contracts/FinanceManagementContracts.cs:627-629,765,993-994`；`BControllers/Contracts/PartManagementContracts.cs:170-172`。
4. **金额**：台账展示主要 `DECIMAL(18,2)`，F/P 合同额读成 `decimal(13,2)` 字符串，写入允许 SQL money 范围/4 位精度；PC 发票金额写验证 4 位（`BServices/CRM/FunnelDetailService.cs:27,140-145`；`BServices/FinanceManagement/ReceiptDetailService.Actions.cs:15-16`）。不可把所有写字段预先取 2 位。未从字段名证明币种的地方不自动贴人民币；有明确元标注的数坤合同金额是元（`BServices/LegacyDevice/LegacyDeviceQueries.cs:30`）。
5. **数量**：库存入出库要求正整数，`CG` 入库单件为1且需SN或防伪号。**部品申请Qty不同**：接受字符串/旧数字JSON，空→0，允许smallint整数范围-32768..32767，不将`1.9`截断，也不自行增加正数门槛（`BServices/ApplicationAcceptance/PartsApplyService.cs:119-126`；`BControllers/Contracts/ApplicationAcceptanceContracts.cs:175-181`）。收费部件DTO的Amount虽是decimal，新增/详情保存都校验int范围整数（允许负，不新增正数门槛）；新增AmountText空或字面`0`计费按1件，`00`/`-0`/带空白0按数值0；详情WX来源每行售价不乘数量，SFD来源数量0按1后乘价（`BServices/FinanceManagement/ChargesBrowseService.cs:384-405`；`BServices/FinanceManagement/ChargesBrowseService.Detail.cs:31-35,63-68`）。三者不能共用数量或计费转换器。
6. **单位**：旅途/工时为小时，休假/换休为天，床位为张、门诊量为人次、CRM 医院年收入及影像年收入标签为**千万元**；这些不能改成财务元（`Fpages/CRM/CRMDetail/CRMDetail.js:185-195`）。部品的 `Unit` 是动态字典，不推断全部为“件”。
7. **字符串布尔**：客户 `军队医院` 仅 `1/true/True` 转 true，其余非空转 false；空先转 NULL；`FirstSale` 是 Y/N；`AccountIF='Y'` 才属于公司，空/NULL 为用户；CMCPart N/T/Q 不是 bool，另写历史 TMCpart=`CMCPart != N`（`BServices/LegacyCustomer/LegacyCustomerService.Write.cs:12-24`；`BServices/LegacyDirectory/LegacyDirectoryService.cs:68`；`BServices/PartManagement/PartStockWriteService.cs:113-117`）。
8. **占位与历史值**：`select/请选择` 常映射空，再写 NULL；注册信息历史未知候选只可原样保留，不能加入正式枚举，也不信客户端 Original（`BServices/LegacyCustomer/LegacyCustomerService.Write.cs:12-31`）。设备子项类似保留历史原值，新增/改值必须合法（`BServices/LegacyDevice/LegacyDeviceWrites.cs:101-106`）。
9. **清洗是展示契约**：部分旧查询去掉空白/换行/反斜杠，不代表业务原文已不存在；F/P 保存刻意保留 Needs/Scheme 原文（`BServices/CRM/FunnelDetailService.cs:120-123`）。不要把清洗后的列表备注作为详情编辑真值。
10. **分页状态**：null 多选通常表示未指定/兼容全选，`[]` 可表示一项不选；不是所有数组都如此。发票、到款、认领的全量统计不随卡片显示状态和页码变小（`BControllers/Contracts/FinanceManagementContracts.cs:185-188,245-247,266-267,368-369`）。部品履历 `types=[]` 则是不限（`BServices/LegacyCustomer/LegacyCustomerService.Read.cs:32-39`）。

## 3. 核心实体及完整语义

精确字段类型与默认值见 `03a-field-contracts.md`；下表给出每类足以设计的业务解释、关联和行为，不用名称推断完整生命周期。样本只使用已核字段，额外的设计展示字段会明确标为非 API。

### 3.1 客户、公司、产品、安装设备、CRM

| 实体 | 核心字段与解释 | 关联/实现/注意 | 证据 |
| --- | --- | --- | --- |
| 医院/用户 | CustomerID、CustomerName/AbbName/ECustomerName；Area/Region/City/District/StreetApt/PostCode；Longitude/Latitude；VIPLevel；电话传真及三组联系人；FirstSale/FirstSaleStatus；建院日期/员工数量/军队医院/Remarks | CustomerTable 同表区分公司；新增基本资料要求简称、经纬度；医院特征/税务分区独立；不凭名字把所有用户认定医院 | `BServices/LegacyCustomer/LegacyCustomerService.cs:34-44,58-69` |
| 公司/供应商/代理商 | 共用客户键与地理字段；VIPLevel=供应商/代理商/供应商+代理商；MainProducts 多选；SCRegion=我司对接人；医院级别复用为公司 A-D；guihua/tese/detail 分别专业范围/经营范围/过往合作 | 创建与编辑必填不同，不统一验证。AccountIF 可转换，转换后原详情会拒绝错误 Kind | `BServices/LegacyCustomer/LegacyCustomerService.cs:49-64`；`BServices/LegacyCustomer/LegacyCustomerService.Write.cs:84-97` |
| 公司注册资料 | Address/Type/Legal/Capital/USCI/Term/Class；经营/生产许可、质量协议、合同、委托及各到期日；Buyer/PaymentMethod；采购、仓储联系人与地址；BusinessScope；Audit1-3/AuditDate1-3 | CompanyRegisteTable.CustomerID。Capital 是字符串，不自行加币种/单位；BusinessScope 和三级审核字段只读；未知历史 Type/Class/PaymentMethod 可原样保留 | `BServices/LegacyCustomer/LegacyCustomerService.cs:45-48`；`BServices/LegacyCustomer/LegacyCustomerService.Write.cs:26-31,52-60` |
| 供应商评价/供应产品 | Credit/Tec/Price/Remarks/Recoder/RecodeDate；CompanyProduct.CustomerID/PMID/Remark | 评价读取不含 Price；保存前探测 Price 列，没有则明确阻塞；不是可自行迁移数据库的授权。公司产品连已有产品，供应备注与产品备注不同 | `BServices/LegacyCustomer/LegacyCustomerService.Read.cs:16-17`；`BServices/LegacyCustomer/LegacyCustomerService.Write.cs:99-117` |
| 产品 | PMID/ProductName/ProductModel/Category/Classify/Sort/Producer/Description/FirstSale/FirstSaleStatus/Remarks/Recoder/RecodDate | ProductTable 不等于 ApparatusTable 设备机型。查询候选取产品已用值，编辑候选取 ProductCategoryTable。设备需分类+小类；服务/配件需分类；名称+型号查重 | `BServices/LegacyDirectory/LegacyDirectoryService.cs:41-45,93-96,127-134`；`BServices/LegacyDirectory/LegacyDirectoryService.Product.cs:28-40,47-75` |
| 安装设备 | SApparatusID、CustomerName、ApparatusModel、ModelForNASU、BU、Producer；StatusInUse、责任工程师/销售及登录名；天勤区域、SKNo、SeriesNo、SoftwareVersionForCT、Contact/职务/Extension/医院联系人手机、Remarks | SaledApparatusTable + customerappqry；使用状态是中文，不能套用子项英文状态。机型必须来自 ApparatusTable，不能编 Canon 型号。姓名回查账号沿用旧同名末行规则 | `BServices/LegacyDevice/LegacyDeviceService.cs:42-48,55-88,121-132`；`BServices/LegacyDevice/LegacyDeviceWrites.cs:39-47` |
| 安装资料 | GetInsCheckDate/GetConfigDate/GetServiceXYDate/GetShippingSheetDate/BLDate/ETADate/GetSpecialItemDate/GetServiceXYOriginalDate；SiteCheckDate/Person；TrainingProposeDate/RBLDate/FromDate/ENG1/InstallBeginPerson/ToDate/InstallEndPerson/TrainingFinishDate/TrainingPerson/InstallationCompleteDate/InstallCompletePerson/TWDate/SWDate | 这是已实现的字段集合；TWDate 标签“佳能保修结束”，SWDate“CMC保修结束”。不能凭字段补出校准、标准验收节点或强制顺序 | `BServices/LegacyDevice/LegacyDeviceService.cs:42-44`；`BServices/LegacyDevice/LegacyDeviceWrites.cs:55-75` |
| 设备子项/装机部件 | DeviceNo/Description/SeriesNo/DeviceNum/Status/InstallDate/BrokenDate/SliceCountBegin/End/RefNo/Remark；部件另 PartsName/PartsNo/Unit/CAPTCHA/RemoveDate/RemoveReason 等按子项契约 | SaledDeviceTable / SaledApparatusPartsTable；英文状态不同：设备 Broken，部件 Removed；曝光计数为整数，不当金额 | `BServices/LegacyDevice/LegacyDeviceWrites.cs:77-123`；`BServices/LegacyDevice/LegacyDeviceService.cs:112-114` |
| 厂家扩展资料 | 数坤、HOLOGIC、联影、Lumenis、PHILIPS/US、GE 独立字段卡组 | 对应各厂家历史表，不是统一机型字典。数坤 Configuration 是逗号模块代码，按 BusinessType 含“合营”选合营字典，否则自营；未知代码保留为未知模块，不补造名称 | `BServices/LegacyDevice/LegacyDeviceQueries.cs:7-42,43-61`；`BServices/LegacyDevice/LegacyDeviceService.cs:92-101` |
| CRM 设备画像 | PatientVolume/CustomerLevel/TubeSliceCount/MaintenanceStatus/MaintenancePrice/ContractType/InstallationCompleteDate/ContractEndDate/WarrantyEndDate/WorkstationStatus/Brand/Model/DeviceUsage/MaintenanceCompany/DeviceConfig/Dealer/SalesPerson/TubeInstallationDate/TubeStatus/TubeDetail/Memo | 资料设备与 CRM 画像互有关联但非同一存储；空信息打开编辑时有建议回填，不冒充已保存值；工作站 W/Y/N，球管风险文案不等于故障等级 | `BControllers/Contracts/CRMDetailContracts.cs:94-125`；`BServices/CRM/CRMDetailService.Device.cs:17-41` |
| CRM 人员/目标/第三方/采购计划/其他科室 | 人员姓名、科室、职务、角色、影响力、关系评分、三路联系方式、生日/微信；目标 FormulateDate/GeneralTarget/CompleteStatus/Authorization/Attention；第三方 CompanyName/Engineer/Detail/Plan；采购 Product/Budget/Memo；其他科室 DepartmentName/Detail | 全部须保持其医院/设备归属；Budget 为字符串，不擅自解析为元；姓名电话样本均去标识。目标状态与计划状态不是一套 | `BControllers/Contracts/CRMContracts.cs:3-99`；`BControllers/Contracts/CRMDetailContracts.cs:73-92,127-155` |
| 拜访计划/电话记录 | Id/SApparatusId/GeneralTarget/PeriodicalTarget/ScheduleDate/ScheduleInfo/ScheduleObjective/CompanyOpinion/AuditDate/ScheduleResult/SchedulePlan/PlanStatus/RefNo/CloseDate/Recoder | CustomerVisitTable；计划可派电话或真实派工；电话记录 RefNo 存类别“电话记录/碰单”，不能当内部派工号；已派工不能取消；CloseDate 优先展示结束 | `BControllers/CRMController.cs:443,782`；`BServices/HomeDashboard/HomeDashboardVisitPlanRepository.Policy.cs:35-50,79-85` |
| F/P 业务机会 | PipelineId/SApparatusId/Producer/Type/ApparatusModel；ServiceType/PipelineClass/Progress/TargetMonth/Benefit/BiddingProcedure/TotalMcWithVat/StartDate/EndDate/Needs/Scheme/Status/Reason/Remarks/Recoder | FunnelPipelineView / SIMENSPipeline 体系；延迟/取消必选原因；进度10%-100%并非生命周期阶段；无严格前态约束，不画“10%必到20%”状态机 | `BServices/CRM/FunnelDetailService.cs:13-43,95-145` |

### 3.2 派工、数坤、报告、评分

| 实体 | 字段/关联 | 实现与不可推断 | 证据 |
| --- | --- | --- | --- |
| 报修/在线受付 | CCNo、SApparatusID、报修来源、OriRefNo、联系人/职务/电话、备注、SWO/日期；FaultClass/FaultDate/FaultTypeBig/Small/FaultDescribe/ExpertAdvice/CaseProperties/FaultProperties/Result/StandardWorkhours/ExpertWorkhours | CallCenterReceiptTable + OnlineSupport_ServiceTable；故障 A-D 是源码已有，大小类取“故障分类及标准工时表”按机型、再 BU 回退；没有真实查询时不能编类别。老故障要求母号，写报修工程师=残件受付 | `BControllers/Contracts/ApplicationAcceptanceContracts.cs:115-126`；`BControllers/Contracts/HomeOnlineSupportContracts.cs:28-71`；`BServices/HomeDashboard/HomeDashboardOnlineSupportDetailService.cs:88-104`；`.Sql.cs:9-14` |
| 小黑板/短期安排 | Id/RefNo/SApparatusId/Projection/Engineer/StartDate/EndDate/Status/Memo/Swo/SwoDate；AreaScope=located/responsible | 是待安排/派工入口，不是维修单完整状态；当前请求明确区分所在区域与负责区域，不能全改为 myarea | `BControllers/Contracts/HomeDashboardContracts.cs:7-119` |
| 工程师派工 | RefNo/SApparatusId/ServiceType/RequesterBy/LoginName/DispatchEngineer/DispatchDate/StartDate/EndDate/SolvedDate/SolvedStatus/SystemStatus/CloseDate/WorkHours/ContractNo/Area/BU/Producer/SWO/Description | STD_Table 与维修 ServiceTable 或非维修 NonServiceTable 并行；技术关闭、费用提交、报告、出差结束各有独立标志，不是一根“待处理→处理中→完结”字段 | `BControllers/Contracts/HomeDashboardContracts.cs:199-254`；`BServices/HomeDashboard/HomeDashboardDispatchWorkflowActionService.Legacy.cs:69-131,209-249` |
| 旅途/工作/定位/曝光 | travelType去程/回程、timeType出发/到达、交通/地点/时间；work开始/结束/内容；locationId/经纬度/描述；slicecount/日期 | 每日工时是多行集合；到达可联动首条开始；工作结束可补技术关闭但只有 TQW 特例；定位0=在坐标阈值内、1=超出阈值、2=定位异常、3=医院坐标异常、4=双方异常，精确条件见状态附件；不引申通用考勤打卡流程 | `BServices/HomeDashboard/HomeDashboardDispatchWorkflowActionService.cs:39-99,102-241,960-982`；`BServices/HomeDashboard/HomeDashboardDispatchWorkflowActionService.Legacy.cs:29-61` |
| 数坤派单 | Id/RefNo/CustomerId/CustomerName/TqCustomerName/SApparatusId/ApparatusModel/Area/TqArea/Region/City/SkRegion/Swo/Type/Status/Dispose/Worker/Mobile/TqWorker/Creator/CreateTime/PlanDate/Memo/RefuseType/Detail/DispatchDate/Hours/Memo/Bu/OriRefNo/RepairSource/ModelType/Recoder/RecodeDate | Area=数坤大区、TqArea=客户区域；Worker=场地人、TqWorker=预派人、正式派工工程师另列，Creator业务时间与审计时间另列。Status正常/延迟/取消与Dispose接单/派工/拒绝**两轴正交**；不是统一状态机 | `Fpages/Dispatch/ShuKunSWOBrowse/ShuKunSWOBrowse.js:118-139,191-194`；`BControllers/Contracts/DispatchShuKunContracts.cs:99-136,189-244`；`BServices/Dispatch/DispatchShuKunService.cs:683-687,798-804` |
| 维修报告/报告附件 | RefNo/故障大类小类/ModelStatus/Description/Solution/Memo/WorkTime/记录人日期；Attachments ID/FileName/FileType/Location/DownloadUrl/关联键 | 报告可编辑内容与 PDF/图片附件是两个集合；报告完与评分完不可混同；上传 ticket/暂存 token 非文件名，不能伪造可下载 URL | `BControllers/Contracts/DispatchScoreContracts.cs:48-62,177`；`BControllers/Contracts/MaintainReportContracts.cs:3-13`；`BServices/Dispatch/DispatchScoreService.cs:280-367` |
| 评分 | 报告评分 main/attach/ExpertSupport；维修评分 modelcont/basefen/nandu/OnlineReal；经理 ManagerScore；日期/评分人/汇总分 | 报告总分、质量分和经理分独立；质量基础乘因子，综合表统计 SUM tech + SUM ZHF；不借此发明工程师绩效工资 | `BServices/Dispatch/DispatchScoreService.cs:182-197,227-230`；`BControllers/Contracts/DispatchScoreContracts.cs:83-101,131-145` |

### 3.3 部品、库存、申请审批

| 实体 | 字段/关联 | 实现与边界 | 证据 |
| --- | --- | --- | --- |
| 部品目录 | ID/Partgrp/PARTCODE/BU/PartsName/PartsNo_TMSC/SupplyStatus/RepairStatus/RMBPrice1/RMBRepair1/SystemName/SystemUnit | 型号目录不是库存单件；空价格保留 null；目录 BU 与库存type=N22等代码需对照，不自行归并 | `BControllers/Contracts/PartManagementContracts.cs:160-175`；`Fpages/PartManagement/PartStockBrowse/stock-form.js:4-10` |
| 库存单件/批次 | NameId/PartsName/PartsNo/SeriesNo/CAPTCHA/BU/Class/Status/NowStock/LastStock/LastStock1/Abstract/StoreHouse/Address/BelongTo/CMCPart/SystemName/SystemUnit/ProducerName/Model/PN/Source/Memos/Description/Label/Note/StockTakingResult | Owner 源列映射“部品来源”，BelongTo 才是北京/上海归属；LastStock 与 LastStock1 独立。CG常规唯一、GJ工具、SL小零件是明确候选，不能再造耗材分类 | `BControllers/Contracts/PartManagementContracts.cs:199-218,228-256`；`stock-form.js:12-23` |
| 入出库流水 | name_id/RefNo/provider/out_num/io/memo/zrr/zy/rq/status/storehouse/address/action；出库另AppID/AppDetailID/DeliverID/hyr/hs/worker | 入库 io=0；出库库存 now_stock扣减，last_stock覆盖为本次数量而非累计。return使用特殊33、move使用11；这些是兼容号不是客户ID | `BServices/PartManagement/PartStockWriteService.cs:120-125,138-166,193-207` |
| 部品申请 | AppID/RefNo/SApparatusId/申请人/申请日期/配送方式/期望到货/收件信息/备注/明细PartsName/No/Qty/附件；审批状态/CloseDate | PartsApply_MainTable + Detail + Audit +附件；借出/返修要求审批状态 LIKE %合格% 及申请明细归属。历史发货号、表主键不互换 | `BControllers/Contracts/ApplicationAcceptanceContracts.cs:154-191`；`BServices/PartManagement/PartStockOptionsService.cs:74-91`；`BServices/PartManagement/PartStockWriteService.cs:175-184` |
| 出库/借用/领用主单与明细 | DeliveryNo/RefNo/CustomerName/ApparatusModel/Area/Applicant；Parts各NameId/PartsNo/SeriesNo/Captcha/Qty/Status/OutDate/DeliveryDate/SignDate/ConfirmDate/ReturnDate/ReturnSignDate/WriteoffDate/Memos/StoreHouse/Address/NowStock/LastStock/AppId/AppDetailId/Hso | 一张主单多明细；TotalCount主单数，TotalPartCount明细数。浏览行LastStock实际来自last_stock1（`BServices/PartManagement/PartsDeliverBrowseService.cs:62`），操作详情LastStock来自last_stock，不能混用。整行一次销账，即便Quantity少于原出库量也不生成可续处理余量。签收/使用/返回/接收/销账为独立事实；ExpectedVersion/Version用于并发，不是业务号 | `BControllers/Contracts/PartsDeliverBrowseContracts.cs:40-86`；`BControllers/Contracts/PartsDeliverOperationContracts.cs:9-117` |
| 部品维修/维修过程 | Id/NameId/PddId/Status/Memos/PartResult/Worker/StartDate/EndDate/Recoder/RecodeDate/Appearance/Fault/Test/Analysis；过程Result/RepairDate/Detail/CanEdit | 维修报告富文本与过程条目不同；筛选“修复”用LIKE会包含“未修复”，不能按等值解释。过程可保存维修中/修复/未修复，只改主表Status，不改part_result/worker/endDate；不是单链推进 | `BControllers/Contracts/PartsRepairContracts.cs:26-83`；`Fpages/PartManagement/repair-common.js:108` |
| DOA报告 | 5独立区块：基础与中英故障、鉴定、原因措施、到货、更换；详见状态附件内完整中文键 | PartsDoa_Table.Doa_ID关联库存；新报告必须从当前出库DOA源行初始化且先保存fault，再其他区块/附件。五块是保存栏目，不是五步状态机；“5万元以上”是源码字段标签不是本包自定审批阈值 | `BServices/PartManagement/PartsDoaService.cs:14-39,85-93,129-150,153-170` |
| 审批履历 | source/refID/AppID/Contract_ID/PAID；sequence、status、审核结果/意见、审核人姓名及登录名、提交/审核时间 | Parts/Contract为多级；采购直接完成当前审批并写主状态；付款独立AdultResult；休假用AuditTable source=leaveApply。不可抽象成“所有审批都三级”或把sequence当业务单状态 | `BServices/ReviewConfirmation/ReviewConfirmationAuditService.cs:286-392,692-751,1124-1195,2895-3015,4894-4913,4982-4989` |

### 3.4 财务应收、应付与报销

| 实体 | 字段/关联 | 实现与一致性 | 证据 |
| --- | --- | --- | --- |
| 收费单/费用确认 | Id/RefNo/SApparatusId/CustomerName/ApparatusModel/Recorder/Date/PersonInCharge/Xiangmu/XiangmuCode/SWO/PartsFee/ManHourFee/TravelFee/OtherFee/FeeSum/ManagerConfirm/FinanceConfirm/Date/FeeStatus/Note/Fpsum/Daokuan/Parts/History/Relations | ShouFeiDanTable +视图；费用合计=四费；部品费来源分后端计算，不相信客户端PartsFee；FeeStatus SF/DD/JS/WS != 筛选YES/NO/YN；应收不是另造余额表 | `BControllers/Contracts/FinanceManagementContracts.cs:754-884`；`BServices/FinanceManagement/ChargesBrowseService.cs:231-232,639,757-836` |
| 合同 | Id/ContractId/ContractID1/CustomerName/EndCustomerName/SApparatusId/Status/Class/Type/Company/PersonInChargeSales/SignedBy/SignWorker/SignDate/BeginDate/EndDate/Maintenance/SpecialItem/ContractAmount/ModelStatus/PMS/PartsDiscount/Uptime/Adult/Verify；付款计划/审批/开票/点检/附件/历史 | 保修合同及ListView；金额可空；当前主合同编辑/改号明确暂停（FinanceContractService.cs:213-218），表单不等于可用写动作。列表终止/详情未执行冲突保留；付款计划不是实付；合同付款仅购入类且审核结果恰好YY | `BControllers/Contracts/FinanceManagementContracts.cs:974-1131`；`Fpages/FinanceManagement/ContractDetail/ContractDetail.js:70-71` |
| 发票申请/开票台账/财务详情 | ID/RefNo/fp_source/ID/fp_kehu/CustomerID/fp_danwei/fp_neirong/fp_xiangmu/fp_date/fp_worker/fp_shenpi_yj/人/日期/fp_no/kp_sum/kp_tax/fp_weikuan/IncomeAmount/fp_kaipiao_date/人/快递/签收/备注；尾款/作废重开/认领/附件集合 | 来源HT合同或SFD收费；四类高级筛选和三类付款展示不是同一轴。审批Y后才首次开票，税率6%/13%；作废/重开 zf/ck，确认原号加(zf)并手工核对余额；不自动编票据生命周期 | `BServices/FinanceManagement/ReceiptDetailService.Actions.cs:61-166`；`BServices/FinanceManagement/ReceiptBrowseService.cs:10-21,102-114`；`BControllers/Contracts/ReceiptDetailContracts.cs` |
| 到款 | IncomeId/CustomerName/Abstract/BankStatementId/TransactionType/TransactionDate/Status/AmountReceived/ClaimAmountTatol/ClaimAmountSpare/RecoderDate/AttachFile/ReceiptAccount/ReceiptCompany | FinanceIncomeView；金额视图给定；认领总额拼字Tatol需保留；样本满足收到=累计认领+剩余，真实状态仍以视图值为准，不宣称本次验证了视图公式 | `BServices/FinanceManagement/IncomeBrowseService.cs:42-79,92-105` |
| 认领 | ClaimId/IncomeId/ClaimCustomerName/ReceiptCompany/AbstractText/Status/RefNo/ClaimAmount/ClaimAmountSpare/ClaimType/ReceiptId/AmountAttribute/TQCode/XMCode/RefId/RefType/CustomerId/FpNo/Recoder/Date/Remarks | FP/HT/SF分支分别关联发票/合同/收费；AmountAttribute是候选值不是状态；未认领可能是视图合并行，不以ClaimId自造写操作 | `BControllers/Contracts/FinanceManagementContracts.cs:299-310,396-422`；`BServices/FinanceManagement/IncomeBrowseService.cs:139-171` |
| 采购 | PAID/Department/Applyer/ApplyDate/ApplyType/ApplyWay/ApplyStatus/Recorder/ApplyReason/ApplyArriveDate/RecordDate/ApplyNote；CargoName/Speci/Unit/Price/Amount；AuditHistory | PurchaseApply_MainTable及视图；Applyer可能是登录名不是姓名；物品价格数量在契约中为string，不擅自推定精度/单位 | `BControllers/Contracts/FinanceManagementContracts.cs:549-561,590-604,711-737`；`BServices/ReviewConfirmation/ReviewConfirmationAuditService.cs:747-755` |
| 付款/应付 | PaymentId/Customer/PurchaseType/PaymentType/RefNo_ID/PAID/RefNoID/PaymentBank/Account/Worker/Date/Co/AcceptName/Account/Bank/ReceiptInfo/Remarks/ApplyAmount/PaymentAmount/Deadline/AdultDate/Worker/Result/Advice/Recoder/FKArea/PaymentStatus | PaymentDetailView；null金额不变0；付款分类先部分付款，再已付/有付款日期，否则未付，不能简单PaymentDate有无二分；应付是申请与实付差额显示，不造新账本 | `BControllers/Contracts/FinanceManagementContracts.cs:606-639`；`BServices/FinanceManagement/PaymentBrowseService.cs:200-217,242-248` |
| 个人电子/数电发票 | Id/InvoiceType/InvoiceNo/Code/Amount/Date/Owner/Prints/RId/RStatus/RRemarks/FilePath/FileName/Remarks/Recoder/Date/Purchaser | eInvoiceTable；Prints独立计数；旧查询YR兼容到BX，保存用BX；BX→select清关联，不是只改文案；文件识别失败仍允许手工填 | `BControllers/Contracts/FinanceManagementContracts.cs:494-547,641-660`；`BServices/FinanceManagement/EInvoiceBrowseService.cs:18-38,192-200,235-240` |
| 差旅报销 | Id/RefNo/BaoxiaoCode/姓名/事由/区域/leave/goback/Days；各类补助、票数/金额、预支/Total/大写；旅途、交通费、换休列表；审核/审批/报销人日期 | 差旅报销不是工资；报销总额=可保存交通行+五类票据实报+五类补助，预支单列不在此公式相减；NV/NA/NR/YV/YA/YR按人员字段判定非统一status | `BControllers/Contracts/DispatchReimburseContracts.cs:85-119,165-233`；`BServices/Dispatch/DispatchReimburseService.cs:481-486` |

### 3.5 人资、日历、公告、文档与日志

| 实体 | 字段/关联 | 已实现范围 | 证据 |
| --- | --- | --- | --- |
| 员工/业务身份 | Login/Name/Authority/Area/MyArea/Department/Post/在职状态；联系方式/头像/生日等按员工详情合同 | HRPersonalInfoTable，通讯录与员工编辑另有准入；样本只使用匿名岗位编号。Area所在、MyArea负责、department部门三者不能互换。角色菜单矩阵由其他包维护 | `BControllers/Contracts/UserInfoContracts.cs`；`BServices/LegacyCustomer/LegacyCustomerService.cs:22-26` |
| 工作日历/考勤记录 | ID/LoginName/姓名/部门/日期/工作状态/RefNo/inputDate/AMorPM/Dates/地点/备注/Report/ScPlan/location/location_discription/isLocal/输入人日期 | SC_CalendarTable是实际已实现的出勤/工作记录，不新增刷卡上下班流程。半天Dates=0.5，整天1；AM/PM是持久时段，全天由Dates=1判定，不存All。isLocal仅Y或空。地点/报告/工单必填取决于工作状态 | `BControllers/QuickApplyController.cs:16-63,1352-1380`；`BControllers/Contracts/QuickApplyContracts.cs:40-59` |
| 休假余额 | Login/Name/Department/MyArea/Annual/AnnualLeave/RadiationLeave/SwapLeaveDays/UsedTotal及分假种/AvailableTotal/RemainingDays | 单位天；AvailableTotal=年假+放射假+换休，RemainingDays只减UsedPersonal事假，不减UsedTotal。已用按审批同意且非取消、开始年份聚合；UsedOther包含婚/产/陪产/丧等非事假非病假，与明细分组重叠，不可再次求和。年度2026-2035硬编码，不是历史数据范围 | `BControllers/Contracts/HumanResourcesContracts.cs:68-101`；`BServices/HumanResources/LeaveBrowseService.cs:85-108,125-134` |
| 休假申请/审批 | Id/Login/Name/Department/MyArea/Annual/Remarks/Days/Class/ApplyStatus/AuditStatus/StarDate/EndDate/ApplyDate/DisplayStatus/StatusTone/CanAudit/附件/AuditFlow | ApplyStatus normal/end/cancel 与审核轴/时间轴组合成展示态；正常审批同意且在日期间才休假中；结尾日到23:59:59；重新修改可能重审；病假连续2天附件要求是源码提示，不自造证明流程 | `BServices/HumanResources/LeaveApplyBrowseService.cs:31-42,985-1055` |
| 换休 | Id/Login/Name/Department/MyArea/SwapDays/SwapDate/RefNo/Reason/Status/Remarks/Recoder/RecodeDate；日期信息DateType/DefaultDays/ReasonRequired | HRSwapLeaveTable/View；同login+日期+normal更新，其他新增；状态normal/cancel；节假日/调休/已调休按HolidaysTable文本，不能用现行法定日历替代历史业务表 | `BServices/HumanResources/SwapLeaveBrowseService.cs:178-239,271-322` |
| 公告/收件回执 | notification ID/Title/Contents/Type/NoticeType/SenderLogin/Name/CreatedAt；notification_user Login/Name/is_read/read_time；总收件/已读/附件 | 类别公告/提醒/私信，渠道No/WX/Mail/WXMail；已读是收件人级而非整张公告一个状态；发送消息/邮件队列和已读回执不同事实 | `BServices/HomeAnnouncement/HomeAnnouncementService.cs:16-32,168-187,244-286,351-399`；`BControllers/Contracts/HomeAnnouncementContracts.cs:54-79,140-169` |
| 资料文档/附件/错误码 | CompanyDocument FileId/Type/Name/Location/Detail/Upload/Issue/Effective/Expiry/Status/Company；FSM/Report/Mx16/AccessCT/HOLOGIC/CanonXC各独立条目合同 | 文档状态Normal/Lose/Cancel；技术资料不是业务工单。42KW/72KW是XC错误码分类，不是CT机型；错误位置UI1-10→CodeLocation9-18；不编故障字典样本 | `BControllers/Contracts/CompanyDocumentContracts.cs:19-35,61-95`；`BControllers/Contracts/DocumentContracts.cs:20-39,65-92` |
| 页面使用日志/业务审计 | UsedlogTable Name/Login/Platform/Page/Mobile/Phone/Os/Width/Height/Tablet/RecodeDate；业务日志有TID/Type/action/UpdateItems/UpdateDetail/UpdateRecoder/Date | 使用日志是服务端写入，姓名/登录从会话；业务审计跨BasicUpdate/Parts_Update/FinanceMessageUpdate/SystemLog各表，不能混同日历Report；设备遥测字段Phone在此不是用户电话定义 | `BServices/UsedLogService.cs:57-128`；`BServices/LegacyCustomer/LegacyCustomerService.cs:97-98` |

**工资与独立任务单边界**：本次注册小程序业务页没有工资页，业务 Controllers/Services/Contracts、仓库移动旧 handlers 及 PC handlers 的工资/Salary/Payroll/HRPay/TaskTable 检索未发现可建立工资实体的实现，故不编工资字段/样本，也不将报销、评分伪装工资。首页“任务”由未到达/未结束派工、在线受付、小黑板及计划等现有集合组成，不再编独立 Task 生命周期。证据页注册 `Fapp.json:104-165`、派工列表合同 `BControllers/Contracts/HomeDashboardContracts.cs:144-254`。

## 4. 数据作用域字典（不是角色菜单矩阵）

| 字典/维度 | 已核含义/取值来源 | 应在稿中保留的差异 | 证据 |
| --- | --- | --- | --- |
| 所在区域 / 负责区域 | 身份Area/LocatedArea vs MyArea；区域候选AreaIndexTable | myarea为空不总回退Area；台账专门保留MyArea原值；小黑板source区分located/responsible | `BControllers/Contracts/FinanceManagementContracts.cs:906-916`；`BControllers/Contracts/HomeDashboardContracts.cs:28-29` |
| 部门 / BU / 职务 | HR department、设备BU/BUID、HR post | 三维不同；员工picker标签部门·姓名，但提交有的为姓名，有的为login | `BServices/LegacyCustomer/LegacyCustomerService.Read.cs:68-73`；`BControllers/Contracts/FinanceManagementContracts.cs:427-429` |
| 员工候选资格 | 常见两阶段：非离职且非退休，且部门存在正式员工；某些写准入严格正式/试用。通讯录列表另只排除离职/挂，不排退休（`BControllers/QuickApplyController.cs:1882-1890`） | 不能把所有候选都改为同一“在职=true”筛选；也不能把Authority与department权限来源合并 | `BServices/PartManagement/PartStockOptionsService.cs:62`；`BServices/LegacyDevice/LegacyDeviceService.cs:106`；`BServices/LegacyDirectory/LegacyDirectoryService.Product.cs:13-15` |
| 个人关联 | 责任工程师、销售、关联销售08/09、创建人、预派人、本人等分别参与不同查询 | 收费个人范围不含recoder，但收费worker高级筛选含recoder；数坤个人用Creator/Worker/TQWorker姓名LIKE；发票Owner仅本人LIKE | `BServices/FinanceManagement/ChargesBrowseService.cs:757-783`；`BServices/Dispatch/DispatchShuKunService.cs:1196-1210`；`BServices/FinanceManagement/EInvoiceBrowseService.cs:163-167` |
| 行政区与业务区域 | ok_geo深度/pid级联；AreaIndexTable按省映射业务区域，内蒙古例外按城市，取最后匹配行 | 不能拿省份直接当区域；不从合成机构地址推导真实业务区域分工 | `BServices/LegacyCustomer/LegacyCustomerService.Read.cs:56-66` |
| 客户分类范围 | 用户列表AccountIF NULL或空；用户候选地域字典仅NULL；公司=Y | 列表与选项来源确有差异，不偷偷扩大空串候选 | `BServices/LegacyDirectory/LegacyDirectoryService.cs:68,147-154` |
| 审批当前人/步骤 | 多种审核人姓名或登录名字段；ExpectedAuditSequence/ExpectedVersion绑定用户看到的版本 | 并发变化要刷新，不能在稿中展示“保存成功”掩盖旧步骤失效 | `BControllers/Contracts/ReviewConfirmationContracts.cs:215-228,253-266`；`BServices/PartManagement/PartsDeliverWriteService.cs:83-89` |
| 角色码语义 | GM/M/AS/FD/TP/PM/AM/GS/S/PD等出现在条件，非正式角色字典 | 子串M可命中GM/AM/PM，部分审核IndexOf>0甚至排除首字符命中；本包保留代码事实，不采用报告中“建议完整集合”作为当前实现 | `BServices/LegacyCustomer/LegacyCustomerService.cs:28-31`；`BServices/LegacyDirectory/LegacyDirectoryService.Product.cs:13-15`；`BServices/PartManagement/PartStockWriteService.cs:16-17` |

## 5. 当前已证实差异与最小决策

以下不是全项目迁移审计结论，只是会影响数据/状态设计的已核差异。未核验的线上结构另外列边界，不把无数据包装成产品问题。

| 编号 | 分类 | 自包含差异与影响 | 最小问题/处理 | 出处 |
| --- | --- | --- | --- | --- |
| D01 | 当前字段候选不一致（非可用状态转换） | 合同列表筛选含“终止”，详情编辑态候选及旧移动映射中含“未执行”；PC当前ContractDetail候选为终止，旧移动ContractDetail候选为未执行。这里仅记录候选原值和旧版本映射，不能将两值擅自视作同义。**当前主合同保存/改号前后端均已停用：前端仅提示功能完善中，后端直接拒绝，不写库、不产生任何合同状态转换。** | 产品只需确认下一稿的筛选/编辑态展示文案是否保留分处原值或统一到指定旧版本；此确认不授权恢复保存/改号 | `Fpages/FinanceManagement/ContractBrowse/ContractBrowse.js:101`；`Fpages/FinanceManagement/ContractDetail/ContractDetail.js:70,905-950`；`BServices/FinanceManagement/FinanceContractService.cs:213-218`；`MTQM/finance/ContractDetail.html:172`；`PContractDetail.html:234`；`PContractDetail20260103.html:149` |
| D02 | Web有、当前候选缺失 | 工程师部品使用确认旧移动页有“售租”，当前工程师picker仅原返/良返/售返/售未/DOA；借用浏览仍含售租，后端允许保留历史原值 | 是否恢复“售租”为可新选使用状态？无需决定其它销账类型 | `MTQM/dispatch/DispatchDetail.html:2861`；`Fpages/Home/DispatchDetail/DispatchDetail.js:70`；`Fpages/PartManagement/PartsDeliverBrowse/PartsDeliverBrowse.js:12`；`BServices/HomeDashboard/HomeDashboardDispatchWorkflowActionService.cs:465-520` |
| D03 | 展示错误沿用 | 报销YR标签为“已保修”，源码筛的是报销人，旧移动页同样误字；PC为“已报销” | 下一稿是否只纠正中文为已报销并保留YR原码？ | `BServices/Dispatch/DispatchReimburseService.cs:20-28,177`；`MTQM/dispatch/ReimburseBrowse.html:155`；`PReimburseBrowse.html:112` |
| D04 | Web/当前代码差异已兼容 | 电子发票旧搜索YR=已报销，编辑BX；当前统一候选BX并服务端兼容YR。NV/NA/YV是查询打印/空状态，不是R_Status持久值 | 不需要新业务规则；稿中分别标“查询条件”和“报销状态” | `MTQM/finance/InvoiceBrowse.html:157`；`PInvoiceBrowse.html:134,248`；`BServices/FinanceManagement/EInvoiceBrowseService.cs:192-200` |
| D05 | 合同/图表日期含义不等价 | CRM WarrantyEndDate对SIMENS读Start_up、PHILIPS读Expired_Warranty_Start，名字像结束日却沿用起始列；不能仅按DTO标签解释为真实到保日期 | 是否仅在稿中提示“原系统保修日期”，或由业务核对列语义后再命名？不改原数值 | `BServices/CRM/CRMDetailService.Device.cs:62-67` |
| D06 | 字段不同而非同义 | 数坤Area/TqArea、Worker/TqWorker/正式派工人、Creator/CreateTime与Recoder/RecodeDate均分离；状态提交只改Dispose及互斥接拒字段，不写Status/Memo | 不需用户定新规则，严格分字段展示；避免画一个“负责人/状态”替代全部 | `BServices/Dispatch/DispatchShuKunService.cs:683-687,798-804`；`Fpages/Dispatch/ShuKunSWOBrowse/ShuKunSWOBrowse.js:120-139` |
| D07 | 字段/后端不一致 | 供应商评价前端有Price候选，读取卡片SELECT没有Price；保存依赖库Price列，不存在返回明确阻塞。后端Tec/Price0-10，而前端Price仅1/3/5/8/10 | 页面是否应保留价格评价输入并把读卡补回作为后续迁移项？库兼容未核验另列边界，不自行迁移 | `Fpages/Other/customer-page.js:32-35,239-240`；`BServices/LegacyCustomer/LegacyCustomerService.Read.cs:17`；`BServices/LegacyCustomer/LegacyCustomerService.Write.cs:108-117` |
| D08 | 跨模块单位差异 | CRM年收入明确千万元，通用医院特征字段只写“年收入/影像年收入”且integer；同列不能在稿里默认为元 | 通用客户页是否补CRM同单位标签？现有存值不转换 | `Fpages/CRM/CRMDetail/CRMDetail.js:189-192`；`BServices/LegacyCustomer/LegacyCustomerService.cs:43` |
| D09 | 状态列表不是状态机 | F/P浏览默认候选缺延迟，而详情可保存延迟；计划详情可保存未来，浏览候选仅进行中/结束/取消；休假卡片展示态比筛选多 | 只需确认筛选是否应增加现有可保存值；不扩大业务写入候选 | `Fpages/CRM/FunnelBrowse/FunnelBrowse.js:372`；`BServices/CRM/FunnelDetailService.cs:16`；`BControllers/CRMController.cs:340`；`BServices/HomeDashboard/HomeDashboardVisitPlanRepository.Policy.cs:44-50`；`BServices/HumanResources/LeaveApplyBrowseService.cs:37-42,985-1035` |
| D10 | 历史未知值保留 | 公司注册候选、设备子项状态、数坤历史模块值均允许显示/特定原样保留，绝不是新字典选项 | 不需决定未知值中文，显示原值并明确未知；不编造中文映射 | `BServices/LegacyCustomer/LegacyCustomerService.Write.cs:26-31`；`BServices/LegacyDevice/LegacyDeviceWrites.cs:101-106`；`BServices/LegacyDevice/LegacyDeviceQueries.cs:58-60` |
| D11 | 布尔/空值差异 | 收费开票筛选YES条件是fapiao非NULL，不是bit=true；付款审核YES含同意和不同意；电子发票NA只空R_Status | 不需新规则，条件文案应避免暗示“审核通过/已成功开票” | `BServices/FinanceManagement/ChargesBrowseService.cs:824-835`；`BServices/FinanceManagement/PaymentBrowseService.cs:200-209`；`BServices/FinanceManagement/EInvoiceBrowseService.cs:194-200` |
| D12 | 合计口径差异 | 到款未知状态归未认领统计，但认领未知状态不进三组；外置三态全选和NULL/空数组仍可能产生不同可见集 | 是否让稿中展示“其他/未知”另组需业务选择；本包样本不制造未知状态比例 | `BServices/FinanceManagement/IncomeBrowseService.cs:82-105`；`BServices/FinanceManagement/ClaimBrowseService.cs:126-138` |
| D14 | 同码不同语义 | 在线受付FaultClass A停机/B影响部分/C小故障/D正常；报告ModelStatus却D正常/A主要功能正常/B部分功能正常/C停机。不能共用状态formatter | 不需用户定新规则，稿中保留两个字段各自准确映射 | `Fpages/Home/OnlineSupportList/Detail/Detail.js:26-27`；`Fpages/Home/BlackboardPending/ReportDetail/ReportDetail.js:24-30`；`BServices/Document/ReportBrowseService.cs:516-524` |
| D15 | 现有财务边界，不自行修正规则 | 合同付款只拒绝amount==0，不拒绝负金额；仅购入类且审核结果拼接恰好YY才放行申请。主合同编辑/改号暂停不等于所有合同动作停用 | 保留源码边界；若要改为正金额需另行明确授权，样本负金额标为边界而非推荐操作 | `BServices/FinanceManagement/FinanceContractService.Actions.cs:91-117`；`BServices/FinanceManagement/FinanceContractService.Detail.cs:26-28`；`BServices/FinanceManagement/FinanceContractService.cs:213-218` |
| D16 | 前端有选项、当前后端阻塞 | 开票申请候选有电子发票，但后端存储映射只确认普票(纸)→6%、专票(纸)→13%，电子发票抛旧存储规则未确认；不等于个人eInvoice登记模块不可用 | 仅需财务确认电子票申请的旧存储字段/值；不自创税率或票种码 | `BServices/FinanceManagement/ChargesBrowseService.Receipt.cs:11-14,94-101` |
| D17 | 余额与分组反直觉口径 | RemainingDays只减已用事假，UsedOther含所有非事假非病假，和婚产陪丧子组重叠 | 保持当前展示，不能把子组相加作为总已用或改用UsedTotal扣余额；若需改规则另立需求 | `BServices/HumanResources/LeaveBrowseService.cs:91-104,125-134` |
| D13 | 平台差异/保留占位 | 数坤配置/附件页签当前写明历史Web停用而保留占位，后端仍有附件契约；不能因存在API就画成用户已可用能力 | 仅按当前已开放状态设计；如需恢复附件入口另立需求 | `Fpages/Dispatch/ShuKunSWOBrowse/ShuKunSWOBrowse.js:155-156`；`BControllers/Contracts/DispatchShuKunContracts.cs:246-279` |

## 6. 样本使用与信息保护

- 本次没有任何生产记录，故**没有“真实数据已脱敏”样本**。仓库 TestMode 明确验证结构但通常每类仅1条，且可能自动填“测试字段”、无效固定候选/模拟时间；它不能当真实业务字典或真实分布。
- 样本 JSON 逐类注明 `sourceClass`：`repository-testmode-adapted` 表示从指定后端测试结构和字段派生后去标识；`structural-synthetic` 表示结构合成、非真实业务字典。为满足每类3条，TestMode以3种已核状态/空值分支派生，不冒充运行时直接导出。
- 机构名“澄川市立医院/岚桥医学中心/松湾康复医院”、供应商/岗位编号均为**有意义的虚构填稿名**；不是医院名录、设备型号或枚举。设备型号用“影像设备示例甲/乙/丙（结构占位）”，不伪装厂家型号；`Producer`若无已证实固定值用空并在元数据标识未核。不把TestDevice的CANON当实际CT制造商。
- 真实制造商字典来自动态数据，当前无法证实CT制造商代码是“东芝”还是Canon；项目菜单“Canon”、旧手册标题或TestMode的CANON均不能证明实际库值。若将来查得“东芝”，应保留原码并与菜单品牌背景分开解释，不能自动重命名。
- 没有真实姓名、电话、邮箱、openId、序列号、税号、账户、精确家庭地址、凭据或连接串。样本联系字段使用空或显式遮罩；SN/CAPTCHA带`SAMPLE-`且不对应生产标识；所有文件路径使用`/design-sample/`，不是可访问生产附件。
- 样本金额、数量、关联、是否完成时间按规则成对设置；未知金额用null/空，不用零补齐。每类相同JSON键集，完整性指该类已定义的填稿数据契约，不含虚构业务字段；完整技术DTO字段可从同包附录直接查。
- 样本仅供静态高保真稿；它们不是可执行API请求、登录凭据或数据库seed，不要送到写接口。实际TEST/test-card-debug写入拒绝见 `RAGENTS.md:39-45`、`BServices/TestMode/BusinessTestModeConstants.cs:3-20`。

## 7. 交付计数、关联文件与自检

- 样本主库：`samples/domain-samples.json`，**84个实体/子实体组、254条顶层样例**（83组各3条，库存组5条）；TestMode结构适配派生11组35条、结构合成73组219条、真实数据库脱敏0条。完整逐实体目录及route/字段定义已落盘 `03a-sample-catalog.md`，不是待做占位。
- 枚举：`03a-enums-and-transitions.md` 的E01–E82为**82个固定候选登记组**、Q01–Q18为**18个动态字典来源组**；按实体/字段用途去重，不是候选字面量个数，也不是已核数据库enum类型数。最终补核的报告ModelStatus与受付FaultClass、定位码、日历时段、合同付款/开票申请等均单列，避免共用错误formatter。
- 技术检索补充：Contracts705类型/4736声明字段，另内联Controller31类型/274字段及3只读计算属性。继承字段不重复计数，位置record参数计入；技术附录不代替本文的字段意义、nullable/精度或动作条件。
- 另有4个 `samples/*-sample-definitions.json` 是显式构建输入，均为UTF-8 JSON，**填稿以主库为准**；主库还含路由/类型/中文解释、完整报销包和负付款边界，输入不是最终主库镜像。

### 7.1 自检与未验证项

**本次已执行并通过**：10个本组Markdown/JSON的UTF-8无BOM、尾换行、无U+FFFD/意外emoji；5个JSON全部可解析；84实体组每类3–5条且同类键/声明类型一致；84组route全部在当前app.json注册；收费四费、到款认领、合同日期顺序、休假只减事假、完整报销包合计等断言通过；E01–E82/Q01–Q18无重复缺号；5100处绝对源码出处的文件存在及起始行有效性检查通过。敏感值扫描无真实姓名/特殊账号/电话/邮箱/openId/凭据，样本标识均结构合成。未实例化的SAMPLE来源键已经逐类说明，不声称全库外键存在。

未验证：小程序运行效果、旧Web运行时Session、线上发布版本、数据库实际对象/元数据/枚举/样本；本任务按约未启动server、微信开发者工具或部署。当前资料完整度不应解读成线上业务全部迁移验收通过。
