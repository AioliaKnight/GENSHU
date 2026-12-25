/**
 * Nordic Bindrune (Bandrúnir · 盧恩組合護符／刺青印記) Catalog & WuXing Resonance Database
 *
 * Pure leaf data module (zero imports from engines/ or components/):
 * - 24 Elder Futhark normalized angular vector segments (x=0 central stave space)
 * - East × West BaZi Five-Element (木火土金水) resonance metadata & Tattoo Blessing Safety Filter
 * - Song Five-Kiln WuXing theme palette & 10 curated Bindrune presets
 * - Five-Element synergy titles & lookup index (`RUNE_BY_ID`)
 */

import type { ElementName, RuneDefinition } from "../types";
import { ELDER_FUTHARK_24 } from "./runesElderFutharkDB";

export type BindruneLayout =
  | "stave"
  | "mirrored"
  | "stacked"
  | "shield"
  | "celestial_diamond"
  | "taiji_axis";

/** Normalized line segment [x1, y1, x2, y2] in [-1, 1] space with shared central stave x=0 */
export type RuneSegment = [number, number, number, number];

export interface BindruneRuneMeta {
  id: string;
  wuxing: ElementName;
  secondaryWuxing?: ElementName;
  blessingDomain: string;
  blessingPhrase: string;
  isAuspiciousForTattoo: boolean;
  cautionNote?: string;
  segments: RuneSegment[];
  hasCenterStave: boolean;
}

export interface BindrunePreset {
  id: string;
  title: string;
  subtitle: string;
  targetElements: ElementName[];
  runeIds: string[];
  recommendedLayout: BindruneLayout;
  tattooSpot: string;
  blessingMantra: string;
}

/**
 * All 24 Elder Futhark runes encoded as pure razor-sharp angular vectors centered on x = 0
 * so any 2–4 runes fuse seamlessly into a single Nordic Bindrune sigil!
 */
