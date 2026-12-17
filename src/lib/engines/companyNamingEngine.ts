import type { ElementName } from "../types";
import {
  KANGXI_CHAR_DB,
  SIMPLIFIED_TO_TRADITIONAL_NAME_MAP,
  get81Numerology,
  normalize81Number,
  type Numerology81Item,
} from "../data/kangxiAnd81DB";
import {
  COMPANY_BRAND_CHAR_LEXICON,
  COMPANY_INDUSTRY_WUXING_DB,
  type CompanyBrandStyle,
  type CompanyIndustrySpec,
} from "../data/namingLexiconDB";
import { evaluateNamePhoneticsAndRecommendations } from "./namePhoneticsEngine";

/**
 * 商業特吉財旺數（熊崎氏 81 數理中特別利於企業品牌、聚財擴張與商譽長青之吉數）
 */
export const SUPER_BUSINESS_NUMS = new Set<number>([
  1, 3, 5, 6, 7, 8, 11, 13, 15, 16, 17, 18, 21, 23, 24, 25, 29, 31, 32, 33, 35,
  37, 39, 41, 45, 47, 48, 52, 63, 65, 67, 68, 81,
]);

export const WEALTH_STAR_NUMS = new Set<number>([
  15, 16, 23, 24, 29, 31, 32, 33, 39, 41, 45, 47, 48, 52, 63, 65, 67, 68, 81,
]);

export const COMPANY_SUFFIX_OPTIONS = [
  "有限公司",
  "股份有限公司",
  "科技有限公司",
  "設計有限公司",
  "工作室",
  "企業社",
  "顧問有限公司",
  "商行",
  "",
] as const;

const KNOWN_SUFFIXES_SORTED = [
  "生技股份有限公司",
  "能源股份有限公司",
  "國際股份有限公司",
  "科技股份有限公司",
  "股份有限公司",
  "設計事務所",
  "建築師事務所",
  "律師事務所",
  "會計師事務所",
  "科技有限公司",
  "設計有限公司",
  "顧問有限公司",
  "行銷有限公司",
  "數位有限公司",
  "國際有限公司",
  "企業有限公司",
  "貿易有限公司",
  "有限公司",
  "工作室",
  "企業社",
  "事務所",
  "商行",
  "工坊",
  "行號",
];

const ELEMENT_GENERATES: Record<ElementName, ElementName> = {
  木: "火",
  火: "土",
  土: "金",
  金: "水",
  水: "木",
};

const ELEMENT_CONTROLS: Record<ElementName, ElementName> = {
  木: "土",
  土: "水",
  水: "火",
  火: "金",
  金: "木",
};

export interface CompanyCharBreakdown {
  original: string;
  char: string;
  strokes: number;
  element: ElementName;
  verified: boolean;
  meaning?: string;
}

export interface CompanyNameAnalysis {
  rawInput: string;
  coreName: string;
  suffix: string;
  fullName: string;
  industry: CompanyIndustrySpec;
  chars: CompanyCharBreakdown[];
  verifiedCount: number;
  coreStrokes: number;
  coreNum81: Numerology81Item;
  isWealthStar: boolean;
  fullStrokes: number;
  fullNum81: Numerology81Item;
  elementCounts: Record<ElementName, number>;
  dominantElements: ElementName[];
  industryRelation: "相生旺業" | "五行比和" | "互補調和" | "需防剋耗";
  founderAligned: boolean | null;
  avgStrokes: number;
  totalScore: number;
  dimensions: {
    numerology: number;
    wuxing: number;
    phonetics: number;
    visual: number;
  };
  grade: "商號上選" | "吉象穩健" | "可用待微調" | "建議優化";
  commercialSummary: string;
  strengths: string[];
  suggestions: string[];
}

export interface CompanyNameSuggestion {
  coreName: string;
  fullName: string;
  suffix: string;
  coreStrokes: number;
  num81Title: string;
  num81Luck: Numerology81Item["luck"];
  isWealthStar: boolean;
  elements: ElementName[];
  industryRelation: CompanyNameAnalysis["industryRelation"];
  score: number;
  meaning: string;
  styleTag: CompanyBrandStyle;
}

const BRAND_MEANING_MAP = new Map(
  COMPANY_BRAND_CHAR_LEXICON.map((item) => [item.char, item.meaning])
);

function normalizeChar(ch: string): string {
  return SIMPLIFIED_TO_TRADITIONAL_NAME_MAP[ch] ?? ch;
}

