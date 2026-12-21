"use client";

import React, { useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";

/**
 * 結果結尾的安靜分享列：原生分享＋複製結論。
 * 沒有真正印卡功能的頁面不放印卡按鈕（半成品不如刪除）；
 * 只放在結果結尾，不插在內容中間。
 */
export function ResultShareBar({
  title,
  conclusion,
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


  const btn =
    "min-h-[40px] px-4 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer text-[var(--text-muted)] hover:text-[var(--text-main)] transition-colors";

  return (
    <div className="result-share-bar flex flex-wrap items-center gap-1 border-t border-[var(--border-subtle)] pt-4 mt-2" aria-label="分享這份結果">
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
