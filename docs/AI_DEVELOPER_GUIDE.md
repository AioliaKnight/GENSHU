# AI Developer Guide & Codebase Atlas — GENSHU · 玄樞

> **Purpose**: High-signal, zero-fluff engineering reference designed for AI coding agents (Antigravity, Gemini, Claude Code, Cursor) and human contributors to navigate, extend, and verify `AioliaKnight/GENSHU` (GENSHU · 玄樞) without guesswork or regressions.
> **Companion Specs**: [`docs/README.md`](./README.md) (Master Doc Hub) ｜ [`docs/BRAND_VOICE_AND_TONE.md`](./BRAND_VOICE_AND_TONE.md) (Official GENSHU Dual-Track Brand Voice & Tone System) ｜ [`docs/ALGORITHM_SPEC_ATLAS.md`](./ALGORITHM_SPEC_ATLAS.md) (Formulas, Invariants & Engine-to-Test Map) ｜ [`skills/metaphysics-algorithms/SKILL.md`](../skills/metaphysics-algorithms/SKILL.md) (Algorithm TDD Playbook).
<!-- AUTO-SYNC:DEV-BASELINE:START -->
> **Live Baseline (v12.376 · `package.json 12.376.0` · SW `v82`)**: **3-Tier Top-Level Architecture (`/` Product Intro × `/home` APP Home × `/brand` Brand Story) + 6 Layers × 20 Canonical Studio Pages + `/tarot-app` + 78 static `/tarot-app/cards/[cardId]` pages (245 public sitemap URLs), `/login`, `/auth/callback`, `/privacy`, `/terms`, `/support`** ｜ **18 Serverless API Routes + `src/proxy.ts` (Supabase SSR Session Refresh)** ｜ **101 Deterministic Engine Modules & 122 Modular Panel Components** ｜ **108 Audited Knowledge DBs (`kbManifest.generated.ts`: `3512.9 KB / 54,369 lines`)** ｜ **GENSHU \| TAROT Standalone (`src/features/tarot/`, 78 Borderless Cards, 4 AI Audio Tracks, 132q Quiz + 36 Decans)** ｜ **15 Agent Skills & 5 Modular Test Suites + Playwright Smoke Suite (`npm run test:e2e`)**.
<!-- AUTO-SYNC:DEV-BASELINE:END -->
> **Single Source of Truth for Dynamic Counts**: Always check [`src/lib/data/kbManifest.generated.ts`](../src/lib/data/kbManifest.generated.ts) for live DB counts/sizes and run `npm run verify` for exact assertion counts rather than relying on static numbers in Markdown docs.

---

## 1. Strict Layered Architecture & Dependency Direction

Enforced automatically by `scripts/tests/04-editorial-guards.mjs` (Layer DAG Guard). **Never introduce upward or circular imports.**

```text
Layer 0 (Pure Leaf Data)      src/lib/data/*.ts          (Classical & Narrative DBs + kbManifest.generated.ts + index.ts)
                                 ↓  (imported by)
Layer 1 (Core Primitives)     src/lib/types/*.ts (+ types.ts), src/lib/utils/{mathCore,astroCore,ganZhiCore,organicSvgStroke}.ts, src/lib/{palette,brand}.ts
                                 ↓  (imported by)
Layer 2 (Pure Engines & Viz)  src/lib/engines/*.ts (+ living-chart/) & src/lib/renderers/*.ts (Deterministic core; ZERO network/app imports)
                                 ↓  (imported by)
Layer 3 (API & Server)        src/app/api/*/route.ts, src/proxy.ts, src/app/auth/callback/route.ts (18 API routes + Supabase SSR session proxy)
                                 ↓  (fetched or called by)
Layer 4 (Client UI & Shell)   src/components/**/*.tsx    (Modular panels & common shell; CIS v6.2 semantic CSS vars)
```

