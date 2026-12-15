import { evaluateBaziSihe } from "./baziSiheEngine";
import { auditQiongtongAndDitiansui } from "../data/baziQiongtongDitiansuiDB";
import { lookupSanmingRishi } from "../data/sanmingRishi120DB";
import { Solar } from "lunar-typescript";
import type {
  AnnualTransitProfile,
  BaziFacetItem,
  BaziResult,
  BirthInput,
  ClassicalCitation,
  DaYunItem,
  ElementName,
  FortuneKLinePoint,
  MonthlyTransitItem,
  PillarDetail,
  StartLuckInfo,
  TenGodClusterItem,
} from "../types";
import { SIXTY_JIAZI_DB } from "../data/baziSixtyJiazi";
import { lookupLifeStageCanon } from "../data/baziTwelveStagesDB";
import {
  auditPatternIntegrity,
  detectClassicalCombinations,
  NAYIN_30_CLASSICAL_DB,
  predictRelationshipWindows,
  resolveMonthCommander,
  SPOUSE_PALACE_12_DB,
  TEN_GOD_WEALTH_MODES,
} from "../data/baziClassicalDeepDB";
import {
  calculateBoneWeight,
  evaluateJiuYunResonance,
  evaluateMangPaiWork,
  evaluateTaiSui,
  FOUR_SYMBOLS_BY_GONG,
  getBeiDouBenMingStar,
  toTraditionalDaoistText,
} from "../data/daoistMetaphysicsDB";
import { computeTrueSolarTime } from "./trueSolarTime";
import { getDayMasterEditorial, getPatternEditorial } from "../data/editorialCommentaryDB";
import {
  composeDaYunReading,
  composeKLineHighlight,
  computePersonalYearNum,
  TEN_GOD_ANNUAL_DB,
} from "../data/annualNarrativeDB";
import { evaluateMonthlyTransit } from "./monthlyTransitEngine";

export const GAN_ELEMENT: Record<string, ElementName> = {
  甲: "木", 乙: "木",
  丙: "火", 丁: "火",
  戊: "土", 己: "土",
  庚: "金", 辛: "金",
  壬: "水", 癸: "水",
};

export const GAN_POLARITY: Record<string, "陽" | "陰"> = {
  甲: "陽", 乙: "陰",
  丙: "陽", 丁: "陰",
  戊: "陽", 己: "陰",
  庚: "陽", 辛: "陰",
  壬: "陽", 癸: "陰",
};

export const ZHI_ELEMENT: Record<string, ElementName> = {
  子: "水", 丑: "土", 寅: "木", 卯: "木",
  辰: "土", 巳: "火", 午: "火", 未: "土",
  申: "金", 酉: "金", 戌: "土", 亥: "水",
};

export const ELEMENT_PRODUCES: Record<ElementName, ElementName> = {
  木: "火", 火: "土", 土: "金", 金: "水", 水: "木",
};

export const ELEMENT_CONTROLS: Record<ElementName, ElementName> = {
  木: "土", 火: "金", 土: "水", 金: "木", 水: "火",
};

export const ELEMENT_PRODUCED_BY: Record<ElementName, ElementName> = {
  木: "水", 火: "木", 土: "火", 金: "土", 水: "金",
};

export const ELEMENT_CONTROLLED_BY: Record<ElementName, ElementName> = {
  木: "金", 火: "水", 土: "木", 金: "火", 水: "土",
};

const STEMS = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
const BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
const LIFE_STAGES_12 = ["長生", "沐浴", "冠帶", "臨官", "帝旺", "衰", "病", "死", "墓", "絕", "胎", "養"];
// 五陽順行、五陰逆行長生起點地支索引（子=0 .. 亥=11）
const LIFE_STAGE_START: Record<string, { startIdx: number; forward: boolean }> = {
  甲: { startIdx: 11, forward: true },  // 亥
  乙: { startIdx: 6, forward: false },  // 午
  丙: { startIdx: 2, forward: true },   // 寅
  丁: { startIdx: 9, forward: false },  // 酉
  戊: { startIdx: 2, forward: true },   // 寅
  己: { startIdx: 9, forward: false },  // 酉
  庚: { startIdx: 5, forward: true },   // 巳
  辛: { startIdx: 0, forward: false },  // 子
  壬: { startIdx: 8, forward: true },   // 申
  癸: { startIdx: 3, forward: false },  // 卯
};

function computeLifeStage(stem: string, branch: string): string {
  const cfg = LIFE_STAGE_START[stem];
  const bIdx = BRANCHES.indexOf(branch);
  if (!cfg || bIdx < 0) return "長生";
  const offset = cfg.forward
    ? (bIdx - cfg.startIdx + 12) % 12
    : (cfg.startIdx - bIdx + 12) % 12;
  return LIFE_STAGES_12[offset];
}

const CLASH_PAIRS_2 = ["子午", "丑未", "寅申", "卯酉", "辰戌", "巳亥"];
const COMBO_PAIRS_2 = ["子丑", "寅亥", "卯戌", "辰酉", "巳申", "午未"];

/**
 * Single Source of Truth for Monthly GanZhi Scoring (shared by BaZi 12-Month LiuYue & Personal Deep Profile!)
 * Guarantees ZERO scoring discrepancy across tabs for the exact same GanZhi month.
 */
export function scoreGanZhiMonth(
  gan: string,
  zhi: string,
  dayGan: string,
  dayZhi: string,
  xiYong: ElementName[],
  jiShen: ElementName[]
): {
  ganTenGod: string;
  ganElement: ElementName;
  zhiElement: ElementName;
  score: number;
  isClash: boolean;
  isCombo: boolean;
} {
  const ganElement = GAN_ELEMENT[gan] || "木";
  const zhiElement = ZHI_ELEMENT[zhi] || "木";
  const ganTenGod = getTenGod(dayGan, gan);
  const isClash = zhi !== dayZhi && CLASH_PAIRS_2.some((p) => p.includes(zhi) && p.includes(dayZhi));
  const isCombo = zhi !== dayZhi && COMBO_PAIRS_2.some((p) => p.includes(zhi) && p.includes(dayZhi));

  let raw = 68;
  if (xiYong.includes(ganElement)) raw += 8;
  else if (jiShen.includes(ganElement)) raw -= 7;

  if (xiYong.includes(zhiElement)) raw += 14;
  else if (jiShen.includes(zhiElement)) raw -= 12;

  if (isClash) raw -= 9;
  if (isCombo) raw += 6;

  const score = Math.min(95, Math.max(40, Math.round(raw)));
  return { ganTenGod, ganElement, zhiElement, score, isClash, isCombo };
}

// 五虎遁月法：由年干推正月（寅月）天干索引
const FIVE_TIGER_MONTH_START: Record<string, number> = {
  甲: 2, 己: 2, // 丙寅
  乙: 4, 庚: 4, // 戊寅
  丙: 6, 辛: 6, // 庚寅
  丁: 8, 壬: 8, // 壬寅
  戊: 0, 癸: 0, // 甲寅
};

const LUNAR_MONTH_NAMES = [
  "正月", "二月", "三月", "四月", "五月", "六月",
  "七月", "八月", "九月", "十月", "冬月", "臘月",
];
const SOLAR_MONTH_APPROX = [
  "立春・2月", "驚蟄・3月", "清明・4月", "立夏・5月", "芒種・6月", "小暑・7月",
  "立秋・8月", "白露・9月", "寒露・10月", "立冬・11月", "大雪・12月", "小寒・次年1月",
];

// Authentic《三命通會》神煞歌訣
const TIAN_YI: Record<string, string[]> = {
  甲: ["丑", "未"], 戊: ["丑", "未"], 庚: ["丑", "未"],
  乙: ["子", "申"], 己: ["子", "申"],
  丙: ["亥", "酉"], 丁: ["亥", "酉"],
  壬: ["卯", "巳"], 癸: ["卯", "巳"],
  辛: ["寅", "午"],
};

const WEN_CHANG: Record<string, string> = {
  甲: "巳", 乙: "午", 丙: "申", 丁: "酉", 戊: "申",
  己: "酉", 庚: "亥", 辛: "子", 壬: "寅", 癸: "卯",
};

// 十干祿位（甲祿在寅，乙祿在卯，丙戊祿在巳，丁己祿在午，庚祿在申，辛祿在酉，壬祿在亥，癸祿在子）
const LU_SHEN: Record<string, string> = {
  甲: "寅", 乙: "卯", 丙: "巳", 丁: "午", 戊: "巳",
  己: "午", 庚: "申", 辛: "酉", 壬: "亥", 癸: "子",
};

// 陽干真羊刃（《淵海子平》《三命通會》正宗：甲卯、丙戊午、庚酉、壬子）
const YANG_REN_TRUE: Record<string, string> = {
  甲: "卯", 丙: "午", 戊: "午", 庚: "酉", 壬: "子",
};

// 太極貴人（《三命通會》：悟性、玄學與深度洞察吉神）
const TAI_JI_GUIREN: Record<string, string[]> = {
  甲: ["子", "午"], 乙: ["子", "午"],
  丙: ["卯", "酉"], 丁: ["卯", "酉"],
  戊: ["辰", "戌", "丑", "未"], 己: ["辰", "戌", "丑", "未"],
  庚: ["寅", "亥"], 辛: ["寅", "亥"],
  壬: ["巳", "申"], 癸: ["巳", "申"],
};

// 國印貴人（掌權公信力、誠信穩重）
const GUO_YIN_GUIREN: Record<string, string> = {
  甲: "戌", 乙: "亥", 丙: "丑", 丁: "寅", 戊: "丑",
  己: "寅", 庚: "辰", 辛: "巳", 壬: "未", 癸: "申",
};

// 月德貴人（依月支查四柱天干，逢凶化吉護身吉星）
const YUE_DE_GUIREN: Record<string, string> = {
  寅: "丙", 午: "丙", 戌: "丙",
  申: "壬", 子: "壬", 辰: "壬",
  亥: "甲", 卯: "甲", 未: "甲",
  巳: "庚", 酉: "庚", 丑: "庚",
};

// 月德合（月德五合天干：丙辛、壬丁、甲己、庚乙）
const YUE_DE_HE: Record<string, string> = {
  寅: "辛", 午: "辛", 戌: "辛",
  申: "丁", 子: "丁", 辰: "丁",
  亥: "己", 卯: "己", 未: "己",
  巳: "乙", 酉: "乙", 丑: "乙",
};

// 紅鸞星（依年支查四柱地支，主感情喜慶人緣）
const HONG_LUAN: Record<string, string> = {
  子: "卯", 丑: "寅", 寅: "丑", 卯: "子", 辰: "亥", 巳: "戌",
  午: "酉", 未: "申", 申: "未", 酉: "午", 戌: "巳", 亥: "辰",
};

// 魁罡四日柱（庚辰、庚戌、壬辰、戊戌：剛毅決斷領袖格）
const KUI_GANG_DAYS = new Set(["庚辰", "庚戌", "壬辰", "戊戌"]);

// 天德貴人（《三命通會》依月支查四柱干支，最大逢凶化吉德星）
const TIAN_DE_GUIREN: Record<string, string> = {
  寅: "丁", 卯: "申", 辰: "壬", 巳: "辛", 午: "亥", 未: "甲",
  申: "癸", 酉: "寅", 戌: "丙", 亥: "乙", 子: "巳", 丑: "庚",
};

// 天德合（天德所合之干支：丁壬、申巳、壬丁、辛丙、亥寅、甲己、癸戊、寅亥、丙辛、乙庚、巳申、庚乙）
const TIAN_DE_HE: Record<string, string> = {
  寅: "壬", 卯: "巳", 辰: "丁", 巳: "丙", 午: "寅", 未: "己",
  申: "戊", 酉: "亥", 戌: "辛", 亥: "庚", 子: "申", 丑: "乙",
};

// 天喜星（紅鸞對宮：喜慶人緣、添丁置業之吉星）
const TIAN_XI: Record<string, string> = {
  子: "酉", 丑: "申", 寅: "未", 卯: "午", 辰: "巳", 巳: "辰",
  午: "卯", 未: "寅", 申: "丑", 酉: "子", 戌: "亥", 亥: "戌",
};

// 金輿（祿前二位：坐車乘輿、高階資源與伴侶厚助）
const JIN_YU: Record<string, string> = {
  甲: "辰", 乙: "巳", 丙: "未", 丁: "申", 戊: "未",
  己: "申", 庚: "戌", 辛: "亥", 壬: "丑", 癸: "寅",
};

// 紅豔煞（《三命通會》正宗依日干查地支：甲午乙申丙寅丁未戊己辰庚戌辛酉壬子癸申）
const HONG_YAN: Record<string, string> = {
  甲: "午", 乙: "申", 丙: "寅", 丁: "未", 戊: "辰",
  己: "辰", 庚: "戌", 辛: "酉", 壬: "子", 癸: "申",
};

// 天醫星（依月支查地支前一位：對養生醫療、心理療癒具敏銳直覺）
const TIAN_YI_DOCTOR: Record<string, string> = {
  寅: "丑", 卯: "寅", 辰: "卯", 巳: "辰", 午: "巳", 未: "午",
  申: "未", 酉: "申", 戌: "酉", 亥: "戌", 子: "亥", 丑: "子",
};

// 孤辰／寡宿（依年支三會方查：獨立精神世界、宜重深度默契）
const GU_CHEN: Record<string, string> = {
  亥: "寅", 子: "寅", 丑: "寅",
  寅: "巳", 卯: "巳", 辰: "巳",
  巳: "申", 午: "申", 未: "申",
  申: "亥", 酉: "亥", 戌: "亥",
};
const GUA_SU: Record<string, string> = {
  亥: "戌", 子: "戌", 丑: "戌",
  寅: "丑", 卯: "丑", 辰: "丑",
  巳: "辰", 午: "辰", 未: "辰",
  申: "未", 酉: "未", 戌: "未",
};

// 十惡大敗日 & 陰差陽錯日 & 十靈日 & 孤鸞煞 & 金神（《淵海子平》《三命通會》經典柱位神煞）
const SHI_E_DA_BAI = new Set(["甲辰", "乙巳", "丙申", "丁亥", "戊戌", "己丑", "庚辰", "辛巳", "壬申", "癸亥"]);
const YIN_CHA_YANG_CUO = new Set(["丙子", "丁丑", "戊寅", "辛卯", "壬辰", "癸巳", "丙午", "丁未", "戊申", "辛酉", "壬戌", "癸亥"]);
const SHI_LING_DAYS = new Set(["甲辰", "乙亥", "丙辰", "丁酉", "戊午", "庚戌", "庚寅", "辛亥", "壬寅", "癸未"]);
const GU_LUAN_DAYS = new Set(["乙巳", "丁巳", "辛亥", "戊申", "壬寅", "戊午", "壬子", "丙午"]);
const JIN_SHEN_PILLARS = new Set(["乙丑", "己巳", "癸酉"]);

// v7.1 新增 16 大古典神煞規則表（擴充至 56 星完整掃描）
const FEI_REN: Record<string, string> = {
  甲: "酉", 乙: "申", 丙: "子", 丁: "亥", 戊: "子",
  己: "亥", 庚: "卯", 辛: "寅", 壬: "午", 癸: "巳",
};
const XUE_REN: Record<string, string> = {
  寅: "丑", 卯: "未", 辰: "寅", 巳: "申", 午: "卯", 未: "酉",
  申: "辰", 酉: "戌", 戌: "巳", 亥: "亥", 子: "午", 丑: "子",
};
const SANG_MEN: Record<string, string> = {
  子: "寅", 丑: "卯", 寅: "辰", 卯: "巳", 辰: "午", 巳: "未",
  午: "申", 未: "酉", 申: "戌", 酉: "亥", 戌: "子", 亥: "丑",
};
const DIAO_KE: Record<string, string> = {
  子: "戌", 丑: "亥", 寅: "子", 卯: "丑", 辰: "寅", 巳: "卯",
  午: "辰", 未: "巳", 申: "午", 酉: "未", 戌: "申", 亥: "酉",
};
const PI_MA: Record<string, string> = {
  子: "酉", 丑: "戌", 寅: "亥", 卯: "子", 辰: "丑", 巳: "寅",
  午: "卯", 未: "辰", 申: "巳", 酉: "午", 戌: "未", 亥: "申",
};
const LIU_XIU_DAYS = new Set(["丙午", "丁未", "戊子", "戊午", "己丑", "己未"]);
const BA_ZHUAN_DAYS = new Set(["甲寅", "乙卯", "丁未", "戊戌", "己未", "庚申", "辛酉", "癸丑"]);
const JIU_CHOU_DAYS = new Set(["壬子", "壬午", "戊子", "戊午", "己酉", "己卯", "乙酉", "乙卯", "辛酉", "辛卯"]);
const RI_DE_DAYS = new Set(["甲寅", "丙辰", "戊辰", "庚辰", "壬戌"]);
const GONG_LU_PAIRS = new Set(["癸亥:癸丑", "癸丑:癸亥", "丁巳:丁未", "己未:己巳", "戊辰:戊午"]);
const SI_FEI_BY_SEASON: Record<string, string[]> = {
  春: ["庚申", "辛酉"],
  夏: ["壬子", "癸亥"],
  秋: ["甲寅", "乙卯"],
  冬: ["丙午", "丁巳"],
};
const TIAN_ZHUAN_BY_SEASON: Record<string, string> = {
  春: "乙卯", 夏: "丙午", 秋: "辛酉", 冬: "壬子",
};
const DI_ZHUAN_BY_SEASON: Record<string, string> = {
  春: "辛卯", 夏: "戊午", 秋: "癸酉", 冬: "丙子",
};

const ZHI_ORDER_12 = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
const YANG_STEMS_SET = new Set(["甲", "丙", "戊", "庚", "壬"]);

