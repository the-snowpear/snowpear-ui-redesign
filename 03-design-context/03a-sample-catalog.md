# 03a 可填稿样本目录与字段定义

## 1. 来源与使用方式

完整数据：`D:/Project/Senparc.Weixin.Sample.WxOpen/design-context/samples/domain-samples.json`。JSON按entities键取samples数组直接填入静态稿；每类有routes、routeUse、sourceEvidence、fields（类型/空值/中文定义）及consistencyRule，均在同一文件内。DTO样本保留C#属性名以免混淆原字段，不是运行时camelCase请求；所有SessionId为空，不含可用凭据。

来源分类并非真实程度评分：

- repository-testmode-adapted：参考现有后端测试工厂结构及已核状态后派生，原工厂通常每类仅1条；不是运行时导出，不是实际数据库脱敏。
- structural-synthetic：结构合成样本，非真实业务字典。用已核固定候选，动态未知值留空；机构、岗位、编号与设备型号均明确虚构占位。
- 本次真实库样本为0：SSH既有入口在认证前Connection refused，未执行SQL。历史注释的已查库不充当本次结果。

最终统计：84个实体/子实体样本组、254条顶层完整样本。83组每组3条，库存组5条（额外NULL/负库存边界）；嵌套重复卡片不另计。

| 来源分类 | 实体组数 | 顶层样本数 |
| --- | --- | --- |
| structural-synthetic | 73 | 219 |
| repository-testmode-adapted | 11 | 35 |

客户/安装设备/公司/产品/财务/派工等是实体组，子卡单列是为满足每类3例、方便填抽屉/历史卡，不意味着额外新增业务表。各组均有当前app.json注册route映射；日志是被写入或嵌套显示的route，无独立日志页。

## 2. 全量样本目录

| JSON entities键 / 实体 | 数量/来源 | 填稿route | 数据含义与一致性 | 出处 |
| --- | --- | --- | --- | --- |
| `customers` 医院/用户 | 3 / structural-synthetic | `/pages/Other/UserBrowse/UserBrowse`；`/pages/Other/UserDetail/UserDetail` | 客户号为8位结构编号，990xxx非真实行政区；坐标/联系方式/税号未知空白。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/LegacyCustomer/LegacyCustomerService.cs:34-44` |
| `companies` 供应商/代理商 | 3 / structural-synthetic | `/pages/Other/CompanyBrowse/CompanyBrowse`；`/pages/Other/CompanyDetail/CompanyDetail` | AccountIF=Y；MainProducts逗号多选。机构编号明确SAMPLE，不能提交。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/LegacyCustomer/LegacyCustomerService.cs:49-64` |
| `companyRegistration` 公司注册资料 | 3 / structural-synthetic | `/pages/Other/CompanyBrowse/CompanyBrowse`；`/pages/Other/CompanyDetail/CompanyDetail` | 固定候选合法；Capital原字符串，证照及税号不伪造有效值。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/LegacyCustomer/LegacyCustomerService.cs:45-48` |
| `companyEvaluations` 供应商评价 | 3 / structural-synthetic | `/pages/Other/CompanyBrowse/CompanyBrowse`；`/pages/Other/CompanyDetail/CompanyDetail` | Price为输入/可能写列，当前读取卡片不含Price；本次未查列。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/LegacyCustomer/LegacyCustomerService.Write.cs:108-117` |
| `products` 产品 | 3 / structural-synthetic | `/pages/Other/ProductBrowse/ProductBrowse` | Classify/Sort动态未核留空，不可提交缺必填的新建；规格不是机型。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/LegacyDirectory/LegacyDirectoryService.Product.cs:28-40,55-75` |
| `companyProducts` 供应产品关联 | 3 / structural-synthetic | `/pages/Other/CompanyBrowse/CompanyBrowse`；`/pages/Other/CompanyDetail/CompanyDetail` | 关联样本companies/products，Remark与产品Remarks分开。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/LegacyCustomer/LegacyCustomerService.Read.cs:16` |
| `installedDevices` 安装设备 | 3 / structural-synthetic | `/pages/Other/DeviceBrowse/DeviceBrowse`；`/pages/Other/DeviceDetail/DeviceDetail` | 设备号前8位关联客户；Producer空、ApparatusModel结构占位，不构造厂家真实机型。安装字段只记录日期事实。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/LegacyDevice/LegacyDeviceService.cs:42-48,55-88` |
| `deviceComponents` 设备子项 | 3 / structural-synthetic | `/pages/Other/DeviceBrowse/DeviceBrowse`；`/pages/Other/DeviceDetail/DeviceDetail` | Broken行有停用日期，设备子项与Removed部件状态不同。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/LegacyDevice/LegacyDeviceWrites.cs:77-123` |
| `installedParts` 装机部件 | 3 / structural-synthetic | `/pages/Other/DeviceBrowse/DeviceBrowse`；`/pages/Other/DeviceDetail/DeviceDetail` | Removed是部件状态，单位动态字典未知空。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/LegacyDevice/LegacyDeviceWrites.cs:77-123` |
| `crmHospital` CRM医院资料 | 3 / structural-synthetic | `/pages/CRM/CRMDetail/CRMDetail`；`/pages/Home/BlackboardPending/VisitPlanDetail/VisitPlanDetail` | 年收入/影像收入为千万元，床位张、门诊人次。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:53-71` |
| `crmPersons` CRM关联人员 | 3 / structural-synthetic | `/pages/CRM/CRMDetail/CRMDetail`；`/pages/Home/BlackboardPending/VisitPlanDetail/VisitPlanDetail` | 岗位匿名，不含实际电话生日微信号；Y/N映射添加状态。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:73-92` |
| `crmTargets` CRM总体目标 | 3 / structural-synthetic | `/pages/CRM/CRMDetail/CRMDetail`；`/pages/Home/BlackboardPending/VisitPlanDetail/VisitPlanDetail` | 目标状态不是计划状态；关注A-D无证实中文分级。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:33-50` |
| `crmThirdCompanies` CRM第三方 | 3 / structural-synthetic | `/pages/CRM/CRMDetail/CRMDetail`；`/pages/Home/BlackboardPending/VisitPlanDetail/VisitPlanDetail` | Detail和Plan是文本不是状态。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:127-136` |
| `crmPurchasePlans` CRM采购计划 | 3 / structural-synthetic | `/pages/CRM/CRMDetail/CRMDetail`；`/pages/Home/BlackboardPending/VisitPlanDetail/VisitPlanDetail` | Budget字符串，单位未核不与财务混算。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:138-146` |
| `crmOtherDepartments` CRM其他科室 | 3 / structural-synthetic | `/pages/CRM/CRMDetail/CRMDetail`；`/pages/Home/BlackboardPending/VisitPlanDetail/VisitPlanDetail` | 使用固定科室候选，不编设备类别。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:148-155` |
| `crmDeviceProfiles` CRM设备画像 | 3 / structural-synthetic | `/pages/CRM/CRMDetail/CRMDetail`；`/pages/Home/BlackboardPending/VisitPlanDetail/VisitPlanDetail` | 动态维保/厂家未知留空，固定球管/工作站候选；曝光数字合成非风险判断。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMDetailContracts.cs:94-125` |
| `funnelOpportunities` F/P业务机会 | 3 / structural-synthetic | `/pages/CRM/FunnelBrowse/FunnelBrowse`；`/pages/CRM/FunnelDetail/FunnelDetail` | 进行中无原因，延迟/取消用已核固定原因；金额为字符串，进度不是状态机。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/CRM/FunnelDetailService.cs:13-43,95-127` |
| `visitPlans` 拜访计划 | 3 / structural-synthetic | `/pages/CRM/VisitPlanBrowse/VisitPlanBrowse`；`/pages/Home/BlackboardPending/VisitPlanDetail/VisitPlanDetail` | 进行中/未来/结束；结束样本带CloseDate，不将计划Id当RefNo。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:1332-1385` |
| `onlineReceipts` 报修与在线受付 | 3 / structural-synthetic | `/pages/Home/OnlineSupportList/OnlineSupportList`；`/pages/Home/OnlineSupportList/Detail/Detail` | CCNo独立于RefNo，处理结果用已核候选，联系方式空。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeOnlineSupportContracts.cs:93-158` |
| `onlineAcceptForms` 在线处理表单 | 3 / structural-synthetic | `/pages/Home/OnlineSupportList/OnlineSupportList`；`/pages/Home/OnlineSupportList/Detail/Detail` | 大小类OTHERS仅仓库默认，不代表动态字典；老故障样本有母号。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/HomeDashboard/HomeDashboardOnlineSupportDetailService.cs:49-59,88-104` |
| `dispatches` 工程师派工 | 3 / structural-synthetic | `/pages/Home/DispatchDetail/DispatchDetail` | 独立显示到达/技术关闭/费用/报告，不能由一个结果推定所有操作完成。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:199-254` |
| `shukunOrders` 数坤派单 | 3 / structural-synthetic | `/pages/Dispatch/ShuKunSWOBrowse/ShuKunSWOBrowse` | Status和Dispose正交：正常接单/延迟已派工/取消拒绝；场地Worker、预派TqWorker、正式派工人不同。Type动态未核留空。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchShuKunContracts.cs:99-136` |
| `pendingArrangements` 小黑板短期安排 | 3 / structural-synthetic | `/pages/Home/BlackboardPending/BlackboardPending`；`/pages/Home/BlackboardPending/Detail/Detail` | Projection/Status动态未核留空，不编待派/待验收状态。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:98-119` |
| `maintenancePlans` 合同点检 | 3 / structural-synthetic | `/pages/Dispatch/MaintainBrowse/MaintainBrowse`；`/pages/Dispatch/MaintainDetail/MaintainDetail` | 结果标签来自固定筛选但不声称是持久状态码；已派工行带RefNo。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchMaintainContracts.cs:40-60` |
| `dispatchTravel` 派工旅途 | 3 / structural-synthetic | `/pages/Home/DispatchDetail/DispatchDetail` | 每条起止90分钟=1.5小时，不推算实际里程。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:554-561` |
| `dispatchWork` 每日工作时间 | 3 / structural-synthetic | `/pages/Home/DispatchDetail/DispatchDetail` | 起止2小时；定位代码1/2/3为字段码，不是真实到岗证据。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:568-575` |
| `exposureRecords` 曝光计数 | 3 / structural-synthetic | `/pages/Home/DispatchDetail/DispatchDetail` | 计数为结构数字，不代表风险等级。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeDashboardContracts.cs:577-581` |
| `locations` 定位记录 | 3 / structural-synthetic | `/pages/Home/DispatchDetail/DispatchDetail` | 坐标空，不含真实位置；不得当到岗证明。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/HomeDashboard/HomeDashboardDispatchWorkflowActionService.Legacy.cs:46-61` |
| `serviceReports` 维修报告 | 3 / structural-synthetic | `/pages/Home/BlackboardPending/ReportDetail/ReportDetail`；`/pages/Document/ReportBrowse/ReportBrowse` | 报告设备ModelStatus D正常/A主要功能正常/B部分功能正常/C停机；与受付故障FaultClass A-D不是同义。大小类动态未核空。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:395-415` |
| `dispatchScores` 派工评分 | 3 / structural-synthetic | `/pages/Dispatch/DispatchScoreBrowse/DispatchScoreBrowse` | 报告未填/已填未评/已评，不生成绩效工资。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchScoreContracts.cs:113-129` |
| `partCatalogue` CANON部品目录 | 3 / structural-synthetic | `/pages/PartManagement/PartsBrowse/PartsBrowse` | 价格1200/0/null区分未报价；供货/维修状态动态未核空。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:160-175` |
| `partModels` 入库部品型号 | 3 / structural-synthetic | `/pages/PartManagement/PartStockBrowse/PartStockBrowse` | PartsModelTMSCLastTable结构；适用机型结构占位。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/PartManagement/PartStockOptionsService.cs:8-26` |
| `stock` 库存部品 | 5 / repository-testmode-adapted | `/pages/PartManagement/PartStockBrowse/PartStockBrowse` | 前三条CG/GJ/SL合法结构；第4条空数量对应源NULL展示，第5条负量历史边界；均未查真实数据。负量不得作为正常新建。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:228-256` |
| `stockMovements` 库存流水 | 3 / structural-synthetic | `/pages/PartManagement/PartStockBrowse/PartStockBrowse` | 三条是独立流水示例，不是同一库存序列。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:288-302` |
| `partsApplications` 部品申请 | 3 / structural-synthetic | `/pages/Apply/PartsApply/PartsApply`；`/pages/ReviewConfirmation/PartsAudit/PartsAudit` | 独立申请当前审核节点；电话空，不能直接提交写接口。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:617-646` |
| `partsApplicationLines` 申请明细 | 3 / structural-synthetic | `/pages/Apply/PartsApply/PartsApply`；`/pages/ReviewConfirmation/PartsAudit/PartsAudit` | Qty 1/空→0/-1均在旧smallint范围；不是正数门槛建议，不将1.9截断。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/ApplicationAcceptance/PartsApplyService.cs:119-128` |
| `partsAuditSteps` 部品审核节点 | 3 / structural-synthetic | `/pages/ReviewConfirmation/PartsAudit/PartsAudit` | 未审批/审批中/已审核独立示例；不强制四级。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:655-663` |
| `deliveryRows` 出库明细/借用领用 | 3 / structural-synthetic | `/pages/PartManagement/PartsDeliverBrowse/PartsDeliverBrowse`；`/pages/Home/DispatchDetail/DispatchDetail` | Qty1；Status是消账类型，LastStock此浏览映射last_stock1，不等同操作详情。主单号另关联。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:61-86` |
| `deliveries` 出库主单 | 3 / structural-synthetic | `/pages/PartManagement/PartsDeliverBrowse/PartsDeliverBrowse`；`/pages/Home/DispatchDetail/DispatchDetail` | Parts在生成器中链接同序deliveryRows；PL/PS/PM业务号不同于整数主键。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsDeliverBrowseContracts.cs:50-59` |
| `repairParts` 部品维修 | 3 / repository-testmode-adapted | `/pages/PartManagement/PartsRepairBrowse/PartsRepairBrowse`；`/pages/PartManagement/PartsRepairDetail/PartsRepairDetail` | 过程只更新Status，不自动覆盖PartResult/Worker/EndDate。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:35-56` |
| `repairProcesses` 维修过程 | 3 / repository-testmode-adapted | `/pages/PartManagement/PartsRepairBrowse/PartsRepairBrowse`；`/pages/PartManagement/PartsRepairDetail/PartsRepairDetail` | 本人旧过程可编辑；三条与上层维修状态对应。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartsRepairContracts.cs:58-67` |
| `doaReports` DOA五区块报告 | 3 / repository-testmode-adapted | `/pages/PartManagement/PartsDoaBrowse/PartsDoaBrowse`；`/pages/PartManagement/PartsDoaDetail/PartsDoaDetail` | 唯一库存+出库的DOA结构。5w仅字段名，不声称金额门槛。更换情况自由文本不是Y/N枚举。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/PartManagement/PartsDoaService.cs:14-39,85-93` |
| `announcements` 公告/提醒/私信 | 3 / structural-synthetic | `/pages/Home/Announcement/List/List`；`/pages/Home/Announcement/Detail/Detail` | ReadCount<=RecipientCount；IsRead是当前收件回执，不是公告整单状态。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:54-79,136-138` |
| `noticeRecipients` 公告收件回执 | 3 / structural-synthetic | `/pages/Home/Announcement/List/List`；`/pages/Home/Announcement/Detail/Detail` | 对应三张公告的当前用户回执；收件行不代表整单全读。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HomeAnnouncementContracts.cs:140-153` |
| `files` 业务附件 | 3 / structural-synthetic | `/pages/PartManagement/PartStockBrowse/PartStockBrowse`；`/pages/Home/DispatchDetail/DispatchDetail` | Location/DownloadUrl的design-sample不可访问；Checked保留字符串；不声称文件真实存在。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/PartManagementContracts.cs:258-268` |
| `companyDocuments` 公司文献 | 3 / structural-synthetic | `/pages/Document/CompanyDocumentBrowse/CompanyDocumentBrowse` | Normal/Lose/Cancel来自固定候选；日期不证明自动转换；Detail是原类型字段映射。FileType在此是Rule等文献类型，不是pdf扩展名；Detail是文献说明。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CompanyDocumentContracts.cs:61-95` |
| `fsmDocuments` FSM资料 | 3 / structural-synthetic | `/pages/Document/FSMBrowse/FSMBrowse` | FSM号和机型明确合成，分类未知空；不编真实故障码。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:215-233` |
| `canonErrors` CANON XC资料 | 3 / structural-synthetic | `/pages/Document/CANONXCBrowse/CANONXCBrowse` | SAMPLE代码不可诊断；42KW/72KW是已核资料分类，不是CT机型。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:65-92` |
| `mx16Records` Mx16资料 | 3 / structural-synthetic | `/pages/Document/Mx16Browse/Mx16Browse` | error/eol/parts数据集真实；代码/部件全部SAMPLE，不是官方技术字典。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:574-611` |
| `accessCtRecords` AccessCT资料 | 3 / structural-synthetic | `/pages/Document/AccessCTBrowse/AccessCTBrowse` | error/fru已核，示例代码不可诊断，PartNumber显式SAMPLE。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:710-725` |
| `hologicErrors` HOLOGIC资料 | 3 / structural-synthetic | `/pages/Document/HologicErrorBrowse/HologicErrorBrowse` | 只有结构，没有真实厂家错误码。标志字段留空，未编YES/NO枚举。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DocumentContracts.cs:860-880` |
| `uiPrice2022` 联影2022价格 | 3 / structural-synthetic | `/pages/CRM/UIPriceBrowse/UIPriceBrowse` | Category保修合同/现场服务已核；价格字符串可空，未知不代0；机型占位，不是真实报价。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:774-785` |
| `uiPrice2024` 联影2024价格 | 3 / structural-synthetic | `/pages/CRM/UIPriceBrowse/UIPriceBrowse` | 价列保留Pb/Q/Yb等原码，不编中文释义；不是状态，金额仅结构。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:787-811` |
| `philipsPrices` PHILIPS价格 | 3 / structural-synthetic | `/pages/CRM/PhilipsPriceBrowse/PhilipsPriceBrowse` | 服务类型/产品码动态未核空，金额文本，机型非真实；不是正式报价。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:169-182` |
| `simensPrices` SIMENS价格 | 3 / structural-synthetic | `/pages/CRM/SimensPriceBrowse/SimensPriceBrowse` | 保留SIMENS拼写，服务类型动态未知空；多个价格字段不是互斥状态。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/CRMContracts.cs:221-232` |
| `usedLogs` 页面使用日志 | 3 / structural-synthetic | `/pages/QuickAccess/HelpCenter/HelpCenter`；`/pages/Other/UserBrowse/UserBrowse` | 不含真实会话；Mobile/Phone是环境槽，未填手机号。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/UsedLogService.cs:57-128` |
| `businessAuditLogs` 业务操作履历 | 3 / structural-synthetic | `/pages/Other/UserDetail/UserDetail`；`/pages/Other/CompanyDetail/CompanyDetail`；`/pages/PartManagement/PartStockBrowse/PartStockBrowse`；`/pages/FinanceManagement/ReceiptDetail/ReceiptDetail` | 客户/部品/财务日志的归一设计投影，非单一API或数据库表。特殊账号不入样本。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/LegacyCustomer/LegacyCustomerService.cs:97-98` |
| `charges` 收费单 | 3 / repository-testmode-adapted | `/pages/FinanceManagement/ChargesBrowse/ChargesBrowse`；`/pages/FinanceManagement/ChargesDetail/ChargesDetail`；`/pages/ReviewConfirmation/ChargesAudit/ChargesAudit` | 四费合计1500/2400/0；FeeStatus SF/DD/WS与开票/到款轴独立。前两行部件费=2×600。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:754-837` |
| `chargeParts` 收费部件 | 3 / repository-testmode-adapted | `/pages/FinanceManagement/ChargesBrowse/ChargesBrowse`；`/pages/FinanceManagement/ChargesDetail/ChargesDetail`；`/pages/ReviewConfirmation/ChargesAudit/ChargesAudit` | 前两条2×600=1200；第三0金额边界。Amount decimal不同库存Qty。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:839-849` |
| `contracts` 合同 | 3 / repository-testmode-adapted | `/pages/FinanceManagement/ContractBrowse/ContractBrowse`；`/pages/FinanceManagement/ContractDetail/ContractDetail` | 金额18000/24000/null；NULL不等于0。保修类/全保仅源码测试及规则出现，不当全量合同字典。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:974-1049` |
| `contractPaymentPlans` 合同付款计划 | 3 / structural-synthetic | `/pages/FinanceManagement/ContractBrowse/ContractBrowse`；`/pages/FinanceManagement/ContractDetail/ContractDetail` | 计划金额对应合同，不代表已支付。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1052-1057` |
| `contractAuditSteps` 合同审核节点 | 3 / structural-synthetic | `/pages/ReviewConfirmation/ContractAudit/ContractAudit`；`/pages/FinanceManagement/ContractDetail/ContractDetail` | 审核中/同意/不同意结果分离，空结果未做当前审核。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:1059-1068` |
| `receipts` 发票申请/开票台账 | 3 / structural-synthetic | `/pages/FinanceManagement/ReceiptBrowse/ReceiptBrowse`；`/pages/FinanceManagement/ReceiptDetail/ReceiptDetail` | 票额1000/2400/1800，到款0/800/1800，未付/部分/已清；未开票与金额独立。与收费样本并非同一结算快照。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:203-227` |
| `receiptFinanceDetails` 财务发票详情动态字段 | 3 / structural-synthetic | `/pages/FinanceManagement/ReceiptBrowse/ReceiptBrowse`；`/pages/FinanceManagement/ReceiptDetail/ReceiptDetail` | 独立财务详情示例票额1000/2400/1800，余款1000/1600/0；来源号明确不同于收费三例，避免构造跨样本结算矛盾。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ReceiptDetailService.Actions.cs:61-154` |
| `receiptTails` 发票尾款记录 | 3 / structural-synthetic | `/pages/FinanceManagement/ReceiptBrowse/ReceiptBrowse`；`/pages/FinanceManagement/ReceiptDetail/ReceiptDetail` | 独立尾款说明，金额取主票，不复制未知金额。第三条为历史已结清票的历史说明。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ReceiptDetailService.Actions.cs:96-109` |
| `receiptVoidRequests` 发票作废/重开 | 3 / structural-synthetic | `/pages/FinanceManagement/ReceiptBrowse/ReceiptBrowse`；`/pages/FinanceManagement/ReceiptDetail/ReceiptDetail` | 独立申请示例，不与上面票款做自动结算；zf新金额0，ck申请金额另列。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/ReceiptDetailService.Actions.cs:115-154` |
| `income` 到款 | 3 / repository-testmode-adapted | `/pages/FinanceManagement/IncomeBrowse/IncomeBrowse`；`/pages/FinanceManagement/ClaimBrowse/ClaimBrowse` | 12000=累计认领+剩余，三态未认领/部分/全认领；银行流水号明确SAMPLE。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:323-340` |
| `claims` 到款认领 | 3 / structural-synthetic | `/pages/FinanceManagement/IncomeBrowse/IncomeBrowse`；`/pages/FinanceManagement/ClaimBrowse/ClaimBrowse` | 三条与到款对应0/4500/12000认领；源合同为独立示例，不关联票额较小的receipts。未认领行是视图投影，不声称实际有Claim_ID。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:396-422` |
| `purchases` 采购申请 | 3 / structural-synthetic | `/pages/FinanceManagement/PurchaseBrowse/PurchaseBrowse` | Applyer为登录名，动态类型/方式未核空；三种审核情况。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:590-604` |
| `purchaseCargo` 采购物品 | 3 / structural-synthetic | `/pages/FinanceManagement/PurchaseBrowse/PurchaseBrowse` | Price/Amount字符串，Unit动态未核；不自行造正式物品类别。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:718-726` |
| `purchaseAuditSteps` 采购审批节点 | 3 / structural-synthetic | `/pages/ReviewConfirmation/PurchaseAudit/PurchaseAudit` | 未审批不填写审核时间，审核完成分同意与不同意。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:728-737` |
| `payments` 付款/应付 | 3 / structural-synthetic | `/pages/FinanceManagement/PaymentBrowse/PaymentBrowse` | 未知null/null；1000/400部分付款；1000/1000已付。未知不展示0元。RefNoId最终显式JSON键RefNo_ID。账户空。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:606-639` |
| `paymentAudits` 付款审核 | 3 / structural-synthetic | `/pages/ReviewConfirmation/PaymentAudit/PaymentAudit` | 同意/不同意都算已审核；三条独立审核例，不与payments实付款构成同一时刻链。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ReviewConfirmationContracts.cs:734-758` |
| `eInvoices` 个人电子发票 | 3 / structural-synthetic | `/pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse` | Prints0/1/2独立于RStatus空/BX/ZF；票号SAMPLE不是有效号码。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/FinanceManagementContracts.cs:641-660` |
| `reimbursements` 差旅报销 | 3 / repository-testmode-adapted | `/pages/Dispatch/ReimburseBrowse/ReimburseBrowse`；`/pages/Dispatch/ReimburseDetail/ReimburseDetail` | 每份合计1010=两段交通361+票据294+补助355；预支100单列不扣。天数1.5，示例日期跨两天。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:174-219` |
| `reimburseTraffic` 报销交通费 | 3 / repository-testmode-adapted | `/pages/Dispatch/ReimburseBrowse/ReimburseBrowse`；`/pages/Dispatch/ReimburseDetail/ReimburseDetail` | 此组给3条单段180.50完整例；每份报销另配返程同额，使总额1010；CanSave区分可写/只读注入。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:221-233` |
| `employees` 员工通讯录 | 3 / structural-synthetic | `/pages/Apply/quickapply/Directories/Directories`；`/pages/Apply/quickapply/DirectoryProfile/DirectoryProfile` | 匿名登录/岗位，退休可能在通讯录，不等价员工picker资格。无真实身份、电话、邮箱、openId。三条执行相关样本均正式/试用，通讯录排退休的差异只在证据说明，不让退休身份混入执行样本。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/QuickApplyController.cs:1882-1890` |
| `calendarEntries` 日历/工作考勤 | 3 / structural-synthetic | `/pages/Apply/quickapply/Calendar/Calendar` | 整天1/半天0.5；市技有关联工单地点，库房有日报；不编刷卡流程。全天看Dates=1，不存AMorPM=All；isLocal非Y存空。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/QuickApplyController.cs:1352-1380` |
| `leaveBalances` 休假余额 | 3 / structural-synthetic | `/pages/HumanResources/LeaveBrowse/LeaveBrowse` | AvailableTotal=年假+放射假+换休；Remaining=Available-UsedPersonal（只减事假，不减UsedTotal；LeaveBrowseService.cs:133-134）；仅结构天数非真实权益。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:68-92` |
| `leaveApplications` 休假申请 | 3 / structural-synthetic | `/pages/HumanResources/LeaveApplyBrowse/LeaveApplyBrowse` | 固定展示时点2026-11-29 12:00：未来同意待休假、当天同意休假中、取消优先。天数与日期对应。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/HumanResources/LeaveApplyBrowseService.cs:985-1035` |
| `leaveAuditSteps` 休假审批节点 | 3 / structural-synthetic | `/pages/ReviewConfirmation/LeaveAudit/LeaveAudit`；`/pages/HumanResources/LeaveApplyBrowse/LeaveApplyBrowse` | Y/N是休假结果原码，不复用合同中文。Sequence仅结构编号，实际应取AuditTable原值。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:284-295` |
| `swapLeave` 换休 | 3 / structural-synthetic | `/pages/HumanResources/SwapLeaveBrowse/SwapLeaveBrowse` | normal/cancel，不断言示例日期在HolidaysTable里属于节假日。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/HumanResourcesContracts.cs:400-417` |
| `contractPaymentApplications` 合同付款申请草稿及负金额边界 | 3 / structural-synthetic | `/pages/FinanceManagement/ContractDetail/ContractDetail` | 1000/-1000/500三种金额；当前校验仅非0，负数为代码边界不是推荐业务。样本合同为独立购入类来源SAMPLE-BUY-HT，不借保修合同样本推付款。银行字段空不能提交，体现脱敏。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/ContractDetailActionContracts.cs:43-54`；`D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/FinanceManagement/FinanceContractService.Actions.cs:91-117` |
| `reimburseDetailPages` 完整报销详情包及两段交通费 | 3 / repository-testmode-adapted | `/pages/Dispatch/ReimburseBrowse/ReimburseBrowse`；`/pages/Dispatch/ReimburseDetail/ReimburseDetail` | 每份Header.Total1010=两段180.50+票据294+补助355。全部内嵌交通CanSave=true且票数1；全包独立旅途RefNo不与其它dispatch时间混算。 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/Contracts/DispatchReimburseContracts.cs:165-172`；`D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Services/TestMode/BusinessTestModeDataFactory.Reimburse.cs:28-52` |

