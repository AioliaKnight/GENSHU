import { computeAngularSeparationDeg } from "@/lib/engines/classicalConstants";
/**
 * Western Astrology Deep Classical & Modern Analysis Engine
 *
 * Synthesizes open-source GitHub astrology engines:
 * - mdnm/kaabalah (dignity.ts, reception.ts, lots.ts, firdaria.ts — Essential Dignities,
 *   Mutual Reception, Hellenistic Lots, Firdaria Planetary Periods, Planetary Joys)
 * - g-battaglia/kerykeion (Hemisphere/Quadrant emphasis, Lunar Phase, Aspect geometry)
 * - katelouie/stellium (Traditional Diurnal/Nocturnal Sect, Benefic/Malefic of Sect)
 * - 0xStarcat/circular-natal-horoscope-js & AstroChart (Aspect Matrix & Stellium/Pattern detection)
 */

import type { AntisciaPair, HouseSystemMeta, NatalAspect, NatalChartResult, NatalPlanetPosition } from "../types";
import { ZODIACAL_RELEASING_12_SIGNS_DB, type ZodiacalReleasingSignCanon } from "../data/hellenisticZodiacalReleasingDB";
import { getZodiacEditorial } from "../data/editorialCommentaryDB";
import {
  composeAstroChartRulerSummary,
  composeAstroLunarInsight,
  composeAstroSectSummary,
  composeMutualReceptionInsight,
} from "../data/multiPageNarrativeDB";
import {
  CHART_RULER_HOUSE_DESC,
  describeArabicLotDetailed,
  describeMidheavenCareerTrack,
  describeWeakDignityCareerRisk,
} from "../data/astroLotsAndHousesDB";
import { norm360 } from "../utils/astroCore";
import { CAREER_BRIDGE_VARIANTS, COMMENTARY_OPENERS, pickDignityComment } from "../data/astroPlainReadingDB";

export type TraditionalPlanetKey =
  | "Sun"
  | "Moon"
  | "Mercury"
  | "Venus"
  | "Mars"
  | "Jupiter"
  | "Saturn";

const ZODIAC_ORDER = [
  "牡羊座",
  "金牛座",
  "雙子座",
  "巨蟹座",
  "獅子座",
  "處女座",
  "天秤座",
  "天蠍座",
  "射手座",
  "摩羯座",
  "水瓶座",
  "雙魚座",
] as const;

const ZODIAC_SYMBOLS = [
  "♈\uFE0E",
  "♉\uFE0E",
  "♊\uFE0E",
  "♋\uFE0E",
  "♌\uFE0E",
  "♍\uFE0E",
  "♎\uFE0E",
  "♏\uFE0E",
  "♐\uFE0E",
  "♑\uFE0E",
  "♒\uFE0E",
  "♓\uFE0E",
] as const;
const ZODIAC_ELEMENTS: ("火" | "土" | "風" | "水")[] = [
  "火", "土", "風", "水", "火", "土", "風", "水", "火", "土", "風", "水",
];

export const PLANET_ZH_NAME: Record<string, string> = {
  Sun: "太陽",
  Moon: "月亮",
  Mercury: "水星",
  Venus: "金星",
  Mars: "火星",
  Jupiter: "木星",
  Saturn: "土星",
  Uranus: "天王星",
  Neptune: "海王星",
  Pluto: "冥王星",
  NorthNode: "北交點",
  SouthNode: "南交點",
};

export const PLANET_SYMBOL: Record<string, string> = {
  Sun: "☉",
  Moon: "☽",
  Mercury: "☿",
  Venus: "♀\uFE0E",
  Mars: "♂\uFE0E",
  Jupiter: "♃",
  Saturn: "♄",
  Uranus: "♅",
  Neptune: "♆",
  Pluto: "♇",
  NorthNode: "☊",
  SouthNode: "☋",
};

// Traditional 7-planet Domicile Rulers (mdnm/kaabalah dignity.ts)
export const TRADITIONAL_RULER_BY_SIGN: Record<string, TraditionalPlanetKey> = {
  牡羊座: "Mars",
  金牛座: "Venus",
  雙子座: "Mercury",
  巨蟹座: "Moon",
  獅子座: "Sun",
  處女座: "Mercury",
  天秤座: "Venus",
  天蠍座: "Mars",
  射手座: "Jupiter",
  摩羯座: "Saturn",
  水瓶座: "Saturn",
  雙魚座: "Jupiter",
};

// Traditional Exaltation Signs
const EXALTATION_SIGN: Record<TraditionalPlanetKey, string> = {
  Sun: "牡羊座",
  Moon: "金牛座",
  Mercury: "處女座",
  Venus: "雙魚座",
  Mars: "摩羯座",
  Jupiter: "巨蟹座",
  Saturn: "天秤座",
};

// Dorothean Triplicity Rulers (Day / Night)
const TRIPLICITY_RULERS: Record<"火" | "土" | "風" | "水", { day: TraditionalPlanetKey; night: TraditionalPlanetKey; part: TraditionalPlanetKey }> = {
  火: { day: "Sun", night: "Jupiter", part: "Saturn" },
  土: { day: "Venus", night: "Moon", part: "Mars" },
  風: { day: "Saturn", night: "Mercury", part: "Jupiter" },
  水: { day: "Venus", night: "Mars", part: "Moon" },
};

// Hellenistic Planetary Joys (House where each planet rejoices)
const PLANETARY_JOY_HOUSE: Record<TraditionalPlanetKey, number> = {
  Mercury: 1,
  Moon: 3,
  Venus: 5,
  Mars: 6,
  Sun: 9,
  Jupiter: 11,
  Saturn: 12,
};


function oppositeSign(sign: string): string {
  const idx = ZODIAC_ORDER.indexOf(sign as (typeof ZODIAC_ORDER)[number]);
  if (idx < 0) return sign;
  return ZODIAC_ORDER[(idx + 6) % 12];
}

