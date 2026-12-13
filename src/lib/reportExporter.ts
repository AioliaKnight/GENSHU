import type { UnifiedAnalysisResponse } from "@/lib/types";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";

export interface ReportExportOptions {
  userName: string;
  studioSignature?: string;
  practitionerNote?: string;
}

/**
 * Generates a structured, practitioner-grade Markdown dossier (.md)
 * suitable for client delivery, Notion/Obsidian archiving, or editorial publishing.
 */
export function buildMarkdownDossier(
  data: UnifiedAnalysisResponse,
  opts: ReportExportOptions
): string {
  const { userName, studioSignature, practitionerNote } = opts;
  const syn = data.masterSynthesis;
  const bz = data.bazi;
  const zw = data.ziwei;
  const nc = data.natalChart;
  const hd = data.humanDesign;
  const nm = data.nameology;
  const cv = data.crossVerification;
  const prof = data.personalProfile;
  const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");

  const lines: string[] = [
    `# ${studioSignature?.trim() ? `${studioSignature.trim()} · ` : "天機玄樞 MingLi Studio · "}人類原廠使用說明書（東西十脈深度命書）`,
    "",
    `- **命造對象**：${userName}（農曆：${bz.lunarText}｜生肖：${bz.zodiac}）`,
    `- **排盤資料**：真太陽時 ${bz.trueSolar.trueSolarTime}${data.meta.unknownTimeNotice ? "（時辰未知・自動降權模式）" : ""}｜${data.meta.targetYear} 流年卷`,
    `- **出表時間**：${nowStr}｜典籍引擎：${KB_MANIFEST.dbFileCount} 座原典庫・6×10 交叉驗證`,
    ...(studioSignature?.trim() ? [`- **論命署名**：${studioSignature.trim()}`] : []),
    "",
    "---",
    "",
    `## 一、十脈總斷｜${syn.archetypeTitle}`,
    "",
    `- **格局定調**：${syn.overallGrade}｜**全盤綜合指數**：${syn.overallScore}/100｜**${data.meta.targetYear} 盤勢**：${syn.currentPhaseTag}`,
    `- **典籍詩批**：「${syn.poeticCouplet[0]}，${syn.poeticCouplet[1]}。」`,
    `- **當前大運**：${syn.currentDaYunBrief}`,
    "",
    syn.currentPhaseSummary,
    "",
  ];

  if (syn.honestVerdict) {
    lines.push(
      `### 客觀直斷・好壞明講（${syn.honestVerdict.stanceLabel}）`,
      `- **【好】明牌優勢**：${syn.honestVerdict.brightSide}`,
      `- **【壞】結構硬傷**：${syn.honestVerdict.hardTruth}`,
      `- **▸ 最終定論**：${syn.honestVerdict.decisiveConclusion}`,
      ""
    );
  }

  lines.push(
    "## 二、核心原局結構快覽",
    "",
    `### 1. 子平八字 × 康熙五格姓名學`,
    `- **四柱八字**：${bz.pillars.map((p) => `${p.label}【${p.ganZhi}·${p.tenGod}】`).join(" ｜ ")}`,
    `- **日主強弱**：${bz.dayMaster.gan}${bz.dayMaster.element}・${bz.dayMaster.patternName}（${bz.dayMaster.strengthLabel} ${bz.dayMaster.strengthScore}/100）`,
    `- **喜用 / 忌神**：喜用【${bz.dayMaster.xiYong.join("、")}】｜忌神【${bz.dayMaster.jiShen.join("、")}】`,
    ...(bz.siheAudit
      ? [
          `- **四參合定用複核（旺衰×格局×調候×流通）**：綜合用神【${bz.siheAudit.finalYongShen.join("、")}】（共識 ${bz.siheAudit.consensusScore}% · 置信度${bz.siheAudit.confidence}）`,
          ...(bz.siheAudit.disagreementNote ? [`- **學派分歧透明提示**：${bz.siheAudit.disagreementNote}`] : []),
          `- **壓力五行【${bz.siheAudit.constructiveReframing.challengeElement}】正向轉化**：${bz.siheAudit.constructiveReframing.modernReframing} → ${bz.siheAudit.constructiveReframing.actionableShift}`,
        ]
      : []),
    ...(bz.daoistProfile?.boneWeight
      ? [`- **袁天罡稱骨**：${bz.daoistProfile.boneWeight.label}（${bz.daoistProfile.boneWeight.tier}）`]
      : []),
    `- **姓名五格契合**：${nm.baziMatchScore}/100（三才【${nm.sanCai}】${nm.sanCaiFlow?.classicalLuck || ""}）— ${nm.baziMatchSummary}`,
    "",
    `### 2. 紫微斗數 × 西洋星盤 × 人類圖`,
    `- **紫微斗數**：${zw.fiveElementsClass}｜主格局：${zw.patternBadges.join("、") || "正格"}｜${data.meta.targetYear} 流年壓力 ${zw.targetYearInfo.pressureScore}/100`,
    `- **西洋星盤（NASA VSOP87）**：太陽 ${nc.sunSign} ｜ 月亮 ${nc.moonSign} ｜ 上升 ${nc.ascendantSign} ｜ 天頂 ${nc.midheavenSign}`,
    `- **人類圖設計**：${hd.type} ${hd.profile}｜內在權威：${hd.authority}｜已定義中心：${hd.definedCenters.join("、") || "反映型"}`,
    ...(data.vedicNakshatra
      ? [
          `- **印度吠陀占星（Lahiri）**：第 ${data.vedicNakshatra.index} 宿【${data.vedicNakshatra.nameZh}】P${data.vedicNakshatra.pada}${
            data.vedicNakshatra.panchang
              ? `｜Tithi【${data.vedicNakshatra.panchang.tithiNameZh}】｜Yoga【${data.vedicNakshatra.panchang.yogaNameZh}】`
              : ""
          }${data.vedicNakshatra.navamshaMoon ? `｜D9 九分月【${data.vedicNakshatra.navamshaMoon.signZh}】` : ""}${
            data.vedicNakshatra.sadeSati ? `｜${data.vedicNakshatra.sadeSati.labelZh}` : ""
          }`,
        ]
      : []),
    ""
  );

  lines.push(
    "## 三、東西十脈 6×10 交叉驗證摘要",
    "",
    `- **整體共振度**：${cv.overallResonanceScore}%（強共識 ${cv.strongSignalsCount}/${cv.dimensions.length} 維｜東西同頻 ${cv.eastWestSyncScore ?? cv.overallResonanceScore}%）`,
    ...cv.dimensions.map(
      (d) =>
        `- **${d.dimension}（${d.weightedScore ?? d.confidence}分・${d.signalType}）**：${d.consensusVerdict}`
    ),
    ""
  );

  lines.push("## 四、六大人生專論與實戰行動", "");
  for (const t of prof.topics) {
    lines.push(
      `### ${t.title}（${t.score}/100 · ${t.archetypeBadge}）`,
      `> ${t.summary}`,
      ...(t.pros ? [`- **明牌優勢**：${t.pros}`] : []),
      ...(t.cons ? [`- **結構硬傷**：${t.cons}`] : []),
      ...(t.verdict ? [`- **客觀結論**：${t.verdict}`] : []),
      ...(t.actionTips?.length ? [`- **實戰行動**：${t.actionTips.join("；")}`] : []),
      ""
    );
  }

  if (practitionerNote?.trim()) {
    lines.push(
      "---",
      "",
      "## 五、命理師／個人覆盤備註",
      "",
      practitionerNote.trim(),
      ""
    );
  }

  lines.push(
    "---",
    "",
    `*本命書由 ${studioSignature?.trim() || "天機玄樞 · MingLi Studio"} 產出，命理推演供自我覺察與策略規劃參考，不構成醫療、法律或投資建議。*`
  );

  return lines.join("\n");
}

