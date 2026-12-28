"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, CloudOff, ShieldAlert, Trash2 } from "lucide-react";
import { clearAllMingliMemory } from "@/lib/storage";

/**
 * Self-Service Local + Optional Google Cloud Data Eraser
 * (Apple Guideline 5.1.1(v) & Google Play Account/Data Deletion Policy)
 * Safe 2-step confirmation that purges all localStorage (`mingli_*`, `genshu_*`),
 * IndexedDB stores, and—when signed in—deletes the Google Drive appDataFolder backup & revokes session.
 */
export function LocalDataEraserCard() {
  const [confirming, setConfirming] = useState(false);
  const [clearedAt, setClearedAt] = useState<string | null>(null);
  const [cloudUserEmail, setCloudUserEmail] = useState<string | null>(null);
  const [confirmCloud, setConfirmCloud] = useState(false);
  const [cloudBusy, setCloudBusy] = useState(false);
  const [cloudClearedMsg, setCloudClearedMsg] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/auth/session", { cache: "no-store", signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!controller.signal.aborted && data?.authenticated && data?.user?.email) {
          setCloudUserEmail(String(data.user.email));
        }
      })
      .catch(() => {});
    return () => {
      controller.abort();
    };
  }, []);

  const handleConfirmErase = () => {
    clearAllMingliMemory();
    setConfirming(false);
    setClearedAt(
      new Date().toLocaleTimeString("zh-TW", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    );
  };

  const handleConfirmCloudErase = async () => {
    setCloudBusy(true);
    try {
      const res = await fetch("/api/cloud/backup?disconnect=1", { method: "DELETE" });
      const data = await res.json();
      if (res.ok && data.ok) {
        setCloudUserEmail(null);
        setConfirmCloud(false);
        setCloudClearedMsg(
          data.message || "已永久刪除 Google 雲端備份並中斷帳號連結。"
        );
      } else {
        setCloudClearedMsg(data?.error || "刪除雲端備份時發生異常，請稍後再試。");
      }
    } catch {
      setCloudClearedMsg("連線異常，無法刪除雲端備份，請稍後再試。");
    } finally {
      setCloudBusy(false);
    }
  };

  return (
    <div className="surface-elevated rounded-xl p-4 sm:p-5 border border-[var(--border-strong)]/70 space-y-4">
      <div className="space-y-3">
        <div className="space-y-1 min-w-0">
          <div className="text-xs sm:text-sm font-serif-editorial font-semibold text-[var(--text-main)] flex items-center gap-1.5">
            <Trash2 className="w-4 h-4 tone-cinnabar shrink-0" />
            <span>本機資料自助清除工具（立即永久生效）</span>
          </div>
          <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8] max-w-[62ch]">
            此操作將立即清空您目前瀏覽器／裝置內儲存的所有生辰命造、親友檔案清單、塔羅／盧恩／六爻日誌、活盤紀錄與介面設定，且無法復原。
          </p>
        </div>

        {clearedAt ? (
          <div
            role="status"
            className="rounded-lg px-3.5 py-2.5 pill-jade text-xs font-medium flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>已於 {clearedAt} 永久清除此裝置內所有本機命盤與個人紀錄。</span>
          </div>
        ) : confirming ? (
          <div className="rounded-lg p-3 reading-well border border-[var(--accent-cinnabar)]/40 space-y-2.5">
            <div className="text-xs font-semibold tone-cinnabar flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>請再次確認：清除後所有本機收藏與占卜紀錄將無法復原</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleConfirmErase}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-[var(--accent-cinnabar)] text-[#f7f3eb] text-xs font-semibold cursor-pointer touch-manipulation btn-tactile"
              >
                確認永久清除全部本機資料
              </button>
              <button
                type="button"
                onClick={() => setConfirming(false)}
                className="min-h-[40px] px-4 py-2 rounded-xl surface-card border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] cursor-pointer touch-manipulation btn-tactile"
              >
                取消
              </button>
            </div>
          </div>
        ) : (
          <div>
            <button
              type="button"
              onClick={() => setConfirming(true)}
              className="min-h-[40px] px-4 py-2 rounded-xl surface-card border border-[var(--accent-cinnabar)]/50 hover:border-[var(--accent-cinnabar)] text-xs font-semibold tone-cinnabar inline-flex items-center gap-1.5 cursor-pointer touch-manipulation btn-tactile"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>一鍵清除本機所有資料</span>
            </button>
          </div>
        )}
      </div>

      {/* Optional Google Cloud Backup & Account Disconnect Deletion (shown when signed in or completed) */}
      {(cloudUserEmail || cloudClearedMsg) && (
        <div className="pt-3.5 border-t border-[var(--border-subtle)] space-y-2.5">
          <div className="text-xs sm:text-sm font-serif-editorial font-semibold text-[var(--text-main)] flex items-center gap-1.5">
            <CloudOff className="w-4 h-4 tone-cinnabar shrink-0" />
            <span>已連結 Google 帳號與雲端備份刪除</span>
          </div>
          {cloudClearedMsg ? (
            <div
              role="status"
              className="rounded-lg px-3.5 py-2.5 pill-jade text-xs font-medium flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{cloudClearedMsg}</span>
            </div>
          ) : (
            <>
              <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">
                目前登入帳號：<span className="font-mono text-[var(--text-main)]">{cloudUserEmail}</span>。您可立即永久刪除 Google Drive 專屬隱藏空間中的備份檔，並撤銷帳號授權與登出。
              </p>
              {confirmCloud ? (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={cloudBusy}
                    onClick={() => void handleConfirmCloudErase()}
                    className="min-h-[40px] px-4 py-2 rounded-xl bg-[var(--accent-cinnabar)] text-[#f7f3eb] text-xs font-semibold cursor-pointer touch-manipulation btn-tactile"
                  >
                    {cloudBusy ? "刪除中…" : "確認永久刪除雲端備份並登出"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmCloud(false)}
                    className="min-h-[40px] px-4 py-2 rounded-xl surface-card border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-secondary)] cursor-pointer"
                  >
                    取消
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmCloud(true)}
                  className="min-h-[40px] px-4 py-2 rounded-xl surface-card border border-[var(--accent-cinnabar)]/50 hover:border-[var(--accent-cinnabar)] text-xs font-semibold tone-cinnabar inline-flex items-center gap-1.5 cursor-pointer touch-manipulation btn-tactile"
                >
                  <CloudOff className="w-3.5 h-3.5" />
                  <span>刪除 Google 雲端備份並中斷連結</span>
                </button>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
