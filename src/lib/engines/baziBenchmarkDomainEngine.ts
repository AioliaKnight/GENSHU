/**
 * GENSHU · 玄樞 — BaziQA × MingLi-Bench × 真一 ZHENYI × mingyu 四域分科可證偽推理引擎
 *
 * 綜合 2022–2026 五大命理評測與開源研究設計：
 * 1. BaziQA (arXiv:2602.12889)：以 117 命例與歷屆冠軍 43%–78% 實證上限校準信心分級，杜絕過度武斷
 * 2. MingLi-Bench（2022–2025，160 題四領域）：嚴格解耦「確定性排盤事實層」與「分科推理層」（事業／財運／婚姻／健康）
 * 3. mingli-benchmark（官方白皮書與得獎表）：保留可回溯之古籍規則編號（ZPZQ / SFTK / LOT / STAR）
 * 4. Mingli AI 真一 ZHENYI（27B，BaziQA 盲測 73%）：先列五派與原典證據鏈，再給分科結論與護欄
 * 5. mingyu（2022–2026 五屆 200 題）：支援「年份 × 類別」雙維度即時篩選與跨年趨勢對照
 *
 * Pure TypeScript engine (zero DOM / Next.js imports; Test #66 Clean DAG compliant).
 */

import type { BaziResult, NatalChartResult, ElementName } from "@/lib/types";
import { auditZipingShenfengCanon } from "@/lib/data/baziZipingShenfengCanonDB";
import { auditHellenisticCanon } from "@/lib/data/astroHellenisticCanonDB";
import { computeBaziFiveSchoolReasoning, type ConfidenceTier } from "@/lib/engines/baziFiveSchoolReasoningEngine";
import { buildDaYunDrilldown } from "@/lib/engines/baziLuckDrilldownEngine";
import { auditTemporalHardRules } from "@/lib/data/baziTemporalHardRulesDB";

export type BenchmarkDomainKey = "career" | "wealth" | "marriage" | "health";

export interface BenchmarkDomainEntry {
  domain: BenchmarkDomainKey;
  label: string;
  year: number;
  annualGanZhi: string;
  score: number;
  confidenceTier: ConfidenceTier;
  /** Decoupled Fact Layer (MingLi-Bench) */
  factSignals: string[];
  traceableRuleIds: string[];
  /** Decoupled Reasoning Layer (ZHENYI evidence-first verdict) */
  verdict: string;
  actionGuardrail: string;
  /** Falsifiable real-life calibration check (BaziQA empirical humility) */
  falsifiableCheck: string;
  /** Counterfactual downgrade guard (BaziQA v2.3.0: time convention shift / mitigation / anti-verbosity) */
  counterfactualDowngrade?: string;
  /** Ranked dominant DaYun × LiuNian × Natal trigger for this year */
  dominantTransitTrigger?: string;
}

export interface BenchmarkDomainLedgerReport {
  targetYear: number;
  candidateYears: number[];
  entriesByYear: Record<number, BenchmarkDomainEntry[]>;
  canonRuleSummary: string;
  promptDigestLines: string[];
}

const STEMS = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"] as const;
const BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"] as const;

const STEM_ELEMENT: Record<string, ElementName> = {
  甲: "木", 乙: "木", 丙: "火", 丁: "火", 戊: "土",
  己: "土", 庚: "金", 辛: "金", 壬: "水", 癸: "水",
};
const BRANCH_ELEMENT: Record<string, ElementName> = {
  寅: "木", 卯: "木", 巳: "火", 午: "火", 辰: "土", 戌: "土",
  丑: "土", 未: "土", 申: "金", 酉: "金", 亥: "水", 子: "水",
};

const PRODUCES: Record<ElementName, ElementName> = {
  木: "火", 火: "土", 土: "金", 金: "水", 水: "木",
};
const CONTROLS: Record<ElementName, ElementName> = {
  木: "土", 土: "水", 水: "火", 火: "金", 金: "木",
};
const CONTROLLED_BY: Record<ElementName, ElementName> = {
  木: "金", 火: "水", 土: "木", 金: "火", 水: "土",
};
const PRODUCED_BY: Record<ElementName, ElementName> = {
  木: "水", 火: "木", 土: "火", 金: "土", 水: "金",
};

