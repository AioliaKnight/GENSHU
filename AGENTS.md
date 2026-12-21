# AGENTS.md — AI Coding Agent & Brand Consistency Contract (CIS v7.5 · Single-Core Multi-App Ready)

This repository (**GENSHU · 玄樞**, production domain **`https://www.genshu.app/`**, repo `mingli-studio`) is a **zero-LLM, deterministic** East-West metaphysics, classical encyclopedia, and lifestyle studio platform built with **Next.js 16 (App Router + Turbopack)**, **React 19**, **TypeScript 5.8 (`strict: true`)**, and **Tailwind CSS v4.3**.

Read this contract together with [`.agent/CATALOG.md`](./.agent/CATALOG.md) (Antigravity skill bundles & executable workflows), [`docs/README.md`](./docs/README.md) (master documentation index), [`docs/AI_DEVELOPER_GUIDE.md`](./docs/AI_DEVELOPER_GUIDE.md) (complete 20-module + 3-tier top-level codebase atlas, modular `types/` & panel map, and playbooks), [`docs/ALGORITHM_SPEC_ATLAS.md`](./docs/ALGORITHM_SPEC_ATLAS.md) (deterministic formulas, invariants & test guard map), [`docs/MASCOT_COMPANION_AND_RITUAL_SYSTEM.md`](./docs/MASCOT_COMPANION_AND_RITUAL_SYSTEM.md) (Mascot Trio character bible, zero species-swap contract & check-in achievements), [`BRAND_CIS.md`](./BRAND_CIS.md), [`ARCHITECTURE.md`](./ARCHITECTURE.md), [`CONTRIBUTING.md`](./CONTRIBUTING.md), and [`skills/mingli-unified/SKILL.md`](./skills/mingli-unified/SKILL.md) before modifying code.

---

## 1. Runtime & Mandatory Verification Commands
- **Required Runtime**: **Node.js >= 22.0.0** (required for `node --experimental-strip-types` in `scripts/test-engines.mjs` and `@tailwindcss/oxide`).
- **Mandatory Gate Before Finishing Any Code Change**:
  ```bash
  npm run verify   # Runs: kb:audit -> tarot:audit -> sync:audit -> test:engines (all 5 suites) -> tsc --noEmit
  npm run build    # Full Next.js production build & static route bundle verification
  npm run test:e2e # Playwright 20-route browser smoke suite (Desktop/Mobile × Yang/Yin)
  ```
- **KB Sync & Offline Manifest Update**: `npm run kb:sync` (requires authenticated `GITHUB_TOKEN` or `gh auth` to avoid the 60 req/hr limit; aborts if `< max(80, 75%)` repos succeed) regenerates both `*.generated.ts` files. When adding or editing local DBs offline, run `node scripts/sync-knowledge-db.mjs --manifest-only` to refresh `kbManifest.generated.ts` while preserving the live GitHub repo catalog. **Never hand-edit `*.generated.ts`**.

---

## 2. Product Direction & Commercialization Invariants
1. **Pure Deterministic Core — No New LLM / AI Chat Wrappers**:
   - The product strategy explicitly **sunsets 「天機問事」 and external LLM API integration (`OPENAI_API_KEY`)** in favor of 100% deterministic astronomical calculations, 108 classical & narrative canon DBs (always verify live stats in `src/lib/data/kbManifest.generated.ts`), and future human mentor handoffs.
   - Do **not** introduce new LLM/chatbot dependencies or unverified generative copy into core reading flows.
2. **Three-TA & Six-Scenario Product Fit**:
   - Every UI change must serve at least one of the 3 official TAs defined in `src/lib/brand.ts` & `BRAND_CIS.md`:
     1. **Everyday Explorers** (clear `overview`, social/Threads shareability, fun mini-tools).
     2. **Enthusiasts & Learners** (plain-language + classical-text side-by-side encyclopedia education).
     3. **Practitioners & Mentors** (multi-profile vault, cross-verification evidence, professional export, future Mentor Marketplace).
