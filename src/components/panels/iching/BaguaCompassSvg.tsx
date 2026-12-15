"use client";

import React from "react";
import {
  TRIGRAM_BY_KEY,
  type BaguaElement,
  type BaguaKey,
} from "@/lib/data/iching64Hexagrams";

export type BaguaArrangement = "xiantian" | "houtian";

// Classical Chinese compass orientation: South at Top (-90° SVG / 12 o'clock), North at Bottom (90° / 6 o'clock),
// East at Left (180° / 9 o'clock), West at Right (0° / 3 o'clock).
// Order clockwise from Top (South): [S, SW, W, NW, N, NE, E, SE]
const XIANTIAN_CLOCKWISE_FROM_SOUTH: BaguaKey[] = [
  "乾", // 正南 (Top)
  "巽", // 西南 (Top-Right)
  "坎", // 正西 (Right)
  "艮", // 西北 (Bottom-Right)
  "坤", // 正北 (Bottom)
  "震", // 東北 (Bottom-Left)
  "離", // 正東 (Left)
  "兌", // 東南 (Top-Left)
];

const HOUTIAN_CLOCKWISE_FROM_SOUTH: BaguaKey[] = [
  "離", // 正南 (Top)
  "坤", // 西南 (Top-Right)
  "兌", // 正西 (Right)
  "乾", // 西北 (Bottom-Right)
  "坎", // 正北 (Bottom)
  "艮", // 東北 (Bottom-Left)
  "震", // 正東 (Left)
  "巽", // 東南 (Top-Left)
];

const COMPASS_DIRS = ["正南", "西南", "正西", "西北", "正北", "東北", "正東", "東南"];

const ELEMENT_COLOR: Record<BaguaElement, { fg: string; bg: string }> = {
  金: { fg: "var(--accent-gold)", bg: "var(--accent-gold-bg)" },
  木: { fg: "var(--wuxing-wood)", bg: "var(--wuxing-wood-bg)" },
  水: { fg: "var(--wuxing-water)", bg: "var(--wuxing-water-bg)" },
  火: { fg: "var(--wuxing-fire)", bg: "var(--wuxing-fire-bg)" },
  土: { fg: "var(--wuxing-earth)", bg: "var(--wuxing-earth-bg)" },
};

