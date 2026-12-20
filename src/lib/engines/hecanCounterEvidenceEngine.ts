/**
 * BaZi × ZiWei Dual-System Counter-Evidence & Confidence Audit Engine
 * (八字 × 紫微雙盤合參「反證審計器」與把握度拆解引擎)
 *
 * Inspired by `ai-freer/fortune-skill` (`hecan-audit` counterEvidence + confidenceBreakdown + report-qa):
 * Surfaces genuine cross-system agreements AND explicit divergences (反證),
 * prevents overconfident monolithic claims, and flags shichen-boundary / DST risks.
 */

import type { BaziResult, ZiWeiResult } from "../types";
import { buildZiWeiSixDomainsV2 } from "../data/ziweiSixDomainsDB";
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

  // Check if BaZi has strong wealth/official ten-god presence aligned with XiYong
  const tenGodList = bazi.tenGodDistribution || [];
  const wealthTg = tenGodList.filter((t) => t.key === "caiXing").reduce((s, t) => s + t.count, 0);
  const careerTg = tenGodList.filter((t) => t.key === "guanSha").reduce((s, t) => s + t.count, 0);

  const items: CounterEvidenceItem[] = [];

  // 1. Career Arena
  const bzCareerStrong = careerTg >= 1 && (bazi.patternAudit?.grade === "清純成格" || bazi.patternAudit?.grade === "成格帶救" || !bazi.patternAudit);
  const zwCareerStrong = (zwCareer?.score ?? 68) >= 70;
  items.push({
    domain: "事業官祿",
    baziSignal: `${bazi.dayMaster.patternName}（${bazi.patternAudit?.grade || "常格"}・官殺 ${careerTg} 見）`,
    ziweiSignal: `官祿宮【${zwCareer?.starsLabel || "主星"}】${zwCareer?.score ?? 68} 分（${zwCareer?.headline || "平衡"}）`,
    alignment: bzCareerStrong === zwCareerStrong ? "雙盤共振" : "顯著反證",
    divergenceNote:
      bzCareerStrong === zwCareerStrong
        ? "八字格局結構與紫微官祿盤勢方向一致，職涯主軸清晰可驗證。"
        : bzCareerStrong && !zwCareerStrong
        ? "反證提示：八字官殺成格有企圖心，但紫微官祿宮見煞忌或張力，代表外在舞台阻力高、易「有實力但升遷／資源卡關」。"
        : "反證提示：紫微官祿星氣亮眼，但八字原局格局較雜或官殺偏弱，代表外在頭銜機會多但須強化長期制度落地。",
    resolutionAdvice:
      bzCareerStrong === zwCareerStrong
        ? "順勢押注核心代表作賽道，將兩盤共識優勢最大化。"
        : "以「弱側防線」為優先校準：先補強短板（流程／人際／資源談判），再擴大舞台規模。",
  });

  // 2. Wealth Arena
  const bzWealthStrong = wealthTg >= 1 && dmScore >= 40;
  const zwWealthStrong = (zwWealth?.score ?? 68) >= 70;
  items.push({
    domain: "財富現金流",
    baziSignal: `日主${bazi.dayMaster.strengthLabel}（${dmScore}分）・財星 ${wealthTg} 見・喜用${bazi.dayMaster.xiYong.join("、")}`,
    ziweiSignal: `財帛宮【${zwWealth?.starsLabel || "主星"}】${zwWealth?.score ?? 68} 分（${zwWealth?.headline || "平衡"}）`,
    alignment: bzWealthStrong === zwWealthStrong ? "雙盤共振" : "顯著反證",
    divergenceNote:
      bzWealthStrong === zwWealthStrong
        ? "八字承財底盤與紫微財帛現金流訊號同頻，理財節奏容易抓準。"
        : bzWealthStrong && !zwWealthStrong
        ? "反證提示：八字具備進財底氣，但紫微財帛宮帶破口或空劫／化忌，屬「賺得到但留不住／資金週轉耗損」訊號。"
        : "反證提示：紫微財星聚氣，但八字身弱難任重財或財星偏淡，切忌高槓桿博弈，宜採專業變現＋穩健定投。",
    resolutionAdvice:
      bzWealthStrong === zwWealthStrong
        ? "維持既定開源與資產配置紀律，逢喜用流年加碼核心部位。"
        : "採取「雙帳戶隔離」：進帳先自動鎖入 25–30% 不可動用底倉，堵住弱側破口。",
  });

  // 3. Relationship Arena
  const spouseClash = (bazi.branchInteractions || []).some(
    (t) => t.includes("沖") && t.includes("日")
  );
  const bzLoveSmooth = !spouseClash;
  const zwLoveSmooth = (zwLove?.score ?? 68) >= 68;
  items.push({
    domain: "感情伴侶",
    baziSignal: `日支【${bazi.pillars[2]?.zhi || ""}】${spouseClash ? "見六沖張力" : "夫妻宮地支安穩"}`,
    ziweiSignal: `夫妻宮【${zwLove?.starsLabel || "主星"}】${zwLove?.score ?? 68} 分（${zwLove?.headline || "平衡"}）`,
    alignment: bzLoveSmooth === zwLoveSmooth ? "雙盤共振" : "部分分歧",
    divergenceNote:
      bzLoveSmooth === zwLoveSmooth
        ? "八字日支穩定度與紫微夫妻宮互動劇本高度吻合。"
        : "兩盤對親密關係的考驗層面不同：一方偏重日常相處節奏或外部環境變動，另一方偏重內在期待與溝通邊界。",
    resolutionAdvice: "關係維繫優先對齊「金錢觀、時間分配與衝突冷靜機制」，用明確約定取代猜心。",
  });

  // 4. Mind & Resilience Arena
  const bzBalanced = dmScore >= 38 && dmScore <= 68;
  const zwMindSmooth = (zwMind?.score ?? 68) >= 68;
  items.push({
    domain: "福德身心",
    baziSignal: `五行強弱 ${bazi.dayMaster.strengthLabel}（${dmScore}分）`,
    ziweiSignal: `福德宮【${zwMind?.starsLabel || "主星"}】${zwMind?.score ?? 68} 分（${zwMind?.headline || "平衡"}）`,
    alignment: bzBalanced === zwMindSmooth ? "雙盤共振" : "部分分歧",
    divergenceNote:
      bzBalanced === zwMindSmooth
        ? "八字五行寒暖燥濕與紫微福德抗壓指標一致，情緒修復曲線可預期。"
        : "表面體力或理性看似能扛，但潛意識思慮或睡眠節律存在隱性耗損，不宜等到疲憊爆發才休息。",
    resolutionAdvice: "每週安排固定離線充電與規律運動，把情緒修復前置到高壓專案之前。",
  });

  // 5. External Expansion Arena
  const hasXiTravel = xiYongSet.has(bazi.pillars[0]?.ganElement || "木") || xiYongSet.has(bazi.pillars[3]?.ganElement || "火");
  const zwMigStrong = (zwMig?.score ?? 68) >= 70;
  items.push({
    domain: "外拓貴人",
    baziSignal: `年月時柱喜用照應${hasXiTravel ? "偏旺" : "平穩"}`,
    ziweiSignal: `遷移宮【${zwMig?.starsLabel || "主星"}】${zwMig?.score ?? 68} 分（${zwMig?.headline || "平衡"}）`,
    alignment: hasXiTravel === zwMigStrong ? "雙盤共振" : "部分分歧",
    divergenceNote:
      hasXiTravel === zwMigStrong
        ? "外在平台能見度與貴人磁場訊號同步，主動跨圈連結回報率高。"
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
      detail: `六大核心切面中 ${convergenceCount} 項雙盤共振、${divergenceCount} 項顯著反證；反證處正是現實中最需建立防線的結構盲點。`,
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
      note: `已完整並列 ${divergenceCount} 項反證與弱側防線建議，杜絕報喜不報憂`,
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
