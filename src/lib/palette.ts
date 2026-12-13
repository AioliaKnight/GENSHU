import type { ElementName } from "./types";

/**
 * GENSHU · 天機玄樞 — Single Source of Truth Mineral Pigment Palette (CIS v1.2)
 *
 * Harmonizes CSS design tokens (`globals.css`), Recharts/SVG visualizations,
 * HTML5 Canvas Share Cards (`shareCardRenderer.ts`), and Offline/OG plates.
 */
export const GENSHU_PALETTE = {
  yang: {
    canvas: "#f2ece1",        // 古絹和紙 Warm Hinoki Washi
    card: "#faf7f0",          // 象牙素箋 Ivory Silk Paper
    elevated: "#ece5d8",      // 檜木淺箋 Recessed Sandstone Washi
    ink: "#1f262e",           // 青松墨 Song Pine-Soot Blue-Black
    muted: "#60666d",         // 遠山黛灰 Mist Slate
    borderSubtle: "rgba(35, 60, 79, 0.11)",
    borderStrong: "rgba(35, 60, 79, 0.25)",
    primaryBg: "#233c4f",     // 京都藍染勝色 Kyoto Aizome Indigo
    primaryText: "#faf7f0",
    gold: "#916a2e",          // 赤銅古金 Antique Brushed Bronze
    cinnabar: "#a63c2e",      // 柿渋赤朱 Matte Persimmon Cinnabar
    jade: "#2c6a5e",          // 汝窯天青 Song Ru-Ware Celadon
    indigo: "#274e70",        // 花青深藍 Mineral Aizome Blue
    ochre: "#8c582b",         // 茶道琥珀 Roasted Ochre
  },
  yin: {
    canvas: "#0d1218",        // 玄青夜墨 Deep Indigo-Obsidian
    card: "#131a22",          // 深靛硯台 Kachi-iro Slate
    elevated: "#1b242f",      // 黛青石面 Elevated Mineral Slate
    ink: "#efe9de",           // 素月宣白 Moonlit Washi
    muted: "#95a1ae",         // 銀青霧灰 Silver-Blue Mist
    borderSubtle: "rgba(215, 180, 114, 0.14)",
    borderStrong: "rgba(215, 180, 114, 0.30)",
    primaryBg: "#c9a058",     // 霧面月光枯金 Matte Champagne Gold
    primaryText: "#10161d",
    gold: "#d7b472",          // 月光枯金 Luminous Champagne Gold
    cinnabar: "#df7663",      // 珊瑚赤朱 Warm Coral Cinnabar
    jade: "#60bba5",          // 秘色天青 Luminous Song Celadon
    indigo: "#77b1d9",        // 星漢縹藍 Astral Indigo
    ochre: "#d59d66",         // 暖珀茶金 Warm Amber
  },
} as const;

/** Unified Five-Element Mineral Swatches (aligned 100% with GENSHU CSS variables) */
export const MINERAL_ELEMENT_SWATCH: Record<
  ElementName,
  { hex: string; darkHex: string; pill: string; label: string }
> = {
  木: {
    hex: GENSHU_PALETTE.yang.jade,
    darkHex: GENSHU_PALETTE.yin.jade,
    pill: "pill-jade",
    label: "汝窯青翠",
  },
  火: {
    hex: GENSHU_PALETTE.yang.cinnabar,
    darkHex: GENSHU_PALETTE.yin.cinnabar,
    pill: "pill-cinnabar",
    label: "柿渋赤朱",
  },
  土: {
    hex: GENSHU_PALETTE.yang.ochre,
    darkHex: GENSHU_PALETTE.yin.ochre,
    pill: "pill-ochre",
    label: "茶道琥珀",
  },
  金: {
    hex: GENSHU_PALETTE.yang.gold,
    darkHex: GENSHU_PALETTE.yin.gold,
    pill: "pill-gold",
    label: "赤銅古金",
  },
  水: {
    hex: GENSHU_PALETTE.yang.indigo,
    darkHex: GENSHU_PALETTE.yin.indigo,
    pill: "pill-indigo",
    label: "京都藍染",
  },
};