export const BINDRUNE_RUNE_META: Record<string, BindruneRuneMeta> = {
  fehu: {
    id: "fehu",
    wuxing: "火",
    secondaryWuxing: "金",
    blessingDomain: "正財流動・資源啟動",
    blessingPhrase: "點燃豐盛火種，讓才華與資源持續流動變現。古詩云財貨當慷慨流通。依據：《古盎格魯-撒克遜盧恩詩》Feoh",
    isAuspiciousForTattoo: true,
    hasCenterStave: true,
    segments: [
      [0, -1, 0, 1],
      [0, -0.46, 0.46, -0.96],
      [0, 0.06, 0.66, -0.96],
    ],
  },
  uruz: {
    id: "uruz",
    wuxing: "土",
    secondaryWuxing: "木",
    blessingDomain: "體魄元氣・堅韌突破",
    blessingPhrase: "注入原牛般的強大生命力與抗壓底氣。古詩以雙角原牛喻無畏踏荒。依據：《古盎格魯-撒克遜盧恩詩》Ūr",
    isAuspiciousForTattoo: true,
    hasCenterStave: true,
    segments: [
      [0, -1, 0, 1],
      [0, -0.96, 0.58, -0.44],
      [0.58, -0.44, 0.58, 1],
    ],
  },
  thurisaz: {
    id: "thurisaz",
    wuxing: "火",
    blessingDomain: "荊棘結界・反擊護衛",
    blessingPhrase: "雷神索爾之棘，強力震懾外界干擾",
    isAuspiciousForTattoo: false,
    cautionNote: "ᚦ Thurisaz 屬高張力防禦／破障符文，能量剛烈帶鋒芒；若作日常祝福刺青建議搭配溫和的 ᚹ Wunjo 或 ᛒ Berkano 調和。",
    hasCenterStave: true,
    segments: [
      [0, -1, 0, 1],
      [0, -0.5, 0.54, -0.04],
      [0.54, -0.04, 0, 0.42],
    ],
  },
  ansuz: {
    id: "ansuz",
    wuxing: "水",
    secondaryWuxing: "木",
    blessingDomain: "靈感口才・貴人啟迪",
    blessingPhrase: "奧丁神諭之息，開啟清晰表達與高階洞見",
    isAuspiciousForTattoo: true,
    hasCenterStave: true,
    segments: [
      [0, -1, 0, 1],
      [0, -0.96, 0.46, -0.52],
      [0, -0.32, 0.46, 0.12],
    ],
  },
  raidho: {
    id: "raidho",
    wuxing: "金",
    secondaryWuxing: "火",
    blessingDomain: "順遂正軌・旅途平安",
    blessingPhrase: "掌控人生節律，讓事業與旅途始終行於正道",
    isAuspiciousForTattoo: true,
    hasCenterStave: true,
    segments: [
      [0, -1, 0, 1],
      [0, -0.96, 0.52, -0.52],
      [0.52, -0.52, 0.08, -0.08],
      [0.14, -0.14, 0.54, 1],
    ],
  },
  kenaz: {
    id: "kenaz",
    wuxing: "火",
    blessingDomain: "啟蒙火炬・才華魅力",
    blessingPhrase: "點亮內在聖火，激發創造力、熱情與吸引目光之光芒",
    isAuspiciousForTattoo: true,
    hasCenterStave: false,
    segments: [
      [0.5, -0.54, 0, 0],
      [0, 0, 0.5, 0.54],
    ],
  },
  gebo: {
    id: "gebo",
    wuxing: "金",
    secondaryWuxing: "水",
    blessingDomain: "正緣契約・雙贏夥伴",
    blessingPhrase: "神聖禮物之交叉，招引對等互惠的伴侶與合夥人",
    isAuspiciousForTattoo: true,
    hasCenterStave: false,
    segments: [
      [-0.42, -1, 0.42, 1],
      [0.42, -1, -0.42, 1],
    ],
  },
  wunjo: {
    id: "wunjo",
    wuxing: "土",
    secondaryWuxing: "火",
    blessingDomain: "圓滿喜悅・和諧歸屬",
    blessingPhrase: "招來順心喜樂、情緒安定與美好的人際共振",
    isAuspiciousForTattoo: true,
    hasCenterStave: true,
    segments: [
      [0, -1, 0, 1],
      [0, -0.96, 0.52, -0.48],
      [0.52, -0.48, 0, 0],
    ],
  },
  hagalaz: {
    id: "hagalaz",
    wuxing: "水",
    blessingDomain: "冰雹淨化・打破舊局",
    blessingPhrase: "以驟變淨化僵局，徹底清除陳舊阻礙",
    isAuspiciousForTattoo: false,
    cautionNote: "ᚺ Hagalaz 象徵劇烈破局與冰雹試煉，北歐傳統較少單獨刺於身上；僅建議於階段性淨化冥想使用。",
    hasCenterStave: false,
    segments: [
      [-0.34, -1, -0.34, 1],
      [0.34, -1, 0.34, 1],
      [-0.34, -0.46, 0.34, 0.46],
    ],
  },
  nauthiz: {
    id: "nauthiz",
    wuxing: "火",
    blessingDomain: "磨練自律・逆境生火",
    blessingPhrase: "在匱乏中磨出內在堅毅與專注",
    isAuspiciousForTattoo: false,
    cautionNote: "ᚾ Nauthiz 帶有「匱乏與磨練」張力，非必要不建議用於永久祝福刺青，補火請改選 ᚲ Kenaz 或 ᛋ Sowilo。",
    hasCenterStave: true,
    segments: [
      [0, -1, 0, 1],
      [-0.34, -0.32, 0.34, 0.32],
    ],
  },
  isa: {
    id: "isa",
    wuxing: "水",
    blessingDomain: "凝神靜止・冷靜沉澱",
    blessingPhrase: "凍結混亂情緒，專注當下單一軸心",
    isAuspiciousForTattoo: false,
    cautionNote: "ᛁ Isa 帶有「冰封停滯」意象，若八字需流通動能，補水建議優先選用 ᛚ Laguz 或 ᚨ Ansuz。",
    hasCenterStave: true,
    segments: [
      [0, -1, 0, 1],
    ],
  },
  jera: {
    id: "jera",
    wuxing: "土",
    secondaryWuxing: "木",
    blessingDomain: "豐收複利・耕耘回報",
    blessingPhrase: "春耕秋收的良性循環，讓長期努力開花結果",
    isAuspiciousForTattoo: true,
    hasCenterStave: false,
    segments: [
      [-0.04, -0.72, -0.38, -0.32],
      [-0.38, -0.32, -0.04, 0.08],
      [0.04, -0.08, 0.38, 0.32],
      [0.38, 0.32, 0.04, 0.72],
    ],
  },
  eihwaz: {
    id: "eihwaz",
    wuxing: "木",
    secondaryWuxing: "土",
    blessingDomain: "世界樹軸・韌性長青",
    blessingPhrase: "如古老紫杉深扎大地、直通天際，賦予不屈韌性與守護",
    isAuspiciousForTattoo: true,
    hasCenterStave: true,
    segments: [
      [0, -1, 0, 1],
      [0, -0.96, 0.38, -0.56],
      [0, 0.96, -0.38, 0.56],
    ],
  },
  perthro: {
    id: "perthro",
    wuxing: "水",
    blessingDomain: "機運轉折・隱藏貴機",
    blessingPhrase: "開啟意料之外的好運契機與深層直覺洞察",
    isAuspiciousForTattoo: true,
    hasCenterStave: true,
    segments: [
      [0, -1, 0, 1],
      [0, -0.96, 0.28, -0.58],
      [0.28, -0.58, 0.58, -0.96],
      [0, 0.96, 0.28, 0.58],
      [0.28, 0.58, 0.58, 0.96],
    ],
  },
  algiz: {
    id: "algiz",
    wuxing: "木",
    secondaryWuxing: "金",
    blessingDomain: "麋鹿護盾・平安避煞",
    blessingPhrase: "北歐最強祝福守護符，如林間枝椏承接高階靈感並擋去消耗",
    isAuspiciousForTattoo: true,
    hasCenterStave: true,
    segments: [
      [0, -1, 0, 1],
      [0, -0.1, -0.38, -0.96],
      [0, -0.1, 0.38, -0.96],
    ],
  },
  sowilo: {
    id: "sowilo",
    wuxing: "火",
    blessingDomain: "烈陽勝利・高光榮耀",
    blessingPhrase: "太陽般永恆不熄的勝利之光，帶來自信、健康與突破",
    isAuspiciousForTattoo: true,
    hasCenterStave: false,
    segments: [
      [-0.36, -0.96, -0.36, 0.28],
      [-0.36, 0.28, 0.36, -0.28],
      [0.36, -0.28, 0.36, 0.96],
    ],
  },
  tiwaz: {
    id: "tiwaz",
    wuxing: "金",
    secondaryWuxing: "火",
    blessingDomain: "戰神之矛・果敢必勝",
    blessingPhrase: "提爾之正義與專注力，助你斬斷猶豫、直指目標",
    isAuspiciousForTattoo: true,
    hasCenterStave: true,
    segments: [
      [0, -1, 0, 1],
      [-0.42, -0.54, 0, -0.98],
      [0, -0.98, 0.42, -0.54],
    ],
  },
  berkano: {
    id: "berkano",
    wuxing: "木",
    blessingDomain: "白樺新生・生發療癒",
    blessingPhrase: "萬物萌芽的溫柔木氣，滋養創意、健康、新計畫與幸福關係",
    isAuspiciousForTattoo: true,
    hasCenterStave: true,
    segments: [
      [0, -1, 0, 1],
      [0, -0.96, 0.5, -0.48],
      [0.5, -0.48, 0, 0],
      [0, 0, 0.5, 0.48],
      [0.5, 0.48, 0, 0.96],
    ],
  },
  ehwaz: {
    id: "ehwaz",
    wuxing: "金",
    secondaryWuxing: "土",
    blessingDomain: "雙駿同行・合作提速",
    blessingPhrase: "凝聚默契搭檔與信任盟友，讓目標雙倍推進",
    isAuspiciousForTattoo: true,
    hasCenterStave: false,
    segments: [
      [-0.4, -1, -0.4, 1],
      [0.4, -1, 0.4, 1],
      [-0.4, -0.96, 0, -0.48],
      [0, -0.48, 0.4, -0.96],
    ],
  },
  mannaz: {
    id: "mannaz",
    wuxing: "水",
    secondaryWuxing: "金",
    blessingDomain: "人脈明鏡・清醒協作",
    blessingPhrase: "強化自我覺察與人際共識，吸引同頻貴人",
    isAuspiciousForTattoo: true,
    hasCenterStave: false,
    segments: [
      [-0.4, -1, -0.4, 1],
      [0.4, -1, 0.4, 1],
      [-0.4, -0.96, 0.4, -0.06],
      [0.4, -0.96, -0.4, -0.06],
    ],
  },
  laguz: {
    id: "laguz",
    wuxing: "水",
    blessingDomain: "流水順勢・靈感療癒",
    blessingPhrase: "如清泉流水般滋潤身心、喚醒直覺並帶來靈活財流",
    isAuspiciousForTattoo: true,
    hasCenterStave: true,
    segments: [
      [0, -1, 0, 1],
      [0, -0.98, 0.46, -0.52],
    ],
  },
  ingwaz: {
    id: "ingwaz",
    wuxing: "木",
    secondaryWuxing: "土",
    blessingDomain: "豐饒種子・潛能熟成",
    blessingPhrase: "守護內在正在孕育的夢想種子，待時機成熟圓滿綻放",
    isAuspiciousForTattoo: true,
    hasCenterStave: false,
    segments: [
      [0, -0.5, 0.42, 0],
      [0.42, 0, 0, 0.5],
      [0, 0.5, -0.42, 0],
      [-0.42, 0, 0, -0.5],
    ],
  },
  dagaz: {
    id: "dagaz",
    wuxing: "火",
    secondaryWuxing: "金",
    blessingDomain: "破曉曙光・翻轉新局",
    blessingPhrase: "黑夜與白晝的黃金交界，象徵柳暗花明與意識躍升",
    isAuspiciousForTattoo: true,
    hasCenterStave: false,
    segments: [
      [-0.38, -0.96, -0.38, 0.96],
      [0.38, -0.96, 0.38, 0.96],
      [-0.38, -0.96, 0.38, 0.96],
      [0.38, -0.96, -0.38, 0.96],
    ],
  },
  othala: {
    id: "othala",
    wuxing: "土",
    blessingDomain: "家業根基・資產累積",
    blessingPhrase: "凝聚家族底蘊、置產根基與歷久彌新的財富堡壘",
    isAuspiciousForTattoo: true,
    hasCenterStave: false,
    segments: [
      [0, -0.96, 0.42, -0.24],
      [0.42, -0.24, -0.38, 1],
      [0, -0.96, -0.42, -0.24],
      [-0.42, -0.24, 0.38, 1],
    ],
  },
};

