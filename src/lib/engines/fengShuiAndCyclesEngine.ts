import type {
  FengShuiAnnualPalace,
  FengShuiProfile,
  HellenisticProfection,
  NatalChartResult,
  EnglishNameNumerologyProfile,
  NumerologyProfile,
  VedicNakshatraInfo,
} from "../types";
import {
  BAZHAI_KUA_8_DB,
  FLYING_STARS_9_DB,
  HELLENISTIC_PROFECTIONS_12_DB,
  LIFE_PATH_12_DB,
  PERSONAL_YEAR_9_DB,
  VEDIC_NAKSHATRAS_27_DB,
} from "../data/fengShuiAndCyclesDB";
import { computeVedicPanchangAndD9 } from "../data/vedicPanchangDB";
import { getMahadashaAntardashaGuidance, VIMSHOTTARI_9_DASHAS_DB } from "../data/vedicDasha9DB";
import { buildFengShuiPalaceAction } from "../data/actionAndNarrativePlaybookDB";
import { ZODIAC_SIGNS } from "../utils/astroCore";
import { computeProfectionBirthdayOffset, resolveHellenisticProfectionCore } from "./classicalConstants";
import { taipeiDateParts, taipeiYear } from "../utils/taipeiTime";
import * as Astronomy from "astronomy-engine";
import { Solar } from "lunar-typescript";

/** Lahiri Chitrapaksha ayanamsa from Julian centuries, with optional nutation in longitude. */
export function computeLahiriAyanamsa(date: Date): number {
  const time = Astronomy.MakeTime(date);
  const T = time.tt / 36525;
  const mean = 23.85306 + 1.396971278 * T + 0.0003086 * T * T;
  let nutationLonDeg = 0;
  try {
    const tilt = Astronomy.e_tilt(time);
    nutationLonDeg = typeof tilt.dpsi === "number" ? tilt.dpsi / 3600 : 0;
  } catch {
    nutationLonDeg = 0;
  }
  return mean + nutationLonDeg;
}

function fractionalAgeYears(
  birthYear: number,
  birthMonth: number | undefined,
  birthDay: number | undefined,
  targetYear: number,
): number {
  const now = taipeiDateParts();
  const tMonth = targetYear === now.year ? now.month : 7;
  const tDay = targetYear === now.year ? now.day : 1;
  const bMonth = birthMonth && birthMonth >= 1 && birthMonth <= 12 ? birthMonth : 7;
  const bDay = birthDay && birthDay >= 1 && birthDay <= 31 ? birthDay : 1;
  const birthUtc = Date.UTC(birthYear, bMonth - 1, bDay);
  const targetUtc = Date.UTC(targetYear, tMonth - 1, tDay);
  return Math.max(0, (targetUtc - birthUtc) / (365.2425 * 86400000));
}

// =============================================================================
// 1. 玄空流年九宮飛星 × 個人本命八宅命卦 (Xuan Kong Flying Stars + BaZhai MingGua)
//    Data sourced from Single Source of Truth: src/lib/data/fengShuiAndCyclesDB.ts
// =============================================================================

// Lo Shu 3x3 grid display order (Traditional Feng Shui South-Top orientation -> SE, S, SW / E, C, W / NE, N, NW)
const LOSHU_GRID_DEF: { dir: FengShuiAnnualPalace["direction"]; palaceName: string; baseNum: number }[] = [
  { dir: "東南", palaceName: "巽四宮", baseNum: 4 },
  { dir: "正南", palaceName: "離九宮", baseNum: 9 },
  { dir: "西南", palaceName: "坤二宮", baseNum: 2 },
  { dir: "正東", palaceName: "震三宮", baseNum: 3 },
  { dir: "中宮", palaceName: "中五宮", baseNum: 5 },
  { dir: "正西", palaceName: "兌七宮", baseNum: 7 },
  { dir: "東北", palaceName: "艮八宮", baseNum: 8 },
  { dir: "正北", palaceName: "坎一宮", baseNum: 1 },
  { dir: "西北", palaceName: "乾六宮", baseNum: 6 },
];

function reduceToSingleDigit(n: number): number {
  let c = Math.abs(Math.floor(n));
  while (c >= 10) {
    c = String(c)
      .split("")
      .reduce((s, ch) => s + Number(ch), 0);
  }
  return c;
}

