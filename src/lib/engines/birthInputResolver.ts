import { Lunar } from "lunar-typescript";
import type { BirthInput } from "../types";

/**
 * Converts Lunar YYYY-MM-DD (optional leap month) to Solar YYYY-MM-DD using lunar-typescript.
 */
export function resolveSolarBirthInput(input: BirthInput): {
  resolved: BirthInput;
  convertedFrom?: string;
} {
  if (input.calendarType !== "lunar") {
    return { resolved: input };
  }
  const [y, m, d] = input.date.split("-").map(Number);
  const lunarMonth = input.isLeapMonth ? -Math.abs(m) : Math.abs(m);
  let lunar: Lunar;
  try {
    lunar = Lunar.fromYmd(y, lunarMonth, d);
  } catch {
    // Fallback to non-leap month if selected year doesn't have that leap month
    lunar = Lunar.fromYmd(y, Math.abs(m), Math.min(29, d));
  }
  const solar = lunar.getSolar();
  const pad = (n: number) => String(n).padStart(2, "0");
  const solarStr = `${solar.getYear()}-${pad(solar.getMonth())}-${pad(solar.getDay())}`;
  return {
    resolved: { ...input, calendarType: "solar", date: solarStr },
    convertedFrom: `農曆 ${y} 年${input.isLeapMonth ? "閏" : ""}${m} 月 ${d} 日 → 陽曆 ${solarStr}`,
  };
}