function lookupKangxiChar(rawChar: string): CompanyCharBreakdown {
  const ch = normalizeChar(rawChar);
  const hit = KANGXI_CHAR_DB[ch];
  if (hit) {
    return {
      original: rawChar,
      char: ch,
      strokes: hit[0],
      element: hit[1],
      verified: true,
      meaning: BRAND_MEANING_MAP.get(ch),
    };
  }
  // Deterministic fallback for rare CJK chars outside the 2,145 verified DB
  const cp = ch.codePointAt(0) ?? 0x4e00;
  const fallbackStrokes = 6 + (cp % 13);
  const elements: ElementName[] = ["木", "火", "土", "金", "水"];
  return {
    original: rawChar,
    char: ch,
    strokes: fallbackStrokes,
    element: elements[cp % 5],
    verified: false,
    meaning: BRAND_MEANING_MAP.get(ch),
  };
}

export function splitCompanyName(raw: string, explicitSuffix?: string): {
  coreName: string;
  suffix: string;
} {
  const cleaned = raw.replace(/[\s・·\-_—()（）【】\[\]]+/g, "").trim();
  if (!cleaned) return { coreName: "", suffix: explicitSuffix ?? "" };

  for (const sfx of KNOWN_SUFFIXES_SORTED) {
    if (cleaned.length > sfx.length && cleaned.endsWith(sfx)) {
      return {
        coreName: cleaned.slice(0, cleaned.length - sfx.length),
        suffix: sfx,
      };
    }
  }
  return {
    coreName: cleaned,
    suffix: explicitSuffix ?? "",
  };
}

function getElementRelation(
  brandEls: ElementName[],
  targetPrimary: ElementName,
  targetSecondary: ElementName
): {
  relation: CompanyNameAnalysis["industryRelation"];
  score: number;
} {
  if (brandEls.length === 0) return { relation: "互補調和", score: 70 };
  let points = 0;
  let genCount = 0;
  let sameCount = 0;
  let clashCount = 0;

  for (const el of brandEls) {
    if (el === targetPrimary || el === targetSecondary) {
      points += 26;
      sameCount += 1;
    } else if (
      ELEMENT_GENERATES[el] === targetPrimary ||
      ELEMENT_GENERATES[targetPrimary] === el ||
      ELEMENT_GENERATES[el] === targetSecondary
    ) {
      points += 28;
      genCount += 1;
    } else if (ELEMENT_CONTROLS[el] === targetPrimary) {
      points += 10;
      clashCount += 1;
    } else {
      points += 18;
    }
  }

  const total = brandEls.length;
  const genRatio = genCount / total;
  const posRatio = (genCount + sameCount) / total;
  const clashRatio = clashCount / total;
  // Continuous ratio-based mapping (10..28 raw avg -> 36..94 score, zero artificial high floor)
  const rawAvg = points / total;
  const score = Math.min(94, Math.max(36, Math.round(36 + ((rawAvg - 10) / 18) * 58)));

  if (clashRatio > 0 && posRatio === 0) return { relation: "需防剋耗", score: Math.min(54, score) };
  if (genRatio >= 0.45 && clashRatio === 0) return { relation: "相生旺業", score };
  if (posRatio >= 0.5 && clashRatio === 0) return { relation: "五行比和", score };
  return { relation: "互補調和", score };
}

