/**
 * GENSHU CHRONICLES (/living-app) — P5-Inspired RPG Gameplay & Authentic JRPG Script Engine
 *
 * Pure deterministic TypeScript (DOM-free):
 * - Derives Protagonist Class & sharp 1-line talent/blindspot from real natal data.
 * - Generates 4-Act Omniscient Prologue scripts with zero AI-speak (direct, punchy JRPG character voices).
 * - Computes P5-style 5 Social Stats (洞察 / 破局 / 共鳴 / 膽識 / 定力) and 3 Spirit Confidant Ranks (1-10)
 *   with real unlockable Living-Chart passive perks.
 */

import type { UnifiedAnalysisResponse } from "@/lib/types";
import type { BayesianLivingChartResult } from "@/lib/engines/living-chart/computationalMetaphysicsEngine";
import type {
  PsychSuiteAnswers,
  PsychSuiteEvaluation,
} from "@/lib/engines/living-chart/psychometricLabSuiteEngine";
import {
  buildProtagonistStoryContext,
  getPalaceRoomProgress,
  PALACE_STORY_ROOMS,
  STORY_SPIRITS,
  type ProtagonistStoryContext,
  type StorySpiritId,
} from "@/lib/engines/living-chart/livingPalaceStoryEngine";

export interface ProtagonistClassProfile {
  classTitle: string;
  subtitle: string;
  talentName: string;
  talentLine: string;
  lifePalaceStar: string;
}

const ELEMENT_CLASS_PREFIX: Record<string, string> = {
  木: "青林",
  火: "烈陽",
  土: "山岳",
  金: "玄刃",
  水: "江海",
};

const HD_CLASS_SUFFIX: Record<string, string> = {
  顯示者: "破門者",
  生產者: "築局者",
  顯示生產者: "雙軌疾行者",
  投射者: "觀局者",
  反映者: "映月行者",
};

const HD_TALENT_COPY: Record<string, { name: string; line: string }> = {
  顯示者: {
    name: "先手破冰",
    line: "別人還在開會討論，你已經把第一塊磚砌好了。記得先打聲招呼，省得隊友跟不上。",
  },
  生產者: {
    name: "續航引擎",
    line: "遇到對味的事能連跑十小時不喊累；不對味的事別硬撐，趁早換道。",
  },
  顯示生產者: {
    name: "跳步捷徑",
    line: "你天生會把五步縮成兩步走，快是你的底牌，收尾前瞄一眼細節就無敵。",
  },
  投射者: {
    name: "照見盲區",
    line: "全場最先看穿真正卡點的就是你。省著點力氣，等對的人開口問再出手。",
  },
  反映者: {
    name: "風向明鏡",
    line: "環境對不對、身邊這群人靠不靠譜，你坐下來五分鐘就感覺得到。",
  },
};

export function deriveProtagonistClass(
  analysis: UnifiedAnalysisResponse,
  ctx: ProtagonistStoryContext,
): ProtagonistClassProfile {
  const prefix = ELEMENT_CLASS_PREFIX[ctx.dayMasterElement] ?? "星門";
  const suffix = HD_CLASS_SUFFIX[ctx.humanDesignType] ?? "行者";
  const lifePalace = analysis.ziwei.palaces.find((p) => p.name.includes("命宮"));
  const lifePalaceStar = lifePalace?.majorStars[0]?.name ?? "空房借光";
  const talent = HD_TALENT_COPY[ctx.humanDesignType] ?? HD_TALENT_COPY["生產者"];

  return {
    classTitle: `${prefix}${suffix}`,
    subtitle: `${ctx.dayMasterGan}${ctx.dayMasterElement} · ${ctx.sunSign} · ${ctx.humanDesignType} · ${lifePalaceStar}`,
    talentName: talent.name,
    talentLine: talent.line,
    lifePalaceStar,
  };
}

export interface PrologueReplyOption {
  id: "a" | "b" | "c";
  label: string;
  moodPop: string;
  spiritRetort: string;
  statBoost: "洞察" | "膽識" | "共鳴";
}

