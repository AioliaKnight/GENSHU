"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { activeFestivalHeroName, currentSolarTerm, resolveSeasonalGreeting, type SeasonalGreetingResult } from "@/lib/seasonalGreetings";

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
  festival?: string;
  season?: "春" | "夏" | "秋" | "冬";
  label: string;
  gallery?: boolean;
  pos?: string;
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
  { id: "n", src: "/hero/genshu-hero-n.svg", mood: "yang", layout: "top", tone: "light", season: "春", label: "窯小猊單隻" },
  { id: "o", src: "/hero/genshu-hero-o.svg", mood: "yang", layout: "top", tone: "light", label: "玄小狐與樞小鶴" },
  { id: "p", src: "/hero/genshu-hero-p.svg", mood: "yang", layout: "top", tone: "light", season: "春", label: "早春梅溪三獸" },
  { id: "q", src: "/hero/genshu-hero-q.svg", mood: "both", layout: "top", tone: "light", label: "藝廊・西方獅鷲", gallery: true },
  { id: "r", src: "/hero/genshu-hero-r.svg", mood: "both", layout: "top", tone: "light", label: "藝廊・東方九尾", gallery: true },
  { id: "s", src: "/hero/genshu-hero-s.svg", mood: "yang", layout: "top", tone: "light", season: "夏", label: "夏荷竹三獸" },
  { id: "t", src: "/hero/genshu-hero-t.svg", mood: "both", layout: "top", tone: "light", season: "秋", label: "秋楓晚三獸" },
  { id: "u", src: "/hero/genshu-hero-u.svg", mood: "both", layout: "top", tone: "light", season: "秋", label: "秋日楓溪三獸" },
  { id: "v", src: "/hero/genshu-hero-v.svg", mood: "yang", layout: "top", tone: "light", season: "夏", label: "夏日竹溪三獸" },
  { id: "w", src: "/hero/genshu-hero-w.svg", mood: "yin", layout: "top", tone: "dark", season: "冬", label: "冬雪夜三獸" },
  { id: "x", src: "/hero/genshu-hero-x.svg", mood: "yang", layout: "top", tone: "light", label: "藝廊・東方青龍", gallery: true },
  { id: "y", src: "/hero/genshu-hero-y.svg", mood: "yin", layout: "top", tone: "dark", label: "藝廊・西方獨角獸", gallery: true },
  { id: "z", src: "/hero/genshu-hero-z.svg", mood: "yang", layout: "top", tone: "light", label: "玄小狐人形進化" },
  { id: "aa", src: "/hero/genshu-hero-aa.svg", mood: "yang", layout: "top", tone: "light", label: "藝廊・鳳凰與樞小鶴", gallery: true },
  { id: "christmas", src: "/hero/genshu-hero-christmas.svg", mood: "both", layout: "top", tone: "light", season: "冬", festival: "聖誕節", label: "聖誕三獸" },
  { id: "valentine", src: "/hero/genshu-hero-valentine.svg", mood: "yang", layout: "top", tone: "light", season: "春", festival: "情人節", label: "情人節人形進化" },
  { id: "halloween", src: "/hero/genshu-hero-halloween.svg", mood: "yin", layout: "top", tone: "dark", season: "秋", festival: "萬聖節", label: "萬聖三獸" },
  { id: "easter", src: "/hero/genshu-hero-easter.svg", mood: "yang", layout: "top", tone: "light", season: "春", festival: "復活節", label: "復活節人形進化" },
  { id: "christmas-xuanhu", src: "/hero/genshu-hero-christmas-xuanhu.svg", mood: "yin", layout: "top", tone: "light", season: "冬", festival: "聖誕節", label: "聖誕玄小狐" },
  { id: "christmas-yaoni", src: "/hero/genshu-hero-christmas-yaoni.svg", mood: "yang", layout: "top", tone: "light", season: "冬", festival: "聖誕節", label: "聖誕窯小猊" },
  { id: "newyear-shuhe", src: "/hero/genshu-hero-newyear-shuhe.svg", mood: "yang", layout: "top", tone: "light", season: "冬", festival: "元旦", label: "元旦樞小鶴" },
  { id: "lunar-newyear-yaoni", src: "/hero/genshu-hero-lunar-newyear-yaoni.svg", mood: "yang", layout: "top", tone: "light", season: "春", festival: "農曆新年", label: "新年窯小猊守門" },
  { id: "christmas-xuanhu-window", src: "/hero/genshu-hero-christmas-xuanhu-window.svg", mood: "both", layout: "top", tone: "light", season: "冬", festival: "聖誕節", label: "聖誕玄小狐窗邊" },
  { id: "christmas-yaoni-hearth", src: "/hero/genshu-hero-christmas-yaoni-hearth.svg", mood: "yang", layout: "top", tone: "light", season: "冬", festival: "聖誕節", label: "聖誕窯小猊壁爐" },
  { id: "christmas-shuhe-market", src: "/hero/genshu-hero-christmas-shuhe-market.svg", mood: "yin", layout: "top", tone: "dark", season: "冬", festival: "聖誕節", label: "聖誕樞小鶴市集" },
  { id: "christmas-rooftop", src: "/hero/genshu-hero-christmas-rooftop.svg", mood: "yin", layout: "top", tone: "dark", season: "冬", festival: "聖誕節", label: "聖誕三獸屋頂" },
  { id: "xuanhu-starriver", src: "/hero/genshu-hero-xuanhu-starriver.svg", mood: "yin", layout: "top", tone: "dark", label: "玄小狐踏星河" },
  { id: "yaoni-kiln", src: "/hero/genshu-hero-yaoni-kiln.svg", mood: "both", layout: "top", tone: "light", label: "窯小猊守窯" },
  { id: "shuhe-dive", src: "/hero/genshu-hero-shuhe-dive.svg", mood: "yang", layout: "top", tone: "light", label: "樞小鶴穿雲" },
  { id: "trio-study", src: "/hero/genshu-hero-trio-study.svg", mood: "yin", layout: "top", tone: "dark", label: "三獸書房夜讀" },
  { id: "xuanhu-observatory", src: "/hero/genshu-hero-xuanhu-observatory.svg", mood: "yin", layout: "top", tone: "dark", label: "玄小狐天文台" },
  { id: "yaoni-rain-alley", src: "/hero/genshu-hero-yaoni-rain-alley.svg", mood: "yin", layout: "top", tone: "dark", label: "窯小猊雨夜守巷" },
  { id: "shuhe-lighthouse", src: "/hero/genshu-hero-shuhe-lighthouse.svg", mood: "yang", layout: "top", tone: "light", label: "樞小鶴燈塔送信" },
  { id: "trio-crystal-cave", src: "/hero/genshu-hero-trio-crystal-cave.svg", mood: "yin", layout: "top", tone: "dark", label: "三獸青瓷礦洞" },
  { id: "inkgold-xuanhu", src: "/hero/genshu-hero-inkgold-xuanhu.svg", mood: "both", layout: "top", tone: "light", label: "墨金玄小狐溪亭" },
  { id: "inkgold-yaoni", src: "/hero/genshu-hero-inkgold-yaoni.svg", mood: "both", layout: "top", tone: "light", label: "墨金窯小猊窯院" },
  { id: "inkgold-shuhe", src: "/hero/genshu-hero-inkgold-shuhe.svg", mood: "both", layout: "top", tone: "light", label: "墨金樞小鶴江面送信" },
];

