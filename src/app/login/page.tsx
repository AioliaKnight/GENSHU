import type { Metadata } from "next";
import { LoginScreenClient } from "@/components/auth/LoginScreenClient";

export const metadata: Metadata = {
  title: "帳號登入與雲端同步",
  description:
    "登入 GENSHU · 玄樞 Google 帳號，透過個人 Google Drive 隱藏空間跨裝置同步備份命造檔案、占卜日誌與活盤紀錄，或免註冊直接進入 APP。",
  alternates: { canonical: "/login" },
  robots: { index: false, follow: true },
};

export default function LoginPage() {
  return <LoginScreenClient />;
}
