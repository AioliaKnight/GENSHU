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
  CloudDownload,
  CloudUpload,
  Download,
  Home,
  LogOut,
  Mail,
  ShieldAlert,
  Trash2,
  Upload,
} from "lucide-react";
import {
  BrandEmblem,
  BrandLockup,
  CelestialArchivalBackdrop,
  SongColophonRule,
} from "@/components/common/BrandEmblem";
import { SongCornerMarks } from "@/components/common/EditorialPrimitives";
import { TaijiThemeToggle } from "@/components/common/TaijiThemeToggle";
import { SiteMasthead } from "@/components/layout/SiteMasthead";
import {
  STORAGE_KEYS,
  exportMingliVault,
  importMingliVault,
  readStorage,
  writeStorage,
  applySavedTheme,
  writeThemeMode,
} from "@/lib/storage";
import { usePreferredHomeHref } from "@/lib/useIsStandalonePwa";
import { notifyAuthSessionChanged, useAuthSession } from "@/lib/useAuthSession";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  deleteOwnSupabaseAccount,
  fetchSupabaseAuthProviders,
  signInWithSupabaseMagicLink,
  signInWithSupabaseOAuth,
  signOutSupabase,
  useSupabaseAuthProviders,
} from "@/lib/supabase/authActions";
import {
  backupVaultToSupabase,
  fetchSupabaseVaultMeta,
  restoreVaultFromSupabase,
} from "@/lib/supabase/vaultSync";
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

