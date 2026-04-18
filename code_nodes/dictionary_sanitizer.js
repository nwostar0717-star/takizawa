// n8n Code node: Dictionary Sanitizer

const blockedWords = [
  '株式会社',
  'マンション',
  'アパート名',
  'オーナー名',
  '管理会社名',
  '実在物件名',
];

return items.map((item) => {
  let body = item.json.body || '';
  let title = item.json.title || '';

  for (const w of blockedWords) {
    const re = new RegExp(w, 'g');
    body = body.replace(re, '[固有情報削除]');
    title = title.replace(re, '[固有情報削除]');
  }

  return { json: { ...item.json, title, body } };
});
