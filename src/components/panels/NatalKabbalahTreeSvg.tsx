"use client";

import React, { useMemo } from "react";
import {
  HERMETIC_THREE_VEILS,
  KABBALAH_22_PATHS,
  KABBALAH_SVG_HEIGHT,
  KABBALAH_SVG_WIDTH,
  LIGHTNING_FLASH_SEQUENCE,
  MALKUTH_FOUR_ELEMENTS,
  SEPHIROTH_10_NODES,
  SEPHIROTH_MAP,
  SERPENT_OF_WISDOM_NODES,
  THREE_NEGATIVE_VEILS,
  type ColorScaleKey,
  type KabbalahPathDef,
  type KabbalahSpreadReport,
  type SephirahId,
} from "@/lib/data/kabbalahTreeDB";
import type { NatalKabbalahProfile, NatalSephirahActivation } from "@/lib/engines/natalKabbalahEngine";

export type TreeFlowOverlayMode = "core_paths" | "lightning" | "serpent";

export interface NatalKabbalahTreeSvgProps {
  mode: "natal" | "tarot";
  profile: NatalKabbalahProfile;
  spreadReport: KabbalahSpreadReport;
  colorScale: ColorScaleKey;
  flowMode: TreeFlowOverlayMode;
  selectedSephirahId: SephirahId | null;
  selectedPathNumber: number | null;
  onSelectSephirah: (id: SephirahId) => void;
  onSelectPath: (path: KabbalahPathDef) => void;
}

const LIGHTNING_POLY = LIGHTNING_FLASH_SEQUENCE.map((id) => {
  const n = SEPHIROTH_MAP[id];
  return `${n.x},${n.y}`;
}).join(" ");

const SERPENT_POLY = SERPENT_OF_WISDOM_NODES.map((id) => {
  const n = SEPHIROTH_MAP[id];
  return `${n.x},${n.y}`;
}).join(" ");

/** Four Worlds horizontal strata bands aligned to the 10-Sephiroth vertical geometry */
const FOUR_WORLD_STRATA = [
  {
    key: "atziluth",
    y: 26,
    h: 152,
    labelZh: "原型界 · 火",
    hebrew: "אצילות",
    tintVar: "var(--accent-gold)",
    opacity: 0.055,
  },
  {
    key: "briah",
    y: 232,
    h: 158,
    labelZh: "創造界 · 水",
    hebrew: "בריאה",
    tintVar: "var(--accent-brand)",
    opacity: 0.05,
  },
  {
    key: "yetzirah",
    y: 394,
    h: 146,
    labelZh: "形成界 · 風",
    hebrew: "יצירה",
    tintVar: "var(--accent-jade)",
    opacity: 0.045,
  },
  {
    key: "assiah",
    y: 590,
    h: 88,
    labelZh: "物質界 · 土",
    hebrew: "עשייה",
    tintVar: "var(--accent-ochre)",
    opacity: 0.06,
  },
] as const;

/**
 * Unified CIS-Native Interactive Kabbalah Tree of Life 2D SVG
 * - Supports BOTH Natal Planetary Mapping mode AND Live Tarot Spread Projection mode
 * - Renders authentic Liber 777 Four Color Scales (King / Queen / Emperor / Empress),
 *   including Golden Dawn quartered 4-element Malkuth, Four Worlds horizontal strata,
 *   Three Negative Veils, Three Hermetic Veils, and living wabi-sabi animations.
 */