## 3. 字段定义（与JSON逐类一致）

本节把所有实际样本字段中文意义抄入同包，类型指接口/设计投影，不声称数据库物理类型已核。列表/空值/金额精度的一般规则已在03主文说明；厂家原列未证实中文时明确保留原文，不补伪术语。

### 医院/用户 · customers

结构：`normalized-design-data`；按SQL和动态字段定义的设计投影；不是API响应包。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `ECustomerName` | `string` | 英文名 | 接口本字段不声明null；空字符串仍可能未知 |
| `Region` | `string` | 省份 | 接口本字段不声明null；空字符串仍可能未知 |
| `City` | `string` | 城市 | 接口本字段不声明null；空字符串仍可能未知 |
| `District` | `string` | 区县 | 接口本字段不声明null；空字符串仍可能未知 |
| `StreetApt_Eng` | `string` | 英文地址 | 接口本字段不声明null；空字符串仍可能未知 |
| `PostCode` | `string` | 邮政编码 | 接口本字段不声明null；空字符串仍可能未知 |
| `Telephone` | `string` | 联系电话 | 接口本字段不声明null；空字符串仍可能未知 |
| `Fax` | `string` | 传真 | 接口本字段不声明null；空字符串仍可能未知 |
| `Longitude` | `string` | 经度 | 接口本字段不声明null；空字符串仍可能未知 |
| `Latitude` | `string` | 纬度 | 接口本字段不声明null；空字符串仍可能未知 |
| `院长名称` | `string` | 院长名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `院长电话` | `string` | 院长电话 | 接口本字段不声明null；空字符串仍可能未知 |
| `主任名称` | `string` | 主任名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `主任电话` | `string` | 主任电话 | 接口本字段不声明null；空字符串仍可能未知 |
| `设备科长名称` | `string` | 设备科长名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `设备科长电话` | `string` | 设备科长电话 | 接口本字段不声明null；空字符串仍可能未知 |
| `军队医院` | `string` | 军队医院 | 接口本字段不声明null；空字符串仍可能未知 |
| `TQCode` | `string` | 天勤编码 | 接口本字段不声明null；空字符串仍可能未知 |
| `AccountIF` | `string` | 公司标志Y，用户NULL或空 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerID` | `string` | 客户业务编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerName` | `string` | 机构显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerAbbName` | `string` | 简称 | 接口本字段不声明null；空字符串仍可能未知 |
| `Area` | `string` | 业务区域，不等同MyArea | 接口本字段不声明null；空字符串仍可能未知 |
| `StreetApt` | `string` | 地址 | 接口本字段不声明null；空字符串仍可能未知 |
| `VIPLevel` | `string` | 用户/公司分类，候选依Kind | 接口本字段不声明null；空字符串仍可能未知 |
| `建院日期` | `string` | 建院日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `员工数量` | `string` | 员工数量 | 接口本字段不声明null；空字符串仍可能未知 |
| `FirstSale` | `string` | 是否首营Y/N | 接口本字段不声明null；空字符串仍可能未知 |
| `FirstSaleStatus` | `string` | 首营审核状态 | 接口本字段不声明null；空字符串仍可能未知 |
| `Remarks` | `string` | 备注原文 | 接口本字段不声明null；空字符串仍可能未知 |

### 供应商/代理商 · companies

结构：`normalized-design-data`；按SQL和动态字段定义的设计投影；不是API响应包。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `ECustomerName` | `string` | 英文名 | 接口本字段不声明null；空字符串仍可能未知 |
| `Region` | `string` | 省份 | 接口本字段不声明null；空字符串仍可能未知 |
| `City` | `string` | 城市 | 接口本字段不声明null；空字符串仍可能未知 |
| `District` | `string` | 区县 | 接口本字段不声明null；空字符串仍可能未知 |
| `StreetApt` | `string` | 地址 | 接口本字段不声明null；空字符串仍可能未知 |
| `Telephone` | `string` | 联系电话 | 接口本字段不声明null；空字符串仍可能未知 |
| `Fax` | `string` | 传真 | 接口本字段不声明null；空字符串仍可能未知 |
| `院长名称` | `string` | 院长名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `院长电话` | `string` | 院长电话 | 接口本字段不声明null；空字符串仍可能未知 |
| `主任名称` | `string` | 主任名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `主任电话` | `string` | 主任电话 | 接口本字段不声明null；空字符串仍可能未知 |
| `设备科长名称` | `string` | 设备科长名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `设备科长电话` | `string` | 设备科长电话 | 接口本字段不声明null；空字符串仍可能未知 |
| `建院日期` | `string` | 建院日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `AccountIF` | `string` | 公司标志Y，用户NULL或空 | 接口本字段不声明null；空字符串仍可能未知 |
| `Remarks` | `string` | 备注原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerID` | `string` | 客户业务编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerName` | `string` | 机构显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerAbbName` | `string` | 简称 | 接口本字段不声明null；空字符串仍可能未知 |
| `Area` | `string` | 业务区域，不等同MyArea | 接口本字段不声明null；空字符串仍可能未知 |
| `VIPLevel` | `string` | 用户/公司分类，候选依Kind | 接口本字段不声明null；空字符串仍可能未知 |
| `MainProducts` | `string` | 主营产品，逗号多选 | 接口本字段不声明null；空字符串仍可能未知 |
| `SCRegion` | `string` | 我司对接人 | 接口本字段不声明null；空字符串仍可能未知 |
| `医院级别` | `string` | 医院级别 | 接口本字段不声明null；空字符串仍可能未知 |
| `guihua` | `string` | 医院规划/公司专业范围 | 接口本字段不声明null；空字符串仍可能未知 |
| `tese` | `string` | 医院特色/公司经营范围 | 接口本字段不声明null；空字符串仍可能未知 |
| `detail` | `string` | 医院其他信息/公司过往合作 | 接口本字段不声明null；空字符串仍可能未知 |
| `员工数量` | `string` | 员工数量 | 接口本字段不声明null；空字符串仍可能未知 |
| `FirstSale` | `string` | 是否首营Y/N | 接口本字段不声明null；空字符串仍可能未知 |
| `FirstSaleStatus` | `string` | 首营审核状态 | 接口本字段不声明null；空字符串仍可能未知 |

### 公司注册资料 · companyRegistration

结构：`normalized-design-data`；按SQL和动态字段定义的设计投影；不是API响应包。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Address` | `string` | 本实体地址或棚架 | 接口本字段不声明null；空字符串仍可能未知 |
| `USCI` | `string` | 统一社会信用代码 | 接口本字段不声明null；空字符串仍可能未知 |
| `Term` | `string` | 营业期限 | 接口本字段不声明null；空字符串仍可能未知 |
| `BusinessLicense` | `string` | 经营许可证 | 接口本字段不声明null；空字符串仍可能未知 |
| `DateBusinessExp` | `string` | 经营许可有效期 | 接口本字段不声明null；空字符串仍可能未知 |
| `ProduceLicense` | `string` | 生产许可证 | 接口本字段不声明null；空字符串仍可能未知 |
| `DateProduceExp` | `string` | 生产许可有效期 | 接口本字段不声明null；空字符串仍可能未知 |
| `WarrantyAgreement` | `string` | 质量保证协议 | 接口本字段不声明null；空字符串仍可能未知 |
| `DateWarrantExp` | `string` | 质量协议有效期 | 接口本字段不声明null；空字符串仍可能未知 |
| `ContractNumber` | `string` | 注册资料合同编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `DateContractExp` | `string` | 合同有效期 | 接口本字段不声明null；空字符串仍可能未知 |
| `Attorney` | `string` | 授权委托书 | 接口本字段不声明null；空字符串仍可能未知 |
| `DateAttorneyExp` | `string` | 委托有效期 | 接口本字段不声明null；空字符串仍可能未知 |
| `Contactor` | `string` | 联系人 | 接口本字段不声明null；空字符串仍可能未知 |
| `PhoneNumber` | `string` | 联系电话 | 接口本字段不声明null；空字符串仍可能未知 |
| `FaxNumber` | `string` | 传真 | 接口本字段不声明null；空字符串仍可能未知 |
| `StoreContactor` | `string` | 仓储联系人 | 接口本字段不声明null；空字符串仍可能未知 |
| `StorePhone` | `string` | 仓储电话 | 接口本字段不声明null；空字符串仍可能未知 |
| `StoreAddress` | `string` | 仓储地址 | 接口本字段不声明null；空字符串仍可能未知 |
| `BusinessScope` | `string` | 经营范围只读 | 接口本字段不声明null；空字符串仍可能未知 |
| `Audit3` | `string` | 三级审核人只读 | 接口本字段不声明null；空字符串仍可能未知 |
| `AuditDate3` | `string` | 三级审核时间只读 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerID` | `string` | 客户业务编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `Type` | `string` | 本实体类别原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Legal` | `string` | 企业法人 | 接口本字段不声明null；空字符串仍可能未知 |
| `Capital` | `string` | 注册资本原文本 | 接口本字段不声明null；空字符串仍可能未知 |
| `Class` | `string` | 本实体分类原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Buyer` | `string` | 货主采购员 | 接口本字段不声明null；空字符串仍可能未知 |
| `PaymentMethod` | `string` | 结款方式 | 接口本字段不声明null；空字符串仍可能未知 |
| `Audit1` | `string` | 一级审核人只读 | 接口本字段不声明null；空字符串仍可能未知 |
| `AuditDate1` | `string` | 一级审核时间只读 | 接口本字段不声明null；空字符串仍可能未知 |
| `Audit2` | `string` | 二级审核人只读 | 接口本字段不声明null；空字符串仍可能未知 |
| `AuditDate2` | `string` | 二级审核时间只读 | 接口本字段不声明null；空字符串仍可能未知 |

### 供应商评价 · companyEvaluations

结构：`normalized-design-data`；按SQL和动态字段定义的设计投影；不是API响应包。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Remarks` | `string` | 备注原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `RecodeDate` | `string` | 审计记录时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `ID` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerID` | `string` | 客户业务编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `Credit` | `number` | 信誉评分10/8/4/0 | 接口本字段不声明null；空字符串仍可能未知 |
| `Tec` | `number` | 技术评分0至10 | 接口本字段不声明null；空字符串仍可能未知 |
| `Price` | `number` | 价格原值，单位不全局推定 | 接口本字段不声明null；空字符串仍可能未知 |
| `Recoder` | `string` | 匿名记录人 | 接口本字段不声明null；空字符串仍可能未知 |

### 产品 · products

