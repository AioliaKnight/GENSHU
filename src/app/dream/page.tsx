import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { GenshuSeal } from "@/components/common/GenshuSeal";
import { PublicSiteFooter } from "@/components/layout/PublicSiteFooter";
import { DreamBusiness } from "@/components/dream/DreamBusiness";
import { DreamTerminalShelf } from "@/components/dream/DreamTerminalShelf";
import { buildDreamJsonLd, buildDreamMetadata } from "@/lib/seoRoutes";

export const metadata: Metadata = buildDreamMetadata();
export const dynamic = "force-static";

const DREAM_HTML = fs.readFileSync(
  path.join(process.cwd(), "public/dream/dream.html"),
  "utf8"
);

export default function DreamPage() {
  const jsonLd = buildDreamJsonLd();
  return (
    <div className="theme-ink relative min-h-dvh bg-[var(--bg-page)] text-[var(--text-main)]">
      <main id="main-content" className="w-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <DreamBusiness initialHtml={DREAM_HTML} />

        <DreamTerminalShelf />

        <section className="mx-auto w-full max-w-3xl border-t border-[var(--border-subtle)] px-5 pb-14 pt-8 sm:px-6">
          <p className="text-[14.5px] leading-[1.95] text-[var(--text-secondary)]">
            護照印章、五座引擎怎麼跑、資料留去哪——全都攤開給你核對。
          </p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            <Link
              href="/trust"
              className="inline-flex min-h-[44px] items-center text-[14.5px] font-medium text-[var(--gold-on-dark)] hover:underline"
            >
              信任與方法 →
            </Link>
            <Link
              href="/overview"
              className="inline-flex min-h-[44px] items-center text-[14.5px] font-medium text-[var(--gold-on-dark)] hover:underline"
            >
              免費排完整命盤 →
            </Link>
          </div>
          <div className="mt-8 flex items-end justify-between gap-6">
            <p className="font-serif-editorial text-[18px] leading-relaxed text-[var(--text-main)]">
              該睡就睡，明天起來記得吃早餐。
            </p>
            <GenshuSeal size={56} />
          </div>
        </section>
      </main>
      <PublicSiteFooter maxWidthClass="max-w-3xl" />
    </div>
  );
}
