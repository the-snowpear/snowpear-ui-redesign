# 00 · 设计上下文资料包索引

> 来源快照：2026-11-29 当前工作树；索引收口：2026-11-30。交付为Markdown事实资料、去标识结构样例与Home原始资源；不含设计方案、HTML、界面原型或业务源码修改。07与validation后续可在同路径追加终验结果，本索引不预先宣布全包终验通过。

## 1. 项目背景与输入边界

- 用户项目背景是Canon/佳能CT设备维修维保；代码实际覆盖多厂家、多业务域和多种员工能力，不能将其缩成只有Canon CT。真实型号、厂家字典和故障紧急等级只按已采契约解释，不从背景或行业常识补造。
- 角色不是统一RBAC：Authority、department、负责区域、所在区域、姓名/账号、当前审核人、对象归属和固定身份例外分别参与判断；能看入口、能查全国与能写能删必须分开。
- 现场工程师到达/处理中、办公审批、客服受理、库房办理、出差日历等仅是根据功能整理的后续设计输入场景，不是已观测使用环境、访谈结论或使用频次。
- 本包只采集现状与已证实差异。Home是唯一采集代码级视觉的页面；其他04文档纯业务，不继承或评判旧UI。未读旧design-previews作为现状依据，未生成新UI。

## 2. 使用顺序与零源码回查方法

本索引 → [01 Home视觉基因](01-home-visual-dna.md) / [01a代码级样式原文](01a-home-style-reference.md) → [02信息架构与流程](02-ia-and-flows.md) → [03业务实体与数据](03-domain-data-and-enums.md) → 目标04页面文档 → [05来源与覆盖](05-source-map-and-coverage.md) → [06差异与待确认账本](06-gaps-and-open-questions.md) / [06a旧字段动作映射](06a-legacy-field-action-map.md) → [07完整性与验证](07-completeness-and-validation.md)。四份03a分别是[字段契约](03a-field-contracts.md)、[内联契约](03a-inline-contracts.md)、[枚举与转移](03a-enums-and-transitions.md)、[样本目录](03a-sample-catalog.md)；它们是检索补充，不代替逐页可读业务。

1. 先读01/01a及资产清单，掌握当前Home不可违背的颜色、尺寸、字体、图标、条件类、天气图层和动画；不得用遗留未引用图替换现行素材。
2. 再读02确认默认启动Home、无tabBar、菜单、准入/返回、权限范围和真实跨页流。区分页面跳转与共享记录的数据流，不虚构报修→校准→验收。
3. 对照03、字段契约和枚举资料识别准确API键、类型、单位、空值与日期边界。DTO有字段不代表页面有控件，以目标04的启用字段与动作条件为准。
4. 第7节按完整route定位文档；同文档多个route各有独立章节，关联卡/公共字段等包内附录也要读。保留详情Tab、查找、抽屉、附件、确认、撤销、错误及无权限分支，不只看首屏卡片。
5. 样本只用于结构检验和填稿；先看来源/去标识说明，保持跨实体关联一致，不当成实时记录、型号全集或金额/任务比例。
6. 需要确认的旧新冲突保留，不擅自删除字段/动作、统一状态/税率/精度或增加审批门槛。path:line仅证据，资料包说明本身应足以理解，不要求下游访问源码。

## 3. 权威规模与非生产功能分类

| 口径 | 数量/事实 |
| --- | --- |
| 注册页面 | 99 = 主包16 + 18分包内83 |
| Home / 非Home | 1 / 98 |
| 非Home责任 | 派工18 + 目录CRM16 + 备件价格11 + 财务审批25 + 工作台其他28 = 98 |
| 真实组件 | 4，不计页面 |
| 未注册Page / 页面四件套缺失 | 0 / 0 |
| 准入审计分类 | withPageAuth90 + Home/index/登录专用3 + SDK/空日志5 + 天气验收1 = 99 |
| tabBar | 无tabBar/自定义tabBar；Home抽屉是页内锚点 |
| Home关联 | 1本体 + 9关联分包内15页 |
| 旧Web范围 | 对应10个移动Web一级业务目录；PC根74HTML仅源库存，按实际页逐项补源，不把PC类别另加为模块或声称87+74全审 |

### 七个辅助、示例或验收route

- pages/index/index：SDK与旧业务进入页；当前默认启动首项已是Home。
- pages/logs/logs：空生命周期日志占位。
- pages/websocket/websocket：WebSocket示例。
- pages/LivePusher/LivePusher：推流示例。
- pages/QrCode/QrCode：二维码示例，不推导业务扫码流程。
- pages/websocket_signalr/websocket_signalr：SignalR示例。
- pages/Home/WeatherSky/WeatherSky：11天气场景×4时段的本地资源验收，不读业务账号。

另有pages/Other/WechatVerify/WechatVerify与pages/Other/MessageBoard/MessageBoard两个明确暂未开放的注册占位页；不补造认证管理或留言增删改查。99是平台注册数，不是99个生产闭环。

## 4. 核心关注页：真实复杂度，不是虚构频次

- Home：多源待办、入口、定位与天气、身份和初始时序，视觉以01/01a为准。
- 小黑板、点检和派工详情：多历史集合、合同/计划/报告关联、本人执行、来源和区域差异。
- 派工申请、在线受理与数坤：客户设备联动、状态轴、校验和真实写入。
- 备件库存/流转：主单明细、出入库/返库/消账/维修/DOA、附件与对象归属。
- 客户/安装设备详情：宽字段、多关联卡、厂家扩展、首营/编码/附件能力。
- 费用/合同/完整发票详情：金额精度、来源多态、审批、收付、作废重开与子记录一致性。
- 动态审批/休假日历：审核人、岗位、区域、部门和状态的独立条件。

