import type { ElementName } from "./types";

/**
 * GENSHU · 天機玄樞 — Song Dynasty Five-Kiln Distinct & Soft Five-Element Palette & Typography Single Source of Truth (CIS v6.0)
 *
 * Authentic 《黃帝內經》 Five-Direction Color Separation + Song Ceramic Softness:
 * - 木 (Wood):  若竹松綠 Bamboo Green (Hue 139°) — unmistakably Green, 70° apart from Water
 * - 火 (Fire):  鈞窯淡朱 Coral Cinnabar (Hue 4°) — unmistakably Red
 * - 土 (Earth): 哥窯暖赭 Golden Ochre (Hue 35°) — unmistakably Warm Earth Yellow-Brown
 * - 金 (Metal): 定窯月銀 Platinum Silver (Cool Achromatic Silver) — unmistakably Silver-White, zero clash with Earth!
 * - 水 (Water): 官窯花青 Mineral Indigo-Blue (Hue 208°) — unmistakably Blue
 */
export const GENSHU_CIS_VERSION = "v6.0" as const;

export const GENSHU_PALETTE = {
  yang: {
    canvas: "#e3dcd0",        // 溫潤古宣 Warm Unbleached Archival Xuan Paper (Tier 0 Canvas)
    card: "#f7f2e8",          // 暖素宣箋 Crisp Handmade Xuan-Paper Folio (Tier 1 Primary Card)
    elevated: "#ece5d8",      // 淺麻書函 Recessed Warm Linen Well (Tier 2 Sub-Card)
    readingWell: "#f0eadf",   // 專注閱讀紙井 Anti-Glare Reading Surface (Tier 3 Inset)
    ink: "#211e1b",           // 松煙濃墨 Rich Pine-Soot Editorial Ink
    secondaryInk: "#3c362f",  // 墨韻正楷 High-Legibility Body Ink
    muted: "#595249",         // 遠山深灰 Crisp Archival Caption Ink
    borderSubtle: "rgba(46, 38, 29, 0.16)",
    borderStrong: "rgba(46, 38, 29, 0.29)",
    brand: "#3c6e67",         // 天青軟玉 Single Dominant Brand Signature (Song Ru-Ware Celadon)
    primaryBg: "#3c6e67",
    primaryText: "#f7f3eb",
    gold: "#94723d",          // 溫潤茶金 Warm Editorial Tea-Gold
    cinnabar: "#c24c44",      // 鈞窯淡朱 Soft Coral Cinnabar (火)
    jade: "#3b7a4f",          // 若竹松綠 Bamboo & Moss Green (木)
    indigo: "#2e618d",        // 官窯花青 Clear Mineral Indigo-Blue (水)
    ochre: "#9d6a24",         // 哥窯暖赭 Warm Golden Ochre (土)
    silver: "#626773",        // 定窯月銀 Cool Platinum-Silver (金)
  },
  yin: {
    canvas: "#11100e",        // 深潤松煙墨 Deep Velvety Pine-Soot (Tier 0 Canvas)
    card: "#1b1916",          // 暖玉墨硯 Warm Matte Inkstone Folio (Tier 1 Primary Card)
    elevated: "#25221d",      // 溫岩淺硯 Distinct Warm Basalt Well (Tier 2 Sub-Card)
    readingWell: "#201d19",   // 夜讀墨井 Nocturnal Reading Surface (Tier 3 Inset)
    ink: "#f0ebe2",           // 月華柔白 Moonlit Silk Ivory
    secondaryInk: "#d6cfc3",  // 素箋銀白 High-Readability Nocturnal Body
    muted: "#aba397",         // 煙嵐銀灰 Crisp Silver-Ash Mist
    borderSubtle: "rgba(237, 232, 223, 0.14)",
    borderStrong: "rgba(237, 232, 223, 0.26)",
    brand: "#87bcb2",         // 秘色柔青 Soft Secret Celadon (Yin Brand Signature)
    primaryBg: "#447971",     // 深窯柔青 Soft Deep Kiln Celadon
    primaryText: "#f7f4ec",
    gold: "#d1b582",          // 月華茶金 Pale Champagne Tea-Gold
    cinnabar: "#e8847a",      // 珊瑚柔朱 Soft Coral Vermilion (火)
    jade: "#7bc490",          // 翠竹柔綠 Luminous Bamboo Green (木)
    indigo: "#76b3e2",        // 煙雨縹藍 Clear Misty Sky-Indigo (水)
    ochre: "#dfb26b",         // 暖珀陶黃 Warm Golden Earth (土)
    silver: "#d2d7e0",        // 素雪鉑銀 Luminous Moonlit Platinum (金)
  },
} as const;

