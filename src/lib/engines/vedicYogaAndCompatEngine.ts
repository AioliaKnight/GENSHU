import * as Astronomy from "astronomy-engine";
import type { NatalChartResult } from "../types";
import { norm360 } from "../utils/astroCore";
import { computeLahiriAyanamsa } from "./fengShuiAndCyclesEngine";
import { detectHistoricalDst } from "./trueSolarTime";
import { composeVedicYogaAndCompatProse } from "./classicalProseComposer";
import { VEDIC_YOGA_BY_ID, type VedicYogaCategory } from "../data/vedicClassicalYogasDB";
import {
  VEDIC_CHANDRABALA_12_DB,
  VEDIC_PANCHANG_HORA_7_DB,
  VEDIC_TARABALA_9_DB,
  type VedicChandrabalaEntry,
  type VedicPlanetaryHoraEntry,
  type VedicTarabalaEntry,
} from "../data/vedicTarabalaMuhurthaDB";

/**
 * Vedic Jyotish Classical Yogas & 36-Point Ashtakoota Guna Milan Engine
 * Synthesizes classical BPHS (Brihat Parashara Hora Shastra) & Lahiri Sidereal standards.
 */

export interface VedicYogaMatch {
  id: string;
  nameZh: string;
  sanskrit: string;
  category: VedicYogaCategory;
  involvedPlanets: string[];
  classicalRule: string;
  modernInterpretation: string;
}

export interface VedicYogaAuditResult {
  ayanamshaDeg: number;
  siderealLagnaSign: string;
  siderealMoonSign: string;
  yogas: VedicYogaMatch[];
  summary: string;
}

export interface AshtakootaKootaItem {
  key: string;
  nameZh: string;
  sanskrit: string;
  score: number;
  maxScore: number;
  detail: string;
}

export interface AshtakootaResult {
  totalScore: number;
  maxScore: 36;
  percentage: number;
  tier: "天作之合" | "良緣相契" | "磨合共進" | "考驗較深";
  nakshatraA: string;
  nakshatraB: string;
  rashiA: string;
  rashiB: string;
  kootas: AshtakootaKootaItem[];
  summary: string;
}

const RASHI_NAMES = [
  "牡羊座", "金牛座", "雙子座", "巨蟹座", "獅子座", "處女座",
  "天秤座", "天蠍座", "射手座", "摩羯座", "水瓶座", "雙魚座",
] as const;

// Traditional Jyotish Rashi Lords (0=Aries..11=Pisces)
const RASHI_LORD = [
  "mars", "venus", "mercury", "moon", "sun", "mercury",
  "venus", "mars", "jupiter", "saturn", "saturn", "jupiter",
] as const;

// Own signs & Exaltation signs in 0..11 rashi index
const OWN_SIGNS: Record<string, number[]> = {
  mars: [0, 7],
  mercury: [2, 5],
  jupiter: [8, 11],
  venus: [1, 6],
  saturn: [9, 10],
};

const DEBIL_SIGN: Record<string, number> = {
  sun: 6,
  moon: 7,
  mars: 3,
  mercury: 11,
  jupiter: 9,
  venus: 5,
  saturn: 0,
};

const PLANET_ZH_MAP: Record<string, string> = {
  sun: "太陽",
  moon: "月亮",
  mars: "火星",
  mercury: "水星",
  jupiter: "木星",
  venus: "金星",
  saturn: "土星",
};

const EXALT_SIGN: Record<string, number> = {
  sun: 0,
  moon: 1,
  mars: 9,
  mercury: 5,
  jupiter: 3,
  venus: 11,
  saturn: 6,
};

const NAKSHATRA_NAMES = [
  "婁宿 (Ashwini)", "胃宿 (Bharani)", "昴宿 (Krittika)", "畢宿 (Rohini)",
  "觜宿 (Mrigashira)", "參宿 (Ardra)", "井宿 (Punarvasu)", "鬼宿 (Pushya)",
  "柳宿 (Ashlesha)", "星宿 (Magha)", "張宿 (Purva Phalguni)", "翼宿 (Uttara Phalguni)",
  "軫宿 (Hasta)", "角宿 (Chitra)", "亢宿 (Swati)", "氐宿 (Vishakha)",
  "房宿 (Anuradha)", "心宿 (Jyeshtha)", "尾宿 (Mula)", "箕宿 (Purva Ashadha)",
  "斗宿 (Uttara Ashadha)", "女宿 (Shravana)", "虛宿 (Dhanishta)", "危宿 (Shatabhisha)",
  "室宿 (Purva Bhadrapada)", "壁宿 (Uttara Bhadrapada)", "奎宿 (Revati)",
] as const;

// 0=Deva(天), 1=Manushya(人), 2=Rakshasa(阿修羅)
const NAKSHATRA_GANA = [
  0, 1, 2, 1, 0, 1, 0, 0, 2,
  2, 1, 1, 0, 2, 0, 2, 0, 2,
  2, 1, 1, 0, 2, 2, 1, 1, 0,
] as const;

// 0=Adi(風), 1=Madhya(火), 2=Antya(水)
const NAKSHATRA_NADI = [
  0, 1, 2, 2, 1, 0, 0, 1, 2,
  2, 1, 0, 0, 1, 2, 2, 1, 0,
  0, 1, 2, 2, 1, 0, 0, 1, 2,
] as const;

// 14 Yoni animal groups (0..13)
const NAKSHATRA_YONI = [
  0, 1, 2, 3, 3, 4, 5, 2, 5,
  6, 6, 7, 8, 9, 8, 9, 10, 10,
  4, 11, 12, 11, 13, 0, 13, 7, 1,
] as const;

