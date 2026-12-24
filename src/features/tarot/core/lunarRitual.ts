/**
 * Offline Astronomical Lunar Phase & Time-of-Day Sanctuary Utility
 * Zero network calls — 100% Capacitor & PWA offline-ready.
 * Phase angle and illumination come from astronomy-engine (true ephemeris),
 * the same source as src/lib/moonPhase.ts. The previous mean-synodic
 * approximation drifted up to ~9% illumination / ~10° phase within a year.
 */
import { Body, Illumination, MoonPhase } from "astronomy-engine";

export interface LunarPhaseInfo {
  phaseIndex: number; // 0..7
  name: string;
  nameEn: string;
  lunarAgeDays: number;
  illuminationPct: number;
  phaseDeg: number; // 0 new, 90 first quarter, 180 full, 270 last quarter
  tarotCue: string;
}

export interface SanctuaryTimeContext {
  greeting: string;
  periodEn: string;
  atmosphere: string;
}

const SYNODIC_MONTH = 29.53058867;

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
  // True phase angle: 0° new, 90° first quarter, 180° full, 270° last quarter.
  const phaseDeg = ((MoonPhase(date) % 360) + 360) % 360;
  const age = (phaseDeg / 360) * SYNODIC_MONTH;
  const illuminationPct = Math.round(Illumination(Body.Moon, date).phase_fraction * 100);
  const phaseIndex = Math.floor(((phaseDeg + 22.5) % 360) / 45);
  const meta = LUNAR_PHASES[phaseIndex] ?? LUNAR_PHASES[0];

  return {
    phaseIndex,
    name: meta.name,
    nameEn: meta.nameEn,
    lunarAgeDays: Math.round(age * 10) / 10,
    illuminationPct,
    phaseDeg: Math.round(phaseDeg * 10) / 10,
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