const BRANCH_CLASH: Record<string, string> = {
  子: "午", 午: "子", 丑: "未", 未: "丑", 寅: "申", 申: "寅",
  卯: "酉", 酉: "卯", 辰: "戌", 戌: "辰", 巳: "亥", 亥: "巳",
};

function yearToGanZhi(year: number): { gan: string; zhi: string; gz: string } {
  const offset = ((year - 1984) % 60 + 60) % 60;
  const gan = STEMS[offset % 10];
  const zhi = BRANCHES[offset % 12];
  return { gan, zhi, gz: `${gan}${zhi}` };
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, Math.round(v)));
}

function deriveTier(
  consensusTier: ConfidenceTier,
  hasClash: boolean,
  agreementBonus: boolean,
  hourPillarVaries = false
): ConfidenceTier {
  if (consensusTier === "低" && hasClash) return "低";
  if (hourPillarVaries) return "中"; // BQA-T06: cap confidence at 中 when time convention flips hour pillar
  if (consensusTier === "高" && agreementBonus && !hasClash) return "高";
  return "中";
}

export function computeBenchmarkDomainLedger(params: {
  bazi: BaziResult;
  natalChart?: NatalChartResult;
  targetYear: number;
}): BenchmarkDomainLedgerReport {
  const { bazi, natalChart, targetYear } = params;
  const dmEl = bazi.dayMaster.element;
  const xiSet = new Set(bazi.dayMaster.xiYong);
  const jiSet = new Set(bazi.dayMaster.jiShen);
  const monthZhi = bazi.pillars[1]?.zhi || "寅";
  const dayZhi = bazi.pillars[2]?.zhi || "子";

  const fiveSchool = computeBaziFiveSchoolReasoning(bazi);
  const zipingAudit = auditZipingShenfengCanon({
    patternName: bazi.dayMaster.patternName,
    dayMasterStrength: bazi.dayMaster.strengthLabel,
    usefulGods: bazi.dayMaster.xiYong,
    avoidGods: bazi.dayMaster.jiShen,
    monthBranch: monthZhi,
    tenGodSummary: bazi.pillars.map((p) => p.tenGod).join(" "),
  });
  const hellenistic = natalChart
    ? auditHellenisticCanon({
        planets: natalChart.planets,
        ascendantSign: natalChart.ascendantSign,
        ascendantDegree: natalChart.ascendantDegree,
      })
    : null;

  const careerEl = CONTROLLED_BY[dmEl]; // 官殺
  const wealthEl = CONTROLS[dmEl];      // 財星
  const outputEl = PRODUCES[dmEl];      // 食傷
  const resourceEl = PRODUCED_BY[dmEl]; // 印星

  const candidateYears = [targetYear - 2, targetYear - 1, targetYear, targetYear + 1, targetYear + 2];
  const entriesByYear: Record<number, BenchmarkDomainEntry[]> = {};
  const hourPillarVaries = Boolean(bazi.trueSolar?.conventionVariance?.hourPillarVaries);

  // Pre-index ranked dominant temporal triggers from DaYun × LiuNian drilldown
  const dominantByYear = new Map<number, string>();
  const hasL3ByYear = new Map<number, boolean>();
  for (const dy of bazi.daYun || []) {
    if (dy.endYear < candidateYears[0] || dy.startYear > candidateYears[candidateYears.length - 1]) continue;
    for (const ln of buildDaYunDrilldown(bazi, dy)) {
      if (ln.dominantTrigger) {
        dominantByYear.set(ln.year, `${ln.dominantTrigger.severityTier}·${ln.dominantTrigger.label}`);
        hasL3ByYear.set(ln.year, ln.dominantTrigger.severityTier === "L3 主導覆寫");
      }
    }
  }

  for (const yr of candidateYears) {
    const dominantTransitTrigger = dominantByYear.get(yr);
    const hardRules = auditTemporalHardRules({
      hasThreeLayerConvergence: Boolean(dominantTransitTrigger?.includes("三層交會")),
      hasExtremeImbalance: bazi.dayMaster.strengthScore >= 76 || bazi.dayMaster.strengthScore <= 24,
      hourPillarVaries,
      hasDominantL3: Boolean(hasL3ByYear.get(yr)),
      isLateZi: bazi.trueSolar?.shichenIndex === 12,
    });
    const baseCounterfactual = hourPillarVaries
      ? "反事實降階（BQA-T06）：表定鐘錶時與真太陽時跨越時柱交界，本域信心已強制封頂為「中」；若實際人生事件較貼合相鄰時辰，應切換口徑重驗。"
      : dominantTransitTrigger
      ? `反事實降階（BQA-T01/T05）：主導觸發為「${dominantTransitTrigger}」；若當年現實已有穩固緩衝或通關資源，實際波動將比純干支推演降一階。`
      : "反事實降階（BQA-T09）：當年未見 L3 主導覆寫，維持平實基線判讀，避免過度戲劇化推論。";
    const { gan, zhi, gz } = yearToGanZhi(yr);
    const ganEl = STEM_ELEMENT[gan] || "木";
    const zhiEl = BRANCH_ELEMENT[zhi] || "木";
    const isXiYear = xiSet.has(ganEl) || xiSet.has(zhiEl);
    const isJiYear = jiSet.has(ganEl) || jiSet.has(zhiEl);
    const hitsMonth = BRANCH_CLASH[monthZhi] === zhi;
    const hitsSpouse = BRANCH_CLASH[dayZhi] === zhi;
    const baseShift = (isXiYear ? 12 : 0) - (isJiYear ? 10 : 0);

    // 1. 事業 (Career)
    const careerHit = ganEl === careerEl || zhiEl === careerEl || ganEl === resourceEl || zhiEl === resourceEl;
    const careerScore = clamp(
      62 + baseShift + (careerHit ? 9 : 0) - (hitsMonth ? 8 : 0) + (hellenistic?.royalStarHits.length ? 4 : 0),
      35,
      92
    );
    const careerFacts = [
      `流年 ${gz}（天干${ganEl}・地支${zhiEl}）對照官殺(${careerEl})與印星(${resourceEl})`,
      `《子平真詮》[${zipingAudit.zipingPattern.ruleId}] ${zipingAudit.zipingPattern.patternName}：${zipingAudit.zipingPattern.formationCondition}`,
      hitsMonth ? `流年支「${zhi}」沖月令事業宮「${monthZhi}」，主職務或跑道調整` : `月令事業宮「${monthZhi}」未受直接刑沖，利穩步推進`,
      ...(hellenistic?.lotOfSpiritSign ? [`希臘靈點（志業主導軸）落${hellenistic.lotOfSpiritSign}`] : []),
    ];

    // 2. 財運 (Wealth)
    const wealthHit = ganEl === wealthEl || zhiEl === wealthEl || ganEl === outputEl || zhiEl === outputEl;
    const wealthScore = clamp(
      60 + baseShift + (wealthHit ? 10 : 0) - (bazi.dayMaster.strengthLabel.includes("弱") && wealthHit ? 6 : 0),
      34,
      91
    );
    const wealthFacts = [
      `流年 ${gz} 對照財星(${wealthEl})與食傷生財源頭(${outputEl})`,
      `《神峰通考》[${zipingAudit.shenfengPrescription.ruleId}] ${zipingAudit.shenfengPrescription.syndromeName}`,
      `五派共識喜用：${fiveSchool.consensusElements.join("、")}（流年${isXiYear ? "得喜用助力" : isJiYear ? "遇忌神干擾" : "屬平順過渡"}）`,
      ...(hellenistic?.lotOfFortuneSign ? [`希臘福點（外在資源軸）落${hellenistic.lotOfFortuneSign}`] : []),
    ];

    // 3. 婚姻感情 (Marriage)
    const marriageScore = clamp(
      63 + Math.round(baseShift * 0.7) - (hitsSpouse ? 11 : 0) + (hellenistic?.mutualReceptions.length ? 5 : 0),
      36,
      90
    );
    const marriageFacts = [
      `夫妻宮（日支「${dayZhi}」）對照流年支「${zhi}」：${hitsSpouse ? "逢六沖波動，主關係磨合或聚少離多" : "宮位安穩，利深化承諾與日常默契"}`,
      `《子平真詮》[${zipingAudit.zipingPattern.ruleId}] 氣質底色影響互動界線`,
      ...(hellenistic?.mutualReceptions[0] ? [hellenistic.mutualReceptions[0].summary] : []),
    ];

    // 4. 身心健康 (Health)
    const healthScore = clamp(
      66 + Math.round(baseShift * 0.8) - (hitsMonth || hitsSpouse ? 7 : 0),
      40,
      92
    );
    const healthFacts = [
      `日主「${bazi.dayMaster.gan}${dmEl}（${bazi.dayMaster.strengthLabel}）」對照流年 ${gz} 氣機負荷`,
      `《神峰通考》病藥調候：[${zipingAudit.shenfengPrescription.ruleId}] ${zipingAudit.shenfengPrescription.remedyPrescription}`,
      ...(hellenistic ? [`古典晝夜分宗：${hellenistic.sectLabel}`] : []),
    ];

    const sharedRuleIds = [
      ...zipingAudit.traceableRuleIds,
      ...hardRules.slice(0, 2).map((r) => r.ruleId),
      ...(hellenistic?.royalStarHits[0] ? [hellenistic.royalStarHits[0].star.code] : []),
    ];

    entriesByYear[yr] = [
      {
        domain: "career",
        label: "事業與職涯",
        year: yr,
        annualGanZhi: gz,
        score: careerScore,
        confidenceTier: deriveTier(fiveSchool.uncertainty.overallTier, hitsMonth, isXiYear && careerHit, hourPillarVaries),
        factSignals: careerFacts,
        traceableRuleIds: sharedRuleIds,
        verdict:
          careerScore >= 72
            ? `${yr}（${gz}）事業能見度與話語權同步上揚，適合爭取關鍵專案主導權或升遷談薪。`
            : careerScore >= 58
            ? `${yr}（${gz}）屬穩紮穩打的專業累積年，按原定節奏交付核心戰績即可站穩位置。`
            : `${yr}（${gz}）職場外部變數偏多或壓力偏重，宜先守住核心職能與界線、忌倉促裸辭。`,
        actionGuardrail: zipingAudit.zipingPattern.modernGuidance,
        falsifiableCheck: hitsMonth
          ? `核驗點：若 ${yr} 年出現部門改組、角色調整或主動轉職契機，即印證月令沖動訊號；否則以既有團隊深耕為準。`
          : `核驗點：若 ${yr} 年核心交付與考核回饋穩步推進，即印證格局順行；若感到明顯阻滯，優先檢核是否偏離喜用（${bazi.dayMaster.xiYong.join("、")}）。`,
        counterfactualDowngrade: baseCounterfactual,
        dominantTransitTrigger,
      },
      {
        domain: "wealth",
        label: "財運與現金流",
        year: yr,
        annualGanZhi: gz,
        score: wealthScore,
        confidenceTier: deriveTier(fiveSchool.uncertainty.overallTier, isJiYear, isXiYear && wealthHit, hourPillarVaries),
        factSignals: wealthFacts,
        traceableRuleIds: sharedRuleIds,
        verdict:
          wealthScore >= 72
            ? `${yr}（${gz}）財源與變現渠道活絡，適合擴大本業報價或推進已驗證的副業方案。`
            : wealthScore >= 58
            ? `${yr}（${gz}）收支結構大致平穩，重點在於把現金流導入高勝率項目、減少零碎外漏。`
            : `${yr}（${gz}）易見非計畫性支出或合夥分利爭議，務必降槓桿並留足半年防禦現金。`,
        actionGuardrail: zipingAudit.shenfengPrescription.actionGuardrail,
        falsifiableCheck: `核驗點：檢視 ${yr} 年儲蓄率與主動收入增幅；若未見明顯進帳波段，切勿硬追高風險標的。`,
        counterfactualDowngrade: baseCounterfactual,
        dominantTransitTrigger,
      },
      {
        domain: "marriage",
        label: "婚姻與重要關係",
        year: yr,
        annualGanZhi: gz,
        score: marriageScore,
        confidenceTier: deriveTier(fiveSchool.uncertainty.overallTier, hitsSpouse, !hitsSpouse && isXiYear, hourPillarVaries),
        factSignals: marriageFacts,
        traceableRuleIds: sharedRuleIds,
        verdict:
          hitsSpouse
            ? `${yr}（${gz}）夫妻宮逢沖，關係容易因生活步調、財務分工或遠距產生摩擦，提前把期待講開反而能化衝突為升級。`
            : marriageScore >= 70
            ? `${yr}（${gz}）關係互動溫潤有共鳴，單身者利在專業或學習圈遇見同頻對象，有伴侶者適合共同規劃中長期目標。`
            : `${yr}（${gz}）感情節奏平實，重在維持日常品質與情緒界線，不必強求戲劇化進展。`,
        actionGuardrail: "重要關係決策前先保留 24 小時冷靜期，以具體分工代替情緒猜測。",
        falsifiableCheck: hitsSpouse
          ? `核驗點：若 ${yr} 年在居住安排、財務共識或溝通頻率上出現關鍵談判，即印證日支動象。`
          : `核驗點：若 ${yr} 年與伴侶或核心盟友維持低摩擦協作，即符合平穩基線。`,
        counterfactualDowngrade: baseCounterfactual,
        dominantTransitTrigger,
      },
      {
        domain: "health",
        label: "身心節律與精力",
        year: yr,
        annualGanZhi: gz,
        score: healthScore,
        confidenceTier: deriveTier(fiveSchool.uncertainty.overallTier, hitsMonth || hitsSpouse, isXiYear, hourPillarVaries),
        factSignals: healthFacts,
        traceableRuleIds: sharedRuleIds,
        verdict:
          healthScore >= 72
            ? `${yr}（${gz}）精力恢復速度良好，適合建立規律運動與高專注深工作週期。`
            : healthScore >= 58
            ? `${yr}（${gz}）整體狀態尚稱穩定，但節氣交替與月底衝刺期需刻意留出睡眠回充緩衝。`
            : `${yr}（${gz}）長期高壓或作息失衡容易直接反映在體力與睡眠品質上，今年應把「降載復原」排在首位。`,
        actionGuardrail: "非醫療建議：以固定睡眠節律、適度伸展與定期健康檢查守住長期續航底線。",
        falsifiableCheck: `核驗點：觀察 ${yr} 年連續高壓兩週後的睡眠與專注度回彈速度，作為調整工作負載的即時儀表。`,
        counterfactualDowngrade: baseCounterfactual,
        dominantTransitTrigger,
      },
    ];
  }

  const targetEntries = entriesByYear[targetYear] || [];
  const promptDigestLines = [
    `- **典籍規則溯源（v12.82–v12.83）**：${zipingAudit.synthesisBrief}${hellenistic ? `｜西方希臘化核帳：${hellenistic.synthesisNote}` : ""}`,
    `- **四領域分科基準（MingLi-Bench × mingyu · ${targetYear} 年）**：` +
      targetEntries
        .map((e) => `${e.label} ${e.score}分（置信度${e.confidenceTier}）`)
        .join("｜"),
  ];

  return {
    targetYear,
    candidateYears,
    entriesByYear,
    canonRuleSummary: zipingAudit.synthesisBrief,
    promptDigestLines,
  };
}
