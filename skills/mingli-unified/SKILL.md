---
name: mingli-unified
description: >-
  MingLi Studio (天機玄樞) unified full-stack metaphysics engineering & product skill (v4.0.0).
  Covers 10 East-West systems (BaZi Nine Classics + 4-Factor BAZI_SIHE + 60 Jiazi + 120 Qiongtong + 120 Sanming Rishi + 12 Life Stages,
  Zi Wei Dou Shu via iztro + 36 Classical Verses + 48 Northern Flying SiHua, Kangxi 5-Grid Nameology, Qimen Dunjia 81 Patterns,
  Xuan Kong Flying Stars + BaZhai + Yijing Yangzhai 64-Gua, Da Liu Ren 12 Generals + Jingfang LiuYao + Meihua Yishu,
  NASA VSOP87 Western Astrology + Live Retrograde Radar + Qizheng Siyu + Astrocartography ACG + 36 Decans + 15 Behenian Stars,
  Human Design 4-Arrow Variables + 64 Gene Keys, Vedic Jyotish 27 Nakshatra + Panchangam/D9/Sade Sati + Vimshottari Mahadasha/Antardasha,
  78-Card Rider-Waite-Smith Tarot v7.8 with 3-Axis Pictorial Interaction & 3D Kabbalah Tree of Life,
  24 Elder Futhark Runes + Bindrune & Crystal Studio, and Calibrated 3-Lens East-West Compatibility).
  Enforces deterministic engine-first calculation, Human Operating Manual positioning, 6x10 cross-system verification,
  MCP 2026-07-28 unified tool execution, server-backed /api/kb delivery, and automated 83-test modular regression + 55-DB KB integrity checks.
metadata:
  version: "4.0.0"
---

# MingLi Unified Skill v4.0.0 (天機玄樞・東西十脈全能命理架構指南)

> Full codebase atlas, 19-page ownership matrix, and hard-won gotchas: see [`docs/AI_DEVELOPER_GUIDE.md`](../../docs/AI_DEVELOPER_GUIDE.md) and [`AGENTS.md`](../../AGENTS.md).

## 1. Core Product & Engineering Principles

1. **Deterministic Calculation First**: Never hand-calculate pillars, solar terms, Zi Wei stars, planetary longitudes, LiuYao NaJia, or Tarot spreads in prose. Always execute the deterministic TypeScript engines (`src/lib/engines/*`, 57 deterministic engines + `index.ts`) or stateless APIs (`/api/analyze`, `/api/tarot`, `/api/liuyao`, `/api/compat-timing`, `/api/kb`, `/api/mcp`, `/api/mcp-export`, `/api/push/subscribe`, `/api/health`, `/api/checkout`).
2. **Single Source of Truth for Knowledge Bases**:
   - All classical and vernacular databases live in `src/lib/data/` (57 files: 55 audited classical & narrative modules `1,786.5 KB / 26,777 lines` + `kbManifest.generated.ts` + `index.ts`) and are audited via `npm run kb:audit` (`scripts/sync-knowledge-db.mjs --audit-only`) and synced live from GitHub via `npm run kb:sync`.
   - Never hand-edit `*.generated.ts`; add newly verified repos to `CURATED_REPOS` in `scripts/sync-knowledge-db.mjs`.
   - Never cite dead/404 GitHub repositories; only cite repos verified live in `githubResearchCatalog.generated.ts`.
   - Keep `GlossaryModal.tsx` decoupled from static DB bundles via `GET /api/kb` (`?section=...` / `?q=...`) and `import type` contracts (`src/lib/kbApiTypes.ts`).
3. **Human Operating Manual & Anti-Determinism Editorial Voice**:
   - Ground user-facing framing in `src/lib/brand.ts`（「人類原廠使用說明書」）：highlight **東西共通天賦（高共識）× 跨脈張力修煉題（心靈成長）**, **明牌優勢 × 結構硬傷 × 客觀直斷結論**, and concrete 48-hour / weekly actions.
   - Maintain transparent calculation conventions (`src/lib/conventions.ts`) and surface `BAZI_SIHE` 4-factor consensus/divergence (`baziSiheEngine.ts`) with constructive reframing.
   - Ethical boundaries: never predict death, never emit fatalistic intimidation copy, never leak raw code/developer variables.
4. **Tarot Architecture & Lineage Guardrails**:
   - **Tarot (`tarot78DB.ts` & `tarotEngine.ts`)**: Grounded in 78-card Rider-Waite-Smith (`A.E. Waite 1910 Pictorial Key` `classicalEssence` on all 78 cards) with 4-tier non-conflicting lineage:
     - Tier 1 (All 10 spreads): 1910 Waite *Pictorial Key* + Golden Dawn single-card astrology/Decans/Kabbalah.
     - Tier 2 (Multi-card spreads): 1909 Pamela Colman Smith verified 3-axis Pictorial Interaction (`gaze × bodyFacing × itemSide`, split-vector, item handoff, 180° reversal mirroring).
     - Tier 3 (Strictly 3 geometric spreads only): Golden Dawn *Book T* Elemental Dignities (`three_time`, `simple_cross`, `choice_two`).
     - Tier 4 (Independent modern balance): Whole-spread missing elements (Pollack/Greer/Wen), Jungian Light/Shadow archetypes, 1–10 numerology, and isolated East-West Five-Element reference.
     - Spread balance guardrails: Main Spread `>= 85%`, Hidden Shadow/Quintessence `<= 15%`, Clarifiers `<= 1` per reading.