// Rashi Varna: 3=Brahmin(Water), 2=Kshatriya(Fire), 1=Vaishya(Earth), 0=Shudra(Air)
const RASHI_VARNA = [2, 1, 0, 3, 2, 1, 0, 3, 2, 1, 0, 3] as const;

// Planet natural friendship table: 1=friend, 0=neutral, -1=enemy
const GRAHA_FRIEND: Record<string, Record<string, number>> = {
  sun:     { sun: 1, moon: 1, mars: 1, mercury: 0, jupiter: 1, venus: -1, saturn: -1 },
  moon:    { sun: 1, moon: 1, mars: 0, mercury: 1, jupiter: 0, venus: 0, saturn: 0 },
  mars:    { sun: 1, moon: 1, mars: 1, mercury: -1, jupiter: 1, venus: 0, saturn: 0 },
  mercury: { sun: 1, moon: -1, mars: 0, mercury: 1, jupiter: 0, venus: 1, saturn: 0 },
  jupiter: { sun: 1, moon: 1, mars: 1, mercury: -1, jupiter: 1, venus: -1, saturn: 0 },
  venus:   { sun: -1, moon: -1, mars: 0, mercury: 1, jupiter: 0, venus: 1, saturn: 1 },
  saturn:  { sun: -1, moon: -1, mars: -1, mercury: 1, jupiter: 0, venus: 1, saturn: 1 },
};


function houseOffset(fromSign: number, toSign: number): number {
  return ((toSign - fromSign + 12) % 12) + 1;
}

function isKendra(h: number): boolean {
  return h === 1 || h === 4 || h === 7 || h === 10;
}

function isTrikona(h: number): boolean {
  return h === 1 || h === 5 || h === 9;
}

/**
 * Detects classical Jyotish Yogas from a tropical NatalChartResult
 * by converting planetary longitudes into Lahiri Sidereal Whole-Sign Rashi positions.
 */
