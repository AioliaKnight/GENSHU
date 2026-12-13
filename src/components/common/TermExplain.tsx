"use client";

import React from "react";
import * as Popover from "@radix-ui/react-popover";
import { PLAIN_TERM_DICTIONARY, type PlainTermEntry } from "@/lib/plainGuides";
import { BookOpen, HelpCircle, Lightbulb, Sparkles, X } from "lucide-react";

interface TermExplainProps {
  /** Key in PLAIN_TERM_DICTIONARY, or custom display label */
  term: string;
  /** Optional visible text override if different from dictionary key */
  label?: string;
  /** Optional inline custom entry if not in dictionary */
  customEntry?: PlainTermEntry;
  /** Visual trigger variant: dotted inline text (default) or clickable mineral chip */
  variant?: "inline" | "chip";
  className?: string;
}

/**
 * Accessible Radix UI Popover for instant inline "Classical Origin -> Plain Translation -> Action Tip" lookup.
 * Auto-flips away from viewport edges and layers safely above AppDialog (z-[120]).
 */
export function TermExplain({
  term,
  label,
  customEntry,
  variant = "inline",
  className = "",
}: TermExplainProps) {
  const entry = customEntry || PLAIN_TERM_DICTIONARY[term];
  if (!entry) {
    return <span className={className}>{label || term}</span>;
  }

  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        {variant === "chip" ? (
          <button
            type="button"
            onClick={(e) => e.stopPropagation()}
            title={`點擊查看「${entry.term}」原義與白話解釋`}
            className={`tag-slip pill-gold hover:border-[var(--accent-cinnabar)] hover:text-[var(--accent-cinnabar)] cursor-pointer transition-colors ${className}`}
          >
            <HelpCircle className="w-3 h-3 shrink-0" />
            <span>{label || term}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={(e) => e.stopPropagation()}
            title={`點擊查看「${entry.term}」原義與白話解釋`}
            className={`inline-flex items-center gap-0.5 border-b border-dashed border-[var(--accent-gold)]/75 hover:border-[var(--accent-cinnabar)] hover:text-[var(--accent-cinnabar)] cursor-pointer transition-colors align-baseline ${className}`}
          >
            <span>{label || term}</span>
            <HelpCircle className="w-3 h-3 opacity-70 shrink-0" />
          </button>
        )}
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Content
          sideOffset={8}
          collisionPadding={14}
          onClick={(e) => e.stopPropagation()}
          className="z-[120] w-[min(92vw,372px)] bg-[var(--bg-card)] text-[var(--text-main)] rounded-2xl border border-[var(--border-strong)] shadow-2xl overflow-hidden focus:outline-none animate-modal-fade"
        >
          {/* Mineral Top Accent Hairline */}
          <div className="h-[2.5px] w-full bg-gradient-to-r from-[var(--accent-cinnabar)] via-[var(--accent-gold)] to-[var(--accent-jade)]" />

          <div className="px-4 py-3 border-b border-[var(--border-subtle)] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="px-2 py-0.5 rounded seal-stamp text-[10px] font-bold shrink-0">
                {entry.category}
              </span>
              <h4 className="font-serif-editorial font-extrabold text-sm truncate">{entry.term}</h4>
            </div>
            <Popover.Close asChild>
              <button
                type="button"
                aria-label="關閉名詞白話解說"
                className="p-1 rounded-lg surface-elevated cursor-pointer hover:border-[var(--border-strong)] transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </Popover.Close>
          </div>

          <div className="p-4 space-y-2.5 text-xs leading-relaxed max-h-[65vh] overflow-y-auto">
            <div className="editorial-callout callout-gold !p-3 space-y-0.5">
              <div className="text-[10.5px] font-bold tone-gold flex items-center gap-1">
                <BookOpen className="w-3 h-3" />
                01 典籍原義
              </div>
              <p className="text-[var(--text-main)]/90 font-serif-editorial leading-relaxed">
                {entry.classicalOrigin}
              </p>
            </div>

            <div className="studio-step-card rounded-xl p-3 space-y-0.5">
              <div className="text-[10.5px] font-bold tone-cinnabar flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                02 一句話白話翻譯
              </div>
              <p className="text-[var(--text-main)] font-medium leading-relaxed">
                {entry.plainTranslation}
              </p>
            </div>

            <div className="editorial-callout callout-jade !p-3 space-y-0.5">
              <div className="text-[10.5px] font-bold tone-jade flex items-center gap-1">
                <Lightbulb className="w-3 h-3" />
                03 生活實戰怎麼用
              </div>
              <p className="text-[var(--text-main)]/92 leading-relaxed">{entry.practicalTip}</p>
            </div>
          </div>

          <div className="px-4 py-2 border-t border-[var(--border-subtle)]/70 surface-elevated/60 flex items-center justify-between text-[10px] text-[var(--text-muted)]">
            <span>典籍考證 × 現代白話即時對照</span>
            <span>點擊外部或 ESC 關閉</span>
          </div>
          <Popover.Arrow className="fill-[var(--bg-card)]" />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
