# 待移植业务逻辑图集

生成日期：2026-09-07。共 25 张 Archify 工作流图，登记 87 个旧业务 HTML 文件。

[打开交互图集](./index.html)

## 范围与口径

- 基准：待移植/TQM 与 待移植/tools；绘制日期：2026-09-07。按当前旧页面和有效处理方法归纳，审查报告只作为可追溯的辅助证据。
- 箭头表示标注的导航、数据关联、条件流转或副作用。章节中的跨模块链接表示关联业务，不意味着每条业务单都必须经过全部章节。
- 覆盖旧业务HTML页面清单；第三方库、模板、图标伪HTML、SDK演示不属于旧业务。被引用却未提供的页面、打印目标和外部帮助类明确列为待确认。
- 没有连接生产数据库，也未执行真实审批、财务、库存或通知写入。视图定义、触发器、默认值、唯一键、文件部署、消息发送消费者仍需运行环境复核。
- 保留旧系统自身的占位、权限分散和审批跳号等事实；图不是一份新业务设计，也不能用作“迁移已还原”的证明。

## 链路与页面

### 旧 TQM 业务总览

[流程图](diagrams/00-overview.html) | [图规格](specs/00-overview.pages.workflow.json)

| 业务节点 | 当前显示页面 | 保存后显示位置 | 说明 |
| --- | --- | --- | --- |
| 客户与设备 | `crm/CRMBrowse.html`<br>`crm/CRMDetail.html` | 见当前节点或链路分支 | CRM、联系人、目标 |
| 业务发起 | `apply/DispatchApply.html`<br>`apply/NoServiceApply.html`<br>`apply/VisitPlanApply.html` | 见当前节点或链路分支 | 维修、非维修、计划 |
| 审批与安排 | `audit/BUManagerDispatch.html`<br>`audit/NoServicetobeAudit.html`<br>`audit/VisitPlantobeAudit.html` | 见当前节点或链路分支 | 按业务分支校验权限 |
| 正式任务 | 无独立页面 | `dispatch/DispatchBrowse.html`<br>`home/RealtimeEngneer.html` | 正式任务是后台数据，结果进入派工和实时出差列表 |
| 执行与结算 | `dispatch/DispatchDetail.html`<br>`finance/ChargesDetail.html` | 见当前节点或链路分支 | 报告、部品、费用 |
| 业务追踪 | `finance/ContractBrowse.html`<br>`finance/ReceiptBrowse.html`<br>`document/ReportBrowse.html` | 见当前节点或链路分支 | 台账、资料、履历 |

- 本图表达核心业务关联，不代表每条业务都必须先建计划或合同。维修受付、非维修、点检安排、CRM计划、数坤派单各有发起路径，最终部分汇入正式派工。
- 旧首页除核心业务外，还独立提供公告、通讯录、工作日历、位置、办事处、人事、报价和技术资料入口。模块目录页与首页真实点击事件并非完全相同。
- 审核包含维修安排、非维修、计划、部品、合同、采购、付款、休假以及收费和无收费确认；它们使用不同的资格、范围、状态和写入规则，不能用一个通用审核状态替代。
- Part/Documentation 模块索引的部分卡片没有有效点击处理；实际可用部品流转、维修和资料入口来自主首页。CompanyBrowse.html 等被引用但未提供的页面仅列入缺失目标，不补画猜测的流程。

关联键：`SApparatusID：设备`、`RefNo：业务派工`、`ID：各表独立主键`

证据：`待移植/TQM/index.html:1204`、`docs/archive/reviews/小程序与旧系统逐页业务差异审查-2026-09-06.md:819`

### 维修受付与正式派工

[流程图](diagrams/01-service.html) | [图规格](specs/01-service.pages.workflow.json)

| 业务节点 | 当前显示页面 | 保存后显示位置 | 说明 |
| --- | --- | --- | --- |
| 维修受付申请 | `apply/DispatchApply.html` | `audit/OnlineSupport.html` | 提交后显示在待在线受付 |
| 在线支持处理 | `dispatch/OnlineSupportDetail.html` | `audit/BUManagerDispatch.html` | 由待在线或在线查询点进详情 |
| 经理分配工程师 | `audit/BUManagerDispatch.html` | `home/RealtimeEngneer.html`<br>`dispatch/DispatchBrowse.html` | 本页派工操作区；延迟/不派工不进入正式任务 |
| 正式派工记录 | 无独立页面 | `home/RealtimeEngneer.html`<br>`dispatch/DispatchBrowse.html` | 多表后台写入，无独立保存结果页 |
| 工程师执行 | `dispatch/DispatchDetail.html` | `dispatch/DispatchBrowse.html` | 从未到达、未完成和派工查询打开 |
| 派工通知 | 无独立页面 | 见当前节点或链路分支 | 通知队列，无独立旧业务页面；实际消息接收端在仓库外 |
| 在线处理结果 | `dispatch/OnlineSupportDetail.html` | `dispatch/OnlineSupportBrowse.html` | 在线处理结果保留于原详情和查询 |

- 维修申请先选客户与使用中的设备，再填写来源、联系人、职务、故障与备注。厂家派单或 PHILIPS 分支带 SWO 和派单日期；残件分支选择旧故障母号并检查重复。
- 申请保存 CallCenterReceiptTable，并创建 OnlineSupport_ServiceTable 的 CCNo 关联；这一申请步骤旧代码本身不发送经理通知。在线详情补齐处理结果、分类、母号和附件后，才按处理结果通知后续负责人。
- 经理派工列表接收提交区域处理、800派工、购买部品、用户要求点检等处理结果。M 或 TP 可派工；工程师未关闭派工超过10单的规则需检查。延迟或不派工仅更新在线记录及履历，不创建正式任务。
- 正常派工同时写区域派工履历、在线支持、ServiceTable、STD_Table，设置工程师、日期、工时建议与财务项目。工程师、业务员、设备区域相关人员和客户的通知属于派工副作用。

关联键：`CCNo：受付关联`、`OriRefNo：旧故障母号`、`RefNo：正式派工`

证据：`待移植/tools/HandlerU.ashx:1878`、`待移植/tools/HandlerU.ashx:1049`、`待移植/TQM/audit/BUManagerDispatch.html:643`

### 非维修申请与审核

[流程图](diagrams/02-nonservice.html) | [图规格](specs/02-nonservice.pages.workflow.json)

| 业务节点 | 当前显示页面 | 保存后显示位置 | 说明 |
| --- | --- | --- | --- |
| 选择服务类型 | `apply/NoServiceApply.html` | 见当前节点或链路分支 | 协同、培训、库房等 |
| 补齐对象和内容 | `apply/NoServiceApply.html` | `audit/NoServicetobeAudit.html` | 同页按类型切换字段 |
| 经理审核 | `audit/NoServicetobeAudit.html` | `audit/NoServicetobeAudit.html` | 列表内详情及审核弹窗 |
| 生成非维修派工 | 无独立页面 | `home/RealtimeEngneer.html`<br>`dispatch/DispatchBrowse.html` | NonService 与 STD |
| 执行非维修任务 | `dispatch/DispatchDetail.html` | 见当前节点或链路分支 | 旅途、工时、业务完成 |
| 申请人收到结果 | `apply/NoServiceApply.html`<br>`audit/NoServicetobeAudit.html` | 见当前节点或链路分支 | 通知不是独立详情页 |
| 审核不通过 | `audit/NoServicetobeAudit.html` | `audit/NoServicetobeAudit.html` | 不同意保留审核结果，不生成STD |

- 五类入口为协同工作、培训学习、库房、第三方、非特定出差。非特定出差还区分 TM 特定客户设备、TC 特定客户未知设备、FT 非特定客户；第三方客户筛 AccountIF=Y。
- 协同工作按设备选择已有派工母号，新增 /两位序号；TQW、TQR 等类型采用各自编号契约。第三方分支区域取客户区域，不能统一用申请人部门覆盖。
- 申请检查本人 DsipatchStatus=0 未关闭数量，超过10单禁提交。申请只写 NonServiceTable 并通知区域经理，尚不创建 STD_Table。
- 审核写经理意见、日期、审核人与备注；同意后生成正式 STD 派工，拒绝不生成，两种结果都通知申请人。旧列表范围与动作资格分开，旧动作允许本人或 M；不能因看得到记录就认为有经理审核资格。
- 培训目的地在旧页面隐藏的 TM/FT 取值中有疑点；这是旧代码待确认事项，不在图中替旧系统补造新的数据契约。

关联键：`NonServiceTable.RefNo`、`STD_Table.RefNo`、`STD_Table.SystemStatus`

证据：`待移植/tools/HandlerU.ashx:4467`、`待移植/TQM/audit/NoServicetobeAudit.html`

### 小黑板与点检安排

[流程图](diagrams/03-maintain.html) | [图规格](specs/03-maintain.pages.workflow.json)

