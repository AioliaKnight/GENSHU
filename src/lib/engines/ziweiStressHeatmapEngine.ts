/**
 * GENSHU · 玄樞 — 紫微斗數「時空壓力熱力表 × 空宮借星能量折減」引擎
 *
 * 靈感對標 GitHub 熱門專案 learnwithu/mingli-master（空宮借星折減 0.7/0.5 與三忌疊沖量化熱力表）
 * 與 openfate-ai/openfate-mcp（實算收據與可追溯證據），完全復用玄樞核心 calculateZiWei 引擎零重複排盤。
 */

import { calculateZiWei } from "@/lib/engines/ziweiEngine";
import type { BirthInput, ZiWeiPalaceView, ZiWeiResult } from "@/lib/types";

const SIX_SHA_STARS = new Set(["擎羊", "陀羅", "火星", "鈴星", "地空", "地劫"]);

export interface BorrowedPalaceDecayEntry {
  palace: string;
  borrowedFrom: string;
  borrowedStars: string[];
  oppositeShaStars: string[];
  /** 無煞借星 0.70；對宮見六煞折減為 0.50 */
  energyMultiplier: 0.7 | 0.5;
  rationale: string;
}

export type StressTier = "high" | "watch" | "calm";

export interface YearlyStressCell {
  year: number;
  yearlyStem: string;
  yearlyPalace: string;
  decadalPalace: string;
  natalJiStar: string | null;
  yearlyJiStar: string | null;
  /** 量化疊沖分值：流年忌 1.0 + 疊本命/大限忌加權 + 對宮沖忌 0.5；>=2.5 高危、>=1.5 預警 */
  overlapIndex: number;
  tier: StressTier;
  tierLabel: "高危風控" | "預警留意" | "節奏平穩";
  pressureScore: number;
  triggers: string[];
  actionNote: string;
}

export interface ZiWeiStressHeatmapResult {
  startYear: number;
  spanYears: number;
  fiveElementsClass: string;
  borrowedPalaces: BorrowedPalaceDecayEntry[];
  yearlyHeatmap: YearlyStressCell[];
  peakYear: YearlyStressCell;
  calmestYear: YearlyStressCell;
  thresholds: { high: number; watch: number; borrowedNormal: number; borrowedWithSha: number };
}

function collectOppositeSha(palaces: ZiWeiPalaceView[], palaceIndex: number): string[] {
  const opp = palaces[(palaceIndex + 6) % 12];
  if (!opp) return [];
  const names = [
    ...opp.minorStars.map((s) => s.name),
    ...opp.adjectiveStars,
  ];
  return Array.from(new Set(names.filter((n) => SIX_SHA_STARS.has(n))));
}

/**
 * 計算 12 宮空宮借星的能量折減係數（無煞 0.70／見六煞 0.50）
 */
export function computeBorrowedPalaceDecay(ziwei: ZiWeiResult): BorrowedPalaceDecayEntry[] {
  const out: BorrowedPalaceDecayEntry[] = [];
  for (const p of ziwei.palaces) {
    if (!p.isEmptyPalace) continue;
    const opp = ziwei.palaces[(p.index + 6) % 12];
    const oppSha = collectOppositeSha(ziwei.palaces, p.index);
    const hasSha = oppSha.length > 0;
    const energyMultiplier: 0.7 | 0.5 = hasSha ? 0.5 : 0.7;
    const borrowedStars = p.majorStars.map((s) => s.name);
    const borrowedFrom = p.borrowedFrom || opp?.name || "對宮";
    out.push({
      palace: p.name,
      borrowedFrom,
      borrowedStars,
      oppositeShaStars: oppSha,
      energyMultiplier,
      rationale: hasSha
        ? `空宮借對宮【${borrowedFrom}】主星（${borrowedStars.join("、") || "無主星"}），因對宮同見煞星（${oppSha.join("、")}），能量折減為 0.50，該領域宜保守穩進。`
        : `空宮借對宮【${borrowedFrom}】主星（${borrowedStars.join("、") || "無主星"}），對宮無六煞干擾，能量保留 0.70，具彈性調適空間。`,
    });
  }
  return out;
}

