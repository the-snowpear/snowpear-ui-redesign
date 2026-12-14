# /pages/PartManagement/PartsDeliverBrowse/PartsDeliverBrowse — 出库部品与库房办理

> 2026-11-29静态快照。此route包含整单分组查询及“物流发货/返库接收/库存消账”办理弹层；签收、使用确认、分站返回与财务核销不能误并为这三个动作。未运行小程序/旧站/数据库。

## 1. 定位、用户目标与一秒核心信息

- Home一级“部品管理→出库部品”。按部品/单据/客户/区域/流转状态查出库记录，按出库单聚合核对，然后处理库房物流、返库接收或库存整行消账。
- 一秒信息：出库单号、医院/机型/区域/申请人/RefNo，每件部品名称/编号、SN/防伪、数量、消账类型与七流转日期。
- 查询有效员工会话，无区域/本人角色范围。当前库房写操作要求HR员工在职状态为正式或试用且login唯一取到有效姓名，**没有GM/PD或申请人本人判断**；这是与旧页的已证实权限差异，不能按标题推断“库房专用”。
- 数据链 `/api/PartsDeliver/GetBrowseList/GetSearchOptions`→PartsDeliverBrowseService→`未返库部品View/AreaIndexTable/HRPersonalInfoTable`；`GetOperationDetail/SaveShipment/SaveReturnReceipt/SaveWriteoff`→PartsDeliverWriteService(partials)→PartsDeliver_MainTable/DetailTable、PartsApply_MainTable、PartsStockTable、PartsStock_DetailTable、DispatchDetailAllView、SendMessageTable。
- 证据页面JS:12-39,48-83,107-304,390-405；warehouse-actions.js:12-35,77-255；WXML:49-77与warehouse-actions.wxml；后端PartsDeliverBrowseService.cs:41-146，WriteService.cs:20-151及.Actions.cs:38-173。

## 2. 入口、出口、路由参数、返回与刷新

- Home.js:661进入本完整route，无query；onLoad只加载筛选选项和日志，**首次不执行列表查询**。
- 卡片并不跳详情route，只有“复制”单号和“库房办理”按钮。办理目标内部`{refNo,deliveryNo}`，GetOperationDetail要求主单单号和RefNo匹配；取得整单全部完整库存明细，而列表只呈现符合筛选的明细，办理件数可能多于当前筛选卡片件数。
- 关闭办理/筛选后留列表；goBack先关办理、再筛选，正常navigateBack；无历史页面栈时reLaunch `/pages/Home/Home`。无eventChannel或上游返回数据。
- 办理保存成功reload当前列表查询（若有），再重新GetOperationDetail，清选择/编辑草稿，不自动关办理；noOp展示“资料未变化，已确认当前记录。”。
- 下拉仅已有_activeQuery且两层关闭才reload；触底同条件追加。返回前后台中若保存/加载响应迟到，页面只重新查询结果、不自动重放写。
- 当前本route**没有导航到** `/pages/Home/DispatchDetail/DispatchDetail?refNo=...`。签收/使用/分站返回在派工详情的action `partsSign/partsUsageConfirm/partsReturn`，用户需从原有派工入口独立进入；这里不能画成现有“点击直接转派工”路线。
- 该派工route请求`GetDispatchPartsWorkflowOptions {refNo,actionType}`、`GetDispatchPartsWorkflowDetail {refNo,actionType,deliveryNo}`、`SaveDispatchPartsWorkflow`；回传payload含各物流字段、items/status/memo和Sign/Comeback附件。这些已交派工组独立写完整业务，本页仍明确**没有现成跨页跳转和返回刷新协议**。

## 3. 全量字段表

### A. 整单列表（只读）

