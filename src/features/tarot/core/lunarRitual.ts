/**
 * Pure Offline Astronomical Lunar Phase & Time-of-Day Sanctuary Utility
 * Zero external network calls — 100% Capacitor & PWA offline-ready.
 */

export interface LunarPhaseInfo {
  phaseIndex: number; // 0..7
  name: string;
  nameEn: string;
  lunarAgeDays: number;
  illuminationPct: number;
  tarotCue: string;
}

export interface SanctuaryTimeContext {
  greeting: string;
  periodEn: string;
  atmosphere: string;
}

const SYNODIC_MONTH = 29.53058867;
// Reference New Moon: 2000-01-06 18:14 UTC
const REF_NEW_MOON_MS = Date.UTC(2000, 0, 6, 18, 14, 0);

const LUNAR_PHASES: Array<{
  name: string;
  nameEn: string;
  tarotCue: string;
}> = [
  {
    name: "新月",
    nameEn: "NEW MOON",
    tarotCue: "適合許下新意圖、開啟未知計畫，為內在騰出安靜空間。",
  },
  {
    name: "眉月",
    nameEn: "WAXING CRESCENT",
    tarotCue: "萌芽與試探期，留意日常中微小卻持續出現的靈感訊號。",
  },
  {
    name: "上弦月",
    nameEn: "FIRST QUARTER",
    tarotCue: "行動與抉擇的轉折點，適合用牌陣釐清眼前的取捨與阻力。",
  },
  {
    name: "盈凸月",
    nameEn: "WAXING GIBBOUS",
    tarotCue: "能量逐步飽滿，適合檢視細節、微調方向並穩步推進。",
  },
  {
    name: "滿月",
    nameEn: "FULL MOON",
    tarotCue: "直覺最為敏銳的時刻，適合看清局勢真相與釋放內在緊繃。",
  },
  {
    name: "虧凸月",
    nameEn: "WANING GIBBOUS",
    tarotCue: "沉澱與復盤期，適合回顧占卜日誌、整理近期獲得的洞察。",
  },
  {
    name: "下弦月",
    nameEn: "LAST QUARTER",
    tarotCue: "斷捨離與界線重整，適合放下不再服務當下的舊執念。",
  },
  {
    name: "殘月",
    nameEn: "WANING CRESCENT",
    tarotCue: "深層休養與靜觀期，適合放慢步調、以單牌溫柔傾聽內心。",
  },
];

export function getCurrentLunarPhase(date: Date = new Date()): LunarPhaseInfo {
  const diffDays = (date.getTime() - REF_NEW_MOON_MS) / 86400000;
  const age = ((diffDays % SYNODIC_MONTH) + SYNODIC_MONTH) % SYNODIC_MONTH;
  const cycleRatio = age / SYNODIC_MONTH; // 0..1
  const illuminationPct = Math.round(((1 - Math.cos(2 * Math.PI * cycleRatio)) / 2) * 100);
  const phaseIndex = Math.floor(((age + SYNODIC_MONTH / 16) % SYNODIC_MONTH) / (SYNODIC_MONTH / 8));
  const meta = LUNAR_PHASES[phaseIndex] ?? LUNAR_PHASES[0];

  return {
    phaseIndex,
    name: meta.name,
    nameEn: meta.nameEn,
    lunarAgeDays: Math.round(age * 10) / 10,
    illuminationPct,
    tarotCue: meta.tarotCue,
  };
}

export function getSanctuaryTimeContext(date: Date = new Date()): SanctuaryTimeContext {
  // Asia/Taipei hour on both server and client: local getHours() made SSR (UTC)
  // greeting differ from the browser and triggered hydration error #418.
  const h = Number(
    new Intl.DateTimeFormat("en-GB", { hour: "numeric", hourCycle: "h23", timeZone: "Asia/Taipei" }).format(date),
  );
  if (h >= 5 && h < 11) {
    return {
      greeting: "晨光啟扉",
      periodEn: "MORNING SANCTUARY",
      atmosphere: "在一天展開之前，為思緒定下清澈的起點。",
    };
  }
  if (h >= 11 && h < 17) {
    return {
      greeting: "午間澄心",
      periodEn: "MIDDAY CLARITY",
      atmosphere: "暫別外界喧囂，用三分鐘重新對焦此刻的重心。",
    };
  }
  if (h >= 17 && h < 22) {
    return {
      greeting: "暮色歸靜",
      periodEn: "EVENING REFLECTION",
      atmosphere: "卸下白日的節奏，傾聽牌面映照出的細微感受。",
    };
  }
  return {
    greeting: "星夜獨處",
    periodEn: "NOCTURNE STILLNESS",
    atmosphere: "夜深人靜時直覺最清晰，適合緩慢呼吸與深層對話。",
  };
}
