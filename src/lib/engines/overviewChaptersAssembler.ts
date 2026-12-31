/**
 * Overview Four-Chapter Assembler (Extracted from overallSynthesisEngine.ts)
 * --------------------------------------------------------------------------
 * Keeps `overallSynthesisEngine.ts` cleanly under 1,500 lines while sharing a
 * single deterministic `NarrativeSession` across chapters, Four-Act Dossier,
 * and Everyday Letter so intra-page prose never echoes verbatim.
 */

import type {
  BaziResult,
  CrossVerificationItem,
  ElementName,
  FengShuiProfile,
  FortuneKLinePoint,
  HumanDesignResult,
  MasterCommentaryChapter,
  NameologyResult,
  NatalAspect,
  NatalChartResult,
  QimenSnapshot,
  ZiWeiResult,
} from "../types";
import type { DayMasterVernacularProfile } from "../data/vernacularNarrativeDB";
import type { OverviewPhaseTag } from "../data/studioDeepNarrativeDB";
import { buildAnnualTakeawayVernacular } from "../data/vernacularNarrativeDB";
import { pickAntiEcho } from "../data/narrativeDiversificationDB";
import { dayMasterStrengthTier } from "../utils/dayMasterStrength";
import {
  dedupeAdjacentRhythm,
  openingStem,
  sanitizeJoinPunctuation,
} from "../utils/dedupeNarrative";
import { pickByFingerprint } from "../utils/mathCore";
import {
  composeChartFactSentence,
  composeDayMasterSectionLead,
  joinHighlightWithWindow,
} from "./classicalProseComposer";
import type { NarrativeSession } from "./narrativeSessionEngine";

export interface AssembleOverviewChaptersParams {
  session: NarrativeSession;
  synthSeed: string;
  userName: string;
  bazi: BaziResult;
  dayPillarClassic?: { archetype: string; classicalNote: string };
  dmEd: { archetype: string; gift: string; shadow: string; bottomLine: string };
  dmVern: DayMasterVernacularProfile;
  patEd: { upside: string; downside: string; verdict: string };
  moonEd: { moonTruth: string };
  ziwei: ZiWeiResult;
  mingStarsText: string;
  topMainStar: string;
  topMainStarClassic?: { huaQi: string };
  natalChart: NatalChartResult;
  vedicNakshatra?: { nameZh: string };
  humanDesign: HumanDesignResult;
  targetYear: number;
  annualGZ: string;
  annualGanTenGod: string;
  annualZhiTenGod: string;
  currentPhaseTag: OverviewPhaseTag;
  currentDaYun?: { ganZhi: string; favorability: string };
  currentDaYunBrief: string;
  annualScore: number;
  pressureScore: number;
  isJiYear: boolean;
  peakMonths: Array<{ monthName: string; ganZhi: string; score: number }>;
  cautionMonths: Array<{ monthName: string; ganZhi: string; score: number }>;
  primaryTrigger: string | null;
  primaryTriggerIsBenign: boolean;
  nextKPoint?: FortuneKLinePoint;
  seasonWindow: string;
  ganTgProfile: { careerFocus: string; cautionPlay: string };
  annualTransit?: { favorability?: string };
  annualComposite: number;
  highPressure: boolean;
  taiSuiStatus: string;
  primaryTension?: NatalAspect;
  primaryHarmony?: NatalAspect;
  nameology: NameologyResult;
  strongestCrossDim?: CrossVerificationItem;
  weakestCrossDim?: CrossVerificationItem;
  overallScore: number;
  overallResonanceScore: number;
  fengShui?: FengShuiProfile;
  annualCenterStar: { theme: string };
  qimen: QimenSnapshot;
  zwCareerOv?: { headline: string };
  careerStarsText: string;
  elementColors: Record<ElementName, string>;
  chapter1Opening: string;
  chapter2Opening: string;
}

