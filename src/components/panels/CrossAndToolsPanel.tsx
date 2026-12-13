"use client";

import { readUrlSubTab, syncUrlSubTab } from "@/lib/urlSync";

import React, { useEffect, useRef, useState } from "react";
import type {
  AuspiciousDayItem,
  BirthInput,
  CompatibilityResult,
  FengShuiAnnualPalace,
  UnifiedAnalysisResponse,
} from "@/lib/types";
import type { PlanTier } from "@/lib/entitlements";
import { readStorage, STORAGE_KEYS, writeStorage } from "@/lib/storage";
import { InfoExplainer } from "@/components/common/InfoExplainer";
import { PaywallGate } from "@/components/common/PaywallGate";
import { FengShuiLuopan } from "@/components/panels/FengShuiLuopan";
import { QimenStudioPanel } from "@/components/panels/QimenStudioPanel";
import { YangzhaiGuaCard } from "@/components/panels/fengshui/YangzhaiGuaCard";
import { CompatibilityStudioPanel } from "@/components/panels/CompatibilityStudioPanel";
import { Calendar, Compass, Grid3X3, HeartHandshake, Sparkles } from "lucide-react";

export { CrossVerificationPanel } from "./CrossVerificationPanel";

export function CompatAndTimingPanel({
  primaryInput,
  data,
  tier,
  onUpgradeClick,
  savedProfiles = [],
}: {
  primaryInput: BirthInput;
  data: UnifiedAnalysisResponse;
  tier: PlanTier;
  onUpgradeClick: () => void;
  savedProfiles?: { id: string; name: string; date: string; time?: string; gender: "male" | "female" }[];
}) {
  const [partnerDate, setPartnerDate] = useState("1994-05-18");
  const [partnerTime, setPartnerTime] = useState("10:30");
  const [partnerGender, setPartnerGender] = useState<"male" | "female">(
    primaryInput.gender === "male" ? "female" : "male"
  );
  const [compat, setCompat] = useState<CompatibilityResult | null>(null);
  const [timingDays, setTimingDays] = useState<AuspiciousDayItem[] | null>(null);
  const [loadingCompat, setLoadingCompat] = useState(false);
  const [loadingTiming, setLoadingTiming] = useState(false);
  const [toolsSubTab, setToolsSubTabState] = useState<"luopan" | "qimen_studio" | "compat_timing">(() =>
    readUrlSubTab(["luopan", "qimen_studio", "compat_timing"] as const, "luopan")
  );
  const setToolsSubTab = (next: "luopan" | "qimen_studio" | "compat_timing") => {
    setToolsSubTabState(next);
    syncUrlSubTab(next === "luopan" ? null : next);
  };
  const compatAbortRef = useRef<AbortController | null>(null);
  const timingAbortRef = useRef<AbortController | null>(null);
  useEffect(() => {
    return () => {
      compatAbortRef.current?.abort();
      timingAbortRef.current?.abort();
    };
  }, []);
  const fengShui = data.fengShui;
  const defaultProsperityDir: FengShuiAnnualPalace["direction"] =
    fengShui?.palaces.find((p) => p.starNumber === 9)?.direction || "東南";
  const [selectedPalaceDir, setSelectedPalaceDir] = useState<FengShuiAnnualPalace["direction"]>(
    defaultProsperityDir
  );

  useEffect(() => {
    const saved = readStorage<{ date: string; time: string; gender: "male" | "female" } | null>(
      STORAGE_KEYS.COMPAT_PARTNER,
      null
    );
    if (saved?.date && saved?.time) {
      setPartnerDate(saved.date);
      setPartnerTime(saved.time);
      setPartnerGender(saved.gender === "male" ? "male" : "female");
    }
  }, []);

  const updatePartner = (next: { date?: string; time?: string; gender?: "male" | "female" }) => {
    const d = next.date ?? partnerDate;
    const t = next.time ?? partnerTime;
    const g = next.gender ?? partnerGender;
    if (next.date !== undefined) setPartnerDate(d);
    if (next.time !== undefined) setPartnerTime(t);
    if (next.gender !== undefined) setPartnerGender(g);
    writeStorage(STORAGE_KEYS.COMPAT_PARTNER, { date: d, time: t, gender: g });
  };

  const runCompat = async () => {
    compatAbortRef.current?.abort();
    const controller = new AbortController();
    compatAbortRef.current = controller;
    setLoadingCompat(true);
    try {
      const res = await fetch("/api/compat-timing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          action: "compatibility",
          personA: primaryInput,
          personB: {
            date: partnerDate,
            time: partnerTime,
            gender: partnerGender,
            longitude: primaryInput.longitude,
            timezoneOffset: primaryInput.timezoneOffset,
          },
        }),
      });
      if (res.ok) setCompat(await res.json());
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
    } finally {
      if (compatAbortRef.current === controller) setLoadingCompat(false);
    }
  };

  const runTiming = async () => {
    timingAbortRef.current?.abort();
    const controller = new AbortController();
    timingAbortRef.current = controller;
    setLoadingTiming(true);
    try {
      const res = await fetch("/api/compat-timing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          action: "timing",
          startDate: new Date().toISOString().slice(0, 10),
          xiYong: data.bazi.dayMaster.xiYong,
          jiShen: data.bazi.dayMaster.jiShen,
          days: 7,
        }),
      });
      if (res.ok) {
        const j = await res.json();
        setTimingDays(j.days);
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
    } finally {
      if (timingAbortRef.current === controller) setLoadingTiming(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Clean 3-Tab Pill Switcher: Luopan × Qimen Nine-Palace Studio × Compat/Timing */}
      <div className="inline-flex flex-wrap p-1 rounded-lg segmented-track gap-1 w-full sm:w-auto">
        <button
          type="button"
          onClick={() => setToolsSubTab("luopan")}
          className={`flex-1 sm:flex-none px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
            toolsSubTab === "luopan"
              ? "btn-imperial"
              : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
          }`}
        >
          <Compass className="w-3.5 h-3.5 shrink-0" />
          實景八卦奇門羅盤
        </button>
        <button
          type="button"
          onClick={() => setToolsSubTab("qimen_studio")}
          className={`flex-1 sm:flex-none px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
            toolsSubTab === "qimen_studio"
              ? "btn-imperial"
              : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
          }`}
        >
          <Grid3X3 className="w-3.5 h-3.5 shrink-0" />
          奇門遁甲九宮占決
        </button>
        <button
          type="button"
          onClick={() => setToolsSubTab("compat_timing")}
          className={`flex-1 sm:flex-none px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
            toolsSubTab === "compat_timing"
              ? "btn-imperial"
              : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
          }`}
        >
          <HeartHandshake className="w-3.5 h-3.5 shrink-0" />
          三脈雙人合盤 × 7日擇吉
        </button>
      </div>

      {toolsSubTab === "luopan" ? (
        <div className="space-y-4 animate-tab-enter">
          {/* Unified Minimalist Luopan × Qimen × 12-Shichen Command Card */}
          {fengShui && (
            <section className="antique-frame archival-corner-frame rounded-xl p-4 sm:p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]/75">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="editorial-eyebrow">04 · FENGSHUI 24-MOUNTAIN LUOPAN</span>
                  <span className="hidden sm:inline-block tag-neutral font-serif-editorial text-[10.5px] tracking-[0.14em] px-2 py-0.5 rounded">
                    卷十一・實景羅盤
                  </span>
                </div>
                <span className="text-[11px] font-mono text-[var(--text-muted)]">
                  {fengShui.kuaName} · 旺 {fengShui.annualHighlights.topProsperityDir.split("（")[0]}
                </span>
              </div>
              <FengShuiLuopan
                fengShui={fengShui}
                selectedDirection={selectedPalaceDir}
                onSelectDirection={setSelectedPalaceDir}
                xiYong={data.bazi.dayMaster.xiYong}
                jiShen={data.bazi.dayMaster.jiShen}
              />
            </section>
          )}

          {/* Quiet Collapsible Birth-Hour Qimen Reference Strip with Quick Link to Full 9-Palace Workbench */}
          <details className="surface-card rounded-xl px-4 py-3 text-xs group">
            <summary className="cursor-pointer list-none flex items-center justify-between gap-2 font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)]">
              <span className="flex items-center gap-2 min-w-0">
                <Compass className="w-3.5 h-3.5 tone-gold shrink-0" />
                <span className="truncate">
                  原局出生時家奇門：{data.qimen.dunType}{data.qimen.juNumber}局 · 值使{data.qimen.zhiShiDoor.split("（")[0]} · 本命利方 {data.qimen.auspiciousDirection}
                </span>
              </span>
              <span className="text-[10.5px] tone-gold shrink-0 group-open:hidden">詳解</span>
              <span className="text-[10.5px] tone-gold shrink-0 hidden group-open:inline">收合</span>
            </summary>
            <div className="mt-2.5 pt-2.5 border-t border-[var(--border-subtle)] space-y-2">
              <p className="text-xs leading-relaxed text-[var(--text-main)]/90">
                {data.qimen.strategyNote}
              </p>
              <button
                type="button"
                onClick={() => setToolsSubTab("qimen_studio")}
                className="px-3 py-1.5 rounded-md btn-secondary text-[11px] font-semibold cursor-pointer"
              >
                開啟完整奇門遁甲九宮占決盤（主客生剋・擊刑門迫・81剋應）→
              </button>
            </div>
          </details>
          <YangzhaiGuaCard />
        </div>
      ) : toolsSubTab === "qimen_studio" ? (
        <div className="animate-tab-enter">
          <QimenStudioPanel bazi={data.bazi} />
        </div>
      ) : (
        <div className="space-y-5 animate-tab-enter">
          {/* Western Astro Snapshot */}
          <div className="antique-frame archival-corner-frame rounded-xl p-4 sm:p-5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-0.5">
                <div className="editorial-eyebrow">04 · COMPATIBILITY & TIMING</div>
                <h4 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2">
                  <Sparkles className="w-4 h-4 tone-brand" />
                  西洋占星流年速覽與雙人合盤工坊
                </h4>
              </div>
              <InfoExplainer
                compact
                label="合盤要訣"
                title="雙人八字合盤配對與未來 7 日個人化擇吉指南"
                summary="將你的八字喜用神用來評估伴侶／商業合夥人的五行互補度，並挑出未來 7 天最適合簽約、發表與行動的專屬吉日吉時。"
                details={[
                  "雙人合盤不只看感情，也非常適合檢視創業合夥人：若對方最旺五行正好補益你的喜用神，合作往往事半功倍。",
                  "個人化擇日擇時會把你的八字喜用神權重疊加在建除十二神與黃曆宜忌上，算出專屬於你的每日吉凶分與吉時。",
                ]}
              />
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-lg pill-gold font-bold">
                太陽 {data.western.sunSign}（{data.western.sunElement}·{data.western.modality}）
              </span>
              <span className="px-2.5 py-1 rounded-lg surface-elevated">上升 {data.western.ascendantApprox}</span>
            </div>
            <p className="text-sm">{data.western.keyTrait}</p>
            <p className="text-xs text-[var(--text-muted)]">{data.western.transitNote}</p>
          </div>

          {/* Pro Commercial Gate: Dual Compatibility & Personalized 7-Day Timing */}
      <PaywallGate
        tier={tier}
        feature="compat_and_timing"
        title="解鎖「雙人八字合盤配對」與「未來 7 日專屬擇吉」"
        description="計算伴侶或商業合夥人的五行互補與日柱合沖，並依你的專屬喜用神挑出本週最佳簽約、發表與行動吉日吉時。"
        bullets={[
          "雙人五行互補評分＋天干五合／地支六合六沖完整分析",
          "依你專屬喜用神（" + data.bazi.dayMaster.xiYong.join("、") + "）加權計算每日吉凶分數",
          "自動標出每日 3 個最適合你的專屬行動吉時段",
        ]}
        onUpgradeClick={onUpgradeClick}
      >
        <div className="space-y-5">
          <CompatibilityStudioPanel
            primaryInput={primaryInput}
            data={data}
            savedProfiles={savedProfiles}
            partnerDate={partnerDate}
            partnerTime={partnerTime}
            partnerGender={partnerGender}
            onUpdatePartner={updatePartner}
            compat={compat}
            loadingCompat={loadingCompat}
            onRunCompat={runCompat}
          />

          <div className="surface-card rounded-xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="font-bold text-sm sm:text-base flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[var(--accent-gold)]" />
                  未來七日個人化擇日擇時（喜用神：{data.bazi.dayMaster.xiYong.join("、")}）
                </h4>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  結合老黃曆建除十二神、宜忌與個人八字喜忌自動評分，挑出最適合簽約、上線與重要決策的吉日吉時。
                </p>
              </div>
              <button
                type="button"
                onClick={runTiming}
                disabled={loadingTiming}
                className="py-2 px-4 rounded-xl btn-imperial font-bold text-xs cursor-pointer disabled:opacity-50"
              >
                {loadingTiming ? "排算中..." : "生成未來 7 日擇吉表"}
              </button>
            </div>

            {timingDays && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {timingDays.map((d) => (
                  <div key={d.date} className="surface-elevated rounded-xl p-3.5 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold">
                        {d.date} ({d.weekday})
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                          d.personalTag === "上吉日"
                            ? "pill-jade"
                            : d.personalTag === "宜低調"
                            ? "pill-cinnabar"
                            : "pill-gold"
                        }`}
                      >
                        {d.personalTag} · {d.personalScore}
                      </span>
                    </div>
                    <div className="text-[var(--text-muted)]">
                      農曆 {d.lunarDate}｜{d.dayGanZhi}({d.dayElement}) · {d.jianChu}
                    </div>
                    <div>
                      <span className="tone-jade font-semibold">宜：</span>
                      {d.yi.join("、")}
                    </div>
                    <div className="text-[var(--text-muted)]">
                      <span className="tone-cinnabar font-semibold">忌：</span>
                      {d.ji.join("、")}
                    </div>
                    <div className="pt-1.5 border-t border-[var(--border-subtle)] text-[11px]">
                      <span className="text-[var(--accent-gold)] font-semibold">個人吉時：</span>
                      {d.bestHours.join(" / ")}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </PaywallGate>
        </div>
      )}
    </div>
  );
}
