"use client";

import React, { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { BookOpen } from "lucide-react";
import type { BaziResult } from "@/lib/types";
import { ClassicalProseBlock } from "@/components/common/ClassicalProseBlock";
import { auditQiongtongAndDitiansui } from "@/lib/data/baziQiongtongDitiansuiDB";
import { lookupSanmingRishi } from "@/lib/data/sanmingRishi120DB";

const BOOKS = [
  ["qiongtong", "《窮通寶鑑》120調候"],
  ["sanming", "《三命通會》120論日時"],
  ["ditiansui", "《滴天髓》十干真義"],
] as const;

export function BaziClassicalBooksCard({ bazi }: { bazi: BaziResult }) {
  const [classicalBookTab, setClassicalBookTab] = useState<
    "qiongtong" | "sanming" | "ditiansui"
  >("qiongtong");

  const allStemsAndHidden = bazi.pillars.flatMap((p) => [
    p.gan,
    ...(p.hiddenStems || []).map((h) => h.gan),
  ]);
  const qtAudit = auditQiongtongAndDitiansui({
    dayMaster: bazi.dayMaster.gan,
    monthBranch: bazi.pillars[1]?.zhi || "寅",
    allStemsAndHidden,
  });
  const smEntry = lookupSanmingRishi(
    bazi.dayMaster.gan,
    bazi.pillars[3]?.zhi || "午"
  );
  if (!qtAudit) return null;

  return (
    <section
      aria-label="八字三大經典原典核帳"
      className="antique-frame rounded-lg p-4 sm:p-5 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-serif-editorial text-base sm:text-lg font-medium flex items-center gap-2">
            <BookOpen className="w-4 h-4 tone-gold shrink-0" aria-hidden="true" />
            八字三大經典原典核帳（窮通寶鑑 × 三命通會 × 滴天髓）
          </h3>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">
            切換三大古籍視角，檢驗原局氣候調候（月令）、晚運歸宿格局（時柱）與日主本質性情。
          </p>
        </div>
        <span className="text-[length:var(--type-meta)] px-2.5 py-1 rounded-full pill-gold font-medium shrink-0">
          {classicalBookTab === "sanming" && smEntry ? smEntry.tier : qtAudit.grade}
        </span>
      </div>

      {/* Compact 3-Book Switcher */}
      <div
        role="tablist"
        aria-label="八字原典切換"
        className="grid grid-cols-3 gap-1.5 p-1 rounded-lg surface-elevated border border-[var(--border-subtle)] text-xs"
      >
        {BOOKS.map(([k, lbl]) => {
          const active = classicalBookTab === k;
          return (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setClassicalBookTab(k)}
              className={`relative min-h-[40px] py-2 px-2.5 rounded-md font-medium cursor-pointer transition-colors truncate touch-manipulation ${
                active
                  ? "text-[var(--btn-primary-text)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              {active && (
                <m.span
                  layoutId="bazi-classic-book-pill"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-md btn-imperial"
                />
              )}
              <span className="relative z-10">{lbl}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <m.div
          key={`bazi-book-${classicalBookTab}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          {classicalBookTab === "qiongtong" && (
            <div className="surface-card rounded-lg p-4 sm:p-5 border border-[var(--accent-gold)]/35 space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-xs sm:text-sm font-serif-editorial font-medium tone-cinnabar tracking-wide">
                  《窮通寶鑑（欄江網）》· {qtAudit.entry.dayMaster}
                  {qtAudit.ditiansui.element}日主生於{qtAudit.entry.monthBranch}月（
                  {qtAudit.entry.season}令）
                </span>
                <div className="flex items-center gap-1 text-xs">
                  <span className="text-[var(--text-muted)]">優先調候：</span>
                  {qtAudit.entry.priorityStems.map((st) => {
                    const hasIt = qtAudit.presentStems.includes(st);
                    return (
                      <span
                        key={st}
                        className={`px-1.5 py-0.5 rounded font-medium ${
                          hasIt ? "pill-jade" : "pill-cinnabar opacity-85"
                        }`}
                        title={
                          hasIt
                            ? "原局已透或藏干具備"
                            : "原局欠缺，宜由大運／流年／後天補足"
                        }
                      >
                        {st}
                        {hasIt ? " ✓" : " 缺"}
                      </span>
                    );
                  })}
                </div>
              </div>
              <ClassicalProseBlock
                canon={qtAudit.entry.classicalQuote}
                citation="窮通寶鑑（欄江網）"
                bridge={`實盤核帳：${qtAudit.verdict}`}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[13px] leading-[1.8]">
                <div className="reading-well rounded-lg p-3 border border-[var(--border-subtle)]">
                  <span className="font-medium tone-jade">氣候病藥：</span>
                  {qtAudit.entry.climateDiagnosis}
                </div>
                <div className="reading-well rounded-lg p-3 border border-[var(--border-subtle)]">
                  <span className="font-medium tone-cinnabar">破候忌諱：</span>
                  {qtAudit.entry.tabooNote}
                </div>
              </div>
            </div>
          )}

          {classicalBookTab === "sanming" && smEntry && (
            <div className="surface-card rounded-lg p-4 sm:p-5 border border-[var(--accent-gold)]/35 space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-xs sm:text-sm font-serif-editorial font-medium tone-cinnabar tracking-wide">
                  明・萬民英《三命通會》· {smEntry.dayStem}日{smEntry.hourBranch}時「
                  {smEntry.classicalPattern}」
                </span>
                <span
                  className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                    smEntry.tier === "上吉成格"
                      ? "pill-jade"
                      : smEntry.tier === "中吉穩健"
                      ? "pill-gold"
                      : smEntry.tier === "先難後成"
                      ? "pill-indigo"
                      : "pill-cinnabar"
                  }`}
                >
                  {smEntry.tier}
                </span>
              </div>
              <ClassicalProseBlock
                canon={smEntry.classicalQuote}
                citation="三命通會・論日時"
                bridge={smEntry.lateLifeSummary}
                action={smEntry.modernAction}
              />
            </div>
          )}

          {classicalBookTab === "ditiansui" && (
            <div className="surface-card rounded-lg p-4 sm:p-5 border border-[var(--accent-indigo)]/35 space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-xs sm:text-sm font-serif-editorial font-medium tone-indigo tracking-wide">
                  {qtAudit.ditiansui.sourceBook} · {qtAudit.ditiansui.stem}
                  {qtAudit.ditiansui.element}日主「{qtAudit.ditiansui.title}」
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full surface-elevated font-medium text-[var(--text-muted)]">
                  {qtAudit.ditiansui.yinYang}
                  {qtAudit.ditiansui.element}
                </span>
              </div>
              <ClassicalProseBlock
                canon={qtAudit.ditiansui.originalVerse}
                citation={qtAudit.ditiansui.sourceBook}
                bridge={qtAudit.ditiansui.modernTrait}
                action={qtAudit.ditiansui.careerTalent}
              />
              <p className="text-[13px] text-[var(--text-muted)] pt-1 border-t border-[var(--border-subtle)] leading-[1.8]">
                <span className="font-medium text-[var(--text-secondary)]">古法心訣：</span>
                {qtAudit.ditiansui.keyPrinciple}
              </p>
            </div>
          )}
        </m.div>
      </AnimatePresence>
    </section>
  );
}
