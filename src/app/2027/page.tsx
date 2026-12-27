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
              安太歲，也看水逆
              <br />
              今年犯太歲，水逆又來亂？
            </p>
            <p className="mt-5 max-w-xl text-pretty text-[17px] leading-[1.8] text-[var(--text-secondary)]">
              先別慌。東方看八字、紫微、太歲與天赦日，西方看星座行運與人類圖——戀愛、金錢、事業，兩邊放在一起對照給你看，你自己決定。
            </p>
            <ul className="mt-4 max-w-xl space-y-2 text-[15px] leading-[1.75] text-[var(--text-secondary)]">
              {[
                ["東邊怎麼說", "八字紫微看節奏，太歲只是註記，天赦日六天適合重新開始"],
                ["西邊怎麼說", "星座行運與水逆期間，人類圖看你今年怎麼用力比較順"],
                ["親戚三題", "薪水多少、結婚了沒、年終領多少——先查好，今年這樣回"],
              ].map(([k, v]) => (
                <li key={k} className="flex gap-3">
                  <span className="shrink-0 font-medium text-[var(--accent-brand)]">{k}</span>
                  <span>{v}</span>
                </li>
              ))}
            </ul>
            {/* 十二格月曆預覽 */}
            <ol aria-label="2027 十二個月" className="mt-8 grid max-w-xl grid-cols-4 gap-1.5 sm:grid-cols-6">
              {["一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"].map((m, i) => (
                <li
                  key={m}
                  className={`border px-2.5 py-2.5 text-center ${
                    i === 1
                      ? "border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar-bg)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-card)]"
                  }`}
                >
                  <span className="font-serif-editorial block text-[17px] font-medium leading-none">{i + 1}</span>
                  <span className="mt-1 block text-[12px] text-[var(--text-muted)]">
                    {i === 1 ? "立春 2/4" : `${m}月`}
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
              <a
                href="#ritual"
                className="inline-flex min-h-[52px] items-center rounded-full bg-[var(--text-main)] px-8 text-[16px] font-semibold tracking-wide text-[var(--bg-page)]"
              >
                免費看我的 2027
              </a>
              <p className="text-[13px] leading-relaxed text-[var(--text-muted)]">
                九十秒看完・資料不離開裝置・可下載行事曆
              </p>
            </div>
            <div className="mt-8 flex max-w-xl flex-wrap items-end gap-4 sm:gap-8" aria-label="三靈獸陪你翻年曆">
              {[
                ["/mascot/xuanhu-sticker-orb.svg", "玄小狐", "毒舌軍師・看盤"],
                ["/mascot/yaoni-sticker-seal.svg", "窯小猊", "守印保鑣・顧大事"],
                ["/mascot/shuhe-sticker-scroll.svg", "樞小鶴", "報時管家・盯月份"],
              ].map(([src, name, role]) => (
                <figure key={name} className="flex flex-col items-center gap-1 text-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={`${name}，${role}`} width={76} height={76} className="h-16 w-16 object-contain sm:h-[76px] sm:w-[76px]" />
                  <figcaption className="text-[13px] font-medium">
                    {name}
                    <span className="block text-[12px] font-normal text-[var(--text-muted)]">{role}</span>
                  </figcaption>
                </figure>
              ))}
              <p className="max-w-[180px] pb-2 text-[13.5px] leading-[1.8] text-[var(--text-secondary)]">
                三靈獸陪你對雙曆，講白話、不嚇人。查完貼出去問朋友：你是哪一派？
              </p>
            </div>
            <dl className="mt-10 grid max-w-xl grid-cols-3 gap-px overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--border-subtle)]">
              {[
                ["犯太歲生肖", "羊・牛・狗・鼠"],
                ["天赦日", "2027 共六天"],
                ["立春交棒", "2027/2/4"],
              ].map(([term, value]) => (
                <div key={term} className="bg-[var(--bg-card)] px-3.5 py-3">
                  <dt className="text-[12px] tracking-[0.18em] text-[var(--text-muted)]">{term}</dt>
                  <dd className="font-serif-editorial mt-1 text-[15px] font-medium">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 max-w-xl text-[14px] leading-[1.85] text-[var(--text-secondary)]">
              尾牙年終還沒領，親戚已經準備問你薪水和結婚了沒。先把 2027 看一遍：哪月適合推進、哪月先慢一點，天赦日重開一件事，水逆期間先整理舊帳。
            </p>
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
                body: "2027 年干支為丁未，立春換年：2027 年 2 月 4 日立春之後，流年才正式交棒。丁為陰火，未為燥土，火生土的年份，常見的主題是把熱情落成具體的日常安排。",
              },
              {
                mark: "貳",
                title: "一本 2027，兩種曆",
                body: "東方曆看立春、節氣、太歲與天赦日——2027 天赦日共六天（2/28、4/29、5/15、7/14、9/26、12/11），老一輩說適合重新開始；西方曆看行星換座、逆行與相位，水逆那幾週先不要亂簽約。兩種曆攤開對照：兩邊都說順的月份、都說慢一點的月份、說法不一樣的月份，不強行統一，也不合成一個假分數。",
              },
              {
                mark: "參",
                title: "白話先行，術語摺疊",
                body: "查完先看「白話先說」：今年主題是什麼、推進月做什麼、慢行月避什麼，一段講完。接著六件大事逐件看，人類圖與星座占星各有詳細章——九中心、通道、權威，三巨頭、宮位、逆行雷達都攤開白話講。術語與引擎原文收在摺疊裡，想深究再打開。",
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