结构：`normalized-design-data`；按SQL和动态字段定义的设计投影；不是API响应包。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Classify` | `string` | 产品分类动态值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Sort` | `string` | 产品小类动态值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Producer` | `string` | 制造商原值，未核可空 | 接口本字段不声明null；空字符串仍可能未知 |
| `RecodDate` | `string` | 录入日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `Remarks` | `string` | 备注原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `PMID` | `string` | 产品业务编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `ProductName` | `string` | 产品名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `ProductModel` | `string` | 规格型号非机型 | 接口本字段不声明null；空字符串仍可能未知 |
| `Category` | `string` | 当前查询数据集或产品类别 | 接口本字段不声明null；空字符串仍可能未知 |
| `Description` | `string` | 描述正文 | 接口本字段不声明null；空字符串仍可能未知 |
| `FirstSale` | `string` | 是否首营Y/N | 接口本字段不声明null；空字符串仍可能未知 |
| `FirstSaleStatus` | `string` | 首营审核状态 | 接口本字段不声明null；空字符串仍可能未知 |
| `Recoder` | `string` | 匿名记录人 | 接口本字段不声明null；空字符串仍可能未知 |

### 供应产品关联 · companyProducts

结构：`normalized-design-data`；按SQL和动态字段定义的设计投影；不是API响应包。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Remark` | `string` | 供应备注或本实体附注 | 接口本字段不声明null；空字符串仍可能未知 |
| `RecodDate` | `string` | 录入日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerID` | `string` | 客户业务编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `PMID` | `string` | 产品业务编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `ProductName` | `string` | 产品名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `ProductModel` | `string` | 规格型号非机型 | 接口本字段不声明null；空字符串仍可能未知 |
| `Recoder` | `string` | 匿名记录人 | 接口本字段不声明null；空字符串仍可能未知 |

### 安装设备 · installedDevices

结构：`normalized-design-data`；按SQL和动态字段定义的设计投影；不是API响应包。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `ModelForNASU` | `string` | NASU型号原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `BU` | `string` | 业务单元原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Producer` | `string` | 制造商原值，未核可空 | 接口本字段不声明null；空字符串仍可能未知 |
| `Region` | `string` | 省份 | 接口本字段不声明null；空字符串仍可能未知 |
| `City` | `string` | 城市 | 接口本字段不声明null；空字符串仍可能未知 |
| `District` | `string` | 区县 | 接口本字段不声明null；空字符串仍可能未知 |
| `天勤区域` | `string` | 天勤区域 | 接口本字段不声明null；空字符串仍可能未知 |
| `SKNo` | `string` | SKNo原编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `SoftwareVersionForCT` | `string` | CT软件版本 | 接口本字段不声明null；空字符串仍可能未知 |
| `Contact` | `string` | 设备联系人 | 接口本字段不声明null；空字符串仍可能未知 |
| `职务` | `string` | 职务 | 接口本字段不声明null；空字符串仍可能未知 |
| `Extension` | `string` | 设备联系方式 | 接口本字段不声明null；空字符串仍可能未知 |
| `医院联系人手机` | `string` | 医院联系人手机 | 接口本字段不声明null；空字符串仍可能未知 |
| `Remarks` | `string` | 备注原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `GetInsCheckDate` | `string` | 获得立项申请单日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `GetConfigDate` | `string` | 获得配置单日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `GetServiceXYDate` | `string` | 获得维修协议复印件日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `GetShippingSheetDate` | `string` | 获得装船单日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `BLDate` | `string` | 装船日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `ETADate` | `string` | 设备到医院日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `GetSpecialItemDate` | `string` | 获得特殊条款单日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `GetServiceXYOriginalDate` | `string` | 获得维修协议书原件日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `SiteCheckDate` | `string` | 现场检查结束日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `SiteCheckPerson` | `string` | 现场验收责任人 | 接口本字段不声明null；空字符串仍可能未知 |
| `TrainingProposeDate` | `string` | 培训申请日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `RBLDate` | `string` | 设备生产日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `FromDate` | `string` | 安装开始时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `ENG1` | `string` | 安装开始责任人 | 接口本字段不声明null；空字符串仍可能未知 |
| `InstallBeginPerson` | `string` | 安装工程师 | 接口本字段不声明null；空字符串仍可能未知 |
| `ToDate` | `string` | 安装结束时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `InstallEndPerson` | `string` | 安装结束责任人 | 接口本字段不声明null；空字符串仍可能未知 |
| `TrainingFinishDate` | `string` | 应用培训结束日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `TrainingPerson` | `string` | 应用培训责任人 | 接口本字段不声明null；空字符串仍可能未知 |
| `InstallationCompleteDate` | `string` | 签字验收日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `InstallCompletePerson` | `string` | 签字验收责任人 | 接口本字段不声明null；空字符串仍可能未知 |
| `TWDate` | `string` | 佳能保修结束日期字段 | 接口本字段不声明null；空字符串仍可能未知 |
| `SWDate` | `string` | CMC保修结束日期字段 | 接口本字段不声明null；空字符串仍可能未知 |
| `SApparatusID` | `string` | 安装设备号 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerID` | `string` | 客户业务编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerName` | `string` | 机构显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApparatusModel` | `string` | 设备型号，样本为结构占位 | 接口本字段不声明null；空字符串仍可能未知 |
| `Area` | `string` | 业务区域，不等同MyArea | 接口本字段不声明null；空字符串仍可能未知 |
| `StreetApt` | `string` | 地址 | 接口本字段不声明null；空字符串仍可能未知 |
| `StatusInUse` | `string` | 安装设备使用状态中文 | 接口本字段不声明null；空字符串仍可能未知 |
| `PersonInCharge` | `string` | 责任工程师 | 接口本字段不声明null；空字符串仍可能未知 |
| `PersonInChargeSales` | `string` | 销售负责人 | 接口本字段不声明null；空字符串仍可能未知 |
| `SeriesNo` | `string` | 单件序列号，SAMPLE标识 | 接口本字段不声明null；空字符串仍可能未知 |

### 设备子项 · deviceComponents

结构：`normalized-design-data`；按SQL和动态字段定义的设计投影；不是API响应包。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Description` | `string` | 描述正文 | 接口本字段不声明null；空字符串仍可能未知 |
| `DeviceNum` | `string` | 设备子项数量原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `InstallDate` | `string` | 子项安装日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `SliceCountBegin` | `string` | 曝光计数开始值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Remark` | `string` | 供应备注或本实体附注 | 接口本字段不声明null；空字符串仍可能未知 |
| `RecordDate` | `string` | 记录日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `SaledDeviceID` | `string` | 设备号加两位子项号 | 接口本字段不声明null；空字符串仍可能未知 |
| `SApparatusID` | `string` | 安装设备号 | 接口本字段不声明null；空字符串仍可能未知 |
| `DeviceNo` | `string` | 设备子项编号或名称原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `SeriesNo` | `string` | 单件序列号，SAMPLE标识 | 接口本字段不声明null；空字符串仍可能未知 |
| `Status` | `string` | 本实体状态原值，枚举附件明确用途 | 接口本字段不声明null；空字符串仍可能未知 |
| `BrokenDate` | `string` | 设备停用报废日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `SliceCountEnd` | `string` | 曝光计数结束值 | 接口本字段不声明null；空字符串仍可能未知 |
| `RefNo` | `string` | 业务关联号，来源按本实体 | 接口本字段不声明null；空字符串仍可能未知 |
| `Recoder` | `string` | 匿名记录人 | 接口本字段不声明null；空字符串仍可能未知 |

### 装机部件 · installedParts

结构：`normalized-design-data`；按SQL和动态字段定义的设计投影；不是API响应包。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Unit` | `string` | 单位动态值 | 接口本字段不声明null；空字符串仍可能未知 |
| `InstallDate` | `string` | 子项安装日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `Remark` | `string` | 供应备注或本实体附注 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApparatusPartsID` | `string` | 设备号加三位部件号 | 接口本字段不声明null；空字符串仍可能未知 |
| `SApparatusID` | `string` | 安装设备号 | 接口本字段不声明null；空字符串仍可能未知 |
| `PartsName` | `string` | 部品名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `PartsNo` | `string` | 零件型号编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `SeriesNo` | `string` | 单件序列号，SAMPLE标识 | 接口本字段不声明null；空字符串仍可能未知 |
| `CAPTCHA` | `string` | 防伪号，SAMPLE标识 | 接口本字段不声明null；空字符串仍可能未知 |
| `Status` | `string` | 本实体状态原值，枚举附件明确用途 | 接口本字段不声明null；空字符串仍可能未知 |
| `RemoveDate` | `string` | 部件拆除日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `RemoveReason` | `string` | 拆除原因 | 接口本字段不声明null；空字符串仍可能未知 |
| `RefNo` | `string` | 业务关联号，来源按本实体 | 接口本字段不声明null；空字符串仍可能未知 |

### CRM医院资料 · crmHospital

结构：`CRMHospitalInfoItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `CustomerId` | `string` | 客户业务编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `HospitalLevel` | `string` | 医院等级 | 接口本字段不声明null；空字符串仍可能未知 |
| `HospitalNature` | `string` | 医院属性 | 接口本字段不声明null；空字符串仍可能未知 |
| `AnnualRevenue` | `string` | 医院年收入，千万元 | 接口本字段不声明null；空字符串仍可能未知 |
| `ImagingRevenue` | `string` | 影像年收入，千万元 | 接口本字段不声明null；空字符串仍可能未知 |
| `BedCount` | `string` | 床位数，张 | 接口本字段不声明null；空字符串仍可能未知 |
| `OutpatientVolume` | `string` | 门诊量，人次 | 接口本字段不声明null；空字符串仍可能未知 |
| `HospitalSpecialty` | `string` | 医院特色 | 接口本字段不声明null；空字符串仍可能未知 |
| `DevelopmentPlan` | `string` | 发展规划 | 接口本字段不声明null；空字符串仍可能未知 |
| `OtherInfo` | `string` | 其他信息 | 接口本字段不声明null；空字符串仍可能未知 |
| `TaxRegistration` | `string` | 纳税识别号 | 接口本字段不声明null；空字符串仍可能未知 |
| `BankDeposit` | `string` | 开户银行 | 接口本字段不声明null；空字符串仍可能未知 |
| `BankAccount` | `string` | 银行账号 | 接口本字段不声明null；空字符串仍可能未知 |
| `ReceiptPhone` | `string` | 开票电话 | 接口本字段不声明null；空字符串仍可能未知 |
| `ReceiptAddress` | `string` | 开票地址 | 接口本字段不声明null；空字符串仍可能未知 |
| `PostAddress` | `string` | 邮寄地址 | 接口本字段不声明null；空字符串仍可能未知 |

### CRM关联人员 · crmPersons

结构：`CRMPersonItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `Name` | `string` | 姓名或岗位显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `Department` | `string` | 部门或本实体科室 | 接口本字段不声明null；空字符串仍可能未知 |
| `Position` | `string` | 职务 | 接口本字段不声明null；空字符串仍可能未知 |
| `ProjectRole` | `string` | 项目角色 | 接口本字段不声明null；空字符串仍可能未知 |
| `Influence` | `string` | 影响力评分 | 接口本字段不声明null；空字符串仍可能未知 |
| `Detail` | `string` | 实体明细或描述原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `PhonePrimary` | `string` | 联系方式1 | 接口本字段不声明null；空字符串仍可能未知 |
| `PhoneSecondary` | `string` | 联系方式2 | 接口本字段不声明null；空字符串仍可能未知 |
| `PhoneTertiary` | `string` | 联系方式3 | 接口本字段不声明null；空字符串仍可能未知 |
| `CompanyRelation` | `string` | 关系评分原字段 | 接口本字段不声明null；空字符串仍可能未知 |
| `ProjectUsage` | `string` | 关系评分原字段，页面含历史标签差异 | 接口本字段不声明null；空字符串仍可能未知 |
| `Birthday` | `string` | 联系人生日 | 接口本字段不声明null；空字符串仍可能未知 |
| `WechatAdded` | `string` | 微信添加Y/N | 接口本字段不声明null；空字符串仍可能未知 |
| `RelatedCompany` | `string` | 关联公司 | 接口本字段不声明null；空字符串仍可能未知 |
| `Recoder` | `string` | 匿名记录人 | 接口本字段不声明null；空字符串仍可能未知 |
| `RecoderDate` | `string` | 记录时间 | 接口本字段不声明null；空字符串仍可能未知 |

### CRM总体目标 · crmTargets

结构：`normalized-design-data`；按SQL和动态字段定义的设计投影；不是API响应包。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `FormulateDate` | `string` | 目标制定日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `Authorization` | `string` | 授权原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `TargetId` | `string` | 总体目标编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `SApparatusId` | `string` | 安装设备号 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApparatusModel` | `string` | 设备型号，样本为结构占位 | 接口本字段不声明null；空字符串仍可能未知 |
| `PersonInChargeSales` | `string` | 销售负责人 | 接口本字段不声明null；空字符串仍可能未知 |
| `GeneralTarget` | `string` | 总体目标 | 接口本字段不声明null；空字符串仍可能未知 |
| `CompleteStatus` | `string` | 目标完成情况 | 接口本字段不声明null；空字符串仍可能未知 |
| `Attention` | `string` | 关注A至D | 接口本字段不声明null；空字符串仍可能未知 |

### CRM第三方 · crmThirdCompanies

结构：`CRMThirdCompanyItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `CompanyName` | `string` | 第三方公司名 | 接口本字段不声明null；空字符串仍可能未知 |
| `Engineer` | `string` | 工程师或销售显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `Detail` | `string` | 实体明细或描述原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Plan` | `string` | 第三方后续计划 | 接口本字段不声明null；空字符串仍可能未知 |
| `Recoder` | `string` | 匿名记录人 | 接口本字段不声明null；空字符串仍可能未知 |
| `RecoderDate` | `string` | 记录时间 | 接口本字段不声明null；空字符串仍可能未知 |

### CRM采购计划 · crmPurchasePlans

结构：`CRMPurchasePlanItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `Product` | `string` | 采购需求产品 | 接口本字段不声明null；空字符串仍可能未知 |
| `Budget` | `string` | 预算原文本，单位未证实 | 接口本字段不声明null；空字符串仍可能未知 |
| `Memo` | `string` | 说明原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `Recoder` | `string` | 匿名记录人 | 接口本字段不声明null；空字符串仍可能未知 |
| `RecoderDate` | `string` | 记录时间 | 接口本字段不声明null；空字符串仍可能未知 |

### CRM其他科室 · crmOtherDepartments

结构：`CRMOtherDepartmentItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `DepartmentName` | `string` | 其他科室名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `Detail` | `string` | 实体明细或描述原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Recoder` | `string` | 匿名记录人 | 接口本字段不声明null；空字符串仍可能未知 |
| `RecoderDate` | `string` | 记录时间 | 接口本字段不声明null；空字符串仍可能未知 |

### CRM设备画像 · crmDeviceProfiles

结构：`CRMDeviceInfoItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `SApparatusId` | `string` | 安装设备号 | 接口本字段不声明null；空字符串仍可能未知 |
| `Bu` | `string` | 业务单元原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApparatusModel` | `string` | 设备型号，样本为结构占位 | 接口本字段不声明null；空字符串仍可能未知 |
| `Producer` | `string` | 制造商原值，未核可空 | 接口本字段不声明null；空字符串仍可能未知 |
| `Type` | `string` | 本实体类别原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Sn` | `string` | 设备序列号 | 接口本字段不声明null；空字符串仍可能未知 |
| `PatientVolume` | `string` | 病人量原文本 | 接口本字段不声明null；空字符串仍可能未知 |
| `MaintenanceStatus` | `string` | 维保状况原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `MaintenancePrice` | `string` | 维保价格原文本 | 接口本字段不声明null；空字符串仍可能未知 |
| `ContractType` | `string` | 合同类型原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerLevel` | `string` | 客户级别M1等 | 接口本字段不声明null；空字符串仍可能未知 |
| `TubeSliceCount` | `string` | 球管曝光计数文本 | 接口本字段不声明null；空字符串仍可能未知 |
| `InstallationCompleteDate` | `string` | 签字验收日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `ContractEndDate` | `string` | 合同结束日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `WarrantyEndDate` | `string` | 保修日期原字段，部分厂家源列为Start | 接口本字段不声明null；空字符串仍可能未知 |
| `WorkstationStatus` | `string` | 工作站W未知Y有N无 | 接口本字段不声明null；空字符串仍可能未知 |
| `WorkstationBrand` | `string` | 工作站品牌 | 接口本字段不声明null；空字符串仍可能未知 |
| `WorkstationModel` | `string` | 工作站型号 | 接口本字段不声明null；空字符串仍可能未知 |
| `DeviceUsage` | `string` | 设备使用情况 | 接口本字段不声明null；空字符串仍可能未知 |
| `MaintenanceCompany` | `string` | 维保公司 | 接口本字段不声明null；空字符串仍可能未知 |
| `DeviceConfig` | `string` | 设备配置原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `Dealer` | `string` | 经销商 | 接口本字段不声明null；空字符串仍可能未知 |
| `SalesPerson` | `string` | 设备销售人员 | 接口本字段不声明null；空字符串仍可能未知 |
| `Memo` | `string` | 说明原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `TubeInstallationDate` | `string` | 球管安装日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `TubeStatus` | `string` | 球管关注状态 | 接口本字段不声明null；空字符串仍可能未知 |
| `TubeDetail` | `string` | 球管记录说明 | 接口本字段不声明null；空字符串仍可能未知 |
| `Recoder` | `string` | 匿名记录人 | 接口本字段不声明null；空字符串仍可能未知 |
| `RecoderDate` | `string` | 记录时间 | 接口本字段不声明null；空字符串仍可能未知 |

### F/P业务机会 · funnelOpportunities

结构：`FunnelDetailItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `ServiceType` | `string` | 服务类型原值，按实体解释 | 接口本字段不声明null；空字符串仍可能未知 |
| `PipelineClass` | `string` | 业务机会分级 | 接口本字段不声明null；空字符串仍可能未知 |
| `Progress` | `string` | 成单概率百分比 | 接口本字段不声明null；空字符串仍可能未知 |
| `TargetMonth` | `string` | 预计结单月份 | 接口本字段不声明null；空字符串仍可能未知 |
| `Benefit` | `string` | 预计进单金额字符串 | 接口本字段不声明null；空字符串仍可能未知 |
| `BiddingProcedure` | `string` | 项目完成方式 | 接口本字段不声明null；空字符串仍可能未知 |
| `TotalMcWithVat` | `string` | 含税合同额字符串 | 接口本字段不声明null；空字符串仍可能未知 |
| `StartDate` | `string` | 开始日期时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `EndDate` | `string` | 结束日期时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `Needs` | `string` | 客户需求 | 接口本字段不声明null；空字符串仍可能未知 |
| `Scheme` | `string` | 可提供方案 | 接口本字段不声明null；空字符串仍可能未知 |
| `Status` | `string` | 本实体状态原值，枚举附件明确用途 | 接口本字段不声明null；空字符串仍可能未知 |
| `Reason` | `string` | 原因原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `Remarks` | `string` | 备注原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `PipelineId` | `string` | F/P业务机会主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `SApparatusId` | `string` | 安装设备号 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerName` | `string` | 机构显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `Producer` | `string` | 制造商原值，未核可空 | 接口本字段不声明null；空字符串仍可能未知 |
| `Type` | `string` | 本实体类别原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApparatusModel` | `string` | 设备型号，样本为结构占位 | 接口本字段不声明null；空字符串仍可能未知 |
| `Area` | `string` | 业务区域，不等同MyArea | 接口本字段不声明null；空字符串仍可能未知 |
| `Region` | `string` | 省份 | 接口本字段不声明null；空字符串仍可能未知 |
| `City` | `string` | 城市 | 接口本字段不声明null；空字符串仍可能未知 |
| `Recoder` | `string` | 匿名记录人 | 接口本字段不声明null；空字符串仍可能未知 |
| `RecoderDate` | `string` | 记录时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `PersonInCharge` | `string` | 责任工程师 | 接口本字段不声明null；空字符串仍可能未知 |
| `PersonInChargeSales` | `string` | 销售负责人 | 接口本字段不声明null；空字符串仍可能未知 |
| `PersonInChargeSales08` | `string` | 关联销售08 | 接口本字段不声明null；空字符串仍可能未知 |

### 拜访计划 · visitPlans

结构：`BlackboardVisitPlanDetailItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `RefNo` | `string` | 业务关联号，来源按本实体 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerName` | `string` | 机构显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `Producer` | `string` | 制造商原值，未核可空 | 接口本字段不声明null；空字符串仍可能未知 |
| `Bu` | `string` | 业务单元原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApparatusModel` | `string` | 设备型号，样本为结构占位 | 接口本字段不声明null；空字符串仍可能未知 |
| `Recoder` | `string` | 匿名记录人 | 接口本字段不声明null；空字符串仍可能未知 |
| `RecoderDate` | `string` | 记录时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `ScheduleDate` | `string` | 计划日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `PeriodicalTarget` | `string` | 阶段性目标 | 接口本字段不声明null；空字符串仍可能未知 |
| `PeriodicalTargetId` | `string` | 阶段目标主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `ScheduleInfo` | `string` | 计划说明 | 接口本字段不声明null；空字符串仍可能未知 |
| `ScheduleObjective` | `string` | 计划目的 | 接口本字段不声明null；空字符串仍可能未知 |
| `AuditAdvice` | `string` | 审核意见 | 接口本字段不声明null；空字符串仍可能未知 |
| `ScheduleResult` | `string` | 执行结果 | 接口本字段不声明null；空字符串仍可能未知 |
| `SchedulePlan` | `string` | 后续策略 | 接口本字段不声明null；空字符串仍可能未知 |
| `PlanStatus` | `string` | 计划状态 | 接口本字段不声明null；空字符串仍可能未知 |
| `CompleteStatus` | `string` | 目标完成情况 | 接口本字段不声明null；空字符串仍可能未知 |
| `AuditDate` | `string` | 审核时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `ReportDate` | `string` | 报告日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `CloseDate` | `string` | 关闭时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `PersonInChargeSales` | `string` | 销售负责人 | 接口本字段不声明null；空字符串仍可能未知 |
| `SeriesNo` | `string` | 单件序列号，SAMPLE标识 | 接口本字段不声明null；空字符串仍可能未知 |
| `Area` | `string` | 业务区域，不等同MyArea | 接口本字段不声明null；空字符串仍可能未知 |
| `SApparatusId` | `string` | 安装设备号 | 接口本字段不声明null；空字符串仍可能未知 |
| `GeneralTarget` | `string` | 总体目标 | 接口本字段不声明null；空字符串仍可能未知 |

### 报修与在线受付 · onlineReceipts

结构：`HomeOnlineSupportDetailItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `CcNo` | `string` | 在线受付编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `RefNo` | `string` | 业务关联号，来源按本实体 | 接口本字段不声明null；空字符串仍可能未知 |
| `OriRefNo` | `string` | 残件母号或原工单号 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerName` | `string` | 机构显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApparatusModel` | `string` | 设备型号，样本为结构占位 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApparatusId` | `string` | 安装设备号 | 接口本字段不声明null；空字符串仍可能未知 |
| `Area` | `string` | 业务区域，不等同MyArea | 接口本字段不声明null；空字符串仍可能未知 |
| `Region` | `string` | 省份 | 接口本字段不声明null；空字符串仍可能未知 |
| `City` | `string` | 城市 | 接口本字段不声明null；空字符串仍可能未知 |
| `Bu` | `string` | 业务单元原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Producer` | `string` | 制造商原值，未核可空 | 接口本字段不声明null；空字符串仍可能未知 |
| `ProducerNo` | `string` | 厂家关联编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `ProducerCategory` | `string` | 厂家分类原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `ServiceType` | `string` | 服务类型原值，按实体解释 | 接口本字段不声明null；空字符串仍可能未知 |
| `RepairSource` | `string` | 报修来源 | 接口本字段不声明null；空字符串仍可能未知 |
| `Swo` | `string` | 数坤SWO厂家工单号 | 接口本字段不声明null；空字符串仍可能未知 |
| `SwoDate` | `string` | SWO日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `ReceiveTime` | `string` | 受付时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `ReceivePerson` | `string` | 受付人 | 接口本字段不声明null；空字符串仍可能未知 |
| `ReceiveExpert` | `string` | 受付专家 | 接口本字段不声明null；空字符串仍可能未知 |
| `ReporterEngineer` | `string` | 报修工程师 | 接口本字段不声明null；空字符串仍可能未知 |
| `SalesName` | `string` | 销售姓名 | 接口本字段不声明null；空字符串仍可能未知 |
| `PersonInCharge` | `string` | 责任工程师 | 接口本字段不声明null；空字符串仍可能未知 |
| `ContactName` | `string` | 联系人 | 接口本字段不声明null；空字符串仍可能未知 |
| `ContactDuty` | `string` | 联系人职务 | 接口本字段不声明null；空字符串仍可能未知 |
| `ContactPhone` | `string` | 联系电话 | 接口本字段不声明null；空字符串仍可能未知 |
| `Remarks` | `string` | 备注原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `SolvedStatus` | `string` | 技术解决状态，已/中/未 | 接口本字段不声明null；空字符串仍可能未知 |
| `DispatchDate` | `string` | 派工日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `DispatchedText` | `string` | 区域派工展示文字 | 接口本字段不声明null；空字符串仍可能未知 |
| `CanSave` | `bool` | 内容可保存能力 | 接口本字段不声明null；空字符串仍可能未知 |
| `CanUseDefaultValues` | `bool` | 是否可取受付默认值 | 接口本字段不声明null；空字符串仍可能未知 |

### 在线处理表单 · onlineAcceptForms

结构：`HomeOnlineSupportAcceptForm`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `FaultClass` | `string` | 故障级别A停机B部分C小故障D正常 | 接口本字段不声明null；空字符串仍可能未知 |
| `FaultDate` | `string` | 故障发生日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `FaultTypeBig` | `string` | 故障大类动态 | 接口本字段不声明null；空字符串仍可能未知 |
| `FaultTypeSmall` | `string` | 故障小类动态 | 接口本字段不声明null；空字符串仍可能未知 |
| `FaultDescribe` | `string` | 故障现象 | 接口本字段不声明null；空字符串仍可能未知 |
| `ExpertAdvice` | `string` | 专家建议 | 接口本字段不声明null；空字符串仍可能未知 |
| `CaseProperties` | `string` | 案件性质 | 接口本字段不声明null；空字符串仍可能未知 |
| `FaultProperties` | `string` | 故障新老性质 | 接口本字段不声明null；空字符串仍可能未知 |
| `Result` | `string` | 本实体处理或审核结果 | 接口本字段不声明null；空字符串仍可能未知 |
| `FaultOriRefNo` | `string` | 老故障残件母号 | 接口本字段不声明null；空字符串仍可能未知 |
| `StandardWorkhours` | `string` | 标准工时 | 接口本字段不声明null；空字符串仍可能未知 |
| `ExpertWorkhours` | `string` | 在线专家建议工时 | 接口本字段不声明null；空字符串仍可能未知 |
| `Remarks` | `string` | 备注原文 | 接口本字段不声明null；空字符串仍可能未知 |

### 工程师派工 · dispatches

结构：`EngineerDispatchDetailItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `RefNo` | `string` | 业务关联号，来源按本实体 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerName` | `string` | 机构显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApparatusModel` | `string` | 设备型号，样本为结构占位 | 接口本字段不声明null；空字符串仍可能未知 |
| `DispatchEngineer` | `string` | 派工执行工程师 | 接口本字段不声明null；空字符串仍可能未知 |
| `LoginName` | `string` | 员工登录名 | 接口本字段不声明null；空字符串仍可能未知 |
| `DispatchDateText` | `string` | 派工日期展示 | 接口本字段不声明null；空字符串仍可能未知 |
| `SolvedDateText` | `string` | 技术解决日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `StartDateText` | `string` | 开始日期展示 | 接口本字段不声明null；空字符串仍可能未知 |
| `EndDateText` | `string` | 结束日期展示 | 接口本字段不声明null；空字符串仍可能未知 |
| `ResultText` | `string` | 处理结果展示文字 | 接口本字段不声明null；空字符串仍可能未知 |
| `SolvedStatus` | `string` | 技术解决状态，已/中/未 | 接口本字段不声明null；空字符串仍可能未知 |
| `Description` | `string` | 描述正文 | 接口本字段不声明null；空字符串仍可能未知 |
| `SApparatusId` | `string` | 安装设备号 | 接口本字段不声明null；空字符串仍可能未知 |
| `Area` | `string` | 业务区域，不等同MyArea | 接口本字段不声明null；空字符串仍可能未知 |
| `Region` | `string` | 省份 | 接口本字段不声明null；空字符串仍可能未知 |
| `BU` | `string` | 业务单元原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Producer` | `string` | 制造商原值，未核可空 | 接口本字段不声明null；空字符串仍可能未知 |
| `ContractNo` | `string` | 本实体合同或财务关联编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `PersonInChargeSales` | `string` | 销售负责人 | 接口本字段不声明null；空字符串仍可能未知 |
| `PersonInChargeSales08` | `string` | 关联销售08 | 接口本字段不声明null；空字符串仍可能未知 |
| `PersonInChargeSales09` | `string` | 关联销售09 | 接口本字段不声明null；空字符串仍可能未知 |
| `RequesterBy` | `string` | 出差工程师 | 接口本字段不声明null；空字符串仍可能未知 |
| `CloseDate` | `string` | 关闭时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `WorkHours` | `string` | 工作小时文本 | 接口本字段不声明null；空字符串仍可能未知 |
| `ServiceType` | `string` | 服务类型原值，按实体解释 | 接口本字段不声明null；空字符串仍可能未知 |
| `SystemStatus` | `string` | 系统状态原值，字典未核 | 接口本字段不声明null；空字符串仍可能未知 |
| `SWO` | `string` | 厂家SWO号 | 接口本字段不声明null；空字符串仍可能未知 |

### 数坤派单 · shukunOrders

结构：`ShuKunDetailItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `CanDispatch` | `bool` | 当前身份可派工的服务端能力 | 接口本字段不声明null；空字符串仍可能未知 |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `RefNo` | `string` | 业务关联号，来源按本实体 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerId` | `string` | 客户业务编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerName` | `string` | 机构显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `SApparatusId` | `string` | 安装设备号 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApparatusModel` | `string` | 设备型号，样本为结构占位 | 接口本字段不声明null；空字符串仍可能未知 |
| `Area` | `string` | 业务区域，不等同MyArea | 接口本字段不声明null；空字符串仍可能未知 |
| `TqArea` | `string` | 客户区域 | 接口本字段不声明null；空字符串仍可能未知 |
| `Region` | `string` | 省份 | 接口本字段不声明null；空字符串仍可能未知 |
| `City` | `string` | 城市 | 接口本字段不声明null；空字符串仍可能未知 |
| `Swo` | `string` | 数坤SWO厂家工单号 | 接口本字段不声明null；空字符串仍可能未知 |
| `Type` | `string` | 本实体类别原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Status` | `string` | 本实体状态原值，枚举附件明确用途 | 接口本字段不声明null；空字符串仍可能未知 |
| `Dispose` | `string` | 数坤处理结果，独立于Status | 接口本字段不声明null；空字符串仍可能未知 |
| `Worker` | `string` | 本实体人员原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Mobile` | `string` | 场地联系方式或本实体环境字段 | 接口本字段不声明null；空字符串仍可能未知 |
| `TqWorker` | `string` | 预派工程师 | 接口本字段不声明null；空字符串仍可能未知 |
| `Creator` | `string` | 业务创建人 | 接口本字段不声明null；空字符串仍可能未知 |
| `CreateTimeText` | `string` | 业务创建时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `PlanDateText` | `string` | 到场计划日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `Memo` | `string` | 说明原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `TqCustomerName` | `string` | 内部客户匹配名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `SkRegion` | `string` | 数坤区域 | 接口本字段不声明null；空字符串仍可能未知 |
| `Recoder` | `string` | 匿名记录人 | 接口本字段不声明null；空字符串仍可能未知 |
| `RecodeDate` | `string` | 审计记录时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `RefuseType` | `string` | 拒绝原因 | 接口本字段不声明null；空字符串仍可能未知 |
| `RefuseDetail` | `string` | 拒绝详细原因 | 接口本字段不声明null；空字符串仍可能未知 |
| `DispatchDateText` | `string` | 派工日期展示 | 接口本字段不声明null；空字符串仍可能未知 |
| `DispatchHours` | `string` | 建议派工工时 | 接口本字段不声明null；空字符串仍可能未知 |
| `DispatchMemo` | `string` | 派工注意事项 | 接口本字段不声明null；空字符串仍可能未知 |
| `Bu` | `string` | 业务单元原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `OriRefNo` | `string` | 残件母号或原工单号 | 接口本字段不声明null；空字符串仍可能未知 |
| `RepairSource` | `string` | 报修来源 | 接口本字段不声明null；空字符串仍可能未知 |
| `ModelType` | `string` | 机型类别原值 | 接口本字段不声明null；空字符串仍可能未知 |

### 小黑板短期安排 · pendingArrangements

结构：`PendingArrangementItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `RefNo` | `string` | 业务关联号，来源按本实体 | 接口本字段不声明null；空字符串仍可能未知 |
| `Area` | `string` | 业务区域，不等同MyArea | 接口本字段不声明null；空字符串仍可能未知 |
| `Region` | `string` | 省份 | 接口本字段不声明null；空字符串仍可能未知 |
| `City` | `string` | 城市 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerName` | `string` | 机构显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApparatusModel` | `string` | 设备型号，样本为结构占位 | 接口本字段不声明null；空字符串仍可能未知 |
| `Projection` | `string` | 短期安排事项动态原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `ContractStatus` | `string` | 合同状态原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Producer` | `string` | 制造商原值，未核可空 | 接口本字段不声明null；空字符串仍可能未知 |
| `BU` | `string` | 业务单元原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Status` | `string` | 本实体状态原值，枚举附件明确用途 | 接口本字段不声明null；空字符串仍可能未知 |
| `Engineer` | `string` | 工程师或销售显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `StartDateText` | `string` | 开始日期展示 | 接口本字段不声明null；空字符串仍可能未知 |
| `EndDateText` | `string` | 结束日期展示 | 接口本字段不声明null；空字符串仍可能未知 |
| `DispatchDateText` | `string` | 派工日期展示 | 接口本字段不声明null；空字符串仍可能未知 |
| `Memo` | `string` | 说明原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `SApparatusId` | `string` | 安装设备号 | 接口本字段不声明null；空字符串仍可能未知 |
| `Swo` | `string` | 数坤SWO厂家工单号 | 接口本字段不声明null；空字符串仍可能未知 |
| `SwoDateText` | `string` | SWO日期展示 | 接口本字段不声明null；空字符串仍可能未知 |

### 合同点检 · maintenancePlans

结构：`DispatchMaintainBrowseItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `RefNo` | `string` | 业务关联号，来源按本实体 | 接口本字段不声明null；空字符串仍可能未知 |
| `ContractNo` | `string` | 本实体合同或财务关联编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerName` | `string` | 机构显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApparatusModel` | `string` | 设备型号，样本为结构占位 | 接口本字段不声明null；空字符串仍可能未知 |
| `TimeSpan` | `string` | 点检时间区间或已随维修进行 | 接口本字段不声明null；空字符串仍可能未知 |
| `DispatchEngineer` | `string` | 派工执行工程师 | 接口本字段不声明null；空字符串仍可能未知 |
| `ReceiveDate1` | `string` | 申请受付日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `Status` | `string` | 本实体状态原值，枚举附件明确用途 | 接口本字段不声明null；空字符串仍可能未知 |
| `BXDJSubmitToAreaDate1` | `string` | 点检提交区域日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `DispatchDate1` | `string` | 派工日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `IssueCategory` | `string` | 点检事项类别 | 接口本字段不声明null；空字符串仍可能未知 |
| `ContractStatus` | `string` | 合同状态原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `SApparatusID` | `string` | 安装设备号 | 接口本字段不声明null；空字符串仍可能未知 |
| `Area` | `string` | 业务区域，不等同MyArea | 接口本字段不声明null；空字符串仍可能未知 |
| `Region` | `string` | 省份 | 接口本字段不声明null；空字符串仍可能未知 |
| `BU` | `string` | 业务单元原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Producer` | `string` | 制造商原值，未核可空 | 接口本字段不声明null；空字符串仍可能未知 |

### 派工旅途 · dispatchTravel

结构：`DispatchWorkflowTravelItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `StartAddress` | `string` | 出发地点 | 接口本字段不声明null；空字符串仍可能未知 |
| `StartDate` | `string` | 开始日期时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `EndAddress` | `string` | 到达地点 | 接口本字段不声明null；空字符串仍可能未知 |
| `EndDate` | `string` | 结束日期时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `Hours` | `decimal` | 小时 | 接口本字段不声明null；空字符串仍可能未知 |

### 每日工作时间 · dispatchWork

结构：`DispatchWorkflowWorkItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `StartStatus` | `string` | 开始定位校验码0至4 | 接口本字段不声明null；空字符串仍可能未知 |
| `FinishStatus` | `string` | 结束定位校验码0至4 | 接口本字段不声明null；空字符串仍可能未知 |
| `StartDate` | `string` | 开始日期时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `EndDate` | `string` | 结束日期时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `Hours` | `decimal` | 小时 | 接口本字段不声明null；空字符串仍可能未知 |

### 曝光计数 · exposureRecords

结构：`DispatchWorkflowExposureItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Count` | `string` | 计数 | 接口本字段不声明null；空字符串仍可能未知 |
| `RecordDate` | `string` | 记录日期 | 接口本字段不声明null；空字符串仍可能未知 |

### 定位记录 · locations

结构：`normalized-design-data`；按SQL和动态字段定义的设计投影；不是API响应包。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `loca_lon` | `string` | 定位经度 | 接口本字段不声明null；空字符串仍可能未知 |
| `loca_lat` | `string` | 定位纬度 | 接口本字段不声明null；空字符串仍可能未知 |
| `location_result` | `string` | 定位服务结果原码 | 接口本字段不声明null；空字符串仍可能未知 |
| `ID` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `login` | `string` | 匿名登录标识 | 接口本字段不声明null；空字符串仍可能未知 |
| `RefNo` | `string` | 业务关联号，来源按本实体 | 接口本字段不声明null；空字符串仍可能未知 |
| `Location_Discription` | `string` | 定位描述原列，保留拼写 | 接口本字段不声明null；空字符串仍可能未知 |
| `Localtion_type` | `string` | 定位操作类别原列，保留拼写 | 接口本字段不声明null；空字符串仍可能未知 |
| `location_time` | `string` | 定位记录时间 | 接口本字段不声明null；空字符串仍可能未知 |

### 维修报告 · serviceReports

结构：`ReportDetailResult`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `RefNo` | `string` | 业务关联号，来源按本实体 | 接口本字段不声明null；空字符串仍可能未知 |
| `Usabstract` | `string` | 报告故障大类 | 接口本字段不声明null；空字符串仍可能未知 |
| `Detail` | `string` | 实体明细或描述原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `ModelStatus` | `string` | 报告结束设备状态D/A/B/C或合同设备状态，按实体 | 接口本字段不声明null；空字符串仍可能未知 |
| `ModelStatusText` | `string` | 报告设备状态中文 | 接口本字段不声明null；空字符串仍可能未知 |
| `Description` | `string` | 描述正文 | 接口本字段不声明null；空字符串仍可能未知 |
| `Solution` | `string` | 工作处理内容正文 | 接口本字段不声明null；空字符串仍可能未知 |
| `Memo` | `string` | 说明原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `Attachments` | `List<ReportAttachmentItem>` | 报告附件集合 | 接口本字段不声明null；空字符串仍可能未知 |

### 派工评分 · dispatchScores

结构：`DispatchScoreBrowseItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `RefNo` | `string` | 业务关联号，来源按本实体 | 接口本字段不声明null；空字符串仍可能未知 |
| `RequesterBy` | `string` | 出差工程师 | 接口本字段不声明null；空字符串仍可能未知 |
| `CusName` | `string` | 客户名 | 接口本字段不声明null；空字符串仍可能未知 |
| `Model` | `string` | 型号，样本为结构占位 | 接口本字段不声明null；空字符串仍可能未知 |
| `DispatchDate` | `string` | 派工日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `RecordDate` | `string` | 记录日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `ReviewDate` | `string` | 报告评分日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApproveDate` | `string` | 维修评分日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `ManagerScoreDate` | `string` | 经理评分日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `AppID` | `string` | 本实体申请或设备关联编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `Area` | `string` | 业务区域，不等同MyArea | 接口本字段不声明null；空字符串仍可能未知 |
| `BU` | `string` | 业务单元原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `HasScore` | `bool` | 是否已有评分 | 接口本字段不声明null；空字符串仍可能未知 |

### CANON部品目录 · partCatalogue

结构：`PartsBrowseItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `Partgrp` | `string` | 部品目录组号 | 接口本字段不声明null；空字符串仍可能未知 |
| `PARTCODE` | `string` | 目录部品代码 | 接口本字段不声明null；空字符串仍可能未知 |
| `BU` | `string` | 业务单元原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `PartsName` | `string` | 部品名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `PartsNo_TMSC` | `string` | 厂家部品零件号 | 接口本字段不声明null；空字符串仍可能未知 |
| `SupplyStatus` | `string` | 供货状态动态原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `RepairStatus` | `string` | 修理状态动态原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `RMBPrice1` | `decimal?` | 人民币目录价格，可空 | 允许或样本含null |
| `RMBRepair1` | `decimal?` | 人民币修理价格，可空 | 允许或样本含null |
| `SystemName` | `string` | 适用机型原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `SystemUnit` | `string` | 适用部位原值 | 接口本字段不声明null；空字符串仍可能未知 |

### 入库部品型号 · partModels

