// 详情展示保留原 HTML；textarea 只解码一层实体，避免 &quot; 在反复编辑中被再次编码。
const ENTITIES = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ',
  ensp: ' ', emsp: ' ', thinsp: ' ', ndash: '–', mdash: '—',
  hellip: '…', bull: '•', middot: '·', copy: '©', reg: '®', trade: '™',
  laquo: '«', raquo: '»', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”'
};

function htmlToText(value) {
  return String(value == null ? '' : value)
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<br\b[^>]*>/gi, '\n')
    .replace(/<\/(?:div|p|li|tr|h[1-6])\s*>/gi, '\n')
    .replace(/<(?:[^>"']|"[^"]*"|'[^']*')*>/g, '')
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (original, entity) => {
      if (entity[0] !== '#') return Object.prototype.hasOwnProperty.call(ENTITIES, entity.toLowerCase()) ? ENTITIES[entity.toLowerCase()] : original;
      const hex = entity[1].toLowerCase() === 'x';
      const code = parseInt(entity.slice(hex ? 2 : 1), hex ? 16 : 10);
      return code > 0 && code <= 0x10FFFF && !(code >= 0xD800 && code <= 0xDFFF) ? String.fromCodePoint(code) : original;
    })
    .replace(/\r\n?/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function textToHtml(value) {
  return String(value == null ? '' : value).trim()
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;').replace(/\r\n?/g, '\n').replace(/\n/g, '<br/>');
}

// 用户没有修改这段文字时保留原 HTML，修改其它字段不会顺带抹掉原文格式。
function preserveHtml(value, original) {
  return String(value == null ? '' : value).trim() === htmlToText(original)
    ? String(original == null ? '' : original) : textToHtml(value);
}

module.exports = { htmlToText, textToHtml, preserveHtml };
