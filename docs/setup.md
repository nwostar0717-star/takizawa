# セットアップ手順（Phase 1）

## 1. 事前準備

- Notion Integration を作成し、3つのDBに接続
  - Source DB: `noteブログネタカレンダー`
  - Draft DB: `noteブログ下書き`
  - Log DB: `noteブログ実行ログ`
- n8n に以下 Credential を作成
  - Notion API credential
  - OpenAI API credential

## 2. DB プロパティ定義

Issue記載の必須プロパティをそのまま作成してください。

特に以下は一致必須です。
- Source: `Name`, `Date`, `Status`, `Draft Page ID`, `Draft URL`, `Error Message`, `Processed At`
- Draft: `Name`, `Status`, `Source Page ID`, `Tags`, `Image Prompt`, `Risk Level`
- Log: `Name`, `Result`, `Source Page ID`, `Draft Page ID`, `Risk Level`, `Error Step`, `Error Message`

## 3. ワークフロー import

1. n8n > Workflows > Import from file
2. `workflows/n8n_notion_blog_phase1.json` を指定
3. 各ノードの Credential を再設定

## 4. Code ノード

このリポジトリの workflow JSON には Code ノード実装を埋め込み済みです。
必要時のみ以下対応で `code_nodes` の中身を差し替えてください。

- Filter Today Only -> `filter_today_only.js`
- Pick First Item or Fallback Theme -> `pick_first_item.js`
- JSON Parse Guard * -> `json_parse_guard.js`
- Required Keys Validator 1 -> `required_keys_validator_seed.js`
- Required Keys Validator 2/3/4 -> `required_keys_validator_article.js`
- Required Keys Validator 5 -> `required_keys_validator_image.js`
- Regex Sanitizer -> `regex_sanitizer.js`
- Dictionary Sanitizer -> `dictionary_sanitizer.js`
- Risk Checker -> `risk_checker.js`
- Formatter -> `formatter.js`
- Normalize Draft Page Response -> `normalize_draft_page_response.js`
- Merge Source And Draft -> `merge_source_and_draft.js`
- Build Notion Blocks -> `build_notion_blocks.js`

## 5. 環境変数

n8n 環境変数または固定値で設定:

- `NOTION_SOURCE_DB_ID`
- `NOTION_DRAFT_DB_ID`
- `NOTION_LOG_DB_ID`

## 6. スケジュール

- `Schedule Trigger` を毎日17:00（Asia/Tokyo）に設定

## 7. 実行モード

- 初期運用: `IF Safe` で `Safe` 以外を停止（Block/Criticalは必ず停止）


## 8. 実装順（推奨）

1. Notion DB確定（プロパティ名・Status値固定）
2. ワークフロー import と credential割当
3. ノード単位で値を埋める（Notion update/create/log 含む）
4. Fallback分岐と Source更新スキップの確認
5. 通常/Fallback/Block の3パターン手動テスト
