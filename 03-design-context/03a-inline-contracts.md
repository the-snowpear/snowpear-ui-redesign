# 03a Controller内联数据契约补充

统计：31个内联公共数据类型，274个声明字段；与主Contracts附录分开计数。另有3个Contracts只读计算属性补列如下，不纳入此前4736/274个get声明字段计数。

| 所属类型/只读字段 | 类型与计算 | 精确出处 |
| --- | --- | --- |
| ContractWorkerOption.Label | string；Department + " · " + Name；只是人员显示标签，不是提交姓名/登录键 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:33` |
| ReviewHistoryPage.HasMore | bool；(long)PageNo * PageSize < TotalCount | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:162` |
| ReviewReceiptHistoryStats.UnpaidAmount | decimal；TotalAmount - PaidAmount，不自动钳制负值 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:175` |

补充Controllers/Contracts以外的公共请求/响应类型，尤其联影价格矩阵。每字段给声明类型/默认值/绝对出处；这是检索补充，不替代03主文语义、枚举和路线映射。

## VisitPlanBrowseListRequest

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2014` |
| `Mode` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2015` |
| `Keyword` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2016` |
| `PageNo` | `int` | `1` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2017` |
| `PageSize` | `int` | `20` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2018` |
| `Filters` | `VisitPlanBrowseFilters?` | `未显式初始化` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2019` |

## CRMBrowseListRequest

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2024` |
| `Mode` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2025` |
| `Keyword` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2026` |
| `PageNo` | `int` | `1` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2027` |
| `PageSize` | `int` | `20` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2028` |
| `Filters` | `CRMBrowseFilters?` | `未显式初始化` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2029` |

## VisitPlanBrowseFilters

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `Area` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2034` |
| `Region` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2035` |
| `Bu` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2036` |
| `Producer` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2037` |
| `CustomerName` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2038` |
| `RefNo` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2039` |
| `ApparatusModel` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2040` |
| `Worker` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2041` |
| `Status` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2042` |
| `ApplyDateFrom` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2043` |
| `ApplyDateTo` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2044` |
| `ScheduleDateFrom` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2045` |
| `ScheduleDateTo` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2046` |

## CRMBrowseFilters

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `Area` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2051` |
| `Region` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2052` |
| `Bu` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2053` |
| `Producer` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2054` |
| `CustomerName` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2055` |
| `ApparatusModel` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2056` |
| `Worker` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2057` |
| `ItemClass` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2058` |
| `Attention` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2059` |
| `Authorization` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2060` |
| `UpdateDateFrom` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2061` |
| `UpdateDateTo` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2062` |

## VisitPlanSearchOptionsRequest

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2067` |
| `Area` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2068` |
| `Region` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2069` |
| `Bu` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2070` |
| `Producer` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2071` |

## CRMSearchOptionsRequest

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2076` |
| `Area` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2077` |
| `Region` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2078` |
| `Bu` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2079` |
| `Producer` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2080` |

## VisitPlanWorkerOption

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `Name` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2087` |
| `Department` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2088` |
| `Label` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2089` |

## VisitPlanBrowseItem

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2094` |
| `RefNo` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2095` |
| `Recoder` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2096` |
| `CustomerName` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2097` |
| `ApparatusModel` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2098` |
| `PeriodicalTarget` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2099` |
| `ScheduleInfo` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2100` |
| `ScheduleObjective` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2101` |
| `AuditAdvice` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2102` |
| `ScheduleResult` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2103` |
| `SchedulePlan` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2104` |
| `PlanStatus` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2105` |
| `Area` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2106` |
| `Region` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2107` |
| `BU` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2108` |
| `Producer` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2109` |
| `RecoderDate` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2110` |
| `ScheduleDate` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2111` |
| `CloseDate` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2112` |

