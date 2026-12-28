"use client";

import React, { useMemo, useState } from "react";
import type { HDCenterKey, HDChannelInfo, HumanDesignResult } from "@/lib/types";
import { HD_CHANNELS_DB, HD_GATES_DB } from "@/lib/data/astroAndHumanDesignDB";
import { ALL_CHANNELS } from "@/lib/data/humanDesignChannelsDB";
import {
  buildGateDeepInspection,
  type HumanDesignStructureAnalysis,
} from "@/lib/data/humanDesignBridgingDB";
import { Activity, ArrowRight, Compass, Link2, Sparkles, Zap } from "lucide-react";

export interface HDCenterDisplayMeta {
  key: HDCenterKey;
  name: string;
  short: string;
  en: string;
  shape: "tri-up" | "tri-down" | "square" | "diamond" | "tri-right" | "tri-left";
  x: number;
  y: number;
  definedColor: string;
  definedLight: string;
  definedDeep: string;
  definedText: string;
  undefinedText: string;
}

const CENTER_CATEGORY_BADGE: Record<
  HDCenterKey,
  { role: string; theme: string; pill: string }
> = {
  head: { role: "頂部壓力中心", theme: "靈感・提問", pill: "pill-gold" },
  ajna: { role: "心智覺察中心", theme: "邏輯・概念化", pill: "pill-jade" },
  throat: { role: "顯化表達中心", theme: "溝通・行動出口", pill: "pill-gold" },
  g: { role: "方向與愛中心", theme: "自我認同・磁場", pill: "pill-gold" },
  heart: { role: "意志力動力中心", theme: "承諾・資源價值", pill: "pill-cinnabar" },
  spleen: { role: "直覺覺察中心", theme: "健康・當下本能", pill: "pill-indigo" },
  solarPlexus: { role: "情緒覺察＋動力", theme: "波浪・深度感受", pill: "pill-cinnabar" },
  sacral: { role: "生命力動力中心", theme: "續航・身體回應", pill: "pill-cinnabar" },
  root: { role: "底部壓力＋動力", theme: "腎上腺素・推進", pill: "pill-neutral" },
};

