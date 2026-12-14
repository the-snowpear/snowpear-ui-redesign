'use strict';
// 复用现有 GetReceiptDetail 的真实字段，不把资料查看标成旧财务编辑流程。
function fields(data) {
  const source = data || {};
  function value(names) {
    for (const name of names) {
      const actual = Object.keys(source).find(key => key.toLowerCase() === name.toLowerCase());
      if (actual && source[actual] !== undefined && source[actual] !== null && source[actual] !== '') return source[actual];
    }
    return '';
  }
  return [
    ['fpNo1', '发票号码', ['fpNo1', 'fpNo']], ['refNo', '关联号码', ['refNo']],
    ['fpKehu1', '客户', ['fpKehu1', 'fpKehu']], ['fpDanwei', '开票单位', ['fpDanwei']],
    ['fpNeirong', '开票内容', ['fpNeirong']], ['fpXiangmu', '开票项目', ['fpXiangmu']],
    ['fpDate1', '申请日期', ['fpDate1', 'fpDate']], ['fpWorker', '申请人', ['fpWorker']],
    ['fpKaipiaoDate1', '开票日期', ['fpKaipiaoDate1', 'fpKaipiaoDate']],
    ['summary1', '开票金额', ['summary1', 'summary']], ['incomeAmount1', '到款金额', ['incomeAmount1', 'incomeAmount']],
    ['area', '区域', ['area']], ['sApparatusID', '设备编号', ['sApparatusID']], ['fpMemo1', '备注', ['fpMemo1', 'fpMemo']]
  ].map(([key, label, names]) => {
    let item = value(names);
    if (['summary1', 'incomeAmount1'].includes(key) && item !== '' && Number.isFinite(Number(item))) item = Number(item).toFixed(2);
    return { key, label, value: String(item === '' ? '—' : item) };
  });
}
module.exports = { fields };
