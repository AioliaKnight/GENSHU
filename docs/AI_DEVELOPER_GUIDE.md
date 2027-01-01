# AI Developer Guide — GENSHU · 玄樞

> **Purpose**: Developer playbooks and 20-page ownership for AI coding agents and human contributors. System architecture and the Layer DAG live in [`ARCHITECTURE.md`](../ARCHITECTURE.md). Task-to-file routing lives in [`docs/AGENT_ROUTING.md`](./AGENT_ROUTING.md). Live counts live in [`docs/PROJECT_STATE.generated.md`](./PROJECT_STATE.generated.md) and [`docs/CODEBASE_MAP.generated.md`](./CODEBASE_MAP.generated.md).
> **Companion Specs**: [`docs/README.md`](./README.md) ｜ [`AGENTS.md`](../AGENTS.md) ｜ [`docs/BRAND_VOICE_AND_TONE.md`](./BRAND_VOICE_AND_TONE.md) ｜ [`docs/ALGORITHM_SPEC_ATLAS.md`](./ALGORITHM_SPEC_ATLAS.md) ｜ [`skills/metaphysics-algorithms/SKILL.md`](../skills/metaphysics-algorithms/SKILL.md).
<!-- AUTO-SYNC:DEV-BASELINE:START -->
> **Live Baseline (v12.425 · `package.json 12.425.0` · SW `v89`)**: **3-Tier Top-Level Architecture (`/` Product Intro × `/home` APP Home × `/brand` Brand Story) + 6 Layers × 20 Canonical Studio Pages + `/tarot-app` + 78 static `/tarot-app/cards/[cardId]` pages (249 public sitemap URLs), `/pricing`, `/research`, `/home-direction`, `/trust`, `/wiki`, `/onboarding`, `/story`, `/login`, `/auth/callback`, `/privacy`, `/terms`, `/support`** ｜ **21 Serverless API Routes + `src/proxy.ts` (Supabase SSR Session Refresh)** ｜ **106 Deterministic Engine Modules & 137 Modular Panel Components** ｜ **120 Audited Knowledge DBs (`kbManifest.generated.ts`: `4329 KB / 66,723 lines`)** ｜ **GENSHU \| TAROT Standalone (`src/features/tarot/`, 78 Borderless Cards, 4 AI Audio Tracks, 132q Quiz + 36 Decans)** ｜ **15 Agent Skills & 5 Modular Test Suites (37 tests) + story helper + Playwright Smoke Suite (`npm run test:e2e`)**.
<!-- AUTO-SYNC:DEV-BASELINE:END -->
> **Single Source of Truth for Dynamic Counts**: Check [`src/lib/data/kbManifest.generated.ts`](../src/lib/data/kbManifest.generated.ts) and L0 snapshots. Do not copy stale counts from prose.

---

## 1. Where Architecture Lives

Do not restate the Layer DAG, directory map, or monorepo target here. Read [`ARCHITECTURE.md`](../ARCHITECTURE.md) sections 1–3 and 8. Nested edit contracts:

- Lexicon: [`src/lib/data/AGENTS.md`](../src/lib/data/AGENTS.md)
- Utils: [`src/lib/utils/AGENTS.md`](../src/lib/utils/AGENTS.md)
- Engines: [`src/lib/engines/AGENTS.md`](../src/lib/engines/AGENTS.md)
- Renderers: [`src/lib/renderers/AGENTS.md`](../src/lib/renderers/AGENTS.md)
- UI: [`src/components/AGENTS.md`](../src/components/AGENTS.md)
- API: [`src/app/api/AGENTS.md`](../src/app/api/AGENTS.md)
- Tarot PWA: [`src/features/tarot/AGENTS.md`](../src/features/tarot/AGENTS.md)

Hard invariants and gate selection: [`AGENTS.md`](../AGENTS.md) (vendor-neutral SSOT for Muse, Codex, and general agents). Gemini pointer: [`GEMINI.md`](../GEMINI.md). Cursor pointer: [`.cursor/rules/genshu-core.mdc`](../.cursor/rules/genshu-core.mdc). Twelve-category routing: [`docs/AGENT_ROUTING.md`](./AGENT_ROUTING.md).

