import type { UnifiedAnalysisResponse } from "../types";

/**
 * AI-Ready Structured Chart Context Pack Exporter (MCP / LLM Zero-Hallucination Prompt Pack)
 * Formats deterministic BaZi, ZiWei, Western Natal, Human Design & Qimen results
 * into clean Markdown + JSON payloads ready for Claude / ChatGPT / Gemini / Cursor.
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
      currentDaYun:
        bazi.daYun.find((d) => currentYear >= d.startYear && currentYear <= d.endYear)?.ganZhi ||
        bazi.daYun[0]?.ganZhi ||
        "",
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
    schema: "genshu-ai-chart-pack/v1",
    subject: userName,
    scope,
    ...(scope === "all" || scope === "east" ? eastBlock : {}),
    ...(scope === "all" || scope === "west" ? westBlock : {}),
  };

  const mdLines: string[] = [
    `# GENSHU · 天機玄樞｜${userName}・標準化精算命盤上下文包（請直接引用以下已驗證數據，勿自行重排干支與星盤）`,
    "",
  ];

  if (scope === "all" || scope === "east") {
    mdLines.push(
      "## 東方體系（八字 × 紫微斗數）",
      `- **八字四柱**：年柱 ${eastBlock.bazi.fourPillars.year} / 月柱 ${eastBlock.bazi.fourPillars.month} / 日柱 ${eastBlock.bazi.fourPillars.day} / 時柱 ${eastBlock.bazi.fourPillars.hour}（生肖：${eastBlock.bazi.zodiac}）`,
      `- **日主與喜忌**：${eastBlock.bazi.dayMaster}｜喜用神：${eastBlock.bazi.xiYong.join("、")}｜忌神：${eastBlock.bazi.jiShen.join("、")}｜格局：${eastBlock.bazi.pattern}`,
      `- **紫微斗數**：${eastBlock.ziwei.fiveElementsClass}｜命宮地支：${eastBlock.ziwei.mingPalaceBranch}｜身宮：${eastBlock.ziwei.shenPalaceName}｜格局：${eastBlock.ziwei.patterns.join("、")}`,
      `- **本命四化**：${eastBlock.ziwei.natalSiHua.join("、")}`,
      `- **流年運限（${eastBlock.ziwei.targetYear}）**：流年命宮 ${eastBlock.ziwei.yearlyPalace}｜大限宮位 ${eastBlock.ziwei.decadalPalace}`,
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
    "## 提問指引",
    "請根據以上已精算之命盤數據，針對我接下來提出的人生決策、事業轉折或關係問題進行交叉比對分析，並標明具體依據的柱位、宮位或通道。"
  );

  return {
    scope,
    generatedAt: "deterministic",
    markdownPrompt: mdLines.join("\n"),
    structuredJson,
  };
}
