import { NextResponse } from "next/server";
import { TAROT_APP_CONFIG } from "@/features/tarot/app/standaloneConfig";

export function GET() {
  const manifest = {
    name: `${TAROT_APP_CONFIG.brandName} · ${TAROT_APP_CONFIG.brandNameZh}`,
    short_name: "GENSHU TAROT",
    description: TAROT_APP_CONFIG.tagline,
    id: TAROT_APP_CONFIG.appId,
    start_url: TAROT_APP_CONFIG.standalonePath,
    scope: TAROT_APP_CONFIG.standalonePath,
    display: "standalone",
    orientation: "portrait",
    background_color: TAROT_APP_CONFIG.themeColor,
    theme_color: TAROT_APP_CONFIG.themeColor,
    icons: [
      {
        src: TAROT_APP_CONFIG.icons.icon192,
        sizes: "192x192",
        type: "image/png",
        purpose: "any maskable",
      },
      {
        src: TAROT_APP_CONFIG.icons.icon512,
        sizes: "512x512",
        type: "image/png",
        purpose: "any maskable",
      },
    ],
  };

  return NextResponse.json(manifest, {
    headers: {
      "Content-Type": "application/manifest+json; charset=utf-8",
      "Cache-Control": "no-cache, no-store, must-revalidate",
    },
  });
}
