# 07b · 备件、库存与价格 11 route 独立资料核验

> 初审与授权修订复验完成：2026-11-30；被审稿初审快照：2026-11-29。对象仅为 [05 来源映射 §4.4](05-source-map-and-coverage.md) 所列 11 route 的业务资料。本文是资料审计，不是重新采集、源码修复、数据库审查或全站迁移验收；不替代 07 总审计。

## 1. 正式结论与计数

- **11/11 route 已核；11/11 有各自完整的 7 个一级业务章节，共 77/77 节，未发现整节缺失。** 章节存在不单独作为业务内容正确的证明。
- 全量静态提取了 11 个页面 WXML 及其直接 include 的 2 个业务模板，共 **13 个模板**；按“每个模板内部去重、模板间相加”计 **1,244 个 `{{...}}` 绑定表达式**，另有 **439 处事件绑定**。按 route 合并本页和 include 后去重，共 **271 个 route 内 handler 名称**；这不是全局唯一函数数。
- 表达式计数包含条件、样式、壳层和循环变量，**不等于 1,244 个业务字段**；事件计数包含鉴权重试和返回拦截。只有业务绑定、显示转换、状态与动作进入语义核对，未评审视觉。
- **初审确证资料问题 3 项，涉及 2 个 route：库存 1 项、联影价格 2 项；总控授权后已修复 3/3，现存待修 0 项。** 其中库存可见字段标记 1 项、联影显示规则 1 项、联影详情字段计数 1 项。均是资料的最小更正，不要求改业务源码。
- 其余 **9/11 route 在本次有限定向检查中未新增确证遗漏或矛盾**。未新增问题不等于证明全部 SQL、权限、历史数据与异常路径均正确。
- 作者已经明确记录的库房权限差异、售租缺口、三类流程附件、财务核销、DOA 组合标签初始化等，**不重复立项、不重新计为本轮发现**。

## 2. 方法、证据路径与约束

### 2.1 核对方法

1. 已读取全局 `.claude/CLAUDE.md`、未设置 CODEX_HOME 时的 `.codex/AGENTS.md`、项目根 `AGENTS.md` / `CLAUDE.md` / `.claude/CLAUDE.md`；交付前重读根 AGENTS。权限说明仅定向参考 `docs/待移植原网页权限探索报告.md` 的备件相关入口。
2. 逐稿阅读定位、入口出口、全字段、筛选排序 Tab、全部操作弹层表单、状态校验、Web 对照七节；与 05 的 11 项清单及当前 `app.json` 注册集合交叉核对，11 项均已注册。
3. 程序提取 WXML 的 `{{...}}`、`bind*` / `catch*` / `bind:*` 事件以及 include。将事件按业务意义对照稿内操作索引，而不是要求文档逐字包含 handler 名。局部归一字段再追 JS：例如 CANON `rmbPrice1 → rmbPrice`、流转 `part.dates`、库存 `detailRowPairs`、联影 `cell.text`，避免把返回 DTO 直接当成可见字段。
4. 仅摘读引用的共享表单、动作和转换函数，以及 Controller / Service 的定向段落；核验选项值、路由身份、状态条件、确认框、重复提交与危险写入副作用。三厂家价格 SQL 位于各自 CRM Controller partial，未虚构不存在的独立价格 Service。
5. 原 Web 只定向抽查少量关键点，并固定“仓库 TQM + 仓库 tools”或“外部 PC TQ + 外部 tools”配对，未通读两套旧站、未交叉借同名 handler 补证。

### 2.2 路径约定

- `ROOT` = `D:/Project/Senparc.Weixin.Sample.WxOpen/`。
- `WX` = `ROOT/Senparc.Weixin.WxOpen.AppDemo/`。
- `BE` = `ROOT/Senparc.Weixin.Sample.WxOpen/`。
- 文档链接均为本包相对路径；源码简称仅作证据定位，不是读本文所需的运行依赖。发现项另列绝对源路径和行号。

未委派、未向作者发消息；未执行 git 操作、业务接口、数据库访问、构建、server、DevTools 或真机；未读旧 design-previews、非 Home WXSS/CSS，也未设计 UI。初审批处理为 `python -I` 的内存只读摘录，未新建临时脚本；授权修订阶段的唯一临时脚本位于 `.claude/tmp/`，执行后已清理。