### Modularized Engine, Renderer, Type & UI Sub-Directories (v11.7)
- **Shared Core Utilities (`src/lib/utils/`)**: `mathCore.ts` (`clamp`, `round1–3`, `fnv1a32`, `mulberry32`), `astroCore.ts` (`ZODIAC_SIGNS`, `norm360`, `CLASSICAL_RULER_*`), `ganZhiCore.ts` (`STEMS`, `BRANCHES`, `computeTenGod`, WuXing tables), `organicSvgStroke.ts`.
- **Living-Chart Sub-Package (`src/lib/engines/living-chart/`)**: All 16 computational metaphysics & adaptive psychometric modules (`computationalMetaphysicsEngine.ts`, `neuroSymbolicLabEngine.ts`, `nsCmV8DecisionEngine.ts`, `nsCmV9FrontierEngine.ts`, `livingChartFacade.ts`, etc.) isolated under `living-chart/` with `index.ts` barrel + backward-compatible root shims.
- **Pure Visual Renderers (`src/lib/renderers/`)**: `crystalBraceletRenderer.ts` & `shareCardRenderer.ts` separated from computational engines (with backward-compatible shims).
- **Dual-Lens & Progressive Disclosure UI (`src/components/common/`)**: `ReadingLensToggle.tsx` (`narrative` / `both` / `pro` cross-page sync), `ProgressiveDrawer.tsx` (collapsible Xuan-paper drawer), `ProSignalTelemetryDeck.tsx`, `SchoolConflictArbitrationChamber.tsx`.
- **Domain Types (`src/lib/types/`)**: `core.ts`, `eastern.ts`, `western.ts`, `tarotRunes.ts`, `synthesis.ts` — all re-exported through the lightweight `src/lib/types.ts` barrel so existing `@/lib/types` imports remain 100% compatible across TypeScript, Turbopack, and Node `--experimental-strip-types`.
- **Decomposed Heavy Panels**:
  - `src/components/panels/tarot/`: `tarotHelpers.tsx`, `TarotRitualStage.tsx`, `TarotSpreadTable.tsx`, `TarotCardInspector.tsx`, `TarotReadingTabs.tsx` (+ existing atlas/dialog/decision/daily cards).
  - `src/components/panels/fengshui/`: `luopanGeometry.ts`, `LuopanCompassDial.tsx`, `LuopanInsightTabs.tsx`, `LuopanSensorModal.tsx`, `XuanKongBaZhaiCard.tsx`.
  - `src/components/panels/bazi/`: `baziHelpers.ts` (incl. `detectStemArcs`), `BaziPillarMatrixSection.tsx` (incl. 十二長生×旬空×身宮白話導讀), `BaziTenGodAndFacetsSection.tsx`, `BaziClassicalBooksCard.tsx`, `BaziLuckDrilldownCard.tsx` (DaYun→LiuNian→LiuYue 3-level drilldown), `BaziYongShenTreeCard.tsx` (`R-01`–`R-05` arbitration + WuXing guide).
  - `src/components/panels/ziwei/`: `ziweiHelpers.ts`, `ZiWeiPalaceCells.tsx`, `ZiWeiPalaceInspector.tsx`, `ZiWeiClassicsAndSiHuaSection.tsx`, `ZiWeiMonthlyHoroscopeCard.tsx`.
  - `src/components/panels/iching/`: `IchingStudioShared.tsx`, `IchingBaguaCompassTab.tsx`, `IchingHexagramQueryBar.tsx`, `IchingHexagramMatrix.tsx`, `IchingHexagramDossier.tsx`, `LiuYaoYingQiCard.tsx`.
  - `src/components/common/glossary/`: `GlossaryCanonsTab.tsx`, `GlossaryVaultTab.tsx`, `GlossaryCyclesAndSystemsTabs.tsx` (zero static heavy-DB imports; data passed from `/api/kb`).
  - `src/components/common/birth-profile/`: `birthProfileHelpers.ts`, `BirthProfileFormSteps.tsx`, `SavedProfileQuickEditBox.tsx`, `BirthProfileVaultTab.tsx`.
  - **Mascot Companion & Mind-Settling System (`src/lib/mascot/` + `src/components/home/`)**: `genshuTrioProfile.ts`, `mascotCompanionBank.ts` (57 PNG poses (incl. 3 blush combo sprites), 18 Song-kiln SVGs, independent 5-tier per-mascot levels & passives, 27-outcome 3-choice casual chat & mini-theater, 24 petting combo lines, 138 jokes, 48 snack lines, 48 fortune slips, 18 skits / 18 talismans / 15 letters & built-in help guide), `companionAchievements.ts` (14-day stamp calendar & 20 unlockable achievements), `CompanionDockCard.tsx`, `MindSettlingRitualModal.tsx`, `SettlingAchievementsModal.tsx` (full spec: [`docs/MASCOT_COMPANION_AND_RITUAL_SYSTEM.md`](./MASCOT_COMPANION_AND_RITUAL_SYSTEM.md)).
- **Dedicated Brand Story & TA FAQ Monograph (`src/app/brand/page.tsx` + `src/components/brand/BrandPageClient.tsx` + `src/lib/brand.ts`)**: Song-edition archival monograph featuring Three-Act Chronicle, 7 Pillars of Destiny, Mascot Trio voices, `#cis` Song-kiln pigment/emblem gallery, and 4-TA Segmented Scenarios + 16-FAQ SSOT (`BRAND_IDENTITY.taFaqGroups`) automatically consumed by `buildBrandJsonLd()` (`AboutPage` + `Audience` + `FAQPage`) and `/llms-full.txt`.
- **GEO & MCP Discovery**: Dynamic `src/app/llms.txt/route.ts` (`llmstxt.org` standard; never add static `public/llms.txt`) + `/api/mcp` with `readOnlyHint`/`idempotentHint`/`openWorldHint` annotations.

### Critical Bundle Isolation Rule
- **Never** statically import large `src/lib/data/*` modules inside `"use client"` components when the data can be served via `/api/analyze` or `/api/kb`.
- Secondary tabs, 3D WebGL visualizers (`KabbalahTreeVisualizer.tsx`), and heavy modals must stay lazy-loaded with `next/dynamic(..., { ssr: false })` and wrapped in `PanelErrorBoundary`.
- **Framer Motion `LazyMotion` Strict Rule**: `AppMotionProvider` (`src/components/common/MotionPrimitives.tsx`) asynchronously code-splits `domMax` with `strict` mode. Always import `m` (never `motion`) from `framer-motion` in all components so the full motion runtime never leaks into the initial JS chunk.
- **Next.js 16 Edge Caching & Prod Stripping (`next.config.ts`)**: Production builds strip `console.log`/`console.debug` (preserving `error`/`warn`), tree-shake UI libs via `optimizePackageImports`, and serve `/fonts/*` (`immutable`) plus `/tarot/*` & `/mascot/*` (`stale-while-revalidate`) at the edge.

---

## 2. Six-Layer × 20-Page Ownership Matrix

All 20 canonical studio modules render through `src/app/[module]/page.tsx` and `StudioAppClient.tsx` with strictly disjoint 5-slot mobile bottom dock + drawer routing (guarded by `04-editorial-guards.mjs`).

