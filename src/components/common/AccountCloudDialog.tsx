"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  CheckCircle2,
  ChevronDown,
  Cloud,
  CloudDownload,
  CloudOff,
  CloudUpload,
  Download,
  FileText,
  HardDrive,
  LogOut,
  Mail,
  RefreshCw,
  ShieldAlert,
  Trash2,
  Upload,
} from "lucide-react";
import { AppDialog } from "@/components/common/AppDialog";
import { BrandEmblem } from "@/components/common/BrandEmblem";
import { notifyAuthSessionChanged, type AuthSessionState } from "@/lib/useAuthSession";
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
  deleteSupabaseVaultSnapshot,
  fetchSupabaseVaultMeta,
  restoreVaultFromSupabase,
  type SupabaseVaultFileMeta,
} from "@/lib/supabase/vaultSync";
import {
  exportDivinationJournalMarkdown,
  exportMingliVault,
  importMingliVault,
} from "@/lib/storage";
import { triggerFileDownload } from "@/lib/reportExporter";
import type { CloudBackupFileMeta } from "@/lib/auth/googleDriveVault";

export type { AuthSessionState };

interface AccountCloudDialogProps {
  open: boolean;
  onClose: () => void;
  session: AuthSessionState;
  onRefreshSession: () => Promise<void>;
  onVaultRestored?: () => void;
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

function AppleMarkIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.365 1.43c0 1.14-.46 2.25-1.26 3.06-.82.84-2.15 1.49-3.32 1.4-.15-1.12.42-2.31 1.21-3.1.83-.84 2.21-1.45 3.37-1.36zm4.09 15.25c-.58 1.31-.86 1.89-1.61 3.04-1.05 1.6-2.53 3.59-4.36 3.61-1.63.02-2.05-1.06-4.26-1.05-2.21.01-2.67 1.07-4.3 1.05-1.83-.02-3.23-1.82-4.28-3.42-2.93-4.47-3.24-9.72-1.43-12.51 1.28-1.97 3.3-3.13 5.2-3.13 1.93 0 3.15 1.07 4.75 1.07 1.55 0 2.5-1.07 4.74-1.07 1.69 0 3.49.92 4.76 2.51-4.18 2.29-3.5 8.27.79 9.9z" />
    </svg>
  );
}

