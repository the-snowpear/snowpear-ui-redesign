'use strict';

const RECEIPT_FIELDS = ['receiptName', 'taxRegistration', 'receiptAddress', 'receiptPhone', 'bankDeposit', 'bankAccount'];
const FORM_FIELDS = RECEIPT_FIELDS.concat(['courier', 'recipient', 'phone', 'address', 'memo']);
const text = value => String(value == null ? '' : value).trim();

function calcReceiptLineTotal(quantity, price) {
  // 原 ReceiptApply.OrderArrayDisplay 判断的是数量文本，"0.00" 不能改成按一件计。
  const raw = String(quantity == null ? '' : quantity);
  return (raw === '' || raw === '0' ? 1 : Number(raw)) * Number(price || 0);
}

function normalizeReceiptForm(value) {
  const form = Object.assign({}, value);
  FORM_FIELDS.concat(['invoiceType', 'invoiceCompany', 'invoiceContent']).forEach(key => { form[key] = text(form[key]); });
  form.phone = form.phone.replace(/\s+/g, '');
  form.memo = form.memo.replace(/\s+/g, '');
  return form;
}

function customerReceiptChanged(current, original) {
  return RECEIPT_FIELDS.some(field => text((current || {})[field]) !== text((original || {})[field]));
}

function validateReceiptForm(form, items) {
  // 与旧 Sumbit 一次汇总表单错误；明细精度和长度的既有校验仍由原流程负责。
  const errors = [];
  if (!form.invoiceType) errors.push('请选择发票类别！');
  if (!form.invoiceCompany) errors.push('请选择开票单位！');
  if (!form.invoiceContent) errors.push('请选择开票内容！');
  if (!form.receiptName || !form.taxRegistration) errors.push('发票抬头和税号不能为空！');
  if (form.invoiceType === '增值税专票(纸)' && ['receiptAddress', 'receiptPhone', 'bankDeposit', 'bankAccount'].some(key => !form[key])) {
    errors.push('增值税专用发票必须填写完整、详细的开票信息！');
  }
  if (form.invoiceType === '电子发票' && !/^1[3456789]\d{9}$/.test(form.phone)) {
    errors.push('电子发票必须填写正确的手机号码！');
  }
  if (!items.length) errors.push('发票明细、发票金额不能为空！');
  return errors;
}

module.exports = { FORM_FIELDS, calcReceiptLineTotal, normalizeReceiptForm, customerReceiptChanged, validateReceiptForm };
