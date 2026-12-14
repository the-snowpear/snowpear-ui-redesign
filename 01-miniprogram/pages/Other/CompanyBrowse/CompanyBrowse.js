'use strict';
const { withPageAuth } = require('../../../utils/page-auth');
const { createDirectoryPage } = require('../directory-page');
Page(withPageAuth(createDirectoryPage('company'), { title: '供应代理商', customNavigation: false }));
