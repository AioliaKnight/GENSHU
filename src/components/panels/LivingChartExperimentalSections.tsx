"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  FlaskConical,
  GitBranch,
  HeartHandshake,
  Layers,
  PhoneCall,
  Scale,
  ShieldCheck,
  Sparkles,
  Timer,
  Wand2,
} from "lucide-react";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import { DailyPulsePwaWidget } from "@/components/panels/DailyPulsePwaWidget";
import { SolarTermPixelAndInertiaCard } from "@/components/panels/SolarTermPixelAndInertiaCard";
import { ForecastAuditLedgerCard } from "@/components/panels/ForecastAuditLedgerCard";
import { computeActiveInferenceCompass } from "@/lib/engines/activeInferenceCausalEngine";
import {
  computeBayesianLivingChart,
  extractTenSystemPriorVector,
} from "@/lib/engines/computationalMetaphysicsEngine";
import type { AxisVector } from "@/lib/engines/computationalMetaphysicsEngine";
import {
  computeConformalForecastBand,
  computeSixDimKeystoneNetwork,
  recommendContextualBanditAction,
} from "@/lib/engines/nsCmV8DecisionEngine";
import {
  computeBirthTimeSensitivity,
  computeDempsterShaferFusion,
  computeElementFlowAndYongShen,
  computeZiWeiSihuaGraph,
  evaluateModernPsychologyV4,
  LAB_ENGINE_VERSION,
  SCHWARTZ_VALUE_OPTIONS,
  type SchwartzValueId,
} from "@/lib/engines/neuroSymbolicLabEngine";

export type LivingChartViewTab = "landing" | "lab" | "theory";
export type LabStageTab = "checkup" | "wellbeing" | "startup" | "deep";

/** Collapsible technical detail box so everyday users stay calm while power users can inspect math & provenance */
function TechDetailDrawer({
  label = "想看背後的演算法與證據鏈？點此展開",
  children,
}: {
  label?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-black/[0.02]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] transition cursor-pointer"
      >
        <span>{label}</span>
        {open ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
      </button>
      {open && (
        <div className="px-3.5 pb-3.5 pt-1 border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)] space-y-2">
          {children}
        </div>
      )}
    </div>
  );
}

