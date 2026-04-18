// n8n Code node: Normalize Draft Page Response

return items.map((item) => {
  const page = item.json;
  const draft_page_id = page.id || page.page_id || page.data?.id || '';
  const draft_url = page.url || page.data?.url || '';

  if (!draft_page_id) {
    throw new Error('Normalize Draft Page Response: draft_page_id not found');
  }

  return {
    json: {
      ...item.json,
      draft_page_id,
      draft_url,
    },
  };
});
