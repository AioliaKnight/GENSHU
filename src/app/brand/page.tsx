import type { Metadata } from "next";
import { BRAND_IDENTITY } from "@/lib/brand";
import { buildBrandJsonLd, SITE_URL } from "@/lib/seoRoutes";
import { BrandPageClient } from "@/components/brand/BrandPageClient";

export const metadata: Metadata = {
  title: `品牌故事與常見問答・${BRAND_IDENTITY.shortSubtitle}`,
  description: `${BRAND_IDENTITY.brandStory.headline} 完整解析轉職決策、雙人合盤、東西十脈自學與專業命理顧問常見問答，結合真太陽時天文實算、宋瓷雙境美學與 GENSHU | TAROT 獨立塔羅聖殿。`,
  keywords: [
    "GENSHU",
    "玄樞",
    "品牌故事",
    "真太陽時八字",
    "紫微斗數飛星",
    "雙人合盤",
    "活盤實驗室",
    "偉特塔羅自學",
    "康熙姓名學",
    "宋瓷美學",
    "GENSHU TAROT",
  ],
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