3. **6-Layer × 20-Page Information Architecture**:
   - Preserve the strictly disjoint 5-slot mobile bottom dock + drawer partition covering all 20 canonical studio pages alongside the clean 3-tier top-level architecture (`/` Product Intro × `/home` APP Home × `/brand` Brand Book, enforced by Test #28).
4. **Commercialization & Co-Branding Readiness**:
   - Keep subscription paywall gating cleanly centralized in `src/lib/entitlements.ts` (designed for Multi-SKU `tarot` / `bazi` / `ziwei` / `flagship` expansion with Flagship downward unlock).
   - Any future IP/celebrity co-branding banner or mentor/commerce card must strictly follow the **Gallery Exhibition Belly-Band** rules in `BRAND_CIS.md` §6.2 (no intrusive popups, no rainbow hues, no drop shadows).

---

## 3. Core Engineering & CIS v7.5 Invariants
1. **CIS v7.5 Single-Source-of-Truth Visual Purity & Tri-Ground Official LOGO**:
   - Always use semantic CSS variables from `src/app/globals.css` and `src/lib/palette.ts` (`#e3dcd0` Yang canvas / `#11100e` Yin canvas, `#3c6e67` Ru-Ware Celadon brand accent, Song Five-Kiln `WUXING_SONG_GLAZE`, and `TRI_GROUND_VI_SPECS` for the three official Celadon `#3A6D66` / White `#FFFFFF` / Obsidian `#141311` grounds).
   - **Never** hardcode Tailwind rainbow palette classes (`bg-amber-*`, `text-emerald-*`, `border-rose-*`, etc.) or introduce heavy drop shadows (`--shadow-card: none`). Enforced by Test #35.
   - **Never** reintroduce stale brand strings (`MingLi Studio`, `AI 命理`, fatalistic/fear-mongering copy, or internal changelog/version wording inside user-facing UI). Enforced by Tests #23, #25, #35.
2. **East × West Balanced Typography Stability**:
   - Load all Latin and CJK webfonts (`Inter`, `Cormorant_Garamond`, `Cinzel`, `Noto_Sans_TC`, `Noto_Serif_TC`) through `next/font/google` in `src/app/layout.tsx` with `display: "swap"` (`preload: false` on CJK fonts) so Next.js self-hosts unicode slices with zero render-blocking external `<link>` tags.
3. **Deterministic Calculation & Anti-Boilerplate**:
   - All logic in `src/lib/engines/` must be pure, deterministic, and offline-capable (no network calls or `Math.random()` inside chart synthesis).
   - Avoid emitting `。。` (Test #10) and ensure cross-chart outputs vary genuinely with birth inputs (Tests #16, #21, #23, #24, #29, #31, #36).
4. **Client Bundle Hygiene**:
   - Do **not** statically import large `src/lib/data/*` files into `"use client"` components when data can be served via `/api/analyze` or `GET /api/kb` (Test #32).
   - Wrap heavy secondary tabs, 3D canvases, studios, and modals in `next/dynamic(..., { ssr: false })`.
   - **Strict Framer Motion `LazyMotion`**: `AppMotionProvider` uses async `domMax` with `strict` mode; ALWAYS import `m` (never `motion`) from `framer-motion` across all client components to keep the animation feature runtime out of the initial hydration bundle.
5. **Local-First Privacy, Dual-Store Compliance & API Safety**:
   - Never persist personal birth inputs on the server without explicit future account auth; client persistence belongs in `src/lib/storage.ts` + `src/lib/vaultDB.ts`.
   - Maintain public standalone `/privacy`, `/terms`, and `/support` pages backed by `src/lib/legal.ts` (never modal-only policies; never reintroduce unapproved external crypto payment names in consumer modals; preserve 2-step `LocalDataEraserCard` for Apple 5.1.1(v) & Google Play Data Deletion compliance — see `docs/APP_STORE_COMPLIANCE.md`).
   - Every API route must validate inputs (`400` on invalid payloads) and wrap outbound `fetch` with `AbortSignal.timeout(...)`.

---

## 4. Change Routing Map
| Task | Primary Files | Required Follow-Up |
| :--- | :--- | :--- |
| Add/modify metaphysics engine rule | `src/lib/engines/<system>Engine.ts` (see [`docs/ALGORITHM_SPEC_ATLAS.md`](./docs/ALGORITHM_SPEC_ATLAS.md) & [`skills/metaphysics-algorithms/SKILL.md`](./skills/metaphysics-algorithms/SKILL.md)) | Add/update assertion in `scripts/tests/01–04` + run `npm run verify` |
| Expand classical canon / narrative DB | `src/lib/data/<domain>DB.ts` | Register in `unifiedKnowledgeRegistry.ts` + run `npm run kb:audit` |
| Update brand, TA, CIS tokens or palette | `src/lib/brand.ts`, `src/lib/palette.ts`, `src/app/globals.css`, `BRAND_CIS.md` | Sync `layout.tsx`, `manifest.webmanifest`, `offline.html`, `opengraph-image.tsx` + verify Test #35 |
| Add/modify UI panel or Layer 06 studio | `src/components/panels/` | Lazy-load via `next/dynamic`; use `SongFolioHero` + semantic tokens; verify Yang & Yin |
| Update navigation / 6-layer IA | `src/components/layout/MobileBottomNav.tsx`, `src/app/page.tsx` | Keep 5-slot dock strictly disjoint across all 20 canonical studio pages (Test #28) |
| Update entitlements / commercialization / store legal | `src/lib/entitlements.ts`, `src/lib/legal.ts`, `src/app/{privacy,terms,support}/page.tsx`, `src/app/api/checkout/route.ts` | Keep Free vs Pro vs Master boundaries & Apple/Google store compliance (`docs/APP_STORE_COMPLIANCE.md`) synced + verify Test #30 |
| Update Supabase Auth, RLS schema or account deletion | `src/lib/supabase/*`, `src/proxy.ts`, `src/app/auth/callback/route.ts`, `src/app/api/account/delete/route.ts`, `supabase/migrations/*`, `supabase/config.jsonc` | Keep `src/lib/auth/sessionCrypto.ts` legacy fallback intact (Test #72), never read/commit `.env.local`, and dry-run before pushing hosted Supabase changes |
| Update standalone child apps, SEO/GEO or 78-card static pages | `src/lib/seoRoutes.ts` (`STANDALONE_CHILD_APPS`, `SITE_RELEASE_LASTMOD`), `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/llms*.txt/route.ts`, `src/app/tarot-app/**` | Keep `seoRoutes.ts` as single SSOT + run `npm run sync:audit` |
| Update shared domain types | `src/lib/types/<domain>.ts` (`core`, `eastern`, `western`, `tarotRunes`, `synthesis`) | Re-exported via `src/lib/types.ts` barrel; run `npm run verify` |
| Update docs or release notes | `README.md`, `BRAND_CIS.md`, `ARCHITECTURE.md`, `AGENTS.md`, `docs/AI_DEVELOPER_GUIDE.md`, `CHANGELOG.md` | Defer dynamic DB/test counts to `src/lib/data/kbManifest.generated.ts` & `npm run verify` (never duplicate stale counts) |

---

## 5. Hard-Won Domain & Localization Guardrails (Quick Reference)
For the full 20-page ownership matrix, API contracts, and step-by-step task playbooks, consult [`docs/AI_DEVELOPER_GUIDE.md`](./docs/AI_DEVELOPER_GUIDE.md).
1. **Traditional Chinese (`zh-TW`) Before Scoring**: Always wrap `lunar-typescript` outputs (`getMonthInChinese`, `getDayYi`, `getDayJi`, `getZhiXing`, `getPengZu*`, `getXiu`, `getDayPosition*`) with `toTraditionalDaoistText()` from `src/lib/data/daoistMetaphysicsDB.ts` **before** scoring or regex filtering.
2. **LiChun-Anchored Zodiac**: Derive `bazi.zodiac` from the LiChun-anchored `yearZhi` Traditional mapping, never from `lunar.getYearShengXiao()`.
3. **Zero Hardcoded Dates / Years**: Never hardcode calendar dates (`"2026-06-15"`), default months (`6`), or birth-date `max` years; derive dynamically from `new Date()`.
4. **Classical ZiWei Small Limit & Dual-Axis Nameology**: Compute ZiWei Small Limit using the 《紫微斗數全書》 SanHe opposite start formula; keep Nameology semantic WuXing (字義五行) cleanly separated from 5-grid stroke WuXing (五格數理五行).
5. **Anti-Template & Zero-Jargon Copy**: No pictorial emojis in `src/`, no internal version badges (`v9.xx`) or library/storage names in UI copy, and avoid repetitive `不是……而是……` / `並非……而是……` template loops in narrative modules.
6. **Planet/Aspect Symbol Normalization (`☉` / `℞`)**: Always strip astronomical glyphs and retrograde markers (`℞`) before matching planet names across Natal Chart, Aspect Patterns, and Kabbalah Tree engines (`astroPatternsEngine.ts`, `natalKabbalahEngine.ts`).
7. **Tiered Multi-Engine Weighting & Day-Master Pressure Damping (`v12.39`)**: Keep Tier 1 BaZi + ZiWei at `65%` chassis weight, Tier 2 Western tight hard aspects (`orb <= 2.5°`) + Human Design at `25%`, and Tier 3 auxiliary systems capped at `10%` (`baziMultiYearEventEngine.ts`); never let auxiliary patterns override a damped/weak BaZi Day Master in synthesis or `genshu-ai-chart-pack/v2.4` exports. Always surface plain-language explanations (`plainLanguageDigest`, `plainReason`, `plainYearStory`) ahead of raw jargon in overview and BaZi cards (`v12.40`). Keep real-life calibration (`baziRealLifeCalibrationEngine.ts`: event-given-year ranking, early-life DaYun 0–24, non-medical element stress alerts, and 4-quadrant marriage reality) grounded in causal 3-step plain copy (`v12.41`) and apply the Anti-Drama Guardrail (`isCalmBaselineYear`) plus East Asia 1941–1991 historical DST parity (`v12.42`), cross-shichen dual ZiWei MingGong comparison (Clock vs. True Solar) and dual-polarity Five-Element constitution alerts (`v12.43`).
8. **Zero Hidden Horizontal-Scroll Feature Menus & Zero Nested Scroll Traps**: Never hide studio feature menus, tablists (`role="tablist"`), mobile layer sub-switchers, or filter toolbars behind `overflow-x-auto` / `no-scrollbar` (enforced by Test #70); always use responsive multi-column grids (`grid-cols-2/3/4/5`) or `flex-wrap` so 100% of features remain visible at a glance. On mobile (`< lg`), never trap users inside tall `max-h-[...] overflow-y-auto` multi-row grids, and size search `<input>` at `text-base` (16px) to prevent iOS Safari focus zoom.
9. **Zero Cross-Species Mascot Swaps & Single-Source `mathCore`**: Never swap mascot species mid-ritual (I-Ching/Tarot strictly `xuanhu`, Onboarding strictly `shuhe`, Mind-Settling Ritual strictly follows active companion). Never re-declare `fnv1a32` or `mulberry32` inside `src/lib/engines/` — import from `src/lib/utils/mathCore.ts` (Test #71).
10. **Divination Geometry, BaziQA v2.3.0 & Daily Companion Guardrails (`v12.69–v12.72`)**: Keep Tarot Relationship Cross (6-card) and Jungian Psyche Quincunx (5-card, auto 22 Major Arcana) geometries aligned with spread rule strips (`TarotSpreadTable.tsx`); preserve Elder Futhark 24-rune authenticity (`15` reversible / `9` symmetric, zero blank rune), circular casting cloth, Old Norse Web Speech, and Bindrune Studio bridge (`RunesPanel.tsx`); keep BaziQA v2.3.0 `day_kept_at_23h` late-Zi dual day-pillar comparison, boundary-hour 3-shichen calibration, and Thin/Thick AI Markdown export (`BaziPanel.tsx` / `aiChartExportEngine.ts`); and compute live Moon phase/sign inside `useEffect` in `DailySkyRitualCard.tsx` (SSR hydration safe, reading `data.natalChart.liveTransits?.retrogradeRadar`).
11. **Five-School BaZi Audit, 90-Day Celestial `.ics` & CIS v6.3 Typography Floor (`v12.74–v12.77`)**: Keep five-school BaZi consensus and uncertainty bands deterministic in `src/lib/engines/baziFiveSchoolReasoningEngine.ts` (surfaced via `BaziFiveSchoolAuditCard.tsx` and `genshu-ai-chart-pack/v2.5` in `aiChartExportEngine.ts`); keep RFC 5545 90-day New/Full Moon & Solar Term `.ics` generation pure in `src/lib/utils/celestialIcsExporter.ts` (consumed by `HomeLiveSkyStrip.tsx` and `PwaNotificationCenterModal.tsx`) alongside PWA App Badging (`setAppBadge`/`clearAppBadge`) in `public/sw.js` and `AppHomeClient.tsx`; and enforce the CIS v6.3 CJK typography floor (`>= 11.5px–12px` across all pages/panels, `11px` compact floor on `ZiWeiPalaceCells.tsx`), `.editorial-prose` / `.tabular-metrics` / `.meta-dot-strip`, `40px` coarse-pointer touch targets, and zero residual `shadow-*` classes.
12. **Living-Chart Ritual, Unified Masthead, Plain-Language Lexicon & SEO/GEO (`v12.98–v12.107`)**: Keep all 7 page archetypes unified on `SiteMasthead.tsx`; preserve the Living-Chart Lab 40-question psychometric ritual and `siteWideLexiconDB.ts` plain-language tension packaging (`微幅波動 / 變動提醒 / 轉折高峰`); keep `robots.ts` (allowing `/tarot-app` & `/api/mcp`), `sitemap.ts` (SSOT: 28 main/child routes + 78 static tarot card pages), `/llms.txt`, `/llms-full.txt`, and `docs/APP_STORE_COMPLIANCE.md` Ad Safe-Copy Playbook synchronized with `kbManifest.generated.ts` (live baseline: 108 DBs / 3,486.0 KB / 52,835 lines).
13. **Kinetic WuXing, Unified Spirit Sync, Mobile `dvh`/Sub-Dock Ergonomics & Native GENSHU Brand Voice (`v12.108–v12.122`)**: Preserve `WuXingSynergyWheel.tsx` kinetic observatory & `WuXingGlazePrimitives.tsx` spring ribbon; keep cross-page active spirit sync (`preferredMascot` + `genshu:mascot-sync` event + `/home#spirit-sanctuary` + `/living-chart` collapsible `LivingChartSpiritStrip.tsx`); enforce `dvh` modals (zero `vh` modal heights), `data-mobile-subdock="true"` dynamic clearance on `MobileBackToTopButton`, and 44px mobile touch targets; and strictly follow [`docs/BRAND_VOICE_AND_TONE.md`](./docs/BRAND_VOICE_AND_TONE.md) — founder motto 「一陽一陰謂之道，去繁存真謂之樞」, native five-dimension main voice (zero third-party brand names in voice specs), warm/witty Spirit Companions with zero user-visible meta-labels (`無厘頭`/`反差萌`/`搞笑`), and zero leaked internal question/dialogue/quota counts or theatrical jargon across consumer UI.
14. **CIS v7.5 Pure Tri-Ground & Script Hierarchy System (`v12.166`)**: Always preserve exact original Enso-Taiji geometry (`GENSHU_ENSO_PATH` / `GENSHU_TAIJI_PATH`), English-primary / Chinese-secondary typography (`Cinzel` `GENSHU` primary + `Noto Serif TC` `玄樞` secondary in `GENSHU | 玄樞` bilingual contexts), and single cinnabar pivot dot (`#DC6046`). For pure Western metaphysical artifacts (Tarot card faces/backs, decks, Western Astrology, Kabbalah, Human Design, Runes), strictly use pure English `GENSHU` (`BrandLockup` `scriptMode="latin-only"`) WITHOUT Chinese `玄樞`. Restrict main-site logos strictly to the three official grounds (`"celadon-ground"` / `"seal"` `#3A6D66` flagship celadon, `"white"` `#FFFFFF`/`#F7F2E8` frameless celadon mark for `@media print` A4/legal letterheads, and `"obsidian"` `#141311` × `#C8B08A` for dark/Master folios); do NOT add per-route multi-glaze logo switching (deferred until future vertical app unbundling). Keep all 9 official tri-ground SVGs (`public/brand/genshu-{mark,lockup,lockup-stacked}-{celadon,white,gold}.svg`) and `TRI_GROUND_VI_SPECS` in `src/lib/palette.ts` synchronized strictly in internal docs (`BRAND_CIS.md`, `src/lib/palette.ts`); NEVER expose raw internal CIS/VI specs, Pantone codes, WCAG ratios, hex swatches, print tolerances, or SVG download kits on consumer-facing pages (`/`, `/home`, `/brand`, or modals).
15. **Standalone `GENSHU | TAROT` & Supabase Single-ID Auth (`v12.215–v12.222`)**: Keep `src/features/tarot/` 100% offline-first and zero-fatalism (use `能量狀態` / `能量強度`, never `吉凶` / `大凶`; keep Elemental Dignity clearly framed as a 4th-tier auxiliary lens; verify 78-card `tarotYesNoTimingDB.ts` / `tarotAffirmationShadowDB.ts`, 36-decan `goldenDawnDecansDB.ts`, and 132-question zero-boilerplate quiz bank via `npm run tarot:audit` & `npm run sync:audit`). Maintain Supabase SSR session refresh in `src/proxy.ts` (`@supabase/ssr`), PKCE callback in `src/app/auth/callback/route.ts` (preserving `/tarot-app` return path via `genshu_auth_return_to` cookie), RLS cloud vault sync in `src/lib/supabase/vaultSync.ts` (wired into `/login` `LoginScreenClient.tsx` & `AccountCloudDialog.tsx` alongside Google / Apple / Email Magic Link), self-service 2-step cascade deletion in `DELETE /api/account/delete` (Apple 5.1.1(v)), and strict RLS migrations under `supabase/migrations/`. Never commit `.env.local` or `supabase/.temp/`.

---

## 6. Target Multi-App Strategy (Unbundle -> Rebundle) & AI Autonomous Takeover Protocol

### Strategic Direction (English-First `GENSHU` Internationalization)
- **Phase A — Vertical Unbundling**: Launch focused, single-purpose subscription apps under the `GENSHU` master brand (`GENSHU · TAROT` for global English + `zh-TW`, `GENSHU · BAZI` and `GENSHU · ZIWEI` for East/Southeast Asia) to maximize ASO, App Store 4.2 compliance, and conversion.
- **Phase B — Flagship Rebundling**: Converge single-app users via **Single GENSHU ID** (shared Supabase Auth + `user_profiles`) into the full 10-system cross-reflection flagship (`GENSHU · 玄樞`), where holding `flagship` automatically unlocks all vertical apps downward.

### Target Monorepo Topology (Do NOT Fork Repos!)
When extracting vertical apps, preserve **one codebase** using `pnpm` / Turborepo workspaces mapped directly from the current Test #66 Clean Architecture layers:
```text
packages/core/          <- src/lib/data/ + src/lib/utils/ (mathCore, astroCore, ganZhiCore) + src/lib/engines/ (+ living-chart/) + src/lib/types/ (ZERO DOM/Next.js imports)
packages/renderers/     <- src/lib/renderers/ (crystalBraceletRenderer, shareCardRenderer — Canvas/SVG visualizers)
packages/ui/            <- src/components/common/ + CIS v7.5 tokens (globals.css, palette.ts, BrandEmblem, EditorialPrimitives)
packages/entitlements/  <- src/lib/entitlements.ts (Multi-SKU matrix: product_id × tier + Flagship downward unlock)
apps/web-flagship/      <- Current 6-layer 20-module GENSHU · 玄樞 web/PWA shell
apps/app-tarot/         <- Vertical Tarot shell (TarotPanel + DailyTarotCard + i18n en/zh-TW)
apps/app-bazi/          <- Vertical BaZi shell (BaziPanel + K-Line + Nameology)
apps/app-ziwei/         <- Vertical ZiWei shell (ZiWeiGrid + SiHua + Horoscope)
```

### AI Autonomous Takeover Checklist (Mandatory Before Any Multi-File Task)
1. **Verify Live Ground Truth**: Check `src/lib/data/kbManifest.generated.ts` (never hardcode DB counts) and `git status`.
2. **Respect Clean Layer DAG (Test #66)**: `data/` -> `utils/` -> `engines/` -> `api/` & `components/` -> `app/`. Never import `engines/` inside `data/`, or `components/` inside `lib/`.
3. **Preserve Multi-App Portability**: Keep all new calculations pure TypeScript in `src/lib/engines/` (no `window`, `document`, `localStorage`, or Next.js router imports) so `packages/core` extraction remains zero-rewrite.
4. **Update All Touchpoints & Docs Together**: Code changes + `scripts/tests/01–04` assertions + `BRAND_CIS.md` / `ARCHITECTURE.md` / `docs/*` / `CHANGELOG.md` must stay 100% synchronized.
5. **Run Mandatory Gates**: Always run `npm run kb:audit`, `npm run typecheck`, and `npm run verify` (plus `npm run build && npm run test:e2e` on UI/route changes).
