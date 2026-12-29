# GENSHU · 玄樞 — Live Project State Snapshot (Auto-Generated)

> **DO NOT HAND-EDIT.** Generated automatically by `npm run docs:sync` (`scripts/sync-docs.mjs`) and enforced by `npm run sync:audit`.
> **AI Onboarding Step 1**: Read this file first for 100% accurate live counts, routes, APIs, and module trees, then read `AGENTS.md` for hard invariants and `.agent/CATALOG.md` for task-specific skills.

## 1. Live Ground-Truth Metrics

| Metric | Live Value | Source of Truth |
| :--- | :--- | :--- |
| **Package Version / SW Cache** | `12.422.0` (`v12.422`) / `v83` | `package.json` · `public/sw.js` |
| **SEO Release Timestamp** | `2026-12-29T00:00:00.000Z` | `src/lib/seoRoutes.ts` (`SITE_RELEASE_LASTMOD`) |
| **Audited Classical & Narrative DBs** | **118 modules** (`4216.2 KB` / `64,857 lines`) | `src/lib/data/kbManifest.generated.ts` |
| **Deterministic Engine Modules** | **104 files** | `src/lib/engines/**/*.ts` |
| **Serverless API Endpoints** | **21 routes** (+ `/auth/callback`) | `src/app/api/**/route.ts` |
| **MCP JSON-RPC Tools** | **11 tools** | `src/lib/mcp/manifest.ts` (`MCP_TOOLS_MANIFEST`) |
| **Canonical Studio Modules** | **20 modules** · **20 hall icons** | `src/lib/seoRoutes.ts` (`STUDIO_ROUTES`) · `src/components/brand/GenshuHallIcons.tsx` |
| **Standalone Child Apps** | **1 PWA** (`/tarot-app`) | `src/lib/seoRoutes.ts` (`STANDALONE_CHILD_APPS`) |
| **Static Tarot Card SEO Pages** | **78 pages** (`/tarot-app/cards/[cardId]`) | `src/app/tarot-app/cards/[cardId]/page.tsx` |
| **Static Wiki Article Pages** | **137 pages** (`/wiki/[slug]`: patterns 83 + stars 14 + palaces 12 + mansions 28) | `src/lib/wikiArticles.ts` |
| **Total Sitemap Public Routes** | **248 URLs** (core 12 + studio 20 + child 1 + cards 78 + wiki 137) | `src/app/sitemap.ts` |
| **Tarot Academy Handcrafted Quiz** | **132 questions** · **36 Golden Dawn Decans** | `academyQuizDB.ts` · `goldenDawnDecansDB.ts` |
| **Curated Static Assets** | **78** Tarot JPGs · **4** AI Audio MP3s · **81** Mascot SVGs · **18** Emblem SVGs | `public/tarot/` · `public/mascot/` |
| **Agent Skills & Test Suites** | **15 skills** · **5 modular test suites (37 tests) + story helper** | `skills/*/SKILL.md` · `scripts/tests/*.mjs` |

## 2. Mandatory Verification & Release Commands (`package.json`)

- `npm run release` → `node scripts/release-bump.mjs`
- `npm run verify` → `node scripts/verify.mjs`
- `npm run docs:sync` → `node scripts/sync-docs.mjs`
- `npm run kb:audit` → `node scripts/sync-knowledge-db.mjs --audit-only`
- `npm run tarot:audit` → `node scripts/audit-tarot-quiz.mjs`
- `npm run sync:audit` → `node scripts/audit-architecture-sync.mjs`
- `npm run test:e2e` → `node --experimental-strip-types scripts/smoke-e2e.mjs`

## 3. Standalone Child Apps & Canonical Studio Routes (`src/lib/seoRoutes.ts`)

- **Child PWAs**: `/tarot-app` (GENSHU | TAROT 玄樞塔羅)
- **Flagship 20 Modules**: `/overview` (原廠總論) · `/cross` (十脈交叉論證) · `/personal` (個人原廠剖析) · `/living-chart` (活盤實驗室) · `/bazi` (子平八字排盤) · `/ziwei` (紫微斗數命盤) · `/iching` (易經八卦・梅花易數) · `/natal` (西洋本命星盤) · `/humandesign` (人類圖・基因天命) · `/kabbalah` (卡巴拉生命之樹) · `/tarot` (偉特塔羅占卜) · `/runes` (北歐盧恩符文) · `/liuyao` (京房六爻納甲) · `/kline` (人生運勢 K 線) · `/timing` (專屬擇吉日曆) · `/compat` (雙人合盤工坊) · `/tools` (奇門・六壬・玄空羅盤) · `/crystal` (開運水晶工坊) · `/bindrune` (合成符文工坊) · `/naming` (康熙命名工坊)

## 4. Active Standalone Tarot Module Tree (`src/features/tarot/`)

