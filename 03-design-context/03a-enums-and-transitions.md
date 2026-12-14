# 03a 固定枚举、动态字典与已实现状态转移

本文件沿用03主文的绝对路径前缀R/B/F/M/P/H；文件内已写出候选与条件，不要求先回查源码。去重按“实体+字段+用途”，不同实体的同码不合并。`All/select/请选择`是筛选或表单占位，不是持久业务状态；空、NULL、未知值单独说明。

## 1. 固定候选登记（E01–E82）

计数口径：E01至E82共82个按实体/字段用途划分的登记组，组内允许同一业务的多个相关字段（如E71休假三轴）。不是82个数据库enum类型，也不是候选字面量个数；Q01至Q18为18个动态字典来源组。审批专册/库房Code与Label是这些组的展开，不重复累计。

### 1.1 客户、产品、设备、CRM

| 编号/实体字段 | 完整候选与中文含义 | 来源与三端对照 |
| --- | --- | --- |
| E01 用户VIPLevel | Luminary 医院；国家级重点医院；区域级重点医院；一般用户 | `BServices/LegacyCustomer/LegacyCustomerService.cs:38`；P CustomerDetail为语义源，当前保持 |
| E02 医院等级 | 未定级、三甲、三乙、三级、二甲、二乙、二级、一甲、一级；请选择不保存 | 同文件`:43`；`Fpages/CRM/CRMDetail/CRMDetail.js:166` |
| E03 医院属性 | 公立、民营 | 同`:43`；CRMDetail.js`:167` |
| E04 公司VIPLevel | 供应商、代理商、供应商+代理商；不同于E01 | `BServices/LegacyCustomer/LegacyCustomerService.cs:57` |
| E05 公司分级 | A、B、C、D；复用数据库中文列医院级别 | 同`:57` |
| E06 公司MainProducts | 设备、服务、配件、药品、耗材、其它；逗号字符串多选，去重 | 同`:57`；`BServices/LegacyCustomer/LegacyCustomerService.Write.cs:22` |
| E07 FirstSale/FirstSaleStatus | Y=首营；N=非首营；FirstSaleStatus可空或已审核；不是Y/N型审核结果 | `BServices/LegacyCustomer/LegacyCustomerService.cs:42`；`BServices/LegacyCustomer/LegacyCustomerService.Write.cs:91-97`；`BServices/LegacyDirectory/LegacyDirectoryService.Product.cs:69-75`；`PProductBrowse.html:869` |
| E08 公司注册Type | 股份合作企业、有限责任公司、股份有限公司、其它企业 | `BServices/LegacyCustomer/LegacyCustomerService.cs:46`；历史未知原样保留见`BServices/LegacyCustomer/LegacyCustomerService.Write.cs:26-31` |
| E09 公司注册Class | 生产企业、经营企业、生产兼经营企业、其它、医院、注册人/备案人 | 同`:46`；不是部品CG/GJ/SL |
| E10 PaymentMethod | 现款、月结、30天账期、45天账期、月销实结、其它、待确认、寄售 | 同`:48` |
| E11 信誉评分Credit | 10=优，8=良，4=中，0=差 | `Fpages/Other/customer-page.js:32`；`BServices/LegacyCustomer/LegacyCustomerService.Write.cs:113` |
| E12 技术评分Tec | 0什么都不会；1初级：基本原理和操作；2初级：电话指导处理；3初级：指导后维修；4中级：一般故障；5中级：多数故障；6中级：指导处理难题；7高级：解决难题；8高级：一般技术支持；9高级：技术支持；10专家：培训讲解 | 同JS`:33`；后端0-10或NULL，描述是评分候选，不是故障级别 |
| E13 价格评分Price | 1很贵、3偏贵、5适中、8优惠、10廉价；后端接受0-10/NULL，比前端宽；库缺Price则阻塞 | 同JS`:34`；同Write`:111-116` |
| E14 安装设备StatusInUse | 空、使用中、备用、移机、转售、淘汰、退机、立项取消 | `BServices/LegacyDevice/LegacyDeviceService.cs:48`；P SaledApparatusDetail为来源 |
| E15 设备子项Status | Running=使用中；Reserve=储备；Broken=停用、报废；Others=其它 | 同`:112`；`PSaledApparatusDetail.html:2475-2477` |
| E16 安装部件Status | Running=使用中；Reserve=储备；Removed=故障、拆除；Others=其它；与E15的Broken不互换 | 同`:113`；`PSaledApparatusDetail.html:2633-2635` |
| E17 厂家专属读取分支（不是全厂商枚举） | 数坤→shukun；PHILIPS且BU=US→philipsUS，否则philips；HOLOGIC→hologic；UNITED IMAGING→united；Lumenis→lumenis；GE→ge；其它无专属组 | `BServices/LegacyDevice/LegacyDeviceService.cs:92-101`；真实Producer全值动态，不能把分支列表当全量数据库字典；CANON仅测试结构也不证明真实CT厂商 |
| E18 CRM目标CompleteStatus | 进行中、完成、变更、取消 | `Fpages/CRM/CRMDetail/CRMDetail.js:168`；不是计划结束状态 |
| E19 CRM目标Attention | A、B、C、D；仅关注候选，未证实各字母中文分级定义 | 同`:169` |
| E20 CRM其他科室 | CT、DR、核磁、血管机、核医学、手术室、超声、介入 | 同`:170` |
| E21 CRM客户级别 | M1、M2、M3、M4、EOS(EOL)；没有源码解释不补“重点/一般”等中文 | 同`:171` |
| E22 球管状态 | 高危+、高危、关注、跟进；是画像标记，不是正式故障等级 | 同`:172` |
| E23 工作站 | W=未知；Y=有；N=无 | 同`:173-177`；两处CRM/计划一致 |
| E24 CRM人员科室 | 院办、放射科、CT、MRI、血管机、DR、核医学、手术室、超声、设备科、财务科、临床科室、其他临床科室、其他 | 同`:179` |
| E25 CRM人员职务 | 院长级、主任级、科长级、医生、技术员、工程师、办事员、其他 | 同`:180` |
| E26 CRM人员评分 | 10、9、8、7、6、5、4、3、2、1、0、-2、-4、-6、-8、-10；影响力/关系等使用同候选，不推定为百分比 | 同`:181` |
| E27 CRM项目角色 | 决策人+推动人+叫修人；决策人+推动人；决策人+叫修人；推动人+叫修人；决策人；推动人；叫修人；信息员；无 | 同`:182` |
| E28 CRM微信 | 界面已添加/未添加，保存Y/N；空可未选。不是是否有openId | 同`:183,489-509`；`Fpages/Home/BlackboardPending/VisitPlanDetail/VisitPlanDetail.js:91-95` |
| E29 计划状态 | 详情进行中、未来、结束、取消；新增计划显示现状执行(进行中)/未来执行(未来)，存进行中/未来；浏览候选All、进行中、结束、取消；CloseDate非NULL读时覆盖为结束 | `BServices/HomeDashboard/HomeDashboardVisitPlanRepository.Policy.cs:44-50,84`；`BControllers/CRMController.cs:340` |
| E30 计划执行方式/记录类别 | phone=电话拜访；refno=派工；CRM新增记录Type接phone/recode/电话记录/碰单，RefNo存中文类别，状态固定结束 | 同Policy`:35-41`；`BControllers/Contracts/CRMContracts.cs:110-131` |
| E31 F/P ServiceType | Labor、Standard、Platinum、Tube、IBD、Spare Part、Playjob；保留原英文，不自行翻译合同覆盖规则 | `BServices/CRM/FunnelDetailService.cs:13` |
| E32 F/P Class | 紧急、重要、一般；不是故障A-D | 同`:14` |
| E33 F/P Progress | 10%、20%、30%、40%、50%、60%、70%、80%、90%、100%；无自动递增链 | 同`:15` |
| E34 F/P Status | 完成、进行中、延迟、取消；浏览默认候选少延迟 | 同`:16`；`BControllers/CRMController.Funnel.cs:117-119` |
| E35 BiddingProcedure | 公开招标、电子卖场、院内议标、直接采购、待定 | 同`:17` |
| E36 F/P Reason | Lose - 丢单ISO；Lose - ISM托管医院；Lose - 设备报废；Lose - 项目取消；Lose - Warranty Issue；Lose - EOS/Producer不能维修；Lose - 设备自愈/诊断错误；Lose - 医院自行维修；Lose - 其他；Pending - 决策人变动；Pending - 意愿不急；Pending - 采购形式变化；Pending - 预算变化；Pending - 其他 | 同`:18-20,108,127`；仅延迟/取消必选，不给完成强加原因 |

