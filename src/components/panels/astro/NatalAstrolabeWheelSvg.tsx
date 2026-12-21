"use client";

import React, { useEffect, useMemo, useState } from "react";
import type {
  NatalAspect,
  NatalChartResult,
  NatalPlanetPosition,
} from "@/lib/types";
import type { AstroDeepAnalysis } from "@/lib/engines/astroDeepAnalysisEngine";
import {
  DECAN_INDEX_TO_MINOR_ID,
  getDecanTarotCardByLongitude,
  type TarotSpreadNatalReport,
} from "@/lib/engines/astroTarotBridgeEngine";
import { ZODIAC_DECANS_36_DB } from "@/lib/data/astroClassicsCanonDB";
import { Filter, Sparkles, Wand2 } from "lucide-react";

const ZODIAC_RING = [
  { name: "牡羊座", short: "牡羊", symbol: "♈\uFE0E", element: "火" as const, modality: "開創" as const, color: "var(--wuxing-fire)", tint: "var(--wuxing-fire-bg)" },
  { name: "金牛座", short: "金牛", symbol: "♉\uFE0E", element: "土" as const, modality: "固定" as const, color: "var(--wuxing-earth)", tint: "var(--wuxing-earth-bg)" },
  { name: "雙子座", short: "雙子", symbol: "♊\uFE0E", element: "風" as const, modality: "變動" as const, color: "var(--wuxing-water)", tint: "var(--wuxing-water-bg)" },
  { name: "巨蟹座", short: "巨蟹", symbol: "♋\uFE0E", element: "水" as const, modality: "開創" as const, color: "var(--wuxing-wood)", tint: "var(--wuxing-wood-bg)" },
  { name: "獅子座", short: "獅子", symbol: "♌\uFE0E", element: "火" as const, modality: "固定" as const, color: "var(--wuxing-fire)", tint: "var(--wuxing-fire-bg)" },
  { name: "處女座", short: "處女", symbol: "♍\uFE0E", element: "土" as const, modality: "變動" as const, color: "var(--wuxing-earth)", tint: "var(--wuxing-earth-bg)" },
  { name: "天秤座", short: "天秤", symbol: "♎\uFE0E", element: "風" as const, modality: "開創" as const, color: "var(--wuxing-water)", tint: "var(--wuxing-water-bg)" },
  { name: "天蠍座", short: "天蠍", symbol: "♏\uFE0E", element: "水" as const, modality: "固定" as const, color: "var(--wuxing-wood)", tint: "var(--wuxing-wood-bg)" },
  { name: "射手座", short: "射手", symbol: "♐\uFE0E", element: "火" as const, modality: "變動" as const, color: "var(--wuxing-fire)", tint: "var(--wuxing-fire-bg)" },
  { name: "摩羯座", short: "摩羯", symbol: "♑\uFE0E", element: "土" as const, modality: "開創" as const, color: "var(--wuxing-earth)", tint: "var(--wuxing-earth-bg)" },
  { name: "水瓶座", short: "水瓶", symbol: "♒\uFE0E", element: "風" as const, modality: "固定" as const, color: "var(--wuxing-water)", tint: "var(--wuxing-water-bg)" },
  { name: "雙魚座", short: "雙魚", symbol: "♓\uFE0E", element: "水" as const, modality: "變動" as const, color: "var(--wuxing-wood)", tint: "var(--wuxing-wood-bg)" },
];

export type AstroWheelAspectFilter = "all" | "focused" | "harmony" | "tension";

