"use client";

import React, { useMemo, useState } from "react";
import type { HDCenterKey, HumanDesignResult } from "@/lib/types";
import { calculateHumanDesignTransits } from "@/lib/engines/humanDesignEngine";

const CENTER_ZH: Record<HDCenterKey, string> = {
  head: "頭頂中心",
  ajna: "邏輯中心",
  throat: "喉嚨中心",
  g: "G 中心",
  heart: "意志力中心",
  sacral: "薦骨中心",
  solarPlexus: "情緒中心",
  spleen: "直覺中心",
  root: "根部中心",
};

function getTodayLocalIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function HumanDesignTransitCard({ hd }: { hd: HumanDesignResult }) {
  const [dateStr, setDateStr] = useState<string>(() => getTodayLocalIso());
  const [useToday, setUseToday] = useState<boolean>(true);

  const transit = useMemo(() => {
    const target = useToday ? new Date() : new Date(`${dateStr}T12:00:00Z`);
    const safeDate = Number.isNaN(target.getTime()) ? new Date() : target;
    return calculateHumanDesignTransits(hd, safeDate);
  }, [hd, dateStr, useToday]);

  return (
    <div className="surface-card rounded-2xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="min-w-0">
          <span className="text-[length:var(--type-meta)] tracking-[0.18em] uppercase tone-gold font-semibold">
            LIVE TRANSITS · 流日能量過境
          </span>
          <h4 className="text-base font-bold text-[var(--text-main)] mt-0.5">
            流日過境閘門 × 今日限定接通通道
          </h4>
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <input
            type="date"
            value={useToday ? transit.dateText : dateStr}
            onChange={(e) => {
              setUseToday(false);
              setDateStr(e.target.value);
            }}
            className="mingli-field flex-1 sm:flex-none min-h-[40px] text-xs px-2.5 py-1.5 rounded-xl font-mono"
            aria-label="選擇流日過境日期"
          />
          <button
            type="button"
            onClick={() => setUseToday(true)}
            className={`min-h-[40px] text-xs px-3.5 py-1.5 rounded-xl border transition-colors cursor-pointer touch-manipulation active:scale-[0.98] shrink-0 ${
              useToday
                ? "border-[var(--accent-gold)] tone-gold bg-[var(--accent-gold)]/10 font-semibold"
                : "surface-elevated border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            切換今日
          </button>
        </div>
      </div>

      <div className="editorial-callout callout-gold text-[13px] leading-[1.8] text-[var(--text-main)]">
        <strong className="tone-gold">流日核心提示（{transit.dateText}）：</strong>
        {transit.dailyTheme}
      </div>

      {transit.ephemeralChannels.length > 0 ? (
        <div className="space-y-2.5">
          <div className="text-xs font-semibold text-[var(--text-main)]">
            今日流日精準接通你的懸掛閘門（共 {transit.ephemeralChannels.length} 條限定通道）
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {transit.ephemeralChannels.map((item) => (
              <div
                key={item.channel.id}
                className="surface-elevated rounded-xl p-3 border border-[var(--accent-gold)]/35 space-y-1"
              >
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="text-xs font-semibold text-[var(--text-main)]">
                    {item.channel.id} {item.channel.name}
                  </span>
                  <div className="flex items-center gap-1">
                    {item.channel.circuit && (
                      <span className="tag-slip text-[length:var(--type-meta)]">{item.channel.circuit}</span>
                    )}
                    <span className="tag-slip text-[length:var(--type-meta)] tone-gold">
                      本命 {item.natalGate} × 流日 {item.transitGate}（{item.transitPlanets.join("／")}）
                    </span>
                  </div>
                </div>
                <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                  {item.channel.theme}
                  {item.channel.keynote ? `。${item.channel.keynote}。` : ""}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p className="text-xs text-[var(--text-muted)]">
          此日期的流日行星未額外接通你的本命懸掛閘門，適合專注發揮本命既有通道與內在權威。
        </p>
      )}

      {transit.newlyDefinedCenters.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-[var(--text-muted)]">今日暫時被點亮的空白中心：</span>
          {transit.newlyDefinedCenters.map((c) => (
            <span key={c} className="tag-slip text-[length:var(--type-meta)] tone-cinnabar">
              {CENTER_ZH[c]}
            </span>
          ))}
        </div>
      )}

      <div className="pt-1 border-t border-[var(--border-subtle)]/60">
        <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] mb-2">
          流日行星閘門快覽（太陽・地球・月亮・南北交與主星）
        </div>
        <div className="flex flex-wrap gap-1.5">
          {transit.transitActivations.slice(0, 8).map((a) => (
            <span key={a.planet} className="tag-slip text-[length:var(--type-meta)] tabular-nums">
              {a.planet} {a.gate}.{a.line}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