### 1.2 派工、数坤与部品

| 编号/实体字段 | 完整候选/条件 | 来源与差异 |
| --- | --- | --- |
| E37 报修来源/联系人职务 | 来源医院报修、厂家派单、残件受付、代理商报修、CMC800报修、维修商务报修、维修营业报修；申请联系人职务院长、科主任、医师、设备科长、工程师、技师、其他（技术关闭另用院长/主任/医师/技师/工程师/其他） | `Fpages/Apply/DispatchApply/DispatchApply.js:92`；PHILIPS另显示SWO/日期 |
| E38 非维修ServiceType | 协同工作、培训学习、库房、第三方、非特定出差；仓库页候选为北京办公室、北京牛栏山、上海办公室、上海设备库、成都办公室、广州办公室、沈阳办公室、西安办公室 | `Fpages/Apply/NoServiceApply/NoServiceApply.js:12-17`；不是动态StorehouseTable全字典 |
| E39 故障FaultClass | A=停机；B=影响某些功能的故障；C=不影响使用的小故障；D=设备正常；空=未选 | `Fpages/Home/OnlineSupportList/Detail/Detail.js:25-27`；不编急救/P1等等级 |
| E40 案件/故障性质 | CaseProperties：一般案件、重要客户、疑难案件；FaultProperties：新故障、老故障；老故障要求母号 | 同`:28-29,151-162` |
| E41 在线处理结果 | 提交区域处理、在线已解决、购买部品、在线确认中、用户要求点检、已受付 | 同`:30`；后端对已受付/用户要求点检不写故障详情字段，见`BServices/HomeDashboard/HomeDashboardOnlineSupportDetailService.cs:312` |
| E42 旅途/工作/交通 | 旅途去程/回程；时间出发/到达；工作开始/结束；交通汽车、火车硬座、火车硬卧、火车软卧、飞机、轮船 | `Fpages/Home/DispatchDetail/DispatchDetail.js:57-59,73-85` |
| E43 技术关闭SolvedStatus | 已→已解决，未→未解决，中→观察中；同时PrlblemSolved=(已?1:0)，ObserveYN=(中?1:0) | 同`:60-61`；`BServices/HomeDashboard/HomeDashboardDispatchWorkflowActionService.Legacy.cs:87-94` |
| E44 安装/验收输入 | InstalledStatus：已完成、未完成；AcceptanceStatus：已验收、未验收；原因商务原因、销售原因、图像质量、周边设备、培训相关事宜、代理商原因、硬件存在问题、安装延迟、软件问题、医院原因、其它 | 同JS`:63-65`；只对源码Contains(N/Y)分支，不扩成通用验收流程 |
| E45 数坤Status | Normal=正常；Delay=延迟；Cancel=取消 | `Fpages/Dispatch/ShuKunSWOBrowse/ShuKunSWOBrowse.js:191-192`；`MTQM/dispatch/ShuKunSWOBrowse.html:171-173`一致 |
| E46 数坤Dispose | 空=未处理；Accept=接单；RefNo=派工；Refuse=拒绝；Status轴可独立变化 | 同`:193-194`；旧同页`:182-184`；`Mtools/HandlerR.ashx:681-705`写的是Dispose不是Status |
| E47 数坤拒绝原因 | 距离太远、时间不符合、工单重复指派、人员指派错误、OPS系统已经完成工单；提交另需详细原因；后端只验非空，不是固定表白名单 | 同JS`:189`；`BServices/Dispatch/DispatchShuKunService.cs:650-657` |
| E48 点检结果筛选 | All、不急、已超期、已派工、不派工、应该提交、必须提交、不能提交 | `BServices/Dispatch/DispatchMaintainBrowseService.cs:13-23`；来自视图结果分类，不等于手工可写状态 |
| E49 库存/目录BU代码 | N27=CL、N22=CT、N28库存表单标签MR、目录API标签MRI；N24=NM、N23=US、N21=XR、N99=OTH；同码标签差异保留 | `Fpages/PartManagement/PartStockBrowse/stock-form.js:5`；`BServices/PartManagement/CanonPartsBrowseService.cs:22-31`；产品/Apparatus BU为另一表源 |
| E50 部品Class | CG=常规(有序列号，唯一)；GJ=工具；SL=小零件(多个) | 同`:7`；`PPartsStockBrowse.html:432-434`；入库服务端白名单同值 |
| E51 部品Status | 入库/库存：良、不良、DOA、待试、未知；物流销账只允许良、不良、待试、未知（无DOA） | 同`:6`；`BServices/PartManagement/PartStockWriteService.cs:79`；`BServices/PartManagement/PartsDeliverWriteService.cs:22` |
| E52 CMCPart / 归属 | N=否；T=是，TQ直接申请；Q=是，从区域购买；另BelongTo归属北京/上海 | 同JS`:8-9`；不把T/Q归一成true后丢来源 |
| E53 入库摘要 | 进货、借用、暂存、购买、返修、返回；NewOrOld=New/Old只指新建库存或旧库存回库 | 同JS`:10,55-57`；`BServices/PartManagement/PartStockWriteService.cs:74-85` |
| E54 出库Type | lend=借出(PL)；repair=返修(PS)；return=归还(PR)；move=移库(PM) | `Fpages/PartManagement/PartStockBrowse/PartStockBrowse.js:275`；`HHandlerPart.ashx:705-745`；当前`BServices/PartManagement/PartStockWriteService.cs:193-205` |
| E55 库存筛选StockStatus | All不限；ZK在库→now_stock>0；DC贷出→last_stock>0；WK无库存→now_stock<1，负数也命中，NULL不命中。联动选项对WK按All | `BServices/PartManagement/CanonPartsBrowseService.cs:309-310,364-376`；不擅自把WK改成ISNULL=0 |
| E56 部品配送DeliveryType | 自提、快递、航空、中铁、物流、汽运；非自提要求收件人/电话/地址 | `BServices/ApplicationAcceptance/PartsApplyService.cs:143-145` |
| E57 工程师部品动作 | 签收正常/异常；使用原返/良返/售返/售未/DOA；返回发货/自带/不返。异常签收需照片；售未/售租历史默认不返 | `Fpages/Home/DispatchDetail/DispatchDetail.js:69-71`；`BServices/HomeDashboard/HomeDashboardDispatchWorkflowActionService.cs:410-413,465-487`；Web有售租当前新选缺失见主文D02 |
| E58 借用浏览/销账摘要 | 浏览原返、良返、售返、售未、售租、续借、DOA、归还、移库；当前销账可新选原返、良返、售返、售未、续借、DOA、归还、移库（少售租） | `Fpages/PartManagement/PartsDeliverBrowse/PartsDeliverBrowse.js:12`；`BServices/PartManagement/PartsDeliverWriteService.cs:21`；不要无证据解释“售租”商业定义 |
| E59 维修状态/结果 | 浏览All、修复、待修、维修中、未修复；过程结果仅维修中、修复、未修复；修复LIKE会命中未修复 | `Fpages/PartManagement/PartsRepairBrowse/PartsRepairBrowse.js:24`；`BServices/PartManagement/PartsRepairService.cs:36-37,167-178` |
| E60 DOA原因类型 | 产品原因、客户使用不当、其他；空允许未选；没有“待校准/验收失败”固定分类 | `BServices/PartManagement/PartsDoaService.cs:25-28,108-110`；5w仅鉴定字段标签 |

