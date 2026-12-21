"use client";

import React, { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import {
  renderDestinyShareCardDataUrl,
  type ShareCardTheme,
} from "@/lib/renderers/shareCardRenderer";
import { AppDialog } from "@/components/common/AppDialog";
import { Download, EyeOff, Moon, Share2, Sparkles, Sun } from "lucide-react";

export function DestinyShareCardModal({
  open,
  onOpenChange,
  analysis,
  userName,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  analysis: UnifiedAnalysisResponse;
  userName?: string;
}) {
  const [theme, setTheme] = useState<ShareCardTheme>("obsidian");
  const [anonymous, setAnonymous] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const shareAbortRef = useRef<AbortController | null>(null);
  useEffect(() => () => shareAbortRef.current?.abort(), []);

  useEffect(() => {
    if (!open) return;
    try {
      const url = renderDestinyShareCardDataUrl(analysis, {
        theme,
        anonymous,
        userName,
      });
      setPreviewUrl(url);
    } catch {
      toast.error("生成分享卡失敗，請稍後重試");
    }
  }, [open, analysis, theme, anonymous, userName]);

  const handleDownload = () => {
    if (!previewUrl) return;
    const link = document.createElement("a");
    link.href = previewUrl;
    link.download = `genshu-quote-${theme}-${analysis.meta.targetYear}.png`;
    link.click();
    toast.success("已下載高解析命格金句分享卡 PNG");
  };

  const handleNativeShare = async () => {
    if (!previewUrl) return;
    shareAbortRef.current?.abort();
    const controller = new AbortController();
    shareAbortRef.current = controller;
    try {
      const res = await fetch(previewUrl, { signal: controller.signal });
      const blob = await res.blob();
      const file = new File([blob], `genshu-card-${analysis.meta.targetYear}.png`, {
        type: "image/png",
      });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: "GENSHU · 玄樞｜東西十脈命格金句卡",
          text: "我的十脈命格金句卡（GENSHU · 玄樞）",
          files: [file],
        });
        return;
      }
      handleDownload();
    } catch {
      // User cancelled share sheet
    }
  };

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      title="生成命格金句分享卡"
      description="僅輸出精華金句與核心標籤（保護完整報告隱私），支援一鍵存圖或分享至社群限動"
      icon={<Sparkles className="w-4 h-4" />}
      maxWidthClass="sm:max-w-lg"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex p-1 rounded-[3px] surface-elevated border border-[var(--border-subtle)] gap-1 flex-wrap">
            <button
              type="button"
              onClick={() => setTheme("celadon")}
              className={`px-2.5 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
                theme === "celadon"
                  ? "bg-[#3a6d66] text-[#f8f5ee] border border-[#3a6d66]"
                  : "text-[var(--text-muted)]"
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#3a6d66] border border-white/40" aria-hidden="true" />
              青瓷底
            </button>
            <button
              type="button"
              onClick={() => setTheme("parchment")}
              className={`px-2.5 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
                theme === "parchment"
                  ? "surface-card text-[var(--text-main)] border border-[var(--border-strong)]"
                  : "text-[var(--text-muted)]"
              }`}
            >
              <Sun className="w-3.5 h-3.5 tone-brand" />
              白底宣紙
            </button>
            <button
              type="button"
              onClick={() => setTheme("obsidian")}
              className={`px-2.5 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
                theme === "obsidian"
                  ? "bg-[#161513] text-[var(--gold-on-dark)] border border-[var(--gold-on-dark)]/40"
                  : "text-[var(--text-muted)]"
              }`}
            >
              <Moon className="w-3.5 h-3.5 text-[var(--gold-on-dark)]" />
              黑底鎏金
            </button>
          </div>

          <button
            type="button"
            onClick={() => setAnonymous((v) => !v)}
            className={`px-3 py-1.5 rounded-[3px] text-xs font-bold flex items-center gap-1.5 cursor-pointer border transition-colors ${
              anonymous
                ? "pill-jade border-transparent"
                : "surface-elevated border-[var(--border-subtle)] text-[var(--text-muted)]"
            }`}
          >
            <EyeOff className="w-3.5 h-3.5" />
            {anonymous ? "已隱藏姓名" : "匿名保護"}
          </button>
        </div>

        <div className="relative antique-frame archival-corner-frame rounded-[3px] overflow-hidden flex items-center justify-center p-3">
          <div className="song-hero-glaze" aria-hidden="true" />
          {previewUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={previewUrl}
              alt="GENSHU · 玄樞命格金句分享卡預覽"
              className="w-full max-w-[340px] rounded-[4px] border border-[var(--border-subtle)]" loading="lazy" decoding="async" />
          ) : (
            <div className="h-[360px] flex items-center justify-center text-xs text-[var(--text-muted)]">
              正在繪製高解析卡片…
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleDownload}
            className="min-h-[44px] rounded-[3px] surface-card border border-[var(--border-strong)] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
          >
            <Download className="w-4 h-4 tone-gold" />
            下載 PNG 圖檔
          </button>
          <button
            type="button"
            onClick={handleNativeShare}
            className="min-h-[44px] rounded-[3px] btn-imperial text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
          >
            <Share2 className="w-4 h-4" />
            立即分享卡片
          </button>
        </div>
      </div>
    </AppDialog>
  );
}
