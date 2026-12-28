import type { Metadata } from "next";
import Link from "next/link";
import { PublicSiteFooter } from "@/components/layout/PublicSiteFooter";
import { PublicSiteMasthead } from "@/components/layout/PublicSiteMasthead";
import { HomeDirectionTool } from "@/components/home-direction/HomeDirectionTool";
import { buildHomeDirectionMetadata } from "@/lib/seoRoutes";

export const metadata: Metadata = buildHomeDirectionMetadata();
export const dynamic = "force-static";

/**
 * 家居方位・入宅看房（免費速覽）：出生年 → 個人四個好方位（八宅命卦游年，
 * 公式交叉驗證見 xuankongAndBazhaiEngine.calculateMingGua），再對房子坐向。
 * 畫面全白話，術語不上；不恐嚇、不賣化解商品；完整宅盤報告付費未接金流，
 * 誠實標示規劃中。玄空飛星整宅盤為第二期，進階盤面在 /tools。
 */
export default function HomeDirectionPage() {
  return (
    <div className="relative min-h-dvh bg-[var(--bg-page)] text-[var(--text-main)]">
      <PublicSiteMasthead currentPath="/home-direction" />
      <main id="main-content">
        <article className="mx-auto w-full max-w-3xl px-4 pb-10 pt-5 sm:px-6 space-y-5">
          <header className="space-y-3 pt-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full pill-brand text-[length:var(--type-meta)] font-medium tracking-[0.14em]">
              家居方位 · 免費速覽
            </span>
            <h1 className="font-serif-editorial text-[28px] font-medium leading-snug tracking-wide sm:text-[34px]">
              搬家看房，先看你適合朝哪邊
            </h1>
            <p className="text-[15px] leading-[1.88] text-[var(--text-secondary)]">
              床頭靠哪面牆、書桌朝哪邊、這間房跟你合不合——用出生年就能先看個大概。不用懂風水術語，也不用買任何化解商品；方向只是擺設參考，住得舒服、睡得好，才是真的。
            </p>
          </header>

          <HomeDirectionTool />

          <section aria-label="怎麼用這個工具" className="space-y-2.5 pt-1">
            <h2 className="font-serif-editorial text-[17px] font-medium text-[var(--text-main)]">看房那天這樣用</h2>
            <p className="text-[14px] leading-[1.88] text-[var(--text-muted)]">
              先記下你的四個方向。到現場用手機指南針量大門朝向，選上面對應的坐向；再看臥室能不能把床頭靠向你休息的方向、書桌能不能朝你有精神的方向。採光、噪音、租金、通勤永遠排在方位前面——方位是加分題，不是淘汰題。
            </p>
            <p className="text-[13px] leading-relaxed text-[var(--text-muted)]">
              本工具依傳統八宅說法整理，屬文化與擺設參考，不保證效果，也不取代建築、健康或法律專業意見。
            </p>
            <nav aria-label="延伸閱讀" className="flex flex-wrap gap-x-5 gap-y-1 pt-1">
              <Link href="/tools" className="inline-flex min-h-[40px] items-center text-[14px] font-medium text-[var(--accent-brand)]">
                進階羅盤與飛星盤
              </Link>
              <Link href="/timing" className="inline-flex min-h-[40px] items-center text-[14px] font-medium text-[var(--accent-brand)]">
                搬家入宅挑日子
              </Link>
              <Link href="/overview" className="inline-flex min-h-[40px] items-center text-[14px] font-medium text-[var(--accent-brand)]">
                免費排你的命盤
              </Link>
            </nav>
          </section>
        </article>
      </main>
      <PublicSiteFooter maxWidthClass="max-w-3xl" />
    </div>
  );
}