function lonToSignData(lon: number, ascSignIdx: number) {
  const n = norm360(lon);
  const idx = Math.floor(n / 30);
  const degree = Math.round((n % 30) * 10) / 10;
  const house = ((idx - ascSignIdx + 12) % 12) + 1;
  return {
    longitude: Math.round(n * 100) / 100,
    sign: ZODIAC_ORDER[idx],
    symbol: ZODIAC_SYMBOLS[idx],
    element: ZODIAC_ELEMENTS[idx],
    degree,
    house,
  };
}

export interface PlanetDignityReport {
  key: TraditionalPlanetKey;
  name: string;
  symbol: string;
  sign: string;
  house: number;
  statusTag: "入廟" | "旺相" | "三分" | "遊走" | "失勢" | "落陷";
  score: number;
  inSect: boolean;
  sectLabel: string;
  inJoy: boolean;
  dispositor: TraditionalPlanetKey;
  plainComment: string;
}

export interface SolarConditionItem {
  planet: string;
  name: string;
  symbol: string;
  distanceDeg: number;
  status: "日心 Cazimi" | "焦傷 Combust" | "焦傷・在車中" | "日光下" | "離日清朗";
  severity: "peak" | "caution" | "mild" | "clear";
  insight: string;
}

export interface MutualReceptionItem {
  planetA: TraditionalPlanetKey;
  planetB: TraditionalPlanetKey;
  label: string;
  insight: string;
}

export interface ArabicLotPoint {
  key: "fortune" | "spirit" | "eros" | "necessity";
  name: string;
  symbol: string;
  formula: string;
  longitude: number;
  sign: string;
  signSymbol: string;
  degree: number;
  house: number;
  meaning: string;
}

export interface ChartPatternItem {
  type: "大三角 Grand Trine" | "T 三角 T-Square" | "大十字 Grand Cross" | "群星聚焦 Stellium";
  planets: string[];
  tone: "harmony" | "tension" | "focus";
  headline: string;
  advice: string;
}

export interface FirdariaPeriodItem {
  planet: string;
  zhName: string;
  symbol: string;
  startAge: number;
  endAge: number;
  years: number;
  isCurrent: boolean;
  theme: string;
}

export interface AstroDeepAnalysis {
  sect: {
    type: "diurnal" | "nocturnal";
    label: string;
    sectLight: string;
    beneficOfSect: string;
    maleficContrary: string;
    sunAltitudeDeg?: number;
    sectSource: "astronomical_altitude" | "house_fallback";
    summary: string;
  };
  antiscia?: AntisciaPair[];
  houseSystemMeta?: HouseSystemMeta;
  chartRuler: {
    planetKey: TraditionalPlanetKey;
    planetName: string;
    sign: string;
    house: number;
    dignityTag: string;
    summary: string;
  };
  lunarPhase: {
    angle: number;
    name: string;
    archetype: string;
    insight: string;
  };
  hemispheres: {
    eastPct: number;
    westPct: number;
    southPct: number;
    northPct: number;
    verdict: string;
  };
  dignities: PlanetDignityReport[];
  dignityMap: Record<string, PlanetDignityReport>;
  finalDispositor: string | null;
  mutualReceptions: MutualReceptionItem[];
  solarConditions: SolarConditionItem[];
  lots: ArabicLotPoint[];
  patterns: ChartPatternItem[];
  firdaria: {
    sectLabel: string;
    currentMajor: FirdariaPeriodItem;
    currentSub: { planet: string; zhName: string; symbol: string } | null;
    timeline: FirdariaPeriodItem[];
  };
  masterCommentary: {
    archetypeHeadline: string;
    coreIdentity: string;
    careerAndWealth: string;
    tensionAndBreakthrough: string;
    timingGuidance: string;
  };
}

const FIRDARIA_THEMES: Record<string, string> = {
  Sun: "主權確立、名聲曝光、站上核心舞台與自信擴張期",
  Venus: "人際貴人、審美創意、情感滋養與資源變現和諧期",
  Mercury: "學習升級、溝通談判、寫作研發與商業敏捷拓展期",
  Moon: "內在安頓、家庭根基、大眾共鳴與直覺敏銳期",
  Saturn: "結構鍛造、長線護城河建立、責任承擔與去蕪存菁期",
  Jupiter: "格局放大、跨界遠行、導師提攜與豐盛機會擴張期",
  Mars: "果斷破局、競爭突圍、執行爆發與勇氣試煉期",
  NorthNode: "命運加速、走出舒適圈與關鍵際遇轉折期",
  SouthNode: "斷捨離沉澱、舊課題收尾與向內提純智慧期",
};

const DAY_FIRDARIA: { planet: string; years: number }[] = [
  { planet: "Sun", years: 10 },
  { planet: "Venus", years: 8 },
  { planet: "Mercury", years: 13 },
  { planet: "Moon", years: 9 },
  { planet: "Saturn", years: 11 },
  { planet: "Jupiter", years: 12 },
  { planet: "Mars", years: 7 },
  { planet: "NorthNode", years: 3 },
  { planet: "SouthNode", years: 2 },
];

const NIGHT_FIRDARIA: { planet: string; years: number }[] = [
  { planet: "Moon", years: 9 },
  { planet: "Saturn", years: 11 },
  { planet: "Jupiter", years: 12 },
  { planet: "Mars", years: 7 },
  { planet: "NorthNode", years: 3 },
  { planet: "SouthNode", years: 2 },
  { planet: "Sun", years: 10 },
  { planet: "Venus", years: 8 },
  { planet: "Mercury", years: 13 },
];

const CHALDEAN_SUB_ORDER = ["Sun", "Venus", "Mercury", "Moon", "Saturn", "Jupiter", "Mars"];

