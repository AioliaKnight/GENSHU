import type { Metadata } from "next";
import Link from "next/link";
import { PublicSiteMasthead } from "@/components/layout/PublicSiteMasthead";
import { Year2027Tool } from "@/components/year2027/Year2027Tool";

import { buildYear2027Metadata } from "@/lib/seoRoutes";

export const metadata: Metadata = buildYear2027Metadata();
export const dynamic = "force-static";

/**
 * 2027 丁未流年免費查詢《安太歲，也看水逆》（綜合運用：A 門面＋C 雙曆骨架＋B 親戚三題）：
 * 台灣人去廟裡安太歲、手機裡看水逆——東方八字紫微太歲天赦日，西方星座行運人類圖，
 * 十二個月雙曆對照哪月推進、哪月慢行，逐月一頁白話，
 * 可下載 ICS 寫進行事曆。六件大事（戀愛金錢事業健康家庭學習）保留，
 * 人類圖與星座占星各有詳細章、與六件大事同權重，不當附錄。
 * 真引擎並列標來源，不給未驗證分數，不焦慮逼單。立春換年明示。
 */
export default function Year2027Page() {
  return (
    <div className="relative min-h-dvh overflow-x-clip bg-[var(--bg-page)] text-[var(--text-main)]">
      <PublicSiteMasthead currentPath="/2027" />
      <main id="main-content">
        {/* 入場：宣紙晨光・編輯年曆 */}
        <header className="relative overflow-hidden border-b border-[var(--border-subtle)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(52% 40% at 82% 8%, color-mix(in srgb, var(--accent-cinnabar) 14%, transparent) 0%, transparent 62%), radial-gradient(46% 38% at 8% 88%, color-mix(in srgb, var(--accent-brand) 16%, transparent) 0%, transparent 64%)",
            }}
          />
          <div className="relative mx-auto w-full max-w-3xl px-5 pb-14 pt-12 sm:px-6">
            <div className="flex items-baseline justify-between gap-4">
              <p className="text-[13px] font-medium tracking-[0.42em] text-[var(--accent-gold)]">GENSHU</p>
              <p className="text-[13px] tracking-[0.3em] text-[var(--text-muted)]">丁未年・立春交棒</p>
            </div>
            <h1 className="font-serif-editorial mt-4 text-[104px] font-semibold leading-none tracking-tight sm:text-[168px]">
              202<span className="text-[var(--accent-cinnabar)]">7</span>
            </h1>
            <p className="font-serif-editorial mt-4 text-[34px] font-medium leading-[1.35] sm:text-[48px]">
2027，你的流年怎麼走？
            </p>
            <p className="mt-5 max-w-xl text-pretty text-[17px] leading-[1.8] text-[var(--text-secondary)]">
              輸入生日，九十秒看完：今年主題、哪幾個月順、戀愛金錢事業各自走到哪。八字、紫微、占星、人類圖並列對照，太歲只是其中一欄。
            </p>
            
            {/* 十二格月曆預覽 */}
            
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
              <a
                href="#ritual"
                className="inline-flex min-h-[52px] items-center rounded-full bg-[var(--text-main)] px-8 text-[16px] font-semibold tracking-wide text-[var(--bg-page)]"
              >
                免費看我的 2027
              </a>
              <p className="text-[13px] leading-relaxed text-[var(--text-muted)]">
                免費・不用註冊・可下載行事曆
              </p>
            </div>
            </div>
        </header>

        {/* 起盤→年曆總覽→六件大事→詳細章→逐月年曆 */}
        <article id="ritual" className="mx-auto w-full max-w-3xl scroll-mt-20 px-5 pb-6 sm:px-6">
          <Year2027Tool />
        </article>

        {/* 說清楚三件事 */}
        <section aria-label="2027 丁未年怎麼看" className="mx-auto w-full max-w-3xl px-5 pb-16 pt-16 sm:px-6">
          <p className="text-[13px] font-medium tracking-[0.34em] text-[var(--accent-gold)]">先說清楚</p>
          <h2 className="font-serif-editorial mt-3 text-[28px] font-semibold leading-snug">安太歲歸安太歲，水逆歸水逆</h2>
          <div className="mt-8 space-y-0">
            {[
              {
                mark: "壹",
                title: "立春才交棒",
                body: "2027 丁未年，2 月 4 日立春才交棒。火生土的年份：把熱情落成日常安排。",
              },
              {
                mark: "貳",
                title: "一本 2027，兩種曆",
                body: "東方看節氣、太歲、天赦日（2027 共六天：2/28、4/29、5/15、7/14、9/26、12/11）；西方看 2027 行星行運與逆行。並列對照，不合成假分數。",
              },
              {
                mark: "參",
                title: "白話先行，術語摺疊",
                body: "先看今年主題與順逆月份，再看六件大事。星盤與人類圖只講 2027 行運，本命細節不佔版面。",
              },
              {
                mark: "肆",
                title: "看完就關掉頁面",
                body: "不用註冊，資料只在你的裝置計算。不保證結果，不取代醫療、法律或投資意見。看完關掉頁面，好好生活。",
              },
            ].map((item) => (
              <div key={item.mark} className="relative flex gap-5 border-t border-[var(--border-subtle)] py-7 sm:gap-8">
                <span aria-hidden="true" className="font-serif-editorial text-[40px] font-medium leading-none text-[var(--accent-brand)] opacity-80">
                  {item.mark}
                </span>
                <div>
                  <h3 className="font-serif-editorial text-[19px] font-medium">{item.title}</h3>
                  <p className="mt-2 max-w-[36em] text-pretty text-[15px] leading-[1.85] text-[var(--text-secondary)]">{item.body}</p>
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
              安太歲歸安太歲，水逆歸水逆，
              <br />
              日子還是自己過。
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
