import type { Metadata } from "next";
import { BRAND_IDENTITY } from "@/lib/brand";
import { SITE_URL } from "@/lib/seoRoutes";
import { BrandPageClient } from "@/components/brand/BrandPageClient";

export const metadata: Metadata = {
  title: `品牌介紹｜${BRAND_IDENTITY.fullName} — ${BRAND_IDENTITY.shortSubtitle}`,
  description: `${BRAND_IDENTITY.brandStory.headline} ${BRAND_IDENTITY.brandStory.subheadline}`,
  alternates: {
    canonical: `${SITE_URL}/brand`,
  },
  openGraph: {
    title: `品牌介紹｜${BRAND_IDENTITY.fullName}`,
    description: BRAND_IDENTITY.brandStory.subheadline,
    url: `${SITE_URL}/brand`,
    type: "website",
  },
};

export default function BrandPage() {
  return <BrandPageClient />;
}
