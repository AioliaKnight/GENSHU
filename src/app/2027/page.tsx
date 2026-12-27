import type { Metadata } from "next";
import Link from "next/link";
import { PublicSiteMasthead } from "@/components/layout/PublicSiteMasthead";
import { Year2027Tool } from "@/components/year2027/Year2027Tool";
import { buildYear2027Metadata } from "@/lib/seoRoutes";

export const metadata: Metadata = buildYear2027Metadata();
export const dynamic = "force-static";

/**
 * 2027 丁未流年免費查詢導流頁（B 宣紙晨光）：
 * 首屏一句話＋出生日期＋免費查詢，不用註冊先看結果；
 * 八字、紫微、占星三系統真引擎並列標來源，不給未驗證分數，
 * 不焦慮逼單、不限時、不保證改運。立春換年口徑明示。
 */
export default function Year2027Page() {
  return (
    <div className="relative min-h-dvh bg-[var(--bg-page)] text-[var(--text-main)]">
      <PublicSiteMasthead currentPath="/2027" />
      <main id="main-content">
        <article className="mx-auto w-full max-w-3xl px-5 pb-14 sm:px-6">
          <header className="relative pt-8 sm:pt-12">
            <p className="text-[13px] font-semibold tracking-[0.34em] text-[var(--accent-gold)]">
              GENSHU
            </p>
            <div className="relative mt-2 inline-block">
              <span
                aria-hidden="true"
                className="absolute -right-10 top-3 h-12 w-12 rounded-full bg-[var(--accent-cinnabar)] sm:-right-14 sm:h-16 sm:w-16"
              />
              <h1 className="font-serif-editorial text-[104px] font-semibold leading-none tracking-tight text-[var(--accent-brand)] sm:text-[168px]">
                2027
              </h1>
            </div>
            <p className="font-serif-editorial mt-4 text-[34px] font-semibold leading-snug sm:text-[44px]">
              新的一年，
              <br />
              先看清地形。
            </p>
            <p className="mt-5 max-w-xl text-[16px] leading-[1.95] text-[var(--text-secondary)]">
              丁未年的火與土，會落在你命盤的哪一宮？免費流年查詢，三分鐘看完，免費排盤先看再說。
            </p>
            <svg
              aria-hidden="true"
              viewBox="0 0 800 120"
              preserveAspectRatio="none"
              className="mt-8 h-16 w-full sm:h-20"
            >
              <path
                d="M0,84 C160,30 300,96 470,58 C620,26 720,64 800,44 L800,120 L0,120 Z"
                fill="var(--accent-brand)"
                opacity="0.18"
              />
              <path
                d="M0,104 C180,58 340,112 520,78 C660,52 740,84 800,68 L800,120 L0,120 Z"
                fill="var(--accent-brand)"
                opacity="0.34"
              />
            </svg>
          </header>

          <div className="mt-2">
            <Year2027Tool />
          </div>

          <section aria-label="2027 丁未年怎麼看" className="mt-14 space-y-4">
            <h2 className="font-serif-editorial text-[22px] font-semibold">丁未年，先說清楚三件事</h2>
            <div className="space-y-3 text-[15px] leading-[1.95] text-[var(--text-secondary)]">
              <p>
                2027 年干支為丁未，立春換年：2027 年 2 月 4 日立春之後，流年才正式交棒。丁為陰火，未為燥土，火生土的年份，常見的主題是把熱情落成具體的日常安排。
              </p>
              <p>
                這一頁用三套系統看同一年：八字看丁未流年與你的日主生剋，紫微看流年命宮行入哪一宮與四化落點，占星看木星、土星行運與本命行星的相位。三套說法並列、標明來源，彼此不同就不同，不強行統一。
              </p>
              <p>
                查詢不用註冊，出生資料只在你的裝置上計算。結果屬文化與自我探索參考，不保證任何結果，也不取代醫療、法律或投資專業意見。看完之後，關掉頁面，好好生活。
              </p>
            </div>
            <nav aria-label="延伸閱讀" className="flex flex-wrap gap-x-6 gap-y-1 pt-2">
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
          </section>
        </article>
      </main>
    </div>
  );
}
