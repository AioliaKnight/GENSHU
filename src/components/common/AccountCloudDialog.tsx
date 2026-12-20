"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  CheckCircle2,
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
  ShieldCheck,
  Trash2,
  Upload,
} from "lucide-react";
import { AppDialog } from "@/components/common/AppDialog";
import { BrandEmblem } from "@/components/common/BrandEmblem";
import { notifyAuthSessionChanged, type AuthSessionState } from "@/lib/useAuthSession";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  deleteOwnSupabaseAccount,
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
} from "@/lib/supabase/vaultSync";
import {
  exportDivinationJournalMarkdown,
  exportMingliVault,
  getVaultStats,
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

function formatBytes(bytes?: number): string {
  if (!bytes || bytes <= 0) return "0 KB";
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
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
  const [cloudMeta, setCloudMeta] = useState<CloudBackupFileMeta | null>(null);
  const [loadingMeta, setLoadingMeta] = useState(false);
  const [busyAction, setBusyAction] = useState<
    null | "oauth" | "magic" | "backup" | "restore_merge" | "restore_overwrite" | "delete" | "delete_account" | "logout"
  >(null);
  const [confirmOverwrite, setConfirmOverwrite] = useState(false);
  const [confirmCloudDelete, setConfirmCloudDelete] = useState(false);
  const [localImportMode, setLocalImportMode] = useState<"merge" | "overwrite">("merge");
  const [statusBanner, setStatusBanner] = useState<string | null>(null);
  const [emailInput, setEmailInput] = useState("");
  const [magicLinkSentTo, setMagicLinkSentTo] = useState<string | null>(null);
  const importInputRef = useRef<HTMLInputElement | null>(null);

  const vaultStats = getVaultStats();

  const fetchCloudMeta = useCallback(async () => {
    if (!session.authenticated) {
      setCloudMeta(null);
      return;
    }
    setLoadingMeta(true);
    try {
      if (session.provider === "supabase") {
        const res = await fetchSupabaseVaultMeta("genshu");
        if (res.ok) setCloudMeta(res.metadata);
        return;
      }
      const res = await fetch("/api/cloud/backup?metaOnly=1", { cache: "no-store" });
      if (res.status === 401) {
        await onRefreshSession();
        setCloudMeta(null);
        return;
      }
      const data = await res.json();
      if (res.ok && data.ok) {
        setCloudMeta(data.metadata || null);
      }
    } catch {
      // non-fatal
    } finally {
      setLoadingMeta(false);
    }
  }, [session.authenticated, session.provider, onRefreshSession]);

  useEffect(() => {
    if (open) {
      setConfirmOverwrite(false);
      setConfirmCloudDelete(false);
      setStatusBanner(null);
      setMagicLinkSentTo(null);
      if (session.authenticated) {
        void fetchCloudMeta();
      }
    }
  }, [open, session.authenticated, fetchCloudMeta]);

  const handleGoogleSignIn = async () => {
    const returnTo =
      typeof window !== "undefined" ? window.location.pathname || "/overview" : "/overview";
    if (supabaseReady && sbProviders.google) {
      setBusyAction("oauth");
      const res = await signInWithSupabaseOAuth("google", returnTo);
      if (!res.ok) {
        setBusyAction(null);
        toast.error(res.error || "無法啟動 Google 登入");
      }
      return;
    }
    window.location.href = `/api/auth/google?returnTo=${encodeURIComponent(returnTo)}`;
  };

  const handleAppleSignIn = async () => {
    const returnTo =
      typeof window !== "undefined" ? window.location.pathname || "/overview" : "/overview";
    setBusyAction("oauth");
    const res = await signInWithSupabaseOAuth("apple", returnTo);
    if (!res.ok) {
      setBusyAction(null);
      toast.error(res.error || "Apple 登入尚未於雲端啟用，請先使用 Email 或 Google 登入");
    }
  };

  const handleMagicLinkSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const returnTo =
      typeof window !== "undefined" ? window.location.pathname || "/overview" : "/overview";
    setBusyAction("magic");
    const res = await signInWithSupabaseMagicLink(emailInput, returnTo);
    setBusyAction(null);
    if (!res.ok) {
      toast.error(res.error || "無法寄送登入連結");
      return;
    }
    setMagicLinkSentTo(emailInput.trim().toLowerCase());
    toast.success("已寄出免密碼登入連結，請前往信箱確認");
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
      toast.success("已安全登出帳號（本機檔案皆完整保留）");
    } catch {
      toast.error("登出時發生異常，請稍後再試");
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
        const res = await backupVaultToSupabase(snapshot, "genshu");
        if (!res.ok) {
          toast.error(res.error || "雲端金庫備份失敗，請稍後再試");
          return;
        }
        setCloudMeta(res.metadata);
        setStatusBanner("已成功備份至您的 GENSHU 個人受保護雲端金庫。");
        toast.success("已備份至 GENSHU 個人雲端金庫");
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
        toast.error(data.error || "雲端備份失敗，請稍後再試");
        return;
      }
      setCloudMeta(data.metadata || null);
      setStatusBanner(data.message || "已成功備份至您的個人 Google 雲端專屬空間。");
      toast.success("已備份至 Google 雲端專屬空間");
    } catch {
      toast.error("連線異常，無法上傳至雲端備份");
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
          toast.info("您的 GENSHU 雲端金庫目前尚無備份檔案");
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
        toast.info("您的 Google 雲端專屬空間目前尚無備份檔案");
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
      toast.error("連線異常，無法讀取雲端備份");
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
            toast.error(delAcc.error || "永久刪除雲端帳號失敗");
            return;
          }
          setConfirmCloudDelete(false);
          setCloudMeta(null);
          notifyAuthSessionChanged(null);
          await onRefreshSession();
          setStatusBanner(delAcc.message || "已永久刪除雲端帳號與所有同步資料。");
          toast.success(delAcc.message || "已永久刪除雲端帳號");
          return;
        }
        const res = await deleteSupabaseVaultSnapshot("genshu");
        if (!res.ok) {
          toast.error(res.error || "刪除雲端備份失敗");
          return;
        }
        setConfirmCloudDelete(false);
        setCloudMeta(null);
        setStatusBanner("已永久刪除 GENSHU 雲端金庫備份快照。");
        toast.success("已刪除雲端備份快照");
        return;
      }

      const res = await fetch(`/api/cloud/backup${disconnect ? "?disconnect=1" : ""}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "刪除雲端備份失敗");
        return;
      }
      setConfirmCloudDelete(false);
      setCloudMeta(null);
      if (disconnect) {
        await onRefreshSession();
      }
      setStatusBanner(data.message || "已永久刪除 Google 雲端備份。");
      toast.success(data.message || "已刪除雲端備份");
    } catch {
      toast.error("連線異常，刪除雲端備份失敗");
    } finally {
      setBusyAction(null);
    }
  };

  const handleLocalExportJson = () => {
    const snap = exportMingliVault();
    triggerFileDownload(
      `genshu-vault-backup-${new Date().toISOString().slice(0, 10)}.json`,
      JSON.stringify(snap, null, 2),
      "application/json;charset=utf-8"
    );
    toast.success(`已下載完整本機備份檔（校驗碼 ${snap.checksum}）`);
  };

  const handleLocalExportJournal = async () => {
    const md = await exportDivinationJournalMarkdown();
    triggerFileDownload(
      `genshu-divination-journal-${new Date().toISOString().slice(0, 10)}.md`,
      md,
      "text/markdown;charset=utf-8"
    );
    toast.success("已匯出占卜覺察日誌（Markdown）");
  };

  const handleLocalImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const text = await file.text();
    const res = importMingliVault(text, localImportMode);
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
      title="GENSHU 帳號與資料備份還原中心"
      description="選用登入單一 GENSHU 帳號（Google / Apple / Email）同步個人受保護雲端金庫，或隨時離線匯出還原"
      icon={<BrandEmblem size={22} variant="celadon-ground" />}
      maxWidthClass="sm:max-w-2xl"
      contentClassName="max-h-[90dvh]"
    >
      <div className="p-4 sm:p-5 space-y-5 text-xs">
        {/* Live Feedback Banner */}
        {statusBanner && (
          <div
            role="status"
            className="rounded-xl px-3.5 py-2.5 pill-jade text-xs font-medium flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{statusBanner}</span>
          </div>
        )}

        {/* Section 1: Google Account & Cloud Vault */}
        <section className="antique-frame rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div className="space-y-1 min-w-0">
              <div className="text-[11.5px] font-mono uppercase tracking-[0.14em] tone-brand font-bold">
                01 · GENSHU ID &amp; CLOUD BACKUP
              </div>
              <h3 className="font-serif-editorial text-sm sm:text-base font-bold text-[var(--text-main)]">
                單一 GENSHU 帳號登入與雲端金庫備份
              </h3>
              <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">
                採用資料庫層級權限隔離，個人命盤與占卜備份僅限本人帳號驗證存取；免登入亦可全程使用離線功能。
              </p>
            </div>
          </div>

          {session.authenticated && session.user ? (
            <div className="space-y-4">
              {/* Signed-In User Bar */}
              <div className="rounded-xl surface-elevated border border-[var(--border-subtle)] p-3.5 flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-3 min-w-0">
                  {session.user.picture ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={session.user.picture}
                      alt={session.user.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full border border-[var(--border-strong)] object-cover shrink-0" loading="lazy" decoding="async" />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-[var(--accent-brand-bg)] border border-[var(--accent-brand)]/40 tone-brand font-serif-editorial font-bold flex items-center justify-center text-sm shrink-0">
                      {(session.user.name || "G").slice(0, 1)}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-bold text-sm text-[var(--text-main)] truncate">
                        {session.user.name}
                      </span>
                      <span className="text-[11.5px] px-2 py-0.5 rounded-md pill-jade font-semibold">
                        {isSupabaseUser ? "GENSHU 雲端帳號" : "已連結 Google"}
                      </span>
                    </div>
                    <div className="text-[11px] font-mono text-[var(--text-muted)] truncate">
                      {session.user.email}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={busyAction !== null}
                  onClick={handleLogout}
                  className="min-h-[38px] px-3 py-1.5 rounded-xl surface-card border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] inline-flex items-center gap-1.5 cursor-pointer btn-tactile"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>{busyAction === "logout" ? "登出中…" : "安全登出"}</span>
                </button>
              </div>

              {/* Cloud Snapshot Status Box */}
              <div className="rounded-xl reading-well border border-[var(--border-subtle)] p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-semibold text-[var(--text-main)] inline-flex items-center gap-1.5">
                    <Cloud className="w-4 h-4 tone-brand" />
                    {isSupabaseUser ? "GENSHU 個人雲端金庫狀態" : "Google 雲端專屬備份狀態"}
                  </span>
                  <button
                    type="button"
                    disabled={loadingMeta || busyAction !== null}
                    onClick={() => void fetchCloudMeta()}
                    className="text-[11px] tone-brand font-semibold inline-flex items-center gap-1 hover:underline cursor-pointer"
                  >
                    <RefreshCw className={`w-3 h-3 ${loadingMeta ? "animate-spin" : ""}`} />
                    <span>重新檢查</span>
                  </button>
                </div>

                {loadingMeta ? (
                  <p className="text-[11.5px] text-[var(--text-muted)]">正在讀取雲端備份紀錄…</p>
                ) : cloudMeta ? (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                    <div className="surface-card rounded-lg px-2.5 py-2 border border-[var(--border-subtle)]">
                      <div className="text-[11.5px] text-[var(--text-muted)]">上次雲端備份</div>
                      <div className="font-mono text-[11px] font-bold text-[var(--text-main)] mt-0.5">
                        {formatIsoTime(cloudMeta.modifiedTime)}
                      </div>
                    </div>
                    <div className="surface-card rounded-lg px-2.5 py-2 border border-[var(--border-subtle)]">
                      <div className="text-[11.5px] text-[var(--text-muted)]">雲端命造數</div>
                      <div className="font-mono text-xs font-bold tone-brand mt-0.5">
                        {cloudMeta.profilesCount ?? "—"} 組
                      </div>
                    </div>
                    <div className="surface-card rounded-lg px-2.5 py-2 border border-[var(--border-subtle)]">
                      <div className="text-[11.5px] text-[var(--text-muted)]">備份大小</div>
                      <div className="font-mono text-xs font-bold tone-gold mt-0.5">
                        {formatBytes(cloudMeta.sizeBytes)}
                      </div>
                    </div>
                    <div className="surface-card rounded-lg px-2.5 py-2 border border-[var(--border-subtle)]">
                      <div className="text-[11.5px] text-[var(--text-muted)]">完整性校驗碼</div>
                      <div className="font-mono text-xs font-bold text-[var(--text-secondary)] mt-0.5">
                        {cloudMeta.checksum || "已驗證"}
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-[11.5px] text-[var(--text-muted)]">
                    您的雲端空間尚未建立 GENSHU 備份，點擊下方按鈕即可將目前的命盤、占卜與活盤資料安全備份。
                  </p>
                )}

                {/* Primary Cloud Backup & Restore Actions */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                  <button
                    type="button"
                    disabled={busyAction !== null}
                    onClick={handleCloudBackup}
                    className="min-h-[42px] px-3.5 py-2 rounded-xl btn-imperial text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer btn-tactile"
                  >
                    <CloudUpload className="w-4 h-4 shrink-0" />
                    <span>{busyAction === "backup" ? "備份上傳中…" : "立即備份至雲端"}</span>
                  </button>

                  <button
                    type="button"
                    disabled={busyAction !== null || !cloudMeta}
                    onClick={() => void handleCloudRestore("merge")}
                    className="min-h-[42px] px-3.5 py-2 rounded-xl surface-card border border-[var(--accent-brand)]/45 hover:border-[var(--accent-brand)] text-xs font-bold tone-brand inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed btn-tactile"
                  >
                    <CloudDownload className="w-4 h-4 shrink-0" />
                    <span>
                      {busyAction === "restore_merge" ? "合併還原中…" : "雲端智慧合併還原"}
                    </span>
                  </button>

                  <button
                    type="button"
                    disabled={busyAction !== null || !cloudMeta}
                    onClick={() => setConfirmOverwrite((v) => !v)}
                    className="min-h-[42px] px-3.5 py-2 rounded-xl surface-card border border-[var(--border-strong)] hover:border-[var(--accent-gold)] text-xs font-semibold text-[var(--text-main)] inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed btn-tactile"
                  >
                    <RefreshCw className="w-3.5 h-3.5 shrink-0 tone-gold" />
                    <span>完整覆蓋還原</span>
                  </button>
                </div>

                {/* Safe 2-Step Confirmation for Overwrite Restore */}
                {confirmOverwrite && cloudMeta && (
                  <div className="rounded-lg surface-card border border-[var(--accent-gold)]/55 p-3 space-y-2">
                    <div className="text-[11.5px] font-semibold tone-gold flex items-center gap-1.5">
                      <ShieldAlert className="w-4 h-4 shrink-0" />
                      <span>確定要以雲端版本完整覆蓋本機資料嗎？本機尚未備份的新紀錄將被取代。</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={busyAction !== null}
                        onClick={() => void handleCloudRestore("overwrite")}
                        className="min-h-[36px] px-3.5 py-1.5 rounded-lg btn-imperial text-xs font-bold cursor-pointer"
                      >
                        {busyAction === "restore_overwrite" ? "覆蓋還原中…" : "確認覆蓋還原"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmOverwrite(false)}
                        className="min-h-[36px] px-3 py-1.5 rounded-lg surface-elevated border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-secondary)] cursor-pointer"
                      >
                        取消
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Cloud Data Deletion & Disconnect (Apple 5.1.1(v) / Google Play Data Deletion) */}
              <div className="rounded-xl p-3 border border-[var(--accent-cinnabar)]/30 bg-[var(--accent-cinnabar-bg)]/55 space-y-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="text-[11.5px] text-[var(--text-secondary)]">
                    <strong className="tone-cinnabar">雲端資料自主管理：</strong>
                    {isSupabaseUser
                      ? "您可隨時刪除雲端備份快照，或永久刪除整個 GENSHU 雲端帳號與同步紀錄。"
                      : "您可隨時永久刪除 Google 雲端空間的備份檔並撤銷授權。"}
                  </div>
                  {!confirmCloudDelete && (
                    <button
                      type="button"
                      disabled={busyAction !== null}
                      onClick={() => setConfirmCloudDelete(true)}
                      className="min-h-[34px] px-3 py-1 rounded-lg surface-card border border-[var(--accent-cinnabar)]/45 tone-cinnabar text-[11.5px] font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{isSupabaseUser ? "刪除雲端資料／帳號" : "刪除雲端備份"}</span>
                    </button>
                  )}
                </div>

                {confirmCloudDelete && (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      disabled={busyAction !== null}
                      onClick={() => void handleCloudDelete(false)}
                      className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[var(--accent-cinnabar)] text-[#f7f3eb] text-[11.5px] font-bold cursor-pointer"
                    >
                      {busyAction === "delete" ? "處理中…" : "僅刪除雲端備份"}
                    </button>
                    <button
                      type="button"
                      disabled={busyAction !== null}
                      onClick={() => void handleCloudDelete(true)}
                      className="min-h-[36px] px-3 py-1.5 rounded-lg surface-card border border-[var(--accent-cinnabar)] tone-cinnabar text-[11.5px] font-bold cursor-pointer"
                    >
                      {busyAction === "delete_account"
                        ? "永久刪除中…"
                        : isSupabaseUser
                        ? "永久刪除雲端帳號與所有資料"
                        : "刪除雲端備份並登出帳號"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmCloudDelete(false)}
                      className="min-h-[36px] px-3 py-1.5 rounded-lg surface-card border border-[var(--border-subtle)] text-[11.5px] font-semibold text-[var(--text-secondary)] cursor-pointer"
                    >
                      取消
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="rounded-xl surface-elevated border border-[var(--border-subtle)] p-4 space-y-3">
              {session.configured || supabaseReady ? (
                <div className="space-y-3">
                  <div className="space-y-1">
                    <div className="font-semibold text-[var(--text-main)]">
                      跨裝置同步您的命盤、親友清單、占卜日誌與活盤紀錄
                    </div>
                    <p className="text-[11.5px] text-[var(--text-muted)] leading-relaxed">
                      無須額外記憶密碼；使用 Google、Apple 或 Email 登入後即可一鍵備份至個人受保護雲端金庫，換機隨時還原。
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={busyAction !== null}
                      onClick={handleGoogleSignIn}
                      className="min-h-[44px] px-4 py-2 rounded-xl btn-imperial text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors duration-200 btn-tactile"
                    >
                      <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0">
                        <GoogleMarkIcon className="w-3.5 h-3.5" />
                      </span>
                      <span>Google 登入</span>
                    </button>
                    {supabaseReady && sbProviders.apple && (
                      <button
                        type="button"
                        disabled={busyAction !== null}
                        onClick={handleAppleSignIn}
                        className="min-h-[44px] px-4 py-2 rounded-xl surface-card border border-[var(--border-strong)] hover:border-[var(--accent-brand)] text-xs font-bold text-[var(--text-main)] inline-flex items-center justify-center gap-2 cursor-pointer transition-colors duration-200 btn-tactile"
                      >
                        <AppleMarkIcon className="w-3.5 h-3.5 shrink-0" />
                        <span>Apple 登入</span>
                      </button>
                    )}
                  </div>
                  {supabaseReady && sbProviders.email && (
                    <form onSubmit={handleMagicLinkSubmit} className="flex flex-col sm:flex-row gap-2 pt-1">
                      <label htmlFor="account-dialog-email" className="sr-only">
                        電子郵件地址
                      </label>
                      <input
                        id="account-dialog-email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        required
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        placeholder="或輸入 Email 寄送免密碼登入連結"
                        className="flex-1 min-h-[42px] px-3 py-1.5 rounded-xl surface-card border border-[var(--border-strong)] focus:border-[var(--accent-brand)] focus:outline-none text-base sm:text-xs text-[var(--text-main)] placeholder:text-[var(--text-muted)]"
                      />
                      <button
                        type="submit"
                        disabled={busyAction !== null}
                        className="min-h-[42px] px-3.5 py-2 rounded-xl surface-card border border-[var(--accent-brand)]/55 hover:bg-[var(--accent-brand-bg)] tone-brand text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>{busyAction === "magic" ? "寄送中…" : "寄送登入連結"}</span>
                      </button>
                    </form>
                  )}
                  {magicLinkSentTo && (
                    <p role="status" className="text-[11.5px] tone-jade">
                      已寄送一次登入連結至 {magicLinkSentTo}，請於信箱點擊完成驗證。
                    </p>
                  )}
                </div>
              ) : (
                <div className="flex items-start gap-2.5">
                  <CloudOff className="w-4 h-4 tone-gold shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="font-semibold text-[var(--text-main)]">
                      目前處於本機優先模式（Google 雲端登入尚未於伺服器啟用）
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
                      免登入即可免費使用全部排盤功能與下方「離線本機檔案備份與還原」。若為自架或正式部署環境，設定 Google OAuth 憑證後將自動啟用一鍵 Google 帳號雲端同步。
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Section 2: Local Offline File Backup & Restore (Works 100% Without Any Account) */}
        <section className="surface-elevated rounded-2xl p-4 sm:p-5 border border-[var(--border-subtle)] space-y-3.5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="space-y-0.5">
              <div className="text-[11px] font-mono uppercase tracking-[0.14em] tone-gold font-bold">
                02 · LOCAL VAULT SNAPSHOT
              </div>
              <h3 className="font-serif-editorial text-sm sm:text-base font-bold text-[var(--text-main)] flex items-center gap-1.5">
                <HardDrive className="w-4 h-4 tone-gold" />
                本機檔案備份與還原（免登入・100% 離線可用）
              </h3>
            </div>
            <span className="tag-metric pill-gold">{vaultStats.totalKB} KB</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
            {[
              ["命造檔案", `${vaultStats.savedProfiles} 組`],
              ["塔羅紀錄", `${vaultStats.tarotRecords} 筆`],
              ["盧恩紀錄", `${vaultStats.runesRecords} 筆`],
              ["六爻紀錄", `${vaultStats.liuyaoRecords} 筆`],
              ["擴充紀錄", `${vaultStats.extendedKeysCount} 項`],
            ].map(([lbl, val]) => (
              <div
                key={lbl}
                className="surface-card rounded-xl px-2 py-2 border border-[var(--border-subtle)]/80"
              >
                <div className="text-[11.5px] text-[var(--text-muted)]">{lbl}</div>
                <div className="font-mono font-bold text-xs text-[var(--text-main)] mt-0.5">
                  {val}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={handleLocalExportJson}
              className="studio-step-card rounded-xl p-3 text-left space-y-1.5 hover:border-[var(--accent-brand)] cursor-pointer transition-colors"
            >
              <div className="w-7 h-7 rounded-lg pill-brand flex items-center justify-center">
                <Download className="w-3.5 h-3.5" />
              </div>
              <div className="font-bold text-xs text-[var(--text-main)]">下載完整備份 (.json)</div>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                打包所有命盤、占卜、命名與活盤資料，附完整性校驗碼。
              </p>
            </button>

            <div className="studio-step-card rounded-xl p-3 text-left space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="w-7 h-7 rounded-lg pill-jade flex items-center justify-center">
                  <Upload className="w-3.5 h-3.5" />
                </div>
                <div className="inline-flex rounded-lg p-0.5 bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] text-[11.5px]">
                  <button
                    type="button"
                    onClick={() => setLocalImportMode("merge")}
                    className={`px-2 py-0.5 rounded-md font-bold cursor-pointer ${
                      localImportMode === "merge"
                        ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]"
                        : "text-[var(--text-muted)]"
                    }`}
                  >
                    合併
                  </button>
                  <button
                    type="button"
                    onClick={() => setLocalImportMode("overwrite")}
                    className={`px-2 py-0.5 rounded-md font-bold cursor-pointer ${
                      localImportMode === "overwrite"
                        ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]"
                        : "text-[var(--text-muted)]"
                    }`}
                  >
                    覆蓋
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={() => importInputRef.current?.click()}
                className="w-full text-left cursor-pointer group"
              >
                <div className="font-bold text-xs text-[var(--text-main)] group-hover:underline">
                  匯入本機備份檔 (.json)
                </div>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed mt-0.5">
                  目前模式：{localImportMode === "merge" ? "智慧合併去重" : "完整覆蓋還原"}
                </p>
              </button>
            </div>

            <button
              type="button"
              onClick={() => void handleLocalExportJournal()}
              className="studio-step-card rounded-xl p-3 text-left space-y-1.5 hover:border-[var(--accent-gold)] cursor-pointer transition-colors"
            >
              <div className="w-7 h-7 rounded-lg pill-gold flex items-center justify-center">
                <FileText className="w-3.5 h-3.5" />
              </div>
              <div className="font-bold text-xs text-[var(--text-main)]">匯出覺察日誌 (.md)</div>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                將塔羅、盧恩與六爻紀錄匯出為純文字 Markdown 保存。
              </p>
            </button>
          </div>

          <input
            ref={importInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleLocalImportFile}
            className="hidden"
          />

          <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--text-muted)] border-t border-[var(--border-subtle)]/70">
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 tone-jade" />
              全站免註冊亦可完整使用，雲端同步採完全自願選用制
            </span>
            <Link
              href="/privacy#data-deletion"
              onClick={onClose}
              className="tone-brand font-semibold hover:underline"
            >
              隱私權與資料刪除說明
            </Link>
          </div>
        </section>
      </div>
    </AppDialog>
  );
}
