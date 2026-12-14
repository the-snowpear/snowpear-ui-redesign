# 03a 当前字段契约全量附录

统计：705个公共数据类型，4736个声明字段/属性；继承不重复。

> 2026-11-29 当前工作区公共 Contracts 的声明提取；不是数据库元数据或运行时导出。与03主文和枚举附件合用。

## 阅读规则

- C#类型是接口声明，不是数据库列类型。string默认空串不证明数据库NOT NULL；string?/decimal?允许接口null。
- string.Empty为空串。未显式初始化时，值类型CLR默认0/false，引用类型可空，不等于业务默认。
- 基类字段在本文件单独列出，继承字段不重复计数。record位置参数计作公共属性。
- JsonPropertyName指定的键优先；其余字段实际消费存在camelCase/PascalCase/中文兼容，不能据此改名。
- 每行均给出绝对path:line。动态Values/Changes只允许Service白名单，不能传任意列。
- 客户/公司动态字段见主文和LegacyCustomerService.cs:34-64，安装字段见LegacyDeviceService.cs:42-48，库存字段见PartStockWriteService.cs:215，DOA完整键见枚举附件。

## ApplicationAcceptanceContracts.cs

### ApplicationAcceptanceSessionRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:8` |

### ApplicationAcceptanceAuthorityContext

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Login` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:13` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:14` |
| `Authority` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:15` |
| `MyArea` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:16` |
| `LocatedArea` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:17` |

### MaintenanceCcSeed

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `OriCCNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:22` |
| `CountCCNo` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:23` |

### CustomerLookupItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `CustomerId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:28` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:29` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:30` |

### DeviceLookupItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:35` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:36` |
| `BU` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:37` |

### TargetLookupItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:42` |
| `Text` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:43` |

### CustomerSearchRequest

基类/形式：`: ApplicationAcceptanceSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:48` |
| `AccountOnly` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:49` |
| `PageNo` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:51` |
| `PageSize` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:52` |

### CustomerDevicesRequest

基类/形式：`: ApplicationAcceptanceSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `CustomerId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:57` |
| `PageNo` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:59` |
| `PageSize` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:60` |

### LookupPage<T>

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `List` | `List<T>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:66` |
| `TotalCount` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:67` |
| `HasMore` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:68` |
| `PageNo` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:69` |
| `PageSize` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:70` |

### MaintenanceRelateRequest

基类/形式：`: ApplicationAcceptanceSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:75` |

### NoServiceOriRefNoRequest

基类/形式：`: ApplicationAcceptanceSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `DeviceId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:80` |

### VisitPlanDeviceRequest

基类/形式：`: ApplicationAcceptanceSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ModelId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:85` |

### JudgeOnlyPlanRequest

基类/形式：`: VisitPlanDeviceRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ScheduleDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:90` |

### CheckPendingOutstockRequest

基类/形式：`: ApplicationAcceptanceSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:95` |

### SearchPartsRequest

基类/形式：`: ApplicationAcceptanceSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SearchType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:100` |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:101` |

### PartsHistoryRequest

基类/形式：`: ApplicationAcceptanceSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:106` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:107` |

### PartsUsageHistoryRequest

基类/形式：`: PartsHistoryRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Types` | `List<string>?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:112` |

### SaveMaintenanceAcceptanceRequest

基类/形式：`: ApplicationAcceptanceSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:117` |
| `ApplySource` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:118` |
| `OriRefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:119` |
| `ContactName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:120` |
| `ContactTitle` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:121` |
| `ContactPhone` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:122` |
| `Note` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:123` |
| `Swo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:124` |
| `SwoDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:125` |

### SaveNoServiceApplyRequest

基类/形式：`: ApplicationAcceptanceSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ServiceType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:130` |
| `UserType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:131` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:132` |
| `CustomerId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:133` |
| `DeviceId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:134` |
| `DeviceModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:135` |
| `OriRefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:136` |
| `TargetAddress` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:137` |
| `Warehouse` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:138` |
| `WorkContent` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:139` |

### SaveVisitPlanApplyRequest

基类/形式：`: ApplicationAcceptanceSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ModelId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:144` |
| `CustomerId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:145` |
| `PlanType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:146` |
| `ScheduleDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:147` |
| `GeneralTarget` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:148` |
| `PeriodicalTarget` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:149` |
| `ScheduleInfo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:150` |
| `ScheduleObjective` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:151` |

### SavePartsApplyRequest

基类/形式：`: ApplicationAcceptanceSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:156` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:157` |
| `DeliveryType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:158` |
| `ExpectedDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:159` |
| `ConsigneeName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:160` |
| `ConsigneePhone` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:161` |
| `ConsigneeAddress` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:162` |
| `Note` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:163` |
| `Attachments` | `List<PartsApplyAttachmentItem>?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:164` |
| `PartsItems` | `List<SavePartsApplyItem>?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:165` |

### RepairPartsApplyAuditFlowRequest

基类/形式：`: ApplicationAcceptanceSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `AppId` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:170` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:171` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:172` |

### SavePartsApplyItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PartsName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:177` |
| `PartsNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:178` |
| `Qty` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:181` |

### PartsApplyAttachmentItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Token` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:186` |
| `FileName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:187` |
| `FileType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:188` |
| `FilePath` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:189` |
| `Location` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:191` |

### UploadPartsApplyAttachmentRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:197` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:198` |
| `OriginalFileName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:199` |
| `File` | `IFormFile?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:200` |

### CustomerSearchItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `CustomerId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:205` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:206` |
| `DisplayText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:207` |

### CustomerDeviceItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:212` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:213` |
| `DisplayText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:214` |

### OriRefNoItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `OriRefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:219` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:220` |

### OriRefNoRefItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `OriRefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:225` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:226` |

### ProducerInfoItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:238` |

### PartsDispatchItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:243` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:244` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:245` |
| `DispatchDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:246` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:247` |

### PartSearchItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PartsName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:252` |
| `PartsNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:253` |

### PartsApplyHistoryItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:258` |
| `Applicant` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:259` |
| `PartsName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:260` |
| `PartsNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:261` |
| `Qty` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:262` |
| `ApplyDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:263` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:264` |
| `TroubleDescription` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:265` |

### PartsUsageHistoryItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:270` |
| `Engineer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:271` |
| `PartsName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:272` |
| `PartsNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:273` |
| `Qty` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:274` |
| `Type` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:275` |
| `UsageDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:276` |
| `ReceiveDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:277` |
| `SettleDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:278` |
| `SeriesNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:279` |
| `CAPTCHA` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ApplicationAcceptanceContracts.cs:280` |

## BusinessSessionContracts.cs

### SessionRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/BusinessSessionContracts.cs:7` |

### SessionCheckData

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Login` | `string` | `string.Empty` | `login` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/BusinessSessionContracts.cs:13` |
| `ServerTime` | `long` | `未显式初始化` | `serverTime` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/BusinessSessionContracts.cs:16` |
| `ExpiresAt` | `long` | `未显式初始化` | `expiresAt` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/BusinessSessionContracts.cs:19` |

### SessionCheckResponse

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Success` | `bool` | `未显式初始化` | `success` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/BusinessSessionContracts.cs:25` |
| `ResultType` | `string` | `string.Empty` | `resultType` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/BusinessSessionContracts.cs:28` |
| `Msg` | `string` | `string.Empty` | `msg` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/BusinessSessionContracts.cs:31` |
| `Data` | `SessionCheckData?` | `未显式初始化` | `data` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/BusinessSessionContracts.cs:34` |

## CRMContracts.cs

### CRMThirdCompanySaveRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:5` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:6` |
| `ThirdCompanyId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:7` |
| `CompanyName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:8` |
| `Engineer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:9` |
| `Detail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:10` |
| `Plan` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:11` |

### CRMPurchasePlanSaveRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:16` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:17` |
| `PurchasePlanId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:18` |
| `Product` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:19` |
| `Budget` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:20` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:21` |

### CRMOtherDepartmentSaveRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:26` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:27` |
| `OtherDepartmentId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:28` |
| `DepartmentName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:29` |
| `Detail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:30` |

### CRMTargetSaveRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:35` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:36` |
| `TargetId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:37` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:38` |
| `PersonInChargeSales` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:39` |
| `FormulateDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:40` |
| `GeneralTarget` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:41` |
| `CompleteStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:42` |
| `Authorization` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:43` |
| `Attention` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:44` |
| `OriginalFormulateDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:45` |
| `OriginalGeneralTarget` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:46` |
| `OriginalCompleteStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:47` |
| `OriginalAuthorization` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:48` |
| `OriginalAttention` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:49` |

### CRMPersonSaveRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:54` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:55` |
| `PersonId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:56` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:57` |
| `Department` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:58` |
| `Position` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:59` |
| `ProjectRole` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:60` |
| `Influence` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:61` |
| `Detail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:62` |
| `PhonePrimary` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:63` |
| `PhoneSecondary` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:64` |
| `PhoneTertiary` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:65` |
| `CompanyRelation` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:66` |
| `ProjectUsage` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:67` |
| `Birthday` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:68` |
| `WechatAdded` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:69` |
| `RelatedCompany` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:70` |

### CRMDeviceSaveRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:75` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:76` |
| `PatientVolume` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:77` |
| `CustomerLevel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:78` |
| `TubeSliceCount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:79` |
| `MaintenanceStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:80` |
| `DeviceUsage` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:81` |
| `MaintenancePrice` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:82` |
| `MaintenanceCompany` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:83` |
| `Dealer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:84` |
| `SalesPerson` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:85` |
| `DeviceConfig` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:86` |
| `TubeInstallationDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:87` |
| `TubeDetail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:88` |
| `ContractType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:89` |
| `InstallationCompleteDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:90` |
| `ContractEndDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:91` |
| `WarrantyEndDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:92` |
| `WorkstationStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:93` |
| `WorkstationBrand` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:94` |
| `WorkstationModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:95` |
| `TubeStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:96` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:97` |
| `ChangeLog` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:98` |

### CRMPeriodicalTargetRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:106` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:107` |

### CRMVisitRecordSaveRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:116` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:118` |
| `DetailSApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:120` |
| `Type` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:122` |
| `PeriodicalTarget` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:123` |
| `PeriodicalTargetOld` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:124` |
| `PeriodicalTargetId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:125` |
| `ScheduleInfo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:126` |
| `ScheduleObjective` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:127` |
| `AuditAdvice` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:128` |
| `ScheduleResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:129` |
| `SchedulePlan` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:130` |

### PhilipsPriceSearchOptionsRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:137` |
| `Category` | `string` | `"CSA"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:139` |
| `Bu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:141` |

### PhilipsPriceBrowseListRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:146` |
| `Category` | `string` | `"CSA"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:148` |
| `Mode` | `string` | `"search"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:149` |
| `Filters` | `PhilipsPriceBrowseFilters?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:150` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:151` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:152` |

### PhilipsPriceBrowseFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Bu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:158` |
| `CpCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:160` |
| `NcugCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:162` |
| `FuWu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:164` |
| `Model` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:166` |

### PhilipsPriceItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:171` |
| `FuWu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:172` |
| `ChanPin` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:173` |
| `LeiBie` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:174` |
| `CpCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:175` |
| `NcugCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:176` |
| `Model` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:177` |
| `Price1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:178` |
| `CutOff` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:179` |
| `Price2` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:180` |
| `BaoYang` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:181` |

### SimensPriceSearchOptionsRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:188` |
| `Category` | `string` | `"Service"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:190` |
| `Bl` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:192` |
| `Equipment` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:194` |

### SimensPriceBrowseListRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:199` |
| `Category` | `string` | `"Service"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:201` |
| `Mode` | `string` | `"search"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:202` |
| `Filters` | `SimensPriceBrowseFilters?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:203` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:204` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:205` |

### SimensPriceBrowseFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Bl` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:211` |
| `Equipment` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:213` |
| `Service` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:215` |

### SimensPriceItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:223` |
| `Bl` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:224` |
| `Equipment` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:225` |
| `Service` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:226` |
| `ServiceType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:227` |
| `Price` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:228` |
| `Fy20Mp` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:229` |
| `BpTp` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:230` |
| `TwoTimesLaborMcBpTp` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:231` |

## CRMDetailContracts.cs

### CRMDetailRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:5` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:6` |

### CRMHospitalInfoSaveRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:11` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:12` |
| `HospitalLevel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:13` |
| `HospitalNature` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:14` |
| `BedCount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:15` |
| `OutpatientVolume` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:16` |
| `AnnualRevenue` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:17` |
| `ImagingRevenue` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:18` |
| `HospitalSpecialty` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:19` |
| `DevelopmentPlan` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:20` |
| `OtherInfo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:21` |
| `TaxRegistration` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:22` |
| `BankDeposit` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:23` |
| `BankAccount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:24` |
| `ReceiptPhone` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:25` |
| `ReceiptAddress` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:26` |
| `PostAddress` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:27` |

### CRMDetailItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:32` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:33` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:34` |
| `ModelSN` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:35` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:36` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:37` |
| `TYPE` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:38` |
| `Authorization` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:39` |
| `Attention` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:40` |
| `Worker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:41` |
| `MaintenanceStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:42` |
| `ItemClass` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:43` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:44` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:45` |
| `City` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:46` |
| `WarrantyType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:47` |
| `ScheduleResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:48` |
| `SchedulePlan` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:49` |
| `UpdateDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:50` |

### CRMHospitalInfoItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `CustomerId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:55` |
| `HospitalLevel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:56` |
| `HospitalNature` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:57` |
| `AnnualRevenue` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:58` |
| `ImagingRevenue` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:59` |
| `BedCount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:60` |
| `OutpatientVolume` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:61` |
| `HospitalSpecialty` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:62` |
| `DevelopmentPlan` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:63` |
| `OtherInfo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:64` |
| `TaxRegistration` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:65` |
| `BankDeposit` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:66` |
| `BankAccount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:67` |
| `ReceiptPhone` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:68` |
| `ReceiptAddress` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:69` |
| `PostAddress` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:70` |

### CRMPersonItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:75` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:76` |
| `Department` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:77` |
| `Position` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:78` |
| `ProjectRole` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:79` |
| `Influence` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:80` |
| `Detail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:81` |
| `PhonePrimary` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:82` |
| `PhoneSecondary` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:83` |
| `PhoneTertiary` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:84` |
| `CompanyRelation` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:85` |
| `ProjectUsage` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:86` |
| `Birthday` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:87` |
| `WechatAdded` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:88` |
| `RelatedCompany` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:89` |
| `Recoder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:90` |
| `RecoderDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:91` |

### CRMDeviceInfoItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:96` |
| `Bu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:97` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:98` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:99` |
| `Type` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:100` |
| `Sn` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:101` |
| `PatientVolume` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:102` |
| `MaintenanceStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:103` |
| `MaintenancePrice` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:104` |
| `ContractType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:105` |
| `CustomerLevel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:106` |
| `TubeSliceCount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:107` |
| `InstallationCompleteDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:108` |
| `ContractEndDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:109` |
| `WarrantyEndDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:110` |
| `WorkstationStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:111` |
| `WorkstationBrand` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:112` |
| `WorkstationModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:113` |
| `DeviceUsage` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:114` |
| `MaintenanceCompany` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:115` |
| `DeviceConfig` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:116` |
| `Dealer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:117` |
| `SalesPerson` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:118` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:119` |
| `TubeInstallationDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:120` |
| `TubeStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:121` |
| `TubeDetail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:122` |
| `Recoder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:123` |
| `RecoderDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:124` |

### CRMThirdCompanyItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:129` |
| `CompanyName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:130` |
| `Engineer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:131` |
| `Detail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:132` |
| `Plan` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:133` |
| `Recoder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:134` |
| `RecoderDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:135` |

### CRMPurchasePlanItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:140` |
| `Product` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:141` |
| `Budget` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:142` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:143` |
| `Recoder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:144` |
| `RecoderDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:145` |

### CRMOtherDepartmentItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:150` |
| `DepartmentName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:151` |
| `Detail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:152` |
| `Recoder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:153` |
| `RecoderDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:154` |

### CRMTargetItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:159` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:160` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:161` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:162` |
| `Bu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:163` |
| `GeneralTarget` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:164` |
| `Authorization` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:165` |
| `Attention` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:166` |
| `FormulateDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:167` |
| `CompleteStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:168` |
| `Worker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:169` |

### CRMVisitPlanItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:174` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:175` |
| `Recoder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:176` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:177` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:178` |
| `PeriodicalTarget` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:179` |
| `ScheduleInfo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:180` |
| `ScheduleObjective` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:181` |
| `AuditAdvice` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:182` |
| `ScheduleResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:183` |
| `SchedulePlan` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:184` |
| `PlanStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:185` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:186` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:187` |
| `BU` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:188` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:189` |
| `RecoderDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:190` |
| `ScheduleDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:191` |
| `CloseDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:192` |

### CRMDetailData

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Detail` | `CRMDetailItem` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:197` |
| `HospitalInfo` | `CRMHospitalInfoItem` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:198` |
| `Persons` | `List<CRMPersonItem>` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:199` |
| `Devices` | `List<CRMDeviceInfoItem>` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:200` |
| `ThirdCompanies` | `List<CRMThirdCompanyItem>` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:201` |
| `PurchasePlans` | `List<CRMPurchasePlanItem>` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:202` |
| `OtherDepartments` | `List<CRMOtherDepartmentItem>` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:203` |
| `VisitPlans` | `List<CRMVisitPlanItem>` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:204` |
| `TargetList` | `List<CRMTargetItem>` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:205` |

### CRMDetailActor

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Name` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:208` |
| `Authority` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:208` |

### CRMDetailSaveResult

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Message` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:209` |
| `Partial` | `bool` | `false` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:209` |

## ChargesReceiptContracts.cs

### ChargesReceiptApplyRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:5` |
| `Source` | `string` | `"SF"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:7` |

### ChargesReceiptApplySaveRequest

基类/形式：`: ChargesReceiptApplyRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Form` | `ChargesReceiptForm` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:12` |
| `Items` | `IReadOnlyList<ChargesReceiptLine>` | `Array.Empty<ChargesReceiptLine>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:13` |
| `CustomerInfoChanged` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:15` |

### ChargesReceiptForm

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `InvoiceType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:20` |
| `InvoiceCompany` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:21` |
| `InvoiceContent` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:22` |
| `Courier` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:23` |
| `Recipient` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:24` |
| `Phone` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:25` |
| `Address` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:26` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:27` |
| `ReceiptName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:28` |
| `TaxRegistration` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:29` |
| `ReceiptAddress` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:30` |
| `ReceiptPhone` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:31` |
| `BankDeposit` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:32` |
| `BankAccount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:33` |
| `KeepCustomerInfo` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:35` |

### ChargesReceiptLine

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:40` |
| `Summary` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:41` |
| `Specification` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:42` |
| `Unit` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:43` |
| `Amount` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:44` |
| `AmountText` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:46` |
| `UnitPrice` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:47` |

### ChargesReceiptApplyDetail

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:52` |
| `Source` | `string` | `"SF"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:53` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:54` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:55` |
| `CustomerId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:56` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:57` |
| `TQCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:58` |
| `ProjectName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:59` |
| `ProjectCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:60` |
| `ManHourFee` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:61` |
| `TravelFee` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:62` |
| `OtherFee` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:63` |
| `Form` | `ChargesReceiptForm` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:64` |
| `Items` | `IReadOnlyList<ChargesReceiptLine>` | `Array.Empty<ChargesReceiptLine>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:65` |
| `InvoiceTypes` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:66` |
| `InvoiceCompanies` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:67` |
| `InvoiceContents` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:68` |

### ChargesReceiptApplySaveResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:73` |
| `CustomerInfoUpdated` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:74` |
| `NotificationQueued` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:75` |
| `Message` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ChargesReceiptContracts.cs:76` |

## CompanyDocumentContracts.cs

### CompanyDocumentBrowseListRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:6` |
| `Mode` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:9` |
| `Filters` | `CompanyDocumentBrowseFilters?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:11` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:13` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:15` |

### CompanyDocumentBrowseFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Name` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:21` |
| `Type` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:24` |
| `Status` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:27` |
| `DateField` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:30` |
| `DateFrom` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:32` |
| `DateTo` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:34` |
| `Keywords` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:36` |

### CompanyDocumentBrowseListResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `List` | `List<CompanyDocumentItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:42` |
| `TotalCount` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:44` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:46` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:48` |
| `HasMore` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:50` |
| `WarnMany` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:52` |
| `Mode` | `string` | `"default"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:54` |
| `ResultTitle` | `string` | `"最近更新"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:56` |
| `ResultLimit` | `int` | `100` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:58` |

### CompanyDocumentItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:64` |
| `FileId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:66` |
| `FileType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:68` |
| `FileName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:70` |
| `Location` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:72` |
| `Detail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:74` |
| `UploadTime` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:76` |
| `Uploader` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:78` |
| `Remark` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:80` |
| `IssueDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:82` |
| `EffectiveDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:84` |
| `DisplayName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:86` |
| `ExpiryDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:88` |
| `ExpiryReason` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:90` |
| `Company` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:92` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:94` |

### CompanyDocumentServiceResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Success` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:100` |
| `ResultType` | `string` | `"success"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:102` |
| `Message` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:104` |
| `Data` | `CompanyDocumentBrowseListResult?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:106` |

## ContractDetailActionContracts.cs

### ContractSectionError

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Key` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:5` |
| `Message` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:6` |

### ContractActionRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:11` |

### ContractDetailOptionsRequest

基类/形式：`: ContractActionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Keyword` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:16` |
| `CustomerId` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:17` |

### ContractDetailOptions

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RelationsLoaded` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:22` |
| `Workers` | `IReadOnlyList<ContractWorkerOption>` | `Array.Empty<ContractWorkerOption>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:23` |
| `Customers` | `IReadOnlyList<ChargesRelationCustomerItem>` | `Array.Empty<ChargesRelationCustomerItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:24` |
| `Contracts` | `IReadOnlyList<ContractRelationItem>` | `Array.Empty<ContractRelationItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:25` |
| `Relations` | `IReadOnlyList<ContractRelationItem>` | `Array.Empty<ContractRelationItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:26` |

### ContractWorkerOption

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Name` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:31` |
| `Department` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:32` |

### ContractAuditSaveRequest

基类/形式：`: ContractActionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Sequence` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:38` |
| `Result` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:39` |
| `Advice` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:40` |

### ContractPaymentApplyRequest

基类/形式：`: ContractActionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Area` | `string` | `"北京"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:45` |
| `Amount` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:46` |
| `PaymentType` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:47` |
| `PurchaseType` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:48` |
| `Deadline` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:49` |
| `AcceptName` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:50` |
| `AcceptBank` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:51` |
| `AcceptAccount` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:52` |
| `ReceiptInfo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:53` |

### ContractRelationChangeRequest

基类/形式：`: ContractActionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `TargetId` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:58` |
| `TargetType` | `string` | `"HT"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:59` |
| `Remove` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:60` |

### ContractRelationItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:65` |
| `Type` | `string` | `"HT"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:66` |
| `ContractNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:67` |

## DispatchMaintainContracts.cs

### DispatchMaintainSessionRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:5` |

### DispatchMaintainBrowseListRequest

