const createReservedPage = require('../reserved-page');
const { withPageAuth } = require('../../../utils/page-auth');
Page(withPageAuth(createReservedPage('留言本', '留言功能暂未开放。需要查看工作通知，可返回工作台进入公告通知。')));