export function detectVedicYogas(
  natalChart: NatalChartResult,
  ayanamshaDeg?: number,
  birthDateStr?: string
): VedicYogaAuditResult {
  const resolvedAyanamsha = (() => {
    if (typeof ayanamshaDeg === "number" && Number.isFinite(ayanamshaDeg)) {
      return Number(ayanamshaDeg.toFixed(2));
    }
    if (birthDateStr && /^\d{4}-\d{2}-\d{2}/.test(birthDateStr)) {
      const [y, m, d] = birthDateStr.slice(0, 10).split("-").map(Number);
      if (y > 0 && m >= 1 && m <= 12 && d >= 1 && d <= 31) {
        return Number(computeLahiriAyanamsa(new Date(Date.UTC(y, m - 1, d, 12, 0, 0))).toFixed(2));
      }
    }
    return Number(computeLahiriAyanamsa(new Date()).toFixed(2));
  })();
  const siderealSignIdx = (lon: number) => Math.floor(norm360(lon - resolvedAyanamsha) / 30);

  // Ascendant tropical longitude estimate from sign + degree
  const ascSignIdxTropical = RASHI_NAMES.findIndex((s) => natalChart.ascendantSign.includes(s.slice(0, 2)));
  const ascTropicalLon =
    (ascSignIdxTropical >= 0 ? ascSignIdxTropical : 0) * 30 + (natalChart.ascendantDegree || 0);
  const lagnaSign = siderealSignIdx(ascTropicalLon);

  const planetSign: Record<string, number> = {};
  const planetHouse: Record<string, number> = {};

  for (const p of natalChart.planets) {
    const k = p.key.toLowerCase();
    const sIdx = siderealSignIdx(p.longitude);
    planetSign[k] = sIdx;
    planetHouse[k] = houseOffset(lagnaSign, sIdx);
  }

  const yogas: VedicYogaMatch[] = [];

  // 1. Gajakesari Yoga: Jupiter in Kendra (1,4,7,10) from Moon
  if (planetSign.moon !== undefined && planetSign.jupiter !== undefined) {
    const jupFromMoon = houseOffset(planetSign.moon, planetSign.jupiter);
    if (isKendra(jupFromMoon)) {
      yogas.push({
        id: "gajakesari",
        nameZh: "象王智慧格（Gajakesari Yoga）",
        sanskrit: "गजकेसरी योग",
        category: "智慧名望",
        involvedPlanets: ["月亮", "木星"],
        classicalRule: `恆星制木星落於月亮起算第 ${jupFromMoon} 宮（角宮 Kendra）。`,
        modernInterpretation:
          "兼具威望與仁慈的經典大格，容易在專業領域累積長期聲譽，關鍵時刻多有貴人與長輩提攜。",
      });
    }
  }

  // 2. Budhaditya Yoga: Sun & Mercury in same sidereal sign
  if (planetSign.sun !== undefined && planetSign.mercury !== undefined && planetSign.sun === planetSign.mercury) {
    yogas.push({
      id: "budhaditya",
      nameZh: "水日聰明格（Budhaditya Yoga）",
      sanskrit: "बुधादित्य योग",
      category: "智慧名望",
      involvedPlanets: ["太陽", "水星"],
      classicalRule: `太陽與水星同落恆星制${RASHI_NAMES[planetSign.sun]}（第 ${planetHouse.sun} 宮）。`,
      modernInterpretation:
        "思維敏捷、溝通表達與策劃能力突出，極適合知識輸出、商業分析、顧問管理與高階決策。",
    });
  }

  // 3. Chandra-Mangala Yoga: Moon & Mars conjunct or 7th mutual aspect
  if (planetSign.moon !== undefined && planetSign.mars !== undefined) {
    const dist = houseOffset(planetSign.moon, planetSign.mars);
    if (dist === 1 || dist === 7) {
      yogas.push({
        id: "chandra-mangala",
        nameZh: "月火聚財格（Chandra-Mangala Yoga）",
        sanskrit: "चन्द्र-मङ्गल योग",
        category: "財富豐饒",
        involvedPlanets: ["月亮", "火星"],
        classicalRule: `月亮與火星於恆星盤形成${dist === 1 ? "同宮合相" : "對宮互望（第 7 宮）"}。`,
        modernInterpretation:
          "行動果決、商業嗅覺敏銳，具備靠主動開拓與務實執行累積財富的強勁動能。",
      });
    }
  }

  // 4. Pancha Mahapurusha Yogas (五大偉人格局)
  const mahapurushaMeta: Record<string, { nameZh: string; sanskrit: string; planetZh: string; desc: string }> = {
    mars: {
      nameZh: "魯查卡偉人格（Ruchaka Yoga）",
      sanskrit: "रुचक योग",
      planetZh: "火星",
      desc: "膽識過人、領導魄力強，擅長在競爭環境中開疆闢土與帶領團隊突破。",
    },
    mercury: {
      nameZh: "巴德拉智者格（Bhadra Yoga）",
      sanskrit: "भद्र योग",
      planetZh: "水星",
      desc: "邏輯嚴密、口才與商業談判力超群，具備傑出的組織規劃與跨界整合天賦。",
    },
    jupiter: {
      nameZh: "漢薩聖賢格（Hamsa Yoga）",
      sanskrit: "हंस योग",
      planetZh: "木星",
      desc: "品格寬厚、視野宏大，自帶導師與文化影響力，財富與德望往往同步提升。",
    },
    venus: {
      nameZh: "馬拉維亞雅士格（Malavya Yoga）",
      sanskrit: "मालव्य योग",
      planetZh: "金星",
      desc: "審美出眾、人緣極佳，擅長在美學、品牌、藝術與高質感人脈中創造豐盛資源。",
    },
    saturn: {
      nameZh: "薩沙權威格（Sasa Yoga）",
      sanskrit: "शश योग",
      planetZh: "土星",
      desc: "耐力驚人、深謀遠慮，適合掌管大型制度、實業資產或長期策略佈局。",
    },
  };

  for (const key of ["mars", "mercury", "jupiter", "venus", "saturn"] as const) {
    const sIdx = planetSign[key];
    const h = planetHouse[key];
    if (sIdx !== undefined && h !== undefined && isKendra(h)) {
      const isOwn = OWN_SIGNS[key]?.includes(sIdx);
      const isExalt = EXALT_SIGN[key] === sIdx;
      if (isOwn || isExalt) {
        const meta = mahapurushaMeta[key];
        yogas.push({
          id: `mahapurusha-${key}`,
          nameZh: meta.nameZh,
          sanskrit: meta.sanskrit,
          category: "偉人格局",
          involvedPlanets: [meta.planetZh],
          classicalRule: `${meta.planetZh}落恆星制${RASHI_NAMES[sIdx]}（${isExalt ? "曜升旺位" : "入廟本垣"}）且居上升起算第 ${h} 宮角宮。`,
          modernInterpretation: meta.desc,
        });
      }
    }
  }

  // 5. Classical Raja Yoga (Kendra Lord + Trikona Lord conjunction)
  const kendraHouses = [1, 4, 7, 10];
  const trikonaHouses = [1, 5, 9];
  const kendraLords = new Set(kendraHouses.map((h) => RASHI_LORD[(lagnaSign + h - 1) % 12]));
  const trikonaLords = new Set(trikonaHouses.map((h) => RASHI_LORD[(lagnaSign + h - 1) % 12]));

  let rajaFound = false;
  for (const kLord of kendraLords) {
    if (rajaFound) break;
    for (const tLord of trikonaLords) {
      if (kLord === tLord) continue;
      if (planetSign[kLord] !== undefined && planetSign[kLord] === planetSign[tLord]) {
        yogas.push({
          id: `raja-${kLord}-${tLord}`,
          nameZh: "王者權勢格（Raja Yoga）",
          sanskrit: "राज योग",
          category: "王者權勢",
          involvedPlanets: [kLord.toUpperCase(), tLord.toUpperCase()],
          classicalRule: `角宮主星（${kLord}）與三方宮主星（${tLord}）於恆星制${RASHI_NAMES[planetSign[kLord]]}會合。`,
          modernInterpretation:
            "資源與舞台高度共振的經典事業大格，在對應大運期間特別容易迎來職權躍升與影響力放大。",
        });
        rajaFound = true;
        break;
      }
    }
  }

  // 6. Dhana Yoga (2nd or 11th lord conjunct 5th or 9th lord)
  const wealthLords = new Set([2, 11].map((h) => RASHI_LORD[(lagnaSign + h - 1) % 12]));
  const fortuneLords = new Set([5, 9].map((h) => RASHI_LORD[(lagnaSign + h - 1) % 12]));
  let dhanaFound = false;
  for (const wLord of wealthLords) {
    if (dhanaFound) break;
    for (const fLord of fortuneLords) {
      if (wLord === fLord) continue;
      if (planetSign[wLord] !== undefined && planetSign[wLord] === planetSign[fLord]) {
        yogas.push({
          id: `dhana-${wLord}-${fLord}`,
          nameZh: "財富聯動格（Dhana Yoga）",
          sanskrit: "धन योग",
          category: "財富豐饒",
          involvedPlanets: [wLord.toUpperCase(), fLord.toUpperCase()],
          classicalRule: `財帛/福德宮主星（${wLord}）與幸運三方宮主星（${fLord}）同落恆星制${RASHI_NAMES[planetSign[wLord]]}。`,
          modernInterpretation:
            "主財運渠道暢通，擅長把個人專業、長期投資或人脈網絡轉化為可持續累積的資產回報。",
        });
        dhanaFound = true;
        break;
      }
    }
  }

  // 7. Neecha Bhanga Rajayoga (落陷翻轉王格)
  const sevenClassic = ["sun", "moon", "mars", "mercury", "jupiter", "venus", "saturn"] as const;
  for (const pKey of sevenClassic) {
    const sIdx = planetSign[pKey];
    if (sIdx !== undefined && DEBIL_SIGN[pKey] === sIdx) {
      const dispositor = RASHI_LORD[sIdx];
      const exaltLordInThatSign = Object.entries(EXALT_SIGN).find(([, sign]) => sign === sIdx)?.[0];
      const dispFromLagna = planetHouse[dispositor];
      const dispFromMoon =
        planetSign.moon !== undefined && planetSign[dispositor] !== undefined
          ? houseOffset(planetSign.moon, planetSign[dispositor])
          : undefined;
      const exFromLagna = exaltLordInThatSign ? planetHouse[exaltLordInThatSign] : undefined;
      if (
        (dispFromLagna !== undefined && isKendra(dispFromLagna)) ||
        (dispFromMoon !== undefined && isKendra(dispFromMoon)) ||
        (exFromLagna !== undefined && isKendra(exFromLagna))
      ) {
        const canon = VEDIC_YOGA_BY_ID["neecha-bhanga"];
        yogas.push({
          id: `neecha-bhanga-${pKey}`,
          nameZh: canon.nameZh,
          sanskrit: canon.sanskrit,
          category: canon.category,
          involvedPlanets: [PLANET_ZH_MAP[pKey], PLANET_ZH_MAP[dispositor] || dispositor],
          classicalRule: `${PLANET_ZH_MAP[pKey]}落失勢${RASHI_NAMES[sIdx]}，但其救應主星居角宮（Kendra）解陷翻轉。`,
          modernInterpretation: canon.modernGuidance,
        });
        break;
      }
    }
  }

  // 8. Vipareeta Rajayogas: Harsha (6th), Sarala (8th), Vimala (12th)
  const dusthanaHouses = new Set([6, 8, 12]);
  const vipChecks: Array<{ house: number; id: string; label: string }> = [
    { house: 6, id: "vipareeta-harsha", label: "第 6 宮主" },
    { house: 8, id: "vipareeta-sarala", label: "第 8 宮主" },
    { house: 12, id: "vipareeta-vimala", label: "第 12 宮主" },
  ];
  for (const vc of vipChecks) {
    const lord = RASHI_LORD[(lagnaSign + vc.house - 1) % 12];
    const lordHouse = planetHouse[lord];
    if (lordHouse !== undefined && dusthanaHouses.has(lordHouse)) {
      const canon = VEDIC_YOGA_BY_ID[vc.id];
      yogas.push({
        id: vc.id,
        nameZh: canon.nameZh,
        sanskrit: canon.sanskrit,
        category: canon.category,
        involvedPlanets: [PLANET_ZH_MAP[lord] || lord],
        classicalRule: `${vc.label}（${PLANET_ZH_MAP[lord] || lord}）落於上升起算第 ${lordHouse} 宮，成凶宮反轉王格。`,
        modernInterpretation: canon.modernGuidance,
      });
    }
  }

  // 9. Lunar Flanking Yogas: Durudhara / Sunapha / Anapha / Kemadruma
  if (planetSign.moon !== undefined) {
    const nonSunLunar = ["mars", "mercury", "jupiter", "venus", "saturn"] as const;
    const in2ndFromMoon = nonSunLunar.filter(
      (k) => planetSign[k] !== undefined && houseOffset(planetSign.moon, planetSign[k]) === 2
    );
    const in12thFromMoon = nonSunLunar.filter(
      (k) => planetSign[k] !== undefined && houseOffset(planetSign.moon, planetSign[k]) === 12
    );
    if (in2ndFromMoon.length > 0 && in12thFromMoon.length > 0) {
      const canon = VEDIC_YOGA_BY_ID["durudhara"];
      yogas.push({
        id: "durudhara",
        nameZh: canon.nameZh,
        sanskrit: canon.sanskrit,
        category: canon.category,
        involvedPlanets: ["月亮", ...[...in2ndFromMoon, ...in12thFromMoon].map((k) => PLANET_ZH_MAP[k])],
        classicalRule: `月亮第 2 宮有${in2ndFromMoon.map((k) => PLANET_ZH_MAP[k]).join("、")}，第 12 宮有${in12thFromMoon.map((k) => PLANET_ZH_MAP[k]).join("、")}雙翼夾護。`,
        modernInterpretation: canon.modernGuidance,
      });
    } else if (in2ndFromMoon.length > 0) {
      const canon = VEDIC_YOGA_BY_ID["sunapha"];
      yogas.push({
        id: "sunapha",
        nameZh: canon.nameZh,
        sanskrit: canon.sanskrit,
        category: canon.category,
        involvedPlanets: ["月亮", ...in2ndFromMoon.map((k) => PLANET_ZH_MAP[k])],
        classicalRule: `月亮起算第 2 財宮有${in2ndFromMoon.map((k) => PLANET_ZH_MAP[k]).join("、")}駐守。`,
        modernInterpretation: canon.modernGuidance,
      });
    } else if (in12thFromMoon.length > 0) {
      const canon = VEDIC_YOGA_BY_ID["anapha"];
      yogas.push({
        id: "anapha",
        nameZh: canon.nameZh,
        sanskrit: canon.sanskrit,
        category: canon.category,
        involvedPlanets: ["月亮", ...in12thFromMoon.map((k) => PLANET_ZH_MAP[k])],
        classicalRule: `月亮起算第 12 宮有${in12thFromMoon.map((k) => PLANET_ZH_MAP[k]).join("、")}前衛護持。`,
        modernInterpretation: canon.modernGuidance,
      });
    } else {
      const canon = VEDIC_YOGA_BY_ID["kemadruma"];
      const hasKendraRescue = nonSunLunar.some(
        (k) => planetHouse[k] !== undefined && isKendra(planetHouse[k])
      );
      yogas.push({
        id: "kemadruma",
        nameZh: hasKendraRescue ? "孤月獨立格（角宮得救）" : canon.nameZh,
        sanskrit: canon.sanskrit,
        category: canon.category,
        involvedPlanets: ["月亮"],
        classicalRule: hasKendraRescue
          ? "月亮前後兩宮無實體行星，但上升角宮有行星形成 Kemadruma Bhanga 解救。"
          : "月亮起算第 2 與第 12 宮皆無非太陽實體行星駐守。",
        modernInterpretation: canon.modernGuidance,
      });
    }

    // 10. Adhi Yoga (Benefics Jupiter/Venus/Mercury in 6, 7, 8 from Moon)
    const adhiBenefics = (["jupiter", "venus", "mercury"] as const).filter((k) => {
      if (planetSign[k] === undefined) return false;
      const h = houseOffset(planetSign.moon, planetSign[k]);
      return h === 6 || h === 7 || h === 8;
    });
    if (adhiBenefics.length >= 2) {
      const canon = VEDIC_YOGA_BY_ID["adhi-yoga"];
      yogas.push({
        id: "adhi-yoga",
        nameZh: canon.nameZh,
        sanskrit: canon.sanskrit,
        category: canon.category,
        involvedPlanets: ["月亮", ...adhiBenefics.map((k) => PLANET_ZH_MAP[k])],
        classicalRule: `天然吉星（${adhiBenefics.map((k) => PLANET_ZH_MAP[k]).join("、")}）群聚於月亮起算第 6/7/8 宮。`,
        modernInterpretation: canon.modernGuidance,
      });
    }
  }

  // 11. Amala Yoga (Pure natural benefic in 10th from Lagna)
  const benefics = ["jupiter", "venus", "mercury"] as const;
  const malefics = ["mars", "saturn", "sun"] as const;
  const tenthBenefics = benefics.filter((k) => planetHouse[k] === 10);
  const tenthMalefics = malefics.filter((k) => planetHouse[k] === 10);
  if (tenthBenefics.length > 0 && tenthMalefics.length === 0) {
    const canon = VEDIC_YOGA_BY_ID["amala-yoga"];
    yogas.push({
      id: "amala-yoga",
      nameZh: canon.nameZh,
      sanskrit: canon.sanskrit,
      category: canon.category,
      involvedPlanets: tenthBenefics.map((k) => PLANET_ZH_MAP[k]),
      classicalRule: `上升第 10 官祿宮僅見天然吉星（${tenthBenefics.map((k) => PLANET_ZH_MAP[k]).join("、")}）純淨駐守。`,
      modernInterpretation: canon.modernGuidance,
    });
  }

  // 12. Parivartana Yoga (Mutual Sign Exchange between two classical planets)
  let parivartanaFound = false;
  for (let i = 0; i < sevenClassic.length && !parivartanaFound; i++) {
    for (let j = i + 1; j < sevenClassic.length && !parivartanaFound; j++) {
      const a = sevenClassic[i];
      const b = sevenClassic[j];
      const sa = planetSign[a];
      const sb = planetSign[b];
      if (sa !== undefined && sb !== undefined && sa !== sb && RASHI_LORD[sa] === b && RASHI_LORD[sb] === a) {
        const canon = VEDIC_YOGA_BY_ID["parivartana"];
        yogas.push({
          id: `parivartana-${a}-${b}`,
          nameZh: canon.nameZh,
          sanskrit: canon.sanskrit,
          category: canon.category,
          involvedPlanets: [PLANET_ZH_MAP[a], PLANET_ZH_MAP[b]],
          classicalRule: `${PLANET_ZH_MAP[a]}（落${RASHI_NAMES[sa]}）與${PLANET_ZH_MAP[b]}（落${RASHI_NAMES[sb]}）形成恆星制宮主互容共振。`,
          modernInterpretation: canon.modernGuidance,
        });
        parivartanaFound = true;
      }
    }
  }

  // 13. Saraswati Yoga (Jupiter, Venus, Mercury all in 1/2/4/5/7/9/10)
  const saraswatiHouses = new Set([1, 2, 4, 5, 7, 9, 10]);
  if (
    planetHouse.jupiter !== undefined &&
    planetHouse.venus !== undefined &&
    planetHouse.mercury !== undefined &&
    saraswatiHouses.has(planetHouse.jupiter) &&
    saraswatiHouses.has(planetHouse.venus) &&
    saraswatiHouses.has(planetHouse.mercury)
  ) {
    const canon = VEDIC_YOGA_BY_ID["saraswati"];
    yogas.push({
      id: "saraswati",
      nameZh: canon.nameZh,
      sanskrit: canon.sanskrit,
      category: canon.category,
      involvedPlanets: ["木星", "金星", "水星"],
      classicalRule: `木星（${planetHouse.jupiter}宮）、金星（${planetHouse.venus}宮）、水星（${planetHouse.mercury}宮）全數落入角宮、三方或言辭財帛宮。`,
      modernInterpretation: canon.modernGuidance,
    });
  }

  const siderealLagnaSign = RASHI_NAMES[lagnaSign];
  const siderealMoonSign =
    planetSign.moon !== undefined ? RASHI_NAMES[planetSign.moon] : natalChart.moonSign;

  const summary = composeVedicYogaAndCompatProse({
    seed: `${siderealLagnaSign}|${siderealMoonSign}|${yogas.map((y) => y.id).join(",")}`,
    mode: "yoga",
    count: yogas.length,
    headlineFacts:
      yogas.length > 0
        ? `以 Lahiri 恆星制（歲差 ${resolvedAyanamsha}°）換算，上升落${siderealLagnaSign}、月亮落${siderealMoonSign}，共偵測到 ${yogas.length} 組古典吠陀瑜伽格局`
        : `以 Lahiri 恆星制（歲差 ${resolvedAyanamsha}°）換算，上升落${siderealLagnaSign}、月亮落${siderealMoonSign}，星體分布均衡，宜結合大運（Mahadasha）週期啟動潛能`,
  });

  return {
    ayanamshaDeg: resolvedAyanamsha,
    siderealLagnaSign,
    siderealMoonSign,
    yogas,
    summary,
  };
}