Bundle isolation reminders that belong to playbooks: never statically import large `src/lib/data/*` modules inside `"use client"` components; lazy-load heavy tabs with `next/dynamic(..., { ssr: false })`; import `m` (never `motion`) from `framer-motion`.

---

## 2. Six-Layer × 20-Page Ownership Matrix

All 20 canonical studio modules render through `src/app/[module]/page.tsx` and `StudioAppClient.tsx` with a disjoint 5-slot mobile bottom dock (guarded by `04-editorial-guards.mjs`). Shim vs real implementation: [`docs/CODEBASE_MAP.generated.md`](./CODEBASE_MAP.generated.md).

| Layer | Module Key (`/[module]`) | Primary UI Panel (`src/components/panels/`) | Core Engine(s) (`src/lib/engines/`) | Primary DB(s) (`src/lib/data/`) |
| :--- | :--- | :--- | :--- | :--- |
| **01 · 總論層** | `overview` | `MasterOverviewPanel.tsx`, `overview/DailySkyRitualCard.tsx`, `overview/PlainNarrativeCompanionCard.tsx`, `overview/RealLifeCalibrationCard.tsx`, `overview/HumanManualCard.tsx` | `overallSynthesisEngine.ts`, `multiSystemEngine.ts`, `baziMultiYearEventEngine.ts`, `baziRealLifeCalibrationEngine.ts` | `overviewAndDossierNarrativeDB.ts`, `vernacularNarrativeDB.ts`, `editorialCommentaryDB.ts`, `palaceAndTransitNarrativeDB.ts` |
| **01 · 總論層** | `personal` | `PersonalDossierPanel.tsx` | `personalProfileEngine.ts`, `overallSynthesisEngine.ts` | `personalPlaybookDB.ts`, `vernacularNarrativeDB.ts` |
| **02 · 論證層** | `cross` | `CrossVerificationPanel.tsx` | `crossVerificationEngine.ts` (6×10 weighted matrix), `multiSystemEngine.ts` | `annualNarrativeDB.ts`, `vernacularNarrativeDB.ts` |
| **02 · 論證層** | `living-chart` | `LivingChartLabPanel.tsx` | `livingChartFacade.ts`, `computationalMetaphysicsEngine.ts`, `metaphysicalLivingCoreEngine.ts` | `anthropologyPsychMetaphysicsDb.ts` |
| **02 · 論證層** | `kline` | `FortuneKLineChart.tsx` | `baziEngine.ts`, `klineQuantEngine.ts` (MA5/MA10 + Regime/Volatility) | `baziSixtyJiazi.ts`, `annualNarrativeDB.ts`, `actionAndNarrativePlaybookDB.ts` |
| **02 · 論證層** | `compat` | `CompatibilityStudioPanel.tsx` | `compatibilityEngine.ts`, `vedicYogaAndCompatEngine.ts`, `humanDesignEngine.ts` | `compatibilityNarrativeDB.ts` |
| **02 · 論證層** | `timing` | `AuspiciousTimingPage.tsx`, `timing/DailyAlmanacDeepCard.tsx` | `multiSystemEngine.ts`, `almanacDeepEngine.ts` | `daoistMetaphysicsDB.ts`, `palaceAndTransitNarrativeDB.ts` |
| **03 · 東方五脈** | `bazi` | `BaziPanel.tsx` | `baziEngine.ts`, `baziClassicsAndRules.ts`, `baziShenShaEngine.ts`, `baziInteractionsEngine.ts`, `baziSiheEngine.ts`, `trueSolarTime.ts` | `baziClassicalDeepDB.ts`, `baziGejuAndYongShenCasesDB.ts`, `baziQiongtongDitiansuiDB.ts`, `sanmingRishi120DB.ts`, `baziShenShaCanonDB.ts`, `baziTwelveStagesDB.ts`, `wuxingDeepDB.ts` |
| **03 · 東方五脈** | `ziwei` | `ZiWeiGrid.tsx`, `ziwei/*` | `ziweiEngine.ts`, `ziweiHoroscopeEngine.ts`, `ziweiStressHeatmapEngine.ts` | `ziweiStarsDB.ts`, `ziweiAdjectiveStarsDB.ts`, `ziweiTwelvePalacesDB.ts`, `ziweiSixDomainsDB.ts`, `ziweiClassicsCanonDB.ts`, `ziweiSiHuaFeiXingDB.ts`, `palaceAndTransitNarrativeDB.ts` |
| **03 · 東方五脈** | `iching` | `IchingBaguaStudioPage.tsx`, `iching/*` (`BaguaCompassSvg`, `IchingBaguaCompassTab`, `IchingHexagramQueryBar`, `IchingHexagramMatrix`, `IchingHexagramDossier`) | `ichingStructureEngine.ts`, `meihuaEngine.ts`, `meihuaTiYongEngine.ts`, `heluoLishuEngine.ts` | `iching64Hexagrams.ts`, `iching384YaoCiDB.ts`, `ichingTenWingsDB.ts`, `ichingClassicsCanonDB.ts`, `heluoLishuCanonDB.ts` |
| **03 · 東方五脈** | `liuyao` | `LiuYaoPanel.tsx` | `liuyaoEngine.ts` | `iching64Hexagrams.ts`, `iching384YaoCiDB.ts`, `ichingTransformDB.ts`, `liuyaoNajiaCanonDB.ts` |
| **03 · 東方五脈** | `tools` | `CrossAndToolsPanel.tsx`, `QimenStudioPanel.tsx`, `FengShuiLuopan.tsx` | `qimenLiveEngine.ts`, `fengShuiAndCyclesEngine.ts`, `xuankongAndBazhaiEngine.ts`, `yangzhaiGuaEngine.ts` | `qimen81PatternsDB.ts`, `qimenCanonDeepDB.ts`, `daliurenCanonDB.ts`, `fengShuiXuanKongDB.ts`, `fengShuiYangGongCanonDB.ts`, `fengShuiAndCyclesDB.ts` |
| **04 · 西方五脈** | `natal` | `NatalChartPanel.tsx`, `astro/AstroPatternsAndProfectionCard.tsx`, `astro/VedicTarabalaCard.tsx`, `astro/ZodiacalReleasingCard.tsx` | `natalChartEngine.ts`, `astroDeepAnalysisEngine.ts`, `astroPatternsEngine.ts`, `qizhengAndAcgEngine.ts`, `monthlyTransitEngine.ts`, `vedicYogaAndCompatEngine.ts` | `astroDignitySectDB.ts`, `astroLotsAndHousesDB.ts`, `astroClassicsCanonDB.ts`, `qizhengSiyuCanonDB.ts`, `hellenisticZodiacalReleasingDB.ts`, `vedicDasha9DB.ts`, `vedicDivisionalShadbalaDB.ts`, `vedicTarabalaMuhurthaDB.ts`, `vedicPanchangDB.ts` |
| **04 · 西方五脈** | `humandesign` | `HumanDesignPanel.tsx`, `hd/HumanDesignTransitCard.tsx`, `hd/HumanDesignCircuitAndSensitivityCard.tsx` | `humanDesignEngine.ts` | `humanDesignChannelsDB.ts`, `humanDesignBridgingDB.ts`, `humanDesignLinesAndVariablesDB.ts`, `geneKeys64DB.ts`, `palaceAndTransitNarrativeDB.ts` |
| **04 · 西方五脈** | `tarot` | `TarotPanel.tsx`, `tarot/DailyTarotCard.tsx` | `tarotEngine.ts`, `tarotDecisionEngine.ts`, `dailyTarotEngine.ts`, `astroTarotBridgeEngine.ts` | `tarot78DB.ts`, `tarotCourtAndSpreadArchetypesDB.ts`, `tarotVisualJungDB.ts`, `actionAndNarrativePlaybookDB.ts` |
| **04 · 西方五脈** | `kabbalah` | `KabbalahStudioPage.tsx`, `kabbalah/KabbalahShem72Card.tsx`, `KabbalahTreeVisualizer.tsx` | `natalKabbalahEngine.ts`, `kabbalahShem72Engine.ts`, `kabbalahGematriaEngine.ts` | `kabbalahTreeDB.ts`, `kabbalahClassicsDeepDB.ts`, `kabbalahGematriaLexiconDB.ts`, `kabbalahPlainGuideDB.ts` |
| **04 · 西方五脈** | `runes` | `RunesPanel.tsx` | `runesEngine.ts`, `fengShuiAndCyclesEngine.ts` (Numerology) | `runesElderFutharkDB.ts`, `fengShuiAndCyclesDB.ts` |
| **06 · 造物工坊** | `crystal` | `CrystalAmuletPage.tsx`, `CrystalBraceletStudio.tsx` | `crystalBraceletEngine.ts` | `wuxingDeepDB.ts` |
| **06 · 造物工坊** | `bindrune` | `BindruneAtelierPage.tsx`, `BindruneStudio.tsx` | `bindruneEngine.ts` | `runesElderFutharkDB.ts` |
| **06 · 造物工坊** | `naming` | `NamingStudioPage.tsx` | `nameologyEngine.ts`, `namePhoneticsEngine.ts` | `kangxiAnd81DB.ts`, `nameologyDeepDB.ts` |

