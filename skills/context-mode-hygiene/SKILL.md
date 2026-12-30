---
name: context-mode-hygiene
description: Context-window optimization and Think-in-Code engineering practices adapted from mksglu/context-mode for GENSHU · 玄樞. Use when auditing large DBs, reading >48 KB files, running multi-file scans, authoring FTS5/BM25-friendly docs, or pairing with the optional local context-mode MCP server.
---

# GENSHU · 玄樞 — Context-Mode Hygiene & Think-in-Code Skill

> Adapted from `mksglu/context-mode` ("the other half of context engineering": keep raw bulk data out of the agent context window so reasoning stays sharp across long sessions).

## 1. Core Principles (Works With or Without MCP Plugin)
1. **Think in Code, Not in Context**:
   - Never read 20+ files or multi-thousand-line DBs into chat context just to count, filter, or compare fields.
   - Write a short Node (`>= 22`) or Python script to scan `src/lib/data/` (live count in L0 `docs/PROJECT_STATE.generated.md`, `>= 108` baseline), `src/lib/engines/` (live file count in L0 `docs/PROJECT_STATE.generated.md`), or `src/features/tarot/` and print only the concise structured summary to stdout.
2. **48 KB Full-Read Cap**:
   - Living docs and modules `<= 48 KB` may be read directly in one pass.
   - Never read entire files larger than ~48 KB or marked `>1500L` (`docs/BUSINESS_BLUEPRINT.md`, `docs/CODEBASE_MAP.generated.md`, `docs/archive/CHANGELOG_ARCHIVE.md`, `public/night/space*.js`, `src/lib/data/kangxiAnd81DB.ts`, `baziClassicalDeepDB.ts`, `kbManifest.generated.ts`, `academyQuizDB.ts`) into context.
   - Always use targeted line ranges (`StartLine`/`EndLine`), `grep`/`rg`, or a filter script.
3. **Heading-Scoped Markdown Authoring (FTS5 / BM25 Friendly)**:
   - Keep each `##` / `###` documentation section self-contained and ideally `<= 8 KB` (UTF-8 Traditional Chinese), with descriptive headings and unbroken code fences.
   - This ensures both local SQLite FTS5 (`BM25 + Porter + Trigram + RRF`) and standard `rg` searches retrieve exact chunks without pulling in unrelated history.
4. **Log Intentional Gaps in `docs/DEVIATIONS.md`**:
   - When an intentional architectural decision diverges from an older roadmap or textbook convention, record a 1-row entry (Date, Scope, Question, Decision, Reason) in `docs/DEVIATIONS.md` so future agents never "fix" deliberate decisions.

## 2. Optional Local `context-mode` MCP Integration (Dev-Only)
- **Runtime**: Node.js `>= 22.5` (uses built-in `node:sqlite` FTS5; 100% local, zero telemetry).
- **License Note**: Elastic License 2.0 (ELv2) — free for local/internal development; do not bundle or resell inside GENSHU production code or hosted services.
- **Minimal MCP Setup** (Antigravity / Claude Code / Gemini CLI):
  ```bash
  # Pure MCP server (sandboxed ctx_execute + SQLite FTS5 ctx_index / ctx_search)
  npx -y context-mode
  ```
- **Routing Rule**: When `context-mode` MCP tools are available, route large command dumps, web fetches, and multi-file searches through `ctx_execute` / `ctx_index` / `ctx_search` rather than raw shell dumps. In pure-MCP hosts without lifecycle hooks, this skill + `AGENTS.md` provide the routing discipline.
