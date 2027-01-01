"use client";

import { useEffect, useState } from "react";

const WISHLIST_KEY = "genshu_night_wishlist_v1";

const UPCOMING_WORLDS = [
  {
    id: "teahouse",
    name: "子時茶館",
    worry: "感情時機",
    host: "玄小狐",
    line: "茶還熱著，他的事慢慢說。感情的時機，子時再談。",
    img: "/night/world-teahouse.webp",
    alt: "雨夜巷弄裡的木質茶館，暖燈照著窗邊茶壺與安靜剪影",
  },
  {
    id: "ferry",
    name: "清晨渡口",
    worry: "事業轉折",
    host: "窯小猊",
    line: "船還沒靠岸，轉折先看清。事業的下一步，清晨出發。",
    img: "/night/world-ferry.webp",
    alt: "薄霧瀰漫的清晨河岸渡口，小木船船頭亮著一盞暖燈",
  },
  {
    id: "temple",
    name: "跨年廟口",
    worry: "今年流年",
    host: "樞小鶴",
    line: "廟口的燈亮了，一年的節奏慢慢走。流年到了再開門。",
    img: "/night/world-temple.webp",
    alt: "雨後冬夜廟口中庭，整排紅金紙燈籠映照濕潤石板地面",
  },
] as const;

export function NightWorldShelf() {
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
      // Ignore storage errors in restricted browsing contexts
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
      aria-label="世界貨架"
      className="mx-auto w-full max-w-3xl px-5 pb-6 pt-14 sm:px-6"
    >
      <p className="font-display-latin text-[12px] tracking-[0.22em] text-[var(--text-muted)]">
        SITUATIONAL WORLDS · 情境世界
      </p>
      <h2 className="mt-2 font-serif-editorial text-[24px] font-medium tracking-[0.06em] text-[var(--text-main)]">
        世界貨架
      </h2>
      <p className="mt-2 text-[14px] leading-[1.85] text-[var(--text-muted)]">
        不同失眠的夜晚，推開不同一扇門。先把今晚這扇做好，其他的亮燈再叫你。
      </p>

      <div className="mt-6 space-y-4">
        <article className="overflow-hidden rounded-[20px] border border-[var(--gold-on-dark)]/45 bg-[var(--bg-card)] shadow-[0_12px_36px_rgba(0,0,0,0.28)] sm:grid sm:grid-cols-[200px_1fr]">
          <div className="relative h-40 w-full overflow-hidden sm:h-full">
            <img
              src="/night/cover-m.webp"
              alt="雨夜巷子盡頭亮著溫暖燈光的三扇門"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="px-5 py-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif-editorial text-[20px] font-medium tracking-[0.04em] text-[var(--text-main)]">
                《夜間營業》
                <span className="ml-2 font-sans text-[13px] font-normal tracking-[0.02em] text-[var(--text-muted)]">
                  今晚的煩惱・阿靜・阿嵐・阿星
                </span>
              </h3>
              <span className="inline-flex items-center rounded-[6px] border border-[var(--gold-on-dark)]/55 bg-[var(--bg-page)] px-2.5 py-1 text-[12px] tracking-[0.06em] text-[var(--gold-on-dark)] shadow-[inset_0_0_0_2px_var(--bg-page),inset_0_0_0_3px_color-mix(in_srgb,var(--gold-on-dark)_22%,transparent)]">
                <span className="inline-flex items-center gap-1 border-r border-dashed border-[var(--gold-on-dark)]/45 pr-2 font-serif-editorial">
                  <svg viewBox="0 0 12 12" width="11" height="11" fill="currentColor" aria-hidden="true">
                    <path d="M6 0l1.3 4.7L12 6 7.3 7.3 6 12 4.7 7.3 0 6l4.7-1.3z" />
                  </svg>
                  <span>贈票</span>
                </span>
                <span className="inline-flex items-center gap-1.5 pl-2">
                  <span>今晚營業中 · 目前免費</span>
                  <s className="tabular-nums text-[11.5px] text-[var(--text-muted)]" aria-label="原價399元">
                    NT$399
                  </s>
                </span>
              </span>
            </div>
            <p className="mt-2.5 text-[14.5px] leading-[1.9] text-[var(--text-secondary)]">
              一晚一煩惱，只走一扇門。八字、紫微、占星三扇門，完整八章個人化報告目前免費啟封。
            </p>
            <a
              href="#stage"
              className="mt-3 inline-flex min-h-[44px] items-center text-[14px] font-medium tracking-[0.04em] text-[var(--gold-on-dark)] hover:underline"
            >
              回到今晚大門 ↑
            </a>
          </div>
        </article>

        {UPCOMING_WORLDS.map((world) => {
          const saved = wishlist.includes(world.id);
          return (
            <article
              key={world.id}
              className="overflow-hidden rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-card)]/65 transition-colors hover:border-[var(--gold-on-dark)]/35 sm:grid sm:grid-cols-[200px_1fr]"
            >
              <div className="relative h-36 w-full overflow-hidden sm:h-full">
                <img
                  src={world.img}
                  alt={world.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover opacity-90"
                />
              </div>
              <div className="px-5 py-4 sm:py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif-editorial text-[19px] font-medium tracking-[0.04em] text-[var(--text-secondary)]">
                    《{world.name}》
                    <span className="ml-2 font-sans text-[13px] font-normal tracking-[0.02em] text-[var(--text-muted)]">
                      {world.worry}・{world.host}
                    </span>
                  </h3>
                  <span className="text-[12px] tracking-[0.14em] text-[var(--text-muted)]">
                    即將開門
                  </span>
                </div>
                <p className="mt-2 text-[14px] leading-[1.85] text-[var(--text-muted)]">
                  {world.line}
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[12px] text-[var(--text-muted)]">
                    還沒開門，不先收錢、不假裝上架。
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleWish(world.id)}
                    aria-pressed={saved}
                    className={`inline-flex min-h-[40px] items-center rounded-full border px-4 py-1.5 text-[12.5px] font-medium tracking-[0.06em] transition-colors ${
                      saved
                        ? "border-[var(--gold-on-dark)]/60 bg-[var(--gold-on-dark)]/15 text-[var(--gold-on-dark)]"
                        : "border-[var(--border-subtle)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--gold-on-dark)]/45 hover:text-[var(--gold-on-dark)]"
                    }`}
                  >
                    {saved ? "已記下 ✓" : "亮燈通知我"}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
