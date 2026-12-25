---
name: svg-craft
description: >-
  GENSHU · 玄樞 SVG Craft & Organic Vector Pipeline Skill (v1.0.0).
  Use when designing or upgrading custom SVG glyphs, talismans, runes, Bindrunes, diagrams,
  or UI illustrations so lines avoid rigid uniform digital sticks and achieve authentic
  hand-carved, calligraphic, or epigraphic quality.
metadata:
  version: "1.0.0"
---

# SVG Craft & Organic Vector Skill (v1.0.0)

## 1. Core Principles (消除生硬數位線條的四層準則)

1. **Never Blind-Code Complex Geometry**:
   - For historical scripts, runes, calligraphy, or sacred geometry, extract exact proportions from authoritative OpenType/TrueType fonts (`fontTools`) or compute coordinates mathematically in TypeScript/Python before emitting SVG paths.
   - Never guess raw Bézier (`C`) control points by hand when a parametric curve, Catmull-Rom spline, or `perfect-freehand` outline can compute them deterministically.
2. **Variable-Width Outlines Over Uniform Strokes**:
   - Use `buildCarvedRuneOutlines()` (`src/lib/utils/organicSvgStroke.ts`, powered by `perfect-freehand`) or `buildTaperedStrokePath()` (`src/lib/engines/bindruneEngine.ts`) to turn centerlines into sculpted closed `fill` polygons with tapered chisel/brush tips.
   - Always keep pressure modulation deterministic (`Math.sin` / coordinate hashes rather than `Math.random()`) so Next.js SSR and client hydration match 100%.
3. **Material Depth via Native SVG `<filter>`**:
   - Pair carved foreground fills with `feTurbulence` (`baseFrequency="0.045"`, `numOctaves="2"`) + `feDisplacementMap` (`scale="0.7–1.4"`) for subtle stone-chisel edge irregularity, and `feDropShadow` for recessed engraving depth.
   - Always scope SVG `<filter>` and `<linearGradient>` IDs with React `useId()` to prevent cross-instance DOM ID collisions.
4. **Visual Closed-Loop Verification**:
   - After editing SVG geometry, render to PNG (e.g., Pillow / `resvg` / headless browser) and inspect side-by-side against reference typography before committing.

## 2. Diagram & Clean Architecture Rules

- Preserve `preserveAspectRatio="xMidYMid meet"` and explicit `viewBox` dimensions.
- Keep vector geometry utilities in `src/lib/utils/` (pure functions, zero React/DOM dependencies) and static symbol data in `src/lib/data/`.
- Enforce Zero-Emoji Editorial Policy and dual-theme mineral pigment contrast (`var(--accent-gold)`, `var(--accent-cinnabar)`, `var(--text-main)`). Ornament strokes use `var(--accent-gold-ornament)`, never as text fill.
- Studio hall marks are the V3 set in `src/components/brand/GenshuHallIcons.tsx` (20 halls, `24×24`). Do not fork per-route icon copies.
- Brand seal vectors: `mark-seal` plus Shuowen Xiaozhuan cinnabar family `seal-cinnabar.svg` (2A), `seal-cinnabar-zhuwen.svg` (2B), `seal-cinnabar-vertical.svg` (2C), `seal-cinnabar-four.svg`. Spec: `BRAND_CIS.md` §6; inventory: `docs/BRAND_ASSET_INDEX.md`.
