# 通用分页工具与加载状态组件

适用于使用页码请求、触底追加的列表。新建、审查或改造分页页面时先阅读本文；迁移仅覆盖当次安排的页面。公共接口、行为和接入页面变化时同步更新本文。

## 组成与职责

| 层级 | 实现 | 职责 |
| --- | --- | --- |
| 分页工具 | [utils/pagination.js](../Senparc.Weixin.WxOpen.AppDemo/utils/pagination.js) | 查询快照、页码、追加、请求互斥、旧响应失效、错误阶段、重试 |
| 状态组件 | [list-load-state](../Senparc.Weixin.WxOpen.AppDemo/components/list-load-state/list-load-state.js) | 列表底部加载中、失败重试、没有更多的展示 |
| 页面 | [待办看板参考实现](../Senparc.Weixin.WxOpen.AppDemo/pages/Home/BlackboardPending/BlackboardPending.js) | 接口适配、业务权限、卡片加工、空态、动画、缓存和页面生命周期 |

公共工具和组件位于主包，分包页面可以引用。组件的 WXSS 自包含，页面无需跨分包导入其样式；遵循 [分包规则](wxopen-subpackage-guidelines.md)。

## 分页工具接口

```javascript
const { createPagination } = require('../../../utils/pagination');

// 每个页面列表独立创建；不要在模块顶层共享实例。
this._pagination = createPagination({
  pageSize: 20,
  fetchPage: (request) => this.fetchArrangementPage(request),
  onChange: (state, event) => this.applyArrangementPagination(state, event)
});
```

| 方法 | 行为 |
| --- | --- |
| `reload(query, meta)` | 保存查询快照，从第 1 页加载；替代之前的首屏、刷新或追加请求 |
| `loadMore()` | 请求最后成功页的下一页；加载中、未成功加载、刷新错误或没有更多时不新发请求 |
| `retry()` | `reload` 错误重试第 1 页；`more` 错误重试下一页；无错误时不发请求 |
| `restore(snapshot, query, meta)` | 页面验证账号与缓存时效后恢复完整成功快照；作废在途请求，不访问网络，后续从快照末页继续；无效快照返回 `false` |
| `dispose()` | 永久停用当前实例，使响应及 `isCurrent()` 检查失效；无需等待网络完成 |

前三个方法返回 Promise，网络及业务失败通过 `onChange` 告知页面。页面不应再在外层重复弹出相同错误。重试与重复触底会复用进行中的请求，主动提交新查询则通过 `reload` 替代旧请求。

`query` 必须是可 JSON 序列化的普通查询数据。工具保存独立快照，后续表单编辑、请求适配器修改入参均不改变该快照。`meta` 浅复制后透传，例如 `{ silent: true }`；工具不解释其业务含义。追加与重试继承该查询的 `meta`，页面应结合 `append` 判断动画或提示。

### 请求适配器

`fetchPage({ query, pageNo, pageSize, append, loadedCount, meta })` 返回 Promise：

```javascript
{
  list,       // 当前请求页的卡片数组；不要在适配器中拼接已有列表
  pageNo,     // 从 1 开始的响应页码
  pageSize,   // 正整数，沿用业务接口约定
  totalCount, // 非负总数
  hasMore    // 明确的 boolean
}
```

- `loadedCount` 是本次追加前的已加载数量；重新加载时为 0。用于原接口总数缺失的兜底和需要全局下标的卡片加工。
- 页面负责调用原请求封装、检查 `success`、转换大小写字段及加工卡片，工具直接使用上述标准结果。
- `success: false` 等业务失败应抛出 Error，可用 `error.result` 保留原响应，由当前有效请求的页面回调处理登录失效或绑定要求。
- 服务端明确返回 `hasMore` 时必须原样使用。仅缺失时按对应接口原有规则计算，不统一用 `list.length === pageSize` 猜测结束。
- 待办看板沿用 `pageNo * pageSize < safeTotalCount` 作为缺失值兜底。其总数至少为 `loadedCount + list.length`，避免首屏测试项或缺失计数使摘要小于已加载数量。
- 前端将后端测试项作为普通接口数据处理，不添加本地测试工厂或测试标识分支。
- 公共请求层的 `error.discarded === true` 表示账号或环境已失效，仅结束加载，不显示业务错误或写入响应列表。

### 状态与事件

`state` 包含：

| 字段 | 说明 |
| --- | --- |
| `list` | 当前完整卡片集合；由工具替换或追加，页面不要另行 concat |
| `pageNo`、`pageSize`、`totalCount`、`hasMore` | 最后成功提交的分页结果；首次和重新加载失败时页码重置为 1 |
| `hasLoaded` | 已完成过一次加载尝试，失败也为 true；成功空结果通过 `errorPhase` 与失败区分 |
| `isLoading`、`isLoadingMore` | 首屏／刷新和追加的互斥加载状态 |
| `error` | 最近的错误对象；页面按需取提示，不将 Error 整体送入 `setData` |
| `errorPhase` | `''`、`'reload'`、`'more'`；重试开始时保留，成功后清除 |

`event` 包含 `type`（`start`、`success`、`error`、`discarded`、`restore`）、`append`、该请求的 `query`、`meta` 和 `isCurrent()`。

