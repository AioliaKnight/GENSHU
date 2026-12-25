/**
 * GENSHU CHRONICLES (/living-app) — Complete 12-Chapter Story Campaign,
 * Equippable Star-Seal Relics, Player LV/EXP Progression & Multi-Ending Chronicle Engine.
 *
 * Pure deterministic TypeScript (DOM-free).
 */

import type { UnifiedAnalysisResponse } from "@/lib/types";
import { STORY_SPIRITS, type StorySpiritId } from "@/lib/engines/living-chart/livingPalaceStoryEngine";
import type { ResolvedChapterEncounter } from "./fiveElementBattleEngine";
import type { ProtagonistClassProfile, SocialStatItem } from "./rpgGameplayEngine";

export interface StoryDialogueBeat {
  speaker: "spirit" | "boss" | "narrator";
  speakerName: string;
  portraitSrc?: string;
  line: string;
}

export interface StoryBranchChoice {
  id: "bold" | "wise";
  label: string;
  tag: string;
  buffId: "start_bond" | "start_one_more" | "start_guard" | "start_sp";
  buffSummary: string;
  spiritReaction: string;
}

export interface ChapterStoryEpisode {
  roomId: string;
  chapterTitle: string;
  arcActLabel: string;
  openingBeats: StoryDialogueBeat[];
  branchChoices: readonly [StoryBranchChoice, StoryBranchChoice];
  epilogueCombat: StoryDialogueBeat[];
  epilogueNegotiation: StoryDialogueBeat[];
}

export interface SealRelicEffect {
  roomId: string;
  sealName: string;
  shortBonus: string;
  hpBonus?: number;
  spBonus?: number;
  atkBonus?: number;
  qteGoldBonus?: number;
  startBondBonus?: number;
  negotiationDiscount?: number;
  turnRegenHp?: number;
  kaiNoDefensePenalty?: boolean;
}

export const SEAL_RELICS: Record<string, SealRelicEffect> = {
  self: { roomId: "self", sealName: "命宮破殼印", shortBonus: "天時 QTE 金區 +3.5%", qteGoldBonus: 3.5 },
  wealth: { roomId: "wealth", sealName: "財帛定衡印", shortBonus: "心力上限 +18 SP", spBonus: 18 },
  siblings: { roomId: "siblings", sealName: "兄弟同頻印", shortBonus: "開局靈獸羈絆 +20%", startBondBonus: 20 },
  property: { roomId: "property", sealName: "田宅歸心印", shortBonus: "血量上限 +26 HP", hpBonus: 26 },
  children: { roomId: "children", sealName: "子女熾光印", shortBonus: "基礎攻擊 +5", atkBonus: 5 },
  health: { roomId: "health", sealName: "疾厄止息印", shortBonus: "每回合自回 +8 HP", turnRegenHp: 8 },
  spouse: { roomId: "spouse", sealName: "夫妻對等印", shortBonus: "心防交涉門檻 -12", negotiationDiscount: 12 },
  friends: { roomId: "friends", sealName: "盟友破霧印", shortBonus: "開局羈絆 +15% · 攻 +3", startBondBonus: 15, atkBonus: 3 },
  travel: { roomId: "travel", sealName: "遷移破界印", shortBonus: "基礎攻擊 +4 · 金區 +2%", atkBonus: 4, qteGoldBonus: 2 },
  career: { roomId: "career", sealName: "官祿星印", shortBonus: "開門破陣不再增傷", kaiNoDefensePenalty: true },
  fortune: { roomId: "fortune", sealName: "福德無界印", shortBonus: "心力上限 +15 · 回血 +5", spBonus: 15, turnRegenHp: 5 },
  parents: { roomId: "parents", sealName: "終幕和解印", shortBonus: "全能力 +20 HP / +4 攻", hpBonus: 20, atkBonus: 4 },
};

export interface ChronicleEntry {
  roomId: string;
  chapterNo: number;
  sealName: string;
  choiceTag: string;
  victoryRoute: "combat" | "negotiation";
  clearedAt: string;
}