### 1.3 财务、人资、文档

| 编号/实体字段 | 完整候选/解释 | 来源与差异 |
| --- | --- | --- |
| E61 收费FeeStatus | SF=正常收费；DD=费用待定；JS=厂家结算；WS=不收费；后端允许空 | `Fpages/FinanceManagement/ChargesDetail/ChargesDetail.js:123-127`；`BServices/FinanceManagement/ChargesBrowseService.cs:639` |
| E62 收费筛选四轴 | 确认YES已确认/NO未确认；费用YES有费用/NO无费用/YN待定；开票YES已开票/NO未开票；到款YES全部到款/YN部分到款/NO未到款，各加All | `BServices/FinanceManagement/ChargesBrowseService.cs:31-58,808-836`；确认看人字段非空、费用看FeeSUM/Manager_advice、开票看fapiao NULL性、到款比daokuan与fpsum，不是同一status |
| E63 合同Status / ModelStatus | 列表签定中、正常、过期、终止、作废；详情签定中、正常、过期、未执行、作废。ModelStatus良好、小故障、故障（无部品）、故障（部品）、故障（大件） | `Fpages/FinanceManagement/ContractBrowse/ContractBrowse.js:101`；`ContractDetail/ContractDetail.js:70-71`；旧移动/PC冲突见主文D01 |
| E64 发票台账筛选/付款展示 | 高级Status：0All、1未开票、2已开票、3未到款、4已到款；外置unpaid未付款、part部分付款、clear款已清 | `BServices/FinanceManagement/ReceiptBrowseService.cs:10-21,102-114`；逐行两位后Income=0优先未付，否则Summary-Income=0已清，其余部分（含超付） |
| E65 到款/认领/类型/属性 | 状态未认领、部分认领、已认领；ClaimType FP发票、SF收费单、HT合同；AmountAttribute票据、现金、预付款、保证金。认领固定收款单位All、北京天勤安捷、上海天勤安捷、北京瑞祥科服、北京富瑞特斯、上海先祺工贸，再合并视图distinct；到款单位仅动态 | `Fpages/FinanceManagement/IncomeBrowse/IncomeBrowse.js:117-127`；`BServices/FinanceManagement/IncomeBrowseService.cs:92-105`未知状态归未认领，但Claim未知不入三组 |
| E66 付款审核/支付/固定筛选 | AuditStatus YES已审核（AdultResult同意或不同意）；NO审核中（空或select）；PaymentStatus PART部分付款、PAID已付款、UNPAID未付款。固定部门All、北京、上海、成都、广州、沈阳、西安、办公室、部品、财务；固定付款单位All、北京天勤安捷、北京瑞祥科服、北京富瑞特斯、上海天勤安捷、上海先祥工贸、CMC。此处先祥不同于认领/开票申请的先祺，保留原文不合并 | `BServices/FinanceManagement/PaymentBrowseService.cs:36-48,200-217,242-248`；PAID不是采购号PAID |
| E67 电子发票InvoiceType/Status | 类型01增值税专用发票；04增值税普通发票；08增值税专用发票（电子）；10增值税普通发票（电子）；31电子发票(专用发票)；32电子发票(普通发票)。搜索NV未打印、YV已打印、NA未报销、BX已报销、GQ已过期、ZF已作废；保存空/select=未报销，BX/GQ/ZF持久值 | `BServices/FinanceManagement/EInvoiceBrowseService.cs:18-38,192-200,235-240`；旧搜索YR→当前兼容BX；Prints计数独立，不将NV写成R_Status |
| E68 差旅报销筛选 | NV未审核、NA未审批、NR未报销、YV已审核、YA已审批、YR已保修（原误字）；NV/NA/NR看人字段NULL或空，YV/YA/YR的OR写法允许空串非NULL，与前组可重叠 | `BServices/Dispatch/DispatchReimburseService.cs:20-28,157-178`；旧移动同误字，PC写已报销；不是6个互斥持久值 |
| E69 评分查询 | ReportStatus Y完成(report=1)、N未完(report is null)；ScoreStatus AY全部已评分、AN全部未评分、WY维修已评分、WN维修未评分、JY经理已评分、JN经理未评分，各加All | `BServices/Dispatch/DispatchScoreService.cs:22-39`；日期字段判定，非质量等级 |
| E70 工作日历Workstatus | 坐班；市技=出差(市内技术)；外技=出差(外埠技术)；市商=出差(市内商务)；外商=出差(外埠商务)；库房；外出=外出办事；居家=居家办公；培训；待命；休假；病假。后端统计另有历史出差/其它 | `Fpages/Apply/quickapply/Calendar/Calendar.js:174-187`；`BControllers/QuickApplyController.cs:34-63,715-729`；不能将“出差”合并为一种写值 |
| E71 休假三轴 | Class事假/病假/婚假/产假/陪产/丧假；ApplyStatus normal正常/end提前结束/cancel取消；AuditStatus审批同意/审批不同意/已审批完成/审批中；DisplayStatus可审批中/未审批/审批未通过/待休假/休假中/已休假/提前结束/取消 | `BServices/HumanResources/LeaveApplyBrowseService.cs:34-42,985-1035`；筛选只含休假中/已休假/待休假/取消，不把全部展示态当下拉候选 |
| E72 换休与日期分类 | Status normal/cancel；DateType holidays法定节假日(默认3天)、adjusted调休(1天)、changed已调休(1天需原因)、weekend周末(1天)、workday工作日(1天需原因)、invalid无效日期 | `BServices/HumanResources/SwapLeaveBrowseService.cs:178-239,271-322`；实际默认与原因以接口为准，不自行推断法定日历 |
| E73 公告/阅读/渠道 | Type公告/提醒/私信；NoticeType No不另行通知、WX微信、Mail邮件、WXMail双渠道；ReadStatus unread未读/read已读/all全部；is_read=0/1属于收件行 | `BServices/HomeAnnouncement/HomeAnnouncementService.cs:28-32,168-187`；`BControllers/Contracts/HomeAnnouncementContracts.cs:23-24` |
| E74 公司文献Type/Status | Type Rule规章制度、ISO质量认证、Law法律法规、Sample单据样本、Other其它；Status Normal正常、Lose失效、Cancel作废；Normal包含NULL/空；日期轴issueDate/effectiveDate/expiryDate/uploadTime | `Fpages/Document/CompanyDocumentBrowse/CompanyDocumentBrowse.js:24-45`；`BControllers/Contracts/CompanyDocumentContracts.cs:23-30`；Normal不是数坤Normal语义 |
| E75 技术资料/价格类别 | CanonXC 42KW/72KW，72模式keyword/code/mask；Mx16 error/eol/parts；AccessCT error/fru；Philips CSA/PARTS；SIMENS Service/Maintenance；UI 2022/2024，2022类别保修合同/现场服务，2024 BU CT/MR/DR | `BControllers/Contracts/DocumentContracts.cs:10-39`；`BServices/Document/Mx16BrowseService.cs:666-669`；`BServices/Document/AccessCTBrowseService.cs:386-389`；`BControllers/Contracts/CRMContracts.cs:135-215`；`BControllers/CRMController.UIPrice.cs:15-16,62,141-142`；这些是查询数据集分类，非机型/故障字典 |

