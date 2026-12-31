import { Solar } from "lunar-typescript";
import { toTraditionalDaoistText } from "../data/daoistMetaphysicsDB";
import { composeNameologyAdvice, composeNameologyBaziSummary } from "../data/multiPageNarrativeDB";
import { composeNameologyVerdictProse } from "./classicalProseComposer";
import type {
  DailyXiaoLiuRen,
  ElementName,
  NameAmbiguousChar,
  NameGridDetail,
  NameologyFacet,
  NameologyResult,
  NameologyScorePillar,
  NameScriptMode,
} from "../types";
import { ELEMENT_CONTROLS, ELEMENT_PRODUCES } from "./baziEngine";
import { pickByFingerprint } from "../utils/mathCore";
import { GAN_ELEMENT } from "../utils/ganZhiCore";
import { taipeiDateParts, taipeiDateString } from "../utils/taipeiTime";
import {
  AMBIGUOUS_SIMPLIFIED_MAP,
  get81Numerology,
  KANGXI_CHAR_DB,
  SIMPLIFIED_TO_TRADITIONAL_NAME_MAP,
  lookupShuowenKangxiRadicalEtymology,
} from "../data/kangxiAnd81DB";
import {
  COMPOUND_SURNAMES_SET,
  evaluateZodiacNameFit,
  lookupSanCai125,
  VERIFIED_ELEMENT_SAMPLES,
} from "../data/nameologyDeepDB";
import { clamp } from "../utils/mathCore";

// Five-element mapping by tail digit of Wuge numerology (1,2木 3,4火 5,6土 7,8金 9,0水)
function numToElement(n: number): ElementName {
  const mod = n % 10;
  if (mod === 1 || mod === 2) return "木";
  if (mod === 3 || mod === 4) return "火";
  if (mod === 5 || mod === 6) return "土";
  if (mod === 7 || mod === 8) return "金";
  return "水";
}

function get81LuckText(n: number): string {
  const info = get81Numerology(n);
  return `${info.luck}·${info.title}（${info.meaning.split("，")[0]}）`;
}

function luckWeight(luck: "大吉" | "半吉" | "平慎", maxWeight: number): number {
  if (luck === "大吉") return maxWeight * 0.92;
  if (luck === "半吉") return maxWeight * 0.54;
  return maxWeight * 0.16;
}

/**
 * Convex anti-inflation scaling (power > 1):
 * Compresses mediocre/average raw scores down toward an honest bell-curve mean (~56–62)
 * while preserving the full ceiling for genuinely rare all-round matches.
 */
function convexScale(raw: number, min: number, max: number, power = 1.24): number {
  const clamped = clamp(raw, min, max);
  const t = (clamped - min) / Math.max(1, max - min);
  return clamp(Math.round(min + (max - min) * Math.pow(t, power)), min, max);
}

// Distinct Traditional-only target characters (used for accurate Simplified vs Traditional detection)
const TRADITIONAL_ONLY_SET = new Set<string>(
  Object.entries(SIMPLIFIED_TO_TRADITIONAL_NAME_MAP)
    .filter(([s, t]) => s !== t)
    .map(([, t]) => t)
);

export interface AnalyzeNameologyOptions {
  scriptMode?: NameScriptMode;
  charOverrides?: Record<string, string>;
}

function detectInputScript(chars: string[]): "traditional" | "simplified" | "mixed" {
  let hasPureSimp = false;
  let hasPureTrad = false;
  for (const ch of chars) {
    if (SIMPLIFIED_TO_TRADITIONAL_NAME_MAP[ch]) {
      hasPureSimp = true;
    } else if (TRADITIONAL_ONLY_SET.has(ch)) {
      hasPureTrad = true;
    }
  }
  if (hasPureSimp && hasPureTrad) return "mixed";
  if (hasPureSimp) return "simplified";
  return "traditional";
}

function lookupCharProfile(
  rawChar: string,
  effectiveScript: "traditional" | "simplified",
  overrideTrad?: string
): {
  char: string;
  tradChar: string;
  convertedFromSimplified: boolean;
  strokes: number;
  element: ElementName;
  strokeElement: ElementName;
  elementBasis: string;
  note: string;
  verified: boolean;
} {
  let tradChar = rawChar;
  if (overrideTrad && KANGXI_CHAR_DB[overrideTrad]) {
    tradChar = overrideTrad;
  } else if (AMBIGUOUS_SIMPLIFIED_MAP[rawChar]) {
    const amb = AMBIGUOUS_SIMPLIFIED_MAP[rawChar];
    if (effectiveScript === "simplified") {
      tradChar = amb.defaultInSimp;
    } else if (KANGXI_CHAR_DB[rawChar]) {
      tradChar = rawChar;
    } else {
      tradChar = SIMPLIFIED_TO_TRADITIONAL_NAME_MAP[rawChar] || amb.defaultInSimp;
    }
  } else {
    tradChar = SIMPLIFIED_TO_TRADITIONAL_NAME_MAP[rawChar] || rawChar;
  }

  const converted = tradChar !== rawChar;
  const found = KANGXI_CHAR_DB[tradChar];

  if (found) {
    const [st, el] = found;
    const strokeEl = numToElement(st);
    const basis = "康熙部首字義實查";
    return {
      char: rawChar,
      tradChar,
      convertedFromSimplified: converted,
      strokes: st,
      element: el,
      strokeElement: strokeEl,
      elementBasis: basis,
      note: converted
        ? `簡轉繁正字「${tradChar}」· 康熙實查 ${st} 畫 · 字義屬${el}（畫數尾數屬${strokeEl}）`
        : `康熙實查 ${st} 畫 · 字義屬${el}（畫數尾數屬${strokeEl}）`,
      verified: true,
    };
  }

  const code = tradChar.charCodeAt(0);
  if (code >= 0x4e00 && code <= 0x9fff) {
    const estStrokes = 6 + (code % 13);
    const el = numToElement(estStrokes);
    return {
      char: rawChar,
      tradChar,
      convertedFromSimplified: converted,
      strokes: estStrokes,
      element: el,
      strokeElement: el,
      elementBasis: "數理尾數估算（未收錄字）",
      note: `未收錄字估算 ${estStrokes} 畫（建議核對康熙部首）· 數理屬${el}`,
      verified: false,
    };
  }

  const latinStrokes = 2 + (code % 5);
  const el = numToElement(latinStrokes);
  return {
    char: rawChar,
    tradChar,
    convertedFromSimplified: false,
    strokes: latinStrokes,
    element: el,
    strokeElement: el,
    elementBasis: "外文數理換算",
    note: `外文字元 ${latinStrokes} 數 · 五行屬${el}`,
    verified: true,
  };
}

