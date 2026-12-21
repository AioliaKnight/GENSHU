# GENSHU · 玄樞 — 專案文件總索引（Documentation Hub）

> 本頁為全倉文件導覽中樞，明確劃分每份文件的**閱讀對象**、**單一職責**與**權威數據來源**，避免 AI 代理或工程師在不同文件間產生認知歧義。版本演進細節統一歸檔於 [`CHANGELOG.md`](../CHANGELOG.md)，不在此處重複堆疊。

---

## 1. 單一事實來源（Single Source of Truth）

| 資訊類型 | 唯一權威來源 | 說明 |
| :--- | :--- | :--- |
| **AI 全域即時狀態快照（L0）** | [`docs/PROJECT_STATE.generated.md`](./PROJECT_STATE.generated.md) (`npm run docs:sync`) | 由 `scripts/sync-docs.mjs` 即時掃描版本、DB、API、路由、靈獸與塔羅模組樹自動產出，禁止手改；`sync:audit` 強制比對零落差 |
| **典籍模組數、總容量與條目稽核** | [`src/lib/data/kbManifest.generated.ts`](../src/lib/data/kbManifest.generated.ts)<br>[`src/lib/data/githubResearchCatalog.generated.ts`](../src/lib/data/githubResearchCatalog.generated.ts) | 由 `npm run kb:sync`、`node scripts/sync-knowledge-db.mjs --manifest-only` 與 `npm run kb:audit` 自動生成與稽核，禁止手改 |
| **正式網域、母子站路由與 SEO／GEO 註冊表** | [`src/lib/seoRoutes.ts`](../src/lib/seoRoutes.ts) · [`src/app/sitemap.ts`](../src/app/sitemap.ts) · [`src/app/robots.ts`](../src/app/robots.ts) · [`src/app/llms.txt/route.ts`](../src/app/llms.txt/route.ts) · [`src/app/llms-full.txt/route.ts`](../src/app/llms-full.txt/route.ts) | 唯一主網域 `https://www.genshu.app/`；`SITE_RELEASE_LASTMOD`、`STUDIO_ROUTES`（20 專館）、`STANDALONE_CHILD_APPS`（`/tarot-app`）與 78 張靜態塔羅牌典頁（`/tarot-app/cards/[cardId]`）統一由此同步 |
| **母子站架構與文件防漂移守衛** | [`scripts/audit-architecture-sync.mjs`](../scripts/audit-architecture-sync.mjs) (`npm run sync:audit`) | 已併入 `npm run verify`，自動檢核 SSOT 串接、78/78 塔羅實踐庫、36/36 旬度庫、零 Emoji、零開源來源外洩與核心文件口徑同步 |
| **回歸測試與架構守衛總數** | `npm run verify`（[`scripts/test-engines.mjs`](../scripts/test-engines.mjs)） | 串聯 `kb:audit` → `tarot:audit` → `sync:audit` → 5 套確定性與架構守衛測試（`scripts/tests/01–05`）→ TypeScript 嚴格檢查 |
| **實機瀏覽器與雙主題渲染驗證** | `npm run test:e2e`（[`scripts/smoke-e2e.mjs`](../scripts/smoke-e2e.mjs)） | Playwright 實測 20 個 `/[module]` 專館 ＋ `/`・`/home`・`/brand` 三層入口 ＋ `/privacy`・`/terms`・`/support` 雙平台合規頁 × Desktop/Mobile × Yang/Yin |
| **品牌色彩、三大基底 LOGO、語氣與商品權益** | [`src/lib/palette.ts`](../src/lib/palette.ts) · [`src/components/common/BrandEmblem.tsx`](../src/components/common/BrandEmblem.tsx) · [`src/lib/brand.ts`](../src/lib/brand.ts) · [`docs/BRAND_VOICE_AND_TONE.md`](./BRAND_VOICE_AND_TONE.md) · [`src/lib/entitlements.ts`](../src/lib/entitlements.ts) | CIS v7.5 青瓷底 × 白底 × 黑底純淨三大官方基底 LOGO（`TRI_GROUND_VI_SPECS`）、全站語氣規範與 Free／Pro／Master 分級權益 |
| **雙平台法務與合規內容** | [`src/lib/legal.ts`](../src/lib/legal.ts) · [`docs/APP_STORE_COMPLIANCE.md`](./APP_STORE_COMPLIANCE.md) | `/privacy`、`/terms`、`/support` 公開頁、Apple 5.1.1(v) 自助刪除帳號與社群廣告安全詞庫 |
| **獨立塔羅子站核心與心理測量稽核** | [`src/features/tarot/core/index.ts`](../src/features/tarot/core/index.ts) · [`scripts/audit-tarot-quiz.mjs`](../scripts/audit-tarot-quiz.mjs) (`npm run tarot:audit`) | 78 張 1909 偉特牌組、78/78 是非時機與實踐陰影庫、36 黃金黎明旬度（Book T）與 132 題 11 模式原創題庫 |
| **書房三靈獸陪伴與定心成就** | [`src/lib/mascot/genshuTrioProfile.ts`](../src/lib/mascot/genshuTrioProfile.ts) · [`src/lib/mascot/mascotCompanionBank.ts`](../src/lib/mascot/mascotCompanionBank.ts) · [`src/lib/mascot/companionAchievements.ts`](../src/lib/mascot/companionAchievements.ts) | 三靈獸動作圖檔、18 組宋窯器物 SVG、五階默契與定心打卡 20 項成就唯一實作 |
| **離線 PWA 與 Service Worker 升級機制** | [`public/sw.js`](../public/sw.js) · [`src/components/layout/PwaInstallBanner.tsx`](../src/components/layout/PwaInstallBanner.tsx) · [`src/components/layout/PwaServiceWorkerRegistrar.tsx`](../src/components/layout/PwaServiceWorkerRegistrar.tsx) | 離線快取策略（版本號以 `public/sw.js` `CACHE_VERSION` 為準）、`SKIP_WAITING` 即時接管與休眠重載保底 |
| **Supabase Single GENSHU ID 與 RLS 雲端金庫** | [`src/lib/supabase/config.ts`](../src/lib/supabase/config.ts) · [`src/lib/supabase/vaultSync.ts`](../src/lib/supabase/vaultSync.ts) · [`src/proxy.ts`](../src/proxy.ts) · [`src/app/auth/callback/route.ts`](../src/app/auth/callback/route.ts) · [`src/app/api/account/delete/route.ts`](../src/app/api/account/delete/route.ts) · `supabase/migrations/` | `@supabase/ssr` Session 刷新、OAuth `genshu_auth_return_to` 原路返回、PostgreSQL RLS 雲端金庫同步與永久刪除帳號 |

