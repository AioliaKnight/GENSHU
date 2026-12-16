"use client";

import React, { useEffect, useState } from "react";
import { BookOpen, Layers, SlidersHorizontal } from "lucide-react";

/**
 * GENSHU · 玄樞 — 雙軌閱讀視角切換系統（v11.2）
 * - narrative（生活敘事）：為一般使用者放大白話故事感、生活情境與具體建議，收起專業代碼雜訊
 * - both（雙軌全覽）：同時呈現深度敘事與專業訊號核帳
 * - pro（專業訊號）：為命理師／專業工作者置頂呈現精準參數、規則代碼、離散度與原局觸發訊號
 */

export type ReadingLensMode = "narrative" | "both" | "pro";

const STORAGE_KEY = "genshu_reading_lens_v1";
const SYNC_EVENT = "genshu:reading-lens-change";

export function useReadingLens(defaultMode: ReadingLensMode = "both") {
  const [lens, setLensState] = useState<ReadingLensMode>(defaultMode);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as ReadingLensMode | null;
      if (saved === "narrative" || saved === "both" || saved === "pro") {
        setLensState(saved);
      }
    } catch {
      // ignore storage errors
    }

    const onSync = (ev: Event) => {
      const next = (ev as CustomEvent<ReadingLensMode>).detail;
      if (next === "narrative" || next === "both" || next === "pro") {
        setLensState(next);
      }
    };
    window.addEventListener(SYNC_EVENT, onSync);
    return () => window.removeEventListener(SYNC_EVENT, onSync);
  }, []);

  const setLens = (next: ReadingLensMode) => {
    setLensState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      window.dispatchEvent(new CustomEvent<ReadingLensMode>(SYNC_EVENT, { detail: next }));
    } catch {
      // ignore storage errors
    }
  };

  return {
    lens,
    setLens,
    showNarrative: lens === "narrative" || lens === "both",
    showProSignals: lens === "pro" || lens === "both",
    isProFocus: lens === "pro",
    isNarrativeFocus: lens === "narrative",
  };
}

const OPTIONS: {
  id: ReadingLensMode;
  label: string;
  shortDesc: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "narrative", label: "生活敘事", shortDesc: "白話故事・日常建議", Icon: BookOpen },
  { id: "both", label: "雙軌全覽", shortDesc: "敘事與訊號並陳", Icon: Layers },
  { id: "pro", label: "專業核帳", shortDesc: "盤面原典・量化對照", Icon: SlidersHorizontal },
];

export function ReadingLensToggle({
  lens,
  onChange,
  compact = false,
}: {
  lens: ReadingLensMode;
  onChange: (next: ReadingLensMode) => void;
  compact?: boolean;
}) {
  return (
    <div
      role="group"
      aria-label="閱讀視角切換（生活敘事／雙軌全覽／專業核帳）"
      className="inline-flex items-center rounded-lg segmented-track p-0.5 border border-[var(--border-subtle)] text-xs"
    >
      {OPTIONS.map(({ id, label, shortDesc, Icon }) => {
        const active = lens === id;
        return (
          <button
            key={id}
            type="button"
            title={`${label}：${shortDesc}`}
            aria-pressed={active}
            onClick={() => onChange(id)}
            className={`inline-flex items-center gap-1.5 rounded-md font-semibold transition-all cursor-pointer touch-manipulation active:scale-[0.97] whitespace-nowrap ${
              compact ? "min-h-[38px] sm:min-h-0 px-2.5 py-1.5 sm:py-1 text-[11px]" : "min-h-[42px] sm:min-h-0 px-3 py-2 sm:py-1.5 text-xs"
            } ${
              active
                ? "surface-card text-[var(--text-main)] shadow-xs border border-[var(--accent-brand)]/35"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)] border border-transparent"
            }`}
          >
            <Icon className={`w-3.5 h-3.5 shrink-0 ${active ? "tone-brand" : "opacity-70"}`} />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