基类/形式：`: DispatchMaintainSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:10` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:11` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:12` |
| `Filters` | `DispatchMaintainBrowseFilters` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:13` |

### DispatchMaintainSearchOptionsRequest

基类/形式：`: DispatchMaintainSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:18` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:19` |
| `Bu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:20` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:21` |

### DispatchMaintainBrowseFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:26` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:27` |
| `Bu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:28` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:29` |
| `ContractNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:30` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:31` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:32` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:33` |
| `Worker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:34` |
| `Result` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:35` |
| `ApplyDateFrom` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:36` |
| `ApplyDateTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:37` |

### DispatchMaintainBrowseItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:42` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:43` |
| `ContractNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:44` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:45` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:46` |
| `TimeSpan` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:47` |
| `DispatchEngineer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:48` |
| `ReceiveDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:49` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:50` |
| `BXDJSubmitToAreaDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:51` |
| `DispatchDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:52` |
| `IssueCategory` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:53` |
| `ContractStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:54` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:55` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:56` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:57` |
| `BU` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:58` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:59` |

### DispatchMaintainSearchOptionsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `AreaOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:64` |
| `RegionOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:65` |
| `BuOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:66` |
| `ProducerOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:67` |
| `ApparatusModelOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:68` |
| `WorkerOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:69` |
| `ResultOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:70` |

## DispatchOnlineSupportContracts.cs

### OnlineSupportSessionRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:5` |

### OnlineSupportListRequest

基类/形式：`: OnlineSupportSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:10` |
| `PageSize` | `int` | `50` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:11` |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:12` |
| `Filters` | `OnlineSupportSearchFilters` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:13` |

### OnlineSupportSearchOptionsRequest

基类/形式：`: OnlineSupportSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:18` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:19` |
| `Bu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:20` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:21` |

### OnlineSupportSearchFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:26` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:27` |
| `Bu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:28` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:29` |
| `CcNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:30` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:31` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:32` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:33` |
| `Worker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:34` |
| `Result` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:35` |
| `DateFrom` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:36` |
| `DateTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:37` |

### OnlineSupportDetailRequest

基类/形式：`: OnlineSupportSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `CcNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:42` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:43` |

### OnlineSupportListItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `CCNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:48` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:49` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:50` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:51` |
| `SolvedStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:52` |

### OnlineSupportSearchOptionsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `AreaOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:60` |
| `RegionOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:61` |
| `BuOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:62` |
| `ProducerOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:63` |
| `ApparatusModelOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:64` |
| `WorkerOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:65` |
| `ResultOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchOnlineSupportContracts.cs:66` |

## DispatchReimburseContracts.cs

### DispatchReimburseSessionRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:5` |

### DispatchReimburseBrowseRequest

基类/形式：`: DispatchReimburseSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Mode` | `string` | `"default"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:10` |
| `Filters` | `DispatchReimburseBrowseFilters` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:11` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:12` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:13` |

### DispatchReimburseBrowseFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:18` |
| `Worker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:19` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:20` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:21` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:22` |
| `DateFrom` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:23` |
| `DateTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:24` |

### DispatchReimburseStatisticsRequest

基类/形式：`: DispatchReimburseSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:33` |
| `Worker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:34` |
| `DateFrom` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:35` |
| `DateTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:36` |

### DispatchReimburseDetailRequest

基类/形式：`: DispatchReimburseSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:41` |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:42` |

### DispatchReimburseActionRequest

基类/形式：`: DispatchReimburseSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:47` |

### DispatchReimburseVerifyRequest

基类/形式：`: DispatchReimburseActionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SwapList` | `List<DispatchReimburseSwapItem>?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:52` |

### DispatchReimburseSwapItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Date` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:57` |
| `Days` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:58` |
| `Reason` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:59` |

### DispatchReimburseSwapDateInfoRequest

基类/形式：`: DispatchReimburseSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Date` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:64` |

### DispatchReimburseSwapDateInfoResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Date` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:69` |
| `DateType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:70` |
| `DateTypeText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:71` |
| `DefaultDays` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:72` |
| `DefaultReason` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:73` |
| `ReasonRequired` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:74` |
| `Message` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:75` |

### DispatchReimburseSaveRequest

基类/形式：`: DispatchReimburseSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:80` |
| `Payload` | `DispatchReimburseDetailPayload` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:81` |
| `TrafficList` | `List<DispatchReimburseTrafficItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:82` |

### DispatchReimburseDetailPayload

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:88` |
| `CustomerId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:89` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:90` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:91` |
| `BaoxiaoCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:92` |
| `Reason` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:93` |
| `Leave` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:94` |
| `Goback` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:95` |
| `Days` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:96` |
| `StayDays` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:97` |
| `TrafficDays` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:98` |
| `OtherDays` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:99` |
| `OvertimeDays` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:100` |
| `DayAllowance` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:101` |
| `StayAllowance` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:102` |
| `TrafficAllowance` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:103` |
| `OtherAllowance` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:104` |
| `Overtime` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:105` |
| `ReceiptStay` | `int?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:106` |
| `AmountStay` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:107` |
| `ReceiptTaxi` | `int?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:108` |
| `AmountTaxi` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:109` |
| `ReceiptPost` | `int?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:110` |
| `AmountPost` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:111` |
| `ReceiptOffice` | `int?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:112` |
| `AmountOffice` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:113` |
| `ReceiptOther` | `int?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:114` |
| `AmountOther` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:115` |
| `Prepay` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:116` |
| `Total` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:117` |
| `TotalInWords` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:118` |

### DispatchReimburseBrowseItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:123` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:124` |
| `BaoxiaoCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:125` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:126` |
| `Date1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:127` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:128` |
| `Reason` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:129` |
| `Verifier` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:130` |
| `Auditor` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:131` |
| `Reimburser` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:132` |
| `VerifyDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:133` |
| `AuditDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:134` |
| `ReimburseDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:135` |
| `Leave1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:136` |
| `Goback1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:137` |
| `Days` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:138` |

### DispatchReimburseStatisticsItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:143` |
| `Days` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:144` |
| `Allowance` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:145` |
| `Total` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:146` |

### DispatchReimburseSearchOptionsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `AreaOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:151` |
| `WorkerOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:152` |
| `StatusOptions` | `IReadOnlyList<DispatchReimburseStatusOption>` | `Array.Empty<DispatchReimburseStatusOption>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:153` |
| `AreaLocked` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:155` |
| `LockArea` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:156` |

### DispatchReimburseStatusOption

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Value` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:161` |
| `Label` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:162` |

### DispatchReimburseDetailResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `IsNew` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:167` |
| `Mode` | `string` | `"detail"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:168` |
| `Header` | `DispatchReimburseDetailHeader` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:169` |
| `TrafficList` | `IReadOnlyList<DispatchReimburseTrafficItem>` | `Array.Empty<DispatchReimburseTrafficItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:170` |
| `TripList` | `IReadOnlyList<DispatchReimburseTripItem>` | `Array.Empty<DispatchReimburseTripItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:171` |

### DispatchReimburseDetailHeader

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:176` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:177` |
| `CustomerId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:178` |
| `BaoxiaoCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:179` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:180` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:181` |
| `Reason` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:182` |
| `Leave1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:183` |
| `Goback1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:184` |
| `Days` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:185` |
| `Date1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:186` |
| `Verifier` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:187` |
| `Auditor` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:188` |
| `Reimburser` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:189` |
| `VerifyDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:190` |
| `AuditDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:191` |
| `ReimburseDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:192` |
| `DayAllowance` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:193` |
| `StayAllowance` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:194` |
| `TrafficAllowance` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:195` |
| `OtherAllowance` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:196` |
| `Overtime` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:197` |
| `StayDays` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:198` |
| `TrafficDays` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:199` |
| `OtherDays` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:200` |
| `OvertimeDays` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:201` |
| `ReceiptStay` | `int?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:202` |
| `AmountStay` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:203` |
| `ReceiptTaxi` | `int?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:204` |
| `AmountTaxi` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:205` |
| `ReceiptPost` | `int?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:206` |
| `AmountPost` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:207` |
| `ReceiptOffice` | `int?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:208` |
| `AmountOffice` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:209` |
| `ReceiptOther` | `int?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:210` |
| `AmountOther` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:211` |
| `Prepay` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:212` |
| `Total` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:213` |
| `TotalInWords` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:214` |
| `CanVerify` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:215` |
| `CanAudit` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:216` |
| `CanConfirm` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:217` |
| `CanEditDayAllowance` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:218` |

### DispatchReimburseTrafficItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `CanSave` | `bool` | `true` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:224` |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:225` |
| `StartDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:226` |
| `StartAddress` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:227` |
| `ArriveDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:228` |
| `ArriveAddress` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:229` |
| `Traffic` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:230` |
| `Receipt` | `int?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:231` |
| `Amount` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:232` |

### DispatchReimburseTripItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `StartDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:237` |
| `StartAddress` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:238` |
| `ArriveDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:239` |
| `ArriveAddress` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:240` |
| `Traffic` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:241` |
| `Receipt` | `int?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:242` |
| `Amount` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:243` |

### DispatchReimburseBrowseScope

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Login` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:248` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:249` |
| `Authority` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:250` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:251` |
| `HasGlobalSearch` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:252` |
| `HasAreaSearch` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:253` |

## DispatchReportFaultOption.cs

### DispatchReportFaultOption

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `FaultType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReportFaultOption.cs:5` |
| `FaultSubType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReportFaultOption.cs:6` |
| `WorkHours` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReportFaultOption.cs:7` |

## DispatchScoreContracts.cs

### DispatchScoreSessionRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:5` |

### DispatchScoreBrowseRequest

基类/形式：`: DispatchScoreSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Filters` | `DispatchScoreBrowseFilters` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:10` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:11` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:12` |

### DispatchScoreBrowseFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:17` |
| `Worker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:18` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:19` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:20` |
| `Bu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:21` |
| `ReportStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:22` |
| `ScoreStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:23` |
| `DateFrom` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:24` |
| `DateTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:25` |

### DispatchScoreSearchOptionsRequest

基类/形式：`: DispatchScoreSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:30` |
| `Bu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:31` |

### DispatchScoreStatisticsRequest

基类/形式：`: DispatchScoreSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `AreaType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:36` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:37` |
| `Worker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:38` |
| `DateFrom` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:39` |
| `DateTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:40` |

### DispatchScoreDetailRequest

基类/形式：`: DispatchScoreSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:45` |

### DispatchScoreReportSaveRequest

基类/形式：`: DispatchScoreDetailRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Report` | `DispatchScoreReportPayload` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:50` |

### DispatchScoreReportPayload

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `FaultType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:55` |
| `FaultSubType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:56` |
| `ModelStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:57` |
| `Description` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:58` |
| `Solution` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:59` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:60` |
| `WorkTime` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:61` |

### DispatchScoreAttachmentReadRequest

基类/形式：`: DispatchScoreDetailRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `AttachmentId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:66` |

### DispatchScoreFaultTypesRequest

基类/形式：`: DispatchScoreSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:72` |
| `FaultType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:73` |

### DispatchScoreFaultTypeOption

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Value` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:78` |
| `Label` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:79` |
| `WorkTime` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:80` |

### DispatchScoreReportRatingRequest

基类/形式：`: DispatchScoreDetailRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Main` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:85` |
| `Attach` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:86` |
| `ExpertSupport` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:87` |

### DispatchScoreQualityRatingRequest

基类/形式：`: DispatchScoreDetailRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Modelcont` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:92` |
| `Basefen` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:93` |
| `Nandu` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:94` |
| `OnlineReal` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:95` |

### DispatchScoreManagerRatingRequest

基类/形式：`: DispatchScoreDetailRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ManagerScore` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:100` |

### DispatchScoreBrowseScope

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Login` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:105` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:106` |
| `Authority` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:107` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:108` |
| `HasGlobalSearch` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:109` |
| `HasAreaSearch` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:110` |

### DispatchScoreBrowseItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:115` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:116` |
| `RequesterBy` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:117` |
| `CusName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:118` |
| `Model` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:119` |
| `DispatchDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:120` |
| `RecordDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:121` |
| `ReviewDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:122` |
| `ApproveDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:123` |
| `ManagerScoreDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:124` |
| `AppID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:125` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:126` |
| `BU` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:127` |
| `HasScore` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:128` |

### DispatchScoreStatisticsItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:134` |
| `Count` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:135` |
| `TechScore` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:136` |
| `ZongHeScore` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:137` |
| `TotalScore` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:138` |

### DispatchScoreStatisticsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `List` | `IReadOnlyList<DispatchScoreStatisticsItem>` | `Array.Empty<DispatchScoreStatisticsItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:143` |
| `SummaryTotal` | `DispatchScoreStatisticsItem` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:144` |

### DispatchScoreSearchOptionsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `AreaOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:149` |
| `WorkerOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:150` |
| `BuOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:151` |
| `ReportStatusOptions` | `IReadOnlyList<DispatchScoreOption>` | `Array.Empty<DispatchScoreOption>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:152` |
| `ScoreStatusOptions` | `IReadOnlyList<DispatchScoreOption>` | `Array.Empty<DispatchScoreOption>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:153` |
| `AreaLocked` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:155` |
| `DefaultArea` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:156` |
| `SelfOnly` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:158` |

### DispatchScoreOption

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Value` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:163` |
| `Label` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:164` |

### DispatchScoreWorkflowSection

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Key` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:170` |
| `Title` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:171` |
| `Done` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:172` |
| `Visible` | `bool` | `true` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:173` |
| `Lines` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:174` |

### DispatchScoreAttachmentItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:179` |
| `FileName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:180` |
| `Location` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:181` |
| `UploadTime` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:182` |
| `Uploader` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:183` |
| `ReadTimes` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:184` |

### DispatchScoreDetailResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Header` | `Dictionary<string, object?>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:189` |
| `Report` | `Dictionary<string, object?>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:190` |
| `Workflow` | `IReadOnlyList<DispatchScoreWorkflowSection>` | `Array.Empty<DispatchScoreWorkflowSection>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:191` |
| `Support` | `Dictionary<string, object?>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:192` |
| `Score` | `Dictionary<string, object?>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:193` |
| `Attachments` | `IReadOnlyList<DispatchScoreAttachmentItem>` | `Array.Empty<DispatchScoreAttachmentItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:194` |
| `Permissions` | `Dictionary<string, bool>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:195` |

## DispatchShuKunContracts.cs

### DispatchShuKunSessionRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:7` |

### ShuKunBrowseListRequest

基类/形式：`: DispatchShuKunSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Mode` | `string` | `"default"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:12` |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:13` |
| `Filters` | `ShuKunBrowseFilters` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:14` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:15` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:16` |

### ShuKunSearchOptionsRequest

基类/形式：`: DispatchShuKunSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:21` |
| `TqArea` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:22` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:23` |
| `City` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:24` |
| `Type` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:25` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:26` |
| `Dispose` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:27` |

### ShuKunBrowseFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:32` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:33` |
| `City` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:34` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:35` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:36` |
| `Swo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:37` |
| `Type` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:38` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:39` |
| `Dispose` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:40` |
| `Creator` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:41` |
| `Worker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:42` |
| `TqWorker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:43` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:44` |
| `CreateTimeFrom` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:45` |
| `CreateTimeTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:46` |
| `PlanDateFrom` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:47` |
| `PlanDateTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:48` |

### ShuKunBrowseItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `CanDispatch` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:53` |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:54` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:55` |
| `CustomerId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:56` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:57` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:58` |
| `TqArea` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:59` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:60` |
| `City` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:61` |
| `Swo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:62` |
| `Type` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:63` |
| `Creator` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:64` |
| `CreateTimeText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:65` |
| `PlanDateText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:66` |
| `Worker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:67` |
| `Mobile` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:68` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:69` |
| `Dispose` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:70` |
| `TqWorker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:71` |
| `TqCustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:72` |
| `SkRegion` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:73` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:74` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:75` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:76` |
| `Recoder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:77` |
| `RecodeDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:78` |

### ShuKunSearchOptionsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `AreaOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:83` |
| `RegionOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:84` |
| `CityOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:85` |
| `TypeOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:86` |
| `StatusOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:87` |
| `DisposeOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:88` |
| `CreatorOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:89` |
| `WorkerOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:90` |

### ShuKunDetailRequest

基类/形式：`: DispatchShuKunSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:95` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:96` |

### ShuKunDetailItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `CanDispatch` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:101` |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:102` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:103` |
| `CustomerId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:104` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:105` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:106` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:107` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:108` |
| `TqArea` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:109` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:110` |
| `City` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:111` |
| `Swo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:112` |
| `Type` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:113` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:114` |
| `Dispose` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:115` |
| `Worker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:116` |
| `Mobile` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:117` |
| `TqWorker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:118` |
| `Creator` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:119` |
| `CreateTimeText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:120` |
| `PlanDateText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:121` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:122` |
| `TqCustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:123` |
| `SkRegion` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:124` |
| `Recoder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:125` |
| `RecodeDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:126` |
| `RefuseType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:127` |
| `RefuseDetail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:128` |
| `DispatchDateText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:129` |
| `DispatchHours` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:130` |
| `DispatchMemo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:131` |
| `Bu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:132` |
| `OriRefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:133` |
| `RepairSource` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:134` |
| `ModelType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:135` |

### ShuKunSystemLogsRequest

基类/形式：`: DispatchShuKunSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:140` |
| `ShuKunId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:141` |
| `Top` | `int` | `80` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:142` |

### ShuKunSystemLogItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:147` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:148` |
| `Type` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:149` |
| `Content` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:150` |
| `Recorder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:151` |
| `RecordTimeText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:152` |

### ShuKunCustomerSearchRequest

基类/形式：`: DispatchShuKunSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:157` |
| `Top` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:158` |

### ShuKunCustomerDevicesRequest

基类/形式：`: DispatchShuKunSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `CustomerId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:163` |

### ShuKunSwoDuplicateCheckRequest

基类/形式：`: DispatchShuKunSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Swo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:168` |
| `ExcludeId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:169` |

### ShuKunCustomerItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `CustomerId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:174` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:175` |
| `DisplayText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:176` |

### ShuKunCustomerDeviceItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:181` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:182` |
| `Bu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:183` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:184` |
| `ModelType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:185` |
| `DisplayText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:186` |

### SaveShuKunSwoRequest

基类/形式：`: DispatchShuKunSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:191` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:192` |
| `CustomerId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:193` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:194` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:195` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:196` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:197` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:198` |
| `City` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:199` |
| `Swo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:200` |
| `Type` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:201` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:202` |
| `Dispose` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:203` |
| `Worker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:204` |
| `Mobile` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:205` |
| `TqWorker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:206` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:207` |
| `PlanDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:208` |
| `Creator` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:210` |
| `CreateTime` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:211` |
| `Bu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:212` |
| `OriRefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:213` |
| `RepairSource` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:214` |
| `ModelType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:215` |

### SaveShuKunSwoStatusRequest

基类/形式：`: DispatchShuKunSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:220` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:221` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:222` |
| `Dispose` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:223` |
| `Engineer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:224` |
| `RefuseType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:225` |
| `RefuseDetail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:226` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:227` |

### SaveShuKunSwoRefNoRequest

基类/形式：`: DispatchShuKunSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:232` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:233` |
| `DispatchResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:234` |
| `DispatchDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:235` |
| `DispatchHours` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:236` |
| `DispatchWorker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:237` |
| `DispatchWorkerLogin` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:238` |
| `DispatchMemo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:239` |
| `Bu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:240` |
| `OriRefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:241` |
| `RepairSource` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:242` |
| `ModelType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:243` |

### ShuKunAttachmentListRequest

基类/形式：`: DispatchShuKunSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ShuKunId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:248` |

### UploadShuKunAttachmentRequest

基类/形式：`: DispatchShuKunSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ShuKunId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:253` |
| `FileCategory` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:254` |
| `DateFrom` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:255` |
| `DateTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:256` |
| `Uploader` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:257` |
| `File` | `IFormFile?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:258` |

### DeleteShuKunAttachmentRequest

基类/形式：`: DispatchShuKunSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:263` |

### ShuKunAttachmentItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:268` |
| `ShuKunId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:269` |
| `FileCategory` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:270` |
| `DateFrom` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:271` |
| `DateTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:272` |
| `FileName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:273` |
| `FileType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:274` |
| `Location` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:275` |
| `Uploader` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:276` |
| `UploadTimeText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:277` |
| `CanDelete` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:278` |

## DocumentContracts.cs

### CanonXcBrowseListRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:8` |
| `Category` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:11` |
| `Filters` | `CanonXcBrowseFilters?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:13` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:15` |
| `PageSize` | `int` | `50` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:17` |

### CanonXcBrowseFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PositionUi` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:24` |
| `CodeLocation` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:27` |
| `ErrorCode` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:30` |
| `Mode` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:33` |
| `Keyword` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:36` |
| `Mask` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:39` |

### CanonXcBrowseListResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `List` | `List<CanonXcItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:45` |
| `TotalCount` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:47` |
| `PageNo` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:49` |
| `PageSize` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:51` |
| `HasMore` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:53` |
| `WarnMany` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:55` |
| `Category` | `string` | `"42KW"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:57` |
| `ResultTitleHint` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:60` |
| `ResultLimit` | `int` | `100` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:62` |

### CanonXcItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:68` |
| `Category` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:70` |
| `CodeLocation` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:72` |
| `HexCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:74` |
| `DisplayCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:77` |
| `Code` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:79` |
| `Detail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:81` |
| `Description` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:83` |
| `Type` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:85` |
| `Note` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:87` |
| `Flowchart` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:89` |
| `HasFlowchart` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:91` |

### CanonXcServiceResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Success` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:97` |
| `ResultType` | `string` | `"success"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:99` |
| `Message` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:101` |
| `Data` | `CanonXcBrowseListResult?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:103` |

### FsmBrowseListRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:144` |
| `Mode` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:147` |
| `Filters` | `FsmBrowseFilters?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:149` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:151` |
| `PageSize` | `int` | `50` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:153` |

### FsmBrowseFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `FsmNo` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:159` |
| `Model` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:161` |
| `Subject` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:163` |
| `DateFrom` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:166` |
| `DateTo` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:169` |
| `Category` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:171` |
| `Partsnum` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:174` |

### FsmSearchOptionsRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:180` |

### FsmSearchOptionsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Models` | `List<string>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:186` |
| `Categories` | `List<string>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:188` |

### FsmBrowseListResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `List` | `List<FsmItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:194` |
| `TotalCount` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:196` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:198` |
| `PageSize` | `int` | `50` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:200` |
| `HasMore` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:202` |
| `WarnMany` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:205` |
| `Mode` | `string` | `"default"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:207` |
| `ResultTitle` | `string` | `"FSM最近的更新"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:209` |
| `ResultLimit` | `int` | `100` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:211` |

### FsmItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:217` |
| `FsmNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:219` |
| `Subject` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:221` |
| `Model` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:223` |
| `Category` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:225` |
| `Location` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:228` |
| `IssueDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:230` |
| `Partsnum` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:232` |

### FsmServiceResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Success` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:238` |
| `ResultType` | `string` | `"success"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:240` |
| `Message` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:242` |
| `Data` | `FsmBrowseListResult?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:244` |
| `Options` | `FsmSearchOptionsResult?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:246` |

### ReportBrowseListRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:275` |
| `Mode` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:278` |
| `Filters` | `ReportBrowseFilters?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:280` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:282` |
| `PageSize` | `int` | `50` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:284` |

### ReportBrowseFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Keyword` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:291` |
| `RefNo` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:293` |
| `RequesterBy` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:295` |
| `CustomerName` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:297` |
| `Bu` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:299` |
| `Model` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:301` |
| `Big` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:304` |
| `Small` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:307` |
| `Subject` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:310` |
| `DateFrom` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:313` |
| `DateTo` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:316` |

### ReportSearchOptionsRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:322` |

### ReportSearchOptionsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Bus` | `List<string>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:328` |
| `Bigs` | `List<string>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:330` |
| `Smalls` | `List<string>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:332` |
| `Models` | `List<string>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:334` |
| `RequesterBys` | `List<string>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:336` |

### ReportBrowseListResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `List` | `List<ReportListItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:342` |
| `TotalCount` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:344` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:346` |
| `PageSize` | `int` | `50` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:348` |
| `HasMore` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:350` |
| `WarnMany` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:352` |
| `Mode` | `string` | `"default"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:354` |
| `ResultTitle` | `string` | `"报告最近更新"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:356` |
| `ResultLimit` | `int` | `100` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:358` |

### ReportListItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:364` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:366` |
| `RequesterBy` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:368` |
| `Date` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:370` |
| `CusName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:372` |
| `Bu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:374` |
| `Model` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:376` |
| `Description` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:379` |
| `Usabstract` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:381` |
| `Detail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:383` |

### ReportDetailRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:389` |
| `RefNo` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:391` |

### ReportDetailResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:397` |
| `Usabstract` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:399` |
| `Detail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:401` |
| `ModelStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:403` |
| `ModelStatusText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:406` |
| `Description` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:408` |
| `Solution` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:410` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:412` |
| `Attachments` | `List<ReportAttachmentItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:414` |

### ReportAttachmentItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:420` |
| `FileName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:422` |
| `FileType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:424` |
| `Location` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:426` |

### ReportAttachReadRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:432` |
| `ArticleId` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:435` |
| `RefNo` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:437` |

### ReportServiceResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Success` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:443` |
| `ResultType` | `string` | `"success"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:445` |
| `Message` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:447` |
| `Data` | `ReportBrowseListResult?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:449` |
| `Options` | `ReportSearchOptionsResult?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:451` |
| `Detail` | `ReportDetailResult?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:453` |

### Mx16BrowseListRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:499` |
| `Category` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:502` |
| `Filters` | `Mx16BrowseFilters?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:504` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:506` |
| `PageSize` | `int` | `50` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:508` |

### Mx16BrowseFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Severity` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:515` |
| `Catalog` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:516` |
| `ErrorCode` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:517` |
| `Define` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:518` |
| `Cause` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:519` |
| `Measure` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:520` |
| `Action` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:523` |
| `Number` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:524` |
| `Successor` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:525` |
| `NDescription` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:526` |
| `SDescription` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:527` |
| `Comments` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:528` |
| `PartDescription` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:531` |
| `Critical` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:532` |
| `Sbom` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:533` |
| `Espf` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:534` |
| `PhysicalViewMainBlock` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:535` |
| `IcgLhgCombination` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:536` |
| `BuApprovalRequired` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:537` |
| `Keywords` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:538` |

### Mx16SearchOptionsRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:544` |

### Mx16SearchOptionsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Severities` | `List<string>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:550` |
| `Catalogs` | `List<string>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:551` |
| `Actions` | `List<string>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:552` |
| `PhysicalViewMainBlocks` | `List<string>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:553` |
| `IcgLhgCombinations` | `List<string>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:554` |
| `BuApprovalRequireds` | `List<string>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:555` |

### Mx16BrowseListResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `List` | `List<Mx16Item>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:561` |
| `TotalCount` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:562` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:563` |
| `PageSize` | `int` | `50` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:564` |
| `HasMore` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:565` |
| `WarnMany` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:567` |
| `Category` | `string` | `"error"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:568` |
| `ResultTitle` | `string` | `"查询结果"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:569` |
| `ResultLimit` | `int` | `50` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:570` |

### Mx16Item

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:576` |
| `Category` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:577` |
| `ErrorCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:580` |
| `Catalog` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:581` |
| `Severity` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:582` |
| `DefineEng` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:583` |
| `DefineChn` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:584` |
| `CauseEng` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:585` |
| `CauseChn` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:586` |
| `MeasureEng` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:587` |
| `MeasureChn` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:588` |
| `Number` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:591` |
| `Description` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:592` |
| `Slissd` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:593` |
| `Action` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:594` |
| `Successor` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:595` |
| `Description1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:596` |
| `Comments` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:597` |
| `PartDescription` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:600` |
| `Critical` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:601` |
| `Sbom` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:602` |
| `Espf` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:603` |
| `PhysicalViewMainBlock` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:604` |
| `PhysicalViewSubBlock` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:605` |
| `TechnicalData` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:606` |
| `IcgLhgCombination` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:607` |
| `PredecessorMaterial` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:608` |
| `DispositionOfPredecessor` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:609` |
| `QtyPerSystem` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:610` |
| `BuApprovalRequired` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:611` |

### Mx16ServiceResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Success` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:617` |
| `ResultType` | `string` | `"success"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:618` |
| `Message` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:619` |
| `Data` | `Mx16BrowseListResult?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:620` |
| `Options` | `Mx16SearchOptionsResult?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:621` |

### AccessCTBrowseListRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:652` |
| `Category` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:655` |
| `Filters` | `AccessCTBrowseFilters?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:657` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:659` |
| `PageSize` | `int` | `50` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:661` |

### AccessCTBrowseFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ErrorCode` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:668` |
| `Keywords` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:671` |
| `SubBlock` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:674` |
| `Number` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:677` |
| `Description` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:678` |
| `TechnicalData` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:679` |

### AccessCTSearchOptionsRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:685` |

### AccessCTSearchOptionsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SubBlocks` | `List<string>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:691` |

### AccessCTBrowseListResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `List` | `List<AccessCTItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:697` |
| `TotalCount` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:698` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:699` |
| `PageSize` | `int` | `50` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:700` |
| `HasMore` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:701` |
| `WarnMany` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:703` |
| `Category` | `string` | `"error"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:704` |
| `ResultTitle` | `string` | `"查询结果"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:705` |
| `ResultLimit` | `int` | `50` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:706` |

### AccessCTItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:712` |
| `Category` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:713` |
| `Code` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:716` |
| `Description` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:717` |
| `Cause` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:718` |
| `Maintenance` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:719` |
| `SubBlock` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:722` |
| `PartNumber` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:723` |
| `TechnicalData` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:724` |

### AccessCTServiceResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Success` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:730` |
| `ResultType` | `string` | `"success"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:731` |
| `Message` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:732` |
| `Data` | `AccessCTBrowseListResult?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:733` |
| `Options` | `AccessCTSearchOptionsResult?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:734` |

### UsedLogSaveRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:765` |
| `Page` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:768` |
| `Platform` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:770` |
| `Width` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:771` |
| `Height` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:772` |
| `Mobile` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:773` |
| `Phone` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:774` |
| `Os` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:775` |
| `Tablet` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:776` |

### UsedLogServiceResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Success` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:782` |
| `ResultType` | `string` | `"success"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:783` |
| `Message` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:784` |

### HologicErrorBrowseListRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:806` |
| `Filters` | `HologicErrorBrowseFilters?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:808` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:810` |
| `PageSize` | `int` | `50` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:812` |

### HologicErrorBrowseFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Keyword` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:819` |
| `Group` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:822` |
| `String` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:825` |
| `Lookup` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:828` |

### HologicErrorSearchOptionsRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:834` |

### HologicErrorSearchOptionsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Groups` | `List<string>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:840` |
| `Strings` | `List<string>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:841` |
| `Lookups` | `List<string>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:842` |

### HologicErrorBrowseListResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `List` | `List<HologicErrorItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:848` |
| `TotalCount` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:849` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:850` |
| `PageSize` | `int` | `50` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:851` |
| `HasMore` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:852` |
| `WarnMany` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:854` |
| `ResultTitle` | `string` | `"查询结果"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:855` |
| `ResultLimit` | `int` | `50` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:856` |

### HologicErrorItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:862` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:863` |
| `StrGroup` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:864` |
| `Code` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:865` |
| `AbortsExposure` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:866` |
| `PreventsExposure` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:867` |
| `InternalClearable` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:868` |
| `ExternalClearable` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:869` |
| `Resend` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:870` |
| `Service` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:871` |
| `DisplaytoUser` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:872` |
| `Fault` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:873` |
| `DisplayString` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:874` |
| `Description` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:875` |
| `RecommendedAction` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:876` |
| `Lookup` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:877` |
| `String` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:878` |
| `Sn` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:879` |

### HologicErrorServiceResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Success` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:885` |
| `ResultType` | `string` | `"success"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:886` |
| `Message` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:887` |
| `Data` | `HologicErrorBrowseListResult?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:888` |
| `Options` | `HologicErrorSearchOptionsResult?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:889` |

## FinanceManagementContracts.cs

### FinanceManagementSessionRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:7` |

### ChargesBrowseRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Mode` | `string` | `"default"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:12` |
| `Filters` | `ChargesBrowseFilters` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:13` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:14` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:15` |

### ChargesSearchOptionsRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:20` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:21` |

### ChargesDetailRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:26` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:27` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:28` |

### ChargesEditOptionsRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:33` |
| `CustomerId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:34` |
| `RelationType` | `string` | `"HT"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:35` |

### ChargesSaveRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:40` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:41` |
| `PartSource` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:42` |
| `PersonInCharge` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:43` |
| `Xiangmu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:44` |
| `XiangmuCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:45` |
| `FeeStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:46` |
| `SWO` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:47` |
| `Note` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:48` |
| `PartsFee` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:49` |
| `ManHourFee` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:50` |
| `TravelFee` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:51` |
| `OtherFee` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:52` |
| `PartsLoaded` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:53` |
| `Parts` | `IReadOnlyList<ChargesPartSaveItem>` | `Array.Empty<ChargesPartSaveItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:54` |

### ChargesPartSaveItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:59` |
| `PartsName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:60` |
| `PartsNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:61` |
| `PartsSN` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:62` |
| `Amount` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:63` |
| `AmountText` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:65` |
| `Price` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:66` |

### ChargesAddOptionsRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Kind` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:72` |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:73` |
| `CustomerId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:74` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:75` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:76` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:77` |
| `PageSize` | `int` | `50` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:78` |

### ChargesAddCustomerItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `CustomerId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:83` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:84` |
| `Code` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:85` |
| `AccountIF` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:86` |

### ChargesAddModelItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:91` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:92` |

### ChargesAddRefNoItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:97` |
| `RequestDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:98` |

### ChargesAddOptionsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `WorkerOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:103` |
| `Customers` | `IReadOnlyList<ChargesAddCustomerItem>` | `Array.Empty<ChargesAddCustomerItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:104` |
| `Models` | `IReadOnlyList<ChargesAddModelItem>` | `Array.Empty<ChargesAddModelItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:105` |
| `RefNos` | `IReadOnlyList<ChargesAddRefNoItem>` | `Array.Empty<ChargesAddRefNoItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:106` |
| `XiangmuCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:107` |
| `XiangmuName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:108` |
| `SfdNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:109` |
| `RefNoExists` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:110` |
| `TotalCount` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:112` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:113` |
| `PageSize` | `int` | `50` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:114` |
| `HasMore` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:115` |

### ChargesCreateRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:120` |
| `PersonInCharge` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:121` |
| `Xiangmu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:122` |
| `XiangmuCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:123` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:124` |
| `Note` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:125` |
| `ManHourFee` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:126` |
| `TravelFee` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:127` |
| `OtherFee` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:128` |
| `Parts` | `IReadOnlyList<ChargesPartSaveItem>` | `Array.Empty<ChargesPartSaveItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:129` |

### ChargesRelationSaveRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SourceId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:134` |
| `SourceNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:135` |
| `Relations` | `IReadOnlyList<ChargesRelationItem>` | `Array.Empty<ChargesRelationItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:136` |

### ChargesBrowseFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:141` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:142` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:143` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:144` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:145` |
| `Worker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:146` |
| `DateFrom` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:147` |
| `DateTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:148` |
| `AreaConfirm` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:149` |
| `FinanceConfirm` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:150` |
| `Project` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:151` |
| `CostStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:152` |
| `ReceiptStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:153` |
| `IncomeStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:154` |

### ChargesBrowseScope

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Login` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:159` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:160` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:161` |
| `Authority` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:162` |
| `HasGlobalSearch` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:163` |
| `HasAreaSearch` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:164` |

### ReceiptBrowseRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Mode` | `string` | `"default"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:169` |
| `Filters` | `ReceiptBrowseFilters` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:170` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:171` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:172` |

### ReceiptDetailRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:181` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:182` |

### ReceiptBrowseFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PaymentStatuses` | `IReadOnlyList<string>?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:188` |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:189` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:190` |
| `Danwei` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:191` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:192` |
| `ReceiptNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:193` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:194` |
| `Neirong` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:195` |
| `Project` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:196` |
| `DateFrom` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:197` |
| `DateTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:198` |
| `Worker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:199` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:200` |

### ReceiptBrowseItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:205` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:206` |
| `FpDanwei` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:207` |
| `FpNeirong` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:208` |
| `FpKehu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:209` |
| `FpKehu1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:210` |
| `FpDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:211` |
| `FpDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:212` |
| `FpWorker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:213` |
| `FpKaipiaoDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:214` |
| `FpKaipiaoDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:215` |
| `FpNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:216` |
| `FpNo1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:217` |
| `FpMemo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:218` |
| `FpMemo1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:219` |
| `Summary` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:220` |
| `Summary1` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:221` |
| `IncomeAmount` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:222` |
| `IncomeAmount1` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:223` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:224` |
| `FpXiangmu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:225` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:226` |

### ReceiptSearchOptionsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `AreaOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:231` |
| `DanweiOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:232` |
| `NeirongOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:233` |
| `ProjectOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:234` |
| `WorkerOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:235` |
| `StatusOptions` | `IReadOnlyList<ReceiptStatusOption>` | `Array.Empty<ReceiptStatusOption>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:236` |

### ReceiptStatusOption

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Value` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:241` |
| `Label` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:242` |

### ReceiptBrowseStats

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `UnpaidCount` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:251` |
| `PartCount` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:252` |
| `ClearCount` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:253` |
| `UnpaidSummary` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:254` |
| `UnpaidIncome` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:255` |
| `PartSummary` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:256` |
| `PartIncome` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:257` |
| `ClearSummary` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:258` |
| `ClearIncome` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:259` |

### IncomeBrowseRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Mode` | `string` | `"default"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:264` |
| `Filters` | `IncomeBrowseFilters` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:265` |
| `VisibleStatuses` | `IReadOnlyList<string>?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:267` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:268` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:269` |

### IncomeDetailRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:278` |

### IncomeClaimCustomerRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:283` |
| `ClaimType` | `string` | `"FP"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:284` |

### IncomeClaimRefNoRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `CustomerId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:289` |
| `ClaimType` | `string` | `"FP"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:290` |

### IncomeClaimReceiptRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:295` |
| `ClaimType` | `string` | `"FP"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:296` |

### IncomeClaimSaveRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `IncomeId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:301` |
| `CustomerId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:302` |
| `ClaimRefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:303` |
| `ClaimReceipt` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:304` |
| `ClaimAmount` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:305` |
| `ClaimAmountSpare` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:306` |
| `ClaimRemarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:307` |
| `AmountAttribute` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:308` |
| `ClaimType` | `string` | `"FP"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:309` |

### IncomeBrowseFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:314` |
| `ReceiptCompany` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:315` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:316` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:317` |
| `Abstract` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:318` |
| `DateFrom` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:319` |
| `DateTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:320` |

### IncomeBrowseItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `IncomeId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:325` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:326` |
| `Abstract` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:327` |
| `BankStatementId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:328` |
| `TransactionType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:329` |
| `TransactionDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:330` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:331` |
| `Remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:332` |
| `AmountReceived1` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:333` |
| `ClaimAmountTatol1` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:334` |
| `ClaimAmountSpare1` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:335` |
| `RecoderDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:336` |
| `AttachFile` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:337` |
| `ReceiptAccount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:338` |
| `ReceiptCompany` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:339` |

### IncomeSearchOptionsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ReceiptCompanyOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:344` |
| `StatusOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:345` |

### IncomeBrowseStats

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Unclaimed` | `IncomeBrowseStatusStats` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:351` |
| `Part` | `IncomeBrowseStatusStats` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:352` |
| `All` | `IncomeBrowseStatusStats` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:353` |

### IncomeBrowseStatusStats

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Count` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:358` |
| `AmountReceived` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:359` |
| `ClaimAmountTatol` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:360` |
| `ClaimAmountSpare` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:361` |

### ClaimBrowseRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Mode` | `string` | `"default"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:366` |
| `Filters` | `ClaimBrowseFilters` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:367` |
| `VisibleStatuses` | `IReadOnlyList<string>?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:369` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:370` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:371` |

### ClaimDetailRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:380` |

### ClaimBrowseFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:385` |
| `ClaimRefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:386` |
| `ReceiptCompany` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:387` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:388` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:389` |
| `AbstractText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:390` |
| `Worker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:391` |
| `DateFrom` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:392` |
| `DateTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:393` |

### ClaimBrowseItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ClaimId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:398` |
| `IncomeId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:399` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:400` |
| `ClaimCustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:401` |
| `ReceiptCompany` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:402` |
| `AbstractText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:403` |
| `TransactionDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:404` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:405` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:406` |
| `Remarks1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:407` |
| `AmountReceived1` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:408` |
| `ClaimAmount1` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:409` |
| `ClaimAmountSpare1` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:410` |
| `RecoderDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:411` |
| `Recoder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:412` |
| `ClaimType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:413` |
| `ReceiptId1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:414` |
| `AmountAttribute` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:415` |
| `TQCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:416` |
| `XMCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:417` |
| `RefId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:418` |
| `RefType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:419` |
| `CustomerId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:420` |
| `FpNo1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:421` |

### ClaimSearchOptionsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ReceiptCompanyOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:426` |
| `WorkerOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:428` |
| `WorkerOptionLabels` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:429` |
| `StatusOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:430` |
| `DefaultFilters` | `ClaimBrowseFilters` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:431` |

### ClaimStatusCounts

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Unclaimed` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:437` |
| `Part` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:438` |
| `All` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:439` |

### PurchaseBrowseRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Mode` | `string` | `"default"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:444` |
| `Filters` | `PurchaseBrowseFilters` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:445` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:446` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:447` |

### PurchaseDetailRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PAID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:456` |

### PaymentBrowseRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Mode` | `string` | `"default"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:461` |
| `Filters` | `PaymentBrowseFilters` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:462` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:463` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:464` |

### PaymentDetailRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:473` |
| `PaymentId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:474` |

### EInvoiceBrowseRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Mode` | `string` | `"default"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:479` |
| `Filters` | `EInvoiceBrowseFilters` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:480` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:481` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:482` |

### EInvoiceDetailRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:491` |

### EInvoiceSaveRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:498` |
| `InvoiceNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:499` |
| `InvoiceCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:500` |
| `InvoiceType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:501` |
| `InvoiceAmount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:502` |
| `InvoiceDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:503` |
| `Prints` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:504` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:506` |
| `StatusOld` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:508` |
| `FilePath` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:509` |
| `Purchaser` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:510` |
| `RRemarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:511` |
| `Remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:512` |
| `Source` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:513` |

### EInvoiceCheckNoRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `InvoiceNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:519` |
| `ExcludeId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:520` |

### EInvoiceAttachmentRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:525` |
| `OriginalFileName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:526` |
| `File` | `IFormFile?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:527` |

### EInvoiceAttachmentResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `FilePath` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:533` |
| `FileType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:534` |
| `FileName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:535` |
| `Recognition` | `EInvoiceRecognition?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:536` |
| `RecognitionMessage` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:537` |

### EInvoiceRecognition

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `InvoiceNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:542` |
| `InvoiceCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:543` |
| `InvoiceType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:544` |
| `InvoiceAmount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:545` |
| `InvoiceDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:546` |

### PurchaseBrowseFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:551` |
| `Department` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:552` |
| `PAID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:553` |
| `Cargo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:554` |
| `ApplyType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:555` |
| `ApplyWay` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:556` |
| `DateFrom` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:557` |
| `DateTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:558` |
| `Worker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:559` |
| `Adult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:560` |

### PaymentBrowseFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:565` |
| `Department` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:566` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:567` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:568` |
| `Worker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:569` |
| `AuditStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:570` |
| `DateFrom` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:571` |
| `DateTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:572` |
| `PaymentDateFrom` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:573` |
| `PaymentDateTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:574` |
| `PaymentStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:575` |
| `PaymentCo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:576` |

### EInvoiceBrowseFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:581` |
| `InvoiceNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:582` |
| `InvoiceCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:583` |
| `InvoiceType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:584` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:585` |
| `DateFrom` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:586` |
| `DateTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:587` |

### PurchaseBrowseItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PAID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:592` |
| `Department` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:593` |
| `Applyer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:594` |
| `ApplyDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:595` |
| `ApplyType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:596` |
| `ApplyWay` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:597` |
| `ApplyStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:598` |
| `Recorder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:599` |
| `ApplyReason1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:600` |
| `ApplyArriveDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:601` |
| `RecordDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:602` |
| `ApplyNote1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:603` |

### PaymentBrowseItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PaymentId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:608` |
| `Customer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:609` |
| `PurchaseType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:610` |
| `PaymentType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:611` |
| `RefNoId` | `string` | `string.Empty` | `RefNo_ID` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:613` |
| `PAID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:614` |
| `RefNoID` | `string` | `string.Empty` | `RefNoID` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:616` |
| `PaymentBank` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:617` |
| `PaymentAccount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:618` |
| `PaymentWorker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:619` |
| `PaymentDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:620` |
| `PaymentCo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:621` |
| `AcceptName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:622` |
| `AcceptAccount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:623` |
| `AcceptBank` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:624` |
| `ReceiptInfo1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:625` |
| `Remarks1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:626` |
| `ApplyAmount1` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:628` |
| `PaymentAmount1` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:629` |
| `RecoderDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:630` |
| `Deadline1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:631` |
| `AdultDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:632` |
| `AdultWorker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:633` |
| `AdultResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:634` |
| `AdultAdvice1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:635` |
| `Recoder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:636` |
| `FKArea` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:637` |
| `PaymentStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:638` |

### EInvoiceBrowseItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:643` |
| `InvoiceType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:644` |
| `InvoiceNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:645` |
| `InvoiceCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:646` |
| `InvoiceAmount` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:647` |
| `InvoiceDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:648` |
| `InvoiceOwner` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:649` |
| `Prints` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:650` |
| `RId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:651` |
| `RStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:652` |
| `RRemarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:653` |
| `FilePath` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:654` |
| `FileName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:655` |
| `Remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:656` |
| `Recoder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:657` |
| `RecodDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:658` |
| `Purchaser` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:659` |

### PurchaseSearchOptionsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `DepartmentOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:664` |
| `TypeOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:665` |
| `WayOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:666` |
| `WorkerOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:667` |
| `AdultOptions` | `IReadOnlyList<PurchaseStatusOption>` | `Array.Empty<PurchaseStatusOption>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:668` |

### PaymentSearchOptionsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `DepartmentOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:673` |
| `WorkerOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:674` |
| `WorkerOptionLabels` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:675` |
| `AuditStatusOptions` | `IReadOnlyList<PaymentStatusOption>` | `Array.Empty<PaymentStatusOption>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:676` |
| `PaymentStatusOptions` | `IReadOnlyList<PaymentStatusOption>` | `Array.Empty<PaymentStatusOption>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:677` |
| `PaymentCoOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:678` |

### EInvoiceSearchOptionsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `InvoiceTypeOptions` | `IReadOnlyList<EInvoiceOption>` | `Array.Empty<EInvoiceOption>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:689` |
| `StatusOptions` | `IReadOnlyList<EInvoiceOption>` | `Array.Empty<EInvoiceOption>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:690` |

### PurchaseStatusOption

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Value` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:695` |
| `Label` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:696` |

### PaymentStatusOption

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Value` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:701` |
| `Label` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:702` |

### EInvoiceOption

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Value` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:707` |
| `Label` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:708` |

### PurchaseDetailResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Detail` | `PurchaseBrowseItem` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:713` |
| `CargoItems` | `IReadOnlyList<PurchaseCargoItem>` | `Array.Empty<PurchaseCargoItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:714` |
| `HistoryItems` | `IReadOnlyList<PurchaseAuditHistoryItem>` | `Array.Empty<PurchaseAuditHistoryItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:715` |

### PurchaseCargoItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:720` |
| `CargoName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:721` |
| `CargoSpeci` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:722` |
| `Unit` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:723` |
| `Price` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:724` |
| `Amount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:725` |

### PurchaseAuditHistoryItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:730` |
| `AuditSequence` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:731` |
| `AuditStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:732` |
| `AuditResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:733` |
| `AuditAdvice` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:734` |
| `Auditor` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:735` |
| `AuditDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:736` |

### IncomeClaimCustomerItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `CustomerId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:741` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:742` |

### IncomeClaimRefItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:747` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:748` |
| `StarDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:749` |
| `Tatol` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:750` |
| `MissingFeeItems` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:751` |

### ChargesBrowseItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:756` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:757` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:758` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:759` |
| `Recorder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:760` |
| `RecorderDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:761` |
| `ManagerConfirmDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:762` |
| `FinanceConfirmDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:763` |
| `Note` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:764` |
| `FeeSum` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:765` |
| `ManagerAdvice` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:766` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:767` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:768` |
| `BU` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:769` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:770` |

### ChargesSearchOptionsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `AreaOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:775` |
| `ProducerOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:776` |
| `WorkerOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:777` |
| `ProjectOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:778` |
| `ConfirmOptions` | `IReadOnlyList<ChargesStatusOption>` | `Array.Empty<ChargesStatusOption>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:779` |
| `CostOptions` | `IReadOnlyList<ChargesStatusOption>` | `Array.Empty<ChargesStatusOption>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:780` |
| `ReceiptOptions` | `IReadOnlyList<ChargesStatusOption>` | `Array.Empty<ChargesStatusOption>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:781` |
| `IncomeOptions` | `IReadOnlyList<ChargesStatusOption>` | `Array.Empty<ChargesStatusOption>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:782` |

### ChargesStatusOption

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Value` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:787` |
| `Label` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:788` |

### ChargesDetailResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Detail` | `ChargesDetailItem` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:793` |
| `Parts` | `IReadOnlyList<ChargesPartItem>` | `Array.Empty<ChargesPartItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:794` |
| `ChargesHistory` | `IReadOnlyList<ChargesHistoryItem>` | `Array.Empty<ChargesHistoryItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:795` |
| `ReceiptHistory` | `IReadOnlyList<ChargesReceiptItem>` | `Array.Empty<ChargesReceiptItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:796` |
| `Attachments` | `IReadOnlyList<ChargesAttachmentItem>` | `Array.Empty<ChargesAttachmentItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:797` |
| `Relations` | `IReadOnlyList<ChargesRelationItem>` | `Array.Empty<ChargesRelationItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:798` |
| `CurrentUserName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:799` |
| `CurrentAuthority` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:800` |
| `PartSource` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:801` |
| `PartNotWrittenOffCount` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:802` |
| `CanEdit` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:803` |
| `CanInvoice` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:804` |
| `CanRelate` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:805` |
| `PartsLoaded` | `bool` | `true` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:806` |
| `SectionErrors` | `IReadOnlyList<ChargesSectionError>` | `Array.Empty<ChargesSectionError>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:807` |

### ChargesSectionError

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Key` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:812` |
| `Message` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:813` |

### ChargesDetailItem

基类/形式：`: ChargesBrowseItem`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PersonInChargeSales` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:818` |
| `Xiangmu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:819` |
| `XiangmuCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:820` |
| `PersonInCharge` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:821` |
| `Daokuan` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:822` |
| `Fpsum` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:823` |
| `ManHourFee` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:824` |
| `TravelFee` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:825` |
| `OtherFee` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:826` |
| `ManagerConfirm` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:827` |
| `FinanceConfirm` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:828` |
| `UpdateDetail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:829` |
| `FeeStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:830` |
| `SWO` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:831` |
| `ContractType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:832` |
| `PartsFee` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:833` |
| `RelationType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:834` |
| `RelationID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:835` |
| `RelationNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:836` |

### ChargesPartItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:841` |
| `PartsName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:842` |
| `PartsNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:843` |
| `PartsSN` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:844` |
| `Amount` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:845` |
| `Price` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:846` |
| `Source` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:847` |
| `NotWrittenOffCount` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:848` |

### ChargesHistoryItem

基类/形式：`: ChargesBrowseItem`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Fpsum` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:853` |
| `Daokuan` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:854` |

### ChargesReceiptItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:859` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:860` |
| `FpDanwei` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:861` |
| `FpNeirong` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:862` |
| `FpDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:863` |
| `FpWorker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:864` |
| `FpKaipiaoDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:865` |
| `FpNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:866` |
| `FpMemo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:867` |
| `Summary` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:868` |
| `IncomeAmount` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:869` |

### ChargesAttachmentItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:874` |
| `FileName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:875` |
| `Location` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:876` |

### ChargesRelationItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RelationType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:881` |
| `RelationID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:882` |
| `RelationNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:883` |

### ChargesEditOptionsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `WorkerOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:888` |
| `RelationCustomers` | `IReadOnlyList<ChargesRelationCustomerItem>` | `Array.Empty<ChargesRelationCustomerItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:889` |
| `RelationRefs` | `IReadOnlyList<ChargesRelationRefItem>` | `Array.Empty<ChargesRelationRefItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:890` |

### ChargesRelationCustomerItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `CustomerId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:895` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:896` |

### ChargesRelationRefItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:901` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:902` |
| `RelationType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:903` |

### FinanceBrowseScope

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Login` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:908` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:909` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:910` |
| `MyArea` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:912` |
| `Authority` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:913` |
| `HasGlobalSearch` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:914` |
| `HasAreaSearch` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:915` |

### ContractBrowseRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Mode` | `string` | `"default"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:920` |
| `Filters` | `ContractBrowseFilters` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:921` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:922` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:923` |

### ContractDetailRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:932` |
| `ContractId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:933` |

### ContractSaveRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:938` |
| `ContractId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:939` |
| `ContractID1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:940` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:941` |
| `ContractAmount1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:942` |
| `Maintenance1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:943` |
| `SpecialItem1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:944` |
| `ModelStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:945` |
| `SignWorker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:946` |
| `SignDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:947` |
| `BeginDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:948` |
| `EndDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:949` |
| `Uptime` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:950` |
| `PMS` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:951` |
| `PartsDiscount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:952` |
| `Memo1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:953` |

### ContractBrowseFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:958` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:959` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:960` |
| `ContractId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:961` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:962` |
| `Class` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:963` |
| `Company` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:964` |
| `Worker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:965` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:966` |
| `Adult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:967` |
| `SignDateFrom` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:968` |
| `SignDateTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:969` |
| `EndDateFrom` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:970` |
| `EndDateTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:971` |

### ContractBrowseItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:976` |
| `ContractId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:977` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:978` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:979` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:980` |
| `Class` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:981` |
| `Type` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:982` |
| `PersonInChargeSales` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:983` |
| `SignedBy` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:984` |
| `SignDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:985` |
| `BeginDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:986` |
| `EndDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:987` |
| `Memo1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:988` |
| `Company` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:989` |
| `Adult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:990` |
| `Maintenance1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:991` |
| `SpecialItem1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:992` |
| `ContractAmount1` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:994` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:995` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:996` |
| `BU` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:997` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:998` |

### ContractSearchOptionsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `AreaOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1003` |
| `ProducerOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1004` |
| `ClassOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1005` |
| `CompanyOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1006` |
| `WorkerOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1007` |
| `StatusOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1008` |
| `AdultOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1009` |
| `DefaultFilters` | `ContractBrowseFilters` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1010` |

### ContractDetailResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Header` | `ContractDetailHeader` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1015` |
| `CanEdit` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1016` |
| `CanRelate` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1017` |
| `CanReceipt` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1018` |
| `CanPayment` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1019` |
| `ActionBlockReason` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1020` |
| `AuditSummary` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1021` |
| `SectionErrors` | `IReadOnlyList<ContractSectionError>` | `Array.Empty<ContractSectionError>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1022` |
| `Relations` | `IReadOnlyList<ContractRelationItem>` | `Array.Empty<ContractRelationItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1023` |
| `PaymentPlans` | `IReadOnlyList<ContractPayPlanItem>` | `Array.Empty<ContractPayPlanItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1024` |
| `AuditItems` | `IReadOnlyList<ContractAuditItem>` | `Array.Empty<ContractAuditItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1025` |
| `ReceiptItems` | `IReadOnlyList<ContractReceiptItem>` | `Array.Empty<ContractReceiptItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1026` |
| `MaintainItems` | `IReadOnlyList<ContractMaintainItem>` | `Array.Empty<ContractMaintainItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1027` |
| `AttachFiles` | `IReadOnlyList<ContractAttachFileItem>` | `Array.Empty<ContractAttachFileItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1028` |
| `ContractHistory` | `IReadOnlyList<ContractHistoryItem>` | `Array.Empty<ContractHistoryItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1029` |
| `ReceiptHistory` | `IReadOnlyList<ContractReceiptHistoryItem>` | `Array.Empty<ContractReceiptHistoryItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1030` |

### ContractDetailHeader

基类/形式：`: ContractBrowseItem`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ContractID1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1035` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1036` |
| `EndCustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1037` |
| `CustomerAttr` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1038` |
| `XiangmuCode1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1039` |
| `RelationNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1040` |
| `RelationId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1041` |
| `FPID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1042` |
| `SignWorker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1043` |
| `ModelStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1044` |
| `PMS` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1045` |
| `PartsDiscount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1046` |
| `ContractNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1047` |
| `Uptime` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1048` |
| `Verify` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1049` |

### ContractPayPlanItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1054` |
| `PayDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1055` |
| `PayAmount1` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1056` |

### ContractAuditItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1061` |
| `CanAudit` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1062` |
| `Sequence` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1063` |
| `AuditTime` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1064` |
| `Result` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1065` |
| `Advice` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1066` |
| `Auditor` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1067` |

### ContractReceiptItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1072` |
| `FpNo1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1073` |
| `FpDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1074` |
| `FpWorker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1075` |
| `FpDanwei` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1076` |
| `FpNeirong` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1077` |
| `FpXiangmu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1078` |
| `IncomeAmount1` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1079` |
| `Summary1` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1080` |
| `Weikuan1` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1081` |
| `FpKaipiaoDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1082` |

### ContractMaintainItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1087` |
| `Engineer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1088` |
| `ReceiveDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1089` |
| `RequestDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1090` |
| `TechnicalCloseTime` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1091` |
| `RequesterBy1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1092` |

### ContractAttachFileItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1097` |
| `FileName1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1098` |
| `Location` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1099` |

### ContractHistoryItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1104` |
| `ContractId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1105` |
| `Class` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1106` |
| `Type` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1107` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1108` |
| `PersonInChargeSales` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1109` |
| `SignDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1110` |
| `BeginDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1111` |
| `EndDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1112` |
| `ContractAmount1` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1113` |
| `Maintenance1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1114` |
| `Memo1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1115` |

### ContractReceiptHistoryItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1120` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1121` |
| `FpDanwei` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1122` |
| `FpNeirong` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1123` |
| `FpDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1124` |
| `FpWorker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1125` |
| `FpKaipiaoDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1126` |
| `FpNo1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1127` |
| `FpMemo1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1128` |
| `Summary1` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1129` |
| `IncomeAmount1` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1130` |

## FunnelDetailContracts.cs

### FunnelDetailRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:5` |
| `PipelineId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:6` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:7` |
| `Statuses` | `string[]` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:8` |

### FunnelForm

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ServiceType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:13` |
| `PipelineClass` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:14` |
| `Progress` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:15` |
| `TargetMonth` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:16` |
| `Benefit` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:17` |
| `BiddingProcedure` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:18` |
| `TotalMcWithVat` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:19` |
| `StartDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:20` |
| `EndDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:21` |
| `Needs` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:22` |
| `Scheme` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:23` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:24` |
| `Reason` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:25` |
| `Remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:26` |

### SaveFunnelDetailRequest

基类/形式：`: FunnelForm`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:31` |
| `PipelineId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:32` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:33` |

### FunnelDetailItem

基类/形式：`: FunnelForm`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PipelineId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:38` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:39` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:40` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:41` |
| `Type` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:42` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:43` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:44` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:45` |
| `City` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:46` |
| `Recoder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:47` |
| `RecoderDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:48` |
| `PersonInCharge` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:49` |
| `PersonInChargeSales` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:50` |
| `PersonInChargeSales08` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:51` |

### FunnelHistoryItem

基类/形式：`: FunnelForm`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PipelineId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:56` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:57` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:58` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:59` |
| `Type` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:60` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:61` |
| `Recoder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:62` |
| `RecoderDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FunnelDetailContracts.cs:63` |

## HomeAnnouncementContracts.cs

### AnnouncementListRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:8` |
| `Filters` | `AnnouncementListFilters?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:10` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:12` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:14` |

### AnnouncementListFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Keyword` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:19` |
| `Type` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:21` |
| `ReadStatus` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:24` |
| `Title` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:26` |
| `Contents` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:28` |
| `RecipientLogin` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:30` |
| `DateFrom` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:32` |
| `DateTo` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:34` |

### AnnouncementListResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `List` | `List<AnnouncementListItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:39` |
| `TotalCount` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:41` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:43` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:45` |
| `HasMore` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:47` |
| `WarnMany` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:49` |
| `CanPublish` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:51` |

### AnnouncementListItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:56` |
| `Title` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:58` |
| `Contents` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:60` |
| `Type` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:62` |
| `NoticeType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:64` |
| `SenderLogin` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:66` |
| `SenderName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:68` |
| `CreatedAtText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:70` |
| `IsRead` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:72` |
| `ReadTimeText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:74` |
| `RecipientCount` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:76` |
| `ReadCount` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:78` |

### AnnouncementOptionsRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:83` |

### AnnouncementOptionsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `CanPublish` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:88` |
| `Types` | `List<string>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:90` |
| `NoticeTypes` | `List<AnnouncementNoticeOption>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:92` |
| `WorkerGroups` | `List<AnnouncementWorkerGroup>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:94` |

### AnnouncementNoticeOption

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Value` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:99` |
| `Label` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:101` |

### AnnouncementWorkerGroup

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Department` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:106` |
| `Workers` | `List<AnnouncementWorkerItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:108` |

### AnnouncementWorkerItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Login` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:113` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:115` |

### AnnouncementDetailRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:120` |
| `Id` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:122` |

### AnnouncementDetailResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Detail` | `AnnouncementDetailItem` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:127` |
| `Recipients` | `List<AnnouncementRecipientItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:129` |
| `Attachments` | `List<AnnouncementAttachmentItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:131` |
| `CanMarkRead` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:133` |

### AnnouncementRecipientItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:142` |
| `Login` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:144` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:146` |
| `IsRead` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:148` |
| `ReadTimeText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:150` |
| `IsCurrentUser` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:152` |

### AnnouncementAttachmentItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:157` |
| `FileName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:159` |
| `FileType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:161` |
| `Location` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:163` |
| `ResourcePath` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:165` |
| `UploadTimeText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:167` |
| `Uploader` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:169` |

### AnnouncementCreateRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:174` |
| `Title` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:176` |
| `Contents` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:178` |
| `Type` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:180` |
| `NoticeType` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:182` |
| `RecipientLogins` | `List<string>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:184` |

### AnnouncementCreateResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:189` |
| `Message` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:191` |

### AnnouncementMarkReadRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:196` |
| `Id` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:198` |

### AnnouncementMarkReadResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:203` |
| `ReadTimeText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:205` |

### AnnouncementUploadAttachmentRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:210` |
| `Id` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:212` |
| `File` | `IFormFile?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:214` |

## HomeDashboardContracts.cs

### PendingArrangementBrowseRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:9` |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:10` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:11` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:12` |
| `Bu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:13` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:14` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:15` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:16` |
| `Projection` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:17` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:18` |
| `StartDateFrom` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:19` |
| `StartDateTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:20` |
| `EndDateFrom` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:21` |
| `EndDateTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:22` |
| `SortBy` | `string` | `"startDate"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:23` |
| `SortDirection` | `string` | `"desc"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:24` |
| `IncludeDispatched` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:25` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:26` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:27` |
| `AreaScope` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:29` |

### PendingArrangementDetailRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:34` |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:35` |
| `AreaScope` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:36` |

### PendingArrangementSearchOptionsRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:41` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:42` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:43` |
| `Bu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:44` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:45` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:46` |
| `Projection` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:47` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:48` |
| `AreaScope` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:49` |

### PendingArrangementCustomerSearchRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:54` |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:55` |

### PendingArrangementCustomerDevicesRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:60` |
| `CustomerId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:61` |

### PendingArrangementCreateRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:66` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:67` |
| `Projection` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:68` |
| `Engineer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:69` |
| `StartDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:70` |
| `EndDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:71` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:72` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:73` |
| `Swo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:74` |
| `SwoDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:75` |

### PendingArrangementSaveRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:80` |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:81` |
| `Action` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:82` |
| `Projection` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:83` |
| `Engineer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:84` |
| `StartDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:85` |
| `EndDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:86` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:87` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:88` |
| `Swo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:89` |
| `SwoDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:90` |
| `RefNoDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:91` |
| `RefNoEngineer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:92` |
| `RefNoEngineerLogin` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:93` |
| `RefNoManhour` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:94` |
| `AreaScope` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:95` |

### PendingArrangementItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:100` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:101` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:102` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:103` |
| `City` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:104` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:105` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:106` |
| `Projection` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:107` |
| `ContractStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:108` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:109` |
| `BU` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:110` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:111` |
| `Engineer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:112` |
| `StartDateText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:113` |
| `EndDateText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:114` |
| `DispatchDateText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:115` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:116` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:117` |
| `Swo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:118` |
| `SwoDateText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:119` |

### PendingArrangementCustomerItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `CustomerId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:124` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:125` |

### PendingArrangementDeviceItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:130` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:131` |

### PendingArrangementWorkerItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Login` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:136` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:137` |
| `Department` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:138` |
| `GroupLabel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:139` |
| `DisplayText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:140` |

### HomeDashboardRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:146` |

### HomeTravelListRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:151` |
| `Category` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:153` |

### HomeOnlineSupportListRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:158` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:160` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:162` |

### HomeNoArrivalDispatchListRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:167` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:169` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:171` |

### HomeNoFinishDispatchListRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:176` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:178` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:180` |

### EngineerDispatchDetailRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:185` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:187` |

### DispatchPartsHistoryRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:192` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:194` |
| `Types` | `List<string>?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:196` |

### EngineerDispatchDetailItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:201` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:203` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:205` |
| `DispatchEngineer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:207` |
| `LoginName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:209` |
| `DispatchDateText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:211` |
| `SolvedDateText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:213` |
| `StartDateText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:215` |
| `EndDateText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:217` |
| `ResultText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:219` |
| `SolvedStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:221` |
| `Description` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:223` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:225` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:227` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:229` |
| `BU` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:231` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:233` |
| `ContractNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:235` |
| `PersonInChargeSales` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:237` |
| `PersonInChargeSales08` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:239` |
| `PersonInChargeSales09` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:241` |
| `RequesterBy` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:243` |
| `CloseDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:245` |
| `WorkHours` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:247` |
| `ServiceType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:249` |
| `SystemStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:251` |
| `SWO` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:253` |

### FinanceProjectOptionItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:258` |
| `Code` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:259` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:260` |

### SaveDispatchFinanceProjectRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:265` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:266` |
| `OriginalCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:267` |
| `SelectedCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:268` |

### SaveDispatchTravelTimeRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `LocationId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:273` |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:274` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:275` |
| `TravelType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:276` |
| `TimeType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:277` |
| `Address` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:278` |
| `Traffic` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:279` |
| `ReceiptCount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:280` |
| `Amount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:281` |
| `LocationDescription` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:282` |

### SaveDispatchArrivalConfirmRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:287` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:288` |
| `Address` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:289` |
| `LocationDescription` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:290` |
| `LocationId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:291` |
| `LinkWorkStart` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:292` |

### SaveDispatchWorkTimeRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:297` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:298` |
| `TimeType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:299` |
| `Address` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:300` |
| `WorkContent` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:301` |
| `LocationDescription` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:302` |
| `LocationId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:303` |

### SaveDispatchExposureCountRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:308` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:309` |
| `ExposureCount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:310` |
| `Note` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:311` |

### SaveDispatchTechCloseRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:316` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:317` |
| `SolvedStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:318` |
| `ContactName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:319` |
| `ContactPost` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:320` |
| `ContactPhone` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:321` |
| `InstalledStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:322` |
| `AcceptanceStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:323` |
| `AcceptanceTime` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:324` |
| `ReasonType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:325` |
| `ReasonDetail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:326` |
| `LocationDescription` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:327` |
| `LocationId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:328` |

### SaveDispatchFeeSubmitRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ChargeId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:333` |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:334` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:335` |
| `IsCharge` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:336` |
| `PartsFee` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:337` |
| `WorkFee` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:338` |
| `TravelFee` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:339` |
| `OtherFee` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:340` |
| `PersonInCharge` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:341` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:342` |
| `NoChargeReason` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:343` |
| `FinanceProjectCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:344` |
| `FinanceProjectName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:345` |
| `PartPrices` | `List<DispatchFeePartPriceItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:347` |

### DispatchFeePartPriceItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:352` |
| `Amount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:353` |

### DispatchPartsWorkflowOptionsRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:358` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:359` |
| `ActionType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:360` |

### DispatchPartsWorkflowDetailRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:365` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:366` |
| `ActionType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:367` |
| `DeliveryNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:368` |

### DispatchPartsWorkflowSaveRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:373` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:374` |
| `ActionType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:375` |
| `DeliveryNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:376` |
| `Deliverer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:377` |
| `DeliverWay` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:378` |
| `DeliverCompany` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:379` |
| `DeliverDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:380` |
| `DeliverNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:381` |
| `DeliverMemo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:382` |
| `ReturnWay` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:383` |
| `ReturnAccept` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:384` |
| `ReturnDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:385` |
| `ReturnNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:386` |
| `ReturnMemo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:387` |
| `Attachments` | `List<DispatchPartsAttachmentItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:388` |
| `Items` | `List<DispatchPartsWorkflowSaveItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:389` |

### DispatchPartsWorkflowSaveItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `OriginalReturnMemo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:394` |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:395` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:396` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:397` |
| `UsageStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:398` |

### UploadDispatchPartsAttachmentRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `DeferBinding` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:403` |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:404` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:405` |
| `DeliveryNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:406` |
| `AttachmentKind` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:407` |
| `Uploader` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:408` |
| `OriginalFileName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:409` |
| `File` | `IFormFile?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:410` |

### CloseDispatchRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:415` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:416` |

### SaveBlackboardMaintainReportRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `AttachmentTokens` | `List<string>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:422` |
| `WorkHours` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:423` |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:424` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:426` |
| `FaultType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:428` |
| `FaultSubType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:430` |
| `ModelStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:432` |
| `Description` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:434` |
| `Solution` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:436` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:438` |

### UploadBlackboardMaintainReportAttachmentRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:443` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:445` |
| `Uploader` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:447` |
| `OriginalFileName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:449` |
| `File` | `IFormFile?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:451` |

### DispatchWorkflowDefaultsData

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `TechClose` | `DispatchTechCloseDefaults` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:456` |
| `FeeSubmit` | `DispatchFeeSubmitDefaults` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:458` |

### DispatchTechCloseDefaults

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SolvedStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:463` |
| `ContactName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:465` |
| `ContactPost` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:467` |
| `ContactPhone` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:469` |

### DispatchFeeSubmitDefaults

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ChargeId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:474` |
| `UpdateDetail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:475` |
| `Submitted` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:476` |
| `CanSubmit` | `bool` | `true` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:477` |
| `ForceCharge` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:478` |
| `ServiceType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:479` |
| `FinanceProjectCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:480` |
| `IsCharge` | `bool` | `true` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:481` |
| `PartsFee` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:483` |
| `WorkFee` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:485` |
| `TravelFee` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:487` |
| `OtherFee` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:489` |
| `PersonInCharge` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:491` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:493` |
| `NoChargeReason` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:495` |
| `PersonInChargeOptions` | `List<string>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:497` |
| `SoldParts` | `List<DispatchSoldPartItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:499` |

### DispatchSoldPartItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:504` |
| `PartsName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:505` |
| `PartsNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:506` |
| `SeriesNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:507` |
| `Captcha` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:508` |
| `Quantity` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:509` |
| `UnitPrice` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:510` |

### DispatchPartsHistoryItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PartsName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:515` |
| `PartsNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:517` |
| `SeriesNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:519` |
| `Captcha` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:521` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:523` |
| `Engineer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:525` |
| `Type` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:527` |
| `ReceiveDateText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:529` |
| `UsageDateText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:531` |

### DispatchWorkflowDetailData

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `HasPartsFlow` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:536` |
| `OutboundTravel` | `List<DispatchWorkflowTravelItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:538` |
| `ArrivalConfirm` | `List<DispatchWorkflowArrivalItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:539` |
| `WorkHours` | `List<DispatchWorkflowWorkItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:540` |
| `ExposureCount` | `List<DispatchWorkflowExposureItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:541` |
| `PartsSign` | `List<DispatchWorkflowSimpleItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:542` |
| `PartsUsageConfirm` | `List<DispatchWorkflowSimpleItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:543` |
| `PartsReturn` | `List<DispatchWorkflowSimpleItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:544` |
| `ReportUpload` | `List<DispatchWorkflowSimpleItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:545` |
| `TechClose` | `List<DispatchWorkflowTechCloseItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:546` |
| `FeeSubmit` | `List<DispatchWorkflowFeeSubmitItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:547` |
| `ReturnTravel` | `List<DispatchWorkflowTravelItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:548` |
| `ReportWrite` | `List<DispatchWorkflowSimpleItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:549` |
| `DispatchType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:550` |
| `CanWriteReport` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:551` |

### DispatchWorkflowTravelItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `StartAddress` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:556` |
| `StartDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:557` |
| `EndAddress` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:558` |
| `EndDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:559` |
| `Hours` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:560` |

### DispatchWorkflowArrivalItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ArrivalDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:565` |

### DispatchWorkflowWorkItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `StartStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:570` |
| `FinishStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:571` |
| `StartDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:572` |
| `EndDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:573` |
| `Hours` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:574` |

### DispatchWorkflowExposureItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Count` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:579` |
| `RecordDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:580` |

### DispatchWorkflowTechCloseItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:585` |
| `CloseDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:586` |

### DispatchWorkflowFeeSubmitItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ChargeStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:591` |
| `SubmitDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:592` |
| `TotalFee` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:593` |

### DispatchWorkflowSimpleItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Text` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:598` |

### DispatchPartsWorkflowOptionsData

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Options` | `List<DispatchPartsWorkflowOptionItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:603` |

### DispatchPartsWorkflowOptionItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `DeliveryNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:608` |
| `DisplayDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:609` |
| `Deliverer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:610` |

### DispatchPartsWorkflowDetailData

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `DeliveryNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:615` |
| `Deliverer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:616` |
| `DeliverWay` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:617` |
| `DeliverCompany` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:618` |
| `DeliverDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:619` |
| `DeliverNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:620` |
| `DeliverMemo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:621` |
| `ReturnWay` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:622` |
| `ReturnAccept` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:623` |
| `ReturnDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:624` |
| `ReturnNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:625` |
| `ReturnMemo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:626` |
| `Items` | `List<DispatchPartsWorkflowDetailItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:627` |
| `Attachments` | `List<DispatchPartsAttachmentItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:628` |

### DispatchPartsWorkflowDetailItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:633` |
| `PartsName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:634` |
| `PartsNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:635` |
| `SeriesNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:636` |
| `Captcha` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:637` |
| `Quantity` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:638` |
| `SignStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:639` |
| `SignMemo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:640` |
| `UsageStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:641` |
| `UsageMemo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:642` |
| `ReturnStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:643` |
| `ReturnMemo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:644` |

### DispatchPartsAttachmentItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Token` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:649` |
| `FileName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:650` |
| `FileType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:651` |
| `Location` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:652` |

### HomeDashboardData

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Context` | `HomeDashboardContext` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:657` |
| `PendingCards` | `HomePendingCards` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:659` |
| `HeroStats` | `HomeHeroStats` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:661` |
| `ModuleCounts` | `Dictionary<string, int>` | `new(StringComparer.OrdinalIgnoreCase)` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:663` |

### HomeDashboardContext

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Login` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:668` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:670` |
| `Department` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:672` |
| `Authority` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:674` |
| `MyArea` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:676` |
| `LocatedArea` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:678` |
| `DutyRegion` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:680` |
| `AvatarUrl` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:682` |
| `Phone` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:684` |
| `TechSupportName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:686` |
| `TechSupportPhone` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:688` |

### HomePendingCards

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Arrange` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:693` |
| `Online` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:695` |
| `Arrival` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:697` |
| `Finish` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:699` |

### HomeHeroStats

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Engineer` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:704` |
| `Business` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:706` |
| `Pending` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:708` |

### HomeTravelListItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:713` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:715` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:717` |
| `BU` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:719` |
| `RequesterBy` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:721` |
| `PhotoFile` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:723` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:725` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:727` |
| `FailureDateText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:729` |
| `TravelDateText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:731` |
| `TroubleDescription` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:733` |

### HomeOnlineSupportReceiptItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `CCNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:738` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:740` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:742` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:744` |
| `AcceptDateText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:746` |

### HomeNoArrivalDispatchItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:751` |
| `RequesterBy` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:753` |
| `PhotoFile` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:755` |
| `Duty` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:757` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:759` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:761` |
| `TroubleDescription` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:763` |
| `BU` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:765` |
| `FailureDateText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:767` |
| `TravelDateText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:769` |

### HomeNoFinishDispatchItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:775` |
| `RequesterBy` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:777` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:779` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:781` |
| `TroubleDescription` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:783` |
| `BU` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:785` |
| `FailureDateText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:787` |
| `TravelDateText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:789` |

### BlackboardMaintainDetailRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:795` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:797` |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:799` |

### BlackboardMaintainDispatchSaveRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:804` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:806` |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:808` |
| `ContractId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:810` |
| `ContractNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:812` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:814` |
| `Worker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:816` |
| `DispatchDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:818` |
| `SuggestedManhour` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:820` |
| `StandardWorkhours` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:822` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:824` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:826` |
| `BranchRefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:828` |

### BlackboardMaintainTrackSaveRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:833` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:835` |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:837` |
| `TrackType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:839` |
| `TimeInput` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:841` |
| `RefNoInput` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:843` |
| `RefNoStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:845` |
| `TrackRemark` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:847` |
| `Inputer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:849` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:851` |

### BlackboardMaintainHistoryRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:856` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:858` |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:860` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:862` |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:864` |

### BlackboardMaintainWorkersRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:869` |

### BlackboardVisitPlanRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:874` |
| `Source` | `string` | `"dispatch"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:877` |
| `VisitPlanId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:879` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:881` |

### SaveBlackboardVisitPlanEditRequest

基类/形式：`: BlackboardVisitPlanRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PeriodicalTarget` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:886` |
| `ScheduleDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:888` |
| `ScheduleInfo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:890` |
| `ScheduleObjective` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:892` |

### SaveBlackboardVisitPlanResultRequest

基类/形式：`: BlackboardVisitPlanRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ScheduleResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:897` |
| `SchedulePlan` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:899` |
| `PlanStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:901` |

### SaveBlackboardVisitPlanDispatchRequest

基类/形式：`: BlackboardVisitPlanRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `DispatchMode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:906` |
| `DispatchRefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:908` |
| `FinanceProjectCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:910` |

### SaveBlackboardVisitPlanFpRequest

基类/形式：`: BlackboardVisitPlanRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PipelineId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:915` |
| `ServiceType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:917` |
| `PipelineClass` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:919` |
| `Progress` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:921` |
| `TargetMonth` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:923` |
| `Benefit` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:925` |
| `BiddingProcedure` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:927` |
| `TotalMcWithVat` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:929` |
| `StartDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:931` |
| `EndDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:933` |
| `Needs` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:935` |
| `Scheme` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:937` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:939` |
| `Reason` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:941` |
| `Remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:943` |

### SaveBlackboardVisitPlanHospitalInfoRequest

基类/形式：`: BlackboardVisitPlanRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `HospitalLevel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:948` |
| `HospitalNature` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:950` |
| `AnnualRevenue` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:952` |
| `ImagingRevenue` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:954` |
| `BedCount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:956` |
| `OutpatientVolume` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:958` |
| `HospitalSpecialty` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:960` |
| `DevelopmentPlan` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:962` |
| `OtherInfo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:964` |
| `TaxRegistration` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:966` |
| `BankDeposit` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:968` |
| `BankAccount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:970` |
| `ReceiptPhone` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:972` |
| `ReceiptAddress` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:974` |
| `PostAddress` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:976` |

### SaveBlackboardVisitPlanPersonRequest

基类/形式：`: BlackboardVisitPlanRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PersonId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:981` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:983` |
| `Department` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:985` |
| `Position` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:987` |
| `PhonePrimary` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:989` |
| `PhoneSecondary` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:991` |
| `PhoneTertiary` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:993` |
| `CompanyRelation` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:995` |
| `ProjectUsage` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:997` |
| `Birthday` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:999` |
| `ProjectRole` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1001` |
| `Detail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1003` |
| `CompanyRelationDetail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1005` |
| `RelatedCompany` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1007` |
| `WechatAdded` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1009` |

### BlackboardVisitPlanPersonRequest

基类/形式：`: BlackboardVisitPlanRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PersonId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1014` |

### SaveBlackboardVisitPlanDeviceRequest

基类/形式：`: BlackboardVisitPlanRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1019` |
| `PatientVolume` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1021` |
| `CustomerLevel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1023` |
| `InstallationCompleteDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1025` |
| `WarrantyEndDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1027` |
| `WorkstationStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1029` |
| `WorkstationBrand` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1031` |
| `WorkstationModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1033` |
| `DeviceUsage` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1035` |
| `MaintenanceStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1037` |
| `ContractType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1039` |
| `MaintenancePrice` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1041` |
| `ContractEndDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1043` |
| `MaintenanceCompany` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1045` |
| `DeviceConfig` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1047` |
| `Dealer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1049` |
| `SalesPerson` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1051` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1053` |
| `TubeInstallationDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1055` |
| `TubeStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1057` |
| `TubeSliceCount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1059` |
| `TubeDetail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1061` |

### BlackboardVisitPlanDeviceRequest

基类/形式：`: BlackboardVisitPlanRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1066` |

### BlackboardVisitPlanThirdCompanyRequest

基类/形式：`: BlackboardVisitPlanRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ThirdCompanyId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1071` |

### SaveBlackboardVisitPlanThirdCompanyRequest

基类/形式：`: BlackboardVisitPlanRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ThirdCompanyId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1076` |
| `CompanyName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1078` |
| `Engineer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1080` |
| `Detail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1082` |
| `Plan` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1084` |

### BlackboardVisitPlanPurchaseRequest

基类/形式：`: BlackboardVisitPlanRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PurchasePlanId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1089` |

### SaveBlackboardVisitPlanPurchaseRequest

基类/形式：`: BlackboardVisitPlanRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PurchasePlanId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1094` |
| `Product` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1096` |
| `Budget` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1098` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1100` |

### BlackboardVisitPlanOtherDepartmentRequest

基类/形式：`: BlackboardVisitPlanRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `OtherDepartmentId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1105` |

### SaveBlackboardVisitPlanOtherDepartmentRequest

基类/形式：`: BlackboardVisitPlanRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `OtherDepartmentId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1110` |
| `DepartmentName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1112` |
| `Detail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1114` |

### BlackboardMaintainDetailItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1119` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1121` |
| `ContractNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1123` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1125` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1127` |
| `ContractType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1129` |
| `ContractStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1131` |
| `Pms` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1133` |
| `SignDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1135` |
| `BeginDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1137` |
| `EndDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1139` |
| `Signer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1141` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1143` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1145` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1147` |
| `Bu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1149` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1151` |
| `SeriesNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1153` |
| `PersonInCharge` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1155` |
| `PersonInChargeSales` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1157` |
| `DispatchDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1159` |
| `FollowRepairDispatchDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1162` |
| `Worker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1164` |
| `StandardWorkhours` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1166` |
| `SuggestedManhour` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1168` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1170` |
| `BranchRefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1172` |
| `TimeSpan` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1174` |
| `SolvedStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1176` |
| `CloseDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1178` |
| `ContractId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1180` |

### BlackboardMaintainTrackHistoryItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `TrackTime` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1185` |
| `Inputer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1187` |
| `TrackType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1189` |
| `TrackContent` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1191` |

### BlackboardMaintainDispatchHistoryItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1196` |
| `RefNo1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1198` |
| `RequesterBy` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1200` |
| `CusName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1202` |
| `Model` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1204` |
| `DispatchDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1206` |
| `SolvedDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1208` |
| `StartDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1210` |
| `EndDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1212` |
| `Description1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1214` |
| `SolvedStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1216` |
| `Result` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1218` |
| `TechnicalClosedTime` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1220` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1222` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1224` |
| `BU` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1226` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1228` |
| `PlanStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1230` |
| `VisitPlanId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1232` |
| `DispatchType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1234` |

### BlackboardMaintainPlanHistoryItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ContractNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1239` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1241` |
| `TimeSpan` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1243` |
| `DispatchWorker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1245` |
| `ReceiveDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1247` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1249` |
| `SubmitToAreaDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1251` |
| `DispatchDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1253` |
| `QuestionType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1255` |

### BlackboardMaintainReportDetailItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `EmbeddedFiles` | `List<BlackboardMaintainReportAttachmentItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1260` |
| `DescriptionText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1261` |
| `MemoText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1262` |
| `DescriptionHtml` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1263` |
| `SolutionHtml` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1264` |
| `MemoHtml` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1265` |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1266` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1268` |
| `UsAbstract` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1270` |
| `Detail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1272` |
| `ModelStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1274` |
| `Description` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1276` |
| `Solution` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1278` |
| `SolutionText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1280` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1282` |

### BlackboardMaintainReportAttachmentItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1287` |
| `Token` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1288` |
| `FileName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1289` |
| `FileType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1291` |
| `Location` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1293` |
| `DisplayText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1295` |
| `IsPdf` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1297` |

### BlackboardMaintainTrackRefNoItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1302` |
| `RequesterBy` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1304` |
| `DispatchDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1306` |
| `SolvedDate1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1308` |
| `SolvedStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1310` |
| `Description1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1312` |
| `PlanStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1314` |
| `DispatchType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1316` |
| `DisplayText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1318` |

### BlackboardMaintainWorkerItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Login` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1323` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1325` |
| `Department` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1327` |
| `DisplayText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1329` |

### BlackboardVisitPlanDetailItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1334` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1336` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1338` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1340` |
| `Bu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1342` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1344` |
| `Recoder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1346` |
| `RecoderDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1348` |
| `ScheduleDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1350` |
| `PeriodicalTarget` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1352` |
| `PeriodicalTargetId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1354` |
| `ScheduleInfo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1356` |
| `ScheduleObjective` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1358` |
| `AuditAdvice` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1360` |
| `ScheduleResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1362` |
| `SchedulePlan` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1364` |
| `PlanStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1366` |
| `CompleteStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1368` |
| `AuditDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1370` |
| `ReportDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1372` |
| `CloseDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1374` |
| `PersonInChargeSales` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1376` |
| `SeriesNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1378` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1380` |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1382` |
| `GeneralTarget` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1384` |

### BlackboardVisitPlanDispatchDraftItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `DraftRefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1389` |
| `WarningMessage` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1391` |
| `FinanceProjectCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1393` |
| `FinanceProjectOptions` | `List<FinanceProjectOptionItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1395` |

### BlackboardVisitPlanFpDetailItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `CanEdit` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1400` |
| `PipelineId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1402` |
| `ServiceType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1404` |
| `PipelineClass` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1406` |
| `Progress` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1408` |
| `TargetMonth` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1410` |
| `Benefit` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1412` |
| `BiddingProcedure` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1414` |
| `TotalMcWithVat` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1416` |
| `StartDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1418` |
| `EndDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1420` |
| `Needs` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1422` |
| `Scheme` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1424` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1426` |
| `Reason` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1428` |
| `Remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1430` |
| `Recoder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1432` |
| `RecoderDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1434` |

### BlackboardVisitPlanHospitalInfoItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `CustomerId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1439` |
| `HospitalLevel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1441` |
| `HospitalNature` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1443` |
| `AnnualRevenue` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1445` |
| `ImagingRevenue` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1447` |
| `BedCount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1449` |
| `OutpatientVolume` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1451` |
| `HospitalSpecialty` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1453` |
| `DevelopmentPlan` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1455` |
| `OtherInfo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1457` |
| `TaxRegistration` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1459` |
| `BankDeposit` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1461` |
| `BankAccount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1463` |
| `ReceiptPhone` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1465` |
| `ReceiptAddress` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1467` |
| `PostAddress` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1469` |

### BlackboardVisitPlanPersonItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1474` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1476` |
| `Department` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1478` |
| `Position` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1480` |
| `ProjectRole` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1482` |
| `Influence` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1484` |
| `Detail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1486` |
| `PhonePrimary` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1488` |
| `PhoneSecondary` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1490` |
| `PhoneTertiary` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1492` |
| `CompanyRelation` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1494` |
| `ProjectUsage` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1496` |
| `Birthday` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1498` |
| `RelatedCompany` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1500` |
| `WechatAdded` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1502` |

### BlackboardVisitPlanDeviceItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1507` |
| `Bu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1509` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1511` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1513` |
| `Type` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1515` |
| `Sn` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1517` |
| `MaintenanceStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1519` |
| `MaintenancePrice` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1521` |
| `ContractType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1523` |
| `CustomerLevel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1525` |
| `TubeSliceCount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1527` |
| `InstallationCompleteDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1529` |
| `ContractEndDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1531` |
| `WarrantyEndDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1533` |
| `DeviceConfig` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1535` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1537` |

### BlackboardVisitPlanPersonDetailItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PersonId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1542` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1544` |
| `Department` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1546` |
| `Position` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1548` |
| `PhonePrimary` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1550` |
| `PhoneSecondary` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1552` |
| `PhoneTertiary` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1554` |
| `CompanyRelation` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1556` |
| `ProjectUsage` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1558` |
| `Birthday` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1560` |
| `ProjectRole` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1562` |
| `Detail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1564` |
| `CompanyRelationDetail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1566` |
| `RelatedCompany` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1568` |
| `WechatAdded` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1570` |
| `Recoder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1572` |
| `RecoderDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1574` |

### BlackboardVisitPlanDeviceDetailItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1579` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1581` |
| `Bu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1583` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1585` |
| `Sn` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1587` |
| `PatientVolume` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1589` |
| `CustomerLevel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1591` |
| `InstallationCompleteDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1593` |
| `WarrantyEndDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1595` |
| `WorkstationStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1597` |
| `WorkstationBrand` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1599` |
| `WorkstationModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1601` |
| `DeviceUsage` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1603` |
| `MaintenanceStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1605` |
| `ContractType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1607` |
| `MaintenancePrice` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1609` |
| `ContractEndDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1611` |
| `MaintenanceCompany` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1613` |
| `DeviceConfig` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1615` |
| `Dealer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1617` |
| `SalesPerson` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1619` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1621` |
| `TubeInstallationDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1623` |
| `TubeStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1625` |
| `TubeSliceCount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1627` |
| `TubeDetail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1629` |
| `Recoder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1631` |
| `RecoderDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1633` |

### BlackboardVisitPlanThirdCompanyItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1638` |
| `CompanyName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1640` |
| `Engineer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1642` |
| `Detail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1644` |
| `Plan` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1646` |
| `Recoder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1648` |
| `RecoderDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1650` |

### BlackboardVisitPlanPurchaseItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1655` |
| `Product` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1657` |
| `Budget` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1659` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1661` |
| `Recoder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1663` |
| `RecoderDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1665` |

### BlackboardVisitPlanOtherDepartmentItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1670` |
| `DepartmentName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1672` |
| `Detail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1674` |
| `Recoder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1676` |
| `RecoderDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1678` |

### BlackboardVisitPlanThirdCompanyDetailItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1683` |
| `CompanyName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1685` |
| `Engineer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1687` |
| `Detail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1689` |
| `Plan` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1691` |
| `Recoder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1693` |
| `RecoderDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1695` |

### BlackboardVisitPlanPurchaseDetailItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1700` |
| `Product` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1702` |
| `Budget` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1704` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1706` |
| `Recoder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1708` |
| `RecoderDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1710` |

### BlackboardVisitPlanOtherDepartmentDetailItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1715` |
| `DepartmentName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1717` |
| `Detail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1719` |
| `Recoder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1721` |
| `RecoderDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1723` |

## HomeOnlineSupportContracts.cs

### HomeOnlineSupportDetailRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:5` |
| `CcNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:7` |

### HomeOnlineSupportFaultTypeOptionsRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:12` |
| `CcNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:14` |
| `FaultTypeBig` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:16` |
| `FaultTypeSmall` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:18` |

### HomeOnlineSupportAcceptDefaultsRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:23` |
| `CcNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:25` |

### SaveHomeOnlineSupportDetailRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:30` |
| `CcNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:32` |
| `FaultClass` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:34` |
| `FaultDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:36` |
| `FaultTypeBig` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:38` |
| `FaultTypeSmall` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:40` |
| `FaultDescribe` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:42` |
| `ExpertAdvice` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:44` |
| `CaseProperties` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:46` |
| `FaultProperties` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:48` |
| `Result` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:50` |
| `FaultOriRefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:52` |
| `StandardWorkhours` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:54` |
| `ExpertWorkhours` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:56` |
| `Remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:58` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:60` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:62` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:64` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:66` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:68` |
| `ServiceType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:70` |

### HomeOnlineSupportReportRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:75` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:77` |

### HomeOnlineSupportDetailPageData

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Detail` | `HomeOnlineSupportDetailItem` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:82` |
| `AcceptForm` | `HomeOnlineSupportAcceptForm` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:84` |
| `FaultTypeOptions` | `HomeOnlineSupportFaultTypeOptionsResult` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:86` |
| `OnlineHistory` | `List<HomeOnlineSupportOnlineHistoryItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:88` |
| `DispatchHistory` | `List<HomeOnlineSupportDispatchHistoryItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:90` |

### HomeOnlineSupportDetailItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `CcNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:95` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:97` |
| `OriRefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:99` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:101` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:103` |
| `ApparatusId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:105` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:107` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:109` |
| `City` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:111` |
| `Bu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:113` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:115` |
| `ProducerNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:117` |
| `ProducerCategory` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:119` |
| `ServiceType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:121` |
| `RepairSource` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:123` |
| `Swo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:125` |
| `SwoDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:127` |
| `ReceiveTime` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:129` |
| `ReceivePerson` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:131` |
| `ReceiveExpert` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:133` |
| `ReporterEngineer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:135` |
| `SalesName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:137` |
| `PersonInCharge` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:139` |
| `ContactName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:141` |
| `ContactDuty` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:143` |
| `ContactPhone` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:145` |
| `Remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:147` |
| `SolvedStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:149` |
| `DispatchDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:151` |
| `DispatchedText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:153` |
| `CanSave` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:155` |
| `CanUseDefaultValues` | `bool` | `true` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:157` |

### HomeOnlineSupportAcceptForm

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `FaultClass` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:162` |
| `FaultDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:164` |
| `FaultTypeBig` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:166` |
| `FaultTypeSmall` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:168` |
| `FaultDescribe` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:170` |
| `ExpertAdvice` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:172` |
| `CaseProperties` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:174` |
| `FaultProperties` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:176` |
| `Result` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:178` |
| `FaultOriRefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:180` |
| `StandardWorkhours` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:182` |
| `ExpertWorkhours` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:184` |
| `Remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:186` |

### HomeOnlineSupportFaultTypeOptionsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `UsePicker` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:191` |
| `HasStandardWorkhours` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:194` |
| `BigOptions` | `List<HomeOnlineSupportOptionItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:196` |
| `SmallOptions` | `List<HomeOnlineSupportOptionItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:198` |
| `FaultOriRefNoOptions` | `List<HomeOnlineSupportOptionItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:200` |
| `StandardWorkhours` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:202` |

### HomeOnlineSupportOptionItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Value` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:207` |
| `Label` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:209` |

### HomeOnlineSupportOnlineHistoryItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:214` |
| `CcNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:216` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:218` |
| `SolvedStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:220` |
| `ReceiveTime` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:222` |
| `WorkerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:224` |
| `ResultText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:226` |

### HomeOnlineSupportDispatchHistoryItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:231` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:233` |
| `RawRefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:235` |
| `VisitPlanId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:237` |
| `DispatchType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:239` |
| `TypeCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:241` |
| `RequesterBy` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:243` |
| `DispatchDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:245` |
| `SolvedDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:247` |
| `StartDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:249` |
| `EndDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:251` |
| `TechnicalCloseDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:253` |
| `ResultText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:255` |
| `Description` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:257` |
| `SolvedStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:259` |

### HomeOnlineSupportReportDetailItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:264` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:266` |
| `UsAbstract` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:268` |
| `Detail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:270` |
| `ModelStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:272` |
| `Description` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:274` |
| `Solution` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:276` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:278` |

### HomeOnlineSupportReportAttachmentItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `FileName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:283` |
| `FileType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:285` |
| `Location` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:287` |
| `DisplayText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:289` |

## HomeWeatherContracts.cs

### HomeWeatherRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeWeatherContracts.cs:5` |
| `Latitude` | `double?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeWeatherContracts.cs:6` |
| `Longitude` | `double?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeWeatherContracts.cs:7` |
| `CoordinateType` | `string` | `"gcj02"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeWeatherContracts.cs:8` |
| `LocatedAt` | `long` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeWeatherContracts.cs:9` |

### HomeWeatherSnapshot

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Enabled` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeWeatherContracts.cs:14` |
| `Status` | `string` | `"unavailable"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeWeatherContracts.cs:15` |
| `LocationKey` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeWeatherContracts.cs:16` |
| `LocationName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeWeatherContracts.cs:17` |
| `ConditionCode` | `string` | `"999"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeWeatherContracts.cs:18` |
| `ConditionText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeWeatherContracts.cs:19` |
| `Scene` | `string` | `"neutral"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeWeatherContracts.cs:20` |
| `Temperature` | `double?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeWeatherContracts.cs:21` |
| `CloudCover` | `double` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeWeatherContracts.cs:22` |
| `PrecipitationIntensity` | `double` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeWeatherContracts.cs:23` |
| `WindSpeed` | `double` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeWeatherContracts.cs:24` |
| `Sunrise` | `DateTimeOffset?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeWeatherContracts.cs:25` |
| `Sunset` | `DateTimeOffset?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeWeatherContracts.cs:26` |
| `UtcOffsetMinutes` | `int` | `480` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeWeatherContracts.cs:27` |
| `ObservedAt` | `DateTimeOffset?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeWeatherContracts.cs:28` |
| `FetchedAt` | `DateTimeOffset` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeWeatherContracts.cs:29` |
| `ServerTime` | `DateTimeOffset` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeWeatherContracts.cs:30` |
| `SourceName` | `string` | `"和风天气"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeWeatherContracts.cs:31` |
| `SourceUrl` | `string` | `"https://www.qweather.com"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeWeatherContracts.cs:32` |
| `Attributions` | `string[]` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeWeatherContracts.cs:33` |

## HumanResourcesContracts.cs

### HumanResourcesSessionRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:6` |

### LeaveBrowseListRequest

基类/形式：`: HumanResourcesSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ScopeMode` | `string` | `"myarea"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:11` |
| `ScopeValue` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:12` |
| `PersonMode` | `string` | `"name"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:13` |
| `PersonValue` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:14` |
| `Annual` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:15` |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:16` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:17` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:18` |
| `Filters` | `LeaveBrowseFilters?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:21` |

### LeaveBrowseFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ScopeMode` | `string` | `"myarea"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:39` |
| `ScopeValue` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:40` |
| `PersonMode` | `string` | `"name"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:41` |
| `PersonValue` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:42` |
| `Annual` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:43` |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:44` |

### LeaveUpsertBalanceRequest

基类/形式：`: HumanResourcesSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Login` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:53` |
| `Annual` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:54` |
| `AnnualLeave` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:55` |
| `RadiationLeave` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:56` |
| `Remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:57` |

### LeaveUpdateBalanceRequest

基类/形式：`: HumanResourcesSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:62` |
| `AnnualLeave` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:63` |
| `RadiationLeave` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:64` |
| `Remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:65` |

### LeaveBrowseItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Login` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:70` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:71` |
| `Department` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:72` |
| `MyArea` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:73` |
| `Annual` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:74` |
| `AnnualLeave` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:75` |
| `Remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:76` |
| `RadiationLeave` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:77` |
| `SwapLeaveDays` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:78` |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:79` |
| `PhotoFile` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:80` |
| `Gender` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:81` |
| `UsedTotal` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:82` |
| `UsedPersonal` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:83` |
| `UsedSick` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:84` |
| `UsedMarriage` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:85` |
| `UsedMaternity` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:86` |
| `UsedPaternity` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:87` |
| `UsedBereavement` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:88` |
| `UsedOther` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:89` |
| `AvailableTotal` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:90` |
| `RemainingDays` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:91` |

### LeaveBrowseOptionsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `AreaOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:96` |
| `DepartmentOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:97` |
| `WorkerOptions` | `IReadOnlyList<LeaveWorkerOption>` | `Array.Empty<LeaveWorkerOption>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:98` |
| `AnnualOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:99` |
| `CanManage` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:100` |

### LeaveWorkerOption

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Login` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:105` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:106` |
| `Department` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:107` |

### LeaveBrowseListResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `List` | `IReadOnlyList<LeaveBrowseItem>` | `Array.Empty<LeaveBrowseItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:112` |
| `TotalCount` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:113` |
| `PageNo` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:114` |
| `PageSize` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:115` |
| `HasMore` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:116` |

### LeaveSessionContext

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Login` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:121` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:122` |
| `Authority` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:123` |
| `CanManage` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:124` |

### LeaveApplySessionContext

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Login` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:132` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:133` |
| `Authority` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:134` |
| `MyArea` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:135` |
| `Post` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:136` |
| `CanUploadAttachment` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:138` |

### LeaveApplyBrowseListRequest

基类/形式：`: HumanResourcesSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ScopeMode` | `string` | `"myarea"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:143` |
| `ScopeValue` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:144` |
| `PersonMode` | `string` | `"name"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:145` |
| `PersonValue` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:146` |
| `Annual` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:147` |
| `LeaveClass` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:148` |
| `ApplyDisplayStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:149` |
| `AuditStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:150` |
| `DateFrom` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:151` |
| `DateTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:152` |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:153` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:154` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:155` |
| `Filters` | `LeaveApplyBrowseFilters?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:157` |

### LeaveApplyBrowseFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ScopeMode` | `string` | `"myarea"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:181` |
| `ScopeValue` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:182` |
| `PersonMode` | `string` | `"name"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:183` |
| `PersonValue` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:184` |
| `Annual` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:185` |
| `LeaveClass` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:186` |
| `ApplyDisplayStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:188` |
| `AuditStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:189` |
| `DateFrom` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:190` |
| `DateTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:191` |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:192` |

### LeaveApplyDetailRequest

基类/形式：`: HumanResourcesSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:201` |

### LeaveApplySaveRequest

基类/形式：`: HumanResourcesSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `LeaveClass` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:206` |
| `LeaveDays` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:207` |
| `DateLeaveFm` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:208` |
| `DateLeaveTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:209` |
| `Reason` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:210` |

### LeaveApplyEndRequest

基类/形式：`: HumanResourcesSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:215` |
| `LeaveDays` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:216` |
| `DateLeaveTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:217` |
| `Reason` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:218` |
| `ApplyStatus` | `string` | `"end"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:219` |

### LeaveApplyUpdateRequest

基类/形式：`: HumanResourcesSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:224` |
| `LeaveClass` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:225` |
| `LeaveDays` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:226` |
| `DateLeaveFm` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:227` |
| `DateLeaveTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:228` |
| `Reason` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:229` |
| `ApplyStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:230` |

### LeaveApplyDeleteAttachmentRequest

基类/形式：`: HumanResourcesSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:235` |
| `AttachmentId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:236` |
| `FileName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:237` |

### LeaveApplyBrowseItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:242` |
| `Login` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:243` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:244` |
| `Department` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:245` |
| `MyArea` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:246` |
| `Annual` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:247` |
| `Remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:248` |
| `Days` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:249` |
| `Class` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:250` |
| `ApplyStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:251` |
| `AuditStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:252` |
| `StarDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:253` |
| `EndDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:254` |
| `ApplyDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:255` |
| `PhotoFile` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:256` |
| `Gender` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:257` |
| `DisplayStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:259` |
| `StatusTone` | `string` | `"gray"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:261` |
| `CanAudit` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:262` |

### LeaveApplyBrowseListResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `List` | `IReadOnlyList<LeaveApplyBrowseItem>` | `Array.Empty<LeaveApplyBrowseItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:267` |
| `TotalCount` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:268` |
| `PageNo` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:269` |
| `PageSize` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:270` |
| `HasMore` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:271` |

### LeaveApplyBrowseOptionsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `AreaOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:276` |
| `DepartmentOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:277` |
| `AnnualOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:278` |
| `ClassOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:279` |
| `DisplayStatusOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:280` |
| `AuditStatusOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:281` |

### LeaveApplyAuditFlowItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:286` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:287` |
| `Sequence` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:288` |
| `AuditDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:289` |
| `AuditResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:290` |
| `Comments` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:291` |
| `Auditor` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:292` |
| `AuditLogin` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:293` |
| `CanAudit` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:294` |

### LeaveApplyAttachmentItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:299` |
| `FileName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:300` |
| `Location` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:301` |

### LeaveApplyDetailResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Detail` | `LeaveApplyBrowseItem` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:306` |
| `AuditFlow` | `IReadOnlyList<LeaveApplyAuditFlowItem>` | `Array.Empty<LeaveApplyAuditFlowItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:307` |
| `Attachments` | `IReadOnlyList<LeaveApplyAttachmentItem>` | `Array.Empty<LeaveApplyAttachmentItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:308` |
| `CanEdit` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:309` |
| `CanEndOnly` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:310` |
| `CanUpload` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:311` |
| `CanDeleteAttachment` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:312` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:313` |

### SwapLeaveBrowseListRequest

基类/形式：`: HumanResourcesSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ScopeMode` | `string` | `"myarea"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:320` |
| `ScopeValue` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:321` |
| `PersonMode` | `string` | `"name"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:322` |
| `PersonValue` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:323` |
| `Annual` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:324` |
| `DateFrom` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:325` |
| `DateTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:326` |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:327` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:328` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:329` |
| `Filters` | `SwapLeaveBrowseFilters?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:331` |

### SwapLeaveBrowseFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ScopeMode` | `string` | `"myarea"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:352` |
| `ScopeValue` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:353` |
| `PersonMode` | `string` | `"name"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:354` |
| `PersonValue` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:355` |
| `Annual` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:356` |
| `DateFrom` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:357` |
| `DateTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:358` |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:359` |

### SwapLeaveDateInfoRequest

基类/形式：`: HumanResourcesSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Date` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:368` |

### SwapLeaveRefNoOptionsRequest

基类/形式：`: HumanResourcesSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Login` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:373` |
| `SwapDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:374` |

### SwapLeaveBatchItemRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Login` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:379` |
| `SwapDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:380` |
| `SwapDays` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:381` |
| `Reason` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:382` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:383` |

### SwapLeaveBatchSaveRequest

基类/形式：`: HumanResourcesSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Items` | `IReadOnlyList<SwapLeaveBatchItemRequest>` | `Array.Empty<SwapLeaveBatchItemRequest>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:388` |

### SwapLeaveUpdateRequest

基类/形式：`: HumanResourcesSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:393` |
| `SwapDays` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:394` |
| `Reason` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:395` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:396` |
| `Status` | `string` | `"normal"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:397` |

### SwapLeaveBrowseItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:402` |
| `Login` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:403` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:404` |
| `Department` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:405` |
| `MyArea` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:406` |
| `SwapDays` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:407` |
| `SwapDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:408` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:409` |
| `Reason` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:410` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:411` |
| `Remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:412` |
| `Recoder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:413` |
| `RecodeDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:414` |
| `PhotoFile` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:415` |
| `Gender` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:416` |

### SwapLeaveBrowseListResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `List` | `IReadOnlyList<SwapLeaveBrowseItem>` | `Array.Empty<SwapLeaveBrowseItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:421` |
| `TotalCount` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:422` |
| `PageNo` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:423` |
| `PageSize` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:424` |
| `HasMore` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:425` |

### SwapLeaveBrowseOptionsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `AreaOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:430` |
| `DepartmentOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:431` |
| `WorkerOptions` | `IReadOnlyList<LeaveWorkerOption>` | `Array.Empty<LeaveWorkerOption>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:432` |
| `AnnualOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:433` |
| `CanManage` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:434` |

### SwapLeaveDateInfoResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Date` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:439` |
| `DateType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:440` |
| `DateTypeText` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:441` |
| `DefaultDays` | `decimal` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:442` |
| `DefaultReason` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:443` |
| `ReasonRequired` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:444` |
| `Message` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:445` |

### SwapLeaveRefNoOptionsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNoOptions` | `IReadOnlyList<string>` | `Array.Empty<string>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:450` |

## LegacyCustomerContracts.cs

### LegacyCustomerRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:5` |
| `Kind` | `string` | `"user"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:6` |
| `Id` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:7` |
| `Section` | `string` | `"basic"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:8` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:9` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:10` |
| `Filters` | `Dictionary<string,string>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:11` |

### LegacyCustomerSaveRequest

基类/形式：`: LegacyCustomerRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Values` | `Dictionary<string,string>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:15` |
| `Original` | `Dictionary<string,string>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:16` |

### LegacyCustomerFileRequest

基类/形式：`: LegacyCustomerRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `AttachmentId` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:20` |
| `Name` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:21` |
| `CreatedDate` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:22` |
| `DateFrom` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:23` |
| `DateTo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:24` |
| `Tokens` | `IReadOnlyList<string>` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:25` |

### LegacyCustomerActor

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Login` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:27` |
| `Name` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:27` |
| `Authority` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:27` |
| `Department` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:27` |

### LegacyCustomerField

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Key` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:28` |
| `Label` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:28` |
| `Kind` | `string` | `"text"` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:28` |
| `MaxLength` | `int` | `200` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:28` |
| `Required` | `bool` | `false` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:28` |
| `Options` | `string[]?` | `null` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:28` |
| `ReadOnly` | `bool` | `false` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:28` |

### LegacyCustomerSection

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Key` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:29` |
| `Label` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:29` |
| `Editable` | `bool` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:29` |

### LegacyCustomerValue

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Label` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:30` |
| `Value` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:30` |

### LegacyCustomerAction

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Label` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:31` |
| `Route` | `string` | `""` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:31` |
| `Message` | `string` | `""` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:31` |

### LegacyCustomerCard

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:32` |
| `Title` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:32` |
| `Fields` | `IReadOnlyList<LegacyCustomerValue>` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:32` |
| `Route` | `string` | `""` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:32` |
| `FileId` | `string` | `""` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:32` |
| `Actions` | `IReadOnlyList<LegacyCustomerAction>?` | `null` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:32` |

### LegacyCustomerPage

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `List` | `IReadOnlyList<LegacyCustomerCard>` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:33` |
| `TotalCount` | `int` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:33` |
| `PageNo` | `int` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:33` |
| `PageSize` | `int` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:33` |
| `HasMore` | `bool` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:33` |

### LegacyCustomerStagedFile

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Token` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:34` |
| `FileName` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:34` |
| `FileType` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:34` |
| `Location` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyCustomerContracts.cs:34` |

## LegacyDeviceContracts.cs

### LegacyDeviceRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:5` |
| `Id` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:6` |
| `Kind` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:7` |
| `ChildId` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:8` |
| `Keyword` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:9` |
| `Bu` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:10` |
| `CustomerId` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:11` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:12` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:13` |
| `Types` | `List<string>` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:14` |

### LegacyDeviceSaveRequest

基类/形式：`: LegacyDeviceRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `IsNew` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:18` |
| `Values` | `Dictionary<string, string>` | `new(StringComparer.OrdinalIgnoreCase)` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:19` |
| `AttachmentTokens` | `List<string>` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:20` |

### LegacyDeviceFileRequest

基类/形式：`: LegacyDeviceRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `AttachmentId` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:24` |
| `Tokens` | `List<string>` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:25` |

### LegacyDeviceActor

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Login` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:27` |
| `Name` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:27` |
| `Authority` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:27` |

### LegacyDeviceOption

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Value` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:28` |
| `Label` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:28` |

### LegacyDeviceField

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Key` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:29` |
| `Label` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:29` |
| `Value` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:29` |
| `Type` | `string` | `"text"` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:29` |
| `MaxLength` | `int` | `200` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:29` |

### LegacyDeviceCard

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:30` |
| `Title` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:30` |
| `Subtitle` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:30` |
| `Fields` | `IReadOnlyList<LegacyDeviceField>` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:30` |

### LegacyDevicePage

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `List` | `IReadOnlyList<LegacyDeviceCard>` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:33` |
| `TotalCount` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:34` |
| `PageNo` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:35` |
| `PageSize` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:36` |
| `HasMore` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:37` |

### LegacyDeviceUpload

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Token` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:39` |
| `FileName` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:39` |
| `FileType` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:39` |
| `Location` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDeviceContracts.cs:39` |

## LegacyDirectoryContracts.cs

### LegacyDirectoryRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:5` |
| `Kind` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:6` |
| `Id` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:7` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:8` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:9` |
| `Filters` | `Dictionary<string, string>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:10` |

### LegacyDirectoryField

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Label` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:12` |
| `Value` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:12` |

### LegacyDirectoryItem

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:13` |
| `Title` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:13` |
| `Subtitle` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:13` |
| `Fields` | `IReadOnlyList<LegacyDirectoryField>` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:13` |

### LegacyDirectoryPage

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `List` | `IReadOnlyList<LegacyDirectoryItem>` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:14` |
| `TotalCount` | `int` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:14` |
| `PageNo` | `int` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:14` |
| `PageSize` | `int` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:14` |
| `HasMore` | `bool` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:14` |

### LegacyDirectoryActor

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Login` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:15` |
| `Name` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:15` |
| `Authority` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:15` |
| `Department` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:15` |

### LegacyProductSaveRequest

基类/形式：`: LegacyDirectoryRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ProductName` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:18` |
| `ProductModel` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:19` |
| `Category` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:20` |
| `Classify` | `string` | `"select"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:21` |
| `Sort` | `string` | `"select"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:22` |
| `Producer` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:23` |
| `Description` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:24` |
| `FirstSale` | `string` | `"Y"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:25` |
| `Remarks` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:26` |

### LegacyProductAttachmentRequest

基类/形式：`: LegacyDirectoryRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `AttachmentId` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:30` |
| `Name` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:31` |
| `DateFrom` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:32` |
| `DateTo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:33` |
| `Tokens` | `List<string>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:34` |

### LegacyProductStagedFile

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Token` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:36` |
| `FileName` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:36` |
| `FileType` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:36` |
| `Location` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LegacyDirectoryContracts.cs:36` |

## LocationContracts.cs

### ResolveLocationAddressRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LocationContracts.cs:9` |
| `LocationId` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LocationContracts.cs:11` |
| `PageRoute` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/LocationContracts.cs:15` |

## MaintainReportContracts.cs

### ReportFileTicket

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/MaintainReportContracts.cs:6` |
| `Login` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/MaintainReportContracts.cs:7` |
| `FileName` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/MaintainReportContracts.cs:8` |
| `Location` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/MaintainReportContracts.cs:9` |
| `ExpiresUtc` | `DateTime` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/MaintainReportContracts.cs:10` |

### ReportAttachmentFile

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PhysicalPath` | `string?` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/MaintainReportContracts.cs:13` |
| `FileName` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/MaintainReportContracts.cs:13` |
| `RedirectUrl` | `string?` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/MaintainReportContracts.cs:13` |
| `Content` | `byte[]?` | `null` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/MaintainReportContracts.cs:13` |
| `ContentType` | `string?` | `null` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/MaintainReportContracts.cs:13` |

## PartManagementContracts.cs

### PartManagementSessionRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:5` |

### PartsBrowseRequest

基类/形式：`: PartManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Mode` | `string` | `"default"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:10` |
| `Filters` | `PartsBrowseFilters` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:11` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:12` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:13` |

### PartsDetailRequest

基类/形式：`: PartManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:22` |

### PartStockBrowseRequest

基类/形式：`: PartManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Mode` | `string` | `"default"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:27` |
| `Filters` | `PartStockBrowseFilters` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:28` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:29` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:30` |

### PartStockSearchOptionsRequest

基类/形式：`: PartManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Filters` | `PartStockBrowseFilters` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:35` |

### PartStockConditionRequest

基类/形式：`: PartManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Filters` | `PartStockBrowseFilters` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:40` |

### PartStockInRequest

