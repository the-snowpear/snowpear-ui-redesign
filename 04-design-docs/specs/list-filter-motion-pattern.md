# 外筛选按钮卡片组切换动画规范

## 适用场景
- 页面或抽屉内有一组**外置筛选按钮（chip / toggle）**，点击会改变下方卡片列表的可见集合。
- 列表里每个卡片是独立可识别的实体（履历、部品、付款记录、日志等），有稳定的 `id`。
- 需要在切换筛选时给出**离场 + 入场**的过渡动画，而不是瞬间替换。

典型例子：
- `pages/ReviewConfirmation/PartsAudit/PartsAudit` 详情抽屉的"部品履历"分类筛选（参考实现）
- `pages/Home/DispatchDetail/DispatchDetail` 派工详情的"派工履历"和"部品履历"分类筛选

## 不适用场景
- 单纯换页码（分页）的列表，不要套这个模式。
- 列表里 item 没有稳定 `id`、每次都是新对象的场景。
- 内嵌于 swiper 切 tab 整体替换的卡片群（直接换 tab 即可，不需要逐项动画）。

## 强制规范

### 规范 1：必须复用 `utils/list-motion.js`
项目内统一的 motion 助手位于 `Senparc.Weixin.WxOpen.AppDemo/utils/list-motion.js`，导出：

| 名称 | 用途 |
| --- | --- |
| `HISTORY_FILTER_ANIMATION_MS` | 落定计时器时长（660ms），与 CSS 关键帧总时长对齐 |
| `getMotionKey(item)` | 取 `item.id` 字符串化 |
| `withMotionState(item, state, index, gapClass)` | 给 item 注入 `_motionState` / `_motionDelayClass` / `_motionGapClass` |
| `buildVisibleMotionItems(items)` | 全部标记为 `visible`，用于初次渲染或落定 |
| `buildMotionTransition(currentItems, nextItems)` | 计算这一轮过渡，返回 `{ needsFinish, items, finalItems }` |
| `runListMotionUpdate(page, options)` | 标准入口：替换 `setData` + 启动落定 timer |

**禁止**在新页面里重新实现这套 helpers。如果当前页已有自定义实现，应当优先迁移到 util。

### 规范 2：JS 集成模板
```javascript
const { runListMotionUpdate } = require('<相对路径>/utils/list-motion');

toggleSomeFilter(e) {
  const key = normalizeString(e.currentTarget.dataset.key);
  const filters = (this.data.someFilters || []).map((f) => f.key === key
    ? Object.assign({}, f, { checked: !f.checked })
    : f);
  const activeKeys = filters.filter((f) => f.checked).map((f) => f.key);
  const nextItems = activeKeys.length
    ? (this.data.someRows || []).filter((row) => /* 命中筛选的判断 */)
    : [];
  this.setData({ someFilters: filters }, () => {
    runListMotionUpdate(this, {
      nextItems,
      visibleKey: 'visibleSomeRows', // setData 用于驱动 wx:for 的 key
      timerKey: '_someFilterTimer'   // 挂在 page 实例上的定时器引用
    });
  });
}
```

初次加载（接口/Mock 返回数据时）必须先经过 `buildVisibleMotionItems`：
```javascript
const { buildVisibleMotionItems } = require('<相对路径>/utils/list-motion');
this.setData({ visibleSomeRows: buildVisibleMotionItems(filteredRows) });
```

`onUnload` 必须清理对应的 timer：
```javascript
if (this._someFilterTimer) {
  clearTimeout(this._someFilterTimer);
  this._someFilterTimer = null;
}
```

### 规范 3：WXML 结构（关键，不要走样）
**motion 容器始终渲染**，不要套 `wx:if`；空态用兄弟节点 + class 切换：

```xml
<view class="some-list parts-history-motion-list">
  <view
    wx:for="{{visibleSomeRows}}"
    wx:key="id"
    class="parts-history-motion-item is-{{item._motionState}} {{item._motionDelayClass}} {{item._motionGapClass}}"
  >
    <view class="some-card tone-{{item.tone}}" ...>
      <!-- 卡片内容，bindtap / data-* 全部挂在内层卡片上 -->
    </view>
  </view>
</view>

<view class="some-empty-state parts-history-empty-state {{visibleSomeRows.length ? 'is-hidden' : 'is-visible'}}">
  <text class="some-empty-text">{{texts.empty}}</text>
</view>
```

