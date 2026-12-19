import type { Metadata } from "next";
import { BRAND_IDENTITY } from "@/lib/brand";
import { buildBrandJsonLd, SITE_URL } from "@/lib/seoRoutes";
import { BrandPageClient } from "@/components/brand/BrandPageClient";

export const metadata: Metadata = {
  title: `品牌介紹・${BRAND_IDENTITY.shortSubtitle}`,
  description: `${BRAND_IDENTITY.brandStory.headline} ${BRAND_IDENTITY.brandStory.subheadline}`,
  alternates: {
    canonical: "/brand",
    languages: {
      "zh-Hant": "/brand",
      "zh-TW": "/brand",
      "x-default": "/brand",
    },
  },
  openGraph: {
    title: `品牌介紹｜${BRAND_IDENTITY.fullName}`,
    description: BRAND_IDENTITY.brandStory.subheadline,
    url: `${SITE_URL}/brand`,
    type: "website",
    locale: "zh_TW",
  },
  twitter: {
    card: "summary_large_image",
    title: `品牌介紹｜${BRAND_IDENTITY.fullName}`,
    description: BRAND_IDENTITY.brandStory.subheadline,
  },
};

export default function BrandPage() {
  const jsonLd = buildBrandJsonLd();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BrandPageClient />
    </>
  );
}
