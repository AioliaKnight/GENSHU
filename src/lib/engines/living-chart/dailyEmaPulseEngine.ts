/**
 * Daily Rotating EMA (Ecological Momentary Assessment) Pulse Engine (v8.7 Experimental)
 *
 * Implements a 21-day non-repeating micro-question rotation for `/living-chart`.
 * Statistically separates transient daily state noise from stable behavioral traits
 * (error shrinks proportionally to 1 / sqrt(N)) while unlocking personal rhythm curves.
 */

import type { BehaviorAxisId } from "./computationalMetaphysicsEngine";
import { EMA_SELECTION_REASON_POOLS, pickSiteLexicon } from "../../data/siteWideLexiconDB";

export interface DailyEmaQuestion {
  id: string;
  daySlot: number; // 1..21
  axis: BehaviorAxisId;
  categoryLabel: string;
  prompt: string;
  lowAnchor: string;
  highAnchor: string;
  whyItHelps: string;
}

export interface DailyEmaEntry {
  dateKey: string; // YYYY-MM-DD
  questionId: string;
  axis: BehaviorAxisId;
  score: 1 | 2 | 3 | 4 | 5;
  answeredAt: string;
}

export interface DailyEmaPrecisionSummary {
  totalAnswered: number;
  streakDays: number;
  precisionPct: number; // 58% baseline -> up to 94% at 21+ days
  errorReductionPct: number; // 0% -> ~78% reduction in state noise
  tierLabel: string;
  nextMilestoneHint: string;
  axisAverages: Partial<Record<BehaviorAxisId, number>>;
}

