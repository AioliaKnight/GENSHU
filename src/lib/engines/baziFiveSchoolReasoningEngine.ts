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
  // 現行大運以目標流年落點判定，不可永遠取第一步（童限／未起運時為 undefined）
  const targetYearForDaYun = bazi.annualTransit?.year;
  const activeDaYun =
    targetYearForDaYun != null
      ? bazi.daYun?.find((d) => targetYearForDaYun >= d.startYear && targetYearForDaYun <= d.endYear)
      : undefined;
  const currentAnnual = bazi.annualTransit;
  const dimSeed = pillars.reduce((acc, pl, idx) => acc + pl.ganZhi.charCodeAt(0) * (idx + 3) + pl.ganZhi.charCodeAt(1), 0);
  const pickDim = <T,>(arr: readonly T[], salt: number): T => arr[(dimSeed + salt) % arr.length];
  const consLabel = consensusElements.join("、");
  const careerFocus = hostHasOutput ? "專業輸出與原創作品" : hostHasSeal ? "體制資格與顧問權威" : "跨界分工與資源整合";
  const dimensions: StaticTemporalDimensionItem[] = [
    {
      domain: "家境與早年根基",
      layer: "靜態原局",
      confidence: staticTier,
      verdict: guestHasYong
        ? pickDim([
            `年柱【${nodes[0].ganZhi}・${nodes[0].stemTenGod}】配月柱【${nodes[1].ganZhi}・${nodes[1].stemTenGod}】，早年環境資源相對外顯，較早接觸現實規則與外部舞台。`,
            `早年由【${nodes[0].ganZhi}】延展至月令【${nodes[1].ganZhi}】，原生環境提供清楚參照座標，利於提早建立人脈與實務眼界。`,
            `年月賓位【${nodes[0].ganZhi}・${nodes[1].ganZhi}】氣機呼應，早年多有外部平台或長輩脈絡可借力，起手式較為明確。`,
          ], 1)
        : pickDim([
            `年柱【${nodes[0].ganZhi}・${nodes[0].stemTenGod}】配月柱【${nodes[1].ganZhi}・${nodes[1].stemTenGod}】，早年環境偏向重規矩與內在磨練，屬於靠自己後天開局的實力派。`,
            `年月【${nodes[0].ganZhi}・${nodes[1].ganZhi}】先苦後甘意味鮮明，早年累積的耐性與獨立解決問題能力，反而是中後期最大底氣。`,
            `成長背景由【${nodes[0].stemTenGod}】與【${nodes[1].stemTenGod}】交織，少有現成捷徑可走，但一旦站穩便極具抗壓韌性。`,
          ], 2),
      evidence: `年／月外在環境流向（${nodes[0].element} → ${nodes[1].element}）`,
    },
    {
      domain: "事業做功與職涯路徑",
      layer: "靜態原局",
      confidence: efficiency,
      verdict: pickDim([
        `${workType}；實務宜圍繞「${consLabel}」並以${careerFocus}建立長期護城河。`,
        `命盤核心發力點為「${workType}」，把精力集中在「${consLabel}」對應賽道，搭配${careerFocus}最容易做出代表作。`,
        `職涯主軸落在「${workType}」，善用${careerFocus}並順應「${consLabel}」方向深耕，能明顯縮短試錯週期。`,
      ], 3),
      evidence: `盲派賓主做功 × 格局【${bazi.dayMaster.patternName}】`,
    },
    {
      domain: "財務結構與取財效率",
      layer: "靜態原局",
      confidence: consensusTier,
      verdict: hostHasYong
        ? pickDim([
            "財官資源直落主位，變現回流路徑較短，重點在於控管擴張節奏與避免過度槓桿。",
            "核心資源貼近自身主位，靠個人專業與直接交付就能穩定進帳，賺到後做好防禦配置最能聚財。",
            "主位承接資源力道佳，適合深耕高毛利主力業務並守住現金流紀律，不必頻繁切換標的。",
          ], 4)
        : pickDim([
            "財官資源落於賓位，宜透過成熟平台、合作分潤或專業服務穩定取財，切忌孤注一擲。",
            "資源多藏在外部市場與團隊協作中，選對合作夥伴並寫清分潤規則，回報遠勝單打獨鬥。",
            "賓位取財重在借勢與連結，把專業嵌入大體系或長期合約關係，現金流最為穩健。",
          ], 5),
      evidence: `主位十神【${nodes[3].stemTenGod}】× 五派共識【${consLabel}】`,
    },
    {
      domain: "婚姻宮位與親密互動",
      layer: "靜態原局",
      confidence: hasChong || hasChuan ? "中" : "高",
      verdict: `日支夫妻宮【${pillars[2]?.zhi || "—"}】${
        hasChong
          ? pickDim([
              "帶有沖動張力，親密關係貴在保留彼此獨立空間，重大生活分工提前講開反而最穩。",
              "互動節奏鮮明而有張力，遇意見分歧時以具體協議代替情緒拉扯，關係更能越磨越合。",
            ], 6)
          : hasHe
          ? pickDim([
              "逢合局牽引，特別重視情感共鳴與生活步調同步，固定相處儀式感最能維持溫度。",
              "宮位重情且互動黏著度高，找到價值觀契合的對象便能成為彼此最安心的後盾。",
            ], 7)
          : pickDim([
              "結構相對平穩，偏向務實磨合與長期日常互助，細水長流的可靠感最打動你。",
              "氣場安穩少大起大落，把日常小細節與誠實溝通顧好，關係便能自然長久。",
            ], 8)
      }`,
      evidence: `日柱【${nodes[2].ganZhi}】× 地支互動檢測`,
    },
    {
      domain: "五行偏枯與身心負荷（非醫療）",
      layer: "靜態原局",
      confidence: strongest && strongest.pct >= 38 ? "高" : "中",
      verdict: pickDim([
        `原局最旺「${strongest?.name || dmEl}（${strongest?.pct || 0}%）」易成耗散焦點、最弱「${weakest?.name || dmEl}（${weakest?.pct || 0}%）」為防線短板，日常作息宜以「${consensusElements[0] || dmEl}」調和節奏。`,
        `五行重心偏向「${strongest?.name || dmEl}（${strongest?.pct || 0}%）」而「${weakest?.name || dmEl}（${weakest?.pct || 0}%）」偏輕，留意過勞積累並善用「${consensusElements[0] || dmEl}」對應生活習慣回充精力。`,
      ], 9),
      evidence: "四柱藏干五行雙向極值檢核",
    },
    {
      domain: "歲運時間組合觸發",
      layer: "歲運組合",
      confidence: toolTier,
      verdict: `結合大運【${activeDaYun ? `${activeDaYun.ganZhi}（虛歲 ${activeDaYun.startAge}–${activeDaYun.endAge} 歲・西元 ${activeDaYun.startYear}–${activeDaYun.endYear}）` : "原局基準"}】與目標流年【${
        currentAnnual ? `${currentAnnual.year} ${currentAnnual.ganZhi}` : "當年度"
      }】，同時對照原局做功主線與歲運切入五行，無劇烈刑沖時採平實穩健的現實預期。`,
      evidence: "靜態原局結構 × 歲運流年交會雙層檢核",
    },
  ];

  // 7. Compact Prompt Digest Lines for AI Export Pack
  const promptDigestLines: string[] = [
    `- **三層綜合把握度評估**：星曆排盤準確度 ${toolScore}（${toolTier}）｜靜態原局顯著度 ${staticScore}（${staticTier}）｜五派流派共識度 ${consensusScore}（${consensusTier}）${
      calibrationWarning ? `｜警示：${calibrationWarning}` : ""
    }`,
    `- **原局賓主能量流向**：${energyFlowChain}`,
    `- **盲派賓主做功**：${workType}（效率：${efficiency}）— ${guestHostSummary}`,
    `- **五派共識與取捨**：共識喜用【${consLabel}】｜${schoolConflicts.join("；")}`,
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