export function triggerFileDownload(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Builds a compact, anti-hallucination structured chart prompt ready to paste into any external AI
 * (ChatGPT, Claude, Gemini, DeepSeek, etc.), inspired by `gaaiyun/FOR-BAZI` & `x-haose/x-ziwei`.
 */
export function buildAiReadyPrompt(data: UnifiedAnalysisResponse, userName: string): string {
  const bz = data.bazi;
  const zw = data.ziwei;
  const nc = data.natalChart;
  const hd = data.humanDesign;
  const vn = data.vedicNakshatra;
  const cv = data.crossVerification;
  const lines = [
    "【重要指令：以下為確定性天文與古法引擎排盤結果，請完全以此事實為準，切勿自行重新推算四柱、紫微、星盤或人類圖】",
    "",
    `## 命造基本盤（${userName}｜${data.meta.targetYear} 流年）`,
    `- 農曆：${bz.lunarText}｜生肖：${bz.zodiac}｜真太陽時：${bz.trueSolar.trueSolarTime}${data.meta.unknownTimeNotice ? "（時辰未知・降權模式）" : ""}`,
    `- 八字四柱：${bz.pillars.map((p) => `${p.label}${p.ganZhi}（${p.tenGod}・${p.lifeStage}・${p.naYin}）`).join("｜")}`,
    `- 日主格局：${bz.dayMaster.gan}${bz.dayMaster.element}・${bz.dayMaster.patternName}（${bz.dayMaster.strengthLabel} ${bz.dayMaster.strengthScore}/100）｜喜用【${bz.dayMaster.xiYong.join("、")}】｜忌神【${bz.dayMaster.jiShen.join("、")}】`,
    `- 紫微斗數：${zw.fiveElementsClass}｜格局：${zw.patternBadges.join("、") || "正格"}｜${data.meta.targetYear} 流年壓力 ${zw.targetYearInfo.pressureScore}/100`,
    `- 西洋星盤（NASA VSOP87）：太陽 ${nc.sunSign}｜月亮 ${nc.moonSign}｜上升 ${nc.ascendantSign}｜天頂 ${nc.midheavenSign}`,
    `- 人類圖：${hd.type} ${hd.profile}｜內在權威：${hd.authority}｜通道：${(hd.channels || []).map((c) => `${c.id}(${c.name})`).join("、") || "無完整通道"}`,
    ...(vn
      ? [
          `- 印度吠陀（Lahiri）：第 ${vn.index} 宿 ${vn.nameZh}（P${vn.pada}）${
            vn.panchang ? `｜${vn.panchang.tithiNameZh}｜${vn.panchang.yogaNameZh}` : ""
          }${vn.navamshaMoon ? `｜D9 ${vn.navamshaMoon.signZh}` : ""}${
            vn.sadeSati ? `｜${vn.sadeSati.labelZh}` : ""
          }`,
        ]
      : []),
    `- 東西十脈 6×10 共振度：${cv.overallResonanceScore}%（強共識 ${cv.strongSignalsCount}/${cv.dimensions.length} 維）`,
    "",
    "請根據以上已驗證的盤面結構，為我深度剖析（好壞並陳、給出具體可執行的 3 個月行動建議）：",
  ];
  return lines.join("\n");
}
