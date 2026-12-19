import type { Metadata } from "next";
import { AppHomeClient } from "@/components/home/AppHomeClient";
import { buildHomeJsonLd, SITE_BRAND, SITE_URL } from "@/lib/seoRoutes";

const HOME_DESC = `GENSHU · 玄樞每日書房：查看個人命盤、今日運勢與月相靜心、每日塔羅、十二時辰與動態活盤，資料預設留存本機，可選用 Google 帳號跨裝置同步。`;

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
