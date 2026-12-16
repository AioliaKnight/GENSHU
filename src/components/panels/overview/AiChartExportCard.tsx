"use client";

import React, { useMemo, useState } from "react";
import { Check, Code2, Copy, Download, Sparkles } from "lucide-react";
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
  const [copiedMode, setCopiedMode] = useState<"md" | "json" | null>(null);

  const bundle = useMemo(
    () => buildAiPromptBundle(data, userName || "緣主", scope),
    [data, userName, scope]
  );

  const handleCopy = async (mode: "md" | "json") => {
    const payload =
      mode === "md"
        ? bundle.markdownPrompt
        : JSON.stringify(bundle.structuredJson, null, 2);
    await navigator.clipboard.writeText(payload);
    setCopiedMode(mode);
    setTimeout(() => setCopiedMode(null), 1800);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(bundle.structuredJson, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `genshu-ai-chart-${scope}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5 border border-[var(--border-subtle)]">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <Code2 className="w-4 h-4 tone-gold" />
            <h3 className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)]">
              AI 專用精準命盤上下文包（一鍵貼入 Claude / ChatGPT / Gemini）
            </h3>
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            直接輸出已經過確定性精算的四柱、紫微、星盤與人類圖標準化上下文，避免外部 AI 對話自行排盤算錯干支與宮位。
          </p>
        </div>

        <div className="grid grid-cols-3 sm:inline-flex rounded-xl p-1 surface-elevated border border-[var(--border-subtle)] text-[11px] w-full sm:w-auto gap-1">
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
              className={`min-h-[38px] px-2 sm:px-2.5 py-1.5 rounded-lg font-bold cursor-pointer touch-manipulation active:scale-[0.98] transition-all truncate ${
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

      <pre className="select-text rounded-xl p-3 surface-elevated border border-[var(--border-subtle)] text-[11.5px] font-mono text-[var(--text-secondary)] max-h-[180px] overflow-y-auto overscroll-contain whitespace-pre-wrap leading-relaxed">
        {bundle.markdownPrompt}
      </pre>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <button
          type="button"
          onClick={() => handleCopy("md")}
          className="w-full sm:w-auto min-h-[42px] px-4 py-2 rounded-xl btn-imperial font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer touch-manipulation active:scale-[0.98]"
        >
          {copiedMode === "md" ? <Check className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
          {copiedMode === "md" ? "已複製 AI 提示詞包" : "一鍵複製 AI 對話提示詞"}
        </button>

        <button
          type="button"
          onClick={() => handleCopy("json")}
          className="flex-1 sm:flex-none min-h-[40px] px-3 py-1.5 rounded-xl btn-secondary font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer touch-manipulation active:scale-[0.98]"
        >
          {copiedMode === "json" ? <Check className="w-3.5 h-3.5 tone-jade" /> : <Copy className="w-3.5 h-3.5" />}
          {copiedMode === "json" ? "已複製 JSON" : "複製結構化 JSON"}
        </button>

        <button
          type="button"
          onClick={() => handleDownloadJson()}
          className="flex-1 sm:flex-none min-h-[40px] px-3 py-1.5 rounded-xl btn-secondary font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer touch-manipulation active:scale-[0.98]"
        >
          <Download className="w-3.5 h-3.5" />
          下載 JSON 檔
        </button>
      </div>
    </section>
  );
}
