"use client";

import React from "react";
import { MAJOR_ARCANA, TAROT_78_DECK } from "@/lib/data/tarot78DB";
import type { ShuffledDeckSlot } from "../TarotDeckPicker";
import type { TarotSpreadId } from "@/lib/types";

export type RitualStage = "setup" | "shuffling" | "cutting" | "picking" | "reading";

export type TarotReadingTab =
  | "summary"
  | "pictorial"
  | "astro"
  | "kabbalah"
  | "elements"
  | "narrative"
  | "hidden";

export interface TarotLightboxCard {
  src: string;
  title: string;
  subtitle: string;
  isReversed?: boolean;
}

export function secureRandomFloat(): number {
  if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
    const arr = new Uint32Array(1);
    window.crypto.getRandomValues(arr);
    return arr[0] / 4294967296;
  }
  return Math.random();
}

export function buildShuffledFullDeck(
  mode: "full78" | "major22",
  allowReversed: boolean
): ShuffledDeckSlot[] {
  const source = [...(mode === "major22" ? MAJOR_ARCANA : TAROT_78_DECK)];
  for (let i = source.length - 1; i > 0; i--) {
    const j = Math.floor(secureRandomFloat() * (i + 1));
    [source[i], source[j]] = [source[j], source[i]];
  }
  return source.map((card, idx) => ({
    slotIndex: idx,
    cardId: card.id,
    isReversed: allowReversed ? secureRandomFloat() < 0.32 : false,
  }));
}

export const SAMPLE_TAROT_QUESTIONS = [
  "這個新機會或合作案接下來三個月的發展走向？",
  "選項 A（留原職穩健）與選項 B（轉型跳槽）該怎麼選？",
  "我目前在工作與生活方向上，最該看見的盲點與突破契機是什麼？",
  "這段重要關係接下來的真實狀態與相處建議？",
];

export type TarotQuestionCategoryId =
  | "recommended"
  | "love"
  | "career"
  | "choice"
  | "wealth"
  | "inner";

export interface TarotQuestionCategory {
  id: Exclude<TarotQuestionCategoryId, "recommended">;
  label: string;
  questions: string[];
}

export const TAROT_QUESTION_CATEGORIES: TarotQuestionCategory[] = [
  {
    id: "love",
    label: "感情與關係",
    questions: [
      "這段重要關係接下來的真實狀態與相處建議？",
      "對方現在心裡對我的真實想法與態度是什麼？",
      "我們之間目前最需要解決的溝通課題是什麼？",
      "我接下來三個月的感情運勢與桃花契機如何？",
      "這段曖昧或互動有沒有機會再更進一步？",
    ],
  },
  {
    id: "career",
    label: "工作與事業",
    questions: [
      "這個新機會或合作案接下來三個月的發展走向？",
      "我目前在工作或專案上最卡關的原因與解法是什麼？",
      "接下來一季我的職場發展重點與貴人助力在哪裡？",
      "我現在適合主動爭取升遷、加薪或承接新任務嗎？",
      "這份工作長遠來看是否適合我繼續投入？",
    ],
  },
  {
    id: "choice",
    label: "抉擇二選一",
    questions: [
      "選項 A（留在現狀穩健發展）與選項 B（跳槽轉型）該怎麼選？",
      "選項 A（主動出擊表態）與選項 B（先觀望等待）哪個較有利？",
      "選項 A（接受這個合作或邀約）與選項 B（婉拒另尋機會）怎麼選？",
      "選項 A（自己獨立執行）與選項 B（找夥伴合作）哪條路更順？",
    ],
  },
  {
    id: "wealth",
    label: "財運與機會",
    questions: [
      "我近期三個月的整體財運走勢與需要注意的財務風險？",
      "這個副業或新投資方向目前值得投入時間與資源嗎？",
      "我要怎麼調整做法，才能讓收入與實質回報更穩定成長？",
      "近期有沒有容易被我忽略的賺錢或資源整合機會？",
    ],
  },
  {
    id: "inner",
    label: "內心與方向",
    questions: [
      "我目前在工作與生活方向上，最該看見的盲點與突破契機是什麼？",
      "今天或這週我最需要留意的核心提醒是什麼？",
      "最近讓我感到焦慮或停滯的真正原因，以及該怎麼鬆開？",
      "現階段我最該先放下什麼舊包袱，才能迎來新局面？",
    ],
  },
];