以上仅代表业务复杂面与采集深度。复杂度依据字段、写操作、分支、子集合和权限耦合；**暂无实际使用频次统计**。

## 5. 已产出文件、样本与资产目录

以下只链接本次收口实际存在的产物。第7节与05使用同一份99行权威表，保持路由、中文页名、用途、复杂度与文档链接逐行一致。

| 交付分类 | 实际数量 | 计量边界 |
| --- | ---: | --- |
| 全部文件 | 136 | 含06a；不含仓库外的备份、源码或后续压缩包 |
| Markdown | 89 | 根目录15份 + 04-pages内74份 |
| 04-pages Markdown | 74 | 69份承载route正文，另5份共享字段/关系/采集汇总，不新增页面 |
| JSON | 6 | 5份样本/构建定义 + 1份validation机器审计 |
| Home原始资产 | 41 | 合计1,765,240 B；不是页面或测试样本 |
| Home资料覆盖 | 1 route | 01/01a独立视觉与业务采集，07a独立核验 |
| 非Home模板覆盖 | 98 route / 686节 | 每route独立七节；包括7个辅助/示例/验收和2个未开放占位，不把结构齐全当生产验收 |

03最终口径：**82个固定候选登记组、18个动态字典来源组、84类实体/子实体、254条顶层样本，真实数据库样本0**。固定组不是候选字面量总数；样本为11组35条TestMode结构适配派生与73组219条结构合成。5份JSON中主库是最终填稿依据，另外4份definition是构建输入，不重复计样本。07与validation内容仍可能在原路径更新，本表是文件类别/数量快照，不冻结其他作者报告字节。

[06a旧字段与动作映射](06a-legacy-field-action-map.md)专门收口06附B自动“未唯一匹配”的382个输入（306字段+76动作），不是382项缺陷、用户待决或新增route。分类A303（直接209/响应隐藏22/转独立或源单72）、B非领域包装3、C确定停用/无等价/旧未生效/平台差异73、D旧值链静态不明3，合计382；语义映射完成不等于对应04补丁已全验，也不改变99/98覆盖。06的事实/问题账本可继续在同路径收尾，不在索引固化其尚未定稿的Q数量。

### 5.1 Markdown