| 中文名 | API键 | 类型/格式/单位 | 优先级 | 展示与来源/空值 |
| --- | --- | --- | --- | --- |
| 出库单号 | `list[].deliveryNo` | string | 核心 | 零件领用申请单号；空`—`，可复制 |
| 受付号 | `list[].refNo` | string | 核心 | RefNo，空`—` |
| 用户/医院 | `list[].customerName` | string | 核心 | CustomerName，空`—` |
| 设备型号 | `list[].apparatusModel` | string | 次要 | ApparatusModel，空`—` |
| 区域 | `list[].area` | string | 次要 | Area，空`—` |
| 申请人 | `list[].applicant` | string | 核心 | 申请人，空`—` |
| 库存件ID | `parts[].nameId` | nullable int | 核心 | 隐藏，name_id |
| 部品名称 | `parts[].partsName` | string | 核心 | 卡片，空`—` |
| 部品编号 | `parts[].partsNo` | string | 核心 | 卡片，空`—` |
| 序列号 | `parts[].seriesNo` | string | 核心 | 卡片，空`—` |
| 防伪号 | `parts[].captcha` | string | 核心 | 卡片，空`—` |
| 出库数量 | `parts[].qty` | nullable int，件 | 核心 | Qty，不按空值改0；不是余量 |
| 经办人 | `parts[].operator` | string | 次要 | 经办人 |
| 消账类型 | `parts[].status` | string | 核心 | 消账类型，空“未标注”；含售、其他类型仅区别文本，不造状态机 |
| 出库日 | `parts[].outDate` | yyyy-MM-dd或空 | 次要 | 出库时间 |
| 发货日 | `parts[].deliveryDate` | yyyy-MM-dd或空 | 次要 | 发货日期 |
| 客户签收日 | `parts[].signDate` | yyyy-MM-dd或空 | 次要 | 客户签收时间 |
| 使用确认日 | `parts[].confirmDate` | yyyy-MM-dd或空 | 次要 | 使用状态确认日期 |
| 返回日 | `parts[].returnDate` | 历史string，RTRIM | 次要 | 分站返回_接收日期；非ISO原文保留 |
| 回签日 | `parts[].returnSignDate` | yyyy-MM-dd或空 | 次要 | 收货确认时间；不是库房receiptDate字段别名 |
| 消账日 | `parts[].writeoffDate` | yyyy-MM-dd或空 | 次要 | 消账日期 |
| 备注 | `parts[].memos` | string | 次要 | 库存memos去LF/CR/TAB/空格；非空显示 |
| 库房 | `parts[].storeHouse` | string | 详情 | API有、列表不显示 |
| 棚架 | `parts[].address` | string | 详情 | API有、列表不显示 |
| 在库量 | `parts[].nowStock` | nullable int，件 | 详情 | API有、不显示；库存now_stock |
| 历史贷出1 | `parts[].lastStock` | nullable int，件 | 详情 | API有、不显示；**来自last_stock1** |
| 申请主单ID | `parts[].appId` | nullable int | 详情 | API有、不显示 |
| 申请明细ID | `parts[].appDetailId` | nullable int | 详情 | API有、不显示 |
| 库存标志 | `parts[].hso` | string | 详情 | API有、不显示，无新业务解释 |

响应`totalCount`=匹配出库单数、`totalPartCount`=匹配部品行数，均显示；pageNo/pageSize/hasMore标准分页。没有出库金额合计。

### B. 物流发货表单（GetOperationDetail.shipment；保存同名键）

