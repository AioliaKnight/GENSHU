# GENSHU · 玄樞 — 專案文件總索引（Documentation Hub）

> 本頁為全倉文件導覽中樞，明確劃分每份文件的**維護模式**、**閱讀對象**與**唯一權威來源（SSOT）**，讓 AI 代理與工程師能以最小 Token 成本精準掌握全專案。歷史版本細節歸檔於 [`CHANGELOG.md`](../CHANGELOG.md) 與 [`docs/archive/CHANGELOG_ARCHIVE.md`](./archive/CHANGELOG_ARCHIVE.md)。任務分流見 [`docs/AGENT_ROUTING.md`](./AGENT_ROUTING.md)。

## 維護模式圖例（Lifecycle Tags）

- **`[AUTO]`**：全自動生成或含 `<!-- AUTO-SYNC:* -->` 受控區塊，由 `npm run release` / `npm run docs:sync` 自動同步，禁止手改數據。
- **`[LIVING]`**：活體工程契約或架構圖譜，僅在架構、規則或模組拓撲變更時更新。
- **`[STABLE]`**：理論、品牌識別或法務合規基準文件，不隨小版號變動（部分受測試守衛檢核專有名詞）。
- **`[ARCHIVE]`**：歷史封存紀錄，僅供回溯查詢，AI 日常開發無須載入。
- **`[非工程必讀]`**：商業、募資或短影音材料，工程與缺陷修復不必載入。

---

## 1. 單一事實來源（Single Source of Truth）