| 业务节点 | 当前显示页面 | 保存后显示位置 | 说明 |
| --- | --- | --- | --- |
| 待安排或点检查询 | `home/BlackBoardBrowse.html`<br>`dispatch/BlackBoardBrowse.html`<br>`dispatch/MaintainBrowse.html` | 见当前节点或链路分支 | 日期、区域、设备 |
| 按事项分流 | `home/BlackBoardBrowse.html`<br>`dispatch/BlackBoardBrowse.html` | 见当前节点或链路分支 | 按RefNo类型跳详情或原页弹窗 |
| 点检详情与资格 | `dispatch/MaintainDetail.html` | 见当前节点或链路分支 | 历史、计划、标准工时 |
| 安排工程师 | `dispatch/MaintainDetail.html` | `dispatch/DispatchBrowse.html` | 同详情内安排工程师 |
| 派工执行与报告 | `dispatch/DispatchDetail.html` | 见当前节点或链路分支 | 接入正式任务 |
| 点检履历更新 | `dispatch/MaintainBrowse.html`<br>`dispatch/MaintainDetail.html` | 见当前节点或链路分支 | 历史与报告内容分别展示 |

- 首页小黑板与 dispatch 小黑板不是同一范围：所在区域、负责区域、人员及日期分支必须按各自入口保留；统计查询也不一定与列表过滤完全相同。
- 按 RefNo 类型路由。TQD 进入 MaintainDetail；其他安排打开相应计划详情或操作内容。点检查询是历史与条件检索入口，不等于仅列未安排事项。
- 详情读取设备、周期、点检类型、历史派工、计划、报告及标准工时，按角色和派工状态决定操作。派工提交带工程师、日期、工时、财务项目与备注。
- 点检详情可联查计划与报告，并进入正式派工执行链。共享报告要以原 RefNo 读取内容与附件；不能把不同页面自己的 ID 当作报告键。

关联键：`RefNo：TQD 等事项类型`、`SApparatusID：设备履历`、`派工时间 NULL：待安排`

证据：`待移植/TQM/home/BlackBoardBrowse.html:639`、`待移植/TQM/dispatch/MaintainDetail.html:659`

### CRM 客户设备与资源维护

[流程图](diagrams/04-crm.html) | [图规格](specs/04-crm.pages.workflow.json)

| 业务节点 | 当前显示页面 | 保存后显示位置 | 说明 |
| --- | --- | --- | --- |
| 查找客户设备 | `crm/CRMBrowse.html` | `crm/CRMDetail.html` | 区域、负责人、关键词 |
| 设备与同院资源 | `crm/CRMDetail.html` | 见当前节点或链路分支 | 详情页签及资源弹窗 |
| 编辑资源或目标 | `crm/CRMDetail.html` | 见当前节点或链路分支 | 医院、人员、采购、科室、目标分别编辑 |
| 保存对应业务表 | 无独立页面 | `crm/CRMDetail.html` | 设备、资源、目标记录 |
| 写客户变更履历 | 无独立页面 | `crm/CRMDetail.html` | 客户变更履历在详情读取 |
| 计划和商机跟进 | `crm/CRMDetail.html`<br>`apply/VisitPlanApply.html` | `crm/VisitPlanBrowse.html` | 电话/碰单为CRM弹窗；新计划跳申请页 |

- CRM 以设备为主要入口，设备号前八位用于若干同院关联。医院、第三方、人员、科室、采购和设备分别是不同对象，不能用一个设备更新接口覆盖全部内容。
- 总目标与阶段目标有独立历史表，未完成目标按 CompleteDate IS NULL 查询；计划申请取对应设备最新目标。目标变更、完成与取消影响后续目标和计划展示。
- 设备详情可从曝光记录、厂家安装及有效合同补齐部分空值；旧代码中也存在别名不一致的分支，不能把所有显示空值均认作有效业务设计。
- 电话记录和碰单写 CustomerVisitTable，PlanStatus=结束，RefNo 为类别文字，不是全库唯一号。新增阶段目标时写 TargetPeriodicalTable，并记客户更新履历。
- 人员的 H4A/H5A/H20A 是旧 SELECT 显示别名，物理列为 H4/H5/H20。页面到保存的映射需要保留；资源更新日志与原录入信息也属于业务追溯内容。

关联键：`SApparatusID：设备`、`设备号前8位：部分同院关联`、`CustomerVisitTable.ID：唯一计划记录`

证据：`待移植/TQM/crm/CRMDetail.html`、`待移植/tools/HandlerT.ashx`

### 计划申请、审批与业务跟进

[流程图](diagrams/05-plan.html) | [图规格](specs/05-plan.pages.workflow.json)

| 业务节点 | 当前显示页面 | 保存后显示位置 | 说明 |
| --- | --- | --- | --- |
| 创建设备计划 | `apply/VisitPlanApply.html` | 见当前节点或链路分支 | 目标、计划日、阻碍、措施 |
| 唯一性检查 | `apply/VisitPlanApply.html` | `audit/VisitPlantobeAudit.html` | 校验结果显示在当前申请页 |
| 经理审批 | `audit/VisitPlantobeAudit.html` | `crm/VisitPlanBrowse.html` | 同页详情与公司意见 |
| 计划详情跟进 | `crm/VisitPlanDetail.html`<br>`dispatch/VisitPlanDetail.html` | 见当前节点或链路分支 | 两个实际旧页面，不能丢来源差异 |
| 派工或客户记录 | 无独立页面 | `dispatch/DispatchBrowse.html`<br>`crm/CRMDetail.html` | 派工写STD；电话/小结等保留计划记录 |
| 计划结束与履历 | `crm/VisitPlanBrowse.html`<br>`crm/CRMDetail.html`<br>`crm/VisitPlanDetail.html` | `dispatch/DispatchDetail.html` | 列表/CRM履历以计划ID打开；正式RefNo再查派工 |

- 计划读取 TargetGeneralTable 和 TargetPeriodicalTable 最新目标。显示“现状执行 / 未来执行”对应数据库“进行中 / 未来”；状态文案不是可任意替换的数据值。
- 同日查重按录入人姓名、设备、计划日；进行中检查按本人和精确进行中状态。保存 CustomerVisitTable、阶段目标与 SaledApparatusMessageUpdateTable；旧最终保存中的部分查重代码已注释，不把前端检查描述为数据库唯一约束。
- 待审需要 CloseDate、AuditDate、RefNo 未填写，排除结束/取消。GM、M/AS及普通录入人列表范围不同；经理动作资格单独判断。审核后写意见/审核人/时间并通知申请人。
- dispatch 与 crm 两个 VisitPlanDetail 的派工副作用并不相同：dispatch 来源公司意见会写“同意”并通知经理；CRM 来源含财务项目选择。图中保留来源差别，不假定共享页面自动等价。
- 详情还可写小结、目标与 F/P，创建正式派工后接入 STD 执行链。电话/碰单等重复 RefNo 必须用计划 ID 区分；同院历史的计划ID与设备ID要共同保持原记录上下文。

关联键：`CustomerVisitTable.ID`、`PlanStatus：进行中/未来/结束/取消`、`RefNo 与 SApparatusID`

证据：`待移植/tools/HandlerT.ashx:1795`、`待移植/tools/HandlerU.ashx:1250`、`待移植/TQM/dispatch/VisitPlanDetail.html`

### Funnel 商机与计划闭环

[流程图](diagrams/06-funnel.html) | [图规格](specs/06-funnel.pages.workflow.json)

| 业务节点 | 当前显示页面 | 保存后显示位置 | 说明 |
| --- | --- | --- | --- |
| 计划详情新增 F/P | `crm/VisitPlanDetail.html`<br>`dispatch/VisitPlanDetail.html` | 见当前节点或链路分支 | 原计划详情内F/P新增 |
| Funnel 查询 | `crm/FunnelBrowse.html` | 见当前节点或链路分支 | 目标月、状态、设备、业务员 |
| 编辑资格与必填 | `crm/FunnelDetail.html` | 见当前节点或链路分支 | 录入人或 M/AS |
| 保存商机状态 | 无独立页面 | `crm/FunnelDetail.html`<br>`crm/FunnelBrowse.html` | 概率、金额、方案、合同 |
| 登记客户更新日志 | 无独立页面 | `crm/CRMDetail.html` | 状态原因和修改记录 |
| 同院商机历史 | `crm/FunnelDetail.html` | 见当前节点或链路分支 | 同院历史点击打开目标F/P及目标设备 |

- 新增 F/P 来自计划详情；独立 FunnelDetail 以编辑已有商机为主。FunnelPipelineView 查询，SIMENSPipelineTable 保存；不能据独立详情没有新增按钮认定全系统无新增。
- 旧编辑资格为录入人或 M/AS，列表范围另按全国/负责区域/业务员分支处理。九项必填涵盖业务选项、目标与合同信息；延迟/取消要求原因，恢复正常清空不适用原因。
- 保存内容包括服务类型、级别、概率、进单月、金额、完成方式、合同起止与金额、客户需求、方案、状态、原因和备注，并写客户更新履历。
- 同院历史根据设备前八位查询，点开记录必须携带该历史自己的 PipelineId 与 SApparatusId。目标月是日期语义，不能依赖 SQL 默认日期文本格式进行模糊匹配。

关联键：`PipelineId`、`SApparatusId`、`SIMENSPipelineTable`、`SaledApparatusMessageUpdateTable`

证据：`待移植/TQM/crm/FunnelDetail.html:599`、`待移植/tools/HandlerT.ashx:3125`

### 派工执行、报告与关闭

[流程图](diagrams/07-execution.html) | [图规格](specs/07-execution.pages.workflow.json)

