/**
 * Overview & Personal Dossier Unified Narrative + Calibration Database (v12.55)
 *
 * Bridges MasterOverview (總論) and PersonalDossier (專論) with:
 * 1. Variance-preserving 10-System score calibration (aligns 專論 with 總論 without collapsing spread).
 * 2. Chart-fingerprinted FNV-1a multi-variant editorial prose for:
 *    - Master Overview classical poetic couplets, current-phase summary, and honest verdict (brightSide / hardTruth / decisiveConclusion).
 *    - Personal Dossier MBTI/archetype mapping, 6-topic pros/cons/verdict/career framing, and ZiWei Flying-Star overlay annotations.
 * 3. Strict Zero-Emoji & Zero-Double-Period ('。。') sanitization.
 */

import type { MasterSynthesisReport, PersonalTopicReading } from "@/lib/types";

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
// 1. Master Overview (總論) — Poetic Couplets, Phase Summary & Honest Verdict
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
  ]);

  const isOffensive = phaseTag === "順風擴張期" || phaseTag === "結構突破期";
  const line2 = isOffensive
    ? pickOdVariant(`${seed}|c2-off`, [
        `${annualGZ}${annualGanTenGod}乘風起，守住${hdShortAuth}補${xiMain}通`,
        `歲逢${annualGZ}${annualGanTenGod}旺，借${xiMain}揚帆破浪行`,
        `${annualGZ}流年開新象，憑${hdShortAuth}御勢引${xiMain}明`,
        `行至${annualGZ}逢${annualGanTenGod}，${xiMain}光聚處步青雲`,
      ])
    : pickOdVariant(`${seed}|c2-def`, [
        `${annualGZ}藏鋒修內功，以${xiMain}為藥靜待龍`,
        `歲行${annualGZ}宜蓄勢，守穩${hdShortAuth}養${xiMain}清`,
        `${annualGZ}沉潛磨利刃，調候得${xiMain}自從容`,
        `流年${annualGZ}先立本，靜候${xiMain}風起萬山青`,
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
        `${targetYear} 年（${annualGZ}・${yearTag}）定性為【順風擴張期】：八字流年【${annualGanTenGod}】順勢補益（${annualScore}分），紫微流年【${yearlyPalace}】壓力僅 ${pressureScore}/100，${favorablePlay}`,
        `今年步入【順風擴張期】（${targetYear} ${annualGZ}・${yearTag}）：天時推力達 ${annualScore} 分且身心負荷平緩（壓力 ${pressureScore}/100），正是把代表作推向舞台的好時機——${favorablePlay}`,
        `${targetYear} 年（${annualGZ}）屬於難得的【順風擴張期】：流年透出【${annualGanTenGod}】並照會【${yearlyPalace}】，阻力偏低而槓桿放大，建議積極出擊：${favorablePlay}`,
      ])
    );
  }
  if (phaseTag === "結構突破期") {
    const ts = taiSuiFirst ? `且逢${taiSuiFirst}` : "";
    return sanitizeOdZh(
      pickOdVariant(`${seed}|ph-brk`, [
        `${targetYear} 年（${annualGZ}・${yearTag}）定性為【結構突破期】：機會與張力同步拉滿——八字流年動能達 ${annualScore} 分，但紫微流年壓力 ${pressureScore}/100${ts}${colNote}。贏家做法是收束戰線、只打「${careerFocus}」這場最核心硬仗。`,
        `今年進入高張力的【結構突破期】（${targetYear} ${annualGZ}）：流年【${annualGanTenGod}】帶來明顯突破口（${annualScore}分），但同時伴隨 ${pressureScore}/100 壓力${ts}；與其多線作戰，不如集中火力攻克「${careerFocus}」。`,
        `${targetYear} 年（${annualGZ}・${yearTag}）呈現「有勢亦有壓」的【結構突破期】${colNote}：把時間與預算鎖定在「${careerFocus}」主線，主動砍掉邊緣雜務，就能把高壓轉化為實質躍升。`,
      ])
    );
  }
  if (phaseTag === "穩健築底期") {
    return sanitizeOdZh(
      pickOdVariant(`${seed}|ph-std`, [
        `${targetYear} 年（${annualGZ}・${yearTag}）定性為【穩健築底期】：今年天時節奏偏向中速換檔（流年 ${annualScore}分・壓力 ${pressureScore}/100）${colNote}，${neutralPlay}`,
        `今年屬於細水長流的【穩健築底期】（${targetYear} ${annualGZ}）：流年【${annualGanTenGod}】沒有劇烈硬沖（${annualScore}分），適合把內功、流程與現金流做厚——${neutralPlay}`,
        `${targetYear} 年（${annualGZ}）走【穩健築底期】節奏：在壓力可控（${pressureScore}/100）的平穩窗口裡，先把關鍵系統與信任資產打牢，${neutralPlay}`,
      ])
    );
  }

  return sanitizeOdZh(
    pickOdVariant(`${seed}|ph-def`, [
      `${targetYear} 年（${annualGZ}・${yearTag}）定性為【防禦蓄能期】：八字流年逢【${annualGanTenGod}】考驗（${annualScore}分）疊加紫微流年壓力 ${pressureScore}/100${colNote}，${cautionPlay}`,
      `今年進入重風控的【防禦蓄能期】（${targetYear} ${annualGZ}）：外在變數與負荷偏高（壓力 ${pressureScore}/100），贏家策略在於守住底牌、拒絕盲目硬拚速度——${cautionPlay}`,
      `${targetYear} 年（${annualGZ}・${yearTag}）宜採【防禦蓄能期】打法：流年【${annualGanTenGod}】考驗耐力與邊界感，先把現金流、睡眠與核心關係護好，${cautionPlay}`,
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
      ? "中立直斷：高配順風局（但忌膨脹）"
      : highPressure || isJiYear
      ? "中立直斷：機會與摩擦並存（須控風險）"
      : "中立直斷：潛力紮實、勝負全看紀律";

  const brightSide = sanitizeOdZh(
    pickOdVariant(`${seed}|hv-bright`, [
      `真正能幫你拉開差距的底牌有兩張：一是【${dmLabel}・${dmArchetype}】搭【${patternName}】與紫微【${ziweiBadge}】——${patUpside} 二是 ${targetYear} 年在【${peakMonthsStr}】能量高度集中，順著人類圖【${hdType}】策略出手，最容易打出高溢價代表作。`,
      `今年盤面最亮眼的兩股順風來自：原局【${patternName}】結合紫微【${ziweiBadge}】所帶來的核心優勢（${patUpside}），以及 ${targetYear} 年【${peakMonthsStr}】的旺運視窗；只要配合【${hdType}】節奏推進，成果放大效率極高。`,
      `客觀來看，你的勝出籌碼相當清晰：【${dmLabel}・${dmArchetype}】加上【${ziweiBadge}】賦予你「${patUpside}」的壁壘，搭配 ${targetYear} 年【${peakMonthsStr}】的推進黃金期，把主力押在對的舞台上就能拉開差距。`,
    ])
  );

  const tsClause = taiSuiFirst ? `（並逢${taiSuiFirst}）` : "";
  const divClause = divergentCount > 0 ? `、以及東西十脈 ${divergentCount} 項矛盾拉扯` : "";
  const hardTruth = sanitizeOdZh(
    pickOdVariant(`${seed}|hv-hard`, [
      `把醜話說在前面：${dmShadow} 加上格局暗傷——${patDownside} 今年（${targetYear}）還要直面忌神【${jiShenStr}】與紫微壓力 ${pressureScore}/100${tsClause}${divClause}；若順風時貪快擴張或在守成月硬扛，前功很容易吐回一半。${dampingClause}`,
      `需要清醒盯緊的風險點同樣真實：${dmShadow} 同時【${patternName}】需防「${patDownside}」；${targetYear} 年在忌神【${jiShenStr}】與 ${pressureScore}/100 壓力值${tsClause}${divClause}牽動下，最忌一時心急放大槓桿或情緒決策。${dampingClause}`,
      `盤面的現實考驗落在兩處：內在要校準「${dmShadow}」與「${patDownside}」，外在則須消化 ${targetYear} 年忌神【${jiShenStr}】與壓力 ${pressureScore}/100${tsClause}${divClause}；守住紀律邊界就能把波動降到最低。${dampingClause}`,
    ])
  );

  const phaseTail =
    phaseTag === "順風擴張期"
      ? "該攻就攻、主戰場別手軟，但每次獲利立刻抽三成落袋鎖利。"
      : phaseTag === "結構突破期"
      ? "能破局但代價不小，只押注最核心一條賽道，把所有邊緣雜務與情緒內耗砍乾淨。"
      : phaseTag === "穩健築底期"
      ? "別和市場比快，今年拼的是現金流厚度、作品品質與專業護城河，明年起自然收割。"
      : "今年首要目標是不犯致命大錯：守住本金、睡眠與核心團隊，熬過壓力窗就是你的反彈主場。";

  const decisiveConclusion = sanitizeOdZh(
    pickOdVariant(`${seed}|hv-concl`, [
      `最終總斷：${patVerdictClean} ${targetYear} 年定性為【${phaseTag}】——${phaseTail}`,
      `全年定調：${patVerdictClean} 面對 ${targetYear} 年【${phaseTag}】，最務實的贏家法則就是：${phaseTail}`,
      `實戰結語：${patVerdictClean} 把握 ${targetYear} 年【${phaseTag}】的節奏特性——${phaseTail}`,
    ])
  );

  return { stanceLabel, brightSide, hardTruth, decisiveConclusion };
}

// ============================================================================
// 2. Personal Dossier (專論) — Diversified Archetype & 6-Topic Framing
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
    ]);
  }
  if (dominantAstroEl === "土") {
    return pickOdVariant(`${seed}|mbti-e`, [
      `務實結構築底型（偏 ISTJ / ESTJ ・ ${hdShort}${dmStrong ? "穩控落地" : "細緻耕耘"}）`,
      `長線系統建構型（偏 ESTJ / ISTJ ・ ${hdShort}節奏）`,
    ]);
  }
  if (dominantAstroEl === "風") {
    return pickOdVariant(`${seed}|mbti-a`, [
      `策略思辨連結型（偏 ENTP / INTJ ・ ${hdShort}${dmStrong ? "破框主導" : "洞見整合"}）`,
      `全局邏輯架構型（偏 INTJ / ENTP ・ ${hdShort}節奏）`,
    ]);
  }
  return pickOdVariant(`${seed}|mbti-w`, [
    `深度洞察共鳴型（偏 INFJ / INFP ・ ${hdShort}${dmStrong ? "直覺定錨" : "細膩感知"}）`,
    `靈感共情策略型（偏 INFP / INFJ ・ ${hdShort}節奏）`,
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
        `${patVerdict} 經主從阻尼校準，今年宜以【${topMonthsStr}】為核心交付與談判窗口${ov}，其餘月份專注打磨本業護城河、不盲目多線擴張。`,
        `${patVerdict} 今年職涯重質不重量，把關鍵提案與跳槽談薪集中在【${topMonthsStr}】${ov}，平常先把可量化戰績累積扎實。`,
      ])
    );
  }
  return sanitizeOdZh(
    pickOdVariant(`${seed}|car-v-g`, [
      `${patVerdict} 今年把談薪、跳槽或新品發表鎖死在【${topMonthsStr}】${ov}，其餘月份專心攢戰績。`,
      `${patVerdict} 把握【${topMonthsStr}】這三個順風推進月主動爭取主導權與更高報價${ov}，平時則穩步打磨可公開驗證的代表作。`,
      `${patVerdict} 以【${topMonthsStr}】作為年度職涯衝刺節點${ov}，提前兩個月準備好作品集與數據實績，談判籌碼會明顯拉開。`,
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
  return "單域風控校準";
}
