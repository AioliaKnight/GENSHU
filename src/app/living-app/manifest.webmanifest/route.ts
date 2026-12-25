import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    {
      id: "/living-app",
      name: "玄樞物語 GENSHU CHRONICLES",
      short_name: "玄樞物語",
      description:
        "以真實八字、星盤、紫微十二宮與人類圖驅動的獨立活盤物語 RPG App。",
      start_url: "/living-app",
      scope: "/living-app",
      display: "standalone",
      orientation: "portrait",
      background_color: "rgb(11 12 16)",
      theme_color: "rgb(217 43 43)",
      lang: "zh-Hant",
      icons: [
        { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
    },
    {
      headers: {
        "Content-Type": "application/manifest+json; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
      },
    },
  );
}
