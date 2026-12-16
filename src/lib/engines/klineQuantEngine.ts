import type { FortuneKLinePoint } from "../types";
import { classifyKLineRegime, type KLineRegimeGuidance } from "../data/actionAndNarrativePlaybookDB";

/**
 * Fortune K-Line Quantitative Technical Indicator Engine (v9.69)
 * Computes MA5 / MA10 trend lines, Golden Cross / Defense Cross inflection signals,
 * Volatility Index, Bull/Bear Streak metrics, Multi-Year Regime Classification,
 * Top Golden Expansion Windows, Top Defense Windows & Max Drawdown metrics.
 */

export interface KLineSignalPoint {
  index: number;
  year: number;
  age: number;
  type: "黃金交叉" | "防禦轉折" | "波段高峰" | "蓄勢低谷";
  label: string;
  detail: string;
  tone: "jade" | "gold" | "cinnabar" | "indigo";
}

export interface KLineQuantAnalysis {
  ma5: (number | null)[];
  ma10: (number | null)[];
  signals: KLineSignalPoint[];
  topGoldenYears: FortuneKLinePoint[];
  topDefenseYears: FortuneKLinePoint[];
  maxDrawdown: {
    peakYear: number;
    troughYear: number;
    dropPoints: number;
  };
  avgScore: number;
  bullRatioPct: number;
  /** v9.69: Quantitative regime & volatility analytics */
  volatilityIndex: number;
  maxBullStreak: number;
  maxBearStreak: number;
  regime: KLineRegimeGuidance;
}

function computeMA(values: number[], period: number): (number | null)[] {
  return values.map((_, idx) => {
    if (idx < period - 1) return null;
    let sum = 0;
    for (let k = idx - period + 1; k <= idx; k++) sum += values[k];
    return Number((sum / period).toFixed(1));
  });
}

