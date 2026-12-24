import React from "react";

export type HallIconId =
  | "overview"
  | "cross"
  | "personal"
  | "living-chart"
  | "bazi"
  | "ziwei"
  | "iching"
  | "natal"
  | "humandesign"
  | "kabbalah"
  | "tarot"
  | "runes"
  | "liuyao"
  | "kline"
  | "timing"
  | "compat"
  | "tools"
  | "crystal"
  | "bindrune"
  | "naming";

export type HallIconSurface = "auto" | "yang" | "celadon" | "obsidian";

export interface HallIconMeta {
  readonly id: HallIconId;
  readonly zh: string;
  readonly en: string;
  readonly route: string;
  readonly motif: string;
}

export const HALL_ICON_META: readonly HallIconMeta[] = [
  { id: "overview", zh: "原廠總論", en: "Master Life Overview", route: "/overview", motif: "開角典藏總卷 · 青瓷色域與硃砂落款" },
  { id: "cross", zh: "東西論證", en: "East × West Cross-Audit", route: "/cross", motif: "雙軸對照天平 · 青瓷東欄與硃砂西樞" },
  { id: "personal", zh: "人生專論", en: "Six-Domain Personal Essay", route: "/personal", motif: "現代人像剪影 · 青瓷光環與心樞紅點" },
  { id: "living-chart", zh: "活盤實驗室", en: "Living Chart Lab", route: "/living-chart", motif: "青瓷節律圓場 · 脈動折線與即時紅樞" },
  { id: "bazi", zh: "八字命理", en: "BaZi Four Pillars", route: "/bazi", motif: "包浩斯四柱量體 · 青瓷底軸與日主硃砂" },
  { id: "ziwei", zh: "紫微斗數", en: "ZiWei Twelve Palaces", route: "/ziwei", motif: "瑞士不對稱開角宮垣 · 青瓷十字星軸" },
  { id: "iching", zh: "易經梅花", en: "I-Ching & Meihua", route: "/iching", motif: "缺口青瓷圓相 · 精簡三畫當代卦象" },
  { id: "natal", zh: "西洋星盤", en: "Western Natal Chart", route: "/natal", motif: "立體斜軸青瓷星軌 · 黃道開環與大三角" },
  { id: "humandesign", zh: "人類圖", en: "Human Design", route: "/humandesign", motif: "雙三角能量軸 · 青瓷菱形色面與十字通道" },
  { id: "kabbalah", zh: "卡巴拉", en: "Kabbalah Tree of Life", route: "/kabbalah", motif: "現代神聖幾何晶格 · 青瓷光柱與太陽樞" },
  { id: "tarot", zh: "塔羅牌", en: "Tarot Arcana", route: "/tarot", motif: "錯位雙牌疊影 · 青瓷新月與十字星芒" },
  { id: "runes", zh: "盧恩符文", en: "Elder Futhark Runes", route: "/runes", motif: "切面青瓷石碑 · 粗墨阿爾吉茲古符" },
  { id: "liuyao", zh: "六爻銅錢", en: "Six-Lines Coin Casting", route: "/liuyao", motif: "三環幾何交疊 · 方孔古金與青瓷銅環" },
  { id: "kline", zh: "運勢 K 線", en: "Life K-Line Curve", route: "/kline", motif: "現代數據藝術折線 · 青瓷色域與高點硃砂" },
  { id: "timing", zh: "擇吉日曆", en: "Auspicious Timing", route: "/timing", motif: "開角建築曆格 · 青瓷吉日域與硃砂定點" },
  { id: "compat", zh: "雙人合盤", en: "Synastry & Compatibility", route: "/compat", motif: "墨青雙星韋恩交環 · 共鳴中樞硃砂" },
  { id: "tools", zh: "奇門羅盤", en: "QiMen Compass", route: "/tools", motif: "包浩斯青瓷對角象限 · 粗墨天池指南針" },
  { id: "crystal", zh: "五行水晶", en: "Five-Element Crystal", route: "/crystal", motif: "立體切面晶柱 · 青瓷折射脈與頂點能量" },
  { id: "bindrune", zh: "合成符文", en: "Bindrune Sigil", route: "/bindrune", motif: "中軸菱形疊符 · 青瓷雙枝護符場" },
  { id: "naming", zh: "姓名五格", en: "Five-Grid Naming", route: "/naming", motif: "現代篆刻三向開框 · 青瓷虛軸與硃砂方印" },
] as const;

