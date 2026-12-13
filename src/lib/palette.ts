import type { ElementName } from "./types";

/**
 * GENSHU · 天機玄樞 — Song Dynasty Five-Kiln Ceramic Glaze & Wabi-Sabi Palette (CIS v2.1)
 *
 * Perceptual Color Harmony:
 * All Five Elements (木・火・土・金・水) share the exact same muted Song-ceramic chroma band
 * and WCAG-AA lightness range across both Yang (汝窯素宣) and Yin (松煙墨硯),
 * inspired by the Song Dynasty Five Great Kilns (汝、鈞、哥、定、官) and Japanese Wabi-Sabi.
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
    gold: "#7d7054",          // 定窯素金 Ding-Kiln Pale Brass
    cinnabar: "#9f4438",      // 鈞窯赤陶 Jun-Kiln Terracotta
    jade: "#366357",          // 汝窯松青 Ru-Celadon Pine
    indigo: "#3b5568",        // 官窯玄靛 Guan-Kiln Misty Ink-Blue
    ochre: "#8c6844",         // 哥窯赭陶 Ge-Kiln Warm Ochre
  },
  yin: {
    canvas: "#141311",        // 松煙玄墨 Warm Pine-Soot Obsidian
    card: "#1c1b18",          // 玄硯素面 Matte Inkstone Slab
    elevated: "#25231f",      // 暖岩灰墨 Warm Basalt Ink
    ink: "#ece7de",           // 宣月素白 Moonlit Xuan Paper
    muted: "#9a9489",         // 淡炭灰 Ash Ink Mist
    borderSubtle: "rgba(236, 231, 222, 0.10)",
    borderStrong: "rgba(236, 231, 222, 0.22)",
    primaryBg: "#3a6e66",     // 深窯秘色天青 Deep Kiln Celadon
    primaryText: "#f7f4ec",
    gold: "#c9be9e",          // 月白素金 Moonlit Silver Brass
    cinnabar: "#d4786b",      // 暗陶朱 Muted Clay Vermilion
    jade: "#7eb4a4",          // 秘色松青 Luminous Ru-Celadon
    indigo: "#83a4ba",        // 煙嵐寒青 Misty Mountain Ink-Blue
    ochre: "#c5a17b",         // 暖陶土 Warm Clay Ochre
  },
} as const;

export interface WuXingGlazeSpec {
  element: ElementName;
  /** Classical Song-Kiln Ceramic Glaze Name (e.g., 汝窯松青) */
  glazeName: string;
  /** Kiln / Wabi-Sabi Cultural Inspiration */
  kilnOrigin: string;
  /** English poetic glaze title */
  enName: string;
  /** Yang (Light) hex */
  yangHex: string;
  /** Yin (Dark) hex */
  yinHex: string;
  /** Dynamic CSS variable reference (auto-switches between Yang & Yin) */
  cssVar: string;
  /** Dynamic soft wash background CSS variable */
  cssBgVar: string;
  /** Dedicated Five-Element pill utility class in globals.css */
  pillClass: string;
  /** Dedicated Five-Element dot utility class */
  dotClass: string;
  /** Dedicated Five-Element bar utility class */
  barClass: string;
  /** Dedicated Five-Element text tone class */
  toneClass: string;
  /** Concise Wabi-Sabi energetic essence */
  essence: string;
  /** Everyday color & material styling recommendation */
  lifestyleColors: string;
}

export const WUXING_ORDER: ElementName[] = ["木", "火", "土", "金", "水"];

/**
 * Authoritative Song Dynasty Five-Kiln Five-Element Glaze System (宋代五瓷・五行色典)
 */
