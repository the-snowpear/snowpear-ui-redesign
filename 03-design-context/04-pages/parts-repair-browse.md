# /pages/PartManagement/PartsRepairBrowse/PartsRepairBrowse — 维修部品查询

> 业务快照：2026-11-29。只读源码采集；未连接数据库、旧站或微信开发者工具。旧业务主源是仓库`待移植/TQM`，不是外部较旧TQM副本。

## 1. 定位、用户目标与一秒核心信息

- 一级模块“部品管理→维修部品”。查已有部品维修档案，然后进入指定库存件与指定出库明细对应的维修详情；不是新增维修单入口。
- 一秒信息：部品名称/编号、维修状态、SN/防伪号、维修结果与人员、开始/结束日期。不能把`Status`和`part_result`合并成同一个状态。
- 页面准入为有效员工会话，无GM/区域/本人列表范围分支；维修过程的本人编辑限制发生在详情，不适用于查询列表。
- 数据链 `PartsRepairBrowse.js` → `/api/PartsRepair/GetBrowseList` → `PartsRepairRequest.Filters` → `PartsRepairService.BuildFilter/BrowseAsync` → `PartsRepairInfoView`；维修人选项`GetSearchOptions`查`HRPersonalInfoTable`。
- 证据：页面JS:8-15,28-115；WXML:30-39,52-60；`Services/PartManagement/PartsRepairService.cs:13-82`；`Controllers/PartsRepairController.cs:15-36`。

## 2. 入口、出口、参数、返回与刷新

- Home `drawerKey=parts/key=stockOutParts`进入本route，无query（Home.js:662）。进页只加载选项，420ms自动打开筛选，不查全量。
- 点卡片 `openDetail` → `/pages/PartManagement/PartsRepairDetail/PartsRepairDetail?ID=<pddId>&name_id=<nameId>`，两个值分别encodeURIComponent；`ID`是出库明细PDDID，不是维修档案id。
- 跳详情前设置实例`_returnRefresh=true`；返回onShow若存在已提交条件，reload整页。没有eventChannel返回数据，也不依赖详情明确回传“已保存”。
- 下拉刷新只在筛选关闭且已有查询时执行；触底筛选关闭时追加；未查询不加载。原生返回/侧滑先关闭筛选。

## 3. 字段全量表

所有列表字段只读；“必填”只针对筛选组与路由身份，不把展示空值当作需补录。

| 中文名 | API键 | 类型、格式、单位 | 优先级 | 展示/编辑/必填 | 来源、空值与长度 |
| --- | --- | --- | --- | --- | --- |
| 维修档案ID | `id` | string数字 | 详情 | 隐藏行键 | PartsRepairInfoView.id |
| 库存件ID | `nameId` | string数字 | 核心 | 隐藏导航必需 | name_id；传name_id |
| 出库明细ID | `pddId` | string数字 | 核心 | 隐藏导航必需 | PDDID；传ID |
| 部品名称 | `partsName` | string | 核心 | 列表 | 空“未填写部品名称” |
| 部品编号 | `partsNo` | string | 核心 | 列表 | 空“未填写部品编号” |
| 序列号 | `seriesNo` | string | 核心 | 列表 | 空`—`，无扫码功能 |
| 防伪号 | `captcha` | string | 核心 | 列表 | 空`—` |
| 维修状态 | `status` | string | 核心 | 列表 | 空“未标注状态”；已知修复、未修复、维修中、待修，未知原文仍显示 |
| 备注 | `memos` | string长文本 | 次要 | 非空显示 | 不做价格页的去空格清洗；无前端截断长度 |
| 维修结果 | `partResult` | string | 核心 | 列表 | part_result；空`—`；不等价status |
| 维修人员 | `worker` | string | 次要 | 列表 | worker；空`—` |
| 开始日期 | `startDate` | yyyy-MM-dd string | 次要 | 列表 | startDate；空`—` |
| 结束日期 | `endDate` | yyyy-MM-dd string | 次要 | 列表 | endDate；空`—` |
| 录入人 | `recoder` | string | 详情 | API有、此列表不展示 | recoder，详情显示 |
| 录入时间 | `recodeDate` | yyyy-MM-dd HH:mm:ss | 次要 | 列表 | recodedate；空“未记录录入时间” |
| 部品匹配列 | `filters.partsSelector` | enum PartsNo/PartsName | 次要 | picker | 默认PartsNo，label部品编号包含/部品名称包含 |
| 部品文本 | `filters.name` | string | 核心 | 输入/组任选 | 去全部空白，maxlength=-1 |
| 标识匹配列 | `filters.snSelector` | enum CAPTCHA/SeriesNo | 次要 | picker | 默认CAPTCHA，label防伪号包含/序列号包含 |
| 标识文本 | `filters.sNo` | string | 核心 | 输入/组任选 | 去全部空白，maxlength=-1 |
| 维修人 | `filters.worker` | string | 次要 | picker | 默认All=全部维修人；员工选项value=name、label=department·name |
| 状态筛选 | `filters.status` | string | 核心 | picker | All=全部状态、修复、待修、维修中、未修复 |
| 录入起日 | `filters.dateFrom` | yyyy-MM-dd | 次要 | date/可选 | 标签维修时间，实际recodedate；包含起日 |
| 录入止日 | `filters.dateTo` | yyyy-MM-dd | 次要 | date/可选 | 包含止日；有单独清除 |
| 关键字 | `filters.keyword` | string | 核心 | 输入/组任选 | 原文匹配，不去内部空白；maxlength=-1 |

