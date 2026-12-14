// 全部 namespace 的版本、作用域、TTL、容量与字段验证。
//
// **所有数值只允许出现在这里，不得散落到页面。** 页面里出现任何 TTL 数字都算违规。
// 取值见计划 §附录A。D1–D4 为“执行默认值、用户未确认”，切换成本见 §2.1。

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

// 资料的“身份字段”：至少要有一个非空值，空对象 / 只有无关字段不能伪装成有效完整资料（D04）。
const PROFILE_IDENTITY_FIELDS = [
  'name',
  'nickName',
  'login',
  'employeeLogin'
];

function validateProfile(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return { ok: false, reason: 'not_object' };
  }
  const hasIdentity = PROFILE_IDENTITY_FIELDS.some(field => String(value[field] || '').trim() !== '');
  if (!hasIdentity) {
    return { ok: false, reason: 'empty_profile' };
  }
  return { ok: true, value };
}

function validateAny(value) {
  if (value === null || value === undefined) {
    return { ok: false, reason: 'empty' };
  }
  return { ok: true, value };
}

const policies = {
  profile: {
    version: 1,
    scope: 'account',
    storage: 'persistent',
    freshMs: 5 * MINUTE,
    // D2 默认=严格：retainMs 等于 freshMs，过期即 miss。
    // 切换为宽松时把 retainMs 设为 24 * HOUR 并打开 allowStale: true。
    retainMs: 5 * MINUTE,
    allowStale: false,
    maxEntries: 1,
    tags: ['profile'],
    validate: validateProfile
  },
  dashboard: {
    version: 1,
    scope: 'account',
    storage: 'memory',
    freshMs: 10 * 1000,
    retainMs: 10 * 1000,
    allowStale: false,
    maxEntries: 1,
    tags: []
  },
  'directory.list': {
    version: 1,
    scope: 'account',
    storage: 'memory',
    freshMs: 5 * MINUTE,
    retainMs: 5 * MINUTE,
    allowStale: false,
    maxEntries: 100,
    maxRows: 1000,
    maxGroups: 10,
    maxEntriesPerGroup: 10,
    groupParams(params = {}) {
      const { pageNo, ...query } = params || {};
      return query;
    },
    tags: ['directory']
  },
  'directory.ui': {
    version: 1,
    scope: 'account',
    storage: 'memory',
    freshMs: 30 * MINUTE,
    retainMs: 30 * MINUTE,
    allowStale: false,
    maxEntries: 1,
    tags: []
  },
  'pending.options': {
    version: 1,
    scope: 'account',
    storage: 'memory',
    freshMs: 5 * MINUTE,
    retainMs: 5 * MINUTE,
    allowStale: false,
    maxEntries: 50,
    tags: ['pending-arrangements']
  },
  'location.device': {
    version: 1,
    scope: 'account', // D3 默认：登出/切号时一并清理
    storage: 'persistent',
    freshMs: 5 * MINUTE,
    retainMs: 24 * HOUR,
    allowStale: false,
    maxEntries: 1,
    tags: ['location']
  },
  'location.upload': {
    version: 1,
    scope: 'account',
    storage: 'persistent',
    freshMs: 5 * MINUTE,
    retainMs: 24 * HOUR,
    allowStale: false,
    maxEntries: 1,
    tags: ['location']
  },
  'weather.query': {
    version: 1,
    scope: 'account',
    storage: 'memory',
    freshMs: 10 * MINUTE,
    retainMs: 10 * MINUTE,
    allowStale: false,
    maxEntries: 1,
    tags: []
  },
  'weather.visual': {
    state: true,
    version: 1,
    scope: 'device',
    storage: 'persistent',
    freshMs: 0,
    retainMs: 0,
    allowStale: true,
    maxEntries: 1,
    tags: []
  },
  'image.avatar': {
    version: 1,
    scope: 'device', // D1 默认：登出/切号保留可公开访问的头像文件
    storage: 'persistent',
    freshMs: 30 * DAY,
    retainMs: 30 * DAY,
    allowStale: false,
    sliding: true,
    maxEntries: 180,
    maxBytes: 30 * 1024 * 1024,
    maxFileBytes: 256 * 1024,
    tags: ['image']
  },
  'image.small': {
    version: 1,
    scope: 'device',
    storage: 'persistent',
    freshMs: 30 * DAY,
    retainMs: 30 * DAY,
    allowStale: false,
    sliding: true,
    maxEntries: 180,
    maxBytes: 30 * 1024 * 1024,
    maxFileBytes: 2 * 1024 * 1024,
    tags: ['image']
  },
  attachments: {
    noReuse: true,
    version: 1,
    scope: 'account',
    storage: 'memory',
    // D4a 临时模式：每次打开照常下载，只合并真正同时进行的同一资源请求，不做后续复用。
    freshMs: 0,
    retainMs: 0,
    allowStale: false,
    maxEntries: 1,
    tags: []
  },
  logs: {
    state: true,
    version: 1,
    scope: 'device',
    storage: 'persistent',
    freshMs: 0,
    retainMs: 0,
    allowStale: false,
    maxEntries: 100,
    tags: []
  }
};

// 授权来自已有看板 context，与展示资料、头像更新时间分离。
policies.authorization = {
  version: 1, scope: 'account', storage: 'memory', freshMs: 5 * MINUTE,
  retainMs: 5 * MINUTE, maxEntries: 1, tags: ['authorization']
};
policies['page.options'] = {
  version: 1, scope: 'account', storage: 'memory', freshMs: 5 * MINUTE,
  retainMs: 5 * MINUTE, maxEntries: 20, tags: []
};

// JSON 预算：当前账号总计 2MB，单条记录上限 256KB。
const JSON_TOTAL_BUDGET_BYTES = 2 * 1024 * 1024;
const JSON_RECORD_BUDGET_BYTES = 256 * 1024;

function get(namespace) {
  return policies[namespace] || null;
}

function has(namespace) {
  return Object.prototype.hasOwnProperty.call(policies, namespace);
}

function list() {
  return Object.keys(policies);
}

module.exports = {
  policies,
  get,
  has,
  list,
  validateProfile,
  validateAny,
  PROFILE_IDENTITY_FIELDS,
  JSON_TOTAL_BUDGET_BYTES,
  JSON_RECORD_BUDGET_BYTES
};
