---
name: mingli-unified
description: >-
  GENSHU · 玄樞 (repo mingli-studio) unified full-stack deterministic metaphysics engineering & product skill (v6.0.0).
  Covers 10 East-West systems (BaZi Nine Classics + 4-Factor BAZI_SIHE + 60 Jiazi + 120 Qiongtong + 120 Sanming Rishi + 12 Life Stages,
  Zi Wei Dou Shu via iztro + 36 Classical Verses + 48 Northern Flying SiHua + Classical Small Limit, Kangxi 5-Grid Nameology + Dual-Axis WuXing,
  Qimen Dunjia 81 Patterns, Xuan Kong Flying Stars + BaZhai + Yijing Yangzhai 64-Gua, Da Liu Ren 12 Generals + Jingfang LiuYao + Meihua Yishu + Heluo Lishu,
  NASA VSOP87 Western Astrology + Live Retrograde Radar + Qizheng Siyu + Astrocartography ACG + 36 Decans + 15 Behenian Stars,
  Human Design 4-Arrow Variables + 64 Gene Keys + Live Transits, Vedic Jyotish 27 Nakshatra + Panchangam/D9/Sade Sati + Vimshottari Mahadasha/Antardasha,
  78-Card Rider-Waite-Smith Tarot v7.8 with 3-Axis Pictorial Interaction, Standalone GENSHU | TAROT (/tarot-app), 78-Card Yes/No-Timing DB & 3D Kabbalah Tree of Life + Shem 72,
  24 Elder Futhark Runes + Bindrune & Crystal Studio, Calibrated 3-Lens East-West Compatibility, and Computational Metaphysics Living-Chart v2.0).
  Enforces zero-LLM deterministic engine-first calculation, Human Operating Manual positioning, 6x10 cross-system verification,
  MCP 2026-07-28 unified tool execution, server-backed /api/kb delivery, Supabase Single-ID Auth + RLS vault sync, CIS v7.5 Tri-Ground visual purity, and automated regression + tarot:audit + Playwright E2E checks.
metadata:
  version: "6.0.0"
---

# GENSHU Unified Skill v6.0.0 (GENSHU · 玄樞・東西十脈確定性命理架構指南)

> Complete codebase atlas, 3-tier top-level + 20-page ownership matrix, modular `types/` & panel structure, and hard-won gotchas: see [`docs/README.md`](../../docs/README.md), [`docs/AI_DEVELOPER_GUIDE.md`](../../docs/AI_DEVELOPER_GUIDE.md), [`docs/TAROT_APP_ARCHITECTURE.md`](../../docs/TAROT_APP_ARCHITECTURE.md), and [`AGENTS.md`](../../AGENTS.md).

## 1. Core Product & Engineering Principles

1. **Zero-LLM Deterministic Calculation First**:
   - Never hand-calculate pillars, solar terms, Zi Wei stars, planetary longitudes, LiuYao NaJia, or Tarot spreads in prose, and **never** reintroduce external LLM wrappers (`/api/consult` and `OPENAI_API_KEY` are sunset).
   - Always execute the pure deterministic TypeScript engines (`src/lib/engines/*`, zero DOM/network calls) or stateless APIs (`src/app/api/*`, 18 endpoints guarded by `src/lib/apiGuard.ts`, plus `src/proxy.ts` & `/auth/callback`).
2. **Single Source of Truth for Knowledge Bases & Types**:
   - All classical and vernacular databases live in `src/lib/data/` (live module counts and sizes in `src/lib/data/kbManifest.generated.ts`, audited via `npm run kb:audit`, synced from GitHub via `npm run kb:sync`).
   - Never hand-edit `*.generated.ts`; add newly verified repos to `CURATED_REPOS` in `scripts/sync-knowledge-db.mjs`.
   - Shared domain types are modularized under `src/lib/types/{core,eastern,western,tarotRunes,synthesis}.ts` and re-exported through `src/lib/types.ts`.
   - Keep `GlossaryModal.tsx` and `src/components/common/glossary/*` decoupled from static DB bundles via `GET /api/kb` (`?section=...` / `?q=...`) and `import type` contracts (`src/lib/kbApiTypes.ts`).