- [00-INDEX.md](00-INDEX.md)
- [01-home-visual-dna.md](01-home-visual-dna.md)
- [01a-home-style-reference.md](01a-home-style-reference.md)
- [02-ia-and-flows.md](02-ia-and-flows.md)
- [03-domain-data-and-enums.md](03-domain-data-and-enums.md)
- [03a-enums-and-transitions.md](03a-enums-and-transitions.md)
- [03a-field-contracts.md](03a-field-contracts.md)
- [03a-inline-contracts.md](03a-inline-contracts.md)
- [03a-sample-catalog.md](03a-sample-catalog.md)
- [04-pages/company-browse.md](04-pages/company-browse.md)
- [04-pages/company-detail.md](04-pages/company-detail.md)
- [04-pages/crm-browse.md](04-pages/crm-browse.md)
- [04-pages/crm-detail-fields.md](04-pages/crm-detail-fields.md)
- [04-pages/crm-detail.md](04-pages/crm-detail.md)
- [04-pages/crm-funnel.md](04-pages/crm-funnel.md)
- [04-pages/crm-visit-plans.md](04-pages/crm-visit-plans.md)
- [04-pages/customer-browse.md](04-pages/customer-browse.md)
- [04-pages/customer-detail.md](04-pages/customer-detail.md)
- [04-pages/customer-relations.md](04-pages/customer-relations.md)
- [04-pages/directory-employees.md](04-pages/directory-employees.md)
- [04-pages/directory-findings.md](04-pages/directory-findings.md)
- [04-pages/directory-reserved.md](04-pages/directory-reserved.md)
- [04-pages/directory-shared.md](04-pages/directory-shared.md)
- [04-pages/dispatch-acceptance.md](04-pages/dispatch-acceptance.md)
- [04-pages/dispatch-blackboard.md](04-pages/dispatch-blackboard.md)
- [04-pages/dispatch-maintenance.md](04-pages/dispatch-maintenance.md)
- [04-pages/dispatch-online.md](04-pages/dispatch-online.md)
- [04-pages/dispatch-query.md](04-pages/dispatch-query.md)
- [04-pages/dispatch-realtime.md](04-pages/dispatch-realtime.md)
- [04-pages/dispatch-report.md](04-pages/dispatch-report.md)
- [04-pages/dispatch-score.md](04-pages/dispatch-score.md)
- [04-pages/dispatch-visit-plan.md](04-pages/dispatch-visit-plan.md)
- [04-pages/dispatch-workflow.md](04-pages/dispatch-workflow.md)
- [04-pages/equipment-browse.md](04-pages/equipment-browse.md)
- [04-pages/equipment-detail.md](04-pages/equipment-detail.md)
- [04-pages/equipment-records.md](04-pages/equipment-records.md)
- [04-pages/files-errorcodes.md](04-pages/files-errorcodes.md)
- [04-pages/files-library.md](04-pages/files-library.md)
- [04-pages/finance-charges-add.md](04-pages/finance-charges-add.md)
- [04-pages/finance-charges-browse.md](04-pages/finance-charges-browse.md)
- [04-pages/finance-charges-detail.md](04-pages/finance-charges-detail.md)
- [04-pages/finance-charges-receipt-apply.md](04-pages/finance-charges-receipt-apply.md)
- [04-pages/finance-claim-browse.md](04-pages/finance-claim-browse.md)
- [04-pages/finance-contract-browse.md](04-pages/finance-contract-browse.md)
- [04-pages/finance-contract-detail.md](04-pages/finance-contract-detail.md)
- [04-pages/finance-income-browse.md](04-pages/finance-income-browse.md)
- [04-pages/finance-invoice-browse.md](04-pages/finance-invoice-browse.md)
- [04-pages/finance-payment-browse.md](04-pages/finance-payment-browse.md)
- [04-pages/finance-purchase-browse.md](04-pages/finance-purchase-browse.md)
- [04-pages/finance-receipt-browse.md](04-pages/finance-receipt-browse.md)
- [04-pages/finance-receipt-detail.md](04-pages/finance-receipt-detail.md)
- [04-pages/hr-leave.md](04-pages/hr-leave.md)
- [04-pages/identity-login-profile.md](04-pages/identity-login-profile.md)
- [04-pages/parts-apply.md](04-pages/parts-apply.md)
- [04-pages/parts-canon-price.md](04-pages/parts-canon-price.md)
- [04-pages/parts-doa-browse.md](04-pages/parts-doa-browse.md)
- [04-pages/parts-doa-detail.md](04-pages/parts-doa-detail.md)
- [04-pages/parts-price-philips.md](04-pages/parts-price-philips.md)
- [04-pages/parts-price-simens.md](04-pages/parts-price-simens.md)
- [04-pages/parts-price-ui.md](04-pages/parts-price-ui.md)
- [04-pages/parts-repair-browse.md](04-pages/parts-repair-browse.md)
- [04-pages/parts-repair-detail.md](04-pages/parts-repair-detail.md)
- [04-pages/product-pages.md](04-pages/product-pages.md)
- [04-pages/reimburse-reimburse-browse.md](04-pages/reimburse-reimburse-browse.md)
- [04-pages/reimburse-reimburse-detail.md](04-pages/reimburse-reimburse-detail.md)
- [04-pages/review-charges-audit.md](04-pages/review-charges-audit.md)
- [04-pages/review-contract-audit.md](04-pages/review-contract-audit.md)
- [04-pages/review-leave-audit.md](04-pages/review-leave-audit.md)
- [04-pages/review-manager-dispatch.md](04-pages/review-manager-dispatch.md)
- [04-pages/review-no-charge-audit.md](04-pages/review-no-charge-audit.md)
- [04-pages/review-no-service-audit.md](04-pages/review-no-service-audit.md)
- [04-pages/review-parts-audit.md](04-pages/review-parts-audit.md)
- [04-pages/review-payment-audit.md](04-pages/review-payment-audit.md)
- [04-pages/review-purchase-audit.md](04-pages/review-purchase-audit.md)
- [04-pages/review-visit-plan-audit.md](04-pages/review-visit-plan-audit.md)
- [04-pages/shukun-swo.md](04-pages/shukun-swo.md)
- [04-pages/statistics-calendar.md](04-pages/statistics-calendar.md)
- [04-pages/stock-browse.md](04-pages/stock-browse.md)
- [04-pages/stock-delivery.md](04-pages/stock-delivery.md)
- [04-pages/workbench-announcements.md](04-pages/workbench-announcements.md)
- [04-pages/workbench-location-quickaccess.md](04-pages/workbench-location-quickaccess.md)
- [04-pages/workbench-sdk-resources.md](04-pages/workbench-sdk-resources.md)
- [04-pages/workbench-visitplan.md](04-pages/workbench-visitplan.md)
- [05-source-map-and-coverage.md](05-source-map-and-coverage.md)
- [06-gaps-and-open-questions.md](06-gaps-and-open-questions.md)
- [06a-legacy-field-action-map.md](06a-legacy-field-action-map.md)
- [07-completeness-and-validation.md](07-completeness-and-validation.md)
- [07a-home-validation.md](07a-home-validation.md)
- [07b-parts-validation.md](07b-parts-validation.md)

### 5.2 结构样本

- [samples/directory-sample-definitions.json](samples/directory-sample-definitions.json)
- [samples/dispatch-parts-sample-definitions.json](samples/dispatch-parts-sample-definitions.json)
- [samples/documents-prices-sample-definitions.json](samples/documents-prices-sample-definitions.json)
- [samples/domain-samples.json](samples/domain-samples.json)
- [samples/finance-hr-sample-definitions.json](samples/finance-hr-sample-definitions.json)

机器审计数据为 [validation.json](validation.json)，不是第六份业务样本；其中记录各阶段输入快照、路由/模板/链接/编码和有限语义抽查，生成时间早于最终索引修订时须以07作者后续更新为准，不据旧快照自称全包终验完成。

### 5.3 Home原始资源

- [全部资产](assets/) / [Home资产](assets/home/)：41份、1,765,240 B = 31天气图 + 8当前快捷PNG + 匿名头像 + 原WOFF2。
- [天气图](assets/home/weather/) / [快捷图标](assets/home/quick/) / [字体](assets/home/fonts/) / [匿名头像](assets/home/avatar/)。
- 来源、原始字节与使用映射见01/01a，不包含真实员工照片；不依赖服务器在线拉图才能阅读。

## 6. 证据边界与交付状态

