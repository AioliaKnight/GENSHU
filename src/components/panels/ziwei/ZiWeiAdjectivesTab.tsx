"use client";

import React from "react";
import type {
  ZiWeiAdjectiveCategory,
  summarizeChartAdjectiveStars,
} from "@/lib/data/ziweiAdjectiveStarsDB";
import { getAdjectivePillClass, getAdjectiveToneTextClass } from "./ziweiHelpers";

export interface ZiWeiAdjectivesTabProps {
  chartAdjOverview: ReturnType<typeof summarizeChartAdjectiveStars>;
  onJumpToPalaceAndFocus: (idx: number) => void;
}

export function ZiWeiAdjectivesTab({
  chartAdjOverview,
  onJumpToPalaceAndFocus,
}: ZiWeiAdjectivesTabProps) {
  return (
    <div className="space-y-4 text-xs">
      {chartAdjOverview.originalPalace && (
        <div className="editorial-callout callout-gold flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-0.5">
            <strong className="text-xs tone-gold">
              北派來因宮：{chartAdjOverview.originalPalace.name}（
              {chartAdjOverview.originalPalace.stem}
              {chartAdjOverview.originalPalace.branch}）
            </strong>
            <p className="text-[length:var(--type-meta)] text-[var(--text-secondary)]">
              來因宮為生年天干落駐之宮，代表這一生四化能量（祿權科忌）最深層的起心動念與資源來源場域。
            </p>
          </div>
          <button
            type="button"
            onClick={() => onJumpToPalaceAndFocus(chartAdjOverview.originalPalace!.index)}
            className="min-h-[40px] px-3 py-1.5 rounded-lg btn-secondary font-semibold text-xs cursor-pointer touch-manipulation shrink-0"
          >
            定位來因宮 ▸
          </button>
        </div>
      )}

      {chartAdjOverview.activeCombos.length > 0 && (
        <div className="space-y-2">
          <div className="text-xs font-semibold tone-gold">
            本盤命中雜曜聯動格局（{chartAdjOverview.activeCombos.length} 組）
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {chartAdjOverview.activeCombos.map(({ combo, palaces }) => (
              <div
                key={combo.id}
                className="surface-card rounded-xl p-3 border border-[var(--border-subtle)] space-y-1"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <strong className={`text-xs ${getAdjectiveToneTextClass(combo.tone)}`}>
                    {combo.name}
                  </strong>
                  <span className="text-xs text-[var(--text-muted)]">
                    {palaces.join(" ↔ ")}
                  </span>
                </div>
                <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/92">
                  {combo.summary}
                </p>
                <p className="text-[length:var(--type-meta)] tone-jade">▸ {combo.advice}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {(["桃花人緣", "貴人科名", "才藝靈性", "煞耗空曜"] as ZiWeiAdjectiveCategory[]).map(
          (cat) => {
            const items = chartAdjOverview.byCategory[cat];
            return (
              <div
                key={cat}
                className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <strong className="font-serif-editorial text-sm">{cat}</strong>
                  <span className="text-xs text-[var(--text-muted)] tabular-nums">
                    共 {items.length} 顆
                  </span>
                </div>
                {items.length > 0 ? (
                  <div className="space-y-1.5">
                    {items.map((item) => (
                      <button
                        key={`${item.palaceName}-${item.star.name}`}
                        type="button"
                        onClick={() => onJumpToPalaceAndFocus(item.palaceIndex)}
                        className="min-h-[44px] w-full text-left surface-card rounded-lg px-2.5 py-2 border border-[var(--border-subtle)]/75 hover:border-[var(--accent-gold)] transition-colors cursor-pointer touch-manipulation space-y-0.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <strong className={getAdjectiveToneTextClass(item.star.tone)}>
                              {item.star.name}
                            </strong>
                            <span
                              className={`tag-slip text-[length:var(--type-meta)] font-semibold ${getAdjectivePillClass(
                                item.star.tone
                              )}`}
                            >
                              {item.star.shortTag}
                            </span>
                          </div>
                          <span className="text-xs font-mono text-[var(--text-muted)]">
                            {item.palaceName}({item.branch}) ▸
                          </span>
                        </div>
                        <p className="text-[length:var(--type-meta)] leading-snug text-[var(--text-secondary)]">
                          {item.contextualReading}
                        </p>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                    此分類未落入星曜。
                  </p>
                )}
              </div>
            );
          }
        )}
      </div>
    </div>
  );
}