function computeLunarPhase(sunLon: number, moonLon: number, seed: string) {
  const angle = Math.round(norm360(moonLon - sunLon) * 10) / 10;
  const pick = (name: string, archetype: string) => ({
    angle,
    name,
    archetype,
    insight: composeAstroLunarInsight(seed, name),
  });
  if (angle < 45) return pick("新月相（New Moon）", "原初開創者");
  if (angle < 90) return pick("眉月相（Crescent）", "破土建構者");
  if (angle < 135) return pick("上弦月（First Quarter）", "危機行動家");
  if (angle < 180) return pick("盈凸月（Gibbous）", "精煉分析師");
  if (angle < 225) return pick("滿月相（Full Moon）", "關係與視野放大鏡");
  if (angle < 270) return pick("虧凸月（Disseminating）", "智慧傳播者");
  if (angle < 315) return pick("下弦月（Last Quarter）", "體制革新者");
  return pick("殘月相（Balsamic）", "深層預見者");
}

export function buildAstroDeepAnalysis(
  chart: NatalChartResult,
  currentAge = 30
): AstroDeepAnalysis {
  const ascIdx = Math.max(0, ZODIAC_ORDER.indexOf(chart.ascendantSign as (typeof ZODIAC_ORDER)[number]));
  const ascLon = norm360(ascIdx * 30 + chart.ascendantDegree);

  const planetByKey = new Map<string, NatalPlanetPosition>();
  for (const p of chart.planets) planetByKey.set(p.key, p);

  const sun = planetByKey.get("Sun") || chart.planets[0];
  const moon = planetByKey.get("Moon") || chart.planets[1];
  const venus = planetByKey.get("Venus");

  const astroSeed = `${chart.sunSign}|${chart.moonSign}|${chart.ascendantSign}|${Math.round(sun.longitude)}|${Math.round(moon.longitude)}`;

  // 1. Hellenistic Sect — True Astronomical Sun Altitude (>= 0° above horizon)
  // prevents polar/high-latitude misclassification; falls back to Whole-Sign houses 7-12 if unavailable.
  const hasAltitude = typeof chart.sunAltitudeDeg === "number" && Number.isFinite(chart.sunAltitudeDeg);
  const isDiurnal = hasAltitude
    ? (chart.sunAltitudeDeg as number) >= 0
    : sun.house >= 7 && sun.house <= 12;
  const sectSource: "astronomical_altitude" | "house_fallback" = hasAltitude
    ? "astronomical_altitude"
    : "house_fallback";
  const sect = isDiurnal
    ? {
        type: "diurnal" as const,
        label: "日生盤（Diurnal Sect · 太陽在地平線上方）",
        sectLight: "☉ 太陽（主導光體）",
        beneficOfSect: "♃ 木星（最順遂大吉星）",
        maleficContrary: "♂ 火星（較易過熱須疏導）",
        sunAltitudeDeg: chart.sunAltitudeDeg,
        sectSource,
        summary: composeAstroSectSummary({
          seed: astroSeed,
          isDiurnal: true,
          sunSign: chart.sunSign,
          sunHouse: sun.house,
          moonSign: chart.moonSign,
        }),
      }
    : {
        type: "nocturnal" as const,
        label: "夜生盤（Nocturnal Sect · 太陽在地平線下方）",
        sectLight: "☽ 月亮（主導光體）",
        beneficOfSect: "♀ 金星（最順遂和諧吉星）",
        maleficContrary: "♄ 土星（壓力考驗感較強）",
        sunAltitudeDeg: chart.sunAltitudeDeg,
        sectSource,
        summary: composeAstroSectSummary({
          seed: astroSeed,
          isDiurnal: false,
          sunSign: chart.sunSign,
          sunHouse: sun.house,
          moonSign: chart.moonSign,
        }),
      };

  // 2. Essential Dignities, Sect Condition & Planetary Joys for 7 Traditional Planets
  const tradKeys: TraditionalPlanetKey[] = [
    "Sun",
    "Moon",
    "Mercury",
    "Venus",
    "Mars",
    "Jupiter",
    "Saturn",
  ];

  const dignities: PlanetDignityReport[] = tradKeys.map((k) => {
    const p = planetByKey.get(k);
    const sign = p?.sign || "牡羊座";
    const house = p?.house || 1;
    const el = p?.signElement || "火";
    const ruler = TRADITIONAL_RULER_BY_SIGN[sign] || "Sun";
    const exaltSign = EXALTATION_SIGN[k];
    const fallSign = oppositeSign(exaltSign);
    const isDomicile = ruler === k;
    const isExalt = sign === exaltSign;
    const isDetriment =
      Object.entries(TRADITIONAL_RULER_BY_SIGN).some(
        ([s, r]) => r === k && oppositeSign(s) === sign
      );
    const isFall = sign === fallSign;
    const trip = TRIPLICITY_RULERS[el];
    const isTriplicity =
      (isDiurnal && trip.day === k) || (!isDiurnal && trip.night === k) || trip.part === k;

    let statusTag: PlanetDignityReport["statusTag"] = "遊走";
    let score = 0;
    if (isDomicile) {
      statusTag = "入廟";
      score += 5;
    } else if (isExalt) {
      statusTag = "旺相";
      score += 4;
    } else if (isDetriment) {
      statusTag = "失勢";
      score -= 5;
    } else if (isFall) {
      statusTag = "落陷";
      score -= 4;
    } else if (isTriplicity) {
      statusTag = "三分";
      score += 3;
    }
    if (isTriplicity && (isDomicile || isExalt)) score += 2;

    const inJoy = PLANETARY_JOY_HOUSE[k] === house;
    if (inJoy) score += 2;

    const inSect =
      k === "Mercury"
        ? true
        : isDiurnal
        ? k === "Sun" || k === "Jupiter" || k === "Saturn"
        : k === "Moon" || k === "Venus" || k === "Mars";

    const sectLabel = k === "Mercury" ? "中性雙棲" : inSect ? "得時順流" : "逆時磨練";

    const plainComment = pickDignityComment(
      statusTag,
      PLANET_ZH_NAME[ruler],
      k.charCodeAt(0) + house + ZODIAC_ORDER.indexOf(sign as (typeof ZODIAC_ORDER)[number]),
      inJoy
    );

    return {
      key: k,
      name: PLANET_ZH_NAME[k],
      symbol: PLANET_SYMBOL[k],
      sign,
      house,
      statusTag,
      score,
      inSect,
      sectLabel,
      inJoy,
      dispositor: ruler,
      plainComment,
    };
  });

  const dignityMap: Record<string, PlanetDignityReport> = Object.fromEntries(
    dignities.map((d) => [d.key, d])
  );

  // 3. Final Dispositor & Mutual Receptions (mdnm/kaabalah reception.ts)
  const mutualReceptions: MutualReceptionItem[] = [];
  for (let i = 0; i < dignities.length; i++) {
    for (let j = i + 1; j < dignities.length; j++) {
      const a = dignities[i];
      const b = dignities[j];
      if (a.dispositor === b.key && b.dispositor === a.key) {
        mutualReceptions.push({
          planetA: a.key,
          planetB: b.key,
          label: `${a.symbol}${a.name} ⇄ ${b.symbol}${b.name}（入廟互容）`,
          insight: composeMutualReceptionInsight({ seed: astroSeed, nameA: a.name, houseA: a.house, nameB: b.name, houseB: b.house }),
        });
      }
    }
  }

  const domicilePlanets = dignities.filter((d) => d.statusTag === "入廟");
  let finalDispositor: string | null = null;
  if (domicilePlanets.length === 1) {
    finalDispositor = `${domicilePlanets[0].symbol}${domicilePlanets[0].name}（落${domicilePlanets[0].sign}・第${domicilePlanets[0].house}宮）`;
  } else if (domicilePlanets.length > 1) {
    finalDispositor = domicilePlanets.map((d) => `${d.symbol}${d.name}`).join(" × ") + "（雙核心主導）";
  }

  // 4. Chart Ruler (Ascendant Traditional Ruler)
  const chartRulerKey = TRADITIONAL_RULER_BY_SIGN[chart.ascendantSign] || "Mars";
  const crRep = dignityMap[chartRulerKey];
  const chartRulerHouse = crRep?.house || 1;
  const chartRuler = {
    planetKey: chartRulerKey,
    planetName: `${PLANET_SYMBOL[chartRulerKey]}${PLANET_ZH_NAME[chartRulerKey]}`,
    sign: crRep?.sign || chart.ascendantSign,
    house: chartRulerHouse,
    dignityTag: crRep?.statusTag || "遊走",
    summary: composeAstroChartRulerSummary({ seed: astroSeed, ascendantSign: chart.ascendantSign, rulerZh: PLANET_ZH_NAME[chartRulerKey], rulerSign: crRep?.sign || chart.ascendantSign, dignityTag: crRep?.statusTag || "遊走", sectLabel: crRep?.sectLabel || "中性", houseDesc: CHART_RULER_HOUSE_DESC[chartRulerHouse] || "" }),
  };

  // 5. Hellenistic Lots / Arabic Parts (mdnm/kaabalah lots.ts + stellium)
  const fortuneLon = isDiurnal
    ? norm360(ascLon + moon.longitude - sun.longitude)
    : norm360(ascLon + sun.longitude - moon.longitude);
  const spiritLon = isDiurnal
    ? norm360(ascLon + sun.longitude - moon.longitude)
    : norm360(ascLon + moon.longitude - sun.longitude);
  const venusLon = venus ? venus.longitude : sun.longitude;
  const erosLon = isDiurnal
    ? norm360(ascLon + venusLon - spiritLon)
    : norm360(ascLon + spiritLon - venusLon);
  const mercuryLon = planetByKey.get("Mercury")?.longitude ?? sun.longitude;
  const necessityLon = isDiurnal
    ? norm360(ascLon + fortuneLon - mercuryLon)
    : norm360(ascLon + mercuryLon - fortuneLon);

  const fData = lonToSignData(fortuneLon, ascIdx);
  const sData = lonToSignData(spiritLon, ascIdx);
  const eData = lonToSignData(erosLon, ascIdx);
  const nData = lonToSignData(necessityLon, ascIdx);

  const lots: ArabicLotPoint[] = [
    {
      key: "fortune",
      name: "福點（Lot of Fortune）",
      symbol: "⊗",
      formula: isDiurnal ? "日生：ASC + ☽ − ☉" : "夜生：ASC + ☉ − ☽",
      longitude: fData.longitude,
      sign: fData.sign,
      signSymbol: fData.symbol,
      degree: fData.degree,
      house: fData.house,
      meaning: describeArabicLotDetailed("fortune", fData.sign, fData.element, fData.house),
    },
    {
      key: "spirit",
      name: "精神點（Lot of Spirit）",
      symbol: "⊙",
      formula: isDiurnal ? "日生：ASC + ☉ − ☽" : "夜生：ASC + ☽ − ☉",
      longitude: sData.longitude,
      sign: sData.sign,
      signSymbol: sData.symbol,
      degree: sData.degree,
      house: sData.house,
      meaning: describeArabicLotDetailed("spirit", sData.sign, sData.element, sData.house),
    },
    {
      key: "eros",
      name: "愛神點（Lot of Eros）",
      symbol: "♡",
      formula: isDiurnal ? "日生：ASC + ♀ − 精神點" : "夜生：ASC + 精神點 − ♀",
      longitude: eData.longitude,
      sign: eData.sign,
      signSymbol: eData.symbol,
      degree: eData.degree,
      house: eData.house,
      meaning: describeArabicLotDetailed("eros", eData.sign, eData.element, eData.house),
    },
    {
      key: "necessity",
      name: "宿命點（Lot of Necessity）",
      symbol: "⧗",
      formula: isDiurnal ? "日生：ASC + 福點 − ☿" : "夜生：ASC + ☿ − 福點",
      longitude: nData.longitude,
      sign: nData.sign,
      signSymbol: nData.symbol,
      degree: nData.degree,
      house: nData.house,
      meaning: describeArabicLotDetailed("necessity", nData.sign, nData.element, nData.house),
    },
  ];

  // 6. Lunar Phase & Hemisphere Emphasis (kerykeion)
  const lunarPhase = computeLunarPhase(sun.longitude, moon.longitude, astroSeed);

  const core10 = chart.planets.slice(0, 10);
  const eastCount = core10.filter((p) => [10, 11, 12, 1, 2, 3].includes(p.house)).length;
  const southCount = core10.filter((p) => p.house >= 7 && p.house <= 12).length;
  const eastPct = Math.round((eastCount / 10) * 100);
  const westPct = 100 - eastPct;
  const southPct = Math.round((southCount / 10) * 100);
  const northPct = 100 - southPct;

  const hemiEW =
    eastPct >= 60
      ? "東半球主導（高度自主開創、自己掌舵決策）"
      : westPct >= 60
      ? "西半球主導（擅長合夥借力、靠人際與平台槓桿放大成果）"
      : "東西均衡（獨立執行與團隊協作收放自如）";
  const hemiSN =
    southPct >= 60
      ? "南半球（上半球）重心偏高，人生主軸偏向公眾舞台、社會成就與外顯影響力"
      : northPct >= 60
      ? "北半球（下半球）重心偏高，注重深耕底層實力、家庭私領域與內在安全感"
      : "南北平衡，兼顧外在事業佈局與內在生活根基";
  const hemispheres = {
    eastPct,
    westPct,
    southPct,
    northPct,
    verdict: `${hemiEW}；${hemiSN}。`,
  };

  // 7. Aspect Patterns & Stellium Detection (Grand Trine, T-Square, Grand Cross, Stellium)
  const patterns: ChartPatternItem[] = [];

  // 7a. Stellium (>= 3 core planets in same sign or house)
  const signBuckets = new Map<string, NatalPlanetPosition[]>();
  for (const p of core10) {
    const arr = signBuckets.get(p.sign) || [];
    arr.push(p);
    signBuckets.set(p.sign, arr);
  }
  for (const [sign, list] of signBuckets.entries()) {
    if (list.length >= 3) {
      patterns.push({
        type: "群星聚焦 Stellium",
        planets: list.map((p) => `${p.symbol}${p.name}`),
        tone: "focus",
        headline: `【${sign}・第 ${list[0].house} 宮】聚集 ${list.length} 顆行星形成超級重力場`,
        advice: `你將大量生命籌碼集中在【${sign}（第 ${list[0].house} 宮）】領域，極易成為該賽道的專家或標竿；注意刻意保留對宮視角以免過度單一投入。`,
      });
    }
  }

  // Build adjacency helper from ALL major aspects (not just truncated top 12)
  const pairAspect = (a: NatalPlanetPosition, b: NatalPlanetPosition): "trine" | "square" | "opp" | null => {
    let diff = Math.abs(a.longitude - b.longitude);
    if (diff > 180) diff = 360 - diff;
    if (Math.abs(diff - 120) <= 7.5) return "trine";
    if (Math.abs(diff - 90) <= 7) return "square";
    if (Math.abs(diff - 180) <= 8) return "opp";
    return null;
  };

  // 7b. Grand Trine (A-B-C all trine)
  let foundTrine = false;
  for (let i = 0; i < core10.length && !foundTrine; i++) {
    for (let j = i + 1; j < core10.length && !foundTrine; j++) {
      if (pairAspect(core10[i], core10[j]) !== "trine") continue;
      for (let k = j + 1; k < core10.length; k++) {
        if (pairAspect(core10[i], core10[k]) === "trine" && pairAspect(core10[j], core10[k]) === "trine") {
          const el = core10[i].signElement;
          patterns.push({
            type: "大三角 Grand Trine",
            planets: [core10[i], core10[j], core10[k]].map((p) => `${p.symbol}${p.name}`),
            tone: "harmony",
            headline: `稀有【${el}象大三角】天賦保護罩（能量自給自足）`,
            advice: `三股行星形成無阻力的循環順流，代表你在${el}象相關領域擁有渾然天成的領悟力與貴人護航；唯一盲點是太順手而安於現狀，主動設定高標目標就能把天賦變現十倍。`,
          });
          foundTrine = true;
          break;
        }
      }
    }
  }

  // 7c. T-Square (A-B opp, C square both A and B)
  let foundTSquare = false;
  for (let i = 0; i < core10.length && !foundTSquare; i++) {
    for (let j = i + 1; j < core10.length && !foundTSquare; j++) {
      if (pairAspect(core10[i], core10[j]) !== "opp") continue;
      for (let k = 0; k < core10.length; k++) {
        if (k === i || k === j) continue;
        if (pairAspect(core10[i], core10[k]) === "square" && pairAspect(core10[j], core10[k]) === "square") {
          const apex = core10[k];
          const releaseSign = oppositeSign(apex.sign);
          const releaseHouse = ((apex.house + 5) % 12) + 1;
          patterns.push({
            type: "T 三角 T-Square",
            planets: [core10[i], core10[j], apex].map((p) => `${p.symbol}${p.name}`),
            tone: "tension",
            headline: `高驅動力【T 三角】格局 · 頂點壓力聚焦於 ${apex.symbol}${apex.name}（第 ${apex.house} 宮）`,
            advice: `對分拉扯全數匯聚到頂點【${apex.name}】，這正是你最強的成就推進引擎！最佳解壓出口在於頂點對宮【${releaseSign}・第 ${releaseHouse} 宮】的行動策略。`,
          });
          foundTSquare = true;
          break;
        }
      }
    }
  }

  // 8. Firdaria Planetary Periods (75-year cycle, mdnm/kaabalah firdaria.ts)
  const seq = isDiurnal ? DAY_FIRDARIA : NIGHT_FIRDARIA;
  const ageMod = ((Math.max(0, currentAge) % 75) + 75) % 75;
  let cursor = 0;
  const timeline: FirdariaPeriodItem[] = seq.map((entry) => {
    const startAge = cursor;
    const endAge = cursor + entry.years;
    cursor = endAge;
    const isCurrent = ageMod >= startAge && ageMod < endAge;
    return {
      planet: entry.planet,
      zhName: PLANET_ZH_NAME[entry.planet] || entry.planet,
      symbol: PLANET_SYMBOL[entry.planet] || "✦",
      startAge,
      endAge,
      years: entry.years,
      isCurrent,
      theme: FIRDARIA_THEMES[entry.planet] || "階段成長週期",
    };
  });
  const currentMajor = timeline.find((t) => t.isCurrent) || timeline[0];
  let currentSub: { planet: string; zhName: string; symbol: string } | null = null;
  if (currentMajor.planet !== "NorthNode" && currentMajor.planet !== "SouthNode") {
    const startIdx = CHALDEAN_SUB_ORDER.indexOf(currentMajor.planet);
    if (startIdx >= 0) {
      const elapsed = Math.max(0, ageMod - currentMajor.startAge);
      const subLen = currentMajor.years / 7;
      const subStep = Math.min(6, Math.floor(elapsed / subLen));
      const subPlanet = CHALDEAN_SUB_ORDER[(startIdx + subStep) % 7];
      currentSub = {
        planet: subPlanet,
        zhName: PLANET_ZH_NAME[subPlanet],
        symbol: PLANET_SYMBOL[subPlanet],
      };
    }
  }

  // 9. Comprehensive 4-Dimension Master Commentary
  const strongestDignity = [...dignities].sort((a, b) => b.score - a.score)[0];
  const tightestTension = chart.aspects.find((a) => a.nature === "張力");
  const tightestHarmony = chart.aspects.find((a) => a.nature === "和諧");
  const retroPlanets = chart.planets.filter((p) => p.name.includes("℞")).map((p) => p.name);

  const moonEd = getZodiacEditorial(chart.moonSign);
  const weakestDignity = [...dignities].sort((a, b) => a.score - b.score)[0];

  // Dynamically check Big-Three elemental alignment (avoids falsely claiming "溫差" when aligned)
  const ascElement = lonToSignData(ascLon, ascIdx).element || sun.signElement;
  const bigThreeVerdict =
    sun.signElement === moon.signElement && moon.signElement === ascElement
      ? `你的太陽、月亮與上升同屬【${sun.signElement}象】，外在展現與內在需求高度一致、表裡如一；只需刻意補強較弱元素以免決策視角過於單一。`
      : moon.signElement === ascElement || moon.signElement === sun.signElement
      ? `你的月亮（${chart.moonSign}）與外顯特質已有交集，只要守住內在情緒節律，行動力與對外口碑便能穩定同步推進。`
      : `你的外顯氣場（上升${chart.ascendantSign}・${ascElement}象）與內在情緒需求（月亮${chart.moonSign}・${moon.signElement}象）存在明顯節奏溫差，先把內在安全感安頓好，外在格局才會真正舒展。`;

  const mcCareerNote = describeMidheavenCareerTrack(chart.midheavenSign);
  const weakCareerRisk = describeWeakDignityCareerRisk(
    weakestDignity.key,
    `${weakestDignity.symbol}${weakestDignity.name}`,
    weakestDignity.sign,
    weakestDignity.house,
    weakestDignity.statusTag
  );

  // Ground Firdaria timing verdict directly in the natal dignity & house of the current major lord
  const firdariaMajorDignity = dignityMap[currentMajor.planet];
  const firdariaMajorPlanetObj = planetByKey.get(currentMajor.planet);
  const isMajorRetro = Boolean(firdariaMajorPlanetObj?.name.includes("℞"));
  const firdariaConditionNote = firdariaMajorDignity
    ? `當令主星【${firdariaMajorDignity.symbol}${firdariaMajorDignity.name}】在本命落第 ${firdariaMajorDignity.house} 宮（${firdariaMajorDignity.sign}・${firdariaMajorDignity.statusTag}／${firdariaMajorDignity.sectLabel}${isMajorRetro ? "・本命逆行℞" : ""}），${
        firdariaMajorDignity.score >= 3 && !isMajorRetro
          ? "屬於本命強勢順風主星，此段星限利於主動放大格局、加速推進代表作。"
          : firdariaMajorDignity.score < 0 || isMajorRetro
          ? "在本命帶磨練或內化特質，此段星限宜採「先築底盤、小步驗證、重質不搶快」策略。"
          : "能量中性平穩，成敗高度取決於你在第 " + firdariaMajorDignity.house + " 宮領域的持續紀律投入。"
      }`
    : `當令主限由交點軸線主導，此階段容易出現非預期際遇與賽道轉折，宜順勢汰舊換新。`;

  const careerBridge = CAREER_BRIDGE_VARIANTS[(ascIdx + sData.house + fData.house) % CAREER_BRIDGE_VARIANTS.length];
  const masterCommentary = {
    archetypeHeadline: `${sect.type === "diurnal" ? "日生" : "夜生"}${chart.sunSign} × ${lunarPhase.archetype}（命主${chartRuler.planetName}落第${chartRuler.house}宮）`,
    coreIdentity: `【核心優勢】${chart.bigThreeSummary} 如果用月相來看你的行事氣質，你屬於「${lunarPhase.name}」型——${lunarPhase.insight}${chartRuler.summary}${
      finalDispositor ? ` 值得一提的是，整張盤的能量最後都收束在${finalDispositor}身上，代表你的內在動力其實很集中，一旦鎖定目標就很能貫徹。` : ""
    } 【留意盲點】情緒與安全感這塊主要看落在${chart.moonSign}的月亮：${moonEd.moonTruth} 【生活建議】${bigThreeVerdict}`,
    careerAndWealth: `【核心優勢】你的事業天頂落在${chart.midheavenSign} ${chart.midheavenDegree}°，${mcCareerNote} ${careerBridge} 你這張盤的精神點落在第 ${sData.house} 宮、福點落在第 ${fData.house} 宮；再加上全盤表現最強的${strongestDignity.symbol}${strongestDignity.name}（第 ${strongestDignity.house} 宮，${strongestDignity.statusTag}）${
      tightestHarmony
        ? `，以及最和諧的「${tightestHarmony.planetA}與${tightestHarmony.planetB}${tightestHarmony.type}（誤差 ${tightestHarmony.orb}°）」——${COMMENTARY_OPENERS.harmony[(ascIdx + sData.house) % COMMENTARY_OPENERS.harmony.length]}`
        : "，就是你最省力、也最容易做出代表作的優勢組合。"
    } 【留意盲點】${weakCareerRisk} 【生活建議】聰明的策略是把主力時間押在第 ${sData.house} 宮累積不可取代的專業，再順勢從第 ${fData.house} 宮把成果轉成收入與資源，不需要拿自己的短板去跟別人的主場硬拚。`,
    tensionAndBreakthrough: `【內在課題】${
      tightestTension
        ? `整張盤最值得看懂的一組互動是「${tightestTension.planetA}與${tightestTension.planetB}${tightestTension.type}（誤差 ${tightestTension.orb}°）」。${tightestTension.note}${COMMENTARY_OPENERS.tension[(ascIdx + fData.house) % COMMENTARY_OPENERS.tension.length]}`
        : "你的星盤少有劇烈的硬碰硬衝突，平常做事相對順暢；只要偶爾刻意替自己設定一點有挑戰性的目標，就能避免在舒適圈裡停太久。"
    } 【節奏特質】${
      retroPlanets.length > 0
        ? `你本命有 ${retroPlanets.length} 顆逆行行星（${retroPlanets.join("、")}）。${COMMENTARY_OPENERS.retroSome[(ascIdx + retroPlanets.length) % COMMENTARY_OPENERS.retroSome.length]}`
        : `你本命沒有逆行行星。${COMMENTARY_OPENERS.retroNone[(ascIdx + sData.house) % COMMENTARY_OPENERS.retroNone.length]}`
    } 以${sect.type === "diurnal" ? "日生盤" : "夜生盤"}的法則來說，${sect.maleficContrary.replace("（", "是").replace("）", "")}，平常只要先留好緩衝與底線就能避開大半消耗。 【生活建議】別把內在的拉鋸當成缺點，幫它找到一個具體、有截止日的任務去發揮，那股壓力就會轉化成你最可靠的推動力。`,
    timingGuidance: `【流運節奏】如果從波斯古典的「法達星限」來看，你實歲約 ${currentAge} 歲，這幾年正走在「${currentMajor.symbol}${currentMajor.zhName}主限」（${currentMajor.startAge}–${currentMajor.endAge} 歲）${
      currentSub ? `搭配「${currentSub.symbol}${currentSub.zhName}次限」` : ""
    }，人生主旋律偏向「${currentMajor.theme}」。 【本命底盤】${firdariaConditionNote} 【生活建議】看運勢不用只盯單一系統：你可以接著切到「歲運・印度月宿」分頁，把法達星限、希臘小限年主星和印度吠陀大運放在一起對照——三邊方向一致時放心放大投入，有分歧時就先小步測試、保留彈性。`,
  };

  // Classical Solar Condition (日心 Cazimi <= 0°17' / 焦傷 Combust <= 8°30' / 日光下 Under the Sun's Beams <= 17°00')
  const solarConditions: SolarConditionItem[] = [];
  const sunPlanet = chart.planets.find((p) => p.key === "Sun");
  if (sunPlanet) {
    const classicalSix = new Set(["Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn"]);
    for (const p of chart.planets) {
      if (!classicalSix.has(p.key)) continue;
      const dist = computeAngularSeparationDeg(p.longitude, sunPlanet.longitude);
      const dig = dignityMap[p.key];
      const inChariot = Boolean(dig && (dig.statusTag === "入廟" || dig.statusTag === "旺相"));

      let status: SolarConditionItem["status"] = "離日清朗";
      let severity: SolarConditionItem["severity"] = "clear";
      let insight = `距太陽 ${dist}°，脫離日光遮蔽，行星本質力量可完整外顯發揮。`;

      if (dist <= 0.283) {
        status = "日心 Cazimi";
        severity = "peak";
        insight = `距太陽僅 ${dist}°（≤ 0°17'），入古典占星最高榮耀「日心王座」，該星議題具備極罕見的精準掌控力與舞台加冕效應。`;
      } else if (dist <= 8.5) {
        if (inChariot) {
          status = "焦傷・在車中";
          severity = "mild";
          insight = `距太陽 ${dist}° 雖落焦傷區間，但因處於「${dig?.statusTag}」構成古典「在車中（Chariot）」保護，能以自身實力承受強光、化壓力為幕後底氣。`;
        } else {
          status = "焦傷 Combust";
          severity = "caution";
          insight = `距太陽 ${dist}°（≤ 8°30'），屬古典「焦傷」狀態：此星事務容易被主觀意志遮蔽或轉入幕後發酵，對外展現前宜多經客觀複核。`;
        }
      } else if (dist <= 17.0) {
        status = "日光下";
        severity = "mild";
        insight = `距太陽 ${dist}°（8°30'–17°），處於「日光下（Under the Sun's Beams）」：能量偏向內斂醞釀，適合低調佈局再逐步公開。`;
      }

      solarConditions.push({
        planet: p.key,
        name: p.name,
        symbol: p.symbol,
        distanceDeg: dist,
        status,
        severity,
        insight,
      });
    }
  }

  return {
    sect,
    antiscia: chart.antiscia || [],
    houseSystemMeta: chart.houseSystemMeta,
    chartRuler,
    lunarPhase,
    hemispheres,
    dignities,
    dignityMap,
    finalDispositor,
    mutualReceptions,
    solarConditions,
    lots,
    patterns,
    firdaria: {
      sectLabel: sect.type === "diurnal" ? "日生盤法達序列（太陽起運）" : "夜生盤法達序列（月亮起運）",
      currentMajor,
      currentSub,
      timeline,
    },
    masterCommentary,
  };
}

