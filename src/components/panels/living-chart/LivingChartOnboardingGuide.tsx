"use client";

import React, { useState } from "react";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Compass,
  HeartPulse,
  Radar,
  Rocket,
  Sparkles,
  X,
} from "lucide-react";
import type { PrimaryLabPillar } from "@/components/panels/LivingChartWorkspaceNav";

export const LIVING_ONBOARDING_STORAGE_KEY = "genshu_living_onboarding_v1";

interface LivingChartOnboardingGuideProps {
  checkinCount: number;
  psychAnsweredCount: number;
  psychTotalCount: number;
  precisionPct: number;
  maturityBadge: string;
  onJumpToTab: (tab: PrimaryLabPillar) => void;
  onJumpToPsychSuite: () => void;
  onClose: () => void;
  onDismissPermanently: () => void;
}

interface OnboardingStep {
  code: string;
  title: string;
  subtitle: string;
  summary: string;
  keyPoints: string[];
  actionLabel: string;
  targetTab: PrimaryLabPillar;
  icon: React.ComponentType<{ className?: string }>;
}

const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    code: "01",
    title: "認識活盤：從靜態命盤升級為個人動態模型",
    subtitle: "十大經典本命底圖 × 個人實測回饋",
    summary:
      "傳統排盤只看出生當下的靜態格局；活盤實驗室先以你的十脈本命作為初始起點，再隨你每日的精力體感與心理作答，即時微調權重，讓未來 30 天的節奏預測貼近真實生活。",
    keyPoints: [
      "初建檔階段（0–2 天）：誠實標示為本命推估，提供基礎五行與 30 日趨勢參考。",
      "暖身校準期（3–13 天）：開始辨識你的高能時段、壓力敏感度與情緒回彈速度。",
      "精準活盤期（14 天以上）：全面啟動因果對照、安全誤差護欄與三條平行路線推演。",
    ],
    actionLabel: "先看 01 · 30 天未來預測",
    targetTab: "radar",
    icon: Radar,
  },
  {
    code: "02",
    title: "每日 15 秒微驗證：用最小負擔累積真實樣本",
    subtitle: "一題體感打卡 × 28 天節氣能量牆",
    summary:
      "不需要寫長篇日記。每天只要花 15 秒點選當下的精力、專注度與情緒張力，系統便會將實測結果與前一日預測自動對帳，並更新你的 24 節氣能量牆。",
    keyPoints: [
      "每次打卡會即時修正八字實測用神與七日精力節律曲線。",
      "月度趨勢對帳本會誠實紀錄每次預測的命中與誤差，絕不事後諸葛。",
      "所有個人紀錄皆僅儲存在你的本機瀏覽器，支援隨時匯出 JSON 備份。",
    ],
    actionLabel: "前往 02 · 完成今日 15 秒驗證",
    targetTab: "pulse",
    icon: HeartPulse,
  },
  {
    code: "03",
    title: "52 題心理校準：五大人格 × MBTI 四題型 × 決策原型",
    subtitle: "21 節點 IRT-EAP × MBTI 榮格八維混合演算法（免滑桿）",
    summary:
      "不會突然打斷你；當你準備好時再進入測驗室。我們先提供完整測前導引，再透過 52 題生活情境（含 MBTI 能量節律、感知直覺、思考價值與高壓陰影四大題型），把你的後天性格與先天十脈底圖交叉校準。",
    keyPoints: [
      "第一幕五大人格 15 題、第二幕 MBTI × 榮格八維 24 題、第三幕決策抗壓 13 題，全程自動存檔可隨時續答。",
      "混合模型同步計算 MBTI 四維極性（E/I・S/N・T/F・J/P）、八維認知餘弦與高壓 Grip 盲點提醒。",
      "作答進度與分析 100% 留存於本機，完成後即時提高未來 30 天節奏預測精準度。",
    ],
    actionLabel: "前往 03 · 開始心理選擇題校準",
    targetTab: "checkup",
    icon: Activity,
  },
  {
    code: "04",
    title: "出手前路線模擬：把趨勢轉成具體決策護欄",
    subtitle: "行動節奏指南針 × 三條平行路線 × 宜居文化",
    summary:
      "當面對轉職、創業、合夥或搬遷等重大選擇時，你可以先在路線模擬區比較「主動突破、穩健蓄力、先觀望修正」三種策略的風險與順流幅度，再決定最佳出手窗口。",
    keyPoints: [
      "行動指南針會計算當下適合「向外探索」或「向內深耕」的平衡比例。",
      "重大決定沙盤會標出變數翻轉警戒線，提醒你在關鍵節點設好停損與緩衝。",
      "支援用過往人生大事反推最吻合的出生時辰，讓不確定時辰者也能安心使用。",
    ],
    actionLabel: "前往 04 · 體驗路線模擬器",
    targetTab: "explore",
    icon: Rocket,
  },
];

