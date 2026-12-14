"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Compass,
  Cpu,
  FlaskConical,
  GitBranch,
  HeartHandshake,
  Layers,
  PhoneCall,
  Scale,
  ShieldCheck,
  Sparkles,
  Timer,
} from "lucide-react";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import type { AxisVector } from "@/lib/engines/computationalMetaphysicsEngine";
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
        className="rounded-2xl border px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
        style={{
          background:
            "linear-gradient(135deg, rgba(60, 110, 103, 0.10), rgba(182, 146, 86, 0.08))",
          borderColor: "rgba(60, 110, 103, 0.35)",
        }}
      >
        <div className="flex items-start gap-3">
          <span
            className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border"
            style={{
              backgroundColor: "rgba(60, 110, 103, 0.14)",
              borderColor: "rgba(60, 110, 103, 0.35)",
              color: "var(--accent-brand)",
            }}
          >
            <FlaskConical className="h-4 w-4" />
          </span>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wider uppercase"
                style={{
                  backgroundColor: "var(--accent-brand)",
                  color: "#f7f4ec",
                }}
              >
                實驗階段 · EXPERIMENTAL LAB
              </span>
              <span className="text-xs font-mono text-[var(--text-sub)]">
                {LAB_ENGINE_VERSION}
              </span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-sub)]">
              本區為《天機玄樞》獨立前瞻研發實驗室，專注驗證「神經符號計算命理 × 現代實證心理學」演算法。所有實驗模組與本地校準資料均完全隔離，不影響現有八字、紫微、占星與十脈主頁面的經典排盤結果。
            </p>
          </div>
        </div>
      </div>

      {/* 3-Tab Studio Switcher */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {[
          {
            id: "landing" as const,
            title: "白話總覽・活盤是什麼？",
            sub: "3 分鐘看懂為什麼需要動態活盤",
            icon: Sparkles,
          },
          {
            id: "lab" as const,
            title: "互動實驗室・演算法沙盤",
            sub: "NS-CM v5.0 × 心理校準 × 貝氏決策",
            icon: Cpu,
          },
          {
            id: "theory" as const,
            title: "理論與架構白皮書",
            sub: "五層模型、數學推導與開源標竿",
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
                backgroundColor: isActive ? "var(--accent-brand)" : "var(--bg-paper-elevated)",
                borderColor: isActive ? "var(--accent-brand)" : "var(--border-ink)",
                color: isActive ? "#f8f5ee" : "var(--text-ink)",
                boxShadow: isActive ? "0 10px 24px -14px rgba(60, 110, 103, 0.55)" : "none",
              }}
            >
              <div className="flex items-center gap-2 font-semibold text-sm">
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.title}</span>
              </div>
              <p
                className="mt-1 text-xs"
                style={{
                  color: isActive ? "rgba(248, 245, 238, 0.85)" : "var(--text-sub)",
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
}: {
  analysis: UnifiedAnalysisResponse;
  onEnterLab: () => void;
  onEnterTheory: () => void;
}) {
  const birthSens = useMemo(() => computeBirthTimeSensitivity(analysis, 30), [analysis]);
  const dsFusion = useMemo(() => computeDempsterShaferFusion(analysis), [analysis]);
  const zwGraph = useMemo(() => computeZiWeiSihuaGraph(analysis), [analysis]);

  return (
    <div className="space-y-6">
      {/* Hero Value Proposition */}
      <section
        className="rounded-3xl border p-6 sm:p-8 space-y-5"
        style={{
          background:
            "linear-gradient(155deg, rgba(246, 241, 231, 0.96), rgba(232, 224, 209, 0.72))",
          borderColor: "var(--border-ink)",
        }}
      >
        <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium text-[var(--accent-brand)] border-[var(--accent-brand)]/35 bg-[var(--accent-brand)]/8">
          <Sparkles className="h-3.5 w-3.5" />
          <span>給不想被宿命標籤框住、卻想看懂人生節奏的你</span>
        </div>

        <h2 className="font-serif text-2xl sm:text-3xl font-bold leading-snug text-[var(--text-ink)]">
          傳統算命給你一張「出廠靜態快照」，
          <span style={{ color: "var(--accent-brand)" }}>
            活盤實驗室給你一套隨你成長校準的「人生導航儀」
          </span>
        </h2>

        <p className="text-sm sm:text-base leading-relaxed text-[var(--text-sub)] max-w-3xl">
          人會歷經職場磨練、關係轉折與自我覺察，十年前的命盤批語早就跟不上現在的你。《天機玄樞》活盤實驗室將千年東西方十脈術數化為「先天初始值」，再結合現代心理學量表、生活節律與真實人生事件，讓系統越用越懂你——幫你在關鍵轉折點看清盲區、分清「運勢低潮」與「環境倦怠」，做出更不後悔的決定。
        </p>

        {/* Live Personalized 3-Metric Preview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 pt-1">
          <div className="rounded-2xl border border-[var(--border-ink)] bg-white/75 p-4 space-y-1.5">
            <div className="flex items-center justify-between text-xs text-[var(--text-sub)]">
              <span>你的生時結構穩健度（±30分）</span>
              <Timer className="h-3.5 w-3.5 text-[var(--accent-brand)]" />
            </div>
            <div className="text-2xl font-bold font-serif text-[var(--text-ink)]">
              {birthSens.overallInvariance}%
              <span className="ml-2 text-xs font-sans font-semibold px-2 py-0.5 rounded-full bg-[var(--accent-brand)]/12 text-[var(--accent-brand)]">
                {birthSens.grade}
              </span>
            </div>
            <p className="text-xs text-[var(--text-sub)] leading-relaxed">
              自動幫你檢查出生時間誤差是否會造成換時辰或換上升星座。
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border-ink)] bg-white/75 p-4 space-y-1.5">
            <div className="flex items-center justify-between text-xs text-[var(--text-sub)]">
              <span>跨十脈訊號衝突係數 K</span>
              <Scale className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
            </div>
            <div className="text-2xl font-bold font-serif text-[var(--text-ink)]">
              {dsFusion.conflictMassK}
              <span className="ml-2 text-xs font-sans font-semibold px-2 py-0.5 rounded-full bg-[var(--accent-gold)]/15 text-[var(--text-ink)]">
                {dsFusion.regime === "high_resonance"
                  ? "高度共振"
                  : dsFusion.regime === "high_tension_divergence"
                    ? "張力分歧"
                    : "溫和混合"}
              </span>
            </div>
            <p className="text-xs text-[var(--text-sub)] leading-relaxed">
              各派意見打架絕不硬湊平均，直接告訴你機會與代價在哪裡。
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border-ink)] bg-white/75 p-4 space-y-1.5">
            <div className="flex items-center justify-between text-xs text-[var(--text-sub)]">
              <span>紫微飛星四化能量樞紐</span>
              <GitBranch className="h-3.5 w-3.5 text-[var(--accent-brand)]" />
            </div>
            <div className="text-lg font-bold font-serif text-[var(--text-ink)]">
              資源：{zwGraph.topResourcePalace.palaceName} ／ 張力：
              {zwGraph.topPressurePalace.palaceName}
            </div>
            <p className="text-xs text-[var(--text-sub)] leading-relaxed">
              透過十二宮有向圖追蹤多步連鎖飛化，鎖定最關鍵的槓桿宮位。
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={onEnterLab}
            className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-[#f8f5ee] shadow-sm transition hover:opacity-95 cursor-pointer"
            style={{ backgroundColor: "var(--accent-brand)" }}
          >
            <span>立即進入互動實驗室實測</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onEnterTheory}
            className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition hover:bg-black/5 cursor-pointer"
            style={{
              borderColor: "var(--border-ink)",
              color: "var(--text-ink)",
            }}
          >
            <BookOpen className="h-4 w-4" />
            <span>深入閱讀 NS-CM v5.0 理論與數學</span>
          </button>
        </div>
      </section>

      {/* 4 Plain-Language Pain Points -> Solutions */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          {
            badge: "痛點 01・拒絕對號入座",
            title: "打破巴納姆效應，用真實自我持續校準",
            desc: "市面上多數算命只會給你「你外冷內熱、今年要留意小人」這類人人適用的模稜話術。活盤實驗室用 12 題自適應心理測驗（IRT/CAT）與你過往的真實人生里程碑，持續把先天盤修正成「真正貼近現在的你」。",
          },
          {
            badge: "痛點 02・看懂真正卡關原因",
            title: "分清「職場結構性倦怠」與「流年運勢低潮」",
            desc: "覺得最近怎麼做都不順？我們導入組織心理學的 SDT 自主感與 JD-R 倦怠模型，先幫你檢查是不是環境過載與恢復不足，避免把高壓職場的結構消耗錯誤歸咎於命盤凶象。",
          },
          {
            badge: "痛點 03・生時不準也能安心",
            title: "出生時間只記得大概？自動掃描穩健度",
            desc: "很多長輩只記得「大概傍晚五六點」。系統會在你的出生時間前後 ±15 到 ±120 分鐘自動微擾掃描，清楚標示哪些結論 100% 穩健不變、哪些落在換時辰邊界需要透過過往大事校盤。",
          },
          {
            badge: "痛點 04・隱私優先且有證據鏈",
            title: "每句結論都有推導來源，資料全程留在你的裝置",
            desc: "所有四層用神裁決、紫微飛星路徑與十脈衝突係數皆由確定性演算法即時推演並附上證據鏈，拒絕 AI 憑空腦補；你的心理測驗與人生紀錄僅存於瀏覽器本地端，絕不上傳雲端。",
          },
        ].map((card) => (
          <div
            key={card.badge}
            className="rounded-2xl border border-[var(--border-ink)] bg-[var(--bg-paper-elevated)] p-5 space-y-2"
          >
            <span className="inline-block text-[11px] font-semibold tracking-wider text-[var(--accent-brand)]">
              {card.badge}
            </span>
            <h3 className="font-serif text-lg font-bold text-[var(--text-ink)]">
              {card.title}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--text-sub)]">
              {card.desc}
            </p>
          </div>
        ))}
      </section>

      {/* Plain-Language 3-Step Journey */}
      <section className="rounded-2xl border border-[var(--border-ink)] bg-[var(--bg-paper-elevated)] p-5 sm:p-6 space-y-4">
        <h3 className="font-serif text-lg font-bold text-[var(--text-ink)]">
          三步驟體驗你的動態活盤（全程約 3 分鐘）
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              step: "STEP 1",
              title: "看懂先天推演與生時穩健度",
              body: "先在 NS-CM v5.0 沙盤檢視你的五行流通場、四層用神、紫微飛星壓力鏈與生時誤差容忍度。",
            },
            {
              step: "STEP 2",
              title: "用心理學快測校準現在的你",
              body: "填寫價值觀對齊度、倦怠檢核與 6–12 題自適應測驗，讓系統算出你的「最高槓桿微調習慣」。",
            },
            {
              step: "STEP 3",
              title: "在決策沙盤模擬再行動",
              body: "面對轉職、創業或合夥，直接跑反事實因果沙盤與 ACT 10 分鐘微行動，把洞見變成具體一步。",
            },
          ].map((s) => (
            <div
              key={s.step}
              className="rounded-xl border border-[var(--border-ink)]/70 p-4 space-y-1.5 bg-white/50"
            >
              <div className="text-xs font-mono font-bold text-[var(--accent-gold)]">
                {s.step}
              </div>
              <div className="font-semibold text-sm text-[var(--text-ink)]">
                {s.title}
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-sub)]">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function NeuroSymbolicLabInteractive({
  analysis,
  livingVector,
}: {
  analysis: UnifiedAnalysisResponse;
  livingVector: AxisVector;
}) {
  const [uncertaintyMinutes, setUncertaintyMinutes] = useState<number>(30);
  const [honestyHumility, setHonestyHumility] = useState<number>(72);
  const [primaryValue, setPrimaryValue] = useState<SchwartzValueId>("autonomy");
  const [exhaustion, setExhaustion] = useState<number>(3);
  const [cynicism, setCynicism] = useState<number>(2);
  const [autonomyScore, setAutonomyScore] = useState<number>(4);

  const baziAudit = useMemo(() => computeElementFlowAndYongShen(analysis), [analysis]);
  const zwGraph = useMemo(() => computeZiWeiSihuaGraph(analysis), [analysis]);
  const birthSens = useMemo(
    () => computeBirthTimeSensitivity(analysis, uncertaintyMinutes),
    [analysis, uncertaintyMinutes],
  );
  const dsFusion = useMemo(() => computeDempsterShaferFusion(analysis), [analysis]);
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

  const allProvenance = useMemo(
    () => [...baziAudit.provenance, ...zwGraph.provenance, ...dsFusion.provenance],
    [baziAudit.provenance, zwGraph.provenance, dsFusion.provenance],
  );

  return (
    <div className="space-y-6">
      {/* 1. Birth-Time Perturbation & Invariance Sweep */}
      <section className="rounded-2xl border border-[var(--border-ink)] bg-[var(--bg-paper-elevated)] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-brand)]">
              <Timer className="h-4 w-4" />
              <span>NS-CM L0・出生時間微擾穩健度掃描（Birth-Time Invariance）</span>
            </div>
            <h3 className="mt-1 font-serif text-lg font-bold text-[var(--text-ink)]">
              真太陽時 {birthSens.trueSolarTimeText}・整體穩健度 {birthSens.overallInvariance}%（
              {birthSens.grade}）
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[15, 30, 60, 120].map((min) => (
              <button
                key={min}
                type="button"
                onClick={() => setUncertaintyMinutes(min)}
                className="rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer"
                style={{
                  backgroundColor:
                    uncertaintyMinutes === min ? "var(--accent-brand)" : "transparent",
                  borderColor:
                    uncertaintyMinutes === min ? "var(--accent-brand)" : "var(--border-ink)",
                  color: uncertaintyMinutes === min ? "#f8f5ee" : "var(--text-sub)",
                }}
              >
                ±{min} 分鐘
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {birthSens.features.map((f) => (
            <div
              key={f.featureName}
              className="rounded-xl border border-[var(--border-ink)]/70 bg-white/55 p-3.5 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[var(--text-ink)]">
                  {f.featureName}
                </span>
                <span
                  className="text-xs font-mono font-bold px-2 py-0.5 rounded-full"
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
                          ? "#8a6620"
                          : "#a6362c",
                  }}
                >
                  ρ = {Math.round(f.invarianceScore * 100)}%・{f.status}
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-black/8 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${Math.round(f.invarianceScore * 100)}%`,
                    backgroundColor:
                      f.status === "完全穩健"
                        ? "var(--accent-brand)"
                        : f.status === "邊界敏感"
                          ? "var(--accent-gold)"
                          : "#b94137",
                  }}
                />
              </div>
              <p className="text-xs text-[var(--text-sub)] leading-relaxed">{f.detail}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-[var(--text-sub)] bg-black/[0.03] rounded-xl px-3.5 py-2.5">
          {birthSens.rectificationHint}
        </p>
      </section>

      {/* 2. BaZi Coupled Element Flow & 4-Layer YongShen + Pattern Diseases */}
      <section className="rounded-2xl border border-[var(--border-ink)] bg-[var(--bg-paper-elevated)] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-brand)]">
              <Layers className="h-4 w-4" />
              <span>NS-CM L2・八字動態五行流通場 × 四層用神裁決鏈</span>
            </div>
            <h3 className="mt-1 font-serif text-lg font-bold text-[var(--text-ink)]">
              流通樞紐五行：「{baziAudit.bottleneckElement}」（12 步阻尼收斂殘差{" "}
              {baziAudit.convergenceResidual}）
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {baziAudit.flowRows.map((row) => (
            <div
              key={row.element}
              className="rounded-xl border border-[var(--border-ink)]/75 bg-white/60 p-3 text-center space-y-1"
            >
              <div className="font-serif text-base font-bold text-[var(--text-ink)]">
                {row.element}
              </div>
              <div className="text-[11px] text-[var(--text-sub)]">
                原局 {row.rawPct}% → 流通 {row.postFlowPct}%
              </div>
              <div
                className="text-xs font-mono font-semibold"
                style={{
                  color:
                    row.deltaPct >= 0 ? "var(--accent-brand)" : "#a6362c",
                }}
              >
                {row.deltaPct >= 0 ? `+${row.deltaPct}%` : `${row.deltaPct}%`}
              </div>
              <span className="inline-block text-[10px] px-2 py-0.5 rounded-full bg-black/5 text-[var(--text-sub)]">
                {row.role}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            {
              title: baziAudit.fourLayerYongShen.tiaoHou.label,
              highlight: baziAudit.fourLayerYongShen.tiaoHou.elements.join("、"),
              body: baziAudit.fourLayerYongShen.tiaoHou.rationale,
            },
            {
              title: baziAudit.fourLayerYongShen.fuYi.label,
              highlight: baziAudit.fourLayerYongShen.fuYi.elements.join("、"),
              body: baziAudit.fourLayerYongShen.fuYi.rationale,
            },
            {
              title: baziAudit.fourLayerYongShen.geJu.label,
              highlight: baziAudit.fourLayerYongShen.geJu.patternName,
              body: baziAudit.fourLayerYongShen.geJu.rationale,
            },
            {
              title: baziAudit.fourLayerYongShen.tongGuan.label,
              highlight: baziAudit.fourLayerYongShen.tongGuan.element ?? "無須強制通關",
              body: baziAudit.fourLayerYongShen.tongGuan.rationale,
            },
          ].map((layer) => (
            <div
              key={layer.title}
              className="rounded-xl border border-[var(--border-ink)]/70 bg-white/55 p-3.5 space-y-1"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--text-sub)]">
                  {layer.title}
                </span>
                <span className="text-xs font-bold text-[var(--accent-brand)]">
                  {layer.highlight}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-sub)]">{layer.body}</p>
            </div>
          ))}
        </div>

        {baziAudit.fourLayerYongShen.diseases.length > 0 && (
          <div className="rounded-xl border border-[#b69256]/40 bg-[#b69256]/8 p-3.5 space-y-2">
            <div className="text-xs font-semibold text-[#8a6620]">
              分層 Datalog 格局之病檢核（Stratified Disease & Remedy）
            </div>
            <ul className="space-y-1.5 text-xs text-[var(--text-sub)]">
              {baziAudit.fourLayerYongShen.diseases.map((d) => (
                <li key={d.name}>
                  <strong className="text-[var(--text-ink)]">
                    {d.name}（{d.severity}）
                  </strong>
                  ：{d.remedy}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* 3. ZiWei Directed Sihua Multigraph & Dempster-Shafer Fusion */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-[var(--border-ink)] bg-[var(--bg-paper-elevated)] p-5 space-y-3.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-brand)]">
            <GitBranch className="h-4 w-4" />
            <span>NS-CM L2・紫微十二宮飛星四化有向圖（{zwGraph.edges.length} 條有向邊）</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl border border-[var(--accent-brand)]/30 bg-[var(--accent-brand)]/6 p-3">
              <div className="text-[11px] text-[var(--text-sub)]">資源匯聚樞紐宮位</div>
              <div className="font-serif text-base font-bold text-[var(--accent-brand)]">
                {zwGraph.topResourcePalace.palaceName}（{zwGraph.topResourcePalace.stem}）
              </div>
              <div className="text-[11px] font-mono text-[var(--text-sub)]">
                註解區間 [{zwGraph.topResourcePalace.resourceInterval[0]},{" "}
                {zwGraph.topResourcePalace.resourceInterval[1]}]
              </div>
            </div>
            <div className="rounded-xl border border-[#b94137]/30 bg-[#b94137]/6 p-3">
              <div className="text-[11px] text-[var(--text-sub)]">張力匯聚樞紐宮位</div>
              <div className="font-serif text-base font-bold text-[#a6362c]">
                {zwGraph.topPressurePalace.palaceName}（{zwGraph.topPressurePalace.stem}）
              </div>
              <div className="text-[11px] font-mono text-[var(--text-sub)]">
                註解區間 [{zwGraph.topPressurePalace.pressureInterval[0]},{" "}
                {zwGraph.topPressurePalace.pressureInterval[1]}]
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-semibold text-[var(--text-ink)]">
              多跳飛星連鎖路徑（2-Hop Propagation）
            </div>
            {zwGraph.multiHopChains.length > 0 ? (
              <ul className="space-y-1.5 text-xs text-[var(--text-sub)]">
                {zwGraph.multiHopChains.slice(0, 4).map((chain, idx) => (
                  <li
                    key={idx}
                    className="rounded-lg bg-white/60 border border-[var(--border-ink)]/50 px-3 py-1.5 font-mono text-[11px] leading-relaxed"
                  >
                    {chain}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-[var(--text-sub)]">
                本盤主要宮位未形成劇烈雙忌串聯，能量以單跳傳導為主。
              </p>
            )}
          </div>
        </div>

        {/* Dempster-Shafer Cross-System Fusion */}
        <div className="rounded-2xl border border-[var(--border-ink)] bg-[var(--bg-paper-elevated)] p-5 space-y-3.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-gold)]">
            <Scale className="h-4 w-4" />
            <span>NS-CM L3・跨十脈 Dempster-Shafer 衝突保留融合</span>
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <h4 className="font-serif text-base font-bold text-[var(--text-ink)]">
              {dsFusion.regimeLabel}
            </h4>
            <span className="font-mono text-sm font-bold text-[var(--accent-brand)]">
              K = {dsFusion.conflictMassK}
            </span>
          </div>
          <p className="text-xs leading-relaxed text-[var(--text-sub)]">
            {dsFusion.interpretation}
          </p>

          <div className="space-y-2 text-xs">
            {[
              {
                label: "擴張／順流支持度 (Belief)",
                val: Math.round(dsFusion.combinedBelief * 100),
                color: "var(--accent-brand)",
              },
              {
                label: "結構張力警戒度 (Disbelief)",
                val: Math.round(dsFusion.combinedDisbelief * 100),
                color: "#b94137",
              },
              {
                label: "未定保留空間 (Uncertainty)",
                val: Math.round(dsFusion.combinedUncertainty * 100),
                color: "var(--accent-gold)",
              },
            ].map((bar) => (
              <div key={bar.label} className="space-y-1">
                <div className="flex justify-between text-[11px] text-[var(--text-sub)]">
                  <span>{bar.label}</span>
                  <span className="font-mono font-semibold">{bar.val}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-black/8 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${bar.val}%`, backgroundColor: bar.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-1 border-t border-[var(--border-ink)]/50 space-y-1">
            <div className="text-[11px] font-semibold text-[var(--text-sub)]">
              確定性證據鏈白名單（ChartFacts Provenance）
            </div>
            {allProvenance.slice(0, 3).map((node) => (
              <div
                key={node.id}
                className="text-[11px] text-[var(--text-sub)] leading-relaxed"
              >
                <span className="font-mono text-[var(--accent-brand)]">[{node.ruleCode}]</span>{" "}
                {node.claim}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Modern Empirical Psychology v4.0 Interactive Module */}
      <section className="rounded-2xl border border-[var(--border-ink)] bg-[var(--bg-paper-elevated)] p-5 sm:p-6 space-y-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-brand)]">
            <HeartHandshake className="h-4 w-4" />
            <span>現代實證心理學 v4.0・HEXACO × Schwartz 價值觀 × SDT/JD-R 倦怠診斷 × Schema/ACT</span>
          </div>
          <h3 className="mt-1 font-serif text-lg font-bold text-[var(--text-ink)]">
            區分「價值內耗」、「環境結構性倦怠」與「古典張力基模」
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Controls */}
          <div className="space-y-4 rounded-xl border border-[var(--border-ink)]/70 bg-white/55 p-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[var(--text-ink)] block">
                1. 你目前最看重的核心價值（Schwartz Values）
              </label>
              <div className="flex flex-wrap gap-1.5">
                {SCHWARTZ_VALUE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPrimaryValue(opt.id)}
                    className="rounded-lg border px-2.5 py-1.5 text-xs transition cursor-pointer"
                    style={{
                      backgroundColor:
                        primaryValue === opt.id ? "var(--accent-brand)" : "transparent",
                      borderColor:
                        primaryValue === opt.id ? "var(--accent-brand)" : "var(--border-ink)",
                      color: primaryValue === opt.id ? "#f8f5ee" : "var(--text-sub)",
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-[var(--text-ink)]">
                  2. HEXACO 誠實－謙遜（公平透明 vs. 策略槓桿）
                </span>
                <span className="font-mono text-[var(--accent-brand)]">{honestyHumility}</span>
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

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {[
                { label: "近期情緒耗竭 (1-5)", val: exhaustion, set: setExhaustion },
                { label: "對工作／生活疏離 (1-5)", val: cynicism, set: setCynicism },
                { label: "SDT 自主掌控感 (1-5)", val: autonomyScore, set: setAutonomyScore },
              ].map((ctrl) => (
                <div key={ctrl.label} className="space-y-1">
                  <div className="flex justify-between text-[11px] text-[var(--text-sub)]">
                    <span>{ctrl.label}</span>
                    <span className="font-mono font-bold text-[var(--text-ink)]">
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

          {/* Outputs */}
          <div className="space-y-3">
            <div className="rounded-xl border border-[var(--border-ink)]/70 bg-white/65 p-3.5 space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[var(--text-ink)]">
                  價值－行為對齊度（Δ Alignment）
                </span>
                <span className="font-mono font-bold text-[var(--accent-brand)]">
                  {psychV4.valueAlignmentPct}%
                </span>
              </div>
              <p className="text-xs text-[var(--text-sub)] leading-relaxed">
                {psychV4.valueDiagnosis}
              </p>
              <p className="text-[11px] text-[var(--text-sub)] leading-relaxed pt-1">
                {psychV4.honestyHumilityNote}
              </p>
            </div>

            <div className="rounded-xl border border-[var(--border-ink)]/70 bg-white/65 p-3.5 space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[var(--text-ink)]">
                  SDT × JD-R 倦怠診斷
                </span>
                <span
                  className="font-semibold px-2 py-0.5 rounded-full text-[11px]"
                  style={{
                    backgroundColor:
                      psychV4.burnoutRiskPct >= 68
                        ? "rgba(185, 65, 55, 0.14)"
                        : "rgba(60, 110, 103, 0.14)",
                    color: psychV4.burnoutRiskPct >= 68 ? "#a6362c" : "var(--accent-brand)",
                  }}
                >
                  {psychV4.burnoutClassification}（{psychV4.burnoutRiskPct}%）
                </span>
              </div>
              <p className="text-xs text-[var(--text-sub)] leading-relaxed">
                {psychV4.burnoutDiagnosis}
              </p>
            </div>

            <div className="rounded-xl border border-[var(--accent-brand)]/35 bg-[var(--accent-brand)]/6 p-3.5 space-y-1.5">
              <div className="text-xs font-bold text-[var(--accent-brand)]">
                {psychV4.leverageNode.title}
              </div>
              <p className="text-xs text-[var(--text-sub)] leading-relaxed">
                {psychV4.leverageNode.reason}
              </p>
              <div className="pt-1.5 border-t border-[var(--accent-brand)]/20 text-xs text-[var(--text-sub)] space-y-1">
                <div>
                  <strong className="text-[var(--text-ink)]">
                    Schema → ACT 轉譯（{psychV4.schemaToAct.schemaName}）
                  </strong>
                  ：{psychV4.schemaToAct.classicalTrigger}
                </div>
                <div className="text-[var(--accent-brand)] font-medium">
                  {psychV4.schemaToAct.actMicroAction}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Regional Safety Guardrail */}
        <div
          className="rounded-xl border p-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
          style={{
            backgroundColor: psychV4.safetyAlertTriggered
              ? "rgba(185, 65, 55, 0.10)"
              : "rgba(60, 110, 103, 0.05)",
            borderColor: psychV4.safetyAlertTriggered
              ? "rgba(185, 65, 55, 0.45)"
              : "var(--border-ink)",
          }}
        >
          <div className="flex items-start gap-2.5">
            {psychV4.safetyAlertTriggered ? (
              <AlertTriangle className="h-4 w-4 text-[#a6362c] shrink-0 mt-0.5" />
            ) : (
              <ShieldCheck className="h-4 w-4 text-[var(--accent-brand)] shrink-0 mt-0.5" />
            )}
            <div className="text-xs leading-relaxed text-[var(--text-sub)]">
              <strong className="text-[var(--text-ink)]">
                {psychV4.safetyAlertTriggered
                  ? "偵測到極度耗竭與低自主訊號・安全支持提醒："
                  : "倫理與心理安全護欄（Regional Crisis Safety Protocol）："}
              </strong>
              命理與心理演算法僅供自我探索參考。若你正承受難以負荷的情緒壓力或低谷，請優先聯繫專業真人陪伴資源：
            </div>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            {psychV4.regionalSafetyResources.map((res) => (
              <span
                key={res.phone}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-ink)] bg-white/80 px-2.5 py-1 text-xs font-semibold text-[var(--text-ink)]"
                title={res.note}
              >
                <PhoneCall className="h-3 w-3 text-[var(--accent-brand)]" />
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
  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[var(--border-ink)] bg-[var(--bg-paper-elevated)] p-6 space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent-brand)]">
          <Compass className="h-4 w-4" />
          <span>NS-CM v5.0・神經符號計算命理 × 現代實證心理學架構總覽</span>
        </div>
        <h2 className="font-serif text-2xl font-bold text-[var(--text-ink)]">
          從「靜態宿命查表」邁向「可證偽、可演化、具衝突保留能力的五層推論引擎」
        </h2>
        <p className="text-sm leading-relaxed text-[var(--text-sub)]">
          傳統命理軟體停留在關鍵字拼接與線性加減分，容易陷入巴納姆效應與系統意見互相抵銷的盲點。《天機玄樞》活盤實驗室將古典十脈轉化為嚴格的結構化先驗與符號圖網路，並以現代心理計量與因果推論持續校準，完整架構分為以下五層：
        </p>
      </section>

      {/* 5-Layer Architecture */}
      <section className="space-y-3">
        {[
          {
            layer: "L0・精密天文與生時穩健層",
            formula: "ρ_inv(f) = (1/N) Σ I[f(t_s) = f(t_0)]",
            desc: "對標 NASA JPL 星曆精度與真太陽時校正，對輸入生時前後 ±Δt 進行區間微擾掃描，量化八字時柱、紫微宮位與占星上升點的邊界穩健度，並支援透過里程碑事件反推定時。",
          },
          {
            layer: "L1・確定性十脈排盤與 ChartFacts 白名單層",
            formula: "Compute-First, Interpret-Second（嚴格算析分離）",
            desc: "所有八字、紫微、西洋占星、奇門、六爻、梅花、人類圖、卡巴拉、七政四餘與塔羅均由純確定性引擎計算並輸出結構化事實白名單，徹底阻斷語言模型憑空捏造星盤。",
          },
          {
            layer: "L2・神經符號推理核心（Stratified Datalog × Annotated Temporal Graph）",
            formula: "I_{t+1}(v) = F_agg(I_t(v), { φ_e(I_t(u), w_e(t)) })",
            desc: "以分層非單調規則處理八字「成格 → 格局之病 → 救應」與四層用神裁決（調候／扶抑／格局／通關）；以廣義註解有向圖追蹤紫微十二宮飛星四化多跳連鎖（忌轉忌、祿轉祿）並輸出 ProvenanceTree 證明鏈。",
          },
          {
            layer: "L3・跨十脈融合與現代實證心理校準層",
            formula: "K = Σ_{A∩B=∅} m_1(A) m_2(B)  |  θ_post = ConjugateBayesian(θ_prior, IRT/CAT)",
            desc: "以 Dempster-Shafer 證據理論保留東西十脈的結構性分歧（Conflict Mass K）；整合先驗初始化 IRT/CAT、HEXACO 誠實－謙遜、Schwartz 價值觀失配度、ECR-R 依附風格、Cosinor 節律擬合與個人心理網路樞紐節點。",
          },
          {
            layer: "L4・因果決策轉譯、ACT 微行動與安全護欄層",
            formula: "ATE = E[Y | do(Guardrail)] - E[Y | do(Impulse)]",
            desc: "將古典張力格局轉譯為 Jeffrey Young 早期適應不良基模與 ACT 10 分鐘價值微行動；搭配 SCM 反事實沙盤與 DoWhy 敏感度反駁，並內建 SDT × JD-R 倦怠早期預警與台灣地區危機支持安全路由（1925／1995／1980）。",
          },
        ].map((item) => (
          <div
            key={item.layer}
            className="rounded-2xl border border-[var(--border-ink)] bg-[var(--bg-paper-elevated)] p-4 sm:p-5 space-y-2"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
              <h3 className="font-serif text-base font-bold text-[var(--text-ink)]">
                {item.layer}
              </h3>
              <code className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-black/5 text-[var(--accent-brand)]">
                {item.formula}
              </code>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-sub)]">
              {item.desc}
            </p>
          </div>
        ))}
      </section>

      {/* Open-Source Research Foundations & License Compliance */}
      <section className="rounded-2xl border border-[var(--border-ink)] bg-[var(--bg-paper-elevated)] p-5 sm:p-6 space-y-4">
        <div className="space-y-1">
          <h3 className="font-serif text-lg font-bold text-[var(--text-ink)]">
            學術與開源演算法標竿（Clean-Room MIT 獨立實作）
          </h3>
          <p className="text-xs text-[var(--text-sub)] leading-relaxed">
            本實驗室嚴格遵守開源授權邊界：針對 AGPL 授權的學術套件（如 EGAnet、Kerykeion）僅參考公開論文與數學原理，所有程式碼均以 TypeScript 在專案內部獨立撰寫，確保未來 Web 與行動端商業發行零授權風險。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {[
            {
              group: "計算命理與星曆標竿",
              items:
                "bazi-pro（四層用神／格局之病）、xuziping-bazi（算析分離）、iztro / ziwei-iztro-mcp（紫微飛星四化）、celestine & bodygraph-api（JPL 精度與生時微擾掃描）、ZhouYiLab（多術數契約回歸）",
            },
            {
              group: "神經符號與因果推論標竿",
              items:
                "PyReason（廣義註解時序圖邏輯）、LemmaLog（分層 Datalog 溯源證明）、DoWhy（反事實因果反駁敏感度）、MAPIE（共形預測不確定性區間）、Dempster-Shafer 衝突保留融合",
            },
            {
              group: "現代實證心理計量標竿",
              items:
                "IPIP-NEO / BigFive-Open（大五人格）、psyche-public（HEXACO-200 × ECR-R × ERQ）、Schwartz 基本人類價值觀、catsim / EduCAT（IRT 自適應測驗）、CircadiPy（Cosinor 節律擬合）",
            },
            {
              group: "心理網路、正向心理與安全協議",
              items:
                "EGAnet / CLPN（心理網路中心性概念）、Wildertrek 44 人格模型圖譜、SDT × PERMA × Maslach JD-R 倦怠診斷、opengnothia（Schema Therapy + ACT）、mental-wellness-prompts（地區危機介入護欄）",
            },
          ].map((box) => (
            <div
              key={box.group}
              className="rounded-xl border border-[var(--border-ink)]/70 bg-white/55 p-3.5 space-y-1"
            >
              <div className="font-semibold text-[var(--accent-brand)]">{box.group}</div>
              <p className="text-[var(--text-sub)] leading-relaxed">{box.items}</p>
            </div>
          ))}
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={onEnterLab}
            className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-[#f8f5ee] cursor-pointer"
            style={{ backgroundColor: "var(--accent-brand)" }}
          >
            <span>切換回互動沙盤驗證上述演算法</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
}
