# AGENTS.md — AI Coding Agent & Brand Consistency Contract (CIS v7.5)

**GENSHU · 玄樞** (`https://www.genshu.app/`, GitHub `AioliaKnight/GENSHU`) is a **zero-LLM, deterministic** East-West metaphysics, classical encyclopedia, and standalone Tarot PWA built with **Next.js 16 (App Router + Turbopack)**, **React 19**, **TypeScript 5.8 (`strict: true`)**, and **Tailwind CSS v4.3**.

> **AI 3-Step Onboarding Protocol (High-Signal, Zero Bloat)**
> 1. **L0 Live Snapshot**: Read [`docs/PROJECT_STATE.generated.md`](./docs/PROJECT_STATE.generated.md) first for 100% live versions, DB/engine/route/quiz counts, and directory trees (never guess or hardcode counts).
> 2. **L1 Hard Invariants**: Read this `AGENTS.md` for non-negotiable guardrails, verification gates, and change routing.
> 3. **L2 Scoped Spec + Skill**: Load only the matching Skill Bundle from [`.agent/CATALOG.md`](./.agent/CATALOG.md) and the single domain spec needed from [`docs/README.md`](./docs/README.md).

## Workflow Subtraction & RAG First (2026-12-23)

- **Retrieve before acting**: run `npm run rag -- "<keywords>"` (BM25 over docs/evidence, returns file:line) before proposing or generating; no hit = say unrecorded, never fabricate from memory.
- **One gate by batch type**: docs/copy-only `npm run verify:fast`; engine/data `npm run verify`; visual/route `npm run gate` (verify+build+e2e) + Yang/Yin screenshots. Screenshots only for visual batches.
- `npm run release` only bumps version + docs:sync (push must include ALL generated files: `package.json`, `src/lib/seoRoutes.ts`, `docs/PROJECT_STATE.generated.md`, `kbManifest.generated.ts`, every AUTO-SYNC doc — partial pushes die in CI sync:audit, 2026-12-24); audits live solely in verify — do not re-run them inside release or report each step separately.

## 0. Operational Boundaries (Always / Ask First / Never)

- **Nested Subtree Contracts**: When editing Tarot or Engines, also load [`src/features/tarot/AGENTS.md`](./src/features/tarot/AGENTS.md) or [`src/lib/engines/AGENTS.md`](./src/lib/engines/AGENTS.md).
- **Always**: Use Context-Mode hygiene (`skills/context-mode-hygiene/SKILL.md`: filter large files via scripts instead of raw dumps >16 KB); log intentional design-vs-code decisions in [`docs/DEVIATIONS.md`](./docs/DEVIATIONS.md); run `npm run verify` before finishing; use `npm run release` on releases so `package.json` (`SSOT`), `SITE_RELEASE_LASTMOD`, `PROJECT_STATE.generated.md`, and all `AUTO-SYNC` living docs stay 100% aligned.
- **Ask First**: Modifying Supabase PostgreSQL RLS migrations (`supabase/migrations/`), subscription pricing/entitlements (`src/lib/entitlements.ts`), public legal copy (`src/lib/legal.ts`), or removing user-facing features/routes.
- **Never**: Commit `.env.local` or secrets; hand-edit `*.generated.ts` / `*.generated.md` or `<!-- AUTO-SYNC:* -->` blocks; introduce external LLM wrappers or `Math.random()` inside core engines; alter test-guarded terminology in `BRAND_CIS.md` or `docs/COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md`.

## 1. Runtime, Verification & Release Commands

- **Required Runtime**: **Node.js >= 22.0.0** (for `node --experimental-strip-types` and `@tailwindcss/oxide`).
- **Verification & Release Gates**:
  ```bash
  npm run verify   # kb:audit -> tarot:audit -> sync:audit -> test:engines (5 suites, 32 tests) -> tsc --noEmit
  npm run release  # Bump package.json SSOT -> update SITE_RELEASE_LASTMOD -> kb:audit -> docs:sync -> sync:audit
  npm run build    # Full Next.js production build & static route verification
  npm run test:e2e # Playwright browser smoke suite (Desktop/Mobile x Yang/Yin)
  ```
- **Offline KB Manifest**: Never hand-edit `src/lib/data/kbManifest.generated.ts`. Run `node scripts/sync-knowledge-db.mjs --manifest-only` after adding/editing local DBs offline (full `npm run kb:sync` requires `GITHUB_TOKEN` or `gh auth`).

