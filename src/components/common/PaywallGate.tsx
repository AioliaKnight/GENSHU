"use client";

import React from "react";
import Link from "next/link";
import {
  getRequiredTier,
  hasFeatureAccess,
  isPaywallEnforced,
  PRICING_PLANS,
  type PlanTier,
  type PremiumFeatureKey,
} from "@/lib/entitlements";
import { BrandEmblem, CelestialArchivalBackdrop } from "@/components/common/BrandEmblem";
import { ArrowRight, CheckCircle2, Crown, Lock, ShieldCheck } from "lucide-react";

interface PaywallGateProps {
  tier: PlanTier;
  feature: PremiumFeatureKey;
  title: string;
  description: string;
  bullets: string[];
  onUpgradeClick: () => void;
  children: React.ReactNode;
}

/**
 * GENSHU CIS v5.0 — Song-Edition Archival Scroll Seal Gate
 *
 * Replaces cramped absolute overlays with a two-part natural flow:
 * 1. A controlled top mist-veil peek window (never clips the unlock card regardless of content height).
 * 2. A full-flow archival unlock folio with official BrandEmblem, dynamic PRICING_PLANS copy,
 *    and serene Song Ru-Ware Celadon / Tea-Gold visual hierarchy.
 */
export function PaywallGate({
  tier,
  feature,
  title,
  description,
  bullets,
  onUpgradeClick,
  children,
}: PaywallGateProps) {
  if (hasFeatureAccess(tier, feature)) {
    return <>{children}</>;
  }

  const reqTier = getRequiredTier(feature);
  const isMasterOnly = reqTier === "master";
  const targetPlan = PRICING_PLANS.find((p) => p.tier === reqTier) ?? PRICING_PLANS[1];
  const monthlyFromYearly = Math.round(targetPlan.yearlyPriceTwd / 12);
  const enforced = isPaywallEnforced();

  return (
    <div className="relative rounded-[3px] overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-card)]">
      {/* 1. Controlled Top Archival Peek Window — reveals genuine structure without muddy blur */}
      <div
        aria-hidden="true"
        className="relative h-[132px] sm:h-[164px] overflow-hidden select-none pointer-events-none"
      >
        <div className="opacity-55 blur-[2.5px] scale-[0.995] origin-top">
          {children}
        </div>
        {/* Multi-stop Xuan Paper / Pine-Soot seamless mist dissolve */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, color-mix(in srgb, var(--bg-card) 12%, transparent) 0%, color-mix(in srgb, var(--bg-card) 62%, transparent) 48%, var(--bg-card) 96%)",
          }}
        />
        {/* Subtle Song-edition corner seal tag */}
        <div className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--bg-card)]/92 border border-[var(--border-strong)] text-xs font-semibold text-[var(--text-secondary)]">
          {isMasterOnly ? (
            <Crown className="w-3 h-3 tone-gold" />
          ) : (
            <Lock className="w-3 h-3 tone-brand" />
          )}
          <span>{isMasterOnly ? "Master 進階功能" : "Pro 進階功能"}</span>
        </div>
      </div>

      {/* 2. Natural-Flow Archival Unlock Folio (never clipped on mobile or short panels) */}
      <div className="relative z-10 -mt-5 px-4 sm:px-6 pb-5 sm:pb-6">
        <div className={`relative rounded-[3px] p-5 sm:p-6 overflow-hidden ${isMasterOnly ? "surface-obsidian-gold" : "antique-frame archival-corner-frame"}`}>
          <CelestialArchivalBackdrop align="right" motif="sumi" />

          <div className="relative z-10 space-y-4">
            {/* Header Row: Official Enso-Taiji BrandEmblem + Tier Identity */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div className="flex items-start gap-3 min-w-0">
                <BrandEmblem
                  size={38}
                  variant={isMasterOnly ? "obsidian" : "seal"}
                  className="mt-0.5"
                />
                <div className="space-y-1.5 min-w-0">
                  <h4 className="font-serif-editorial text-base sm:text-lg font-bold tracking-[0.04em] text-[var(--text-main)] leading-snug">
                    {title}
                  </h4>
                  <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                    {description}
                  </p>
                  <div className="tier-tag-row pt-0.5">
                    <span
                      className={`tier-tag-static font-semibold ${
                        isMasterOnly ? "pill-gold" : "pill-brand"
                      }`}
                    >
                      {targetPlan.name}
                    </span>
                    {!enforced && (
                      <span className="tier-tag-static">開放體驗期・免費預覽</span>
                    )}
                    <span className="tier-tag-static">
                      既有檔案與免費功能永久保留，不升級也不會遺失。
                    </span>
                  </div>
                </div>
              </div>

              {/* Price Anchor Badge */}
              <div className="shrink-0 sm:text-right pl-12 sm:pl-0">
                <div className="font-mono text-base sm:text-lg font-bold text-[var(--text-main)]">
                  NT$ {monthlyFromYearly}
                  <span className="text-[11.5px] font-sans font-normal text-[var(--text-muted)]">
                    {" "}
                    / 月起
                  </span>
                </div>
                <div className="text-xs text-[var(--text-muted)]">
                  年繳 NT$ {targetPlan.yearlyPriceTwd.toLocaleString()} / 年 · 最高省 30%
                </div>
              </div>
            </div>

            {/* Scannable 2-Column Unlock Highlights */}
            {bullets.length > 0 && (
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 reading-well rounded-[3px] p-3.5 border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
                {bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2
                      className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                        isMasterOnly ? "tone-gold" : "tone-brand"
                      }`}
                    />
                    <span className="leading-relaxed">{b}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Action & Trust Footer */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-0.5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 tone-brand" />
                  生辰資料本機私密保存
                </span>
                <span>·</span>
                <span>隨時可取消</span>
                <span>·</span>
                <span>官方安全計費與回復購買</span>
                <span>·</span>
                <Link href="/terms#subscriptions" className="tone-brand hover:underline">
                  訂閱條款
                </Link>
                <span>·</span>
                <Link href="/privacy" className="tone-brand hover:underline">
                  隱私權政策
                </Link>
              </div>

              <button
                type="button"
                onClick={onUpgradeClick}
                className="shrink-0 min-h-[44px] py-2.5 px-5 rounded-[3px] btn-imperial font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 cursor-pointer touch-manipulation btn-tactile"
              >
                <span>
                  {enforced
                    ? isMasterOnly
                      ? `升級 ${targetPlan.name}`
                      : `解鎖 ${targetPlan.name}`
                    : `立即預覽 ${targetPlan.name}`}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