| 业务节点 | 当前显示页面 | 保存后显示位置 | 说明 |
| --- | --- | --- | --- |
| 未到达或未完成 | `home/RealtimeEngneer.html`<br>`home/RealtimeBusiness.html`<br>`dispatch/DispatchBrowse.html` | 见当前节点或链路分支 | 正式派工与人员范围 |
| 旅途和到达登记 | `dispatch/DispatchDetail.html` | `home/calander.html` | 旅途/到达弹窗；后续日历显示关联事件 |
| 工作与报告填写 | `dispatch/DispatchDetail.html` | 见当前节点或链路分支 | 工时、报告、附件为详情内区域/弹窗 |
| 技术关闭 | `dispatch/DispatchDetail.html` | `dispatch/DispatchBrowse.html`<br>`crm/CRMDetail.html` | 技术关闭弹窗写多个业务对象 |
| 收费或不收费提交 | `dispatch/DispatchDetail.html` | `audit/ChargestobeAudit.html`<br>`audit/NoChargestobeAudit.html` | 收费与不收费进入不同确认列表 |
| 关闭与台账查询 | `dispatch/DispatchBrowse.html`<br>`home/RealtimeEngneer.html`<br>`finance/ChargesBrowse.html` | 见当前节点或链路分支 | 各列表各自按状态读取，不等于自动全部结清 |

- STD_Table 的 DsipatchStatus、CloseDate、到达记录、工时记录和技术关闭不是同一状态。列表包含未到达、未完成和按条件查历史，工程师与商务实时出差也各有范围。
- 旅途出发复用同日未到达记录，旅途完成找最新未到达记录，并写工作日历和相关通知。到达联动工时使用同 RefNo 的旧去重条件；工时包括开始结束、安装工作内容及相关通知。
- 报告使用 service_report、报告分类字典和 ServiceReport_AttachFileTable。标准工时与经理建议工时不同；报告的故障、解决方案、备注、状态与附件都要可追溯。
- 技术关闭除 STD 外，还涉及 ServiceTable/NonServiceTable 完成日期、安装表和设备到期信息以及安装验收履历。旧修改存在距 SolvedDate 小于24小时的窗口。
- 旅途、到达、工时、技术关闭和收费有各自通知。工程师部品签收、使用、返回走部品链；费用确认和普通关闭依赖各自状态，不应画成技术关闭后自动全部结清。

关联键：`STD_Table.RefNo`、`DsipatchStatus / CloseDate`、`ServiceTable / NonServiceTable`、`service_report`

证据：`待移植/TQM/dispatch/DispatchDetail.html`、`待移植/tools/HandlerU.ashx:2902`

### 收费提交与区域财务确认

[流程图](diagrams/08-charges.html) | [图规格](specs/08-charges.pages.workflow.json)

| 业务节点 | 当前显示页面 | 保存后显示位置 | 说明 |
| --- | --- | --- | --- |
| 派工费用或新增 SFD | `dispatch/DispatchDetail.html`<br>`finance/ChargesBrowse.html` | 见当前节点或链路分支 | 派工费用弹窗或独立新增收费 |
| 收费状态与明细 | `dispatch/DispatchDetail.html`<br>`finance/ChargesDetail.html` | 见当前节点或链路分支 | SF / DD / JS / WS |
| 区域确认 | `audit/ChargestobeAudit.html` | 见当前节点或链路分支 | 区域确认列表及审核弹窗 |
| 财务确认 | `audit/ChargestobeAudit.html` | 见当前节点或链路分支 | 同页财务确认列表 |
| 收费台账 | `finance/ChargesBrowse.html`<br>`finance/ChargesDetail.html` | 见当前节点或链路分支 | 责任人、设备、关联、履历 |
| 开票与款项跟踪 | `finance/ReceiptApply.html` | `finance/ReceiptBrowse.html` | 以SF来源进入开票申请 |
| 无收费确认 | `audit/NoChargestobeAudit.html` | `dispatch/DispatchDetail.html` | 不收费走独立无收费审核页 |

- 收费可由派工费用提交，也可在收费台账独立新建 SFD。记录设备、财务项目、责任人、四类费用、部品售价和更新履历；单号和收费表 ID 是不同键。
- 不收费走 STD 的无收费原因、提交人和确认人分支，不应无条件创建收费单。无收费审核写 STD 确认人和日期，旧此确认本来没有结果通知。
- 修改已提交金额时，旧流程清理经理、财务及 STD 确认字段，使新金额重新进入审批。收费审核可能只保存更改而没有完成审核，页面要区分这两种结果。
- DD 待定、尚未销账部品、财务缺少区域确认等条件会阻止真正审核。区域与财务使用不同角色范围；详情快捷确认的行为需与专门审核页分别核对，不能假定两个入口约束相同。
- 收费明细关联的提交/发票履历以设备查找；部分旧履历仅展示内容，没有详情导航。收费 ID、合同 ID 与附件 Contract_ID 不可互换。

关联键：`ShouFeiDanTable.ID`、`RefNo / SFD单号`、`Manager_confirm / Finance_confirm`、`STD_Table.确认人`

证据：`待移植/tools/HandlerU.ashx:1504`、`待移植/tools/HandlerU.ashx:1600`、`待移植/TQM/finance/ChargesBrowse.html`

### 合同、采购与付款

[流程图](diagrams/09-contract.html) | [图规格](specs/09-contract.pages.workflow.json)

| 业务节点 | 当前显示页面 | 保存后显示位置 | 说明 |
| --- | --- | --- | --- |
| 合同查询与待审核 | `finance/ContractBrowse.html`<br>`audit/ContracttobeAudit.html` | 见当前节点或链路分支 | 客户、设备、金额、项目 |
| 合同审批流转 | `audit/ContracttobeAudit.html` | `finance/ContractBrowse.html` | 当前审核人与特例资格 |
| 已审合同详情 | `finance/ContractDetail.html` | 见当前节点或链路分支 | 合同、附件、发票、关系 |
| 付款申请 | `finance/ContractDetail.html` | `audit/PaymenttobeAudit.html`<br>`finance/PaymentBrowse.html` | 付款申请是合同详情弹窗，不是新独立页面 |
| 付款审核与记录 | `audit/PaymenttobeAudit.html` | `finance/PaymentBrowse.html` | 当前审核人处理并通知 |
| 付款台账 | `finance/PaymentBrowse.html` | 见当前节点或链路分支 | 旧详情/新增部分占位见规则 |
| 采购审批与台账 | `audit/PurchasetobeAudit.html` | `finance/PurchaseBrowse.html` | 采购独立分支；非合同必经动作 |

- 合同待审来自 ContracttobeAuditView，审核写 ContractAuditTable 并推进下一审核人。正式审核检查指定审核人或旧特例账号；财务项目修改也有自己的动作限制。
- 合同详情的开票入口要求合同审批完成。付款申请实际调用 HandlerF.PaymentSave，保存金额、付款类型、截止日、收款信息、关联号与备注，随后进入付款审核和查询。
- 合同关联由 ContractRalationTable 维护双向关系，支持新增和解除；它不是只在收费侧选择合同。合同附件按 Contract_ID 与 Source 关联，不能用收费ID碰巧相等来读取。
- 采购审核是独立分支，读取当前审核人与采购信息，审核结果进入采购台账；采购与付款不能因为同在合同后续就被强行画成每单必经的串行流程。
- 旧采购查询和付款查询中的部分新增/详情按钮原为“完善中”；旧合同 Sumbit 和部分复核 handler 也不完整。图仅把已找到实际保存方法的合同付款、关联与审核画成有效动作。

关联键：`保修合同.ID`、`ContractAuditTable`、`ContractRalationTable`、`付款关联 RefNo_ID`

证据：`待移植/TQM/finance/ContractDetail.html:831`、`待移植/TQM/finance/ContractDetail.html:940`、`待移植/tools/HandlerH.ashx:784`

### 开票、到款与认领

[流程图](diagrams/10-invoice.html) | [图规格](specs/10-invoice.pages.workflow.json)

| 业务节点 | 当前显示页面 | 保存后显示位置 | 说明 |
| --- | --- | --- | --- |
| 收费或已审合同 | `finance/ChargesDetail.html`<br>`finance/ContractDetail.html` | 见当前节点或链路分支 | SF / HT 来源及原记录ID |
| 开票申请 | `finance/ReceiptApply.html` | `finance/ReceiptBrowse.html` | 单位、内容、项目与金额 |
| 发票与尾款查询 | `finance/ReceiptBrowse.html`<br>`finance/ContractDetail.html` | 见当前节点或链路分支 | 申请、开票、已收、未收 |
| 到款选择与认领 | `finance/IncomeBrowse.html` | 见当前节点或链路分支 | 到款列表内认领弹窗 |
| 保存认领明细 | 无独立页面 | `finance/IncomeBrowse.html`<br>`finance/ClaimBrowse.html` | FP解析回原收费或合同 |
| 认领查询和汇总 | `finance/ClaimBrowse.html` | 见当前节点或链路分支 | 旧领用详情按钮占位；数电票据另见InvoiceBrowse |

