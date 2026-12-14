'use strict';

// 入库与详情共用字段定义，保留原网页字段名和选项；显示标签不参与业务提交。
var CHOICES = {
  bu: [['N27', 'CL'], ['N22', 'CT'], ['N28', 'MR'], ['N24', 'NM'], ['N23', 'US'], ['N21', 'XR'], ['N99', 'OTH']],
  status: ['良', '不良', 'DOA', '待试', '未知'],
  partsClass: [['CG', '常规(有序列号，唯一)'], ['GJ', '工具'], ['SL', '小零件(多个)']],
  cmc: [['N', '否'], ['T', '是，TQ直接申请'], ['Q', '是，从区域购买']],
  owner: ['北京', '上海'],
  inAbstract: ['进货', '借用', '暂存', '购买', '返修', '返回']
};
var FIELDS = [
  ['SeriesNo', 'seriesNo', 'seriesNo', '序列号'], ['CAPTCHA', 'captcha', 'captcha', '防伪号'],
  ['type', 'bu', 'bu', 'BU', 'bu'], ['Status', 'status', 'partsStatus', '部品状态', 'status'],
  ['now_stock', 'nowStock', '', '当前库存', '', 'number'], ['last_stock', 'lastStock', '', '贷出', '', 'number'],
  ['Abstract', 'abstract', 'abstract', '摘要', 'abstracts'], ['Class', 'class', 'partsClass', '部品分类', 'partsClass'],
  ['StoreHouse', 'storeHouse', 'storeHouse', '库房', 'storeHouses'], ['address', 'address', 'address', '棚架'],
  ['BelongTo', 'belongTo', 'partsOwner', '归属', 'owner'], ['CMCPart', 'cmcPart', 'cmcPart', 'CMC部品', 'cmc'],
  ['SystemName', 'systemName', 'systemName', '适用机型'], ['SystemUnit', 'systemUnit', 'systemUnit', '适用部位'],
  ['制造商Name', 'producerName', 'producerName', '制造商Name'], ['制造商Model', 'producerModel', 'producerModel', '制造商Model'],
  ['制造商PN', 'producerPN', 'producerPn', '制造商PN'], ['Owner', 'source', 'source', '部品来源'],
  ['label', 'label', '', '标签', '', 'textarea'], ['memos', 'memos', 'remarks', '备注', '', 'textarea'],
  ['Description', 'description', '', 'Description', '', 'textarea'], ['note', 'note', '', 'note', '', 'textarea']
];
function text(value) { return String(value == null ? '' : value); }
function compact(value) { return text(value).replace(/\s+/g, ''); }
function get(item, name) {
  var key = Object.keys(item || {}).find(function (key) { return key.toLowerCase() === name.toLowerCase(); });
  return key ? text(item[key]) : '';
}
function options(items, placeholder) {
  var result = (items || []).map(function (item) {
    if (typeof item === 'string') return { value: item, label: item };
    if (Array.isArray(item)) return { value: item[0], label: item[1] };
    return { value: get(item, 'value'), label: get(item, 'label') };
  });
  return placeholder === false ? result : [{ value: '', label: '请选择' }].concat(result.filter(function (x) { return x.value !== ''; }));
}
function fieldOptions(def, data, mode) {
  var name = def[4];
  if (name === 'abstracts' && mode === 'in') name = 'inAbstract';
  return options(CHOICES[name] || (data || {})[name] || []);
}
function fieldRows(form, mode, data) {
  return FIELDS.filter(function (def) { return mode !== 'in' || (def[2] && def[0] !== 'type'); }).map(function (def) {
    var key = mode === 'in' ? def[2] : def[0];
    var value = text(form[key]);
    var list = def[4] ? fieldOptions(def, data, mode) : [];
    if (list.length && value && !list.some(function (x) { return x.value === value; })) list.push({ value: value, label: value });
    var index = list.findIndex(function (x) { return x.value === value; });
    return { key: key, label: def[3], value: value, type: def[4] ? 'picker' : (def[5] || 'input'), options: list, index: Math.max(0, index), checkIdentifier: def[0] === 'SeriesNo' || def[0] === 'CAPTCHA' };
  });
}
function emptyIn() {
  return { newOrOld: '', nameId: '', modelId: '', identifierSelector: 'SC', identifier: '', modelSelector: 'PartsName', modelKeyword: '',
    partsName: '', partsNo: '', quantity: '1', seriesNo: '', captcha: '', partsClass: '', partsStatus: '', abstract: '', cmcPart: '',
    partsOwner: '', storeHouse: '', address: '', source: '', producerName: '', producerModel: '', producerPn: '', systemName: '', systemUnit: '', bu: '', refNo: '', remarks: '' };
}
function editForm(detail) {
  var result = {};
  FIELDS.forEach(function (def) { result[def[0]] = def[0] === 'type' ? compact(get(detail, def[1])) : get(detail, def[1]); });
  return result;
}
function detailRows(detail, data) {
  var form = editForm(detail);
  var rows = [{ label: 'PartsName', value: get(detail, 'partsName'), wide: true }, { label: 'PartsNo', value: get(detail, 'partsNo') }, { label: 'name_id', value: get(detail, 'nameId') }];
  FIELDS.forEach(function (def) {
    var value = form[def[0]];
    if (def[4]) { var found = fieldOptions(def, data, 'edit').find(function (o) { return o.value === value; }); if (found) value = value ? found.label : ''; }
    rows.push({ label: def[3], value: value, wide: def[5] === 'textarea' });
  });
  rows.push({ label: '盘库结果', value: get(detail, 'stockTakingResult') });
  var pairs = [], left;
  rows.forEach(function (row) {
    row.value = row.value || '--';
    if (row.wide) {
      if (left) { pairs.push({ id: left.label, left: left, single: true }); left = null; }
      pairs.push({ id: row.label, left: row, wide: true });
    } else if (left) { pairs.push({ id: left.label, left: left, right: row }); left = null; }
    else left = row;
  });
  if (left) pairs.push({ id: left.label, left: left, single: true });
  return pairs;
}
function validateIn(form) {
  if (!form.newOrOld || !form.partsName || !form.partsNo || (form.newOrOld === 'New' && !form.modelId)) return '请先在库查询或选择部品型号！';
  if (form.newOrOld === 'Old' && (Number(form.nowStock) > 0 || Number(form.lastStock) > 0)) return '该部品目前在库或贷出，不能从这里入库！';
  if (form.newOrOld === 'Old' && form.partsClass === 'CG' && compact(form.nowStock) !== '0') return '常规部品当前库存必须确认为0，不能重复入库！';
  var required = [['partsClass','部品类别'],['abstract','入库摘要'],['partsStatus','部品状态'],['partsOwner','部品归属'],['cmcPart','是否CMC部品'],['storeHouse','入库库房']];
  var missing = required.find(function (pair) { return !form[pair[0]] || form[pair[0]] === 'select'; });
  if (missing) return '必须选择' + missing[1] + '！';
  if (!text(form.address).trim()) return '必须输入棚架号！';
  if (!/^\d+$/.test(text(form.quantity)) || Number(form.quantity) < 1) return '入库数量必须为大于等于1的整数！';
  if (form.partsClass === 'CG' && (Number(form.quantity) > 1 || (!compact(form.seriesNo) && !compact(form.captcha)))) return '常规部品数量只能为1，且必须输入序列号、防伪号或者二者之一！';
  return '';
}
function validateEdit(form) {
  if (!text(form.address).trim()) return '必须输入棚架号！';
  if (form.Class === 'CG' && !compact(form.SeriesNo) && !compact(form.CAPTCHA)) return '常规部品必须输入序列号、防伪号或者二者之一！';
  var invalid = ['now_stock','last_stock'].some(function (key) { var v = text(form[key]); return v !== '' && (!/^\d+$/.test(v) || (form.Class === 'CG' && Number(v) > 1)); });
  return invalid ? '库存与贷出只能输入非负整数，常规部品最多为1！' : '';
}
module.exports = { text: text, compact: compact, get: get, options: options, emptyIn: emptyIn, editForm: editForm, fieldRows: fieldRows, detailRows: detailRows, validateIn: validateIn, validateEdit: validateEdit };