| Layer | Module Key (`/[module]`) | Primary UI Panel (`src/components/panels/`) | Core Engine(s) (`src/lib/engines/`) | Primary DB(s) (`src/lib/data/`) |
| :--- | :--- | :--- | :--- | :--- |
| **01 · 總論層** | `overview` | `MasterOverviewPanel.tsx`, `overview/DailySkyRitualCard.tsx`, `PlainNarrativeCompanionCard.tsx`, `RealLifeCalibrationCard.tsx`, `HumanManualCard.tsx` | `overallSynthesisEngine.ts`, `multiSystemEngine.ts`, `baziMultiYearEventEngine.ts`, `baziRealLifeCalibrationEngine.ts` | `overviewAndDossierNarrativeDB.ts`, `vernacularNarrativeDB.ts`, `editorialCommentaryDB.ts`, `palaceAndTransitNarrativeDB.ts` |
| **01 · 總論層** | `personal` | `PersonalProfilePanel.tsx` | `personalProfileEngine.ts`, `overallSynthesisEngine.ts` | `personalPlaybookDB.ts`, `vernacularNarrativeDB.ts` |
| **02 · 論證層** | `cross` | `CrossVerificationPanel.tsx` | `crossVerificationEngine.ts` (6×10 weighted matrix), `multiSystemEngine.ts` | `annualNarrativeDB.ts`, `vernacularNarrativeDB.ts` |
| **02 · 論證層** | `living-chart` | `LivingChartLabPanel.tsx` | `livingChartFacade.ts`, `computationalMetaphysicsEngine.ts`, `metaphysicalLivingCoreEngine.ts` | `anthropologyPsychMetaphysicsDb.ts` |
| **02 · 論證層** | `kline` | `FortuneKLineChart.tsx` | `baziEngine.ts`, `klineQuantEngine.ts` (MA5/MA10 + Regime/Volatility) | `baziSixtyJiazi.ts`, `annualNarrativeDB.ts`, `actionAndNarrativePlaybookDB.ts` |
| **02 · 論證層** | `compat` | `CompatibilityStudioPanel.tsx` | `compatibilityEngine.ts`, `vedicYogaAndCompatEngine.ts`, `humanDesignEngine.ts` | `compatibilityNarrativeDB.ts` |
| **02 · 論證層** | `timing` | `AuspiciousTimingPage.tsx`, `DailyAlmanacDeepCard.tsx` | `multiSystemEngine.ts`, `almanacDeepEngine.ts` | `daoistMetaphysicsDB.ts`, `palaceAndTransitNarrativeDB.ts` |
| **03 · 東方五脈** | `bazi` | `BaziPanel.tsx` | `baziEngine.ts`, `baziClassicsAndRules.ts`, `baziShenShaEngine.ts`, `baziInteractionsEngine.ts`, `baziSiheEngine.ts`, `trueSolarTime.ts` | `baziClassicalDeepDB.ts`, `baziQiongtongDitiansuiDB.ts`, `sanmingRishi120DB.ts`, `baziShenShaCanonDB.ts`, `baziTwelveStagesDB.ts`, `wuxingDeepDB.ts` |
| **03 · 東方五脈** | `ziwei` | `ZiWeiGrid.tsx`, `ziwei/*` | `ziweiEngine.ts`, `ziweiHoroscopeEngine.ts` | `ziweiStarsDB.ts`, `ziweiAdjectiveStarsDB.ts`, `ziweiTwelvePalacesDB.ts`, `ziweiSixDomainsDB.ts`, `ziweiClassicsCanonDB.ts`, `ziweiSiHuaFeiXingDB.ts`, `palaceAndTransitNarrativeDB.ts` |
| **03 · 東方五脈** | `iching` | `IchingBaguaStudioPage.tsx`, `iching/*` (`BaguaCompassSvg`, `IchingBaguaCompassTab`, `IchingHexagramQueryBar`, `IchingHexagramMatrix`, `IchingHexagramDossier`) | `ichingStructureEngine.ts`, `meihuaEngine.ts`, `meihuaTiYongEngine.ts`, `heluoLishuEngine.ts` | `iching64Hexagrams.ts`, `iching384YaoCiDB.ts`, `ichingTenWingsDB.ts`, `ichingClassicsCanonDB.ts`, `heluoLishuCanonDB.ts` |
| **03 · 東方五脈** | `liuyao` | `LiuYaoPanel.tsx` | `liuyaoEngine.ts` | `iching64Hexagrams.ts`, `iching384YaoCiDB.ts`, `ichingTransformDB.ts` |
| **03 · 東方五脈** | `tools` | `CrossAndToolsPanel.tsx`, `QimenStudioPanel.tsx`, `FengShuiLuopan.tsx` | `qimenLiveEngine.ts`, `fengShuiAndCyclesEngine.ts`, `xuankongAndBazhaiEngine.ts`, `yangzhaiGuaEngine.ts` | `qimen81PatternsDB.ts`, `qimenCanonDeepDB.ts`, `daliurenCanonDB.ts`, `fengShuiXuanKongDB.ts`, `fengShuiAndCyclesDB.ts` |
| **04 · 西方五脈** | `natal` | `NatalChartPanel.tsx`, `astro/AstroPatternsAndProfectionCard.tsx` | `natalChartEngine.ts`, `astroDeepAnalysisEngine.ts`, `astroPatternsEngine.ts`, `qizhengAndAcgEngine.ts`, `monthlyTransitEngine.ts`, `vedicYogaAndCompatEngine.ts` | `astroDignitySectDB.ts`, `astroLotsAndHousesDB.ts`, `astroClassicsCanonDB.ts`, `vedicDasha9DB.ts`, `vedicPanchangDB.ts` |
| **04 · 西方五脈** | `humandesign` | `HumanDesignPanel.tsx`, `hd/HumanDesignTransitCard.tsx` | `humanDesignEngine.ts` | `humanDesignChannelsDB.ts`, `humanDesignBridgingDB.ts`, `geneKeys64DB.ts`, `palaceAndTransitNarrativeDB.ts` |
| **04 · 西方五脈** | `tarot` | `TarotPanel.tsx`, `tarot/DailyTarotCard.tsx` | `tarotEngine.ts`, `tarotDecisionEngine.ts`, `dailyTarotEngine.ts`, `astroTarotBridgeEngine.ts` | `tarot78DB.ts`, `tarotVisualJungDB.ts`, `actionAndNarrativePlaybookDB.ts` |
| **04 · 西方五脈** | `kabbalah` | `KabbalahStudioPage.tsx`, `KabbalahTreeVisualizer.tsx` | `natalKabbalahEngine.ts`, `kabbalahShem72Engine.ts`, `kabbalahGematriaEngine.ts` | `kabbalahTreeDB.ts`, `kabbalahGematriaLexiconDB.ts`, `kabbalahPlainGuideDB.ts` |
| **04 · 西方五脈** | `runes` | `RunesPanel.tsx` | `runesEngine.ts`, `fengShuiAndCyclesEngine.ts` (Numerology) | `runesElderFutharkDB.ts`, `fengShuiAndCyclesDB.ts` |
| **06 · 造物工坊** | `crystal` | `CrystalAmuletPage.tsx`, `CrystalBraceletStudio.tsx` | `crystalBraceletEngine.ts` | `wuxingDeepDB.ts` |
| **06 · 造物工坊** | `bindrune` | `BindruneAtelierPage.tsx`, `BindruneStudio.tsx` | `bindruneEngine.ts` | `runesElderFutharkDB.ts` |
| **06 · 造物工坊** | `naming` | `NameologyPanel.tsx` | `nameologyEngine.ts`, `namePhoneticsEngine.ts` | `kangxiAnd81DB.ts`, `nameologyDeepDB.ts` |

