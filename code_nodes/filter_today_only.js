// n8n Code node: Filter Today Only
// Input: items from Notion Query Queued
// Output: items with Date property matching today in configured timezone

const timezone = $json.config?.timezone || 'Asia/Tokyo';

const now = new Date();
const today = new Intl.DateTimeFormat('en-CA', {
  timeZone: timezone,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
}).format(now); // YYYY-MM-DD

return items.filter((item) => {
  const dateValue = item.json?.properties?.Date?.date?.start || item.json?.Date || null;
  if (!dateValue) return false;

  const normalized = dateValue.slice(0, 10);
  return normalized === today;
});
