# デュオリンゴみたいに楽しく株式投資を学ぶゲームを作る

テック株投資クイズゲーム（PWA）。DuoLingo風UIで中毒性のある学習体験を提供。

## デプロイ
- URL: https://kabu-quiz.pages.dev
- Cloudflare Pages: project-name=kabu-quiz
- Account ID: 3bfb2887e9e100779be3fca6be8936b0
- API Token: U-QU7NSA4pY31VVw1ucnon2N9-52TgnP7urHN_E-
- デプロイコマンド: `CLOUDFLARE_API_TOKEN="..." CLOUDFLARE_ACCOUNT_ID="..." npx wrangler pages deploy dist --project-name=kabu-quiz`

## 技術スタック
- React 19 + TypeScript + Vite + Tailwind CSS v4 + Framer Motion
- Context API + useReducer（状態管理）、localStorage（永続化）
- SM-2 間隔反復アルゴリズム（問題選択）
- PWA（Cloudflare Pages）

## カテゴリ構成（8カテゴリ・224問）
| 解放Lv | カテゴリ | 問題数 |
|--------|---------|--------|
| 1 | ビッグテック & クラウド (bigtech) | 33 |
| 2 | AI & 半導体 (ai_semiconductor) | 33 |
| 3 | ロボティクス & 自動化 (robotics) | 27 |
| 4 | バイオテック & 創薬 (biotech) | 27 |
| 6 | フィンテック & デジタル金融 (fintech) | 27 |
| 8 | 日本テック & 製造 (japan_tech) | 27 |
| 10 | EV・エネルギー & ヘルスケア (ev_health) | 27 |
| 13 | ボスレベル (boss) | 23 |

## 実装済み中毒性メカニクス
- タイマー＋スピードボーナス（難易度別カウントダウン、3秒以内で1.3倍）
- 「もう1回」フック（レベルアップまでのXP表示、コンボギャップ）
- ランダムボーナス報酬（25%確率でXP 2倍/3倍/+50）
- ストリーク緊急感（21時以降の赤バナー）
- 実績バッジ15個（ProfileScreenにグリッド表示）
- カテゴリマスター星（0〜5星、CategorySelectScreenに表示）
- カムバックボーナス（2日以上離脱→XP 2倍）

## 主要ファイル
- `src/types/quiz.ts` - Question, Category, CategoryId型
- `src/types/game.ts` - GameScene, RoundState, GameAction型
- `src/types/user.ts` - UserProfile型
- `src/utils/constants.ts` - ゲーム定数（タイマー、XP、解放レベル等）
- `src/utils/storage.ts` - localStorage永続化、マイグレーション
- `src/store/gameContext.tsx` - 中央状態管理（reducer、タイマー、ボーナス）
- `src/engine/scoringEngine.ts` - スコア計算（時間ボーナス、スピードボーナス）
- `src/engine/progressionEngine.ts` - XP・レベルアップ・カテゴリ解放・星計算
- `src/data/categories.ts` - カテゴリ定義
- `src/data/questions/` - 各カテゴリの問題ファイル
- `src/data/achievements.ts` - 実績定義（15個）
- `src/components/screens/` - 各画面コンポーネント
- `src/components/layout/BottomNav.tsx` - 下部ナビ（ホーム・進捗・MY）

## 最近の変更履歴
1. 推定問題（estimation）を全て選択式に変換、estimation型を完全削除
2. 選択肢の長さを均一化（41問修正）
3. BioTechカテゴリ新設（27問）
4. 中毒性メカニクス一式を実装
5. 順位タブ削除（グレーアウトバグ）、「学習」→「進捗」リネーム
6. biotechのマイグレーション漏れ修正（storage.tsのloadUserProgress）

## 未完了タスク
- （なし）

## 最近完了
- **2F: 正答率表示（社会的証明）** — 回答後に「この問題の正答率: XX%」を表示。各問題に communityAccuracy（0–100）を追加。難易度に応じた値（easy 58–75%, medium 36–55%, hard 22–42%）。変更: types/quiz.ts, 全8問題ファイル・224問, RoundScreen.tsx

## ユーザーの方針
- 問題は本質的な投資理解を問うもの（トリビアはNG）
- 選択肢は4つとも同程度の長さで、すべてもっともらしく
- 数値推定問題はNG
- 中毒になるような仕組みを（DuoLingo/Instagram/TikTok参考）

## セッション引き継ぎ手順（Claude Code Desktop → Cursor）
MCP経由セッションはCLI版と別ストレージのため`claude --resume`不可。
1. プロジェクトルートにCLAUDE.md作成（このファイル）
2. Cursorでプロジェクトフォルダを開く
3. ターミナルで`claude`実行（PowerShellエラー時: `powershell -ExecutionPolicy Bypass -Command "claude"`）
4. Claude CodeがCLAUDE.mdを自動読み込み→コンテキスト引き継ぎ完了
