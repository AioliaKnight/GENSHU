import type { Metadata } from "next";
import Link from "next/link";
import { PublicSiteMasthead } from "@/components/layout/PublicSiteMasthead";
import { Year2027Tool } from "@/components/year2027/Year2027Tool";

import { buildYear2027Metadata } from "@/lib/seoRoutes";

export const metadata: Metadata = buildYear2027Metadata();
export const dynamic = "force-static";

/**
 * 2027 丁未流年免費查詢導流頁（宣紙晨光・3D 儀式版）：
 * 太歲環版——先查沖不沖太歲（3D 太歲環揭曉），再攤開三系統
 * 與十二月主河收尾落印。太歲、八字、紫微、占星真引擎並列標來源，
 * 不給未驗證分數，不焦慮逼單、不限時、不保證改運。立春換年明示。
 */
export default function Year2027Page() {
  return (
    <div className="relative min-h-dvh overflow-x-clip bg-[var(--bg-page)] text-[var(--text-main)]">
      <PublicSiteMasthead currentPath="/2027" />
      <main id="main-content">
        {/* 第一章・入場 */}
        <header className="relative flex min-h-[calc(100dvh-64px)] flex-col overflow-hidden">
          {/* 晨光暈染 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(58% 42% at 72% 22%, var(--accent-cinnabar-bg) 0%, transparent 62%), radial-gradient(70% 55% at 18% 78%, var(--accent-brand-bg) 0%, transparent 65%)",
            }}
          />
          {/* 年輪：緩轉的金環與刻度 */}
          <svg
            aria-hidden="true"
            viewBox="0 0 600 600"
            className="pointer-events-none absolute -right-40 top-6 h-[420px] w-[420px] opacity-70 motion-safe:animate-[spin_140s_linear_infinite] sm:-right-24 sm:h-[560px] sm:w-[560px]"
          >
            <circle cx="300" cy="300" r="286" fill="none" stroke="var(--accent-gold-ornament)" strokeWidth="1" opacity="0.55" />
            <circle cx="300" cy="300" r="252" fill="none" stroke="var(--accent-gold-ornament)" strokeWidth="1" strokeDasharray="2 10" opacity="0.7" />
            <circle cx="300" cy="300" r="208" fill="none" stroke="var(--accent-brand)" strokeWidth="1" opacity="0.35" />
            {Array.from({ length: 12 }, (_, i) => {
              const a = (i * Math.PI) / 6;
              return (
                <line
                  key={i}
                  x1={300 + 252 * Math.cos(a)}
                  y1={300 + 252 * Math.sin(a)}
                  x2={300 + 286 * Math.cos(a)}
                  y2={300 + 286 * Math.sin(a)}
                  stroke="var(--accent-gold-ornament)"
                  strokeWidth="1.5"
                  opacity="0.8"
                />
              );
            })}
            <circle cx="300" cy="14" r="7" fill="var(--accent-cinnabar)" />
          </svg>
          {/* 直式題字 */}
          <p
            aria-hidden="true"
            className="font-serif-editorial absolute right-5 top-24 hidden text-[15px] tracking-[0.5em] text-[var(--text-muted)] [writing-mode:vertical-rl] sm:block"
          >
            丁未年・立春交棒
          </p>

          <div className="relative mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-5 pb-40 pt-10 sm:px-6">
            <p className="text-[13px] font-medium tracking-[0.42em] text-[var(--accent-gold)]">
              GENSHU
            </p>
            <div className="relative mt-3 inline-block self-start">
              <span
                aria-hidden="true"
                className="absolute -right-9 top-2 h-11 w-11 rounded-full bg-[var(--accent-cinnabar)] motion-safe:animate-[pulse_5s_ease-in-out_infinite] sm:-right-16 sm:top-4 sm:h-16 sm:w-16"
              />
              <h1 className="font-serif-editorial text-[112px] font-semibold leading-none tracking-tight text-[var(--accent-brand)] sm:text-[196px]">
                2027
              </h1>
            </div>
            <p className="font-serif-editorial mt-5 text-[36px] font-semibold leading-[1.35] sm:text-[52px]">
              新的一年，
              <br />
              先看清地形。
            </p>
            <p className="mt-6 max-w-xl text-[16px] leading-[1.95] text-[var(--text-secondary)]">
              今年誰沖太歲？屬羊值太歲、屬牛正沖、屬狗刑破、屬鼠害太歲。
              輸入名字與生日，先查你的太歲關係，再攤開八字、紫微、占星——免費查詢，不用註冊。
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
              <a
                href="#ritual"
                className="inline-flex min-h-[52px] items-center rounded-full bg-[var(--text-main)] px-8 text-[16px] font-semibold tracking-wide text-[var(--bg-page)]"
              >
                免費查我沖太歲嗎
              </a>
              <p className="text-[13px] leading-relaxed text-[var(--text-muted)]">
                三分鐘看完・資料不離開裝置
              </p>
            </div>
            <ul aria-label="2027 犯太歲生肖" className="mt-9 flex flex-wrap gap-2.5">
              {[
                ["羊", "值太歲"],
                ["牛", "沖＋刑"],
                ["狗", "刑＋破"],
                ["鼠", "害太歲"],
              ].map(([animal, label]) => (
                <li key={animal} className="flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] py-1.5 pl-1.5 pr-4">
                  <span aria-hidden="true" className="font-serif-editorial grid h-8 w-8 place-items-center rounded-full bg-[var(--accent-cinnabar)] text-[15px] font-semibold text-[var(--seal-paper)]">{animal}</span>
                  <span className="text-[14px] font-medium">{label}</span>
                </li>
              ))}
              <li className="flex items-center rounded-full border border-[var(--border-subtle)] px-4 py-1.5 text-[14px] text-[var(--text-muted)]">
                其他生肖不沖太歲
              </li>
            </ul>
            <dl className="mt-8 grid max-w-xl grid-cols-3 gap-px overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--border-subtle)]">
              {[
                ["流年干支", "丁未・火生土"],
                ["值年太歲", "繆丙大將軍"],
                ["立春交棒", "2027/2/4"],
              ].map(([term, value]) => (
                <div key={term} className="bg-[var(--bg-card)] px-3.5 py-3">
                  <dt className="text-[12px] tracking-[0.18em] text-[var(--text-muted)]">{term}</dt>
                  <dd className="font-serif-editorial mt-1 text-[15px] font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* 山稜與河 */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 260"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-44 w-full sm:h-56"
          >
            <path d="M0,170 C240,80 420,190 720,120 C1020,55 1220,140 1440,90 L1440,260 L0,260 Z" fill="var(--accent-brand)" opacity="0.14" />
            <path d="M0,205 C260,130 480,225 780,165 C1080,110 1260,180 1440,140 L1440,260 L0,260 Z" fill="var(--accent-brand)" opacity="0.26" />
            <path d="M0,238 C300,190 560,252 860,215 C1120,185 1300,225 1440,205 L1440,260 L0,260 Z" fill="var(--accent-brand)" opacity="0.42" />
            <path d="M120,260 C420,215 700,248 1020,222 C1200,208 1340,228 1440,218" fill="none" stroke="var(--accent-gold-ornament)" strokeWidth="1.5" opacity="0.75" />
          </svg>
          <p aria-hidden="true" className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[12px] tracking-[0.4em] text-[var(--text-muted)]">
            向下・入場
          </p>
        </header>

        {/* 第二至四章・儀式工具 */}
        <article id="ritual" className="mx-auto w-full max-w-3xl scroll-mt-20 px-5 pb-6 sm:px-6">
          <Year2027Tool />
        </article>

        {/* 說清楚三件事 */}
        <section aria-label="2027 丁未年怎麼看" className="mx-auto w-full max-w-3xl px-5 pb-16 pt-16 sm:px-6">
          <p className="text-[13px] font-medium tracking-[0.34em] text-[var(--accent-gold)]">先說清楚</p>
          <h2 className="font-serif-editorial mt-3 text-[28px] font-semibold leading-snug">丁未年，三件事</h2>
          <div className="mt-8 space-y-0">
            {[
              {
                mark: "壹",
                title: "立春才交棒",
                body: "2027 年干支為丁未，立春換年：2027 年 2 月 4 日立春之後，流年才正式交棒。丁為陰火，未為燥土，火生土的年份，常見的主題是把熱情落成具體的日常安排。",
              },
              {
                mark: "貳",
                title: "三套系統，同一張桌",
                body: "這一頁用三套系統看同一年：八字看丁未流年與你的日主生剋，紫微看流年命宮行入哪一宮與四化落點，占星看木星、土星行運與本命行星的相位。三套說法並列、標明來源，彼此不同就不同，不強行統一。",
              },
              {
                mark: "參",
                title: "看完就關掉頁面",
                body: "查詢不用註冊，出生資料只在你的裝置上計算。結果屬文化與自我探索參考，不保證任何結果，也不取代醫療、法律或投資專業意見。看完之後，關掉頁面，好好生活。",
              },
            ].map((item) => (
              <div key={item.mark} className="relative flex gap-5 border-t border-[var(--border-subtle)] py-7 sm:gap-8">
                <span aria-hidden="true" className="font-serif-editorial text-[40px] font-medium leading-none text-[var(--accent-brand)] opacity-80">
                  {item.mark}
                </span>
                <div>
                  <h3 className="font-serif-editorial text-[19px] font-medium">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.95] text-[var(--text-secondary)]">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
          <nav aria-label="延伸閱讀" className="flex flex-wrap gap-x-6 gap-y-1 border-t border-[var(--border-subtle)] pt-5">
            <Link href="/overview" className="inline-flex min-h-[40px] items-center text-[15px] font-medium text-[var(--accent-brand)]">
              免費排你的命盤
            </Link>
            <Link href="/wiki" className="inline-flex min-h-[40px] items-center text-[15px] font-medium text-[var(--accent-brand)]">
              查命理詞彙百科
            </Link>
            <Link href="/research" className="inline-flex min-h-[40px] items-center text-[15px] font-medium text-[var(--accent-brand)]">
              我們的方法與邊界
            </Link>
          </nav>

          {/* 收尾落印 */}
          <div className="mt-16 flex flex-col items-center text-center">
            <span aria-hidden="true" className="block h-10 w-px bg-[var(--accent-gold-ornament)]" />
            <p className="font-serif-editorial mt-6 text-[22px] font-medium leading-relaxed">
              看完命盤，關掉頁面，
              <br />
              好好生活。
            </p>
            <span
              aria-hidden="true"
              className="font-serif-editorial mt-7 grid h-16 w-16 grid-cols-2 place-items-center rounded-[4px] bg-[var(--seal-cinnabar)] p-1.5 text-[15px] font-medium leading-tight text-[var(--seal-paper)]"
            >
              <span>玄</span>
              <span>樞</span>
              <span>之</span>
              <span>印</span>
            </span>
            <p className="mt-5 text-[12px] tracking-[0.42em] text-[var(--text-muted)]">GENSHU</p>
          </div>
        </section>
      </main>
    </div>
  );
}