- `start` 只更新加载及提示状态，不提前替换仍需播放离场动画的卡片。
- `success`／`error` 按页面需要提交列表及摘要；工具已经完成分页更新，不再自行递增页码。
- `isCurrent()` 同时检查请求是否仍最新以及实例是否销毁。所有延迟 `setData`、计时器和渲染回调都要调用它。
- 仅有效请求的结束事件调用 `wx.stopPullDownRefresh()`。不要让每个请求各自无条件 `finally` 停止刷新，旧请求会提前结束新请求的提示。
- `dispose()` 使旧回调失效，页面仍需清理自己创建的动画计时器。

## 加载状态组件

页面 JSON 注册：

```json
{
  "usingComponents": {
    "list-load-state": "/components/list-load-state/list-load-state"
  }
}
```

页面 WXML 使用：

```xml
<list-load-state
  state="{{listLoadState}}"
  loading-text="{{texts.loadingMore}}"
  finished-text="{{texts.noMore}}"
  bindretry="retryArrangementList"
/>
```

| 属性／事件 | 默认值或含义 |
| --- | --- |
| `state` | `hidden`（默认）、`loading`、`error`、`finished` |
| `loadingText` | `加载中...` |
| `errorText` | `加载失败，请上拉或点击重试` |
| `finishedText` | `没有更多了` |
| `retry` 事件 | 仅错误态点击时发出，页面调用对应分页实例的 `retry()` |

组件不包含滚动容器，不请求数据，不接管卡片、首屏骨架或业务空态。页面继续监听 `onReachBottom` 和 `onPullDownRefresh`。

底部状态由分页状态映射：无卡片或正在刷新时隐藏；追加中为 `loading`；追加失败为 `error`；有卡片且没有更多为 `finished`；其余为 `hidden`。加载中不会重复发出点击事件，公共工具进一步阻止重复请求。

## 统一失败和重试规则

| 场景 | 数据及展示 | 重试 |
| --- | --- | --- |
| 首次加载、新筛选、下拉刷新或返回回刷失败 | 清空列表、总数及更多标记；沿用该页空列表的图案和布局，显示加载失败及“重试刷新” | 保留失败查询，从第一页重载 |
| 触底追加失败 | 保留已有卡片、页码、总数和更多标记；底部显示失败 | 再次上拉调用 `loadMore()`，或点击组件调用 `retry()`，均重试同一下一页 |
| 成功返回空结果 | 正常业务空态，保留添加、调整筛选等原有操作 | 按原业务操作处理，不显示失败重试提示 |
| 成功到达末页 | 有数据时显示“没有更多了” | 触底不再发请求 |

重试期间保留错误阶段供页面禁用重试入口并显示“正在加载”；不要短暂切换成正常无数据操作。静默刷新只影响页面动画等表现，失败状态仍必须可见。普通列表失败通过空态或底部提示；登录失效、需要绑定等特殊响应继续走原业务处理，避免重复弹窗。

`PartsBrowse` 按用户 2026-10-14 确认的旧页契约作页面级例外：请求期间和重新查询失败时保留最后成功的卡片、总数、页码及已生效条件，底部显示“仍显示上次结果”的失败重试入口。公共分页工具仍保存失败查询，点击重试从第一页查询失败条件，失败期间禁止追加；下拉刷新沿用最后成功条件。成功（包括空集）才整体替换显示，首次失败仍显示可重试空态。此例外不改变其他页面的默认失败规则。

## 待办看板接入说明

参考 `BlackboardPending` 中的四个方法：

- `getArrangementPagination`：按页面实例惰性创建分页工具。
- `loadArrangementList`：保留原业务入口；追加直接调用 `loadMore()`，其余请求组装查询后 `reload()`。
- `fetchArrangementPage`：继续使用原 `GetPendingArrangementList` 接口和请求封装，校验结果并加工卡片。
- `applyArrangementPagination`：映射状态、维护空态与底部提示、处理特殊业务错误，并对接原动画。

查询快照包含 `areaScope`、`includeDispatched`、排序字段、排序方向及完整搜索表单。初始每页 20 条；保持所在区域／负责区域两个入口口径。

首屏、排序、搜索、清除筛选、下拉刷新、标签变更后的返回回刷、新增／保存后回刷都经过 `loadArrangementList`。首屏重试按钮和底部组件均绑定 `retryArrangementList`，重试对象由工具记录的错误阶段决定。

刷新时，接口结果就绪后继续沿用原 180ms 离场和 80ms 入场等待；新请求清理上一轮计时器，回调再用 `isCurrent()` 防止旧数据回写。静默回刷和追加不重播卡片入场。页面触底仍遵守离场中、列表尚未进入等页面级条件。

筛选选项缓存及 `pending-arrangements` 标签回刷由现有缓存层处理。分页工具本身不新增持久化缓存，不修改缓存生命周期。

## 逐页迁移步骤

1. 先读原页和接口契约，确认分页参数、搜索／默认模式、总数和更多标识、卡片字段、空态及业务错误处理。按 AGENTS 备份待改原文件。
2. 为该列表创建独立实例，将请求及字段转换移到 `fetchPage` 适配器，将页码与拼接等重复逻辑交给工具。
3. 把影响结果集的条件全部写入 `reload` 查询；下一页和失败重试不得读取尚未提交的表单。
4. 映射加载及错误状态，替换底部提示组件；保留页面滚动、骨架、空列表样式及抽屉等交互保护。
5. 接入页面生命周期与全部回刷入口，延迟 UI 提交检查 `isCurrent()`，卸载时 `dispose()` 并清理页面计时器。
6. 清理本次替代的旧分页代码和样式，增加该页面的场景测试，更新下面的接入清单。