## CRMBrowseItem

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2117` |
| `SApparatusId` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2118` |
| `CustomerName` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2119` |
| `ModelSN` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2120` |
| `ApparatusModel` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2121` |
| `Producer` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2122` |
| `TYPE` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2123` |
| `Authorization` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2124` |
| `Attention` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2125` |
| `Worker` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2126` |
| `MaintenanceStatus` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2127` |
| `ItemClass` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2128` |
| `Area` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2129` |
| `Region` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2130` |
| `UpdateDate` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.cs:2131` |

## FunnelBrowseListRequest

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:634` |
| `Mode` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:635` |
| `Keyword` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:636` |
| `PageNo` | `int` | `1` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:637` |
| `PageSize` | `int` | `20` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:638` |
| `Filters` | `FunnelBrowseFilters?` | `未显式初始化` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:639` |

## FunnelBrowseFilters

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `Area` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:644` |
| `Region` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:645` |
| `Bu` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:646` |
| `Producer` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:647` |
| `CustomerName` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:648` |
| `ApparatusModel` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:649` |
| `Worker` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:650` |
| `Status` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:651` |
| `ItemClass` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:652` |
| `ApplyDateFrom` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:653` |
| `ApplyDateTo` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:654` |
| `TargetMonth` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:655` |

## FunnelSearchOptionsRequest

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:660` |
| `Area` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:661` |
| `Region` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:662` |
| `Bu` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:663` |
| `Producer` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:664` |

## FunnelBrowseItem

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `PipelineId` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:669` |
| `SApparatusId` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:670` |
| `CustomerName` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:671` |
| `Producer` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:672` |
| `Type` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:673` |
| `ApparatusModel` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:674` |
| `Recoder` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:675` |
| `RecoderDate` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:676` |
| `ItemClass` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:677` |
| `Status` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:678` |
| `ProgressShort` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:679` |
| `TargetMonth` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:680` |
| `Benefit` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:681` |
| `Scheme` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.Funnel.cs:682` |

## UIPriceSearchOptionsRequest

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:745` |
| `YearTab` | `string` | `"2022"` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:747` |
| `Bu` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:748` |
| `Model` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:749` |
| `Category` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:750` |

## UIPriceBrowseListRequest

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:755` |
| `YearTab` | `string` | `"2022"` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:756` |
| `Mode` | `string` | `"search"` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:757` |
| `Keyword` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:758` |
| `Filters` | `UIPriceBrowseFilters?` | `未显式初始化` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:759` |
| `PageNo` | `int` | `1` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:760` |
| `PageSize` | `int` | `20` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:761` |

## UIPriceBrowseFilters

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `Bu` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:766` |
| `Model` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:767` |
| `Category` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:768` |
| `ServiceClass` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:770` |
| `Class` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:771` |

## UIPrice2022Item

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:776` |
| `Bu` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:777` |
| `Model` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:778` |
| `ServiceClass` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:779` |
| `Price` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:780` |
| `Qty` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:781` |
| `Category` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:782` |
| `ScanCondition` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:783` |
| `Memo` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:784` |

## UIPrice2024Item

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:789` |
| `Bu` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:790` |
| `Model` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:791` |
| `Pb` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:792` |
| `Year` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:793` |
| `Q0` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:794` |
| `Q1` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:795` |
| `Q2` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:796` |
| `Q3` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:797` |
| `Q4` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:798` |
| `Q5` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:799` |
| `Yb` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:800` |
| `Sb1` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:801` |
| `Sb2` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:802` |
| `Sb3` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:803` |
| `Sb4` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:804` |
| `Ab` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:805` |
| `Fb1` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:806` |
| `Fb2` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:807` |
| `Fb3` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:808` |
| `Pbd` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:809` |
| `Pbs` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:810` |
| `USpace` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:811` |

## OnlineSupportListRequest

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2360` |
| `PageNo` | `int` | `1` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2361` |
| `PageSize` | `int` | `50` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2362` |
| `Keyword` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2363` |
| `Filters` | `Senparc.Weixin.Sample.WxOpen.Controllers.Contracts.OnlineSupportSearchFilters` | `new()` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2364` |

## OnlineSupportSearchOptionsRequest

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2369` |
| `Area` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2370` |
| `Region` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2371` |
| `Bu` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2372` |
| `Producer` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2373` |

## OnlineSupportDetailRequest

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2378` |
| `CcNo` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2379` |
| `RefNo` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2380` |

## OnlineSupportListItem

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `CCNo` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2385` |
| `RefNo` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2386` |
| `CustomerName` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2387` |
| `ApparatusModel` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2388` |
| `SolvedStatus` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2389` |

## DispatchBrowseRequest

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2417` |
| `Mode` | `string` | `"default"` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2418` |
| `PageNo` | `int` | `1` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2419` |
| `PageSize` | `int` | `20` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2420` |
| `Filters` | `DispatchBrowseFilters` | `new()` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2421` |

