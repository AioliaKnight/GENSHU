"use client";

import React, { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

/**
 * GENSHU · 玄樞 — 漸進式展開抽屜元件（Progressive Disclosure Drawer, v11.4）
 *
 * 將進階詳解、明細表格或次要長篇內容收斂於宣紙摺頁卡片內，
 * 讓主視覺維持高留白與低認知負荷，同時讓需要深讀的使用者與專業工作者一鍵展開全部細節。
 */
export function ProgressiveDrawer({
  title,
  subtitle,
  badge,
  icon,
  defaultOpen = false,
  syncOpen,
  children,
  className = "",
}: {
  title: string;
  subtitle?: string;
  badge?: string;
  icon?: React.ReactNode;
  defaultOpen?: boolean;
  /** Optional external signal (e.g. switching to Pro lens) that updates open state when changed. */
  syncOpen?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState<boolean>(syncOpen ?? defaultOpen);

  useEffect(() => {
    if (typeof syncOpen === "boolean") {
      setOpen(syncOpen);
    }
  }, [syncOpen]);

  return (
    <div
      className={`rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 transition-colors ${
        open ? "border-[var(--border-strong)]/70" : "hover:border-[var(--accent-brand)]/45"
      } ${className}`}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 cursor-pointer select-none"
      >
        <div className="min-w-0 flex items-start gap-2.5">
          {icon && <span className="mt-0.5 shrink-0">{icon}</span>}
          <div className="min-w-0 space-y-0.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-serif-editorial text-xs sm:text-[13.5px] font-semibold text-[var(--text-main)]">
                {title}
              </span>
              {badge && (
                <span className="text-xs font-serif-editorial font-semibold tracking-[0.04em] px-2 py-0.5 rounded-[5px] surface-card border border-[var(--border-subtle)] text-[var(--text-secondary)] whitespace-nowrap shrink-0 leading-snug">
                  {badge}
                </span>
              )}
            </div>
            {subtitle && !open && (
              <p className="text-[11.5px] text-[var(--text-muted)] truncate max-w-full">
                {subtitle}
              </p>
            )}
          </div>
        </div>
        <span className="inline-flex items-center gap-1 text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)] shrink-0">
          <span className="hidden sm:inline">{open ? "收合" : "展開"}</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${
              open ? "rotate-180 tone-brand" : ""
            }`}
          />
        </span>
      </button>

      {open && (
        <div className="px-4 pb-4 pt-3 border-t border-[var(--border-subtle)]/80 space-y-3">
          {children}
        </div>
      )}
    </div>
  );
}