export const WUXING_SONG_GLAZE: Record<ElementName, WuXingGlazeSpec> = {
  木: {
    element: "木",
    glazeName: "汝窯松青",
    kilnOrigin: "宋・汝窯青瓷 × 苔石松影",
    enName: "Ru-Celadon Pine",
    yangHex: "#366357",
    yinHex: "#7eb4a4",
    cssVar: "var(--wuxing-wood)",
    cssBgVar: "var(--wuxing-wood-bg)",
    pillClass: "wuxing-wood",
    dotClass: "bg-[var(--wuxing-wood)]",
    barClass: "bg-[var(--wuxing-wood)]",
    toneClass: "text-[var(--wuxing-wood)]",
    essence: "生發舒展・創意滋養與貴人調和",
    lifestyleColors: "松青、青瓷綠、苔墨與原木亞麻",
  },
  火: {
    element: "火",
    glazeName: "鈞窯赤陶",
    kilnOrigin: "宋・鈞窯窯變 × 柿渋古朱",
    enName: "Jun-Kiln Terracotta",
    yangHex: "#9f4438",
    yinHex: "#d4786b",
    cssVar: "var(--wuxing-fire)",
    cssBgVar: "var(--wuxing-fire-bg)",
    pillClass: "wuxing-fire",
    dotClass: "bg-[var(--wuxing-fire)]",
    barClass: "bg-[var(--wuxing-fire)]",
    toneClass: "text-[var(--wuxing-fire)]",
    essence: "溫潤明曜・執行熱忱與名聲顯化",
    lifestyleColors: "赤陶紅、柿渋朱、暖磚紅與淡紫陶",
  },
  土: {
    element: "土",
    glazeName: "哥窯赭陶",
    kilnOrigin: "宋・哥窯金絲 × 粗陶大地",
    enName: "Ge-Kiln Warm Ochre",
    yangHex: "#8c6844",
    yinHex: "#c5a17b",
    cssVar: "var(--wuxing-earth)",
    cssBgVar: "var(--wuxing-earth-bg)",
    pillClass: "wuxing-earth",
    dotClass: "bg-[var(--wuxing-earth)]",
    barClass: "bg-[var(--wuxing-earth)]",
    toneClass: "text-[var(--wuxing-earth)]",
    essence: "厚德承載・資源沉澱與根基安定",
    lifestyleColors: "枯茶褐、米杏、砂岩卡其與原陶土",
  },
  金: {
    element: "金",
    glazeName: "定窯素金",
    kilnOrigin: "宋・定窯白瓷 × 霧銀古銅",
    enName: "Ding-Kiln Pale Brass",
    yangHex: "#7d7054",
    yinHex: "#c9be9e",
    cssVar: "var(--wuxing-metal)",
    cssBgVar: "var(--wuxing-metal-bg)",
    pillClass: "wuxing-metal",
    dotClass: "bg-[var(--wuxing-metal)]",
    barClass: "bg-[var(--wuxing-metal)]",
    toneClass: "text-[var(--wuxing-metal)]",
    essence: "清朗決斷・邊界秩序與精準收斂",
    lifestyleColors: "象牙素白、霧面香檳銀、茶金與白玉",
  },
  水: {
    element: "水",
    glazeName: "官窯玄靛",
    kilnOrigin: "宋・官窯青灰 × 遠山寒水",
    enName: "Guan-Kiln Misty Indigo",
    yangHex: "#3b5568",
    yinHex: "#83a4ba",
    cssVar: "var(--wuxing-water)",
    cssBgVar: "var(--wuxing-water-bg)",
    pillClass: "wuxing-water",
    dotClass: "bg-[var(--wuxing-water)]",
    barClass: "bg-[var(--wuxing-water)]",
    toneClass: "text-[var(--wuxing-water)]",
    essence: "靜水深流・直覺洞察與靈活通變",
    lifestyleColors: "煙嵐青、藏青藍染、松煙墨與霧灰藍",
  },
};

/** Backwards-compatible Five-Element Swatch map derived directly from WUXING_SONG_GLAZE */
export const MINERAL_ELEMENT_SWATCH: Record<
  ElementName,
  { hex: string; darkHex: string; cssVar: string; pill: string; label: string }
> = {
  木: {
    hex: WUXING_SONG_GLAZE.木.yangHex,
    darkHex: WUXING_SONG_GLAZE.木.yinHex,
    cssVar: WUXING_SONG_GLAZE.木.cssVar,
    pill: WUXING_SONG_GLAZE.木.pillClass,
    label: WUXING_SONG_GLAZE.木.glazeName,
  },
  火: {
    hex: WUXING_SONG_GLAZE.火.yangHex,
    darkHex: WUXING_SONG_GLAZE.火.yinHex,
    cssVar: WUXING_SONG_GLAZE.火.cssVar,
    pill: WUXING_SONG_GLAZE.火.pillClass,
    label: WUXING_SONG_GLAZE.火.glazeName,
  },
  土: {
    hex: WUXING_SONG_GLAZE.土.yangHex,
    darkHex: WUXING_SONG_GLAZE.土.yinHex,
    cssVar: WUXING_SONG_GLAZE.土.cssVar,
    pill: WUXING_SONG_GLAZE.土.pillClass,
    label: WUXING_SONG_GLAZE.土.glazeName,
  },
  金: {
    hex: WUXING_SONG_GLAZE.金.yangHex,
    darkHex: WUXING_SONG_GLAZE.金.yinHex,
    cssVar: WUXING_SONG_GLAZE.金.cssVar,
    pill: WUXING_SONG_GLAZE.金.pillClass,
    label: WUXING_SONG_GLAZE.金.glazeName,
  },
  水: {
    hex: WUXING_SONG_GLAZE.水.yangHex,
    darkHex: WUXING_SONG_GLAZE.水.yinHex,
    cssVar: WUXING_SONG_GLAZE.水.cssVar,
    pill: WUXING_SONG_GLAZE.水.pillClass,
    label: WUXING_SONG_GLAZE.水.glazeName,
  },
};
