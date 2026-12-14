'use strict';

const { requestQuickApplyApi } = require('../Apply/quickapply/common');

// 复用现有 UsedlogTable 接口；身份和记录时间由服务端确定，失败不阻断页面查询。
function saveLegacyPageUseLog(page) {
  const device = { platform: 'miniprogram', width: '', height: '', mobile: '', phone: '', os: '', tablet: '' };
  try {
    const info = typeof wx.getSystemInfoSync === 'function' ? wx.getSystemInfoSync() : {};
    const text = value => String(value == null ? '' : value).trim();
    const brand = text(info.brand), model = text(info.model);
    Object.assign(device, {
      platform: text(info.platform) || 'miniprogram',
      width: info.screenWidth == null ? '' : String(info.screenWidth),
      height: info.screenHeight == null ? '' : String(info.screenHeight),
      mobile: [brand, model].filter(Boolean).join(' '),
      phone: model,
      os: text(info.system)
    });
    // 微信没有可靠的 tablet 判定，沿用既有页面留空的契约。
  } catch (error) { /* 设备信息缺失仍保留页面访问记录。 */ }
  return requestQuickApplyApi('/api/Document/SaveUsedlog', Object.assign({ page }, device))
    .catch(() => {});
}

module.exports = { saveLegacyPageUseLog };