| 資訊類型 | 唯一權威來源 | 說明 |
| :--- | :--- | :--- |
| **全站唯一版號與發版同步** | [`package.json`](../package.json) · [`scripts/release-bump.mjs`](../scripts/release-bump.mjs) (`npm run release`) | `package.json` 的 `version` 為全站與 `/api/health` 唯一版號；`npm run release` 一次遞增版號、更新日期、同步 `PROJECT_STATE.generated.md` 與 4 支 `AUTO-SYNC` 核心文件並執行 `sync:audit` |
| **AI 全域即時狀態快照（L0）** | [`docs/PROJECT_STATE.generated.md`](./PROJECT_STATE.generated.md) (`npm run docs:sync`) | 即時掃描版本、DB、引擎、API、路由、靈獸與塔羅模組樹自動產出，禁止手改；`sync:audit` 強制比對零落差 |
| **機器可讀程式地圖（L0）** | [`docs/CODEBASE_MAP.generated.md`](./CODEBASE_MAP.generated.md) (`npm run map:sync`) | 依分層列出模組行數、匯入者、路由／面板、測試套件，並標記 15 支相容 shim 與非資料層 `>1500L` 檔；禁止手改 |
| **典籍模組數、總容量與條目稽核** | [`src/lib/data/kbManifest.generated.ts`](../src/lib/data/kbManifest.generated.ts) · [`src/lib/data/githubResearchCatalog.generated.ts`](../src/lib/data/githubResearchCatalog.generated.ts) | 由 `npm run kb:audit` / `node scripts/sync-knowledge-db.mjs --manifest-only` 自動稽核與生成，禁止手改 |
| **正式網域、母子站路由與 SEO／GEO 註冊表** | [`src/lib/seoRoutes.ts`](../src/lib/seoRoutes.ts) · [`src/app/sitemap.ts`](../src/app/sitemap.ts) · [`src/app/robots.ts`](../src/app/robots.ts) · [`src/app/llms.txt/route.ts`](../src/app/llms.txt/route.ts) · [`src/app/llms-full.txt/route.ts`](../src/app/llms-full.txt/route.ts) | 唯一主網域 `https://www.genshu.app/`；`SITE_RELEASE_LASTMOD`、`STUDIO_ROUTES`、`STANDALONE_CHILD_APPS` 與 78 張靜態塔羅牌典頁統一由此同步 |
| **母子站架構與文件防漂移守衛** | [`scripts/audit-architecture-sync.mjs`](../scripts/audit-architecture-sync.mjs) (`npm run sync:audit`) | 併入 `npm run verify`，自動檢核 SSOT 串接、78/78 塔羅實踐庫、36/36 旬度庫、零 Emoji、零開源來源外洩、L0 快照、程式地圖與 4 支 `AUTO-SYNC` 核心文件同步 |
| **回歸測試與架構守衛** | `npm run verify`（[`scripts/test-engines.mjs`](../scripts/test-engines.mjs)） | 串聯 `kb:audit` → `tarot:audit` → `sync:audit` → `design:audit` → `brand:check` → 5 套領域化測試（`scripts/tests/01–05`，37 項核心測試）→ TypeScript 嚴格檢查 |
| **實機瀏覽器與雙主題渲染驗證** | `npm run test:e2e`（[`scripts/smoke-e2e.mjs`](../scripts/smoke-e2e.mjs)） | Playwright 實測 20 個 `/[module]` 工具 ＋ `/`・`/home`・`/brand` ＋ `/privacy`・`/terms`・`/support` × Desktop/Mobile × Yang/Yin |
| **品牌色彩、三大基底 LOGO、語氣與商品權益** | [`src/lib/palette.ts`](../src/lib/palette.ts) · [`src/components/common/BrandEmblem.tsx`](../src/components/common/BrandEmblem.tsx) · [`src/lib/brand.ts`](../src/lib/brand.ts) · [`docs/BRAND_VOICE_AND_TONE.md`](./BRAND_VOICE_AND_TONE.md) · [`src/lib/entitlements.ts`](../src/lib/entitlements.ts) | CIS v7.5 青瓷底 × 白底 × 黑底三大官方基底 LOGO、全站語氣規範與 Free／Pro／Master 分級權益 |
| **雙平台法務與合規內容** | [`src/lib/legal.ts`](../src/lib/legal.ts) · [`docs/APP_STORE_COMPLIANCE.md`](./APP_STORE_COMPLIANCE.md) | `/privacy`、`/terms`、`/support` 公開頁、Apple 5.1.1(v) 自助刪除帳號與社群廣告安全詞庫 |
| **獨立塔羅子站核心與心理測量稽核** | [`src/features/tarot/core/index.ts`](../src/features/tarot/core/index.ts) · [`scripts/audit-tarot-quiz.mjs`](../scripts/audit-tarot-quiz.mjs) (`npm run tarot:audit`) | 78 張 1909 偉特牌組、78/78 是非時機與實踐陰影庫、36 黃金黎明旬度與 132 題原創題庫 |
| **離線 PWA 與 Supabase Single GENSHU ID** | [`public/sw.js`](../public/sw.js) · [`src/lib/supabase/vaultSync.ts`](../src/lib/supabase/vaultSync.ts) · [`src/proxy.ts`](../src/proxy.ts) · `supabase/migrations/` | Service Worker 快取版號（`CACHE_VERSION`）、`@supabase/ssr` Session 刷新與 PostgreSQL RLS 雲端金庫 |
| **0–100 指數分數帶** | [`src/lib/scoreBands.ts`](../src/lib/scoreBands.ts) · [`docs/SCORE_THRESHOLDS.md`](./SCORE_THRESHOLDS.md) | 全站定性五分帶 `80 / 68 / 55 / 45`；其餘硬編碼門檻見登錄簿，並標示刻意保留或待對齊 |

---

## 2. 五層文件分類架構（L0–L4）與全倉地圖

> **AI 三段式載入協定**：開工先讀 **L0**（`docs/PROJECT_STATE.generated.md`、`docs/CODEBASE_MAP.generated.md`）拿 100% 即時事實 → 再讀 **L1**（`AGENTS.md`、`docs/AGENT_ROUTING.md`；Muse／Codex／一般代理直接讀 `AGENTS.md`，Gemini 由 `GEMINI.md` 轉入，Cursor 由 `.cursor/rules/genshu-core.mdc` 轉入）確認紅線與變更路由 → 最後依 `.agent/CATALOG.md` 僅載入該任務對應的單一 **L2／L3／L4** 規格與 Skill。

### A. AI 代理與工程師必讀（L0–L2 Engineering & AI Onboarding）

