# GEMINI.md — GENSHU · 玄樞 Gemini Entrypoint

This file is a pointer for Gemini CLI and other Gemini agents. The single source of truth is [`AGENTS.md`](./AGENTS.md). Do not duplicate CIS, Layer DAG, or gate text here.

## Read first
1. [`docs/PROJECT_STATE.generated.md`](./docs/PROJECT_STATE.generated.md) — L0 live snapshot (never guess counts).
2. [`docs/CODEBASE_MAP.generated.md`](./docs/CODEBASE_MAP.generated.md) — L0 module map, shims, `>1500L` files.
3. [`AGENTS.md`](./AGENTS.md) — L1 hard invariants, Ask-First / Never, gate selection.
4. [`docs/AGENT_ROUTING.md`](./docs/AGENT_ROUTING.md) — 12-category task routing.

Nested contracts load with the matching tree:
- [`src/lib/data/AGENTS.md`](./src/lib/data/AGENTS.md)
- [`src/lib/utils/AGENTS.md`](./src/lib/utils/AGENTS.md)
- [`src/lib/engines/AGENTS.md`](./src/lib/engines/AGENTS.md)
- [`src/lib/renderers/AGENTS.md`](./src/lib/renderers/AGENTS.md)
- [`src/components/AGENTS.md`](./src/components/AGENTS.md)
- [`src/app/api/AGENTS.md`](./src/app/api/AGENTS.md)
- [`src/features/tarot/AGENTS.md`](./src/features/tarot/AGENTS.md)

Architecture DAG: [`ARCHITECTURE.md`](./ARCHITECTURE.md). Playbooks: [`docs/AI_DEVELOPER_GUIDE.md`](./docs/AI_DEVELOPER_GUIDE.md). Skill bundles: [`.agent/CATALOG.md`](./.agent/CATALOG.md). Retrieve first: `npm run rag -- "<keywords>"`. No hit = unrecorded.
