// This is an authored model of the legacy source, not an executable business engine.
const flow = (labels, branches = []) => ({
  nodes: labels.map((v, i) => ({ id: `n${i}`, lane: ['start', 'start', 'work', 'work', 'end', 'end'][i], col: [0, 1, 1, 2, 2, 3][i], type: v[2] || ['frontend', 'backend', 'security', 'database', 'backend', 'external'][i], label: v[0], sublabel: v[1], width: 156 })),
  edges: labels.slice(1).map((v, i) => ({ from: `n${i}`, to: `n${i + 1}`, label: v[3] || '接续处理', role: 'main' })),
  mainPath: labels.map((_, i) => `n${i}`),
  branches
});
const c = (id, title, domain, pages, labels, rules, keys, links, evidence, branches = []) => ({id,title,domain,pages,flow:flow(labels,branches),rules,keys,links,evidence});

export const chapters = [
  c('00-overview','旧 TQM 业务总览','总览', ['index.html','apply/Application.html','audit/Audit.html','dispatch/Dispatchindex.html','crm/CRMindex.html','finance/Accountindex.html','part/Partsindex.html','document/Documentation.html','other/Other.html'], [
    ['客户与设备','CRM、联系人、目标','frontend'],['业务发起','维修、非维修、计划','frontend','提供业务对象'],['审批与安排','按业务分支校验权限','security','提交处理'],['正式任务','派工单及关联业务','database','同意并派工'],['执行与结算','报告、部品、费用','backend','按任务执行'],['业务追踪','台账、资料、履历','external','形成后续记录']
  ],[
    '本图表达核心业务关联，不代表每条业务都必须先建计划或合同。维修受付、非维修、点检安排、CRM计划、数坤派单各有发起路径，最终部分汇入正式派工。',
    '旧首页除核心业务外，还独立提供公告、通讯录、工作日历、位置、办事处、人事、报价和技术资料入口。模块目录页与首页真实点击事件并非完全相同。',
    '审核包含维修安排、非维修、计划、部品、合同、采购、付款、休假以及收费和无收费确认；它们使用不同的资格、范围、状态和写入规则，不能用一个通用审核状态替代。',
    'Part/Documentation 模块索引的部分卡片没有有效点击处理；实际可用部品流转、维修和资料入口来自主首页。CompanyBrowse.html 等被引用但未提供的页面仅列入缺失目标，不补画猜测的流程。'
  ],['SApparatusID：设备','RefNo：业务派工','ID：各表独立主键'],['01-service','02-nonservice','03-maintain','04-crm','11-parts-apply','14-leave','17-documents','19-collaboration'],['待移植/TQM/index.html:1204','docs/小程序与旧系统逐页业务差异审查-2026-09-06.md:819']),

  {id:'01-service', title:'维修受付与正式派工',domain:'服务派工',pages:['apply/DispatchApply.html','audit/OnlineSupport.html','dispatch/OnlineSupportBrowse.html','dispatch/OnlineSupportDetail.html','audit/BUManagerDispatch.html'],existing:true,rules:[
    '维修申请先选客户与使用中的设备，再填写来源、联系人、职务、故障与备注。厂家派单或 PHILIPS 分支带 SWO 和派单日期；残件分支选择旧故障母号并检查重复。',
    '申请保存 CallCenterReceiptTable，并创建 OnlineSupport_ServiceTable 的 CCNo 关联；这一申请步骤旧代码本身不发送经理通知。在线详情补齐处理结果、分类、母号和附件后，才按处理结果通知后续负责人。',
    '经理派工列表接收提交区域处理、800派工、购买部品、用户要求点检等处理结果。M 或 TP 可派工；工程师未关闭派工超过10单的规则需检查。延迟或不派工仅更新在线记录及履历，不创建正式任务。',
    '正常派工同时写区域派工履历、在线支持、ServiceTable、STD_Table，设置工程师、日期、工时建议与财务项目。工程师、业务员、设备区域相关人员和客户的通知属于派工副作用。'
  ],keys:['CCNo：受付关联','OriRefNo：旧故障母号','RefNo：正式派工'],links:['07-execution','08-charges','11-parts-apply'],evidence:['待移植/tools/HandlerU.ashx:1878','待移植/tools/HandlerU.ashx:1049','待移植/TQM/audit/BUManagerDispatch.html:643']},

  c('02-nonservice','非维修申请与审核','服务派工',['apply/NoServiceApply.html','audit/NoServicetobeAudit.html'],[
    ['选择服务类型','协同、培训、库房等','frontend'],['补齐对象和内容','母号、客户或目的地','frontend','按类型填写'],['经理审核','同意或不同意','security','提交申请'],['生成非维修派工','NonService 与 STD','database','同意'],['执行非维修任务','旅途、工时、业务完成','backend','RefNo'],['申请人收到结果','通知与查询履历','messagebus','状态可追踪']
  ],[
    '五类入口为协同工作、培训学习、库房、第三方、非特定出差。非特定出差还区分 TM 特定客户设备、TC 特定客户未知设备、FT 非特定客户；第三方客户筛 AccountIF=Y。',
    '协同工作按设备选择已有派工母号，新增 /两位序号；TQW、TQR 等类型采用各自编号契约。第三方分支区域取客户区域，不能统一用申请人部门覆盖。',
    '申请检查本人 DsipatchStatus=0 未关闭数量，超过10单禁提交。申请只写 NonServiceTable 并通知区域经理，尚不创建 STD_Table。',
    '审核写经理意见、日期、审核人与备注；同意后生成正式 STD 派工，拒绝不生成，两种结果都通知申请人。旧列表范围与动作资格分开，旧动作允许本人或 M；不能因看得到记录就认为有经理审核资格。',
    '培训目的地在旧页面隐藏的 TM/FT 取值中有疑点；这是旧代码待确认事项，不在图中替旧系统补造新的数据契约。'
  ],['NonServiceTable.RefNo','STD_Table.RefNo','STD_Table.SystemStatus'],['07-execution','08-charges','20-identity'],['待移植/tools/HandlerU.ashx:4467','待移植/TQM/audit/NoServicetobeAudit.html'],[[2,'审核不通过','记录意见并通知申请人','security','不同意']]),

  c('03-maintain','小黑板与点检安排','服务派工',['home/BlackBoardBrowse.html','dispatch/BlackBoardBrowse.html','dispatch/MaintainBrowse.html','dispatch/MaintainDetail.html'],[
    ['待安排或点检查询','日期、区域、设备','frontend'],['按事项分流','TQD点检与其他安排','backend','RefNo类型'],['点检详情与资格','历史、计划、标准工时','security','打开TQD'],['安排工程师','派工日期、项目、备注','database','保存安排'],['派工执行与报告','接入正式任务','backend','关联RefNo'],['点检履历更新','业务完成可追溯','external','查询结果']
  ],[
    '首页小黑板与 dispatch 小黑板不是同一范围：所在区域、负责区域、人员及日期分支必须按各自入口保留；统计查询也不一定与列表过滤完全相同。',
    '按 RefNo 类型路由。TQD 进入 MaintainDetail；其他安排打开相应计划详情或操作内容。点检查询是历史与条件检索入口，不等于仅列未安排事项。',
    '详情读取设备、周期、点检类型、历史派工、计划、报告及标准工时，按角色和派工状态决定操作。派工提交带工程师、日期、工时、财务项目与备注。',
    '点检详情可联查计划与报告，并进入正式派工执行链。共享报告要以原 RefNo 读取内容与附件；不能把不同页面自己的 ID 当作报告键。'
  ],['RefNo：TQD 等事项类型','SApparatusID：设备履历','派工时间 NULL：待安排'],['05-plan','07-execution','17-documents'],['待移植/TQM/home/BlackBoardBrowse.html:639','待移植/TQM/dispatch/MaintainDetail.html:659']),

  c('04-crm','CRM 客户设备与资源维护','CRM',['crm/CRMBrowse.html','crm/CRMDetail.html'],[
    ['查找客户设备','区域、负责人、关键词','frontend'],['设备与同院资源','医院、人员、采购、科室','frontend','设备标识'],['编辑资源或目标','按对象检查输入','backend','选择业务动作'],['保存对应业务表','设备、资源、目标记录','database','分别落库'],['写客户变更履历','记录变更内容与人员','backend','保存副作用'],['计划和商机跟进','电话、碰单、新计划','external','接续客户工作']
  ],[
    'CRM 以设备为主要入口，设备号前八位用于若干同院关联。医院、第三方、人员、科室、采购和设备分别是不同对象，不能用一个设备更新接口覆盖全部内容。',
    '总目标与阶段目标有独立历史表，未完成目标按 CompleteDate IS NULL 查询；计划申请取对应设备最新目标。目标变更、完成与取消影响后续目标和计划展示。',
    '设备详情可从曝光记录、厂家安装及有效合同补齐部分空值；旧代码中也存在别名不一致的分支，不能把所有显示空值均认作有效业务设计。',
    '电话记录和碰单写 CustomerVisitTable，PlanStatus=结束，RefNo 为类别文字，不是全库唯一号。新增阶段目标时写 TargetPeriodicalTable，并记客户更新履历。',
    '人员的 H4A/H5A/H20A 是旧 SELECT 显示别名，物理列为 H4/H5/H20。页面到保存的映射需要保留；资源更新日志与原录入信息也属于业务追溯内容。'
  ],['SApparatusID：设备','设备号前8位：部分同院关联','CustomerVisitTable.ID：唯一计划记录'],['05-plan','06-funnel','18-pricing'],['待移植/TQM/crm/CRMDetail.html','待移植/tools/HandlerT.ashx']),

  c('05-plan','计划申请、审批与业务跟进','CRM',['apply/VisitPlanApply.html','audit/VisitPlantobeAudit.html','crm/VisitPlanBrowse.html','crm/VisitPlanDetail.html','dispatch/VisitPlanDetail.html'],[
    ['创建设备计划','目标、计划日、阻碍、措施','frontend'],['唯一性检查','本人同日与进行中计划','backend','提交前检查'],['经理审批','公司意见与审核日期','security','进入待审'],['计划详情跟进','派工、小结、目标、F/P','frontend','审核后处理'],['派工或客户记录','按来源保存关联字段','database','选择跟进动作'],['计划结束与履历','结果、状态、关联任务','external','完成跟进']
  ],[
    '计划读取 TargetGeneralTable 和 TargetPeriodicalTable 最新目标。显示“现状执行 / 未来执行”对应数据库“进行中 / 未来”；状态文案不是可任意替换的数据值。',
    '同日查重按录入人姓名、设备、计划日；进行中检查按本人和精确进行中状态。保存 CustomerVisitTable、阶段目标与 SaledApparatusMessageUpdateTable；旧最终保存中的部分查重代码已注释，不把前端检查描述为数据库唯一约束。',
    '待审需要 CloseDate、AuditDate、RefNo 未填写，排除结束/取消。GM、M/AS及普通录入人列表范围不同；经理动作资格单独判断。审核后写意见/审核人/时间并通知申请人。',
    'dispatch 与 crm 两个 VisitPlanDetail 的派工副作用并不相同：dispatch 来源公司意见会写“同意”并通知经理；CRM 来源含财务项目选择。图中保留来源差别，不假定共享页面自动等价。',
    '详情还可写小结、目标与 F/P，创建正式派工后接入 STD 执行链。电话/碰单等重复 RefNo 必须用计划 ID 区分；同院历史的计划ID与设备ID要共同保持原记录上下文。'
  ],['CustomerVisitTable.ID','PlanStatus：进行中/未来/结束/取消','RefNo 与 SApparatusID'],['04-crm','06-funnel','07-execution'],['待移植/tools/HandlerT.ashx:1795','待移植/tools/HandlerU.ashx:1250','待移植/TQM/dispatch/VisitPlanDetail.html']),

  c('06-funnel','Funnel 商机与计划闭环','CRM',['crm/FunnelBrowse.html','crm/FunnelDetail.html'],[
    ['计划详情新增 F/P','服务需求与销售机会','frontend'],['Funnel 查询','目标月、状态、设备、业务员','frontend','形成商机'],['编辑资格与必填','录入人或 M/AS','security','打开目标记录'],['保存商机状态','概率、金额、方案、合同','database','提交修改'],['登记客户更新日志','状态原因和修改记录','backend','同步追溯'],['同院商机历史','保留目标ID和设备ID','external','继续跟进']
  ],[
    '新增 F/P 来自计划详情；独立 FunnelDetail 以编辑已有商机为主。FunnelPipelineView 查询，SIMENSPipelineTable 保存；不能据独立详情没有新增按钮认定全系统无新增。',
    '旧编辑资格为录入人或 M/AS，列表范围另按全国/负责区域/业务员分支处理。九项必填涵盖业务选项、目标与合同信息；延迟/取消要求原因，恢复正常清空不适用原因。',
    '保存内容包括服务类型、级别、概率、进单月、金额、完成方式、合同起止与金额、客户需求、方案、状态、原因和备注，并写客户更新履历。',
    '同院历史根据设备前八位查询，点开记录必须携带该历史自己的 PipelineId 与 SApparatusId。目标月是日期语义，不能依赖 SQL 默认日期文本格式进行模糊匹配。'
  ],['PipelineId','SApparatusId','SIMENSPipelineTable','SaledApparatusMessageUpdateTable'],['04-crm','05-plan','09-contract'],['待移植/TQM/crm/FunnelDetail.html:599','待移植/tools/HandlerT.ashx:3125']),

  c('07-execution','派工执行、报告与关闭','服务派工',['dispatch/DispatchBrowse.html','dispatch/DispatchDetail.html','home/RealtimeEngneer.html','home/RealtimeBusiness.html'],[
    ['未到达或未完成','正式派工与人员范围','frontend'],['旅途和到达登记','出发、到达、工时联动','backend','进入任务'],['工作与报告填写','分类、解决方案、附件','frontend','现场处理'],['技术关闭','故障解决、业务完成日期','database','保存技术结果'],['收费或不收费提交','费用、原因、部品处置','backend','后续结算'],['关闭与台账查询','确认状态、历史任务','external','按条件关闭']
  ],[
    'STD_Table 的 DsipatchStatus、CloseDate、到达记录、工时记录和技术关闭不是同一状态。列表包含未到达、未完成和按条件查历史，工程师与商务实时出差也各有范围。',
    '旅途出发复用同日未到达记录，旅途完成找最新未到达记录，并写工作日历和相关通知。到达联动工时使用同 RefNo 的旧去重条件；工时包括开始结束、安装工作内容及相关通知。',
    '报告使用 service_report、报告分类字典和 ServiceReport_AttachFileTable。标准工时与经理建议工时不同；报告的故障、解决方案、备注、状态与附件都要可追溯。',
    '技术关闭除 STD 外，还涉及 ServiceTable/NonServiceTable 完成日期、安装表和设备到期信息以及安装验收履历。旧修改存在距 SolvedDate 小于24小时的窗口。',
    '旅途、到达、工时、技术关闭和收费有各自通知。工程师部品签收、使用、返回走部品链；费用确认和普通关闭依赖各自状态，不应画成技术关闭后自动全部结清。'
  ],['STD_Table.RefNo','DsipatchStatus / CloseDate','ServiceTable / NonServiceTable','service_report'],['08-charges','12-parts-stock','15-reimburse','17-documents'],['待移植/TQM/dispatch/DispatchDetail.html','待移植/tools/HandlerU.ashx:2902']),

  c('08-charges','收费提交与区域财务确认','财务',['audit/ChargestobeAudit.html','audit/NoChargestobeAudit.html','finance/ChargesBrowse.html','finance/ChargesDetail.html'],[
    ['派工费用或新增 SFD','人工、差旅、部品等金额','frontend'],['收费状态与明细','SF / DD / JS / WS','backend','填写金额与备注'],['区域确认','权限、金额、待定、销账','security','收费审核'],['财务确认','先核对区域确认','security','满足前置条件'],['收费台账','责任人、设备、关联、履历','database','保存确认结果'],['开票与款项跟踪','由收费来源进入开票','external','SF来源']
  ],[
    '收费可由派工费用提交，也可在收费台账独立新建 SFD。记录设备、财务项目、责任人、四类费用、部品售价和更新履历；单号和收费表 ID 是不同键。',
    '不收费走 STD 的无收费原因、提交人和确认人分支，不应无条件创建收费单。无收费审核写 STD 确认人和日期，旧此确认本来没有结果通知。',
    '修改已提交金额时，旧流程清理经理、财务及 STD 确认字段，使新金额重新进入审批。收费审核可能只保存更改而没有完成审核，页面要区分这两种结果。',
    'DD 待定、尚未销账部品、财务缺少区域确认等条件会阻止真正审核。区域与财务使用不同角色范围；详情快捷确认的行为需与专门审核页分别核对，不能假定两个入口约束相同。',
    '收费明细关联的提交/发票履历以设备查找；部分旧履历仅展示内容，没有详情导航。收费 ID、合同 ID 与附件 Contract_ID 不可互换。'
  ],['ShouFeiDanTable.ID','RefNo / SFD单号','Manager_confirm / Finance_confirm','STD_Table.确认人'],['10-invoice','12-parts-stock','09-contract'],['待移植/tools/HandlerU.ashx:1504','待移植/tools/HandlerU.ashx:1600','待移植/TQM/finance/ChargesBrowse.html'],[[1,'无收费确认','STD原因和确认信息','security','不收费']]),

  c('09-contract','合同、采购与付款','财务',['finance/ContractBrowse.html','finance/ContractDetail.html','audit/ContracttobeAudit.html','finance/PurchaseBrowse.html','audit/PurchasetobeAudit.html','finance/PaymentBrowse.html','audit/PaymenttobeAudit.html'],[
    ['合同查询与待审核','客户、设备、金额、项目','frontend'],['合同审批流转','当前审核人与特例资格','security','选择待审合同'],['已审合同详情','合同、附件、发票、关系','frontend','审批完成'],['付款申请','收款户名、账户、金额、期限','database','合同发起'],['付款审核与记录','当前审核人处理并通知','security','提交审核'],['付款台账','申请及付款信息查询','external','保存结果']
  ],[
    '合同待审来自 ContracttobeAuditView，审核写 ContractAuditTable 并推进下一审核人。正式审核检查指定审核人或旧特例账号；财务项目修改也有自己的动作限制。',
    '合同详情的开票入口要求合同审批完成。付款申请实际调用 HandlerF.PaymentSave，保存金额、付款类型、截止日、收款信息、关联号与备注，随后进入付款审核和查询。',
    '合同关联由 ContractRalationTable 维护双向关系，支持新增和解除；它不是只在收费侧选择合同。合同附件按 Contract_ID 与 Source 关联，不能用收费ID碰巧相等来读取。',
    '采购审核是独立分支，读取当前审核人与采购信息，审核结果进入采购台账；采购与付款不能因为同在合同后续就被强行画成每单必经的串行流程。',
    '旧采购查询和付款查询中的部分新增/详情按钮原为“完善中”；旧合同 Sumbit 和部分复核 handler 也不完整。图仅把已找到实际保存方法的合同付款、关联与审核画成有效动作。'
  ],['保修合同.ID','ContractAuditTable','ContractRalationTable','付款关联 RefNo_ID'],['10-invoice','08-charges','20-identity'],['待移植/TQM/finance/ContractDetail.html:831','待移植/TQM/finance/ContractDetail.html:940','待移植/tools/HandlerH.ashx:784'],[[2,'采购审批与台账','独立采购记录及审核','security','采购分支']]),

  c('10-invoice','开票、到款与认领','财务',['finance/ReceiptApply.html','finance/ReceiptBrowse.html','finance/IncomeBrowse.html','finance/ClaimBrowse.html','finance/InvoiceBrowse.html'],[
    ['收费或已审合同','SF / HT 来源及原记录ID','frontend'],['开票申请','单位、内容、项目与金额','frontend','来源键'],['发票与尾款查询','申请、开票、已收、未收','database','保存申请'],['到款选择与认领','选择 HT / SF / FP','frontend','关联款项'],['保存认领明细','FP解析回原收费或合同','database','校验与认领'],['认领查询和汇总','金额、来源、认领人','external','形成台账']
  ],[
    'ReceiptApply 以 HT+合同ID 或 SF+收费来源标记进入，保存 Receipt_ApplyTable；ReceiptApplyBrowView 展示申请及开票履历。来源前缀、来源记录ID和发票自己的ID都需保留。',
    '到款查询来自 FinanceIncomeTable/View，认领保存 FinanceIncomeClaimTable。可按合同 HT、收费 SF 或发票 FP 选择；FP 分支先读取 fp_source/source_ID 转回原业务对象。',
    '未收金额在不同旧分支存在 SUMMARY、WEIKUAN、fp_weikuan 与 IncomeAmount 口径。认领候选原条件含 WEIKUAN-IncomeAmount>0 和开票日期门槛，不能把任一视图字段一律当尾款。',
    '认领查询旧详情按钮本来是占位，不补画领用编辑删除。并发余额、汇总视图和金额精度要依生产数据库定义再验证，静态图不代表已检查实际财务账。',
    '数电发票 InvoiceBrowse 是独立 eInvoiceTable 票据录入与管理：新增、附件上传、票面预览、内容和状态维护。它与由合同/收费发起的开票申请是不同业务对象。'
  ],['Receipt_ApplyTable.ID 与 source_ID','FinanceIncomeTable.ID','FinanceIncomeClaimTable','eInvoiceTable'],['08-charges','09-contract'],['待移植/tools/HandlerF.ashx:442','待移植/TQM/finance/ReceiptApply.html','待移植/TQM/finance/InvoiceBrowse.html']),

  c('11-parts-apply','部品申请与多级审批','部品',['apply/PartsApply.html','audit/PartsApplytobeAudit.html'],[
    ['选择本人有效派工','排除不适用类型及待出库','frontend'],['部品与收货信息','申请篮、数量、附件、方式','frontend','添加部品'],['首级审批','区域经理与业务资格','security','提交审核'],['后续审批节点','按类型、保修范围选择','security','同意后推进'],['申请审批结果','主单状态与审核履历','database','结束或拒绝'],['库房出库接续','申请人及库房通知','messagebus','同意完成']
  ],[
    '部品申请从本人派工列表选择，排除 TQV、TQR 和含斜杠协同单，并检查同 RefNo 尚未出库申请。支持检索或手工录入部品号、名称、数量、收货人地址电话、希望日期和自提。',
    '主单 PartsApply_MainTable、明细 PartsApply_DetailTable 以 AppID 关联；申请附件需上传文件并建立附件记录，前端本机路径不是可共享文件。',
    '旧当前分支：非 TQW 首审找区域 PartAudit=1 经理，次审为指定部品负责人，部分全保/标准保/金牌保/白金保存在第四审核人。M 或 TP 有处理资格，第三节点另要求 M。',
    '审核写当前序次的结果、意见、审核人和日期，并更新主单状态；推进时更新下一节点提交时间并通知下一审核人。终审通知申请人和库房相关人；拒绝通知申请人。',
    '旧2026-03-24创建规则省去第三节点，而旧推进仍按第二找第三、无第三即结束，可能令第四节点悬置。此处在图上属于待确认的旧矛盾，不绘制一个不存在的自动跳转作为既有事实。'
  ],['AppID：申请主明细','RefNo：派工','审核序次 / 已审核 / 提交时间'],['12-parts-stock','07-execution'],['待移植/tools/HandlerPart.ashx:1120','待移植/tools/HandlerU.ashx:1328'],[[2,'拒绝并通知','终止本次审批接续','security','不同意']]),

  c('12-parts-stock','库存、发货、使用与返库','部品',['part/PartStockBrowse.html','part/PartDetail.html','part/PartsDeliverBrowse.html','part/PartsDeliverDetail.html'],[
    ['库存或已批申请','库存部品、申请明细','frontend'],['出入库与发货','库房、数量、物流、流转单','backend','办理库存动作'],['工程师签收和使用','签收、售出、返回类型','frontend','实物流转'],['返回库房','填写返回信息和物流','backend','需返回部品'],['仓库收货与销账','原返、良返、DOA等分支','database','实物收货'],['库存和流转闭环','库存数量、阶段和履历','external','同步结果']
  ],[
    '库存查询可按七类条件组合与关键字检索；详情含部品基本信息、价格、数量、履历、附件、主图。佳能部品价格和技术 FRU 资料不等于库存。',
    '旧有 PL/PS/PR/PM 等出入库类型，对 PartsStockTable、PartsStock_DetailTable 写数量与来源。申请明细、库存名称/批次和流转明细使用不同主键，不能只保留显示的部品号。',
    'PartsDeliver_MainTable/DetailTable 记录发货、签收、使用、返回和收货阶段。工程师在派工页的签收/使用/返回只是中间一段，不能代替库房发货和最终收货。',
    '原返、良返、DOA等类型影响销账和库存回补；未返库部品View支撑按阶段追踪。相关未销账状态又会影响收费审核，物流链与财务链在此交叉。',
    '附件以旧 TID/Type 等契约关联，编辑、删除和设主图有独立资格；旧某些财务按钮依赖外部脚本，未确认实现的部分不画成已验证动作。'
  ],['AppDetailID / NameID','PDDID：流转明细','PartsStock_DetailTable','PartsDeliver_DetailTable'],['11-parts-apply','13-parts-repair','08-charges'],['待移植/TQM/part/PartDetail.html','待移植/TQM/part/PartsDeliverDetail.html','docs/小程序与旧系统逐页业务差异审查-2026-09-06.md:853']),

  c('13-parts-repair','部品维修与过程追溯','部品',['part/PartsRepairBrowse.html','part/PartsRepairDetail.html'],[
    ['部品维修查询','部品号、序号、状态、日期','frontend'],['维修基础档案','外观、故障、检测、分析','frontend','打开维修记录'],['填写维修过程','维修日期、内容与结果','backend','新增或编辑'],['保存基础和过程表','独立PRID与过程记录','database','保存'],['查看过程与日志','修复结果、起止日期、修改','frontend','重读履历'],['关联流转对象','PDDID追到原流转部品','external','保持原对象']
  ],[
    '查询来自 PartsRepairInfoView，详情基础数据来自 PartsRepairBaseInfo_Table，过程列表来自 PartsRepairProcess_Table。不能只显示库存卡片代替整个维修档案。',
    '基础记录包含部品名、部品号、序列号、验证码、备注、关联 PDDID、故障、外观、检测、分析、结果及维修起止日期。',
    'RepairInfoSave 按编辑类型更新基础信息；RepairProcessSave 单独新增或修改维修过程、日期和结果。过程详情按本过程主键读取，维修日志与地理记录是另一路关联信息。',
    '该流程追踪部品维修，不等于直接改变客户派工技术关闭。是否由维修结果自动触发具体入库状态，必须以 handler 的实际分支和数据库定义核对，不能凭“修复”文案推断自动回补库存。'
  ],['PRID / PPID','PDDID','PartsRepairBaseInfo_Table','PartsRepairProcess_Table'],['12-parts-stock'],['待移植/TQM/part/PartsRepairDetail.html:592','待移植/TQM/part/PartsRepairDetail.html:686','待移植/TQM/part/PartsRepairDetail.html:708']),

  c('14-leave','休假申请、审核与日历','人事',['hr/LeaveApplyBrowse.html','audit/LeaveApplytobeAudit.html','hr/LeaveBrowse.html'],[
    ['休假额度和申请','年度、假别、天数、开始日','frontend'],['按岗位选审核链','首审中、后续未审批','backend','提交申请'],['指定审核人处理','意见、假别、日期、天数','security','审核'],['终审同意','申请状态与审核履历','database','逐级完成'],['生成工作日历','按休假日期写入日历','backend','同意副作用'],['余额与休假查询','已休、待休、取消、结束','external','查询汇总']
  ],[
    'HRLeaveApplyTable 保存申请，AuditTable.source=leaveApply 记录审批节点，附件通过 BasicAttachFileTable 的 TID+Type 关联。额度维护来自 HRLeaveTable，与申请主表不同。',
    '岗位选择审核链：TE到TM/AM、SR到SM、AS到AM、PD到PM/指定负责人、FD到FM/指定负责人，其他管理岗位有特定上报分支，首审缺失还存在旧指定兜底人；实际人员以旧匹配结果为准。',
    '审批限定当前指定审核人；旧审核可以调整假别、天数与开始日期，终审同意写申请结果并生成 SC_CalendarTable 休假日历，通知申请人。',
    '本人待休且审批中的修改、休假中的提前结束、取消和已休状态有不同动作限制。旧修改主表和提前结束脚本有历史缺陷，不能把新版本的“修改后重审”画为旧有效流程。',
    '余额公式沿旧业务为年假+放射假+换休-已休事假，并非所有假别都扣这一个余额。已休年度字段与跨年归属需核真实表/视图，提前结束是否清理已有日历不能凭申请状态变化推定。'
  ],['HRLeaveTable：额度','HRLeaveApplyTable：申请','AuditTable source=leaveApply','SC_CalendarTable'],['15-reimburse','19-collaboration','20-identity'],['待移植/TQM/hr/LeaveApplyBrowse.html','待移植/TQM/audit/LeaveApplytobeAudit.html','待移植/tools/tqaj.ashx:1364'],[[2,'拒绝与结果通知','申请不进入同意日历链','security','不同意']]),

  c('15-reimburse','报销、换休与休假额度','人事',['dispatch/ReimburseBrowse.html','dispatch/ReimburseDetail.html','hr/SwapLeaveBrowse.html'],[
    ['报销查询和填写','派工、费用、补贴、借款','frontend'],['报销金额计算','半天天数与预借旅费','backend','填写明细'],['报销确认','按记录及角色操作','security','核对提交'],['换休记录接续','姓名转login、日期、天数','database','换休联动'],['换休维护与撤销','节假日、理由、关联派工','backend','按规则更新'],['休假余额汇总','正常换休进入额度视图','external','年度统计']
  ],[
    '报销查询按角色范围、人员、日期和派工等条件读取明细与统计。GM/GS/FD全国，M/AS区域等旧分支不能统一扩大为经理全国。',
    '各类补贴天数允许小数，需保留半天；费用合计应扣预借旅费。报销与派工、人员和换休关联，天数精度不是纯显示问题。',
    '换休按节假日日历依次判断：法定节假日3天、adjusted调休1天、changed已调休须理由、周末1天、普通工作日须理由。',
    '批量维护按 login+日期+normal 状态找已有换休记录，存在则改、不存在则新增；编辑/撤销保存状态和修改痕迹。M/S/FD维护资格与普通查询资格不同。',
    'HRLeaveView.sDays 等汇总是否排除已撤销换休依赖视图定义。旧报销打印目标文件未在基准提供，图不宣称已经可以打印。'
  ],['baoxiao','HRSwapLeaveTable：login+swapDate','HolidaysTable','HRLeaveView.sDays'],['14-leave','07-execution'],['待移植/TQM/dispatch/ReimburseDetail.html','待移植/tools/tqaj.ashx:1437']),

  c('16-technical','错误码、FRU 与技术查询','资料',['document/CANONXCBrowse.html','document/Mx16Browse.html','document/AccessCodeBrowse.html','document/HologicErrorBrowse.html'],[
    ['选择设备资料类别','XC、MX16、Access、Hologic','frontend'],['输入代码或筛选项','位置、型号、关键词、类别','frontend','按设备分型'],['按对应规则解析','关键字优先或位置解码','backend','执行查询'],['读取专用码表','错误码、FRU、停产替代','database','匹配字段'],['完整技术说明','原因、措施、描述、标志','frontend','展示结果'],['关联流程图或部品资料','读取文档、指导排障','external','按有无文件分支']
  ],[
    '佳能42KW：位置9到18对应页面1到10，按错误码字符匹配；3F为正常。72KW：记录码取前13位，跳过F，其余按位置和HexCode匹配，过滤无效码；关键字有优先分支。',
    'MX16包含错误码双语原因与措施、EOL停产替代、FRU技术数据三套查询。Access包含错误码和 FRU 两类；关键字非空时按原多字段OR搜索。',
    'Hologic 按组、Lookup、显示String和关键字查 HOLOGICErrorTable，展示曝光中止/阻止、内外清除、重发、服务、故障、SN等标志与推荐措施。',
    '技术页面是资料查询，不执行设备控制，不办理库存出入库。flowchart等资源地址可能是相对URL；真正打开要保留完整路径及资源部署条件。'
  ],['xcerror_Table / XcErroeLogSpellman72Table','Mx16ErrorListTable / MX16_FRU_LIST','AccessErrorCodeTable / AccessCT_FRU_List_v08','HOLOGICErrorTable'],['17-documents','12-parts-stock'],['待移植/TQM/document/CANONXCBrowse.html:347','待移植/TQM/document/Mx16Browse.html:609','待移植/TQM/document/HologicErrorBrowse.html:308']),

  c('17-documents','手册、FSM、报告与公司文档','资料',['document/ManualBrowse.html','document/FSMBrowse.html','document/ReportBrowse.html','document/DocumentBrowse.html'],[
    ['选择资料入口','手册、FSM、报告、公司文档','frontend'],['目录或条件检索','品牌、型号、日期、关键词','frontend','进入资料类别'],['读取目录或业务源','静态文件及不同资料视图','database','查询'],['资料详情与附件','按完整文件目标及记录键','frontend','打开结果'],['记录报告阅读','仅报告库的阅读动作','database','报告附件分支'],['打开资料文件','PDF查看与关联文档','external','文件目标']
  ],[
    '维修手册为静态目录，共330个文件目标，按品牌、模态、设备和分类展开；完整文件名可能含 &、空格和版本号，目录条数一致不等于目标一致。',
    'FSM 读取 FSMCT_Table，含编号、主题、型号、类别、位置、发布日期和部品号；旧默认最近20条。公司文档来自 DocumentView，默认最近10条，正常/作废Cancel/失效Lose及生效失效日期有专门过滤。',
    '报告资料库读取 ServiceReportView、service_report、ServiceReport_AttachFileTable，按 RefNo 关联内容和附件，阅读写 ServiceReport_ReadTable。旧默认最近10条，资料库无额外派工区域限制。',
    '报告阅读记录是报告库的分支，不是手册/FSM/公司文档都要新增阅读记录。资料库的全国阅读与业务派工详情权限不能混为一谈。',
    '下载依赖实际Upload文件、PDF查看器和URL编码，静态源码只能证明目标地址与调用；没有访问文件服务器验收部署。旧公司文档本页不提供上传删除，不补造文档管理能力。'
  ],['ServiceReportView → RefNo','ServiceReport_ReadTable.ArticleID','FSMCT_Table.location','DocumentView.FileID'],['07-execution','16-technical'],['待移植/TQM/document/ManualBrowse.html','待移植/TQM/document/ReportBrowse.html:673','待移植/TQM/document/DocumentBrowse.html:245']),

  c('18-pricing','保修、人工与部品报价','资料',['crm/UIPriceBrowse.html','crm/PhilipsPriceBrowse.html','crm/SIMENSPriceBrowse.html','part/canonPartsBrowse.html'],[
    ['选择报价体系','联影、飞利浦、西门子、佳能','frontend'],['型号和服务筛选','BU、类别、合同或人工','frontend','按品牌'],['读取对应价表','年份、价格类型分别取源','database','查询价格'],['按旧公式折算','折扣、服务方式与明细','backend','有计算的分支'],['比较完整价格条件','币种、次数、保养、部品','frontend','查看报价'],['客户方案参考','支持目标与商机判断','external','人工参考']
  ],[
    '联影2022用 UI_PriceTable，2024用 UIPrice2024s；BU、型号、类别、服务类型和两年版矩阵不能混用。DR按次人工2次起、单次人工加保养等表头是报价条件的一部分。',
    '飞利浦包含 CSA 与战略部品价格，按旧页面实际 CutOff 字段计算折后价；西门子区分合同价格与不同人工价格映射。',
    '佳能 canonPartsBrowse 查询价格和描述；库存数量及库存详情属于另一条链。报价结果可供业务判断，但未确认自动生成合同或订单的动作，因此末端为人工参考。',
    '不同版本金额、币种、单位、服务覆盖、是否含人工/部品都应随结果保存展示语义，不只搬迁一个最终价格数字。'
  ],['UI_PriceTable / UIPrice2024s','CutOff：旧页面折扣字段','品牌价表与库存源分离'],['06-funnel','09-contract','12-parts-stock'],['待移植/TQM/crm/UIPriceBrowse.html:613','待移植/TQM/crm/PhilipsPriceBrowse.html','待移植/TQM/crm/SIMENSPriceBrowse.html']),

  c('19-collaboration','公告、人员、位置与工作日历','协同',['home/Announcement.html','home/Announcement20260307.html','home/Directories.html','home/PersonalInfo.html','home/calander.html','home/getlocation.html','home/DiligentiaOfficeAddress.html','home/Help.html'],[
    ['员工工作入口','公告、通讯录、日历、位置','frontend'],['选择对象和动作','收件人、员工、日期、位置','frontend','进入分支'],['对应内容读写','公告附件、头像、日历事件','backend','各自保存'],['业务记录与关联','已读、地点、人员、事件','database','记录结果'],['消息与邮件队列','公告等需通知的动作','messagebus','通知分支'],['协同记录查询','公告详情、日历、办事处','external','内容可追溯']
  ],[
    '公告支持列表、详情、已读、附件、发布与收件范围。默认本人收件，高级检索另有区域/All分支；发布可不抄送自己。旧邮件队列写 SendType=定时，写入不等于已经送达。',
    '通讯录可按姓名、部门、职务及电话等字段找人，再打开 PersonalInfo?login。本人档案、其他员工档案及头像更新资格须区分；不在图中暴露真实个人数据。',
    '工作日历可查询并维护事件，页面主动定位、保存经纬度并反查地址。独立我的位置、工程师/商务实时出差和日历定位有不同业务用途。',
    '日历还接受旅途、工作和休假等其他业务写入，因此从日历删除/变更的语义不能代替原业务单变更。办事处为地址/联系人信息，帮助页为静态栏目和资源链接。',
    'Announcement20260307.html 是目录内日期版本，主首页实际指向 Announcement.html；本图将它登记为历史文件，未把其行为与当前入口叠加成双重通知流程。'
  ],['SC_CalendarTable','LocationTable','SendMessageTable / SendMailTable','login：员工档案对象'],['14-leave','07-execution','20-identity'],['待移植/TQM/home/Announcement.html','待移植/TQM/home/calander.html:396','待移植/TQM/home/Directories.html:166']),

  c('20-identity','登录、数据范围与操作权限','协同',['page-login.html'],[
    ['登录或业务深链','login、密码、原页面地址','frontend'],['员工账号校验','正式/试用、密码摘要','security','LoginCheck'],['保存身份字段','角色、区域、部门、姓名','database','登录成功'],['页面列表范围','全国、所在区、负责区、本人','backend','进入业务页'],['动作资格判断','经理、财务、指定审核人等','security','执行命令'],['保存与续期返回','业务结果、原目标、超时','external','按当前分支']
  ],[
    'LoginCheck 读取 HRPersonalInfoTable，仅正式或试用员工通过密码校验后登录。旧前端保存 login/name/Authority/area/myarea/department 等字段，登录守卫以240分钟为闲置阈值并在访问时续期。',
    '未登录深链保存 currentUrl，成功可恢复；已有登录但过期分支会删除原地址，不能把所有过期场景都描述为支持恢复。',
    'Authority 为旧页面实际字符串规则，GM、M、AS、FD、TP、PM等在不同页面承担不同含义；很多 indexOf(M) 是子串匹配，不能自行解释成正式角色继承树。',
    '入口可见、列表数据范围、详情读取、写命令资格四层分别判断。指定审核人可跨区的场景不能再被通用区域条件挡住；某页全国查询也不表示该页任何人都能保存。',
    '旧系统部分SQL条件由客户端拼接，写接口的二次校验分散。图描述实际条件来源，不把旧系统画成已具备集中RBAC或全面服务端鉴权。'
  ],['Authority / area / myarea / department','login 与 name 不可混用','currentUrl / loginDate'],['00-overview','01-service','09-contract','14-leave'],['待移植/tools/tqaj.ashx:124','待移植/tools/checkLogin.js:19','待移植/TQM/page-login.html:126'],[[1,'拒绝或重新登录','无效账号、状态或会话','security','校验失败']]),

  c('21-shukun','数坤工单接单与派工','服务派工',['dispatch/ShuKunSWOBrowse.html'],[
    ['数坤工单查询','SWO、计划日期、状态、附件','frontend'],['接单或拒单','互斥字段与处理意见','backend','接收工单'],['选择工程师派工','派工日期、备注、编号','security','接单后安排'],['创建正式业务记录','受付、在线、Service、STD','database','正式派工'],['派工执行','旅途、工时、报告、费用','frontend','TQS等RefNo'],['数坤状态与通知','工单记录和任务双向追踪','messagebus','保存后查询']
  ],[
    '旧默认列表为全国、计划日前4天至后7天等条件；接单与拒单分别维护字段，切换时清理互斥状态并通知后续相关人员。',
    '数坤派工不是只改 ShuKunSWOTable。旧正式派工同时创建 CallCenterReceiptTable、OnlineSupport_ServiceTable、ServiceTable、STD_Table，并保留对应工单与正式 RefNo 关联。',
    '备注、工程师、计划/派工日期、接拒单信息与附件都属于工单内容；用户选择的工单ID不能被当作正式派工 RefNo。',
    '正式任务接入与普通维修相同的执行、报告、收费及部品链。第三方系统的回调、实际消息发送和仓库外服务未提供完整源码，图不补画自动同步成功。'
  ],['ShuKunSWOTable.ID','SWO / TQS RefNo','CCNo / Service / STD'],['01-service','07-execution','08-charges'],['待移植/TQM/dispatch/ShuKunSWOBrowse.html','docs/小程序与旧系统逐页业务差异审查-2026-09-06.md:1517']),

  c('22-scoring','报告提交与派工评分','服务派工',['dispatch/DispatchScoreBrowse.html','dispatch/DispatchScoreDetail.html'],[
    ['派工评分查询','报告状态、评分状态、BU','frontend'],['打开派工与报告','工程师、故障、报告内容','frontend','RefNo'],['选择评分分支','技术、经理等原评分项','security','按角色'],['填写分项与评价','原评分表及报告字段','database','保存评分'],['按原口径统计','工程师、tech、ZHF等','backend','汇总'],['评分履历与结果','已评、未评、报告跟进','external','查询与复核']
  ],[
    '评分查询区分是否提交报告、技术评分、经理评分及 BU 等条件；“有评分日期”不能代替“报告已提交”。',
    '旧评分详情有不同评分分支，保存 service_report 和评分表分项、评分人及评价，不是只向 DispatchScoreView 写一个总分。',
    '统计按原工程师 RequesterBy 及 tech/ZHF 等字段计算；区域 Area 或 Worker 的任意分组不等价。权限、分项可编辑条件要按旧详情实际事件分支执行。',
    '评分来源于任务和报告，但不自动代表技术关闭、费用确认或财务结清；这些状态在不同业务链上分别维护。'
  ],['RefNo','service_report','DispatchScoreView','RequesterBy / tech / ZHF'],['07-execution','17-documents'],['待移植/TQM/dispatch/DispatchScoreDetail.html','docs/小程序与旧系统逐页业务差异审查-2026-09-06.md:1488'])
];

