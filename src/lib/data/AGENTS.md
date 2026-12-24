# src/lib/data/AGENTS.md — Classical & Narrative Lexicon Subtree Contract

> Read root [`AGENTS.md`](../../../AGENTS.md) and [`docs/PROJECT_STATE.generated.md`](../../../docs/PROJECT_STATE.generated.md) first. This nested contract applies whenever editing `src/lib/data/**`. Engine rules stay in [`src/lib/engines/AGENTS.md`](../engines/AGENTS.md).

## Always
- Keep the audited lexicon at a hard **108-module cap**. Deepen existing `*DB.ts` files in place; never add a 109th lexicon. Live count lives in `kbManifest.generated.ts`.
- Keep this folder a pure leaf: `import type` from `../types` or sibling data modules only.
- Write consumer and narrative copy in Traditional Chinese (`zh-Hant` / `zh-TW`).
- Wrap every `lunar-typescript` text output with `toTraditionalDaoistText()` (`daoistMetaphysicsDB.ts`) **before** scoring, regex matching, or returning.
- Export new or deepened modules through `src/lib/data/index.ts` and register narrative sources in `unifiedKnowledgeRegistry.ts` when they feed `/api/kb`.
- After local DB edits, run `node scripts/sync-knowledge-db.mjs --manifest-only` then `npm run kb:audit`. Full `npm run kb:sync` needs `GITHUB_TOKEN` or `gh auth`.
- Filter files larger than 16 KB with a short script (`skills/context-mode-hygiene/SKILL.md`).

## Ask First
- Lifting the 108-module cap or adding a new `*DB.ts` file.
- Changing `unifiedKnowledgeRegistry.ts` IDs that `/api/kb` or MCP tools already expose.

## Never
- Never statically import large `src/lib/data/*` modules inside `"use client"` components; serve them through `/api/analyze` or `/api/kb`.
- Never import `src/lib/engines/*`, `src/components/*`, `@/app/*`, `window`, or `document`.
- Never hand-edit `kbManifest.generated.ts` or `githubResearchCatalog.generated.ts`.
- Never put pictorial emojis, fatalistic `吉凶` / `大凶`, or repetitive `不是……而是……` / `並非……而是……` loops in narrative DBs.
