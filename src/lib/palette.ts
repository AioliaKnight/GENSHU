import type { ElementName } from "./types";

/**
 * GENSHU · 天機玄樞 — Song Dynasty Ru-Ware Celadon × Wabi-Sabi Ink Palette (CIS v2.0)
 *
 * Design Philosophy:
 * - Unified Warm Color Temperature across BOTH Yang (Xuan Paper) and Yin (Pine-Soot Ink)
 *   so cards, tarot, luopan, and sumi-ink backdrops NEVER clash cold-vs-warm.
 * - Single Dominant Brand Signature: Song Ru-Ware Celadon (宋代汝窯天青 #2E5B55 / #7CB2A8)
 *   governs emblem, primary CTA, active navigation, and section hairlines.
 * - Muted Song Mineral Glazes for semantic meaning (<= 5% isolated cinnabar seal accent).
 */
export const GENSHU_PALETTE = {
  yang: {
    canvas: "#f5f1e8",        // 澄心堂宣紙 Warm Xuan Paper
    card: "#fbf9f4",          // 素白紙箋 Fine Alabaster Silk
    elevated: "#ebe5d9",      // 粗陶淺宣 Recessed Stone-Washi
    ink: "#1f1e1c",           // 松煙墨 Warm Pine-Soot Charcoal
    muted: "#66625b",         // 遠山淡墨 Diluted Ink Stone
    borderSubtle: "rgba(31, 30, 28, 0.10)",
    borderStrong: "rgba(31, 30, 28, 0.22)",
    primaryBg: "#2e5b55",     // 宋代汝窯天青 Song Ru-Ware Celadon
    primaryText: "#fbf9f4",
    gold: "#8b6f47",          // 枯茶古銅 Tea-Bronze Glaze
    cinnabar: "#9c3d32",      // 泥金古朱印 Isolated Antique Seal
    jade: "#2e5b55",          // 汝窯天青 Song Celadon
    indigo: "#465d6e",        // 煙嵐黛灰青 Muted Misty Slate-Blue
    ochre: "#8c623e",         // 粗陶茶褐 Raw Ceramic Ochre
  },
  yin: {
    canvas: "#141311",        // 松煙玄墨 Warm Pine-Soot Obsidian (Zero cold blue clash!)
    card: "#1c1b18",          // 玄硯素面 Matte Inkstone Slab
    elevated: "#25231f",      // 暖岩灰墨 Warm Basalt Ink
    ink: "#ece7de",           // 宣月素白 Moonlit Xuan Paper
    muted: "#9a9489",         // 淡炭灰 Ash Ink Mist
    borderSubtle: "rgba(236, 231, 222, 0.10)",
    borderStrong: "rgba(236, 231, 222, 0.22)",
    primaryBg: "#3a6e66",     // 深窯秘色天青 Deep Kiln Celadon (Calm, never blinding!)
    primaryText: "#f7f4ec",
    gold: "#c4aa80",          // 淡月茶金 Pale Tea Gold
    cinnabar: "#cf6f62",      // 暗陶朱 Muted Clay Vermilion
    jade: "#7cb2a8",          // 秘色青瓷 Luminous Ru-Celadon
    indigo: "#8aa4b5",        // 煙青灰藍 Misty Slate Blue
    ochre: "#c29b78",         // 暖陶土 Warm Clay Ochre
  },
} as const;

/** Unified Five-Element Song Ceramic Glaze Swatches */
export const MINERAL_ELEMENT_SWATCH: Record<
  ElementName,
  { hex: string; darkHex: string; pill: string; label: string }
> = {
  木: {
    hex: GENSHU_PALETTE.yang.jade,
    darkHex: GENSHU_PALETTE.yin.jade,
    pill: "pill-jade",
    label: "汝窯天青",
  },
  火: {
    hex: GENSHU_PALETTE.yang.cinnabar,
    darkHex: GENSHU_PALETTE.yin.cinnabar,
    pill: "pill-cinnabar",
    label: "泥金古朱",
  },
  土: {
    hex: GENSHU_PALETTE.yang.ochre,
    darkHex: GENSHU_PALETTE.yin.ochre,
    pill: "pill-ochre",
    label: "粗陶茶褐",
  },
  金: {
    hex: GENSHU_PALETTE.yang.gold,
    darkHex: GENSHU_PALETTE.yin.gold,
    pill: "pill-gold",
    label: "枯茶古銅",
  },
  水: {
    hex: GENSHU_PALETTE.yang.indigo,
    darkHex: GENSHU_PALETTE.yin.indigo,
    pill: "pill-indigo",
    label: "煙嵐黛青",
  },
};
