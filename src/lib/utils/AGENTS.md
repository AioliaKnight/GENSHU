# src/lib/utils/AGENTS.md — Shared Pure Utilities Subtree Contract

> Read root [`AGENTS.md`](../../../AGENTS.md) first. This nested contract applies whenever editing `src/lib/utils/**`. Layer DAG: `data/` -> `utils/` -> `engines/` & `renderers/`.

## Always
- Keep every helper pure, deterministic, and free of React, `window`, `document`, and network I/O.
- Reuse `mathCore.ts` (`clamp`, `round1–3`, `fnv1a32`, `mulberry32`, `pickByFingerprint`), `astroCore.ts`, and `ganZhiCore.ts`. Never re-declare local copies.
- Consumer day-master copy must use `dayMasterStrength.ts` 3-tier (`>=56` 身強 / `44–55` 中和 / `<=43` 身弱). 正格扶抑仍用 `baziEngine` 的 `>= 50`.
- Compatibility and narrative branch lookup must use `earthBranchInteractions.ts`. Primary natal/transit quotes must use `primaryTrigger.ts`.
- Daily civil cuts use `taipeiTime.ts` (`Asia/Taipei`). Copy join/dedupe uses `dedupeNarrative.ts`.

## Ask First
- Changing 3-tier cut-points, branch-table priority, or trigger severity ranks.

## Never
- Never import `src/lib/engines/*`, `src/components/*`, or `@/app/*`.
- Never introduce `Math.random()` or external LLM calls.
