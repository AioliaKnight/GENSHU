import * as Astronomy from "astronomy-engine";
import type { NatalAspect, NatalPlanetPosition } from "../types";
import { ZODIAC_SIGNS, norm360 } from "../utils/astroCore";
import { computeAngularSeparationDeg, resolveHellenisticProfectionCore } from "./classicalConstants";

/**
 * Western Chart Aspect Patterns (Grand Trine, T-Square, Grand Cross, Kite, Yod, Stellium),
 * Classical Hellenistic Annual Profections (年主星小限法) & NASA Exact Solar Return (太陽返照) Engine.
 */

export interface SolarReturnResult {
  targetYear: number;
  age: number;
  exactUtcIso: string;
  natalSunLongitude: number;
  returnSunLongitude: number;
  arcErrorDeg: number;
  sunSign: string;
  degreeInSign: number;
  summary: string;
}

export interface ChartAspectPattern {
  id: string;
  type: "大三角" | "風箏格局" | "T三角" | "大十字" | "上帝之指" | "星群聚集";
  enName: string;
  planets: string[];
  tone: "jade" | "gold" | "cinnabar" | "indigo";
  summary: string;
  advice: string;
}

export interface AnnualProfectionYear {
  year: number;
  age: number;
  house: number;
  sign: string;
  timeLord: string;
  theme: string;
  isCurrent: boolean;
}

export interface AnnualProfectionOverview {
  current: AnnualProfectionYear;
  timeline: AnnualProfectionYear[];
}

const HOUSE_PROFECTION_THEME: Record<number, string> = {
  1: "自我定位、個人形象、健康體能與全新週期啟動",
  2: "個人財庫、主動收入、資源定價與核心價值觀",
  3: "學習進修、溝通寫作、短途移動與同儕協作",
  4: "家庭根基、居住環境、內在安全感與不動產規劃",
  5: "創意輸出、戀愛魅力、作品發表與才華變現",
  6: "日常節律、工作流程、健康管理與專業技能打磨",
  7: "重要伴侶、核心合夥、合約結盟與一對一關係",
  8: "共同資產、深層轉化、投資分潤與心理重塑",
  9: "遠行拓展、高等教育、跨界視野與出版傳播",
  10: "事業巔峰、公眾名聲、領導職權與長期代表作",
  11: "社群人脈、團隊願景、跨界資源與長期目標兌現",
  12: "沉澱休整、幕後佈局、潛意識清理與舊課題收尾",
};

/**
 * Detects major geometric aspect patterns (Grand Trine, Kite, T-Square, Grand Cross, Yod)
 * and Stelliums (3+ planets in the same sign or house).
 */
