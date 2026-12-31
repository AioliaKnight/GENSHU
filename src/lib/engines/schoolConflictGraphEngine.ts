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
import { clamp, pickByFingerprint } from "../utils/mathCore";
import { isDayMasterStrongTier } from "../utils/dayMasterStrength";
import { pickClashOrXingTrigger } from "../utils/primaryTrigger";

/**
 * GENSHU · 玄樞 — 跨派系衝突圖譜偵測與仲裁演算法引擎（v11.1 優化版）
 *
 * 升級要點：
 * 1. 14 組具名衝突偵測器（涵蓋東方內部、流派法門、西方內部、東西跨脈與全盤同頻檢核）
 * 2. 峰值加權張力演算法（Peak-Weighted Tension = 0.55 * Max + 0.45 * Avg + 離散度修正）
 * 3. 多元類別平衡排序（Category-Diverse Ranking），避免單一陣營衝突洗版
 * 4. 動態擷取最高落差維度之最強發聲與最銳反證，讓每一筆衝突證據 100% 貼合實算盤面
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


function toSeverityLabel(sev: number): DetectedSchoolConflict["severityLabel"] {
  if (sev >= 74) return "高強度張力";
  if (sev >= 56) return "中度拉扯";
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

/**
 * Category-diverse ranker: selects the highest-severity conflict from each distinct
 * conflict category first, then fills remaining slots (up to maxItems) by raw severity.
 */