---

## 3. Serverless API Endpoints

The architecture contract and route table live in [`ARCHITECTURE.md`](../ARCHITECTURE.md) section 6. Local rules: [`src/app/api/AGENTS.md`](../src/app/api/AGENTS.md). Live list: L0 [`docs/PROJECT_STATE.generated.md`](./PROJECT_STATE.generated.md) section 5.

Playbook notes:
- All endpoints stay stateless, zero-LLM, and validated via `src/lib/apiGuard.ts`.
- `/api/analyze` runs `runUnifiedAnalysis(input)`.
- `/api/mcp` is the MCP JSON-RPC 2.0 fact layer with **11 tools** (`src/lib/mcp/manifest.ts`); schema breaks are Ask-First. Contract table: [`docs/API_AND_MCP_CONTRACT.md`](./API_AND_MCP_CONTRACT.md).
- Calendar "today" uses `src/lib/utils/taipeiTime.ts`.

---

## 4. Hard-Won Domain & Localization Gotchas (Do NOT Regress!)

1. **`lunar-typescript` Emits Simplified Chinese**: wrap outputs with `toTraditionalDaoistText()` (`src/lib/data/daoistMetaphysicsDB.ts`) **before** scoring, regex, or UI rendering.
2. **Zodiac anchors to LiChun**: derive `bazi.zodiac` from LiChun-anchored `yearZhi`, never `lunar.getYearShengXiao()`.
3. **Zero hardcoded calendar dates or years**: derive from `new Date()` or `taipeiTime.ts`.
4. **ZiWei Small Limit**: follow 《紫微斗數全書》 SanHe opposite start; never `(mingIdx + year) % 12`.
5. **Nameology dual-axis WuXing**: keep semantic WuXing distinct from 5-grid stroke WuXing.
6. **Consumer UI hygiene**: zero pictorial emojis, zero internal version badges, zero `不是……而是……` / `並非……而是……` loops, zero rendered `ruleId`.
7. **Client fetch safety**: every client `fetch()` uses `AbortController` cleanup; avoid SSR/client `new Date()` drift in static text.
8. **Planet matching**: strip `☉☽☿♀♂♃♄♅♆♇` and `℞` before comparing names.
9. **Mobile menus**: never hide studio feature menus in `overflow-x-auto`; search inputs stay `text-base` on mobile.
10. **ShuoGua SSOT**: Bagua Compass and 64-hexagram canon both read `ichingTenWingsDB.ts`.
11. **Mascot lock + mathCore**: I-Ching/Tarot `xuanhu`, Onboarding `shuhe`; import `fnv1a32` / `mulberry32` from `mathCore.ts`.
12. **Naming anti-inflation**: normalize scores per character in `nameologyEngine.ts` / `companyNamingEngine.ts`.