export function calculateFengShui(
  birthYear: number,
  birthMonth: number,
  birthDay: number,
  gender: "male" | "female",
  targetYear: number,
  birthHour = 12,
  birthMinute = 0
): FengShuiProfile {
  // Exact LiChun (立春) boundary for BaZhai MingGua, falling back to Feb 4 if unavailable
  let effectiveYear = birthYear;
  try {
    const birthSolar = Solar.fromYmdHms(birthYear, birthMonth, birthDay, birthHour, birthMinute, 0);
    const liChunSolar = birthSolar.getLunar().getJieQiTable()["立春"];
    if (liChunSolar) {
      const birthKey =
        Date.UTC(birthYear, birthMonth - 1, birthDay, birthHour, birthMinute, 0);
      const liChunKey = Date.UTC(
        liChunSolar.getYear(),
        liChunSolar.getMonth() - 1,
        liChunSolar.getDay(),
        liChunSolar.getHour(),
        liChunSolar.getMinute(),
        liChunSolar.getSecond()
      );
      effectiveYear = birthKey < liChunKey ? birthYear - 1 : birthYear;
    } else if (birthMonth < 2 || (birthMonth === 2 && birthDay < 4)) {
      effectiveYear = birthYear - 1;
    }
  } catch {
    if (birthMonth < 2 || (birthMonth === 2 && birthDay < 4)) {
      effectiveYear = birthYear - 1;
    }
  }
  const sumDigits = reduceToSingleDigit(
    String(effectiveYear)
      .split("")
      .reduce((s, ch) => s + Number(ch), 0)
  );
  let kua =
    gender === "male"
      ? ((11 - sumDigits - 1) % 9 + 9) % 9 + 1
      : ((sumDigits + 4 - 1) % 9 + 9) % 9 + 1;
  if (kua === 5) kua = gender === "male" ? 2 : 8;

  const meta = BAZHAI_KUA_8_DB[kua] || BAZHAI_KUA_8_DB[1];

  // Authentic Xuan Kong Annual Center Star: 1900=1, ..., 2024=3, 2025=2, 2026=1, 2027=9...
  const centerStar = ((10 - ((targetYear - 1900) % 9) - 1) % 9 + 9) % 9 + 1;

  // Forward Lo Shu flight: offset from center (5) -> palace star = ((centerStar + (baseNum - 5) - 1) % 9 + 9) % 9 + 1
  const palaces: FengShuiAnnualPalace[] = LOSHU_GRID_DEF.map((slot) => {
    const starNum = ((centerStar + (slot.baseNum - 5) - 1) % 9 + 9) % 9 + 1;
    const sm = FLYING_STARS_9_DB[starNum];
    const personalGood = meta.auspicious[slot.dir];
    const personalBad = meta.inauspicious[slot.dir];

    const isMalefic = sm.nature === "凶煞須化";
    const isAuspiciousStar = sm.nature === "大吉旺星" || sm.nature === "吉星";
    let personalMatch: FengShuiAnnualPalace["personalMatch"] = "中宮總樞";
    if (personalGood) {
      personalMatch = isMalefic
        ? "個人吉方・流年須化煞"
        : isAuspiciousStar
        ? "雙吉疊旺（年度首選）"
        : "個人吉方・流年平星";
    } else if (personalBad) {
      personalMatch = isAuspiciousStar ? "流年吉星・可借勢活用" : "雙重留意（宜靜守化煞）";
    }

    const actionMeta = buildFengShuiPalaceAction({
      starNumber: starNum,
      isCenter: slot.dir === "中宮",
      isPersonalGood: Boolean(personalGood),
      isStarMalefic: isMalefic,
      kuaName: meta.gua,
      personalLabel: personalGood?.label || personalBad?.label,
      personalDesc: personalGood?.desc || personalBad?.desc,
    });

    return {
      direction: slot.dir,
      palaceName: slot.palaceName,
      starNumber: starNum,
      starName: sm.name,
      starElement: sm.element,
      nature: sm.nature,
      theme: sm.theme,
      remedy: `${sm.remedy}｜實作佈局：${actionMeta.practicalRemedy}`,
      personalMatch,
      personalNote: actionMeta.personalNote,
    };
  });

  const bestWealthDir =
    palaces.find((p) => p.starNumber === 9)?.direction ||
    palaces.find((p) => p.starNumber === 8)?.direction ||
    "東南";
  const bestStudyDir = palaces.find((p) => p.starNumber === 4)?.direction || "正東";
  const cautionFiveDir = palaces.find((p) => p.starNumber === 5)?.direction || "正南";

  return {
    targetYear,
    kuaNumber: kua,
    kuaName: meta.gua,
    kuaElement: meta.element,
    lifeGroup: meta.group,
    kuaTrait: meta.trait,
    centerStar,
    centerStarName: FLYING_STARS_9_DB[centerStar].name,
    bestDirections: Object.entries(meta.auspicious).map(([dir, info]) => ({
      direction: dir,
      label: info.label,
      desc: info.desc,
    })),
    annualHighlights: {
      topProsperityDir: `${bestWealthDir}（九紫當運大旺方）`,
      topWealthDir: `${palaces.find((p) => p.starNumber === 8)?.direction || "正東"}（八白正財方）`,
      topStudyDir: `${bestStudyDir}（四綠文昌智慧方）`,
      avoidFiveYellowDir: `${cautionFiveDir}（五黃煞方・宜靜忌動土）`,
    },
    palaces,
  };
}