- ReceiptApply 以 HT+合同ID 或 SF+收费来源标记进入，保存 Receipt_ApplyTable；ReceiptApplyBrowView 展示申请及开票履历。来源前缀、来源记录ID和发票自己的ID都需保留。
- 到款查询来自 FinanceIncomeTable/View，认领保存 FinanceIncomeClaimTable。可按合同 HT、收费 SF 或发票 FP 选择；FP 分支先读取 fp_source/source_ID 转回原业务对象。
- 未收金额在不同旧分支存在 SUMMARY、WEIKUAN、fp_weikuan 与 IncomeAmount 口径。认领候选原条件含 WEIKUAN-IncomeAmount>0 和开票日期门槛，不能把任一视图字段一律当尾款。
- 认领查询旧详情按钮本来是占位，不补画领用编辑删除。并发余额、汇总视图和金额精度要依生产数据库定义再验证，静态图不代表已检查实际财务账。
- 数电发票 InvoiceBrowse 是独立 eInvoiceTable 票据录入与管理：新增、附件上传、票面预览、内容和状态维护。它与由合同/收费发起的开票申请是不同业务对象。

关联键：`Receipt_ApplyTable.ID 与 source_ID`、`FinanceIncomeTable.ID`、`FinanceIncomeClaimTable`、`eInvoiceTable`

证据：`待移植/tools/HandlerF.ashx:442`、`待移植/TQM/finance/ReceiptApply.html`、`待移植/TQM/finance/InvoiceBrowse.html`

### 部品申请与多级审批

[流程图](diagrams/11-parts-apply.html) | [图规格](specs/11-parts-apply.pages.workflow.json)

| 业务节点 | 当前显示页面 | 保存后显示位置 | 说明 |
| --- | --- | --- | --- |
| 选择本人有效派工 | `apply/PartsApply.html` | 见当前节点或链路分支 | 排除不适用类型及待出库 |
| 部品与收货信息 | `apply/PartsApply.html` | `audit/PartsApplytobeAudit.html` | 申请篮、数量、附件、方式 |
| 首级审批 | `audit/PartsApplytobeAudit.html` | 见当前节点或链路分支 | 区域经理与业务资格 |
| 后续审批节点 | `audit/PartsApplytobeAudit.html` | 见当前节点或链路分支 | 同页不同审核序次；旧跳号问题待确认 |
| 申请审批结果 | 无独立页面 | `audit/PartsApplytobeAudit.html`<br>`part/PartDetail.html` | 主单状态与审核履历 |
| 库房出库接续 | 无独立页面 | `part/PartStockBrowse.html`<br>`part/PartsDeliverBrowse.html` | 消息无独立页，出库与流转在部品页面办理 |
| 拒绝并通知 | `audit/PartsApplytobeAudit.html` | `apply/PartsApply.html` | 拒绝结果与通知 |

- 部品申请从本人派工列表选择，排除 TQV、TQR 和含斜杠协同单，并检查同 RefNo 尚未出库申请。支持检索或手工录入部品号、名称、数量、收货人地址电话、希望日期和自提。
- 主单 PartsApply_MainTable、明细 PartsApply_DetailTable 以 AppID 关联；申请附件需上传文件并建立附件记录，前端本机路径不是可共享文件。
- 旧当前分支：非 TQW 首审找区域 PartAudit=1 经理，次审为指定部品负责人，部分全保/标准保/金牌保/白金保存在第四审核人。M 或 TP 有处理资格，第三节点另要求 M。
- 审核写当前序次的结果、意见、审核人和日期，并更新主单状态；推进时更新下一节点提交时间并通知下一审核人。终审通知申请人和库房相关人；拒绝通知申请人。
- 旧2026-03-24创建规则省去第三节点，而旧推进仍按第二找第三、无第三即结束，可能令第四节点悬置。此处在图上属于待确认的旧矛盾，不绘制一个不存在的自动跳转作为既有事实。

关联键：`AppID：申请主明细`、`RefNo：派工`、`审核序次 / 已审核 / 提交时间`

证据：`待移植/tools/HandlerPart.ashx:1120`、`待移植/tools/HandlerU.ashx:1328`

### 库存、发货、使用与返库

[流程图](diagrams/12-parts-stock.html) | [图规格](specs/12-parts-stock.pages.workflow.json)

| 业务节点 | 当前显示页面 | 保存后显示位置 | 说明 |
| --- | --- | --- | --- |
| 库存或已批申请 | `part/PartStockBrowse.html`<br>`part/PartDetail.html` | 见当前节点或链路分支 | 库存部品、申请明细 |
| 出入库与发货 | `part/PartDetail.html`<br>`part/PartsDeliverDetail.html` | `part/PartsDeliverBrowse.html` | 库存操作弹窗及流转详情的物流区域 |
| 工程师签收和使用 | `dispatch/DispatchDetail.html`<br>`part/PartsDeliverDetail.html` | 见当前节点或链路分支 | 签收、售出、返回类型 |
| 返回库房 | `dispatch/DispatchDetail.html`<br>`part/PartsDeliverDetail.html` | 见当前节点或链路分支 | 填写返回信息和物流 |
| 仓库收货与销账 | `part/PartsDeliverDetail.html` | `part/PartStockBrowse.html` | 库房收货和销账在流转详情，非工程师返回即完成 |
| 库存和流转闭环 | `part/PartStockBrowse.html`<br>`part/PartsDeliverBrowse.html`<br>`part/PartDetail.html` | 见当前节点或链路分支 | 原返/良返/DOA等结果进入库存和流转履历 |

- 库存查询可按七类条件组合与关键字检索；详情含部品基本信息、价格、数量、履历、附件、主图。佳能部品价格和技术 FRU 资料不等于库存。
- 旧有 PL/PS/PR/PM 等出入库类型，对 PartsStockTable、PartsStock_DetailTable 写数量与来源。申请明细、库存名称/批次和流转明细使用不同主键，不能只保留显示的部品号。
- PartsDeliver_MainTable/DetailTable 记录发货、签收、使用、返回和收货阶段。工程师在派工页的签收/使用/返回只是中间一段，不能代替库房发货和最终收货。
- 原返、良返、DOA等类型影响销账和库存回补；未返库部品View支撑按阶段追踪。相关未销账状态又会影响收费审核，物流链与财务链在此交叉。
- 附件以旧 TID/Type 等契约关联，编辑、删除和设主图有独立资格；旧某些财务按钮依赖外部脚本，未确认实现的部分不画成已验证动作。

关联键：`AppDetailID / NameID`、`PDDID：流转明细`、`PartsStock_DetailTable`、`PartsDeliver_DetailTable`

证据：`待移植/TQM/part/PartDetail.html`、`待移植/TQM/part/PartsDeliverDetail.html`、`docs/archive/reviews/小程序与旧系统逐页业务差异审查-2026-09-06.md:853`

### 部品维修与过程追溯

[流程图](diagrams/13-parts-repair.html) | [图规格](specs/13-parts-repair.pages.workflow.json)

| 业务节点 | 当前显示页面 | 保存后显示位置 | 说明 |
| --- | --- | --- | --- |
| 部品维修查询 | `part/PartsRepairBrowse.html` | `part/PartsRepairDetail.html` | 部品号、序号、状态、日期 |
| 维修基础档案 | `part/PartsRepairDetail.html` | 见当前节点或链路分支 | 外观/故障/测试/分析各编辑区域 |
| 填写维修过程 | `part/PartsRepairDetail.html` | 见当前节点或链路分支 | 过程编辑弹窗 |
| 保存基础和过程表 | 无独立页面 | `part/PartsRepairDetail.html` | 独立PRID与过程记录 |
| 查看过程与日志 | `part/PartsRepairDetail.html` | 见当前节点或链路分支 | 修复结果、起止日期、修改 |
| 关联流转对象 | `part/PartsRepairDetail.html` | 见当前节点或链路分支 | PDDID数据关联；不据字段存在推定可点击跳转 |

- 查询来自 PartsRepairInfoView，详情基础数据来自 PartsRepairBaseInfo_Table，过程列表来自 PartsRepairProcess_Table。不能只显示库存卡片代替整个维修档案。
- 基础记录包含部品名、部品号、序列号、验证码、备注、关联 PDDID、故障、外观、检测、分析、结果及维修起止日期。
- RepairInfoSave 按编辑类型更新基础信息；RepairProcessSave 单独新增或修改维修过程、日期和结果。过程详情按本过程主键读取，维修日志与地理记录是另一路关联信息。
- 该流程追踪部品维修，不等于直接改变客户派工技术关闭。是否由维修结果自动触发具体入库状态，必须以 handler 的实际分支和数据库定义核对，不能凭“修复”文案推断自动回补库存。

关联键：`PRID / PPID`、`PDDID`、`PartsRepairBaseInfo_Table`、`PartsRepairProcess_Table`

证据：`待移植/TQM/part/PartsRepairDetail.html:592`、`待移植/TQM/part/PartsRepairDetail.html:686`、`待移植/TQM/part/PartsRepairDetail.html:708`

### 休假申请、审核与日历

[流程图](diagrams/14-leave.html) | [图规格](specs/14-leave.pages.workflow.json)

