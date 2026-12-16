import type { ElementName } from "../types";
import type { OverviewPhaseTag } from "../data/studioDeepNarrativeDB";
import { NARRATIVE_VOICE_AND_METAPHOR_DB } from "../data/narrativeVoiceAndMetaphorDB";
import type { SchoolConflictReport } from "./schoolConflictGraphEngine";
import type { TemporalLayerNarrative } from "../data/temporalLayerNarrativeDB";

/**
 * GENSHU · 玄樞 — 確定性四幕敘事策展引擎（v11.1 優化版）
 *
 * 升級要點：
 * 1. 內建 Anti-Echo MotifTracker（跨幕反重複去重器），避免同一比喻或慣用語在相鄰段落重覆出現
 * 2. 第二幕（結構溯源）與第四幕（破局劇本）各備 3 套截然不同的敘事骨架（由外而內／由內而外／雙軸對照；時間窗／攻守配比／三階段推進）
 * 3. 融入人類圖原廠滿足感（signature）與非我警示（notSelf），讓每張命盤讀來皆如專屬策士深談
 */

export interface FourActNarrativeDossier {
  voiceElement: ElementName;
  voiceTitle: string;
  voiceTagline: string;
  architectureVariant: string;
  everydayStory: {
    headline: string;
    paragraphs: string[];
  };
  acts: {
    actNumber: "第一幕" | "第二幕" | "第三幕" | "第四幕";
    actTitle: string;
    subtitle: string;
    body: string;
  }[];
  closingMotto: string;
}

export interface MotifTracker {
  claim: (key: string, primary: string, fallback: string) => string;
}

