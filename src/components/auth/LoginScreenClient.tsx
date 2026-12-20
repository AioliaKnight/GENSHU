"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { m, useReducedMotion } from "framer-motion";
import { toast } from "sonner";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Cloud,
  CloudDownload,
  CloudUpload,
  Download,
  HardDrive,
  Home,
  Lock,
  LogOut,
  ShieldCheck,
  Upload,
} from "lucide-react";
import {
  BrandEmblem,
  BrandLockup,
  CelestialArchivalBackdrop,
} from "@/components/common/BrandEmblem";
import { TaijiThemeToggle } from "@/components/common/TaijiThemeToggle";
import { SiteMasthead } from "@/components/layout/SiteMasthead";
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
 * CIS v7.2 Song-Edition Celestial Armillary Medallion
 * Harmonized for Flagship Celadon (#3A6D66) in Yang mode and Obsidian Gold (#161513) in Yin mode.
 */
function CelestialLoginMedallion({ isYin }: { isYin: boolean }) {
  const prefersReduced = useReducedMotion();
  const outerStroke = isYin ? "rgba(200, 176, 138, 0.36)" : "rgba(216, 194, 157, 0.42)";
  const tickStroke = isYin ? "#c8b08a" : "#d8c29d";
  const innerStroke = isYin ? "rgba(240, 235, 226, 0.32)" : "rgba(248, 245, 238, 0.44)";

  return (
    <div className="relative w-32 h-32 lg:w-44 lg:h-44 mx-auto flex items-center justify-center select-none">
      {/* Outer Slow-Orbit Armillary Ring */}
      <m.svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        className="absolute inset-0 w-full h-full pointer-events-none"
        animate={prefersReduced ? undefined : { rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        <circle
          cx="110"
          cy="110"
          r="102"
          fill="none"
          stroke={outerStroke}
          strokeWidth="0.9"
          strokeDasharray="3 6"
        />
        <line x1="110" y1="3" x2="110" y2="12" stroke={tickStroke} strokeWidth="1.2" />
        <line x1="110" y1="208" x2="110" y2="217" stroke={tickStroke} strokeWidth="1.2" />
        <line x1="3" y1="110" x2="12" y2="110" stroke={tickStroke} strokeWidth="1.2" />
        <line x1="208" y1="110" x2="217" y2="110" stroke={tickStroke} strokeWidth="1.2" />
        <circle cx="110" cy="8" r="3" fill={tickStroke} />
      </m.svg>

      {/* Inner Counter-Rotating Celestial Track */}
      <m.svg
        aria-hidden="true"
        viewBox="0 0 220 220"
        className="absolute inset-0 w-full h-full pointer-events-none"
        animate={prefersReduced ? undefined : { rotate: -360 }}
        transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
      >
        <circle
          cx="110"
          cy="110"
          r="76"
          fill="none"
          stroke={innerStroke}
          strokeWidth="0.95"
          strokeDasharray="22 10 5 10"
        />
        <circle cx="186" cy="110" r="2.8" fill="#dc6046" />
      </m.svg>

      {/* Center Archival Medallion */}
      <div
        className={`relative z-10 w-20 h-20 lg:w-24 lg:h-24 rounded-full flex items-center justify-center border ${
          isYin
            ? "bg-[#1b1916] border-[#c8b08a]/40"
            : "bg-[#325f59] border-[#d8c29d]/45"
        }`}
      >
        <div
          aria-hidden="true"
          className={`absolute inset-1.5 rounded-full border pointer-events-none ${
            isYin ? "border-[#c8b08a]/20" : "border-[#f8f5ee]/20"
          }`}
        />
        <BrandEmblem
          size={48}
          variant={isYin ? "obsidian" : "celadon-ground"}
        />
      </div>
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
  const [showLocalVault, setShowLocalVault] = useState(false);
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
        if (authStatus === "connected") setNoticeText("已連結 Google 帳號");
        else if (authStatus === "cancelled") setNoticeText("已取消登入流程");
        else if (authStatus === "unconfigured") setNoticeText("目前為本機離線模式");
        else setNoticeText("登入驗證未完成，請再試一次");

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
      toast.success("已備份至個人 Google 雲端空間");
    } catch {
      toast.error("連線異常，請稍後再試");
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
        toast.info("雲端空間尚未建立備份");
        return;
      }
      const imported = importMingliVault(JSON.stringify(data.snapshot), "merge");
      if (imported.ok) {
        const refreshed = readStorage<unknown[]>(STORAGE_KEYS.SAVED_PROFILES, []);
        setLocalProfileCount(Array.isArray(refreshed) ? refreshed.length : 0);
        toast.success("已從雲端合併還原");
      } else {
        toast.error(imported.message);
      }
    } catch {
      toast.error("連線異常，請稍後再試");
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
      toast.success("已安全登出（本機檔案皆完整保留）");
    } catch {
      toast.error("登出失敗，請稍後再試");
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
        <CelestialArchivalBackdrop motif="sumi" className="opacity-22" />

        {/* Unified Song-Edition Masthead */}
        <SiteMasthead
          maxWidthClass="max-w-5xl"
          zIndexClass="z-30"
          left={
            <Link href={homeHref} className="flex items-center min-w-0 group">
              <BrandLockup size="sm" variant="seal" interactive />
            </Link>
          }
          right={
            <div className="flex items-center gap-2">
              <Link
                href={homeHref}
                className="min-h-[36px] px-3 py-1.5 rounded-xl surface-card border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] inline-flex items-center gap-1.5 transition-colors duration-200 btn-tactile"
              >
                <Home className="w-3.5 h-3.5 tone-brand" />
                <span>{isAppContext ? "APP 首頁" : "返回首頁"}</span>
              </Link>
              <TaijiThemeToggle isYin={isYin} onToggle={handleToggleTheme} />
            </div>
          }
        />

        {/* Centered Song-Edition Split Folio Stage */}
        <main
          id="main-content"
          className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 py-8 sm:py-12"
        >
          <m.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: SONG_EASE }}
            className={`w-full max-w-[440px] lg:max-w-[880px] rounded-[24px] overflow-hidden border grid grid-cols-1 lg:grid-cols-12 ${
              isYin
                ? "border-[#c8b08a]/28 bg-[#161513]"
                : "border-[var(--border-strong)]/80 bg-[var(--bg-card)]"
            }`}
          >
            {/* Left Showcase Panel — Official CIS v7.2 Celadon Ground (Yang) / Obsidian Gold (Yin) */}
            <section
              aria-label="GENSHU 玄樞品牌識別"
              className={`lg:col-span-5 relative p-6 sm:p-8 lg:p-9 flex flex-col justify-between gap-6 ${
                isYin
                  ? "bg-[#161513] text-[#f0ebe2] border-b lg:border-b-0 lg:border-r border-[#c8b08a]/20"
                  : "bg-[#3a6d66] text-[#f8f5ee]"
              }`}
            >
              {/* Subtle Archival Inner Hairline Frame */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-3 rounded-[16px] border ${
                  isYin ? "border-[#c8b08a]/18" : "border-[#d8c29d]/28"
                }`}
              />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span
                  className={`text-[10.5px] font-mono uppercase tracking-[0.2em] font-semibold ${
                    isYin ? "text-[#c8b08a]" : "text-[#d8c29d]"
                  }`}
                >
                  GENSHU ARCHIVE
                </span>
                <span
                  className={`w-1.5 h-1.5 rounded-full bg-[#dc6046]`}
                  aria-hidden="true"
                />
              </div>

              <div className="relative z-10 flex flex-col items-center text-center space-y-4 py-1 lg:py-2">
                <CelestialLoginMedallion isYin={isYin} />
                <BrandLockup
                  size="md"
                  variant={isYin ? "obsidian" : "celadon-ground"}
                />
                <p
                  className={`text-xs leading-relaxed max-w-[260px] ${
                    isYin ? "text-[#c4bbb0]" : "text-[#f8f5ee]/82"
                  }`}
                >
                  天文曆法實算，東西十脈映照。把命盤檔案與日常覺察，安靜收進自己的書房。
                </p>
              </div>

              {/* Three Calm Trust Pillars (Desktop) */}
              <ul
                className={`relative z-10 hidden lg:flex flex-col gap-2.5 pt-4 border-t text-[11.5px] ${
                  isYin
                    ? "border-[#c8b08a]/18 text-[#d6cec3]"
                    : "border-[#f8f5ee]/16 text-[#f8f5ee]/88"
                }`}
              >
                <li className="flex items-start gap-2.5">
                  <ShieldCheck
                    className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                      isYin ? "text-[#c8b08a]" : "text-[#d8c29d]"
                    }`}
                  />
                  <span>最小權限授權，備份僅存個人 Google Drive 隱藏空間</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Cloud
                    className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                      isYin ? "text-[#c8b08a]" : "text-[#d8c29d]"
                    }`}
                  />
                  <span>跨手機與電腦同步命造清單、占卜日誌與活盤紀錄</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Lock
                    className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                      isYin ? "text-[#c8b08a]" : "text-[#d8c29d]"
                    }`}
                  />
                  <span>免註冊亦可離線排盤，資料主導權始終歸你</span>
                </li>
              </ul>
            </section>

            {/* Right Action Folio — Parchment Surface (Yang) / Deep Ink Surface (Yin) */}
            <section
              aria-label="帳號登入與雲端同步操作"
              className={`lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center ${
                isYin ? "bg-[#191714]" : "bg-[var(--bg-card)]"
              }`}
            >
              <div className="w-full max-w-[380px] mx-auto space-y-6">
                {/* Compact Status Pill (only when triggered by OAuth callback) */}
                {noticeText && (
                  <div
                    role="status"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full pill-jade text-xs font-medium"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{noticeText}</span>
                  </div>
                )}

                {!sessionLoaded ? (
                  <div className="py-16 flex flex-col items-center justify-center gap-3">
                    <div className="w-6 h-6 rounded-full border-2 border-[var(--accent-brand)] border-t-transparent animate-spin" />
                    <span className="text-xs text-[var(--text-muted)]">正在確認登入狀態…</span>
                  </div>
                ) : user ? (
                  /* ================= SIGNED-IN FOLIO ================= */
                  <div className="space-y-5">
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-mono uppercase tracking-[0.18em] tone-brand font-bold">
                        CLOUD VAULT CONNECTED
                      </div>
                      <h1 className="font-serif-editorial text-2xl font-bold tracking-[0.04em] text-[var(--text-main)]">
                        歡迎回到玄樞書房
                      </h1>
                      <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                        您的帳號已連結個人 Google 雲端隱藏空間，可隨時備份或跨裝置合併還原。
                      </p>
                    </div>

                    {/* Signed-In Identity Card */}
                    <div className="rounded-2xl surface-elevated border border-[var(--border-subtle)] p-4 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        {user.picture && !avatarBroken ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={user.picture}
                            alt={user.name}
                            referrerPolicy="no-referrer"
                            onError={() => setAvatarBroken(true)}
                            className="w-10 h-10 rounded-full border border-[var(--accent-brand)]/45 object-cover shrink-0"
                            loading="lazy"
                            decoding="async"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-[var(--accent-brand-bg)] border border-[var(--accent-brand)]/35 tone-brand font-serif-editorial font-bold flex items-center justify-center text-sm shrink-0">
                            {(user.name || "G").slice(0, 1)}
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-sm font-bold text-[var(--text-main)] truncate">
                              {user.name}
                            </span>
                            <span
                              className="w-2 h-2 rounded-full bg-[var(--accent-jade)] shrink-0"
                              title="已連結"
                            />
                          </div>
                          <div className="text-xs font-mono text-[var(--text-muted)] truncate mt-0.5">
                            {user.email}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={busy !== null}
                        onClick={handleLogout}
                        aria-label="登出 Google 帳號"
                        title="安全登出"
                        className="min-h-[36px] px-2.5 rounded-xl surface-card border border-[var(--border-subtle)] hover:border-[var(--border-strong)] inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] cursor-pointer transition-colors duration-200 shrink-0"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">登出</span>
                      </button>
                    </div>

                    {/* Primary Enter CTA */}
                    <Link
                      href={returnTo}
                      className={`w-full min-h-[50px] px-5 py-3 rounded-2xl text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors duration-200 btn-tactile ${
                        isYin
                          ? "bg-[#c8b08a] text-[#161513] hover:bg-[#d8c29d]"
                          : "btn-imperial"
                      }`}
                    >
                      <span>進入玄樞書房</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    {/* Cloud Sync Controls */}
                    <div className="rounded-2xl surface-elevated border border-[var(--border-subtle)] p-4 space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-main)]">
                          <Cloud className="w-3.5 h-3.5 tone-brand" />
                          <span>雲端同步</span>
                        </span>
                        <span className="text-[11px] font-mono text-[var(--text-muted)]">
                          {cloudMeta?.modifiedTime
                            ? `上次同步 ${formatShortTime(cloudMeta.modifiedTime)}`
                            : `本機 ${localProfileCount} 筆命造`}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          disabled={busy !== null}
                          onClick={handleBackupNow}
                          className="min-h-[42px] px-3 py-2 rounded-xl surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] text-xs font-semibold text-[var(--text-main)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors duration-200"
                        >
                          <CloudUpload className="w-3.5 h-3.5 tone-brand" />
                          <span>{busy === "backup" ? "備份中…" : "立即備份"}</span>
                        </button>
                        <button
                          type="button"
                          disabled={busy !== null || !cloudMeta}
                          onClick={handleRestoreMerge}
                          className="min-h-[42px] px-3 py-2 rounded-xl surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-xs font-semibold text-[var(--text-main)] inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-200"
                        >
                          <CloudDownload className="w-3.5 h-3.5 tone-gold" />
                          <span>{busy === "restore" ? "還原中…" : "雲端還原"}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* ================= SIGNED-OUT FOLIO ================= */
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <div className="text-[11px] font-mono uppercase tracking-[0.18em] tone-brand font-bold">
                        ACCOUNT &amp; CLOUD SYNC
                      </div>
                      <h1 className="font-serif-editorial text-2xl sm:text-[26px] font-bold tracking-[0.04em] text-[var(--text-main)]">
                        登入玄樞書房
                      </h1>
                      <p className="text-xs sm:text-[13px] text-[var(--text-muted)] leading-relaxed">
                        使用 Google 帳號啟用個人雲端空間同步，換裝置也能完整保留命盤與占卜日誌；無須額外記憶密碼。
                      </p>
                    </div>

                    <div className="space-y-3">
                      {configured ? (
                        <button
                          type="button"
                          onClick={handleGoogleSignIn}
                          className={`w-full min-h-[52px] px-5 py-3 rounded-2xl text-sm font-bold inline-flex items-center justify-center gap-3 cursor-pointer transition-colors duration-200 btn-tactile ${
                            isYin
                              ? "bg-[#c8b08a] text-[#161513] hover:bg-[#d8c29d]"
                              : "bg-[#3a6d66] text-[#f8f5ee] hover:bg-[#315d57]"
                          }`}
                        >
                          <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center shrink-0">
                            <GoogleMarkSvg className="w-4 h-4" />
                          </span>
                          <span>使用 Google 帳號登入</span>
                        </button>
                      ) : (
                        <div className="rounded-xl surface-elevated border border-[var(--border-subtle)] px-4 py-3 text-xs text-[var(--text-secondary)] leading-relaxed">
                          目前環境為本機優先離線模式，免登入即可直接進入書房使用全部排盤功能。
                        </div>
                      )}

                      {/* Quiet Editorial Divider */}
                      <div className="flex items-center gap-3 py-0.5" aria-hidden="true">
                        <span className="flex-1 h-px bg-[var(--border-subtle)]" />
                        <span className="text-[11px] font-mono text-[var(--text-muted)]">或</span>
                        <span className="flex-1 h-px bg-[var(--border-subtle)]" />
                      </div>

                      {/* Secondary Guest Entry (Apple 5.1.1(v) Compliant) */}
                      <Link
                        href={returnTo}
                        className="w-full min-h-[48px] px-5 py-3 rounded-2xl surface-elevated border border-[var(--border-strong)]/80 hover:border-[var(--accent-brand)] text-sm font-semibold text-[var(--text-main)] inline-flex items-center justify-center gap-2 transition-colors duration-200 btn-tactile"
                      >
                        <span>先不登入・直接進入</span>
                        <ArrowRight className="w-4 h-4 tone-brand" />
                      </Link>
                    </div>

                    {/* Concise Privacy Assurance */}
                    <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed flex items-start gap-2">
                      <ShieldCheck className="w-3.5 h-3.5 tone-brand mt-0.5 shrink-0" />
                      <span>
                        資料僅存於本機與您個人的 Google Drive 應用程式隱藏空間，本站伺服器不留存生辰資料。
                      </span>
                    </p>
                  </div>
                )}

                {/* Progressive Disclosure: Local Offline Backup (Quiet by default) */}
                {sessionLoaded && (
                  <div className="pt-3 border-t border-[var(--border-subtle)]">
                    <button
                      type="button"
                      onClick={() => setShowLocalVault((v) => !v)}
                      aria-expanded={showLocalVault}
                      className="w-full flex items-center justify-between gap-2 text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] py-1 cursor-pointer transition-colors duration-200"
                    >
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <HardDrive className="w-3.5 h-3.5 tone-gold" />
                        <span>離線本機備份檔（本機 {localProfileCount} 筆命造）</span>
                      </span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          showLocalVault ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {showLocalVault && (
                      <div className="grid grid-cols-2 gap-2.5 pt-2.5">
                        <button
                          type="button"
                          onClick={handleLocalExport}
                          className="min-h-[38px] px-3 py-2 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors duration-200"
                        >
                          <Download className="w-3.5 h-3.5 tone-brand" />
                          <span>匯出本機檔</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => importInputRef.current?.click()}
                          className="min-h-[38px] px-3 py-2 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors duration-200"
                        >
                          <Upload className="w-3.5 h-3.5 tone-gold" />
                          <span>匯入本機檔</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}

                <input
                  ref={importInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleLocalImport}
                  className="hidden"
                />
              </div>
            </section>
          </m.div>
        </main>

        {/* Minimal Single-Line Legal Footer */}
        <footer className="relative z-20 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 px-5 text-center">
          <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] text-[var(--text-muted)]">
            <Link href="/brand" className="hover:text-[var(--text-main)] transition-colors duration-200">
              品牌介紹
            </Link>
            <span aria-hidden="true" className="opacity-35">·</span>
            <Link href="/terms" className="hover:text-[var(--text-main)] transition-colors duration-200">
              服務條款
            </Link>
            <span aria-hidden="true" className="opacity-35">·</span>
            <Link href="/privacy" className="hover:text-[var(--text-main)] transition-colors duration-200">
              隱私權政策
            </Link>
            <span aria-hidden="true" className="opacity-35">·</span>
            <Link
              href="/support#data-deletion"
              className="hover:text-[var(--text-main)] transition-colors duration-200"
            >
              資料刪除
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