/**
 * 掃描跨年度（預設 5 年）三代四化疊沖壓力熱力表
 */
export function calculateZiWeiStressHeatmap(
  input: BirthInput,
  options?: { startYear?: number; spanYears?: number }
): ZiWeiStressHeatmapResult {
  const baseYear = options?.startYear ?? input.targetYear ?? new Date().getFullYear();
  const spanYears = Math.min(10, Math.max(1, options?.spanYears ?? 5));

  const yearlyHeatmap: YearlyStressCell[] = [];
  let firstChart: ZiWeiResult | null = null;

  for (let i = 0; i < spanYears; i++) {
    const year = baseYear + i;
    const chart = calculateZiWei({ ...input, targetYear: year });
    if (!firstChart) firstChart = chart;

    const natalJi = chart.siHuaSummary.find((s) => s.mutagen === "忌") || null;
    const yearlyMutagens = chart.targetYearInfo.yearlyMutagens || [];
    const yearlyJiStar = yearlyMutagens[3] || null;
    const triggers: string[] = [];
    let overlapIndex = 0.5;

    // 檢視當年度已實算的化忌警示層級
    for (const alert of chart.huaJiAlerts) {
      if (alert.basis.includes("雙忌") || alert.basis.includes("大限化忌") || alert.basis.includes("疊加")) {
        overlapIndex += 1.0;
        triggers.push(alert.basis);
      } else if (alert.basis.includes("流年引動本命化忌軸")) {
        overlapIndex += 1.0;
        triggers.push(alert.basis);
      } else if (alert.basis.includes("流年四化")) {
        overlapIndex += 0.6;
        triggers.push(alert.basis);
      } else if (alert.basis.includes("本命忌 × 大限忌")) {
        overlapIndex += 0.7;
        triggers.push(alert.basis);
      }
    }

    // 若當年壓力分本身達高壓門檻，計入對宮沖照修正
    if (chart.targetYearInfo.pressureScore >= 75 && overlapIndex < 2.5) {
      overlapIndex += 0.5;
    }

    overlapIndex = Math.round(overlapIndex * 10) / 10;
    const tier: StressTier =
      overlapIndex >= 2.5 ? "high" : overlapIndex >= 1.5 ? "watch" : "calm";
    const tierLabel =
      tier === "high" ? "高危風控" : tier === "watch" ? "預警留意" : "節奏平穩";

    const actionNote =
      tier === "high"
        ? "多層化忌同軸疊沖，重大合約、合夥與高槓桿投入先設停損並逐條複核。"
        : tier === "watch"
          ? "流年化忌有感牽動，適合盤點風險與調整節奏，避免情緒化拍板。"
          : "三代四化未見劇烈疊沖，適合按部就班推進核心計畫與累積底氣。";

    yearlyHeatmap.push({
      year,
      yearlyStem: chart.targetYearInfo.yearlyStem,
      yearlyPalace: chart.targetYearInfo.yearlyPalace,
      decadalPalace: chart.targetYearInfo.decadalPalace,
      natalJiStar: natalJi?.star ?? null,
      yearlyJiStar,
      overlapIndex,
      tier,
      tierLabel,
      pressureScore: chart.targetYearInfo.pressureScore,
      triggers: triggers.slice(0, 4),
      actionNote,
    });
  }

  const refChart = firstChart ?? calculateZiWei(input);
  const borrowedPalaces = computeBorrowedPalaceDecay(refChart);
  const sortedByStress = [...yearlyHeatmap].sort(
    (a, b) => b.overlapIndex - a.overlapIndex || b.pressureScore - a.pressureScore
  );

  return {
    startYear: baseYear,
    spanYears,
    fiveElementsClass: refChart.fiveElementsClass,
    borrowedPalaces,
    yearlyHeatmap,
    peakYear: sortedByStress[0],
    calmestYear: sortedByStress[sortedByStress.length - 1],
    thresholds: {
      high: 2.5,
      watch: 1.5,
      borrowedNormal: 0.7,
      borrowedWithSha: 0.5,
    },
  };
}
