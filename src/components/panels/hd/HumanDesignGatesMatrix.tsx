"use client";

import React, { useMemo, useState } from "react";
import type { HDCenterKey, HumanDesignResult } from "@/lib/types";
import { HD_GATES_DB } from "@/lib/data/astroAndHumanDesignDB";
import { buildGateDeepInspection } from "@/lib/data/humanDesignBridgingDB";
import { Sparkles, Zap } from "lucide-react";

type GateFilterMode = "all" | "connected" | "hanging" | "both";

const CENTER_SHORT_ZH: Record<HDCenterKey, string> = {
  head: "頭腦",
  ajna: "邏輯",
  throat: "喉嚨",
  g: "G中心",
  heart: "意志",
  spleen: "直覺",
  solarPlexus: "情緒",
  sacral: "薦骨",
  root: "根部",
};

interface HumanDesignGatesMatrixProps {
  hd: HumanDesignResult;
  selectedGate: number;
  designGateSet: Set<number>;
  persGateSet: Set<number>;
  onSelectGate: (gate: number) => void;
  onSelectCenter: (center: HDCenterKey) => void;
  onFocusChannel?: (canonId: string) => void;
}

function canonicalChannelId(a: number, b: number): string {
  return a < b ? `${a}-${b}` : `${b}-${a}`;
}