- Home为源码级视觉精确采集，未真机像素/帧级验收；源码数值不等于所有设备实测渲染完全相同。
- 同轮数据组报告数据库通道认证前不可达，本次SQL执行数0；真实schema、动态候选、型号、金额分布、业务样本和实时计数未在线核实，不把未查到的数据当产品决策。
- 样本为后端TestMode或明确标识的结构合成/去标识数据，不是真实实时业务记录，不据此声称使用频次或经营状况。
- HelpResources真实静态元数据是9分类/8资源文件；BusinessTestMode会在首分类items前置测试项、增itemCount/resourceCount，分类集合为空时可建测试分类。因此9/8不是所有开关状态下的响应固定数量；见[帮助业务边界](04-pages/workbench-location-quickaccess.md)。
- MyLocation页面要求员工身份，不等于SaveLocation API也强制员工：其有效微信会话解析requireEmployee=false，未绑定Login时回退OpenId为记录login；这是页面准入与服务边界差异，不是匿名接口或已查库验证，见[定位业务边界](04-pages/workbench-location-quickaccess.md)与02。
- 非维修确认当前列表/计数不追加账号/区域scope，详情按RefNo及可选设备标识读取；仍有员工会话门槛和独立写资格。旧/新前端的三档分支都已注释，历史MIG-NS-01文字不代替当前代码；未查视图定义，见02及[非维修确认](04-pages/review-no-service-audit.md)。
- 旧PC处理器缺动作、同名handler版本、Contains/IndexOf>0与固定身份例外均保留证据边界，不直接解释成已确认产品意图。04明示PC绝对路径为16文件（15业务HTML+1 index占位），含仅定位、业务片段深读和动作补证，不把它们等量当全页审读；source-map初始9业务HTML不是全部补源量，74HTML仍只是源库存，精确集合与审读边界见05。
- 本任务未改业务源码、未调权限、未写真实数据库、未部署或启动UI。原7个tracked修改与4个untracked测试的只读SHA256基线见05。
- 根.gitignore白名单使design-context被忽略，git status不显示资料包不代表未生成。本次不改.gitignore、不暂存、不提交，按直接文件清单/相对链接/字节/哈希验收。

## 7. 全部99页面总表

完整route不省略；责任模块是资料分工，不改变实际分包。辅助/验收独立标记，不用复杂度伪造优先级或访问频次。

### 7.1 Home（1）

| 完整 route | 中文页名 | 责任模块 | 核心用途 | 复杂度（依据） | 包内文档 |
| --- | --- | --- | --- | --- | --- |
| pages/Home/Home | 服务工作台 | Home | 待办、模块入口、本人任务、定位与天气、账号抽屉 | 很高：多源统计/身份/定位与天气时序 | [Home 视觉与业务](01-home-visual-dna.md) |

### 7.2 派工（18）

| 完整 route | 中文页名 | 责任模块 | 核心用途 | 复杂度（依据） | 包内文档 |
| --- | --- | --- | --- | --- | --- |
| pages/Apply/DispatchApply/DispatchApply | 维修受理 | 派工 | 选择客户与设备，提交维修受理 | 高：级联选择/校验/真实写入 | [维修与非维修受理](04-pages/dispatch-acceptance.md) |
| pages/Apply/NoServiceApply/NoServiceApply | 非维修派工申请 | 派工 | 非维修任务与人员等申请 | 很高：多类型表单/设备人员/状态校验 | [维修与非维修受理](04-pages/dispatch-acceptance.md) |
| pages/Home/BlackboardPending/BlackboardPending | 待安排事项/小黑板 | 派工 | 待安排检索、新建、编辑、派工 | 很高：双区域入口/条件分支/弹层写入 | [小黑板](04-pages/dispatch-blackboard.md) |
| pages/Home/BlackboardPending/Detail/Detail | 小黑板点检详情 | 派工 | TQD 点检详情、履历、跟踪与派工 | 很高：多历史集合/合同状态/派工权限 | [点检双详情](04-pages/dispatch-maintenance.md) |
| pages/Home/BlackboardPending/VisitPlanDetail/VisitPlanDetail | 拜访计划详情 | 派工 | 计划、结果、派工及医院/F/P扩展 | 很高：来源分流/跨域子表/多写动作 | [计划详情](04-pages/dispatch-visit-plan.md) |
| pages/Home/BlackboardPending/ReportDetail/ReportDetail | 工作/维修报告详情 | 派工 | 报告查看编辑、附件关联与回刷 | 高：编辑查看模式/附件/保存回调 | [报告详情](04-pages/dispatch-report.md) |
| pages/Home/OnlineSupportList/OnlineSupportList | 待在线受理 | 派工 | 分页待处理在线案件 | 中：待办范围/分页/详情复用 | [在线案件](04-pages/dispatch-online.md) |
| pages/Home/OnlineSupportList/Detail/Detail | 在线案件详情 | 派工 | 故障、建议、处理结果与记录保存 | 很高：复杂字段/历史/派工结果分支 | [在线案件](04-pages/dispatch-online.md) |
| pages/Home/TravelList/TravelList | 实时出差 | 派工 | 工程师/业务出差人员与案件 | 中：category 分流/在途时间/详情链接 | [实时与待执行列表](04-pages/dispatch-realtime.md) |
| pages/Home/NoArrivalDispatch/NoArrivalDispatch | 未到达派工 | 派工 | 查未到达单并进入执行详情 | 中：全国区域本人范围/分页 | [实时与待执行列表](04-pages/dispatch-realtime.md) |
| pages/Home/NoFinishDispatch/NoFinishDispatch | 未完成派工 | 派工 | 查未完成单并进入执行详情 | 中：状态日期/权限/分页 | [实时与待执行列表](04-pages/dispatch-realtime.md) |
| pages/Home/DispatchDetail/DispatchDetail | 派工执行详情 | 派工 | 出差到达工作、报告、部品、关闭与费用 | 很高：本人未关闭单/多流程/多对象写入 | [派工工作流](04-pages/dispatch-workflow.md) |
| pages/Dispatch/DispatchBrowse/DispatchBrowse | 派工查询 | 派工 | 本人未关闭默认档、搜索、详情 | 高：权限范围/关键词与条件档/跨页 | [派工与点检查询](04-pages/dispatch-query.md) |
| pages/Dispatch/MaintainBrowse/MaintainBrowse | 点检保养案件 | 派工 | 点检筛选及详情入口 | 高：多筛选/选项级联/统计状态 | [派工与点检查询](04-pages/dispatch-query.md) |
| pages/Dispatch/MaintainDetail/MaintainDetail | 点检案件详情 | 派工 | 点检、跟踪、报告、计划与派工 | 很高：多集合/分支权限/写入 | [点检双详情](04-pages/dispatch-maintenance.md) |
| pages/Dispatch/OnlineSupportBrowse/OnlineSupportBrowse | 在线案件查询 | 派工 | 条件检索已受理/历史在线案件 | 高：多条件与状态/共用详情 | [在线案件](04-pages/dispatch-online.md) |
| pages/Dispatch/DispatchScoreBrowse/DispatchScoreBrowse | 派工评分 | 派工 | 查询、报告附件、专家/经理评分 | 很高：评分动作/本人资格/报告多分支 | [派工评分](04-pages/dispatch-score.md) |
| pages/Dispatch/ShuKunSWOBrowse/ShuKunSWOBrowse | 数坤派单 | 派工 | SWO 查询、详情、接拒单、派工和日志（配置预留） | 很高：复杂搜索/多对象/动作权限 | [数坤派单](04-pages/shukun-swo.md) |

