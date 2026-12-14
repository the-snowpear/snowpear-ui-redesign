# /pages/PartManagement/PartsDoaBrowse/PartsDoaBrowse — DOA部品索引

> 快照2026-11-29，静态业务采集。source-map显式指向PC `D:/Project/webdatabase/TQ/PartsDOABrowse.html`，它是报告填写页，不是当前独立列表的旧同名来源。

## 1. 定位、用户目标与一秒核心信息

- Home一级模块“部品管理→DOA部品”。按出库明细的消账类型DOA定位报告对象；不是搜索已经创建的PartsDoa_Table报告。
- 一秒信息：出库单号、医院、工单、机型及匹配的部品名称/编号/数量，点具体部品填写报告。
- 有效绑定员工会话可查询，无区域、本人、价格、GM分档。没有角色定义或使用频次推测。
- `PartsDoaController.GetList`复用`PartsDeliverBrowseService.GetListAsync`，强制`statuses=[DOA],partsSelector=PartsName`，查询`未返库部品View`；20张单/页、总数是分组单数，不是报告数。
- 主证据：页面JS:5-30、WXML:4-13；Controller:20-27；PartsDeliverBrowseService:13-91。

## 2. 入口、出口、参数与刷新

- Home.js:663，`key=partHandle`进入本route，无query；首次即search，空条件也查询DOA出库集合。
- `openDetail`按行nameId进入 `/pages/PartManagement/PartsDoaDetail/PartsDoaDetail?id=<nameId>&deliveryNo=<单号>&appDetailId=<申请明细ID>`，全部encodeURIComponent。`id`是库存件ID，`appDetailId`是申请明细而非出库detailId。
- WXML实际`data-id=part.nameId || item.deliveryNo`，缺库存ID时兜底单号会被详情正整数校验拒绝，不说明它可用单号替代库存ID。
- 返回列表无onShow刷新协议、无eventChannel；报告保存后返回不会自动重查。下拉reload最后提交query，触底loadMore；新查询从第一页。
- 无从本列表直接库存详情、维修详情、派工签收或财务核销的跳转。

## 3. 全量字段表

| 中文名 | API键 | 类型/格式/单位 | 优先级 | 展示/编辑/必填 | 来源与空值语义 |
| --- | --- | --- | --- | --- | --- |
| 部品名称筛选 | `keyword` | string，trim | 核心 | 输入/可空 | 转filters.name，PartsName包含匹配；模板默认maxlength100 |
| 工单号筛选 | `refNo` | string，trim | 核心 | 输入/可空 | RefNo包含匹配；模板默认maxlength100 |
| 出库单号 | `list[].deliveryNo` | string | 核心 | 列表只读/导航 | 零件领用申请单号 |
| 工单号 | `list[].refNo` | string | 核心 | 列表只读 | RefNo |
| 医院/用户 | `list[].customerName` | string | 核心 | 列表只读 | CustomerName |
| 设备型号 | `list[].apparatusModel` | string | 次要 | 列表只读 | ApparatusModel |
| 区域 | `list[].area` | string | 详情 | API有、模板不展示 | Area |
| 申请人 | `list[].applicant` | string | 详情 | API有、模板不展示 | 申请人 |
| 库存件ID | `parts[].nameId` | nullable int | 核心 | 隐藏导航/必需 | name_id，缺值不能生成可靠报告 |
| 部品名称 | `parts[].partsName` | string | 核心 | 列表只读 | PartsName |
| 部品编号 | `parts[].partsNo` | string | 核心 | 列表只读 | PartsNo |
| 数量 | `parts[].qty` | nullable int，件 | 核心 | 列表只读 | 原出库数量，未作本页正数校验 |
| 序列号 | `parts[].seriesNo` | string | 详情 | API有、不显示 | SeriesNo |
| 防伪号 | `parts[].captcha` | string | 详情 | API有、不显示 | CAPTCHA |
| 经办人 | `parts[].operator` | string | 详情 | API有、不显示 | 经办人 |
| 消账类型 | `parts[].status` | string | 核心 | API过滤；模板固定DOA | LIKE %DOA%，可能是组合状态，不是精确等值 |
| 出库日 | `parts[].outDate` | yyyy-MM-dd | 详情 | API有、不显示 | 出库时间 |
| 发货日 | `parts[].deliveryDate` | yyyy-MM-dd | 详情 | API有、不显示 | 发货日期 |
| 签收日 | `parts[].signDate` | yyyy-MM-dd | 详情 | API有、不显示 | 客户签收时间 |
| 使用确认日 | `parts[].confirmDate` | yyyy-MM-dd | 详情 | API有、不显示 | 使用状态确认日期 |
| 返回日 | `parts[].returnDate` | string历史原文 | 详情 | API有、不显示 | 分站返回_接收日期，RTRIM |
| 回签日 | `parts[].returnSignDate` | yyyy-MM-dd | 详情 | API有、不显示 | 收货确认时间 |
| 消账日 | `parts[].writeoffDate` | yyyy-MM-dd | 详情 | API有、不显示 | 消账日期 |
| 备注 | `parts[].memos` | string | 详情 | API有、不显示 | 去LF/CR/TAB/空格后的库存备注 |
| 库房 | `parts[].storeHouse` | string | 详情 | API有、不显示 | StoreHouse |
| 棚架 | `parts[].address` | string | 详情 | API有、不显示 | address |
| 在库量 | `parts[].nowStock` | nullable int，件 | 详情 | API有、不显示 | now_stock，非在途量 |
| 历史贷出量 | `parts[].lastStock` | nullable int，件 | 详情 | API有、不显示 | 此列表来自last_stock1，不等价库存写入last_stock |
| 申请主单ID | `parts[].appId` | nullable int | 详情 | API有、不显示 | AppID |
| 申请明细ID | `parts[].appDetailId` | nullable int | 核心 | 隐藏导航 | AppDetailID |
| 库存标志 | `parts[].hso` | string | 详情 | API有、不显示 | hso，无模板业务解释 |
| 单数/明细数 | `totalCount`、`totalPartCount` | int | 核心/详情 | 单数显示，明细数不显示 | 页面“共N份单据”，不得写N份报告 |