export interface PrologueScript {
  spiritId: StorySpiritId;
  spiritName: string;
  spiritArt: string;
  act2MoodPop: string;
  act2Line: string;
  act2Replies: PrologueReplyOption[];
  act3Intro: string;
  act4SealLine: string;
}

/**
 * Generates authentic, sharp, zero-AI-speak JRPG dialogue tailored to the player's real natal chart.
 */
export function buildPrologueScript(
  analysis: UnifiedAnalysisResponse,
  psychEval?: PsychSuiteEvaluation,
): PrologueScript {
  const ctx = buildProtagonistStoryContext(analysis, psychEval);
  const cls = deriveProtagonistClass(analysis, ctx);
  const spirit = STORY_SPIRITS[ctx.companionSpiritId];
  const dm = `${ctx.dayMasterGan}${ctx.dayMasterElement}`;

  if (ctx.companionSpiritId === "xuanhu") {
    return {
      spiritId: "xuanhu",
      spiritName: spirit.name,
      spiritArt: spirit.artworkSrc,
      act2MoodPop: "！看穿你了",
      act2Line: `……喂，別站門口發呆啊。${dm}的氣息藏這麼拙劣，你以為躲在門後我就聞不出來？外面裝得像${ctx.sunSign}一樣好說話，心裡早就把退路算了三遍吧。既然是${ctx.humanDesignType}，我也懶得客套——先接我一招。`,
      act2Replies: [
        {
          id: "a",
          label: "「少裝神弄鬼，你誰啊？」",
          moodPop: "呵，脾氣不小",
          spiritRetort: "玄小狐。以後這三十天的星河歸我帶路——別跟丟了。",
          statBoost: "膽識",
        },
        {
          id: "b",
          label: "「被你看穿了……算你厲害。」",
          moodPop: "▲▲ 夠坦白",
          spiritRetort: "懂事。跟聰明人打交道就是省事，省得我多費唇舌。",
          statBoost: "洞察",
        },
        {
          id: "c",
          label: "「廢話少說，直接開局。」",
          moodPop: "！正合我意",
          spiritRetort: `我就喜歡${dm}這股俐落勁。走吧，第一扇門在前面。`,
          statBoost: "共鳴",
        },
      ],
      act3Intro: `這間是你的命宮，${cls.lifePalaceStar}正盯著咱們呢。開局前先答我兩句真話，讓我摸清你出手的脾氣。`,
      act4SealLine: `契約成立。「${cls.classTitle}」——挺配你的嘛。門外的星河已經亮了，走吧。`,
    };
  }

  if (ctx.companionSpiritId === "yaoni") {
    return {
      spiritId: "yaoni",
      spiritName: spirit.name,
      spiritArt: spirit.artworkSrc,
      act2MoodPop: "…等你很久了",
      act2Line: `站住。${dm}的腳步聲一聽就認得出來。太陽落在${ctx.sunSign}，嘴上說沒事，扛不住的時候卻老往肚子裡吞。身為${ctx.humanDesignType}，別再替不相干的人硬撐了——進門前，先讓我看看你的底氣。`,
      act2Replies: [
        {
          id: "a",
          label: "「你倒是一眼就說中痛處。」",
          moodPop: "▲▲ 沒白守門",
          spiritRetort: "我叫曜猊。以後風向不對，門我替你擋著。",
          statBoost: "共鳴",
        },
        {
          id: "b",
          label: "「放心，我扛得住。」",
          moodPop: "哼，硬脾氣",
          spiritRetort: `典型的${dm}嘴硬。行，有骨氣是好事，但記得留兩分力給自己。`,
          statBoost: "膽識",
        },
        {
          id: "c",
          label: "「門後有什麼？帶路吧。」",
          moodPop: "！乾脆",
          spiritRetort: "十二間房，還有未來三十天的風雨。跟緊了。",
          statBoost: "洞察",
        },
      ],
      act3Intro: `命宮裡坐著${cls.lifePalaceStar}。別想太多，照直覺答兩句，我好替你排陣。`,
      act4SealLine: `印記已落。「${cls.classTitle}」——從今天起，這盤活棋我陪你走到底。`,
    };
  }

  return {
    spiritId: "shuhe",
    spiritName: spirit.name,
    spiritArt: spirit.artworkSrc,
    act2MoodPop: "哦？準時赴約",
    act2Line: `……果然是你。${dm}的鋒芒收得再好，一踏進星門還是藏不住。${ctx.sunSign}配上${ctx.humanDesignType}，這副牌打得好能翻盤，打急了也容易自亂陣腳。棋盤擺好了，你打算怎麼開這第一手？`,
    act2Replies: [
      {
        id: "a",
        label: "「先看清你的底牌再說。」",
        moodPop: "▲▲ 棋手本色",
        spiritRetort: "樞鶴。喜歡先算後動的人，我一向高看一眼。",
        statBoost: "洞察",
      },
      {
        id: "b",
        label: "「不管什麼局，先落子就對了。」",
        moodPop: "！夠果斷",
        spiritRetort: `不愧是${dm}。有魄力，不過別忘了我會盯緊你的翻轉警戒線。`,
        statBoost: "膽識",
      },
      {
        id: "c",
        label: "「你對我這麼熟，那誰先手？」",
        moodPop: "呵，有意思",
        spiritRetort: `看在命宮坐${cls.lifePalaceStar}的份上，這步讓你先手。`,
        statBoost: "共鳴",
      },
    ],
    act3Intro: `命宮大門開了，${cls.lifePalaceStar}在席上等著。先答兩題，我就能算出你真正的破局點。`,
    act4SealLine: `落子無悔。「${cls.classTitle}」，你的角色卷軸已經寫好——出發吧。`,
  };
}

