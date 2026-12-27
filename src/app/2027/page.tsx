import type { Metadata } from "next";
import Link from "next/link";
import { PublicSiteMasthead } from "@/components/layout/PublicSiteMasthead";
import { Year2027Tool } from "@/components/year2027/Year2027Tool";

import { buildYear2027Metadata } from "@/lib/seoRoutes";

export const metadata: Metadata = buildYear2027Metadata();
export const dynamic = "force-static";

/**
 * 2027 丁未流年免費查詢《2027 潮汐表》（墨金儀式劇場・綜合運用）：
 * 主軸是潮汐——十二個月的水勢，查表知道哪月出海、哪月靠港。
 * 借紫微的門（流年命宮主門、四化鑰匙、流月門）與八字的風向（五行生剋），
 * 姓名學是船名、人類圖行運與活盤曲線並列標來源，沖太歲只是其中一項資訊。
 * 真引擎並列標來源，不給未驗證分數，不焦慮逼單。立春換年明示。
 */
export default function Year2027Page() {
  return (
    <div className="relative min-h-dvh overflow-x-clip bg-[var(--bg-page)] text-[var(--text-main)]">
      <PublicSiteMasthead currentPath="/2027" />
      <main id="main-content">
        {/* 第一幕・入場：墨底金線，唯一 CTA */}
        <header
          className="relative flex min-h-[calc(100dvh-64px)] flex-col overflow-hidden"
          style={{ background: "rgb(17,16,14)", color: "var(--seal-paper)" }}
        >
          {/* 金塵 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-70 motion-safe:animate-[pulse_7s_ease-in-out_infinite]"
            style={{
              background:
                "radial-gradient(2px 2px at 12% 22%, var(--gold-on-dark) 50%, transparent 51%), radial-gradient(1.5px 1.5px at 78% 14%, var(--gold-on-dark) 50%, transparent 51%), radial-gradient(2px 2px at 64% 38%, var(--gold-on-dark) 50%, transparent 51%), radial-gradient(1.5px 1.5px at 30% 58%, var(--gold-on-dark) 50%, transparent 51%), radial-gradient(2px 2px at 88% 66%, var(--gold-on-dark) 50%, transparent 51%), radial-gradient(1.5px 1.5px at 46% 82%, var(--gold-on-dark) 50%, transparent 51%), radial-gradient(58% 42% at 72% 18%, color-mix(in srgb, var(--seal-cinnabar) 26%, transparent) 0%, transparent 62%)",
            }}
          />
          {/* 年輪金環 */}
          <svg
            aria-hidden="true"
            viewBox="0 0 600 600"
            className="pointer-events-none absolute -right-44 top-2 h-[430px] w-[430px] opacity-60 motion-safe:animate-[spin_160s_linear_infinite] sm:-right-24 sm:h-[560px] sm:w-[560px]"
          >
            <circle cx="300" cy="300" r="286" fill="none" stroke="var(--accent-gold-ornament)" strokeWidth="1" opacity="0.6" />
            <circle cx="300" cy="300" r="252" fill="none" stroke="var(--accent-gold-ornament)" strokeWidth="1" strokeDasharray="2 10" opacity="0.75" />
            <circle cx="300" cy="300" r="208" fill="none" stroke="var(--gold-on-dark)" strokeWidth="1" opacity="0.35" />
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
                  opacity="0.85"
                />
              );
            })}
            <circle cx="300" cy="14" r="7" fill="var(--accent-cinnabar)" />
          </svg>
          <p
            aria-hidden="true"
            className="font-serif-editorial absolute right-5 top-24 hidden text-[15px] tracking-[0.5em] opacity-60 [writing-mode:vertical-rl] sm:block"
          >
            丁未年・立春交棒
          </p>

          <div className="relative mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-5 pb-36 pt-10 sm:px-6">
            <p className="text-[13px] font-medium tracking-[0.42em] text-[var(--gold-on-dark)]">
              GENSHU
            </p>
            <h1 className="font-serif-editorial mt-3 text-[112px] font-semibold leading-none tracking-tight sm:text-[196px]">
              202<span className="text-[var(--accent-cinnabar)]">7</span>
            </h1>
            <p className="font-serif-editorial mt-5 text-[36px] font-semibold leading-[1.35] sm:text-[52px]">
              2027，
              <br />
              你的大潮在哪個月？
            </p>
            <p className="mt-6 max-w-xl text-[16px] leading-[1.95] opacity-80">
              你的一年有漲潮退潮。輸入名字與生日，八字流月、紫微流月、人類圖行運與活盤曲線並列成一張潮汐表——哪個月適合出海、哪個月先靠港，一眼看清。沖不沖太歲，只是表上其中一欄。免費查詢，不用註冊。
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
              <a
                href="#ritual"
                className="inline-flex min-h-[52px] items-center rounded-full bg-[var(--seal-paper)] px-8 text-[16px] font-semibold tracking-wide text-[rgb(17,16,14)]"
              >
                免費看我的 2027 潮汐表
              </a>
              <p className="text-[13px] leading-relaxed opacity-65">
                九十秒看完・資料不離開裝置
              </p>
            </div>
            <dl className="mt-10 grid max-w-xl grid-cols-3 gap-px overflow-hidden rounded-lg border border-[var(--accent-gold-ornament)] bg-[var(--accent-gold-ornament)]">
              {[
                ["流年干支", "丁未・火生土"],
                ["值年太歲", "繆丙大將軍"],
                ["立春交棒", "2027/2/4"],
              ].map(([term, value]) => (
                <div key={term} className="px-3.5 py-3" style={{ background: "rgb(24,22,19)" }}>
                  <dt className="text-[12px] tracking-[0.18em] opacity-60">{term}</dt>
                  <dd className="font-serif-editorial mt-1 text-[15px] font-medium">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-[13px] leading-relaxed opacity-60">
              大潮月適合推進，緩潮月適合靠港整理。選一個你今年的決定——換工作、搬家、告白、創業——潮汐表會告訴你放在哪個月順水。
            </p>
          </div>

          {/* 墨底山稜與金河 */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 260"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full sm:h-52"
          >
            <path d="M0,170 C240,80 420,190 720,120 C1020,55 1220,140 1440,90 L1440,260 L0,260 Z" fill="var(--accent-brand)" opacity="0.32" />
            <path d="M0,210 C260,135 480,228 780,168 C1080,112 1260,182 1440,142 L1440,260 L0,260 Z" fill="var(--accent-brand)" opacity="0.5" />
            <path d="M120,260 C420,212 700,246 1020,220 C1200,206 1340,226 1440,216" fill="none" stroke="var(--gold-on-dark)" strokeWidth="1.5" opacity="0.8" />
          </svg>
          <p aria-hidden="true" className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[12px] tracking-[0.4em] opacity-55">
            向下・起盤
          </p>
        </header>

        {/* 第二至五幕・起盤→潮汐→證據→潮汐河 */}
        <article id="ritual" className="mx-auto w-full max-w-3xl scroll-mt-20 px-5 pb-6 sm:px-6">
          <Year2027Tool />
        </article>

        {/* 說清楚三件事 */}
        <section aria-label="2027 丁未年怎麼看" className="mx-auto w-full max-w-3xl px-5 pb-16 pt-16 sm:px-6">
          <p className="text-[13px] font-medium tracking-[0.34em] text-[var(--accent-gold)]">先說清楚</p>
          <h2 className="font-serif-editorial mt-3 text-[28px] font-semibold leading-snug">丁未年，四件事</h2>
          <div className="mt-8 space-y-0">
            {[
              {
                mark: "壹",
                title: "立春才交棒",
                body: "2027 年干支為丁未，立春換年：2027 年 2 月 4 日立春之後，流年才正式交棒。丁為陰火，未為燥土，火生土的年份，常見的主題是把熱情落成具體的日常安排。",
              },
              {
                mark: "貳",
                title: "潮汐表由多套系統並列",
                body: "這一頁用多套系統看同一年：八字流月定水勢、紫微流月看每月哪扇門開、人類圖行運看被接通的開關、活盤曲線看整年節奏，姓名學把你的名字算進船名，沖太歲只是其中一項資訊。各系統並列、標明來源，不合成一個假分數，彼此不同就不同，不強行統一。",
              },
              {
                mark: "參",
                title: "白話先行，術語摺疊",
                body: "查完先看「白話先說」：今年主題是什麼、大潮月做什麼、緩潮月避什麼，一段講完。八字、紫微、占星、人類圖、姓名學每章都有白話翻譯與生活情境，術語與引擎原文收在摺疊裡，想深究再打開，不用先懂命理才看得懂自己的年份。",
              },
              {
                mark: "肆",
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

          {/* 收尾落印：全頁一枚 */}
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
