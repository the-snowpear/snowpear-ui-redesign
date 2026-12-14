# 详细信息卡片样式

本文件记录 `pages/ReviewConfirmation/ChargesAudit/ChargesAudit` 中“设备型号、区域、生产商、BU”等详细信息卡片的样式。后续需要做同类详情信息卡片时，优先参考这里，并尽量复用相同结构与视觉参数。

## 参考来源

- 页面：`Senparc.Weixin.WxOpen.AppDemo/pages/ReviewConfirmation/ChargesAudit/ChargesAudit`
- WXML：详情弹层中的 `contract-info-grid` / `contract-info-row` / `contract-info-cell`
- WXSS：`ChargesAudit.wxss` 中的 `.contract-info-*`
- 同源结构参考：`ManagerDispatch.wxss` 中的 `.dispatch-info-*`

## 背景颜色

详细信息小卡片本身使用纯色浅蓝白背景：

```css
background: #F3F8FF;
```

对应颜色代码：

- 背景色：`#F3F8FF`
- 边框：`rgba(96, 165, 250, 0.18)`，近似十六进制底色 `#60A5FA`
- 标签文字：`#1E40AF`
- 内容文字：`#334155`

不要再使用淡渐变背景；需要保持这个详细信息卡片风格时，背景统一使用 `#F3F8FF`。

## 结构规范

- 外层区块使用已有白色内容卡片，例如 `manager-block-card`。
- 信息区使用纵向 grid：`contract-info-grid`。
- 每行使用 `contract-info-row`，一行两个 `contract-info-cell`。
- 宽字段或单字段行加 `is-wide` / `is-single`，让卡片占满整行。
- 标签使用 `manager-info-label contract-info-label`，值使用 `manager-info-value contract-info-value`。

## 参考样例

WXML：

```xml
<view class="manager-block-card">
  <text class="manager-block-title">相关信息</text>
  <view class="contract-info-grid">
    <view class="contract-info-row is-wide">
      <view class="contract-info-cell">
        <text class="manager-info-label contract-info-label">设备型号</text>
        <text class="manager-info-value contract-info-value">{{model}}</text>
      </view>
    </view>
    <view class="contract-info-row">
      <view class="contract-info-cell">
        <text class="manager-info-label contract-info-label">区域</text>
        <text class="manager-info-value contract-info-value">{{area}}</text>
      </view>
      <view class="contract-info-cell">
        <text class="manager-info-label contract-info-label">省份</text>
        <text class="manager-info-value contract-info-value">{{province}}</text>
      </view>
    </view>
  </view>
</view>
```

WXSS：

```css
.contract-info-grid {
  display: flex;
  flex-direction: column;
  margin-top: 18rpx;
}

.contract-info-row {
  display: flex;
  align-items: stretch;
}

.contract-info-row + .contract-info-row {
  margin-top: 18rpx;
}

.contract-info-cell + .contract-info-cell {
  margin-left: 18rpx;
}

.contract-info-row.is-wide,
.contract-info-row.is-single {
  display: block;
}

.contract-info-row.is-wide .contract-info-cell,
.contract-info-row.is-single .contract-info-cell {
  width: 100%;
}

.contract-info-cell {
  flex: 1;
  width: 0;
  min-width: 0;
  box-sizing: border-box;
  padding: 18rpx 18rpx 16rpx;
  border-radius: 18rpx;
  background: #F3F8FF;
  border: 1rpx solid rgba(96, 165, 250, 0.18);
  box-shadow: inset 0 1rpx 0 rgba(255, 255, 255, 0.78);
}

.contract-info-label {
  font-size: 20rpx;
  line-height: 1.35;
  color: #1E40AF;
}

.contract-info-value {
  margin-top: 8rpx;
  font-size: 23rpx;
  line-height: 1.55;
  color: #334155;
}
```
