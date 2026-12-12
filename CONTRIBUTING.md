# CONTRIBUTING.md — 開發與工程協作規範

感謝參與 **天機玄樞 · MingLi Studio** 的開發與維護。為維持十脈推演精準度、古風視覺一致性與零回歸部署品質，請遵循以下工程規範。

## 1. 開發環境需求
- **Node.js**：`>= 22.0.0`（必要，用於 `scripts/test-engines.mjs` 原生 TypeScript 剝離執行與 Tailwind v4 Oxide 編譯）。
- **套件安裝**：一律使用 `npm ci`（確保與 `package-lock.json` 鎖定版本完全一致）。
- **環境變數**：複製 `.env.example` 為 `.env.local` 進行本機選填功能測試（無需任何 API Key 即可完整運行所有十脈排盤與本地問事）。

## 2. 提交前必跑驗證閘門（Mandatory Gates）
每次提交或開啟 PR 前，必須在本機確認以下指令 **100% 零錯誤通過**：

```bash
npm run verify   # 1) kb:audit（40 座典籍稽核 + 塔羅禁詞檢核）
                 # 2) test:engines（16/16 確定性引擎回歸測試）
                 # 3) tsc --noEmit（嚴格型別檢查）
npm run build    # Next.js 正式環境編譯與路由打包驗證
```

## 3. Git 分支與 Commit 規範
採用 [Conventional Commits](https://www.conventionalcommits.org/) 格式：

| Prefix | 適用範圍 | 範例 |
| :--- | :--- | :--- |
| `feat` | 新功能、新典籍庫或新引擎演算法 | `feat(ziwei): add northern-school flying star canon` |
| `fix` | Bug 修復、古法規則校正或 CI 修復 | `fix(font): load Noto TC fonts via stylesheet` |
| `perf` | 程式碼分割、載入效能與記憶體優化 | `perf(app): lazy-load heavy studio sub-tabs` |
| `style` | UI/UX 視覺、排版與 CSS 樣式精修 | `style(ui): refine Xuan-paper grain & typography` |
| `refactor` | 不改變外部行為的架構重構 | `refactor(arch): move KB search to /api/kb` |
| `docs` | 文件、架構圖、CHANGELOG 與註解更新 | `docs: update ARCHITECTURE.md and CHANGELOG.md` |
| `chore` | 依賴更新、CI 設定或自動同步腳本 | `chore(kb): automated weekly catalog sync` |

## 4. 核心工程與設計紅線
1. **引擎確定性與純粹性**：
   - `src/lib/engines/` 內所有排盤引擎必須為純確定性計算，不可呼叫外部網路或產生不可重現漂移。
   - 新增或修改規則時，必須在 `scripts/test-engines.mjs` 補上對應斷言。
2. **典籍資料庫治理**：
   - 嚴禁手動編輯 `*.generated.ts`（由 `npm run kb:sync` 自動生成）。
   - 塔羅資料庫（`tarot78DB.ts` 等）嚴禁出現金融／投資術語（由 `kb:audit` 與 `test:engines` 自動攔截）。
   - 所有輸出文案嚴禁出現雙句號（`。。`）或空殼樣板語句。
3. **前端效能邊界**：
   - 避免在 `"use client"` 元件直接靜態匯入大型資料庫（> 30 KB），優先改由 `/api/analyze` 或 `/api/kb` 伺服器端提供。
   - 次級 Tab、互動工坊與大型 Modal 一律使用 `next/dynamic(..., { ssr: false })` 懶載入。
4. **雙主題與無障礙（A11y）**：
   - 禁止硬編碼亮色或暗色 hex 色彩，必須使用 `src/app/globals.css` 定義的 CSS 變數（`--bg-card`, `--text-main`, `--accent-gold`, `--accent-cinnabar` 等），確保日間「宣紙墨韻」與夜間「墨玉金箋（`.theme-ink`）」對比度皆達 WCAG AA/AAA。
   - 所有互動按鈕須支援鍵盤 `:focus-visible`，動態效果須尊重 `prefers-reduced-motion`。
5. **本機優先隱私原則**：
   - 不可將使用者姓名、生辰或占卜紀錄寫入伺服器端日誌或未授權外部服務。

## 5. 更新日誌維護
任何面向使用者的功能新增、UI/UX 調整、API 變更或重要修復，請同步於 `CHANGELOG.md` 的 `[Unreleased]` 區段補充條目。
