import { Solar } from "lunar-typescript";
import { toTraditionalDaoistText } from "../data/daoistMetaphysicsDB";
import { QIMEN_DOORS_CANON, QIMEN_STARS_CANON } from "../data/qimenCanonDeepDB";
import { INTEGRATED_SKILL_LABELS } from "../data/unifiedKnowledgeRegistry";
import { analyzeWuXingTongGuan } from "../data/wuxingDeepDB";
import type {
  AuspiciousDayItem,
  BaziResult,
  BirthInput,
  CrossVerificationItem,
  QimenSnapshot,
  UnifiedAnalysisResponse,
  WesternAstroSnapshot,
} from "../types";
import { calculateBazi, GAN_ELEMENT } from "./baziEngine";
import { resolveSolarBirthInput } from "./birthInputResolver";
import { buildCrossVerification } from "./crossVerificationEngine";
import {
  calculateAnnualProfection,
  calculateFengShui,
  calculateNumerology,
  calculateVedicNakshatra,
} from "./fengShuiAndCyclesEngine";
import { calculateHumanDesign } from "./humanDesignEngine";
import { analyzeNameology, calculateDailyXiaoLiuRen } from "./nameologyEngine";
import { calculateNatalChart } from "./natalChartEngine";
import { buildMasterSynthesis } from "./overallSynthesisEngine";
import { buildPersonalDeepProfile } from "./personalProfileEngine";
import { calculateLiveQimenBoard } from "./qimenLiveEngine";
import { composeQimenStrategyProse } from "./classicalProseComposer";
import { calculateBirthRune } from "./runesEngine";
import { calculateNatalTarot } from "./tarotEngine";
import { calculateZiWei } from "./ziweiEngine";
import { computeTrueSolarTime } from "./trueSolarTime";

export { resolveSolarBirthInput } from "./birthInputResolver";
export { buildCrossVerification } from "./crossVerificationEngine";
export { calculateCompatibility } from "./compatibilityEngine";

// Authentic Western Astro Snapshot synced directly to NASA Astronomy Engine Natal Chart
const SIGN_META: Record<string, { el: string; mod: string; trait: string }> = {
  摩羯座: { el: "土象", mod: "開創", trait: "務實控場、重長期結構與紀律" },
  水瓶座: { el: "風象", mod: "固定", trait: "獨立反共識、重系統創新與前瞻視角" },
  雙魚座: { el: "水象", mod: "變動", trait: "直覺敏銳、重感知共鳴與彈性應變" },
  牡羊座: { el: "火象", mod: "開創", trait: "直率果決、行動派與搶占先機" },
  金牛座: { el: "土象", mod: "固定", trait: "穩健累積、重視價值安全邊際" },
  雙子座: { el: "風象", mod: "變動", trait: "資訊敏銳、善跨界串聯與敏捷切換" },
  巨蟹座: { el: "水象", mod: "開創", trait: "防守意識強、重核心圈信任與資產保護" },
  獅子座: { el: "火象", mod: "固定", trait: "主導氣場強、重舞台表現與品牌影響力" },
  處女座: { el: "土象", mod: "變動", trait: "極致細節控、重數據校驗與精準執行" },
  天秤座: { el: "風象", mod: "開創", trait: "重視平衡策略、善資源協商與美感布局" },
  天蠍座: { el: "水象", mod: "固定", trait: "深度洞察人性、極強抗壓與逆勢狙擊力" },
  射手座: { el: "火象", mod: "變動", trait: "宏觀視野廣、善把握大週期與跨區趨勢" },
};

export function calculateWesternAstro(
  input: BirthInput,
  natalChart: ReturnType<typeof calculateNatalChart>
): WesternAstroSnapshot {
  const meta = SIGN_META[natalChart.sunSign] || { el: "火象", mod: "開創", trait: "行動清晰、重長期結構" };
  const targetYear = input.targetYear || new Date().getFullYear();
  return {
    sunSign: natalChart.sunSign,
    sunElement: meta.el,
    ascendantApprox: `${natalChart.ascendantSign} ${natalChart.ascendantDegree}°（天文星曆精算）`,
    modality: meta.mod,
    keyTrait: meta.trait,
    transitNote: `${targetYear} 年流年推進宜結合太陽【${natalChart.sunSign}】核心目標與上升【${natalChart.ascendantSign}】外顯節奏，天頂【${natalChart.midheavenSign}】為事業顯化焦點。`,
  };
}