结构：`PartModelOption`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `ID` | `int` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `Label` | `string` | 显示标签 | 接口本字段不声明null；空字符串仍可能未知 |
| `PartsName` | `string` | 部品名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `PartsNo` | `string` | 零件型号编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `SystemName` | `string` | 适用机型原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `SystemUnit` | `string` | 适用部位原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Modality` | `string` | 部品型号业务单元 | 接口本字段不声明null；空字符串仍可能未知 |

### 库存部品 · stock

结构：`PartsDetailItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `NameId` | `string` | 库存主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `PartsName` | `string` | 部品名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `PartsNo` | `string` | 零件型号编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `SeriesNo` | `string` | 单件序列号，SAMPLE标识 | 接口本字段不声明null；空字符串仍可能未知 |
| `CAPTCHA` | `string` | 防伪号，SAMPLE标识 | 接口本字段不声明null；空字符串仍可能未知 |
| `BU` | `string` | 业务单元原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Status` | `string` | 本实体状态原值，枚举附件明确用途 | 接口本字段不声明null；空字符串仍可能未知 |
| `NowStock` | `string` | 当前库存文本，空未知非0 | 接口本字段不声明null；空字符串仍可能未知 |
| `LastStock` | `string` | 贷出量，浏览可能源last_stock1 | 接口本字段不声明null；空字符串仍可能未知 |
| `Abstract` | `string` | 本实体摘要 | 接口本字段不声明null；空字符串仍可能未知 |
| `Class` | `string` | 本实体分类原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `StoreHouse` | `string` | 库房代码 | 接口本字段不声明null；空字符串仍可能未知 |
| `Address` | `string` | 本实体地址或棚架 | 接口本字段不声明null；空字符串仍可能未知 |
| `BelongTo` | `string` | 部品归属 | 接口本字段不声明null；空字符串仍可能未知 |
| `CMCPart` | `string` | N/T/Q，不能转bool后丢来源 | 接口本字段不声明null；空字符串仍可能未知 |
| `SystemName` | `string` | 适用机型原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `SystemUnit` | `string` | 适用部位原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `ProducerName` | `string` | 制造商名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `ProducerModel` | `string` | 制造商型号 | 接口本字段不声明null；空字符串仍可能未知 |
| `ProducerPN` | `string` | 制造商零件号 | 接口本字段不声明null；空字符串仍可能未知 |
| `Source` | `string` | 部品来源或本实体来源 | 接口本字段不声明null；空字符串仍可能未知 |
| `Memos` | `string` | 说明原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `Description` | `string` | 描述正文 | 接口本字段不声明null；空字符串仍可能未知 |
| `Label` | `string` | 显示标签 | 接口本字段不声明null；空字符串仍可能未知 |
| `Note` | `string` | 附注 | 接口本字段不声明null；空字符串仍可能未知 |
| `StockTakingResult` | `string` | 盘点结果原值 | 接口本字段不声明null；空字符串仍可能未知 |

### 库存流水 · stockMovements

结构：`PartsLogItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `DeliverID` | `string` | 出库主单内部键 | 接口本字段不声明null；空字符串仍可能未知 |
| `RefNo` | `string` | 业务关联号，来源按本实体 | 接口本字段不声明null；空字符串仍可能未知 |
| `Worker` | `string` | 本实体人员原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Date` | `string` | 业务或记录日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `DocumentType` | `string` | 单据类型 | 接口本字段不声明null；空字符串仍可能未知 |
| `DocumentNo` | `string` | 可读单据号 | 接口本字段不声明null；空字符串仍可能未知 |
| `Summary` | `string` | 本实体票额或摘要原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Memo` | `string` | 说明原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `Provider` | `string` | 提供方 | 接口本字段不声明null；空字符串仍可能未知 |
| `Action` | `string` | 操作动作 | 接口本字段不声明null；空字符串仍可能未知 |
| `Owner` | `string` | 部品来源或责任人，按实体映射 | 接口本字段不声明null；空字符串仍可能未知 |

### 部品申请 · partsApplications

结构：`PartsAuditDetailItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `AppID` | `string` | 本实体申请或设备关联编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `RefNo` | `string` | 业务关联号，来源按本实体 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerName` | `string` | 机构显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApparatusModel` | `string` | 设备型号，样本为结构占位 | 接口本字段不声明null；空字符串仍可能未知 |
| `Applier` | `string` | 申请人显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApplyDate` | `string` | 申请时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `AuditSequence` | `string` | 当前审核步骤 | 接口本字段不声明null；空字符串仍可能未知 |
| `Auditor` | `string` | 审核人 | 接口本字段不声明null；空字符串仍可能未知 |
| `Area` | `string` | 业务区域，不等同MyArea | 接口本字段不声明null；空字符串仍可能未知 |
| `SApparatusID` | `string` | 安装设备号 | 接口本字段不声明null；空字符串仍可能未知 |
| `Region` | `string` | 省份 | 接口本字段不声明null；空字符串仍可能未知 |
| `AuditResult` | `string` | 审核结果，原码依业务 | 接口本字段不声明null；空字符串仍可能未知 |
| `AuditOpinion` | `string` | 审核意见 | 接口本字段不声明null；空字符串仍可能未知 |
| `ShippingAddress` | `string` | 收件地址 | 接口本字段不声明null；空字符串仍可能未知 |
| `Receiver` | `string` | 收件人 | 接口本字段不声明null；空字符串仍可能未知 |
| `ReceiverPhone` | `string` | 收件电话 | 接口本字段不声明null；空字符串仍可能未知 |
| `ShippingMethod` | `string` | 配送方式 | 接口本字段不声明null；空字符串仍可能未知 |
| `ExpectedArrivalTime` | `string` | 预计到货时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `Device` | `string` | 关联设备文本 | 接口本字段不声明null；空字符串仍可能未知 |
| `SeriesNo` | `string` | 单件序列号，SAMPLE标识 | 接口本字段不声明null；空字符串仍可能未知 |
| `TroubleDescription` | `string` | 故障描述 | 接口本字段不声明null；空字符串仍可能未知 |
| `Remarks` | `string` | 备注原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `WeekendSupplement` | `string` | 周末补充信息 | 接口本字段不声明null；空字符串仍可能未知 |

### 申请明细 · partsApplicationLines

结构：`SavePartsApplyItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `PartsName` | `string` | 部品名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `PartsNo` | `string` | 零件型号编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `Qty` | `string` | 数量，申请/库存规则不同 | 接口本字段不声明null；空字符串仍可能未知 |

### 部品审核节点 · partsAuditSteps

结构：`PartsAuditFlowItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Status` | `string` | 本实体状态原值，枚举附件明确用途 | 接口本字段不声明null；空字符串仍可能未知 |
| `AuditSequence` | `string` | 当前审核步骤 | 接口本字段不声明null；空字符串仍可能未知 |
| `AuditTime` | `string` | 审核时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `AuditResult` | `string` | 审核结果，原码依业务 | 接口本字段不声明null；空字符串仍可能未知 |
| `AuditOpinion` | `string` | 审核意见 | 接口本字段不声明null；空字符串仍可能未知 |
| `Auditor` | `string` | 审核人 | 接口本字段不声明null；空字符串仍可能未知 |

### 出库明细/借用领用 · deliveryRows

结构：`PartsDeliverRow`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `NameId` | `int?` | 库存主键 | 允许或样本含null |
| `PartsName` | `string` | 部品名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `PartsNo` | `string` | 零件型号编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `SeriesNo` | `string` | 单件序列号，SAMPLE标识 | 接口本字段不声明null；空字符串仍可能未知 |
| `Captcha` | `string` | 防伪号，SAMPLE标识 | 接口本字段不声明null；空字符串仍可能未知 |
| `Qty` | `int?` | 数量，申请/库存规则不同 | 允许或样本含null |
| `Operator` | `string` | 库管经办人 | 接口本字段不声明null；空字符串仍可能未知 |
| `Status` | `string` | 本实体状态原值，枚举附件明确用途 | 接口本字段不声明null；空字符串仍可能未知 |
| `OutDate` | `string` | 出库时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `DeliveryDate` | `string` | 发货日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `SignDate` | `string` | 客户签收时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `ConfirmDate` | `string` | 使用状态确认时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `ReturnDate` | `string` | 分站返回接收日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `ReturnSignDate` | `string` | 物流收货确认时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `WriteoffDate` | `string` | 销账日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `Memos` | `string` | 说明原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `StoreHouse` | `string` | 库房代码 | 接口本字段不声明null；空字符串仍可能未知 |
| `Address` | `string` | 本实体地址或棚架 | 接口本字段不声明null；空字符串仍可能未知 |
| `NowStock` | `int?` | 当前库存文本，空未知非0 | 允许或样本含null |
| `LastStock` | `int?` | 贷出量，浏览可能源last_stock1 | 允许或样本含null |
| `AppId` | `int?` | 申请主单内部键 | 允许或样本含null |
| `AppDetailId` | `int?` | 申请明细内部键 | 允许或样本含null |
| `Hso` | `string` | 历史hso原值，未证实中文释义 | 接口本字段不声明null；空字符串仍可能未知 |

### 出库主单 · deliveries

结构：`PartsDeliverOrder`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `DeliveryNo` | `string` | 可读出库发货单号 | 接口本字段不声明null；空字符串仍可能未知 |
| `RefNo` | `string` | 业务关联号，来源按本实体 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerName` | `string` | 机构显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApparatusModel` | `string` | 设备型号，样本为结构占位 | 接口本字段不声明null；空字符串仍可能未知 |
| `Area` | `string` | 业务区域，不等同MyArea | 接口本字段不声明null；空字符串仍可能未知 |
| `Applicant` | `string` | 申请人 | 接口本字段不声明null；空字符串仍可能未知 |
| `Parts` | `List<PartsDeliverRow>` | 部品集合 | 接口本字段不声明null；空字符串仍可能未知 |

### 部品维修 · repairParts

结构：`PartsRepairItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `NameId` | `string` | 库存主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `PddId` | `string` | 关联出库明细编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `PartsName` | `string` | 部品名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `PartsNo` | `string` | 零件型号编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `SeriesNo` | `string` | 单件序列号，SAMPLE标识 | 接口本字段不声明null；空字符串仍可能未知 |
| `Captcha` | `string` | 防伪号，SAMPLE标识 | 接口本字段不声明null；空字符串仍可能未知 |
| `Status` | `string` | 本实体状态原值，枚举附件明确用途 | 接口本字段不声明null；空字符串仍可能未知 |
| `Memos` | `string` | 说明原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `PartResult` | `string` | 原维修结论，过程保存不自动更新 | 接口本字段不声明null；空字符串仍可能未知 |
| `Worker` | `string` | 本实体人员原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `StartDate` | `string` | 开始日期时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `EndDate` | `string` | 结束日期时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `Recoder` | `string` | 匿名记录人 | 接口本字段不声明null；空字符串仍可能未知 |
| `RecodeDate` | `string` | 审计记录时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `Appearance` | `string` | 外观记录富文本 | 接口本字段不声明null；空字符串仍可能未知 |
| `Fault` | `string` | 故障现象富文本或本实体故障原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Test` | `string` | 测试过程富文本 | 接口本字段不声明null；空字符串仍可能未知 |
| `Analysis` | `string` | 分析富文本 | 接口本字段不声明null；空字符串仍可能未知 |

### 维修过程 · repairProcesses

结构：`PartsRepairProcessItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `Result` | `string` | 本实体处理或审核结果 | 接口本字段不声明null；空字符串仍可能未知 |
| `Worker` | `string` | 本实体人员原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `RepairDate` | `string` | 维修日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `RecodeDate` | `string` | 审计记录时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `Detail` | `string` | 实体明细或描述原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `CanEdit` | `bool` | 当前本人可编辑能力 | 接口本字段不声明null；空字符串仍可能未知 |

### DOA五区块报告 · doaReports

结构：`normalized-design-data`；按SQL和动态字段定义的设计投影；不是API响应包。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `部品数量` | `string` | 部品数量 | 接口本字段不声明null；空字符串仍可能未知 |
| `中文故障描述` | `string` | 中文故障描述 | 接口本字段不声明null；空字符串仍可能未知 |
| `英文故障描述` | `string` | 英文故障描述 | 接口本字段不声明null；空字符串仍可能未知 |
| `英文故障描述确认日期` | `string` | 英文故障描述确认日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `由CMC承担的5w以上部品北京工程师测试鉴定结果` | `string` | 由CMC承担的5w以上部品北京工程师测试鉴定结果 | 接口本字段不声明null；空字符串仍可能未知 |
| `鉴定结果确认人` | `string` | 鉴定结果确认人 | 接口本字段不声明null；空字符串仍可能未知 |
| `鉴定结果确认日期` | `string` | 鉴定结果确认日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `改进措施及防止再发生` | `string` | 改进措施及防止再发生 | 接口本字段不声明null；空字符串仍可能未知 |
| `现象发生原因确认人` | `string` | 现象发生原因确认人 | 接口本字段不声明null；空字符串仍可能未知 |
| `现象发生原因确认日期` | `string` | 现象发生原因确认日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `DOA部品到货日期` | `string` | DOA部品到货日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `部品确认人` | `string` | 部品确认人 | 接口本字段不声明null；空字符串仍可能未知 |
| `部品确认日期` | `string` | 部品确认日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `此DOA部品属佳能免费更换或者CMC承担` | `string` | 此DOA部品属佳能免费更换或者CMC承担 | 接口本字段不声明null；空字符串仍可能未知 |
| `是否已向佳能申请免费更换` | `string` | 是否已向佳能申请免费更换 | 接口本字段不声明null；空字符串仍可能未知 |
| `向佳能申请免费更换部品的refNO` | `string` | 向佳能申请免费更换部品的refNO | 接口本字段不声明null；空字符串仍可能未知 |
| `向佳能申请免费更换部品的propertyNO` | `string` | 向佳能申请免费更换部品的propertyNO | 接口本字段不声明null；空字符串仍可能未知 |
| `情报确认人` | `string` | 情报确认人 | 接口本字段不声明null；空字符串仍可能未知 |
| `情报确认日期` | `string` | 情报确认日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `Doa_ID` | `string` | DOA关联库存号非出库单ID | 接口本字段不声明null；空字符串仍可能未知 |
| `编号` | `string` | 编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `受付号` | `string` | 受付号 | 接口本字段不声明null；空字符串仍可能未知 |
| `使用医院` | `string` | 使用医院 | 接口本字段不声明null；空字符串仍可能未知 |
| `部品零件号` | `string` | 部品零件号 | 接口本字段不声明null；空字符串仍可能未知 |
| `部品名称` | `string` | 部品名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `RefNo` | `string` | 业务关联号，来源按本实体 | 接口本字段不声明null；空字符串仍可能未知 |
| `零件领用申请单号` | `string` | 零件领用申请单号 | 接口本字段不声明null；空字符串仍可能未知 |
| `英文故障描述确认人` | `string` | 英文故障描述确认人 | 接口本字段不声明null；空字符串仍可能未知 |
| `现象发生原因由相关部门专家或厂家填写` | `string` | 现象发生原因由相关部门专家或厂家填写 | 接口本字段不声明null；空字符串仍可能未知 |
| `propertyNO` | `string` | PROPERTY NO原文本 | 接口本字段不声明null；空字符串仍可能未知 |
| `DOA部品原到货refNO` | `string` | DOA部品原到货refNO | 接口本字段不声明null；空字符串仍可能未知 |
| `invoiceNO` | `string` | INVOICE NO原文本 | 接口本字段不声明null；空字符串仍可能未知 |

### 公告/提醒/私信 · announcements

结构：`AnnouncementDetailItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `Title` | `string` | 标题 | 接口本字段不声明null；空字符串仍可能未知 |
| `Contents` | `string` | 正文 | 接口本字段不声明null；空字符串仍可能未知 |
| `Type` | `string` | 本实体类别原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `NoticeType` | `string` | 通知渠道No/WX/Mail/WXMail | 接口本字段不声明null；空字符串仍可能未知 |
| `SenderLogin` | `string` | 发布人登录名 | 接口本字段不声明null；空字符串仍可能未知 |
| `SenderName` | `string` | 发布人岗位名 | 接口本字段不声明null；空字符串仍可能未知 |
| `CreatedAtText` | `string` | 创建时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `IsRead` | `bool` | 当前收件回执已读 | 接口本字段不声明null；空字符串仍可能未知 |
| `ReadTimeText` | `string` | 当前收件已读时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `RecipientCount` | `int` | 收件人数 | 接口本字段不声明null；空字符串仍可能未知 |
| `ReadCount` | `int` | 已读人数 | 接口本字段不声明null；空字符串仍可能未知 |

### 公告收件回执 · noticeRecipients

结构：`AnnouncementRecipientItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `Login` | `string` | 匿名员工登录标识 | 接口本字段不声明null；空字符串仍可能未知 |
| `Name` | `string` | 姓名或岗位显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `IsRead` | `bool` | 当前收件回执已读 | 接口本字段不声明null；空字符串仍可能未知 |
| `ReadTimeText` | `string` | 当前收件已读时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `IsCurrentUser` | `bool` | 该收件行是否当前用户 | 接口本字段不声明null；空字符串仍可能未知 |

### 业务附件 · files

结构：`PartsAttachmentItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `FileType` | `string` | 扩展名或文件类型 | 接口本字段不声明null；空字符串仍可能未知 |
| `FileName` | `string` | 文件名 | 接口本字段不声明null；空字符串仍可能未知 |
| `Location` | `string` | 资源路径或位置，示例不可访问 | 接口本字段不声明null；空字符串仍可能未知 |
| `DownloadUrl` | `string` | 示例下载路径，不可访问 | 接口本字段不声明null；空字符串仍可能未知 |
| `Checked` | `string` | 附件检查标记原字符串 | 接口本字段不声明null；空字符串仍可能未知 |
| `UploadTime` | `string` | 上传时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `Uploader` | `string` | 上传人 | 接口本字段不声明null；空字符串仍可能未知 |

### 公司文献 · companyDocuments

结构：`CompanyDocumentItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `FileId` | `string` | 文献文件关联号 | 接口本字段不声明null；空字符串仍可能未知 |
| `FileType` | `string` | 文献类别原码Rule/ISO/Law/Sample/Other，不是扩展名 | 接口本字段不声明null；空字符串仍可能未知 |
| `FileName` | `string` | 文件名 | 接口本字段不声明null；空字符串仍可能未知 |
| `Location` | `string` | 资源路径或位置，示例不可访问 | 接口本字段不声明null；空字符串仍可能未知 |
| `Detail` | `string` | 文献说明正文，不是文献类别 | 接口本字段不声明null；空字符串仍可能未知 |
| `UploadTime` | `string` | 上传时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `Uploader` | `string` | 上传人 | 接口本字段不声明null；空字符串仍可能未知 |
| `Remark` | `string` | 供应备注或本实体附注 | 接口本字段不声明null；空字符串仍可能未知 |
| `IssueDate` | `string` | 颁布日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `EffectiveDate` | `string` | 生效日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `DisplayName` | `string` | 资料显示名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `ExpiryDate` | `string` | 失效日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `ExpiryReason` | `string` | 失效原因 | 接口本字段不声明null；空字符串仍可能未知 |
| `Company` | `string` | 公司原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Status` | `string` | 本实体状态原值，枚举附件明确用途 | 接口本字段不声明null；空字符串仍可能未知 |

### FSM资料 · fsmDocuments

结构：`FsmItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `FsmNo` | `string` | FSM资料编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `Subject` | `string` | 资料主题 | 接口本字段不声明null；空字符串仍可能未知 |
| `Model` | `string` | 型号，样本为结构占位 | 接口本字段不声明null；空字符串仍可能未知 |
| `Category` | `string` | 当前查询数据集或产品类别 | 接口本字段不声明null；空字符串仍可能未知 |
| `Location` | `string` | 资源路径或位置，示例不可访问 | 接口本字段不声明null；空字符串仍可能未知 |
| `IssueDate` | `string` | 颁布日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `Partsnum` | `string` | 相关部品文本 | 接口本字段不声明null；空字符串仍可能未知 |

### CANON XC资料 · canonErrors