### 1.4 跨模块容易误用的补充固定候选

| 编号/实体字段 | 完整候选/条件 | 来源与差异 |
| --- | --- | --- |
| E76 维修结束设备ModelStatus | D=正常、A=主要功能正常、B=部分功能正常、C=停机。**与受付FaultClass的A=停机/B=影响部分/C=小故障/D=正常不是同一编码语义** | `Fpages/Home/BlackboardPending/ReportDetail/ReportDetail.js:24-30`；`Fpages/Dispatch/DispatchScoreBrowse/DispatchScoreBrowse.js:119-125`；E39另列故障级别，禁止共用formatter |
| E77 客户/公司资质附件Name | 用户：营业执照、医疗机构执业许可证、辐射安全许可证、其它；公司：营业执照、备案凭证、经营许可证、辐射安全许可证、其它 | `Fpages/Other/customer-page.js:13`；文件类别不从扩展名推导 |
| E78 工作定位校验码 | 0坐标在医院±0.05经纬度严格开区间内；1双方有效但超阈值；2定位无效/缺失而医院有效；3医院坐标无效而定位有效；4双方无效。不是米制距离；两坐标非零才有效 | `BServices/HomeDashboard/HomeDashboardDispatchWorkflowActionService.cs:960-981`；不把1写成定位失败，不自行换成米数 |
| E79 日历时段/天数/isLocal | AM上午、PM下午；全天由Dates=1/1.0/1.00判定，半天0.5/.5/0.50/0.500；不是AMorPM=All。isLocal仅输入Y（大小写不敏感）保存Y，其余空。字面出差按14点分AM/PM，其余含四类具体出差按12点 | `BControllers/QuickApplyController.cs:1421-1451`；不要从设计时间轴强行生成All持久值 |
| E80 点检跟踪类型 | 已随维修进行或有派工日期：进行中、路途中、到达确认、技术关闭、其它；未派工：不派工、变更点检时间、已随维修进行、其它。技术跟踪已完成/观察中/未解决提交已/中/未 | `BServices/HomeDashboard/HomeDashboardMaintainDetailService.cs:45-47`；`Fpages/Home/BlackboardPending/Detail/Detail.js:199-200,257-274`；不是全部点检的强制依序流转 |

