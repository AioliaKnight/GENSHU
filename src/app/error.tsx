"use client";

import React, { useEffect } from "react";
import { AlertTriangle, RefreshCw, RotateCcw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Keep client error diagnostics concise for production debugging
    console.error("[MingLi Studio Runtime Error]", error?.message || error);
  }, [error]);

  const handleHardReload = () => {
    if (typeof window !== "undefined") {
      window.location.href = "/";
    }
  };

  return (
    <div className="min-h-[75dvh] flex items-center justify-center p-4 sm:p-6">
      <div className="surface-card rounded-2xl border border-[var(--border-subtle)] max-w-md w-full p-6 sm:p-7 space-y-4 text-center">
        <div className="w-12 h-12 rounded-2xl bg-[var(--accent-cinnabar-bg)] tone-cinnabar border border-[var(--accent-cinnabar)]/30 flex items-center justify-center mx-auto">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <div className="space-y-1.5">
          <h1 className="text-lg font-extrabold text-[var(--text-main)]">
            排盤畫面暫時中斷
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
            系統在渲染這個模組時遇到未預期狀況。您的本機命造與占卜紀錄皆安全保存，點擊下方即可重新載入。
          </p>
        </div>
        {error?.digest && (
          <div className="text-[11px] font-mono text-[var(--text-muted)] surface-elevated rounded-lg px-3 py-1.5 border border-[var(--border-subtle)]">
            錯誤碼：{error.digest}
          </div>
        )}
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl btn-imperial text-xs sm:text-sm font-bold cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            重新推演此頁
          </button>
          <button
            type="button"
            onClick={handleHardReload}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs sm:text-sm font-semibold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            返回原廠總論
          </button>
        </div>
      </div>
    </div>
  );
}