// =============================================================================
// 2. 畢達哥拉斯生命靈數 × 流年數 (Pythagorean Numerology — Master 11/22/33)
// =============================================================================

function reduceMasterNumber(n: number): number {
  let c = Math.abs(Math.floor(n));
  while (c >= 10 && c !== 11 && c !== 22 && c !== 33) {
    c = String(c)
      .split("")
      .reduce((s, ch) => s + Number(ch), 0);
  }
  return c;
}

const PINNACLE_THEMES: Record<number, string> = {
  1: "獨立開創期：靠自己打下招牌與主導權，越敢獨當一面收穫越大。",
  2: "協作結盟期：靠耐心、人脈整合與細膩溝通放大成果，切忌硬碰硬。",
  3: "表達綻放期：創意、口才、品牌曝光與社交魅力全面上揚的黃金段。",
  4: "紮根築基期：靠紀律、專業系統與穩定累積打造長線護城河。",
  5: "變動拓展期：跨界、遷移、換賽道與自由探索帶來意外突破。",
  6: "責任豐收期：家庭、團隊照顧與品質口碑帶來穩定回報與信任。",
  7: "深耕修煉期：專精研究、升級底層認知與內在定力的沉澱高光期。",
  8: "格局掌權期：商業槓桿、資源調度與財務成果顯化的收割階段。",
  9: "昇華影響期：整合過往經驗回饋眾人，格局與公眾影響力再上一階。",
  11: "靈感啟迪大師期：高頻直覺與思想影響力開啟，適合做引路人角色。",
  22: "宏圖建構大師期：將遠大願景落地為具體大型系統或長期事業的罕見週期。",
};

const CHALLENGE_LESSONS: Record<number, string> = {
  0: "全維度自由考題：沒有單一死穴，但需防止目標太散、什麼都能做反而欠聚焦。",
  1: "獨立與自信課題：練習勇敢表態與自己作主，別為了迎合他人壓抑立場。",
  2: "情緒敏感與界線課題：學習區分自己的感受與他人的情緒，避免過度內耗。",
  3: "自我表達與專注課題：別怕被看見，同時把靈感收斂成作品而非半途而廢。",
  4: "秩序與執行課題：克服拖延與厭煩細節，把好點子變成可重複的穩定流程。",
  5: "自由與自律課題：擁抱變化但守住核心底線，避免三分鐘熱度或衝動跳槽。",
  6: "完美主義與過度承擔課題：學會健康拒絕，不必把所有人的責任都攬在身上。",
  7: "信任與敞開課題：在深度思考之餘也練習信任夥伴，避免孤軍奮戰。",
  8: "權力與金錢觀課題：建立健康的資源邊界與定價自信，不卑不亢掌握主導權。",
};

