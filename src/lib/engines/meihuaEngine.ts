import type { ElementName, MeihuaHexInfo, MeihuaResult } from "../types";
import { TRIGRAM_BY_KEY, type HexagramClassicEntry } from "../data/iching64Hexagrams";
import {
  castMeihuaByNumbers,
  castMeihuaByText,
  castMeihuaByTime,
  type MeihuaReadingResult,
  type TiYongRelationKey,
} from "./meihuaTiYongEngine";

/**
 * Legacy-compatible adapter for `castMeihua`.
 * Delegates 100% to the single canonical `meihuaTiYongEngine.ts` (v5.0)
 * so there is zero duplicate algorithm or calendar drift anywhere in the codebase.
 */

function toMeihuaHexInfo(hex: HexagramClassicEntry): MeihuaHexInfo {
  const up = TRIGRAM_BY_KEY[hex.upperTrigram];
  const lo = TRIGRAM_BY_KEY[hex.lowerTrigram];
  return {
    name: hex.name,
    fullTitle: `第 ${hex.kingWen} 卦 · ${up.key}上${lo.key}下`,
    binary: hex.binary,
    upperTrigram: `${up.key}${up.unicode}(${up.element})`,
    lowerTrigram: `${lo.key}${lo.unicode}(${lo.element})`,
    judgement: `${hex.guaCi}（大象：${hex.xiangZhuan}）`,
    plainAdvice: `${hex.plainMeaning} ${hex.decisionAdvice}`,
  };
}

function mapRelationLabel(rel: TiYongRelationKey): MeihuaResult["tiYongRelation"] {
  switch (rel) {
    case "yong_produces_ti":
      return "用生體（外境助我・大吉）";
    case "same_element":
      return "體用比和（同頻共振・吉）";
    case "ti_controls_yong":
      return "體克用（我方主導・進取可成）";
    case "ti_produces_yong":
      return "體生用（我方付出・慎防耗損）";
    case "yong_controls_ti":
      return "用克體（外境施壓・宜守待時）";
  }
}

function mapTendency(res: MeihuaReadingResult): MeihuaResult["tendency"] {
  if (res.overallTone === "jade") {
    return res.stages.initial.relation === "ti_controls_yong" ? "主動可成" : "大吉順遂";
  }
  if (res.overallTone === "cinnabar") return "阻力宜守";
  return "耗神須控";
}

export function castMeihua(input: {
  question: string;
  method: "time" | "numbers" | "text";
  num1?: number;
  num2?: number;
  num3?: number;
}): MeihuaResult {
  const cleanQ = input.question.trim() || "此事接下來一個月的真實走向與最佳應對？";
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  const castTime = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;

  const canonical =
    input.method === "numbers"
      ? castMeihuaByNumbers(input.num1 ?? 7, input.num2 ?? 3, input.num3, cleanQ)
      : input.method === "text"
      ? castMeihuaByText(cleanQ, cleanQ)
      : castMeihuaByTime(now, cleanQ);

  return {
    question: canonical.question,
    methodLabel: `${canonical.methodLabel}（${canonical.formulaNote}）`,
    castTime,
    movingLine: canonical.movingLine,
    tiTrigram: `${canonical.tiTrigram.key}${canonical.tiTrigram.unicode}（${canonical.tiTrigram.element}・${canonical.tiPosition === "upper" ? "上卦為體" : "下卦為體"}）`,
    yongTrigram: `${canonical.yongTrigram.key}${canonical.yongTrigram.unicode}（${canonical.yongTrigram.element}・${canonical.tiPosition === "upper" ? "下卦為用" : "上卦為用"}）`,
    tiElement: canonical.tiTrigram.element as ElementName,
    yongElement: canonical.yongTrigram.element as ElementName,
    tiImage: canonical.tiTrigram.imageryList.slice(0, 3).join("・"),
    yongImage: canonical.yongTrigram.imageryList.slice(0, 3).join("・"),
    tiYongRelation: mapRelationLabel(canonical.stages.initial.relation),
    tendency: mapTendency(canonical),
    score: canonical.overallScore,
    baseHex: toMeihuaHexInfo(canonical.primaryHex),
    mutualHex: toMeihuaHexInfo(canonical.nuclearHex),
    changedHex: toMeihuaHexInfo(canonical.changedHex),
    plainVerdict: canonical.overallSynthesis,
    actionTip: `${canonical.actionDirective} ${canonical.responseTiming.timingHint}`,
  };
}