function describeArcSector(
  cx: number,
  cy: number,
  rInner: number,
  rOuter: number,
  startRad: number,
  endRad: number
) {
  const x1 = cx + rOuter * Math.cos(startRad);
  const y1 = cy - rOuter * Math.sin(startRad);
  const x2 = cx + rOuter * Math.cos(endRad);
  const y2 = cy - rOuter * Math.sin(endRad);
  const x3 = cx + rInner * Math.cos(endRad);
  const y3 = cy - rInner * Math.sin(endRad);
  const x4 = cx + rInner * Math.cos(startRad);
  const y4 = cy - rInner * Math.sin(startRad);
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rOuter} ${rOuter} 0 0 0 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)} A ${rInner} ${rInner} 0 0 1 ${x4.toFixed(1)} ${y4.toFixed(1)} Z`;
}

export interface NatalAstrolabeWheelSvgProps {
  chart: NatalChartResult;
  deep: AstroDeepAnalysis;
  selectedPlanet: NatalPlanetPosition;
  onSelectPlanet: (planet: NatalPlanetPosition) => void;
  aspectFilter: AstroWheelAspectFilter;
  onChangeAspectFilter: (f: AstroWheelAspectFilter) => void;
  focusedAspectIdx: number | null;
  onChangeFocusedAspectIdx: (idx: number | null) => void;
  showLotsOnWheel: boolean;
  onToggleLots: () => void;
  showTransitsOnWheel: boolean;
  onToggleTransits: () => void;
  showTarotRing: boolean;
  onToggleTarotRing: () => void;
  tarotSpreadReport?: TarotSpreadNatalReport | null;
  onClickLot?: () => void;
  onOpenTarotBridgeTab?: () => void;
}

export function NatalAstrolabeWheelSvg({
  chart,
  deep,
  selectedPlanet,
  onSelectPlanet,
  aspectFilter,
  onChangeAspectFilter,
  focusedAspectIdx,
  onChangeFocusedAspectIdx,
  showLotsOnWheel,
  onToggleLots,
  showTransitsOnWheel,
  onToggleTransits,
  showTarotRing,
  onToggleTarotRing,
  tarotSpreadReport,
  onClickLot,
  onOpenTarotBridgeTab,
}: NatalAstrolabeWheelSvgProps) {
  const [hoveredDecanIdx, setHoveredDecanIdx] = useState<number | null>(null);
  const [wheelStageTheme, setWheelStageTheme] = useState<"auto" | "xuan" | "obsidian">("auto");
  const [isSiteInkTheme, setIsSiteInkTheme] = useState(false);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const syncTheme = () => {
      setIsSiteInkTheme(document.documentElement.classList.contains("theme-ink"));
    };
    syncTheme();
    const obs = new MutationObserver(syncTheme);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);

  const isObsidianStage =
    wheelStageTheme === "obsidian" || (wheelStageTheme === "auto" && isSiteInkTheme);

  // Museum-Grade Celestial Astrolabe Geometry (540 x 540)
  const size = 540;
  const cx = size / 2;
  const cy = size / 2;
  const rCompass = 256;
  const rTransitRing = 240;
  const rDecanOuter = 224;
  const rZodiacOuter = showTarotRing ? 204 : 216;
  const rTick = rZodiacOuter - 7;
  const rSignInner = 166;
  const rHouseInner = 144;
  const rAspect = 84;

  const ascSignIdx = Math.max(
    0,
    ZODIAC_RING.findIndex((z) => chart.ascendantSign.startsWith(z.short))
  );
  const ascTotalDeg = ascSignIdx * 30 + chart.ascendantDegree;
  const mcSignIdx = Math.max(
    0,
    ZODIAC_RING.findIndex((z) => chart.midheavenSign.startsWith(z.short))
  );
  const mcTotalDeg = mcSignIdx * 30 + chart.midheavenDegree;

  const toSvgRad = (eclLon: number) => {
    const rel = 180 + (eclLon - ascTotalDeg);
    return (rel * Math.PI) / 180;
  };

  const polar = (r: number, eclLon: number) => {
    const rad = toSvgRad(eclLon);
    return { x: cx + r * Math.cos(rad), y: cy - r * Math.sin(rad) };
  };

  const placedPlanets = useMemo(() => {
    const sorted = [...chart.planets].sort((a, b) => a.longitude - b.longitude);
    const lanes: { lon: number; lane: number }[] = [];
    const laneMap = new Map<string, { displayLon: number; r: number }>();

    for (const p of sorted) {
      let chosenLane = 0;
      for (let l = 0; l < 3; l++) {
        const clash = lanes.some(
          (prev) =>
            prev.lane === l &&
            Math.min(
              Math.abs(prev.lon - p.longitude),
              360 - Math.abs(prev.lon - p.longitude)
            ) < 13.5
        );
        if (!clash) {
          chosenLane = l;
          break;
        }
        chosenLane = l;
      }
      lanes.push({ lon: p.longitude, lane: chosenLane });
      const radiusByLane = [124, 103, 136][chosenLane] ?? 124;
      laneMap.set(p.key, { displayLon: p.longitude, r: radiusByLane });
    }

    // Second-pass angular push for same-lane stelliums (inspired by AstroChart collision solver)
    for (let l = 0; l < 3; l++) {
      const group = sorted
        .filter((p) => {
          const rVal = laneMap.get(p.key)?.r ?? 124;
          return rVal === ([124, 103, 136][l] ?? 124);
        })
        .map((p) => ({ key: p.key, lon: laneMap.get(p.key)!.displayLon, r: laneMap.get(p.key)!.r }));
      if (group.length < 2) continue;
      for (let pass = 0; pass < 3; pass++) {
        for (let i = 0; i < group.length; i++) {
          const curr = group[i];
          const next = group[(i + 1) % group.length];
          let diff = (next.lon - curr.lon + 360) % 360;
          if (diff < 11.5) {
            const shift = (11.5 - diff) * 0.5;
            curr.lon = (curr.lon - shift + 360) % 360;
            next.lon = (next.lon + shift) % 360;
          }
        }
      }
      for (const item of group) {
        laneMap.set(item.key, { displayLon: item.lon, r: item.r });
      }
    }

    return chart.planets.map((p) => {
      const cfg = laneMap.get(p.key) || { displayLon: p.longitude, r: 124 };
      return {
        planet: p,
        r: cfg.r,
        pos: polar(cfg.r, cfg.displayLon),
        rimPos: polar(rHouseInner, p.longitude),
        aspectPos: polar(rAspect, p.longitude),
      };
    });
  }, [chart.planets, ascTotalDeg]);

  const planetDisplayMap = useMemo(() => {
    const m = new Map<string, (typeof placedPlanets)[number]>();
    for (const item of placedPlanets) {
      m.set(`${item.planet.symbol}${item.planet.name}`, item);
      m.set(item.planet.key, item);
    }
    return m;
  }, [placedPlanets]);

  const selectedLabel = `${selectedPlanet.symbol}${selectedPlanet.name}`;
  const selectedDecanIdx = Math.min(
    35,
    Math.max(0, Math.floor((((selectedPlanet.longitude % 360) + 360) % 360) / 10))
  );

  const visibleAspects = useMemo(() => {
    const base = chart.aspects.slice(0, 14);
    return base.filter((asp) => {
      if (aspectFilter === "harmony") return asp.nature === "和諧";
      if (aspectFilter === "tension") return asp.nature === "張力";
      if (aspectFilter === "focused")
        return asp.planetA === selectedLabel || asp.planetB === selectedLabel;
      return true;
    });
  }, [chart.aspects, aspectFilter, selectedLabel]);

  const selectedPlanetAspects = useMemo(() => {
    return chart.aspects.filter(
      (asp) => asp.planetA === selectedLabel || asp.planetB === selectedLabel
    );
  }, [chart.aspects, selectedLabel]);

  const triggeredPlanetSet = useMemo(
    () => new Set(tarotSpreadReport?.triggeredPlanetKeys ?? []),
    [tarotSpreadReport]
  );

  const activatedHouseSet = useMemo(
    () => new Set((tarotSpreadReport?.activatedHouses ?? []).map((h) => h.house)),
    [tarotSpreadReport]
  );

  const tarotOverlayDecanIndices = useMemo(() => {
    const map = new Map<number, { cardName: string; isReversed: boolean }>();
    if (!tarotSpreadReport) return map;
    for (const ov of tarotSpreadReport.wheelOverlays) {
      if (ov.kind === "decan") {
        const idx = Math.floor((((ov.midLon % 360) + 360) % 360) / 10);
        map.set(idx, { cardName: ov.cardName, isReversed: ov.isReversed });
      } else if (ov.kind === "sign") {
        const baseIdx = Math.floor((((ov.startLon % 360) + 360) % 360) / 10);
        for (let k = 0; k < 3; k++) {
          if (!map.has((baseIdx + k) % 36)) {
            map.set((baseIdx + k) % 36, {
              cardName: ov.cardName,
              isReversed: ov.isReversed,
            });
          }
        }
      }
    }
    return map;
  }, [tarotSpreadReport]);

  const activeDecanPreview = useMemo(() => {
    const idx = hoveredDecanIdx ?? selectedDecanIdx;
    const lon = idx * 10 + 5;
    return {
      idx,
      ...getDecanTarotCardByLongitude(lon),
      tarotHit: tarotOverlayDecanIndices.get(idx) ?? null,
    };
  }, [hoveredDecanIdx, selectedDecanIdx, tarotOverlayDecanIndices]);

  const mcPos = polar(rZodiacOuter + 14, mcTotalDeg);
  const icPos = polar(rZodiacOuter + 14, (mcTotalDeg + 180) % 360);
  const mcInner = polar(rAspect, mcTotalDeg);
  const icInner = polar(rAspect, (mcTotalDeg + 180) % 360);

  return (
    <div
      className={`relative rounded-[3px] p-3.5 sm:p-5 flex flex-col items-center space-y-3.5 transition-colors duration-300 ${
        isObsidianStage
          ? "surface-obsidian-astrolabe"
          : "surface-card border border-[var(--border-subtle)] bg-[radial-gradient(circle_at_50%_46%,var(--accent-gold-bg)_0%,var(--bg-card)_62%)]"
      }`}
    >
      {/* Control Toolbar: Aspect Filters + Celestial & Tarot Layers */}
      <div className="w-full flex flex-wrap items-center justify-between gap-2 text-[11.5px] pb-2 border-b border-[var(--border-subtle)]/70">
        <div className="flex flex-wrap items-center gap-1">
          <span className="text-[var(--text-muted)] font-semibold flex items-center gap-1 mr-1">
            <Filter className="w-3 h-3 tone-gold" />
            相位
          </span>
          {(
            [
              ["all", "全部"],
              ["focused", `聚焦${selectedPlanet.name.replace("℞", "")}`],
              ["harmony", "和諧"],
              ["tension", "張力"],
            ] as const
          ).map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                onChangeAspectFilter(k);
                onChangeFocusedAspectIdx(null);
              }}
              className={`px-2 py-1 rounded-[4px] font-semibold transition-all cursor-pointer active:scale-95 ${
                aspectFilter === k
                  ? "btn-imperial"
                  : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={onToggleTarotRing}
            className={`px-2 py-1 rounded-[4px] font-semibold transition-all cursor-pointer active:scale-95 border inline-flex items-center gap-1 ${
              showTarotRing
                ? "pill-cinnabar border-[var(--accent-cinnabar)]/45"
                : "surface-elevated border-transparent text-[var(--text-muted)]"
            }`}
            title="展開黃道 36 旬度（10°）金色黎明塔羅對照環與近期牌陣共振投影"
          >
            <Wand2 className="w-3 h-3" />
            塔羅旬度環
            {tarotSpreadReport && (
              <span className="font-mono text-[11.5px] opacity-90">
                ·{tarotSpreadReport.resonanceScore}%
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={onToggleLots}
            className={`px-2 py-1 rounded-[4px] font-semibold transition-all cursor-pointer active:scale-95 border ${
              showLotsOnWheel
                ? "pill-gold border-[var(--accent-gold)]/50"
                : "surface-elevated border-transparent text-[var(--text-muted)]"
            }`}
            title="於星盤標記希臘福點 ⊗ 與精神點 ⊙"
          >
            ⊗ 希臘點
          </button>
          <button
            type="button"
            onClick={() =>
              setWheelStageTheme((prev) =>
                prev === "auto" ? "xuan" : prev === "xuan" ? "obsidian" : "auto"
              )
            }
            className={`px-2 py-1 rounded-[4px] font-semibold transition-all cursor-pointer active:scale-95 border ${
              wheelStageTheme === "obsidian"
                ? "border-[#dfc79a]/45 bg-[#dfc79a]/12 text-[#dfc79a]"
                : wheelStageTheme === "xuan"
                ? "pill-gold border-[var(--accent-gold)]/45"
                : "surface-elevated border-[var(--border-subtle)] text-[var(--text-secondary)]"
            }`}
            title="星盤預設跟隨全站陰陽主題切換；點擊可手動切換「跟隨主題／素宣／玄墨」"
          >
            {wheelStageTheme === "auto"
              ? "跟隨主題"
              : wheelStageTheme === "xuan"
              ? "素宣星盤"
              : "玄墨星盤"}
          </button>
          {chart.liveTransits?.retrogradeRadar && (
            <button
              type="button"
              onClick={onToggleTransits}
              className={`px-2 py-1 rounded-[4px] font-semibold transition-all cursor-pointer active:scale-95 border ${
                showTransitsOnWheel
                  ? "pill-indigo border-[var(--accent-cyan)]/50"
                  : "surface-elevated border-transparent text-[var(--text-muted)]"
              }`}
              title="於星盤外圈疊加即時天象行運（水金火木土冥），逆行以硃砂色標示"
            >
              ☄ 行運環
            </button>
          )}
        </div>
      </div>

      {/* Museum-Grade Interactive Astrolabe SVG */}
      <div className="relative w-full max-w-[490px] flex items-center justify-center">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="w-full h-auto select-none"
          role="img"
          aria-label="西洋本命星盤天文儀與塔羅旬度對照圓盤"
        >
          <defs>
            <radialGradient id="astroPlateBg" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--accent-gold)" stopOpacity="0.12" />
              <stop offset="52%" stopColor="var(--bg-card)" stopOpacity="0.4" />
              <stop offset="100%" stopColor="var(--bg-card)" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="astroCoreDial" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--accent-gold)" stopOpacity="0.18" />
              <stop offset="72%" stopColor="var(--accent-cyan)" stopOpacity="0.06" />
              <stop offset="100%" stopColor="var(--bg-card)" stopOpacity="0.02" />
            </radialGradient>
            <filter id="astroSoftGlow" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="2.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <radialGradient id="astroObsidianRimHalo" cx="50%" cy="50%" r="50%">
              <stop offset="68%" stopColor="#dfc79a" stopOpacity="0" />
              <stop offset="86%" stopColor="#dfc79a" stopOpacity="0.16" />
              <stop offset="93%" stopColor="#dfc79a" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#141311" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle Astrolabe Ambient Plate */}
          <circle cx={cx} cy={cy} r={rDecanOuter + 14} fill="url(#astroPlateBg)" />

          {/* CIS v7.4 Obsidian Gold Constellation Star-Map & Brushed-Gold Orbital Halo */}
          {!isObsidianStage && (
            <g aria-hidden="true" className="pointer-events-none">
              <circle
                cx={cx}
                cy={cy}
                r={rCompass + 6}
                fill="none"
                stroke="var(--border-strong)"
                strokeWidth="0.7"
                strokeOpacity="0.32"
              />
              <g stroke="var(--accent-gold)" strokeWidth="0.6" strokeOpacity="0.28" fill="none">
                <line x1="28" y1="270" x2="512" y2="270" strokeOpacity="0.16" strokeDasharray="1.5 6" />
                <line x1="270" y1="28" x2="270" y2="512" strokeOpacity="0.16" strokeDasharray="1.5 6" />
                <polyline points="42,92 68,66 106,52" strokeOpacity="0.25" />
                <polyline points="412,68 448,54 484,82" strokeOpacity="0.25" />
                <polyline points="54,432 82,468 122,482" strokeOpacity="0.25" />
                <polyline points="426,472 462,456 492,424" strokeOpacity="0.25" />
              </g>
              <text
                x={cx}
                y="17"
                textAnchor="middle"
                fill="var(--text-muted)"
                fillOpacity="0.62"
                fontSize="8.5"
                letterSpacing="4.5"
                fontFamily="Cinzel, Georgia, serif"
              >
                GENSHU · CELESTIAL ASTROLABE
              </text>
            </g>
          )}

          {isObsidianStage && (
            <g aria-hidden="true" className="pointer-events-none">
              <circle cx={cx} cy={cy} r={rCompass + 8} fill="url(#astroObsidianRimHalo)" />
              <circle
                cx={cx}
                cy={cy}
                r={rCompass + 6}
                fill="none"
                stroke="#dfc79a"
                strokeWidth="0.7"
                strokeOpacity="0.28"
              />
              {/* Delicate Astronomical Constellation Filigree */}
              <g stroke="#dfc79a" strokeWidth="0.65" strokeOpacity="0.22" fill="none">
                <polyline points="42,92 68,66 106,52 132,74" />
                <polyline points="412,68 448,54 484,82 468,118" />
                <polyline points="54,432 82,468 122,482 104,446" />
                <polyline points="426,472 462,456 492,424 468,402" />
                <line x1="28" y1="270" x2="512" y2="270" strokeOpacity="0.10" strokeDasharray="1.5 6" />
                <line x1="270" y1="28" x2="270" y2="512" strokeOpacity="0.10" strokeDasharray="1.5 6" />
              </g>
              {[
                [42, 92, 1.5], [68, 66, 2.0], [106, 52, 1.3], [132, 74, 1.6],
                [412, 68, 1.4], [448, 54, 1.9], [484, 82, 1.5], [468, 118, 1.2],
                [54, 432, 1.5], [82, 468, 2.0], [122, 482, 1.3], [104, 446, 1.4],
                [426, 472, 1.6], [462, 456, 2.0], [492, 424, 1.4], [468, 402, 1.2],
                [76, 192, 1.1], [468, 198, 1.1], [72, 344, 1.1], [472, 348, 1.1],
              ].map(([sx, sy, sr], idx) => (
                <circle
                  key={`obs-star-${idx}`}
                  cx={sx}
                  cy={sy}
                  r={sr}
                  fill="#dfc79a"
                  fillOpacity={idx % 3 === 0 ? 0.55 : 0.34}
                />
              ))}
              {/* CIS v7.3 Western Latin-Only Micro-Signature */}
              <text
                x={cx}
                y="17"
                textAnchor="middle"
                fill="#dfc79a"
                fillOpacity="0.52"
                fontSize="8.5"
                letterSpacing="4.5"
                fontFamily="Cinzel, Georgia, serif"
              >
                GENSHU · CELESTIAL ASTROLABE
              </text>
            </g>
          )}

          {/* Slow-Rotating Engraved Brass Vernier Compass Ring */}
          <g className="astro-compass-spin" style={{ transformOrigin: `${cx}px ${cy}px` }}>
            <circle
              cx={cx}
              cy={cy}
              r={rCompass}
              fill="none"
              stroke="var(--accent-gold)"
              strokeWidth="0.95"
              strokeOpacity="0.34"
              strokeDasharray="2 7"
            />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const x = cx + rCompass * Math.cos(rad);
              const y = cy - rCompass * Math.sin(rad);
              return (
                <circle
                  key={`compass-pt-${deg}`}
                  cx={x}
                  cy={y}
                  r={deg % 90 === 0 ? 2.1 : 1.2}
                  fill="var(--accent-gold)"
                  fillOpacity={deg % 90 === 0 ? 0.6 : 0.35}
                />
              );
            })}
          </g>

          {/* NEW: 36-Decan Golden Dawn Tarot Ring (10° each) */}
          {showTarotRing && (
            <g aria-label="黃金黎明 36 旬度塔羅對照環">
              {ZODIAC_DECANS_36_DB.map((decan, idx) => {
                const startLon = decan.startLon;
                const endLon = decan.endLon;
                const midLon = startLon + 5;
                const d = describeArcSector(
                  cx,
                  cy,
                  rZodiacOuter,
                  rDecanOuter,
                  toSvgRad(startLon),
                  toSvgRad(endLon)
                );
                const isPlanetDecan = selectedDecanIdx === idx;
                const isHovered = hoveredDecanIdx === idx;
                const tarotHit = tarotOverlayDecanIndices.get(idx);
                const lblPos = polar((rZodiacOuter + rDecanOuter) / 2, midLon);
                const minorId = DECAN_INDEX_TO_MINOR_ID[idx] ?? "wands-2";
                const pipNum = minorId.split("-")[1] ?? "";
                const suitChar = minorId.startsWith("wands")
                  ? "杖"
                  : minorId.startsWith("cups")
                  ? "杯"
                  : minorId.startsWith("swords")
                  ? "劍"
                  : "幣";

                return (
                  <g
                    key={`decan-${decan.index}`}
                    className="cursor-pointer transition-opacity"
                    onMouseEnter={() => setHoveredDecanIdx(idx)}
                    onMouseLeave={() => setHoveredDecanIdx(null)}
                    onClick={() => setHoveredDecanIdx(idx)}
                  >
                    <title>
                      {decan.signZh}第{decan.decanNum}旬（{startLon % 30}°–{(endLon - 1) % 30 + 1}°）· {decan.chaldeanRulerZh}主宰 · {decan.tarotCardZh}
                    </title>
                    <path
                      d={d}
                      fill={
                        tarotHit
                          ? "var(--accent-cinnabar)"
                          : isPlanetDecan
                          ? "var(--accent-gold)"
                          : isHovered
                          ? "var(--accent-cyan)"
                          : "var(--bg-elevated)"
                      }
                      fillOpacity={
                        tarotHit
                          ? 0.28
                          : isPlanetDecan
                          ? 0.24
                          : isHovered
                          ? 0.18
                          : idx % 2 === 0
                          ? 0.52
                          : 0.28
                      }
                      stroke={
                        tarotHit
                          ? "var(--accent-cinnabar)"
                          : isPlanetDecan
                          ? "var(--accent-gold)"
                          : "var(--border-subtle)"
                      }
                      strokeWidth={tarotHit || isPlanetDecan ? 1.25 : 0.55}
                      className={tarotHit ? "astro-decan-pulse" : undefined}
                    />
                    <text
                      x={lblPos.x}
                      y={lblPos.y + 2.8}
                      textAnchor="middle"
                      fontSize="7"
                      fontWeight={tarotHit || isPlanetDecan ? "700" : "600"}
                      fill={
                        tarotHit
                          ? "var(--accent-cinnabar)"
                          : isPlanetDecan
                          ? "var(--accent-gold)"
                          : "var(--text-muted)"
                      }
                    >
                      {suitChar}
                      {pipNum}
                    </text>
                  </g>
                );
              })}
              <circle
                cx={cx}
                cy={cy}
                r={rDecanOuter}
                fill="none"
                stroke="var(--border-strong)"
                strokeWidth="1.1"
                strokeOpacity="0.7"
              />
            </g>
          )}

          {/* Subtle Center Celestial Dial */}
          <circle cx={cx} cy={cy} r={rAspect} fill="url(#astroCoreDial)" />

          {/* 12 Colored Zodiac Sign Arc Sectors + Whole-Sign Houses */}
          {ZODIAC_RING.map((sign, i) => {
            const startLon = i * 30;
            const endLon = startLon + 30;
            const midLon = startLon + 15;
            const d = describeArcSector(
              cx,
              cy,
              rSignInner,
              rZodiacOuter,
              toSvgRad(startLon),
              toSvgRad(endLon)
            );
            const symPos = polar(rSignInner + (rZodiacOuter - rSignInner) * 0.62, midLon);
            const txtPos = polar(rSignInner + (rZodiacOuter - rSignInner) * 0.26, midLon);
            const isSelectedSign = selectedPlanet.sign === sign.name;
            const pHouseLine1 = polar(rAspect, startLon);
            const pHouseLine2 = polar(rZodiacOuter, startLon);

            const houseNum = ((i - ascSignIdx + 12) % 12) + 1;
            const housePos = polar((rSignInner + rHouseInner) / 2, midLon);
            const isAngularHouse =
              houseNum === 1 || houseNum === 4 || houseNum === 7 || houseNum === 10;
            const isTarotActivatedHouse = activatedHouseSet.has(houseNum);

            return (
              <g key={sign.name}>
                <path
                  d={d}
                  fill={sign.tint}
                  fillOpacity={isSelectedSign ? 1 : 0.72}
                  stroke={isSelectedSign ? sign.color : "var(--border-subtle)"}
                  strokeWidth={isSelectedSign ? 1.55 : 0.75}
                />
                {/* Subtle Whole-Sign House Divider */}
                <line
                  x1={pHouseLine1.x}
                  y1={pHouseLine1.y}
                  x2={pHouseLine2.x}
                  y2={pHouseLine2.y}
                  stroke={isAngularHouse ? "var(--border-strong)" : "var(--border-subtle)"}
                  strokeWidth={isAngularHouse ? 1.05 : 0.7}
                  strokeOpacity={isAngularHouse ? 0.75 : 0.55}
                />
                {/* Zodiac Glyph */}
                <text
                  x={symPos.x}
                  y={symPos.y + 4.5}
                  textAnchor="middle"
                  fontSize="14"
                  fontWeight="bold"
                  fill={sign.color}
                >
                  {sign.symbol}
                </text>
                {/* Zodiac Chinese Short Name */}
                <text
                  x={txtPos.x}
                  y={txtPos.y + 3}
                  textAnchor="middle"
                  fontSize="7.6"
                  fontWeight="600"
                  fill="var(--text-muted)"
                >
                  {sign.short}
                </text>
                {/* Whole-Sign House Number + Tarot Activation Dot */}
                <text
                  x={housePos.x}
                  y={housePos.y + 3.4}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontFamily="monospace"
                  fontWeight={isAngularHouse || isTarotActivatedHouse ? "bold" : "600"}
                  fill={
                    isTarotActivatedHouse
                      ? "var(--accent-cinnabar)"
                      : isAngularHouse
                      ? "var(--accent-gold)"
                      : "var(--text-muted)"
                  }
                >
                  {houseNum}
                </text>
                {isTarotActivatedHouse && (
                  <circle
                    cx={housePos.x}
                    cy={housePos.y - 7.5}
                    r={2.2}
                    fill="var(--accent-cinnabar)"
                    className="astro-decan-pulse"
                  />
                )}
              </g>
            );
          })}

          {/* Precision 5-Degree Engraved Brass Ruler Ticks */}
          {Array.from({ length: 72 }, (_, idx) => {
            const deg = idx * 5;
            const isMajor = deg % 10 === 0;
            const p1 = polar(isMajor ? rTick - 2 : rTick + 1.5, deg);
            const p2 = polar(rZodiacOuter, deg);
            return (
              <line
                key={`tick-${deg}`}
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                stroke="var(--border-strong)"
                strokeWidth={isMajor ? 1.05 : 0.55}
                strokeOpacity={isMajor ? 0.65 : 0.35}
              />
            );
          })}

          {/* Concentric Structural Astrolabe Brass Rings */}
          <circle cx={cx} cy={cy} r={rZodiacOuter} fill="none" stroke="var(--border-strong)" strokeWidth="1.6" />
          <circle cx={cx} cy={cy} r={rSignInner} fill="none" stroke="var(--border-strong)" strokeWidth="1.15" />
          <circle cx={cx} cy={cy} r={rHouseInner} fill="none" stroke="var(--border-subtle)" strokeWidth="0.95" />
          <circle cx={cx} cy={cy} r={rAspect} fill="none" stroke="var(--border-strong)" strokeWidth="1.05" strokeDasharray="3 3" />

          {/* ASC–DSC Horizon Axis */}
          <line
            x1={cx - rZodiacOuter - 16}
            y1={cy}
            x2={cx + rZodiacOuter + 16}
            y2={cy}
            stroke="var(--accent-cinnabar)"
            strokeWidth="1.25"
            strokeDasharray="4 4"
            opacity={0.72}
          />
          <rect x={8} y={cy - 9.5} width={30} height={19} rx={5} fill="var(--accent-cinnabar)" />
          <text x={23} y={cy + 3.2} textAnchor="middle" fontSize="8.8" fontWeight="bold" fill="var(--bg-card)">
            ASC
          </text>
          <rect
            x={size - 38}
            y={cy - 9.5}
            width={30}
            height={19}
            rx={5}
            fill="var(--bg-card)"
            stroke="var(--border-strong)"
            strokeWidth="1"
          />
          <text x={size - 23} y={cy + 3.2} textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="var(--text-muted)">
            DSC
          </text>

          {/* MC–IC Meridian Axis */}
          <line
            x1={mcInner.x}
            y1={mcInner.y}
            x2={mcPos.x}
            y2={mcPos.y}
            stroke="var(--accent-gold)"
            strokeWidth="1.25"
            strokeDasharray="3 3"
            opacity={0.78}
          />
          <line
            x1={icInner.x}
            y1={icInner.y}
            x2={icPos.x}
            y2={icPos.y}
            stroke="var(--accent-gold)"
            strokeWidth="0.9"
            strokeDasharray="2 4"
            opacity={0.45}
          />
          <circle cx={mcPos.x} cy={mcPos.y} r={10} fill="var(--bg-card)" stroke="var(--accent-gold)" strokeWidth="1.2" />
          <text x={mcPos.x} y={mcPos.y + 3.2} textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="var(--accent-gold)">
            MC
          </text>

          {/* Aspect Chords with Interactive Highlighting & Flow Animation */}
          {visibleAspects.map((asp, idx) => {
            const itemA = planetDisplayMap.get(asp.planetA);
            const itemB = planetDisplayMap.get(asp.planetB);
            if (!itemA || !itemB) return null;

            const involvesSelected =
              asp.planetA === selectedLabel || asp.planetB === selectedLabel;
            const isExplicitAspect = focusedAspectIdx === idx;
            const isEmphasized = isExplicitAspect || involvesSelected;

            const stroke =
              asp.nature === "和諧"
                ? "var(--accent-jade)"
                : asp.nature === "張力"
                ? "var(--accent-cinnabar)"
                : "var(--accent-gold)";

            return (
              <line
                key={`${asp.planetA}-${asp.planetB}-${idx}`}
                x1={itemA.aspectPos.x}
                y1={itemA.aspectPos.y}
                x2={itemB.aspectPos.x}
                y2={itemB.aspectPos.y}
                stroke={stroke}
                strokeWidth={isExplicitAspect ? 2.6 : involvesSelected ? 1.95 : 1}
                strokeOpacity={
                  focusedAspectIdx !== null
                    ? isExplicitAspect
                      ? 0.96
                      : 0.14
                    : involvesSelected
                    ? 0.88
                    : 0.24
                }
                className={isEmphasized ? "aspect-flow cursor-pointer" : "cursor-pointer"}
                onClick={() => onChangeFocusedAspectIdx(isExplicitAspect ? null : idx)}
              />
            );
          })}

          {/* Center Core Emblem */}
          <g className="pointer-events-none">
            <circle
              cx={cx}
              cy={cy}
              r={26}
              fill="var(--bg-card)"
              fillOpacity="0.88"
              stroke="var(--border-subtle)"
              strokeWidth="0.9"
            />
            <text
              x={cx}
              y={cy - 3}
              textAnchor="middle"
              fontSize="8.2"
              fontWeight="700"
              fill="var(--accent-gold)"
            >
              {deep.sect.type === "diurnal" ? "☀ 日生盤" : "☽ 夜生盤"}
            </text>
            <text
              x={cx}
              y={cy + 9}
              textAnchor="middle"
              fontSize="7.4"
              fill="var(--text-muted)"
            >
              {tarotSpreadReport
                ? `共振 ${tarotSpreadReport.resonanceScore}%`
                : `${selectedPlanet.symbol} ${selectedPlanet.degreeInSign}°`}
            </text>
          </g>

          {/* Plotted Planets with Rim Leader Lines, Dignity Dots, Breathing Halo & Tarot Resonance Ring */}
          {placedPlanets.map(({ planet: p, pos, rimPos }) => {
            const isSel = selectedPlanet.key === p.key;
            const isRetro = p.name.includes("℞");
            const isTarotHit = triggeredPlanetSet.has(p.key);
            const isConnected = selectedPlanetAspects.some(
              (asp) =>
                (asp.planetA === selectedLabel && asp.planetB === `${p.symbol}${p.name}`) ||
                (asp.planetB === selectedLabel && asp.planetA === `${p.symbol}${p.name}`)
            );
            const dig = deep.dignityMap[p.key];
            const dignityDotColor =
              dig && dig.score >= 4
                ? "var(--accent-jade)"
                : dig && dig.score <= -4
                ? "var(--accent-cinnabar)"
                : null;

            return (
              <g
                key={p.key}
                className="cursor-pointer"
                onClick={() => {
                  onSelectPlanet(p);
                  onChangeFocusedAspectIdx(null);
                  setHoveredDecanIdx(null);
                }}
              >
                <title>
                  {p.symbol} {p.name} · {p.sign} {p.degreeInSign}°（第 {p.house} 宮）
                  {isTarotHit ? " · 與近期塔羅牌陣直接共振" : ""}
                </title>
                {/* Exact Ecliptic Degree Pointer */}
                <line
                  x1={rimPos.x}
                  y1={rimPos.y}
                  x2={pos.x}
                  y2={pos.y}
                  stroke={
                    isSel
                      ? "var(--accent-cinnabar)"
                      : isTarotHit
                      ? "var(--accent-gold)"
                      : "var(--border-strong)"
                  }
                  strokeWidth={isSel ? 1.5 : isTarotHit ? 1.15 : 0.7}
                  strokeOpacity={isSel ? 0.92 : isTarotHit ? 0.8 : 0.45}
                />
                <circle
                  cx={rimPos.x}
                  cy={rimPos.y}
                  r={isSel ? 3 : 1.9}
                  fill={isSel ? "var(--accent-cinnabar)" : "var(--accent-gold)"}
                />

                {/* Enlarged Mobile Touch Target */}
                <circle cx={pos.x} cy={pos.y} r={22} fill="transparent" />

                {/* Tarot Spread Resonance Outer Ring */}
                {isTarotHit && !isSel && (
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={16.5}
                    fill="none"
                    stroke="var(--accent-cinnabar)"
                    strokeWidth="1.2"
                    strokeDasharray="2.5 2.5"
                    className="astro-decan-pulse"
                  />
                )}

                {/* Breathing Halo on Selected Planet */}
                {isSel && (
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={21}
                    fill="var(--accent-cinnabar)"
                    className="astro-orbit-breathe"
                    filter="url(#astroSoftGlow)"
                  />
                )}

                {/* Concentric Medallion */}
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={isSel ? 14.5 : 12}
                  fill={
                    isSel
                      ? "var(--btn-primary-bg)"
                      : isConnected
                      ? "var(--accent-gold-bg)"
                      : "var(--bg-card)"
                  }
                  stroke={
                    isSel
                      ? "var(--accent-gold)"
                      : isTarotHit
                      ? "var(--accent-cinnabar)"
                      : isConnected
                      ? "var(--accent-gold)"
                      : "var(--accent-cyan)"
                  }
                  strokeWidth={isSel ? 2.4 : isConnected || isTarotHit ? 1.8 : 1.2}
                />
                <text
                  x={pos.x}
                  y={pos.y + 4.5}
                  textAnchor="middle"
                  fontSize={isSel ? "13.5" : "11.8"}
                  fontWeight="bold"
                  fill={isSel ? "var(--btn-primary-text)" : "var(--text-main)"}
                >
                  {p.symbol}
                </text>

                {/* Essential Dignity Micro-Dot */}
                {dignityDotColor && (
                  <circle
                    cx={pos.x - 10}
                    cy={pos.y - 9}
                    r={2.5}
                    fill={dignityDotColor}
                    stroke="var(--bg-card)"
                    strokeWidth="0.9"
                  />
                )}

                {/* Retrograde Badge */}
                {isRetro && (
                  <text
                    x={pos.x + 11.5}
                    y={pos.y - 7.5}
                    textAnchor="middle"
                    fontSize="8.2"
                    fontWeight="bold"
                    fill="var(--accent-cinnabar)"
                  >
                    ℞
                  </text>
                )}
              </g>
            );
          })}

          {/* Optional Hellenistic Lots (Fortune ⊗ & Spirit ⊙) */}
          {showLotsOnWheel &&
            deep.lots.slice(0, 2).map((lot) => {
              const lPos = polar(rHouseInner - 6, lot.longitude);
              const lRim = polar(rHouseInner, lot.longitude);
              return (
                <g key={lot.key} className="cursor-pointer" onClick={onClickLot}>
                  <title>
                    {lot.name} · {lot.sign} {lot.degree}°（第 {lot.house} 宮）
                  </title>
                  <line
                    x1={lRim.x}
                    y1={lRim.y}
                    x2={lPos.x}
                    y2={lPos.y}
                    stroke="var(--accent-gold)"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                  <circle
                    cx={lPos.x}
                    cy={lPos.y}
                    r={8.5}
                    fill="var(--bg-card)"
                    stroke="var(--accent-gold)"
                    strokeWidth="1.2"
                    strokeDasharray="2 1.5"
                  />
                  <text
                    x={lPos.x}
                    y={lPos.y + 3.5}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="bold"
                    fill="var(--accent-gold)"
                  >
                    {lot.symbol}
                  </text>
                </g>
              );
            })}

          {/* Optional Live Sky Transit Ring on Outer Rim */}
          {showTransitsOnWheel &&
            chart.liveTransits?.retrogradeRadar?.planets
              .filter((tp) =>
                ["Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Pluto"].includes(tp.key)
              )
              .map((tp) => {
                const tRadius = showTarotRing ? rTransitRing : rZodiacOuter + 16;
                const tPos = polar(tRadius, tp.longitude);
                const tTick = polar(showTarotRing ? rDecanOuter : rZodiacOuter, tp.longitude);
                const isMercRetro = tp.key === "Mercury" && tp.isRetrograde;
                const strokeClr = tp.isRetrograde
                  ? "var(--accent-cinnabar)"
                  : "var(--accent-cyan)";
                return (
                  <g key={`live-t-${tp.key}`} className="cursor-default">
                    <title>
                      即時行運 {tp.symbol}
                      {tp.name} · {tp.sign} {tp.degree}°（第 {tp.natalHouse} 宮・{tp.statusLabel}）
                    </title>
                    <line
                      x1={tTick.x}
                      y1={tTick.y}
                      x2={tPos.x}
                      y2={tPos.y}
                      stroke={strokeClr}
                      strokeWidth={isMercRetro ? "1.4" : "0.9"}
                      strokeDasharray="2 1.5"
                      opacity="0.85"
                    />
                    <circle
                      cx={tPos.x}
                      cy={tPos.y}
                      r={isMercRetro ? 9.5 : 8}
                      fill="var(--bg-card)"
                      stroke={strokeClr}
                      strokeWidth={isMercRetro ? "1.7" : "1.1"}
                    />
                    <text
                      x={tPos.x}
                      y={tPos.y + 3.2}
                      textAnchor="middle"
                      fontSize={isMercRetro ? "10" : "9"}
                      fontWeight="bold"
                      fill={strokeClr}
                    >
                      {tp.symbol}
                    </text>
                  </g>
                );
              })}
        </svg>
      </div>

      {/* Live Decan × Tarot Micro-HUD Strip */}
      {showTarotRing && (
        <div className="w-full surface-elevated rounded-[3px] p-2.5 sm:p-3 border border-[var(--border-subtle)] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={activeDecanPreview.artworkPath}
              alt={activeDecanPreview.card.name}
              className="w-9 h-14 rounded-md object-cover border border-[var(--border-strong)] shrink-0" loading="lazy" decoding="async" />
            <div className="min-w-0 space-y-0.5">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[11.5px] font-bold text-[var(--text-main)]">
                  {activeDecanPreview.decan.signZh}第 {activeDecanPreview.decan.decanNum} 旬
                </span>
                <span className="tag-slip text-[11.5px] font-mono">
                  {activeDecanPreview.decan.startLon % 30}°–
                  {((activeDecanPreview.decan.endLon - 1) % 30) + 1}° ·{" "}
                  {activeDecanPreview.decan.chaldeanRulerZh}主宰
                </span>
                {activeDecanPreview.tarotHit && (
                  <span className="pill-cinnabar text-[11.5px] px-1.5 py-0 font-semibold">
                    近期牌陣命中：{activeDecanPreview.tarotHit.cardName}
                  </span>
                )}
              </div>
              <div className="text-[11.5px] font-serif-editorial font-bold tone-gold truncate">
                {activeDecanPreview.card.name}（{activeDecanPreview.decan.titleZh}）
              </div>
              <div className="text-xs text-[var(--text-muted)] truncate">
                {activeDecanPreview.decan.classicalImagery}
              </div>
            </div>
          </div>
          {onOpenTarotBridgeTab && (
            <button
              type="button"
              onClick={onOpenTarotBridgeTab}
              className="shrink-0 px-2.5 py-1.5 rounded-[4px] surface-card border border-[var(--border-soft)] hover:border-[var(--accent-gold)]/60 text-[11.5px] font-semibold text-[var(--text-main)] inline-flex items-center gap-1 cursor-pointer transition-colors"
            >
              <Sparkles className="w-3 h-3 tone-gold" />
              全盤對照
            </button>
          )}
        </div>
      )}

      {/* Compact Legend */}
      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-[var(--text-muted)]">
        <span className="flex items-center gap-1">
          <span className="w-3 h-0.5 bg-[var(--accent-jade)] inline-block" />
          和諧拱／六分
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-0.5 bg-[var(--accent-cinnabar)] inline-block" />
          張力刑／沖
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-0.5 bg-[var(--accent-gold)] inline-block" />
          合相強化
        </span>
        {tarotSpreadReport && (
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full border border-dashed border-[var(--accent-cinnabar)] inline-block" />
            塔羅共振星體
          </span>
        )}
      </div>
    </div>
  );
}