export function detectChartAspectPatterns(
  planets: NatalPlanetPosition[],
  aspects: NatalAspect[]
): ChartAspectPattern[] {
  const patterns: ChartAspectPattern[] = [];

  // Normalize planet labels (strip leading astronomical symbols, variation selectors & retrograde mark)
  const normName = (raw: string) =>
    raw.replace(/[☉☽☿♀♂♃♄♅♆♇☊\uFE0E℞\s]/g, "");

  // Pre-index aspect adjacency into O(1) Set keyed by type + sorted normalized planet pair
  const aspectIndex = new Set<string>();
  for (const asp of aspects) {
    const pA = normName(asp.planetA);
    const pB = normName(asp.planetB);
    const pairKey = pA < pB ? `${pA}|${pB}` : `${pB}|${pA}`;
    aspectIndex.add(`${asp.type}:${pairKey}`);
  }
  const hasAspect = (a: string, b: string, type: NatalAspect["type"]) => {
    const na = normName(a);
    const nb = normName(b);
    const pairKey = na < nb ? `${na}|${nb}` : `${nb}|${na}`;
    return aspectIndex.has(`${type}:${pairKey}`);
  };

  const corePlanets = planets.slice(0, 10);
  const names = corePlanets.map((p) => p.name);

  // 1. Grand Trine & Kite
  const trineTriples: [string, string, string][] = [];
  for (let i = 0; i < names.length; i++) {
    for (let j = i + 1; j < names.length; j++) {
      if (!hasAspect(names[i], names[j], "三分拱")) continue;
      for (let k = j + 1; k < names.length; k++) {
        if (hasAspect(names[i], names[k], "三分拱") && hasAspect(names[j], names[k], "三分拱")) {
          trineTriples.push([names[i], names[j], names[k]]);
        }
      }
    }
  }

  for (const [a, b, c] of trineTriples.slice(0, 2)) {
    // Check Kite: a 4th planet opposing one vertex and sextiling the other two
    const kiteApex = names.find(
      (d) =>
        d !== a &&
        d !== b &&
        d !== c &&
        ((hasAspect(d, a, "二分沖") && hasAspect(d, b, "六分相") && hasAspect(d, c, "六分相")) ||
          (hasAspect(d, b, "二分沖") && hasAspect(d, a, "六分相") && hasAspect(d, c, "六分相")) ||
          (hasAspect(d, c, "二分沖") && hasAspect(d, a, "六分相") && hasAspect(d, b, "六分相")))
    );

    if (kiteApex) {
      patterns.push({
        id: `kite-${a}-${b}-${c}-${kiteApex}`,
        type: "風箏格局",
        enName: "Kite",
        planets: [a, b, c, kiteApex],
        tone: "gold",
        summary: `${a}・${b}・${c} 組成大三角，並由「${kiteApex}」形成對分衝刺軸，把順流天賦轉化為可落地的高峰成就。`,
        advice: `善用「${kiteApex}」的焦點突破力，避免只停留在舒適區，把天賦導向具體代表作。`,
      });
    } else {
      patterns.push({
        id: `grand-trine-${a}-${b}-${c}`,
        type: "大三角",
        enName: "Grand Trine",
        planets: [a, b, c],
        tone: "jade",
        summary: `${a}・${b}・${c} 互成三分拱（120°），形成高度和諧的天然才華循環與強大護城河。`,
        advice: "天賦運轉極為流暢，刻意設定外部挑戰目標更能把順流優勢轉化為實質成果。",
      });
    }
  }

  // 2. T-Square & Grand Cross
  const oppositions = aspects.filter((asp) => asp.type === "二分沖");
  let grandCrossCount = 0;
  let tSquareCount = 0;

  for (let i = 0; i < oppositions.length; i++) {
    const opp = oppositions[i];
    const oppA = normName(opp.planetA);
    const oppB = normName(opp.planetB);
    const apexes = names.filter((n) => {
      const nn = normName(n);
      return nn !== oppA && nn !== oppB && hasAspect(n, opp.planetA, "四分刑") && hasAspect(n, opp.planetB, "四分刑");
    });

    if (apexes.length >= 2 && hasAspect(apexes[0], apexes[1], "二分沖") && grandCrossCount < 1) {
      grandCrossCount++;
      patterns.push({
        id: `grand-cross-${opp.planetA}-${opp.planetB}-${apexes[0]}-${apexes[1]}`,
        type: "大十字",
        enName: "Grand Cross",
        planets: [opp.planetA, opp.planetB, apexes[0], apexes[1]],
        tone: "cinnabar",
        summary: `${opp.planetA}・${opp.planetB}・${apexes[0]}・${apexes[1]} 構成四方張力軸，承壓度高且蘊含極強的破局與統御潛力。`,
        advice: "關鍵在於抓出單一核心目標分階段推進，切忌四面同時作戰耗散能量。",
      });
    } else if (apexes.length >= 1 && tSquareCount < 2) {
      tSquareCount++;
      const apex = apexes[0];
      patterns.push({
        id: `t-square-${opp.planetA}-${opp.planetB}-${apex}`,
        type: "T三角",
        enName: "T-Square",
        planets: [opp.planetA, opp.planetB, apex],
        tone: "cinnabar",
        summary: `${opp.planetA} 與 ${opp.planetB} 對分拉扯，所有張力集中釋放於頂點「${apex}」，帶來極強的野心與成長動能。`,
        advice: `將焦點轉化為「${apex}」領域的專業深耕，此處既是壓力源，也是成就突破口。`,
      });
    }
  }

  // 3. Yod (Finger of God): two planets in sextile (60°) + 3rd at ~150° (±3.5°) from both
  let yodFound = false;
  const sextiles = aspects.filter((asp) => asp.type === "六分相");
  for (const sx of sextiles) {
    if (yodFound) break;
    const pA = corePlanets.find((p) => normName(p.name) === normName(sx.planetA));
    const pB = corePlanets.find((p) => normName(p.name) === normName(sx.planetB));
    if (!pA || !pB) continue;
    for (const apex of corePlanets) {
      if (apex.name === pA.name || apex.name === pB.name) continue;
      const dA = Math.abs(computeAngularSeparationDeg(apex.longitude, pA.longitude) - 150);
      const dB = Math.abs(computeAngularSeparationDeg(apex.longitude, pB.longitude) - 150);
      if (dA <= 3.5 && dB <= 3.5) {
        yodFound = true;
        patterns.push({
          id: `yod-${pA.name}-${pB.name}-${apex.name}`,
          type: "上帝之指",
          enName: "Yod",
          planets: [pA.name, pB.name, apex.name],
          tone: "indigo",
          summary: `${pA.name} 與 ${pB.name} 六分相並共同指向頂點「${apex.name}」（150°），象徵獨特的人生使命與非典型專長。`,
          advice: `在「${apex.name}」相關領域走出一條專屬自己的路線，往往能在轉折期展現不可替代的價值。`,
        });
        break;
      }
    }
  }

  // 4. Stellium (3+ planets in same sign)
  const bySign = new Map<string, string[]>();
  for (const p of corePlanets) {
    const arr = bySign.get(p.sign) || [];
    arr.push(p.name);
    bySign.set(p.sign, arr);
  }
  for (const [sign, pList] of bySign.entries()) {
    if (pList.length >= 3) {
      patterns.push({
        id: `stellium-${sign}`,
        type: "星群聚集",
        enName: "Stellium",
        planets: pList,
        tone: "gold",
        summary: `共有 ${pList.length} 顆核心星體（${pList.join("、")}）高度集中於${sign}，能量高度聚焦且辨識度極高。`,
        advice: `將資源與注意力押注在${sign}代表的核心領域，容易形成別人難以複製的專精優勢。`,
      });
    }
  }

  return patterns;
}

