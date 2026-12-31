import type { UnifiedAnalysisResponse } from "../types";
import {
  analyzeBaziBranchInteractions,
  computeSexagenaryYearPillar,
  computeTransitNatalCollisions,
} from "./baziInteractionsEngine";
import { analyzeZiWeiFlyingStarMaster } from "./ziweiFlyingStarMasterEngine";
import { analyzeBaziClassicalMechanisms } from "./baziClassicalMechanismEngine";
import { calculateHeluoLishu } from "./heluoLishuEngine";
import { detectVedicYogas } from "./vedicYogaAndCompatEngine";
import { calculateQizhengSiyu } from "./qizhengAndAcgEngine";
import { buildNatalKabbalahProfile } from "./natalKabbalahEngine";
import { buildAstroDeepAnalysis } from "./astroDeepAnalysisEngine";
import { astro } from "iztro";
import { computeTenGod } from "../utils/ganZhiCore";
import {
  computeDayMasterDampingProfile,
  evaluateMultiYearEventSignals,
  type DayMasterDampingProfile,
  type MultiYearEventReport,
} from "./baziMultiYearEventEngine";
import { buildRealLifeCalibrationReport } from "./baziRealLifeCalibrationEngine";
import { computeBaziFiveSchoolReasoning } from "./baziFiveSchoolReasoningEngine";
import { computeBenchmarkDomainLedger } from "./baziBenchmarkDomainEngine";

/**
 * AI-Ready Structured Chart Context Pack Exporter (MCP / LLM Zero-Hallucination Prompt Pack)
 * Formats deterministic BaZi, ZiWei, Western Natal, Human Design, and auxiliary engines
 * into clean Markdown + JSON payloads ready for Claude / ChatGPT / Gemini / Cursor.
 *
 * v12.43 (genshu-ai-chart-pack/v2.4):
 * - Tiered Hierarchical Weighting (Tier 1 Core Chassis 65% > Tier 2 Personality Cross-Check 25% > Tier 3 Auxiliary Cap 10%)
 * - Deterministic Day-Master Pressure Damping (prevents over-assertive/entrepreneurial bias on weak/pressured Day Masters)
 * - Cross-Shichen Dual ZiWei MingGong Comparison (Clock Time vs. True Solar Time for HK/TW/MY convention variance)
 * - Dual-Polarity Five-Element Constitution & Stress Check (both excessive dominant & deficient/absent elements)
 * - Optional Multi-Year Candidate Pre-Computation (`candidateYears`: BaZi +rel. × ZiWei 3-Layer SiHua × K-Line × Heluo)
 */

export type AiExportScope = "all" | "east" | "west";

export interface AiPromptBundleOptions {
  /** Additional historical or future years to pre-compute deterministic +rel. & ZiWei 3-layer overlays for. */
  candidateYears?: number[];
  /** Include Tier-3 auxiliary engine summaries (Classical BaZi, Heluo, Vedic, Qizheng, Kabbalah, Astro Deep, Qimen). Default true for scope="all". */
  includeExtendedEngines?: boolean;
}

export interface AiChartExportBundle {
  scope: AiExportScope;
  generatedAt: string;
  markdownPrompt: string;
  structuredJson: Record<string, unknown>;
}

export interface AlternateClockZiWeiSummary {
  clockTime: string;
  clockShichenName: string;
  fiveElementsClass: string;
  mingPalaceBranch: string;
  mingPalaceStem: string;
  shenPalaceName: string;
  majorStars: string[];
  borrowedFrom?: string;
}

