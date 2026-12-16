# GENSHU · 玄樞 — Antigravity & Multi-Agent Skill Catalog

> Structured after `sickn33/antigravity-awesome-skills` for instant auto-discovery across **Google Antigravity IDE**, **Gemini CLI**, **Claude Code**, **Cursor**, and **Codex CLI**.
> Canonical skill sources live in `skills/*/SKILL.md` (single source of truth — never duplicate `SKILL.md` bodies).

## 1. Master Skill Index (9 Production Skills)

| Skill ID | Canonical Path | Domain | Load When... |
| :--- | :--- | :--- | :--- |
| `mingli-unified` | [`skills/mingli-unified/SKILL.md`](../skills/mingli-unified/SKILL.md) | 10-System Core & MCP | Working on cross-system readings, Tarot 4-layer rules, `/api/analyze`, or `/api/mcp` |
| `metaphysics-algorithms` | [`skills/metaphysics-algorithms/SKILL.md`](../skills/metaphysics-algorithms/SKILL.md) | Algorithm Engineering | Modifying or adding deterministic engines in `src/lib/engines/` or DBs in `src/lib/data/` |
| `cis-editorial-design` | [`skills/cis-editorial-design/SKILL.md`](../skills/cis-editorial-design/SKILL.md) | CIS v6.2 & Editorial | Designing UI, typography, Yang/Yin themes, copywriting, or modals |
| `mobile-ux-and-a11y` | [`skills/mobile-ux-and-a11y/SKILL.md`](../skills/mobile-ux-and-a11y/SKILL.md) | Mobile UX & WCAG 2.2 | Refactoring mobile layouts, tablists, drawers, touch targets (`>= 44px`), or keyboard nav |
| `react-nextjs-perf` | [`skills/react-nextjs-perf/SKILL.md`](../skills/react-nextjs-perf/SKILL.md) | Next.js 16 / React 19 | Optimizing bundles, `next/dynamic`, `LazyMotion`, `startTransition`, or API routes |
| `svg-craft` | [`skills/svg-craft/SKILL.md`](../skills/svg-craft/SKILL.md) | Organic SVG & Glyphs | Creating or editing brand marks, runes, Bindrunes, compasses, or sacred geometry |
| `playwright-e2e-and-tdd` | [`skills/playwright-e2e-and-tdd/SKILL.md`](../skills/playwright-e2e-and-tdd/SKILL.md) | Debugging, TDD & E2E | Debugging CI failures, writing guard tests (`scripts/tests/01–05`), or running Playwright |
| `monorepo-and-monetization` | [`skills/monorepo-and-monetization/SKILL.md`](../skills/monorepo-and-monetization/SKILL.md) | Monorepo, RLS & IAP | Extracting vertical apps (`GENSHU · TAROT`/`BAZI`/`ZIWEI`), Supabase RLS, RevenueCat, or `next-intl` |
| `cross-tradition-dialectics` | [`skills/cross-tradition-dialectics/SKILL.md`](../skills/cross-tradition-dialectics/SKILL.md) | East-West Dialectics | Upgrading cross-system verification, intra-camp coherence, net-benefit framing, or comparative UI |

## 2. Role-Based Skill Bundles (Load by Task Type)

- **Bundle A — Metaphysics Algorithm Engineer**: `mingli-unified` + `metaphysics-algorithms` + `cross-tradition-dialectics` + `playwright-e2e-and-tdd`
- **Bundle B — CIS & Mobile-First UI Designer**: `cis-editorial-design` + `mobile-ux-and-a11y` + `react-nextjs-perf` + `svg-craft`
- **Bundle C — Monorepo & Monetization Architect**: `monorepo-and-monetization` + `react-nextjs-perf` + `cis-editorial-design`
- **Bundle D — Release & Security Auditor**: `playwright-e2e-and-tdd` + `cis-editorial-design` + `monorepo-and-monetization`

## 3. Executable Workflows (`.agent/workflows/`)

| Workflow | Path | Outcome |
| :--- | :--- | :--- |
| **Ship Feature** | [`workflows/ship-feature.md`](./workflows/ship-feature.md) | End-to-end UI/API feature delivery with CIS v6.2, verification gates, and doc sync |
| **Algorithm TDD** | [`workflows/algorithm-tdd.md`](./workflows/algorithm-tdd.md) | Safe deterministic engine / classical DB upgrade with anti-inflation & fuzz guards |
| **Extract Vertical App** | [`workflows/extract-vertical-app.md`](./workflows/extract-vertical-app.md) | Unbundle `GENSHU · TAROT` / `BAZI` / `ZIWEI` from shared core with Multi-SKU auth & IAP |
| **Security & CIS Audit** | [`workflows/security-and-cis-audit.md`](./workflows/security-and-cis-audit.md) | Pre-release privacy, RLS, API rate-limit, Zero-Emoji, and mobile UX gate audit |

- `skills/geo-mcp-and-pwa/SKILL.md` — GEO (`/llms.txt`, `/llms-full.txt`), MCP JSON-RPC & Offline-First PWA Manifest standards.
