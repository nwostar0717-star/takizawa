// n8n Code node: JSON Parse Guard
// Expected input: { raw_text: string } OR string payload in common fields

return items.map((item) => {
  const raw = item.json.raw_text || item.json.output || item.json.text || item.json.content;

  if (typeof raw === 'object' && raw !== null) {
    return { json: { ...item.json, parsed: raw } };
  }

  if (typeof raw !== 'string') {
    throw new Error('JSON Parse Guard: raw text not found.');
  }

  const trimmed = raw.trim();
  const maybeJson = trimmed.startsWith('```')
    ? trimmed.replace(/^```(?:json)?/i, '').replace(/```$/, '').trim()
    : trimmed;

  try {
    const parsed = JSON.parse(maybeJson);
    return { json: { ...item.json, parsed } };
  } catch (error) {
    throw new Error(`JSON Parse Guard: parse failed. ${error.message}`);
  }
});