## 3. 全 11 route 核对结论

“7/7”表示七节结构齐全；“绑定/事件/handler”口径见第 1 节，不代表全部绑定都是业务字段。以下只给本轮核对结论和定向证据，不复写作者的字段表或业务流程。

| route / 被审文档 | 七节 | 模板数 | 绑定 / 事件 / handler | 本轮结论与核对方法、有限范围 |
| --- | --- | ---: | ---: | --- |
| `pages/Apply/PartsApply/PartsApply` · [部品申请](04-pages/parts-apply.md) | 7/7 | 1 | 134 / 74 / 40 | 未新增确证问题。核对派工选择、三个 Tab、目录/手输明细、加减删、配送条件、草稿和附件事件；`form-state.js:2-30`、页面 JS:986-1020 与 `PartsApplyService.cs:119-169,192-205,234-262` 对应，smallint 允许范围及修复候选限制已有记录。附件四来源和先暂存再关联不缺。没有运行历史数据、锁竞争或通知队列。 |
| `pages/PartManagement/PartsBrowse/PartsBrowse` · [CANON 部品](04-pages/parts-canon-price.md) | 7/7 | 1 | 69 / 19 / 13 | 未新增确证问题。逐个可见绑定核对 WXML:64-74、JS:105-123，`partcode` / `partsNo_TMSC` 确属返回但未显示；九项可见业务字段、空价与 0、至少一条件、分页与失败保留旧结果已有说明。Service:41-86 的默认空集、输出列、排序、计数已定向核对；原 Web 仅抽查六列关键字条件。 |
| `pages/PartManagement/PartStockBrowse/PartStockBrowse` · [库存](04-pages/stock-browse.md) | 7/7 | 2 | 282 / 105 / 62 | **PV-01 已修复（初审 1 项）。** 结合 `stock-operation-sheets.wxml` 核对详情四 Tab、22 编辑字段、入库、四种出库、附件勾选/主图/删除；`stock-form` / `stock-actions` / `stock-detail` 与写 Service 的 GM/PD、GM/PM、33/11、`last_stock` 覆盖等已有记录。初审确证 `nameId` 实际在详情信息中显示，却被标为隐藏；现已更正为列表隐藏、详情只读显示。未现场确认实际库房字典和列容量。 |
| `pages/PartManagement/PartsDeliverBrowse/PartsDeliverBrowse` · [库存流转](04-pages/stock-delivery.md) | 7/7 | 2 | 199 / 77 / 46 | 未新增确证问题。连同 `warehouse-actions.wxml` 核对整单/匹配行区别、七日期、三办理 Tab、发货表单、返库勾选和整行消账确认；`warehouse-actions.js:176-255`、`PartsDeliverController.Actions.cs:10-56`、写 Service:82-122 及 Actions:88-173 证明版本、noOp、异常重查和库存分支。列表 `last_stock1` 与办理 `last_stock` 已明确区分；旧权限、候选、售租和备注差异已有定向旧源证据。未重审派工或财务其他 route。 |
| `pages/PartManagement/PartsRepairBrowse/PartsRepairBrowse` · [维修列表](04-pages/parts-repair-browse.md) | 7/7 | 1 | 66 / 34 / 18 | 未新增确证问题。WXML:30-39,52-60 与 Service:25-82 对照，卡片状态/结果不混同、录入时间确实显示、`recoder` 未显示、正文仅供关键字过滤的区别已有记录；双 ID 导航、日期倒置为空及“修复” LIKE 包含“未修复”已有说明。未确认实际视图定义或当前人员名单。 |
| `pages/PartManagement/PartsRepairDetail/PartsRepairDetail` · [维修详情](04-pages/parts-repair-detail.md) | 7/7 | 1 | 91 / 34 / 22 | 未新增确证问题。核对 WXML:8-42、JS:71-169、共享 `repair-common.js`、Service:84-175。四类正文/过程/日志、本人过程修改、三种维修结果、日期、富文本图片四来源及大小限制均已展开；返回字段 `partResult/worker/startDate/endDate` 未误写成详情已展示。保存不改 `part_result/endDate` 的区别已记录。未做旧 HTML 格式保真或图片实际可用性测试。 |
| `pages/PartManagement/PartsDoaBrowse/PartsDoaBrowse` · [DOA 索引](04-pages/parts-doa-browse.md) | 7/7 | 1 | 25 / 9 / 5 | 未新增确证问题。逐个核对 WXML:4-13 的全部卡片字段、两个查询输入和 `nameId + deliveryNo + appDetailId` 导航；Controller:20-27 强制 DOA，复用流转 Service 的分组计数，不把单数称为报告数。未显示的 SN/防伪/七日期等均已准确标注。LIKE 与初始化精确 DOA 的契约边界已有记录，未以未知 DB 推定已发生故障。 |
| `pages/PartManagement/PartsDoaDetail/PartsDoaDetail` · [DOA 报告](04-pages/parts-doa-detail.md) | 7/7 | 1 | 40 / 12 / 9 | 未新增确证问题。将动态 WXML 的 `section.fields` 展开对照 `PartsDoaService.cs:14-39`：31 报告字段、17 可编辑字段及三个原因选项相符；先 fault、单号归属/歧义、附件立即关联、导出不保存等与 JS:44-116、Controller:28-59、Service:52-105,135-175 对应。5 万元是文案不是代码门槛，已说明。旧 handler 缺实现的边界有证据，未把新接口存在当作旧后台等价。 |
| `pages/CRM/UIPriceBrowse/UIPriceBrowse` · [联影价格](04-pages/parts-price-ui.md) | 7/7 | 1 | 114 / 26 / 20 | **PV-02、PV-03 已修复（初审 2 项）。** 核对 2022 列表/详情与 2024 CT/MR/DR 六个构表分支，含 `q0..q5`、首行方案价、`uSpace`、`yb - 1.5`、`/次` 条件；Controller:441-505,658-704 对应返回与筛选。未发现把价格矩阵单位擅定为万元等问题。初审确证未知 `pb` 默认矩阵无前缀，以及“2022 详情 9 字段”多计隐藏 id；字段表及同文摘要现均已同步更正。未确认非标准 pb 或不同年限价格是否存在于实际数据。 |
| `pages/CRM/PhilipsPriceBrowse/PhilipsPriceBrowse` · [Philips 价格](04-pages/parts-price-philips.md) | 7/7 | 1 | 118 / 26 / 19 | 未新增确证问题。核对 WXML:104-132,278-331 与 JS:216-248：产品线仅详情、产品代码/12NC/折后价/保养次数的条件显示和拼接均与稿相符。Controller:325-392 证明 `Price * CutOff` 及缺列回退；CSA/PARTS 五/四筛选、切类清结果和无自由关键字已区别于另两厂家。旧 <100 门槛已抽查；未验证当前价格值或实际缺列情况。 |
| `pages/CRM/SimensPriceBrowse/SimensPriceBrowse` · [SIMENS 价格](04-pages/parts-price-simens.md) | 7/7 | 1 | 106 / 23 / 17 | 未新增确证问题。核对 WXML:115-142,260-318 与 JS:207-243、Controller:404-418，合同价与三种工时价均真实显示，服务筛选查 `Service` 而非 `Service_Type` 的区别已说明。无自由关键字、两/三 picker、重复工时行、切类清结果和会话错误丢 resultType 已有记录。原 Web 仅抽查 <100 门槛，未确认实时价格或旧 IIS 额外权限。 |
| **合计** | **77/77** | **13** | **1,244 / 439 / 271** | **11/11 已核；初审 3 项、已修复 3/3、待修 0；其余 9 route 无新增确证问题。** |

