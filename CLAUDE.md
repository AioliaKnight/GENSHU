# CLAUDE.md — GENSHU · 玄樞 Cross-Agent Entrypoint

This file is a pointer. The primary contract is [`AGENTS.md`](./AGENTS.md).

## Read first
1. [`docs/PROJECT_STATE.generated.md`](./docs/PROJECT_STATE.generated.md) — L0 live snapshot (never guess counts).
2. [`AGENTS.md`](./AGENTS.md) — L1 hard invariants, Ask-First / Never, gate selection.
3. [`docs/AGENT_ROUTING.md`](./docs/AGENT_ROUTING.md) — 12-category task routing.
4. [`docs/CODEBASE_MAP.generated.md`](./docs/CODEBASE_MAP.generated.md) — L0 module map, shims, `>1500L` files.

Nested contracts load with the matching tree: [`src/lib/data/AGENTS.md`](./src/lib/data/AGENTS.md), [`src/lib/engines/AGENTS.md`](./src/lib/engines/AGENTS.md), [`src/components/AGENTS.md`](./src/components/AGENTS.md), [`src/app/api/AGENTS.md`](./src/app/api/AGENTS.md), [`src/features/tarot/AGENTS.md`](./src/features/tarot/AGENTS.md).

Architecture DAG: [`ARCHITECTURE.md`](./ARCHITECTURE.md). Developer playbooks: [`docs/AI_DEVELOPER_GUIDE.md`](./docs/AI_DEVELOPER_GUIDE.md). Retrieve first: `npm run rag -- "<keywords>"`.

## Core guardrails
- Keep the audited lexicon at the 108-module cap; never add a 109th `src/lib/data/*DB.ts`.
- Keep chart engines zero-LLM and free of `Math.random()`.
- Ask First: `supabase/migrations/`, `src/lib/entitlements.ts`, `src/lib/legal.ts`, removing user-facing routes.
