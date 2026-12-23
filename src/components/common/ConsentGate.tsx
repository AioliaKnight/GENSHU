"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { LEGAL_META } from "@/lib/legal";

const CONSENT_KEY = "genshu_terms_consent_v1";

/**
 * 活盤實驗室首次進入同意（Lee 2026-12-23：僅活盤頁，不全站彈）：非醫療非諮商劃界 + 條款同意紀錄（本機儲存，含同意時間與條款版本）。條款劃界文字常駐 /terms。
 */
export function ConsentGate() {
  const [visible, setVisible] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(CONSENT_KEY)) setVisible(true);
    } catch {
      // storage unavailable: do not block
    }
  }, []);

  if (!visible) return null;

  const agree = () => {
    try {
      window.localStorage.setItem(
        CONSENT_KEY,
        JSON.stringify({ agreedAt: new Date().toISOString(), termsVersion: LEGAL_META.termsVersion }),
      );
    } catch {
      // ignore
    }
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="使用前先說清楚"
      className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center bg-black/45 px-4 pb-[calc(6.5rem+env(safe-area-inset-bottom))] sm:pb-0"
    >
      <div className="w-full max-w-md rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 space-y-3">
        <h2 className="font-serif-editorial text-lg font-bold text-[var(--text-main)]">
          使用前，先說清楚
        </h2>
        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
          GENSHU 是自我探索與娛樂參考工具，不是醫療、不是心理諮商，也不是投資或法律建議；所有解讀不保證準度，重要決定請諮詢合格專業人員。
        </p>
        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
          若你正處於情緒危機，請撥打安心專線 1925、生命線 1995 或張老師 1980，你值得被好好接住。
        </p>
        <label className="flex items-start gap-2 text-sm text-[var(--text-main)] cursor-pointer">
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0"
          />
          <span>
            我已閱讀並同意
            <Link href="/terms" className="underline underline-offset-2 mx-1">
              服務條款（版本 {LEGAL_META.termsVersion}）
            </Link>
            與
            <Link href="/privacy" className="underline underline-offset-2 mx-1">
              隱私權政策
            </Link>
            ，理解上述劃界。
          </span>
        </label>
        <button
          type="button"
          disabled={!checked}
          onClick={agree}
          className="btn-imperial w-full rounded-xl px-4 py-2.5 text-sm font-semibold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
        >
          同意，開始使用
        </button>
      </div>
    </div>
  );
}