## 4. 初审确证问题与修复复验

以下编号是**资料核验问题**，不是迁移源码 bug 编号。严重度均为低；现有核心危险操作和边界不因此失效。以下旧述、文档位置和最小建议保留初审事实；总控后续授权的最小修订均已完成，逐项结果见各条“修复复验”和第7节。

### PV-01 · 库存件 ID 被误标为全程隐藏，遗漏详情可见字段（已修复）

- **初审文档位置**：`D:/Project/Senparc.Weixin.Sample.WxOpen/design-context/04-pages/stock-browse.md:31`，字段表将 `nameId` 写成“隐藏行键/身份必需”。
- **源证据**：`D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/PartManagement/PartStockBrowse/stock-form.js:64-70`。`detailRows()` 在名称、编号之后明确加入 `{ label: 'name_id', value: get(detail, 'nameId') }`；`D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/PartManagement/PartStockBrowse/PartStockBrowse.wxml:167` 遍历 `detailRowPairs` 并显示 label/value，没有排除该行。
- **具体遗漏/矛盾**：列表中的身份键确实隐藏，但**详情信息 Tab 明确有一项只读 `name_id`**。稿将合并后的列表/详情字段一律标为隐藏，会让下游认为该信息没有出现在现行页面。
- **最小更正**：只将该行展示说明改成“列表隐藏身份键；详情信息 Tab 以 `name_id` 只读显示；不可编辑”。不增加新字段、按钮或操作，也不改优先级与身份校验。
- **修复复验**：已更正 `stock-browse.md:31` 为“列表隐藏身份键；详情信息Tab以`name_id`只读显示”，仍保留身份必需、不可编辑。再次按 `stock-form.js:66` 的显式行及 WXML:167 的 label/value 绑定核对；未改源码，实际 diff 仅该行。
- **边界**：这是对当前模板的事实更正，不需要 DB、真机或旧 Web 才能成立；不扩展为旧页迁移缺失判断。

