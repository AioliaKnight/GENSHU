import type { ElementName } from "../types";
import type { OverviewPhaseTag } from "../data/studioDeepNarrativeDB";
import { NARRATIVE_VOICE_AND_METAPHOR_DB } from "../data/narrativeVoiceAndMetaphorDB";
import type { SchoolConflictReport } from "./schoolConflictGraphEngine";
import type { TemporalLayerNarrative } from "../data/temporalLayerNarrativeDB";
import { fnv1a32 } from "../utils/mathCore";
import { sanitizeJoinPunctuation, stripTrailingStop } from "../utils/dedupeNarrative";
import {
  createNarrativeSession,
  type NarrativeSession,
  type NarrativeTemperature,
} from "./narrativeSessionEngine";

/**
 * GENSHU · 玄樞 — 確定性四幕敘事與個人長信整理引擎（NarrativeSession 整合版）
 *
 * 升級要點：
 * 1. 接入共用 NarrativeSession（跨總論四章、四幕與白話長信共享去重紀錄與母題額度）
 * 2. 移除第二幕內部 ruleId 外洩與長段典籍註腳牆，改為獨立結構化 classicalNotes 附錄
 * 3. 依盤勢溫度（tailwind / balanced / headwind）動態調整開場語氣與 3 張 30 秒速讀卡
 * 4. 完整接入擴充版 NARRATIVE_VOICE_AND_METAPHOR_DB
 */

export interface QuickScanCard {
  label: string;
  headline: string;
  takeaway: string;
}

export interface ClassicalAppendixNote {
  source: string;
  summary: string;
}

export interface FourActNarrativeDossier {
  voiceElement: ElementName;
  voiceTitle: string;
  voiceTagline: string;
  architectureVariant: string;
  temperature?: NarrativeTemperature;
  quickScanCards?: QuickScanCard[];
  classicalNotes?: ClassicalAppendixNote[];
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
  return fnv1a32(signature);
}

function pickBySeed<T>(items: T[], seed: number, offset = 0): T {
  if (items.length === 0) {
    throw new Error("pickBySeed requires non-empty array");
  }
  return items[(seed + offset) % items.length];
}

function pickDistinctBySeed<T>(items: T[], seed: number, primaryOffset: number, secondaryOffset: number): [T, T] {
  if (items.length === 0) {
    throw new Error("pickDistinctBySeed requires non-empty array");
  }
  const idxA = (seed + primaryOffset) % items.length;
  let idxB = (seed + secondaryOffset) % items.length;
  if (items.length > 1 && idxB === idxA) {
    idxB = (idxA + 1) % items.length;
  }
  return [items[idxA], items[idxB]];
}

