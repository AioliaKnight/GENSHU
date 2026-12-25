---
name: mobile-ux-and-a11y
description: >-
  GENSHU · 玄樞 Mobile-First Touch UX, Zero-Hidden Navigation & WCAG 2.2 Accessibility Skill (v1.0.0).
  Synthesizes vercel-labs/agent-skills (web-design-guidelines & composition-patterns),
  nextlevelbuilder/ui-ux-pro-max-skill, and GENSHU v9.73–v9.75 real-world mobile UX invariants.
  Use whenever designing, auditing, or refactoring studio navigation, tablists, forms, filters,
  compass/matrix selectors, or responsive layouts across mobile (< lg) and desktop.
metadata:
  version: "1.0.0"
---

# GENSHU Mobile-First Touch UX & Accessibility Skill (v1.0.0)

> Distilled from `vercel-labs/agent-skills` (`web-design-guidelines`, `composition-patterns`), `nextlevelbuilder/ui-ux-pro-max-skill`, and GENSHU `v9.73`–`v9.75` mobile UX audits.

---

## 1. Zero Hidden Horizontal-Scroll Feature Menus (CI Test #70 Enforced)

Users on phones and tablets routinely miss features hidden off-screen to the right when `overflow-x-auto` is paired with `no-scrollbar`.

- **Forbidden**: Placing any studio feature menu, `role="tablist"`, mobile layer sub-switcher (`StudioAppClient.tsx`), or filter/action toolbar inside `overflow-x-auto` / `no-scrollbar`.
- **Required**: Use responsive multi-column grids (`grid grid-cols-2 sm:grid-cols-3/4/5`) or natural wrapping (`flex flex-wrap gap-1.5`) so **100% of features are visible at a glance**.
- **Only Permitted Exceptions**: Wide tabular data (`<table>`, K-line charts) and physical fan-style card spreads (Tarot / Runes deck tables).

---

## 2. Zero Nested Vertical Scroll Traps & Above-the-Fold Result First

- **No Tall Inner Scroll Boxes on Mobile (`< lg`)**: Never trap mobile fingers inside `max-h-[600px] overflow-y-auto` multi-row grids (such as 64-hexagram matrices). Use `lg:max-h-[...] lg:overflow-y-auto` strictly on desktop; on mobile, default to compact grouped selectors (e.g., 8-Palace 1-tap filter → 8 cards in a 4×2 grid) or collapsible natural flow so the primary reading dossier stays immediately visible.
- **Result First, Reference Second**: In interactive workbenches (e.g., Bagua Compass ↔ 64 Hexagrams), place the live combined result and primary CTA **above** long classical reference texts, and organize deep encyclopedic passages into concise sub-tabs rather than a 500px vertical wall.
- **Direct 2-Tap Composition**: Eliminate redundant picker grids. Tapping directly on an interactive visual (Compass wedge, hexagram line, palace tile) should immediately mutate the armed slot and advance to the next logical slot.

---

## 3. Touch Targets, iOS Input Hygiene & WCAG 2.2 Accessibility

- **iOS Safari Anti-Zoom Inputs**: Size all mobile `<input>`, `<select>`, and `<textarea>` elements at `text-base sm:text-[13px]` (16px on mobile) so focusing a search or birth-date field never triggers jarring Safari viewport zoom.
- **Thumb-Friendly Hit Areas**: Interactive buttons, tabs, and filter pills must maintain touch targets **`>= 40px`（緊湊網格例外 `>= 38px`）** (`min-h-[40px]`, compact grids `min-h-[38px]`) with `touch-manipulation` and crisp `active:scale-[0.97]` tactile feedback.
- **Hall icons on mobile**: bottom dock and drawer use `GenshuHallIcons` at 22px inside the 40px hit target; do not shrink the tap area to the glyph.
- **Keyboard & Screen-Reader Parity**:
  - Use semantic `role="tablist"`, `role="tab"`, `aria-selected`, and `aria-current="page"`.
  - Every icon-only button requires a descriptive `aria-label` in Traditional Chinese.
  - Preserve `:focus-visible` outlines and `MotionConfig reducedMotion="user"`.
  - Use `tabular-nums` on all scores, dates, degrees, and counters to prevent layout jitter.

---

## 4. Component Composition Patterns (Anti-Monolith Rule)

Distilled from `vercel-labs/agent-skills` (`composition-patterns`):

- Avoid adding boolean-prop flags (`isCompact`, `isMobileView`, `showFooter`, `hideHeader`) to monolith panels; split distinct responsibilities into focused sub-components under `src/components/panels/<domain>/`.
- Lift shared state (such as active hexagram / upper & lower trigrams) to the studio container so inline drawers and full-page tabs stay 100% bidirectionally synced without tab ping-pong.
