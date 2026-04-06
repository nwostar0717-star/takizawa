# 想定エラーと対処方法

## JSON Parse Guard 失敗

### 症状
- `JSON Parse Guard: parse failed` が出る

### 原因
- OpenAI応答がJSON以外（説明文/Markdown混在）

### 対処
- OpenAIノードのプロンプトに「JSONのみ」を明記
- ```json ... ``` 形式を許容する現実装のまま運用

---

## Required Keys Validator 失敗

### 症状
- `missing keys` エラー

### 原因
- LLM出力キー名ズレ（例: imagePrompt）

### 対処
- プロンプトの key 指示を固定
- 必要なら Formatter 側で互換吸収

---

## Notion Append Body 失敗

### 症状
- 400/401/404

### 原因
- `draft_page_id` 欠損、権限不足、Integration未共有

### 対処
- `Normalize Draft Page Response` の出力確認
- 該当DB/Pageへ Integration を共有

---

## Risk Checker で過検知

### 症状
- 通常文でも `Review/Block` になる

### 原因
- 正規表現が厳しすぎる

### 対処
- `risk_checker.js` の high/medium パターンを運用に合わせて調整
- 初期は厳しめのまま運用し、ログから漸進調整

---

## Fallback時に Source更新される

### 症状
- notion_page_id が空なのに更新ノードが走る

### 原因
- `IF Source Exists` 条件不足

### 対処
- `notion_page_id !== ''` の条件を追加し、false分岐でスキップ
