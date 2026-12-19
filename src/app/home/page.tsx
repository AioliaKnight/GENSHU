import type { Metadata } from "next";
import { AppHomeClient } from "@/components/home/AppHomeClient";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import { buildHomeJsonLd, SITE_BRAND, SITE_URL } from "@/lib/seoRoutes";

const HOME_DESC = `GENSHU · 玄樞隨身 APP 首頁：集中檢視目前命造、每日塔羅、十二時辰吉時、15 秒活盤脈搏、Google 雲端備份同步與全部 20 座專館（內建 ${KB_MANIFEST.dbFileCount} 座典籍庫）。`;

export const metadata: Metadata = {
  title: "APP 首頁・今日覺察書房",
  description: HOME_DESC,
  alternates: {
    canonical: "/home",
    languages: {
      "zh-Hant": "/home",
      "zh-TW": "/home",
      "x-default": "/home",
    },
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
