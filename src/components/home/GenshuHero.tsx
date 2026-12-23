"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { currentSolarTerm, resolveSeasonalGreeting } from "@/lib/seasonalGreetings";

/**
 * 首頁 HERO：三獸同框成熟進化立繪，不分靈獸切換。
 * 變體池依構圖/場景/節氣氛圍設計（架構可擴二十四節氣）；
 * 每次造訪隨機、避開上次、陰陽主題匹配、當令節氣優先。
 * 只載入選中一張（priority），不預載全池拖慢首屏。
 * 品牌 VI 真排版壓圖：GENSHU 單行 Cinzel、玄樞輔助、金線、主張句，無印章。
 * 節氣潑墨字：真排版＋潑墨筆觸底紋，禁止 AI 生成字，不壓獸臉。
 */
export interface HeroVariant {
  id: string;
  src: string;
  mood: "yang" | "yin" | "both";
  layout: "top" | "left" | "bottom";
  tone: "light" | "dark";
  term?: string;
  season?: "春" | "夏" | "秋" | "冬";
  label: string;
}

export const HERO_VARIANTS: HeroVariant[] = [
  { id: "a", src: "/hero/genshu-hero-a.svg", mood: "yang", layout: "top", tone: "light", season: "春", label: "陽面晨光" },
  { id: "b", src: "/hero/genshu-hero-b.svg", mood: "yin", layout: "left", tone: "dark", season: "冬", label: "陰面月夜" },
  { id: "c", src: "/hero/genshu-hero-c.svg", mood: "both", layout: "bottom", tone: "dark", label: "陰陽光界" },
  { id: "d", src: "/hero/genshu-hero-d.svg", mood: "yang", layout: "top", tone: "light", label: "晨光雲河" },
  { id: "e", src: "/hero/genshu-hero-e.svg", mood: "yin", layout: "left", tone: "dark", label: "星夜山巔" },
  { id: "f", src: "/hero/genshu-hero-f.svg", mood: "yang", layout: "top", tone: "light", season: "春", term: "春分", label: "春日花園" },
  { id: "summer", src: "/hero/genshu-hero-summer.svg", mood: "yang", layout: "top", tone: "light", season: "夏", term: "夏至", label: "夏至荷塘" },
  { id: "autumn", src: "/hero/genshu-hero-autumn.svg", mood: "both", layout: "left", tone: "light", season: "秋", term: "秋分", label: "秋分楓桂" },
  { id: "dongzhi", src: "/hero/genshu-hero-dongzhi.svg", mood: "yin", layout: "left", tone: "light", season: "冬", term: "冬至", label: "冬至雪夜" },
  { id: "xiaohan", src: "/hero/genshu-hero-xiaohan.svg", mood: "yang", layout: "top", tone: "light", season: "冬", term: "小寒", label: "小寒霜梅" },
  { id: "g", src: "/hero/genshu-hero-g.svg", mood: "yang", layout: "top", tone: "light", label: "清晨三獸" },
  { id: "h", src: "/hero/genshu-hero-h.svg", mood: "both", layout: "left", tone: "light", season: "秋", label: "秋日黃昏" },
  { id: "i", src: "/hero/genshu-hero-i.svg", mood: "yin", layout: "top", tone: "dark", label: "星河夜" },
  { id: "j", src: "/hero/genshu-hero-j.svg", mood: "yang", layout: "top", tone: "light", season: "夏", label: "夏荷清晨" },
  { id: "k", src: "/hero/genshu-hero-k.svg", mood: "yang", layout: "bottom", tone: "light", label: "三獸雲巔" },
  { id: "l", src: "/hero/genshu-hero-l.svg", mood: "yang", layout: "top", tone: "light", season: "春", label: "玄小狐春櫻" },
  { id: "m", src: "/hero/genshu-hero-m.svg", mood: "yin", layout: "left", tone: "dark", label: "雙獸月夜" },
];

const TERM_LINES: Record<string, string> = {
  春分: "晝夜平分，把生活調回平衡。",
  夏至: "日最長，夜裡好好睡。",
  秋分: "你種下的，正在結果。",
  冬至: "一陽初生，吃碗湯圓。",
  小寒: "守住心裡的那點火。",
};

function pickVariant(): HeroVariant {
  const ink = document.documentElement.classList.contains("theme-ink");
  const term = currentSolarTerm();
  const last = sessionStorage.getItem("genshu-hero-last");
  const seasonal = HERO_VARIANTS.filter((v) => v.term && v.term === term?.name);
  // 當令節氣優先：六成機會直接用當令變體
  if (seasonal.length && Math.random() < 0.6) {
    const v = seasonal[Math.floor(Math.random() * seasonal.length)];
    sessionStorage.setItem("genshu-hero-last", v.id);
    return v;
  }
  let pool = HERO_VARIANTS.filter((v) => v.mood === "both" || (ink ? v.mood === "yin" : v.mood === "yang"));
  const fresh = pool.filter((v) => v.id !== last);
  if (fresh.length) pool = fresh;
  const v = pool[Math.floor(Math.random() * pool.length)];
  sessionStorage.setItem("genshu-hero-last", v.id);
  return v;
}

export function GenshuHero() {
  const [variant, setVariant] = useState<HeroVariant | null>(null);
  const [termName, setTermName] = useState<string>("");

  useEffect(() => {
    setVariant(pickVariant());
    // 潑墨節氣字只在節氣當日顯示；區間中顯示下個節氣倒數，與下方文案一致。
    const seasonal = resolveSeasonalGreeting(new Date());
    setTermName(
      seasonal && seasonal.daysUntil === 0 && seasonal.entry.kind === "solarTerm"
        ? seasonal.entry.name
        : seasonal?.nextName && seasonal.nextDays
          ? `${seasonal.nextName}還有 ${seasonal.nextDays} 天`
          : "",
    );
  }, []);

  const tone = variant?.tone ?? "light";
  const layout = variant?.layout ?? "top";
  const termLine = termName ? TERM_LINES[termName] : undefined;

  return (
    <figure
      aria-label="GENSHU 三靈獸主視覺"
      data-hero-variant={variant?.id ?? "loading"}
      className="genshu-hero relative m-0 aspect-[4/5] w-full overflow-hidden sm:aspect-[16/10]"
    >
      {variant ? (
        <Image
          src={variant.src}
          alt="玄小狐、窯小猊、樞小鶴三靈獸立繪"
          width={900}
          height={1125}
          priority
          unoptimized
          className="genshu-hero-img h-full w-full object-cover"
        />
      ) : (
        <div className="genshu-hero-fallback h-full w-full" aria-hidden="true" />
      )}
      <figcaption
        className={`genshu-hero-copy genshu-hero-${layout} genshu-hero-tone-${tone}`}
      >
        <span className="brand-wordmark font-display-latin genshu-hero-wordmark">GENSHU</span>
        <span className="genshu-hero-zh">
          <span className="genshu-hero-zh-name">玄樞</span>
          <span aria-hidden="true" className="genshu-hero-rule" />
          <span className="genshu-hero-slogan">看完命盤，關掉頁面，好好生活</span>
        </span>
        {termName ? (
          <span className="genshu-hero-term">
            <span className="genshu-hero-term-name">{termName}</span>
            {termLine ? <span className="genshu-hero-term-line">{termLine}</span> : null}
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}