export interface PlayerProgression {
  level: number;
  totalExp: number;
  expInLevel: number;
  expToNext: number;
  hpBonus: number;
  spBonus: number;
  atkBonus: number;
}

export function computePlayerProgression(params: {
  clearedCount: number;
  answeredPsychCount: number;
  checkinCount: number;
  negotiationClears: number;
}): PlayerProgression {
  const totalExp =
    params.clearedCount * 120 +
    params.negotiationClears * 35 +
    params.answeredPsychCount * 18 +
    params.checkinCount * 25;

  const level = Math.min(30, 1 + Math.floor(totalExp / 100));
  const expInLevel = totalExp % 100;
  return {
    level,
    totalExp,
    expInLevel,
    expToNext: 100,
    hpBonus: (level - 1) * 5,
    spBonus: (level - 1) * 3,
    atkBonus: Math.floor((level - 1) * 1.4),
  };
}

const CHAPTER_THEMES: Record<
  string,
  {
    arc: string;
    title: string;
    sceneLine: string;
    spiritHint: string;
    boldChoice: string;
    wiseChoice: string;
    epilogueWin: string;
    epilogueTalk: string;
  }
> = {
  self: {
    arc: "第一幕・自我啟程",
    title: "破殼星門：摘下面具的第一步",
    sceneLine: "白羊星幕在頭頂燃起赤色光環，鏡面長廊映出無數張你為了迎合外界而戴上的面具。",
    spiritHint: "這扇門守的是你的起手節奏——別被鏡子裡那個裝乖的自己騙了。",
    boldChoice: "「一刀劈開鏡面，直接叫出本尊！」",
    wiseChoice: "「先記下每張面具的破綻，再穩步入殿。」",
    epilogueWin: "鏡廊碎裂成漫天金塵，屬於你的第一枚星印落入掌心——你不再照著別人的期待開局。",
    epilogueTalk: "鏡中假面自行剝落，化作一道清亮星光匯入命宮。你把面具收成工具，而不是牢籠。",
  },
  wealth: {
    arc: "第一幕・自我啟程",
    title: "金庫迷宮：價值與焦慮的秤衡",
    sceneLine: "金牛星幕化作一座無盡堆疊的青銅天平殿，每走一步，腳下都響起籌碼滑落的回音。",
    spiritHint: "這裡算的不是帳面數字，是你內心對安全感的底線。別被焦慮逼著亂加碼。",
    boldChoice: "「直接掀開底牌，定下我的價值規矩！」",
    wiseChoice: "「先穩住呼吸看清籌碼流向，再決定出手。」",
    epilogueWin: "焦慮守財影在金光中散去，天平歸於平穩——你終於學會把資源當籌碼，而不是枷鎖。",
    epilogueTalk: "守財影放下緊攥的鎖鏈，點頭退入財帛星印。安全感回到你自己手裡。",
  },
  siblings: {
    arc: "第一幕・自我啟程",
    title: "雙橋迴廊：過濾雜訊與同行者",
    sceneLine: "雙子星幕在殿中折出兩道交錯的星橋，四面八方傳來親友、同儕與外界嘈雜的指點聲。",
    spiritHint: "聲音太多時，最容易聽不見自己的念頭。挑準同頻的訊號，其餘直接靜音。",
    boldChoice: "「切斷所有雜音，按我自己的判斷先衝過橋！」",
    wiseChoice: "「先把有用的線索收進囊中，再反過來佈局。」",
    epilogueWin: "失焦鏡像應聲碎裂，星橋合而為一。你知道誰值得並肩，誰的意見只需聽過即忘。",
    epilogueTalk: "喧囂漸息，鏡像化作清澈回聲歸入兄弟星印。界線清楚了，關係反而更自在。",
  },
  property: {
    arc: "第二幕・人我試煉",
    title: "歸巢石城：拆掉孤島的高牆",
    sceneLine: "巨蟹星幕降下潮汐霧氣，一座厚重石城把所有外界光線隔絕在外，安靜得讓人窒息。",
    spiritHint: "築牆能擋風雨，但牆太厚也會把你困在裡面。該替自己開一扇透氣的窗了。",
    boldChoice: "「撞開城門，讓外面的風直接吹進來！」",
    wiseChoice: "「先穩住城內補給，再親手重建合理的界線。」",
    epilogueWin: "沉重石門向兩側敞開，田宅星印散出溫潤光暈——家不再是躲藏的堡壘，而是回血的基地。",
    epilogueTalk: "孤島守衛收起長盾，化為柔和星潮融入田宅印。你懂得保護自己，也敢迎接真心。",
  },
  children: {
    arc: "第二幕・人我試煉",
    title: "烈焰舞台：不為掌聲而燒的創造力",
    sceneLine: "獅子星幕亮起刺眼聚光燈，整座圓形劇場都在催促你交出更驚豔的演出，連喘口氣都像犯罪。",
    spiritHint: "熱情是你的燃料，但別為了台下觀眾把自己燒成灰。奪回舞台的主控權。",
    boldChoice: "「把聚光燈砸了，這場戲照我的節奏演！」",
    wiseChoice: "「收斂多餘火氣，把火力集中到最核心的作品上。」",
    epilogueWin: "過度燃燒者化作一簇穩定金焰，子女熾光印亮起——創造力終於回到純粹與盡興。",
    epilogueTalk: "劇場燈光柔和下來，心魔向你行禮後歸入星印。你開始為自己而創作。",
  },
  health: {
    arc: "第二幕・人我試煉",
    title: "校準之室：終結過勞的完美主義",
    sceneLine: "處女星幕化作精密齒輪鐘樓，牆上密密麻麻刻滿未完成的待辦清單，指針正瘋狂加速。",
    spiritHint: "你的身體早就發出黃燈了。別再拿滿分執念鞭打自己，讓齒輪停下來對時。",
    boldChoice: "「直接卡住失控的齒輪，宣告今天收工！」",
    wiseChoice: "「切進生門調息，先把最重要的三件事排好序。」",
    epilogueWin: "失控鐘擺終於回歸平穩節拍，疾厄止息印點亮——你奪回了身心休養的主導權。",
    epilogueTalk: "過勞校對官放下紅筆，化作一道青玉微光護住你的氣脈。放過自己，反而走得更遠。",
  },
  spouse: {
    arc: "第三幕・深層關係",
    title: "天平迴廊：把委屈換成對等",
    sceneLine: "天秤星幕懸在長廊中央，兩端各放著「關係和諧」與「真實自我」，此刻正嚴重傾斜。",
    spiritHint: "靠單方面退讓換來的平靜，遲早會反噬。這一次，把你的真實底線放上天平。",
    boldChoice: "「直接把底線攤開，不再為了怕衝突而吞忍！」",
    wiseChoice: "「先穩住情緒，用精準對話把雙方的需求對齊。」",
    epilogueWin: "失衡天平影被正面擊碎，天平恢復水平——你終於明白，對等才是親密長久的起點。",
    epilogueTalk: "心魔看著回歸平衡的星秤，釋然化入夫妻對等印。誠實與界線，成了最好的默契。",
  },
  friends: {
    arc: "第三幕・深層關係",
    title: "深淵議會：看穿暗流後的真正盟友",
    sceneLine: "天蠍星幕將長桌籠罩在墨色迷霧裡，席上人影重重，每個人臉上都寫著不明的盤算。",
    spiritHint: "別因為受過傷就懷疑所有人，也別因為心軟就交出底牌。看清界線，你就是執棋者。",
    boldChoice: "「掀開迷霧點名立規，敢留下的才是真盟友！」",
    wiseChoice: "「先觀察誰在出暗招，把籌碼握緊再反制。」",
    epilogueWin: "深淵迷霧被星火驅散，盟友破霧印亮起——你學會用清醒篩選並肩作戰的人。",
    epilogueTalk: "深淵執棋者收起暗棋，向你致意後歸入星印。信任有了護欄，就不再害怕背刺。",
  },
  travel: {
    arc: "第三幕・深層關係",
    title: "星軌長橋：不再逃避收尾的遠行",
    sceneLine: "射手星幕在無垠夜空鋪開通往遠方的星橋，但腳下卻纏著好幾條沒收尾的舊線頭。",
    spiritHint: "遠方很迷人，但帶著未完的功課逃跑，只會在下一站重演。斬斷拖延，堂堂正正啟程。",
    boldChoice: "「把眼前這關一氣呵成打穿，再奔向遠方！」",
    wiseChoice: "「先理清方向與補給，讓每一步遠行都有實質收穫。」",
    epilogueWin: "流亡旅人停下盲目奔逃的腳步，遷移破界印綻放——你的遠行從此是拓荒，而不是逃離。",
    epilogueTalk: "旅人轉身收回舊線頭，化作清晰星軌融入星印。視野打開了，腳步也更踏實。",
  },
  career: {
    arc: "第四幕・終局破局",
    title: "王座階梯：放下全盤掌控的權責",
    sceneLine: "摩羯星幕聳立成萬階黑石王座，每一階都壓著沉重的責任與「絕不能出錯」的鐵律。",
    spiritHint: "你已經夠扛事了，但想一個人背整座山，只會讓自己先垮。學會掌舵，而不是當苦力。",
    boldChoice: "「正面迎戰鐵血王座，奪回屬於我的主導節奏！」",
    wiseChoice: "「先拆解權責結構，把力氣留在最關鍵的勝負手。」",
    epilogueWin: "鐵血王座影轟然崩解，官祿星印熾烈燃起——你用策略而不是過勞，站上了自己的局。",
    epilogueTalk: "王座影單膝跪地收起鎖鏈，化為金印嵌入官祿殿。鬆手授權的那一刻，你才真正掌局。",
  },
  fortune: {
    arc: "第四幕・終局破局",
    title: "無界星穹：走出抽離的旁觀席",
    sceneLine: "水瓶星幕化作一座懸浮於雲端之上的透明觀測台，你習慣站在這裡冷眼看一切，卻也隔絕了溫度。",
    spiritHint: "清醒是天賦，但永遠站在玻璃罩外，就感受不到真正的活著。走進現場吧。",
    boldChoice: "「敲碎透明觀測罩，親身踏進這場風暴！」",
    wiseChoice: "「帶著清醒的雙眼走入人群，既入局又不迷失。」",
    epilogueWin: "冷眼旁觀者化為漫天星屑，福德無界印點亮——你的內心既有高度，也有溫度。",
    epilogueTalk: "旁觀者卸下冰冷護罩，微笑化入福德星印。你終於允許自己真實地喜怒與投入。",
  },
  parents: {
    arc: "第四幕・終局破局",
    title: "潮汐終幕：與舊劇本和解的最終星門",
    sceneLine: "雙魚星幕掀起巨大的記憶星海，上一代的期待、家族的慣性與你一路走來的十二殿投影全數浮現。",
    spiritHint: "這是最後一扇門。打完這一戰，你不再是先天命盤的演員，而是親手寫下活盤的作者。",
    boldChoice: "「宣告舊劇本到此結束，由我親筆改寫終章！」",
    wiseChoice: "「承接前人的養分，溫柔而堅定地走出自己的新路。」",
    epilogueWin: "潮汐回聲歸於平靜星海，終幕和解印點亮——十二星門全數貫通，你的《玄樞物語》正式寫成！",
    epilogueTalk: "舊日潮汐化作托起星舟的順流，溫柔匯入終幕和解印。你與過往和解，也徹底自由。",
  },
};

