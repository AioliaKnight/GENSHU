# src/components/AGENTS.md — UI Panel & Shell Subtree Contract

> Read root [`AGENTS.md`](../../AGENTS.md) and [`docs/PROJECT_STATE.generated.md`](../../docs/PROJECT_STATE.generated.md) first. This nested contract applies whenever editing `src/components/**`. Task routing: [`docs/AGENT_ROUTING.md`](../../docs/AGENT_ROUTING.md) rows 4–5.

## Always
- Mark interactive files `"use client"` only when they need state, effects, or browser APIs. Keep large classical DB reads on the server or behind `/api/kb`.
- Lazy-load heavy tabs, 3D canvases, and modals via `next/dynamic(..., { ssr: false })`.
- Import `m` from `framer-motion` under async `LazyMotion (domMax, strict)`. Use `AppMotionProvider` in `src/components/common/MotionPrimitives.tsx`.
- Use CIS v7.5 semantic tokens from `src/app/globals.css` and `src/lib/palette.ts`. Check Yang and Yin parity on every visual change. Text/interactive gold is `--accent-gold`; hairlines, Song frames, and ornament strokes use `--accent-gold-ornament` (never as text) plus `--card-inner-sheen`.
- Studio hall icons come from `src/components/brand/GenshuHallIcons.tsx` (`GenshuHallIcon` / `getHallIconByRoute`, 20 halls). Utility chrome may still use Lucide. Brand reveal and chart loaders come from `src/components/brand/GenshuMotion.tsx` with `--ease-genshu-settle` / `--ease-genshu-ritual` / `--ease-genshu-breath`.
- Keep CJK type `>= 11.5px` (`11px` only in `ZiWeiPalaceCells.tsx`). Touch targets **`>= 40px`（緊湊網格例外 `>= 38px`）**. Mobile search inputs stay `text-base`.
- Frame portraits (`aspect-[4/5]`) and Tarot card art (`aspect-[100/171]`, never `aspect-[2/3]`) so heads, seals, and borders stay fully visible without pillarbox squeeze or edge clipping. Run `npm run design:audit` after visual/UI edits to enforce token ratchets, whitespace, and Song-edition framing.
- Keep each component cohesive (guideline `< 800` lines); split new tabs into `panels/<module>/` or `common/<feature>/`.
- Prefer `plainLanguageDigest` / `plainReason` ahead of raw jargon.

## Ask First
- Removing a user-facing panel, changing the 5-slot `MobileBottomNav` partition, or altering paywall / entitlement UI (`src/lib/entitlements.ts`).

## Never
- Never statically import large `src/lib/data/*` modules into `"use client"` components.
- Never import raw `motion` from `framer-motion`.
- Never import `@/app/*` from `src/components/*`.
- Never put pictorial emojis, fear-mongering fatalistic threats (`必然破產` / `注定離婚` / `必死無疑` / `無解絕路`; `吉凶` / `大凶` are permitted when non-intimidating), internal `ruleId` values, CIS hex swatches, or library names on consumer UI.
- Never hide studio feature menus behind `overflow-x-auto`.
