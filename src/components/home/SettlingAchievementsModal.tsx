"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Award, CalendarDays, Check, Flame, Gift, Lock, Sparkles, Wind, X } from "lucide-react";
import { GENSHU_MASCOT_TRIO } from "@/lib/mascot/genshuTrioProfile";
import { resolveCompanionBondTier } from "@/lib/mascot/mascotCompanionBank";
import {
  ACHIEVEMENT_RARITY_META,
  buildRecentStampCalendar,
  countUnclaimedAchievementRewards,
  getEffectiveDailyLimits,
  getEffectiveMaxDailyBondXp,
  type AchievementCategory,
  type DailyCompanionQuota,
  type EvaluatedAchievement,
  type SettlingCheckinEntry,
  type SettlingMetrics,
} from "@/lib/mascot/companionAchievements";

const SONG_EASE = [0.22, 1, 0.36, 1] as const;

export interface SettlingAchievementsModalProps {
  open: boolean;
  onClose: () => void;
  todayKey: string;
  log: SettlingCheckinEntry[];
  metrics: SettlingMetrics;
  dailyQuota: DailyCompanionQuota;
  achievements: EvaluatedAchievement[];
  bondXp: number;
  sealedToday: boolean;
  onStartSettlingRitual: () => void;
  initialTab?: "checkin" | "achievements";
  activeMascotName?: string;
  onClaimAchievementReward?: (achievementId: string, rewardXp: number) => void;
  onClaimAllAchievementRewards?: () => void;
}