function sectorPath(
  cx: number,
  cy: number,
  rIn: number,
  rOut: number,
  startDeg: number,
  endDeg: number
) {
  const s = (startDeg * Math.PI) / 180;
  const e = (endDeg * Math.PI) / 180;
  const x1 = cx + rOut * Math.cos(s);
  const y1 = cy + rOut * Math.sin(s);
  const x2 = cx + rOut * Math.cos(e);
  const y2 = cy + rOut * Math.sin(e);
  const x3 = cx + rIn * Math.cos(e);
  const y3 = cy + rIn * Math.sin(e);
  const x4 = cx + rIn * Math.cos(s);
  const y4 = cy + rIn * Math.sin(s);
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rOut} ${rOut} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)} A ${rIn} ${rIn} 0 0 0 ${x4.toFixed(1)} ${y4.toFixed(1)} Z`;
}

export interface BaguaCompassSvgProps {
  arrangement: BaguaArrangement;
  selectedTrigram: BaguaKey;
  onSelectTrigram: (key: BaguaKey) => void;
  highlightUpper?: BaguaKey;
  highlightLower?: BaguaKey;
}

export function BaguaCompassSvg({
  arrangement,
  selectedTrigram,
  onSelectTrigram,
  highlightUpper,
  highlightLower,
}: BaguaCompassSvgProps) {
  const size = 436;
  const cx = size / 2;
  const cy = size / 2;
  const rOuter = 196;
  const rDirRing = 175;
  const rMid = 118;
  const rInner = 64;

  const order =
    arrangement === "xiantian"
      ? XIANTIAN_CLOCKWISE_FROM_SOUTH
      : HOUTIAN_CLOCKWISE_FROM_SOUTH;

  const selIdx = order.indexOf(selectedTrigram);
  const selAngleRad = ((-90 + selIdx * 45) * Math.PI) / 180;
  const oppAngleRad = selAngleRad + Math.PI;

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className="w-full max-w-[400px] h-auto select-none"
      role="img"
      aria-label={arrangement === "xiantian" ? "伏羲先天八卦羅盤" : "文王後天八卦羅盤"}
    >
      <defs>
        <radialGradient id="baguaCenterAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--accent-gold)" stopOpacity="0.16" />
          <stop offset="70%" stopColor="var(--bg-card)" stopOpacity="0.06" />
          <stop offset="100%" stopColor="var(--bg-card)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx={cx} cy={cy} r={rOuter + 12} fill="url(#baguaCenterAura)" />

      {/* Outer Rotating Classical Vernier Ring */}
      <g className="astro-compass-spin" style={{ transformOrigin: `${cx}px ${cy}px` }}>
        <circle
          cx={cx}
          cy={cy}
          r={rOuter + 11}
          fill="none"
          stroke="var(--accent-gold)"
          strokeWidth="0.9"
          strokeOpacity="0.38"
          strokeDasharray="2 7"
        />
      </g>

      {/* 8 Circular Trigram Sectors */}
      {order.map((key, idx) => {
        const entry = TRIGRAM_BY_KEY[key];
        const centerDeg = -90 + idx * 45; // Top = -90° (South), clockwise
        const startDeg = centerDeg - 22.5;
        const endDeg = centerDeg + 22.5;
        const rad = (centerDeg * Math.PI) / 180;

        const isSel = selectedTrigram === key;
        const isUp = highlightUpper === key;
        const isLo = highlightLower === key;
        const isBoth = isUp && isLo;
        const elClr = ELEMENT_COLOR[entry.element];

        const dOuter = sectorPath(cx, cy, rDirRing, rOuter, startDeg, endDeg);
        const dMain = sectorPath(cx, cy, rInner, rDirRing, startDeg, endDeg);

        const dirX = cx + ((rDirRing + rOuter) / 2) * Math.cos(rad);
        const dirY = cy + ((rDirRing + rOuter) / 2) * Math.sin(rad);
        const symX = cx + 146 * Math.cos(rad);
        const symY = cy + 146 * Math.sin(rad);
        const nameX = cx + 116 * Math.cos(rad);
        const nameY = cy + 116 * Math.sin(rad);
        const numX = cx + 88 * Math.cos(rad);
        const numY = cy + 88 * Math.sin(rad);

        // Role badge ("上" / "下" / "純") placed cleanly along outer edge of the sector
        const badgeRad = ((centerDeg + 13.5) * Math.PI) / 180;
        const badgeX = cx + 161 * Math.cos(badgeRad);
        const badgeY = cy + 161 * Math.sin(badgeRad);

        return (
          <g
            key={key}
            className="cursor-pointer transition-opacity"
            onClick={() => onSelectTrigram(key)}
          >
            <title>
              {entry.key}（{entry.nature}・{entry.element}）· {COMPASS_DIRS[idx]} ·{" "}
              {arrangement === "xiantian"
                ? `先天數 ${entry.xiantianNum}`
                : `洛書數 ${entry.houtianLuoshu}`}
              {isBoth ? " · 當前純卦（上下同卦）" : isUp ? " · 當前上卦" : isLo ? " · 當前下卦" : ""}
            </title>

            {/* Outer Direction Rim */}
            <path
              d={dOuter}
              fill={isSel ? "var(--accent-gold-bg)" : "var(--bg-elevated)"}
              stroke="var(--border-subtle)"
              strokeWidth="0.8"
            />
            <text
              x={dirX}
              y={dirY + 3}
              textAnchor="middle"
              fontSize="8.5"
              fontWeight={isSel ? "700" : "600"}
              fill={isSel ? "var(--accent-gold)" : "var(--text-muted)"}
            >
              {COMPASS_DIRS[idx]}
            </text>

            {/* Main Trigram Sector */}
            <path
              d={dMain}
              fill={isSel ? elClr.bg : "var(--bg-card)"}
              fillOpacity={isSel ? 1 : 0.92}
              stroke={
                isSel
                  ? "var(--accent-cinnabar)"
                  : isUp
                  ? "var(--accent-gold)"
                  : isLo
                  ? "var(--accent-jade)"
                  : "var(--border-subtle)"
              }
              strokeWidth={isSel ? 2.1 : isUp || isLo ? 1.6 : 0.85}
            />

            {/* Trigram Symbol */}
            <text
              x={symX}
              y={symY + 6}
              textAnchor="middle"
              fontSize="21"
              fontWeight="bold"
              fill={isSel ? "var(--accent-cinnabar)" : elClr.fg}
            >
              {entry.unicode}
            </text>

            {/* Trigram Name + Nature */}
            <text
              x={nameX}
              y={nameY + 4}
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              fill="var(--text-main)"
            >
              {entry.key}·{entry.nature}
            </text>

            {/* Classical Number + Element */}
            <text
              x={numX}
              y={numY + 3.5}
              textAnchor="middle"
              fontSize="8.5"
              fontFamily="monospace"
              fontWeight="600"
              fill={elClr.fg}
            >
              {arrangement === "xiantian" ? entry.xiantianNum : entry.houtianLuoshu}·
              {entry.element}
            </text>

            {/* Upper / Lower / Pure Active Hexagram Role Badge */}
            {(isUp || isLo) && (
              <g className="pointer-events-none">
                <circle
                  cx={badgeX}
                  cy={badgeY}
                  r={8.5}
                  fill={
                    isBoth
                      ? "var(--accent-cinnabar)"
                      : isUp
                      ? "var(--accent-gold)"
                      : "var(--accent-jade)"
                  }
                  stroke="var(--bg-card)"
                  strokeWidth="1.2"
                />
                <text
                  x={badgeX}
                  y={badgeY + 3.2}
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight="800"
                  fill="#ffffff"
                >
                  {isBoth ? "純" : isUp ? "上" : "下"}
                </text>
              </g>
            )}
          </g>
        );
      })}

      {/* Opposite-Pair Axis Indicator for Selected Trigram */}
      {selIdx >= 0 && (
        <line
          x1={cx + rInner * Math.cos(selAngleRad)}
          y1={cy + rInner * Math.sin(selAngleRad)}
          x2={cx + rInner * Math.cos(oppAngleRad)}
          y2={cy + rInner * Math.sin(oppAngleRad)}
          stroke="var(--accent-cinnabar)"
          strokeWidth="1"
          strokeOpacity="0.45"
          strokeDasharray="3 3"
          className="pointer-events-none"
        />
      )}

      {/* Structural Rings */}
      <circle cx={cx} cy={cy} r={rOuter} fill="none" stroke="var(--border-strong)" strokeWidth="1.4" />
      <circle cx={cx} cy={cy} r={rDirRing} fill="none" stroke="var(--border-strong)" strokeWidth="1" />
      <circle cx={cx} cy={cy} r={rMid} fill="none" stroke="var(--border-subtle)" strokeWidth="0.6" strokeDasharray="2 3" />
      <circle cx={cx} cy={cy} r={rInner} fill="var(--bg-card)" stroke="var(--accent-gold)" strokeWidth="1.5" />

      {/* Center Classical Yin-Yang Taiji Emblem */}
      <g className="pointer-events-none">
        <circle cx={cx} cy={cy} r={44} fill="var(--bg-elevated)" stroke="var(--border-strong)" strokeWidth="1.1" />
        <path
          d={`M ${cx} ${cy - 44} A 44 44 0 0 1 ${cx} ${cy + 44} A 22 22 0 0 1 ${cx} ${cy} A 22 22 0 0 0 ${cx} ${cy - 44} Z`}
          fill="var(--text-main)"
          fillOpacity="0.88"
        />
        <circle cx={cx} cy={cy - 22} r={5.5} fill="var(--text-main)" fillOpacity="0.88" />
        <circle cx={cx} cy={cy + 22} r={5.5} fill="var(--bg-card)" />
        <rect
          x={cx - 34}
          y={cy + 47}
          width={68}
          height={15}
          rx={7.5}
          fill="var(--bg-card)"
          stroke="var(--accent-gold)"
          strokeWidth="0.9"
        />
        <text
          x={cx}
          y={cy + 57.5}
          textAnchor="middle"
          fontSize="8.2"
          fontWeight="700"
          fill="var(--accent-gold)"
        >
          {arrangement === "xiantian" ? "伏羲先天・體" : "文王後天・用"}
        </text>
      </g>
    </svg>
  );
}
