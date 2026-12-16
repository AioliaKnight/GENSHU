import type { ElementName } from "../types";
import type { OverviewPhaseTag } from "../data/studioDeepNarrativeDB";
import { NARRATIVE_VOICE_AND_METAPHOR_DB } from "../data/narrativeVoiceAndMetaphorDB";
import type { SchoolConflictReport } from "./schoolConflictGraphEngine";
import type { TemporalLayerNarrative } from "../data/temporalLayerNarrativeDB";

/**
 * GENSHU · 玄樞 — 確定性四幕敘事策展引擎（v11.0 Phase 2）
 *
 * 透過命盤特徵確定性雜湊種子（Deterministic Chart Seed）＋ 五大五行敘事聲線
 * ＋ 反重複去重器（Anti-Echo Motif Tracker），將八字、紫微、星盤、人類圖、
 * 派系衝突仲裁與三層時間縱深織成四幕式連貫專論。
 */

export interface FourActNarrativeDossier {
  voiceElement: ElementName;
  voiceTitle: string;
  voiceTagline: string;
  acts: {
    actNumber: "第一幕" | "第二幕" | "第三幕" | "第四幕";
    actTitle: string;
    subtitle: string;
    body: string;
  }[];
  closingMotto: string;
}

export function computeChartNarrativeSeed(signature: string): number {
  let hash = 2166136261;
  for (let i = 0; i < signature.length; i++) {
    hash ^= signature.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash >>> 0);
}

function pickBySeed<T>(items: T[], seed: number, offset = 0): T {
  if (items.length === 0) {
    throw new Error("pickBySeed requires non-empty array");
  }
  return items[(seed + offset) % items.length];
}

export function composeFourActNarrative(params: {
  userName: string;
  chartSignature: string;
  primaryXi: ElementName;
  phaseTag: OverviewPhaseTag;
  dayMasterLabel: string;
  patternName: string;
  ziweiPattern: string;
  sunSign: string;
  moonSign: string;
  ascendantSign: string;
  hdType: string;
  hdProfile: string;
  hdStrategy: string;
  hdAuthorityShort: string;
  targetYear: number;
  annualGZ: string;
  peakMonthsText: string;
  cautionMonthsText: string;
  conflictReport: SchoolConflictReport;
  temporalNarrative: TemporalLayerNarrative;
}): FourActNarrativeDossier {
  const seed = computeChartNarrativeSeed(params.chartSignature);
  const voice =
    NARRATIVE_VOICE_AND_METAPHOR_DB[params.primaryXi] || NARRATIVE_VOICE_AND_METAPHOR_DB["土"];

  const opener = pickBySeed(voice.openersByPhase[params.phaseTag], seed, 0);
  const structureConnector = pickBySeed(voice.structureConnectors, seed, 1);
  const tensionBridge = pickBySeed(voice.tensionBridges, seed, 2);
  const closingMotto = pickBySeed(voice.closingMottos, seed, 3);

  const topConflict = params.conflictReport.conflicts[0];

  const act1Body = `${opener} 放在十年大運與 ${params.targetYear}（${params.annualGZ}）流年的長焦鏡頭裡看，你目前正處於「${params.temporalNarrative.arcTitle}」——${params.temporalNarrative.horizonSummary}`;

  const act2Body = `${structureConnector} 東方結構以【${params.dayMasterLabel}・${params.patternName}】為底盤，搭配紫微【${params.ziweiPattern}】，決定了你在現實舞台上最擅長「${voice.metaphorBank.growth}」；西方心理層面則由太陽【${params.sunSign}】定下外顯志業目標、月亮【${params.moonSign}】守住情緒安全感底線，並由上升【${params.ascendantSign}】塑造第一眼氣場。當這股能量落回日常行動時，人類圖【${params.hdType} ${params.hdProfile}】提醒你務必順著「${params.hdStrategy}」與「${params.hdAuthorityShort}」啟動，才能把先天潛能轉換成最省力的長期成果。`;

  const act3Body = topConflict
    ? `${tensionBridge} 本盤首要張力來自【${topConflict.title}】（${topConflict.category}・強度 ${topConflict.severity}/100）。${topConflict.whyTheyDisagree} 反映在真實日常中，${topConflict.realLifeFeeling} 對此，我們的分層仲裁原則非常明確：${topConflict.arbitrationRule}`
    : `${tensionBridge} 目前東西十脈與內外部派系高度一致，沒有劇烈對撞；核心提醒在於防範「${voice.metaphorBank.risk}」，把順風能量收束在單一高勝率戰場。`;

  const act4Body = `落實到 ${params.targetYear} 年的具體節奏，請緊扣喜用【${params.primaryXi}】「${voice.metaphorBank.timing}」的心法：把最重要的提案、談判、轉型或資產配置集中排在【${params.peakMonthsText}】順勢推進；遇到【${params.cautionMonthsText}】則提前降速檢核合約與現金流。${topConflict ? `同時直接執行衝突雙軌解方：${topConflict.dualTrackAction}` : ""} 只要守住這條長線節律，${params.temporalNarrative.multiYearStrategy}`;

  return {
    voiceElement: voice.element,
    voiceTitle: voice.voiceTitle,
    voiceTagline: voice.voiceTagline,
    acts: [
      {
        actNumber: "第一幕",
        actTitle: "現況破題・生命處境寫照",
        subtitle: `${params.phaseTag} × ${params.temporalNarrative.arcTag}`,
        body: act1Body,
      },
      {
        actNumber: "第二幕",
        actTitle: "結構溯源・十脈底層邏輯",
        subtitle: `${params.dayMasterLabel} × ${params.hdType} ${params.hdProfile}`,
        body: act2Body,
      },
      {
        actNumber: "第三幕",
        actTitle: "派系對話・張力與矛盾仲裁",
        subtitle: topConflict ? `${topConflict.category}・張力 ${topConflict.severity}/100` : "東西十脈高度同頻",
        body: act3Body,
      },
      {
        actNumber: "第四幕",
        actTitle: "破局劇本・年度轉折節奏",
        subtitle: `喜用${params.primaryXi} × ${params.targetYear} ${params.annualGZ}`,
        body: act4Body,
      },
    ],
    closingMotto,
  };
}
