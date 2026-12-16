---
description: Safe deterministic metaphysics algorithm and classical DB evolution workflow (TDD).
---

# Workflow: Algorithm & Classical DB TDD

**Load Bundle**: `mingli-unified` + `metaphysics-algorithms` + `playwright-e2e-and-tdd`

## Steps
1. **Consult Specs**: Read `docs/ALGORITHM_SPEC_ATLAS.md` and the target engine in `src/lib/engines/` + DB in `src/lib/data/`.
2. **Enforce Domain Invariants**:
   - Wrap all `lunar-typescript` outputs with `toTraditionalDaoistText()` before scoring or regex filtering.
   - Anchor zodiac strictly to LiChun (`yearZhi`), never Lunar New Year.
   - Strip planetary glyphs (`☉☽☿♀♂♃♄♅♆♇`) and retrograde markers (`℞`) before string matching.
   - Zero hardcoded years/dates (derive dynamically from `new Date()`) and zero `Math.random()` inside chart synthesis.
   - Keep scores calibrated (anti-inflation) so contrasting birth charts produce meaningfully distinct outputs.
3. **Pure Layer Check (Test #66)**: Ensure new DB files in `src/lib/data/` never import `src/lib/engines/`, and export them via `src/lib/data/index.ts`.
4. **Write Failing Test First**: Add deterministic assertions to `scripts/tests/01-classic-engines.mjs`, `02-living-chart.mjs`, or `05-golden-and-fuzz.mjs`.
5. **Refresh & Verify**:
   - Run `node scripts/sync-knowledge-db.mjs --manifest-only && npm run kb:audit`.
   - Run `npm run typecheck && npm run verify`.
6. **Document**: Update `docs/ALGORITHM_SPEC_ATLAS.md` and `CHANGELOG.md`.