基类/形式：`: PartManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `OperationId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:46` |
| `ModelId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:47` |
| `NameId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:48` |
| `NewOrOld` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:49` |
| `NowStock` | `string` | `"0"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:50` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:51` |
| `SeriesNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:52` |
| `Remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:53` |
| `Captcha` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:54` |
| `PartsName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:55` |
| `PartsNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:56` |
| `SystemName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:57` |
| `SystemUnit` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:58` |
| `ProducerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:59` |
| `ProducerModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:60` |
| `ProducerPn` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:61` |
| `Source` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:62` |
| `PartsClass` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:63` |
| `Abstract` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:64` |
| `Quantity` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:65` |
| `StoreHouse` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:66` |
| `Address` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:67` |
| `PartsStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:68` |
| `PartsOwner` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:69` |
| `CmcPart` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:70` |
| `Bu` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:71` |
| `SeriesNoOld` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:72` |
| `CaptchaOld` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:73` |

### PartStockOutRequest

基类/形式：`: PartManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `OperationId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:79` |
| `Type` | `string` | `"lend"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:80` |
| `Customer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:81` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:82` |
| `Receiver` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:83` |
| `ReceiveUnit` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:84` |
| `Memos` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:85` |
| `AppId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:86` |
| `Parts` | `List<PartStockOutItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:87` |

### PartStockOutItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `NameId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:92` |
| `PartsName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:93` |
| `PartsNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:94` |
| `Quantity` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:95` |
| `AppDetailId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:96` |

### PartStockEditRequest

基类/形式：`: PartManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `OperationId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:102` |
| `NameId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:103` |
| `Changes` | `Dictionary<string, string>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:104` |
| `StockTakingResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:105` |

### PartStockAttachmentRequest

基类/形式：`: PartManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `NameId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:110` |
| `AttachmentId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:111` |

### PartModelSearchRequest

基类/形式：`: PartManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:116` |
| `Selector` | `string` | `"PartsName"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:117` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:118` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:119` |

### PartModelRequest

基类/形式：`: PartManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:124` |

### PartStockIdentifierRequest

基类/形式：`: PartManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Selector` | `string` | `"SC"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:129` |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:130` |

### PartsBrowseFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:135` |
| `BU` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:136` |
| `Partgrp` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:137` |
| `PartsName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:138` |

### PartStockBrowseFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PartsSelecter` | `string` | `"PartsNo"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:143` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:144` |
| `SNSelecter` | `string` | `"CAPTCHA"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:145` |
| `SNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:146` |
| `SystemName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:147` |
| `UnitName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:148` |
| `StockStatus` | `string` | `"All"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:149` |
| `StoreHouse` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:150` |
| `Address` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:151` |
| `Owner` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:152` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:153` |
| `Abstract` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:154` |
| `DateFrom` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:155` |
| `DateTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:156` |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:157` |

### PartsBrowseItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:162` |
| `Partgrp` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:163` |
| `PARTCODE` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:164` |
| `BU` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:165` |
| `PartsName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:166` |
| `PartsNo_TMSC` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:167` |
| `SupplyStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:168` |
| `RepairStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:169` |
| `RMBPrice1` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:171` |
| `RMBRepair1` | `decimal?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:172` |
| `SystemName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:173` |
| `SystemUnit` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:174` |

### PartsSearchOptionsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `BuOptions` | `IReadOnlyList<PartOption>` | `Array.Empty<PartOption>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:179` |

### PartStockSearchOptionsResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SystemNameOptions` | `IReadOnlyList<PartOption>` | `Array.Empty<PartOption>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:184` |
| `UnitNameOptions` | `IReadOnlyList<PartOption>` | `Array.Empty<PartOption>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:185` |
| `StoreHouseOptions` | `IReadOnlyList<PartOption>` | `Array.Empty<PartOption>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:186` |
| `AddressOptions` | `IReadOnlyList<PartOption>` | `Array.Empty<PartOption>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:187` |
| `OwnerOptions` | `IReadOnlyList<PartOption>` | `Array.Empty<PartOption>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:188` |
| `StatusOptions` | `IReadOnlyList<PartOption>` | `Array.Empty<PartOption>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:189` |
| `AbstractOptions` | `IReadOnlyList<PartOption>` | `Array.Empty<PartOption>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:190` |

### PartOption

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Value` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:195` |
| `Label` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:196` |

### PartStockBrowseItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `NameId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:201` |
| `PartsName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:202` |
| `PartsNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:203` |
| `SeriesNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:204` |
| `CAPTCHA` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:205` |
| `SystemName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:206` |
| `SystemUnit` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:207` |
| `Owner` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:208` |
| `StoreHouse` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:209` |
| `Address` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:210` |
| `NowStock` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:211` |
| `LastStock` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:212` |
| `Abstract` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:213` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:214` |
| `Memos1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:215` |
| `LastStock1` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:216` |
| `Picture` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:217` |

### PartsDetailResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Detail` | `PartsDetailItem` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:222` |
| `Attachments` | `IReadOnlyList<PartsAttachmentItem>` | `Array.Empty<PartsAttachmentItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:223` |
| `UsedItems` | `IReadOnlyList<PartsUsedItem>` | `Array.Empty<PartsUsedItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:224` |
| `LogItems` | `IReadOnlyList<PartsLogItem>` | `Array.Empty<PartsLogItem>()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:225` |

### PartsDetailItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `NameId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:230` |
| `PartsName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:231` |
| `PartsNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:232` |
| `SeriesNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:233` |
| `CAPTCHA` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:234` |
| `BU` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:235` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:236` |
| `NowStock` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:237` |
| `LastStock` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:238` |
| `Abstract` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:239` |
| `Class` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:240` |
| `StoreHouse` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:241` |
| `Address` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:242` |
| `BelongTo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:243` |
| `CMCPart` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:244` |
| `SystemName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:245` |
| `SystemUnit` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:246` |
| `ProducerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:247` |
| `ProducerModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:248` |
| `ProducerPN` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:249` |
| `Source` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:250` |
| `Memos` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:251` |
| `Description` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:252` |
| `Label` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:253` |
| `Note` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:254` |
| `StockTakingResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:255` |

### PartsAttachmentItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:260` |
| `FileType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:261` |
| `FileName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:262` |
| `Location` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:263` |
| `DownloadUrl` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:264` |
| `Checked` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:265` |
| `UploadTime` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:266` |
| `Uploader` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:267` |

### PartsUsedItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:272` |
| `DeliverNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:273` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:274` |
| `Engineer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:275` |
| `PartsName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:276` |
| `PartsNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:277` |
| `NameId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:278` |
| `Qty` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:279` |
| `OffsetType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:280` |
| `DeliverDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:281` |
| `CustomerSignTime` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:282` |
| `UseConfirmDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:283` |
| `ReturnDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:284` |
| `OffsetDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:285` |

### PartsLogItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:290` |
| `DeliverID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:291` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:292` |
| `Worker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:293` |
| `Date` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:294` |
| `DocumentType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:295` |
| `DocumentNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:296` |
| `Summary` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:297` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:298` |
| `Provider` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:299` |
| `Action` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:300` |
| `Owner` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:301` |

## PartStockOperationContracts.cs

### PartStockOperationOptions

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `CanOut` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:5` |
| `CanDeleteAttachment` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:6` |
| `StoreHouses` | `IReadOnlyList<PartOption>` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:7` |
| `Abstracts` | `IReadOnlyList<PartOption>` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:8` |
| `Receivers` | `IReadOnlyList<PartOption>` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:9` |

### PartStockOutSearchRequest

基类/形式：`: PartManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Keyword` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:14` |
| `CustomerId` | `string` | `"select"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:15` |
| `AppId` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:16` |

### PartStockApplyOption

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:21` |
| `RefNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:22` |
| `CustomerName` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:23` |
| `Label` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:24` |

### PartStockIdentifierCheckRequest

基类/形式：`: PartManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `NameId` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:29` |
| `SeriesNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:30` |
| `Captcha` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:31` |

### PartStockIdentifierCheckResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SeriesNoExists` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:36` |
| `CaptchaExists` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:37` |

### PartStockAttachmentsSaveRequest

基类/形式：`: PartManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `NameId` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:42` |
| `Tokens` | `List<string>` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:43` |

### PartStockStagedAttachment

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `FileName` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:48` |
| `FileType` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:49` |
| `Location` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:50` |
| `Token` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:51` |

### PartStockDownloadFile

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Path` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:54` |
| `FileName` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:54` |

### PartModelOption

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ID` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:58` |
| `Label` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:59` |
| `PartsName` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:60` |
| `PartsNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:61` |
| `SystemName` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:62` |
| `SystemUnit` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:63` |
| `Modality` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:64` |

### PartStockLookupResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `NameId` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:69` |
| `PartsName` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:70` |
| `PartsNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:71` |
| `SeriesNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:72` |
| `CAPTCHA` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:73` |
| `SystemName` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:74` |
| `SystemUnit` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:75` |
| `Bu` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:76` |
| `ProducerName` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:77` |
| `ProducerModel` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:78` |
| `ProducerPn` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:79` |
| `Source` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:80` |
| `Address` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:81` |
| `Remarks` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:82` |
| `StoreHouse` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:83` |
| `CMCPart` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:84` |
| `PartsOwner` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:85` |
| `PartsClass` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:86` |
| `Abstract` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:87` |
| `Status` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:88` |
| `NowStock` | `int?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:89` |
| `LastStock` | `int?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartStockOperationContracts.cs:90` |

## PartsApplyContracts.cs

### PartsApplyRepairCandidate

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `AppId` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsApplyContracts.cs:23` |
| `RefNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsApplyContracts.cs:24` |
| `ApplicantName` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsApplyContracts.cs:25` |
| `ApplyDate` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsApplyContracts.cs:26` |
| `DetailCount` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsApplyContracts.cs:27` |

### PartsApplyPendingResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Exists` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsApplyContracts.cs:32` |
| `RepairCandidate` | `PartsApplyRepairCandidate?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsApplyContracts.cs:33` |

### PartsApplyStagedAttachment

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `FileName` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsApplyContracts.cs:38` |
| `FileType` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsApplyContracts.cs:39` |
| `Location` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsApplyContracts.cs:40` |
| `Url` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsApplyContracts.cs:41` |
| `Token` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsApplyContracts.cs:42` |

## PartsDeliverBrowseContracts.cs

### PartsDeliverBrowseRequest

基类/形式：`: SessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:5` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:6` |
| `Filters` | `PartsDeliverBrowseFilters?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:7` |

### PartsDeliverOptionsRequest

基类/形式：`: SessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Area` | `string` | `"All"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:12` |

### PartsDeliverBrowseFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PartsSelector` | `string` | `"PartsNo"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:17` |
| `Name` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:18` |
| `SnSelector` | `string` | `"CAPTCHA"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:19` |
| `SerialNumber` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:20` |
| `Area` | `string` | `"All"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:21` |
| `Worker` | `string` | `"All"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:22` |
| `CustomerName` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:23` |
| `Models` | `string[]` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:24` |
| `Statuses` | `string[]` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:25` |
| `RefNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:26` |
| `DeliveryNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:27` |
| `OutDateFrom` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:28` |
| `OutDateTo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:29` |
| `WriteoffDateFrom` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:30` |
| `WriteoffDateTo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:31` |
| `Delivered` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:32` |
| `Signed` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:33` |
| `Confirmed` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:34` |
| `Returned` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:35` |
| `ReturnSigned` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:36` |
| `WrittenOff` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:37` |

### PartsDeliverBrowseResult

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `List` | `List<PartsDeliverOrder>` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:42` |
| `TotalCount` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:43` |
| `TotalPartCount` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:44` |
| `PageNo` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:45` |
| `PageSize` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:46` |
| `HasMore` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:47` |

### PartsDeliverOrder

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `DeliveryNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:52` |
| `RefNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:53` |
| `CustomerName` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:54` |
| `ApparatusModel` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:55` |
| `Area` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:56` |
| `Applicant` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:57` |
| `Parts` | `List<PartsDeliverRow>` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:58` |

### PartsDeliverRow

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `NameId` | `int?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:63` |
| `PartsName` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:64` |
| `PartsNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:65` |
| `SeriesNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:66` |
| `Captcha` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:67` |
| `Qty` | `int?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:68` |
| `Operator` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:69` |
| `Status` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:70` |
| `OutDate` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:71` |
| `DeliveryDate` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:72` |
| `SignDate` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:73` |
| `ConfirmDate` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:74` |
| `ReturnDate` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:75` |
| `ReturnSignDate` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:76` |
| `WriteoffDate` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:77` |
| `Memos` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:78` |
| `StoreHouse` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:79` |
| `Address` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:80` |
| `NowStock` | `int?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:81` |
| `LastStock` | `int?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:82` |
| `AppId` | `int?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:83` |
| `AppDetailId` | `int?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:84` |
| `Hso` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:85` |

### PartsDeliverSearchOptions

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Areas` | `IReadOnlyList<string>` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:90` |
| `Workers` | `IReadOnlyList<PartsDeliverWorkerOption>` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:91` |
| `Models` | `IReadOnlyList<string>` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:92` |

### PartsDeliverWorkerOption

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Value` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:97` |
| `Label` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:98` |

## PartsDeliverOperationContracts.cs

### PartsDeliverOperationRequest

基类/形式：`: SessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:5` |
| `DeliveryNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:6` |

### PartsDeliverShipmentRequest

基类/形式：`: PartsDeliverOperationRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ExpectedVersion` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:11` |
| `Receiver` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:12` |
| `Way` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:13` |
| `Date` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:14` |
| `Company` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:15` |
| `BoxCount` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:16` |
| `ExpectedDate` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:17` |
| `TrackingNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:18` |
| `Contact` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:19` |
| `Phone` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:20` |
| `Memo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:21` |
| `Sender` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:22` |

### PartsDeliverReturnReceiptRequest

基类/形式：`: PartsDeliverOperationRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Items` | `List<PartsDeliverReceiptItem>` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:27` |

### PartsDeliverReceiptItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `DetailId` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:32` |
| `NameId` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:33` |
| `ExpectedVersion` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:34` |
| `Status` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:35` |
| `Memo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:36` |

### PartsDeliverWriteoffRequest

基类/形式：`: PartsDeliverOperationRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `DetailId` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:41` |
| `NameId` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:42` |
| `ExpectedVersion` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:43` |
| `Quantity` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:44` |
| `Summary` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:45` |
| `Status` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:46` |
| `StoreHouse` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:47` |
| `Address` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:48` |
| `Memo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:49` |

### PartsDeliverOperationDetail

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:54` |
| `DeliveryNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:55` |
| `Applicant` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:56` |
| `ReadOnly` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:57` |
| `DisabledReason` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:58` |
| `CanShip` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:59` |
| `CanReceive` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:60` |
| `CanWriteoff` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:61` |
| `Shipment` | `PartsDeliverShipmentData` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:62` |
| `Parts` | `List<PartsDeliverOperationPart>` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:63` |
| `StoreHouses` | `IReadOnlyList<PartsDeliverStoreHouseOption>` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:64` |
| `Summaries` | `IReadOnlyList<string>` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:65` |
| `Statuses` | `IReadOnlyList<string>` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:66` |
| `ReceiptStatuses` | `IReadOnlyList<string>` | `[]` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:67` |

### PartsDeliverShipmentData

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Version` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:72` |
| `Receiver` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:73` |
| `Way` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:74` |
| `Date` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:75` |
| `Company` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:76` |
| `BoxCount` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:77` |
| `ExpectedDate` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:78` |
| `TrackingNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:79` |
| `Contact` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:80` |
| `Phone` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:81` |
| `Memo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:82` |
| `Sender` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:83` |
| `Inputer` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:84` |
| `InputTime` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:85` |

### PartsDeliverOperationPart

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `DetailId` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:90` |
| `NameId` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:91` |
| `Version` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:92` |
| `PartsName` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:93` |
| `PartsNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:94` |
| `SeriesNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:95` |
| `Captcha` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:96` |
| `Quantity` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:97` |
| `StoreHouse` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:98` |
| `Address` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:99` |
| `StockStatus` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:100` |
| `NowStock` | `int?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:101` |
| `LastStock` | `int?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:102` |
| `UsageStatus` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:103` |
| `ReturnDate` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:104` |
| `ReturnSender` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:105` |
| `ReceiptStatus` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:106` |
| `ReceiptMemo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:107` |
| `ReceiptActor` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:108` |
| `ReceiptDate` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:109` |
| `WriteoffSummary` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:110` |
| `WriteoffMemo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:111` |
| `WriteoffActor` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:112` |
| `WriteoffDate` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:113` |
| `CanReceive` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:114` |
| `CanWriteoff` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:115` |
| `DisabledReason` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:116` |

### PartsDeliverStoreHouseOption

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Value` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:119` |
| `Label` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:119` |

### PartsDeliverSaveResult

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `NoOp` | `bool` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:120` |
| `Message` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverOperationContracts.cs:120` |

## PartsDoaContracts.cs

### PartsDoaRequest

基类/形式：`: SessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:7` |
| `DeliveryNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:8` |
| `AppDetailId` | `int?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:9` |

### PartsDoaListRequest

基类/形式：`: SessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:13` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:14` |
| `Keyword` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:15` |
| `RefNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:16` |

### PartsDoaSaveRequest

基类/形式：`: PartsDoaRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Section` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:20` |
| `Values` | `Dictionary<string,string?>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:21` |

### PartsDoaUploadRequest

基类/形式：`: PartsDoaRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `File` | `IFormFile?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:25` |
| `OriginalName` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:26` |

### PartsDoaReportRequest

基类/形式：`: PartsDoaRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Values` | `Dictionary<string,string?>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:31` |

### PartsDoaReportFile

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `FileName` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:33` |
| `FileType` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:33` |
| `ContentBase64` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:33` |

### PartsDoaField

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Key` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:34` |
| `Label` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:34` |
| `Type` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:34` |
| `MaxLength` | `int` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:34` |
| `ReadOnly` | `bool` | `false` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:34` |
| `Options` | `IReadOnlyList<string>?` | `null` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:34` |

### PartsDoaSection

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Key` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:36` |
| `Title` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:36` |
| `Fields` | `IReadOnlyList<PartsDoaField>` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:36` |

### PartsDoaDetail

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:37` |
| `IsNew` | `bool` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:37` |
| `Sections` | `IReadOnlyList<PartsDoaSection>` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:37` |
| `Values` | `IDictionary<string,object?>` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:37` |
| `Attachments` | `IReadOnlyList<PartsDoaAttachment>` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:38` |

### PartsDoaAttachment

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:39` |
| `FileName` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:39` |
| `Url` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:39` |
| `IsImage` | `bool` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDoaContracts.cs:39` |

## PartsRepairContracts.cs

### PartsRepairFilters

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PartsSelector` | `string` | `"PartsNo"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:5` |
| `Name` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:6` |
| `SnSelector` | `string` | `"CAPTCHA"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:7` |
| `SNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:8` |
| `Worker` | `string` | `"All"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:9` |
| `Status` | `string` | `"All"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:10` |
| `DateFrom` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:11` |
| `DateTo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:12` |
| `Keyword` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:13` |

### PartsRepairRequest

基类/形式：`: PartManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:18` |
| `NameId` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:19` |
| `PddId` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:20` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:21` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:22` |
| `Filters` | `PartsRepairFilters` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:23` |

### PartsRepairSaveRequest

基类/形式：`: PartsRepairRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Field` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:28` |
| `Html` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:29` |
| `ProcessId` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:30` |
| `Result` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:31` |
| `RepairDate` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:32` |

### PartsRepairItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:37` |
| `NameId` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:38` |
| `PddId` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:39` |
| `PartsName` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:40` |
| `PartsNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:41` |
| `SeriesNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:42` |
| `Captcha` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:43` |
| `Status` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:44` |
| `Memos` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:45` |
| `PartResult` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:46` |
| `Worker` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:47` |
| `StartDate` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:48` |
| `EndDate` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:49` |
| `Recoder` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:50` |
| `RecodeDate` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:51` |
| `Appearance` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:52` |
| `Fault` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:53` |
| `Test` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:54` |
| `Analysis` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:55` |

### PartsRepairProcessItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:60` |
| `Result` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:61` |
| `Worker` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:62` |
| `RepairDate` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:63` |
| `RecodeDate` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:64` |
| `Detail` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:65` |
| `CanEdit` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:66` |

### PartsRepairHistoryItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:71` |
| `DeliverId` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:72` |
| `RefNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:73` |
| `Worker` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:74` |
| `Date` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:75` |
| `DocumentType` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:76` |
| `DocumentNo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:77` |
| `Summary` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:78` |
| `Memo` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:79` |
| `Provider` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:80` |
| `Action` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:81` |
| `Responsible` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:82` |

### PartsRepairPage<T>

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `List` | `List<T>` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:85` |
| `TotalCount` | `int` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:85` |
| `PageNo` | `int` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:85` |
| `PageSize` | `int` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:85` |
| `HasMore` | `bool` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:85` |

## QuickApplyContracts.cs

### QuickApplySessionRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:5` |

### EmployeeDirectoryBrowseRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:10` |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:11` |
| `SortBy` | `string` | `"login"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:12` |
| `SortDirection` | `string` | `"asc"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:13` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:14` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:15` |

### EmployeeDirectoryProfileRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:20` |
| `Login` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:21` |

### CalendarEventsRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:26` |
| `Login` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:27` |
| `Start` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:28` |
| `End` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:29` |
| `Year` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:30` |
| `Month` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:31` |

### CalendarEntriesByDateRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:36` |
| `Date` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:37` |

### CalendarSaveRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:42` |
| `StrID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:43` |
| `StrDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:44` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:45` |
| `Login` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:46` |
| `Address` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:47` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:48` |
| `Workstatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:49` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:50` |
| `WorkAddress` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:51` |
| `Report` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:52` |
| `Plan` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:53` |
| `Note` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:54` |
| `CalendarDates` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:55` |
| `EditorNew` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:56` |
| `Result` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:57` |
| `IsLocal` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:58` |

### CalendarStatsRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:63` |
| `StartDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:64` |
| `EndDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:65` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/QuickApplyContracts.cs:66` |

## ReceiptDetailContracts.cs

### ReceiptPageRequest

基类/形式：`: FinanceManagementSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReceiptDetailContracts.cs:5` |
| `Kind` | `string` | `"logs"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReceiptDetailContracts.cs:6` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReceiptDetailContracts.cs:7` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReceiptDetailContracts.cs:8` |

### ReceiptPageSaveRequest

基类/形式：`: ReceiptPageRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Action` | `string` | `"edit"` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReceiptDetailContracts.cs:13` |
| `ChildId` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReceiptDetailContracts.cs:14` |
| `Revision` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReceiptDetailContracts.cs:15` |
| `Values` | `Dictionary<string, string>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReceiptDetailContracts.cs:16` |
| `Items` | `List<ChargesReceiptLine>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReceiptDetailContracts.cs:17` |
| `KeepCustomerInfo` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReceiptDetailContracts.cs:18` |

### ReceiptPageUploadRequest

基类/形式：`: ReceiptPageRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `File` | `IFormFile?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReceiptDetailContracts.cs:23` |
| `OriginalFileName` | `string` | `""` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReceiptDetailContracts.cs:24` |

### ReceiptPageActor

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Login` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReceiptDetailContracts.cs:27` |
| `Name` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReceiptDetailContracts.cs:27` |
| `Authority` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReceiptDetailContracts.cs:27` |

### ReceiptPageField

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Key` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReceiptDetailContracts.cs:28` |
| `Label` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReceiptDetailContracts.cs:28` |
| `Value` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReceiptDetailContracts.cs:28` |

### ReceiptPageCard

基类/形式：`位置record参数`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReceiptDetailContracts.cs:29` |
| `Title` | `string` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReceiptDetailContracts.cs:29` |
| `Fields` | `IReadOnlyList<ReceiptPageField>` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReceiptDetailContracts.cs:29` |
| `Values` | `Dictionary<string, string>` | `未显式初始化` | `` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReceiptDetailContracts.cs:29` |

## ReviewConfirmationContracts.cs

### ManagerDispatchSessionRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:8` |