export const SPREAD_RECOMMENDED_QUESTIONS: Record<TarotSpreadId, string[]> = {
  single: [
    "今天或這週我最需要留意的核心提醒是什麼？",
    "這件事現在最關鍵的突破口在哪裡？",
    "面對眼前的狀況，我今天最適合採取什麼態度？",
    "目前這件事對我來說是好訊號還是該先慢一點？",
  ],
  three_time: [
    "這個新機會或合作案接下來三個月的發展走向？",
    "這件事從過去到現在的脈絡，以及接下來會怎麼發展？",
    "我目前的職場或學業計畫接下來三個月會如何推進？",
    "這段關係從近況看下來，未來的演變趨勢如何？",
  ],
  simple_cross: [
    "我目前最想推進的這件事，阻力、助力與未來走向各是什麼？",
    "這項工作或合作案的全盤局勢，該怎麼借力化解卡點？",
    "我現在面對的難題，背後根本原因與最可能的發展是什麼？",
    "這段關係目前的阻礙、助力與後續趨勢怎麼看？",
  ],
  choice_two: [
    "選項 A（留在現狀穩健發展）與選項 B（跳槽轉型）該怎麼選？",
    "選項 A（主動出擊表態）與選項 B（先觀望等待）哪個較有利？",
    "選項 A（接受這個合作或邀約）與選項 B（婉拒另尋機會）怎麼選？",
    "選項 A（自己獨立執行）與選項 B（找夥伴合作）哪條路更順？",
  ],
  love_bond: [
    "這段重要關係接下來的真實狀態與相處建議？",
    "對方現在心裡對我的真實想法與態度是什麼？",
    "我們之間目前最需要解決的溝通課題是什麼？",
    "這段曖昧或互動有沒有機會再更進一步？",
  ],
  career_wealth: [
    "我目前在工作或專案上最卡關的原因與解法是什麼？",
    "接下來一季我的職場發展重點與貴人助力在哪裡？",
    "這個副業或新投資方向目前值得投入時間與資源嗎？",
    "我現在適合主動爭取升遷、加薪或承接新任務嗎？",
  ],
  moon_cycle: [
    "這個月我最適合啟動什麼新目標，又該放下什麼舊負擔？",
    "接下來一個月我的工作與生活節奏該如何安排最順？",
    "針對我最在意的計畫，這個週期該怎麼推進與收成？",
    "近期我最該調整哪些習慣，才能讓運勢與狀態回升？",
  ],
  shadow_work: [
    "最近讓我感到焦慮或停滯的真正原因，以及該怎麼鬆開？",
    "我在感情或人際裡反覆遇到的盲點與真正內在需求是什麼？",
    "我身上有哪些還沒被看見的優勢，可以幫我走出低潮？",
    "現階段我最該先放下什麼執念，才能讓自己更輕鬆？",
  ],
  horseshoe: [
    "這件事從遠因到未來結果的完整演變與最佳行動是什麼？",
    "我接下來半年的事業與生活轉折點，以及外在環境的影響？",
    "這個重要計畫會遇到哪些外在變數，我現在第一步該怎麼做？",
    "這段關係或合作在周遭環境影響下，接下來會往哪裡走？",
  ],
  celtic_cross: [
    "這個重要人生決定或轉型計畫，未來半年的完整全盤走向？",
    "我目前這件最在意的大事，內外阻力、真實心態與最終結果？",
    "這段長期關係或婚姻的深層狀態、課題與未來發展？",
    "我今年在事業與財務上的整體格局與關鍵破局點是什麼？",
  ],
};

export interface SpreadUsageGuide {
  bestFor: string;
  readOrderTip: string;
  layoutBadge: string;
}

