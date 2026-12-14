// 草稿只包含输入内容；按服务器确认的账号、环境和派工隔离，不保存会话或履历响应。
const FIELDS = ['inputMode', 'searchTypeIndex', 'searchKeyword', 'manualPartsName', 'manualPartsNo',
  'manualQty', 'orderArray', 'deliveryTypeIndex', 'expectedDate', 'expectedTime', 'consigneeName',
  'consigneePhone', 'consigneeAddress', 'note', 'deliveryAttachments'];

function emptyForm() {
  return { inputMode: 'search', searchTypeIndex: 0, searchKeyword: '', manualPartsName: '', manualPartsNo: '',
    manualQty: '', orderArray: [], deliveryTypeIndex: 0, expectedDate: '', expectedTime: '',
    consigneeName: '', consigneePhone: '', consigneeAddress: '', note: '', deliveryAttachments: [] };
}

function draftKey(scope, refNo) {
  if (!scope || !scope.owner || !scope.env || !refNo) return '';
  return 'partsapply-draft-v1:' + [scope.env, scope.owner, refNo].map(encodeURIComponent).join(':');
}

function snapshot(data) {
  const result = emptyForm();
  FIELDS.forEach(key => { if (data && data[key] !== undefined) result[key] = data[key]; });
  result.orderArray = Array.isArray(result.orderArray) ? result.orderArray : [];
  result.deliveryAttachments = (Array.isArray(result.deliveryAttachments) ? result.deliveryAttachments : []).map(item => ({
    ...item, status: item.token ? 'ready' : 'failed',
    error: item.token ? '' : (item.error || '上传未完成，请重试或重新选择文件')
  }));
  return JSON.parse(JSON.stringify(result));
}

function legacyPartText(value) { return String(value == null ? '' : value).replace(/,/g, '，'); }

module.exports = { emptyForm, draftKey, snapshot, legacyPartText };