/**
 * Computes Lahiri Sidereal Moon ecliptic longitude (0..360) for a given YYYY-MM-DD, HH:MM and timezoneOffset (UTC+8 default).
 */
export function computeSiderealMoonLongitude(
  dateStr: string,
  timeStr = "12:00",
  timezoneOffset = 8,
  coords?: { longitude?: number; latitude?: number }
): number {
  const [y, m, d] = dateStr.split("-").map(Number);
  const [hh, mm] = (timeStr || "12:00").split(":").map(Number);
  const year = Number.isFinite(y) && y > 0 ? y : 1995;
  const month = Number.isFinite(m) && m >= 1 && m <= 12 ? m : 6;
  const day = Number.isFinite(d) && d >= 1 && d <= 31 ? d : 15;
  const hour = Number.isFinite(hh) && hh >= 0 && hh <= 23 ? hh : 12;
  const minute = Number.isFinite(mm) && mm >= 0 && mm <= 59 ? mm : 0;
  const tzOffset = Number.isFinite(timezoneOffset) ? Math.max(-12, Math.min(14, timezoneOffset)) : 8;
  const dstOffsetMs =
    coords && typeof coords.longitude === "number"
      ? detectHistoricalDst(year, month, day, coords.longitude, tzOffset, coords.latitude).offsetMin * 60_000
      : 0;

  // Convert local civil time to UTC using caller's timezoneOffset (fractional offsets supported)
  const utcMs = Date.UTC(year, month - 1, day, hour, minute, 0) + dstOffsetMs - Math.round(tzOffset * 3_600_000);
  const utcDate = new Date(utcMs);
  const astroTime = Astronomy.MakeTime(utcDate);
  const moonVec = Astronomy.GeoMoon(astroTime);
  const ecl = Astronomy.Ecliptic(moonVec);
  const ayanamsha = computeLahiriAyanamsa(utcDate);
  return norm360(ecl.elon - ayanamsha);
}