3. **Human Operating Manual & Anti-Determinism Editorial Voice**:
   - Ground user-facing framing in `src/lib/brand.ts`（「人類原廠使用說明書」）：highlight **東西共通天賦（高共識）× 跨脈張力修煉題（心靈成長）**, **明牌優勢 × 結構硬傷 × 客觀直斷結論**, and concrete 48-hour / weekly actions.
   - Maintain transparent calculation conventions (`src/lib/conventions.ts`) and surface `BAZI_SIHE` 4-factor consensus/divergence (`baziSiheEngine.ts`) with constructive reframing.
   - Ethical & localization guardrails: never predict death or emit fatalistic intimidation copy, never leak raw code/developer variables or pictorial emojis (`src/`), always convert `lunar-typescript` outputs with `toTraditionalDaoistText()` before scoring, and anchor zodiac strictly to LiChun (`yearZhi`).
4. **Tarot Architecture & Lineage Guardrails**:
   - **Tarot (`tarot78DB.ts` & `tarotEngine.ts`)**: Grounded in 78-card Rider-Waite-Smith (`A.E. Waite 1910 Pictorial Key` `classicalEssence` on all 78 cards) with 4-tier non-conflicting lineage:
     - Tier 1 (All 10 spreads): 1910 Waite *Pictorial Key* + Golden Dawn single-card astrology/Decans/Kabbalah.
     - Tier 2 (Multi-card spreads): 1909 Pamela Colman Smith verified 3-axis Pictorial Interaction (`gaze × bodyFacing × itemSide`, split-vector, item handoff, 180° reversal mirroring).
     - Tier 3 (Strictly 3 geometric spreads only): Golden Dawn *Book T* Elemental Dignities (`three_time`, `simple_cross`, `choice_two`).
     - Tier 4 (Independent modern balance): Whole-spread missing elements (Pollack/Greer/Wen), Jungian Light/Shadow archetypes, 1–10 numerology, and isolated East-West Five-Element reference.
     - Spread balance guardrails: Main Spread `>= 85%`, Hidden Shadow/Quintessence `<= 15%`, Clarifiers `<= 1` per reading.
     - **Standalone `GENSHU | TAROT` (`/tarot-app`, `src/features/tarot/`)**: 100% client-side offline deterministic engine (zero `/api/tarot` dependency), non-intimidating editorial voice (traditional `吉凶` terms allowed when objective and constructive; zero fear-mongering doom claims), Elemental Dignity explicitly framed as a 4th-tier auxiliary lens, 78-card `tarotYesNoTimingDB.ts`, and 132-question zero-boilerplate quiz bank audited via `npm run tarot:audit`.