### PV-02 · 联影 DR 默认分支的未知平板类型并不原文显示（已修复）

- **初审文档位置**：`D:/Project/Senparc.Weixin.Sample.WxOpen/design-context/04-pages/parts-price-ui.md:46`，`pb` 说明为“DR默认分支d=单板、s=双板，前缀拼年限；其他原文不译”。
- **源证据**：`D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/CRM/UIPriceBrowse/UIPriceBrowse.js:438-453`，`strp` 初始空，仅 `pb === 'd'` 写入“单板”，仅 `pb === 's'` 写入“双板”，之后直接拼 `year` 和“年”；没有其他值回显分支。`D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/CRM/UIPriceBrowse/UIPriceBrowse.wxml:145-152` 只显示构出的 `cell.text`，不另绑定 `pb`。返回映射仍保留该字段，见 `D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:680-684`。
- **具体遗漏/矛盾**：**API 保留未知 pb，不代表矩阵显示未知 pb**。默认分支里，未知值和空值都不出现在年限前缀，只剩年限；稿说“其他原文不译”会被理解为未知原文仍显示。
- **最小更正**：将后半句改成“其他/空 pb 不显示前缀，默认分支仅显示年限；接口原值仍保留”。无需补新的兜底显示规则。
- **修复复验**：已更正 `parts-price-ui.md:46`，并同步默认分支摘要 `:73`；再次核对 JS:438-453 只有 d/s 映射、随后拼 year，WXML:145-152 仅显示 cell.text，Controller:680-684 仍保留 Pb。未知/空 pb 无前缀不再与摘要冲突；实际 diff 为两行。
- **边界**：仅确证代码的表示规则，不主张实际数据库已含非 d/s 值，也不据此提出业务 bug 或数据库清理。

### PV-03 · 联影 2022 本地详情误计为 9 个显示字段（已修复）

- **初审文档位置**：`D:/Project/Senparc.Weixin.Sample.WxOpen/design-context/04-pages/parts-price-ui.md:102` 写“本地详情含9字段”；同稿 `:27` 又正确将 `id` 标为“隐藏key”。
- **源证据**：`D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.WxOpen.AppDemo/pages/CRM/UIPriceBrowse/UIPriceBrowse.wxml:297-340`。详情可见字段只有 `bu`、`category`、`model`、`serviceClass`、`qty`、`scanCondition`、`price`、`memo` **8 项**，其中扫描条件和备注为空时隐藏；不存在 `detailItem.id` 的显示节点。`D:/Project/Senparc.Weixin.Sample.WxOpen/Senparc.Weixin.Sample.WxOpen/Controllers/CRMController.UIPrice.cs:661-672` 的确返回 9 个字段，含隐藏 id。
- **具体遗漏/矛盾**：将 **9 个返回字段**误计为 **9 个详情显示字段**，与本稿字段表及实际详情模板矛盾。
- **最小更正**：该句改为“本地详情显示8项业务字段（扫描条件/备注空时隐藏），另有隐藏id”。第3节“2022行数据（9字段）”是正确 API 字段数，无需改动。
- **修复复验**：已更正 `parts-price-ui.md:102`，并同步 Web 对照摘要 `:123`；静态提取 WXML:294-343 得到8个不同 detailItem 字段，Controller:661-672 映射9键且含 Id。第3节“2022行数据（9字段）”及 :27 隐藏 key 保持不变；实际 diff 为两行。
- **边界**：不要求把 id 加入页面，不新增业务字段，不改变旧 Web 对照结论。

