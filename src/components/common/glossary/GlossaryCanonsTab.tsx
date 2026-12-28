"use client";

import React, { useMemo, useState } from "react";
import type { KbCanonBookKey, KbCanonBookPayloads } from "@/lib/kbApiTypes";

type CanonLineage = "全部" | "八字命學" | "紫微斗數" | "術數易占" | "風水堪輿" | "西洋・吠陀・卡巴拉";

interface CanonBookMeta {
  key: KbCanonBookKey;
  label: string;
  lineage: Exclude<CanonLineage, "全部">;
  era: string;
  countLabel: string;
}

const CANON_BOOKS_META: readonly CanonBookMeta[] = [
  { key: "qiongtong", label: "《窮通寶鑑》120調候", lineage: "八字命學", era: "明清・余春台編訂", countLabel: "120 條調候" },
  { key: "sanming", label: "《三命通會》120論日時", lineage: "八字命學", era: "明・萬民英", countLabel: "120 條論日時" },
  { key: "ditiansui", label: "《滴天髓》10干", lineage: "八字命學", era: "明清・任鐵樵闡微", countLabel: "10 天干總論" },
  { key: "shensha56", label: "《三命通會》56大神煞", lineage: "八字命學", era: "明・萬民英", countLabel: "56 尊神煞" },
  { key: "ziwei36", label: "《紫微全書》36古賦", lineage: "紫微斗數", era: "明・羅洪先輯", countLabel: "36 條古賦" },
  { key: "ziwei_sihua48", label: "北派飛星四化48象", lineage: "紫微斗數", era: "北派飛星・欽天四化", countLabel: "48 象飛化" },
  { key: "qimen81", label: "《奇門統宗》81格", lineage: "術數易占", era: "明清・時家轉盤", countLabel: "81 組剋應格" },
  { key: "daliuren", label: "《大六壬指南》21條", lineage: "術數易占", era: "清・陳公獻", countLabel: "12 天將＋9 宗門" },
  { key: "zengshan", label: "《增刪卜易》16法", lineage: "術數易占", era: "清・野鶴老人", countLabel: "16 條京房六爻" },
  { key: "xuankong_p9", label: "九運玄空飛星24山", lineage: "風水堪輿", era: "清・沈竹礽《沈氏玄空學》", countLabel: "24 山向＋45 雙星" },
  { key: "decans_stars", label: "占星36旬度＆15恆星", lineage: "西洋・吠陀・卡巴拉", era: "希臘古典・赫密士傳統", countLabel: "36 旬度＋15 恆星" },
  { key: "kabbalah32", label: "卡巴拉生命之樹32路徑", lineage: "西洋・吠陀・卡巴拉", era: "《Sefer Yetzirah》《Liber 777》", countLabel: "10 質點＋22 路徑" },
  { key: "vedic9", label: "吠陀9星120年大運", lineage: "西洋・吠陀・卡巴拉", era: "《Brihat Parashara Hora Shastra》", countLabel: "9 曜大運體系" },
  { key: "genekeys", label: "基因天命64閘門", lineage: "西洋・吠陀・卡巴拉", era: "現代易經頻譜學", countLabel: "64 陰影／天賦／悉地" },
];

const CANON_LINEAGES: readonly CanonLineage[] = [
  "全部",
  "八字命學",
  "紫微斗數",
  "術數易占",
  "風水堪輿",
  "西洋・吠陀・卡巴拉",
];