export function NatalKabbalahTreeSvg({
  mode,
  profile,
  spreadReport,
  colorScale,
  flowMode,
  selectedSephirahId,
  selectedPathNumber,
  onSelectSephirah,
  onSelectPath,
}: NatalKabbalahTreeSvgProps) {
  const activationMap = useMemo(() => {
    const map: Partial<Record<SephirahId, NatalSephirahActivation>> = {};
    for (const act of profile.activations) {
      map[act.sephirah.id] = act;
    }
    return map;
  }, [profile.activations]);

  const daathNode = SEPHIROTH_MAP.daath;
  const soulPathNum = profile.soulPath.pathNumber;
  const yearPathNum = profile.yearPath.pathNumber;
  const domId = profile.dominantSephirah.sephirah.id;
  const lowId = profile.quietestSephirah.sephirah.id;
  const activeTarotPaths = useMemo(() => new Set(spreadReport.activePaths), [spreadReport.activePaths]);

  return (
    <div className="relative bg-[var(--bg-reading-well)] px-2 sm:px-4 py-3 flex-1 flex flex-col items-center justify-center">
      {/* Subtle Song-Edition Corner Hairlines */}
      <span className="pointer-events-none absolute top-2 left-2 w-3 h-3 border-t border-l border-[var(--accent-gold)]/50" />
      <span className="pointer-events-none absolute top-2 right-2 w-3 h-3 border-t border-r border-[var(--accent-gold)]/50" />
      <span className="pointer-events-none absolute bottom-2 left-2 w-3 h-3 border-b border-l border-[var(--accent-gold)]/50" />
      <span className="pointer-events-none absolute bottom-2 right-2 w-3 h-3 border-b border-r border-[var(--accent-gold)]/50" />

      <svg
        viewBox={`0 0 ${KABBALAH_SVG_WIDTH} ${KABBALAH_SVG_HEIGHT}`}
        className="w-full max-w-[440px] h-auto select-none"
        role="img"
        aria-label={mode === "natal" ? "本命卡巴拉生命之樹互動星圖" : "塔羅牌陣卡巴拉生命之樹投影星圖"}
      >
        <defs>
          <radialGradient id="kabbalahStageAura" cx="50%" cy="46%" r="54%">
            <stop offset="0%" stopColor="var(--accent-gold)" stopOpacity="0.1" />
            <stop offset="55%" stopColor="var(--accent-brand)" stopOpacity="0.04" />
            <stop offset="100%" stopColor="var(--accent-brand)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft ambient parchment/inkstone wash */}
        <rect
          x="0"
          y="0"
          width={KABBALAH_SVG_WIDTH}
          height={KABBALAH_SVG_HEIGHT}
          fill="url(#kabbalahStageAura)"
          rx="12"
        />

        {/* Four Worlds Subtle Horizontal Strata Bands */}
        {FOUR_WORLD_STRATA.map((st) => (
          <g key={st.key}>
            <rect
              x="14"
              y={st.y}
              width={KABBALAH_SVG_WIDTH - 28}
              height={st.h}
              rx="10"
              fill={st.tintVar}
              fillOpacity={st.opacity}
            />
            <text
              x={KABBALAH_SVG_WIDTH - 22}
              y={st.y + 14}
              textAnchor="end"
              fill="var(--text-muted)"
              fontSize="8.5"
              fontWeight="600"
              opacity="0.72"
            >
              {st.labelZh} · {st.hebrew}
            </text>
          </g>
        ))}

        {/* Slow-rotating Sacred Geometry Astrolabe Compass centered on Tiphareth */}
        <g className="astro-compass-spin" opacity="0.22">
          <circle
            cx={SEPHIROTH_MAP.tiphareth.x}
            cy={SEPHIROTH_MAP.tiphareth.y}
            r="142"
            fill="none"
            stroke="var(--accent-gold)"
            strokeWidth="0.8"
            strokeDasharray="3 7"
          />
          <circle
            cx={SEPHIROTH_MAP.tiphareth.x}
            cy={SEPHIROTH_MAP.tiphareth.y}
            r="170"
            fill="none"
            stroke="var(--border-strong)"
            strokeWidth="0.6"
            strokeDasharray="1 9"
          />
        </g>

        {/* Three Negative Veils (Ain / Ain Soph / Ain Soph Aur) */}
        <g className="kabbalah-veil-shimmer">
          {THREE_NEGATIVE_VEILS.map((veil, idx) => {
            const ry = 18 + idx * 11;
            return (
              <path
                key={veil.id}
                d={`M ${125 - idx * 18} ${56 - idx * 8} Q ${KABBALAH_SVG_WIDTH / 2} ${ry - 14} ${335 + idx * 18} ${56 - idx * 8}`}
                fill="none"
                stroke="var(--accent-gold)"
                strokeWidth={idx === 2 ? "1" : "0.7"}
                strokeOpacity={0.22 + idx * 0.1}
                strokeDasharray={idx === 0 ? "2 5" : undefined}
              />
            );
          })}
          <text
            x={KABBALAH_SVG_WIDTH / 2}
            y="18"
            textAnchor="middle"
            fill="var(--text-muted)"
            fontSize="8.8"
            letterSpacing="1.5"
            fontFamily="var(--font-mono), monospace"
          >
            0 AIN · 00 AIN SOPH · 000 AIN SOPH AUR
          </text>
        </g>

        {/* Three Vertical Pillar Hairlines aligned to exact Sephiroth centers (102, 230, 358) */}
        {[
          { x: 102, label: "嚴厲柱 · 結構" },
          { x: 230, label: "溫和柱 · 平衡" },
          { x: 358, label: "慈悲柱 · 擴張" },
        ].map((col) => (
          <g key={col.label}>
            <line
              x1={col.x}
              y1="56"
              x2={col.x}
              y2="648"
              stroke="var(--border-subtle)"
              strokeWidth="0.9"
              strokeDasharray="2 6"
            />
            <text
              x={col.x}
              y="674"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="9.5"
              fontWeight="600"
            >
              {col.label}
            </text>
          </g>
        ))}

        {/* Three Hermetic Veils (Abyss / Paroketh / Qesheth) */}
        {HERMETIC_THREE_VEILS.map((v) => (
          <g key={v.id} opacity="0.58">
            <line
              x1="28"
              y1={v.y}
              x2={KABBALAH_SVG_WIDTH - 28}
              y2={v.y}
              stroke="var(--border-strong)"
              strokeWidth="0.75"
              strokeDasharray="4 6"
            />
            <text
              x="28"
              y={v.y - 4}
              fill="var(--text-muted)"
              fontSize="8.2"
              fontFamily="var(--font-mono), monospace"
            >
              {v.zhName}
            </text>
          </g>
        ))}

        {/* 22 Paths of Wisdom with Authentic Liber 777 Color Scale */}
        {KABBALAH_22_PATHS.map((path) => {
          const a = SEPHIROTH_MAP[path.from];
          const b = SEPHIROTH_MAP[path.to];
          if (!a || !b) return null;

          const isSoul = mode === "natal" && path.pathNumber === soulPathNum;
          const isYear = mode === "natal" && path.pathNumber === yearPathNum;
          const isTarotHit = mode === "tarot" && activeTarotPaths.has(path.pathNumber);
          const isSelected = path.pathNumber === selectedPathNumber;
          const isHighlighted =
            (flowMode === "core_paths" && (isSoul || isYear || isTarotHit)) || isSelected;

          const pathSwatchHex = path.fourScales[colorScale]?.hex || path.kingScaleHex;
          const strokeColor = isSelected
            ? "var(--accent-gold)"
            : isTarotHit
            ? pathSwatchHex
            : isSoul
            ? "var(--accent-gold)"
            : isYear
            ? "var(--accent-brand)"
            : "var(--border-strong)";

          const midX = a.x + (b.x - a.x) * path.labelT;
          const midY = a.y + (b.y - a.y) * path.labelT;

          return (
            <g
              key={path.pathNumber}
              onClick={() => onSelectPath(path)}
              className="cursor-pointer group"
            >
              <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="transparent" strokeWidth="12" />

              <line
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={strokeColor}
                strokeWidth={isHighlighted ? (isSoul || isTarotHit ? 4.4 : 3.5) : 1.35}
                strokeOpacity={isHighlighted ? 0.9 : flowMode === "core_paths" ? 0.38 : 0.24}
                strokeLinecap="round"
                className="transition-all duration-300"
              />

              {isHighlighted && (
                <line
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke="var(--bg-card)"
                  strokeWidth="1.5"
                  strokeOpacity="0.88"
                  strokeLinecap="round"
                  className={isSoul || isTarotHit ? "kabbalah-path-flow-gold" : "kabbalah-path-flow-brand"}
                />
              )}

              {isHighlighted && (
                <g transform={`translate(${midX}, ${midY})`}>
                  <rect
                    x="-25"
                    y="-10"
                    width="50"
                    height="20"
                    rx="10"
                    fill="var(--bg-card)"
                    stroke={strokeColor}
                    strokeWidth="1.4"
                  />
                  <text
                    x="0"
                    y="3.5"
                    textAnchor="middle"
                    fill="var(--text-main)"
                    fontSize="9"
                    fontWeight="700"
                  >
                    {path.hebrewLetter}{" "}
                    {isTarotHit
                      ? path.tarotZhName.slice(0, 2)
                      : isSoul
                      ? "靈魂"
                      : isYear
                      ? "流年"
                      : path.pathNumber}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Lightning Flash or Serpent of Wisdom Overlay */}
        {flowMode === "lightning" && (
          <g className="pointer-events-none">
            <polyline
              points={LIGHTNING_POLY}
              fill="none"
              stroke="var(--accent-gold)"
              strokeWidth="3.4"
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeOpacity="0.34"
            />
            <polyline
              points={LIGHTNING_POLY}
              fill="none"
              stroke="var(--accent-gold)"
              strokeWidth="2.4"
              strokeLinejoin="round"
              strokeLinecap="round"
              className="kabbalah-lightning-flow"
            />
          </g>
        )}
        {flowMode === "serpent" && (
          <g className="pointer-events-none">
            <polyline
              points={SERPENT_POLY}
              fill="none"
              stroke="var(--accent-brand)"
              strokeWidth="3.4"
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeOpacity="0.34"
            />
            <polyline
              points={SERPENT_POLY}
              fill="none"
              stroke="var(--accent-brand)"
              strokeWidth="2.4"
              strokeLinejoin="round"
              strokeLinecap="round"
              className="kabbalah-serpent-flow"
            />
          </g>
        )}

        {/* Hidden 11th Node: Da'ath */}
        {daathNode && (
          <g
            transform={`translate(${daathNode.x}, ${daathNode.y})`}
            onClick={() => onSelectSephirah("daath")}
            className="cursor-pointer"
            opacity={selectedSephirahId === "daath" ? 1 : 0.7}
          >
            <circle
              r="18"
              fill="var(--bg-card)"
              fillOpacity="0.78"
              stroke={selectedSephirahId === "daath" ? "var(--accent-gold)" : "var(--border-strong)"}
              strokeWidth="1.25"
              strokeDasharray="3 3"
            />
            <text y="-1" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontWeight="700">
              知識
            </text>
            <text
              y="9"
              textAnchor="middle"
              fill="var(--text-muted)"
              fontSize="7.2"
              fontFamily="var(--font-mono), monospace"
            >
              Da&apos;ath
            </text>
          </g>
        )}

        {/* 10 Sephiroth Medallions dressed in Authentic Liber 777 Four Color Scales */}
        {SEPHIROTH_10_NODES.map((node, index) => {
          const act = activationMap[node.id];
          const tarotHits = spreadReport.sphereCardMap[node.id] || [];
          const hasTarotHit = mode === "tarot" && tarotHits.length > 0;
          const isDom = mode === "natal" ? node.id === domId : hasTarotHit;
          const isLow = mode === "natal" && node.id === lowId;
          const isSelected = selectedSephirahId === node.id;

          const score = mode === "natal" ? (act?.activationScore ?? 65) : hasTarotHit ? 92 : 34;
          const radius = isDom ? 29 : 25.5;
          const ringR = radius + 4.5;
          const circ = 2 * Math.PI * ringR;
          const dashOffset = circ * (1 - score / 100);

          const swatch = node.fourScales[colorScale];
          const isQuarteredMalkuth = node.id === "malkuth" && swatch.effect?.type === "quartered";

          return (
            <g
              key={node.id}
              transform={`translate(${node.x}, ${node.y})`}
              onClick={() => onSelectSephirah(node.id)}
              className="cursor-pointer kabbalah-sephirah-node"
              style={{ animationDelay: `${index * 40}ms` }}
            >
              {/* Dominant / Active Tarot Hit Breathing Halo */}
              {isDom && (
                <>
                  <circle
                    r={radius + 11.5}
                    fill={swatch.hex}
                    className="kabbalah-node-breathe"
                  />
                  <circle
                    r={radius + 5}
                    fill="none"
                    stroke={mode === "natal" ? "var(--accent-brand)" : "var(--accent-gold)"}
                    strokeWidth="1.4"
                    className="kabbalah-node-ripple"
                  />
                </>
              )}

              {/* Tikkun Focus Ring */}
              {isLow && !isDom && (
                <circle
                  r={radius + 9}
                  fill="none"
                  stroke="var(--accent-gold)"
                  strokeWidth="1.15"
                  strokeDasharray="3 4"
                  opacity="0.78"
                />
              )}

              {/* Selected Focus Ring */}
              {isSelected && (
                <circle
                  r={radius + 9.5}
                  fill="none"
                  stroke="var(--text-main)"
                  strokeWidth="1.75"
                  strokeOpacity="0.85"
                />
              )}

              {/* Radial Activation Gauge Track */}
              <circle r={ringR} fill="none" stroke="var(--border-subtle)" strokeWidth="2.4" />

              {/* Radial Activation Gauge Fill (uses Liber 777 swatch or CIS brand) */}
              <circle
                r={ringR}
                fill="none"
                stroke={isDom ? "var(--accent-brand)" : swatch.hex}
                strokeWidth={isDom || isSelected ? "3.2" : "2.4"}
                strokeDasharray={circ}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
                transform="rotate(-90)"
                className="kabbalah-ring-draw"
              />

              {/* Base Xuan-Paper / Inkstone Medallion Disc */}
              <circle
                r={radius}
                fill="var(--bg-card)"
                stroke={isSelected ? "var(--accent-brand)" : "var(--border-strong)"}
                strokeWidth={isSelected || isDom ? "1.8" : "1.15"}
              />

              {/* Authentic Liber 777 Pigment Inner Wash (or Quartered 4-Element Malkuth!) */}
              {isQuarteredMalkuth ? (
                <g opacity="0.28">
                  <path
                    d={`M 0 0 L ${-radius * 0.7} ${-radius * 0.7} A ${radius} ${radius} 0 0 1 ${radius * 0.7} ${-radius * 0.7} Z`}
                    fill={MALKUTH_FOUR_ELEMENTS.citrine}
                  />
                  <path
                    d={`M 0 0 L ${radius * 0.7} ${-radius * 0.7} A ${radius} ${radius} 0 0 1 ${radius * 0.7} ${radius * 0.7} Z`}
                    fill={MALKUTH_FOUR_ELEMENTS.olive}
                  />
                  <path
                    d={`M 0 0 L ${radius * 0.7} ${radius * 0.7} A ${radius} ${radius} 0 0 1 ${-radius * 0.7} ${radius * 0.7} Z`}
                    fill={MALKUTH_FOUR_ELEMENTS.black}
                  />
                  <path
                    d={`M 0 0 L ${-radius * 0.7} ${radius * 0.7} A ${radius} ${radius} 0 0 1 ${-radius * 0.7} ${-radius * 0.7} Z`}
                    fill={MALKUTH_FOUR_ELEMENTS.russet}
                  />
                </g>
              ) : (
                <circle r={radius - 2} fill={swatch.hex} fillOpacity="0.16" />
              )}

              {/* Crown Jewel Dot showing pure Liber 777 Color Scale pigment */}
              <circle
                cx="0"
                cy={-radius + 6.5}
                r="3.6"
                fill={swatch.hex}
                stroke="var(--border-strong)"
                strokeWidth="0.65"
              />

              {/* Number + Chinese Sephirah Name */}
              <text
                y="-0.5"
                textAnchor="middle"
                fill="var(--text-main)"
                fontSize={isDom ? "11.5" : "10.5"}
                fontWeight="700"
                fontFamily="var(--font-serif-tc), serif"
              >
                {node.number}.{node.zhName}
              </text>

              {/* Context Sub-Label: Natal Sign+Score OR Tarot Hit */}
              <text
                y="11.5"
                textAnchor="middle"
                fill={isDom ? "var(--accent-brand)" : "var(--text-muted)"}
                fontSize="8.3"
                fontWeight="600"
                fontFamily="var(--font-mono), monospace"
              >
                {mode === "tarot"
                  ? hasTarotHit
                    ? `${tarotHits[0].slice(0, 4)}`
                    : node.hebrew
                  : act
                  ? `${act.planetSign.replace("座", "")}·${score}`
                  : node.name}
              </text>

              {/* Status Micro-Badge */}
              {(mode === "natal" && (isDom || isLow)) || hasTarotHit ? (
                <g transform={`translate(${radius + 4}, ${-radius + 2})`}>
                  <rect
                    x="-15"
                    y="-7"
                    width="30"
                    height="13.5"
                    rx="6.75"
                    fill={
                      mode === "tarot"
                        ? "var(--accent-gold)"
                        : isDom
                        ? "var(--accent-brand)"
                        : "var(--accent-gold)"
                    }
                  />
                  <text x="0" y="2.5" textAnchor="middle" fill="#ffffff" fontSize="7.5" fontWeight="700">
                    {mode === "tarot" ? `${tarotHits.length}牌` : isDom ? "主導" : "修復"}
                  </text>
                </g>
              ) : null}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
