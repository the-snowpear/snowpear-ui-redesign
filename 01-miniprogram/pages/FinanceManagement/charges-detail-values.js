'use strict';

// 旧页 SFD 空/零数量按一件计；WX 的售价已经是整行金额，不再乘数量。
function calcPartTotal(qty, price, source) {
  const quantity = Number(qty) || 0;
  const amount = Number(price) || 0;
  return source === 'WX' ? amount : (quantity === 0 ? 1 : quantity) * amount;
}

// 与 ChargesAdd 一样复用旧 changeNumMoneyToChinese 逐位算法，保持跨万/亿的补零顺序。
function moneyToChinese(value) {
  const digits = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖'];
  const units = ['', '拾', '佰', '仟'];
  const sections = ['', '万', '亿', '兆'];
  const decimals = ['角', '分'];
  let money = Number(value);
  if (!Number.isFinite(money) || Math.abs(money) >= 999999999999999.9999) return '';
  if (money === 0) return '零元整';
  const sign = money < 0 ? '负 ' : '';
  money = Math.abs(money);
  const parts = money.toFixed(2).split('.');
  const integer = parts[0];
  const fraction = parts[1].replace(/0+$/, '');
  let text = '';
  let zeroCount = 0;
  if (Number(integer) > 0) {
    for (let index = 0; index < integer.length; index += 1) {
      const digit = Number(integer[index]);
      const position = integer.length - index - 1;
      const unit = position % 4;
      if (digit === 0) zeroCount += 1;
      else {
        if (zeroCount > 0) text += digits[0];
        zeroCount = 0;
        text += digits[digit] + units[unit];
      }
      if (unit === 0 && zeroCount < 4) text += sections[Math.floor(position / 4)];
    }
    text += '元';
  }
  for (let index = 0; index < fraction.length; index += 1) {
    const digit = Number(fraction[index]);
    if (digit !== 0) text += digits[digit] + decimals[index];
  }
  if (!text) text = '零元整';
  else if (!fraction) text += '整';
  return sign + text;
}

module.exports = { calcPartTotal, moneyToChinese };