const KARMIC_DEBT_META: Record<13 | 14 | 16 | 19, { title: string; lesson: string }> = {
  13: { title: "13/4 紀律重塑債", lesson: "這輩子走捷徑反而容易返工，唯有腳踏實地把基本功打透，成果才會極度穩固。" },
  14: { title: "14/5 節制自由債", lesson: "天生渴望新鮮感與自由，但關鍵考驗在於「有紀律的自由」，忌衝動過度透支。" },
  16: { title: "16/7 覺醒重構債", lesson: "人生偶有打破舊殼的轉折點，每一次放下執念與虛榮，都會換來更深厚的智慧與新生。" },
  19: { title: "19/1 獨立共贏債", lesson: "能力極強但不能只靠單打獨鬥，學會「既獨立又懂得接受幫助與分享光環」就會大成。" },
};

const PYTHAGOREAN_LETTER_MAP: Record<string, number> = {
  A: 1, J: 1, S: 1,
  B: 2, K: 2, T: 2,
  C: 3, L: 3, U: 3,
  D: 4, M: 4, V: 4,
  E: 5, N: 5, W: 5,
  F: 6, O: 6, X: 6,
  G: 7, P: 7, Y: 7,
  H: 8, Q: 8, Z: 8,
  I: 9, R: 9,
};

const PYTHAGOREAN_VOWELS = new Set(["A", "E", "I", "O", "U"]);

const NAME_NUMBER_ARCHETYPES: Record<number, { title: string; trait: string }> = {
  1: { title: "開創領袖", trait: "獨立果斷、自帶主導氣場，擅長開局破冰與建立個人品牌。" },
  2: { title: "協調共鳴", trait: "敏銳善察、重視默契與夥伴關係，適合外交整合與深度協作。" },
  3: { title: "創意表達", trait: "感染力強、思維活潑，擅長語言表達、美學創作與人群連結。" },
  4: { title: "結構築基", trait: "務實穩健、重視制度與交付品質，能把抽象構想落地為資產。" },
  5: { title: "自由變革", trait: "適應力極佳、熱愛探索跨域機會，在變動與旅行中最易遇貴人。" },
  6: { title: "守護滋養", trait: "責任感與審美力兼具，擅長凝聚團隊信任、打造有溫度的作品。" },
  7: { title: "智識洞察", trait: "追求本質與真理、邏輯與直覺並行，適合深度研究與專業顧問。" },
  8: { title: "掌舵豐盛", trait: "具備格局視野與資源調度力，適合商業營運、管理與價值放大。" },
  9: { title: "大愛圓融", trait: "胸懷寬廣、具人文同理與跨文化魅力，適合影響力與公眾志業。" },
  11: { title: "大師靈感", trait: "直覺敏銳、自帶啟發他人的高頻磁場，適合引領願景與創意編輯。" },
  22: { title: "大師建築", trait: "將宏大理想化為具體藍圖的實踐者，具長期系統化建構天賦。" },
  33: { title: "大師療癒", trait: "高度同理與奉獻精神，能透過教學、藝術或服務安定人心。" },
};

export function calculateEnglishNameNumerology(rawName?: string): EnglishNameNumerologyProfile | undefined {
  const cleaned = (rawName || "").trim();
  const letters = cleaned.toUpperCase().replace(/[^A-Z]/g, "");
  if (letters.length < 2) return undefined;

  let allSum = 0;
  let vowelSum = 0;
  let consonantSum = 0;
  for (const ch of letters) {
    const val = PYTHAGOREAN_LETTER_MAP[ch] || 0;
    allSum += val;
    if (PYTHAGOREAN_VOWELS.has(ch)) {
      vowelSum += val;
    } else {
      consonantSum += val;
    }
  }

  const expressionNumber = reduceMasterNumber(allSum || 1);
  const soulUrgeNumber = reduceMasterNumber(vowelSum || allSum || 1);
  const personalityNumber = reduceMasterNumber(consonantSum || allSum || 1);

  const expMeta = NAME_NUMBER_ARCHETYPES[expressionNumber] || NAME_NUMBER_ARCHETYPES[reduceToSingleDigit(expressionNumber)] || NAME_NUMBER_ARCHETYPES[1];
  const soulMeta = NAME_NUMBER_ARCHETYPES[soulUrgeNumber] || NAME_NUMBER_ARCHETYPES[reduceToSingleDigit(soulUrgeNumber)] || NAME_NUMBER_ARCHETYPES[1];
  const persMeta = NAME_NUMBER_ARCHETYPES[personalityNumber] || NAME_NUMBER_ARCHETYPES[reduceToSingleDigit(personalityNumber)] || NAME_NUMBER_ARCHETYPES[1];

  return {
    rawName: cleaned,
    normalizedLetters: letters,
    expressionNumber,
    expressionTitle: expMeta.title,
    expressionTrait: expMeta.trait,
    soulUrgeNumber,
    soulUrgeTitle: soulMeta.title,
    soulUrgeTrait: soulMeta.trait,
    personalityNumber,
    personalityTitle: persMeta.title,
    personalityTrait: persMeta.trait,
    summary: `英文名「${cleaned}」在畢達哥拉斯靈數中呈現「表達數 ${expressionNumber}（${expMeta.title}）」外顯動能，內在靈魂渴望為「${soulUrgeNumber}（${soulMeta.title}）」，給他人的第一印象則偏「${personalityNumber}（${persMeta.title}）」。`,
  };
}

