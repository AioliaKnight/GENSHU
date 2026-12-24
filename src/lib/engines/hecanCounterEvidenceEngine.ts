/**
 * BaZi × ZiWei Dual-System Counter-Evidence & Confidence Audit Engine
 * (八字 × 紫微雙盤合參「反證審計器」與把握度拆解引擎)
 *
 * Inspired by `ai-freer/fortune-skill` (`hecan-audit` counterEvidence + confidenceBreakdown + report-qa):
 * Surfaces genuine cross-system agreements AND explicit divergences (反證),
 * prevents overconfident monolithic claims, and flags shichen-boundary / DST risks.
 */

import type { BaziResult, ZiWeiResult } from "../types";
import { buildZiWeiSixDomainsV2, type ZiWeiLifeArenaDossier } from "../data/ziweiSixDomainsDB";
import { scoreBandLabel } from "../scoreBands";
import { detectHistoricalDst } from "./historicalDstAndDaYunEngine";

export interface CounterEvidenceItem {
  domain: string;
  baziSignal: string;
  ziweiSignal: string;
  alignment: "雙盤共振" | "部分分歧" | "顯著反證";
  divergenceNote: string;
  resolutionAdvice: string;
}

export interface ConfidenceFactor {
  label: string;
  status: "穩定" | "留意" | "警示";
  detail: string;
}

export interface HecanAuditReport {
  overallConfidence: "高把握度" | "中把握度" | "需時辰覆核";
  confidenceScore: number; // 0-100
  convergenceCount: number;
  divergenceCount: number;
  items: CounterEvidenceItem[];
  confidenceBreakdown: ConfidenceFactor[];
  qaChecklist: { rule: string; passed: boolean; note: string }[];
}

type DomainPolarity = "順" | "中" | "逆";

function domainPolarity(domain: ZiWeiLifeArenaDossier | undefined, fallbackScore = 68): DomainPolarity {
  if (domain?.polarity) return domain.polarity;
  const score = domain?.score ?? fallbackScore;
  const band = scoreBandLabel(score);
  if (score >= 68 || band === "強勢順風" || band === "偏順") return "順";
  if (score <= 54) return "逆";
  return "中";
}

function palaceTensionLabels(domain: ZiWeiLifeArenaDossier | undefined): string[] {
  if (!domain) return [];
  const labels: string[] = [];
  if (domain.nativeJi) labels.push("化忌");
  if (domain.hasKongJie) labels.push("空劫");
  if (domain.nativeMal) labels.push("煞星");
  if (domain.dimMajor) labels.push("主星落陷");
  return labels;
}

function palaceTensionPhrase(domain: ZiWeiLifeArenaDossier | undefined, palaceName: string): string {
  const labels = palaceTensionLabels(domain);
  if (labels.length > 0) return `${palaceName}見${labels.join("、")}`;
  const polarity = domainPolarity(domain);
  if (polarity === "逆") return `${palaceName}分數落在宜守帶`;
  if (polarity === "中") return `${palaceName}盤勢中性平穩`;
  return `${palaceName}盤勢相對平穩`;
}

function alignByPolarity(
  baziStrong: boolean,
  zwPolarity: DomainPolarity,
  mismatch: "顯著反證" | "部分分歧"
): CounterEvidenceItem["alignment"] {
  if (zwPolarity === "中") return "部分分歧";
  const zwStrong = zwPolarity === "順";
  return baziStrong === zwStrong ? "雙盤共振" : mismatch;
}

function dayBranchTensionKinds(bazi: BaziResult): string[] {
  const dayZhi = bazi.pillars[2]?.zhi || "";
  const kinds = new Set<string>();
  for (const note of bazi.branchInteractions || []) {
    const involvesDay = note.includes("日") || (note.includes("三刑") && Boolean(dayZhi) && note.includes(dayZhi));
    if (!involvesDay) continue;
    if (note.includes("沖")) kinds.add("沖");
    if (note.includes("刑") || note.includes("三刑")) kinds.add("刑");
    if (note.includes("害")) kinds.add("害");
    if (note.includes("破")) kinds.add("破");
    if (note.includes("三刑")) kinds.add("三刑");
  }
  return [...kinds];
}