5. **Four-Layer Navigation & Dual-Audience Experience**:
   - All 11 functional modules are organized into 4 brand-aligned layers (`01 原廠總覽・十脈論證` / `02 東方五脈・原典精算` / `03 西方五脈・星曆覺察` / `04 行運占決・合盤工坊`) with synced URL `?tab=` deep links.
   - Support seamless switching between **白話探索模式（Explorer）** and **專業命理師模式（Pro Workbench）** (full classical citations, `BAZI_SIHE` badges, client CRM, Markdown/JSON/branded print report exports, AI-ready prompt export, and MCP 2026 spec copy).
   - Always surface consistent **Time-Precision Degradation Notices** (`unknownTime: true`) and historical DST / Shichen boundary guards (`trueSolarTime.ts`).

## 2. Design System Standards (新東方當代策展美學 · 月白宣紙 × 玄玉夜覽)

- **Dual Theme Fidelity**: Surfaces, borders, and mineral pigments maintain clear contrast in both Day (`月白宣紙`, `#f7f4ee`) and Night (`.theme-ink 玄玉夜覽`, `#0f0e0d`) via semantic CSS variables (`src/app/globals.css`).
- **3-Tier Mineral Tag System (`src/app/globals.css`)**:
  - `.tag-verdict` + `.pill-*`: Headline status bookmark with `2.5px` left mineral pigment spine.
  - `.tag-slip`: Crisp `6px` Song/Ming book-slip chip for `#keywords`, ShenSha, citations, and audit chips.
  - `.tag-metric`: `tabular-nums` precision score badge (`71/100`, `92分`, `78%`).
- **Editorial Reading Typography**:
  - Use `.editorial-prose` for long-form analysis paragraphs and `.editorial-callout` (`.callout-jade` / `.callout-cinnabar` / `.callout-gold` / `.callout-indigo`) for structured Pros/Cons/Verdict/SOP annotations.
  - Upright Classical Chinese serif typography (`blockquote` never italic).

## 3. API / MCP Endpoints & Verification Commands

- **REST & MCP APIs (9 endpoints)**:
  - `POST /api/analyze` — Unified 10-System Analysis (`bazi` + `siheAudit`, `ziwei`, `nameology`, `natalChart` + live transits/retrograde/Qizheng/ACG, `humanDesign` + 4-arrow variables, `qimen`, `fengShui`, `vedic` + Panchangam/D9/Sade Sati/Vimshottari, `numerology` + 4 Pinnacles/Karmic Debt, `runes`, `tarot`, `crossVerification` v2.0 6×10 matrix, `personalProfile` 6 topics, `masterSynthesis`).
  - `POST /api/tarot` — 78-card RWS cryptographic/physical spread reading with 4-tier lineage + 3-axis pictorial interaction.
  - `POST /api/liuyao` — Jingfang Eight Palaces NaJia LiuYao (`coins` / `numbers` / `time`).
  - `POST /api/compat-timing` — Calibrated 3-lens dual compatibility (BaZi + ZiWei 48 SiHua + Western 7-planet 28-pair Synastry) & 7-day personalized auspicious timing.
  - `POST /api/consult` — Chart-grounded 1-on-1 consultation endpoint (local 9-system engine + optional OpenAI with 12s timeout).
  - `GET /api/kb` — Server-side unified knowledge base search (`?q=...&limit=...`), encyclopedia section loading (`?section=...`), canon book loading (`?section=canons&book=...`), and manifest/stats.
  - `GET / POST /api/mcp` — MCP `2026-07-28` discovery manifest & JSON-RPC 2.0 executor (`6` canonical deterministic tools).
  - `GET /api/health` — Production health check (brand, DB module count, conventions count, MCP readiness).
  - `POST /api/checkout` — Commercial tier activation (`free` / `pro` / `master`) for Stripe / ECPay / Binance Pay.
- **Required Verification Pipeline Before Every Release (Node.js >= 22.0.0)**:
  1. `npm run verify` — Runs `kb:audit` (44 classical & narrative DBs) + `test:engines` (35/35 deterministic regression tests) + `tsc --noEmit`.
  2. `npm run build` — Next.js 16 Turbopack production build & route bundle verification (automated via `.github/workflows/ci.yml`).
  3. *(Recommended for UI changes)* Visually check Day & Night themes and mobile responsive layout in the browser.
