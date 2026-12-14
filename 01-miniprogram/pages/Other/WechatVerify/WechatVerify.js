const createReservedPage = require('../reserved-page');
const { withPageAuth } = require('../../../utils/page-auth');
Page(withPageAuth(createReservedPage('微信认证', '微信认证管理暂未开放。当前员工登录与工作台可正常使用。')));
