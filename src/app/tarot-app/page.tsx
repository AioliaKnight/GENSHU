import type { Metadata, Viewport } from "next";
import { TarotAppShell } from "@/features/tarot/app/TarotAppShell";
import { TAROT_APP_CONFIG } from "@/features/tarot/app/standaloneConfig";

export const metadata: Metadata = {
  title: `${TAROT_APP_CONFIG.brandName} · ${TAROT_APP_CONFIG.brandNameZh}`,
  description: TAROT_APP_CONFIG.tagline,
  manifest: TAROT_APP_CONFIG.manifestPath,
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
  return <TarotAppShell mode="standalone" initialTab="today" />;
}
