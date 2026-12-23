import type { Metadata } from "next";
import { AppHomeClient } from "@/components/home/AppHomeClient";
import { buildHomeJsonLd, SITE_BRAND, SITE_URL, langAlternates } from "@/lib/seoRoutes";

const HOME_DESC = "打開就是今天：今日運勢、每日塔羅、十二時辰與活盤脈搏，陪你用一分鐘看清今天的節奏。資料留存在本機，想同步再登入就好。看完就關掉頁面，好好過今天，不用一直刷。";

// Daily date-bound content (briefing / daily card) must render per-request:
// static prerender bakes build-day text and hydration mismatches (#418) after midnight Taipei.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "今日覺察・每日書房",
  // SEO batch D: /home is the PWA app launcher (manifest start_url), not a
  // content page; its search intent overlaps "/". noindex,follow keeps the
  // launcher fully functional and lets crawlers follow its links, without
  // diluting the landing page. Canonical stays self-referential: pointing
  // it at "/" would misrepresent a distinct app screen and Google may
  // ignore it. Removed from sitemap.ts in the same batch.
  robots: { index: false, follow: true },
  description: HOME_DESC,
  alternates: {
    canonical: "/home",
    languages: langAlternates("/home"),
  },
  openGraph: {
    title: `APP 首頁・今日覺察書房｜${SITE_BRAND}`,
    description: HOME_DESC,
    url: `${SITE_URL}/home`,
    type: "website",
    locale: "zh_TW",
  },
  twitter: {
    card: "summary_large_image",
    title: `APP 首頁・今日覺察書房｜${SITE_BRAND}`,
    description: HOME_DESC,
  },
};

export default function AppHomePage() {
  const jsonLd = buildHomeJsonLd();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AppHomeClient />
    </>
  );
}
