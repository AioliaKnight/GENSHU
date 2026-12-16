import type { MetadataRoute } from "next";
import { BRAND_IDENTITY } from "@/lib/brand";
import { GENSHU_PALETTE } from "@/lib/palette";

/**
 * GENSHU · 玄樞 — Official Web App Manifest (PWA Standalone Experience)
 *
 * Enables 1-tap "Add to Home Screen" on iOS Safari / Android Chrome / Desktop Edge
 * with Song Ru-Ware Celadon theme color and Archival Xuan-Paper launch splash.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${BRAND_IDENTITY.fullName}｜你的天賦出廠手冊`,
    short_name: BRAND_IDENTITY.enName,
    description: BRAND_IDENTITY.tagline,
    start_url: "/overview",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: GENSHU_PALETTE.yang.canvas,
    theme_color: GENSHU_PALETTE.yang.brand,
    lang: "zh-Hant",
    categories: ["lifestyle", "education", "productivity"],
    icons: [
      {
        src: "/brand/genshu-icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/brand/genshu-icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "原廠總論",
        short_name: "總論",
        description: "檢視東西十脈合參天賦出廠手冊",
        url: "/overview",
      },
      {
        name: "東西論證",
        short_name: "論證",
        description: "六大維度東西十脈交叉驗證矩陣",
        url: "/cross",
      },
      {
        name: "偉特塔羅",
        short_name: "塔羅",
        description: "78 張實圖塔羅抽牌與 3D 卡巴拉投影",
        url: "/tarot",
      },
      {
        name: "AI 面相觀氣",
        short_name: "面相",
        description: "100% 本機零上傳 478 點 3D 面相與氣色解析",
        url: "/face",
      },
    ],
  };
}
