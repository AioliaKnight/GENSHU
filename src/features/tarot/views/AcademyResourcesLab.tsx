"use client";

import React, { useEffect, useMemo, useState } from "react";
import { getTarotArtworkPath, TAROT_78_DECK } from "../core";
import {
  ACADEMY_CURATED_RESOURCES,
  ACADEMY_LEARNING_ROADMAP,
  calculateTarotBirthProfile,
  FIVE_STEP_READING_PROTOCOL,
  QUESTION_REFRAME_EXAMPLES,
  RWS_SYMBOL_MOTIFS,
} from "../core/academyCurriculumDB";
import { useTarotApp } from "../app/TarotProvider";
import {
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Circle,
  ExternalLink,
  Eye,
  GraduationCap,
  Library,
  Sparkles,
} from "lucide-react";

type AcademyTargetSection =
  | "structure"
  | "spreads"
  | "practice"
  | "flashcards"
  | "quiz"
  | "achievements";

/** 1909 Rider-Waite Visual Symbolism Cross-Card Reference */
export function RwsSymbolMotifsSection() {
  const { openAtlasCard } = useTarotApp();

  const getCardName = (id: string) =>
    TAROT_78_DECK.find((c) => c.id === id)?.name ?? id;

  return (
    <section className="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[var(--accent-starlight)]">
            <Eye className="w-3.5 h-3.5" />
            1909 偉特圖像密碼庫
          </div>
          <h3 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)] mt-0.5">
            八大跨牌高頻象徵符號（點擊牌面直達原典）
          </h3>
        </div>
        <span className="tag-slip text-[11px]">看懂畫作就能免死背</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {RWS_SYMBOL_MOTIFS.map((motif) => (
          <div
            key={motif.id}
            className="rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5 space-y-2.5 flex flex-col justify-between"
          >
            <div className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="text-[14.5px] font-semibold text-[var(--text-main)]">
                  {motif.title}
                </h4>
                <span className="text-[11px] font-display-latin text-[var(--text-muted)] shrink-0">
                  {motif.enTitle}
                </span>
              </div>
              <p className="text-[13px] leading-[1.7] text-[var(--text-secondary)]">
                {motif.meaning}
              </p>
              <p className="text-[12px] leading-[1.65] text-[var(--text-muted)] border-l-2 border-[var(--accent-gold)] pl-2.5">
                {motif.readingTip}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[var(--border-subtle)]">
              {motif.cardIds.map((cardId) => (
                <button
                  key={cardId}
                  type="button"
                  onClick={() => openAtlasCard(cardId)}
                  className="group flex flex-col items-center gap-1 text-center touch-manipulation"
                >
                  <div className="w-full max-w-[68px] aspect-[2/3] rounded-md overflow-hidden bg-[#0e0d0b]">
                    <img
                      src={getTarotArtworkPath(cardId)}
                      alt={getCardName(cardId)}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </div>
                  <span className="text-[11px] font-medium text-[var(--text-secondary)] group-hover:text-[var(--accent-starlight)] leading-tight truncate max-w-full">
                    {getCardName(cardId)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Interactive Tarot Birth Card (Personality & Soul) + Dynamic Personal Year Card Calculator */
export function TarotBirthCardLab() {
  const { openAtlasCard } = useTarotApp();
  const [birthDate, setBirthDate] = useState("");
  const [currentYear, setCurrentYear] = useState<number>(2000);
  const [maxIsoDate, setMaxIsoDate] = useState<string>("");

  useEffect(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    setCurrentYear(y);
    setMaxIsoDate(`${y}-${m}-${day}`);
    setBirthDate((prev) => prev || `${y - 28}-${m}-${day}`);
  }, []);

  const profile = useMemo(
    () => calculateTarotBirthProfile(birthDate, currentYear),
    [birthDate, currentYear]
  );

  const getCard = (id: string) =>
    TAROT_78_DECK.find((c) => c.id === id) || TAROT_78_DECK[0];

  const cardsToShow = useMemo(() => {
    if (!profile) return [];
    const list: Array<{ role: string; sub: string; cardId: string }> = [
      {
        role: "本命性格牌",
        sub: "外在行為與人生舞台",
        cardId: profile.personalityCardId,
      },
      {
        role: "靈魂核心牌",
        sub: "內在渴望與畢生功課",
        cardId: profile.soulCardId,
      },
    ];
    if (profile.hiddenCardId) {
      list.push({
        role: "隱藏導師牌",
        sub: "19–10–1 特殊三角連結",
        cardId: profile.hiddenCardId,
      });
    }
    list.push({
      role: `${profile.yearTarget} 流年主牌`,
      sub: "當年度核心成長主題",
      cardId: profile.yearCardId,
    });
    return list;
  }, [profile]);

  return (
    <section className="surface-card rounded-2xl p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[var(--accent-starlight)]">
            <Sparkles className="w-3.5 h-3.5" />
            Mary K. Greer 塔羅生命數演算法
          </div>
          <h3 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)] mt-0.5">
            本命性格牌 × 靈魂牌 × {birthDate ? `${currentYear} ` : ""}流年主牌試算
          </h3>
          <p className="text-[13px] text-[var(--text-secondary)] mt-1 leading-[1.7]">
            輸入西曆出生日期，純離線推算與你最有共鳴的大阿爾克那原型，作為深入研讀 22 張大牌的個人起點。
          </p>
        </div>

        <label className="flex flex-col gap-1 shrink-0">
          <span className="text-[11.5px] font-medium text-[var(--text-muted)]">
            選擇西曆生日
          </span>
          <input
            type="date"
            value={birthDate}
            min="1920-01-01"
            max={maxIsoDate || undefined}
            onChange={(e) => setBirthDate(e.target.value)}
            className="min-h-[42px] px-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-reading-well)] text-[16px] sm:text-[14px] text-[var(--text-main)] font-mono focus:outline-none focus:border-[var(--accent-starlight)]"
          />
        </label>
      </div>

      {profile && (
        <div className="space-y-3">
          <div className="text-[12px] font-mono text-[var(--text-muted)] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] rounded-xl px-3 py-2">
            推算脈絡：{profile.formulaNote}
          </div>

          <div
            className={`grid grid-cols-1 ${
              cardsToShow.length >= 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3"
            } gap-3`}
          >
            {cardsToShow.map((slot) => {
              const card = getCard(slot.cardId);
              return (
                <button
                  key={`${slot.role}-${slot.cardId}`}
                  type="button"
                  onClick={() => openAtlasCard(card.id)}
                  className="group text-left rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] hover:border-[var(--accent-starlight)] p-3.5 flex items-start gap-3 transition-colors touch-manipulation"
                >
                  <div className="w-[64px] aspect-[2/3] rounded-lg overflow-hidden bg-[#0e0d0b] shrink-0">
                    <img
                      src={getTarotArtworkPath(card.id)}
                      alt={card.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <span className="pill-gold text-[10.5px] inline-block">
                      {slot.role}
                    </span>
                    <div className="text-[14.5px] font-serif-editorial font-semibold text-[var(--text-main)] leading-snug">
                      {card.name}
                    </div>
                    <div className="text-[11.5px] text-[var(--text-muted)]">
                      {slot.sub}
                    </div>
                    <p className="text-[12px] leading-[1.6] text-[var(--text-secondary)] line-clamp-2">
                      {card.uprightKeywords.slice(0, 3).join(" · ")}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}

/** 5-Step Reading Checklist, Question Reframing Coach, 4-Stage Learning Roadmap & Curated Resources */
export function AcademyStudyResourcesSection({
  onJumpSection,
}: {
  onJumpSection: (sec: AcademyTargetSection) => void;
}) {
  const { launchQuickDivination } = useTarotApp();
  const [checkedSteps, setCheckedSteps] = useState<string[]>([]);
  const [activeReframeId, setActiveReframeId] = useState(QUESTION_REFRAME_EXAMPLES[0].id);
  const [resourceFilter, setResourceFilter] = useState<"all" | "classic-book" | "open-source">("all");

  const activeReframe = useMemo(
    () =>
      QUESTION_REFRAME_EXAMPLES.find((q) => q.id === activeReframeId) ||
      QUESTION_REFRAME_EXAMPLES[0],
    [activeReframeId]
  );

  const toggleStep = (step: string) => {
    setCheckedSteps((prev) =>
      prev.includes(step) ? prev.filter((s) => s !== step) : [...prev, step]
    );
  };

  const filteredResources = useMemo(() => {
    if (resourceFilter === "all") return ACADEMY_CURATED_RESOURCES;
    return ACADEMY_CURATED_RESOURCES.filter((r) => r.kind === resourceFilter);
  }, [resourceFilter]);

  return (
    <div className="space-y-4">
      {/* Interactive Question Reframing Coach (Before -> After) */}
      <section className="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[var(--accent-starlight)]">
              <Sparkles className="w-3.5 h-3.5" />
              解牌第一順位實戰訓練
            </div>
            <h3 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)] mt-0.5">
              提問改寫教練（把被動猜測轉為清晰行動提問）
            </h3>
            <p className="text-[12.5px] text-[var(--text-muted)] mt-0.5">
              切換五大常見情境，直接對照「初學容易踩雷問法」與「高品質開放提問」，還可一鍵套用開牌
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {QUESTION_REFRAME_EXAMPLES.map((item) => {
            const active = item.id === activeReframe.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveReframeId(item.id)}
                className={`px-3 py-1.5 rounded-xl text-[12px] font-medium border transition-colors touch-manipulation ${
                  active
                    ? "bg-[#284664] text-[#f7f2e8] border-[#c9a66b]/45"
                    : "bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                }`}
              >
                {item.topic}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-xl bg-[#b04038]/6 border border-[#b04038]/25 p-3.5 space-y-1.5">
            <div className="text-[11.5px] font-semibold text-[#b04038]">
              較不建議的問法（被動／封閉）
            </div>
            <p className="text-[14px] font-medium text-[var(--text-main)] leading-[1.65]">
              「{activeReframe.beforeQuestion}」
            </p>
            <p className="text-[12px] leading-[1.65] text-[var(--text-secondary)]">
              問題所在：{activeReframe.whyWeak}
            </p>
          </div>

          <div className="rounded-xl bg-[#3c6e67]/8 border border-[#3c6e67]/35 p-3.5 space-y-2 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11.5px] font-semibold text-[#3c6e67]">
                  推薦改寫（以我為主詞 · 具時間軸）
                </span>
                <span className="pill-gold text-[10.5px]">{activeReframe.spreadLabel}</span>
              </div>
              <p className="text-[14px] font-semibold text-[var(--text-main)] leading-[1.65]">
                「{activeReframe.afterQuestion}」
              </p>
              <p className="text-[12px] leading-[1.65] text-[var(--text-secondary)]">
                改寫亮點：{activeReframe.whyBetter}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                launchQuickDivination(activeReframe.spreadId, activeReframe.afterQuestion)
              }
              className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[38px] rounded-xl bg-[#284664] text-[#f7f2e8] border border-[#c9a66b]/45 text-[12.5px] font-medium hover:bg-[#315477] transition-colors touch-manipulation"
            >
              直接用這個好問題開牌（{activeReframe.spreadLabel}）
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 5-Step Practical Reading Protocol */}
      <section className="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
              五步實戰解牌檢核表（可勾選練習）
            </h3>
            <p className="text-[12.5px] text-[var(--text-muted)] mt-0.5">
              照著這五個步驟讀牌，就算遇到陌生組合也能穩健串起完整脈絡
            </p>
          </div>
          <span className="pill-gold text-[11.5px] tabular-nums">
            已完成 {checkedSteps.length} / {FIVE_STEP_READING_PROTOCOL.length} 步
          </span>
        </div>

        <div className="space-y-2">
          {FIVE_STEP_READING_PROTOCOL.map((item) => {
            const done = checkedSteps.includes(item.step);
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => toggleStep(item.step)}
                className={`w-full text-left rounded-xl p-3.5 border transition-colors flex items-start gap-3 touch-manipulation ${
                  done
                    ? "bg-[#3c6e67]/8 border-[#3c6e67]/40"
                    : "bg-[var(--bg-reading-well)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                }`}
              >
                <span className="mt-0.5 shrink-0 text-[var(--accent-starlight)]">
                  {done ? (
                    <CheckCircle2 className="w-4 h-4 text-[#3c6e67]" />
                  ) : (
                    <Circle className="w-4 h-4 text-[var(--text-muted)]" />
                  )}
                </span>
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-mono font-semibold text-[#c9a66b] bg-[#284664] px-1.5 py-0.5 rounded">
                      STEP {item.step}
                    </span>
                    <span className="text-[14px] font-semibold text-[var(--text-main)]">
                      {item.title}
                    </span>
                    <span className="text-[11.5px] text-[var(--accent-starlight)]">
                      {item.focus}
                    </span>
                  </div>
                  <p className="text-[12.5px] leading-[1.65] text-[var(--text-secondary)]">
                    {item.tip}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4-Stage Learning Roadmap */}
      <section className="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-[var(--accent-gold)] shrink-0" />
            <h3 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
              四階塔羅進修路線圖（從入門到認證大師）
            </h3>
          </div>
          <span className="tag-slip text-[11px]">直連學院各實戰模組</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ACADEMY_LEARNING_ROADMAP.map((stage) => (
            <div
              key={stage.stage}
              className="rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-semibold text-[#c9a66b] bg-[#284664] px-2 py-0.5 rounded">
                    {stage.stage}
                  </span>
                  <span className="text-[11.5px] text-[var(--text-muted)]">
                    {stage.duration}
                  </span>
                </div>
                <h4 className="text-[15px] font-serif-editorial font-semibold text-[var(--text-main)]">
                  {stage.title}
                </h4>
                <p className="text-[13px] leading-[1.7] text-[var(--text-secondary)]">
                  {stage.goal}
                </p>
                <ul className="space-y-1 pt-1">
                  {stage.tasks.map((task) => (
                    <li
                      key={task}
                      className="text-[12.5px] leading-[1.6] text-[var(--text-secondary)] flex items-start gap-1.5"
                    >
                      <span className="text-[var(--accent-gold)] font-bold shrink-0">·</span>
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onJumpSection(stage.targetSection)}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[40px] rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] text-[12.5px] font-medium text-[var(--text-main)] hover:border-[var(--accent-starlight)] hover:text-[var(--accent-starlight)] transition-colors touch-manipulation"
              >
                {stage.actionLabel}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Curated Classical Bibliography & GitHub Open-Source Study Library */}
      <section className="surface-card rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-2.5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[var(--accent-starlight)]">
              <Library className="w-3.5 h-3.5" />
              經典原典書目 × 開源研究譜系
            </div>
            <h3 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)] mt-0.5">
              精選學習資源與國際開源塔羅專案
            </h3>
            <p className="text-[13px] text-[var(--text-secondary)] mt-1 leading-[1.7]">
              收錄偉特塔羅必讀經典著作與全球開源社群維護的牌庫資料集、卡巴拉／元素尊貴計算引擎，提供進一步深造參考。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "all", label: "全部資源" },
                { id: "classic-book", label: "經典原典書單" },
                { id: "open-source", label: "GitHub 開源專案" },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setResourceFilter(f.id)}
                className={`px-3 py-1.5 rounded-xl text-[12px] font-medium border transition-colors touch-manipulation ${
                  resourceFilter === f.id
                    ? "bg-[#284664] text-[#f7f2e8] border-[#c9a66b]/45"
                    : "bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredResources.map((res) => (
            <div
              key={res.id}
              className="rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-4 flex flex-col justify-between gap-2.5"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span
                    className={`text-[11px] font-medium px-2 py-0.5 rounded-md ${
                      res.kind === "classic-book"
                        ? "pill-gold"
                        : "bg-[#284664]/12 text-[var(--accent-starlight)] border border-[var(--accent-starlight)]/25"
                    }`}
                  >
                    {res.tier}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)] font-mono truncate max-w-[220px]">
                    <BookMarked className="w-3 h-3 shrink-0" />
                    {res.authorOrRepo}
                  </span>
                </div>
                <h4 className="text-[14.5px] font-serif-editorial font-semibold text-[var(--text-main)] leading-snug">
                  {res.title}
                </h4>
                <p className="text-[13px] leading-[1.7] text-[var(--text-secondary)]">
                  {res.summary}
                </p>
              </div>

              <div className="pt-2 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
                <p className="text-[12px] text-[var(--text-muted)] leading-[1.6] flex-1 min-w-0">
                  重點：{res.takeaway}
                </p>
                {res.url && (
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] text-[11.5px] font-medium text-[var(--accent-starlight)] hover:border-[var(--accent-starlight)] transition-colors shrink-0 touch-manipulation"
                  >
                    GitHub
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
