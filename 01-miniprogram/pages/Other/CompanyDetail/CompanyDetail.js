'use strict';
const { withPageAuth } = require('../../../utils/page-auth');
Page(withPageAuth(require('../customer-page')('company'), { title: '供应商详情', customNavigation: false }));
