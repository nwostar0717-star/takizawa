// n8n Code node: Merge Source And Draft
// Expect input from merge node with source payload + draft payload

return items.map((item) => {
  const j = item.json;
  return {
    json: {
      notion_page_id: j.notion_page_id || j.source?.notion_page_id || '',
      draft_page_id: j.draft_page_id || j.draft?.draft_page_id || '',
      draft_url: j.draft_url || j.draft?.draft_url || '',
      final_title: j.final_title,
      final_body: j.final_body,
      final_tags: j.final_tags,
      final_image_prompt: j.final_image_prompt,
      risk_level: j.risk_level || 'Safe',
      mode: j.mode || 'source',
      generated_at: j.generated_at || new Date().toISOString(),
    },
  };
});