export const GENSHU_TYPOGRAPHY = {
  latinDisplay: "Cinzel",              // 古典碑銘西文展示體（品牌名、眉標、羅馬章節號）
  latinEditorial: "Cormorant Garamond",// 歐陸典藏襯線體（西文標題、星盤／塔羅／卡巴拉引文）
  cjkEditorial: "Noto Serif TC",       // 宋體典藏明朝（中文主標、古籍原典、金句）
  uiSans: "Inter, Noto Sans TC",       // 現代清晰無襯線（正文、表單、數據控制項）
} as const;

export interface WuXingGlazeSpec {
  element: ElementName;
  /** Classical Song-Kiln Ceramic Glaze Name */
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
 * Authoritative Song Dynasty Five-Kiln Five-Element Glaze System (五方正色・宋瓷五行色典)
 */
export const WUXING_SONG_GLAZE: Record<ElementName, WuXingGlazeSpec> = {
  木: {
    element: "木",
    glazeName: "若竹松綠",
    kilnOrigin: "宋畫青綠 × 京都若竹苔綠（東方青）",
    enName: "Bamboo Moss Green",
    yangHex: "#3b7a4f",
    yinHex: "#7bc490",
    cssVar: "var(--wuxing-wood)",
    cssBgVar: "var(--wuxing-wood-bg)",
    pillClass: "wuxing-wood",
    dotClass: "bg-[var(--wuxing-wood)]",
    barClass: "bg-[var(--wuxing-wood)]",
    toneClass: "text-[var(--wuxing-wood)]",
    essence: "生發舒展・創意滋養與貴人調和",
    lifestyleColors: "若竹綠、苔松綠、青碧與原木亞麻",
  },
  火: {
    element: "火",
    glazeName: "鈞窯淡朱",
    kilnOrigin: "宋・鈞窯海棠紅 × 柿渋珊瑚朱（南方赤）",
    enName: "Jun-Kiln Coral Cinnabar",
    yangHex: "#c24c44",
    yinHex: "#e8847a",
    cssVar: "var(--wuxing-fire)",
    cssBgVar: "var(--wuxing-fire-bg)",
    pillClass: "wuxing-fire",
    dotClass: "bg-[var(--wuxing-fire)]",
    barClass: "bg-[var(--wuxing-fire)]",
    toneClass: "text-[var(--wuxing-fire)]",
    essence: "溫潤明曜・執行熱忱與名聲顯化",
    lifestyleColors: "淡朱砂、珊瑚陶紅、暖紅與海棠紫",
  },
  土: {
    element: "土",
    glazeName: "哥窯暖赭",
    kilnOrigin: "宋・哥窯米黃 × 暖琥珀原陶（中央黃）",
    enName: "Ge-Kiln Golden Ochre",
    yangHex: "#9d6a24",
    yinHex: "#dfb26b",
    cssVar: "var(--wuxing-earth)",
    cssBgVar: "var(--wuxing-earth-bg)",
    pillClass: "wuxing-earth",
    dotClass: "bg-[var(--wuxing-earth)]",
    barClass: "bg-[var(--wuxing-earth)]",
    toneClass: "text-[var(--wuxing-earth)]",
    essence: "厚德承載・資源沉澱與根基安定",
    lifestyleColors: "暖赭黃、琥珀棕、米杏卡其與大地原陶",
  },
  金: {
    element: "金",
    glazeName: "定窯月銀",
    kilnOrigin: "宋・定窯牙白 × 冷調鉑銀白玉（西方白）",
    enName: "Ding-Kiln Moonlit Silver",
    yangHex: "#626773",
    yinHex: "#d2d7e0",
    cssVar: "var(--wuxing-metal)",
    cssBgVar: "var(--wuxing-metal-bg)",
    pillClass: "wuxing-metal",
    dotClass: "bg-[var(--wuxing-metal)]",
    barClass: "bg-[var(--wuxing-metal)]",
    toneClass: "text-[var(--wuxing-metal)]",
    essence: "清朗決斷・邊界秩序與精準收斂",
    lifestyleColors: "象牙白、月華銀、冷鉑灰銀與羊脂白玉",
  },
  水: {
    element: "水",
    glazeName: "官窯花青",
    kilnOrigin: "宋・山水花青 × 藍染寒水靛（北方玄）",
    enName: "Guan-Kiln Mineral Indigo",
    yangHex: "#2e618d",
    yinHex: "#76b3e2",
    cssVar: "var(--wuxing-water)",
    cssBgVar: "var(--wuxing-water-bg)",
    pillClass: "wuxing-water",
    dotClass: "bg-[var(--wuxing-water)]",
    barClass: "bg-[var(--wuxing-water)]",
    toneClass: "text-[var(--wuxing-water)]",
    essence: "靜水深流・直覺洞察與靈活通變",
    lifestyleColors: "花青藍、煙雨縹藍、京都藍染與松煙玄墨",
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
