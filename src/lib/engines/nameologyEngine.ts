import { Solar } from "lunar-typescript";
import { toTraditionalDaoistText } from "../data/daoistMetaphysicsDB";
import { composeNameologyAdvice, composeNameologyBaziSummary } from "../data/multiPageNarrativeDB";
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
import { fnv1a32 } from "../utils/mathCore";
import { taipeiDateParts, taipeiDateString } from "../utils/taipeiTime";
import {
  AMBIGUOUS_SIMPLIFIED_MAP,
  get81Numerology,
  KANGXI_CHAR_DB,
  SIMPLIFIED_TO_TRADITIONAL_NAME_MAP,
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
    ({ char, tradChar, convertedFromSimplified, strokes, element, strokeElement, elementBasis, note }) => ({
      char,
      tradChar,
      convertedFromSimplified,
      strokes,
      element,
      strokeElement,
      elementBasis,
      note,
    })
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
  const baziMatchSummary = composeNameologyBaziSummary({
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
  const personalizedTips = [
    p.tip,
    opts?.dayMaster
      ? `${opts.dayMaster}日主今天落在「${p.name}」。${p.tip}`
      : p.tip,
    opts?.favorableElements?.[0]
      ? `今日「${p.name}」節奏裡，可多借【${opts.favorableElements[0]}】行的人事與環境。${p.tip}`
      : p.tip,
    `把今天的「${p.name}」當成節拍器：${p.tip}`,
  ];
  const tip = personalizedTips[fnv1a32(`${fingerprint}|xlr-tip`) % personalizedTips.length] || p.tip;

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
