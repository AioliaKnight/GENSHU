"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronUp, RefreshCw, Sparkles } from "lucide-react";
import {
  GENSHU_MASCOT_TRIO,
  type MascotId,
} from "@/lib/mascot/genshuTrioProfile";
export type TarotAppTab = "today" | "divination" | "atlas" | "academy" | "journal";

const MASCOT_STORAGE_KEY = "genshu_active_mascot_v1";
const COLLAPSE_STORAGE_KEY = "genshu_tarot_mascot_collapsed_v1";

const MASCOT_ORDER: readonly MascotId[] = ["xuanhu", "shuhe", "yaoni"];

const TAB_SPRITE_MAP: Record<TarotAppTab, Record<MascotId, string>> = {
  today: {
    xuanhu: "/mascot/xuanhu-tarot-peek.svg",
    shuhe: "/mascot/shuhe-tarot-reading.svg",
    yaoni: "/mascot/yaoni-floor-peek.svg",
  },
  divination: {
    xuanhu: "/mascot/xuanhu-tarot-shuffle.svg",
    shuhe: "/mascot/shuhe-star-compass.svg",
    yaoni: "/mascot/yaoni-orb-hug.svg",
  },
  atlas: {
    xuanhu: "/mascot/xuanhu-star-scroll.svg",
    shuhe: "/mascot/shuhe-tarot-reading.svg",
    yaoni: "/mascot/yaoni-zen-meditate.svg",
  },
  academy: {
    xuanhu: "/mascot/xuanhu-fan-twirl.svg",
    shuhe: "/mascot/shuhe-bell-dance.svg",
    yaoni: "/mascot/yaoni-tarot-cheer.svg",
  },
  journal: {
    xuanhu: "/mascot/xuanhu-zen-tea.svg",
    shuhe: "/mascot/shuhe-scroll-peek.svg",
    yaoni: "/mascot/yaoni-lucky-roll.svg",
  },
};

const POKE_SPRITE_CYCLE: Record<MascotId, readonly string[]> = {
  xuanhu: [
    "/mascot/xuanhu-tarot-shuffle.svg",
    "/mascot/xuanhu-fan-twirl.svg",
    "/mascot/xuanhu-joy-hop.svg",
    "/mascot/xuanhu-blush-combo.svg",
  ],
  shuhe: [
    "/mascot/shuhe-tarot-reading.svg",
    "/mascot/shuhe-bell-dance.svg",
    "/mascot/shuhe-happy-laugh.svg",
    "/mascot/shuhe-sparkle-gift.svg",
  ],
  yaoni: [
    "/mascot/yaoni-tarot-cheer.svg",
    "/mascot/yaoni-lucky-roll.svg",
    "/mascot/yaoni-floor-peek.svg",
    "/mascot/yaoni-happy-zoomies.svg",
  ],
};

