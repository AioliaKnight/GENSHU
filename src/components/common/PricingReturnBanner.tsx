"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Clock, AlertCircle } from "lucide-react";

export function PricingReturnBanner() {
  const searchParams = useSearchParams();
  const payment = searchParams.get("payment");

  if (payment !== "success" && payment !== "pending" && payment !== "failed") {
    return null;
  }

  if (payment === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-[var(--accent-brand)]/45 bg-[var(--accent-brand)]/10 px-4 py-3.5 text-sm text-[var(--text-main)] flex items-start gap-3"
      >
        <CheckCircle2 className="w-5 h-5 tone-brand shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-medium">已收到您的付款完成通知</p>
          <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
            系統正在核驗付款通知並同步您的會員權益。請使用結帳時填寫的相同 Email 登入帳號，即可於{" "}
            <Link href="/overview" className="tone-brand underline underline-offset-2">
              原廠總論工作台
            </Link>{" "}
            查看完整內容；若 5 分鐘內尚未開通，請聯繫{" "}
            <Link href="/support" className="tone-brand underline underline-offset-2">
              客服支援
            </Link>
            。
          </p>
        </div>
      </div>
    );
  }

  if (payment === "pending") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-[var(--border-strong)] surface-elevated px-4 py-3.5 text-sm text-[var(--text-main)] flex items-start gap-3"
      >
        <Clock className="w-5 h-5 tone-gold shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-medium">付款狀態確認中</p>
          <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
            我們正在等待金流系統回傳交易確認結果。若您採用轉帳或超商繳費，完成繳款後系統將自動核驗並通知您。
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      role="alert"
      className="rounded-2xl border border-[var(--accent-vermilion)]/45 bg-[var(--accent-vermilion)]/10 px-4 py-3.5 text-sm text-[var(--text-main)] flex items-start gap-3"
    >
      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-[var(--accent-vermilion)]" />
      <div className="space-y-1">
        <p className="font-medium">本次付款未完成或已取消</p>
        <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
          本次交易未成立且不會扣款。如需重新嘗試或協助，請隨時透過{" "}
          <Link href="/support" className="tone-brand underline underline-offset-2">
            支援中心
          </Link>{" "}
          與我們聯繫。
        </p>
      </div>
    </div>
  );
}