function relationWord(a: ElementName, b: ElementName): string {
  if (ELEMENT_PRODUCES[a] === b) return "相生（上助下）";
  if (ELEMENT_PRODUCES[b] === a) return "反生（下助上）";
  if (a === b) return "比和（同氣相助）";
  if (ELEMENT_CONTROLS[a] === b) return "相克（上壓下）";
  return "反克（下沖上）";
}


export function analyzeNameology(
  rawName: string | undefined,
  formerName: string | undefined,
  xiYong: ElementName[],
  jiShen: ElementName[],
  zodiac?: string,
  options?: AnalyzeNameologyOptions
): NameologyResult {
  const clean = (rawName || "緣主").trim() || "緣主";
  const rawChars = Array.from(clean.replace(/\s+/g, "")).slice(0, 4);
  const scriptModeUsed: NameScriptMode = options?.scriptMode || "auto";
  const detectedScript = detectInputScript(rawChars);
  const effectiveScript: "traditional" | "simplified" =
    scriptModeUsed === "simplified"
      ? "simplified"
      : scriptModeUsed === "traditional"
      ? "traditional"
      : detectedScript === "traditional"
      ? "traditional"
      : "simplified";

  const profiles = rawChars.map((ch) =>
    lookupCharProfile(ch, effectiveScript, options?.charOverrides?.[ch])
  );
  const tradChars = profiles.map((p) => p.tradChar);
  const normalizedTraditionalName = tradChars.join("");
  const anyConverted = profiles.some((p) => p.convertedFromSimplified);

  // Collect 一簡多繁 disambiguation options whenever input contains an ambiguous character
  const ambiguousChars: NameAmbiguousChar[] = [];
  const seenAmbig = new Set<string>();
  profiles.forEach((p) => {
    const amb = AMBIGUOUS_SIMPLIFIED_MAP[p.char];
    if (amb && !seenAmbig.has(p.char)) {
      seenAmbig.add(p.char);
      const alternatives = amb.options
        .filter((opt) => Boolean(KANGXI_CHAR_DB[opt]))
        .map((opt) => {
          const [st, el] = KANGXI_CHAR_DB[opt];
          return { char: opt, strokes: st, element: el, note: amb.reason };
        });
      if (alternatives.length >= 2) {
        ambiguousChars.push({
          inputChar: p.char,
          chosenTrad: p.tradChar,
          alternatives,
        });
      }
    }
  });

  const breakdown = profiles.map(
    ({ char, tradChar, convertedFromSimplified, strokes, element, strokeElement, elementBasis, note }) => {
      const etymology = lookupShuowenKangxiRadicalEtymology(tradChar || char);
      return {
        char,
        tradChar,
        convertedFromSimplified,
        strokes,
        element,
        strokeElement,
        elementBasis,
        note,
        radicalEtymology: etymology
          ? {
              radical: etymology.radical,
              citationShuowen: etymology.citationShuowen,
              citationKangxi: etymology.citationKangxi,
              shuowenGloss: etymology.shuowenGloss,
              kangxiGloss: etymology.kangxiGloss,
              namingHint: etymology.namingHint,
            }
          : undefined,
      };
    }
  );

  // Authentic Bear-Saki Wuge Calculation supporting 1..4 chars, Single & Compound Surnames (單姓 / 複姓)
  const isCompound =
    tradChars.length >= 3 && COMPOUND_SURNAMES_SET.has(tradChars[0] + tradChars[1]);

  const strokesList = profiles.map((p) => p.strokes);
  const zong = strokesList.reduce((sum, s) => sum + s, 0);

  let tian = 0;
  let ren = 0;
  let di = 0;
  let wai = 0;
  let surnameCount = 1;

  if (strokesList.length === 1) {
    // Edge case: 1-character name (do NOT hallucinate a fake 8-stroke character)
    const s1 = strokesList[0];
    surnameCount = 0;
    tian = s1 + 1;
    ren = s1 + 1;
    di = 2;
    wai = 2;
  } else if (isCompound) {
    surnameCount = 2;
    const s1 = strokesList[0];
    const s2 = strokesList[1];
    const givenStrokes = strokesList.slice(2);
    const g1 = givenStrokes[0];
    const restGivenSum = givenStrokes.slice(1).reduce((a, b) => a + b, 0);
    tian = s1 + s2;
    ren = s2 + g1;
    di = givenStrokes.length === 1 ? g1 + 1 : givenStrokes.reduce((a, b) => a + b, 0);
    wai = givenStrokes.length === 1 ? s1 + 1 : s1 + restGivenSum;
  } else {
    surnameCount = 1;
    const s1 = strokesList[0];
    const givenStrokes = strokesList.slice(1);
    const g1 = givenStrokes[0];
    const restGivenSum = givenStrokes.slice(1).reduce((a, b) => a + b, 0);
    tian = s1 + 1;
    ren = s1 + g1;
    di = givenStrokes.length === 1 ? g1 + 1 : givenStrokes.reduce((a, b) => a + b, 0);
    wai = givenStrokes.length === 1 ? 2 : restGivenSum + 1;
  }

  const tianEl = numToElement(tian);
  const renEl = numToElement(ren);
  const diEl = numToElement(di);
  const waiEl = numToElement(wai);
  const zongEl = numToElement(zong);
  const sanCai = `${tianEl} · ${renEl} · ${diEl}`;

  const t81 = get81Numerology(tian);
  const r81 = get81Numerology(ren);
  const d81 = get81Numerology(di);
  const w81 = get81Numerology(wai);
  const z81 = get81Numerology(zong);

  // Authentic 125-Combo Classical SanCai Table (fixes upward clash bug like 火·水·火)
  const sanCai125 = lookupSanCai125(tianEl, renEl, diEl);
  const trRel = relationWord(tianEl, renEl);
  const rdRel = relationWord(renEl, diEl);
  const sanCaiFlow: NonNullable<NameologyResult["sanCaiFlow"]> = {
    relation: `天格(${tianEl}) → ${trRel} → 人格(${renEl}) → ${rdRel} → 地格(${diEl})`,
    grade: sanCai125.grade,
    classicalLuck: sanCai125.luck,
    explanation: `【三才原典斷語・${sanCai125.luck}】${sanCai125.summary}`,
  };

  // Real Zodiac Radical Audit on given-name characters (using Traditional characters for accuracy)
  const givenTradChars =
    surnameCount === 0 ? tradChars : tradChars.slice(surnameCount);
  const zodiacAudit = evaluateZodiacNameFit(givenTradChars, zodiac);

  // =========================================================================
  // Transparent 4-Pillar 100-Point Nameology Scoring (Auditable, Zero-Bias)
  // =========================================================================

  // Pillar 1: 五格 81 數理 (Max 30 pts — all-4 大吉 earns full 30; core grid 平慎 penalized)
  const allFourDaJi =
    r81.luck === "大吉" && z81.luck === "大吉" && d81.luck === "大吉" && w81.luck === "大吉";
  const coreGridBadPenalty =
    (r81.luck === "平慎" ? 2.5 : 0) + (z81.luck === "平慎" ? 2.0 : 0);
  const wugeScoreRaw =
    luckWeight(r81.luck, 10) +
    luckWeight(z81.luck, 9) +
    luckWeight(d81.luck, 7) +
    luckWeight(w81.luck, 4) +
    (allFourDaJi ? 2.4 : 0) -
    coreGridBadPenalty;
  const wugeScore = convexScale(wugeScoreRaw, 3, 30, 1.22);

  // Pillar 2: 三才配置 125 格局 (Max 25 pts — requires BaZi XiYong resonance to reach top 23–25)
  const noClashSanCai =
    ELEMENT_CONTROLS[tianEl] !== renEl &&
    ELEMENT_CONTROLS[renEl] !== tianEl &&
    ELEMENT_CONTROLS[renEl] !== diEl &&
    ELEMENT_CONTROLS[diEl] !== renEl;
  const sanCaiMatchesXi = xiYong.includes(renEl) || xiYong.includes(diEl);
  const sanCaiBothJi = jiShen.includes(renEl) && jiShen.includes(diEl);
  const sanCaiBonus =
    sanCai125.luck === "大吉" && noClashSanCai
      ? sanCaiMatchesXi
        ? 3
        : 1
      : sanCai125.luck === "中吉" && sanCaiMatchesXi
      ? 1
      : 0;
  const sanCaiJiPenalty = sanCaiBothJi ? 3 : 0;
  const sanCaiScore = convexScale(
    sanCai125.score + sanCaiBonus - sanCaiJiPenalty,
    4,
    25,
    1.18
  );

  // Pillar 3: 八字喜用補益 (Max 30 pts — length-normalized & anti-saturation: neutral=13, max raw~32)
  let baziFitRaw = 13; // honest neutral baseline (no free high padding)
  const charHitsXi: ElementName[] = [];
  const gridHitsXi: ElementName[] = [];
  const hitsXiYong: ElementName[] = [];
  const hitsJiShen: ElementName[] = [];

  let surnameDeltaSum = 0;
  let surnameCharTotal = 0;
  let givenDeltaSum = 0;
  let givenCharTotal = 0;

  profiles.forEach((p, idx) => {
    const isSurnameChar = idx < surnameCount;
    if (isSurnameChar) {
      surnameCharTotal += 1;
      if (xiYong.includes(p.element)) {
        surnameDeltaSum += 1.5;
        if (!charHitsXi.includes(p.element)) charHitsXi.push(p.element);
        if (!hitsXiYong.includes(p.element)) hitsXiYong.push(p.element);
      } else if (jiShen.includes(p.element)) {
        // Do NOT harshly penalize immutable ancestral surname characters
        surnameDeltaSum -= 0.5;
        if (!hitsJiShen.includes(p.element)) hitsJiShen.push(p.element);
      }
    } else {
      givenCharTotal += 1;
      if (xiYong.includes(p.element)) {
        const isPrimary = xiYong[0] === p.element;
        givenDeltaSum += isPrimary ? 8.0 : 5.5;
        if (!charHitsXi.includes(p.element)) charHitsXi.push(p.element);
        if (!hitsXiYong.includes(p.element)) hitsXiYong.push(p.element);
      } else if (jiShen.includes(p.element)) {
        givenDeltaSum -= 7.5;
        if (!hitsJiShen.includes(p.element)) hitsJiShen.push(p.element);
      }
    }
  });

  if (surnameCharTotal > 0) {
    baziFitRaw += surnameDeltaSum / surnameCharTotal;
  }
  if (givenCharTotal > 0) {
    baziFitRaw += givenDeltaSum / givenCharTotal;
  }

  // Grid WuXing alignment (TianGe gets bonus if matching XiYong, zero penalty for JiShen!)
  const gridWeights: { label: string; el: ElementName; gain: number; penalty: number }[] = [
    { label: "天格", el: tianEl, gain: 1.0, penalty: 0 },
    { label: "人格", el: renEl, gain: 3.0, penalty: 3.0 },
    { label: "地格", el: diEl, gain: 2.0, penalty: 2.5 },
    { label: "外格", el: waiEl, gain: 1.0, penalty: 1.0 },
    { label: "總格", el: zongEl, gain: 2.5, penalty: 3.0 },
  ];
  for (const gw of gridWeights) {
    if (xiYong.includes(gw.el)) {
      baziFitRaw += gw.gain;
      if (!gridHitsXi.includes(gw.el)) gridHitsXi.push(gw.el);
      if (!hitsXiYong.includes(gw.el)) hitsXiYong.push(gw.el);
    } else if (jiShen.includes(gw.el)) {
      baziFitRaw -= gw.penalty;
      if (!hitsJiShen.includes(gw.el)) hitsJiShen.push(gw.el);
    }
  }
  const baziFitScore = convexScale(baziFitRaw, 4, 30, 1.24);

  // Pillar 4: 生肖字根實查 (Max 15 pts — honest neutral baseline 8/15)
  const zodiacScore = zodiacAudit ? zodiacAudit.fitScore : 8;

  // Exact arithmetic sum of the 4 independently clamped pillars (range 20..100, zero audit discrepancy)
  const totalScore = wugeScore + sanCaiScore + baziFitScore + zodiacScore;

  const scoreBreakdown: NameologyScorePillar[] = [
    {
      key: "wuge81",
      label: "五格 81 數理",
      score: wugeScore,
      maxScore: 30,
      detail: `人(${r81.luck})・地(${d81.luck})・外(${w81.luck})・總(${z81.luck})，天格為祖姓不扣分`,
    },
    {
      key: "sanCai",
      label: "125 三才配置",
      score: sanCaiScore,
      maxScore: 25,
      detail: `【${sanCai}】屬古典「${sanCai125.luck}」格局（${sanCai125.grade}）`,
    },
    {
      key: "baziXiYong",
      label: "八字喜用補益",
      score: baziFitScore,
      maxScore: 30,
      detail:
        hitsXiYong.length > 0
          ? `命中喜用【${hitsXiYong.join("、")}】${hitsJiShen.length > 0 ? `，帶忌神【${hitsJiShen.join("、")}】宜調和` : "，無忌神干擾"}`
          : `五行偏向中性${hitsJiShen.length > 0 ? `，偏近忌神【${hitsJiShen.join("、")}】` : ""}`,
    },
    {
      key: "zodiac",
      label: "生肖字根契合",
      score: zodiacScore,
      maxScore: 15,
      detail: zodiacAudit
        ? `屬${zodiacAudit.zodiac}・${zodiacAudit.grade}${zodiacAudit.matchedGoodChars.length ? `（喜字：${zodiacAudit.matchedGoodChars.join("、")}）` : ""}${zodiacAudit.matchedBadChars.length ? `（留意：${zodiacAudit.matchedBadChars.join("、")}）` : ""}`
        : "未指定生肖，採中性基準計分",
    },
  ];

  const unverifiedCount = profiles.filter((p) => !p.verified).length;
  const verifyNote =
    unverifiedCount > 0
      ? `（註：有 ${unverifiedCount} 字未在康熙實查庫，採結構估算）`
      : anyConverted
      ? `（已自動還原康熙繁體正字「${normalizedTraditionalName}」精算畫數）`
      : "（全字經康熙字典部首畫數實查核實）";

  // Sort hit elements to match canonical xiYong priority order (eliminates inverted order confusion)
  const sortByXiOrder = (arr: ElementName[]) =>
    [...arr].sort((a, b) => xiYong.indexOf(a) - xiYong.indexOf(b));
  const orderedCharHitsXi = sortByXiOrder(charHitsXi);
  const orderedGridHitsXi = sortByXiOrder(gridHitsXi);
  const orderedHitsXiYong = sortByXiOrder(hitsXiYong);

  const sourceDetailParts: string[] = [];
  if (orderedCharHitsXi.length > 0) sourceDetailParts.push(`單字字義含【${orderedCharHitsXi.join("、")}】`);
  if (orderedGridHitsXi.length > 0) sourceDetailParts.push(`五格數理含【${orderedGridHitsXi.join("、")}】`);

  const jiNote =
    hitsJiShen.length > 0
      ? `（另含忌神【${hitsJiShen.join("、")}】，已於計分中綜合權衡）`
      : "";

  const nameSeed = `${clean}|${sanCai}|${totalScore}|${xiYong.join(",")}`;
  const rawBaziMatchSummary = composeNameologyBaziSummary({
    seed: nameSeed,
    clean,
    isCompound,
    orderedHitsXiYong,
    sourceDetailParts,
    jiNote,
    sanCai,
    sanCaiLuck: sanCai125.luck,
    xiYong,
    totalScore,
    verifyNote,
  });
  const baziMatchSummary = composeNameologyVerdictProse({
    seed: nameSeed,
    score: totalScore,
    sanCaiLuck: sanCai125.luck,
    baseSummary: rawBaziMatchSummary,
  });

  const formerNote = formerName?.trim()
    ? ` 另偵測到曾用名／字號「${formerName.trim()}」，日常高頻被稱呼的名稱同樣參與能量共振。`
    : "";

  const namingAdvice = composeNameologyAdvice({
    seed: nameSeed,
    xiYong,
    formerNote,
  });

  const fitTag = (el: ElementName): NameGridDetail["baziFit"] =>
    xiYong.includes(el) ? "喜用加分" : jiShen.includes(el) ? "偏忌宜調" : "中性平穩";

  const fiveGridsDetailed: NameGridDetail[] = [
    {
      label: "天格",
      domain: "祖蔭家風・長輩緣與外在第一印象（姓氏定數不單論能量狀態）",
      num: tian,
      element: tianEl,
      luck: get81LuckText(tian),
      baziFit: fitTag(tianEl),
      commentary: `天格為姓氏定數（${tian}數【${t81.title}·${t81.luck}】，五行屬${tianEl}）：${t81.meaning} 古法天格不單論能量狀態，重點看天格五行與人格【${trRel}】之互動。`,
    },
    {
      label: "人格",
      domain: "核心主運・性格底色與 25–48 歲事業力",
      num: ren,
      element: renEl,
      luck: get81LuckText(ren),
      baziFit: fitTag(renEl),
      commentary: `人格為姓名主運核心（${ren}數【${r81.title}·${r81.luck}】，五行屬${renEl}）：${r81.meaning} ${
        xiYong.includes(renEl)
          ? "且正好補益你的八字喜用神，對決斷力與事業爆發極為加分。"
          : jiShen.includes(renEl)
          ? "五行略偏原局忌神，宜在日常工作環境與專業標籤上主動融入喜用五行平衡。"
          : "主導中壯年處事風格，宜搭配日常喜用色系與專業定位放大優勢。"
      }`,
    },
    {
      label: "地格",
      domain: "前運基礎・早年積累、內在情感與下屬緣",
      num: di,
      element: diEl,
      luck: get81LuckText(di),
      baziFit: fitTag(diEl),
      commentary: `地格主 36 歲前根基與親密關係互動（${di}數【${d81.title}·${d81.luck}】，五行屬${diEl}）：${d81.meaning} ${
        ELEMENT_PRODUCES[renEl] === diEl || ELEMENT_PRODUCES[diEl] === renEl
          ? "與人格五行相生，內外協調穩健。"
          : ELEMENT_CONTROLS[renEl] === diEl || ELEMENT_CONTROLS[diEl] === renEl
          ? "與人格帶有相克張力，早年與親密關係需多練耐心與邊界溝通。"
          : "早年多靠實戰磨練自立成材。"
      }`,
    },
    {
      label: "外格",
      domain: "副運人脈・社交魅力、客戶緣與貴人提攜",
      num: wai,
      element: waiEl,
      luck: get81LuckText(wai),
      baziFit: fitTag(waiEl),
      commentary: `外格反映對外連結資源、社群口碑與跨界貴人運（${wai}數【${w81.title}·${w81.luck}】，五行屬${waiEl}）：${w81.meaning}`,
    },
    {
      label: "總格",
      domain: "後運總成・中晚年資產沉澱與一生格局天花板",
      num: zong,
      element: zongEl,
      luck: get81LuckText(zong),
      baziFit: fitTag(zongEl),
      commentary: `總格為全名總畫數（${zong}數【${z81.title}·${z81.luck}】，五行屬${zongEl}）：${z81.meaning} ${
        xiYong.includes(zongEl)
          ? "與八字喜用同頻，屬越走越旺的長青名局。"
          : jiShen.includes(zongEl)
          ? "總格五行略偏忌神，資產配置宜更重現金流防線與長期複利。"
          : "主 45 歲後最終財庫與名聲收成，重在信用複利。"
      }`,
    },
  ];

  // Independent, Honest 4-Facet Scores (No artificial 55 floor or cloning of overall score)
  const luckBase = (l: "大吉" | "半吉" | "平慎") => (l === "大吉" ? 78 : l === "半吉" ? 62 : 42);

  const careerFacetScore = convexScale(
    luckBase(r81.luck) +
      (ELEMENT_PRODUCES[tianEl] === renEl || ELEMENT_PRODUCES[renEl] === tianEl ? 8 : ELEMENT_CONTROLS[tianEl] === renEl || ELEMENT_CONTROLS[renEl] === tianEl ? -10 : 2) +
      (xiYong.includes(renEl) ? 6 : jiShen.includes(renEl) ? -6 : 0),
    30,
    96,
    1.16
  );

  const wealthFacetScore = convexScale(
    luckBase(z81.luck) * 0.72 +
      luckBase(d81.luck) * 0.28 +
      (xiYong.includes(zongEl) ? 9 : jiShen.includes(zongEl) ? -8 : 1) +
      (sanCai125.luck === "大吉" ? 4 : sanCai125.luck === "凶" ? -6 : 0),
    30,
    96,
    1.16
  );

  const relationFacetScore = convexScale(
    (luckBase(w81.luck) + luckBase(d81.luck)) / 2 +
      (ELEMENT_PRODUCES[renEl] === diEl || ELEMENT_PRODUCES[diEl] === renEl ? 9 : ELEMENT_CONTROLS[renEl] === diEl || ELEMENT_CONTROLS[diEl] === renEl ? -10 : 2) +
      (zodiacAudit ? (zodiacAudit.fitScore - 8) * 1.4 : 0),
    30,
    96,
    1.16
  );

  const namingFitFacetScore = convexScale(
    (baziFitScore / 30) * 62 + (zodiacScore / 15) * 38,
    30,
    96,
    1.12
  );

  const facets: NameologyFacet[] = [
    {
      facet: "事業名望",
      score: careerFacetScore,
      verdict: `人格 ${ren} 數（${renEl}・${r81.luck}·${r81.title}）搭配天格 ${tian} 數（${tianEl}・${trRel}），${
        ELEMENT_PRODUCES[tianEl] === renEl || ELEMENT_PRODUCES[renEl] === tianEl
          ? "得上級平台與體制相生庇蔭，極利建立專業權威與口碑"
          : ELEMENT_CONTROLS[tianEl] === renEl || ELEMENT_CONTROLS[renEl] === tianEl
          ? "與既有體制帶磨合張力，最利走獨立專業壁壘或以實戰戰績說話"
          : "偏向靠個人實力與穩定產出打響名號，適合深耕個人品牌"
      }。`,
      tip: `對外名片、履歷與自媒體標題可多強化【${xiYong[0]}】意象關鍵字，放大職場辨識度。`,
    },
    {
      facet: "財富聚氣",
      score: wealthFacetScore,
      verdict: `總格 ${zong} 數（${zongEl}・${z81.luck}·${z81.title}）主中晚年財庫收成，${
        xiYong.includes(zongEl)
          ? "與八字喜用高度吻合，名稱自帶長期聚財複利磁場"
          : z81.luck === "大吉"
          ? "總格數理本身為大吉財庫格，若公司名或投資帳戶再融入喜用五行更添爆發力"
          : "財運重在「先立專業再穩現金流」，公司名或品牌字號強烈建議納入喜用五行與吉數"
      }。`,
      tip: `若開設工作室、品牌或資產帳戶名稱，優先選用帶【${xiYong.join("／")}】部首的吉數組合。`,
    },
    {
      facet: "人際感情",
      score: relationFacetScore,
      verdict: `外格 ${wai} 數（${waiEl}・${w81.luck}）主社交貴人，地格 ${di} 數（${diEl}・${d81.luck}）主親密基礎；${
        ELEMENT_PRODUCES[renEl] === diEl || ELEMENT_PRODUCES[diEl] === renEl
          ? "人格與地格相生，相處溫潤重承諾，容易建立高信任核心圈"
          : ELEMENT_CONTROLS[renEl] === diEl || ELEMENT_CONTROLS[diEl] === renEl
          ? "人格與地格存在相克張力，親密關係易因原則差異起摩擦，留三分柔軟緩衝最護緣"
          : "外冷內熱、重原則邊界，與你深度同頻的摯友與伴侶雖不求多但極長久"
      }。`,
      tip: `日常高頻被稱呼的小名／英文名直接參與外格人際共振，選用順口且呼應喜用的稱呼最加分。`,
    },
    {
      facet: "補運命名",
      score: namingFitFacetScore,
      verdict:
        hitsXiYong.length > 0
          ? `本名「${clean}」已納入八字喜用【${hitsXiYong.join("、")}】，底盤具正向補益${
              zodiacAudit ? `；生肖實查為「${zodiacAudit.grade}」` : ""
            }，無須大動干戈改本名，在字號或英文名微調即可加分。`
          : `本名「${clean}」尚未直接補進最核心喜用【${xiYong.join("、")}】，建議透過筆名、藝名、社群 ID 或品牌名補齊該五行氣場。`,
      tip: `優先參考下方針對【${xiYong.join("、")}】精選的康熙實查喜用部首與吉字範例。`,
    },
  ];

  const recommendedRadicals = xiYong.slice(0, 2).map((el) => ({
    element: el,
    radicals: VERIFIED_ELEMENT_SAMPLES[el].radicals,
    sampleChars: VERIFIED_ELEMENT_SAMPLES[el].sampleChars,
  }));

  const zodiacHint = zodiacAudit ? `${zodiacAudit.summary}（${zodiacAudit.tip}）` : undefined;

  // Length-normalized dual-axis WuXing distribution: fixed 4.5 total semantic weight + 4.0 grid weight (53%/47% invariant)
  const rawDist: Record<ElementName, number> = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };
  const charDistWeight = profiles.length > 0 ? 4.5 / profiles.length : 1.5;
  for (const p of profiles) {
    rawDist[p.element] += charDistWeight;
  }
  for (const el of [renEl, diEl, waiEl, zongEl]) {
    rawDist[el] += 1.0;
  }
  const distSum = Object.values(rawDist).reduce((a, b) => a + b, 0) || 1;
  const elementDistribution: Record<ElementName, number> = {
    木: Math.round((rawDist.木 / distSum) * 100),
    火: Math.round((rawDist.火 / distSum) * 100),
    土: Math.round((rawDist.土 / distSum) * 100),
    金: Math.round((rawDist.金 / distSum) * 100),
    水: Math.round((rawDist.水 / distSum) * 100),
  };

  const wuxingMethodNote =
    "雙軸並行核對：單字採《康熙字典》部首字義五行（非音韻混算），五格三才採熊崎氏畫數尾數五行（1,2木・3,4火・5,6土・7,8金・9,0水），分軸呈現零混淆。";

  return {
    analyzedName: clean,
    normalizedTraditionalName: anyConverted ? normalizedTraditionalName : undefined,
    detectedScript,
    scriptModeUsed,
    ambiguousChars: ambiguousChars.length > 0 ? ambiguousChars : undefined,
    elementDistribution,
    wuxingMethodNote,
    formerName: formerName?.trim() || undefined,
    isCompoundSurname: isCompound,
    charBreakdown: breakdown,
    fiveGrids: {
      tianGe: { num: tian, element: tianEl, luck: get81LuckText(tian) },
      renGe: { num: ren, element: renEl, luck: get81LuckText(ren) },
      diGe: { num: di, element: diEl, luck: get81LuckText(di) },
      waiGe: { num: wai, element: waiEl, luck: get81LuckText(wai) },
      zongGe: { num: zong, element: zongEl, luck: get81LuckText(zong) },
    },
    fiveGridsDetailed,
    sanCai,
    sanCaiFlow,
    scoreBreakdown,
    zodiacAudit,
    zodiacHint,
    facets,
    recommendedRadicals,
    baziMatchScore: totalScore,
    baziMatchSummary,
    namingAdvice,
  };
}

