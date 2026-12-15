import type { FengShuiAnnualPalace } from "@/lib/types";
import { TWENTY_FOUR_MOUNTAINS_DB as TWENTY_FOUR_MOUNTAINS } from "@/lib/data/fengShuiAndCyclesDB";

export const BAGUA_SECTORS: {
  dir: Exclude<FengShuiAnnualPalace["direction"], "中宮">;
  shortDir: string;
  centerDeg: number;
  gua: string;
  trigram: string;
}[] = [
  { dir: "正北", shortDir: "北", centerDeg: 0, gua: "坎", trigram: "☵" },
  { dir: "東北", shortDir: "東北", centerDeg: 45, gua: "艮", trigram: "☶" },
  { dir: "正東", shortDir: "東", centerDeg: 90, gua: "震", trigram: "☳" },
  { dir: "東南", shortDir: "東南", centerDeg: 135, gua: "巽", trigram: "☴" },
  { dir: "正南", shortDir: "南", centerDeg: 180, gua: "離", trigram: "☲" },
  { dir: "西南", shortDir: "西南", centerDeg: 225, gua: "坤", trigram: "☷" },
  { dir: "正西", shortDir: "西", centerDeg: 270, gua: "兌", trigram: "☱" },
  { dir: "西北", shortDir: "西北", centerDeg: 315, gua: "乾", trigram: "☰" },
];

export const CARDINAL_BEZEL_MARKS = [
  { deg: 0, label: "北", sub: "0°" },
  { deg: 90, label: "東", sub: "90°" },
  { deg: 180, label: "南", sub: "180°" },
  { deg: 270, label: "西", sub: "270°" },
] as const;

export const DIRECTION_TO_DEG: Record<FengShuiAnnualPalace["direction"], number> = {
  正北: 0,
  東北: 45,
  正東: 90,
  東南: 135,
  正南: 180,
  西南: 225,
  正西: 270,
  西北: 315,
  中宮: 0,
};

export const SHICHEN_SAMPLE_HOURS = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22] as const;

export function normDeg(d: number): number {
  return ((d % 360) + 360) % 360;
}

export function shortestDeltaDeg(fromDeg: number, toDeg: number): number {
  return ((toDeg - fromDeg + 540) % 360) - 180;
}

export function circularMedianDeg(samples: number[]): number {
  if (samples.length === 0) return 0;
  if (samples.length <= 2) return samples[samples.length - 1];
  let sinSum = 0;
  let cosSum = 0;
  for (const d of samples) {
    const rad = (d * Math.PI) / 180;
    sinSum += Math.sin(rad);
    cosSum += Math.cos(rad);
  }
  const meanDeg = normDeg((Math.atan2(sinSum, cosSum) * 180) / Math.PI);
  const offsets = samples.map((d) => shortestDeltaDeg(meanDeg, d)).sort((a, b) => a - b);
  const mid = Math.floor(offsets.length / 2);
  const medianOffset = offsets.length % 2 === 1 ? offsets[mid] : (offsets[mid - 1] + offsets[mid]) / 2;
  return normDeg(meanDeg + medianOffset);
}

export function getMountainFromHeading(heading: number) {
  const idx = Math.floor(normDeg(heading + 7.5) / 15) % 24;
  return TWENTY_FOUR_MOUNTAINS[idx];
}

export function polarToXY(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

export function sectorPath(cx: number, cy: number, rInner: number, rOuter: number, startDeg: number, endDeg: number) {
  const p1 = polarToXY(cx, cy, rOuter, startDeg);
  const p2 = polarToXY(cx, cy, rOuter, endDeg);
  const p3 = polarToXY(cx, cy, rInner, endDeg);
  const p4 = polarToXY(cx, cy, rInner, startDeg);
  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${rOuter} ${rOuter} 0 0 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${rInner} ${rInner} 0 0 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

export type SensorMode =
  | "initializing"
  | "needs_permission"
  | "sim"
  | "requesting"
  | "live"
  | "denied"
  | "unsupported";
export type LuopanLayerMode = "hybrid" | "fengshui" | "qimen";
export type RotationMode = "needle" | "dial";
export type InsightTab = "detail" | "rooms" | "schedule" | "grid";
export type GridMode = "qimen" | "loshu" | "monthly";
export type CompassModalTab = "sensor" | "guide";

export interface DeviceOrientationEventiOS extends DeviceOrientationEvent {
  webkitCompassHeading?: number;
  webkitCompassAccuracy?: number;
}

export interface DeviceOrientationConstructorWithPermission {
  requestPermission?: () => Promise<"granted" | "denied">;
}
