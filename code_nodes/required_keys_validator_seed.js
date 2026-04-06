// n8n Code node: Required Keys Validator (Seed/Fallback)
const required = ['theme', 'angle', 'tone'];

return items.map((item) => {
  const obj = item.json.parsed || {};
  const missing = required.filter((k) => !obj[k]);
  if (missing.length) {
    throw new Error(`Seed/Fallback validator: missing keys -> ${missing.join(', ')}`);
  }
  return { json: { ...item.json, ...obj } };
});