// Authentic XiaoLiuRen (小六壬三指速占: 大安->留連->速喜->赤口->小吉->空亡)
const XIAOLIUREN_PALACES: {
  name: DailyXiaoLiuRen["palace"];
  luck: DailyXiaoLiuRen["luckLevel"];
  score: number;
  meaning: string;
  tip: string;
}[] = [
  { name: "大安", luck: "大吉", score: 90, meaning: "事事昌隆、安穩不動中有貴人扶助，利長線布局與穩健推進。", tip: "適合敲定長期計畫、專心輸出核心工作，切忌急躁亂改策略。" },
  { name: "留連", luck: "宜慎", score: 56, meaning: "事情易有拖延反覆、進度卡關，凡事宜留緩衝時間。", tip: "重要簽約或下單多檢查兩遍條款，暫緩催促他人立刻拍板。" },
  { name: "速喜", luck: "大吉", score: 92, meaning: "好消息來得快、機緣立現，利於主動溝通、提案與抓住短線機會。", tip: "有想法今天就果斷發出訊息或推進合作，別拖到明天。" },
  { name: "赤口", luck: "宜慎", score: 48, meaning: "易生口舌是非、急躁摩擦或突發雜訊，需防情緒化決策。", tip: "少在網路或會議上硬碰硬，高波動時嚴守止損與冷靜期。" },
  { name: "小吉", luck: "中吉", score: 82, meaning: "人和順遂、合作共贏之象，利於聚會、洽談與小步積累成果。", tip: "多主動聯繫合作夥伴與潛在客戶，會有意想不到的正向回饋。" },
  { name: "空亡", luck: "平", score: 52, meaning: "外在變數多、資訊未明朗，貿然重注容易撲空。", tip: "最適合覆盤整理、學習研究與減倉觀望，靜待局勢落地。" },
];

