/**
 * BaZi Five-School Reasoning, Spatial Topology & 3-Tier Confidence Engine
 * (五派流派對照 × 原局空間拓撲 × 三層置信度量化 · v12.74 Zero-LLM Deterministic)
 *
 * Synthesizes verified architectural insights from five open-source benchmark & reasoning projects:
 * 1. ZHENYI-ORG/Mingli-AI (真一 ZHENYI): MangPai Guest/Host Work Mechanics (盲派賓主位體用做功)
 *    juxtaposed directly against WangShuai, ZiPing Pattern, and TiaoHou so agreements & conflicts
 *    are surfaced transparently.
 * 2. DestinyLinker/MingLi-Bench (Tianfu Agent): Preserves spatial topology (energy flow chain &
 *    Guest->Host capture paths) that plain serialization drops, and quantifies 3-tier uncertainty
 *    (Tool Certainty -> Static Symbolic Signal -> Cross-School Consensus).
 * 3. ChenJiangxi/BaziQA (arXiv:2602.12889) & Brhiza/mingyu (2022–2026 200-Q benchmark):
 *    Cleanly separates Static Symbolic Relations from Temporally Compositional Reasoning
 *    (Natal × DaYun × LiuNian) across core real-life evaluation domains.
 */

import type { BaziResult, ElementName } from "../types";
import { evaluateBaziSihe, type BaziSiheAudit } from "./baziSiheEngine";

export type ConfidenceTier = "高" | "中" | "低";

export interface FiveSchoolVerdict {
  id: "mangpai" | "wangshuai" | "geju" | "tiaohou" | "liutong";
  label: string;
  roleTag: string;
  favored: ElementName[];
  verdict: string;
  basis: string;
}

export interface SpatialTopologyNode {
  pillarKey: "year" | "month" | "day" | "hour";
  pillarLabel: string;
  zone: "賓位" | "主位";
  ganZhi: string;
  stemTenGod: string;
  element: ElementName;
  tiYongRole: "體（工具／自身）" | "用（資源／目標）";
}

export interface ThreeTierUncertainty {
  toolCertainty: { score: number; tier: ConfidenceTier; note: string };
  staticSignalClarity: { score: number; tier: ConfidenceTier; note: string };
  crossSchoolConsensus: { score: number; tier: ConfidenceTier; note: string };
  overallTier: ConfidenceTier;
  calibrationWarning?: string;
}

export interface StaticTemporalDimensionItem {
  domain: string;
  layer: "靜態原局" | "歲運組合";
  confidence: ConfidenceTier;
  verdict: string;
  evidence: string;
}

export interface BaziFiveSchoolReasoningReport {
  siheBase: BaziSiheAudit;
  fiveSchools: FiveSchoolVerdict[];
  consensusElements: ElementName[];
  schoolConflicts: string[];
  mangPaiSummary: {
    workType: string;
    efficiency: ConfidenceTier;
    guestHostSummary: string;
    favoredElements: ElementName[];
  };
  spatialTopology: {
    nodes: SpatialTopologyNode[];
    energyFlowChain: string;
    bottlenecks: string[];
  };
  uncertainty: ThreeTierUncertainty;
  dimensions: StaticTemporalDimensionItem[];
  promptDigestLines: string[];
}

const ALL_ELEMENTS: ElementName[] = ["木", "火", "土", "金", "水"];

const PRODUCES: Record<ElementName, ElementName> = {
  木: "火",
  火: "土",
  土: "金",
  金: "水",
  水: "木",
};

const CONTROLS: Record<ElementName, ElementName> = {
  木: "土",
  火: "金",
  土: "水",
  金: "木",
  水: "火",
};

const PRODUCED_BY: Record<ElementName, ElementName> = {
  木: "水",
  火: "木",
  土: "火",
  金: "土",
  水: "金",
};

const TI_TEN_GODS = new Set(["比肩", "劫財", "正印", "偏印", "食神", "傷官", "日主"]);