export function calculateNumerology(
  birthDate: string,
  targetYear: number,
  englishName?: string
): NumerologyProfile {
  const [y, m, d] = birthDate.split("-").map(Number);
  const rawLife = `${y}${m}${d}`
    .split("")
    .reduce((s, ch) => s + (Number(ch) || 0), 0);
  const lifePathNumber = reduceMasterNumber(rawLife);
  const lpSingle = reduceToSingleDigit(lifePathNumber) || 1;
  const lpMeta =
    LIFE_PATH_12_DB[lifePathNumber] ||
    LIFE_PATH_12_DB[lpSingle] ||
    LIFE_PATH_12_DB[1];

  const rawPY = `${targetYear}${m}${d}`
    .split("")
    .reduce((s, ch) => s + (Number(ch) || 0), 0);
  const personalYearNumber = reduceToSingleDigit(rawPY) || 9;
  const pyMeta = PERSONAL_YEAR_9_DB[personalYearNumber] || PERSONAL_YEAR_9_DB[1];

  const curMonth = taipeiDateParts().month;
  const personalMonthNumber = reduceToSingleDigit(personalYearNumber + curMonth) || 9;

  // Authentic Pythagorean Four Pinnacles & Four Challenges (ref: gr8monk3ys/numerology)
  const mRed = reduceToSingleDigit(m);
  const dRed = reduceToSingleDigit(d);
  const yRed = reduceToSingleDigit(y);

  const p1End = 36 - lpSingle;
  const p2End = p1End + 9;
  const p3End = p2End + 9;
  const age = Math.max(0, targetYear - y);

  const p1Num = reduceMasterNumber(mRed + dRed);
  const p2Num = reduceMasterNumber(dRed + yRed);
  const p3Num = reduceMasterNumber(reduceToSingleDigit(p1Num) + reduceToSingleDigit(p2Num));
  const p4Num = reduceMasterNumber(mRed + yRed);

  const stages = [
    { stage: 1, range: `0–${p1End} 歲`, active: age <= p1End },
    { stage: 2, range: `${p1End + 1}–${p2End} 歲`, active: age > p1End && age <= p2End },
    { stage: 3, range: `${p2End + 1}–${p3End} 歲`, active: age > p2End && age <= p3End },
    { stage: 4, range: `${p3End + 1} 歲以後`, active: age > p3End },
  ];

  const pNums = [p1Num, p2Num, p3Num, p4Num];
  const pinnacles = stages.map((st, i) => ({
    stage: st.stage,
    number: pNums[i],
    ageRange: st.range,
    theme: PINNACLE_THEMES[pNums[i]] || PINNACLE_THEMES[reduceToSingleDigit(pNums[i])] || PINNACLE_THEMES[1],
    isCurrent: st.active,
  }));

  const c1 = Math.abs(mRed - dRed);
  const c2 = Math.abs(dRed - yRed);
  const c3 = Math.abs(c1 - c2);
  const c4 = Math.abs(mRed - yRed);
  const cNums = [c1, c2, c3, c4];
  const challenges = stages.map((st, i) => ({
    stage: st.stage,
    number: cNums[i],
    ageRange: st.range,
    lesson: CHALLENGE_LESSONS[cNums[i]] || CHALLENGE_LESSONS[0],
    isCurrent: st.active,
  }));

  // Karmic Debt detection (13, 14, 16, 19 in birth day or unreduced life path sum)
  const debtSet = new Set<13 | 14 | 16 | 19>();
  for (const val of [d, rawLife]) {
    if (val === 13 || val === 14 || val === 16 || val === 19) {
      debtSet.add(val);
    }
  }
  const karmicDebtNumbers = Array.from(debtSet).map((n) => ({
    number: n,
    title: KARMIC_DEBT_META[n].title,
    lesson: KARMIC_DEBT_META[n].lesson,
  }));

  return {
    lifePathNumber,
    lifePathTitle: lpMeta.title,
    lifePathTrait: lpMeta.trait,
    lifePathAdvice: lpMeta.advice,
    personalYearNumber,
    personalYearTheme: pyMeta.theme,
    personalYearGuide: pyMeta.guide,
    personalMonthNumber,
    karmicDebtNumbers,
    pinnacles,
    challenges,
    englishNameNumerology: calculateEnglishNameNumerology(englishName),
  };
}

