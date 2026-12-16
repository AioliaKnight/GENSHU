---
description: Core always-on Antigravity IDE rules for GENSHU · 玄樞 (mingli-studio).
---

# GENSHU · 玄樞 — Always-On Agent Rules

1. **Read Before Editing**: Load `AGENTS.md` and select the matching Skill Bundle in `.agent/CATALOG.md` before modifying code.
2. **Zero-LLM Deterministic Core**: Never introduce external LLM calls or `Math.random()` inside `src/lib/engines/`.
3. **Clean Layer DAG (Test #66)**: `src/lib/data/` -> `src/lib/utils/` -> `src/lib/engines/` -> `src/app/api/` & `src/components/` -> `src/app/`. Keep `src/lib/{data,utils,engines,types}` 100% DOM-free for future `packages/core` extraction.
4. **CIS v6.2 & Editorial Purity**: Use semantic CSS tokens only (no Tailwind rainbow hues, no drop shadows), zero pictorial emojis in `src/` (Test #62), zero `不是……而是……` / `並非……而是……` template loops, and zero `overflow-x-auto` studio feature menus (Test #70).
5. **Single Source of Truth & Official Domain**: Canonical production URL is `https://www.genshu.app` (never hardcode `mingli-studio.vercel.app`). Refresh `kbManifest.generated.ts` via `node scripts/sync-knowledge-db.mjs --manifest-only` (never hand-edit `*.generated.ts`). Sync `CHANGELOG.md` and affected internal docs on every release.
6. **Mandatory Gates**: Pass `npm run kb:audit`, `npm run typecheck`, and `npm run verify` (plus `npm run build && npm run test:e2e` on UI/route changes) before claiming completion.
