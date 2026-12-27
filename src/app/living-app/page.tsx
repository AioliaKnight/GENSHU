import type { Metadata, Viewport } from "next";
import { GenshuGameHost } from "@/features/genshu-game/GenshuGameHost";
import { GENSHU_PALETTE } from "@/lib/palette";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "玄樞物語 GENSHU CHRONICLES｜星圖渾天 2D 命理卡牌 RPG" },
  description:
    "結合 Godot 4 與 GENSHU 古典排盤引擎的原創星圖渾天 2D 命理牌組構築 RPG：紫微十二宮 × 黃道十二宮主線劇本、40 張十神五行卡牌與五大本命個性化主題。",
  manifest: "/living-app/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "玄樞物語",
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  themeColor: GENSHU_PALETTE.yin.canvas,
  viewportFit: "cover",
};

export default function StandaloneLivingAppPage() {
  return <GenshuGameHost />;
}
