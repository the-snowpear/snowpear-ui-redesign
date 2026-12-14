function getNavLayout() {
  const fallback = {
    statusBarHeight: 20,
    gap: 6,
    sideInset: 12,
    capsuleWidth: 88,
    capsuleHeight: 32
  };

  try {
    const menuButton = typeof wx.getMenuButtonBoundingClientRect === 'function'
      ? wx.getMenuButtonBoundingClientRect()
      : null;
    const systemInfo = typeof wx.getSystemInfoSync === 'function'
      ? wx.getSystemInfoSync()
      : {};
    const screenWidth = Number(systemInfo.screenWidth) || 375;
    const statusBarHeight = Number(systemInfo.statusBarHeight) || fallback.statusBarHeight;
    const capsuleHeight = menuButton && Number(menuButton.height) > 0
      ? Number(menuButton.height)
      : fallback.capsuleHeight;
    const capsuleWidth = menuButton && Number(menuButton.width) > 0
      ? Number(menuButton.width)
      : fallback.capsuleWidth;
    const gap = menuButton && Number(menuButton.top) >= statusBarHeight
      ? Math.max(fallback.gap, Number(menuButton.top) - statusBarHeight)
      : fallback.gap;
    const sideInset = menuButton && Number(menuButton.right) > 0
      ? Math.max(fallback.sideInset, screenWidth - Number(menuButton.right))
      : fallback.sideInset;
    const navBarHeight = statusBarHeight + gap * 2 + capsuleHeight;
    const navRowHeight = gap * 2 + capsuleHeight;

    return {
      topNavShellStyle: `padding-top:${statusBarHeight}px;height:${navBarHeight}px;`,
      topNavRowStyle: `height:${navRowHeight}px;padding:${gap}px ${sideInset}px;`,
      topNavSideStyle: `width:${capsuleWidth}px;height:${capsuleHeight}px;`,
      topNavTitleWrapStyle: `height:${capsuleHeight}px;`,
      topNavPlaceholderStyle: `height:${navBarHeight}px;`
    };
  } catch (e) {
    const navBarHeight = fallback.statusBarHeight + fallback.gap * 2 + fallback.capsuleHeight;
    const navRowHeight = fallback.gap * 2 + fallback.capsuleHeight;

    return {
      topNavShellStyle: `padding-top:${fallback.statusBarHeight}px;height:${navBarHeight}px;`,
      topNavRowStyle: `height:${navRowHeight}px;padding:${fallback.gap}px ${fallback.sideInset}px;`,
      topNavSideStyle: `width:${fallback.capsuleWidth}px;height:${fallback.capsuleHeight}px;`,
      topNavTitleWrapStyle: `height:${fallback.capsuleHeight}px;`,
      topNavPlaceholderStyle: `height:${navBarHeight}px;`
    };
  }
}

module.exports = {
  getNavLayout
};