export function assembleOverviewChapters(
  p: AssembleOverviewChaptersParams,
): MasterCommentaryChapter[] {
  const { session, synthSeed, userName, bazi, ziwei, natalChart, humanDesign, targetYear } = p;
  const dm = bazi.dayMaster;

  const ch2PostureBody = session.temperatureTone("ch2-posture", {
    tailwind: [
      `${userName}這一年屬「歲運順風」段，推力夠、貴人回應快；順風年最怕攤子鋪太散，建議 70% 重壓核心主線、30% 鎖進安全底倉。`,
      `像順風騎車遇上下坡，${dm.gan}${dm.element}在 ${p.annualGZ} 踩兩下就能滑很遠——把七成火力壓在最值錢的主軸，三成存進【${dm.xiYong[0]}】長期底倉。`,
      `${p.annualGZ} 給了${userName}一陣好風向，原本推不太動的事今年會鬆許多；見好先收一半進存摺，別把好運全拿去開新坑。`,
      `這段歲運配合度高，對${dm.gan}${dm.element}而言就像好天氣辦市集——人流跟機會都到位，挑最拿手的招牌菜穩穩端出來就好。`,
      `難得大運流年站在${userName}這邊，適合大方亮出作品與談條件；賺進來的資源先留三成活期緩衝，跑得快也睡得安穩。`,
      `放眼這幾年，${p.annualGZ} 對${dm.gan}${dm.element}是很好發揮的一格——集中資源做一件能寫進履歷的代表作，比追五個熱鬧划算得多。`,
    ],
    headwind: [
      `坦白講，${p.annualGZ} 對${userName}容錯空間較小，勝負關鍵在保住底盤；建議 60% 守穩現金流與核心交付、40% 修煉硬技能與重整架構。`,
      `像下雨天出門辦事，${dm.gan}${dm.element}在 ${p.annualGZ} 把傘跟防滑鞋備齊最實在——守住穩定收入與睡眠，養厚【${dm.xiYong[0]}】基本功就是高分。`,
      `${p.annualGZ} 這段路石頭多一點，${userName}不必急著搶超車；先降低槓桿與人情墊款，把這一年當成悄悄存底氣的整理期。`,
      `今年${dm.gan}${dm.element}像開進市區塞車，硬按喇叭只會耗油——留足現金墊、穩顧手邊客戶與家人，等綠燈亮了就能輕鬆超前。`,
      `不粉飾地說：${p.annualGZ} 考驗耐性，${userName}把七成精力放在「不犯致命錯、不簽模糊約」，三成拿去磨亮一項帶著走的本事。`,
      `把 ${p.annualGZ} 當成年度健檢年：${dm.gan}${dm.element}少開新戰線、少接耗電單，把體力跟存款顧乾淨，回暖時反彈最快。`,
    ],
    balanced: [
      `${p.annualGZ} 對${userName}是「邊走邊調」的平衡年——有順風窗口也有小阻力，單點突破最省力，別同時開三條新戰線。`,
      `這像半晴半陰的午後，${dm.gan}${dm.element}在 ${p.annualGZ} 既有機會也有小陣雨；挑一件最把握的主線深耕，隨身帶好備案與現金。`,
      `${userName}在 ${p.annualGZ} 會同時感到「想往前衝」跟「現實要排隊」兩股力氣——照【${dm.xiYong[0]}】節奏推進一件事最輕鬆。`,
      `${p.annualGZ} 不算一路綠燈也不算逆風到底，對${dm.gan}${dm.element}而言最吃配速：順風月多敲門、卡頓月先整理流程跟帳本。`,
      `就像開長途山路有上坡也有平緩段，${userName}穩握方向盤、把精力集中押在一個能長久累積的目標上，年底收穫最踏實。`,
      `這一年對${dm.gan}${dm.element}像中場調整球風：好機會挑對味的接，沒把握的熱鬧笑著路過，省下來的力氣全灌進主力作品裡。`,
    ],
  });

  const taiSuiLine = session.pickFresh("taisui-status", [
    `（${dm.gan}${dm.element}・太歲狀態：${p.taiSuiStatus}）。`,
    `今年太歲讀作「${p.taiSuiStatus}」，對照${dm.gan}${dm.element}日主即可。`,
    `給${userName}（${dm.patternName}）的太歲路標寫著「${p.taiSuiStatus}」，配著${p.annualGZ}看就清楚。`,
    `${dm.gan}${dm.element}遇上${p.annualGZ}年，太歲讀法是「${p.taiSuiStatus}」。`,
    `對${userName}來說，${p.annualGZ}這段路況屬於「${p.taiSuiStatus}」，照著配速開就穩。`,
    `放在${dm.gan}${dm.element}的視角看，${p.annualGZ}太歲像「${p.taiSuiStatus}」的路標，提醒先看清地面再踩油門。`,
    `今年${p.annualGZ}的氣壓標作「${p.taiSuiStatus}」，${userName}出門前留意自己手上的雨傘與緩衝。`,
    `若把${p.annualGZ}比作一趟通勤，${dm.gan}${dm.element}遇到的天氣標籤正是「${p.taiSuiStatus}」。`,
    `太歲對${userName}給出的路況卡是「${p.taiSuiStatus}」，搭配【${dm.patternName}】安排進退最順手。`,
    `這一年${p.annualGZ}與${userName}的太歲呼應落在「${p.taiSuiStatus}」，提早留好轉彎半徑即可。`,
    `道曆太歲將${dm.gan}${dm.element}今年標記為「${p.taiSuiStatus}」，重點在於把【${dm.xiYong[0]}】當成穩定配速器。`,
    `${dm.gan}${dm.element}今年遇到「${p.taiSuiStatus}」的太歲節奏，提醒${userName}先顧好睡眠跟備用金。`,
  ]);

  const ch4GovernLine = session.pickFresh("ch4-govern", [
    `內在決策上，${userName}把關鍵決定交給人類圖【${humanDesign.authority}】多停三秒，${p.primaryHarmony ? `再放大【${p.primaryHarmony.planetA} ${p.primaryHarmony.type} ${p.primaryHarmony.planetB}】的順風長板；` : ""}長久好運來自每週微習慣與清楚停損。`,
    `日常操作很簡單：遇大事先聽人類圖【${humanDesign.authority}】怎麼說，${p.primaryHarmony ? `順手借力星盤【${p.primaryHarmony.planetA}${p.primaryHarmony.type}${p.primaryHarmony.planetB}】；` : ""}補【${dm.xiYong[0]}】就像規律睡覺吃飯，做得穩比喊口號管用。`,
    `就像開車前先調後照鏡，${dm.gan}${dm.element}拍板前不妨先過一次【${humanDesign.authority}】，${p.primaryHarmony ? `把【${p.primaryHarmony.planetA} ${p.primaryHarmony.type} ${p.primaryHarmony.planetB}】當順風車道，` : ""}小事果斷、大事留一夜冷靜。`,
    `給${userName}一個實在的護身符：重要承諾照【${humanDesign.authority}】走，${p.primaryHarmony ? `發揮【${p.primaryHarmony.planetA}×${p.primaryHarmony.planetB}】的順手感，` : ""}再配合【${dm.xiYong[0]}】定期清理行事曆與帳本。`,
    `決策裝好濾網就不容易累——【${humanDesign.authority}】負責擋掉衝動答應，${p.primaryHarmony ? `【${p.primaryHarmony.planetA} ${p.primaryHarmony.type} ${p.primaryHarmony.planetB}】放大優勢，` : ""}剩下的時間安心去過生活。`,
    `不必天天盯著星象緊張，只要在分岔路口想起【${humanDesign.authority}】，${p.primaryHarmony ? `善用【${p.primaryHarmony.planetA}${p.primaryHarmony.type}${p.primaryHarmony.planetB}】的順流天賦，` : ""}朝【${dm.xiYong[0]}】穩步累積就很有感。`,
    `對${dm.gan}${dm.element}來說，好風控不是忍痛不動，而是先經【${humanDesign.authority}】點頭再出發，${p.primaryHarmony ? `點亮【${p.primaryHarmony.planetA} ${p.primaryHarmony.type} ${p.primaryHarmony.planetB}】，` : ""}每週順手核對一次停損線。`,
    `收成一句生活備忘：拍板交給【${humanDesign.authority}】，節奏交給【${dm.xiYong[0]}】，${p.primaryHarmony ? `長板交給【${p.primaryHarmony.planetA}×${p.primaryHarmony.planetB}】，` : ""}穩穩做、好好睡。`,
  ]);

  const peakLabel =
    p.peakMonths.map((m) => `${m.monthName}${m.ganZhi}(${m.score}分)`).join("、") || "喜用旺月";
  const cautionLabel =
    p.cautionMonths.map((m) => `${m.monthName}${m.ganZhi}(${m.score}分)`).join("、") || "忌神守月";

  const chapters: MasterCommentaryChapter[] = [
    {
      numeral: "壹",
      title: "本命底盤與天賦結構",
      subtitle: "你是什麼樣的人・優勢明牌與性格硬傷直斷",
      headline: `${dm.gan}${dm.element}【${p.dmEd.archetype}】× ${dm.patternName}：${
        dayMasterStrengthTier(dm.strengthScore) === "身強"
          ? "底氣厚實敢開疆，但要防剛猛過頭"
          : dayMasterStrengthTier(dm.strengthScore) === "中和"
          ? "能扛也能借力，節奏宜可進可守"
          : "細膩靈活善借力，最怕硬扛透支"
      }`,
      body: `${p.chapter1Opening}${userName}以【${bazi.pillars[2].ganZhi}】為日柱（${
        p.dayPillarClassic
          ? `《三命通會》評「${p.dayPillarClassic.archetype}」`
          : `${dm.gan}${dm.element}日主`
      }），生於${bazi.pillars[1].zhi}月（${dm.deLing ? "得令當旺" : "月令未直接生扶"}，根氣 ${dm.strengthScore}/100）。${composeChartFactSentence({ fingerprint: synthSeed, salt: "ch1-gift", fact: `${userName}・${dm.gan}${dm.element}`, core: p.dmEd.gift })} 紫微命宮坐【${p.mingStarsText}】${
        p.topMainStarClassic ? `（${p.topMainStar}：${p.topMainStarClassic.huaQi}）` : ""
      }配西洋「太陽${natalChart.sunSign}・月亮${natalChart.moonSign}・上升${natalChart.ascendantSign}」${
        p.vedicNakshatra ? `與印度月宿【${p.vedicNakshatra.nameZh}】` : ""
      }。但代價也在同一體：{shadowPlaceholder}`.replace(
        "{shadowPlaceholder}",
        `${composeChartFactSentence({ fingerprint: synthSeed, salt: "ch1-shadow", fact: `${dm.gan}${dm.element}・月亮${natalChart.moonSign}`, core: p.dmEd.shadow })} 人類圖【${humanDesign.type} ${humanDesign.profile}（${humanDesign.channels.length} 條通道）】也指向同一提醒：實力夠用，真正拉低產出的往往是違背自己節奏的人事拉扯。`,
      ),
      brightSide: `${p.patEd.upside} 搭配紫微【${ziwei.patternBadges[0]}】與天頂【${natalChart.midheavenSign}】，中長期極具不可替代性。`,
      hardTruth: `${composeChartFactSentence({ fingerprint: synthSeed, salt: "ch1-hard", fact: `${userName}・${dm.gan}${dm.element}`, core: p.moonEd.moonTruth })} 若忽略這份情緒需求，實力再強也容易卡在人際摩擦裡。`,
      keyTakeaway: `總斷結論：${composeChartFactSentence({ fingerprint: synthSeed, salt: "ch1-bottom", fact: `${userName}・${dm.patternName}`, core: p.dmEd.bottomLine })} 用【${dm.patternName}】立專業壁壘，用「${humanDesign.strategy}」過濾雜音。`,
      sources: ["八字九典", "紫微十二宮", "西洋星盤", "人類圖64閘門", "月宿與盧恩"],
    },
    {
      numeral: "貳",
      title: `${targetYear} 大運交會與攻防資源配比`,
      subtitle: `${p.annualGZ}年【${p.annualGanTenGod}×${p.annualZhiTenGod}】・今年該衝還是該守`,
      headline: `${p.currentPhaseTag}｜大運【${p.currentDaYun?.ganZhi || "本命"}】交會 ${targetYear}【${p.annualGZ}】（流年 ${p.annualScore}分・壓力 ${p.pressureScore}/100）`,
      body: `你正行「${p.currentDaYunBrief}」。${p.chapter2Opening}${ch2PostureBody} 全年順風推進窗在【${peakLabel}】，守勢整理窗在【${cautionLabel}】。${
        p.primaryTrigger
          ? p.primaryTriggerIsBenign
            ? ` 原局今年觸發「${p.primaryTrigger}」，屬合作與資源匯聚的助力窗。`
            : ` 原局今年觸發「${p.primaryTrigger}」，相關變動宜提早安排、主動接招更省力。`
          : ""
      }${
        p.nextKPoint
          ? ` 銜接 ${p.nextKPoint.year}（${p.nextKPoint.ganZhi}・K線 ${p.nextKPoint.close}），${joinHighlightWithWindow(p.nextKPoint.highlight, p.seasonWindow, synthSeed)}`
          : ""
      }`,
      brightSide: `流年天干【${p.annualGanTenGod}】推動「${p.ganTgProfile.careerFocus}」，且旺月（${p.peakMonths[0]?.monthName || "喜用月"}）轉化率明顯高於平日。`,
      hardTruth: `${p.isJiYear ? "流年忌神干擾實質存在，容易付出多、短期回報慢；" : ""}${p.highPressure ? `紫微流年壓力達 ${p.pressureScore}/100，心理負荷與突發瑣事偏重，` : ""}守月（${p.cautionMonths[0]?.monthName || "忌神月"}）若硬衝極易白忙一場。`,
      keyTakeaway: buildAnnualTakeawayVernacular({
        targetYear,
        isXiYear: !p.isJiYear && (p.annualTransit?.favorability === "喜用順風" || p.annualComposite >= 68),
        isJiYear: p.isJiYear,
        highPressure: p.highPressure,
        topMonthName: p.peakMonths[0]?.monthName || "喜用旺月",
        cautionMonthName: p.cautionMonths[0]?.monthName || "忌神守月",
      }),
      sources: ["十年大運交會", "五虎遁月十二流月", "道教太歲檔案", "紫微流年壓力"],
    },
    {
      numeral: "參",
      title: "核心盲點與風險防線",
      subtitle: "不說客套話・最容易讓你翻船的三個真實破口",
      headline: `直指暗傷：忌神【${dm.jiShen.join("、")}】＋【${dm.patternName}】代價 ＋「${humanDesign.notSelf}」失控陷阱`,
      body: `${composeDayMasterSectionLead({
        fingerprint: synthSeed,
        section: "盲點章",
        stemLabel: `${dm.gan}${dm.element}`,
        lead: pickByFingerprint(synthSeed, "ch3-blindspot-lead", [
          p.dmVern.blindSpotLead,
          ...(p.dmVern.blindSpotLeads || []),
        ]),
      })} ${composeChartFactSentence({
        fingerprint: synthSeed,
        salt: "ch3-downside",
        fact: `${dm.patternName}・${p.annualGZ}`,
        core: p.patEd.downside,
      })} ${composeChartFactSentence({
        fingerprint: synthSeed,
        salt: "ch3-caution",
        fact: `${dm.gan}${dm.element}・${p.annualGanTenGod}`,
        core: p.ganTgProfile.cautionPlay,
      })} ${
        ziwei.huaJiAlerts[0]?.description || "流年四化交會處最怕執念過重，在沒有回報的人事上繼續加碼。"
      }${taiSuiLine} ${
        p.primaryTension
          ? `星盤見【${p.primaryTension.planetA} ${p.primaryTension.type} ${p.primaryTension.planetB}】（容許度 ${p.primaryTension.orb}°），`
          : ""
      }若跳過人類圖「${humanDesign.authority.split("（")[0]}」草率拍板，就容易踩進「${humanDesign.notSelf}」循環；另姓名四維核帳為 ${p.nameology.baziMatchScore}/100（三才【${p.nameology.sanCai}】），${
        p.nameology.baziMatchScore >= 75
          ? "本名底子夠穩，留意別背「名大於實」包袱即可。"
          : "對外工作名或品牌字號可適度補入喜用五行。"
      }`,
      brightSide: `十脈交叉最高分落在【${p.strongestCrossDim?.dimension || "天賦決策"}（${p.strongestCrossDim?.weightedScore ?? p.overallScore} 分）】，風險屬可透過事前規則管控的結構變數，對照【${dm.xiYong.join("／")}】布防即穩。`,
      hardTruth: `目前跨系統分數最吃緊的維度在【${p.weakestCrossDim?.dimension || "流年轉折"}（${p.weakestCrossDim?.weightedScore ?? 58} 分）】：${p.primaryTension ? `星盤【${p.primaryTension.planetA}${p.primaryTension.type}${p.primaryTension.planetB}】` : `忌神【${dm.jiShen[0]}】`}一旦疊加「${humanDesign.notSelf}」，最容易在急躁時簽下吃虧條件。`,
      keyTakeaway: `總斷結論：凡出現「${humanDesign.notSelf}」且逢【${p.cautionMonths.map((m) => m.monthName).join("／") || "忌神月"}】，大額承諾與簽約強制冷靜 48 小時。`,
      sources: ["十脈反證檢核", "紫微化忌", "星盤刑沖", "康熙五格四維核帳"],
    },
    {
      numeral: "肆",
      title: "十脈合參破局心法",
      subtitle: "拿掉玄學空話・真正能把運勢變現的四條鐵律",
      headline: `以【${dm.xiYong.join("・")}】為實戰槓桿，結合「${humanDesign.strategy}」× 旺方【${p.fengShui?.annualHighlights.topProsperityDir.split("（")[0] || p.qimen.auspiciousDirection}】`,
      body: `${composeDayMasterSectionLead({
        fingerprint: synthSeed,
        section: "破局章",
        stemLabel: `${dm.gan}${dm.element}`,
        lead: pickByFingerprint(synthSeed, "ch4-strategy-lead", [
          p.dmVern.strategyLead,
          ...(p.dmVern.strategyLeads || []),
        ]),
      })} 把主要資源押在【${dm.xiYong.join("、")}】方向與互補夥伴，日常視覺可帶入「${p.elementColors[dm.xiYong[0]]}」；${
        p.fengShui
          ? `今年九宮飛星（${p.annualCenterStar.theme}）當旺方在【${p.fengShui.annualHighlights.topProsperityDir}】、偏財方在【${p.fengShui.annualHighlights.topWealthDir}】，工位避開【${p.fengShui.annualHighlights.avoidFiveYellowDir}】，`
          : ""
      }重要談判可借奇門利方【${p.qimen.auspiciousDirection}】（${p.qimen.dunType}${p.qimen.juNumber}局）。${ch4GovernLine}`,
      brightSide: `東西十脈對你的破局路徑高度聚焦（共振 ${p.overallResonanceScore}%）：主攻【${p.strongestCrossDim?.dimension || "事業官祿"}】，搭配紫微官祿【${p.zwCareerOv?.headline || p.careerStarsText}】與喜用旺月能迅速放大成果。`,
      hardTruth: `實話直說：【${dm.gan}${dm.element}】盤若在【${p.cautionMonths[0] ? `${p.cautionMonths[0].monthName}${p.cautionMonths[0].ganZhi}` : "忌神守月"}】放任【${p.weakestCrossDim?.dimension || "壓力健康"}（${p.weakestCrossDim?.weightedScore ?? 58} 分）】破口擴大，又不落實財務分帳，再好的流年窗口也會被無效耗損稀釋。`,
      keyTakeaway: `總斷結論：補【${dm.xiYong.join("／")}】主賽道＋守【${humanDesign.authority.split("（")[0]}】拍板＋抓【${p.peakMonths[0]?.monthName || targetYear}】旺窗＝今年最高勝率解方。`,
      sources: ["《窮通寶典》調候", "玄空飛星八宅", "人類圖策略", "奇門與小六壬"],
    },
  ];

  // Register every chapter's sentences in the shared session AND prevent adjacent stem/rhythm collisions
  const usedChapterKeys = new Set<string>();
  for (let i = 0; i < chapters.length; i += 1) {
    const ch = chapters[i];
    ch.body = sanitizeJoinPunctuation(ch.body);
    if (ch.brightSide) ch.brightSide = sanitizeJoinPunctuation(ch.brightSide);
    if (ch.hardTruth) ch.hardTruth = sanitizeJoinPunctuation(ch.hardTruth);
    ch.keyTakeaway = sanitizeJoinPunctuation(ch.keyTakeaway);
    if (i > 0 && openingStem(chapters[i - 1].body) === openingStem(ch.body)) {
      ch.body = sanitizeJoinPunctuation(
        pickAntiEcho(
          `${synthSeed}|ch-echo-${i}`,
          [
            `換個角度看，${ch.body}`,
            `落到日常節奏，${ch.body}`,
            `回到實際生活，${ch.body}`,
          ],
          usedChapterKeys,
        ),
      );
    }
    if (i > 0) {
      ch.body = dedupeAdjacentRhythm(chapters[i - 1].body, [ch.body]);
    }
    usedChapterKeys.add(ch.body.replace(/[\s，。、；：！？「」『』（）()·・—\-]/g, ""));
    session.registerText(ch.body);
  }

  return chapters;
}
