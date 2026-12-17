import type { UnifiedAnalysisResponse } from "../types";
import {
  analyzeBaziBranchInteractions,
  computeSexagenaryYearPillar,
  computeTransitNatalCollisions,
} from "./baziInteractionsEngine";
import { analyzeZiWeiFlyingStarMaster } from "./ziweiFlyingStarMasterEngine";

/**
 * AI-Ready Structured Chart Context Pack Exporter (MCP / LLM Zero-Hallucination Prompt Pack)
 * Formats deterministic BaZi, ZiWei, Western Natal, Human Design & Qimen results
 * into clean Markdown + JSON payloads ready for Claude / ChatGPT / Gemini / Cursor.
 *
 * v12.34–v12.37: Integrates BaziQA v2.3.0 / arXiv:2602.12889 & arXiv:2611.13597v2:
 * - Conditional 3-Stage Structured Reasoning Protocol + Anti-Dramatic Grounding
 * - Pre-graded 3-tier BaZi conflict severity + isolated +rel. transit-natal collision matrix
 * - Combined BaZi × ZiWei Thick-Chart layer (三方四正、宮干自化、本命×大限×流年疊宮四化交會)
 */

export type AiExportScope = "all" | "east" | "west";

export interface AiChartExportBundle {
  scope: AiExportScope;
  generatedAt: string;
  markdownPrompt: string;
  structuredJson: Record<string, unknown>;
}

export function buildAiPromptBundle(
  data: UnifiedAnalysisResponse,
  userName = "緣主",
  scope: AiExportScope = "all"
): AiChartExportBundle {
  const bazi = data.bazi;
  const zw = data.ziwei;
  const natal = data.natalChart;
  const hd = data.humanDesign;

  const getPillar = (label: string, idx: number) =>
    bazi.pillars.find((p) => p.label === label) || bazi.pillars[idx];
  const currentYear = zw.targetYearInfo.year || new Date().getFullYear();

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
    schema: "genshu-ai-chart-pack/v2.2",
    reasoningProtocol: "conditional-srp-3stage-combined",
    subject: userName,
    scope,
    ...(scope === "all" || scope === "east" ? eastBlock : {}),
    ...(scope === "all" || scope === "west" ? westBlock : {}),
  };

  const mdLines: string[] = [
    `# GENSHU · 玄樞｜${userName}・標準化精算命盤上下文包（八字 × 紫微雙盤合推厚盤，請直接引用以下確定性數據，勿自行重排）`,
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
      "## 東方體系（八字 × 紫微斗數厚盤）",
      `- **八字四柱**：年柱 ${eastBlock.bazi.fourPillars.year} / 月柱 ${eastBlock.bazi.fourPillars.month} / 日柱 ${eastBlock.bazi.fourPillars.day} / 時柱 ${eastBlock.bazi.fourPillars.hour}（生肖：${eastBlock.bazi.zodiac}）`,
      `- **日主與喜忌**：${eastBlock.bazi.dayMaster}｜喜用神：${eastBlock.bazi.xiYong.join("、")}｜忌神：${eastBlock.bazi.jiShen.join("、")}｜格局：${eastBlock.bazi.pattern}`,
      `- **刑沖合害定級（3 級制）**：${branchReport.severitySummary.headline}（明細：${highSeverityText}）`,
      ...(convVar && (convVar.hourPillarVaries || convVar.dayPillarVaries)
        ? [
            `- **時辰口徑提醒**：表定鐘錶時（${convVar.clockShichenName}）與真太陽時（${convVar.trueSolarShichenName}）跨${
              convVar.dayPillarVaries ? "日柱與時柱" : "時柱"
            }交界，分析時請優先核實出生記憶與相鄰時辰。`,
          ]
        : []),
      `- **紫微斗數**：${eastBlock.ziwei.fiveElementsClass}｜命宮地支：${eastBlock.ziwei.mingPalaceBranch}｜身宮：${eastBlock.ziwei.shenPalaceName}｜格局：${eastBlock.ziwei.patterns.join("、")}`,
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
      "## 西方體系（西洋星盤 × 人類圖）",
      `- **西洋三主軸**：太陽 ${westBlock.natalChart.sunSign}｜月亮 ${westBlock.natalChart.moonSign}｜上升 ${westBlock.natalChart.ascendantSign}｜天頂 ${westBlock.natalChart.midheavenSign}`,
      `- **主要相位**：${westBlock.natalChart.majorAspects.join("；")}`,
      `- **人類圖配置**：${westBlock.humanDesign.type}｜人生角色 ${westBlock.humanDesign.profile}｜內在權威 ${westBlock.humanDesign.authority}｜策略 ${westBlock.humanDesign.strategy}`,
      `- **輪迴交叉與通道**：${westBlock.humanDesign.incarnationCross}｜已接通通道：${westBlock.humanDesign.channels.join("、") || "無固定通道"}`,
      ""
    );
  }

  mdLines.push(
    "## 條件式三階段結構化推理協議與雙盤互證（Conditional SRP × Combined）",
    "- **觸發條件**：若提問涉及「流年運勢、大運轉折、學業／考試／升遷時機或重大決策」，請完整執行以下三階段；若僅屬靜態性格或基礎六親印象，請保持簡潔直觀，避免過度套用刑沖雜訊。",
    "1. **量化掃描（Quantitative Scan）**：先核對日主強弱、喜用忌神與大運流年切入點，同時對照紫微核心六宮三方四正與生年四化，不憑單一神煞驟下結論。",
    "2. **衝突定級與疊宮鎖定（Severity & Overlay）**：八字優先鎖定第 2／3 級緊貼沖刑與流年一字雙沖／伏吟；紫微優先鎖定三代疊忌與祿忌交戰宮位。",
    "3. **應象映射、雙盤互證與反戲劇化校準（Event Mapping × Cross-Verification）**：八字與紫微結論一致時提高採信度；分歧時比較何者證據更直接具體。避免偏向最長、最具戲劇性的極端推論，優先給出貼合現實生活節奏的精準判斷。"
  );

  return {
    scope,
    generatedAt: "deterministic",
    markdownPrompt: mdLines.join("\n"),
    structuredJson,
  };
}
