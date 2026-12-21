# GENSHU · 玄樞 — Architecture Deviations & Deliberate Decisions (`DEVIATIONS.md`)

> Adopted from `mksglu/context-mode` (`docs/architecture/modules/DEVIATIONS.md` pattern).
> Records intentional gaps between historical design docs/conventions and actual production code so AI agents and contributors never accidentally "revert" deliberate product decisions.

| Date | File / Scope | Question | Decision | Reason |
| :--- | :--- | :--- | :--- | :--- |
| 2026-12-21 | `src/app/api/` · `AGENTS.md` | Why is there no `/api/consult` or `OPENAI_API_KEY` LLM chat endpoint despite early roadmap mentions? | Intentionally sunset external LLM wrappers; 100% deterministic astronomical + 108-DB core. | Eliminates AI hallucination & token marginal cost (92%–96% target margin) while exposing `/api/mcp` as an upstream fact layer for external AI assistants. |
| 2026-12-21 | `package.json` · `src/app/api/mcp/route.ts` | Why keep `@opentelemetry/api` while removing `@vercel/otel` and `@opentelemetry/api-logs`? | Keep only `@opentelemetry/api` (`v12.237`). | `src/app/api/mcp/route.ts` directly imports `trace` and `SpanStatusCode` from `@opentelemetry/api`; the other two packages had zero imports in `src/`. |
| 2026-12-21 | `src/features/tarot/` | Why were `CustomSpreadStudio.tsx` and `FreeformTabletopStudio.tsx` deleted instead of hidden? | Permanently removed (`v12.239`); divination tab renders the classic 10-spread workspace directly. | Reduces UI cognitive load and maintenance surface; keeps `/tarot-app` focused on calm, high-craft classic spreads. |
| 2026-12-21 | `src/features/tarot/core/academyCurriculumDB.ts` | Why are GitHub open-source project attributions excluded from Tarot Academy resources? | Removed all 8 GitHub project listings (`v12.238`); keep classical Tarot bibliography only. | Consumer-facing Tarot UI avoids engineering/open-source jargon and stays cohesive with the Song-kiln editorial voice (enforced by `npm run sync:audit`). |
| 2026-12-21 | `src/lib/supabase/authActions.ts` · `src/app/auth/callback/route.ts` | Why store post-login return path in a short-lived `genshu_auth_return_to` cookie instead of `?next=` query param? | Use exact `/auth/callback` `redirectTo` + `SameSite=Lax` cookie (`v12.237`). | Prevents Supabase Redirect URL allowlist from stripping query parameters and bouncing `/tarot-app` sign-ins back to the flagship homepage. |