const CENTER_SHORT_MAP: Record<HDCenterKey, string> = {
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

function canonicalChannelId(a: number, b: number): string {
  return a < b ? `${a}-${b}` : `${b}-${a}`;
}

interface HangingGateItem {
  gate: number;
  partnerGate: number;
  channel: HDChannelInfo;
  canonId: string;
  mode: "design" | "pers" | "both";
  isBridging: boolean;
  centerKey: HDCenterKey;
  partnerCenterKey: HDCenterKey;
}

interface HumanDesignCenterInspectorProps {
  hd: HumanDesignResult;
  hdStructure: HumanDesignStructureAnalysis;
  centersMeta: HDCenterDisplayMeta[];
  definedSet: Set<HDCenterKey>;
  designGateSet: Set<number>;
  persGateSet: Set<number>;
  bridgingChannelSet: Set<string>;
  selectedCenter: HDCenterKey;
  selectedGate: number;
  focusedChannelId: string | null;
  onSelectCenter: (key: HDCenterKey) => void;
  onSelectGate: (gate: number) => void;
  onFocusChannel: (canonId: string | null) => void;
  onJumpToGatesTab: (gate: number) => void;
  onJumpToCenterGuide: () => void;
}

export function HumanDesignCenterInspector({
  hd,
  hdStructure,
  centersMeta,
  definedSet,
  designGateSet,
  persGateSet,
  bridgingChannelSet,
  selectedCenter,
  selectedGate,
  focusedChannelId,
  onSelectCenter,
  onSelectGate,
  onFocusChannel,
  onJumpToGatesTab,
  onJumpToCenterGuide,
}: HumanDesignCenterInspectorProps) {
  const [channelViewTab, setChannelViewTab] = useState<"connected" | "hanging">("connected");
  const [circuitFilter, setCircuitFilter] = useState<"all" | "個體" | "家族" | "集體" | "整合">("all");

  const centerByKey = useMemo(
    () => new Map(centersMeta.map((c) => [c.key, c])),
    [centersMeta]
  );

  const focusedCenter = centerByKey.get(selectedCenter) ?? centersMeta[0];
  const isFocusedDefined = definedSet.has(focusedCenter.key);
  const centerRole = CENTER_CATEGORY_BADGE[focusedCenter.key];

  const getGateMode = (g: number): "none" | "design" | "pers" | "both" => {
    const d = designGateSet.has(g);
    const p = persGateSet.has(g);
    if (d && p) return "both";
    if (d) return "design";
    if (p) return "pers";
    return "none";
  };

  const activeChannelCanonSet = useMemo(
    () => new Set(hd.channels.map((ch) => canonicalChannelId(ch.gates[0], ch.gates[1]))),
    [hd.channels]
  );

  const channelMetaMap = useMemo(() => {
    const m = new Map<string, (typeof HD_CHANNELS_DB)[number]>();
    for (const c of HD_CHANNELS_DB) {
      const [g1, g2] = c.id.split("-").map(Number);
      m.set(canonicalChannelId(g1, g2), c);
    }
    return m;
  }, []);

  // Gates in currently selected center with status (connected vs hanging)
  const centerGatesDetail = useMemo(() => {
    const allActive = new Set([...designGateSet, ...persGateSet]);
    const connectedGateSet = new Set<number>();
    for (const ch of hd.channels) {
      connectedGateSet.add(ch.gates[0]);
      connectedGateSet.add(ch.gates[1]);
    }
    return [...allActive]
      .filter((g) => HD_GATES_DB[g]?.center === selectedCenter)
      .sort((a, b) => a - b)
      .map((g) => ({
        gate: g,
        mode: getGateMode(g) as "design" | "pers" | "both",
        isConnected: connectedGateSet.has(g),
        meta: HD_GATES_DB[g],
      }));
  }, [designGateSet, persGateSet, hd.channels, selectedCenter]);

  // Connected channels that touch the selected center
  const channelsTouchingCenter = useMemo(
    () => hd.channels.filter((ch) => ch.centers[0] === selectedCenter || ch.centers[1] === selectedCenter),
    [hd.channels, selectedCenter]
  );

  // Which Split-Definition energy island this center belongs to (if any)
  const centerIslandInfo = useMemo(() => {
    if (hdStructure.islands.length < 2) return null;
    const idx = hdStructure.islands.findIndex((isl) => isl.centers.includes(selectedCenter));
    if (idx < 0) return null;
    return { index: idx + 1, label: hdStructure.islands[idx].label };
  }, [hdStructure.islands, selectedCenter]);

  // Inline quick preview of selected gate (when it belongs to the currently selected center)
  const inlineGatePreview = useMemo(() => {
    const gateInCenter = centerGatesDetail.find((item) => item.gate === selectedGate);
    const targetGate = gateInCenter ? selectedGate : centerGatesDetail[0]?.gate;
    if (!targetGate) return null;
    return buildGateDeepInspection(hd, targetGate);
  }, [centerGatesDetail, selectedGate, hd]);

  // All hanging gates across the chart (half-lit channels on BodyGraph)
  const hangingGatesList = useMemo<HangingGateItem[]>(() => {
    const allActive = new Set([...designGateSet, ...persGateSet]);
    const list: HangingGateItem[] = [];
    for (const ch of ALL_CHANNELS) {
      const canon = canonicalChannelId(ch.gates[0], ch.gates[1]);
      if (activeChannelCanonSet.has(canon)) continue;
      const has0 = allActive.has(ch.gates[0]);
      const has1 = allActive.has(ch.gates[1]);
      if (has0 === has1) continue;
      const gate = has0 ? ch.gates[0] : ch.gates[1];
      const partnerGate = has0 ? ch.gates[1] : ch.gates[0];
      const centerKey = has0 ? ch.centers[0] : ch.centers[1];
      const partnerCenterKey = has0 ? ch.centers[1] : ch.centers[0];
      const mode = getGateMode(gate);
      if (mode === "none") continue;
      list.push({
        gate,
        partnerGate,
        channel: ch,
        canonId: canon,
        mode,
        isBridging: bridgingChannelSet.has(canon),
        centerKey,
        partnerCenterKey,
      });
    }
    return list.sort((a, b) => Number(b.isBridging) - Number(a.isBridging) || a.gate - b.gate);
  }, [designGateSet, persGateSet, activeChannelCanonSet, bridgingChannelSet]);

  const filteredChannels = useMemo(() => {
    if (circuitFilter === "all") return hd.channels;
    return hd.channels.filter((ch) => (ch.circuit || "").includes(circuitFilter));
  }, [hd.channels, circuitFilter]);

  const gateModeBadge = (mode: "none" | "design" | "pers" | "both") => {
    if (mode === "both") return { text: "紅黑雙啟", cls: "pill-gold" };
    if (mode === "design") return { text: "紅・設計", cls: "pill-cinnabar" };
    if (mode === "pers") return { text: "墨・個性", cls: "pill-neutral" };
    return { text: "未啟動", cls: "pill-neutral" };
  };

  return (
    <div className="space-y-4">
      {/* 1. Selected Center Detail Card + Connected Channels + Inline Gate Preview */}
      <div
        key={focusedCenter.key}
        className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--accent-gold)]/55 space-y-3.5 animate-scroll-reveal"
      >
        {/* Header Row */}
        <div className="flex items-start justify-between gap-2 flex-wrap">
          <div className="space-y-1">
            <div className="font-serif-editorial font-bold text-base sm:text-lg flex items-center gap-2 flex-wrap">
              <span
                className="w-3.5 h-3.5 rounded-sm inline-block shrink-0"
                style={{
                  backgroundColor: isFocusedDefined ? focusedCenter.definedColor : "transparent",
                  border: `2px solid ${focusedCenter.definedColor}`,
                }}
              />
              <span>{focusedCenter.name}</span>
              <span className="text-xs font-sans font-normal text-[var(--text-muted)]">
                {focusedCenter.en}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className={`px-2 py-0.5 rounded-full font-bold ${centerRole.pill}`}>
                {centerRole.role}
              </span>
              <span className="text-[var(--text-muted)]">主司：{centerRole.theme}</span>
              {centerIslandInfo && (
                <span className="px-2 py-0.5 rounded-full pill-indigo font-bold">
                  能量島 {centerIslandInfo.index}（{centerIslandInfo.label}）
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col items-end gap-1">
            <span
              className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                isFocusedDefined ? "pill-gold" : "pill-indigo"
              }`}
            >
              {isFocusedDefined ? "● 有色（穩定定義）" : "○ 空白（開放智慧）"}
            </span>
            <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
              {centerGatesDetail.length} 啟動閘門 · {channelsTouchingCenter.length} 接通通道
            </span>
          </div>
        </div>

        {/* Center Plain Guide */}
        <p className="text-[13px] sm:text-[13px] leading-[1.8] text-[var(--text-main)]/92">
          {isFocusedDefined ? focusedCenter.definedText : focusedCenter.undefinedText}
        </p>

        {/* Channels directly powering this Center */}
        {channelsTouchingCenter.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            <span className="text-xs font-semibold text-[var(--text-muted)]">接通此中心的通道：</span>
            {channelsTouchingCenter.map((ch) => {
              const canon = canonicalChannelId(ch.gates[0], ch.gates[1]);
              const isFocus = focusedChannelId === canon;
              return (
                <button
                  key={`c-ch-${ch.id}`}
                  type="button"
                  onClick={() => onFocusChannel(isFocus ? null : canon)}
                  className={`text-xs px-2 py-0.5 rounded-full font-semibold border transition-all cursor-pointer inline-flex items-center gap-1 active:scale-95 ${
                    isFocus
                      ? "btn-imperial border-transparent"
                      : "pill-gold border-transparent hover:border-[var(--accent-gold)]"
                  }`}
                >
                  <Zap className="w-2.5 h-2.5" />
                  <span className="font-mono">{ch.id}</span>
                  <span>{ch.name}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Active Gates inside this Center + Instant Inline Gate Preview Drawer */}
        <div className="pt-2.5 border-t border-[var(--border-subtle)] space-y-2.5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)]">
              本中心已啟動閘門（點擊立即展開易經卦與天賦解讀）：
            </div>
            <button
              type="button"
              onClick={onJumpToCenterGuide}
              className="text-xs font-semibold tone-indigo hover:underline inline-flex items-center gap-0.5 cursor-pointer"
            >
              九中心全解
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {centerGatesDetail.length > 0 ? (
            <>
              <div className="flex flex-wrap gap-1.5">
                {centerGatesDetail.map(({ gate, mode, isConnected, meta }) => {
                  const isSelG = (inlineGatePreview?.gate ?? selectedGate) === gate;
                  return (
                    <button
                      key={gate}
                      type="button"
                      onClick={() => onSelectGate(gate)}
                      className={`text-[length:var(--type-meta)] px-2.5 py-1 rounded-full font-semibold transition-all cursor-pointer inline-flex items-center gap-1.5 border active:scale-95 ${
                        isSelG
                          ? "btn-imperial border-transparent"
                          : mode === "design"
                          ? "pill-cinnabar"
                          : mode === "both"
                          ? "pill-gold"
                          : "surface-elevated border-[var(--border-strong)] text-[var(--text-main)]"
                      }`}
                    >
                      <span className="font-mono">{gate}</span>
                      <span>{meta?.theme.slice(0, 4)}</span>
                      <span
                        className={`text-[length:var(--type-meta)] px-1 rounded ${
                          isSelG
                            ? "bg-white/20 text-white"
                            : isConnected
                            ? "bg-emerald-500/15 tone-jade"
                            : "bg-black/10 text-[var(--text-muted)]"
                        }`}
                      >
                        {isConnected ? "通" : "懸"}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Instant Inline Gate Deep Preview Drawer */}
              {inlineGatePreview && (
                <div
                  key={`inline-gate-${inlineGatePreview.gate}`}
                  className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] space-y-2 text-[length:var(--type-meta)] animate-scroll-reveal"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="font-serif-editorial font-semibold text-xs sm:text-[13px] tone-cinnabar flex items-center gap-1.5 flex-wrap">
                      <span>
                        {inlineGatePreview.ichingUnicode} 第 {inlineGatePreview.gate} 號閘門 · {inlineGatePreview.theme}
                      </span>
                      <span className="font-sans text-[length:var(--type-meta)] px-1.5 py-0.5 rounded pill-gold font-semibold">
                        《周易・{inlineGatePreview.ichingName}》
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onJumpToGatesTab(inlineGatePreview.gate)}
                      className="text-xs font-semibold tone-brand hover:underline inline-flex items-center gap-0.5 cursor-pointer shrink-0"
                    >
                      完整周易×基因天命
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Planetary Line Activations */}
                  {inlineGatePreview.activations.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {inlineGatePreview.activations.map((act, idx) => (
                        <span
                          key={`${act.side}-${act.planet}-${idx}`}
                          className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-md font-semibold ${
                            act.side === "設計紅星" ? "pill-cinnabar" : "pill-gold"
                          }`}
                        >
                          {act.side === "設計紅星" ? "紅" : "墨"} · {act.symbol} {act.planet} {inlineGatePreview.gate}.{act.line}（{act.lineTitle.split("（")[0]}）
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Gift vs Shadow 2-col */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[length:var(--type-meta)]">
                    <div className="rounded-lg px-2.5 py-1.5 pill-jade leading-snug">
                      <strong>高頻天賦：</strong>
                      {inlineGatePreview.gift}
                    </div>
                    <div className="rounded-lg px-2.5 py-1.5 pill-cinnabar leading-snug">
                      <strong>低頻提醒：</strong>
                      {inlineGatePreview.shadow}
                    </div>
                  </div>

                  {/* Belonging Channel Status */}
                  {inlineGatePreview.channels[0] && (
                    <div className="text-xs text-[var(--text-muted)] flex flex-wrap items-center justify-between gap-1 pt-0.5">
                      <span>
                        所屬通道：<strong className="text-[var(--text-main)]">{inlineGatePreview.channels[0].channelId} {inlineGatePreview.channels[0].channelName}</strong>
                      </span>
                      <span className={inlineGatePreview.channels[0].isComplete ? "tone-jade font-bold" : "tone-indigo font-semibold"}>
                        {inlineGatePreview.channels[0].isComplete
                          ? "已完整接通"
                          : `懸掛閘門 · 待對岸第 ${inlineGatePreview.channels[0].partnerGate} 號接通`}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </>
          ) : (
            <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] surface-elevated rounded-lg px-3 py-2 border border-[var(--border-subtle)]">
              本中心無固定啟動閘門（完全開放吸收中心），對外界環境與流日變化高度敏銳，最具客觀洞察潛力。
            </div>
          )}
        </div>
      </div>

      {/* 2. Connected Channels & Hanging Gates Dual-View Panel */}
      <div className="surface-card rounded-xl p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h4 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2">
            <Activity className="w-4 h-4 tone-cinnabar" />
            {channelViewTab === "connected"
              ? `已接通天賦通道（${hd.channels.length} 條）`
              : `懸掛閘門與半線潛能（${hangingGatesList.length} 條）`}
          </h4>
          <div className="inline-flex p-0.5 rounded-lg segmented-track text-[length:var(--type-meta)]">
            <button
              type="button"
              onClick={() => setChannelViewTab("connected")}
              className={`px-2.5 py-1 rounded-md font-bold cursor-pointer transition-colors ${
                channelViewTab === "connected"
                  ? "btn-imperial"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              已接通 ({hd.channels.length})
            </button>
            <button
              type="button"
              onClick={() => setChannelViewTab("hanging")}
              className={`px-2.5 py-1 rounded-md font-bold cursor-pointer transition-colors ${
                channelViewTab === "hanging"
                  ? "btn-imperial"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              懸掛閘門 ({hangingGatesList.length})
            </button>
          </div>
        </div>

        {/* Connected Channels View */}
        {channelViewTab === "connected" && (
          <>
            {hd.channels.length >= 3 && (
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="text-[var(--text-muted)] font-semibold">迴路篩選：</span>
                {(["all", "個體", "家族", "集體", "整合"] as const).map((ck) => {
                  const count =
                    ck === "all"
                      ? hd.channels.length
                      : hd.channels.filter((ch) => (ch.circuit || "").includes(ck)).length;
                  if (ck !== "all" && count === 0) return null;
                  const active = circuitFilter === ck;
                  return (
                    <button
                      key={ck}
                      type="button"
                      onClick={() => setCircuitFilter(ck)}
                      className={`px-2 py-0.5 rounded-full font-bold border transition-all cursor-pointer ${
                        active
                          ? "btn-imperial border-transparent"
                          : "surface-elevated border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      {ck === "all" ? "全部" : `${ck}迴路`} ({count})
                    </button>
                  );
                })}
              </div>
            )}

            {filteredChannels.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {filteredChannels.map((ch) => {
                  const canon = canonicalChannelId(ch.gates[0], ch.gates[1]);
                  const dbMeta = channelMetaMap.get(canon);
                  const isFocus = focusedChannelId === canon;
                  const mA = gateModeBadge(getGateMode(ch.gates[0]));
                  const mB = gateModeBadge(getGateMode(ch.gates[1]));
                  const cA = centerByKey.get(ch.centers[0]);
                  const cB = centerByKey.get(ch.centers[1]);
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => {
                        onFocusChannel(isFocus ? null : canon);
                        onSelectCenter(ch.centers[0]);
                        onSelectGate(ch.gates[0]);
                      }}
                      className={`text-left rounded-xl p-3 text-xs space-y-2 transition-all cursor-pointer border active:scale-[0.99] ${
                        isFocus
                          ? "antique-frame border-[var(--accent-cinnabar)]"
                          : "surface-elevated border-transparent hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif-editorial font-bold text-sm tone-cinnabar flex items-center gap-1">
                          <Zap className="w-3.5 h-3.5 tone-gold shrink-0" />
                          {ch.name}
                        </span>
                        <span className="font-mono text-[length:var(--type-meta)] px-2 py-0.5 rounded surface-card font-semibold">
                          {ch.id}
                        </span>
                      </div>

                      {/* Visual Gate-to-Gate & Center-to-Center Flow Strip */}
                      <div className="flex items-center justify-between gap-1 text-[length:var(--type-meta)] surface-card rounded-lg px-2 py-1 border border-[var(--border-subtle)]/70">
                        <span className="inline-flex items-center gap-1 font-semibold">
                          <span
                            className="w-2 h-2 rounded-full inline-block"
                            style={{ backgroundColor: cA?.definedColor || "var(--accent-gold)" }}
                          />
                          {CENTER_SHORT_MAP[ch.centers[0]]}
                          <span className={`px-1 rounded font-mono ${mA.cls}`}>{ch.gates[0]}</span>
                        </span>
                        <span className="text-[var(--text-muted)] font-mono">⇄</span>
                        <span className="inline-flex items-center gap-1 font-semibold">
                          <span className={`px-1 rounded font-mono ${mB.cls}`}>{ch.gates[1]}</span>
                          {CENTER_SHORT_MAP[ch.centers[1]]}
                          <span
                            className="w-2 h-2 rounded-full inline-block"
                            style={{ backgroundColor: cB?.definedColor || "var(--accent-gold)" }}
                          />
                        </span>
                      </div>

                      {(ch.circuit || ch.channelType || dbMeta) && (
                        <div className="flex items-center gap-1.5 flex-wrap text-[length:var(--type-meta)]">
                          {(ch.circuit || dbMeta?.circuit) && (
                            <span className="px-1.5 py-0.5 rounded pill-indigo font-bold">
                              {ch.circuit || dbMeta?.circuit}
                            </span>
                          )}
                          {ch.channelType && (
                            <span className="px-1.5 py-0.5 rounded pill-gold font-bold">
                              {ch.channelType}
                            </span>
                          )}
                        </div>
                      )}
                      {ch.keynote && (
                        <div className="text-xs font-medium text-[var(--text-main)]/88 leading-snug">
                          {ch.keynote}
                        </div>
                      )}
                      <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{ch.theme}</p>
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs text-[var(--text-muted)]">
                {hd.channels.length === 0
                  ? "無固定接通通道（反映者格局），你的天賦會隨流日行星過境而多元流動。"
                  : "此迴路分類下無接通通道，請切換回「全部」檢視。"}
              </p>
            )}
          </>
        )}

        {/* Hanging Gates View (explains all half-lit lines on BodyGraph!) */}
        {channelViewTab === "hanging" && (
          <div className="space-y-2.5">
            <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
              人體圖上只亮半段的線條即為「懸掛閘門」：你已具備單端天賦，遇到帶有對岸閘門的夥伴或流日過境時便會瞬間接通產生化學反應。點擊任一張卡即可在左側人體圖高亮該半線位置。
            </p>
            {hangingGatesList.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {hangingGatesList.map((item) => {
                  const isFocus = focusedChannelId === item.canonId;
                  const gMeta = HD_GATES_DB[item.gate];
                  const pMeta = HD_GATES_DB[item.partnerGate];
                  const mb = gateModeBadge(item.mode);
                  return (
                    <button
                      key={`hang-${item.gate}-${item.channel.id}`}
                      type="button"
                      onClick={() => {
                        onFocusChannel(isFocus ? null : item.canonId);
                        onSelectCenter(item.centerKey);
                        onSelectGate(item.gate);
                      }}
                      className={`text-left rounded-xl p-2.5 text-xs space-y-1.5 transition-all cursor-pointer border active:scale-[0.99] ${
                        isFocus
                          ? "antique-frame border-[var(--accent-cyan)]"
                          : "surface-elevated border-transparent hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1.5 flex-wrap">
                        <span className="font-semibold text-[12px] text-[var(--text-main)] inline-flex items-center gap-1">
                          <Link2 className="w-3 h-3 tone-indigo shrink-0" />
                          第 {item.gate} 號（{gMeta?.theme.slice(0, 5)}）
                        </span>
                        <div className="flex items-center gap-1">
                          {item.isBridging && (
                            <span className="text-[length:var(--type-meta)] px-1.5 py-0.5 rounded-full pill-indigo font-semibold">
                              分定義橋接
                            </span>
                          )}
                          <span className={`text-[length:var(--type-meta)] px-1.5 py-0.5 rounded-full font-semibold ${mb.cls}`}>
                            {mb.text}
                          </span>
                        </div>
                      </div>
                      <div className="text-xs text-[var(--text-muted)] flex items-center justify-between gap-1">
                        <span>
                          {CENTER_SHORT_MAP[item.centerKey]} → 待接對岸{" "}
                          <strong className="font-mono text-[var(--text-main)]">{item.partnerGate}</strong>（{pMeta?.iching}）
                        </span>
                        <span className="font-mono text-[length:var(--type-meta)] tone-gold">{item.channel.id}</span>
                      </div>
                      <div className="text-xs text-[var(--text-secondary)] truncate">
                        接通後成【{item.channel.name}】：{item.channel.theme}
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs text-[var(--text-muted)]">
                本盤所有啟動閘門皆已成對接通為完整通道。
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
