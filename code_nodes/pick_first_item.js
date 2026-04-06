// n8n Code node: Pick First Item or create fallback seed input

if (items.length > 0) {
  const first = items[0].json;
  const title = first?.properties?.Name?.title?.[0]?.plain_text || first?.Name || '今日の現場メモ';

  return [{
    json: {
      mode: 'source',
      notion_page_id: first.id || '',
      source_title: title,
      priority: first?.properties?.Priority?.select?.name || 'normal',
      mood: first?.properties?.Mood?.select?.name || 'calm',
      tangent: first?.properties?.Tangent?.select?.name || 'none',
      notes: first?.properties?.Notes?.rich_text?.map(t => t.plain_text).join('\n') || '',
    }
  }];
}

return [{
  json: {
    mode: 'fallback',
    notion_page_id: '',
    source_title: '現場での段取り改善で時間ロスを減らした話',
    priority: 'normal',
    mood: 'reflective',
    tangent: 'none',
    notes: '当日のqueuedネタなし。Fallback Themeを使用。',
  }
}];
