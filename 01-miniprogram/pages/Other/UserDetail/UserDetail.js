'use strict';
const { withPageAuth } = require('../../../utils/page-auth');
Page(withPageAuth(require('../customer-page')('user'), { title: '用户详情', customNavigation: false }));
