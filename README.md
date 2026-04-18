# n8n + Notion 作業ブログ下書き自動生成（Phase 1）

このリポジトリには、Notionの当日ネタ（`Status=queued`）から安全なブログ下書きを生成し、Notion Draftページ本文へ保存するための Phase 1 実装を含みます。

## 含まれる成果物

- `workflows/n8n_notion_blog_phase1.json`
  - Phase 1 の n8n ワークフロー定義
- `code_nodes/*.js`
  - Code ノード実装
- `docs/setup.md`
  - セットアップ手順
- `docs/import_checklist.md`
  - import後チェックリスト
- `docs/manual_test.md`
  - 手動テスト手順（通常系 / Fallback系 / Block系）
- `docs/troubleshooting.md`
  - 想定エラーと対処方法

## 重要仕様（Phase 1）

- 対象は当日の `Status=queued` のみ
- 当日 queued 0件なら Fallback Theme を利用
- 本文は Draft DB プロパティには保存せず、Notionページ本文 block append で保存
- Risk Checker が `Safe` 以外なら後段停止（初期運用）
- Source status 遷移
  - 開始: `queued -> processing`
  - 成功: `processing -> done`
  - 失敗: `processing -> error`

## n8n への import 手順（概要）

1. n8n で **Import from file** を選択
2. `workflows/n8n_notion_blog_phase1.json` を読み込み
3. Notion/OpenAI Credential を割り当て
4. Codeノードは workflow JSON に埋め込み済み（必要なら `code_nodes/*.js` を個別差し替え）
5. DB ID と環境変数を設定
6. テスト実行して `docs/import_checklist.md` を確認

詳細は `docs/setup.md` を参照してください。