export interface SocialStatItem {
  id: "insight" | "breakthrough" | "resonance" | "courage" | "composure";
  label: string;
  score: number; // 0-100
  rank: number; // 1-5
  rankTitle: string;
}

function scoreToRank(score: number): number {
  if (score >= 86) return 5;
  if (score >= 74) return 4;
  if (score >= 62) return 3;
  if (score >= 48) return 2;
  return 1;
}

export function computeSocialStats(params: {
  living: BayesianLivingChartResult;
  checkinCount: number;
  psychAnsweredCount: number;
  prologueBonusStat?: "洞察" | "膽識" | "共鳴" | null;
}): SocialStatItem[] {
  const v = params.living.posteriorVector;
  const clamp = (n: number) => Math.max(25, Math.min(99, Math.round(n)));
  const checkinBoost = Math.min(12, params.checkinCount * 2);
  const psychBoost = Math.min(14, Math.floor(params.psychAnsweredCount / 3));

  const insight = clamp(v.O * 0.55 + v.C * 0.45 + psychBoost + (params.prologueBonusStat === "洞察" ? 3 : 0));
  const breakthrough = clamp(v.R * 0.6 + v.O * 0.4 + Math.floor(checkinBoost * 0.7));
  const resonance = clamp(v.A * 0.55 + v.E * 0.45 + Math.floor(psychBoost * 0.8) + (params.prologueBonusStat === "共鳴" ? 3 : 0));
  const courage = clamp(v.R * 0.5 + v.E * 0.5 + (params.prologueBonusStat === "膽識" ? 3 : 0));
  const composure = clamp(v.S * 0.65 + v.C * 0.35 + checkinBoost);

  const items: Array<{ id: SocialStatItem["id"]; label: string; score: number; titles: string[] }> = [
    { id: "insight", label: "洞察", score: insight, titles: ["初窺", "敏銳", "明眼", "照見盲區", "洞燭機先"] },
    { id: "breakthrough", label: "破局", score: breakthrough, titles: ["試探", "起勢", "順風加速", "破壁而出", "無雙開局"] },
    { id: "resonance", label: "共鳴", score: resonance, titles: ["生疏", "投緣", "讀心直覺", "默契相通", "萬象共振"] },
    { id: "courage", label: "膽識", score: courage, titles: ["謹慎", "敢言", "關鍵落子", "臨危不亂", "無畏先鋒"] },
    { id: "composure", label: "定力", score: composure, titles: ["浮動", "穩步", "過勞回血", "不動如山", "心如止水"] },
  ];

  return items.map((it) => {
    const rank = scoreToRank(it.score);
    return {
      id: it.id,
      label: it.label,
      score: it.score,
      rank,
      rankTitle: it.titles[rank - 1] ?? it.titles[0],
    };
  });
}

