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
    <div className="rounded-[3px] border border-[var(--border-subtle)] bg-black/[0.02]">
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
        className="rounded-[3px] border px-4 py-3.5 sm:px-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
        style={{
          background:
            "linear-gradient(135deg, rgba(60, 110, 103, 0.09), rgba(182, 146, 86, 0.08))",
          borderColor: "rgba(60, 110, 103, 0.30)",
        }}
      >
        <div className="flex items-start gap-3">
          <span
            className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] border"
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
                className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold tracking-wide"
                style={{
                  backgroundColor: "var(--accent-brand)",
                  color: "var(--btn-primary-text)",
                }}
              >
                活盤互動空間・本機演算
              </span>
              <span className="text-[11.5px] text-[var(--text-muted)]">
                獨立運作・不影響現有經典排盤
              </span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-muted)]">
              這裡是《GENSHU · 玄樞》的新一代實驗空間，把傳統命理與現代心理學變成更好懂、能隨你生活校準的實用工具。所有設定與紀錄皆留在你的瀏覽器本機，安心試用即可。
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
            sub: "為什麼需要隨生活更新的命盤",
            icon: Sparkles,
          },
          {
            id: "lab" as const,
            title: "開始體驗・互動活盤工具",
            sub: "4 步驟體驗盤面校準、狀態快測、跨文化世界線與深度微調",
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
              className="text-left rounded-[3px] border px-4 py-3.5 transition-all cursor-pointer"
              style={{
                backgroundColor: isActive ? "var(--accent-brand)" : "var(--bg-card-elevated)",
                borderColor: isActive ? "var(--accent-brand)" : "var(--border-strong)",
                color: isActive ? "var(--btn-primary-text)" : "var(--text-main)",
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
      tab: "radar",
      code: "01",
      title: "01 · 未來預測",
      count: 6,
      summary: "30 天 3D 互動預測曲線、3 秒直覺問答、即時自學習權重與進階決策沙盤。",
    },
    {
      tab: "pulse",
      code: "02",
      title: "02 · 每日驗證",
      count: 3,
      summary: "每天 15 秒一題微校準、28 天節氣能量牆與月度預測回顧對帳。",
    },
    {
      tab: "checkup",
      code: "03",
      title: "03 · 準度校準",
      count: 5,
      summary: "3D 心理星圖互動測評（五大、榮格、決策）、生時校準、五行紫微與 30 秒狀態快篩。",
    },
    {
      tab: "explore",
      code: "04",
      title: "04 · 路線模擬",
      count: 5,
      summary: "衝刺或守成指南、三條平行路線模擬、宜居城市配對、五運六氣與時辰定盤。",
    },
  ];

  return (
    <div className="space-y-7">
      {/* Human-First Editorial Hero — 2-Column Asymmetrical Layout with Strict 3-Tier Rhythm */}
      <section className="antique-frame rounded-[3px] p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          {/* Left: Story & Strict 3-Tier Action / Tag / Meta Rhythm */}
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[34px] font-bold leading-[1.28] text-[var(--text-main)] tracking-tight">
              你的命盤，不該永遠停留在
              <span style={{ color: "var(--accent-brand)" }}>「出廠那天的靜態快照」</span>
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-[var(--text-muted)]">
              《活盤實驗室》以<strong>五行氣機、十神體用與四層用神流轉</strong>作為核心骨架，並把<strong>每日 15 秒打卡</strong>、<strong>三合一自我探索測驗</strong>與<strong>過往大事驗證</strong>當成現實觀測器——讓傳統命盤能隨真實體感動態校正用神與調候方向，越來越貼近你的現實人生。
            </p>

            {/* Row 1: Primary Interactive Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onEnterLab}
                className="inline-flex items-center gap-2 rounded-[3px] px-6 py-3.5 text-sm font-semibold text-[var(--btn-primary-text)] transition hover:opacity-95 cursor-pointer"
                style={{ backgroundColor: "var(--accent-brand)" }}
              >
                <span>進入今日脈搏・開始 15 秒校準</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onEnterTheory}
                className="inline-flex items-center gap-2 rounded-[3px] border px-5 py-3.5 text-sm font-semibold bg-[var(--bg-card-elevated)] transition hover:bg-[var(--bg-card)] cursor-pointer"
                style={{
                  borderColor: "var(--border-strong)",
                  color: "var(--text-main)",
                }}
              >
                <BookOpen className="h-4 w-4" />
                <span>活盤的設計理念</span>
              </button>
            </div>

            {/* Row 2: Static Semantic Highlight Pills */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="tier-tag-static pill-brand font-medium">
                四個階段・20 項實用工具
              </span>
              <span className="tier-tag-static pill-gold font-medium">
                安全誤差範圍 × 近況轉折提醒
              </span>
              <span className="tier-tag-static">
                純本機運算・心理資料絕不上傳
              </span>
            </div>

            {/* Row 3: Internal Colophon / Engine Metadata */}
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-[var(--text-muted)]">
              <span className="tier-meta-item">純本機運算</span>
              <span className="tier-meta-item">隔離實驗艙（零侵入經典十脈排盤）</span>
              <span className="tier-meta-item">個人隱私絕不上傳</span>
            </div>
          </div>

          {/* Right: Live NS-CM v8.0 Personal Snapshot Card */}
          <div className="lg:col-span-5">
            <div className="rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
                <span className="text-xs font-bold text-[var(--accent-brand)] inline-flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5" />
                  你的即時活盤速寫
                </span>
                <span className="text-[11.5px] font-mono text-[var(--text-muted)]">
                  即時狀態
                </span>
              </div>

              <div className="space-y-2.5">
                <div className="rounded-[3px] bg-[var(--bg-reading-well)] p-3 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[11.5px] text-[var(--text-muted)]">生時誤差安全度（±30 分）</div>
                    <div className="text-xs font-semibold text-[var(--text-main)] mt-0.5">
                      {birthSens.grade}・核心格局不受微小誤差動搖
                    </div>
                  </div>
                  <div className="font-serif text-xl font-bold text-[var(--accent-brand)] shrink-0">
                    {birthSens.overallInvariance}%
                  </div>
                </div>

                <div className="rounded-[3px] bg-[var(--bg-reading-well)] p-3 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[11.5px] text-[var(--text-muted)]">跨十脈天氣 × 能量流向</span>
                    <span className="text-xs font-bold" style={{ color: weatherBadge.color }}>
                      {weatherBadge.label}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-[var(--text-main)]">
                    聚資源：{zwGraph.topResourcePalace.palaceName} ／ 易承壓：
                    {zwGraph.topPressurePalace.palaceName} ／ 疏通關鍵：「{baziAudit.bottleneckElement}」
                  </div>
                </div>

                <div className="rounded-[3px] bg-[var(--bg-reading-well)] p-3 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[11.5px] text-[var(--text-muted)]">
                      90% 安全誤差範圍 × 關鍵帶動特質
                    </div>
                    <div className="text-xs font-semibold text-[var(--text-main)] mt-0.5">
                      關鍵帶動項：{keystoneNet.keystoneNode.label}
                    </div>
                  </div>
                  <div className="font-mono text-xs font-bold text-[var(--accent-gold)] shrink-0">
                    [{conformalBand.lowerBound}, {conformalBand.upperBound}]
                  </div>
                </div>

                <div className="rounded-[3px] bg-[var(--accent-brand)]/8 border border-[var(--accent-brand)]/25 p-3 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11.5px] text-[var(--accent-brand)] font-semibold">
                      目前步調建議 × 今日首選小行動
                    </span>
                    <span className="font-mono text-[11.5px] font-bold text-[var(--accent-brand)] shrink-0">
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
              四個階段導覽（共 20 項工具）
            </span>
            <h3 className="font-serif text-xl font-bold text-[var(--text-main)] mt-0.5">
              從 15 秒每日打卡到重大決定模擬，照你的節奏一步步體驗
            </h3>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {workspacePillars.map((pillar) => (
            <button
              key={pillar.tab}
              type="button"
              onClick={() => (onSelectPillar ? onSelectPillar(pillar.tab) : onEnterLab())}
              className="text-left rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card)] hover:border-[var(--accent-brand)] p-4 space-y-2 transition cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11.5px] font-bold text-[var(--accent-brand)]">
                  PILLAR {pillar.code}
                </span>
                <span className="tier-tag-static text-[11.5px] font-medium">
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
      <section className="rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 sm:p-7 space-y-4">
        <div className="space-y-1">
          <span className="text-xs font-semibold text-[var(--accent-brand)]">
            靜態排盤與活盤的差別
          </span>
          <h3 className="font-serif text-xl font-bold text-[var(--text-main)]">
            傳統靜態算命 vs. GENSHU · 玄樞「會成長的活盤」
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] p-5 space-y-2.5">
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
            className="rounded-[3px] border p-5 space-y-2.5"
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
                <span>畫出 90% 安全誤差範圍、提醒近況轉折，並記住哪個小行動對你最有效</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 8 NS-CM v8.0 Core Capabilities Explained in Everyday Language */}
      <section className="space-y-3.5">
        <div className="space-y-1">
          <span className="text-xs font-semibold text-[var(--accent-gold)]">
            關於活盤的八個常見問題
          </span>
          <h3 className="font-serif text-xl font-bold text-[var(--text-main)]">
            把複雜的計算藏在背後，只給你最直白、用得上的生活答案
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[
            {
              tag: "01・每日 15 秒打卡與節氣能量",
              title: "「每天 15 秒打卡，真的能讓模型更準嗎？」",
              desc: "導入 2PL 費雪資訊自適應挑題，優先補齊盲區維度；搭配 28 天節氣像素牆與連續時間情緒半衰期，把短期疲勞雜訊從長期特質中分離。",
            },
            {
              tag: "02・月度趨勢封存與對帳本",
              title: "「怎麼證明系統是真的準，而不靠事後諸葛？」",
              desc: "每月初一鍵封存 3 條具體的趨勢觀察，月底回來點選實際結果，就能直接算出系統這個月對你有多準。",
            },
            {
              tag: "03・出生時辰校準與能量流向",
              title: "「生時差半小時、或五行紫微說法打架怎麼辦？」",
              desc: "自動測試出生時間差 30 分鐘會不會影響結果；同時追蹤五行生剋與紫微宮位連動，當不同系統看法打架時誠實提醒你。",
            },
            {
              tag: "04・衝刺還是守成？行動指南針",
              title: "「現在這個時間點，該衝刺收割還是低成本試錯？」",
              desc: "幫你評估現階段適合多探索試錯還是專注收割成果，並拆解「環境順逆風」與「自己努力能改變多少」。",
            },
            {
              tag: "05・宜居城市與生命階段",
              title: "「我適合哪種城市氛圍？目前處在什麼階段？」",
              desc: "對照全球 12 城市生活與職場文化土壤，並定位你當下所處的生命階段與五運六氣節律。",
            },
            {
              tag: "06・30 秒身心快篩與隱私保護",
              title: "「最近卡關是運勢低潮還是過勞？資料安全嗎？」",
              desc: "結合現代心理學價值對齊與過勞檢視，區分太累還是卡關，並給出 10 分鐘微行動；全程本機運算零上傳，內建安心專線。",
            },
            {
              tag: "07・安全誤差範圍與近況轉折偵測",
              title: "「預測誤差範圍有多大？現在真的換檔了嗎？」",
              desc: "自動幫你畫出 90% 安全誤差範圍，近期波動變大時會自動放寬提醒；同時偵測近況是否真的出現轉折換檔。",
            },
            {
              tag: "08・今天只做一件事？個人化推薦",
              title: "「建議一大堆做不完，今天只做哪件事槓桿最大？」",
              desc: "從六大特質裡找出最能帶動整體的正向關鍵點，再依你今天的狀態推薦最省力的小行動，越點「有效／無感」越懂你。",
            },
          ].map((card) => (
            <div
              key={card.tag}
              className="rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card)] p-4 space-y-2"
            >
              <span className="inline-block text-[11.5px] font-semibold text-[var(--accent-brand)]">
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
    <div className="rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card)] p-2 flex flex-col sm:flex-row gap-2">
      {[
        {
          id: "checkup" as const,
          step: "步驟 1",
          label: "盤面校準（生時・能量流向・衝突天氣）",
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
            className="flex-1 rounded-[3px] px-3.5 py-2.5 text-left transition cursor-pointer"
            style={{
              backgroundColor: active ? "var(--accent-brand)" : "transparent",
              color: active ? "var(--btn-primary-text)" : "var(--text-main)",
            }}
          >
            <div
              className="text-[11.5px] font-bold tracking-wider uppercase"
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
      <section id="lab-mod-birth-sens" className="scroll-mt-24 rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-brand)]">
              <Timer className="h-4 w-4" />
              <span>檢核一・出生時間誤差穩健檢查</span>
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
                className="rounded-[3px] border px-3 py-1.5 text-xs font-semibold transition cursor-pointer"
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
              className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-4 space-y-2"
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

        <div className="rounded-[3px] bg-[var(--accent-brand)]/8 border border-[var(--accent-brand)]/25 px-4 py-3 text-xs sm:text-sm text-[var(--text-main)] leading-relaxed">
          <strong>白話建議：</strong>
          {birthSens.rectificationHint}
        </div>
      </section>

      {/* 2. BaZi Dynamic Element Flow & 4-Layer Prescription */}
      <section id="lab-mod-bazi-flow" className="scroll-mt-24 rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-brand)]">
            <Layers className="h-4 w-4" />
            <span>檢核二・內在五行能量流向與四層調頻方案</span>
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
              className="rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-3.5 text-center space-y-1.5"
            >
              <div className="font-serif text-lg font-bold text-[var(--text-main)]">
                {row.element}
              </div>
              <div className="text-[11.5px] text-[var(--text-muted)]">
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
              <span className="inline-block text-[11.5px] px-2.5 py-0.5 rounded-full bg-[var(--bg-track)] text-[var(--text-main)] font-medium">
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
              className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-4 space-y-1.5"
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
          <div className="rounded-[3px] border border-[#b69256]/45 bg-[#b69256]/10 p-4 space-y-2">
            <div className="text-xs font-bold text-[var(--accent-gold)]">
              系統幫你抓到的結構性盲點與解法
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

        <TechDetailDrawer label="想看更詳細的五行流通計算依據？點此展開">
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
        <div className="rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 space-y-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-brand)]">
              <GitBranch className="h-4 w-4" />
              <span>檢核三・紫微人生資源與壓力流向圖</span>
            </div>
            <h4 className="font-serif text-lg font-bold text-[var(--text-main)]">
              看懂資源往哪裡匯聚、壓力又從哪裡連鎖而來
            </h4>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-[3px] border border-[var(--accent-brand)]/35 bg-[var(--accent-brand)]/8 p-3.5 space-y-1">
              <div className="text-[11.5px] font-medium text-[var(--text-muted)]">
                最容易聚財／聚資源的領域
              </div>
              <div className="font-serif text-lg font-bold text-[var(--accent-brand)]">
                {zwGraph.topResourcePalace.palaceName}
              </div>
              <div className="text-[11.5px] text-[var(--text-muted)]">
                正向匯聚強度 {Math.round(zwGraph.topResourcePalace.resourceInterval[0] * 100)}%–
                {Math.round(zwGraph.topResourcePalace.resourceInterval[1] * 100)}%
              </div>
            </div>
            <div className="rounded-[3px] border border-[#b94137]/35 bg-[#b94137]/8 p-3.5 space-y-1">
              <div className="text-[11.5px] font-medium text-[var(--text-muted)]">
                最容易內耗／承壓的領域
              </div>
              <div className="font-serif text-lg font-bold text-[var(--accent-cinnabar)]">
                {zwGraph.topPressurePalace.palaceName}
              </div>
              <div className="text-[11.5px] text-[var(--text-muted)]">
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
                    className="rounded-[3px] bg-[var(--bg-card-elevated)] border border-[var(--border-strong)]/55 px-3 py-2 text-xs leading-relaxed text-[var(--text-main)]"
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
        <div className="rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 space-y-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-gold)]">
              <Scale className="h-4 w-4" />
              <span>檢核四・跨十脈「機會 vs. 壓力」衝突天氣</span>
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

          <TechDetailDrawer label={`想看不同命理系統的詳細比對依據？點此展開`}>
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
          className="inline-flex items-center gap-2 rounded-[3px] px-5 py-2.5 text-sm font-semibold text-[var(--btn-primary-text)] cursor-pointer"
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
      <section id="lab-mod-psych-v4" className="scroll-mt-24 rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-5">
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
          <div className="space-y-5 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-5">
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
                    className="rounded-[3px] border px-3 py-2 text-xs font-medium transition cursor-pointer"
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

            <div className="space-y-2">
              <div className="text-sm font-semibold text-[var(--text-main)]">
                2. 你的合作與信任風格偏向哪一種？
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { val: 28, label: "務實結果導向" },
                  { val: 52, label: "彈性策略互惠" },
                  { val: 74, label: "誠信原則優先" },
                  { val: 90, label: "高度公平透明" },
                ].map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => setHonestyHumility(opt.val)}
                    className={`rounded-[3px] border px-2.5 py-2 text-xs font-semibold transition cursor-pointer ${
                      Math.abs(honestyHumility - opt.val) <= 10
                        ? "border-[var(--accent-brand)] bg-[var(--accent-brand)] text-white"
                        : "border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-main)] hover:border-[var(--accent-brand)]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-1">
              <div className="text-sm font-semibold text-[var(--text-main)]">
                3. 點選你這兩週的身心狀態（1 最低 ～ 5 最高）
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { label: "身心疲憊感", val: exhaustion, set: setExhaustion },
                  { label: "對事情提不起勁", val: cynicism, set: setCynicism },
                  { label: "能自己作主的程度", val: autonomyScore, set: setAutonomyScore },
                ].map((ctrl) => (
                  <div
                    key={ctrl.label}
                    className="rounded-[3px] border border-[var(--border-subtle)] bg-black/[0.02] p-3 space-y-2"
                  >
                    <div className="flex justify-between text-xs text-[var(--text-main)]">
                      <span>{ctrl.label}</span>
                      <span className="font-mono font-bold text-[var(--accent-brand)]">
                        {ctrl.val} / 5
                      </span>
                    </div>
                    <div className="grid grid-cols-5 gap-1">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => ctrl.set(n)}
                          className={`rounded-md py-1 text-xs font-mono font-semibold border transition cursor-pointer ${
                            ctrl.val === n
                              ? "border-[var(--accent-brand)] bg-[var(--accent-brand)] text-white"
                              : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent-brand)]"
                          }`}
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Warm Human Coaching Outputs */}
          <div className="space-y-3.5">
            <div className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-4 space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[var(--text-main)]">
                  你的生活與內心渴望有多對齊？
                </span>
                <span className="font-mono font-bold text-sm text-[var(--accent-brand)]">
                  對齊度 {psychV4.valueAlignmentPct}%
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                {psychV4.valueDiagnosis}
              </p>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed pt-1 border-t border-[var(--border-subtle)]">
                {psychV4.honestyHumilityNote}
              </p>
            </div>

            <div className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-4 space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[var(--text-main)]">
                  這是「太累了」還是「運勢低潮」？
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
              className="rounded-[3px] border p-4 space-y-2"
              style={{
                borderColor: "rgba(60, 110, 103, 0.38)",
                backgroundColor: "rgba(60, 110, 103, 0.07)",
              }}
            >
              <div className="text-sm font-bold text-[var(--accent-brand)]">
                {psychV4.leverageNode.title}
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
                  {psychV4.schemaToAct.actMicroAction}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Warm Regional Safety Guardrail */}
        <div
          className="rounded-[3px] border p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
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
                className="inline-flex items-center gap-1 rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--text-main)]"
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
  const [theoryDepth, setTheoryDepth] = useState<"plain" | "architecture">("plain");

  const fourAxioms = [
    {
      code: "公理 01",
      title: "先驗有限性公理（Informative Prior）",
      desc: "出生時空命盤提供高資訊量的初始傾向分佈，資訊熵恆大於零，永不構成宿命定論。",
    },
    {
      code: "公理 02",
      title: "個體非遍歷性公理（N=1 Longitudinal）",
      desc: "群體統計規律不能直接套用於單一個人，唯有透過長期個體觀測才能收斂出專屬節律。",
    },
    {
      code: "公理 03",
      title: "可證偽校準公理（Pre-Registered Audit）",
      desc: "預測須於事前封存雜湊指紋，事後以 Brier Score 與 CRPS 檢驗，拒絕事後諸葛。",
    },
    {
      code: "公理 04",
      title: "反巴納姆與主權公理（Agency Sovereignty）",
      desc: "跨盤維持顯著個人鑑別力，所有紀錄保留於本機瀏覽器，最終選擇權永遠歸於本人。",
    },
  ];

  const eightModules = [
    { code: "M1", name: "多系統符號編碼與 DS 衝突檢定", formula: "μ₀ = Σ wₘ x₀⁽ᵐ⁾ · 衝突質量 K > 0.35 標記張力區", desc: "將十脈命盤投影至六維行為空間，保留系統分歧不和稀泥。" },
    { code: "M2", name: "52 題混合心理計量（21 節點 IRT-EAP × MBTI 四題型）", formula: "Iⱼ(θ) = aⱼ² Pⱼ(θ)(1 - Pⱼ(θ))", desc: "15 題五大人格＋24 題 MBTI 榮格四題型＋13 題決策抗壓，雙向貝氏收斂後驗誤差。" },
    { code: "M3", name: "連續時間貝氏狀態濾波（OU + Kalman）", formula: "zₜ = ẑₜ|ₜ₋₁ + Kₜ(yₜ - ẑₜ|ₜ₋₁)", desc: "處理非等距打卡與情緒回復慣性，兼顧先天底色與近況實測。" },
    { code: "M4", name: "玄學本體動力學（五行 ODE + Kuramoto）", formula: "Rₜ = | (1/N) Σ exp(iθⱼ(t)) |", desc: "追蹤五行生剋流轉、喜用神偏移與節氣相位共振窗口。" },
    { code: "M5", name: "線上專家集成權重（Online Hedge）", formula: "wₜ₊₁,ₘ ∝ wₜ,ₘ exp(-η ℓₜ,ₘ) · Regret ≤ √(2T ln M)", desc: "依個人歷史回測損失，自動收斂對你最準的跨體系權重配方。" },
    { code: "M6", name: "保形誤差帶（ACI）與變點偵測（Page-Hinkley）", formula: "αₜ₊₁ = αₜ + γ(α - 𝟙[yₜ ∉ Ĉₜ])", desc: "動態維護 90% 安全區間，偵測生活結構轉折時加速遺忘舊慣性。" },
    { code: "M7", name: "個體因果初篩與反事實沙盤（UCB1）", formula: "aₜ = argmax (μ̂ + c √(ln N / (n + 1)))", desc: "識別跨日關鍵習慣並以 Pareto 前緣比較不同行動路線代價。" },
    { code: "M8", name: "事前凍結帳本、Brier 評分與白話轉譯", formula: "BS = (1/N) Σ (pᵢ - yᵢ)²", desc: "月初封存預測指紋、月底回填校準，並以三階段成熟度誠實揭露。" },
  ];

  const unifiedCouplings = [
    {
      title: "五層嵌套時間尺度共振",
      engines: "八字大運流年 · 紫微大限流月 · 河洛流月 · 西洋行運 · 奇門時辰",
      value: "區分十年慢波趨勢與兩小時短波震盪，避免因單日波動誤判大局。",
    },
    {
      title: "不確定性二分：時辰誤差 × 流派競爭",
      engines: "生時邊界校準 · 八字五派推理 · 流派衝突圖",
      value: "拆出時辰不確定性（支援貝氏定時辰）與流派分歧（線上權重競爭）。",
    },
    {
      title: "K 線量化波動率與最大回撤理論",
      engines: "Fortune K-Line (MA5 / MA10 / Max Drawdown)",
      value: "從單點分數升級為「期望報酬 × 波動回撤」二維進退倉位決策。",
    },
    {
      title: "時空耦合場論 S(t, r)",
      engines: "ACG 地理占星線 · 九運玄空 · 陽宅三要",
      value: "時間不可改，空間方位可調；在低谷期以環境與方位做低成本阻尼補償。",
    },
    {
      title: "雙人耦合動力學（Dyadic OU）",
      engines: "三鏡頭合盤 · 人類圖通道橋接 · 吠陀 Ashtakoota",
      value: "將單人狀態方程擴展為含合盤耦合矩陣的雙人磁場互動模型。",
    },
    {
      title: "慢變數活盤（體）× 快變數占卜（用）× 97 座原典（證）",
      engines: "兩路抉擇塔羅 · 六爻應期 · 梅花體用 · 統一原典檢索庫",
      value: "以單次占卜作為世界線模擬的事件條件輸入，並連結原典出處可追溯。",
    },
  ];

  const architectureLayers = [
    {
      code: "第 1 層",
      name: "精準天文與經典命盤底座",
      plain: "先把所有節氣、真太陽時、八字干支與紫微星曜算準，每條結論都有明確依據，不憑空編造。",
      tags: ["算析分離", "依據可查"],
    },
    {
      code: "第 2 層",
      name: "生時誤差檢核 × 能量流通網",
      plain: "自動測試生時差半小時會不會影響結果，並把五行與紫微看成會互相生剋帶動的立體網路。",
      tags: ["生時校準", "雙向流通"],
    },
    {
      code: "第 3 層",
      name: "15 秒每日打卡 × 氣色與倦怠快篩",
      plain: "每天只挑最能認識你的一小題，搭配 IPIP 五大與榮格八維情境問答，把「最近太累」跟「長期性格」分開。",
      tags: ["每日 15 秒", "心理測驗"],
    },
    {
      code: "第 4 層",
      name: "衝刺或守成指南 × 決定前風險模擬",
      plain: "算出當下適合多嘗試還是專注收割，並在做重大決定前先模擬「環境影響」與「個人努力空間」。",
      tags: ["行動配比", "決定模擬"],
    },
    {
      code: "第 5 層",
      name: "安全誤差範圍 × 近況轉折提醒",
      plain: "誠實畫出 90% 的安全預測範圍，波動變大時自動放寬提醒，並在近況出現轉折時第一時間告訴你。",
      tags: ["誤差範圍", "轉折偵測"],
    },
    {
      code: "第 6 層",
      name: "個人化小行動推薦 × 月度實測對帳",
      plain: "月初封存預測、月底自己打分檢驗準度；並從你的每次「有效／無感」回饋裡學會哪招最幫得了你。",
      tags: ["月度驗證", "越用越懂你"],
    },
    {
      code: "第 7 層",
      name: "前後因果牽動 × 三項兼顧平衡點",
      plain: "從長期紀錄找出「昨天影響今天」的關鍵習慣，並在事業、情緒與關係三者之間挑出最穩健的平衡方案。",
      tags: ["因果牽動", "多目標平衡"],
    },
  ];

  const pillars: Array<{
    badge: string;
    group: "classical" | "psych" | "decision";
    humanTitle: string;
    metaphor: string;
    problem: string;
    howItWorks: string;
  }> = [
    {
      badge: "原理 01・生時誤差檢核",
      group: "classical",
      humanTitle: "像導航定位圓圈一樣，誠實告訴你「生時誤差範圍」",
      metaphor:
        "好比地圖軟體會畫出定位誤差圈：圓圈越小越精準，如果剛好跨在兩個路口之間，系統會先提醒你確認方向。",
      problem:
        "多數人只記得大概的出生時間，傳統軟體卻假裝每一秒都 100% 精準，導致只要差十分鐘就全盤推錯。",
      howItWorks:
        "在你的真太陽時前後自動多點測試，直接算出哪些核心特質不受時間誤差影響，哪些需要特別留意。",
    },
    {
      badge: "原理 02・立體能量流通網",
      group: "classical",
      humanTitle: "把八字與紫微變成「活的立體交通網」",
      metaphor:
        "傳統算命像在點名「這條路有幾台車」；活盤則模擬「早高峰車流怎麼互相堵住或疏通，哪個路口才是真正的瓶頸」。",
      problem:
        "呆板數五行個數或單看一顆星，很難看出連鎖影響，也容易錯過「哪裡其實能救得回來」的關鍵。",
      howItWorks:
        "模擬五行生剋流動後的真實餘氣，並追蹤紫微 12 宮位之間的資源匯聚與壓力傳導路徑。",
    },
    {
      badge: "原理 03・保留分歧的衝突天氣",
      group: "classical",
      humanTitle: "不同命理系統意見打架時，絕不幫你和稀泥",
      metaphor:
        "如果一位財務顧問說「市場機會大好」，另一位法務說「合約風險極高」，把兩者平均成「普通」只會害你踩雷。",
      problem:
        "把不同系統的分數直接平均，會把關鍵提醒抵銷掉，讓你看不見「高回報背後的隱形代價」。",
      howItWorks:
        "分別保留順風推力、壓力提醒與彈性空間的比例，誠實標註現在是否處於「機會與壓力並存」的雙軌期。",
    },
    {
      badge: "原理 04・價值對齊與關鍵習慣",
      group: "psych",
      humanTitle: "為什麼事業順遂、命盤很好，心裡卻還是很空？",
      metaphor:
        "你開著一台性能很好的跑車（先天性格），卻開往你根本不想去的目的地（內心價值落差），開越快只會越累。",
      problem:
        "單看性格或命格無法解釋內耗根源，也常給出一長串做不到的改善建議。",
      howItWorks:
        "把你的先天特質對照現代心理學價值偏好，從六大特質裡找出 1 個最能帶動整體的正向關鍵習慣。",
    },
    {
      badge: "原理 05・太累 vs. 低潮鑑別",
      group: "psych",
      humanTitle: "幫你分清「太累了」與「運氣不好」，再給 10 分鐘下一步",
      metaphor:
        "手機沒電變慢時，最直接有效的解法是接上充電線休息恢復，不需要懷疑硬體壞掉或陷入自我否定。",
      problem:
        "人在高壓低潮時最容易被宿命論恐嚇，或者看完長篇分析卻不知道今天該做什麼。",
      howItWorks:
        "透過 30 秒身心打分區分「過勞耗竭」與「方向卡關」，提供今天就能做的小行動，並內建安心陪伴專線。",
    },
    {
      badge: "原理 06・文化環境與生命階段",
      group: "psych",
      humanTitle: "你的天賦可能只是種在錯的環境與人生章節",
      metaphor:
        "蘭花種在沙漠裡會枯萎，移到溫室卻能盛開；人生不同年紀也有不同課題，不能拿 20 歲的攻略硬套 35 歲。",
      problem:
        "忽略環境氛圍與生命階段的分析，容易讓人陷入盲目比較，把「環境不對盤」誤判成「自己不夠好」。",
      howItWorks:
        "把你的性格偏好對照 12 座代表性城市的職場氛圍、人生旅程階段與古典節氣節律，幫你找到更適合發揮的土壤。",
    },
    {
      badge: "原理 07・每日 15 秒微校準與回彈追蹤",
      group: "decision",
      humanTitle: "每天只花 15 秒，系統自動挑出「最能了解你」的那一題",
      metaphor:
        "像經驗老到的中醫把脈：每次復診專挑上次還沒確認清楚的脈象提問，幾天就能摸清你的真實節律。",
      problem:
        "傳統問卷一次填 60 題讓人放棄，隨機抽題又浪費時間，且分不清「昨天突然心情差」與「長期特質」。",
      howItWorks:
        "每天精選 1 題最能縮小誤差的問題，搭配 28 天節氣能量牆與情緒回彈速度追蹤，自動過濾短期雜訊。",
    },
    {
      badge: "原理 08・決定模擬與月度實測對帳",
      group: "decision",
      humanTitle: "敢讓你月底自己打分數，把順逆運變成行動策略",
      metaphor:
        "氣象局會在颱風登陸前先封存預測路徑，登陸後再核對誤差；真正負責任的導航，敢讓你用真實結果來檢驗。",
      problem:
        "多數命理工具缺乏事前封存與事後檢驗機制，容易流於事後諸葛，也說不清這件事靠努力能改變多少。",
      howItWorks:
        "每月初封存 3 條具體趨勢觀察、月底回填結果算準確度；同時評估現在該衝刺還是守成，模擬決定前後的風險邊界。",
    },
    {
      badge: "原理 09・安全誤差範圍與個人化推薦",
      group: "decision",
      humanTitle: "不只給單一分數，還畫出安全範圍並記住哪招最適合你",
      metaphor:
        "像航電儀表：不只報出預計抵達時間，還誠實畫出安全誤差區間；偵測到氣流換檔就提醒，並記住哪套操作最有效。",
      problem:
        "只報單點分數容易讓人過度焦慮或盲信，而且對所有人都開同一套通用建議往往沒用。",
      howItWorks:
        "根據過往誤差動態畫出 90% 安全範圍、偵測近期狀態是否轉折，並從你點的「有效／無感」持續優化推薦順序。",
    },
    {
      badge: "原理 10・因果牽動與三項兼顧平衡點",
      group: "decision",
      humanTitle: "找出「昨天影響今天」的關鍵，在事業、情緒與關係間取得平衡",
      metaphor:
        "像貼身策略室：追出「昨晚沒睡好 → 今天容易衝動」的時間順序，並幫你挑出三件事都不吃虧的穩健走法。",
      problem:
        "單一綜合分數會掩蓋情緒與關係的隱形代價，而一般建議往往忽略每個人的體質條件不同。",
      howItWorks:
        "從你的連續紀錄找出跨日牽動箭頭、對照重大轉折前後的真實變化，並在三大目標間挑出最抗波動的平衡點。",
    },
    {
      badge: "心理測評與性格光譜印證",
      group: "psych",
      humanTitle: "免拖拉手動滑桿，用三套心理測驗自動校準活盤六維權重",
      metaphor:
        "像經驗豐富的心理測評師，用幾道貼近日常的情境選擇題，就能精準抓出你的行為慣性與壓力盲區。",
      problem:
        "手動拖拉分數滑桿容易受主觀印象偏差影響，且單純靜態命盤無法即時反映你歷經歲月後的真實進化。",
      howItWorks:
        "整合 52 題結構化心理選擇題（15 題五大人格＋24 題 MBTI 榮格八維四題型＋13 題決策抗壓），全程於本機進行 21 節點 IRT-EAP 與混合 MBTI 運算並直接校準活盤六維後驗。",
    },
  ];

  const visiblePillars =
    category === "all" ? pillars : pillars.filter((p) => p.group === category);

  const filterButtons: Array<{ id: "all" | "classical" | "psych" | "decision"; label: string }> = [
    { id: "all", label: "全部 11 項原理" },
    { id: "classical", label: "傳統命盤升級（01–03）" },
    { id: "psych", label: "心理測評與狀態（04–06, 11）" },
    { id: "decision", label: "日常校準與決策（07–10）" },
  ];

  return (
    <div className="space-y-6">
      {/* Intro Hero with Strict 3-Tier Ordering */}
      <section className="antique-frame rounded-[3px] p-6 sm:p-7 space-y-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent-brand)]">
            <Compass className="h-4 w-4" />
            <span>活盤實驗室・設計理念與科學白話說明</span>
          </div>
          <h2 className="font-serif text-2xl font-bold text-[var(--text-main)]">
            既有千年古典的深度，也有現代科學的克制與誠實
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-muted)] max-w-3xl">
            我們相信好的命理工具能讓人「越來越清醒、越有選擇權」，同時大方接受真實生活與誤差範圍的檢驗。以下用最直白的生活比喻，帶你認識活盤背後如何從先天命盤一路進化成日常導航。
          </p>
        </div>

        {/* Depth Switcher: Plain Guide vs. Complete NS-CM v2.0 Model Architecture */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "plain" as const, label: "白話生活導讀（7 層與 11 原理）" },
            { id: "architecture" as const, label: "完整理論與模型演算法架構 v2.0（4 公理 · M1–M8 · 6 大引擎耦合）" },
          ].map((mode) => {
            const active = theoryDepth === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setTheoryDepth(mode.id)}
                className="rounded-[3px] border px-3.5 py-2 text-xs font-semibold transition cursor-pointer"
                style={{
                  borderColor: active ? "var(--accent-gold)" : "var(--border-strong)",
                  backgroundColor: active ? "var(--accent-brand-bg)" : "var(--bg-card-elevated)",
                  color: active ? "var(--accent-brand)" : "var(--text-main)",
                }}
              >
                {mode.label}
              </button>
            );
          })}
        </div>

        {/* Row 1: Interactive filter controls */}
        {theoryDepth === "plain" && (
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
        )}

        {/* Row 2: Static semantic pills */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="tier-tag-static pill-brand font-medium">七層運作架構</span>
          <span className="tier-tag-static pill-gold font-medium">對應全站 21 項互動工具</span>
          <span className="tier-tag-static">純本機運算・零雲端追蹤</span>
        </div>

        {/* Row 3: Internal colophon */}
        <div className="flex flex-wrap items-center gap-3 text-[11.5px] text-[var(--text-muted)]">
          <span className="tier-meta-item">獨立運算引擎・絕不影響經典排盤</span>
        </div>
      </section>

      {theoryDepth === "architecture" && (
        <div className="space-y-5">
          {/* 1. Four Axioms */}
          <section className="rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-[var(--accent-brand)]">
                一、公理化理論基礎（NS-CM Four Axioms）
              </span>
              <h3 className="font-serif text-lg font-bold text-[var(--text-main)]">
                從靜態宿命論轉向動態可證偽活盤的四條邊界公理
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {fourAxioms.map((ax) => (
                <div key={ax.code} className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-4 space-y-1.5">
                  <span className="text-[11.5px] font-mono font-bold tone-gold">{ax.code}</span>
                  <div className="font-serif text-sm font-bold text-[var(--text-main)]">{ax.title}</div>
                  <p className="text-xs leading-relaxed text-[var(--text-muted)]">{ax.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 2. Eight Core Algorithm Modules M1-M8 */}
          <section className="rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-[var(--accent-brand)]">
                二、八大核心演算法模組（M1–M8）與冷啟動成熟度閘門
              </span>
              <h3 className="font-serif text-lg font-bold text-[var(--text-main)]">
                複合狀態空間 S(t, r) = (zₜ, Pₜ, qₜ, wₜ, ψₜ, r) 的數學閉環
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {eightModules.map((mod) => (
                <div key={mod.code} className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold tone-brand">{mod.code}</span>
                    <span className="text-[11.5px] font-mono text-[var(--text-muted)] truncate">{mod.formula}</span>
                  </div>
                  <div className="font-serif text-sm font-bold text-[var(--text-main)]">{mod.name}</div>
                  <p className="text-xs leading-relaxed text-[var(--text-muted)]">{mod.desc}</p>
                </div>
              ))}
            </div>
            <div className="rounded-[3px] reading-well p-3.5 text-xs text-[var(--text-muted)] leading-relaxed">
              <strong className="text-[var(--text-main)]">三階段誠實成熟度治理：</strong>
              階段一（0–2 天實測）明確標示為先天先驗預覽；階段二（3–6 天或心理作答 ≥ 10 題）啟用 52 題 IRT-EAP 精準度增益與貝氏偏移；階段三（7 天以上實測）全線解鎖 OU 慣性、Cosinor、Online Hedge 個人權重與月度 Brier 回測帳本。
            </div>
          </section>

          {/* 3. Six Grand Unified Existing-Engine Couplings */}
          <section className="rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
            <div className="space-y-1">
              <span className="text-xs font-semibold text-[var(--accent-brand)]">
                三、全站既有引擎反向耦合大一統藍圖（Grand Unified v2.0）
              </span>
              <h3 className="font-serif text-lg font-bold text-[var(--text-main)]">
                整合全站多尺度排盤、K 線波動率、空間方位、雙人合盤與 97 座典籍庫
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {unifiedCouplings.map((cp) => (
                <div key={cp.title} className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-4 space-y-1.5">
                  <div className="font-serif text-sm font-bold text-[var(--text-main)]">{cp.title}</div>
                  <div className="text-[11.5px] font-mono tone-gold leading-snug">{cp.engines}</div>
                  <p className="text-xs leading-relaxed text-[var(--text-muted)]">{cp.value}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {theoryDepth === "plain" && (
      <>
      {/* Plain-Language 7-Layer Closed-Loop Architecture Blueprint */}
      <section className="rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
        <div className="space-y-1">
          <span className="text-xs font-semibold text-[var(--accent-brand)]">
            活盤運作流程
          </span>
          <h3 className="font-serif text-lg font-bold text-[var(--text-main)]">
            以命理為主體、科學為觀測器：從五行十神出發，靠日常體感與氣色持續校準用神
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {architectureLayers.map((layer) => (
            <div
              key={layer.code}
              className="rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-[var(--accent-brand)]">
                  {layer.code}
                </span>
                <div className="flex flex-wrap gap-1 justify-end">
                  {layer.tags.map((t) => (
                    <span key={t} className="tier-tag-static text-[11.5px]">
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

      {/* Theoretical Pillars with Plain Metaphor / Pain Point / How It Works */}
      <section className="space-y-4">
        {visiblePillars.map((p) => (
          <div
            key={p.badge}
            className="rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-3"
          >
            <div className="space-y-1">
              <span className="inline-block text-[11.5px] font-semibold text-[var(--accent-brand)]">
                {p.badge}
              </span>
              <h3 className="font-serif text-lg font-bold text-[var(--text-main)]">
                {p.humanTitle}
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs leading-relaxed">
              <div className="rounded-[3px] bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-1">
                <div className="font-bold text-[var(--accent-brand)]">生活比喻</div>
                <p className="text-[var(--text-main)]">{p.metaphor}</p>
              </div>
              <div className="rounded-[3px] bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-1">
                <div className="font-bold text-[var(--accent-gold)]">解決什麼痛點</div>
                <p className="text-[var(--text-muted)]">{p.problem}</p>
              </div>
              <div className="rounded-[3px] bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] p-3.5 space-y-1">
                <div className="font-bold text-[var(--text-main)]">系統如何幫你推演</div>
                <p className="text-[var(--text-muted)]">{p.howItWorks}</p>
              </div>
            </div>
          </div>
        ))}
      </section>

      </>
      )}

      {/* Clean Privacy & Transparency Note + CTA */}
      <section className="rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
        <div className="space-y-1.5">
          <h3 className="font-serif text-base font-bold text-[var(--text-main)]">
            本機隱私與確定性運算說明
          </h3>
          <p className="text-xs leading-relaxed text-[var(--text-muted)]">
            為了讓日常使用更安心直覺，所有命理排盤、節律校準與身心趨勢紀錄皆於您的個人裝置端即時完成，不上傳至外部伺服器，亦無黑箱推論，您可以隨時匯出備份或一鍵清除。
          </p>
        </div>

        <div className="pt-1">
          <button
            type="button"
            onClick={onEnterLab}
            className="inline-flex items-center gap-2 rounded-[3px] px-5 py-2.5 text-sm font-semibold text-[var(--btn-primary-text)] cursor-pointer"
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