## 5. 重点风险的有限复核结果

### 5.1 API 字段与实际显示

- 库存：`owner/source`、`lastStock1`、日志 `provider` 等未显示项已在稿内区别；初审只发现 PV-01 的反向问题——有显示却标隐藏，现已更正。
- 流转：列表未展示的仓库/棚架/在库/历史贷出等与办理面板字段分开列出；没有用列表 `last_stock1` 冒充实际写入的 `last_stock`。
- 维修：列表不传四类正文、详情不显示 `partResult/worker/startDate/endDate`、日志若干 API 项未显示，现稿已区分。
- DOA：索引的区域/申请人/SN/防伪等未显示项标注准确；详情动态字段确实对应 31/17 计数，不把 `SELECT *` 的未知列自动当成设计字段。
- 三厂家价格：Philips 的产品线仅详情、SIMENS 独立三工时价、CANON 部品编码/TMSC 编号未显示均已有准确记录。联影 PV-02/03 已更正并同步摘要；未见需要据行业习惯增加的币种、折扣、价格权限或库存量字段。

### 5.2 隐藏表单、选项、状态与危险写入

已核的共享段不是一句“同某页”替代正文：库存的 22 编辑字段、入/出库字段、CG/GJ/SL、N/T/Q、四出库类型；流转接收正常/异常、八个消账摘要、四种部品状态和固定库房；维修三结果；DOA 三原因及四种上传来源，都已经在相应稿内展开。

关键写入已被稿记录并与定向代码相符：申请保存/补流、库存入/出/改与附件删除/主图、库房整行消账、本人维修过程修改、DOA 独立区块与立即关联附件。版本/noOp、结果不明需重新查询、smallint 与正整数契约不互套、无持久幂等承诺等均未在本轮发现新的资料遗漏。**这不是所有并发与回滚路径的实测通过。**

### 5.3 共享业务是否包内自包含

- 11 篇各自有完整七节和本页字段/操作叙述；本轮未发现必须打开外部源码才能知道某个已声称支持的共享表单究竟有哪些字段和选项的情况。
- 源码 factory/helper/partial 的路径和行号是取证索引，不误作可携带文档内容。被审 11 篇没有 Markdown 外链依赖；本报告的文档导航均留在 design-context 包内。
- 流转稿明确将签收/使用确认/分站返回交给派工 route，且明确本列表无现成跳转；这属于边界，不把其他组尚未由本轮核验的内容当成已经核完。本轮未打开其他组业务稿证明它们的完整度。

### 5.4 Web 差异的版本与证据

本轮抽样核实了以下高影响断言，均与所指实体文件相符，未混 handler：

| 抽查点 | 实际查证位置 | 结果 |
| --- | --- | --- |
| 库房旧按钮权限 | `ROOT/待移植/TQM/part/PartsDeliverDetail.html:1210-1219` | 申请人本人、PD 或指定登录例外的条件确实存在；当前 Service:91-95 只有有效正式/试用员工检查。稿已记录该差异。 |
| 返库候选及售租/库存备注 | `ROOT/待移植/tools/HandlerPart.ashx:1808-1813,1946-1957` | 旧候选有提货标签非“不返”且非 NULL；旧有售租分支，库存 memos 赋值仅留注释。稿与当前写 Service 的差异说明有源证据。 |
| 三厂家价格数量门槛 | 仓库 `UIPriceBrowse.html:623,751`、`PhilipsPriceBrowse.html:651`、`SIMENSPriceBrowse.html:458` | 都是 `tatol < 100` 才展示；现稿明确当前 >100 提醒但分页展示，未把恰100写成相同门槛。 |
| CANON 六列关键字 | `ROOT/待移植/TQM/part/canonPartsBrowse.html:424-447` | 与稿列出的名称、Group、机型、部位、PARTCODE、订货来源一致。 |
| PC DOA 存储传参不一致 | `D:/Project/webdatabase/TQ/PartsDeliverDetail.html:1848-1861` 与 `PartsDOABrowse.html:764-785` | 调用页实际写 localStorage，报告页实际读并删 sessionStorage；现稿没有宣称旧运行链已成功。 |
| PC DOA 实际后台缺口 | `D:/Project/webdatabase/tools/HandlerU.ashx` 的7个精确动作名搜索；外部 `HandlerPart.ashx:134-153` | 外部 HandlerU 无这些动作；外部 HandlerPart 只有 switch 引用，未找到方法定义。现稿保留“无法确认”，未借仓库同名实现补成已实现。 |

