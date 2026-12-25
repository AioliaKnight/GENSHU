---
name: geo-mcp-and-pwa
description: Guidelines for maintaining GENSHU's GEO AI discovery endpoints (/llms.txt, /llms-full.txt), MCP JSON-RPC interface (/api/mcp), and Offline-First PWA manifest & Service Worker standards.
---

# GENSHU · 玄樞 — GEO, MCP & Offline-First PWA Skill

## 1. GEO / AI Search Discovery (`/llms.txt` & `/llms-full.txt`)
- Always consume `SITE_URL`, `SITE_RELEASE_LASTMOD`, `STUDIO_ROUTES`, and `STANDALONE_CHILD_APPS` from `src/lib/seoRoutes.ts` (SSOT), plus `KB_MANIFEST.dbFileCount` and `TAROT_78_DECK` — never hardcode `SITE_ORIGIN`, `new Date()`, or module/DB totals.
- Keep `src/app/robots.ts` explicitly allowing `/`, `/tarot-app`, `/llms.txt`, `/llms-full.txt`, and `/api/mcp`; keep `src/app/sitemap.ts` emitting `zh-Hant` and `x-default` only (single-language site; redundant `zh-TW` hreflang is a sync:audit failure) across all flagship routes, `STANDALONE_CHILD_APPS`, and 78 static `/tarot-app/cards/[cardId]` pages (verified by `npm run sync:audit`).
- Keep `src/app/llms.txt/route.ts` concise (< 120 lines) with canonical `https://www.genshu.app/...` links and verifiable astronomical/classical facts so AI search engines (ChatGPT, Claude, Gemini, Perplexity) cite GENSHU accurately without hallucination.
- Keep `src/app/llms-full.txt/route.ts` synced with `BRAND_IDENTITY.sevenPillarsOfDestiny`, `BRAND_IDENTITY.brandVows`, and `KB_MANIFEST.verifiedCanons`.

## 2. MCP JSON-RPC & AI-Ready Fact Layer (`/api/mcp`)
- Every MCP tool exposed in `src/lib/mcp/manifest.ts` must be deterministic (zero random drift on identical birth inputs), enforce `checkRateLimit`, and return structured JSON with explicit convention provenance (`trueSolarTime`, `dstGuard`, `unknownTime`). Live catalog is **11 tools**; names and schemas are Ask-First. Heatmap default year is Taipei civil year; birth args go through shared normalization. Full table: [`docs/API_AND_MCP_CONTRACT.md`](../../docs/API_AND_MCP_CONTRACT.md).

## 3. Offline-First PWA (`src/app/manifest.ts` & `public/sw.js`)
- Keep `src/app/manifest.ts` colors locked to `GENSHU_PALETTE.yang.canvas` and `GENSHU_PALETTE.yang.brand`.
- Preserve `display: "standalone"` and high-frequency shortcuts (`/overview`, `/bazi`, `/ziwei`, `/tarot`, `/timing`).
- When expanding local storage beyond `localStorage` limits (e.g. multi-year Living-Chart logs or large multi-profile archives), migrate cleanly to versioned IndexedDB (`Dexie.js`) with JSON export/import checksums.
- **Proactive Zero-Server Retention (`v12.75`)**: Pair RFC 5545 90-day New/Full Moon & Solar Term `.ics` export (`src/lib/utils/celestialIcsExporter.ts`, surfaced in `HomeLiveSkyStrip.tsx` & `PwaNotificationCenterModal.tsx`) with PWA App Badging (`navigator.setAppBadge` / `clearAppBadge` in `public/sw.js` and `AppHomeClient.tsx`) so iOS/Android standalone users receive timely celestial nudges without server push infrastructure.
- **PWA Auth & Foreground Resume Hygiene (`v12.225–v12.227`)**:
  - `public/sw.js` MUST bypass `/api/` and `/auth/` (never intercept `/auth/callback`) and keep `/login` in `NO_CACHE_NAV_PATHS`.
  - Debounce `offline` listener events by `1500ms` (re-verifying `!navigator.onLine`) in `PwaInstallBanner.tsx` so iOS/Android standalone PWAs returning from external OAuth sheets never flash false offline/online toasts; keep a dismiss `×` control on the SW update-ready bar.
