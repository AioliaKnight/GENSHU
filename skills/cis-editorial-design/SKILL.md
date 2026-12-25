---
name: cis-editorial-design
description: >-
  GENSHU · 玄樞 CIS v7.5 Tri-Ground Official LOGO, English-Primary / Western Latin-Only Script Discipline, Editorial Aesthetics, Web Design Guidelines & Verification Discipline Skill (v1.4.0).
  Synthesizes Anthropic frontend-design anti-AI-slop principles, Vercel web-design-guidelines A11y/UX rules,
  and Superpowers verification-before-completion discipline tailored to GENSHU Song Ru-Ware Celadon CIS v7.5.
  Use whenever creating or polishing UI components, brand logos, share cards, typography, themes, copy, modals, or responsive layouts.
metadata:
  version: "1.2.0"
---

# GENSHU CIS v7.5 Editorial Design, Tri-Ground VI & Verification Skill (v1.4.0)

> Synthesizes `anthropics/skills` (`frontend-design`), `vercel-labs/agent-skills` (`web-design-guidelines`), and `obra/superpowers` (`verification-before-completion`) for `GENSHU · 玄樞`.

---

## 1. Tri-Ground Official LOGO & Anti-"AI Slop" Identity (CIS v7.5)

- **Three Official LOGO Grounds (`TRI_GROUND_VI_SPECS` in `src/lib/palette.ts`)**:
  1. **Celadon Ground (`variant="celadon-ground"`, `#3A6D66`)**: `#F8F5EE` ivory Enso-Taiji & wordmark, `#D8C29D` tea-gold hairline, `#DC6046` cinnabar pivot dot — use for flagship banners, App Icons, PWA install cards, and modal headers.
  2. **White Ground (`variant="white"`, `#FFFFFF` / `#F7F2E8`)**: frameless `#3C6E67` Ru-celadon mark + `#211E1B` pine-soot wordmark — use for A4/legal `@media print` letterheads, stationery, and clean light documents.
  3. **Obsidian Gold (`variant="obsidian"`, `#141311`)**: `#DFC79A` warm brushed champagne gold mark/Latin + `#C8B08A` soft gold Chinese/astrolabe rings + `#DC6046` single cinnabar pivot + `#6F9E95` 12mm celadon ribbon bridge & pivot dot — use for dark/Yin cards, Master paywall folios (`.surface-obsidian-gold`), and foil-stamped collector covers.
- **Pure Tri-Ground & Script Hierarchy Discipline (CIS v7.5 · v12.166)**: Keep all pages, mastheads (`SiteMasthead`), and dynamic module OG cards unified on the three official grounds (Celadon / White / Obsidian) with original `GENSHU_ENSO_PATH` / `GENSHU_TAIJI_PATH` geometry. Design is **English-primary (`GENSHU` in Cinzel), Chinese-secondary (`玄樞` in Noto Serif TC)**; for pure Western metaphysical artifacts (especially **Tarot card fronts/backs**, Western Astrology, Kabbalah, Human Design, Runes), strictly omit Chinese `玄樞` and use pure English `GENSHU` (`BrandLockup` `scriptMode="latin-only"`). Multi-glaze per-route switching remains deferred until future vertical app unbundling. All print & Tarot deck deliverables must follow `BRAND_CIS.md` §6.5 & `VI_PRINT_PRODUCTION_SPECS` (3mm bleed, ≥4mm safe margin, ≥0.35pt foil stroke, 100% vector foil channels without glow gradients, matte velvet / uncoated stocks only, dyed-through black cardstock, and strict 180° rotational symmetry for Tarot backs).

Never generate generic SaaS gradients, purple-pink neon cards, glassmorphism drop shadows, or emoji-studded headings. Every screen must read like a **Song Dynasty Ru-Ware Celadon archival folio × Kyoto gallery monograph**:

- **Dual Polarity Canvas**:
  - **Yang (宣紙古韻, `:root`)**: `#e3dcd0` canvas (`--bg-page`), `#f7f2e8` card (`--bg-card`), `#211e1b` pine-soot ink (`--text-main`), `#3c6e67` Ru-Ware Celadon accent (`--accent-brand`), `color-scheme: light`.
  - **Yin (松煙墨硯, `.theme-ink`)**: `#11100e` canvas, `#1b1916` card, `#f0ebe2` moonlit ivory text, `#87bcb2` mist celadon accent, `color-scheme: dark`.
- **Flat Wabi-Sabi Depth (CIS v6.3)**: `--shadow-card: none` and zero residual Tailwind `shadow-*` classes. Express elevation exclusively via tonal paper wells (`--bg-card`, `--bg-card-elevated`, `--bg-reading-well`) and hairline borders (`--border-subtle`, `--border-strong`).
- **Semantic Tokens Only (Test #35)**: Never hardcode Tailwind rainbow classes (`bg-amber-*`, `text-emerald-*`, `border-rose-*`, `text-violet-*`, etc.). Use `--wuxing-*`, `tone-*`, `pill-*`, and `editorial-callout` utilities.
- **Dual-layer gold**: `--accent-gold` is for text and large interactive type; `--accent-gold-ornament` (`#a67e3e` on Yang) is ornament-only (card top rules, Song frames, pattern wires) and must never be used as body text. Pair with `--card-inner-sheen`. Full ratios live in [`BRAND_CIS.md`](../../BRAND_CIS.md) §3.
- **Hall iconography V3**: 20 studio halls use `src/components/brand/GenshuHallIcons.tsx` (`24×24`, ink stroke `1.85–2.0px`, 22% celadon fill, single cinnabar pivot). Lucide remains for utility chrome only.
- **Motion VI**: brand reveal and chart loaders live in `src/components/brand/GenshuMotion.tsx` (`GenshuLogoReveal`, `GenshuChartLoader`, `GenshuInlineSpinner`, `GenshuBreathLoader`) with `--ease-genshu-settle` / `--ease-genshu-ritual` / `--ease-genshu-breath`. Seal family (2A/2B/2C + four-character) is specified in `BRAND_CIS.md` §6 and indexed in `docs/BRAND_ASSET_INDEX.md`.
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