这只是少量事实抽验，**不等于 11 页所有 Web 对照、旧 SQL 与旧授权均逐条件深审**。未对外部副本的年代先后做断言，版本取证以实体路径与 action 为准。

## 6. 不可核边界与交付验收

- **数据库**：未连接 TQ，未确认视图真实定义、列容量、字典当前值、非标准 pb、组合 DOA、历史负/空库存或价格样本。没有由未知 DB 推导 bug，也没有例行数据库修改或迁移。
- **运行/平台**：未启动当前后端、小程序、旧 IIS、server/DevTools；未验证附件实际下载、消息送达、富文本格式往返、系统打印、真机渲染、并发锁和网络结果未知路径。
- **范围**：仅核 05 §4.4 的 11 route，不深入其他 88 route；不确认其他组文档的完整性；不写 07 总审计；不决定已有迁移差异是否应修。
- **改动**：初审只新增本报告，未改被审稿；后续总控授权后，仅最小修订 `stock-browse.md` 1行、`parts-price-ui.md` 4行并更新本报告。修改前已完整备份这3份原文，路径见第7节；源码及其他文档未编辑。修订复验使用唯一 `.claude/tmp/` 临时脚本，执行后已清理。
- **文档保护**：初审结束时11篇与首次快照逐行/原始字节 SHA256 均相同；授权修订前3份待改原文 SHA256 再核对成功，备份字节相等。修订后两篇实际 diff 仅5行替换，其余9篇原始字节 SHA256 未变。3份改动文档均检查 UTF-8 无 BOM、尾换行、替换字符、意外字面换行转义及包内链接。

## 7. 授权修订、实际 diff 与最终复验

- **授权范围**：仅 PV-01/02/03，不改业务源码、规则、其他资料或数据库；同文摘要只同步这三项，不扩大重写。
- **完整原文备份**：`D:/Project/Senparc.Weixin.Sample.WxOpen/backup/2026-11-30_000745_parts-audit-fix/files/`，内含 `design-context/04-pages/stock-browse.md`、`design-context/04-pages/parts-price-ui.md`、`design-context/07b-parts-validation.md`，保留原相对路径。三份复制后均逐字节相等。
- **实际变更数**：库存1行替换；联影4行替换（字段表、默认分支摘要、详情动作说明、Web对照摘要各1行）；没有增删业务字段或修改业务源码。07b保留初审原述/证据，更新修复状态、逐页结论及本节。
- **更正后计数**：初审3项，已修复3/3，待修0；11/11 route仍有77/77节，13模板/1,244绑定/439事件/271个route内handler的原审计计数不变。其他9 route未改。
- **静态复验证据**：库存只读 name_id 行与模板绑定吻合；未知pb只保留于接口、不生成默认矩阵前缀；联影2022详情提取8个不同业务字段，API映射9键含隐藏Id。这里只复验资料与源码事实，没有运行业务接口或构造数据。
- **编码与链接**：三份改动文件均为UTF-8无BOM、有尾换行，无U+FFFD、新增emoji或字面反斜杠n/r；07b的12个包内相对链接全部存在，被修两篇未新增链接。两篇结构仍各7节，同文已无“其他原文不译”“本地详情含9字段”或“保留全部9键与详情”的相反摘要。唯一临时脚本执行后已删除，无清理遗留。

