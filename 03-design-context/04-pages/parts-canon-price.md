# /pages/PartManagement/PartsBrowse/PartsBrowse — CANON部品查询

> 业务上下文快照：2026-11-29。仅采集当前模板、事件、接口、SQL与旧业务行为；未运行小程序、旧站或数据库查询。字段采用当前 JSON 键；C# DTO 的 PascalCase 由 ASP.NET Core Web 默认 camelCase 输出，不能把 `NameId`/`nameId`差别判为缺失。

## 1. 定位、用户目标与一秒核心信息

- 一级模块：Home 的“部品管理→部品查询”。目标是按目录信息找到 CANON 部品及采购/修理参考价，不是库存可用量查询。
- 一秒核心信息：部品名称、Group、适用机型/部位、供货与修理状态、两种人民币价格。价格不存在按角色隐藏或折扣权限分支；只要求有效会话，不能据此编造“仅经理可见价格”。
- 当前为只读列表，没有独立详情 route、添加、库存占用或订单提交。
- 数据链：页面 `PartsBrowse.js` → `POST /api/PartManagement/GetPartsBrowseList` → `PartsBrowseRequest/PartsBrowseFilters` → `CanonPartsBrowseService.GetBrowseListAsync` → `PriceTableView`。选项接口 `GetPartsSearchOptions`返回固定 BU 字典。
- 源证据：`Senparc.Weixin.WxOpen.AppDemo/pages/PartManagement/PartsBrowse/PartsBrowse.js:16-19,56-66,105-123,409-430`；对应 WXML:64-74；`Services/PartManagement/CanonPartsBrowseService.cs:41-86,256-278`。

## 2. 入口、出口、参数、返回与刷新

- Home 的 `drawerKey=parts`、`key=partsBrowse`导航到完整 route `/pages/PartManagement/PartsBrowse/PartsBrowse`，无 query；证据 `pages/Home/Home.js:647-663`。
- 进页加载 BU 选项并写访问日志 `/api/Document/SaveUsedlog`，不立即请求全目录；正文就绪后 420ms 自动打开筛选。
- 初次关闭筛选、不查询时，结束等待并显示空态；重置清空条件和结果，不查询全表。
- 返回按钮与系统侧滑先关闭筛选，再 `wx.navigateBack()`。无跨页选择结果、eventChannel 或返回数据。
- 下拉刷新沿用最后成功查询的 mode/filters；触底请求下一页，筛选打开时不追加；重新查询成功后替换结果。

## 3. 字段全量表

优先级：核心=决定识别/价格；次要=辅助判断；详情=本页未展示但接口保留。只读字段不设置必填，筛选输入各自可空但整组至少一个有效条件。

| 中文名 | 准确 API 键 | 类型、格式、单位 | 优先级 | 展示/编辑/必填 | 来源与空值/超长语义 |
| --- | --- | --- | --- | --- | --- |
| 目录记录编号 | `id` | string | 详情 | 隐藏行键/只读 | PriceTableView.ID；空时前端用序号兜底，不参与点击操作 |
| Group/部品组号 | `partgrp` | string | 核心 | 列表/只读 | Partgrp；空显示 `--`；服务端清洗换行、TAB并 trim，最长转换 NVARCHAR(1000) |
| 部品编码 | `partcode`（JS兼容`PARTCODE`） | string | 详情 | 接口有、页面不展示 | PARTCODE；参与关键字匹配 |
| BU | `bu` | string code | 次要 | 列表显示 label/只读 | N27=CL、N22=CT、N28=MRI、N24=NM、N23=US、N21=XR、N99=OTH；未知 code 原样 |
| 部品名称 | `partsName` | string | 核心 | 列表/只读 | PartsName；空 `--` |
| TMSC部品编号 | `partsNo_TMSC` | string | 详情 | 接口有、页面不展示 | PartsNo_TMSC；不能误当列表已展示的 PartsNo |
| 供货状态 | `supplyStatus` | string，数据库原文 | 核心 | 列表/只读 | 供货状态；无固定前端状态枚举；空 `--` |
| 修理状态 | `repairStatus` | string，数据库原文 | 核心 | 列表/只读 | 修理状态；无固定前端状态枚举；空 `--` |
| 人民币购入价 | `rmbPrice1` | nullable decimal(18,2)，元 | 核心 | 列表/只读 | RMBPrice；null/空留空，真实0显示`0.00`，有效数值固定2位，不自动加币种符号 |
| 人民币修理价 | `rmbRepair1` | nullable decimal(18,2)，元 | 核心 | 列表/只读 | RMBRepair；null与0区别同价字段定义，不设最小/最大业务金额 |
| 适用机型 | `systemName` | string | 次要 | 列表/只读 | SystemName；空`--` |
| 适用部位 | `systemUnit` | string | 次要 | 列表/只读 | SystemUnit；空`--` |
| 关键字 | `filters.keyword` | string，trim首尾、保留内部空格 | 核心 | 搜索编辑/条件组任选 | 无模板maxlength；不做自动同义词或分词 |
| BU筛选 | `filters.BU` | code，默认All | 次要 | picker/可选 | 固定All+上述7值；`All`不限 |
| 组号包含 | `filters.partgrp` | string | 核心 | 输入/可选 | 中文标签`PartsNo/Group包含`，实际查Partgrp，不查PartsNo_TMSC |
| 名称包含 | `filters.partsName` | string | 核心 | 输入/可选 | 查PartsName |

