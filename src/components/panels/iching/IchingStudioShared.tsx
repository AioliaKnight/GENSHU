"use client";

import React from "react";
import {
  formatZhouyiLineTitle,
  type BaguaElement,
  type HexagramClassicEntry,
} from "@/lib/data/iching64Hexagrams";

export type IchingStudioTab = "liuyao" | "heluo" | "meihua" | "hexagrams" | "bagua";

export type HexagramFinderMode = "none" | "compass" | "trigrams" | "palace" | "sixline";

export type HexagramDossierTab = "classics" | "moving" | "transforms";

export interface IchingHandoffPayload {
  binary: string;
  movingLines: number[]; // 1-indexed [1..6]
  openModal?: boolean;
}

export interface SavedIchingRecord {
  id: string;
  createdAt: string;
  baseKingWen: number;
  binary: string;
  movingLines: number[]; // 1-indexed [1..6]
  transformedKingWen: number;
  note: string;
}

export const ICHING_TAB_GUIDES: Record<
  IchingStudioTab,
  {
    title: string;
    shortSub: string;
    bestFor: string;
    method: string;
    difference: string;
  }
> = {
  liuyao: {
    title: "京房六爻・大六壬",
    shortSub: "問具體事・成敗應期",
    bestFor: "針對單一明確問題（投資進場、轉職、談判、感情走向）判斷具體成敗與時間點。",
    method: "以銅錢、數字或時間起卦，排定八宮、世應、六親、六神、月日旺衰與《增刪卜易》16 條實戰法則，並可切換大六壬三傳十二將。",
    difference: "最偏實戰成敗與應期精算，不單看卦辭字面，重點在六親生剋與動變力量。",
  },
  heluo: {
    title: "河洛理數・命卦",
    shortSub: "八字轉卦・先後天大運",
    bestFor: "依出生四柱天干地支換算「先天命卦、元堂爻、後天命卦」，鳥瞰前半生與後半生 12 步大運軌跡。",
    method: "以宋代陳摶、邵雍《河洛理數》起例：天干配洛書數、地支配河圖生成數，滿 25/30 遞減與三元五數寄宮定先天卦，安元堂爻後翻出後天卦，並以陽爻管 9 年、陰爻管 6 年推演歲運。",
    difference: "銜接八字四柱與《周易》64 卦的本命長線推命法，適合看人生上下半場結構轉折。",
  },
  meihua: {
    title: "梅花易數・體用",
    shortSub: "靈感速斷・趨勢轉折",
    bestFor: "臨時起念、想用靈感數字、字數或當下時間，三秒掌握事件大方向與發展脈絡。",
    method: "依宋代邵雍心法，將無動爻之卦定為「體（自己）」、含動爻之卦定為「用（外境）」，以五行生剋看初段、中段（互卦）與終局（變卦）。",
    difference: "起卦最輕快、門檻最低，適合快速掌握趨勢與互動強弱。",
  },
  hexagrams: {
    title: "64 卦全典・變爻",
    shortSub: "查原典白話・朱熹變爻",
    bestFor: "查詢特定一卦的古籍原文與白話解析，或把手上已知的六爻線型反查卦象與動爻。",
    method: "收錄完整 64 卦《卦辭・彖傳・大象傳・雜卦傳》、錯綜互卦四變結構，並內建朱熹多動爻斷法與本機紀錄收藏。",
    difference: "偏重經典義理研究與深度閱讀，也可一鍵將起出的卦送進「京房六爻」做納甲驗證。",
  },
  bagua: {
    title: "先後天八卦羅盤",
    shortSub: "基礎意象・手動組卦",
    bestFor: "從零認識乾兌離震巽坎艮坤八個基本符號，並自由組合上下卦觀察 64 卦如何形成。",
    method: "提供伏羲先天八卦（自然本體）與文王後天八卦（時空方位）雙模式切換，點選任意兩卦即時對應合成 64 卦。",
    difference: "屬於易理基礎百科與視覺羅盤，適合打底理解八卦原型與方位屬性。",
  },
};

export const EL_PILL: Record<BaguaElement, string> = {
  金: "pill-gold",
  木: "wuxing-wood",
  水: "wuxing-water",
  火: "wuxing-fire",
  土: "wuxing-earth",
};

export const TENDENCY_PILL: Record<HexagramClassicEntry["fortuneTendency"], string> = {
  大吉: "pill-jade",
  中吉: "pill-gold",
  平穩: "pill-indigo",
  轉折: "pill-gold",
  慎行: "pill-cinnabar",
};

export const TONE_PILL: Record<"jade" | "gold" | "cinnabar", string> = {
  jade: "pill-jade",
  gold: "pill-gold",
  cinnabar: "pill-cinnabar",
};

export const ICHING_RECORDS_STORAGE_KEY = "mingli_iching_moving_records_v1";

export const MEIHUA_SAMPLE_QUESTIONS = [
  "近期合作提案的推進節奏如何？",
  "未來三個月換跑道／轉職評估",
  "這筆投資或投入適合進場嗎？",
  "這段重要關係下一步的互動方向",
];

export const MEIHUA_HISTORY_STORAGE_KEY = "mingli_meihua_history_v1";

/** Crisp 6-line Hexagram SVG bar visual (binary is bottom-to-top, rendered top-to-bottom) */
export function HexagramLinesVisual({
  binary,
  movingLine,
  movingLines,
  onToggleLine,
  compact = false,
}: {
  binary: string;
  movingLine?: number;
  movingLines?: number[];
  onToggleLine?: (idx: number) => void;
  compact?: boolean;
}) {
  const lines = [5, 4, 3, 2, 1, 0]; // top (上爻) down to bottom (初爻)
  const w = compact ? 64 : 96;
  const h = compact ? 6 : 8;
  const gap = compact ? 5 : 7;

  return (
    <div className="inline-flex flex-col items-center" style={{ gap: `${gap}px` }}>
      {lines.map((idx) => {
        const isYang = binary[idx] === "1";
        const isMoving =
          movingLine === idx + 1 || (movingLines ? movingLines.includes(idx + 1) : false);
        const fill = isMoving
          ? "bg-[var(--accent-cinnabar)]"
          : idx >= 3
          ? "bg-[var(--accent-gold)]"
          : "bg-[var(--text-main)]";
        const symbol = isYang ? "○" : "×";
        const lineTitle = formatZhouyiLineTitle(idx, isYang ? "1" : "0");

        return (
          <div
            key={idx}
            role={onToggleLine ? "button" : undefined}
            tabIndex={onToggleLine ? 0 : undefined}
            onClick={onToggleLine ? () => onToggleLine(idx) : undefined}
            onKeyDown={
              onToggleLine
                ? (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onToggleLine(idx);
                    }
                  }
                : undefined
            }
            className={`flex items-center justify-between relative ${
              onToggleLine ? "cursor-pointer hover:opacity-80" : ""
            }`}
            style={{ width: `${w}px`, height: `${h}px` }}
            title={`${lineTitle}（${isYang ? "陽爻" : "陰爻"}${
              isMoving ? `・變爻 ${symbol}` : "・靜爻"
            }）${onToggleLine ? " — 點擊切換變爻" : ""}`}
          >
            {isYang ? (
              <span className={`w-full h-full rounded-sm ${fill}`} />
            ) : (
              <>
                <span className={`w-[42%] h-full rounded-sm ${fill}`} />
                <span className={`w-[42%] h-full rounded-sm ${fill}`} />
              </>
            )}
            {isMoving && !compact && (
              <span className="absolute -right-5 text-[11.5px] font-semibold tone-cinnabar leading-none">
                {symbol}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