5. **3-Tier Entry × Six-Layer 20-Page SSG Architecture & Dual-Audience Experience**:
   - All 20 canonical studio modules (`/[module]` in `src/lib/seoRoutes.ts`) alongside 3-tier top-level routes (`/` Product Intro × `/home` APP Home × `/brand` Brand Book), standalone `/tarot-app`, `/login`, and `/privacy`・`/terms`・`/support` are organized with strictly disjoint 5-slot mobile bottom dock + drawer routing (Test #28) and legacy `/?tab=` redirect compatibility.
   - Support seamless switching between **白話探索模式（Explorer）** and **專業命理師模式（Pro Workbench）** (full classical citations, `BAZI_SIHE` badges, local privacy client vault, Markdown/JSON/branded print report exports, AI-ready prompt export via `/api/mcp-export`, and MCP 2026 spec copy).
   - Always surface consistent **Time-Precision Degradation Notices** (`unknownTime: true`) and historical DST / Shichen boundary guards (`trueSolarTime.ts`).

## 2. Design System Standards (CIS v7.5 · 純淨三大官方基底 × 宣紙／松煙雙極系統)

- **Tri-Ground & Script Purity**: Preserve exact Enso-Taiji geometry across the 3 official grounds (Flagship Celadon `#3A6D66`, Print White `#FFFFFF`, Obsidian Gold `#141311`); use pure Latin `GENSHU` (`scriptMode="latin-only"`) WITHOUT Chinese `玄樞` for Tarot and Western metaphysical artifacts. Never expose raw Pantone/WCAG/hex VI spec tables on consumer-facing pages.
- **Dual Theme Fidelity**: Surfaces, borders, and Song Five-Kiln mineral pigments maintain clear contrast in both Yang (`宣紙古韻`, `#e3dcd0` canvas) and Yin (`.theme-ink 松煙玄玉`, `#11100e` canvas) via semantic CSS variables (`src/app/globals.css` & `src/lib/palette.ts`). Never hardcode Tailwind rainbow palette classes or drop shadows (`--shadow-card: none`). Enforce CIS v6.3 `>= 11.5px` typography floor.
- **3-Tier Mineral Tag System (`src/app/globals.css`)**:
  - `.tag-verdict` + `.pill-*`: Headline status bookmark with `2.5px` left mineral pigment spine.
  - `.tag-slip`: Crisp `6px` Song/Ming book-slip chip for `#keywords`, ShenSha, citations, and audit chips.
  - `.tag-metric`: `tabular-nums` precision score badge (`71/100`, `92分`, `78%`).
- **Editorial Reading Typography**:
  - Use `.editorial-prose` for long-form analysis paragraphs and `.editorial-callout` (`.callout-jade` / `.callout-cinnabar` / `.callout-gold` / `.callout-indigo`) for structured Pros/Cons/Verdict/SOP annotations.
  - Upright Classical Chinese serif typography (`blockquote` never italic); zero pictorial emojis across `src/`.

## 3. REST, Auth & MCP APIs (18 Endpoints + `/auth/callback`) & Verification Gates

- **REST & MCP APIs (`src/app/api/`)**:
  - `POST /api/analyze` — Unified 10-System Analysis (`bazi` + `siheAudit`, `ziwei`, `nameology`, `natalChart` + live transits/retrograde/Qizheng/ACG, `humanDesign` + 4-arrow variables, `qimen`, `fengShui`, `vedic` + Panchangam/D9/Sade Sati/Vimshottari, `numerology` + 4 Pinnacles/Karmic Debt, `runes`, `tarot`, `crossVerification` v2.0 6×10 matrix, `personalProfile` 6 topics, `masterSynthesis`).
  - `POST /api/tarot` — 78-card RWS cryptographic/physical spread reading with 4-tier lineage + 3-axis pictorial interaction.
  - `POST /api/liuyao` — Jingfang Eight Palaces NaJia LiuYao (`coins` / `numbers` / `time`).
  - `POST /api/compat-timing` — Calibrated 3-lens dual compatibility (BaZi + ZiWei 48 SiHua + Western 7-planet 28-pair Synastry) & personalized auspicious timing.
  - `GET /api/kb` — Server-side unified knowledge base search (`?q=...&limit=...`), encyclopedia section loading (`?section=...`), canon book loading (`?section=canons&book=...`), and manifest/stats.
  - `GET / POST /api/mcp` — MCP `2026-07-28` discovery manifest & JSON-RPC 2.0 deterministic tool executor (**11 tools**, including `mingli_ziwei_stress_heatmap` and `mingli_pattern_catalog`; contract in `docs/API_AND_MCP_CONTRACT.md`).
  - `POST /api/mcp-export` — Structured Markdown / JSON chart dossier formatted for external AI assistants (`aiChartExportEngine.ts`).
  - `POST /api/push/subscribe` — Daily 15-second EMA micro-calibration push notification subscription.
  - `GET /api/health` — Production health check (brand, DB module count, conventions count, MCP readiness).
  - `POST /api/checkout` — Commercial tier checkout skeleton (`free` / `pro` / `master`) for Apple IAP / Google Play Billing (native) and Stripe / ECPay (web).
  - `GET /auth/callback` & `DELETE /api/account/delete` & `GET /api/supabase/health` — Supabase Auth PKCE exchange (`@supabase/ssr`), Apple 5.1.1(v) permanent cascade account deletion (`SUPABASE_SECRET_KEY`), and read-only cloud health check.
  - `POST /api/webhooks/stripe` — Verified Stripe subscription webhook handler.
  - `/api/auth/google` · `/callback` · `/session` · `/logout` & `/api/cloud/backup` — Legacy Google OAuth/Drive fallback endpoints (redirects to `/login` when Supabase is active and legacy Google env vars are removed).
- **Required Verification Pipeline Before Every Release (Node.js >= 22.0.0)**:
  1. `npm run tarot:audit` — Audits 78-card `tarotYesNoTimingDB.ts`, 0 invalid card IDs, 0 repeated distractor suffixes, and balanced option length across all 132 quiz questions.
  2. `npm run sync:audit` — Audits parent-child SSOT (`seoRoutes.ts` -> `sitemap`/`robots`/`llms*.txt`), `/tarot-app` + 78 static card pages, 78/78 practice DB, 36/36 Decans, Zero-Emoji, Zero Open-Source Attribution, and Zero Doc-Drift.
  3. `npm run verify` — Runs `kb:audit` + `tarot:audit` + `sync:audit` + all 5 `test:engines` suites (engines, living-chart, API/routes, CIS/layer/doc-drift guards, golden benchmark & 100-chart fuzz) + `tsc --noEmit`.
  4. `npm run build` — Next.js 16 Turbopack production build & static route bundle verification.
  5. `npm run test:e2e` — Playwright Chromium 20-route browser smoke suite across Desktop/Mobile × Yang/Yin (0 errors, 0 hydration warnings, 0 horizontal overflow).