function formatTimeShort(ts: number): string {
  try {
    return new Date(ts).toLocaleTimeString("zh-TW", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  } catch {
    return "";
  }
}

export function SettlingAchievementsModal({
  open,
  onClose,
  todayKey,
  log,
  metrics,
  dailyQuota,
  achievements,
  bondXp,
  sealedToday,
  onStartSettlingRitual,
  initialTab = "checkin",
  activeMascotName,
  onClaimAchievementReward,
  onClaimAllAchievementRewards,
}: SettlingAchievementsModalProps) {
  const prefersReduced = useReducedMotion();
  const [activeTab, setActiveTab] = useState<"checkin" | "achievements">(initialTab);
  const [categoryFilter, setCategoryFilter] = useState<"all" | AchievementCategory>("all");

  useEffect(() => {
    if (open) setActiveTab(initialTab);
  }, [open, initialTab]);

  const unlockedCount = useMemo(
    () => achievements.filter((a) => a.unlocked).length,
    [achievements]
  );

  const unclaimedSummary = useMemo(
    () => countUnclaimedAchievementRewards(achievements),
    [achievements]
  );

  const completionPct = useMemo(
    () => (achievements.length > 0 ? Math.round((unlockedCount / achievements.length) * 100) : 0),
    [unlockedCount, achievements.length]
  );

  const calendarDays = useMemo(
    () => buildRecentStampCalendar(log, todayKey, 14),
    [log, todayKey]
  );

  const filteredAchievements = useMemo(() => {
    const list =
      categoryFilter === "all"
        ? achievements
        : achievements.filter((a) => a.def.category === categoryFilter);
    return [...list].sort((a, b) => {
      const aClaimable = a.unlocked && !a.claimed ? 1 : 0;
      const bClaimable = b.unlocked && !b.claimed ? 1 : 0;
      if (aClaimable !== bClaimable) return bClaimable - aClaimable;
      if (a.unlocked !== b.unlocked) return a.unlocked ? -1 : 1;
      return b.progressPct - a.progressPct;
    });
  }, [achievements, categoryFilter]);

  const { tier } = resolveCompanionBondTier(bondXp);
  const effectiveLimits = getEffectiveDailyLimits(tier.level);
  const effectiveMaxXp = getEffectiveMaxDailyBondXp(tier.level);

  return (
    <AnimatePresence>
      {open && (
        <m.div
          role="dialog"
          aria-modal="true"
          aria-label="定心打卡紀錄與書房成就"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3.5 sm:p-4 bg-black/55 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <m.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.26, ease: SONG_EASE }}
            className="relative w-full max-w-lg max-h-[88dvh] flex flex-col rounded-2xl surface-card border border-[var(--border-strong)] overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-2 px-5 pt-5 pb-3 border-b border-[var(--border-subtle)]/70 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src="/mascot/emblems/achievement-medallion.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-9 h-9 object-contain shrink-0 select-none"
                  loading="lazy"
                  decoding="async"
                />
                <div className="min-w-0">
                  <h2 className="font-serif-editorial text-base font-bold text-[var(--text-main)] leading-tight">
                    定心打卡與成就錄
                  </h2>
                  <p className="text-[length:var(--type-meta)] text-[var(--text-muted)] mt-0.5">
                    已解鎖 {unlockedCount} / {achievements.length} 枚書房徽章（{completionPct}%）· Lv.{tier.level}{" "}
                    {tier.title}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="關閉打卡與成就視窗"
                className="w-8 h-8 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-main)] cursor-pointer transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 4-Tile KPI Summary Strip */}
            <div className="grid grid-cols-4 gap-2 px-5 pt-3.5 shrink-0">
              <div className="rounded-xl surface-elevated border border-[var(--border-subtle)] px-2.5 py-2 text-center">
                <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">目前連續</div>
                <div className="font-mono text-base font-bold tone-cinnabar leading-tight mt-0.5">
                  {metrics.currentStreak}
                  <span className="text-[length:var(--type-meta)] font-normal ml-0.5">天</span>
                </div>
              </div>
              <div className="rounded-xl surface-elevated border border-[var(--border-subtle)] px-2.5 py-2 text-center">
                <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">最佳紀錄</div>
                <div className="font-mono text-base font-bold tone-gold leading-tight mt-0.5">
                  {metrics.bestStreak}
                  <span className="text-[length:var(--type-meta)] font-normal ml-0.5">天</span>
                </div>
              </div>
              <div className="rounded-xl surface-elevated border border-[var(--border-subtle)] px-2.5 py-2 text-center">
                <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">累計定心</div>
                <div className="font-mono text-base font-bold tone-brand leading-tight mt-0.5">
                  {metrics.totalSessions}
                  <span className="text-[length:var(--type-meta)] font-normal ml-0.5">次</span>
                </div>
              </div>
              <div className="rounded-xl surface-elevated border border-[var(--border-subtle)] px-2.5 py-2 text-center">
                <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">解鎖成就</div>
                <div className="font-mono text-base font-bold text-[var(--text-main)] leading-tight mt-0.5">
                  {unlockedCount}
                  <span className="text-[length:var(--type-meta)] font-normal text-[var(--text-muted)]">
                    /{achievements.length}
                  </span>
                </div>
              </div>
            </div>

            {/* Mode Tabs */}
            <div className="px-5 pt-3 shrink-0">
              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl surface-elevated border border-[var(--border-subtle)]">
                <button
                  type="button"
                  onClick={() => setActiveTab("checkin")}
                  className={`rounded-lg py-2 px-3 text-xs font-serif-editorial inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    activeTab === "checkin"
                      ? "bg-[var(--accent-brand)] text-white font-semibold"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                  }`}
                >
                  <CalendarDays className="w-3.5 h-3.5" />
                  <span>定心打卡與額度</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("achievements")}
                  className={`rounded-lg py-2 px-3 text-xs font-serif-editorial inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    activeTab === "achievements"
                      ? "bg-[var(--accent-brand)] text-white font-semibold"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                  }`}
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>
                    書房成就 ({unlockedCount}/{achievements.length})
                  </span>
                  {unclaimedSummary.count > 0 && (
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[length:var(--type-meta)] font-mono font-semibold leading-none ${
                        activeTab === "achievements"
                          ? "bg-white/25 text-white"
                          : "bg-[var(--accent-cinnabar)] text-white"
                      }`}
                    >
                      {unclaimedSummary.count}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {activeTab === "checkin" ? (
                <>
                  {/* Today's Interaction Quota Breakdown */}
                  <div className="rounded-xl surface-elevated border border-[var(--border-subtle)] p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <img
                          src="/mascot/emblems/study-tea-cup.svg"
                          alt=""
                          aria-hidden="true"
                          className="w-4 h-4 object-contain select-none"
                          loading="lazy"
                          decoding="async"
                        />
                        <span className="font-serif-editorial text-xs font-semibold text-[var(--text-main)]">
                          今日互動默契額度（午夜重置）
                        </span>
                      </div>
                      <span className="text-[length:var(--type-meta)] font-mono tone-brand font-semibold">
                        {dailyQuota.xpEarnedToday} / {effectiveMaxXp} XP
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-1.5 text-[length:var(--type-meta)]">
                      {(
                        [
                          { label: "摸摸頭", used: dailyQuota.pet, max: effectiveLimits.pet },
                          { label: "餵點心", used: dailyQuota.snack, max: effectiveLimits.snack },
                          { label: "聽笑話", used: dailyQuota.joke, max: effectiveLimits.joke },
                          { label: "一言籤", used: dailyQuota.slip, max: effectiveLimits.slip },
                          { label: "此刻心情", used: dailyQuota.mood, max: effectiveLimits.mood },
                          { label: "定心獎勵", used: dailyQuota.ritualXp, max: effectiveLimits.ritualXp },
                        ] as const
                      ).map((row) => {
                        const done = row.used >= row.max;
                        return (
                          <div
                            key={row.label}
                            className={`rounded-lg border px-2 py-1.5 flex items-center justify-between ${
                              done
                                ? "pill-gold border-[var(--accent-gold)]/50"
                                : "bg-[var(--bg-card)] border-[var(--border-subtle)]"
                            }`}
                          >
                            <span className="text-[var(--text-secondary)]">{row.label}</span>
                            <span className="font-mono font-bold text-[var(--text-main)]">
                              {row.used}/{row.max}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* 14-Day Cinnabar Stamp Calendar */}
                  <div className="rounded-xl surface-elevated border border-[var(--border-subtle)] p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif-editorial text-xs font-semibold text-[var(--text-main)]">
                        近 14 日硃砂定心印曆
                      </span>
                      <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                        累計打卡 {metrics.uniqueDays} 天
                      </span>
                    </div>

                    <div className="grid grid-cols-7 gap-1.5">
                      {calendarDays.map((day) => {
                        const stamped = day.count > 0;
                        return (
                          <div
                            key={day.dateKey}
                            title={
                              stamped
                                ? `${day.dateKey} · 定心 ${day.count} 次（${day.lastModeLabel ?? "定心"}）`
                                : `${day.dateKey} · 尚無打卡`
                            }
                            className={`rounded-xl border py-1.5 px-1 flex flex-col items-center justify-between gap-1 transition-colors ${
                              stamped
                                ? "pill-cinnabar border-[var(--accent-cinnabar)]/55"
                                : day.isToday
                                ? "bg-[var(--bg-card)] border-[var(--accent-brand)] border-dashed"
                                : "bg-[var(--bg-card)] border-[var(--border-subtle)]"
                            }`}
                          >
                            <span className="text-[length:var(--type-meta)] text-[var(--text-muted)] leading-none">
                              {day.isToday ? "今日" : day.weekdayLabel}
                            </span>
                            {stamped ? (
                              <img
                                src="/mascot/emblems/cinnabar-seal-hanko.svg"
                                alt="已落印"
                                className="w-6 h-6 object-contain select-none"
                                loading="lazy"
                                decoding="async"
                              />
                            ) : (
                              <span className="w-6 h-6 rounded-md border border-[var(--border-subtle)]/80 flex items-center justify-center text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
                                {day.dayNum}
                              </span>
                            )}
                            <span className="text-[length:var(--type-meta)] font-mono leading-none opacity-85">
                              {stamped ? `${day.count}次` : `${day.dayNum}日`}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Recent Check-in Log */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif-editorial text-xs font-semibold text-[var(--text-main)]">
                        最近定心留痕
                      </h3>
                      <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                        僅儲存在本機裝置
                      </span>
                    </div>

                    {log.length === 0 ? (
                      <div className="rounded-xl surface-elevated border border-dashed border-[var(--border-strong)] p-5 text-center space-y-2">
                        <img
                          src="/mascot/emblems/celadon-lantern.svg"
                          alt=""
                          aria-hidden="true"
                          className="w-10 h-10 mx-auto object-contain opacity-85"
                          loading="lazy"
                          decoding="async"
                        />
                        <p className="text-xs font-medium text-[var(--text-secondary)]">
                          還沒有留下紀錄，今天呼吸三次就是第一筆
                        </p>
                        <p className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                          完成一次三息呼吸或九響敲木魚，即可蓋下第一枚硃砂定心印並解鎖徽章。
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        {log.slice(0, 8).map((entry) => {
                          const mascot = GENSHU_MASCOT_TRIO[entry.mascotId] ?? GENSHU_MASCOT_TRIO.yaoni;
                          return (
                            <div
                              key={entry.id}
                              className="rounded-xl surface-elevated border border-[var(--border-subtle)] px-3 py-2 flex items-center justify-between gap-2.5"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <img
                                  src={mascot.stickerSrcs[0].src}
                                  alt={mascot.nameZh}
                                  className="w-8 h-8 object-contain shrink-0 select-none"
                                  loading="lazy"
                                  decoding="async"
                                />
                                <div className="min-w-0">
                                  <div className="text-xs font-semibold text-[var(--text-main)] truncate">
                                    {entry.modeLabel}
                                  </div>
                                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                                    {mascot.nameZh}陪伴 · {entry.dateKey} {formatTimeShort(entry.timestamp)}
                                  </div>
                                </div>
                              </div>
                              <span className="px-2 py-0.5 rounded-md pill-cinnabar text-[length:var(--type-meta)] font-serif-editorial font-semibold shrink-0">
                                已落印
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <>
                  {/* Claimable Achievement XP Banner */}
                  {unclaimedSummary.count > 0 && onClaimAllAchievementRewards && (
                    <div className="rounded-xl pill-gold border border-[var(--accent-gold)]/65 px-3.5 py-2.5 flex items-center justify-between gap-2.5">
                      <div className="flex items-center gap-2 min-w-0">
                        <Gift className="w-4 h-4 tone-cinnabar shrink-0" />
                        <div className="min-w-0">
                          <p className="text-xs font-serif-editorial font-semibold text-[var(--text-main)] truncate">
                            有 {unclaimedSummary.count} 枚成就獎勵待領取（+{unclaimedSummary.totalXp} XP）
                          </p>
                          <p className="text-[11.5px] text-[var(--text-secondary)] truncate">
                            將全數注入目前值守的{activeMascotName || "書房靈獸"}默契值
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={onClaimAllAchievementRewards}
                        className="px-3 py-1.5 rounded-lg bg-[var(--accent-cinnabar)] text-white text-[length:var(--type-meta)] font-serif-editorial font-semibold hover:opacity-90 transition-opacity cursor-pointer shrink-0"
                      >
                        一鍵領取
                      </button>
                    </div>
                  )}

                  {/* 5-Category Filter Pills */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {(
                      [
                        { id: "all", label: `全部 (${achievements.length})` },
                        { id: "settling", label: "定心打卡" },
                        { id: "companion", label: "靈獸互動" },
                        { id: "study", label: "書房雅趣" },
                        { id: "occasion", label: "歲時奇遇" },
                        { id: "milestone", label: "養成里程碑" },
                      ] as const
                    ).map((cat) => {
                      const active = categoryFilter === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setCategoryFilter(cat.id)}
                          className={`px-2.5 py-1 rounded-full border text-[length:var(--type-meta)] transition-colors cursor-pointer ${
                            active
                              ? "pill-brand border-[var(--accent-brand)] font-semibold"
                              : "surface-elevated border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                          }`}
                        >
                          {cat.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Achievement Cards */}
                  <div className="space-y-2">
                    {filteredAchievements.map((item) => {
                      const rarityMeta = ACHIEVEMENT_RARITY_META[item.def.rarity];
                      const isSecretLocked = Boolean(item.def.hidden && !item.unlocked);
                      const canClaim = item.unlocked && !item.claimed && Boolean(onClaimAchievementReward);

                      return (
                        <div
                          key={item.def.id}
                          className={`rounded-xl border p-3 flex items-start gap-3 transition-colors ${
                            canClaim
                              ? "pill-gold border-[var(--accent-cinnabar)]/60"
                              : item.unlocked
                              ? "surface-elevated border-[var(--accent-gold)]/55"
                              : "surface-elevated border-[var(--border-subtle)] opacity-85"
                          }`}
                        >
                          <div
                            className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${
                              item.unlocked
                                ? "pill-gold border-[var(--accent-gold)]/50"
                                : "bg-[var(--bg-card)] border-[var(--border-subtle)] grayscale opacity-60"
                            }`}
                          >
                            {isSecretLocked ? (
                              <Lock className="w-4 h-4 text-[var(--text-muted)]" />
                            ) : (
                              <img
                                src={item.def.emblemSrc}
                                alt=""
                                aria-hidden="true"
                                className="w-7 h-7 object-contain select-none"
                                loading="lazy"
                                decoding="async"
                              />
                            )}
                          </div>

                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-1.5 min-w-0 flex-wrap">
                                <span className="font-serif-editorial text-xs font-semibold text-[var(--text-main)] truncate">
                                  {isSecretLocked ? "隱藏奇遇徽章" : item.def.title}
                                </span>
                                <span
                                  className={`text-[length:var(--type-meta)] px-1.5 py-0.5 rounded font-serif-editorial font-semibold shrink-0 ${rarityMeta.pillClass}`}
                                >
                                  {rarityMeta.label}
                                </span>
                                <span className="text-[length:var(--type-meta)] px-1.5 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-muted)] shrink-0">
                                  {item.def.categoryLabel}
                                </span>
                              </div>
                              {canClaim ? (
                                <button
                                  type="button"
                                  onClick={() =>
                                    onClaimAchievementReward?.(item.def.id, item.def.rewardXp)
                                  }
                                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[var(--accent-cinnabar)] text-white text-[length:var(--type-meta)] font-mono font-semibold hover:opacity-90 transition-opacity cursor-pointer shrink-0"
                                >
                                  <Gift className="w-3 h-3" />
                                  <span>+{item.def.rewardXp} XP</span>
                                </button>
                              ) : item.unlocked ? (
                                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md pill-gold text-[length:var(--type-meta)] font-semibold shrink-0">
                                  <Check className="w-2.5 h-2.5" />
                                  {item.claimed ? "已領獎" : "已解鎖"}
                                </span>
                              ) : (
                                <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)] shrink-0">
                                  {item.progress}/{item.target} {item.def.unit}
                                </span>
                              )}
                            </div>

                            <p className="text-[length:var(--type-meta)] text-[var(--text-secondary)] leading-snug">
                              {isSecretLocked
                                ? item.def.hiddenHint ?? "在特定時節或機緣下探索書房解鎖。"
                                : item.def.desc}
                            </p>

                            <div className="flex items-center gap-2 pt-0.5">
                              <div className="flex-1 h-1.5 rounded-full bg-[var(--border-subtle)] overflow-hidden">
                                <div
                                  className={`h-full transition-all duration-300 ${
                                    item.unlocked
                                      ? "bg-[var(--accent-gold)]"
                                      : "bg-[var(--accent-brand)]"
                                  }`}
                                  style={{ width: `${item.progressPct}%` }}
                                />
                              </div>
                              <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)] shrink-0">
                                +{item.def.rewardXp} XP
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            {/* Footer Action Bar */}
            <div className="px-5 py-3.5 border-t border-[var(--border-subtle)]/70 flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-1.5 text-[length:var(--type-meta)] text-[var(--text-muted)]">
                {metrics.currentStreak > 0 ? (
                  <>
                    <Flame className="w-3.5 h-3.5 tone-cinnabar shrink-0" />
                    <span>已連續定心 {metrics.currentStreak} 天</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 tone-gold shrink-0" />
                    <span>每日定心即可累積連續印記</span>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onStartSettlingRitual();
                }}
                className="px-3.5 py-2 rounded-xl btn-imperial text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <Wind className="w-3.5 h-3.5" />
                <span>{sealedToday ? "再靜心一次" : "開啟今日定心"}</span>
              </button>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
