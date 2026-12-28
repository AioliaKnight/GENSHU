---
name: playwright-e2e-and-tdd
description: >-
  GENSHU · 玄樞 Systematic Debugging, Playwright 20-Route E2E & Anti-Regression TDD Skill (v1.0.0).
  Synthesizes obra/superpowers (systematic-debugging, TDD, verification-before-completion),
  playwright-skill browser automation patterns, and mingli-studio's 5-suite verification ladder.
  Use whenever debugging CI failures, writing new engine/editorial guard tests, running Playwright
  smoke checks, or preparing release patches.
metadata:
  version: "1.0.0"
---

# GENSHU Verification, Playwright E2E & Anti-Regression Skill (v1.0.0)

> Distilled from `obra/superpowers` (`systematic-debugging`, `verification-before-completion`), `travisvn/awesome-claude-skills` (`playwright-skill`), and GENSHU's 5 modular test suites.

---

## 1. The 5-Step Verification Ladder (Zero Unverified Claims)

Never report a task complete from memory or partial assumptions. Execute in order:

```bash
npm run kb:audit   # 1. Offline audit of all audited classical/narrative DB modules (zero network)
npm run typecheck  # 2. Strict TypeScript check (tsc --noEmit)
npm run verify     # 3. All 5 modular suites (01–05, 37 tests) + typecheck
npm run build      # 4. Next.js 16 production & 20-route SSG build
npm run test:e2e   # 5. Playwright 20-route × Desktop/Mobile × Yang/Yin smoke suite
```

### Offline KB Manifest Sync vs. Live GitHub Sync
- **Local DB edits (offline)**: Always run `node scripts/sync-knowledge-db.mjs --manifest-only` to refresh `kbManifest.generated.ts` while preserving `githubResearchCatalog.generated.ts` (zero GitHub API rate-limit risk).
- **Live GitHub catalog refresh**: Requires authenticated `GITHUB_TOKEN` or `gh auth` (`npm run kb:sync`); aborts automatically if fewer than `max(80, 75%)` repos succeed.

---

## 2. Systematic Debugging Protocol (Root Cause Before Fix)

1. **Reproduce deterministically**: Capture the exact failing test number, stack trace, or CI annotation before editing any file.
2. **Isolate the layer**:
   - Calculation / symbol mismatch → `src/lib/engines/` (add unit assertion in Suite `01`–`03` or `05`).
   - Classical text / count drift → `src/lib/data/` + `scripts/sync-knowledge-db.mjs` (`kb:audit`).
   - UI / layout / editorial / doc drift → `src/components/` + `scripts/tests/04-editorial-guards.mjs`.
3. **Add a permanent guard**: Whenever a bug class recurs (e.g., hidden horizontal-scroll tablists, `☉`/`℞` symbol mismatch, hardcoded dates), encode a static or behavioral assertion in Suite `04` or `05` so CI permanently blocks regressions.

---

## 3. Playwright 20-Route E2E Best Practices (`scripts/smoke-e2e.mjs`)

- **Viewport Matrix**: Test both `390×844` (Mobile) and `1440×900` (Desktop) across Yang (`:root`) and Yin (`.theme-ink`) themes.
- **Core Invariants per Route**:
  - HTTP `200`, zero `console.error`, zero `pageerror`, zero React hydration mismatch warnings.
  - Zero horizontal document overflow (`document.documentElement.scrollWidth <= window.innerWidth + 1`).
  - Zero raw `undefined` / `NaN` / `[object Object]` text leaks in rendered DOM.
  - All `role="tablist"` buttons are reachable without horizontal scroll clipping.

---

## 4. Mandatory Release & Internal Docs Sync Checklist

Every code, engine, UI/UX, or guardrail change MUST update affected internal docs in the same commit/patch:
- `CHANGELOG.md` (new version entry)
- `ARCHITECTURE.md` (milestone & module highlights)
- `AGENTS.md` & `docs/AI_DEVELOPER_GUIDE.md` (new guardrails, gotchas, file paths)
- `BRAND_CIS.md` (any new UI/UX or visual invariant)
- `docs/BUSINESS_BLUEPRINT.md`, `docs/PITCH_DECK_SCRIPT.md`, `docs/PLATFORM_SCALE_AND_MONETIZATION_ROADMAP.md` (whenever version baseline, engine/DB/test counts, or capabilities advance)
