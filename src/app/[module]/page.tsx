import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StudioAppClient } from "@/components/StudioAppClient";
import { ModuleGuideSection } from "@/components/ModuleGuideSection";
import { getModuleGuide } from "@/lib/moduleGuides";
import {
  buildRouteJsonLd,
  buildRouteMetadata,
  getStudioRouteBySlug,
  MODULE_SLUGS,
} from "@/lib/seoRoutes";

export const dynamicParams = false;

export function generateStaticParams(): Array<{ module: string }> {
  return MODULE_SLUGS.map((slug) => ({ module: slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ module: string }>;
}): Promise<Metadata> {
  const { module: slug } = await params;
  const route = getStudioRouteBySlug(slug);
  if (!route) return {};
  return buildRouteMetadata(route.tab);
}

export default async function StudioModulePage({
  params,
}: {
  params: Promise<{ module: string }>;
}) {
  const { module: slug } = await params;
  const route = getStudioRouteBySlug(slug);
  if (!route) {
    notFound();
  }

  const jsonLd = buildRouteJsonLd(route.tab);
  const guide = getModuleGuide(route.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <StudioAppClient initialTab={route.tab} />
      {guide ? <ModuleGuideSection guide={guide} /> : null}
    </>
  );
}