### 7.3 目录与 CRM（16）

| 完整 route | 中文页名 | 责任模块 | 核心用途 | 复杂度（依据） | 包内文档 |
| --- | --- | --- | --- | --- | --- |
| pages/Apply/quickapply/Directories/Directories | 员工通讯录 | 目录 CRM | 员工检索与获准详情入口 | 中：搜索排序分页/详情权限 | [员工通讯录](04-pages/directory-employees.md) |
| pages/Apply/quickapply/DirectoryProfile/DirectoryProfile | 员工档案详情 | 目录 CRM | 读取目标员工账户/个人资料 | 高：敏感资料/访问资格/分组字段 | [员工通讯录](04-pages/directory-employees.md) |
| pages/CRM/CRMBrowse/CRMBrowse | CRM 查询 | 目录 CRM | 设备客户跟进与权限内搜索 | 高：五负责人范围/级联/多字段 | [CRM 列表](04-pages/crm-browse.md) |
| pages/CRM/CRMDetail/CRMDetail | CRM 设备与医院详情 | 目录 CRM | 医院人员设备、目标、计划及子记录 | 很高：跨域多集合/多写操作/同院归属 | [CRM 详情](04-pages/crm-detail.md) |
| pages/CRM/VisitPlanBrowse/VisitPlanBrowse | 工作/拜访计划查询 | 目录 CRM | 本人未结束与条件/关键词检索 | 高：默认本人和搜索范围不同/锁定筛选 | [CRM 计划](04-pages/crm-visit-plans.md) |
| pages/CRM/FunnelBrowse/FunnelBrowse | F/P 查询 | 目录 CRM | 机会漏斗/计划管线检索 | 高：三销售范围/状态条件/详情关联 | [F/P 列表与详情](04-pages/crm-funnel.md) |
| pages/CRM/FunnelDetail/FunnelDetail | F/P 详情 | 目录 CRM | 编辑机会、进度、原因及历史 | 高：九必填/本人经理文员/状态原因 | [F/P 列表与详情](04-pages/crm-funnel.md) |
| pages/Other/UserBrowse/UserBrowse | 客户查询（菜单“用户查询”） | 目录 CRM | 查 CustomerTable 客户分类 | 高：多筛选/新建详情/客户公司区别 | [客户列表](04-pages/customer-browse.md) |
| pages/Other/UserDetail/UserDetail | 客户详情 | 目录 CRM | 客户资料、联系人、设备、附件等 | 很高：宽字段/多关联卡/转换与权限 | [客户详情](04-pages/customer-detail.md) |
| pages/Other/DeviceBrowse/DeviceBrowse | 安装设备查询 | 目录 CRM | 查询具体安装设备而非机型字典 | 高：多条件/详情/对象关联 | [设备列表](04-pages/equipment-browse.md) |
| pages/Other/DeviceDetail/DeviceDetail | 安装设备详情 | 目录 CRM | 设备档案、厂家、合同及历史关联 | 很高：厂家差异/附件/多子集合写入 | [设备详情](04-pages/equipment-detail.md) |
| pages/Other/CompanyBrowse/CompanyBrowse | 供应代理商查询 | 目录 CRM | 查 AccountIF=Y 公司供应商 | 高：多字段/公司分类/新建 | [供应商列表](04-pages/company-browse.md) |
| pages/Other/CompanyDetail/CompanyDetail | 供应商公司详情 | 目录 CRM | 公司资料、首营、编码、附件和关联 | 很高：宽字段/首营审核/财务动作 | [供应商详情](04-pages/company-detail.md) |
| pages/Other/ProductBrowse/ProductBrowse | 产品查询与详情 | 目录 CRM | 产品筛选、新建编辑、首营和附件 | 高：页内详情/department权限/多写动作 | [产品](04-pages/product-pages.md) |
| pages/Other/WechatVerify/WechatVerify | 微信认证（预留） | 目录 CRM | 明确暂未开放提示与返回 | 低：占位，无认证管理业务 | [保留入口](04-pages/directory-reserved.md) |
| pages/Other/MessageBoard/MessageBoard | 留言本（预留） | 目录 CRM | 明确暂未开放提示与返回 | 低：占位，无留言写入业务 | [保留入口](04-pages/directory-reserved.md) |

