import type { ElementName } from "./types";

/**
 * GENSHU · 玄樞 — Song Dynasty Five-Kiln Distinct & Soft Five-Element Palette & Typography Single Source of Truth (CIS v6.0)
 *
 * Authentic 《黃帝內經》 Five-Direction Color Separation + Song Ceramic Softness:
 * - 木 (Wood):  若竹松綠 Bamboo Green (Hue 139°) — unmistakably Green, 70° apart from Water
 * - 火 (Fire):  鈞窯淡朱 Coral Cinnabar (Hue 4°) — unmistakably Red
 * - 土 (Earth): 哥窯暖赭 Golden Ochre (Hue 35°) — unmistakably Warm Earth Yellow-Brown
 * - 金 (Metal): 定窯月銀 Platinum Silver (Cool Achromatic Silver) — unmistakably Silver-White, zero clash with Earth!
 * - 水 (Water): 官窯花青 Mineral Indigo-Blue (Hue 208°) — unmistakably Blue
 */
export const GENSHU_CIS_VERSION = "v7.2" as const;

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
    gold: "#82602d",          // 溫潤茶金 Warm Editorial Tea-Gold
    cinnabar: "#b04038",      // 鈞窯淡朱 Soft Coral Cinnabar (火)
    jade: "#3b7a4f",          // 若竹松綠 Bamboo & Moss Green (木)
    indigo: "#2e618d",        // 官窯花青 Clear Mineral Indigo-Blue (水)
    ochre: "#8a5b1b",         // 哥窯暖赭 Warm Golden Ochre (土)
    silver: "#626773",        // 定窯月銀 Cool Platinum-Silver (金)
    plum: "#5d446e",          // 紫檀星靛 Starlight Plum-Indigo (紫微／卡巴拉／直覺)
    starlight: "#284664",     // 官窯星夜靛 Guan-Kiln Nocturnal Indigo (塔羅／星盤／深思)
    terracotta: "#9e4f34",    // 建窯赤陶 Jian-Kiln Terracotta Clay (合盤情感／暖調行動)
    celadonDeep: "#2f635c",   // 龍泉深青 Longquan Deep Celadon (活盤平衡／調候和諧)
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
    primaryBg: "#386961",     // 深窯柔青 Soft Deep Kiln Celadon
    primaryText: "#f7f4ec",
    gold: "#d1b582",          // 月華茶金 Pale Champagne Tea-Gold
    cinnabar: "#e8847a",      // 珊瑚柔朱 Soft Coral Vermilion (火)
    jade: "#7bc490",          // 翠竹柔綠 Luminous Bamboo Green (木)
    indigo: "#76b3e2",        // 煙雨縹藍 Clear Misty Sky-Indigo (水)
    ochre: "#dfb26b",         // 暖珀陶黃 Warm Golden Earth (土)
    silver: "#d2d7e0",        // 素雪鉑銀 Luminous Moonlit Platinum (金)
    plum: "#c3a6db",          // 星嵐柔紫 Luminous Starlight Plum
    starlight: "#8bb4db",     // 官窯星藍 Luminous Nocturnal Indigo
    terracotta: "#e49c82",    // 暖陶柔橘 Luminous Terracotta Clay
    celadonDeep: "#79b7ad",   // 龍泉秘青 Luminous Longquan Celadon
  },
  obsidianGold: {
    canvas: "#141311",        // 松煙玄墨 Obsidian Matte Ground (Special Collector Edition)
    card: "#1a1917",          // 暖黑典藏盒 Warm Obsidian Collector Surface
    elevated: "#23201c",      // 墨金微階 Recessed Obsidian Well
    ink: "#f0ebe2",           // 宣紙象牙白 Ivory Editorial Ink
    gold: "#c8b08a",          // 香檳鎏金 Champagne Bronze-Gold Foil
    goldDeep: "#9f8458",      // 古銅暗金 Deep Antique Bronze
    cinnabar: "#dc6046",      // 硃砂樞點 Single Cinnabar Pivot Dot
    celadonRibbon: "#3c6e67", // 汝窯青暗扣 Signature Ru-Celadon Ribbon Accent
    borderHairline: "rgba(200, 176, 138, 0.28)",
    borderSoft: "rgba(200, 176, 138, 0.16)",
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
  /** Deep kiln accent hex for high-emphasis bars, active borders & data charts */
  yangDeepHex: string;
  yinDeepHex: string;
  /** Classical Five-Element generative & controlling cycle metadata */
  generates: ElementName;
  controls: ElementName;
  season: string;
  direction: string;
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
    yangDeepHex: "#275837",
    yinDeepHex: "#559e6a",
    generates: "火",
    controls: "土",
    season: "春",
    direction: "正東",
    lifestyleColors: "若竹綠、苔松綠、青碧與原木亞麻",
  },
  火: {
    element: "火",
    glazeName: "鈞窯淡朱",
    kilnOrigin: "宋・鈞窯海棠紅 × 柿渋珊瑚朱（南方赤）",
    enName: "Jun-Kiln Coral Cinnabar",
    yangHex: "#b04038",
    yinHex: "#e8847a",
    cssVar: "var(--wuxing-fire)",
    cssBgVar: "var(--wuxing-fire-bg)",
    pillClass: "wuxing-fire",
    dotClass: "bg-[var(--wuxing-fire)]",
    barClass: "bg-[var(--wuxing-fire)]",
    toneClass: "text-[var(--wuxing-fire)]",
    essence: "溫潤明曜・執行熱忱與名聲顯化",
    yangDeepHex: "#872c26",
    yinDeepHex: "#c96259",
    generates: "土",
    controls: "金",
    season: "夏",
    direction: "正南",
    lifestyleColors: "淡朱砂、珊瑚陶紅、暖紅與海棠紫",
  },
  土: {
    element: "土",
    glazeName: "哥窯暖赭",
    kilnOrigin: "宋・哥窯米黃 × 暖琥珀原陶（中央黃）",
    enName: "Ge-Kiln Golden Ochre",
    yangHex: "#8a5b1b",
    yinHex: "#dfb26b",
    cssVar: "var(--wuxing-earth)",
    cssBgVar: "var(--wuxing-earth-bg)",
    pillClass: "wuxing-earth",
    dotClass: "bg-[var(--wuxing-earth)]",
    barClass: "bg-[var(--wuxing-earth)]",
    toneClass: "text-[var(--wuxing-earth)]",
    essence: "厚德承載・資源沉澱與根基安定",
    yangDeepHex: "#694310",
    yinDeepHex: "#bd904b",
    generates: "金",
    controls: "水",
    season: "長夏／四季末",
    direction: "中央",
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
    yangDeepHex: "#464b56",
    yinDeepHex: "#a7aebc",
    generates: "水",
    controls: "木",
    season: "秋",
    direction: "正西",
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
    yangDeepHex: "#1d4569",
    yinDeepHex: "#538fc0",
    generates: "木",
    controls: "火",
    season: "冬",
    direction: "正北",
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

export interface AuxiliaryGlazeSpec {
  id: "plum" | "starlight" | "terracotta" | "celadonDeep";
  glazeName: string;
  enName: string;
  yangHex: string;
  yinHex: string;
  cssVar: string;
  pillClass: string;
  toneClass: string;
  calloutClass: string;
  domainUsage: string;
}

/**
 * Song Dynasty Auxiliary Mineral Palette (宋窯延伸輔助色典)
 * All 4 colors are calibrated >= 5.1:1 on Yang Xuan-Paper (#f7f2e8) and >= 8.0:1 on Yin Inkstone (#1b1916).
 */
export const GENSHU_AUXILIARY_PALETTE: Record<AuxiliaryGlazeSpec["id"], AuxiliaryGlazeSpec> = {
  plum: {
    id: "plum",
    glazeName: "紫檀星靛",
    enName: "Starlight Plum-Indigo",
    yangHex: GENSHU_PALETTE.yang.plum,
    yinHex: GENSHU_PALETTE.yin.plum,
    cssVar: "var(--accent-plum)",
    pillClass: "pill-plum",
    toneClass: "tone-plum",
    calloutClass: "callout-plum",
    domainUsage: "紫微星象、卡巴拉生命之樹、直覺與內在覺察標註",
  },
  starlight: {
    id: "starlight",
    glazeName: "官窯星夜靛",
    enName: "Guan-Kiln Nocturnal Indigo",
    yangHex: GENSHU_PALETTE.yang.starlight,
    yinHex: GENSHU_PALETTE.yin.starlight,
    cssVar: "var(--accent-starlight)",
    pillClass: "pill-starlight",
    toneClass: "tone-starlight",
    calloutClass: "callout-starlight",
    domainUsage: "GENSHU · TAROT 專屬釉色、西洋星盤與深夜抽牌場域",
  },
  terracotta: {
    id: "terracotta",
    glazeName: "建窯赤陶",
    enName: "Jian-Kiln Terracotta Clay",
    yangHex: GENSHU_PALETTE.yang.terracotta,
    yinHex: GENSHU_PALETTE.yin.terracotta,
    cssVar: "var(--accent-terracotta)",
    pillClass: "pill-terracotta",
    toneClass: "tone-terracotta",
    calloutClass: "callout-terracotta",
    domainUsage: "雙人情感合盤、人類圖暖調互動與日常行動提醒",
  },
  celadonDeep: {
    id: "celadonDeep",
    glazeName: "龍泉深青",
    enName: "Longquan Deep Celadon",
    yangHex: GENSHU_PALETTE.yang.celadonDeep,
    yinHex: GENSHU_PALETTE.yin.celadonDeep,
    cssVar: "var(--accent-celadon-deep)",
    pillClass: "pill-celadon-deep",
    toneClass: "tone-celadon-deep",
    calloutClass: "callout-celadon-deep",
    domainUsage: "活盤貝氏校準、五行調候平衡與長線節律主軸",
  },
};

export interface SubBrandKilnSpec {
  id: "flagship" | "tarot" | "bazi" | "ziwei";
  lockupName: string;
  kilnName: string;
  tileHex: string;
  pivotHex: string;
  lineHex: string;
  canvasHex: string;
}

/**
 * Same-Kiln, Distinct-Glaze Product Matrix (宋代名窯・同窯異色子品牌色典)
 */
export const SUB_BRAND_KILN_PALETTE: Record<SubBrandKilnSpec["id"], SubBrandKilnSpec> = {
  flagship: {
    id: "flagship",
    lockupName: "GENSHU · 玄樞",
    kilnName: "汝窯天青",
    tileHex: "#3c6e67",
    pivotHex: "#d88a7d",
    lineHex: "#f7f3eb",
    canvasHex: "#e3dcd0",
  },
  tarot: {
    id: "tarot",
    lockupName: "GENSHU · TAROT",
    kilnName: "官窯深花青靛",
    tileHex: "#284664",
    pivotHex: "#c9a66b",
    lineHex: "#f7f3eb",
    canvasHex: "#e3dcd0",
  },
  bazi: {
    id: "bazi",
    lockupName: "GENSHU · BAZI",
    kilnName: "鈞窯海棠暗朱",
    tileHex: "#8f3b35",
    pivotHex: "#c9a66b",
    lineHex: "#f7f3eb",
    canvasHex: "#e3dcd0",
  },
  ziwei: {
    id: "ziwei",
    lockupName: "GENSHU · ZIWEI",
    kilnName: "紫檀星靛",
    tileHex: "#463b57",
    pivotHex: "#d2d7e0",
    lineHex: "#f7f3eb",
    canvasHex: "#e3dcd0",
  },
};

export type LogoColorwayId =
  | "celadon"
  | "cinnabar"
  | "plum"
  | "starlight"
  | "terracotta"
  | "bronze"
  | "obsidian";

export interface LogoColorwaySpec {
  id: LogoColorwayId;
  zhName: string;
  enName: string;
  routesLabel: string;
  yangTile: string;
  yangEnso: string;
  yangPivot: string;
  yinTile: string;
  yinEnso: string;
  yinPivot: string;
  hairlineHex: string;
  svgAsset: string;
}

/**
 * CIS v7.1 Page-Adaptive LOGO Colorway Matrix (一頁一釉・原標誌幾何跨頁適配系統)
 * Preserves the exact original Enso-Taiji mark geometry and Cinzel + Noto Serif TC typography
 * while adapting tile/stroke/pivot glaze colors to each page's visual domain & Yang/Yin theme.
 */
export const LOGO_COLORWAY_SPECS: Record<LogoColorwayId, LogoColorwaySpec> = {
  celadon: {
    id: "celadon",
    zhName: "汝窯天青",
    enName: "Ru-Ware Celadon",
    routesLabel: "首頁・總論・活盤・品牌",
    yangTile: "#3a6d66",
    yangEnso: "#f8f5ee",
    yangPivot: "#dc6046",
    yinTile: "#161513",
    yinEnso: "#c8b08a",
    yinPivot: "#dc6046",
    hairlineHex: "#3c6e67",
    svgAsset: "/brand/genshu-mark-yang.svg",
  },
  cinnabar: {
    id: "cinnabar",
    zhName: "鈞窯海棠",
    enName: "Jun-Kiln Cinnabar",
    routesLabel: "八字・流年大運・擇日",
    yangTile: "#8f3b35",
    yangEnso: "#f8f5ee",
    yangPivot: "#d1b582",
    yinTile: "#1d1413",
    yinEnso: "#e8a89a",
    yinPivot: "#d1b582",
    hairlineHex: "#9c3d32",
    svgAsset: "/brand/genshu-mark-cinnabar.svg",
  },
  plum: {
    id: "plum",
    zhName: "紫檀星靛",
    enName: "Starlight Plum-Indigo",
    routesLabel: "紫微斗數・卡巴拉",
    yangTile: "#543d66",
    yangEnso: "#f8f5ee",
    yangPivot: "#d1b582",
    yinTile: "#18141f",
    yinEnso: "#d2bce8",
    yinPivot: "#d1b582",
    hairlineHex: "#5d446e",
    svgAsset: "/brand/genshu-mark-plum.svg",
  },
  starlight: {
    id: "starlight",
    zhName: "官窯星夜",
    enName: "Guan-Kiln Starlight",
    routesLabel: "西洋星盤・塔羅・盧恩・吠陀",
    yangTile: "#284664",
    yangEnso: "#f8f5ee",
    yangPivot: "#d1b582",
    yinTile: "#121820",
    yinEnso: "#9bc2e6",
    yinPivot: "#d1b582",
    hairlineHex: "#284664",
    svgAsset: "/brand/genshu-mark-starlight.svg",
  },
  terracotta: {
    id: "terracotta",
    zhName: "建窯赤陶",
    enName: "Jian-Kiln Terracotta",
    routesLabel: "雙人合盤・人類圖・基因天命",
    yangTile: "#8e472f",
    yangEnso: "#f8f5ee",
    yangPivot: "#d1b582",
    yinTile: "#1e1613",
    yinEnso: "#e6b39d",
    yinPivot: "#d1b582",
    hairlineHex: "#9e4f34",
    svgAsset: "/brand/genshu-mark-terracotta.svg",
  },
  bronze: {
    id: "bronze",
    zhName: "哥窯古銅",
    enName: "Ge-Kiln Antique Bronze",
    routesLabel: "易經・奇門・大六壬・風水・百科",
    yangTile: "#7a5928",
    yangEnso: "#f8f5ee",
    yangPivot: "#dc6046",
    yinTile: "#1b1711",
    yinEnso: "#d9bf8e",
    yinPivot: "#dc6046",
    hairlineHex: "#82602d",
    svgAsset: "/brand/genshu-mark-bronze.svg",
  },
  obsidian: {
    id: "obsidian",
    zhName: "松煙黑金",
    enName: "Obsidian Collector Gold",
    routesLabel: "VIP 典藏・深色特輯・年度印卡",
    yangTile: "#161513",
    yangEnso: "#c8b08a",
    yangPivot: "#dc6046",
    yinTile: "#161513",
    yinEnso: "#c8b08a",
    yinPivot: "#dc6046",
    hairlineHex: "#c8b08a",
    svgAsset: "/brand/genshu-mark-gold.svg",
  },
};

export function resolvePageLogoColorway(pathname?: string | null): LogoColorwayId {
  if (!pathname) return "celadon";
  const p = pathname.toLowerCase();
  if (p.startsWith("/bazi") || p.startsWith("/timing") || p.startsWith("/kline")) return "cinnabar";
  if (p.startsWith("/ziwei") || p.startsWith("/kabbalah")) return "plum";
  if (
    p.startsWith("/natal") ||
    p.startsWith("/tarot") ||
    p.startsWith("/vedic") ||
    p.startsWith("/runes")
  ) {
    return "starlight";
  }
  if (p.startsWith("/compat") || p.startsWith("/humandesign") || p.startsWith("/genekeys")) {
    return "terracotta";
  }
  if (
    p.startsWith("/iching") ||
    p.startsWith("/qimen") ||
    p.startsWith("/liuren") ||
    p.startsWith("/fengshui") ||
    p.startsWith("/wiki")
  ) {
    return "bronze";
  }
  return "celadon";
}

export type TriGroundId = "celadon" | "white" | "obsidian";

export interface TriGroundVISpec {
  id: TriGroundId;
  code: string;
  zhTitle: string;
  enTitle: string;
  roleBadge: string;
  groundHex: string;
  surfaceBorderHex: string;
  ensoHex: string;
  wordmarkEnHex: string;
  wordmarkZhHex: string;
  dividerHex: string;
  pivotHex: string;
  subtitleHex: string;
  luminanceRule: string;
  contrastRatio: string;
  cmykSpec: string;
  pantoneRef: string;
  printCraft: string;
  scenarios: string;
  swatches: { hex: string; label: string }[];
  assets: {
    mark: string;
    horizontal: string;
    stacked: string;
  };
}

/**
 * CIS v7.2 Tri-Ground Official LOGO & VI System (三大基底標準視覺規範：青瓷底 × 白底 × 黑底)
 * Unified original Enso-Taiji vector geometry, Cinzel + Noto Serif TC typography, and single #DC6046 cinnabar pivot.
 */
export const TRI_GROUND_VI_SPECS: Record<TriGroundId, TriGroundVISpec> = {
  celadon: {
    id: "celadon",
    code: "GROUND 01 · CELADON",
    zhTitle: "青瓷底標準版",
    enTitle: "Ru-Ware Celadon Ground",
    roleBadge: "品牌旗艦主標",
    groundHex: "#3A6D66",
    surfaceBorderHex: "rgba(248, 245, 238, 0.24)",
    ensoHex: "#F8F5EE",
    wordmarkEnHex: "#F8F5EE",
    wordmarkZhHex: "#F8F5EE",
    dividerHex: "#D8C29D",
    pivotHex: "#DC6046",
    subtitleHex: "#D8E7E3",
    luminanceRule: "品牌專色底（#3A6D66 / #3C6E67）",
    contrastRatio: "5.8 : 1（象牙白紋對汝窯青底）",
    cmykSpec: "C74 M34 Y50 K18",
    pantoneRef: "Pantone 5473 C / U",
    printCraft: "專色滿版平印或天青染色美術紙，圓相與字標採高覆蓋象牙白印墨或亮白燙印",
    scenarios: "官網品牌頁首、App Icon、社群主頭貼、品牌簡報封面、主視覺橫幅與文創布袋",
    swatches: [
      { hex: "#3A6D66", label: "汝窯天青底" },
      { hex: "#F8F5EE", label: "宣紙象牙紋" },
      { hex: "#D8C29D", label: "茶金細線" },
      { hex: "#DC6046", label: "硃砂樞點" },
    ],
    assets: {
      mark: "/brand/genshu-mark-celadon.svg",
      horizontal: "/brand/genshu-lockup-celadon.svg",
      stacked: "/brand/genshu-lockup-stacked-celadon.svg",
    },
  },
  white: {
    id: "white",
    code: "GROUND 02 · WHITE",
    zhTitle: "白底宣紙標準版",
    enTitle: "Pure White & Xuan-Paper Ground",
    roleBadge: "日常文書印刷",
    groundHex: "#FFFFFF",
    surfaceBorderHex: "rgba(60, 110, 103, 0.24)",
    ensoHex: "#3C6E67",
    wordmarkEnHex: "#211E1B",
    wordmarkZhHex: "#3C362F",
    dividerHex: "#3C6E67",
    pivotHex: "#DC6046",
    subtitleHex: "#524E48",
    luminanceRule: "淺色背景明度 L* ≥ 75（純白 #FFFFFF / 古宣 #F7F2E8）",
    contrastRatio: "16.6 : 1（松煙濃墨對純白底）",
    cmykSpec: "C0 M0 Y0 K0（純白） / C3 M4 Y10 K0（宣紙）",
    pantoneRef: "Pantone 7527 U（宣紙底）+ 5473 U（天青紋）",
    printCraft: "300–350gsm 無塗佈棉紙或古宣紙直印，支援天青無框印紋與微打凹工藝",
    scenarios: "淺色網頁工作台、棉質名片、信封信箋、PDF 與 A4 列印命書頁眉、公關新聞稿",
    swatches: [
      { hex: "#FFFFFF", label: "純白 / #F7F2E8 宣紙" },
      { hex: "#3C6E67", label: "汝窯天青紋" },
      { hex: "#211E1B", label: "松煙濃墨字" },
      { hex: "#DC6046", label: "硃砂樞點" },
    ],
    assets: {
      mark: "/brand/genshu-mark-white.svg",
      horizontal: "/brand/genshu-lockup-white.svg",
      stacked: "/brand/genshu-lockup-stacked-white.svg",
    },
  },
  obsidian: {
    id: "obsidian",
    code: "GROUND 03 · OBSIDIAN GOLD",
    zhTitle: "黑底鎏金特仕版",
    enTitle: "Obsidian & Champagne Gold Ground",
    roleBadge: "典藏儀式限定",
    groundHex: "#161513",
    surfaceBorderHex: "rgba(200, 176, 138, 0.34)",
    ensoHex: "#C8B08A",
    wordmarkEnHex: "#C8B08A",
    wordmarkZhHex: "#F0EBE2",
    dividerHex: "#DC6046",
    pivotHex: "#DC6046",
    subtitleHex: "#A8987E",
    luminanceRule: "深色背景明度 L* ≤ 28（松煙玄墨 #161513）",
    contrastRatio: "8.7 : 1（香檳金） / 15.5 : 1（象牙白對玄墨底）",
    cmykSpec: "C72 M68 Y70 K88（玄墨）+ Pantone 872 C",
    pantoneRef: "Neutral Black C + 872 C / 啞光香檳金箔",
    printCraft: "350–450gsm 染色黑卡或布紋精裝書封，採啞光香檳金箔（近 Luxor 385）燙印與專色硃砂點睛",
    scenarios: "暗色模式頁首、Master VIP 尊榮卡、精裝硬殼命書、典藏分享圖與實體禮盒燙金",
    swatches: [
      { hex: "#161513", label: "松煙玄墨底" },
      { hex: "#C8B08A", label: "香檳鎏金紋" },
      { hex: "#F0EBE2", label: "宣紙象牙字" },
      { hex: "#DC6046", label: "硃砂樞點" },
    ],
    assets: {
      mark: "/brand/genshu-mark-gold.svg",
      horizontal: "/brand/genshu-lockup-gold.svg",
      stacked: "/brand/genshu-lockup-stacked-gold.svg",
    },
  },
};

export const TRI_GROUND_ORDER: TriGroundId[] = ["celadon", "white", "obsidian"];
