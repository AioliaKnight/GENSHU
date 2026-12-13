"use client";

import React, { useEffect, useRef, useState } from "react";
import { AppDialog } from "@/components/common/AppDialog";
import { PRICING_PLANS, isPaywallEnforced, type PlanTier } from "@/lib/entitlements";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import {
  Check,
  ChevronDown,
  ChevronUp,
  CreditCard,
  Crown,
  Info,
  Lock,
  ShieldCheck,
  Sparkles,
  Wallet,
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
  { label: "六大人生專論（含財富風控與理想伴侶畫像）", free: "性格・事業・健康・貴人", pro: "六大專論全開", master: "六大專論全開" },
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
  const [provider, setProvider] = useState<"stripe" | "ecpay" | "binance_pay">("stripe");
  const [processingTier, setProcessingTier] = useState<PlanTier | null>(null);
  const checkoutAbortRef = useRef<AbortController | null>(null);
  useEffect(() => { if (!open) checkoutAbortRef.current?.abort(); }, [open]);
  useEffect(() => () => checkoutAbortRef.current?.abort(), []);
  const [notice, setNotice] = useState<string | null>(null);
  const [showCompare, setShowCompare] = useState(false);
  const [showSandboxHint, setShowSandboxHint] = useState(false);

  const enforced = isPaywallEnforced();

  const handleCheckout = async (tier: PlanTier) => {
    if (tier === "free") {
      onSelectTier("free");
      setNotice("已切換回探索入門版。");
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
        body: JSON.stringify({ tier, billingCycle: billing, provider }),
      });
      const data = await res.json();
      if (!res.ok) {
        setNotice(data.error || "結帳失敗");
        return;
      }
      if (data.checkoutUrl) {
        window.location.href = data.checkoutUrl;
        return;
      }
      onSelectTier(data.activatedTier || tier);
      setNotice(data.message || `已成功啟用 ${tier === "master" ? "Master 顧問旗艦版" : "Pro 深度覺察版"}！`);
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
      title="GENSHU · 天機玄樞｜會員與顧問方案"
      description="解鎖屬於你的完整人生說明書——從個人深度覺察，到專業命理顧問工作台"
      icon={<Crown className="w-4 h-4" />}
      maxWidthClass="sm:max-w-4xl"
      contentClassName="max-h-[92dvh]"
    >
      <div className="p-4 sm:p-5 space-y-5">
          {/* Trust Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] px-3.5 py-2 rounded-xl surface-elevated border border-[var(--border-subtle)]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1 font-semibold text-[var(--text-main)]">
                <Sparkles className="w-3.5 h-3.5 tone-gold" />
                天文曆法校準・{KB_MANIFEST.dbFileCount} 部東西方經典
              </span>
              <span className="inline-flex items-center gap-1">
                <Lock className="w-3 h-3 tone-jade" />
                生辰檔案本機私密保存
              </span>
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 tone-indigo" />
                無綁約・隨時可取消
              </span>
            </div>

            {!enforced && (
              <button
                type="button"
                onClick={() => setShowSandboxHint((v) => !v)}
                className="text-[10.5px] tone-gold font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Info className="w-3 h-3" />
                開放體驗說明
              </button>
            )}
          </div>

          {showSandboxHint && !enforced && (
            <div className="text-[11px] text-[var(--text-muted)] surface-elevated rounded-xl p-3 leading-relaxed border border-[var(--border-strong)]/60">
              目前為開放體驗期間：點擊任一方案即可即時預覽 Pro／Master 完整深度專卷與顧問功能，不會產生任何扣款。
            </div>
          )}

          {/* Billing Cycle & Payment Provider Selector */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-xl p-1 surface-elevated text-xs border border-[var(--border-subtle)]">
              <button
                type="button"
                onClick={() => setBilling("monthly")}
                className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer transition-colors ${
                  billing === "monthly" ? "btn-imperial" : "text-[var(--text-muted)]"
                }`}
              >
                月繳方案
              </button>
              <button
                type="button"
                onClick={() => setBilling("yearly")}
                className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer flex items-center gap-1.5 transition-colors ${
                  billing === "yearly" ? "btn-imperial" : "text-[var(--text-muted)]"
                }`}
              >
                年繳方案
                <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-[var(--accent-jade)] text-[#fcf8ef] font-bold">
                  省30%
                </span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              {(
                [
                  ["stripe", "信用卡 / Apple Pay", CreditCard],
                  ["ecpay", "綠界 / LINE Pay", ShieldCheck],
                  ["binance_pay", "Binance Pay", Wallet],
                ] as const
              ).map(([id, label, Icon]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setProvider(id)}
                  className={`px-2.5 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer border transition-colors ${
                    provider === id
                      ? "pill-gold font-bold border-[var(--border-strong)]"
                      : "surface-elevated border-transparent text-[var(--text-muted)]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {notice && (
            <div className="rounded-xl p-3 text-xs pill-jade font-bold">
              ✦ {notice}
            </div>
          )}

          {/* Plan Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PRICING_PLANS.map((plan) => {
              const isCurrent = currentTier === plan.tier;
              const isPro = plan.tier === "pro";
              const isMaster = plan.tier === "master";
              const displayPrice =
                plan.monthlyPriceTwd === 0
                  ? "NT$ 0"
                  : billing === "yearly"
                  ? `NT$ ${Math.round(plan.yearlyPriceTwd / 12)}`
                  : `NT$ ${plan.monthlyPriceTwd}`;

              return (
                <div
                  key={plan.tier}
                  className={`rounded-2xl p-5 flex flex-col justify-between gap-4 border transition-all ${
                    isPro
                      ? "border-2 border-[var(--accent-cinnabar)]/75 bg-[var(--accent-gold-bg)]/45 relative"
                      : isMaster
                      ? "border-[var(--border-strong)] surface-card "
                      : "surface-elevated border-[var(--border-subtle)]"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="space-y-1.5">
                      <div className="min-h-[22px] flex items-center">
                        {plan.badge ? (
                          <span
                            className={`text-[10px] px-2.5 py-0.5 rounded-md font-bold whitespace-nowrap ${
                              isPro ? "seal-stamp" : "tag-slip pill-gold"
                            }`}
                          >
                            {plan.badge}
                          </span>
                        ) : (
                          <span className="tag-slip text-[10px] text-[var(--text-muted)]">免費體驗</span>
                        )}
                      </div>
                      <h4 className="font-serif-editorial font-bold text-base leading-snug">{plan.name}</h4>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] leading-snug">{plan.tagline}</p>

                    <div className="pt-1">
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-mono font-bold">{displayPrice}</span>
                        {plan.monthlyPriceTwd > 0 && (
                          <span className="text-xs text-[var(--text-muted)]">/ 月</span>
                        )}
                      </div>
                      {plan.monthlyPriceTwd > 0 && (
                        <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
                          {billing === "yearly"
                            ? `年繳 NT$ ${plan.yearlyPriceTwd.toLocaleString()}（現省 NT$ ${(plan.monthlyPriceTwd * 12 - plan.yearlyPriceTwd).toLocaleString()}）`
                            : `約 ${plan.monthlyPriceUsd} USD · 隨時可取消`}
                        </div>
                      )}
                    </div>

                    <ul className="space-y-2 pt-2.5 border-t border-[var(--border-subtle)] text-xs">
                      {plan.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 tone-jade shrink-0 mt-0.5" />
                          <span className="leading-snug">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    disabled={processingTier !== null}
                    onClick={() => handleCheckout(plan.tier)}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold cursor-pointer transition-all active:scale-[0.98] ${
                      isCurrent
                        ? "surface-card pill-jade"
                        : isPro
                        ? "btn-imperial "
                        : "surface-card border border-[var(--border-strong)] hover:border-[var(--accent-cinnabar)]"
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
              className="w-full py-2 px-3 rounded-xl surface-elevated hover:border-[var(--border-strong)] border border-transparent text-xs font-bold flex items-center justify-between cursor-pointer"
            >
              <span className="tone-gold">查看完整方案權益對照表（Free / Pro / Master）</span>
              {showCompare ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {showCompare && (
              <div className="mt-3 overflow-x-auto">
                <table className="w-full min-w-[480px] text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-[var(--border-strong)] text-left">
                      <th className="py-2 pr-2 text-[var(--text-muted)]">解析項目</th>
                      <th className="py-2 px-2 text-center">探索入門</th>
                      <th className="py-2 px-2 text-center tone-cinnabar font-bold">Pro 深度覺察</th>
                      <th className="py-2 pl-2 text-center tone-gold font-bold">Master 顧問旗艦</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-subtle)]/60">
                    {COMPARE_ROWS.map((row) => (
                      <tr key={row.label}>
                        <td className="py-2 pr-2 font-medium">{row.label}</td>
                        <td className="py-2 px-2 text-center text-[var(--text-muted)]">{row.free}</td>
                        <td className="py-2 px-2 text-center font-bold tone-jade">{row.pro}</td>
                        <td className="py-2 pl-2 text-center font-bold tone-gold">{row.master}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
      </div>
    </AppDialog>
  );
}