| 中文名 | API键 | 类型/格式/长度 | 优先级 | 编辑/必填/来源与边界 |
| --- | --- | --- | --- | --- |
| 版本 | `version`→`expectedVersion` | SHA256 string | 核心 | 隐藏必需，提交防并发改写 |
| 收货人 | `receiver` | string，UI200/后端100 | 核心 | 必填，PartsDeliver_MainTable.签收人 |
| 发货方式 | `way` | string，UI200/后端100 | 核心 | 必填自由输入，不是固定6发货方式picker |
| 发货日期时间 | `date` | yyyy-MM-dd HH:mm，保留原秒 | 核心 | 必填，日期+时间picker；有效≥1753 |
| 预计到货日期 | `expectedDate` | string≤30，历史可文字 | 次要 | 可空/可清除；未改保留旧原文/NULL/秒，改后需有效日期 |
| 运输公司 | `company` | UI200/后端100 | 次要 | 可空 |
| 运单号 | `trackingNo` | UI200/后端100 | 核心 | 可空，不强制快递格式 |
| 发货箱数 | `boxCount` | UI30/服务先50，再int32 | 次要 | 可空→NULL，可有符号整数，无新非负门槛 |
| 发货人 | `sender` | UI200/后端100 | 次要 | 可空，保存空时用actor |
| 运输联系人 | `contact` | UI200/后端100 | 次要 | 可空 |
| 运输联系电话 | `phone` | UI200/后端100 | 次要 | 可空，无手机regex |
| 物流备注 | `memo` | UI1000/后端400 | 次要 | 可空，后台再检查实际列字节容量 |
| 最近录入人 | `inputer` | string | 详情 | 只读，服务器actor |
| 最近录入时间 | `inputTime` | ISO string | 详情 | 只读GETDATE |

### C. 办理明细GetOperationDetail.parts[]（27键）

| 中文名 | API键 | 类型/格式/单位 | 优先级 | 显示/编辑/隐藏条件 |
| --- | --- | --- | --- | --- |
| 出库明细ID | `detailId` | string正整数 | 核心 | 隐藏操作身份，不能替为AppDetailId |
| 库存ID | `nameId` | string正整数 | 核心 | 隐藏操作身份 |
| 版本 | `version` | SHA256 string | 核心 | 隐藏，返库/消账发expectedVersion |
| 部品名称 | `partsName` | string | 核心 | 返库/消账卡片 |
| 部品编号 | `partsNo` | string | 核心 | 返库/消账卡片 |
| 序列号 | `seriesNo` | string | 核心 | 返库核对 |
| 防伪号 | `captcha` | string | 核心 | 返库核对 |
| 原出库数量 | `quantity` | int，件 | 核心 | 原数显示、消账默认数，不等于剩余 |
| 当前库房 | `storeHouse` | string | 次要 | 消账picker初值 |
| 当前棚架 | `address` | string | 次要 | 消账输入初值 |
| 当前部品状态 | `stockStatus` | string | 次要 | 消账状态picker初值 |
| 实时在库 | `nowStock` | nullable int，件 | 核心 | 消账摘要；NULL显示— |
| 实时贷出 | `lastStock` | nullable int，件 | 核心 | 来自库存**last_stock**，不同于列表last_stock1 |
| 使用状态 | `usageStatus` | string | 详情 | API有，当前办理模板未显示/不控制可返库 |
| 分站返回日 | `returnDate` | string历史原文 | 次要 | 返库显示 |
| 返回发货人 | `returnSender` | string | 次要 | 返库显示，通知目标取整单末行该人 |
| 库房接收状态 | `receiptStatus` | 正常/异常/空或历史 | 核心 | 草稿receiptStatusDraft编辑，已接收展示 |
| 库房接收备注 | `receiptMemo` | string | 核心 | 草稿receiptMemoDraft，UI1000/后端400；异常必填 |
| 库房接收人 | `receiptActor` | string | 次要 | 已接收只读，保存取actor |
| 库房接收时间 | `receiptDate` | ISO string | 次要 | 只读，非空显示已接收，不禁止再次修改 |
| 消账摘要 | `writeoffSummary` | string | 核心 | 消账form.summary初值 |
| 消账备注 | `writeoffMemo` | string | 次要 | form.memo初值，UI1000/后端400 |
| 消账人 | `writeoffActor` | string | 详情 | API有，当前模板未显示 |
| 消账日期 | `writeoffDate` | ISO string | 核心 | 非空已消账，禁返库/消账 |
| 可接收 | `canReceive` | bool | 核心 | 当前仅writeoffDate为空，无返回前置 |
| 可消账 | `canWriteoff` | bool | 核心 | 当前仅writeoffDate为空 |
| 禁用原因 | `disabledReason` | string | 核心 | 已消账“该明细已销账，不能重复办理” |