function selectDiverseTopConflicts(
  candidates: DetectedSchoolConflict[],
  maxItems = 4
): DetectedSchoolConflict[] {
  const sorted = [...candidates].sort((a, b) => b.severity - a.severity);
  const picked: DetectedSchoolConflict[] = [];
  const seenCategories = new Set<SchoolConflictCategory>();
  const pickedIds = new Set<SchoolConflictId>();

  // Pass 1: top conflict per distinct category
  for (const item of sorted) {
    if (picked.length >= maxItems) break;
    if (!seenCategories.has(item.category)) {
      picked.push(item);
      seenCategories.add(item.category);
      pickedIds.add(item.id);
    }
  }

  // Pass 2: fill remaining slots by highest raw severity
  for (const item of sorted) {
    if (picked.length >= maxItems) break;
    if (!pickedIds.has(item.id)) {
      picked.push(item);
      pickedIds.add(item.id);
    }
  }

  return picked.sort((a, b) => b.severity - a.severity);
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
  const wealthJiAlert = ziwei.huaJiAlerts.find(
    (a) => a.basis.includes("財帛") || a.description.includes("財帛")
  );
  const wealthHasJi = Boolean(
    wealthPalace?.majorStars.some((s) => s.mutagen === "忌") || wealthJiAlert
  );
  if (!isJiYear && annualScore >= 64 && wealthHasJi) {
    detected.push(
      buildEntry(
        "EAST_BAZI_WEALTH_VS_ZIWEI_HUAJI",
        68 + Math.min(20, Math.max(0, annualScore - 64)),
        `八字 ${targetYear} 流年評分 ${annualScore} 分（喜用【${dm.xiYong.join("、")}】順勢進氣）`,
        `紫微財帛宮／流年四化觸及化忌警示（${wealthJiAlert?.basis || "財帛宮"}）`
      )
    );
  }

  // 2. EAST_ZIPING_PATTERN_VS_QIONGTONG_CLIMATE (Detects both full missing & partial auxiliary-only gap)
  const allStems = bazi.pillars.flatMap((p) => [
    p.gan,
    ...(p.hiddenStems || []).map((h) => h.gan),
  ]);
  const qt = auditQiongtongAndDitiansui({
    dayMaster: dm.gan,
    monthBranch: bazi.pillars[1]?.zhi || "寅",
    allStemsAndHidden: allStems,
  });
  const qtFullMissing = Boolean(qt && qt.presentStems.length === 0);
  const qtPartialGap = Boolean(qt && !qtFullMissing && qt.grade.includes("僅見輔候"));
  if (qt && (qtFullMissing || qtPartialGap)) {
    detected.push(
      buildEntry(
        "EAST_ZIPING_PATTERN_VS_QIONGTONG_CLIMATE",
        qtFullMissing ? 75 : 62,
        `子平月令定格【${dm.patternName}】（日主 ${dm.gan}${dm.element}・${dm.strengthLabel}）`,
        `《窮通寶鑑》${dm.gan}生${qt.entry.monthBranch}月${qtFullMissing ? "急缺主調候" : "僅見輔候、尚缺主調候"}「${qt.missingStems.join("、") || qt.entry.priorityStems.join("、")}」（${qt.grade.split("・")[0]}）`
      )
    );
  }

  // 3. EAST_BAZI_STRONG_VS_ZIWEI_PRESSURE
  if (isDayMasterStrongTier(dm.strengthScore) && pressureScore >= 62) {
    detected.push(
      buildEntry(
        "EAST_BAZI_STRONG_VS_ZIWEI_PRESSURE",
        62 + Math.round((pressureScore - 60) * 0.85),
        `八字日主【${dm.gan}${dm.element}】強弱指數 ${dm.strengthScore}（${dm.strengthLabel}）`,
        `紫微 ${targetYear} 流年壓力指數達 ${pressureScore}/100`
      )
    );
  }

  // 4. EAST_DAYBRANCH_CLASH_VS_XIYONG_YEAR
  const clashOrXingTrigger = pickClashOrXingTrigger(natalTriggers);
  const hasClash = Boolean(clashOrXingTrigger);
  if (!isJiYear && annualScore >= 62 && hasClash) {
    detected.push(
      buildEntry(
        "EAST_DAYBRANCH_CLASH_VS_XIYONG_YEAR",
        72,
        `${targetYear} 流年整體偏向喜用推進（${annualScore} 分）`,
        `流年地支觸發原局【${clashOrXingTrigger}】`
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
        75,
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
  const signElement = (sign: string): "火" | "土" | "風" | "水" => {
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
        65,
        `太陽【${natalChart.sunSign}（${sunEl}象）】× 天頂【${natalChart.midheavenSign}】驅動對外開拓`,
        `月亮【${natalChart.moonSign}（${moonEl}象）】重視內在安全感與穩定歸屬`
      )
    );
  }

  // 8. WEST_HD_SPLIT_DEF_VS_SINGLE_FOCUS (New v11.1 detector)
  if (
    humanDesign.definition === "二分人" ||
    humanDesign.definition === "三分人" ||
    humanDesign.definition === "四分人"
  ) {
    detected.push(
      buildEntry(
        "WEST_HD_SPLIT_DEF_VS_SINGLE_FOCUS",
        humanDesign.definition === "二分人" ? 60 : 66,
        `人類圖屬【${humanDesign.definition}】（${humanDesign.definedCenters.length} 個定義中心、${humanDesign.channels.length} 條通道）`,
        `星盤天頂【${natalChart.midheavenSign}】要求對外建立單一清晰的專業辨識招牌`
      )
    );
  }

  // 9. CROSS_BAZI_SHARPNESS_VS_WEST_WATER_CAUTION (New v11.1 detector)
  const sharpPattern = /七殺|傷官|偏財|羊刃|建祿/.test(dm.patternName);
  if (sharpPattern && (moonEl === "水" || moonEl === "土")) {
    detected.push(
      buildEntry(
        "CROSS_BAZI_SHARPNESS_VS_WEST_WATER_CAUTION",
        70,
        `八字成【${dm.patternName}】（${dm.gan}${dm.element}日主，現實戰場自帶開拓銳氣）`,
        `星盤月亮落【${natalChart.moonSign}（${moonEl}象）】，決策底層重視風險安全墊與審慎評估`
      )
    );
  }

  // 10 & 11. CROSS_EAST_OPPORTUNITY_VS_WEST_BURNOUT / CROSS_EAST_TIGHT_VS_WEST_AWAKENING
  // Dynamically cite the actual highest-gap dimension from crossDimensions
  const sortedGapDims = [...crossDimensions].sort(
    (a, b) =>
      Math.abs((b.eastAvg ?? 70) - (b.westAvg ?? 70)) -
      Math.abs((a.eastAvg ?? 70) - (a.westAvg ?? 70))
  );
  const topGapDim = sortedGapDims[0];
  const ewGap = eastAvg - westAvg;
  if (ewGap >= 7) {
    const dimHint = topGapDim
      ? `，尤以【${topGapDim.dimension}】東 ${topGapDim.eastAvg ?? eastAvg} vs 西 ${topGapDim.westAvg ?? westAvg} 落差最顯著`
      : "";
    detected.push(
      buildEntry(
        "CROSS_EAST_OPPORTUNITY_VS_WEST_BURNOUT",
        66 + Math.min(25, Math.round(ewGap * 1.45)),
        `東方五脈均分 ${eastAvg} 分${dimHint}${topGapDim?.strongestVoice ? `（${topGapDim.strongestVoice}）` : ""}`,
        `西方五脈均分 ${westAvg} 分（心理電池與內在節律警示${topGapDim?.sharpestDissent ? `：${topGapDim.sharpestDissent}` : ""}）`
      )
    );
  } else if (ewGap <= -7) {
    const dimHint = topGapDim
      ? `，尤以【${topGapDim.dimension}】東 ${topGapDim.eastAvg ?? eastAvg} vs 西 ${topGapDim.westAvg ?? westAvg} 反差最鮮明`
      : "";
    detected.push(
      buildEntry(
        "CROSS_EAST_TIGHT_VS_WEST_AWAKENING",
        66 + Math.min(25, Math.round(Math.abs(ewGap) * 1.45)),
        `東方五脈均分 ${eastAvg} 分${dimHint}（現實面阻力較高、宜守底盤）`,
        `西方五脈均分 ${westAvg} 分（行運與心理成長動能正值覺醒突破期）`
      )
    );
  }

  // 12. CROSS_EAST_CAREER_PEAK_VS_WEST_LOVE_TENSION
  const careerDim = crossDimensions.find((d) => d.dimension === "事業官祿");
  const loveDim = crossDimensions.find((d) => d.dimension === "感情人際");
  if (careerDim && loveDim) {
    const cScore = careerDim.weightedScore ?? careerDim.confidence;
    const lScore = loveDim.weightedScore ?? loveDim.confidence;
    if (cScore - lScore >= 11 && lScore < 68) {
      detected.push(
        buildEntry(
          "CROSS_EAST_CAREER_PEAK_VS_WEST_LOVE_TENSION",
          62 + Math.min(22, cScore - lScore),
          `事業官祿十脈加權 ${cScore} 分（主攻舞台氣場強勁）`,
          `感情人際十脈加權 ${lScore} 分（關係互動與時間界線相對吃緊）`
        )
      );
    }
  }

  // 13. CROSS_NAME_GAP_VS_NATAL_STRENGTH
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

  // Category-diverse top-4 selection
  const topConflicts =
    detected.length > 0
      ? selectDiverseTopConflicts(detected, 4)
      : [
          buildEntry(
            "CROSS_HIGH_CONSENSUS_GUARD",
            45,
            `東方五脈均分 ${eastAvg} 分，與 ${targetYear} 流年方向一致`,
            `西方五脈均分 ${westAvg} 分，東西同頻無劇烈派系對撞`
          ),
        ];

  // Peak-weighted tension index + cross-dimension dispersion bonus
  const avgDispersion =
    crossDimensions.length > 0
      ? crossDimensions.reduce((acc, d) => acc + (d.dispersion ?? 0), 0) / crossDimensions.length
      : 0;
  const maxSev = topConflicts[0]?.severity ?? 35;
  const avgSev =
    topConflicts.reduce((acc, item) => acc + item.severity, 0) / Math.max(1, topConflicts.length);
  const overallTensionIndex =
    detected.length > 0
      ? clamp(Math.round(maxSev * 0.55 + avgSev * 0.45 + Math.min(6, avgDispersion * 0.25)), 38, 96)
      : 32;

  const dominantConflictType = topConflicts[0].category;
  const distinctCatCount = new Set(topConflicts.map((c) => c.category)).size;
  const conflictSeed = `${bazi.dayMaster.gan}|${bazi.dayMaster.patternName}|${bazi.pillars[0]?.ganZhi || ""}|${targetYear}|${topConflicts[0].id}|${topConflicts[0].severity}|${topConflicts[0].shortTermOwner}|${detected.length}`;
  const executiveArbitration =
    detected.length > 0
      ? pickByFingerprint(conflictSeed, "conflict-exec", [
          `十脈合參在 ${distinctCatCount} 條派系軸線上看到 ${detected.length} 組具名張力，首要焦點落在【${topConflicts[0].title}】（強度 ${topConflicts[0].severity}/100）。面對不同派系給出相反訊號，關鍵在於「分層裁決」：短期防線交給「${topConflicts[0].shortTermOwner}」把關風險，長期方向交給「${topConflicts[0].longTermOwner}」放大複利。`,
          `${bazi.dayMaster.gan}${bazi.dayMaster.element}這張盤在 ${targetYear} 年看到 ${detected.length} 組具名張力，先處理【${topConflicts[0].title}】（強度 ${topConflicts[0].severity}/100）。短期由「${topConflicts[0].shortTermOwner}」守風險，長期由「${topConflicts[0].longTermOwner}」放大可累積的成果。`,
          `派系軸線共 ${distinctCatCount} 條、具名張力 ${detected.length} 組。對${bazi.dayMaster.gan}${bazi.dayMaster.element}來說，先把【${topConflicts[0].title}】讀成分工題：近程交給「${topConflicts[0].shortTermOwner}」，遠程交給「${topConflicts[0].longTermOwner}」。`,
          `${targetYear} 年合參的第一個焦點是【${topConflicts[0].title}】（${topConflicts[0].severity}/100）。像開車同時看後照鏡與導航，${bazi.dayMaster.gan}${bazi.dayMaster.element}先讓「${topConflicts[0].shortTermOwner}」顧安全，再照「${topConflicts[0].longTermOwner}」走遠路。`,
          `具名張力裡，【${topConflicts[0].title}】排在最前。${bazi.dayMaster.gan}日主可先讓「${topConflicts[0].shortTermOwner}」管住眼前風險，再讓「${topConflicts[0].longTermOwner}」決定長期押注。`,
          `這 ${detected.length} 組張力不必一次裁完。先對準【${topConflicts[0].title}】，用「${topConflicts[0].shortTermOwner}」守短期，用「${topConflicts[0].longTermOwner}」看長期。`,
          `把各派不同意見想像成買房時的兩位顧問：看【${topConflicts[0].title}】時，「${topConflicts[0].shortTermOwner}」提醒你算頭期款與漏水，「${topConflicts[0].longTermOwner}」陪你挑十年後還保值的地段。`,
          `訊號打架並不代表盤不好——在【${topConflicts[0].title}】（強度 ${topConflicts[0].severity}/100）上，${bazi.dayMaster.gan}${bazi.dayMaster.element}剛好可以讓「${topConflicts[0].shortTermOwner}」當煞車、「${topConflicts[0].longTermOwner}」當油門。`,
          `合參像雙人協奏，兩隻手彈不同聲部反而更有層次：面對【${topConflicts[0].title}】，近處聽「${topConflicts[0].shortTermOwner}」，遠處聽「${topConflicts[0].longTermOwner}」，節奏自然就順。`,
          `從 ${bazi.pillars[0]?.ganZhi || ""} 起盤往外看，${targetYear} 年最值得留意的是【${topConflicts[0].title}】；短期防漏交給「${topConflicts[0].shortTermOwner}」，長線佈局交給「${topConflicts[0].longTermOwner}」。`,
          `這組【${topConflicts[0].title}】（${bazi.dayMaster.patternName}底盤）其實像晴雨並存的天氣：出門帶傘交給「${topConflicts[0].shortTermOwner}」，決定目的地交給「${topConflicts[0].longTermOwner}」。`,
          `與其硬逼所有體系講同一句話，不如把【${topConflicts[0].title}】拆兩欄：本季照「${topConflicts[0].shortTermOwner}」守邊界，未來三年照「${topConflicts[0].longTermOwner}」做累積。`,
        ])
      : pickByFingerprint(conflictSeed, "conflict-calm", [
          `東西十脈與內部派系高度同頻（張力指數僅 ${overallTensionIndex}/100），無劇烈派系對撞；今年適合將 80% 精力直接押注核心主線，同時保留事前停損檢核避免順風盲點。`,
          `${targetYear} 年派系訊號大致同向（張力指數 ${overallTensionIndex}/100）。${bazi.dayMaster.gan}日主可把力氣收在主線，並保留停損檢核。`,
          `內部派系沒有劇烈對撞，${bazi.dayMaster.gan}${bazi.dayMaster.element}的張力指數僅 ${overallTensionIndex}/100。適合推進核心主線，同時寫下可撤回的條件。`,
          `這一年各派看法少見地站同一排（張力指數 ${overallTensionIndex}/100），${bazi.dayMaster.patternName}就像遇上直行綠燈——專心踩穩節奏，順便留意路邊限速即可。`,
          `不同體系對${bazi.dayMaster.gan}${bazi.dayMaster.element}在 ${targetYear} 年給出接近的建議（張力 ${overallTensionIndex}/100），省下猜方向的時間，把心力全放在把代表作做漂亮。`,
          `張力指數維持在平順的 ${overallTensionIndex}/100，內部摩擦不大；趁清爽窗口把原本拖著的主線往前提一格，同時留好基本安全墊。`,
        ]);

  return {
    overallTensionIndex,
    dominantConflictType,
    executiveArbitration,
    conflicts: topConflicts,
  };
}