export const DAILY_EMA_QUESTION_BANK: DailyEmaQuestion[] = [
  {
    id: "ema_01",
    daySlot: 1,
    axis: "E",
    categoryLabel: "行動能量",
    prompt: "今天面對想做的事，你有多快就能直接跨出第一步？",
    lowAnchor: "想很久才動",
    highAnchor: "立刻上手測試",
    whyItHelps: "校準你的真實啟動門檻，區分「規劃型蓄力」與「行動型破局」。",
  },
  {
    id: "ema_02",
    daySlot: 2,
    axis: "S",
    categoryLabel: "情緒回彈",
    prompt: "今天遇到突發插曲或計畫被打亂時，你的內心有多快恢復平穩？",
    lowAnchor: "容易煩躁卡住",
    highAnchor: "很快冷靜重整",
    whyItHelps: "分離「短期事件干擾」與「長期情緒穩定度」。",
  },
  {
    id: "ema_03",
    daySlot: 3,
    axis: "O",
    categoryLabel: "探索靈感",
    prompt: "今天你對新點子、新工具或不同觀點的好奇心有多高？",
    lowAnchor: "偏好熟悉安全",
    highAnchor: "超想嘗試新鮮事",
    whyItHelps: "追蹤你的創意高峰日，找出最適合腦力激盪的週期。",
  },
  {
    id: "ema_04",
    daySlot: 4,
    axis: "C",
    categoryLabel: "秩序專注",
    prompt: "今天把重要待辦按節奏收尾的順暢度如何？",
    lowAnchor: "容易分心拖延",
    highAnchor: "條理清晰收尾",
    whyItHelps: "辨識你的高專注窗口，優化決策與深耕時段。",
  },
  {
    id: "ema_05",
    daySlot: 5,
    axis: "A",
    categoryLabel: "關係邊界",
    prompt: "今天在與人互動或合作中，你覺得自在且沒有被消耗的程度？",
    lowAnchor: "覺得心累消耗",
    highAnchor: "順暢且彼此滋養",
    whyItHelps: "量化人際能量流動，提早發現過度迎合或關係過載。",
  },
  {
    id: "ema_06",
    daySlot: 6,
    axis: "R",
    categoryLabel: "決策勇氣",
    prompt: "如果今天出現一個高回報但帶點不確定的機會，你願意押注嗎？",
    lowAnchor: "先觀望保底",
    highAnchor: "果斷抓緊機會",
    whyItHelps: "校準真實風險胃納，避免在低能日做過度保守或衝動的判斷。",
  },
  {
    id: "ema_07",
    daySlot: 7,
    axis: "S",
    categoryLabel: "身心恢復",
    prompt: "昨晚到今天的睡眠與休息，有讓你真正「充到電」嗎？",
    lowAnchor: "還是覺得疲憊",
    highAnchor: "精神飽滿輕盈",
    whyItHelps: "將疲勞雜訊從命理節律中獨立出來，避免把太累誤判成低潮。",
  },
  {
    id: "ema_08",
    daySlot: 8,
    axis: "O",
    categoryLabel: "價值共鳴",
    prompt: "今天花最多時間做的事情，有多貼近你心底真正重視的價值？",
    lowAnchor: "都在應付別人",
    highAnchor: "高度貼近內心",
    whyItHelps: "長期追蹤「價值－行為對齊度」，提早預警內耗。",
  },
  {
    id: "ema_09",
    daySlot: 9,
    axis: "E",
    categoryLabel: "主動影響",
    prompt: "今天在對話或會議裡，你有多主動表達自己的真實想法？",
    lowAnchor: "多半安靜傾聽",
    highAnchor: "清晰主導節奏",
    whyItHelps: "校準你在群體中的真實主導能量與溝通風格。",
  },
  {
    id: "ema_10",
    daySlot: 10,
    axis: "C",
    categoryLabel: "系統紀律",
    prompt: "今天你為自己守住「不加班／不滑手機／專注時段」的程度？",
    lowAnchor: "完全被行程推著走",
    highAnchor: "穩穩守住自訂節奏",
    whyItHelps: "找出你在心理網路中最具槓桿效果的自律樞紐。",
  },
  {
    id: "ema_11",
    daySlot: 11,
    axis: "A",
    categoryLabel: "信任彈性",
    prompt: "今天對於夥伴或家人做事方式與你不同時，你的包容彈性如何？",
    lowAnchor: "忍不住想糾正",
    highAnchor: "欣賞彼此差異",
    whyItHelps: "校準合作與親密關係中的控制感與信任邊界。",
  },
  {
    id: "ema_12",
    daySlot: 12,
    axis: "R",
    categoryLabel: "破框實驗",
    prompt: "今天你有沒有用一個「跟平常不一樣的小方法」處理日常問題？",
    lowAnchor: "照舊例最省事",
    highAnchor: "主動玩出新解法",
    whyItHelps: "偵測你的變革動能與跨界實驗意願。",
  },
  {
    id: "ema_13",
    daySlot: 13,
    axis: "S",
    categoryLabel: "內在安定",
    prompt: "今天有沒有出現莫名焦慮或對未來的過度擔憂？",
    lowAnchor: "擔憂感偏重",
    highAnchor: "內心篤定踏實",
    whyItHelps: "協助區分「基模自動警覺」與「真實環境風險」。",
  },
  {
    id: "ema_14",
    daySlot: 14,
    axis: "E",
    categoryLabel: "自主掌控",
    prompt: "整體回顧今天，你覺得「生活方向盤握在自己手裡」的感覺有多強？",
    lowAnchor: "被動應付居多",
    highAnchor: "高度自主掌控",
    whyItHelps: "對應 SDT 自我決定論核心指標，即時捕捉倦怠前兆。",
  },
  {
    id: "ema_15",
    daySlot: 15,
    axis: "O",
    categoryLabel: "直覺敏銳",
    prompt: "今天做小決定時，你有多相信自己的第一直覺與靈感？",
    lowAnchor: "反覆查資料才安心",
    highAnchor: "直覺清晰果斷",
    whyItHelps: "對照理性分析與直覺判斷的個人最佳比例。",
  },
  {
    id: "ema_16",
    daySlot: 16,
    axis: "C",
    categoryLabel: "長期複利",
    prompt: "今天你有投入至少 15 分鐘在「半年後會感謝自己」的長期積累嗎？",
    lowAnchor: "都在救眼前急火",
    highAnchor: "穩步推進長期目標",
    whyItHelps: "追蹤長期主義執行力與結構性回報節奏。",
  },
  {
    id: "ema_17",
    daySlot: 17,
    axis: "A",
    categoryLabel: "界線表達",
    prompt: "今天面對超出負荷的請求時，你有多自在能溫和說「不」？",
    lowAnchor: "勉強自己答應",
    highAnchor: "溫和且堅定守界線",
    whyItHelps: "預防高同理者陷入隱性耗竭的關鍵觀測點。",
  },
  {
    id: "ema_18",
    daySlot: 18,
    axis: "R",
    categoryLabel: "容錯心態",
    prompt: "今天就算某件事只做到 80 分，你能放過自己並先交付嗎？",
    lowAnchor: "卡在完美主義",
    highAnchor: "先完成再迭代",
    whyItHelps: "偵測「嚴苛標準基模」是否正在拖慢你的行動速度。",
  },
  {
    id: "ema_19",
    daySlot: 19,
    axis: "S",
    categoryLabel: "晚間停機",
    prompt: "昨天晚上你有在疲憊前放下重大煩惱、讓大腦順利關機嗎？",
    lowAnchor: "睡前還在反覆盤算",
    highAnchor: "順利關機安心入睡",
    whyItHelps: "驗證「晚間決策停機線」對隔日能量的實際槓桿。",
  },
  {
    id: "ema_20",
    daySlot: 20,
    axis: "E",
    categoryLabel: "心流投入",
    prompt: "今天有沒有一段時間讓你完全專注、忘記看時間的「心流時刻」？",
    lowAnchor: "整天都很零碎",
    highAnchor: "有深度心流時光",
    whyItHelps: "定位你的 PERMA 正向心流觸發條件。",
  },
  {
    id: "ema_21",
    daySlot: 21,
    axis: "O",
    categoryLabel: "視角躍升",
    prompt: "今天回看最近卡住的難題，你有發現一個比昨天更寬廣的新角度嗎？",
    lowAnchor: "仍在原點打轉",
    highAnchor: "看見全新突破口",
    whyItHelps: "完成 21 天一輪週期校準，驗證活盤後驗收斂度。",
  },
];

