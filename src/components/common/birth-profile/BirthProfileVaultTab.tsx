"use client";

import React, { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Cloud, Download, FileText, ShieldCheck, Upload } from "lucide-react";
import {
  exportDivinationJournalMarkdown,
  exportMingliVault,
  getVaultStats,
  importMingliVault,
} from "@/lib/storage";
import { triggerFileDownload } from "@/lib/reportExporter";

export function BirthProfileVaultTab({
  hasSavedMemory,
  onClearMemory,
  onVaultImported,
  onOpenCloudAccount,
  onResetToCreateTab,
}: {
  hasSavedMemory?: boolean;
  onClearMemory?: () => void;
  onVaultImported?: () => void;
  onOpenCloudAccount?: () => void;
  onResetToCreateTab: () => void;
}) {
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const importInputRef = useRef<HTMLInputElement | null>(null);
  const vaultStats = getVaultStats();

  useEffect(() => {
    if (!confirmClearAll) return;
    const t = window.setTimeout(() => setConfirmClearAll(false), 5000);
    return () => window.clearTimeout(t);
  }, [confirmClearAll]);

  const handleExportVault = () => {
    const snap = exportMingliVault();
    triggerFileDownload(
      `mingli-memory-backup-${new Date().toISOString().slice(0, 10)}.json`,
      JSON.stringify(snap, null, 2),
      "application/json;charset=utf-8"
    );
    toast.success(`已匯出本機記憶備份（含校驗碼 ${snap.checksum}）`);
  };

  const handleExportJournal = async () => {
    const md = await exportDivinationJournalMarkdown();
    triggerFileDownload(
      `mingli-divination-journal-${new Date().toISOString().slice(0, 10)}.md`,
      md,
      "text/markdown;charset=utf-8"
    );
    toast.success("已匯出個人占卜覺察日誌（Markdown）");
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const text = await file.text();
    const res = importMingliVault(text, "merge");
    if (res.ok) {
      toast.success(res.message);
      onVaultImported?.();
    } else {
      toast.error(res.message);
    }
  };

  return (
    <div className="px-4 sm:px-5 py-4 space-y-4 text-xs">
      <div className="antique-frame rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div>
            <h4 className="font-serif-editorial font-bold text-sm flex items-center gap-1.5 tone-jade">
              <ShieldCheck className="w-4 h-4" />
              本機私密保存（資料僅留存於你的裝置，絕不上傳雲端）
            </h4>
            <p className="text-[13px] text-[var(--text-muted)] mt-0.5 leading-[1.8]">
              所有生辰命造、論命筆記與占卜紀錄均 100% 留存於你的瀏覽器裝置，絕不上傳伺服器。
            </p>
          </div>
          {vaultStats && (
            <span className="tag-metric pill-gold">{vaultStats.totalKB} KB</span>
          )}
        </div>

        {vaultStats && (
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 text-center">
            {[
              ["命造檔案", `${vaultStats.savedProfiles} 組`],
              ["塔羅紀錄", `${vaultStats.tarotRecords} 筆`],
              ["盧恩紀錄", `${vaultStats.runesRecords} 筆`],
              ["六爻紀錄", `${vaultStats.liuyaoRecords} 筆`],
              ["本機容量", `${vaultStats.totalKB} KB`],
            ].map(([lbl, val]) => (
              <div key={lbl} className="surface-elevated rounded-xl px-2 py-2 border border-[var(--border-subtle)]/70">
                <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">{lbl}</div>
                <div className="font-mono font-semibold text-[12px] tone-gold mt-0.5">{val}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Optional Google Cloud Sync Entry */}
      {onOpenCloudAccount && (
        <div className="rounded-xl surface-elevated border border-[var(--accent-brand)]/35 p-3.5 flex flex-wrap items-center justify-between gap-2.5">
          <div className="space-y-0.5 min-w-0">
            <div className="font-semibold text-xs text-[var(--text-main)] flex items-center gap-1.5">
              <Cloud className="w-4 h-4 tone-brand shrink-0" />
              <span>Google 帳號雲端備份與跨裝置還原（選用）</span>
            </div>
            <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
              登入 Google 帳號將所有命盤、占卜與活盤備份至個人 Google Drive 隱藏空間，換裝置隨時一鍵還原。
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenCloudAccount}
            className="min-h-[40px] px-3.5 py-1.5 rounded-xl btn-imperial text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer shrink-0 btn-tactile"
          >
            <Cloud className="w-3.5 h-3.5" />
            <span>開啟雲端備份中心</span>
          </button>
        </div>
      )}

      {/* Transfer & Export Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <button
          type="button"
          onClick={handleExportVault}
          className="studio-step-card rounded-2xl p-3.5 text-left space-y-1.5 hover:border-[var(--accent-jade)] cursor-pointer transition-colors"
        >
          <div className="w-8 h-8 rounded-xl pill-jade flex items-center justify-center">
            <Download className="w-4 h-4" />
          </div>
          <div className="font-semibold text-xs">匯出完整備份 (.json)</div>
          <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
            打包所有收藏命造、備註與占卜紀錄，附 FNV-1a 完整性校驗碼。
          </p>
        </button>

        <button
          type="button"
          onClick={() => importInputRef.current?.click()}
          className="studio-step-card rounded-2xl p-3.5 text-left space-y-1.5 hover:border-[var(--accent-cyan)] cursor-pointer transition-colors"
        >
          <div className="w-8 h-8 rounded-xl pill-indigo flex items-center justify-center">
            <Upload className="w-4 h-4" />
          </div>
          <div className="font-semibold text-xs">跨裝置合併匯入</div>
          <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
            選擇先前匯出的 `.json` 備份檔，安全合併還原至本機。
          </p>
        </button>

        <button
          type="button"
          onClick={handleExportJournal}
          className="studio-step-card rounded-2xl p-3.5 text-left space-y-1.5 hover:border-[var(--accent-gold)] cursor-pointer transition-colors"
        >
          <div className="w-8 h-8 rounded-xl pill-gold flex items-center justify-center">
            <FileText className="w-4 h-4" />
          </div>
          <div className="font-semibold text-xs">匯出覺察日誌 (.md)</div>
          <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
            將塔羅、盧恩、六爻與問事紀錄整理為 Markdown 收藏於 Notion。
          </p>
        </button>
      </div>

      <input
        ref={importInputRef}
        type="file"
        accept="application/json,.json"
        onChange={handleImportFile}
        className="hidden"
      />

      {/* Safe 2-Step Danger Zone */}
      {hasSavedMemory && onClearMemory && (
        <div className="rounded-2xl p-3.5 border border-[var(--accent-cinnabar)]/28 bg-[var(--accent-cinnabar-bg)] flex flex-wrap items-center justify-between gap-2.5">
          <div>
            <div className="font-semibold tone-cinnabar text-xs">重設並清除本機所有記憶</div>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              將清空此瀏覽器內的收藏命造與歷史紀錄（建議先下載備份檔）。
            </p>
          </div>
          {confirmClearAll ? (
            <button
              type="button"
              onClick={() => {
                onClearMemory();
                setConfirmClearAll(false);
                onResetToCreateTab();
              }}
              className="px-3 py-1.5 rounded-xl bg-[var(--accent-cinnabar)] text-white font-bold cursor-pointer"
            >
              確認全部清除
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmClearAll(true)}
              className="px-3 py-1.5 rounded-xl surface-card border border-[var(--accent-cinnabar)]/40 tone-cinnabar font-bold cursor-pointer hover:opacity-90"
            >
              清除本機記憶
            </button>
          )}
        </div>
      )}
    </div>
  );
}
