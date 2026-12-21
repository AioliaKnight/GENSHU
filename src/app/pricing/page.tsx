import type { Metadata } from "next";
import Link from "next/link";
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
    <main id="main-content" className="min-h-[100dvh] bg-[var(--bg-page)] text-[var(--text-main)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-10">
        <header className="space-y-3">
          <p className="exhibit-caption">GENSHU · 玄樞 — 方案與定價</p>
          <h1 className="font-serif-editorial text-3xl sm:text-4xl font-semibold tracking-[0.04em]">
            先免費逛，需要再升級
          </h1>
          <p className="curator-note text-sm max-w-[56ch]">
            三個方案，一張對照表。價格以新台幣為準，美元為約略換算，實際扣款依平台結帳頁為準。
          </p>
        </header>

        <div className="overflow-x-auto rounded-[3px] border border-[var(--border-subtle)]">
          <table className="w-full min-w-[640px] text-sm border-collapse bg-[var(--bg-card)]">
            <thead>
              <tr className="border-b border-[var(--border-strong)] text-left">
                <th className="py-3 px-4 font-serif-editorial font-semibold">方案</th>
                <th className="py-3 px-4 font-serif-editorial font-semibold">月繳</th>
                <th className="py-3 px-4 font-serif-editorial font-semibold">年繳</th>
                <th className="py-3 px-4 font-serif-editorial font-semibold">約美元／月</th>
                <th className="py-3 px-4 font-serif-editorial font-semibold">定位</th>
              </tr>
            </thead>
            <tbody>
              {PRICING_PLANS.map((plan) => (
                <tr key={plan.tier} className="border-b border-[var(--border-subtle)] last:border-0 align-top">
                  <td className="py-3 px-4 font-medium">
                    {plan.name}
                    {plan.badge && (
                      <span className="block text-[11.5px] text-[var(--text-muted)] mt-0.5">{plan.badge}</span>
                    )}
                  </td>
                  <td className="py-3 px-4 font-mono">
                    {plan.monthlyPriceTwd === 0 ? "NT$0" : `NT$${plan.monthlyPriceTwd}`}
                  </td>
                  <td className="py-3 px-4 font-mono">
                    {plan.yearlyPriceTwd === 0
                      ? "—"
                      : `NT$${plan.yearlyPriceTwd.toLocaleString()}（約 NT$${Math.round(plan.yearlyPriceTwd / 12)}／月）`}
                  </td>
                  <td className="py-3 px-4 font-mono">{plan.monthlyPriceUsd}</td>
                  <td className="py-3 px-4 text-xs text-[var(--text-secondary)] leading-relaxed">{plan.tagline}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <section aria-label="各方案權益" className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PRICING_PLANS.map((plan) => (
            <article key={plan.tier} className="exhibit-plate p-5 space-y-3">
              <h2 className="font-serif-editorial text-base font-semibold">{plan.name}</h2>
              <ul className="space-y-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                {plan.highlights.map((h) => (
                  <li key={h} className="border-t border-[var(--border-subtle)] pt-2 first:border-0 first:pt-0">
                    {h}
                  </li>
                ))}
              </ul>
              <Link
                href={plan.tier === "free" ? "/overview" : "/login?returnTo=/pricing"}
                className="inline-block text-xs font-medium tone-brand hover:underline underline-offset-4"
              >
                {plan.tier === "free" ? plan.ctaLabel : "登入後查看升級方式"}
              </Link>
            </article>
          ))}
        </section>

        <footer className="space-y-3 text-[11.5px] leading-[1.78] text-[var(--text-muted)]">
          <p>{SUBSCRIPTION_COMPLIANCE_SUMMARY}</p>
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            <Link href="/terms#subscriptions" className="tone-brand hover:underline">訂閱條款</Link>
            <Link href="/privacy" className="tone-brand hover:underline">隱私權政策</Link>
            <Link href="/support" className="tone-brand hover:underline">支援與回復購買</Link>
            <Link href="/" className="hover:text-[var(--text-main)] hover:underline">回到首頁</Link>
          </p>
        </footer>
      </div>
    </main>
  );
}
