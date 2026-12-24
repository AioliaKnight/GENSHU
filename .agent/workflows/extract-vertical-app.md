---
description: Unbundle a vertical subscription app (GENSHU · TAROT / BAZI / ZIWEI) from the shared deterministic core.
---

# Workflow: Extract Vertical App (Single-Core -> Multi-App)

**Load Bundle**: `monorepo-and-monetization` + `react-nextjs-perf` + `cis-editorial-design`

## Steps
1. **Verify Core Purity**: Confirm `Test #66` passes with 0 violations so `src/lib/{data,utils,engines,types}` can move to `packages/core` with zero rewrites.
2. **Scaffold Monorepo Workspace (`pnpm` + `vercel/turborepo`)**:
   - Extract `packages/core`, `packages/ui`, and `packages/entitlements` using `"workspace:*"` protocol.
   - Configure `turbo.json` with explicit `dependsOn: ["^build"]`, `inputs`, `outputs`, and `persistent: true` for dev tasks.
3. **Configure Sub-Brand & i18n (`BRAND_CIS.md` §2.2 + `next-intl`)**:
   - Lock vertical identity: `GENSHU · TAROT` (en + zh-TW first), `GENSHU · BAZI`, or `GENSHU · ZIWEI`.
   - Store locale dictionaries in `messages/{en,zh-TW,ja}.json`, decoupled from engine logic.
4. **Wire Single GENSHU ID & Multi-SKU Ledger (`supabase/agent-skills`)**:
   - Connect shared Supabase Auth + `user_profiles` vault (never key on `email`; use `auth.users.id` UUID).
   - Query `user_entitlements` by `(user_id, product_id)` with automatic downward unlock when `product_id = 'flagship'` is active.
   - Enforce RLS `(SELECT auth.uid()) = user_id` + composite indexes; restrict writes to `service_role` webhooks.
5. **Capacitor + RevenueCat Pre-Flight (`RevenueCat/purchases-capacitor`)**:
   - Persist auth sessions in `@capacitor/preferences` (prevent iOS WebKit `localStorage` eviction).
   - Call `Purchases.logIn(user.id)` immediately after login; allow `capacitor://localhost` and `http://localhost` in CORS.
   - Verify Restore Purchases, in-app Account Deletion (Apple 5.1.1(v)), `dvh` viewports, and touch targets **`>= 40px`（緊湊網格例外 `>= 38px`）** before `npx cap sync`.