/** 節氣暖句：節氣資訊在首頁只出現這一處，具體生活感，不報幕不倒數訓話。 */
/** 節氣／節慶暖句：首頁只出現這一處；每節點兩種說法，依日期確定性輪替。 */
const TERM_LINES: Record<string, readonly string[]> = {
  立春: ["窗打開，讓春風先進來坐坐。", "春風進門，新的節奏慢慢開始。"],
  雨水: ["雨在替大地澆水，你也喝杯溫的。", "雨潤萬物，你也慢慢滋養自己。"],
  驚蟄: ["沉睡的都醒了，你也伸個懶腰。", "春雷醒萬物，心事也可以開始動。"],
  春分: ["晝夜平分，陪家人吃頓不趕時間的飯。", "忙與歇各一半，日子剛剛好。"],
  清明: ["想念的人，放在心裡好好惦記。", "記得來處，也珍惜眼前人。"],
  穀雨: ["雨下得剛好，種子在土裡安心睡。", "及時雨落下，種子安心生長。"],
  立夏: ["天熱起來了，冰品留一口給身邊的人。", "熱情上場，想做的事排進日子。"],
  小滿: ["未滿剛剛好，留一點餘地給明天。", "將滿未滿，不必跟別人較勁。"],
  芒種: ["忙著播種的人，更要記得吃飯。", "收與種同時，忙也要吃飯。"],
  夏至: ["白天最長，傍晚陪誰散散步都好。", "白天最長，傍晚慢慢散步。"],
  小暑: ["天漸熱，心先涼，慢慢回訊息。", "天漸熱，話慢一點說。"],
  大暑: ["最熱的日子，躲進陰涼裡喘口氣。", "保存力氣，能明天做的不硬撐。"],
  立秋: ["暑氣退場，給自己添件薄外套。", "暑氣退場，收尾的事慢慢整理。"],
  處暑: ["熱到盡頭了，辛苦的你先休息。", "熱意鬆手，肩膀也放下來。"],
  白露: ["清晨微涼，出門記得帶件外套。", "清晨微涼，薄外套先備好。"],
  秋分: ["你種下的正在結果，慢慢收就好。", "收穫與放下，各佔一半。"],
  寒露: ["天涼了，煮鍋熱湯分給在乎的人。", "天涼了，話說暖一點。"],
  霜降: ["秋天最後一站，把心收回來取暖。", "秋天尾聲，把心收回來。"],
  立冬: ["冬天來了，吃頓熱的，提早睡。", "收藏力氣，睡眠先存夠。"],
  小雪: ["世界安靜下來，你也留個晚上給自己。", "天地安靜，答案慢慢浮出來。"],
  大雪: ["萬物收藏，不前進的日子也是功夫。", "慢不是落後，是順著天氣走。"],
  冬至: ["最長的夜過後，天會一天天亮起來。", "夜最長之後，天慢慢變亮。"],
  小寒: ["天還冷著，湯先燉上，慢慢等春天。", "熱食熱湯，就是樸素照顧。"],
  大寒: ["冷到極致就是回暖，春天在門口了。", "最冷之後，春天在門口。"],
  平安夜: ["心裡留一盞燈，照自己也照身邊的人。", "燈火溫柔，留一晚給想念的人。"],
  聖誕節: ["歲末燈火，溫暖是可以分享的。", "有人記得你，溫暖可以傳下去。"],
  情人節: ["陪伴比禮物重要，專心相處一段時間。", "日常陪伴，比排場更動人。"],
  白色情人節: ["把收到的溫暖，今天回送一句謝謝。", "心意記得回應，真誠就好。"],
  萬聖節: ["玩一晚別人的樣子，明天好好做自己。", "玩笑有分寸，快樂更長久。"],
  感恩節: ["謝謝陪你走過的人，也謝謝自己。", "把謝謝說出口，日子更暖。"],
  復活節: ["春天重生，給自己一個新的開始。", "放下之後，仍能重新開始。"],
  跨年夜: ["謝謝今年努力的自己，明年繼續好好生活。", "辛苦與收穫，都算數。"],
  元旦: ["新年第一道光，願望一個真正想完成的就夠了。", "第一頁不必寫滿，選一件就好。"],
  除夕: ["守歲守的不是夜，是家人都在身邊的安心。", "守歲守團圓，家人都在身邊。"],
  農曆新年: ["舊年的辛苦留在舊年，今天只管團圓說吉祥話。", "吉祥話說出口，心也亮起來。"],
  元宵節: ["燈火一盞盞亮，心願慢慢實現。", "湯圓熱熱吃，年才圓滿。"],
  龍抬頭: ["抬起頭，精神先回來。", "春耕開始，慢慢推第一步。"],
  上巳節: ["水邊春光好，煩惱留在風裡。", "曬曬太陽，輕裝走進春天。"],
  端午節: ["粽香裡有家的味道。", "留一餐給家人，慢慢吃。"],
  七夕: ["被愛很好，愛自己也很好。", "星下許願，也記得照顧自己。"],
  中元節: ["敬祖惜人，心存善意。", "珍惜眼前，日子安穩。"],
  中秋節: ["同一輪月，照著想念的人。", "切柚分茶，飯後看月。"],
  重陽節: ["陪長輩慢慢走，話慢慢說。", "關心要落實，健康先顧好。"],
  下元節: ["心裡的結，慢慢解開。", "歲末整理，輕鬆迎新年。"],
  臘八節: ["臘八粥香，年味進門。", "日子有盼頭，人就不怕冷。"],
  小年: ["掃掉灰塵，迎新的心留下來。", "玄關清爽，家就有精神。"],
  母親節: ["多陪媽媽一會兒，聽她慢慢說。", "花會謝，叮嚀一直都在。"],
  父親節: ["爸爸的愛常在沉默裡，今天說出口。", "陪他吃喜歡的菜，聽從前。"],
  兒童節: ["心裡的小孩，值得保留好奇。", "買一份童年點心，慢慢吃。"],
  勞動節: ["謝謝認真的手，也謝謝自己。", "今天休息，不談工作。"],
  教師節: ["謝謝點亮過你的人。", "學到的，會在日子裡發光。"],
  國慶日: ["願日子安穩，家人平安。", "假期別排太滿，慢慢相聚。"],
  和平紀念日: ["記得過去，珍惜安穩日常。", "安靜過一天，心懷感謝。"],
};
function pickTermLine(name: string): string | undefined {
  const pool = TERM_LINES[name];
  if (!pool?.length) return undefined;
  const day = Math.floor(Date.now() / 86400000);
  return pool[Math.abs(day + name.length) % pool.length];
}

