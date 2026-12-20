"use client";

import React, { useMemo, useState } from "react";
import { getTarotArtworkPath, TAROT_78_DECK, type TarotSuit } from "../core";
import {
  ACADEMY_SCENARIO_BANK,
  buildDynamicCardQuestion,
  COURT_ROLES_GUIDE,
  ELEMENT_SYNERGY_GUIDE,
  getAcademyMasteryTitle,
  getCardById,
  MINOR_NUMEROLOGY_GUIDE,
  type AcademyQuizMode,
} from "../core/academyQuizDB";
import { useTarotApp } from "../app/TarotProvider";
import type { TarotSpreadId } from "@/lib/types";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Flame,
  GraduationCap,
  HelpCircle,
  Layers,
  RefreshCw,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";

type AcademySection = "structure" | "spreads" | "reversed" | "quiz";
type QuizPool = "all" | "major" | "minor";

const DECK_PILLARS: Array<{
  suit: TarotSuit;
  title: string;
  tag: string;
  desc: string;
  sampleId: string;
}> = [
  {
    suit: "major",
    title: "大阿爾克那 · 22 張",
    tag: "人生課題與靈魂原型",
    desc: "從 0 號《愚者》出發至 XXI《世界》圓滿，象徵重大生命階段、內在轉化與無法迴避的核心課題。",
    sampleId: "major-0",
  },
  {
    suit: "wands",
    title: "權杖（火）· 14 張",
    tag: "行動、熱情與創造力",
    desc: "對應火元素，掌管企圖心、職涯衝勁、靈感啟動與克服阻力的意志能量。",
    sampleId: "wands-1",
  },
  {
    suit: "cups",
    title: "聖杯（水）· 14 張",
    tag: "情感、直覺與親密關係",
    desc: "對應水元素，描繪愛情流動、情緒共鳴、潛意識直覺與人際之間的真實連結。",
    sampleId: "cups-1",
  },
  {
    suit: "swords",
    title: "寶劍（風）· 14 張",
    tag: "思辨、真相與決斷",
    desc: "對應風元素，反映心智分析、溝通衝突、執念焦慮以及斬斷迷霧的清醒判斷。",
    sampleId: "swords-1",
  },
  {
    suit: "pentacles",
    title: "錢幣（土）· 14 張",
    tag: "物質、累積與現實成果",
    desc: "對應土元素，聚焦財務根基、工作技藝、身體健康與腳踏實地的長期耕耘。",
    sampleId: "pentacles-1",
  },
];

const QUESTION_GUIDES = [
  {
    bad: "他到底會不會回來找我？",
    good: "這段關係目前真正的卡點是什麼？我接下來的互動該把重心放哪裡？",
    why: "把焦點從猜測對方拉回自身覺察與行動，牌面給出的策略會清晰十倍。",
  },
  {
    bad: "我下個月會不會發財？",
    good: "接下來三個月，我在工作與財務上最值得把握的機會與盲點是什麼？",
    why: "設定 1–3 個月具體時間窗與情境，能讓象徵語言直接對應現實行動。",
  },
  {
    bad: "我的人生為什麼這麼不順？",
    good: "我近期感到消耗的核心來源是什麼？哪一個習慣最值得先調整？",
    why: "縮小問題範圍至單一具體切面，能避免解讀過於發散而無從著手。",
  },
];

