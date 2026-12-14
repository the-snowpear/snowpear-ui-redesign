const { createDispatchTaskPage } = require('../DispatchTaskList/shared');

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth(createDispatchTaskPage({
  endpoint: '/api/HomeDashboard/GetNoArrivalDispatchList',
  detailPage: '/pages/Home/DispatchDetail/DispatchDetail',
  texts: {
    pageTitle: '\u672a\u5230\u8fbe\u6d3e\u5de5',
    sectionTitle: '\u672a\u5230\u8fbe\u6d3e\u5de5\u4efb\u52a1',
    countSuffix: ' \u6761\u5f85\u5904\u7406\u6d3e\u5de5',
    emptyTitle: '\u6682\u65e0\u672a\u5230\u8fbe\u6d3e\u5de5',
    loadFailed: '\u52a0\u8f7d\u672a\u5230\u8fbe\u6d3e\u5de5\u5931\u8d25',
    emptySubtitle: '当前没有需要处理的未到达派工，稍后下拉刷新看看。',
    retryHint: '网络开了个小差，请点击按钮重新获取最新任务。',
    troubleLabel: '故障描述',
    secondaryDateLabel: '\u51fa\u53d1\u65e5\u671f'
  },
  theme: {
    // 页面底色是首页同款浅灰 #EEF1F5，橙色氛围光斑会把整屏染黄，因此置为透明。
    ambientA: 'transparent',
    ambientB: 'transparent',
    ambientC: 'transparent',
    navArrow: '#EA580C',
    sectionCard: 'linear-gradient(135deg, rgba(245, 158, 11, 0.10) 0%, rgba(249, 115, 22, 0.08) 100%)',
    // 阴影统一用中性冷色：暖色阴影会把浅灰底色晕成暖黄（设计稿的暖阴影是为暖色画布配的）。
    sectionShadow: 'rgba(15, 23, 42, 0.05)',
    sectionCountColor: '#C2410C',
    sectionCountShadow: 'rgba(15, 23, 42, 0.04)',
    accentGradients: [
      ['#F97316', '#F97316'],
      ['#F97316', '#F97316'],
      ['#F97316', '#F97316']
    ],
    pillStyles: [
      'background: rgba(249, 115, 22, 0.14); color: #C2410C;',
      'background: rgba(249, 115, 22, 0.14); color: #C2410C;',
      'background: rgba(249, 115, 22, 0.14); color: #C2410C;'
    ],
    cardBackground: 'linear-gradient(145deg, #FFFFFF 0%, #FFFFFF 100%)',
    cardShadow: 'rgba(15, 23, 42, 0.05)',
    skeletonAccent: 'rgba(253, 186, 116, 0.95)',
    skeletonLine: 'linear-gradient(90deg, rgba(255, 237, 213, 0.74) 0%, rgba(255, 255, 255, 0.96) 48%, rgba(255, 237, 213, 0.74) 100%)'
  }
}), {"title":"未到达派工","customNavigation":true}));