const ROUTE_TO_ICON: Readonly<Record<string, HallIconId>> = Object.fromEntries(
  HALL_ICON_META.map((item) => [item.route, item.id])
);

const LABEL_BY_ID: Readonly<Record<HallIconId, string>> = Object.fromEntries(
  HALL_ICON_META.map((item) => [item.id, item.zh])
) as Record<HallIconId, string>;

export function getHallIconByRoute(pathname: string): HallIconId | undefined {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  return ROUTE_TO_ICON[normalized];
}

interface SurfacePalette {
  readonly ink: string;
  readonly brand: string;
  readonly gold: string;
  readonly wash: string;
  readonly cin: string;
}

const SURFACE_PALETTES: Readonly<Record<HallIconSurface, SurfacePalette>> = {
  auto: {
    ink: "var(--text-main, rgb(26 24 22))",
    brand: "var(--accent-brand, rgb(60 110 103))",
    gold: "var(--accent-gold, rgb(130 96 45))",
    wash: "color-mix(in srgb, var(--accent-brand, rgb(60 110 103)) 22%, transparent)",
    cin: "var(--accent-cinnabar, rgb(186 54 32))",
  },
  yang: {
    ink: "rgb(26 24 22)",
    brand: "rgb(60 110 103)",
    gold: "rgb(140 101 42)",
    wash: "rgb(60 110 103 / 0.22)",
    cin: "rgb(186 54 32)",
  },
  celadon: {
    ink: "rgb(248 245 238)",
    brand: "rgb(223 199 154)",
    gold: "rgb(223 199 154)",
    wash: "rgb(223 199 154 / 0.22)",
    cin: "rgb(232 112 88)",
  },
  obsidian: {
    ink: "rgb(240 235 226)",
    brand: "rgb(100 156 148)",
    gold: "rgb(223 199 154)",
    wash: "rgb(100 156 148 / 0.24)",
    cin: "rgb(220 96 70)",
  },
};

export interface GenshuHallIconProps {
  /** 專館識別鍵（全站 20 大模組與專館） */
  id: HallIconId;
  /** 像素尺寸，預設 22px */
  size?: number;
  /** 材質基底：auto 自動跟隨頁面陰陽 CSS 變數，或顯式指定 yang / celadon / obsidian */
  surface?: HallIconSurface;
  className?: string;
  /** 若鄰近已有明確文字標籤，設為 true 以避免螢幕閱讀器重複播報 */
  decorative?: boolean;
  /** 自訂無障礙標籤，預設取用專館中文名稱 */
  title?: string;
}

/**
 * GENSHU · 玄樞 — 全站 20 大專館青瓷高對比現代藝術幾何圖標系統（Iconography V3）
 *
 * 四層語意結構（24×24 網格）：
 * 1. Layer 1 青瓷幾何色面（wash）：22% 官窯青疊層景深，在陽面宣紙與陰面玄墨皆具鮮明對比
 * 2. Layer 2 官窯青／古金輔線（brand / gold）：1.4px–1.55px 圓頭收鋒軌跡與軸線
 * 3. Layer 3 主骨架濃墨線（ink）：1.85px–2.0px 開角高對比建築主線，行動端 20–24px 銳利顯影
 * 4. Layer 4 硃砂樞心點（cin）：康丁斯基單點配重 r=1.6–1.8（姓名五格採微型方印）
 */