export const RUNE_BY_ID: Record<string, RuneDefinition> = Object.fromEntries(
  ELDER_FUTHARK_24.map((r) => [r.id, r]),
);

export interface BindruneRunePoemCanon {
  id: string;
  glyph: string;
  nameZh: string;
  runePoem: string;
  runePoemSource: string;
  bindruneCounsel: string;
}

/** Public-domain medieval rune-poem imagery for Bindrune composition. */
export const BINDRUNE_RUNE_POEM_24: BindruneRunePoemCanon[] = ELDER_FUTHARK_24.map((r) => ({
  id: r.id,
  glyph: r.glyph,
  nameZh: r.nameZh,
  runePoem: r.runePoem ?? "",
  runePoemSource: r.runePoemSource ?? "",
  bindruneCounsel: `合符時先讀${r.nameZh}的古詩意象，再決定它在主幹上承擔啟動、守護或收成。依據：${r.runePoemSource ?? "中世紀盧恩詩"}`,
}));

const BINDRUNE_POEM_MAP = new Map(BINDRUNE_RUNE_POEM_24.map((row) => [row.id, row]));

export function lookupBindruneRunePoem(runeId: string): BindruneRunePoemCanon | undefined {
  return BINDRUNE_POEM_MAP.get(runeId);
}