| E81 合同付款申请 | Area北京/上海；PaymentType银行转账、银行汇款、现金、其它；PurchaseType购设备、购配件、购服务、其它。金额仅拒绝0，允许负值是现有代码事实。仅购入类且已填审核结果串恰好YY才可申请，3个同意YYY并不通过该判定 | `BServices/FinanceManagement/FinanceContractService.Actions.cs:91-117`；`BServices/FinanceManagement/FinanceContractService.Detail.cs:26-28`；不把门槛自行改为金额正数或任意审核全同意 |
| E82 开票申请票种/内容/存储码 | 界面增值税普票(纸)、增值税专票(纸)、电子发票；内容技术服务费/商品销售；开票单位固定北京天勤安捷、北京瑞祥科服、北京富瑞特斯、上海天勤安捷、上海先祺工贸、CMC。普票(纸)存6%，专票(纸)存13%；电子发票因旧存储规则未确认当前拒绝提交。该票种不是E67个人电子发票类型01等 | `BServices/FinanceManagement/ChargesBrowseService.Receipt.cs:11-14,94-101`；纸票类别与税率映射是旧契约，不按行业常识重新分配 |

## 2. 动态字典登记（Q01–Q18）

这些候选**本次未从数据库取值**。写明查询对象与字段足以知道数据来源，不用合成样本的名称填充正式字典。