export function GlossaryCanonsTab({
  canonBook,
  onSelectCanonBook,
  canonBooksData,
  query,
  sectionLoading,
  sectionError,
}: {
  canonBook: KbCanonBookKey;
  onSelectCanonBook: (book: KbCanonBookKey) => void;
  canonBooksData: Partial<KbCanonBookPayloads>;
  query: string;
  sectionLoading: boolean;
  sectionError: string | null;
}) {
  const [lineage, setLineage] = useState<CanonLineage>("全部");
  const q = query.trim().toLowerCase();

  const visibleBooks = useMemo(
    () =>
      lineage === "全部"
        ? CANON_BOOKS_META
        : CANON_BOOKS_META.filter((b) => b.lineage === lineage),
    [lineage]
  );

  const activeBookMeta = useMemo(
    () => CANON_BOOKS_META.find((b) => b.key === canonBook) ?? CANON_BOOKS_META[0],
    [canonBook]
  );

  const handleSelectLineage = (next: CanonLineage) => {
    setLineage(next);
    if (next !== "全部") {
      const inLineage = CANON_BOOKS_META.filter((b) => b.lineage === next);
      if (inLineage.length > 0 && !inLineage.some((b) => b.key === canonBook)) {
        onSelectCanonBook(inLineage[0].key);
      }
    }
  };

  return (
    <div className="space-y-3.5 text-xs">
      {/* Lineage Filter Bar */}
      <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="典籍脈絡篩選">
        {CANON_LINEAGES.map((ln) => {
          const cnt =
            ln === "全部"
              ? CANON_BOOKS_META.length
              : CANON_BOOKS_META.filter((b) => b.lineage === ln).length;
          return (
            <button
              key={ln}
              type="button"
              aria-pressed={lineage === ln}
              onClick={() => handleSelectLineage(ln)}
              className={`min-h-[40px] px-3 py-1 rounded-full text-xs font-medium cursor-pointer touch-manipulation transition-colors ${
                lineage === ln
                  ? "btn-imperial"
                  : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              {ln} ({cnt})
            </button>
          );
        })}
      </div>

      {/* Canon Books Selector Grid */}
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="原典書目選擇">
        {visibleBooks.map((book) => (
          <button
            key={book.key}
            type="button"
            aria-pressed={canonBook === book.key}
            onClick={() => onSelectCanonBook(book.key)}
            className={`min-h-[40px] px-3 py-1.5 rounded-lg font-medium cursor-pointer touch-manipulation transition-all border ${
              canonBook === book.key
                ? "pill-gold border-[var(--accent-gold)]"
                : "surface-elevated border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            {book.label}
          </button>
        ))}
      </div>

      {/* Active Book Archival Header */}
      <div className="surface-elevated rounded-lg px-3.5 py-2.5 border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span className="font-serif-editorial font-medium text-sm text-[var(--text-main)]">
            {activeBookMeta.label}
          </span>
          <span className="text-xs px-2 py-0.5 rounded-full pill-indigo font-medium">
            {activeBookMeta.lineage}
          </span>
          <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
            {activeBookMeta.era}
          </span>
        </div>
        <span className="text-xs font-mono tabular-nums tone-gold font-medium">
          收錄 {activeBookMeta.countLabel}
          {q ? ` · 篩選「${query.trim()}」` : ""}
        </span>
      </div>

      {!sectionLoading && !sectionError && (() => {
        if (canonBook === "qiongtong") {
          const bookData = canonBooksData.qiongtong;
          if (!bookData) return null;
          const rows = bookData.rows.filter(
            (r) => !q || r.key.includes(q) || r.classicalQuote.includes(q) || r.priorityStems.join("").includes(q),
          );
          return (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {rows.map((r) => (
                <div key={r.key} className="surface-card rounded-lg p-3 border border-[var(--border-subtle)] space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif-editorial font-medium tone-cinnabar">
                      {r.dayMaster}生{r.monthBranch}月（{r.season}令）
                    </span>
                    <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded pill-gold font-medium">
                      優先：{r.priorityStems.join("・")}
                    </span>
                  </div>
                  <p className="italic text-[var(--text-main)]">「{r.classicalQuote}」</p>
                  <p className="text-xs text-[var(--text-muted)]">{r.climateDiagnosis} · {r.tabooNote}</p>
                </div>
              ))}
            </div>
          );
        }
        if (canonBook === "sanming") {
          const bookData = canonBooksData.sanming;
          if (!bookData) return null;
          const rows = bookData.rows.filter(
            (r) => !q || r.key.includes(q) || r.classicalPattern.includes(q) || r.classicalQuote.includes(q),
          );
          return (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {rows.map((r) => (
                <div key={r.key} className="surface-card rounded-lg p-3 border border-[var(--border-subtle)] space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif-editorial font-medium tone-gold">
                      {r.dayStem}日{r.hourBranch}時 · {r.classicalPattern}
                    </span>
                    <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded pill-jade font-medium">{r.tier}</span>
                  </div>
                  <p className="italic text-[var(--text-main)]">「{r.classicalQuote}」</p>
                  <p className="text-xs text-[var(--text-muted)]">{r.lateLifeSummary}</p>
                </div>
              ))}
            </div>
          );
        }
        if (canonBook === "ditiansui") {
          const bookData = canonBooksData.ditiansui;
          if (!bookData) return null;
          return (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {bookData.rows.map((d) => (
                <div key={d.stem} className="surface-card rounded-lg p-3 border border-[var(--border-subtle)] space-y-1.5">
                  <div className="font-serif-editorial font-medium tone-indigo">
                    {d.stem}{d.element}（{d.yinYang}）· {d.title}
                  </div>
                  <p className="italic text-[var(--text-main)]">「{d.originalVerse}」</p>
                  <p className="text-[length:var(--type-meta)] text-[var(--text-muted)]">{d.modernTrait} ▸ {d.careerTalent}</p>
                </div>
              ))}
            </div>
          );
        }
        if (canonBook === "ziwei36") {
          const bookData = canonBooksData.ziwei36;
          if (!bookData) return null;
          const rows = bookData.rows.filter(
            (r) => !q || r.name.includes(q) || r.originalVerse.includes(q) || r.category.includes(q),
          );
          return (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {rows.map((r) => (
                <div key={r.id} className="surface-card rounded-lg p-3 border border-[var(--border-subtle)] space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif-editorial font-medium text-[var(--text-main)]">{r.name}</span>
                    <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded pill-gold font-medium">{r.category}</span>
                  </div>
                  <p className="italic text-[var(--text-main)]">「{r.originalVerse}」</p>
                  <p className="text-xs text-[var(--text-muted)]">{r.modernAdvice}（{r.sourceBook}）</p>
                </div>
              ))}
            </div>
          );
        }
        if (canonBook === "qimen81") {
          const bookData = canonBooksData.qimen81;
          if (!bookData) return null;
          const rows = bookData.rows.filter(
            (r) => !q || r.key.includes(q) || r.patternName.includes(q) || r.classicalVerse.includes(q),
          );
          return (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {rows.map((r) => (
                <div key={r.key} className="surface-card rounded-lg p-3 border border-[var(--border-subtle)] space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif-editorial font-medium tone-cinnabar">
                      天{r.heavenStem}＋地{r.earthStem} · {r.patternName}
                    </span>
                    <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded pill-indigo font-medium">{r.tier}</span>
                  </div>
                  <p className="italic text-[var(--text-main)]">「{r.classicalVerse}」</p>
                  <p className="text-xs text-[var(--text-muted)]">{r.modernDecision}</p>
                </div>
              ))}
            </div>
          );
        }
        if (canonBook === "daliuren") {
          const bookData = canonBooksData.daliuren;
          if (!bookData) return null;
          return (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {bookData.generals.map((g) => (
                  <div key={g.name} className="surface-card rounded-lg p-3 border border-[var(--border-subtle)] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-serif-editorial font-medium tone-gold">{g.name}（{g.element}）</span>
                      <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded pill-jade font-medium">{g.auspiciousness}</span>
                    </div>
                    <div className="text-xs tone-indigo font-medium">{g.domain}</div>
                    <p className="text-xs text-[var(--text-muted)]">{g.classicalNote} ▸ {g.modernAdvice}</p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {bookData.methods.map((m) => (
                  <div key={m.id} className="surface-elevated rounded-lg p-2.5 space-y-0.5">
                    <div className="font-medium tone-cinnabar">{m.name}</div>
                    <div className="text-xs text-[var(--text-muted)]">{m.modernMeaning}</div>
                  </div>
                ))}
              </div>
            </div>
          );
        }
        if (canonBook === "zengshan") {
          const bookData = canonBooksData.zengshan;
          if (!bookData) return null;
          return (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {bookData.rows.map((r) => (
                <div key={r.id} className="surface-card rounded-lg p-3 border border-[var(--border-subtle)] space-y-1">
                  <div className="font-medium tone-cinnabar">{r.sourceBook} · {r.title}</div>
                  <p className="italic text-[var(--text-main)]">「{r.quote}」</p>
                  <p className="text-xs text-[var(--text-muted)]">{r.plainGuide}</p>
                </div>
              ))}
            </div>
          );
        }
        if (canonBook === "decans_stars") {
          const bookData = canonBooksData.decans_stars;
          if (!bookData) return null;
          return (
            <div className="space-y-3">
              <div className="font-medium tone-gold">✦ 15 顆中世紀《Picatrix》貝赫尼亞皇家恆星</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {bookData.fixedStars.map((s) => (
                  <div key={s.id} className="surface-card rounded-lg p-3 border border-[var(--border-subtle)] space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-[var(--text-main)]">{s.nameZh} ({s.nameEn})</span>
                      <span className="font-mono text-[length:var(--type-meta)] tone-gold">{s.longitudeDeg}°</span>
                    </div>
                    <div className="text-xs tone-cinnabar font-medium">{s.classicalBlessing}</div>
                    <p className="text-xs text-[var(--text-muted)]">{s.modernGuidance}（聖石：{s.picatrixStone}）</p>
                  </div>
                ))}
              </div>
              <div className="font-medium tone-indigo pt-1">✦ 36 黃道十度區間（Decans × 塔羅共振）</div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {bookData.decans.map((d) => (
                  <div key={d.index} className="surface-elevated rounded-lg p-2.5 space-y-0.5">
                    <div className="font-medium">{d.signZh}第{d.decanNum}旬 · {d.titleZh}</div>
                    <div className="text-[length:var(--type-meta)] tone-cinnabar font-medium">{d.chaldeanRulerZh} · {d.tarotCardZh}</div>
                    <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">{d.modernTrait}</div>
                  </div>
                ))}
              </div>
            </div>
          );
        }
        if (canonBook === "vedic9") {
          const bookData = canonBooksData.vedic9;
          if (!bookData) return null;
          return (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {bookData.rows.map((v) => (
                <div key={v.id} className="surface-card rounded-lg p-3 border border-[var(--border-subtle)] space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-serif-editorial font-medium tone-indigo">{v.nameZh} ({v.sanskrit})</span>
                    <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded pill-gold font-medium">{v.years} 年週期</span>
                  </div>
                  <div className="font-medium text-[var(--text-main)]">{v.coreTheme}</div>
                  <p className="text-xs text-[var(--text-muted)]">{v.careerWealth}</p>
                </div>
              ))}
            </div>
          );
        }
        if (canonBook === "shensha56") {
          const bookData = canonBooksData.shensha56;
          if (!bookData) return null;
          const rows = bookData.rows.filter(
            (r) =>
              !q ||
              r.name.includes(q) ||
              r.aliases?.some((a) => a.includes(q)) ||
              r.domain.includes(q) ||
              r.checkRule.includes(q) ||
              r.classicalVerse.includes(q)
          );
          return (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {rows.map((r) => (
                <div key={r.id} className="surface-card rounded-lg p-3 border border-[var(--border-subtle)] space-y-1.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="font-serif-editorial font-medium text-sm tone-cinnabar">{r.name}</span>
                    <div className="flex items-center gap-1">
                      <span className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded font-medium ${r.category === "吉神" ? "pill-jade" : r.category === "煞星磨練" ? "pill-cinnabar" : "pill-indigo"}`}>
                        {r.category} · {r.domain}
                      </span>
                    </div>
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">
                    <strong className="text-[var(--text-main)]">查法：</strong>{r.checkRule}
                  </div>
                  <p className="font-serif-editorial italic text-[length:var(--type-meta)] tone-gold">「{r.classicalVerse}」</p>
                  <p className="text-[length:var(--type-meta)] text-[var(--text-secondary)]">
                    <strong className="tone-jade">逢喜：</strong>{r.whenFavorable}
                  </p>
                  <p className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                    <strong className="tone-cinnabar">化解：</strong>{r.modernRemedy}
                  </p>
                </div>
              ))}
            </div>
          );
        }
        if (canonBook === "ziwei_sihua48") {
          const bookData = canonBooksData.ziwei_sihua48;
          if (!bookData) return null;
          const rows = bookData.rows.filter(
            (r) =>
              !q ||
              r.sihua.includes(q) ||
              r.palace.includes(q) ||
              r.classicalCue.includes(q) ||
              r.plainMeaning.includes(q)
          );
          return (
            <div className="space-y-3">
              <div className="surface-elevated rounded-lg p-3 border border-[var(--border-subtle)] space-y-1.5">
                <div className="font-medium tone-gold text-[length:var(--type-meta)]">十天干四化標準口訣表</div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-xs">
                  {bookData.stems.map((st) => (
                    <div key={st.stem} className="surface-card rounded-lg px-2 py-1.5 border border-[var(--border-subtle)]/70">
                      <div className="font-medium tone-cinnabar">{st.formula}</div>
                      <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                        祿{st.化祿}・權{st.化權}・科{st.化科}・忌{st.化忌}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {rows.map((r) => (
                  <div key={r.id} className="surface-card rounded-lg p-3 border border-[var(--border-subtle)] space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif-editorial font-medium tone-cinnabar">
                        {r.sihua}入{r.palace}
                      </span>
                      <span className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded font-medium ${r.sihua === "化忌" ? "pill-cinnabar" : r.sihua === "化祿" ? "pill-jade" : "pill-gold"}`}>
                        {r.sihua}
                      </span>
                    </div>
                    <div className="text-[length:var(--type-meta)] font-medium tone-gold">{r.classicalCue}</div>
                    <p className="text-[length:var(--type-meta)] text-[var(--text-secondary)]">{r.plainMeaning}</p>
                    <p className="text-xs text-[var(--text-muted)]">▸ {r.actionTip}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        }
        if (canonBook === "kabbalah32") {
          const bookData = canonBooksData.kabbalah32;
          if (!bookData) return null;
          const sephs = bookData.sephiroth.filter(
            (s) => !q || s.zhName.includes(q) || s.name.toLowerCase().includes(q) || s.planetOrElement.includes(q) || s.essence.includes(q)
          );
          const paths = bookData.paths.filter(
            (p) => !q || p.tarotZhName.includes(q) || p.letterName.toLowerCase().includes(q) || p.astroAttribution.includes(q) || p.keyPhrase.includes(q)
          );
          return (
            <div className="space-y-3">
              <div className="font-medium tone-gold text-[length:var(--type-meta)]">十大神聖質點（Sephiroth · {sephs.length}）</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {sephs.map((s) => (
                  <div key={s.id} className="surface-card rounded-lg p-3 border border-[var(--border-subtle)] space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif-editorial font-medium tone-indigo">
                        {s.number}. {s.zhName} {s.name} ({s.hebrew})
                      </span>
                      <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded pill-gold font-medium">{s.planetOrElement}</span>
                    </div>
                    <div className="text-xs text-[var(--text-muted)]">
                      {s.pillarLabel} · 靈魂層次：{s.soulLevel} · 美德：{s.virtue}
                    </div>
                    <p className="text-[length:var(--type-meta)] text-[var(--text-secondary)]">{s.essence}</p>
                  </div>
                ))}
              </div>
              <div className="font-medium tone-gold text-[length:var(--type-meta)] pt-1">二十二條智慧路徑（希伯來字母 × 塔羅大牌 · {paths.length}）</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {paths.map((p) => (
                  <div key={p.pathNumber} className="surface-card rounded-lg p-3 border border-[var(--border-subtle)] space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif-editorial font-medium tone-cinnabar">
                        第 {p.pathNumber} 徑 · {p.tarotRoman} {p.tarotZhName}
                      </span>
                      <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded pill-indigo font-medium">
                        {p.hebrewLetter} {p.letterName} ({p.gematria})
                      </span>
                    </div>
                    <div className="text-xs tone-gold">{p.astroAttribution} · {p.wisdomTitle}</div>
                    <p className="text-[length:var(--type-meta)] text-[var(--text-secondary)]">{p.keyPhrase}</p>
                    <p className="text-xs text-[var(--text-muted)]">▸ {p.affirmation}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        }
        if (canonBook === "xuankong_p9") {
          const bookData = canonBooksData.xuankong_p9;
          if (!bookData) return null;
          const mts = bookData.mountains.filter(
            (m) => !q || m.mountain.includes(q) || m.dir.includes(q) || m.period9Pattern.includes(q) || m.spatialFocus.includes(q)
          );
          const combos = bookData.combos.filter(
            (c) => !q || c.pairKey.includes(q) || c.title.includes(q) || c.plainAdvice.includes(q)
          );
          return (
            <div className="space-y-3">
              <div className="font-medium tone-gold text-[length:var(--type-meta)]">下元離火九運（2024–2043）二十四山向格局（{mts.length}）</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {mts.map((m) => (
                  <div key={m.mountain} className="surface-card rounded-lg p-3 border border-[var(--border-subtle)] space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif-editorial font-medium tone-cinnabar">
                        {m.mountain}山{m.opposite}向（{m.dir}・{m.yuanLong}）
                      </span>
                      <span className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded font-medium ${m.verdictTier === "旺局" ? "pill-jade" : m.verdictTier === "中吉" ? "pill-gold" : "pill-cinnabar"}`}>
                        {m.verdictTier}
                      </span>
                    </div>
                    <div className="text-xs font-medium tone-gold">{m.period9Pattern}</div>
                    <p className="text-[length:var(--type-meta)] text-[var(--text-secondary)]">{m.spatialFocus}</p>
                    <p className="text-xs text-[var(--text-muted)]">▸ {m.remedyNote}</p>
                  </div>
                ))}
              </div>
              <div className="font-medium tone-gold text-[length:var(--type-meta)] pt-1">玄空飛星雙星組合斷訣（{combos.length}）</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {combos.map((c) => (
                  <div key={c.pairKey} className="surface-card rounded-lg p-3 border border-[var(--border-subtle)] space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-[var(--text-main)]">{c.pairKey} · {c.title}</span>
                      <span className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded font-medium ${c.tier === "大吉疊旺" ? "pill-jade" : c.tier === "煞疊須化" ? "pill-cinnabar" : "pill-gold"}`}>
                        {c.tier}
                      </span>
                    </div>
                    <p className="text-[length:var(--type-meta)] text-[var(--text-secondary)]">{c.plainAdvice}</p>
                    <p className="text-xs text-[var(--text-muted)]">▸ {c.remedy}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        }
        const gkBook = canonBooksData.genekeys;
        if (!gkBook) return null;
        const gks = gkBook.rows.filter(
          (g) => !q || String(g.gate) === q || g.hexagramZh.includes(q) || g.giftZh.toLowerCase().includes(q) || g.shadowZh.toLowerCase().includes(q),
        );
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {gks.map((g) => (
              <div key={g.gate} className="surface-card rounded-lg p-3 border border-[var(--border-subtle)] space-y-1">
                <div className="font-medium tone-jade">
                  第 {g.gate} 閘門（{g.hexagramZh}卦）：{g.shadowZh.split("（")[0]} → {g.giftZh.split("（")[0]} → {g.siddhiZh.split("（")[0]}
                </div>
                <p className="text-xs text-[var(--text-muted)]">{g.upgradePractice}</p>
              </div>
            ))}
          </div>
        );
      })()}
    </div>
  );
}
