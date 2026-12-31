# src/lib/data/AGENTS.md — Classical & Narrative Lexicon Subtree Contract

> Read root [`AGENTS.md`](../../../AGENTS.md) and [`docs/PROJECT_STATE.generated.md`](../../../docs/PROJECT_STATE.generated.md) first. This nested contract applies whenever editing `src/lib/data/**`. Engine rules stay in [`src/lib/engines/AGENTS.md`](../engines/AGENTS.md).

## Always
- Maintain clean domain modularity under `src/lib/data/` (the historical 108-module cap was lifted on 2026-12-28; keep live count synchronized in `kbManifest.generated.ts`, with a `>= 108` audited baseline floor).
- Keep this folder a pure leaf: `import type` from `../types` or sibling data modules only.
- Write consumer and narrative copy in Traditional Chinese (`zh-Hant` / `zh-TW`).
- Wrap every `lunar-typescript` text output with `toTraditionalDaoistText()` (`daoistMetaphysicsDB.ts`) **before** scoring, regex matching, or returning.
- Export new or deepened modules through `src/lib/data/index.ts` and register narrative sources in `unifiedKnowledgeRegistry.ts` when they feed `/api/kb`.
- After local DB edits, run `node scripts/sync-knowledge-db.mjs --manifest-only` then `npm run kb:audit`. Full `npm run kb:sync` needs `GITHUB_TOKEN` or `gh auth`.
- Filter files larger than 48 KB with a short script (`skills/context-mode-hygiene/SKILL.md`).

## Ask First
- Deleting or renaming an existing `*DB.ts` file or changing `unifiedKnowledgeRegistry.ts` IDs that `/api/kb` or MCP tools already expose.

## Never
- Never statically import large `src/lib/data/*` modules inside `"use client"` components; serve them through `/api/analyze` or `/api/kb`.
- Never import `src/lib/engines/*`, `src/components/*`, `@/app/*`, `window`, or `document`.
- Never hand-edit `kbManifest.generated.ts` or `githubResearchCatalog.generated.ts`.
- Never put pictorial emojis or fear-mongering fatalistic threats (`必然破產`, `注定離婚`, `必死無疑`, `命中注定失敗`, `無解絕路`) in narrative DBs (`吉凶` / `大凶` are allowed in objective, non-intimidating context).