export function createMotifTracker(): MotifTracker {
  const used = new Set<string>();
  return {
    claim(key: string, primary: string, fallback: string): string {
      if (used.has(key)) {
        return fallback;
      }
      used.add(key);
      return primary;
    },
  };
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
  hdSignature?: string;
  hdNotSelf?: string;
  targetYear: number;
  annualGZ: string;
  peakMonthsText: string;
  cautionMonthsText: string;
  conflictReport: SchoolConflictReport;
  temporalNarrative: TemporalLayerNarrative;
}): FourActNarrativeDossier {
  const seed = computeChartNarrativeSeed(params.chartSignature);
  const tracker = createMotifTracker();
  const voice =
    NARRATIVE_VOICE_AND_METAPHOR_DB[params.primaryXi] || NARRATIVE_VOICE_AND_METAPHOR_DB["土"];

  const opener = pickBySeed(voice.openersByPhase[params.phaseTag], seed, 0);
  const structureConnector = pickBySeed(voice.structureConnectors, seed, 1);
  const tensionBridge = pickBySeed(voice.tensionBridges, seed, 2);
  const closingMotto = pickBySeed(voice.closingMottos, seed, 3);

  const topConflict = params.conflictReport.conflicts[0];
  const secondaryConflict = params.conflictReport.conflicts[1];

  const growthPhrase = tracker.claim("growth", voice.metaphorBank.growth, "把先天長板沉澱為長期專業溢價");
  const timingPhrase = tracker.claim("timing", voice.metaphorBank.timing, "在旺月集中火力、在守月穩住安全墊");
  const riskPhrase = tracker.claim("risk", voice.metaphorBank.risk, "戰線過散導致核心成果被稀釋");

  const hdSignText = params.hdSignature ? `「${params.hdSignature}」的順流滿足感` : "最省力的順流狀態";
  const hdNotSelfText = params.hdNotSelf ? `「${params.hdNotSelf}」` : "明顯耗電與煩躁";

  // Act 1: Life Mirror Opener + Temporal Horizon
  const act1Variant = seed % 2;
  const act1Body =
    act1Variant === 0
      ? `${opener} 把鏡頭拉遠到本命、十年大運與 ${params.targetYear}（${params.annualGZ}）流年的交會點，你此刻正站在「${params.temporalNarrative.arcTitle}」的關鍵節點上——${params.temporalNarrative.horizonSummary}`
      : `${opener} 若只看眼前幾週的起伏很容易失焦；放進 ${params.targetYear}（${params.annualGZ}）與十年大運的縱深裡對照，你正處於「${params.temporalNarrative.arcTitle}」：${params.temporalNarrative.horizonSummary}`;

  // Act 2: 3 Distinct Narrative Architectures for Structural Origin
  const act2Arch = seed % 3;
  let act2Body: string;
  let archLabel: string;

  if (act2Arch === 0) {
    archLabel = "由外而內・骨架入心";
    act2Body = `${structureConnector} 東方骨幹以【${params.dayMasterLabel}・${params.patternName}】立軸，搭配紫微【${params.ziweiPattern}】，讓你天生擅長「${growthPhrase}」；轉進西方心理層面，太陽【${params.sunSign}】拉高你的志業視野、月亮【${params.moonSign}】守住內在情緒底線，上升【${params.ascendantSign}】則定調了旁人對你的第一眼印象。日常啟動時，人類圖【${params.hdType} ${params.hdProfile}】提醒你順著「${params.hdStrategy}」與「${params.hdAuthorityShort}」拍板，就能穩定維持${hdSignText}。`;
  } else if (act2Arch === 1) {
    archLabel = "由內而外・節律定局";
    act2Body = `${structureConnector} 先看你最內核的能量開關：人類圖【${params.hdType} ${params.hdProfile}】決定了你唯有依循「${params.hdStrategy}」並經過「${params.hdAuthorityShort}」確認，才能避開${hdNotSelfText}的內耗、進入${hdSignText}。再把這股節律對應到星盤——太陽【${params.sunSign}】與上升【${params.ascendantSign}】負責對外開局，月亮【${params.moonSign}】負責夜晚回血；最終落在東方八字【${params.dayMasterLabel}・${params.patternName}】與紫微【${params.ziweiPattern}】的現實舞台上，便化作「${growthPhrase}」的核心競爭力。`;
  } else {
    archLabel = "雙軸對照・攻守同構";
    act2Body = `${structureConnector} 你的進攻軸由東方【${params.dayMasterLabel}・${params.patternName}】、紫微【${params.ziweiPattern}】與太陽【${params.sunSign}】共同驅動，特別適合「${growthPhrase}」；你的續航軸則由月亮【${params.moonSign}】、上升【${params.ascendantSign}】與人類圖【${params.hdType}（${params.hdAuthorityShort}）】把關。只要進攻時不忘傾聽內在節律、不在出現${hdNotSelfText}時硬撐，這套雙軸引擎就能跑出遠超同儕的長期複利。`;
  }

  // Act 3: School Conflict Dialogue (integrating primary + optional secondary conflict nuance)
  const act3Body = topConflict
    ? `${tensionBridge} 本盤首要張力落在【${topConflict.title}】（${topConflict.category}・強度 ${topConflict.severity}/100）：一邊是${topConflict.schoolAName}看見的推力，另一邊是${topConflict.schoolBName}亮出的警示。${topConflict.whyTheyDisagree} 反映在日常體感上，${topConflict.realLifeFeeling} 仲裁原則非常明確：${topConflict.arbitrationRule}${
        secondaryConflict
          ? ` 此外，盤面亦同步偵測到次要張力【${secondaryConflict.title}】，宜一併納入今年決策清單。`
          : ""
      }`
    : `${tensionBridge} 東西十脈與內外部派系目前高度同頻，無劇烈派系對撞；唯一需要防範的是順風中容易出現的「${riskPhrase}」，只要維持單點聚焦就能放大勝率。`;

  // Act 4: 3 Distinct Narrative Architectures for Turning Playbook
  const act4Arch = (seed >> 2) % 3;
  let act4Body: string;

  if (act4Arch === 0) {
    act4Body = `回到 ${params.targetYear} 年的具體節奏，請牢記喜用【${params.primaryXi}】「${timingPhrase}」的韻律：將關鍵提案、談判、轉型或資產配置集中安排在【${params.peakMonthsText}】果斷推進；進入【${params.cautionMonthsText}】則提前放慢腳步、鎖緊合約與現金流。${
      topConflict ? `同步落實衝突雙軌策略：${topConflict.dualTrackAction}` : ""
    } 放眼未來三年，${params.temporalNarrative.multiYearStrategy}`;
  } else if (act4Arch === 1) {
    act4Body = `今年最穩妥的實戰順序是「先鎖風險、再押旺窗」：第一步先用雙軌紀律化解首要張力——${
      topConflict
        ? topConflict.dualTrackAction
        : `嚴防「${riskPhrase}」，為每個大決定設定清楚的停損線與 48 小時冷靜期。`
    } 第二步則緊扣喜用【${params.primaryXi}】「${timingPhrase}」的節律，在【${params.peakMonthsText}】集中推出年度代表作、在【${params.cautionMonthsText}】嚴守底倉。把這套節奏拉長到跨年視角，${params.temporalNarrative.multiYearStrategy}`;
  } else {
    act4Body = `把 ${params.targetYear} 年拆成三段來打最省力：前段先依【${params.hdAuthorityShort}】篩掉讓你陷入${hdNotSelfText}的消耗承諾，並落實【${
      topConflict ? topConflict.shortTermOwner : `喜用${params.primaryXi}風控`
    }】的短期防線；中段瞄準【${params.peakMonthsText}】全力放大主戰場成果，避開在【${params.cautionMonthsText}】硬碰硬；年底則把戰果系統化沉澱——${params.temporalNarrative.multiYearStrategy}`;
  }

  // Everyday Plain-Language Story for general readers (zero heavy jargon, vivid life warmth)
  const phasePlainMood: Record<OverviewPhaseTag, string> = {
    順風擴張期: "外在環境對你的努力回應特別快，適合大方往前跨步、爭取更大的舞台與回報",
    結構突破期: "舊的舒適圈已經開始變緊，眼前的變動與卡關其實在推你升級成更有主導權的新版本",
    穩健築底期: "這是一段表面安靜、底層卻在快速累積實力的好時光，越沉得住氣越能拉開長期差距",
    防禦蓄能期: "今年外在風浪與瑣事密度偏高，先照顧好現金流、睡眠與心情，把力氣留給真正值得的事就是最大贏面",
  };
  const everydayStory = {
    headline: `給 ${params.userName} 的白話年度長信：先懂自己的節奏，再決定怎麼用力`,
    paragraphs: [
      `如果先不談任何艱深的命理名詞，只用日常生活的語言來看你的 ${params.targetYear} 年，現在最貼近你狀態的一句話是：${phasePlainMood[params.phaseTag]}。${opener} 你天生就有一股很鮮明的做事風格——只要走在對的節奏裡，就能自然體會到${hdSignText}；一旦被外界催促或勉強答應不適合的安排，身體就會立刻用${hdNotSelfText}提醒你該踩煞車。`,
      topConflict
        ? `這也是為什麼你最近偶爾會有種「心裡兩個聲音在拉扯」的真實感受：${topConflict.realLifeFeeling} 好消息是，這股拉扯完全有解——今年不需要逼自己二選一，只要在【${params.peakMonthsText}】這段最順手的時間把心力集中押在最重要的目標上，遇到【${params.cautionMonthsText}】則刻意放慢步調、守住界線與存款，並把這句話放在心上：「${closingMotto}」`
        : `今年對你最友善的地方在於內外聲音相當一致，不太會陷入莫名其妙的自我懷疑。把最重要的決定、轉職、提案或生活升級排在【${params.peakMonthsText}】推進，在【${params.cautionMonthsText}】留出餘裕照顧身心與檢視開支，你會非常踏實地看見一整年的成長累積。`,
    ],
  };

  return {
    voiceElement: voice.element,
    voiceTitle: voice.voiceTitle,
    voiceTagline: voice.voiceTagline,
    architectureVariant: archLabel,
    everydayStory,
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
        subtitle: `${archLabel} · ${params.dayMasterLabel}`,
        body: act2Body,
      },
      {
        actNumber: "第三幕",
        actTitle: "派系對話・張力與矛盾仲裁",
        subtitle: topConflict
          ? `${topConflict.category}・張力 ${topConflict.severity}/100`
          : "東西十脈高度同頻",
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
