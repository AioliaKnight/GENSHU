"use client";

import React, { useMemo, useState } from "react";
import { AppDialog } from "@/components/common/AppDialog";
import { TermExplain } from "@/components/common/TermExplain";
import { extractMatchingPlainTerms, PLAIN_TERM_DICTIONARY } from "@/lib/plainGuides";
import {
  AlertCircle,
  BookMarked,
  BookOpen,
  ChevronRight,
  Compass,
  HelpCircle,
  Sparkles,
} from "lucide-react";

interface InfoExplainerProps {
  title: string;
  summary: string;
  details: string[];
  /** Optional warm everyday analogy explaining this module in 15 seconds */
  analogy?: string;
  /** Optional anti-fatalism / common beginner misconception reminder */
  avoidPitfall?: string;
  /** Optional curated PLAIN_TERM_DICTIONARY keys to show as clickable chips */
  keyTerms?: string[];
  /** Compact button style (for embedding directly inside headers/mastheads) */
  compact?: boolean;
  /** Optional custom trigger button label (defaults to "白話導覽") */
  label?: string;
  /** Optional callback to open the full ⌘K GlossaryModal */
  onOpenGlossary?: () => void;
  defaultOpen?: boolean;
}

/**
 * Interactive Plain-Language Guide & Jargon Cheat Sheet backed by Radix AppDialog.
 * - Surfaces a serene 1-line plain-language orientation strip (zero clutter above charts)
 * - Auto-extracts clickable <TermExplain variant="chip" /> pills so beginners can tap any jargon inside the guide
 */
export function InfoExplainer({
  title,
  summary,
  details,
  analogy,
  avoidPitfall,
  keyTerms,
  compact = false,
  label = "白話導覽",
  onOpenGlossary,
}: InfoExplainerProps) {
  const [open, setOpen] = useState(false);

  const resolvedTerms = useMemo(() => {
    const explicit = (keyTerms || []).filter((k) => Boolean(PLAIN_TERM_DICTIONARY[k]));
    if (explicit.length > 0) return explicit;
    return extractMatchingPlainTerms(`${title} ${summary} ${details.join(" ")}`, 5);
  }, [keyTerms, title, summary, details]);

  return (
    <>
      {compact ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="px-2.5 py-1.5 rounded-md btn-secondary text-[length:var(--type-meta)] font-semibold inline-flex items-center gap-1.5 cursor-pointer active:scale-95 transition-colors no-print shrink-0"
          title={title}
        >
          <BookOpen className="w-3.5 h-3.5 tone-brand shrink-0" />
          <span>{label}</span>
        </button>
      ) : (
        <div className="no-print">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="w-full text-left bg-[var(--bg-card)]/80 hover:bg-[var(--bg-card)] rounded-lg px-4 py-2.5 border border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/40 flex items-center justify-between gap-3 cursor-pointer transition-colors group"
            title={title}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="tag-slip wuxing-wood text-xs shrink-0">
                <BookOpen className="w-3 h-3" />
                白話導覽
              </span>
              <span className="text-xs text-[var(--text-muted)] group-hover:text-[var(--text-main)] truncate transition-colors">
                {summary}
              </span>
            </div>
            <span className="text-[length:var(--type-meta)] font-semibold tone-brand inline-flex items-center gap-0.5 shrink-0">
              <span className="hidden sm:inline">白話速讀</span>
              <span className="sm:hidden">詳解</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      )}

      <AppDialog
        open={open}
        onOpenChange={setOpen}
        title={title}
        description="典籍出處與現代解讀"
        icon={<Sparkles className="w-4 h-4" />}
        maxWidthClass="sm:max-w-xl"
      >
        <div className="p-5 space-y-4 text-[13px] sm:text-[13px] leading-[1.8]">
          {/* Core Summary / Everyday Analogy */}
          <div className="editorial-callout callout-gold space-y-1.5">
            <div className="text-[length:var(--type-meta)] font-semibold tone-gold flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              {analogy ? "一句話白話比喻" : "本頁核心概念"}
            </div>
            <p className="font-medium text-[var(--text-main)] leading-relaxed">
              {analogy || summary}
            </p>
            {analogy && summary && analogy !== summary && (
              <p className="text-xs text-[var(--text-muted)] pt-1 border-t border-[var(--border-subtle)]/60">
                {summary}
              </p>
            )}
          </div>

          {/* Numbered Beginner Reading Steps */}
          <div className="space-y-2">
            <div className="text-[length:var(--type-meta)] font-semibold tracking-wider tone-gold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              新手三步看盤重點
            </div>
            <div className="space-y-2">
              {details.map((line, i) => (
                <div
                  key={i}
                  className="studio-step-card flex items-start gap-2.5 rounded-xl px-3.5 py-2.5"
                >
                  <span className="w-6 h-6 rounded-md bg-[var(--accent-brand-bg)] tone-brand border border-[var(--accent-brand)]/25 font-mono text-[length:var(--type-meta)] font-semibold flex items-center justify-center shrink-0 mt-0.5">
                    0{i + 1}
                  </span>
                  <p className="text-[var(--text-main)]/92 leading-relaxed">{line}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Anti-Fatalism / Common Misconception Guardrail */}
          {avoidPitfall && (
            <div className="editorial-callout callout-cinnabar space-y-1">
              <div className="text-[length:var(--type-meta)] font-semibold tone-cinnabar flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5" />
                新手最常見誤區（防踩雷提醒）
              </div>
              <p className="text-[13px] text-[var(--text-main)]/92 leading-[1.8]">{avoidPitfall}</p>
            </div>
          )}

          {/* Clickable Interactive Jargon Chips */}
          {resolvedTerms.length > 0 && (
            <div className="surface-elevated rounded-xl p-3.5 space-y-2 border border-[var(--border-subtle)]">
              <div className="text-[length:var(--type-meta)] font-semibold tone-indigo flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5" />
                本頁關鍵術語（點擊任一詞彙立即白話翻譯）
              </div>
              <div className="flex flex-wrap gap-1.5">
                {resolvedTerms.map((termKey) => (
                  <TermExplain key={termKey} term={termKey} variant="chip" />
                ))}
              </div>
            </div>
          )}

          {/* Footer Actions */}
          <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
            {onOpenGlossary ? (
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenGlossary();
                }}
                className="px-3.5 py-2 rounded-lg btn-secondary text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <BookMarked className="w-3.5 h-3.5 tone-brand" />
                打開完整典籍百科 (⌘K)
              </button>
            ) : (
              <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                頁面內所有帶虛線底線的詞彙皆可直接點擊翻譯
              </span>
            )}
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="min-h-[40px] px-5 py-1.5 rounded-lg btn-imperial text-xs font-semibold cursor-pointer active:scale-95 ml-auto"
            >
              了解，繼續看盤
            </button>
          </div>
        </div>
      </AppDialog>
    </>
  );
}