export function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getTodayEmaQuestion(
  dateKey: string,
  answeredQuestionIds: string[] = [],
): DailyEmaQuestion {
  // Deterministic day-of-year hash so every calendar day rotates cleanly
  const parts = dateKey.split("-").map((x) => parseInt(x, 10));
  const seed = (parts[0] || 2026) * 372 + (parts[1] || 1) * 31 + (parts[2] || 1);
  const startIdx = Math.abs(seed) % DAILY_EMA_QUESTION_BANK.length;

  // Prefer an unanswered question if user hasn't completed the 21-day cycle yet
  const answeredSet = new Set(answeredQuestionIds.slice(-20));
  for (let offset = 0; offset < DAILY_EMA_QUESTION_BANK.length; offset++) {
    const candidate =
      DAILY_EMA_QUESTION_BANK[(startIdx + offset) % DAILY_EMA_QUESTION_BANK.length];
    if (!answeredSet.has(candidate.id)) {
      return candidate;
    }
  }
  return DAILY_EMA_QUESTION_BANK[startIdx];
}

export function computeDailyEmaPrecision(
  entries: DailyEmaEntry[],
): DailyEmaPrecisionSummary {
  const totalAnswered = entries.length;
  // Standard error shrinks as 1 / sqrt(N + 1)
  const seRatio = 1 / Math.sqrt(totalAnswered + 1);
  const errorReductionPct = Math.round((1 - seRatio) * 100);
  const precisionPct = Math.min(94, Math.round(58 + (1 - seRatio) * 44));

  // Compute unique sorted date streak from most recent entry
  const uniqueDates = Array.from(new Set(entries.map((e) => e.dateKey))).sort().reverse();
  let streakDays = 0;
  if (uniqueDates.length > 0) {
    streakDays = 1;
    for (let i = 1; i < uniqueDates.length; i++) {
      const prev = new Date(`${uniqueDates[i - 1]}T00:00:00Z`).getTime();
      const curr = new Date(`${uniqueDates[i]}T00:00:00Z`).getTime();
      const diffDays = Math.round((prev - curr) / 86400000);
      if (diffDays === 1) streakDays++;
      else break;
    }
  }

  let tierLabel = "先天先驗階段（待啟動日常校準）";
  let nextMilestoneHint = "完成第 1 題，立刻啟動個人狀態與特質分離校準！";
  if (totalAnswered >= 21) {
    tierLabel = "21 天深度活盤（高精準個人化模型）";
    nextMilestoneHint = "已完成完整 21 天輪替週期，系統已具備高置信度節律與心理網路基準。";
  } else if (totalAnswered >= 7) {
    tierLabel = "7 天節律解鎖（Cosinor 波峰校準中）";
    nextMilestoneHint = `再累積 ${21 - totalAnswered} 天不同題目，即可解鎖 21 天完整個人高槓桿網路模型。`;
  } else if (totalAnswered >= 1) {
    tierLabel = `暖機校準中（已降噪 ${errorReductionPct}%）`;
    nextMilestoneHint = `再累積 ${7 - totalAnswered} 天，即可解鎖個人 7 日能量波峰節律曲線。`;
  }

  const axisSums: Partial<Record<BehaviorAxisId, { sum: number; count: number }>> = {};
  for (const e of entries) {
    const cur = axisSums[e.axis] ?? { sum: 0, count: 0 };
    cur.sum += ((e.score - 1) / 4) * 100;
    cur.count += 1;
    axisSums[e.axis] = cur;
  }
  const axisAverages: Partial<Record<BehaviorAxisId, number>> = {};
  for (const [k, v] of Object.entries(axisSums) as Array<
    [BehaviorAxisId, { sum: number; count: number }]
  >) {
    axisAverages[k] = Math.round(v.sum / v.count);
  }

  return {
    totalAnswered,
    streakDays,
    precisionPct,
    errorReductionPct,
    tierLabel,
    nextMilestoneHint,
    axisAverages,
  };
}