function tierFromScore(score: number): ConfidenceTier {
  if (score >= 75) return "高";
  if (score >= 56) return "中";
  return "低";
}

function classifyTiYong(tenGod: string): "體（工具／自身）" | "用（資源／目標）" {
  return TI_TEN_GODS.has(tenGod) ? "體（工具／自身）" : "用（資源／目標）";
}

export function computeBaziFiveSchoolReasoning(
  bazi: BaziResult
): BaziFiveSchoolReasoningReport {
  const pillars = bazi.pillars;
  const dmEl = bazi.dayMaster.element;
  const xiYong = bazi.dayMaster.xiYong;
  const jiShen = bazi.dayMaster.jiShen;
  const strengthScore = bazi.dayMaster.strengthScore;
  const interactions: string[] = bazi.branchInteractions || [];

  const siheBase: BaziSiheAudit =
    bazi.siheAudit ||
    evaluateBaziSihe({
      dayElement: dmEl,
      monthBranch: pillars[1]?.zhi || "寅",
      strengthLabel: bazi.dayMaster.strengthLabel,
      strengthScore,
      patternName: bazi.dayMaster.patternName,
      xiYong,
      jiShen,
      elements: bazi.elements,
    });

  // 1. Spatial Topology Nodes (賓位 年/月 vs 主位 日/時)
  const zoneMeta: Array<{
    key: "year" | "month" | "day" | "hour";
    label: string;
    zone: "賓位" | "主位";
  }> = [
    { key: "year", label: "年柱・外緣祖蔭", zone: "賓位" },
    { key: "month", label: "月柱・提綱平台", zone: "賓位" },
    { key: "day", label: "日柱・自我夫妻", zone: "主位" },
    { key: "hour", label: "時柱・歸宿工具", zone: "主位" },
  ];

  const nodes: SpatialTopologyNode[] = zoneMeta.map((meta, idx) => {
    const p = pillars[idx];
    const tg = idx === 2 ? "日主" : p?.tenGod || "比肩";
    const el: ElementName = p?.ganElement || dmEl;
    return {
      pillarKey: meta.key,
      pillarLabel: meta.label,
      zone: meta.zone,
      ganZhi: p ? p.ganZhi : "—",
      stemTenGod: tg,
      element: el,
      tiYongRole: classifyTiYong(tg),
    };
  });

  // 2. MangPai Guest/Host Work Mechanics (盲派賓主位體用做功)
  const guestNodes = nodes.slice(0, 2);
  const hostNodes = nodes.slice(2, 4);
  const guestHasYong = guestNodes.some((n) => n.tiYongRole.startsWith("用"));
  const hostHasYong = hostNodes.some((n) => n.tiYongRole.startsWith("用"));
  const hostHasOutput = hostNodes.some(
    (n) => n.stemTenGod === "食神" || n.stemTenGod === "傷官"
  );
  const hostHasSeal = hostNodes.some(
    (n) => n.stemTenGod === "正印" || n.stemTenGod === "偏印"
  );

  const hasHe = interactions.some(
    (i) => i.includes("合") || i.includes("三合") || i.includes("六合")
  );
  const hasChong = interactions.some((i) => i.includes("沖"));
  const hasChuan =
    interactions.some((i) => i.includes("穿") || i.includes("害")) ||
    Boolean(bazi.mangPaiWork?.chuanAlerts && bazi.mangPaiWork.chuanAlerts.length > 0);

  let workType = bazi.mangPaiWork?.primaryType || "順生流通做功";
  let efficiency: ConfidenceTier = "中";
  let mangPaiFavored: ElementName[] = [PRODUCES[dmEl], CONTROLS[dmEl]];
  let guestHostSummary = "";

  if (hostHasYong && hasHe) {
    workType = "主位合取財官（高效率收斂）";
    efficiency = "高";
    mangPaiFavored = [xiYong[0] || dmEl, PRODUCES[dmEl]];
    guestHostSummary =
      "日／時主位自帶財官資源且見地支合局，屬「主位直接留財留權」結構，靠自身專業或合作機制即可把外部機會落袋。";
  } else if (guestHasYong && (hasChong || hostHasOutput)) {
    workType = hostHasOutput
      ? "食傷生制賓位財官（技藝取財）"
      : "主位制化賓位（借勢轉化）";
    efficiency = hasChuan ? "中" : "高";
    mangPaiFavored = [PRODUCES[dmEl], xiYong[0] || PRODUCED_BY[dmEl]];
    guestHostSummary =
      "資源星（財官）落於年／月賓位平台，日／時主位以食傷技藝或地支制化之力取用，適合依託大平台、客戶或專業輸出變現。";
  } else if (hostHasSeal && guestHasYong) {
    workType = "化官殺歸主位印星（借權轉名）";
    efficiency = "高";
    mangPaiFavored = [PRODUCED_BY[dmEl], dmEl];
    guestHostSummary =
      "賓位官殺壓力經由主位印星轉化為名望、資歷與制度話語權，宜走體制、證照、顧問或技術權威路線。";
  } else if (hasChuan && !hasHe) {
    workType = "內耗穿害偏多（宜先疏通再求進）";
    efficiency = "低";
    mangPaiFavored = [xiYong[0] || PRODUCED_BY[dmEl], xiYong[1] || PRODUCES[dmEl]];
    guestHostSummary =
      "賓主之間見地支穿害阻隔，做功易出現「付出多、留存少」的內耗，實務上須先收斂戰線並借流年合神解穿。";
  } else {
    workType = bazi.mangPaiWork?.primaryType || "平和蓄勢做功（須借歲運引動）";
    efficiency = "中";
    mangPaiFavored = [xiYong[0] || PRODUCES[dmEl], xiYong[1] || dmEl];
    guestHostSummary =
      bazi.mangPaiWork?.mechanism ||
      "原局賓主制化力道中等，無劇烈偏枯或搶奪，屬於「靠大運流年切入點放大收穫」的穩健累積型結構。";
  }

  const cleanMangPaiFav = Array.from(new Set(mangPaiFavored)).slice(0, 2);
  const mangPaiFactor: FiveSchoolVerdict = {
    id: "mangpai",
    label: "盲派做功",
    roleTag: "賓主體用・效率派",
    favored: cleanMangPaiFav,
    verdict: `${workType}（效率：${efficiency}）。${guestHostSummary}`,
    basis: `賓位[${guestNodes.map((n) => `${n.ganZhi}${n.stemTenGod}`).join("／")}] → 主位[${hostNodes.map((n) => `${n.ganZhi}${n.stemTenGod}`).join("／")}]`,
  };

  const roleTagMap: Record<"wangshuai" | "geju" | "tiaohou" | "liutong", string> = {
    wangshuai: "扶抑平衡・身強弱派",
    geju: "月令成敗・子平格局派",
    tiaohou: "季節寒暖・窮通調候派",
    liutong: "病藥通關・五行流通派",
  };

  const fiveSchools: FiveSchoolVerdict[] = [
    mangPaiFactor,
    ...siheBase.fourFactors.map((f) => ({
      id: f.id,
      label: f.label,
      roleTag: roleTagMap[f.id],
      favored: f.favored,
      verdict: f.verdict,
      basis: f.basis,
    })),
  ];

  // 3. Cross-School Consensus & Explicit Conflict List
  const voteMap: Record<ElementName, number> = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };
  for (const s of fiveSchools) {
    s.favored.forEach((el, idx) => {
      voteMap[el] += idx === 0 ? 2 : 1;
    });
  }
  const jiSet = new Set(jiShen);
  const consensusElements = ALL_ELEMENTS.filter((el) => !jiSet.has(el))
    .sort((a, b) => voteMap[b] - voteMap[a])
    .slice(0, 2);

  const schoolConflicts: string[] = [];
  if (siheBase.hasSchoolDisagreement && siheBase.disagreementNote) {
    schoolConflicts.push(siheBase.disagreementNote);
  }
  const wsPrimary = fiveSchools.find((s) => s.id === "wangshuai")?.favored[0];
  const mpPrimary = mangPaiFactor.favored[0];
  if (
    wsPrimary &&
    mpPrimary &&
    wsPrimary !== mpPrimary &&
    !mangPaiFactor.favored.includes(wsPrimary)
  ) {
    schoolConflicts.push(
      `盲派做功偏向以【${mpPrimary}】提高賓主轉化效率，而旺衰扶抑優先以【${wsPrimary}】穩住日主負荷；實務取捨為「身心承載與保守底線看旺衰【${wsPrimary}】，事業變現與專案切入看盲派【${mpPrimary}】」。`
    );
  }
  if (schoolConflicts.length === 0) {
    schoolConflicts.push(
      `盲派做功、旺衰扶抑、子平格局、調候寒暖與五行流通五派主方向高度收斂於【${consensusElements.join("、")}】，無顯著流派內耗。`
    );
  }

  // 4. Spatial Topology Energy Flow Chain & Bottlenecks
  const flowParts: string[] = [];
  for (let i = 0; i < nodes.length; i++) {
    const cur = nodes[i];
    flowParts.push(`${cur.zone}${cur.ganZhi}(${cur.stemTenGod}・${cur.element})`);
    if (i < nodes.length - 1) {
      const next = nodes[i + 1];
      let rel = "並立";
      if (PRODUCES[cur.element] === next.element) rel = "順生→";
      else if (CONTROLS[cur.element] === next.element) rel = "相剋×";
      else if (cur.element === next.element) rel = "比助↔";
      else if (PRODUCED_BY[cur.element] === next.element) rel = "反生←";
      else rel = "反剋⇄";
      flowParts.push(rel);
    }
  }
  const energyFlowChain = flowParts.join(" ");

  const sortedEls = ALL_ELEMENTS.map((name) => ({
    name,
    pct: bazi.elements[name]?.pct ?? 0,
  })).sort((a, b) => b.pct - a.pct);

  const strongest = sortedEls[0];
  const weakest = sortedEls[sortedEls.length - 1];
  const bottlenecks: string[] = [];
  if (strongest && strongest.pct >= 40) {
    bottlenecks.push(
      `五行【${strongest.name}】佔比達 ${strongest.pct}%，易形成局部壅塞，需靠【${PRODUCES[strongest.name]}】疏通泄秀。`
    );
  }
  if (weakest && weakest.pct <= 6) {
    bottlenecks.push(
      `五行【${weakest.name}】偏枯（${weakest.pct}%），該面向多須借大運流年或後天環境補強。`
    );
  }
  if (hasChuan) {
    bottlenecks.push("地支見穿害互動，跨柱能量傳導易產生隱性耗損，決策宜留緩衝期。");
  }
  if (bottlenecks.length === 0) {
    bottlenecks.push("四柱五行傳導未見極端斷點，氣機流通度平穩。");
  }

  // 5. Three-Tier Uncertainty Quantification (Tianfu Agent / MingLi-Bench)
  let toolScore = 92;
  const toolNotes: string[] = [];
  if (bazi.hourPillarExcluded) {
    toolScore -= 30;
    toolNotes.push("目前未輸入出生時辰（僅排三柱），主位時柱與晚年歸宿訊號從缺");
  }
  if (bazi.lateZiAlternative) {
    toolScore -= 20;
    toolNotes.push("生於晚子時（23:00–24:00），存在日柱換日流派差異，建議對照雙日柱");
  }
  if (bazi.adjacentHourAudit?.isBoundarySensitive) {
    toolScore -= 16;
    toolNotes.push(
      `真太陽時距時辰交界僅 ${bazi.adjacentHourAudit.minutesToBoundary} 分鐘，建議先做三時辰校盤`
    );
  }
  if (strengthScore >= 45 && strengthScore <= 55) {
    toolScore -= 12;
    toolNotes.push(`日主強弱評分（${strengthScore}）落於中和臨界帶，細微藏干權重即影響旺衰定性`);
  }
  toolScore = Math.max(40, toolScore);
  const toolTier = tierFromScore(toolScore);
  const toolNote =
    toolNotes.length > 0
      ? toolNotes.join("；") + "。"
      : "真太陽時與四柱交界明確，無跨時辰或晚子時歧義，排盤確定度高。";

  let staticScore = 70;
  if (efficiency === "高") staticScore += 12;
  else if (efficiency === "低") staticScore -= 8;
  if (strongest && strongest.pct >= 38) staticScore += 8;
  if (hasChong || hasHe) staticScore += 6;
  staticScore = Math.max(48, Math.min(94, staticScore));
  const staticTier = tierFromScore(staticScore);
  const staticNote =
    staticTier === "高"
      ? `原局做功路徑（${workType}）與五行重心清晰，靜態結構訊號明確。`
      : "原局五行與十神分布偏向中和，靜態特徵溫和，重大轉折多由歲運引動決定。";

  const matchedSchools = fiveSchools.filter((s) =>
    s.favored.some((el) => consensusElements.includes(el))
  ).length;
  let consensusScore = Math.round(
    siheBase.consensusScore * 0.65 + (matchedSchools / 5) * 35 - (schoolConflicts.length > 1 ? 10 : 0)
  );
  consensusScore = Math.max(45, Math.min(95, consensusScore));
  const consensusTier = tierFromScore(consensusScore);
  const consensusNote =
    consensusTier === "高"
      ? `五派中有 ${matchedSchools}/5 派收斂於【${consensusElements.join("、")}】，綜合結論穩定度高。`
      : `五派存在結構性張力（共識 ${matchedSchools}/5 派），建議區分「事業做功」與「身心承載」分層解讀。`;

  const avgConf = Math.round((toolScore + staticScore + consensusScore) / 3);
  const overallTier = tierFromScore(avgConf);
  const calibrationWarning =
    toolTier === "低" || consensusTier === "低"
      ? "偵測到時辰邊界、缺時或流派高張力分歧：推演時請優先以過往 1–2 件真實大事反向核對盤面，避免單派鐵口直斷。"
      : undefined;

  // 6. Static vs. Temporal 6 Real-Life Dimensions (BaziQA / MingLi-Bench / mingyu aligned)
  const activeDaYun = bazi.daYun?.[0];
  const currentAnnual = bazi.annualTransit;
  const dimensions: StaticTemporalDimensionItem[] = [
    {
      domain: "家境與早年根基",
      layer: "靜態原局",
      confidence: staticTier,
      verdict: `年柱賓位【${nodes[0].ganZhi}・${nodes[0].stemTenGod}】配月柱提綱【${nodes[1].ganZhi}・${nodes[1].stemTenGod}】，早年環境主調偏向${
        guestHasYong ? "資源外顯、較早接觸現實規則與社會平台" : "重規矩學習與內在累積，靠自身後天破局"
      }。`,
      evidence: `年／月賓位拓撲（${nodes[0].element} → ${nodes[1].element}）`,
    },
    {
      domain: "事業做功與職涯路徑",
      layer: "靜態原局",
      confidence: efficiency,
      verdict: `${workType}；實務宜圍繞【${consensusElements.join("、")}】與${
        hostHasOutput ? "專業輸出／創意技藝" : hostHasSeal ? "體制資格／顧問權威" : "合作分工／資源整合"
      }建立長期護城河。`,
      evidence: `盲派賓主做功 × 格局【${bazi.dayMaster.patternName}】`,
    },
    {
      domain: "財務結構與取財效率",
      layer: "靜態原局",
      confidence: consensusTier,
      verdict: hostHasYong
        ? "財官資源直落主位，資金回流路徑較短，重在控管節奏與避免過度槓桿。"
        : "財官資源位於賓位，宜透過合作分潤、平台薪資或專業服務穩定取財，忌孤注一擲。",
      evidence: `主位十神【${nodes[3].stemTenGod}】× 五派共識【${consensusElements.join("、")}】`,
    },
    {
      domain: "婚姻宮位與親密互動",
      layer: "靜態原局",
      confidence: hasChong || hasChuan ? "中" : "高",
      verdict: `日支夫妻宮【${pillars[2]?.zhi || "—"}】${
        hasChong
          ? "見地支沖動張力，伴侶關係貴在保留獨立空間與事前約定界線。"
          : hasHe
          ? "見合局牽引，重視情感連結與生活節奏同步。"
          : "結構相對平穩，偏向務實磨合與長期日常互助。"
      }`,
      evidence: `日柱【${nodes[2].ganZhi}】× 地支互動檢測`,
    },
    {
      domain: "五行偏枯與身心負荷（非醫療）",
      layer: "靜態原局",
      confidence: strongest && strongest.pct >= 38 ? "高" : "中",
      verdict: `最旺【${strongest?.name || dmEl}（${strongest?.pct || 0}%）】主耗散、最弱【${weakest?.name || dmEl}（${weakest?.pct || 0}%）】主防線薄弱，日常作息以【${consensusElements[0] || dmEl}】調衡為宜。`,
      evidence: "四柱藏干五行雙向極值審核",
    },
    {
      domain: "歲運時間組合觸發",
      layer: "歲運組合",
      confidence: toolTier,
      verdict: `結合大運【${activeDaYun ? `${activeDaYun.ganZhi}（${activeDaYun.startAge}–${activeDaYun.endAge}歲）` : "原局基準"}】與目標流年【${
        currentAnnual ? `${currentAnnual.year} ${currentAnnual.ganZhi}` : "當年度"
      }】，以「靜態原局做功方向 × 歲運五行切入點」雙層核對，無劇烈刑沖時採穩健寫實預期。`,
      evidence: "BaziQA 靜態符號層 × 時間組合層分離檢核",
    },
  ];

  // 7. Compact Prompt Digest Lines for AI Export Pack (v2.5)
  const promptDigestLines: string[] = [
    `- **三層置信度量化（MingLi-Bench 協議）**：工具排盤確定度 ${toolScore}（${toolTier}）｜靜態原局顯著度 ${staticScore}（${staticTier}）｜五派流派共識度 ${consensusScore}（${consensusTier}）${
      calibrationWarning ? `｜警示：${calibrationWarning}` : ""
    }`,
    `- **原局空間拓撲鏈（防序列化流失）**：${energyFlowChain}`,
    `- **盲派賓主做功（真一四派對照法）**：${workType}（效率：${efficiency}）— ${guestHostSummary}`,
    `- **五派共識與衝突仲裁**：共識喜用【${consensusElements.join("、")}】｜${schoolConflicts.join("；")}`,
  ];

  return {
    siheBase,
    fiveSchools,
    consensusElements,
    schoolConflicts,
    mangPaiSummary: {
      workType,
      efficiency,
      guestHostSummary,
      favoredElements: cleanMangPaiFav,
    },
    spatialTopology: {
      nodes,
      energyFlowChain,
      bottlenecks,
    },
    uncertainty: {
      toolCertainty: { score: toolScore, tier: toolTier, note: toolNote },
      staticSignalClarity: { score: staticScore, tier: staticTier, note: staticNote },
      crossSchoolConsensus: { score: consensusScore, tier: consensusTier, note: consensusNote },
      overallTier,
      calibrationWarning,
    },
    dimensions,
    promptDigestLines,
  };
}