### 7.4 备件、库存与价格（11）

| 完整 route | 中文页名 | 责任模块 | 核心用途 | 复杂度（依据） | 包内文档 |
| --- | --- | --- | --- | --- | --- |
| pages/Apply/PartsApply/PartsApply | 部品申请 | 备件价格 | 本人派工选择、申请明细、审核流程与附件 | 很高：多行表单/流程补齐/归属限制 | [部品申请](04-pages/parts-apply.md) |
| pages/PartManagement/PartsBrowse/PartsBrowse | CANON 部品查询 | 备件价格 | 部品索引/价格字段检索 | 中：多条件/分页/详情字段 | [CANON 部品](04-pages/parts-canon-price.md) |
| pages/PartManagement/PartStockBrowse/PartStockBrowse | 库存查询 | 备件价格 | 库存详情、变更、出库与附件 | 很高：多写操作/主从状态/GM-PD-PM能力 | [库存](04-pages/stock-browse.md) |
| pages/PartManagement/PartsDeliverBrowse/PartsDeliverBrowse | 出库部品 | 备件价格 | 主单明细、发货、返库与消账 | 很高：物流分支/事务归属/重复办理门槛 | [库存流转](04-pages/stock-delivery.md) |
| pages/PartManagement/PartsRepairBrowse/PartsRepairBrowse | 维修部品列表 | 备件价格 | 维修库存与状态查询 | 中：分页筛选/双ID详情链接 | [维修部品列表](04-pages/parts-repair-browse.md) |
| pages/PartManagement/PartsRepairDetail/PartsRepairDetail | 部品维修详情 | 备件价格 | 基础正文、维修过程、履历与附件 | 高：多集合/过程操作者权限/写入 | [维修部品详情](04-pages/parts-repair-detail.md) |
| pages/PartManagement/PartsDoaBrowse/PartsDoaBrowse | DOA 部品 | 备件价格 | DOA 状态出库索引 | 中：查询/主从标识/报告入口 | [DOA 索引](04-pages/parts-doa-browse.md) |
| pages/PartManagement/PartsDoaDetail/PartsDoaDetail | DOA 报告 | 备件价格 | 多段报告、故障确认及附件 | 高：段落写入/主从归属/上传 | [DOA 详情](04-pages/parts-doa-detail.md) |
| pages/CRM/UIPriceBrowse/UIPriceBrowse | 联影价格 | 备件价格 | 2022/2024 多 BU 价格矩阵 | 高：年度双源/BU分支/价格计算与字段变化 | [联影价格](04-pages/parts-price-ui.md) |
| pages/CRM/PhilipsPriceBrowse/PhilipsPriceBrowse | Philips 价格 | 备件价格 | 工时/合同等价格分类检索 | 中：类别切换/级联/明细字段 | [Philips 价格](04-pages/parts-price-philips.md) |
| pages/CRM/SimensPriceBrowse/SimensPriceBrowse | SIMENS 价格 | 备件价格 | 合同与工时价检索 | 中：两类查询/三价字段/分页 | [SIMENS 价格](04-pages/parts-price-simens.md) |

### 7.5 财务、审批与报销（25）