结构：`CanonXcItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `Category` | `string` | 当前查询数据集或产品类别 | 接口本字段不声明null；空字符串仍可能未知 |
| `CodeLocation` | `string` | XC位置9至18 | 接口本字段不声明null；空字符串仍可能未知 |
| `HexCode` | `string` | 原十六进制码 | 接口本字段不声明null；空字符串仍可能未知 |
| `DisplayCode` | `string` | 格式化显示码 | 接口本字段不声明null；空字符串仍可能未知 |
| `Code` | `string` | 原技术代码，样本SAMPLE无诊断意义 | 接口本字段不声明null；空字符串仍可能未知 |
| `Detail` | `string` | 实体明细或描述原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Description` | `string` | 描述正文 | 接口本字段不声明null；空字符串仍可能未知 |
| `Type` | `string` | 本实体类别原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Note` | `string` | 附注 | 接口本字段不声明null；空字符串仍可能未知 |
| `Flowchart` | `string` | 流程图资源原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `HasFlowchart` | `bool` | 是否有流程图 | 接口本字段不声明null；空字符串仍可能未知 |

### Mx16资料 · mx16Records

结构：`Mx16Item`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `Category` | `string` | 当前查询数据集或产品类别 | 接口本字段不声明null；空字符串仍可能未知 |
| `ErrorCode` | `string` | 错误代码原文，样本SAMPLE不可诊断 | 接口本字段不声明null；空字符串仍可能未知 |
| `Catalog` | `string` | 资料目录原值，动态未核 | 接口本字段不声明null；空字符串仍可能未知 |
| `Severity` | `string` | 资料错误严重性原值，动态未核不自行加等级 | 接口本字段不声明null；空字符串仍可能未知 |
| `DefineEng` | `string` | 英文定义 | 接口本字段不声明null；空字符串仍可能未知 |
| `DefineChn` | `string` | 中文定义 | 接口本字段不声明null；空字符串仍可能未知 |
| `CauseEng` | `string` | 英文原因 | 接口本字段不声明null；空字符串仍可能未知 |
| `CauseChn` | `string` | 中文原因 | 接口本字段不声明null；空字符串仍可能未知 |
| `MeasureEng` | `string` | 英文措施 | 接口本字段不声明null；空字符串仍可能未知 |
| `MeasureChn` | `string` | 中文措施 | 接口本字段不声明null；空字符串仍可能未知 |
| `Number` | `string` | 资料或物料编号原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Description` | `string` | 描述正文 | 接口本字段不声明null；空字符串仍可能未知 |
| `Slissd` | `string` | SLISSD厂家原列，未证实中文释义 | 接口本字段不声明null；空字符串仍可能未知 |
| `Action` | `string` | 操作动作 | 接口本字段不声明null；空字符串仍可能未知 |
| `Successor` | `string` | 后继物料原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Description1` | `string` | 补充描述 | 接口本字段不声明null；空字符串仍可能未知 |
| `Comments` | `string` | 审核说明 | 接口本字段不声明null；空字符串仍可能未知 |
| `PartDescription` | `string` | 部件描述 | 接口本字段不声明null；空字符串仍可能未知 |
| `Critical` | `string` | Critical厂家原列，不编中文等级 | 接口本字段不声明null；空字符串仍可能未知 |
| `Sbom` | `string` | SBOM厂家原列 | 接口本字段不声明null；空字符串仍可能未知 |
| `Espf` | `string` | ESPF厂家原列 | 接口本字段不声明null；空字符串仍可能未知 |
| `PhysicalViewMainBlock` | `string` | 物理主模块原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `PhysicalViewSubBlock` | `string` | 物理子模块原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `TechnicalData` | `string` | 技术资料说明 | 接口本字段不声明null；空字符串仍可能未知 |
| `IcgLhgCombination` | `string` | ICG/LHG组合原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `PredecessorMaterial` | `string` | 前序物料原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `DispositionOfPredecessor` | `string` | 前序物料处理原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `QtyPerSystem` | `string` | 每系统数量原文本 | 接口本字段不声明null；空字符串仍可能未知 |
| `BuApprovalRequired` | `string` | BU批准要求原值，不自行转bool | 接口本字段不声明null；空字符串仍可能未知 |

### AccessCT资料 · accessCtRecords

结构：`AccessCTItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `Category` | `string` | 当前查询数据集或产品类别 | 接口本字段不声明null；空字符串仍可能未知 |
| `Code` | `string` | 原技术代码，样本SAMPLE无诊断意义 | 接口本字段不声明null；空字符串仍可能未知 |
| `Description` | `string` | 描述正文 | 接口本字段不声明null；空字符串仍可能未知 |
| `Cause` | `string` | 原因说明 | 接口本字段不声明null；空字符串仍可能未知 |
| `Maintenance` | `string` | 维护说明 | 接口本字段不声明null；空字符串仍可能未知 |
| `SubBlock` | `string` | 子模块原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `PartNumber` | `string` | 部件编号原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `TechnicalData` | `string` | 技术资料说明 | 接口本字段不声明null；空字符串仍可能未知 |

### HOLOGIC资料 · hologicErrors

结构：`HologicErrorItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `Name` | `string` | 姓名或岗位显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `StrGroup` | `string` | 厂家分组原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Code` | `string` | 原技术代码，样本SAMPLE无诊断意义 | 接口本字段不声明null；空字符串仍可能未知 |
| `AbortsExposure` | `string` | 中止曝光标志原值，不推定bool编码 | 接口本字段不声明null；空字符串仍可能未知 |
| `PreventsExposure` | `string` | 阻止曝光标志原值，不推定bool编码 | 接口本字段不声明null；空字符串仍可能未知 |
| `InternalClearable` | `string` | 内部可清除原标志 | 接口本字段不声明null；空字符串仍可能未知 |
| `ExternalClearable` | `string` | 外部可清除原标志 | 接口本字段不声明null；空字符串仍可能未知 |
| `Resend` | `string` | 重发原标志 | 接口本字段不声明null；空字符串仍可能未知 |
| `Service` | `string` | 厂家服务原列，未证实字典 | 接口本字段不声明null；空字符串仍可能未知 |
| `DisplaytoUser` | `string` | 是否向用户显示原标志 | 接口本字段不声明null；空字符串仍可能未知 |
| `Fault` | `string` | 故障现象富文本或本实体故障原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `DisplayString` | `string` | 用户显示文案 | 接口本字段不声明null；空字符串仍可能未知 |
| `Description` | `string` | 描述正文 | 接口本字段不声明null；空字符串仍可能未知 |
| `RecommendedAction` | `string` | 建议动作资料 | 接口本字段不声明null；空字符串仍可能未知 |
| `Lookup` | `string` | 检索原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `String` | `string` | 厂家原文字符串 | 接口本字段不声明null；空字符串仍可能未知 |
| `Sn` | `string` | 设备序列号 | 接口本字段不声明null；空字符串仍可能未知 |

### 联影2022价格 · uiPrice2022

结构：`UIPrice2022Item`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `Bu` | `string` | 业务单元原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Model` | `string` | 型号，样本为结构占位 | 接口本字段不声明null；空字符串仍可能未知 |
| `ServiceClass` | `string` | 服务类别原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Price` | `string` | 价格原值，单位不全局推定 | 接口本字段不声明null；空字符串仍可能未知 |
| `Qty` | `string` | 数量，申请/库存规则不同 | 接口本字段不声明null；空字符串仍可能未知 |
| `Category` | `string` | 当前查询数据集或产品类别 | 接口本字段不声明null；空字符串仍可能未知 |
| `ScanCondition` | `string` | 扫描条件，不是报价单位 | 接口本字段不声明null；空字符串仍可能未知 |
| `Memo` | `string` | 说明原文 | 接口本字段不声明null；空字符串仍可能未知 |

### 联影2024价格 · uiPrice2024

结构：`UIPrice2024Item`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `Bu` | `string` | 业务单元原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Model` | `string` | 型号，样本为结构占位 | 接口本字段不声明null；空字符串仍可能未知 |
| `Pb` | `string` | 2024价格原列，单位未证实 | 接口本字段不声明null；空字符串仍可能未知 |
| `Year` | `string` | 价格数据年份 | 接口本字段不声明null；空字符串仍可能未知 |
| `Q0` | `string` | 2024价格原列，单位未证实 | 接口本字段不声明null；空字符串仍可能未知 |
| `Q1` | `string` | 2024价格原列，单位未证实 | 接口本字段不声明null；空字符串仍可能未知 |
| `Q2` | `string` | 2024矩阵报价原列 Q2；代码中文释义/单位未证实，不乘10000或补元/万元 | 接口本字段不声明null；空字符串仍可能未知 |
| `Q3` | `string` | 2024矩阵报价原列 Q3；代码中文释义/单位未证实，不乘10000或补元/万元 | 接口本字段不声明null；空字符串仍可能未知 |
| `Q4` | `string` | 2024矩阵报价原列 Q4；代码中文释义/单位未证实，不乘10000或补元/万元 | 接口本字段不声明null；空字符串仍可能未知 |
| `Q5` | `string` | 2024矩阵报价原列 Q5；代码中文释义/单位未证实，不乘10000或补元/万元 | 接口本字段不声明null；空字符串仍可能未知 |
| `Yb` | `string` | 2024矩阵报价原列 Yb；代码中文释义/单位未证实，不乘10000或补元/万元 | 接口本字段不声明null；空字符串仍可能未知 |
| `Sb1` | `string` | 2024矩阵报价原列 Sb1；代码中文释义/单位未证实，不乘10000或补元/万元 | 接口本字段不声明null；空字符串仍可能未知 |
| `Sb2` | `string` | 2024矩阵报价原列 Sb2；代码中文释义/单位未证实，不乘10000或补元/万元 | 接口本字段不声明null；空字符串仍可能未知 |
| `Sb3` | `string` | 2024矩阵报价原列 Sb3；代码中文释义/单位未证实，不乘10000或补元/万元 | 接口本字段不声明null；空字符串仍可能未知 |
| `Sb4` | `string` | 2024矩阵报价原列 Sb4；代码中文释义/单位未证实，不乘10000或补元/万元 | 接口本字段不声明null；空字符串仍可能未知 |
| `Ab` | `string` | 2024矩阵报价原列 Ab；代码中文释义/单位未证实，不乘10000或补元/万元 | 接口本字段不声明null；空字符串仍可能未知 |
| `Fb1` | `string` | 2024矩阵报价原列 Fb1；代码中文释义/单位未证实，不乘10000或补元/万元 | 接口本字段不声明null；空字符串仍可能未知 |
| `Fb2` | `string` | 2024矩阵报价原列 Fb2；代码中文释义/单位未证实，不乘10000或补元/万元 | 接口本字段不声明null；空字符串仍可能未知 |
| `Fb3` | `string` | 2024矩阵报价原列 Fb3；代码中文释义/单位未证实，不乘10000或补元/万元 | 接口本字段不声明null；空字符串仍可能未知 |
| `Pbd` | `string` | 2024矩阵报价原列 Pbd；代码中文释义/单位未证实，不乘10000或补元/万元 | 接口本字段不声明null；空字符串仍可能未知 |
| `Pbs` | `string` | 2024矩阵报价原列 Pbs；代码中文释义/单位未证实，不乘10000或补元/万元 | 接口本字段不声明null；空字符串仍可能未知 |
| `USpace` | `string` | 2024矩阵报价原列 USpace；代码中文释义/单位未证实，不乘10000或补元/万元 | 接口本字段不声明null；空字符串仍可能未知 |

### PHILIPS价格 · philipsPrices

结构：`PhilipsPriceItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `FuWu` | `string` | 服务类型原字段 | 接口本字段不声明null；空字符串仍可能未知 |
| `ChanPin` | `string` | 产品原字段 | 接口本字段不声明null；空字符串仍可能未知 |
| `LeiBie` | `string` | 产品类别原字段 | 接口本字段不声明null；空字符串仍可能未知 |
| `CpCode` | `string` | 产品代码 | 接口本字段不声明null；空字符串仍可能未知 |
| `NcugCode` | `string` | 12NC或UG代码 | 接口本字段不声明null；空字符串仍可能未知 |
| `Model` | `string` | 型号，样本为结构占位 | 接口本字段不声明null；空字符串仍可能未知 |
| `Price1` | `string` | 第一价格文本 | 接口本字段不声明null；空字符串仍可能未知 |
| `CutOff` | `string` | 优惠调整原值，不补未证实公式 | 接口本字段不声明null；空字符串仍可能未知 |
| `Price2` | `string` | 第二价格文本 | 接口本字段不声明null；空字符串仍可能未知 |
| `BaoYang` | `string` | 保养相关原值 | 接口本字段不声明null；空字符串仍可能未知 |

### SIMENS价格 · simensPrices

结构：`SimensPriceItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `Bl` | `string` | 产品类别BL | 接口本字段不声明null；空字符串仍可能未知 |
| `Equipment` | `string` | 设备型号 | 接口本字段不声明null；空字符串仍可能未知 |
| `Service` | `string` | 厂家服务原列，未证实字典 | 接口本字段不声明null；空字符串仍可能未知 |
| `ServiceType` | `string` | 服务类型原值，按实体解释 | 接口本字段不声明null；空字符串仍可能未知 |
| `Price` | `string` | 价格原值，单位不全局推定 | 接口本字段不声明null；空字符串仍可能未知 |
| `Fy20Mp` | `string` | FY20 MP原报价列 | 接口本字段不声明null；空字符串仍可能未知 |
| `BpTp` | `string` | BP/TP原报价列 | 接口本字段不声明null；空字符串仍可能未知 |
| `TwoTimesLaborMcBpTp` | `string` | 2 Times Labor MC BP/TP原报价列 | 接口本字段不声明null；空字符串仍可能未知 |

### 页面使用日志 · usedLogs

结构：`normalized-design-data`；按SQL和动态字段定义的设计投影；不是API响应包。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Platform` | `string` | 使用平台 | 接口本字段不声明null；空字符串仍可能未知 |
| `Mobile` | `string` | 场地联系方式或本实体环境字段 | 接口本字段不声明null；空字符串仍可能未知 |
| `Phone` | `string` | 环境设备字段，不填真实手机号 | 接口本字段不声明null；空字符串仍可能未知 |
| `Name` | `string` | 姓名或岗位显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `Login` | `string` | 匿名员工登录标识 | 接口本字段不声明null；空字符串仍可能未知 |
| `Page` | `string` | 页面路径 | 接口本字段不声明null；空字符串仍可能未知 |
| `Os` | `string` | 操作系统 | 接口本字段不声明null；空字符串仍可能未知 |
| `Width` | `string` | 屏幕宽度原文本 | 接口本字段不声明null；空字符串仍可能未知 |
| `Height` | `string` | 屏幕高度原文本 | 接口本字段不声明null；空字符串仍可能未知 |
| `Tablet` | `string` | 平板设备标记原文本 | 接口本字段不声明null；空字符串仍可能未知 |
| `RecodeDate` | `string` | 审计记录时间 | 接口本字段不声明null；空字符串仍可能未知 |

### 业务操作履历 · businessAuditLogs

结构：`normalized-design-data`；按SQL和动态字段定义的设计投影；不是API响应包。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `ID` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `TID` | `string` | 审计关联业务键 | 接口本字段不声明null；空字符串仍可能未知 |
| `Type` | `string` | 本实体类别原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `action` | `string` | 审计动作 | 接口本字段不声明null；空字符串仍可能未知 |
| `UpdateItems` | `string` | 变更入口或项目 | 接口本字段不声明null；空字符串仍可能未知 |
| `UpdateDetail` | `string` | 变更明细 | 接口本字段不声明null；空字符串仍可能未知 |
| `UpdateRecoder` | `string` | 匿名变更人 | 接口本字段不声明null；空字符串仍可能未知 |
| `UpdateDate` | `string` | 变更时间 | 接口本字段不声明null；空字符串仍可能未知 |

### 收费单 · charges

结构：`ChargesDetailItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `RefNo` | `string` | 业务关联号，来源按本实体 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerName` | `string` | 机构显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApparatusModel` | `string` | 设备型号，样本为结构占位 | 接口本字段不声明null；空字符串仍可能未知 |
| `Recorder` | `string` | 匿名记录人 | 接口本字段不声明null；空字符串仍可能未知 |
| `RecorderDate` | `string` | 收费提交日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `ManagerConfirmDate` | `string` | 区域确认日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `FinanceConfirmDate` | `string` | 财务确认日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `Note` | `string` | 附注 | 接口本字段不声明null；空字符串仍可能未知 |
| `FeeSum` | `decimal?` | 收费四费合计 | 允许或样本含null |
| `ManagerAdvice` | `string` | 区域意见原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `Area` | `string` | 业务区域，不等同MyArea | 接口本字段不声明null；空字符串仍可能未知 |
| `Producer` | `string` | 制造商原值，未核可空 | 接口本字段不声明null；空字符串仍可能未知 |
| `BU` | `string` | 业务单元原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `SApparatusId` | `string` | 安装设备号 | 接口本字段不声明null；空字符串仍可能未知 |
| `PersonInChargeSales` | `string` | 销售负责人 | 接口本字段不声明null；空字符串仍可能未知 |
| `Xiangmu` | `string` | 财务项目名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `XiangmuCode` | `string` | 财务项目代码 | 接口本字段不声明null；空字符串仍可能未知 |
| `PersonInCharge` | `string` | 责任工程师 | 接口本字段不声明null；空字符串仍可能未知 |
| `Daokuan` | `decimal?` | 累计到款额 | 允许或样本含null |
| `Fpsum` | `decimal?` | 累计开票额 | 允许或样本含null |
| `ManHourFee` | `decimal` | 工时费 | 接口本字段不声明null；空字符串仍可能未知 |
| `TravelFee` | `decimal` | 差旅费 | 接口本字段不声明null；空字符串仍可能未知 |
| `OtherFee` | `decimal` | 其他费用 | 接口本字段不声明null；空字符串仍可能未知 |
| `ManagerConfirm` | `string` | 区域确认人 | 接口本字段不声明null；空字符串仍可能未知 |
| `FinanceConfirm` | `string` | 财务确认人 | 接口本字段不声明null；空字符串仍可能未知 |
| `UpdateDetail` | `string` | 变更明细 | 接口本字段不声明null；空字符串仍可能未知 |
| `FeeStatus` | `string` | 收费SF/DD/JS/WS原码 | 接口本字段不声明null；空字符串仍可能未知 |
| `SWO` | `string` | 厂家SWO号 | 接口本字段不声明null；空字符串仍可能未知 |
| `ContractType` | `string` | 合同类型原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `PartsFee` | `decimal` | 部品费 | 接口本字段不声明null；空字符串仍可能未知 |
| `RelationType` | `string` | 关联类型HT/SF等 | 接口本字段不声明null；空字符串仍可能未知 |
| `RelationID` | `string` | 关联来源内部主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `RelationNo` | `string` | 关联来源业务号 | 接口本字段不声明null；空字符串仍可能未知 |

### 收费部件 · chargeParts

结构：`ChargesPartItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `PartsName` | `string` | 部品名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `PartsNo` | `string` | 零件型号编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `PartsSN` | `string` | 部品管理号或序列号 | 接口本字段不声明null；空字符串仍可能未知 |
| `Amount` | `decimal` | 数量或金额，依实体契约 | 接口本字段不声明null；空字符串仍可能未知 |
| `Price` | `decimal` | 价格原值，单位不全局推定 | 接口本字段不声明null；空字符串仍可能未知 |
| `Source` | `string` | 部品来源或本实体来源 | 接口本字段不声明null；空字符串仍可能未知 |
| `NotWrittenOffCount` | `int` | 未销账部品数量 | 接口本字段不声明null；空字符串仍可能未知 |

### 合同 · contracts

结构：`ContractDetailHeader`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `ContractId` | `string` | 合同业务号 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerName` | `string` | 机构显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApparatusModel` | `string` | 设备型号，样本为结构占位 | 接口本字段不声明null；空字符串仍可能未知 |
| `Status` | `string` | 本实体状态原值，枚举附件明确用途 | 接口本字段不声明null；空字符串仍可能未知 |
| `Class` | `string` | 本实体分类原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Type` | `string` | 本实体类别原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `PersonInChargeSales` | `string` | 销售负责人 | 接口本字段不声明null；空字符串仍可能未知 |
| `SignedBy` | `string` | 合同签订人显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `SignDate1` | `string` | 合同签订日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `BeginDate1` | `string` | 合同开始日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `EndDate1` | `string` | 合同结束日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `Memo1` | `string` | 合同备注 | 接口本字段不声明null；空字符串仍可能未知 |
| `Company` | `string` | 公司原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Adult` | `string` | 合同审批汇总状态原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Maintenance1` | `string` | 维护内容 | 接口本字段不声明null；空字符串仍可能未知 |
| `SpecialItem1` | `string` | 特别条款 | 接口本字段不声明null；空字符串仍可能未知 |
| `ContractAmount1` | `decimal?` | 合同额，可空 | 允许或样本含null |
| `Area` | `string` | 业务区域，不等同MyArea | 接口本字段不声明null；空字符串仍可能未知 |
| `Region` | `string` | 省份 | 接口本字段不声明null；空字符串仍可能未知 |
| `BU` | `string` | 业务单元原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Producer` | `string` | 制造商原值，未核可空 | 接口本字段不声明null；空字符串仍可能未知 |
| `ContractID1` | `string` | 另存合同号，非主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `SApparatusId` | `string` | 安装设备号 | 接口本字段不声明null；空字符串仍可能未知 |
| `EndCustomerName` | `string` | 最终用户名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerAttr` | `string` | 客户属性原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `XiangmuCode1` | `string` | 财务项目编码 | 接口本字段不声明null；空字符串仍可能未知 |
| `RelationNo` | `string` | 关联来源业务号 | 接口本字段不声明null；空字符串仍可能未知 |
| `RelationId` | `string` | 关联来源内部主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `FPID` | `string` | 合同发票关联原键 | 接口本字段不声明null；空字符串仍可能未知 |
| `SignWorker` | `string` | 合同签订人 | 接口本字段不声明null；空字符串仍可能未知 |
| `ModelStatus` | `string` | 报告结束设备状态D/A/B/C或合同设备状态，按实体 | 接口本字段不声明null；空字符串仍可能未知 |
| `PMS` | `string` | 点检相关原值，不补单位 | 接口本字段不声明null；空字符串仍可能未知 |
| `PartsDiscount` | `string` | 部品折扣原文本 | 接口本字段不声明null；空字符串仍可能未知 |
| `ContractNo` | `string` | 本实体合同或财务关联编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `Uptime` | `string` | 开机率约定原文本 | 接口本字段不声明null；空字符串仍可能未知 |
| `Verify` | `string` | 合同复核标记原值 | 接口本字段不声明null；空字符串仍可能未知 |

### 合同付款计划 · contractPaymentPlans

结构：`ContractPayPlanItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `PayDate1` | `string` | 合同计划付款日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `PayAmount1` | `decimal?` | 合同计划付款金额可空 | 允许或样本含null |

