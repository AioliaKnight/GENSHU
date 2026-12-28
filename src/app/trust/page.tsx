import type { Metadata } from "next";
import Link from "next/link";
import { PublicSiteFooter } from "@/components/layout/PublicSiteFooter";
import { PublicSiteMasthead } from "@/components/layout/PublicSiteMasthead";
import { buildTrustJsonLd, buildTrustMetadata } from "@/lib/seoRoutes";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";

export const metadata: Metadata = buildTrustMetadata();
export const dynamic = "force-static";

/**
 * 信任總入口（核對清單）：盤怎麼排、話是誰說的、資料去哪、我們不做什麼。
 * 每句宣稱點得到證據；數字以 repo 生成文件與測試套件實查為準。
 * 引用時請標明出處：GENSHU · 玄樞 https://www.genshu.app/trust
 */
const TOC = [
  { no: "壹", label: "盤怎麼排", href: "#how" },
  { no: "貳", label: "話是誰說的", href: "#who" },
  { no: "參", label: "資料去哪了", href: "#data" },
  { no: "肆", label: "我們不做什麼", href: "#not" },
] as const;

const NUMBERS = [
  { value: String(KB_MANIFEST.dbFileCount), unit: "座典籍資料庫" },
  { value: "1,788", unit: "處自動檢查" },
  { value: "6", unit: "套測試，改版全重跑" },
] as const;

const NOT_DO = [
  "不預測疾病、災難、別人的心思",
  "不保證改運、賺錢、挽回",
  "不是醫療、諮商、投資、法律建議",
] as const;