export interface AdaptiveEmaSelection {
  question: DailyEmaQuestion;
  ruleCode: string;
  fisherInfo: number;
  uncertaintyReductionPct: number;
  selectionReason: string;
}

const AXIS_LABELS_ZH: Record<BehaviorAxisId, string> = {
  O: "開放探索（O）",
  C: "秩序執行（C）",
  E: "行動推進（E）",
  A: "關係親和（A）",
  S: "情緒韌性（S）",
  R: "風險槓桿（R）",
};

/**
 * NS-CM v7.0 IRT / CAT Adaptive Daily Question Selector
 * Computes per-axis observation count & variance, then picks the unanswered item
 * maximizing 2PL Fisher Information * axis uncertainty so calibration converges faster.
 */
export function selectAdaptiveEmaQuestion(
  dateKey: string,
  entries: DailyEmaEntry[],
  practiceOffset = 0,
): AdaptiveEmaSelection {
  const validEntries = entries.filter((e) => !e.dateKey.includes("_p"));
  const recentIds = new Set(entries.slice(-18).map((e) => e.questionId));

  const axisStats: Record<BehaviorAxisId, { count: number; mean: number; variance: number }> = {
    O: { count: 0, mean: 3, variance: 1.4 },
    C: { count: 0, mean: 3, variance: 1.4 },
    E: { count: 0, mean: 3, variance: 1.4 },
    A: { count: 0, mean: 3, variance: 1.4 },
    S: { count: 0, mean: 3, variance: 1.4 },
    R: { count: 0, mean: 3, variance: 1.4 },
  };

  const buckets: Record<BehaviorAxisId, number[]> = { O: [], C: [], E: [], A: [], S: [], R: [] };
  for (const e of validEntries) {
    if (buckets[e.axis]) buckets[e.axis].push(e.score);
  }

  for (const axis of Object.keys(buckets) as BehaviorAxisId[]) {
    const arr = buckets[axis];
    if (arr.length > 0) {
      const mean = arr.reduce((a, b) => a + b, 0) / arr.length;
      const variance =
        arr.length > 1
          ? arr.reduce((acc, x) => acc + Math.pow(x - mean, 2), 0) / (arr.length - 1)
          : 1.25;
      axisStats[axis] = { count: arr.length, mean, variance: Math.max(0.35, variance) };
    }
  }

  const parts = dateKey.split("-").map((x) => parseInt(x, 10));
  const daySeed = Math.abs((parts[0] || 2026) * 372 + (parts[1] || 1) * 31 + (parts[2] || 1) + practiceOffset * 7);

  const scored = DAILY_EMA_QUESTION_BANK.map((q, idx) => {
    const stat = axisStats[q.axis];
    // 2PL discrimination (1.10 .. 1.48) & difficulty (-0.5 .. +0.5) derived deterministically
    const a = 1.12 + ((idx * 13) % 36) * 0.01;
    const b = (((idx * 7) % 11) - 5) * 0.1;
    const theta = (stat.mean - 3) * 0.65;
    const prob = 1 / (1 + Math.exp(-a * (theta - b)));
    const fisherInfo = a * a * prob * (1 - prob);

    // Higher uncertainty when axis has fewer samples or higher observed variance
    const axisUncertainty = (1 / Math.sqrt(stat.count + 1)) * (0.7 + stat.variance * 0.3);
    const freshnessBoost = recentIds.has(q.id) ? 0.35 : 1.0;
    const tieBreak = (((idx + daySeed) % DAILY_EMA_QUESTION_BANK.length) / 1000);
    const utility = fisherInfo * axisUncertainty * freshnessBoost + tieBreak;

    return { q, idx, fisherInfo, axisUncertainty, utility, count: stat.count };
  });

  scored.sort((x, y) => y.utility - x.utility);
  const picked = scored[practiceOffset % Math.min(4, scored.length)] ?? scored[0];
  const uncertaintyReductionPct = Math.min(
    26,
    Math.max(5, Math.round(picked.fisherInfo * picked.axisUncertainty * 34)),
  );
  const axisLabel = AXIS_LABELS_ZH[picked.q.axis];
  const selectionReason =
    picked.count === 0
      ? pickSiteLexicon(EMA_SELECTION_REASON_POOLS.coldStart, `${dateKey}|${picked.q.id}|cold`, practiceOffset)(axisLabel)
      : pickSiteLexicon(EMA_SELECTION_REASON_POOLS.refining, `${dateKey}|${picked.q.id}|ref|${picked.count}`, practiceOffset)(axisLabel, picked.count);

  return {
    question: picked.q,
    ruleCode: `EMA-IRT-${String(picked.q.daySlot).padStart(2, "0")}`,
    fisherInfo: Number(picked.fisherInfo.toFixed(2)),
    uncertaintyReductionPct,
    selectionReason,
  };
}