多标签页的每个列表使用独立实例；同一个接口若同时返回多组列表，仅把当前实例对应的列表、总数和 `hasMore` 映射给它，不能用一次追加响应覆盖另一个标签的分页进度。

有列表缓存的页面继续通过自己的适配层取数，保证查询、页码和缓存结果对应。`restore(snapshot, query, meta)` 接受 `{ list, pageNo, pageSize, totalCount, hasMore }` 完整成功快照，验证页码、页大小、计数、布尔更多标记，并拒绝失败或加载中的状态。它清除错误、作废旧在途请求，以 `restore` 事件同步提交；后续追加使用独立查询快照。调用方必须先校验所有页的账号/环境、原抓取时间与连续性。通讯录只在所有原始页缓存均 fresh 时恢复；返回既有页面使用该实例的查询引用与草稿，首次新建页面才读取全局 UI 快照。恢复校验失败时重新查询第一页，避免丢失分页实例。保留原始头像重新解析，不能用 UI 快照延长列表或权限 TTL。

仅审查、不实施修改时记录是否已接入和存在的差异，不触发批量迁移。

## 验证与接入清单

在仓库根目录执行：

```powershell
npm run test:pagination
node tools/cache-system/run-all.cjs Q01 Q02 Q03 Q04
```

分页测试使用真实工具、页面、请求封装和组件定义，仅替换微信网络边界及页面动画计时器。覆盖重复触底、查询快照、两类失败重试、乱序响应、过期动画、卸载、多实例、后端首屏额外项、原有登录处理和返回回刷。

`helpers.setupPage({ route })` 可装载任意已接入分页的页面，默认仍是待办看板；页面级场景测试按页新增一个 `tools/pagination/<page>.test.cjs` 并挂到 `test:pagination`。注意页面模块运行在独立 vm realm，断言数组/对象前需要在测试域重建（例如 `JSON.parse(JSON.stringify(value))`），否则 `deepStrictEqual` 会因原型不同而失败。

每次迁移还需检查 JS 语法、JSON、WXML/WXSS 结构、组件引用、中文内容、UTF-8 无 BOM、替换字符及 diff。默认不自动连接微信开发者工具；交付时注明未进行的真机视觉验证。

