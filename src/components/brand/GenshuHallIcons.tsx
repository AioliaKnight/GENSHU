import React from "react";

export type HallIconId =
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
  | "tools"
  | "naming"
  | "timing"
  | "compat"
  | "crystal"
  | "bindrune";

export type HallIconSurface = "auto" | "yang" | "celadon" | "obsidian";

export interface HallIconMeta {
  readonly id: HallIconId;
  readonly zh: string;
  readonly en: string;
  readonly route: string;
  readonly motif: string;
}

export const HALL_ICON_META: readonly HallIconMeta[] = [
  { id: "bazi", zh: "八字命理", en: "BaZi Four Pillars", route: "/bazi", motif: "包浩斯四柱量體 · 懸浮金楣與日主硃砂" },
  { id: "ziwei", zh: "紫微斗數", en: "ZiWei Twelve Palaces", route: "/ziwei", motif: "瑞士不對稱開角宮垣 · 命宮中樞偏移" },
  { id: "iching", zh: "易經梅花", en: "I-Ching & Meihua", route: "/iching", motif: "缺口金弧圓相 · 精簡三畫當代卦象" },
  { id: "natal", zh: "西洋星盤", en: "Western Natal Chart", route: "/natal", motif: "立體斜軸金軌 · 黃道開環與大三角" },
  { id: "humandesign", zh: "人類圖", en: "Human Design", route: "/humandesign", motif: "雙三角能量軸 · 菱形色面與十字通道" },
  { id: "kabbalah", zh: "卡巴拉", en: "Kabbalah Tree of Life", route: "/kabbalah", motif: "現代神聖幾何晶格 · 冠冕至王國光柱" },
  { id: "tarot", zh: "塔羅牌", en: "Tarot Arcana", route: "/tarot", motif: "錯位雙牌疊影 · 懸浮新月十字星芒" },
  { id: "runes", zh: "盧恩符文", en: "Elder Futhark Runes", route: "/runes", motif: "切面石碑色塊 · 開放金邊與阿爾吉茲符" },
  { id: "liuyao", zh: "六爻銅錢", en: "Six-Lines Coin Casting", route: "/liuyao", motif: "三環幾何交疊 · 方孔金印與硃砂定爻" },
  { id: "kline", zh: "運勢 K 線", en: "Life K-Line Curve", route: "/kline", motif: "現代數據藝術折線 · 色域面積與高點硃砂" },
  { id: "tools", zh: "奇門羅盤", en: "QiMen Compass", route: "/tools", motif: "包浩斯對角象限色面 · 粗墨天池指南針" },
  { id: "naming", zh: "姓名五格", en: "Five-Grid Naming", route: "/naming", motif: "現代篆刻三向開框 · 右下硃砂方印" },
  { id: "timing", zh: "擇吉日曆", en: "Auspicious Timing", route: "/timing", motif: "開角建築曆格 · 吉日色域與硃砂圈選" },
  { id: "compat", zh: "雙人合盤", en: "Synastry & Compatibility", route: "/compat", motif: "雙星韋恩交環 · 共鳴色面與中樞硃砂" },
  { id: "crystal", zh: "五行水晶", en: "Five-Element Crystal", route: "/crystal", motif: "立體切面晶柱 · 折射金脈與頂點能量" },
  { id: "bindrune", zh: "合成符文", en: "Bindrune Sigil", route: "/bindrune", motif: "複合軸線疊符 · 菱形護符場與意圖印" },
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
  readonly gold: string;
  readonly wash: string;
  readonly cin: string;
}

const SURFACE_PALETTES: Readonly<Record<HallIconSurface, SurfacePalette>> = {
  auto: {
    ink: "var(--text-main, rgb(24 25 27))",
    gold: "var(--accent-gold-ornament, rgb(166 126 62))",
    wash: "color-mix(in srgb, var(--accent-gold-ornament, rgb(166 126 62)) 18%, transparent)",
    cin: "var(--accent-cinnabar, rgb(178 58 36))",
  },
  yang: {
    ink: "rgb(24 25 27)",
    gold: "rgb(166 126 62)",
    wash: "rgb(166 126 62 / 0.17)",
    cin: "rgb(178 58 36)",
  },
  celadon: {
    ink: "rgb(248 245 238)",
    gold: "rgb(223 199 154)",
    wash: "rgb(223 199 154 / 0.18)",
    cin: "rgb(232 112 88)",
  },
  obsidian: {
    ink: "rgb(243 237 226)",
    gold: "rgb(223 199 154)",
    wash: "rgb(223 199 154 / 0.15)",
    cin: "rgb(220 96 70)",
  },
};

