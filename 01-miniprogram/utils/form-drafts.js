// 本地输入草稿与接口响应缓存分开管理；沿用原账号/环境/派工键，避免丢失已有草稿。
const storage = require('./cache/storage');

function isDraftKey(key) {
  return typeof key === 'string' && key.startsWith('partsapply-draft-v1:') && key.split(':').length === 4;
}

function read(key) {
  return isDraftKey(key) ? storage.readValue(key, null) : null;
}

function write(key, value) {
  return isDraftKey(key) ? storage.write(key, value) : { ok: false, reason: 'invalid_key' };
}

function remove(key) {
  return isDraftKey(key) ? storage.remove(key) : { ok: false, reason: 'invalid_key' };
}

module.exports = { read, write, remove };
