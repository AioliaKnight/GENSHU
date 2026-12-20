import type { Metadata } from "next";
import { LoginScreenClient } from "@/components/auth/LoginScreenClient";

export const metadata: Metadata = {
  title: "帳號登入與雲端同步",
  description:
    "使用 Google、Apple 或 Email 登入單一 GENSHU 帳號，透過受權限隔離保護的雲端金庫跨裝置同步命盤檔案、占卜日誌與活盤紀錄；亦可免註冊離線使用。",
  alternates: { canonical: "/login" },
  robots: { index: false, follow: true },
};

export default function LoginPage() {
  return <LoginScreenClient />;
}
