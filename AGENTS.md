# AGENTS.md — AI Coding Agent & Brand Consistency Contract (CIS v7.5)

**GENSHU · 玄樞** (`https://www.genshu.app/`, GitHub `AioliaKnight/GENSHU`) is a **zero-LLM, deterministic** East-West metaphysics encyclopedia and standalone Tarot PWA built with **Next.js 16 (App Router + Turbopack)**, **React 19**, **TypeScript 5.8 (`strict: true`)**, and **Tailwind CSS v4.3**. Required runtime: **Node.js >= 22.0.0**.

This file is the vendor-neutral canonical agent contract for Muse, Gemini, Cursor, Codex, and other coding agents. Gemini agents may also open [`GEMINI.md`](./GEMINI.md); Cursor loads [`.cursor/rules/genshu-core.mdc`](./.cursor/rules/genshu-core.mdc). Both pointers delegate here and do not restate rules.

## 3-Step Onboarding

1. **L0 Live Snapshot**: Read [`docs/PROJECT_STATE.generated.md`](./docs/PROJECT_STATE.generated.md) and [`docs/CODEBASE_MAP.generated.md`](./docs/CODEBASE_MAP.generated.md). Never guess counts. Never edit the 15 compatibility shims or `>1500L` files listed in the map without a filter script (`skills/context-mode-hygiene/SKILL.md`: no raw dumps >48 KB).
2. **L1 Hard Invariants**: Read this file, then route the task via [`docs/AGENT_ROUTING.md`](./docs/AGENT_ROUTING.md). Nested contracts: [`src/lib/data/AGENTS.md`](./src/lib/data/AGENTS.md), [`src/lib/utils/AGENTS.md`](./src/lib/utils/AGENTS.md), [`src/lib/engines/AGENTS.md`](./src/lib/engines/AGENTS.md), [`src/lib/renderers/AGENTS.md`](./src/lib/renderers/AGENTS.md), [`src/components/AGENTS.md`](./src/components/AGENTS.md), [`src/app/api/AGENTS.md`](./src/app/api/AGENTS.md), [`src/features/tarot/AGENTS.md`](./src/features/tarot/AGENTS.md). Vendor-neutral start: this file (Muse / Codex / general agents). Thin pointers: [`GEMINI.md`](./GEMINI.md) (Gemini), [`.cursor/rules/genshu-core.mdc`](./.cursor/rules/genshu-core.mdc) (Cursor).
3. **L2 Scoped Spec + Skill**: Load only the matching Skill Bundle from [`.agent/CATALOG.md`](./.agent/CATALOG.md) and one domain spec from [`docs/README.md`](./docs/README.md). Retrieve first: `npm run rag -- "<keywords>"`. No hit = unrecorded; never fabricate from memory.

## Always / Ask First / Never

- **Always**:
  - Traditional Chinese (`zh-TW`) consumer copy; wrap `lunar-typescript` output with `toTraditionalDaoistText()` before scoring or regex.
  - Derive `bazi.zodiac` from LiChun-anchored `yearZhi`, never `lunar.getYearShengXiao()`.
  - Reuse `src/lib/utils/{mathCore,astroCore,ganZhiCore}.ts`. Keep the Layer DAG: `src/lib/data/` -> `src/lib/utils/` -> `src/lib/engines/` & `src/lib/renderers/` -> `src/app/api/` & `src/components/` -> `src/app/`.
  - CIS v7.5 semantic tokens from `src/app/globals.css` and `src/lib/palette.ts` (Yang `#e3dcd0` / Yin `#11100e`, celadon `#3c6e67`). Text gold is `--accent-gold`; ornament-only gold is `--accent-gold-ornament` (`#a67e3e`, never body text) with `--card-inner-sheen`. Preserve `GENSHU_ENSO_PATH` / `GENSHU_TAIJI_PATH` and grounds `celadon-ground` / `white` / `obsidian`. Latin-only `GENSHU` (`scriptMode="latin-only"`) on Tarot and Western artifacts. Hall navigation uses `src/components/brand/GenshuHallIcons.tsx` (20 halls). Brand motion uses `src/components/brand/GenshuMotion.tsx` and `--ease-genshu-*` tokens.
  - CJK floor `>= 11.5px` (`11px` only in `ZiWeiPalaceCells.tsx`); touch targets **`>= 40px`（緊湊網格例外 `>= 38px`）**; `dvh` modals (zero `vh`); `text-base` (16px) mobile inputs; zero hidden `overflow-x-auto` studio menus.
  - Lazy-load heavy tabs/3D/modals via `next/dynamic(..., { ssr: false })`. Import `m` (never `motion`) from `framer-motion` under async `LazyMotion (domMax, strict)`.
  - Local-first `src/lib/storage.ts` + `src/lib/vaultDB.ts`. Validate API payloads (`400`) via `src/lib/apiGuard.ts`. Wrap outbound `fetch` with `AbortSignal.timeout(...)`.
  - Keep `src/lib/seoRoutes.ts` as SEO/GEO SSOT (`SITE_URL`, `SITE_RELEASE_LASTMOD`, `STUDIO_ROUTES`, `STANDALONE_CHILD_APPS`).
  - Log intentional design-vs-code decisions in [`docs/DEVIATIONS.md`](./docs/DEVIATIONS.md). Run `npm run sync:audit` after docs, SEO, or map changes.