function getYuanChenZhi(yearZhi: string, isYangMaleOrYinFemale: boolean): string {
  const idx = ZHI_ORDER_12.indexOf(yearZhi);
  if (idx < 0) return "";
  return ZHI_ORDER_12[(idx + (isYangMaleOrYinFemale ? 7 : 5)) % 12];
}

function getGouJiaoZhi(yearZhi: string, isYangMaleOrYinFemale: boolean): { gou: string; jiao: string } {
  const idx = ZHI_ORDER_12.indexOf(yearZhi);
  if (idx < 0) return { gou: "", jiao: "" };
  const fwd = ZHI_ORDER_12[(idx + 3) % 12];
  const bwd = ZHI_ORDER_12[(idx + 9) % 12];
  return isYangMaleOrYinFemale ? { gou: fwd, jiao: bwd } : { gou: bwd, jiao: fwd };
}

function detectSanQi(stems: string[]): { type: string; pillar: string } | null {
  const seqs = [
    { pattern: "甲戊庚", type: "天上三奇（甲戊庚）" },
    { pattern: "乙丙丁", type: "地下三奇（乙丙丁）" },
    { pattern: "壬癸辛", type: "人中三奇（壬癸辛）" },
  ];
  const firstThree = stems.slice(0, 3).join("");
  const lastThree = stems.slice(1, 4).join("");
  for (const s of seqs) {
    if (firstThree === s.pattern) return { type: s.type, pillar: "月柱" };
    if (lastThree === s.pattern) return { type: s.type, pillar: "日柱" };
  }
  return null;
}

// 依落柱宮位多樣化解析文字，避免四柱重複千篇一律
const PILLAR_DIVERSIFIED_MEANINGS: Record<string, Partial<Record<string, string>>> = {
  祿神: {
    年柱: "年柱建祿（歲祿）：早年家境底氣穩實，長輩傳承具實質支撐力",
    月柱: "月柱建祿（建祿格）：青年期憑硬實力開拓事業，主業變現與專業立身極強",
    日柱: "日柱坐祿（專祿）：自帶衣祿底氣與務實定力，親密伴侶亦能共享穩定資源",
    時柱: "時柱歸祿（歸祿格）：中晚年福澤厚實、長尾資產與專業口碑越老越值錢",
  },
  文昌貴人: {
    年柱: "年柱文昌：早年書香啟蒙早、舉一反三能力強，利學業基礎與長輩提攜",
    月柱: "月柱文昌：職場企劃、專業簡報與跨部門溝通表達極具說服力",
    日柱: "日柱文昌：內在邏輯清晰且具個人審美風格，伴侶互動重思想契合",
    時柱: "時柱文昌：適合長期著述、教學傳承與建立知識型代表作，晚輩才氣佳",
  },
  驛馬: {
    年柱: "年柱驛馬：早年即具遠行視野或跨地成長背景，人生舞台不限於出生地",
    月柱: "月柱驛馬：事業版圖利跨城跨國拓展、市場開拓與動態轉型，動中求財",
    日柱: "日柱驛馬：內在行動力與好奇心強，適合彈性節奏與具探索感的伴侶生活",
    時柱: "時柱驛馬：中晚年仍保持開闊視野與海外／異地佈局動能，越走越寬",
  },
  咸池桃花: {
    年柱: "年柱桃花：天生自帶好人緣與親和氣場，從小即具審美直覺與群眾魅力",
    月柱: "月柱桃花：職場公關、品牌曝光與客戶號召力出眾，善把人氣轉成商機",
    日柱: "日柱桃花：情感細膩浪漫、注重儀式感與伴侶吸引力，貴在專一透明",
    時柱: "時柱桃花：外緣魅力持久，利創作表演、美學社群與跨齡人脈連結",
  },
  華蓋: {
    年柱: "年柱華蓋：自幼早熟善思，對哲學、歷史、藝術或精神文化具天然親近感",
    月柱: "月柱華蓋：職場偏愛高門檻專業與獨立深耕，適合顧問、研究與原創設計",
    日柱: "日柱華蓋：內心精神世界豐盈，重靈魂共鳴勝過熱鬧應酬，獨處即是充電",
    時柱: "時柱華蓋：中晚年智慧沉澱深厚，利著書立說、心靈探索與高階專業傳承",
  },
  將星: {
    年柱: "年柱將星：早年即展現群體主導氣場，具備承擔責任與凝聚眾人的底氣",
    月柱: "月柱將星：職場統帥與專案推動力極強，適合帶隊攻堅或掌管核心業務",
    日柱: "日柱將星：行事果斷有主見、抗壓韌性高，關鍵時刻能穩住大局與身邊人",
    時柱: "時柱將星：中晚年具團隊領航威望，善於培養接班與整合長線資源",
  },
  真羊刃: {
    年柱: "年柱羊刃：早年磨練養成硬核抗壓力，性格剛直不服輸，宜收放有度",
    月柱: "月柱羊刃：事業攻堅魄力極強，利高壓談判與破局改革，忌與主管硬碰硬",
    日柱: "日柱羊刃：意志堅定、行動乾脆，親密關係宜多留溫柔傾聽與緩衝空間",
    時柱: "時柱羊刃：中晚年執行決斷依舊俐落，重大投資與健康作息宜設風控紅線",
  },
  飛刃: {
    年柱: "年柱飛刃：早年環境節奏多變，鍛鍊出敏捷的危機嗅覺與臨場應變力",
    月柱: "月柱飛刃：職場變革期敢於果斷止損與破局，忌因一時意氣起口角摩擦",
    日柱: "日柱飛刃：內在反應快、直覺銳利，伴侶溝通切忌冷戰或言語過於鋒利",
    時柱: "時柱飛刃：後期專案與理財須留安全邊際，行車運動保持沉著節奏",
  },
  紅鸞星: {
    年柱: "年柱紅鸞：氣質溫潤討喜、長輩人緣佳，早年即展現優雅審美與親和力",
    月柱: "月柱紅鸞：職場人脈潤滑度高，利美學、公關與合作牽線，易獲良性互動",
    日柱: "日柱紅鸞：感情氛圍浪漫真摯，極重視伴侶間的情感呼應與生活美感",
    時柱: "時柱紅鸞：人際魅力長青，中晚年生活情調豐富、與晚輩相處融洽",
  },
  天喜星: {
    年柱: "年柱天喜：自帶開朗正向氣場，家庭與早年環境多得善意支持",
    月柱: "月柱天喜：職場合作氣氛融洽，專案推進常遇順水推舟的喜慶機緣",
    日柱: "日柱天喜：性情樂觀寬和，親密關係重歡樂共鳴與正向情緒價值",
    時柱: "時柱天喜：中晚年家運與人際和樂，易享天倫、置業與成果豐收之喜",
  },
  國印貴人: {
    年柱: "年柱國印：重視信用與制度規範，早年即能贏得長輩師長高度託付",
    月柱: "月柱國印：職場具公信力與管理印信，利晉升核決、法務合規與大型組織",
    日柱: "日柱國印：待人誠懇踏實、言出必行，在合作與伴侶關係中極具安全感",
    時柱: "時柱國印：中晚年專業聲譽穩固，適合擔任顧問、評審或主導長線事業",
  },
  金輿: {
    年柱: "年柱金輿：早年生活品質與家族資源承載力佳，見識眼界開闊",
    月柱: "月柱金輿：職場易接軌高質感品牌、優質客戶與體面平台資源",
    日柱: "日柱金輿：自身與伴侶皆重生活品位，感情與物質互為實質後盾",
    時柱: "時柱金輿：中晚年資源富足安穩，享高質感生活與長線資產護城河",
  },
  劫煞: {
    年柱: "年柱劫煞：早年歷練養成機敏反應，遇突發狀況比常人更快找到破口",
    月柱: "月柱劫煞：職場競爭中嗅覺靈敏、敢於搶佔先機，忌急躁冒進或輕信口頭承諾",
    日柱: "日柱劫煞：決策果斷俐落，重大財務與感情選擇前宜多留一步冷靜核對",
    時柱: "時柱劫煞：後期拓展新局時重視合約與風險隔離，化急為穩即能取勝",
  },
  亡神: {
    年柱: "年柱亡神：早年思慮細密早熟，對人情世故與局勢變化具敏銳洞察",
    月柱: "月柱亡神：職場策略佈局與底層分析能力強，宜保心態透明防過度內耗",
    日柱: "日柱亡神：城府深沉且善於自我保護，親密關係中適度坦誠反而更省力",
    時柱: "時柱亡神：中晚年謀定而後動，把深謀遠慮轉為長線佈局與風控智慧",
  },
  元辰: {
    年柱: "年柱元辰：早年即具不甘守舊的破框思維，適應環境變動的彈性極高",
    月柱: "月柱元辰：職場賽道易歷經重組升級，主動迭代技能與預算分帳即可化耗為進",
    日柱: "日柱元辰：內在想法跳躍多元，重大決定設下停損與冷靜期最能穩住成果",
    時柱: "時柱元辰：中晚年理財宜採分散穩健配置，避免一時興起過度分散資源",
  },
};

function diversifyShenShaMeaning(name: string, pillar: string, fallback: string): string {
  return PILLAR_DIVERSIFIED_MEANINGS[name]?.[pillar] || fallback;
}

// 福星貴人（《三命通會》正宗歌訣：甲丙寅子、乙癸丑卯、戊申己未丁亥庚午辛巳壬辰）
const FU_XING_GUIREN: Record<string, string[]> = {
  甲: ["寅", "子"], 丙: ["寅", "子"],
  乙: ["丑", "卯"], 癸: ["丑", "卯"],
  戊: ["申"], 己: ["未"], 丁: ["亥"],
  庚: ["午"], 辛: ["巳"], 壬: ["辰"],
};

// 天廚貴人（依年干／日干查地支：食祿豐足、品味與資源享受吉星）
const TIAN_CHU_GUIREN: Record<string, string> = {
  甲: "巳", 乙: "午", 丙: "巳", 丁: "午", 戊: "申",
  己: "酉", 庚: "亥", 辛: "子", 壬: "寅", 癸: "卯",
};

// 學堂（日主長生位：聰穎好學、專業底蘊深厚）
const XUE_TANG: Record<string, string> = {
  甲: "亥", 乙: "午", 丙: "寅", 丁: "酉", 戊: "寅",
  己: "酉", 庚: "巳", 辛: "子", 壬: "申", 癸: "卯",
};

// 詞館（日主臨官祿位：文才表達、演說寫作與專業權威）
const CI_GUAN: Record<string, string> = {
  甲: "寅", 乙: "卯", 丙: "巳", 丁: "午", 戊: "巳",
  己: "午", 庚: "申", 辛: "酉", 壬: "亥", 癸: "子",
};

// 德秀貴人（《三命通會》正宗：須四柱天干「德」與「秀」兼見方成真德秀）
const DE_XIU_RULES: Record<string, { de: string[]; xiu: string[] }> = {
  寅: { de: ["丙", "丁"], xiu: ["戊", "癸"] },
  午: { de: ["丙", "丁"], xiu: ["戊", "癸"] },
  戌: { de: ["丙", "丁"], xiu: ["戊", "癸"] },
  申: { de: ["壬", "癸", "戊", "己"], xiu: ["丙", "辛", "甲", "己"] },
  子: { de: ["壬", "癸", "戊", "己"], xiu: ["丙", "辛", "甲", "己"] },
  辰: { de: ["壬", "癸", "戊", "己"], xiu: ["丙", "辛", "甲", "己"] },
  巳: { de: ["庚", "辛"], xiu: ["乙", "庚"] },
  酉: { de: ["庚", "辛"], xiu: ["乙", "庚"] },
  丑: { de: ["庚", "辛"], xiu: ["乙", "庚"] },
  亥: { de: ["甲", "乙"], xiu: ["丁", "壬"] },
  卯: { de: ["甲", "乙"], xiu: ["丁", "壬"] },
  未: { de: ["甲", "乙"], xiu: ["丁", "壬"] },
};

// 流霞（依日干查地支：行程與身心防勞累急躁）
const LIU_XIA: Record<string, string> = {
  甲: "酉", 乙: "戌", 丙: "未", 丁: "申", 戊: "巳",
  己: "午", 庚: "辰", 辛: "卯", 壬: "亥", 癸: "寅",
};

// 天羅地網（辰巳為地網、戌亥為天羅，須兩字並見或見沖引動方顯）
function checkTianShe(monthZhi: string, dayGanZhi: string): boolean {
  if ("寅卯辰".includes(monthZhi) && dayGanZhi === "戊寅") return true;
  if ("巳午未".includes(monthZhi) && dayGanZhi === "甲午") return true;
  if ("申酉戌".includes(monthZhi) && dayGanZhi === "戊申") return true;
  if ("亥子丑".includes(monthZhi) && dayGanZhi === "甲子") return true;
  return false;
}

function getJiangXing(branch: string): string {
  if (["寅", "午", "戌"].includes(branch)) return "午";
  if (["申", "子", "辰"].includes(branch)) return "子";
  if (["巳", "酉", "丑"].includes(branch)) return "酉";
  return "卯";
}

function getJieSha(branch: string): string {
  if (["寅", "午", "戌"].includes(branch)) return "亥";
  if (["申", "子", "辰"].includes(branch)) return "巳";
  if (["巳", "酉", "丑"].includes(branch)) return "寅";
  return "申";
}

function getWangShen(branch: string): string {
  if (["寅", "午", "戌"].includes(branch)) return "巳";
  if (["申", "子", "辰"].includes(branch)) return "亥";
  if (["巳", "酉", "丑"].includes(branch)) return "申";
  return "寅";
}

// 災煞（白虎煞：將星對沖之支——寅午戌子、申子辰午、巳酉丑卯、亥卯未酉）
function getZaiSha(branch: string): string {
  if (["寅", "午", "戌"].includes(branch)) return "子";
  if (["申", "子", "辰"].includes(branch)) return "午";
  if (["巳", "酉", "丑"].includes(branch)) return "卯";
  return "酉";
}

// Authentic Verbatim《滴天髓·天干》十天干總論原文
const DI_TIAN_SUI_STEM: Record<string, string> = {
  甲: "「甲木參天，脫胎要火。春不容金，秋不容土。火熾乘龍，水宕騎虎。地潤天和，植立千古。」",
  乙: "「乙木雖柔，刲羊解牛。懷丁抱丙，跨鳳乘猴。虛濕之地，騎馬亦憂。藤蘿繫甲，可春可秋。」",
  丙: "「丙火猛烈，欺霜侮雪。能煅庚金，逢辛反怯。土眾成慈，水猖顯節。虎馬犬鄉，甲來成滅。」",
  丁: "「丁火柔中，內性昭融。抱乙而孝，合壬而忠。旺而不烈，衰而不窮，如有嫡母，可秋可冬。」",
  戊: "「戊土固重，既中且正。靜翕動闢，萬物司命。水潤物生，火燥物病，若在艮坤，怕沖宜靜。」",
  己: "「己土卑濕，中正蓄藏。不愁木盛，不畏水狂。火少火晦，金多金光。若要物旺，宜助宜幫。」",
  庚: "「庚金帶煞，剛健為最。得水而清，得火而銳。土潤則生，土乾則脆。能贏甲兄，輸於乙妹。」",
  辛: "「辛金軟弱，溫潤而清。畏土之疊，樂水之盈。能扶社稷，能救生靈。熱則喜母，寒則喜丁。」",
  壬: "「壬水通河，能洩金氣，剛中之德，周流不滯。通根透癸，沖天奔地。化則有情，從則相濟。」",
  癸: "「癸水至弱，達於天津。得龍而運，功化斯神。不愁火土，不論庚辛，合戊見火，化象斯真。」",
};