---

## 3. Serverless API Endpoints (`src/app/api/`)

All endpoints are stateless, zero-LLM, and validated via `src/lib/apiGuard.ts`.

| Endpoint | Method | Responsibility |
| :--- | :--- | :--- |
| `/api/analyze` | `POST` | Runs `runUnifiedAnalysis(input)` — full 10-system deterministic reading + 6×10 cross-verification + master synthesis. |
| `/api/compat-timing` | `POST` | Dual mode (`action: "compat"` or `"timing"`): 3-lens East-West compatibility or 7/14/30-day personalized auspicious timing. |
| `/api/kb` | `GET` | Server-side full-text search (`?q=`) and section browsing (`?section=`) across all classical & narrative DBs (`kbManifest.generated.ts`) with SWR caching. |
| `/api/tarot` | `POST` | Deterministic / seeded 78-card Rider-Waite-Smith spreads + 3-axis pictorial interaction + Kabbalah projection. |
| `/api/liuyao` | `POST` | Jingfang LiuYao NaJia hexagram casting, Six Relatives/Gods, YingQi timing, and Meihua Yishu. |
| `/api/mcp` | `GET / POST` | Model Context Protocol (`2026-07-28`) JSON-RPC 2.0 tool discovery & deterministic execution endpoint. |
| `/api/mcp-export` | `POST` | Structured Markdown / JSON chart export (`genshu-ai-chart-pack/v2.4`: Tier 1/2/3 weighting, Day-Master damping & optional multi-year `+rel.` matrix via `aiChartExportEngine.ts` & `baziMultiYearEventEngine.ts`). |
| `/api/push/subscribe` | `POST` | Daily 15-second EMA micro-calibration push notification subscription endpoint. |
| `/api/checkout` | `POST` | Subscription tier checkout skeleton (`src/lib/entitlements.ts`). |
| `/api/health` | `GET` | Lightweight runtime health check & build metadata. |
| `/api/auth/google` · `/callback` · `/session` · `/logout` | `GET / POST` | Legacy optional Google OAuth 2.0 (RFC 7636 PKCE + CSRF State), AES-256-GCM encrypted `HttpOnly` session, and logout revocation (coexists cleanly with Supabase Auth). |
| `/auth/callback` · `/api/account/delete` · `/api/supabase/health` | `GET / DELETE` | Supabase Auth PKCE exchange (`sanitizeReturnTo`), Apple 5.1.1(v) permanent account & RLS cascade delete (`SUPABASE_SECRET_KEY`), and read-only cloud connection health check. |
| `/api/webhooks/stripe` | `POST` | Stripe subscription webhook verification handler. |
| `/api/cloud/backup` | `GET / POST / DELETE` | Personal Google Drive hidden `appDataFolder` cross-device vault backup, checksum-verified restore, and cloud wipe. |

---

## 4. Hard-Won Domain & Localization Gotchas (Do NOT Regress!)

These rules come directly from past production bugs and audits. Always check them before writing code:

1. **`lunar-typescript` Emits Simplified Chinese**:
   - Methods like `getMonthInChinese()` (`腊`, `闰六`), `getDayYi()`, `getDayJi()`, `getZhiXing()` (`开`, `满`, `闭`), `getYearShengXiao()`, `getPengZuGan()`, `getXiu()`, `getDayPosition*()` emit Simplified Chinese.
   - **Rule**: ALWAYS wrap `lunar-typescript` text outputs with `toTraditionalDaoistText()` (from `src/lib/data/daoistMetaphysicsDB.ts`) **BEFORE** scoring, regex filtering, or UI rendering.
2. **Zodiac Must Anchor to LiChun (立春), Never Lunar New Year**:
   - **Rule**: Derive `bazi.zodiac` from the LiChun-anchored `yearZhi` Traditional mapping (`子→鼠 ... 亥→豬`), **never** from `lunar.getYearShengXiao()`.
3. **Zero Hardcoded Calendar Dates or Years**:
   - **Rule**: Never hardcode fallback dates like `"2026-06-15"`, `useState(6)`, `targetYear = 2026`, or `max="2026-12-31"` in components or engines. Always derive dynamically from `new Date()`.
4. **Classical ZiWei Small Limit (小限) Formula**:
   - **Rule**: Follow 《紫微斗數全書》 SanHe opposite start (`寅午戌起辰、申子辰起戌、巳酉丑起未、亥卯未起丑`), stepping by nominal age (male clockwise / female counter-clockwise). Never approximate with `(mingIdx + year) % 12`.
5. **Nameology Dual-Axis WuXing Separation**:
   - **Rule**: Keep **字義五行** (semantic radical/meaning element) visually and structurally distinct from **五格數理五行** (Kangxi stroke-count 81-grid element), and preserve Traditional/Simplified script detection (`nameologyEngine.ts`).
