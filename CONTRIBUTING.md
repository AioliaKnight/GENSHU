# CONTRIBUTING.md — 開發與工程協作規範

感謝參與 **GENSHU · 玄樞**（repo `GENSHU`）的開發與維護。為維持十脈推演精準度、CIS v7.5 視覺一致性與穩定部署品質，請遵循以下工程規範（完整文件導覽見 [`docs/README.md`](./docs/README.md)）。

## 1. 開發環境需求
- **Node.js**：`>= 22.0.0`（必要，用於 `scripts/test-engines.mjs` 原生 TypeScript 剝離執行與 Tailwind v4 Oxide 編譯）。
- **套件安裝**：建議使用 `npm ci`（確保與 `package-lock.json` 鎖定版本一致）。
- **環境變數**：複製 `.env.example` 為 `.env.local` 進行本機選填功能測試（全站採 100% 確定性離線演算法，無需任何外部 API Key 即可完整運行所有十脈排盤與推演；完整檔案地圖與 AI 協作規範請參閱 [`docs/AI_DEVELOPER_GUIDE.md`](./docs/AI_DEVELOPER_GUIDE.md) 與 [`AGENTS.md`](./AGENTS.md)）。

## 2. 提交前必跑驗證閘門（Mandatory Gates）
先 `npm run rag -- "關鍵詞"` 檢索既有證據再動手。依批型選一閘門零錯誤通過：文件/文案 `npm run verify:fast`；引擎/資料 `npm run verify`；視覺/路由 `npm run gate`（verify+build+e2e）加陰陽截圖。完整盤點見 `docs/WORKFLOW_AUDIT_RAG.md`。全套指令：

```bash
npm run verify   # 1) kb:audit（離線典籍與敘事庫完整性稽核；即時數值見 kbManifest.generated.ts）
                 # 2) tarot:audit（塔羅 78 張是非時機庫與 132 題題庫稽核）
                 # 3) sync:audit（母子站 SSOT、78 張靜態牌典與核心文件防漂移稽核）
                 # 4) design:audit（CIS token 與版面 ratchet）
                 # 5) brand:check（品牌資產與 CIS 一致性）
                 # 6) test:engines（跨五套模組化回歸、分層邊界與黃金壓測守衛）
                 # 7) tsc --noEmit（嚴格型別檢查）
npm run build    # Next.js 正式環境編譯與路由打包驗證
npm run test:e2e # Playwright Desktop·Yang／Mobile·Yang 各 39 路由＋Desktop·Yin 抽樣 16 路由
```

## 3. Git 分支與 Commit 規範

**PR 先行（Lee 2026-12-28 定案）**：所有更新一律先開功能分支並開 Pull Request，不直接推送 `main`。開 PR 前查遠端 head 與開啟中的 PR、同 repo 工作串行避免互相覆蓋；PR 內容寫清改了什麼與驗證結果（本機 gate／CI／真機分別標明，未驗不宣稱）；合併後才算上線。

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

## 4. 核心工程與設計準則
1. **引擎確定性與純粹性**：
   - `src/lib/engines/` 內所有排盤引擎必須為純確定性計算，不可呼叫外部網路或產生不可重現漂移。
   - 新增或修改規則時，請在 `scripts/tests/01–05` 對應測試套件補上回歸斷言（由 `scripts/test-engines.mjs` 統一調度）。
2. **典籍資料庫治理**：
   - 切勿手動編輯 `*.generated.ts`（由 `npm run kb:sync` 自動生成；新增開源專案請加入 `scripts/sync-knowledge-db.mjs` 的 `CURATED_REPOS`）。
   - 輸出文案應避免出現雙句號（`。。`）或跨盤一致的空殼樣板語句（由 `test:engines` 檢核）。
3. **前端效能邊界**：
   - 避免在 `"use client"` 元件新增大型典籍資料庫的靜態匯入，優先改由 `/api/analyze` 或 `/api/kb` 伺服器端提供。
   - 次級 Tab、互動工坊與大型 Modal 建議使用 `next/dynamic(..., { ssr: false })` 懶載入。
   - 動畫元件一律從 `framer-motion` 匯入輕量 `m`（禁止直接匯入 `motion`），以配合 `AppMotionProvider` 的非同步 `LazyMotion (domMax, strict)` 代碼分割。
4. **雙主題與無障礙（A11y）**：
   - 優先使用 `src/app/globals.css` 定義的語意 CSS 變數（`--bg-card`, `--text-main`, `--accent-gold`, `--accent-cinnabar` 等），確保日間「宣紙墨韻」與夜間「墨玉金箋（`.theme-ink`）」雙主題皆具清晰對比度。
   - 互動元件須保留鍵盤 `:focus-visible` 樣式，動態效果須尊重 `prefers-reduced-motion`。
5. **本機優先隱私原則**：
   - 不可將使用者姓名、生辰或占卜紀錄寫入伺服器端日誌或未授權外部服務。

## 5. 更新日誌維護
任何面向使用者的功能新增、UI/UX 調整、API 變更或重要修復，請同步於 `CHANGELOG.md` 的 `[Unreleased]` 區段補充條目。
