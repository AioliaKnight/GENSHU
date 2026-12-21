"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AppDialog } from "@/components/common/AppDialog";
import { BrandEmblem } from "@/components/common/BrandEmblem";
import { PRICING_PLANS, isPaywallEnforced, type PlanTier } from "@/lib/entitlements";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import { SUBSCRIPTION_COMPLIANCE_SUMMARY } from "@/lib/legal";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Crown,
  Info,
  Lock,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

interface PricingModalProps {
  open: boolean;
  currentTier: PlanTier;
  onSelectTier: (tier: PlanTier) => void;
  onClose: () => void;
}

const COMPARE_ROWS: { label: string; free: string; pro: string; master: string }[] = [
  { label: "原廠總論・六維雷達・宋版命格分享卡", free: "完整開放", pro: "完整開放", master: "完整開放" },
  { label: "東西十脈交叉印證矩陣", free: "前 3 大維度", pro: "全部 6 維＋分歧解析", master: "全部 6 維＋原典權重明細" },
  { label: "偉特塔羅・卡巴拉生命之樹・北歐 24 盧恩", free: "完整開放", pro: "完整開放", master: "完整開放＋顧問解析模式" },
  { label: "五行開運水晶・符印鎖屏・康熙命名工坊", free: "完整開放", pro: "完整開放", master: "完整開放＋高解析交付" },
  { label: "未來三年年度藍圖 × 四季攻守曆 × 財官節奏", free: "—", pro: "完整專卷", master: "完整專卷" },
  { label: "六大人生專論", free: "性格・事業・健康・貴人", pro: "六大專論全開", master: "六大專論全開" },
  { label: "八字經典原典詳批・45 年人生運勢曲線", free: "近 7 年預覽", pro: "45 年完整全圖", master: "45 年完整全圖" },
  { label: "紫微三代疊宮・雙人三脈合盤・7 日專屬擇吉", free: "基礎命盤", pro: "完整解鎖", master: "完整解鎖" },
  { label: "親友與客戶檔案庫・自訂署名命書匯出", free: "2 組檔案", pro: "無限親友檔案", master: "完整顧問工作台與署名命書" },
];

