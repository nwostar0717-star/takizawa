# 手動テスト手順

## 1) 通常系（today queued = 1以上）

1. Source DB に本日の日付で `Status=queued` の1件を作成
2. ワークフローを手動実行
3. 以下を確認
   - Draft DB に1ページ作成
   - Draftページ本文に記事が block append される
   - Source: `processing -> done`
   - Log: `Result=success`

## 2) Fallback系（today queued = 0）

1. Source DB で本日 `queued` を0件にする
2. ワークフローを手動実行
3. 以下を確認
   - Draft DB に1ページ作成
   - 本文 block append あり
   - Source更新は実行されない
   - Log: `Result=success`（Execution Mode は fallback）

## 3) Block系（危険入力）

1. Source title/notes に電話番号や住所相当の文字列を入れて `queued` にする
2. ワークフローを手動実行
3. 以下を確認
   - Risk Checker で停止
   - Draftページ未作成
   - Source: `processing -> error`
   - Log: `Result=blocked` または `error`

## 4) 再実行安全性

- 同一Sourceを再実行した場合、`done` を再処理しないことを確認
- `error` 件の再試行時に Error Message が更新されることを確認
