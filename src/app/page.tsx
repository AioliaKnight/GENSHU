import type { Metadata } from "next";
import { LandingPageClient } from "@/components/landing/LandingPageClient";
import { buildLandingJsonLd, buildLandingMetadata } from "@/lib/seoRoutes";

export const metadata: Metadata = buildLandingMetadata();

export default function HomePage() {
  const jsonLd = buildLandingJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LandingPageClient />
    </>
  );
}
