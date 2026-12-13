"use client";

import React, { useState } from "react";
import type { EvidenceNode } from "@/lib/types";
import { ChevronDown, ShieldCheck } from "lucide-react";

/**
 * Collapsible "查看這段依據" (Traceable Rule Evidence Drawer)
 * Inspired by openfate-ai/bazi-engine & ai-freer/fortune-skill evidenceNodes[]
 */
export function EvidenceDrawerBadge({
  nodes,
  label = "查看這段依據",
}: {
  nodes: EvidenceNode[];
  label?: string;
}) {
  const [open, setOpen] = useState(false);

  if (!nodes || nodes.length === 0) return null;

  return (
    <div className="pt-1.5">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--text-muted)] hover:text-[var(--accent-gold)] cursor-pointer transition-colors"
      >
        <ShieldCheck className="w-3.5 h-3.5 tone-gold" />
        <span>
          {label}（{nodes.length} 項盤面依據）
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="mt-2 rounded-xl surface-elevated border border-[var(--border-subtle)] p-2.5 space-y-1.5">
          {nodes.map((node) => (
            <div
              key={node.id}
              className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 text-[11px] leading-relaxed border-b border-[var(--border-subtle)]/50 last:border-b-0 pb-1.5 last:pb-0"
            >
              <div className="flex items-center gap-1.5 min-w-0">
                <span
                  className={`inline-block w-1.5 h-1.5 rounded-full shrink-0 ${
                    node.polarity === "support"
                      ? "bg-[var(--accent-jade)]"
                      : node.polarity === "caution"
                      ? "bg-[var(--accent-cinnabar)]"
                      : "bg-[var(--accent-gold)]"
                  }`}
                />
                <span className="font-bold text-[var(--text-main)]">{node.system}</span>
                <span className="text-[var(--text-muted)]">· {node.factor}</span>
              </div>
              <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-muted)]">
                {node.ruleCode}
              </span>
              <p className="w-full text-[11px] text-[var(--text-muted)] pl-3">{node.basis}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