---

## 2. 五層文件分類架構（L0–L4）與全倉文件地圖

> **AI 三段式載入協定**：開工先讀 **L0**（`docs/PROJECT_STATE.generated.md`）拿 100% 即時事實 → 再讀 **L1**（`AGENTS.md`）確認紅線與變更路由 → 最後依 `.agent/CATALOG.md` 僅載入該任務對應的單一 **L2／L3／L4** 規格與 Skill。

### A. AI 代理與工程師必讀（Engineering & AI Onboarding）

| 文件 | 職責與何時閱讀 |
| :--- | :--- |
| [`.agent/CATALOG.md`](../.agent/CATALOG.md) · [`.agent/workflows/`](../.agent/workflows/) | **Google Antigravity 代理中樞**：15 套 Skill 角色套件包（`skills/*/SKILL.md`）、`.agent/rules/genshu-core.md` 常駐規則與 4 條可執行工作流 |
| [`AGENTS.md`](../AGENTS.md) | **AI 代理最高契約**：不可違反的工程不變量、Always/Ask First/Never 三段邊界、巢狀子目錄契約與變更路由對照表 |
| [`docs/DEVIATIONS.md`](./DEVIATIONS.md) | **刻意架構決策與差異登錄簿**：記錄現行程式碼與歷史設計文件間的刻意分歧，防止 AI 誤改既有產品決策 |
| [`docs/AI_DEVELOPER_GUIDE.md`](./AI_DEVELOPER_GUIDE.md) | **完整程式碼圖譜與操作手冊**：5 層單向依賴、6 層 20 頁「UI ↔ Engine ↔ DB」對照矩陣、18 支 API 契約、Playbooks 與第 9 節母子站 SSOT 同步契約 |
| [`docs/TAROT_APP_ARCHITECTURE.md`](./TAROT_APP_ARCHITECTURE.md) | **GENSHU \| TAROT 獨立塔羅 APP 與 Capacitor 原生打包架構**：`src/features/tarot/` 五層解耦、78 張無框重繪牌面、3 軌 AI 無縫療癒配樂、132 題 11 模式學院、78 張靜態牌典 SEO 頁與雙商店合規規範 |
| [`docs/ALGORITHM_SPEC_ATLAS.md`](./ALGORITHM_SPEC_ATLAS.md) | **確定性演算法與公式規格圖譜**：端對端運算管線、東西十脈＋活盤核心公式、硬性數學／古法不變量，以及每項演算法對應的回歸測試編號 |
| [`docs/NARRATIVE_AND_CONFLICT_ARCHITECTURE.md`](./NARRATIVE_AND_CONFLICT_ARCHITECTURE.md) | **敘事策展 × 跨派系衝突仲裁 × 三層時間縱深規格**：確定性四幕敘事、14 組具名派系衝突裁決協議與本命／大運／流年三層模型 |
| [`docs/MASCOT_COMPANION_AND_RITUAL_SYSTEM.md`](./MASCOT_COMPANION_AND_RITUAL_SYSTEM.md) | **書房三靈獸陪伴與定心打卡成就規格書**：三靈獸角色聖經、零跨物種錯亂鎖定表、動作圖與器物 SVG、五階默契解鎖與 20 項本機成就 Schema |
| [`ARCHITECTURE.md`](../ARCHITECTURE.md) | **系統與商業生態架構白皮書**：Mermaid 高階架構圖（含母子站雙殼）、目錄清單、技術棧效能邊界與 CI/CD 閘門 |
| [`CONTRIBUTING.md`](../CONTRIBUTING.md) | **協作與提交流程規範**：環境需求、必跑閘門、Conventional Commits、前端效能與雙主題規範 |
| [`CHANGELOG.md`](../CHANGELOG.md) | **版本變更歷史**：按版本遞減記錄各階段重大功能、演算法升級與修復 |