- `src/features/tarot/core/` (12): `academyCurriculumDB.ts`, `academyQuizDB.ts`, `achievements.ts`, `flashcardSRS.ts`, `goldenDawnDecansDB.ts`, `index.ts`, `lunarRitual.ts`, `quiz/scenarioAndComboBank.ts`, `quiz/symbolPositionCourtBank.ts`, `quiz/tripleIntruderAndSprint.ts`, `quiz/typesAndGuides.ts`, `tarotAffirmationShadowDB.ts`
- `src/features/tarot/platform/` (4): `capacitorBridge.ts`, `soundscapeEngine.ts`, `types.ts`, `webAdapter.ts`
- `src/features/tarot/brand/` (2): `TarotLogo.tsx`, `TarotSplashLoader.tsx`
- `src/features/tarot/views/` (11): `AcademyResourcesLab.tsx`, `AcademyView.tsx`, `AchievementsSection.tsx`, `AtlasView.tsx`, `FlashcardLabSection.tsx`, `JournalView.tsx`, `LightningQuizPanel.tsx`, `ReversedNineVisualSection.tsx`, `SettingsDrawer.tsx`, `TodayView.tsx`, `TripleSpreadQuizPanel.tsx`
- `src/features/tarot/components/` (6): `CardComparisonPanel.tsx`, `GoldenDawnDecanLab.tsx`, `InteractiveCardFan.tsx`, `PhysicalReadingLoggerPanel.tsx`, `QuickYesNoOracleCard.tsx`, `TarotMascotCompanion.tsx`
- `src/features/tarot/app/` (4): `AppSwitcherMenu.tsx`, `standaloneConfig.ts`, `TarotAppShell.tsx`, `TarotProvider.tsx`

## 5. Active Serverless API Endpoints (`src/app/api/`)

- `/api/account/delete`
- `/api/analyze`
- `/api/auth/google`
- `/api/auth/google/callback`
- `/api/auth/logout`
- `/api/auth/session`
- `/api/checkout`
- `/api/cloud/backup`
- `/api/compat-timing`
- `/api/health`
- `/api/kb`
- `/api/liuyao`
- `/api/mcp`
- `/api/mcp-export`
- `/api/push/subscribe`
- `/api/story/admin/chapters`
- `/api/supabase/health`
- `/api/tarot`
- `/api/webhooks/newebpay`
- `/api/webhooks/newebpay/return`
- `/api/webhooks/stripe`

## 6. Active Agent Skills & Test Suites

- **Skills (15)**: `cis-editorial-design`, `context-mode-hygiene`, `cross-tradition-dialectics`, `design-engineering-motion`, `geo-mcp-and-pwa`, `i18n-and-offline-storage`, `metaphysics-algorithms`, `mingli-unified`, `mobile-ux-and-a11y`, `monorepo-and-monetization`, `playwright-e2e-and-tdd`, `react-nextjs-perf`, `security-csp-and-a11y`, `surgical-tdd-workflow`, `svg-craft`
- **Test Suites (5 run + 1 helper)**: `scripts/tests/01-classic-engines.mjs`, `scripts/tests/02-living-chart.mjs`, `scripts/tests/03-api-and-routes.mjs`, `scripts/tests/04-editorial-guards.mjs`, `scripts/tests/05-golden-and-fuzz.mjs`, `scripts/tests/06-story-parser.mjs`

## 7. Five-Layer Documentation Map (L0–L4)

- **L0 · Auto-Generated Live Snapshots (Never Hand-Edit)**: `docs/PROJECT_STATE.generated.md`, `src/lib/data/kbManifest.generated.ts`
- **L1 · AI Entry Contracts & Guardrails**: `AGENTS.md`, `GEMINI.md`, `.cursor/rules/genshu-core.mdc`, `.agent/rules/genshu-core.md`, `.agent/CATALOG.md`, `docs/AGENT_ROUTING.md`, `CONTRIBUTING.md`, `docs/README.md`
- **L2 · System & Module Architecture**: `ARCHITECTURE.md`, `docs/AI_DEVELOPER_GUIDE.md`, `docs/TAROT_APP_ARCHITECTURE.md`, `docs/ALGORITHM_SPEC_ATLAS.md`, `docs/NARRATIVE_AND_CONFLICT_ARCHITECTURE.md`, `docs/MASCOT_COMPANION_AND_RITUAL_SYSTEM.md`, `docs/CONTENT_AND_COPY_ARCHITECTURE.md`, `docs/SCORING_AND_CROSS_VERIFICATION.md`, `docs/API_AND_MCP_CONTRACT.md`, `docs/LEXICON_TAXONOMY_108.md`, `docs/FRONTEND_ROUTES_AND_PERSISTENCE.md`, `docs/TESTING_AND_BENCHMARKS.md`, `docs/SCORE_THRESHOLDS.md`, `docs/DATABASE_ROADMAP.md`, `docs/DEVIATIONS.md`, `docs/WORKFLOW_AUDIT_RAG.md`
- **L3 · Computational & Mathematical Research (Stable)**: `docs/LIVING_CHART_THEORY_AND_ARCHITECTURE.md`, `docs/COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md`, `docs/MODERN_METAPHYSICS_MATHEMATICAL_THEORY.md`
- **L4 · Brand, Compliance & Commercialization**: `BRAND_CIS.md`, `docs/BRAND_VOICE_AND_TONE.md`, `docs/APP_STORE_COMPLIANCE.md`, `docs/BUSINESS_BLUEPRINT.md`, `docs/PITCH_DECK_SCRIPT.md`, `docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md`, `docs/BRAND_STORY.md`, `docs/BRAND_ASSET_INDEX.md`, `docs/HERO_ASSET_MANIFEST.md`, `docs/AI_SHORT_VIDEO_BLUEPRINT.md`, `docs/SEO_CRAWLER_POLICY_AND_SUBMISSION.md`, `docs/LIVING_CHART_FREE_PRO_SPLIT.md`, `docs/TAROT_PRINT_SPEC.md`, `brand/README.md`, `README.md`
