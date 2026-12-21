import * as Astronomy from "astronomy-engine";

/**
 * 月相呈現層統一來源（第三期）：全站顯示月相一律走 astronomy-engine
 * 實算相位角，不再以農曆日近似。僅供呈現，不進排盤引擎。
 */
export function moonPhaseName(date: Date = new Date()): string {
  const deg = ((Astronomy.MoonPhase(date) % 360) + 360) % 360;
  if (deg < 22.5 || deg >= 337.5) return "新月";
  if (deg < 67.5) return "眉月";
  if (deg < 112.5) return "上弦月";
  if (deg < 157.5) return "盈凸月";
  if (deg < 202.5) return "滿月";
  if (deg < 247.5) return "虧凸月";
  if (deg < 292.5) return "下弦月";
  return "殘月";
}
