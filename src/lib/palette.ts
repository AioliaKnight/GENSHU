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
    canvas: "#f6f3ec",        // 清潤素宣 Airy Silk Xuan Paper
    card: "#fdfcf9",          // 柔白玉箋 Fine Alabaster Silk
    elevated: "#f0ebe2",      // 溫潤淺宣 Gentle Oat-Washi
    ink: "#292623",           // 松煙柔墨 Soft Warm Pine-Soot Charcoal
    muted: "#726c64",         // 遠山煙灰 Misty Distant Mountain Grey
    borderSubtle: "rgba(62, 54, 44, 0.082)",
    borderStrong: "rgba(62, 54, 44, 0.165)",
    primaryBg: "#3c6e67",     // 天青軟玉 Soft Song Ru-Ware Celadon
    primaryText: "#fdfcf9",
    gold: "#86795e",          // 定窯素金 Silky Tea-Brass
    cinnabar: "#ae5549",      // 鈞窯淡朱 Soft Rose-Terracotta
    jade: "#407063",          // 汝窯松青 Soft Ru-Celadon Pine
    indigo: "#4a677a",        // 官窯煙青 Misty Ink-Celadon
    ochre: "#9a7652",         // 哥窯溫赭 Warm Sandy Ochre
  },
  yin: {
    canvas: "#161513",        // 柔潤松煙墨 Velvety Pine-Soot
    card: "#1f1d1a",          // 暖玉墨硯 Warm Matte Inkstone
    elevated: "#282521",      // 溫岩淺硯 Gentle Warm Basalt
    ink: "#ede8df",           // 月華柔白 Moonlit Silk Ivory
    muted: "#a0998e",         // 煙嵐銀灰 Silver-Ash Mist
    borderSubtle: "rgba(237, 232, 223, 0.085)",
    borderStrong: "rgba(237, 232, 223, 0.175)",
    primaryBg: "#447971",     // 深窯柔青 Soft Deep Kiln Celadon
    primaryText: "#f7f4ec",
    gold: "#cfc5a8",          // 月華素金 Moonlit Silver-Brass
    cinnabar: "#da897c",      // 柔陶珊瑚朱 Soft Coral Terracotta
    jade: "#87bcb0",          // 秘色松青 Soft Luminous Celadon
    indigo: "#8fb0c4",        // 煙雨縹青 Soft Misty Slate
    ochre: "#cca985",         // 溫潤暖陶 Warm Soft Clay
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
    yangHex: "#407063",
    yinHex: "#87bcb0",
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
    yangHex: "#ae5549",
    yinHex: "#da897c",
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
    yangHex: "#9a7652",
    yinHex: "#cca985",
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
    yangHex: "#86795e",
    yinHex: "#cfc5a8",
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
    yangHex: "#4a677a",
    yinHex: "#8fb0c4",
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
