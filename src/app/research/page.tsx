import type { Metadata } from "next";
import Link from "next/link";
import { PublicSiteFooter } from "@/components/layout/PublicSiteFooter";
import { PublicSiteMasthead } from "@/components/layout/PublicSiteMasthead";
import { buildResearchJsonLd, buildResearchMetadata } from "@/lib/seoRoutes";

export const metadata: Metadata = buildResearchMetadata();
export const dynamic = "force-static";

/**
 * 原創研究與方法頁（SEO/GEO 引用單位）：十脈同題對照與活盤記分本方法。
 * 只寫已落地、可核對的方法與邊界；不宣稱準度、不保證結果。
 * 引用時請標明出處：GENSHU · 玄樞 https://www.genshu.app/research
 */
const SECTIONS: ReadonlyArray<{ heading: string; body: string[] }> = [
  {
    heading: "同一道題，十套體系各自怎麼說",
    body: [
      "GENSHU · 玄樞不把命理合成一句結論。同一個問題，先讓八字、紫微斗數、西洋星盤、人類圖等體系各自表態，標明每一句話的來源與流派，再並列呈現：哪裡是共識，哪裡互相矛盾，都留著給你對照自己的經驗判斷。",
      "這樣做的原因很簡單：不同體系看的是不同切面。強行統一成一句「你今年會很好」，看起來肯定，其實把證據藏起來了。並列，才看得出哪句話比較值得聽。",
    ],
  },
  {
    heading: "十脈交叉是合參訊號，另列為第十一種看法會重複計票",
    body: [
      "十脈交叉負責檢查多套體系是否指向同一方向，本身不算另一套獨立看法。如果把它和八字、紫微並列計票，同一份證據會被算兩次，權重就灌水了。",
      "所以在 GENSHU，交叉只負責亮起「這裡多套看法同向」的訊號，不另外投票。畫面上你看到一條主河，點開才看每一股光來自哪套看法。",
    ],
  },
  {
    heading: "活盤記分本：事前寫死，事後攤開",
    body: [
      "活盤實驗室的預測在事前就凍結寫入記分本，事後不能改口。到了核對日，你一鍵回報命中、部分命中或沒中，系統用 Brier 分數計分——越有把握卻猜錯，扣得越重，逼預測誠實。",
      "順風、摩擦、回血三類分開記分，不混成一個總準度。還沒有驗證資料時，畫面明寫「尚未開始驗證」，不顯示任何準度數字。換了看法來源時，舊分數歸零重記，不沿用。",
    ],
  },
  {
    heading: "五軌真引擎與一年校準",
    body: [
      "活盤的三十天節律來自五軌真實計算：八字看今天的日子（流日干支與本命四柱的沖合）、星星今天走到哪（真實行星位置與本命星的相位）、今天被接通的開關（人類圖流日通道）、這個月的底色（紫微流月四化，整月不假裝每天變）、你自己的節奏（由你的打卡慢慢學）。",
      "每一軌先用過去一年的真實資料校準到同一把尺：平常的一天是基準線，上面較順、下面先收。校準只拉平尺度，不改變高低峰的日期——哪天衝、哪天收，仍由引擎事件決定。事件換算成分數的對照方式寫在文件裡，可稽核；分數不是準度保證，準不準由記分本核對。",
    ],
  },
  {
    heading: "邊界：我們不預測什麼",
    body: [
      "GENSHU 是自我探索與生活節奏參考，不是醫療、心理諮商、投資或法律建議。我們不預測疾病、災難、他人的心思，也不預測投資漲跌，不保證改運或賺錢。",
      "曲線的用途是安排力氣：較順的日子排重要的事，卡住的日子少硬碰，回血的日子安心休息。看完命盤，關掉頁面，好好生活。",
    ],
  },
];

export default function ResearchPage() {
  const jsonLd = buildResearchJsonLd();
  return (
    <div className="relative min-h-dvh bg-[var(--bg-page)] text-[var(--text-main)]">
      <PublicSiteMasthead currentPath="/research" />
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="mx-auto w-full max-w-3xl px-4 pb-10 pt-5 sm:px-6 space-y-5">
        <header className="antique-frame archival-corner-frame rounded-2xl p-5 sm:p-6 space-y-3">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full pill-brand text-[length:var(--type-meta)] font-medium tracking-[0.14em]">
            原創研究與方法 · 2026-12-23 發布
          </span>
          <h1 className="font-serif-editorial text-[28px] font-medium leading-snug tracking-wide sm:text-[34px]">
            十脈同題對照，記分本攤開核對
          </h1>
          <p className="text-[15px] leading-[1.88] text-[var(--text-secondary)]">
            這一頁公開 GENSHU · 玄樞兩個原創方法：多套體系同題並列對照，以及活盤預測事前凍結、事後核對的記分本。方法與邊界都寫在這裡，歡迎引用，引用時請標明出處 GENSHU · 玄樞。
          </p>
        </header>

        {SECTIONS.map((section, idx) => (
          <section
            key={section.heading}
            aria-label={section.heading}
            className="surface-card rounded-2xl border border-[var(--border-subtle)] p-5 sm:p-6 space-y-3"
          >
            <div className="flex items-start gap-2.5">
              <span className="font-mono text-[length:var(--type-meta)] font-medium px-2 py-0.5 rounded-md pill-gold shrink-0 mt-0.5">
                0{idx + 1}
              </span>
              <h2 className="font-serif-editorial text-[19px] font-medium tracking-wide leading-snug text-[var(--text-main)]">
                {section.heading}
              </h2>
            </div>
            <div className="space-y-3">
              {section.body.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="text-[14.5px] leading-[1.88] text-[var(--text-secondary)]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}

        <nav aria-label="延伸閱讀" className="surface-card rounded-2xl border border-[var(--border-subtle)] p-5 sm:p-6 space-y-3.5">
          <h2 className="font-serif-editorial flex items-center gap-2.5 text-[19px] font-medium tracking-wide before:h-4 before:w-[3px] before:rounded-full before:bg-[var(--accent-brand)] before:content-['']">
            親自試試
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {[
              { href: "/cross", label: "十脈交叉論證", note: "同一件事，十套體系並列對照" },
              { href: "/living-chart", label: "活盤實驗室", note: "每天十五秒，記分本攤開核對" },
              { href: "/wiki", label: "玄樞百科", note: "格局、主星、宮位、星宿原典專頁" },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="reading-well flex h-full flex-col justify-between gap-2 rounded-xl border border-[var(--border-subtle)] p-3.5 transition-colors hover:border-[var(--accent-brand)] group"
                >
                  <div>
                    <span className="block font-serif-editorial text-[14.5px] font-medium text-[var(--text-main)] group-hover:text-[var(--accent-brand)] transition-colors">
                      {link.label}
                    </span>
                    <span className="mt-1 block text-[13px] leading-relaxed text-[var(--text-muted)]">
                      {link.note}
                    </span>
                  </div>
                  <span aria-hidden="true" className="text-xs font-medium text-[var(--accent-brand)]">
                    前往體驗 →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="pt-2 text-center text-[13px] leading-relaxed text-[var(--text-muted)]">
            看完命盤，關掉頁面，好好生活。
          </p>
        </nav>
      </article>
    </main>
    <PublicSiteFooter maxWidthClass="max-w-3xl" />
    </div>
  );
}