消账可编辑六字段：`quantity`正整数≤2147483647，`summary`、`status`、`storeHouse`、`address`（UI200/后端100）必填，`memo`可空；保存附`detailId,nameId,expectedVersion,refNo,deliveryNo`。**没有可继续办理的remainingQuantity字段。**

操作详情header还含`refNo,deliveryNo,applicant,readOnly,disabledReason,canShip,canReceive,canWriteoff`与`storeHouses/summaries/statuses/receiptStatuses`枚举；本地`selected`只控制本次返库勾选，不提交为数据库列。

## 4. 搜索、过滤、默认、排序、分页与枚举

| 筛选 | filters键 | 默认、准确匹配 |
| --- | --- | --- |
| 部品列/文本 | `partsSelector`,`name` | PartsNo/PartsName，默认PartsNo；去全部空白，所选列LIKE |
| 标识列/文本 | `snSelector`,`serialNumber` | CAPTCHA/SeriesNo，默认CAPTCHA；去全部空白，所选列LIKE |
| 区域 | `area` | All；**Area精确=**；候选AreaIndexTable按IndexNo |
| 申请人 | `worker` | All；申请人LIKE；候选非离职/退休且所在部门有正式员工，department·name标签 |
| 用户名称 | `customerName` | 空；去全部空白后CustomerName LIKE |
| 设备型号 | `models[]` | 空数组；ApparatusModel多值LIKE OR；本地支持选项关键字、保留已选 |
| 消账类型 | `statuses[]` | 空数组；消账类型多值LIKE OR |
| 受付号 | `refNo` | 空；去空白；除值All外始终生成RefNo LIKE，包括空的LIKE%%排NULL |
| 出库单号 | `deliveryNo` | 空；去空白，零件领用申请单号LIKE |
| 出库日期起止 | `outDateFrom/outDateTo` | yyyy-MM-dd或空，CONVERT文本>=/<=包含日 |
| 消账日期起止 | `writeoffDateFrom/writeoffDateTo` | yyyy-MM-dd或空，同日边界 |
| 已发货 | `delivered` | ''不限/Y是/N否，查发货日期 |
| 已签收 | `signed` | 同三值，查客户签收时间 |
| 已确认 | `confirmed` | 同三值，查使用状态确认日期 |
| 已返回 | `returned` | 同三值，查分站返回_接收日期 |
| 已回签 | `returnSigned` | 同三值，查收货确认时间 |
| 已销账 | `writtenOff` | 同三值，查消账日期 |

- 六流转Y实际`列 IS NOT NULL OR 列<>''`，N为`列 IS NULL OR 列=''`，保留历史OR与日期隐式转换行为，不改成严格AND非空。模型/状态数组含字面All则整维不限。
- 状态可选9项原文code=label：原返、良返、售返、售未、售租、续借、DOA、归还、移库。没有“已归还/待归还”的新code。
- 区域改变仅未选具体型号时重载型号候选；型号按区域LIKE范围从未返库部品View distinct，已选型号不丢。日期起>止前端拒绝“开始日期不能晚于结束日期”；后端严格yyyy-MM-dd。
- 初次不查，点击查询空条件也会有RefNo LIKE%%；重置只清草稿并重新取选项，不查询；关闭筛选恢复已提交条件，不把未提交草稿污染下次分页。
- 按单号DESC DENSE_RANK整单分页，默认20单、上限50；同单**匹配行**全部同页，行按name_id/AppDetailID；totalCount与totalPartCount分别单/行，无用户排序。查询没有>100告警。
- 办理Tab：shipment物流发货、receipt返库接收、writeoff库存消账；不是独立route、无分页。
- 接收状态code=label正常/异常。消账摘要当前8项：原返、良返、售返、售未、续借、DOA、归还、移库（**没有售租**）；部品状态良/不良/待试/未知（**没有DOA作为部品状态**）。
- 消账固定库房code/label：BJNLS北京牛栏山库房；BJCD成都办公室；SHXH上海办公室；BJGZ广州办公室；BJSY沈阳办公室；BJXA西安办公室；SHWH武汉办公室；BJXJ新疆办公室；BJDX北京大兴；BJSGZ北京石各庄；BJYL北京雨霖大厦1；BJYL2北京雨霖大厦2；SHHO上海办公室。不是库存入库动态StorehouseTable选项。