// =============================================================================
// 3. 古典希臘占星歲運推進法 (Hellenistic Annual Profections)
//    & 印度占星 27 月宿 (Vedic Jyotish Nakshatra via Lahiri Ayanamsa)
// =============================================================================



const CLASSICAL_RULER: Record<string, string> = {
  牡羊座: "火星（行動開創）",
  金牛座: "金星（財富美感）",
  雙子座: "水星（溝通思維）",
  巨蟹座: "月亮（情感根基）",
  獅子座: "太陽（自我舞台）",
  處女座: "水星（精細執行）",
  天秤座: "金星（關係協商）",
  天蠍座: "火星（深度轉化）",
  射手座: "木星（遠景擴張）",
  摩羯座: "土星（結構擔當）",
  水瓶座: "土星（系統創新）",
  雙魚座: "木星（靈感慈悲）",
};



const HOUSE_ARENA_LABEL: Record<number, string> = {
  1: "個人形象與主動開創", 2: "現金流、收入與定價權", 3: "溝通寫作、學習與短程合作",
  4: "居家房產、內在安全感與根基", 5: "創意作品、戀愛與自我表現", 6: "日常工作流程、團隊執行與健康",
  7: "一對一合夥、伴侶與關鍵客戶", 8: "共同資源、深度合作與風險重整", 9: "跨界進修、海外遠景與出版傳播",
  10: "事業地位、名聲頭銜與對外成果", 11: "社群人脈、圈層槓桿與長遠願景", 12: "幕後籌備、身心修復與隱形貴人",
};

export function calculateAnnualProfection(
  birthYear: number,
  targetYear: number,
  ascendantSign: string,
  natalChart?: NatalChartResult,
  birthMonth?: number,
  birthDay?: number
): HellenisticProfection {
  const birthdayOffset = computeProfectionBirthdayOffset(targetYear, birthMonth, birthDay);
  const core = resolveHellenisticProfectionCore(targetYear - birthYear + birthdayOffset, ascendantSign);
  const { age, activatedHouse, profectedSign, lordPlanetKey } = core;
  const timeLord = CLASSICAL_RULER[profectedSign] || core.timeLordZh;
  const info = HELLENISTIC_PROFECTIONS_12_DB[activatedHouse] || HELLENISTIC_PROFECTIONS_12_DB[1];

  const lordPlanet = natalChart?.planets?.find((p) => p.key.toLowerCase() === lordPlanetKey);
  const lordNatalHouse = lordPlanet?.house;
  const lordNatalSign = lordPlanet?.sign;
  const lordActivationAdvice = lordPlanet
    ? `你的年度主星「${lordPlanet.name}」在本命盤落於第 ${lordPlanet.house} 宮（${lordPlanet.sign}，${lordPlanet.degreeInSign.toFixed(1)}°），代表今年第 ${activatedHouse} 宮的主軸，實際上會透過「第 ${lordPlanet.house} 宮・${HOUSE_ARENA_LABEL[lordPlanet.house] || "核心場域"}」具體兌現。`
    : undefined;

  return {
    age,
    activatedHouse,
    profectedSign,
    timeLord,
    theme: info.theme,
    plainGuide: info.plain,
    lordPlanetKey,
    lordNatalHouse,
    lordNatalSign,
    lordActivationAdvice,
  };
}