const TAB_WHISPERS: Record<TarotAppTab, Record<MascotId, readonly string[]>> = {
  today: {
    xuanhu: [
      "嚶嗚～今日一牌不在於預言吉凶，而是幫你看清今天最值得留神的一個切入點。",
      "咻咻，抽牌前先吐一口氣，把腦中雜念暫時放到桌邊，牌面會回得更俐落喔。",
      "呼嚕嚕……就算抽到逆位也別皺眉，逆位常常是在替你踩煞車、提醒補好細節。",
    ],
    shuhe: [
      "啾啾！晨昏光影流轉，先抽一張今日主牌，讓本鶴陪你定下今天的步調吧。",
      "嘎咕～翻完今日牌後，不妨順手記下一句靈感，月底回頭看會特別有感觸。",
      "噗嚕噗嚕，今天的風向與元素我都幫你整理好了，從容一步步走就行！",
    ],
    yaoni: [
      "哼唧……本猊從案頭露兩隻耳朵偷看一眼，今天想讓塔羅陪你聊聊什麼小事呀？",
      "汪嗚！不管今天抽到哪張牌，小猊都會抱著星辰牌在旁邊幫你打氣喔。",
      "嗷嗚～先別急著擔憂還沒發生的事，把今天眼前這一步走穩就很棒啦！",
    ],
  },
  divination: {
    xuanhu: [
      "咻咻～本狐幫你把七十八張牌浮空洗勻啦！帶著具體對象與時間提問，解讀最犀利。",
      "嚶嗚，切牌與選牌時別用邏輯硬算，第一眼吸住你目光的那張通常最貼近直覺。",
      "嗷嗚！開牌後記得連著看元素流動與正逆位比例，答案往往藏在牌與牌之間。",
    ],
    shuhe: [
      "啾啾～牌陣鋪好了！先把問題收斂成『我該如何調整』，牌面會給你最踏實的線索。",
      "嘎咕，多牌並讀時先看主軸大阿爾克那，再看小牌的日常細節，脈絡就會非常清楚。",
      "噗嚕噗嚕，洗牌時放慢呼吸三秒鐘，心靜下來，直覺自然就會對準頻率。",
    ],
    yaoni: [
      "汪嗚！小猊幫你把牌桌暖好了，帶著好奇心而不是焦慮來抽牌，會看見更多可能喔！",
      "嗷嗚～抽完牌若覺得資訊量很大，先挑一句最有共鳴的行動建議去試就對了。",
      "呼嚕嚕，占卜不是給你設框架，而是幫你把心裡原本就有的直覺照亮出來。",
    ],
  },
  atlas: {
    xuanhu: [
      "嚶嗚，翻牌典別硬背關鍵字——先盯著畫面裡的人物視線、地景與顏色，牌義自然會說話。",
      "咻咻，新版牌典已經補上正逆位是非傾向、時機節奏與盲點提醒，複習起來超順手。",
      "呼嚕嚕，把對某張牌的親身生活體悟寫進個人筆記，久了就是只屬於你的塔羅字典。",
    ],
    shuhe: [
      "啾啾！本鶴捧著牌卡陪你細讀——大牌看人生課題，小牌看日常元素與數字演變。",
      "嘎咕，如果常對兩張牌搞混，可以比對它們的元素與黃金黎明旬度，立刻就能分清楚。",
      "噗嚕噗嚕，每天隨手點一張牌典看兩分鐘，七十八張牌很快就會變成你的老朋友。",
    ],
    yaoni: [
      "汪嗚～看牌典不用一次全部背完，挑一張今天特別有眼緣的牌細細品味就好！",
      "嗷嗚！宮廷牌常代表不同性格或處事風格，想像身邊像這張牌的朋友會更好記喔。",
      "哼唧，看到逆位別怕，逆位常常只是正位能量過多、不足或卡在心裡還沒說出口。",
    ],
  },
  academy: {
    xuanhu: [
      "咻咻～看本狐轉扇助陣！三牌敘事與雙牌組合若抓到合理切入點，都會給茶金肯定喔。",
      "嚶嗚，答錯的牌會自動排進記憶翻卡待複習清單，多翻兩輪就能把盲區徹底練熟！",
      "嗷嗚！連對的時候別太得意，每題選項長度都已校正平衡，要靠真功夫看懂牌意。",
    ],
    shuhe: [
      "啾啾～銅鈴一響，開考大吉！先做幾張記憶翻卡熱身，再挑戰三牌敘事會更順手。",
      "嘎咕！逆位解讀九式跟元素尊貴都是進階高分關鍵，答完記得順便看解析小卡片。",
      "噗嚕噗嚕，每次練習累積的積分都會記在成就殿堂裡，本鶴替你敲鈴見證每一階段突破！",
    ],
    yaoni: [
      "汪嗚！小猊舉起星辰牌幫你加油！就算選到『合理但未全面』也不會算錯、照樣保連對喔。",
      "嗷嗚～壓力太大就點我一下看打滾加油，學塔羅本來就是一場開心的探索旅程！",
      "呼嚕嚕，六十秒閃電挑戰超刺激，練完別忘了去成就殿堂領取你的專屬勳章！",
    ],
  },
  journal: {
    xuanhu: [
      "嚶嗚，占卜日誌才是練出準度的秘密武器——兩週後回頭覆盤，你會驚訝牌面有多誠實。",
      "咻咻，記錄當時的心情與後續真實結果，本狐最愛陪你一起比對哪些元素最常來敲門。",
    ],
    shuhe: [
      "啾啾！每一筆牌陣紀錄都是時間留下的線索，整理起來就能看見自己這段日子的成長軌跡。",
      "嘎咕，別忘了偶爾幫特別準確的牌陣補上一句覆盤心得，這會讓解讀直覺越來越敏銳。",
    ],
    yaoni: [
      "汪嗚～翻開舊日誌時，會發現當時讓你睡不著的小煩惱，現在都已經順利跨過去啦！",
      "嗷嗚，把每次抽牌當作寫給未來自己的明信片，小猊在旁邊幫你好好收著！",
    ],
  },
};

