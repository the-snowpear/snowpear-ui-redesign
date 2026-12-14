# CRM 暂无记录空态样式记录

## 来源
- 页面：`Senparc.Weixin.WxOpen.AppDemo/pages/CRM/CRMBrowse/CRMBrowse`
- 记录对象：原“暂无 CRM 记录”空态卡片及其纸张图标

## 原结构
```xml
<view class="empty-state">
  <view class="empty-icon-wrap">
    <view class="empty-icon-inner">
      <view class="empty-doc-line empty-doc-line-1"></view>
      <view class="empty-doc-line empty-doc-line-2"></view>
      <view class="empty-doc-line empty-doc-line-3"></view>
    </view>
  </view>
  <text class="empty-text">{{texts.emptyText}}</text>
  <text class="empty-hint">{{texts.emptyHint}}</text>
</view>
```

## 视觉要点
- 空态整体是居中的玻璃感卡片，原尺寸为 `margin-top: 22rpx`、`padding: 48rpx 28rpx`，纵向排列并居中。
- 纸张图标由纯 WXSS 绘制，不依赖图片资源：
  - 外层 `.empty-icon-wrap` 为 `120rpx` 方形、`36rpx` 圆角的浅蓝到蓝紫渐变底。
  - 内层 `.empty-icon-inner` 为 `58rpx × 72rpx` 的白色半透明纸张，圆角 `18rpx`。
  - 三条 `.empty-doc-line` 是蓝色半透明短横线，分别位于 `16rpx`、`30rpx`、`44rpx`，宽度递减形成文档内容感。
- 文案层级：
  - `.empty-text`：`30rpx`、`800`、深色标题。
  - `.empty-hint`：`22rpx`、`1.6` 行高、灰蓝辅助说明。

## 迁移要求
- 后续重写 CRM 浏览页时，可以调整卡片容器以匹配新页面风格，但应保留纸张图标结构和蓝色 CRM 视觉基因。
- 纸张图标仍建议用 WXSS 绘制，避免引入额外图片资源。
