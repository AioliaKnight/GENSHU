"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PRICING_PLANS, type PricingPlan } from "@/lib/entitlements";

/**
 * 定價呈現（v12.413）：月／年切換 + 免費與 Pro 兩卡 + Master 一行摺疊。
 * 價格與權益唯一真相來源為 PRICING_PLANS，本元件只改呈現、不改內容。
 */
function PlanCard({ plan, yearly }: { plan: PricingPlan; yearly: boolean }) {
  const isPro = plan.tier === "pro";
  const price = yearly ? plan.yearlyPriceTwd : plan.monthlyPriceTwd;
  return (
    <article
      className={
        isPro
          ? "gold-material rounded-[20px] border p-5 sm:p-6 flex flex-col gap-4 shadow-[0_14px_34px_rgba(130,96,45,0.16)]"
          : "surface-card rounded-[20px] border border-[var(--border-subtle)] p-5 sm:p-6 flex flex-col gap-4"
      }
    >
      <div className="flex items-start justify-between gap-2">
        <h2 className="font-serif-editorial text-lg font-medium text-[var(--text-main)]">{plan.name}</h2>
        <span className="text-[length:var(--type-meta)] font-medium px-2 py-0.5 rounded-full pill-gold shrink-0">
          {plan.tier === "free" ? "永遠免費" : yearly && plan.badge ? plan.badge : "月繳"}
        </span>
      </div>
      <p className="font-serif-editorial text-[40px] font-medium leading-none text-[var(--text-main)]">
        {price === 0 ? "NT$0" : `NT$${price.toLocaleString()}`}
        {price > 0 && (
          <span className="text-sm font-normal text-[var(--text-muted)] ml-1.5">
            ／{yearly ? "年" : "月"}
            {yearly ? ` · 約 NT$${Math.round(plan.yearlyPriceTwd / 12)}／月` : ""}
          </span>
        )}
      </p>
      <p className="text-[13.5px] leading-[1.75] text-[var(--text-secondary)]">{plan.tagline}</p>
      <ul className="space-y-2 text-[13.5px] text-[var(--text-secondary)] leading-[1.75]">
        {plan.highlights.map((h) => (
          <li key={h} className="border-t border-[var(--border-subtle)] pt-2 first:border-0 first:pt-0">
            {h}
          </li>
        ))}
      </ul>
      <p className="text-xs text-[var(--text-muted)]">約美元 {plan.monthlyPriceUsd}／月</p>
      <Link
        href={plan.tier === "free" ? "/overview" : "/login?returnTo=/pricing"}
        className={`mt-auto inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded-full text-sm font-medium transition-colors ${
          isPro
            ? "btn-imperial"
            : "surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] text-[var(--text-main)]"
        }`}
      >
        {plan.tier === "free" ? plan.ctaLabel : "登入後查看升級方式"}
      </Link>
    </article>
  );
}

export function PricingPlansClient() {
  const [yearly, setYearly] = useState(true);
  const free = PRICING_PLANS.find((p) => p.tier === "free");
  const pro = PRICING_PLANS.find((p) => p.tier === "pro");
  const master = PRICING_PLANS.find((p) => p.tier === "master");
  if (!free || !pro || !master) return null;

  return (
    <div className="space-y-4">
      <div
        className="inline-flex rounded-full p-1 segmented-track text-sm"
        role="group"
        aria-label="繳費週期"
      >
        {(
          [
            [false, "月繳"],
            [true, "年繳"],
          ] as const
        ).map(([value, label]) => (
          <button
            key={label}
            type="button"
            aria-pressed={yearly === value}
            onClick={() => setYearly(value)}
            className={`min-h-[40px] min-w-[84px] px-5 rounded-full font-medium cursor-pointer touch-manipulation transition-colors ${
              yearly === value ? "btn-imperial" : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <section aria-label="免費與深度探索方案" className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
        <PlanCard plan={free} yearly={yearly} />
        <PlanCard plan={pro} yearly={yearly} />
      </section>

      <details className="surface-card rounded-[20px] border border-[var(--border-subtle)] px-5">
        <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-3 text-sm text-[var(--text-main)] [&::-webkit-details-marker]:hidden">
          <span className="font-serif-editorial text-base">
            {master.name}
            <span className="ml-2 font-sans text-sm text-[var(--text-secondary)]">
              NT${(yearly ? master.yearlyPriceTwd : master.monthlyPriceTwd).toLocaleString()}／{yearly ? "年" : "月"}
            </span>
          </span>
          <span aria-hidden="true" className="text-[var(--text-muted)]">▾</span>
        </summary>
        <div className="space-y-3 pb-5 text-[13.5px] leading-[1.75] text-[var(--text-secondary)]">
          <p>{master.tagline}</p>
          <ul className="space-y-2">
            {master.highlights.map((h) => (
              <li key={h} className="border-t border-[var(--border-subtle)] pt-2 first:border-0 first:pt-0">
                {h}
              </li>
            ))}
          </ul>
          <p className="text-xs text-[var(--text-muted)]">{yearly ? `年繳約 NT$${Math.round(master.yearlyPriceTwd / 12)}／月 · ` : ""}約美元 {master.monthlyPriceUsd}／月</p>
          <Link
            href="/login?returnTo=/pricing"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] text-[var(--text-main)]"
          >
            登入後查看升級方式
          </Link>
        </div>
      </details>
    </div>
  );
}
