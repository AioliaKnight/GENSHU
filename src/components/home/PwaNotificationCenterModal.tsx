"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Activity,
  Bell,
  BellOff,
  BellRing,
  Calendar,
  CalendarPlus,
  CheckCircle2,
  Clock,
  Send,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { AppDialog } from "@/components/common/AppDialog";
import { BrandEmblem } from "@/components/common/BrandEmblem";
import { buildCelestial90DayIcs } from "@/lib/utils/celestialIcsExporter";
import {
  buildDailyNotificationCopy,
  type DailyHoroscopeBriefing,
} from "@/lib/engines/dailyHoroscopeEngine";
import {
  getNotificationPermissionStatus,
  isAndroidDevice,
  loadDailyReminderSettings,
  registerAndroidPeriodicDailySync,
  requestPwaNotificationPermission,
  resolveNotificationChannels,
  saveDailyReminderSettings,
  sendAppPwaNotification,
  syncBackgroundWebPushSubscription,
  type DailyNotificationChannels,
  type DailyReminderSettings,
  type PwaNotificationSupportStatus,
} from "@/lib/pwaDailyReminder";

interface PwaNotificationCenterModalProps {
  open: boolean;
  onClose: () => void;
  briefing: DailyHoroscopeBriefing;
  onSettingsChange?: (settings: DailyReminderSettings, perm: PwaNotificationSupportStatus) => void;
}

const MORNING_PRESETS = ["07:30", "08:00", "09:00"] as const;
const EVENING_PRESETS = ["20:30", "21:00", "22:00"] as const;