以下是相对完整原文备份生成的两篇被审稿实际 diff（上下文1行）；不是重写后的全文。

```diff
--- D:/Project/Senparc.Weixin.Sample.WxOpen/backup/2026-11-30_000745_parts-audit-fix/files/design-context/04-pages/stock-browse.md
+++ D:/Project/Senparc.Weixin.Sample.WxOpen/design-context/04-pages/stock-browse.md
@@ -30,3 +30,3 @@
 | --- | --- | --- | --- | --- | --- |
-| 库存件ID | `nameId`；请求`nameId` | string正整数 | 核心 | 隐藏行键/身份必需 | name_id，不可改 |
+| 库存件ID | `nameId`；请求`nameId` | string正整数 | 核心 | 列表隐藏身份键；详情信息Tab以`name_id`只读显示 | name_id，身份必需、不可改 |
 | 部品名称 | `partsName` | string长文本 | 核心 | 列表/详情只读 | PartsName；编辑不改名称 |
--- D:/Project/Senparc.Weixin.Sample.WxOpen/backup/2026-11-30_000745_parts-audit-fix/files/design-context/04-pages/parts-price-ui.md
+++ D:/Project/Senparc.Weixin.Sample.WxOpen/design-context/04-pages/parts-price-ui.md
@@ -45,3 +45,3 @@
 | 设备型号 | `model` | 核心 | 每组标题，按bu+model分组 |
-| 平板类型 | `pb` | 核心 | DR默认分支d=单板、s=双板，前缀拼年限；其他原文不译 |
+| 平板类型 | `pb` | 核心 | DR默认分支d=单板、s=双板，前缀拼年限；其他/空pb不显示前缀，仅显示年限，接口原值仍保留 |
 | 年限 | `year` | 核心 | CT/MR原值；DR加“年” |
@@ -72,3 +72,3 @@
 - DR且model包含`uDR 3`：year、q0、yb含电池、**不含电池=Number(yb)-1.5**、ab、fb3、sb1/次、sb2、pbd、pbs；yb非数字时派生格为空，不做价格四舍五入。
-- 其他DR以及未知BU兜底：pb前缀+year、q0、yb、ab、fb3、sb1/次、sb2、pbd、pbs。分支优先次序uA→uDR2/uM→uDR3→默认，区分大小写匹配。
+- 其他DR以及未知BU兜底：仅pb为d/s时加单板/双板前缀+year（其他/空pb无前缀）、q0、yb、ab、fb3、sb1/次、sb2、pbd、pbs。分支优先次序uA→uDR2/uM→uDR3→默认，区分大小写匹配。
 
@@ -101,3 +101,3 @@
 4. 重置：清5条件并加载选项，不自动查询；已有列表不立刻清。
-5. 2022卡片查看：本地详情含9字段，扫描条件/备注空时隐藏；关闭不回传。2024矩阵支持横向滚动阅读列，不跳详情。
+5. 2022卡片查看：接口返回9字段，本地详情显示8项业务字段（扫描条件/备注空时隐藏），id仅为隐藏key；关闭不回传。2024矩阵支持横向滚动阅读列，不跳详情。
 6. 首屏/追加错误重试、触底、返回；日志失败静默。
@@ -122,3 +122,3 @@
 | 两年份表、类别/类型与2024必须BU | 已还原 | 不是统一两picker；保修合同/现场服务固定、2024 CT/MR/DR保留 |
-| 2022字段及清洗 | 已还原 | 旧Class中&→/，Memo去空白/反斜杠→下划线；当前保留全部9键与详情 |
+| 2022字段及清洗 | 已还原 | 旧Class中&→/，Memo去空白/反斜杠→下划线；当前保留全部9个返回键，详情显示8项业务字段，id仅为隐藏key |
 | 2024分BU/机型矩阵 | 已还原 | CT扫描六价、MR磁体/冷头/压缩机、DR平板/电池差1.5与/次条件完整保留；不是按行业补造 |
```

**给总控的最终结果：PV-01/02/03 已全部最小修复并复验，初审3项、已修复3项、待修0项；11 route / 77节覆盖计数不变。其余结论保持有限源码核验的边界，不将本报告升级为源码、数据库或生产业务已全验收。**