export function LivingChartOnboardingGuide({
  checkinCount,
  psychAnsweredCount,
  psychTotalCount,
  precisionPct,
  maturityBadge,
  onJumpToTab,
  onJumpToPsychSuite,
  onClose,
  onDismissPermanently,
}: LivingChartOnboardingGuideProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const current = ONBOARDING_STEPS[stepIndex] ?? ONBOARDING_STEPS[0];
  const StepIcon = current.icon;

  const checklistItems = [
    {
      id: "prior",
      label: "建立十脈本命底圖",
      hint: "已根據你的排盤資料自動載入",
      done: true,
      actionLabel: "查看 30 天預測",
      onAction: () => onJumpToTab("radar"),
    },
    {
      id: "pulse",
      label: "完成首次 15 秒每日驗證",
      hint: checkinCount > 0 ? `已累計 ${checkinCount} 天實測紀錄` : "每天 15 秒即可開始校準誤差",
      done: checkinCount > 0,
      actionLabel: "立即打卡",
      onAction: () => onJumpToTab("pulse"),
    },
    {
      id: "psych",
      label: "作答至少 6 題心理校準選擇題",
      hint: `目前進度 ${psychAnsweredCount} / ${psychTotalCount} 題`,
      done: psychAnsweredCount >= 6,
      actionLabel: "前往作答",
      onAction: () => onJumpToPsychSuite(),
    },
    {
      id: "explore",
      label: "體驗行動指南針與路線模擬",
      hint: "在重大決定前先比對三條平行策略",
      done: checkinCount >= 3 && psychAnsweredCount >= 6,
      actionLabel: "開啟模擬",
      onAction: () => onJumpToTab("explore"),
    },
  ];

  const completedCount = checklistItems.filter((item) => item.done).length;
  const completionPct = Math.round((completedCount / checklistItems.length) * 100);

  return (
    <section
      aria-label="活盤實驗室新手導引與快速上手清單"
      className="relative z-10 antique-frame rounded-[3px] p-4 sm:p-6 space-y-5"
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="pill-indigo text-[11.5px] px-2.5 py-0.5 rounded-full font-bold inline-flex items-center gap-1">
              <Compass className="w-3 h-3" />
              新手導引・2 分鐘上手活盤實驗室
            </span>
            <span className="text-[11.5px] font-mono text-[var(--text-muted)]">
              目前狀態：{maturityBadge} · 實測準度 {precisionPct}%
            </span>
          </div>
          <h2 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)]">
            四個步驟，把靜態命盤變成會自我校準的生活決策儀表板
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onDismissPermanently}
            className="rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] hover:border-[var(--accent-brand)] px-2.5 py-1.5 text-[11.5px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors cursor-pointer"
          >
            我已熟悉，不再自動展開
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="收合新手導引"
            className="inline-flex items-center justify-center rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] hover:border-[var(--border-strong)] p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Grid: Left Interactive 4-Step Walkthrough + Right Live Quickstart Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: 4-Step Interactive Tour */}
        <div className="lg:col-span-7 surface-card rounded-[3px] border border-[var(--border-strong)] p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            {/* Step Pills */}
            <div className="grid grid-cols-4 gap-1.5">
              {ONBOARDING_STEPS.map((st, idx) => {
                const isActive = idx === stepIndex;
                return (
                  <button
                    key={st.code}
                    type="button"
                    onClick={() => setStepIndex(idx)}
                    className={`rounded-[3px] px-2.5 py-2 text-left border transition-colors cursor-pointer ${
                      isActive
                        ? "border-[var(--accent-brand)] bg-[var(--accent-brand-bg)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div
                      className={`font-mono text-[11.5px] font-bold ${
                        isActive ? "tone-brand" : "text-[var(--text-muted)]"
                      }`}
                    >
                      STEP {st.code}
                    </div>
                    <div
                      className={`text-[11.5px] font-semibold truncate mt-0.5 ${
                        isActive ? "text-[var(--text-main)]" : "text-[var(--text-secondary)]"
                      }`}
                    >
                      {st.title.split("：")[0]}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Step Body */}
            <div className="space-y-3 pt-1">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-[3px] bg-[var(--accent-brand-bg)] border border-[var(--accent-brand)]/35 flex items-center justify-center shrink-0">
                  <StepIcon className="w-5 h-5 tone-brand" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11.5px] font-mono uppercase tracking-[0.12em] tone-gold font-semibold">
                    {current.subtitle}
                  </div>
                  <h3 className="font-serif-editorial text-base sm:text-lg font-bold text-[var(--text-main)] mt-0.5">
                    {current.title}
                  </h3>
                </div>
              </div>

              <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed">
                {current.summary}
              </p>

              <ul className="space-y-2 rounded-[3px] reading-well p-3.5">
                {current.keyPoints.map((pt, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-xs text-[var(--text-main)] leading-relaxed"
                  >
                    <Sparkles className="w-3.5 h-3.5 tone-brand shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Step Controls & Direct Action */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border-subtle)]">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={stepIndex === 0}
                onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-main)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                上一步
              </button>
              <button
                type="button"
                disabled={stepIndex === ONBOARDING_STEPS.length - 1}
                onClick={() => setStepIndex((i) => Math.min(ONBOARDING_STEPS.length - 1, i + 1))}
                className="inline-flex items-center gap-1 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-main)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                下一步
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                if (current.targetTab === "checkup") {
                  onJumpToPsychSuite();
                } else {
                  onJumpToTab(current.targetTab);
                }
                onClose();
              }}
              className="btn-imperial inline-flex items-center gap-1.5 rounded-[4px] px-3.5 py-1.5 text-xs font-semibold cursor-pointer"
            >
              <span>{current.actionLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right: Live 2-Minute Quickstart Checklist */}
        <div className="lg:col-span-5 surface-elevated rounded-[3px] border border-[var(--border-subtle)] p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-[11.5px] font-mono uppercase tracking-[0.12em] tone-brand font-bold">
                  QUICKSTART CHECKLIST
                </div>
                <h3 className="font-serif-editorial text-sm sm:text-base font-bold text-[var(--text-main)] mt-0.5">
                  新手啟動清單（{completedCount}/{checklistItems.length}）
                </h3>
              </div>
              <span className="font-mono text-sm font-bold tone-brand">{completionPct}%</span>
            </div>

            <div className="h-2 rounded-full bg-[var(--border-strong)]/30 overflow-hidden">
              <div
                className="h-full rounded-full bg-[var(--accent-brand)] transition-all duration-300"
                style={{ width: `${completionPct}%` }}
              />
            </div>

            <div className="space-y-2 pt-1">
              {checklistItems.map((item) => (
                <div
                  key={item.id}
                  className="surface-card rounded-[3px] border border-[var(--border-subtle)] px-3 py-2.5 flex items-center justify-between gap-2.5"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    {item.done ? (
                      <CheckCircle2 className="w-4 h-4 tone-jade shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-4 h-4 text-[var(--text-muted)] shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0">
                      <div
                        className={`text-xs font-semibold ${
                          item.done ? "text-[var(--text-main)]" : "text-[var(--text-main)]"
                        }`}
                      >
                        {item.label}
                      </div>
                      <div className="text-[11.5px] text-[var(--text-muted)] truncate mt-0.5">
                        {item.hint}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      item.onAction();
                      onClose();
                    }}
                    className={`shrink-0 rounded-[4px] px-2.5 py-1 text-[11.5px] font-semibold transition-colors cursor-pointer ${
                      item.done
                        ? "border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                        : "btn-imperial"
                    }`}
                  >
                    {item.actionLabel}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed pt-2 border-t border-[var(--border-subtle)]">
            隨時可點擊上方導航列的「新手導引」重新展開此教學，所有進度會自動同步保存在本機裝置中。
          </p>
        </div>
      </div>
    </section>
  );
}
