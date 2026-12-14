# 小程序页面结构

核对日期：2026-10-14。页面注册以 [app.json](../Senparc.Weixin.WxOpen.AppDemo/app.json) 为准，工作台入口以 [Home.js](../Senparc.Weixin.WxOpen.AppDemo/pages/Home/Home.js) 为准。下表是此次核对的路由快照，注册数量不代表迁移完成、权限覆盖或可从首页直达的数量。

## 入口与页面关系

- 主入口为 `pages/index/index`，员工登录页为 `pages/Login/EmployeeBind/EmployeeBind`，业务工作台为 `pages/Home/Home`。
- 当前没有 `tabBar`。工作台按业务模块提供入口，列表、详情与申请页之间也有跨模块导航，不宜用固定的一级、二级页面数量描述。
- `DispatchDetail`、`VisitPlanDetail`、`ReportDetail` 和在线支持详情均被多个页面复用；具体跳转参数应查调用页。
- 登录和页面准入见 [login-state.md](login-state.md)，接入记录见 [page-auth-manifest.json](page-auth-manifest.json)。

## 注册路由

当前共 **87 页**：主包 **16 页**，**17 个分包**共 **71 页**。

主包路由：

- `pages/index/index`
- `pages/Home/Home`
- `pages/logs/logs`
- `pages/websocket/websocket`
- `pages/LivePusher/LivePusher`
- `pages/QrCode/QrCode`
- `pages/websocket_signalr/websocket_signalr`
- `pages/Login/EmployeeBind/EmployeeBind`
- `pages/Profile/PersonalInfo/PersonalInfo`
- `pages/Apply/DispatchApply/DispatchApply`
- `pages/Apply/NoServiceApply/NoServiceApply`
- `pages/Apply/VisitPlanApply/VisitPlanApply`
- `pages/Apply/PartsApply/PartsApply`
- `pages/Apply/quickapply/Directories/Directories`
- `pages/Apply/quickapply/DirectoryProfile/DirectoryProfile`
- `pages/Apply/quickapply/Calendar/Calendar`

分包内页面均相对对应的分包根目录：

| 分包根目录 | 页数 | 页面 |
| --- | ---: | --- |
| `pages/Home/BlackboardPending` | 4 | `BlackboardPending`、`Detail/Detail`、`VisitPlanDetail/VisitPlanDetail`、`ReportDetail/ReportDetail` |
| `pages/Home/OnlineSupportList` | 2 | `OnlineSupportList`、`Detail/Detail` |
| `pages/Home/MyLocation` | 1 | `MyLocation` |
| `pages/Home/TravelList` | 1 | `TravelList` |
| `pages/Home/Announcement` | 3 | `List/List`、`Detail/Detail`、`Publish/Publish` |
| `pages/Home/NoArrivalDispatch` | 1 | `NoArrivalDispatch` |
| `pages/Home/NoFinishDispatch` | 1 | `NoFinishDispatch` |
| `pages/Home/DispatchDetail` | 1 | `DispatchDetail` |
| `pages/Home/WeatherSky` | 1 | `WeatherSky` |
| `pages/ReviewConfirmation` | 10 | `ManagerDispatch/ManagerDispatch`、`NoServiceAudit/NoServiceAudit`、`NoChargeAudit/NoChargeAudit`、`ChargesAudit/ChargesAudit`、`VisitPlanAudit/VisitPlanAudit`、`PartsAudit/PartsAudit`、`ContractAudit/ContractAudit`、`PurchaseAudit/PurchaseAudit`、`PaymentAudit/PaymentAudit`、`LeaveAudit/LeaveAudit` |
| `pages/QuickAccess` | 2 | `OfficeLocations/OfficeLocations`、`HelpCenter/HelpCenter` |
| `pages/Dispatch` | 8 | `DispatchBrowse/DispatchBrowse`、`MaintainBrowse/MaintainBrowse`、`MaintainDetail/MaintainDetail`、`OnlineSupportBrowse/OnlineSupportBrowse`、`ReimburseBrowse/ReimburseBrowse`、`ReimburseDetail/ReimburseDetail`、`DispatchScoreBrowse/DispatchScoreBrowse`、`ShuKunSWOBrowse/ShuKunSWOBrowse` |
| `pages/FinanceManagement` | 12 | `ChargesBrowse/ChargesBrowse`、`ChargesAdd/ChargesAdd`、`ChargesDetail/ChargesDetail`、`ChargesReceiptApply/ChargesReceiptApply`、`ReceiptBrowse/ReceiptBrowse`、`IncomeBrowse/IncomeBrowse`、`ClaimBrowse/ClaimBrowse`、`ContractBrowse/ContractBrowse`、`ContractDetail/ContractDetail`、`PurchaseBrowse/PurchaseBrowse`、`PaymentBrowse/PaymentBrowse`、`InvoiceBrowse/InvoiceBrowse` |
| `pages/PartManagement` | 5 | `PartsBrowse/PartsBrowse`、`PartStockBrowse/PartStockBrowse`、`PartsDeliverBrowse/PartsDeliverBrowse`、`PartsRepairBrowse/PartsRepairBrowse`、`PartsRepairDetail/PartsRepairDetail` |
| `pages/CRM` | 8 | `CRMBrowse/CRMBrowse`、`CRMDetail/CRMDetail`、`VisitPlanBrowse/VisitPlanBrowse`、`FunnelBrowse/FunnelBrowse`、`FunnelDetail/FunnelDetail`、`UIPriceBrowse/UIPriceBrowse`、`PhilipsPriceBrowse/PhilipsPriceBrowse`、`SimensPriceBrowse/SimensPriceBrowse` |
| `pages/HumanResources` | 3 | `LeaveBrowse/LeaveBrowse`、`LeaveApplyBrowse/LeaveApplyBrowse`、`SwapLeaveBrowse/SwapLeaveBrowse` |
| `pages/Document` | 8 | `CANONXCBrowse/CANONXCBrowse`、`ManualBrowse/ManualBrowse`、`FSMBrowse/FSMBrowse`、`ReportBrowse/ReportBrowse`、`Mx16Browse/Mx16Browse`、`AccessCTBrowse/AccessCTBrowse`、`HologicErrorBrowse/HologicErrorBrowse`、`CompanyDocumentBrowse/CompanyDocumentBrowse` |

## 维护方式

- 新增、移动或删除页面时，同步检查 `app.json`、实际文件及导航调用；遵循 [分包规范](wxopen-subpackage-guidelines.md)。
- 页面 UI 参考 [已完成页面](finished-pages.md)，分页和抽屉按各自规范接入。
- 旧的 Excel 页面台账已移除，避免维护另一份容易失效的路由清单。需要统计时直接读取 `app.json`。
- 业务迁移判断应回查 `待移植/` 与当前实现；过往报告集中在 [历史记录](archive/README.md)，不能仅凭页面已注册判断迁移完整。