### 合同审核节点 · contractAuditSteps

结构：`ContractAuditItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `CanAudit` | `bool` | 后端审核能力 | 接口本字段不声明null；空字符串仍可能未知 |
| `Sequence` | `string` | 审核次序原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `AuditTime` | `string` | 审核时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `Result` | `string` | 本实体处理或审核结果 | 接口本字段不声明null；空字符串仍可能未知 |
| `Advice` | `string` | 审核意见 | 接口本字段不声明null；空字符串仍可能未知 |
| `Auditor` | `string` | 审核人 | 接口本字段不声明null；空字符串仍可能未知 |

### 发票申请/开票台账 · receipts

结构：`ReceiptBrowseItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `RefNo` | `string` | 业务关联号，来源按本实体 | 接口本字段不声明null；空字符串仍可能未知 |
| `FpDanwei` | `string` | 开票单位 | 接口本字段不声明null；空字符串仍可能未知 |
| `FpNeirong` | `string` | 开票内容 | 接口本字段不声明null；空字符串仍可能未知 |
| `FpKehu` | `string` | 发票客户名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `FpKehu1` | `string` | 发票客户显示别名 | 接口本字段不声明null；空字符串仍可能未知 |
| `FpDate` | `string` | 发票申请日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `FpDate1` | `string` | 申请日期显示别名 | 接口本字段不声明null；空字符串仍可能未知 |
| `FpWorker` | `string` | 开票申请人 | 接口本字段不声明null；空字符串仍可能未知 |
| `FpKaipiaoDate` | `string` | 实际开票日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `FpKaipiaoDate1` | `string` | 实际开票日期显示别名 | 接口本字段不声明null；空字符串仍可能未知 |
| `FpNo` | `string` | 发票号码 | 接口本字段不声明null；空字符串仍可能未知 |
| `FpNo1` | `string` | 发票号码显示别名 | 接口本字段不声明null；空字符串仍可能未知 |
| `FpMemo` | `string` | 发票备注 | 接口本字段不声明null；空字符串仍可能未知 |
| `FpMemo1` | `string` | 发票备注显示别名 | 接口本字段不声明null；空字符串仍可能未知 |
| `Summary` | `decimal` | 本实体票额或摘要原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Summary1` | `decimal` | 发票金额显示别名 | 接口本字段不声明null；空字符串仍可能未知 |
| `IncomeAmount` | `decimal` | 关联到款金额 | 接口本字段不声明null；空字符串仍可能未知 |
| `IncomeAmount1` | `decimal` | 到款金额显示别名 | 接口本字段不声明null；空字符串仍可能未知 |
| `Area` | `string` | 业务区域，不等同MyArea | 接口本字段不声明null；空字符串仍可能未知 |
| `FpXiangmu` | `string` | 财务项目 | 接口本字段不声明null；空字符串仍可能未知 |
| `SApparatusID` | `string` | 安装设备号 | 接口本字段不声明null；空字符串仍可能未知 |

### 财务发票详情动态字段 · receiptFinanceDetails

结构：`normalized-design-data`；按SQL和动态字段定义的设计投影；不是API响应包。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `fp_source` | `string` | 发票来源HT合同/SFD收费 | 接口本字段不声明null；空字符串仍可能未知 |
| `fp_neirong` | `string` | 开票内容 | 接口本字段不声明null；空字符串仍可能未知 |
| `fp_xiangmu` | `string` | 财务项目 | 接口本字段不声明null；空字符串仍可能未知 |
| `fp_kuaidi` | `string` | 快递公司 | 接口本字段不声明null；空字符串仍可能未知 |
| `fp_kuaidi_no` | `string` | 快递单号 | 接口本字段不声明null；空字符串仍可能未知 |
| `fp_kuaidi_date` | `string` | 寄出日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `fp_queren` | `string` | 签收人 | 接口本字段不声明null；空字符串仍可能未知 |
| `fp_queren_date` | `string` | 签收日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `fp_memo` | `string` | 票据备注 | 接口本字段不声明null；空字符串仍可能未知 |
| `ID` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `RefNo` | `string` | 业务关联号，来源按本实体 | 接口本字段不声明null；空字符串仍可能未知 |
| `fp_source_ID` | `string` | 来源表内部主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `fp_CustomerID` | `string` | 发票客户业务号 | 接口本字段不声明null；空字符串仍可能未知 |
| `fp_kehu` | `string` | 发票抬头客户名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `fp_danwei` | `string` | 开票单位 | 接口本字段不声明null；空字符串仍可能未知 |
| `fp_date` | `string` | 发票申请日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `fp_worker` | `string` | 发票申请人 | 接口本字段不声明null；空字符串仍可能未知 |
| `fp_shenpi_yj` | `string` | 发票审批Y/N | 接口本字段不声明null；空字符串仍可能未知 |
| `fp_shenpi` | `string` | 发票审批人 | 接口本字段不声明null；空字符串仍可能未知 |
| `fp_shenpi_date` | `string` | 发票审批时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `fp_no` | `string` | 发票号码 | 接口本字段不声明null；空字符串仍可能未知 |
| `kp_sum` | `number` | 实际开票金额 | 接口本字段不声明null；空字符串仍可能未知 |
| `kp_tax` | `string` | 税率6%或13% | 接口本字段不声明null；空字符串仍可能未知 |
| `fp_weikuan` | `number` | 票据余额原字段 | 接口本字段不声明null；空字符串仍可能未知 |
| `IncomeAmount` | `number` | 关联到款金额 | 接口本字段不声明null；空字符串仍可能未知 |
| `fp_kaipiao` | `string` | 开票人 | 接口本字段不声明null；空字符串仍可能未知 |
| `fp_kaipiao_date` | `string` | 开票日期 | 接口本字段不声明null；空字符串仍可能未知 |

### 发票尾款记录 · receiptTails

结构：`normalized-design-data`；按SQL和动态字段定义的设计投影；不是API响应包。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `weikuan_plan` | `string` | 尾款后续计划 | 接口本字段不声明null；空字符串仍可能未知 |
| `weikuan_lxr` | `string` | 尾款联系人 | 接口本字段不声明null；空字符串仍可能未知 |
| `weikuan_lxrzw` | `string` | 尾款联系人职务 | 接口本字段不声明null；空字符串仍可能未知 |
| `weikuan_lxfs` | `string` | 尾款联系方式 | 接口本字段不声明null；空字符串仍可能未知 |
| `Remarks` | `string` | 备注原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `ID` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `FP_ID` | `string` | 发票申请主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `weikuan_yy` | `string` | 尾款原因 | 接口本字段不声明null；空字符串仍可能未知 |
| `weikuan_comfirm` | `string` | 尾款确认人 | 接口本字段不声明null；空字符串仍可能未知 |
| `comfirm_date` | `string` | 尾款确认日期 | 接口本字段不声明null；空字符串仍可能未知 |

### 发票作废/重开 · receiptVoidRequests

结构：`normalized-design-data`；按SQL和动态字段定义的设计投影；不是API响应包。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Remarks` | `string` | 备注原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `ID` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `Apply_id` | `string` | 作废申请所属发票键 | 接口本字段不声明null；空字符串仍可能未知 |
| `fp_no` | `string` | 发票号码 | 接口本字段不声明null；空字符串仍可能未知 |
| `zfck` | `string` | zf作废/ck重开 | 接口本字段不声明null；空字符串仍可能未知 |
| `amount` | `number` | 原申请金额 | 接口本字段不声明null；空字符串仍可能未知 |
| `ckamount` | `number` | 申请重开金额 | 接口本字段不声明null；空字符串仍可能未知 |
| `fp_worker` | `string` | 发票申请人 | 接口本字段不声明null；空字符串仍可能未知 |
| `fp_date` | `string` | 发票申请日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `zuofei_yy` | `string` | 作废或重开原因 | 接口本字段不声明null；空字符串仍可能未知 |
| `Area` | `string` | 业务区域，不等同MyArea | 接口本字段不声明null；空字符串仍可能未知 |
| `fp_querenren` | `string` | 作废重开确认人 | 接口本字段不声明null；空字符串仍可能未知 |
| `fp_querenren_date` | `string` | 作废重开确认日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `newfp_no` | `string` | 重开新发票号 | 接口本字段不声明null；空字符串仍可能未知 |
| `newamount` | `number` | 重开新金额 | 接口本字段不声明null；空字符串仍可能未知 |

### 到款 · income

结构：`IncomeBrowseItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `IncomeId` | `string` | 到款主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerName` | `string` | 机构显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `Abstract` | `string` | 本实体摘要 | 接口本字段不声明null；空字符串仍可能未知 |
| `BankStatementId` | `string` | 银行流水号 | 接口本字段不声明null；空字符串仍可能未知 |
| `TransactionType` | `string` | 交易类型 | 接口本字段不声明null；空字符串仍可能未知 |
| `TransactionDate1` | `string` | 交易日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `Status` | `string` | 本实体状态原值，枚举附件明确用途 | 接口本字段不声明null；空字符串仍可能未知 |
| `Remarks` | `string` | 备注原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `AmountReceived1` | `decimal` | 收到金额，两位显示 | 接口本字段不声明null；空字符串仍可能未知 |
| `ClaimAmountTatol1` | `decimal` | 累计认领额，保留Tatol拼写 | 接口本字段不声明null；空字符串仍可能未知 |
| `ClaimAmountSpare1` | `decimal` | 未认领剩余额 | 接口本字段不声明null；空字符串仍可能未知 |
| `RecoderDate1` | `string` | 录入日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `AttachFile` | `string` | 到款附件路径 | 接口本字段不声明null；空字符串仍可能未知 |
| `ReceiptAccount` | `string` | 收款账户 | 接口本字段不声明null；空字符串仍可能未知 |
| `ReceiptCompany` | `string` | 收款公司 | 接口本字段不声明null；空字符串仍可能未知 |

### 到款认领 · claims

结构：`ClaimBrowseItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `ClaimId` | `string` | 认领或视图投影主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `IncomeId` | `string` | 到款主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerName` | `string` | 机构显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `ClaimCustomerName` | `string` | 认领客户名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `ReceiptCompany` | `string` | 收款公司 | 接口本字段不声明null；空字符串仍可能未知 |
| `AbstractText` | `string` | 交易摘要文本 | 接口本字段不声明null；空字符串仍可能未知 |
| `TransactionDate1` | `string` | 交易日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `Status` | `string` | 本实体状态原值，枚举附件明确用途 | 接口本字段不声明null；空字符串仍可能未知 |
| `RefNo` | `string` | 业务关联号，来源按本实体 | 接口本字段不声明null；空字符串仍可能未知 |
| `Remarks1` | `string` | 查询清洗备注 | 接口本字段不声明null；空字符串仍可能未知 |
| `AmountReceived1` | `decimal` | 收到金额，两位显示 | 接口本字段不声明null；空字符串仍可能未知 |
| `ClaimAmount1` | `decimal` | 该次认领金额 | 接口本字段不声明null；空字符串仍可能未知 |
| `ClaimAmountSpare1` | `decimal` | 未认领剩余额 | 接口本字段不声明null；空字符串仍可能未知 |
| `RecoderDate1` | `string` | 录入日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `Recoder` | `string` | 匿名记录人 | 接口本字段不声明null；空字符串仍可能未知 |
| `ClaimType` | `string` | 认领来源FP/SF/HT | 接口本字段不声明null；空字符串仍可能未知 |
| `ReceiptId1` | `string` | 对应发票内部键 | 接口本字段不声明null；空字符串仍可能未知 |
| `AmountAttribute` | `string` | 款项性质票据/现金/预付/保证金 | 接口本字段不声明null；空字符串仍可能未知 |
| `TQCode` | `string` | 天勤编码 | 接口本字段不声明null；空字符串仍可能未知 |
| `XMCode` | `string` | 项目代码 | 接口本字段不声明null；空字符串仍可能未知 |
| `RefId` | `string` | 认领来源主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `RefType` | `string` | 来源类型 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerId` | `string` | 客户业务编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `FpNo1` | `string` | 发票号码显示别名 | 接口本字段不声明null；空字符串仍可能未知 |

### 采购申请 · purchases

结构：`PurchaseBrowseItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `PAID` | `string` | 采购业务号，非付款状态 | 接口本字段不声明null；空字符串仍可能未知 |
| `Department` | `string` | 部门或本实体科室 | 接口本字段不声明null；空字符串仍可能未知 |
| `Applyer` | `string` | 采购申请登录名 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApplyDate1` | `string` | 采购申请日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApplyType` | `string` | 采购类型动态 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApplyWay` | `string` | 采购方式动态 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApplyStatus` | `string` | 本实体申请状态 | 接口本字段不声明null；空字符串仍可能未知 |
| `Recorder` | `string` | 匿名记录人 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApplyReason1` | `string` | 采购理由 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApplyArriveDate1` | `string` | 采购要求到货日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `RecordDate1` | `string` | 采购录入日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApplyNote1` | `string` | 采购备注 | 接口本字段不声明null；空字符串仍可能未知 |

### 采购物品 · purchaseCargo

结构：`PurchaseCargoItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `CargoName` | `string` | 物品名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `CargoSpeci` | `string` | 规格 | 接口本字段不声明null；空字符串仍可能未知 |
| `Unit` | `string` | 单位动态值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Price` | `string` | 价格原值，单位不全局推定 | 接口本字段不声明null；空字符串仍可能未知 |
| `Amount` | `string` | 数量或金额，依实体契约 | 接口本字段不声明null；空字符串仍可能未知 |

### 采购审批节点 · purchaseAuditSteps

结构：`PurchaseAuditHistoryItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `AuditSequence` | `string` | 当前审核步骤 | 接口本字段不声明null；空字符串仍可能未知 |
| `AuditStatus` | `string` | 本实体审核状态 | 接口本字段不声明null；空字符串仍可能未知 |
| `AuditResult` | `string` | 审核结果，原码依业务 | 接口本字段不声明null；空字符串仍可能未知 |
| `AuditAdvice` | `string` | 审核意见 | 接口本字段不声明null；空字符串仍可能未知 |
| `Auditor` | `string` | 审核人 | 接口本字段不声明null；空字符串仍可能未知 |
| `AuditDate` | `string` | 审核时间 | 接口本字段不声明null；空字符串仍可能未知 |

### 付款/应付 · payments

结构：`PaymentBrowseItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `PaymentId` | `string` | 付款主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `Customer` | `string` | 付款客户或交易对方 | 接口本字段不声明null；空字符串仍可能未知 |
| `PurchaseType` | `string` | 交易类型 | 接口本字段不声明null；空字符串仍可能未知 |
| `PaymentType` | `string` | 付款方式 | 接口本字段不声明null；空字符串仍可能未知 |
| `RefNoId` | `string` | 付款来源内部键，JSON为RefNo_ID | 接口本字段不声明null；空字符串仍可能未知 |
| `PAID` | `string` | 采购业务号，非付款状态 | 接口本字段不声明null；空字符串仍可能未知 |
| `RefNoID` | `string` | 付款来源业务号，与RefNo_ID不同 | 接口本字段不声明null；空字符串仍可能未知 |
| `PaymentBank` | `string` | 付款银行 | 接口本字段不声明null；空字符串仍可能未知 |
| `PaymentAccount` | `string` | 付款账户 | 接口本字段不声明null；空字符串仍可能未知 |
| `PaymentWorker` | `string` | 付款人 | 接口本字段不声明null；空字符串仍可能未知 |
| `PaymentDate1` | `string` | 付款日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `PaymentCo` | `string` | 付款单位 | 接口本字段不声明null；空字符串仍可能未知 |
| `AcceptName` | `string` | 收款方名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `AcceptAccount` | `string` | 收款账户 | 接口本字段不声明null；空字符串仍可能未知 |
| `AcceptBank` | `string` | 收款开户行 | 接口本字段不声明null；空字符串仍可能未知 |
| `ReceiptInfo1` | `string` | 发票信息 | 接口本字段不声明null；空字符串仍可能未知 |
| `Remarks1` | `string` | 查询清洗备注 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApplyAmount1` | `decimal?` | 申请金额，可空 | 允许或样本含null |
| `PaymentAmount1` | `decimal?` | 实付金额，可空 | 允许或样本含null |
| `RecoderDate1` | `string` | 录入日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `Deadline1` | `string` | 付款截止日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `AdultDate1` | `string` | 付款审批日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `AdultWorker` | `string` | 付款审核人 | 接口本字段不声明null；空字符串仍可能未知 |
| `AdultResult` | `string` | 付款同意/不同意或待审占位 | 接口本字段不声明null；空字符串仍可能未知 |
| `AdultAdvice1` | `string` | 付款审批意见 | 接口本字段不声明null；空字符串仍可能未知 |
| `Recoder` | `string` | 匿名记录人 | 接口本字段不声明null；空字符串仍可能未知 |
| `FKArea` | `string` | 付款区域 | 接口本字段不声明null；空字符串仍可能未知 |
| `PaymentStatus` | `string` | PART/PAID/UNPAID计算状态 | 接口本字段不声明null；空字符串仍可能未知 |

### 付款审核 · paymentAudits

结构：`PaymentAuditListItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `PaymentId` | `string` | 付款主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `RefNoID` | `string` | 付款来源业务号，与RefNo_ID不同 | 接口本字段不声明null；空字符串仍可能未知 |
| `Customer` | `string` | 付款客户或交易对方 | 接口本字段不声明null；空字符串仍可能未知 |
| `PurchaseType` | `string` | 交易类型 | 接口本字段不声明null；空字符串仍可能未知 |
| `Deadline` | `string` | 付款截止日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `PaymentType` | `string` | 付款方式 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApplyAmount` | `string` | 付款申请金额文本 | 接口本字段不声明null；空字符串仍可能未知 |
| `Recoder` | `string` | 匿名记录人 | 接口本字段不声明null；空字符串仍可能未知 |
| `FKArea` | `string` | 付款区域 | 接口本字段不声明null；空字符串仍可能未知 |
| `Area` | `string` | 业务区域，不等同MyArea | 接口本字段不声明null；空字符串仍可能未知 |
| `AdultWorker` | `string` | 付款审核人 | 接口本字段不声明null；空字符串仍可能未知 |
| `AdultResult` | `string` | 付款同意/不同意或待审占位 | 接口本字段不声明null；空字符串仍可能未知 |
| `AdultAdvice` | `string` | 付款审批意见 | 接口本字段不声明null；空字符串仍可能未知 |
| `Remarks` | `string` | 备注原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `RecoderDate` | `string` | 记录时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `AcceptName` | `string` | 收款方名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `AcceptBank` | `string` | 收款开户行 | 接口本字段不声明null；空字符串仍可能未知 |
| `AcceptAccount` | `string` | 收款账户 | 接口本字段不声明null；空字符串仍可能未知 |

### 个人电子发票 · eInvoices