export function composeFourActNarrative(params: {
  session?: NarrativeSession;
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
  zipingShenfengSummary?: {
    ruleIds: string[];
    patternName: string;
    rescueMechanism: string;
    syndromeName: string;
    actionGuardrail: string;
  };
  hellenisticSummary?: {
    sectLabel: string;
    mutualReceptionSummary: string | null;
    royalStarNote: string | null;
    lotPairLabel: string | null;
  };
  ziweiDualSummary?: {
    palaceName: string;
    pairKey: string;
    patternName: string;
    modernGuidance: string;
  } | null;
  vedicYogaSummary?: {
    topYogaNames: string[];
    highlightGuidance: string | null;
  } | null;
  zhongzhouSixtySummary?: {
    ruleId: string;
    systemTitle: string;
    midStage: string;
  } | null;
  mangpaiZuogongSummary?: {
    modeName: string;
    wealthCareerPath: string;
  } | null;
  dorotheusJaiminiSummary?: {
    triplicitySummary: string;
    akArchetype: string;
    akPlanetZh: string;
    amkPlanetZh: string;
  } | null;
}): FourActNarrativeDossier {
  const seed = computeChartNarrativeSeed(params.chartSignature);
  const session =
    params.session ??
    createNarrativeSession({
      seed: params.chartSignature,
    });
  const tracker = createMotifTracker();
  const voice =
    NARRATIVE_VOICE_AND_METAPHOR_DB[params.primaryXi] || NARRATIVE_VOICE_AND_METAPHOR_DB["土"];

  const phaseOpeners = voice.openersByPhase[params.phaseTag];
  const [act1Opener, letterOpener] = pickDistinctBySeed(phaseOpeners, seed, 0, 3);
  const structureConnector = pickBySeed(voice.structureConnectors, seed, 1);
  const tensionBridge = pickBySeed(voice.tensionBridges, seed, 2);
  const closingMotto = pickBySeed(voice.closingMottos, seed, 5);

  const topConflict = params.conflictReport.conflicts[0];
  const secondaryConflict = params.conflictReport.conflicts[1];

  const growthPool = voice.metaphorVariants?.growth ?? [voice.metaphorBank.growth];
  const timingPool = voice.metaphorVariants?.timing ?? [voice.metaphorBank.timing];
  const riskPool = voice.metaphorVariants?.risk ?? [voice.metaphorBank.risk];

  const growthPhrase = tracker.claim(
    "growth",
    pickBySeed(growthPool, seed, 1),
    "把先天長板沉澱為長期專業底氣"
  );
  const timingPhrase = tracker.claim(
    "timing",
    pickBySeed(timingPool, seed, 2),
    "在順風月份集中推進、在承壓月份守住安全墊"
  );
  const riskPhrase = tracker.claim(
    "risk",
    pickBySeed(riskPool, seed, 3),
    "戰線過散導致核心成果被稀釋"
  );

  const hdSignText = params.hdSignature ? `「${params.hdSignature}」的順流滿足感` : "最省力的順流狀態";
  const hdNotSelfText = params.hdNotSelf ? `「${params.hdNotSelf}」` : "明顯耗電與煩躁";

  const tempLeadCue = session.temperatureTone("act1-temp", {
    tailwind: [
      "今年順風明顯，適合主動挑一個最能累積的代表作推上檯面。",
      "路況晴朗時踩穩定油門，順勢拿成果的同時記得先存好緩衝。",
      "趁今年回應快，勇敢把準備已久的提案敲出來。",
    ],
    headwind: [
      "今年容錯空間偏窄，像過減速帶一樣放慢配速就是贏家。",
      "雨天先收穩底盤與睡眠，不急著衝刺就能少踩大半坑。",
      "這段時間把力氣留在現金墊與基本功，回暖時自然跑得快。",
    ],
    balanced: [
      "今年節奏不急不緩，適合一邊維持日常輸出、一邊微調跑道。",
      "像氣候平和的換季期，穩穩把一件長期累積的事做好最實在。",
      "沒有劇烈順逆風，主動權幾乎全落在你的每週小習慣裡。",
    ],
  });

  // Act 1: 4 Distinct Life Mirror + Temporal Horizon Openers (kept crisp & scannable)
  const act1Variant = seed % 4;
  let act1Body: string;
  if (act1Variant === 0) {
    act1Body = `${act1Opener} 放進本命與 ${params.targetYear}（${params.annualGZ}）的交會點來看，你正站在「${params.temporalNarrative.arcTitle}」。${tempLeadCue}`;
  } else if (act1Variant === 1) {
    act1Body = `${act1Opener} 拉進 ${params.targetYear}（${params.annualGZ}）與十年大運的縱深對照，今年的主調是「${params.temporalNarrative.arcTitle}」。${tempLeadCue}`;
  } else if (act1Variant === 2) {
    act1Body = `${act1Opener} 把時間軸往前後推三年來看，${params.targetYear}（${params.annualGZ}）正是「${params.temporalNarrative.arcTitle}」的展開節點。${tempLeadCue}`;
  } else {
    act1Body = `站在 ${params.targetYear}（${params.annualGZ}）的門檻上回望累積，${act1Opener} 三層時間軸定調為「${params.temporalNarrative.arcTitle}」。${tempLeadCue}`;
  }
  session.registerText(act1Body);

  // Act 2: 4 Distinct Narrative Architectures for Structural Origin
  const act2Arch = (seed >> 1) % 4;
  let act2Body: string;
  let archLabel: string;

  if (act2Arch === 0) {
    archLabel = "由外而內・骨架入心";
    act2Body = `${structureConnector} 東方骨幹以【${params.dayMasterLabel}・${params.patternName}】立軸，搭配紫微【${params.ziweiPattern}】，讓你天生擅長「${growthPhrase}」；轉進西方心理層面，太陽【${params.sunSign}】拉高你的志業視野、月亮【${params.moonSign}】守住內在情緒底線，上升【${params.ascendantSign}】則定調了旁人對你的第一眼印象。日常做決定時，人類圖【${params.hdType} ${params.hdProfile}】提醒你順著「${params.hdStrategy}」與「${params.hdAuthorityShort}」拍板，就能穩定維持${hdSignText}。`;
  } else if (act2Arch === 1) {
    archLabel = "由內而外・節律定局";
    act2Body = `${structureConnector} 先看你最內核的能量開關：人類圖【${params.hdType} ${params.hdProfile}】決定了你唯有依循「${params.hdStrategy}」並經過「${params.hdAuthorityShort}」確認，才能避開${hdNotSelfText}的內耗、進入${hdSignText}。再把這股節律對應到星盤——太陽【${params.sunSign}】與上升【${params.ascendantSign}】負責對外開局，月亮【${params.moonSign}】負責夜晚回血；最終落在東方八字【${params.dayMasterLabel}・${params.patternName}】與紫微【${params.ziweiPattern}】的現實舞台上，便化作「${growthPhrase}」的核心競爭力。`;
  } else if (act2Arch === 2) {
    archLabel = "雙軸對照・攻守同構";
    act2Body = `${structureConnector} 你的進攻軸由東方【${params.dayMasterLabel}・${params.patternName}】、紫微【${params.ziweiPattern}】與太陽【${params.sunSign}】共同驅動，特別適合「${growthPhrase}」；你的續航軸則由月亮【${params.moonSign}】、上升【${params.ascendantSign}】與人類圖【${params.hdType}（${params.hdAuthorityShort}）】把關。只要往前衝刺時不忘傾聽內在節律、不在出現${hdNotSelfText}時硬撐，這套雙軸配置就能跑出遠超同儕的長期複利。`;
  } else {
    archLabel = "生活切面・由果溯因";
    act2Body = `${structureConnector} 旁人初見你時，最先感受到的是上升【${params.ascendantSign}】與太陽【${params.sunSign}】帶出的氣場；真正跟你共事久了，才會發現背後支撐你把事情做深的，是八字【${params.dayMasterLabel}・${params.patternName}】與紫微【${params.ziweiPattern}】那股「${growthPhrase}」的底勁。而每當夜深人靜需要替自己充電，月亮【${params.moonSign}】加上人類圖【${params.hdType}（${params.hdStrategy}／${params.hdAuthorityShort}）】就是幫你回到${hdSignText}的專屬開關。`;
  }

  const classicalAnchorsByElement: Record<ElementName, string[]> = {
    木: [
      "（理法出處：依《滴天髓・木》「木性騰上而無所止」與《窮通寶鑑》調候原則，木氣喜舒展有根；對照《紫微斗數全書》命宮星性與《托勒密四書》行星相位，皆指向長線深耕與自主開展。）",
      "（典籍脈絡：本段綜合《三命通會》日主喜忌、《紫微斗數全書》主星化氣，並與西洋本命星盤太陽／月亮軸線交叉印證，因此將「扎根與延展」定為核心主軸。）",
    ],
    火: [
      "（理法出處：依《滴天髓・火》「炎上之象貴在節度」與《窮通寶鑑》調候理則，火氣成器重在聚焦控溫；對照《紫微斗數全書》命宮星曜與西洋星盤太陽動能，皆以能見度與續航平衡為要。）",
      "（典籍脈絡：本段融合《三命通會》格局成敗、《紫微斗數全書》星性論斷，並對應現代占星月亮情緒需求，藉此點出「聚光而不透支」的關鍵。）",
    ],
    土: [
      "（理法出處：依《滴天髓・土》「萬物司命、重在敦厚疏通」與《窮通寶鑑》調候原則，土氣成格貴在穩中帶活；結合《紫微斗數全書》宮位格局與西洋星盤土星結構，得出築底複利之道。）",
      "（典籍脈絡：本段參照《淵海子平》財官印結構與《紫微斗數全書》命身主軸，並以西洋星盤與人類圖內在權威互校，確立「穩健沉澱而不僵化」的方向。）",
    ],
    金: [
      "（理法出處：依《滴天髓・金》「從革之性貴在淬煉成器」與《窮通寶鑑》調候理則，金氣最重標準與取捨；合參《紫微斗數全書》主星特質與西洋星盤相位，歸結出精準聚焦的優勢。）",
      "（典籍脈絡：本段結合《三命通會》格局清濁判準與《紫微斗數全書》星曜剛柔，對照星盤太陽／月亮配置，說明為何「減法與邊界」最能放大你的定價力。）",
    ],
    水: [
      "（理法出處：依《滴天髓・水》「潤下之象貴在有源有歸」與《窮通寶鑑》調候原則，水氣靈動而須立堤收束；並參《紫微斗數全書》星性與西洋星盤，點出借勢而能落袋的關鍵。）",
      "（典籍脈絡：本段整合《淵海子平》五行流通理法、《紫微斗數全書》宮位聯動與現代心理占星，揭示「保持彈性同時收束成果」的底層邏輯。）",
    ],
  };
  const classicalFootnote = pickBySeed(classicalAnchorsByElement[params.primaryXi] || classicalAnchorsByElement["土"], seed, 4);
  const classicalNotes: ClassicalAppendixNote[] = [
    {
      source: "五行與星盤總綱",
      summary: classicalFootnote.replace(/^[（(]|[）)]$/g, "").trim(),
    },
  ];
  if (params.zipingShenfengSummary) {
    const z = params.zipingShenfengSummary;
    const rescue = stripTrailingStop(z.rescueMechanism);
    const guard = stripTrailingStop(z.actionGuardrail);
    classicalNotes.push({
      source: "《子平真詮》×《神峰通考》",
      summary: `「${z.patternName}」理法：${rescue}。對症護欄（${z.syndromeName.split("（")[0]}）：${guard}。`,
    });
  }
  if (params.hellenisticSummary) {
    const h = params.hellenisticSummary;
    const westBits = [h.royalStarNote, h.mutualReceptionSummary, h.lotPairLabel]
      .filter(Boolean)
      .map((bit) => stripTrailingStop(String(bit)));
    if (westBits.length > 0) {
      classicalNotes.push({
        source: `希臘化占星原典（${h.sectLabel}）`,
        summary: `${westBits.slice(0, 2).join("；")}。`,
      });
    }
  }
  if (params.ziweiDualSummary) {
    const zd = params.ziweiDualSummary;
    classicalNotes.push({
      source: "《紫微全書・諸星問答論》",
      summary: sanitizeJoinPunctuation(`${zd.palaceName}見「${zd.pairKey}（${zd.patternName}）」：${zd.modernGuidance}`),
    });
  }
  if (params.vedicYogaSummary && params.vedicYogaSummary.topYogaNames.length > 0) {
    const vy = params.vedicYogaSummary;
    classicalNotes.push({
      source: "印度吠陀《BPHS》恆星制",
      summary: sanitizeJoinPunctuation(`本命觸發「${vy.topYogaNames.slice(0, 2).join("、")}」${vy.highlightGuidance ? `。${stripTrailingStop(vy.highlightGuidance)}。` : "。"}`),
    });
  }
  if (params.zhongzhouSixtySummary) {
    const zz = params.zhongzhouSixtySummary;
    classicalNotes.push({
      source: "王亭之《中州派六十星系》",
      summary: `定錨「${zz.systemTitle}」：${zz.midStage}`,
    });
  }
  if (params.mangpaiZuogongSummary) {
    const mp = params.mangpaiZuogongSummary;
    classicalNotes.push({
      source: "盲派做功 ×《千里命稿》",
      summary: `主採「${mp.modeName.split("（")[0]}」：${mp.wealthCareerPath}`,
    });
  }
  if (params.dorotheusJaiminiSummary) {
    const dj = params.dorotheusJaiminiSummary;
    classicalNotes.push({
      source: "古典三分性 × 傑米尼靈魂星",
      summary: `${dj.triplicitySummary} 靈魂核心星（AK）為${dj.akPlanetZh}「${dj.akArchetype}」，事業推手星（AmK）落${dj.amkPlanetZh}。`,
    });
  }

  // Keep Act 2 clean & readable (zero ruleId leaks, zero 7-paragraph footnote wall)
  const leadCanonBrief = params.zipingShenfengSummary
    ? ` 古典脈絡上，「${params.zipingShenfengSummary.patternName}」的核心就在善用自身長處並設好節奏邊界。`
    : params.ziweiDualSummary
    ? ` 紫微對照上，${params.ziweiDualSummary.palaceName}見「${params.ziweiDualSummary.pairKey}」正好呼應了這套做事慣性。`
    : "";
  act2Body = `${act2Body}${leadCanonBrief}`;
  session.registerText(act2Body);

  // Act 3: 3 Distinct Narrative Angles for School Conflict Dialogue (Natural, zero audit-log tone)
  const act3Variant = (seed >> 2) % 3;
  let act3Body: string;
  if (topConflict) {
    const conflictFeelingAct3 = session.claimMotif(
      "conflict-feeling",
      topConflict.realLifeFeeling,
      [
        `一邊想加速、一邊又提醒自己留退路的拉扯感`,
        `同一時間收到兩種節奏訊號的猶豫感`,
      ],
      "act3",
    );
    const secondaryTail = secondaryConflict
      ? ` 另有一組較輕微的課題【${secondaryConflict.title}】，安排大事時順手留意即可。`
      : "";
    if (act3Variant === 0) {
      act3Body = `${tensionBridge} 今年最核心的拉扯落在【${topConflict.title}】：${topConflict.schoolAName}看見順風推力，${topConflict.schoolBName}亮出節奏提醒。${topConflict.whyTheyDisagree} 放在生活裡就像${conflictFeelingAct3}。平衡方法很簡單——${topConflict.arbitrationRule}${secondaryTail}`;
    } else if (act3Variant === 1) {
      act3Body = `${tensionBridge} 體現在日常感受上，${conflictFeelingAct3}。這股張力來自【${topConflict.title}】（${topConflict.schoolAName}與${topConflict.schoolBName}看法不同步）。抓準一個原則：${stripTrailingStop(topConflict.arbitrationRule)}，就能把消耗轉成互補。${secondaryTail}`;
    } else {
      act3Body = `${tensionBridge} 當${topConflict.schoolAName}想推你向前、${topConflict.schoolBName}提醒看清腳下，就構成了【${topConflict.title}】。難怪偶爾會覺得${conflictFeelingAct3}；拿捏方式很直接：${topConflict.arbitrationRule}${secondaryTail}`;
    }
  } else {
    const harmonyVariants = [
      `${tensionBridge} 東西方各套系統今年在你身上相當同頻，少了那種「想衝卻被拉住」的劇烈拉扯；唯一要留意的是順風時容易出現「${riskPhrase}」，只要維持單點聚焦，勝率會非常漂亮。`,
      `${tensionBridge} 難得的是，今年外在環境與內心節奏步調一致，不太需要花力氣在內耗與自我懷疑上。只要提防「${riskPhrase}」，把專注力留在最核心的一兩件事上就能穩穩收割。`,
      `${tensionBridge} 盤面各條脈絡彼此呼應、方向清晰，讓你今年特別容易進入流暢狀態。偶爾提醒自己避開「${riskPhrase}」，就能把這份少見的同頻紅利發揮到最大。`,
    ];
    act3Body = pickBySeed(harmonyVariants, seed, 4);
  }
  session.registerText(act3Body);

  // Act 4: 4 Distinct Narrative Architectures for Turning Playbook
  const act4Strategy = session.claimMotif(
    "multi-year-strategy",
    params.temporalNarrative.multiYearStrategy,
    [
      "長線繼續把力氣留給最能複利的主業與身體。",
      "把這一年收下的信用與現金存穩，未來三年會輕鬆很多。",
    ],
    "act4",
  );
  const act4Arch = (seed >> 3) % 4;
  let act4Body: string;

  if (act4Arch === 0) {
    act4Body = `回到 ${params.targetYear} 年的具體節奏，記住喜用【${params.primaryXi}】「${timingPhrase}」的步調：把關鍵提案、談薪或轉型集中放在【${params.peakMonthsText}】推進；進入【${params.cautionMonthsText}】則提前放慢、顧好合約與現金流。${
      topConflict ? `日常雙軌做法：${topConflict.dualTrackAction}` : ""
    } 拉長到三年來看，${act4Strategy}`;
  } else if (act4Arch === 1) {
    act4Body = `今年最省力的推進法是「先穩風險、再押旺窗」：${
      topConflict
        ? topConflict.dualTrackAction
        : `提防「${riskPhrase}」，重要決定留出 48 小時冷靜期。`
    } 接著順著【${params.primaryXi}】「${timingPhrase}」的韻律，在【${params.peakMonthsText}】交出代表作、在【${params.cautionMonthsText}】穩守基本盤。${act4Strategy}`;
  } else if (act4Arch === 2) {
    act4Body = `把 ${params.targetYear} 年拆成三段最從容：先依【${params.hdAuthorityShort}】篩掉讓人${hdNotSelfText}的消耗承諾，穩住【${
      topConflict ? topConflict.shortTermOwner : `喜用${params.primaryXi}生活節律`
    }】；接著瞄準【${params.peakMonthsText}】放大主戰場成果，避開在【${params.cautionMonthsText}】硬碰硬。${act4Strategy}`;
  } else {
    act4Body = `替 ${params.targetYear} 年畫一張清爽的時間地圖：【${params.peakMonthsText}】風勢最順，呼應喜用【${params.primaryXi}】「${timingPhrase}」大步向前；【${params.cautionMonthsText}】則是天然的整理與保養月，少做衝動承諾、多照顧睡眠與帳目。${
      topConflict ? `猶豫時記得：${topConflict.dualTrackAction}` : ""
    } ${act4Strategy}`;
  }
  session.registerText(act4Body);

  // Everyday Plain-Language Personal Letter (uses session.claimMotif so Act 3/4 don't repeat verbatim)
  const headlineTpl = pickBySeed(voice.everydayHeadlines, seed, 2);
  const headline = headlineTpl
    .replace(/\{name\}/g, params.userName)
    .replace(/\{year\}/g, String(params.targetYear));

  const plainMood = pickBySeed(voice.everydayPhaseLeads[params.phaseTag], seed, 1);
  const vignette = pickBySeed(voice.everydayVignettes, seed, 3);
  const letterStyle = (seed >> 4) % 3;
  const letterConflictEcho = topConflict
    ? session.claimMotif(
        "conflict-feeling",
        topConflict.realLifeFeeling,
        [
          "那種心裡一邊想早點搞定、一邊又怕步子邁太快的感覺",
          "想順著直覺走，卻又偶爾擔心現實條件跟不上的拉扯",
          "兩個聲音同時在心裡提醒你「要衝」跟「先緩一下」的狀態",
        ],
        "letter",
      )
    : "";

  let letterParagraphs: string[];
  if (letterStyle === 0) {
    letterParagraphs = [
      `${params.userName}，先暫時把所有命理專有名詞放在一旁。只用日常生活的角度來看你的 ${params.targetYear} 年，${plainMood}。${letterOpener}`,
      `${vignette} 當你順著自己舒服的步調走時，很容易體會到${hdSignText}；一旦被外界催促或答應了勉強自己的安排，身體很快就會用${hdNotSelfText}提醒你該停下來喘口氣。`,
      topConflict
        ? `今年如果偶爾冒出${letterConflictEcho}，不必急著逼自己二選一——順勢窗口多安排關鍵決定，偏慢月份就大方放慢步調、守住存款與界線。送你今年的一句備忘：「${closingMotto}」`
        : `好消息是，今年你的外在步調與內心想法相當一致，少了許多無謂的自我拉扯。趁順手月份推進重要規劃，偏慢時段留給身心與帳本，年底會非常踏實。送你今年的一句備忘：「${closingMotto}」`,
    ];
  } else if (letterStyle === 1) {
    letterParagraphs = [
      `${letterOpener} 換成最白話的一句話來說，${params.targetYear} 年對 ${params.userName} 而言，${plainMood}。`,
      `${vignette} ${
        topConflict
          ? `這也能解釋為什麼你近期偶爾會感受到${letterConflictEcho}。只要記得在出現${hdNotSelfText}時先暫停半拍、回到${hdSignText}的節奏裡，很多難題自然會鬆開。`
          : `今年你特別容易抓到屬於自己的順手節奏：只要尊重內在感受、避開讓你出現${hdNotSelfText}的無效消耗，就能一路維持${hdSignText}的踏實感。`
      }`,
      `時間配速上，把火力留給回應最快的推進月，遇到吃緊時段則刻意替行程留白、守住荷包。把這句話收進口袋陪你走過 ${params.targetYear}：「${closingMotto}」`,
    ];
  } else {
    letterParagraphs = [
      `${vignette} 帶著這份對自己的理解走進 ${params.targetYear} 年，${params.userName}，今年最貼近你的節奏寫照是：${plainMood}。`,
      `${letterOpener} 當你把自己放在對的位置上時，那份${hdSignText}會讓效率與魅力自然放大；反過來，如果最近常出現${hdNotSelfText}，往往就是身體在替你按煞車。${
        topConflict ? `尤其是感覺到${letterConflictEcho}的時候。` : ""
      }`,
      `今年不用每個月都全速奔跑：順風月份集中推進代表作，平緩月份安心休息、整理財務與沉澱思緒。願這句話陪你穩穩走完今年：「${closingMotto}」`,
    ];
  }

  const quickScanCards: QuickScanCard[] = [
    {
      label: "本命底色",
      headline: `${params.dayMasterLabel}・${params.patternName}`,
      takeaway: `你的拿手強項在於「${growthPhrase}」，搭上【${params.hdType}】的節律最省力。`,
    },
    {
      label: `${params.targetYear} 節奏`,
      headline:
        session.temperature === "tailwind"
          ? `${params.annualGZ}・順風推進窗`
          : session.temperature === "headwind"
          ? `${params.annualGZ}・守穩蓄能窗`
          : `${params.annualGZ}・穩中微調窗`,
      takeaway: `重點放在【${params.peakMonthsText}】，遇【${params.cautionMonthsText}】先留緩衝。`,
    },
    {
      label: "48 小時小步",
      headline: `依「${params.hdAuthorityShort}」過篩`,
      takeaway: topConflict
        ? `先做一件顧好「${topConflict.shortTermOwner}」的具體小事，別同時背兩套焦慮。`
        : `挑一件最貼近喜用【${params.primaryXi}】的小目標先落地，用回饋校準下一步。`,
    },
  ];

  return {
    voiceElement: voice.element,
    voiceTitle: voice.voiceTitle,
    voiceTagline: voice.voiceTagline,
    architectureVariant: archLabel,
    temperature: session.temperature,
    quickScanCards,
    classicalNotes,
    everydayStory: {
      headline,
      paragraphs: letterParagraphs.map((p) => sanitizeJoinPunctuation(p)),
    },
    acts: [
      {
        actNumber: "第一幕",
        actTitle: "現況破題・生命處境寫照",
        subtitle: `${params.phaseTag} × ${params.temporalNarrative.arcTag}`,
        body: sanitizeJoinPunctuation(act1Body),
      },
      {
        actNumber: "第二幕",
        actTitle: "結構溯源・十脈底層邏輯",
        subtitle: `${archLabel} · ${params.dayMasterLabel}`,
        body: sanitizeJoinPunctuation(act2Body),
      },
      {
        actNumber: "第三幕",
        actTitle: "視角對話・內外張力平衡",
        subtitle: topConflict
          ? `${topConflict.category}・張力 ${topConflict.severity}/100`
          : "東西十脈高度同頻",
        body: sanitizeJoinPunctuation(act3Body),
      },
      {
        actNumber: "第四幕",
        actTitle: "破局劇本・年度轉折節奏",
        subtitle: `喜用${params.primaryXi} × ${params.targetYear} ${params.annualGZ}`,
        body: sanitizeJoinPunctuation(act4Body),
      },
    ],
    closingMotto,
  };
}