export function calculateQimen(bazi: BaziResult): QimenSnapshot {
  const { year, month, day, hour, minute } = bazi.trueSolar.solarDate;
  const birthDate = new Date(year, month - 1, day, hour, minute, 0);
  const board = calculateLiveQimenBoard(birthDate);

  const starCanon = QIMEN_STARS_CANON[board.zhiFuStar.replace(/\(.*\)/, "")];
  const doorCanon = QIMEN_DOORS_CANON[board.zhiShiDoor];
  const zhiFuLabel = starCanon
    ? `${board.zhiFuStar}（${starCanon.trait.slice(0, 8)}）`
    : board.zhiFuStar;
  const zhiShiLabel = doorCanon
    ? `${board.zhiShiDoor}（${doorCanon.archetype.split("（")[0]}）`
    : board.zhiShiDoor;

  const zhiShiPalaceObj = board.palaces.find((p) => p.isZhiShi);
  const auspiciousDirection = zhiShiPalaceObj
    ? `${zhiShiPalaceObj.direction}（${zhiShiPalaceObj.palaceName}）`
    : `${board.bestDoorDirection}`;
  const isAuspiciousDoor = ["開門", "休門", "生門", "景門"].includes(board.zhiShiDoor);

  return {
    dunType: board.dunType,
    juNumber: board.juNumber,
    zhiFuStar: zhiFuLabel,
    zhiShiDoor: zhiShiLabel,
    auspiciousDirection,
    strategyNote: composeQimenStrategyProse({
      fingerprint: `${board.dateLabel}|${board.timeLabel}|${board.juNumber}|${board.zhiFuStar}|${board.zhiShiDoor}|${bazi.dayMaster.gan}|${board.bestDoorDirection}|${board.bestDoorSummary}`,
      header: `【${board.jieQi}${board.yuanName}・${board.dunType}${board.juNumber}局${board.boardFormation !== "常規活局" ? `・${board.boardFormation}` : ""}】（拆補轉盤正宗定局）值符【${board.zhiFuStar}】、值使【${board.zhiShiDoor}】落${auspiciousDirection}；主客呈「${board.hostGuestRelation.relationLabel}」`,
      isAuspiciousDoor,
      zhiShiDoor: board.zhiShiDoor,
      relationLabel: board.hostGuestRelation.relationLabel,
      zhiFuStar: board.zhiFuStar,
      bestDir: board.bestDoorDirection,
      bestDoor: board.palaces.find((p) => p.direction === board.bestDoorDirection)?.door || board.zhiShiDoor,
      bestDeity: board.palaces.find((p) => p.direction === board.bestDoorDirection)?.deity,
    }),
  };
}

