import type { Metadata } from "next";
import { RitualOnboardingClient } from "@/components/onboarding/RitualOnboardingClient";
import { buildOnboardingJsonLd, SITE_BRAND, SITE_URL } from "@/lib/seoRoutes";

const ONBOARDING_DESC =
  "GENSHU · 玄樞極簡四步啟盤儀式：依序校準出生日期、精準時刻與經緯真太陽時，透過天文星軌過場動畫，即刻生成專屬原廠三印與十脈典藏藝術字卡。";

export const metadata: Metadata = {
  title: "啟盤儀式・四步開啟你的天賦字卡",
  description: ONBOARDING_DESC,
  alternates: {
    canonical: "/onboarding",
    languages: {
      "zh-Hant": "/onboarding",
      "zh-TW": "/onboarding",
      "x-default": "/onboarding",
    },
  },
  openGraph: {
    title: `啟盤儀式・四步開啟你的天賦字卡｜${SITE_BRAND}`,
    description: ONBOARDING_DESC,
    url: `${SITE_URL}/onboarding`,
    type: "website",
    locale: "zh_TW",
  },
  twitter: {
    card: "summary_large_image",
    title: `啟盤儀式・四步開啟你的天賦字卡｜${SITE_BRAND}`,
    description: ONBOARDING_DESC,
  },
};

export default function OnboardingPage() {
  const jsonLd = buildOnboardingJsonLd();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <RitualOnboardingClient />
    </>
  );
}