/** Ranked auspicious blessing runes for each Chinese Five Element */
export const WUXING_BLESSING_RUNES: Record<ElementName, string[]> = {
  木: ["berkano", "algiz", "eihwaz", "ingwaz"],
  火: ["kenaz", "sowilo", "fehu", "dagaz"],
  土: ["othala", "jera", "uruz", "wunjo"],
  金: ["tiwaz", "raidho", "gebo", "ehwaz"],
  水: ["laguz", "ansuz", "perthro", "mannaz"],
};

export const WUXING_THEME_COLORS: Record<ElementName, { primary: string; glow: string; zhDesc: string }> = {
  木: { primary: "#3b7a4f", glow: "#7bc490", zhDesc: "若竹松綠・生發舒展、創意與貴人調和" },
  火: { primary: "#c24c44", glow: "#e8847a", zhDesc: "鈞窯淡朱・溫潤明曜、執行熱忱與名聲顯化" },
  土: { primary: "#9d6a24", glow: "#dfb26b", zhDesc: "哥窯暖赭・厚德承載、資產沉澱與根基安定" },
  金: { primary: "#626773", glow: "#d2d7e0", zhDesc: "定窯月銀・清朗決斷、邊界秩序與精準收斂" },
  水: { primary: "#2e618d", glow: "#76b3e2", zhDesc: "官窯花青・靜水深流、直覺洞察與靈活通變" },
};