function computeAlternateClockZiWei(
  civilTime: string | undefined,
  gender: "male" | "female"
): AlternateClockZiWeiSummary | null {
  if (!civilTime) return null;
  const m = civilTime.match(/^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}):(\d{2})/);
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  const hh = Number(m[4]);
  const clockShichenIdx = hh === 0 ? 0 : hh === 23 ? 12 : Math.floor((hh + 1) / 2);
  const shichenLabels = [
    "早子時 (00:00-01:00)",
    "丑時 (01:00-03:00)",
    "寅時 (03:00-05:00)",
    "卯時 (05:00-07:00)",
    "辰時 (07:00-09:00)",
    "巳時 (09:00-11:00)",
    "午時 (11:00-13:00)",
    "未時 (13:00-15:00)",
    "申時 (15:00-17:00)",
    "酉時 (17:00-19:00)",
    "戌時 (19:00-21:00)",
    "亥時 (21:00-23:00)",
    "晚子時 (23:00-24:00)",
  ];
  try {
    const astrolabe = astro.bySolar(`${year}-${month}-${day}`, clockShichenIdx, gender === "male" ? "男" : "女", true, "zh-TW");
    const mingIdx = astrolabe.palaces.findIndex((p) => p.name === "命宮");
    if (mingIdx < 0) return null;
    const mingP = astrolabe.palaces[mingIdx];
    const oppP = astrolabe.palaces[(mingIdx + 6) % 12];
    const bodyP = astrolabe.palaces.find((p) => p.isBodyPalace);
    const nativeStars = (mingP.majorStars || []).map((s) => `${s.name}${s.brightness || ""}${s.mutagen ? `(化${s.mutagen})` : ""}`);
    const isEmpty = nativeStars.length === 0;
    const borrowedStars = isEmpty && oppP?.majorStars?.length
      ? oppP.majorStars.map((s) => `${s.name}${s.brightness || ""}${s.mutagen ? `(化${s.mutagen})` : ""}`)
      : [];
    return {
      clockTime: civilTime,
      clockShichenName: shichenLabels[clockShichenIdx] || "",
      fiveElementsClass: astrolabe.fiveElementsClass,
      mingPalaceBranch: mingP.earthlyBranch,
      mingPalaceStem: mingP.heavenlyStem,
      shenPalaceName: bodyP?.name || "—",
      majorStars: isEmpty ? borrowedStars : nativeStars,
      ...(isEmpty && oppP ? { borrowedFrom: oppP.name } : {}),
    };
  } catch {
    return null;
  }
}