/**
 * Classical Hellenistic Annual Profections (年主星小限法) with 5-year rolling timeline.
 */
export function calculateAnnualProfection(
  birthDateStr: string,
  ascSign: string,
  targetYear = new Date().getFullYear()
): AnnualProfectionOverview {
  const parts = birthDateStr.split("-").map(Number);
  const birthYear = parts[0] || 1995;
  const birthMonth = Math.min(12, Math.max(1, parts[1] || 1));
  const birthDay = Math.min(31, Math.max(1, parts[2] || 1));

  // Classical Hellenistic Profection shifts strictly on the native's birthday (Solar Return)
  const now = new Date();
  const isBeforeBirthdayThisYear =
    targetYear === now.getFullYear() &&
    (now.getMonth() + 1 < birthMonth ||
      (now.getMonth() + 1 === birthMonth && now.getDate() < birthDay));
  const birthdayOffset = isBeforeBirthdayThisYear ? -1 : 0;

  const buildYear = (yr: number): AnnualProfectionYear => {
    const core = resolveHellenisticProfectionCore(yr - birthYear + birthdayOffset, ascSign);
    return {
      year: yr,
      age: core.age,
      house: core.activatedHouse,
      sign: core.profectedSign,
      timeLord: core.timeLordZh,
      theme: HOUSE_PROFECTION_THEME[core.activatedHouse],
      isCurrent: yr === targetYear,
    };
  };

  const timeline = [
    buildYear(targetYear - 1),
    buildYear(targetYear),
    buildYear(targetYear + 1),
    buildYear(targetYear + 2),
    buildYear(targetYear + 3),
  ];

  return {
    current: timeline[1],
    timeline,
  };
}

/** Canonical non-colliding alias for barrel export alongside fengShuiAndCyclesEngine.calculateAnnualProfection */
export const calculateAnnualProfectionTimeline = calculateAnnualProfection;

/**
 * Exact NASA VSOP87 Solar Return (太陽返照) Timestamp Solver.
 * Finds the exact UTC instant in `targetYear` when geocentric apparent Solar longitude
 * returns to `natalSunLongitude` via iterative Newton-secant convergence (< 0.0001°).
 */
export function calculateSolarReturn(
  natalSunLongitude: number,
  birthDateStr: string,
  targetYear = new Date().getFullYear()
): SolarReturnResult {
  const parts = birthDateStr.split("-").map(Number);
  const birthYear = parts[0] || 1995;
  const birthMonth = Math.min(12, Math.max(1, parts[1] || 6));
  const birthDay = Math.min(28, Math.max(1, parts[2] || 15));

  const targetLon = norm360(natalSunLongitude);
  let guessMs = Date.UTC(targetYear, birthMonth - 1, birthDay, 12, 0, 0);

  let returnLon = targetLon;
  let arcErrorDeg = 0;

  for (let i = 0; i < 10; i++) {
    const curLon = norm360(Astronomy.SunPosition(new Date(guessMs)).elon);
    let diff = targetLon - curLon;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;
    returnLon = curLon;
    arcErrorDeg = Math.abs(diff);
    if (arcErrorDeg < 0.0001) break;

    const lonPlus = norm360(Astronomy.SunPosition(new Date(guessMs + 3600_000)).elon);
    let dLonPerHr = lonPlus - curLon;
    if (dLonPerHr > 180) dLonPerHr -= 360;
    if (dLonPerHr < -180) dLonPerHr += 360;
    const ratePerDay = Math.max(0.92, Math.min(1.05, dLonPerHr * 24));
    guessMs += (diff / ratePerDay) * 86_400_000;
  }

  const finalDate = new Date(Math.round(guessMs));
  returnLon = norm360(Astronomy.SunPosition(finalDate).elon);
  let finalDiff = targetLon - returnLon;
  if (finalDiff > 180) finalDiff -= 360;
  if (finalDiff < -180) finalDiff += 360;
  arcErrorDeg = Math.round(Math.abs(finalDiff) * 1_000_000) / 1_000_000;

  const signIdx = Math.floor(targetLon / 30) % 12;
  const sunSign = ZODIAC_SIGNS[signIdx];
  const degreeInSign = Math.round((targetLon % 30) * 100) / 100;
  const age = Math.max(0, targetYear - birthYear);

  return {
    targetYear,
    age,
    exactUtcIso: finalDate.toISOString(),
    natalSunLongitude: Math.round(targetLon * 10000) / 10000,
    returnSunLongitude: Math.round(returnLon * 10000) / 10000,
    arcErrorDeg,
    sunSign,
    degreeInSign,
    summary: `${targetYear} 年太陽精準回歸本命 ${sunSign} ${degreeInSign.toFixed(2)}°（UTC ${finalDate.toISOString().slice(0, 16).replace("T", " ")}），啟動第 ${age} 歲年度太陽週期。`,
  };
}