// Authentic《窮通寶典》（欄江網）十天干 × 四季專屬調候用神庫
type SeasonKey = "春" | "夏" | "秋" | "冬";
const QIONG_TONG_MATRIX: Record<string, Record<SeasonKey, { yong: string; text: string }>> = {
  甲: {
    春: { yong: "丙火、癸水（早春寒重先丙後癸）", text: "春月甲木生發初旺，初春尚寒須丙火照暖解凍，仲春木盛宜庚金修枝成器、丁火引通。" },
    夏: { yong: "癸水、丁火（先癸潤根，次丁洩秀）", text: "夏月甲木根燥葉枯，急須癸水滋潤救枯，忌見烈火重重焚木，有水潤澤方成棟樑。" },
    秋: { yong: "庚金、丁火、丙火（劈甲引丁）", text: "秋月甲木氣凋金旺，丁火制庚兼成「木火通明」之象，水少則佐以壬癸護根。" },
    冬: { yong: "丙火、丁火、戊土（調候暖局為急）", text: "冬月甲木寒冰凍根，非丙火照暖不足以發榮，得戊土制水培根則貴氣自顯。" },
  },
  乙: {
    春: { yong: "丙火、癸水（向陽花木易逢春）", text: "春月乙木柔嫩舒展，首喜丙火暄照、癸水滋濡，忌庚辛金過重傷枝。" },
    夏: { yong: "癸水、丙火（先癸潤木，次見丙耀）", text: "夏月乙木燥烈乾枯，專取癸水甘露潤澤為急，見辛金發水源更佳。" },
    秋: { yong: "丙火、癸水（去金寒、護柔木）", text: "秋月金神司令，乙木柔弱畏克，最喜丙火制金暖局，若燥則以癸水濟之。" },
    冬: { yong: "丙火、戊土（寒谷回春專仗丙陽）", text: "冬月乙木凋零寒凍，專用丙火解寒，切忌水泛漂木，見戊土堤防方安。" },
  },
  丙: {
    春: { yong: "壬水、庚金（木旺防塞，取壬既濟）", text: "春月丙火得木生扶漸炎，最喜壬水照映成「江暉相映」之象，佐庚金發水源。" },
    夏: { yong: "壬水、庚金（炎暑專取壬水降燥）", text: "夏月丙火當令熾烈，急用壬水既濟、庚金生水，無水則火炎土燥難成大貴。" },
    秋: { yong: "壬水、甲木（陽氣轉衰，兼顧疏土扶陽）", text: "秋月丙火太陽西斜、氣勢漸收，見水旺則需甲木化煞生身，土重則宜甲疏通。" },
    冬: { yong: "甲木、戊土、壬水（寒冬須甲生扶、戊制狂水）", text: "冬月水旺克火，丙火勢孤，首取甲木生身化水，水過旺則以戊土築堤止水。" },
  },
  丁: {
    春: { yong: "甲木、庚金（劈甲引丁，長明不息）", text: "春月丁火喜甲木為嫡母生焰，更須庚金劈甲以引丁火，忌濕木塞火。" },
    夏: { yong: "壬水、癸水、庚金（潤局防烈）", text: "夏月丁火氣炎，宜見壬癸水調候制炎，佐甲木護根不致滅焰。" },
    秋: { yong: "甲木、庚金、丙火（金旺須甲扶、丙助暖）", text: "秋月丁火退氣，最愛甲木生扶、庚金劈甲，深秋寒露後得丙火相助更顯貴。" },
    冬: { yong: "甲木、庚金（嚴冬燈燭專仗甲木為薪）", text: "冬月水寒極冷，丁火如暗夜燈燭，非甲木生扶與庚金劈木不足以明耀四方。" },
  },
  戊: {
    春: { yong: "丙火、甲木、癸水（春土虛寒，先丙後癸）", text: "春月木旺克土，戊土受制且尚帶餘寒，必先取丙火化木生土，次以癸水潤澤。" },
    夏: { yong: "壬水、癸水、甲木（燥土須水潤、甲疏通）", text: "夏月火炎土燥，專取壬癸水潤土成良田，並用甲木疏鬆頑土方能育物。" },
    秋: { yong: "丙火、癸水、甲木（洩氣漸寒，丙暖癸潤）", text: "秋月金旺洩土氣，戊土漸虛轉涼，喜丙火生助暖局，佐癸水潤金滋土。" },
    冬: { yong: "丙火、甲木（寒土冰封，非丙不暖）", text: "冬月水冷土凍，專取丙火照暖解凍為第一要義，土實而有甲木疏之則貴。" },
  },
  己: {
    春: { yong: "丙火、癸水、甲木（春泥尚濕，先丙暄照）", text: "春月己土卑濕受木克，首重丙火照暖生土，次見癸水調和、甲木正官合身。" },
    夏: { yong: "癸水、丙火（焦土急須癸雨滋潤）", text: "夏月己土乾裂，急須癸水甘霖潤澤田園，水火既濟始生萬物。" },
    秋: { yong: "丙火、癸水（金旺洩身，丙暖為先）", text: "秋月金氣肅殺洩耗己土，宜丙火印星暖身護局，若燥則輔以癸水。" },
    冬: { yong: "丙火、戊土（冰泥寒凍，專仗丙陽）", text: "冬月己土成寒冰濕泥，非丙火照耀不能生發，水旺則須戊土幫身止水。" },
  },
  庚: {
    春: { yong: "丁火、甲木、戊土（弱金須土生、丁火煉）", text: "春月木旺金絕，庚金休囚，宜戊己土生扶、丁火鍛煉，忌水木過重耗身。" },
    夏: { yong: "壬水、戊土、癸水（烈火鎔金，急取壬水護金）", text: "夏月火旺克金，庚金受炙，專取壬水制火降溫、潤土生金，方成大器。" },
    秋: { yong: "丁火、甲木、壬水（剛金須丁火鍛煉、甲木引火）", text: "秋月庚金當令剛健，無火煉則為頑鐵，必得丁火鍛煉、甲木引丁方顯鋒芒。" },
    冬: { yong: "丙火、丁火、戊土（水冷金寒，非火不溫）", text: "冬月水旺洩金且氣寒，專取丙丁火暖局去寒，佐戊土止水培金。" },
  },
  辛: {
    春: { yong: "壬水、己土（珠玉喜壬淘洗、己土養）", text: "春月辛金休囚，初春餘寒佐以丙火，核心喜壬水淘洗珠玉、己土溫養不埋。" },
    夏: { yong: "壬水、己土、癸水（防烈火銷熔）", text: "夏月火炎克金，辛金珠玉最怕猛火熔毀，必得壬癸水濟火潤局，見己土護身。" },
    秋: { yong: "壬水、甲木（金水相涵，清貴非凡）", text: "秋月辛金當令清潤，最喜壬水淘洗成「金白水清」之貴格，忌厚土重重埋金。" },
    冬: { yong: "丙火、壬水（寒金得丙暖、壬淘洗）", text: "冬月水冷金寒，辛金凍凝無光，首取丙火照暖溫潤，佐壬水流通方顯清貴。" },
  },
  壬: {
    春: { yong: "戊土、庚金、丙火（水洩於木，宜庚發源、戊築堤）", text: "春月木旺洩水，壬水漸衰，喜庚金發水源、戊土制水有度，若寒則佐丙火。" },
    夏: { yong: "壬水、癸水、庚辛金（炎夏防涸，專取金水助源）", text: "夏月火土燥烈，壬水易涸，專取庚辛金發水源、比劫助流，忌燥土埋水。" },
    秋: { yong: "戊土、丁火、甲木（金白水清，須戊止流）", text: "秋月金旺生水，壬水汪洋，最喜戊土築堤定局、丁火財星合壬顯貴。" },
    冬: { yong: "丙火、戊土（寒江冰封，急須丙照戊堤）", text: "冬月壬水汪洋寒冷，專取丙火照暖解凍、戊土堤防不致泛濫，水火既濟為上。" },
  },
  癸: {
    春: { yong: "辛金、丙火（弱水須金發源、丙陽照暖）", text: "春月木盛洩癸，雨露漸乾，喜辛金發源生水、丙火照暖成春雨潤物之象。" },
    夏: { yong: "辛金、庚金、壬水（焦夏專取金生水）", text: "夏月火炎土燥，癸水至弱易蒸發，急須庚辛金生扶發源，無金則財多身弱。" },
    秋: { yong: "辛金、丙火、丁火（金旺水清，佐火暖局）", text: "秋月金白水清，癸水得生有源，仲秋以後漸寒宜見丙丁火暖局生輝。" },
    冬: { yong: "丙火、辛金（冬水冰結，非丙陽不能解凍）", text: "冬月癸水凝結成冰，首重丙火太陽解凍，火旺土實方能化冰為潤澤生機。" },
  },
};

function getYiMa(branch: string): string {
  if ("申子辰".includes(branch)) return "寅";
  if ("寅午戌".includes(branch)) return "申";
  if ("巳酉丑".includes(branch)) return "亥";
  return "巳";
}

function getTaoHua(branch: string): string {
  if ("申子辰".includes(branch)) return "酉";
  if ("寅午戌".includes(branch)) return "卯";
  if ("巳酉丑".includes(branch)) return "午";
  return "子";
}

function getHuaGai(branch: string): string {
  if ("申子辰".includes(branch)) return "辰";
  if ("寅午戌".includes(branch)) return "戌";
  if ("巳酉丑".includes(branch)) return "丑";
  return "未";
}

export function getTenGod(dayGan: string, targetGan: string): string {
  const de = GAN_ELEMENT[dayGan];
  const te = GAN_ELEMENT[targetGan];
  const samePol = GAN_POLARITY[dayGan] === GAN_POLARITY[targetGan];
  if (de === te) return samePol ? "比肩" : "劫財";
  if (ELEMENT_PRODUCES[de] === te) return samePol ? "食神" : "傷官";
  if (ELEMENT_CONTROLS[de] === te) return samePol ? "偏財" : "正財";
  if (ELEMENT_CONTROLLED_BY[de] === te) return samePol ? "七殺" : "正官";
  return samePol ? "偏印" : "正印";
}

function getSeasonKey(monthBranch: string): SeasonKey {
  if ("寅卯辰".includes(monthBranch)) return "春";
  if ("巳午未".includes(monthBranch)) return "夏";
  if ("申酉戌".includes(monthBranch)) return "秋";
  return "冬";
}

function getSeasonalTiaoHou(
  dayGan: string,
  monthBranch: string,
  xiYong: ElementName[],
  jiShen: ElementName[],
  strengthLabel: string,
  strengthScore: number
): { text: string; excerpt: string; yong: string } {
  const season = getSeasonKey(monthBranch);
  const entry = QIONG_TONG_MATRIX[dayGan]?.[season];
  if (entry) {
    // Reconcile《窮通寶典》seasonal TiaoHou with《子平》扶抑喜用神 so they NEVER contradict each other!
    const stemMatches = entry.yong.match(/[甲乙丙丁戊己庚辛壬癸]/g) || [];
    const alignedStems = stemMatches.filter((st) => xiYong.includes(GAN_ELEMENT[st]));
    const conflictStems = stemMatches.filter((st) => jiShen.includes(GAN_ELEMENT[st]));

    let reconcileNote = "";
    if (alignedStems.length > 0 && conflictStems.length > 0) {
      reconcileNote = `【扶抑×調候合參校準】本局日主${strengthLabel}（${strengthScore}分），應優先取與喜用神同向之【${alignedStems.join("、")}】為核心藥引；古典調候所列【${conflictStems.join("、")}】屬本局忌神方向，僅作環境微調參考、切忌過度加重耗身。`;
    } else if (alignedStems.length > 0) {
      reconcileNote = `【扶抑×調候高度共振】古典調候【${alignedStems.join("、")}】與你的核心喜用神（${xiYong.join("、")}）完全同向，雙重加持力道最強！`;
    } else if (conflictStems.length > 0) {
      reconcileNote = `【扶抑優先校準】本局日主${strengthLabel}（${strengthScore}分），須先以扶抑喜用神【${xiYong.join("、")}】穩住全局根基，再適量借季節溫潤調候，不可盲從單一調候而傷身。`;
    }

    return {
      yong: alignedStems.length > 0 ? `${alignedStems.join("、")}（調候×扶抑雙合）` : entry.yong,
      text: `${entry.text} ${reconcileNote}`,
      excerpt: `《窮通寶典·論${season}月${dayGan}日》：${dayGan}生${monthBranch}月，古法調候論【${entry.yong}】，合參本局衰旺當以【${xiYong.join("、")}】為總綱。`,
    };
  }
  return {
    yong: xiYong.join("、"),
    text: `依月令寒暖燥濕平衡調候，並以核心喜用神【${xiYong.join("、")}】為總綱。`,
    excerpt: "《窮通寶典》：先觀寒暖燥濕，合參抑扶格局。",
  };
}

/**
 * Authentic《子平真詮·論用神》透干取格法則：
 * 1. 月令本氣為比肩 → 建祿格；陽干月令羊刃 → 月刃格
 * 2. 否則檢查月令藏干（本氣優先，其次中氣、餘氣）是否透出於年、月、時天干；
 *    若有透出，即取透出之十神為正格（特別是辰戌丑未雜氣月）
 * 3. 若皆未透干，取月令本氣主事成格
 */
function determinePattern(
  dayGan: string,
  monthZhi: string,
  monthHiddenStems: { gan: string; element: ElementName; tenGod: string }[],
  visibleStems: string[]
): { name: string; desc: string; basis: string } {
  const mainHidden = monthHiddenStems[0];
  const mainTenGod = mainHidden?.tenGod || "比肩";

  if (LU_SHEN[dayGan] === monthZhi) {
    return {
      name: "建祿格",
      desc: "月令得祿，日主根氣深厚，依《子平真詮》「建祿用財官」法則，喜財官透出或食傷洩秀成局。",
      basis: `月支【${monthZhi}】為${dayGan}日主之建祿位`,
    };
  }
  if (YANG_REN_TRUE[dayGan] === monthZhi) {
    return {
      name: "月刃格（陽刃格）",
      desc: "陽干月令逢真羊刃，剛健氣盛，喜七殺制刃（羊刃駕殺）或食傷洩秀，忌比劫再重爭財。",
      basis: `陽干【${dayGan}】生於【${monthZhi}】月逢正宗羊刃`,
    };
  }

  // Check透干 (protruding hidden stems in Year, Month, Hour heavenly stems)
  let chosen = mainHidden;
  let chosenReason = `月支【${monthZhi}】本氣藏干【${mainHidden?.gan || ""}】（${mainTenGod}）主事`;
  for (let i = 0; i < monthHiddenStems.length; i++) {
    const hs = monthHiddenStems[i];
    if (visibleStems.includes(hs.gan) && hs.tenGod !== "比肩" && hs.tenGod !== "劫財") {
      chosen = hs;
      chosenReason =
        i === 0
          ? `月支【${monthZhi}】本氣【${hs.gan}】透干，清純成格`
          : `月支【${monthZhi}】${i === 1 ? "中氣" : "餘氣"}【${hs.gan}】透出天干，依《子平真詮》透干取格`;
      break;
    }
  }

  const tg = chosen?.tenGod || mainTenGod;
  const map: Record<string, string> = {
    正官: "正官格 — 守序重信、具公信力與組織力，喜財生官、印護官，忌傷官無制直克。",
    七殺: "七殺格 — 魄力果決、能扛高壓破局，喜食神制殺或印星化殺，成權威開創之象。",
    正印: "正印格 — 溫潤重學、思考沉穩有底蘊，喜官殺生印，忌重財直接壞印。",
    偏印: "偏印格（梟神） — 洞察敏銳走獨特路徑，喜財星制梟或食神配印，忌無制奪食。",
    正財: "正財格 — 務實積累、重結構與複利，喜食傷生財、官星護財，忌比劫無制奪財。",
    偏財: "偏財格 — 格局寬廣善捕捉趨勢與商機，喜身強任財、官星衛財，忌比劫爭奪。",
    食神: "食神格 — 才華輸出溫厚穩定，喜財星引通食神生財，忌偏印（梟神）奪食。",
    傷官: "傷官格 — 銳氣創新敢破框架，喜配印制傷（傷官配印）或生財化秀。",
    比肩: "月劫建祿傾向 — 日主比助有力，宜見官殺規範或食傷生財以開展格局。",
    劫財: "月劫格 — 競爭意識強、行動果斷，宜官殺制劫或食傷洩秀，忌財弱逢劫。",
  };

  return {
    name: `${tg}格`,
    desc: map[tg] || "雜氣成格 — 視月令透干取用，靈活變通。",
    basis: chosenReason,
  };
}