/**
 * Helper to look up pairwise aspect between two planets for the classical Aspect Matrix Grid
 */
export function findPairAspect(
  aspects: NatalAspect[],
  pA: NatalPlanetPosition,
  pB: NatalPlanetPosition
): NatalAspect | null {
  const lblA = `${pA.symbol}${pA.name}`;
  const lblB = `${pB.symbol}${pB.name}`;
  return (
    aspects.find(
      (a) =>
        (a.planetA === lblA && a.planetB === lblB) ||
        (a.planetA === lblB && a.planetB === lblA)
    ) || null
  );
}

export interface ZodiacalReleasingChapter {
  level: "L1" | "L2";
  signIndex: number;
  signZh: string;
  rulerZh: string;
  startYear: number;
  endYear: number;
  startAge: number;
  endAge: number;
  isCurrent: boolean;
  isPeak: boolean;
  isLoosingOfBond: boolean;
  canon: ZodiacalReleasingSignCanon;
}

export interface ZodiacalReleasingTimelineResult {
  lotType: "spirit" | "fortune";
  lotLabelZh: string;
  startSignZh: string;
  l1Chapters: ZodiacalReleasingChapter[];
  currentL1: ZodiacalReleasingChapter;
  l2Chapters: ZodiacalReleasingChapter[];
  currentL2: ZodiacalReleasingChapter;
}

