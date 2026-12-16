"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  CloudDownload,
  CloudOff,
  CloudUpload,
  Compass,
  HardDrive,
  Home,
  Lock,
  LogOut,
  ShieldCheck,
  Sparkles,
  Upload,
} from "lucide-react";
import {
  BrandEmblem,
  BrandLockup,
  CelestialArchivalBackdrop,
} from "@/components/common/BrandEmblem";
import { TaijiThemeToggle } from "@/components/common/TaijiThemeToggle";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import {
  STORAGE_KEYS,
  exportMingliVault,
  getVaultStats,
  importMingliVault,
  readStorage,
  writeStorage,
} from "@/lib/storage";
import type { GoogleUserProfile } from "@/lib/auth/sessionCrypto";
import type { CloudBackupFileMeta } from "@/lib/auth/googleDriveVault";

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

function formatDateTime(iso?: string): string {
  if (!iso) return "尚未備份";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("zh-TW", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function LoginScreenClient() {
  const router = useRouter();
  const [isYin, setIsYin] = useState(false);
  const [returnTo, setReturnTo] = useState("/home");
  const [authNotice, setAuthNotice] = useState<{ tone: "ok" | "info" | "warn"; text: string } | null>(null);
  const [sessionLoaded, setSessionLoaded] = useState(false);
  const [configured, setConfigured] = useState(false);
  const [user, setUser] = useState<GoogleUserProfile | null>(null);
  const [cloudMeta, setCloudMeta] = useState<CloudBackupFileMeta | null>(null);
  const [busy, setBusy] = useState<null | "backup" | "restore" | "logout">(null);
  const [localProfilesCount, setLocalProfilesCount] = useState(0);
  const [localSizeKB, setLocalSizeKB] = useState("0.0");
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
      const savedTheme = readStorage<"paper" | "ink" | null>(STORAGE_KEYS.THEME, null);
      if (savedTheme === "ink") {
        document.documentElement.classList.add("theme-ink");
        setIsYin(true);
      } else {
        document.documentElement.classList.remove("theme-ink");
        setIsYin(false);
      }
      const stats = getVaultStats();
      setLocalProfilesCount(stats.savedProfiles);
      setLocalSizeKB(stats.totalKB);

      const sp = new URLSearchParams(window.location.search);
      const nextRaw = sp.get("returnTo");
      if (nextRaw && nextRaw.startsWith("/") && !nextRaw.startsWith("//")) {
        setReturnTo(nextRaw);
      }
      const authStatus = sp.get("auth");
      if (authStatus) {
        if (authStatus === "connected") {
          setAuthNotice({
            tone: "ok",
            text: "已成功登入 Google 帳號，您現在可同步備份或從雲端還原個人命盤資料。",
          });
        } else if (authStatus === "cancelled") {
          setAuthNotice({
            tone: "info",
            text: "您已取消 Google 帳號登入，仍可免註冊直接進入 APP 使用完整排盤。",
          });
        } else if (authStatus === "unconfigured") {
          setAuthNotice({
            tone: "info",
            text: "目前環境尚未啟用 Google OAuth 憑證，可先免登入進入 APP 或使用本機備份檔還原。",
          });
        } else {
          setAuthNotice({
            tone: "warn",
            text: "Google 帳號驗證未完成，請重新點擊登入或直接以免註冊模式進入。",
          });
        }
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
        toast.error(data.error || "雲端備份失敗，請稍後再試");
        return;
      }
      setCloudMeta(data.metadata || null);
      setAuthNotice({ tone: "ok", text: data.message || "已完成 Google 雲端備份。" });
      toast.success("已備份至您的 Google 雲端專屬空間");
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
        toast.info("雲端專屬空間目前尚無可還原的備份檔案");
        return;
      }
      const imported = importMingliVault(JSON.stringify(data.snapshot), "merge");
      if (imported.ok) {
        const stats = getVaultStats();
        setLocalProfilesCount(stats.savedProfiles);
        setLocalSizeKB(stats.totalKB);
        setAuthNotice({ tone: "ok", text: imported.message });
        toast.success(imported.message);
      } else {
        toast.error(imported.message);
      }
    } catch {
      toast.error("連線異常，無法讀取雲端備份");
    } finally {
      setBusy(null);
    }
  };

  const handleLogout = async () => {
    setBusy("logout");
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      setCloudMeta(null);
      setAuthNotice({ tone: "info", text: "已安全登出 Google 帳號，本機檔案完整保留。" });
      toast.success("已安全登出");
    } catch {
      toast.error("登出失敗，請稍後再試");
    } finally {
      setBusy(null);
    }
  };

  const handleLocalImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const text = await file.text();
    const res = importMingliVault(text, "merge");
    if (res.ok) {
      toast.success(res.message);
      router.push(returnTo);
    } else {
      toast.error(res.message);
    }
  };

  return (
    <div className={isYin ? "theme-ink min-h-[100dvh]" : "min-h-[100dvh]"}>
      <div className="min-h-[100dvh] flex flex-col bg-[var(--bg-page)] text-[var(--text-main)] relative overflow-x-clip">
        <CelestialArchivalBackdrop motif="sumi" className="opacity-30" />

        {/* Minimal Song-Edition Top Bar */}
        <header className="sticky top-0 z-30 pt-[env(safe-area-inset-top)] border-b border-[var(--border-subtle)]/80 bg-[var(--bg-page)]/90 backdrop-blur-xl">
          <div className="header-brand-hairline w-full" aria-hidden="true" />
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
            <Link href="/" className="flex items-center min-w-0">
              <BrandLockup size="md" variant="seal" interactive />
            </Link>

            <div className="flex items-center gap-2 shrink-0">
              <Link
                href="/home"
                className="min-h-[38px] px-3 py-1.5 rounded-xl surface-card border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] inline-flex items-center gap-1.5 btn-tactile"
              >
                <Home className="w-3.5 h-3.5 tone-brand" />
                <span>APP 首頁</span>
              </Link>
              <TaijiThemeToggle isYin={isYin} onToggle={handleToggleTheme} />
            </div>
          </div>
        </header>

        {/* Main Split-Screen Sign-In Stage */}
        <main
          id="main-content"
          className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 py-8 sm:py-12"
        >
          <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Editorial Brand Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2.5 text-[11px] font-display-latin tracking-[0.2em] uppercase text-[var(--text-muted)]">
                <span
                  className="w-6 h-[1.5px] shrink-0"
                  style={{ backgroundColor: "var(--accent-brand)" }}
                  aria-hidden="true"
                />
                <span>GENSHU ID · 跨裝置私密書房</span>
              </div>

              <div className="space-y-3.5">
                <div className="flex items-center gap-3.5">
                  <BrandEmblem size={44} kiln="flagship" />
                  <div>
                    <h1 className="font-serif-editorial text-2xl sm:text-4xl font-bold tracking-[0.04em] text-[var(--text-main)] leading-tight">
                      歸位玄樞，延續你的覺察紀錄
                    </h1>
                  </div>
                </div>
                <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] leading-[1.88] max-w-[48ch]">
                  以 Google 帳號連結您的個人雲端隱藏空間，跨手機與電腦同步命造收藏、塔羅／盧恩／六爻日誌與活盤節律；也可隨時選擇免註冊以本機模式安心使用。
                </p>
              </div>

              {/* Three Calm Architectural Pillars */}
              <div className="space-y-3 pt-2 border-t border-[var(--border-subtle)]/80">
                {[
                  {
                    icon: Cloud,
                    title: "資料歸你所有・零伺服器留存",
                    desc: "雲端備份檔僅寫入您個人 Google Drive 專屬隱藏資料夾，絕不存取其他檔案，本站亦不建置生辰資料庫。",
                  },
                  {
                    icon: Compass,
                    title: `100% 天文曆法實算・${KB_MANIFEST.dbFileCount} 部東西方經典`,
                    desc: "八字、紫微、西洋星盤、人類圖、塔羅、卡巴拉、奇門與易經一次收錄，零廣告、無宿命恐嚇。",
                  },
                  {
                    icon: Lock,
                    title: "免強制登入・隨時一鍵撤銷與清除",
                    desc: "不登入也能免費完整排盤；已登入者隨時可於頁內永久刪除雲端備份並撤銷授權。",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-3">
                      <span className="w-8 h-8 rounded-xl surface-card border border-[var(--border-subtle)] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4 tone-brand" />
                      </span>
                      <div className="space-y-0.5 min-w-0">
                        <div className="text-xs sm:text-[13px] font-bold text-[var(--text-main)]">
                          {item.title}
                        </div>
                        <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Interactive Sign-In / Signed-In Card */}
            <div className="lg:col-span-6">
              <div className="antique-frame rounded-2xl p-5 sm:p-7 space-y-5">
                {authNotice && (
                  <div
                    role="status"
                    className={`rounded-xl px-3.5 py-2.5 text-xs font-medium flex items-start gap-2 ${
                      authNotice.tone === "ok"
                        ? "pill-jade"
                        : authNotice.tone === "warn"
                          ? "pill-cinnabar"
                          : "reading-well border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{authNotice.text}</span>
                  </div>
                )}

                {!sessionLoaded ? (
                  <div className="py-10 text-center space-y-2">
                    <div className="w-8 h-8 rounded-full border-2 border-[var(--accent-brand)] border-t-transparent animate-spin mx-auto" />
                    <p className="text-xs text-[var(--text-muted)]">正在確認帳號連線狀態…</p>
                  </div>
                ) : user ? (
                  /* Signed-In View */
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-3 flex-wrap">
                      <div className="flex items-center gap-3 min-w-0">
                        {user.picture ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={user.picture}
                            alt={user.name}
                            referrerPolicy="no-referrer"
                            className="w-12 h-12 rounded-full border border-[var(--border-strong)] object-cover shrink-0"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-full bg-[var(--accent-brand-bg)] border border-[var(--accent-brand)]/40 tone-brand font-serif-editorial font-bold flex items-center justify-center text-base shrink-0">
                            {(user.name || "G").slice(0, 1)}
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-serif-editorial font-bold text-base text-[var(--text-main)] truncate">
                              {user.name}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded-md pill-jade font-semibold">
                              已登入 Google
                            </span>
                          </div>
                          <div className="text-xs font-mono text-[var(--text-muted)] truncate">
                            {user.email}
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        disabled={busy !== null}
                        onClick={handleLogout}
                        className="min-h-[38px] px-3 py-1.5 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>{busy === "logout" ? "登出中…" : "登出"}</span>
                      </button>
                    </div>

                    {/* Cloud vs Local Sync Summary */}
                    <div className="grid grid-cols-2 gap-2.5 text-xs">
                      <div className="rounded-xl reading-well border border-[var(--border-subtle)] p-3 space-y-1">
                        <div className="text-[10.5px] text-[var(--text-muted)] inline-flex items-center gap-1">
                          <HardDrive className="w-3 h-3 tone-gold" />
                          本機書房檔案
                        </div>
                        <div className="font-mono font-bold text-sm text-[var(--text-main)]">
                          {localProfilesCount} 組命造 · {localSizeKB} KB
                        </div>
                      </div>
                      <div className="rounded-xl reading-well border border-[var(--border-subtle)] p-3 space-y-1">
                        <div className="text-[10.5px] text-[var(--text-muted)] inline-flex items-center gap-1">
                          <Cloud className="w-3 h-3 tone-brand" />
                          Google 雲端備份
                        </div>
                        <div className="font-mono font-bold text-xs text-[var(--text-main)] truncate">
                          {cloudMeta ? formatDateTime(cloudMeta.modifiedTime) : "尚未建立雲端備份"}
                        </div>
                      </div>
                    </div>

                    {/* Quick Sync Buttons */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        disabled={busy !== null}
                        onClick={handleBackupNow}
                        className="min-h-[42px] px-4 py-2 rounded-xl surface-elevated border border-[var(--accent-brand)]/45 hover:border-[var(--accent-brand)] text-xs font-bold tone-brand inline-flex items-center justify-center gap-1.5 cursor-pointer btn-tactile"
                      >
                        <CloudUpload className="w-4 h-4" />
                        <span>{busy === "backup" ? "備份上傳中…" : "備份本機至雲端"}</span>
                      </button>
                      <button
                        type="button"
                        disabled={busy !== null || !cloudMeta}
                        onClick={handleRestoreMerge}
                        className="min-h-[42px] px-4 py-2 rounded-xl surface-elevated border border-[var(--border-strong)] hover:border-[var(--accent-gold)] text-xs font-bold text-[var(--text-main)] inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed btn-tactile"
                      >
                        <CloudDownload className="w-4 h-4 tone-gold" />
                        <span>{busy === "restore" ? "還原中…" : "從雲端合併還原"}</span>
                      </button>
                    </div>

                    {/* Enter App CTAs */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                      <Link
                        href="/home"
                        className="min-h-[46px] px-5 py-3 rounded-xl btn-imperial text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 btn-tactile"
                      >
                        <span>進入 APP 首頁</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href="/overview"
                        className="min-h-[46px] px-5 py-3 rounded-xl surface-card border border-[var(--border-strong)] hover:border-[var(--accent-brand)] text-xs sm:text-sm font-bold text-[var(--text-main)] inline-flex items-center justify-center gap-2 btn-tactile"
                      >
                        <Sparkles className="w-4 h-4 tone-gold" />
                        <span>開啟十脈總論</span>
                      </Link>
                    </div>
                  </div>
                ) : (
                  /* Signed-Out / Welcome View */
                  <div className="space-y-5">
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-mono uppercase tracking-[0.16em] tone-gold font-bold">
                        SIGN IN OR CONTINUE AS GUEST
                      </div>
                      <h2 className="font-serif-editorial text-xl font-bold text-[var(--text-main)]">
                        登入帳號或免註冊開始
                      </h2>
                      <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                        登入後可將您的命盤收藏與占卜日誌安全同步至個人 Google Drive 隱藏空間；您亦可隨時略過登入直接使用全站功能。
                      </p>
                    </div>

                    {/* Google Sign-In Button or Honest Local-First Notice */}
                    {configured ? (
                      <button
                        type="button"
                        onClick={handleGoogleSignIn}
                        className="w-full min-h-[48px] px-5 py-3 rounded-xl surface-card border-2 border-[var(--border-strong)] hover:border-[var(--accent-brand)] text-sm font-bold text-[var(--text-main)] inline-flex items-center justify-center gap-2.5 cursor-pointer transition-colors btn-tactile"
                      >
                        <GoogleMarkSvg className="w-5 h-5 shrink-0" />
                        <span>使用 Google 帳號登入並同步</span>
                      </button>
                    ) : (
                      <div className="rounded-xl reading-well border border-[var(--border-subtle)] p-3.5 flex items-start gap-2.5 text-xs">
                        <CloudOff className="w-4 h-4 tone-gold shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <div className="font-bold text-[var(--text-main)]">
                            目前處於純本機優先模式
                          </div>
                          <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">
                            此部署環境尚未設定 Google OAuth 憑證；您可以直接點擊下方按鈕免註冊進入 APP，並使用離線 `.json` 備份檔跨裝置移轉資料。
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Divider */}
                    <div className="flex items-center gap-3 text-[11px] text-[var(--text-muted)]">
                      <span className="h-px flex-1 bg-[var(--border-subtle)]" />
                      <span>或選擇本機免註冊模式</span>
                      <span className="h-px flex-1 bg-[var(--border-subtle)]" />
                    </div>

                    {/* Guest Entry & Local Backup Restore */}
                    <div className="space-y-2.5">
                      <Link
                        href={returnTo}
                        className="w-full min-h-[46px] px-5 py-3 rounded-xl btn-imperial text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 btn-tactile"
                      >
                        <span>先不登入・直接進入 APP 首頁</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => importInputRef.current?.click()}
                        className="w-full min-h-[42px] px-4 py-2.5 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                      >
                        <Upload className="w-3.5 h-3.5 tone-brand" />
                        <span>從本機 `.json` 備份檔還原後進入</span>
                      </button>

                      <input
                        ref={importInputRef}
                        type="file"
                        accept="application/json,.json"
                        onChange={handleLocalImport}
                        className="hidden"
                      />
                    </div>
                  </div>
                )}

                {/* Legal & Privacy Compliance Footer inside Card */}
                <div className="pt-4 border-t border-[var(--border-subtle)]/80 space-y-2 text-[11px] text-[var(--text-muted)] leading-relaxed">
                  <div className="flex items-center gap-1.5 text-[var(--text-secondary)] font-medium">
                    <ShieldCheck className="w-3.5 h-3.5 tone-jade shrink-0" />
                    <span>零廣告追蹤・僅供自我覺察與文化研究參考</span>
                  </div>
                  <p>
                    繼續使用或登入即表示您已閱讀並同意我們的{" "}
                    <Link href="/terms" className="tone-brand font-semibold hover:underline">
                      服務條款
                    </Link>{" "}
                    與{" "}
                    <Link href="/privacy" className="tone-brand font-semibold hover:underline">
                      隱私權保護政策
                    </Link>
                    ；如需清除本機或雲端資料，可隨時前往{" "}
                    <Link href="/support#data-deletion" className="tone-brand font-semibold hover:underline">
                      支援與資料刪除中心
                    </Link>
                    。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
