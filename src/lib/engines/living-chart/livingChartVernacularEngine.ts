import {
  LIVING_CEREMONIAL_OPENINGS,
  LIVING_GUARDRAIL_NOTES,
  LIVING_RHYTHM_SIGNALS,
  pickSiteLexicon,
} from "../../data/siteWideLexiconDB";

/**
 * Living-Chart Converged Plain-Vernacular & Data-Maturity Engine (v12.102)
 * ----------------------------------------------------------------------
 * 收斂底層 16 個活盤演算法模組，統一輸出：
 * 1) 誠實的資料成熟度階段（先驗預覽 vs. 節律顯影 vs. 真實實測校準）
 * 2) 三張白話日常決策卡（接入全站防重複詞庫，依命盤與日期確定性輪替）
 * 3) 可展開的底層方法論白話說明
 */

export type LivingDataMaturityStage = "cold-start" | "warming" | "calibrated";

export interface VernacularSignalCard {
  id: "rhythm" | "calibration" | "guardrail";
  eyebrow: string;
  title: string;
  body: string;
  tone: "brand" | "gold" | "jade";
}

export interface LivingChartVernacularBrief {
  maturityStage: LivingDataMaturityStage;
  maturityBadge: string;
  maturityProgressPct: number;
  maturityDescription: string;
  nextMilestoneLabel: string;
  ceremonialOpening: string;
  signals: [VernacularSignalCard, VernacularSignalCard, VernacularSignalCard];
  methodologyPlainList: Array<{ label: string; plain: string }>;
}

export interface LivingChartVernacularInput {
  checkinCount: number;
  psychAnsweredCount: number;
  psychTotalCount: number;
  precisionGainPct: number;
  synthesisHeadline: string;
  topDimensionLabel: string;
  topDimensionScore: number;
  yongShenModeLabel: string;
  activeTab: "radar" | "pulse" | "checkup" | "explore";
  /** Optional deterministic seed (e.g. chart signature + date) for cross-chart & daily text diversity */
  diversitySeed?: string;
}