### ManagerDispatchListRequest

基类/形式：`: ManagerDispatchSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:13` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:14` |

### ManagerDispatchDetailRequest

基类/形式：`: ManagerDispatchSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `CCNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:19` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:20` |

### CreateManagerDispatchRefNoRequest

基类/形式：`: ManagerDispatchSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `DispatchResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:25` |
| `BU` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:26` |
| `OriRefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:27` |
| `RepairSource` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:28` |
| `ModelType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:29` |

### GetWorkersByAreaRequest

基类/形式：`: ManagerDispatchSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:34` |

### ChargesAuditWorkerOptionItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Name` | `string` | `string.Empty` | `name` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:41` |
| `Login` | `string` | `string.Empty` | `login` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:44` |
| `Department` | `string` | `string.Empty` | `department` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:47` |

### ValidateWorkerDispatchRequest

基类/形式：`: ManagerDispatchSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Login` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:52` |

### ManagerDispatchRelatedRequest

基类/形式：`: ManagerDispatchSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `DispatchTypes` | `List<string>?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:57` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:58` |
| `PageSize` | `int` | `50` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:59` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:60` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:61` |

### SaveManagerDispatchRequest

基类/形式：`: ManagerDispatchSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:66` |
| `CCNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:67` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:68` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:69` |
| `BU` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:70` |
| `OriRefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:71` |
| `ModelSeries` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:72` |
| `RepairSource` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:73` |
| `xmCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:74` |
| `DispatchResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:75` |
| `DispatchDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:76` |
| `AdviceWorkHours` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:77` |
| `DispatchWorker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:78` |
| `DispatchRemarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:79` |
| `DispatchWorker_login` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:80` |

### ManagerDispatchListItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `CCNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:85` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:86` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:87` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:89` |

### ManagerDispatchDetailItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `CCNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:94` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:95` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:96` |
| `BU` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:97` |
| `OriRefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:98` |
| `ModelSeries` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:99` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:100` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:101` |
| `faultdescribe` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:106` |
| `expertadvice` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:107` |
| `remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:108` |
| `RepairSource` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:109` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:114` |
| `City` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:115` |
| `PersonInChargeSales` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:116` |
| `PersonInChargeSales_login` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:117` |
| `SWO` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:118` |
| `faultdate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:120` |
| `faultproperties` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:126` |
| `xmCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:129` |

### DepartmentOptionItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:134` |
| `Department` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:135` |
| `BU` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:136` |

### WorkerOptionItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Login1` | `string` | `string.Empty` | `login1` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:142` |
| `WorkerName` | `string` | `string.Empty` | `name` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:145` |

### ReviewHistoryPage<T>

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `List` | `IReadOnlyList<T>` | `Array.Empty<T>()` | `list` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:154` |
| `TotalCount` | `int` | `未显式初始化` | `totalCount` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:156` |
| `PageNo` | `int` | `未显式初始化` | `pageNo` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:158` |
| `PageSize` | `int` | `未显式初始化` | `pageSize` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:160` |
| `Stats` | `ReviewReceiptHistoryStats?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:165` |

### ReviewReceiptHistoryStats

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `TotalAmount` | `decimal` | `未显式初始化` | `totalAmount` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:171` |
| `PaidAmount` | `decimal` | `未显式初始化` | `paidAmount` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:173` |

### ReviewConfirmationSessionRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:180` |

### PartsAuditListRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `FilterMode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:185` |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:186` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:187` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:188` |

### PartsAuditDetailRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:193` |
| `AppID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:194` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:195` |

### PartsAuditHistoryRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:200` |
| `AppID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:201` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:202` |
| `HistoryFilters` | `List<string>?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:203` |

### PartsAuditChargeHistoryRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:208` |
| `AppID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:209` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:210` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:211` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:212` |

### SavePartsAuditRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ExpectedAuditSequence` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:217` |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:218` |
| `AppID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:219` |
| `AuditResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:220` |
| `AuditAdvice` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:221` |
| `AuditOpinion` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:222` |
| `CompanyOpinion` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:223` |
| `Opinion` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:224` |
| `AuditRemark` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:225` |
| `Remark` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:226` |
| `Remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:227` |

### ContractAuditListRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `FilterMode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:232` |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:233` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:234` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:235` |

### ContractAuditDetailRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:240` |
| `ContractId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:241` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:242` |

### ContractAuditHistoryRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:247` |
| `PageSize` | `int` | `50` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:248` |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:249` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:250` |

### SaveContractAuditRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:255` |
| `ContractId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:256` |
| `ExpectedAuditSequence` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:258` |
| `AuditResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:259` |
| `AuditAdvice` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:260` |
| `AuditOpinion` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:261` |
| `CompanyOpinion` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:262` |
| `AuditRemark` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:263` |
| `Remark` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:264` |
| `Remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:265` |

### SaveContractFinanceProjectRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:270` |
| `ContractId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:271` |
| `FinanceProject` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:272` |
| `FinanceProjectCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:273` |
| `FinanceProjectName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:274` |
| `OriginalFinanceProjectCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:275` |

### PaymentAuditListRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `FilterMode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:280` |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:281` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:282` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:283` |

### PaymentAuditDetailRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:288` |
| `PaymentId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:289` |

### SavePaymentAuditRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:294` |
| `PaymentId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:295` |
| `AuditResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:296` |
| `AuditAdvice` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:297` |
| `AuditOpinion` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:298` |
| `Remark` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:299` |
| `Remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:300` |

### PurchaseAuditListRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `FilterMode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:305` |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:306` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:307` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:308` |

### PurchaseAuditDetailRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:313` |
| `PAID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:314` |

### PurchaseAuditHistoryRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:319` |
| `PAID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:320` |

### SavePurchaseAuditRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:325` |
| `PAID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:326` |
| `AuditSequence` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:327` |
| `AuditResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:328` |
| `AdultResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:329` |
| `AuditAdvice` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:330` |
| `AdultAdvice` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:331` |
| `AuditOpinion` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:332` |
| `CompanyOpinion` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:333` |
| `Opinion` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:334` |
| `AuditRemark` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:335` |
| `Remark` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:336` |
| `Remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:337` |
| `Applyer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:338` |

### LeaveAuditListRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `FilterMode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:344` |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:345` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:346` |
| `PageSize` | `int` | `50` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:347` |

### LeaveAuditDetailRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:352` |
| `StrID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:353` |

### LeaveAuditHistoryRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:358` |
| `StrID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:359` |

### LeaveAuditAttachmentsRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:364` |
| `StrID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:365` |

### LeaveAuditAreaViewRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `MyArea` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:370` |
| `Annual` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:371` |

### LeaveAuditHistoryViewRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ApplyLogin` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:376` |
| `Annual` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:377` |

### SaveLeaveAuditRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:382` |
| `StrID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:383` |
| `AuditSequence` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:384` |
| `Sequence` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:385` |
| `AuditResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:386` |
| `AuditAdvice` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:387` |
| `Advice` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:388` |
| `AuditOpinion` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:389` |
| `Remark` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:390` |
| `Remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:391` |
| `Class` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:392` |
| `Days` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:393` |
| `StarDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:394` |
| `EndDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:395` |
| `ApplyLogin` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:396` |

### NoServiceAuditListRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:401` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:402` |

### NoServiceAuditDetailRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:407` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:408` |

### NoServiceAuditHistoryRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:413` |
| `PageSize` | `int` | `50` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:414` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:415` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:416` |

### GetNoServiceVisitPlanRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:425` |

### SaveNoServiceAuditRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:430` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:431` |
| `AuditResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:432` |
| `AuditAdvice` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:433` |
| `AuditOpinion` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:434` |
| `CompanyOpinion` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:435` |
| `AuditRemark` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:436` |
| `Remark` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:437` |
| `Remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:438` |
| `FinanceProject` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:439` |
| `FinanceProjectId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:440` |
| `FinanceProjectCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:441` |
| `FinanceProjectName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:442` |
| `OriginalFinanceProjectCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:443` |

### NoChargeAuditListRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:448` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:449` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:450` |

### NoChargeAuditDetailRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:455` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:456` |

### SaveNoChargeAuditRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:461` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:462` |

### ChargesAuditListRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:467` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:468` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:469` |

### ChargesAuditDetailRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:474` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:475` |
| `AuditTab` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:476` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:477` |

### ChargesAuditPartsRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:482` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:483` |
| `AuditTab` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:484` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:485` |

### ChargesAuditSubmitHistoryRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:490` |
| `PageSize` | `int` | `50` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:491` |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:492` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:493` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:494` |

### ChargesAuditReceiptHistoryRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:499` |
| `PageSize` | `int` | `50` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:500` |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:501` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:502` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:503` |

### ChargesAuditPartSaveItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:508` |
| `ManageNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:509` |
| `Price` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:510` |

### SaveChargesAuditRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:515` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:516` |
| `AuditTab` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:517` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:518` |
| `ManHourFee` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:519` |
| `PartsFee` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:520` |
| `TravelFee` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:521` |
| `OtherFee` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:522` |
| `FinanceProject` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:523` |
| `FinanceProjectCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:524` |
| `FinanceProjectName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:525` |
| `FeeStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:526` |
| `ManagerAdvice` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:527` |
| `PersonInCharge` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:528` |
| `Note` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:529` |
| `Remark` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:530` |
| `Remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:531` |
| `SWO` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:532` |
| `Parts` | `List<ChargesAuditPartSaveItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:533` |

### VisitPlanAuditListRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Keyword` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:538` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:539` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:540` |

### VisitPlanAuditDetailRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:545` |

### VisitPlanAuditHistoryRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:550` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:551` |

### VisitPlanAuditFpHistoryRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:556` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:557` |

### SaveVisitPlanAuditRequest

基类/形式：`: ReviewConfirmationSessionRequest`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:562` |
| `AuditResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:563` |
| `AuditAdvice` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:564` |
| `CompanyOpinion` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:565` |
| `AuditOpinion` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:566` |
| `Opinion` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:567` |
| `AuditRemark` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:568` |
| `Remark` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:569` |
| `Remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:570` |
| `PlanStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:571` |

### ReviewFinanceProjectOptionItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:576` |
| `Code` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:577` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:578` |
| `Label` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:579` |
| `Value` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:580` |

### ReviewTimelineItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:585` |
| `Title` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:586` |
| `Time` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:587` |
| `Operator` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:588` |
| `Content` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:589` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:590` |
| `PeriodicalTarget` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:591` |
| `RecoderDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:592` |
| `ScheduleDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:593` |
| `CloseDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:594` |
| `ScheduleInfo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:595` |
| `ScheduleObjective` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:596` |
| `AuditAdvice` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:597` |
| `ScheduleResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:598` |
| `SchedulePlan` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:599` |
| `PlanStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:600` |

### NoServiceAuditHistoryItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:605` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:606` |
| `RequestBy` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:607` |
| `ServiceType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:608` |
| `RequestDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:609` |
| `WorkContent` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:610` |
| `AuditResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:611` |
| `AuditDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:612` |
| `Auditor` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:613` |
| `FinishDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:614` |

### PartsAuditListItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `AppID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:619` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:620` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:621` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:622` |
| `Applier` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:623` |
| `ApplyDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:624` |
| `AuditSequence` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:625` |
| `Auditor` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:626` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:627` |

### PartsAuditDetailItem

基类/形式：`: PartsAuditListItem`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:632` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:633` |
| `AuditResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:634` |
| `AuditOpinion` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:635` |
| `ShippingAddress` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:636` |
| `Receiver` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:637` |
| `ReceiverPhone` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:638` |
| `ShippingMethod` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:639` |
| `ExpectedArrivalTime` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:640` |
| `Device` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:641` |
| `SeriesNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:642` |
| `TroubleDescription` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:643` |
| `Remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:644` |
| `WeekendSupplement` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:645` |

### PartsAuditPartItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PartsName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:650` |
| `PartsNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:651` |
| `Qty` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:652` |

### PartsAuditFlowItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:657` |
| `AuditSequence` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:658` |
| `AuditTime` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:659` |
| `AuditResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:660` |
| `AuditOpinion` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:661` |
| `Auditor` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:662` |

### PartsAuditHistoryItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:667` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:668` |
| `Engineer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:669` |
| `PartsName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:670` |
| `PartsNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:671` |
| `SeriesNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:672` |
| `Captcha` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:673` |
| `WriteOffType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:674` |
| `ReceiveDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:675` |
| `WriteOffDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:676` |

### PartsAuditChargeHistoryItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:681` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:682` |
| `Recorder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:683` |
| `RecorderDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:684` |
| `FinanceConfirmDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:685` |
| `ManagerConfirmDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:686` |
| `Note` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:687` |
| `FeeSum` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:688` |
| `InvoiceAmount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:689` |
| `ReceivedAmount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:690` |

### PartsAuditDetailResponse

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Detail` | `PartsAuditDetailItem` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:695` |
| `Parts` | `List<PartsAuditPartItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:696` |
| `AuditFlow` | `List<PartsAuditFlowItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:697` |

### ContractAuditListItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:702` |
| `ContractId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:703` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:704` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:705` |
| `EndCustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:706` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:707` |
| `ContractClass` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:708` |
| `ContractType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:709` |
| `Amount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:710` |
| `SignWorker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:711` |
| `SignDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:712` |
| `AuditSequence` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:713` |
| `Auditor` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:714` |
| `AuditorLogin` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:715` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:716` |
| `FinanceProject` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:717` |
| `FinanceProjectCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:718` |

### ContractAuditDetailItem

基类/形式：`: ContractAuditListItem`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Company` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:723` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:724` |
| `PersonInChargeSales` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:725` |
| `SignedBy` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:726` |
| `BeginDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:727` |
| `EndDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:728` |
| `Maintenance` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:729` |
| `SpecialItem` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:730` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:731` |

### PaymentAuditListItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PaymentId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:736` |
| `RefNoID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:737` |
| `Customer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:738` |
| `PurchaseType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:739` |
| `Deadline` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:740` |
| `PaymentType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:741` |
| `ApplyAmount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:742` |
| `Recoder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:743` |
| `FKArea` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:744` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:745` |
| `AdultWorker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:746` |
| `AdultResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:747` |
| `AdultAdvice` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:748` |
| `Remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:749` |
| `RecoderDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:750` |
| `AcceptName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:751` |
| `AcceptBank` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:752` |
| `AcceptAccount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:753` |

### PurchaseAuditListItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `PAID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:762` |
| `Department` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:763` |
| `Applyer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:764` |
| `ApplyDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:765` |
| `ApplyType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:766` |
| `ApplyWay` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:767` |
| `ApplyStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:768` |
| `AuditStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:769` |
| `AuditSequence` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:770` |
| `Auditor` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:771` |
| `ApplyReason` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:772` |
| `ApplyArriveDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:773` |
| `ApplyNote` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:774` |
| `RecordDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:775` |
| `Recorder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:776` |

### PurchaseAuditCargoItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:785` |
| `CargoName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:786` |
| `CargoSpeci` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:787` |
| `Unit` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:788` |
| `Price` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:789` |
| `Amount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:790` |

### PurchaseAuditHistoryItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:795` |
| `AuditSequence` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:796` |
| `AuditStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:797` |
| `AuditResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:798` |
| `AuditAdvice` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:799` |
| `Auditor` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:800` |
| `AuditDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:801` |

### PurchaseAuditDetailResponse

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Detail` | `PurchaseAuditDetailItem` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:806` |
| `Items` | `List<PurchaseAuditCargoItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:807` |

### LeaveAuditListItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:813` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:814` |
| `Class` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:815` |
| `Days` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:816` |
| `Sequence` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:817` |
| `Auditor` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:818` |
| `StarDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:819` |
| `EndDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:820` |
| `Annual` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:821` |
| `ApplyDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:822` |
| `Remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:823` |
| `Login` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:824` |
| `MyArea` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:825` |
| `AuditStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:826` |
| `PhotoFile` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:827` |
| `Gender` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:828` |

### LeaveAuditHistoryItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:837` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:838` |
| `Sequence` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:839` |
| `AuditDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:840` |
| `AuditResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:841` |
| `Comments` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:842` |
| `Auditor` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:843` |
| `AuditLogin` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:844` |

### LeaveAuditAttachmentItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:849` |
| `FileName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:850` |
| `Location` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:851` |

### LeaveAuditAreaViewItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:856` |
| `Login` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:857` |
| `Name` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:858` |
| `Department` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:859` |
| `MyArea` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:860` |
| `Annual` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:861` |
| `Remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:862` |
| `Days` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:863` |
| `Class` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:864` |
| `ApplyStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:865` |
| `AuditStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:866` |
| `StarDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:867` |
| `EndDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:868` |
| `ApplyDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:869` |
| `PhotoFile` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:870` |
| `Gender` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:871` |

### NoServiceAuditListItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:876` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:877` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:878` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:879` |
| `RequesterBy` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:880` |
| `ServiceType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:881` |
| `RequestTime` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:882` |
| `WorkContent` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:883` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:884` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:885` |

### NoServiceAuditDetailItem

基类/形式：`: NoServiceAuditListItem`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `OriRefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:890` |
| `BU` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:891` |
| `RequestDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:892` |
| `Remarks` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:893` |
| `AuditResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:894` |
| `AuditOpinion` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:895` |
| `FinanceProject` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:896` |
| `FinanceProjectCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:897` |

### NoChargeAuditListItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:902` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:903` |
| `RequesterBy` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:904` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:905` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:906` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:907` |
| `BU` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:908` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:909` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:910` |
| `City` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:911` |
| `ServiceType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:912` |
| `RequestDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:913` |
| `JDEImportPerson` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:914` |
| `JDEImportDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:915` |
| `TroubleDescription` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:916` |
| `NoChargeReason` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:917` |

### NoChargeAuditDetailItem

基类/形式：`: NoChargeAuditListItem`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ConfirmUser` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:922` |
| `ConfirmDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:923` |

### ChargesAuditListResponse

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `AreaList` | `List<ChargesAuditListItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:928` |
| `FinanceList` | `List<ChargesAuditListItem>` | `new()` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:929` |
| `AreaCount` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:930` |
| `FinanceCount` | `int` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:931` |
| `PageNo` | `int` | `1` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:932` |
| `PageSize` | `int` | `20` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:933` |
| `AreaHasMore` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:934` |
| `FinanceHasMore` | `bool` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:935` |

### ChargesAuditListItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:940` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:941` |
| `Recorder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:942` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:943` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:944` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:945` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:946` |
| `BU` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:947` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:948` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:949` |
| `PersonInChargeSales` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:950` |
| `RecorderDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:951` |
| `ManHourFee` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:952` |
| `PartsFee` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:953` |
| `TravelFee` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:954` |
| `OtherFee` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:955` |
| `FeeSum` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:956` |
| `PersonInCharge` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:957` |
| `Note` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:958` |
| `FinanceProject` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:959` |
| `FinanceProjectCode` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:960` |
| `ManagerConfirm` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:961` |
| `ManagerConfirmDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:962` |
| `FinanceConfirm` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:963` |
| `FinanceConfirmDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:964` |
| `FeeStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:965` |
| `SWO` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:966` |

### ChargesAuditDetailItem

基类/形式：`: ChargesAuditListItem`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `ContractType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:971` |
| `UpdateDetail` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:972` |
| `InvoiceFlag` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:973` |

### ChargesAuditPartItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:978` |
| `PartsName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:979` |
| `PartsNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:980` |
| `ManageNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:981` |
| `Qty` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:982` |
| `Price` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:983` |
| `Cost` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:984` |

### ChargesAuditSubmitHistoryItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:989` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:990` |
| `ServiceType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:991` |
| `ChargeSource` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:992` |
| `JdeImported` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:993` |
| `JdeImportDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:994` |
| `JdeImportPerson` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:995` |
| `ConfirmPerson` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:996` |
| `ConfirmDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:997` |
| `ManHourFee` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:998` |
| `PartsFee` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:999` |
| `TravelFee` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1000` |
| `OtherFee` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1001` |
| `PersonInCharge` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1002` |
| `ManagerConfirm` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1003` |
| `FeeStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1004` |
| `ManagerConfirmDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1005` |
| `FinanceConfirm` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1006` |
| `FinanceConfirmDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1007` |
| `Note` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1008` |
| `InvoiceFlag` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1009` |
| `RequestDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1010` |

### ChargesAuditReceiptHistoryItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1015` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1016` |
| `UnitName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1017` |
| `Content` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1018` |
| `ApplyDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1019` |
| `ApplyWorker` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1020` |
| `InvoiceDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1021` |
| `InvoiceNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1022` |
| `Memo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1023` |
| `Summary` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1024` |
| `IncomeAmount` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1025` |

### VisitPlanAuditListItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1030` |
| `RefNo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1031` |
| `RequesterBy` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1032` |
| `CustomerName` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1033` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1034` |
| `PlanTime` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1035` |
| `ScheduleObjective` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1036` |
| `SApparatusID` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1037` |
| `Area` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1038` |

### VisitPlanAuditDetailItem

基类/形式：`: VisitPlanAuditListItem`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `GeneralTarget` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1043` |
| `PeriodicalTarget` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1044` |
| `RecoderDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1045` |
| `ScheduleInfo` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1046` |
| `ScheduleObjective` | `new string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1047` |
| `Region` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1048` |
| `City` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1049` |
| `HospitalProperty` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1050` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1051` |
| `BU` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1052` |
| `PersonInChargeSales` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1053` |
| `Recoder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1054` |
| `CompanyOpinion` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1055` |
| `AuditResult` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1056` |
| `PlanStatus` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1057` |

### VisitPlanAuditFpHistoryItem

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1062` |
| `PipelineId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1063` |
| `Status` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1064` |
| `PipelineClass` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1065` |
| `Progress` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1066` |
| `Producer` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1067` |
| `Type` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1068` |
| `ApparatusModel` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1069` |
| `ServiceType` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1070` |
| `TargetMonth` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1071` |
| `Benefit` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1072` |
| `TotalMcWithVat` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1073` |
| `StartDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1074` |
| `EndDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1075` |
| `Needs` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1076` |
| `Scheme` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1077` |
| `Recoder` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1078` |
| `RecoderDate` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1079` |
| `Title` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1080` |
| `Time` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1081` |
| `Operator` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1082` |
| `Content` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:1083` |

## UserInfoContracts.cs

### UploadAvatarRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/UserInfoContracts.cs:9` |
| `AvatarFile` | `IFormFile?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/UserInfoContracts.cs:12` |

### GetAvatarThumbnailRequest

基类/形式：`独立类型`。

| 字段 | C#类型 | 默认值 | 显式JSON键 | 源码证据 |
| --- | --- | --- | --- | --- |
| `Path` | `string?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/UserInfoContracts.cs:22` |
| `Size` | `int?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/UserInfoContracts.cs:25` |
| `Version` | `int?` | `未显式初始化` | `—` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/UserInfoContracts.cs:28` |