function pickVariant(): HeroVariant {
  const ink = document.documentElement.classList.contains("theme-ink");
  const term = currentSolarTerm();
  const last = sessionStorage.getItem("genshu-hero-last");
  // 節慶限定立繪只在節慶前後 3 天（含當天）出現，窗口內優先；平日池排除節慶圖。
  const festName = activeFestivalHeroName();
  const fest = festName ? HERO_VARIANTS.filter((v) => v.festival === festName) : [];
  if (fest.length) {
    const fresh = fest.filter((v) => v.id !== last);
    const pool = fresh.length ? fresh : fest;
    const v = pool[Math.floor(Math.random() * pool.length)];
    sessionStorage.setItem("genshu-hero-last", v.id);
    return v;
  }
  const seasonal = HERO_VARIANTS.filter((v) => v.term && v.term === term?.name);
  // 當令節氣優先：六成機會直接用當令變體
  if (seasonal.length && Math.random() < 0.6) {
    const v = seasonal[Math.floor(Math.random() * seasonal.length)];
    sessionStorage.setItem("genshu-hero-last", v.id);
    return v;
  }
  let pool = HERO_VARIANTS.filter((v) => !v.festival && (v.mood === "both" || (ink ? v.mood === "yin" : v.mood === "yang")));
  const fresh = pool.filter((v) => v.id !== last);
  if (fresh.length) pool = fresh;
  const v = pool[Math.floor(Math.random() * pool.length)];
  sessionStorage.setItem("genshu-hero-last", v.id);
  return v;
}

