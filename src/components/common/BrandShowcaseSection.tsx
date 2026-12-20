"use client";

import React from "react";
import Link from "next/link";
import { BRAND_IDENTITY } from "@/lib/brand";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import { BrandEmblem } from "@/components/common/BrandEmblem";
import { ArrowRight, BookOpen, Compass, ShieldCheck, Sparkles, X } from "lucide-react";

interface BrandShowcaseSectionProps {
  onOpenBrandModal: () => void;
  onOpenGlossary: () => void;
  onOpenPricing: () => void;
  onDismiss?: () => void;
}

export function BrandShowcaseSection({
  onOpenBrandModal,
  onOpenGlossary,
  onOpenPricing,
  onDismiss,
}: BrandShowcaseSectionProps) {
  return (
    <section
      aria-label="GENSHU · 玄樞 品牌介紹"
      className="no-print relative mt-10 surface-card rounded-xl p-5 sm:p-7 space-y-6"
    >
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-elevated)] cursor-pointer transition-colors"
          aria-label="暫時收起品牌介紹"
          title="暫時收起（隨時可由頁尾「關於我們」再次查看）"
        >
          <span className="hidden sm:inline">暫時收起</span>
          <X className="w-3.5 h-3.5" />
        </button>
      )}

      {/* 1. Editorial Hero Statement */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-3.5 pr-6 lg:pr-0">
          <div className="flex items-center gap-2.5">
            <BrandEmblem size={30} variant="seal" className="rounded-lg shrink-0" />
            <div className="min-w-0">
              <div className="font-display-latin text-[11px] font-semibold tracking-[0.22em] tone-gold uppercase">
                {BRAND_IDENTITY.enName}
              </div>
              <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)] tracking-wider">
                {BRAND_IDENTITY.zhName}・{BRAND_IDENTITY.shortSubtitle}
              </div>
            </div>
          </div>

          <h2 className="font-serif-editorial font-bold text-lg sm:text-xl text-[var(--text-main)] leading-[1.45]">
            {BRAND_IDENTITY.brandStory.headline}
          </h2>

          <p className="text-xs sm:text-[13.5px] text-[var(--text-secondary)] leading-[1.85]">
            {BRAND_IDENTITY.brandStory.subheadline}
          </p>

          <blockquote className="border-l-2 border-[var(--accent-brand)] pl-3 py-0.5 text-xs font-serif-editorial text-[var(--text-main)] tracking-wider">
            「{BRAND_IDENTITY.cisMotto}」
          </blockquote>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Link
              href="/brand"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md btn-secondary text-xs font-semibold"
            >
              <Compass className="w-3.5 h-3.5 tone-brand" />
              前往品牌介紹頁
              <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)]" />
            </Link>
            <button
              type="button"
              onClick={onOpenBrandModal}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] hover:border-[var(--accent-gold)]/50 text-xs font-medium text-[var(--text-secondary)] cursor-pointer transition-colors"
            >
              快速摘要
            </button>
            <button
              type="button"
              onClick={onOpenGlossary}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] hover:border-[var(--accent-gold)]/50 text-xs font-medium text-[var(--text-secondary)] cursor-pointer transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 tone-gold" />
              翻閱原典百科
            </button>
            <button
              type="button"
              onClick={onOpenPricing}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[var(--border-subtle)] bg-transparent hover:border-[var(--accent-brand)]/50 text-xs font-medium tone-brand cursor-pointer transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              探索會員方案
            </button>
          </div>
        </div>

        {/* 2. For Every Journey — Human-Centered Value Cards */}
        <div className="lg:col-span-7 reading-well rounded-xl p-4 sm:p-5 space-y-3.5">
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-subtle)]">
            <span className="text-[11px] font-bold tracking-[0.1em] tone-brand">
              無論你此刻帶著什麼問題而來
            </span>
            <span className="font-display-latin text-xs tracking-[0.14em] text-[var(--text-muted)] uppercase hidden sm:inline">
              For Every Journey
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)]">
            {BRAND_IDENTITY.targetAudiences.map((ta, idx) => (
              <div
                key={ta.id}
                className={`space-y-1.5 ${
                  idx === 0
                    ? "pb-3.5 sm:pb-0 sm:pr-4"
                    : idx === 1
                    ? "py-3.5 sm:py-0 sm:px-4"
                    : "pt-3.5 sm:pt-0 sm:pl-4"
                }`}
              >
                <div className="font-display-latin text-[11.5px] tracking-[0.14em] uppercase tone-gold">
                  0{idx + 1} · {ta.english}
                </div>
                <div className="font-serif-editorial font-bold text-[13.5px] text-[var(--text-main)]">
                  {ta.label}
                </div>
                <p className="text-[11.5px] text-[var(--text-secondary)] leading-[1.78]">
                  {ta.promise}
                </p>
                <div className="flex flex-wrap gap-1 pt-1">
                  {ta.primaryModules.slice(0, 3).map((mod) => (
                    <span
                      key={mod}
                      className="text-[11.5px] px-1.5 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-muted)]"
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

      {/* 2.5 Classical Seven-Stage Philosophy Strip: 一命二運三風水，四積陰德五讀書，六名七相 */}
      <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
        <div className="flex items-baseline justify-between gap-2 flex-wrap">
          <div className="space-y-0.5">
            <span className="text-[11px] font-bold tracking-[0.1em] tone-brand">
              玄樞七階哲學・一命二運三風水，四積陰德五讀書，六名七相
            </span>
            <p className="text-[11px] text-[var(--text-muted)]">
              先以八字定命、紫微與星曆論運為主軸，再以風水與姓名作後天微調，終以積德、讀書與身心氣色掌握人生主導權。
            </p>
          </div>
          <span className="font-display-latin text-[11.5px] tracking-[0.16em] text-[var(--text-muted)] uppercase hidden sm:inline">
            Seven Pillars of Agency
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
          {BRAND_IDENTITY.sevenPillarsOfDestiny.map((stage) => (
            <div
              key={stage.order}
              className={`rounded-lg p-2.5 border space-y-1 ${
                stage.tier === "先天主軸"
                  ? "bg-[var(--accent-brand-bg)]/55 border-[var(--accent-brand)]/35"
                  : stage.tier === "修身自主"
                  ? "bg-[var(--accent-gold-bg)]/45 border-[var(--accent-gold)]/30"
                  : "bg-[var(--bg-card-elevated)]/70 border-[var(--border-subtle)]"
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-serif-editorial font-bold text-xs text-[var(--text-main)]">
                  {stage.label}
                </span>
                <span className="text-[11.5px] px-1.5 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-muted)] shrink-0">
                  {stage.tier}
                </span>
              </div>
              <div className="text-[11.5px] font-semibold tone-gold">{stage.role}</div>
              <p className="text-xs text-[var(--text-secondary)] leading-[1.6]">
                {stage.meaning}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Everyday Lifestyle Moments Strip */}
      <div className="pt-4 border-t border-[var(--border-subtle)] space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold tracking-[0.1em] tone-gold">
            在生活的這些時刻，打開 GENSHU · 玄樞
          </span>
          <span className="font-display-latin text-[11.5px] tracking-[0.16em] text-[var(--text-muted)] uppercase hidden sm:inline">
            Moments of Clarity
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {BRAND_IDENTITY.lifestyleMoments.slice(0, 4).map((m) => (
            <div
              key={m.id}
              className="rounded-lg bg-[var(--bg-card-elevated)]/70 border border-[var(--border-subtle)] p-3.5 space-y-1"
            >
              <div className="font-serif-editorial font-bold text-xs text-[var(--text-main)]">
                {m.title}
              </div>
              <p className="text-[11.5px] text-[var(--text-secondary)] leading-[1.7]">
                {m.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 3.5 CIS v7.2 Tri-Ground Visual Identity Strip (青瓷底 × 白底 × 黑底) */}
      <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="text-[11px] font-bold tracking-[0.1em] tone-brand">
            CIS v7.2 品牌三基底視覺系統・青瓷底 × 白底 × 黑底
          </div>
          <p className="text-[11px] text-[var(--text-muted)]">
            共用原創圓相太極與唯一硃砂印眼，依日常介面、紙本印刷與典藏儀式自動切換。
          </p>
        </div>
        <Link
          href="/brand#cis"
          className="inline-flex items-center gap-2.5 px-3 py-2 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)]/45 transition-colors shrink-0"
        >
          <BrandEmblem size={24} variant="celadon-ground" className="rounded-md" />
          <BrandEmblem size={24} variant="white" className="rounded-md" />
          <BrandEmblem size={24} variant="obsidian" className="rounded-md" />
          <span className="text-[11px] font-semibold text-[var(--text-secondary)]">檢視 VI 規範</span>
          <ArrowRight className="w-3 h-3 text-[var(--text-muted)]" />
        </Link>
      </div>

      {/* 4. Quiet Craft & Privacy Promises */}
      <div className="pt-3.5 border-t border-[var(--border-subtle)] grid grid-cols-2 sm:grid-cols-4 gap-3 text-[11px]">
        <div className="flex items-start gap-2">
          <ShieldCheck className="w-3.5 h-3.5 tone-brand shrink-0 mt-0.5" />
          <div>
            <div className="font-semibold text-[var(--text-main)]">天文曆法精準校準</div>
            <div className="text-[var(--text-muted)]">真太陽時與星曆實算</div>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <BookOpen className="w-3.5 h-3.5 tone-gold shrink-0 mt-0.5" />
          <div>
            <div className="font-semibold text-[var(--text-main)]">
              {KB_MANIFEST.dbFileCount} 部東西方經典
            </div>
            <div className="text-[var(--text-muted)]">白話轉譯・有據可查</div>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <Compass className="w-3.5 h-3.5 tone-brand shrink-0 mt-0.5" />
          <div>
            <div className="font-semibold text-[var(--text-main)]">十脈共振與張力對照</div>
            <div className="text-[var(--text-muted)]">看見天賦，也讀懂拉扯</div>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <Sparkles className="w-3.5 h-3.5 tone-gold shrink-0 mt-0.5" />
          <div>
            <div className="font-semibold text-[var(--text-main)]">本機私密保存</div>
            <div className="text-[var(--text-muted)]">免註冊・資料絕不外流</div>
          </div>
        </div>
      </div>
    </section>
  );
}