export function analyzeFortuneKLine(data: FortuneKLinePoint[], targetYear?: number): KLineQuantAnalysis {
  if (!data || data.length === 0) {
    return {
      ma5: [],
      ma10: [],
      signals: [],
      topGoldenYears: [],
      topDefenseYears: [],
      maxDrawdown: { peakYear: 0, troughYear: 0, dropPoints: 0 },
      avgScore: 50,
      bullRatioPct: 50,
      volatilityIndex: 0,
      maxBullStreak: 0,
      maxBearStreak: 0,
      regime: classifyKLineRegime({
        avgScore: 50,
        bullRatioPct: 50,
        volatilityIndex: 0,
        maxDrawdownDrop: 0,
        recentSpread: 0,
      }),
    };
  }

  const closes = data.map((d) => d.close);
  const ma5 = computeMA(closes, 5);
  const ma10 = computeMA(closes, 10);

  const signals: KLineSignalPoint[] = [];

  // Detect MA5 / MA10 Golden Cross & Defense Cross
  for (let i = 1; i < data.length; i++) {
    const prev5 = ma5[i - 1];
    const prev10 = ma10[i - 1];
    const cur5 = ma5[i];
    const cur10 = ma10[i];
    if (prev5 !== null && prev10 !== null && cur5 !== null && cur10 !== null) {
      if (prev5 <= prev10 && cur5 > cur10) {
        signals.push({
          index: i,
          year: data[i].year,
          age: data[i].age,
          type: "黃金交叉",
          label: `${data[i].year} 黃金起漲點`,
          detail: `5 年短期波段均線（${cur5}）向上穿越 10 年大運均線（${cur10}），運勢由盤整轉入順風擴張期，利於擴大專案與資產佈局。`,
          tone: "jade",
        });
      } else if (prev5 >= prev10 && cur5 < cur10) {
        signals.push({
          index: i,
          year: data[i].year,
          age: data[i].age,
          type: "防禦轉折",
          label: `${data[i].year} 轉入防禦窗`,
          detail: `5 年波段均線（${cur5}）下穿 10 年均線（${cur10}），宜收斂高槓桿戰線、重現金流安全墊與專業內功沉澱。`,
          tone: "cinnabar",
        });
      }
    }
  }

  // Detect absolute Peak & Trough
  let peakIdx = 0;
  let troughIdx = 0;
  for (let i = 1; i < data.length; i++) {
    if (data[i].high > data[peakIdx].high) peakIdx = i;
    if (data[i].low < data[troughIdx].low) troughIdx = i;
  }

  const peakSignal: KLineSignalPoint = {
    index: peakIdx,
    year: data[peakIdx].year,
    age: data[peakIdx].age,
    type: "波段高峰",
    label: `${data[peakIdx].year} 巔峰年份（${data[peakIdx].high}分）`,
    detail: `全區間最高運勢峰值落於 ${data[peakIdx].year}（${data[peakIdx].ganZhi}年・${data[peakIdx].age}歲），最適合衝刺代表作與擴大資源版圖。`,
    tone: "gold",
  };

  const troughSignal: KLineSignalPoint = {
    index: troughIdx,
    year: data[troughIdx].year,
    age: data[troughIdx].age,
    type: "蓄勢低谷",
    label: `${data[troughIdx].year} 深度蓄勢點（${data[troughIdx].low}分）`,
    detail: `全區間最大壓力測試年落於 ${data[troughIdx].year}（${data[troughIdx].ganZhi}年・${data[troughIdx].age}歲），守穩底盤與精簡包袱即能蓄勢反彈。`,
    tone: "indigo",
  };

  // Prioritize up to 4 MA crossovers closest to targetYear (or most recent), while ALWAYS preserving Peak & Trough
  const anchorYear = targetYear ?? data[data.length - 1].year;
  const topCrossovers = [...signals]
    .sort((a, b) => Math.abs(a.year - anchorYear) - Math.abs(b.year - anchorYear))
    .slice(0, 4)
    .sort((a, b) => a.year - b.year);
  const curatedSignals: KLineSignalPoint[] = [peakSignal, ...topCrossovers, troughSignal];

  // Compute Max Drawdown, Volatility Index & Streaks
  let runningPeak = data[0].close;
  let runningPeakYear = data[0].year;
  let maxDrop = 0;
  let ddPeakYear = data[0].year;
  let ddTroughYear = data[0].year;

  let rangeSum = 0;
  let curBull = 0;
  let curBear = 0;
  let maxBullStreak = 0;
  let maxBearStreak = 0;

  for (const pt of data) {
    if (pt.close > runningPeak) {
      runningPeak = pt.close;
      runningPeakYear = pt.year;
    }
    const drop = runningPeak - pt.close;
    if (drop > maxDrop) {
      maxDrop = drop;
      ddPeakYear = runningPeakYear;
      ddTroughYear = pt.year;
    }
    rangeSum += Math.max(0, pt.high - pt.low);
    if (pt.trend === "bull") {
      curBull++;
      curBear = 0;
      if (curBull > maxBullStreak) maxBullStreak = curBull;
    } else if (pt.trend === "bear") {
      curBear++;
      curBull = 0;
      if (curBear > maxBearStreak) maxBearStreak = curBear;
    } else {
      curBull = 0;
      curBear = 0;
    }
  }

  const topGoldenYears = [...data]
    .sort((a, b) => b.close - a.close || b.high - a.high)
    .slice(0, 3);
  const topDefenseYears = [...data]
    .sort((a, b) => a.low - b.low || a.close - b.close)
    .slice(0, 3);

  const avgScore = Number(
    (closes.reduce((a, b) => a + b, 0) / data.length).toFixed(1)
  );
  const bullCount = data.filter((d) => d.trend === "bull").length;
  const bullRatioPct = Math.round((bullCount / data.length) * 100);
  const volatilityIndex = Number((rangeSum / data.length).toFixed(1));

  // Anchor MA5 - MA10 spread at targetYear (if inside window and valid) so regime reflects current momentum rather than age ~85 tail
  let recentSpread = 0;
  const targetIdx =
    typeof targetYear === "number" ? data.findIndex((d) => d.year === targetYear) : -1;
  if (targetIdx >= 0 && ma5[targetIdx] !== null && ma10[targetIdx] !== null) {
    recentSpread = Number(((ma5[targetIdx] as number) - (ma10[targetIdx] as number)).toFixed(1));
  } else {
    for (let i = data.length - 1; i >= 0; i--) {
      if (ma5[i] !== null && ma10[i] !== null) {
        recentSpread = Number(((ma5[i] as number) - (ma10[i] as number)).toFixed(1));
        break;
      }
    }
  }

  const regime = classifyKLineRegime({
    avgScore,
    bullRatioPct,
    volatilityIndex,
    maxDrawdownDrop: Math.round(maxDrop),
    recentSpread,
  });

  return {
    ma5,
    ma10,
    signals: curatedSignals,
    topGoldenYears,
    topDefenseYears,
    maxDrawdown: {
      peakYear: ddPeakYear,
      troughYear: ddTroughYear,
      dropPoints: Math.round(maxDrop),
    },
    avgScore,
    bullRatioPct,
    volatilityIndex,
    maxBullStreak,
    maxBearStreak,
    regime,
  };
}
