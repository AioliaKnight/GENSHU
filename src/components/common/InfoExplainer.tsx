"use client";

import React, { useState } from "react";
import { AppDialog } from "@/components/common/AppDialog";
import { BookOpen, Sparkles } from "lucide-react";

interface InfoExplainerProps {
  title: string;
  summary: string;
  details: string[];
  defaultOpen?: boolean;
}

/**
 * Ultra-lightweight inline guide trigger backed by Radix AppDialog.
 * Zero extra box clutter above charts while keeping full plain-language guides 1 tap away.
 */
export function InfoExplainer({ title, summary, details }: InfoExplainerProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="flex items-center justify-end no-print -mt-1">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="text-[11.5px] px-2.5 py-1 rounded-full text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-elevated)] font-medium cursor-pointer active:scale-95 inline-flex items-center gap-1.5 transition-colors"
          title={title}
        >
          <BookOpen className="w-3.5 h-3.5 tone-gold shrink-0" />
          <span>看不懂術語？點看白話導覽</span>
        </button>
      </div>

      <AppDialog
        open={open}
        onOpenChange={setOpen}
        title={title}
        description="典籍原義 × 現代白話解讀要訣"
        icon={<Sparkles className="w-4 h-4" />}
        maxWidthClass="sm:max-w-lg"
      >
        <div className="p-5 space-y-3.5 text-sm leading-[1.8]">
          <p className="font-medium text-[var(--text-main)] surface-elevated rounded-xl p-3.5 border-l-3 border-[var(--accent-gold)]">
            {summary}
          </p>

          <div className="space-y-2">
            <div className="text-xs font-bold tracking-wider tone-gold">
              ▸ 核心看盤重點
            </div>
            {details.map((line, i) => (
              <div
                key={i}
                className="flex items-start gap-2.5 surface-card rounded-xl px-3.5 py-2.5 border border-[var(--border-subtle)]/70"
              >
                <span className="font-mono text-xs font-bold tone-cinnabar mt-0.5 shrink-0">
                  0{i + 1}
                </span>
                <p className="text-[var(--text-main)]/92">{line}</p>
              </div>
            ))}
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="min-h-[38px] px-5 py-1.5 rounded-xl btn-imperial text-xs font-bold cursor-pointer active:scale-95"
            >
              了解，繼續看盤
            </button>
          </div>
        </div>
      </AppDialog>
    </>
  );
}