const SPREAD_GUIDE_CARDS: Array<{
  name: string;
  count: string;
  bestFor: string;
  spreadId: TarotSpreadId;
  sampleQuestion: string;
}> = [
  {
    name: "單牌覺察",
    count: "1 張",
    bestFor: "每日定心、即時釐清當下心情或單一提醒。",
    spreadId: "single",
    sampleQuestion: "此刻我最需要覺察的內在狀態與行動建議是什麼？",
  },
  {
    name: "三牌時間流",
    count: "3 張",
    bestFor: "梳理事情的前因後果（過去成因 → 當下核心 → 近期趨勢）。",
    spreadId: "three_time",
    sampleQuestion: "我關注的這件事，目前核心課題與近三個月的發展趨勢為何？",
  },
  {
    name: "關鍵抉擇二選一",
    count: "5 張",
    bestFor: "轉職、合作、搬遷等兩條路線並排比較代價與收穫。",
    spreadId: "choice_two",
    sampleQuestion: "面對眼前的選項 A 與選項 B，各自會帶來什麼發展與提醒？",
  },
  {
    name: "關係十字牌陣",
    count: "6 張",
    bestFor: "深度剖析感情或重要人際中的雙方心境、盲點與互動走向。",
    spreadId: "love_bond",
    sampleQuestion: "我與對方目前的互動核心是什麼？接下來該如何調整相處節奏？",
  },
];

const REVERSED_PRINCIPLES = [
  {
    title: "1. 能量內化或延遲",
    desc: "逆位並非「凶兆」，而是正位能量轉向內在發酵、尚未外顯，或進程需要更多準備時間。",
  },
  {
    title: "2. 過度或不足的失衡",
    desc: "例如力量正位是溫柔駕馭，逆位可能是自我懷疑（不足）或急躁硬撐（過度）。",
  },
  {
    title: "3. 潛意識的抗拒與盲點",
    desc: "提醒你正在迴避某個已經知道的真相，或執著於不再適合的舊習慣。",
  },
  {
    title: "4. 搭配鄰牌一起判讀",
    desc: "單看一張逆位容易偏頗；觀察前後牌的元素是否互補，能立刻看出解方所在。",
  },
];

const QUIZ_MODE_TABS: Array<{ id: AcademyQuizMode; label: string }> = [
  { id: "visual", label: "看圖認牌" },
  { id: "meaning", label: "牌義配對" },
  { id: "scenario", label: "情境解牌" },
  { id: "element", label: "元素星象" },
];

