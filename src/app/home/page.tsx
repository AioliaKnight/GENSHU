import type { Metadata } from "next";
import { AppHomeClient } from "@/components/home/AppHomeClient";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";

export const metadata: Metadata = {
  title: "APP 首頁・今日覺察書房",
  description: `GENSHU · 玄樞隨身 APP 首頁：集中檢視目前命造、每日塔羅、十二時辰吉時、15 秒活盤脈搏、Google 雲端備份同步與全部 20 座專館（內建 ${KB_MANIFEST.dbFileCount} 座典籍庫）。`,
  alternates: { canonical: "/home" },
};

export default function AppHomePage() {
  return <AppHomeClient />;
}
