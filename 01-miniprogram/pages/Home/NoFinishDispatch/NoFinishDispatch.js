const { createDispatchTaskPage } = require('../DispatchTaskList/shared');

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../utils/page-auth');

Page(withPageAuth(createDispatchTaskPage({
  endpoint: '/api/HomeDashboard/GetNoFinishDispatchList',
  detailPage: '/pages/Home/DispatchDetail/DispatchDetail',
  texts: {
    pageTitle: '\u672a\u5b8c\u6210\u6d3e\u5de5',
    sectionTitle: '\u672a\u5b8c\u6210\u6d3e\u5de5\u4efb\u52a1',
    countPrefix: '\u5171 ',
    countSuffix: ' \u6761\u5f85\u5b8c\u6210\u6d3e\u5de5',
    emptyTitle: '\u6682\u65e0\u672a\u5b8c\u6210\u6d3e\u5de5',
    loadFailed: '\u52a0\u8f7d\u672a\u5b8c\u6210\u6d3e\u5de5\u5931\u8d25',
    emptySubtitle: '当前没有需要处理的未完成派工，稍后下拉刷新看看。',
    retryHint: '网络开了个小差，请点击按钮重新获取最新任务。',
    troubleLabel: '故障描述',
    secondaryDateLabel: '\u51fa\u53d1\u65e5\u671f'
  },
  theme: {
    // 页面底色与首页/未到达派工同为浅灰 #EEF1F5，红色氛围光斑会把整屏染粉，因此置为透明。
    ambientA: 'transparent',
    ambientB: 'transparent',
    ambientC: 'transparent',
    navArrow: '#DC2626',
    // 标题卡：通透玻璃红，与未到达派工的橙色玻璃同一浓度。
    sectionCard: 'linear-gradient(135deg, rgba(239, 68, 68, 0.12) 0%, rgba(248, 113, 113, 0.08) 100%)',
    // 阴影走中性色，避免红色晕影把浅灰底色染粉。
    sectionShadow: 'rgba(15, 23, 42, 0.05)',
    sectionCountColor: '#B91C1C',
    sectionCountShadow: 'rgba(15, 23, 42, 0.04)',
    accentGradients: [
      ['#EF4444', '#F87171'],
      ['#DC2626', '#EF4444'],
      ['#FB7185', '#F87171']
    ],
    pillStyles: [
      'background: rgba(239, 68, 68, 0.14); color: #B91C1C;',
      'background: rgba(220, 38, 38, 0.14); color: #991B1B;',
      'background: rgba(251, 113, 133, 0.14); color: #BE123C;'
    ],
    cardBackground: '#FFFFFF',
    cardShadow: 'rgba(15, 23, 42, 0.05)',
    skeletonAccent: 'rgba(248, 113, 113, 0.95)',
    skeletonLine: 'linear-gradient(90deg, rgba(254, 226, 226, 0.74) 0%, rgba(255, 255, 255, 0.96) 48%, rgba(254, 226, 226, 0.74) 100%)'
  }
}), {"title":"未完成派工","customNavigation":true}));
