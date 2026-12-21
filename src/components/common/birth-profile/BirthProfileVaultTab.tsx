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
    toast.success("已匯出備份");
  };

  const handleExportJournal = async () => {
    const md = await exportDivinationJournalMarkdown();
    triggerFileDownload(
      `mingli-divination-journal-${new Date().toISOString().slice(0, 10)}.md`,
      md,
      "text/markdown;charset=utf-8"
    );
    toast.success("已匯出占卜日誌");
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
      <div className="antique-frame rounded-[3px] p-4 space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div>
            <h4 className="font-serif-editorial font-bold text-sm flex items-center gap-1.5 tone-jade">
              <ShieldCheck className="w-4 h-4" />
              只留本機
            </h4>
            <p className="text-[11.5px] text-[var(--text-muted)] mt-0.5 leading-relaxed">
              生辰、筆記與紀錄都只在你的裝置，不上傳。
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
              <div key={lbl} className="surface-elevated rounded-[3px] px-2 py-2 border border-[var(--border-subtle)]/70">
                <div className="text-[11.5px] text-[var(--text-muted)]">{lbl}</div>
                <div className="font-mono font-bold text-[12px] tone-gold mt-0.5">{val}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Optional Google Cloud Sync Entry */}
      {onOpenCloudAccount && (
        <div className="rounded-[3px] surface-elevated border border-[var(--accent-brand)]/35 p-3.5 flex flex-wrap items-center justify-between gap-2.5">
          <div className="space-y-0.5 min-w-0">
            <div className="font-bold text-xs text-[var(--text-main)] flex items-center gap-1.5">
              <Cloud className="w-4 h-4 tone-brand shrink-0" />
              <span>雲端備份（選用）</span>
            </div>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              登入 Google 備份到你的 Drive，換裝置可還原。
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenCloudAccount}
            className="min-h-[36px] px-3.5 py-1.5 rounded-[3px] btn-imperial text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0 btn-tactile"
          >
            <Cloud className="w-3.5 h-3.5" />
            <span>開啟備份</span>
          </button>
        </div>
      )}

      {/* Transfer & Export Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <button
          type="button"
          onClick={handleExportVault}
          className="studio-step-card rounded-[3px] p-3.5 text-left space-y-1.5 hover:border-[var(--accent-jade)] cursor-pointer transition-colors"
        >
          <div className="w-8 h-8 rounded-[3px] pill-jade flex items-center justify-center">
            <Download className="w-4 h-4" />
          </div>
          <div className="font-bold text-xs">匯出備份</div>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            打包收藏、備註與紀錄。
          </p>
        </button>

        <button
          type="button"
          onClick={() => importInputRef.current?.click()}
          className="studio-step-card rounded-[3px] p-3.5 text-left space-y-1.5 hover:border-[var(--accent-cyan)] cursor-pointer transition-colors"
        >
          <div className="w-8 h-8 rounded-[3px] pill-indigo flex items-center justify-center">
            <Upload className="w-4 h-4" />
          </div>
          <div className="font-bold text-xs">匯入備份</div>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            選擇先前的備份檔，合併還原。
          </p>
        </button>

        <button
          type="button"
          onClick={handleExportJournal}
          className="studio-step-card rounded-[3px] p-3.5 text-left space-y-1.5 hover:border-[var(--accent-gold)] cursor-pointer transition-colors"
        >
          <div className="w-8 h-8 rounded-[3px] pill-gold flex items-center justify-center">
            <FileText className="w-4 h-4" />
          </div>
          <div className="font-bold text-xs">匯出占卜日誌</div>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            整理成 Markdown，可收藏到 Notion。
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
        <div className="rounded-[3px] p-3.5 border border-[var(--accent-cinnabar)]/28 bg-[var(--accent-cinnabar-bg)] flex flex-wrap items-center justify-between gap-2.5">
          <div>
            <div className="font-bold tone-cinnabar text-xs">清除本機資料</div>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              將清空收藏與紀錄，建議先備份。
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
              className="px-3 py-1.5 rounded-[3px] bg-[var(--accent-cinnabar)] text-white font-bold cursor-pointer"
            >
              確認全部清除
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmClearAll(true)}
              className="px-3 py-1.5 rounded-[3px] surface-card border border-[var(--accent-cinnabar)]/40 tone-cinnabar font-bold cursor-pointer hover:opacity-90"
            >
              清除資料
            </button>
          )}
        </div>
      )}
    </div>
  );
}