export interface GenshuHallIconProps {
  /** 專館識別鍵（共 16 大命理與工坊專館） */
  id: HallIconId;
  /** 像素尺寸，預設 20px（導覽實寸） */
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
 * GENSHU · 玄樞 — 十六大命理專館現代藝術幾何圖標系統（Iconography V2）
 *
 * 四層語意結構（24×24 網格）：
 * 1. Layer 1 幾何色面（wash）：15%–18% 微透明宣金疊層景深
 * 2. Layer 2 器物金輔線（gold）：1.05px–1.25px 圓頭收鋒軌跡與軸線
 * 3. Layer 3 主骨架墨線（ink）：1.55px–1.75px 開角高對比建築主線
 * 4. Layer 4 硃砂樞心點（cin）：康丁斯基單點配重（姓名五格採微型方印）
 */
export function GenshuHallIcon({
  id,
  size = 20,
  surface = "auto",
  className = "",
  decorative = false,
  title,
}: GenshuHallIconProps) {
  const { ink, gold, wash, cin } = SURFACE_PALETTES[surface];
  const label = title ?? LABEL_BY_ID[id];

  const renderPaths = () => {
    switch (id) {
      case "bazi":
        return (
          <>
            <rect x="11.6" y="4.2" width="7.2" height="14.6" rx="2.2" fill={wash} />
            <path d="M4.2 18.8H19.8" stroke={gold} strokeWidth="1.25" />
            <path d="M5.2 7.2H12.2" stroke={gold} strokeWidth="1.15" />
            <path d="M6.6 10.2V18.8M10.2 6.0V18.8M13.8 8.4V18.8M17.4 5.4V18.8" stroke={ink} strokeWidth="1.65" />
            <circle cx="13.8" cy="5.4" r="1.45" fill={cin} />
          </>
        );
      case "ziwei":
        return (
          <>
            <rect x="10.2" y="10.2" width="8.6" height="8.6" rx="1.6" fill={wash} />
            <path d="M12.6 4.2V19.6M4.2 12.6H19.6" stroke={gold} strokeWidth="1.15" />
            <path d="M4.5 9.6V5.8C4.5 4.8 5.3 4.0 6.3 4.0H10.2" stroke={ink} strokeWidth="1.7" />
            <path d="M19.5 14.4V18.2C19.5 19.2 18.7 20.0 17.7 20.0H13.8" stroke={ink} strokeWidth="1.7" />
            <rect x="8.2" y="8.2" width="4.6" height="4.6" rx="0.8" stroke={ink} strokeWidth="1.5" fill="none" />
            <circle cx="16.8" cy="7.2" r="1.45" fill={cin} />
          </>
        );
      case "iching":
        return (
          <>
            <rect x="11.8" y="6.8" width="6.2" height="10.4" rx="1.6" fill={wash} />
            <path d="M18.6 6.0A8.6 8.6 0 1 0 19.8 14.6" stroke={gold} strokeWidth="1.25" />
            <path d="M7.6 8.4H16.4" stroke={ink} strokeWidth="1.65" />
            <path d="M7.6 12.0H10.8M13.2 12.0H16.4" stroke={ink} strokeWidth="1.65" />
            <path d="M7.6 15.6H16.4" stroke={ink} strokeWidth="1.65" />
            <circle cx="19.2" cy="8.6" r="1.4" fill={cin} />
          </>
        );
      case "natal":
        return (
          <>
            <circle cx="13.2" cy="13.0" r="5.6" fill={wash} />
            <path d="M19.8 8.8A8.4 8.4 0 1 1 15.6 4.4" stroke={ink} strokeWidth="1.7" />
            <path d="M12.0 7.6L16.2 14.8H7.8Z" stroke={ink} strokeWidth="1.5" />
            <ellipse cx="12.0" cy="12.0" rx="8.8" ry="3.4" transform="rotate(-28 12 12)" stroke={gold} strokeWidth="1.15" />
            <circle cx="17.8" cy="7.2" r="1.4" fill={cin} />
          </>
        );
      case "humandesign":
        return (
          <>
            <path d="M12.0 7.4L17.6 13.0L12.0 18.6L6.4 13.0Z" fill={wash} />
            <path d="M12.0 4.2V19.6M6.0 13.8H18.0" stroke={gold} strokeWidth="1.15" />
            <path d="M12.0 4.2L15.6 9.4H8.4Z" stroke={ink} strokeWidth="1.65" />
            <path d="M6.8 14.2L12.0 19.6L17.2 14.2" stroke={ink} strokeWidth="1.65" />
            <circle cx="12.0" cy="13.8" r="1.45" fill={cin} />
          </>
        );
      case "kabbalah":
        return (
          <>
            <rect x="8.8" y="5.0" width="6.4" height="14.0" rx="3.2" fill={wash} />
            <path d="M12.0 5.6V18.4M7.4 8.6L12.0 5.6L16.6 8.6V15.4L12.0 18.4L7.4 15.4Z" stroke={gold} strokeWidth="1.15" />
            <path d="M7.4 8.6L16.6 15.4M16.6 8.6L7.4 15.4" stroke={ink} strokeWidth="1.45" />
            <circle cx="12.0" cy="4.8" r="1.7" stroke={ink} strokeWidth="1.55" fill="none" />
            <circle cx="12.0" cy="19.2" r="1.7" stroke={ink} strokeWidth="1.55" fill="none" />
            <circle cx="12.0" cy="12.0" r="1.55" fill={cin} />
          </>
        );
      case "tarot":
        return (
          <>
            <rect x="8.6" y="4.8" width="9.8" height="14.6" rx="2.0" transform="rotate(9 13.5 12.1)" fill={wash} />
            <rect x="6.4" y="4.2" width="10.2" height="15.6" rx="2.2" stroke={ink} strokeWidth="1.7" />
            <path d="M9.4 8.6A2.2 2.2 0 0 0 13.6 8.6" stroke={gold} strokeWidth="1.25" />
            <path d="M11.5 11.4V16.6M9.0 14.0H14.0" stroke={ink} strokeWidth="1.45" />
            <circle cx="18.2" cy="6.6" r="1.4" fill={cin} />
          </>
        );
      case "runes":
        return (
          <>
            <path d="M7.0 4.4H16.2L18.4 7.6L17.4 19.6H6.6L5.8 7.6Z" fill={wash} />
            <path d="M16.2 4.4L18.4 7.6L17.4 19.6H6.6" stroke={gold} strokeWidth="1.2" />
            <path d="M11.6 6.2V17.4M7.8 7.8L11.6 11.6L15.4 7.8" stroke={ink} strokeWidth="1.75" />
            <circle cx="15.8" cy="15.6" r="1.4" fill={cin} />
          </>
        );
      case "liuyao":
        return (
          <>
            <circle cx="11.6" cy="13.2" r="5.4" fill={wash} />
            <circle cx="10.2" cy="8.4" r="4.0" stroke={ink} strokeWidth="1.65" />
            <rect x="8.9" y="7.1" width="2.6" height="2.6" rx="0.4" stroke={gold} strokeWidth="1.15" />
            <circle cx="8.6" cy="15.4" r="3.6" stroke={gold} strokeWidth="1.25" />
            <circle cx="15.2" cy="14.8" r="4.1" stroke={ink} strokeWidth="1.65" />
            <circle cx="15.2" cy="14.8" r="1.45" fill={cin} />
          </>
        );
      case "kline":
        return (
          <>
            <path d="M5.6 18.6V13.4L12.0 10.6L18.2 6.0V18.6Z" fill={wash} />
            <path d="M4.2 18.8H19.8" stroke={gold} strokeWidth="1.25" />
            <path d="M6.8 14.2V18.8M10.4 12.2V18.8M14.0 10.0V18.8M17.4 7.6V18.8" stroke={ink} strokeWidth="1.55" />
            <path d="M5.4 13.6L11.8 10.6L18.2 6.0" stroke={ink} strokeWidth="1.65" />
            <circle cx="18.2" cy="6.0" r="1.5" fill={cin} />
          </>
        );
      case "tools":
        return (
          <>
            <path d="M12.0 12.0L12.0 3.8A8.2 8.2 0 0 0 3.8 12.0Z" fill={wash} />
            <path d="M12.0 12.0L12.0 20.2A8.2 8.2 0 0 0 20.2 12.0Z" fill={wash} />
            <circle cx="12.0" cy="12.0" r="8.2" stroke={ink} strokeWidth="1.7" />
            <path d="M12.0 4.2V6.4M12.0 17.6V19.8M4.2 12.0H6.4M17.6 12.0H19.8" stroke={gold} strokeWidth="1.25" />
            <path d="M8.8 15.2L14.4 9.6" stroke={ink} strokeWidth="1.75" />
            <circle cx="14.8" cy="9.2" r="1.5" fill={cin} />
          </>
        );
      case "naming":
        return (
          <>
            <rect x="7.8" y="6.2" width="7.2" height="7.2" rx="1.2" fill={wash} />
            <path d="M12.0 4.6V19.4M4.6 12.0H19.4" stroke={gold} strokeWidth="1.05" strokeDasharray="1.8 1.8" />
            <path d="M4.6 9.6V6.2C4.6 5.2 5.4 4.4 6.4 4.4H9.6" stroke={ink} strokeWidth="1.7" />
            <path d="M14.4 4.4H17.6C18.6 4.4 19.4 5.2 19.4 6.2V9.6" stroke={ink} strokeWidth="1.7" />
            <path d="M4.6 14.4V17.6C4.6 18.6 5.4 19.4 6.4 19.4H9.6" stroke={ink} strokeWidth="1.7" />
            <path d="M8.0 16.0L16.0 8.0" stroke={ink} strokeWidth="1.75" />
            <rect x="15.2" y="15.2" width="3.6" height="3.6" rx="0.6" fill={cin} />
          </>
        );
      case "timing":
        return (
          <>
            <rect x="11.6" y="11.2" width="7.8" height="7.8" rx="1.6" fill={wash} />
            <path d="M8.0 3.8V6.8M16.0 3.8V6.8M4.6 9.6H19.4" stroke={gold} strokeWidth="1.2" />
            <path
              d="M19.4 11.8V7.6C19.4 6.5 18.5 5.6 17.4 5.6H6.6C5.5 5.6 4.6 6.5 4.6 7.6V17.4C4.6 18.5 5.5 19.4 6.6 19.4H12.0"
              stroke={ink}
              strokeWidth="1.7"
            />
            <path d="M7.8 13.0H10.2M7.8 16.0H9.8" stroke={ink} strokeWidth="1.45" />
            <circle cx="15.6" cy="15.2" r="1.6" fill={cin} />
          </>
        );
      case "compat":
        return (
          <>
            <ellipse cx="12.0" cy="12.0" rx="3.4" ry="5.2" fill={wash} />
            <circle cx="14.8" cy="12.0" r="5.5" stroke={gold} strokeWidth="1.25" />
            <path d="M13.6 8.2A5.6 5.6 0 1 0 13.6 15.8" stroke={ink} strokeWidth="1.7" />
            <path d="M14.8 6.5A5.5 5.5 0 0 1 20.3 12.0" stroke={ink} strokeWidth="1.65" />
            <circle cx="12.0" cy="12.0" r="1.5" fill={cin} />
          </>
        );
      case "crystal":
        return (
          <>
            <path d="M12.0 3.6L6.6 8.8V16.6L12.0 20.2V3.6Z" fill={wash} />
            <path d="M12.0 3.6V20.2M6.6 8.8L12.0 10.6L17.4 8.8M6.6 16.6L12.0 14.8L17.4 16.6" stroke={gold} strokeWidth="1.15" />
            <path d="M12.0 3.6L6.6 8.8V16.6L12.0 20.2L17.4 16.6V10.8" stroke={ink} strokeWidth="1.7" />
            <circle cx="17.2" cy="7.0" r="1.45" fill={cin} />
          </>
        );
      case "bindrune":
        return (
          <>
            <path d="M12.0 5.4L17.8 12.0L12.0 18.6L6.2 12.0Z" fill={wash} />
            <path d="M7.6 6.8L12.0 10.6L16.4 6.8M8.2 18.0L12.0 14.6L15.8 18.0" stroke={gold} strokeWidth="1.25" />
            <path d="M12.0 3.6V20.4" stroke={ink} strokeWidth="1.7" />
            <path d="M12.0 7.6L16.0 12.0L12.0 16.4L8.0 12.0Z" stroke={ink} strokeWidth="1.55" />
            <circle cx="17.8" cy="7.0" r="1.45" fill={cin} />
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
    <GenshuHallIcon id={id} size={20} className={className} decorative />
  );
  BoundHallIcon.displayName = `GenshuHallIcon(${id})`;
  return BoundHallIcon;
}

/**
 * 供 NAV_GROUPS、導覽列、CommandPalette 與首頁專館卡片直接掛載的 16 館圖標元件表。
 */
export const HALL_ICON_COMPONENTS: Readonly<
  Record<HallIconId, React.ComponentType<{ className?: string }>>
> = {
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
  tools: createHallIconComponent("tools"),
  naming: createHallIconComponent("naming"),
  timing: createHallIconComponent("timing"),
  compat: createHallIconComponent("compat"),
  crystal: createHallIconComponent("crystal"),
  bindrune: createHallIconComponent("bindrune"),
};