| 文件 | 模式 | 職責與何時閱讀 |
| :--- | :---: | :--- |
| [`docs/PROJECT_STATE.generated.md`](./PROJECT_STATE.generated.md) | `[AUTO]` | **L0 全域即時快照**：版本、DB、引擎、API、路由、靈獸與塔羅模組樹唯一即時清單 |
| [`docs/CODEBASE_MAP.generated.md`](./CODEBASE_MAP.generated.md) | `[AUTO]` | **L0 程式地圖**：分層模組、行數、匯入者、shim 與 `>1500L` 警示、npm scripts 矩陣 |
| [`AGENTS.md`](../AGENTS.md) | `[LIVING]` | **L1 AI 代理最高契約（廠商中立）**：Muse／Codex／一般代理的統一入口；不可違反的工程不變量、Always/Ask First/Never 邊界與閘門選擇 |
| [`GEMINI.md`](../GEMINI.md) | `[LIVING]` | **L1 Gemini 入口**：只指向 `AGENTS.md`、L0 快照、任務路由、程式地圖與子目錄契約，不另寫一套規則 |
| [`.cursor/rules/genshu-core.mdc`](../.cursor/rules/genshu-core.mdc) | `[LIVING]` | **L1 Cursor／Grok Build 常駐規則**：`alwaysApply` 指標，載入根契約、任務路由與子目錄 `AGENTS.md` |
| [`docs/AGENT_ROUTING.md`](./AGENT_ROUTING.md) | `[LIVING]` | **L1 任務對檔案路由**：12 類任務的必讀文件、修改路徑、Ask-First、Gate 與 Skill 套件 |
| [`src/lib/data/AGENTS.md`](../src/lib/data/AGENTS.md) · [`src/lib/utils/AGENTS.md`](../src/lib/utils/AGENTS.md) · [`src/lib/engines/AGENTS.md`](../src/lib/engines/AGENTS.md) · [`src/lib/renderers/AGENTS.md`](../src/lib/renderers/AGENTS.md) · [`src/components/AGENTS.md`](../src/components/AGENTS.md) · [`src/app/api/AGENTS.md`](../src/app/api/AGENTS.md) · [`src/features/tarot/AGENTS.md`](../src/features/tarot/AGENTS.md) | `[LIVING]` | **L1 子目錄契約**：詞庫開放擴充（基線 `>= 108`）、共用工具、引擎確定性、渲染器、UI 工效、API／MCP 事實層、塔羅離線子站 |
| [`.agent/CATALOG.md`](../.agent/CATALOG.md) · [`.agent/workflows/`](../.agent/workflows/) | `[LIVING]` | **L1 代理技能中樞**：15 套 Skill 角色套件包、常駐規則 `genshu-core.md` 與 4 條工作流 |
| [`docs/DEVIATIONS.md`](./DEVIATIONS.md) | `[LIVING]` | **L1 刻意架構決策登錄簿**：記錄程式碼與歷史文件間的刻意取捨，防止 AI 誤改既有決策 |
| [`docs/WORKFLOW_AUDIT_RAG.md`](./WORKFLOW_AUDIT_RAG.md) | `[LIVING]` | **L1 工作流減法與 RAG**：先檢索再動手、依批型只跑一個閘門 |
| [`docs/AI_DEVELOPER_GUIDE.md`](./AI_DEVELOPER_GUIDE.md) | `[AUTO]`+`[LIVING]` | **L2 開發劇本與頁面擁有權**：20 頁「UI ↔ Engine ↔ DB」矩陣、領域陷阱、§6 任務劇本與 SEO SSOT；架構 DAG 改指向 `ARCHITECTURE.md` |
| [`docs/SCORE_THRESHOLDS.md`](./SCORE_THRESHOLDS.md) | `[LIVING]` | **L2 分數門檻登錄簿**：`scoreBands.ts` 與各引擎／元件硬編碼門檻（含檔名行號） |
| [`docs/TAROT_APP_ARCHITECTURE.md`](./TAROT_APP_ARCHITECTURE.md) | `[LIVING]` | **L2 獨立塔羅 APP 架構**：`src/features/tarot/` 五層解耦、78 張無框牌面、配樂、學院與雙商店合規 |
| [`docs/TAROT_PRINT_SPEC.md`](./TAROT_PRINT_SPEC.md) | `[STABLE]` | **L2 塔羅印刷規格**：成品尺寸、出血、安全邊界與印前母版管線 |
| [`docs/ALGORITHM_SPEC_ATLAS.md`](./ALGORITHM_SPEC_ATLAS.md) | `[LIVING]` | **L2 確定性演算法圖譜**：端對端運算管線、東西十脈＋活盤公式、紫微多年熱力圖與硬性數學／古法不變量 |
| [`docs/NARRATIVE_AND_CONFLICT_ARCHITECTURE.md`](./NARRATIVE_AND_CONFLICT_ARCHITECTURE.md) | `[LIVING]` | **L2 敘事整理與衝突仲裁規格**：確定性四幕敘事、派系衝突裁決與三層時間縱深模型 |
| [`docs/MASCOT_COMPANION_AND_RITUAL_SYSTEM.md`](./MASCOT_COMPANION_AND_RITUAL_SYSTEM.md) | `[LIVING]` | **L2 書房三靈獸陪伴與打卡規格**：三靈獸角色聖經、零跨物種錯亂表與成就 Schema |
| [`docs/CONTENT_AND_COPY_ARCHITECTURE.md`](./CONTENT_AND_COPY_ARCHITECTURE.md) | `[LIVING]` | **L2 內容與文案架構**：古典散文組裝、盤指紋多樣性、去重、語氣禁忌與編輯守衛 |
| [`docs/SCORING_AND_CROSS_VERIFICATION.md`](./SCORING_AND_CROSS_VERIFICATION.md) | `[LIVING]` | **L2 評分與交叉驗證**：三引擎職責、十脈權重、極性與分數帶對齊 |
| [`docs/API_AND_MCP_CONTRACT.md`](./API_AND_MCP_CONTRACT.md) | `[LIVING]` | **L2 API／MCP 契約**：21 路由、十一工具、發現文件與錯誤／限流約定 |
| [`docs/LEXICON_TAXONOMY_108.md`](./LEXICON_TAXONOMY_108.md) | `[LIVING]` | **L2 詞庫分類**：依傳統分域總覽、稽核指令與開放擴充規則（自 108 座基準解除上限） |
| [`docs/FRONTEND_ROUTES_AND_PERSISTENCE.md`](./FRONTEND_ROUTES_AND_PERSISTENCE.md) | `[LIVING]` | **L2 前台路由與持久化**：三層 IA、20 個工具、IndexedDB／localStorage／雲端邊界 |
| [`docs/TESTING_AND_BENCHMARKS.md`](./TESTING_AND_BENCHMARKS.md) | `[LIVING]` | **L2 測試與基準**：五套 37 項、黃金案例、E2E 矩陣與閘門選擇 |
| [`docs/DATABASE_ROADMAP.md`](./DATABASE_ROADMAP.md) | `[LIVING]` | **L2 詞庫擴充與敘事優化路線**：解除 108 座上限後之專庫建設與敘事升級 |
| [`docs/SEO_CRAWLER_POLICY_AND_SUBMISSION.md`](./SEO_CRAWLER_POLICY_AND_SUBMISSION.md) | `[LIVING]` | **L2 爬蟲政策**：要引用、不要訓練，以及搜尋引擎提交清單 |
| [`ARCHITECTURE.md`](../ARCHITECTURE.md) | `[LIVING]` | **L2 系統架構與 Layer DAG**：高階架構圖、單向分層、API 契約總覽與多殼演進；即時規模改指向 L0 快照與程式地圖 |
| [`CONTRIBUTING.md`](../CONTRIBUTING.md) | `[LIVING]` | **L1 協作與提交流程規範**：環境需求、必跑閘門、Conventional Commits 與雙主題規範 |
| [`CHANGELOG.md`](../CHANGELOG.md) | `[LIVING]` | **近期版本變更日誌**：保留近期發版紀錄；早期完整歷史歸檔於 [`docs/archive/CHANGELOG_ARCHIVE.md`](./archive/CHANGELOG_ARCHIVE.md)（`[ARCHIVE]`） |

