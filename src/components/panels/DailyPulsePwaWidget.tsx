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
  computeMoodWeather,
  getLocalDateKey,
  MOOD_WEATHER_STORAGE_KEY,
  MOOD_WEATHER_UPDATED_EVENT,
  selectAdaptiveEmaQuestion,
  type DailyEmaEntry,
  type MoodWeatherEntry,
} from "@/lib/engines/living-chart/dailyEmaPulseEngine";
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
const MOOD_STORAGE_KEY = MOOD_WEATHER_STORAGE_KEY;

export function DailyPulsePwaWidget({ compact = false }: { compact?: boolean }) {
  const todayKey = useMemo(() => getLocalDateKey(), []);
  const [entries, setEntries] = useState<DailyEmaEntry[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [practiceOffset, setPracticeOffset] = useState(0);
  // 心情天氣二軸（效價×喚醒）：真打卡資料，本機保存，非診斷
  const [moodEntries, setMoodEntries] = useState<MoodWeatherEntry[]>([]);
  const [valence, setValence] = useState(50);
  const [arousal, setArousal] = useState(50);
  const [moodSaved, setMoodSaved] = useState(false);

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
    try {
      const rawMood = window.localStorage.getItem(MOOD_STORAGE_KEY);
      if (rawMood) {
        const parsedMood = JSON.parse(rawMood);
        if (Array.isArray(parsedMood)) {
          setMoodEntries(parsedMood);
          const todayMood = parsedMood.find((e: MoodWeatherEntry) => e.dateKey === getLocalDateKey());
          if (todayMood) {
            setValence(Math.round(todayMood.valence * 100));
            setArousal(Math.round(todayMood.arousal * 100));
            setMoodSaved(true);
          }
        }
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
  const moodSummary = useMemo(() => computeMoodWeather(moodEntries), [moodEntries]);

  const handleSaveMood = () => {
    const entry: MoodWeatherEntry = {
      dateKey: todayKey,
      valence: valence / 100,
      arousal: arousal / 100,
      answeredAt: new Date().toISOString(),
    };
    const next = [...moodEntries.filter((e) => e.dateKey !== todayKey), entry].slice(-90);
    setMoodEntries(next);
    setMoodSaved(true);
    try {
      window.localStorage.setItem(MOOD_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(MOOD_WEATHER_UPDATED_EVENT));
    } catch {
      // Ignore storage quota errors
    }
  };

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
        title: "GENSHU · 玄樞・今日 15 秒活盤微校準",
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
      window.dispatchEvent(new Event("genshu-sensor-updated"));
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
      setNotifFeedback("請先允許通知權限，才能發送測試通知。");
      return;
    }
    const ok = await sendLivingChartPwaNotification({
      title: "GENSHU · 玄樞・活盤每日微校準",
      body: `今日一題（${activeQuestion.categoryLabel}）：${activeQuestion.prompt}`,
      tag: `genshu-test-${Date.now()}`,
    });
    setNotifFeedback(
      ok
        ? "已發送測試通知！點擊通知可直接回到活盤實驗室。"
        : "通知未能送出，請確認作業系統未開啟勿擾模式。",
    );
  };

  const activeScore =
    practiceOffset === 0
      ? answeredToday?.score
      : entries.find((e) => e.dateKey === `${todayKey}_p${practiceOffset}`)?.score;
  const isCurrentAnswered = activeScore !== undefined;

  // Peak-End personalized immediate micro-insight based on today's score (Loss Aversion protective framing)
  const peakInsight =
    activeScore === undefined
      ? null
      : activeScore <= 2
        ? {
            badge: "今日能量護欄",
            headline: "低耗電保護日：先守住核心精力，避開高摩擦承諾",
            detail: "系統偵測到今天適合降載與留白——把高風險決定延後 24 小時，就能避開最容易後悔的決策損耗。",
          }
        : activeScore === 3
          ? {
              badge: "今日穩態校準",
              headline: "平穩推進日：用小步確認取代一次梭哈",
              detail: "今天狀態落在中性平衡區，最適合把既有工作收尾與微調細節；維持穩定節奏，模型已同步校準你的個人基準線。",
            }
          : {
              badge: "今日順風窗口",
              headline: "高動能槓桿日：趁順流完成最關鍵的一件事",
              detail: "今天內在訊號清晰、推進阻力低，建議直接攻克最想拖延的核心任務，趁勢把成果鎖進長期複利。",
            };

  return (
    <section className="antique-frame rounded-2xl p-5 sm:p-6 space-y-4">
      {/* Header — CIS v5.1: Title -> Row 1 Action -> Row 2 Pure Tags -> Row 3 Internal Meta */}
      <div className="space-y-3">
        <div className="space-y-1">
          <h3 className="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--text-main)] leading-snug">
            每天只花 15 秒答一題不同的小問題，讓活盤越用越懂你
          </h3>
          <p className="text-xs sm:text-[13px] text-[var(--text-secondary)]">
            每次回答都會即時降低命盤與真實生活的偏差，並自動安全保存在本機。
          </p>
        </div>

        {/* Row 1 (優先): 可展開與互動按鈕 */}
        <div className="tier-action-row">
          <button
            type="button"
            onClick={() => setPracticeOffset((n) => n + 1)}
            className="inline-flex items-center gap-1.5 rounded-md btn-secondary px-3 py-1.5 text-xs font-semibold cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5 text-[var(--accent-brand)]" />
            <span>搶先試答下一題</span>
          </button>
        </div>

        {/* Row 2 (次要): 純靜態狀態與累積進度標籤 */}
        <div className="tier-tag-row">
          <span className="tier-tag-static pill-brand font-semibold">
            <Sparkles className="h-3 w-3" />
            每日 15 秒・21 天不重複
          </span>
          <span className="tier-tag-static pill-gold font-semibold">
            <Flame className="h-3 w-3" />
            已累積 {precision.totalAnswered} 題・精準度 {precision.precisionPct}%
          </span>
          <span className="tier-tag-static">
            內建斷簽緩衝保護・偶爾漏打不歸零
          </span>
        </div>
      </div>

      {/* Question Card */}
      <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-semibold text-[var(--accent-brand)]">
              今日專屬小題 #{activeQuestion.daySlot}・{activeQuestion.categoryLabel}
            </span>
            <span className="rounded-md bg-[var(--accent-brand)]/10 text-[var(--accent-brand)] px-1.5 py-0.5 font-mono text-[length:var(--type-meta)] font-semibold">
              預估降低誤差 -{adaptiveSelection.uncertaintyReductionPct}%
            </span>
          </div>
          <span className="text-[var(--text-muted)]">{activeQuestion.whyItHelps}</span>
        </div>
        <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] bg-[var(--bg-reading-well)] rounded-lg px-2.5 py-1.5">
          {adaptiveSelection.selectionReason}
        </div>

        <p className="font-serif text-base sm:text-lg font-bold text-[var(--text-main)] leading-snug">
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
                    backgroundColor: selected ? "var(--accent-brand)" : "var(--bg-card-elevated)",
                    borderColor: selected ? "var(--accent-brand)" : "var(--border-strong)",
                    color: selected ? "var(--btn-primary-text)" : "var(--text-main)",
                  }}
                >
                  {val}
                </button>
              );
            })}
          </div>
          <div className="flex justify-between text-[length:var(--type-meta)] text-[var(--text-muted)] px-0.5">
            <span>1・{activeQuestion.lowAnchor}</span>
            <span>5・{activeQuestion.highAnchor}</span>
          </div>
        </div>

        {isCurrentAnswered && peakInsight && (
          <div className="rounded-xl border border-[var(--accent-brand)]/35 bg-[var(--accent-brand-bg)] p-3.5 sm:p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-brand)]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{peakInsight.badge}：{peakInsight.headline}</span>
              </div>
              <span className="tier-tag-static font-mono text-xs">
                誤差已降 {precision.errorReductionPct}%
              </span>
            </div>
            <p className="text-[13px] leading-[1.8] text-[var(--text-secondary)]">
              {peakInsight.detail}
            </p>
            <div className="tier-meta-row !pt-1.5">
              <span className="tier-meta-item">✓ 本機自動保存，切換分頁或離線皆不遺失</span>
              <span className="tier-meta-sep" aria-hidden="true">·</span>
              <span className="tier-meta-item">{precision.nextMilestoneHint}</span>
            </div>
          </div>
        )}
      </div>

      {/* 心情天氣二軸滑桿：陰天↔晴天、想睡↔精神，真打卡不合成，非診斷 */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-4 sm:p-5 space-y-3">
        <div className="space-y-0.5">
          <h4 className="font-serif-editorial text-sm text-[var(--text-main)]">今天的心情天氣</h4>
          <p className="text-[length:var(--type-meta)] text-[var(--text-muted)]">拉兩下就好，存進你自己的節奏裡。不是診斷，只是陪你看天氣。</p>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-[length:var(--type-meta)] text-[var(--text-muted)]"><span>陰天</span><span>晴天</span></div>
          <input type="range" min={0} max={100} value={valence} aria-label="心情晴陰"
            onChange={(e) => { setValence(Number(e.target.value)); setMoodSaved(false); }}
            className="w-full h-11 cursor-pointer accent-[var(--accent-brand)]" />
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-[length:var(--type-meta)] text-[var(--text-muted)]"><span>想睡</span><span>精神</span></div>
          <input type="range" min={0} max={100} value={arousal} aria-label="精神程度"
            onChange={(e) => { setArousal(Number(e.target.value)); setMoodSaved(false); }}
            className="w-full h-11 cursor-pointer accent-[var(--accent-brand)]" />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={handleSaveMood}
            className="btn-imperial min-h-[44px] rounded-xl px-4 py-2 text-sm cursor-pointer">
            {moodSaved ? "已存下今天的天氣" : "存下今天的天氣"}
          </button>
          <span className="text-xs text-[var(--text-secondary)]">{moodSummary.weatherLabel}</span>
        </div>
        {moodSummary.supportNote && (
          <p className="text-[13px] leading-[1.8] text-[var(--text-secondary)]">{moodSummary.supportNote}</p>
        )}
      </div>

      {/* Precision Curve — CIS v5.1 Dual-Theme Surface + Endowment Progress */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-4 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-main)]">
            <TrendingUp className="h-3.5 w-3.5 text-[var(--accent-brand)]" />
            演算法精準度進化進度：{precision.tierLabel}
          </span>
          <span className="font-mono font-bold text-[var(--accent-brand)]">
            {precision.precisionPct}% / 94%
          </span>
        </div>
        <div className="h-2 rounded-full bg-[var(--bg-track)] overflow-hidden">
          <div
            className="h-full rounded-full transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              width: `${Math.round((precision.precisionPct / 94) * 100)}%`,
              background: "linear-gradient(90deg, var(--accent-gold), var(--accent-brand))",
            }}
          />
        </div>
        <div className="grid grid-cols-3 text-[length:var(--type-meta)] text-[var(--text-muted)] pt-0.5">
          <span>Day 1・先天底稿 (58%)</span>
          <span className="text-center">Day 7・解鎖個人波峰 (76%)</span>
          <span className="text-right">Day 21・高精準活盤 (92%+)</span>
        </div>
      </div>

      {/* PWA Daily Notification Control */}
      {!compact && (
        <div className="rounded-2xl surface-elevated border border-[var(--border-strong)]/70 p-4 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-start gap-3">
              <span
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border ${
                  reminder.enabled && permStatus === "granted"
                    ? "bg-[var(--accent-brand-bg)] border-[var(--accent-brand)]/35 tone-brand"
                    : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)]"
                }`}
              >
                {reminder.enabled && permStatus === "granted" ? (
                  <BellRing className="h-4 w-4" />
                ) : (
                  <Bell className="h-4 w-4" />
                )}
              </span>
              <div className="space-y-0.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-serif-editorial text-xs font-semibold text-[var(--text-main)]">
                    玄樞每日通知・活盤脈搏與星座晨報同步
                  </span>
                  <span
                    className={`text-[11.5px] font-semibold px-1.5 py-0.5 rounded-[5px] whitespace-nowrap ${
                      reminder.enabled && permStatus === "granted" ? "pill-jade" : "pill-gold"
                    }`}
                  >
                    {reminder.enabled && permStatus === "granted" ? "運行中" : "未開啟"}
                  </span>
                </div>
                <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                  與 APP 首頁「每日星座運勢・黃曆晨報」共用通知設定。iPhone 請於 Safari 點分享 →「加入主畫面」開啟即可接收推播。
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <input
                type="time"
                aria-label="每日提醒時間"
                value={reminder.reminderTime}
                onChange={(e) => handleTimeChange(e.target.value)}
                className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-2.5 py-1.5 text-xs font-mono text-[var(--text-main)]"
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
                      : "var(--btn-primary-text)",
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
                className="rounded-xl border border-[var(--border-strong)] px-3 py-1.5 text-xs font-medium text-[var(--text-main)] hover:bg-[var(--bg-track)] transition cursor-pointer"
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