结构：`EInvoiceBrowseItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `InvoiceType` | `string` | 电子发票类型01/04/08/10/31/32 | 接口本字段不声明null；空字符串仍可能未知 |
| `InvoiceNo` | `string` | 个人电子发票号码 | 接口本字段不声明null；空字符串仍可能未知 |
| `InvoiceCode` | `string` | 个人电子发票代码 | 接口本字段不声明null；空字符串仍可能未知 |
| `InvoiceAmount` | `decimal` | 个人电子发票金额 | 接口本字段不声明null；空字符串仍可能未知 |
| `InvoiceDate1` | `string` | 个人电子发票开票日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `InvoiceOwner` | `string` | 票据归属人 | 接口本字段不声明null；空字符串仍可能未知 |
| `Prints` | `string` | 打印次数原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `RId` | `string` | 报销关联主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `RStatus` | `string` | 报销状态原码 | 接口本字段不声明null；空字符串仍可能未知 |
| `RRemarks` | `string` | 报销备注 | 接口本字段不声明null；空字符串仍可能未知 |
| `FilePath` | `string` | 附件文件路径 | 接口本字段不声明null；空字符串仍可能未知 |
| `FileName` | `string` | 文件名 | 接口本字段不声明null；空字符串仍可能未知 |
| `Remarks` | `string` | 备注原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `Recoder` | `string` | 匿名记录人 | 接口本字段不声明null；空字符串仍可能未知 |
| `RecodDate1` | `string` | 录入时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `Purchaser` | `string` | 购买方 | 接口本字段不声明null；空字符串仍可能未知 |

### 差旅报销 · reimbursements

结构：`DispatchReimburseDetailHeader`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `RefNo` | `string` | 业务关联号，来源按本实体 | 接口本字段不声明null；空字符串仍可能未知 |
| `CustomerId` | `string` | 客户业务编号 | 接口本字段不声明null；空字符串仍可能未知 |
| `BaoxiaoCode` | `string` | 报销编码 | 接口本字段不声明null；空字符串仍可能未知 |
| `Area` | `string` | 业务区域，不等同MyArea | 接口本字段不声明null；空字符串仍可能未知 |
| `Name` | `string` | 姓名或岗位显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `Reason` | `string` | 原因原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `Leave1` | `string` | 出差出发日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `Goback1` | `string` | 出差返回日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `Days` | `decimal?` | 天数 | 允许或样本含null |
| `Date1` | `string` | 报销日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `Verifier` | `string` | 审核人 | 接口本字段不声明null；空字符串仍可能未知 |
| `Auditor` | `string` | 审核人 | 接口本字段不声明null；空字符串仍可能未知 |
| `Reimburser` | `string` | 报销登记人 | 接口本字段不声明null；空字符串仍可能未知 |
| `VerifyDate` | `string` | 审核日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `AuditDate` | `string` | 审核时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `ReimburseDate` | `string` | 报销日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `DayAllowance` | `decimal?` | 出差天补金额 | 允许或样本含null |
| `StayAllowance` | `decimal?` | 出差住补金额 | 允许或样本含null |
| `TrafficAllowance` | `decimal?` | 出差交补金额 | 允许或样本含null |
| `OtherAllowance` | `decimal?` | 其他补助金额 | 允许或样本含null |
| `Overtime` | `decimal?` | 加班补助金额 | 允许或样本含null |
| `StayDays` | `decimal?` | 住补天数 | 允许或样本含null |
| `TrafficDays` | `decimal?` | 交补天数 | 允许或样本含null |
| `OtherDays` | `decimal?` | 其他补助天数 | 允许或样本含null |
| `OvertimeDays` | `decimal?` | 加班天数 | 允许或样本含null |
| `ReceiptStay` | `int?` | 住宿票数 | 允许或样本含null |
| `AmountStay` | `decimal?` | 住宿实报金额 | 允许或样本含null |
| `ReceiptTaxi` | `int?` | 出租票数 | 允许或样本含null |
| `AmountTaxi` | `decimal?` | 出租实报金额 | 允许或样本含null |
| `ReceiptPost` | `int?` | 邮寄票数 | 允许或样本含null |
| `AmountPost` | `decimal?` | 邮寄实报金额 | 允许或样本含null |
| `ReceiptOffice` | `int?` | 办公票数 | 允许或样本含null |
| `AmountOffice` | `decimal?` | 办公实报金额 | 允许或样本含null |
| `ReceiptOther` | `int?` | 其他票数 | 允许或样本含null |
| `AmountOther` | `decimal?` | 其他实报金额 | 允许或样本含null |
| `Prepay` | `decimal?` | 预支金额，合计不自动相减 | 允许或样本含null |
| `Total` | `decimal` | 实体合计 | 接口本字段不声明null；空字符串仍可能未知 |
| `TotalInWords` | `string` | 合计大写 | 接口本字段不声明null；空字符串仍可能未知 |
| `CanVerify` | `bool` | 可审核能力 | 接口本字段不声明null；空字符串仍可能未知 |
| `CanAudit` | `bool` | 后端审核能力 | 接口本字段不声明null；空字符串仍可能未知 |
| `CanConfirm` | `bool` | 可确认报销能力 | 接口本字段不声明null；空字符串仍可能未知 |
| `CanEditDayAllowance` | `bool` | 可修改天补能力 | 接口本字段不声明null；空字符串仍可能未知 |

### 报销交通费 · reimburseTraffic

结构：`DispatchReimburseTrafficItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `CanSave` | `bool` | 内容可保存能力 | 接口本字段不声明null；空字符串仍可能未知 |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `StartDate` | `string` | 开始日期时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `StartAddress` | `string` | 出发地点 | 接口本字段不声明null；空字符串仍可能未知 |
| `ArriveDate` | `string` | 到达时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `ArriveAddress` | `string` | 到达地点 | 接口本字段不声明null；空字符串仍可能未知 |
| `Traffic` | `string` | 交通工具原文本 | 接口本字段不声明null；空字符串仍可能未知 |
| `Receipt` | `int?` | 交通票数 | 允许或样本含null |
| `Amount` | `decimal?` | 数量或金额，依实体契约 | 允许或样本含null |

### 员工通讯录 · employees

结构：`normalized-design-data`；按SQL和动态字段定义的设计投影；不是API响应包。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Post` | `string` | 职务岗位原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Gender` | `string` | 性别原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `Phone` | `string` | 环境设备字段，不填真实手机号 | 接口本字段不声明null；空字符串仍可能未知 |
| `Email` | `string` | 邮箱 | 接口本字段不声明null；空字符串仍可能未知 |
| `PhotoFile` | `string` | 头像路径 | 接口本字段不声明null；空字符串仍可能未知 |
| `Remarks` | `string` | 备注原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `Login` | `string` | 匿名员工登录标识 | 接口本字段不声明null；空字符串仍可能未知 |
| `Name` | `string` | 姓名或岗位显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `Department` | `string` | 部门或本实体科室 | 接口本字段不声明null；空字符串仍可能未知 |
| `Area` | `string` | 业务区域，不等同MyArea | 接口本字段不声明null；空字符串仍可能未知 |
| `MyArea` | `string` | 负责区域 | 接口本字段不声明null；空字符串仍可能未知 |
| `Authority` | `string` | 权限字符串，非统一角色enum | 接口本字段不声明null；空字符串仍可能未知 |
| `EmploymentStatus` | `string` | 在职状态 | 接口本字段不声明null；空字符串仍可能未知 |

### 日历/工作考勤 · calendarEntries

结构：`normalized-design-data`；按SQL和动态字段定义的设计投影；不是API响应包。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `备注` | `string` | 备注 | 接口本字段不声明null；空字符串仍可能未知 |
| `ScPlan` | `string` | 日历工作计划 | 接口本字段不声明null；空字符串仍可能未知 |
| `location_discription` | `string` | 日历定位描述 | 接口本字段不声明null；空字符串仍可能未知 |
| `isLocal` | `string` | 本地标记仅Y或空 | 接口本字段不声明null；空字符串仍可能未知 |
| `ID` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `LoginName` | `string` | 员工登录名 | 接口本字段不声明null；空字符串仍可能未知 |
| `姓名` | `string` | 姓名 | 接口本字段不声明null；空字符串仍可能未知 |
| `部门` | `string` | 部门 | 接口本字段不声明null；空字符串仍可能未知 |
| `日期` | `string` | 日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `工作状态` | `string` | 工作状态 | 接口本字段不声明null；空字符串仍可能未知 |
| `RefNo` | `string` | 业务关联号，来源按本实体 | 接口本字段不声明null；空字符串仍可能未知 |
| `inputDate` | `string` | 日历录入所指日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `AMorPM` | `string` | 上午AM或下午PM | 接口本字段不声明null；空字符串仍可能未知 |
| `Dates` | `string` | 天数文本，全天1半天0.5 | 接口本字段不声明null；空字符串仍可能未知 |
| `地点` | `string` | 地点 | 接口本字段不声明null；空字符串仍可能未知 |
| `Report` | `string` | 日历日报 | 接口本字段不声明null；空字符串仍可能未知 |
| `location` | `string` | 日历关联定位记录键 | 接口本字段不声明null；空字符串仍可能未知 |
| `输入人` | `string` | 输入人 | 接口本字段不声明null；空字符串仍可能未知 |
| `输入日期` | `string` | 输入日期 | 接口本字段不声明null；空字符串仍可能未知 |

### 休假余额 · leaveBalances

结构：`LeaveBrowseItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Login` | `string` | 匿名员工登录标识 | 接口本字段不声明null；空字符串仍可能未知 |
| `Name` | `string` | 姓名或岗位显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `Department` | `string` | 部门或本实体科室 | 接口本字段不声明null；空字符串仍可能未知 |
| `MyArea` | `string` | 负责区域 | 接口本字段不声明null；空字符串仍可能未知 |
| `Annual` | `string` | 年度 | 接口本字段不声明null；空字符串仍可能未知 |
| `AnnualLeave` | `decimal` | 年假天数 | 接口本字段不声明null；空字符串仍可能未知 |
| `Remarks` | `string` | 备注原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `RadiationLeave` | `decimal` | 放射假天数 | 接口本字段不声明null；空字符串仍可能未知 |
| `SwapLeaveDays` | `decimal` | 换休天数 | 接口本字段不声明null；空字符串仍可能未知 |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `PhotoFile` | `string` | 头像路径 | 接口本字段不声明null；空字符串仍可能未知 |
| `Gender` | `string` | 性别原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `UsedTotal` | `decimal` | 全部已用假期天数 | 接口本字段不声明null；空字符串仍可能未知 |
| `UsedPersonal` | `decimal` | 已用事假天数，余额只扣此项 | 接口本字段不声明null；空字符串仍可能未知 |
| `UsedSick` | `decimal` | 已用病假 | 接口本字段不声明null；空字符串仍可能未知 |
| `UsedMarriage` | `decimal` | 已用婚假 | 接口本字段不声明null；空字符串仍可能未知 |
| `UsedMaternity` | `decimal` | 已用产假 | 接口本字段不声明null；空字符串仍可能未知 |
| `UsedPaternity` | `decimal` | 已用陪产假 | 接口本字段不声明null；空字符串仍可能未知 |
| `UsedBereavement` | `decimal` | 已用丧假 | 接口本字段不声明null；空字符串仍可能未知 |
| `UsedOther` | `decimal` | 非事假非病假，可能与子组重叠 | 接口本字段不声明null；空字符串仍可能未知 |
| `AvailableTotal` | `decimal` | 年假加放射假加换休 | 接口本字段不声明null；空字符串仍可能未知 |
| `RemainingDays` | `decimal` | 可用总量减已用事假 | 接口本字段不声明null；空字符串仍可能未知 |

### 休假申请 · leaveApplications

结构：`LeaveApplyBrowseItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `Login` | `string` | 匿名员工登录标识 | 接口本字段不声明null；空字符串仍可能未知 |
| `Name` | `string` | 姓名或岗位显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `Department` | `string` | 部门或本实体科室 | 接口本字段不声明null；空字符串仍可能未知 |
| `MyArea` | `string` | 负责区域 | 接口本字段不声明null；空字符串仍可能未知 |
| `Annual` | `string` | 年度 | 接口本字段不声明null；空字符串仍可能未知 |
| `Remarks` | `string` | 备注原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `Days` | `string` | 天数 | 接口本字段不声明null；空字符串仍可能未知 |
| `Class` | `string` | 本实体分类原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApplyStatus` | `string` | 本实体申请状态 | 接口本字段不声明null；空字符串仍可能未知 |
| `AuditStatus` | `string` | 本实体审核状态 | 接口本字段不声明null；空字符串仍可能未知 |
| `StarDate` | `string` | 休假开始日期，保留Star拼写 | 接口本字段不声明null；空字符串仍可能未知 |
| `EndDate` | `string` | 结束日期时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `ApplyDate` | `string` | 申请时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `PhotoFile` | `string` | 头像路径 | 接口本字段不声明null；空字符串仍可能未知 |
| `Gender` | `string` | 性别原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `DisplayStatus` | `string` | 审核/申请/时间组合展示态 | 接口本字段不声明null；空字符串仍可能未知 |
| `StatusTone` | `string` | 展示色调语义token非业务状态 | 接口本字段不声明null；空字符串仍可能未知 |
| `CanAudit` | `bool` | 后端审核能力 | 接口本字段不声明null；空字符串仍可能未知 |

### 休假审批节点 · leaveAuditSteps

结构：`LeaveApplyAuditFlowItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `Status` | `string` | 本实体状态原值，枚举附件明确用途 | 接口本字段不声明null；空字符串仍可能未知 |
| `Sequence` | `string` | 审核次序原值 | 接口本字段不声明null；空字符串仍可能未知 |
| `AuditDate` | `string` | 审核时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `AuditResult` | `string` | 审核结果，原码依业务 | 接口本字段不声明null；空字符串仍可能未知 |
| `Comments` | `string` | 审核说明 | 接口本字段不声明null；空字符串仍可能未知 |
| `Auditor` | `string` | 审核人 | 接口本字段不声明null；空字符串仍可能未知 |
| `AuditLogin` | `string` | 审核人登录名 | 接口本字段不声明null；空字符串仍可能未知 |
| `CanAudit` | `bool` | 后端审核能力 | 接口本字段不声明null；空字符串仍可能未知 |

### 换休 · swapLeave

结构：`SwapLeaveBrowseItem`；当前DTO全部声明字段，保留C#属性名；不是可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `Id` | `string` | 记录主键 | 接口本字段不声明null；空字符串仍可能未知 |
| `Login` | `string` | 匿名员工登录标识 | 接口本字段不声明null；空字符串仍可能未知 |
| `Name` | `string` | 姓名或岗位显示名 | 接口本字段不声明null；空字符串仍可能未知 |
| `Department` | `string` | 部门或本实体科室 | 接口本字段不声明null；空字符串仍可能未知 |
| `MyArea` | `string` | 负责区域 | 接口本字段不声明null；空字符串仍可能未知 |
| `SwapDays` | `decimal` | 换休天数 | 接口本字段不声明null；空字符串仍可能未知 |
| `SwapDate` | `string` | 换休日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `RefNo` | `string` | 业务关联号，来源按本实体 | 接口本字段不声明null；空字符串仍可能未知 |
| `Reason` | `string` | 原因原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `Status` | `string` | 本实体状态原值，枚举附件明确用途 | 接口本字段不声明null；空字符串仍可能未知 |
| `Remarks` | `string` | 备注原文 | 接口本字段不声明null；空字符串仍可能未知 |
| `Recoder` | `string` | 匿名记录人 | 接口本字段不声明null；空字符串仍可能未知 |
| `RecodeDate` | `string` | 审计记录时间 | 接口本字段不声明null；空字符串仍可能未知 |
| `PhotoFile` | `string` | 头像路径 | 接口本字段不声明null；空字符串仍可能未知 |
| `Gender` | `string` | 性别原值 | 接口本字段不声明null；空字符串仍可能未知 |

### 合同付款申请草稿及负金额边界 · contractPaymentApplications

结构：`ContractPaymentApplyRequest`；DTO全部字段；脱敏空银行资料，非可提交请求。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `SessionId` | `string` | 会话字段，样本空，不提供凭据 | 接口本字段不声明null；空字符串仍可能未知 |
| `Id` | `string` | 合同内部键，示例不可提交 | 接口本字段不声明null；空字符串仍可能未知 |
| `Area` | `string` | 付款区域北京或上海 | 接口本字段不声明null；空字符串仍可能未知 |
| `Amount` | `string` | 付款金额字符串；当前只拒绝0不拒负 | 接口本字段不声明null；空字符串仍可能未知 |
| `PaymentType` | `string` | 付款方式原候选 | 接口本字段不声明null；空字符串仍可能未知 |
| `PurchaseType` | `string` | 交易类型原候选 | 接口本字段不声明null；空字符串仍可能未知 |
| `Deadline` | `string` | 付款截止日期 | 接口本字段不声明null；空字符串仍可能未知 |
| `AcceptName` | `string` | 收款方名称 | 接口本字段不声明null；空字符串仍可能未知 |
| `AcceptBank` | `string` | 收款开户行，不填真实 | 接口本字段不声明null；空字符串仍可能未知 |
| `AcceptAccount` | `string` | 收款账号，不填真实 | 接口本字段不声明null；空字符串仍可能未知 |
| `ReceiptInfo` | `string` | 发票信息 | 接口本字段不声明null；空字符串仍可能未知 |

### 完整报销详情包及两段交通费 · reimburseDetailPages

结构：`DispatchReimburseDetailResult`；DTO完整嵌套Header/TrafficList/TripList。

| 字段 | 类型 | 中文定义 | 可null |
| --- | --- | --- | --- |
| `IsNew` | `bool` | 是否新报销单 | 接口本字段不声明null；空字符串仍可能未知 |
| `Mode` | `string` | 详情模式 | 接口本字段不声明null；空字符串仍可能未知 |
| `Header` | `DispatchReimburseDetailHeader` | 完整主表，字段语义见reimbursements同包定义 | 接口本字段不声明null；空字符串仍可能未知 |
| `TrafficList` | `IReadOnlyList<DispatchReimburseTrafficItem>` | 可保存交通费行，含去回两段 | 接口本字段不声明null；空字符串仍可能未知 |
| `TripList` | `IReadOnlyList<DispatchReimburseTripItem>` | 原始旅途依据，不作为可增删费用行 | 接口本字段不声明null；空字符串仍可能未知 |

## 4. 复用、金额与安全边界

- installedDevices前8位关联customers；companyProducts关联companies/products。其余SAMPLE来源键未实例化表示只演示多态来源字段，不声称数据库存在该记录。
- 库存/出库/维修各例是不同展示快照，不能把所有数组拼成一次库存流水结算。库存第4行空量是源NULL映射的结构边界，第5行负量是历史异常结构边界，不可作为正常新建；没有实际查到这样的记录。
- 收费、合同、发票、认领、付款各组分别自洽，不假装全组属于一条真实账务链。付款第三例与已拒采购使用不同来源号；个人电子发票与开票申请不是同一实体。
- reimburseDetailPages包含完整Header、两段各180.50交通费与原旅途。Total=361+294+355=1010，预支100单列不扣。合同付款负金额只保留当前非0校验边界，不建议或执行实际负付款。
- ModelStatus报告D正常/A主要功能正常/B部分功能正常/C停机，不是FaultClass受付A停机/B部分影响/C小故障/D正常；两组样本已分别映射。
- 所有机构、岗位、SAMPLE序列号、防伪号、账户/电话空值、不可访问design-sample附件都不是可投产数据；禁止拿这些静态样本直接提交业务API。
- 工资没有已核实体/路由，本包不创建工资样本；首页任务复用派工、在线、小黑板、计划，不新建Task状态机。

## 5. 样本定义输入文件

四个 *-sample-definitions.json 是构建本样本库时的显式输入定义（common+variants），不是需要设计师手动合并的交付数据；**填稿以domain-samples.json为准**。最终库另补路由/字段定义、完整报销包及合同负金额边界，输入定义并非最终库的完整镜像。

- `samples/directory-sample-definitions.json`：客户/公司/产品/设备/CRM。
- `samples/dispatch-parts-sample-definitions.json`：派工/数坤/备件/DOA。
- `samples/finance-hr-sample-definitions.json`：财务/报销/日历/人资。
- `samples/documents-prices-sample-definitions.json`：公告/文件/技术资料/价格/日志。

## 6. 计数与检查口径

实体组数=domain-samples.json的Object.keys(entities).length；顶层例数=各entities.samples.length之和，不计嵌套重复数据。固定枚举登记组数按03a-enums-and-transitions.md E01–E82去重统计，动态字典按Q01–Q18去重；一组多个相关字段不拆成伪数据库enum。字段附录705类型/4736声明字段，加31内联类型/274字段，另3只读计算属性，都是静态源码索引，不替代实体语义或运行验证。

