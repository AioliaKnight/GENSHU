---
name: cis-editorial-design
description: >-
  GENSHU · 玄樞 CIS v6.2 Editorial Aesthetics, Web Design Guidelines & Verification Discipline Skill (v1.1.0).
  Synthesizes Anthropic frontend-design anti-AI-slop principles, Vercel web-design-guidelines A11y/UX rules,
  and Superpowers verification-before-completion discipline tailored to GENSHU Song Ru-Ware Celadon CIS v6.2.
  Use whenever creating or polishing UI components, typography, themes, copy, modals, or responsive layouts.
metadata:
  version: "1.1.0"
---

# GENSHU CIS v6.2 Editorial Design & Verification Skill (v1.1.0)

> Synthesizes `anthropics/skills` (`frontend-design`), `vercel-labs/agent-skills` (`web-design-guidelines`), and `obra/superpowers` (`verification-before-completion`) for `GENSHU · 玄樞`.

---

## 1. Anti-"AI Slop" Aesthetic Identity (CIS v6.2)

Never generate generic SaaS gradients, purple-pink neon cards, glassmorphism drop shadows, or emoji-studded headings. Every screen must read like a **Song Dynasty Ru-Ware Celadon archival folio × Kyoto gallery monograph**:

- **Dual Polarity Canvas**:
  - **Yang (宣紙古韻, `:root`)**: `#e3dcd0` canvas (`--bg-page`), `#f7f2e8` card (`--bg-card`), `#211e1b` pine-soot ink (`--text-main`), `#3c6e67` Ru-Ware Celadon accent (`--accent-brand`), `color-scheme: light`.
  - **Yin (松煙墨硯, `.theme-ink`)**: `#11100e` canvas, `#1b1916` card, `#f0ebe2` moonlit ivory text, `#87bcb2` mist celadon accent, `color-scheme: dark`.
- **Flat Wabi-Sabi Depth (CIS v6.3)**: `--shadow-card: none` and zero residual Tailwind `shadow-*` classes. Express elevation exclusively via tonal paper wells (`--bg-card`, `--bg-card-elevated`, `--bg-reading-well`) and hairline borders (`--border-subtle`, `--border-strong`).
- **Semantic Tokens Only (Test #35)**: Never hardcode Tailwind rainbow classes (`bg-amber-*`, `text-emerald-*`, `border-rose-*`, `text-violet-*`, etc.). Use `--wuxing-*`, `tone-*`, `pill-*`, and `editorial-callout` utilities.
- **Zero-Emoji & Zero-Jargon Copy (Tests #23, #25, #62)**:
  - Zero pictorial emojis anywhere in `src/` (astronomical symbols like `☉ ☽ ♃` and Lucide icons are permitted).
  - Never expose internal versions (`v9.xx`), old brand (`MingLi Studio`), library names (`iztro`, `lunar-typescript`), or fatalistic fear-mongering copy to users.

---

## 2. Web Design Guidelines (Accessibility, Interaction & Mobile Craft)

1. **Keyboard & Screen-Reader Accessibility**:
   - Preserve the Skip-to-Main-Content link (`#main-content`) in `src/app/layout.tsx` and `<main id="main-content">` in `StudioAppClient.tsx`.
   - Every icon-only button must include `aria-label`; tablists must use `role="tablist"` / `role="tab"` / `aria-selected`; modals must use `AppDialog` with Esc dismissal and focus trapping.
   - Maintain visible `:focus-visible` outlines and `scroll-margin-top: 5.5rem` on anchored `[id]` elements.
2. **Touch, Viewport & Motion Hygiene**:
   - Mobile interactive targets must be `>= 40px` (`min-h-[40px] touch-manipulation`).
   - All numeric readouts (scores, dates, degrees, K-line metrics) must use `tabular-nums` (`.tag-metric` or `tabular-nums`).
   - Respect `prefers-reduced-motion` (`MotionConfig reducedMotion="user"`).
   - **Zero Hidden Horizontal-Scroll Feature Menus (Test #70)**: Never hide studio menus, `role="tablist"`, or filter toolbars behind `overflow-x-auto` / `no-scrollbar`; use responsive multi-column grids (`grid-cols-2/3/4/5`) or `flex-wrap`.
   - **CJK Classical Typography Rhythm & Floor (CIS v6.3, `sivan/heti` inspired)**: Enforce `>= 11.5px–12px` floor across all consumer pages and panels (`11px` max compact exception inside 12-palace `ZiWeiPalaceCells.tsx`); use `.editorial-prose`, `.tabular-metrics`, `.meta-dot-strip`, and `@media (pointer: coarse)` 40px touch protection from `src/app/globals.css`.
   - Zero horizontal viewport overflow on `390×844` mobile and `1440×900` desktop across all 20 canonical routes.

---

## 3. Verification-Before-Completion Protocol (Superpowers Discipline)

Never claim a UI, engine, or documentation task is complete based on assumption or stale runs. Always run fresh verification commands in order:

```bash
npm run verify    # kb:audit + all 5 test:engines suites (01–05) + tsc --noEmit
npm run build     # Next.js 16 Turbopack full production & SSG build
npm run test:e2e  # Playwright 20-route Desktop/Mobile × Yang/Yin smoke test (mandatory for UI/route edits)
```

Report actual observed exit codes, pass counts, and exact file paths — never summarize skipped checks as passed.
