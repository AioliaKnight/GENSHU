"use client";

import React, { useMemo } from "react";
import { Sparkles, Volume2 } from "lucide-react";
import type { ElementName } from "@/lib/types";
import { evaluateNamePhoneticsAndRecommendations } from "@/lib/engines/namePhoneticsEngine";

export function NamePhoneticsAndRecCard({
  name,
  xiYong,
  zodiac,
  onPickChar,
}: {
  name: string;
  xiYong: ElementName[];
  zodiac?: string;
  onPickChar?: (ch: string) => void;
}) {
  const result = useMemo(
    () => evaluateNamePhoneticsAndRecommendations(name, xiYong, zodiac),
    [name, xiYong, zodiac]
  );

  return (
    <section className="surface-card rounded-2xl p-4 sm:p-5 space-y-4">
      <div className="flex items-start justify-between gap-2 flex-wrap">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2 flex-wrap">
            <Volume2 className="w-4 h-4 tone-gold" />
            <h3 className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)]">
              聲調平仄音律共振・八字喜用推薦用字
            </h3>
            <span className="px-2.5 py-0.5 rounded-full pill-gold text-[length:var(--type-meta)] font-semibold">
              {result.cadenceLabel} · {result.harmonyScore} 分
            </span>
          </div>
          <p className="text-xs text-[var(--text-muted)]">{result.analysis}</p>
        </div>
      </div>

      {/* Character Tone Strip */}
      <div className="flex flex-wrap items-center gap-2">
        {result.chars.map((c, idx) => (
          <div
            key={`${c.char}-${idx}`}
            className="rounded-xl px-3 py-2 surface-elevated border border-[var(--border-subtle)] flex items-center gap-2 text-xs"
          >
            <span className="font-serif-editorial font-bold text-base text-[var(--text-main)]">
              {c.char}
            </span>
            <div className="text-xs leading-tight">
              <div className="font-bold tone-indigo">{c.pingZe}聲</div>
              <div className="text-[var(--text-muted)]">
                第 {c.toneNum} 聲{!c.verified ? "（估）" : ""}
              </div>
            </div>
          </div>
        ))}
        <span className="text-xs font-mono px-2.5 py-1 rounded-lg surface-elevated text-[var(--text-muted)]">
          韻律結構：{result.pattern}
        </span>
      </div>

      {/* BaZi XiYong Curated Auspicious Characters */}
      <div className="space-y-2.5 pt-2 border-t border-[var(--border-subtle)]">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <div className="text-xs font-semibold tone-jade flex items-center flex-wrap gap-1.5">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>
              依本命八字喜用五行（{xiYong.join("、")}）精選康熙實查開運字庫
              {result.zodiacFiltered ? `（已自動排除屬${result.zodiacFiltered}忌用字根）` : ""}
            </span>
          </div>
          {onPickChar && (
            <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
              點擊任一字卡即可代入上方測試名
            </span>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {result.recommendedChars.map((group) => (
            <div
              key={group.element}
              className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)] space-y-2"
            >
              <div className="text-xs font-semibold tone-gold">
                補「{group.element}」氣場精選字（{group.chars.length} 字）
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-xs">
                {group.chars.map((item) => {
                  const inner = (
                    <>
                      <div className="flex items-baseline justify-between gap-1">
                        <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)] inline-flex items-center gap-1">
                          <span>{item.char}</span>
                          {item.zodiacGood && (
                            <span
                              className="text-[length:var(--type-meta)] px-1 py-0.5 rounded pill-jade font-semibold leading-none"
                              title={`生肖屬${result.zodiacFiltered}喜用字根`}
                            >
                              合
                            </span>
                          )}
                        </span>
                        <span className="font-mono text-[length:var(--type-meta)] text-[var(--text-muted)]">
                          {item.strokes} 畫
                        </span>
                      </div>
                      <div className="text-xs text-[var(--text-muted)] leading-snug text-left">
                        {item.nuance}
                      </div>
                    </>
                  );

                  return onPickChar ? (
                    <button
                      key={item.char}
                      type="button"
                      onClick={() => onPickChar(item.char)}
                      className="rounded-lg p-2 surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] transition-colors space-y-0.5 cursor-pointer touch-manipulation"
                    >
                      {inner}
                    </button>
                  ) : (
                    <div
                      key={item.char}
                      className="rounded-lg p-2 surface-card border border-[var(--border-subtle)] space-y-0.5"
                    >
                      {inner}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
