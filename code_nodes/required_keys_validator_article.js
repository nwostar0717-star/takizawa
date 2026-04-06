// n8n Code node: Required Keys Validator (Article-like)
const required = ['title', 'body', 'tags'];

return items.map((item) => {
  const obj = item.json.parsed || {};
  const missing = required.filter((k) => obj[k] === undefined || obj[k] === null || obj[k] === '');
  if (missing.length) {
    throw new Error(`Article validator: missing keys -> ${missing.join(', ')}`);
  }
  if (typeof obj.body !== 'string') {
    throw new Error('Article validator: body must be string');
  }
  return { json: { ...item.json, ...obj } };
});