const VIMSHOTTARI_SEQ: { ruler: string; years: number; theme: string }[] = [
  { ruler: "計都 (Ketu)", years: 7, theme: "斷捨離舊殼、精煉內在專業與直覺覺醒" },
  { ruler: "金星 (Venus)", years: 20, theme: "美感變現、人際貴人、感情與物質豐盛" },
  { ruler: "太陽 (Sun)", years: 6, theme: "個人權威確立、站上主舞台與領導擔當" },
  { ruler: "月亮 (Moon)", years: 10, theme: "情緒滋養、居家根基、大眾共鳴與口碑累積" },
  { ruler: "火星 (Mars)", years: 7, theme: "強勢破局、行動力爆發與開疆闢土" },
  { ruler: "羅睺 (Rahu)", years: 18, theme: "跨界放大、非典型機會與世俗野心衝刺" },
  { ruler: "木星 (Jupiter)", years: 16, theme: "格局擴張、財智雙收、貴人提攜與長線複利" },
  { ruler: "土星 (Saturn)", years: 19, theme: "結構考驗、紀律築基與厚積薄發的長跑" },
  { ruler: "水星 (Mercury)", years: 17, theme: "商業思維、溝通談判、學習升級與多元變現" },
];

function computeVimshottariDasha(
  nakIdx: number,
  offsetInNak: number,
  nakSpan: number,
  birthYear: number,
  targetYear: number,
  birthMonth?: number,
  birthDay?: number,
): VedicNakshatraInfo["vimshottari"] {
  const startSeqIdx = nakIdx % 9;
  const remainingFrac = Math.max(0.01, Math.min(0.999, 1 - offsetInNak / nakSpan));
  const targetAge = fractionalAgeYears(birthYear, birthMonth, birthDay, targetYear);

  let cursorAge = 0;
  let mahaIdx = startSeqIdx;
  let mahaStart = 0;
  let mahaEnd = VIMSHOTTARI_SEQ[startSeqIdx].years * remainingFrac;

  for (let step = 0; step < 18; step++) {
    const seqIdx = (startSeqIdx + step) % 9;
    const dur = step === 0 ? VIMSHOTTARI_SEQ[seqIdx].years * remainingFrac : VIMSHOTTARI_SEQ[seqIdx].years;
    if (targetAge <= cursorAge + dur || step === 17) {
      mahaIdx = seqIdx;
      mahaStart = cursorAge;
      mahaEnd = cursorAge + dur;
      break;
    }
    cursorAge += dur;
  }

  const maha = VIMSHOTTARI_SEQ[mahaIdx];
  // Compute Antardasha (Bhukti) inside the full Mahadasha window
  const fullMahaStart = mahaEnd - maha.years;
  let antarCursor = fullMahaStart;
  let antar = maha;
  let antarStart = fullMahaStart;
  let antarEnd = mahaEnd;

  for (let aStep = 0; aStep < 9; aStep++) {
    const aIdx = (mahaIdx + aStep) % 9;
    const aObj = VIMSHOTTARI_SEQ[aIdx];
    const aDur = (maha.years * aObj.years) / 120;
    if (targetAge <= antarCursor + aDur || aStep === 8) {
      antar = aObj;
      antarStart = antarCursor;
      antarEnd = antarCursor + aDur;
      break;
    }
    antarCursor += aDur;
  }

  const fmtYr = (a: number) => `${Math.round(birthYear + a)}年`;
  return {
    mahadashaRuler: maha.ruler,
    mahadashaPeriod: `${fmtYr(Math.max(0, mahaStart))}–${fmtYr(mahaEnd)}`,
    mahadashaTheme: maha.theme,
    antardashaRuler: antar.ruler,
    antardashaPeriod: `${fmtYr(Math.max(0, antarStart))}–${fmtYr(antarEnd)}`,
    antardashaTheme: antar.theme,
    combinedAdvice: `${targetYear} 年正處「${maha.ruler}大運 × ${antar.ruler}次運」：大背景聚焦「${maha.theme}」，今年具體引爆點則落在「${antar.theme}」，順著這兩股星曜節奏排兵布陣最省力。`,
    antarGuidance: (() => {
      const mahaCanon = VIMSHOTTARI_9_DASHAS_DB.find((d) => maha.ruler.includes(d.sanskrit) || maha.ruler.includes(d.nameZh.slice(0, 2)) || d.nameZh.includes(maha.ruler) || d.sanskrit === maha.ruler);
      const antarCanon = VIMSHOTTARI_9_DASHAS_DB.find((d) => antar.ruler.includes(d.sanskrit) || antar.ruler.includes(d.nameZh.slice(0, 2)) || d.nameZh.includes(antar.ruler) || d.sanskrit === antar.ruler);
      if (!mahaCanon || !antarCanon) return undefined;
      const hit = getMahadashaAntardashaGuidance(mahaCanon.id, antarCanon.id);
      return hit ? { title: hit.title, guidance: hit.guidance, citation: hit.citation } : undefined;
    })(),
  };
}

