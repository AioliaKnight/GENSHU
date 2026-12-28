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
        className="inline-flex items-center gap-1 text-[length:var(--type-meta)] font-semibold text-[var(--text-muted)] hover:text-[var(--accent-gold)] cursor-pointer transition-colors"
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
              className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 text-[13px] leading-[1.8] border-b border-[var(--border-subtle)]/50 last:border-b-0 pb-1.5 last:pb-0"
            >
              <div className="flex items-start gap-2 min-w-0 w-full">
                <span
                  className={`inline-block w-1.5 h-1.5 rounded-full shrink-0 mt-1.5 ${
                    node.polarity === "support"
                      ? "bg-[var(--accent-jade)]"
                      : node.polarity === "caution"
                      ? "bg-[var(--accent-cinnabar)]"
                      : "bg-[var(--accent-gold)]"
                  }`}
                />
                <div className="min-w-0 space-y-0.5">
                  <div className="flex flex-wrap items-baseline gap-x-1.5">
                    <span className="font-bold text-[var(--text-main)]">{node.system}</span>
                    <span className="text-[var(--text-secondary)]">{node.factor}</span>
                  </div>
                  <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{node.basis}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