export function AcademyView() {
  const {
    setActiveTab,
    openAtlasSuit,
    openAtlasCard,
    launchQuickDivination,
    settings,
    platform,
    quizStats,
    recordQuizAnswer,
    resetQuizStats,
  } = useTarotApp();

  const [section, setSection] = useState<AcademySection>("structure");
  const [quizMode, setQuizMode] = useState<AcademyQuizMode>("visual");
  const [quizPool, setQuizPool] = useState<QuizPool>("all");
  const [quizSeed, setQuizSeed] = useState(1);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);

  const poolCards = useMemo(() => {
    if (quizPool === "major") {
      return TAROT_78_DECK.filter((c) => c.suit === "major");
    }
    if (quizPool === "minor") {
      return TAROT_78_DECK.filter((c) => c.suit !== "major");
    }
    return TAROT_78_DECK;
  }, [quizPool]);

  const dynamicQuiz = useMemo(() => {
    if (quizMode === "scenario") return null;
    return buildDynamicCardQuestion(quizMode, poolCards, quizSeed);
  }, [quizMode, poolCards, quizSeed]);

  const scenarioQuiz = useMemo(() => {
    if (quizMode !== "scenario") return null;
    return ACADEMY_SCENARIO_BANK[(quizSeed - 1) % ACADEMY_SCENARIO_BANK.length];
  }, [quizMode, quizSeed]);

  const accuracyPct =
    quizStats.answered > 0
      ? Math.round((quizStats.correct / quizStats.answered) * 100)
      : 0;
  const mastery = getAcademyMasteryTitle(quizStats.correct);

  const handleChooseAnswer = (choiceKey: string, isRight: boolean) => {
    if (selectedChoice) return;
    setSelectedChoice(choiceKey);
    recordQuizAnswer(isRight);
    if (settings.enableHaptics) {
      platform.haptic(isRight ? "medium" : "light").catch(() => {});
    }
    if (settings.enableSound) {
      platform.playTone(isRight ? "chime" : "flip");
    }
  };

  const handleNextQuestion = () => {
    setSelectedChoice(null);
    setQuizSeed((s) => s + 1);
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Intro Hero */}
      <section className="antique-frame rounded-2xl border-l-[3px] border-l-[var(--accent-starlight)] bg-[var(--bg-card)] p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-[11.5px] tracking-[0.18em] uppercase font-display-latin text-[var(--accent-starlight)]">
            <GraduationCap className="w-4 h-4" />
            GENSHU TAROT ACADEMY
          </div>
          <span className="pill-gold text-[11.5px]">
            目前稱號：{mastery.title}
          </span>
        </div>
        <h2 className="mt-1.5 text-[19px] sm:text-[22px] font-serif-editorial font-semibold text-[var(--text-main)] leading-snug">
          系統化掌握 1909 偉特塔羅的象徵語言
        </h2>
        <p className="mt-2 text-[14px] leading-[1.8] text-[var(--text-secondary)] max-w-3xl">
          從 78 張牌組結構、數字與宮廷演化、提問與牌陣挑選，到四大互動題型實戰演練，循序養成獨立解牌力。
        </p>
      </section>

      {/* Mobile-Friendly 4-Tab Segmented Navigation */}
      <div
        role="tablist"
        aria-label="塔羅學院章節"
        className="grid grid-cols-4 gap-1 rounded-2xl bg-[var(--bg-card)] p-1.5 border border-[var(--border-subtle)]"
      >
        {(
          [
            { id: "structure", label: "牌組結構" },
            { id: "spreads", label: "提問牌陣" },
            { id: "reversed", label: "正逆心法" },
            { id: "quiz", label: "互動測驗" },
          ] as const
        ).map((tab) => {
          const active = section === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => setSection(tab.id)}
              className={`min-h-[42px] px-1 rounded-xl text-[12.5px] sm:text-[13.5px] font-medium transition-colors touch-manipulation ${
                active
                  ? "bg-[#182635] text-[#f7f3eb] border border-[#c9a66b]/45"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-elevated)]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Section 1: 78-Card Architecture + Minor Numerology + Court Roles */}
      {section === "structure" && (
        <div className="space-y-5">
          <section className="space-y-3">
            <h3 className="text-[16px] font-serif-editorial font-semibold text-[var(--text-main)] inline-flex items-center gap-2 px-0.5">
              <Flame className="w-4 h-4 text-[var(--accent-gold)]" />
              五大牌組架構（點擊直達對應牌典）
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {DECK_PILLARS.map((p) => (
                <button
                  key={p.title}
                  type="button"
                  onClick={() => openAtlasSuit(p.suit)}
                  className="group text-left surface-card rounded-2xl p-4 flex gap-3.5 items-start hover:border-[var(--accent-starlight)] transition-colors touch-manipulation"
                >
                  <img
                    src={getTarotArtworkPath(p.sampleId)}
                    alt={p.title}
                    className="w-16 aspect-[2/3] rounded-lg object-cover border border-[var(--border-strong)] shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-[15px] font-semibold text-[var(--text-main)]">
                        {p.title}
                      </div>
                      <ArrowRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-starlight)] shrink-0" />
                    </div>
                    <div className="text-[12px] font-medium text-[var(--accent-starlight)] mt-0.5">
                      {p.tag}
                    </div>
                    <p className="text-[13.5px] leading-[1.7] text-[var(--text-secondary)] mt-1.5">
                      {p.desc}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Minor Arcana 1-10 Numerology Lifecycle */}
          <section className="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5">
            <h3 className="text-[16px] font-serif-editorial font-semibold text-[var(--text-main)] inline-flex items-center gap-2">
              <Layers className="w-4 h-4 text-[var(--accent-starlight)]" />
              小牌數字 Ace–X 演化速查（背完這張表就懂 40 張數字牌）
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {MINOR_NUMEROLOGY_GUIDE.map((item) => (
                <div
                  key={item.num}
                  className="rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5 flex items-start gap-3"
                >
                  <span className="w-10 h-10 rounded-lg bg-[#182635] text-[#f7f3eb] border border-[#c9a66b]/45 font-display-latin text-[12px] font-semibold flex items-center justify-center shrink-0">
                    {item.num}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[14px] font-semibold text-[var(--text-main)]">
                      {item.title}
                    </div>
                    <p className="text-[13px] leading-[1.7] text-[var(--text-secondary)] mt-0.5">
                      {item.essence}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Court Cards 4 Ranks */}
          <section className="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5">
            <h3 className="text-[16px] font-serif-editorial font-semibold text-[var(--text-main)] inline-flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[var(--accent-gold)]" />
              宮廷牌四階角色心法（16 張人物牌解讀鑰匙）
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {COURT_ROLES_GUIDE.map((c) => (
                <div
                  key={c.rank}
                  className="rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[14.5px] font-semibold text-[var(--text-main)]">
                      {c.rank}
                    </span>
                    <span className="tag-slip text-[11.5px]">{c.role}</span>
                  </div>
                  <p className="text-[13.5px] leading-[1.7] text-[var(--text-secondary)] mt-1.5">
                    {c.energy}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Section 2: Questioning Principles & Spread Guide */}
      {section === "spreads" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <section className="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5">
            <h3 className="text-[16px] font-serif-editorial font-semibold text-[var(--text-main)] inline-flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-[var(--accent-gold)]" />
              如何問出清晰準確的好問題
            </h3>
            {QUESTION_GUIDES.map((g, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-[var(--bg-reading-well)] p-4 border border-[var(--border-subtle)] space-y-2"
              >
                <p className="text-[13px] text-[var(--text-muted)] line-through">
                  較模糊：{g.bad}
                </p>
                <p className="text-[14px] font-semibold text-[var(--text-main)] leading-relaxed">
                  建議改問：{g.good}
                </p>
                <p className="text-[13.5px] leading-[1.75] text-[var(--text-secondary)]">
                  {g.why}
                </p>
              </div>
            ))}
          </section>

          <section className="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5">
            <h3 className="text-[16px] font-serif-editorial font-semibold text-[var(--text-main)] inline-flex items-center gap-2">
              <Compass className="w-4 h-4 text-[var(--accent-starlight)]" />
              四大核心牌陣選擇指南（點擊直接試用）
            </h3>
            <div className="space-y-2.5">
              {SPREAD_GUIDE_CARDS.map((sp) => (
                <button
                  key={sp.name}
                  type="button"
                  onClick={() => launchQuickDivination(sp.spreadId, sp.sampleQuestion)}
                  className="w-full text-left rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] hover:border-[var(--accent-starlight)] p-4 transition-colors touch-manipulation"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[15px] font-semibold text-[var(--text-main)]">
                      {sp.name}
                    </span>
                    <span className="pill-indigo text-[11.5px]">{sp.count}</span>
                  </div>
                  <p className="text-[13.5px] leading-[1.7] text-[var(--text-secondary)] mt-1">
                    {sp.bestFor}
                  </p>
                  <span className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[var(--accent-starlight)] mt-2">
                    立即試用此牌陣
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Section 3: Reversed Principles & Element Synergy */}
      {section === "reversed" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <section className="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5">
            <h3 className="text-[16px] font-serif-editorial font-semibold text-[var(--text-main)] inline-flex items-center gap-2">
              <Compass className="w-4 h-4 text-[var(--accent-starlight)]" />
              正逆位解讀四項核心原則
            </h3>
            <div className="space-y-2.5">
              {REVERSED_PRINCIPLES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl bg-[var(--bg-reading-well)] p-4 border border-[var(--border-subtle)]"
                >
                  <div className="text-[14.5px] font-semibold text-[var(--text-main)]">
                    {item.title}
                  </div>
                  <p className="text-[13.5px] leading-[1.75] text-[var(--text-secondary)] mt-1">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5">
            <h3 className="text-[16px] font-serif-editorial font-semibold text-[var(--text-main)] inline-flex items-center gap-2">
              <Flame className="w-4 h-4 text-[var(--accent-gold)]" />
              鄰牌四元素互動速查
            </h3>
            <div className="space-y-2.5">
              {ELEMENT_SYNERGY_GUIDE.map((item) => (
                <div
                  key={item.pair}
                  className="rounded-xl bg-[var(--bg-reading-well)] p-4 border border-[var(--border-subtle)] space-y-1"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[14.5px] font-semibold text-[var(--text-main)]">
                      {item.pair}
                    </span>
                    <span className="tag-slip text-[11.5px]">{item.dynamic}</span>
                  </div>
                  <p className="text-[13.5px] leading-[1.75] text-[var(--text-secondary)]">
                    {item.readingTip}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Section 4: 4-Mode Interactive Quiz Bank */}
      {section === "quiz" && (
        <section className="space-y-4">
          {/* Stats & Mastery Strip */}
          <div className="grid grid-cols-4 gap-2 sm:gap-3">
            <div className="surface-card rounded-xl p-3 text-center">
              <div className="text-[11.5px] text-[var(--text-muted)]">已練習</div>
              <div className="text-[17px] font-semibold text-[var(--text-main)] tabular-nums mt-0.5">
                {quizStats.answered}
              </div>
            </div>
            <div className="surface-card rounded-xl p-3 text-center">
              <div className="text-[11.5px] text-[var(--text-muted)]">正確率</div>
              <div className="text-[17px] font-semibold text-[var(--accent-jade)] tabular-nums mt-0.5">
                {accuracyPct}%
              </div>
            </div>
            <div className="surface-card rounded-xl p-3 text-center">
              <div className="text-[11.5px] text-[var(--text-muted)]">目前連對</div>
              <div className="text-[17px] font-semibold text-[var(--accent-starlight)] tabular-nums mt-0.5">
                {quizStats.streak}
              </div>
            </div>
            <div className="surface-card rounded-xl p-3 text-center">
              <div className="text-[11.5px] text-[var(--text-muted)]">最佳紀錄</div>
              <div className="text-[17px] font-semibold text-[var(--accent-gold)] tabular-nums mt-0.5">
                {quizStats.bestStreak}
              </div>
            </div>
          </div>

          <div className="surface-card rounded-2xl p-4 sm:p-6 space-y-4">
            {/* Quiz Mode Selector */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {QUIZ_MODE_TABS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setQuizMode(m.id);
                    setSelectedChoice(null);
                    setQuizSeed((s) => s + 1);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-[13px] font-medium whitespace-nowrap border transition-colors touch-manipulation shrink-0 ${
                    quizMode === m.id
                      ? "bg-[#182635] text-[#f7f3eb] border-[#c9a66b]/45"
                      : "bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {/* Pool Scope + Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]">
              {quizMode !== "scenario" ? (
                <div className="flex items-center gap-1.5">
                  {(
                    [
                      { id: "all", label: "全套 78" },
                      { id: "major", label: "僅大牌 22" },
                      { id: "minor", label: "小牌 56" },
                    ] as const
                  ).map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setQuizPool(p.id);
                        setSelectedChoice(null);
                        setQuizSeed((s) => s + 1);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[12px] font-medium border transition-colors touch-manipulation ${
                        quizPool === p.id
                          ? "border-[var(--accent-starlight)] bg-[var(--accent-starlight-bg)] text-[var(--accent-starlight)]"
                          : "border-[var(--border-subtle)] text-[var(--text-muted)]"
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              ) : (
                <span className="text-[12.5px] text-[var(--text-muted)] tabular-nums">
                  實戰情境題庫（第 {((quizSeed - 1) % ACADEMY_SCENARIO_BANK.length) + 1} /{" "}
                  {ACADEMY_SCENARIO_BANK.length} 題）
                </span>
              )}

              <div className="flex items-center gap-3 ml-auto">
                {quizStats.answered > 0 && (
                  <button
                    type="button"
                    onClick={resetQuizStats}
                    className="inline-flex items-center gap-1 text-[12px] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    重置紀錄
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--accent-starlight)] hover:underline"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  換下一題
                </button>
              </div>
            </div>

            {/* Mode A/B/D: Card-Based Quiz */}
            {dynamicQuiz && (
              <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
                {quizMode === "visual" && (
                  <img
                    src={getTarotArtworkPath(dynamicQuiz.target.id)}
                    alt="認牌題目"
                    className="w-36 sm:w-40 aspect-[2/3] rounded-xl object-cover border border-[var(--border-strong)] shrink-0"
                  />
                )}
                <div className="flex-1 w-full space-y-3">
                  <p className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)] leading-relaxed">
                    {dynamicQuiz.prompt}
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {dynamicQuiz.options.map((opt) => {
                      const chosen = selectedChoice === opt.id;
                      const isRight = opt.id === dynamicQuiz.target.id;
                      let cls =
                        "border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-main)] hover:border-[var(--border-strong)]";
                      if (selectedChoice) {
                        if (isRight) {
                          cls =
                            "border-[var(--accent-jade)] bg-[var(--accent-jade-bg)] text-[var(--text-main)]";
                        } else if (chosen) {
                          cls =
                            "border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar-bg)] text-[var(--text-main)]";
                        }
                      }
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleChooseAnswer(opt.id, isRight)}
                          className={`text-left px-4 py-3 min-h-[48px] rounded-xl border text-[14px] transition-colors touch-manipulation flex items-center justify-between gap-2 ${cls}`}
                        >
                          <div className="min-w-0">
                            <span className="font-semibold">{opt.name}</span>
                            {quizMode === "visual" && (
                              <span className="ml-2 text-[12.5px] text-[var(--text-muted)]">
                                {opt.element} · {opt.uprightKeywords.slice(0, 2).join("、")}
                              </span>
                            )}
                            {quizMode === "meaning" && (
                              <span className="ml-2 text-[12.5px] text-[var(--text-muted)]">
                                {opt.suitLabel} · {opt.roman}
                              </span>
                            )}
                            {quizMode === "element" && (
                              <span className="ml-2 text-[12.5px] text-[var(--text-muted)]">
                                {opt.nameEn}
                              </span>
                            )}
                          </div>
                          {selectedChoice && isRight && (
                            <CheckCircle2 className="w-4 h-4 text-[var(--accent-jade)] shrink-0" />
                          )}
                          {selectedChoice && chosen && !isRight && (
                            <XCircle className="w-4 h-4 text-[var(--accent-cinnabar)] shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {selectedChoice && (
                    <div className="rounded-xl bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] p-4 space-y-3">
                      <div className="flex items-start gap-2.5 text-[13.5px] leading-[1.75] text-[var(--text-secondary)]">
                        <Award className="w-4 h-4 text-[var(--accent-gold)] shrink-0 mt-1" />
                        <span>
                          正解：
                          <strong className="text-[var(--text-main)]">
                            {dynamicQuiz.target.name}（{dynamicQuiz.target.nameEn}）
                          </strong>
                          ——{dynamicQuiz.hint}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={handleNextQuestion}
                          className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[42px] rounded-xl bg-[#182635] text-[#f7f3eb] border border-[#c9a66b]/45 text-[13px] font-medium touch-manipulation"
                        >
                          下一題
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => openAtlasCard(dynamicQuiz.target.id)}
                          className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[42px] rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] text-[13px] font-medium text-[var(--text-main)] touch-manipulation"
                        >
                          <BookOpen className="w-4 h-4 text-[var(--accent-starlight)]" />
                          去牌典細看此牌
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Mode C: Real-Life Upright/Reversed Scenario Quiz */}
            {scenarioQuiz && (() => {
              const card = getCardById(scenarioQuiz.cardId);
              return (
                <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
                  <div className="w-32 shrink-0 text-center space-y-1.5">
                    <img
                      src={getTarotArtworkPath(card.id)}
                      alt={card.name}
                      className={`w-full aspect-[2/3] rounded-xl object-cover border border-[var(--border-strong)] ${
                        scenarioQuiz.reversed ? "rotate-180" : ""
                      }`}
                    />
                    <div className="text-[12.5px] font-semibold text-[var(--text-main)]">
                      {card.name}
                      {scenarioQuiz.reversed ? "（逆位）" : "（正位）"}
                    </div>
                  </div>

                  <div className="flex-1 w-full space-y-3">
                    <div className="rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5 text-[14px] leading-[1.75] text-[var(--text-secondary)]">
                      {scenarioQuiz.scenario}
                    </div>
                    <p className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
                      {scenarioQuiz.question}
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {scenarioQuiz.options.map((opt, idx) => {
                        const key = String(idx);
                        const chosen = selectedChoice === key;
                        const isRight = idx === scenarioQuiz.correctIndex;
                        let cls =
                          "border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-main)] hover:border-[var(--border-strong)]";
                        if (selectedChoice) {
                          if (isRight) {
                            cls =
                              "border-[var(--accent-jade)] bg-[var(--accent-jade-bg)] text-[var(--text-main)]";
                          } else if (chosen) {
                            cls =
                              "border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar-bg)] text-[var(--text-main)]";
                          }
                        }
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => handleChooseAnswer(key, isRight)}
                            className={`text-left px-4 py-3 min-h-[48px] rounded-xl border text-[13.5px] leading-relaxed transition-colors touch-manipulation flex items-start justify-between gap-2 ${cls}`}
                          >
                            <span>{opt}</span>
                            {selectedChoice && isRight && (
                              <CheckCircle2 className="w-4 h-4 text-[var(--accent-jade)] shrink-0 mt-0.5" />
                            )}
                            {selectedChoice && chosen && !isRight && (
                              <XCircle className="w-4 h-4 text-[var(--accent-cinnabar)] shrink-0 mt-0.5" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {selectedChoice && (
                      <div className="rounded-xl bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] p-4 space-y-3">
                        <div className="flex items-start gap-2.5 text-[13.5px] leading-[1.8] text-[var(--text-secondary)]">
                          <Award className="w-4 h-4 text-[var(--accent-gold)] shrink-0 mt-1" />
                          <span>{scenarioQuiz.explanation}</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={handleNextQuestion}
                            className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[42px] rounded-xl bg-[#182635] text-[#f7f3eb] border border-[#c9a66b]/45 text-[13px] font-medium touch-manipulation"
                          >
                            下一題情境
                            <ArrowRight className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => openAtlasCard(card.id)}
                            className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[42px] rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] text-[13px] font-medium text-[var(--text-main)] touch-manipulation"
                          >
                            <BookOpen className="w-4 h-4 text-[var(--accent-starlight)]" />
                            去牌典細看《{card.name}》
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>
        </section>
      )}

      {/* CTA to Divination */}
      <div className="surface-elevated rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-[14px] text-[var(--text-secondary)] leading-relaxed">
          <BookOpen className="w-4 h-4 text-[var(--accent-starlight)] shrink-0" />
          準備好了嗎？帶著一個真實問題到占卜牌桌試抽一次。
        </div>
        <button
          type="button"
          onClick={() => setActiveTab("divination")}
          className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] rounded-xl text-[13.5px] font-medium bg-[#182635] text-[#f7f3eb] border border-[#c9a66b]/45 hover:bg-[#1f3246] transition-colors shrink-0 touch-manipulation"
        >
          前往占卜牌桌
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
