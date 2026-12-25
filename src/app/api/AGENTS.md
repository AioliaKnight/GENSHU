# src/app/api/AGENTS.md — Serverless API Subtree Contract

> Read root [`AGENTS.md`](../../../AGENTS.md) and [`docs/PROJECT_STATE.generated.md`](../../../docs/PROJECT_STATE.generated.md) first. This nested contract applies whenever editing `src/app/api/**`. Live route list: L0 snapshot section 5.

## Always
- Keep the Layer DAG unidirectional: API routes call `src/lib/engines/`, `src/lib/utils/`, `src/lib/mcp/`, and `src/lib/data/`. They never import `src/components/*`.
- Validate every payload with `src/lib/apiGuard.ts` and return `400` on invalid input. Apply rate and size guards. Wrap outbound `fetch` with `AbortSignal.timeout(...)`.
- Keep `/api/mcp` a deterministic fact layer (JSON-RPC 2.0, `tools/list` / `tools/call`). The live manifest is **11 tools** in `src/lib/mcp/manifest.ts`, including `mingli_ziwei_stress_heatmap` and `mingli_pattern_catalog`. Existing tool names and output fields stay backward compatible. Heatmap birth input goes through shared normalization; default `startYear` is the Taipei civil year.
- Derive calendar "today" and Taipei wall times through `src/lib/utils/taipeiTime.ts` (`Asia/Taipei`). Do not use UTC `toISOString()` dates for daily cuts.
- Keep product responses zero-LLM: engines compute; routes serialize.

## Ask First
- Breaking `/api/mcp` or `/api/mcp-export` schema, tool names, or `genshu-ai-chart-pack` protocol versions.
- Editing `supabase/migrations/`, `src/lib/entitlements.ts`, `src/lib/legal.ts`, auth session crypto, or RLS-facing routes (`/api/account/delete`, `/api/supabase/health`, `/api/cloud/backup`).
- Removing a public API route.

## Never
- Never introduce external LLM calls or generative wrappers inside product API routes.
- Never import React UI or `src/components/*` into route handlers.
- Never skip `apiGuard` validation on write endpoints.
- Never hardcode calendar years; derive from request input or `taipeiTime.ts`.
