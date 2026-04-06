// n8n Code node: Formatter
// Normalize keys for Notion save path

return items.map((item) => {
  const title = (item.json.title || '今日の現場メモ').trim();
  const body = (item.json.body || '').trim();
  const tags = Array.isArray(item.json.tags) ? item.json.tags.join(', ') : (item.json.tags || '不動産管理, 現場判断');
  const imagePrompt = item.json.image_prompt || item.json.imagePrompt || 'Realistic maintenance scene, anonymous workers, no logos';

  return {
    json: {
      ...item.json,
      final_title: title,
      final_body: body,
      final_tags: tags,
      final_image_prompt: imagePrompt,
      generated_at: new Date().toISOString(),
    },
  };
});
