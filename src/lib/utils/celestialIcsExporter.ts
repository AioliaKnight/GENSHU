/**
 * Celestial Live Sky Countdown & 90-Day RFC 5545 (.ics) Calendar Exporter
 * (即時月相倒數 × 未來 90 天新滿月與節氣 .ics 行事曆生成器 · v12.75)
 *
 * Pure deterministic astronomy-engine + lunar-typescript utility (zero DOM imports, Test #66 clean).
 * Bridges PWA proactive notification gaps on iOS Safari & desktop by exporting native OS calendar alarms.
 */

import * as Astronomy from "astronomy-engine";
import { Solar } from "lunar-typescript";
import { toTraditionalDaoistText } from "../data/daoistMetaphysicsDB";

export interface LiveSkyCountdown {
  phaseName: string;
  illumPct: number;
  moonSign: string;
  nextNewMoon: { dateLabel: string; daysUntil: number };
  nextFullMoon: { dateLabel: string; daysUntil: number };
}

const ZODIAC_ZH = [
  "牡羊座",
  "金牛座",
  "雙子座",
  "巨蟹座",
  "獅子座",
  "處女座",
  "天秤座",
  "天蠍座",
  "射手座",
  "摩羯座",
  "水瓶座",
  "雙魚座",
] as const;

function resolveMoonPhaseName(deg: number): string {
  const d = ((deg % 360) + 360) % 360;
  if (d < 22.5 || d >= 337.5) return "新月朔";
  if (d < 67.5) return "眉月";
  if (d < 112.5) return "上弦月";
  if (d < 157.5) return "盈凸月";
  if (d < 202.5) return "滿月望";
  if (d < 247.5) return "虧凸月";
  if (d < 292.5) return "下弦月";
  return "殘月";
}

function formatMonthDay(date: Date): string {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  return `${m}/${d}`;
}

function formatIcsUtc(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    `${date.getUTCFullYear()}` +
    `${pad(date.getUTCMonth() + 1)}` +
    `${pad(date.getUTCDate())}T` +
    `${pad(date.getUTCHours())}` +
    `${pad(date.getUTCMinutes())}` +
    `${pad(date.getUTCSeconds())}Z`
  );
}

