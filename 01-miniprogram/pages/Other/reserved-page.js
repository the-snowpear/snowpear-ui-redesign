// 保留旧站尚未开放功能的状态；入口仍遵循业务页面的统一鉴权和返回流程。
const { getNavLayout } = require('../Apply/quickapply/common');
module.exports = function createReservedPage(title, description) {
  return {
    data: { pageTitle: title, description },
    onLoad() { this.setData(getNavLayout()); },
    goBack() {
      if (getCurrentPages().length > 1) wx.navigateBack();
      else wx.reLaunch({ url: '/pages/Home/Home' });
    },
    goHome() { wx.reLaunch({ url: '/pages/Home/Home' }); }
  };
};
