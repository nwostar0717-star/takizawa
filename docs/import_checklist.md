# import後チェックリスト

## 接続
- [ ] Notion credential が全Notion/HTTPノードに割り当て済み
- [ ] OpenAI credential が全OpenAIノードに割り当て済み

## DB設定
- [ ] Source/Draft/Log の DB ID を設定
- [ ] プロパティ名が完全一致（全角/半角含む）

## ノード検証
- [ ] 全 OpenAI ノードの直後に Parse Guard + Validator がある
- [ ] `Create Draft Page` の後に `Normalize Draft Page Response` がある
- [ ] `Merge Source And Draft` に `notion_page_id` と `draft_page_id` が渡る
- [ ] `Build Notion Blocks` で `【起】【承】【転】【結】` が heading_2 になる

## スケジュール
- [ ] Trigger が毎日17:00（Asia/Tokyo）

## 安全運用
- [ ] Fallback時は `Update Source To Processing` が走らない（前段IFでスキップ）
- [ ] Risk Checker の `Safe` 以外が後段に進まない
- [ ] Fallback時は Source 更新をスキップする条件がある

## 保存
- [ ] Draft本文が DBプロパティでなく本文ブロックに保存される
- [ ] Source ステータス遷移が仕様どおり
- [ ] Log DB に result とエラー情報が残る
