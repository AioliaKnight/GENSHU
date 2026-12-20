---
description: End-to-end feature delivery workflow for GENSHU · 玄樞 (UI, API, CIS v7.5, Supabase Auth/RLS, Tests & Docs).
---

# Workflow: Ship Feature (`GENSHU · 玄樞`)

**Load Bundle**: `cis-editorial-design` + `mobile-ux-and-a11y` + `react-nextjs-perf` + `playwright-e2e-and-tdd`

## Steps
1. **Verify Baseline**: Check `git status` and read `src/lib/data/kbManifest.generated.ts` for live DB counts (never hardcode counts).
2. **Design Within Boundaries**:
   - Keep pure logic in `src/lib/engines/` (zero DOM/Next.js imports).
   - Lazy-load heavy panels/modals via `next/dynamic(..., { ssr: false })` wrapped in `PanelErrorBoundary`.
   - Use CIS v7.5 semantic tokens (`surface-card`, `reading-well`, `tone-brand`, `tone-gold`, `btn-imperial`, `btn-tactile`) and `>= 11.5px` typography floor.
   - Enforce `min-h-[44px]` primary touch targets, `dvh` viewport units, `text-base` search inputs (anti-iOS zoom), and zero `overflow-x-auto` feature menus.
3. **Editorial & Brand Check**:
   - Use side-by-side `GENSHU · 玄樞` branding and warm editorial tone (`你的天賦出廠手冊 · 東西十脈映照`).
   - Zero pictorial emojis, zero internal version badges (`v9.xx`), zero `不是……而是……` loops.
4. **Add Regression Guards**: Add or update assertions in `scripts/tests/01–04`.
5. **Sync Docs & Manifest**:
   - Run `node scripts/sync-knowledge-db.mjs --manifest-only` if DBs changed.
   - Update `CHANGELOG.md` and any affected architecture/CIS docs.
6. **Verify Before Completion**:
   - Run `npm run tarot:audit` (when touching `src/features/tarot/` or `tarot*DB.ts`), `npm run kb:audit`, `npm run typecheck`, `npm run verify`.
   - Run `npm run build && npm run test:e2e` for UI/route changes.