| 业务节点 | 当前显示页面 | 保存后显示位置 | 说明 |
| --- | --- | --- | --- |
| 休假额度和申请 | `hr/LeaveBrowse.html`<br>`hr/LeaveApplyBrowse.html` | 见当前节点或链路分支 | 额度查询与申请弹窗分属两页 |
| 按岗位选审核链 | 无独立页面 | `audit/LeaveApplytobeAudit.html`<br>`hr/LeaveApplyBrowse.html` | 首审中、后续未审批 |
| 指定审核人处理 | `audit/LeaveApplytobeAudit.html`<br>`hr/LeaveApplyBrowse.html` | 见当前节点或链路分支 | 当前审核人的审核区域/弹窗 |
| 终审同意 | 无独立页面 | `hr/LeaveApplyBrowse.html` | 申请状态与审核履历 |
| 生成工作日历 | 无独立页面 | `home/calander.html` | 终审同意生成的休假事件显示在日历 |
| 余额与休假查询 | `hr/LeaveBrowse.html`<br>`hr/LeaveApplyBrowse.html` | 见当前节点或链路分支 | 已休、待休、取消、结束 |
| 拒绝与结果通知 | `audit/LeaveApplytobeAudit.html` | `hr/LeaveApplyBrowse.html` | 申请不进入同意日历链 |

- HRLeaveApplyTable 保存申请，AuditTable.source=leaveApply 记录审批节点，附件通过 BasicAttachFileTable 的 TID+Type 关联。额度维护来自 HRLeaveTable，与申请主表不同。
- 岗位选择审核链：TE到TM/AM、SR到SM、AS到AM、PD到PM/指定负责人、FD到FM/指定负责人，其他管理岗位有特定上报分支，首审缺失还存在旧指定兜底人；实际人员以旧匹配结果为准。
- 审批限定当前指定审核人；旧审核可以调整假别、天数与开始日期，终审同意写申请结果并生成 SC_CalendarTable 休假日历，通知申请人。
- 本人待休且审批中的修改、休假中的提前结束、取消和已休状态有不同动作限制。旧修改主表和提前结束脚本有历史缺陷，不能把新版本的“修改后重审”画为旧有效流程。
- 余额公式沿旧业务为年假+放射假+换休-已休事假，并非所有假别都扣这一个余额。已休年度字段与跨年归属需核真实表/视图，提前结束是否清理已有日历不能凭申请状态变化推定。

关联键：`HRLeaveTable：额度`、`HRLeaveApplyTable：申请`、`AuditTable source=leaveApply`、`SC_CalendarTable`

证据：`待移植/TQM/hr/LeaveApplyBrowse.html`、`待移植/TQM/audit/LeaveApplytobeAudit.html`、`待移植/tools/tqaj.ashx:1364`

### 报销、换休与休假额度

[流程图](diagrams/15-reimburse.html) | [图规格](specs/15-reimburse.pages.workflow.json)

| 业务节点 | 当前显示页面 | 保存后显示位置 | 说明 |
| --- | --- | --- | --- |
| 报销查询和填写 | `dispatch/ReimburseBrowse.html`<br>`dispatch/ReimburseDetail.html` | 见当前节点或链路分支 | 派工、费用、补贴、借款 |
| 报销金额计算 | `dispatch/ReimburseDetail.html` | 见当前节点或链路分支 | 半天天数与预借旅费 |
| 报销确认 | `dispatch/ReimburseDetail.html` | 见当前节点或链路分支 | 按记录及角色操作 |
| 换休记录接续 | 无独立页面 | `hr/SwapLeaveBrowse.html` | 姓名转login、日期、天数 |
| 换休维护与撤销 | `hr/SwapLeaveBrowse.html` | 见当前节点或链路分支 | 节假日、理由、关联派工 |
| 休假余额汇总 | `hr/LeaveBrowse.html` | 见当前节点或链路分支 | 汇总依赖视图，不是页面直接同步余额表 |

- 报销查询按角色范围、人员、日期和派工等条件读取明细与统计。GM/GS/FD全国，M/AS区域等旧分支不能统一扩大为经理全国。
- 各类补贴天数允许小数，需保留半天；费用合计应扣预借旅费。报销与派工、人员和换休关联，天数精度不是纯显示问题。
- 换休按节假日日历依次判断：法定节假日3天、adjusted调休1天、changed已调休须理由、周末1天、普通工作日须理由。
- 批量维护按 login+日期+normal 状态找已有换休记录，存在则改、不存在则新增；编辑/撤销保存状态和修改痕迹。M/S/FD维护资格与普通查询资格不同。
- HRLeaveView.sDays 等汇总是否排除已撤销换休依赖视图定义。旧报销打印目标文件未在基准提供，图不宣称已经可以打印。

关联键：`baoxiao`、`HRSwapLeaveTable：login+swapDate`、`HolidaysTable`、`HRLeaveView.sDays`

证据：`待移植/TQM/dispatch/ReimburseDetail.html`、`待移植/tools/tqaj.ashx:1437`

### 错误码、FRU 与技术查询

[流程图](diagrams/16-technical.html) | [图规格](specs/16-technical.pages.workflow.json)

| 业务节点 | 当前显示页面 | 保存后显示位置 | 说明 |
| --- | --- | --- | --- |
| 选择设备资料类别 | `document/CANONXCBrowse.html`<br>`document/Mx16Browse.html`<br>`document/AccessCodeBrowse.html`<br>`document/HologicErrorBrowse.html` | 见当前节点或链路分支 | XC、MX16、Access、Hologic |
| 输入代码或筛选项 | `document/CANONXCBrowse.html`<br>`document/Mx16Browse.html`<br>`document/AccessCodeBrowse.html`<br>`document/HologicErrorBrowse.html` | 见当前节点或链路分支 | 位置、型号、关键词、类别 |
| 按对应规则解析 | 无独立页面 | `document/CANONXCBrowse.html`<br>`document/Mx16Browse.html`<br>`document/AccessCodeBrowse.html`<br>`document/HologicErrorBrowse.html` | 关键字优先或位置解码 |
| 读取专用码表 | 无独立页面 | `document/CANONXCBrowse.html`<br>`document/Mx16Browse.html`<br>`document/AccessCodeBrowse.html`<br>`document/HologicErrorBrowse.html` | 错误码、FRU、停产替代 |
| 完整技术说明 | `document/CANONXCBrowse.html`<br>`document/Mx16Browse.html`<br>`document/AccessCodeBrowse.html`<br>`document/HologicErrorBrowse.html` | 见当前节点或链路分支 | 同页列表/详情区域显示 |
| 关联流程图或部品资料 | `document/CANONXCBrowse.html`<br>`document/Mx16Browse.html` | 见当前节点或链路分支 | 流程图转文档查看器；FRU多为当前页资料 |

- 佳能42KW：位置9到18对应页面1到10，按错误码字符匹配；3F为正常。72KW：记录码取前13位，跳过F，其余按位置和HexCode匹配，过滤无效码；关键字有优先分支。
- MX16包含错误码双语原因与措施、EOL停产替代、FRU技术数据三套查询。Access包含错误码和 FRU 两类；关键字非空时按原多字段OR搜索。
- Hologic 按组、Lookup、显示String和关键字查 HOLOGICErrorTable，展示曝光中止/阻止、内外清除、重发、服务、故障、SN等标志与推荐措施。
- 技术页面是资料查询，不执行设备控制，不办理库存出入库。flowchart等资源地址可能是相对URL；真正打开要保留完整路径及资源部署条件。

关联键：`xcerror_Table / XcErroeLogSpellman72Table`、`Mx16ErrorListTable / MX16_FRU_LIST`、`AccessErrorCodeTable / AccessCT_FRU_List_v08`、`HOLOGICErrorTable`

证据：`待移植/TQM/document/CANONXCBrowse.html:347`、`待移植/TQM/document/Mx16Browse.html:609`、`待移植/TQM/document/HologicErrorBrowse.html:308`

### 手册、FSM、报告与公司文档

[流程图](diagrams/17-documents.html) | [图规格](specs/17-documents.pages.workflow.json)

| 业务节点 | 当前显示页面 | 保存后显示位置 | 说明 |
| --- | --- | --- | --- |
| 选择资料入口 | `document/ManualBrowse.html`<br>`document/FSMBrowse.html`<br>`document/ReportBrowse.html`<br>`document/DocumentBrowse.html` | 见当前节点或链路分支 | 手册、FSM、报告、公司文档 |
| 目录或条件检索 | `document/ManualBrowse.html`<br>`document/FSMBrowse.html`<br>`document/ReportBrowse.html`<br>`document/DocumentBrowse.html` | 见当前节点或链路分支 | 品牌、型号、日期、关键词 |
| 读取目录或业务源 | 无独立页面 | `document/ManualBrowse.html`<br>`document/FSMBrowse.html`<br>`document/ReportBrowse.html`<br>`document/DocumentBrowse.html` | 静态文件及不同资料视图 |
| 资料详情与附件 | `document/ManualBrowse.html`<br>`document/FSMBrowse.html`<br>`document/ReportBrowse.html`<br>`document/DocumentBrowse.html` | 见当前节点或链路分支 | 按完整文件目标及记录键 |
| 记录报告阅读 | 无独立页面 | `document/ReportBrowse.html` | 仅报告库记录阅读，其他资料直接打开文件 |
| 打开资料文件 | 无独立页面 | 见当前节点或链路分支 | 旧PDF查看器/资源文件，无独立TQM业务HTML |