- **Ask First**: Modifying `supabase/migrations/`; subscription pricing/entitlements (`src/lib/entitlements.ts`); public legal copy (`src/lib/legal.ts`); removing user-facing features or routes; changing Tier 1/2/3 weights (`65%` BaZi+ZiWei / `25%` Western tight aspects `orb <= 2.5°` + Human Design / `10%` auxiliary).
- **Never**: Commit `.env.local` or secrets; hand-edit `*.generated.ts` / `*.generated.md` or `<!-- AUTO-SYNC:* -->` blocks; introduce external LLM wrappers or `Math.random()` inside chart engines; break `src/lib/data/` leaf isolation (must never import `engines/`, `components/`, or `app/`); edit a re-export shim instead of the real `living-chart/` or `renderers/` module; alter test-guarded terminology in `BRAND_CIS.md` or `docs/COMPUTATIONAL_METAPHYSICS_ARCHITECTURE.md`; put pictorial emojis, fear-mongering fatalism (`必然破產`/`注定離婚`/`必死無疑`/`命中注定失敗`/`無解絕路` — `吉凶`/`大凶` are allowed when non-intimidating and constructive), internal CIS/VI specs, Pantone/hex swatches, or library names (`iztro`, `VSOP87`, `v12.xx`) on consumer UI.

## Gate selection by change type

| Change type | Gate |
| :--- | :--- |
| Docs / copy only | `npm run verify:fast`; if only generated snapshots moved, `npm run docs:check` |
| Codebase map / architecture docs | `npm run map:check` + `npm run docs:check` + `npm run sync:audit` |
| Engine / data / types | `npm run verify` |
| Visual / route / navigation | `npm run gate` (`verify` + `build` + `test:e2e`) and Yang/Yin screenshots |
| Versioned release | `npm run release` only bumps version + `docs:sync`; commit every generated file to a feature branch and open a PR — never push directly to `main` (Lee, 2026-12-28); before opening a PR check the remote head and open PRs, keep same-repo work serial, and treat a change as live only after merge (`package.json`, `src/lib/seoRoutes.ts`, `docs/PROJECT_STATE.generated.md`, `kbManifest.generated.ts`, every AUTO-SYNC doc). Audits live solely in verify. |

`npm run verify` = five audits in parallel (`kb:audit`, `tarot:audit`, `sync:audit`, `design:audit`, `brand:check`) -> `test:engines` (5 suites, 37 tests) -> `tsc --noEmit`.

`npm run verify:fast` runs the same audits + `tsc --noEmit` and skips `test:engines`.

`npm run docs:check` asserts `PROJECT_STATE.generated.md` and the 4 AUTO-SYNC living docs.

`npm run map:sync` regenerates [`docs/CODEBASE_MAP.generated.md`](./docs/CODEBASE_MAP.generated.md); `npm run map:check` fails on drift.

`npm run build` is the Next.js production compile. `npm run test:e2e` is Playwright Desktop·Yang + Mobile·Yang (41 routes each) + Desktop·Yin sample (16 routes) + 5 interactive flows (103 checks total).

Offline KB manifest: never hand-edit `src/lib/data/kbManifest.generated.ts`. Run `node scripts/sync-knowledge-db.mjs --manifest-only` (full `npm run kb:sync` needs `GITHUB_TOKEN` or `gh auth`).

Score-band SSOT: [`docs/SCORE_THRESHOLDS.md`](./docs/SCORE_THRESHOLDS.md) and `src/lib/scoreBands.ts` (`80 / 68 / 55 / 45`).

Task-to-file matrix, Ask-First paths, and Skill bundles: [`docs/AGENT_ROUTING.md`](./docs/AGENT_ROUTING.md). Subdirectory contracts live beside data, engines, components, API, and Tarot as linked above.

System architecture and Layer DAG: [`ARCHITECTURE.md`](./ARCHITECTURE.md). Playbooks for UI ergonomics, dual-chart copy, KB deepening, Supabase, SEO/wiki, and release QA: [`docs/AI_DEVELOPER_GUIDE.md`](./docs/AI_DEVELOPER_GUIDE.md) section 6.

## Domain invariants (quick)

- Zero hardcoded calendar years or birth-date `max` years; derive from `new Date()`.
- Strip astronomical glyphs (`☉`, `℞`) before planet matching. Preserve East Asia 1941–1991 historical DST.
- Keep ZiWei Small Limit on SanHe opposite start. Elder Futhark is strictly 24 runes (`15` reversible / `9` symmetric, zero blank rune).
- Keep `src/features/tarot/` 100% offline-first (78 cards, 36 decans, 132-question quiz, `npm run tarot:audit`).
- Mascot lock: `xuanhu` for I-Ching/Tarot, `shuhe` for Onboarding. Unified `SiteMasthead.tsx`.
- Surface `plainLanguageDigest` / `plainReason` ahead of raw jargon.
- Do not fork repositories when extracting `GENSHU · TAROT` / `BAZI` / `ZIWEI`; keep `src/lib/{data,utils,engines,types}` portable to `packages/core`.

## Documentation change protocol

- One fact, one home: live counts, versions, routes, and test totals belong only to L0 snapshots and `AUTO-SYNC` blocks. Prose elsewhere must link to the SSOT instead of restating a number that will drift.
- Every behaviour, route, storage-key, pricing, or policy change updates its owning document in the same PR: routes/persistence → `docs/FRONTEND_ROUTES_AND_PERSISTENCE.md`; copy policy → `docs/CONTENT_AND_COPY_ARCHITECTURE.md` + `docs/BRAND_VOICE_AND_TONE.md`; deliberate trade-offs → `docs/DEVIATIONS.md`; user-visible release → `CHANGELOG.md`.
- Mark superseded material explicitly (`> 已被 §X 取代（日期）`) instead of leaving old and new statements side by side. Delete only when the archive already preserves the history.
- Label evidence in business documents: `實測` (measured, with date), `假設` (assumption to validate), `規劃` (not yet built). Never present a plan, price, or forecast as live state.
- Before claiming a docs batch done, run the gate for the change type above and report which checks actually ran; unrun checks are stated as unrun, not implied green.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
