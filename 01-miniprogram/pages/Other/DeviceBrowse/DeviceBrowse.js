'use strict';
const { withPageAuth } = require('../../../utils/page-auth');
const { createDirectoryPage } = require('../directory-page');
Page(withPageAuth(createDirectoryPage('device'), { title: '设备查询', customNavigation: false }));