export function GenshuHero({ seasonal: seasonalProp }: { seasonal?: SeasonalGreetingResult | null } = {}) {
  const [variant, setVariant] = useState<HeroVariant | null>(null);
  const [termName, setTermName] = useState<string>("");
  const [termLine, setTermLine] = useState<string>("");

  useEffect(() => { setVariant(pickVariant()); }, []);

  useEffect(() => {
    // 節氣資訊全首頁只出現這一處：潑墨大字放節氣名，暖句帶天數。
    const seasonal = seasonalProp !== undefined ? seasonalProp : resolveSeasonalGreeting(new Date());
    if (seasonal && seasonal.daysUntil === 0) {
      setTermName(seasonal.entry.name);
      setTermLine(pickTermLine(seasonal.entry.name) ?? seasonal.entry.lifeTip);
    } else if (seasonal && seasonal.daysUntil > 0) {
      setTermName(seasonal.entry.name);
      const warm = pickTermLine(seasonal.entry.name) ?? seasonal.entry.lifeTip;
      setTermLine(`還有 ${seasonal.daysUntil} 天。${warm}`);
    } else if (seasonal?.nextName && seasonal.nextDays) {
      setTermName(seasonal.nextName);
      const warm = pickTermLine(seasonal.nextName) ?? "";
      setTermLine(`還有 ${seasonal.nextDays} 天。${warm}`);
    }
  }, [seasonalProp]);

  const tone = variant?.tone ?? "light";
  const layout = variant?.layout ?? "top";

  return (
    <figure
      aria-label="GENSHU 三靈獸主視覺"
      data-hero-variant={variant?.id ?? "loading"}
      className="genshu-hero relative m-0 aspect-[4/5] w-full overflow-hidden sm:aspect-[16/10]"
    >
      {variant ? (
        <Image
          src={variant.src}
          alt={variant.label}
          width={900}
          height={1125}
          priority
          unoptimized
          className="genshu-hero-img h-full w-full object-cover"
          style={variant.pos ? { objectPosition: variant.pos } : undefined}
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
        {variant?.gallery ? <span className="genshu-hero-gallery">{variant.label}</span> : null}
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
