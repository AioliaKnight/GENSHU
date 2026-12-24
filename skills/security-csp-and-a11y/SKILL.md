---
name: security-csp-and-a11y
description: Production Content-Security-Policy (CSP), HTTP security headers, and automated WCAG 2.2 AA accessibility auditing in Playwright for GENSHU · 玄樞.
---

# Security Headers (CSP), Privacy Hardening & WCAG 2.2 AA Audit Skill

Distilled from **Next.js Official CSP Guide**, `jagaapple/next-secure-headers`, `trailofbits/skills`, and `iamTMTY/accessibility-audit` (`@axe-core/playwright`).

## 1. Content-Security-Policy (CSP) Rules (`next.config.ts`)
- **Zero Clickjacking & MIME Sniffing**: Always pair `Content-Security-Policy` (`frame-ancestors 'none'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`) with `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Cross-Origin-Opener-Policy: same-origin-allow-popups`, and HSTS (`max-age=63072000; includeSubDomains; preload`).
- **Minimal External Allowlist**:
  - `connect-src` MUST include `'self' https://fonts.googleapis.com https://fonts.gstatic.com https://*.supabase.co wss://*.supabase.co` — omitting `*.supabase.co` silently blocks browser-side Supabase Auth (`getUser`, `signInWithOtp`, `/auth/v1/settings`) and RLS `user_vault_snapshots` sync!
  - `img-src` must allow `data:` and `blob:` (for Canvas share cards & local asset rendering).
  - `worker-src` must allow `'self' blob:`.
- **OAuth & Service Worker Boundary**:
  - `public/sw.js` MUST bypass both `/api/` and `/auth/` (`if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/auth/")) return;`) and keep `/login` in `NO_CACHE_NAV_PATHS` so OAuth redirects and SSR `Set-Cookie` headers are never intercepted.
  - Sanitize all `returnTo` / `next` redirect targets via `sanitizeReturnTo` (prevent open redirects) and strip stale `auth`/`authError`/`code`/`error` params before redirecting.
  - Never expose `SUPABASE_SECRET_KEY` in client bundles or commit `.env.local` / `supabase/.temp/`.
- **Loopback E2E Compatibility**: Do **not** add `upgrade-insecure-requests` to static `next.config.ts` headers when Playwright runs against `http://127.0.0.1:<port>` with `NODE_ENV=production`; rely on HSTS + Vercel edge HTTPS redirects instead.
- **No Dev `'unsafe-eval'` Leak**: Only include `'unsafe-eval'` when `process.env.NODE_ENV !== "production"` for React Fast Refresh.

## 2. Single-Source App Router Routes (Zero `public/` Shadowing)
- Never keep both `public/manifest.webmanifest` and `src/app/manifest.ts`, nor both `public/llms.txt` and `src/app/llms.txt/route.ts` — Next.js App Router fails production builds on colliding public files and app routes.
- Always point `src/app/manifest.ts` icons strictly to verified existing assets (`/icon-192.png`, `/icon-512.png`, `/favicon.svg`).

## 3. Automated WCAG 2.2 AA Gates (`scripts/smoke-e2e.mjs`)
Every canonical route audited by Playwright must pass these non-negotiable accessibility checks across Desktop (`1440×900`) and Mobile (`390×844`) in both Yang and Yin themes:
1. **Landmark Integrity**: Exactly one visible `<main>` (or `role="main"`) landmark per page.
2. **Image Alt Hygiene**: Zero `<img>` elements missing an `alt` attribute (decorative images must explicitly set `alt=""`).
3. **Interactive Control Naming**: Zero visible `<button>` elements lacking both visible text and an accessible name (`aria-label`, `aria-labelledby`, or `title`).
4. **Touch Target & Contrast**: Minimum touch targets **`>= 40px`（緊湊網格例外 `>= 38px`）** on mobile and `>= 4.5:1` contrast ratio in both Yang (Xuan-Paper `#e3dcd0`) and Yin (Obsidian `#11100e`) palettes.
5. **Reduced Motion**: Respect `@media (prefers-reduced-motion: reduce)` for Framer Motion and CSS transitions.
