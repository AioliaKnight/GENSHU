"use client";

import React from "react";
import { BRAND_IDENTITY } from "@/lib/brand";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import { BrandEmblem } from "@/components/common/BrandEmblem";
import { ArrowRight, BookOpen, Compass, ShieldCheck, Sparkles, Users } from "lucide-react";

interface BrandShowcaseSectionProps {
  onOpenBrandModal: () => void;
  onOpenGlossary: () => void;
  onOpenPricing: () => void;
}

export function BrandShowcaseSection({
  onOpenBrandModal,
  onOpenGlossary,
  onOpenPricing,
}: BrandShowcaseSectionProps) {
  return (
    <section
      aria-label="GENSHU 天機玄樞 品牌介紹"
      className="no-print mt-10 surface-card rounded-xl p-5 sm:p-6 space-y-5"
    >
      {/* Top Split: Brand Story Lead (Left) + 3 Target Audiences (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
        {/* Left: Editorial Brand Narrative */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center gap-2.5">
            <BrandEmblem size={30} variant="seal" className="rounded-lg shrink-0" />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-display-latin text-[11px] font-semibold tracking-[0.22em] tone-gold uppercase">
                  {BRAND_IDENTITY.enName}
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] text-[var(--text-muted)]">
                  CIS {BRAND_IDENTITY.cisVersion}
                </span>
              </div>
              <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)] tracking-wider">
                {BRAND_IDENTITY.zhName}・{BRAND_IDENTITY.shortSubtitle}
              </div>
            </div>
          </div>

          <h2 className="font-serif-editorial font-bold text-base sm:text-lg text-[var(--text-main)] leading-snug">
            {BRAND_IDENTITY.brandStory.headline}
          </h2>

          <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-[1.85]">
            {BRAND_IDENTITY.manifestoLead}
          </p>

          <blockquote className="border-l-2 border-[var(--accent-brand)] pl-3 py-0.5 text-xs font-serif-editorial text-[var(--text-main)] tracking-wide">
            「{BRAND_IDENTITY.cisMotto}」
          </blockquote>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={onOpenBrandModal}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md btn-secondary text-xs font-semibold cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 tone-brand" />
              完整品牌故事與方法論
              <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
            </button>
            <button
              type="button"
              onClick={onOpenGlossary}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] hover:border-[var(--accent-gold)]/50 text-xs font-medium text-[var(--text-secondary)] cursor-pointer transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 tone-gold" />
              {KB_MANIFEST.dbFileCount} 座原典百科
            </button>
            <button
              type="button"
              onClick={onOpenPricing}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[var(--border-subtle)] bg-transparent hover:border-[var(--accent-brand)]/50 text-xs font-medium tone-brand cursor-pointer transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              會員與生態方案
            </button>
          </div>
        </div>

        {/* Right: 3 Target Audience Value Propositions */}
        <div className="lg:col-span-7 reading-well rounded-xl p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]">
            <span className="text-[11px] font-bold tracking-[0.12em] tone-brand flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5" />
              WHO WE SERVE · 為三類探索者而生
            </span>
            <span className="font-display-latin text-[10.5px] tracking-[0.14em] text-[var(--text-muted)] uppercase hidden sm:inline">
              Three Pillars of Value
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)]">
            {BRAND_IDENTITY.targetAudiences.map((ta, idx) => (
              <div
                key={ta.id}
                className={`space-y-1.5 ${
                  idx === 0
                    ? "pb-3 sm:pb-0 sm:pr-4"
                    : idx === 1
                    ? "py-3 sm:py-0 sm:px-4"
                    : "pt-3 sm:pt-0 sm:pl-4"
                }`}
              >
                <div className="font-display-latin text-[10px] tracking-[0.14em] uppercase tone-gold">
                  0{idx + 1} · {ta.english}
                </div>
                <div className="font-serif-editorial font-bold text-[13px] text-[var(--text-main)]">
                  {ta.label}
                </div>
                <p className="text-[11.5px] text-[var(--text-secondary)] leading-[1.75]">
                  {ta.promise}
                </p>
                <div className="flex flex-wrap gap-1 pt-1">
                  {ta.primaryModules.slice(0, 3).map((mod) => (
                    <span
                      key={mod}
                      className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-muted)]"
                    >
                      {mod}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Trust & Architecture Bar */}
      <div className="pt-3.5 border-t border-[var(--border-subtle)] grid grid-cols-2 sm:grid-cols-4 gap-3 text-[11px]">
        <div className="flex items-start gap-2">
          <ShieldCheck className="w-3.5 h-3.5 tone-brand shrink-0 mt-0.5" />
          <div>
            <div className="font-semibold text-[var(--text-main)]">確定性天文實算</div>
            <div className="text-[var(--text-muted)]">真太陽時 × NASA 星曆</div>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <BookOpen className="w-3.5 h-3.5 tone-gold shrink-0 mt-0.5" />
          <div>
            <div className="font-semibold text-[var(--text-main)]">
              {KB_MANIFEST.dbFileCount} 座古典原典庫
            </div>
            <div className="text-[var(--text-muted)]">白話轉譯・皆可溯源</div>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <Compass className="w-3.5 h-3.5 tone-brand shrink-0 mt-0.5" />
          <div>
            <div className="font-semibold text-[var(--text-main)]">東西十脈交叉論證</div>
            <div className="text-[var(--text-muted)]">共振確信 × 分歧覺察</div>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <Sparkles className="w-3.5 h-3.5 tone-gold shrink-0 mt-0.5" />
          <div>
            <div className="font-semibold text-[var(--text-main)]">本機加密零外流</div>
            <div className="text-[var(--text-muted)]">去宿命論・理性自省</div>
          </div>
        </div>
      </div>
    </section>
  );
}