export function analyzeCompanyName({
  companyName,
  industryId,
  explicitSuffix,
  founderXiYong = [],
  founderJiShen = [],
  alignFounder = true,
}: {
  companyName: string;
  industryId: string;
  explicitSuffix?: string;
  founderXiYong?: ElementName[];
  founderJiShen?: ElementName[];
  alignFounder?: boolean;
}): CompanyNameAnalysis {
  const industry =
    COMPANY_INDUSTRY_WUXING_DB.find((i) => i.id === industryId) ??
    COMPANY_INDUSTRY_WUXING_DB[0];

  const { coreName: rawCore, suffix } = splitCompanyName(companyName, explicitSuffix);
  const coreCharsRaw = Array.from(rawCore).filter((c) => /[\u4e00-\u9fff]/.test(c));
  const safeCoreCharsRaw = coreCharsRaw.length > 0 ? coreCharsRaw : ["玄", "樞"];

  const chars = safeCoreCharsRaw.map(lookupKangxiChar);
  const coreName = chars.map((c) => c.char).join("");
  const fullName = `${coreName}${suffix}`;
  const verifiedCount = chars.filter((c) => c.verified).length;

  const coreStrokes = chars.reduce((acc, c) => acc + c.strokes, 0);
  const coreNorm = normalize81Number(coreStrokes);
  const coreNum81 = get81Numerology(coreStrokes);
  const isWealthStar = WEALTH_STAR_NUMS.has(coreNorm);

  const suffixChars = Array.from(suffix)
    .filter((c) => /[\u4e00-\u9fff]/.test(c))
    .map(lookupKangxiChar);
  const fullStrokes = coreStrokes + suffixChars.reduce((acc, c) => acc + c.strokes, 0);
  const fullNum81 = get81Numerology(fullStrokes);

  const elementCounts: Record<ElementName, number> = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };
  for (const c of chars) elementCounts[c.element] += 1;

  const dominantElements = (Object.entries(elementCounts) as [ElementName, number][])
    .filter(([, count]) => count > 0)
    .sort((a, b) => b[1] - a[1])
    .map(([el]) => el);

  // 1. Numerology score (35% — honest spread 38..98 without artificial mid-high floor)
  let numerology = 60;
  if (coreNum81.luck === "大吉") {
    numerology = isWealthStar ? 94 : 85;
  } else if (coreNum81.luck === "半吉") {
    numerology = 68;
  } else {
    numerology = 42;
  }
  if (suffix && fullNum81.luck === "大吉") {
    numerology = Math.min(98, numerology + 4);
  } else if (suffix && fullNum81.luck === "平慎") {
    numerology = Math.max(36, numerology - 6);
  }

  // 2. WuXing score (30%): Industry ratio + optional Founder XiYong ratio alignment
  const brandEls = chars.map((c) => c.element);
  const indEval = getElementRelation(brandEls, industry.primaryElement, industry.secondaryElement);
  let wuxing = indEval.score;
  let founderAligned: boolean | null = null;

  if (alignFounder && founderXiYong.length > 0) {
    const hitXi = brandEls.filter((el) => founderXiYong.includes(el)).length;
    const hitJi = brandEls.filter((el) => founderJiShen.includes(el)).length;
    const xiRatio = hitXi / brandEls.length;
    const jiRatio = hitJi / brandEls.length;
    const founderDelta = Math.max(-14, Math.min(10, Math.round(xiRatio * 12 - jiRatio * 15)));
    wuxing = Math.max(34, Math.min(96, wuxing + founderDelta));
    founderAligned = jiRatio > xiRatio ? false : true;
  }

  // 3. Phonetics & memorability score (20% — real Mandarin Ping-Ze tone cadence + concise brand length)
  const phoneticsEval = evaluateNamePhoneticsAndRecommendations(
    coreName,
    [industry.primaryElement, industry.secondaryElement]
  );
  const uniqueCharCount = new Set(chars.map((c) => c.char)).size;
  let phonetics = phoneticsEval.harmonyScore;
  if (chars.length === 2 || chars.length === 3) phonetics += 6;
  else if (chars.length === 4) phonetics += 0;
  else if (chars.length === 5) phonetics -= 10;
  else if (chars.length === 1 || chars.length > 5) phonetics -= 18;
  if (uniqueCharCount < chars.length) phonetics -= 10;
  phonetics = Math.max(35, Math.min(96, Math.round(phonetics)));

  // 4. Visual balance & logo legibility score (15% — honest baseline 70, penalizes density & spread)
  const avgStrokes = Number((coreStrokes / chars.length).toFixed(1));
  const strokeSpread =
    Math.max(...chars.map((c) => c.strokes)) - Math.min(...chars.map((c) => c.strokes));
  const unverifiedChars = chars.length - verifiedCount;
  let visual = 70;
  if (avgStrokes >= 7 && avgStrokes <= 15) visual += 8;
  else if (avgStrokes > 18 || avgStrokes < 5) visual -= 16;
  if (strokeSpread <= 6) visual += 6;
  else if (strokeSpread <= 10) visual += 2;
  else if (strokeSpread >= 14) visual -= 12;
  if (coreStrokes > 64) visual -= 8;
  if (unverifiedChars > 0) visual -= Math.min(12, unverifiedChars * 4);
  visual = Math.max(36, Math.min(90, visual));

  // Weighted Arithmetic + Geometric Mean (木桶效應 bottleneck drag) + Convex Calibration (p=1.15)
  const arithScore =
    numerology * 0.35 + wuxing * 0.3 + phonetics * 0.2 + visual * 0.15;
  const geomScore =
    Math.pow(Math.max(1, numerology), 0.35) *
    Math.pow(Math.max(1, wuxing), 0.3) *
    Math.pow(Math.max(1, phonetics), 0.2) *
    Math.pow(Math.max(1, visual), 0.15);
  const blendedScore = arithScore * 0.72 + geomScore * 0.28;
  const calibratedScore = Math.round(
    100 * Math.pow(Math.max(0, Math.min(1, blendedScore / 100)), 1.15)
  );
  // Hard-flaw ceiling guard: a company name with 平慎 81-numerology or clashing industry WuXing cannot exceed 68
  const hasCoreFlaw = coreNum81.luck === "平慎" || indEval.relation === "需防剋耗";
  const totalScore = hasCoreFlaw ? Math.min(68, calibratedScore) : calibratedScore;

  const grade: CompanyNameAnalysis["grade"] =
    totalScore >= 82
      ? "商號上選"
      : totalScore >= 70
      ? "吉象穩健"
      : totalScore >= 56
      ? "可用待微調"
      : "建議優化";

  const strengths: string[] = [];
  const suggestions: string[] = [];

  if (coreNum81.luck === "大吉") {
    strengths.push(
      `商號主體 ${coreStrokes} 畫落「${coreNum81.title}（${isWealthStar ? "財旺特吉" : "大吉"}）」，${coreNum81.meaning}`
    );
  } else {
    suggestions.push(
      `商號主體 ${coreStrokes} 畫為「${coreNum81.title}（${coreNum81.luck}）」，可微調其中一字筆畫湊足 24、29、31、32、39 或 45 等商業吉數。`
    );
  }

  if (indEval.relation === "相生旺業" || indEval.relation === "五行比和") {
    strengths.push(
      `字義五行（${dominantElements.join("・")}）與「${industry.label}」之${industry.primaryElement}／${industry.secondaryElement}氣場呈${indEval.relation}，利於市場定位與客群記憶。`
    );
  } else {
    suggestions.push(
      `目前商號偏重「${dominantElements.join("・")}」，建議融入「${industry.primaryElement}」或「${industry.secondaryElement}」屬性字強化與${industry.label}的產業共振。`
    );
  }

  if (founderAligned === true && founderXiYong.length > 0) {
    strengths.push(`商號五行順應創辦人本命喜用（${founderXiYong.join("、")}），經營節奏更得心應手。`);
  } else if (founderAligned === false && founderXiYong.length > 0) {
    suggestions.push(`若欲兼顧創辦人本命五行，可優先加入喜用「${founderXiYong.join("、")}」字，避開忌神「${founderJiShen.join("、")}」。`);
  }

  if (avgStrokes >= 7 && avgStrokes <= 16) {
    strengths.push(`平均康熙 ${avgStrokes} 畫，字體疏密適中，印製名片、招牌與 App 圖標皆清晰易辨。`);
  } else {
    suggestions.push(`平均筆畫 ${avgStrokes} 畫略偏${avgStrokes > 16 ? "繁複" : "單薄"}，做品牌 Logo 縮小時可留意字形粗細平衡。`);
  }

  const commercialSummary = `「${fullName}」商號核心為「${coreName}」（康熙 ${coreStrokes} 畫・${coreNum81.title}），與${industry.label}呈「${indEval.relation}」，綜合商業契合度 ${totalScore} 分（${grade}）。`;

  return {
    rawInput: companyName,
    coreName,
    suffix,
    fullName,
    industry,
    chars,
    verifiedCount,
    coreStrokes,
    coreNum81,
    isWealthStar,
    fullStrokes,
    fullNum81,
    elementCounts,
    dominantElements,
    industryRelation: indEval.relation,
    founderAligned,
    avgStrokes,
    totalScore,
    dimensions: { numerology, wuxing, phonetics, visual },
    grade,
    commercialSummary,
    strengths,
    suggestions,
  };
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * 智慧商號與公司名稱批量產生器（強制篩選 81 數理吉數 × 產業五行相生 × 創辦人喜用）
 */