export const SPREAD_USAGE_GUIDES: Record<TarotSpreadId, SpreadUsageGuide> = {
  single: {
    bestFor: "適合每天開局提醒、單一念頭確認，或想快速抓重點時使用。",
    readOrderTip: "抽完直接看這張牌的正逆位關鍵提醒，作為今天的行動錨點。",
    layoutBadge: "單張聚焦",
  },
  three_time: {
    bestFor: "適合看一件事情的前因後果與短期（1–3 個月）發展趨勢。",
    readOrderTip: "由左到右依序讀：過去如何造成現在，現在又會把你帶往哪裡。",
    layoutBadge: "橫排三張",
  },
  simple_cross: {
    bestFor: "想一次看清阻力、助力、根本原因與未來走向時最好用。",
    readOrderTip: "抽完會以十字排開：先看中間現況，再看左右阻助與上下根源趨勢。",
    layoutBadge: "3×3 十字實景",
  },
  choice_two: {
    bestFor: "在兩件事之間猶豫不決（例如留任或轉職、做或不做）時專用。",
    readOrderTip: "抽牌前先鎖定選項 A 與 B，抽完會排成經典 V 字：底中 #1 現況，左翼 #2 A過程 → #4 A結果，右翼 #3 B過程 → #5 B結果。",
    layoutBadge: "V 字型雙軌",
  },
  love_bond: {
    bestFor: "專門用來檢視曖昧、交往、伴侶或重要人際之間的雙向心態、阻礙與外界影響。",
    readOrderTip: "抽完排成 6 張人際十字：下 #1 我的心態、上 #2 對方心態、左 #3 現在、中 #4 阻礙（配 #6 外界環境／建議）、右 #5 未來。",
    layoutBadge: "六張關係十字",
  },
  career_wealth: {
    bestFor: "適合求職轉職、專案卡關、創業合作或財務規劃的實務分析。",
    readOrderTip: "重點看第 2 張卡點與第 3 張可用資源，照第 4 張策略落地最快見效。",
    layoutBadge: "五張實戰陣",
  },
  moon_cycle: {
    bestFor: "適合月初規劃、設定新習慣，或想幫生活重新整理步調時使用。",
    readOrderTip: "依新月啟動、上弦推進、滿月驗收、下弦放下的節奏安排一個月行動。",
    layoutBadge: "四張月相流",
  },
  shadow_work: {
    bestFor: "純粹探索內心世界與深層自我對話（自動切換 22 張大阿爾克納）。",
    readOrderTip: "四角對應 #1 人格面具、#2 陰影、#3 阿尼瑪／阿尼姆斯、#4 智慧老人指引，共同收束至中央 #5 現階段心靈目標。",
    layoutBadge: "五張榮格大牌",
  },
  horseshoe: {
    bestFor: "比三牌陣更細膩，適合同時想看清「自身行動」與「外在環境」的影響。",
    readOrderTip: "沿 1 到 7 號依序看時間演變、隱藏考驗、外界風向與最後的收穫。",
    layoutBadge: "七張弧形陣",
  },
  celtic_cross: {
    bestFor: "面臨人生重大抉擇或長期複雜課題時，用來做最完整的深度盤點。",
    readOrderTip: "抽完左區呈現十字核心與內外張力，右區由下往上看到最終歸宿。",
    layoutBadge: "十字＋權杖柱",
  },
};

export const EL_PILL: Record<"火" | "水" | "風" | "土", string> = {
  火: "pill-cinnabar",
  水: "pill-indigo",
  風: "pill-jade",
  土: "pill-gold",
};

export const EL_BAR: Record<"火" | "水" | "風" | "土", string> = {
  火: "bg-[var(--accent-cinnabar)]",
  水: "bg-[var(--accent-cyan)]",
  風: "bg-[var(--accent-jade)]",
  土: "bg-[var(--accent-ochre)]",
};

export const EL_ROLE: Record<"火" | "水" | "風" | "土", string> = {
  火: "行動突破",
  水: "情感直覺",
  風: "思辨決斷",
  土: "務實落地",
};

