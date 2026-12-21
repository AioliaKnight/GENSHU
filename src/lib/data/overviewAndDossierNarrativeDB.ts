/**
 * Overview & Personal Dossier Unified Narrative + Calibration Database
 *
 * Bridges MasterOverview (總論) and PersonalDossier (專論) with:
 * 1. Variance-preserving 10-System score calibration (aligns 專論 with 總論 without collapsing spread).
 * 2. Chart-fingerprinted FNV-1a multi-variant editorial prose balancing classical precision with human empathy:
 *    - Master Overview classical poetic couplets, current-phase summary, and candid empathetic verdict.
 *    - Human Operating Manual 4-quadrant empathetic narratives & philosophy notes.
 *    - Plain-Language Digest portrait, pacing calibration, and jargon-to-life translators.
 *    - Personal Dossier MBTI/archetype mapping, career verdict, and consensus badges.
 * 3. Strict Zero-Emoji, Zero-Template-Loop, & Zero-Double-Period ('。。') sanitization.
 */

import type {
  MasterSynthesisReport,
  PersonalTopicReading,
  PlainJargonTranslation,
} from "@/lib/types";

export function odHash(seed: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

export function pickOdVariant<T>(seed: string, pool: readonly T[]): T {
  return pool[odHash(seed) % pool.length];
}

export function sanitizeOdZh(text: string): string {
  return text
    .replace(/。{2,}/g, "。")
    .replace(/，{2,}/g, "，")
    .replace(/；{2,}/g, "；")
    .replace(/([！？])。/g, "$1")
    .replace(/；。/g, "。")
    .replace(/，。/g, "。")
    .trim();
}

/**
 * Variance-preserving calibration between Personal Dossier topic micro-scores
 * and Master Overview / Cross-Verification 10-system scores.
 * Preserves >=24pt honest cross-chart spread while pulling outliers toward 10-system consensus.
 */
export function calibrateTopicWithCrossScore(params: {
  rawTopicScore: number;
  crossAxisScore?: number;
  isDampedCareer?: boolean;
  min?: number;
  max?: number;
}): number {
  const { rawTopicScore, crossAxisScore, isDampedCareer = false, min = 30, max = 92 } = params;
  let score = rawTopicScore;
  if (typeof crossAxisScore === "number" && Number.isFinite(crossAxisScore)) {
    const blended = rawTopicScore * 0.72 + crossAxisScore * 0.28;
    // Slight variance preservation around 61 so cross-chart span stays crisp (>=24)
    score = Math.round(61 + (blended - 61) * 1.08);
  }
  if (isDampedCareer) {
    score = Math.round(score - 4);
  }
  return Math.max(min, Math.min(max, score));
}

// ============================================================================
// 1. Master Overview (總論) — Poetic Couplets, Phase Summary & Candid Verdict
// ============================================================================

export function composeOverviewCouplet(params: {
  seed: string;
  dmImage: string;
  patternShort: string;
  topMainStar: string;
  annualGZ: string;
  annualGanTenGod: string;
  hdShortAuth: string;
  xiMain: string;
  phaseTag: MasterSynthesisReport["currentPhaseTag"];
}): [string, string] {
  const {
    seed,
    dmImage,
    patternShort,
    topMainStar,
    annualGZ,
    annualGanTenGod,
    hdShortAuth,
    xiMain,
    phaseTag,
  } = params;

  const line1 = pickOdVariant(`${seed}|c1`, [
    `${dmImage}成${patternShort}，${topMainStar}入命曜中宮`,
    `${dmImage}立${patternShort}局，${topMainStar}星輝照本元`,
    `${patternShort}根深${dmImage}，${topMainStar}坐鎮定乾坤`,
    `${dmImage}蘊${patternShort}氣，${topMainStar}映斗顯清姿`,
    `${dmImage}含${patternShort}韻，${topMainStar}守曜見真章`,
  ]);

  const isOffensive = phaseTag === "順風擴張期" || phaseTag === "結構突破期";
  const line2 = isOffensive
    ? pickOdVariant(`${seed}|c2-off`, [
        `${annualGZ}${annualGanTenGod}乘風起，守住${hdShortAuth}補${xiMain}通`,
        `歲逢${annualGZ}${annualGanTenGod}旺，借${xiMain}揚帆破浪行`,
        `${annualGZ}流年開新象，憑${hdShortAuth}御勢引${xiMain}明`,
        `行至${annualGZ}逢${annualGanTenGod}，${xiMain}光聚處步青雲`,
        `${annualGZ}得勢正當時，順著${hdShortAuth}引${xiMain}開`,
      ])
    : pickOdVariant(`${seed}|c2-def`, [
        `${annualGZ}藏鋒修內功，以${xiMain}為藥靜待龍`,
        `歲行${annualGZ}宜蓄勢，守穩${hdShortAuth}養${xiMain}清`,
        `${annualGZ}沉潛磨利刃，調候得${xiMain}自從容`,
        `流年${annualGZ}先立本，靜候${xiMain}風起萬山青`,
        `歲逢${annualGZ}且養神，守定${hdShortAuth}待${xiMain}明`,
      ]);

  return [line1, line2];
}

export function composeOverviewPhaseSummary(params: {
  seed: string;
  targetYear: number;
  annualGZ: string;
  yearTag: string;
  phaseTag: MasterSynthesisReport["currentPhaseTag"];
  annualGanTenGod: string;
  annualScore: number;
  yearlyPalace: string;
  pressureScore: number;
  taiSuiFirst?: string;
  careerFocus: string;
  favorablePlay: string;
  neutralPlay: string;
  cautionPlay: string;
  collisionLevel: number;
}): string {
  const {
    seed,
    targetYear,
    annualGZ,
    yearTag,
    phaseTag,
    annualGanTenGod,
    annualScore,
    yearlyPalace,
    pressureScore,
    taiSuiFirst,
    careerFocus,
    favorablePlay,
    neutralPlay,
    cautionPlay,
    collisionLevel,
  } = params;

  const colNote = collisionLevel >= 2 ? `（且歲運觸發 L${collisionLevel} 原局互動）` : "";

  if (phaseTag === "順風擴張期") {
    return sanitizeOdZh(
      pickOdVariant(`${seed}|ph-exp`, [
        `${targetYear} 年（${annualGZ}・${yearTag}）走入【順風擴張期】：八字流年【${annualGanTenGod}】帶來順勢推力（${annualScore}分），紫微流年【${yearlyPalace}】壓力也溫和（${pressureScore}/100）。可以放心把累積已久的想法端上檯面：${favorablePlay}`,
        `今年迎來難得的【順風擴張期】（${targetYear} ${annualGZ}・${yearTag}）：天時動能達 ${annualScore} 分且身心負荷相對輕鬆（壓力 ${pressureScore}/100），適合順著這股好風把代表作推向更大的舞台——${favorablePlay}`,
        `${targetYear} 年（${annualGZ}）屬於節奏明快的【順風擴張期】：流年透出【${annualGanTenGod}】並照會【${yearlyPalace}】，阻力偏低、回報放大。給自己多一點信心主動出手：${favorablePlay}`,
        `這一年（${targetYear} ${annualGZ}）對你特別友善，落在【順風擴張期】：推力夠強（${annualScore}分）又不會過度透支體力（壓力 ${pressureScore}/100），把重心留給最能替你加分的事最划算——${favorablePlay}`,
        `步入 ${targetYear} 年【順風擴張期】（${annualGZ}・${yearTag}），流年【${annualGanTenGod}】與【${yearlyPalace}】形成順暢托舉，正是把過去的默默耕耘化為可見成果的窗口：${favorablePlay}`,
      ])
    );
  }
  if (phaseTag === "結構突破期") {
    const ts = taiSuiFirst ? `，並逢${taiSuiFirst}` : "";
    return sanitizeOdZh(
      pickOdVariant(`${seed}|ph-brk`, [
        `${targetYear} 年（${annualGZ}・${yearTag}）定調為【結構突破期】：機會與張力同時拉高——八字流年動能達 ${annualScore} 分，紫微流年壓力為 ${pressureScore}/100${ts}${colNote}。這一年不用什麼都扛，收束戰線、專心把「${careerFocus}」這件事打透就夠了。`,
        `今年進入高張力的【結構突破期】（${targetYear} ${annualGZ}）：流年【${annualGanTenGod}】替你打開清晰的突破口（${annualScore}分），同時伴隨 ${pressureScore}/100 的真實負荷${ts}。把精力留給「${careerFocus}」，適度向邊緣雜事說不，反而更容易漂亮過關。`,
        `${targetYear} 年（${annualGZ}・${yearTag}）屬於「有勢也有壓」的【結構突破期】${colNote}：壓力感會比平常明顯，但這股推力也正是改寫局面的燃料。鎖定「${careerFocus}」主線、替自己留好喘息空檔，就能把高壓轉成實質躍升。`,
        `面對 ${targetYear} 年【結構突破期】（${annualGZ}），盤面同時給了你 ${annualScore} 分的動能與 ${pressureScore}/100 的考驗${ts}。溫柔提醒自己不必當超人，集中資源攻克「${careerFocus}」，勝率會比多頭並行高出許多。`,
        `${targetYear} 年（${annualGZ}）走到【結構突破期】${colNote}，舊的平衡正在鬆動、新的空間正在打開。把時間與情緒配額優先留給「${careerFocus}」，就能穩穩接住這波升級契機。`,
      ])
    );
  }
  if (phaseTag === "穩健築底期") {
    return sanitizeOdZh(
      pickOdVariant(`${seed}|ph-std`, [
        `${targetYear} 年（${annualGZ}・${yearTag}）落在【穩健築底期】：天時節奏偏向中速換檔（流年 ${annualScore}分・壓力 ${pressureScore}/100）${colNote}，不必急著和外界比快，安心把底子打厚最踏實——${neutralPlay}`,
        `今年屬於細水長流的【穩健築底期】（${targetYear} ${annualGZ}）：流年【${annualGanTenGod}】沒有劇烈硬沖（${annualScore}分），很適合靜下心把內功、流程與現金流修整得更扎實——${neutralPlay}`,
        `${targetYear} 年（${annualGZ}）走【穩健築底期】節奏：在壓力可控（${pressureScore}/100）的平穩窗口裡，先把關鍵技能、作息與信任關係養好，時間會站在你這邊：${neutralPlay}`,
        `這一年（${targetYear} ${annualGZ}）是難得的【穩健築底期】，少了突如其來的劇烈動盪，多了一份從容調整的餘裕（流年 ${annualScore}分）。踏實做好眼前的累積：${neutralPlay}`,
        `進入 ${targetYear} 年【穩健築底期】（${annualGZ}・${yearTag}），盤面鼓勵你把力氣花在長線複利上，透過穩定的日常交付慢慢拉開距離——${neutralPlay}`,
      ])
    );
  }

  return sanitizeOdZh(
    pickOdVariant(`${seed}|ph-def`, [
      `${targetYear} 年（${annualGZ}・${yearTag}）走入【防禦蓄能期】：八字流年逢【${annualGanTenGod}】考驗（${annualScore}分），疊加紫微流年壓力 ${pressureScore}/100${colNote}。這一年對自己溫柔一點，把基本盤顧好就已經很了不起——${cautionPlay}`,
      `今年進入重保護與蓄力的【防禦蓄能期】（${targetYear} ${annualGZ}）：外在變數與負荷偏高（壓力 ${pressureScore}/100），聰明的步調是先守住底牌、不跟自己硬拚速度——${cautionPlay}`,
      `${targetYear} 年（${annualGZ}・${yearTag}）適合採用【防禦蓄能期】節奏：流年【${annualGanTenGod}】在考驗耐力與邊界感，先把現金流、睡眠與重視的人際關係護穩，就是替下一輪爬坡存下最好的本錢——${cautionPlay}`,
      `面對 ${targetYear} 年【防禦蓄能期】（${annualGZ}），盤面提醒你先減壓再求進（壓力 ${pressureScore}/100）${colNote}。暫時收斂戰線、拒絕過度消耗的承諾，等風浪過去你會更有餘裕：${cautionPlay}`,
      `這一年（${targetYear} ${annualGZ}）屬於沉潛修整的【防禦蓄能期】：與其勉強迎合外界期待，不如趁機整理生活與財務防線，把心力留給真正重要的人事——${cautionPlay}`,
    ])
  );
}

export function composeHonestVerdict(params: {
  seed: string;
  targetYear: number;
  overallScore: number;
  highPressure: boolean;
  isJiYear: boolean;
  dmLabel: string;
  dmArchetype: string;
  patternName: string;
  ziweiBadge: string;
  patUpside: string;
  patDownside: string;
  patVerdictClean: string;
  dmShadow: string;
  peakMonthsStr: string;
  hdType: string;
  jiShenStr: string;
  pressureScore: number;
  taiSuiFirst?: string;
  divergentCount: number;
  dampingClause: string;
  phaseTag: MasterSynthesisReport["currentPhaseTag"];
}): {
  stanceLabel: string;
  brightSide: string;
  hardTruth: string;
  decisiveConclusion: string;
} {
  const {
    seed,
    targetYear,
    overallScore,
    highPressure,
    isJiYear,
    dmLabel,
    dmArchetype,
    patternName,
    ziweiBadge,
    patUpside,
    patDownside,
    patVerdictClean,
    dmShadow,
    peakMonthsStr,
    hdType,
    jiShenStr,
    pressureScore,
    taiSuiFirst,
    divergentCount,
    dampingClause,
    phaseTag,
  } = params;

  const stanceLabel =
    overallScore >= 80 && !highPressure
      ? "客觀總評：順風底氣足（記得穩中鎖利）"
      : highPressure || isJiYear
      ? "客觀總評：機會與考驗並存（先護底盤再發力）"
      : "客觀總評：實力紮實、靠節奏穩步拉開差距";

  const brightSide = sanitizeOdZh(
    pickOdVariant(`${seed}|hv-bright`, [
      `你手上最可靠的兩張好牌很清楚：一是【${dmLabel}・${dmArchetype}】搭【${patternName}】與紫微【${ziweiBadge}】——${patUpside} 二是 ${targetYear} 年在【${peakMonthsStr}】能量特別集中，順著人類圖【${hdType}】節奏推進，最容易交出讓自己驕傲的代表作。`,
      `今年盤面最讓人放心的順風來自兩處：原局【${patternName}】結合紫微【${ziweiBadge}】賦予你紮實的核心優勢（${patUpside}），加上 ${targetYear} 年【${peakMonthsStr}】的旺運視窗；只要配合【${hdType}】步調展開行動，努力很容易被看見。`,
      `客觀來看，你的勝出籌碼一點也不虛：【${dmLabel}・${dmArchetype}】配合【${ziweiBadge}】為你築起「${patUpside}」的專業辨識度，搭配 ${targetYear} 年【${peakMonthsStr}】的推進黃金期，把精力放在對的舞台就能自然拉開差距。`,
      `這張盤最迷人的底氣在於：既有【${patternName}】與【${ziweiBadge}】支撐的長線實力（${patUpside}），又在 ${targetYear} 年【${peakMonthsStr}】迎來順勢加乘；循著【${hdType}】天生節奏走，無需過度內耗就能把成果做漂亮。`,
      `替你盤點今年最值得信賴的助力：【${dmLabel}・${dmArchetype}】自帶「${patUpside}」的穩健底盤，加上 ${targetYear} 年【${peakMonthsStr}】的資源聚光燈，只要把重心鎖定主線，收穫會相當有感。`,
    ])
  );

  const tsClause = taiSuiFirst ? `（並逢${taiSuiFirst}）` : "";
  const divClause = divergentCount > 0 ? `、以及東西十脈 ${divergentCount} 項內外拉扯` : "";
  const hardTruth = sanitizeOdZh(
    pickOdVariant(`${seed}|hv-hard`, [
      `坦誠提醒你先留意的耗損點：${dmShadow} 加上格局容易觸發的慣性——${patDownside} 今年（${targetYear}）同時會碰到忌神【${jiShenStr}】與紫微壓力 ${pressureScore}/100${tsClause}${divClause}；順風時稍微放慢擴張、守成月別獨自硬扛，就能把多數波動穩穩接住。${dampingClause}`,
      `需要溫柔提醒、提前設好護欄的地方同樣真實：${dmShadow} 同時【${patternName}】要防範「${patDownside}」；${targetYear} 年在忌神【${jiShenStr}】與 ${pressureScore}/100 壓力值${tsClause}${divClause}牽動下，最忌一時心急放大槓桿或在疲累時做重大決定。${dampingClause}`,
      `盤面想提醒你多照顧自己的兩處細節：內在留意「${dmShadow}」與「${patDownside}」，外在則預留緩衝來消化 ${targetYear} 年忌神【${jiShenStr}】與壓力 ${pressureScore}/100${tsClause}${divClause}；把界線劃清楚，就能大幅減少無謂內耗。${dampingClause}`,
      `誠實點出今年最容易累倒或失手的地方：當「${dmShadow}」遇上【${patternName}】的「${patDownside}」，再加上 ${targetYear} 年忌神【${jiShenStr}】與 ${pressureScore}/100 壓力${tsClause}${divClause}，你會特別需要替重要承諾留出 48 小時冷靜期。${dampingClause}`,
      `先幫你把潛在暗礁標記出來，走起來會更安心：日常留意「${dmShadow}」與「${patDownside}」，面對 ${targetYear} 年忌神【${jiShenStr}】與壓力 ${pressureScore}/100${tsClause}${divClause}時，主動降速、找信任的人商量，能避開八成以上的彎路。${dampingClause}`,
    ])
  );

  const phaseTail =
    phaseTag === "順風擴張期"
      ? "該前進時大方出手，同時養成每次收穫都先留三成安全墊的習慣，就能走得又快又穩。"
      : phaseTag === "結構突破期"
      ? "這是一場能幫你升級的關鍵考驗，只押注最核心的一條主線，把消耗心力的雜務果斷放下。"
      : phaseTag === "穩健築底期"
      ? "不必急著跟外界比速度，今年累積的現金流厚度、作品品質與好口碑，都會在接下來幾年開花結果。"
      : "今年最重要的勝利是照顧好自己：守住本金、睡眠與核心關係，安穩度過壓力窗後就會迎來反彈主場。";

  const decisiveConclusion = sanitizeOdZh(
    pickOdVariant(`${seed}|hv-concl`, [
      `核心結語：${patVerdictClean} ${targetYear} 年落在【${phaseTag}】——${phaseTail}`,
      `全年定調：${patVerdictClean} 面對 ${targetYear} 年【${phaseTag}】，最踏實的步調就是：${phaseTail}`,
      `實戰叮嚀：${patVerdictClean} 順著 ${targetYear} 年【${phaseTag}】的節奏走——${phaseTail}`,
      `寫給你的全年方向：${patVerdictClean} 在 ${targetYear} 年【${phaseTag}】裡，${phaseTail}`,
      `這一年怎麼走最安心：${patVerdictClean} 把握 ${targetYear} 年【${phaseTag}】的特性——${phaseTail}`,
    ])
  );

  return { stanceLabel, brightSide, hardTruth, decisiveConclusion };
}

// ============================================================================
// 2. Human Operating Manual (天賦手冊) — Empathetic & Multi-Variant Copy
// ============================================================================

export function composeHumanManualCopy(params: {
  seed: string;
  archetypeTitle: string;
  dmGan: string;
  dmElement: string;
  dmStrong: boolean;
  mingStars: string;
  sunSign: string;
  moonSign: string;
  hdStrategy: string;
  hdAuthority: string;
  hdEnv?: string;
  xiYong: string[];
  jiShen: string[];
  hdNotSelf: string;
  lowestDimName?: string;
  lowestDimScore?: number;
  isDamped?: boolean;
  mostAlignedName?: string;
  mostAlignedEast?: number;
  mostAlignedWest?: number;
  alignedGap?: number;
  mostDivergentName?: string;
  mostDivergentEast?: number;
  mostDivergentWest?: number;
  divergentGap?: number;
}): {
  talentCopy: string;
  environmentCopy: string;
  boundaryCopy: string;
  alignedCopy?: string;
  divergentCopy?: string;
  philosophyNote: string;
} {
  const {
    seed,
    archetypeTitle,
    dmGan,
    dmElement,
    dmStrong,
    mingStars,
    sunSign,
    moonSign,
    hdStrategy,
    hdAuthority,
    hdEnv,
    xiYong,
    jiShen,
    hdNotSelf,
    lowestDimName,
    lowestDimScore,
    isDamped,
    mostAlignedName,
    mostAlignedEast,
    mostAlignedWest,
    alignedGap,
    mostDivergentName,
    mostDivergentEast,
    mostDivergentWest,
    divergentGap,
  } = params;

  const xiStr = xiYong.join("、");
  const jiStr = jiShen.join("、");
  const authShort = hdAuthority.split("（")[0];

  const talentCopy = sanitizeOdZh(
    pickOdVariant(`${seed}|hm-talent`, [
      `你的天賦底色偏向「${archetypeTitle}」。日主${dmGan}${dmElement}搭上紫微「${mingStars}」與太陽${sunSign}，${
        dmStrong
          ? "讓你在關鍵時刻很有主見與推進力"
          : "讓你擁有敏銳的觀察力與以柔克剛的協調天賦"
      }；順著「${hdStrategy}」展開行動，再用${authShort}確認內心是否踏實，往往最順手。`,
      `從多體系交會來看，你自帶「${archetypeTitle}」的鮮明氣質：外在做事帶著${mingStars}與太陽${sunSign}的節奏，內在則以${dmGan}${dmElement}為核心軸線。日常做決定時，把「${hdStrategy}」當作起手式、交給${authShort}拍板，能幫你省下許多猶豫。`,
      `這張盤的底層亮點落在「${archetypeTitle}」：${dmGan}${dmElement}日主結合紫微「${mingStars}」，再加上月亮${moonSign}細膩的情感雷達，使你兼具行動感與洞察力。循著「${hdStrategy}」起步、尊重${authShort}的訊號，實力會自然展現。`,
      `你天生擁有「${archetypeTitle}」的結構優勢——太陽${sunSign}與${mingStars}勾勒出你面對世界的方式，${dmGan}${dmElement}則支撐著你的核心韌性。與其勉強模仿別人的節奏，順著「${hdStrategy}」並信任${authShort}，更能發揮原汁原味的魅力。`,
      `把東方${dmGan}${dmElement}與紫微「${mingStars}」對照西方太陽${sunSign}，共同指向「${archetypeTitle}」這個天賦模型。你最自然的發力法是依循「${hdStrategy}」，並在關鍵路口留一點時間聽見${authShort}的真實回應。`,
    ])
  );

  const environmentCopy = sanitizeOdZh(
    hdEnv
      ? pickOdVariant(`${seed}|hm-env-hd`, [
          `最能讓你悄悄回血的充電元素是【${xiStr}】，搭配人類圖「${hdEnv}」的空間氛圍，待在合拍的場域與人群裡，不必咬牙硬撐也能交出好表現。`,
          `對你而言，【${xiStr}】就像專屬的日常補給站；當生活與工作靠近「${hdEnv}」這樣的環境節奏時，思緒會明顯清晰許多，做事也更從容。`,
          `想讓自己越做越順，多親近【${xiStr}】特質的人事物，並善用人類圖「${hdEnv}」的場域能量——選對環境，往往比拼命加班更能放大你的優勢。`,
          `當你覺得狀態有點卡頓時，不妨回到【${xiStr}】的滋養節奏，並替自己安排靠近「${hdEnv}」的工作或休息空間，專注力與靈感很快就會歸位。`,
        ])
      : pickOdVariant(`${seed}|hm-env-std`, [
          `【${xiStr}】是你的專屬充電來源，配合人類圖「${hdStrategy}」的啟動步調，先把身心狀態養順再出手，會比勉強硬衝省力得多。`,
          `日常多為自己引入【${xiStr}】的滋養元素，並尊重「${hdStrategy}」的節奏——當內在電量充足時，你原本的天賦自然會發光。`,
          `想在忙碌裡保持好狀態，記得把【${xiStr}】放進日常習慣裡，搭配「${hdStrategy}」的步調推進，你會發現很多難題其實不必硬扛。`,
          `對你來說，最好的省力配方就是【${xiStr}】加上「${hdStrategy}」：先照顧好自己的能量節律，機會靠近時就能穩穩接住。`,
        ])
  );

  const lowDimClause =
    lowestDimName && typeof lowestDimScore === "number"
      ? `；尤其在「${lowestDimName}（${Math.round(lowestDimScore)}分）」這塊，疲累時較容易出現自我懷疑或誤判，提早設好停損線會安心許多`
      : "";
  const dampedClause = isDamped
    ? " 目前盤面已啟動穩盤節奏提醒，這段期間優先守好作息、心情與現金流，比急著衝刺更值得。"
    : "";

  const boundaryCopy = sanitizeOdZh(
    pickOdVariant(`${seed}|hm-bound`, [
      `當心裡浮現「${hdNotSelf}」的感覺，多半代表最近委屈自己太久、偏離原本的步調了${lowDimClause}。這時請允許自己先按暫停，避開容易消耗你的【${jiStr}】情境，等體力與情緒回穩再做決定。${dampedClause}`,
      `「${hdNotSelf}」其實是身體與內心給你的溫柔提醒，告訴你近期負荷偏高或太配合外界節奏${lowDimClause}。卡關時不必責怪自己，先遠離【${jiStr}】相關的高耗損場景，好好睡一覺再回來處理會順得多。${dampedClause}`,
      `一旦察覺「${hdNotSelf}」反覆冒出來，就表示這陣子透支了原本的餘裕${lowDimClause}。別在心累時勉強做承諾，暫時抽離讓你緊繃的【${jiStr}】環境，把主導權慢慢收回到自己手上。${dampedClause}`,
      `每個人都有容易疲憊的臨界點，你的訊號往往表現為「${hdNotSelf}」${lowDimClause}。遇到這類時刻，先替自己減壓、減少接觸【${jiStr}】帶來的雜訊，狀態回溫後自然能看清下一步。${dampedClause}`,
    ])
  );

  const alignedCopy =
    mostAlignedName && typeof mostAlignedEast === "number" && typeof mostAlignedWest === "number"
      ? sanitizeOdZh(
          pickOdVariant(`${seed}|hm-align`, [
            `「${mostAlignedName}」在東西方體系裡高度呼應（東 ${Math.round(mostAlignedEast)} vs 西 ${Math.round(mostAlignedWest)}，差僅 ${alignedGap ?? 0} 分），是你值得長線信任的安心強項。`,
            `東西五脈在「${mostAlignedName}」達成漂亮共識（東 ${Math.round(mostAlignedEast)} vs 西 ${Math.round(mostAlignedWest)}，差 ${alignedGap ?? 0} 分），把主力資源放在這塊最容易建立成就感。`,
            `「${mostAlignedName}」獲得東西方雙重印證（東 ${Math.round(mostAlignedEast)} vs 西 ${Math.round(mostAlignedWest)}，僅差 ${alignedGap ?? 0} 分），屬於你越經營越穩固的核心底氣。`,
          ])
        )
      : undefined;

  const divergentCopy =
    mostDivergentName && typeof mostDivergentEast === "number" && typeof mostDivergentWest === "number"
      ? sanitizeOdZh(
          pickOdVariant(`${seed}|hm-div`, [
            `「${mostDivergentName}」呈現較明顯的東西視角差異（東 ${Math.round(mostDivergentEast)} vs 西 ${Math.round(mostDivergentWest)}，差 ${divergentGap ?? 0} 分）——外在現實條件與內心真實渴望常在這裡對話，也是你長出成熟彈性的修煉點。`,
            `東西體系在「${mostDivergentName}」出現張力（東 ${Math.round(mostDivergentEast)} vs 西 ${Math.round(mostDivergentWest)}，差 ${divergentGap ?? 0} 分），代表你在這領域同時懷抱兩種需求；接納這份拉扯，反而能走出獨一無二的平衡。`,
            `「${mostDivergentName}」的東西落差較大（東 ${Math.round(mostDivergentEast)} vs 西 ${Math.round(mostDivergentWest)}，差 ${divergentGap ?? 0} 分），提醒你在這裡兼顧務實結構與內心感受，就能把原本的糾結轉成成長養分。`,
          ])
        )
      : undefined;

  const philosophyNote = pickOdVariant(`${seed}|hm-phil`, [
    "命盤描繪的是天生傾向與情緒慣性，從來沒有寫死的結局；看懂東西體系的共鳴與張力，就能更溫柔、也更有意識地替自己做選擇。",
    "每一組星象與干支都在替你標記地形與風向，真正握著方向盤的人始終是你——順風時放心施展，逆風時懂得照顧自己。",
    "讀盤的意義在於更理解自己，減少無謂的自我內耗；當你知道什麼讓自己發光、什麼讓自己疲累，生活自然會慢慢順起來。",
    "古典命理提供的是長期累積的觀察視角，搭配你當下的真實感受與自由意志，才能拼出最貼近自己的生活節奏。",
  ]);

  return {
    talentCopy,
    environmentCopy,
    boundaryCopy,
    alignedCopy,
    divergentCopy,
    philosophyNote,
  };
}

// ============================================================================
// 3. Plain-Language Digest (白話摘要與術語翻譯) — Accessible & Empathetic
// ============================================================================

export function composePlainLanguagePortrait(params: {
  seed: string;
  userName: string;
  dmGan: string;
  dmElement: string;
  dmStrong: boolean;
  mingStarsText: string;
  moonSign: string;
  hdStrategy: string;
}): string {
  const { seed, userName, dmGan, dmElement, dmStrong, mingStarsText, moonSign, hdStrategy } = params;
  if (dmStrong) {
    return sanitizeOdZh(
      pickOdVariant(`${seed}|pl-who-s`, [
        `${userName}天生帶有「主見鮮明、內在能量充沛」的${dmGan}${dmElement}底盤，外在做事展現${mingStarsText}的俐落風格，內心則像月亮${moonSign}般重視踏實的安全感；最省力的起步方式是「${hdStrategy}」。`,
        `對${userName}來說，${dmGan}${dmElement}賦予你很強的自主推進力，搭配紫微${mingStarsText}的處事氣場與月亮${moonSign}的細膩內在，只要順著「${hdStrategy}」展開節奏，就能把熱情穩定化為成果。`,
        `${userName}屬於底氣紮實的${dmGan}${dmElement}結構，面對挑戰習慣靠自己開路（帶著${mingStarsText}的鮮明特質），私下卻有著月亮${moonSign}需要被理解與安頓的柔軟面；記得讓「${hdStrategy}」替你導航。`,
        `${userName}的盤面結合了${dmGan}${dmElement}的果斷動能與${mingStarsText}的行動色調，同時在月亮${moonSign}裡藏著對安心歸屬的重視；依循「${hdStrategy}」出手，能讓實力發揮得更從容。`,
      ])
    );
  }
  return sanitizeOdZh(
    pickOdVariant(`${seed}|pl-who-w`, [
      `${userName}天生屬於「心思細膩、善於觀察與借力」的${dmGan}${dmElement}底盤，外在處事帶著${mingStarsText}的獨特氣韻，內心情緒像月亮${moonSign}一樣重視安全與共鳴；最省力的啟動開關是「${hdStrategy}」。`,
      `${userName}的${dmGan}${dmElement}結構天生精巧敏銳，結合紫微${mingStarsText}的處事風格與月亮${moonSign}的細緻感知力，很擅長透過好夥伴與好方法放大成果；順著「${hdStrategy}」走最不容易內耗。`,
      `對${userName}而言，${dmGan}${dmElement}帶來高度的彈性與策略思維，外在呈現${mingStarsText}的細膩質地，內在則以月亮${moonSign}守護心理安全界線；把「${hdStrategy}」當作日常節拍器，會走得格外順心。`,
      `${userName}擁有${dmGan}${dmElement}的溫潤洞察力與${mingStarsText}的處事靈氣，內心如同月亮${moonSign}般看重真誠與安定；不必逼自己單打獨鬥，循著「${hdStrategy}」善用資源最能展現光芒。`,
    ])
  );
}

export function composePacingCalibrationCopy(params: {
  seed: string;
  isDamped: boolean;
  dampingFactor: number;
  pressureFlags: string[];
  peakMonthStr: string;
}): {
  modeLabel: string;
  headline: string;
  plainAdvice: string;
  tierNote: string;
} {
  const { seed, isDamped, dampingFactor, pressureFlags, peakMonthStr } = params;
  const pct = Math.round(dampingFactor * 100);
  const flagsStr = pressureFlags.slice(0, 2).join("、") || "多重節奏負荷";

  if (isDamped) {
    return {
      modeLabel: "溫和穩盤模式（已啟動保護提醒）",
      headline: `本命承載餘裕（證據） ${pct}%｜先顧好身心與現金流，小步前進更安心`,
      plainAdvice: sanitizeOdZh(
        pickOdVariant(`${seed}|pace-damp`, [
          `盤面觀察到你這段期間同時承載了幾股壓力（${flagsStr}），因此我們主動替你收斂了過於激進的冒險建議。這段時間先穩住日常收入與睡眠節律，用小步試水溫取代孤注一擲，反而能把主動權握得更牢。`,
          `目前底盤同時面對「${flagsStr}」帶來的消耗，系統已自動切換為保護視角。適度放慢腳步能替自己留出寶貴的轉圜與回血空間，重大財務或職涯變動建議分階段驗證，別讓一時緊繃推著自己做決定。`,
          `考量你近期承受著「${flagsStr}」的隱性負荷，現階段最體貼自己的做法是先把基本盤護穩、拒絕過載承諾；把力氣留在確定性高的日常累積，等餘裕回升後再加速會輕鬆得多。`,
        ])
      ),
      tierNote:
        "推演權重以八字與紫微為 65% 主結構、西洋星盤與人類圖為 25% 行為校準、其餘輔助體系限縮於 10% 內，確保建議貼近真實體質。",
    };
  }

  return {
    modeLabel: "順勢推進模式（底盤餘裕充足）",
    headline: `本命承載餘裕（證據） ${pct}%｜結構穩定，可依節奏大方推進`,
    plainAdvice: sanitizeOdZh(
      pickOdVariant(`${seed}|pace-go`, [
        `你的日主底盤與整體承載力都在健康區間，沒有明顯的過載訊號。把握 ${peakMonthStr} 等順風月份大方推進重要計畫，平時維持基本的儲蓄與作息界線即可。`,
        `盤面顯示你目前的身心與結構餘裕相當不錯，足以承接有挑戰性的目標。在 ${peakMonthStr} 順勢啟動關鍵提案或合作，同時保留適度休息空檔，成果會非常紮實。`,
        `現階段底盤穩健、沒有多重硬沖拉扯，很適合把腦中構思已久的想法落地驗證。鎖定 ${peakMonthStr} 集中發力，穩步推進就能看見清楚進展。`,
      ])
    ),
    tierNote:
      "推演權重以八字與紫微為 65% 主結構、西洋星盤與人類圖為 25% 行為校準、其餘輔助體系限縮於 10% 內，確保建議貼近真實體質。",
  };
}

export function composePlainJargonTranslations(params: {
  seed: string;
  dmGan: string;
  dmElement: string;
  dmStrengthLabel: string;
  dmStrengthScore: number;
  dmStrong: boolean;
  xiYong: string[];
  jiShen: string[];
  xiMetaphor: string;
  xiRecharge: string;
  jiDrain: string;
  targetYear: number;
  annualGZ: string;
  annualGanTenGod: string;
  collisionSeverity: number;
  collisionBadge: string;
  collisionTrigger: string;
  annualScene: string;
  annualAdvice: string;
  topOverlayPalace?: string;
  topOverlaySeverity?: string;
  yearlyPalace: string;
  pressureScore: number;
}): PlainJargonTranslation[] {
  const {
    seed,
    dmGan,
    dmElement,
    dmStrengthLabel,
    dmStrengthScore,
    dmStrong,
    xiYong,
    jiShen,
    xiMetaphor,
    xiRecharge,
    jiDrain,
    targetYear,
    annualGZ,
    annualGanTenGod,
    collisionSeverity,
    collisionBadge,
    collisionTrigger,
    annualScene,
    annualAdvice,
    topOverlayPalace,
    topOverlaySeverity,
    yearlyPalace,
    pressureScore,
  } = params;

  return [
    {
      key: "dayMaster",
      label: "日主強弱（內在能量型態）",
      yourChartValue: `${dmGan}${dmElement}日主・${dmStrengthLabel}（${dmStrengthScore}分）`,
      plainMeaning: dmStrong
        ? pickOdVariant(`${seed}|jg-dm-s`, [
            `「${dmStrengthLabel}」代表你的內在主見清晰、抗壓底氣厚實，習慣自己掌舵開路；唯一要留意的是狀態太滿時容易求快，適時聽進旁人建議會更圓融。`,
            `白話來說，「${dmStrengthLabel}」就像馬力充沛的引擎，遇到困難敢自己扛起責任；只要記得替充沛動能找到明確出口，就不容易在瑣事裡消耗脾氣。`,
            `「${dmStrengthLabel}」意味著你天生很有想法與執行魄力，不容易隨波逐流；把這份韌性用在真正值得深耕的長線目標上，最能發揮價值。`,
          ])
        : pickOdVariant(`${seed}|jg-dm-w`, [
            `「${dmStrengthLabel}」完全與運氣好壞無關，它代表你像精密靈敏的儀器，特別擅長借重團隊、好工具與好方法來放大成果，最不需要逼自己獨自硬扛。`,
            `白話來說，「${dmStrengthLabel}」顯示你的感受力與策略嗅覺非常細膩；懂得善用合作分工、保護好自己的電量，你的表現往往比蠻力衝刺更出色。`,
            `「${dmStrengthLabel}」強調的是以巧取勝與高度協作力——你對環境氛圍很敏銳，選對並肩作戰的夥伴與舒服的節奏，實力就能加倍釋放。`,
          ]),
      dailyTip: dmStrong
        ? pickOdVariant(`${seed}|jg-dmt-s`, [
            "把充沛精力集中投在具體作品與長期專案上，少在無關緊要的小事上爭輸贏。",
            "重大決定前多問一位信任夥伴的反面意見，能讓你的果斷更具勝率。",
          ])
        : pickOdVariant(`${seed}|jg-dmt-w`, [
            "遇到大任務先拆成小里程碑或找人分工，睡飽吃好就能維持極佳判斷力。",
            "替每天保留一段不被打擾的獨處回血時間，能讓你的細膩專注力持久運作。",
          ]),
    },
    {
      key: "xiYong",
      label: "喜用與忌神（充電來源 vs 耗電場景）",
      yourChartValue: `喜用【${xiYong.join("、")}】｜忌【${jiShen.join("、")}】`,
      plainMeaning: pickOdVariant(`${seed}|jg-xy`, [
        `「喜用神」就像讓你越做越順手的充電模式（偏向${xiMetaphor}）；「忌神」則是待久了容易覺得心累卡關的耗電場景（${jiDrain}）。`,
        `把五行翻成日常體感：多接觸「喜用神」對應的節奏（${xiMetaphor}）會讓你思路清明；一旦過度陷入「忌神」情境（${jiDrain}），就容易產生煩躁或無力感。`,
        `「喜用神」是替這張盤調溫補氣的良方（偏向${xiMetaphor}），「忌神」則提醒你哪些高耗損模式（${jiDrain}）值得提早設好界線。`,
      ]),
      dailyTip: `日常多安排「${xiRecharge}」來幫自己充電；若突然覺得提不起勁，先溫和檢查是否不小心掉進「${jiDrain}」。`,
    },
    {
      key: "annualCollision",
      label: "流年變動（今年哪裡最有感）",
      yourChartValue:
        collisionSeverity >= 2
          ? `${targetYear} ${annualGZ}・${collisionBadge}（${collisionTrigger}）`
          : `${targetYear} ${annualGZ}・${annualGanTenGod}平順推進`,
      plainMeaning:
        collisionSeverity >= 2
          ? pickOdVariant(`${seed}|jg-col-h`, [
              `「${collisionBadge}」白話就是時間推了原本靜止的節奏一把（古稱沖、刑、伏吟），把早該調整的議題帶到眼前；它像一場溫和或直接的提醒，幫你順勢更新生活配置。`,
              `出現「${collisionBadge}」代表今年外在環境會帶來較明顯的換檔訊號，讓你更清楚看見哪些舊習慣該汰換——主動調整通常會比被動等待輕鬆許多。`,
            ])
          : pickOdVariant(`${seed}|jg-col-l`, [
              "今年流年與本命盤互動溫和，外界較少突如其來的劇烈變數逼你改道，生活節奏的主動權穩穩握在你手裡。",
              "這一年少了突發硬沖干擾，你可以按照自己舒服的步調規劃目標，把心力專注在真正想完成的事情上。",
            ]),
      dailyTip: `今年的核心焦點圍繞「${annualScene}」，實作上把握一個原則：${annualAdvice}。`,
    },
    {
      key: "ziweiOverlay",
      label: "紫微疊宮（今年的人生聚光燈）",
      yourChartValue: topOverlayPalace
        ? `${topOverlayPalace}・${topOverlaySeverity}`
        : `流年命宮・${yearlyPalace}（壓力 ${pressureScore}）`,
      plainMeaning: topOverlayPalace
        ? `「三代疊宮」白話就是本命、十年大運與今年流年的聚光燈剛好同時照在「${topOverlayPalace}」，所以你在這個生活面向特別有感、也最容易迎來關鍵對話或選擇。`
        : `紫微流年把今年的主舞台移到「${yearlyPalace}」，代表你這一年最常惦記、也最值得用心經營的生活重心就在這裡。`,
      dailyTip:
        topOverlaySeverity === "高壓疊忌"
          ? `在「${topOverlayPalace}」相關事務上多留一份備案、放慢拍板速度，給情緒一點沉澱空間再做決定。`
          : topOverlaySeverity === "雙祿共振"
          ? `「${topOverlayPalace}」今年機會與善意特別明顯，主動爭取資源或表達想法，回饋往往超乎預期。`
          : `把注意力溫柔聚焦在「${yearlyPalace}」的日常優化，踏實累積就能看見清楚改變。`,
    },
  ];
}

// ============================================================================
// 4. Personal Dossier (專論) — Diversified Archetype & 6-Topic Framing
// ============================================================================

export function composeMbtiStyleMapping(params: {
  seed: string;
  dominantAstroEl: string;
  hdType: string;
  dmStrong: boolean;
}): string {
  const { seed, dominantAstroEl, hdType, dmStrong } = params;
  const hdShort = hdType === "顯示生產者" ? "多線顯生" : hdType;
  if (dominantAstroEl === "火") {
    return pickOdVariant(`${seed}|mbti-f`, [
      `開創直覺行動型（偏 ENTJ / ENFP ・ ${hdShort}${dmStrong ? "強驅動" : "靈活推進"}）`,
      `願景熱能驅動型（偏 ENFP / ENTJ ・ ${hdShort}節奏）`,
      `熱情破局開拓型（偏 ENTJ / ENFP ・ ${hdShort}步調）`,
    ]);
  }
  if (dominantAstroEl === "土") {
    return pickOdVariant(`${seed}|mbti-e`, [
      `務實結構築底型（偏 ISTJ / ESTJ ・ ${hdShort}${dmStrong ? "穩控落地" : "細緻耕耘"}）`,
      `長線系統建構型（偏 ESTJ / ISTJ ・ ${hdShort}節奏）`,
      `踏實深耕定錨型（偏 ISTJ / ESTJ ・ ${hdShort}步調）`,
    ]);
  }
  if (dominantAstroEl === "風") {
    return pickOdVariant(`${seed}|mbti-a`, [
      `策略思辨連結型（偏 ENTP / INTJ ・ ${hdShort}${dmStrong ? "破框主導" : "洞見整合"}）`,
      `全局邏輯架構型（偏 INTJ / ENTP ・ ${hdShort}節奏）`,
      `靈動洞察整合型（偏 ENTP / INTJ ・ ${hdShort}步調）`,
    ]);
  }
  return pickOdVariant(`${seed}|mbti-w`, [
    `深度洞察共鳴型（偏 INFJ / INFP ・ ${hdShort}${dmStrong ? "直覺定錨" : "細膩感知"}）`,
    `靈感共情策略型（偏 INFP / INFJ ・ ${hdShort}節奏）`,
    `溫潤直覺守護型（偏 INFJ / INFP ・ ${hdShort}步調）`,
  ]);
}

export function composeCareerVerdict(params: {
  seed: string;
  patVerdict: string;
  topMonthsStr: string;
  isDamped: boolean;
  careerOverlayNote?: string;
}): string {
  const { seed, patVerdict, topMonthsStr, isDamped, careerOverlayNote } = params;
  const ov = careerOverlayNote ? `（${careerOverlayNote}）` : "";
  if (isDamped) {
    return sanitizeOdZh(
      pickOdVariant(`${seed}|car-v-d`, [
        `${patVerdict} 考量目前承載節奏，今年適合把關鍵交付與談判集中在【${topMonthsStr}】${ov}，其餘月份安心打磨本業護城河、不必勉強多線擴張。`,
        `${patVerdict} 今年職涯重質不重量，把重要提案與談薪留給【${topMonthsStr}】${ov}，平時先把可量化的實績穩穩累積起來。`,
        `${patVerdict} 順著穩盤節奏走，選擇【${topMonthsStr}】作為核心推進窗口${ov}，平常保留心力把本業口碑做深，會走得既踏實又有底氣。`,
      ])
    );
  }
  return sanitizeOdZh(
    pickOdVariant(`${seed}|car-v-g`, [
      `${patVerdict} 今年可以把談薪、轉職或新品發表優先排在【${topMonthsStr}】${ov}，其餘月份專心累積代表作。`,
      `${patVerdict} 把握【${topMonthsStr}】這幾個順風推進月主動爭取主導權與合理報價${ov}，平時穩步打磨能被看見的實績。`,
      `${patVerdict} 以【${topMonthsStr}】作為年度職涯衝刺節點${ov}，提前兩個月整理好作品集與數據成果，談判籌碼會自然拉開。`,
      `${patVerdict} 建議在【${topMonthsStr}】大方展現你的專業價值與合作誠意${ov}，其他時間則維持穩定輸出，讓好口碑替你鋪路。`,
    ])
  );
}

export function composeTopicConsensusBadge(
  topicKey: PersonalTopicReading["key"],
  crossAxisScore?: number,
  topicScore?: number
): string | undefined {
  if (typeof crossAxisScore !== "number" || typeof topicScore !== "number") return undefined;
  const diff = Math.abs(topicScore - crossAxisScore);
  if (diff <= 6) return "十脈共振同步";
  if (topicScore > crossAxisScore) return "單域潛力偏強";
  return "單域穩健提醒";
}
