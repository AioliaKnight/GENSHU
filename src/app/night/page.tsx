import type { Metadata } from "next";
import Link from "next/link";
import { PublicSiteFooter } from "@/components/layout/PublicSiteFooter";
import { NightBusiness } from "@/components/night/NightBusiness";
import { buildNightJsonLd, buildNightMetadata } from "@/lib/seoRoutes";

export const metadata: Metadata = buildNightMetadata();
export const dynamic = "force-static";

/**
 * 情境世界貨架：多種世界情境，一次上架一個。
 * 《夜間營業》已上架可玩；其餘世界誠實標「即將開門」，不可玩、不假裝上架。
 */
const WORLDS = [
  {
    name: "夜間營業",
    worry: "今晚的煩惱",
    host: "阿靜・阿嵐・阿星",
    line: "一晚一煩惱，只走一扇門。八字、紫微、占星三扇門，今晚選一扇。",
    status: "now" as const,
  },
  {
    name: "子時茶館",
    worry: "感情時機",
    host: "玄小狐",
    line: "茶還熱著，他的事慢慢說。感情的時機，子時再談。",
    status: "soon" as const,
  },
  {
    name: "清晨渡口",
    worry: "事業轉折",
    host: "窯小猊",
    line: "船還沒靠岸，轉折先看清。事業的下一步，清晨出發。",
    status: "soon" as const,
  },
  {
    name: "跨年廟口",
    worry: "今年流年",
    host: "樞小鶴",
    line: "廟口的燈亮了，一年的節奏慢慢走。流年到了再開門。",
    status: "soon" as const,
  },
];

export default function NightPage() {
  const jsonLd = buildNightJsonLd();
  return (
    <div className="relative min-h-dvh bg-black text-[var(--seal-paper)]">
      <main id="main-content" className="w-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NightBusiness />

        <section aria-label="世界貨架" className="mx-auto w-full max-w-3xl px-5 pb-4 pt-14 sm:px-6">
          <h2 className="font-serif-editorial text-[24px] font-medium">世界貨架</h2>
          <div className="mt-5 space-y-3">
            {WORLDS.map((world) => (
              <article
                key={world.name}
                className={`rounded-[20px] border px-5 py-5 ${
                  world.status === "now"
                    ? "border-[var(--gold-on-dark)]/60 bg-white/5"
                    : "border-[var(--seal-paper)]/15 bg-white/[0.03]"
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif-editorial text-[20px] font-medium">
                    《{world.name}》
                    <span className="ml-2 text-[13px] font-normal text-[var(--seal-paper)]/60">
                      {world.worry}・{world.host}
                    </span>
                  </h3>
                  <span
                    className={`text-[12.5px] tracking-[0.15em] ${
                      world.status === "now"
                        ? "text-[var(--gold-on-dark)]"
                        : "text-[var(--seal-paper)]/60"
                    }`}
                  >
                    {world.status === "now" ? "今晚營業中" : "即將開門"}
                  </span>
                </div>
                <p className="mt-2 text-[14.5px] leading-[1.9] text-[var(--seal-paper)]/80">
                  {world.line}
                </p>
                {world.status === "soon" && (
                  <p className="mt-2 text-[13px] text-[var(--seal-paper)]/60">
                    還沒開門，不先收錢、不假裝上架。開門那天，這裡會亮燈。
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto w-full max-w-3xl border-t border-[var(--seal-paper)]/15 px-5 pb-16 pt-8 sm:px-6">
          <p className="text-[14.5px] leading-[1.95] text-[var(--seal-paper)]/80">
            盤怎麼排、話是誰說的、資料去哪——先攤開給你核對。
          </p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            <Link
              href="/trust"
              className="inline-flex min-h-[44px] items-center text-[14.5px] font-medium text-[var(--gold-on-dark)] hover:underline"
            >
              信任與方法 →
            </Link>
            <Link
              href="/overview"
              className="inline-flex min-h-[44px] items-center text-[14.5px] font-medium text-[var(--gold-on-dark)] hover:underline"
            >
              免費排完整命盤 →
            </Link>
          </div>
          <div className="mt-8 flex items-end justify-between gap-6">
            <p className="font-serif-editorial text-[18px] leading-relaxed">
              看完命盤，關掉頁面，好好生活。
            </p>
            <span
              aria-hidden="true"
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[4px] bg-[var(--seal-cinnabar)] font-serif-editorial text-[13px] leading-[1.35] tracking-[0.18em] text-[var(--seal-paper)]"
            >
              玄樞
              <br />
              之印
            </span>
          </div>
        </section>
      </main>
      <PublicSiteFooter maxWidthClass="max-w-3xl" />
    </div>
  );
}
