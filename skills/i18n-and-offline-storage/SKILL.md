---
name: i18n-and-offline-storage
description: Internationalization best practices (i18next / next-intl App Router) and local-first IndexedDB / PWA offline storage patterns (Dexie.js & Service Worker cache discipline) for GENSHU · 玄樞.
---

# Internationalization (i18n) & Local-First Offline Storage Skill

Distilled from `i18next/i18n-best-practices` (11 Golden Rules), `next-intl` App Router patterns, `Dexie.js` local-first IndexedDB architecture, and `serwist` / Service Worker cache lifecycle discipline.

## 1. i18n Engineering Discipline (`zh-Hant` -> `en` / `ja` Expansion)
When preparing or expanding GENSHU · 玄樞 for English (`en`) and Japanese (`ja`) audiences:
1. **Semantic Keys Only**: Never use source copy as keys (`"原廠總論"`); use structured dot-keys (`studio.nav.overview`, `face.threeParts.upper`).
2. **Zero String Concatenation**: Never compose translated sentences with `+` or template fragments across word order boundaries; always pass named ICU variables (`{name}`, `{count}`, `{year}`).
3. **ICU Plurals & Gender-Neutral Framing**: Use ICU `plural` syntax (`{count, plural, one {# module} other {# modules}}`) instead of hardcoded English `s` suffixes.
4. **Locale-Aware Formatting**: Format dates, numbers, and currencies with `Intl.DateTimeFormat` and `Intl.NumberFormat` — never hand-format `MM/DD` or hardcode `$` / `NT$`.
5. **Hydration-Safe Timezones (`next-intl`)**: Pass explicit `timeZone` from user profile or UTC during SSR so server-rendered solar-term/transit timestamps never trigger React hydration mismatches.
6. **Domain Terminology Glossary**: Keep classical metaphysics terms consistent across locales (e.g., `BaZi (Four Pillars)`, `Zi Wei Dou Shu`, `True Solar Time`, `Five Elements (Wu Xing)`).

## 2. Local-First IndexedDB & Offline Storage (`Dexie.js` / Storage Hygiene)
GENSHU · 玄樞 is a **zero-upload, privacy-first** platform. As user archives grow (saved birth profiles, Bayesian living-chart daily logs, Tarot/LiuYao/Meihua divination journals, and local AI face-reading snapshots):
- **Avoid `localStorage` Bottlenecks**: `localStorage` is synchronous, string-only, and capped at ~5 MB. Keep small preferences (`mingli_theme_v1`, `mingli_reading_lens_v1`, active profile pointer) in `localStorage`, and migrate growing time-series logs or multi-profile archives to structured **IndexedDB** (`Dexie.js` schema with versioned migrations).
- **Schema Versioning & Non-Destructive Upgrades**: Every IndexedDB store must declare explicit integer versions (`db.version(1).stores(...)`) with `.upgrade()` hooks and JSON export/import backup so users never lose years of divination or living-chart history.
- **Zero Sensitive Biometric Persistence**: For `/face` AI Physiognomy, keep uploaded face photos strictly in ephemeral memory (`URL.createObjectURL` revoked on unmount/reset) — never persist raw facial images to `localStorage`, IndexedDB, or server logs.

## 3. Service Worker Cache Discipline (`public/sw.js`)
- Bump `CACHE_VERSION` (`v6`, `v7`, ...) on every precache list change and purge stale caches on `activate`.
- Never precache `/` HTML or intercept `_rsc` Flight requests; always use Network-First (`cache: "no-store"`) for page navigations and notify open clients (`CHUNK_STALE`) on `/_next/static/*` 404 after new deployments.
- Keep `SHELL_ASSETS` strictly aligned with verified files in `public/` (`/offline.html`, `/icon-192.png`, `/icon-512.png`, `/apple-touch-icon.png`, `/favicon.svg`).