### B. 計算玄學與數學理論規格（L3 Stable R&D Specs）

| 文件 | 模式 | 職責與何時閱讀 |
| :--- | :---: | :--- |
| [`docs/LIVING_CHART_THEORY_AND_ARCHITECTURE.md`](./LIVING_CHART_THEORY_AND_ARCHITECTURE.md) | `[STABLE]` | **活盤實驗室核心理論總覽**：靜態本命盤升級動態節律模型之產品邏輯與資料流摘要 |
| [`docs/COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md`](./COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md) | `[STABLE]` | **計算命理 × 現代心理學架構規格（受測試守衛）**：貝氏活盤、IRT/CAT、Cosinor、SCM、NS-CM 與 Zero-Emoji |
| [`docs/MODERN_METAPHYSICS_MATHEMATICAL_THEORY.md`](./MODERN_METAPHYSICS_MATHEMATICAL_THEORY.md) | `[STABLE]` | **高維進化數學理論與演算法推導**：五行微分方程、十神耦合張力、Kuramoto 相位觸發與實作對應 |

### C. 品牌識別、語氣、合規與商業落地（L4 Brand, Business & Scale）

| 文件 | 模式 | 職責與何時閱讀 |
| :--- | :---: | :--- |
| [`BRAND_CIS.md`](../BRAND_CIS.md) | `[STABLE]` | **CIS v7.5 品牌識別指南（受測試守衛）**：青瓷底 × 白底 × 黑底三大基底 LOGO、MI/BI/VI/EI 與宋五窯色系 |
| [`docs/BRAND_VOICE_AND_TONE.md`](./BRAND_VOICE_AND_TONE.md) | `[STABLE]` | **雙軌品牌語氣與文案規範**：主站五維原生語氣、書房三靈獸互動邊界與自然中文編輯準則 |
| [`docs/BRAND_STORY.md`](./BRAND_STORY.md) | `[STABLE]` | **品牌故事與介紹文案單一來源**：長版故事、短版與一句話定位、英文版、品牌頁八章骨架、社群簡介與使用守則 |
| [`docs/BRAND_ASSET_INDEX.md`](./BRAND_ASSET_INDEX.md) | `[LIVING]` | **品牌資產精簡索引**：Logo、數位、社群與印刷套件位置 |
| [`docs/HERO_ASSET_MANIFEST.md`](./HERO_ASSET_MANIFEST.md) | `[LIVING]` | **首頁 Hero 視覺資產清單**：`public/hero/` 全部 54 件 4:5 SVG 語意分類、節氣／節慶歸屬與陰陽選圖對照 |
| [`docs/APP_STORE_COMPLIANCE.md`](./APP_STORE_COMPLIANCE.md) | `[STABLE]` | **雙平台 App 上線合規規範書**：`/privacy`・`/terms`・`/support`、隱私標籤、Apple 5.1.1(v) 與廣告安全詞庫 |
| [`docs/LIVING_CHART_FREE_PRO_SPLIT.md`](./LIVING_CHART_FREE_PRO_SPLIT.md) | `[LIVING]` | **活盤免費／Pro 切分**：打卡與記分免費，深度解讀待金流上線後啟用 |
| [`docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md`](./PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md) | `[AUTO]`+`[STABLE]` | **全平台帳號、金流與台灣營運規劃**：頂部系統基準自動同步；涵蓋 Supabase、金流與營運落地 |
| [`docs/BUSINESS_BLUEPRINT.md`](./BUSINESS_BLUEPRINT.md) | `[AUTO]`+`[STABLE]` `[非工程必讀]` | **完整商業藍圖與募資計畫書**：市場、競品、定價與路線圖；工程修復不必載入 |
| [`docs/AI_SHORT_VIDEO_BLUEPRINT.md`](./AI_SHORT_VIDEO_BLUEPRINT.md) | `[STABLE]` `[非工程必讀]` | **AI 短影音結合命理應用藍圖**：內容支柱與生產管線；工程修復不必載入 |
| [`docs/PITCH_DECK_SCRIPT.md`](./PITCH_DECK_SCRIPT.md) | `[STABLE]` `[非工程必讀]` | **12 頁投資人募資簡報講稿**：搭配 [`public/pitch/index.html`](../public/pitch/index.html)；工程修復不必載入 |
| [`README.md`](../README.md) | `[AUTO]`+`[LIVING]` | **專案對外首頁總覽**：版本與即時規模自動同步；涵蓋產品導覽、技術棧、本機安裝與 Vercel 部署 |

