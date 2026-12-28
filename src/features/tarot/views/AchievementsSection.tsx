"use client";

import React, { useMemo, useState } from "react";
import { TAROT_78_DECK, type TarotSuit } from "../core";
import {
  ACHIEVEMENT_DEFS,
  buildAchievementContext,
  computeMasteryScore,
  computeTotalXp,
  getDailyQuests,
  getLevelInfo,
  rarityMeta,
  type AchievementCategory,
  type AchievementProgressState,
} from "../core/achievements";
import { loadSRSStore } from "../core/flashcardSRS";
import { useTarotApp } from "../app/TarotProvider";
import {
  Award,
  CheckCircle2,
  Copy,
  Flame,
  Lock,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from "lucide-react";

const CATEGORY_FILTERS: Array<{ id: "all" | AchievementCategory; label: string }> = [
  { id: "all", label: "全部 24 枚" },
  { id: "quiz", label: "答題里程碑" },
  { id: "mastery", label: "模式專精" },
  { id: "srs", label: "記憶圖譜" },
  { id: "ritual", label: "實踐習慣" },
];

const SUIT_META: Array<{ suit: TarotSuit; label: string }> = [
  { suit: "major", label: "大阿爾克那（22）" },
  { suit: "wands", label: "權杖 · 火（14）" },
  { suit: "cups", label: "聖杯 · 水（14）" },
  { suit: "swords", label: "寶劍 · 風（14）" },
  { suit: "pentacles", label: "錢幣 · 土（14）" },
];

export function AchievementsSection({
  state,
  onTogglePin,
}: {
  state: AchievementProgressState;
  onTogglePin?: (badgeId: string) => void;
}) {
  const { quizStats, dailyStreak, journal, favoriteCardIds, openAtlasCard } =
    useTarotApp();
  const [cat, setCat] = useState<"all" | AchievementCategory>("all");
  const [copied, setCopied] = useState(false);

  const srsStore = useMemo(() => loadSRSStore(), [state.totalSrsReviews]);

  const evalCtx = useMemo(
    () =>
      buildAchievementContext({
        state,
        quizAnswered: quizStats.answered,
        quizCorrect: quizStats.correct,
        quizBestStreak: quizStats.bestStreak,
        dailyStreak,
        journalCount: journal.length,
        favoriteCount: favoriteCardIds.length,
      }),
    [state, quizStats, dailyStreak, journal.length, favoriteCardIds.length]
  );

  const totalXp = useMemo(() => computeTotalXp(evalCtx), [evalCtx]);
  const masteryScore = useMemo(() => computeMasteryScore(evalCtx), [evalCtx]);
  const levelInfo = useMemo(() => getLevelInfo(totalXp), [totalXp]);
  const dailyQuests = useMemo(() => getDailyQuests(evalCtx), [evalCtx]);

  const unlockedCount = Object.keys(state.unlocked).length;
  const filteredDefs = useMemo(() => {
    if (cat === "all") return ACHIEVEMENT_DEFS;
    return ACHIEVEMENT_DEFS.filter((d) => d.category === cat);
  }, [cat]);

  const handleCopyReport = async () => {
    const lines = [
      `GENSHU | TAROT 塔羅學院學習成就報告`,
      `段位：Lv.${levelInfo.level} ${levelInfo.title}（${levelInfo.currentXp} XP）`,
      `綜合精通指數：${masteryScore} / 100｜已解鎖勳章：${unlockedCount} / ${ACHIEVEMENT_DEFS.length}`,
      `測驗答題：${quizStats.correct} / ${quizStats.answered}（最佳連對 ${quizStats.bestStreak}）`,
      `段位模擬考最佳：${state.bestSprintScore} / 10｜閃電考最佳：${state.bestLightningScore} 題`,
      `記憶翻卡複習：${state.totalSrsReviews} 次（熟練 ${evalCtx.srsMasteredCards} / 78 張）`,
      `連續定心天數：${dailyStreak} 天｜日誌累積：${journal.length} 則`,
    ];
    const text = lines.join("\n");
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch {
      // Fall through to legacy textarea copy
    }
    if (!ok && typeof document !== "undefined") {
      try {
        const el = document.createElement("textarea");
        el.value = text;
        el.setAttribute("readonly", "");
        el.style.position = "fixed";
        el.style.top = "-9999px";
        el.style.opacity = "0";
        document.body.appendChild(el);
        el.select();
        ok = document.execCommand("copy");
        document.body.removeChild(el);
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formatUnlockDate = (ts?: number) => {
    if (!ts) return "";
    const d = new Date(ts);
    return `${d.getMonth() + 1}/${d.getDate()} 解鎖`;
  };

  return (
    <div className="space-y-4">
      {/* Level & XP Hero Card */}
      <div className="surface-card rounded-[3px] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-16 h-16 rounded-[3px] bg-[#284664] border border-[var(--gold-on-dark)]/55 text-[var(--gold-on-dark)] flex flex-col items-center justify-center shrink-0">
              <span className="text-[length:var(--type-meta)] font-display-latin tracking-widest opacity-85">
                LEVEL
              </span>
              <span className="text-[24px] font-display-latin font-bold leading-none mt-0.5 tabular-nums">
                {levelInfo.level}
              </span>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-[18px] font-serif-editorial font-semibold text-[var(--text-main)]">
                  {levelInfo.title}
                </h3>
                <span className="pill-gold text-[length:var(--type-meta)] tabular-nums">
                  {unlockedCount} / {ACHIEVEMENT_DEFS.length} 枚勳章
                </span>
                <span className="tag-slip text-[length:var(--type-meta)] tabular-nums">
                  精通指數 {masteryScore} / 100
                </span>
              </div>
              <p className="text-[13px] text-[var(--text-secondary)] mt-1 tabular-nums">
                {levelInfo.isMax
                  ? `已達最高段位 · 總經驗 ${levelInfo.currentXp} XP`
                  : `總經驗 ${levelInfo.currentXp} / ${levelInfo.nextLevelXp} XP（還差 ${Math.max(
                      0,
                      levelInfo.nextLevelXp - levelInfo.currentXp
                    )} XP 升級）`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyReport}
            className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[40px] rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] text-[13px] font-medium text-[var(--text-main)] hover:border-[var(--accent-starlight)] transition-colors touch-manipulation shrink-0"
          >
            {copied ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-jade)]" />
                已複製成就報告
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[var(--accent-starlight)]" />
                複製成就報告
              </>
            )}
          </button>
        </div>

        {/* Pinned Showcase Badges */}
        {state.pinnedIds.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">置頂展示：</span>
            {state.pinnedIds.map((pid) => {
              const def = ACHIEVEMENT_DEFS.find((d) => d.id === pid);
              if (!def) return null;
              return (
                <button
                  key={pid}
                  type="button"
                  onClick={() => onTogglePin?.(pid)}
                  title="點擊取消置頂"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#284664] text-[var(--gold-on-dark)] border border-[var(--gold-on-dark)]/55 text-[length:var(--type-meta)] font-medium"
                >
                  <Trophy className="w-3 h-3" />
                  {def.title}
                </button>
              );
            })}
          </div>
        )}

        {/* XP Bar */}
        <div className="space-y-1.5">
          <div className="h-2 rounded-full bg-[var(--bg-reading-well)] overflow-hidden">
            <div
              className="h-full bg-[#284664] transition-all duration-500"
              style={{ width: `${levelInfo.progressPct}%` }}
            />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1.5">
            <div className="rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] px-3 py-2 flex items-center justify-between">
              <span className="text-[length:var(--type-meta)] text-[var(--text-muted)] inline-flex items-center gap-1">
                <Trophy className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                段位考最佳
              </span>
              <span className="text-[13.5px] font-semibold text-[var(--text-main)] tabular-nums">
                {state.bestSprintScore}/10
              </span>
            </div>
            <div className="rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] px-3 py-2 flex items-center justify-between">
              <span className="text-[length:var(--type-meta)] text-[var(--text-muted)] inline-flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-[var(--accent-cinnabar)]" />
                閃電考最佳
              </span>
              <span className="text-[13.5px] font-semibold text-[var(--text-main)] tabular-nums">
                {state.bestLightningScore} 題
              </span>
            </div>
            <div className="rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] px-3 py-2 flex items-center justify-between">
              <span className="text-[length:var(--type-meta)] text-[var(--text-muted)] inline-flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[var(--accent-jade)]" />
                翻卡熟練
              </span>
              <span className="text-[13.5px] font-semibold text-[var(--text-main)] tabular-nums">
                {evalCtx.srsMasteredCards}/78
              </span>
            </div>
            <div className="rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] px-3 py-2 flex items-center justify-between">
              <span className="text-[length:var(--type-meta)] text-[var(--text-muted)] inline-flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-[var(--accent-cinnabar)]" />
                連續定心
              </span>
              <span className="text-[13.5px] font-semibold text-[var(--text-main)] tabular-nums">
                {dailyStreak} 天
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Quests */}
      <div className="surface-card rounded-[3px] p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)] inline-flex items-center gap-1.5">
            <Target className="w-4 h-4 text-[var(--accent-cinnabar)]" />
            今日三項修煉任務
          </h4>
          <span className="text-[12px] text-[var(--text-muted)] tabular-nums">
            已完成 {dailyQuests.filter((q) => q.completed).length} / 3
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {dailyQuests.map((q) => {
            const pct = Math.round((q.current / q.goal) * 100);
            return (
              <div
                key={q.id}
                className={`rounded-[3px] border p-3.5 space-y-2 ${
                  q.completed
                    ? "border-[var(--accent-jade)]/45 bg-[var(--accent-jade-bg)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-reading-well)]"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="text-[13.5px] font-semibold text-[var(--text-main)]">
                    {q.title}
                  </div>
                  <span className="text-[length:var(--type-meta)] font-mono text-[var(--accent-gold)] shrink-0">
                    +{q.xp} XP
                  </span>
                </div>
                <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">
                  {q.desc}
                </p>
                <div className="space-y-1">
                  <div className="h-1.5 rounded-full bg-[var(--bg-card)] overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        q.completed ? "bg-[var(--accent-jade)]" : "bg-[#284664]"
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] tabular-nums flex justify-between">
                    <span>{q.completed ? "今日已達成" : "進行中"}</span>
                    <span>
                      {q.current} / {q.goal}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 16 Badge Achievement Hall */}
      <div className="surface-card rounded-[3px] p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)] inline-flex items-center gap-1.5">
            <Award className="w-4 h-4 text-[var(--accent-gold)]" />
            成就勳章殿堂
          </h4>
          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORY_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setCat(f.id)}
                className={`min-h-[40px] sm:min-h-[34px] px-3 py-1.5 rounded-[4px] text-[12px] font-medium whitespace-nowrap border transition-colors touch-manipulation ${
                  cat === f.id
                    ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/45"
                    : "bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filteredDefs.map((def) => {
            const current = Math.min(def.goal, def.getCurrent(evalCtx));
            const unlockedTs = state.unlocked[def.id];
            const isUnlocked = Boolean(unlockedTs);
            const pct = Math.min(100, Math.round((current / def.goal) * 100));
            const r = rarityMeta(def.rarity);
            return (
              <div
                key={def.id}
                className={`rounded-[3px] border p-3.5 space-y-2 transition-colors ${
                  isUnlocked
                    ? "border-[var(--gold-on-dark)]/55 bg-[var(--bg-card-elevated)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-reading-well)] opacity-90"
                }`}
              >
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-[3px] border flex items-center justify-center shrink-0 ${
                        isUnlocked
                          ? "bg-[#284664] text-[var(--gold-on-dark)] border-[var(--gold-on-dark)]/55"
                          : "bg-[var(--bg-card)] text-[var(--text-muted)] border-[var(--border-subtle)]"
                      }`}
                    >
                      {isUnlocked ? (
                        <Trophy className="w-4 h-4" />
                      ) : (
                        <Lock className="w-3.5 h-3.5" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[14px] font-semibold text-[var(--text-main)]">
                          {def.title}
                        </span>
                        <span
                          className={`text-[length:var(--type-meta)] px-1.5 py-0.5 rounded border font-medium ${r.badgeCls}`}
                        >
                          {r.label}
                        </span>
                      </div>
                      <p className="text-[12.5px] text-[var(--text-secondary)] mt-0.5 leading-relaxed">
                        {def.desc}
                      </p>
                    </div>
                  </div>
                  <span className="text-[length:var(--type-meta)] font-mono text-[var(--accent-gold)] shrink-0">
                    +{def.xp} XP
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="h-1.5 rounded-full bg-[var(--bg-card)] overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        isUnlocked ? "bg-[var(--gold-on-dark)]" : "bg-[#284664]/60"
                      }`}
                      style={{ width: `${isUnlocked ? 100 : pct}%` }}
                    />
                  </div>
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] tabular-nums flex justify-between">
                    <span className="inline-flex items-center gap-2">
                      <span>
                        {isUnlocked
                          ? formatUnlockDate(unlockedTs) || "已解鎖"
                          : def.categoryLabel}
                      </span>
                      {isUnlocked && onTogglePin && (
                        <button
                          type="button"
                          onClick={() => onTogglePin(def.id)}
                          className={`text-[length:var(--type-meta)] underline-offset-2 hover:underline ${
                            state.pinnedIds.includes(def.id)
                              ? "text-[var(--accent-gold)] font-medium"
                              : "text-[var(--text-muted)]"
                          }`}
                        >
                          {state.pinnedIds.includes(def.id) ? "已置頂" : "置頂展示"}
                        </button>
                      )}
                    </span>
                    <span>
                      {isUnlocked ? "已達成" : `${current} / ${def.goal} ${def.unit}`}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 78-Card Cross-Linked Mastery Heatmap */}
      <div className="surface-card rounded-[3px] p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
            78 張牌組熟練度圖譜
          </h4>
          <div className="flex items-center gap-3 text-[length:var(--type-meta)] text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-sm bg-[var(--bg-reading-well)] border border-[var(--border-subtle)]" />
              未接觸
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-sm bg-[var(--gold-on-dark)]/45" />
              學習中
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#284664]" />
              熟練 (Box 3–4)
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#3c6e67]" />
              精通 (Box 5)
            </span>
          </div>
        </div>

        <div className="space-y-3">
          {SUIT_META.map((s) => {
            const cards = TAROT_78_DECK.filter((c) => c.suit === s.suit);
            return (
              <div key={s.suit} className="space-y-1.5">
                <div className="text-[12px] font-medium text-[var(--text-secondary)]">
                  {s.label}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cards.map((card) => {
                    const prog = srsStore[card.id];
                    const box = prog?.box ?? -1;
                    let cls =
                      "bg-[var(--bg-reading-well)] border-[var(--border-subtle)] text-[var(--text-muted)]";
                    if (box >= 5) {
                      cls = "bg-[#3c6e67] border-[#3c6e67] text-[#f7f2e8]";
                    } else if (box >= 3) {
                      cls = "bg-[#284664] border-[var(--gold-on-dark)]/45 text-[#f7f2e8]";
                    } else if (box >= 0 && prog && prog.reviews > 0) {
                      cls = "bg-[var(--gold-on-dark)]/35 border-[var(--gold-on-dark)]/55 text-[var(--text-main)]";
                    }
                    return (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => openAtlasCard(card.id)}
                        title={`${card.name}（${box >= 0 && prog?.reviews ? `Box ${box}` : "未接觸"}）`}
                        className={`px-2 py-1 rounded-md border text-[length:var(--type-meta)] leading-none transition-transform hover:scale-105 touch-manipulation ${cls}`}
                      >
                        {card.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
