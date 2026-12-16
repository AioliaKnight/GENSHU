---
name: monorepo-and-monetization
description: >
  GENSHU · 玄樞 Single-Core Multi-App Monorepo, Supabase RLS Multi-SKU Entitlements,
  Capacitor + RevenueCat Dual-Store IAP, and next-intl i18n Skill (v1.0.0).
  Synthesizes `vercel/turborepo`, `supabase/agent-skills`, `RevenueCat/purchases-capacitor`,
  and `amannn/next-intl` for vertical app unbundling and flagship rebundling.
---

# GENSHU Monorepo & Monetization Skill v1.0.0

> Synthesizes **`vercel/turborepo`**, **`supabase/agent-skills` (`supabase-postgres-best-practices`)**, **`RevenueCat/purchases-capacitor`**, and **`amannn/next-intl`** for `GENSHU · 玄樞` (`mingli-studio`).

---

## 1. Single-Core, Multi-App Monorepo (`vercel/turborepo`)

Never fork `mingli-studio` into separate repositories for `GENSHU · TAROT`, `GENSHU · BAZI`, `GENSHU · ZIWEI`, and `GENSHU · 玄樞`. Extract shared packages cleanly along the existing `Test #66` Clean Architecture boundaries:

```text
packages/core/          <- src/lib/data/ + src/lib/utils/ + src/lib/engines/ + src/lib/types/ (ZERO DOM / Next.js)
packages/ui/            <- src/components/common/ + CIS v6.2 tokens (globals.css, palette.ts, BrandEmblem, EditorialPrimitives)
packages/entitlements/  <- src/lib/entitlements.ts (Multi-SKU matrix + Flagship downward unlock)
apps/web-flagship/      <- Full 6-layer 19-module GENSHU · 玄樞 Web/PWA
apps/app-tarot/         <- Vertical shell: GENSHU · TAROT (en + zh-TW first)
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

All vertical apps and the flagship share **one Supabase Auth identity** and **one `user_profiles` birth-chart vault** so users never re-enter birth data when upgrading.

### Mandatory Postgres & RLS Invariants
1. **Multi-SKU Entitlement Table (`user_entitlements`)**:
   - Use `(user_id, product_id)` composite unique key where `product_id IN ('tarot', 'bazi', 'ziwei', 'flagship')` and `tier IN ('free', 'pro', 'master')`.
   - **Flagship Downward Unlock**: `GET /api/me/entitlements` must treat an active `flagship` (`pro`/`master`) row as unlocking all vertical apps automatically.
2. **Row-Level Security (RLS) Everywhere**:
   - Enable RLS (`ALTER TABLE ... ENABLE ROW LEVEL SECURITY`) on every `public.*` table.
   - Scope policies with `(SELECT auth.uid()) = user_id` (initPlan cached) and add B-tree/composite indexes on `user_id` and `(user_id, product_id)` so RLS predicates never trigger sequential scans.
   - `user_entitlements`: authenticated users get `SELECT` only; `INSERT / UPDATE` are strictly restricted to backend `service_role` after cryptographic webhook verification (`billing_events` idempotent log).
   - Never use `email` as a primary key (Apple Private Relay `@privaterelay.appleid.com` compatibility); always join on `auth.users.id` UUID.
   - Never expose `SUPABASE_SERVICE_ROLE_KEY` in `NEXT_PUBLIC_*` or client bundles.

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
2. **Touch & Narrow Screens**: Enforce `>= 44px` interactive targets on primary CTAs/tabs and test down to `280px` foldable widths with zero horizontal overflow.
3. **Offline-First Resilience**: Verify cached charts and classical DBs remain readable offline, and never assume live network for deterministic engines.
4. **No Hover-Only Controls**: Gate hover-only micro-interactions behind `@media (hover: hover) and (pointer: fine)` so touch devices never suffer sticky hover states.
