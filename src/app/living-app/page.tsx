import type { Metadata, Viewport } from "next";
import { LivingAppShell } from "@/features/living/LivingAppShell";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "玄樞物語 GENSHU CHRONICLES｜獨立活盤 RPG App" },
  description:
    "以你的八字、星盤、紫微十二宮與人類圖即時驅動的獨立活盤 RPG：專屬四幕讀心序章、十二聖殿 52 題心測交涉、五維心性與靈獸羈絆系統。",
  manifest: "/living-app/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "玄樞物語",
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  themeColor: "rgb(11 12 16)",
  viewportFit: "cover",
};

export default function StandaloneLivingAppPage() {
  return <LivingAppShell />;
}
