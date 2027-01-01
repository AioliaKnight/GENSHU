import type { ElementName } from "./types";

/**
 * GENSHU · 玄樞 — Song Dynasty Five-Kiln Distinct & Soft Five-Element Palette & Typography Single Source of Truth (CIS v7.5)
 *
 * Authentic 《黃帝內經》 Five-Direction Color Separation + Song Ceramic Softness:
 * - 木 (Wood):  若竹松綠 Bamboo Green (Hue 139°) — unmistakably Green, 70° apart from Water
 * - 火 (Fire):  鈞窯淡朱 Coral Cinnabar (Hue 4°) — unmistakably Red
 * - 土 (Earth): 哥窯暖赭 Golden Ochre (Hue 35°) — unmistakably Warm Earth Yellow-Brown
 * - 金 (Metal): 定窯月銀 Platinum Silver (Cool Achromatic Silver) — unmistakably Silver-White, zero clash with Earth!
 * - 水 (Water): 官窯花青 Mineral Indigo-Blue (Hue 208°) — unmistakably Blue
 */
export const GENSHU_CIS_VERSION = "v7.5" as const;

/** Canvas/OG-safe solid colors (CSS var() is invalid in canvas fillStyle). */
export const CANVAS_GOLD_ON_DARK = "#dfc79a";
export const CANVAS_SEAL_BG = "#b23a24"; // 印泥朱砂（globals --seal-cinnabar 同值）
export const CANVAS_SEAL_INK = "#fdf8ef";

/** Browser/PWA theme-color per Taiji face (meta content cannot use CSS var()). */
export const THEME_COLOR = { yang: "#e3dcd0", yin: "#11100e" } as const; // 對齊 --bg-page（layout/PWA 同值）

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
    gold: "#dfc79a",          // 月華茶金 Pale Champagne Tea-Gold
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
    gold: "#dfc79a",          // 香檳鎏金 Champagne Bronze-Gold Foil
    goldDeep: "#82602d",      // 淺底文字金（金單一化後與 --gold-on-light 同值）
    cinnabar: "#dc6046",      // 硃砂樞點 Single Cinnabar Pivot Dot
    celadonRibbon: "#3c6e67", // 汝窯青暗扣 Signature Ru-Celadon Ribbon Accent
    borderHairline: "rgba(223, 199, 154, 0.28)",
    borderSoft: "rgba(223, 199, 154, 0.16)",
  },
} as const;

/** 印卡材質色票單一來源（第三期）：shareCardRenderer 只讀此表，不再散落 hex。 */
export const SHARE_CARD_MATERIALS = {
  celadon: {
    canvas: "#2b544e",
    card: "#3a6d66",
    elevated: "#315f59",
    ink: "#f8f5ee",
    muted: "#d8e7e3",
    gold: "#dfc79a",
    cinnabar: "#f29482",
    jade: "#a6dfd0",
    indigo: "#a8d2f2",
    borderSubtle: "rgba(248, 245, 238, 0.22)",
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
    lockupName: "GENSHU | TAROT",
    kilnName: "星夜深靛",
    tileHex: "#182635",
    pivotHex: "#dfc79a",
    lineHex: "#f7f3eb",
    canvasHex: "#e3dcd0",
  },
  bazi: {
    id: "bazi",
    lockupName: "GENSHU · BAZI",
    kilnName: "鈞窯海棠暗朱",
    tileHex: "#8f3b35",
    pivotHex: "#dfc79a",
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

export type LogoColorwayId = "celadon" | "obsidian";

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
 * CIS v7.2 Official Core LOGO Colorways (原色青瓷 / 松煙黑金)
 * Multi-glaze per-route switching was retired in v12.157 to preserve visual calm;
 * vertical app glaze differentiation is deferred until future app unbundling.
 */
export const LOGO_COLORWAY_SPECS: Record<LogoColorwayId, LogoColorwaySpec> = {
  celadon: {
    id: "celadon",
    zhName: "汝窯天青",
    enName: "Ru-Ware Celadon",
    routesLabel: "全站旗艦原色",
    yangTile: "#3a6d66",
    yangEnso: "#f8f5ee",
    yangPivot: "#dc6046",
    yinTile: "#161513",
    yinEnso: "#dfc79a",
    yinPivot: "#dc6046",
    hairlineHex: "#3c6e67",
    svgAsset: "/brand/vi/logo/mark/genshu-mark-standard-celadon.svg",
  },
  obsidian: {
    id: "obsidian",
    zhName: "松煙黑金",
    enName: "Obsidian Collector Gold",
    routesLabel: "VIP 典藏・深色特輯・年度印卡",
    yangTile: "#161513",
    yangEnso: "#dfc79a",
    yangPivot: "#dc6046",
    yinTile: "#161513",
    yinEnso: "#dfc79a",
    yinPivot: "#dc6046",
    hairlineHex: "#dfc79a",
    svgAsset: "/brand/vi/logo/mark/genshu-mark-standard-obsidian.svg",
  },
};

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
 * CIS v7.5 Tri-Ground Official LOGO & VI System (三大基底 × 英主中輔與西方純英文語境規範)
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
    dividerHex: "#dfc79a",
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
      { hex: "#dfc79a", label: "茶金細線" },
      { hex: "#DC6046", label: "硃砂樞點" },
    ],
    assets: {
      mark: "/brand/vi/logo/mark/genshu-mark-standard-celadon.svg",
      horizontal: "/brand/vi/logo/lockup/genshu-lockup-horizontal-celadon.svg",
      stacked: "/brand/vi/logo/lockup/genshu-lockup-stacked-celadon.svg",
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
      mark: "/brand/vi/logo/mark/genshu-mark-standard-white.svg",
      horizontal: "/brand/vi/logo/lockup/genshu-lockup-horizontal-white.svg",
      stacked: "/brand/vi/logo/lockup/genshu-lockup-stacked-white.svg",
    },
  },
  obsidian: {
    id: "obsidian",
    code: "GROUND 03 · OBSIDIAN GOLD",
    zhTitle: "黑底鎏金特仕版",
    enTitle: "Obsidian & Champagne Gold Ground",
    roleBadge: "典藏儀式限定",
    groundHex: "#141311",
    surfaceBorderHex: "rgba(223, 199, 154, 0.34)",
    ensoHex: "#DFC79A",
    wordmarkEnHex: "#DFC79A",
    wordmarkZhHex: "#dfc79a",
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
      { hex: "#dfc79a", label: "香檳鎏金紋" },
      { hex: "#F0EBE2", label: "宣紙象牙字" },
      { hex: "#DC6046", label: "硃砂樞點" },
    ],
    assets: {
      mark: "/brand/vi/logo/mark/genshu-mark-standard-obsidian.svg",
      horizontal: "/brand/vi/logo/lockup/genshu-lockup-horizontal-obsidian.svg",
      stacked: "/brand/vi/logo/lockup/genshu-lockup-stacked-obsidian.svg",
    },
  },
};