Score bands: [`docs/SCORE_THRESHOLDS.md`](./SCORE_THRESHOLDS.md) and `src/lib/scoreBands.ts`.

---

## 5. Test Suite Map

Gate selection is in [`AGENTS.md`](../AGENTS.md). Suite focus:

| Suite / Script | Focus Area |
| :--- | :--- |
| `scripts/tests/01-classic-engines.mjs` | BaZi, true solar time, ZiWei, natal, Human Design, Qimen, LiuYao, Meihua, Heluo, Nameology, Tarot, Runes, FengShui, Kabbalah, timing, compatibility |
| `scripts/tests/02-living-chart.mjs` | Living-chart, psychometrics, EMA pulse, NS-CM, vault backup |
| `scripts/tests/03-api-and-routes.mjs` | API schemas, `apiGuard`, MCP, 20-module routes, client bundle decoupling |
| `scripts/tests/04-editorial-guards.mjs` | CIS tokens, Zero-Emoji, 5-slot dock, Layer DAG, anti-boilerplate |
| `scripts/tests/05-golden-and-fuzz.mjs` | 12-case astronomical golden benchmark + 100-chart fuzz |
| `npm run tarot:audit` / `sync:audit` / `docs:check` / `map:check` | Tarot banks, SEO SSOT, AUTO-SYNC docs, codebase map |
| `npm run test:e2e` | Playwright Desktop·Yang／Mobile·Yang 各 40 routes＋Desktop·Yin 抽樣 16 routes＋5 條互動流程（合計 101 項） |