- 维修手册为静态目录，共330个文件目标，按品牌、模态、设备和分类展开；完整文件名可能含 &、空格和版本号，目录条数一致不等于目标一致。
- FSM 读取 FSMCT_Table，含编号、主题、型号、类别、位置、发布日期和部品号；旧默认最近20条。公司文档来自 DocumentView，默认最近10条，正常/作废Cancel/失效Lose及生效失效日期有专门过滤。
- 报告资料库读取 ServiceReportView、service_report、ServiceReport_AttachFileTable，按 RefNo 关联内容和附件，阅读写 ServiceReport_ReadTable。旧默认最近10条，资料库无额外派工区域限制。
- 报告阅读记录是报告库的分支，不是手册/FSM/公司文档都要新增阅读记录。资料库的全国阅读与业务派工详情权限不能混为一谈。
- 下载依赖实际Upload文件、PDF查看器和URL编码，静态源码只能证明目标地址与调用；没有访问文件服务器验收部署。旧公司文档本页不提供上传删除，不补造文档管理能力。

关联键：`ServiceReportView → RefNo`、`ServiceReport_ReadTable.ArticleID`、`FSMCT_Table.location`、`DocumentView.FileID`

证据：`待移植/TQM/document/ManualBrowse.html`、`待移植/TQM/document/ReportBrowse.html:673`、`待移植/TQM/document/DocumentBrowse.html:245`

### 保修、人工与部品报价

[流程图](diagrams/18-pricing.html) | [图规格](specs/18-pricing.pages.workflow.json)

| 业务节点 | 当前显示页面 | 保存后显示位置 | 说明 |
| --- | --- | --- | --- |
| 选择报价体系 | `crm/UIPriceBrowse.html`<br>`crm/PhilipsPriceBrowse.html`<br>`crm/SIMENSPriceBrowse.html`<br>`part/canonPartsBrowse.html` | 见当前节点或链路分支 | 联影、飞利浦、西门子、佳能 |
| 型号和服务筛选 | `crm/UIPriceBrowse.html`<br>`crm/PhilipsPriceBrowse.html`<br>`crm/SIMENSPriceBrowse.html`<br>`part/canonPartsBrowse.html` | 见当前节点或链路分支 | BU、类别、合同或人工 |
| 读取对应价表 | 无独立页面 | `crm/UIPriceBrowse.html`<br>`crm/PhilipsPriceBrowse.html`<br>`crm/SIMENSPriceBrowse.html`<br>`part/canonPartsBrowse.html` | 年份、价格类型分别取源 |
| 按旧公式折算 | `crm/UIPriceBrowse.html`<br>`crm/PhilipsPriceBrowse.html`<br>`crm/SIMENSPriceBrowse.html` | 见当前节点或链路分支 | 部分分支为直接字段展示 |
| 比较完整价格条件 | `crm/UIPriceBrowse.html`<br>`crm/PhilipsPriceBrowse.html`<br>`crm/SIMENSPriceBrowse.html`<br>`part/canonPartsBrowse.html` | 见当前节点或链路分支 | 币种、次数、保养、部品 |
| 客户方案参考 | 无独立页面 | 见当前节点或链路分支 | 人工参考，不假定存在自动跳转合同的按钮 |

- 联影2022用 UI_PriceTable，2024用 UIPrice2024s；BU、型号、类别、服务类型和两年版矩阵不能混用。DR按次人工2次起、单次人工加保养等表头是报价条件的一部分。
- 飞利浦包含 CSA 与战略部品价格，按旧页面实际 CutOff 字段计算折后价；西门子区分合同价格与不同人工价格映射。
- 佳能 canonPartsBrowse 查询价格和描述；库存数量及库存详情属于另一条链。报价结果可供业务判断，但未确认自动生成合同或订单的动作，因此末端为人工参考。
- 不同版本金额、币种、单位、服务覆盖、是否含人工/部品都应随结果保存展示语义，不只搬迁一个最终价格数字。

关联键：`UI_PriceTable / UIPrice2024s`、`CutOff：旧页面折扣字段`、`品牌价表与库存源分离`

证据：`待移植/TQM/crm/UIPriceBrowse.html:613`、`待移植/TQM/crm/PhilipsPriceBrowse.html`、`待移植/TQM/crm/SIMENSPriceBrowse.html`

### 公告、人员、位置与工作日历

[流程图](diagrams/19-collaboration.html) | [图规格](specs/19-collaboration.pages.workflow.json)

| 业务节点 | 当前显示页面 | 保存后显示位置 | 说明 |
| --- | --- | --- | --- |
| 员工工作入口 | `home/Announcement.html`<br>`home/Directories.html`<br>`home/calander.html`<br>`home/getlocation.html` | 见当前节点或链路分支 | 公告、通讯录、日历、位置 |
| 选择对象和动作 | `home/Announcement.html`<br>`home/PersonalInfo.html`<br>`home/calander.html` | 见当前节点或链路分支 | 收件人、员工、日期、位置 |
| 对应内容读写 | `home/Announcement.html`<br>`home/PersonalInfo.html`<br>`home/calander.html` | 见当前节点或链路分支 | 公告附件、头像、日历事件 |
| 业务记录与关联 | 无独立页面 | `home/Announcement.html`<br>`home/calander.html`<br>`home/PersonalInfo.html` | 已读、地点、人员、事件 |
| 消息与邮件队列 | 无独立页面 | 见当前节点或链路分支 | SendMessageTable/SendMailTable 无独立旧业务页 |
| 协同记录查询 | `home/Announcement.html`<br>`home/calander.html`<br>`home/DiligentiaOfficeAddress.html`<br>`home/Help.html` | 见当前节点或链路分支 | 公告详情、日历、办事处 |

- 公告支持列表、详情、已读、附件、发布与收件范围。默认本人收件，高级检索另有区域/All分支；发布可不抄送自己。旧邮件队列写 SendType=定时，写入不等于已经送达。
- 通讯录可按姓名、部门、职务及电话等字段找人，再打开 PersonalInfo?login。本人档案、其他员工档案及头像更新资格须区分；不在图中暴露真实个人数据。
- 工作日历可查询并维护事件，页面主动定位、保存经纬度并反查地址。独立我的位置、工程师/商务实时出差和日历定位有不同业务用途。
- 日历还接受旅途、工作和休假等其他业务写入，因此从日历删除/变更的语义不能代替原业务单变更。办事处为地址/联系人信息，帮助页为静态栏目和资源链接。
- Announcement20260307.html 是目录内日期版本，主首页实际指向 Announcement.html；本图将它登记为历史文件，未把其行为与当前入口叠加成双重通知流程。

关联键：`SC_CalendarTable`、`LocationTable`、`SendMessageTable / SendMailTable`、`login：员工档案对象`

证据：`待移植/TQM/home/Announcement.html`、`待移植/TQM/home/calander.html:396`、`待移植/TQM/home/Directories.html:166`

### 登录、数据范围与操作权限

[流程图](diagrams/20-identity.html) | [图规格](specs/20-identity.pages.workflow.json)

| 业务节点 | 当前显示页面 | 保存后显示位置 | 说明 |
| --- | --- | --- | --- |
| 登录或业务深链 | `page-login.html` | 见当前节点或链路分支 | login、密码、原页面地址 |
| 员工账号校验 | `page-login.html` | 见当前节点或链路分支 | 校验错误显示在登录页 |
| 保存身份字段 | 无独立页面 | `index.html` | 身份存入localStorage，进入首页或原深链 |
| 页面列表范围 | `dispatch/DispatchBrowse.html`<br>`crm/CRMBrowse.html`<br>`finance/ContractBrowse.html` | 见当前节点或链路分支 | 分别进入各业务列表；范围由具体页面决定 |
| 动作资格判断 | `audit/BUManagerDispatch.html`<br>`audit/ChargestobeAudit.html`<br>`audit/ContracttobeAudit.html`<br>`audit/LeaveApplytobeAudit.html` | 见当前节点或链路分支 | 各实际业务页判断动作资格；不存在统一审核目录鉴权 |
| 保存与续期返回 | `page-login.html`<br>`index.html` | 见当前节点或链路分支 | 成功可回原业务地址；过期分支另行处理 |
| 拒绝或重新登录 | `page-login.html` | 见当前节点或链路分支 | 无效账号、状态或会话 |

- LoginCheck 读取 HRPersonalInfoTable，仅正式或试用员工通过密码校验后登录。旧前端保存 login/name/Authority/area/myarea/department 等字段，登录守卫以240分钟为闲置阈值并在访问时续期。
- 未登录深链保存 currentUrl，成功可恢复；已有登录但过期分支会删除原地址，不能把所有过期场景都描述为支持恢复。
- Authority 为旧页面实际字符串规则，GM、M、AS、FD、TP、PM等在不同页面承担不同含义；很多 indexOf(M) 是子串匹配，不能自行解释成正式角色继承树。
- 入口可见、列表数据范围、详情读取、写命令资格四层分别判断。指定审核人可跨区的场景不能再被通用区域条件挡住；某页全国查询也不表示该页任何人都能保存。
- 旧系统部分SQL条件由客户端拼接，写接口的二次校验分散。图描述实际条件来源，不把旧系统画成已具备集中RBAC或全面服务端鉴权。

关联键：`Authority / area / myarea / department`、`login 与 name 不可混用`、`currentUrl / loginDate`

证据：`待移植/tools/tqaj.ashx:124`、`待移植/tools/checkLogin.js:19`、`待移植/TQM/page-login.html:126`

### 数坤工单接单与派工

[流程图](diagrams/21-shukun.html) | [图规格](specs/21-shukun.pages.workflow.json)