export function runBaziZiWeiCounterEvidenceAudit(
  bazi: BaziResult,
  ziwei: ZiWeiResult
): HecanAuditReport {
  const six = buildZiWeiSixDomainsV2(ziwei);
  const zwCareer = six.find((d) => d.id === "career");
  const zwWealth = six.find((d) => d.id === "wealth");
  const zwLove = six.find((d) => d.id === "love");
  const zwMind = six.find((d) => d.id === "mind");
  const zwMig = six.find((d) => d.id === "migration");

  const dmScore = bazi.dayMaster.strengthScore;
  const xiYongSet = new Set(bazi.dayMaster.xiYong);
  const annualScore = bazi.annualTransit?.score ?? 68;
  const zwPressure = ziwei.targetYearInfo.pressureScore;

  const tenGodList = bazi.tenGodDistribution || [];
  const wealthTg = tenGodList.filter((t) => t.key === "caiXing").reduce((s, t) => s + t.count, 0);
  const careerTg = tenGodList.filter((t) => t.key === "guanSha").reduce((s, t) => s + t.count, 0);

  const items: CounterEvidenceItem[] = [];

  // 1. Career Arena
  const bzCareerStrong = careerTg >= 1 && (bazi.patternAudit?.grade === "清純成格" || bazi.patternAudit?.grade === "成格帶救" || !bazi.patternAudit);
  const zwCareerPolarity = domainPolarity(zwCareer);
  const careerAlignment = alignByPolarity(bzCareerStrong, zwCareerPolarity, "顯著反證");
  const careerZwWeaker = bzCareerStrong && zwCareerPolarity !== "順";
  const careerBzWeaker = !bzCareerStrong && zwCareerPolarity === "順";
  items.push({
    domain: "事業官祿",
    baziSignal: `${bazi.dayMaster.patternName}（${bazi.patternAudit?.grade || "常格"}・官殺 ${careerTg} 見）`,
    ziweiSignal: `官祿宮【${zwCareer?.starsLabel || "主星"}】${zwCareer?.score ?? 68} 分（${zwCareer?.headline || "平衡"}・${zwCareerPolarity}）`,
    alignment: careerAlignment,
    divergenceNote:
      careerAlignment === "雙盤共振"
        ? "八字格局結構與紫微官祿盤勢方向一致，職涯主軸清晰可驗證。"
        : careerAlignment === "部分分歧"
        ? `八字與紫微官祿節奏未完全同頻：${palaceTensionPhrase(zwCareer, "官祿宮")}，宜把中性盤勢當成校準期，先補齊可驗證成果再擴舞台。`
        : careerZwWeaker
        ? `反證提示：八字官殺成格有企圖心，但${palaceTensionPhrase(zwCareer, "紫微官祿宮")}，弱側落在紫微官祿，代表外在舞台阻力偏高、容易有實力卻在升遷或資源上卡關。`
        : careerBzWeaker
        ? "反證提示：紫微官祿星氣較亮，但八字原局格局較雜或官殺偏弱，弱側落在八字職涯底盤，外在頭銜機會多但須強化長期制度落地。"
        : `反證提示：事業兩盤方向不一致，弱側需先對齊；${palaceTensionPhrase(zwCareer, "官祿宮")}。`,
    resolutionAdvice:
      careerAlignment === "雙盤共振"
        ? "順勢押注核心代表作賽道，將兩盤共識優勢最大化。"
        : "以「弱側防線」為優先校準：先補強短板（流程／人際／資源談判），再擴大舞台規模。",
  });

  // 2. Wealth Arena
  const bzWealthStrong = wealthTg >= 1 && dmScore >= 50;
  const zwWealthPolarity = domainPolarity(zwWealth);
  const wealthAlignment = alignByPolarity(bzWealthStrong, zwWealthPolarity, "顯著反證");
  const wealthZwWeaker = bzWealthStrong && zwWealthPolarity !== "順";
  items.push({
    domain: "財富現金流",
    baziSignal: `日主${bazi.dayMaster.strengthLabel}（${dmScore}分）・財星 ${wealthTg} 見・喜用${bazi.dayMaster.xiYong.join("、")}`,
    ziweiSignal: `財帛宮【${zwWealth?.starsLabel || "主星"}】${zwWealth?.score ?? 68} 分（${zwWealth?.headline || "平衡"}・${zwWealthPolarity}）`,
    alignment: wealthAlignment,
    divergenceNote:
      wealthAlignment === "雙盤共振"
        ? "八字承財底盤與紫微財帛現金流訊號同頻，理財節奏容易抓準。"
        : wealthAlignment === "部分分歧"
        ? `八字承財與紫微財帛尚未完全同頻：${palaceTensionPhrase(zwWealth, "財帛宮")}，宜先把現金流節奏對齊再談加碼。`
        : wealthZwWeaker
        ? `反證提示：八字具備進財底氣，但${palaceTensionPhrase(zwWealth, "紫微財帛宮")}，弱側落在紫微財帛，屬進帳與留存節奏不一致的訊號。`
        : `反證提示：紫微財帛盤勢較順，但八字${dmScore < 50 ? "日主承財力未達中和門檻" : "財星偏淡"}，弱側落在八字承財底盤，宜採專業變現與穩健配置。`,
    resolutionAdvice:
      wealthAlignment === "雙盤共振"
        ? "維持既定開源與資產配置紀律，逢喜用流年加碼核心部位。"
        : "採取「雙帳戶隔離」：進帳先自動鎖入 25–30% 不可動用底倉，堵住弱側破口。",
  });

  // 3. Relationship Arena
  const spouseTensionKinds = dayBranchTensionKinds(bazi);
  const spouseTense = spouseTensionKinds.length > 0;
  const bzLoveSmooth = !spouseTense;
  const zwLovePolarity = domainPolarity(zwLove);
  const zwLoveSmooth = zwLovePolarity === "順";
  const loveAlignment: CounterEvidenceItem["alignment"] =
    zwLovePolarity === "中" ? "部分分歧" : bzLoveSmooth === zwLoveSmooth ? "雙盤共振" : "部分分歧";
  items.push({
    domain: "感情伴侶",
    baziSignal: `日支【${bazi.pillars[2]?.zhi || ""}】${
      spouseTense ? `見${spouseTensionKinds.join("、")}張力` : "夫妻宮地支安穩"
    }`,
    ziweiSignal: `夫妻宮【${zwLove?.starsLabel || "主星"}】${zwLove?.score ?? 68} 分（${zwLove?.headline || "平衡"}・${zwLovePolarity}）`,
    alignment: loveAlignment,
    divergenceNote:
      loveAlignment === "雙盤共振"
        ? "八字日支穩定度與紫微夫妻宮互動劇本高度吻合。"
        : spouseTense && zwLoveSmooth
        ? `八字日支見${spouseTensionKinds.join("、")}，紫微夫妻宮相對平順，弱側落在日支互動，日常相處宜先處理沖刑害破帶來的節奏摩擦。`
        : spouseTense
        ? `八字日支見${spouseTensionKinds.join("、")}，${palaceTensionPhrase(zwLove, "紫微夫妻宮")}，兩盤都提示關係節奏需要先對齊界線與冷靜機制。`
        : !spouseTense && zwLovePolarity !== "順"
        ? `八字日支相對安穩，但${palaceTensionPhrase(zwLove, "紫微夫妻宮")}，弱側落在夫妻宮期待與溝通邊界。`
        : "兩盤對親密關係的考驗層面不同：一方偏重日常相處節奏或外部環境變動，另一方偏重內在期待與溝通邊界。",
    resolutionAdvice: "關係維繫優先對齊「金錢觀、時間分配與衝突冷靜機制」，用明確約定取代猜心。",
  });

  // 4. Mind & Resilience Arena
  const bzBalanced = dmScore >= 38 && dmScore <= 68;
  const bzExtremeWeak = dmScore < 38;
  const bzExtremeStrong = dmScore > 68;
  const zwMindPolarity = domainPolarity(zwMind);
  const zwMindSmooth = zwMindPolarity === "順";
  const mindAlignment: CounterEvidenceItem["alignment"] =
    zwMindPolarity === "中" ? "部分分歧" : bzBalanced === zwMindSmooth ? "雙盤共振" : "部分分歧";
  items.push({
    domain: "福德身心",
    baziSignal: `五行強弱 ${bazi.dayMaster.strengthLabel}（${dmScore}分）`,
    ziweiSignal: `福德宮【${zwMind?.starsLabel || "主星"}】${zwMind?.score ?? 68} 分（${zwMind?.headline || "平衡"}・${zwMindPolarity}）`,
    alignment: mindAlignment,
    divergenceNote:
      mindAlignment === "雙盤共振"
        ? "八字五行寒暖燥濕與紫微福德抗壓指標一致，情緒修復曲線可預期。"
        : bzBalanced && !zwMindSmooth
        ? `八字五行相對平衡，但${palaceTensionPhrase(zwMind, "紫微福德宮")}，弱側落在福德身心；表面能扛，潛意識思慮或睡眠節律仍可能暗耗，休息宜前置。`
        : !bzBalanced && zwMindSmooth
        ? `紫微福德心境相對平順，但八字日主呈${bzExtremeWeak ? "身弱" : bzExtremeStrong ? "偏旺" : bazi.dayMaster.strengthLabel}，弱側落在八字體質負荷，作息與運動量需依日主強弱另行校準。`
        : `身心兩盤尚未同頻：${palaceTensionPhrase(zwMind, "福德宮")}，同時日主強弱落在${bazi.dayMaster.strengthLabel}，修復節奏宜分開看。`,
    resolutionAdvice: "每週安排固定離線充電與規律運動，把情緒修復前置到高壓專案之前。",
  });

  // 5. External Expansion Arena
  const hasXiTravel = xiYongSet.has(bazi.pillars[0]?.ganElement || "木") || xiYongSet.has(bazi.pillars[3]?.ganElement || "火");
  const zwMigPolarity = domainPolarity(zwMig);
  const zwMigStrong = zwMigPolarity === "順";
  const migAlignment: CounterEvidenceItem["alignment"] =
    zwMigPolarity === "中" ? "部分分歧" : hasXiTravel === zwMigStrong ? "雙盤共振" : "部分分歧";
  items.push({
    domain: "外拓貴人",
    baziSignal: `年月時柱喜用照應${hasXiTravel ? "偏旺" : "平穩"}`,
    ziweiSignal: `遷移宮【${zwMig?.starsLabel || "主星"}】${zwMig?.score ?? 68} 分（${zwMig?.headline || "平衡"}・${zwMigPolarity}）`,
    alignment: migAlignment,
    divergenceNote:
      migAlignment === "雙盤共振"
        ? "外在平台能見度與貴人磁場訊號同步，主動跨圈連結回報率高。"
        : hasXiTravel && zwMigPolarity !== "順"
        ? `八字外拓喜用較有照應，但${palaceTensionPhrase(zwMig, "紫微遷移宮")}，弱側落在遷移宮，跨區合作須提高篩選成本。`
        : !hasXiTravel && zwMigStrong
        ? "紫微遷移舞台較開，但八字年月時柱喜用照應平穩，弱側落在八字外拓底盤，宜先深耕少數守信盟友。"
        : "外部機會存在但篩選成本較高，跨區合作須兼顧信用背調與合約留痕。",
    resolutionAdvice: "鎖定 3–5 位長期守信的核心盟友深耕，遠勝廣撒無效社交。",
  });

  // 6. Annual Timing Resonance
  const bzYearGood = annualScore >= 68;
  const zwYearGood = zwPressure <= 58;
  items.push({
    domain: `${ziwei.targetYearInfo.year} 流年節奏`,
    baziSignal: `八字流年 ${bazi.annualTransit?.ganZhi || ""} 綜合 ${annualScore}/100`,
    ziweiSignal: `紫微流年壓力指數 ${zwPressure}/100（${ziwei.targetYearInfo.yearlyPalace}）`,
    alignment: bzYearGood === zwYearGood ? "雙盤共振" : "顯著反證",
    divergenceNote:
      bzYearGood === zwYearGood
        ? "八字歲運與紫微流年攻守節奏完全同頻，今年策略可果斷執行。"
        : bzYearGood && !zwYearGood
        ? "反證提示：八字流年喜用順風（機會多），但紫微流年壓力偏高（事務繁重或宮位受沖），屬「帶壓前進、高回報伴隨高負荷」之年。"
        : "反證提示：紫微流年表象平緩，但八字流年逢沖剋或忌神當令，暗流考驗仍在，重大承諾宜留緩衝。",
    resolutionAdvice:
      bzYearGood === zwYearGood
        ? bzYearGood
          ? "把握旺運窗口推進年度關鍵目標。"
          : "今年以固本防禦、降槓桿與蓄能進修為最高勝率策略。"
        : "採「核心主線推進＋周邊風險收緊」雙軌節奏，避免盲目樂觀或過度恐慌。",
  });

  const convergenceCount = items.filter((i) => i.alignment === "雙盤共振").length;
  const partialCount = items.filter((i) => i.alignment === "部分分歧").length;
  const divergenceCount = items.filter((i) => i.alignment === "顯著反證").length;

  // Confidence Breakdown (Shichen boundary, DST, Cross-System Consensus)
  const trueMin = bazi.trueSolar.solarDate.minute;
  const isOddHour = bazi.trueSolar.solarDate.hour % 2 === 1;
  const nearBoundary = (isOddHour && trueMin <= 15) || (!isOddHour && trueMin >= 45);
  const dstReport = detectHistoricalDst(
    bazi.trueSolar.solarDate.year,
    bazi.trueSolar.solarDate.month,
    bazi.trueSolar.solarDate.day
  );

  const confidenceBreakdown: ConfidenceFactor[] = [
    {
      label: "時辰邊界穩定度",
      status: nearBoundary ? "警示" : "穩定",
      detail: nearBoundary
        ? `真太陽時落於時辰交界 15 分鐘內（${String(bazi.trueSolar.solarDate.hour).padStart(2, "0")}:${String(trueMin).padStart(2, "0")}），建議搭配中州派天地人盤與「往事定盤器」交叉覆核。`
        : "出生真太陽時落於時辰中段，八字時柱與紫微命宮盤面結構高度穩定。",
    },
    {
      label: "歷史夏令時校驗",
      status: dstReport.isDstActive ? "留意" : "穩定",
      detail: dstReport.advisory,
    },
    {
      label: "八字×紫微共識率",
      status: divergenceCount >= 3 ? "留意" : "穩定",
      detail: `六大核心切面中 ${convergenceCount} 項雙盤共振、${partialCount} 項部分分歧、${divergenceCount} 項顯著反證；反證處正是現實中最需建立防線的結構盲點。`,
    },
  ];

  let confidenceScore = 88 - divergenceCount * 7 - (nearBoundary ? 14 : 0) - (dstReport.isDstActive ? 6 : 0);
  confidenceScore = Math.max(48, Math.min(96, confidenceScore));
  const overallConfidence: HecanAuditReport["overallConfidence"] =
    nearBoundary ? "需時辰覆核" : confidenceScore >= 76 ? "高把握度" : "中把握度";

  const qaChecklist = [
    {
      rule: "時辰邊界與天地人盤檢核",
      passed: !nearBoundary,
      note: nearBoundary ? "已標註邊界風險並提示定盤校準" : "非邊界時辰，盤面定格明確",
    },
    {
      rule: "跨系統反證強制揭露",
      passed: true,
      note: `已完整並列 ${divergenceCount} 項反證、${partialCount} 項部分分歧與弱側防線建議，杜絕報喜不報憂`,
    },
    {
      rule: "歷史夏令時與真太陽時基準",
      passed: !dstReport.isDstActive,
      note: dstReport.isDstActive ? `落於 ${dstReport.region} 區間，已提示覆核` : "標準時制＋真太陽時校正完成",
    },
    {
      rule: "防絕對化與現代決策邊界",
      passed: true,
      note: "所有結論皆標明條件與轉圜做法，僅供決策參考而非宿命定論",
    },
  ];

  return {
    overallConfidence,
    confidenceScore,
    convergenceCount,
    divergenceCount,
    items,
    confidenceBreakdown,
    qaChecklist,
  };
}
