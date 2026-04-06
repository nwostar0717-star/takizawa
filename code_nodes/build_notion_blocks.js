// n8n Code node: Build Notion Blocks
// Convert final_body string to Notion block array

function splitLongText(text, max = 1600) {
  if (text.length <= max) return [text];
  const chunks = [];
  let remain = text;
  while (remain.length > max) {
    let cut = remain.lastIndexOf('。', max);
    if (cut < max * 0.6) cut = max;
    chunks.push(remain.slice(0, cut + 1));
    remain = remain.slice(cut + 1);
  }
  if (remain.trim()) chunks.push(remain);
  return chunks;
}

return items.map((item) => {
  const body = item.json.final_body || '';
  const lines = body.split('\n').map((l) => l.trim()).filter(Boolean);
  const blocks = [];

  for (const line of lines) {
    if (/^【(起|承|転|結)】/.test(line)) {
      blocks.push({
        object: 'block',
        type: 'heading_2',
        heading_2: { rich_text: [{ type: 'text', text: { content: line } }] },
      });
      continue;
    }

    const parts = splitLongText(line);
    for (const p of parts) {
      blocks.push({
        object: 'block',
        type: 'paragraph',
        paragraph: { rich_text: [{ type: 'text', text: { content: p } }] },
      });
    }
  }

  return { json: { ...item.json, notion_blocks: blocks } };
});