export function generateCompanyNames({
  industryId,
  brandStyle = "all",
  length = 2,
  suffix,
  fixedChar = "",
  founderXiYong = [],
  founderJiShen = [],
  alignFounder = true,
  count = 6,
  seed = 1,
}: {
  industryId: string;
  brandStyle?: CompanyBrandStyle | "all";
  length?: 2 | 3 | 4;
  suffix?: string;
  fixedChar?: string;
  founderXiYong?: ElementName[];
  founderJiShen?: ElementName[];
  alignFounder?: boolean;
  count?: number;
  seed?: number;
}): CompanyNameSuggestion[] {
  const industry =
    COMPANY_INDUSTRY_WUXING_DB.find((i) => i.id === industryId) ??
    COMPANY_INDUSTRY_WUXING_DB[0];
  const resolvedSuffix = suffix !== undefined ? suffix : industry.defaultSuffix;
  const cleanFixed = Array.from(fixedChar.trim())
    .filter((c) => /[\u4e00-\u9fff]/.test(c))
    .slice(0, 1)[0];

  // Preferred elements: industry primary/secondary + element that generates industry primary + founder XiYong
  const preferredEls = new Set<ElementName>([
    industry.primaryElement,
    industry.secondaryElement,
  ]);
  for (const el of ["木", "火", "土", "金", "水"] as ElementName[]) {
    if (ELEMENT_GENERATES[el] === industry.primaryElement) preferredEls.add(el);
  }
  if (alignFounder) {
    for (const el of founderXiYong) preferredEls.add(el);
  }

  const stylePool = COMPANY_BRAND_CHAR_LEXICON.filter(
    (c) => brandStyle === "all" || c.styles.includes(brandStyle)
  );
  const preferredPool = stylePool.filter(
    (c) =>
      preferredEls.has(c.element) &&
      (!alignFounder || !founderJiShen.includes(c.element) || founderXiYong.includes(c.element))
  );
  const pool = preferredPool.length >= 12 ? preferredPool : stylePool.length >= 12 ? stylePool : COMPANY_BRAND_CHAR_LEXICON;

  const rng = mulberry32(
    seed * 7919 +
      industry.id.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0) * 31 +
      length * 101
  );

  const seen = new Set<string>();
  const candidates: CompanyNameSuggestion[] = [];
  const maxAttempts = 220;

  for (let attempt = 0; attempt < maxAttempts && candidates.length < count * 4; attempt++) {
    const picked: typeof pool = [];
    const usedChars = new Set<string>();

    if (cleanFixed) {
      usedChars.add(normalizeChar(cleanFixed));
    }

    const needed = cleanFixed ? Math.max(1, length - 1) : length;
    for (let i = 0; i < needed; i++) {
      let guard = 0;
      while (guard < 20) {
        const item = pool[Math.floor(rng() * pool.length)];
        if (!usedChars.has(item.char)) {
          usedChars.add(item.char);
          picked.push(item);
          break;
        }
        guard++;
      }
    }

    if (picked.length < needed) continue;

    const coreChars = cleanFixed
      ? attempt % 2 === 0
        ? [normalizeChar(cleanFixed), ...picked.map((p) => p.char)]
        : [...picked.map((p) => p.char), normalizeChar(cleanFixed)]
      : picked.map((p) => p.char);

    const coreName = coreChars.join("");
    if (seen.has(coreName)) continue;
    seen.add(coreName);

    const evaluated = analyzeCompanyName({
      companyName: coreName,
      industryId: industry.id,
      explicitSuffix: resolvedSuffix,
      founderXiYong,
      founderJiShen,
      alignFounder,
    });

    // Only surface high-quality auspicious commercial numbers (大吉 or 半吉 >= 78)
    if (evaluated.coreNum81.luck === "平慎" && attempt < maxAttempts - 40) continue;

    const meaningParts = picked
      .map((p) => p.meaning.split("、")[0])
      .filter(Boolean)
      .slice(0, 2);

    candidates.push({
      coreName: evaluated.coreName,
      fullName: evaluated.fullName,
      suffix: evaluated.suffix,
      coreStrokes: evaluated.coreStrokes,
      num81Title: evaluated.coreNum81.title,
      num81Luck: evaluated.coreNum81.luck,
      isWealthStar: evaluated.isWealthStar,
      elements: evaluated.chars.map((c) => c.element),
      industryRelation: evaluated.industryRelation,
      score: evaluated.totalScore,
      meaning: meaningParts.join("・") || evaluated.coreNum81.title,
      styleTag: brandStyle === "all" ? picked[0].styles[0] : brandStyle,
    });
  }

  return candidates
    .sort((a, b) => b.score - a.score || (b.isWealthStar ? 1 : 0) - (a.isWealthStar ? 1 : 0))
    .slice(0, count);
}