export function buildChapterStoryEpisode(
  encounter: ResolvedChapterEncounter,
  analysis: UnifiedAnalysisResponse,
): ChapterStoryEpisode {
  const spirit = STORY_SPIRITS[encounter.leadSpiritId];
  const theme = CHAPTER_THEMES[encounter.roomId] ?? CHAPTER_THEMES.self;
  const dm = `${analysis.bazi.dayMaster?.gan ?? "丙"}${analysis.bazi.dayMaster?.element ?? "火"}`;

  return {
    roomId: encounter.roomId,
    chapterTitle: theme.title,
    arcActLabel: theme.arc,
    openingBeats: [
      {
        speaker: "narrator",
        speakerName: `第 ${encounter.chapterNo} 章・${encounter.palaceLabel} × ${encounter.zodiacSign}`,
        line: theme.sceneLine,
      },
      {
        speaker: "spirit",
        speakerName: spirit.name,
        portraitSrc: spirit.artworkSrc,
        line: `${theme.spiritHint} 你這宮坐的是「${encounter.majorStar}」（${encounter.sihuaLaw}），身為${dm}日主，等會兒抓準「${encounter.weaknessElement}剋${encounter.element}」就對了。`,
      },
      {
        speaker: "boss",
        speakerName: encounter.bossName,
        portraitSrc: encounter.bossArtSrc,
        line: encounter.openingTaunt,
      },
    ],
    branchChoices: [
      {
        id: "bold",
        label: theme.boldChoice,
        tag: "銳意破門",
        buffId: "start_one_more",
        buffSummary: "開戰即獲「乘勢連擊 1 MORE」＋ 靈獸羈絆 +15%",
        spiritReaction: `${spirit.name}：「夠乾脆！這股先手氣勢我喜歡，直接破門開打！」`,
      },
      {
        id: "wise",
        label: theme.wiseChoice,
        tag: "觀局定策",
        buffId: "start_guard",
        buffSummary: "開戰自帶「曜猊免傷護盾」＋ 心力 +15 SP",
        spiritReaction: `${spirit.name}：「先立於不敗再反擊，這才是高手的打法——進殿吧。」`,
      },
    ],
    epilogueCombat: [
      {
        speaker: "narrator",
        speakerName: `${encounter.sealName}・點亮`,
        line: theme.epilogueWin,
      },
      {
        speaker: "spirit",
        speakerName: spirit.name,
        portraitSrc: spirit.artworkSrc,
        line: `漂亮收官！「${encounter.sealName}」已經收進你的星印庫，記得去配裝槽換上它的被動效果。`,
      },
    ],
    epilogueNegotiation: [
      {
        speaker: "narrator",
        speakerName: `${encounter.sealName}・心防歸順`,
        line: theme.epilogueTalk,
      },
      {
        speaker: "spirit",
        speakerName: spirit.name,
        portraitSrc: spirit.artworkSrc,
        line: `沒靠硬碰硬就把執念說服歸順——這種破局法，連我都得給你記上一筆雙倍星印經驗！`,
      },
    ],
  };
}

export function resolveGrandFinale(params: {
  chronicle: ChronicleEntry[];
  socialStats: SocialStatItem[];
  classProfile: ProtagonistClassProfile;
}): { title: string; subtitle: string; body: string } {
  const talkCount = params.chronicle.filter((c) => c.victoryRoute === "negotiation").length;
  const topStat = [...params.socialStats].sort((a, b) => b.score - a.score)[0];

  if (talkCount >= 6) {
    return {
      title: "真結局・萬象共鳴的改命者",
      subtitle: `${params.classProfile.classTitle} × 心防破執路線`,
      body: `你在十二座雙星門中，以「${topStat?.label ?? "共鳴"}」與直指人心的對話收服多數心魔。先天命盤不再是束縛你的劇本，而是與你並肩呼吸的活盤盟友。`,
    };
  }
  return {
    title: "真結局・破忌開局的星門掌局者",
    subtitle: `${params.classProfile.classTitle} × 五行破盾路線`,
    body: `你憑藉精準的五行生剋、奇門變陣與「${topStat?.label ?? "破局"}」魄力，正面擊碎十二殿的宿命慣性。從今往後，這盤活棋的每一手都由你親筆落子。`,
  };
}