空字符串在本页多数原样绑定为空，无统一`—`；无编辑报告字段、金额、批次、条码或附件。

## 4. 搜索、默认、排序、分页与Tab

- 默认立即查，固定消账类型`LIKE '%DOA%'`；keyword去全部空白后PartsName包含，refNo去全部空白后RefNo包含；两者AND。
- 默认refNo空仍生成`RefNo LIKE '%%'`，因此SQL NULL RefNo行不包含；不是无条件DOA全表。
- 同出库单号按数据库排序规则分组，`DENSE_RANK(单号DESC)`，20单一页、最多50；同一单的匹配部品不跨页，行序name_id/AppDetailID。
- 只带匹配DOA明细，不补同单非DOA行；统计totalCount是匹配单数，totalPartCount是匹配明细数。
- 没有Tab、区域筛选、状态筛选、日期筛选、用户排序、批量操作、数量告警或金额门槛。

## 5. 操作与反馈

1. 输入部品名称、工单号；点“查询”或任一输入键盘搜索，从第一页reload。
2. 点部品“填写报告”进入复合身份详情，不先检查报告是否存在、不弹确认。
3. 下拉刷新、触底追加与底部重试共用分页器；首屏失败空态“重试刷新”。
4. 原生返回离页；没有本页专有返回拦截、弹窗、抽屉、ActionSheet、删除、作废、导出、附件处理或写接口。

## 6. 加载、空、权限、失败与边界

- 公共withPageAuth/auth-state保障认证后挂载。后端BusinessSessionService要求员工绑定、有效OpenId和LastLoginTime、14天期限；无业务角色过滤。
- loading时标题“正在查询”；空行显示“正在加载部品记录”或“暂无匹配的DOA部品”。reload失败清空列表，显示错误+重试；追加失败保留行，底部错误。
- 测试模式后端先查真实DOA集合，第一页前置测试单并把测试行status置DOA；前端照常导航，不在本地造卡。真实写接口拒绝测试ID。
- 关键差异边界：本列表筛选DOA为LIKE，而新报告初始化`FindSourceAsync`要求消账类型精确`='DOA'`；组合如“售租,DOA”可进入列表，但首次报告可能无法初始化。这是源代码可证的前后端契约不一致，是否实际存在组合数据待字典/运行验证，不伪造已发生案例。
- 库存件缺ID、重复DOA出库记录、已有报告绑定其他单的拒绝发生在详情，不能把列表展示成功当报告一定可填写。没有可用/在途量换算、部分归还或库存负数修复动作。

## 7. 旧Web对照与归属

| 能力 | 状态 | 旧与当前具体对照 |
| --- | --- | --- |
| 独立DOA索引 | 新增功能 | PC PartsDOABrowse是报告填写；旧移动Partsindex只是模块壳。本页新增Home可达的DOA出库查询入口 |
| 报告入口身份 | 平台差异/需确认替代方案 | 旧PC PartsDeliverDetail中使用状态DOA入口传URL name_id；调用页1835-1864实际把deliverno/partsno/partsname/qty/captcha/refno写localStorage，报告页却在756-785从sessionStorage读并删除，旧静态链存在存储不一致，不能宣称完整运行成功。当前传id/deliveryNo/appDetailId，其他基础信息从服务器真实出库行取；当前DispatchDetail无直接DOA深链，不等于恢复了旧工作流入口 |
| 已创建报告筛选 | 未还原 | 当前不查PartsDoa_Table，没有“已填写/未填写”状态、报告编号筛选；旧也未发现独立列表此能力，不把它当既有需求 |
| 组合DOA状态 | 部分还原 | 列表继承旧消账类型包含匹配，详情初始化转精确DOA，组合标签对象可读性需确认 |
| 旧页面/handler版本 | 无法确认 | PC真源URL实际指`/tools/HandlerU.ashx`；外部同根HandlerU未见DOA动作实现，不能借仓库Handler替代证明旧写成功 |

旧PC定位证据：`D:/Project/webdatabase/TQ/PartsDeliverDetail.html:1797,1835-1861,1907-1929`；报告`PartsDOABrowse.html:756-788`；当前路由`PartsDoaBrowse.js:29`。本页没有自动迁移旧sessionStorage逻辑或报告删除/撤销能力。
