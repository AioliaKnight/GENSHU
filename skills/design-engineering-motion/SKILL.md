---
name: design-engineering-motion
description: >-
  GENSHU · 玄樞 Design Engineering, Purposeful Web Motion & Interaction Craft Skill (v1.0.0).
  Synthesizes emilkowalski/skills (emil-design-eng & review-animations) and vercel-labs/agent-skills
  (web-animation-design & view-transitions) tailored to GENSHU Song-Edition CIS v7.5 restraint.
  Use whenever adding, auditing, or refactoring UI transitions, popovers, drawers, gestures, or hover states.
metadata:
  version: "1.0.0"
---

# GENSHU Design Engineering & Purposeful Motion Skill (v1.0.0)

> Adapted from `emilkowalski/skills` (`emil-design-eng`, `review-animations`) and `vercel-labs/agent-skills` (`web-animation-design`, `view-transitions`) for `GENSHU · 玄樞`.

---

## 1. Ten Motion & Interaction Craft Standards

1. **Animations Need a Reason**: Animate only to preserve spatial continuity, signal state transitions, or confirm user actions — never as gratuitous decoration.
2. **Frequency Dictates Restraint (100+ Times/Day Rule)**: Keyboard-triggered and high-frequency flows (`CommandPalette` ⌘K, tab switches, quick filters) must execute instantaneously (`0ms` entrance delay).
3. **Song-Edition Easing Curve**: Prefer Motion VI tokens `--ease-genshu-settle` (`cubic-bezier(0.22, 1, 0.36, 1)`), `--ease-genshu-ritual`, and `--ease-genshu-breath` from `src/app/globals.css`. UI chrome may still use `--ease-out-ui`. Avoid generic `ease-in` on entrances. Brand ritual (`GenshuLogoReveal` / chart loaders in `src/components/brand/GenshuMotion.tsx`) stays bounce-free; existing `--spring-touch` overshoot is limited to drawers/cards as tabulated in `BRAND_CIS.md` §9.3.
4. **300ms UI Duration Ceiling**: Keep interactive UI transitions `<= 300ms` (`150ms–260ms` preferred; exits ~20% faster than entrances). Longer durations are permitted only for deliberate ritual ceremonies (e.g., 4-4-4-4 breathing timer, calibration mandala).
5. **GPU-Only Properties — Ban `transition-all`**: Never use `transition-all` on layout-affecting elements. Animate `transform` and `opacity` (or narrowly scoped `transition-colors` / `transition-[width]` on progress bars), never `padding`, `margin`, `height`, or heavy `blur(> 20px)`.
6. **Paired Elements Rule**: Coupled elements (modal + backdrop, drawer + scrim, popover + trigger) must share identical easing and duration so they move as one cohesive physical unit.
7. **Popovers Expand From Trigger**: Popovers and menus should originate from their trigger via `transform-origin` (never from `scale(0)` at screen center); centered modals remain the exception.
8. **Interruptible Gestures**: Drag, swipe, and press feedback (`.btn-tactile`) must remain immediately interruptible without resetting keyframes.
9. **Fine-Pointer Hover Isolation**: Wrap hover-only visual shifts inside `@media (hover: hover) and (pointer: fine)` so touch devices and hybrid tablets never get stuck in hover states.
10. **Strict Reduced-Motion Respect**: Pair every Framer Motion `m.*` animation with `useReducedMotion()` or `MotionConfig reducedMotion="user"`, and ensure CSS animations disable displacement under `@media (prefers-reduced-motion: reduce)`.

---

## 2. Animation Review Table Format

When auditing motion in a PR or panel refactor, report concrete findings in a concise `Before | After | Reason` table covering duration, property scope, easing, and reduced-motion compliance.