export interface ConfidantStatus {
  spiritId: StorySpiritId;
  name: string;
  arcanaLabel: string;
  artworkSrc: string;
  answeredInRooms: number;
  totalInRooms: number;
  rank: number; // 1-10
  perkName: string;
  perkUnlocked: boolean;
  perkDescription: string;
}

export function computeConfidantRoster(
  answers: PsychSuiteAnswers,
  checkinCount: number,
): ConfidantStatus[] {
  const configs: Array<{
    spiritId: StorySpiritId;
    arcanaLabel: string;
    perkName: string;
    perkDescription: string;
  }> = [
    {
      spiritId: "xuanhu",
      arcanaLabel: "星河引路",
      perkName: "30 日順風高峰預警",
      perkDescription: "在星河曲線上直接亮出未來 30 天最強順風高峰日。",
    },
    {
      spiritId: "shuhe",
      arcanaLabel: "棋局落子",
      perkName: "沙盤翻轉警戒線",
      perkDescription: "在戰術沙盤顯示各路線的隱藏翻轉風險與反噬警訊。",
    },
    {
      spiritId: "yaoni",
      arcanaLabel: "守門護盾",
      perkName: "低潮回血守護",
      perkDescription: "星潮偏低時自動開啟曜猊專屬休養指令，防止過勞硬衝。",
    },
  ];

  return configs.map((cfg) => {
    const rooms = PALACE_STORY_ROOMS.filter((r) => r.spiritId === cfg.spiritId);
    let answeredInRooms = 0;
    let totalInRooms = 0;
    for (const rm of rooms) {
      const p = getPalaceRoomProgress(rm, answers);
      answeredInRooms += p.answeredCount;
      totalInRooms += p.totalCount;
    }
    const basePoints = answeredInRooms + Math.floor(checkinCount / 2);
    const rank = Math.max(1, Math.min(10, 1 + Math.floor(basePoints / 2)));
    const spirit = STORY_SPIRITS[cfg.spiritId];

    return {
      spiritId: cfg.spiritId,
      name: spirit.name,
      arcanaLabel: cfg.arcanaLabel,
      artworkSrc: spirit.artworkSrc,
      answeredInRooms,
      totalInRooms,
      rank,
      perkName: cfg.perkName,
      perkUnlocked: rank >= 2,
      perkDescription: cfg.perkDescription,
    };
  });
}

export function composeNegotiationReaction(params: {
  spiritId: StorySpiritId;
  roomPlainTitle: string;
  majorStar?: string;
}): { moodPop: string; line: string; statGainLabel: string } {
  const { spiritId, roomPlainTitle, majorStar } = params;
  const starRef = majorStar ? `${majorStar}坐鎮的` : "";
  if (spiritId === "xuanhu") {
    return {
      moodPop: "▲▲ 共鳴！",
      line: `「哦～原來你在${starRef}${roomPlainTitle}房是這種反應？行，這筆帳我記下來了，星河馬上替你調準。」`,
      statGainLabel: "洞察 ▲▲ +2",
    };
  }
  if (spiritId === "shuhe") {
    return {
      moodPop: "！抓到關鍵",
      line: `「沒猶豫太久嘛。${starRef}${roomPlainTitle}這手落得乾脆——下回開沙盤，我會把這步算進去。」`,
      statGainLabel: "破局 ▲▲ +2",
    };
  }
  return {
    moodPop: "…收到訊號",
    line: `「懂了。你在${roomPlainTitle}房的底線我記牢了，以後風大時我會先替你擋著。」`,
    statGainLabel: "定力 ▲▲ +2",
  };
}