export default function TrustPage() {
  const jsonLd = buildTrustJsonLd();
  return (
    <div className="relative min-h-dvh bg-[var(--bg-page)] text-[var(--text-main)]">
      <PublicSiteMasthead currentPath="/trust" />
      <main id="main-content">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* 屏一 墨底：首屏四入口 */}
        <section className="surface-obsidian-astrolabe"><div className="mx-auto w-full max-w-3xl px-5 pb-14 pt-10 sm:px-6">
          <p className="text-[12px] tracking-[0.24em] text-[var(--gold-on-dark)]">GENSHU</p>
          <h1 className="mt-4 font-serif-editorial text-[38px] font-medium leading-[1.3] tracking-wide sm:text-[44px]">
            盤是算出來的，
            <br />
            不是編的。
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-[1.95] text-[var(--text-secondary)]">
            怎麼算、話是誰說的、資料去哪——攤開給你核對，三分鐘看完。
          </p>
          <nav aria-label="核對清單" className="mt-9">
            {TOC.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex min-h-[52px] items-center gap-4 border-t border-[var(--gold-on-dark)]/25 py-3 text-[16px] transition-colors last:border-b hover:text-[var(--gold-on-dark)]"
              >
                <span className="font-serif-editorial text-[var(--gold-on-dark)]">{item.no}</span>
                <span className="flex-1">{item.label}</span>
                <span aria-hidden="true" className="text-[var(--gold-on-dark)]">→</span>
              </a>
            ))}
          </nav>
          <p className="mt-7 text-[14px] leading-[1.9] text-[var(--text-muted)]">
            玄小狐：「嚶嗚。懷疑是好事，證據在下面，自己點。」
          </p>
          </div>
        </section>

        {/* 屏二 宣紙：盤怎麼排 */}
        <section id="how" className="scroll-mt-16 bg-[var(--bg-card)] text-[var(--text-main)]">
          <div className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-6">
            <p className="text-[12px] tracking-[0.3em] text-[var(--accent-brand)]">壹・盤怎麼排</p>
            <h2 className="mt-3 font-serif-editorial text-[28px] font-medium leading-snug sm:text-[32px]">
              先算對，再談準不準。
            </h2>
            <div className="mt-9 grid grid-cols-3 gap-3 sm:gap-4">
              {NUMBERS.map((n) => (
                <div key={n.unit} className="border-t-2 border-[var(--accent-brand)] pt-3 min-w-0">
                  <p className="font-serif-editorial text-[26px] leading-none sm:text-[38px] tabular-nums">{n.value}</p>
                  <p className="mt-2 text-[12.5px] sm:text-[13px] leading-relaxed text-[var(--text-muted)]">{n.unit}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-[15px] leading-[1.95] text-[var(--text-secondary)]">
              立春前後 15 分鐘換不換年、子時跨日、閏月——邊界案例寫成黃金樣本，每次改版先過這一關，100 張盤隨機檢查不變量。
            </p>
            <p className="mt-6 border-l-2 border-[var(--wuxing-fire)] pl-4 text-[14.5px] leading-[1.95] text-[var(--text-secondary)]">
              誠實講，這是我們自己的測試，不是第三方審計。測的是排盤算得對不對，不是命準不準——準不準，你自己對照日子看。
            </p>
            <Link href="/research" className="mt-7 inline-flex min-h-[40px] items-center text-[14px] font-medium text-[var(--accent-brand)] hover:underline">
              方法深讀 →
            </Link>
          </div>
        </section>

        {/* 屏三 墨底：話是誰說的 */}
        <section id="who" className="surface-obsidian-astrolabe scroll-mt-16">
          <div className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-6">
            <p className="text-[12px] tracking-[0.3em] text-[var(--gold-on-dark)]">貳・話是誰說的</p>
            <h2 className="mt-3 font-serif-editorial text-[28px] font-medium leading-snug sm:text-[32px]">
              東邊一句，西邊一句。
            </h2>
            <div className="mt-8 space-y-0">
              <p className="border-t border-[var(--gold-on-dark)]/25 py-4 text-[15px] leading-[1.95] text-[var(--text-main)]">
                <span className="text-[var(--gold-on-dark)]">東邊說（八字流年）：</span>
                今年變動多，先守後攻。
              </p>
              <p className="border-t border-b border-[var(--gold-on-dark)]/25 py-4 text-[15px] leading-[1.95] text-[var(--text-main)]">
                <span className="text-[var(--gold-on-dark)]">西邊說（星盤行運）：</span>
                水逆那幾週適合整理舊帳。
              </p>
            </div>
            <p className="mt-6 text-[15px] leading-[1.95] text-[var(--text-secondary)]">
              兩邊不一樣，就並列給你看，不硬湊成一句。十個系統交叉只亮訊號，不重複計票。AI 只整理引擎與典籍的結果，不編干支、不假裝大師；AI 生成的圖與影片都有標示。
            </p>
            <Link href="/cross" className="mt-7 inline-flex min-h-[40px] items-center text-[14px] font-medium text-[var(--gold-on-dark)] hover:underline">
              看十脈並列實例 →
            </Link>
          </div>
        </section>

        {/* 屏四 宣紙：資料去哪了 */}
        <section id="data" className="scroll-mt-16 bg-[var(--bg-card)] text-[var(--text-main)]">
          <div className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-6">
            <p className="text-[12px] tracking-[0.3em] text-[var(--accent-brand)]">參・資料去哪了</p>
            <h2 className="mt-3 font-serif-editorial text-[28px] font-medium leading-snug sm:text-[32px]">
              你的生日，留在你的裝置。
            </h2>
            <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 font-serif-editorial text-[17px] leading-relaxed">
              <span>你的生日</span>
              <span aria-hidden="true" className="text-[var(--accent-brand)]">→</span>
              <span>這台裝置上算</span>
              <span aria-hidden="true" className="text-[var(--accent-brand)]">→</span>
              <span>你看見結果</span>
            </p>
            <p className="mt-6 text-[15px] leading-[1.95] text-[var(--text-secondary)]">
              登入同步才上雲，隨時一鍵刪除。不用註冊就能排。不賣資料，零廣告追蹤。
            </p>
            <Link href="/privacy" className="mt-7 inline-flex min-h-[40px] items-center text-[14px] font-medium text-[var(--accent-brand)] hover:underline">
              隱私全文與刪除 →
            </Link>
          </div>
        </section>

        {/* 屏五 墨底：不做什麼＋收尾 */}
        <section id="not" className="surface-obsidian-astrolabe scroll-mt-16">
          <div className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-6">
            <p className="text-[12px] tracking-[0.3em] text-[var(--gold-on-dark)]">肆・我們不做什麼</p>
            <h2 className="mt-3 font-serif-editorial text-[28px] font-medium leading-snug sm:text-[32px]">
              不做的，先講清楚。
            </h2>
            <ul className="mt-8">
              {NOT_DO.map((item) => (
                <li key={item} className="border-t border-[var(--gold-on-dark)]/25 py-4 text-[15px] leading-[1.9] text-[var(--text-main)] last:border-b">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[14.5px] leading-[1.95] text-[var(--text-secondary)]">
              難受的時候，先找真人：1925 安心專線・1995 生命線・1980 張老師。
            </p>
            <div className="mt-12 flex items-end justify-between gap-6">
              <div>
                <p className="font-serif-editorial text-[19px] leading-relaxed">
                  看完命盤，關掉頁面，好好生活。
                </p>
                <Link
                  href="/overview"
                  className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-[var(--gold-on-dark)] px-6 text-[14px] font-medium text-[var(--bg-page)] transition-opacity hover:opacity-90"
                >
                  免費排我的盤
                </Link>
              </div>
              <span
                aria-hidden="true"
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[4px] bg-[var(--seal-cinnabar)] font-serif-editorial text-[13px] leading-[1.35] tracking-[0.18em] text-[var(--seal-paper)]"
              >
                玄樞
                <br />
                之印
              </span>
            </div>
          </div>
        </section>
      </main>
      <PublicSiteFooter maxWidthClass="max-w-3xl" />
    </div>
  );
}