export function GenshuHallIcon({
  id,
  size = 22,
  surface = "auto",
  className = "",
  decorative = false,
  title,
}: GenshuHallIconProps) {
  const { ink, brand, gold, wash, cin } = SURFACE_PALETTES[surface];
  const label = title ?? LABEL_BY_ID[id];

  const renderPaths = () => {
    switch (id) {
      case "overview":
        return (
          <>
            <rect x="4.5" y="4.5" width="11.5" height="15.0" rx="2.2" fill={wash} />
            <path d="M5.5 4.2H16.2C17.4 4.2 18.4 5.2 18.4 6.4V17.6C18.4 18.8 17.4 19.8 16.2 19.8H8.6" stroke={ink} strokeWidth="1.9" />
            <path d="M5.5 4.2V14.2" stroke={ink} strokeWidth="1.9" />
            <path d="M9.0 9.0H15.0M9.0 12.6H13.4" stroke={brand} strokeWidth="1.5" />
            <circle cx="6.2" cy="18.2" r="1.75" fill={cin} />
          </>
        );
      case "cross":
        return (
          <>
            <rect x="3.8" y="6.0" width="7.2" height="12.6" rx="1.8" fill={wash} />
            <path d="M4.2 12.0H19.8" stroke={gold} strokeWidth="1.45" />
            <path d="M12.0 4.4V19.6" stroke={ink} strokeWidth="1.9" />
            <path d="M5.2 8.2H9.6M14.4 15.8H18.8" stroke={ink} strokeWidth="1.9" />
            <circle cx="7.4" cy="15.8" r="2.1" stroke={brand} strokeWidth="1.55" />
            <circle cx="16.6" cy="8.2" r="1.75" fill={cin} />
          </>
        );
      case "personal":
        return (
          <>
            <circle cx="13.8" cy="10.0" r="5.6" fill={wash} />
            <circle cx="11.2" cy="8.0" r="3.2" stroke={ink} strokeWidth="1.9" />
            <path d="M5.0 19.4C5.4 15.6 7.8 13.8 11.2 13.8C13.4 13.8 15.2 14.5 16.4 15.8" stroke={ink} strokeWidth="1.9" />
            <path d="M14.2 18.6H19.4" stroke={brand} strokeWidth="1.5" />
            <circle cx="17.8" cy="15.2" r="1.75" fill={cin} />
          </>
        );
      case "living-chart":
        return (
          <>
            <circle cx="12.0" cy="12.0" r="7.4" fill={wash} />
            <path d="M4.0 12.4H7.6L10.0 6.8L13.6 17.2L16.0 12.4H19.8" stroke={ink} strokeWidth="1.95" />
            <path d="M18.6 6.2A8.4 8.4 0 0 0 5.4 6.2" stroke={brand} strokeWidth="1.45" />
            <circle cx="18.2" cy="12.4" r="1.7" fill={cin} />
          </>
        );
      case "bazi":
        return (
          <>
            <rect x="11.2" y="3.8" width="8.0" height="15.2" rx="2.2" fill={wash} />
            <path d="M3.8 19.2H20.2" stroke={brand} strokeWidth="1.5" />
            <path d="M4.8 7.0H12.4" stroke={gold} strokeWidth="1.4" />
            <path d="M6.2 10.2V19.2M10.0 5.6V19.2M13.8 8.2V19.2M17.6 5.0V19.2" stroke={ink} strokeWidth="1.9" />
            <circle cx="13.8" cy="5.0" r="1.65" fill={cin} />
          </>
        );
      case "ziwei":
        return (
          <>
            <rect x="10.0" y="10.0" width="9.2" height="9.2" rx="1.8" fill={wash} />
            <path d="M12.6 3.8V20.0M3.8 12.6H20.0" stroke={brand} strokeWidth="1.4" />
            <path d="M4.0 9.6V5.6C4.0 4.5 4.9 3.6 6.0 3.6H10.2" stroke={ink} strokeWidth="1.95" />
            <path d="M20.0 14.4V18.4C20.0 19.5 19.1 20.4 18.0 20.4H13.8" stroke={ink} strokeWidth="1.95" />
            <rect x="7.8" y="7.8" width="4.8" height="4.8" rx="0.8" stroke={ink} strokeWidth="1.75" fill="none" />
            <circle cx="17.0" cy="6.8" r="1.65" fill={cin} />
          </>
        );
      case "iching":
        return (
          <>
            <rect x="11.4" y="6.4" width="6.8" height="11.2" rx="1.8" fill={wash} />
            <path d="M18.8 5.6A8.8 8.8 0 1 0 20.0 14.8" stroke={brand} strokeWidth="1.5" />
            <path d="M7.2 8.2H16.8" stroke={ink} strokeWidth="1.9" />
            <path d="M7.2 12.0H10.6M13.4 12.0H16.8" stroke={ink} strokeWidth="1.9" />
            <path d="M7.2 15.8H16.8" stroke={ink} strokeWidth="1.9" />
            <circle cx="19.4" cy="8.4" r="1.6" fill={cin} />
          </>
        );
      case "natal":
        return (
          <>
            <circle cx="13.2" cy="13.0" r="6.0" fill={wash} />
            <path d="M20.0 8.6A8.6 8.6 0 1 1 15.6 4.0" stroke={ink} strokeWidth="1.95" />
            <path d="M12.0 7.2L16.4 15.0H7.6Z" stroke={ink} strokeWidth="1.75" />
            <ellipse cx="12.0" cy="12.0" rx="9.0" ry="3.5" transform="rotate(-28 12 12)" stroke={brand} strokeWidth="1.4" />
            <circle cx="18.0" cy="6.8" r="1.6" fill={cin} />
          </>
        );
      case "humandesign":
        return (
          <>
            <path d="M12.0 7.0L18.0 13.0L12.0 19.0L6.0 13.0Z" fill={wash} />
            <path d="M12.0 3.8V20.0M5.6 13.8H18.4" stroke={brand} strokeWidth="1.4" />
            <path d="M12.0 3.8L15.8 9.2H8.2Z" stroke={ink} strokeWidth="1.9" />
            <path d="M6.6 14.2L12.0 19.8L17.4 14.2" stroke={ink} strokeWidth="1.9" />
            <circle cx="12.0" cy="13.8" r="1.65" fill={cin} />
          </>
        );
      case "kabbalah":
        return (
          <>
            <rect x="8.4" y="4.6" width="7.2" height="14.8" rx="3.6" fill={wash} />
            <path d="M12.0 5.4V18.6M7.0 8.6L12.0 5.4L17.0 8.6V15.4L12.0 18.6L7.0 15.4Z" stroke={brand} strokeWidth="1.4" />
            <path d="M7.0 8.6L17.0 15.4M17.0 8.6L7.0 15.4" stroke={ink} strokeWidth="1.7" />
            <circle cx="12.0" cy="4.6" r="1.85" stroke={ink} strokeWidth="1.8" fill="none" />
            <circle cx="12.0" cy="19.4" r="1.85" stroke={ink} strokeWidth="1.8" fill="none" />
            <circle cx="12.0" cy="12.0" r="1.75" fill={cin} />
          </>
        );
      case "tarot":
        return (
          <>
            <rect x="8.4" y="4.4" width="10.2" height="15.2" rx="2.0" transform="rotate(9 13.5 12.0)" fill={wash} />
            <rect x="6.0" y="3.8" width="10.6" height="16.4" rx="2.2" stroke={ink} strokeWidth="1.95" />
            <path d="M9.0 8.4A2.4 2.4 0 0 0 13.6 8.4" stroke={brand} strokeWidth="1.5" />
            <path d="M11.3 11.4V16.8M8.6 14.1H14.0" stroke={ink} strokeWidth="1.7" />
            <circle cx="18.4" cy="6.4" r="1.6" fill={cin} />
          </>
        );
      case "runes":
        return (
          <>
            <path d="M6.6 4.0H16.4L18.8 7.4L17.8 20.0H6.2L5.4 7.4Z" fill={wash} />
            <path d="M16.4 4.0L18.8 7.4L17.8 20.0H6.2" stroke={brand} strokeWidth="1.45" />
            <path d="M11.6 6.0V17.6M7.6 7.6L11.6 11.6L15.6 7.6" stroke={ink} strokeWidth="2.0" />
            <circle cx="16.0" cy="15.8" r="1.6" fill={cin} />
          </>
        );
      case "liuyao":
        return (
          <>
            <circle cx="11.6" cy="13.2" r="5.8" fill={wash} />
            <circle cx="10.0" cy="8.2" r="4.2" stroke={ink} strokeWidth="1.9" />
            <rect x="8.6" y="6.8" width="2.8" height="2.8" rx="0.4" stroke={gold} strokeWidth="1.35" />
            <circle cx="8.4" cy="15.6" r="3.8" stroke={brand} strokeWidth="1.55" />
            <circle cx="15.4" cy="14.8" r="4.3" stroke={ink} strokeWidth="1.9" />
            <circle cx="15.4" cy="14.8" r="1.65" fill={cin} />
          </>
        );
      case "kline":
        return (
          <>
            <path d="M5.2 19.0V13.4L12.0 10.4L18.4 5.6V19.0Z" fill={wash} />
            <path d="M3.8 19.2H20.2" stroke={brand} strokeWidth="1.5" />
            <path d="M6.4 14.2V19.2M10.2 12.2V19.2M14.0 9.8V19.2M17.6 7.4V19.2" stroke={ink} strokeWidth="1.8" />
            <path d="M5.0 13.6L11.8 10.4L18.4 5.6" stroke={ink} strokeWidth="1.9" />
            <circle cx="18.4" cy="5.6" r="1.7" fill={cin} />
          </>
        );
      case "timing":
        return (
          <>
            <rect x="11.4" y="11.0" width="8.2" height="8.2" rx="1.6" fill={wash} />
            <path d="M7.8 3.4V6.6M16.2 3.4V6.6M4.2 9.4H19.8" stroke={brand} strokeWidth="1.5" />
            <path
              d="M19.8 11.8V7.4C19.8 6.2 18.8 5.2 17.6 5.2H6.4C5.2 5.2 4.2 6.2 4.2 7.4V17.6C4.2 18.8 5.2 19.8 6.4 19.8H12.0"
              stroke={ink}
              strokeWidth="1.95"
            />
            <path d="M7.6 13.0H10.2M7.6 16.2H9.8" stroke={ink} strokeWidth="1.7" />
            <circle cx="15.8" cy="15.4" r="1.8" fill={cin} />
          </>
        );
      case "compat":
        return (
          <>
            <ellipse cx="12.0" cy="12.0" rx="3.6" ry="5.5" fill={wash} />
            <circle cx="15.0" cy="12.0" r="5.8" stroke={brand} strokeWidth="1.55" />
            <path d="M13.6 8.0A5.8 5.8 0 1 0 13.6 16.0" stroke={ink} strokeWidth="1.95" />
            <path d="M15.0 6.2A5.8 5.8 0 0 1 20.8 12.0" stroke={ink} strokeWidth="1.9" />
            <circle cx="12.0" cy="12.0" r="1.7" fill={cin} />
          </>
        );
      case "tools":
        return (
          <>
            <path d="M12.0 12.0L12.0 3.4A8.6 8.6 0 0 0 3.4 12.0Z" fill={wash} />
            <path d="M12.0 12.0L12.0 20.6A8.6 8.6 0 0 0 20.6 12.0Z" fill={wash} />
            <circle cx="12.0" cy="12.0" r="8.6" stroke={ink} strokeWidth="1.95" />
            <path d="M12.0 3.8V6.4M12.0 17.6V20.2M3.8 12.0H6.4M17.6 12.0H20.2" stroke={brand} strokeWidth="1.5" />
            <path d="M8.6 15.4L14.4 9.6" stroke={ink} strokeWidth="2.0" />
            <circle cx="14.8" cy="9.2" r="1.7" fill={cin} />
          </>
        );
      case "crystal":
        return (
          <>
            <path d="M12.0 3.2L6.2 8.6V16.8L12.0 20.6V3.2Z" fill={wash} />
            <path d="M12.0 3.2V20.6M6.2 8.6L12.0 10.6L17.8 8.6M6.2 16.8L12.0 14.8L17.8 16.8" stroke={brand} strokeWidth="1.4" />
            <path d="M12.0 3.2L6.2 8.6V16.8L12.0 20.6L17.8 16.8V10.8" stroke={ink} strokeWidth="1.95" />
            <circle cx="17.6" cy="6.8" r="1.65" fill={cin} />
          </>
        );
      case "bindrune":
        return (
          <>
            <path d="M12.0 5.0L18.2 12.0L12.0 19.0L5.8 12.0Z" fill={wash} />
            <path d="M7.4 6.6L12.0 10.6L16.6 6.6M8.0 18.2L12.0 14.6L16.0 18.2" stroke={brand} strokeWidth="1.5" />
            <path d="M12.0 3.4V20.6" stroke={ink} strokeWidth="1.95" />
            <path d="M12.0 7.4L16.2 12.0L12.0 16.6L7.8 12.0Z" stroke={ink} strokeWidth="1.8" />
            <circle cx="18.0" cy="6.8" r="1.65" fill={cin} />
          </>
        );
      case "naming":
        return (
          <>
            <rect x="7.4" y="6.0" width="7.6" height="7.6" rx="1.4" fill={wash} />
            <path d="M12.0 4.2V19.8M4.2 12.0H19.8" stroke={brand} strokeWidth="1.3" strokeDasharray="1.8 1.8" />
            <path d="M4.2 9.6V6.0C4.2 4.9 5.1 4.0 6.2 4.0H9.6" stroke={ink} strokeWidth="1.95" />
            <path d="M14.4 4.0H17.8C18.9 4.0 19.8 4.9 19.8 6.0V9.6" stroke={ink} strokeWidth="1.95" />
            <path d="M4.2 14.4V18.0C4.2 19.1 5.1 20.0 6.2 20.0H9.6" stroke={ink} strokeWidth="1.95" />
            <path d="M7.8 16.2L16.2 7.8" stroke={ink} strokeWidth="2.0" />
            <rect x="15.0" y="15.0" width="4.2" height="4.2" rx="0.7" fill={cin} />
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={decorative ? true : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
    >
      {renderPaths()}
    </svg>
  );
}

function createHallIconComponent(
  id: HallIconId
): React.ComponentType<{ className?: string }> {
  const BoundHallIcon = ({ className }: { className?: string }) => (
    <GenshuHallIcon id={id} size={22} className={className} decorative />
  );
  BoundHallIcon.displayName = `GenshuHallIcon(${id})`;
  return BoundHallIcon;
}

/**
 * 供 NAV_GROUPS、導覽列、CommandPalette 與首頁專館卡片直接掛載的全站 20 館圖標元件表。
 */
export const HALL_ICON_COMPONENTS: Readonly<
  Record<HallIconId, React.ComponentType<{ className?: string }>>
> = {
  overview: createHallIconComponent("overview"),
  cross: createHallIconComponent("cross"),
  personal: createHallIconComponent("personal"),
  "living-chart": createHallIconComponent("living-chart"),
  bazi: createHallIconComponent("bazi"),
  ziwei: createHallIconComponent("ziwei"),
  iching: createHallIconComponent("iching"),
  natal: createHallIconComponent("natal"),
  humandesign: createHallIconComponent("humandesign"),
  kabbalah: createHallIconComponent("kabbalah"),
  tarot: createHallIconComponent("tarot"),
  runes: createHallIconComponent("runes"),
  liuyao: createHallIconComponent("liuyao"),
  kline: createHallIconComponent("kline"),
  timing: createHallIconComponent("timing"),
  compat: createHallIconComponent("compat"),
  tools: createHallIconComponent("tools"),
  crystal: createHallIconComponent("crystal"),
  bindrune: createHallIconComponent("bindrune"),
  naming: createHallIconComponent("naming"),
};
