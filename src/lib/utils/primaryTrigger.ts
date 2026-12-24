/**
 * Severity-ranked natal / transit trigger picker.
 * Narrative engines must quote the highest-severity interaction,
 * never a benign 五合／六合 as inevitable upheaval.
 *
 * Rank: 天剋地沖 > 六沖 > 刑 > 害／破 > 伏吟 > 合
 */

export type TriggerSeverityBand = "天剋地沖" | "六沖" | "刑" | "害破" | "伏吟" | "合" | "其他";

export function triggerSeverityScore(trigger: string): number {
  const text = trigger || "";
  if (/天[剋克]地沖/.test(text)) return 100;
  if (/六沖|相沖|逢沖|沖夫妻|沖月令|歲破/.test(text) || (text.includes("沖") && !text.includes("六合"))) return 80;
  if (/自刑|相刑|三刑|刑/.test(text)) return 70;
  if (/六害|相害|害|相破|六破|破/.test(text)) return 60;
  if (/伏吟/.test(text)) return 50;
  if (/五合|六合|三合|半合|合土|合木|合火|合金|合水/.test(text) || text.includes("合")) return 20;
  return 40;
}

export function triggerSeverityBand(trigger: string): TriggerSeverityBand {
  const score = triggerSeverityScore(trigger);
  if (score >= 100) return "天剋地沖";
  if (score >= 80) return "六沖";
  if (score >= 70) return "刑";
  if (score >= 60) return "害破";
  if (score >= 50) return "伏吟";
  if (score <= 20) return "合";
  return "其他";
}

export function pickPrimaryTrigger(triggers: readonly string[] | undefined | null): string | undefined {
  if (!triggers || triggers.length === 0) return undefined;
  let best = triggers[0];
  let bestScore = triggerSeverityScore(best);
  for (let i = 1; i < triggers.length; i += 1) {
    const score = triggerSeverityScore(triggers[i]);
    if (score > bestScore) {
      best = triggers[i];
      bestScore = score;
    }
  }
  return best;
}

export function isBenignCombineTrigger(trigger: string | undefined): boolean {
  if (!trigger) return false;
  return triggerSeverityBand(trigger) === "合";
}

export function pickClashOrXingTrigger(triggers: readonly string[] | undefined | null): string | undefined {
  if (!triggers || triggers.length === 0) return undefined;
  const ranked = [...triggers].sort((a, b) => triggerSeverityScore(b) - triggerSeverityScore(a));
  return ranked.find((t) => {
    const band = triggerSeverityBand(t);
    return band === "天剋地沖" || band === "六沖" || band === "刑";
  });
}

export function isClashOrXingTrigger(trigger: string): boolean {
  const band = triggerSeverityBand(trigger);
  return band === "天剋地沖" || band === "六沖" || band === "刑";
}