6. **Zero Pictorial Emojis, Zero Internal Version Badges, Zero Boilerplate Contrast Loops**:
   - **Rule**: No pictorial emojis (`🔥`, `✨`, `⭐`) in `src/` (astronomical glyphs like `☉ ☽ ♃` and Lucide icons are allowed). Never display internal version tags (`v9.xx`) or dev/library jargon (`lunar-typescript`, `iztro`, `localStorage`) in user-facing copy. Avoid repetitive `不是……而是……` / `並非……而是……` boilerplate in narrative DBs and engines.
7. **Client Fetch Safety & Hydration Safety**:
   - **Rule**: Every client `fetch()` must use `AbortController` with cleanup on unmount/re-trigger. Avoid calling `new Date()` in ways that diverge between SSR and client hydration when rendering static text directly.
8. **Normalized Planet & Aspect Symbol Matching**:
   - **Rule**: Strip leading astronomical glyphs (`☉☽☿♀♂♃♄♅♆♇`) and retrograde markers (`℞`) before comparing planet names across `astroPatternsEngine.ts` and `natalKabbalahEngine.ts`.
9. **Zero Hidden Horizontal-Scroll Feature Menus, Zero Nested Scroll Traps & 16px Inputs**:
   - **Rule**: Never put studio feature menus, `role="tablist"` switchers, mobile layer sub-switchers, or filter toolbars inside `overflow-x-auto` / `no-scrollbar` (enforced by `scripts/tests/04-editorial-guards.mjs` — use responsive `grid-cols-2/3/4/5` or `flex-wrap` so every feature is immediately discoverable). Reserve `overflow-x-auto` strictly for wide data tables (`<table>`, K-line charts) and physical card fans (Tarot/Runes). Avoid tall `max-h-[...] overflow-y-auto` nested scroll boxes on `< lg` screens, and size search `<input>` at `text-base sm:text-[13px]` to prevent iOS Safari focus zoom.
10. **ShuoGua Single Source of Truth (`ichingTenWingsDB.ts`)**:
    - **Rule**: Both the Bagua Compass (`IchingBaguaCompassTab.tsx`) and 64-Hexagram Canon (`IchingHexagramDossier.tsx` / `IchingReadingModals.tsx`) must read 《說卦傳》 passages from `SHUOGUA_BY_TRIGRAM` / `SHUOGUA_ARRANGEMENT_CANON` and stay bidirectionally synced via `IchingBaguaStudioPage.tsx`.
11. **Zero Cross-Species Mascot Swaps & Single-Source `mathCore`**:
    - **Rule**: Multi-step rituals MUST keep a single mascot species end-to-end (I-Ching & Tarot strictly `xuanhu`, Onboarding strictly `shuhe`, Mind-Settling Ritual strictly follows active companion). Never re-declare `fnv1a32` or `mulberry32` inside `src/lib/engines/` — always import from `src/lib/utils/mathCore.ts` (enforced by `scripts/tests/04-editorial-guards.mjs`).
12. **Naming Anti-Inflation & Character-Count Neutrality (`nameologyEngine.ts`, `companyNamingEngine.ts`)**:
    - **Rule**: Normalize naming scores per character (zero length-inflation bias), apply the convex power-curve + 72%/28% arithmetic-geometric blend, and rely on `KANGXI_CHAR_DB` (13,073 chars) & `TONE_MAP` (13,040 chars) rather than fallback stroke guesses.

---

## 5. Modular Test Suite & Browser E2E Map (`scripts/`)

Run all engine/architecture/editorial assertions via `npm run verify` (Node >= 22 required for `--experimental-strip-types`), and run real Chrome/Chromium rendering checks across all 20 canonical routes via `npm run build && npm run test:e2e`:

| Suite / Script | Focus Area |
| :--- | :--- |
| `scripts/tests/01-classic-engines.mjs` | BaZi, True Solar Time, ZiWei, Natal Chart, Human Design, Qimen, LiuYao, Meihua, Heluo, Nameology, Tarot, Runes, FengShui, Kabbalah, Auspicious Timing, Compatibility. |
| `scripts/tests/02-living-chart.mjs` | Computational Metaphysics Living-Chart v2.0, Active Inference, Adaptive Psychometrics, EMA Pulse, NS-CM v8/v9 engines, Local Vault backup/restore. |
| `scripts/tests/03-api-and-routes.mjs` | API route schemas, `apiGuard.ts` validation, MCP 2026 manifest & export, 20-module SSG route & sitemap integrity, Client Bundle Decoupling. |
| `scripts/tests/04-editorial-guards.mjs` | CIS v7.5 palette/token purity, Zero-Emoji guard, 5-slot mobile dock partition, Clean Layer Boundary import guard (Layer DAG), Zero-Jargon & anti-boilerplate (`不是...而是`) checks, Inline `<script>` syntax & Doc-Drift Guard. |
| `scripts/tests/05-golden-and-fuzz.mjs` | 12-case Extreme Astronomical/Calendar Golden Benchmark (LiChun, China DST lat-box, Leap Lunar, HD 88° & Solar Return `< 0.001°`, ZiWei SiHua) + 100-chart cross-century (1930–2026) property/fuzz invariant audit. |
| `scripts/release-bump.mjs` (`npm run release`) | Single-command release automation: bumps `package.json` SSOT version, updates `SITE_RELEASE_LASTMOD`, runs offline `kb:audit`, regenerates `docs/PROJECT_STATE.generated.md`, syncs all 4 `AUTO-SYNC` living docs, and passes `npm run sync:audit`. |
| `scripts/smoke-e2e.mjs` (`npm run test:e2e`) | Real Playwright Chromium suite: 20 canonical routes × Desktop/Mobile × Yang/Yin (47 checks) + 5 interactive user journeys (birth submit → `/api/analyze`, sidebar nav, ⌘K `/api/kb` search, `/tarot` draw ritual, Yang/Yin theme toggle). |

