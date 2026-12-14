# /pages/CRM/SimensPriceBrowse/SimensPriceBrowse — SIMENS价格

> 业务快照2026-11-29。保留源码拼写SIMENS及route Simens，不擅自改名。仅业务静态采集；不使用旧样式，不运行应用/旧站/数据库。

## 1. 定位、用户目标与一秒信息

- Home一级CRM的“SIMENS价格”。两套业务：合同+服务价格、工时三档价；不是部品库存型号，也不能把工时三价误当折扣前后价。
- 一秒信息：服务名称/类型与设备，或BL+设备和FY20 MP/BP TP/2 times labor MC BP TP三价。
- 有效绑定员工会话且存在档案即可，不做GM/区域/本人价格限制。无价格写入动作。
- 前端调用`/api/CRM/GetSimensPriceSearchOptions/GetSimensPriceBrowseList`，`CRMController.SimensPrice.cs`直接执行参数SQL、探表探列；DTO在Contracts/CRMContracts.cs:186-231。Service分类表SIMENSHetongJG，Maintenance表SIMENSRengongJG。
- 证据页面JS:24-77,207-243,438-516,547-585,737-799；模板115-142,197-223,260-318；后台239-418。

## 2. 入口、出口、query与刷新

- Home.js:620无query进入完整route。初始Service，先选项和访问日志，420ms自动打开筛选，不自动全量查询。
- 关闭初始搜索变待查询空态；切Tab丢旧分页、清全部条件/列表/计数，不自动查。不像联影保留两个Tab独立结果。
- 点卡片本地详情，无独立API、无新route；详情/筛选遮罩、关闭及系统返回优先关层，最终navigateBack。无选择返回或上游刷新协议。
- 触底两弹层均关闭时追加。当前没有下拉刷新handler。重新开搜索尝试恢复活动条件，选项请求依BL/Equipment加载。

## 3. 字段全量表

| 中文名 | API键 | 类型/格式/单位 | 优先级 | 展示/编辑/必填 | 来源、空值/超长语义 |
| --- | --- | --- | --- | --- | --- |
| 记录ID | `id` | string | 详情 | 隐藏key | Service取id；工时无id用BL__Equipment，前端再加全局行序，重复行不合并 |
| 产品类别 | `bl` | string | 核心 | 卡片/详情只读 | BL，空仍以设备构成标题 |
| 设备型号描述 | `equipment` | string | 核心 | 卡片/详情只读 | Equipment；Service设备文本BL__Equipment |
| 服务 | `service` | string | 核心 | Service卡片标题/详情 | Service；空用设备文本；工时为空 |
| 服务类型 | `serviceType` | string | 核心 | Service非空卡片/详情 | Service_Type；**筛选服务类型实际查Service，不查此列** |
| 合同/服务价 | `price` | string，DECIMAL(18,2)，元 | 核心 | Service卡片/详情 | FY20_BP_Price优先，回退Price/FY20BP_Price；空`—` |
| FY20 MP工时价 | `fy20Mp` | string，元 | 核心 | 工时卡片/详情 | FY20_MP转NVARCHAR(100)并trim，不强制两位小数 |
| BP TP工时价 | `bpTp` | string，元 | 核心 | 工时卡片/详情 | BP_TP原文本 |
| 两次人工MC BP TP价 | `twoTimesLaborMcBpTp` | string，元 | 核心 | 工时卡片/详情 | two_times_labor_MC_BP_TP原文本 |
| 分类 | 请求`category` | Service/Maintenance | 核心 | Tab上下文 | 默认Service；Maintenance/含工时/Rengong归工时 |
| BL筛选 | `filters.bl` | string | 核心 | picker/可选 | 默认All；distinct BL |
| 设备筛选 | `filters.equipment` | string | 核心 | picker/可选 | 默认All；选项按BL精确联动 |
| 服务筛选 | `filters.service` | string | 核心 | Service picker/可选 | 默认All；选项按BL/Equipment精确联动；工时忽略 |

所有值只读不设置展示必填。价格文本空为`—`；已带“元”不再重复添加，未带添加“ 元”。无另一个可编辑详情字段。分页响应`list,totalCount,pageNo,pageSize,hasMore,warnMany,resultLimit`；无数量、序列号、条码、批次、库存、附件、仓位。

## 4. 搜索、过滤、默认、排序、分页与Tab

