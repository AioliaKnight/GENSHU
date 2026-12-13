"use client";

import React, { useMemo, useState } from "react";
import {
  HERMETIC_THREE_VEILS,
  KABBALAH_22_PATHS,
  KABBALAH_SVG_HEIGHT,
  KABBALAH_SVG_WIDTH,
  LIGHTNING_FLASH_SEQUENCE,
  SEPHIROTH_10_NODES,
  SEPHIROTH_MAP,
  SERPENT_OF_WISDOM_NODES,
  THREE_NEGATIVE_VEILS,
  type KabbalahPathDef,
  type SephirahId,
} from "@/lib/data/kabbalahTreeDB";
import type { NatalKabbalahProfile, NatalSephirahActivation } from "@/lib/engines/natalKabbalahEngine";
import { Compass, Flame, Sparkles, Zap } from "lucide-react";

type FlowOverlayMode = "natal_paths" | "lightning" | "serpent";

export interface NatalKabbalahTreeSvgProps {
  profile: NatalKabbalahProfile;
  selectedSephirahId: SephirahId | null;
  selectedPathNumber: number | null;
  onSelectSephirah: (id: SephirahId) => void;
  onSelectPath: (path: KabbalahPathDef) => void;
  onOpen3D?: () => void;
}

const LIGHTNING_POLY = LIGHTNING_FLASH_SEQUENCE.map((id) => {
  const n = SEPHIROTH_MAP[id];
  return `${n.x},${n.y}`;
}).join(" ");

const SERPENT_POLY = SERPENT_OF_WISDOM_NODES.map((id) => {
  const n = SEPHIROTH_MAP[id];
  return `${n.x},${n.y}`;
}).join(" ");

/**
 * CIS-Native Interactive Natal Kabbalah Tree of Life SVG
 * Designed to match GENSHU Flat Wabi-Sabi CIS (Xuan-Paper Day & Pine-Soot Ink Night)
 * with subtle living animations respecting prefers-reduced-motion.
 */