| 业务节点 | 当前显示页面 | 保存后显示位置 | 说明 |
| --- | --- | --- | --- |
| 数坤工单查询 | `dispatch/ShuKunSWOBrowse.html` | 见当前节点或链路分支 | SWO、计划日期、状态、附件 |
| 接单或拒单 | `dispatch/ShuKunSWOBrowse.html` | 见当前节点或链路分支 | 接单/拒单操作区域 |
| 选择工程师派工 | `dispatch/ShuKunSWOBrowse.html` | 见当前节点或链路分支 | 原页派工弹窗 |
| 创建正式业务记录 | 无独立页面 | `dispatch/DispatchBrowse.html`<br>`home/RealtimeEngneer.html` | 受付、在线、Service、STD |
| 派工执行 | `dispatch/DispatchDetail.html` | 见当前节点或链路分支 | 旅途、工时、报告、费用 |
| 数坤状态与通知 | `dispatch/ShuKunSWOBrowse.html` | 见当前节点或链路分支 | 原页展示工单状态，消息发送由外部消费者完成 |

- 旧默认列表为全国、计划日前4天至后7天等条件；接单与拒单分别维护字段，切换时清理互斥状态并通知后续相关人员。
- 数坤派工不是只改 ShuKunSWOTable。旧正式派工同时创建 CallCenterReceiptTable、OnlineSupport_ServiceTable、ServiceTable、STD_Table，并保留对应工单与正式 RefNo 关联。
- 备注、工程师、计划/派工日期、接拒单信息与附件都属于工单内容；用户选择的工单ID不能被当作正式派工 RefNo。
- 正式任务接入与普通维修相同的执行、报告、收费及部品链。第三方系统的回调、实际消息发送和仓库外服务未提供完整源码，图不补画自动同步成功。

关联键：`ShuKunSWOTable.ID`、`SWO / TQS RefNo`、`CCNo / Service / STD`

证据：`待移植/TQM/dispatch/ShuKunSWOBrowse.html`、`docs/archive/reviews/小程序与旧系统逐页业务差异审查-2026-09-06.md:1517`

### 报告提交与派工评分

[流程图](diagrams/22-scoring.html) | [图规格](specs/22-scoring.pages.workflow.json)

| 业务节点 | 当前显示页面 | 保存后显示位置 | 说明 |
| --- | --- | --- | --- |
| 派工评分查询 | `dispatch/DispatchScoreBrowse.html` | `dispatch/DispatchScoreDetail.html` | 报告状态、评分状态、BU |
| 打开派工与报告 | `dispatch/DispatchScoreDetail.html` | 见当前节点或链路分支 | 工程师、故障、报告内容 |
| 选择评分分支 | `dispatch/DispatchScoreDetail.html` | 见当前节点或链路分支 | 技术、经理等原评分项 |
| 填写分项与评价 | `dispatch/DispatchScoreDetail.html` | `dispatch/DispatchScoreBrowse.html` | 原评分表及报告字段 |
| 按原口径统计 | `dispatch/DispatchScoreBrowse.html` | 见当前节点或链路分支 | 原页统计区域 |
| 评分履历与结果 | `dispatch/DispatchScoreBrowse.html`<br>`dispatch/DispatchScoreDetail.html` | 见当前节点或链路分支 | 已评、未评、报告跟进 |

- 评分查询区分是否提交报告、技术评分、经理评分及 BU 等条件；“有评分日期”不能代替“报告已提交”。
- 旧评分详情有不同评分分支，保存 service_report 和评分表分项、评分人及评价，不是只向 DispatchScoreView 写一个总分。
- 统计按原工程师 RequesterBy 及 tech/ZHF 等字段计算；区域 Area 或 Worker 的任意分组不等价。权限、分项可编辑条件要按旧详情实际事件分支执行。
- 评分来源于任务和报告，但不自动代表技术关闭、费用确认或财务结清；这些状态在不同业务链上分别维护。

关联键：`RefNo`、`service_report`、`DispatchScoreView`、`RequesterBy / tech / ZHF`

证据：`待移植/TQM/dispatch/DispatchScoreDetail.html`、`docs/archive/reviews/小程序与旧系统逐页业务差异审查-2026-09-06.md:1488`

### 数电票据上传与维护

[流程图](diagrams/23-einvoice.html) | [图规格](specs/23-einvoice.pages.workflow.json)

| 业务节点 | 当前显示页面 | 保存后显示位置 | 说明 |
| --- | --- | --- | --- |
| 数电票据查询 | `finance/InvoiceBrowse.html` | 见当前节点或链路分支 | 本人、票号、状态、日期 |
| 新增或打开票据 | `finance/InvoiceBrowse.html` | 见当前节点或链路分支 | 同页新增/详情弹窗 |
| 上传文件与识别 | `finance/InvoiceBrowse.html` | 见当前节点或链路分支 | 上传区域与二维码识别回填 |
| 保存票据信息 | 无独立页面 | `finance/InvoiceBrowse.html` | 票号、金额、归属、状态 |
| 维护和预览 | `finance/InvoiceBrowse.html` | 见当前节点或链路分支 | 修改状态、说明与票面 |
| 列表重新展示 | `finance/InvoiceBrowse.html` | 见当前节点或链路分支 | 票据内容与附件路径 |

- InvoiceBrowse 同页提供查询、新增、详情、上传和编辑；默认查询本人最近10条，并按票号查重。
- 上传返回文件路径，图像分支尝试识别二维码并回填票号、代码、金额和开票日期，随后由表单提交实际票据信息；不能把上传成功等同于票据记录已保存。
- SaveInvoice保存InvoiceType、InvoiceNo、InvoiceCode、InvoiceAmount、InvoiceDate、InvoiceOwner、Prints、Status、Purchaser、Remarks、R_Remarks、FilePath及旧状态。
- 这是数电票据资产的管理；不自动创建收费来源的Receipt_ApplyTable，也不自动产生到款认领。

关联键：`eInvoiceTable.ID`、`FilePath / FileName`、`R_Status / R_ID`

证据：`待移植/TQM/finance/InvoiceBrowse.html:719`、`待移植/TQM/finance/InvoiceBrowse.html:890`

### 部品成本核销与财务确认

[流程图](diagrams/24-parts-finance.html) | [图规格](specs/24-parts-finance.pages.workflow.json)

| 业务节点 | 当前显示页面 | 保存后显示位置 | 说明 |
| --- | --- | --- | --- |
| 流转详情财务区域 | `part/PartsDeliverDetail.html` | 见当前节点或链路分支 | 财务核销区域 |
| 库房核销方法 | 无独立页面 | `part/PartsDeliverDetail.html` | 后台方法已提供；按钮接线待确认 |
| 写核销记录 | 无独立页面 | `part/PartsDeliverDetail.html` | 新增或更新VerifyTable |
| 财务确认方法 | 无独立页面 | `part/PartsDeliverDetail.html` | 后台方法已提供；财务确认按钮接线待确认 |
| 写确认和操作日志 | 无独立页面 | `part/PartsDeliverDetail.html`<br>`part/PartDetail.html` | 财务人员、日期、成本履历 |
| 流转和库存履历 | `part/PartsDeliverDetail.html`<br>`part/PartDetail.html` | 见当前节点或链路分支 | 详情展示核销与确认信息 |

- PartsDeliverDetail存在财务核销区域和财务确认按钮；本基准未确认所有按钮与外部脚本接线。图中的方法间箭头表示后台能力及数据依赖，不代表已经证明用户可完整点击走通。
- UpdateStockForFinanceOff按ID新增或更新PartsDeliver_VerifyTable的成本、备注、核销人和时间，同时追加PartsStock_DetailTable的核销记录和Parts_UpdateTable日志。
- UpdateStockForFinanceComfire更新已有核销ID的finance_worker/finance_date及相关字段，并追加财务确认库存履历和修改日志。两个方法都包含事务，但不能据此认定页面会按严格次序调用。
- 流转页还有DOA使用类型；HandlerPart路由声明故障描述、鉴定、原因、到货、换货和维修图片等方法。本次未在对应文件找到这些DOA方法的完整实现及独立TQM页面，因此登记为源码依赖缺口，不虚构一条已可用DOA审批链。

关联键：`PartsDeliver_VerifyTable.ID`、`PDDID / PDMID / NameID`、`verify_worker / finance_worker`

证据：`待移植/TQM/part/PartsDeliverDetail.html:205`、`待移植/tools/HandlerPart.ashx:2055`、`待移植/tools/HandlerPart.ashx:2113`

## 全页面覆盖清单