---

## 6. Step-by-Step Playbooks for Common AI Tasks

Route the task first with [`docs/AGENT_ROUTING.md`](./AGENT_ROUTING.md). Architecture context: [`ARCHITECTURE.md`](../ARCHITECTURE.md).

### A. Adding a New Knowledge Database Module
1. The historical 108-module cap was lifted on 2026-12-28 (see [`docs/DEVIATIONS.md`](./DEVIATIONS.md)). Keep modules domain-cohesive: either deepen an existing `src/lib/data/*DB.ts` file or add a dedicated `src/lib/data/<domain>DB.ts` as a pure leaf (only `import type` from `../types` or sibling data modules).
2. Always export every data module through `src/lib/data/index.ts`, register searchable canons in `src/lib/data/unifiedKnowledgeRegistry.ts`, and add deterministic count guards in `scripts/sync-knowledge-db.mjs`.
3. Run `node scripts/sync-knowledge-db.mjs --manifest-only && npm run kb:audit && npm run map:sync && npm run docs:sync`.

### B. Modifying or Adding a Deterministic Engine
1. Implement pure deterministic logic in `src/lib/engines/<engine>.ts` (no `fetch`, no `window`, no `Math.random()`). Living-chart work goes in `src/lib/engines/living-chart/`; drawing goes in `src/lib/renderers/`. Never edit a compatibility shim listed in the codebase map.
2. Export types in `src/lib/types/<domain>.ts` (re-exported via `src/lib/types.ts`).
3. Wrap any `lunar-typescript` strings with `toTraditionalDaoistText()` before scoring or returning.
4. Add targeted regression assertions in `scripts/tests/01–05` and run `npm run verify`. Nested contract: [`src/lib/engines/AGENTS.md`](../src/lib/engines/AGENTS.md).