export function SpreadMiniDiagram({
  count,
  id,
  active,
}: {
  count: number;
  id: TarotSpreadId;
  active: boolean;
}) {
  const cardCls = `rounded-[2px] border ${
    active
      ? "bg-[#fbf9f4]/90 border-[#fbf9f4]"
      : "bg-[var(--accent-gold)]/20 border-[var(--accent-gold)]/70"
  }`;

  if (count === 1) {
    return (
      <div className="flex items-center justify-center h-6">
        <span className={`w-3.5 h-5 ${cardCls}`} />
      </div>
    );
  }
  if (id === "simple_cross") {
    return (
      <div className="relative w-7 h-6 flex items-center justify-center">
        <span className={`w-2 h-2.5 ${cardCls}`} />
        <span className={`w-2 h-2.5 absolute left-0 ${cardCls}`} />
        <span className={`w-2 h-2.5 absolute right-0 ${cardCls}`} />
        <span className={`w-2 h-1.5 absolute top-0 ${cardCls}`} />
        <span className={`w-2 h-1.5 absolute bottom-0 ${cardCls}`} />
      </div>
    );
  }
  if (id === "choice_two") {
    return (
      <div className="relative w-8 h-6 flex items-end justify-center">
        <span className={`w-1.5 h-2.5 absolute left-0 top-0 ${cardCls}`} />
        <span className={`w-1.5 h-2.5 absolute left-1.5 top-2 ${cardCls}`} />
        <span className={`w-1.5 h-2.5 ${cardCls}`} />
        <span className={`w-1.5 h-2.5 absolute right-1.5 top-2 ${cardCls}`} />
        <span className={`w-1.5 h-2.5 absolute right-0 top-0 ${cardCls}`} />
      </div>
    );
  }
  if (id === "love_bond") {
    return (
      <div className="relative w-8 h-6 flex items-center justify-center">
        <span className={`w-1.5 h-2 absolute top-0 ${cardCls}`} />
        <span className={`w-1.5 h-2.5 absolute left-0.5 ${cardCls}`} />
        <span className={`w-1.5 h-2.5 ${cardCls}`} />
        <span className={`w-1.5 h-2.5 absolute translate-x-1 rotate-12 opacity-85 ${cardCls}`} />
        <span className={`w-1.5 h-2.5 absolute right-0.5 ${cardCls}`} />
        <span className={`w-1.5 h-2 absolute bottom-0 ${cardCls}`} />
      </div>
    );
  }
  if (id === "shadow_work") {
    return (
      <div className="relative w-8 h-6 flex items-center justify-center">
        <span className={`w-1.5 h-2.5 absolute left-0.5 top-0 ${cardCls}`} />
        <span className={`w-1.5 h-2.5 absolute right-0.5 top-0 ${cardCls}`} />
        <span className={`w-1.5 h-2.5 ${cardCls}`} />
        <span className={`w-1.5 h-2.5 absolute left-0.5 bottom-0 ${cardCls}`} />
        <span className={`w-1.5 h-2.5 absolute right-0.5 bottom-0 ${cardCls}`} />
      </div>
    );
  }
  if (count === 3) {
    return (
      <div className="flex items-center justify-center gap-1 h-6">
        <span className={`w-2.5 h-4 ${cardCls}`} />
        <span className={`w-2.5 h-4 ${cardCls}`} />
        <span className={`w-2.5 h-4 ${cardCls}`} />
      </div>
    );
  }
  if (count === 4) {
    return (
      <div className="flex items-center justify-center gap-1 h-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <span
            key={i}
            style={{
              transform:
                id === "moon_cycle" ? `translateY(${i === 1 || i === 2 ? -2 : 1}px)` : undefined,
            }}
            className={`w-2 h-3.5 ${cardCls}`}
          />
        ))}
      </div>
    );
  }
  if (count === 7) {
    return (
      <div className="flex items-end justify-center gap-[2px] h-6">
        {[0, -2, -4, -5, -4, -2, 0].map((y, i) => (
          <span
            key={i}
            style={{ transform: `translateY(${y}px)` }}
            className={`w-1.5 h-3 ${cardCls}`}
          />
        ))}
      </div>
    );
  }
  if (count === 10) {
    return (
      <div className="flex items-center justify-center gap-1.5 h-6">
        <div className="relative w-5 h-5 flex items-center justify-center">
          <span className={`w-2 h-3.5 ${cardCls}`} />
          <span className={`w-3.5 h-2 absolute ${cardCls}`} />
        </div>
        <div className="flex flex-col gap-[1px]">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`w-2 h-1 ${cardCls}`} />
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="flex items-center justify-center gap-0.5 h-6">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`w-2 h-3.5 ${cardCls} ${i === 2 ? "-translate-y-0.5" : ""}`}
        />
      ))}
    </div>
  );
}