/**
 * Authentic Vettius Valens (Anthologies Book IV) Zodiacal Releasing (L1 & L2) Calculator.
 * Deterministic time-lord framework from Lot of Spirit (Career/Action) or Lot of Fortune (Body/Resources).
 */
export function calculateZodiacalReleasingTimeline(opts: {
  lotLongitude: number;
  birthYear: number;
  targetYear: number;
  lotType: "spirit" | "fortune";
}): ZodiacalReleasingTimelineResult {
  const norm = ((opts.lotLongitude % 360) + 360) % 360;
  const startSignIdx = Math.floor(norm / 30) % 12;
  const currentAge = Math.max(0, opts.targetYear - opts.birthYear);
  const angularOffsets = new Set([0, 3, 6, 9]);

  // Build L1 timeline covering age 0..95
  const l1Chapters: ZodiacalReleasingChapter[] = [];
  let cursorAge = 0;
  for (let step = 0; step < 12 && cursorAge < 95; step++) {
    const sIdx = (startSignIdx + step) % 12;
    const canon = ZODIACAL_RELEASING_12_SIGNS_DB[sIdx];
    const startAge = cursorAge;
    const endAge = cursorAge + canon.minorYears;
    const isPeak = angularOffsets.has((sIdx - startSignIdx + 12) % 12);
    const isCurrent = currentAge >= startAge && currentAge < endAge;
    l1Chapters.push({
      level: "L1",
      signIndex: sIdx,
      signZh: canon.signZh,
      rulerZh: canon.rulerZh,
      startYear: opts.birthYear + startAge,
      endYear: opts.birthYear + endAge,
      startAge,
      endAge,
      isCurrent,
      isPeak,
      isLoosingOfBond: false,
      canon,
    });
    cursorAge = endAge;
  }

  const currentL1 = l1Chapters.find((c) => c.isCurrent) ?? l1Chapters[l1Chapters.length - 1];

  // Build L2 sub-chapters within current L1 (each minorYear = 1 month = 1/12 year; LB jump after 12 signs!)
  const l2Chapters: ZodiacalReleasingChapter[] = [];
  let l2Age = currentL1.startAge;
  let l2Step = 0;
  let l2SignCursor = currentL1.signIndex;
  while (l2Age < currentL1.endAge - 0.01 && l2Step < 24) {
    let isLB = false;
    if (l2Step === 12) {
      // Vettius Valens Loosing of the Bond: jump to opposite (7th) sign from L1 start
      l2SignCursor = (currentL1.signIndex + 6) % 12;
      isLB = true;
    }
    const canon = ZODIACAL_RELEASING_12_SIGNS_DB[l2SignCursor];
    const spanYears = canon.minorYears / 12;
    const startAge = Number(l2Age.toFixed(1));
    const endAge = Number(Math.min(currentL1.endAge, l2Age + spanYears).toFixed(1));
    const isPeak = angularOffsets.has((l2SignCursor - startSignIdx + 12) % 12);
    const isCurrent = currentAge >= startAge && currentAge < endAge;
    l2Chapters.push({
      level: "L2",
      signIndex: l2SignCursor,
      signZh: canon.signZh,
      rulerZh: canon.rulerZh,
      startYear: Math.floor(opts.birthYear + startAge),
      endYear: Math.ceil(opts.birthYear + endAge),
      startAge,
      endAge,
      isCurrent,
      isPeak,
      isLoosingOfBond: isLB,
      canon,
    });
    l2Age += spanYears;
    l2SignCursor = (l2SignCursor + 1) % 12;
    l2Step += 1;
  }

  const currentL2 = l2Chapters.find((c) => c.isCurrent) ?? l2Chapters[l2Chapters.length - 1] ?? currentL1;

  return {
    lotType: opts.lotType,
    lotLabelZh: opts.lotType === "spirit" ? "精神點（事業志業軸）" : "福點（現實資源軸）",
    startSignZh: ZODIACAL_RELEASING_12_SIGNS_DB[startSignIdx].signZh,
    l1Chapters,
    currentL1,
    l2Chapters,
    currentL2,
  };
}