export function PwaNotificationCenterModal({
  open,
  onClose,
  briefing,
  onSettingsChange,
}: PwaNotificationCenterModalProps) {
  const [permStatus, setPermStatus] = useState<PwaNotificationSupportStatus>("default");
  const [settings, setSettings] = useState<DailyReminderSettings>({
    enabled: false,
    reminderTime: "21:00",
    morningTime: "08:00",
    channels: { horoscope: true, almanac: true, livingChart: true },
  });
  const [feedback, setFeedback] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [isAndroid, setIsAndroid] = useState(false);
  useEffect(() => {
    setIsAndroid(isAndroidDevice());
  }, []);

  useEffect(() => {
    if (!open) return;
    const loaded = loadDailyReminderSettings();
    const perm = getNotificationPermissionStatus();
    setSettings(loaded);
    setPermStatus(perm);
    setFeedback(null);
  }, [open]);

  const channels = useMemo(() => resolveNotificationChannels(settings), [settings]);
  const preview = useMemo(
    () => buildDailyNotificationCopy(briefing, channels),
    [briefing, channels]
  );

  const isActive = settings.enabled && permStatus === "granted";

  const persist = (next: DailyReminderSettings, nextPerm = permStatus) => {
    setSettings(next);
    saveDailyReminderSettings(next);
    onSettingsChange?.(next, nextPerm);
  };

  const handleExportCelestialIcs = () => {
    try {
      const { icsContent, eventCount, filename } = buildCelestial90DayIcs(new Date());
      const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success(`已匯出 90 天新滿月與節氣行事曆（${eventCount} 筆提醒）`);
      setFeedback(`已下載 ${filename}（含 ${eventCount} 筆新滿月與節氣交接系統鬧鐘），點開即可匯入手機原生行事曆。`);
    } catch {
      toast.error("行事曆檔案產生失敗，請稍後再試");
    }
  };

  const handleToggleMaster = async () => {
    setFeedback(null);
    if (isActive) {
      persist({ ...settings, enabled: false });
      setFeedback("已暫停每日推播通知，可隨時重新開啟。");
      return;
    }

    setBusy(true);
    try {
      let perm = getNotificationPermissionStatus();
      if (perm === "unsupported") {
        setPermStatus("unsupported");
        setFeedback("目前瀏覽器不支援系統推播。iPhone 請先於 Safari 點分享 →「加入主畫面」，從主畫面開啟 APP 即可啟用。");
        return;
      }
      if (perm === "default") {
        perm = await requestPwaNotificationPermission();
        setPermStatus(perm);
      }
      if (perm !== "granted") {
        setFeedback("通知權限已被瀏覽器封鎖，請於網址列或系統設定中允許通知後再試。");
        return;
      }

      const next: DailyReminderSettings = { ...settings, enabled: true };
      persist(next, perm);
      const pushStatus = await syncBackgroundWebPushSubscription(next.reminderTime, {
        morningTime: next.morningTime,
        channels: resolveNotificationChannels(next),
      });
      setFeedback(pushStatus.message);
      toast.success("已開啟 GENSHU 每日晨報通知");
    } finally {
      setBusy(false);
    }
  };

  const handleToggleChannel = (key: keyof DailyNotificationChannels) => {
    const nextChannels: DailyNotificationChannels = {
      ...channels,
      [key]: !channels[key],
    };
    // Ensure at least one channel remains enabled when master is active
    if (!nextChannels.horoscope && !nextChannels.almanac && !nextChannels.livingChart) {
      toast.info("請至少保留一項每日通知主題");
      return;
    }
    const next: DailyReminderSettings = {
      ...settings,
      channels: nextChannels,
    };
    persist(next);
    if (isActive) {
      void syncBackgroundWebPushSubscription(next.reminderTime, {
        morningTime: next.morningTime,
        channels: nextChannels,
      });
    }
  };

  const handleMorningTimeChange = (value: string) => {
    if (!/^\d{2}:\d{2}$/.test(value)) return;
    const next: DailyReminderSettings = { ...settings, morningTime: value };
    persist(next);
    if (isActive) {
      void syncBackgroundWebPushSubscription(next.reminderTime, {
        morningTime: value,
        channels,
      });
    }
  };

  const handleEveningTimeChange = (value: string) => {
    if (!/^\d{2}:\d{2}$/.test(value)) return;
    const next: DailyReminderSettings = { ...settings, reminderTime: value };
    persist(next);
    if (isActive) {
      void syncBackgroundWebPushSubscription(value, {
        morningTime: next.morningTime,
        channels,
      });
    }
  };

  const handleSendTest = async () => {
    setFeedback(null);
    setBusy(true);
    try {
      let perm = getNotificationPermissionStatus();
      if (perm === "default") {
        perm = await requestPwaNotificationPermission();
        setPermStatus(perm);
      }
      if (perm !== "granted") {
        setFeedback("請先允許系統通知權限，才能發送今日實測通知。");
        return;
      }
      void registerAndroidPeriodicDailySync();
      const res = await sendAppPwaNotification({
        title: preview.title,
        body: preview.body,
        tag: `genshu-preview-${Date.now()}`,
        url: preview.url,
      });
      if (res.ok) {
        setFeedback(
          isAndroid
            ? "已透過 Android 背景服務送出實測通知。若未看見橫幅，請檢查 Android「設定 → 應用程式 → GENSHU／Chrome → 通知」是否已開啟且未設為靜音。"
            : "已送出今日實測通知，點擊通知即可直接跳轉至對應頁面。"
        );
        toast.success("已發送今日實測通知");
      } else {
        setFeedback(
          res.detail ||
            "未能送出系統通知，請確認系統通知權限已開啟且未啟用勿擾模式。"
        );
      }
    } finally {
      setBusy(false);
    }
  };

  const channelItems: {
    key: keyof DailyNotificationChannels;
    icon: typeof Sparkles;
    title: string;
    desc: string;
    tone: string;
    badge: string;
  }[] = [
    {
      key: "horoscope",
      icon: Sparkles,
      title: "晨間今日一句",
      desc: "玄小狐陪你看今天的節奏，一句話就好，看完關掉好好生活",
      tone: "tone-gold",
      badge: "晨報",
    },
    {
      key: "almanac",
      icon: Calendar,
      title: "節氣與節慶印記到了",
      desc: "樞小鶴報時辰，節氣那天提醒你蓋印，缺席不取消資格",
      tone: "tone-brand",
      badge: "晨報",
    },
    {
      key: "livingChart",
      icon: Activity,
      title: "記分核對與點星",
      desc: "窯小猊守門，15 秒點亮今天的星，斷簽不催、星不會熄",
      tone: "tone-jade",
      badge: "晚間",
    },
  ];

  return (
    <AppDialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
      title="玄樞每日通知中心"
      description="溫柔三種提醒，時間你選、可以全部關閉・純本機優先、零外部廣告追蹤"
      icon={<BellRing className="w-4 h-4 tone-brand" />}
      maxWidthClass="sm:max-w-lg"
      bodyClassName="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-5 space-y-4"
    >
      {/* 1. Master Status Banner */}
      <div className="rounded-2xl surface-elevated border border-[var(--border-strong)]/75 p-4 flex items-center justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <span
            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
              isActive
                ? "bg-[var(--accent-brand-bg)] border-[var(--accent-brand)]/35 tone-brand"
                : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)]"
            }`}
          >
            {isActive ? <BellRing className="w-4 h-4" /> : <Bell className="w-4 h-4" />}
          </span>
          <div className="min-w-0 space-y-0.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                {isActive ? "每日推播已啟用" : "每日推播尚未開啟"}
              </span>
              <span
                className={`text-[11.5px] font-semibold px-2 py-0.5 rounded-[5px] whitespace-nowrap ${
                  isActive
                    ? "pill-jade"
                    : permStatus === "denied"
                      ? "pill-cinnabar"
                      : "pill-gold"
                }`}
              >
                {isActive
                  ? "運行中"
                  : permStatus === "denied"
                    ? "已封鎖"
                    : permStatus === "unsupported"
                      ? "需加入主畫面"
                      : "待授權"}
              </span>
            </div>
            <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
              {isActive
                ? `晨報 ${settings.morningTime || "08:00"}・晚間覺察 ${settings.reminderTime}`
                : "三種就好：晨間今日一句、節氣與節慶印記、記分核對。時間你選，隨時全部關閉。"}
            </p>
          </div>
        </div>

        <button
          type="button"
          disabled={busy}
          onClick={handleToggleMaster}
          className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors btn-tactile ${
            isActive
              ? "surface-card border border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--text-main)]"
              : "btn-imperial"
          }`}
        >
          {isActive ? (
            <>
              <BellOff className="w-3.5 h-3.5" />
              <span>暫停</span>
            </>
          ) : (
            <>
              <BellRing className="w-3.5 h-3.5" />
              <span>立即開啟</span>
            </>
          )}
        </button>
      </div>

      {/* 2. Live OS Lock-Screen Notification Preview */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between px-0.5">
          <span className="text-[length:var(--type-meta)] font-serif-editorial font-semibold tracking-[0.06em] text-[var(--text-secondary)]">
            今日通知樣式預覽
          </span>
          <span className="text-xs font-mono text-[var(--text-muted)]">
            即時依所選頻道生成
          </span>
        </div>
        <div className="rounded-2xl surface-card border border-[var(--border-strong)]/80 p-3.5">
          <div className="flex items-start gap-3">
            <div className="shrink-0 mt-0.5">
              <BrandEmblem size={36} kiln="flagship" />
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] font-serif-editorial font-semibold text-[var(--text-main)] truncate">
                  {preview.title}
                </span>
                <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)] shrink-0">
                  {settings.morningTime || "08:00"}
                </span>
              </div>
              <p className="text-[11.5px] text-[var(--text-secondary)] leading-[1.6] line-clamp-2">
                {preview.body}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Multi-Channel Topic Subscriptions */}
      <div className="space-y-2">
        <div className="text-[length:var(--type-meta)] font-serif-editorial font-semibold tracking-[0.06em] text-[var(--text-secondary)] px-0.5">
          通知內容頻道（結合 APP 首頁功能）
        </div>
        <div className="space-y-2">
          {channelItems.map((item) => {
            const Icon = item.icon;
            const checked = channels[item.key];
            return (
              <button
                key={item.key}
                type="button"
                role="switch"
                aria-checked={checked}
                onClick={() => handleToggleChannel(item.key)}
                className={`w-full text-left rounded-xl px-3.5 py-3 border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                  checked
                    ? "surface-card border-[var(--accent-brand)]/45"
                    : "surface-elevated/60 border-[var(--border-subtle)] opacity-80 hover:opacity-100"
                }`}
              >
                <div className="flex items-start gap-2.5 min-w-0">
                  <span className="w-8 h-8 rounded-lg surface-elevated border border-[var(--border-subtle)] flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className={`w-4 h-4 ${item.tone}`} />
                  </span>
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-serif-editorial font-bold text-[13px] text-[var(--text-main)]">
                        {item.title}
                      </span>
                      <span className="text-[11.5px] font-serif-editorial px-1.5 py-0.5 rounded-[4px] surface-elevated border border-[var(--border-subtle)] text-[var(--text-muted)] whitespace-nowrap">
                        {item.badge}
                      </span>
                    </div>
                    <p className="text-[length:var(--type-meta)] text-[var(--text-muted)] leading-snug">
                      {item.desc}
                    </p>
                  </div>
                </div>

                {/* Tactile Celadon Switch */}
                <span
                  aria-hidden="true"
                  className={`w-10 h-5.5 rounded-full p-0.5 transition-colors flex items-center shrink-0 ${
                    checked ? "bg-[var(--accent-brand)] justify-end" : "bg-[var(--border-strong)]/60 justify-start"
                  }`}
                >
                  <span className="w-4.5 h-4.5 rounded-full bg-white border border-[var(--border-subtle)] block" />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Schedule Pickers (Morning Brief & Evening Pulse) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="rounded-xl surface-elevated border border-[var(--border-subtle)] p-3 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[length:var(--type-meta)] font-serif-editorial font-semibold text-[var(--text-main)]">
              <Clock className="w-3.5 h-3.5 tone-gold" />
              晨報時間（運勢・黃曆）
            </span>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            {MORNING_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => handleMorningTimeChange(preset)}
                className={`px-2 py-1 rounded-lg text-[length:var(--type-meta)] font-mono font-semibold border cursor-pointer transition-colors ${
                  (settings.morningTime || "08:00") === preset
                    ? "bg-[var(--accent-brand-bg)] border-[var(--accent-brand)] tone-brand"
                    : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                {preset}
              </button>
            ))}
            <input
              type="time"
              aria-label="自訂晨報時間"
              value={settings.morningTime || "08:00"}
              onChange={(e) => handleMorningTimeChange(e.target.value)}
              className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] px-2 py-0.5 text-[length:var(--type-meta)] font-mono text-[var(--text-main)]"
            />
          </div>
        </div>

        <div className="rounded-xl surface-elevated border border-[var(--border-subtle)] p-3 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[length:var(--type-meta)] font-serif-editorial font-semibold text-[var(--text-main)]">
              <Clock className="w-3.5 h-3.5 tone-jade" />
              晚間時間（點星）
            </span>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            {EVENING_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => handleEveningTimeChange(preset)}
                className={`px-2 py-1 rounded-lg text-[length:var(--type-meta)] font-mono font-semibold border cursor-pointer transition-colors ${
                  settings.reminderTime === preset
                    ? "bg-[var(--accent-brand-bg)] border-[var(--accent-brand)] tone-brand"
                    : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                {preset}
              </button>
            ))}
            <input
              type="time"
              aria-label="自訂晚間時間"
              value={settings.reminderTime}
              onChange={(e) => handleEveningTimeChange(e.target.value)}
              className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] px-2 py-0.5 text-[length:var(--type-meta)] font-mono text-[var(--text-main)]"
            />
          </div>
        </div>
      </div>

      {/* 5. Feedback & iOS PWA Note */}
      {feedback && (
        <div className="rounded-xl px-3.5 py-2.5 text-xs font-medium bg-[var(--accent-brand-bg)] border border-[var(--accent-brand)]/25 tone-brand flex items-start gap-2">
          {permStatus === "denied" || permStatus === "unsupported" ? (
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          )}
          <span className="leading-relaxed">{feedback}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-[var(--border-subtle)]">
        <p className="text-[length:var(--type-meta)] text-[var(--text-muted)] max-w-[280px] leading-snug">
          {isAndroid
            ? "Android 若未跳出通知橫幅，請確認「系統設定 → 應用程式通知」與 Chrome 網站通知皆已允許，並關閉省電限制。"
            : "iPhone 請於 Safari 點「分享 → 加入主畫面」後開啟 APP 接收推播。"}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExportCelestialIcs}
            className="min-h-[40px] px-3 py-1.5 rounded-xl pill-gold border border-[var(--accent-gold)]/45 hover:opacity-90 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-opacity"
          >
            <CalendarPlus className="w-3.5 h-3.5" />
            <span>匯出 90 天天象 .ics</span>
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={handleSendTest}
            className="min-h-[40px] px-3.5 py-1.5 rounded-xl surface-card border border-[var(--border-strong)] hover:border-[var(--accent-brand)] text-xs font-semibold text-[var(--text-main)] inline-flex items-center gap-1.5 cursor-pointer transition-colors btn-tactile"
          >
            <Send className="w-3.5 h-3.5 tone-brand" />
            <span>發送今日實測通知</span>
          </button>
        </div>
      </div>
    </AppDialog>
  );
}