**为什么不能用 `wx:if`**：列表为空时若整体卸载 motion 容器，下次再开启筛选时容器与子节点同帧挂载，CSS keyframe 的 `0%` 帧会被跳过，表现为"卡片闪现出来"而非平滑入场。这个 bug 已在 DispatchDetail 上踩过一次。

**为什么 `buildMotionTransition` 的 hasLeaving 分支必须以 `next` 顺序铺底再回填离场项**：早期实现是 `current.map(...)` 之后把新进 (entering) 项 `push` 到末尾。这样在 660ms 落定时 `finalItems` 是 `next` 顺序，新进项的 `wx:key` 会从末尾跳到前部，触发 DOM 重排，新卡片"底→顶"瞬移，肉眼就是闪现。当前 util 已修正：先按 `next` 顺序铺底（同时是 finalItems 的顺序），再把仅 current 有的离场项 `splice` 回它在 current 的原位置——离场项自然 `max-height: 0` 塌缩，落定时只删除节点，没有重排。**任何对该 util 的改动都必须保留这个不变量**。

### 规范 4：WXSS 结构
直接复用类名：
- `.parts-history-motion-list`：让父容器 `gap: 0`，由 motion-item 自己控制 margin。
- `.parts-history-motion-item`：默认 `max-height` 给一个保守上限（卡片内容多就给大一点，PartsAudit 用 760rpx，DispatchDetail 用 1000rpx），默认 `margin-top` 与列表正常间距一致；`.is-gapless` 置 0；`.is-entering` / `.is-leaving` 触发关键帧。
- 关键帧成对：`xxxRowEnter / xxxRowLeave` 控制行高展开收起，`xxxFirstRowEnter / xxxFirstRowLeave` 给首行不带顶部 margin 的版本，`xxxCardEnter / xxxCardLeave` 给内层卡片做 `transform + opacity + filter: blur` 的过渡。
- `.parts-history-empty-state` 默认 `max-height: 0; opacity: 0; transform: translateY(-10rpx)`，`.is-visible` 撑开并淡入。

新页面允许自定义关键帧名（避免与 import 的样式冲突），但**类名 `parts-history-motion-list` / `parts-history-motion-item` / `parts-history-empty-state` 必须保留**，便于识别和样式继承。

### 规范 5：列表项必须有稳定 `id`
- `wx:key="id"` 是 motion 的基础。
- 若数据源里 `id` 字段缺失，归一化时自行兜底（例如 `id: item.refNo || \`row-\${index}\``）。
- 切换筛选不要重新生成 id，否则所有 item 都会被认为是"新进"，丢失保留项的不动效果。

## 节奏与参数（统一基线）
- 落定 timer = `HISTORY_FILTER_ANIMATION_MS = 660ms`，与关键帧总时长对齐，**不要随意改**。
- 入场关键帧 380ms（行高） + 460ms（卡片），离场 320ms（行高） + 300ms（卡片），缓动函数使用 `cubic-bezier(0.2, 0.7, 0.18, 1)`（入场）/ `cubic-bezier(0.42, 0, 0.58, 1)`（离场）。
- 入场用 `delay-1 ~ delay-5`（42 / 78 / 112 / 144 / 172ms）做错峰；离场必须把这些 delay 重置为 0，避免视觉滞后。

## 参考实现
| 页面 | 文件 |
| --- | --- |
| 抽屉内部品履历筛选（参考标杆） | `Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/PartsAudit/PartsAudit.{js,wxml,wxss}` |
| 派工详情两个列表筛选 | `Senparc.Weixin.WxOpen.AppDemo/pages/Home/DispatchDetail/DispatchDetail.{js,wxml,wxss}` |
| 共享 util | `Senparc.Weixin.WxOpen.AppDemo/utils/list-motion.js` |

## 提交前自检清单
1. `node --check` 通过修改的 page JS 与 `utils/list-motion.js`。
2. WXML 里 motion 容器**没有** `wx:if`，空态走 class 切换。
3. JS 里筛选切换走 `runListMotionUpdate`，初次填充走 `buildVisibleMotionItems`。
4. `onUnload` 清理了所有对应的 `_xxxFilterTimer`。
5. 手动验证：快速反复点击多个筛选按钮，卡片组应平滑过渡，无瞬间闪现、无卡片错位。
