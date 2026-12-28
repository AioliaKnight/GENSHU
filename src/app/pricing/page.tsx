import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { PublicSiteMasthead } from "@/components/layout/PublicSiteMasthead";
import { PricingReturnBanner } from "@/components/common/PricingReturnBanner";
import { PRICING_PLANS } from "@/lib/entitlements";
import { SUBSCRIPTION_COMPLIANCE_SUMMARY } from "@/lib/legal";
import { buildPricingMetadata } from "@/lib/seoRoutes";

export const metadata: Metadata = buildPricingMetadata();

/**
 * 定價獨立頁（第三期）：唯一真相來源為 PRICING_PLANS 常數，
 * 本頁只呈現，不改價格與權益。
 */
export default function PricingPage() {
  return (
    <div className="min-h-[100dvh] bg-[var(--bg-page)] text-[var(--text-main)]">
      <PublicSiteMasthead currentPath="/pricing" />
    <main id="main-content" className="min-h-[100dvh]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-7 space-y-6">
        <Suspense fallback={null}>
          <PricingReturnBanner />
        </Suspense>
        <header className="space-y-3">
          <p className="text-[length:var(--type-meta)] tracking-[0.18em] text-[var(--text-muted)]">GENSHU · 玄樞 — 方案與定價</p>
          <h1 className="font-serif-editorial text-3xl sm:text-4xl font-medium tracking-[0.04em]">
            先免費逛，需要再升級
          </h1>
          <p className="text-sm text-[var(--text-secondary)] max-w-[56ch]">
            價格以新台幣為準，實際扣款依結帳頁。
          </p>
        </header>

        <div className="space-y-1.5">
          <p className="md:hidden text-xs text-[var(--text-muted)]">
            左右滑動檢視完整方案比較表 →
          </p>
          <div className="overflow-x-auto rounded-[20px] border border-[var(--border-subtle)]">
          <table className="w-full min-w-[640px] text-sm border-collapse bg-[var(--bg-card)]">
            <thead>
              <tr className="border-b border-[var(--border-strong)] text-left">
                <th className="py-3 px-4 font-serif-editorial font-medium">方案</th>
                <th className="py-3 px-4 font-serif-editorial font-medium">月繳</th>
                <th className="py-3 px-4 font-serif-editorial font-medium">年繳</th>
                <th className="py-3 px-4 font-serif-editorial font-medium">約美元／月</th>
                <th className="py-3 px-4 font-serif-editorial font-medium">定位</th>
              </tr>
            </thead>
            <tbody>
              {PRICING_PLANS.map((plan) => (
                <tr key={plan.tier} className="border-b border-[var(--border-subtle)] last:border-0 align-top">
                  <td className="py-3 px-4 font-medium">
                    {plan.name}
                    {plan.badge && (
                      <span className="block text-[length:var(--type-meta)] text-[var(--text-muted)] mt-0.5">{plan.badge}</span>
                    )}
                  </td>
                  <td className="py-3 px-4 font-mono">
                    {plan.monthlyPriceTwd === 0 ? "NT$0" : `NT$${plan.monthlyPriceTwd}`}
                  </td>
                  <td className="py-3 px-4 font-mono">
                    {plan.yearlyPriceTwd === 0
                      ? "—"
                      : `NT$${plan.yearlyPriceTwd.toLocaleString()} · 約 NT$${Math.round(plan.yearlyPriceTwd / 12)}／月`}
                  </td>
                  <td className="py-3 px-4 font-mono">{plan.monthlyPriceUsd}</td>
                  <td className="py-3 px-4 text-[13px] text-[var(--text-secondary)] leading-relaxed">{plan.tagline}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </div>

        <section aria-label="各方案權益" className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
          {PRICING_PLANS.map((plan) => (
            <article
              key={plan.tier}
              className={
                plan.tier === "pro"
                  ? "gold-material rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-[0_14px_34px_rgba(130,96,45,0.16)]"
                  : "surface-card rounded-2xl border border-[var(--border-subtle)] p-5 sm:p-6 flex flex-col justify-between gap-4"
              }
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-serif-editorial text-lg font-medium text-[var(--text-main)]">{plan.name}</h2>
                  {plan.badge && (
                    <span className="text-[length:var(--type-meta)] font-medium px-2 py-0.5 rounded-full pill-gold shrink-0">
                      {plan.badge}
                    </span>
                  )}
                </div>
                <p className="font-serif-editorial text-[32px] font-medium leading-none text-[var(--text-main)]">
                  {plan.monthlyPriceTwd === 0 ? "免費" : `NT$${plan.monthlyPriceTwd}`}
                  {plan.monthlyPriceTwd > 0 && <span className="text-sm font-normal text-[var(--text-muted)] ml-1">／月</span>}
                </p>
                <ul className="space-y-2 text-[13.5px] text-[var(--text-secondary)] leading-[1.75] pt-1">
                  {plan.highlights.map((h) => (
                    <li key={h} className="border-t border-[var(--border-subtle)] pt-2 first:border-0 first:pt-0">
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href={plan.tier === "free" ? "/overview" : "/login?returnTo=/pricing"}
                className={`inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-xl text-xs font-medium transition-colors ${
                  plan.tier === "pro"
                    ? "btn-imperial"
                    : "surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] text-[var(--text-main)]"
                }`}
              >
                {plan.tier === "free" ? plan.ctaLabel : "登入後查看升級方式"}
              </Link>
            </article>
          ))}
        </section>

        <footer className="space-y-2.5 text-[13px] leading-[1.8] text-[var(--text-muted)]">
          <p>{SUBSCRIPTION_COMPLIANCE_SUMMARY}</p>
          <nav aria-label="定價頁尾連結" className="flex flex-wrap gap-x-4 gap-y-1">
            <Link href="/terms#subscriptions" className="inline-flex min-h-[40px] items-center tone-brand hover:underline">訂閱條款</Link>
            <Link href="/trust" className="inline-flex min-h-[40px] items-center tone-brand hover:underline">信任與方法</Link>
            <Link href="/privacy" className="inline-flex min-h-[40px] items-center tone-brand hover:underline">隱私權政策</Link>
            <Link href="/support" className="inline-flex min-h-[40px] items-center tone-brand hover:underline">支援與回復購買</Link>
            <Link href="/" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] hover:underline">回到首頁</Link>
          </nav>
        </footer>
      </div>
    </main>
    </div>
  );
}