| 编号 | 字典 | 当前来源/级联与空值 |
| --- | --- | --- |
| Q01 | 行政省市县+geo | ok_geo：deep='0'顶层，pid=@Parent子级，id/name/geo；客户新建编号只允许真实存在6位区县id。`BServices/LegacyCustomer/LegacyCustomerService.Read.cs:60-62` |
| Q02 | 业务区域 | AreaIndexTable.Area/AreaName/IndexNo；按Region LIKE映射，内蒙古按City；结果取LastOrDefault。两列名分别被不同模块使用，不宣称数据库结构统一。`BServices/LegacyCustomer/LegacyCustomerService.Read.cs:64-66`；`BServices/LegacyDirectory/LegacyDirectoryService.cs:143,151` |
| Q03 | 员工 | HRPersonalInfoTable login/name/department/Authority/myarea/post/在职状态；常见候选排离职退休且部门有正式员工，通讯录另排离职/挂。`BServices/LegacyCustomer/LegacyCustomerService.Read.cs:68-73`；`BControllers/QuickApplyController.cs:1882-1890` |
| Q04 | BU/设备型号 | ApparatusTable BU/BUID/Model/ApparatusTable_id；按BU精确过滤Model关键词；安装设备实际Producer/ApparatusModel来自customerappqry。`BServices/LegacyDevice/LegacyDeviceService.cs:111,121-132` |
| Q05 | 客户地理筛选 | CustomerTable Region/City/District，用户只AccountIF IS NULL；用户列表另含空串，公司Y。`BServices/LegacyDirectory/LegacyDirectoryService.cs:147-154` |
| Q06 | 产品查询/编辑层级 | 查询ProductTable.Category/Classify/Sort/Producer；编辑ProductCategoryTable.Category/Classify/Sort；Category→Classify→Sort，不能合并不同字典根。`BServices/LegacyDirectory/LegacyDirectoryService.cs:127-134` |
| Q07 | 库房 | 入出库StorehouseTable Code/Name；实际下拉Label=Name(Code)，值Code。物流销账反而固定13项，见下文；不把两组自动等同。`BServices/PartManagement/PartStockOptionsService.cs:60` |
| Q08 | 库存联动条件 | PartsStockTable SystemName/SystemUnit/StoreHouse/address/Owner/Status/Abstract distinct；按现有筛选联动；WK不缩小条件候选；空值、超长历史文案不擅自归一。`BServices/PartManagement/CanonPartsBrowseService.cs:134-146,292-310` |
| Q09 | 部品型号 | PartsModelTMSCLastTable ID/PartsName/PartsNo/SystemName/SystemUnit/Modality；名称/零件号前缀匹配，不是%包含。`BServices/PartManagement/PartStockOptionsService.cs:8-19` |
| Q10 | CANON目录 | PriceTableView 的Partgrp/PARTCODE/BU/PartsName/PartsNo_TMSC/SupplyStatus/RepairStatus/RMBPrice/RMBRepair/SystemName/SystemUnit；金额nullable。`BServices/PartManagement/CanonPartsBrowseService.cs:8-85`；不是动态制造商全表 |
| Q11 | 故障大小类/标准工时 | 故障分类及标准工时表：机型精确匹配，查不到大/小类则BU回退；标准维修时间按大类+机型+小类。`BServices/HomeDashboard/HomeDashboardOnlineSupportDetailService.Sql.cs:9-13` |
| Q12 | 数坤厂家类型/状态/人员/区域 | ShuKunSWOView distinct Area/TQArea/Region/City/Type/Status/Dispose/Creator/Worker；选项带All，有联动；Type不是ShuKunFunctionsTable.TYPE。`BServices/Dispatch/DispatchShuKunService.cs:112-130,1155-1169` |
| Q13 | 数坤功能模块 | ShuKunFunctionsTable CODE/NAME，TYPE LIKE %合营%或%自营%，Configuration逗号码去重；未知历史码按原文显示未知模块。`BServices/LegacyDevice/LegacyDeviceQueries.cs:40-60` |
| Q14 | 价格表 | UI_PriceTable/UIPrice2024s；PhilipsCSAProgramTable/PhilipsStrategicPartsoptionTable；SIMENSHetongJG/SIMENSRengongJG。取各表BU/机型/服务类别，价格是数据不是枚举。`BControllers/CRMController.UIPrice.cs:15-16`；`BControllers/CRMController.PhilipsPrice.cs:17-18`；`BControllers/CRMController.SimensPrice.cs:16-17` |
| Q15 | 合同/财务项目 | 合同Class/Company/Producer/人员候选由视图和HR读取；项目返回Id/Code/Name，保存Code和Name并区分原Code。`BControllers/Contracts/HomeDashboardContracts.cs:256-269`；`BControllers/Contracts/ReviewConfirmationContracts.cs:574-581` |
| Q16 | 技术资料筛选 | FSMCT_Table Model/category；Mx16ErrorListTable Severity/Catalog；MX16_FRU_EOL_Appendix Action；MX16_FRU_LIST PhysicalViewMainBlock/ICGLHG/BUApprovalRequired；AccessCT_FRU_List_v08 SubBlock；HOLOGICErrorTable分类。`BServices/Document/FsmBrowseService.cs:21`；`BServices/Document/Mx16BrowseService.cs:21-23`；`BServices/Document/AccessCTBrowseService.cs:21-22`；`BServices/Document/HologicErrorBrowseService.cs:20` |
| Q17 | 采购类型/方式 | PurchaseApply查询类型与方式来自对应表/视图distinct；未取值，不用办公物料/采购合同等行业常识补枚举。`BControllers/Contracts/FinanceManagementContracts.cs:662-669`；`BServices/FinanceManagement/PurchaseBrowseService.cs` |
| Q18 | 节假日/年度 | HolidaysTable annual/holidays/adjusted/changed为历史文本日期集合；休假/换休年度选项硬编码2026-2035，不是现存数据范围。`BServices/HumanResources/SwapLeaveBrowseService.cs:24-25,178-185`；`BServices/HumanResources/LeaveApplyBrowseService.cs:31-32` |

### 2.1 物流销账固定库房（不替代Q07）

`BServices/PartManagement/PartsDeliverWriteService.cs:23-29` 的完整Code→Label：BJNLS→北京牛栏山库房；BJCD→成都办公室；SHXH→上海办公室；BJGZ→广州办公室；BJSY→沈阳办公室；BJXA→西安办公室；SHWH→武汉办公室；BJXJ→新疆办公室；BJDX→北京大兴；BJSGZ→北京石各庄；BJYL→北京雨霖大厦1；BJYL2→北京雨霖大厦2；SHHO→上海办公室。两个上海显示标签不代表Code可合并。

### 2.2 审批候选专册（跨实体不合并）

- 部品：第一/第二/第三/第四审核人；节点未审批→审批中→已审核；结果同意/不同意；主单审批状态可能第一/第二/第三审核人审批合格、审批合格、审批不同意。新建当前生成第一/第二，非TQW且合同白金保/标准保/金牌保/全保时生成第四；**不自动补第三**，只有下一级确有登录名才推进，缺失则终结。`BServices/ApplicationAcceptance/PartsApplyService.cs:129,258-274`；`BServices/ReviewConfirmation/ReviewConfirmationAuditService.cs:2949-3002,4894-4913`。
- 合同：第一/第二/第三审核人；节点审批中→**已审批**（不同于部品已审核）；结果同意/不同意；主单Move终审审批同意/审批不同意。`BServices/ReviewConfirmation/ReviewConfirmationAuditService.cs:286-392,4945-4989`。
- 采购：审核结果同意/不同意；节点AuditStatus已审批；主单ApplyStatus=审核完成：同意/审核完成：不同意，不复用合同Move。`:692-751`。
- 付款：AdultResult同意/不同意；当前审核人/总经理规则，写AdultWorker/AdultDate/AdultAdvice；不造第二级。`:549-555`。
- 休假：前端同意/不同意转Y/N；AuditTable的source=leaveApply与sequence按实际路由，终审主表审批同意/审批不同意，终审同意写工作日历。`:1124-1195`。
- 计划审核：AuditResult、CompanyOpinion、PlanStatus分别提交，不能将“同意”替代计划进行中/未来/结束/取消。`:3018-3078`。
- 发票：decision=Y同意/N不同意；作废/重开zf/ck；税率6%/13%。`BServices/FinanceManagement/ReceiptDetailService.Actions.cs:61-85,115-154`。

## 3. 只画源码确有动作的转移

### 3.1 数坤两轴