export function HumanDesignGatesMatrix({
  hd,
  selectedGate,
  designGateSet,
  persGateSet,
  onSelectGate,
  onSelectCenter,
  onFocusChannel,
}: HumanDesignGatesMatrixProps) {
  const [filter, setFilter] = useState<GateFilterMode>("all");

  const connectedGateSet = useMemo(() => {
    const s = new Set<number>();
    for (const ch of hd.channels) {
      s.add(ch.gates[0]);
      s.add(ch.gates[1]);
    }
    return s;
  }, [hd.channels]);

  const matchesFilter = (gate: number): boolean => {
    if (filter === "all") return true;
    if (filter === "connected") return connectedGateSet.has(gate);
    if (filter === "hanging") return !connectedGateSet.has(gate);
    return designGateSet.has(gate) && persGateSet.has(gate);
  };

  const uniqueActiveCount = useMemo(
    () => new Set([...designGateSet, ...persGateSet]).size,
    [designGateSet, persGateSet]
  );
  const bothCount = useMemo(
    () => [...designGateSet].filter((g) => persGateSet.has(g)).length,
    [designGateSet, persGateSet]
  );

  const insp = useMemo(() => buildGateDeepInspection(hd, selectedGate), [hd, selectedGate]);

  const handleClickGate = (gate: number) => {
    onSelectGate(gate);
    const c = HD_GATES_DB[gate]?.center;
    if (c) onSelectCenter(c);
  };

  return (
    <div className="surface-card rounded-[3px] p-4 sm:p-5 space-y-4">
      {/* Header & Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="space-y-0.5">
          <h4 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2">
            <Sparkles className="w-4 h-4 tone-gold" />
            紅黑 26 星閘門明細（共 {uniqueActiveCount} 個不重複啟動閘門）
          </h4>
          <p className="text-[11.5px] text-[var(--text-muted)]">
            點擊任一行星閘門即可展開《周易》卦象、爻線解讀與基因天命光譜，並同步聚焦上方人體圖。
          </p>
        </div>

        <div className="inline-flex p-0.5 rounded-[4px] segmented-track text-xs flex-wrap">
          {(
            [
              ["all", "全部 26 星"],
              ["connected", "已成通道"],
              ["hanging", "懸掛閘門"],
              ["both", `紅黑雙啟 (${bothCount})`],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => setFilter(k)}
              className={`px-2.5 py-1 rounded-md font-bold cursor-pointer transition-colors ${
                filter === k
                  ? "btn-imperial"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Gate Deep Dossier Card */}
      {insp && (
        <div
          key={`gate-${selectedGate}`}
          className="surface-elevated rounded-[3px] p-4 border border-[var(--accent-gold)]/55 space-y-3 text-xs animate-scroll-reveal"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <strong className="font-serif-editorial text-sm sm:text-[15px] tone-cinnabar">
              {insp.ichingUnicode} 第 {insp.gate} 號閘門 · {insp.theme}
            </strong>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => onSelectCenter(insp.centerKey)}
                className="text-xs px-2 py-0.5 rounded-full pill-indigo font-bold cursor-pointer hover:opacity-85"
              >
                {insp.centerName}
              </button>
              <span className="text-xs px-2 py-0.5 rounded-full pill-gold font-bold">
                《周易・{insp.ichingName}》
              </span>
            </div>
          </div>

          {insp.activations.length > 0 && (
            <div className="space-y-1.5 pt-0.5">
              {insp.activations.map((act, i) => (
                <div
                  key={`${act.side}-${act.planet}-${i}`}
                  className="surface-card rounded-[4px] px-3 py-2 border border-[var(--border-subtle)] space-y-0.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span
                      className={`font-bold text-[11.5px] ${
                        act.side === "設計紅星" ? "tone-cinnabar" : "tone-gold"
                      }`}
                    >
                      {act.side} · {act.symbol} {act.planet}（{insp.gate}.{act.line}）
                    </span>
                    <span className="text-xs text-[var(--text-muted)] font-medium">
                      {act.lineTitle}
                    </span>
                  </div>
                  <p className="text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
                    {act.linePlainGuide}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div className="rounded-[4px] px-3 py-2 pill-jade leading-relaxed">
              <strong>高頻天賦：</strong>
              {insp.gift}
            </div>
            <div className="rounded-[4px] px-3 py-2 pill-cinnabar leading-relaxed">
              <strong>低頻提醒：</strong>
              {insp.shadow}
            </div>
          </div>

          {insp.channels.length > 0 && (
            <div className="space-y-1.5">
              {insp.channels.map((ch) => {
                const [g1, g2] = ch.channelId.split("-").map(Number);
                const canon = canonicalChannelId(g1, g2);
                return (
                  <div
                    key={ch.channelId}
                    className="rounded-[4px] px-3 py-2 surface-card border border-[var(--border-subtle)] text-[11.5px] leading-relaxed space-y-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <button
                        type="button"
                        onClick={() => onFocusChannel?.(canon)}
                        className="font-bold text-[var(--text-main)] hover:underline inline-flex items-center gap-1 cursor-pointer text-left"
                      >
                        <Zap className="w-3 h-3 tone-gold shrink-0" />
                        所屬通道：{ch.channelId} {ch.channelName}（{ch.circuit}・{ch.channelType}）
                      </button>
                      <span
                        className={`text-[11.5px] px-2 py-0.5 rounded-full font-bold ${
                          ch.isComplete ? "pill-jade" : "pill-neutral"
                        }`}
                      >
                        {ch.isComplete
                          ? "本命已完整接通"
                          : `懸掛閘門・對岸第 ${ch.partnerGate} 號（${ch.partnerIching}）`}
                      </span>
                    </div>
                    <p className="text-[var(--text-muted)]">{ch.keynote}</p>
                  </div>
                );
              })}
            </div>
          )}

          {insp.geneKey && (
            <div className="rounded-[4px] px-3 py-2 surface-card border border-[var(--border-subtle)] space-y-1 text-[11.5px]">
              <div className="flex flex-wrap items-center gap-1.5 font-serif-editorial font-bold">
                <span className="text-[var(--text-muted)] font-sans text-xs">基因天命光譜：</span>
                <span className="tone-cinnabar">{insp.geneKey.shadowZh.split("（")[0]}</span>
                <span className="opacity-50">→</span>
                <span className="tone-jade">{insp.geneKey.giftZh.split("（")[0]}</span>
                <span className="opacity-50">→</span>
                <span className="tone-gold">{insp.geneKey.siddhiZh.split("（")[0]}</span>
              </div>
              <p className="text-[var(--text-secondary)] leading-relaxed">{insp.geneKey.upgradePractice}</p>
            </div>
          )}

          <div className="pt-1.5 border-t border-[var(--border-subtle)]/80 space-y-0.5 text-xs leading-relaxed text-[var(--text-muted)]">
            <p>
              <span className="font-semibold tone-gold">周易原典：</span>
              卦辭「{insp.ichingGuaCi}」｜大象「{insp.ichingXiangZhuan}」
            </p>
            <p>
              <span className="font-semibold tone-indigo">典籍出處：</span>
              {insp.classicalProvenance}
            </p>
          </div>
        </div>
      )}

      {/* Dual Column 13 Design (Red) + 13 Personality (Black) Rich Gate Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Design Column */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-bold tone-cinnabar">
            <span>設計 Design（紅 · 出生前 88° 潛意識身體）</span>
            <span className="text-[11.5px] font-mono text-[var(--text-muted)]">13 星</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
            {hd.design.map((a) => {
              const visible = matchesFilter(a.gate);
              const isSel = selectedGate === a.gate;
              const isConn = connectedGateSet.has(a.gate);
              const isBoth = persGateSet.has(a.gate);
              const meta = HD_GATES_DB[a.gate];
              return (
                <button
                  key={`d-${a.planet}`}
                  type="button"
                  onClick={() => handleClickGate(a.gate)}
                  className={`rounded-[4px] px-2.5 py-2 text-left cursor-pointer border transition-all active:scale-[0.98] space-y-0.5 ${
                    !visible ? "opacity-30" : ""
                  } ${
                    isSel
                      ? "bg-[var(--accent-cinnabar-bg)] border-[var(--accent-cinnabar)]"
                      : "surface-elevated border-transparent hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-[var(--text-muted)] text-[11.5px] font-medium">
                      {a.symbol} {a.planet}
                    </span>
                    <span className="font-mono font-bold tone-cinnabar">
                      {a.gate}.{a.line}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-1 text-[11.5px]">
                    <span className="text-[var(--text-main)]/85 truncate">
                      {meta?.theme.slice(0, 6)} · {meta ? CENTER_SHORT_ZH[meta.center] : ""}
                    </span>
                    <span className="shrink-0 flex items-center gap-1">
                      {isBoth && <span className="px-1 rounded pill-gold font-bold">雙</span>}
                      <span className={isConn ? "tone-jade font-bold" : "text-[var(--text-muted)]"}>
                        {isConn ? "通道" : "懸掛"}
                      </span>
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Personality Column */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-bold tone-gold">
            <span>個性 Personality（黑 · 出生當下意識心智）</span>
            <span className="text-[11.5px] font-mono text-[var(--text-muted)]">13 星</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
            {hd.personality.map((a) => {
              const visible = matchesFilter(a.gate);
              const isSel = selectedGate === a.gate;
              const isConn = connectedGateSet.has(a.gate);
              const isBoth = designGateSet.has(a.gate);
              const meta = HD_GATES_DB[a.gate];
              return (
                <button
                  key={`p-${a.planet}`}
                  type="button"
                  onClick={() => handleClickGate(a.gate)}
                  className={`rounded-[4px] px-2.5 py-2 text-left cursor-pointer border transition-all active:scale-[0.98] space-y-0.5 ${
                    !visible ? "opacity-30" : ""
                  } ${
                    isSel
                      ? "bg-[var(--accent-gold-bg)] border-[var(--accent-gold)]"
                      : "surface-elevated border-transparent hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-[var(--text-muted)] text-[11.5px] font-medium">
                      {a.symbol} {a.planet}
                    </span>
                    <span className="font-mono font-bold tone-gold">
                      {a.gate}.{a.line}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-1 text-[11.5px]">
                    <span className="text-[var(--text-main)]/85 truncate">
                      {meta?.theme.slice(0, 6)} · {meta ? CENTER_SHORT_ZH[meta.center] : ""}
                    </span>
                    <span className="shrink-0 flex items-center gap-1">
                      {isBoth && <span className="px-1 rounded pill-gold font-bold">雙</span>}
                      <span className={isConn ? "tone-jade font-bold" : "text-[var(--text-muted)]"}>
                        {isConn ? "通道" : "懸掛"}
                      </span>
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