// Detect Full Stem & Earthly Branch Interactions (天干五合 / 三會方局 / 三合局 / 六合 / 六沖 / 三刑自刑 / 六害)
// Returns both human-readable interaction notes and elemental resonance bonuses for accurate Day Master scoring
function detectStemAndBranchInteractions(pillars: PillarDetail[]): {
  notes: string[];
  elementBoosts: Partial<Record<ElementName, number>>;
} {
  const stems = pillars.map((p) => p.gan);
  const branches = pillars.map((p) => p.zhi);
  const bSet = new Set(branches);
  const notes: string[] = [];
  const elementBoosts: Partial<Record<ElementName, number>> = {};

  const addBoost = (el: ElementName, val: number) => {
    elementBoosts[el] = (elementBoosts[el] || 0) + val;
  };

  // 1. 天干五合（相鄰柱優先，全盤亦檢出）
  const stemCombos: [string, string, string, ElementName][] = [
    ["甲", "己", "甲己中正合土", "土"],
    ["乙", "庚", "乙庚仁義合金", "金"],
    ["丙", "辛", "丙辛威制合水", "水"],
    ["丁", "壬", "丁壬淫匿合木", "木"],
    ["戊", "癸", "戊癸無情合火", "火"],
  ];
  for (let i = 0; i < stems.length; i++) {
    for (let j = i + 1; j < stems.length; j++) {
      for (const [x, y, lbl, el] of stemCombos) {
        if ((stems[i] === x && stems[j] === y) || (stems[i] === y && stems[j] === x)) {
          notes.push(`${pillars[i].label[0]}${pillars[j].label[0]}干${lbl}`);
          if (j === i + 1) addBoost(el, 0.5);
        }
      }
    }
  }

  // 1.5 天干爭合與妒合檢測（必須與日主緊貼：月干與時干同合日主！）
  // 二陽合一陰＝爭合（陽氣競逐）、二陰合一陽＝妒合（情感或資源牽扯）
  const dmStem = stems[2];
  const mStem = stems[1];
  const hStem = stems[3];
  if (mStem && hStem && mStem === hStem) {
    const isBound = stemCombos.some(
      ([x, y]) => (dmStem === x && mStem === y) || (dmStem === y && mStem === x)
    );
    if (isBound) {
      const flankIsYang = GAN_POLARITY[mStem] === "陽";
      notes.push(
        flankIsYang
          ? `月時雙${mStem}「爭合」日主${dmStem}（二陽爭合一陰・競爭互動與情感張力強）`
          : `月時雙${mStem}「妒合」日主${dmStem}（二陰妒合一陽・主多線選擇與界線課題）`
      );
    }
  }

  // 2. 地支三會方局（氣勢最強）
  const sanHui: [string[], string, ElementName][] = [
    [["寅", "卯", "辰"], "寅卯辰三會東方木局", "木"],
    [["巳", "午", "未"], "巳午未三會南方火局", "火"],
    [["申", "酉", "戌"], "申酉戌三會西方金局", "金"],
    [["亥", "子", "丑"], "亥子丑三會北方水局", "水"],
  ];
  for (const [triple, label, el] of sanHui) {
    if (triple.every((b) => bSet.has(b))) {
      notes.push(label);
      addBoost(el, 1.8);
    }
  }

  // 3. 地支三合局
  const sanHe: [string[], string, ElementName][] = [
    [["申", "子", "辰"], "申子辰三合水局", "水"],
    [["寅", "午", "戌"], "寅午戌三合火局", "火"],
    [["亥", "卯", "未"], "亥卯未三合木局", "木"],
    [["巳", "酉", "丑"], "巳酉丑三合金局", "金"],
  ];
  for (const [triple, label, el] of sanHe) {
    if (triple.every((b) => bSet.has(b))) {
      notes.push(label);
      addBoost(el, 1.2);
    }
  }

  // 4. 地支三刑（無恩之刑、恃勢之刑）
  if (["寅", "巳", "申"].every((b) => bSet.has(b))) notes.push("寅巳申三刑（無恩之刑・慎防合約與急變）");
  if (["丑", "戌", "未"].every((b) => bSet.has(b))) notes.push("丑戌未三刑（恃勢之刑・土旺忌執拗）");

  const sixCombos: [string, string, string][] = [
    ["子", "丑", "子丑六合土"], ["寅", "亥", "寅亥六合木"], ["卯", "戌", "卯戌六合火"],
    ["辰", "酉", "辰酉六合金"], ["巳", "申", "巳申六合水"], ["午", "未", "午未六合土"],
  ];
  const sixClashes: [string, string, string][] = [
    ["子", "午", "子午相沖"], ["丑", "未", "丑未相沖"], ["寅", "申", "寅申相沖"],
    ["卯", "酉", "卯酉相沖"], ["辰", "戌", "辰戌相沖"], ["巳", "亥", "巳亥相沖"],
  ];
  const sixHarms: [string, string, string][] = [
    ["子", "未", "子未相害"], ["丑", "午", "丑午相害"], ["寅", "巳", "寅巳刑害"],
    ["卯", "辰", "卯辰相害"], ["申", "亥", "申亥相害"], ["酉", "戌", "酉戌相害"],
  ];
  const sixBreaks: [string, string, string][] = [
    ["子", "酉", "子酉相破"], ["卯", "午", "卯午相破"], ["辰", "丑", "辰丑相破"],
    ["未", "戌", "未戌相破"], ["寅", "亥", "寅亥合中帶破"], ["巳", "申", "巳申合中帶破"],
  ];
  const selfPunish = new Set(["辰", "午", "酉", "亥"]);

  for (let i = 0; i < pillars.length; i++) {
    for (let j = i + 1; j < pillars.length; j++) {
      const a = pillars[i].zhi;
      const b = pillars[j].zhi;
      if (a === b) {
        if (selfPunish.has(a)) {
          notes.push(`${pillars[i].label[0]}${pillars[j].label[0]}見${a}${b}自刑`);
        }
        continue;
      }
      if ((a === "子" && b === "卯") || (a === "卯" && b === "子")) {
        notes.push(`${pillars[i].label[0]}${pillars[j].label[0]}逢子卯無禮之刑`);
      }
      for (const [x, y, lbl] of sixCombos) {
        if ((a === x && b === y) || (a === y && b === x)) {
          notes.push(`${pillars[i].label[0]}${pillars[j].label[0]}見${lbl}`);
        }
      }
      for (const [x, y, lbl] of sixClashes) {
        if ((a === x && b === y) || (a === y && b === x)) {
          notes.push(`${pillars[i].label[0]}${pillars[j].label[0]}逢${lbl}`);
        }
      }
      for (const [x, y, lbl] of sixHarms) {
        if ((a === x && b === y) || (a === y && b === x)) {
          notes.push(`${pillars[i].label[0]}${pillars[j].label[0]}見${lbl}`);
        }
      }
      for (const [x, y, lbl] of sixBreaks) {
        if ((a === x && b === y) || (a === y && b === x)) {
          if (!lbl.includes("合中帶破")) {
            notes.push(`${pillars[i].label[0]}${pillars[j].label[0]}見${lbl}`);
          }
        }
      }
    }
  }
  return { notes: Array.from(new Set(notes)).slice(0, 6), elementBoosts };
}

function normalizePctTo100<K extends string>(
  weightsMap: Record<K, number>,
  keys: readonly K[]
): Record<K, number> {
  const total = keys.reduce((s, k) => s + Math.max(0, weightsMap[k] || 0), 0);
  const out = {} as Record<K, number>;
  if (total <= 0) {
    keys.forEach((k) => {
      out[k] = 0;
    });
    return out;
  }
  const exact = keys.map((k) => {
    const w = Math.max(0, weightsMap[k] || 0);
    const raw = (w / total) * 100;
    const floored = Math.floor(raw);
    return { k, raw, floored, rem: raw - floored, positive: w > 0 };
  });
  const remainder = 100 - exact.reduce((s, e) => s + e.floored, 0);
  const sortedByRem = [...exact]
    .filter((e) => e.positive)
    .sort((a, b) => b.rem - a.rem || b.raw - a.raw);
  for (let i = 0; i < remainder && i < sortedByRem.length; i++) {
    sortedByRem[i].floored += 1;
  }
  for (const e of exact) {
    out[e.k] = e.floored;
  }
  return out;
}

function yearGanZhi(year: number): string {
  const offset = ((year - 4) % 60 + 60) % 60;
  return STEMS[offset % 10] + BRANCHES[offset % 12];
}

