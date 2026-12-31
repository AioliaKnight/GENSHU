"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const WISHLIST_KEY = "genshu_dream_wishlist_v1";

const UPCOMING_TERMINALS = [
  {
    id: "circus",
    name: "失眠馬戲團",
    theme: "雲上遊樂園・抽潛意識怪獸",
    host: "玻璃小丑半拍・狐面鏡十三・水母漂漂",
    line: "睡不著超過十五分鐘？天花板會垂下發光繩梯，扭出今晚專屬你的怪奇守護獸。",
  },
  {
    id: "alchemy",
    name: "織夢當舖",
    theme: "夢境煉金書局・調香解夢",
    host: "提燈燼火・墨水殘頁・月光潮汐",
    line: "醒來就忘掉的那半段怪夢，通通流進地底星河。丟進煉金鍋，提煉你的夢境成分標籤。",
  },
] as const;

export function DreamTerminalShelf() {
  const [wishlist, setWishlist] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(WISHLIST_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setWishlist(parsed.filter((x): x is string => typeof x === "string"));
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  function toggleWish(id: string) {
    setWishlist((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }

  return (
    <section
      aria-label="夢境航廈貨架"
      className="mx-auto w-full max-w-3xl px-5 pb-6 pt-14 sm:px-6"
    >
      <p className="font-display-latin text-[12px] tracking-[0.22em] text-[var(--text-muted)]">
        DREAM TERMINALS · 夢境航廈
      </p>
      <h2 className="mt-2 font-serif-editorial text-[24px] font-medium tracking-[0.06em] text-[var(--text-main)]">
        其他登機門
      </h2>
      <p className="mt-2 text-[14px] leading-[1.85] text-[var(--text-muted)]">
        除了第十三號枕頭入境處，旁邊還有幾個航站準備中。有興趣的點一下記起來。
      </p>

      <div className="mt-6 space-y-4">
        <article className="overflow-hidden rounded-[20px] border border-[var(--gold-on-dark)]/45 bg-[var(--bg-card)] shadow-[0_12px_36px_rgba(0,0,0,0.28)] sm:grid sm:grid-cols-[200px_1fr]">
          <div className="relative h-40 w-full overflow-hidden sm:h-full">
            <img
              src="/dream/cover-m.webp"
              alt="雲端夢境海關第十三號枕頭入境處的黃昏拱門"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="px-5 py-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif-editorial text-[20px] font-medium tracking-[0.04em] text-[var(--text-main)]">
                《夢境海關》
                <span className="ml-2 font-sans text-[13px] font-normal text-[var(--text-muted)]">
                  阿刻・小摺・莫比
                </span>
              </h3>
              <span className="inline-flex items-center rounded-[6px] border border-[var(--gold-on-dark)]/55 bg-[var(--bg-page)] px-2.5 py-1 text-[12px] tracking-[0.06em] text-[var(--gold-on-dark)]">
                今晚通關中 · 限時免費
              </span>
            </div>
            <p className="mt-2.5 text-[14.5px] leading-[1.9] text-[var(--text-secondary)]">
              申報一件白天忍住沒講的事，跟三位海關官聊五句，再用五座引擎（八字／占星／塔羅／易經／盧恩）算份報告。
            </p>
            <a
              href="#stage"
              className="mt-3 inline-flex min-h-[44px] items-center text-[14px] font-medium tracking-[0.04em] text-[var(--gold-on-dark)] hover:underline"
            >
              回到安檢入口 ↑
            </a>
          </div>
        </article>

        <article className="rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-card)]/75 px-5 py-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-serif-editorial text-[19px] font-medium tracking-[0.04em] text-[var(--text-main)]">
              《夜間營業》
              <span className="ml-2 font-sans text-[13px] font-normal text-[var(--text-muted)]">
                雨夜療癒・阿靜・阿嵐・阿星
              </span>
            </h3>
            <span className="text-[12px] tracking-[0.12em] text-[var(--gold-on-dark)]">
              隔壁航線營業中
            </span>
          </div>
          <p className="mt-2 text-[14px] leading-[1.85] text-[var(--text-secondary)]">
            如果想看比較安靜、慢慢聊的版本，隔壁巷子也有開門。
          </p>
          <Link
            href="/night"
            className="mt-2 inline-flex min-h-[44px] items-center text-[14px] font-medium text-[var(--gold-on-dark)] hover:underline"
          >
            轉乘前往《夜間營業》 →
          </Link>
        </article>

        {UPCOMING_TERMINALS.map((term) => {
          const saved = wishlist.includes(term.id);
          return (
            <article
              key={term.id}
              className="rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-card)]/55 px-5 py-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif-editorial text-[19px] font-medium tracking-[0.04em] text-[var(--text-secondary)]">
                  《{term.name}》
                  <span className="ml-2 font-sans text-[13px] font-normal text-[var(--text-muted)]">
                    {term.theme}
                  </span>
                </h3>
                <span className="text-[12px] tracking-[0.14em] text-[var(--text-muted)]">
                  試飛準備中
                </span>
              </div>
              <p className="mt-2 text-[14px] leading-[1.85] text-[var(--text-muted)]">
                {term.line}
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[12px] text-[var(--text-muted)]">
                  值班人員：{term.host}
                </span>
                <button
                  type="button"
                  onClick={() => toggleWish(term.id)}
                  aria-pressed={saved}
                  className={`inline-flex min-h-[40px] items-center rounded-full border px-4 py-1.5 text-[12.5px] font-medium tracking-[0.06em] transition-colors ${
                    saved
                      ? "border-[var(--gold-on-dark)]/60 bg-[var(--gold-on-dark)]/15 text-[var(--gold-on-dark)]"
                      : "border-[var(--border-subtle)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--gold-on-dark)]/45 hover:text-[var(--gold-on-dark)]"
                  }`}
                >
                  {saved ? "已記下 ✓" : "開航通知我"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
