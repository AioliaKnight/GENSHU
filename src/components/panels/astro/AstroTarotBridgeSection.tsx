"use client";

import React from "react";
import type { NatalPlanetPosition, TarotSpreadResult } from "@/lib/types";
import type {
  NatalToTarotBridgeReport,
  TarotSpreadNatalReport,
} from "@/lib/engines/astroTarotBridgeEngine";
import { ArrowRight, Compass, Layers, Sparkles, Wand2 } from "lucide-react";

const EL_BAR_CLASS: Record<"火" | "土" | "風" | "水", string> = {
  火: "bg-[var(--wuxing-fire)]",
  土: "bg-[var(--wuxing-earth)]",
  風: "bg-[var(--wuxing-water)]",
  水: "bg-[var(--wuxing-wood)]",
};

const EL_PILL_CLASS: Record<"火" | "土" | "風" | "水", string> = {
  火: "wuxing-fire",
  土: "wuxing-earth",
  風: "wuxing-water",
  水: "wuxing-wood",
};

export interface AstroTarotBridgeSectionProps {
  bridge: NatalToTarotBridgeReport;
  tarotSpreadReport: TarotSpreadNatalReport | null;
  latestTarot: TarotSpreadResult | null;
  selectedPlanetKey: string;
  planets: NatalPlanetPosition[];
  onSelectPlanet: (planet: NatalPlanetPosition) => void;
  onOpenTarot?: () => void;
  onOpenKabbalah?: () => void;
}

