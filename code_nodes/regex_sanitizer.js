// n8n Code node: Regex Sanitizer
// Remove typical PII patterns

const rules = [
  { re: /\b\d{2,4}-\d{2,4}-\d{3,4}\b/g, to: '[電話番号削除]' },
  { re: /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, to: '[メール削除]' },
  { re: /\b\d{3}-\d{4}\b/g, to: '[郵便番号削除]' },
  { re: /\b[A-Z]{2,5}-\d{3,8}\b/g, to: '[案件番号削除]' },
  { re: /(部屋番号|号室)\s*[:：]?\s*\d+[A-Za-z]?/g, to: '$1: [削除]' },
];

return items.map((item) => {
  let body = item.json.body || '';
  let title = item.json.title || '';

  for (const r of rules) {
    body = body.replace(r.re, r.to);
    title = title.replace(r.re, r.to);
  }

  return { json: { ...item.json, title, body } };
});
