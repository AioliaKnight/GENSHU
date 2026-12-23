import type { Metadata } from "next";
import { BRAND_IDENTITY } from "@/lib/brand";
import { buildBrandJsonLd, SITE_URL, langAlternates } from "@/lib/seoRoutes";
import { BrandPageClient } from "@/components/brand/BrandPageClient";

export const metadata: Metadata = {
  title: "品牌故事與常見問答",
  description: "為什麼做 GENSHU？不同流派並列、不販賣焦慮，陪你看懂命盤然後好好生活。轉職、合盤、自學與顧問的常見問題，都在這一頁回答。有問題也歡迎寫信來聊聊。",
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
    languages: langAlternates("/brand"),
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