---

## 6. Step-by-Step Playbooks for Common AI Tasks

### A. Adding a New Knowledge Database Module
1. Current policy is a **108-module cap**: deepen existing `src/lib/data/*DB.ts` files in place. Do not add a 109th lexicon unless a human explicitly lifts the cap. See playbook F and [`docs/DATABASE_ROADMAP.md`](./DATABASE_ROADMAP.md).
2. If a human authorizes a new module, create `src/lib/data/<domain>DB.ts` as a pure leaf (only `import type` from `../types` or sibling data modules; zero imports from `engines/` or `components/`) and export it in `src/lib/data/index.ts`.
3. Run `node scripts/sync-knowledge-db.mjs --manifest-only && npm run kb:audit` to refresh `kbManifest.generated.ts` offline while preserving the live GitHub repo catalog (zero rate-limit risk).

### B. Modifying or Adding a Deterministic Engine
1. Implement pure deterministic logic in `src/lib/engines/<engine>.ts` (no `fetch`, no `window`, no non-deterministic `Math.random()`).
2. Export types in the appropriate domain module under `src/lib/types/<domain>.ts` (re-exported via `src/lib/types.ts`) and engine functions in `src/lib/engines/index.ts` if shared.
3. Wrap any `lunar-typescript` strings with `toTraditionalDaoistText()` before scoring or returning.
4. Add targeted regression assertions in the matching file under `scripts/tests/01–05`.

### C. Adding or Updating a UI Panel / Card
1. Use semantic CSS tokens from `src/app/globals.css` (`surface-card`, `surface-elevated`, `tone-gold`, `tone-jade`, `tone-cinnabar`, `tone-indigo`, `pill-gold`, `editorial-callout`). Never hardcode Tailwind default neon colors or `shadow-lg`.
2. Keep each component file cohesive (ideally `< 800` lines); split new tabs or heavy cards into sibling sub-directories (`panels/<module>/`, `common/<feature>/`).
3. Ensure mobile touch targets are **`>= 40px`（緊湊網格例外 `>= 38px`）** (`min-h-[40px] touch-manipulation`).
4. Wrap async fetches with `AbortController` and keep heavy sub-views lazy-loaded.
5. Run `npm run verify`, `npm run build`, and `npm run test:e2e` before committing.

### D. UI／手機工效
1. 先讀 [`skills/mobile-ux-and-a11y/SKILL.md`](../skills/mobile-ux-and-a11y/SKILL.md) 與 [`docs/AGENT_ROUTING.md`](./AGENT_ROUTING.md) 第 4 列。
2. 觸控目標統一 **`>= 40px`（緊湊網格例外 `>= 38px`）**；CJK 字級地板 `>= 11.5px`；搜尋輸入在手機維持 `text-base`。
3. 禁止把專館功能選單放進隱藏的 `overflow-x-auto`；手機避免巢狀直向捲動陷阱。
4. 視覺批跑 `npm run gate`，並補陽／陰截圖。

### E. 雙盤文案一致性
1. 先區分三引擎：`hecanCounterEvidenceEngine`（八字×紫微反證）、`crossVerificationEngine`（六維×十脈加權）、`schoolConflictGraphEngine`（派系衝突圖譜）。呼叫方見 [`docs/AGENT_ROUTING.md`](./AGENT_ROUTING.md)。
2. 對使用者展示的 0–100 生活指數優先走 [`src/lib/scoreBands.ts`](../src/lib/scoreBands.ts) 與 [`docs/SCORE_THRESHOLDS.md`](./SCORE_THRESHOLDS.md)。
3. 交叉驗證極性 `>= 68` 利好／`<= 52` 警示必須與 `CrossVerificationPanel.tsx` 圖例一致。
4. 先寫 `plainLanguageDigest`／`plainReason`，再補術語；跑 `npm run verify`。

### F. 詞庫加深
1. 維持 108 座上限，就地擴充既有 `src/lib/data/*DB.ts`，禁止新增第 109 座。見 [`docs/DATABASE_ROADMAP.md`](./DATABASE_ROADMAP.md)。
2. `data/` 保持純資料層；完成後跑 `node scripts/sync-knowledge-db.mjs --manifest-only && npm run kb:audit`。
3. 大檔先用腳本過濾，勿整檔載入。

### G. Supabase／權益
1. 先讀 [`docs/APP_STORE_COMPLIANCE.md`](./APP_STORE_COMPLIANCE.md)。`supabase/migrations/`、`src/lib/entitlements.ts`、`src/lib/legal.ts` 皆為 Ask-First。
2. 維持本機金庫優先、Supabase SSR Session、兩段式帳號刪除。
3. 跑 `npm run verify`（含 `03-api-and-routes.mjs`）。

### H. SEO／wiki
1. 路由、sitemap、robots、`llms.txt`、`llms-full.txt` 只消費 `src/lib/seoRoutes.ts`（含 `STANDALONE_CHILD_APPS`）。
2. 爬蟲政策見 [`docs/SEO_CRAWLER_POLICY_AND_SUBMISSION.md`](./SEO_CRAWLER_POLICY_AND_SUBMISSION.md)：要引用、不要訓練。
3. Wiki 文章頁維持 `generateStaticParams` 與 `dynamicParams = false`。跑 `npm run sync:audit`。

### I. QA／發版
1. 先 `npm run rag -- "關鍵詞"`。文件批 `npm run verify:fast`；引擎批 `npm run verify`；視覺批 `npm run gate`。
2. 地圖或架構文件變更加跑 `npm run map:check` 與 `npm run docs:check`。
3. 只有正式發版才跑 `npm run release`；推送必須帶齊 generated 檔。不要在 release 內重跑 audits。

---

## 7. Target Evolution: Single-Core Multi-App Monorepo & AI Takeover Playbook