## 2. Core Engineering & CIS v7.5 Invariants

1. **Pure Deterministic Core (Zero-LLM)**: All logic in `src/lib/engines/` must be pure TypeScript, deterministic, and DOM/network-free (`packages/core` portability). Never introduce external LLM calls or `Math.random()`. Reuse shared math/astronomy/ganzhi primitives from `src/lib/utils/{mathCore,astroCore,ganZhiCore}.ts`.
2. **Clean Layer DAG (`04-editorial-guards.mjs`)**: Strictly unidirectional `src/lib/data/` -> `src/lib/utils/` -> `src/lib/engines/` (+ `living-chart/`) & `src/lib/renderers/` -> `src/app/api/` & `src/components/` -> `src/app/`. Never import `engines/` inside `data/` or `components/` inside `lib/`.
3. **CIS v7.5 Visual & Tri-Ground Brand Purity**:
   - Use semantic CSS variables from `src/app/globals.css` and `src/lib/palette.ts` (`#e3dcd0` Yang / `#11100e` Yin, `#3c6e67` Ru-Ware Celadon, Song Five-Kiln glazes). Never hardcode Tailwind rainbow hues or drop shadows (`--shadow-card: none`).
   - Preserve original Enso-Taiji geometry (`GENSHU_ENSO_PATH` / `GENSHU_TAIJI_PATH`) and three official grounds (`celadon-ground`, `white`, `obsidian`). Use pure Latin `GENSHU` (`scriptMode="latin-only"`, without Chinese `玄樞`) on Tarot & Western metaphysical artifacts. Never expose internal CIS/VI specs, Pantone codes, hex swatches, or library names (`iztro`, `VSOP87`, `v12.xx`) on consumer UI.
4. **Bundle, Motion & Mobile Ergonomics**:
   - Lazy-load heavy tabs, 3D canvases, and modals via `next/dynamic(..., { ssr: false })`. Always import `m` (never `motion`) from `framer-motion` under async `LazyMotion (domMax, strict)`.
   - Enforce CJK typography floor `>= 11.5px` (`11px` compact floor on `ZiWeiPalaceCells.tsx`), `dvh` modal heights (zero `vh`), `>= 40–44px` touch targets, `text-base` (16px) search inputs on mobile, and zero hidden `overflow-x-auto` studio feature menus (`04-editorial-guards.mjs`).
5. **Editorial Voice, Zero-Emoji & Anti-Template Copy**:
   - Zero pictorial emojis across `src/` (`04-editorial-guards.mjs` & `sync:audit`).
   - Zero repetitive `不是……而是……` / `並非……而是……` template loops across narrative DBs and `plainGuides.ts`.
   - Zero fatalistic wording (`吉凶` / `大凶` -> `能量狀態` / `能量強度`), zero third-party brand names in voice specs, and zero raw internal rule IDs or open-source repo attributions in consumer UI (see [`docs/BRAND_VOICE_AND_TONE.md`](./docs/BRAND_VOICE_AND_TONE.md)).
6. **Privacy, Dual-Store Compliance & Supabase Auth**:
   - Local-first persistence in `src/lib/storage.ts` + `src/lib/vaultDB.ts`; cloud vault sync via Supabase SSR (`src/proxy.ts`, `src/lib/supabase/vaultSync.ts`, strict `auth.uid()` RLS) with legacy fallback in `src/lib/auth/sessionCrypto.ts`.
   - Maintain public `/privacy`, `/terms`, `/support` (`src/lib/legal.ts`) and 2-step account/data deletion (`DELETE /api/account/delete` + `LocalDataEraserCard`) for Apple 5.1.1(v) & Google Play compliance (`docs/APP_STORE_COMPLIANCE.md`).
   - Validate all API payloads (`400` on invalid input), apply rate/size guards (`src/lib/apiGuard.ts`), and wrap outbound `fetch` with `AbortSignal.timeout(...)`.

## 3. Domain & Calculation Guardrails (Quick Reference)

