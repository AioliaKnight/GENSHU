---
description: Pre-release security, local-first privacy, CIS v7.5 visual & Tri-Ground LOGO purity, and mobile UX audit.
---

# Workflow: Security & CIS v7.5 Pre-Release Audit

**Load Bundle**: `playwright-e2e-and-tdd` + `cis-editorial-design` + `monorepo-and-monetization`

## Steps
1. **Privacy, CSP & Secret Hygiene**:
   - Confirm zero secrets (`SUPABASE_SECRET_KEY` / `SUPABASE_SERVICE_ROLE_KEY`) in `NEXT_PUBLIC_*` or client bundles, and verify `.env.local` & `supabase/.temp/` are gitignored.
   - Verify `next.config.ts` CSP `connect-src` allows `https://*.supabase.co wss://*.supabase.co` and `public/sw.js` bypasses `/api/` and `/auth/`.
   - Verify all API routes in `src/app/api/` use `apiGuard.ts` validation, rate limiting, and `AbortSignal.timeout(...)` on outbound fetches.
2. **CIS v7.5 Tri-Ground VI, Script Purity & Consumer-Facing VI Confidentiality**:
   - Verify zero raw internal CIS version numbers, Pantone codes, WCAG ratios, hex swatch tables, print tolerances, or SVG download kits appear on consumer-facing frontend routes (`/`, `/home`, `/brand`, modals, tooltips); all raw VI specs live strictly in `BRAND_CIS.md` and `src/lib/palette.ts`.
   - Verify all 9 Tri-Ground SVGs (`public/brand/genshu-{mark,lockup,lockup-stacked}-{celadon,white,gold}.svg`) exist and stay synced with `TRI_GROUND_VI_SPECS` in `src/lib/palette.ts`.
   - Confirm print headers (`ProWorkbenchBar.tsx`, `LegalPageShell.tsx`) use `variant="white"`, Master/dark folios use `variant="obsidian"`, PWA/modals use `variant="celadon-ground"`, and `[module]/opengraph-image.tsx` uses unified flagship Celadon (`TRI_GROUND_VI_SPECS.celadon`).
   - Zero pictorial emojis in `src/` (Test #62).
   - Zero hardcoded Tailwind rainbow classes or heavy drop shadows (Test #35).
   - Zero legacy `天機玄樞` in active consumer UI (permitted only in SEO `keywords`/`alternateName` and historical `CHANGELOG.md`).
   - Zero `不是……而是……` / `並非……而是……` loops in core narrative files (Test #70).
3. **Mobile-First & Ethical Paywall Audit**:
   - Zero `overflow-x-auto` on studio `role="tablist"` / feature menus (Test #70).
   - Zero `100vh` (use `dvh`), primary CTA touch targets **`>= 40px`（緊湊網格例外 `>= 38px`）**, and ethical `PaywallGate` / `PricingModal` (zero fake countdowns or dark patterns).
4. **Execute Full Verification Ladder**:
   - `npm run tarot:audit`
   - `npm run kb:audit`
   - `npm run typecheck`
   - `npm run verify`
   - `npm run build && npm run test:e2e`

## Extended Security Checklist (Benchmarked against `trailofbits/skills`)
- **Webhook Authenticity**: Verify `src/app/api/webhooks/stripe/route.ts` uses constant-time `crypto.timingSafeEqual` HMAC-SHA256 verification and enforces a 300-second replay tolerance window.
- **Rate-Limit Isolation**: Confirm `GENSHU_E2E_LOCAL_BYPASS` in `src/lib/apiGuard.ts` only bypasses local loopback traffic and NEVER bypasses proxied external IPs (`cf-connecting-ip` or public `x-forwarded-for`).