To support the **Unbundle (Vertical Subscription Apps) -> Rebundle (Flagship 10-System Cross-Reflection)** commercialization roadmap without fragmenting logic:

1. **Current Monolith -> Future Monorepo Mapping**:
   - `packages/core`: Extract `src/lib/data/`, `src/lib/utils/`, `src/lib/engines/`, and `src/lib/types/`. Already 100% DOM-free and Next.js-free (enforced by `04-editorial-guards.mjs`).
   - `packages/ui`: Extract `src/components/common/` (`BrandEmblem`, `EditorialPrimitives`, `AppDialog`, `PaywallGate`) + CIS v6.2 tokens (`palette.ts`, `globals.css`).
   - `packages/entitlements`: Evolve `src/lib/entitlements.ts` from a single-tier enum into a **Multi-SKU × Tier matrix** (`tarot`, `bazi`, `ziwei`, `flagship`) where `flagship` (`pro`/`master`) automatically grants downward access to all vertical apps.
   - `apps/app-tarot`, `apps/app-bazi`, `apps/app-ziwei`: Thin vertical shells mounting only their corresponding panel(s), vertical onboarding, daily retention widget, and RevenueCat/Auth SDKs.
   - `apps/web-flagship`: Current 6-layer 20-page `GENSHU · 玄樞` Web/PWA flagship.
2. **i18n Internationalization Contract (`GENSHU`-First)**:
   - Keep `GENSHU` as the primary English display mark across all locales.
   - When internationalizing a vertical app (starting with `GENSHU · TAROT`), introduce typed locale dictionaries (`en`, `zh-TW`, `ja`) in `packages/core/i18n/` rather than hardcoding inline UI strings.
3. **AI Autonomous Verification Rule**:
   - Before any PR or handoff, an AI agent must confirm zero violations across `npm run verify` (`kb:audit`, `tarot:audit`, `sync:audit`, all 5 test suites `01`–`05`, and `typecheck`), run `npm run release` when shipping a version bump, and run `npm run build && npm run test:e2e` for UI/route changes.

---

## 8. Routing, Bundle Budgets & Frontend Performance Standards (`v12.15`, verified `v12.107`)

All public sitemap routes listed in L0 [`docs/PROJECT_STATE.generated.md`](./PROJECT_STATE.generated.md) (core/wiki/legal routes + 20 module routes via `src/app/[module]/page.tsx` + `/tarot-app` + 78 static `/tarot-app/cards/[cardId]` pages, both dynamic segments enforcing `dynamicParams = false`, plus 1 permanent `308` redirect `/hd -> /humandesign` and `/api/*` routes) must stay pre-rendered (`x-nextjs-prerender: 1`) and adhere to the following engineering guardrails:

### A. Hard Performance Budgets (Gzip Transfer)
- **Brand Landing (`/`)**: HTML `<= 30 KB`, First-Load JS `<= 350 KB`, First-Load CSS `<= 40 KB`.
- **APP Home (`/home`) & Studio Modules (`/[module]`)**: HTML `<= 35 KB`, First-Load JS `<= 440 KB`, First-Load CSS `<= 40 KB`.
- **Edge TTFB**: Cached static routes (`x-vercel-cache: HIT`) should respond within `<= 600ms`.

### B. Zero Render-Blocking External Fonts
- **Mandatory `next/font/google`**: Never add `<link rel="stylesheet" href="https://fonts.googleapis.com/...">` in `src/app/layout.tsx`. Load all Latin and CJK webfonts (`Inter`, `Cormorant_Garamond`, `Cinzel`, `Noto_Sans_TC`, `Noto_Serif_TC`) through `next/font/google` with `display: "swap"`, setting `preload: false` on CJK fonts so Next.js self-hosts unicode slices without blocking FCP/LCP.

### C. Mandatory Code-Splitting (`next/dynamic`)
- **Closed-by-default Modals & Drawers**: Every modal, dialog, achievement sheet, or ritual overlay (`MindSettlingRitualModal`, `SettlingAchievementsModal`, `AccountCloudDialog`, `PwaNotificationCenterModal`, `PricingModal`, etc.) MUST be dynamically imported via `next/dynamic(..., { ssr: false })`.
- **Heavy Below-the-Fold Widgets & Panels**: Any interactive feature card exceeding `~40 KB` (e.g., `CompanionDockCard`, 26 sub-panels in `StudioAppClient`) must use `next/dynamic` with a fixed-height `skeleton-shimmer` placeholder to prevent CLS.
- **Large Classical DB Modules (`src/lib/data/*`)**: Do not statically import `> 60 KB` data modules into shared layout shells (`layout.tsx`, `StudioAppClient.tsx`, `AppHomeClient.tsx`, `LandingPageClient.tsx`). Keep them scoped to lazy-loaded panels or on-demand `import()` handlers.

### D. Image & Asset Hygiene
- **Prefer `next/image`** for new high-resolution artwork (`next.config.ts` already enables `["image/avif", "image/webp"]`).
- **Mandatory `loading="lazy" decoding="async"`**: Above-the-fold Hero `<img>` visuals (such as `/` armillary day/night art) should use `loading="eager" fetchPriority="high" decoding="async"` for LCP, while every non-hero `<img>` tag across `src/components/` MUST include `loading="lazy"` and `decoding="async"` so large Tarot JPGs (`260–407 KB`) and mascot sprites never contend with initial paint. Keep new static assets under `120 KB` (WebP/AVIF preferred).

### E. Perceived Speed & iOS 26 Safari Fixed-Dock Discipline
- **Opening Ritual Cap**: `MobileSplashLoader` first-session animation must stay `<= 500ms` before fade-out (`<= 800ms` total) and remain strictly non-blocking for SSR and repeat pageviews.
- **iOS 26 Safari Liquid Glass Compatibility**: Mobile bottom navigation docks (`MobileBottomNav`, `LandingPageClient` CTA bar) must render as `document.body`-portaled CIS v6.2 floating Song capsules (`rounded-2xl`, `inset-x-2.5/3`) without `backdrop-blur-xl` or `transition-transform` compositing locks, and `html` must never carry `overflow-x: clip` (keep `overflow-x: clip` on `body` only).

