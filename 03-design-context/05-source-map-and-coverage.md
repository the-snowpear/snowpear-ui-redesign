# 05 · 来源映射、路由责任与覆盖审计

> 来源采集：2026-11-29；入口/边界收口：2026-11-30。用途：交付覆盖基线，不是“迁移全部完成”的结论。包内链接为相对路径；绝对源码路径与行号只作取证说明，下游不需要访问源码即可读取本包。

## 1. 项目根、活动源码与规范

| 对象 | 实际位置/结论 |
| --- | --- |
| 仓库根 | `D:/Project/Senparc.Weixin.Sample.WxOpen/` |
| 活动小程序根 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/` |
| 活动后端根 | `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/` |
| 注册权威 | 小程序根 `app.json`；不是文档中的旧 87 页快照或输出目录中的复制项目 |
| 构建项目入口 | 小程序根 `project.config.json`，compileType=miniprogram；其目录就是小程序项目根 |
| 用户全局规范 | `C:/Users/the_snowpear/.claude/CLAUDE.md` |
| Codex 全局规范 | CODEX_HOME 未设置，实际读 `C:/Users/the_snowpear/.codex/AGENTS.md` |
| 项目规范 | 仓库根 `AGENTS.md`、`CLAUDE.md`、`.claude/CLAUDE.md` |
| 祖先规范 | `D:/` 与 `D:/Project/` 未发现 AGENTS.md/CLAUDE.md |
| 更深规范 | 活动小程序/后端未找到另一个适用规范；backup 内旧规范只是历史副本 |
| 资料包初始状态 | 本阶段首次检查 design-context 不存在，00/02/05 都是新增文档，不覆盖已有文件 |

### 1.1 本次执行约束

- 只收集上下文，不改业务源码，不处理用户未提交改动，不联网、不查库、不启动服务/开发者工具、不生成 UI/HTML。
- Home 才采集活动源码的精确视觉；其他页面只采集业务。旧 design-previews 未读取，旧原型不能当现状证据。
- 只写授权的 design-context 资料。普通修改前原文件须按原相对路径备份到 `backup/YYYY-MM-DD_HHmmss_<task>/files/`；全新文件无原件可备份。若需要修订已写文档，同样先保存原件快照。
- Markdown 为 UTF-8 无 BOM、可读中文、尾换行；查替换字符、异常换行转义并审阅内容。资源副本按原始字节校验，不重新压缩或生成 UI。
- 外部源码路径不等于可携带依赖；账号/姓名例外按 02 中一致别名保留条件，不作为正式角色名。连接串、密钥、员工实际会话与实时业务记录不进入资料包。
- 项目按需入口集中在根 AGENTS.md：分包、分页、缓存、上传、权限等按相关场景阅读。此次未执行 server-operations 部署或数据库操作。历史报告仅提供定位线索，不替代当前源码。

## 2. 页面、组件、模板与测试的精确计数

| 计数对象 | 实测值 | 依据与口径 |
| --- | ---: | --- |
| app.json 注册页面 | 99 | 16 主包 + 18 分包内 83；唯一 route 99，无重复 |
| 主包页面 | 16 | app.json.pages |
| 分包 | 18 | app.json.subPackages |
| 分包页面 | 83 | 拼接 root + pages 后逐条核对 |
| Home 本体 | 1 | pages/Home/Home |
| 非 Home 页面 | 98 | 99 - 1，仍包括辅助、验收及占位页 |
| Home 命名空间页面 | 16 | 本体 1 + Home 关联 9 分包内 15 页 |
| 真实组件 | 4 | JSON.component=true；不计为页面 |
| 活动 Page 构造器 | 99 | 所有 Page 均落入注册集合 |
| 未注册 Page | 0 | JS 扫描与注册集合比较；不把普通工厂/模板算 Page |
| 页面四件套缺失 | 0 | 全 99 route 的 .js/.wxml/.json/.wxss 均存在 |
| WXML 文件总量 | 108 | 页面 99 + 组件 4 + include 模板 5 |
| pages 内非 Page JS | 27 | 其中 1 是 weather-sky 组件 JS，余 26 是辅助模块 |
| 小程序内测试 JS | 1 | utils/signalr.test.js；packOptions.ignore 明确排除 |
| tabBar / 自定义 tabBar | 0 | app.json 无 tabBar；未发现实际 custom-tab-bar 组件 |

**鉴权分类**：99 = `withPageAuth` 90 + Home/index/EmployeeBind 专用 3 + SDK/空日志 5 + WeatherSky 本地验收 1。接入分类不是生产业务功能数或安全认证结论。

**7 个辅助/示例/验收 route**：index、logs、websocket、LivePusher、QrCode、websocket_signalr、WeatherSky。另有 WechatVerify 与 MessageBoard 两个用户决定保留的暂未开放页面。不能把 99 全写成生产功能或 99 个完整业务闭环。

### 2.1 四个真实组件

```text
components/auth-state/auth-state
components/file-upload-picker/file-upload-picker
components/list-load-state/list-load-state
pages/Home/WeatherSky/weather-sky/weather-sky
```

`components/home-top-nav/` 为空目录。`components/weather-sky/` 下 sky-renderer、sky-view-state、weather-assets 三个 JS 是 Home 天气纯计算支持，不是第二个天气组件。Home 没有 WXS/canvas 挂载，不把其他页 WXS 或未用 renderer 分支当 Home 现状。

### 2.2 五个非页面 WXML 模板

```text
pages/FinanceManagement/ContractDetail/contract-action-sheet.wxml
pages/Other/customer-detail.wxml
pages/Other/directory-list.wxml
pages/PartManagement/PartsDeliverBrowse/warehouse-actions.wxml
pages/PartManagement/PartStockBrowse/stock-operation-sheets.wxml
```

### 2.3 动态页面与伪路由

- 基础目录用 createDirectoryPage/createCustomerPage 等工厂复用业务，但最终注册的是 UserBrowse/UserDetail、CompanyBrowse/CompanyDetail、DeviceBrowse/DeviceDetail、ProductBrowse 等真实 route，不另生成隐藏页。
- ReceiptDetail 根据关联类型拼 ReceiptDetail/ContractDetail/ChargesDetail；工厂根据 kind 拼客户/供应商/设备详情；已核实其真实目标均在平台注册集合。动态查询参数不是新 Page。
- app.js 注释提到 `pages/Login/Login.js`，不是活动路由；正常页是 EmployeeBind。
- output、backup、release-audit 中存在复制小程序/旧项目配置，不计入活动页面。旧 .html、测试工具、验收 harness 也不并入 99。

## 3. 五业务组与复杂度口径

最终责任以总控明确清单为准：**派工 18 + 目录 CRM 16 + 备件价格 11 + 财务审批 25 + 工作台其他 28 = 非 Home 98**；每个 route 只归一组。Home 单独为 1。

- 报销两页路由仍在 Dispatch 分包，但资料由财务组负责。
- 联影/Philips/SIMENS 三价格页路由仍在 CRM 分包，但资料由备件价格组负责。
- ManagerDispatch 一直属于财务审批；DispatchApply/NoServiceApply 属派工。
- 页面复杂度基于字段面、读写动作、分支、子集合、权限和跨模块耦合，**不代表访问频次、用户量、优先级或性能测量**。没有实际使用频次统计。

| 等级 | 可复用判据 |
| --- | --- |
| 辅助 | 示例、验收、空壳，不冒充生产业务 |
| 低 | 单一静态/只读对象或明确占位，少量状态 |
| 中 | 多条件检索、级联、分页、附件/只读详情、分类切换 |
| 高 | 实际写操作/审核、多个子集合、状态或权限分支 |
| 很高 | 聚合详情/深表单、多域写入、动态审核/流转、较多权限与来源分支 |

每行同时给用途与复杂度依据。一个文档可容纳多个 route，但各 route 应有独立固定模板章节；共用资料另链到字段/公共说明，不以“同某页”替代字段枚举。

## 4. 权威 99 页覆盖表

### 4.1 Home（1）

| 完整 route | 中文页名 | 责任模块 | 核心用途 | 复杂度（依据） | 包内文档 |
| --- | --- | --- | --- | --- | --- |
| pages/Home/Home | 服务工作台 | Home | 待办、模块入口、本人任务、定位与天气、账号抽屉 | 很高：多源统计/身份/定位与天气时序 | [Home 视觉与业务](01-home-visual-dna.md) |

### 4.2 派工（18）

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

### 4.3 目录与 CRM（16）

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

### 4.4 备件、库存与价格（11）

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

### 4.5 财务、审批与报销（25）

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

### 4.6 工作台、身份、人事、资料和辅助（28）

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

## 5. 旧来源版本与 PC 补源：不可混 handler

### 5.1 两套移动 Web 根与两套 handlers

| 对象 | 仓库来源 | 外部来源 | 只读字节比对结果 |
| --- | --- | --- | --- |
| 移动 Web | `D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/TQM/` | `D:/Project/webdatabase/TQM/` | 业务 HTML 87 / 76；共有 76；SHA256 相同 60、不同 16；仓库独有 11，外部独有 0 |
| handlers | `D:/Project/Senparc.Weixin.Sample.WxOpen/待移植/tools/` | `D:/Project/webdatabase/tools/` | 各 30 个 ashx，共有 30；相同 18、不同 12 |
| PC Web 源库存 | 不以移动根代替 | `D:/Project/webdatabase/TQ/` | 根 HTML 74，只是源库存，不是本次逐页已审数量 |

移动业务数均排除 assets 下 2 个伪 HTML。仓库移动 Web 的 10 个一级业务目录：apply 5、audit 12、crm 10、dispatch 14、document 9、finance 12、home 11、hr 3、other 1、part 8，合计 85；根 index/page-login 另 2，合计 87。

**16 个同相对路径但字节不同的移动 HTML**：

```text
audit/BUManagerDispatch.html
audit/ContracttobeAudit.html
audit/NoServicetobeAudit.html
crm/VisitPlanDetail.html
dispatch/DispatchDetail.html
dispatch/DispatchScoreBrowse.html
dispatch/DispatchScoreDetail.html
dispatch/MaintainDetail.html
dispatch/ReimburseDetail.html
home/Announcement.html
home/calander.html
index.html
page-login.html
part/PartDetail.html
part/PartStockBrowse.html
part/canonPartsBrowse.html
```

**12 个同名但不同版本的 ashx**：

```text
HTemp.ashx
Handler.ashx
HandlerBasic.ashx
HandlerF.ashx
HandlerH.ashx
HandlerPart.ashx
HandlerR.ashx
HandlerT.ashx
HandlerTemp.ashx
HandlerU.ashx
Temp.ashx
tqaj.ashx
```

因此“见 HandlerU”不够：要写清仓库还是外部、具体 action/SQL。PC TQ 补源应追外部 tools；外部缺 action 不用待移植同名文件悄悄补成“已存在”。本次未运行旧站，缺失动作/拼接 SQL/权限异常保留为证据边界，不擅自认定产品意图。

### 5.2 source-map override 的 12 个 route

依据 `D:/Project/Senparc.Weixin.Sample.WxOpen/docs/legacy-page-source-map.json`。该文件不是全站映射，只为 12 个 route 覆盖旧来源；其初始 override 中 10 个业务 route 对应 **6 类 9 个不同 PC 业务 HTML**，另 2 个占位 route 对应 index 说明。**9 HTML 仅是这份 source-map 的去重口径，不是本次全部实际 PC 核对文件数**；派工/评分/合同/报销/物流的 PC 补充来源见 5.4。

| 小程序 route | 实际源说明 | 分类与不能混淆的事项 |
| --- | --- | --- |
| pages/FinanceManagement/ReceiptDetail/ReceiptDetail | `D:/Project/webdatabase/TQ/FinanceReceiptDetail.html` | 完整财务发票详情；不是 ReceiptBrowse 的弹层快照 |
| pages/Other/UserBrowse/UserBrowse | `D:/Project/webdatabase/TQ/CustomerBrowse.html` | 真实对象客户；旧 UserBrowse 别名错误 |
| pages/Other/UserDetail/UserDetail | `D:/Project/webdatabase/TQ/CustomerDetail.html` | 客户详情 |
| pages/Other/DeviceBrowse/DeviceBrowse | `D:/Project/webdatabase/TQ/SaledApparatusBrowse.html` | 已安装设备；ApparatusBrowse 是机型，不可替代 |
| pages/Other/DeviceDetail/DeviceDetail | `D:/Project/webdatabase/TQ/SaledApparatusDetail.html` | 安装设备详情 |
| pages/Other/CompanyBrowse/CompanyBrowse | `D:/Project/webdatabase/TQ/CompanyBrowse.html` | 公司供应商 |
| pages/Other/CompanyDetail/CompanyDetail | `D:/Project/webdatabase/TQ/CompanyDetail.html` | 供应商详情 |
| pages/Other/ProductBrowse/ProductBrowse | `D:/Project/webdatabase/TQ/ProductBrowse.html` | 产品；Home legacy 标签曾误写 CompanyBrowse，override 优先 |
| pages/PartManagement/PartsDoaBrowse/PartsDoaBrowse | `D:/Project/webdatabase/TQ/PartsDOABrowse.html` | 新增 DOA 状态索引；原报告由出库明细进入 |
| pages/PartManagement/PartsDoaDetail/PartsDoaDetail | `D:/Project/webdatabase/TQ/PartsDOABrowse.html` | 与索引共用 PC HTML，不能算两个不同 PC 页 |
| pages/Other/WechatVerify/WechatVerify | `D:/Project/webdatabase/TQ/index.html` | 用户决定仅补“暂未开放”；旧链接 Building，不是完整业务 |
| pages/Other/MessageBoard/MessageBoard | `D:/Project/webdatabase/TQM/index.html` | 用户决定仅保留未开放入口；不能发明留言操作 |

### 5.3 PC HTML 的真实 handler 调用链

本表所有 handler 均指 **`D:/Project/webdatabase/tools/` 外部版本**，不是仓库待移植同名文件。动作名保留原拼写，用于区分实际请求与后端是否有定义；下游不需要打开这些旧文件。

| PC HTML | 实际请求链（代表性动作，不把缺失定义冒充实现） |
| --- | --- |
| CustomerBrowse.html | Handler：GetSearchList/选项；HandlerBasic：CheckCustomerName、行政区划、GetTQCodeforCitySelected、SaveCustomerBasic |
| CustomerDetail.html | Handler；HandlerBasic：SaveCustomerBasic/Feature/Tax、GetCustomerModelList、BsaicAttachFileSave/Delete、GetUploadFileSearch；HandlerU：GetQueryResult/execstrSQL；FilesUpload |
| CompanyBrowse.html | Handler；HandlerBasic：SaveCustomerBasic、SaveCustomerFirstSale 等；HandlerU |
| CompanyDetail.html | HandlerBasic：CompanyEditSave、CompanyRegisteSave/Edit、SaveCompanyProduct、Savedevaluate、税务/附件；Handler/HandlerU/FilesUpload |
| SaledApparatusBrowse.html | Handler；HandlerBasic：GetAppSearchCondition、GetModelListwithGroup、SaveSApparatus；HandlerU |
| SaledApparatusDetail.html | HandlerBasic：SaleDeviceSave、ApparatusPartsSave、ServiveInstallFileSave、saleApparatusInfoSave、saleApparatusRelateSave、GetTableClientSearch；Handler/HandlerU/FilesUpload |
| ProductBrowse.html | HandlerBasic：SaveProduct、SaveFirstSale、BsaicAttachFileSave/Delete、GetUploadFileSearch；Handler/HandlerTemp/HandlerU/FilesUpload |
| FinanceReceiptDetail.html | HandlerF：GetReceiptApplyDetail20211222、ReceiptApplyEditSave、ReceiptApplyAdultSave、ReceiptKPSave、ReceiptWeikuanSave、ReceiptZFSave、ReceiptZFCKSave、ReceiptUploadSave、ReceiptApplyExpressSave、ReceiptApplySignSave；HandlerH：GetContracDetail/GetContractAdultInfo/GetContractfukuanInfo/GetSFDDetail/GetSFDPartsList；HandlerT：DRAccountAddSave；HandlerM：AreaFinanceApplicantSendWX/strworkerSendWX；通用 Handler/HandlerBasic/HandlerU/FilesUpload |
| PartsDOABrowse.html | 页面请求 HandlerU 的 GetDoafjImages、PartsDOAdetailSave、PartsDOAdetailsaveArrival、PartsDOAdetailsaveReason、PartsDOAdetailsaveReplace、PartsDOAgzDataSave、PartsDeliverAttachFileUploadDoaSave；**外部 HandlerU 未找到这些动作，外部 HandlerPart 仅 switch 引用而缺方法定义，旧运行链无法确认** |

DOA 当前 Service 有已实现业务，但“新接口存在”不消除旧 handler 缺失的证据边界。不得从仓库待移植 HandlerU 补出外部 PC 当时已实现的结论。通用 execstrSQL 也不代表任何页面请求都已通过精确动作定位。

### 5.4 各组实际明示的 PC 补充来源

从已完成的 04 业务文档绝对 source evidence 路径去重，可核见以下 PC 类别与文件。该表是**明确列出的证据文件集合**，不冒充所有动态缩写引用或旧站逐行审读量；数量变化也不影响 99 route 基线。

| 实际核对类别 | PC TQ 文件 | 包内事实说明 |
| --- | --- | --- |
| 客户 | CustomerBrowse.html、CustomerDetail.html | [客户列表](04-pages/customer-browse.md)、[客户详情](04-pages/customer-detail.md) |
| 公司供应商 | CompanyBrowse.html、CompanyDetail.html | [供应商列表](04-pages/company-browse.md)、[供应商详情](04-pages/company-detail.md) |
| 安装设备 | SaledApparatusBrowse.html、SaledApparatusDetail.html | [设备列表](04-pages/equipment-browse.md)、[设备详情](04-pages/equipment-detail.md) |
| 产品 | ProductBrowse.html | [产品](04-pages/product-pages.md) |
| 完整发票详情 | FinanceReceiptDetail.html | [发票详情](04-pages/finance-receipt-detail.md) |
| DOA | PartsDOABrowse.html | [DOA索引](04-pages/parts-doa-browse.md)、[DOA详情](04-pages/parts-doa-detail.md) |
| 物流出库明细 | PartsDeliverDetail.html | [库存流转](04-pages/stock-delivery.md) |
| 工程师派工执行 | DispatchDetail.html | [派工工作流](04-pages/dispatch-workflow.md)；业务源片段深读 |
| 派工评分列表定位 | DispatchScoreBrowse.html | [派工查询](04-pages/dispatch-query.md)；仅头部/路径定位，未作为全页深审 |
| 派工评分报告 | DispatchScoreDetail.html | [派工评分](04-pages/dispatch-score.md)；业务源片段深读 |
| 合同详情动作 | ContractDetail.html | [合同详情](04-pages/finance-contract-detail.md) |
| 报销详情动作 | ReimburseDetail.html | [报销详情](04-pages/reimburse-reimburse-detail.md) |
| 非业务占位来源 | index.html | [保留入口](04-pages/directory-reserved.md)；不计新增业务 |

这些已明示的 TQ 绝对路径去重为 **16 个文件：15 个业务 HTML + 1 个 index 占位证据**。此前本节15文件（14业务+index）的表格漏列DispatchScoreBrowse.html的头部定位，差集就是该文件；补列不代表新增全页深审。财务组独立补源的FinanceReceiptDetail、ContractDetail、ReimburseDetail三文件是本集合子集，不是另一个全04总数。DispatchScoreBrowse 仅头部/位置确认；DispatchDetail、DispatchScoreDetail 有业务片段深读；其他文件按各页明示的业务补证/链接定位使用，不能给未记录的审读深度补盖“全部深审”。这不是 PC 根其余58个文件未被任何缩写提及的证明，也不是15个业务HTML同深度全页复核量。部分文件用于动作差异补证而非页面整体源替换；source-map 仍只有12个override route，其9个业务HTML去重口径不得代替本表16文件集合。

最终准确表述为：**对应 10 个移动 Web 一级业务模块，PC 根 74 HTML 为源库存，另按实际页面逐项补源**。PC 实体类别与移动目录不能相加成独立业务模块数；87/74 是库存扫描，不能写成全部逐页深采数量。具体页业务文档记录旧 HTML、对应 handler 版本、当前 Controller/Service/DTO 的证据链。没有 override 的 route 也不能仅凭同名归类，尤其 AccessCT 对应旧 AccessCodeBrowse、公司文献对应 DocumentBrowse。

## 6. 共享业务入口与查证索引

所有位置为源码证据，不是资料包运行依赖；对应行为已经在 02/03/04 用文字展开。

| 层 | 入口 |
| --- | --- |
| 全局启动与环境 | `WX/app.js`、`utils/env.js` |
| 会话/身份 | `utils/auth.js`、`utils/page-auth.js`、`utils/identity.js`；`BE/Services/Auth/BusinessSessionService.cs`、`BusinessSessionRepository.cs`、`Controllers/WeChatLoginController.cs` |
| 通用 API | `pages/Apply/quickapply/common.js`；各业务 request 封装并存，不宣称全项目只一个 client |
| 缓存/账号隔离 | `utils/cache/{index,keys,policies,storage,files,downloads}.js`、profile-cache、page-cache、form-drafts |
| 分页与加载 | `utils/pagination.js`、`components/list-load-state`；权限接入清单/历史分页文档仅作线索 |
| 上传与附件 | `components/file-upload-picker`、`utils/cache/downloads.js`，各 Controller/Service 处理令牌/关联/权限 |
| 关闭遮罩/返回 | `behaviors/overlay-back-intercept.js` + 每页 getOpenOverlayClosers |
| Home | `pages/Home/Home.{js,wxml,json,wxss}`、HomeIcons.wxss、auth-state、weather-sky 分包、utils/home-weather、location、avatar |
| 受理 | `BE/Controllers/ApplicationAcceptanceController*.cs`、Contracts/ApplicationAcceptanceContracts.cs、PartsApplyContracts.cs、Services/ApplicationAcceptance |
| 派工/数坤/评分/报销 | `BE/Controllers/DispatchController.cs`、Contracts/Dispatch*.cs、Services/Dispatch |
| Home 工单与计划 | `BE/Controllers/HomeDashboardController*.cs`、Contracts/HomeDashboardContracts.cs、Services/HomeDashboard |
| 审核确认 | `BE/Controllers/ReviewConfirmationController.cs`、Contracts/ReviewConfirmationContracts.cs、Services/ReviewConfirmation |
| CRM | `BE/Controllers/CRMController*.cs`、Contracts/CRM*.cs、Services/CRM |
| 财务/发票 | `BE/Controllers/FinanceManagementController*.cs`、FinanceReceiptController*.cs、Contracts/Finance*.cs、ReceiptDetailContracts.cs、Services/FinanceManagement |
| 基础目录/客户/设备 | LegacyDirectory/LegacyCustomer/LegacyDevice Controllers、Contracts、Services；前端 Other 下目录/详情工厂 |
| 部品/物流/维修/DOA | PartManagement、PartsDeliver、PartsRepair、PartsDoa Controllers/Contracts/Services；前端 stock-actions/warehouse-actions 等 |
| 员工日历/资料 | QuickApplyController、UserInfoController、DocumentController、HumanResourcesController 及各 Contracts/Services |
| 公告/天气 | HomeAnnouncementController/Service，HomeWeatherController、Services/Weather |
| 测试注入 | Services/TestMode；规范只允许后端 BusinessTestMode 并要求 TEST 写入拒绝，逐模块实际落实/未确认处另见04，不冒称已全写接口实测 |

以下三个边界已定向核对当前源码，不能用全局规范或旧资料覆盖：

- **非维修确认**：`BE/Controllers/ReviewConfirmationController.cs:1504-1557,2096-2145` 先验有效已绑定员工会话，随后直接调用Service。`BE/Services/ReviewConfirmation/ReviewConfirmationAuditService.cs:1750-1782` 以空whereSql读取NonServiceTobeDispatchListView，count/list同源；详情 `:1785-1814,4027-4048` 仅按RefNo及可选SApparatusID等值，无Global/Area/Self附加scope。`WX/pages/ReviewConfirmation/NoServiceAudit/NoServiceAudit.js:823-851` 与 `OLD/TQM/audit/NoServicetobeAudit.html:394-416` 三档分支都在注释。写 `:2342-2347` 是Trim姓名Ordinal等于RequesterBy或Authority.Contains("M",Ordinal)，不是login相等。历史MIG-NS-01保留文字不证明当前三档生效；本轮未查view定义，不把无账号/区域附加过滤扩写成任意全库可读。正文见[非维修确认](04-pages/review-no-service-audit.md)与02。
- **HelpResources**：`BE/Controllers/QuickApplyController.cs:134-168,2362-2409` 返回真实静态9分类/8资源文件；`BE/Services/TestMode/BusinessTestModeDataFactory.cs:352-355,717-761` 可向首分类items前置测试项、增itemCount/resourceCount，无分类时建测试分类。9/8是元数据库存，不是启用测试模式后的固定响应份数；见[帮助](04-pages/workbench-location-quickaccess.md)。
- **SaveLocation**：MyLocation页面有员工准入，但 `BE/Controllers/WeChatLoginController.cs:792-806,1167-1174` 的API会话解析requireEmployee=false，未绑定Login则回退有效OpenId为记录login。页面准入与API边界分别保留，不称匿名可写或实测成功；见[定位](04-pages/workbench-location-quickaccess.md)。

### 6.1 pages 内共享 JS（27 文件，含 1 个组件）

```text
pages/Apply/common/nav-layout.js
pages/Apply/PartsApply/form-state.js
pages/Apply/quickapply/common.js
pages/Document/ManualBrowse/manual-tree-data.js
pages/FinanceManagement/charges-attachments.js
pages/FinanceManagement/charges-detail-values.js
pages/FinanceManagement/ContractDetail/contract-actions.js
pages/FinanceManagement/receipt-apply-values.js
pages/FinanceManagement/ReceiptDetail/receipt-fields.js
pages/Home/Announcement/common.js
pages/Home/BlackboardPending/VisitPlanDetail/richtext.js
pages/Home/DispatchTaskList/shared.js
pages/Home/WeatherSky/weather-sky/weather-sky.js
pages/Other/customer-page.js
pages/Other/directory-common.js
pages/Other/directory-page.js
pages/Other/product-methods.js
pages/Other/receipt-info.js
pages/Other/reserved-page.js
pages/PartManagement/PartsDeliverBrowse/warehouse-actions.js
pages/PartManagement/PartStockBrowse/stock-actions.js
pages/PartManagement/PartStockBrowse/stock-detail.js
pages/PartManagement/PartStockBrowse/stock-form.js
pages/PartManagement/repair-common.js
pages/PartManagement/repair-rich-content.js
pages/QuickAccess/used-log.js
pages/ReviewConfirmation/history-pagination.js
```

## 7. Home 实际资源范围与遗留区别

- 活动 Home 五个直属源文件：Home.js、Home.json、Home.wxml、Home.wxss、HomeIcons.wxss；合计 172,194 B。Home.js 2,383 行、Home.wxml 454 行、Home.wxss 2,123 行（按 UTF-8 文本 LF 分割计数）。
- 用语法树追 require、JSON 组件引用与 WXSS import 的 Home 静态依赖闭包：**30 文件、366,405 B、未解析依赖 0**，含通用鉴权/缓存/定位等。闭包不是“30 个视觉素材”，也不要求设计者复刻小程序运行环境。
- `images/Home_Icons/` 共 13 PNG、89,928 B；Home.js 实际引用 8 张、57,096 B。其余 drawer-home-icon-active、drawer-home-icon、home-stat-announcement-icon、home-stat-business-icon、home-stat-engineer-icon 5 图未找到活动 JS/WXML/JSON 引用，不能只因文件在目录就全当当前 Home 用图。
- WeatherSky 分包 images 31 张 PNG/JPG、1,696,622 B，为 11 场景/4 时段组合按动态路径选择。Home JSON 异步组件引用与预加载是运行证据，主包不能直接用分包大图。
- HomeIcons.wxss 内嵌 Phosphor woff2，base64 10,312 字符；另有默认头像和运行时远程/缓存用户头像。用户头像本体不作为真实员工资产打包。
- Home 组交付原始资源副本 **41 文件、1,765,240 B**，含实际图标、31 天气图、默认头像与提取的原字体；独立使用清单/哈希/来源由 [01](01-home-visual-dna.md) 与 [01a](01a-home-style-reference.md) 说明。资料包资源入口为 [assets](assets/)，不得拿遗留未引用图覆盖现行视觉。
- Home 独立验证实际报告见 [07a Home 验证](07a-home-validation.md)：23 文件/42 原文块、41 资产逐字节核对；32 状态/60 属性、157 条 Home 纯函数断言、44 天气组合/423 条断言通过。01a 的派生颜色 token 只补最外括号，按规范备份，源文件与原文块未变。
- 这些是源码、原始资源与离线状态/纯函数验证，不等于真机像素验收。未执行截图、动画帧或物理设备渲染比对。

## 8. 用户未提交改动保护基线

### 8.1 初始 Git 状态

HEAD：`0e6f96e42ff3dadb015ac77d1d9bd65775c2325b`。分支 master。index 无 staged 修改。

7 个已有 tracked 修改（本任务不修改/恢复/提交）：

```text
Senparc.Weixin.Sample.WxOpen/Services/Dispatch/DispatchShuKunService.cs
Senparc.Weixin.Sample.WxOpen/Services/LegacyCustomer/LegacyCustomerService.Read.cs
Senparc.Weixin.Sample.WxOpen/Services/LegacyCustomer/LegacyCustomerService.Write.cs
Senparc.Weixin.Sample.WxOpen/Services/LegacyCustomer/LegacyCustomerService.cs
Senparc.Weixin.Sample.WxOpen/Services/LegacyDirectory/LegacyDirectoryService.cs
Senparc.Weixin.WxOpen.AppDemo/pages/Dispatch/ShuKunSWOBrowse/ShuKunSWOBrowse.js
Senparc.Weixin.WxOpen.AppDemo/pages/Other/directory-page.js
```

4 个已有 untracked 测试（本任务不修改/运行/提交）：

```text
tools/release-followup/company-required-parity.test.cjs
tools/release-followup/customer-parts-stock-link.test.cjs
tools/release-followup/product-all-text-filter.test.cjs
tools/release-followup/shukun-all-text-filter.test.cjs
```

### 8.2 原始字节哈希

tracked 未暂存差异采用 **git stdout 原始 Buffer**，不做换行/编码转换；命令：

```text
git -C D:/Project/Senparc.Weixin.Sample.WxOpen diff --binary -- . :(exclude)design-context/**
```

| 对象 | 字节数 | SHA256 |
| --- | ---: | --- |
| tracked git diff --binary（排除资料包） | 18,947 | 9fce677b20ef8849d52b4302d61a08b4e5fa73612dc9d3a72483fe20adff906b |
| company-required-parity.test.cjs | 13,261 | eb1807de8983b0e58970640f2e5d15b15cfec6a36d08eb52c8af1d6f7c8b1495 |
| customer-parts-stock-link.test.cjs | 3,573 | 5ce51067b11d938cc3da5833d6704b48a8e1f153b08a277232c68311aa53f6bb |
| product-all-text-filter.test.cjs | 11,883 | f6b4a312139de44f1c7531aece7828efce1f6af834552e0a896d70c06b6bd31f |
| shukun-all-text-filter.test.cjs | 4,815 | 30fca4c5680a04b8df173f0b020082fcd49f39befb233a5563adabdcbd7423f5 |

提交交付前应按同一原始字节方式复测。若 hash 变化，只报告并查并发状态，不擅自 reset。资料包各文件单独以存在性、字节数、SHA256/相对链接审计。

### 8.3 Git 忽略，不靠 status 证明交付

根 `.gitignore:4` 是通配 `*`，只有白名单可见；没有 design-context 白名单。因此 **git status 不显示新资料包不等于文件不存在**。本次不修改 .gitignore、不 git add、不 commit。直接目录清单、文件计数与内容哈希才是新增资料的验收依据。

## 9. 覆盖证据能证明什么

已证明：当前平台注册基线99与页面四件套396存在、五组非Home98责任分配唯一、00/05权威表逐行一致、源码入口与业务契约有路径证据、Home活动依赖/资源与遗留区分、旧双根及handler版本不能混用、原用户改动有只读字节哈希基线。非Home98个route均有独立七节模板（686节）；69份承载route正文的04文档与5份共享附录/汇总合计74份04 Markdown，文件数不代替页面数或逐字段深审。

03交付入口为[领域数据](03-domain-data-and-enums.md)、[字段契约](03a-field-contracts.md)、[内联契约](03a-inline-contracts.md)、[枚举与转移](03a-enums-and-transitions.md)、[样本目录](03a-sample-catalog.md)。最终数量是82个固定候选登记组、18个动态字典来源组、84类实体/子实体、254条顶层样本（11组35条TestMode结构适配派生+73组219条结构合成），真实数据库样本0。[domain-samples.json](samples/domain-samples.json)是填稿主库；[directory](samples/directory-sample-definitions.json)、[dispatch-parts](samples/dispatch-parts-sample-definitions.json)、[documents-prices](samples/documents-prices-sample-definitions.json)、[finance-hr](samples/finance-hr-sample-definitions.json)四份definition是构建输入，不重复计样本。

差异与待确认入口为[06账本](06-gaps-and-open-questions.md)及[06a旧字段与动作映射](06a-legacy-field-action-map.md)。06a只对附B382个自动未唯一匹配输入（306字段+76动作）定向消歧：A303、B3、C73、D3，不是382项缺陷/新产品问题或新增route，也不是当前04修订已全验的证明。06正文可继续收尾，本表不固化尚未定稿的Q数量。

验证层次分别由[07完整性与验证](07-completeness-and-validation.md)、[07a Home独立验证](07a-home-validation.md)、[07b备件独立验证](07b-parts-validation.md)及[validation.json](validation.json)记录。07区分全量程序结构与有限复杂页语义抽查，07a/07b的专项结论不等于其他页全部源码/旧Web深审；报告可在同路径更新，旧审计输入快照不覆盖作者后续修订，也不预先宣布终验全过。

未证明：生产数据库/认证可达、SQL实测结果、真实业务数据实时性、生产发布版本、通知真实送达、附件实际可下载、微信真机像素/帧级表现、旧全站87/76/74库存逐页深审、所有异常权限是已确认产品意图。Home1独立视觉与非Home98业务模板，以及7个辅助/示例/验收route、2个占位route的分类必须同时保留，不把99注册数称为99个生产闭环。

本次三文收口时实际全包136文件＝89 Markdown（根目录15+04-pages内74）+6 JSON（5样本/definition+validation）+41 Home资产；资产合计1,765,240 B。相对入口在00逐项列示；其他作者正文/审计仍可更新，整包字节/hash和压缩清单须由总控最后固定快照，不能把本轮数量快照当其他文件内容冻结。当前三文只完成各自入口、来源边界与路由表收口；尚未制作压缩包、验收真实环境或宣称所有业务语义100%独立复核。