/**
 * Authentic 8-Fold 36-Point Vedic Ashtakoota Guna Milan Compatibility Engine.
 */
export function calculateAshtakootaGunaMilan(
  siderealMoonLonA: number,
  siderealMoonLonB: number
): AshtakootaResult {
  const lonA = norm360(siderealMoonLonA);
  const lonB = norm360(siderealMoonLonB);

  const nakA = Math.floor(lonA / (360 / 27)) % 27;
  const nakB = Math.floor(lonB / (360 / 27)) % 27;
  const padaA = Math.floor((lonA % (360 / 27)) / (360 / 108)) + 1;
  const padaB = Math.floor((lonB % (360 / 27)) / (360 / 108)) + 1;
  const rashiAIdx = Math.floor(lonA / 30) % 12;
  const rashiBIdx = Math.floor(lonB / 30) % 12;

  // 1. Varna (max 1)
  const varnaA = RASHI_VARNA[rashiAIdx];
  const varnaB = RASHI_VARNA[rashiBIdx];
  const varnaScore = varnaA === varnaB || Math.abs(varnaA - varnaB) <= 1 ? 1 : 0;

  // 2. Vashya (max 2) — element harmony proxy based on classical Vashya compatibility
  const elemA = rashiAIdx % 4;
  const elemB = rashiBIdx % 4;
  const vashyaScore =
    rashiAIdx === rashiBIdx ? 2 : elemA === elemB ? 2 : (elemA + elemB) % 2 === 0 ? 1 : 0.5;

  // 3. Tara (max 3) — distance between Nakshatras mod 9
  const taraAB = ((nakB - nakA + 27) % 27) % 9;
  const taraBA = ((nakA - nakB + 27) % 27) % 9;
  const auspiciousTaras = new Set([0, 1, 3, 5, 7, 8]);
  const taraScore =
    (auspiciousTaras.has(taraAB) ? 1.5 : 0) + (auspiciousTaras.has(taraBA) ? 1.5 : 0);

  // 4. Yoni (max 4)
  const yoniA = NAKSHATRA_YONI[nakA];
  const yoniB = NAKSHATRA_YONI[nakB];
  const yoniEnemies = new Set(["0-8", "8-0", "1-13", "13-1", "2-11", "11-2", "3-12", "12-3", "4-10", "10-4", "5-6", "6-5", "7-9", "9-7"]);
  const yoniScore =
    yoniA === yoniB ? 4 : yoniEnemies.has(`${yoniA}-${yoniB}`) ? 0 : (yoniA + yoniB) % 2 === 0 ? 3 : 2;

  // 5. Graha Maitri (max 5)
  const lordA = RASHI_LORD[rashiAIdx];
  const lordB = RASHI_LORD[rashiBIdx];
  const relAB = GRAHA_FRIEND[lordA]?.[lordB] ?? 0;
  const relBA = GRAHA_FRIEND[lordB]?.[lordA] ?? 0;
  const sumRel = relAB + relBA;
  const maitriScore =
    lordA === lordB ? 5 : sumRel === 2 ? 5 : sumRel === 1 ? 4 : sumRel === 0 ? 3 : sumRel === -1 ? 1 : 0;

  // 6. Gana (max 6)
  const ganaA = NAKSHATRA_GANA[nakA];
  const ganaB = NAKSHATRA_GANA[nakB];
  const ganaScore =
    ganaA === ganaB ? 6 : (ganaA === 0 && ganaB === 1) || (ganaA === 1 && ganaB === 0) ? 5 : ganaA === 2 || ganaB === 2 ? 1 : 3;

  // 7. Bhakoot (max 7) — house distance between Moon Rashis
  const rashiDist = ((rashiBIdx - rashiAIdx + 12) % 12) + 1;
  const bhakootInauspicious = rashiDist === 2 || rashiDist === 12 || rashiDist === 6 || rashiDist === 8 || rashiDist === 5 || rashiDist === 9;
  // Classical exception (Parihara): same lord or mutual friends mitigates Bhakoot dosha partially
  const bhakootMitigated = bhakootInauspicious && maitriScore >= 4;
  const bhakootScore = !bhakootInauspicious ? 7 : bhakootMitigated ? 3.5 : 0;
  const bhakootNote = bhakootMitigated
    ? lordA === lordB
      ? `家庭穩定度、財務共識與長線成長（同宮主星 ${PLANET_ZH_MAP[lordA] || lordA} 減煞）`
      : "家庭穩定度、財務共識與長線成長（主星互為友星減煞）"
    : "家庭穩定度、財務共識與長線成長";

  // 8. Nadi (max 8) — Classical 《Muhurtha Chintamani》 Nadi Dosha Parihara exemptions
  const nadiA = NAKSHATRA_NADI[nakA];
  const nadiB = NAKSHATRA_NADI[nakB];
  let nadiScore = 8;
  let nadiNote = "體質與深層生命能量的互補平衡";
  if (nadiA === nadiB) {
    if (nakA === nakB && padaA !== padaB) {
      nadiScore = 8;
      nadiNote = `體質與深層生命能量（同宿異足免煞：第${padaA}足／第${padaB}足）`;
    } else if (nakA === nakB && rashiAIdx !== rashiBIdx) {
      nadiScore = 8;
      nadiNote = "體質與深層生命能量（同宿異座免煞）";
    } else if (rashiAIdx === rashiBIdx && nakA !== nakB) {
      nadiScore = 6;
      nadiNote = "體質與深層生命能量（同座異宿減煞）";
    } else {
      nadiScore = 0;
    }
  }

  const kootas: AshtakootaKootaItem[] = [
    { key: "varna", nameZh: "種姓層級", sanskrit: "Varna", score: varnaScore, maxScore: 1, detail: "價值觀與精神追求的同頻程度" },
    { key: "vashya", nameZh: "磁場引力", sanskrit: "Vashya", score: vashyaScore, maxScore: 2, detail: "雙方自然默契與互相吸引的張力" },
    { key: "tara", nameZh: "星宿運勢", sanskrit: "Tara", score: taraScore, maxScore: 3, detail: "長期相處的順遂度與彼此幫扶運" },
    { key: "yoni", nameZh: "本能契合", sanskrit: "Yoni", score: yoniScore, maxScore: 4, detail: "生活節奏、親密互動與直覺相容度" },
    { key: "maitri", nameZh: "心智主星", sanskrit: "Graha Maitri", score: maitriScore, maxScore: 5, detail: "月亮守護星友善度，決定日常溝通深度" },
    { key: "gana", nameZh: "氣質性情", sanskrit: "Gana", score: ganaScore, maxScore: 6, detail: "天／人／阿修羅三類核心氣質的磨合度" },
    { key: "bhakoot", nameZh: "宮位財福", sanskrit: "Bhakoot", score: bhakootScore, maxScore: 7, detail: bhakootNote },
    { key: "nadi", nameZh: "能量脈象", sanskrit: "Nadi", score: nadiScore, maxScore: 8, detail: nadiNote },
  ];

  const totalScore = Number(kootas.reduce((acc, k) => acc + k.score, 0).toFixed(1));
  const percentage = Math.round((totalScore / 36) * 100);
  const tier: AshtakootaResult["tier"] =
    totalScore >= 26
      ? "天作之合"
      : totalScore >= 20
      ? "良緣相契"
      : totalScore >= 14
      ? "磨合共進"
      : "考驗較深";

  const symPair = [
    `${RASHI_NAMES[rashiAIdx]}-${NAKSHATRA_NAMES[nakA]}`,
    `${RASHI_NAMES[rashiBIdx]}-${NAKSHATRA_NAMES[nakB]}`,
  ].sort().join("|");
  const summary = composeVedicYogaAndCompatProse({
    seed: `${symPair}|${totalScore}|${tier}`,
    mode: "compat",
    score: totalScore,
    tier,
    headlineFacts: `甲月落${RASHI_NAMES[rashiAIdx]}・${NAKSHATRA_NAMES[nakA]}，乙月落${RASHI_NAMES[rashiBIdx]}・${NAKSHATRA_NAMES[nakB]}`,
  });

  return {
    totalScore,
    maxScore: 36,
    percentage,
    tier,
    nakshatraA: NAKSHATRA_NAMES[nakA],
    nakshatraB: NAKSHATRA_NAMES[nakB],
    rashiA: RASHI_NAMES[rashiAIdx],
    rashiB: RASHI_NAMES[rashiBIdx],
    kootas,
    summary,
  };
}