export function ExperimentalLabBadgeBanner({
  activeView,
  onChangeView,
}: {
  activeView: LivingChartViewTab;
  onChangeView: (tab: LivingChartViewTab) => void;
}) {
  return (
    <div className="space-y-4">
      <div
        className="rounded-2xl border px-4 py-3.5 sm:px-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
        style={{
          background:
            "linear-gradient(135deg, rgba(60, 110, 103, 0.09), rgba(182, 146, 86, 0.08))",
          borderColor: "rgba(60, 110, 103, 0.30)",
        }}
      >
        <div className="flex items-start gap-3">
          <span
            className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border"
            style={{
              backgroundColor: "rgba(60, 110, 103, 0.12)",
              borderColor: "rgba(60, 110, 103, 0.32)",
              color: "var(--accent-brand)",
            }}
          >
            <FlaskConical className="h-4 w-4" />
          </span>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide"
                style={{
                  backgroundColor: "var(--accent-brand)",
                  color: "var(--btn-primary-text)",
                }}
              >
                實驗室搶先體驗・Beta
              </span>
              <span className="text-[11px] text-[var(--text-muted)]">
                獨立運作・不影響現有經典排盤
              </span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-muted)]">
              這裡是《天機玄樞》的新一代實驗空間，把傳統命理與現代心理學變成更好懂、能隨你生活校準的實用工具。所有設定與紀錄皆留在你的瀏覽器本機，安心試用即可。
            </p>
          </div>
        </div>
      </div>

      {/* 3-Tab Friendly Studio Switcher */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {[
          {
            id: "landing" as const,
            title: "認識活盤・有什麼不同？",
            sub: "白話看懂為什麼需要「會成長的命盤」",
            icon: Sparkles,
          },
          {
            id: "lab" as const,
            title: "開始體驗・互動活盤工具",
            sub: "4 步驟體驗盤面體檢、狀態快測、跨文化世界線與深度校準",
            icon: Wand2,
          },
          {
            id: "theory" as const,
            title: "背後原理・理論與科學基礎",
            sub: "用生活比喻讀懂五大新理論與演算法",
            icon: BookOpen,
          },
        ].map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeView(item.id)}
              className="text-left rounded-2xl border px-4 py-3.5 transition-all cursor-pointer"
              style={{
                backgroundColor: isActive ? "var(--accent-brand)" : "var(--bg-card-elevated)",
                borderColor: isActive ? "var(--accent-brand)" : "var(--border-strong)",
                color: isActive ? "var(--btn-primary-text)" : "var(--text-main)",
                boxShadow: isActive ? "0 12px 24px -16px rgba(60, 110, 103, 0.55)" : "none",
              }}
            >
              <div className="flex items-center gap-2 font-semibold text-sm">
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.title}</span>
              </div>
              <p
                className="mt-1 text-xs leading-relaxed"
                style={{
                  color: isActive ? "rgba(248, 245, 238, 0.86)" : "var(--text-muted)",
                }}
              >
                {item.sub}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function LivingChartMarketingLanding({
  analysis,
  onEnterLab,
  onEnterTheory,
  onSelectPillar,
}: {
  analysis: UnifiedAnalysisResponse;
  onEnterLab: () => void;
  onEnterTheory: () => void;
  onSelectPillar?: (tab: "pulse" | "checkup" | "explore" | "radar") => void;
}) {
  const birthSens = useMemo(() => computeBirthTimeSensitivity(analysis, 30), [analysis]);
  const dsFusion = useMemo(() => computeDempsterShaferFusion(analysis), [analysis]);
  const zwGraph = useMemo(() => computeZiWeiSihuaGraph(analysis), [analysis]);
  const baziAudit = useMemo(() => computeElementFlowAndYongShen(analysis), [analysis]);
  const priorObj = useMemo(() => extractTenSystemPriorVector(analysis), [analysis]);
  const livingBaseline = useMemo(() => computeBayesianLivingChart(priorObj, {}), [priorObj]);
  const aiCompass = useMemo(
    () => computeActiveInferenceCompass(analysis, livingBaseline.posteriorVector),
    [analysis, livingBaseline.posteriorVector],
  );
  const conformalBand = useMemo(
    () => computeConformalForecastBand(livingBaseline, [], [], 0.1),
    [livingBaseline],
  );
  const keystoneNet = useMemo(
    () => computeSixDimKeystoneNetwork(livingBaseline),
    [livingBaseline],
  );
  const banditRec = useMemo(
    () => recommendContextualBanditAction(analysis, livingBaseline.posteriorVector),
    [analysis, livingBaseline.posteriorVector],
  );

  const weatherBadge =
    dsFusion.regime === "high_resonance"
      ? { label: "順風共振期", color: "var(--accent-brand)", desc: "多數系統看法一致，適合放心推進重要計畫。" }
      : dsFusion.regime === "high_tension_divergence"
        ? { label: "機會與壓力並存", color: "var(--accent-cinnabar)", desc: "外在有機會、內在有考驗，建議邊衝邊留安全網。" }
        : { label: "穩健調整期", color: "var(--accent-gold)", desc: "步調平穩，適合小步試錯、邊做邊校準方向。" };

  const workspacePillars: Array<{
    tab: "pulse" | "checkup" | "explore" | "radar";
    code: string;
    title: string;
    count: number;
    summary: string;
  }> = [
    {
      tab: "pulse",
      code: "01",
      title: "每日脈搏與驗證館",
      count: 3,
      summary: "15 秒 IRT 智慧挑題、28 天節氣像素牆與凍結預言 Brier 盲測帳本。",
    },
    {
      tab: "checkup",
      code: "02",
      title: "身心體檢與氣色館",
      count: 5,
      summary: "生時誤差掃描、五行紫微、30 秒身心快篩，以及端側氣色心跳與眼疲勞感測。",
    },
    {
      tab: "explore",
      code: "03",
      title: "人生決策與新創館",
      count: 6,
      summary: "手繪人生曲線疊合大運、主動推論配比、平行世界線、宜居文化與五運六氣。",
    },
    {
      tab: "radar",
      code: "04",
      title: "6D 活盤與因果沙盤館",
      count: 6,
      summary: "先驗/後驗雙雷達、SCM 沙盤、v8.0 保形樞紐與 v9.0 滯後因果／多目標柏拉圖。",
    },
  ];

  return (
    <div className="space-y-7">
      {/* Human-First Editorial Hero — 2-Column Asymmetrical Layout with Strict 3-Tier Rhythm */}
      <section className="antique-frame rounded-2xl p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          {/* Left: Story & Strict 3-Tier Action / Tag / Meta Rhythm */}
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[34px] font-bold leading-[1.28] text-[var(--text-main)] tracking-tight">
              你的命盤，不該永遠停留在
              <span style={{ color: "var(--accent-brand)" }}>「出廠那天的靜態快照」</span>
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-[var(--text-muted)]">
              十年歷練讓你持續進化，靜態批語卻停在原地。《活盤實驗室》以東西十脈作為<strong>先天起點地圖</strong>，透過 <strong>IRT 每日 15 秒微校準</strong>、<strong>90% 保形信賴區間</strong>、<strong>線上相變拐點偵測</strong>與<strong>個人化微行動推薦</strong>，把命理升級為可證偽、有誤差邊界、越用越懂你的個人決策導航儀。
            </p>

            {/* Row 1: Primary Interactive Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onEnterLab}
                className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-[var(--btn-primary-text)] transition hover:opacity-95 cursor-pointer"
                style={{ backgroundColor: "var(--accent-brand)" }}
              >
                <span>進入今日脈搏・開始 15 秒校準</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onEnterTheory}
                className="inline-flex items-center gap-2 rounded-xl border px-5 py-3.5 text-sm font-semibold bg-[var(--bg-card-elevated)] transition hover:bg-[var(--bg-card)] cursor-pointer"
                style={{
                  borderColor: "var(--border-strong)",
                  color: "var(--text-main)",
                }}
              >
                <BookOpen className="h-4 w-4" />
                <span>讀懂 NS-CM v10.0 白話理論架構</span>
              </button>
            </div>

            {/* Row 2: Static Semantic Highlight Pills */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="tier-tag-static pill-brand font-medium">
                四大工作區・20 個互動模組
              </span>
              <span className="tier-tag-static pill-gold font-medium">
                90% 保形信賴帶 × 線上相變偵測
              </span>
              <span className="tier-tag-static">
                純本機運算・心理資料絕不上傳
              </span>
            </div>

            {/* Row 3: Internal Colophon / Engine Metadata */}
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[var(--text-muted)]">
              <span className="tier-meta-item">引擎版本：{LAB_ENGINE_VERSION}</span>
              <span className="tier-meta-item">隔離實驗艙（零侵入經典十脈排盤）</span>
              <span className="tier-meta-item">Clean-Room MIT 實作</span>
            </div>
          </div>

          {/* Right: Live NS-CM v8.0 Personal Snapshot Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
                <span className="text-xs font-bold text-[var(--accent-brand)] inline-flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5" />
                  你的即時活盤速寫（v10.0）
                </span>
                <span className="text-[11px] font-mono text-[var(--text-muted)]">
                  Live Snapshot
                </span>
              </div>

              <div className="space-y-2.5">
                <div className="rounded-xl bg-[var(--bg-reading-well)] p-3 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] text-[var(--text-muted)]">生時誤差安全度（±30 分）</div>
                    <div className="text-xs font-semibold text-[var(--text-main)] mt-0.5">
                      {birthSens.grade}・核心格局不受微小誤差動搖
                    </div>
                  </div>
                  <div className="font-serif text-xl font-bold text-[var(--accent-brand)] shrink-0">
                    {birthSens.overallInvariance}%
                  </div>
                </div>

                <div className="rounded-xl bg-[var(--bg-reading-well)] p-3 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-[var(--text-muted)]">跨十脈天氣 × 能量流向</span>
                    <span className="text-xs font-bold" style={{ color: weatherBadge.color }}>
                      {weatherBadge.label}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-[var(--text-main)]">
                    聚資源：{zwGraph.topResourcePalace.palaceName} ／ 易承壓：
                    {zwGraph.topPressurePalace.palaceName} ／ 疏通關鍵：「{baziAudit.bottleneckElement}」
                  </div>
                </div>

                <div className="rounded-xl bg-[var(--bg-reading-well)] p-3 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] text-[var(--text-muted)]">
                      90% 保形信賴帶 × 6D 最高槓桿樞紐
                    </div>
                    <div className="text-xs font-semibold text-[var(--text-main)] mt-0.5">
                      樞紐軸：{keystoneNet.keystoneNode.label}（EI {keystoneNet.keystoneNode.expectedInfluence >= 0 ? "+" : ""}
                      {keystoneNet.keystoneNode.expectedInfluence.toFixed(2)}）
                    </div>
                  </div>
                  <div className="font-mono text-xs font-bold text-[var(--accent-gold)] shrink-0">
                    [{conformalBand.lowerBound}, {conformalBand.upperBound}]
                  </div>
                </div>

                <div className="rounded-xl bg-[var(--accent-brand)]/8 border border-[var(--accent-brand)]/25 p-3 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] text-[var(--accent-brand)] font-semibold">
                      主動推論配比 × 今日首選微行動
                    </span>
                    <span className="font-mono text-[11px] font-bold text-[var(--accent-brand)] shrink-0">
                      探索 {aiCompass.epistemicPct}% / 收割 {aiCompass.pragmaticPct}%
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-[var(--text-main)]">
                    {banditRec.topArm.title}（{banditRec.topArm.durationTag}）
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Pillar 18-Module Quick Workspace Map */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="text-xs font-semibold text-[var(--accent-brand)]">
              四大工作區導覽（共 20 個實作模組）
            </span>
            <h3 className="font-serif text-xl font-bold text-[var(--text-main)] mt-0.5">
              從 15 秒每日打卡到完整因果沙盤，按你的節奏逐層深入
            </h3>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {workspacePillars.map((pillar) => (
            <button
              key={pillar.tab}
              type="button"
              onClick={() => (onSelectPillar ? onSelectPillar(pillar.tab) : onEnterLab())}
              className="text-left rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] hover:border-[var(--accent-brand)] p-4 space-y-2 transition cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold text-[var(--accent-brand)]">
                  PILLAR {pillar.code}
                </span>
                <span className="tier-tag-static text-[10px] font-medium">
                  {pillar.count} 模組
                </span>
              </div>
              <div className="font-serif text-base font-bold text-[var(--text-main)]">
                {pillar.title}
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                {pillar.summary}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Daily 15-Second EMA Pulse + PWA Notification Showcase right on Landing */}
      <DailyPulsePwaWidget />

      {/* Before vs After Comparison — Persuasive Marketing Block */}
      <section className="rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 sm:p-7 space-y-4">
        <div className="space-y-1">
          <span className="text-xs font-semibold text-[var(--accent-brand)]">
            一眼看懂差別
          </span>
          <h3 className="font-serif text-xl font-bold text-[var(--text-main)]">
            傳統靜態算命 vs. 天機玄樞「NS-CM v10.0 多模態活盤」
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] p-5 space-y-2.5">
            <div className="text-xs font-bold text-[var(--text-muted)]">過去常見的算命體驗</div>
            <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              <li>• 出生就定終身，給一堆人人適用的模糊好壞標籤</li>
              <li>• 最近提不起勁，容易被說成「流年犯煞」徒增焦慮</li>
              <li>• 只記得大概出生時間，整張盤一錯就全盤失準</li>
              <li>• 八字說好、占星說不好，看完反而更迷惘</li>
              <li>• 只報單點分數與萬用建議，事後無從驗證準不準</li>
            </ul>
          </div>
          <div
            className="rounded-2xl border p-5 space-y-2.5"
            style={{
              borderColor: "rgba(60, 110, 103, 0.35)",
              backgroundColor: "rgba(60, 110, 103, 0.06)",
            }}
          >
            <div className="text-xs font-bold text-[var(--accent-brand)]">
              活盤實驗室的新一代體驗
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-main)] leading-relaxed">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[var(--accent-brand)] shrink-0 mt-0.5" />
                <span>把命盤當作初始地圖，透過簡短心理測驗隨你成長持續校準</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[var(--accent-brand)] shrink-0 mt-0.5" />
                <span>先區分「職場結構性過勞」與「節奏低潮」，不亂怪運氣</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[var(--accent-brand)] shrink-0 mt-0.5" />
                <span>自動掃描生時誤差，誠實標註哪些結論 100% 穩健可信</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[var(--accent-brand)] shrink-0 mt-0.5" />
                <span>保留跨系統的意見分歧，幫你同時看清「機會」與「代價」</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[var(--accent-brand)] shrink-0 mt-0.5" />
                <span>給出 90% 保形誤差帶、偵測相變拐點，並記住哪招微行動對你最有效</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 8 NS-CM v8.0 Core Capabilities Explained in Everyday Language */}
      <section className="space-y-3.5">
        <div className="space-y-1">
          <span className="text-xs font-semibold text-[var(--accent-gold)]">
            NS-CM v10.0 八大日常能力・四大工作區 20 模組一次看懂
          </span>
          <h3 className="font-serif text-xl font-bold text-[var(--text-main)]">
            把前沿心理計量、保形預測、線上相變與因果驗證，藏在八個最直覺的日常問題背後
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            {
              tag: "01・IRT 每日脈搏與節氣慣性",
              title: "「每天 15 秒打卡，真的能讓模型更準嗎？」",
              desc: "導入 2PL 費雪資訊自適應挑題，優先補齊盲區維度；搭配 28 天節氣像素牆與連續時間情緒半衰期，把短期疲勞雜訊從長期特質中分離。",
            },
            {
              tag: "02・凍結預言 Brier 盲測帳本",
              title: "「怎麼證明系統是真的準，而不靠事後諸葛？」",
              desc: "每月初一鍵封存 3 條帶規則編號與機率的趨勢預測並壓上 FNV-1a 指紋，月底回填真實結果，直接算出個人化 Brier 準確度與增益。",
            },
            {
              tag: "03・生時安全與五行／紫微圖傳導",
              title: "「生時差半小時、或五行紫微說法打架怎麼辦？」",
              desc: "前後 ±Δt 分鐘掃描生時不變性；以 5×5 阻尼矩陣算五行流通餘氣、48 條有向邊追蹤紫微飛星，並用 Dempster-Shafer 保留高張力訊號。",
            },
            {
              tag: "04・主動推論與反事實因果檢驗",
              title: "「現在這個時間點，該衝刺收割還是低成本試錯？」",
              desc: "依據預期自由能量化「探索 vs. 收割」配比，並透過 DoWhy 反事實拆解與安慰劑反駁，誠實區分環境順逆風與個人槓桿。",
            },
            {
              tag: "05・手繪人生曲線 × 文化土壤 × 五運六氣",
              title: "「我的真實體感跟十年大運吻合嗎？適合哪裡？」",
              desc: "親手拖曳 6 個年齡錨點與八字大運疊合算相關係數 r；同步對照 12 城市文化土壤、英雄旅程生命階段與《素問》五運六氣節律。",
            },
            {
              tag: "06・現代心理快篩與本機隱私護欄",
              title: "「最近卡關是運勢低潮還是過勞？資料安全嗎？」",
              desc: "融合 HEXACO、Schwartz 價值對齊、SDT/JD-R 倦怠鑑別與 ACT 10 分鐘微行動；全程本機運算零上傳，內建台灣安心專線路由。",
            },
            {
              tag: "07・自適應保形區間 × 線上相變偵測（v8.0）",
              title: "「預測誤差範圍有多大？現在真的換檔了嗎？」",
              desc: "以 MAPIE ACI 算出無分佈假設的 90% 保形信賴帶，遇節律飄移自動展寬；並用 Page-Hinkley 與 ADWIN 即時抓出生活相變拐點。",
            },
            {
              tag: "08・個人化微行動賭博機 × 6D 樞紐網路（v8.0）",
              title: "「建議一大堆做不完，今天只做哪件事槓桿最大？」",
              desc: "以 bootnet 預期影響力鎖定 1 個最高槓桿樞紐軸，再用 Contextual UCB1 依今日天氣推薦微行動，點選「有效／無感」持續越學越準。",
            },
          ].map((card) => (
            <div
              key={card.tag}
              className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-4 space-y-2"
            >
              <span className="inline-block text-[11px] font-semibold text-[var(--accent-brand)]">
                {card.tag}
              </span>
              <h4 className="font-serif text-sm sm:text-base font-bold text-[var(--text-main)] leading-snug">
                {card.title}
              </h4>
              <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function LabStageSubNav({
  stage,
  onChangeStage,
}: {
  stage: LabStageTab;
  onChangeStage: (s: LabStageTab) => void;
}) {
  return (
    <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-2 flex flex-col sm:flex-row gap-2">
      {[
        {
          id: "checkup" as const,
          step: "步驟 1",
          label: "盤面體檢（生時・能量流向・衝突天氣）",
        },
        {
          id: "wellbeing" as const,
          step: "步驟 2",
          label: "狀態快測（價值觀・倦怠鑑別・微行動）",
        },
        {
          id: "startup" as const,
          step: "步驟 3",
          label: "新創探索（跨文化宜居・英雄旅程・世界線・定盤）",
        },
        {
          id: "deep" as const,
          step: "步驟 4",
          label: "深度校準（6D 活盤雷達・自適應測驗・決策沙盤）",
        },
      ].map((tab) => {
        const active = stage === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChangeStage(tab.id)}
            className="flex-1 rounded-xl px-3.5 py-2.5 text-left transition cursor-pointer"
            style={{
              backgroundColor: active ? "var(--accent-brand)" : "transparent",
              color: active ? "var(--btn-primary-text)" : "var(--text-main)",
            }}
          >
            <div
              className="text-[10px] font-bold tracking-wider uppercase"
              style={{ color: active ? "rgba(248,245,238,0.8)" : "var(--accent-gold)" }}
            >
              {tab.step}
            </div>
            <div className="text-xs sm:text-sm font-semibold mt-0.5">{tab.label}</div>
          </button>
        );
      })}
    </div>
  );
}

export function NeuroSymbolicCheckupStage({
  analysis,
  onNextStage,
}: {
  analysis: UnifiedAnalysisResponse;
  onNextStage: () => void;
}) {
  const [uncertaintyMinutes, setUncertaintyMinutes] = useState<number>(30);

  const baziAudit = useMemo(() => computeElementFlowAndYongShen(analysis), [analysis]);
  const zwGraph = useMemo(() => computeZiWeiSihuaGraph(analysis), [analysis]);
  const birthSens = useMemo(
    () => computeBirthTimeSensitivity(analysis, uncertaintyMinutes),
    [analysis, uncertaintyMinutes],
  );
  const dsFusion = useMemo(() => computeDempsterShaferFusion(analysis), [analysis]);

  const allProvenance = useMemo(
    () => [...baziAudit.provenance, ...zwGraph.provenance, ...dsFusion.provenance],
    [baziAudit.provenance, zwGraph.provenance, dsFusion.provenance],
  );

  return (
    <div className="space-y-6">
      {/* 1. Birth-Time Safety Check */}
      <section id="lab-mod-birth-sens" className="scroll-mt-24 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-brand)]">
              <Timer className="h-4 w-4" />
              <span>體檢一・出生時間誤差安全檢查</span>
            </div>
            <h3 className="font-serif text-xl font-bold text-[var(--text-main)]">
              出生時間若誤差 ±{uncertaintyMinutes} 分鐘，你的命盤穩健度為{" "}
              <span style={{ color: "var(--accent-brand)" }}>{birthSens.overallInvariance}%</span>（
              {birthSens.grade}）
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
              點選下方誤差範圍，系統會自動在你的真太陽時（{birthSens.trueSolarTimeText}）前後進行多點測試，誠實告訴你哪些結論不受時間誤差影響。
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 shrink-0">
            {[15, 30, 60, 120].map((min) => (
              <button
                key={min}
                type="button"
                onClick={() => setUncertaintyMinutes(min)}
                className="rounded-xl border px-3 py-1.5 text-xs font-semibold transition cursor-pointer"
                style={{
                  backgroundColor:
                    uncertaintyMinutes === min ? "var(--accent-brand)" : "transparent",
                  borderColor:
                    uncertaintyMinutes === min ? "var(--accent-brand)" : "var(--border-strong)",
                  color: uncertaintyMinutes === min ? "var(--btn-primary-text)" : "var(--text-muted)",
                }}
              >
                誤差 ±{min} 分
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {birthSens.features.map((f) => (
            <div
              key={f.featureName}
              className="rounded-xl border border-[var(--border-subtle)] bg-white/65 p-4 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[var(--text-main)]">
                  {f.featureName}
                </span>
                <span
                  className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                  style={{
                    backgroundColor:
                      f.status === "完全穩健"
                        ? "rgba(60, 110, 103, 0.14)"
                        : f.status === "邊界敏感"
                          ? "rgba(182, 146, 86, 0.18)"
                          : "rgba(185, 65, 55, 0.14)",
                    color:
                      f.status === "完全穩健"
                        ? "var(--accent-brand)"
                        : f.status === "邊界敏感"
                          ? "var(--accent-gold)"
                          : "var(--accent-cinnabar)",
                  }}
                >
                  穩定度 {Math.round(f.invarianceScore * 100)}%・{f.status}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-[var(--bg-track)] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${Math.round(f.invarianceScore * 100)}%`,
                    backgroundColor:
                      f.status === "完全穩健"
                        ? "var(--accent-brand)"
                        : f.status === "邊界敏感"
                          ? "var(--accent-gold)"
                          : "var(--accent-cinnabar)",
                  }}
                />
              </div>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">{f.detail}</p>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-[var(--accent-brand)]/8 border border-[var(--accent-brand)]/25 px-4 py-3 text-xs sm:text-sm text-[var(--text-main)] leading-relaxed">
          💡 <strong>白話建議：</strong>
          {birthSens.rectificationHint}
        </div>
      </section>

      {/* 2. BaZi Dynamic Element Flow & 4-Layer Prescription */}
      <section id="lab-mod-bazi-flow" className="scroll-mt-24 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-brand)]">
            <Layers className="h-4 w-4" />
            <span>體檢二・內在五行能量流向與四層調頻處方</span>
          </div>
          <h3 className="font-serif text-xl font-bold text-[var(--text-main)]">
            你的能量疏通關鍵在於「{baziAudit.bottleneckElement}」
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
            傳統算法只會靜態數五行有幾個，但真實命盤像活水一樣會互相生助與消耗。下方呈現「原始比例」經過生剋流動後的「真實餘氣」，並將調整方向拆成四個層次，避免一概而論。
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {baziAudit.flowRows.map((row) => (
            <div
              key={row.element}
              className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-3.5 text-center space-y-1.5"
            >
              <div className="font-serif text-lg font-bold text-[var(--text-main)]">
                {row.element}
              </div>
              <div className="text-[11px] text-[var(--text-muted)]">
                原始 {row.rawPct}% → 流動後 <strong className="text-[var(--text-main)]">{row.postFlowPct}%</strong>
              </div>
              <div
                className="text-xs font-mono font-semibold"
                style={{
                  color: row.deltaPct >= 0 ? "var(--accent-brand)" : "var(--accent-cinnabar)",
                }}
              >
                {row.deltaPct >= 0 ? `流動增強 +${row.deltaPct}%` : `流動消耗 ${row.deltaPct}%`}
              </div>
              <span className="inline-block text-[11px] px-2.5 py-0.5 rounded-full bg-[var(--bg-track)] text-[var(--text-main)] font-medium">
                {row.role}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            {
              title: "① 氣候體感調節（太寒要暖、太燥要潤）",
              highlight: baziAudit.fourLayerYongShen.tiaoHou.elements.join("、"),
              body: baziAudit.fourLayerYongShen.tiaoHou.rationale,
            },
            {
              title: "② 能量強弱平衡（過旺要疏導、偏弱要補給）",
              highlight: baziAudit.fourLayerYongShen.fuYi.elements.join("、"),
              body: baziAudit.fourLayerYongShen.fuYi.rationale,
            },
            {
              title: "③ 天賦格局主軸（順勢發揮、避開破格地雷）",
              highlight: baziAudit.fourLayerYongShen.geJu.patternName,
              body: baziAudit.fourLayerYongShen.geJu.rationale,
            },
            {
              title: "④ 化解內在拉扯的潤滑劑（通關橋樑）",
              highlight: baziAudit.fourLayerYongShen.tongGuan.element ?? "目前無劇烈相戰",
              body: baziAudit.fourLayerYongShen.tongGuan.rationale,
            },
          ].map((layer) => (
            <div
              key={layer.title}
              className="rounded-xl border border-[var(--border-subtle)] bg-white/65 p-4 space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--text-main)]">
                  {layer.title}
                </span>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[var(--accent-brand)]/12 text-[var(--accent-brand)]">
                  {layer.highlight}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-muted)]">{layer.body}</p>
            </div>
          ))}
        </div>

        {baziAudit.fourLayerYongShen.diseases.length > 0 && (
          <div className="rounded-xl border border-[#b69256]/45 bg-[#b69256]/10 p-4 space-y-2">
            <div className="text-xs font-bold text-[var(--accent-gold)]">
              ⚠️ 系統幫你抓到的結構性盲點與解法
            </div>
            <ul className="space-y-1.5 text-xs text-[var(--text-main)] leading-relaxed">
              {baziAudit.fourLayerYongShen.diseases.map((d) => (
                <li key={d.name}>
                  <strong>
                    {d.name}（{d.severity}）
                  </strong>
                  ：{d.remedy}
                </li>
              ))}
            </ul>
          </div>
        )}

        <TechDetailDrawer label="展開八字動態流通收斂參數與證據節點">
          <div>12 步生剋耦合阻尼收斂殘差：{baziAudit.convergenceResidual}</div>
          {baziAudit.provenance.map((p) => (
            <div key={p.id}>
              <code className="text-[var(--accent-brand)]">[{p.ruleCode}]</code> {p.evidencePath}
            </div>
          ))}
        </TechDetailDrawer>
      </section>

      {/* 3. ZiWei Energy Map & Cross-System Conflict Weather */}
      <section id="lab-mod-ziwei-ds" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 space-y-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-brand)]">
              <GitBranch className="h-4 w-4" />
              <span>體檢三・紫微人生資源與壓力流向圖</span>
            </div>
            <h4 className="font-serif text-lg font-bold text-[var(--text-main)]">
              看懂資源往哪裡匯聚、壓力又從哪裡連鎖而來
            </h4>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[var(--accent-brand)]/35 bg-[var(--accent-brand)]/8 p-3.5 space-y-1">
              <div className="text-[11px] font-medium text-[var(--text-muted)]">
                🌟 最容易聚財／聚資源的領域
              </div>
              <div className="font-serif text-lg font-bold text-[var(--accent-brand)]">
                {zwGraph.topResourcePalace.palaceName}
              </div>
              <div className="text-[11px] text-[var(--text-muted)]">
                正向匯聚強度 {Math.round(zwGraph.topResourcePalace.resourceInterval[0] * 100)}%–
                {Math.round(zwGraph.topResourcePalace.resourceInterval[1] * 100)}%
              </div>
            </div>
            <div className="rounded-xl border border-[#b94137]/35 bg-[#b94137]/8 p-3.5 space-y-1">
              <div className="text-[11px] font-medium text-[var(--text-muted)]">
                ⚡ 最容易內耗／承壓的領域
              </div>
              <div className="font-serif text-lg font-bold text-[var(--accent-cinnabar)]">
                {zwGraph.topPressurePalace.palaceName}
              </div>
              <div className="text-[11px] text-[var(--text-muted)]">
                壓力聚焦強度 {Math.round(zwGraph.topPressurePalace.pressureInterval[0] * 100)}%–
                {Math.round(zwGraph.topPressurePalace.pressureInterval[1] * 100)}%
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-[var(--text-main)]">
              你的主要能量連鎖路徑（系統自動追蹤兩層轉化）：
            </div>
            {zwGraph.multiHopChains.length > 0 ? (
              <ul className="space-y-1.5 text-xs text-[var(--text-muted)]">
                {zwGraph.multiHopChains.slice(0, 3).map((chain, idx) => (
                  <li
                    key={idx}
                    className="rounded-xl bg-[var(--bg-card-elevated)] border border-[var(--border-strong)]/55 px-3 py-2 text-xs leading-relaxed text-[var(--text-main)]"
                  >
                    {chain}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-[var(--text-muted)]">
                你的盤面結構相對單純，未出現劇烈多層連鎖壓力，事件影響以單一領域為主。
              </p>
            )}
          </div>
        </div>

        {/* Cross-System Weather */}
        <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 space-y-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-gold)]">
              <Scale className="h-4 w-4" />
              <span>體檢四・跨十脈「機會 vs. 壓力」衝突天氣</span>
            </div>
            <h4 className="font-serif text-lg font-bold text-[var(--text-main)]">
              {dsFusion.regimeLabel}
            </h4>
          </div>

          <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-muted)]">
            {dsFusion.interpretation}
          </p>

          <div className="space-y-2.5 text-xs">
            {[
              {
                label: "順風推力（適合拓展、爭取機會）",
                val: Math.round(dsFusion.combinedBelief * 100),
                color: "var(--accent-brand)",
              },
              {
                label: "壓力提醒（需要控管風險、守住邊界）",
                val: Math.round(dsFusion.combinedDisbelief * 100),
                color: "var(--accent-cinnabar)",
              },
              {
                label: "彈性留白（由你當下選擇決定的空間）",
                val: Math.round(dsFusion.combinedUncertainty * 100),
                color: "var(--accent-gold)",
              },
            ].map((bar) => (
              <div key={bar.label} className="space-y-1">
                <div className="flex justify-between text-xs text-[var(--text-main)]">
                  <span>{bar.label}</span>
                  <span className="font-mono font-semibold">{bar.val}%</span>
                </div>
                <div className="h-2 rounded-full bg-[var(--bg-track)] overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${bar.val}%`, backgroundColor: bar.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          <TechDetailDrawer label={`展開跨系統衝突係數（K = ${dsFusion.conflictMassK}）與證據白名單`}>
            {allProvenance.map((node) => (
              <div key={node.id} className="leading-relaxed">
                <code className="text-[var(--accent-brand)]">[{node.ruleCode}]</code> {node.claim}
              </div>
            ))}
          </TechDetailDrawer>
        </div>
      </section>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={onNextStage}
          className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-[var(--btn-primary-text)] cursor-pointer"
          style={{ backgroundColor: "var(--accent-brand)" }}
        >
          <span>下一步：做 30 秒現代心理狀態快測</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export function ModernPsychologyWellbeingStage({
  analysis,
  livingVector,
  onNextStage,
  hideDailyPulse = false,
}: {
  analysis: UnifiedAnalysisResponse;
  livingVector: AxisVector;
  onNextStage: () => void;
  hideDailyPulse?: boolean;
}) {
  const [honestyHumility, setHonestyHumility] = useState<number>(72);
  const [primaryValue, setPrimaryValue] = useState<SchwartzValueId>("autonomy");
  const [exhaustion, setExhaustion] = useState<number>(3);
  const [cynicism, setCynicism] = useState<number>(2);
  const [autonomyScore, setAutonomyScore] = useState<number>(4);

  const zwGraph = useMemo(() => computeZiWeiSihuaGraph(analysis), [analysis]);
  const psychV4 = useMemo(
    () =>
      evaluateModernPsychologyV4({
        livingVector,
        honestyHumility,
        primaryValue,
        exhaustion,
        cynicism,
        autonomyScore,
        topPressurePalaceName: zwGraph.topPressurePalace.palaceName,
      }),
    [
      livingVector,
      honestyHumility,
      primaryValue,
      exhaustion,
      cynicism,
      autonomyScore,
      zwGraph.topPressurePalace.palaceName,
    ],
  );

  return (
    <div className="space-y-6">
      {!hideDailyPulse && (
        <>
          <DailyPulsePwaWidget />
          <SolarTermPixelAndInertiaCard />
          <ForecastAuditLedgerCard analysis={analysis} livingVector={livingVector} />
        </>
      )}
      <section id="lab-mod-psych-v4" className="scroll-mt-24 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-5">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-brand)]">
            <HeartHandshake className="h-4 w-4" />
            <span>身心狀態快測・30 秒價值對齊與內耗鑑別</span>
          </div>
          <h3 className="font-serif text-xl font-bold text-[var(--text-main)]">
            現在的卡關，是「方向沒對齊」、「太累了」還是「老習慣又發作」？
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
            輕輕滑動下方三個日常選項，系統會把你的命盤壓力點與現代心理學結合，直接給你「本週最值得先改的一個小習慣」與「今天就能做的 10 分鐘微行動」。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Friendly Controls */}
          <div className="space-y-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-5">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-[var(--text-main)] block">
                1. 你現階段心底最在意的人生核心價值是？
              </label>
              <div className="flex flex-wrap gap-2">
                {SCHWARTZ_VALUE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPrimaryValue(opt.id)}
                    className="rounded-xl border px-3 py-2 text-xs font-medium transition cursor-pointer"
                    style={{
                      backgroundColor:
                        primaryValue === opt.id ? "var(--accent-brand)" : "transparent",
                      borderColor:
                        primaryValue === opt.id ? "var(--accent-brand)" : "var(--border-strong)",
                      color: primaryValue === opt.id ? "var(--btn-primary-text)" : "var(--text-main)",
                    }}
                  >
                    {opt.label.split("（")[0]}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-[var(--text-main)]">
                  2. 你的合作與信任風格（務實策略 ←→ 重視公平透明）
                </span>
                <span className="font-mono font-bold text-[var(--accent-brand)]">
                  {honestyHumility} 分
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={95}
                value={honestyHumility}
                onChange={(e) => setHonestyHumility(Number(e.target.value))}
                className="w-full accent-[var(--accent-brand)]"
              />
            </div>

            <div className="space-y-3 pt-1">
              <div className="text-sm font-semibold text-[var(--text-main)]">
                3. 誠實給自己這兩週的身心狀態打分（1 最低 ～ 5 最高）
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { label: "身心疲憊感", val: exhaustion, set: setExhaustion },
                  { label: "對事情提不起勁", val: cynicism, set: setCynicism },
                  { label: "能自己作主的程度", val: autonomyScore, set: setAutonomyScore },
                ].map((ctrl) => (
                  <div
                    key={ctrl.label}
                    className="rounded-xl border border-[var(--border-subtle)] bg-black/[0.02] p-3 space-y-1.5"
                  >
                    <div className="flex justify-between text-xs text-[var(--text-main)]">
                      <span>{ctrl.label}</span>
                      <span className="font-mono font-bold text-[var(--accent-brand)]">
                        {ctrl.val}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={5}
                      value={ctrl.val}
                      onChange={(e) => ctrl.set(Number(e.target.value))}
                      className="w-full accent-[var(--accent-gold)]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Warm Human Coaching Outputs */}
          <div className="space-y-3.5">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-4 space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[var(--text-main)]">
                  🎯 你的生活與內心渴望有多對齊？
                </span>
                <span className="font-mono font-bold text-sm text-[var(--accent-brand)]">
                  對齊度 {psychV4.valueAlignmentPct}%
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                {psychV4.valueDiagnosis}
              </p>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed pt-1 border-t border-[var(--border-subtle)]">
                🤝 {psychV4.honestyHumilityNote}
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-4 space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[var(--text-main)]">
                  🔋 這是「太累了」還是「運勢低潮」？
                </span>
                <span
                  className="font-semibold px-2.5 py-0.5 rounded-full text-xs"
                  style={{
                    backgroundColor:
                      psychV4.burnoutRiskPct >= 68
                        ? "rgba(185, 65, 55, 0.14)"
                        : "rgba(60, 110, 103, 0.14)",
                    color: psychV4.burnoutRiskPct >= 68 ? "var(--accent-cinnabar)" : "var(--accent-brand)",
                  }}
                >
                  {psychV4.burnoutClassification}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                {psychV4.burnoutDiagnosis}
              </p>
            </div>

            <div
              className="rounded-2xl border p-4 space-y-2"
              style={{
                borderColor: "rgba(60, 110, 103, 0.38)",
                backgroundColor: "rgba(60, 110, 103, 0.07)",
              }}
            >
              <div className="text-sm font-bold text-[var(--accent-brand)]">
                🌱 {psychV4.leverageNode.title}
              </div>
              <p className="text-xs text-[var(--text-main)] leading-relaxed">
                {psychV4.leverageNode.reason}
              </p>
              <div className="pt-2 border-t border-[var(--accent-brand)]/20 space-y-1 text-xs">
                <div className="text-[var(--text-muted)]">
                  <strong>常見壓力反射：</strong>
                  {psychV4.schemaToAct.schemaName}（{psychV4.schemaToAct.classicalTrigger}）
                </div>
                <div className="font-semibold text-[var(--accent-brand)] leading-relaxed">
                  ⚡ {psychV4.schemaToAct.actMicroAction}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Warm Regional Safety Guardrail */}
        <div
          className="rounded-2xl border p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
          style={{
            backgroundColor: psychV4.safetyAlertTriggered
              ? "rgba(185, 65, 55, 0.10)"
              : "rgba(60, 110, 103, 0.05)",
            borderColor: psychV4.safetyAlertTriggered
              ? "rgba(185, 65, 55, 0.45)"
              : "var(--border-strong)",
          }}
        >
          <div className="flex items-start gap-2.5">
            {psychV4.safetyAlertTriggered ? (
              <AlertTriangle className="h-4 w-4 text-[var(--accent-cinnabar)] shrink-0 mt-0.5" />
            ) : (
              <ShieldCheck className="h-4 w-4 text-[var(--accent-brand)] shrink-0 mt-0.5" />
            )}
            <div className="text-xs leading-relaxed text-[var(--text-muted)]">
              <strong className="text-[var(--text-main)]">
                {psychV4.safetyAlertTriggered
                  ? "你現在看起來非常疲憊，先暫停分析、好好照顧自己："
                  : "安心陪伴提醒："}
              </strong>
              命理與心理工具只適合在平穩時幫你整理思緒；如果此刻壓力已經超出負荷，請直接找溫暖的真人專業資源聊一聊：
            </div>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            {psychV4.regionalSafetyResources.map((res) => (
              <span
                key={res.phone}
                className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--text-main)]"
                title={res.note}
              >
                <PhoneCall className="h-3.5 w-3.5 text-[var(--accent-brand)]" />
                {res.name} {res.phone}
              </span>
            ))}
          </div>
        </div>
      </section>


    </div>
  );
}

export function LivingChartTheoryWhitepaper({
  onEnterLab,
}: {
  onEnterLab: () => void;
}) {
  const [category, setCategory] = useState<"all" | "classical" | "psych" | "decision">("all");

  const architectureLayers = [
    {
      code: "L1",
      name: "確定性天文與十脈底座",
      plain: "先把所有星曆、真太陽時、干支、紫微與十脈事實算死，每條結論都附上規則編號，杜絕憑空編造。",
      tags: ["算析分離", "規則溯源"],
    },
    {
      code: "L2",
      name: "生時穩健度 × 神經符號圖傳導",
      plain: "掃描 ±Δt 分鐘生時誤差，並把八字五行與紫微四化升級為動態流通網路，跨脈打架時誠實保留衝突。",
      tags: ["±Δt 不變性", "48 飛星圖", "Dempster-Shafer"],
    },
    {
      code: "L3",
      name: "連續心理計量 × 15 秒每日脈搏",
      plain: "每天只挑最能補齊盲區的 1 題打卡，搭配 28 天節氣像素牆與情緒半衰期，把一時累垮與長期天賦分開。",
      tags: ["IRT-EMA", "情緒半衰期", "文化土壤"],
    },
    {
      code: "L4",
      name: "主動推論 × 結構因果反駁沙盤",
      plain: "算出當下該把多少比例拿去探索試錯或收割推進，並拆解環境順逆風與個人行動槓桿，揭露翻轉門檻。",
      tags: ["探索/收割配比", "DoWhy 反駁", "δ_U* 門檻"],
    },
    {
      code: "L5",
      name: "保形信賴區間 × 線上相變 × 6D 樞紐網路（v8.0）",
      plain: "用真實殘差畫出有數學覆蓋率保證的 90% 誤差帶、偵測狀態是否真正換檔，並鎖定牽一髮動全身的樞紐軸。",
      tags: ["MAPIE ACI", "Page-Hinkley", "bootnet EI"],
    },
    {
      code: "L6",
      name: "個人化微行動賭博機 × 凍結預言盲測（v8.0）",
      plain: "月初封存預言指紋、月底自己打分算準度；同時從你的每次『有效／無感』回饋裡學會哪套微行動最救得了你。",
      tags: ["Contextual UCB1", "FNV-1a 封存", "Brier Score"],
    },
    {
      code: "L7",
      name: "N=1 滯後因果 × BSTS 反事實 × 多目標柏拉圖（v9.0）",
      plain: "從你的長序列學出「昨日→今日」滯後因果箭頭、用 BSTS 檢驗轉折是否真有效應，並找出抗雜訊的三目標柏拉圖膝點。",
      tags: ["tigramite PCMCI+", "CausalImpact", "BoTorch MVaR"],
    },
  ];

  const pillars: Array<{
    badge: string;
    group: "classical" | "psych" | "decision";
    humanTitle: string;
    metaphor: string;
    problem: string;
    science: string;
  }> = [
    {
      badge: "理論 01・生時微擾掃描",
      group: "classical",
      humanTitle: "像導航定位圓圈一樣，誠實告訴你「生時誤差範圍」",
      metaphor:
        "好比地圖軟體會畫出 GPS 定位誤差圓：圓圈越小越精準，圓圈跨過路口就先提醒你確認方向。",
      problem:
        "多數人只記得大概的出生時間，傳統軟體卻假裝每一秒都 100% 精準，導致只要差十分鐘就全盤推錯。",
      science:
        "對標 NASA JPL 星曆精度與真太陽時，於輸入生時前後 ±Δt 分鐘進行多點採樣，算出每個命理結構的時間不變性分數 ρ_inv。",
    },
    {
      badge: "理論 02・神經符號分層推演與圖傳導",
      group: "classical",
      humanTitle: "把八字與紫微變成「活的立體交通網」",
      metaphor:
        "傳統算命像在點名「這條路有幾台車」；新演算法則模擬「早高峰車流怎麼互相堵住或疏通，哪一個路口才是真正的瓶頸」。",
      problem:
        "呆板數五行個數或單宮看星，無法處理古典「成格 → 破格 → 救應」以及紫微「忌轉忌、祿轉祿」的連鎖效應。",
      science:
        "借鏡 PyReason 廣義註解時序圖與 LemmaLog 分層 Datalog：以 5×5 生剋阻尼矩陣求五行流通餘氣、四層拆解用神，並以 12 宮有向圖追蹤多跳飛星與證明鏈。",
    },
    {
      badge: "理論 03・Dempster-Shafer 衝突保留融合",
      group: "classical",
      humanTitle: "十套系統意見打架時，絕不幫你和稀泥",
      metaphor:
        "如果一位財務顧問說「市場機會大好」，另一位法務說「合約條款風險極高」，把兩者平均成「普通」只會害你踩雷。",
      problem:
        "跨系統分析最怕加權平均把關鍵張力抵銷掉，讓使用者看不見「高回報背後的高代價」。",
      science:
        "採用 Dempster-Shafer 證據理論合成信念分配 (Belief, Disbelief, Uncertainty)，顯式計算系統衝突係數 K，將高分歧時期標定為「高張力雙軌期」。",
    },
    {
      badge: "理論 04・HEXACO × Schwartz 價值觀 × 心理網路",
      group: "psych",
      humanTitle: "為什麼事業順遂、命盤很好，心裡卻還是很空？",
      metaphor:
        "你開著一台性能很好的跑車（天賦性格），卻開往你根本不想去的目的地（價值觀落差），開越快只會越累。",
      problem:
        "單看性格或命格無法解釋內耗根源，也常給出一長串做不到的改善建議。",
      science:
        "結合 HEXACO 誠實－謙遜（H 維度）、Schwartz 基本人類價值觀餘弦落差（Δ_align）與心理計量網路中心性概念，只鎖定 1 個「最高槓桿樞紐習慣」。",
    },
    {
      badge: "理論 05・SDT 倦怠鑑別 × Schema / ACT 微行動",
      group: "psych",
      humanTitle: "幫你分清「太累了」與「運氣不好」，再給 10 分鐘下一步",
      metaphor:
        "手機沒電變慢時，最直接有效的解法是接上充電線（環境減壓與恢復），無須懷疑硬體壞掉或陷入自我否定。",
      problem:
        "人在高壓低潮時最容易被宿命論恐嚇，或者看完長篇分析卻不知今天該做什麼。",
      science:
        "導入自我決定論（SDT）與 JD-R 職業倦怠模型區分結構性過載；將古典張力轉譯為 Jeffrey Young 基模與 ACT 10 分鐘價值微行動，並常駐台灣地區危機支持專線（1925 / 1995 / 1980）。",
    },
    {
      badge: "理論 06・生理－心理－人類學跨文化計算命理（v6.0）",
      group: "psych",
      humanTitle: "你的天賦可能只是種在錯的文化土壤與人生章節",
      metaphor:
        "蘭花種在沙漠裡會枯萎，移到溫室卻能盛開；人生不同年紀也像英雄旅程的不同關卡，不能拿 20 歲的攻略硬套 35 歲的課題。",
      problem:
        "忽略社會文化環境與生命階段的命理分析，容易讓人陷入盲目比較，把「環境不對盤」誤判成「自己不夠好」。",
      science:
        "整合 Hofstede 六維文化與 World Values Survey 文化地圖、Van Gennep 生命禮儀與 Campbell 英雄旅程、Haidt 道德基礎理論、易經 5D 貝氏世界線分支模擬，以及《黃帝內經・素問》五運六氣。",
    },
    {
      badge: "理論 07・IRT 自適應每日脈搏 × 連續時間情緒慣性（v7.0）",
      group: "decision",
      humanTitle: "每天只花 15 秒，系統自動挑出「最能消除盲區」的那一題",
      metaphor:
        "像經驗老到的中醫把脈：每次復診專挑上次還沒確認清楚的脈象提問，同時記錄你昨晚睡眠與波動速度，幾天就能摸清你的真實節律。",
      problem:
        "傳統問卷一次要填 60 題讓人放棄，隨機抽題又浪費寶貴打卡次數，且無法區分「昨天突然受挫的殘留情緒」與「長期人格特質」。",
      science:
        "結合 IPIP-FFM（60.3 萬筆實證）連續維度模型、mirt / 2PL 費雪資訊自適應選題（CAT-EMA）、ctsem 連續時間延續慣性 φ 與恢復半衰期，以及史丹佛 EMA 低變異防雜訊品管。",
    },
    {
      badge: "理論 08・主動推論行動配比 × 反事實因果反駁 × 凍結預言盲測（v7.0）",
      group: "decision",
      humanTitle: "用可證偽的科學帳本檢驗準確度，把順逆運轉譯為行動策略",
      metaphor:
        "氣象局會在颱風登陸前先封存預測路徑，登陸後再核對誤差；真正負責任的導航系統不只給建議，還敢讓你用月底真實結果替它打分數。",
      problem:
        "多數命理工具缺乏事前封存與事後檢驗機制，容易落入事後諸葛或巴納姆效應，也難以回答「這件事靠我努力到底能改變多少」。",
      science:
        "借鏡 pymdp 主動推論預期自由能（Epistemic vs. Pragmatic 配比）、DoWhy 反事實因果與安慰劑反駁檢驗、Graphiti 雙時序生命軌跡，以及 jyotish-engine 凍結預言驗證機制（FNV-1a 指紋 + Brier Score / BSS）。",
    },
    {
      badge: "理論 09・自適應保形預測 × 線上相變偵測 × 個人化多臂賭博機 × 6D 樞紐網路（v8.0）",
      group: "decision",
      humanTitle: "給出有數學覆蓋率保證的誤差帶，並學會哪個微行動對你最有效",
      metaphor:
        "像高階航電儀表：不只報出預計抵達時間，還誠實畫出 90% 誤差範圍；偵測到氣流換檔就立刻提醒，同時記住每次遇到逆風時哪套操作讓你最快回穩。",
      problem:
        "傳統建議給單點分數卻不給誤差保證、難以分辨單日情緒雜訊與結構相變，而且對所有人都開同一套通用建議。",
      science:
        "吸收 scikit-learn-contrib/MAPIE 自適應保形預測（ACI）、online-ml/river Page-Hinkley 與 ADWIN 線上相變檢驗、fidelity/mabwiser Contextual UCB1 個人化微行動賭博機，以及 bootnet/easybgm 正則化 6D 心理網路預期影響力（Expected Influence）。",
    },
    {
      badge: "理論 10・時間序列因果發現 × BSTS 轉折檢驗 × CATE 異質增益 × 多目標柏拉圖（v9.0）",
      group: "decision",
      humanTitle: "從 N=1 長序列學出你的專屬因果箭頭，在多重目標間找到抗雜訊均衡點",
      metaphor:
        "像頂級戰情室：不只看今天誰跟誰相關，還追出『昨天睡不好 → 今天亂冒險』的時間先後；檢驗轉職或換大運是否真的改寫了曲線，並在事業、情緒與關係三難題裡畫出互不支配的最佳均衡解。",
      problem:
        "相關性無法分清因果先後、單一綜合分數會掩蓋情緒與關係的隱形代價，而平均有效率也忽略了每個人體質條件不同。",
      science:
        "融合 jakobrunge/tigramite（PCMCI+ 滯後偏相關篩選）、google/CausalImpact（BSTS 反事實區間）、py-why/EconML × uber/causalml（正交化 DML / CATE 異質增益），以及 pytorch/botorch（多目標柏拉圖前緣 × MVaR 最壞情境底線）。",
    },
    {
      badge: "理論 11・端側骨相濾鏡 × FACS 眼疲勞（EAR/PERCLOS）× 雙頻 POS rPPG（v10.0）",
      group: "psych",
      humanTitle: "看懂你的第一印象氣場，也從眉眼與心跳呼吸抓出「有沒有在硬撐」",
      metaphor:
        "像經驗老到的教練一眼看出你『嘴上說沒事、其實眼神已經累了』，所有判斷都在手機／電腦記憶體裡完成，影像拍完即丟絕不上傳。",
      problem:
        "問卷自評容易受面子或樂觀偏差干擾，而傳統面相學常流於沒有科學依據的宿命標籤。",
      science:
        "結合三停 fWHR 社會印象濾鏡（保留效應量邊界）、py-feat / OpenFace FACS 眉眼張力與杜興氏掩飾差、UTA-RLDD EAR/PERCLOS 眼部疲勞（含強光防呆），以及 rPPG-Toolbox 雙頻 POS 演算法同時抽取心率（0.83–3.0 Hz）與呼吸頻率（0.18–0.5 Hz）。",
    },
  ];

  const openSourceBenchmarks = [
    {
      domain: "N=1 時間因果發現（v9.0）",
      projects: "jakobrunge/tigramite · graphicalVAR",
      role: "控制自迴歸干擾之滯後偏相關因果圖（t-1 → t），定位時間驅動源（TGM-PCMCI-01）",
    },
    {
      domain: "反事實結構時間序列（v9.0）",
      projects: "google/CausalImpact",
      role: "BSTS 建構轉折前協變量基線，量化大運／事件淨因果效應與尾機率（BSTS-CI-02）",
    },
    {
      domain: "異質處理效應（v9.0）",
      projects: "py-why/EconML · uber/causalml",
      role: "正交化 DML / CATE 條件增益估計，依個人衝突度與特質排序策略（DML-CATE-03）",
    },
    {
      domain: "多目標抗雜訊柏拉圖（v9.0）",
      projects: "pytorch/botorch",
      role: "三目標非支配柏拉圖前緣與 MVaR 最壞情境底線保護（BO-PARETO-04）",
    },
    {
      domain: "保形預測（ACI）",
      projects: "scikit-learn-contrib/MAPIE · valeman/pyconformal",
      role: "無分佈假設之 90% 有限樣本誤差帶與飄移自動展寬（CP-ACI-01）",
    },
    {
      domain: "線上相變偵測",
      projects: "online-ml/river · centre-borelli/ruptures",
      role: "Page-Hinkley 累積和 + ADWIN 切分視窗，抓取生活與大運拐點（CPD-PH-02）",
    },
    {
      domain: "個人化微行動學習",
      projects: "fidelity/mabwiser",
      role: "Contextual UCB1 + Beta-Bernoulli，從本機回饋學習個人最佳處方（MAB-UCB-03）",
    },
    {
      domain: "心理網路中心性",
      projects: "SachaEpskamp/bootnet · KarolineHuth/easybgm",
      role: "L1 軟門檻 6×6 偏相關網路與預期影響力樞紐軸定位（NET-EI-04）",
    },
    {
      domain: "主動推論與因果反駁",
      projects: "infer-actively/pymdp · py-why/dowhy · getzep/graphiti",
      role: "探索／收割自由能配比、安慰劑反駁與雙時序軌跡",
    },
    {
      domain: "確定性術數與心理計量",
      projects: "openfate-ai/bazi-engine · 6tail/tyme4ts · shani8dev/jyotish-engine · catsim / mirt",
      role: "算析分離、規則溯源、凍結預言 Brier 驗證與 2PL IRT 自適應挑題",
    },
  ];

  const visiblePillars =
    category === "all" ? pillars : pillars.filter((p) => p.group === category);

  const filterButtons: Array<{ id: "all" | "classical" | "psych" | "decision"; label: string }> = [
    { id: "all", label: "全部 11 大支柱" },
    { id: "classical", label: "古典算析（01–03）" },
    { id: "psych", label: "心理與文化（04–06）" },
    { id: "decision", label: "因果與決策智能（07–10）" },
  ];

  return (
    <div className="space-y-6">
      {/* Intro Hero with Strict 3-Tier Ordering */}
      <section className="antique-frame rounded-2xl p-6 sm:p-7 space-y-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent-brand)]">
            <Compass className="h-4 w-4" />
            <span>NS-CM v10.0 白話理論架構・讀懂《活盤實驗室》端側氣色融合與十一大支柱</span>
          </div>
          <h2 className="font-serif text-2xl font-bold text-[var(--text-main)]">
            既有千年古典的深度，也有現代科學的克制與誠實
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-muted)] max-w-3xl">
            我們相信優秀的命理工具能讓人「越來越清醒、越有選擇權」，同時大方接受真實生活數據與誤差區間的檢驗。以下用最直白的生活比喻，帶你認識 NS-CM v9.0 七層閉環架構背後的十大理論與開源基準。
          </p>
        </div>

        {/* Row 1: Interactive filter controls */}
        <div className="flex flex-wrap items-center gap-2">
          {filterButtons.map((btn) => {
            const active = category === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                onClick={() => setCategory(btn.id)}
                className="rounded-full border px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer"
                style={{
                  borderColor: active ? "var(--accent-brand)" : "var(--border-strong)",
                  backgroundColor: active ? "var(--accent-brand)" : "var(--bg-card-elevated)",
                  color: active ? "var(--btn-primary-text)" : "var(--text-main)",
                }}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        {/* Row 2: Static semantic pills */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="tier-tag-static pill-brand font-medium">七層閉環決策架構（L1–L7）</span>
          <span className="tier-tag-static pill-gold font-medium">20 個實驗室模組完整對應</span>
          <span className="tier-tag-static">100% 純 TypeScript 確定性運算</span>
        </div>

        {/* Row 3: Internal colophon */}
        <div className="flex flex-wrap items-center gap-3 text-[11px] text-[var(--text-muted)]">
          <span className="tier-meta-item">目前引擎版本：{LAB_ENGINE_VERSION}</span>
          <span className="tier-meta-item">Clean-Room MIT 獨立實作・零外部 LLM 幻覺</span>
        </div>
      </section>

      {/* Plain-Language 6-Layer Closed-Loop Architecture Blueprint */}
      <section className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
        <div className="space-y-1">
          <span className="text-xs font-semibold text-[var(--accent-brand)]">
            一張圖看懂運作流程（L1 → L7）
          </span>
          <h3 className="font-serif text-lg font-bold text-[var(--text-main)]">
            NS-CM v9.0 七層閉環架構：從先天命盤一路進化到 N=1 因果決策
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {architectureLayers.map((layer) => (
            <div
              key={layer.code}
              className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-[var(--accent-brand)]">
                  {layer.code}
                </span>
                <div className="flex flex-wrap gap-1 justify-end">
                  {layer.tags.map((t) => (
                    <span key={t} className="tier-tag-static text-[10px]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="font-serif text-sm font-bold text-[var(--text-main)]">
                {layer.name}
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                {layer.plain}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 9 Theoretical Pillars with Plain Metaphor / Pain Point / Algorithm */}
      <section className="space-y-4">
        {visiblePillars.map((p) => (
          <div
            key={p.badge}
            className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-3"
          >
            <div className="space-y-1">
              <span className="inline-block text-[11px] font-semibold text-[var(--accent-brand)]">
                {p.badge}
              </span>
              <h3 className="font-serif text-lg font-bold text-[var(--text-main)]">
                {p.humanTitle}
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs leading-relaxed">
              <div className="rounded-xl bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-1">
                <div className="font-bold text-[var(--accent-brand)]">💬 生活比喻</div>
                <p className="text-[var(--text-main)]">{p.metaphor}</p>
              </div>
              <div className="rounded-xl bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-1">
                <div className="font-bold text-[var(--accent-gold)]">🔍 解決什麼痛點</div>
                <p className="text-[var(--text-muted)]">{p.problem}</p>
              </div>
              <div className="rounded-xl bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-1">
                <div className="font-bold text-[var(--text-main)]">⚙️ 背後演算法與理論</div>
                <p className="text-[var(--text-muted)]">{p.science}</p>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Clean-Room MIT Open-Source Benchmark Matrix */}
      <section className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
        <div className="space-y-1">
          <h3 className="font-serif text-base font-bold text-[var(--text-main)]">
            開源學術標竿與 Clean-Room MIT 獨立研發對照
          </h3>
          <p className="text-xs leading-relaxed text-[var(--text-muted)]">
            本實驗室汲取國際開源社群的數學與驗證範式；針對具 AGPL 或 NC 限制之學術專案，我們嚴格僅參考公開論文與數學定義，所有程式碼皆於本專案內部以 MIT TypeScript 獨立重寫（Clean-Room Implementation）。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {openSourceBenchmarks.map((item) => (
            <div
              key={item.domain}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] px-3.5 py-3 space-y-1 text-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-[var(--text-main)]">{item.domain}</span>
                <span className="font-mono text-[10.5px] text-[var(--accent-brand)]">
                  {item.projects}
                </span>
              </div>
              <p className="text-[var(--text-muted)] leading-relaxed">{item.role}</p>
            </div>
          ))}
        </div>

        <div className="pt-1">
          <button
            type="button"
            onClick={onEnterLab}
            className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-[var(--btn-primary-text)] cursor-pointer"
            style={{ backgroundColor: "var(--accent-brand)" }}
          >
            <span>馬上體驗互動活盤工具</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
