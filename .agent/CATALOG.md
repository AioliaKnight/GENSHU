# GENSHU · 玄樞 — Antigravity & Multi-Agent Skill Catalog

> Structured after `sickn33/antigravity-awesome-skills` for instant auto-discovery across **Google Antigravity IDE**, **Gemini CLI**, **Claude Code**, **Cursor**, and **Codex CLI**.
> Canonical skill sources live in `skills/*/SKILL.md` (single source of truth — never duplicate `SKILL.md` bodies).

## 1. Master Skill Index (15 Production Skills)

| Skill ID | Canonical Path | Domain | Load When... |
| :--- | :--- | :--- | :--- |
| `mingli-unified` | [`skills/mingli-unified/SKILL.md`](../skills/mingli-unified/SKILL.md) | 10-System Core & 11-tool MCP | Working on cross-system readings, Tarot 4-layer rules, `/api/analyze`, or `/api/mcp` |
| `metaphysics-algorithms` | [`skills/metaphysics-algorithms/SKILL.md`](../skills/metaphysics-algorithms/SKILL.md) | Algorithm Engineering | Modifying or adding deterministic engines in `src/lib/engines/` or DBs in `src/lib/data/` |
| `cis-editorial-design` | [`skills/cis-editorial-design/SKILL.md`](../skills/cis-editorial-design/SKILL.md) | CIS v7.5 & Editorial | Designing UI, Tri-Ground LOGO/VI, typography, Yang/Yin themes, copywriting, or modals |
| `mobile-ux-and-a11y` | [`skills/mobile-ux-and-a11y/SKILL.md`](../skills/mobile-ux-and-a11y/SKILL.md) | Mobile UX & WCAG 2.2 | Refactoring mobile layouts, tablists, drawers, touch targets (`>= 40px`, compact grid `>= 38px`), or keyboard nav |
| `react-nextjs-perf` | [`skills/react-nextjs-perf/SKILL.md`](../skills/react-nextjs-perf/SKILL.md) | Next.js 16 / React 19 | Optimizing bundles, `next/dynamic`, `LazyMotion`, `startTransition`, or API routes |
| `svg-craft` | [`skills/svg-craft/SKILL.md`](../skills/svg-craft/SKILL.md) | Organic SVG & Glyphs | Creating or editing brand marks, runes, Bindrunes, compasses, or sacred geometry |
| `playwright-e2e-and-tdd` | [`skills/playwright-e2e-and-tdd/SKILL.md`](../skills/playwright-e2e-and-tdd/SKILL.md) | Debugging, TDD & E2E | Debugging CI failures, writing guard tests (`scripts/tests/01–05`), or running Playwright |
| `monorepo-and-monetization` | [`skills/monorepo-and-monetization/SKILL.md`](../skills/monorepo-and-monetization/SKILL.md) | Monorepo, Supabase & IAP | Vertical apps (`GENSHU \| TAROT`/`BAZI`/`ZIWEI`), Supabase Auth/RLS (`vaultSync.ts`, `src/proxy.ts`), RevenueCat, or Stripe webhooks |
| `cross-tradition-dialectics` | [`skills/cross-tradition-dialectics/SKILL.md`](../skills/cross-tradition-dialectics/SKILL.md) | East-West Dialectics | Upgrading cross-system verification, intra-camp coherence, net-benefit framing, or comparative UI |
| `geo-mcp-and-pwa` | [`skills/geo-mcp-and-pwa/SKILL.md`](../skills/geo-mcp-and-pwa/SKILL.md) | GEO, MCP & PWA | Maintaining `/llms.txt`, `/llms-full.txt`, `/api/mcp`, `src/app/manifest.ts`, `PwaInstallBanner`, or `public/sw.js` (`/auth/` bypass) |
| `security-csp-and-a11y` | [`skills/security-csp-and-a11y/SKILL.md`](../skills/security-csp-and-a11y/SKILL.md) | CSP Security & A11y | Configuring `next.config.ts` CSP (`*.supabase.co` `connect-src`), OAuth/SW boundaries, or Playwright WCAG 2.2 AA gates |
| `i18n-and-offline-storage` | [`skills/i18n-and-offline-storage/SKILL.md`](../skills/i18n-and-offline-storage/SKILL.md) | i18n & IndexedDB | Planning `en`/`ja` localization (`i18next`/`next-intl`), Dexie.js offline storage, or SW cache versioning |
| `design-engineering-motion` | [`skills/design-engineering-motion/SKILL.md`](../skills/design-engineering-motion/SKILL.md) | Motion & Craft | Auditing/building transitions (`<= 300ms`), GPU-only transforms, hover isolation, or gesture craft (`emilkowalski/skills`) |
| `surgical-tdd-workflow` | [`skills/surgical-tdd-workflow/SKILL.md`](../skills/surgical-tdd-workflow/SKILL.md) | Surgical Diff & TDD | Planning multi-file features, minimal diffs, Red/Green TDD, and Skills+Hooks gates (`mattpocock/skills` × `andrej-karpathy-skills`) |
| `context-mode-hygiene` | [`skills/context-mode-hygiene/SKILL.md`](../skills/context-mode-hygiene/SKILL.md) | Context Engineering | Auditing >16 KB files/DBs, Think-in-Code scripts, FTS5/BM25-friendly docs, `docs/DEVIATIONS.md`, or local `context-mode` MCP |

## 2. Role-Based Skill Bundles (Load by Task Type)

- **Bundle A — Metaphysics Algorithm Engineer**: `mingli-unified` + `metaphysics-algorithms` + `cross-tradition-dialectics` + `surgical-tdd-workflow` + `playwright-e2e-and-tdd`
- **Bundle B — CIS & Mobile-First UI Designer**: `cis-editorial-design` + `design-engineering-motion` + `mobile-ux-and-a11y` + `react-nextjs-perf` + `svg-craft`
- **Bundle C — Monorepo, Growth & i18n Architect**: `monorepo-and-monetization` + `geo-mcp-and-pwa` + `i18n-and-offline-storage` + `react-nextjs-perf`
- **Bundle D — Release, Security & A11y Auditor**: `security-csp-and-a11y` + `playwright-e2e-and-tdd` + `cis-editorial-design` + `monorepo-and-monetization` + `context-mode-hygiene`

## 3. Executable Workflows (`.agent/workflows/`)

| Workflow | Path | Outcome |
| :--- | :--- | :--- |
| **Ship Feature** | [`workflows/ship-feature.md`](./workflows/ship-feature.md) | End-to-end UI/API feature delivery with CIS v7.5, surgical diff, verification gates, and doc sync |
| **Algorithm TDD** | [`workflows/algorithm-tdd.md`](./workflows/algorithm-tdd.md) | Safe deterministic engine / classical DB upgrade with anti-inflation & fuzz guards |
| **Extract Vertical App** | [`workflows/extract-vertical-app.md`](./workflows/extract-vertical-app.md) | Unbundle `GENSHU · TAROT` / `BAZI` / `ZIWEI` from shared core with Multi-SKU auth & IAP |
| **Security & CIS Audit** | [`workflows/security-and-cis-audit.md`](./workflows/security-and-cis-audit.md) | Pre-release CSP/HSTS, privacy, RLS, API rate-limit, Zero-Emoji, and WCAG 2.2 AA gate audit |