function formatIcsDateOnly(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}`;
}

export function computeLiveSkyCountdown(now = new Date()): LiveSkyCountdown {
  const phaseDeg = Astronomy.MoonPhase(now);
  const illum = Astronomy.Illumination(Astronomy.Body.Moon, now);
  const geoMoon = Astronomy.EclipticGeoMoon(now);
  const signIdx = Math.floor((((geoMoon.lon % 360) + 360) % 360) / 30) % 12;

  const nextNew = Astronomy.SearchMoonPhase(0, now, 35);
  const nextFull = Astronomy.SearchMoonPhase(180, now, 35);

  const newDate = nextNew ? nextNew.date : new Date(now.getTime() + 15 * 86400_000);
  const fullDate = nextFull ? nextFull.date : new Date(now.getTime() + 15 * 86400_000);

  const daysUntilNew = Math.max(0, Math.ceil((newDate.getTime() - now.getTime()) / 86400_000));
  const daysUntilFull = Math.max(0, Math.ceil((fullDate.getTime() - now.getTime()) / 86400_000));

  return {
    phaseName: resolveMoonPhaseName(phaseDeg),
    illumPct: Math.round(illum.phase_fraction * 100),
    moonSign: ZODIAC_ZH[signIdx] || "牡羊座",
    nextNewMoon: { dateLabel: formatMonthDay(newDate), daysUntil: daysUntilNew },
    nextFullMoon: { dateLabel: formatMonthDay(fullDate), daysUntil: daysUntilFull },
  };
}

export function buildCelestial90DayIcs(startDate = new Date()): {
  icsContent: string;
  eventCount: number;
  filename: string;
} {
  const nowUtc = formatIcsUtc(startDate);
  const horizonMs = startDate.getTime() + 90 * 86400_000;
  const lines: string[] = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//GENSHU//Celestial 90-Day Calendar//ZH-TW",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "X-WR-CALNAME:GENSHU 玄樞・90天月相與節氣行事曆",
  ];

  let eventCount = 0;

  // 1. Collect all New Moons (0 deg) & Full Moons (180 deg) in next 90 days
  const lunarTargets: Array<{ deg: number; title: string; desc: string; tag: string }> = [
    {
      deg: 0,
      title: "玄樞天象・新月朔（定願與啟動窗口）",
      desc: "月亮與太陽合相，適合靜心書寫新週期意圖、整理排程與開啟長期計畫。點開 https://www.genshu.app/overview 檢視今日定心儀軌。",
      tag: "newmoon",
    },
    {
      deg: 180,
      title: "玄樞天象・滿月望（收束與釋放檢視）",
      desc: "月相圓滿照亮盲點，適合回顧近兩週進展、斷捨離冗餘承諾並做情緒降噪。點開 https://www.genshu.app/overview 檢視今日定心儀軌。",
      tag: "fullmoon",
    },
  ];

  for (const target of lunarTargets) {
    let cursor = new Date(startDate.getTime());
    for (let i = 0; i < 4; i++) {
      const hit = Astronomy.SearchMoonPhase(target.deg, cursor, 35);
      if (!hit || hit.date.getTime() > horizonMs) break;
      const startUtc = formatIcsUtc(hit.date);
      const endUtc = formatIcsUtc(new Date(hit.date.getTime() + 3600_000));
      const geoMoon = Astronomy.EclipticGeoMoon(hit.date);
      const signIdx = Math.floor((((geoMoon.lon % 360) + 360) % 360) / 30) % 12;
      const moonSign = ZODIAC_ZH[signIdx] || "";
      lines.push(
        "BEGIN:VEVENT",
        `UID:genshu-${target.tag}-${startUtc}@genshu.app`,
        `DTSTAMP:${nowUtc}`,
        `DTSTART:${startUtc}`,
        `DTEND:${endUtc}`,
        `SUMMARY:${target.title}（月亮在${moonSign}）`,
        `DESCRIPTION:${target.desc}`,
        "BEGIN:VALARM",
        "TRIGGER:-PT1H",
        "ACTION:DISPLAY",
        `DESCRIPTION:${target.title}`,
        "END:VALARM",
        "END:VEVENT"
      );
      eventCount++;
      cursor = new Date(hit.date.getTime() + 2 * 86400_000);
    }
  }

  // 2. Collect Solar Terms (二十四節氣) in next 90 days
  const seenJieQi = new Set<string>();
  for (let dayOffset = 0; dayOffset <= 90; dayOffset++) {
    const d = new Date(startDate.getTime() + dayOffset * 86400_000);
    const solar = Solar.fromYmd(d.getFullYear(), d.getMonth() + 1, d.getDate());
    const rawJq = solar.getLunar().getJieQi();
    if (!rawJq) continue;
    const jqTrad = toTraditionalDaoistText(rawJq);
    const dateKey = formatIcsDateOnly(d);
    const uniqueKey = `${dateKey}-${jqTrad}`;
    if (seenJieQi.has(uniqueKey)) continue;
    seenJieQi.add(uniqueKey);

    const nextDay = new Date(d.getTime() + 86400_000);
    lines.push(
      "BEGIN:VEVENT",
      `UID:genshu-jieqi-${dateKey}@genshu.app`,
      `DTSTAMP:${nowUtc}`,
      `DTSTART;VALUE=DATE:${dateKey}`,
      `DTEND;VALUE=DATE:${formatIcsDateOnly(nextDay)}`,
      `SUMMARY:玄樞節氣・${jqTrad}交節（流月氣機轉換）`,
      `DESCRIPTION:二十四節氣「${jqTrad}」交接日，八字流月干支與季節寒暖隨之切換。點開 https://www.genshu.app/bazi 檢視本月流月重點。`,
      "BEGIN:VALARM",
      "TRIGGER:-PT3H",
      "ACTION:DISPLAY",
      `DESCRIPTION:今日交節氣：${jqTrad}`,
      "END:VALARM",
      "END:VEVENT"
    );
    eventCount++;
  }

  lines.push("END:VCALENDAR");
  const dateStamp = formatIcsDateOnly(startDate);
  return {
    icsContent: lines.join("\r\n"),
    eventCount,
    filename: `genshu-celestial-90d-${dateStamp}.ics`,
  };
}