## 5. 全部操作、确认、写入与反馈

### 查询与导航

- 打开筛选、关闭/遮罩/原生返回/拖柄关闭；文本、两列selector、区域/申请人、型号展开/关键字/逐项toggle/清空、消账类型toggle/不限、六三态流转、四日期及清除、重置、查询、首屏/追加重试、下拉/触底。
- “复制”调用setClipboardData，不写业务；scrollTop>400且弹层关时回顶部。
- “库房办理”先GetOperationDetail，加载错误面板“资料加载失败/重新查询”；不使用列表旧数量直接写。打开时默认shipment。
- Tab切换saving时禁用；内容按readOnly、canShip/Receive/Writeoff、needsQuery/loading/error决定操作按钮；没有隐藏金额或财务核销操作。

### 物流发货（核心写）

- 编辑10输入+备注，日期picker可分别选日期/时分，先选时间无日期提示“请先选择日期”；改日期保留已有时分秒，空起点明确00:00；预计日期可清空，历史文字显示“历史原值…未修改时保留”。
- 保存前收货人/方式/日期必填；modal标题“确认物流发货”，正文“确认保存本单物流发货信息？”；SaveShipment发送表单与expectedVersion。
- 后台锁主单/明细/库存，物流内容未变返回noOp不重复通知；有改动核版本，再按实际数据库字符字节容量校验。更新主单运输信息、输入人/时间，通知申请人“部品发货通知”写SendMessageTable（附医院/机型），不直接发送微信。

### 返库接收（核心批量写）

- 未消账明细可勾选、再次点取消；每件正常/异常二选、备注，异常必填；没有全选按钮/数量编辑/部分件数接收。
- 至少一件，提交项最多200；modal标题“确认返库接收”，正文“确认保存所选 N 条部品的返库接收信息？”；SaveReturnReceipt `{refNo,deliveryNo,items:[{detailId,nameId,status,memo,expectedVersion}]}`。
- 后端重复detailId/无效身份拒绝，逐件RequireOpen/版本核验；同人同状态同备注已接收返回noOp，其他允许修改到当前状态；每件更新分站返回_物流部接收状况/备注/人/日。
- 通知沿旧整单末条ReturnSender目标入队“部品返回签收通知”，消息列本次变化件；不是每件发一个，不增加库存数量。

### 库存消账（危险核心写）

- 选一未消账件，默认数量=原出库，状态/库房/棚架取当前库存；6字段编辑，无批量消账。
- 校验正整数≤2147483647、摘要/状态/库房/棚架完整；modal标题“确认库存消账”，正文原文“本次数量 X，原出库 Y。提交后该明细整行消账，不再保留可继续办理的余量。确认继续？”。
- SaveWriteoff `{refNo,deliveryNo,detailId,nameId,expectedVersion,quantity,summary,status,storeHouse,address,memo}`。
- 续借：只改库存Abstract和memos，不改now/last；DOA/良返/原返/移库：last_stock-=量、now_stock+=量并改摘要/备注/库房/棚架/状态；售返/售未/归还：hso=NULL、last_stock-=量，不加now_stock，改同样属性。
- 所有摘要均将整条出库明细写消账类型/备注/日期/人，新增PartsStock_DetailTable io=1/action=销账；有申请人就入“部品销账通知”队列。不是仅扣本次数量后保留剩余行。
- 后端不要求本次数量≤原出库Qty，只要求库存last_stock足够且合法；即使X<Y也整行结束。不能在设计中显示可继续归还余量或承诺部分归还分批完成。