export function AstroTarotBridgeSection({
  bridge,
  tarotSpreadReport,
  latestTarot,
  selectedPlanetKey,
  planets,
  onSelectPlanet,
  onOpenTarot,
  onOpenKabbalah,
}: AstroTarotBridgeSectionProps) {
  const sunB = bridge.byPlanetKey["Sun"];
  const moonB = bridge.byPlanetKey["Moon"];

  const fourPillars = [
    sunB && {
      key: "sun",
      axisLabel: "☉ 太陽核心意志",
      coord: `${sunB.sign} ${sunB.degree}° · 第 ${sunB.house} 宮`,
      majorCard: sunB.signMajorCard,
      majorArt: sunB.signMajorArt,
      decanCard: sunB.decanCard,
      decanArt: sunB.decanCardArt,
      decanLabel: `${sunB.decan.signZh}第${sunB.decan.decanNum}旬 · ${sunB.decan.chaldeanRulerZh}主宰`,
      titleZh: sunB.decan.titleZh,
      planetKey: "Sun",
    },
    moonB && {
      key: "moon",
      axisLabel: "☽ 月亮內在情感",
      coord: `${moonB.sign} ${moonB.degree}° · 第 ${moonB.house} 宮`,
      majorCard: moonB.signMajorCard,
      majorArt: moonB.signMajorArt,
      decanCard: moonB.decanCard,
      decanArt: moonB.decanCardArt,
      decanLabel: `${moonB.decan.signZh}第${moonB.decan.decanNum}旬 · ${moonB.decan.chaldeanRulerZh}主宰`,
      titleZh: moonB.decan.titleZh,
      planetKey: "Moon",
    },
    {
      key: "asc",
      axisLabel: "ASC 上升人格面具",
      coord: `${bridge.ascBridge.sign} ${bridge.ascBridge.degree}° · 第 1 宮起點`,
      majorCard: bridge.ascBridge.signMajorCard,
      majorArt: bridge.ascBridge.signMajorArt,
      decanCard: bridge.ascBridge.decanCard,
      decanArt: bridge.ascBridge.decanCardArt,
      decanLabel: `${bridge.ascBridge.decan.signZh}第${bridge.ascBridge.decan.decanNum}旬 · ${bridge.ascBridge.decan.chaldeanRulerZh}主宰`,
      titleZh: bridge.ascBridge.decan.titleZh,
      planetKey: null,
    },
    {
      key: "mc",
      axisLabel: "MC 天頂事業使命",
      coord: `${bridge.mcBridge.sign} ${bridge.mcBridge.degree}° · 第 10 宮頂點`,
      majorCard: bridge.mcBridge.signMajorCard,
      majorArt: bridge.mcBridge.signMajorArt,
      decanCard: bridge.mcBridge.decanCard,
      decanArt: bridge.mcBridge.decanCardArt,
      decanLabel: `${bridge.mcBridge.decan.signZh}第${bridge.mcBridge.decan.decanNum}旬 · ${bridge.mcBridge.decan.chaldeanRulerZh}主宰`,
      titleZh: bridge.mcBridge.decan.titleZh,
      planetKey: null,
    },
  ].filter(Boolean) as Array<{
    key: string;
    axisLabel: string;
    coord: string;
    majorCard: NatalToTarotBridgeReport["ascBridge"]["signMajorCard"];
    majorArt: string;
    decanCard: NatalToTarotBridgeReport["ascBridge"]["decanCard"];
    decanArt: string;
    decanLabel: string;
    titleZh: string;
    planetKey: string | null;
  }>;

  return (
    <div className="space-y-5">
      {/* Header Synthesis + Cross-Module Action Buttons */}
      <div className="editorial-callout callout-gold space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Wand2 className="w-4 h-4 tone-gold" />
            <h4 className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)]">
              金色黎明《Book T》星盤 × 塔羅 78 牌全盤對照
            </h4>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {onOpenTarot && (
              <button
                type="button"
                onClick={onOpenTarot}
                className="btn-imperial px-3 py-1 rounded-lg text-[length:var(--type-meta)] font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <Wand2 className="w-3 h-3" />
                前往塔羅抽牌驗證
                <ArrowRight className="w-3 h-3" />
              </button>
            )}
            {onOpenKabbalah && (
              <button
                type="button"
                onClick={onOpenKabbalah}
                className="surface-card border border-[var(--border-soft)] hover:border-[var(--accent-gold)]/60 px-2.5 py-1 rounded-lg text-[length:var(--type-meta)] font-semibold text-[var(--text-main)] inline-flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Compass className="w-3 h-3 tone-gold" />
                生命之樹三方聯動
              </button>
            )}
          </div>
        </div>
        <p className="text-[13px] sm:text-[13px] leading-[1.8] text-[var(--text-secondary)]">
          {bridge.summaryLine}
        </p>
      </div>

      {/* 1. Big Four Natal Tarot Archetype Deck */}
      <div className="space-y-2.5">
        <div className="section-kicker tone-gold">
          <Sparkles className="w-3.5 h-3.5" />
          本命四大軸點・大阿爾克那 × 10° 旬度小牌雙重顯影
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {fourPillars.map((pillar) => (
            <div
              key={pillar.key}
              className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-2.5 card-interactive"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--text-main)]">
                  {pillar.axisLabel}
                </span>
                <span className="tag-slip text-[length:var(--type-meta)] font-mono">{pillar.coord}</span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {/* Zodiac Major Arcana */}
                <div className="surface-card rounded-lg p-2 border border-[var(--border-subtle)]/80 flex items-center gap-2">
                  <img
                    src={pillar.majorArt}
                    alt={pillar.majorCard.name}
                    className="w-11 aspect-[100/171] rounded-md object-cover bg-[#0e0d0b] shrink-0" loading="lazy" decoding="async" />
                  <div className="min-w-0 space-y-0.5">
                    <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">星座大牌</div>
                    <div className="text-xs font-serif-editorial font-semibold tone-gold truncate">
                      {pillar.majorCard.roman}. {pillar.majorCard.name}
                    </div>
                    <div className="text-[11.5px] text-[var(--text-secondary)] truncate">
                      {pillar.majorCard.uprightKeywords[0]}
                    </div>
                  </div>
                </div>

                {/* Exact 10° Decan Minor Arcana */}
                <div className="surface-card rounded-lg p-2 border border-[var(--border-subtle)]/80 flex items-center gap-2">
                  <img
                    src={pillar.decanArt}
                    alt={pillar.decanCard.name}
                    className="w-11 aspect-[100/171] rounded-md object-cover bg-[#0e0d0b] shrink-0" loading="lazy" decoding="async" />
                  <div className="min-w-0 space-y-0.5">
                    <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">10° 旬度小牌</div>
                    <div className="text-xs font-serif-editorial font-semibold tone-cinnabar truncate">
                      {pillar.decanCard.name}
                    </div>
                    <div className="text-[11.5px] text-[var(--text-secondary)] truncate">
                      {pillar.titleZh}
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-xs text-[var(--text-muted)] flex items-center justify-between gap-2">
                <span>{pillar.decanLabel}</span>
                {pillar.planetKey && (
                  <button
                    type="button"
                    onClick={() => {
                      const found = planets.find((p) => p.key === pillar.planetKey);
                      if (found) onSelectPlanet(found);
                    }}
                    className="text-xs font-semibold tone-gold hover:underline cursor-pointer"
                  >
                    於星盤聚焦 ↗
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Live Latest Tarot Spread -> Natal Chart Projection */}
      <div className="surface-card rounded-xl p-4 border border-[var(--border-subtle)] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="section-kicker tone-cinnabar">
            <Layers className="w-3.5 h-3.5" />
            近期塔羅抽牌 × 本命星盤即時共振投影
          </div>
          {tarotSpreadReport && (
            <span className="pill-cinnabar text-xs font-semibold px-2 py-0.5">
              {tarotSpreadReport.resonanceLabel} · {tarotSpreadReport.resonanceScore}%
            </span>
          )}
        </div>

        {tarotSpreadReport && latestTarot ? (
          <div className="space-y-3">
            <div className="editorial-callout callout-indigo text-[13px] leading-[1.8]">
              <strong className="tone-gold block mb-1">
                {tarotSpreadReport.synthesisHeadline}
              </strong>
              <p className="text-[var(--text-secondary)]">{tarotSpreadReport.synthesisBody}</p>
            </div>

            {tarotSpreadReport.activatedHouses.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)]">
                  點亮宮位：
                </span>
                {tarotSpreadReport.activatedHouses.slice(0, 4).map((h) => (
                  <span
                    key={h.house}
                    className="tag-slip text-xs font-semibold"
                  >
                    第 {h.house} 宮・{h.signZh}（{h.topic}）×{h.count}
                  </span>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {tarotSpreadReport.hits.map((hit, idx) => (
                <div
                  key={`${hit.card.id}-${idx}`}
                  className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] flex items-start gap-2.5"
                >
                  <img
                    src={hit.artworkPath}
                    alt={hit.card.name}
                    className={`w-11 aspect-[100/171] rounded-md object-cover bg-[#0e0d0b] shrink-0 ${
                      hit.isReversed ? "rotate-180" : ""
                    }`} loading="lazy" decoding="async" />
                  <div className="min-w-0 space-y-1 flex-1">
                    <div className="flex items-center justify-between gap-1 flex-wrap">
                      <span className="text-xs font-semibold text-[var(--text-main)]">
                        {hit.positionTitle} · {hit.card.name}
                        {hit.isReversed ? "（逆位）" : ""}
                      </span>
                      <span className="pill-gold text-[length:var(--type-meta)] font-mono px-1.5 py-0">
                        {hit.resonanceWeight}%
                      </span>
                    </div>
                    <div className="text-xs tone-gold font-semibold">
                      {hit.attribution.astroLabel}
                    </div>
                    <p className="text-[13px] leading-[1.8] text-[var(--text-secondary)]">
                      {hit.plainInterpretation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="surface-elevated rounded-xl p-4 text-center space-y-2.5 border border-dashed border-[var(--border-strong)]">
            <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
              尚未偵測到近期塔羅抽牌紀錄。前往塔羅神諭工坊抽出牌陣後，系統會自動把每張牌的黃道旬度、星座與行星投影回上方天文儀星盤，並即時標記點亮的本命宮位與星體。
            </p>
            {onOpenTarot && (
              <button
                type="button"
                onClick={onOpenTarot}
                className="btn-imperial px-4 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Wand2 className="w-3.5 h-3.5" />
                立即前往塔羅抽牌並連動星盤
              </button>
            )}
          </div>
        )}
      </div>

      {/* 3. Full Natal Planets -> Tarot Table (Click row to focus planet on wheel) */}
      <div className="space-y-2">
        <div className="section-kicker tone-indigo">
          <Compass className="w-3.5 h-3.5" />
          全星盤行星 × 星座大牌 × 10° 旬度小牌索引（點擊列即時聚焦上方星盤）
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {bridge.planets.map((item) => {
            const isSel = item.planetKey === selectedPlanetKey;
            return (
              <button
                key={item.planetKey}
                type="button"
                onClick={() => {
                  const found = planets.find((p) => p.key === item.planetKey);
                  if (found) onSelectPlanet(found);
                }}
                className={`text-left rounded-xl p-2.5 border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                  isSel
                    ? "surface-card border-[var(--accent-gold)]"
                    : "surface-elevated border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-7 h-7 rounded-lg surface-card border border-[var(--border-soft)] flex items-center justify-center text-sm font-bold tone-gold shrink-0">
                    {item.planetSymbol}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[var(--text-main)] truncate">
                      {item.planetName} · {item.sign} {item.degree}°（第{item.house}宮）
                    </div>
                    <div className="text-xs text-[var(--text-muted)] truncate">
                      大牌：{item.signMajorCard.name} ｜ 旬度：{item.decanCard.name}（{item.decan.chaldeanRulerZh}）
                    </div>
                  </div>
                </div>
                <img
                  src={item.decanCardArt}
                  alt={item.decanCard.name}
                  className="w-7 aspect-[100/171] rounded object-cover border border-[var(--border-strong)] shrink-0" loading="lazy" decoding="async" />
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Four-Element Suit Affinity */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {bridge.elementSuits.map((es) => (
          <div
            key={es.element}
            className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] space-y-1.5"
          >
            <div className="flex items-center justify-between gap-1">
              <span className={`text-[length:var(--type-meta)] font-semibold px-1.5 py-0.5 rounded ${EL_PILL_CLASS[es.element]}`}>
                {es.element} · {es.suitZh.split(" ")[0]}
              </span>
              <span className="font-mono text-xs font-semibold text-[var(--text-main)]">
                {es.natalPct}%
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-[var(--bg-card)] overflow-hidden">
              <div
                className={`h-full rounded-full ${EL_BAR_CLASS[es.element]}`}
                style={{ width: `${Math.max(8, es.natalPct)}%` }}
              />
            </div>
            <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] leading-snug">
              {es.houseTriadLabel}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