type XiaoLiuRenPalace = DailyXiaoLiuRen["palace"];
type XiaoLiuRenElement = "木" | "火" | "土" | "金" | "水";

/** 宮位 × 五行 × 日期指紋：每格四句完整行動提示，避免只在同一句後面加前綴。 */
const XIAOLIUREN_TIP_MATRIX: Record<XiaoLiuRenPalace, Record<XiaoLiuRenElement, readonly string[]>> = {
  大安: {
    木: [
      "大安遇上木氣，適合把長線計畫寫成今天就能推進的一小段。",
      "木日主走大安，宜把未完成的大綱補齊，先求站穩再談加速。",
      "今天木氣利於立架構，把一件需要耐心的工作排進上午。",
      "大安提醒木氣：慢工把根基打深，比臨時改方向更省力。",
    ],
    火: [
      "大安配火氣，可以把熱情收成一份穩定輸出，不必一次燒完全部行程。",
      "火日主今日宜守大安節奏，先完成核心交付，再安排曝光。",
      "火氣在大安裡適合把舞台留到準備齊全之後，今天先把稿子寫完。",
      "大安讓火氣有地方落地：專心做完一件代表作，比連趕三場更有效。",
    ],
    土: [
      "大安遇土氣，適合盤點庫存、合約與固定開支，把底盤再墊厚一點。",
      "土日主今日宜把流程寫清楚，讓之後的合作比較不容易反覆。",
      "土氣走大安，正好處理那些不顯眼卻能讓日子更穩的行政。",
      "大安配土，今天適合把承諾過的小事逐項勾選，累積信用。",
    ],
    金: [
      "大安配金氣，適合修訂標準與清單，把品質門檻寫成可檢查的句子。",
      "金日主今日宜做精準收斂，刪掉一個不再服務主線的支線任務。",
      "金氣在大安裡利於把專業做成可複製的步驟，而不是靠臨場發揮。",
      "大安讓金氣慢下來：先核對細節，再決定要不要對外宣布。",
    ],
    水: [
      "大安遇水氣，適合安靜閱讀與整理筆記，把靈感沉成可回看的資料。",
      "水日主今日宜減少無效社交，把時間留給需要深度的那一件事。",
      "水氣走大安，正好把情緒與資訊分開，先求內在秩序。",
      "大安配水，今天適合把一個模糊念頭寫成三段清楚的說明。",
    ],
  },
  留連: {
    木: [
      "留連遇上木氣，進度容易黏住，今天宜把等待時間拿來補齊缺口。",
      "木日主走留連，催促別人不如先把自己負責的段落做完。",
      "木氣在留連裡適合改稿與複核，不宜強行宣布最終版本。",
      "留連提醒木氣：給計畫多留一天緩衝，比硬闖更省力。",
    ],
    火: [
      "留連配火氣，急躁容易把小事燒大，今天先把回覆延後一小時。",
      "火日主今日宜把會議結論寫下來，避免口頭約定隔日走樣。",
      "火氣走留連，適合重看提案而不是立刻加碼承諾。",
      "留連讓火氣學會停頓：先確認對方是否真的收到，再追下一次。",
    ],
    土: [
      "留連遇土氣，簽約與付款都宜多看兩遍條款與日期。",
      "土日主今日適合整理帳務與物流，把卡住的節點標出來。",
      "土氣在留連裡不宜一次答應新的長期責任，先求舊案落地。",
      "留連配土，今天把緩衝寫進行事曆，比假裝一切順利更誠實。",
    ],
    金: [
      "留連配金氣，適合逐條核對規格，發現落差就先停在修改。",
      "金日主今日宜把決策延到資料齊全，避免用銳利語氣逼出結論。",
      "金氣走留連，正好重做一次品質檢查，而不是追求速度。",
      "留連讓金氣收刀：今天以訂正與補件為主，少開新戰線。",
    ],
    水: [
      "留連遇水氣，資訊容易反覆，今天適合多方求證再轉述。",
      "水日主今日宜把傳聞與事實分成兩欄，避免情緒跟著消息走。",
      "水氣在留連裡適合慢讀合約與訊息，不宜即時表態。",
      "留連配水，今天先把不清楚的三個問題寫下來，明天再問。",
    ],
  },
  速喜: {
    木: [
      "速喜遇上木氣，有想法今天就發出一則具體邀約，並寫明回覆期限。",
      "木日主走速喜，適合把醞釀已久的合作推進到第一次對齊。",
      "木氣在速喜裡利於生長，今天把一個小專案正式啟動。",
      "速喜提醒木氣：機會來時先接住，細節可以在過程中補。",
    ],
    火: [
      "速喜配火氣，適合公開表達與提案，把準備好的內容送出去。",
      "火日主今日宜把握短窗口，完成一次清楚的表態或發表。",
      "火氣走速喜，正好把熱情轉成可見的行動，而不是停在討論。",
      "速喜讓火氣有出口：今天回覆那封拖著的信，並附上可行時段。",
    ],
    土: [
      "速喜遇土氣，適合把口頭共識落成書面紀要，讓好事留得住。",
      "土日主今日宜趁氣氛和順，把分工與時程一次講清楚。",
      "土氣在速喜裡利於成交小案，但仍要留下可追蹤的紀錄。",
      "速喜配土，今天適合確認檔期與資源，讓後續執行比較穩。",
    ],
    金: [
      "速喜配金氣，適合送出精煉後的版本，而不是再改第十稿。",
      "金日主今日宜做一個清楚的取捨，把資源集中到最有回報的選項。",
      "金氣走速喜，正好用專業判斷抓住窗口，並把標準說明白。",
      "速喜讓金氣出手：今天完成一次報價或審核，給對方可執行的答案。",
    ],
    水: [
      "速喜遇水氣，適合把觀察已久的線索說出來，促成一次關鍵對話。",
      "水日主今日宜主動聯繫一位能互補的人，交換近況與需求。",
      "水氣在速喜裡利於流動，今天把卡住的訊息重新接通。",
      "速喜配水，今天適合用溫和而清楚的句子提出請求。",
    ],
  },
  赤口: {
    木: [
      "赤口遇上木氣，意見容易頂撞，今天先聽完再表達不同看法。",
      "木日主走赤口，宜避免在公開場合爭對錯，改用私下對齊。",
      "木氣在赤口裡適合把批評收成具體修改建議，少用絕對語氣。",
      "赤口提醒木氣：生長需要空間，今天少替別人做決定。",
    ],
    火: [
      "赤口配火氣，情緒升溫快，今天把重要回覆留到氣比較平時再送出。",
      "火日主今日宜離開爭執現場十分鐘，回來只談事實與下一步。",
      "火氣走赤口，適合減少公開辯論，把力氣留在可完成的工作。",
      "赤口讓火氣降溫：今天不在群組裡連發訊息，改為一對一說明。",
    ],
    土: [
      "赤口遇土氣，容易為原則僵持，今天先守住底線，不必說服所有人。",
      "土日主今日宜把爭議寫成雙方都能接受的最小共識。",
      "土氣在赤口裡適合延後高風險承諾，先保護既有合作。",
      "赤口配土，今天少翻舊帳，只處理眼前這一件具體摩擦。",
    ],
    金: [
      "赤口配金氣，言語容易過銳，今天把批評改成可執行的修改點。",
      "金日主今日宜避免當眾糾正細節，改在會後補一封清楚說明。",
      "金氣走赤口，正好練習停頓，讓判斷力高過勝負心。",
      "赤口讓金氣收鋒：今天以書面為主，少用即時語音爭辯。",
    ],
    水: [
      "赤口遇水氣，閒話容易流傳，今天少轉述未經核對的消息。",
      "水日主今日宜把感受說成需求，避免用暗示讓對方猜。",
      "水氣在赤口裡適合減少滑手機爭論，回到自己的節奏。",
      "赤口配水，今天先喝水、走路，再決定要不要回那則刺激的訊息。",
    ],
  },
  小吉: {
    木: [
      "小吉遇上木氣，適合約一位合作夥伴散步或通話，交換近況。",
      "木日主走小吉，宜把小進展分享出去，讓助力比較找得到你。",
      "木氣在小吉裡利於結盟，今天完成一次輕量而真誠的聯繫。",
      "小吉提醒木氣：成長常常來自同伴，今天主動問一句近況。",
    ],
    火: [
      "小吉配火氣，適合小型聚會或簡短簡報，把熱度用在凝聚共識。",
      "火日主今日宜公開肯定一位夥伴的具體貢獻。",
      "火氣走小吉，正好用輕快節奏推進合作，不必辦成大典。",
      "小吉讓火氣溫暖：今天請人喝杯東西，順便對齊一件小事。",
    ],
    土: [
      "小吉遇土氣，適合把人情往來做成可靠的後續，而不是停在寒暄。",
      "土日主今日宜確認共同帳務或排班，讓合作比較省心。",
      "土氣在小吉裡利於累積信用，今天回覆並兌現一個小承諾。",
      "小吉配土，今天適合把團隊待辦重新排一次優先順序。",
    ],
    金: [
      "小吉配金氣，適合用清楚條件促成小合作，雙方都比較安心。",
      "金日主今日宜把感謝說具體，並附上一個可執行的下一步。",
      "金氣走小吉，正好用專業換取信任，而不是用場面話。",
      "小吉讓金氣柔軟一點：今天先肯定，再提出修正。",
    ],
    水: [
      "小吉遇水氣，適合傾聽與轉介，把需要的人輕輕接到一起。",
      "水日主今日宜寫一封短箋，修復一段變淡的聯繫。",
      "水氣在小吉裡利於流通，今天把好消息轉給真正用得上的人。",
      "小吉配水，今天適合用提問代替建議，讓對方自己說出需求。",
    ],
  },
  空亡: {
    木: [
      "空亡遇上木氣，外在回音偏少，今天適合覆盤而不是加碼擴張。",
      "木日主走空亡，宜把未完成的學習清單收斂成一章精讀。",
      "木氣在空亡裡適合休養生息，讓下一步的生長比較有根。",
      "空亡提醒木氣：暫時沒有回音不代表停滯，今天先整理土壤。",
    ],
    火: [
      "空亡配火氣，曝光容易落空，今天把力氣轉回作品本身。",
      "火日主今日宜減少表演型行程，改做內部校準與休息。",
      "火氣走空亡，適合把舞台燈關掉，檢查劇本是否還成立。",
      "空亡讓火氣留白：今天不追即時反饋，先把睡眠補回來。",
    ],
    土: [
      "空亡遇土氣，計畫容易撲空，今天適合盤點庫存與備援方案。",
      "土日主今日宜暫緩大額支出，先確認現金流與庫存是否對得上。",
      "土氣在空亡裡適合修倉庫與流程，而不是開新的店面。",
      "空亡配土，今天把風險清單更新一次，靜待資訊比較完整。",
    ],
    金: [
      "空亡配金氣，判斷容易失準，今天少做不可逆的切割。",
      "金日主今日宜重讀舊資料，找出先前忽略的前提。",
      "金氣走空亡，正好做研究與校正，而不是急著下最終判決。",
      "空亡讓金氣入鞘：今天以學習與校對為主，延後對外宣判。",
    ],
    水: [
      "空亡遇水氣，消息真假難辨，今天適合靜觀與記錄，不宜重注。",
      "水日主今日宜減少資訊攝取，讓心緒沉澱後再做決定。",
      "水氣在空亡裡適合獨處與書寫，把雜訊隔在門外。",
      "空亡配水，今天把待確認事項列成清單，等潮水比較清楚再行動。",
    ],
  },
};

