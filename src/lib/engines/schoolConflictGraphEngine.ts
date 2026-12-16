import type {
  BaziResult,
  CrossVerificationItem,
  HumanDesignResult,
  NameologyResult,
  NatalChartResult,
  ZiWeiResult,
} from "../types";
import {
  SCHOOL_CONFLICT_ARBITRATION_DB,
  type SchoolConflictCategory,
  type SchoolConflictId,
} from "../data/schoolConflictArbitrationDB";
import { auditQiongtongAndDitiansui } from "../data/baziQiongtongDitiansuiDB";
import { findZiWeiPalace } from "../data/ziweiSynthesisDB";

/**
 * GENSHU · 玄樞 — 跨派系衝突圖譜偵測與仲裁演算法引擎（v11.0 Phase 1）
 *
 * 100% 確定性偵測東方內部、流派法門、西方內部與東西跨脈之具名衝突，
 * 計算衝突強度（0–100）、附上即時實算證據節點，並輸出雙派對話與分層仲裁規則。
 */

export interface DetectedSchoolConflict {
  id: SchoolConflictId;
  category: SchoolConflictCategory;
  title: string;
  severity: number; // 0-100
  severityLabel: "高強度張力" | "中度拉扯" | "溫和提醒";
  schoolAName: string;
  schoolBName: string;
  evidenceA: string;
  evidenceB: string;
  schoolAVoice: string;
  schoolBVoice: string;
  whyTheyDisagree: string;
  realLifeFeeling: string;
  arbitrationRule: string;
  dualTrackAction: string;
  shortTermOwner: string;
  longTermOwner: string;
}

export interface SchoolConflictReport {
  overallTensionIndex: number; // 0-100
  dominantConflictType: SchoolConflictCategory;
  executiveArbitration: string;
  conflicts: DetectedSchoolConflict[];
}

function clamp(n: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(n)));
}

function toSeverityLabel(sev: number): DetectedSchoolConflict["severityLabel"] {
  if (sev >= 74) return "高強度張力";
  if (sev >= 54) return "中度拉扯";
  return "溫和提醒";
}

function buildEntry(
  id: SchoolConflictId,
  severity: number,
  evidenceA: string,
  evidenceB: string
): DetectedSchoolConflict {
  const script = SCHOOL_CONFLICT_ARBITRATION_DB[id];
  const clampedSev = clamp(severity, 35, 96);
  return {
    id,
    category: script.category,
    title: script.title,
    severity: clampedSev,
    severityLabel: toSeverityLabel(clampedSev),
    schoolAName: script.schoolAName,
    schoolBName: script.schoolBName,
    evidenceA,
    evidenceB,
    schoolAVoice: script.schoolAVoice,
    schoolBVoice: script.schoolBVoice,
    whyTheyDisagree: script.whyTheyDisagree,
    realLifeFeeling: script.realLifeFeeling,
    arbitrationRule: script.arbitrationRule,
    dualTrackAction: script.dualTrackAction,
    shortTermOwner: script.shortTermOwner,
    longTermOwner: script.longTermOwner,
  };
}

