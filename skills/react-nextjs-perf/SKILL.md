---
name: react-nextjs-perf
description: >-
  GENSHU · 天機玄樞 Next.js 16 + React 19 Performance & Bundle Hygiene Skill (v1.0.0).
  Distilled from Vercel's vercel-react-best-practices and adapted strictly for mingli-studio's
  zero-LLM deterministic architecture, 6-layer 19-page SSG routing, and 55-DB client bundle boundary.
  Use whenever adding/refactoring React components, API routes, dynamic imports, animations, or data fetching.
metadata:
  version: "1.0.0"
---

# GENSHU React & Next.js Performance Skill (v1.0.0)

> Prioritized engineering rules adapted from `vercel-labs/agent-skills` (`vercel-react-best-practices`) for `GENSHU · 天機玄樞` (Next.js 16.5 Turbopack + React 19 + TypeScript 5.8).

---

## Priority 1 · Critical — Bundle Size & Client/Server Isolation

1. **Zero Heavy DB Imports in Client Bundles (`bundle-server-only`)**:
   - **Never** statically import large `src/lib/data/*` files inside `"use client"` components when the data can be served by `POST /api/analyze` or `GET /api/kb` (enforced by Test #32).
   - Use `import type { ... }` (`src/lib/kbApiTypes.ts`, `src/lib/types.ts`) for client type annotations.
2. **Dynamic Import Heavy Studios, Modals & WebGL (`bundle-dynamic-imports`)**:
   - Wrap secondary module panels, 3D visualizers (`KabbalahTree3DCanvas.tsx` / `three`), chart modals, and studios with `next/dynamic(..., { ssr: false })` inside `PanelErrorBoundary`.
   - Keep `three` isolated exclusively inside `KabbalahTree3DCanvas.tsx` and keep `@types/three` in `devDependencies`.
3. **Prefer `LazyMotion` + `m.*` Over Full `motion.*` (`bundle-motion`)**:
   - `AppMotionProvider` (`src/components/common/MotionPrimitives.tsx`) provides `<LazyMotion features={domAnimation}>`.
   - For new lightweight fade/slide transitions, import `{ m } from "framer-motion"` instead of pulling full gesture/drag/layout animation code unless drag/layout is genuinely required.
4. **Optimize Package Imports (`bundle-barrel-imports`)**:
   - Keep icon/chart/UI libraries (`lucide-react`, `recharts`, `framer-motion`, `@radix-ui/*`, `sonner`) registered in `next.config.ts` `experimental.optimizePackageImports`.
   - Never import entire libraries via wildcard (`import * as Icons from "lucide-react"`).

---

## Priority 2 · High — Eliminating Waterfalls & API Speed

1. **Parallelize Independent Async Work (`async-parallel`)**:
   - Never `await` independent fetches sequentially in client effects or API routes; launch with `Promise.all(...)` / `Promise.allSettled(...)`.
2. **Stateless Deterministic API Caching & Observability (`server-cache-lru`)**:
   - Route full-chart computation through `sharedAnalysisCache.getOrCompute(...)` (`src/lib/engines/analysisCache.ts`) and emit `Server-Timing` headers.
   - Serve encyclopedia queries via `GET /api/kb` with `Cache-Control: public, s-maxage=3600, stale-while-revalidate=86400`.
3. **Abortable Fetches & Outbound Timeouts (`client-abort-safe`)**:
   - Every client `fetch()` in `useEffect` or user actions MUST attach an `AbortController` and abort on unmount or re-trigger (Test #37).
   - Every server outbound `fetch()` MUST include `AbortSignal.timeout(...)`.

---

## Priority 3 · Medium — Re-Render, Paint & Hydration Stability

1. **Non-Urgent State Updates via `startTransition` (`rerender-transitions`)**:
   - Wrap heavy 19-module tab switches (`StudioAppClient.tsx`) and large encyclopedia filter updates in `startTransition(() => setState(...))` so UI clicks stay responsive.
2. **Off-Screen Paint Optimization (`rendering-content-visibility`)**:
   - Apply `.cv-auto` (`content-visibility: auto; contain-intrinsic-size: auto 320px;`, defined in `src/app/globals.css`) to long off-screen encyclopedia lists or multi-section readings to reduce initial layout cost.
3. **Zero SSR / Hydration Drift (`hydration-no-flicker`)**:
   - Never render `new Date()` directly in SSR JSX where server and client timezones/seconds can diverge; initialize with a deterministic fallback and sync in `useEffect` (like `FengShuiLuopan.tsx`), or guard with client-mounted state.
   - Never hardcode stale calendar years (`"2026-06-15"`, `max="2026-12-31"`).
4. **Keep Component Files Under ~800 Lines**:
   - When a panel or modal exceeds ~800 lines, decompose by tab/section into a sibling folder (`panels/<module>/` or `common/<feature>/`) following the `v9.65` modular pattern.