| 完整 route | 中文页名 | 责任模块 | 核心用途 | 复杂度（依据） | 包内文档 |
| --- | --- | --- | --- | --- | --- |
| pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch | 维修派工 | 财务审批 | 区域派工、人员与收费等处理 | 很高：M-TP能力/多表单/案件状态 | [维修派工审核](04-pages/review-manager-dispatch.md) |
| pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit | 非维修确认 | 财务审批 | 非维修任务审核与变更 | 高：本人经理资格/类别字段/保存 | [非维修确认](04-pages/review-no-service-audit.md) |
| pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit | 无收费确认 | 财务审批 | 无收费案件确认 | 高：所在区域范围/状态与确认动作 | [无收费确认](04-pages/review-no-charge-audit.md) |
| pages/ReviewConfirmation/ChargesAudit/ChargesAudit | 费用确认 | 财务审批 | 区域与财务两阶段费用确认 | 很高：双tab范围/费用明细/角色分支 | [费用确认](04-pages/review-charges-audit.md) |
| pages/ReviewConfirmation/VisitPlanAudit/VisitPlanAudit | 计划审核 | 财务审批 | 计划结果意见与状态审核 | 高：GM-M-AS范围/保存仅M/历史 | [计划审核](04-pages/review-visit-plan-audit.md) |
| pages/ReviewConfirmation/PartsAudit/PartsAudit | 部品审核 | 财务审批 | 多审核序列、部品明细与意见 | 很高：TP范围/第三审核人/动态流程 | [部品审核](04-pages/review-parts-audit.md) |
| pages/ReviewConfirmation/ContractAudit/ContractAudit | 合同审核 | 财务审批 | 合同待审、节点与履历 | 很高：范围/当前审核节点/合同关联 | [合同审核](04-pages/review-contract-audit.md) |
| pages/ReviewConfirmation/PurchaseAudit/PurchaseAudit | 采购审批 | 财务审批 | 采购申请与当前节点审批 | 高：GM或当前审核人/状态与通知 | [采购审批](04-pages/review-purchase-audit.md) |
| pages/ReviewConfirmation/PaymentAudit/PaymentAudit | 付款审批 | 财务审批 | 付款明细及审核意见 | 高：当前审核人/金额/审批状态 | [付款审批](04-pages/review-payment-audit.md) |
| pages/ReviewConfirmation/LeaveAudit/LeaveAudit | 休假审批 | 财务审批 | 休假流程节点及日历联动 | 很高：岗位流程/特殊HR资格/日历写入 | [休假审批](04-pages/review-leave-audit.md) |
| pages/FinanceManagement/ChargesBrowse/ChargesBrowse | 收费单查询 | 财务审批 | 本人/范围内收费单筛选统计 | 高：多筛选/默认与搜索/金额状态 | [收费单列表](04-pages/finance-charges-browse.md) |
| pages/FinanceManagement/ChargesAdd/ChargesAdd | 新建收费单 | 财务审批 | 客户设备、收费项目和明细录入 | 很高：多行金额/级联/校验写入 | [新建收费](04-pages/finance-charges-add.md) |
| pages/FinanceManagement/ChargesDetail/ChargesDetail | 收费单详情 | 财务审批 | 费用部品、修改、关联与开票 | 很高：多对象/金额/来源与权限分支 | [收费详情](04-pages/finance-charges-detail.md) |
| pages/FinanceManagement/ChargesReceiptApply/ChargesReceiptApply | 开票申请 | 财务审批 | SF/HT 来源开票、邮寄和收票信息 | 很高：双源/开票明细/金额与字段校验 | [开票申请](04-pages/finance-charges-receipt-apply.md) |
| pages/FinanceManagement/ReceiptBrowse/ReceiptBrowse | 发票浏览 | 财务审批 | 开票申请/发票状态查询 | 高：myarea范围/金额/多状态过滤 | [发票列表](04-pages/finance-receipt-browse.md) |
| pages/FinanceManagement/ReceiptDetail/ReceiptDetail | 完整发票详情 | 财务审批 | 修改、审核、开票、附件、关联及作废 | 很高：PC补源/多财务动作/细粒度资格 | [发票详情](04-pages/finance-receipt-detail.md) |
| pages/FinanceManagement/IncomeBrowse/IncomeBrowse | 到款查询 | 财务审批 | 到款状态、金额和关联记录 | 高：状态选择/汇总/明细子集合 | [到款](04-pages/finance-income-browse.md) |
| pages/FinanceManagement/ClaimBrowse/ClaimBrowse | 领用/认领查询 | 财务审批 | 到款领用认领与状态统计 | 高：状态交集/金额/明细 | [领用](04-pages/finance-claim-browse.md) |
| pages/FinanceManagement/ContractBrowse/ContractBrowse | 合同台账 | 财务审批 | 合同检索、金额、状态与详情 | 高：M-GS-FD范围/日期金额/分页 | [合同列表](04-pages/finance-contract-browse.md) |
| pages/FinanceManagement/ContractDetail/ContractDetail | 合同详情 | 财务审批 | 审核复核、关联、收付与附件（主表编辑仅草稿） | 很高：购入分支/多集合/流程节点 | [合同详情](04-pages/finance-contract-detail.md) |
| pages/FinanceManagement/PurchaseBrowse/PurchaseBrowse | 采购台账 | 财务审批 | 采购状态、金额、明细与关联 | 高：复合筛选/金额/详情动作 | [采购台账](04-pages/finance-purchase-browse.md) |
| pages/FinanceManagement/PaymentBrowse/PaymentBrowse | 付款查询 | 财务审批 | 付款/审核状态与明细 | 高：金额筛选/状态/支付相关字段 | [付款台账](04-pages/finance-payment-browse.md) |
| pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse | 数电发票 | 财务审批 | 本人发票录入、识别、附件与状态 | 很高：本人归属/识别/上传与金额 | [数电发票](04-pages/finance-invoice-browse.md) |
| pages/Dispatch/ReimburseBrowse/ReimburseBrowse | 报销单查询 | 财务审批 | 本人/范围内报销检索与统计 | 高：人员范围/日期金额/状态 | [报销列表](04-pages/reimburse-reimburse-browse.md) |
| pages/Dispatch/ReimburseDetail/ReimburseDetail | 报销单详情 | 财务审批 | 补贴明细、核对审核和报销 | 很高：多类费用/角色状态/附件 | [报销详情](04-pages/reimburse-reimburse-detail.md) |

### 7.6 工作台、身份、人事、资料和辅助（28）