| 旧页面 | 对应流程 | 归类 |
| --- | --- | --- |
| apply/Application.html | 旧 TQM 业务总览 | 业务页面或模块入口 |
| apply/DispatchApply.html | 维修受付与正式派工 | 业务页面或模块入口 |
| apply/NoServiceApply.html | 非维修申请与审核 | 业务页面或模块入口 |
| apply/PartsApply.html | 部品申请与多级审批 | 业务页面或模块入口 |
| apply/VisitPlanApply.html | 计划申请、审批与业务跟进 | 业务页面或模块入口 |
| audit/Audit.html | 旧 TQM 业务总览 | 业务页面或模块入口 |
| audit/BUManagerDispatch.html | 维修受付与正式派工 | 业务页面或模块入口 |
| audit/ChargestobeAudit.html | 收费提交与区域财务确认 | 业务页面或模块入口 |
| audit/ContracttobeAudit.html | 合同、采购与付款 | 业务页面或模块入口 |
| audit/LeaveApplytobeAudit.html | 休假申请、审核与日历 | 业务页面或模块入口 |
| audit/NoChargestobeAudit.html | 收费提交与区域财务确认 | 业务页面或模块入口 |
| audit/NoServicetobeAudit.html | 非维修申请与审核 | 业务页面或模块入口 |
| audit/OnlineSupport.html | 维修受付与正式派工 | 业务页面或模块入口 |
| audit/PartsApplytobeAudit.html | 部品申请与多级审批 | 业务页面或模块入口 |
| audit/PaymenttobeAudit.html | 合同、采购与付款 | 业务页面或模块入口 |
| audit/PurchasetobeAudit.html | 合同、采购与付款 | 业务页面或模块入口 |
| audit/VisitPlantobeAudit.html | 计划申请、审批与业务跟进 | 业务页面或模块入口 |
| crm/CRMBrowse.html | CRM 客户设备与资源维护 | 业务页面或模块入口 |
| crm/CRMDetail.html | CRM 客户设备与资源维护 | 业务页面或模块入口 |
| crm/CRMindex.html | 旧 TQM 业务总览 | 业务页面或模块入口 |
| crm/FunnelBrowse.html | Funnel 商机与计划闭环 | 业务页面或模块入口 |
| crm/FunnelDetail.html | Funnel 商机与计划闭环 | 业务页面或模块入口 |
| crm/PhilipsPriceBrowse.html | 保修、人工与部品报价 | 业务页面或模块入口 |
| crm/SIMENSPriceBrowse.html | 保修、人工与部品报价 | 业务页面或模块入口 |
| crm/UIPriceBrowse.html | 保修、人工与部品报价 | 业务页面或模块入口 |
| crm/VisitPlanBrowse.html | 计划申请、审批与业务跟进 | 业务页面或模块入口 |
| crm/VisitPlanDetail.html | 计划申请、审批与业务跟进 | 业务页面或模块入口 |
| dispatch/BlackBoardBrowse.html | 小黑板与点检安排 | 业务页面或模块入口 |
| dispatch/DispatchBrowse.html | 派工执行、报告与关闭 | 业务页面或模块入口 |
| dispatch/DispatchDetail.html | 派工执行、报告与关闭 | 业务页面或模块入口 |
| dispatch/Dispatchindex.html | 旧 TQM 业务总览 | 业务页面或模块入口 |
| dispatch/DispatchScoreBrowse.html | 报告提交与派工评分 | 业务页面或模块入口 |
| dispatch/DispatchScoreDetail.html | 报告提交与派工评分 | 业务页面或模块入口 |
| dispatch/MaintainBrowse.html | 小黑板与点检安排 | 业务页面或模块入口 |
| dispatch/MaintainDetail.html | 小黑板与点检安排 | 业务页面或模块入口 |
| dispatch/OnlineSupportBrowse.html | 维修受付与正式派工 | 业务页面或模块入口 |
| dispatch/OnlineSupportDetail.html | 维修受付与正式派工 | 业务页面或模块入口 |
| dispatch/ReimburseBrowse.html | 报销、换休与休假额度 | 业务页面或模块入口 |
| dispatch/ReimburseDetail.html | 报销、换休与休假额度 | 业务页面或模块入口 |
| dispatch/ShuKunSWOBrowse.html | 数坤工单接单与派工 | 业务页面或模块入口 |
| dispatch/VisitPlanDetail.html | 计划申请、审批与业务跟进 | 业务页面或模块入口 |
| document/AccessCodeBrowse.html | 错误码、FRU 与技术查询 | 业务页面或模块入口 |
| document/CANONXCBrowse.html | 错误码、FRU 与技术查询 | 业务页面或模块入口 |
| document/Documentation.html | 旧 TQM 业务总览 | 业务页面或模块入口 |
| document/DocumentBrowse.html | 手册、FSM、报告与公司文档 | 业务页面或模块入口 |
| document/FSMBrowse.html | 手册、FSM、报告与公司文档 | 业务页面或模块入口 |
| document/HologicErrorBrowse.html | 错误码、FRU 与技术查询 | 业务页面或模块入口 |
| document/ManualBrowse.html | 手册、FSM、报告与公司文档 | 业务页面或模块入口 |
| document/Mx16Browse.html | 错误码、FRU 与技术查询 | 业务页面或模块入口 |
| document/ReportBrowse.html | 手册、FSM、报告与公司文档 | 业务页面或模块入口 |
| finance/Accountindex.html | 旧 TQM 业务总览 | 业务页面或模块入口 |
| finance/ChargesBrowse.html | 收费提交与区域财务确认 | 业务页面或模块入口 |
| finance/ChargesDetail.html | 收费提交与区域财务确认 | 业务页面或模块入口 |
| finance/ClaimBrowse.html | 开票、到款与认领 | 业务页面或模块入口 |
| finance/ContractBrowse.html | 合同、采购与付款 | 业务页面或模块入口 |
| finance/ContractDetail.html | 合同、采购与付款 | 业务页面或模块入口 |
| finance/IncomeBrowse.html | 开票、到款与认领 | 业务页面或模块入口 |
| finance/InvoiceBrowse.html | 开票、到款与认领、数电票据上传与维护 | 业务页面或模块入口 |
| finance/PaymentBrowse.html | 合同、采购与付款 | 业务页面或模块入口 |
| finance/PurchaseBrowse.html | 合同、采购与付款 | 业务页面或模块入口 |
| finance/ReceiptApply.html | 开票、到款与认领 | 业务页面或模块入口 |
| finance/ReceiptBrowse.html | 开票、到款与认领 | 业务页面或模块入口 |
| home/Announcement.html | 公告、人员、位置与工作日历 | 业务页面或模块入口 |
| home/Announcement20260307.html | 公告、人员、位置与工作日历 | 历史日期版本 |
| home/BlackBoardBrowse.html | 小黑板与点检安排 | 业务页面或模块入口 |
| home/calander.html | 公告、人员、位置与工作日历 | 业务页面或模块入口 |
| home/DiligentiaOfficeAddress.html | 公告、人员、位置与工作日历 | 业务页面或模块入口 |
| home/Directories.html | 公告、人员、位置与工作日历 | 业务页面或模块入口 |
| home/getlocation.html | 公告、人员、位置与工作日历 | 业务页面或模块入口 |
| home/Help.html | 公告、人员、位置与工作日历 | 业务页面或模块入口 |
| home/PersonalInfo.html | 公告、人员、位置与工作日历 | 业务页面或模块入口 |
| home/RealtimeBusiness.html | 派工执行、报告与关闭 | 业务页面或模块入口 |
| home/RealtimeEngneer.html | 派工执行、报告与关闭 | 业务页面或模块入口 |
| hr/LeaveApplyBrowse.html | 休假申请、审核与日历 | 业务页面或模块入口 |
| hr/LeaveBrowse.html | 休假申请、审核与日历 | 业务页面或模块入口 |
| hr/SwapLeaveBrowse.html | 报销、换休与休假额度 | 业务页面或模块入口 |
| index.html | 旧 TQM 业务总览 | 业务页面或模块入口 |
| other/Other.html | 旧 TQM 业务总览 | 业务页面或模块入口 |
| page-login.html | 登录、数据范围与操作权限 | 业务页面或模块入口 |
| part/canonPartsBrowse.html | 保修、人工与部品报价 | 业务页面或模块入口 |
| part/PartDetail.html | 库存、发货、使用与返库 | 业务页面或模块入口 |
| part/PartsDeliverBrowse.html | 库存、发货、使用与返库 | 业务页面或模块入口 |
| part/PartsDeliverDetail.html | 库存、发货、使用与返库、部品成本核销与财务确认 | 业务页面或模块入口 |
| part/Partsindex.html | 旧 TQM 业务总览 | 业务页面或模块入口 |
| part/PartsRepairBrowse.html | 部品维修与过程追溯 | 业务页面或模块入口 |
| part/PartsRepairDetail.html | 部品维修与过程追溯 | 业务页面或模块入口 |
| part/PartStockBrowse.html | 库存、发货、使用与返库 | 业务页面或模块入口 |

## 未提供或未确认的目标

- CompanyBrowse.html：首页函数引用，TQM基准未提供目标文件，来源 index.html:1344。
- dispatch_baoxiao_detailprn.html：报销打印引用，基准未提供打印目标，来源 dispatch/ReimburseDetail.html。
- 部品DOA鉴定/换货等方法：存在接口分支声明，完整方法及独立业务页未确认，来源 tools/HandlerPart.ashx:146。
- 部品财务核销按钮接线：界面和后台方法分别存在，完整点击接线待确认，来源 part/PartsDeliverDetail.html:885。
- WX帮助类和消息消费者：外部依赖，不能据队列写入推定消息已送达，来源 tools/*.ashx。

## 生成与验证

```powershell
node docs/legacy-business-atlas/build.mjs --render
node docs/legacy-business-atlas/build.mjs --visual
```

每张图的确定性验证与 SHA-256/字节数见 `receipts/` 和 `delivery-receipts.json`。浏览器证据见 `diagrams/*.visual-check.json`；感知审查另见 `visual-review.md`。浏览器检查和确定性检查均不代表旧业务运行验收。