export function NatalKabbalahTreeSvg({
  profile,
  selectedSephirahId,
  selectedPathNumber,
  onSelectSephirah,
  onSelectPath,
  onOpen3D,
}: NatalKabbalahTreeSvgProps) {
  const [flowMode, setFlowMode] = useState<FlowOverlayMode>("natal_paths");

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

  return (
    <div className="surface-card rounded-xl border border-[var(--border-subtle)] overflow-hidden flex flex-col">
      {/* Compact Header & Flow Mode Toggle */}
      <div className="px-3.5 py-2.5 border-b border-[var(--border-subtle)]/75 flex flex-wrap items-center justify-between gap-2 bg-[var(--bg-card)]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-[var(--accent-brand)] shrink-0 kabbalah-beacon-dot" />
          <span className="font-serif-editorial font-bold text-xs sm:text-sm text-[var(--text-main)] truncate">
            本命生命之樹星圖 · Etz Chaim
          </span>
        </div>
        <div className="inline-flex p-0.5 rounded-lg segmented-track gap-0.5">
          {(
            [
              ["natal_paths", "本命路徑", Sparkles],
              ["lightning", "閃電降世", Zap],
              ["serpent", "智慧歸返", Flame],
            ] as const
          ).map(([mode, label, Icon]) => (
            <button
              key={mode}
              type="button"
              onClick={() => setFlowMode(mode)}
              className={`px-2 py-1 rounded-md text-[10.5px] font-semibold flex items-center gap-1 cursor-pointer transition-colors ${
                flowMode === mode
                  ? "btn-imperial"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              <Icon className="w-3 h-3 shrink-0" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Archival Xuan-Paper / Pine-Soot Interactive SVG Stage */}
      <div className="relative bg-[var(--bg-reading-well)] px-2 sm:px-4 py-3 flex-1 flex flex-col items-center justify-center">
        {/* Subtle Corner Hairline Accents */}
        <span className="pointer-events-none absolute top-2 left-2 w-3 h-3 border-t border-l border-[var(--accent-gold)]/45" />
        <span className="pointer-events-none absolute top-2 right-2 w-3 h-3 border-t border-r border-[var(--accent-gold)]/45" />
        <span className="pointer-events-none absolute bottom-2 left-2 w-3 h-3 border-b border-l border-[var(--accent-gold)]/45" />
        <span className="pointer-events-none absolute bottom-2 right-2 w-3 h-3 border-b border-r border-[var(--accent-gold)]/45" />

        <svg
          viewBox={`0 0 ${KABBALAH_SVG_WIDTH} ${KABBALAH_SVG_HEIGHT}`}
          className="w-full max-w-[430px] h-auto select-none"
          role="img"
          aria-label="本命卡巴拉生命之樹互動星圖"
        >
          <defs>
            {/* Subtle radial ambient wash matching CIS brand & tea-gold */}
            <radialGradient id="natalTreeAmbient" cx="50%" cy="46%" r="54%">
              <stop offset="0%" stopColor="var(--accent-gold)" stopOpacity="0.11" />
              <stop offset="55%" stopColor="var(--accent-brand)" stopOpacity="0.045" />
              <stop offset="100%" stopColor="var(--accent-brand)" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="soulPathGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--accent-gold)" stopOpacity="0.95" />
              <stop offset="100%" stopColor="var(--accent-cinnabar)" stopOpacity="0.85" />
            </linearGradient>
            <linearGradient id="yearPathGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--accent-brand)" stopOpacity="0.95" />
              <stop offset="100%" stopColor="var(--accent-jade)" stopOpacity="0.85" />
            </linearGradient>
          </defs>

          {/* Soft ambient backdrop */}
          <rect
            x="0"
            y="0"
            width={KABBALAH_SVG_WIDTH}
            height={KABBALAH_SVG_HEIGHT}
            fill="url(#natalTreeAmbient)"
            rx="12"
          />

          {/* Slow-rotating Sacred Geometry Astrolabe Compass behind Tiphareth */}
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
              r="168"
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth="0.6"
              strokeDasharray="1 9"
            />
          </g>

          {/* Three Negative Veils (Ain / Ain Soph / Ain Soph Aur) at top */}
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
              fontSize="9"
              letterSpacing="1.6"
              fontFamily="var(--font-mono), monospace"
            >
              0 AIN · 00 AIN SOPH · 000 AIN SOPH AUR
            </text>
          </g>

          {/* Three Vertical Pillar Hairlines & Editorial Labels */}
          {[
            { x: 102, label: "嚴厲柱 · 結構" },
            { x: 230, label: "溫和柱 · 平衡" },
            { x: 358, label: "慈悲柱 · 擴張" },
          ].map((col) => (
            <g key={col.label}>
              <line
                x1={col.x}
                y1="62"
                x2={col.x}
                y2="646"
                stroke="var(--border-subtle)"
                strokeWidth="0.9"
                strokeDasharray="2 6"
              />
              <text
                x={col.x}
                y="672"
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
            <g key={v.id} opacity="0.55">
              <line
                x1="34"
                y1={v.y}
                x2={KABBALAH_SVG_WIDTH - 34}
                y2={v.y}
                stroke="var(--border-strong)"
                strokeWidth="0.75"
                strokeDasharray="4 6"
              />
              <text
                x="36"
                y={v.y - 4}
                fill="var(--text-muted)"
                fontSize="8.5"
                fontFamily="var(--font-mono), monospace"
              >
                {v.zhName}
              </text>
            </g>
          ))}

          {/* 22 Paths of Wisdom */}
          {KABBALAH_22_PATHS.map((path) => {
            const a = SEPHIROTH_MAP[path.from];
            const b = SEPHIROTH_MAP[path.to];
            if (!a || !b) return null;

            const isSoul = path.pathNumber === soulPathNum;
            const isYear = path.pathNumber === yearPathNum;
            const isSelected = path.pathNumber === selectedPathNumber;
            const isHighlighted = (flowMode === "natal_paths" && (isSoul || isYear)) || isSelected;

            const midX = a.x + (b.x - a.x) * path.labelT;
            const midY = a.y + (b.y - a.y) * path.labelT;

            return (
              <g
                key={path.pathNumber}
                onClick={() => onSelectPath(path)}
                className="cursor-pointer group"
              >
                {/* Invisible wider hit target */}
                <line
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke="transparent"
                  strokeWidth="12"
                />

                {/* Base archival path line */}
                <line
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={
                    isSoul
                      ? "url(#soulPathGrad)"
                      : isYear
                      ? "url(#yearPathGrad)"
                      : isSelected
                      ? "var(--accent-gold)"
                      : "var(--border-strong)"
                  }
                  strokeWidth={isHighlighted ? (isSoul ? 4.2 : 3.4) : 1.35}
                  strokeOpacity={isHighlighted ? 0.92 : flowMode === "natal_paths" ? 0.42 : 0.25}
                  strokeLinecap="round"
                  className="transition-all duration-300"
                />

                {/* Living directional energy dash on Soul / Year Path */}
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
                    className={isSoul ? "kabbalah-path-flow-gold" : "kabbalah-path-flow-brand"}
                  />
                )}

                {/* Hebrew letter pill on highlighted paths */}
                {isHighlighted && (
                  <g transform={`translate(${midX}, ${midY})`}>
                    <rect
                      x="-22"
                      y="-10"
                      width="44"
                      height="20"
                      rx="10"
                      fill="var(--bg-card)"
                      stroke={isSoul ? "var(--accent-gold)" : "var(--accent-brand)"}
                      strokeWidth="1.35"
                    />
                    <text
                      x="0"
                      y="3.5"
                      textAnchor="middle"
                      fill={isSoul ? "var(--accent-gold)" : "var(--accent-brand)"}
                      fontSize="9.5"
                      fontWeight="700"
                    >
                      {path.hebrewLetter} {isSoul ? "靈魂" : isYear ? "流年" : path.pathNumber}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Optional Lightning Flash or Serpent of Wisdom Overlay */}
          {flowMode === "lightning" && (
            <g className="pointer-events-none">
              <polyline
                points={LIGHTNING_POLY}
                fill="none"
                stroke="var(--accent-gold)"
                strokeWidth="3.2"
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
                strokeWidth="3.2"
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

          {/* Hidden 11th Node: Da'ath (Abyss Knowledge) */}
          {daathNode && (
            <g
              transform={`translate(${daathNode.x}, ${daathNode.y})`}
              onClick={() => onSelectSephirah("daath")}
              className="cursor-pointer"
              opacity={selectedSephirahId === "daath" ? 1 : 0.65}
            >
              <circle
                r="17"
                fill="var(--bg-card)"
                fillOpacity="0.72"
                stroke={selectedSephirahId === "daath" ? "var(--accent-gold)" : "var(--border-strong)"}
                strokeWidth="1.2"
                strokeDasharray="3 3"
              />
              <text
                y="-1"
                textAnchor="middle"
                fill="var(--text-muted)"
                fontSize="9"
                fontWeight="700"
              >
                知識
              </text>
              <text
                y="9"
                textAnchor="middle"
                fill="var(--text-muted)"
                fontSize="7.5"
                fontFamily="var(--font-mono), monospace"
              >
                Da&apos;ath
              </text>
            </g>
          )}

          {/* 10 Sephiroth Nodes with Natal Activation Gauges */}
          {SEPHIROTH_10_NODES.map((node, index) => {
            const act = activationMap[node.id];
            const score = act?.activationScore ?? 65;
            const isDom = node.id === domId;
            const isLow = node.id === lowId;
            const isSelected = selectedSephirahId === node.id;
            const radius = isDom ? 29 : 25;
            const ringR = radius + 4.5;
            const circ = 2 * Math.PI * ringR;
            const dashOffset = circ * (1 - score / 100);
            const ringStroke = isDom
              ? "var(--accent-brand)"
              : isLow
              ? "var(--accent-gold)"
              : act?.statusTag === "核心顯化"
              ? "var(--accent-brand)"
              : "var(--accent-gold)";

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => onSelectSephirah(node.id)}
                className="cursor-pointer kabbalah-sephirah-node"
                style={{ animationDelay: `${index * 45}ms` }}
              >
                {/* Dominant Sephirah gentle breathing aura & ripple */}
                {isDom && (
                  <>
                    <circle
                      r={radius + 11}
                      fill="var(--accent-brand)"
                      className="kabbalah-node-breathe"
                    />
                    <circle
                      r={radius + 5}
                      fill="none"
                      stroke="var(--accent-brand)"
                      strokeWidth="1.4"
                      className="kabbalah-node-ripple"
                    />
                  </>
                )}

                {/* Tikkun (Quietest) Sephirah subtle dashed gold focus halo */}
                {isLow && !isDom && (
                  <circle
                    r={radius + 9}
                    fill="none"
                    stroke="var(--accent-gold)"
                    strokeWidth="1.15"
                    strokeDasharray="3 4"
                    opacity="0.75"
                  />
                )}

                {/* Active Selection Focus Ring */}
                {isSelected && (
                  <circle
                    r={radius + 9.5}
                    fill="none"
                    stroke="var(--text-main)"
                    strokeWidth="1.6"
                    strokeOpacity="0.8"
                  />
                )}

                {/* Radial Activation Gauge Track */}
                <circle
                  r={ringR}
                  fill="none"
                  stroke="var(--border-subtle)"
                  strokeWidth="2.4"
                />

                {/* Radial Activation Gauge Fill */}
                <circle
                  r={ringR}
                  fill="none"
                  stroke={ringStroke}
                  strokeWidth={isDom || isSelected ? "3" : "2.4"}
                  strokeDasharray={circ}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                  transform="rotate(-90)"
                  className="kabbalah-ring-draw"
                />

                {/* Main Xuan-Paper / Inkstone Node Disc */}
                <circle
                  r={radius}
                  fill="var(--bg-card)"
                  stroke={
                    isSelected
                      ? "var(--accent-brand)"
                      : isDom
                      ? "var(--accent-brand)"
                      : "var(--border-strong)"
                  }
                  strokeWidth={isSelected || isDom ? "1.8" : "1.15"}
                />

                {/* Liber 777 Queen-Scale Accent Dot at top of disc */}
                <circle
                  cx="0"
                  cy={-radius + 6.5}
                  r="3.2"
                  fill={node.fourScales.queen.hex}
                  stroke="var(--border-strong)"
                  strokeWidth="0.6"
                />

                {/* Node Number + Chinese Title */}
                <text
                  y="-1"
                  textAnchor="middle"
                  fill="var(--text-main)"
                  fontSize={isDom ? "11.5" : "10.5"}
                  fontWeight="700"
                  fontFamily="var(--font-serif-tc), serif"
                >
                  {node.number}.{node.zhName}
                </text>

                {/* Mapped Planet Sign or Score */}
                <text
                  y="11"
                  textAnchor="middle"
                  fill={isDom ? "var(--accent-brand)" : "var(--text-muted)"}
                  fontSize="8.5"
                  fontWeight="600"
                  fontFamily="var(--font-mono), monospace"
                >
                  {act ? `${act.planetSign.replace("座", "")}·${score}` : node.name}
                </text>

                {/* Dominant / Tikkun micro-badge */}
                {(isDom || isLow) && (
                  <g transform={`translate(${radius + 4}, ${-radius + 2})`}>
                    <rect
                      x="-14"
                      y="-7"
                      width="28"
                      height="13"
                      rx="6.5"
                      fill={isDom ? "var(--accent-brand)" : "var(--accent-gold)"}
                    />
                    <text
                      x="0"
                      y="2.5"
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="7.5"
                      fontWeight="700"
                    >
                      {isDom ? "主導" : "修復"}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Interactive Legend Footer */}
      <div className="px-3.5 py-2.5 border-t border-[var(--border-subtle)]/75 bg-[var(--bg-card)] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-brand)]" />
            <span>核心主導 / 流年路徑</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-gold)]" />
            <span>靈魂路徑 / 修復焦點</span>
          </span>
        </div>
        {onOpen3D && (
          <button
            type="button"
            onClick={onOpen3D}
            className="inline-flex items-center gap-1 font-semibold tone-brand hover:underline cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>3D 星圖與塔羅投影 →</span>
          </button>
        )}
      </div>
    </div>
  );
}