export function buildSchoolConflictReport(params: {
  bazi: BaziResult;
  ziwei: ZiWeiResult;
  natalChart: NatalChartResult;
  humanDesign: HumanDesignResult;
  nameology: NameologyResult;
  crossDimensions: CrossVerificationItem[];
  targetYear: number;
  annualScore: number;
  isJiYear: boolean;
  pressureScore: number;
  eastAvg: number;
  westAvg: number;
  natalTriggers: string[];
}): SchoolConflictReport {
  const {
    bazi,
    ziwei,
    natalChart,
    humanDesign,
    nameology,
    crossDimensions,
    targetYear,
    annualScore,
    isJiYear,
    pressureScore,
    eastAvg,
    westAvg,
    natalTriggers,
  } = params;

  const dm = bazi.dayMaster;
  const detected: DetectedSchoolConflict[] = [];

  // 1. EAST_BAZI_WEALTH_VS_ZIWEI_HUAJI
  const wealthPalace = findZiWeiPalace(ziwei.palaces, "財帛");
  const wealthHasJi = Boolean(
    wealthPalace?.majorStars.some((s) => s.mutagen === "忌") ||
      ziwei.huaJiAlerts.some((a) => a.basis.includes("財帛") || a.basis.includes("流年") || a.description.includes("財"))
  );
  if (!isJiYear && annualScore >= 64 && wealthHasJi) {
    detected.push(
      buildEntry(
        "EAST_BAZI_WEALTH_VS_ZIWEI_HUAJI",
        68 + Math.min(20, Math.max(0, annualScore - 64)),
        `八字 ${targetYear} 流年評分 ${annualScore} 分（喜用【${dm.xiYong.join("、")}】順勢進氣）`,
        `紫微財帛宮／流年四化觸及化忌警示（${ziwei.huaJiAlerts[0]?.basis || "財帛宮"}）`
      )
    );
  }

  // 2. EAST_ZIPING_PATTERN_VS_QIONGTONG_CLIMATE
  const allStems = bazi.pillars.flatMap((p) => [
    p.gan,
    ...(p.hiddenStems || []).map((h) => h.gan),
  ]);
  const qt = auditQiongtongAndDitiansui({
    dayMaster: dm.gan,
    monthBranch: bazi.pillars[1]?.zhi || "寅",
    allStemsAndHidden: allStems,
  });
  const qtMissing = Boolean(qt && qt.presentStems.length === 0);
  if (qt && qtMissing) {
    detected.push(
      buildEntry(
        "EAST_ZIPING_PATTERN_VS_QIONGTONG_CLIMATE",
        70,
        `子平月令定格【${dm.patternName}】（日主 ${dm.gan}${dm.element}・${dm.strengthLabel}）`,
        `《窮通寶鑑》${dm.gan}生${qt.entry.monthBranch}月急需調候「${qt.entry.priorityStems.join("、")}」，原局透出偏弱`
      )
    );
  }

  // 3. EAST_BAZI_STRONG_VS_ZIWEI_PRESSURE
  if (dm.strengthScore >= 54 && pressureScore >= 62) {
    detected.push(
      buildEntry(
        "EAST_BAZI_STRONG_VS_ZIWEI_PRESSURE",
        62 + Math.round((pressureScore - 60) * 0.8),
        `八字日主【${dm.gan}${dm.element}】強弱指數 ${dm.strengthScore}（${dm.strengthLabel}）`,
        `紫微 ${targetYear} 流年壓力指數達 ${pressureScore}/100`
      )
    );
  }

  // 4. EAST_DAYBRANCH_CLASH_VS_XIYONG_YEAR
  const hasClash = natalTriggers.some((t) => t.includes("沖") || t.includes("刑"));
  if (!isJiYear && annualScore >= 62 && hasClash) {
    detected.push(
      buildEntry(
        "EAST_DAYBRANCH_CLASH_VS_XIYONG_YEAR",
        72,
        `${targetYear} 流年整體偏向喜用推進（${annualScore} 分）`,
        `流年地支觸發原局【${natalTriggers[0]}】`
      )
    );
  }

  // 5. WEST_ASTRO_FIRE_IMPULSE_VS_HD_WAIT
  const fireSigns = new Set(["白羊座", "獅子座", "射手座", "牡羊座"]);
  const mars = natalChart.planets.find((p) => p.name === "火星");
  const hasFireImpulse =
    fireSigns.has(natalChart.sunSign) ||
    fireSigns.has(natalChart.ascendantSign) ||
    Boolean(mars && fireSigns.has(mars.sign));
  const hdNeedsWait =
    humanDesign.strategy.includes("等待") || humanDesign.authority.includes("情緒");
  if (hasFireImpulse && hdNeedsWait) {
    detected.push(
      buildEntry(
        "WEST_ASTRO_FIRE_IMPULSE_VS_HD_WAIT",
        74,
        `西洋星盤帶火象驅動（太陽${natalChart.sunSign}／火星${mars?.sign || natalChart.ascendantSign}）`,
        `人類圖【${humanDesign.type}】策略要求「${humanDesign.strategy}」・權威「${humanDesign.authority.split("（")[0]}」`
      )
    );
  }

  // 6. WEST_SATURN_TENSION_VS_JUPITER_EXPANSION
  const tensionCount = natalChart.aspects.filter((a) => a.nature === "張力").length;
  const harmonyCount = natalChart.aspects.filter((a) => a.nature === "和諧").length;
  if (tensionCount >= 2 && harmonyCount >= 2) {
    const tAsp = natalChart.aspects.find((a) => a.nature === "張力");
    const hAsp = natalChart.aspects.find((a) => a.nature === "和諧");
    detected.push(
      buildEntry(
        "WEST_SATURN_TENSION_VS_JUPITER_EXPANSION",
        60 + Math.min(20, tensionCount * 4),
        `和諧相位 ${harmonyCount} 組（如 ${hAsp ? `${hAsp.planetA}${hAsp.type}${hAsp.planetB}` : "三合順流"}）`,
        `張力相位 ${tensionCount} 組（如 ${tAsp ? `${tAsp.planetA}${tAsp.type}${tAsp.planetB}` : "四分磨礪"}）`
      )
    );
  }

  // 7. WEST_SUN_DRIVE_VS_MOON_SECURITY
  const signElement = (sign: string): string => {
    if (["白羊座", "牡羊座", "獅子座", "射手座"].includes(sign)) return "火";
    if (["金牛座", "處女座", "摩羯座"].includes(sign)) return "土";
    if (["雙子座", "天秤座", "水瓶座"].includes(sign)) return "風";
    return "水";
  };
  const sunEl = signElement(natalChart.sunSign);
  const moonEl = signElement(natalChart.moonSign);
  if ((sunEl === "火" || sunEl === "風") && (moonEl === "水" || moonEl === "土")) {
    detected.push(
      buildEntry(
        "WEST_SUN_DRIVE_VS_MOON_SECURITY",
        64,
        `太陽【${natalChart.sunSign}（${sunEl}象）】× 天頂【${natalChart.midheavenSign}】驅動對外開拓`,
        `月亮【${natalChart.moonSign}（${moonEl}象）】重視內在安全感與穩定歸屬`
      )
    );
  }

  // 8 & 9. CROSS_EAST_OPPORTUNITY_VS_WEST_BURNOUT / CROSS_EAST_TIGHT_VS_WEST_AWAKENING
  const ewGap = eastAvg - westAvg;
  if (ewGap >= 8) {
    detected.push(
      buildEntry(
        "CROSS_EAST_OPPORTUNITY_VS_WEST_BURNOUT",
        66 + Math.min(24, Math.round(ewGap * 1.4)),
        `東方五脈均分 ${eastAvg} 分（外在舞台與流年資源偏有利）`,
        `西方五脈均分 ${westAvg} 分（心理電池與內在節律出現耗損警示）`
      )
    );
  } else if (ewGap <= -8) {
    detected.push(
      buildEntry(
        "CROSS_EAST_TIGHT_VS_WEST_AWAKENING",
        66 + Math.min(24, Math.round(Math.abs(ewGap) * 1.4)),
        `東方五脈均分 ${eastAvg} 分（流年現實面阻力較高、宜守底盤）`,
        `西方五脈均分 ${westAvg} 分（行運與心理成長動能正值覺醒突破期）`
      )
    );
  }

  // 10. CROSS_EAST_CAREER_PEAK_VS_WEST_LOVE_TENSION
  const careerDim = crossDimensions.find((d) => d.dimension === "事業官祿");
  const loveDim = crossDimensions.find((d) => d.dimension === "感情人際");
  if (careerDim && loveDim) {
    const cScore = careerDim.weightedScore ?? careerDim.confidence;
    const lScore = loveDim.weightedScore ?? loveDim.confidence;
    if (cScore - lScore >= 12) {
      detected.push(
        buildEntry(
          "CROSS_EAST_CAREER_PEAK_VS_WEST_LOVE_TENSION",
          62 + Math.min(20, cScore - lScore),
          `事業官祿十脈加權 ${cScore} 分（主攻舞台氣場強勁）`,
          `感情人際十脈加權 ${lScore} 分（關係互動與時間界線相對吃緊）`
        )
      );
    }
  }

  // 11. CROSS_NAME_GAP_VS_NATAL_STRENGTH
  if (nameology.baziMatchScore < 68 && eastAvg >= 68) {
    detected.push(
      buildEntry(
        "CROSS_NAME_GAP_VS_NATAL_STRENGTH",
        58,
        `本命東方五脈均分 ${eastAvg} 分（先天格局底氣紮實）`,
        `康熙姓名四維核帳 ${nameology.baziMatchScore}/100（三才【${nameology.sanCai}】補益力道偏弱）`
      )
    );
  }

  // Sort by severity descending & keep top 4 distinct conflicts
  detected.sort((a, b) => b.severity - a.severity);
  const topConflicts =
    detected.length > 0
      ? detected.slice(0, 4)
      : [
          buildEntry(
            "CROSS_HIGH_CONSENSUS_GUARD",
            46,
            `東方五脈均分 ${eastAvg} 分，與 ${targetYear} 流年方向一致`,
            `西方五脈均分 ${westAvg} 分，東西同頻無劇烈派系對撞`
          ),
        ];

  const overallTensionIndex =
    detected.length > 0
      ? clamp(
          Math.round(
            topConflicts.reduce((acc, item) => acc + item.severity, 0) / topConflicts.length
          ),
          35,
          95
        )
      : 32;

  const dominantConflictType = topConflicts[0].category;
  const executiveArbitration =
    detected.length > 0
      ? `演算法在十脈結構中偵測到 ${detected.length} 組具名派系張力，首要焦點為【${topConflicts[0].title}】（張力 ${topConflicts[0].severity}/100）。面對不同派系給出相反訊號時，核心原則在於「分層裁決」：短期動作交給「${topConflicts[0].shortTermOwner}」把關風險，長期方向交給「${topConflicts[0].longTermOwner}」放大複利。`
      : `東西十脈與內部派系高度同頻（張力指數僅 ${overallTensionIndex}/100），無劇烈派系對撞；今年適合將 80% 精力直接押注核心主線，同時保留事前停損檢核避免順風盲點。`;

  return {
    overallTensionIndex,
    dominantConflictType,
    executiveArbitration,
    conflicts: topConflicts,
  };
}