### D. 歷史封存（Archive）

| 文件 | 模式 | 職責與何時閱讀 |
| :--- | :---: | :--- |
| [`docs/archive/CHANGELOG_ARCHIVE.md`](./archive/CHANGELOG_ARCHIVE.md) | `[ARCHIVE]` | 早期完整發版歷史 |
| [`docs/archive/BRAND_UIUX_COMPARISON_8cdedec.md`](./archive/BRAND_UIUX_COMPARISON_8cdedec.md) | `[ARCHIVE]` | 歷史 UIUX 對照（`8cdedec` 基準）；日常開發不必載入 |

---

## 3. npm scripts 參考矩陣

| 指令 | 用途 | 需要 token／env？ | 所屬閘門 |
| :--- | :--- | :--- | :--- |
| `npm run rag -- "<關鍵詞>"` | BM25 檢索 docs／證據，回傳 file:line | 否 | 開工前置 |
| `npm run docs:sync` | 重產 `PROJECT_STATE.generated.md` 並刷新 AUTO-SYNC 區塊 | 否 | 文件同步 |
| `npm run docs:check` | 檢查 L0 快照與 AUTO-SYNC 是否零漂移 | 否 | `docs:check`／`sync:audit` |
| `npm run map:sync` | 重產 `CODEBASE_MAP.generated.md` | 否 | 地圖同步 |
| `npm run map:check` | 檢查程式地圖是否零漂移 | 否 | `sync:audit` |
| `npm run kb:audit` | 離線稽核典籍模組與條目 | 否 | `verify`／`verify:fast` |
| `npm run kb:sync` | 線上同步 GitHub 研究目錄與 manifest | 是（`GITHUB_TOKEN` 或 `gh auth`） | 詞庫維運 |
| `npm run tarot:audit` | 塔羅 78 實踐庫、36 旬度、132 題稽核 | 否 | `verify`／`verify:fast` |
| `npm run sync:audit` | 母子站 SSOT、文件連結、程式地圖、Skill 對帳 | 否 | `verify`／`verify:fast` |
| `npm run design:audit` | 設計 token 漂移稽核 | 否 | `verify`／`verify:fast` |
| `npm run test:engines` | 5 套引擎／架構／黃金壓測 | 否 | `verify` |
| `npm run typecheck` | `tsc --noEmit` | 否 | `verify`／`verify:fast` |
| `npm run verify:fast` | 文件／文案批：audits + typecheck | 否 | 文件批閘門 |
| `npm run verify` | 引擎／資料批完整驗證 | 否 | 引擎批閘門 |
| `npm run build` | Next.js 正式建置與靜態路由 | 否 | `gate` |
| `npm run test:e2e` | Playwright 全路由雙裝置雙主題 | 否（需已 build） | `gate` |
| `npm run gate` | `verify` + `build` + `test:e2e` | 否 | 視覺／路由批 |
| `npm run release` | 遞增版號並 `docs:sync`（不在此重跑 audits） | 否 | 發版 |
| `npm run brand:generate` / `brand:check` / `brand:png` | 品牌 SVG／PNG 產生與檢查 | 否 | 品牌資產 |
| `npm run lint` | Next.js lint | 否 | 可選 |
| `npm run dev` / `start` | 本機開發與正式啟動 | 否 | 本機 |

---

## 4. 文件維護守則（Zero Doc-Drift Policy）

1. **禁止手寫動態數字**：所有現況版號、DB 數量與路由數一律走 `package.json` + `npm run release`（自動同步 `PROJECT_STATE.generated.md` 與 4 支 `AUTO-SYNC` 核心文件），並由 `scripts/tests/04-editorial-guards.mjs` 與 `npm run sync:audit` 強制把關。程式地圖走 `npm run map:sync`。
2. **歷史紀錄分層存放**：近期發版紀錄寫入 `CHANGELOG.md`，早期歷史集中於 `docs/archive/CHANGELOG_ARCHIVE.md`，避免 AI 代理被數千行舊日誌淹沒上下文。
3. **修改受守衛文件前先跑驗證**：`BRAND_CIS.md` 與 `docs/COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md` 受自動化測試檢核關鍵專有名詞，任何修改後必須通過 `npm run verify`。
4. **AUTO-SYNC 只許腳本刷新**：手改僅限區塊外散文；產生檔一律重跑對應 sync 指令。