| 动作 | 前态/条件 | 写后事实 | 不发生的变化 | 证据 |
| --- | --- | --- | --- | --- |
| 新建/修改基础 | Swo/客户/基础字段校验与查重；Status是表单值 | 保存基础字段与业务创建信息/服务器审计 | 不可推断必经Delay/Cancel | `BServices/Dispatch/DispatchShuKunService.cs:507-559` |
| 接单 | 工单存在；工程师非空且查到员工 | Dispose=Accept；TQWorker工程师；RefuseType/Detail=NULL；通知入队/系统日志 | 不改Status/Memo | 同`:641-710`；旧`Mtools/HandlerR.ashx:659-705`相同互斥写法 |
| 拒绝 | 工单存在；原因与详细原因非空 | Dispose=Refuse；TQWorker=NULL；拒绝原因保存 | 不是Cancel；不改Status/Memo | 同 |
| 正式派工 | Dispose=Accept，且经理或预派本人，工程师/日期/工时必填；锁内复读；已关联完整派工直接返回已派工 | 创建关联CC/Service/STD并生成TQS号，Dispose=RefNo；正式执行人与场地/预派分离 | 不把Worker/TQWorker覆盖成正式人；不因Status=Delay自动禁止（源码未写此条件） | 同`:722-804`；旧`Mtools/HandlerR.ashx:761-780` |

```mermaid
stateDiagram-v2
    state "处理结果 Dispose（不是Status）" as Dispose {
        state "既有处理结果" as Existing
        state "Accept 接单" as Accepted
        state "Refuse 拒绝" as Refused
        state "RefNo 已派工" as Dispatched
        Existing --> Accepted: 接单且员工存在
        Existing --> Refused: 原因和详细原因非空
        Accepted --> Dispatched: 经理或预派本人，锁内确认未派工
    }
```

图中的Existing是操作可适用既有记录的集合，不是一个数据库码；源码接拒单不限制原Dispose，因此**不得据图声称派工后绝对不可再接拒**。Status只列Normal/Delay/Cancel，不画缺乏操作约束的完整生命周期。

### 3.2 工程师流程：独立事实而非流水线状态

| 动作 | 实际条件/写后事实 | 证据 |
| --- | --- | --- |
| 到达确认 | 写STD到达时间和定位，写上午日历；勾选联动且没有工时记录时插入首条开始 | `BServices/HomeDashboard/HomeDashboardDispatchWorkflowActionService.cs:39-99` |
| 工作开始 | 当天无未结束行则新增，否则更新；STD无到达时间则补到达；安装号含N时当日内容必填 | 同`:102-188` |
| 工作结束 | 更新最后一条工时，无行提示先开始；号含N写工作内容；**仅TQW**同时技术完成/强制关闭（库房原因） | 同`:190-241` |
| 技术关闭 | 已/未/中、联系人/电话/职务必填；上次SolvedDate距今>=24小时拒绝；更新Solved与Observe及时间；按Service记录存在选择维修/非维修FinishDate | `BServices/HomeDashboard/HomeDashboardDispatchWorkflowActionService.Legacy.cs:69-104,134-161` |
| 安装/验收关联 | 含N已完成写InstallationTable/SaledApparatusTable.ToDate；未完成写延迟史；只有同时含N且Y才写验收跟踪。前端要求验收与后端跟踪AND条件不同，不擅自放宽 | 同`:107-127,140-159` |
| 费用提交 | 本人未关闭派工、无未使用确认部品；无收费时非Contract需理由；收费需责任人/财务项目，部件费按售件；JDEImport与收费单是独立事实 | 同`:209-260` |
| 派工关闭 | 有STD记录且未关则DsipatchStatus=1/CloseDate=Now；已关幂等；TQV且仅一条未关闭计划时连带计划status结束/CloseDate | 主Service`:683-753` |

不能凭12块操作清单要求“报告上传一定在技术关闭前”或编“待审核→待配件→校准→验收”工单状态。没有这样的统一字段/强制串联证据。

### 3.3 拜访计划与F/P

- 计划详情Result必须结果/策略至少一项且合法PlanStatus；已有RefNo禁止取消；已有CloseDate读锁时状态结束。电话执行与派工分支只在RefNo空时；refno分支未审核通常禁止，但dispatch来源上海例外。`BServices/HomeDashboard/HomeDashboardVisitPlanRepository.Policy.cs:35-50,79-85`。
- `F/P`可编辑状态进行中/完成/延迟/取消，延迟或取消必选E36，保存没有严格前态邻接表。因此**只列状态+条件，不画推进状态机**。`BServices/CRM/FunnelDetailService.cs:95-127`。

### 3.4 部品数量与状态动作

| 动作 | 允许条件 | 写后数量/状态 | 证据 |
| --- | --- | --- | --- |
| 入库New | 型号存在、类别/摘要/状态/归属/CMC合法、数量>=1；CG只1件且SN/CAPTCHA至少一个 | 新库存now_stock=quantity；流水io=0/action入库 | `BServices/PartManagement/PartStockWriteService.cs:70-85,120-125` |
| 入库Old | 旧库存存在且now_stock/last_stock均不>0；CG要求确认now_stock=0；标识变更查重 | now_stock=ISNULL(now_stock,0)+quantity；保留已有PartsName/No | 同`:95-117` |
| 出库 | 权限GM/PD，库存够，申请/明细真实归属；借出返修需审批合格 | now_stock-=quantity；last_stock=本次数量（不是+=）；Abstract=type；写主/明细/流水 | 同`:168-207`；旧PC`HHandlerPart.ashx:705-747`同覆盖契约 |
| 物流接收 | 明细与主单/工单/库存全匹配，未销账，Version一致；异常需说明 | 记返回物流接收状态/备注/人/日期；不直接数量回库 | `BServices/PartManagement/PartsDeliverWriteService.Actions.cs:88-117` |
| 销账续借 | 未销账、Version一致、正数量、合法摘要/状态/库房/棚架 | 只改库存Abstract/memos；仍给整条交付明细写消账日期，不自动留可再办余量 | 同`:127-165` |
| 销账DOA/良返/原返/移库 | 同上且库存now/last非NULL且last足量 | last-=quantity、now+=quantity、地点/状态更新；写整明细消账日期 | 同`:140-164` |
| 销账售返/售未/归还 | 同上且last足量 | last-=quantity，now不加，hso清NULL；写整明细消账日期 | 同 |
| 维修过程 | 新增或本人旧过程；Result仅维修中/修复/未修复；富文本非空 | 保存过程，主表Status=Result；不改part_result/worker/endDate | `BServices/PartManagement/PartsRepairService.cs:149-181` |
| DOA初存 | 唯一匹配实际DOA出库源且同delivery；无多报告；首块fault先保存 | 从源行填只读基础，写当前块及服务端确认日期；其它四块/附件之后可独立保存 | `BServices/PartManagement/PartsDoaService.cs:85-93,95-151,153-157` |

