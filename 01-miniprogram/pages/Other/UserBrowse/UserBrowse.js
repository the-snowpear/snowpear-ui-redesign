'use strict';
const { withPageAuth } = require('../../../utils/page-auth');
const { createDirectoryPage } = require('../directory-page');
Page(withPageAuth(createDirectoryPage('user'), { title: '用户查询', customNavigation: false }));
