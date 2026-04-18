// n8n Code node: Required Keys Validator (Image-like)
const required = ['image_prompt'];

return items.map((item) => {
  const obj = item.json.parsed || {};
  const missing = required.filter((k) => !obj[k]);
  if (missing.length) {
    throw new Error(`Image validator: missing keys -> ${missing.join(', ')}`);
  }
  return { json: { ...item.json, ...obj } };
});