接口只有搜索可使用、没有输出字段：`订货来源`参与关键字；本页没有序列号、条码、批次、仓位、数量、金额合计或附件字段。

## 4. 搜索、过滤、默认、排序、分页与Tab

- 关键字包含匹配六列：`PartsName`、`Partgrp`、`SystemName`、`SystemUnit`、`PARTCODE`、`订货来源`，列间 OR；与 BU、组号、名称筛选 AND。
- `partgrp`、`partsName`为 `%输入%`；BU也是`LIKE %code%`，不是精确相等。SQL值参数化；用户输入的 SQL LIKE 通配字符未另外转义。
- 默认`mode=default`返回空数组；仅`mode=search`且至少一个非空/非All条件才查。前端无条件提示“请选择或输入查询条件”。
- 默认排序 `Partgrp ASC, ID ASC`，没有用户切换排序。每页20，Controller上限50；`totalCount`与列表同where，`hasMore=pageNo*pageSize<totalCount`。
- 已接 `utils/pagination.js`，保存查询快照、重复触底互斥、旧响应失效；没有Tab或批量选择。后端全局BusinessTestModeFilter可统一注入列表测试项，不能因本Service没有本地测试分支就推断测试模式无效；前端不造测试数据。

## 5. 操作、弹层、确认与反馈

| 操作 | 条件、请求与结果 | 性质 |
| --- | --- | --- |
| 打开/关闭筛选 | 搜索入口、遮罩、关闭、返回均可；系统返回先关筛选 | 核心查询入口 |
| BU选择/组号输入/名称输入/关键字输入 | 仅编辑草稿；名称有清空入口；关键字键盘确认等同查询 | 查询 |
| 查询 | 至少一个有效条件；关闭筛选，请求GetPartsBrowseList；成功toast“已应用搜索条件” | 核心 |
| 重置 | 清空4条件、列表、计数和分页；关闭筛选，不发列表请求 | 查询 |
| 重试列表 | 重新查询失败条件或追加失败页，不读取未提交草稿 | 恢复 |
| 下拉刷新/触底 | 最后成功条件刷新、下一页追加 | 核心 |
| 返回 | 无筛选时navigateBack | 导航 |

本页没有行点击详情、ActionSheet、提交确认框、危险操作、撤销、作废、导入导出、打印、附件或手势批量动作。访问日志失败静默，不改变查询结果。

## 6. 状态、权限与边界

- `withPageAuth`+`auth-state`先确认登录才挂载业务；首次/重新鉴权故障可重试，复查中冻结交互，换号/环境变化丢弃旧上下文。后端WeChatUserInfo需SessionId、Login、LastLoginTime，14天过期；无区域/人员数据过滤。
- 初次等待筛选与首次查询用加载态；初次取消为“暂无部品记录/请点击搜索按钮输入条件查询”。首次失败给加载失败和重试；选项失败toast但保留固定BU兜底。
- 本页是分页失败规则的明确例外：新查询期间及失败后保留最后成功卡片/计数/条件，显示“查询失败，仍显示上次结果，点击重试”；失败查询仍由分页器保留用于retry，期间禁止追加；成功空集才清空旧结果。首次无旧结果失败显示空态重试。
- 没有100条数量告警、库存量告警或金额阈值；不要从其他价格页复制100条提示。没有价格权限遮罩。长文本由模板完整绑定；SQL转换1000字符是本页真实截断边界，不是行业名称长度规则。

## 7. 旧Web对照与待确认

权威旧页 `待移植/TQM/part/canonPartsBrowse.html`（部品管理），查询动作实际调用`/tools/HandlerU.ashx`的`GetQueryResult`，源SQL见旧页310-314、424-458；本组按仓库移动源对应`待移植/tools/HandlerU.ashx:4996`核对，不拿外部同名替代。

| 能力 | 状态 | 旧页与当前的具体对照 |
| --- | --- | --- |
| 初次提示搜索、无条件不查 | 已还原 | 旧条件为空提示“请选择条件查询！”；当前用自动筛选和条件组校验，不查全表 |
| Group、名称、BU与六列关键字 | 已还原 | 旧Partgrp/PartsName trim，关键字六列OR；当前保持同列；标签澄清Group不等于PartsNo_TMSC |
| 名称、Group、机型、部位、BU、供货/修理状态、两价 | 已还原 | 旧卡片九项业务字段在当前均有，PARTCODE与PartsNo_TMSC旧SQL存在但旧卡片未展示，当前也没有展示 |
| null价格与0价格 | 已还原 | 当前nullable decimal及amountText明确区分未提供价格与真实0，不能把空缺改0元 |
| 整体查询传输 | 平台差异/需确认替代方案 | 旧一次返回全部；当前20行分页、同Group增加ID稳定次序，业务总数完整 |
| 失败保留上次结果 | 已还原 | 旧成功回调才清空DOM；当前保留成功列表，不因新查询失败清空 |
| 价格可见范围 | 无法确认 | 旧前端与当前服务均未见价格分权；不能证明历史IIS/Session有额外约束。需业务用户确认是否就应所有登录员工可见，不自行收紧或放开 |

核对产物为静态源码事实，未验证生产PriceTableView定义、数据字典实际值和运行时旧站权限。