export function buildLivingChartVernacularBrief(
  input: LivingChartVernacularInput
): LivingChartVernacularBrief {
  const {
    checkinCount,
    psychAnsweredCount,
    psychTotalCount,
    precisionGainPct,
    synthesisHeadline,
    topDimensionLabel,
    topDimensionScore,
    yongShenModeLabel,
    activeTab,
    diversitySeed,
  } = input;

  const effectiveSeed =
    diversitySeed ||
    `${activeTab}|${topDimensionLabel}|${Math.round(topDimensionScore)}|${yongShenModeLabel}|${checkinCount}|${psychAnsweredCount}`;

  const psychRatio = psychTotalCount > 0 ? psychAnsweredCount / psychTotalCount : 0;

  let maturityStage: LivingDataMaturityStage = "cold-start";
  let maturityBadge = "階段一 · 先天先驗預覽";
  let maturityDescription =
    "目前以你的十脈本命盤作為起點推演；先完成心理選擇題與每日 15 秒打卡，系統便會逐步把通用命盤校準成只屬於你的個人節律模型。";
  let nextMilestoneLabel =
    psychAnsweredCount < Math.min(12, psychTotalCount)
      ? `建議先完成 ${Math.min(12, psychTotalCount) - psychAnsweredCount} 題心理選擇題，立即拉升演算法個人化準度`
      : `再累積 ${Math.max(1, 3 - checkinCount)} 天每日打卡，解鎖個人節律顯影`;

  if (checkinCount >= 7 || (checkinCount >= 4 && psychRatio >= 0.6)) {
    maturityStage = "calibrated";
    maturityBadge = "階段三 · 真實實測校準";
    maturityDescription = `已融合 ${checkinCount} 天生活觀測與 ${psychAnsweredCount}/${psychTotalCount} 題心理作答，目前輸出為經過個人實測修正的專屬活盤模型。`;
    nextMilestoneLabel = "持續每日紀錄並於月底核對預測帳本，系統將自動強化最貼合你的推演權重";
  } else if (checkinCount >= 3 || psychAnsweredCount >= 10) {
    maturityStage = "warming";
    maturityBadge = "階段二 · 個人節律顯影中";
    maturityDescription = `已吸收 ${checkinCount} 天打卡與 ${psychAnsweredCount}/${psychTotalCount} 題心理選擇題（模型精準度 +${precisionGainPct}%），個人化趨勢輪廓正在成形。`;
    nextMilestoneLabel = `累積至 7 天實測打卡（尚差 ${Math.max(0, 7 - checkinCount)} 天）即可進入完整個人因果校準`;
  }

  const effectiveSignalScore = Math.min(100, Math.round(checkinCount * 9 + psychRatio * 45));

  const ceremonialOpening = pickSiteLexicon(
    LIVING_CEREMONIAL_OPENINGS[activeTab],
    `${effectiveSeed}|opening|${activeTab}`,
    1
  );

  const rhythmBand: "high" | "balanced" | "restorative" =
    topDimensionScore >= 72 ? "high" : topDimensionScore >= 58 ? "balanced" : "restorative";
  const rhythmTemplate = pickSiteLexicon(
    LIVING_RHYTHM_SIGNALS[rhythmBand],
    `${effectiveSeed}|rhythm|${rhythmBand}`,
    2
  );
  const rhythmBody = rhythmTemplate.replaceAll("{dim}", topDimensionLabel);

  const guardrailBody = pickSiteLexicon(
    LIVING_GUARDRAIL_NOTES[maturityStage],
    `${effectiveSeed}|guardrail|${maturityStage}`,
    3
  );

  const signals: [VernacularSignalCard, VernacularSignalCard, VernacularSignalCard] = [
    {
      id: "rhythm",
      eyebrow: "今日節奏定錨",
      title: `${yongShenModeLabel || "穩中調衡"} · ${topDimensionLabel}能量最強（${Math.round(topDimensionScore)} 分）`,
      body: rhythmBody,
      tone: "brand",
    },
    {
      id: "calibration",
      eyebrow: "心理校準現況",
      title:
        psychAnsweredCount > 0
          ? `已完成 ${psychAnsweredCount}/${psychTotalCount} 題 · 精準度提升 +${precisionGainPct}%`
          : "尚未進行心理選擇題校準",
      body:
        psychAnsweredCount > 0
          ? synthesisHeadline || "你的作答已直接修正先天命盤的六維起點，讓後續預測更符合你此刻的真實性格與決策步調。"
          : "前往「03 準度校準」完成情境心理選擇題，能立刻幫演算法分辨「命盤先天傾向」與「後天練出的習慣」。",
      tone: "gold",
    },
    {
      id: "guardrail",
      eyebrow: "模型誠實提醒",
      title: maturityStage === "calibrated" ? "已達個人化校準門檻" : "先驗參考期・決策保留主動權",
      body: guardrailBody,
      tone: "jade",
    },
  ];

  const methodologyPlainList = [
    {
      label: "貝氏活盤更新",
      plain: "以你的東西方本命盤為起點，每次打卡與測驗都像新增一條真實證據，溫和修正模型對你的理解。",
    },
    {
      label: "自適應心理計量（IRT）",
      plain: "40 題情境選擇題涵蓋五大人格、榮格八維與決策抗壓，每多答一題就縮小一分推估誤差。",
    },
    {
      label: "可驗證預測帳本（Brier）",
      plain: "系統會提前封存預測指紋，待月底由你親自核對準不準，並自動調高對你最準確的命理權重。",
    },
  ];

  return {
    maturityStage,
    maturityBadge,
    maturityProgressPct: effectiveSignalScore,
    maturityDescription,
    nextMilestoneLabel,
    ceremonialOpening,
    signals,
    methodologyPlainList,
  };
}