| 已接入页面 | 接入日期 | 备注 |
| --- | --- | --- |
| `pages/PartManagement/PartsRepairBrowse/PartsRepairBrowse` | 2026-10-14 | 初始不查全量；至少一个条件提交后创建查询快照，触底/下拉/详情返回与两类重试共用分页实例。保留旧页包含匹配及 recodedate 日期口径；接入 `withPageAuth`/`auth-state`。场景测试 `tools/pagination/parts-repair.test.cjs`。 |
| `pages/PartManagement/PartsRepairDetail/PartsRepairDetail` | 2026-10-14 | 维修过程与部品日志各自使用公共分页实例、`list-load-state`；保存回刷过程和详情，卸载销毁全部实例。后端测试项仅第 1 页前置，所有页计数一致，`hasMore` 按真实记录计算。 |
| `pages/Home/BlackboardPending/BlackboardPending` | 2026-09-12 | 单列表；排序／搜索、静默回刷、原有整体列表动画 |
| `pages/Home/NoArrivalDispatch/NoArrivalDispatch` | 2026-09-12 | 单列表；经 DispatchTaskList/shared.js 工厂接入，无筛选，下拉刷新＋触底追加 |
| `pages/Home/NoFinishDispatch/NoFinishDispatch` | 2026-09-12 | 同上工厂接入，与未到达派工共用分页实现 |
| `pages/CRM/VisitPlanBrowse/VisitPlanBrowse` | 2026-09-13 | 单列表；查询快照含 mode（default/keyword/search）+ filters + title，三个入口互斥；总数超 100 条时在标题卡片下显示提示气泡；新增 `tools/pagination/visit-plan-browse.test.cjs` |
| `pages/Dispatch/DispatchBrowse/DispatchBrowse` | 2026-09-13 | 单列表；默认/搜索两种模式共用一个实例，抽屉提交走 `reload`，触底走 `loadMore`；返回本页静默回刷并恢复离开时的滚动位置（用户回刷中自行滚动则放弃恢复）；无下拉刷新 |
| `pages/Dispatch/OnlineSupportBrowse/OnlineSupportBrowse` | 2026-09-21 | 单列表；进页自动搜索抽屉链路保留（关闭抽屉后按默认条件 `reload`），抽屉提交走 `reload`，下拉刷新＋触底追加；总数超 100 条时在标题卡片下显示提示气泡（对齐 VisitPlanBrowse）；新增 `tools/pagination/online-support-browse.test.cjs` |
| `pages/Apply/NoServiceApply/NoServiceApply` | 2026-09-15 | 表单页内的客户/设备选择抽屉列表；customer/device 双实例；客户关键字在抽屉内搜索（空关键字不发请求，对齐旧页）；设备按已选客户打开即加载；无下拉刷新；后端 `SearchCustomers`/`GetCustomerDevices` 新增可选 pageNo/pageSize；不传时全量返回（对齐旧 Handler.ashx，取消原 TOP 30/80 截断＝MIG-031），DispatchApply/VisitPlanApply 仍走该不分页路径 |
| `pages/ReviewConfirmation/ManagerDispatch/ManagerDispatch` | 2026-09-15 | 单列表；无筛选，下拉刷新＋触底追加，保存派工成功后回刷第 1 页；卡片序号按全局已加载数量连续编号 |
| `pages/ReviewConfirmation/VisitPlanAudit/VisitPlanAudit` | 2026-09-16 | 单列表；关键字快照，下拉刷新＋触底追加，审核保存成功后回刷第 1 页；抽屉详情/履历筛选不影响列表分页；新增 `tools/pagination/visit-plan-audit.test.cjs` |
| `pages/ReviewConfirmation/PartsAudit/PartsAudit`（费用履历 Tab） | 2026-09-20 | 特例：分页列表在底部弹层 scroll-view 内，未用 createPagination；费用 Tab 自管理轻量分页（chargePageNo/chargeHasMore/chargeLoading），scroll-view `bindscrolltolower` 触底追加（仅 charge Tab 激活时生效），失败点击重试，角标用 totalCount，弹层关闭丢弃迟到响应；后端 `GetPartsAuditChargeHistory` 返回 `{list,totalCount,pageNo,pageSize,hasMore}`（替代原 TOP 50 截断＝MIG-05）；页面主列表仍一次性 pageSize:50 未接入分页 |
| `pages/ReviewConfirmation/NoChargeAudit/NoChargeAudit` | 2026-09-20 | 单列表；关键字快照，下拉刷新＋触底追加，确认保存成功后回刷第 1 页；新增 `tools/pagination/no-charge-audit.test.cjs` |
| `pages/ReviewConfirmation/LeaveAudit/LeaveAudit` | 2026-09-20 | 单列表；filterMode（全部/本人）＋关键字快照，下拉刷新＋触底追加，审核保存成功后回刷第 1 页；空态失败重试按钮与底部组件均走 `retryLeaveList` |
| `pages/ReviewConfirmation/PaymentAudit/PaymentAudit` | 2026-09-20 | 单列表；关键字+全部/本人筛选快照，下拉刷新＋触底追加，审核保存成功后回刷第 1 页；新增 `tools/pagination/payment-audit.test.cjs` |
| `pages/ReviewConfirmation/PurchaseAudit/PurchaseAudit` | 2026-09-20 | 单列表；filterMode（全部/本人）＋关键字快照，下拉刷新＋触底追加，审核保存成功后回刷第 1 页；保留原骨架遮罩（LOADING_EXIT_MS 延迟退出）；空态失败重试按钮与底部组件均走 `retryPurchaseList`；新增 `tools/pagination/purchase-audit.test.cjs` |
| `pages/Dispatch/ReimburseBrowse/ReimburseBrowse` | 2026-09-21 | 单列表；mode（default/search）＋filters＋title 快照，抽屉提交走 `reload`（先关抽屉，成功提示由分页回调发出），触底走 `loadMore`；统计模式为独立全量接口不分页，统计期间触底拦截；总数超 100 条时在标题卡片下显示提示气泡（对齐旧页 alert）；区域锁定（AS/M）由后端 `areaLocked/lockArea` 下发；新增 `tools/pagination/reimburse-browse.test.cjs` |
| `pages/Dispatch/MaintainBrowse/MaintainBrowse` | 2026-09-21 | 单列表；查询快照含 keyword + filters，关键字检索与抽屉筛选互斥（对齐旧页顶栏搜索/弹层查询两个入口）；进页自动打开搜索抽屉，关闭未查则默认全量（保留差异 MIG-008）；总数超 100 条时标题卡片下显示提示气泡（对齐旧页 alert）；无下拉刷新；新增 `tools/pagination/maintain-browse.test.cjs` |
| `pages/Dispatch/DispatchScoreBrowse/DispatchScoreBrowse` | 2026-09-21 | 单列表；查询快照为 filters，进页不自动查询（对齐旧页，空态提示先搜索）；抽屉提交走 `reload`，触底走 `loadMore`；统计模式不分页且触底拦截；区域锁定（areaLocked）与本人选项（selfOnly）由选项接口下发；无下拉刷新；新增 `tools/pagination/dispatch-score-browse.test.cjs` |
| `pages/CRM/CRMBrowse/CRMBrowse` | 2026-09-22 | 单列表；查询快照含 mode（default/search）+ filters + title，抽屉提交走 `reload`（先关抽屉，成功提示由分页回调发出），触底走 `loadMore`；默认模式对齐旧页 keywords="50"（后端固定 TOP 50 且 hasMore=false）；总数超 100 条时在标题卡片下显示提示气泡（对齐旧页 alert）；责任人锁定（workerLocked）由选项接口下发，选项为「部门 · 姓名」标签（对齐旧 GetWorkerListwithGroup）；进页写使用日志（对齐旧 Uselog）；无下拉刷新；新增 `tools/pagination/crm-browse.test.cjs` |
| `pages/CRM/SimensPriceBrowse/SimensPriceBrowse` | 2026-09-22 | 单列表；查询快照含 category（Service/Maintenance）+ filters + title，分类 Tab 切换作废旧实例；进页自动打开筛选抽屉，首次直接关闭保持空态不发请求（对齐旧页「不查不显示」，与默认加载页不同）；抽屉提交走 `reload`（先关抽屉，成功提示由分页回调发出），触底走 `loadMore`；总数超 100 条时标题卡片下显示提示气泡（对齐旧页 alert）；工时表 BL+Equipment 存在完全重复行，卡片 key 追加全局序号；无下拉刷新；新增 `tools/pagination/simens-price-browse.test.cjs` |
| `pages/PartManagement/PartsBrowse/PartsBrowse` | 2026-09-23；2026-10-14 修复 | 单列表；查询快照为 mode（default/search）+ filters，进页自动打开筛选抽屉，提交走 `reload`，触底走 `loadMore`，下拉刷新复用最后成功条件；保留旧页 Partgrp 主序并追加 ID 稳定分页；重查失败保留上次结果，重试仍使用失败查询；接入 `list-load-state` 和使用日志；后端分页返回 `totalCount/pageNo/pageSize/hasMore`；场景测试 `tools/pagination/parts-browse.test.cjs` |
| `pages/PartManagement/PartStockBrowse/PartStockBrowse` | 2026-09-24；2026-10-15复核 | 库存与入库型号搜索分别使用独立 `createPagination`，接入 `list-load-state`；库存按 PartsName/name_id 稳定分页、首屏失败可重试，保存后按已提交条件静默回刷。型号按查询快照分页选择，可加载更多及失败重试，关闭面板 dispose，不再 TOP50 截断或一次下发十万条选项；SearchPartModels 返回 list/totalCount/pageNo/pageSize/hasMore。All 优先、选项联动与旧页一致；场景测试 `tools/part-stock/frontend.test.cjs`。 |
| `pages/CRM/PhilipsPriceBrowse/PhilipsPriceBrowse` | 2026-09-22 | 单列表；查询快照含 category（CSA/PARTS）+ filters + title，分类 Tab 切换作废旧实例；进页自动打开筛选抽屉，首次直接关闭保持空态不发请求（对齐旧页「不查不显示」）；抽屉提交走 `reload`（先关抽屉，成功提示由分页回调发出），触底走 `loadMore`；总数超 100 条时标题卡片下显示提示气泡（对齐 OnlineSupportBrowse/旧页 alert）；无下拉刷新；新增 `tools/pagination/philips-price-browse.test.cjs` |
| `pages/CRM/FunnelBrowse/FunnelBrowse` | 2026-09-22 | 单列表；查询快照含 mode（default/keyword/search）+ filters + title，关键字检索与抽屉筛选互斥（对齐旧页顶栏放大镜/搜索面板两个入口）；抽屉提交走 `reload`（先关抽屉，成功提示由分页回调发出），触底走 `loadMore`；总数超 100 条时标题卡片下显示提示气泡（对齐旧页 alert）；区域/责任人锁定（areaLocked/workerLocked）与责任人「部门 · 姓名」标签由选项接口下发；进页写使用日志（/api/Document/SaveUsedlog）；无下拉刷新；新增 `tools/pagination/funnel-browse.test.cjs` |
| `pages/CRM/UIPriceBrowse/UIPriceBrowse` | 2026-09-22 | 双年份 Tab（2022/2024）各持独立分页实例与视图缓存，切 Tab 恢复已查结果不发新请求（对齐旧页双 tab 内容常驻）；查询快照含 filters（keyword+bu/model/category/serviceClass）+ title，抽屉提交走 `reload`（先关抽屉，成功提示由分页回调发出），触底走 `loadMore`；2024 未选 BU 前端拦截不发请求（对齐旧页）；进页自动打开筛选抽屉，首次直接关闭保持空态不发请求（对齐旧页「不查不显示」）；总数超 100 条时标题区显示提示气泡（旧页 alert 原文）；2024 矩阵卡片按已加载全量行重算；进页写使用日志（/api/Document/SaveUsedlog）；无下拉刷新；新增 `tools/pagination/ui-price-browse.test.cjs` |
| `pages/FinanceManagement/InvoiceBrowse/InvoiceBrowse` | 2026-09-22；2026-10-14复核 | 单列表；查询快照含 mode（default/search）+ filters，抽屉提交走 `reload`，触底走 `loadMore`，首屏/追加失败走公共 `retry`；空条件查询前后端均回退 default，默认 TOP 10 不分页、hasMore 恒 false，直接请求第2页不重复返回；有效关键字/状态/日期/号码条件使用 search；搜索成功提示仅首屏发出。后端测试项额外前置并增加总数，沿用真实 hasMore；超过100条显示提示气泡；保存后按已提交查询快照刷新第1页，下拉刷新沿用快照；`tools/pagination/invoice-browse.test.cjs` 覆盖查询、重试、上传识别回填和表单逻辑。 |
| `pages/FinanceManagement/PurchaseBrowse/PurchaseBrowse` | 2026-09-22；2026-10-14 修订 | 单列表；查询快照含 mode（default/search）+ filters，关键字与高级条件联合查询，成功后显示对应快照的条件摘要。抽屉提交走 `reload`，已启用原生下拉刷新，刷新沿用已提交快照，触底走 `loadMore`，失败走 `retryList`；进页自动搜索、首次关闭默认查询、超100条提示保留。人员采用旧 HR 条件的原生单列 picker，日期可单独清空，理由/备注完整显示，空备注隐藏，接入旧页面使用日志。按用户确认，卡片点击恢复旧“采购详情完善中”原生提示，移除详情请求与抽屉；筛选抽屉用声明式滚动锁。后端测试卡只在首页前置，各页 totalCount 统一加1，hasMore 保留真实分页语义。场景测试 `tools/pagination/purchase-browse.test.cjs`，后端/同库检查 `tools/purchase-browse-fix/` |
| `pages/FinanceManagement/PaymentBrowse/PaymentBrowse` | 2026-09-22 | 单列表；查询快照 {mode（default/search）+ filters}，抽屉提交走 `reload`（先关抽屉，成功提示由分页回调按 meta 发出），进页自动开筛选抽屉、未查询直接关闭按默认条件 `reload`，下拉刷新按快照重载，触底走 `loadMore`；总数超 100 条时标题卡片下显示提示气泡（旧页 alert 原文，对齐 OnlineSupportBrowse）；新增 `tools/pagination/payment-browse.test.cjs` |
| `pages/FinanceManagement/ChargesBrowse/ChargesBrowse` | 2026-10-15 复审修订 | 单列表每页20条，复用公共分页及加载状态。独立关键字入口只提交 keyword，条件查询不带 keyword；刷新/追加/失败重试沿用各自查询快照，成功提示只在非追加时显示。重复业务 ID 保留原行和计数，以 rowKey（业务ID＋全局序号）标识展示行；NULL金额保留为空占位。每次重开筛选重查选项、厂家/项目恢复All，失败可重试；日期保留原生picker并可分别清空。进页记录旧页面使用日志。21项列表测试见 tools/pagination/charges-browse.test.cjs。 |
| `pages/FinanceManagement/ChargesAdd/ChargesAdd` 的客户选择 | 2026-10-15 | 客户关键字快照使用独立公共分页器，每页50条；原生picker追加候选项，“加载更多用户”走loadMore，失败重试走retry，并显示已加载/总数。输入变化与卸载dispose旧分页器，客户/设备变化同步失效派工/编号响应。选设备默认无派工并自动生成单号；接入通用鉴权，10项新增页测试见 tools/pagination/charges-add.test.cjs。GetChargesAddOptions客户分支新增pageNo/pageSize/totalCount/hasMore，新前后端需配套发布，选项接口不注入测试项。 |
| `pages/FinanceManagement/ContractBrowse/ContractBrowse` | 2026-09-22；2026-10-14 修订 | 单列表，快照 `{mode（default/search/keyword）, filters}`。独立关键字入口只提交 keyword、查询后清空输入；按用户 MIG-002 决定恢复旧页全国关键字范围，search/default 仍由服务端限制角色范围，高级查询不带关键字。提交走 `reload`，触底及重试保持模式和快照，成功提示仅非追加请求触发。每次开抽屉刷新选项并将厂家/公司/签订人重置 All，响应按当前值恢复索引，关闭/卸载作废迟到选项；失败可单独重试，日期可分别清空。重复合同 ID 不去重，以 `_listKey` 标识展示行、原 id 跳详情。保留首次关闭默认查询、超 100 提示、公共加载状态和使用日志；无下拉刷新。前后端需配套发布（新 mode=keyword）；26 项场景测试见 `tools/pagination/contract-browse.test.cjs`，SQL/权限检查见 `tools/contract-browse/`。 |
| `pages/FinanceManagement/ReceiptBrowse/ReceiptBrowse` | 2026-10-14 | 单列表；查询快照 `{mode, filters}` 包含 `filters.paymentStatuses`（unpaid/part/clear），付款显示选择在服务端分页前执行；提交、切换状态、默认查询、下拉刷新走 `reload`，触底及追加重试保持已提交条件。`totalCount/hasMore` 对应所选分类分页；`queryTotalCount` 保留完整搜索范围的标题计数和超100提示；`stats` 保留全部分类计数、按逐行两位金额求和，前端合计已选类别。统计以分页事件 `isCurrent()` 守卫绑定请求代次，覆盖同条件乱序；状态切换复用 `utils/list-motion.js`，容器常驻，重载/卸载清理动画计时器。重开抽屉刷新选项并按值保留选择；日期可分别清空；保留使用日志。场景测试 `tools/pagination/receipt-browse.test.cjs`，后端/同库检查 `tools/receipt-browse/`。 |
| `pages/FinanceManagement/ClaimBrowse/ClaimBrowse` | 2026-09-22；2026-10-14 修订 | 单列表；查询快照为 {mode + filters + statusFilters}。顶部状态切换保留已提交高级条件，从第 1 页重新查询；请求顶层 `visibleStatuses` 与高级状态取交集，null 兼容旧客户端，空数组表示全部取消。响应 `totalCount` 保留高级查询总数，新增 `visibleTotalCount` 供分页工具使用，`hasMore` 按可见集合计算。`statusCounts` 仍为高级查询全量分组计数，页面将未勾选角标显示为 0。状态切换复用 `utils/list-motion.js`，动画容器始终挂载，记录按 id 点击。抽屉、首次关闭默认查询、下拉刷新、触底、重试、超 100 条提示、人员分组和使用日志流程保留；场景测试位于 `tools/pagination/claim-browse.test.cjs`。新前端需配合支持 `visibleStatuses/visibleTotalCount` 的后端，先发布后端再更新前端 |
| `pages/FinanceManagement/IncomeBrowse/IncomeBrowse` | 2026-09-22；2026-10-14 复修 | 单列表；查询快照 `{mode, filters, visibleStatuses}`，状态勾选在后端分页前执行；`totalCount` 保持搜索全集，新增 `visibleCount` 供分页，`hasMore` 按可见集合计算；`stats` 仍按搜索全集聚合、前端按勾选合并。状态切换 `reload` 并复用 `utils/list-motion.js`，容器常驻、按 id 点击；迟到列表响应不污染统计，重查失败清空/隐藏统计，追加失败保留本次统计。进页自动抽屉/关闭默认查、下拉刷新、触底追加、超 100 条提示及至少保留一个状态不变。详情与三级联动按打开上下文/请求序号丢弃旧响应，详情失败可重试且不可保存；保存确认固定表单快照。进页写完整使用日志；日期保留原生 picker 并可分别清除；测试首屏额外项同步双计数，真实 stats/hasMore 不被改变；`tools/pagination/income-browse.test.cjs` 覆盖回归 |
| `pages/HumanResources/LeaveBrowse/LeaveBrowse` | 2026-09-25 | 单列表；当前年度默认查询与搜索抽屉共用筛选快照，提交/下拉刷新/保存后回刷走 `reload`，触底走 `loadMore`；首屏及追加失败分别重试；后端保留旧页 `login ASC` 主排序并以 ID 稳定同名分页；新增 `tools/pagination/leave-browse.test.cjs`。 |
| `pages/HumanResources/SwapLeaveBrowse/SwapLeaveBrowse` | 2026-09-29 | 单列表；搜索表单快照走 `reload`，下拉刷新/触底/追加重试接入公共分页与 `list-load-state`；服务端按 `swapDate DESC, ID DESC` 稳定排序；接入 `auth-state` 和使用日志；新增 `tools/pagination/swap-leave-browse.test.cjs`。 |
| `pages/HumanResources/LeaveApplyBrowse/LeaveApplyBrowse` | 2026-09-29 | 单列表；申请筛选快照走 `reload`，下拉刷新/保存后回刷第 1 页，触底走 `loadMore`；接入 `list-load-state`，首屏与追加失败均可重试；展示态筛选在后端分页前执行；场景测试 `tools/pagination/leave-apply-browse.test.cjs` 覆盖查询快照、重复触底、失败重试、迟到响应与卸载。 |
| `pages/Document/CANONXCBrowse/CANONXCBrowse` | 2026-10-01 | 42KW/72KW 双 Tab 独立分页实例；查询条件快照走 `reload`，触底/下拉刷新走 `loadMore`/`reload`；接入 `list-load-state`、`auth-state` 和使用日志；42KW 服务端按位置、HexCode、Code 稳定排序；流程图按旧页路径解析并预览图片。 |
| `pages/Document/FSMBrowse/FSMBrowse` | 2026-10-03 | 单列表；default/search 共用分页实例，查询快照走 `reload`，触底/下拉刷新走 `loadMore`/`reload`；接入 `list-load-state`、`auth-state` 和使用日志；搜索结果允许超过 50 条并按服务端 `hasMore` 继续加载；新增 `tools/pagination/fsm-browse.test.cjs`。 |
| `pages/PartManagement/PartsDeliverBrowse/PartsDeliverBrowse` | 2026-10-14 | 按出库单分组分页，同单匹配部品完整返回；`totalCount` 为单数，`totalPartCount` 保留旧页部品记录数。初始只加载选项、提交后查询；筛选全部进入快照，下拉刷新/触底/首屏及追加重试共用 `createPagination`、`list-load-state`。测试单仅第一页前置，所有页计数一致且 `hasMore` 按真实单据计算。接入 `withPageAuth`/`auth-state`，常驻抽屉关闭取消草稿、区域联动丢弃旧响应；测试见 `tools/pagination/parts-deliver-browse.test.cjs`。 |

