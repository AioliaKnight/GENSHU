import type { Metadata, Viewport } from "next";
import { TarotAppShell } from "@/features/tarot/app/TarotAppShell";
import { TAROT_APP_CONFIG } from "@/features/tarot/app/standaloneConfig";
import { SITE_BRAND, SITE_URL, buildTarotAppJsonLd, getStandaloneChildApp, langAlternates } from "@/lib/seoRoutes";

const tarotChildApp = getStandaloneChildApp("tarot-app");
const canonicalUrl = `${SITE_URL}${tarotChildApp.path}`;

// Daily date-bound content (briefing / daily card) must render per-request:
// static prerender bakes build-day text and hydration mismatches (#418) after midnight Taipei.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: tarotChildApp.title },
  description: tarotChildApp.description,
  keywords: tarotChildApp.keywords,
  manifest: TAROT_APP_CONFIG.manifestPath,
  alternates: {
    canonical: tarotChildApp.path,
    languages: langAlternates(tarotChildApp.path),
  },
  openGraph: {
    type: "website",
    locale: "zh_TW",
    url: canonicalUrl,
    siteName: SITE_BRAND,
    title: tarotChildApp.title,
    description: tarotChildApp.description,
  },
  twitter: {
    card: "summary_large_image",
    title: tarotChildApp.title,
    description: tarotChildApp.description,
  },
  icons: {
    icon: [
      { url: TAROT_APP_CONFIG.icons.icon192, sizes: "192x192", type: "image/png" },
      { url: TAROT_APP_CONFIG.icons.icon512, sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: TAROT_APP_CONFIG.icons.appleTouch, sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: {
    capable: true,
    title: TAROT_APP_CONFIG.brandName,
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  themeColor: TAROT_APP_CONFIG.themeColor,
  viewportFit: "cover",
};

export default function StandaloneTarotAppPage() {
  const jsonLd = buildTarotAppJsonLd();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TarotAppShell mode="standalone" initialTab="today" />
    </>
  );
}
