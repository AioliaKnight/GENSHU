import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Layers } from "lucide-react";
import { PublicSiteFooter } from "@/components/layout/PublicSiteFooter";
import { PublicSiteMasthead } from "@/components/layout/PublicSiteMasthead";
import { notFound } from "next/navigation";
import {
  TAROT_78_DECK,
  TAROT_YES_NO_LABEL,
  getCardKabbalahProfile,
  getDecanByCardId,
  getMinorNumerologyStage,
  getTarotArtworkPath,
  getTarotEsotericMeta,
  getTarotPracticeGuide,
  getTarotVisualSymbolism,
  getTarotYesNoTiming,
  lookupTarotCourtPipRelation,
  type TarotCardDef,
} from "@/features/tarot/core";
import { ClassicalProseBlock } from "@/components/common/ClassicalProseBlock";
import { SITE_BRAND, SITE_URL, buildTarotCardJsonLd, langAlternates } from "@/lib/seoRoutes";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return TAROT_78_DECK.map((card) => ({ cardId: card.id }));
}

function findCard(cardId: string): TarotCardDef | undefined {
  return TAROT_78_DECK.find((c) => c.id === cardId);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cardId: string }>;
}): Promise<Metadata> {
  const { cardId } = await params;
  const card = findCard(cardId);
  if (!card) {
    return { title: "找不到塔羅牌典" };
  }

  const canonical = `${SITE_URL}/tarot-app/cards/${card.id}`;
  const yesNo = getTarotYesNoTiming(card.id);
  const decan = getDecanByCardId(card.id);
  const title = `${card.name}塔羅牌義・正逆位解析`;
  const description = `${card.name}（${card.suitLabel} · ${card.element}元素 · ${card.astro}）正位關鍵字：${card.uprightKeywords.join("、")}；逆位關鍵字：${card.reversedKeywords.join("、")}。${yesNo ? `正位是非傾向「${TAROT_YES_NO_LABEL[yesNo.yesNo]}」，時機節奏：${yesNo.timing}。` : ""}${decan ? `對應黃金黎明 ${decan.sign}${decan.degreeRange}《${decan.bookTTitle}》。` : ""}`;

  return {
    title,
    description,
    keywords: [
      card.name,
      `${card.name} 塔羅`,
      `${card.name} 正位`,
      `${card.name} 逆位`,
      `${card.name} 愛情`,
      `${card.name} 事業`,
      card.nameEn,
      "偉特塔羅牌義",
      "玄樞塔羅",
      ...(decan ? [decan.bookTTitle, `${decan.sign}旬度`] : []),
    ],
    alternates: {
      canonical,
      languages: langAlternates(canonical),
    },
    openGraph: {
      type: "article",
      url: canonical,
      siteName: SITE_BRAND,
      locale: "zh_TW",
      title: `${card.name}（${card.nameEn}）完整牌義解析｜GENSHU | TAROT`,
      description,
      images: [
        {
          url: `${SITE_URL}${getTarotArtworkPath(card.id)}`,
          alt: `${card.name} (${card.nameEn}) 1909 偉特塔羅牌面`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${card.name}（${card.nameEn}）塔羅牌義｜GENSHU | TAROT`,
      description,
      images: [`${SITE_URL}${getTarotArtworkPath(card.id)}`],
    },
  };
}

function getRelatedLinks(card: TarotCardDef): TarotCardDef[] {
  if (card.suit !== "major") {
    return TAROT_78_DECK.filter(
      (c) => c.suit !== "major" && c.number === card.number && c.id !== card.id
    ).slice(0, 3);
  }
  const majors = TAROT_78_DECK.filter((c) => c.suit === "major");
  const idx = majors.findIndex((c) => c.id === card.id);
  const picks: TarotCardDef[] = [];
  if (idx > 0) picks.push(majors[idx - 1]);
  if (idx >= 0 && idx < majors.length - 1) picks.push(majors[idx + 1]);
  const sameEl = majors.find(
    (c) => c.id !== card.id && !picks.some((p) => p.id === c.id) && c.element === card.element
  );
  if (sameEl) picks.push(sameEl);
  return picks.slice(0, 3);
}

export default async function TarotCardEncyclopediaPage({
  params,
}: {
  params: Promise<{ cardId: string }>;
}) {
  const { cardId } = await params;
  const card = findCard(cardId);
  if (!card) notFound();

  const yesNo = getTarotYesNoTiming(card.id);
  const courtPip = lookupTarotCourtPipRelation(card.id);
  const practice = getTarotPracticeGuide(card.id);
  const decan = getDecanByCardId(card.id);
  const esoteric = getTarotEsotericMeta(card.id, card.suit, card.number, card.element);
  const kabbalah = getCardKabbalahProfile({
    id: card.id,
    suit: card.suit,
    number: card.number,
    element: card.element,
  });
  const visual = getTarotVisualSymbolism(card, false);
  const minorStage = getMinorNumerologyStage(card);
  const related = getRelatedLinks(card);
  const decanSignCard = decan ? findCard(decan.signMajorId) : undefined;
  const decanRulerCard = decan ? findCard(decan.rulerMajorId) : undefined;

  const jsonLd = buildTarotCardJsonLd({
    card,
    yesNoLabel: yesNo ? TAROT_YES_NO_LABEL[yesNo.yesNo] : undefined,
    yesNoReversedLabel: yesNo ? TAROT_YES_NO_LABEL[yesNo.yesNoReversed] : undefined,
    timing: yesNo?.timing,
    shadowPitfall: yesNo?.shadowPitfall,
    affirmation: practice?.affirmation,
    decanTitle: decan ? `${decan.sign} ${decan.degreeRange}・${decan.bookTTitle}` : undefined,
  });

  return (
    <div className="min-h-dvh bg-[var(--bg-page)] text-[var(--text-main)] flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PublicSiteMasthead currentPath="/tarot-app" />

      <main id="main-content" className="flex-1">
      {/* Quick Return & Draw Subbar */}
      <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-card)]/60">
        <div className="max-w-6xl mx-auto min-h-[48px] py-1.5 px-4 sm:px-6 flex items-center justify-between gap-3">
          <Link
            href="/tarot-app?tab=atlas"
            className="inline-flex items-center gap-1.5 px-3 h-10 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] text-[13px] font-medium text-[var(--text-main)] hover:border-[var(--accent-starlight)] transition-colors touch-manipulation shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            返回牌典查詢
          </Link>

          <span className="hidden sm:inline text-[13px] font-serif-editorial font-medium text-[var(--text-muted)] truncate">
            {card.roman} · {card.name}
          </span>

          <Link
            href="/tarot-app?tab=divination"
            className="inline-flex items-center gap-1.5 px-3.5 h-10 rounded-xl bg-[#284664] text-[#f7f2e8] border border-[#dfc79a]/50 text-[12.5px] font-medium hover:bg-[#315477] transition-colors touch-manipulation shrink-0"
          >
            <Layers className="w-3.5 h-3.5" />
            前往抽牌
          </Link>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 sm:py-7 space-y-5">
        {/* Compact Breadcrumb */}
        <nav
          aria-label="麵包屑導覽"
          className="flex flex-wrap items-center gap-1.5 text-[12.5px] text-[var(--text-muted)]"
        >
          <Link href="/home" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] transition-colors">
            GENSHU · 玄樞
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/tarot-app?tab=atlas" className="inline-flex min-h-[40px] items-center hover:text-[var(--text-main)] transition-colors">
            玄樞塔羅牌典
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[var(--text-main)] font-medium">{card.name}</span>
        </nav>

        {/* Hero Section */}
        <article className="surface-card rounded-2xl p-4 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row gap-6 lg:gap-8 items-center sm:items-start">
            <div className="w-[200px] sm:w-[230px] lg:w-[250px] lg:sticky lg:top-20 shrink-0 rounded-xl overflow-hidden bg-[#0e0d0b] border border-[var(--border-subtle)]">
              <img
                src={getTarotArtworkPath(card.id)}
                alt={`${card.name} (${card.nameEn}) 1909 偉特塔羅牌面`}
                className="w-full aspect-[100/171] object-cover bg-[#0e0d0b]"
              />
            </div>

            <div className="flex-1 space-y-4 min-w-0">
              <div>
                <p className="text-[12px] uppercase tracking-[0.2em] text-[var(--accent-starlight)] font-medium">
                  {card.suitLabel} · {card.roman}
                </p>
                <h1 className="text-[28px] sm:text-[32px] font-serif-editorial font-bold text-[var(--text-main)] mt-1 leading-snug">
                  {card.name}（{card.nameEn}）塔羅牌義詳解
                </h1>
              </div>

              <div className="grid grid-cols-2 gap-px rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--border-subtle)] text-[13px]">
                <div className="bg-[var(--bg-reading-well)] px-3.5 py-2.5">
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">元素屬性</div>
                  <div className="font-semibold text-[var(--text-main)] mt-0.5">{card.element}元素</div>
                </div>
                <div className="bg-[var(--bg-reading-well)] px-3.5 py-2.5">
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">占星對應</div>
                  <div className="font-semibold text-[var(--text-main)] mt-0.5">{card.astro}</div>
                </div>
                <div className="bg-[var(--bg-reading-well)] px-3.5 py-2.5">
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">黃金黎明頭銜</div>
                  <div className="font-medium text-[var(--text-main)] mt-0.5">
                    {esoteric?.goldenDawnTitle || card.suitLabel}
                  </div>
                </div>
                <div className="bg-[var(--bg-reading-well)] px-3.5 py-2.5">
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">卡巴拉脈絡</div>
                  <div className="font-medium text-[var(--text-main)] mt-0.5">
                    {kabbalah ? `${kabbalah.world.zhName} · ${kabbalah.pillarLabel}` : card.roman}
                  </div>
                </div>
              </div>

              {card.classicalEssence && (
                <blockquote className="border-l-[3px] border-l-[#b04038] pl-4 py-1 font-serif-editorial text-[15.5px] leading-[1.85] text-[var(--text-main)]">
                  {card.classicalEssence}
                </blockquote>
              )}

              {yesNo && (
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] p-3.5 space-y-2 text-[13px]">
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">正位是非傾向</div>
                      <div className="font-semibold text-[var(--accent-jade)] mt-0.5">
                        {TAROT_YES_NO_LABEL[yesNo.yesNo]}
                      </div>
                    </div>
                    <div>
                      <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">逆位是非傾向</div>
                      <div className="font-semibold text-[var(--accent-cinnabar)] mt-0.5">
                        {TAROT_YES_NO_LABEL[yesNo.yesNoReversed]}
                      </div>
                    </div>
                    <div>
                      <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">時機節奏</div>
                      <div className="font-semibold text-[var(--text-main)] mt-0.5">{yesNo.timing}</div>
                    </div>
                  </div>
                  <p className="pt-2 border-t border-[var(--border-subtle)] text-[var(--text-secondary)] leading-relaxed">
                    <strong className="text-[var(--accent-cinnabar)]">盲點提醒：</strong>
                    {yesNo.shadowPitfall}
                  </p>
                  <ClassicalProseBlock
                    canon={yesNo.waiteMotif}
                    citation="《塔羅圖鑰》（1911）"
                    bridge={yesNo.timingNuance}
                    action={yesNo.uprightCounsel}
                    collapsibleCanon
                  />
                </div>
              )}
              {courtPip && (
                <ClassicalProseBlock
                  canon={courtPip.relationGuidance}
                  citation={courtPip.citation}
                  bridge={yesNo?.reversedCounsel}
                  action={courtPip.relationGuidance}
                />
              )}
            </div>
          </div>

          {/* Upright & Reversed */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] p-5 space-y-3">
              <h2 className="text-[16px] font-serif-editorial font-semibold text-[var(--accent-jade)]">
                正位核心牌義
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {card.uprightKeywords.map((kw) => (
                  <span
                    key={kw}
                    className="px-2.5 py-0.5 rounded-md bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[12.5px] font-medium"
                  >
                    {kw}
                  </span>
                ))}
              </div>
              <p className="text-[14.5px] leading-[1.85] text-[var(--text-secondary)]">
                {card.uprightMeaning}
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] p-5 space-y-3">
              <h2 className="text-[16px] font-serif-editorial font-semibold text-[var(--accent-cinnabar)]">
                逆位提醒與調整
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {card.reversedKeywords.map((kw) => (
                  <span
                    key={kw}
                    className="px-2.5 py-0.5 rounded-md bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[12.5px] font-medium"
                  >
                    {kw}
                  </span>
                ))}
              </div>
              <p className="text-[14.5px] leading-[1.85] text-[var(--text-secondary)]">
                {card.reversedMeaning}
              </p>
              {yesNo?.reversedCounsel && (
                <p className="text-[13px] leading-[1.8] text-[var(--text-secondary)]">
                  {yesNo.reversedCounsel}
                </p>
              )}
            </div>
          </section>

          {/* Love & Career */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] p-5 space-y-2">
              <h2 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
                情感與關係指引
              </h2>
              <p className="text-[14.5px] leading-[1.85] text-[var(--text-secondary)]">
                {card.loveAdvice}
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] p-5 space-y-2">
              <h2 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
                事業與現實行動
              </h2>
              <p className="text-[14.5px] leading-[1.85] text-[var(--text-secondary)]">
                {card.careerWealthAdvice}
              </p>
            </div>
          </section>

          {/* Practice Guide & Shadow Work */}
          {practice && (
            <section className="rounded-2xl border border-[#dfc79a]/40 bg-[var(--bg-reading-well)] p-5 space-y-3.5">
              <h2 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
                每日肯定語、行動建議與陰影覺察
              </h2>
              <blockquote className="border-l-[3px] border-l-[#dfc79a] pl-3.5 font-serif-editorial text-[15px] leading-[1.85] text-[var(--text-main)]">
                「{practice.affirmation}」
              </blockquote>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[13.5px] leading-[1.75] text-[var(--text-secondary)]">
                <div className="rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] p-3.5">
                  <div className="font-semibold text-[var(--accent-jade)] mb-1">正位落地行動</div>
                  <p>{practice.uprightAction}</p>
                </div>
                <div className="rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] p-3.5">
                  <div className="font-semibold text-[var(--accent-cinnabar)] mb-1">逆位修復微調</div>
                  <p>{practice.reversedRepair}</p>
                </div>
              </div>
              <p className="text-[13.5px] leading-[1.75] text-[var(--text-secondary)]">
                <strong className="text-[var(--text-main)]">陰影覺察提問：</strong>
                {practice.shadowQuestion}
              </p>
            </section>
          )}

          {/* Golden Dawn 36 Decan Lineage */}
          {decan && (
            <section className="rounded-2xl border border-[#284664]/35 bg-[var(--bg-reading-well)] p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
                  黃金黎明 36 旬度脈絡 · {decan.bookTTitle}
                </h2>
                <span className="text-[12px] font-mono text-[var(--accent-starlight)]">
                  {decan.sign} {decan.degreeRange} · {decan.dateRange}
                </span>
              </div>
              <p className="text-[14px] leading-[1.8] text-[var(--text-secondary)]">
                Book T 頭銜：{decan.bookTTitleEn}｜迦勒底守護星：{decan.ruler}。{decan.essence}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {decanSignCard && (
                  <Link
                    href={`/tarot-app/cards/${decanSignCard.id}`}
                    className="px-3 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] text-[12.5px] hover:border-[var(--accent-starlight)] transition-colors"
                  >
                    星座大牌：{decanSignCard.name}
                  </Link>
                )}
                {decanRulerCard && (
                  <Link
                    href={`/tarot-app/cards/${decanRulerCard.id}`}
                    className="px-3 py-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] text-[12.5px] hover:border-[var(--accent-starlight)] transition-colors"
                  >
                    主星大牌：{decanRulerCard.name}
                  </Link>
                )}
              </div>
            </section>
          )}

          {/* Symbolism & Numerology */}
          {(visual || minorStage) && (
            <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] p-5 space-y-2.5 text-[14px] leading-[1.8] text-[var(--text-secondary)]">
              <h2 className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)]">
                1909 偉特牌面象徵與數字階段
              </h2>
              {visual && (
                <p>
                  <strong className="text-[var(--accent-starlight)]">榮格原型（{visual.jungianArchetype}）：</strong>
                  {visual.palette}
                </p>
              )}
              {minorStage && (
                <p>
                  <strong className="text-[var(--accent-gold)]">數字階段（{minorStage.stageTitle}）：</strong>
                  {minorStage.lifecycleNote}
                </p>
              )}
            </section>
          )}

          {/* Related Cards Internal Link Web */}
          {related.length > 0 && (
            <section className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
              <h2 className="text-[15px] font-serif-editorial font-semibold text-[var(--text-main)]">
                延伸閱讀與相關牌面
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {related.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/tarot-app/cards/${rel.id}`}
                    className="flex items-center gap-3 p-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] hover:border-[var(--accent-starlight)] transition-colors"
                  >
                    <img
                      src={getTarotArtworkPath(rel.id)}
                      alt={rel.name}
                      className="w-11 aspect-[100/171] rounded-md object-cover bg-[#0e0d0b] shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-semibold text-[var(--text-main)] truncate">
                        {rel.name}
                      </div>
                      <div className="text-[11.5px] text-[var(--text-muted)] truncate">
                        {rel.suitLabel} · {rel.element}元素
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>

        {/* Bottom Quick Return Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <Link
            href="/tarot-app?tab=atlas"
            className="inline-flex items-center gap-1.5 px-4 h-10 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] text-[13px] font-medium text-[var(--text-main)] hover:border-[var(--accent-starlight)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            返回 78 張牌典總覽
          </Link>
          <Link
            href="/tarot-app?tab=divination"
            className="inline-flex items-center gap-1.5 px-4 h-10 rounded-xl bg-[#284664] text-[#f7f2e8] border border-[#dfc79a]/50 text-[13px] font-medium hover:bg-[#315477] transition-colors"
          >
            <Layers className="w-3.5 h-3.5" />
            前往玄樞塔羅抽牌
          </Link>
        </div>
      </div>
      </main>
      <PublicSiteFooter maxWidthClass="max-w-5xl" />
    </div>
  );
}