## 2026-10-15 上线审查补齐

全 app.json 路由扫描见 `docs/release-audit/frontend-route-coverage.json`，可用 `node tools/auth-session/route-coverage.cjs --write` 重建。53 个页面（含两页共享派工工厂）使用公共分页与加载状态组件。SDK 示例中的空 `onReachBottom` 并非业务分页，不据此虚构分页需求。

| 页面 | 本次接入与保持的业务契约 | 回归证据 |
| --- | --- | --- |
| `Apply/quickapply/Directories` | 原始查询页缓存、头像与权限 TTL 保留；多页缓存通过 `restore` 恢复；下一页/重试固定已提交关键字与排序。 | `release-rollout.test.cjs`、缓存 L01–L07 |
| `Home/Announcement/List` | 类别、已阅状态、接收人、关键词、日期全部进入快照；发布/已读标签回刷保留已应用条件；失败空态与追加重试。 | `release-rollout.test.cjs` |
| `Home/OnlineSupportList` | 保留每页 100 条的接口契约，增加触底追加，消除只显示前 100 条的遗漏。 | `release-rollout.test.cjs` |
| `Dispatch/ShuKunSWOBrowse` | 默认/关键字/组合筛选统一快照；下拉和保存回刷沿用已提交条件；后端 hasMore 优先。 | `release-rollout.test.cjs` |
| `ReviewConfirmation/ChargesAudit` | 区域/财务双实例独立页码、hasMore、错误状态；同一重查批次与查询页共用一次在途接口请求；不同重查批次即使条件相同也独立出网，保存回刷沿用已提交关键字；追加只提交本标签。 | `release-rollout.test.cjs` 双标签回归 |
| `ReviewConfirmation/PartsAudit` | 主列表保持每页 50 条并补全触底；费用履历独立分页；关闭/换设备/卸载销毁履历实例，部品历史筛选也丢弃旧响应。 | `release-rollout.test.cjs` 主列表、费用履历和旧设备响应 |
| `Document/Mx16Browse`、`AccessCTBrowse` | 每个分类独立分页，非当前分类响应只更新本分类缓存；切换分类不被旧响应拉回。 | `document-rollout.test.cjs` |
| `Document/HologicErrorBrowse`、`CompanyDocumentBrowse` | 原列表、搜索与文档操作保留；公共查询快照、失败重试与卸载销毁。 | `document-rollout.test.cjs` |