### B. 計算玄學與數學理論規格（Computational Metaphysics R&D）

| 文件 | 職責與何時閱讀 |
| :--- | :--- |
| [`docs/LIVING_CHART_THEORY_AND_ARCHITECTURE.md`](./LIVING_CHART_THEORY_AND_ARCHITECTURE.md) | **活盤實驗室核心理論與架構總覽**：靜態本命盤升級動態節律模型之產品邏輯與資料流摘要 |
| [`docs/COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md`](./COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md) | **計算命理 × 現代心理學系統架構規格（Living-Chart / NS-CM）**：貝氏活盤、IRT/CAT、Cosinor 節律、SCM 因果反駁、NS-CM v5–v10 與 Zero-Emoji 規範 |
| [`docs/MODERN_METAPHYSICS_MATHEMATICAL_THEORY.md`](./MODERN_METAPHYSICS_MATHEMATICAL_THEORY.md) | **高維進化數學理論與演算法推導（v2.2）**：五行氣機微分方程、十神耦合張力、Kuramoto 相位觸發、超圖平衡、CRPS+KOH 與專案實作對應總表 |

### C. 品牌識別、語氣、合規與商業落地（Brand, Business & Scale）

| 文件 | 職責與何時閱讀 |
| :--- | :--- |
| [`BRAND_CIS.md`](../BRAND_CIS.md) | **CIS v7.5 品牌識別指南與設計系統**：青瓷底 × 白底 × 黑底三大官方基底 LOGO 與 9 件 SVG 規範、MI/BI/VI/EI、宋五窯五行色與書腰聯名規範 |
| [`docs/BRAND_VOICE_AND_TONE.md`](./BRAND_VOICE_AND_TONE.md) | **雙軌品牌語氣與文案規範**：主站五維原生語氣、書房三靈獸互動語氣邊界、禁語清單與自然中文編輯準則 |
| [`docs/APP_STORE_COMPLIANCE.md`](./APP_STORE_COMPLIANCE.md) | **雙平台 App 上線合規規範書（Apple App Store × Google Play）**：`/privacy`、`/terms`、`/support` 網址總表、隱私標籤、5.1.1(v) 檢查清單與廣告安全詞庫 |
| [`docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md`](./PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md) | **全平台帳號、金流、雙系統 App 與台灣營運落地規劃**：Supabase Auth Schema/RLS、藍新/綠界/Paddle/RevenueCat 匯流與台灣稅務主體評估 |
| [`docs/BUSINESS_BLUEPRINT.md`](./BUSINESS_BLUEPRINT.md) | **完整商業藍圖與募資計畫書（v3.1）**：市場規模、7 大具名競品深度比較、SWOT × TOWS、五級變現與單品拆包匯流模型、財務敏感度與 2026–2029 路線圖 |
| [`docs/PITCH_DECK_SCRIPT.md`](./PITCH_DECK_SCRIPT.md) | **12 頁投資人募資簡報講稿與 Top 10 Q&A 防線**：對齊商業藍圖數據口徑，搭配 [`public/pitch/index.html`](../public/pitch/index.html) 使用 |
| [`README.md`](../README.md) | **專案對外首頁總覽**：產品導覽、三層入口＋6 層 20 專館＋獨立塔羅子站、技術棧、本機安裝與 Vercel 部署說明 |

---

## 3. 文件維護守則（Zero Doc-Drift Policy）

1. **避免跨檔重複寫死動態數字**：工程契約類文件（`AGENTS.md`、`README.md`、`ARCHITECTURE.md`、`CONTRIBUTING.md`、`AI_DEVELOPER_GUIDE.md`）統一指向 `kbManifest.generated.ts`、`src/lib/seoRoutes.ts` 與 `npm run verify`，並由 **Test #70** 與 **`npm run sync:audit`** 雙重自動攔截過時口徑。
2. **歷史紀錄留在 `CHANGELOG.md`**：本索引頁第 1 節僅維護「現行唯一權威檔案對應」，不再追加個別版本的功能流水帳。
3. **修改前先看測試守衛**：`BRAND_CIS.md` 與 `COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md` 受自動化測試檢核關鍵專有名詞（見 `scripts/tests/02-living-chart.mjs` 與 `scripts/tests/04-editorial-guards.mjs`），修改後務必跑 `npm run verify`。