`appearance/fault/test/analysis`虽在DTO可定义，但Browse SQL不选择正文；本页仅通过关键字查询它们，不把正文送入卡片。没有库存数量、金额、附件、批次、独立仓位字段。

## 4. 搜索、过滤、默认、排序、分页与Tab

- 至少一个有效条件才提交，否则“请选择或输入至少一个查询条件”。编号/名称与SN/防伪都为包含匹配，两个选择器后端白名单校验。
- `worker LIKE %选值%`；`Status LIKE %选值%`，所以筛选“修复”也会命中“未修复”，这是当前与旧SQL一致的真实语义，不改写为等值。
- 关键字OR匹配九列：PartsName、PartsNo、SeriesNo、CAPTCHA、memos、part_fault、part_appearance、part_test、part_analysis；与其他筛选AND。
- 日期按`CONVERT(varchar(100),recodedate,23)>=/<=`，包含当天。前端与Service未校验起日≤止日，倒置范围会正常查出空集；日期格式后端校验yyyy-MM-dd。
- 维修人选项来自非离职/非退休人员，且所属department必须存在正式员工，按department排序；不是仅worker历史表中出现者。
- 默认不查，排序recodedate DESC,id DESC，无用户排序；20条/页，后端clamp 1..50；总数同where。已接共享分页器/加载状态组件。没有Tab、批量或数量告警。

## 5. 操作、弹层、确认与反馈

| 操作 | 触发条件与完整行为 | 性质 |
| --- | --- | --- |
| 打开筛选 | 搜索、初次自动、空态开始/调整按钮；恢复最后已提交条件 | 核心 |
| 关闭筛选 | 遮罩、关闭、系统返回、拖柄下拉；未提交草稿回退已提交条件 | 查询 |
| 选择字段、维修人、状态；文本/日期输入 | 编辑草稿，日期各有清除 | 查询 |
| 重置 | 只清空筛选，不自动发查询、不清已有列表 | 查询 |
| 查询档案/键盘搜索 | 条件非空后保存快照，关筛选，从第1页查询 | 核心 |
| 卡片查看 | 两个身份参数进入维修详情；无确认 | 核心 |
| 重试刷新/底部重试 | 首屏失败重试第一页，追加失败重试同一下一页 | 恢复 |
| 下拉刷新/触底 | 已提交快照重查/追加 | 查询 |
| 回顶部 | 页面scrollTop>400且无筛选时出现 | 辅助 |

拖柄dy>72且大于水平位移关闭；横向超过12且更强时不按下拉处理。当前没有ActionSheet、删除、撤销、作废、导出、打印或写表单。

## 6. 状态、权限与边界

- `withPageAuth/auth-state`先认证再初始化，故障可重试；后端BusinessSessionService确认绑定员工、OpenId/时间有效、14天期限。普通请求换号/环境丢弃旧响应。
- 首次/新查询显示加载；无结果“未查询到相关记录”；未查询“找到你要跟进的那件部品”。失败清空本轮列表并显示“档案暂时没有加载成功/查询条件已保留，请重试刷新”；追加失败保留旧行。
- 维修人选项有独立加载与“维修人加载失败，点击重试”。初次取消搜索仍不查询。
- 测试模式由后端在真实查询第一页前置测试项，合计加1；前端走普通详情，不造数据。测试记录详情可读，写操作在详情后端拒绝。
- 无小数数量、货币规则、价格权限、低库存阈值、重复单据提交或附件限制；本页本身只读。实际没有超100告警。

## 7. 旧Web对照与待确认

旧移动页面 `待移植/TQM/part/PartsRepairBrowse.html`（部品管理）；实际查询`/tools/HandlerU.ashx t=GetQueryResult`，维修人`/tools/Handler.ashx t=GetWorkerListwithGroup`。旧页319-380的SQL、410-462的卡片和导航为对照；通用HandlerU执行前端SQL见`待移植/tools/HandlerU.ashx:4996`。

| 能力/差异 | 状态 | 具体事实 |
| --- | --- | --- |
| 部品、标识、维修人、状态、日期、九列关键字 | 已还原 | 条件和LIKE语义一致；“修复”包含“未修复”未被擅自修正 |
| 卡片全部旧业务字段 | 已还原 | 名称、编号、状态、SN、防伪、结果、人员、起止日、备注保留；当前额外展示录入时间 |
| 详情复合身份 | 已还原 | 旧`PartsRepairDetail.html?ID=PDDID&name_id=name_id`映射到相同参数的新route |
| 旧出库时间筛选 | 无法确认 | 旧HTML含出库日期表单，但Search_Click读取与SQL片段被注释(329-359)，不判为有效查询能力；当前没有该控件 |
| 列表传输与返回刷新 | 新增功能 | 旧全量一次取回；当前分页，并在任何详情返回后刷新已提交条件，旧页无此onShow协议 |
| 列表权限 | 已还原 | 两端源码均无按角色/区域/本人限制；不据页面名称推断只限维修工程师 |

未验证PartsRepairInfoView实际定义、正式员工字典当前名单或生产维修状态取值。样本和数据库值由资料包字典部分统一提供。
