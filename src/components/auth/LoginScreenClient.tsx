"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { m, useReducedMotion } from "framer-motion";
import { toast } from "sonner";
import {
  ArrowRight,
  CheckCircle2,
  CloudDownload,
  CloudUpload,
  Download,
  HardDrive,
  Home,
  LogOut,
  Upload,
} from "lucide-react";
import { BrandEmblem, CelestialArchivalBackdrop } from "@/components/common/BrandEmblem";
import { TaijiThemeToggle } from "@/components/common/TaijiThemeToggle";
import {
  STORAGE_KEYS,
  exportMingliVault,
  importMingliVault,
  readStorage,
  writeStorage,
} from "@/lib/storage";
import { usePreferredHomeHref } from "@/lib/useIsStandalonePwa";
import { notifyAuthSessionChanged } from "@/lib/useAuthSession";
import type { GoogleUserProfile } from "@/lib/auth/sessionCrypto";
import type { CloudBackupFileMeta } from "@/lib/auth/googleDriveVault";

const SONG_EASE = [0.22, 1, 0.36, 1] as const;

function GoogleMarkSvg({ className = "w-4 h-4" }: { className?: string }) {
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

/**
 * Minimal Song-Edition Animated Celestial Armillary Medallion
 * Dual counter-rotating orbital hairlines framing the official Enso-Taiji BrandEmblem.
 */
function CelestialLoginMedallion({ isYin }: { isYin: boolean }) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative w-44 h-44 sm:w-52 sm:h-52 mx-auto flex items-center justify-center select-none">
      {/* Outer Soft Breathing Aura */}
      <m.div
        aria-hidden="true"
        className="absolute inset-4 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--accent-brand) 14%, transparent) 0%, transparent 72%)",
        }}
        animate={prefersReduced ? undefined : { scale: [0.96, 1.06, 0.96], opacity: [0.65, 1, 0.65] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Outer Slow-Orbit Armillary Ring */}
      <m.svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        className="absolute inset-0 w-full h-full pointer-events-none"
        animate={prefersReduced ? undefined : { rotate: 360 }}
        transition={{ duration: 54, repeat: Infinity, ease: "linear" }}
      >
        <circle
          cx="110"
          cy="110"
          r="102"
          fill="none"
          stroke="var(--border-strong)"
          strokeWidth="0.9"
          strokeDasharray="3 5"
        />
        {/* Four Cardinal Ticks */}
        <line x1="110" y1="3" x2="110" y2="13" stroke="var(--accent-gold)" strokeWidth="1.2" />
        <line x1="110" y1="207" x2="110" y2="217" stroke="var(--accent-gold)" strokeWidth="1.2" />
        <line x1="3" y1="110" x2="13" y2="110" stroke="var(--accent-gold)" strokeWidth="1.2" />
        <line x1="207" y1="110" x2="217" y2="110" stroke="var(--accent-gold)" strokeWidth="1.2" />
        {/* Tea-Gold Solar Orbital Node */}
        <circle cx="110" cy="8" r="3.4" fill="var(--accent-gold)" />
      </m.svg>

      {/* Inner Counter-Rotating Ru-Celadon Orbit */}
      <m.svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        className="absolute inset-0 w-full h-full pointer-events-none"
        animate={prefersReduced ? undefined : { rotate: -360 }}
        transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
      >
        <circle
          cx="110"
          cy="110"
          r="76"
          fill="none"
          stroke="var(--accent-brand)"
          strokeOpacity="0.42"
          strokeWidth="1"
          strokeDasharray="24 10 6 10"
        />
        {/* Cinnabar Nodal Dot */}
        <circle cx="186" cy="110" r="2.8" fill="var(--accent-cinnabar)" />
      </m.svg>

      {/* Center Medallion & Official Enso-Taiji Emblem */}
      <m.div
        className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full surface-card border border-[var(--border-strong)] flex items-center justify-center"
        animate={prefersReduced ? undefined : { y: [0, -3.5, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-1.5 rounded-full border border-[var(--border-subtle)] pointer-events-none"
        />
        <BrandEmblem size={56} kiln="flagship" />
      </m.div>
    </div>
  );
}

function formatShortTime(iso?: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleString("zh-TW", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function LoginScreenClient() {
  const router = useRouter();
  const prefersReduced = useReducedMotion();
  const [isYin, setIsYin] = useState(false);
  const { homeHref, isAppContext } = usePreferredHomeHref();
  const [returnTo, setReturnTo] = useState("/overview");
  const [hasExplicitReturnTo, setHasExplicitReturnTo] = useState(false);
  const [noticeText, setNoticeText] = useState<string | null>(null);
  const [sessionLoaded, setSessionLoaded] = useState(false);
  const [configured, setConfigured] = useState(false);
  const [user, setUser] = useState<GoogleUserProfile | null>(null);
  const [cloudMeta, setCloudMeta] = useState<CloudBackupFileMeta | null>(null);
  const [busy, setBusy] = useState<null | "backup" | "restore" | "logout">(null);
  const [localProfileCount, setLocalProfileCount] = useState<number>(0);
  const [avatarBroken, setAvatarBroken] = useState(false);
  const importInputRef = useRef<HTMLInputElement | null>(null);

  const loadSessionAndCloud = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/session", { cache: "no-store" });
      if (!res.ok) {
        setSessionLoaded(true);
        return;
      }
      const data = await res.json();
      setConfigured(Boolean(data.configured));
      const authedUser: GoogleUserProfile | null = data.authenticated ? data.user || null : null;
      setUser(authedUser);
      setAvatarBroken(false);
      notifyAuthSessionChanged(authedUser);
      setSessionLoaded(true);

      if (authedUser) {
        const metaRes = await fetch("/api/cloud/backup?metaOnly=1", { cache: "no-store" });
        if (metaRes.ok) {
          const metaData = await metaRes.json();
          setCloudMeta(metaData.metadata || null);
        }
      } else {
        setCloudMeta(null);
      }
    } catch {
      setSessionLoaded(true);
    }
  }, []);

  useEffect(() => {
    try {
      const savedProfiles = readStorage<unknown[]>(STORAGE_KEYS.SAVED_PROFILES, []);
      setLocalProfileCount(Array.isArray(savedProfiles) ? savedProfiles.length : 0);

      const savedTheme = readStorage<"paper" | "ink" | null>(STORAGE_KEYS.THEME, null);
      if (savedTheme === "ink") {
        document.documentElement.classList.add("theme-ink");
        setIsYin(true);
      } else {
        document.documentElement.classList.remove("theme-ink");
        setIsYin(false);
      }

      const sp = new URLSearchParams(window.location.search);
      const nextRaw = sp.get("returnTo");
      if (nextRaw && nextRaw.startsWith("/") && !nextRaw.startsWith("//")) {
        setReturnTo(nextRaw);
        setHasExplicitReturnTo(true);
      }
      const authStatus = sp.get("auth");
      if (authStatus) {
        if (authStatus === "connected") setNoticeText("已登入 Google 帳號");
        else if (authStatus === "cancelled") setNoticeText("已取消登入");
        else if (authStatus === "unconfigured") setNoticeText("本機離線模式");
        else setNoticeText("驗證未完成，請重試");

        sp.delete("auth");
        const cleanQuery = sp.toString();
        window.history.replaceState(
          window.history.state,
          "",
          `${window.location.pathname}${cleanQuery ? `?${cleanQuery}` : ""}`
        );
      }
    } catch {
      // ignore storage errors
    }

    void loadSessionAndCloud();
  }, [loadSessionAndCloud]);

  useEffect(() => {
    if (!hasExplicitReturnTo) {
      setReturnTo(isAppContext ? "/home" : "/overview");
    }
  }, [isAppContext, hasExplicitReturnTo]);

  const handleToggleTheme = () => {
    const next = !isYin;
    setIsYin(next);
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("theme-ink", next);
    }
    writeStorage(STORAGE_KEYS.THEME, next ? "ink" : "paper");
  };

  const handleGoogleSignIn = () => {
    window.location.href = `/api/auth/google?returnTo=${encodeURIComponent(returnTo)}`;
  };

  const handleBackupNow = async () => {
    setBusy("backup");
    try {
      const snapshot = exportMingliVault();
      const res = await fetch("/api/cloud/backup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ snapshot }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "雲端備份失敗");
        return;
      }
      setCloudMeta(data.metadata || null);
      toast.success("已備份至雲端");
    } catch {
      toast.error("連線異常");
    } finally {
      setBusy(null);
    }
  };

  const handleRestoreMerge = async () => {
    setBusy("restore");
    try {
      const res = await fetch("/api/cloud/backup", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok || !data.hasBackup || !data.snapshot) {
        toast.info("尚無雲端備份");
        return;
      }
      const imported = importMingliVault(JSON.stringify(data.snapshot), "merge");
      if (imported.ok) {
        const refreshed = readStorage<unknown[]>(STORAGE_KEYS.SAVED_PROFILES, []);
        setLocalProfileCount(Array.isArray(refreshed) ? refreshed.length : 0);
        toast.success("已從雲端還原");
      } else {
        toast.error(imported.message);
      }
    } catch {
      toast.error("連線異常");
    } finally {
      setBusy(null);
    }
  };

  const handleLogout = async () => {
    setBusy("logout");
    try {
      await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" });
      setUser(null);
      setCloudMeta(null);
      notifyAuthSessionChanged(null);
      toast.success("已登出");
    } catch {
      toast.error("登出失敗");
    } finally {
      setBusy(null);
    }
  };

  const handleLocalExport = () => {
    try {
      const snapshot = exportMingliVault();
      const json = JSON.stringify(snapshot, null, 2);
      const blob = new Blob([json], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const stamp = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `genshu-vault-${stamp}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success("已匯出本機備份檔");
    } catch {
      toast.error("匯出本機備份失敗");
    }
  };

  const handleLocalImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const text = await file.text();
    const res = importMingliVault(text, "merge");
    if (res.ok) {
      const refreshed = readStorage<unknown[]>(STORAGE_KEYS.SAVED_PROFILES, []);
      setLocalProfileCount(Array.isArray(refreshed) ? refreshed.length : 0);
      toast.success("已還原本機備份");
      router.push(returnTo);
    } else {
      toast.error(res.message);
    }
  };

  return (
    <div className={isYin ? "theme-ink min-h-[100dvh]" : "min-h-[100dvh]"}>
      <div className="min-h-[100dvh] flex flex-col justify-between bg-[var(--bg-page)] text-[var(--text-main)] relative overflow-hidden">
        {/* Serene Ambient Ink Backdrop */}
        <CelestialArchivalBackdrop motif="sumi" className="opacity-28" />

        {/* Top Brand Hairline + Whisper-Quiet Masthead */}
        <div className="header-brand-hairline w-full relative z-20" aria-hidden="true" />
        <header className="relative z-20 pt-[env(safe-area-inset-top)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
            <Link
              href={homeHref}
              className="min-h-[36px] px-3 py-1.5 rounded-xl surface-card border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] inline-flex items-center gap-1.5 transition-colors btn-tactile"
            >
              <Home className="w-3.5 h-3.5 tone-gold" />
              <span>{isAppContext ? "APP 首頁" : "產品介紹"}</span>
            </Link>

            <TaijiThemeToggle isYin={isYin} onToggle={handleToggleTheme} />
          </div>
        </header>

        {/* Centered Visual Stage */}
        <main
          id="main-content"
          className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-8"
        >
          <m.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: SONG_EASE }}
            className="w-full max-w-[340px] flex flex-col items-center text-center space-y-7"
          >
            {/* Animated Orbital Celestial Medallion */}
            <CelestialLoginMedallion isYin={isYin} />

            {/* CIS v7.0 Proposal 02 Stacked Monograph Wordmark */}
            <div className="w-full max-w-[240px] space-y-2">
              <h1
                className={`font-display-latin text-2xl sm:text-[27px] font-semibold tracking-[0.26em] leading-none ${
                  isYin ? "text-[#c8b08a]" : "text-[var(--text-main)]"
                }`}
              >
                GENSHU
              </h1>
              <div className="cis-divider-gold" aria-hidden="true">
                <span
                  className={`w-1.5 h-1.5 rotate-45 shrink-0 ${
                    isYin ? "bg-[#c8b08a]" : "bg-[var(--accent-gold)]/75"
                  }`}
                />
              </div>
              <div className="font-serif-editorial text-lg font-semibold tracking-[0.26em] text-[var(--text-main)] leading-none">
                玄樞
              </div>
              <p className="text-[11.5px] tracking-[0.16em] text-[var(--text-muted)] pt-0.5">
                天文實算 × 東西十脈自我覺察書房
              </p>
            </div>

            {/* Compact Status Pill (only when triggered by OAuth callback) */}
            {noticeText && (
              <div
                role="status"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full pill-jade text-[11px] font-medium"
              >
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>{noticeText}</span>
              </div>
            )}

            {/* Clean Action Stack */}
            <div className="w-full space-y-3 pt-1">
              {!sessionLoaded ? (
                <div className="h-12 flex items-center justify-center">
                  <div className="w-5 h-5 rounded-full border-2 border-[var(--accent-brand)] border-t-transparent animate-spin" />
                </div>
              ) : user ? (
                <>
                  {/* Compact Signed-In Identity Pill */}
                  <div className="rounded-2xl surface-card border border-[var(--border-subtle)] px-3.5 py-2.5 flex items-center justify-between gap-2.5 text-left">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {user.picture && !avatarBroken ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={user.picture}
                          alt={user.name}
                          referrerPolicy="no-referrer"
                          onError={() => setAvatarBroken(true)}
                          className="w-9 h-9 rounded-full border border-[var(--border-strong)] object-cover shrink-0" loading="lazy" decoding="async" />
                      ) : (
                        <div className="w-9 h-9 rounded-full bg-[var(--accent-brand-bg)] tone-brand font-serif-editorial font-bold flex items-center justify-center text-sm shrink-0">
                          {(user.name || "G").slice(0, 1)}
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[var(--text-main)] truncate">
                          {user.name}
                        </div>
                        <div className="text-xs font-mono text-[var(--text-muted)] truncate">
                          {cloudMeta?.modifiedTime
                            ? `雲端同步 ${formatShortTime(cloudMeta.modifiedTime)}`
                            : user.email}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={busy !== null}
                      onClick={handleLogout}
                      aria-label="登出 Google 帳號"
                      title="登出"
                      className="min-h-[34px] min-w-[34px] rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer shrink-0"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <Link
                    href={returnTo}
                    className="w-full min-h-[48px] px-5 py-3 rounded-2xl btn-imperial text-sm font-bold inline-flex items-center justify-center gap-2 btn-tactile"
                  >
                    <span>進入玄樞書房</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  {/* Unified Cloud + Local Vault Backup Panel */}
                  <div className="rounded-2xl surface-card border border-[var(--border-subtle)] p-3.5 space-y-2.5 text-left">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.06em] text-[var(--text-secondary)]">
                        <HardDrive className="w-3.5 h-3.5 tone-brand" />
                        <span>資料備份與還原</span>
                      </span>
                      <span className="text-xs font-mono text-[var(--text-muted)]">
                        本機 {localProfileCount} 筆命造
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        disabled={busy !== null}
                        onClick={handleBackupNow}
                        className="min-h-[40px] px-3 py-2 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] text-xs font-semibold text-[var(--text-main)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <CloudUpload className="w-3.5 h-3.5 tone-brand" />
                        <span>{busy === "backup" ? "備份中…" : "備份雲端"}</span>
                      </button>
                      <button
                        type="button"
                        disabled={busy !== null || !cloudMeta}
                        onClick={handleRestoreMerge}
                        className="min-h-[40px] px-3 py-2 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-xs font-semibold text-[var(--text-main)] inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                      >
                        <CloudDownload className="w-3.5 h-3.5 tone-gold" />
                        <span>{busy === "restore" ? "還原中…" : "雲端還原"}</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-0.5">
                      <button
                        type="button"
                        onClick={handleLocalExport}
                        className="min-h-[36px] px-2.5 py-1.5 rounded-xl border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[11.5px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>匯出本機檔</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => importInputRef.current?.click()}
                        className="min-h-[36px] px-2.5 py-1.5 rounded-xl border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[11.5px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>匯入本機檔</span>
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {configured && (
                    <button
                      type="button"
                      onClick={handleGoogleSignIn}
                      className="w-full min-h-[48px] px-5 py-3 rounded-2xl surface-card border border-[var(--border-strong)] hover:border-[var(--accent-brand)] text-sm font-bold text-[var(--text-main)] inline-flex items-center justify-center gap-2.5 cursor-pointer transition-colors btn-tactile"
                    >
                      <GoogleMarkSvg className="w-4 h-4 shrink-0" />
                      <span>使用 Google 帳號登入</span>
                    </button>
                  )}

                  <Link
                    href={returnTo}
                    className="w-full min-h-[48px] px-5 py-3 rounded-2xl btn-imperial text-sm font-bold inline-flex items-center justify-center gap-2 btn-tactile"
                  >
                    <span>先不登入・直接進入</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  {/* Local Vault Backup & Restore Card for Guest Users */}
                  <div className="rounded-2xl surface-card border border-[var(--border-subtle)] p-3.5 space-y-2.5 text-left">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.06em] text-[var(--text-secondary)]">
                        <HardDrive className="w-3.5 h-3.5 tone-gold" />
                        <span>本機資料備份</span>
                      </span>
                      <span className="text-xs font-mono text-[var(--text-muted)]">
                        本機 {localProfileCount} 筆命造
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={handleLocalExport}
                        className="min-h-[38px] px-2.5 py-1.5 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] text-xs font-semibold text-[var(--text-main)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <Download className="w-3.5 h-3.5 tone-brand" />
                        <span>匯出本機檔</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => importInputRef.current?.click()}
                        className="min-h-[38px] px-2.5 py-1.5 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-xs font-semibold text-[var(--text-main)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <Upload className="w-3.5 h-3.5 tone-gold" />
                        <span>匯入本機檔</span>
                      </button>
                    </div>
                  </div>
                </>
              )}

              <input
                ref={importInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleLocalImport}
                className="hidden"
              />
            </div>
          </m.div>
        </main>

        {/* Minimal Single-Line Legal Footer */}
        <footer className="relative z-20 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 px-5 text-center">
          <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] text-[var(--text-muted)]">
            <Link href="/brand" className="hover:text-[var(--text-main)] transition-colors">
              品牌介紹
            </Link>
            <span aria-hidden="true" className="opacity-35">·</span>
            <Link href="/terms" className="hover:text-[var(--text-main)] transition-colors">
              服務條款
            </Link>
            <span aria-hidden="true" className="opacity-35">·</span>
            <Link href="/privacy" className="hover:text-[var(--text-main)] transition-colors">
              隱私權政策
            </Link>
            <span aria-hidden="true" className="opacity-35">·</span>
            <Link href="/support#data-deletion" className="hover:text-[var(--text-main)] transition-colors">
              資料刪除
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