### C. Adding or Updating a UI Panel / Card
1. Use semantic CSS tokens from `src/app/globals.css`. Never hardcode Tailwind neon colors or `shadow-lg`.
2. Keep each component file cohesive (guideline `< 800` lines); split new tabs into `panels/<module>/` or `common/<feature>/`.
3. Touch targets **`>= 40px`（緊湊網格例外 `>= 38px`）**. Frame portraits so heads and borders stay visible.
4. Wrap async fetches with `AbortController` and keep heavy sub-views lazy-loaded. Nested contract: [`src/components/AGENTS.md`](../src/components/AGENTS.md).
5. Visual batches run `npm run gate` plus Yang/Yin screenshots.

### D. UI／手機工效
1. 先讀 [`skills/mobile-ux-and-a11y/SKILL.md`](../skills/mobile-ux-and-a11y/SKILL.md) 與 [`docs/AGENT_ROUTING.md`](./AGENT_ROUTING.md) 第 4 列。
2. 觸控目標統一 **`>= 40px`（緊湊網格例外 `>= 38px`）**；CJK 字級地板 `>= 11.5px`；搜尋輸入在手機維持 `text-base`。
3. 禁止把工具功能選單放進隱藏的 `overflow-x-auto`；手機避免巢狀直向捲動陷阱。
4. 視覺批跑 `npm run gate`，並補陽／陰截圖。

### E. 雙盤文案一致性
1. 先區分三引擎：`hecanCounterEvidenceEngine`（八字×紫微反證）、`crossVerificationEngine`（六維×十脈加權）、`schoolConflictGraphEngine`（派系衝突圖譜）。呼叫方見 [`docs/AGENT_ROUTING.md`](./AGENT_ROUTING.md)。
2. 對使用者展示的 0–100 生活指數優先走 [`src/lib/scoreBands.ts`](../src/lib/scoreBands.ts) 與 [`docs/SCORE_THRESHOLDS.md`](./SCORE_THRESHOLDS.md)。
3. 交叉驗證極性 `>= 68` 利好／`<= 52` 警示必須與 `CrossVerificationPanel.tsx` 圖例一致。
4. 先寫 `plainLanguageDigest`／`plainReason`，再補術語；跑 `npm run verify`。

### F. 詞庫擴充與整理
1. 108 座上限已於 2026-12-28 解除；依領域內聚原則擴充既有 `src/lib/data/*DB.ts` 或建立專屬專庫。見 [`docs/DATABASE_ROADMAP.md`](./DATABASE_ROADMAP.md) 與 [`src/lib/data/AGENTS.md`](../src/lib/data/AGENTS.md)。
2. `data/` 保持純資料層，所有模組須於 `src/lib/data/index.ts` 匯出、可檢索條目接入 `unifiedKnowledgeRegistry.ts`；完成後跑 `node scripts/sync-knowledge-db.mjs --manifest-only && npm run kb:audit`。
3. 大檔先用腳本過濾，勿整檔載入。

### G. Supabase／權益
1. 先讀 [`docs/APP_STORE_COMPLIANCE.md`](./APP_STORE_COMPLIANCE.md)。`supabase/migrations/`、`src/lib/entitlements.ts`、`src/lib/legal.ts` 皆為 Ask-First。
2. 維持本機金庫優先、Supabase SSR Session、兩段式帳號刪除。API 邊界見 [`src/app/api/AGENTS.md`](../src/app/api/AGENTS.md)。
3. 跑 `npm run verify`（含 `03-api-and-routes.mjs`）。

### H. SEO／wiki
1. 路由、sitemap、robots、`llms.txt`、`llms-full.txt` 只消費 `src/lib/seoRoutes.ts`（含 `STANDALONE_CHILD_APPS`）。
2. 爬蟲政策見 [`docs/SEO_CRAWLER_POLICY_AND_SUBMISSION.md`](./SEO_CRAWLER_POLICY_AND_SUBMISSION.md)：要引用、不要訓練。
3. Wiki 文章頁維持 `generateStaticParams` 與 `dynamicParams = false`。跑 `npm run sync:audit`。