`tools/pagination/release-baseline.cjs` 只加载本次备份并使用内存网络宿主，可复现固定首屏截断、公告草稿混入追加、费用确认另一标签 hasMore 被覆盖等原缺陷。它用于证明修复前问题，不把原缺陷表现计为功能通过。新增测试均未连接生产接口，也未向数据库写入。

## 2026-10-15 C07新增页接入

当前61页使用公共分页。新增Other/UserBrowse、DeviceBrowse、CompanyBrowse、ProductBrowse四查询页；UserDetail、CompanyDetail、DeviceDetail各履历/候选独立实例；PartsDoaBrowse按选定DOA状态查询出库单据。查询快照、首屏/追加错误重试、标签/弹层切换作废旧响应、卸载dispose保持公共约定。产品附件/履历与客户/设备集合分页独立，后端测试首卡不改变后续真实页号。工厂与模板接入由source-dependencies检查实际文件，清单见release-followup/frontend-route-coverage.json。

## 2026-10-15 Q08 发票详情履历

`pages/FinanceManagement/ReceiptDetail/ReceiptDetail` 的尾款、作废/重开、附件及五类关联履历使用公共 `createPagination` / `list-load-state`，切换种类重新加载查询快照、触底追加、失败重试、卸载停用。当前62页接入公共分页。后端第1页前置测试卡，真实记录查询与后续页号保持原契约；详情示例和其嵌套集合来自后端，页面不生成测试数据。

