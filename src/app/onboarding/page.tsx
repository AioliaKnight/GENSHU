import type { Metadata } from "next";
import { RitualOnboardingClient } from "@/components/onboarding/RitualOnboardingClient";

export const metadata: Metadata = {
  title: "啟盤儀式・四步開啟你的天賦字卡",
  description:
    "GENSHU · 玄樞極簡四步啟盤儀式：依序校準出生日期、精準時刻與經緯真太陽時，透過天文星軌過場動畫，即刻生成專屬原廠三印與十脈典藏藝術字卡。",
  alternates: { canonical: "/onboarding" },
};

export default function OnboardingPage() {
  return <RitualOnboardingClient />;
}