export function calculateDailyXiaoLiuRen(opts?: {
  now?: Date;
  dayMaster?: string;
  favorableElements?: string[];
  chartSeed?: string;
}): DailyXiaoLiuRen {
  const now = opts?.now ?? new Date();
  const parts = taipeiDateParts(now);
  const solar = Solar.fromYmdHms(parts.year, parts.month, parts.day, parts.hour, parts.minute, 0);
  const lunar = solar.getLunar();
  const m = Math.abs(lunar.getMonth());
  const d = lunar.getDay();
  const hIdx = Math.floor(((parts.hour + 1) % 24) / 2) + 1; // 1..12 (子=1..亥=12)

  // Canonical formula: (LunarMonth + LunarDay + ShichenIndex - 3) % 6
  const idx = ((m + d + hIdx - 3) % 6 + 6) % 6;
  const p = XIAOLIUREN_PALACES[idx];
  const fingerprint = `${opts?.chartSeed || "site"}|${opts?.dayMaster || ""}|${(opts?.favorableElements || []).join("")}|${p.name}|${taipeiDateString(now)}`;
  const dayEl = (opts?.dayMaster && GAN_ELEMENT[opts.dayMaster]) || (opts?.favorableElements?.[0] as XiaoLiuRenElement | undefined) || "土";
  const pool = XIAOLIUREN_TIP_MATRIX[p.name][dayEl] || XIAOLIUREN_TIP_MATRIX[p.name]["土"];
  const picked = pickByFingerprint(fingerprint, "xlr-tip-matrix", pool);
  const xi = opts?.favorableElements?.[0];
  const xiSuffix = xi
    ? pickByFingerprint(fingerprint, "xlr-xi-tail", [
        ` 可多借【${xi}】行的人事與環境。`,
        ` 今日優先貼近【${xi}】行節奏會更順手。`,
        ` 重要安排可從【${xi}】行資源切入借力。`,
        ` 遇卡頓時，引入【${xi}】行特質的空間或夥伴最易破題。`,
        ` 搭配【${xi}】行相關的物件與行動步調，能穩住全天節拍。`,
        ` 順著【${xi}】行脈絡推進核心任務，省力又踏實。`,
      ])
    : "";
  const tip = opts?.dayMaster
    ? pickByFingerprint(fingerprint, "xlr-dm-head", [
        `${opts.dayMaster}日主今日落在「${p.name}」。${picked}${xiSuffix}`,
        `今日時盤走到「${p.name}」，對${opts.dayMaster}日主而言：${picked}${xiSuffix}`,
        `以${opts.dayMaster}日主對照今日「${p.name}」宮位：${picked}${xiSuffix}`,
        `本日「${p.name}」照臨${opts.dayMaster}日主，重點如下：${picked}${xiSuffix}`,
        `${opts.dayMaster}日主值日遇「${p.name}」，節奏建議：${picked}${xiSuffix}`,
        `今日氣場落點在「${p.name}」（${opts.dayMaster}日主）：${picked}${xiSuffix}`,
      ])
    : picked;

  return {
    dateText: taipeiDateString(now),
    lunarDateText: toTraditionalDaoistText(`農曆${lunar.getMonthInChinese()}月${lunar.getDayInChinese()} ${lunar.getTimeZhi()}時`),
    palace: p.name,
    luckLevel: p.luck,
    score: p.score,
    meaning: p.meaning,
    dailyActionTip: tip,
  };
}
