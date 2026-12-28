"use client";

import React, { useMemo, useState } from "react";
import { Check, Code2, Sparkles } from "lucide-react";
import { copyTextSafe } from "@/lib/clipboard";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import {
  buildAiPromptBundle,
  type AiExportScope,
} from "@/lib/engines/aiChartExportEngine";

export function AiChartExportCard({
  data,
  userName,
}: {
  data: UnifiedAnalysisResponse;
  userName?: string;
}) {
  const [scope, setScope] = useState<AiExportScope>("all");
  const [copied, setCopied] = useState(false);

  const bundle = useMemo(
    () => buildAiPromptBundle(data, userName || "緣主", scope),
    [data, userName, scope]
  );

  const handleCopy = async () => {
    const ok = await copyTextSafe(bundle.markdownPrompt);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section className="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5 border border-[var(--border-subtle)]">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <Code2 className="w-4 h-4 tone-gold" />
            <h3 className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)]">
              一鍵複製命盤摘要
            </h3>
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            整理完整四柱、紫微、星盤與流年脈絡，方便貼到筆記軟體或與其他工具延伸對話。
          </p>
        </div>

        <div className="grid grid-cols-3 sm:inline-flex rounded-xl p-1 surface-elevated border border-[var(--border-subtle)] text-[length:var(--type-meta)] w-full sm:w-auto gap-1">
          {(
            [
              ["all", "全體系"],
              ["east", "東方八字紫微"],
              ["west", "西方星盤人類圖"],
            ] as const
          ).map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              onClick={() => setScope(k)}
              className={`min-h-[40px] px-2 sm:px-2.5 py-1.5 rounded-lg font-bold cursor-pointer touch-manipulation active:scale-[0.98] transition-all truncate ${
                scope === k
                  ? "pill-gold"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <pre className="select-text rounded-xl p-3 surface-elevated border border-[var(--border-subtle)] text-[13px] font-mono text-[var(--text-secondary)] max-h-[180px] overflow-y-auto overscroll-contain whitespace-pre-wrap leading-[1.8]">
        {bundle.markdownPrompt}
      </pre>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <button
          type="button"
          onClick={() => handleCopy()}
          className="w-full sm:w-auto min-h-[42px] px-4 py-2 rounded-xl btn-imperial font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer touch-manipulation active:scale-[0.98]"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
          {copied ? "已複製命盤摘要" : "一鍵複製命盤摘要"}
        </button>
      </div>
    </section>
  );
}