- Tab code/label：Service=`合同 + 服务`，Maintenance=`工时`。
- 没有自由关键字输入。三个/两个picker均All允许整表查询；空/All/全部规范为不限。
- 列表BL、Equipment、Service一律`LIKE %值%`；Service分支加id IS NOT NULL，Maintenance加BL IS NOT NULL。
- 选项级联则精确：BL选项全表distinct；Equipment按BL=选值；Service选项仅合同服务表，id非null并按BL/Equipment精确。选项去空、trim、大小写去重、升序。
- 改BL清Equipment/Service，改Equipment清Service；工时不展示Service筛选。不能把Philips的FuWu等值规则套过来。
- 每页20，上限100。Service ID ASC；工时按BL、Equipment、FY20_MP、BP_TP、two_times_labor_MC_BP_TP ASC排序，保留同BL+设备重复价格行；无用户排序/批量。
- >100常驻“查询到记录数超100个，请选择合适条件查询！”，全量仍可分页；恰100无当前告警。

## 5. 全部动作、弹层与反馈

- 搜索按钮开筛选；关闭/遮罩/返回关筛选；没有绑定拖柄拖动事件，不能假设支持手势下拉。
- BL/设备/服务picker选择执行上述联动；重置仅清条件并重载选项，不自动查；查询关筛选后请求列表，真正成功后toast“已应用搜索条件”。
- Tab清旧结果，新分类需重新查询；无确认modal。
- 卡片打开只读价格详情：合同服务含服务/类型/BL/设备/价；工时含BL/设备/三价；关闭不提交。
- 首屏“重试刷新”、追加重试、触底追加、返回；访问日志SaveUsedlog静默失败。
- 当前没有ActionSheet、编辑价、增删、导出、打印、报价提交、批量、日期筛选、附件、撤销或作废。

## 6. 状态、权限、错误与边界

- withPageAuth/auth-state认证后初始化；后端CRM独立14天会话并查员工档案，价格where不使用role/area scope。不能由BL=业务线推测按业务线授权。
- 15秒HTTP；空配置/空session/非2xx/HTML/非对象/success=false产生错误。此页独立request函数将success=false转普通Error、**不保留resultType**，`handleRequestError`仅toast；页内接口会话过期不如Philips显式调用handleUnauthorized，公共准入在进入/复查仍有效。这是当前可证差别。
- 首次等待筛选骨架；取消则待查询；成功空“暂无价格记录”；reload错误清列表、空态重试；追加错误保留行并底部重试。初始化选项silent失败可留All，未有专用选项错误重试面板。
- 工时列文本转换100字符，筛选列NVARCHAR(200)，价格数字文本不做新金额范围或小数修正；Service CONVERT失败会整次query_failed。未知价不改0，真实0字符串正常显示。
- 100是结果数量提示，不是报价金额/权限阈值；没有库存负数、借还余量、在途量语义。

## 7. 旧Web对照与待确认

旧移动源`待移植/TQM/crm/SIMENSPriceBrowse.html`，前端拼SQL→`/tools/HandlerU.ashx t=GetUIPriceCondition`；相关旧284-400为级联，418-442为筛选、449-497为结果。仓库handler2523透传，未借较旧外部同名实现。

| 项目 | 状态 | 旧与当前具体对照 |
| --- | --- | --- |
| 两种表及合同服务/工时差别 | 已还原 | 旧SIMENSHetongJG.FY20_BP_Price两位小数，工时原三文本价；当前保留独立展示与字段来源 |
| 选项精确、列表包含 | 已还原 | 旧BL/Equipment精确联动，列表三列LIKE；当前未错误改成全部等值 |
| 重复工时行 | 已还原 | 当前不按BL+设备去重，补价列稳定排序和前端序号key；不漏同设备的多行价 |
| 数量门槛 | 平台差异/需确认替代方案 | 旧tatol<100才展示，≥100告警且不展示；当前>100提示但分页展示，恰100已可显示 |
| Tab结果保留 | 部分还原 | 旧双Tab内容可常驻；当前切类清结果/条件，回切需重查 |
| 详情 | 新增功能 | 旧主列表直接显示服务或三工时价；当前额外提供本地详情，不产生后端编辑能力 |
| 接口内登录过期 | 部分还原 | 当前页面准入完整，但独立request丢resultType只toast；与Philips的显式失效处理不同，需后续确认是否统一 |
| 价格授权额外层 | 无法确认 | 旧HTML/当前SQL均无角色或区域价权限，历史站点外部授权未验证 |

不得新增“折扣/含税比例/服务次数”的行业推断；本页没有这些业务键。
