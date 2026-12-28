"use client";

import React, { useState } from "react";
import type { AstrocartographyResult, QizhengSiyuResult } from "@/lib/types";
import { Compass, Globe2, MapPin, Sparkles, Star } from "lucide-react";

export function QizhengAcgSection({
  qizhengSiyu,
  astrocartography,
}: {
  qizhengSiyu?: QizhengSiyuResult;
  astrocartography?: AstrocartographyResult;
}) {
  const [view, setView] = useState<"acg" | "qizheng">("acg");

  if (!qizhengSiyu && !astrocartography) return null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex p-1 rounded-xl surface-elevated border border-[var(--border-subtle)] gap-1">
          <button
            type="button"
            onClick={() => setView("acg")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all ${
              view === "acg"
                ? "surface-card text-[var(--text-main)] border border-[var(--border-strong)]/60"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <Globe2 className="w-3.5 h-3.5 tone-indigo" />
            地理占星 ACG 城市共振
          </button>
          <button
            type="button"
            onClick={() => setView("qizheng")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all ${
              view === "qizheng"
                ? "surface-card text-[var(--text-main)] border border-[var(--border-strong)]/60"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <Star className="w-3.5 h-3.5 tone-gold" />
            中式七政四餘・二十八宿
          </button>
        </div>
        <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
          天文星曆實算赤經赤緯 × 《果老星宗》七政四餘
        </span>
      </div>

      {view === "acg" && astrocartography && (
        <div className="space-y-3.5">
          <div className="surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold tone-indigo">
              <Compass className="w-3.5 h-3.5" />
              全球城市能量共振總覽
            </div>
            <p className="editorial-prose text-[var(--text-main)]">{astrocartography.headline}</p>
          </div>

          {astrocartography.topCities.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {astrocartography.topCities.map((c) => (
                <div
                  key={`${c.city}-${c.planetZh}-${c.angle}`}
                  className="surface-card rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <MapPin className="w-3.5 h-3.5 tone-cinnabar shrink-0" />
                      <span className="font-serif-editorial font-bold text-sm truncate">
                        {c.city}
                      </span>
                      <span className="text-xs text-[var(--text-muted)]">{c.region}</span>
                    </div>
                    <span className="text-[length:var(--type-meta)] font-mono font-semibold px-2 py-0.5 rounded-full pill-gold shrink-0">
                      {c.score}分
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 text-[length:var(--type-meta)]">
                    <span className="tag-slip pill-indigo font-semibold">
                      {c.planetZh} {c.angle} 線
                    </span>
                    <span className="tag-slip pill-jade font-semibold">{c.theme}</span>
                    <span className="text-xs text-[var(--text-muted)] font-mono">
                      容許度 {c.orbDeg}°
                    </span>
                  </div>
                  <p className="text-[13px] text-[var(--text-secondary)] leading-[1.82]">{c.advice}</p>
                </div>
              ))}
            </div>
          )}

          <div className="surface-card rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-2">
            <div className="text-xs font-semibold text-[var(--text-main)]">六大行星本命天頂線（MC）經度速查</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {astrocartography.lines.map((ln) => (
                <div
                  key={ln.planet}
                  className="text-[13px] rounded-xl surface-elevated px-3 py-2 border border-[var(--border-subtle)]/70 leading-[1.8]"
                >
                  <span className="font-bold tone-gold">{ln.planetZh}</span>
                  <span className="text-[var(--text-muted)]">（{ln.theme}）· </span>
                  <span className="text-[var(--text-main)]">{ln.summary}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {view === "qizheng" && qizhengSiyu && (
        <div className="space-y-3.5">
          <div className="surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 tone-gold" />
                <span className="font-serif-editorial font-bold text-sm">
                  命宮【{qizhengSiyu.mingGongSign}】· 命度【{qizhengSiyu.mingDuMansion}】
                </span>
              </div>
              <span className="tag-slip pill-cinnabar text-[length:var(--type-meta)] font-semibold">
                星氣格局：{qizhengSiyu.regime}
              </span>
            </div>
            <p className="editorial-prose text-[var(--text-main)]">{qizhengSiyu.plainSummary}</p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {qizhengSiyu.patterns.map((pt, i) => (
                <span key={i} className="text-[length:var(--type-meta)] px-2.5 py-1 rounded-lg surface-card border border-[var(--border-subtle)] text-[var(--text-main)]">
                  ✦ {pt}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
            {qizhengSiyu.bodies.map((b) => (
              <div
                key={b.name}
                className="surface-card rounded-xl p-2.5 border border-[var(--border-subtle)] space-y-1"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-semibold text-[var(--text-main)] truncate">{b.name}</span>
                  <span
                    className={`text-[length:var(--type-meta)] px-1.5 py-0.5 rounded font-semibold shrink-0 ${
                      b.category === "七政" ? "pill-gold" : "pill-indigo"
                    }`}
                  >
                    {b.category}
                  </span>
                </div>
                <div className="text-[length:var(--type-meta)] font-semibold tone-cinnabar">
                  {b.palace} · {b.sign}
                </div>
                <div className="text-xs text-[var(--text-muted)]">
                  躔度：{b.mansion}（{b.longitude}°）
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
