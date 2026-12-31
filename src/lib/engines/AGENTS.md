# src/lib/engines/AGENTS.md — Deterministic Metaphysics Engines Subtree Contract

> Read root [`AGENTS.md`](../../../AGENTS.md) and [`docs/PROJECT_STATE.generated.md`](../../../docs/PROJECT_STATE.generated.md) first. This nested contract applies whenever editing `src/lib/engines/**` or `src/lib/data/**`.

## Always
- Keep every engine 100% pure, offline, and deterministic: identical birth/query inputs must produce identical outputs with zero network calls and zero `Math.random()`.
- Respect the strict Layer DAG (enforced by `scripts/tests/04-editorial-guards.mjs`): `src/lib/data/` -> `src/lib/utils/` -> `src/lib/engines/` -> `src/app/api/` & `src/components/`.
- Reuse shared primitives from `src/lib/utils/mathCore.ts` (`clamp`, `round1–3`, `fnv1a32`, `mulberry32`), `astroCore.ts`, and `ganZhiCore.ts` (never re-declare local PRNG or hash helpers).
- Route empathetic, multi-variant overview & dossier prose through `src/lib/data/overviewAndDossierNarrativeDB.ts` and `overallSynthesisEngine.ts`, maintaining plain-language accessibility alongside classical depth.
- Compose consumer-facing classical citations and varied DaLiuRen / BaZi / LiuYao / Qimen / Tarot / Compatibility prose in `classicalProseComposer.ts`; three-part slots (原典一句 → 白話橋接 → 行動建議) must each pick independently via `pickByFingerprint`. Nested fact/syntax slots go through `expandDeterministicGrammar` (`fnv1a32` only).
- Wrap all `lunar-typescript` text outputs with `toTraditionalDaoistText()` (`src/lib/data/daoistMetaphysicsDB.ts`) **before** scoring, regex matching, or returning.
- Anchor `bazi.zodiac` strictly to LiChun (`yearZhi`), compute ZiWei Small Limit via 《紫微斗數全書》 SanHe opposite-start formula, and keep Nameology semantic WuXing separate from 5-grid stroke WuXing.
- ZiWei multi-year Triple-Ji stress lives in `ziweiStressHeatmapEngine.ts`: borrowed-star decay `0.70` (no opposite Sha) / `0.50` (opposite Sha), overlap tiers `>= 2.5` high / `>= 1.5` watch. Reuse `calculateZiWei`; do not re-chart. Hua-Ji weight matching must prefer the more specific decadal-axis alert before generic double-Ji text.
- Strip leading planet glyphs (`☉☽☿♀♂♃♄♅♆♇`) and retrograde markers (`℞`) before comparing planet names across astrology and Kabbalah engines.
- Add or update regression assertions in `scripts/tests/01–05` and run `npm run verify`.

## Ask First
- Changing Tier 1/2/3 cross-system weighting (`65% / 25% / 10%`) or Day-Master pressure damping formulas in `overallSynthesisEngine.ts` / `baziMultiYearEventEngine.ts`.
- Altering `genshu-ai-chart-pack` export protocol versions or MCP JSON-RPC tool input/output schemas.
- Modifying classical canon scoring thresholds that affect the 12-case astronomical golden benchmark (`scripts/tests/05-golden-and-fuzz.mjs`).

## Never
- Never import `window`, `document`, `localStorage`, React, `src/components/*`, or `@/app/*` inside `src/lib/engines/` or `src/lib/data/`.
- Never introduce external LLM API calls or generative text wrappers into core engines.
- Never emit pictorial emojis or fear-mongering fatalistic threats (`必然破產`, `注定離婚`, `必死無疑`, `命中注定失敗`, `無解絕路`) in narrative DBs or engine outputs (`吉凶` / `大凶` are permitted when non-intimidating; guarded by `scripts/tests/04-editorial-guards.mjs`).
- Never hardcode fallback calendar dates or target years (e.g. `"2026-06-15"`, `max="2026-12-31"`); derive dynamically from input or `new Date()`.
- Never hand-edit `src/lib/data/*.generated.ts` (refresh via `node scripts/sync-knowledge-db.mjs --manifest-only`).
