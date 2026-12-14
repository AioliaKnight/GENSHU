"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Bell,
  BellOff,
  BellRing,
  CheckCircle2,
  Flame,
  RefreshCw,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import {
  computeDailyEmaPrecision,
  getLocalDateKey,
  selectAdaptiveEmaQuestion,
  type DailyEmaEntry,
} from "@/lib/engines/dailyEmaPulseEngine";
import {
  getNotificationPermissionStatus,
  loadDailyReminderSettings,
  requestPwaNotificationPermission,
  saveDailyReminderSettings,
  sendLivingChartPwaNotification,
  syncBackgroundWebPushSubscription,
  type DailyReminderSettings,
  type PwaNotificationSupportStatus,
} from "@/lib/pwaDailyReminder";

const EMA_STORAGE_KEY = "genshu_daily_ema_entries_v1";

export function DailyPulsePwaWidget({ compact = false }: { compact?: boolean }) {
  const todayKey = useMemo(() => getLocalDateKey(), []);
  const [entries, setEntries] = useState<DailyEmaEntry[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [practiceOffset, setPracticeOffset] = useState(0);

  // PWA Notification state
  const [permStatus, setPermStatus] = useState<PwaNotificationSupportStatus>("default");
  const [reminder, setReminder] = useState<DailyReminderSettings>({
    enabled: false,
    reminderTime: "21:00",
  });
  const [notifFeedback, setNotifFeedback] = useState<string>("");

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(EMA_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setEntries(parsed);
      }
    } catch {
      // Ignore storage read errors
    }
    setPermStatus(getNotificationPermissionStatus());
    setReminder(loadDailyReminderSettings());
    setHydrated(true);
  }, []);

  const answeredToday = useMemo(
    () => entries.find((e) => e.dateKey === todayKey) ?? null,
    [entries, todayKey],
  );

  const adaptiveSelection = useMemo(
    () => selectAdaptiveEmaQuestion(todayKey, entries, practiceOffset),
    [entries, todayKey, practiceOffset],
  );
  const activeQuestion = adaptiveSelection.question;

  const precision = useMemo(() => computeDailyEmaPrecision(entries), [entries]);

  // Trigger in-session local PWA reminder if enabled and past reminderTime today
  useEffect(() => {
    if (!hydrated || !reminder.enabled || permStatus !== "granted") return;
    if (answeredToday || reminder.lastNotifiedDateKey === todayKey) return;

    const now = new Date();
    const [hh, mm] = reminder.reminderTime.split(":").map((n) => parseInt(n, 10));
    const currentMins = now.getHours() * 60 + now.getMinutes();
    const targetMins = (hh || 21) * 60 + (mm || 0);

    if (currentMins >= targetMins) {
      void sendLivingChartPwaNotification({
        title: "天機玄樞・今日 15 秒活盤微校準",
        body: `今日一題（${activeQuestion.categoryLabel}）：${activeQuestion.prompt}`,
      }).then((sent) => {
        if (sent) {
          const updated: DailyReminderSettings = {
            ...reminder,
            lastNotifiedDateKey: todayKey,
          };
          setReminder(updated);
          saveDailyReminderSettings(updated);
        }
      });
    }
  }, [hydrated, reminder, permStatus, answeredToday, todayKey, activeQuestion]);

  const handleAnswer = (score: 1 | 2 | 3 | 4 | 5) => {
    const recordKey =
      practiceOffset === 0 ? todayKey : `${todayKey}_p${practiceOffset}`;
    const nextEntry: DailyEmaEntry = {
      dateKey: recordKey,
      questionId: activeQuestion.id,
      axis: activeQuestion.axis,
      score,
      answeredAt: new Date().toISOString(),
    };
    const next = [...entries.filter((e) => e.dateKey !== recordKey), nextEntry].slice(-60);
    setEntries(next);
    try {
      window.localStorage.setItem(EMA_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleToggleReminder = async () => {
    setNotifFeedback("");
    if (!reminder.enabled) {
      let perm = getNotificationPermissionStatus();
      if (perm === "unsupported") {
        setPermStatus("unsupported");
        setNotifFeedback("目前瀏覽器不支援系統通知；iPhone 請先點 Safari 分享 →「加入主畫面」開啟。");
        return;
      }
      if (perm === "default") {
        perm = await requestPwaNotificationPermission();
        setPermStatus(perm);
      }
      if (perm !== "granted") {
        setNotifFeedback("通知權限尚未開啟，請至瀏覽器網站設定允許通知。");
        return;
      }
      const next = { ...reminder, enabled: true };
      setReminder(next);
      saveDailyReminderSettings(next);
      const pushStatus = await syncBackgroundWebPushSubscription(next.reminderTime);
      setNotifFeedback(`已開啟每日 ${next.reminderTime} 活盤提醒！${pushStatus.message}`);
    } else {
      const next = { ...reminder, enabled: false };
      setReminder(next);
      saveDailyReminderSettings(next);
      setNotifFeedback("已暫停每日提醒。");
    }
  };

  const handleTimeChange = (newTime: string) => {
    const next = { ...reminder, reminderTime: newTime };
    setReminder(next);
    saveDailyReminderSettings(next);
  };

  const handleTestNotification = async () => {
    setNotifFeedback("");
    let perm = getNotificationPermissionStatus();
    if (perm === "default") {
      perm = await requestPwaNotificationPermission();
      setPermStatus(perm);
    }
    if (perm !== "granted") {
      setNotifFeedback("請先允許通知權限，才能發送 PWA 測試通知。");
      return;
    }
    const ok = await sendLivingChartPwaNotification({
      title: "✨ 天機玄樞・活盤每日微校準",
      body: `今日一題（${activeQuestion.categoryLabel}）：${activeQuestion.prompt}`,
      tag: `genshu-test-${Date.now()}`,
    });
    setNotifFeedback(
      ok
        ? "已透過 PWA 發送測試通知！點擊通知可直接回到活盤實驗室。"
        : "通知未能送出，請確認作業系統未開啟勿擾模式。",
    );
  };

  const isCurrentAnswered =
    practiceOffset === 0
      ? Boolean(answeredToday)
      : entries.some((e) => e.dateKey === `${todayKey}_p${practiceOffset}`);

  return (
    <section
      className="rounded-3xl border p-5 sm:p-6 space-y-4"
      style={{
        background:
          "linear-gradient(145deg, rgba(249, 245, 237, 0.96), rgba(60, 110, 103, 0.06))",
        borderColor: "rgba(60, 110, 103, 0.35)",
      }}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-brand)] text-[#f8f5ee] px-2.5 py-0.5 text-[11px] font-semibold">
              <Sparkles className="h-3 w-3" />
              每日 15 秒微校準・21 天不重複
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-gold)]">
              <Flame className="h-3.5 w-3.5" />
              已累積 {precision.totalAnswered} 題・精準度 {precision.precisionPct}%
            </span>
          </div>
          <h3 className="font-serif text-lg sm:text-xl font-bold text-[var(--text-ink)]">
            每天只花 15 秒答一題不同的小問題，讓活盤越用越懂你
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setPracticeOffset((n) => n + 1)}
          className="inline-flex items-center gap-1.5 self-start sm:self-center rounded-xl border border-[var(--border-ink)] bg-white/75 px-3 py-1.5 text-xs font-medium text-[var(--text-ink)] hover:bg-white transition cursor-pointer"
        >
          <RefreshCw className="h-3.5 w-3.5 text-[var(--accent-brand)]" />
          <span>搶先試答下一題</span>
        </button>
      </div>

      {/* Question Card */}
      <div className="rounded-2xl border border-[var(--border-ink)]/80 bg-white/85 p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-semibold text-[var(--accent-brand)]">
              IRT 智慧挑題 #{activeQuestion.daySlot}・{activeQuestion.categoryLabel}
            </span>
            <span className="rounded-md bg-[var(--accent-brand)]/10 text-[var(--accent-brand)] px-1.5 py-0.5 font-mono text-[10px] font-semibold">
              {adaptiveSelection.ruleCode} · 預估降噪 -{adaptiveSelection.uncertaintyReductionPct}%
            </span>
          </div>
          <span className="text-[var(--text-sub)]">{activeQuestion.whyItHelps}</span>
        </div>
        <div className="text-[11px] text-[var(--text-sub)] bg-black/[0.025] rounded-lg px-2.5 py-1.5">
          🎯 {adaptiveSelection.selectionReason}
        </div>

        <p className="font-serif text-base sm:text-lg font-bold text-[var(--text-ink)] leading-snug">
          「{activeQuestion.prompt}」
        </p>

        <div className="space-y-2">
          <div className="grid grid-cols-5 gap-2">
            {([1, 2, 3, 4, 5] as const).map((val) => {
              const selected =
                (practiceOffset === 0 ? answeredToday?.score : entries.find((e) => e.dateKey === `${todayKey}_p${practiceOffset}`)?.score) === val;
              return (
                <button
                  key={val}
                  type="button"
                  onClick={() => handleAnswer(val)}
                  className="rounded-xl border py-2.5 text-sm font-bold transition cursor-pointer"
                  style={{
                    backgroundColor: selected ? "var(--accent-brand)" : "var(--bg-paper-elevated)",
                    borderColor: selected ? "var(--accent-brand)" : "var(--border-ink)",
                    color: selected ? "#f8f5ee" : "var(--text-ink)",
                  }}
                >
                  {val}
                </button>
              );
            })}
          </div>
          <div className="flex justify-between text-[11px] text-[var(--text-sub)] px-0.5">
            <span>1・{activeQuestion.lowAnchor}</span>
            <span>5・{activeQuestion.highAnchor}</span>
          </div>
        </div>

        {isCurrentAnswered && (
          <div className="flex items-center gap-2 rounded-xl bg-[var(--accent-brand)]/10 px-3.5 py-2 text-xs font-medium text-[var(--accent-brand)]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>
              已記錄並更新本機活盤權重！雜訊誤差已降低 {precision.errorReductionPct}%（
              {precision.nextMilestoneHint}）
            </span>
          </div>
        )}
      </div>

      {/* Precision Curve */}
      <div className="rounded-2xl border border-[var(--border-ink)]/65 bg-white/65 p-4 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-ink)]">
            <TrendingUp className="h-3.5 w-3.5 text-[var(--accent-brand)]" />
            演算法精準度進化進度：{precision.tierLabel}
          </span>
          <span className="font-mono font-bold text-[var(--accent-brand)]">
            {precision.precisionPct}% / 94%
          </span>
        </div>
        <div className="h-2 rounded-full bg-black/8 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${Math.round((precision.precisionPct / 94) * 100)}%`,
              background: "linear-gradient(90deg, var(--accent-gold), var(--accent-brand))",
            }}
          />
        </div>
        <div className="grid grid-cols-3 text-[11px] text-[var(--text-sub)] pt-0.5">
          <span>Day 1・先天底稿 (58%)</span>
          <span className="text-center">Day 7・解鎖個人波峰 (76%)</span>
          <span className="text-right">Day 21・高精準活盤 (92%+)</span>
        </div>
      </div>

      {/* PWA Daily Notification Control */}
      {!compact && (
        <div className="rounded-2xl border border-[var(--border-ink)]/70 bg-white/75 p-4 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-start gap-2.5">
              {reminder.enabled && permStatus === "granted" ? (
                <BellRing className="h-4 w-4 text-[var(--accent-brand)] shrink-0 mt-0.5" />
              ) : (
                <Bell className="h-4 w-4 text-[var(--text-sub)] shrink-0 mt-0.5" />
              )}
              <div className="space-y-0.5">
                <div className="text-xs font-bold text-[var(--text-ink)]">
                  PWA 每日一題溫柔提醒（純本機通知・零雲端追蹤）
                </div>
                <p className="text-[11px] text-[var(--text-sub)] leading-relaxed">
                  設定你最輕鬆的時段，每天提醒你花 15 秒完成今日輪替校準。iPhone 請先於 Safari 點分享 →「加入主畫面」以 PWA 開啟即可接收通知。
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <input
                type="time"
                aria-label="每日提醒時間"
                value={reminder.reminderTime}
                onChange={(e) => handleTimeChange(e.target.value)}
                className="rounded-xl border border-[var(--border-ink)] bg-white px-2.5 py-1.5 text-xs font-mono text-[var(--text-ink)]"
              />
              <button
                type="button"
                onClick={handleToggleReminder}
                className="inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer"
                style={{
                  backgroundColor:
                    reminder.enabled && permStatus === "granted"
                      ? "rgba(60, 110, 103, 0.14)"
                      : "var(--accent-brand)",
                  color:
                    reminder.enabled && permStatus === "granted"
                      ? "var(--accent-brand)"
                      : "#f8f5ee",
                }}
              >
                {reminder.enabled && permStatus === "granted" ? (
                  <>
                    <BellOff className="h-3.5 w-3.5" />
                    <span>已開啟（點此暫停）</span>
                  </>
                ) : (
                  <>
                    <BellRing className="h-3.5 w-3.5" />
                    <span>開啟每日提醒</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleTestNotification}
                className="rounded-xl border border-[var(--border-ink)] px-3 py-1.5 text-xs font-medium text-[var(--text-ink)] hover:bg-black/5 transition cursor-pointer"
              >
                發送測試通知
              </button>
            </div>
          </div>

          {notifFeedback && (
            <div className="text-xs text-[var(--accent-brand)] font-medium bg-[var(--accent-brand)]/8 rounded-lg px-3 py-2">
              {notifFeedback}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
