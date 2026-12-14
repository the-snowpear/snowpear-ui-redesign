# 小程序表单聚焦蓝边发光通用方案

## 适用场景
- 适用于微信小程序页面里的 `input`、`textarea`、`picker` 等表单控件。
- 适用于希望统一做“开始输入/开始选择时，灰边切换为蓝色高亮并带外发光”的页面。
- 特别适合弹窗表单、抽屉表单、底部面板表单这类需要明显交互反馈的场景。

## 不适用场景
- 不适用于纯只读展示块，例如只读 `RefNo`、系统自动带出的编码字段。
- 不适用于已经有一套独立表单动效体系、且高亮色不是蓝色的页面。
- 不建议直接依赖原生 `picker` 的焦点生命周期，因为它不像 `input` / `textarea` 那样稳定提供真正的 `focus/blur` 体验。

## 推荐状态模型
- 页面里维护单一状态：`activeFieldKey`
- 只允许同一时刻一个字段处于高亮态。
- 推荐值示例：
  - `dispatchResult`
  - `dispatchDate`
  - `adviceHours`
  - `dispatchArea`
  - `dispatchWorker`
  - `dispatchRemarks`

```javascript
data: {
  activeFieldKey: ''
}
```

## JS 通用事件模板
```javascript
setActiveField(fieldKey) {
  const nextFieldKey = normalizeString(fieldKey);
  if (this.data.activeFieldKey === nextFieldKey) {
    return;
  }
  this.setData({ activeFieldKey: nextFieldKey });
},

clearActiveField(fieldKey) {
  const nextFieldKey = normalizeString(fieldKey);
  if (nextFieldKey) {
    if (this.data.activeFieldKey !== nextFieldKey) {
      return;
    }
  } else if (!this.data.activeFieldKey) {
    return;
  }
  this.setData({ activeFieldKey: '' });
},

onFieldFocus(event) {
  const fieldKey = normalizeString(event.currentTarget.dataset.field);
  this.setActiveField(fieldKey);
},

onFieldBlur(event) {
  const fieldKey = normalizeString(event.currentTarget.dataset.field);
  this.clearActiveField(fieldKey);
},

onPickerFieldTap(event) {
  const fieldKey = normalizeString(event.currentTarget.dataset.field);
  this.setActiveField(fieldKey);
}
```

## WXML 绑定模板

### 1. `picker`
```xml
<picker range="{{options}}" value="{{pickerIndex}}" bindchange="onPickerChange">
  <view
    class="form-interactive {{activeFieldKey === 'dispatchArea' ? 'is-focused' : ''}}"
    data-field="dispatchArea"
    bindtap="onPickerFieldTap"
  >
    <view class="form-picker">
      <text class="form-picker-value">{{fieldValue || '请选择'}}</text>
      <text class="form-picker-arrow"></text>
    </view>
  </view>
</picker>
```

### 2. `input`
```xml
<view class="form-interactive {{activeFieldKey === 'adviceHours' ? 'is-focused' : ''}}">
  <input
    class="form-input"
    value="{{fieldValue}}"
    data-field="adviceHours"
    bindinput="onInput"
    bindfocus="onFieldFocus"
    bindblur="onFieldBlur"
  />
</view>
```

### 3. `textarea`
```xml
<view class="form-interactive {{activeFieldKey === 'dispatchRemarks' ? 'is-focused' : ''}}">
  <textarea
    class="form-textarea"
    value="{{fieldValue}}"
    data-field="dispatchRemarks"
    bindinput="onTextareaInput"
    bindfocus="onFieldFocus"
    bindblur="onFieldBlur"
    maxlength="300"
  ></textarea>
</view>
```

## WXSS 基础模板
```css
.form-interactive {
  width: 100%;
  margin-top: 10rpx;
  box-sizing: border-box;
  border-radius: 22rpx;
  position: relative;
  overflow: hidden;
  transition:
    transform 180ms ease,
    box-shadow 220ms ease,
    background 220ms ease;
}

.form-interactive::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1.5rpx;
  box-sizing: border-box;
  background: linear-gradient(135deg, rgba(191, 219, 254, 0.92) 0%, rgba(148, 163, 184, 0.82) 100%);
  transition:
    opacity 220ms ease,
    background 220ms ease;
  pointer-events: none;
}

.form-interactive.is-focused {
  background: linear-gradient(135deg, rgba(239, 246, 255, 0.92) 0%, rgba(248, 250, 252, 0.98) 100%);
  box-shadow:
    0 0 0 1rpx rgba(96, 165, 250, 0.20),
    0 0 0 8rpx rgba(59, 130, 246, 0.10),
    0 16rpx 34rpx rgba(59, 130, 246, 0.22);
  transform: translateY(-1rpx);
}

.form-interactive.is-focused::before {
  background: linear-gradient(135deg, #60A5FA 0%, #3B82F6 52%, #2563EB 100%);
}

.form-picker,
.form-input,
.form-textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 20rpx 22rpx;
  border-radius: 20rpx;
  border: 1rpx solid transparent;
  background: rgba(248, 250, 252, 0.94);
  position: relative;
  z-index: 1;
  transition:
    background 220ms ease,
    color 220ms ease,
    border-color 220ms ease,
    box-shadow 220ms ease;
}

.form-interactive.is-focused .form-picker,
.form-interactive.is-focused .form-input,
.form-interactive.is-focused .form-textarea {
  background: rgba(255, 255, 255, 0.98);
}
```

## `picker` 与 `input/textarea` 的差异
- `input` / `textarea`：
  - 可以直接用 `bindfocus` 和 `bindblur`
  - 光标亮起时进入高亮态
  - 失焦后恢复默认态
- `picker`：
  - 不要假设存在稳定的原生 `focus/blur`
  - 推荐用外层 `bindtap` 模拟“开始选择”
  - 在 `bindchange` 结束后主动 `clearActiveField('xxx')`
  - 关闭弹窗、切换字段时也要清状态，避免残留蓝边

## 接入步骤清单
1. 给页面 `data` 增加 `activeFieldKey`
2. 增加 `setActiveField`、`clearActiveField`、`onFieldFocus`、`onFieldBlur`、`onPickerFieldTap`
3. 给所有需要高亮的交互字段加统一外壳类
4. `input` / `textarea` 绑定 `bindfocus`、`bindblur`
5. `picker` 外壳绑定 `bindtap`
6. 在 `picker` 对应的 `bindchange` 方法末尾清理高亮态
7. 在关闭弹窗、重置表单、销毁页面时清空 `activeFieldKey`

## 小程序注意事项
- 不要依赖 `picker` 的真正焦点生命周期。
- 关闭弹窗时必须清理 `activeFieldKey`。
- 如果同时只允许一个字段高亮，始终使用单一字符串键，不要拆成多个布尔值。
- 对编码敏感的项目中，`.wxss`、`.wxml`、`.js`、`.md` 都应保持 `UTF-8 (No BOM)`。
- 修改 `wxml` 后要额外做标签完整性检查；修改 `wxss` 后要检查是否误写入 `\\.` 或字面量 `` `r`n ``。

## ManagerDispatch 落地示例
- 已验证页面：`Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ManagerDispatch`
- 已覆盖字段：
  - `DispatchResult`
  - `DispatchDate`
  - `AdviceWorkHours`
  - `DispatchArea`
  - `DispatchWorker`
  - `DispatchRemarks`
