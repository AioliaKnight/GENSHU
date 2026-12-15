"use client";

import React, { useMemo, useState } from "react";
import { Compass, Sparkles } from "lucide-react";
import {
  calculateMultiGematria,
  lookupNatalShem72,
} from "@/lib/engines/kabbalahShem72Engine";

export function KabbalahShem72Card({
  sunLongitude,
  defaultName,
}: {
  sunLongitude: number;
  defaultName?: string;
}) {
  const [queryText, setQueryText] = useState<string>(defaultName || "GENSHU");

  const shem = useMemo(() => lookupNatalShem72(sunLongitude), [sunLongitude]);
  const gematria = useMemo(() => calculateMultiGematria(queryText), [queryText]);

  return (
    <section className="surface-card rounded-2xl p-4 sm:p-6 space-y-5">
      {/* 1. Natal Shem HaMephorash 72 Guardian Name */}
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2 flex-wrap">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2 flex-wrap">
              <Sparkles className="w-4 h-4 tone-gold" />
              <h3 className="font-serif-editorial font-bold text-base sm:text-lg text-[var(--text-main)]">
                本命 72 聖名守護位（Shem HaMephorash）
              </h3>
              <span className="px-2.5 py-0.5 rounded-full pill-gold text-[11px] font-bold">
                第 {shem.index} 位 · {shem.sephirah}
              </span>
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              依你出生太陽精準黃經（{sunLongitude.toFixed(1)}°）對映每 5° 區段之古典卡巴拉三字母守護聖名。
            </p>
          </div>
        </div>

        <div className="rounded-xl p-4 surface-elevated border border-[var(--accent-gold)]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl surface-card border border-[var(--accent-gold)]/50 flex items-center justify-center font-serif-editorial text-2xl font-bold tone-gold shrink-0">
              {shem.hebrew}
            </div>
            <div className="space-y-1">
              <div className="font-serif-editorial font-bold text-base text-[var(--text-main)]">
                {shem.zhName}（{shem.latin}）
              </div>
              <div className="text-xs text-[var(--text-muted)]">{shem.keynote}</div>
              <div className="text-xs font-semibold tone-jade">
                靈魂天賦與冥想主旨：{shem.gift}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Multi-System Gematria Resonance Calculator */}
      <div className="space-y-3 pt-4 border-t border-[var(--border-subtle)]">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h4 className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)] flex items-center gap-1.5">
            <Compass className="w-4 h-4 tone-indigo" />
            多制 Gematria 生命之樹數字共振解碼
          </h4>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            placeholder="輸入英文名、中文名或希伯來字詞進行數秘共振解碼"
            className="flex-1 px-3 py-2 rounded-xl surface-elevated border border-[var(--border-strong)]/60 text-xs sm:text-sm text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-gold)]"
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          <div className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)]">
            <div className="text-[10.5px] text-[var(--text-muted)]">序數總值 / 希伯來值</div>
            <div className="font-mono font-bold text-base tone-gold mt-0.5">
              {gematria.hebrewStandard > 0 ? gematria.hebrewStandard : gematria.englishOrdinal}
            </div>
          </div>
          <div className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)]">
            <div className="text-[10.5px] text-[var(--text-muted)]">畢氏縮減靈數</div>
            <div className="font-mono font-bold text-base tone-jade mt-0.5">
              {gematria.pythagoreanReduced}
            </div>
          </div>
          <div className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)]">
            <div className="text-[10.5px] text-[var(--text-muted)]">共振生命之樹原質</div>
            <div className="font-serif-editorial font-bold text-xs tone-indigo mt-1">
              {gematria.sephirahName}
            </div>
          </div>
          <div className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)]">
            <div className="text-[10.5px] text-[var(--text-muted)]">共振塔羅大阿爾克那</div>
            <div className="font-serif-editorial font-bold text-xs tone-cinnabar mt-1">
              {gematria.majorArcanaIndex}. {gematria.majorArcanaName}
            </div>
          </div>
        </div>

        <div className="editorial-callout callout-indigo text-xs leading-relaxed">
          {gematria.summary}
        </div>
      </div>
    </section>
  );
}