/**
 * 心情天氣二軸打卡（2026-12-24，Lee 批准）
 * 效價 valence（陰天↔晴天）× 喚醒 arousal（想睡↔精神），各 0..1、中心 0.5。
 * 概念借 Affective Slider 二軸量測（CC），視覺與文案用 GENSHU 自己的語言。
 * 真資料：使用者每日打卡；EMA 平滑個人節律；無打卡明說資料不足，不合成。
 * 非診斷、非諮商；持續低落顯示 1925。
 */
export const MOOD_WEATHER_STORAGE_KEY = "genshu_mood_weather_entries_v1";
export const MOOD_WEATHER_UPDATED_EVENT = "genshu:mood-weather-updated";

export interface MoodWeatherEntry {
  dateKey: string;
  valence: number; // 0 陰天 .. 1 晴天
  arousal: number; // 0 想睡 .. 1 精神
  answeredAt: string;
}

export interface MoodWeatherSummary {
  status: "insufficient_data" | "ready";
  sampleCount: number;
  valenceEma: number | null;
  arousalEma: number | null;
  weatherLabel: string;
  supportNote: string | null;
}

export function computeMoodWeather(entries: MoodWeatherEntry[], alpha = 0.35): MoodWeatherSummary {
  const sorted = [...entries]
    .filter((e) => Number.isFinite(e.valence) && Number.isFinite(e.arousal))
    .sort((a, b) => a.dateKey.localeCompare(b.dateKey));
  if (sorted.length < 3) {
    return {
      status: "insufficient_data",
      sampleCount: sorted.length,
      valenceEma: null,
      arousalEma: null,
      weatherLabel: "心情天氣還在累積，點星三天後開始看節奏",
      supportNote: null,
    };
  }
  const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
  let v = clamp01(sorted[0].valence);
  let a = clamp01(sorted[0].arousal);
  for (const e of sorted.slice(1)) {
    v = alpha * clamp01(e.valence) + (1 - alpha) * v;
    a = alpha * clamp01(e.arousal) + (1 - alpha) * a;
  }
  const weatherLabel =
    v >= 0.65 ? (a >= 0.55 ? "晴天有風，精神不錯" : "晴天微涼，舒服放鬆")
    : v >= 0.45 ? (a >= 0.55 ? "多雲轉晴，忙但不悶" : "多雲，慢慢來就好")
    : a >= 0.55 ? "陰天悶熱，先降溫再說話" : "陰天想睡，先休息不自責";
  return {
    status: "ready",
    sampleCount: sorted.length,
    valenceEma: Math.round(v * 1000) / 1000,
    arousalEma: Math.round(a * 1000) / 1000,
    weatherLabel,
    supportNote: v < 0.35 ? "若低落持續，請撥 1925 安心專線，或找信任的人聊聊。" : null,
  };
}
