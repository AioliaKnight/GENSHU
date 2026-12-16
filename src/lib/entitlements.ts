import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";

export type PlanTier = "free" | "pro" | "master";

export type PremiumFeatureKey =
  | "pro_strategic_dossier"
  | "cross_full_dimensions"
  | "personal_deep_dossier"
  | "bazi_classical_citations"
  | "fortune_kline_full"
  | "ziwei_huaji_alerts"
  | "compat_and_timing"
  | "json_export"
  | "unlimited_profiles"
  | "master_api_playbook";

export interface PricingPlan {
  tier: PlanTier;
  name: string;
  tagline: string;
  monthlyPriceTwd: number;
  yearlyPriceTwd: number;
  monthlyPriceUsd: string;
  badge?: string;
  highlights: string[];
  ctaLabel: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    tier: "free",
    name: "免費探索版",
    tagline: "免註冊直接體驗：看懂個人總覽、基礎排盤、塔羅占卜與白話百科",
    monthlyPriceTwd: 0,
    yearlyPriceTwd: 0,
    monthlyPriceUsd: "$0",
    highlights: [
      "個人天賦總覽、六大能力雷達與質感命格分享卡",
      "東西方交叉對照（開放前三大核心主題比較）",
      "八字、紫微十二宮、西洋星盤、人類圖與 78 張偉特塔羅",
      `生命之樹、北歐盧恩、五行水晶配色與 ${KB_MANIFEST.dbFileCount} 本白話典籍百科`,
      "免註冊即用，本機私密保存 2 組常用命盤",
    ],
    ctaLabel: "免費開始體驗",
  },
  {
    tier: "pro",
    name: "深度探索版 Pro",
    tagline: "完整個人使用說明書：深入看懂未來三年節奏、職涯財富與親密關係",
    monthlyPriceTwd: 299,
    yearlyPriceTwd: 2490,
    monthlyPriceUsd: "$9.9",
    badge: "最受歡迎・年繳最高省 30%",
    highlights: [
      "解鎖「未來三年年度規劃 × 四季進退建議 × 財運事業節奏」完整報告",
      "解鎖全部六大主題東西方完整對照、差異解析與生活行動指南",
      "解鎖六大人生專題全開（含財富佈局與理想伴侶相處指南）",
      "解鎖八字經典古籍白話詳批與個人日柱深度解析",
      "解鎖 45 年運勢曲線、紫微進階流年、雙人深度合盤與 7 日挑好日",
      "無限組親友、伴侶與合作夥伴命盤收藏，隨時一鍵切換對照",
    ],
    ctaLabel: "升級 Pro 完整版",
  },
  {
    tier: "master",
    name: "專業顧問版 Master",
    tagline: "為命理顧問、生涯諮詢師與深度研究者打造的進階分析與命書交付工具",
    monthlyPriceTwd: 699,
    yearlyPriceTwd: 5990,
    monthlyPriceUsd: "$22.9",
    badge: "專業顧問首選",
    highlights: [
      "包含深度探索版 Pro 全部功能與無限組命盤收藏",
      "開啟「專業核帳模式」（完整古籍原文、星盤細節與各派權重明細）",
      "客戶檔案分類與專屬諮詢筆記，隨時一鍵切換或進行雙人合盤",
      "一鍵匯出精美顧問命書：支援自訂工作室署名 PDF 與完整文字檔",
      "開運水晶、符印桌布與姓名工坊高解析圖卡無限匯出",
    ],
    ctaLabel: "升級 Master 顧問版",
  },
];

export const FEATURE_MIN_TIER: Record<PremiumFeatureKey, PlanTier> = {
  pro_strategic_dossier: "pro",
  cross_full_dimensions: "pro",
  personal_deep_dossier: "pro",
  bazi_classical_citations: "pro",
  fortune_kline_full: "pro",
  ziwei_huaji_alerts: "pro",
  compat_and_timing: "pro",
  json_export: "master",
  unlimited_profiles: "pro",
  master_api_playbook: "master",
};

const TIER_RANK: Record<PlanTier, number> = {
  free: 0,
  pro: 1,
  master: 2,
};

export function hasFeatureAccess(currentTier: PlanTier, feature: PremiumFeatureKey): boolean {
  return TIER_RANK[currentTier] >= TIER_RANK[FEATURE_MIN_TIER[feature]];
}

export function getRequiredTier(feature: PremiumFeatureKey): PlanTier {
  return FEATURE_MIN_TIER[feature];
}

export function isPaywallEnforced(): boolean {
  return process.env.NEXT_PUBLIC_PAYWALL_MODE === "enforced";
}