export function buildAiPromptBundle(
  data: UnifiedAnalysisResponse,
  userName = "緣主",
  scope: AiExportScope = "all",
  options?: AiPromptBundleOptions
): AiChartExportBundle {
  const bazi = data.bazi;
  const zw = data.ziwei;
  const natal = data.natalChart;
  const hd = data.humanDesign;

  const getPillar = (label: string, idx: number) =>
    bazi.pillars.find((p) => p.label === label) || bazi.pillars[idx];
  const currentYear = zw.targetYearInfo.year || new Date().getFullYear();
  const sd = bazi.trueSolar?.solarDate;
  const pad = (n: number) => String(n).padStart(2, "0");
  const birthYear = sd?.year || currentYear - 30;
  const gender: "male" | "female" = bazi.daoistProfile?.boneWeight?.genderMode === "坤造（女命版）" ? "female" : "male";
  const reconstructedInput = {
    date: sd ? `${sd.year}-${pad(sd.month)}-${pad(sd.day)}` : `${birthYear}-06-15`,
    time: sd ? `${pad(sd.hour)}:${pad(sd.minute)}` : "12:00",
    gender,
    timezoneOffset: 8,
    targetYear: currentYear,
  };

  const branchReport = analyzeBaziBranchInteractions(bazi.pillars.map((p) => p.zhi));
  const gradedTensions = branchReport.tensions.map((t) => ({
    title: t.title,
    kind: t.kind,
    severityLevel: t.severityLevel ?? 1,
    severityLabel: t.severityLabel ?? "輕微可解",
    mitigatedBy: t.mitigatedBy ?? [],
  }));
  const convVar = bazi.trueSolar?.conventionVariance;
  const currentDaYunGz =
    bazi.daYun.find((d) => currentYear >= d.startYear && currentYear <= d.endYear)?.ganZhi ||
    bazi.daYun[0]?.ganZhi ||
    "";
  const annualTransitCollisions = computeTransitNatalCollisions({
    natalPillars: [
      { label: "年柱", ganZhi: getPillar("年柱", 0)?.ganZhi || "" },
      { label: "月柱", ganZhi: getPillar("月柱", 1)?.ganZhi || "" },
      { label: "日柱", ganZhi: getPillar("日柱", 2)?.ganZhi || "" },
      { label: "時柱", ganZhi: getPillar("時柱", 3)?.ganZhi || "" },
    ],
    dayMasterGan: bazi.dayMaster.gan,
    transitGanZhi: computeSexagenaryYearPillar(currentYear),
    transitLabel: `${currentYear}流年`,
    daYunGanZhi: currentDaYunGz || undefined,
  });

  const zwFlying = analyzeZiWeiFlyingStarMaster(zw);
  const dampingProfile: DayMasterDampingProfile = computeDayMasterDampingProfile({
    bazi,
    ziwei: zw,
    natalChart: natal,
    humanDesign: hd,
  });

  // Cross-shichen dual ZiWei MingGong comparison (Clock Time vs True Solar Time)
  const alternateClockZiWei: AlternateClockZiWeiSummary | null =
    convVar && (convVar.hourPillarVaries || convVar.dayPillarVaries)
      ? computeAlternateClockZiWei(bazi.trueSolar?.civilTime, gender)
      : null;

  // Dual-polarity Five-Element constitution & stress summary (non-medical)
  const annualGz = computeSexagenaryYearPillar(currentYear);
  const branchMainStem: Record<string, string> = {
    子: "癸", 丑: "己", 寅: "甲", 卯: "乙", 辰: "戊", 巳: "丙",
    午: "丁", 未: "己", 申: "庚", 酉: "辛", 戌: "戊", 亥: "壬",
  };
  const rlcReport = buildRealLifeCalibrationReport({
    bazi,
    ziwei: zw,
    targetYear: currentYear,
    annualGanZhi: annualGz,
    annualGanTenGod: computeTenGod(bazi.dayMaster.gan, annualGz[0] || "甲"),
    annualZhiTenGod: computeTenGod(bazi.dayMaster.gan, branchMainStem[annualGz[1] || "子"] || "癸"),
    gender,
  });
  const fiveSchoolReport = computeBaziFiveSchoolReasoning(bazi);
  const benchmarkLedger = computeBenchmarkDomainLedger({ bazi, natalChart: data.natalChart, targetYear: currentYear });

  // Optional Multi-Year Deterministic Pre-computation
  const multiYearReport: MultiYearEventReport | null =
    options?.candidateYears && options.candidateYears.length > 0
      ? evaluateMultiYearEventSignals(data, options.candidateYears)
      : null;

  // Optional Tier-3 Extended Engines (strictly capped at 10% weight, clean plain strings)
  const includeExtended = options?.includeExtendedEngines ?? scope === "all";
  let extendedBlock: Record<string, string> | null = null;
  if (includeExtended && scope === "all") {
    const ext: Record<string, string> = {};
    try {
      const cl = analyzeBaziClassicalMechanisms(bazi);
      ext.classicalBazi =
        (cl.mechanisms || []).map((m) => `${m.name}[${m.polarity}]`).join("、") || "結構平和無極端偏格";
    } catch {
      ext.classicalBazi = "未檢出特殊偏格";
    }
    try {
      const hl = calculateHeluoLishu(bazi, gender, birthYear, currentYear);
      const xtYao = hl.xiantianYuanTangYaoCi?.text || "";
      const htYao = hl.houtianYuanTangYaoCi?.text || "";
      ext.heluoLishu = `先天【${hl.xiantianHexagram?.name || ""}】(${hl.yuanTangLabel}${xtYao ? `：${xtYao.slice(0, 28)}` : ""})｜後天【${hl.houtianHexagram?.name || ""}】(${hl.houtianYuanTangLabel}${htYao ? `：${htYao.slice(0, 28)}` : ""})`;
    } catch {
      ext.heluoLishu = "未計算";
    }
    try {
      const vd = detectVedicYogas(natal, undefined, reconstructedInput.date);
      const yogas = (vd.yogas || []).slice(0, 4).map((y) => `${y.nameZh}(${y.category})`).join("、");
      ext.vedicAstro = `恆星上升${vd.siderealLagnaSign}・恆星月${vd.siderealMoonSign}｜格局：${yogas || "無顯著偏格"}`;
    } catch {
      ext.vedicAstro = "未計算";
    }
    try {
      const qz = calculateQizhengSiyu(reconstructedInput, natal);
      ext.qizhengSiyu = `命宮${qz.mingGongSign}・命度${qz.mingDuMansion}(${qz.mingDuGroup})｜${qz.regime}`;
    } catch {
      ext.qizhengSiyu = "未計算";
    }
    try {
      const kb = buildNatalKabbalahProfile(data);
      ext.natalKabbalah = `核心質點【${kb.dominantSephirah?.sephirah?.zhName || ""}】｜修正課題：${kb.tikkunTitle || ""}`;
    } catch {
      ext.natalKabbalah = "未計算";
    }
    try {
      const ad = buildAstroDeepAnalysis(natal, Math.max(1, currentYear - birthYear));
      ext.astroDeep = `${ad.sect?.label || ""}｜命主星落${ad.chartRuler?.sign || ""}第${ad.chartRuler?.house || ""}宮`;
    } catch {
      ext.astroDeep = "未計算";
    }
    if (data.qimen) {
      ext.qimenNatal = `${data.qimen.dunType}${data.qimen.juNumber}局・值符【${data.qimen.zhiFuStar}】・值使【${data.qimen.zhiShiDoor}】`;
    }
    extendedBlock = ext;
  }

  const eastBlock = {
    bazi: {
      fourPillars: {
        year: getPillar("年柱", 0)?.ganZhi || "",
        month: getPillar("月柱", 1)?.ganZhi || "",
        day: getPillar("日柱", 2)?.ganZhi || "",
        hour: getPillar("時柱", 3)?.ganZhi || "",
      },
      zodiac: bazi.zodiac,
      dayMaster: `${bazi.dayMaster.gan}（${bazi.dayMaster.element}・${bazi.dayMaster.strengthLabel}）`,
      xiYong: bazi.dayMaster.xiYong,
      jiShen: bazi.dayMaster.jiShen,
      pattern: bazi.dayMaster.patternName,
      currentDaYun: currentDaYunGz,
      conflictSeverity: branchReport.severitySummary,
      gradedTensions,
      annualTransitCollisions,
      dayMasterDamping: dampingProfile,
      ...(convVar ? { timeConventionVariance: convVar } : {}),
    },
    ziwei: {
      fiveElementsClass: zw.fiveElementsClass,
      mingPalaceBranch: zw.mingPalaceBranch,
      shenPalaceName: zw.shenPalaceName,
      patterns: zw.patternBadges,
      natalSiHua: zw.siHuaSummary.map((s) => `${s.star}化${s.mutagen}(${s.palace})`),
      targetYear: zw.targetYearInfo.year,
      yearlyPalace: zw.targetYearInfo.yearlyPalace,
      decadalPalace: zw.targetYearInfo.decadalPalace,
      decadalOverlayNote: zwFlying.decadalOverlayNote,
      triSquareLines: zwFlying.triSquareLines,
      selfHua: [...zwFlying.outwardSelfHua, ...zwFlying.inwardSelfHua].map(
        (sh) => `${sh.palaceName}${sh.direction}${sh.mutagen}(${sh.star})`
      ),
      layeredOverlays: zwFlying.layeredOverlays.map((ov) => ({
        palace: ov.palaceName,
        severity: ov.severity,
        layers: ov.layers,
      })),
      ...(alternateClockZiWei ? { alternateClockZiWei } : {}),
    },
  };

  const westBlock = {
    natalChart: {
      sunSign: natal.sunSign,
      moonSign: natal.moonSign,
      ascendantSign: natal.ascendantSign,
      midheavenSign: natal.midheavenSign,
      elementsBalance: natal.elementsBalance,
      majorAspects: natal.aspects.slice(0, 8).map((a) => `${a.planetA}${a.type}${a.planetB}(orb ${a.orb}°)`),
      tightHardAspects: dampingProfile.tightHardWestAspects,
    },
    humanDesign: {
      type: hd.type,
      strategy: hd.strategy,
      authority: hd.authority,
      profile: `${hd.profile} (${hd.profileName})`,
      definition: hd.definition,
      incarnationCross: hd.incarnationCross,
      channels: hd.channels.map((c) => `${c.id} ${c.name}`),
    },
  };

  const structuredJson: Record<string, unknown> = {
    schema: "genshu-ai-chart-pack/v2.4",
    realLifeCalibrationSummary: {
      elementStress: rlcReport.elementStress,
      earlyOrigin: rlcReport.earlyOrigin.earlyDaYunSummary,
      marriageQuadrant: rlcReport.marriageReality.quadrant,
    },
    reasoningProtocol: "conditional-srp-3stage-tiered-damped",
    subject: userName,
    scope,
    tierWeights: dampingProfile.tierWeights,
    ...(scope === "all" || scope === "east" ? eastBlock : {}),
    ...(scope === "all" || scope === "west" ? westBlock : {}),
    ...(extendedBlock ? { tier3AuxiliaryEngines: extendedBlock } : {}),
    ...(multiYearReport ? { multiYearEventSignals: multiYearReport } : {}),
  };

  const mdLines: string[] = [
    `# GENSHU · 玄樞｜${userName}・分層加權標準化精算命盤上下文包（v2.4，請直接引用以下確定性數據，勿自行重排）`,
    "",
  ];

  if (scope === "all" || scope === "east") {
    const highSeverityText =
      gradedTensions.length > 0
        ? gradedTensions
            .map(
              (t) =>
                `L${t.severityLevel} ${t.severityLabel}：${t.title}${
                  t.mitigatedBy.length > 0 ? `（受${t.mitigatedBy.join("／")}緩衝）` : ""
                }`
            )
            .join("；")
        : "無刑沖破害（0 級）";

    const layeredOverlayLines =
      zwFlying.layeredOverlays.length > 0
        ? zwFlying.layeredOverlays.map(
            (ov) => `- **${ov.palaceName}［${ov.severity}］**：${ov.layers.join(" × ")} — ${ov.reading}`
          )
        : ["- 本年度三代（生年／大限／流年）四化未見同宮重疊沖忌，整體運限節奏平穩。"];

    mdLines.push(
      "## Tier 1：核心底盤（八字 × 紫微斗數厚盤・最高權重 65%）",
      `- **八字四柱**：年柱 ${eastBlock.bazi.fourPillars.year} / 月柱 ${eastBlock.bazi.fourPillars.month} / 日柱 ${eastBlock.bazi.fourPillars.day} / 時柱 ${eastBlock.bazi.fourPillars.hour}（生肖：${eastBlock.bazi.zodiac}）`,
      `- **日主與喜忌**：${eastBlock.bazi.dayMaster}｜喜用神：${eastBlock.bazi.xiYong.join("、")}｜忌神：${eastBlock.bazi.jiShen.join("、")}｜格局：${eastBlock.bazi.pattern}`,
      `- **十二長生與旬空**：年${bazi.pillars[0]?.lifeStage || "—"}／月${bazi.pillars[1]?.lifeStage || "—"}／日${bazi.pillars[2]?.lifeStage || "—"}／時${bazi.pillars[3]?.lifeStage || "—"}｜日柱旬空：${bazi.dayXunKong?.join("、") || "無"}${
        bazi.threePillarsExtra && bazi.threePillarsExtra.length >= 3
          ? `｜${bazi.threePillarsExtra.filter((e) => e.label !== "胎息").map((e) => `${e.label}${e.ganZhi}`).join("・")}`
          : ""
      }`,
      `- **日主阻尼校準**：${dampingProfile.antiOverfitAdvisory}`,
      ...fiveSchoolReport.promptDigestLines,
      ...benchmarkLedger.promptDigestLines,
      `- **刑沖合害定級（3 級制）**：${branchReport.severitySummary.headline}（明細：${highSeverityText}）`,
      ...(convVar && (convVar.hourPillarVaries || convVar.dayPillarVaries)
        ? [
            `- **時辰口徑提醒**：表定鐘錶時（${convVar.clockShichenName}）與真太陽時（${convVar.trueSolarShichenName}）跨${
              convVar.dayPillarVaries ? "日柱與時柱" : "時柱"
            }交界，分析時請優先核實出生記憶與相鄰時辰。`,
          ]
        : []),
      `- **五行失衡雙向體質提示（非醫療）**：${rlcReport.elementStress.stressLevel}負荷（最旺 ${rlcReport.elementStress.dominantElement}／最弱 ${rlcReport.elementStress.weakestElement}）｜${rlcReport.elementStress.wellnessPlainAdvice}`,
      `- **紫微斗數**：${eastBlock.ziwei.fiveElementsClass}｜命宮地支：${eastBlock.ziwei.mingPalaceBranch}｜身宮：${eastBlock.ziwei.shenPalaceName}｜格局：${eastBlock.ziwei.patterns.join("、")}`,
      ...(alternateClockZiWei && convVar
        ? [
            `- **紫微雙時辰對照（鐘錶時 vs 真太陽時）**：真太陽時盤（預設，${convVar.trueSolarShichenName}）命宮於【${eastBlock.ziwei.mingPalaceBranch}】｜表定鐘錶時盤（港台／馬來西亞紫微實務常用，${alternateClockZiWei.clockShichenName}）命宮於【${alternateClockZiWei.mingPalaceBranch}】（${alternateClockZiWei.mingPalaceStem}${alternateClockZiWei.mingPalaceBranch}・主星：${
              alternateClockZiWei.borrowedFrom
                ? `空宮借${alternateClockZiWei.borrowedFrom}[${alternateClockZiWei.majorStars.join("、")}]`
                : alternateClockZiWei.majorStars.join("、") || "無主星"
            }；身宮：${alternateClockZiWei.shenPalaceName}；${alternateClockZiWei.fiveElementsClass}）。`,
          ]
        : []),
      `- **本命四化**：${eastBlock.ziwei.natalSiHua.join("、")}`,
      `- **運限疊宮定位**：${zwFlying.decadalOverlayNote}`,
      ...(eastBlock.ziwei.selfHua.length > 0
        ? [`- **十二宮自化摘要**：${eastBlock.ziwei.selfHua.slice(0, 8).join("；")}`]
        : []),
      "",
      `### ${currentYear} 八字流年 × 原局逐柱碰撞事實層（+rel. 確定性預算，勿與原局自沖混淆或自行重算）`,
      ...annualTransitCollisions.promptLines,
      "",
      `### 紫微核心六宮三方四正會照（含空宮借星）`,
      ...zwFlying.triSquareLines.map((line) => `- ${line}`),
      "",
      `### ${currentYear} 紫微本命 × 大限 × 流年疊宮四化交會`,
      ...layeredOverlayLines,
      ""
    );
  }

  if (scope === "all" || scope === "west") {
    mdLines.push(
      "## Tier 2：性格動機與人際交叉印證（西洋星盤 × 人類圖・權重 25%）",
      `- **西洋三主軸**：太陽 ${westBlock.natalChart.sunSign}｜月亮 ${westBlock.natalChart.moonSign}｜上升 ${westBlock.natalChart.ascendantSign}｜天頂 ${westBlock.natalChart.midheavenSign}`,
      `- **主要相位**：${westBlock.natalChart.majorAspects.join("；")}`,
      ...(westBlock.natalChart.tightHardAspects.length > 0
        ? [`- **高張力緊密硬相位（orb <= 2.5°）**：${westBlock.natalChart.tightHardAspects.join("；")}`]
        : []),
      `- **人類圖配置**：${westBlock.humanDesign.type}｜人生角色 ${westBlock.humanDesign.profile}｜內在權威 ${westBlock.humanDesign.authority}｜策略 ${westBlock.humanDesign.strategy}`,
      `- **輪迴交叉與通道**：${westBlock.humanDesign.incarnationCross}｜已接通通道：${westBlock.humanDesign.channels.join("、") || "無固定通道"}`,
      ""
    );
  }

  if (extendedBlock) {
    mdLines.push(
      "## Tier 3：多系輔助佐證（權重上限 10%，僅作共鳴驗證，嚴禁蓋過 Tier 1 日主強弱與阻尼底盤）",
      `- **古典八字機制**：${extendedBlock.classicalBazi}`,
      `- **河洛理數**：${extendedBlock.heluoLishu}`,
      `- **印度吠陀占星**：${extendedBlock.vedicAstro}`,
      `- **七政四餘**：${extendedBlock.qizhengSiyu}`,
      `- **本命卡巴拉**：${extendedBlock.natalKabbalah}`,
      `- **西洋深度占星**：${extendedBlock.astroDeep}`,
      ...(extendedBlock.qimenNatal ? [`- **奇門本命局**：${extendedBlock.qimenNatal}`] : []),
      ""
    );
  }

  if (multiYearReport && multiYearReport.promptSummaryLines.length > 0) {
    mdLines.push(
      `## 多年份確定性流年碰撞 × 紫微三層疊宮預計算（${multiYearReport.candidateYears.join("、")}）`,
      ...multiYearReport.promptSummaryLines,
      ""
    );
  }

  mdLines.push(
    "## 條件式三階段結構化推理協議（Conditional SRP × Tiered v2.6 · 五派置信度護欄）",
    "- **主從權重鐵律**：Tier 1（八字日主強弱、喜忌、+rel. 沖刑、紫微四化疊宮）佔 65%；Tier 2（西洋星盤緊密相位、人類圖）佔 25%；Tier 3（吠陀／奇門／河洛／七政／卡巴拉）總計上限 10%。當 Tier 1 顯示身弱逢官殺或財多身弱時，嚴禁因 Tier 3 出現多個強勢格局而高估創業或冒險衝動。",
    "1. **量化掃描（Quantitative Scan）**：先核對日主強弱、阻尼係數、喜用忌神與大運流年切入點，同時對照紫微核心六宮三方四正與生年四化。",
    "2. **衝突定級與多年份疊宮鎖定（Severity & Multi-Year Overlay）**：優先鎖定第 2／3 級緊貼沖刑、伏吟、天剋地沖與紫微三代疊忌／雙祿共振，直接引用上方預計算數據，勿自行心算歷史干支。",
    "3. **應象映射、雙盤互證與平淡現實基準線（Anti-Drama Guardrail）**：若某論斷僅出現在 Tier 3 輔助體系卻與 Tier 1 日主阻尼相左，一律以 Tier 1 為主；跨時辰邊界須同時核對「真太陽時」與「鐘錶時」兩組紫微命宮，切勿單邊鎖死；檢視健康／體質傾向時須並列「過旺主耗」與「偏枯受克」雙向五行軸，勿因單一平穩流年忽略原局長期失衡；若當年度無明顯 L2/L3 沖刑與高壓疊忌，優先採平淡寫實日常判斷，絕不因選項較長或故事戲劇化而過度腦補。",
  );

    structuredJson.fiveSchoolReasoning = {
    consensusElements: fiveSchoolReport.consensusElements,
    schoolConflicts: fiveSchoolReport.schoolConflicts,
    mangPaiSummary: fiveSchoolReport.mangPaiSummary,
    spatialTopology: fiveSchoolReport.spatialTopology,
    uncertainty: fiveSchoolReport.uncertainty,
  };

  return {
    scope,
    generatedAt: "deterministic",
    markdownPrompt: mdLines.join("\n"),
    structuredJson,
  };
}