function readInitialMascot(): MascotId {
  if (typeof window === "undefined") return "xuanhu";
  try {
    const saved = window.localStorage.getItem(MASCOT_STORAGE_KEY);
    if (saved === "xuanhu" || saved === "shuhe" || saved === "yaoni") {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return "xuanhu";
}

export function TarotMascotCompanion({ activeTab }: { activeTab: TarotAppTab }) {
  const [mascotId, setMascotId] = useState<MascotId>("xuanhu");
  const [collapsed, setCollapsed] = useState(false);
  const [pokeIndex, setPokeIndex] = useState<number | null>(null);
  const [whisperIdx, setWhisperIdx] = useState(0);
  const [isBouncing, setIsBouncing] = useState(false);

  // Sync with main-site active mascot + collapsed preference
  useEffect(() => {
    setMascotId(readInitialMascot());
    try {
      if (window.localStorage.getItem(COLLAPSE_STORAGE_KEY) === "1") {
        setCollapsed(true);
      }
    } catch {
      // ignore
    }
    const onSync = (e: Event) => {
      const detail = (e as CustomEvent<MascotId>).detail;
      if (detail === "xuanhu" || detail === "shuhe" || detail === "yaoni") {
        setMascotId(detail);
        setPokeIndex(null);
      }
    };
    window.addEventListener("genshu:mascot-sync", onSync);
    return () => window.removeEventListener("genshu:mascot-sync", onSync);
  }, []);

  // Reset temporary poke pose when switching tabs
  useEffect(() => {
    setPokeIndex(null);
    setWhisperIdx(0);
  }, [activeTab]);

  const mascot = GENSHU_MASCOT_TRIO[mascotId];

  const activeSprite = useMemo(() => {
    if (pokeIndex !== null) {
      const cycle = POKE_SPRITE_CYCLE[mascotId];
      return cycle[pokeIndex % cycle.length];
    }
    return TAB_SPRITE_MAP[activeTab][mascotId];
  }, [activeTab, mascotId, pokeIndex]);

  const activeWhisper = useMemo(() => {
    const pool = TAB_WHISPERS[activeTab][mascotId];
    return pool[whisperIdx % pool.length];
  }, [activeTab, mascotId, whisperIdx]);

  const handleSelectMascot = (next: MascotId) => {
    setMascotId(next);
    setPokeIndex(null);
    setWhisperIdx(0);
    setIsBouncing(true);
    window.setTimeout(() => setIsBouncing(false), 380);
    try {
      window.localStorage.setItem(MASCOT_STORAGE_KEY, next);
      window.dispatchEvent(new CustomEvent("genshu:mascot-sync", { detail: next }));
    } catch {
      // ignore
    }
  };

  const handlePoke = () => {
    setPokeIndex((prev) => (prev === null ? 0 : prev + 1));
    setWhisperIdx((prev) => prev + 1);
    setIsBouncing(true);
    window.setTimeout(() => setIsBouncing(false), 380);
  };

  const toggleCollapsed = () => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(COLLAPSE_STORAGE_KEY, next ? "1" : "0");
      } catch {
        // ignore
      }
      return next;
    });
  };

  if (collapsed) {
    return (
      <div className="mt-5 flex justify-end">
        <button
          type="button"
          onClick={toggleCollapsed}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[12px] text-[var(--text-secondary)] hover:border-[var(--gold-on-dark)]/60 hover:text-[var(--text-main)] transition-colors touch-manipulation"
        >
          <img
            src={activeSprite}
            alt={mascot.nameZh}
            width={22}
            height={22}
            className="w-[22px] h-[22px] object-contain"
          />
          <span className="font-medium">{mascot.nameZh}伴讀</span>
          <ChevronUp className="w-3.5 h-3.5 text-[var(--text-muted)]" />
        </button>
      </div>
    );
  }

  return (
    <section
      aria-label="玄樞三靈獸塔羅伴讀"
      className="mt-6 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-card)]/95 px-3.5 py-3 sm:px-4 sm:py-3.5 transition-colors"
    >
      <div className="flex items-center gap-3.5">
        {/* Interactive Mascot Sprite */}
        <button
          type="button"
          onClick={handlePoke}
          aria-label={`與${mascot.nameZh}互動`}
          className="relative shrink-0 w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-[3px] border border-[var(--gold-on-dark)]/40 bg-[var(--bg-reading-well)] flex items-center justify-center overflow-hidden hover:border-[var(--gold-on-dark)]/80 active:scale-[0.97] transition-all touch-manipulation group"
        >
          <img
            src={activeSprite}
            alt={mascot.nameZh}
            width={64}
            height={64}
            className={`w-14 h-14 sm:w-[62px] sm:h-[62px] object-contain transition-transform duration-300 ${
              isBouncing ? "-translate-y-1.5 scale-105" : "group-hover:scale-105"
            }`}
          />
        </button>

        {/* Whisper & Compact Controls */}
        <div className="flex-1 min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#284664] dark:text-[#8bb4db]">
                <Sparkles className="w-3.5 h-3.5 text-[var(--gold-on-dark)] shrink-0" />
                {mascot.nameZh}
              </span>
              <span className="text-[11.5px] text-[var(--text-muted)] truncate hidden sm:inline">
                {mascot.epithet}
              </span>
            </div>

            <div className="flex items-center gap-1">
              <div className="inline-flex items-center gap-0.5 p-0.5 rounded-full bg-[var(--bg-reading-well)] border border-[var(--border-subtle)]">
                {MASCOT_ORDER.map((id) => {
                  const item = GENSHU_MASCOT_TRIO[id];
                  const active = id === mascotId;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleSelectMascot(id)}
                      className={`px-2 py-0.5 rounded-full text-[11.5px] font-medium transition-colors whitespace-nowrap touch-manipulation ${
                        active
                          ? "bg-[#284664] text-[#f7f2e8]"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      {item.nameZh}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={handlePoke}
                aria-label="換一句靈獸小語"
                title="換一句"
                className="w-6 h-6 inline-flex items-center justify-center rounded-full text-[var(--text-muted)] hover:text-[var(--accent-starlight)] hover:bg-[var(--bg-reading-well)] transition-colors touch-manipulation"
              >
                <RefreshCw className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={toggleCollapsed}
                aria-label="收合靈獸伴讀"
                title="收合"
                className="w-6 h-6 inline-flex items-center justify-center rounded-full text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-reading-well)] transition-colors touch-manipulation"
              >
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <p
            onClick={handlePoke}
            className="text-[13px] leading-[1.72] text-[var(--text-secondary)] cursor-pointer select-none"
          >
            {activeWhisper}
          </p>
        </div>
      </div>
    </section>
  );
}
