"use client";

import React, { useState } from "react";
import { Check, Copy, Printer, Share2 } from "lucide-react";

/**
 * 結果頁分享入口（第三期）：印卡＋原生分享＋複製結論。
 * 結論文案由呼叫端傳入既有輸出，本元件不產生判讀、不碰引擎。
 */
export function ResultShareBar({
  title,
  conclusion,
  onPrintCard,
}: {
  title: string;
  conclusion: string;
  onPrintCard?: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const text = conclusion.trim();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${title}\n${text}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const share = async () => {
    const url = typeof window !== "undefined" ? window.location.href : undefined;
    if (typeof navigator !== "undefined" && "share" in navigator) {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch {
        return; // 使用者取消即靜默
      }
    }
    await copy();
  };

  const printCard = () => {
    if (onPrintCard) onPrintCard();
    else if (typeof window !== "undefined") window.print();
  };

  const btn =
    "min-h-[40px] px-3 py-1.5 rounded-[3px] text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:border-[var(--accent-brand)]/50 transition-colors";

  return (
    <div className="result-share-bar flex flex-wrap items-center gap-2 pt-3" aria-label="分享這份結果">
      <span className="exhibit-caption mr-1">分享</span>
      <button type="button" className={btn} onClick={printCard}>
        <Printer className="w-3.5 h-3.5 tone-brand" aria-hidden="true" />
        印卡
      </button>
      <button type="button" className={btn} onClick={share}>
        <Share2 className="w-3.5 h-3.5 tone-brand" aria-hidden="true" />
        分享
      </button>
      <button type="button" className={btn} onClick={copy} aria-live="polite">
        {copied ? (
          <Check className="w-3.5 h-3.5 tone-brand" aria-hidden="true" />
        ) : (
          <Copy className="w-3.5 h-3.5 tone-brand" aria-hidden="true" />
        )}
        {copied ? "已複製結論" : "複製結論"}
      </button>
    </div>
  );
}
