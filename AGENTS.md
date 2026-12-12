# AGENTS.md — AI Coding Agent & Automation Contract

This repository (**MingLi Studio / 天機玄樞**) is a deterministic, zero-external-database East-West metaphysics platform built with **Next.js 15 (App Router)**, **React 19**, **TypeScript 5.8 (`strict: true`)**, and **Tailwind CSS v4**.

Read this file together with [`ARCHITECTURE.md`](./ARCHITECTURE.md), [`CONTRIBUTING.md`](./CONTRIBUTING.md), and [`skills/mingli-unified/SKILL.md`](./skills/mingli-unified/SKILL.md) before modifying code.

---

## 1. Runtime & Mandatory Verification Commands
- **Required Runtime**: **Node.js >= 22.0.0** (required for `node --experimental-strip-types` in `scripts/test-engines.mjs` and `@tailwindcss/oxide`).
- **Mandatory Gate Before Finishing Any Code Change**:
  ```bash
  npm run verify   # Runs: kb:audit -> test:engines (16/16) -> tsc --noEmit
  npm run build    # Full Next.js production build & route bundle verification
  ```
- **Weekly Automated KB Sync**: `npm run kb:sync` regenerates `src/lib/data/githubResearchCatalog.generated.ts` and `src/lib/data/kbManifest.generated.ts`. **Never hand-edit `*.generated.ts`.**

## 2. Hard Invariants (Never Violate)
1. **Deterministic Calculation First**:
   - All math/astronomy/chart logic in `src/lib/engines/` must be pure, deterministic, and offline-capable (no network calls inside engines).
   - Narrative variation must use deterministic hashing (e.g., FNV-1a `pickNarrativeVariant` / `pickEditorialVoice`), never `Math.random()` inside chart synthesis.
2. **Domain Purity & Anti-Boilerplate**:
   - **Tarot (`tarot78DB.ts`, `tarotEngine.ts`)**: Pure Rider-Waite-Smith psychological/archetypal meanings only. **ZERO** financial/investing jargon (`投資倉位`, `現金流`, `抄底`, `滿倉`, `黑天鵝`, `高槓桿`, etc.).
   - **Zero Double Punctuation**: Never emit `。。` in generated strings (asserted by test 10).
   - **Anti-Boilerplate**: Cross-chart outputs must reflect actual chart inputs (asserted by test 16).
   - **No Robotic Meta-Labels**: Never expose `"AI 推薦"` or `"演算法演算"` in user-facing copy.
3. **Client Bundle Hygiene**:
   - Do **not** statically import large `src/lib/data/*` files into `"use client"` components when data can be computed in `/api/analyze` or queried via `GET /api/kb`.
   - Heavy secondary tabs, 3D canvases, studios, and modals MUST be wrapped in `next/dynamic(..., { ssr: false })`.
4. **Font Loading Stability**:
   - Keep `Inter` in `next/font/google`, and keep `Noto Sans TC` / `Noto Serif TC` loaded via Google Fonts CSS2 `<link>` in `src/app/layout.tsx` (do not revert CJK fonts to `next/font/google`, which causes intermittent webpack loader crashes in CI).
5. **Dual Theme & Accessibility**:
   - Always use semantic CSS variables from `src/app/globals.css` (`--bg-page`, `--bg-card`, `--text-main`, `--text-muted`, `--accent-gold`, `--accent-cinnabar`, etc.) so both **宣紙墨韻** (light) and **墨玉金箋** (`.theme-ink` dark) maintain high contrast.
   - Preserve `:focus-visible`, `aria-current`, and `prefers-reduced-motion` safeguards.
6. **Local-First Privacy & API Safety**:
   - Never persist personal birth inputs on the server; client persistence belongs in `src/lib/storage.ts` + `src/lib/vaultDB.ts`.
   - Every API route must validate inputs (HTTP `400` on bad payloads) and wrap any outbound `fetch` with `AbortSignal.timeout(...)`.

## 3. Change Routing Map
| Task | Primary Files | Required Follow-Up |
| :--- | :--- | :--- |
| Add/modify metaphysics engine rule | `src/lib/engines/<system>Engine.ts` | Add/update assertion in `scripts/test-engines.mjs` |
| Expand classical canon DB | `src/lib/data/<domain>DB.ts` | Register in `unifiedKnowledgeRegistry.ts` + verify `npm run kb:audit` |
| Expand plain-language / glossary terms | `src/lib/plainGuides.ts`, `src/lib/glossary.ts` | Check for duplicate object keys via `npm run typecheck` |
| Add/modify UI panel or sub-studio | `src/components/panels/` | Lazy-load heavy sub-views with `next/dynamic`; verify Day & Night CSS vars |
| Add/modify API endpoint | `src/app/api/<route>/route.ts` | Validate payload + update `ARCHITECTURE.md` API table |
| Update project architecture or release | `CHANGELOG.md`, `ARCHITECTURE.md`, `README.md` | Keep counts aligned with `kbManifest.generated.ts` |