## DispatchSearchOptionsRequest

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2426` |
| `Area` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2427` |
| `Region` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2428` |
| `Bu` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2429` |
| `Producer` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2430` |

## DispatchBrowseFilters

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `Keyword` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2435` |
| `Area` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2436` |
| `Region` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2437` |
| `Bu` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2438` |
| `Producer` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2439` |
| `Worker` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2440` |
| `RefNo` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2441` |
| `CustomerName` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2442` |
| `Model` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2443` |
| `CloseStatus` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2444` |
| `FeeStatus` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2445` |
| `DateFrom` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2446` |
| `DateTo` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2447` |
| `CloseDateFrom` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2448` |
| `CloseDateTo` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2449` |

## DispatchBrowseItem

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `Id` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2454` |
| `RefNo1` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2455` |
| `RequesterBy` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2456` |
| `CusName` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2457` |
| `Model` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2458` |
| `DispatchDate1` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2459` |
| `SolvedDate1` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2460` |
| `Description1` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2461` |
| `PlanStatus` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2462` |
| `SolvedStatus` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2463` |
| `Result` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2464` |
| `TechnicalClosedTime` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2465` |
| `Area` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2466` |
| `Region` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2467` |
| `BU` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2468` |
| `Producer` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2469` |
| `DsipatchStatus` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2470` |
| `FeeStatus` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2471` |

## DispatchDefaultFilters

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `Keyword` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2476` |
| `Area` | `string` | `"All"` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2477` |
| `Region` | `string` | `"All"` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2478` |
| `Bu` | `string` | `"All"` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2479` |
| `Producer` | `string` | `"All"` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2480` |
| `Worker` | `string` | `"All"` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2481` |
| `CloseStatus` | `string` | `"All"` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2482` |
| `FeeStatus` | `string` | `"All"` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2483` |
| `RefNo` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2484` |
| `CustomerName` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2485` |
| `Model` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2486` |
| `DateFrom` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2487` |
| `DateTo` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2488` |
| `CloseDateFrom` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2489` |
| `CloseDateTo` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/DispatchController.cs:2490` |

## BindEmployeeRequest

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/WeChatLoginController.cs:1431` |
| `Login` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/WeChatLoginController.cs:1433` |
| `Password` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/WeChatLoginController.cs:1435` |

## EmployeeLoginRequest

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `Code` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/WeChatLoginController.cs:1440` |
| `Login` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/WeChatLoginController.cs:1442` |
| `Password` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/WeChatLoginController.cs:1444` |

## CompleteLoginRequest

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `Code` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/WeChatLoginController.cs:1449` |
| `EncryptedData` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/WeChatLoginController.cs:1450` |
| `Iv` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/WeChatLoginController.cs:1451` |
| `NickName` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/WeChatLoginController.cs:1452` |
| `AvatarUrl` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/WeChatLoginController.cs:1453` |
| `Gender` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/WeChatLoginController.cs:1454` |
| `Country` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/WeChatLoginController.cs:1455` |
| `Province` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/WeChatLoginController.cs:1456` |
| `City` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/WeChatLoginController.cs:1457` |
| `Language` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/WeChatLoginController.cs:1458` |

## SaveLocationRequest

独立类型。

| 字段 | C#类型 | 默认值 | 出处 |
| --- | --- | --- | --- |
| `SessionId` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/WeChatLoginController.cs:1470` |
| `Latitude` | `double` | `未显式初始化` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/WeChatLoginController.cs:1475` |
| `Longitude` | `double` | `未显式初始化` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/WeChatLoginController.cs:1480` |
| `Accuracy` | `decimal?` | `未显式初始化` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/WeChatLoginController.cs:1485` |
| `HorizontalAccuracy` | `decimal?` | `未显式初始化` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/WeChatLoginController.cs:1490` |
| `VerticalAccuracy` | `decimal?` | `未显式初始化` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/WeChatLoginController.cs:1495` |
| `Speed` | `decimal?` | `未显式初始化` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/WeChatLoginController.cs:1500` |
| `CoordinateType` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/WeChatLoginController.cs:1505` |
| `IsConverted` | `bool?` | `未显式初始化` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/WeChatLoginController.cs:1510` |
| `PageRoute` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/WeChatLoginController.cs:1515` |
| `Address` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/WeChatLoginController.cs:1517` |
| `Source` | `string` | `string.Empty` | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/WeChatLoginController.cs:1523` |

