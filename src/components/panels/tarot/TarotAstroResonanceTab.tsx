"use client";

import React, { useMemo } from "react";
import type { DrawnTarotCard, NatalChartResult } from "@/lib/types";
import {
  analyzeTarotSpreadOnNatalChart,
  getCardAstroAttribution,
  ZODIAC_ORDER_ZH,
} from "@/lib/engines/astroTarotBridgeEngine";
import { ArrowRight, Compass, Orbit, Sparkles } from "lucide-react";

const ZODIAC_SHORT_GLYPHS = [
  { name: "牡羊座", short: "牡羊", sym: "♈\uFE0E", color: "var(--wuxing-fire)" },
  { name: "金牛座", short: "金牛", sym: "♉\uFE0E", color: "var(--wuxing-earth)" },
  { name: "雙子座", short: "雙子", sym: "♊\uFE0E", color: "var(--wuxing-water)" },
  { name: "巨蟹座", short: "巨蟹", sym: "♋\uFE0E", color: "var(--wuxing-wood)" },
  { name: "獅子座", short: "獅子", sym: "♌\uFE0E", color: "var(--wuxing-fire)" },
  { name: "處女座", short: "處女", sym: "♍\uFE0E", color: "var(--wuxing-earth)" },
  { name: "天秤座", short: "天秤", sym: "♎\uFE0E", color: "var(--wuxing-water)" },
  { name: "天蠍座", short: "天蠍", sym: "♏\uFE0E", color: "var(--wuxing-wood)" },
  { name: "射手座", short: "射手", sym: "♐\uFE0E", color: "var(--wuxing-fire)" },
  { name: "摩羯座", short: "摩羯", sym: "♑\uFE0E", color: "var(--wuxing-earth)" },
  { name: "水瓶座", short: "水瓶", sym: "♒\uFE0E", color: "var(--wuxing-water)" },
  { name: "雙魚座", short: "雙魚", sym: "♓\uFE0E", color: "var(--wuxing-wood)" },
];