| 完整 route | 中文页名 | 责任模块 | 核心用途 | 复杂度（依据） | 包内文档 |
| --- | --- | --- | --- | --- | --- |
| pages/index/index | SDK 入口/旧登录入口 | 工作台其他 | 示例能力与进入业务入口 | 辅助：SDK聚合，不是当前启动首项 | [SDK 与资源验收](04-pages/workbench-sdk-resources.md) |
| pages/logs/logs | 日志空壳 | 工作台其他 | 空生命周期占位 | 辅助：无实质业务 | [SDK 与资源验收](04-pages/workbench-sdk-resources.md) |
| pages/websocket/websocket | WebSocket 示例 | 工作台其他 | SDK 连接与收发演示 | 辅助：非生产业务闭环 | [SDK 与资源验收](04-pages/workbench-sdk-resources.md) |
| pages/LivePusher/LivePusher | 推流示例 | 工作台其他 | SDK 音视频推流演示 | 辅助：能力依赖宿主 | [SDK 与资源验收](04-pages/workbench-sdk-resources.md) |
| pages/QrCode/QrCode | 二维码示例 | 工作台其他 | codeType/scene 演示 | 辅助：不推导业务扫码流程 | [SDK 与资源验收](04-pages/workbench-sdk-resources.md) |
| pages/websocket_signalr/websocket_signalr | SignalR 示例 | 工作台其他 | SDK 消息连接演示 | 辅助：非业务菜单主流程 | [SDK 与资源验收](04-pages/workbench-sdk-resources.md) |
| pages/Login/EmployeeBind/EmployeeBind | 员工登录 | 工作台其他 | 微信code+员工密码登录并返回目标 | 高：自动恢复/明确失效/身份确认 | [登录与个人资料](04-pages/identity-login-profile.md) |
| pages/Profile/PersonalInfo/PersonalInfo | 我的信息 | 工作台其他 | 个人账户/资料/头像等维护 | 高：多字段/上传/账号身份隔离 | [登录与个人资料](04-pages/identity-login-profile.md) |
| pages/Apply/VisitPlanApply/VisitPlanApply | 工作计划申请 | 工作台其他 | 客户设备、日期目标与计划提交 | 高：级联/正文/真实校验与写入 | [工作计划申请](04-pages/workbench-visitplan.md) |
| pages/Apply/quickapply/Calendar/Calendar | 工作日历 | 工作台其他 | 人员日历、工时录入、统计与管理 | 很高：双权限字段/时间半天/统计写入 | [日历统计](04-pages/statistics-calendar.md) |
| pages/Home/MyLocation/MyLocation | 我的位置 | 工作台其他 | 当前定位、上传状态与地址 | 高：隐私授权/定位上传/失败重试 | [定位与快捷入口](04-pages/workbench-location-quickaccess.md) |
| pages/Home/Announcement/List/List | 公告通知 | 工作台其他 | 读状态/条件查询与发布入口 | 高：接收人/未读/搜索/发布资格 | [公告](04-pages/workbench-announcements.md) |
| pages/Home/Announcement/Detail/Detail | 公告详情 | 工作台其他 | 全文、附件、阅读接收状态 | 高：已读写入/人员集合/附件 | [公告](04-pages/workbench-announcements.md) |
| pages/Home/Announcement/Publish/Publish | 发布公告 | 工作台其他 | 正文、类型、接收人及通知渠道 | 高：多人选择/发布权限/通知登记 | [公告](04-pages/workbench-announcements.md) |
| pages/Home/WeatherSky/WeatherSky | 天气背景验收 | 工作台其他 | 本地场景/时段资源验收 | 辅助：11×4组合，无业务账号数据 | [SDK 与资源验收](04-pages/workbench-sdk-resources.md) |
| pages/QuickAccess/OfficeLocations/OfficeLocations | 办事处 | 工作台其他 | 办公地址、电话等只读联系信息 | 中：联系字段/宿主操作/记录日志 | [定位与快捷入口](04-pages/workbench-location-quickaccess.md) |
| pages/QuickAccess/HelpCenter/HelpCenter | 使用帮助 | 工作台其他 | 帮助分组、内容与附件入口 | 中：内容与资源分组/打开方式 | [定位与快捷入口](04-pages/workbench-location-quickaccess.md) |
| pages/HumanResources/LeaveBrowse/LeaveBrowse | 休假查询 | 工作台其他 | 余额、已休与年假等字段 | 高：年度统计/管理写入/多筛选 | [休假与换休](04-pages/hr-leave.md) |
| pages/HumanResources/LeaveApplyBrowse/LeaveApplyBrowse | 休假申请 | 工作台其他 | 新建修改、审批流、附件和状态 | 很高：岗位天数/审核节点/病假材料 | [休假与换休](04-pages/hr-leave.md) |
| pages/HumanResources/SwapLeaveBrowse/SwapLeaveBrowse | 换休查询 | 工作台其他 | 换休来源、天数、原因与管理 | 高：日期天数/原因分支/写动作 | [休假与换休](04-pages/hr-leave.md) |
| pages/Document/CANONXCBrowse/CANONXCBrowse | CANON XC | 工作台其他 | 厂家技术资料/错误码等分类检索 | 高：多分类字段/关联资料/附件 | [资料与错误码](04-pages/files-errorcodes.md) |
| pages/Document/ManualBrowse/ManualBrowse | 维修手册 | 工作台其他 | 层级手册树、文档与附件打开 | 高：多层索引/文档定位/宿主能力 | [资料库](04-pages/files-library.md) |
| pages/Document/FSMBrowse/FSMBrowse | FSM | 工作台其他 | 技术通告检索与附件 | 中：条件分页/分类/文件 | [资料库](04-pages/files-library.md) |
| pages/Document/ReportBrowse/ReportBrowse | 维修报告资料库 | 工作台其他 | 案例报告检索与阅读记录 | 高：多条件/附件/阅读登记 | [资料库](04-pages/files-library.md) |
| pages/Document/Mx16Browse/Mx16Browse | MX-16 资料 | 工作台其他 | Error/EOL/Parts 三源查询 | 高：三数据源/双语字段/级联 | [资料与错误码](04-pages/files-errorcodes.md) |
| pages/Document/AccessCTBrowse/AccessCTBrowse | AccessCT 资料 | 工作台其他 | ErrorCode/FRU 检索 | 高：双对象/字段差异/关键词优先 | [资料与错误码](04-pages/files-errorcodes.md) |
| pages/Document/HologicErrorBrowse/HologicErrorBrowse | HOLOGIC 错误码 | 工作台其他 | 错误码说明与处理资料 | 中：字段检索/只读详情 | [资料与错误码](04-pages/files-errorcodes.md) |
| pages/Document/CompanyDocumentBrowse/CompanyDocumentBrowse | 公司文献 | 工作台其他 | 内部文献检索与资源打开 | 中：多条件/分页/附件 | [资料库](04-pages/files-library.md) |

## 8. 继续使用本包

先完成目标页业务输入梳理并保留未确认事项，再独立开展设计或实现。本包不预先决定新布局、权限模型、状态机、数据库修改或上线方案。