### 通用反馈/关闭

- 保存中禁重复、切Tab和输入；成功“保存成功，正在重新查询当前状态。”并列表/办理重查；无变化“资料未变化，已确认当前记录。”。
- validation_failed保留当前表单可修正；状态变化/结果未知设needsQuery、禁写并提示重新查核；网络无响应“提交结果尚未确认。请重新查询并核对当前记录，再决定后续操作。”，绝不自动重放。
- “重新查询”随时读现状（saving/loading禁），会丢未保存草稿；关闭没有放弃确认。拖柄dy≥72且>abs(dx)*1.2关闭，水平更强且>12不作垂直拖；系统返回先关顶层。
- 当前办理没有附件picker/预览/下载、撤销、作废、删除出库单、恢复消账、财务核销。

## 6. 状态、权限、登录、错误与数量边界

- withPageAuth/auth-state先认证。Controller BusinessSessionService有效SessionId、绑定Login/OpenId/时间14天；写Actor要求恰一正式/试用员工、姓名非空；无部门/区域限制。测试记录GetOperationDetail可读readOnly，写testmode_readonly拒绝。
- 列表初次待查、有查询时骨架；首屏失败清结果显示error+重试；空“没有匹配的出库记录”；more失败保留底部重试。选项独立loading/error/重试，不把加载失败当无候选。
- 办理主单+refNo不匹配拒绝；必须至少一完整库存INNER JOIN明细；缺库存关联不伪造可办件。GetOperationDetail对整单读取，不能只拿列表筛选结果做批量。
- writeoffDate非空禁返库接收/消账，物流仍可更新；receiptDate非空只显示已接收，不禁止改接收信息。**returnDate空/提货标签不返/使用状态异常目前不影响CanReceive，只检查未消账**。
- version哈希包含主单物流或明细/库存状态，事务UPDLOCK/HOLDLOCK重读；变更报state_changed。相同物流/接收noOp不重复通知；消账已完成报operation_completed，无反向动作。
- 除续借外，last_stock/now_stock必须非NULL，last≥本次数，now≥0，返回入库加法不超intMax；异常报stock_inconsistent“历史库存不足或数量异常，请核对库存后再办理；本次未保存”。负库存/NULL不当0，不允许后台自动修复。
- 已消账明细没有剩余数量字段。续借也会写整条消账日期而禁后续；租赁rentDate续办在本页不存在。列表last_stock1与办理last_stock是不同源，不能用列表贷出数替后台核减依据。
- 发货箱数保留旧有符号int，不新增正数约束；备注前端1000/服务400、地址200/服务100，UI允许长度不保证可存，后台还探实际列字节容量，超长不截断而报错。日期≥1753，历史预计文字未改保留、改后校验；没有预计≥发货日期条件。
- 无价格权限、金额门槛、100条告警、条码/批次/在途量。本页未提供写接口超时后“保证未保存”；重新查询是结果确认而非重试幂等承诺。

## 7. 旧Web对照、明确差异与需决定项

权威旧移动页`待移植/TQM/part/PartsDeliverBrowse.html`、`PartsDeliverDetail.html`，属于部品管理；真实查询`/tools/HandlerU.ashx GetQueryResult`、物流/接收/消账`/tools/HandlerPart.ashx PartsDeliverSendDataSave/PartsDeliverReSignSave/UpdateStockForWriteOff`，仓库handler，不混外部同名。旧详情的申请/签收/使用/返回/财务核销还需跨组保留，不能只取三个库房Tab就称整页已齐。

