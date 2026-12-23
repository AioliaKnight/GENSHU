import type { Metadata } from "next";
import { RitualOnboardingClient } from "@/components/onboarding/RitualOnboardingClient";
import { buildOnboardingJsonLd, SITE_BRAND, SITE_URL, langAlternates } from "@/lib/seoRoutes";

const ONBOARDING_DESC = "四步就好：出生日期、時刻、出生地，校準真太陽時，專屬命盤與天賦字卡立刻生成。不用註冊，先排一張屬於自己的盤，慢慢讀。未知時辰也能排，先從大方向看起，不用擔心。";

export const metadata: Metadata = {
  title: "啟盤儀式・四步開啟命盤",
  description: ONBOARDING_DESC,
  alternates: {
    canonical: "/onboarding",
    languages: langAlternates("/onboarding"),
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