- **Traditional Chinese (`zh-TW`) First**: Wrap `lunar-typescript` outputs with `toTraditionalDaoistText()` (`src/lib/data/daoistMetaphysicsDB.ts`) before scoring or regex matching. Derive `bazi.zodiac` from LiChun-anchored `yearZhi`, never `lunar.getYearShengXiao()`.
- **Zero Hardcoded Dates**: Never hardcode current calendar years/dates or birth-date `max` years; derive dynamically from `new Date()`.
- **Weighting & Calibration**: Keep Tier 1 BaZi + ZiWei at `65%` chassis weight, Tier 2 Western tight aspects (`orb <= 2.5°`) + Human Design at `25%`, Tier 3 auxiliary systems capped at `10%` (`baziMultiYearEventEngine.ts`). Always surface plain-language explanations (`plainLanguageDigest`, `plainReason`) ahead of raw jargon.
- **Astronomy & Divination Accuracy**: Strip astronomical glyphs (`☉`, `℞`) before planet matching; preserve East Asia 1941–1991 historical DST; keep ZiWei Small Limit on SanHe opposite start; keep Elder Futhark strictly 24 runes (`15` reversible / `9` symmetric, zero blank rune); keep `src/features/tarot/` 100% offline-first (78 cards, 36 decans, 132-question quiz audited by `npm run tarot:audit`).
- **Mascot Lock & Unified Masthead**: Preserve zero cross-species mascot swaps (`xuanhu` for I-Ching/Tarot, `shuhe` for Onboarding) and unified `SiteMasthead.tsx` across all page archetypes.
- **Parent–Child SEO/GEO SSOT**: `src/lib/seoRoutes.ts` (`SITE_URL`, `SITE_RELEASE_LASTMOD`, `STUDIO_ROUTES`, `STANDALONE_CHILD_APPS`) drives `sitemap.ts`, `robots.ts`, `llms.txt`, and `llms-full.txt` (verified by `npm run sync:audit`).

## 4. Change Routing Map

| Task | Primary Files | Required Gate |
| :--- | :--- | :--- |
| Metaphysics engine / formula | `src/lib/engines/*.ts` ([`docs/ALGORITHM_SPEC_ATLAS.md`](./docs/ALGORITHM_SPEC_ATLAS.md)) | `scripts/tests/01–02` + `npm run verify` |
| Classical canon / narrative DB | `src/lib/data/*DB.ts` | Register in `unifiedKnowledgeRegistry.ts` + `npm run kb:audit` |
| Brand, CIS tokens or palette | `src/lib/brand.ts`, `src/lib/palette.ts`, `src/app/globals.css`, `BRAND_CIS.md` | `04-editorial-guards.mjs` + Yang/Yin check |
| UI panel / Layer 06 studio | `src/components/panels/` | Lazy-load via `next/dynamic`; semantic tokens; `npm run build` |
| Navigation / 3-tier + 20-page IA | `src/components/layout/MobileBottomNav.tsx`, `src/app/page.tsx` | Disjoint 5-slot dock (`03-api-and-routes.mjs`) |
| Standalone Tarot PWA | `src/features/tarot/**`, `src/app/tarot-app/**` | `npm run tarot:audit` + `npm run sync:audit` |
| Auth, RLS, entitlements & legal | `src/lib/supabase/*`, `src/proxy.ts`, `src/lib/entitlements.ts`, `src/lib/legal.ts` | `03-api-and-routes.mjs` + `docs/APP_STORE_COMPLIANCE.md` |
| SEO/GEO & child-app routes | `src/lib/seoRoutes.ts`, `src/app/{sitemap,robots}.ts`, `src/app/llms*.txt/` | `npm run sync:audit` |
| Shared domain types | `src/lib/types/{core,eastern,western,tarotRunes,synthesis}.ts` | Re-export via `src/lib/types.ts` + `npm run typecheck` |
| Release & living docs sync | `package.json`, `CHANGELOG.md`, `docs/PROJECT_STATE.generated.md`, `AUTO-SYNC` docs | `npm run release` (auto-runs `docs:sync` + `sync:audit`) |

## 5. Multi-App Monorepo Strategy (Unbundle -> Rebundle)

Do **not** fork repositories when extracting vertical apps (`GENSHU · TAROT`, `GENSHU · BAZI`, `GENSHU · ZIWEI`). Preserve one codebase cleanly aligned to the Layer DAG so `src/lib/{data,utils,engines,types}` maps directly to `packages/core`, `src/lib/renderers/` to `packages/renderers`, `src/components/common/` + CIS tokens to `packages/ui`, and `src/lib/entitlements.ts` to `packages/entitlements` (Single GENSHU ID with Flagship downward unlock).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