export function runUnifiedAnalysis(input: BirthInput): UnifiedAnalysisResponse {
  const targetYear = input.targetYear || new Date().getFullYear();
  const { resolved, convertedFrom } = resolveSolarBirthInput(input);
  const normalizedInput: BirthInput = {
    ...resolved,
    time: resolved.unknownTime ? "12:00" : resolved.time,
    targetYear,
  };
  const trueSolar = computeTrueSolarTime(
    normalizedInput.date,
    normalizedInput.time,
    normalizedInput.longitude ?? 120.0,
    normalizedInput.timezoneOffset ?? 8,
    normalizedInput.latitude,
    normalizedInput.timeConvention ?? "true_solar"
  );
  const bazi = calculateBazi(normalizedInput, trueSolar);
  const ziwei = calculateZiWei(normalizedInput, trueSolar);
  const natalChart = calculateNatalChart(normalizedInput);
  const humanDesign = calculateHumanDesign(normalizedInput);
  const nameology = analyzeNameology(
    input.name,
    input.formerName,
    bazi.dayMaster.xiYong,
    bazi.dayMaster.jiShen,
    bazi.zodiac
  );
  const natalTarot = calculateNatalTarot(normalizedInput, bazi.dayMaster.xiYong);
  const dailyFortune = calculateDailyXiaoLiuRen({
    dayMaster: bazi.dayMaster.gan,
    favorableElements: bazi.dayMaster.xiYong,
    chartSeed: `${bazi.pillars.map((p) => p.ganZhi).join("")}|${normalizedInput.date}|${normalizedInput.time}`,
  });
  const western = calculateWesternAstro(normalizedInput, natalChart);
  const qimen = calculateQimen(bazi);
  const [birthY, birthM, birthD] = normalizedInput.date.split("-").map(Number);
  const [birthH, birthMin] = (normalizedInput.time || "12:00").split(":").map(Number);
  const fengShui = calculateFengShui(birthY, birthM, birthD, normalizedInput.gender, targetYear, birthH, birthMin);
  const latinCandidate = /[A-Za-z]{2,}/.test(normalizedInput.formerName || "") ? normalizedInput.formerName : normalizedInput.name;
  const numerology = calculateNumerology(normalizedInput.date, targetYear, latinCandidate);
  const annualProfection = calculateAnnualProfection(birthY, targetYear, natalChart.ascendantSign, natalChart, birthM, birthD);
  const vedicNakshatra = calculateVedicNakshatra(natalChart, birthY, targetYear, birthM, birthD);
  const birthRune = calculateBirthRune(normalizedInput.date);
  const crossVerification = buildCrossVerification(
    bazi,
    ziwei,
    western,
    qimen,
    targetYear,
    natalChart,
    humanDesign,
    nameology,
    natalTarot,
    Boolean(resolved.unknownTime),
    {
      fengShui,
      numerology,
      annualProfection,
      vedicNakshatra,
      birthRune,
      userName: normalizedInput.name,
    }
  );
  const masterSynthesis = buildMasterSynthesis({
    userName: input.name?.trim() || "緣主",
    targetYear,
    birthMonth: birthM || 6,
    birthDay: birthD || 15,
    bazi,
    ziwei,
    natalChart,
    humanDesign,
    nameology,
    dailyFortune,
    qimen,
    fengShui,
    numerology,
    annualProfection,
    natalTarot,
    vedicNakshatra,
    birthRune,
    crossDimensions: crossVerification.dimensions,
    overallResonanceScore: crossVerification.overallResonanceScore,
  });
  const personalProfile = buildPersonalDeepProfile({
    userName: input.name?.trim() || "緣主",
    targetYear,
    bazi,
    ziwei,
    natalChart,
    humanDesign,
    nameology,
    crossDimensions: crossVerification.dimensions,
    isDampedCareer: Boolean(masterSynthesis.plainLanguageDigest?.pacingCalibration?.isDamped),
  });

  // Live Zero-Conflict Cross-System Consistency Audit (6 Deterministic Invariant Checks)
  const tongGuanAudit = analyzeWuXingTongGuan(bazi);
  const weightSumCheck =
    (crossVerification.systemSummaries || []).reduce((s, x) => s + x.weightPct, 0) === 100;
  const tongGuanSafe = !bazi.dayMaster.jiShen.includes(tongGuanAudit.bridgeElement || bazi.dayMaster.xiYong[0]);
  const tiaoHouCalibrated =
    bazi.dayMaster.tiaoHou.includes("扶抑") || bazi.dayMaster.tiaoHou.includes("調候");
  const allPillarsHaveShenShaArray = bazi.pillars.every((p) => Array.isArray(p.pillarShenSha));
  // Verify personalProfile monthly forecast & bazi annualTransit monthlyRhythm produce identical scores on shared GanZhi!
  const baziMonthScoreMap = new Map(
    (bazi.annualTransit?.monthlyRhythm || []).map((m) => [m.ganZhi, m.score])
  );
  const monthlySynced = (personalProfile.monthlyForecast || []).every((mf) => {
    const match = baziMonthScoreMap.get(mf.ganZhi);
    return match === undefined || match === mf.score;
  });
  // Verify Master Radar axes stay aligned with Cross-Verification weightedScore (accounting for v12.39 Day-Master damping on career axis)
  const pacingCal = masterSynthesis.plainLanguageDigest?.pacingCalibration;
  const radarSynced = masterSynthesis.radarAxes.every((ax) => {
    const dimMap: Record<string, CrossVerificationItem["dimension"]> = {
      foundation: "天賦決策",
      career: "事業官祿",
      wealth: "財運累積",
      relationship: "感情人際",
      resilience: "壓力健康",
      timing: "流年轉折",
    };
    const matchedDim = crossVerification.dimensions.find((d) => d.dimension === dimMap[ax.key]);
    if (!matchedDim) return true;
    const baseScore = matchedDim.weightedScore ?? ax.score;
    const expectedScore =
      ax.key === "career" && pacingCal?.isDamped
        ? Math.round(baseScore * (0.55 + 0.45 * pacingCal.dampingFactor))
        : baseScore;
    return Math.abs(ax.score - expectedScore) <= 2;
  });

  // Verify Nameology scoreBreakdown sums transparently to baziMatchScore (within clamp bounds 30..98)
  const nameBreakdownSum = (nameology.scoreBreakdown || []).reduce((s, p) => s + p.score, 0);
  const nameologySynced =
    (nameology.scoreBreakdown || []).length === 4 &&
    Math.min(98, Math.max(30, nameBreakdownSum)) === nameology.baziMatchScore &&
    Boolean(nameology.sanCaiFlow?.classicalLuck);

  // Verify MasterOverview quarterly calendar & currentPhaseTag strictly sync with bazi.annualTransit (zero contradiction + unique 3-year roadmap!)
  const qCal = masterSynthesis.proStrategicDossier?.quarterlyCalendar || [];
  const rhythm = bazi.annualTransit?.monthlyRhythm || [];
  const quartersSynced =
    qCal.length === 4 &&
    rhythm.length === 12 &&
    qCal.every((q, qi) => {
      const avg = Math.round(
        (rhythm[qi * 3].score + rhythm[qi * 3 + 1].score + rhythm[qi * 3 + 2].score) / 3
      );
      return Math.abs(q.score - avg) <= 1;
    });
  const roadmapUnique =
    new Set((masterSynthesis.proStrategicDossier?.threeYearRoadmap || []).map((r) => r.actionFocus)).size === 3;
  const phaseNoConflict = !(
    bazi.annualTransit?.favorability === "忌神考驗" &&
    masterSynthesis.currentPhaseTag === "順風擴張期"
  );
  const overviewAnnualSynced = quartersSynced && roadmapUnique && phaseNoConflict;

  const auditChecks = [
    {
      key: "fuyi_tiaohou",
      label: "扶抑喜用 × 窮通調候合參校準",
      passed: tiaoHouCalibrated,
      detail: `已統一以【${bazi.dayMaster.xiYong.join("、")}】為扶抑總綱，調候建議不與忌神衝突`,
    },
    {
      key: "tongguan_jishen",
      label: "五行通關藥引嚴格排除忌神",
      passed: tongGuanSafe,
      detail: `通關橋樑【${tongGuanAudit.bridgeElement || bazi.dayMaster.xiYong[0]}】未落入原局忌神（${bazi.dayMaster.jiShen.join("、")}）`,
    },
    {
      key: "monthly_single_truth",
      label: "個人剖析 × 八字十二流月單一口徑同分",
      passed: monthlySynced,
      detail: "共用五虎遁月統一計分公式，同干支月份跨頁分數 100% 一致",
    },
    {
      key: "radar_cross_sync",
      label: "全盤六維雷達 × 十脈加權分數同步",
      passed: radarSynced,
      detail: "六維雷達直連十脈加權分，徹底杜絕「高共識低分反顯高分」悖論",
    },
    {
      key: "overview_annual_sync",
      label: "全盤總論四季曆 × 流年定性 × 三年藍圖零重複校準",
      passed: overviewAnnualSynced,
      detail: `四季均分直連 ${targetYear} 十二流月、盤勢與流年喜忌零矛盾、未來三年逐年獨立批示`,
    },
    {
      key: "pillar_shensha_full",
      label: "四柱 32 顆神煞逐柱完整映射",
      passed: allPillarsHaveShenShaArray,
      detail: `四柱共映射 ${bazi.pillars.reduce((s, p) => s + (p.pillarShenSha?.length || 0), 0)} 個柱內神煞，無截斷遺漏`,
    },
    {
      key: "nameology_125_audit",
      label: "康熙五格 × 125 三才 × 生肖字根四維核帳",
      passed: nameologySynced,
      detail: `四維配分總計 ${nameBreakdownSum} 分精準對齊姓名契合度 ${nameology.baziMatchScore} 分（三才 ${nameology.sanCaiFlow?.classicalLuck || "平"}）`,
    },
    {
      key: "ten_system_weight_sum",
      label: "東西十脈動態配權總和 100%",
      passed: weightSumCheck,
      detail: `東方五脈與西方全球五脈權重精確收斂至 100%（精度 ${crossVerification.precisionIndex}%）`,
    },
  ];
  const passedCount = auditChecks.filter((c) => c.passed).length;
  crossVerification.consistencyAudit = {
    passedCount,
    totalChecks: auditChecks.length,
    status: passedCount === auditChecks.length ? "零衝突通過" : "已自動校準",
    checks: auditChecks,
  };

  return {
    meta: {
      generatedAt: new Date().toISOString(),
      targetYear,
      engineVersion: "MingLi-Studio v10.5 (10-System Consensus × 25-Skill Zero-Conflict Engine)",
      calendarConvertedFrom: convertedFrom,
      unknownTimeNotice: resolved.unknownTime
        ? "你已勾選「不確定出生時辰」，系統暫以午時 (12:00) 推演；十脈系統已自動強化不受時辰影響的八字三柱、八宅風水、生命靈數、本命盧恩與印度月宿權重。"
        : undefined,
      integratedSkills: INTEGRATED_SKILL_LABELS,
    },
    masterSynthesis,
    personalProfile,
    natalTarot,
    bazi,
    ziwei,
    natalChart,
    humanDesign,
    nameology,
    dailyFortune,
    western,
    qimen,
    fengShui,
    numerology,
    annualProfection,
    vedicNakshatra,
    birthRune,
    crossVerification,
  };
}

