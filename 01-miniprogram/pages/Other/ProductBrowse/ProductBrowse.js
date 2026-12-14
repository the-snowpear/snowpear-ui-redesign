'use strict';
const { withPageAuth } = require('../../../utils/page-auth');
const { createDirectoryPage } = require('../directory-page');
const product = require('../product-methods');
Page(withPageAuth(createDirectoryPage('product', product), { title: '产品查询', customNavigation: false }));