export interface DailyTarabalaReading {
  dateIso: string;
  weekdayZh: string;
  transitNakshatraName: string;
  transitRashiName: string;
  taraNumber: number; // 1..9
  taraCycle: 1 | 2 | 3; // Janma / Anujanma / Trijanma cycle
  tarabala: VedicTarabalaEntry;
  chandrabala: VedicChandrabalaEntry;
  dayHora: VedicPlanetaryHoraEntry;
  combinedScore: number;
}

const WEEKDAY_ZH = ["週日", "週一", "週二", "週三", "週四", "週五", "週六"] as const;
const WEEKDAY_HORA_KEY: ReadonlyArray<VedicPlanetaryHoraEntry["planetKey"]> = [
  "sun", "moon", "mars", "mercury", "jupiter", "venus", "saturn",
];

/**
 * Deterministic Vedic Tarabala (9-Star Daily Nakshatra Strength) & Chandrabala (12-Rashi Moon Transit)
 * Powered by live astronomical Moon ecliptic longitude minus Lahiri Ayanamsa.
 */
export function calculateDailyTarabalaAndChandrabala(
  natalMoonSiderealDeg: number,
  targetDate: Date = new Date(),
): DailyTarabalaReading {
  const astroTime = Astronomy.MakeTime(targetDate);
  const tropicalMoon = Astronomy.EclipticGeoMoon(astroTime).lon;
  const ayanamsha = computeLahiriAyanamsa(targetDate);
  const transitSiderealMoon = norm360(tropicalMoon - ayanamsha);

  const natalNorm = norm360(natalMoonSiderealDeg);
  const natalNak = Math.floor(natalNorm / (360 / 27)) % 27;
  const transitNak = Math.floor(transitSiderealMoon / (360 / 27)) % 27;
  const diffNak = (transitNak - natalNak + 27) % 27; // 0..26
  const taraNumber = (diffNak % 9) + 1; // 1..9
  const taraCycle = (Math.floor(diffNak / 9) + 1) as 1 | 2 | 3;

  const natalRashi = Math.floor(natalNorm / 30) % 12;
  const transitRashi = Math.floor(transitSiderealMoon / 30) % 12;
  const houseFromNatalMoon = ((transitRashi - natalRashi + 12) % 12) + 1;

  const tarabala = VEDIC_TARABALA_9_DB[taraNumber - 1] ?? VEDIC_TARABALA_9_DB[0];
  const chandrabala = VEDIC_CHANDRABALA_12_DB[houseFromNatalMoon - 1] ?? VEDIC_CHANDRABALA_12_DB[0];
  const dow = targetDate.getDay();
  const horaKey = WEEKDAY_HORA_KEY[dow] ?? "sun";
  const dayHora = VEDIC_PANCHANG_HORA_7_DB.find((h) => h.planetKey === horaKey) ?? VEDIC_PANCHANG_HORA_7_DB[0];

  const chandraBonus = chandrabala.rhythmTier === "旺勢" ? 6 : chandrabala.rhythmTier === "收斂" ? -6 : 0;
  const combinedScore = Math.max(30, Math.min(98, tarabala.score + chandraBonus));
  const y = targetDate.getFullYear();
  const m = String(targetDate.getMonth() + 1).padStart(2, "0");
  const dd = String(targetDate.getDate()).padStart(2, "0");

  return {
    dateIso: `${y}-${m}-${dd}`,
    weekdayZh: WEEKDAY_ZH[dow] ?? "今日",
    transitNakshatraName: NAKSHATRA_NAMES[transitNak] ?? "婁宿",
    transitRashiName: RASHI_NAMES[transitRashi] ?? "牡羊座",
    taraNumber,
    taraCycle,
    tarabala,
    chandrabala,
    dayHora,
    combinedScore,
  };
}

export function calculate7DayTarabalaForecast(
  natalMoonSiderealDeg: number,
  startDate: Date = new Date(),
): DailyTarabalaReading[] {
  const days: DailyTarabalaReading[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(startDate.getTime() + i * 86_400_000);
    days.push(calculateDailyTarabalaAndChandrabala(natalMoonSiderealDeg, d));
  }
  return days;
}