function AppleMarkSvg({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.365 1.43c0 1.14-.46 2.25-1.26 3.06-.82.84-2.15 1.49-3.32 1.4-.15-1.12.42-2.31 1.21-3.1.83-.84 2.21-1.45 3.37-1.36zm4.09 15.25c-.58 1.31-.86 1.89-1.61 3.04-1.05 1.6-2.53 3.59-4.36 3.61-1.63.02-2.05-1.06-4.26-1.05-2.21.01-2.67 1.07-4.3 1.05-1.83-.02-3.23-1.82-4.28-3.42-2.93-4.47-3.24-9.72-1.43-12.51 1.28-1.97 3.3-3.13 5.2-3.13 1.93 0 3.15 1.07 4.75 1.07 1.55 0 2.5-1.07 4.74-1.07 1.69 0 3.49.92 4.76 2.51-4.18 2.29-3.5 8.27.79 9.9z" />
    </svg>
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
  const { session, refresh: refreshSession } = useAuthSession();
  const supabaseReady = isSupabaseConfigured();
  const sbProviders = useSupabaseAuthProviders();

  const [returnTo, setReturnTo] = useState("/overview");
  const [hasExplicitReturnTo, setHasExplicitReturnTo] = useState(false);
  const [noticeText, setNoticeText] = useState<string | null>(null);
  const [noticeTone, setNoticeTone] = useState<"jade" | "cinnabar">("jade");
  const [pendingAuthError, setPendingAuthError] = useState<string | null>(null);
  const [cloudMeta, setCloudMeta] = useState<CloudBackupFileMeta | null>(null);
  const [busy, setBusy] = useState<
    null | "oauth" | "magic" | "backup" | "restore" | "logout" | "delete_account"
  >(null);
  const [avatarBroken, setAvatarBroken] = useState(false);
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [magicLinkSentTo, setMagicLinkSentTo] = useState<string | null>(null);
  const [showMoreOptions, setShowMoreOptions] = useState(false);
  const [confirmDeleteAccount, setConfirmDeleteAccount] = useState(false);
  const importInputRef = useRef<HTMLInputElement | null>(null);

  const user = session.authenticated ? session.user : null;
  const sessionLoaded = session.loaded;
  const isSupabaseUser = session.provider === "supabase";

  const loadCloudMeta = useCallback(async (signal?: AbortSignal) => {
    if (!session.authenticated) {
      setCloudMeta(null);
      return;
    }
    try {
      if (session.provider === "supabase") {
        const res = await fetchSupabaseVaultMeta("genshu");
        if (!signal?.aborted && res.ok) setCloudMeta(res.metadata);
        return;
      }
      const metaRes = await fetch("/api/cloud/backup?metaOnly=1", { cache: "no-store", signal });
      if (!signal?.aborted && metaRes.ok) {
        const metaData = await metaRes.json();
        setCloudMeta(metaData.metadata || null);
      }
    } catch {
      // non-fatal or aborted
    }
  }, [session.authenticated, session.provider]);

  useEffect(() => {
    setAvatarBroken(false);
    setConfirmDeleteAccount(false);
    setShowMoreOptions(false);
    const controller = new AbortController();
    void loadCloudMeta(controller.signal);
    return () => controller.abort();
  }, [loadCloudMeta, user?.sub]);

  useEffect(() => {
    try {
      setIsYin(applySavedTheme());

      const sp = new URLSearchParams(window.location.search);
      const nextRaw = sp.get("returnTo") || sp.get("next");
      if (nextRaw && nextRaw.startsWith("/") && !nextRaw.startsWith("//")) {
        try {
          const parsedNext = new URL(nextRaw, window.location.origin);
          ["auth", "authError", "code", "error"].forEach((k) => parsedNext.searchParams.delete(k));
          const qs = parsedNext.searchParams.toString();
          setReturnTo(`${parsedNext.pathname}${qs ? `?${qs}` : ""}`);
          setHasExplicitReturnTo(true);
        } catch {
          setReturnTo(nextRaw);
          setHasExplicitReturnTo(true);
        }
      }
      // If Supabase ever redirects a PKCE code straight to /login, forward to /auth/callback cleanly.
      const strayCode = sp.get("code");
      if (strayCode) {
        const cbUrl = new URL("/auth/callback", window.location.origin);
        cbUrl.searchParams.set("code", strayCode);
        if (nextRaw && nextRaw.startsWith("/") && !nextRaw.startsWith("//")) {
          cbUrl.searchParams.set("next", nextRaw);
        }
        window.location.replace(cbUrl.toString());
        return;
      }

      const authStatus = sp.get("auth");
      const authError = sp.get("authError");
      if (authStatus || authError) {
        if (authStatus === "connected") {
          setNoticeTone("jade");
          setNoticeText("已登入您的 GENSHU 帳號");
        } else if (authStatus === "cancelled") {
          setNoticeTone("cinnabar");
          setNoticeText("已取消登入");
        } else if (authStatus === "unconfigured") {
          setNoticeTone("jade");
          setNoticeText("目前為免登入本機模式");
        } else {
          // Defer error display until session hydration completes so a valid session
          // (e.g. after iOS Safari / PWA parallel callback prefetch) never flashes a false error.
          const errMsg =
            authError === "code_expired"
              ? "登入連結過期了，像茶涼了重泡一杯，再點一次登入就好"
              : authError === "pkce_missing"
                ? "請在原本開啟登入的瀏覽器完成驗證，或重新點擊登入"
                : "登入驗證未完成，請再試一次";
          setPendingAuthError(errMsg);
        }

        sp.delete("auth");
        sp.delete("authError");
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
  }, []);

  useEffect(() => {
    if (!hasExplicitReturnTo) {
      setReturnTo(isAppContext ? "/home" : "/overview");
    }
  }, [isAppContext, hasExplicitReturnTo]);

  useEffect(() => {
    if (!sessionLoaded) return;
    if (user) {
      // User is already authenticated — clear any stale/false auth error banner.
      setPendingAuthError(null);
      if (noticeTone === "cinnabar") {
        setNoticeText(null);
      }
      return;
    }
    if (pendingAuthError) {
      setNoticeTone("cinnabar");
      setNoticeText(pendingAuthError);
      setPendingAuthError(null);
    }
  }, [sessionLoaded, user, pendingAuthError, noticeTone]);

  const handleToggleTheme = () => {
    const next = !isYin;
    setIsYin(next);
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("theme-ink", next);
    }
    writeThemeMode(next ? "ink" : "paper");
  };

  const handleGoogleSignIn = async () => {
    if (supabaseReady) {
      setBusy("oauth");
      const liveProviders =
        sbProviders.loaded && sbProviders.google
          ? sbProviders
          : await fetchSupabaseAuthProviders(undefined, { forceRefresh: true });
      if (liveProviders.google) {
        const res = await signInWithSupabaseOAuth("google", returnTo);
        if (!res.ok) {
          setBusy(null);
          toast.error(res.error || "無法啟動 Google 登入，請稍後再試");
        }
        return;
      }
      setBusy(null);
    }
    window.location.href = `/api/auth/google?returnTo=${encodeURIComponent(returnTo)}`;
  };

  const handleAppleSignIn = async () => {
    setBusy("oauth");
    const res = await signInWithSupabaseOAuth("apple", returnTo);
    if (!res.ok) {
      setBusy(null);
      toast.error(res.error || "Apple 登入尚未開放，請先使用 Google 或 Email");
    }
  };

  const handleMagicLinkSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) {
      toast.error("請輸入電子郵件");
      return;
    }
    setBusy("magic");
    const res = await signInWithSupabaseMagicLink(emailInput, returnTo);
    setBusy(null);
    if (!res.ok) {
      toast.error(res.error || "無法寄送登入連結，請檢查信箱格式");
      return;
    }
    setMagicLinkSentTo(emailInput.trim().toLowerCase());
    toast.success("已寄出登入連結，請至信箱點擊");
  };

  const handleBackupNow = async () => {
    setBusy("backup");
    try {
      const snapshot = exportMingliVault();
      if (isSupabaseUser) {
        const res = await backupVaultToSupabase(snapshot, "genshu");
        if (!res.ok) {
          toast.error(res.error || "雲端備份失敗");
          return;
        }
        setCloudMeta(res.metadata);
        toast.success("已備份至雲端");
        return;
      }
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
      toast.error("連線異常，請稍後再試");
    } finally {
      setBusy(null);
    }
  };

  const handleRestoreMerge = async () => {
    setBusy("restore");
    try {
      if (isSupabaseUser) {
        const res = await restoreVaultFromSupabase("genshu");
        if (!res.ok) {
          toast.error(res.error || "讀取雲端失敗");
          return;
        }
        if (!res.hasBackup || !res.snapshot) {
          toast.info("雲端還沒有備份，命造都好好存在這台裝置裡，放心");
          return;
        }
        const imported = importMingliVault(JSON.stringify(res.snapshot), "merge");
        if (imported.ok) toast.success("已從雲端還原");
        else toast.error(imported.message);
        return;
      }
      const res = await fetch("/api/cloud/backup", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok || !data.hasBackup || !data.snapshot) {
        toast.info("雲端還沒有備份，命造都好好存在這台裝置裡，放心");
        return;
      }
      const imported = importMingliVault(JSON.stringify(data.snapshot), "merge");
      if (imported.ok) toast.success("已從雲端還原");
      else toast.error(imported.message);
    } catch {
      toast.error("連線異常，請稍後再試");
    } finally {
      setBusy(null);
    }
  };

  const handleLogout = async () => {
    setBusy("logout");
    try {
      await Promise.allSettled([
        signOutSupabase(),
        fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" }),
      ]);
      setCloudMeta(null);
      notifyAuthSessionChanged(null);
      await refreshSession();
      toast.success("已登出（本機資料已保留）");
    } catch {
      toast.error("登出失敗，請稍後再試");
    } finally {
      setBusy(null);
    }
  };

  const handlePermanentAccountDelete = async () => {
    setBusy("delete_account");
    try {
      const res = await deleteOwnSupabaseAccount();
      if (!res.ok) {
        toast.error(res.error || "刪除帳號失敗");
        return;
      }
      setCloudMeta(null);
      setConfirmDeleteAccount(false);
      notifyAuthSessionChanged(null);
      await refreshSession();
      toast.success("已永久刪除雲端帳號與同步資料");
    } finally {
      setBusy(null);
    }
  };

  const handleLocalExport = () => {
    try {
      const snapshot = exportMingliVault();
      const blob = new Blob([JSON.stringify(snapshot, null, 2)], {
        type: "application/json;charset=utf-8",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `genshu-vault-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast.success("已匯出本機備份檔");
    } catch {
      toast.error("匯出失敗");
    }
  };

  const handleLocalImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const text = await file.text();
    const res = importMingliVault(text, "merge");
    if (res.ok) {
      toast.success("已還原本機備份");
      router.push(returnTo);
    } else {
      toast.error(res.message);
    }
  };

  return (
    <div className={isYin ? "theme-ink min-h-[100dvh]" : "min-h-[100dvh]"}>
      <div className="min-h-[100dvh] flex flex-col justify-between bg-[var(--bg-page)] text-[var(--text-main)] relative overflow-x-clip">
        <CelestialArchivalBackdrop motif="sumi" className="opacity-18" />

        <SiteMasthead
          maxWidthClass="max-w-6xl"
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
                className="min-h-[40px] px-3 py-1.5 rounded-xl surface-card border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] inline-flex items-center gap-1.5 transition-colors duration-200 btn-tactile"
              >
                <Home className="w-3.5 h-3.5 tone-brand" />
                <span>{isAppContext ? "首頁" : "返回"}</span>
              </Link>
              <TaijiThemeToggle isYin={isYin} onToggle={handleToggleTheme} />
            </div>
          }
        />

        {/* Single Centered Calm Login Card */}
        <main
          id="main-content"
          className="relative z-10 flex-1 flex items-center justify-center px-4 py-5 sm:py-8"
        >
          <m.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: SONG_EASE }}
            className="relative w-full max-w-[436px] rounded-[24px] surface-card border border-[var(--border-strong)]/80 overflow-hidden"
          >
            {/* Exhibition Plate III — Quiet Song Study Sanctuary Header */}
            <div className="relative aspect-[16/7] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-card-elevated)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/study-sanctuary-desk.jpg"
                alt="晨光灑落的宋代書房木案、青瓷花瓶與黃銅星盤"
                loading="lazy"
                decoding="async"
                className={`w-full h-full object-cover object-center ${isYin ? "opacity-75 brightness-90" : ""}`}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[var(--bg-card)] via-[var(--bg-card)]/20 to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <SongCornerMarks size="sm" />
              <div className="absolute bottom-2.5 left-4 right-4 flex items-center justify-between text-[11.5px]">
                <span className="font-mono font-semibold tracking-[0.14em] tone-gold uppercase bg-[var(--bg-card)]/85 px-2 py-0.5 rounded-md border border-[var(--border-subtle)]">
                  PLATE III · 書房靜室
                </span>
              </div>
            </div>

            <div className="relative px-6 py-7 sm:px-8 sm:py-8 space-y-6">
              {/* Ceremonial Double-Ring Brand Seal Header */}
              <div className="flex flex-col items-center text-center space-y-3">
                <span className="inline-flex items-center justify-center rounded-full p-2 border border-[var(--accent-gold)]/35 bg-[var(--bg-card-elevated)]/60">
                  <BrandEmblem size={42} variant={isYin ? "obsidian" : "celadon-ground"} />
                </span>
                <div className="space-y-1">
                  <h1 className="font-serif-editorial text-[22px] sm:text-2xl font-bold tracking-[0.04em] text-[var(--text-main)]">
                    {user ? "已登入玄樞書房" : "登入玄樞書房"}
                  </h1>
                  <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                    {user
                      ? "跨裝置同步命盤、占卜日誌與活盤紀錄"
                      : "同步您的命盤與日誌，或直接免登入使用"}
                  </p>
                </div>
              </div>

            {/* Callback Status Pill (never show an error pill if the user is already signed in) */}
            {noticeText && !(user && noticeTone === "cinnabar") && (
              <div
                role="status"
                className={`w-full justify-center inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium ${
                  noticeTone === "cinnabar" ? "pill-cinnabar" : "pill-jade"
                }`}
              >
                {noticeTone === "cinnabar" ? (
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>{noticeText}</span>
              </div>
            )}

            {!sessionLoaded ? (
              <div className="py-10 flex flex-col items-center justify-center gap-2.5">
                <div className="w-5 h-5 rounded-full border-2 border-[var(--accent-brand)] border-t-transparent animate-spin" />
                <span className="text-xs text-[var(--text-muted)]">確認登入狀態…</span>
              </div>
            ) : user ? (
              /* ================= SIGNED-IN (MINIMAL) ================= */
              <div className="space-y-4">
                {/* Clean Identity Row */}
                <div className="rounded-2xl surface-elevated border border-[var(--border-subtle)] px-3.5 py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    {user.picture && !avatarBroken ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={user.picture}
                        alt={user.name}
                        referrerPolicy="no-referrer"
                        onError={() => setAvatarBroken(true)}
                        className="w-9 h-9 rounded-full border border-[var(--accent-brand)]/40 object-cover shrink-0"
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-[var(--accent-brand-bg)] tone-brand font-serif-editorial font-bold flex items-center justify-center text-sm shrink-0">
                        {(user.name || "G").slice(0, 1).toUpperCase()}
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[var(--text-main)] truncate">
                        {user.name}
                      </div>
                      <div className="text-[11.5px] text-[var(--text-muted)] truncate">
                        {user.email}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={busy !== null}
                    onClick={handleLogout}
                    className="min-h-[40px] px-2.5 rounded-lg text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)] inline-flex items-center gap-1 cursor-pointer transition-colors shrink-0"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>{busy === "logout" ? "登出中" : "登出"}</span>
                  </button>
                </div>

                {/* Primary CTA */}
                <Link
                  href={returnTo}
                  className={`w-full min-h-[48px] px-5 py-3 rounded-2xl text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors duration-200 btn-tactile ${
                    isYin
                      ? "bg-[#dfc79a] text-[#161513] hover:bg-[#dfc79a]"
                      : "btn-imperial"
                  }`}
                >
                  <span>進入玄樞書房</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                {/* Quiet 2-Button Cloud Sync */}
                <div className="space-y-2 pt-1">
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      disabled={busy !== null}
                      onClick={handleBackupNow}
                      className="min-h-[44px] px-3 py-2 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] text-xs font-semibold text-[var(--text-main)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <CloudUpload className="w-3.5 h-3.5 tone-brand" />
                      <span>{busy === "backup" ? "備份中…" : "備份至雲端"}</span>
                    </button>
                    <button
                      type="button"
                      disabled={busy !== null || !cloudMeta}
                      onClick={handleRestoreMerge}
                      className="min-h-[44px] px-3 py-2 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-xs font-semibold text-[var(--text-main)] inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      <CloudDownload className="w-3.5 h-3.5 tone-gold" />
                      <span>{busy === "restore" ? "還原中…" : "從雲端還原"}</span>
                    </button>
                  </div>
                  {cloudMeta?.modifiedTime && (
                    <p className="text-center text-[length:var(--type-meta)] text-[var(--text-muted)]">
                      上次同步：{formatShortTime(cloudMeta.modifiedTime)}
                    </p>
                  )}
                </div>

                {/* Quiet Collapsible More Options (Local JSON + 2-Step Account Deletion) */}
                <div className="pt-2 border-t border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() => setShowMoreOptions((v) => !v)}
                    aria-expanded={showMoreOptions}
                    className="w-full flex items-center justify-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] py-1 cursor-pointer transition-colors"
                  >
                    <span>更多資料與帳號選項</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        showMoreOptions ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {showMoreOptions && (
                    <div className="pt-3 space-y-3">
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={handleLocalExport}
                          className="min-h-[40px] px-3 py-2 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] text-xs font-medium text-[var(--text-secondary)] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5 tone-brand" />
                          <span>匯出本機檔</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => importInputRef.current?.click()}
                          className="min-h-[40px] px-3 py-2 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-xs font-medium text-[var(--text-secondary)] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Upload className="w-3.5 h-3.5 tone-gold" />
                          <span>匯入本機檔</span>
                        </button>
                      </div>

                      {isSupabaseUser && (
                        <div className="pt-2 border-t border-[var(--border-subtle)]">
                          {!confirmDeleteAccount ? (
                            <button
                              type="button"
                              disabled={busy !== null}
                              onClick={() => setConfirmDeleteAccount(true)}
                              className="w-full min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-medium tone-cinnabar hover:bg-[var(--accent-cinnabar-bg)]/50 inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>永久刪除雲端帳號</span>
                            </button>
                          ) : (
                            <div className="rounded-xl bg-[var(--accent-cinnabar-bg)]/50 border border-[var(--accent-cinnabar)]/30 p-3 space-y-2.5 text-center">
                              <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                                將永久刪除雲端帳號與所有雲端備份，無法復原。
                              </p>
                              <div className="grid grid-cols-2 gap-2">
                                <button
                                  type="button"
                                  disabled={busy !== null}
                                  onClick={() => setConfirmDeleteAccount(false)}
                                  className="min-h-[40px] px-3 py-1.5 rounded-lg surface-card border border-[var(--border-subtle)] text-xs font-medium text-[var(--text-secondary)] cursor-pointer"
                                >
                                  取消
                                </button>
                                <button
                                  type="button"
                                  disabled={busy !== null}
                                  onClick={handlePermanentAccountDelete}
                                  className="min-h-[40px] px-3 py-1.5 rounded-lg bg-[var(--accent-cinnabar)] text-[#f7f3eb] text-xs font-semibold cursor-pointer"
                                >
                                  {busy === "delete_account" ? "刪除中…" : "確認刪除"}
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* ================= SIGNED-OUT (MINIMAL) ================= */
              <div className="space-y-4">
                {session.configured || supabaseReady ? (
                  <div className="space-y-3">
                    {/* Primary: Google Sign-In */}
                    <button
                      type="button"
                      disabled={busy !== null}
                      onClick={handleGoogleSignIn}
                      className={`w-full min-h-[50px] px-5 py-3 rounded-2xl text-sm font-bold inline-flex items-center justify-center gap-3 cursor-pointer transition-colors duration-200 btn-tactile disabled:opacity-60 ${
                        isYin
                          ? "bg-[#dfc79a] text-[#161513] hover:bg-[#dfc79a]"
                          : "bg-[#3a6d66] text-[#f8f5ee] hover:bg-[#315d57]"
                      }`}
                    >
                      <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0">
                        <GoogleMarkSvg className="w-3.5 h-3.5" />
                      </span>
                      <span>{busy === "oauth" ? "前往授權中…" : "使用 Google 帳號登入"}</span>
                    </button>

                    {/* Optional Apple Sign-In (auto-appears once enabled in Supabase) */}
                    {supabaseReady && sbProviders.apple && (
                      <button
                        type="button"
                        disabled={busy !== null}
                        onClick={handleAppleSignIn}
                        className="w-full min-h-[48px] px-5 py-2.5 rounded-2xl surface-elevated border border-[var(--border-strong)]/80 hover:border-[var(--accent-brand)] text-sm font-semibold text-[var(--text-main)] inline-flex items-center justify-center gap-2.5 cursor-pointer transition-colors duration-200 btn-tactile disabled:opacity-60"
                      >
                        <AppleMarkSvg className="w-4 h-4 shrink-0" />
                        <span>使用 Apple 帳號登入</span>
                      </button>
                    )}

                    {/* Quiet Email Magic Link Option */}
                    {supabaseReady && sbProviders.email && (
                      <div className="pt-0.5">
                        {!showEmailForm ? (
                          <button
                            type="button"
                            onClick={() => setShowEmailForm(true)}
                            className="w-full min-h-[40px] rounded-xl text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-elevated)] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                          >
                            <Mail className="w-3.5 h-3.5 tone-brand" />
                            <span>改用 Email 免密碼登入</span>
                          </button>
                        ) : (
                          <form onSubmit={handleMagicLinkSubmit} className="space-y-2 pt-1">
                            <label htmlFor="genshu-login-email" className="sr-only">
                              電子郵件地址
                            </label>
                            <div className="flex gap-2">
                              <input
                                id="genshu-login-email"
                                type="email"
                                autoComplete="email"
                                inputMode="email"
                                required
                                autoFocus
                                value={emailInput}
                                onChange={(e) => setEmailInput(e.target.value)}
                                placeholder="輸入 Email 信箱"
                                className="flex-1 min-w-0 min-h-[44px] px-3.5 py-2 rounded-xl surface-elevated border border-[var(--border-strong)] focus:border-[var(--accent-brand)] focus:outline-none text-base sm:text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)]"
                              />
                              <button
                                type="submit"
                                disabled={busy !== null}
                                className="min-h-[44px] px-4 rounded-xl surface-elevated border border-[var(--accent-brand)]/60 hover:bg-[var(--accent-brand-bg)] tone-brand text-xs font-semibold cursor-pointer transition-colors shrink-0 disabled:opacity-50"
                              >
                                {busy === "magic" ? "寄送中" : "寄送"}
                              </button>
                            </div>
                            {magicLinkSentTo && (
                              <p role="status" className="text-[length:var(--type-meta)] tone-jade text-center">
                                已寄送登入連結至 {magicLinkSentTo}，請至信箱點擊確認。
                              </p>
                            )}
                          </form>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-center text-[13px] text-[var(--text-muted)] leading-[1.8]">
                    目前為本機優先離線模式，免登入即可直接進入使用。
                  </p>
                )}

                {/* Minimal Divider */}
                <div className="flex items-center gap-3" aria-hidden="true">
                  <span className="flex-1 h-px bg-[var(--border-subtle)]" />
                  <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">或</span>
                  <span className="flex-1 h-px bg-[var(--border-subtle)]" />
                </div>

                {/* Guest Skip CTA (Apple 5.1.1(v)) */}
                <Link
                  href={returnTo}
                  className="w-full min-h-[46px] px-5 py-2.5 rounded-2xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-sm font-semibold text-[var(--text-main)] inline-flex items-center justify-center gap-1.5 transition-colors duration-200 btn-tactile"
                >
                  <span>先不登入・直接進入</span>
                  <ArrowRight className="w-4 h-4 tone-brand" />
                </Link>

                <p className="text-center text-[length:var(--type-meta)] text-[var(--text-muted)]">
                  本機優先・資料僅本人可見・隨時可刪除
                </p>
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
          </m.div>
        </main>

        {/* Minimal Single-Line Legal Footer */}
        <footer className="relative z-20 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-2 px-5 text-center space-y-3">
          <div className="max-w-xs mx-auto">
            <SongColophonRule compact />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 text-xs text-[var(--text-muted)]">
            <Link href="/terms" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] transition-colors">
              服務條款
            </Link>
            <span aria-hidden="true" className="opacity-35">·</span>
            <Link href="/privacy" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] transition-colors">
              隱私權政策
            </Link>
            <span aria-hidden="true" className="opacity-35">·</span>
            <Link
              href="/support#data-deletion"
              className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] transition-colors"
            >
              資料刪除
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