function formatIsoTime(iso?: string): string {
  if (!iso) return "還沒備份，資料在本機很安全";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("zh-TW", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function AccountCloudDialog({
  open,
  onClose,
  session,
  onRefreshSession,
  onVaultRestored,
}: AccountCloudDialogProps) {
  const supabaseReady = isSupabaseConfigured();
  const sbProviders = useSupabaseAuthProviders();
  const isSupabaseUser = session.provider === "supabase";

  const [cloudMeta, setCloudMeta] = useState<SupabaseVaultFileMeta | null>(null);
  const [loadingMeta, setLoadingMeta] = useState(false);
  const [busyAction, setBusyAction] = useState<
    null | "oauth" | "magic" | "backup" | "restore_merge" | "restore_overwrite" | "delete" | "delete_account" | "logout"
  >(null);
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const [magicLinkSentTo, setMagicLinkSentTo] = useState<string | null>(null);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [confirmOverwrite, setConfirmOverwrite] = useState(false);
  const [confirmCloudDelete, setConfirmCloudDelete] = useState(false);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);
  const importInputRef = useRef<HTMLInputElement | null>(null);

  const fetchCloudMeta = useCallback(async (signal?: AbortSignal) => {
    if (!session.authenticated) {
      setCloudMeta(null);
      return;
    }
    setLoadingMeta(true);
    try {
      if (session.provider === "supabase") {
        const res = await fetchSupabaseVaultMeta("genshu");
        if (!signal?.aborted && res.ok) setCloudMeta(res.metadata);
        return;
      }
      const res = await fetch("/api/cloud/backup?metaOnly=1", { cache: "no-store", signal });
      if (signal?.aborted) return;
      if (res.status === 401) {
        await onRefreshSession();
        setCloudMeta(null);
        return;
      }
      const data = await res.json();
      if (!signal?.aborted && res.ok && data.ok) {
        setCloudMeta(data.metadata || null);
      }
    } catch {
      // non-fatal or aborted
    } finally {
      if (!signal?.aborted) setLoadingMeta(false);
    }
  }, [session.authenticated, session.provider, onRefreshSession]);

  useEffect(() => {
    const controller = new AbortController();
    if (open) {
      setShowEmailForm(false);
      setShowAdvanced(false);
      setConfirmOverwrite(false);
      setConfirmCloudDelete(false);
      setStatusBanner(null);
      setMagicLinkSentTo(null);
      if (session.authenticated) {
        void fetchCloudMeta(controller.signal);
      }
    }
    return () => controller.abort();
  }, [open, session.authenticated, fetchCloudMeta]);

  const handleGoogleSignIn = async () => {
    const returnTo =
      typeof window !== "undefined" ? `${window.location.pathname}${window.location.search}` || "/overview" : "/overview";
    if (supabaseReady) {
      setBusyAction("oauth");
      const liveProviders =
        sbProviders.loaded && sbProviders.google
          ? sbProviders
          : await fetchSupabaseAuthProviders(undefined, { forceRefresh: true });
      if (liveProviders.google) {
        const res = await signInWithSupabaseOAuth("google", returnTo);
        if (!res.ok) {
          setBusyAction(null);
          toast.error(res.error || "無法啟動 Google 登入");
        }
        return;
      }
      setBusyAction(null);
    }
    window.location.href = `/api/auth/google?returnTo=${encodeURIComponent(returnTo)}`;
  };

  const handleAppleSignIn = async () => {
    const returnTo =
      typeof window !== "undefined" ? `${window.location.pathname}${window.location.search}` || "/overview" : "/overview";
    setBusyAction("oauth");
    const res = await signInWithSupabaseOAuth("apple", returnTo);
    if (!res.ok) {
      setBusyAction(null);
      toast.error(res.error || "Apple 登入尚未開放");
    }
  };

  const handleMagicLinkSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const returnTo =
      typeof window !== "undefined" ? `${window.location.pathname}${window.location.search}` || "/overview" : "/overview";
    setBusyAction("magic");
    const res = await signInWithSupabaseMagicLink(emailInput, returnTo);
    setBusyAction(null);
    if (!res.ok) {
      toast.error(res.error || "無法寄送登入連結");
      return;
    }
    setMagicLinkSentTo(emailInput.trim().toLowerCase());
    toast.success("已寄出登入連結，請至信箱點擊確認");
  };

  const handleLogout = async () => {
    setBusyAction("logout");
    try {
      await Promise.allSettled([
        signOutSupabase(),
        fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" }),
      ]);
      setCloudMeta(null);
      notifyAuthSessionChanged(null);
      await onRefreshSession();
      toast.success("已登出（本機資料已保留）");
    } catch {
      toast.error("登出失敗，請稍後再試");
    } finally {
      setBusyAction(null);
    }
  };

  const handleCloudBackup = async () => {
    setBusyAction("backup");
    setStatusBanner(null);
    try {
      const snapshot = exportMingliVault();
      if (isSupabaseUser) {
        const res = await backupVaultToSupabase(snapshot, "genshu", {
          expectedRevision: cloudMeta?.revision,
          expectedChecksum: cloudMeta?.checksum,
        });
        if (!res.ok) {
          toast.error(res.error || "雲端備份失敗");
          return;
        }
        if (res.mergedWithRemote && res.mergedSnapshot) {
          importMingliVault(JSON.stringify(res.mergedSnapshot), "merge");
          onVaultRestored?.();
          setCloudMeta(res.metadata);
          setStatusBanner("偵測到跨裝置較新備份，已自動合併雙方紀錄並完成同步");
          toast.success("已自動合併跨裝置紀錄並完成雲端備份");
          return;
        }
        setCloudMeta(res.metadata);
        setStatusBanner("已完成雲端備份");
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
        if (res.status === 401) await onRefreshSession();
        toast.error(data.error || "雲端備份失敗");
        return;
      }
      setCloudMeta(data.metadata || null);
      setStatusBanner("已完成雲端備份");
      toast.success("已備份至雲端");
    } catch {
      toast.error("連線異常，無法備份");
    } finally {
      setBusyAction(null);
    }
  };

  const handleCloudRestore = async (mode: "merge" | "overwrite") => {
    setBusyAction(mode === "merge" ? "restore_merge" : "restore_overwrite");
    setStatusBanner(null);
    try {
      if (isSupabaseUser) {
        const res = await restoreVaultFromSupabase("genshu");
        if (!res.ok) {
          toast.error(res.error || "無法讀取雲端備份");
          return;
        }
        if (!res.hasBackup || !res.snapshot) {
          toast.info("雲端還沒有備份，命造都好好存在這台裝置裡，放心");
          return;
        }
        const result = importMingliVault(JSON.stringify(res.snapshot), mode);
        if (result.ok) {
          setConfirmOverwrite(false);
          setStatusBanner(result.message);
          toast.success(result.message);
          onVaultRestored?.();
        } else {
          toast.error(result.message);
        }
        return;
      }
      const res = await fetch("/api/cloud/backup", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) {
        if (res.status === 401) await onRefreshSession();
        toast.error(data.error || "無法下載雲端備份");
        return;
      }
      if (!data.hasBackup || !data.snapshot) {
        toast.info("雲端還沒有備份，命造都好好存在這台裝置裡，放心");
        return;
      }
      const result = importMingliVault(JSON.stringify(data.snapshot), mode);
      if (result.ok) {
        setConfirmOverwrite(false);
        setStatusBanner(result.message);
        toast.success(result.message);
        onVaultRestored?.();
      } else {
        toast.error(result.message);
      }
    } catch {
      toast.error("連線異常，無法還原");
    } finally {
      setBusyAction(null);
    }
  };

  const handleCloudDelete = async (disconnect: boolean) => {
    setBusyAction(disconnect && isSupabaseUser ? "delete_account" : "delete");
    setStatusBanner(null);
    try {
      if (isSupabaseUser) {
        if (disconnect) {
          const delAcc = await deleteOwnSupabaseAccount();
          if (!delAcc.ok) {
            toast.error(delAcc.error || "刪除雲端帳號失敗");
            return;
          }
          setConfirmCloudDelete(false);
          setCloudMeta(null);
          notifyAuthSessionChanged(null);
          await onRefreshSession();
          setStatusBanner("已永久刪除雲端帳號與同步資料");
          toast.success("已永久刪除雲端帳號");
          return;
        }
        const res = await deleteSupabaseVaultSnapshot("genshu");
        if (!res.ok) {
          toast.error(res.error || "刪除雲端備份失敗");
          return;
        }
        setConfirmCloudDelete(false);
        setCloudMeta(null);
        setStatusBanner("已刪除雲端備份");
        toast.success("已刪除雲端備份");
        return;
      }
      const res = await fetch(`/api/cloud/backup${disconnect ? "?disconnect=1" : ""}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "刪除失敗");
        return;
      }
      setConfirmCloudDelete(false);
      setCloudMeta(null);
      if (disconnect) await onRefreshSession();
      setStatusBanner("已刪除雲端備份");
      toast.success("已刪除雲端備份");
    } catch {
      toast.error("連線異常，刪除失敗");
    } finally {
      setBusyAction(null);
    }
  };

  const handleLocalExportJson = () => {
    const snap = exportMingliVault();
    triggerFileDownload(
      `genshu-vault-${new Date().toISOString().slice(0, 10)}.json`,
      JSON.stringify(snap, null, 2),
      "application/json;charset=utf-8"
    );
    toast.success("已下載本機備份檔");
  };

  const handleLocalExportJournal = async () => {
    const md = await exportDivinationJournalMarkdown();
    triggerFileDownload(
      `genshu-journal-${new Date().toISOString().slice(0, 10)}.md`,
      md,
      "text/markdown;charset=utf-8"
    );
    toast.success("已匯出覺察日誌");
  };

  const handleLocalImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const text = await file.text();
    const res = importMingliVault(text, "merge");
    if (res.ok) {
      setStatusBanner(res.message);
      toast.success(res.message);
      onVaultRestored?.();
    } else {
      toast.error(res.message);
    }
  };

  return (
    <AppDialog
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      title="帳號與備份"
      description="跨裝置雲端同步或本機離線備份"
      icon={<BrandEmblem size={22} variant="celadon-ground" />}
      maxWidthClass="sm:max-w-md"
      contentClassName="max-h-[88dvh]"
    >
      <div className="p-4 sm:p-5 space-y-5 text-xs">
        {statusBanner && (
          <div
            role="status"
            className="rounded-xl px-3.5 py-2 pill-jade text-xs font-medium flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{statusBanner}</span>
          </div>
        )}

        {/* Section 1: Cloud Sync */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-serif-editorial text-sm font-bold text-[var(--text-main)] inline-flex items-center gap-1.5">
              <Cloud className="w-4 h-4 tone-brand" />
              <span>雲端同步</span>
            </h3>
            {session.authenticated && (
              <button
                type="button"
                disabled={loadingMeta || busyAction !== null}
                onClick={() => void fetchCloudMeta()}
                className="text-[length:var(--type-meta)] text-[var(--text-muted)] hover:text-[var(--text-main)] inline-flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className={`w-3 h-3 ${loadingMeta ? "animate-spin" : ""}`} />
                <span>{cloudMeta ? formatIsoTime(cloudMeta.modifiedTime) : "尚無備份"}</span>
              </button>
            )}
          </div>

          {session.authenticated && session.user ? (
            <div className="space-y-3">
              {/* Signed-In Identity Row */}
              <div className="rounded-2xl surface-elevated border border-[var(--border-subtle)] px-3.5 py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  {session.user.picture ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={session.user.picture}
                      alt={session.user.name}
                      referrerPolicy="no-referrer"
                      className="w-9 h-9 rounded-full border border-[var(--border-strong)] object-cover shrink-0"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-[var(--accent-brand-bg)] tone-brand font-serif-editorial font-bold flex items-center justify-center text-sm shrink-0">
                      {(session.user.name || "G").slice(0, 1).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="font-bold text-sm text-[var(--text-main)] truncate">
                      {session.user.name}
                    </div>
                    <div className="text-[11.5px] text-[var(--text-muted)] truncate">
                      {session.user.email}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={busyAction !== null}
                  onClick={handleLogout}
                  className="min-h-[40px] px-2.5 rounded-lg text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card)] inline-flex items-center gap-1 cursor-pointer shrink-0"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>{busyAction === "logout" ? "登出中" : "登出"}</span>
                </button>
              </div>

              {/* Primary 2-Button Sync Row */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={busyAction !== null}
                  onClick={handleCloudBackup}
                  className="min-h-[44px] px-3 py-2 rounded-xl btn-imperial text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer btn-tactile"
                >
                  <CloudUpload className="w-4 h-4 shrink-0" />
                  <span>{busyAction === "backup" ? "備份中…" : "立即備份"}</span>
                </button>
                <button
                  type="button"
                  disabled={busyAction !== null || !cloudMeta}
                  onClick={() => void handleCloudRestore("merge")}
                  className="min-h-[44px] px-3 py-2 rounded-xl surface-elevated border border-[var(--border-strong)] hover:border-[var(--accent-brand)] text-xs font-semibold text-[var(--text-main)] inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed btn-tactile"
                >
                  <CloudDownload className="w-4 h-4 shrink-0 tone-brand" />
                  <span>{busyAction === "restore_merge" ? "還原中…" : "從雲端還原"}</span>
                </button>
              </div>

              {/* Quiet Advanced Disclosure (Overwrite + Delete) */}
              <div>
                <button
                  type="button"
                  onClick={() => setShowAdvanced((v) => !v)}
                  aria-expanded={showAdvanced}
                  className="w-full flex items-center justify-center gap-1 py-1 text-[length:var(--type-meta)] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                >
                  <span>進階管理（覆蓋還原／刪除資料）</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      showAdvanced ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {showAdvanced && (
                  <div className="mt-2 rounded-xl surface-elevated border border-[var(--border-subtle)] p-3 space-y-2.5">
                    {cloudMeta && (
                      <div className="space-y-2">
                        <button
                          type="button"
                          disabled={busyAction !== null}
                          onClick={() => setConfirmOverwrite((v) => !v)}
                          className="w-full min-h-[40px] px-3 py-1.5 rounded-lg surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-xs font-medium text-[var(--text-secondary)] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <RefreshCw className="w-3.5 h-3.5 tone-gold" />
                          <span>以雲端完整覆蓋本機</span>
                        </button>
                        {confirmOverwrite && (
                          <div className="rounded-lg surface-card border border-[var(--accent-gold)]/50 p-2.5 space-y-2 text-center">
                            <p className="text-[length:var(--type-meta)] text-[var(--text-secondary)] flex items-center justify-center gap-1">
                              <ShieldAlert className="w-3.5 h-3.5 tone-gold shrink-0" />
                              <span>確定覆蓋？本機未備份紀錄將被取代。</span>
                            </p>
                            <div className="grid grid-cols-2 gap-2">
                              <button
                                type="button"
                                onClick={() => setConfirmOverwrite(false)}
                                className="min-h-[40px] rounded-lg surface-elevated text-xs text-[var(--text-secondary)] cursor-pointer"
                              >
                                取消
                              </button>
                              <button
                                type="button"
                                disabled={busyAction !== null}
                                onClick={() => void handleCloudRestore("overwrite")}
                                className="min-h-[40px] rounded-lg btn-imperial text-xs font-semibold cursor-pointer"
                              >
                                {busyAction === "restore_overwrite" ? "覆蓋中…" : "確認覆蓋"}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {!confirmCloudDelete ? (
                      <button
                        type="button"
                        disabled={busyAction !== null}
                        onClick={() => setConfirmCloudDelete(true)}
                        className="w-full min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-medium tone-cinnabar hover:bg-[var(--accent-cinnabar-bg)]/50 inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{isSupabaseUser ? "刪除雲端備份或永久刪除帳號" : "刪除雲端備份"}</span>
                      </button>
                    ) : (
                      <div className="rounded-lg bg-[var(--accent-cinnabar-bg)]/50 border border-[var(--accent-cinnabar)]/30 p-2.5 space-y-2">
                        <div className="grid grid-cols-1 gap-1.5">
                          <button
                            type="button"
                            disabled={busyAction !== null}
                            onClick={() => void handleCloudDelete(false)}
                            className="min-h-[40px] px-3 rounded-lg surface-card border border-[var(--accent-cinnabar)]/45 tone-cinnabar text-xs font-semibold cursor-pointer"
                          >
                            {busyAction === "delete" ? "刪除中…" : "僅刪除雲端備份"}
                          </button>
                          <button
                            type="button"
                            disabled={busyAction !== null}
                            onClick={() => void handleCloudDelete(true)}
                            className="min-h-[40px] px-3 rounded-lg bg-[var(--accent-cinnabar)] text-[#f7f3eb] text-xs font-semibold cursor-pointer"
                          >
                            {busyAction === "delete_account"
                              ? "永久刪除中…"
                              : isSupabaseUser
                              ? "永久刪除雲端帳號"
                              : "刪除備份並登出"}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmCloudDelete(false)}
                            className="min-h-[40px] px-3 rounded-lg text-xs text-[var(--text-secondary)] cursor-pointer"
                          >
                            取消
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ) : session.configured || supabaseReady ? (
            <div className="space-y-2.5">
              <button
                type="button"
                disabled={busyAction !== null}
                onClick={handleGoogleSignIn}
                className="w-full min-h-[46px] px-4 py-2.5 rounded-xl btn-imperial text-xs font-semibold inline-flex items-center justify-center gap-2.5 cursor-pointer btn-tactile"
              >
                <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0">
                  <GoogleMarkIcon className="w-3.5 h-3.5" />
                </span>
                <span>{busyAction === "oauth" ? "前往授權中…" : "使用 Google 帳號登入"}</span>
              </button>

              {supabaseReady && sbProviders.apple && (
                <button
                  type="button"
                  disabled={busyAction !== null}
                  onClick={handleAppleSignIn}
                  className="w-full min-h-[44px] px-4 py-2 rounded-xl surface-elevated border border-[var(--border-strong)] hover:border-[var(--accent-brand)] text-xs font-semibold text-[var(--text-main)] inline-flex items-center justify-center gap-2 cursor-pointer btn-tactile"
                >
                  <AppleMarkIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>使用 Apple 帳號登入</span>
                </button>
              )}

              {supabaseReady && sbProviders.email && (
                <div>
                  {!showEmailForm ? (
                    <button
                      type="button"
                      onClick={() => setShowEmailForm(true)}
                      className="w-full min-h-[40px] rounded-xl text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-elevated)] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Mail className="w-3.5 h-3.5 tone-brand" />
                      <span>改用 Email 免密碼登入</span>
                    </button>
                  ) : (
                    <form onSubmit={handleMagicLinkSubmit} className="space-y-2 pt-1">
                      <div className="flex gap-2">
                        <input
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          required
                          autoFocus
                          value={emailInput}
                          onChange={(e) => setEmailInput(e.target.value)}
                          placeholder="輸入 Email 信箱"
                          className="flex-1 min-w-0 min-h-[42px] px-3 py-1.5 rounded-xl surface-elevated border border-[var(--border-strong)] focus:border-[var(--accent-brand)] focus:outline-none text-base sm:text-xs text-[var(--text-main)] placeholder:text-[var(--text-muted)]"
                        />
                        <button
                          type="submit"
                          disabled={busyAction !== null}
                          className="min-h-[42px] px-3.5 rounded-xl surface-elevated border border-[var(--accent-brand)]/55 hover:bg-[var(--accent-brand-bg)] tone-brand text-xs font-semibold cursor-pointer shrink-0"
                        >
                          {busyAction === "magic" ? "寄送中" : "寄送"}
                        </button>
                      </div>
                      {magicLinkSentTo && (
                        <p role="status" className="text-[length:var(--type-meta)] tone-jade text-center">
                          已寄出登入連結至 {magicLinkSentTo}
                        </p>
                      )}
                    </form>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-xl surface-elevated border border-[var(--border-subtle)] p-3 flex items-center gap-2 text-[var(--text-muted)]">
              <CloudOff className="w-4 h-4 tone-gold shrink-0" />
              <span>目前為免登入本機模式，可使用下方離線備份。</span>
            </div>
          )}
        </section>

        {/* Section 2: Minimal Local Backup */}
        <section className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
          <h3 className="font-serif-editorial text-sm font-bold text-[var(--text-main)] inline-flex items-center gap-1.5">
            <HardDrive className="w-4 h-4 tone-gold" />
            <span>本機離線備份</span>
          </h3>

          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={handleLocalExportJson}
              className="min-h-[44px] px-2.5 py-2 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] text-xs font-medium text-[var(--text-main)] inline-flex flex-col items-center justify-center gap-1 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 tone-brand" />
              <span>匯出備份</span>
            </button>
            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              className="min-h-[44px] px-2.5 py-2 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-jade)] text-xs font-medium text-[var(--text-main)] inline-flex flex-col items-center justify-center gap-1 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5 tone-jade" />
              <span>匯入還原</span>
            </button>
            <button
              type="button"
              onClick={() => void handleLocalExportJournal()}
              className="min-h-[44px] px-2.5 py-2 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-xs font-medium text-[var(--text-main)] inline-flex flex-col items-center justify-center gap-1 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 tone-gold" />
              <span>匯出日誌</span>
            </button>
          </div>

          <input
            ref={importInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleLocalImportFile}
            className="hidden"
          />

          <div className="flex items-center justify-between text-[length:var(--type-meta)] text-[var(--text-muted)] pt-1">
            <span>免登入亦可完整離線使用</span>
            <Link
              href="/privacy#data-deletion"
              onClick={onClose}
              className="tone-brand font-medium hover:underline"
            >
              隱私與刪除說明
            </Link>
          </div>
        </section>
      </div>
    </AppDialog>
  );
}