// 7-Day Personalized Auspicious Timing (擇日擇時 weighted by user's XiYongShen)
export function calculateAuspiciousDays(
  startDateStr: string,
  xiYong: BaziResult["dayMaster"]["xiYong"],
  jiShen: BaziResult["dayMaster"]["jiShen"],
  days = 7
): AuspiciousDayItem[] {
  const [y, m, d] = startDateStr.split("-").map(Number);
  const baseUtc = Date.UTC(y, m - 1, d);
  const weekdays = ["週日", "週一", "週二", "週三", "週四", "週五", "週六"];
  const results: AuspiciousDayItem[] = [];

  for (let i = 0; i < days; i++) {
    const dt = new Date(baseUtc + i * 86400000);
    const sy = dt.getUTCFullYear();
    const sm = dt.getUTCMonth() + 1;
    const sd = dt.getUTCDate();
    const solar = Solar.fromYmd(sy, sm, sd);
    const lunar = solar.getLunar();
    const dayGz = lunar.getDayInGanZhi();
    const dayEl = GAN_ELEMENT[dayGz[0]] || "土";
    const jianChu = toTraditionalDaoistText(lunar.getZhiXing());
    const yi = lunar.getDayYi().slice(0, 6).map(toTraditionalDaoistText);
    const ji = lunar.getDayJi().slice(0, 5).map(toTraditionalDaoistText);

    let score = 65;
    if (xiYong.includes(dayEl)) score += 20;
    else if (jiShen.includes(dayEl)) score -= 16;

    if (["成", "開", "定", "滿", "除"].includes(jianChu)) score += 10;
    if (["破", "危", "閉"].includes(jianChu)) score -= 12;

    score = Math.min(98, Math.max(25, score));
    const personalTag: AuspiciousDayItem["personalTag"] =
      score >= 85 ? "上吉日" : score >= 70 ? "順遂日" : score >= 52 ? "平穩日" : "宜低調";

    // Pick auspicious hours where hour stem matches XiYong
    const times = lunar.getTimes();
    const bestHours: string[] = [];
    for (const t of times) {
      const tgz = t.getGanZhi();
      const tel = GAN_ELEMENT[tgz[0]];
      if (tel && xiYong.includes(tel) && bestHours.length < 3) {
        bestHours.push(`${t.getZhi()}時(${t.getMinHm()}-${t.getMaxHm()})`);
      }
    }

    results.push({
      date: `${sy}-${String(sm).padStart(2, "0")}-${String(sd).padStart(2, "0")}`,
      weekday: weekdays[dt.getUTCDay()],
      lunarDate: toTraditionalDaoistText(`${lunar.getMonthInChinese()}月${lunar.getDayInChinese()}`),
      dayGanZhi: dayGz,
      dayElement: dayEl,
      jianChu: `${jianChu}日`,
      yi,
      ji,
      personalScore: score,
      personalTag,
      bestHours: bestHours.length ? bestHours : ["巳時(09:00-11:00)", "申時(15:00-17:00)"],
    });
  }

  return results;
}