export const TRI_GROUND_ORDER: TriGroundId[] = ["celadon", "white", "obsidian"];

export type BrandWordmarkScriptMode = "bilingual" | "latin-only";

export interface BrandScriptHierarchySpec {
  mode: BrandWordmarkScriptMode;
  code: string;
  zhTitle: string;
  enTitle: string;
  wordmarkDisplay: string;
  rule: string;
  domains: string;
}

/**
 * CIS v7.3 Language Hierarchy & Cultural-Domain Wordmark Purity (英主中輔 × 西方脈絡純英文鎖定)
 * - English `GENSHU` (Cinzel uppercase) always leads visually; Chinese `玄樞` serves as secondary cultural anchor.
 * - Pure Western metaphysical artifacts (Tarot decks/backs, Western Astrology, Kabbalah, Human Design, Runes)
 *   use `latin-only` (`GENSHU` only, omitting Chinese `玄樞` and vertical divider) to preserve aesthetic purity.
 */
export const BRAND_SCRIPT_HIERARCHY_SPECS: Record<BrandWordmarkScriptMode, BrandScriptHierarchySpec> = {
  bilingual: {
    mode: "bilingual",
    code: "SCRIPT 01 · ENGLISH PRIMARY",
    zhTitle: "英主中輔雙語鎖定",
    enTitle: "English-Primary Bilingual Lockup",
    wordmarkDisplay: "GENSHU | 玄樞",
    rule: "以英文全大寫 GENSHU（Cinzel）居視覺主位，中文「玄樞」（Noto Serif TC）降階為文化輔助副標，中以細線分隔。",
    domains: "旗艦全站頁首、東西十脈合參場域、八字／紫微／易經／奇門／六爻東方五脈與華語品牌專刊",
  },
  "latin-only": {
    mode: "latin-only",
    code: "SCRIPT 02 · WESTERN LATIN-ONLY",
    zhTitle: "西方脈絡純英文鎖定",
    enTitle: "Western-Domain Pure Latin Lockup",
    wordmarkDisplay: "GENSHU",
    rule: "移除中文「玄樞」與垂直分隔線，僅保留純英文 GENSHU 碑銘字標（搭配或獨立於圓相太極），維持西方神祕學載體之純粹美感。",
    domains: "塔羅牌正反牌面與牌盒、西洋占星、卡巴拉、人類圖、北歐盧恩等西方體系專屬視覺與國際語系單品",
  },
};

export interface VIPrintProductionSpec {
  id: string;
  code: string;
  title: string;
  metrics: string;
  detail: string;
}

/**
 * CIS v7.5 VI Print Production Standards & Pre-Press Guardrails (印務製程標準與工藝限制)
 * Single source of truth synchronized with BRAND_CIS.md §6.5 and /brand#cis.
 */