| 能力/差异 | 状态 | 旧与当前明确对照/证据 |
| --- | --- | --- |
| 整单分组、筛选、七日期与明细 | 已还原 | 旧Browse587-748逐条件；当前完整列和NULL/OR语义保留，补稳定按单分页不拆单 |
| 出库单号输入 | 新增功能 | 旧输入框误复用RefNo ID，搜索无独立单号条件；当前deliveryNo独立查零件领用申请单号 |
| 六流转是/否 | 平台差异/需确认替代方案 | 旧每组独立Y/N复选可同时勾，生成两条件AND；当前每组不限/是/否互斥，不能表达原同时勾选的集合 |
| 物流发货字段 | 已还原 | 旧物流模态编辑收件人/方式/日期/运单/联系人/电话/备注；当前另将旧API可接但旧页传空的公司/箱数/发货人/预计日期开放编辑并保留历史值 |
| 库房操作权限 | 部分还原 | 旧Detail.GetPartsWorkFlow1210仅申请人本人、Authority含PD或login=SPECIAL_ACCOUNT_HR显示所有流程按钮；当前正式/试用员工均可办物流/返库/消账，无申请人/PD检查。需用户决定恢复旧限制或确认新增授权，不可默认为“仅库管” |
| 返库候选范围 | 部分还原 | 旧HandlerPart.GetbpfhqsPartsListBPLZ1808-1813需提货标签<>不返且IS NOT NULL；当前CanReceive仅消账日空，可选未返回/不返件。需核是否预期放开 |
| 接收数量与重复 | 已还原 | 旧按整条明细保存状态无接收量；当前允许勾选部分行、单行没有数量拆分，保存后可改直到消账，新增版本/noOp保护 |
| 售租及租赁后续 | 未还原 | 旧摘要picker包含售租(旧Detail692)；旧UpdateStockForWriteOff1949支持售租只改摘要，1971旧售租可写rentDate/组合类型。当前列表仍可查售租，但可写摘要8项排除售租，无rentDate/旧类型后续分支 |
| 库存备注覆盖 | 部分还原 | 旧HandlerPart1946-1957库存memos赋值被注释、备注只入出库明细/日志；当前三分支直接写库存memos=request.memo，可能覆盖库存原备注。需业务决定，不因“都是备注”合并 |
| 整行消账/部分数 | 已还原 | 两端按一次明细消账；当前明确提示数量少于原数仍全行关闭，不新增剩余量。当前增加正数/实时库存与重复办理保护 |
| 各流程附件 | 未还原 | 旧物流Deliver、返库Resign、消账Writeoff各有上传/附件模态与关联；当前库房办理无附件功能。派工签收Sign/返回Comeback附件不等价这些类型 |
| 签收/使用确认/分站返回 | 部分还原 | 功能在`/pages/Home/DispatchDetail/DispatchDetail?refNo=`的partsSign/partsUsageConfirm/partsReturn承接，当前本列表无到该route的跳转。旧出库详情原可同页发起，这条入口路径未恢复 |
| PC使用确认内DOA/维修入口 | 部分还原 | 额外PC对照`D:/Project/webdatabase/TQ/PartsDeliverDetail.html:1835-1901`含DOA→PartsDoaBrowse.html?name_id=库存ID、维修→PartsDetail.html?name_id=库存ID&repair=次数+1；当前虽有独立DOA/维修route，DispatchDetail的部品卡WXML:288-295没有bindtap，JS无该两深链。不能以独立页面存在就声称原工作流入口恢复；PC维修以部品ID计次与当前nameId+pddId档案身份也不等价 |
| 财务核销 | 未还原 | 旧Detail.financeOffAddSumbit2574、GetPartsUsedList2581属于财务核销，不是SaveWriteoff库存消账；当前本页无入口/对应API，财务组已核未找到其25route等价承接，不以收费单价确认冒充 |
| 模块事务/状态冲突 | 新增功能 | 当前锁/版本/noOp、结果不明重查，旧多处前端控制不足；不代表已创建持久幂等单据 |

需用户决定项：库房写权限放开、未返回/不返件接收、售租/租赁后续、库存备注覆盖、缺失三种附件、从出库列表发起派工流程入口与财务核销。全部只记录证据，本任务不修源码或数据库。