### F. CIS v6.3 Typography Floor, Editorial Primitives & Zero-Shadow Hygiene (`v12.76–v12.77`)
- **Typography Floor**: Do not introduce `text-[8px]`–`text-[10.5px]` in consumer pages or panels; keep labels/captions at `>= 11.5px` (`text-[11.5px]` / `text-xs`), with `11px` allowed strictly inside the compact 12-palace grid (`ZiWeiPalaceCells.tsx`).
- **Shared Utilities (`src/app/globals.css`)**: Use `.editorial-prose` for long-form copy, `.tabular-metrics` for numeric readouts, `.meta-dot-strip` for dot-separated metadata, and rely on `@media (pointer: coarse)` 40px touch ergonomics without adding residual `shadow-*` utility classes.

### G. Living-Chart Ritual, Unified Masthead, Plain-Language Lexicon, Standalone Tarot & Supabase Auth (`v12.98–v12.222`)
- **Verified Codebase Baseline**: Live counts are auto-synced in the top `AUTO-SYNC:DEV-BASELINE` block and [`docs/PROJECT_STATE.generated.md`](./PROJECT_STATE.generated.md) via `npm run release` (`scripts/release-bump.mjs` + `scripts/sync-docs.mjs`), covering deterministic engines (`src/lib/engines/`), audited classical & practical DB modules (`kbManifest.generated.ts`), modular panel components (`src/components/panels/`), `src/features/tarot/` 5-layer standalone app (`/tarot-app` + 78 static card pages), public sitemap URLs (incl. `/wiki`, `/onboarding`, `/brand`, legal pages), API endpoints (`src/app/api/`), plus `src/proxy.ts` & `/auth/callback`.
- **Supabase Single GENSHU ID (`v12.220–v12.222`)**: `src/lib/supabase/{config,client,server,authActions,vaultSync}.ts`, `src/proxy.ts` (`@supabase/ssr` cookie refresh), `supabase/migrations/` (`user_profiles`, `user_vault_snapshots`, `user_entitlements` with strict `auth.uid()` RLS), `src/lib/useAuthSession.ts` (Supabase-first with legacy fallback), `/login` (`LoginScreenClient.tsx`) & `AccountCloudDialog.tsx` (Google / Apple / Email Magic Link + RLS vault backup/restore + 2-step `DELETE /api/account/delete` for Apple 5.1.1(v) compliance).
- **Unified Navigation & Lexicon**: All 7 page types converge on `src/components/layout/SiteMasthead.tsx`; `src/lib/data/siteWideLexiconDB.ts` provides FNV-1a anti-echo Song-editorial copy rotation plus `TRANSIT_TENSION_PROFILES` (`微幅波動 / 變動提醒 / 轉折高峰`) and `PLAIN_TERM_GLOSSARY`.
- **SEO × GEO & Ad Compliance**: `robots.ts` whitelists AI search bots, `sitemap.ts` publishes the canonical `zh-Hant` URL set recorded in L0 [`docs/PROJECT_STATE.generated.md`](./PROJECT_STATE.generated.md) (including 78 `/tarot-app/cards/[cardId]` pages), `/llms.txt` & `/llms-full.txt` expose structured machine-readable manifests, and `docs/APP_STORE_COMPLIANCE.md` Section 4 governs ad-safe copy.

---

## 9. Parent–Child Single Source of Truth (SSOT) & SEO/GEO Sync Contract (`v12.241`)

To prevent future drift between the flagship main app (`GENSHU · 玄樞`) and standalone child apps (`GENSHU | TAROT` at `/tarot-app` and future vertical apps), all routing, metadata, sitemap, crawler, and GEO endpoints follow one strict SSOT registry:

1. **Single Registry (`src/lib/seoRoutes.ts`)**:
   - `SITE_URL` & `SITE_RELEASE_LASTMOD`: Canonical domain and deterministic release date (never hardcode `SITE_ORIGIN` or `new Date()` in `sitemap.ts`, `robots.ts`, `llms.txt`, or `llms-full.txt`).
   - `STUDIO_ROUTES`: All 20 flagship modules.
   - `STANDALONE_CHILD_APPS`: Every standalone child PWA (starting with `tarot-app`) with canonical path, title, description, keywords, priority, and GEO FAQs.
   - `buildTarotAppJsonLd()` & `buildTarotCardJsonLd()`: Centralized Schema.org JSON-LD builders (`WebApplication`, `Article`, `DefinedTerm`, `FAQPage`, `BreadcrumbList`).
2. **Automatic Consumers**:
   - `src/app/sitemap.ts` automatically emits all core routes, `STANDALONE_CHILD_APPS`, `STUDIO_ROUTES`, and all 78 pre-rendered `/tarot-app/cards/[cardId]` pages with `zh-Hant`, `zh-TW`, and `x-default` alternates.
   - `src/app/robots.ts` explicitly allows `/`, `/tarot-app`, `/llms.txt`, `/llms-full.txt`, and `/api/mcp` for both general and AI search crawlers.
   - `src/app/llms.txt/route.ts` and `src/app/llms-full.txt/route.ts` dynamically read `SITE_URL`, `STANDALONE_CHILD_APPS`, `STUDIO_ROUTES`, and `TAROT_78_DECK`.
3. **CI / Pre-Release Guard (`npm run sync:audit`)**:
   - `scripts/audit-architecture-sync.mjs` runs inside `npm run verify` (`kb:audit && tarot:audit && sync:audit && test:engines && typecheck`) and fails immediately if any SSOT export, consumer link, 78/78 practice DB entry, 36/36 Golden Dawn Decan entry, Zero-Emoji rule, or Zero Open-Source Attribution rule drifts.
