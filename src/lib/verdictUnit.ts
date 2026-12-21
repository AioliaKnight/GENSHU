import { SentenceUsedSet } from "@/lib/utils/dedupeNarrative";

/**
 * VerdictUnit 判詞身分證（第三期，輸出層封裝）。
 * 每句判詞帶齊來源身分：哪個系統、哪一派、什麼視角、哪段時間、
 * 立場、信心、原典來源與時代註解；variants 供句式輪替。
 * 引擎不產 VerdictUnit，由呈現層把既有輸出封裝後再渲染，
 * 並以 dedupeVerdicts 做全頁去重（同句只出現一次，保留首次身分）。
 */
export type VerdictStance = "support" | "caution" | "neutral" | "divergent";

export interface VerdictUnit {
  id: string;
  text: string;
  system: string;
  school: string;
  lens: string;
  timeScope: string;
  stance: VerdictStance;
  confidence: "high" | "medium" | "low";
  source: string;
  eraNote?: string;
  variants?: readonly string[];
}

export function makeVerdict(
  partial: Omit<VerdictUnit, "id"> & { id?: string }
): VerdictUnit {
  return {
    ...partial,
    id:
      partial.id ??
      `${partial.system}|${partial.school}|${partial.lens}|${partial.timeScope}`,
  };
}

/** 全頁去重管線：依序 claim，variant 與正文同池去重。 */
export function dedupeVerdicts(units: readonly VerdictUnit[]): VerdictUnit[] {
  const used = new SentenceUsedSet();
  const kept: VerdictUnit[] = [];
  for (const unit of units) {
    if (!used.claim(unit.text)) continue;
    const variants = (unit.variants ?? []).filter((v) => used.claim(v));
    kept.push(variants.length ? { ...unit, variants } : { ...unit, variants: undefined });
  }
  return kept;
}

/** 來源標籤文案：〔系統・流派・時間範圍〕 */
export function verdictSourceLabel(unit: VerdictUnit): string {
  return `${unit.system}・${unit.school}・${unit.timeScope}`;
}
