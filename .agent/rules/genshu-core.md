---
description: Core always-on Antigravity IDE rules for GENSHU · 玄樞 (mingli-studio).
---

# GENSHU · 玄樞 — Always-On Agent Rules

1. **Read Before Editing**: Load `AGENTS.md` and select the matching Skill Bundle in `.agent/CATALOG.md` before modifying code.
2. **Zero-LLM Deterministic Core**: Never introduce external LLM calls or `Math.random()` inside `src/lib/engines/`.
3. **Clean Layer DAG & Categorized Topology (Test #66)**: `src/lib/data/` -> `src/lib/utils/` (`mathCore`, `astroCore`, `ganZhiCore`, `organicSvgStroke`) -> `src/lib/engines/` (+ `living-chart/`) & `src/lib/renderers/` -> `src/app/api/` & `src/components/` -> `src/app/`. Keep `src/lib/{data,utils,engines,types}` 100% DOM-free for future `packages/core` extraction.
4. **Reuse Shared Primitives**: Always import `clamp`, `round1–3`, `fnv1a32`, `mulberry32` from `src/lib/utils/mathCore.ts`, `norm360` / `ZODIAC_SIGNS` from `astroCore.ts`, and `STEMS` / `BRANCHES` / `computeTenGod` from `ganZhiCore.ts` instead of duplicating local helpers.
5. **3-Tier IA, LazyMotion Strict & Editorial Purity**: Preserve the 3-tier top-level separation (`/` Product Intro × `/home` APP Home × `/brand` Brand Book). Always import `m` (never `motion`) from `framer-motion` under async `LazyMotion (domMax, strict)`. **CIS v7.2, Tri-Ground Official LOGO, Dual-Lens & Editorial Purity**: Enforce `BRAND_CIS.md` CIS v7.2 (Celadon `#3A6D66` / White `#FFFFFF` / Obsidian `#161513` official grounds + `resolvePageLogoColorway()` 7-glaze system + Proposal 01 `GENSHU | 玄樞` lockup), use semantic CSS tokens only (no Tailwind rainbow hues, no drop shadows), respect cross-page Dual-Lens (`ReadingLensToggle`) and collapsible `ProgressiveDrawer` patterns for dense panels, zero pictorial emojis in `src/` (Test #62), zero `不是……而是……` / `並非……而是……` template loops, and zero `overflow-x-auto` studio feature menus (Test #70).
6. **Single Source of Truth & Official Domain**: Canonical production URL is `https://www.genshu.app` (never hardcode `mingli-studio.vercel.app`). Refresh `kbManifest.generated.ts` via `node scripts/sync-knowledge-db.mjs --manifest-only` (never hand-edit `*.generated.ts`). Sync `CHANGELOG.md` and affected internal docs on every release.
7. **Mandatory Gates**: Pass `npm run kb:audit`, `npm run typecheck`, and `npm run verify` (plus `npm run build && npm run test:e2e` on UI/route changes) before claiming completion.