chapters.push(
  c('23-einvoice','数电票据上传与维护','财务',['finance/InvoiceBrowse.html'],[
    ['数电票据查询','本人、票号、状态、日期','frontend'],['新增或打开票据','同页详情弹窗','frontend','选择操作'],['上传文件与识别','图像二维码及人工补录','backend','选择票据文件'],['保存票据信息','票号、金额、归属、状态','database','SaveInvoice'],['维护和预览','修改状态、说明与票面','frontend','读取原ID'],['列表重新展示','票据内容与附件路径','external','保存结果']
  ],[
    'InvoiceBrowse 同页提供查询、新增、详情、上传和编辑；默认查询本人最近10条，并按票号查重。',
    '上传返回文件路径，图像分支尝试识别二维码并回填票号、代码、金额和开票日期，随后由表单提交实际票据信息；不能把上传成功等同于票据记录已保存。',
    'SaveInvoice保存InvoiceType、InvoiceNo、InvoiceCode、InvoiceAmount、InvoiceDate、InvoiceOwner、Prints、Status、Purchaser、Remarks、R_Remarks、FilePath及旧状态。',
    '这是数电票据资产的管理；不自动创建收费来源的Receipt_ApplyTable，也不自动产生到款认领。'
  ],['eInvoiceTable.ID','FilePath / FileName','R_Status / R_ID'],['10-invoice','15-reimburse'],['待移植/TQM/finance/InvoiceBrowse.html:719','待移植/TQM/finance/InvoiceBrowse.html:890']),
  c('24-parts-finance','部品成本核销与财务确认','部品',['part/PartsDeliverDetail.html'],[
    ['流转详情财务区域','成本、核销说明、人员','frontend'],['库房核销方法','界面事件接线待确认','backend','接口能力'],['写核销记录','新增或更新VerifyTable','database','保存核算成本'],['财务确认方法','界面按钮接线待确认','backend','接口能力'],['写确认和操作日志','财务人员、日期、成本履历','database','更新原核销ID'],['流转和库存履历','详情展示核销与确认信息','frontend','重新读取']
  ],[
    'PartsDeliverDetail存在财务核销区域和财务确认按钮；本基准未确认所有按钮与外部脚本接线。图中的方法间箭头表示后台能力及数据依赖，不代表已经证明用户可完整点击走通。',
    'UpdateStockForFinanceOff按ID新增或更新PartsDeliver_VerifyTable的成本、备注、核销人和时间，同时追加PartsStock_DetailTable的核销记录和Parts_UpdateTable日志。',
    'UpdateStockForFinanceComfire更新已有核销ID的finance_worker/finance_date及相关字段，并追加财务确认库存履历和修改日志。两个方法都包含事务，但不能据此认定页面会按严格次序调用。',
    '流转页还有DOA使用类型；HandlerPart路由声明故障描述、鉴定、原因、到货、换货和维修图片等方法。本次未在对应文件找到这些DOA方法的完整实现及独立TQM页面，因此登记为源码依赖缺口，不虚构一条已可用DOA审批链。'
  ],['PartsDeliver_VerifyTable.ID','PDDID / PDMID / NameID','verify_worker / finance_worker'],['12-parts-stock','13-parts-repair','08-charges'],['待移植/TQM/part/PartsDeliverDetail.html:205','待移植/tools/HandlerPart.ashx:2055','待移植/tools/HandlerPart.ashx:2113'])
);

export const boundaries = [
  '基准：待移植/TQM 与 待移植/tools；绘制日期：2026-09-07。按当前旧页面和有效处理方法归纳，审查报告只作为可追溯的辅助证据。',
  '箭头表示标注的导航、数据关联、条件流转或副作用。章节中的跨模块链接表示关联业务，不意味着每条业务单都必须经过全部章节。',
  '覆盖旧业务HTML页面清单；第三方库、模板、图标伪HTML、SDK演示不属于旧业务。被引用却未提供的页面、打印目标和外部帮助类明确列为待确认。',
  '没有连接生产数据库，也未执行真实审批、财务、库存或通知写入。视图定义、触发器、默认值、唯一键、文件部署、消息发送消费者仍需运行环境复核。',
  '保留旧系统自身的占位、权限分散和审批跳号等事实；图不是一份新业务设计，也不能用作“迁移已还原”的证明。'
];
