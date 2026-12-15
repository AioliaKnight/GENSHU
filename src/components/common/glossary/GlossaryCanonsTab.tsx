"use client";

import React from "react";
import type { KbCanonBookKey, KbCanonBookPayloads } from "@/lib/kbApiTypes";

const CANON_BOOK_TABS: readonly [KbCanonBookKey, string][] = [
  ["qiongtong", "《窮通寶鑑》120調候"],
  ["sanming", "《三命通會》120論日時"],
  ["ditiansui", "《滴天髓》10干"],
  ["ziwei36", "《紫微全書》36古賦"],
  ["qimen81", "《奇門統宗》81格"],
  ["daliuren", "《大六壬指南》21條"],
  ["zengshan", "《增刪卜易》16法"],
  ["decans_stars", "占星36旬度＆15恆星"],
  ["shensha56", "《三命通會》56大神煞"],
  ["ziwei_sihua48", "北派飛星四化48象"],
  ["kabbalah32", "卡巴拉生命之樹32路徑"],
  ["xuankong_p9", "九運玄空飛星24山"],
  ["vedic9", "吠陀9星120年大運"],
  ["genekeys", "基因天命64閘門"],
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
  const q = query.trim().toLowerCase();

  return (
    <div className="space-y-3.5 text-xs">
      <div className="flex flex-wrap gap-1.5">
        {CANON_BOOK_TABS.map(([bk, lbl]) => (
          <button
            key={bk}
            type="button"
            onClick={() => onSelectCanonBook(bk)}
            className={`px-2.5 py-1.5 rounded-xl font-bold cursor-pointer transition-all border ${
              canonBook === bk
                ? "pill-gold border-[var(--accent-gold)] "
                : "surface-elevated border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            {lbl}
          </button>
        ))}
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
                <div key={r.key} className="surface-card rounded-xl p-3 border border-[var(--border-subtle)] space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif-editorial font-bold tone-cinnabar">
                      {r.dayMaster}生{r.monthBranch}月（{r.season}令）
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded pill-gold font-bold">
                      優先：{r.priorityStems.join("・")}
                    </span>
                  </div>
                  <p className="italic text-[var(--text-main)]">「{r.classicalQuote}」</p>
                  <p className="text-[10.5px] text-[var(--text-muted)]">{r.climateDiagnosis} · {r.tabooNote}</p>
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
                <div key={r.key} className="surface-card rounded-xl p-3 border border-[var(--border-subtle)] space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif-editorial font-bold tone-gold">
                      {r.dayStem}日{r.hourBranch}時 · {r.classicalPattern}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded pill-jade font-bold">{r.tier}</span>
                  </div>
                  <p className="italic text-[var(--text-main)]">「{r.classicalQuote}」</p>
                  <p className="text-[10.5px] text-[var(--text-muted)]">{r.lateLifeSummary}</p>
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
                <div key={d.stem} className="surface-card rounded-xl p-3 border border-[var(--border-subtle)] space-y-1.5">
                  <div className="font-serif-editorial font-bold tone-indigo">
                    {d.stem}{d.element}（{d.yinYang}）· {d.title}
                  </div>
                  <p className="italic text-[var(--text-main)]">「{d.originalVerse}」</p>
                  <p className="text-[11px] text-[var(--text-muted)]">{d.modernTrait} ▸ {d.careerTalent}</p>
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
                <div key={r.id} className="surface-card rounded-xl p-3 border border-[var(--border-subtle)] space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif-editorial font-bold text-[var(--text-main)]">{r.name}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded pill-gold font-bold">{r.category}</span>
                  </div>
                  <p className="italic text-[var(--text-main)]">「{r.originalVerse}」</p>
                  <p className="text-[10.5px] text-[var(--text-muted)]">{r.modernAdvice}（{r.sourceBook}）</p>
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
                <div key={r.key} className="surface-card rounded-xl p-3 border border-[var(--border-subtle)] space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif-editorial font-bold tone-cinnabar">
                      天{r.heavenStem}＋地{r.earthStem} · {r.patternName}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded pill-indigo font-bold">{r.tier}</span>
                  </div>
                  <p className="italic text-[var(--text-main)]">「{r.classicalVerse}」</p>
                  <p className="text-[10.5px] text-[var(--text-muted)]">{r.modernDecision}</p>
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
                  <div key={g.name} className="surface-card rounded-xl p-3 border border-[var(--border-subtle)] space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-serif-editorial font-bold tone-gold">{g.name}（{g.element}）</span>
                      <span className="text-[10px] px-2 py-0.5 rounded pill-jade font-bold">{g.auspiciousness}</span>
                    </div>
                    <div className="text-[10.5px] tone-indigo font-semibold">{g.domain}</div>
                    <p className="text-[10.5px] text-[var(--text-muted)]">{g.classicalNote} ▸ {g.modernAdvice}</p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {bookData.methods.map((m) => (
                  <div key={m.id} className="surface-elevated rounded-xl p-2.5 space-y-0.5">
                    <div className="font-bold tone-cinnabar">{m.name}</div>
                    <div className="text-[10.5px] text-[var(--text-muted)]">{m.modernMeaning}</div>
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
                <div key={r.id} className="surface-card rounded-xl p-3 border border-[var(--border-subtle)] space-y-1">
                  <div className="font-bold tone-cinnabar">{r.sourceBook} · {r.title}</div>
                  <p className="italic text-[var(--text-main)]">「{r.quote}」</p>
                  <p className="text-[10.5px] text-[var(--text-muted)]">{r.plainGuide}</p>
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
              <div className="font-bold tone-gold">✦ 15 顆中世紀《Picatrix》貝赫尼亞皇家恆星</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {bookData.fixedStars.map((s) => (
                  <div key={s.id} className="surface-card rounded-xl p-3 border border-[var(--border-subtle)] space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[var(--text-main)]">{s.nameZh} ({s.nameEn})</span>
                      <span className="font-mono text-[10px] tone-gold">{s.longitudeDeg}°</span>
                    </div>
                    <div className="text-[10.5px] tone-cinnabar font-semibold">{s.classicalBlessing}</div>
                    <p className="text-[10.5px] text-[var(--text-muted)]">{s.modernGuidance}（聖石：{s.picatrixStone}）</p>
                  </div>
                ))}
              </div>
              <div className="font-bold tone-indigo pt-1">✦ 36 黃道十度區間（Decans × 塔羅共振）</div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {bookData.decans.map((d) => (
                  <div key={d.index} className="surface-elevated rounded-xl p-2.5 space-y-0.5">
                    <div className="font-bold">{d.signZh}第{d.decanNum}旬 · {d.titleZh}</div>
                    <div className="text-[10px] tone-cinnabar font-semibold">{d.chaldeanRulerZh} · {d.tarotCardZh}</div>
                    <div className="text-[10px] text-[var(--text-muted)]">{d.modernTrait}</div>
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
                <div key={v.id} className="surface-card rounded-xl p-3 border border-[var(--border-subtle)] space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-serif-editorial font-bold tone-indigo">{v.nameZh} ({v.sanskrit})</span>
                    <span className="text-[10px] px-2 py-0.5 rounded pill-gold font-bold">{v.years} 年週期</span>
                  </div>
                  <div className="font-semibold text-[var(--text-main)]">{v.coreTheme}</div>
                  <p className="text-[10.5px] text-[var(--text-muted)]">{v.careerWealth}</p>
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
                <div key={r.id} className="surface-card rounded-xl p-3 border border-[var(--border-subtle)] space-y-1.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="font-serif-editorial font-bold text-sm tone-cinnabar">{r.name}</span>
                    <div className="flex items-center gap-1">
                      <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${r.category === "吉神" ? "pill-jade" : r.category === "煞星磨練" ? "pill-cinnabar" : "pill-indigo"}`}>
                        {r.category} · {r.domain}
                      </span>
                    </div>
                  </div>
                  <div className="text-[10.5px] text-[var(--text-muted)]">
                    <strong className="text-[var(--text-main)]">查法：</strong>{r.checkRule}
                  </div>
                  <p className="font-serif-editorial italic text-[11px] tone-gold">「{r.classicalVerse}」</p>
                  <p className="text-[11px] text-[var(--text-secondary)]">
                    <strong className="tone-jade">逢喜：</strong>{r.whenFavorable}
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)]">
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
              <div className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] space-y-1.5">
                <div className="font-bold tone-gold text-[11px]">十天干四化標準口訣表</div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-[10.5px]">
                  {bookData.stems.map((st) => (
                    <div key={st.stem} className="surface-card rounded-lg px-2 py-1.5 border border-[var(--border-subtle)]/70">
                      <div className="font-bold tone-cinnabar">{st.formula}</div>
                      <div className="text-[10px] text-[var(--text-muted)]">
                        祿{st.化祿}・權{st.化權}・科{st.化科}・忌{st.化忌}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {rows.map((r) => (
                  <div key={r.id} className="surface-card rounded-xl p-3 border border-[var(--border-subtle)] space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif-editorial font-bold tone-cinnabar">
                        {r.sihua}入{r.palace}
                      </span>
                      <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${r.sihua === "化忌" ? "pill-cinnabar" : r.sihua === "化祿" ? "pill-jade" : "pill-gold"}`}>
                        {r.sihua}
                      </span>
                    </div>
                    <div className="text-[11px] font-semibold tone-gold">{r.classicalCue}</div>
                    <p className="text-[11px] text-[var(--text-secondary)]">{r.plainMeaning}</p>
                    <p className="text-[10.5px] text-[var(--text-muted)]">▸ {r.actionTip}</p>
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
              <div className="font-bold tone-gold text-[11px]">十大神聖質點（Sephiroth · {sephs.length}）</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {sephs.map((s) => (
                  <div key={s.id} className="surface-card rounded-xl p-3 border border-[var(--border-subtle)] space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif-editorial font-bold tone-indigo">
                        {s.number}. {s.zhName} {s.name} ({s.hebrew})
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded pill-gold font-bold">{s.planetOrElement}</span>
                    </div>
                    <div className="text-[10.5px] text-[var(--text-muted)]">
                      {s.pillarLabel} · 靈魂層次：{s.soulLevel} · 美德：{s.virtue}
                    </div>
                    <p className="text-[11px] text-[var(--text-secondary)]">{s.essence}</p>
                  </div>
                ))}
              </div>
              <div className="font-bold tone-gold text-[11px] pt-1">二十二條智慧路徑（希伯來字母 × 塔羅大牌 · {paths.length}）</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {paths.map((p) => (
                  <div key={p.pathNumber} className="surface-card rounded-xl p-3 border border-[var(--border-subtle)] space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif-editorial font-bold tone-cinnabar">
                        第 {p.pathNumber} 徑 · {p.tarotRoman} {p.tarotZhName}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded pill-indigo font-bold">
                        {p.hebrewLetter} {p.letterName} ({p.gematria})
                      </span>
                    </div>
                    <div className="text-[10.5px] tone-gold">{p.astroAttribution} · {p.wisdomTitle}</div>
                    <p className="text-[11px] text-[var(--text-secondary)]">{p.keyPhrase}</p>
                    <p className="text-[10.5px] text-[var(--text-muted)]">▸ {p.affirmation}</p>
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
              <div className="font-bold tone-gold text-[11px]">下元離火九運（2024–2043）二十四山向格局（{mts.length}）</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {mts.map((m) => (
                  <div key={m.mountain} className="surface-card rounded-xl p-3 border border-[var(--border-subtle)] space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif-editorial font-bold tone-cinnabar">
                        {m.mountain}山{m.opposite}向（{m.dir}・{m.yuanLong}）
                      </span>
                      <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${m.verdictTier === "旺局" ? "pill-jade" : m.verdictTier === "中吉" ? "pill-gold" : "pill-cinnabar"}`}>
                        {m.verdictTier}
                      </span>
                    </div>
                    <div className="text-[10.5px] font-semibold tone-gold">{m.period9Pattern}</div>
                    <p className="text-[11px] text-[var(--text-secondary)]">{m.spatialFocus}</p>
                    <p className="text-[10.5px] text-[var(--text-muted)]">▸ {m.remedyNote}</p>
                  </div>
                ))}
              </div>
              <div className="font-bold tone-gold text-[11px] pt-1">玄空飛星雙星組合斷訣（{combos.length}）</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {combos.map((c) => (
                  <div key={c.pairKey} className="surface-card rounded-xl p-3 border border-[var(--border-subtle)] space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[var(--text-main)]">{c.pairKey} · {c.title}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${c.tier === "大吉疊旺" ? "pill-jade" : c.tier === "煞疊須化" ? "pill-cinnabar" : "pill-gold"}`}>
                        {c.tier}
                      </span>
                    </div>
                    <p className="text-[11px] text-[var(--text-secondary)]">{c.plainAdvice}</p>
                    <p className="text-[10.5px] text-[var(--text-muted)]">▸ {c.remedy}</p>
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
              <div key={g.gate} className="surface-card rounded-xl p-3 border border-[var(--border-subtle)] space-y-1">
                <div className="font-bold tone-jade">
                  第 {g.gate} 閘門（{g.hexagramZh}卦）：{g.shadowZh.split("（")[0]} → {g.giftZh.split("（")[0]} → {g.siddhiZh.split("（")[0]}
                </div>
                <p className="text-[10.5px] text-[var(--text-muted)]">{g.upgradePractice}</p>
              </div>
            ))}
          </div>
        );
      })()}
    </div>
  );
}
