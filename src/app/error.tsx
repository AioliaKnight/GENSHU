"use client";

import React, { useEffect } from "react";
import { BrandLockup, CelestialArchivalBackdrop, SongColophonRule } from "@/components/common/BrandEmblem";
import { RefreshCw, RotateCcw } from "lucide-react";
import { pickWarmCopy } from "@/lib/warmCopyBank";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Keep client error diagnostics concise for production debugging
    console.error("[GENSHU Runtime Error]", error?.message || error);
  }, [error]);

  const handleHardReload = () => {
    if (typeof window !== "undefined") {
      window.location.href = "/home";
    }
  };

  return (
    <div className="min-h-[75dvh] flex items-center justify-center p-4 sm:p-6">
      <div className="relative antique-frame archival-corner-frame rounded-xl max-w-md w-full p-6 sm:p-8 space-y-4 text-center overflow-hidden">
        <div className="song-hero-glaze" aria-hidden="true" />
        <CelestialArchivalBackdrop align="center" />
        <div className="relative z-10 space-y-4">
          <div className="flex justify-center">
            <BrandLockup size="md" variant="gold" layout="stacked" />
          </div>
          <div className="space-y-1.5">
            <div className="editorial-eyebrow">RECOVERY BOUNDARY</div>
            <h1 className="font-serif-editorial text-lg sm:text-xl font-bold tracking-[0.05em] text-[var(--text-main)]">
              畫面先停一停
            </h1>
            <p className="text-[13px] sm:text-sm text-[var(--text-muted)] leading-[1.8]">
              {pickWarmCopy("errorRecovery", 1)}
            </p>
          </div>
          {error?.digest && (
            <div className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)] surface-elevated rounded-lg px-3 py-1.5 border border-[var(--border-subtle)]">
              錯誤碼：{error.digest}
            </div>
          )}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl btn-imperial text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              重新推演此頁
            </button>
            <button
              type="button"
              onClick={handleHardReload}
              className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              返回 APP 首頁
            </button>
          </div>
          <div className="pt-2">
            <SongColophonRule caption="GENSHU | 玄樞 · 本機命造資料安全無虞" />
          </div>
        </div>
      </div>
    </div>
  );
}