export function calculateVedicNakshatra(
  natalChart: NatalChartResult,
  birthYear: number,
  targetYear: number = taipeiYear(),
  birthMonth?: number,
  birthDay?: number,
): VedicNakshatraInfo {
  const sunPos = natalChart.planets.find((p) => p.key.toLowerCase() === "sun");
  const moonPos = natalChart.planets.find((p) => p.key.toLowerCase() === "moon");
  const tropicalSunLon = sunPos?.longitude ?? 0;
  const tropicalMoonLon = moonPos?.longitude ?? 0;
  const birthEpoch = new Date(Date.UTC(birthYear, (birthMonth ?? 7) - 1, birthDay ?? 1, 4, 0, 0));
  const ayanamsa = computeLahiriAyanamsa(birthEpoch);
  const targetEpoch = new Date(Date.UTC(targetYear, 6, 1, 4, 0, 0));
  const transitAyanamsa = computeLahiriAyanamsa(targetEpoch);
  const siderealLon = ((tropicalMoonLon - ayanamsa) % 360 + 360) % 360;

  const span = 360 / 27; // 13.333333°
  const idx = Math.floor(siderealLon / span) % 27;
  const offsetInNak = siderealLon - idx * span;
  const pada = (Math.floor(offsetInNak / (span / 4)) % 4) + 1;
  const meta = VEDIC_NAKSHATRAS_27_DB[idx] || VEDIC_NAKSHATRAS_27_DB[0];

  // Derive live tropical Saturn longitude from liveTransits when available for Sade Sati check
  const liveSaturn = natalChart.liveTransits?.skyPositions?.find((p) => p.key.toLowerCase() === "saturn");
  const liveSaturnSignIdx = liveSaturn ? (ZODIAC_SIGNS as readonly string[]).indexOf(liveSaturn.sign) : -1;
  const transitTropicalSaturnDeg =
    liveSaturn && liveSaturnSignIdx >= 0 ? liveSaturnSignIdx * 30 + liveSaturn.degree : undefined;

  const deep = computeVedicPanchangAndD9({
    tropicalSunDeg: tropicalSunLon,
    tropicalMoonDeg: tropicalMoonLon,
    ayanamsa,
    transitTropicalSaturnDeg,
    transitAyanamsa,
  });

  return {
    index: idx + 1,
    nameZh: meta.nameZh,
    nameEn: meta.nameEn,
    pada,
    siderealMoonDeg: Number(siderealLon.toFixed(1)),
    ruler: meta.ruler,
    gift: meta.gift,
    panchang: {
      tithiIndex: deep.tithi.index,
      tithiNameZh: deep.tithi.nameZh,
      tithiSanskrit: deep.tithi.sanskrit,
      paksha: deep.tithi.paksha,
      tithiGroup: deep.tithi.group,
      tithiRuler: deep.tithi.ruler,
      tithiEssence: deep.tithi.essence,
      yogaIndex: deep.yoga.index,
      yogaNameZh: deep.yoga.nameZh,
      yogaSanskrit: deep.yoga.sanskrit,
      yogaQuality: deep.yoga.quality,
      yogaEssence: deep.yoga.essence,
    },
    navamshaMoon: {
      signZh: deep.navamshaMoon.signZh,
      sanskrit: deep.navamshaMoon.sanskrit,
      dharmaTheme: deep.navamshaMoon.dharmaTheme,
      relationshipStyle: deep.navamshaMoon.relationshipStyle,
    },
    sadeSati: deep.sadeSati,
    vimshottari: computeVimshottariDasha(idx, offsetInNak, span, birthYear, targetYear, birthMonth, birthDay),
  };
}
