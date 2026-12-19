import type { Metadata } from "next";
import { LoginScreenClient } from "@/components/auth/LoginScreenClient";

export const metadata: Metadata = {
  title: "帳號登入與雲端同步",
  description:
    "登入 Google 帳號，透過個人 Google Drive 跨裝置同步命盤檔案、占卜日誌與活盤紀錄；也可以免註冊直接使用。",
  alternates: { canonical: "/login" },
  robots: { index: false, follow: true },
};

export default function LoginPage() {
  return <LoginScreenClient />;
}
