# src/features/tarot/AGENTS.md — Standalone GENSHU | TAROT Subtree Contract

> Read root [`AGENTS.md`](../../../AGENTS.md) and [`docs/PROJECT_STATE.generated.md`](../../../docs/PROJECT_STATE.generated.md) first. This nested contract applies whenever editing `src/features/tarot/**` or `src/app/tarot-app/**`.

## Always
- Keep `src/features/tarot/core/` 100% pure TypeScript with **zero** DOM, Next.js, or network imports so Capacitor (`output: "export"`) and offline PWA work at 0ms.
- Route storage, haptics (`triggerHaptic` in `platform/capacitorBridge.ts`), share, and audio strictly through `TarotPlatformAdapter` (`platform/types.ts`).
- Preserve the 78-card deck (`major-0`..`major-21`, `(wands|cups|swords|pentacles)-(1..14)`), 78/78 `tarotYesNoTimingDB.ts` + `tarotAffirmationShadowDB.ts`, 36 Golden Dawn Decans (`goldenDawnDecansDB.ts`), and 132-question quiz bank (`academyQuizDB.ts`).
- Keep `/tarot-app` SEO, canonical, JSON-LD, and 78 static `/tarot-app/cards/[cardId]` pages wired to `src/lib/seoRoutes.ts` (`STANDALONE_CHILD_APPS`).
- Preserve `?tab=` and `?card=` deep-link handling in `TarotProvider.tsx`, the `< lg` `createPortal` mobile Atlas detail sheet (`z-[90]`, lightbox `z-[95]`) with sticky `返回牌典` header + `popstate` back gesture, and the sticky `返回牌典查詢` bar on `/tarot-app/cards/[cardId]`.
- Preserve OAuth return-to flow (`genshu_auth_return_to` cookie + `/auth/callback`) so `/tarot-app` sign-in never bounces back to the main app.
- Run `npm run tarot:audit && npm run sync:audit` after every edit here.

## Ask First
- Adding or removing top-level tabs in `TarotAppShell.tsx` (currently fixed 5 tabs: 今日 / 占卜 / 牌典 / 學院 / 日誌).
- Changing `localStorage` / `vaultSync.ts` key names or data schemas that affect existing user journals.
- Modifying Capacitor native bridge behavior or App Store / Google Play compliance UI (`SettingsDrawer.tsx`).

## Never
- Never call `fetch("/api/tarot")` from `src/features/tarot/` (must run 100% client-side offline).
- Never use pictorial emojis, fear-mongering fatalistic threats (`必然破產`, `注定離婚`, `必死無疑`, `無解絕路`; traditional `吉凶` terms are allowed when non-intimidating), technical/system jargon (`JSON`, `CSV`, `.md`, `SRS`, `演算法`, `XP`, `Box 0`), or GitHub open-source attributions/links in user-facing Tarot UI.
- Never use Chinese `玄樞` on pure Tarot card faces/backs (use Latin-only `GENSHU` per CIS v7.5).
