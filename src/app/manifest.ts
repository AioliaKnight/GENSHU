import type { MetadataRoute } from "next";
import { BRAND_IDENTITY } from "@/lib/brand";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import { GENSHU_PALETTE } from "@/lib/palette";

/**
 * GENSHU · 玄樞 — Official Web App Manifest (PWA Standalone Experience)
 *
 * Single source of truth for `/manifest.webmanifest` (no colliding static file in `public/`).
 * Bound directly to BRAND_IDENTITY, KB_MANIFEST, and GENSHU_PALETTE CIS v6.2 tokens.
 * - `start_url` opens directly into the App Home (`/home?source=pwa`) for native-like launch flow.
 * - `id` remains `"/?source=pwa"` so existing Home Screen installs upgrade smoothly without duplicates.
 * - Dedicated `/icon-512-maskable.png` places the F6 celadon emblem inside the W3C safe zone.
 */
type ExtendedManifest = MetadataRoute.Manifest & {
  launch_handler?: {
    client_mode: string | string[];
  };
};

export default function manifest(): ExtendedManifest {
  return {
    id: "/?source=pwa",
    name: `${BRAND_IDENTITY.fullName}｜你的天賦出廠手冊`,
    short_name: `${BRAND_IDENTITY.enName} ${BRAND_IDENTITY.zhName}`,
    description: `你的天賦出廠手冊｜結合天文曆法實算與 ${KB_MANIFEST.dbFileCount} 座古典原典庫的東西十脈交叉論證平台，涵蓋八字四參合、紫微四化互飛、易經八卦梅花、高精度天文星曆西洋星盤、人類圖、78 張實圖塔羅、專屬擇吉、開運水晶與康熙命名工坊`,
    start_url: "/home?source=pwa",
    scope: "/",
    display: "standalone",
    display_override: ["window-controls-overlay", "standalone", "minimal-ui"],
    launch_handler: {
      client_mode: ["navigate-existing", "auto"],
    },
    prefer_related_applications: false,
    orientation: "any",
    background_color: GENSHU_PALETTE.yang.canvas,
    theme_color: GENSHU_PALETTE.yang.brand,
    lang: "zh-Hant",
    dir: "ltr",
    categories: ["lifestyle", "utilities", "education", "reference"],
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512-maskable.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
    shortcuts: [
      {
        name: "APP 首頁・今日書房",
        short_name: "APP 首頁",
        description: "檢視目前命造、今日塔羅、吉時、活盤打卡與 Google 雲端備份",
        url: "/home",
        icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }],
      },
      {
        name: "原廠總論・十脈出廠手冊",
        short_name: "原廠總論",
        description: "檢視東西十脈合參天賦出廠手冊與核心總論",
        url: "/overview",
        icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }],
      },
      {
        name: "八字原局・三大古籍",
        short_name: "八字原局",
        description: "檢視四柱原局、四參合喜用、窮通寶鑑與三命通會",
        url: "/bazi",
        icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }],
      },
      {
        name: "紫微斗數・飛星四化",
        short_name: "紫微斗數",
        description: "十二宮三方四正、四化飛星與古籍實盤命中",
        url: "/ziwei",
        icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }],
      },
      {
        name: "GENSHU | TAROT・玄樞塔羅",
        short_name: "玄樞塔羅",
        description: "78 張 1909 偉特原典塔羅、今日一牌、牌典與占卜日誌",
        url: "/tarot",
        icons: [{ src: "/tarot/brand/app-icon-192.png", sizes: "192x192", type: "image/png" }],
      },
      {
        name: "專屬擇吉・黃曆吉時",
        short_name: "專屬擇吉",
        description: "依八字喜用神加權精選未來行動黃金日與吉時",
        url: "/timing",
        icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }],
      },
    ],
  };
}
