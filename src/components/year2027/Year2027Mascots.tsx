"use client";

import React, { useState } from "react";
import { PopIn, Reveal } from "./Year2027Motion";

/**
 * 2027 流年年曆・三靈獸敘事層（Q 版互動軌，object-contain 不裁切）。
 * 分工依 genshuTrioProfile 定案：玄小狐推演洞察（八字紫微占星）、
 * 窯小猊定心守護（六件大事與姓名）、樞小鶴天時報訊（月份與太歲）。
 * 靈獸只講白話與陪伴，判讀數字仍來自真引擎並標來源。
 */

export type YearMascotId = "xuanhu" | "yaoni" | "shuhe";

export const YEAR_MASCOTS: Record<
  YearMascotId,
  { name: string; role: string; src: string; tic: string }
> = {
  xuanhu: { name: "玄小狐", role: "毒舌軍師・看盤", src: "/mascot/xuanhu-sticker-orb.svg", tic: "嚶嗚" },
  yaoni: { name: "窯小猊", role: "守印保鑣・顧大事", src: "/mascot/yaoni-sticker-seal.svg", tic: "汪嗚" },
  shuhe: { name: "樞小鶴", role: "報時管家・盯月份", src: "/mascot/shuhe-sticker-scroll.svg", tic: "啾啾" },
};

const ORDER: YearMascotId[] = ["xuanhu", "yaoni", "shuhe"];

/** 靈獸對話泡泡：頭像＋名字職責＋一句白話，像朋友在旁邊講給你聽 */
export function MascotBubble({
  id,
  children,
  compact = false,
}: {
  id: YearMascotId;
  children: React.ReactNode;
  compact?: boolean;
}) {
  const m = YEAR_MASCOTS[id];
  return (
    <Reveal className={`flex items-start gap-3 text-left ${compact ? "" : "mt-5"}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={m.src}
        alt={`${m.name}（${m.role}）`}
        width={compact ? 44 : 60}
        height={compact ? 44 : 60}
        loading="lazy" decoding="async"
        className={`${compact ? "h-11 w-11" : "h-12 w-12 sm:h-[60px] sm:w-[60px]"} shrink-0 object-contain`}
      />
      <div className="relative min-w-0 flex-1 rounded-lg rounded-tl-sm border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-3">
        <p className="text-[12px] font-medium tracking-[0.18em] text-[var(--accent-brand)]">
          {m.name}・{m.role}
        </p>
        <div className={`mt-1 max-w-[34em] text-pretty leading-[1.85] text-[var(--text-secondary)] ${compact ? "text-[14px]" : "text-[14.5px]"}`}>
          {children}
        </div>
      </div>
    </Reveal>
  );
}

const TRIO_LINES: Record<YearMascotId, string[]> = {
  xuanhu: [
    "嚶嗚，先說好：我只講真引擎算出來的，太歲只是其中一欄，別自己嚇自己。",
    "八字、紫微、占星我來翻。術語我收進摺疊裡，你先聽白話就好。",
    "哼，推進月別拿來耍廢，慢行月別硬衝——這是我今年最想盯你的兩件事。",
    "嚶嗚，不同系統說法不一樣很正常。角度不同，不用逼它們統一。",
    "六件大事先挑你最在意的那件看，其他的慢慢翻，不用一次讀完。",
    "咻咻，查完把推進月寫進行事曆。知道沒用，排進日子才算數。",
  ],
  yaoni: [
    "汪嗚！戀愛、金錢、事業六件大事我守著，一件一件陪你看，不慌。",
    "名字寫上來，我幫你把印蓋在年曆封面。汪嗚，定心落印！",
    "低潮月來找我翻肚皮。先吃飽睡好，再談大事，這是瑞獸的專業建議。",
    "汪嗚，錢的事慢慢來：順勢月談、慢行月對帳，緩衝留好就不怕。",
    "哼唧，重要合約不當場簽。帶回家睡一晚，我陪你逐條看。",
    "大事一件一件來。今年只要把最重要那件推過線，就是好年。",
  ],
  shuhe: [
    "啾啾！十二個月的推進與慢行我盯著，查完寫進行事曆，準時提醒你。",
    "嘎咕，立春才交棒喔。1、2 月出生的朋友，生肖可能跟你想的不一樣。",
    "逐月年曆一頁一頁翻，每個月都有我們輪值，陪你把一年走完。",
    "啾啾，逆行期我標好了。那是回頭整理的時間，不是倒楣。",
    "推進月提前一週準備，慢行月提前排休息——我都幫你算進 ICS 了。",
    "嘎咕，今年不用每個月都衝。走對月份，比走滿十二個月重要。",
  ],
};

/** 入場三靈獸聊天室：點誰誰說話，先認識陪你翻年曆的三位 */
export function MascotTrioChat() {
  const [active, setActive] = useState<YearMascotId>("xuanhu");
  const [turn, setTurn] = useState<Record<YearMascotId, number>>({ xuanhu: 0, yaoni: 0, shuhe: 0 });
  const m = YEAR_MASCOTS[active];

  function poke(id: YearMascotId) {
    if (id === active) {
      setTurn((t) => ({ ...t, [id]: (t[id] + 1) % TRIO_LINES[id].length }));
    } else {
      setActive(id);
    }
  }

  return (
    <div className="mt-7 border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-4 sm:px-5">
      <p className="text-[12px] font-medium tracking-[0.24em] text-[var(--accent-gold)]">
        三靈獸陪你翻年曆・點牠們說話
      </p>
      <div className="mt-3 flex items-end justify-between gap-1 sm:justify-center sm:gap-6" role="group" aria-label="選一位靈獸說話">
        {ORDER.map((id) => {
          const item = YEAR_MASCOTS[id];
          const isActive = id === active;
          return (
            <button
              key={id}
              type="button"
              onClick={() => poke(id)}
              aria-pressed={isActive}
              aria-label={`${item.name}，${item.role}${isActive ? "，再點一次換一句" : ""}`}
              className="flex min-h-[44px] touch-manipulation select-none flex-col items-center gap-1 rounded-lg px-2 py-1 transition-transform active:scale-95"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <span className="grid h-[84px] w-[84px] place-items-end justify-center">
                <img
                  src={item.src}
                  alt=""
                  width={84}
                  height={84}
                  loading="lazy" decoding="async"
                  className={`h-[84px] w-[84px] origin-bottom object-contain transition-[opacity,transform] duration-300 motion-safe:animate-none ${isActive ? "scale-100 opacity-100" : "scale-[0.74] opacity-70"}`}
                />
              </span>
              <span className={`text-[13px] ${isActive ? "font-medium text-[var(--accent-brand)]" : "text-[var(--text-muted)]"}`}>
                {item.name}
              </span>
              <span className="whitespace-nowrap text-[12px] text-[var(--text-muted)]">{item.role}</span>
            </button>
          );
        })}
      </div>
      <div aria-live="polite" className="relative mx-auto mt-3 max-w-xl rounded-lg rounded-tl-sm border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-3 text-left">
        <p className="text-[12px] font-medium tracking-[0.18em] text-[var(--accent-brand)]">{m.name}說</p>
        <PopIn key={`${active}-${turn[active]}`}><p className="mt-1 text-[15px] leading-[1.85] text-[var(--text-secondary)]">{TRIO_LINES[active][turn[active]]}</p></PopIn>
        <p className="mt-1 text-[12px] text-[var(--text-muted)]">再點{m.name}一次，換一句聽</p>
      </div>
    </div>
  );
}
