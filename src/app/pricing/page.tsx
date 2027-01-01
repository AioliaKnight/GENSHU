import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { PublicSiteMasthead } from "@/components/layout/PublicSiteMasthead";
import { PricingReturnBanner } from "@/components/common/PricingReturnBanner";
import { PricingPlansClient } from "@/components/pricing/PricingPlansClient";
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
            免費先用，深度報告準備中
          </h1>
          <p className="text-sm text-[var(--text-secondary)] max-w-[56ch]">
            免費排盤永遠保留。目前不收款、不自動續訂；深度報告將採單次購買，收款準備中，開放前不會扣款。以下價格為規劃，先攤開給你看。
          </p>
        </header>

        <PricingPlansClient />

        <footer className="space-y-2.5 text-[13px] leading-[1.8] text-[var(--text-muted)]">
          <p>目前不收款、不自動續訂。未來開放單次深度報告時，價格、內容與條款會在購買前清楚揭露。</p>
          <p>客服聯絡：<a href="mailto:info@genshu.app" className="tone-brand hover:underline">info@genshu.app</a></p>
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
