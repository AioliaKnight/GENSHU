"use client";

import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { useTarotApp } from "../app/TarotProvider";
import { TAROT_APP_CONFIG } from "../app/standaloneConfig";
import { TAROT_SOUNDSCAPE_CATALOG } from "../platform/soundscapeEngine";
import { TarotLogo } from "../brand/TarotLogo";
import { BrandEmblem } from "@/components/common/BrandEmblem";
import { notifyAuthSessionChanged, type AuthSessionState } from "@/lib/useAuthSession";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  fetchSupabaseAuthProviders,
  signInWithSupabaseMagicLink,
  signInWithSupabaseOAuth,
  signOutSupabase,
  useSupabaseAuthProviders,
} from "@/lib/supabase/authActions";
import {
  Cloud,
  ExternalLink,
  FileText,
  HelpCircle,
  Home,
  LogOut,
  Mail,
  Maximize2,
  Moon,
  Music,
  ShieldAlert,
  ShieldCheck,
  Sun,
  Trash2,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

const TAROT_EXTRA_STORAGE_KEYS = [
  "genshu_tarot_srs_v1",
  "genshu_tarot_srs_random_v1",
  "genshu_tarot_quiz_random_v1",
  "genshu_tarot_academy_mistakes_v1",
  "genshu_tarot_achievements_v1",
  "genshu_tarot_atlas_notes_v1",
  "genshu_tarot_daily_streak_v1",
  "genshu_tarot_mascot_collapsed_v1",
] as const;

interface SettingsDrawerProps {
  authSession: AuthSessionState;
  onOpenAccountDialog: () => void;
  onRefreshAuth: () => Promise<void>;
}

function GoogleMarkIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

export function SettingsDrawer({
  authSession,
  onOpenAccountDialog,
  onRefreshAuth,
}: SettingsDrawerProps) {
  const {
    mode,
    hasParentHost,
    isInkTheme,
    toggleTheme,
    settings,
    updateSettings,
    ambientPlaying,
    toggleAmbient,
    selectAmbientTrack,
    setAmbientVolume,
    settingsOpen,
    setSettingsOpen,
    replaceJournalEntries,
    resetQuizStats,
    platform,
  } = useTarotApp();

  const [signingOut, setSigningOut] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [magicEmail, setMagicEmail] = useState("");
  const [magicSent, setMagicSent] = useState(false);
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [confirmClearData, setConfirmClearData] = useState(false);
  const [clearingData, setClearingData] = useState(false);

  const supabaseEnabled = isSupabaseConfigured();
  const sbProviders = useSupabaseAuthProviders();
  const legalBaseUrl = platform.isNative ? "https://www.genshu.app" : "";

  const handleClearLocalTarotData = async () => {
    setClearingData(true);
    try {
      const keysToRemove = new Set<string>([
        ...Object.values(TAROT_APP_CONFIG.storageKeys),
        ...TAROT_EXTRA_STORAGE_KEYS,
      ]);
      if (typeof window !== "undefined") {
        for (let i = 0; i < window.localStorage.length; i++) {
          const k = window.localStorage.key(i);
          if (k && k.startsWith("genshu_tarot_")) {
            keysToRemove.add(k);
          }
        }
        keysToRemove.forEach((k) => {
          try {
            window.localStorage.removeItem(k);
          } catch {
            // ignore
          }
        });
      }
      await Promise.all(
        Array.from(keysToRemove).map((k) =>
          platform.removeItem(k).catch(() => {})
        )
      );
      replaceJournalEntries([]);
      resetQuizStats();
      setConfirmClearData(false);
      toast.success("已永久清除本機所有塔羅日誌、學習與偏好紀錄");
    } catch {
      toast.error("清除資料時發生異常，請稍後再試");
    } finally {
      setClearingData(false);
    }
  };

  // Lock background scroll while drawer is open
  useEffect(() => {
    if (!settingsOpen || typeof document === "undefined") return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSettingsOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [settingsOpen, setSettingsOpen]);

  if (!settingsOpen) return null;

  const handleGoogleSignIn = async () => {
    const returnTo =
      typeof window !== "undefined"
        ? `${window.location.pathname}${window.location.search}`
        : TAROT_APP_CONFIG.standalonePath;
    if (supabaseEnabled) {
      setAuthBusy(true);
      const liveProviders =
        sbProviders.loaded && sbProviders.google
          ? sbProviders
          : await fetchSupabaseAuthProviders(undefined, { forceRefresh: true });
      if (liveProviders.google) {
        const res = await signInWithSupabaseOAuth("google", returnTo);
        if (!res.ok) {
          toast.error(res.error || "Google 登入啟動失敗");
          setAuthBusy(false);
        }
        return;
      }
      setAuthBusy(false);
    }
    window.location.href = `/api/auth/google?returnTo=${encodeURIComponent(returnTo)}`;
  };

  const handleAppleSignIn = async () => {
    const returnTo =
      typeof window !== "undefined"
        ? `${window.location.pathname}${window.location.search}`
        : TAROT_APP_CONFIG.standalonePath;
    setAuthBusy(true);
    const res = await signInWithSupabaseOAuth("apple", returnTo);
    if (!res.ok) {
      toast.error(res.error || "Apple 登入啟動失敗");
      setAuthBusy(false);
    }
  };

  const handleMagicLinkSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthBusy(true);
    const returnTo =
      typeof window !== "undefined"
        ? `${window.location.pathname}${window.location.search}`
        : TAROT_APP_CONFIG.standalonePath;
    const res = await signInWithSupabaseMagicLink(magicEmail, returnTo);
    setAuthBusy(false);
    if (res.ok) {
      setMagicSent(true);
      toast.success("登入連結已寄出，請至信箱點擊完成登入");
    } else {
      toast.error(res.error || "寄送登入連結失敗");
    }
  };

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await Promise.allSettled([
        signOutSupabase(),
        fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" }),
      ]);
      notifyAuthSessionChanged(null);
      await onRefreshAuth();
      toast.success("已登出帳號");
    } catch {
      toast.error("登出失敗，請稍後再試");
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="GENSHU | TAROT 偏好設定"
      onClick={() => setSettingsOpen(false)}
      className="fixed inset-0 z-[75] bg-black/45 flex justify-end"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[390px] h-dvh bg-[var(--bg-card)] text-[var(--text-main)] border-l border-[var(--border-strong)] flex flex-col overflow-hidden"
        style={{
          paddingTop: "env(safe-area-inset-top)",
          paddingBottom: "env(safe-area-inset-bottom)",
        }}
      >
        {/* Fixed Drawer Header */}
        <div className="px-5 py-3.5 border-b border-[var(--border-subtle)] flex items-center justify-between gap-2 shrink-0">
          <TarotLogo variant="compact" size="sm" />
          <button
            type="button"
            onClick={() => setSettingsOpen(false)}
            aria-label="關閉設定"
            className="w-9 h-9 rounded-[3px] inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-elevated)] transition-colors touch-manipulation"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Drawer Body */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-4 space-y-5">
          {/* Account / Privacy-First Storage Card (Native builds hide Web OAuth to satisfy Apple Guideline 4.8) */}
          {platform.isNative ? (
            <div className="rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-4 space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--text-main)]">
                <ShieldCheck className="w-4 h-4 text-[#3c6e67]" />
                本機優先隱私保護（免登入使用）
              </div>
              <p className="text-[12.5px] leading-[1.65] text-[var(--text-secondary)]">
                您的塔羅日誌、收藏牌面、記憶翻卡與成就進度均完整保存於本機裝置；可隨時於「日誌」匯出備份檔。
              </p>
            </div>
          ) : (
          <div className="rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--text-main)]">
                <Cloud className="w-4 h-4 text-[var(--accent-starlight)]" />
                GENSHU 帳號同步
              </span>
              {authSession.user && (
                <span className="text-[length:var(--type-meta)] font-medium text-[var(--accent-jade)]">
                  已連線
                </span>
              )}
            </div>

            {authSession.user ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  {authSession.user.picture ? (
                    <img
                      src={authSession.user.picture}
                      alt={authSession.user.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full object-cover border border-[var(--border-strong)] shrink-0"
                    />
                  ) : (
                    <span className="w-10 h-10 rounded-full bg-[#284664] text-[#f7f2e8] text-[14px] font-semibold flex items-center justify-center shrink-0">
                      {(authSession.user.name || "G").slice(0, 1).toUpperCase()}
                    </span>
                  )}
                  <div className="min-w-0">
                    <div className="text-[14px] font-semibold text-[var(--text-main)] truncate">
                      {authSession.user.name}
                    </div>
                    <div className="text-[12px] text-[var(--text-muted)] truncate">
                      {authSession.user.email}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={onOpenAccountDialog}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[42px] rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card)] text-[13px] font-medium text-[var(--text-main)] hover:border-[var(--accent-starlight)] transition-colors"
                  >
                    管理雲端備份
                  </button>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    disabled={signingOut}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[42px] rounded-[3px] border border-[var(--border-subtle)] text-[13px] text-[var(--text-muted)] hover:text-[var(--accent-cinnabar)] disabled:opacity-50 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    登出
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                <p className="text-[12.5px] leading-[1.6] text-[var(--text-secondary)]">
                  跨裝置同步塔羅日誌、收藏與學習紀錄，或直接免登入使用。
                </p>
                <div className="grid grid-cols-1 gap-2">
                  <button
                    type="button"
                    disabled={authBusy}
                    onClick={() => void handleGoogleSignIn()}
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card)] text-[13.5px] font-medium text-[var(--text-main)] hover:border-[var(--accent-starlight)] disabled:opacity-50 transition-colors"
                  >
                    <GoogleMarkIcon className="w-4 h-4" />
                    使用 Google 帳號登入
                  </button>
                  {supabaseEnabled && sbProviders.apple && (
                    <button
                      type="button"
                      disabled={authBusy}
                      onClick={() => void handleAppleSignIn()}
                      className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] rounded-[3px] border border-[var(--border-strong)] bg-[#141311] text-[#f7f2e8] text-[13.5px] font-medium hover:opacity-90 disabled:opacity-50 transition-opacity"
                    >
                      使用 Apple 帳號登入
                    </button>
                  )}
                </div>
                {supabaseEnabled && sbProviders.email && (
                  !showEmailForm ? (
                    <button
                      type="button"
                      onClick={() => setShowEmailForm(true)}
                      className="w-full min-h-[40px] rounded-[3px] text-[12.5px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)] inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-[var(--accent-starlight)]" />
                      改用 Email 免密碼登入
                    </button>
                  ) : (
                    <form onSubmit={(e) => void handleMagicLinkSubmit(e)} className="pt-1 space-y-2">
                      <div className="flex gap-1.5">
                        <input
                          type="email"
                          autoFocus
                          value={magicEmail}
                          onChange={(e) => {
                            setMagicEmail(e.target.value);
                            if (magicSent) setMagicSent(false);
                          }}
                          placeholder="輸入 Email 信箱"
                          className="flex-1 min-w-0 min-h-[40px] px-3 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[16px] sm:text-[12.5px] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-starlight)]"
                        />
                        <button
                          type="submit"
                          disabled={authBusy || !magicEmail.trim()}
                          className="inline-flex items-center justify-center gap-1 px-3 min-h-[40px] rounded-[3px] bg-[#284664] text-[#f7f2e8] border border-[var(--gold-on-dark)]/45 text-[12px] font-medium disabled:opacity-45 shrink-0 touch-manipulation"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          寄送
                        </button>
                      </div>
                      {magicSent && (
                        <p className="text-[length:var(--type-meta)] text-[#3c6e67]">
                          已寄出免密碼登入連結，請至信箱點擊確認。
                        </p>
                      )}
                    </form>
                  )
                )}
              </div>
            )}
          </div>
          )}

          {/* Theme Appearance Switcher */}
          <div className="space-y-2">
            <span className="text-[13px] font-semibold text-[var(--text-main)]">
              介面色調（晝夜主題）
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  if (isInkTheme) toggleTheme();
                }}
                className={`inline-flex items-center justify-center gap-2 min-h-[44px] rounded-[3px] border text-[13px] font-medium transition-colors ${
                  !isInkTheme
                    ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/45"
                    : "bg-[var(--bg-reading-well)] text-[var(--text-secondary)] border-[var(--border-subtle)]"
                }`}
              >
                <Sun className="w-4 h-4" />
                汝窯素宣
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!isInkTheme) toggleTheme();
                }}
                className={`inline-flex items-center justify-center gap-2 min-h-[44px] rounded-[3px] border text-[13px] font-medium transition-colors ${
                  isInkTheme
                    ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/45"
                    : "bg-[var(--bg-reading-well)] text-[var(--text-secondary)] border-[var(--border-subtle)]"
                }`}
              >
                <Moon className="w-4 h-4" />
                松煙墨硯
              </button>
            </div>
          </div>

          {/* Healing Soundscape Section */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--text-main)]">
                <Music className="w-4 h-4 text-[var(--accent-starlight)]" />
                療癒心靈聲景（三軌離線播放）
              </span>
              <button
                type="button"
                onClick={toggleAmbient}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-[12px] font-medium border transition-colors ${
                  ambientPlaying
                    ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/45"
                    : "bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]"
                }`}
              >
                {ambientPlaying ? (
                  <>
                    <Volume2 className="w-3.5 h-3.5" />
                    播放中
                  </>
                ) : (
                  <>
                    <VolumeX className="w-3.5 h-3.5" />
                    已靜音
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {TAROT_SOUNDSCAPE_CATALOG.map((track) => {
                const selected = settings.ambientTrack === track.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => selectAmbientTrack(track.id)}
                    className={`text-left rounded-[3px] p-3.5 border transition-colors ${
                      selected
                        ? "border-[var(--accent-starlight)] bg-[var(--accent-starlight-bg)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-reading-well)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13.5px] font-semibold text-[var(--text-main)]">
                        {track.label}
                      </span>
                      {selected && ambientPlaying && (
                        <span className="text-[length:var(--type-meta)] font-medium text-[var(--accent-starlight)]">
                          聆聽中
                        </span>
                      )}
                    </div>
                    <p className="text-[12.5px] text-[var(--text-muted)] mt-0.5 leading-relaxed">
                      {track.desc}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Volume Slider */}
            <div className="rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] px-3.5 py-3">
              <div className="flex items-center justify-between text-[12.5px] text-[var(--text-secondary)] mb-2">
                <span>聲景音量</span>
                <span className="tabular-nums font-medium">
                  {Math.round(settings.ambientVolume * 100)}%
                </span>
              </div>
              <input
                type="range"
                min={5}
                max={100}
                step={5}
                value={Math.round(settings.ambientVolume * 100)}
                onChange={(e) => setAmbientVolume(Number(e.target.value) / 100)}
                className="w-full accent-[#284664] cursor-pointer"
                aria-label="療癒聲景音量"
              />
            </div>
          </div>

          {/* Core Reading & Feedback Toggles */}
          <div className="space-y-2.5">
            <ToggleRow
              label="預設啟用逆位牌"
              desc="新手可先關閉，待熟悉 78 張正位象徵後再開啟"
              checked={settings.allowReversed}
              onChange={(v) => updateSettings({ allowReversed: v })}
            />
            <ToggleRow
              label="抽牌與翻牌音效"
              desc="洗牌紙聲、翻牌微響與完成占卜時的 432Hz 頌缽鐘鳴"
              checked={settings.enableSound}
              onChange={(v) => {
                updateSettings({ enableSound: v });
                if (v) platform.playTone("chime");
              }}
            />
            <ToggleRow
              label="觸覺回饋（Haptics）"
              desc="行動端洗牌與翻牌震動提示"
              checked={settings.enableHaptics}
              onChange={(v) => updateSettings({ enableHaptics: v })}
            />
          </div>

          {/* Parent / Child Seamless Switch Action — ONLY shown when user came from GENSHU parent app */}
          {hasParentHost &&
            (mode === "embedded" ? (
              <a
                href={TAROT_APP_CONFIG.standaloneFromParentPath}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] rounded-[3px] bg-[#284664] text-[#f7f2e8] border border-[var(--gold-on-dark)]/45 text-[13.5px] font-medium hover:bg-[#315477] transition-colors"
              >
                <Maximize2 className="w-4 h-4" />
                切換至獨立全螢幕 APP
              </a>
            ) : (
              <a
                href="/home"
                className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] text-[13.5px] font-medium text-[var(--text-main)] hover:border-[var(--accent-brand)] transition-colors"
              >
                <BrandEmblem size={20} kiln="flagship" />
                <Home className="w-4 h-4 text-[var(--accent-brand)]" />
                返回玄樞主站・每日書房
              </a>
            ))}

          {/* Legal, Privacy & Self-Service Data Deletion (Apple 1.5 / 4.3 / 5.1.1(v) & Google Play Compliance) */}
          <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
            <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--text-main)]">
              <ShieldCheck className="w-4 h-4 text-[var(--accent-starlight)]" />
              隱私權、服務條款與資料管理
            </div>

            <div className="grid grid-cols-3 gap-2">
              <a
                href={`${legalBaseUrl}/privacy`}
                target={platform.isNative ? "_blank" : undefined}
                rel={platform.isNative ? "noopener noreferrer" : undefined}
                className="inline-flex items-center justify-center gap-1 min-h-[40px] px-2 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[12px] font-medium text-[var(--text-main)] hover:border-[var(--accent-starlight)] transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-starlight)] shrink-0" />
                <span>隱私政策</span>
              </a>
              <a
                href={`${legalBaseUrl}/terms`}
                target={platform.isNative ? "_blank" : undefined}
                rel={platform.isNative ? "noopener noreferrer" : undefined}
                className="inline-flex items-center justify-center gap-1 min-h-[40px] px-2 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[12px] font-medium text-[var(--text-main)] hover:border-[var(--accent-starlight)] transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-[var(--accent-gold)] shrink-0" />
                <span>服務條款</span>
              </a>
              <a
                href={`${legalBaseUrl}/support`}
                target={platform.isNative ? "_blank" : undefined}
                rel={platform.isNative ? "noopener noreferrer" : undefined}
                className="inline-flex items-center justify-center gap-1 min-h-[40px] px-2 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[12px] font-medium text-[var(--text-main)] hover:border-[var(--accent-starlight)] transition-colors"
              >
                <HelpCircle className="w-3.5 h-3.5 text-[#3c6e67] shrink-0" />
                <span>客服支援</span>
                {platform.isNative && <ExternalLink className="w-2.5 h-2.5 opacity-70" />}
              </a>
            </div>

            {/* 2-Step Self-Service Local Data Deletion (Apple 5.1.1(v) / Google Play Data Deletion) */}
            {confirmClearData ? (
              <div className="rounded-[3px] bg-[#b04038]/8 border border-[#b04038]/35 p-3 space-y-2.5">
                <div className="flex items-start gap-2 text-[12px] text-[#b04038] font-medium leading-relaxed">
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    確認永久清除此裝置內所有塔羅日誌、收藏、記憶翻卡、測驗與成就紀錄？此動作無法復原。
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={clearingData}
                    onClick={() => void handleClearLocalTarotData()}
                    className="flex-1 min-h-[40px] px-3 rounded-[3px] bg-[#b04038] text-[#f7f2e8] text-[12.5px] font-semibold disabled:opacity-50 touch-manipulation"
                  >
                    {clearingData ? "清除中…" : "確認永久清除"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClearData(false)}
                    className="min-h-[40px] px-3.5 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[12.5px] font-medium text-[var(--text-secondary)] touch-manipulation"
                  >
                    取消
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClearData(true)}
                className="w-full inline-flex items-center justify-center gap-1.5 min-h-[42px] rounded-[3px] border border-[#b04038]/40 bg-[var(--bg-reading-well)] text-[12.5px] font-medium text-[#b04038] hover:border-[#b04038] transition-colors touch-manipulation"
              >
                <Trash2 className="w-3.5 h-3.5" />
                清除本機塔羅資料
              </button>
            )}

            {/* Non-Medical / Non-Financial Self-Reflection Disclaimer */}
            <div className="rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3 text-[13px] leading-[1.8] text-[var(--text-muted)] space-y-1">
              <p className="font-medium text-[var(--text-secondary)]">
                GENSHU | TAROT · 1909 偉特原典自我覺察與文化學習工具
              </p>
              <p>
                所有牌陣解讀與學院內容僅供文化研究、自我探索與思緒整理參考，不構成醫療診斷、心理治療、法律或投資建議；您對自身選擇始終保有完整決定權。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ToggleRow({
  label,
  desc,
  checked,
  onChange,
}: {
  label: string;
  desc: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-3 rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5 min-h-[56px] cursor-pointer hover:border-[var(--border-strong)] transition-colors">
      <div className="min-w-0">
        <div className="text-[13.5px] font-medium text-[var(--text-main)]">{label}</div>
        <div className="text-[12px] text-[var(--text-muted)] mt-0.5 leading-snug">{desc}</div>
      </div>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-5 w-5 accent-[#284664] shrink-0"
      />
    </label>
  );
}
