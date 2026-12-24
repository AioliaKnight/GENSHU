---
name: monorepo-and-monetization
description: >
  GENSHU · 玄樞 Single-Core Multi-App Monorepo, Supabase RLS Multi-SKU Entitlements,
  Capacitor + RevenueCat Dual-Store IAP, and next-intl i18n Skill (v1.1.0).
  Synthesizes `vercel/turborepo`, `supabase/agent-skills`, `RevenueCat/purchases-capacitor`,
  and `amannn/next-intl` for vertical app unbundling and flagship rebundling.
---

# GENSHU Monorepo & Monetization Skill v1.1.0

> Synthesizes **`vercel/turborepo`**, **`supabase/agent-skills` (`supabase-postgres-best-practices`)**, **`RevenueCat/purchases-capacitor`**, and **`amannn/next-intl`** for `GENSHU · 玄樞` (`mingli-studio`).

---

## 1. Single-Core, Multi-App Monorepo (`vercel/turborepo`)

Never fork `mingli-studio` into separate repositories for `GENSHU · TAROT`, `GENSHU · BAZI`, `GENSHU · ZIWEI`, and `GENSHU · 玄樞`. Extract shared packages cleanly along the existing `Test #66` Clean Architecture boundaries:

```text
packages/core/          <- src/lib/data/ + src/lib/utils/ + src/lib/engines/ + src/lib/types/ (ZERO DOM / Next.js)
packages/ui/            <- src/components/common/ + CIS v7.5 tokens (globals.css, palette.ts, BrandEmblem, EditorialPrimitives)
packages/entitlements/  <- src/lib/entitlements.ts (Multi-SKU matrix + Flagship downward unlock)
apps/web-flagship/      <- Full 6-layer 20-module GENSHU · 玄樞 Web/PWA
apps/app-tarot/         <- Vertical shell already isolated in src/features/tarot/ (/tarot-app, 5-layer zero-API)
apps/app-bazi/          <- Vertical shell: GENSHU · BAZI (Bazi + K-Line + Nameology)
apps/app-ziwei/         <- Vertical shell: GENSHU · ZIWEI (ZiWeiGrid + SiHua + Horoscope)
```

### Turborepo Pipeline Rules
1. Use `workspace:*` protocol (`"@genshu/core": "workspace:*"`) for all internal dependencies.
2. Define explicit `dependsOn: ["^build"]`, `inputs`, and `outputs` in `turbo.json` so CI only rebuilds/tests affected apps (`turbo run verify --filter=...[origin/main]`).
3. Never cache `dev` servers (`persistent: true, cache: false`) and never include secrets in `env` cache keys.
4. Always consult the installed `node_modules/turbo/docs/README.md` before modifying `turbo.json` schemas.

---

## 2. Single GENSHU ID & Multi-SKU Ledger (`supabase/agent-skills`)

All vertical apps and the flagship share **one Supabase Auth identity** (`src/lib/supabase/*`, `src/proxy.ts`, `/auth/callback`) and **one RLS-protected PostgreSQL schema** (`supabase/migrations/`: `user_profiles`, `user_vault_snapshots`, `user_entitlements`) so users never re-enter birth data or lose Tarot journals when upgrading.

### Mandatory Postgres, Auth & RLS Invariants
1. **Modern Key Discipline & Zero Secret Leaks**:
   - Browser/client code uses ONLY `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (`sb_publishable_*`).
   - Privileged admin operations (`DELETE /api/account/delete`, billing webhooks) use server-only `SUPABASE_SECRET_KEY` (`sb_secret_*`) via `createSupabaseAdminClient()` — NEVER expose in `NEXT_PUBLIC_*`, NEVER read/commit `.env.local` or `supabase/.temp/`.
2. **Next.js 16 SSR Callback & Provider Auto-Detection**:
   - Refresh sessions via `src/proxy.ts` (`@supabase/ssr`).
   - In `src/app/auth/callback/route.ts`, write `setAll` cookies directly onto the `NextResponse.redirect(...)` object, honor `x-forwarded-host`, strip residual `auth`/`authError` query params, and check `supabase.auth.getUser()` before failing on a double-hit `code`.
   - Always check live enabled providers via `useSupabaseAuthProviders()` (`GET /auth/v1/settings`) so unconfigured OAuth buttons (e.g., Apple before `.p8` setup) stay hidden and never trigger `400 Unsupported provider`.
   - Always allow `https://*.supabase.co wss://*.supabase.co` in `next.config.ts` CSP `connect-src`!
3. **Multi-SKU Entitlement Table (`user_entitlements`) & Vault (`user_vault_snapshots`)**:
   - Use `(user_id, product_id)` composite primary key where `product_id IN ('flagship', 'tarot', 'bazi', 'ziwei')` and `tier IN ('free', 'pro', 'master')`.
   - **Flagship Downward Unlock**: `GET /api/me/entitlements` must treat an active `flagship` (`pro`/`master`) row as unlocking all vertical apps automatically.
   - `user_vault_snapshots` keys on `(user_id, app_scope)` (`src/lib/supabase/vaultSync.ts`), enabling cross-device backup/restore per app under strict `auth.uid() = user_id` RLS.
