"use client";

import React, { useState } from "react";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import { hasFeatureAccess, type PlanTier } from "@/lib/entitlements";
import { BrandLockup } from "@/components/common/BrandEmblem";
import {
  Briefcase,
  ChevronDown,
  ChevronUp,
  NotebookPen,
  Sparkles,
} from "lucide-react";

interface ProWorkbenchBarProps {
  data: UnifiedAnalysisResponse;
  userName: string;
  tier: PlanTier;
  studioSignature: string;
  onChangeStudioSignature: (sig: string) => void;
  clientNote: string;
  onChangeClientNote: (note: string) => void;
  onUpgradeClick: () => void;
}

export function ProWorkbenchBar({
  data,
  userName,
  tier,
  studioSignature,
  onChangeStudioSignature,
  clientNote,
  onChangeClientNote,
  onUpgradeClick,
}: ProWorkbenchBarProps) {
  const [expanded, setExpanded] = useState(false);
  const canExportPro = hasFeatureAccess(tier, "json_export");

  const dayPillar = data.bazi.pillars[2]?.ganZhi || "—";

  return (
    <>
      {/* Print-Only Song-Edition A4 Monograph Letterhead (CIS v7.0 VI Scene 2) */}
      <div className="hidden print:flex items-center justify-between gap-4 mb-5 pb-3 border-b border-[#3c6e67]/45">
        <div className="space-y-1">
          <BrandLockup size="md" variant="white" />
          <div className="text-[length:var(--type-meta)] font-serif-editorial text-[#595249] tracking-[0.08em]">
            {studioSignature.trim()
              ? `${studioSignature.trim()} · 專屬命理顧問卷宗`
              : "NATAL MONOGRAPH · REPORT 本命星紀"}
          </div>
        </div>
        <div className="text-right space-y-0.5">
          <div className="font-serif-editorial text-sm font-bold text-[#211e1b]">
            命造：{userName} · {data.meta.targetYear} 流年卷
          </div>
          <div className="text-[length:var(--type-meta)] font-mono text-[#595249]">
            日柱 {dayPillar} · {data.ziwei.fiveElementsClass} · GENSHU.APP
          </div>
        </div>
      </div>

      <section className="antique-frame rounded-xl p-3.5 sm:p-4 space-y-3 no-print border-[var(--accent-brand)]/35">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 flex-wrap min-w-0">
            <span className="tag-verdict pill-brand">
              <Briefcase className="w-3.5 h-3.5" />
              專業命理師工作台
            </span>
            <span className="tag-neutral font-mono text-xs px-2 py-0.5 rounded">
              日柱 {dayPillar} · {data.bazi.dayMaster.patternName}
            </span>
            <span className="tag-neutral font-mono text-xs px-2 py-0.5 rounded">
              真太陽時 {data.bazi.trueSolar.trueSolarTime.slice(11)}
            </span>
            <span className="tag-neutral text-xs px-2 py-0.5 rounded">
              {data.ziwei.fiveElementsClass}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="px-2.5 py-1.5 rounded-md btn-secondary text-[length:var(--type-meta)] font-semibold inline-flex items-center gap-1 cursor-pointer active:scale-95"
            >
              <NotebookPen className="w-3.5 h-3.5 tone-brand" />
              筆記／署名
              {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>
          </div>
        </div>

        {expanded && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 pt-2.5 border-t border-[var(--border-subtle)] text-xs animate-scroll-reveal">
            <div className="lg:col-span-5 space-y-1.5">
              <label className="font-bold tone-gold flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  顧問／工作室自訂報告署名
                </span>
                {!canExportPro && (
                  <button
                    type="button"
                    onClick={onUpgradeClick}
                    className="text-[length:var(--type-meta)] tone-cinnabar underline cursor-pointer"
                  >
                    升級 Master 生效
                  </button>
                )}
              </label>
              <input
                type="text"
                value={studioSignature}
                onChange={(e) => onChangeStudioSignature(e.target.value)}
                placeholder="例如：澄明命理工作室 · 陳老師親批"
                className="w-full rounded-xl px-3 py-2 text-xs surface-card border border-[var(--border-subtle)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-gold)]"
              />
              <p className="text-xs text-[var(--text-muted)]">
                設定後將自動保存為你的專屬工作室署名（僅存於本機瀏覽器）。
              </p>
            </div>

            <div className="lg:col-span-7 space-y-1.5">
              <label className="font-bold tone-indigo flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1">
                  <NotebookPen className="w-3.5 h-3.5" />
                  「{userName}」專屬論命／覆盤備註（自動依生辰本機保存）
                </span>
                <span className="text-[length:var(--type-meta)] text-[var(--text-muted)] font-normal">
                  {clientNote.length} 字
                </span>
              </label>
              <textarea
                rows={2}
                value={clientNote}
                onChange={(e) => onChangeClientNote(e.target.value)}
                placeholder="記錄關鍵提問、實際應驗事件與流年追蹤筆記（自動保存於本機）…"
                className="w-full rounded-xl px-3 py-2 text-xs surface-card border border-[var(--border-subtle)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-cyan)] resize-y"
              />
            </div>
          </div>
        )}
      </section>
    </>
  );
}