export const VI_PRINT_PRODUCTION_SPECS: VIPrintProductionSpec[] = [
  {
    id: "color-spot",
    code: "PRINT 01 · SPOT & FOIL",
    title: "專色、原漿黑卡與霧面燙金",
    metrics: "Pantone 5473 C/U · 7579 C · 霧面香檳金箔",
    detail: "青瓷底優先採專色平印；黑底典藏一律採原漿染色黑卡（禁白紙印黑露白邊），四色黑總墨量 TAC ≤ 260%；燙金限霧面拉絲香檳金箔（#DFC79A），禁高光亮金與亮膜。",
  },
  {
    id: "tolerances",
    code: "PRINT 02 · TOLERANCES",
    title: "出血、安全距與最小線寬字級",
    metrics: "出血 3mm · 安全距 ≥ 4mm · 燙金線 ≥ 0.35pt",
    detail: "平印正線 ≥ 0.25pt、反白線 ≥ 0.4pt、熱燙金線寬與間距 ≥ 0.35pt/0.35mm；獨立單標燙金 ≥ 15mm、橫式主標燙金寬度 ≥ 38mm；深底明朝反白字 ≥ 7.5pt。",
  },
  {
    id: "tarot-deck",
    code: "PRINT 03 · TAROT & CARDS",
    title: "塔羅牌組與精裝盒實體規格",
    metrics: "70×120mm · 350gsm 黑芯卡 · 180° 盲抽對稱",
    detail: "採 330–350gsm 德國黑芯不透光卡紙＋霧面抗刮絲絨膜（圓角 R3.5mm），牌背嚴守 180° 中心旋轉對稱且為純英文 GENSHU；精裝黑盒側邊配 12mm 青瓷平織絲帶（#6F9E95）。",
  },
  {
    id: "prepress-guardrails",
    code: "PRINT 04 · PRE-PRESS RULES",
    title: "完稿交付與六大製程紅線",
    metrics: "PDF/X-4 · 300–350 DPI · 專色獨立圖層",
    detail: "交付 CMYK＋專色 PDF/X-4 並全轉外框；FOIL_GOLD／SPOT_CINNABAR／DEBOSS／DIELINE 分層設疊印；燙金版限 100% 純向量色塊（禁輸入螢幕光暈漸層），量產前必經打樣簽核。",
  },
];

/** Official F6 Sculptural Enso-Taiji Pivot Mark Vector Geometry (Single Source of Truth) */
export const GENSHU_ENSO_PATH =
  "M36.37 15.92L36.73 17.55L36.95 19.20L37.01 20.88L36.91 22.53L36.71 23.97L36.38 25.40L35.94 26.81L35.37 28.17L34.69 29.50L33.90 30.76L32.99 31.96L31.98 33.07L30.87 34.11L29.68 35.04L28.40 35.88L27.04 36.60L25.63 37.20L24.16 37.67L22.65 38.02L21.12 38.23L19.56 38.31L18.00 38.25L16.45 38.05L14.92 37.72L13.42 37.24L11.97 36.64L10.58 35.91L9.26 35.06L8.02 34.09L6.86 33.02L5.81 31.85L4.86 30.60L4.03 29.27L3.32 27.87L2.73 26.41L2.27 24.92L1.95 23.39L1.76 21.84L1.71 20.28L1.80 18.73L2.01 17.19L2.36 15.68L2.84 14.22L3.44 12.80L4.16 11.45L5.00 10.16L5.93 8.96L6.97 7.85L8.09 6.83L9.29 5.92L10.56 5.11L11.89 4.43L13.27 3.85L14.69 3.40L16.13 3.08L17.59 2.87L19.06 2.80L20.52 2.84L21.97 3.01L23.40 3.29L25.00 3.76L26.59 4.39L28.10 5.17L29.53 6.08L28.08 5.70L26.93 5.14L25.73 4.68L24.51 4.33L23.24 4.07L21.87 3.91L20.49 3.87L19.12 3.95L17.77 4.15L16.45 4.46L15.16 4.88L13.92 5.41L12.73 6.04L11.61 6.76L10.55 7.57L9.57 8.47L8.68 9.44L7.87 10.48L7.15 11.58L6.54 12.73L6.02 13.92L5.60 15.15L5.29 16.40L5.09 17.67L4.99 18.95L4.99 20.23L5.10 21.50L5.32 22.75L5.64 23.98L6.05 25.18L6.56 26.34L7.17 27.45L7.86 28.50L8.63 29.49L9.49 30.42L10.41 31.28L11.40 32.05L12.46 32.74L13.56 33.35L14.71 33.87L15.90 34.29L17.12 34.62L18.37 34.85L19.64 34.98L20.92 35.00L22.20 34.92L23.47 34.74L24.73 34.45L25.97 34.06L27.17 33.56L28.34 32.96L29.46 32.27L30.52 31.48L31.51 30.60L32.43 29.63L33.28 28.58L34.03 27.46L34.69 26.27L35.24 25.03L35.69 23.73L36.02 22.39L36.23 21.11L36.33 19.83L36.33 18.54L36.20 17.25Z";

export const GENSHU_TAIJI_PATH =
  "M 23.07 10.54 A 9.95 9.95 0 0 1 16.93 29.46 A 4.975 4.975 0 0 1 20.00 20.00 A 4.975 4.975 0 0 0 23.07 10.54 Z";
