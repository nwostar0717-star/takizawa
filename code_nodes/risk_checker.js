// n8n Code node: Risk Checker
// Output risk_level: Safe | Review | Block | Critical

const highRiskPatterns = [
  /\b\d{2,4}-\d{2,4}-\d{3,4}\b/, // phone
  /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i, // email
  /(東京都|北海道|大阪府|.{1,6}[都道府県]).{0,20}(市|区|町|村)/,
  /(号室|部屋番号)\s*[:：]?\s*\d+/,
];

const mediumRiskPatterns = [
  /オーナー/, /入居者/, /クレーム/, /滞納/
];

return items.map((item) => {
  const text = `${item.json.title || ''}\n${item.json.body || ''}`;

  const highHit = highRiskPatterns.some((re) => re.test(text));
  const mediumCount = mediumRiskPatterns.filter((re) => re.test(text)).length;

  let risk_level = 'Safe';
  let risk_reason = '';

  if (highHit) {
    risk_level = 'Block';
    risk_reason = 'PII or location-like sensitive pattern detected';
  } else if (mediumCount >= 2) {
    risk_level = 'Review';
    risk_reason = 'Context may include sensitive business details';
  }

  if ((item.json.body || '').length < 120) {
    risk_level = risk_level === 'Safe' ? 'Review' : risk_level;
    risk_reason = risk_reason || 'Body too short; quality uncertain';
  }

  return { json: { ...item.json, risk_level, risk_reason } };
});
