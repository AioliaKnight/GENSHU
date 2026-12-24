---
description: End-to-end feature delivery workflow for GENSHU · 玄樞 (UI, API, CIS v7.5, Supabase Auth/RLS, Tests & SSOT Release Sync).
---

# Workflow: Ship Feature (`GENSHU · 玄樞`)

**Load Bundle**: `cis-editorial-design` + `mobile-ux-and-a11y` + `react-nextjs-perf` + `playwright-e2e-and-tdd`

## Steps
0. **Retrieve First (RAG)**: `npm run rag -- "<keywords>"` for prior decisions/evidence (file:line); no hit = unrecorded, do not fabricate.
1. **Verify Baseline**: Check `git status` and read `docs/PROJECT_STATE.generated.md` (L0 live snapshot; never hardcode counts).
2. **Design Within Boundaries**:
   - Keep pure logic in `src/lib/engines/` (zero DOM/Next.js imports).
   - Lazy-load heavy panels/modals via `next/dynamic(..., { ssr: false })` wrapped in `PanelErrorBoundary`.
   - Use CIS v7.5 semantic tokens (`surface-card`, `reading-well`, `tone-brand`, `tone-gold`, `btn-imperial`, `btn-tactile`) and `>= 11.5px` typography floor.
   - Enforce touch targets **`>= 40px`（緊湊網格例外 `>= 38px`）**, `dvh` viewport units, `text-base` search inputs (anti-iOS zoom), and zero `overflow-x-auto` studio feature menus.
3. **Editorial & Brand Check**:
   - Use `GENSHU · 玄樞` for flagship/Eastern domains and pure Latin `GENSHU` for Tarot/Western domains.
   - Zero pictorial emojis, zero internal version badges (`v12.xx`), zero `不是……而是……` / `並非……而是……` template loops.
4. **Add Regression Guards**: Add or update assertions in `scripts/tests/01–05`.
5. **SSOT Release & Doc Sync**:
   - Run `node scripts/sync-knowledge-db.mjs --manifest-only` if local DBs changed.
   - Add a concise entry to `CHANGELOG.md` and run `npm run release` (bumps `package.json`, updates `SITE_RELEASE_LASTMOD`, syncs docs; audits are not re-run here). Push must include ALL release-generated files, never a subset (2026-12-24 CI root-cause fix: partial pushes died in sync:audit): `package.json`, `src/lib/seoRoutes.ts`, `docs/PROJECT_STATE.generated.md`, `src/lib/data/kbManifest.generated.ts`, and every `AUTO-SYNC` doc touched by docs:sync (`README.md`, `CHANGELOG.md`, `ARCHITECTURE.md`, `docs/*.md`). Before pushing, list changed files and confirm no generated file is left out; after pushing, check CI final status — deployment health is not CI green.
6. **Verify Before Completion**:
   - One gate by batch type: docs/copy `npm run verify:fast`; engine/data `npm run verify`; UI/route `npm run gate` + Yang/Yin screenshots.