/** 10 Curated Popular Tattoo & Blessing Bindrune Presets */
export const BINDRUNE_PRESETS: BindrunePreset[] = [
  {
    id: "wood_fire_bloom",
    title: "木火通明・熾焰白樺",
    subtitle: "補木補火｜點燃創意生機與破局光芒",
    targetElements: ["木", "火"],
    runeIds: ["berkano", "kenaz", "algiz"],
    recommendedLayout: "mirrored",
    tattooSpot: "內前臂、鎖骨下緣或後頸（細線對稱極具北歐美感）",
    blessingMantra: "木氣生發不息，聖火長明照路，護盾守正前行。",
  },
  {
    id: "wealth_abundance",
    title: "豐盛財流・金土聚寶",
    subtitle: "招財累積｜正財啟動＋複利收成＋家業根基",
    targetElements: ["火", "土"],
    runeIds: ["fehu", "jera", "othala"],
    recommendedLayout: "stave",
    tattooSpot: "手腕內側、虎口側緣或手機鎖屏護符",
    blessingMantra: "財流如火奔騰，歲月複利成倉，家業基石永固。",
  },
  {
    id: "protection_shield",
    title: "北歐光盾・平安避煞",
    subtitle: "貴人防禦｜麋鹿護盾＋戰神之矛＋圓滿喜悅",
    targetElements: ["木", "金"],
    runeIds: ["algiz", "tiwaz", "wunjo"],
    recommendedLayout: "stave",
    tattooSpot: "上臂外側、肩胛骨或脊椎中線",
    blessingMantra: "上承星光守護，正念如矛破障，心歸平靜喜悅。",
  },
  {
    id: "love_harmony",
    title: "心靈共振・正緣和鳴",
    subtitle: "感情人緣｜對等贈禮＋白樺滋養＋喜悅歸屬",
    targetElements: ["金", "木", "土"],
    runeIds: ["gebo", "berkano", "wunjo"],
    recommendedLayout: "mirrored",
    tattooSpot: "鎖骨、耳後或肋骨側邊（溫柔細線款）",
    blessingMantra: "付出與領受等重，溫柔滋養彼此，共築長久喜樂。",
  },
  {
    id: "career_breakthrough",
    title: "烈陽破曉・事業飛躍",
    subtitle: "事業晉升｜奧丁智慧＋順暢航道＋太陽勝利",
    targetElements: ["水", "金", "火"],
    runeIds: ["ansuz", "raidho", "sowilo"],
    recommendedLayout: "stacked",
    tattooSpot: "前臂中線或小腿後側（極簡長柱刺青首選）",
    blessingMantra: "智慧指引航向，節奏分毫不差，所行之處皆見勝利之光。",
  },
  {
    id: "healing_grounding",
    title: "清泉世界樹・身心療癒",
    subtitle: "補水補木｜流水淨化＋紫杉韌性＋野牛元氣",
    targetElements: ["水", "木", "土"],
    runeIds: ["laguz", "eihwaz", "uruz"],
    recommendedLayout: "stacked",
    tattooSpot: "腳踝內側、手腕或脊椎",
    blessingMantra: "如清泉洗去疲憊，如世界樹深扎大地，元氣日日充盈。",
  },
  {
    id: "ziwei_wealth_flow",
    title: "紫微財祿・豐盛流轉",
    subtitle: "東方化祿聚財 × 北歐財富雙符（補土補金）",
    targetElements: ["土", "金", "火"],
    runeIds: ["fehu", "othala", "jera"],
    recommendedLayout: "shield",
    tattooSpot: "手機鎖屏首選，或前臂內側、鎖骨下緣",
    blessingMantra: "化祿歸庫、勤耕豐收，讓每一份專業皆化為長流財富。",
  },
  {
    id: "taiji_calm_mind",
    title: "太極定心・去躁生慧",
    subtitle: "道家守靜歸元 × 北歐清泉守護（補水補木）",
    targetElements: ["水", "木"],
    runeIds: ["laguz", "ansuz", "algiz"],
    recommendedLayout: "mirrored",
    tattooSpot: "手腕內側、後頸或高解析靜心鎖屏",
    blessingMantra: "靜水深流、神清氣定，於紛擾之中仍見清晰方向。",
  },
  {
    id: "astral_harmony_bond",
    title: "星辰正緣・雙贏契合",
    subtitle: "西洋金星和諧 × 北歐盟約喜悅（補火補土）",
    targetElements: ["火", "土", "木"],
    runeIds: ["gebo", "wunjo", "berkano"],
    recommendedLayout: "mirrored",
    tattooSpot: "鎖骨下緣、手腕內側或雙人開運鎖屏",
    blessingMantra: "以誠相待、星辰同頻，迎來彼此滋養的良緣與合作。",
  },
  {
    id: "azure_dragon_rise",
    title: "青龍破局・事業升遷",
    subtitle: "東方青龍生發 × 戰神勝利突圍（補木補火）",
    targetElements: ["木", "火", "金"],
    runeIds: ["tiwaz", "sowilo", "ehwaz"],
    recommendedLayout: "stave",
    tattooSpot: "前臂中線、脊椎長柱或職場破局鎖屏",
    blessingMantra: "青龍乘勢、目標如箭，突破瓶頸、步步穩健高升。",
  },
];

export const ELEMENT_SYNERGY_TITLES: Record<string, string> = {
  "木+火": "木火通明・熾焰生機印",
  "火+木": "木火通明・熾焰生機印",
  "火+土": "火土生輝・聚財厚土印",
  "土+火": "火土生輝・聚財厚土印",
  "土+金": "土金相生・成器鑄鋒印",
  "金+土": "土金相生・成器鑄鋒印",
  "金+水": "金水相涵・澄明智流印",
  "水+金": "金水相涵・澄明智流印",
  "水+木": "水木清華・靈韻長青印",
  "木+水": "水木清華・靈韻長青印",
};