function arcSectorPath(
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
  const y1 = cy - rOut * Math.sin(s);
  const x2 = cx + rOut * Math.cos(e);
  const y2 = cy - rOut * Math.sin(e);
  const x3 = cx + rIn * Math.cos(e);
  const y3 = cy - rIn * Math.sin(e);
  const x4 = cx + rIn * Math.cos(s);
  const y4 = cy - rIn * Math.sin(s);
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rOut} ${rOut} 0 0 0 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)} A ${rIn} ${rIn} 0 0 1 ${x4.toFixed(1)} ${y4.toFixed(1)} Z`;
}

export interface TarotAstroResonanceTabProps {
  cards: DrawnTarotCard[];
  natalChart?: NatalChartResult;
  onOpenNatal?: () => void;
  onSelectCard?: (idx: number) => void;
}

export function TarotAstroResonanceTab({
  cards,
  natalChart,
  onOpenNatal,
  onSelectCard,
}: TarotAstroResonanceTabProps) {
  const report = useMemo(
    () => (natalChart ? analyzeTarotSpreadOnNatalChart(cards, natalChart) : null),
    [cards, natalChart]
  );

  const fallbackAttributions = useMemo(
    () => cards.map((c) => ({ drawn: c, attr: getCardAstroAttribution(c.cardId) })),
    [cards]
  );

  const ascIdx = useMemo(() => {
    if (!natalChart) return 0;
    const i = ZODIAC_ORDER_ZH.findIndex((s) =>
      natalChart.ascendantSign.startsWith(s.slice(0, 2))
    );
    return Math.max(0, i);
  }, [natalChart]);

  const highlightedSigns = useMemo(() => {
    const map = new Map<string, number>();
    if (report) {
      for (const h of report.hits) {
        if (h.attribution.signZh) {
          map.set(h.attribution.signZh, (map.get(h.attribution.signZh) ?? 0) + 1);
        }
        for (const mp of h.matchedNatalPlanets) {
          map.set(mp.sign, (map.get(mp.sign) ?? 0) + 1);
        }
      }
    } else {
      for (const item of fallbackAttributions) {
        if (item.attr.signZh) {
          map.set(item.attr.signZh, (map.get(item.attr.signZh) ?? 0) + 1);
        }
      }
    }
    return map;
  }, [report, fallbackAttributions]);

  const cx = 140;
  const cy = 140;

  return (
    <div className="space-y-4 animate-tab-enter">
      {/* Top Split: Mini Zodiac Resonance Astrolabe + Synthesis */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center surface-elevated rounded-xl p-4 border border-[var(--border-subtle)]">
        {/* Mini Animated 12-Sign × House Resonance Radar */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <svg
            viewBox="0 0 280 280"
            className="w-full max-w-[260px] h-auto select-none"
            role="img"
            aria-label="塔羅牌陣與黃道星盤共振雷達圖"
          >
            <g className="astro-compass-spin" style={{ transformOrigin: "140px 140px" }}>
              <circle
                cx={cx}
                cy={cy}
                r={130}
                fill="none"
                stroke="var(--accent-gold)"
                strokeWidth="0.9"
                strokeOpacity="0.4"
                strokeDasharray="2 6"
              />
            </g>

            {ZODIAC_SHORT_GLYPHS.map((z, i) => {
              const startDeg = 180 + (i - ascIdx) * 30;
              const endDeg = startDeg + 30;
              const midRad = (((startDeg + 15) % 360) * Math.PI) / 180;
              const hitCount = highlightedSigns.get(z.name) ?? 0;
              const houseNum = ((i - ascIdx + 12) % 12) + 1;
              const d = arcSectorPath(cx, cy, 88, 120, startDeg, endDeg);
              const symX = cx + 104 * Math.cos(midRad);
              const symY = cy - 104 * Math.sin(midRad);
              const hX = cx + 74 * Math.cos(midRad);
              const hY = cy - 74 * Math.sin(midRad);

              return (
                <g key={z.name}>
                  <path
                    d={d}
                    fill={hitCount > 0 ? "var(--accent-cinnabar)" : "var(--bg-card)"}
                    fillOpacity={hitCount > 0 ? Math.min(0.36, 0.16 + hitCount * 0.09) : 0.85}
                    stroke={hitCount > 0 ? "var(--accent-cinnabar)" : "var(--border-subtle)"}
                    strokeWidth={hitCount > 0 ? 1.4 : 0.7}
                    className={hitCount > 0 ? "astro-decan-pulse" : undefined}
                  />
                  <text
                    x={symX}
                    y={symY + 4}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="bold"
                    fill={hitCount > 0 ? "var(--accent-cinnabar)" : z.color}
                  >
                    {z.sym}
                  </text>
                  {natalChart && (
                    <text
                      x={hX}
                      y={hY + 3}
                      textAnchor="middle"
                      fontSize="8.5"
                      fontFamily="monospace"
                      fontWeight={hitCount > 0 ? "bold" : "600"}
                      fill={hitCount > 0 ? "var(--accent-gold)" : "var(--text-muted)"}
                    >
                      {houseNum}
                    </text>
                  )}
                </g>
              );
            })}

            <circle cx={cx} cy={cy} r={88} fill="none" stroke="var(--border-strong)" strokeWidth="1" />
            <circle cx={cx} cy={cy} r={58} fill="var(--bg-card)" stroke="var(--accent-gold)" strokeWidth="1" strokeDasharray="3 3" />

            <text x={cx} y={cy - 10} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--text-muted)">
              {report ? "星盤共振度" : "黃道原型映射"}
            </text>
            <text x={cx} y={cy + 12} textAnchor="middle" fontSize="22" fontWeight="bold" fontFamily="monospace" fill="var(--accent-gold)">
              {report ? `${report.resonanceScore}%` : `${cards.length}張`}
            </text>
            <text x={cx} y={cy + 27} textAnchor="middle" fontSize="8.5" fill="var(--accent-cinnabar)" fontWeight="600">
              {report ? report.resonanceLabel : "黃金黎明對應"}
            </text>
          </svg>
        </div>

        {/* Right: Synthesis & Cross-Link CTA */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Orbit className="w-4 h-4 tone-gold" />
              <h4 className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)]">
                {report ? report.synthesisHeadline : "牌陣黃道星象與 36 旬度對照"}
              </h4>
            </div>
            {onOpenNatal && (
              <button
                type="button"
                onClick={onOpenNatal}
                className="btn-imperial px-3 py-1 rounded-lg text-[length:var(--type-meta)] font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <Compass className="w-3 h-3" />
                於西洋星盤查看投影
                <ArrowRight className="w-3 h-3" />
              </button>
            )}
          </div>

          <p className="text-[13px] sm:text-[13px] leading-[1.8] text-[var(--text-secondary)]">
            {report
              ? report.synthesisBody
              : "依據金色黎明《Book T》系統，大牌對應 12 星座與十大行星，2–10 數字小牌對應黃道 36 旬度（每旬 10°）。建立或載入本命星盤後，系統即可自動標出此次抽牌所觸發的本命宮位與星體。"}
          </p>

          {report && report.activatedHouses.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)]">
                本次點亮宮位：
              </span>
              {report.activatedHouses.slice(0, 4).map((h) => (
                <span key={h.house} className="pill-gold text-xs font-semibold px-2 py-0.5">
                  第 {h.house} 宮 {h.signZh}（{h.topic}）
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Card-by-Card Astrological & Natal Resonance Breakdown */}
      <div className="space-y-2.5">
        <div className="section-kicker tone-gold">
          <Sparkles className="w-3.5 h-3.5" />
          逐牌星象座標與本命共振解析（點擊卡牌聚焦上方牌位）
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {report
            ? report.hits.map((hit, idx) => (
                <button
                  key={`${hit.card.id}-${idx}`}
                  type="button"
                  onClick={() => onSelectCard?.(idx)}
                  className="text-left surface-card rounded-xl p-3.5 border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/65 transition-all cursor-pointer flex items-start gap-3 card-interactive"
                >
                  <img
                    src={hit.artworkPath}
                    alt={hit.card.name}
                    className={`w-11 aspect-[100/171] rounded-md object-cover border border-[var(--border-strong)] shrink-0 ${
                      hit.isReversed ? "rotate-180" : ""
                    }`} loading="lazy" decoding="async" />
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-1.5 flex-wrap">
                      <span className="text-xs font-semibold text-[var(--text-main)]">
                        {hit.positionTitle} · {hit.card.name}
                        {hit.isReversed ? "（逆位）" : ""}
                      </span>
                      <span className="pill-cinnabar text-[length:var(--type-meta)] font-mono px-1.5 py-0">
                        共振 {hit.resonanceWeight}%
                      </span>
                    </div>
                    <div className="text-[length:var(--type-meta)] font-semibold tone-gold">
                      {hit.attribution.categoryLabel} · {hit.attribution.astroLabel}
                    </div>
                    {hit.matchedNatalPlanets.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {hit.matchedNatalPlanets.map((mp) => (
                          <span key={mp.key} className="tag-slip text-[length:var(--type-meta)] font-semibold">
                            {mp.symbol}
                            {mp.name} {mp.sign.slice(0, 2)} {mp.degree}°（{mp.matchLabel}）
                          </span>
                        ))}
                      </div>
                    )}
                    <p className="text-[13px] leading-[1.8] text-[var(--text-secondary)]">
                      {hit.plainInterpretation}
                    </p>
                  </div>
                </button>
              ))
            : fallbackAttributions.map(({ drawn, attr }, idx) => (
                <button
                  key={`${drawn.cardId}-${idx}`}
                  type="button"
                  onClick={() => onSelectCard?.(idx)}
                  className="text-left surface-card rounded-xl p-3.5 border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/65 transition-all cursor-pointer flex items-start gap-3"
                >
                  <img
                    src={attr.artworkPath}
                    alt={drawn.name}
                    className={`w-11 aspect-[100/171] rounded-md object-cover border border-[var(--border-strong)] shrink-0 ${
                      drawn.isReversed ? "rotate-180" : ""
                    }`} loading="lazy" decoding="async" />
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="text-xs font-semibold text-[var(--text-main)]">
                      {drawn.positionLabel} · {drawn.name}
                      {drawn.isReversed ? "（逆位）" : ""}
                    </div>
                    <div className="text-[length:var(--type-meta)] font-semibold tone-gold">
                      {attr.categoryLabel} · {attr.astroLabel}
                    </div>
                    <p className="text-[13px] leading-[1.8] text-[var(--text-secondary)]">
                      {attr.goldenDawnNote}
                    </p>
                  </div>
                </button>
              ))}
        </div>
      </div>
    </div>
  );
}
