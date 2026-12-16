---
description: Pre-release security, local-first privacy, CIS v6.2 visual purity, and mobile UX audit.
---

# Workflow: Security & CIS v6.2 Pre-Release Audit

**Load Bundle**: `playwright-e2e-and-tdd` + `cis-editorial-design` + `monorepo-and-monetization`

## Steps
1. **Privacy & Secret Hygiene**:
   - Confirm zero secrets or `SUPABASE_SERVICE_ROLE_KEY` in `NEXT_PUBLIC_*` or client bundles.
   - Verify all API routes in `src/app/api/` use `apiGuard.ts` validation, rate limiting, and `AbortSignal.timeout(...)` on outbound fetches.
2. **CIS v6.2 & Editorial Purity**:
   - Zero pictorial emojis in `src/` (Test #62).
   - Zero hardcoded Tailwind rainbow classes or heavy drop shadows (Test #35).
   - Zero legacy `天機玄樞` in active consumer UI (permitted only in SEO `keywords`/`alternateName` and historical `CHANGELOG.md`).
   - Zero `不是……而是……` / `並非……而是……` loops in core narrative files (Test #70).
3. **Mobile-First & Ethical Paywall Audit**:
   - Zero `overflow-x-auto` on studio `role="tablist"` / feature menus (Test #70).
   - Zero `100vh` (use `dvh`), `>= 44px` primary CTA touch targets, and ethical `PaywallGate` / `PricingModal` (zero fake countdowns or dark patterns).
4. **Execute Full Verification Ladder**:
   - `npm run kb:audit`
   - `npm run typecheck`
   - `npm run verify`
   - `npm run build && npm run test:e2e`