export function PricingModal({
  open,
  currentTier,
  onSelectTier,
  onClose,
}: PricingModalProps) {
  const [billing, setBilling] = useState<"monthly" | "yearly">("yearly");
  const [processingTier, setProcessingTier] = useState<PlanTier | null>(null);
  const checkoutAbortRef = useRef<AbortController | null>(null);
  useEffect(() => {
    if (!open) checkoutAbortRef.current?.abort();
  }, [open]);
  useEffect(() => () => checkoutAbortRef.current?.abort(), []);
  const [notice, setNotice] = useState<string | null>(null);
  const [showCompare, setShowCompare] = useState(false);
  const [showSandboxHint, setShowSandboxHint] = useState(false);

  const enforced = isPaywallEnforced();

  const handleRestorePurchases = () => {
    if (currentTier !== "free") {
      setNotice(
        `已確認「${currentTier === "master" ? "顧問旗艦版 Master" : "深度覺察版 Pro"}」方案生效中。更換裝置時，於原訂購平台登入同一帳號即可同步權益。`
      );
      return;
    }
    setNotice(
      "未偵測到本機有效訂閱紀錄。若您曾透過 App Store、Google Play 或原訂購帳號購買，請確認登入相同商店帳號後重試，或前往支援中心查詢回復購買步驟。"
    );
  };

  const handleCheckout = async (tier: PlanTier) => {
    if (tier === "free") {
      onSelectTier("free");
      setNotice("已切換回免費探索版。");
      return;
    }

    checkoutAbortRef.current?.abort();
    const controller = new AbortController();
    checkoutAbortRef.current = controller;
    setProcessingTier(tier);
    setNotice(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({ tier, billingCycle: billing, provider: "stripe" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setNotice(data.error || "結帳初始化失敗，請稍後再試。");
        return;
      }
      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
        return;
      }
      onSelectTier(data.activatedTier || tier);
      setNotice(
        data.message ||
          `已啟用「${tier === "master" ? "顧問旗艦版 Master" : "深度覺察版 Pro"}」，全卷深度解析已解鎖。`
      );
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setNotice("連線異常，請稍後再試。");
    } finally {
      if (checkoutAbortRef.current === controller) setProcessingTier(null);
    }
  };

  return (
    <AppDialog
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      title="GENSHU | 玄樞 · 會員與顧問方案"
      description="基礎功能免費開放。需要更長遠的時間軸推演、深度合盤與顧問工具時，再依需求升級。"
      icon={<BrandEmblem size={22} variant="seal" />}
      maxWidthClass="sm:max-w-4xl"
      contentClassName="max-h-[92dvh]"
    >
      <div className="p-4 sm:p-5 space-y-5">
        {/* Trust & Brand Assurance Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px] px-3.5 py-2.5 rounded-[3px] reading-well border border-[var(--border-subtle)]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-main)]">
              <Sparkles className="w-3.5 h-3.5 tone-brand" />
              天文曆法校準・{KB_MANIFEST.dbFileCount} 部東西方經典
            </span>
            <span className="inline-flex items-center gap-1">
              <Lock className="w-3 h-3 tone-brand" />
              生辰檔案本機私密保存
            </span>
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 tone-gold" />
              無綁約・隨時可取消
            </span>
          </div>

          {!enforced && (
            <button
              type="button"
              onClick={() => setShowSandboxHint((v) => !v)}
              className="text-[11.5px] tone-brand font-bold inline-flex items-center gap-1 cursor-pointer hover:underline"
            >
              <Info className="w-3.5 h-3.5" />
              開放體驗說明
            </button>
          )}
        </div>

        {showSandboxHint && !enforced && (
          <div className="text-xs text-[var(--text-secondary)] surface-elevated rounded-[3px] p-3.5 leading-relaxed border border-[var(--accent-brand)]/35">
            開放預覽期間，點擊任一方案即可體驗完整 Pro／Master 功能，不會產生扣款，也可隨時切回免費探索版。
          </div>
        )}

        {/* Billing Cycle & Payment Provider Selector */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-[3px] p-1 surface-elevated text-xs border border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              className={`px-3.5 py-1.5 rounded-[4px] font-bold cursor-pointer transition-colors ${
                billing === "monthly" ? "btn-imperial" : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              月繳方案
            </button>
            <button
              type="button"
              onClick={() => setBilling("yearly")}
              className={`px-3.5 py-1.5 rounded-[4px] font-bold cursor-pointer flex items-center gap-1.5 transition-colors ${
                billing === "yearly" ? "btn-imperial" : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              <span>年繳方案</span>
              <span
                className={`text-[11.5px] px-1.5 py-0.5 rounded-full font-bold ${
                  billing === "yearly"
                    ? "bg-[#f7f3eb]/20 text-[#f7f3eb]"
                    : "bg-[var(--accent-brand-bg)] tone-brand"
                }`}
              >
                年繳最高約省 31%
              </span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[4px] surface-elevated border border-[var(--border-subtle)] text-[var(--text-muted)]">
              <ShieldCheck className="w-3.5 h-3.5 tone-brand" />
              {enforced ? "依官方平台安全計費管道結帳" : "開放體驗模式・免費預覽全方案"}
            </span>
            <button
              type="button"
              onClick={handleRestorePurchases}
              className="px-2.5 py-1.5 rounded-[4px] surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] text-[var(--text-secondary)] hover:text-[var(--text-main)] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 tone-brand" />
              回復購買
            </button>
          </div>
        </div>

        {notice && (
          <div className="notice-banner px-3.5 py-2.5 text-xs tone-brand font-medium">
            {notice}
          </div>
        )}

        {/* CIS v7.0 Plan Cards (Song Ru-Ware Celadon for Pro, Special Obsidian & Gold for Master) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PRICING_PLANS.map((plan) => {
            const isCurrent = currentTier === plan.tier;
            const isPro = plan.tier === "pro";
            const isMaster = plan.tier === "master";
            const displayPrice =
              plan.monthlyPriceTwd === 0
                ? "NT$ 0"
                : billing === "yearly"
                ? `NT$ ${plan.yearlyPriceTwd.toLocaleString()}`
                : `NT$ ${plan.monthlyPriceTwd}`;
            const priceUnit =
              plan.monthlyPriceTwd === 0 ? "" : billing === "yearly" ? "/ 年" : "/ 月";
            const monthlyEquiv =
              plan.monthlyPriceTwd > 0 ? Math.round(plan.yearlyPriceTwd / 12) : 0;

            return (
              <div
                key={plan.tier}
                className={`relative overflow-hidden rounded-[3px] p-5 flex flex-col justify-between gap-4 border transition-colors ${
                  isPro
                    ? "antique-frame archival-corner-frame border-2 border-[var(--accent-brand)] bg-[var(--bg-card)]"
                    : isMaster
                    ? "surface-obsidian-gold"
                    : "surface-elevated border-[var(--border-subtle)]"
                }`}
              >
                {isPro && <div className="song-hero-glaze" aria-hidden="true" />}
                <div className="relative z-10 space-y-3">
                  <div className="space-y-1.5">
                    <div className="min-h-[24px] flex items-center justify-between gap-2">
                      {plan.badge ? (
                        <span
                          className={`text-xs px-2.5 py-0.5 rounded-md font-bold whitespace-nowrap ${
                            isPro
                              ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]"
                              : "bg-[var(--gold-on-dark)]/15 text-[var(--gold-on-dark)] border border-[var(--gold-on-dark)]/40"
                          }`}
                        >
                          {plan.badge}
                        </span>
                      ) : (
                        <span className="tag-neutral text-xs px-2 py-0.5 rounded-md">
                          免費體驗
                        </span>
                      )}
                      {isMaster && (
                        <span className="inline-flex items-center gap-1.5">
                          <BrandEmblem size={20} variant="obsidian" />
                          <Crown className="w-4 h-4 text-[var(--gold-on-dark)] shrink-0" />
                        </span>
                      )}
                    </div>
                    <h4
                      className={`font-serif-editorial font-bold text-base tracking-[0.03em] leading-snug ${
                        isMaster ? "text-[var(--gold-on-dark)]" : "text-[var(--text-main)]"
                      }`}
                    >
                      {plan.name}
                    </h4>
                  </div>
                  <p
                    className={`text-xs leading-relaxed ${
                      isMaster ? "text-[#d6cfc3]" : "text-[var(--text-muted)]"
                    }`}
                  >
                    {plan.tagline}
                  </p>

                  <div className="pt-1">
                    <div className="flex items-baseline gap-1">
                      <span
                        className={`text-2xl font-mono font-bold ${
                          isMaster ? "text-[#f0ebe2]" : "text-[var(--text-main)]"
                        }`}
                      >
                        {displayPrice}
                      </span>
                      {plan.monthlyPriceTwd > 0 && (
                        <span
                          className={`text-xs ${
                            isMaster ? "text-[#a8987e]" : "text-[var(--text-muted)]"
                          }`}
                        >
                          {priceUnit}
                        </span>
                      )}
                    </div>
                    {plan.monthlyPriceTwd > 0 && (
                      <div
                        className={`text-[11.5px] mt-0.5 ${
                          isMaster ? "text-[#a8987e]" : "text-[var(--text-muted)]"
                        }`}
                      >
                        {billing === "yearly"
                          ? `平均約 NT$ ${monthlyEquiv} / 月（現省 NT$ ${(
                              plan.monthlyPriceTwd * 12 -
                              plan.yearlyPriceTwd
                            ).toLocaleString()} / 年）`
                          : `約 ${plan.monthlyPriceUsd} USD / 月 · 自動續訂可隨時取消`}
                      </div>
                    )}
                  </div>

                  <ul
                    className={`space-y-2 pt-3 border-t text-xs ${
                      isMaster
                        ? "border-[var(--gold-on-dark)]/20 text-[#e6dfd2]"
                        : "border-[var(--border-subtle)] text-[var(--text-secondary)]"
                    }`}
                  >
                    {plan.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <Check
                          className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                            isMaster ? "text-[var(--gold-on-dark)]" : "tone-brand"
                          }`}
                        />
                        <span className="leading-snug">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  disabled={processingTier !== null}
                  onClick={() => handleCheckout(plan.tier)}
                  className={`relative z-10 w-full py-2.5 px-4 rounded-[3px] text-xs font-bold cursor-pointer transition-colors active:scale-[0.98] ${
                    isCurrent
                      ? isMaster
                        ? "bg-[var(--gold-on-dark)]/20 text-[var(--gold-on-dark)] border border-[var(--gold-on-dark)]/50"
                        : "bg-[var(--accent-brand-bg)] tone-brand border border-[var(--accent-brand)]/40"
                      : isPro
                      ? "btn-imperial"
                      : isMaster
                      ? "btn-obsidian-gold"
                      : "surface-card border border-[var(--border-strong)] text-[var(--text-main)] hover:border-[var(--accent-brand)]"
                  }`}
                >
                  {processingTier === plan.tier
                    ? "啟用中..."
                    : isCurrent
                    ? "✓ 目前使用此方案"
                    : plan.ctaLabel}
                </button>
              </div>
            );
          })}
        </div>

        {/* Collapsible Feature Comparison Matrix */}
        <div className="border-t border-[var(--border-subtle)] pt-3">
          <button
            type="button"
            onClick={() => setShowCompare((v) => !v)}
            className="w-full py-2.5 px-3.5 rounded-[3px] reading-well hover:border-[var(--border-strong)] border border-[var(--border-subtle)] text-xs font-bold flex items-center justify-between cursor-pointer text-[var(--text-main)]"
          >
            <span>查看完整方案權益對照表</span>
            {showCompare ? (
              <ChevronUp className="w-4 h-4 tone-brand" />
            ) : (
              <ChevronDown className="w-4 h-4 tone-brand" />
            )}
          </button>

          {showCompare && (
            <div className="mt-3 space-y-1.5">
              <div className="sm:hidden text-[11.5px] text-[var(--text-muted)] text-right">左右滑動比較各方案權益</div>
              <div className="overflow-x-auto mobile-scroll-x rounded-[3px] border border-[var(--border-subtle)]">
              <table className="w-full min-w-[480px] text-xs border-collapse bg-[var(--bg-card)]">
                <thead>
                  <tr className="border-b border-[var(--border-strong)] text-left bg-[var(--bg-card-elevated)]">
                    <th className="py-2.5 px-3 text-[var(--text-muted)]">解析項目</th>
                    <th className="py-2.5 px-2.5 text-center text-[var(--text-secondary)]">免費探索版</th>
                    <th className="py-2.5 px-2.5 text-center tone-brand font-bold">深度探索版 Pro</th>
                    <th className="py-2.5 px-3 text-center tone-gold font-bold">專業顧問版 Master</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]/60">
                  {COMPARE_ROWS.map((row) => (
                    <tr key={row.label}>
                      <td className="py-2.5 px-3 font-medium text-[var(--text-main)]">{row.label}</td>
                      <td className="py-2.5 px-2.5 text-center text-[var(--text-muted)]">{row.free}</td>
                      <td className="py-2.5 px-2.5 text-center font-bold tone-brand">{row.pro}</td>
                      <td className="py-2.5 px-3 text-center font-bold tone-gold">{row.master}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          )}
        </div>

        {/* Dual-Platform Store Subscription Disclosure (Apple 3.1.2 & Google Play Billing) */}
        <div className="rounded-[3px] reading-well border border-[var(--border-subtle)] p-3.5 text-[11.5px] leading-[1.75] text-[var(--text-muted)] space-y-2">
          <p>{SUBSCRIPTION_COMPLIANCE_SUMMARY}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-semibold">
            <Link href="/terms#subscriptions" onClick={onClose} className="tone-brand hover:underline">
              服務條款與自動續訂規範
            </Link>
            <Link href="/privacy" onClick={onClose} className="tone-brand hover:underline">
              隱私權保護政策
            </Link>
            <Link href="/support" onClick={onClose} className="text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:underline">
              回復購買與取消教學
            </Link>
          </div>
        </div>
      </div>
    </AppDialog>
  );
}
