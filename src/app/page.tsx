import type { Metadata } from "next";
import { StudioAppClient } from "@/components/StudioAppClient";
import { buildRouteJsonLd, buildRouteMetadata } from "@/lib/seoRoutes";

export const metadata: Metadata = buildRouteMetadata("overview");

export default function HomePage() {
  const jsonLd = buildRouteJsonLd("overview");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <StudioAppClient initialTab="overview" />
    </>
  );
}
