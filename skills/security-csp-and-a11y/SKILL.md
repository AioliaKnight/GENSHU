---
name: security-csp-and-a11y
description: Production Content-Security-Policy (CSP), HTTP security headers, MediaPipe WASM allowlists, and automated WCAG 2.2 AA accessibility auditing in Playwright for GENSHU · 玄樞.
---

# Security Headers (CSP), Privacy Hardening & WCAG 2.2 AA Audit Skill

Distilled from **Next.js Official CSP Guide**, `jagaapple/next-secure-headers`, `trailofbits/skills`, and `iamTMTY/accessibility-audit` (`@axe-core/playwright`).

## 1. Content-Security-Policy (CSP) Rules (`next.config.ts`)
- **Zero Clickjacking & MIME Sniffing**: Always pair `Content-Security-Policy` (`frame-ancestors 'none'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`) with `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Cross-Origin-Opener-Policy: same-origin-allow-popups`, and HSTS (`max-age=63072000; includeSubDomains; preload`).
- **MediaPipe 478-pt On-Device WASM Allowlist**: Because `/face` executes Google MediaPipe `FaceLandmarker` 100% locally in WebAssembly:
  - `script-src` must include `'wasm-unsafe-eval'` and `https://cdn.jsdelivr.net`.
  - `connect-src` must allow `https://cdn.jsdelivr.net` and `https://storage.googleapis.com` (for `.wasm` & `.task` model weights).
  - `img-src` must allow `data:` and `blob:` (for local `URL.createObjectURL` photo inspection & Canvas share cards).
  - `worker-src` must allow `'self' blob:`.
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
4. **Touch Target & Contrast**: Minimum `40px–44px` interactive tap target on mobile and `>= 4.5:1` contrast ratio in both Yang (Xuan-Paper `#e3dcd0`) and Yin (Obsidian `#11100e`) palettes.
5. **Reduced Motion**: Respect `@media (prefers-reduced-motion: reduce)` for Framer Motion and CSS transitions.