### 3.5 审批

```mermaid
flowchart TD
  A[当前部品节点 审批中] -->|审核同意| B[当前节点 已审核]
  A -->|审核不同意| X[主单 审批不同意]
  B --> C{下一级存在且有审核登录名}
  C -->|是| D[下一节点 审批中\n主单 当前级审批合格]
  C -->|否| E[主单 审批合格]
```

证据 `BServices/ReviewConfirmation/ReviewConfirmationAuditService.cs:2895-3015,4863-4913`；旧移动 `Mtools/HandlerU.ashx:1348-1438`同一分支语义。不是强制四级；当前建单没有第三审核人的事实与推进查“下一级”必须保留，不自动跨级补人。审核人姓名/登录不落入本包，以匿名岗位说明；实际配置需查库确认，不写真实人名。

合同类似但最多查第三，终审主Move审批同意；采购无该多级循环，保存当前节点后直接写审核完成：同意/不同意；付款只AdultResult；休假终审同意才写日历。不得拿图泛化全部审批。

### 3.6 休假与电子发票

| 实体 | 动作/条件 | 结果 | 证据 |
| --- | --- | --- | --- |
| 休假新申请 | 合法假种/天数/日期，初始applyStatus normal | 建申请及审批链；审核中，不提前写已休假 | `BServices/HumanResources/LeaveApplyBrowseService.cs:308-371` |
| 休假审核 | 同意/不同意→Y/N；完成最后有效节点 | 主auditStatus审批同意/审批不同意；同意写日历 | `BServices/ReviewConfirmation/ReviewConfirmationAuditService.cs:1124-1195` |
| 休假展示 | end优先提前结束、cancel优先取消；否则审批同意且now<start待休假、start<=now<=end休假中、过期已休假；不同意审批未通过；其余end过期未审批否则审批中 | 展示随时钟变化，不是每一态有写接口 | `BServices/HumanResources/LeaveApplyBrowseService.cs:985-1035` |
| 休假修改/提前结束 | 休假中只改状态/天数/原因；已休假/审批未通过/未审批不许改；半天结束需减0.5且原日历联动 | 仅记实际写入，不新增“自动销假”节点 | 同`:419-469,1038-1054` |
| 电子发票取消报销 | StatusOld=BX且新Status=select | R_Status=NULL，并清R_ID/XC_ID/R_Class/R_Remarks | `BServices/FinanceManagement/EInvoiceBrowseService.cs:235-240`；旧移动`Mtools/tqaj.ashx:823-903`保存select=NULL |
| 财务发票开票 | 审批Y、合法税率/号码/金额/日期；首次和编辑分支不同 | 首次记开票人/日期/来源fapiao=1；编辑只改号码金额税率 | `BServices/FinanceManagement/ReceiptDetailService.Actions.cs:71-84`；PC handler`HHandlerF.ashx:799-835` |

## 4. DOA完整字段区块（逐键保留，不编流程）

来源 `BServices/PartManagement/PartsDoaService.cs:14-39`，列名即提交Values键。只读基础不得由客户端更改，确认日期服务端GETDATE。

- fault：编号(只读20)、受付号(只读30)、使用医院(只读50)、部品零件号(只读50)、部品名称(只读50)、部品数量(只读number8)、RefNo(只读20)、零件领用申请单号(只读20)、中文故障描述(textarea20000)、英文故障描述(textarea20000)、英文故障描述确认人(只读20)、英文故障描述确认日期(只读date10)。
- test：由CMC承担的5w以上部品北京工程师测试鉴定结果(textarea20000)、鉴定结果确认人(text20)、鉴定结果确认日期(只读date10)。金额5w只在原列名与标签，不证明服务端做五万阈值校验。
- reason：现象发生原因由相关部门专家或厂家填写(select80，E60)、改进措施及防止再发生(textarea200)、现象发生原因确认人(text20)、现象发生原因确认日期(只读date10)。
- arrival：DOA部品到货日期(date10)、propertyNO(text50)、DOA部品原到货refNO(text50)、invoiceNO(text50)、部品确认人(text50)、部品确认日期(只读date10)。
- replacement：此DOA部品属佳能免费更换或者CMC承担(text50)、是否已向佳能申请免费更换(text20)、向佳能申请免费更换部品的refNO(text50)、向佳能申请免费更换部品的propertyNO(text50)、情报确认人(text50)、情报确认日期(只读date10)。这几项是自由文本，不编Y/N候选。

## 5. 禁止补全的字典与未核验边界

真实设备型号、CT厂家全码、故障大小类、产品Category/Classify/Sort真实层级、数坤功能CODE/NAME、SupplyStatus/RepairStatus、各厂家保修/订单状态、合同完整Type/Class、采购类型方式、客户授权与BU完整名录均需动态数据；本次没有在线查询。不给出仿真的Canon机型、校准等级、备件行业分类或官方中文释义。样本中的示例甲乙丙只占排版内容，不加入E/Q枚举。
