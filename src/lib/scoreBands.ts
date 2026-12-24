/**
 * 指數分數基準（第二期信任修復：假精確降級）。
 *
 * 全站 0–100 指數一律以 60 為中性基準、五分帶定性呈現：
 * 分數是相對節奏指標，不是機率，也不是精確測量。
 * 呈現分數處應附 SCORE_BASELINE_NOTE 或定性標籤，避免假精確。
 */
export const SCORE_NEUTRAL = 60 as const;

export const SCORE_BASELINE_NOTE =
  "指數基準：60 為中性，五分帶為相對節奏（非機率、非精確測量）" as const;

export type ScoreBand = "強勢順風" | "偏順" | "中性平穩" | "偏守" | "宜守沉澱";

export function scoreBandLabel(score: number): ScoreBand {
  if (score >= 80) return "強勢順風";
  if (score >= 68) return "偏順";
  if (score >= 55) return "中性平穩";
  if (score >= 45) return "偏守";
  return "宜守沉澱";
}

/** 「72 分 · 偏順」式呈現：數字必伴定性標籤。 */
export function formatScoreWithBand(score: number): string {
  return `${Math.round(score)} 分 · ${scoreBandLabel(score)}`;
}

export type ScoreBandTone = "jade" | "gold" | "cinnabar";

/** UI 色帶與五分帶對齊：>=80 玉、>=68 金、其餘朱。 */
export function scoreBandTone(score: number): ScoreBandTone {
  if (score >= 80) return "jade";
  if (score >= 68) return "gold";
  return "cinnabar";
}

export function scoreBandBarColor(score: number): string {
  const tone = scoreBandTone(score);
  if (tone === "jade") return "var(--accent-jade)";
  if (tone === "gold") return "var(--accent-gold)";
  return "var(--accent-cinnabar)";
}

export function scoreBandPillClass(score: number): string {
  const tone = scoreBandTone(score);
  if (tone === "jade") return "pill-jade";
  if (tone === "gold") return "pill-gold";
  return "pill-cinnabar";
}
