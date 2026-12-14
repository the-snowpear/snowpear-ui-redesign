'use strict';
const field = (key, label, options) => Object.assign({ key, label, type: 'text', max: 100 }, options || {});
const companies = ['北京天勤安捷', '北京瑞祥科服', '北京富瑞特斯', '上海天勤安捷', '上海先祺工贸', '上海楚祺工贸', 'CMC'];
const basic = [field('fp_danwei', '开票单位', { choices: companies }), field('fp_neirong', '开票内容', { choices: ['技术服务费', '商品销售'] }), field('fp_type', '发票类型', { choices: ['6%', '13%'], labels: ['普票 · 6%', '专票 · 13%'] }), field('fp_kuaidi', '快递方式', { max: 20 }), field('fp_shoujian', '收件人', { max: 20 }), field('fp_phone', '联系电话', { max: 20 }), field('fp_address', '邮寄地址'), field('fp_memo', '申请备注', { type: 'textarea', max: 500 })];
const tax = [field('Receipt_name', '发票抬头', { max: 50 }), field('Tax_registration', '税号', { max: 50 }), field('Receipt_add', '开票地址'), field('Receipt_phone', '开票电话', { max: 20 }), field('Bank_deposit', '开户行', { max: 50 }), field('Bank_account', '银行账户', { max: 30 })];
const remind = field('remind', '额外提醒人员', { placeholder: '姓名，多个姓名用英文逗号分隔', max: 200 });
const remark = field('memo', '操作备注', { type: 'textarea', max: 250 });
const actions = {
  audit: { title: '审批发票', fields: [field('decision', '审批意见', { choices: ['Y', 'N'], labels: ['同意，请开票', '不同意，请勿开票'] }), remark] },
  issue: { title: '登记开票', fields: [field('number', '发票号码', { type: 'textarea', max: 200 }), field('amount', '开票金额（元）'), field('tax', '税率', { choices: ['6%', '13%'] }), field('date', '开票日期', { type: 'date' }), remind] },
  express: { title: '快递发票', fields: [field('courier', '快递方式', { max: 20 }), field('number', '快递单号', { max: 50 }), field('date', '快递日期', { type: 'date' }), remark, remind] },
  sign: { title: '登记签收', fields: [field('signer', '签收信息', { max: 50 }), field('date', '签收日期', { type: 'date' }), remark, remind] },
  tail: { title: '尾款跟踪', fields: [field('weikuan_yy', '尾款原因', { type: 'textarea', max: 250 }), field('weikuan_plan', '付款计划', { type: 'textarea', max: 250 }), field('weikuan_lxr', '联系人', { max: 50 }), field('weikuan_lxrzw', '职务', { max: 50 }), field('weikuan_lxfs', '联系方式'), field('weikuan_comfirm', '确认人', { max: 50, readOnly: true }), field('comfirm_date', '确认日期', { type: 'date', readOnly: true }), field('Remarks', '备注', { type: 'textarea', max: 500 })] },
  void: { title: '作废 / 重开申请', fields: [field('zfck', '申请类型', { choices: ['zf', 'ck'], labels: ['作废', '重开'] }), field('fp_no', '原发票号码', { max: 200 }), field('amount', '原票金额（元）'), field('ckamount', '申请重开金额（元）'), field('zuofei_yy', '原因', { type: 'textarea', max: 500 }), field('fp_worker', '申请人', { max: 50 }), field('fp_date', '申请日期', { type: 'date' }), field('Area', '财务区域', { choices: ['北京', '上海'] }), field('Remarks', '备注', { type: 'textarea', max: 500 })] },
  confirmVoid: { title: '确认作废 / 重开', fields: [field('newfp_no', '重开发票号码（作废时留空）', { max: 200 }), field('newamount', '重开金额（作废为 0）'), field('balance', '共计票款（元）'), field('fp_querenren', '确认人', { max: 50, readOnly: true }), field('fp_querenren_date', '确认日期', { type: 'date', readOnly: true }), field('Remarks', '备注', { type: 'textarea', max: 500 }), remind] }
};
function display(fields, values) { return fields.map(f => {
  const raw = values[f.key] == null ? '' : String(values[f.key]);
  return Object.assign({}, f, { value: f.type === 'date' && !f.readOnly ? raw.slice(0, 10) : raw, index: f.choices ? Math.max(0, f.choices.indexOf(raw)) : 0, labels: f.labels || f.choices });
}); }
function lineTotal(line) { const amount = line.amount === '' || line.amount == null ? 1 : Number(line.amount); const price = Number(line.unitPrice); return Number.isFinite(amount) && Number.isFinite(price) ? Number((amount * price).toFixed(2)) : 0; }
module.exports = { basic, tax, actions, display, lineTotal };