### I. QA／發版
1. 先 `npm run rag -- "關鍵詞"`。文件批 `npm run verify:fast`；引擎批 `npm run verify`；視覺批 `npm run gate`。
2. 地圖或架構文件變更加跑 `npm run map:check` 與 `npm run docs:check`。
3. 只有正式發版才跑 `npm run release`；推功能分支開 PR 時必須帶齊 generated 檔（不直推 main，Lee 2026-12-28）。不要在 release 內重跑 audits。

---

## 7. Monorepo Evolution

Do not fork repositories. Package mapping and extraction boundaries are in [`ARCHITECTURE.md`](../ARCHITECTURE.md) section 8. Playbook reminder: keep `src/lib/{data,utils,engines,types}` DOM-free so `packages/core` stays a straight extract. Entitlement Multi-SKU work remains Ask-First.

---

## 8. Frontend Performance Playbook

Public routes listed in L0 must stay pre-rendered. Detailed budgets:

- Brand landing (`/`): HTML `<= 30 KB`, First-Load JS `<= 350 KB`, First-Load CSS `<= 40 KB`.
- `/home` and `/[module]`: HTML `<= 35 KB`, First-Load JS `<= 440 KB`, First-Load CSS `<= 40 KB`.
- Load webfonts through `next/font/google` with `display: "swap"`; never add a render-blocking Google Fonts stylesheet.
- Dynamically import closed-by-default modals and heavy below-the-fold panels via `next/dynamic(..., { ssr: false })`.
- Do not statically import `> 60 KB` `src/lib/data/*` modules into shared shells (`layout.tsx`, `StudioAppClient.tsx`, `AppHomeClient.tsx`, `LandingPageClient.tsx`).
- Non-hero images use `loading="lazy" decoding="async"`. Hero LCP art may use `loading="eager"`.
- Keep CJK type `>= 11.5px` except the compact ZiWei palace grid. Use `.editorial-prose`, `.tabular-metrics`, and `.meta-dot-strip` from `globals.css`.
- Unified masthead: `src/components/layout/SiteMasthead.tsx`.

---

## 9. Parent–Child SEO/GEO Sync Contract

1. **Single Registry (`src/lib/seoRoutes.ts`)**: `SITE_URL`, `SITE_RELEASE_LASTMOD`, `STUDIO_ROUTES`, `STANDALONE_CHILD_APPS`, `buildTarotAppJsonLd()`, `buildTarotCardJsonLd()`. Never hardcode `SITE_ORIGIN` or `new Date()` in sitemap/robots/llms consumers.
2. **Automatic Consumers**: `sitemap.ts`, `robots.ts`, `llms.txt`, `llms-full.txt` read that registry. Hreflang is `zh-Hant` + `x-default`.
3. **Guard**: `npm run sync:audit` fails on SSOT drift, 78/78 practice DB gaps, 36/36 decan gaps, Zero-Emoji, or broken Markdown links.

Task routing for SEO work: [`docs/AGENT_ROUTING.md`](./AGENT_ROUTING.md) row 7.

## 10. Documentation Playbook（文件優化與防漂移）

1. **先查 SSOT 再寫**：數字、版號、路由、測試項數只認 L0 快照與 `AUTO-SYNC` 區塊；散文引用數字時同時寫明「以 L0 為準」，或改成連結不重述。
2. **同 PR 同步**：行為、路由、儲存鍵、定價、文案政策的變更，所屬文件在同一個 PR 更新（對照表見 `AGENTS.md` Documentation change protocol），不留「之後補文件」。
3. **取代要明說**：舊段落被新決策取代時加 `> 已被 §X 取代（日期）` 標記；歷史細節進 archive，不與現行規格並排造成雙版本真相。
4. **證據標籤**：商業與規劃文件區分 `實測`（附日期）／`假設`（待驗證）／`規劃`（未建置）；收款、定價、財測不得寫成已上線事實。
5. **驗證誠實**：文件批跑 `npm run verify:fast`（只動快照跑 `docs:check`）；未實跑的閘門在 PR 內文明說，不宣稱綠燈。
