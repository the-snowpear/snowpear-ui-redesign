# 进入页自动触发筛选抽屉规范

## 使用场景
当页面进入后需要自动弹出筛选 / 搜索抽屉时，使用本规范。

目标体验是：
1. 页面先完成自身进入流程，并显示正常的列表骨架加载态。
2. 等页面原生导航转场结束后，再自动打开筛选抽屉。
3. 自动打开必须复用手动点击筛选按钮的同一套打开方法。
4. 抽屉应从底部浮现，不能跟随页面原生转场一起从右侧滑入。
5. 如果用户首次直接关闭抽屉、不提交筛选，页面必须继续按默认条件加载列表，不能保持空白。

## 参考页面
当前参考实现：

- `pages/Dispatch/OnlineSupportBrowse/OnlineSupportBrowse`

迁移到其他页面时，优先复制这条链路，再做最小命名适配。

## 正确动画链路
进入自动筛选抽屉的完整链路应为：

1. `onLoad`
   - 初始化导航、布局等页面基础状态。
   - 设置列表区域为骨架 loading 态。
   - 标记首次筛选提示处于激活状态。
   - 不要在这里设置抽屉 `visible`。
2. `onReady`
   - 页面初次渲染完成后，再安排自动打开抽屉的定时器。
   - 定时器延迟要足够避开页面原生右滑入场动画。
3. 自动打开定时器触发。
   - 调用手动筛选按钮使用的同一个 `openSearchDialog`。
   - 先设置 `searchVisible: true`。
   - 保持 `searchEntered: false` 一个很短的 open-trigger delay。
4. 抽屉进入定时器触发。
   - 设置 `searchEntered: true`。
   - 抽屉面板从底部进入打开位置。
5. 用户提交筛选。
   - 清理首次筛选提示标记。
   - 走正常关闭动画。
   - 释放骨架占位 loading。
   - 按筛选条件发起真实列表加载。
6. 用户直接关闭首次抽屉。
   - 走正常关闭动画。
   - 关闭动画完成后清理首次筛选提示标记。
   - 释放骨架占位 loading。
   - 按默认条件发起真实列表加载。

## 推荐状态与定时器
首次自动筛选建议使用显式实例字段：

```javascript
const SEARCH_ENTER_DELAY_MS = 24;
const INITIAL_SEARCH_OPEN_DELAY_MS = 420;
```

`INITIAL_SEARCH_OPEN_DELAY_MS` 的职责是避开页面原生导航动画。不要把它缩短到会让抽屉跟随页面从右侧进入的程度。

```javascript
prepareInitialSearchDialog: function() {
  this._initialSearchPromptActive = true;
  if (!this.data.hasLoaded && !this.data.isLoading) {
    this.setData({ isLoading: true });
  }
},

openInitialSearchDialog: function() {
  if (!this._initialSearchPromptActive) {
    return;
  }
  if (this._initialSearchTimer) {
    clearTimeout(this._initialSearchTimer);
    this._initialSearchTimer = null;
  }

  wx.nextTick(function() {
    this._initialSearchTimer = setTimeout(function() {
      this._initialSearchTimer = null;
      if (!this.data.searchVisible && !this.data.hasLoaded) {
        this.openSearchDialog();
      } else {
        this._initialSearchPromptActive = false;
      }
    }.bind(this), INITIAL_SEARCH_OPEN_DELAY_MS);
  }.bind(this));
}
```

页面生命周期建议这样接入：

```javascript
onLoad: function() {
  this.syncNavLayout();
  this.prepareInitialSearchDialog();
},

onReady: function() {
  this.openInitialSearchDialog();
}
```

## 自动打开必须复用手动打开
自动打开路径必须调用手动筛选按钮同一个打开方法：

```javascript
this.openSearchDialog();
```

不要单独写一套首次打开逻辑，否则很容易出现首次动画、遮罩、触摸行为和手动按钮不一致。

## 骨架占位规则
如果页面需要用户先确认筛选条件，再请求列表，可以先用骨架态占位：

```javascript
prepareInitialSearchDialog: function() {
  this._initialSearchPromptActive = true;
  if (!this.data.hasLoaded && !this.data.isLoading) {
    this.setData({ isLoading: true });
  }
}
```

真实请求前必须释放这个占位 loading，避免原有 `isLoading` 防重复请求逻辑拦住真实加载：

```javascript
loadListAfterInitialSkeleton: function(options) {
  if (this.data.isLoading && !this.data.hasLoaded) {
    this.setData({ isLoading: false }, function() {
      this.loadList(options);
    }.bind(this));
    return;
  }

  this.loadList(options);
}
```

## 首次直接关闭
首次自动打开的筛选抽屉允许用户不提交直接关闭。关闭后页面不能停留在空白或永久骨架态。

推荐在关闭动画完成后的回调里处理：

```javascript
if (this._initialSearchPromptActive && !this.data.hasLoaded) {
  this._initialSearchPromptActive = false;
  this.loadListAfterInitialSkeleton();
}
```

提交筛选时则应先清掉首次标记：

```javascript
submitSearchDialog: function() {
  const searchForm = cloneSearchForm(this.data.searchForm);
  this._initialSearchPromptActive = false;
  this.closeSearchDialog();
  this.loadListAfterInitialSkeleton({ searchForm: searchForm });
}
```

## 退出清理
页面卸载时必须清理首次自动打开定时器：

```javascript
if (this._initialSearchTimer) {
  clearTimeout(this._initialSearchTimer);
  this._initialSearchTimer = null;
}
```

## 验证清单
完成后至少验证：

1. 进入页面后先出现页面自身骨架加载态。
2. 抽屉不会跟随页面原生转场从右侧滑入。
3. 页面稳定后，抽屉像手动点击筛选按钮一样从底部浮现。
4. 手动点击筛选按钮仍然使用同一套抽屉动画。
5. 首次直接关闭抽屉后，会按默认条件加载列表。
6. 首次提交筛选后，会按筛选条件加载列表。
7. 页面在定时器触发前卸载时，不会延迟打开抽屉。
8. 所有触碰到的源码文件通过 `AGENTS.md` 要求的编码、语法和结构检查。