## 2026-11-29 MIG-014 审批历史子区

本次只补四个审批页面中原有的七个历史子区，不修改 MIG-013 部品审核拒绝校验或 MIG-018 发票详情。四个页面的主列表已接入公共分页，本次不另增页面总数。

| 页面 | 独立分页子区／接口 | 单页大小 |
| --- | --- | --- |
| `ReviewConfirmation/ManagerDispatch` | 派工履历 `GetManagerDispatchHistory`、费用履历 `GetManagerDispatchChargesHistory`、邻近点检 `GetManagerDispatchNearMaintains` | 派工履历80，其余50 |
| `ReviewConfirmation/ContractAudit` | 合同履历 `GetContractAuditHistory` | 50 |
| `ReviewConfirmation/NoServiceAudit` | 非业务履历 `GetNoServiceAuditHistory` | 50 |
| `ReviewConfirmation/ChargesAudit` | 费用提交履历 `GetChargesAuditSubmitHistory`、发票履历 `GetChargesAuditReceiptHistory` | 50 |

- 共用 `pages/ReviewConfirmation/history-pagination.js` 适配器；每个子区独立使用 `createPagination`、`list-load-state`，弹层 `scroll-view` 触底加载下一页，错误态按原查询快照重试。关闭、换单、卸载销毁分页器，旧设备或旧筛选响应不回写。
- 查询快照包含设备／区域及派工类别；经理派工履历的 `dispatchTypes` 为可空数组，`null` 兼容旧客户端的不筛选，显式数组在服务端计数和分页前筛选，不能只在已加载行内筛选。
- 七个接口保留 `list/totalCount`，补 `pageNo/pageSize/hasMore`；后端默认每页50、上限100，按旧主排序补稳定列，用 SQL Server 2012 兼容的 `ROW_NUMBER()` 分页；不去重旧视图中的重复业务行，渲染 key 使用连续行号。
- 发票履历的 `stats: { totalAmount, paidAmount, unpaidAmount }` 是同条件全集的逐行两位金额聚合，不根据当前页计算。重载失败清空旧摘要，追加失败保留本次摘要；只接受当前有效响应。
- 后端测试模式只在第1页额外插卡，各页展示总数统一加1，不改变真实 `hasMore` 或全量 `stats`；TEST 标识的独立履历由后端提供完整示例及汇总，后续页不重复示例行。前端不生成测试数据。
- 回归见 `tools/migration-fixes-20261129/` 的审批历史场景与 `test-mode/ReviewHistoryChecks.csproj`；默认仅离线/纯函数检查，不连接生产数据库或微信开发者工具。