4. **Row-Level Security (RLS) Everywhere**:
   - Enable RLS (`ALTER TABLE ... ENABLE ROW LEVEL SECURITY`) on every `public.*` table and attach `ON DELETE CASCADE` to `auth.users(id)` so `DELETE /api/account/delete` satisfies Apple Guideline 5.1.1(v) cleanly.
   - `user_entitlements`: authenticated users get `SELECT` only; `INSERT / UPDATE` are strictly restricted to backend `SUPABASE_SECRET_KEY` after cryptographic webhook verification (`billing_events` idempotent log).
   - Never use `email` as a primary key (Apple Private Relay `@privaterelay.appleid.com` compatibility); always join on `auth.users.id` UUID.

---

## 3. Capacitor + RevenueCat Dual-Store IAP (`RevenueCat/purchases-capacitor`)

When packaging vertical Next.js/React shells with Capacitor for iOS & Android:

1. **Identity Binding**: Immediately after Supabase login, call `await Purchases.logIn(user.id)` so Apple StoreKit / Google Play Billing receipts map to the Single GENSHU ID.
2. **iOS WebKit `localStorage` Eviction Guard**: Never store auth session tokens solely in `localStorage` on iOS Capacitor builds (WebKit may purge it under memory pressure). Persist tokens via `@capacitor/preferences` (`UserDefaults` / `SharedPreferences`).
3. **CORS & Deep-Link Callbacks**: Add `capacitor://localhost` (iOS) and `http://localhost` (Android) to backend CORS allowlists, and handle OAuth redirects via `@capacitor/app` (`appUrlOpen`).
4. **Server-Authoritative Unlocks**: Never trust client-side purchase responses alone; configure RevenueCat Webhooks -> `/api/webhooks/revenuecat` -> `user_entitlements` (with `billing_events` idempotency) and always verify "Restore Purchases" & in-app Account Deletion (Apple 5.1.1(v)).
5. **Dual-Platform Legal & Store Compliance Single Source (`src/lib/legal.ts` & `docs/APP_STORE_COMPLIANCE.md`)**:
   - Maintain public standalone `/privacy`, `/terms`, and `/support` pages (never modal-only policies) registered in `src/app/sitemap.ts` and linked from landing footer, studio footer, and `PricingModal`.
   - Include Apple 3.1.2 / Google Play auto-renewal, 24-hour cancellation window, and Restore Purchases disclosures (`SUBSCRIPTION_COMPLIANCE_SUMMARY`) on every pricing surface.
   - Never mention unapproved external/crypto payment providers inside iOS-facing modals or legal copy.
   - Keep the 2-step `LocalDataEraserCard` (`clearAllMingliMemory()` purging all `mingli_*`, `genshu_*`, and IndexedDB stores) accessible at `/privacy#data-deletion` and `/support#data-deletion`.

---

## 4. `GENSHU`-First Internationalization (`amannn/next-intl`)

1. Keep **`GENSHU`** as the primary uppercase English display mark across all locales (`en`, `zh-TW`, `ja`).
2. Store typed locale dictionaries (`messages/en.json`, `messages/zh-TW.json`, `messages/ja.json`) decoupled from deterministic engine calculations.
3. For vertical global launch (`GENSHU · TAROT` first), localize UI chrome, spread prompts, and plain-language archetype cards cleanly without diluting classical terminology accuracy.

---

## 5. Ethical Paywall & Upgrade CRO (`coreyhaines31/marketingskills`)

Follow the `paywalls` skill principles across `PaywallGate.tsx`, `PricingModal.tsx`, and future vertical app paywalls:

1. **Value Before Ask**: Trigger upgrade prompts only after the user has experienced genuine value (e.g., reading their Free overview/manual or drawing Tarot/BaZi core chart). Never block initial onboarding.
2. **Show, Don't Just Tell**: Use controlled mist-veil previews (`PaywallGate` top peek window) and concrete outcome bullets rather than generic "Upgrade to Pro" copy.
3. **Yearly-First Clarity**: Default or highlight annual billing savings (`省 30%`) transparently alongside monthly pricing.
4. **Respect the No (Zero Dark Patterns)**: Never use fake countdown timers, guilt-trip escape copy, or hidden close buttons. Always keep a clear free-tier path and reassure users that saved charts remain intact.

---

## 6. PWA-to-Capacitor Pre-Flight QA Gates (`frontend-pwa`)

Before shipping any Web/PWA shell or running `npx cap sync` for iOS / Android:

1. **Viewport Units**: Never use `100vh` on mobile drawers or modals; always use `dvh` (`92dvh` / `100dvh`) so iOS Safari / Android Chrome toolbars never clip content.
2. **Touch & Narrow Screens**: Enforce touch targets **`>= 40px`（緊湊網格例外 `>= 38px`）** on primary CTAs/tabs and test down to `280px` foldable widths with zero horizontal overflow.
3. **Offline-First Resilience**: Verify cached charts and classical DBs remain readable offline, and never assume live network for deterministic engines.
4. **No Hover-Only Controls**: Gate hover-only micro-interactions behind `@media (hover: hover) and (pointer: fine)` so touch devices never suffer sticky hover states.