export function calculateBazi(input: BirthInput): BaziResult {
  const trueSolar = computeTrueSolarTime(
    input.date,
    input.time,
    input.longitude ?? 120.0,
    input.timezoneOffset ?? 8
  );
  const { year, month, day, hour, minute } = trueSolar.solarDate;

  const solar = Solar.fromYmdHms(year, month, day, hour, minute, 0);
  const lunar = solar.getLunar();
  const ec = lunar.getEightChar();

  const yearGan = ec.getYearGan();
  const yearZhi = ec.getYearZhi();
  const monthGan = ec.getMonthGan();
  const monthZhi = ec.getMonthZhi();
  const dayGan = ec.getDayGan();
  const dayZhi = ec.getDayZhi();
  const timeGan = ec.getTimeGan();
  const timeZhi = ec.getTimeZhi();

  const buildPillar = (
    label: PillarDetail["label"],
    gan: string,
    zhi: string,
    hideGans: string[],
    naYin: string,
    lifeStage: string,
    kongWang: string
  ): PillarDetail => {
    const pctMap =
      hideGans.length === 1
        ? [100]
        : hideGans.length === 2
        ? [70, 30]
        : [60, 28, 12];
    const layerNames: ("本氣" | "中氣" | "餘氣")[] = ["本氣", "中氣", "餘氣"];
    return {
      label,
      gan,
      zhi,
      ganZhi: gan + zhi,
      ganElement: GAN_ELEMENT[gan],
      zhiElement: ZHI_ELEMENT[zhi],
      tenGod: label === "日柱" ? "日主" : getTenGod(dayGan, gan),
      hiddenStems: hideGans.map((hg, hIdx) => ({
        gan: hg,
        element: GAN_ELEMENT[hg],
        tenGod: getTenGod(dayGan, hg),
        weightPct: pctMap[hIdx] ?? 12,
        layer: layerNames[hIdx] ?? "餘氣",
      })),
      naYin: SIXTY_JIAZI_DB[gan + zhi]?.naYin || toTraditionalDaoistText(naYin),
      lifeStage: toTraditionalDaoistText(lifeStage) || computeLifeStage(dayGan, zhi),
      selfLifeStage: computeLifeStage(gan, zhi),
      kongWang,
      pillarShenSha: [],
    };
  };

  const pillars: PillarDetail[] = [
    buildPillar("年柱", yearGan, yearZhi, ec.getYearHideGan(), ec.getYearNaYin(), ec.getYearDiShi(), ec.getYearXunKong()),
    buildPillar("月柱", monthGan, monthZhi, ec.getMonthHideGan(), ec.getMonthNaYin(), ec.getMonthDiShi(), ec.getMonthXunKong()),
    buildPillar("日柱", dayGan, dayZhi, ec.getDayHideGan(), ec.getDayNaYin(), ec.getDayDiShi(), ec.getDayXunKong()),
    buildPillar("時柱", timeGan, timeZhi, ec.getTimeHideGan(), ec.getTimeNaYin(), ec.getTimeDiShi(), ec.getTimeXunKong()),
  ];

  // When birth time is unknown, compute WuXing, strength, interactions & Ten-Gods strictly from the 3 known pillars (年月日六字)
  // so the placeholder 12:00 午火 Hour Pillar never distorts Five-Element weights or Day Master strength!
  const isUnknownTime = Boolean(input.unknownTime);
  const activePillars = isUnknownTime ? pillars.slice(0, 3) : pillars;

  // Five-element weighted distribution incorporating REAL Hidden Stem ratios (本氣/中氣/餘氣)
  // Month branch carries seasonal command weight 2.8x; Day branch 1.5x; Year/Hour 1.1x; symmetrical 1.0x per stem
  const weights: Record<ElementName, number> = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };
  const counts: Record<ElementName, number> = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };
  const hiddenSplits: Record<number, number[]> = {
    1: [1.0],
    2: [0.7, 0.3],
    3: [0.6, 0.28, 0.12],
  };

  activePillars.forEach((p, idx) => {
    const ganW = 1.0;
    const zhiW = idx === 1 ? 2.8 : idx === 2 ? 1.5 : 1.1;
    weights[p.ganElement] += ganW;
    counts[p.ganElement] += 1;
    counts[p.zhiElement] += 1;

    const splits = hiddenSplits[p.hiddenStems.length] || [1.0];
    if (p.hiddenStems.length > 0) {
      p.hiddenStems.forEach((hs, hIdx) => {
        weights[hs.element] += zhiW * (splits[hIdx] ?? 0.1);
      });
    } else {
      weights[p.zhiElement] += zhiW;
    }
  });

  // Apply authentic 三會 / 三合 / 天干五合 elemental transformation boosts before normalizing weights
  const { notes: interactions, elementBoosts } = detectStemAndBranchInteractions(activePillars);
  for (const [el, boost] of Object.entries(elementBoosts)) {
    if (boost) weights[el as ElementName] += boost;
  }

  // Authentic《淵海子平》人元司令分野 (exact days after previous Jie determines active monthly commander!)
  const prevJieExact = lunar.getPrevJie(true);
  const pjs = prevJieExact?.getSolar();
  const daysAfterJie = pjs
    ? Math.max(
        1,
        Math.floor(
          (new Date(year, month - 1, day, hour, minute).getTime() -
            new Date(pjs.getYear(), pjs.getMonth() - 1, pjs.getDay(), pjs.getHour(), pjs.getMinute()).getTime()) /
            86400000
        ) + 1
      )
    : 15;
  const monthCommander = resolveMonthCommander(
    monthZhi,
    toTraditionalDaoistText(prevJieExact?.getName() || "節令"),
    daysAfterJie,
    (tg) => getTenGod(dayGan, tg)
  );
  // Subtle commander-in-charge elemental resonance bonus (+0.45) for true research-grade WangShuai precision
  weights[monthCommander.commanderElement] += 0.45;

  const totalW = Object.values(weights).reduce((a, b) => a + b, 0) || 1;
  const elementKeys: ElementName[] = ["木", "火", "土", "金", "水"];
  const normalizedElementPcts = normalizePctTo100(weights, elementKeys);
  const elements = elementKeys.reduce((acc, el) => {
    acc[el] = {
      count: counts[el],
      weight: Math.round(weights[el] * 10) / 10,
      pct: normalizedElementPcts[el],
    };
    return acc;
  }, {} as Record<ElementName, { count: number; weight: number; pct: number }>);

  // Day Master strength (得令 / 得地 / 得勢) — Classic ZiPing 七字評日主 (exclude Day Master's own 1.0 stem weight from support vs environment!)
  const dmEl = GAN_ELEMENT[dayGan];
  const resourceEl = ELEMENT_PRODUCED_BY[dmEl];
  const outputEl = ELEMENT_PRODUCES[dmEl];
  const wealthEl = ELEMENT_CONTROLS[dmEl];
  const powerEl = ELEMENT_CONTROLLED_BY[dmEl];

  const monthMainEl = pillars[1].hiddenStems[0]?.element || ZHI_ELEMENT[monthZhi];
  const deLing = monthMainEl === dmEl || monthMainEl === resourceEl;

  let deDiCount = 0;
  for (const p of activePillars) {
    if (p.zhiElement === dmEl || p.zhiElement === resourceEl || p.hiddenStems.some((h) => h.element === dmEl)) {
      deDiCount += 1;
    }
  }
  let deShiCount = 0;
  const otherStemsForDeShi = isUnknownTime ? [pillars[0], pillars[1]] : [pillars[0], pillars[1], pillars[3]];
  for (const p of otherStemsForDeShi) {
    if (p.ganElement === dmEl || p.ganElement === resourceEl) deShiCount += 1;
  }

  const dmSelfWeight = 1.0;
  const envTotalW = Math.max(0.1, totalW - dmSelfWeight);
  const envSupportWeight = Math.max(0, weights[dmEl] - dmSelfWeight) + weights[resourceEl];
  const strengthScore = Math.min(96, Math.max(4, Math.round((envSupportWeight / envTotalW) * 100)));

  // True Follow-Weak requires zero roots, out of season, no stem helpers, and extreme weakness
  const isTrueFollow = strengthScore < 16 && deDiCount === 0 && !deLing && deShiCount === 0;

  let strengthLabel: BaziResult["dayMaster"]["strengthLabel"] = "中和";
  if (strengthScore >= 70) strengthLabel = "身極旺";
  else if (strengthScore >= 56) strengthLabel = "身旺";
  else if (strengthScore >= 50) strengthLabel = "中和偏旺";
  else if (strengthScore >= 44) strengthLabel = "中和";
  else if (strengthScore >= 36) strengthLabel = "中和偏弱";
  else if (isTrueFollow) strengthLabel = "從格傾向";
  else strengthLabel = "身弱";

  const isStrong = strengthScore >= 50;

  // Seasonal TiaoHou urgency score for ranking XiYong candidates (respecting FuYi polarity!)
  const seasonUrgencyBonus = (el: ElementName): number => {
    if ("亥子丑".includes(monthZhi)) return el === "火" ? 3.5 : el === "木" ? 1.2 : el === "水" ? -1.5 : 0;
    if ("巳午未".includes(monthZhi)) return el === "水" ? 3.5 : el === "金" ? 1.2 : el === "火" ? -1.5 : 0;
    if ("寅卯辰".includes(monthZhi)) return el === "火" ? 1.0 : el === "金" ? 0.6 : 0;
    if ("申酉戌".includes(monthZhi)) return el === "火" ? 1.0 : el === "水" ? 0.6 : 0;
    return 0;
  };

  // True Follow-Weak (從格) follows the dominant non-support elements instead of fighting them!
  let xiYong: ElementName[];
  let jiShen: ElementName[];
  if (isTrueFollow) {
    const dominantNonSupport = ([outputEl, wealthEl, powerEl] as ElementName[]).sort(
      (a, b) => weights[b] - weights[a]
    );
    xiYong = dominantNonSupport.slice(0, 2);
    jiShen = [resourceEl, dmEl];
  } else if (isStrong) {
    // Prioritize seasonal climate urgent & scarcer elements among [output, wealth, power] for true balance
    const baseOrder: ElementName[] = [outputEl, wealthEl, powerEl];
    xiYong = [...baseOrder].sort((a, b) => {
      const scoreA = seasonUrgencyBonus(a) - (weights[a] / totalW) * 4;
      const scoreB = seasonUrgencyBonus(b) - (weights[b] / totalW) * 4;
      if (Math.abs(scoreB - scoreA) > 0.15) return scoreB - scoreA;
      return baseOrder.indexOf(a) - baseOrder.indexOf(b);
    });
    jiShen = [dmEl, resourceEl];
  } else {
    const baseWeak: ElementName[] = [resourceEl, dmEl];
    xiYong = [...baseWeak].sort((a, b) => {
      const scoreA = seasonUrgencyBonus(a) + (a === resourceEl ? 0.35 : 0) - (weights[a] / totalW) * 2;
      const scoreB = seasonUrgencyBonus(b) + (b === resourceEl ? 0.35 : 0) - (weights[b] / totalW) * 2;
      if (Math.abs(scoreB - scoreA) > 0.15) return scoreB - scoreA;
      return baseWeak.indexOf(a) - baseWeak.indexOf(b);
    });
    jiShen = [powerEl, wealthEl, outputEl];
  }

  // Authentic《子平真詮》透干取格 +《三命通會》六十甲子日柱精批 + 扶抑×調候無衝突合參
  const pattern = determinePattern(
    dayGan,
    monthZhi,
    pillars[1].hiddenStems,
    isUnknownTime ? [yearGan, monthGan] : [yearGan, monthGan, timeGan]
  );
  const tiaoHou = getSeasonalTiaoHou(dayGan, monthZhi, xiYong, jiShen, strengthLabel, strengthScore);
  const jiaziInfo = SIXTY_JIAZI_DB[pillars[2].ganZhi];

  // Authentic 56-Star ZiPing & Daoist ShenSha scan (COMPLETE per-pillar assignment before global summary!)
  const shenSha: BaziResult["shenSha"] = [];
  const pushSS = (name: string, pillar: string, fallbackMeaning: string) => {
    shenSha.push({ name, pillar, meaning: diversifyShenShaMeaning(name, pillar, fallbackMeaning) });
  };
  const allBranches = pillars.map((p) => ({ label: p.label, zhi: p.zhi }));
  const tianYiTargets = Array.from(new Set([...(TIAN_YI[dayGan] || []), ...(TIAN_YI[yearGan] || [])]));
  const taiJiTargets = Array.from(new Set([...(TAI_JI_GUIREN[dayGan] || []), ...(TAI_JI_GUIREN[yearGan] || [])]));
  const fuXingTargets = Array.from(new Set([...(FU_XING_GUIREN[dayGan] || []), ...(FU_XING_GUIREN[yearGan] || [])]));
  const yueDeTarget = YUE_DE_GUIREN[monthZhi];
  const yueDeHeTarget = YUE_DE_HE[monthZhi];
  const tianDeTarget = TIAN_DE_GUIREN[monthZhi];
  const tianDeHeTarget = TIAN_DE_HE[monthZhi];
  const deXiuRule = DE_XIU_RULES[monthZhi];
  const allStemsOnly = pillars.map((p) => p.gan);
  const hasTrueDeXiu =
    Boolean(deXiuRule) &&
    allStemsOnly.some((st) => deXiuRule.de.includes(st)) &&
    allStemsOnly.some((st) => deXiuRule.xiu.includes(st));
  const dayKongWang = pillars[2].kongWang || "";
  const birthSeason = getSeasonKey(monthZhi);
  const yearGanIsYangForSS = YANG_STEMS_SET.has(yearGan);
  const isYangMaleOrYinFemale =
    (yearGanIsYangForSS && input.gender === "male") || (!yearGanIsYangForSS && input.gender === "female");
  const yuanChenTarget = getYuanChenZhi(yearZhi, isYangMaleOrYinFemale);
  const gouJiaoTarget = getGouJiaoZhi(yearZhi, isYangMaleOrYinFemale);
  const sanQiHit = detectSanQi(allStemsOnly);

  if (sanQiHit) {
    pushSS(
      "三奇貴人",
      sanQiHit.pillar,
      `四柱順布${sanQiHit.type}：襟懷卓越、跨界悟性高，面對複雜變局能提出高維破局思路`
    );
  }
  if (RI_DE_DAYS.has(pillars[2].ganZhi)) {
    pushSS("日德", "日柱", "《三命通會》日德五日：心地厚道、處事有原則，自帶溫潤貴氣與逢凶化吉護持");
  }
  if (GONG_LU_PAIRS.has(`${pillars[2].ganZhi}:${pillars[3].ganZhi}`)) {
    pushSS("拱祿", "時柱", "日時夾拱暗藏日主祿位：後勁資源深厚，中晚年常在關鍵節點迎來厚積薄發之機");
  }
  if (LIU_XIU_DAYS.has(pillars[2].ganZhi)) {
    pushSS("六秀日", "日柱", "《淵海子平》六秀日：聰慧清逸、談吐與審美兼具，利創作、策劃、顧問與個人品牌");
  }
  if (BA_ZHUAN_DAYS.has(pillars[2].ganZhi)) {
    pushSS("八專日", "日柱", "干支同氣專旺：目標專注力與執行主見極強，親密關係宜柔中帶剛、多傾聽換位");
  }
  if (JIU_CHOU_DAYS.has(pillars[2].ganZhi)) {
    pushSS("九醜日", "日柱", "個人氣場鮮明易受矚目，非關容貌而重口碑界線：保持情感與公開表達透明即化為聲望");
  }
  if (SI_FEI_BY_SEASON[birthSeason]?.includes(pillars[2].ganZhi)) {
    pushSS("四廢日", "日柱", `${birthSeason}季逢四廢日：早年逆風鍛鍊務實韌性，善借平台與良師團隊合力最易大器晚成`);
  }
  if (TIAN_ZHUAN_BY_SEASON[birthSeason] === pillars[2].ganZhi) {
    pushSS("天轉日", "日柱", `${birthSeason}季天轉當令：爆發力與開拓速度極快，大事配上檢查清單與減速緩衝即可穩贏`);
  }
  if (DI_ZHUAN_BY_SEASON[birthSeason] === pillars[2].ganZhi) {
    pushSS("地轉日", "日柱", `${birthSeason}季地轉專旺：面對環境轉折適應力強，穩住核心基本盤再分段推進最利轉運`);
  }
  if (KUI_GANG_DAYS.has(pillars[2].ganZhi)) {
    pushSS("魁罡貴人", "日柱", "剛毅果斷、掌權領袖氣場極強，最喜純粹有制、忌刑沖混雜");
  }
  if (SHI_LING_DAYS.has(pillars[2].ganZhi)) {
    pushSS("十靈日", "日柱", "聰慧敏銳、悟性超群，具高度審美直覺與專業研究天賦");
  }
  if (checkTianShe(monthZhi, pillars[2].ganZhi)) {
    pushSS("天赦日", "日柱", "道統至吉解厄之日，遇重大關卡常能化險為夷、得貴人解圍");
  }
  if (SHI_E_DA_BAI.has(pillars[2].ganZhi)) {
    pushSS("十惡大敗", "日柱", "花錢大手筆或初期財務節奏起伏大，透過強制自動化儲蓄與資產配置即可化解");
  }
  if (YIN_CHA_YANG_CUO.has(pillars[2].ganZhi)) {
    pushSS("陰差陽錯", "日柱", "親密關係與家庭觀念較有主見，溝通宜直白透明、晚婚或獨立空間更和睦");
  }
  if (GU_LUAN_DAYS.has(pillars[2].ganZhi)) {
    pushSS("孤鸞煞", "日柱", "自我主體性與精神獨立意識強，事業易獨當一面，親密關係重對等溝通");
  }
  if (JIN_SHEN_PILLARS.has(pillars[2].ganZhi)) {
    pushSS("金神", "日柱", "《三命通會》剛健成器格，性情果敢，行火土暖運最易厚積薄發");
  }
  if (JIN_SHEN_PILLARS.has(pillars[3].ganZhi)) {
    pushSS("金神", "時柱", "時柱金神歸宿，中晚年爆發力與抗壓擔當強，逢火暖局富貴自顯");
  }
  for (const p of pillars) {
    if (tianDeTarget && (p.gan === tianDeTarget || p.zhi === tianDeTarget)) {
      pushSS("天德貴人", p.label, `${p.label}逢天德至善護佑：一生逢凶化吉、關鍵時刻常得天時與清望貴人相助`);
    }
    if (tianDeHeTarget && (p.gan === tianDeHeTarget || p.zhi === tianDeHeTarget)) {
      pushSS("天德合", p.label, `${p.label}逢天德相合：遇阻常得意外轉圜與善緣牽線，與天德並見福力倍增`);
    }
    if (yueDeTarget && p.gan === yueDeTarget) {
      pushSS("月德貴人", p.label, `${p.label}見月德福德吉神：天然護身光環，遇險易化險為夷、得正向口碑加持`);
    }
    if (yueDeHeTarget && p.gan === yueDeHeTarget) {
      pushSS("月德合", p.label, `${p.label}見月德相合：人際潤滑力與危機緩解能力出色，合作易成共識`);
    }
    if (p.label !== "日柱" && dayKongWang.includes(p.zhi)) {
      pushSS("空亡", p.label, `${p.label}落入日柱旬空（${dayKongWang}）：凶煞逢空反解厄，吉星逢空宜待流年填實發力`);
    }
  }
  if (hasTrueDeXiu && deXiuRule) {
    const deXiuPillar =
      pillars.find((p) => deXiuRule.xiu.includes(p.gan) && p.label === "月柱") ||
      pillars.find((p) => deXiuRule.xiu.includes(p.gan)) ||
      pillars[1];
    pushSS(
      "德秀貴人",
      deXiuPillar.label,
      "四柱天干「德」與「秀」兼見成真德秀：氣質清雅厚道、涵養深沉，能化戾氣為貴氣與長期口碑"
    );
  }
  for (const b of allBranches) {
    if (tianYiTargets.includes(b.zhi)) {
      const tianYiPosNote =
        b.label === "年柱"
          ? "年柱天乙：早年家蔭長輩提攜、遇事常得前輩指路（最尊吉神）"
          : b.label === "月柱"
          ? "月柱天乙：職場伯樂與同儕貴人強助，事業轉型最易遇良師"
          : b.label === "日柱"
          ? "日柱天乙：貼身護佑與伴侶貴人極旺，一生逢凶化吉氣場最強"
          : "時柱天乙：中晚年福澤安康，得晚輩部屬敬重與長線收成助力";
      pushSS("天乙貴人", b.label, tianYiPosNote);
    }
    if (LU_SHEN[dayGan] === b.zhi) {
      pushSS("祿神", b.label, "衣祿自足、根氣深厚，主憑自身專業立身致富");
    }
    if (fuXingTargets.includes(b.zhi)) {
      pushSS("福星貴人", b.label, `${b.label}逢福星：衣食福澤綿長，心態平和易逢順遂機緣`);
    }
    if (TIAN_CHU_GUIREN[dayGan] === b.zhi || TIAN_CHU_GUIREN[yearGan] === b.zhi) {
      pushSS("天廚貴人", b.label, `${b.label}逢天廚：食祿豐盈、懂生活美學與資源享樂，利餐飲款待與品味事業`);
    }
    if (JIN_YU[dayGan] === b.zhi) {
      pushSS("金輿", b.label, "坐擁資源乘輿之象，主體面生活、優質人脈與伴侶實質助力");
    }
    if (WEN_CHANG[dayGan] === b.zhi || WEN_CHANG[yearGan] === b.zhi) {
      pushSS("文昌貴人", b.label, "思維敏銳、利於學習研究與內容表達輸出");
    }
    if (XUE_TANG[dayGan] === b.zhi) {
      pushSS("學堂", b.label, `${b.label}見學堂：登科博學、專業進修與系統化知識累積能力極佳`);
    }
    if (CI_GUAN[dayGan] === b.zhi) {
      pushSS("詞館", b.label, `${b.label}見詞館：文采斐然、演說寫作與專業簡報極具說服力`);
    }
    if (GUO_YIN_GUIREN[dayGan] === b.zhi || GUO_YIN_GUIREN[yearGan] === b.zhi) {
      pushSS("國印貴人", b.label, "誠信可靠、具組織掌權印信與長遠公信力");
    }
    if (taiJiTargets.includes(b.zhi)) {
      pushSS("太極貴人", b.label, `${b.label}逢太極：悟性深厚、擅長洞察底層規律、道學與哲思研究`);
    }
    if (
      (b.label !== "年柱" && getJiangXing(yearZhi) === b.zhi) ||
      (b.label !== "日柱" && getJiangXing(dayZhi) === b.zhi)
    ) {
      pushSS("將星", b.label, "具統帥管理氣魄與組織執行力，適合帶隊承擔核心專案");
    }
    if (TIAN_YI_DOCTOR[monthZhi] === b.zhi) {
      pushSS("天醫星", b.label, `${b.label}見天醫：對身心養生、醫療健康或心理療癒具天然靈覺與助人緣`);
    }
    if (YANG_REN_TRUE[dayGan] === b.zhi) {
      pushSS("真羊刃", b.label, "陽干剛烈魄力極強，宜制化為權，防急躁冒進");
    }
    if (FEI_REN[dayGan] === b.zhi) {
      pushSS("飛刃", b.label, "陽刃對沖鋒芒暗藏：危機嗅覺銳利，有制化權、無制宜防急躁摩擦");
    }
    if (XUE_REN[monthZhi] === b.zhi) {
      pushSS("血刃", b.label, `${b.label}逢血刃：精細專注力高，高強度工作或出行務必重睡眠與安全防護`);
    }
    if (b.label !== "年柱" && yuanChenTarget === b.zhi) {
      pushSS("元辰", b.label, "又名大耗星：具破框變革意識，做好預算分帳與冷靜期即可化消耗為升級");
    }
    if (b.label !== "年柱" && (gouJiaoTarget.gou === b.zhi || gouJiaoTarget.jiao === b.zhi)) {
      const gjType = gouJiaoTarget.gou === b.zhi ? "勾煞" : "絞煞";
      pushSS(
        "勾絞煞",
        b.label,
        `${b.label}見${gjType}：對條款與利害關係警覺度高，合作財務一律白紙黑字、權責分明即無礙`
      );
    }
    if (b.label !== "年柱" && SANG_MEN[yearZhi] === b.zhi) {
      pushSS("喪門", b.label, `${b.label}逢喪門：重未雨綢繆與家人健康守護，落實定期健檢與充足日照作息`);
    }
    if (b.label !== "年柱" && DIAO_KE[yearZhi] === b.zhi) {
      pushSS("弔客", b.label, `${b.label}逢弔客：同理心細膩，遠行與高壓期保持清晰情緒界線並預留行程備案`);
    }
    if (b.label !== "年柱" && PI_MA[yearZhi] === b.zhi) {
      pushSS("披麻", b.label, `${b.label}逢披麻：重家族責任與情義，把掛心轉化為定期陪伴與實際健康管理`);
    }
    if (HONG_LUAN[yearZhi] === b.zhi) {
      pushSS("紅鸞星", b.label, "主情感喜慶、審美魅力與良緣互動升溫");
    }
    if (TIAN_XI[yearZhi] === b.zhi) {
      pushSS("天喜星", b.label, "喜悅人緣、合作和諧與家族慶典添福吉兆");
    }
    if (HONG_YAN[dayGan] === b.zhi) {
      pushSS("紅豔煞", b.label, `${b.label}見紅豔：自帶藝術感性與獨特個人魅力，宜專注審美表達並守好情感界線`);
    }
    if (getYiMa(yearZhi) === b.zhi || getYiMa(dayZhi) === b.zhi) {
      pushSS("驛馬", b.label, "主變動遠行、跨境發展或頻繁轉場求財");
    }
    if (getTaoHua(yearZhi) === b.zhi || getTaoHua(dayZhi) === b.zhi) {
      pushSS("咸池桃花", b.label, "人緣魅力與公眾影響力強，利於社交傳播");
    }
    if (
      (b.label !== "年柱" && getHuaGai(yearZhi) === b.zhi) ||
      (b.label !== "日柱" && getHuaGai(dayZhi) === b.zhi)
    ) {
      pushSS("華蓋", b.label, "獨立思考、重精神世界與藝術道學領悟力");
    }
    if (GU_CHEN[yearZhi] === b.zhi) {
      pushSS("孤辰", b.label, `${b.label}見孤辰：精神獨立性強、喜靜思獨處，適合深度研究與獨立決策`);
    }
    if (GUA_SU[yearZhi] === b.zhi) {
      pushSS("寡宿", b.label, `${b.label}見寡宿：重內在靈魂契合而非流於表面社交，貴在適度向親近者敞開心扉`);
    }
    if (getJieSha(yearZhi) === b.zhi || getJieSha(dayZhi) === b.zhi) {
      pushSS("劫煞", b.label, "遇突發變故反應敏捷；喜用時化作破局機敏，忌神時宜防衝動決策");
    }
    if (getZaiSha(yearZhi) === b.zhi || getZaiSha(dayZhi) === b.zhi) {
      pushSS("災煞", b.label, `${b.label}見災煞：將星對沖之煞；得吉星護持化為果敢膽識，逢忌神須重行車與合約風控`);
    }
    if (getWangShen(yearZhi) === b.zhi || getWangShen(dayZhi) === b.zhi) {
      pushSS("亡神", b.label, "城府謀略深沉善於籌劃，宜保心念澄明、切忌過度算計內耗");
    }
    if (LIU_XIA[dayGan] === b.zhi) {
      pushSS("流霞", b.label, `${b.label}逢流霞：行程緊湊或高壓時期宜留意交通與作息安全，保持沉著節奏`);
    }
  }
  // 天羅地網（戌亥並見為天門天羅、辰巳並見為地戶地網：道佛靈性悟性 × 關鍵風控提醒）
  const branchListOnly = allBranches.map((x) => x.zhi);
  if (branchListOnly.includes("戌") && branchListOnly.includes("亥")) {
    const targetPillar = allBranches.find((x) => x.zhi === "戌" || x.zhi === "亥")?.label || "日柱";
    pushSS("天羅地網", targetPillar, "戌亥天門並見：具深厚哲思與道佛靈性悟性，重大決策宜守規防範約束阻力");
  }
  if (branchListOnly.includes("辰") && branchListOnly.includes("巳")) {
    const targetPillar = allBranches.find((x) => x.zhi === "辰" || x.zhi === "巳")?.label || "日柱";
    pushSS("天羅地網", targetPillar, "辰巳地戶並見：直覺敏銳善察微知著，合約與合作宜留安全緩衝空間");
  }
  // 童子星（正統口訣：春秋寅子貴、冬夏卯未辰；金木馬卯合、水火雞犬多；土命逢辰巳）
  const yearNaYinEl = (SIXTY_JIAZI_DB[pillars[0].ganZhi]?.naYin || pillars[0].naYin).slice(-1);
  const tongZiTargets = new Set<string>(
    birthSeason === "春" || birthSeason === "秋" ? ["寅", "子"] : ["卯", "未", "辰"]
  );
  if (yearNaYinEl === "金" || yearNaYinEl === "木") {
    tongZiTargets.add("午");
    tongZiTargets.add("卯");
  } else if (yearNaYinEl === "水" || yearNaYinEl === "火") {
    tongZiTargets.add("酉");
    tongZiTargets.add("戌");
  } else if (yearNaYinEl === "土") {
    tongZiTargets.add("辰");
    tongZiTargets.add("巳");
  }
  if (tongZiTargets.has(dayZhi) || tongZiTargets.has(timeZhi)) {
    const tzPillar = tongZiTargets.has(timeZhi) ? "時柱" : "日柱";
    pushSS(
      "童子星",
      tzPillar,
      "道家稱「仙緣印記」：心思純淨敏銳、審美與靈性天賦高，對親密關係重精神純粹度"
    );
  }
  const allUniqueShenSha = Array.from(
    new Map(shenSha.map((s) => [`${s.name}:${s.pillar}`, s])).values()
  );

  // Attach COMPLETE per-pillar ShenSha BEFORE any global summary cap so NO pillar (especially 日柱/時柱) is ever truncated!
  for (const p of pillars) {
    p.pillarShenSha = allUniqueShenSha
      .filter((s) => s.pillar === p.label)
      .map((s) => s.name)
      .slice(0, 12);
  }
  const uniqueShenSha = allUniqueShenSha;

  // Five Ten-God Cluster Weighted Distribution (比劫・食傷・財星・官殺・印星)
  const tgWeights: Record<TenGodClusterItem["key"], { w: number; count: number }> = {
    biJie: { w: 0, count: 0 },
    shiShang: { w: 0, count: 0 },
    caiXing: { w: 0, count: 0 },
    guanSha: { w: 0, count: 0 },
    yinXing: { w: 0, count: 0 },
  };
  const mapTenGodCluster = (tg: string): TenGodClusterItem["key"] | null => {
    if (tg === "比肩" || tg === "劫財") return "biJie";
    if (tg === "食神" || tg === "傷官") return "shiShang";
    if (tg === "正財" || tg === "偏財") return "caiXing";
    if (tg === "正官" || tg === "七殺") return "guanSha";
    if (tg === "正印" || tg === "偏印") return "yinXing";
    return null;
  };
  activePillars.forEach((p, idx) => {
    if (idx !== 2) {
      const ck = mapTenGodCluster(p.tenGod);
      if (ck) {
        tgWeights[ck].w += 1.0;
        tgWeights[ck].count += 1;
      }
    }
    const zhiW = idx === 1 ? 2.8 : idx === 2 ? 1.5 : 1.1;
    p.hiddenStems.forEach((hs) => {
      const ck = mapTenGodCluster(hs.tenGod);
      if (ck) {
        tgWeights[ck].w += zhiW * ((hs.weightPct ?? 30) / 100);
        if (hs.layer === "本氣") tgWeights[ck].count += 1;
      }
    });
  });
  const tgWeightMap = {
    biJie: tgWeights.biJie.w,
    shiShang: tgWeights.shiShang.w,
    caiXing: tgWeights.caiXing.w,
    guanSha: tgWeights.guanSha.w,
    yinXing: tgWeights.yinXing.w,
  };
  const normalizedTgPcts = normalizePctTo100(tgWeightMap, [
    "biJie",
    "shiShang",
    "caiXing",
    "guanSha",
    "yinXing",
  ] as const);
  const tgMeta: {
    key: TenGodClusterItem["key"];
    label: string;
    shortName: string;
    members: string[];
    highTrait: string;
    midTrait: string;
    lowTrait: string;
    careerCue: string;
  }[] = [
    {
      key: "biJie",
      label: "比劫（比肩・劫財）",
      shortName: "比劫",
      members: ["比肩", "劫財"],
      highTrait: "主體意識與自主意志鮮明，抗壓同儕競爭力強，做事習慣掌握主動權。",
      midTrait: "獨立與協作拿捏得宜，既能單兵推進也懂得團隊互助。",
      lowTrait: "身段柔軟不愛硬碰硬，較容易顧慮他人立場，宜建立清晰個人界線。",
      careerCue: "合夥平權、社群運營、獨立品牌與競技型賽道",
    },
    {
      key: "shiShang",
      label: "食傷（食神・傷官）",
      shortName: "食傷",
      members: ["食神", "傷官"],
      highTrait: "創意才華、批判思維與表達輸出欲極強，天生靠作品、技術與洞見建立影響力。",
      midTrait: "具備穩定的專業輸出與解決問題能力，懂得以產品或內容累積口碑。",
      lowTrait: "偏向沉穩內斂或重視規則實作，輸出表達較保守，可刻意建立公開作品集。",
      careerCue: "研發設計、內容自媒體、顧問教學、產品創新",
    },
    {
      key: "caiXing",
      label: "財星（正財・偏財）",
      shortName: "財星",
      members: ["正財", "偏財"],
      highTrait: "商業嗅覺、資源變現與現實掌控力突出，對機會成本與回報率極為敏感。",
      midTrait: "理財觀念務實平衡，懂得兼顧現金流安全與適度機會佈局。",
      lowTrait: "較重視理想價值或專業深耕而非純追逐短利，宜靠固定定價與資產配置累積財富。",
      careerCue: "商業拓展、金融投資、貿易營運、資產管理",
    },
    {
      key: "guanSha",
      label: "官殺（正官・七殺）",
      shortName: "官殺",
      members: ["正官", "七殺"],
      highTrait: "責任感、組織秩序與高壓決斷力強，容易吸引管理重任與高規格考核。",
      midTrait: "自律守信且具備良好的專案治理能力，能在規範中穩步晉升。",
      lowTrait: "熱愛自由彈性、不喜繁文縟節束縛，最適合結果導向或自主創業環境。",
      careerCue: "高階管理、組織治理、法務風控、危機專案總控",
    },
    {
      key: "yinXing",
      label: "印星（正印・偏印）",
      shortName: "印星",
      members: ["正印", "偏印"],
      highTrait: "學習力、思辨深度與貴人保護網厚重，擅長整合知識系統與長線佈局。",
      midTrait: "懂得在行動與反思之間取得平衡，關鍵節點常有導師或前輩提點。",
      lowTrait: "行動派實戰導向，靠親身試錯學得最快，宜刻意為自己安排深度充電與導師覆盤。",
      careerCue: "策略智庫、學術研發、品牌背書、平台顧問",
    },
  ];
  const tenGodDistribution: TenGodClusterItem[] = tgMeta.map((m) => {
    const pct = normalizedTgPcts[m.key];
    const status: TenGodClusterItem["status"] =
      pct >= 26 ? "旺相主導" : pct >= 14 ? "中和適度" : "偏弱待補";
    return {
      key: m.key,
      label: m.label,
      shortName: m.shortName,
      members: m.members,
      pct,
      count: tgWeights[m.key].count,
      status,
      trait: status === "旺相主導" ? m.highTrait : status === "中和適度" ? m.midTrait : m.lowTrait,
      careerCue: m.careerCue,
    };
  });

  // Authentic Three-Yuan Extra Pillars (《淵海子平》《三命通會》& ZHENYI-ORG/Zhenyi-bazi 胎元・胎息・命宮・身宮)
  const taiYuanGZ = ec.getTaiYuan();
  const taiXiGZ = ec.getTaiXi();
  const mingGongGZ = ec.getMingGong();
  const shenGongGZ = ec.getShenGong();
  const threePillarsExtra: BaziResult["threePillarsExtra"] = [
    {
      label: "胎元",
      ganZhi: taiYuanGZ,
      naYin: SIXTY_JIAZI_DB[taiYuanGZ]?.naYin || toTraditionalDaoistText(ec.getTaiYuanNaYin()),
      role: "受胎先天根氣，主原生體質與潛在起點資源",
    },
    {
      label: "胎息",
      ganZhi: taiXiGZ,
      naYin: SIXTY_JIAZI_DB[taiXiGZ]?.naYin || "先天息氣",
      role: "日柱天合地合所化，主內在呼吸元氣與抗壓韌性",
    },
    {
      label: "命宮",
      ganZhi: mingGongGZ,
      naYin: SIXTY_JIAZI_DB[mingGongGZ]?.naYin || toTraditionalDaoistText(ec.getMingGongNaYin()),
      role: "神煞歸宿之所，如人之居室，定一生心性志趣與貴格高低",
    },
    {
      label: "身宮",
      ganZhi: shenGongGZ,
      naYin: SIXTY_JIAZI_DB[shenGongGZ]?.naYin || toTraditionalDaoistText(ec.getShenGongNaYin()),
      role: "後天行運落腳處，主 35 歲後中晚年事業定型與安身之道",
    },
  ];

  // MangPai Work Mechanics (盲派做功與六穿評估)
  const mangPaiWork = evaluateMangPaiWork(pillars, interactions);

  // Authentic Daoist Metaphysics Profile (道曆・太歲・北斗本命・袁天罡稱骨・下元九運)
  const tao = lunar.getTao();
  const targetYearVal = input.targetYear || new Date().getFullYear();
  const targetYearGZ = yearGanZhi(targetYearVal);
  const birthYearGZ = yearGan + yearZhi;
  const xiuName = `${toTraditionalDaoistText(lunar.getXiu())}${lunar.getZheng()}${toTraditionalDaoistText(lunar.getAnimal())}宿`;
  const daoistProfile: BaziResult["daoistProfile"] = {
    taoCalendarYear: `道曆 ${toTraditionalDaoistText(tao.getYearInChinese())} 年`,
    taoFullDate: toTraditionalDaoistText(tao.toFullString()),
    natalXiu: {
      name: xiuName,
      fourSymbol: FOUR_SYMBOLS_BY_GONG[lunar.getGong()] || "四象二十八宿",
      luck: lunar.getXiuLuck(),
      song: toTraditionalDaoistText(lunar.getXiuSong()),
    },
    pengZuTaboo: `${toTraditionalDaoistText(lunar.getPengZuGan())}；${toTraditionalDaoistText(lunar.getPengZuZhi())}`,
    natalZhiXing: `${toTraditionalDaoistText(lunar.getZhiXing())}日（${toTraditionalDaoistText(lunar.getDayTianShen())}・${toTraditionalDaoistText(lunar.getDayTianShenType())}）`,
    natalDirections: {
      xi: toTraditionalDaoistText(lunar.getDayPositionXiDesc()),
      cai: toTraditionalDaoistText(lunar.getDayPositionCaiDesc()),
      fu: toTraditionalDaoistText(lunar.getDayPositionFuDesc()),
    },
    taiSui: evaluateTaiSui(birthYearGZ, targetYearVal, targetYearGZ),
    beiDouStar: getBeiDouBenMingStar(yearZhi),
    boneWeight: calculateBoneWeight(birthYearGZ, lunar.getMonth(), lunar.getDay(), timeZhi, input.gender),
    jiuYun: evaluateJiuYunResonance(dmEl, xiYong, jiShen),
  };

  // 《子平真詮》格局成敗救應 + 18 經典十神組合格局 + 日柱納音精義
  const patternAudit = auditPatternIntegrity(pattern.name, pillars, strengthScore, xiYong);
  const classicalCombos = detectClassicalCombinations(
    pillars,
    elements,
    strengthScore,
    allUniqueShenSha.map((s) => s.name)
  );
  const dayNaYinEntry = NAYIN_30_CLASSICAL_DB[pillars[2].naYin];
  const dayNaYinDetail = dayNaYinEntry
    ? { name: pillars[2].naYin, ...dayNaYinEntry }
    : undefined;

  // 日支夫妻宮伴侶特質 × 未來 6 年正緣與良緣窗口
  const spouseBase = SPOUSE_PALACE_12_DB[dayZhi] || SPOUSE_PALACE_12_DB["寅"];
  const spousePalaceInsight: BaziResult["spousePalaceInsight"] = {
    ...spouseBase,
    windows: predictRelationshipWindows({
      startYear: targetYearVal,
      yearZhi,
      dayZhi,
      gender: input.gender,
      getTenGodFn: (tg) => getTenGod(dayGan, tg),
    }),
  };

  // 十神專屬賺錢與變現路徑（依主導透干十神／月令格局十神匹配）
  const dominantVisTG =
    pillars[1].tenGod !== "日主"
      ? pillars[1].tenGod
      : pillars[3].tenGod !== "日主"
      ? pillars[3].tenGod
      : pillars[0].tenGod;
  const wealthModeBase = TEN_GOD_WEALTH_MODES[dominantVisTG] || TEN_GOD_WEALTH_MODES["食神"];
  const wealthMonetization: BaziResult["wealthMonetization"] = {
    primaryTenGod: dominantVisTG,
    modeTitle: wealthModeBase.modeTitle,
    coreLeverage: wealthModeBase.coreLeverage,
    pitfall: wealthModeBase.pitfall,
    strengthNote: isStrong
      ? `日主${strengthLabel}（${strengthScore}分），屬「主動開源扛壓型」——敢於承擔業務波動與高難度交付，利於放大個人定價權與主動資產配置。`
      : `日主${strengthLabel}（${strengthScore}分），屬「借平台與系統複利型」——切忌單兵硬扛高槓桿，透過優質團隊、自動化產品或高信任顧問模式最能穩健致富。`,
  };

  // Authentic Nine-Classics Verbatim Citations + Modern Plain-Language Translations
  const citations: ClassicalCitation[] = [
    {
      book: "《子平真詮》",
      topic: `格局定性：${pattern.name}`,
      excerpt: "「八字用神，專求月令，以日干配月令地支，而生克不同，格局分焉。凡看格局，先觀月令透干。」",
      interpretation: pattern.desc,
      plainTranslation: `白話來說，你的原廠職涯設定屬於【${pattern.name}】——重點不是跟別人拼全能，而是把這張王牌打在最對的職場或商業舞台上，最容易快速拉開差距。`,
      basis: pattern.basis,
    },
    {
      book: "《窮通寶典》",
      topic: `十干調候：${dayGan}${dmEl}生於${monthZhi}月`,
      excerpt: tiaoHou.excerpt,
      interpretation: tiaoHou.text,
      plainTranslation: `古人把你的生辰比喻成季節氣候：生於${monthZhi}月的${dayGan}${dmEl}最需要【${tiaoHou.yong}】來調節溫度與節奏，日常多親近對應五行環境與人脈，情緒穩定度與貴人運會明顯升級。`,
      basis: `《欄江網》${getSeasonKey(monthZhi)}月${dayGan}日調候法則（主用：${tiaoHou.yong}）`,
    },
    {
      book: "《滴天髓》",
      topic: `十干本性與衰旺：${dayGan}${dmEl} · ${strengthLabel}（${strengthScore}分）`,
      excerpt: DI_TIAN_SUI_STEM[dayGan] || "「能知衰旺之真機，其於三命之奧，思過半矣。」",
      interpretation: isTrueFollow
        ? `原局印比無根（得地 0 柱，幫身比重僅 ${strengthScore}%），呈「從格傾向」，依《滴天髓》順勢而從，喜順從【${xiYong.join("、")}】大勢，切忌逆勢微弱印比破格（仍須結合大運驗證真假從）。`
        : isStrong
        ? `命局印比幫身比重達 ${strengthScore}%（得令：${deLing ? "是" : "否"}，得地 ${deDiCount} 柱，含藏干加權），氣勢偏旺，宜以【${xiYong.join("、")}】洩秀耗身取貴。`
        : `命局印比幫身比重為 ${strengthScore}%（得令：${deLing ? "是" : "否"}，得地 ${deDiCount} 柱，含藏干加權），宜以【${xiYong.join("、")}】生扶強根，忌再逢【${jiShen.slice(0, 2).join("、")}】過度克洩。`,
      plainTranslation: isTrueFollow
        ? `你天生具備極高的環境適應與「借大勢起飛」天賦，關鍵是選對賽道與平台順勢而行，不必硬碰硬跟大趨勢對作。`
        : isStrong
        ? `【${dayGan}${GAN_ELEMENT[dayGan]}】本元蓄電量足（身強指數 ${strengthScore}%），抗壓與執行底氣夠厚；別把能量悶在心裡空轉，越敢主動輸出作品、扛關鍵專案並往【${xiYong.join("、")}】賽道釋放，回報放大越明顯。`
        : `【${dayGan}${GAN_ELEMENT[dayGan]}】屬於反應細膩、擅長順勢借力的體質（身強指數 ${strengthScore}%），單打硬扛最容易耗乾電力；挑對能撐腰的平台、導師或補【${xiYong.join("、")}】氣場的夥伴，反而能四兩撥千斤。`,
      basis: `藏干加權五行：木${elements.木.pct}% 火${elements.火.pct}% 土${elements.土.pct}% 金${elements.金.pct}% 水${elements.水.pct}%`,
    },
    {
      book: "《三命通會》",
      topic: `六十甲子日柱精批：${pillars[2].ganZhi}（${pillars[2].naYin} · ${jiaziInfo?.archetype || "本命日柱"}）`,
      excerpt: `「日干為己身，日支為配偶與根基。」${jiaziInfo ? `【${pillars[2].ganZhi}日柱】：${jiaziInfo.classicalNote}` : ""}`,
      interpretation: `日柱【${pillars[2].ganZhi}】坐下主氣【${pillars[2].hiddenStems[0]?.tenGod || "比肩"}】，十二長生居【${pillars[2].lifeStage}】（${lookupLifeStageCanon(pillars[2].lifeStage)?.dayBranchInsight || "氣機自成節奏"}），時干【${pillars[3].tenGod}】主中晚運收成。${
        interactions.length > 0
          ? `原局地支呈現【${interactions.join("、")}】，對事業節奏與關係互動具顯著牽動。`
          : "原局四支無劇烈六沖，結構相對平穩內斂。"
      }`,
      plainTranslation: `日柱就是你的「核心個性＋親密關係底色」：你屬於【${jiaziInfo?.archetype || "穩健自主型"}】，伴侶與長期夥伴最看重【${pillars[2].hiddenStems[0]?.tenGod || "比肩"}】式的互動頻率，中晚年則靠【${pillars[3].tenGod}】累積長線回報。`,
      basis: `日柱納音【${pillars[2].naYin}】${jiaziInfo?.specialTags?.length ? `｜日柱特徵：${jiaziInfo.specialTags.join("、")}` : ""}｜旬空【${pillars[2].kongWang}】`,
    },
    {
      book: "《淵海子平・三垣盲派》",
      topic: `三垣歸宿（命宮${mingGongGZ}・胎元${taiYuanGZ}）× ${mangPaiWork.primaryType}`,
      excerpt: "「神無廟無所歸，人無室無所棲，命無宮無所主；凡推命者，既看四柱，必參胎元、命宮、身宮以驗終身歸宿。」",
      interpretation: `命宮【${mingGongGZ}（${threePillarsExtra[2].naYin}）】、身宮【${shenGongGZ}（${threePillarsExtra[3].naYin}）】、胎元【${taiYuanGZ}（${threePillarsExtra[0].naYin}）】。${mangPaiWork.mechanism}${mangPaiWork.chuanAlerts.length > 0 ? ` 盲派穿害提醒：${mangPaiWork.chuanAlerts.join("；")}。` : ""}`,
      plainTranslation: `白話講，這張【${dayGan}${GAN_ELEMENT[dayGan]}】盤最拿手的變現路徑是【${mangPaiWork.primaryType}】——把天生本事轉成實際成果靠這條主線；中晚年心境與生活重心則會逐步靠向身宮【${shenGongGZ}】的節奏。`,
      basis: `胎元${taiYuanGZ}｜胎息${taiXiGZ}｜命宮${mingGongGZ}｜身宮${shenGongGZ}`,
    },
  ];

  // DaYun calculation via lunar-typescript (exact solar-term 3-day = 1-year 起運算法)
  const genderFlag = input.gender === "male" ? 1 : 0;
  const yun = ec.getYun(genderFlag);
  const yearGanIsYang = GAN_POLARITY[yearGan] === "陽";
  const startLuckInfo: StartLuckInfo = {
    direction: `${yearGanIsYang ? "陽" : "陰"}${input.gender === "male" ? "男" : "女"}${yun.isForward() ? "順排" : "逆排"}`,
    startAgeText: `出生後 ${yun.getStartYear()} 歲 ${yun.getStartMonth()} 個月 ${yun.getStartDay()} 天起運`,
    startSolarDate: yun.getStartSolar().toYmd(),
    paipanRule: "節氣真太陽時換柱（晚子時 Sect 2 基準）",
  };
  const rawDaYun = yun.getDaYun();
  const daYun: DaYunItem[] = [];

  for (let i = 1; i < Math.min(rawDaYun.length, 9); i++) {
    const dy = rawDaYun[i];
    const gz = dy.getGanZhi();
    if (!gz || gz.length < 2) continue;
    const g = gz[0];
    const z = gz[1];
    const gEl = GAN_ELEMENT[g];
    const zEl = ZHI_ELEMENT[z];
    const favScore =
      (xiYong.includes(gEl) ? 1 : jiShen.includes(gEl) ? -1 : 0) +
      (xiYong.includes(zEl) ? 1.6 : jiShen.includes(zEl) ? -1.6 : 0);

    const favorability: DaYunItem["favorability"] =
      favScore >= 1 ? "喜用" : favScore <= -1 ? "忌神" : "中性";
    const tenGod = getTenGod(dayGan, g);
    const zhiMainMap: Record<string, string> = {
      子: "癸", 丑: "己", 寅: "甲", 卯: "乙", 辰: "戊", 巳: "丙",
      午: "丁", 未: "己", 申: "庚", 酉: "辛", 戌: "戊", 亥: "壬",
    };
    const zhiTenGod = getTenGod(dayGan, zhiMainMap[z] || dayGan);
    const dyReading = composeDaYunReading({
      ganZhi: gz,
      startAge: dy.getStartAge(),
      endAge: dy.getEndAge(),
      ganTenGod: tenGod,
      zhiTenGod,
      xiYong,
      jiShen,
      natalStems: [pillars[0].gan, pillars[1].gan, pillars[2].gan, pillars[3].gan],
      natalBranches: [pillars[0].zhi, pillars[1].zhi, pillars[2].zhi, pillars[3].zhi],
    });
    daYun.push({
      index: i,
      startAge: dy.getStartAge(),
      endAge: dy.getEndAge(),
      startYear: dy.getStartYear(),
      endYear: dy.getEndYear(),
      ganZhi: gz,
      ganTenGod: tenGod,
      element: zEl,
      favorability,
      summary: dyReading.summary,
    });
  }

  // Generate 45-year Fortune K-Line OHLC JSON (weighted by DaYun + Year GanZhi + Day/Month Branch Clashes)
  const fortuneKLine: FortuneKLinePoint[] = [];
  let prevClose = 55;
  const startKYear = Math.max(year + 15, (input.targetYear || new Date().getFullYear()) - 15);
  const clashes = ["子午", "丑未", "寅申", "卯酉", "辰戌", "巳亥"];

  for (let y = startKYear; y < startKYear + 45; y++) {
    const age = y - year + 1;
    const lgz = yearGanZhi(y);
    const lg = lgz[0];
    const lz = lgz[1];
    const activeDy = daYun.find((d) => y >= d.startYear && y <= d.endYear) || daYun[0];
    const dyBoost = activeDy
      ? activeDy.favorability === "喜用"
        ? 8
        : activeDy.favorability === "忌神"
        ? -7
        : 1
      : 0;

    const gEl = GAN_ELEMENT[lg];
    const zEl = ZHI_ELEMENT[lz];
    const yearDelta =
      (xiYong.includes(gEl) ? 6 : jiShen.includes(gEl) ? -6 : 0) +
      (xiYong.includes(zEl) ? 9 : jiShen.includes(zEl) ? -8 : 0);

    const isDayClash = clashes.some((c) => c.includes(lz) && c.includes(dayZhi) && lz !== dayZhi);
    const isMonthClash = clashes.some((c) => c.includes(lz) && c.includes(monthZhi) && lz !== monthZhi);

    const open = Math.round(prevClose);
    const rawClose = Math.min(
      95,
      Math.max(
        18,
        open * 0.55 + (55 + dyBoost + yearDelta) * 0.45 + (isDayClash ? -5 : 2) + (isMonthClash ? -3 : 0)
      )
    );
    const close = Math.round(rawClose);
    const wickVol = isDayClash || isMonthClash ? 12 : 6;
    const high = Math.min(98, Math.max(open, close) + wickVol);
    const low = Math.max(10, Math.min(open, close) - (isDayClash ? 11 : isMonthClash ? 8 : 5));
    const trend: FortuneKLinePoint["trend"] = close > open + 1 ? "bull" : close < open - 1 ? "bear" : "flat";

    const lTenGod = getTenGod(dayGan, lg);
    const zhiMainStemMap: Record<string, string> = {
      子: "癸", 丑: "己", 寅: "甲", 卯: "乙", 辰: "戊", 巳: "丙",
      午: "丁", 未: "己", 申: "庚", 酉: "辛", 戌: "戊", 亥: "壬",
    };
    const lZhiTenGod = getTenGod(dayGan, zhiMainStemMap[lz] || dayGan);
    const tags: string[] = [lTenGod];
    if (lZhiTenGod !== lTenGod) tags.push(`支${lZhiTenGod}`);
    if (activeDy?.favorability === "喜用") tags.push("喜用大運");
    if (activeDy?.ganZhi === lgz) tags.push("歲運並臨");
    if (isDayClash) tags.push("沖日支波動");
    if (isMonthClash) tags.push("沖月令變動");
    if (xiYong.includes(zEl)) tags.push(`喜${zEl}`);

    fortuneKLine.push({
      year: y,
      age,
      ganZhi: lgz,
      daYun: activeDy?.ganZhi || "起運前",
      open,
      high,
      low,
      close,
      trend,
      highlight: composeKLineHighlight({
        year: y,
        ganZhi: lgz,
        ganTenGod: lTenGod,
        zhiTenGod: lZhiTenGod,
        zhiElement: zEl,
        daYunGanZhi: activeDy?.ganZhi || "起運前",
        daYunFav: activeDy?.favorability || "中性",
        xiYong,
        jiShen,
        dayZhi,
        monthZhi,
        yearZhi,
        close,
        trend,
      }),
      tags,
    });
    prevClose = close;
  }

  const prevJie = lunar.getPrevJieQi(false);
  const nextJie = lunar.getNextJieQi(false);

  // Target-Year LiuNian Deep Transit Analysis + 12 Monthly Rhythm (五虎遁月法)
  const tyGan = targetYearGZ[0];
  const tyZhi = targetYearGZ[1];
  const tyGanEl = GAN_ELEMENT[tyGan];
  const tyZhiEl = ZHI_ELEMENT[tyZhi];
  const tyGanTenGod = getTenGod(dayGan, tyGan);
  const tyZhiMainStem: Record<string, string> = {
    子: "癸", 丑: "己", 寅: "甲", 卯: "乙", 辰: "戊", 巳: "丙",
    午: "丁", 未: "己", 申: "庚", 酉: "辛", 戌: "戊", 亥: "壬",
  };
  const tyZhiTenGod = getTenGod(dayGan, tyZhiMainStem[tyZhi] || dayGan);
  const activeDyForTarget =
    daYun.find((d) => targetYearVal >= d.startYear && targetYearVal <= d.endYear) || daYun[0];

  const tyFavRaw =
    (xiYong.includes(tyGanEl) ? 1.2 : jiShen.includes(tyGanEl) ? -1.1 : 0) +
    (xiYong.includes(tyZhiEl) ? 1.8 : jiShen.includes(tyZhiEl) ? -1.6 : 0) +
    (activeDyForTarget?.favorability === "喜用" ? 0.6 : activeDyForTarget?.favorability === "忌神" ? -0.5 : 0);
  const tyFavorability: AnnualTransitProfile["favorability"] =
    tyFavRaw >= 1.0 ? "喜用順風" : tyFavRaw <= -1.0 ? "忌神考驗" : "半喜半忌";
  const tyScore = Math.min(94, Math.max(32, Math.round(62 + tyFavRaw * 9)));

  // Natal interactions with Target Year GanZhi
  const natalInteractions: string[] = [];
  const clashPairsCheck: [string, string][] = [
    ["子", "午"], ["丑", "未"], ["寅", "申"], ["卯", "酉"], ["辰", "戌"], ["巳", "亥"],
  ];
  const sixCombineCheck: [string, string, string][] = [
    ["子", "丑", "合土"], ["寅", "亥", "合木"], ["卯", "戌", "合火"],
    ["辰", "酉", "合金"], ["巳", "申", "合水"], ["午", "未", "合土"],
  ];
  const sanHeCheck: [string, string, string][] = [
    ["寅", "午", "半合火局"], ["午", "戌", "半合火局"],
    ["申", "子", "半合水局"], ["子", "辰", "半合水局"],
    ["亥", "卯", "半合木局"], ["卯", "未", "半合木局"],
    ["巳", "酉", "半合金局"], ["酉", "丑", "半合金局"],
  ];
  const stemCombineCheck: [string, string, string][] = [
    ["甲", "己", "合土"], ["乙", "庚", "合金"], ["丙", "辛", "合水"], ["丁", "壬", "合木"], ["戊", "癸", "合火"],
  ];
  const sixBreakCheck: [string, string][] = [
    ["子", "酉"], ["卯", "午"], ["辰", "丑"], ["未", "戌"],
  ];
  pillars.forEach((p) => {
    const sc = stemCombineCheck.find(([a, b]) => (tyGan === a && p.gan === b) || (tyGan === b && p.gan === a));
    if (sc) natalInteractions.push(`流年天干【${tyGan}】與${p.label}【${p.gan}】五合${sc[2]}（牽動合作與主題資源）`);
    if (clashPairsCheck.some(([a, b]) => (tyZhi === a && p.zhi === b) || (tyZhi === b && p.zhi === a))) {
      natalInteractions.push(`流年地支【${tyZhi}】與${p.label}【${p.zhi}】六沖（${p.label === "日柱" ? "夫妻宮／居住或核心節奏變動" : p.label === "月柱" ? "職場賽道或事業平台異動" : "外部環境調整"}）`);
    }
    const cb = sixCombineCheck.find(([a, b]) => (tyZhi === a && p.zhi === b) || (tyZhi === b && p.zhi === a));
    if (cb) natalInteractions.push(`流年地支【${tyZhi}】與${p.label}【${p.zhi}】六合${cb[2]}（利合作結盟與資源匯聚）`);
    const sh = sanHeCheck.find(([a, b]) => (tyZhi === a && p.zhi === b) || (tyZhi === b && p.zhi === a));
    if (sh) natalInteractions.push(`流年地支【${tyZhi}】與${p.label}【${p.zhi}】${sh[2]}（放大對應五行聲勢）`);
    if (sixBreakCheck.some(([a, b]) => (tyZhi === a && p.zhi === b) || (tyZhi === b && p.zhi === a))) {
      natalInteractions.push(`流年地支【${tyZhi}】與${p.label}【${p.zhi}】相破（90° 側向節奏干擾，留意既有計畫與細節微調）`);
    }
  });

  // DaYun × Target Year resonance
  let daYunResonance = activeDyForTarget
    ? `現行【${activeDyForTarget.ganZhi}大運（${activeDyForTarget.favorability}）】遇【${targetYearVal} ${targetYearGZ}流年】`
    : `${targetYearVal} ${targetYearGZ}流年當值`;
  if (activeDyForTarget) {
    const dyG = activeDyForTarget.ganZhi[0];
    const dyZ = activeDyForTarget.ganZhi[1];
    if (activeDyForTarget.ganZhi === targetYearGZ) {
      daYunResonance += "：構成罕見「歲運並臨」，全年重大轉折能量加倍，宜提前完成健檢、資產保險與核心決策備案。";
    } else if (
      ELEMENT_CONTROLS[tyGanEl] === GAN_ELEMENT[dyG] &&
      clashPairsCheck.some(([a, b]) => (tyZhi === a && dyZ === b) || (tyZhi === b && dyZ === a))
    ) {
      daYunResonance += "：流年與大運形成「天克地沖」張力，主動求變轉軌優於被動僵持，切忌高槓桿豪賭。";
    } else if (tyFavorability === "喜用順風" && activeDyForTarget.favorability === "忌神") {
      daYunResonance += "：屬於「忌運逢喜年」的黃金解套窗口，上半年起即可針對核心事業主動出擊收割。";
    } else if (tyFavorability === "喜用順風" && activeDyForTarget.favorability === "喜用") {
      daYunResonance += "：屬於「運歲雙喜」超級順風期，極適合擴大代表作、升遷談判與長期資產配置。";
    } else {
      daYunResonance += "：運歲節奏交替推進，掌握喜用流月集中發力、忌神流月守穩現金流即為上策。";
    }
  }

  // Deterministic 12-Month LiuYue Rhythm (五虎遁月法: 正月寅 -> 臘月丑) using unified v11 Multi-System Monthly Engine
  const startMonthStemIdx = FIVE_TIGER_MONTH_START[tyGan] ?? 0;
  const personalYearForTarget = computePersonalYearNum(month, day, targetYearVal);
  const monthlyRhythm: MonthlyTransitItem[] = Array.from({ length: 12 }, (_, mIdx) => {
    const mg = STEMS[(startMonthStemIdx + mIdx) % 10];
    const mz = BRANCHES[(2 + mIdx) % 12]; // 寅=2 .. 丑=1
    const evaluated = evaluateMonthlyTransit({
      gan: mg,
      zhi: mz,
      dayGan,
      dayZhi,
      monthZhi,
      yearZhi,
      targetYearZhi: tyZhi,
      dayKongWang: pillars[2].kongWang,
      xiYong,
      jiShen,
      personalYearNum: personalYearForTarget,
    });
    const mScore = evaluated.score;
    const mFav: MonthlyTransitItem["favorability"] =
      mScore >= 76 ? "旺運" : mScore <= 58 ? "宜守" : "平穩";
    return {
      monthNum: mIdx + 1,
      monthName: LUNAR_MONTH_NAMES[mIdx],
      solarApprox: SOLAR_MONTH_APPROX[mIdx],
      ganZhi: mg + mz,
      ganTenGod: evaluated.ganTenGod,
      zhiTenGod: evaluated.zhiTenGod,
      element: evaluated.zhiElement,
      favorability: mFav,
      score: mScore,
      structureTag: evaluated.structureTag,
      shenShaTags: evaluated.shenShaTags,
      natalTriggers: evaluated.natalTriggers,
      monthlyFlyingStar: evaluated.monthlyFlyingStar,
      personalMonthNum: evaluated.personalMonthNum,
      domainScores: evaluated.domainScores,
      doActions: evaluated.doActions,
      avoidActions: evaluated.avoidActions,
      luckyElementTip: evaluated.luckyElementTip,
      tip: evaluated.tip,
    };
  });

  const bestMonths = [...monthlyRhythm].sort((a, b) => b.score - a.score).slice(0, 3).map((m) => `${m.monthName}(${m.ganZhi})`);
  const cautionMonths = [...monthlyRhythm].sort((a, b) => a.score - b.score).slice(0, 2).map((m) => `${m.monthName}(${m.ganZhi})`);

  const tyGanProfile = TEN_GOD_ANNUAL_DB[tyGanTenGod] || TEN_GOD_ANNUAL_DB["正印"];
  const tyZhiProfile = TEN_GOD_ANNUAL_DB[tyZhiTenGod] || TEN_GOD_ANNUAL_DB["正印"];
  const tyInteractionHead = natalInteractions[0] || "原局四柱與今年地支平順過渡，無劇烈刑沖";

  const annualTransit: AnnualTransitProfile = {
    year: targetYearVal,
    ganZhi: targetYearGZ,
    naYin: SIXTY_JIAZI_DB[targetYearGZ]?.naYin || "流年納音",
    ganTenGod: tyGanTenGod,
    zhiTenGod: tyZhiTenGod,
    favorability: tyFavorability,
    score: tyScore,
    activeDaYunGanZhi: activeDyForTarget?.ganZhi,
    daYunResonance,
    natalInteractions,
    summary: `${targetYearVal}【${targetYearGZ}】年主軸為「${tyGanProfile.yearTag}」：天干走【${tyGanTenGod}（${tyGanEl}）】、地支坐【${tyZhiTenGod}（${tyZhiEl}）】，整體對你屬於「${tyFavorability}（${tyScore}分）」。${
      tyFavorability === "喜用順風"
        ? tyGanProfile.favorablePlay
        : tyFavorability === "忌神考驗"
        ? tyGanProfile.cautionPlay
        : tyGanProfile.neutralPlay
    }`,
    opportunities: `全年順風高峰落在【${bestMonths.join("、")}】，搭配【${tyGanTenGod}×${tyZhiTenGod}】雙重氣場：${tyGanProfile.careerFocus}；財務面宜${tyZhiProfile.wealthFocus}。`,
    risks: `節奏波動較大月份為【${cautionMonths.join("、")}】，且原局引動「${tyInteractionHead}」；今年切記：${tyGanProfile.cautionPlay}`,
    monthlyRhythm,
  };

  // Six-Facet Comprehensive BaZi Commentary (性格 / 事業 / 財富 / 感情 / 健康養生 / 大運節律)
  const dominantElEntry = (Object.entries(elements) as [ElementName, { count: number; weight: number; pct: number }][]).sort(
    (a, b) => b[1].weight - a[1].weight || b[1].pct - a[1].pct
  )[0];
  const weakestElEntry = (Object.entries(elements) as [ElementName, { count: number; weight: number; pct: number }][]).sort(
    (a, b) => a[1].weight - b[1].weight || a[1].pct - b[1].pct
  )[0];
  const healthMap: Record<ElementName, string> = {
    木: "肝膽、筋骨、視力疲勞與情緒舒展",
    火: "心血管、睡眠節律、血壓與用腦過度上火",
    土: "脾胃消化、代謝濕氣與規律飲食節奏",
    金: "呼吸系統、鼻喉過敏、皮膚與肩頸緊繃",
    水: "腎氣泌尿、下肢循環、耳鳴與熬夜透支",
  };
  const peakDy = daYun.find((d) => d.favorability === "喜用") || daYun[2] || daYun[0];
  const spouseHiddenTg = pillars[2].hiddenStems[0]?.tenGod || "比肩";
  const hasPeach = uniqueShenSha.some((s) => s.name.includes("桃花"));
  const hasTianYi = uniqueShenSha.some((s) => s.name.includes("天乙"));

  const dmEd = getDayMasterEditorial(dayGan);
  const patEd = getPatternEditorial(pattern.name);
  const xiDaYunCount = daYun.filter((d) => d.favorability === "喜用").length;
  const jiDaYunCount = daYun.filter((d) => d.favorability === "忌神").length;
  const hasClash = interactions.some((i) => i.includes("沖") || i.includes("刑"));
  const dayBranchClashed = interactions.some(
    (i) => i.includes("日") && (i.includes("沖") || i.includes("刑") || i.includes("害"))
  );
  const hasRelTensionStar = uniqueShenSha.some(
    (s) => s.name === "陰差陽錯" || s.name === "孤鸞煞"
  );
  const zeroElCount = elementKeys.filter((e) => elements[e].pct === 0).length;
  const hasWealthStar = activePillars.some((p) => p.tenGod.includes("財"));

  const facetCommentaries: BaziFacetItem[] = [
    {
      key: "personality",
      title: "性格心性與處事底色",
      score: Math.min(
        92,
        Math.max(
          36,
          60 +
            (strengthScore >= 38 && strengthScore <= 66 ? 8 : strengthScore < 24 || strengthScore > 76 ? -8 : -2) +
            (deDiCount >= 2 ? 6 : deDiCount === 0 ? -7 : 0) +
            (deLing ? 4 : -3) -
            (hasClash ? 7 : 0) +
            (hasTianYi ? 5 : 0)
        )
      ),
      badge: `${pillars[2].ganZhi}日柱 · ${dmEd.archetype}`,
      analysis: `以【${dayGan}${dmEl}】立命、呈「${strengthLabel}・${pattern.name}」結構（日主強弱 ${strengthScore}/100，${deLing ? "得月令生扶" : "月令未直接助旺"}）。${jiaziInfo ? `古籍評【${pillars[2].ganZhi}】日柱：${jiaziInfo.classicalNote}` : ""} 四柱天干透【${[pillars[0].tenGod, pillars[1].tenGod, pillars[3].tenGod].join("、")}】，表面處事帶有${pillars[1].tenGod}作風，內心底層則受${pillars[3].tenGod}思維牽引。`,
      pros: `${dmEd.gift}`,
      cons: `${dmEd.shadow}`,
      verdict: `直斷：${dmEd.bottomLine}`,
      advice: isStrong
        ? `你能量底盤厚、主見硬，最該把銳氣投向高門檻作品與開疆任務，少在日常小事上跟人爭輸贏。`
        : `你心思細、觀察深，勝在借勢協作與精準切入；切忌為了證明自己而把所有責任硬扛上身。`,
      basis: `日柱${pillars[2].ganZhi}(${pillars[2].naYin})｜強弱 ${strengthScore} 分`,
    },
    {
      key: "career",
      title: "事業格局與職場賽道",
      score: Math.min(
        92,
        Math.max(
          36,
          58 +
            (patternAudit.grade === "清純成格" ? 12 : patternAudit.grade === "成格帶救" ? 3 : -10) +
            (["正官格", "七殺格", "食神格", "偏財格", "建祿格"].includes(pattern.name) ? 6 : 0) +
            (activeDyForTarget?.favorability === "喜用" ? 8 : activeDyForTarget?.favorability === "忌神" ? -8 : 0) -
            (hasClash ? 5 : 0)
        )
      ),
      badge: `${pattern.name} · 月令${monthZhi}`,
      analysis: `${pattern.desc} ${dmEd.careerTruth} 原局${hasTianYi ? "帶天乙貴人，關鍵轉折點容易獲得前輩或高層資源拉一把；" : "天乙貴人不顯，靠的是硬底子實力與長期履約口碑，別指望走捷徑或靠人情；"}時干【${pillars[3].tenGod}】定調中晚年事業歸宿，優先深耕【${xiYong.join("、")}】產業。`,
      pros: `${patEd.upside}`,
      cons: `${patEd.downside}`,
      verdict: `${patEd.verdict}`,
      advice: `與其盲目跳槽換環境，不如直接圍繞「${pattern.name}」打造可複製的方法論或獨立作品集，議價權才會翻倍。`,
      basis: pattern.basis,
    },
    {
      key: "wealth",
      title: "財富格局與理財節奏",
      score: Math.min(
        92,
        Math.max(
          34,
          56 +
            (hasWealthStar ? 9 : -4) +
            (isStrong ? 7 : strengthScore < 34 ? -8 : -1) +
            (xiDaYunCount - jiDaYunCount) * 3 +
            (hasClash ? -5 : 2)
        )
      ),
      badge: isStrong ? "身強任財・主動創富" : "身弱借勢・系統蓄財",
      analysis: `原局五行【${dominantElEntry?.[0]}】最旺（${dominantElEntry?.[1].pct}%）、【${weakestElEntry?.[0]}】最弱（${weakestElEntry?.[1].pct}%）。${dmEd.moneyTruth} ${isStrong ? "身強能承受較高市場波動，逢喜用財星與食傷歲運具備拉開資產級距的爆發力。" : "身偏弱代表財來時容易伴隨極大工作負荷或情緒壓力，切忌單兵高槓桿硬拚，靠團隊分潤、專業訂閱與長期定投反而留得住大錢。"}`,
      pros: hasWealthStar
        ? `命局自帶財星氣機且${isStrong ? "身強能承財" : "懂得精算現金流"}，只要踩對【${xiYong.join("、")}】行業，變現效率不差。`
        : `雖非單純靠財星露白之局，但可憑「專業壁壘／權責定價」換取高毛利收入，反而較少捲入低價紅海。`,
      cons: isStrong
        ? `最怕順風年自信過頭、盲目擴張或替人扛風險，賺得快但守不住淨利。`
        : `最怕「見財心急、硬扛超額槓桿」，一旦遇忌神【${jiShen[0]}】年份，資金鏈與體力會同時吃緊。`,
      verdict: `直斷：${isStrong ? "你能賺波段大錢，但必須用冷酷分帳強制鎖利" : "你的大財在系統與長期複利，絕不碰高槓桿短線博弈"}。`,
      advice: `嚴守「喜用【${xiYong.join("、")}】年份放大底倉、忌神【${jiShen[0]}】年份現金為王」鐵律。`,
      basis: `喜用神【${xiYong.join("、")}】｜忌神【${jiShen.join("、")}】`,
    },
    {
      key: "relationship",
      title: "感情婚姻與伴侶互動",
      score: Math.min(
        92,
        Math.max(
          34,
          65 -
            (dayBranchClashed ? 14 : hasClash ? 6 : 0) +
            (hasTianYi ? 7 : 0) +
            (["正財", "正官", "食神", "正印"].includes(spouseHiddenTg)
              ? 6
              : ["七殺", "傷官", "劫財"].includes(spouseHiddenTg)
              ? -6
              : 0) -
            (hasRelTensionStar ? 8 : 0)
        )
      ),
      badge: `夫妻宮${dayZhi}（坐${spouseHiddenTg}）`,
      analysis: `日支【${dayZhi}】夫妻宮藏干主氣為【${spouseHiddenTg}】，${dmEd.loveTruth} ${hasPeach ? "原局帶桃花氣息，異性緣與社交魅力強，但也容易吸引來意不明的曖昧消耗；" : "感情偏慢熱務實、寧缺勿濫，但有時顯得太理智或被動；"}${interactions.length > 0 ? `地支見【${interactions.join("、")}】，代表相處張力鮮明、觀點磨合較直接。` : "地支無烈沖，感情底盤偏向細水長流。"}`,
      pros: `對認定的對象願意付出實際承擔，重信用與長遠穩定，並非兒戲型伴侶。`,
      cons: hasClash
        ? `原局地支帶刑沖張力，吵架時容易嘴硬或冷戰拉鋸，若雙方不願各退一步，小矛盾容易被放大成信任裂痕。`
        : `雖無劇烈硬沖，但若陷入日常疲態或各自悶著不講真實需求，容易從親密伴侶退化成室友。`,
      verdict: `直斷：選伴侶別只看當下心動，務必看對方是否具【${xiYong.join("或")}】五行互補特質、且吵架時能就事論事。`,
      advice: `金錢分工、生活邊界與情緒緩衝機制務必事前攤開講明，別等踩雷才翻舊帳。`,
      basis: `日支${dayZhi}藏干【${pillars[2].hiddenStems.map((h) => h.gan).join("")}】`,
    },
    {
      key: "health",
      title: "體質養生與《窮通》調候",
      score: Math.min(
        90,
        Math.max(
          36,
          Math.round(
            72 -
              Math.max(0, ((dominantElEntry?.[1].pct ?? 20) - 26) * 0.7) -
              zeroElCount * 5 +
              ((elements[xiYong[0]]?.pct ?? 0) >= 12 ? 6 : -5) -
              (hasClash ? 5 : 0)
          )
        )
      ),
      badge: `${getSeasonKey(monthZhi)}月調候 · 補${xiYong[0]}`,
      analysis: `依《窮通寶典》：${tiaoHou.text} 從五行結構直看，命局【${dominantElEntry?.[0]}】偏亢（${dominantElEntry?.[1].pct}%）而【${weakestElEntry?.[0]}】最虛（${weakestElEntry?.[1].pct}%），長期高壓下會優先反映在「${healthMap[weakestElEntry?.[0] as ElementName] || "代謝與免疫"}」與「${healthMap[dominantElEntry?.[0] as ElementName] || "神經緊繃"}」。`,
      pros: `只要作息與運動節律一拉回正軌，身體自癒與精力反彈速度相當快。`,
      cons: `${(dominantElEntry?.[1].pct ?? 0) >= 35 ? `五行【${dominantElEntry?.[0]}】過重失衡明確，` : ""}最忌長期熬夜、靠咖啡因硬撐與累積悶氣，往往等到關鍵衝刺期才突然病倒拖慢進度。`,
      verdict: `直斷：這張盤的體力就是你的本金——每週少熬兩次夜，比買任何補品或風水擺件都直接改運。`,
      advice: `優先照護【${weakestElEntry?.[0]}】與【${dominantElEntry?.[0]}】對應臟腑，空間適度補入【${xiYong.join("、")}】色系與自然光。`,
      basis: `最旺${dominantElEntry?.[0]}(${dominantElEntry?.[1].pct}%) / 最弱${weakestElEntry?.[0]}(${weakestElEntry?.[1].pct}%)`,
    },
    {
      key: "luckRhythm",
      title: "大運起伏與黃金節點",
      score: Math.min(92, Math.max(34, 58 + xiDaYunCount * 5 - jiDaYunCount * 4)),
      badge: peakDy ? `高峰運：${peakDy.ganZhi}（${peakDy.startAge}-${peakDy.endAge}歲）` : "大運平穩推進",
      analysis: `八步十年大運裡，你握有 ${xiDaYunCount} 步「喜用順風運」、但也必須走過 ${jiDaYunCount} 步「忌神考驗運」。其中【${peakDy?.ganZhi || ""}大運（${peakDy?.startAge}–${peakDy?.endAge} 歲，${peakDy?.startYear}–${peakDy?.endYear}）】最貼合喜用，是決定人生資產與社會位階上限的黃金十年。`,
      pros: xiDaYunCount >= 3
        ? `喜用大運數量充裕（共 ${xiDaYunCount} 步），一生不止一次翻盤與躍升窗口，後勁紮實。`
        : `雖然純順風大運較集中（${xiDaYunCount} 步），但代表只要精準押中高峰十年，照樣能一舉定局。`,
      cons: jiDaYunCount >= 3
        ? `忌神歷練運偏多（${jiDaYunCount} 步），代表人生絕非一路躺贏，逆風期若心態崩盤或胡亂加槓桿，代價會非常痛。`
        : `順風期較長時容易生出安逸惰性，若不在好運時把錢與技能鎖成硬資產，轉運交接期會特別措手不及。`,
      verdict: `直斷：好運是用來『放大槓桿與鎖定資產』，壞運是用來『打磨系統與活下來』——千萬別把節奏做反。`,
      advice: `對照下方大運時間軸，提前 2 年為【${peakDy?.ganZhi || "下一高峰運"}】儲備核心技能、信用與現金籌碼。`,
      basis: `八步大運起運排盤（${input.gender === "male" ? "乾造" : "坤造"}順逆）`,
    },
  ];

  return {
    solarText: `${solar.getYear()}年${solar.getMonth()}月${solar.getDay()}日 ${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`,
    lunarText: toTraditionalDaoistText(`${lunar.getYearInGanZhi()}年 ${lunar.getMonthInChinese()}月${lunar.getDayInChinese()} ${lunar.getTimeZhi()}時`),
    zodiac:
      ({
        子: "鼠", 丑: "牛", 寅: "虎", 卯: "兔", 辰: "龍", 巳: "蛇",
        午: "馬", 未: "羊", 申: "猴", 酉: "雞", 戌: "狗", 亥: "豬",
      }[yearZhi] || toTraditionalDaoistText(lunar.getYearShengXiao())),
    jieQiContext: `${toTraditionalDaoistText(prevJie?.getName() || "節氣")}後 · 距${toTraditionalDaoistText(nextJie?.getName() || "下節氣")}`,
    trueSolar,
    pillars,
    threePillarsExtra,
    mangPaiWork,
    daoistProfile,
    tenGodDistribution,
    startLuckInfo,
    annualTransit,
    monthCommander,
    patternAudit,
    classicalCombos,
    dayNaYinDetail,
    spousePalaceInsight,
    wealthMonetization,
    dayMaster: {
      gan: dayGan,
      element: dmEl,
      polarity: GAN_POLARITY[dayGan],
      strengthScore,
      strengthLabel,
      deLing,
      deDiCount,
      deShiCount,
      patternName: pattern.name,
      xiYong,
      jiShen,
      tiaoHou: tiaoHou.text,
    },
    elements,
    hourPillarExcluded: isUnknownTime || undefined,
    branchInteractions: interactions,
    dayPillarHighlight: jiaziInfo
      ? {
          archetype: jiaziInfo.archetype,
          specialTags: jiaziInfo.specialTags,
          classicalNote: jiaziInfo.classicalNote,
        }
      : undefined,
    facetCommentaries,
    shenSha: uniqueShenSha,
    citations,
    daYun,
    fortuneKLine,
    siheAudit: evaluateBaziSihe({
      dayElement: dmEl,
      monthBranch: pillars[1]?.zhi || "寅",
      strengthLabel,
      strengthScore,
      patternName: pattern.name,
      xiYong,
      jiShen,
      elements,
    }),
    classicalCanon: (() => {
      const monthBranch = pillars[1]?.zhi || "寅";
      const hourBranch = pillars[3]?.zhi || "子";
      const allStemsAndHidden = pillars.flatMap((p) => [p.gan, ...p.hiddenStems.map((h) => h.gan)]);
      const qt = auditQiongtongAndDitiansui({
        dayMaster: dayGan,
        monthBranch,
        allStemsAndHidden,
      });
      const sm = lookupSanmingRishi(dayGan, hourBranch);
      if (!qt) return undefined;
      return {
        qiongtongGrade: qt.grade,
        qiongtongVerdict: qt.verdict,
        presentStems: qt.presentStems,
        missingStems: qt.missingStems,
        ditiansuiQuote: qt.ditiansui.originalVerse,
        sanmingHourTitle: sm ? `${sm.dayStem}${sm.hourBranch}時・${sm.classicalPattern}` : undefined,
        sanmingHourVerse: sm?.classicalQuote,
      };
    })(),
  };
}
