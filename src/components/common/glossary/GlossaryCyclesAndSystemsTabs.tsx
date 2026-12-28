"use client";

import React, { useMemo } from "react";
import type { ZiWeiStarClassic } from "@/lib/data/ziweiStarsDB";
import type { TarotSuit } from "@/lib/data/tarot78DB";
import type { UnifiedTargetTab } from "@/lib/data/unifiedKnowledgeRegistry";
import type {
  KbCyclesPayload,
  KbIchingPayload,
  KbJiaziPayload,
  KbNumHdPayload,
  KbRunes24Payload,
  KbTarot78Payload,
  KbZiweiPayload,
} from "@/lib/kbApiTypes";

export function GlossaryCyclesAndSystemsTabs({
  libTab,
  q,
  cyclesSub,
  numHdSub,
  ziweiTier,
  tarotSuit,
  runeAett,
  cyclesData,
  ziweiData,
  ichingData,
  jiaziData,
  numHdData,
  tarotData,
  runesData,
}: {
  libTab: UnifiedTargetTab;
  q: string;
  cyclesSub: "fengshui" | "mountains24" | "nakshatra27" | "numprof";
  numHdSub: "81num" | "hd36" | "astro12" | "houses12";
  ziweiTier: "全部" | ZiWeiStarClassic["tier"] | "經典格局";
  tarotSuit: "all" | TarotSuit;
  runeAett: string;
  cyclesData: KbCyclesPayload | null;
  ziweiData: KbZiweiPayload | null;
  ichingData: KbIchingPayload | null;
  jiaziData: KbJiaziPayload | null;
  numHdData: KbNumHdPayload | null;
  tarotData: KbTarot78Payload | null;
  runesData: KbRunes24Payload | null;
}) {
  const filteredTarot = useMemo(() => {
    return (tarotData?.deck ?? []).filter((t) => {
      const matchSuit = tarotSuit === "all" || t.suit === tarotSuit;
      const matchQ =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.nameEn.toLowerCase().includes(q) ||
        t.astro.toLowerCase().includes(q) ||
        t.suitLabel.toLowerCase().includes(q) ||
        t.uprightKeywords.some((k) => k.toLowerCase().includes(q)) ||
        t.reversedKeywords.some((k) => k.toLowerCase().includes(q));
      return matchSuit && matchQ;
    });
  }, [tarotData, q, tarotSuit]);

  const filteredRunes = useMemo(() => {
    return (runesData?.runes ?? []).filter((r) => {
      const matchAett = runeAett === "全部" || r.aett === runeAett;
      const matchQ =
        !q ||
        r.nameZh.toLowerCase().includes(q) ||
        r.nameEn.toLowerCase().includes(q) ||
        r.glyph.includes(q) ||
        r.aett.includes(q) ||
        r.oldNorseMeaning.toLowerCase().includes(q) ||
        r.uprightPlain.toLowerCase().includes(q);
      return matchAett && matchQ;
    });
  }, [runesData, q, runeAett]);

  const filteredFlyingStars = useMemo(() => {
    return (cyclesData?.flyingStars ?? []).filter((st) => {
      return (
        !q ||
        st.name.toLowerCase().includes(q) ||
        st.theme.toLowerCase().includes(q) ||
        st.remedy.toLowerCase().includes(q) ||
        st.nature.includes(q)
      );
    });
  }, [cyclesData, q]);

  const filteredKua = useMemo(() => {
    return (cyclesData?.kua ?? []).filter((k) => {
      return !q || k.gua.includes(q) || k.group.includes(q) || k.trait.toLowerCase().includes(q);
    });
  }, [cyclesData, q]);

  const filteredMountains = useMemo(() => {
    return (cyclesData?.mountains ?? []).filter((m) => {
      return (
        !q ||
        `${m.name}山`.includes(q) ||
        m.name.includes(q) ||
        m.dir.includes(q) ||
        m.palace.includes(q) ||
        m.yuanLong.includes(q) ||
        m.plainNote.toLowerCase().includes(q)
      );
    });
  }, [cyclesData, q]);

  const filteredNakshatras = useMemo(() => {
    return (cyclesData?.nakshatras ?? []).filter((nk) => {
      return (
        !q ||
        nk.nameZh.toLowerCase().includes(q) ||
        nk.nameEn.toLowerCase().includes(q) ||
        nk.ruler.toLowerCase().includes(q) ||
        nk.gift.toLowerCase().includes(q) ||
        nk.shadow.toLowerCase().includes(q)
      );
    });
  }, [cyclesData, q]);

  const filteredLifePaths = useMemo(() => {
    return (cyclesData?.lifePaths ?? []).filter((lp) => {
      return !q || String(lp.num) === q || lp.title.toLowerCase().includes(q) || lp.trait.toLowerCase().includes(q);
    });
  }, [cyclesData, q]);

  const filteredProfections = useMemo(() => {
    return (cyclesData?.profections ?? []).filter((pf) => {
      return !q || `${pf.house}宮`.includes(q) || pf.theme.toLowerCase().includes(q) || pf.plain.toLowerCase().includes(q);
    });
  }, [cyclesData, q]);

  const filteredZiweiStars = useMemo(() => {
    if (ziweiTier === "經典格局") return [];
    return (ziweiData?.stars ?? []).filter((st) => {
      const matchTier = ziweiTier === "全部" || st.tier === ziweiTier;
      const matchQ =
        !q ||
        st.name.toLowerCase().includes(q) ||
        st.huaQi.toLowerCase().includes(q) ||
        st.mingTrait.toLowerCase().includes(q) ||
        st.careerWealth.toLowerCase().includes(q);
      return matchTier && matchQ;
    });
  }, [ziweiData, ziweiTier, q]);

  const filteredZiweiPatterns = useMemo(() => {
    if (ziweiTier !== "全部" && ziweiTier !== "經典格局") return [];
    return (ziweiData?.patterns ?? []).filter((pt) => {
      return (
        !q ||
        pt.name.toLowerCase().includes(q) ||
        pt.condition.toLowerCase().includes(q) ||
        pt.meaning.toLowerCase().includes(q)
      );
    });
  }, [ziweiData, ziweiTier, q]);

  const filteredIching = useMemo(() => {
    const gates = ichingData?.gates;
    return (ichingData?.hexagrams ?? []).filter((hx) => {
      const gate = gates?.[hx.kingWen];
      return (
        !q ||
        String(hx.kingWen) === q ||
        hx.name.toLowerCase().includes(q) ||
        hx.guaCi.toLowerCase().includes(q) ||
        hx.plainMeaning.toLowerCase().includes(q) ||
        (gate && (gate.theme.toLowerCase().includes(q) || gate.gift.toLowerCase().includes(q)))
      );
    });
  }, [ichingData, q]);

  const filteredJiazi = useMemo(() => {
    return (jiaziData?.items ?? []).filter((jz) => {
      return (
        !q ||
        jz.ganZhi.toLowerCase().includes(q) ||
        jz.naYin.toLowerCase().includes(q) ||
        jz.archetype.toLowerCase().includes(q) ||
        jz.classicalNote.toLowerCase().includes(q) ||
        jz.specialTags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [jiaziData, q]);

  const filtered81 = useMemo(() => {
    return (numHdData?.num81 ?? []).filter((item) => {
      return (
        !q ||
        String(item.num) === q ||
        item.title.toLowerCase().includes(q) ||
        item.luck.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q)
      );
    });
  }, [numHdData, q]);

  const filteredChannels = useMemo(() => {
    return (numHdData?.channels ?? []).filter((ch) => {
      return (
        !q ||
        ch.id.includes(q) ||
        ch.name.toLowerCase().includes(q) ||
        ch.circuit.toLowerCase().includes(q) ||
        ch.centers.toLowerCase().includes(q) ||
        ch.theme.toLowerCase().includes(q)
      );
    });
  }, [numHdData, q]);

  const filteredSigns = useMemo(() => {
    return (numHdData?.signs ?? []).filter((s) => {
      return (
        !q ||
        s.sign.toLowerCase().includes(q) ||
        s.element.includes(q) ||
        s.modality.includes(q) ||
        s.ruler.toLowerCase().includes(q) ||
        s.strength.toLowerCase().includes(q)
      );
    });
  }, [numHdData, q]);

  const filteredHouses = useMemo(() => {
    return (numHdData?.houses ?? []).filter((h) => {
      return (
        !q ||
        h.name.toLowerCase().includes(q) ||
        h.axis.toLowerCase().includes(q) ||
        h.domain.toLowerCase().includes(q) ||
        h.practicalNote.toLowerCase().includes(q)
      );
    });
  }, [numHdData, q]);

  if (libTab === "cycles" && cyclesSub === "fengshui") {
    return (
      <div className="space-y-4">
        <div className="space-y-2">
          <div className="text-xs font-semibold tone-gold">玄空九宮飛星完整圖鑑（下元九運 2024–2043 實戰判準）</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {filteredFlyingStars.map((st) => (
              <div key={st.num} className="surface-elevated rounded-xl p-3.5 space-y-1.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <strong className="font-serif-editorial text-sm tone-cinnabar">
                    {st.name}（{st.element}行）
                  </strong>
                  <span
                    className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-full font-semibold ${
                      st.nature === "大吉旺星" || st.nature === "吉星"
                        ? "pill-jade"
                        : st.nature === "凶煞須化"
                        ? "pill-cinnabar"
                        : "pill-gold"
                    }`}
                  >
                    {st.nature}
                  </span>
                </div>
                <div className="text-xs tone-indigo font-semibold">{st.period9Role}</div>
                <div className="font-semibold text-[var(--text-main)]/92">{st.theme}</div>
                <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                  <strong>空間佈局與化解：</strong>
                  {st.remedy}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-semibold tone-gold">《八宅明鏡》八命卦（東四命／西四命）四吉四凶總表</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {filteredKua.map((k) => (
              <div key={k.kua} className="surface-elevated rounded-xl p-3.5 space-y-1.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <strong className="font-serif-editorial text-sm tone-cinnabar">
                    {k.kua} 數 · {k.gua}（{k.element}行）
                  </strong>
                  <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-gold font-semibold">
                    {k.group}
                  </span>
                </div>
                <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{k.trait}</p>
                <div className="text-xs tone-jade">
                  <strong>✦ 四大吉方：</strong>
                  {Object.entries(k.auspicious)
                    .map(([d, v]) => `${d}(${v.label.slice(0, 2)})`)
                    .join("、")}
                </div>
                <div className="text-xs text-[var(--text-muted)]">
                  <strong>▸ 四避忌方：</strong>
                  {Object.entries(k.inauspicious)
                    .map(([d, v]) => `${d}(${v.label})`)
                    .join("、")}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (libTab === "cycles" && cyclesSub === "mountains24") {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {filteredMountains.map((m) => (
          <div key={m.name} className="surface-elevated rounded-xl p-3 space-y-1 text-xs">
            <div className="flex items-center justify-between gap-2">
              <strong className="font-serif-editorial text-sm tone-cinnabar">
                {m.name}山 · {m.deg}°（{m.dir}）
              </strong>
              <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-gold font-semibold">
                {m.palace} · {m.yuanLong}
              </span>
            </div>
            <div className="text-xs tone-indigo font-semibold">
              磁北區間 {m.rangeLabel} · 五行 {m.yinYang}
              {m.element}
            </div>
            <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{m.plainNote}</p>
          </div>
        ))}
      </div>
    );
  }

  if (libTab === "cycles" && cyclesSub === "nakshatra27") {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {filteredNakshatras.map((nk) => (
          <div key={nk.index} className="surface-elevated rounded-xl p-3 space-y-1 text-xs">
            <div className="flex items-center justify-between gap-2">
              <strong className="font-serif-editorial text-sm tone-cinnabar">
                #{nk.index} {nk.nameZh} ({nk.nameEn})
              </strong>
              <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-indigo font-semibold">
                {nk.ruler}
              </span>
            </div>
            <div className="text-xs tone-gold font-semibold">
              恆星區間 {nk.siderealRange} · 圖騰【{nk.symbol}】
            </div>
            <p className="text-[13px] leading-[1.8]">
              <strong className="tone-jade">✦ 核心天賦：</strong>
              {nk.gift}
            </p>
            <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
              <strong>▸ 盲點提醒：</strong>
              {nk.shadow}
            </p>
          </div>
        ))}
      </div>
    );
  }

  if (libTab === "cycles" && cyclesSub === "numprof") {
    return (
      <div className="space-y-4">
        <div className="space-y-2">
          <div className="text-xs font-semibold tone-gold">畢達哥拉斯生命靈數（1–9 ＋ 11/22/33 大師數）</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {filteredLifePaths.map((lp) => (
              <div key={lp.num} className="surface-elevated rounded-xl p-3 space-y-1 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <strong className="font-serif-editorial text-sm tone-cinnabar">
                    {lp.num} 號 · {lp.title}
                  </strong>
                  {lp.isMaster && (
                    <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-gold font-semibold">
                      高頻大師數
                    </span>
                  )}
                </div>
                <p className="text-[13px] leading-[1.8]">{lp.trait}</p>
                <p className="text-xs text-[var(--text-muted)]">
                  <strong>▸ 行動建議：</strong>
                  {lp.advice}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-semibold tone-gold">九年流年數週期（Personal Year 1–9）</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {(cyclesData?.personalYears ?? []).map((py) => (
              <div key={py.yearNum} className="surface-elevated rounded-xl p-2.5 space-y-1 text-xs">
                <div className="font-bold tone-cinnabar">
                  流年 {py.yearNum} · {py.theme}
                </div>
                <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{py.guide}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-semibold tone-gold">古典希臘 12 宮歲運推進法（Annual Profections）</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {filteredProfections.map((pf) => (
              <div key={pf.house} className="surface-elevated rounded-xl p-3 space-y-1 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <strong className="font-serif-editorial text-sm tone-cinnabar">
                    第 {pf.house} 宮 · {pf.theme}
                  </strong>
                  <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full surface-card text-[var(--text-muted)]">
                    {pf.agesExample}
                  </span>
                </div>
                <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{pf.plain}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (libTab === "ziwei") {
    return (
      <div className="space-y-3">
        {filteredZiweiStars.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {filteredZiweiStars.map((st) => (
              <div key={st.name} className="surface-elevated rounded-xl p-3.5 space-y-1.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <strong className="font-serif-editorial text-sm tone-cinnabar">
                    ★ {st.name}
                    <span className="text-xs font-sans font-normal text-[var(--text-muted)] ml-1.5">
                      {st.element}
                    </span>
                  </strong>
                  <span
                    className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-full font-semibold ${
                      st.tier === "六煞"
                        ? "pill-cinnabar"
                        : st.tier === "六吉" || st.tier === "祿馬"
                        ? "pill-jade"
                        : "pill-gold"
                    }`}
                  >
                    {st.tier}
                  </span>
                </div>
                <div className="text-[length:var(--type-meta)] tone-gold font-semibold">{st.huaQi}</div>
                <p className="leading-relaxed text-[var(--text-main)]/92">{st.mingTrait}</p>
                <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                  <strong>事業財富：</strong>
                  {st.careerWealth}
                </p>
                <div className="text-xs tone-indigo pt-1 border-t border-[var(--border-subtle)]/60">
                  <strong>四化要訣：</strong>
                  {st.siHuaNote}
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredZiweiPatterns.length > 0 && (
          <div className="space-y-2 pt-1">
            <div className="text-xs font-semibold tone-gold">經典紫微格局典籍總覽（{filteredZiweiPatterns.length} 格）</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {filteredZiweiPatterns.map((pt) => (
                <div key={pt.name} className="surface-elevated rounded-xl p-3.5 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <strong className="font-serif-editorial text-sm tone-cinnabar">{pt.name}</strong>
                    <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-gold font-semibold">
                      {pt.category}
                    </span>
                  </div>
                  <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                    <strong>成格條件：</strong>
                    {pt.condition}
                  </div>
                  <p className="leading-relaxed">{pt.meaning}</p>
                  <div className="text-[length:var(--type-meta)] px-2.5 py-1.5 rounded-lg pill-jade">
                    <strong>▸ 實戰策略：</strong>
                    {pt.advice}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (libTab === "iching") {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {filteredIching.map((hx) => {
          const gate = ichingData?.gates?.[hx.kingWen];
          return (
            <div key={hx.kingWen} className="surface-elevated rounded-xl p-3.5 space-y-1.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <strong className="font-serif-editorial text-sm tone-cinnabar">
                  第 {hx.kingWen} 卦 · {hx.name}
                </strong>
                {gate && (
                  <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-indigo font-semibold">
                    閘門 {gate.gate} · {gate.theme}
                  </span>
                )}
              </div>
              <div className="text-[length:var(--type-meta)] italic text-[var(--text-muted)]">
                《周易》{hx.guaCi}｜{hx.xiangZhuan}
              </div>
              <p className="leading-relaxed">{hx.plainMeaning}</p>
              <div className="text-[length:var(--type-meta)] tone-gold">
                <strong>決策啟示：</strong>
                {hx.decisionAdvice}
              </div>
              {gate && (
                <div className="text-xs pt-1 border-t border-[var(--border-subtle)]/60 flex flex-col gap-0.5">
                  <span className="tone-jade">✦ 閘門天賦：{gate.gift}</span>
                  <span className="text-[var(--text-muted)]">▸ 陰影提醒：{gate.shadow}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  if (libTab === "jiazi") {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {filteredJiazi.map((jz) => (
          <div key={jz.ganZhi} className="surface-elevated rounded-xl p-3.5 space-y-1.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <strong className="font-serif-editorial text-sm tone-cinnabar">
                {jz.ganZhi}日 · {jz.archetype}
              </strong>
              <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-gold font-semibold">
                {jz.naYin}
              </span>
            </div>
            <div className="flex flex-wrap gap-1">
              {jz.specialTags.map((t) => (
                <span key={t} className="text-[length:var(--type-meta)] px-1.5 py-0.5 rounded surface-card text-[var(--text-muted)]">
                  {t}
                </span>
              ))}
            </div>
            <p className="leading-relaxed text-[var(--text-main)]/92">{jz.classicalNote}</p>
          </div>
        ))}
      </div>
    );
  }

  if (libTab === "numhd" && numHdSub === "81num") {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {filtered81.map((item) => (
          <div key={item.num} className="surface-elevated rounded-xl p-3 flex items-start gap-2.5 text-xs">
            <span className="w-8 h-8 rounded-lg surface-card font-mono font-bold text-sm flex items-center justify-center shrink-0 tone-cinnabar">
              {item.num}
            </span>
            <div className="min-w-0 space-y-0.5">
              <div className="flex items-center gap-1.5 flex-wrap">
                <strong className="font-serif-editorial text-sm">{item.title}</strong>
                <span
                  className={`text-[length:var(--type-meta)] px-1.5 py-0.5 rounded font-semibold ${
                    item.luck === "大吉"
                      ? "pill-jade"
                      : item.luck === "半吉"
                      ? "pill-gold"
                      : "pill-cinnabar"
                  }`}
                >
                  {item.luck}
                </span>
              </div>
              <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{item.meaning}</p>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (libTab === "numhd" && numHdSub === "hd36") {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {filteredChannels.map((ch) => (
          <div key={ch.id} className="surface-elevated rounded-xl p-3 space-y-1 text-xs">
            <div className="flex items-center justify-between gap-2">
              <strong className="font-serif-editorial text-sm tone-cinnabar">
                {ch.id} · {ch.name}
              </strong>
              <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-indigo font-semibold">
                {ch.circuit}
              </span>
            </div>
            <div className="text-[length:var(--type-meta)] tone-gold font-semibold">{ch.centers}</div>
            <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{ch.theme}</p>
          </div>
        ))}
      </div>
    );
  }

  if (libTab === "numhd" && numHdSub === "astro12") {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {filteredSigns.map((s) => (
          <div key={s.sign} className="surface-elevated rounded-xl p-3.5 space-y-1.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <strong className="font-serif-editorial text-sm tone-cinnabar">
                {s.symbol} {s.sign}
              </strong>
              <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-gold font-semibold">
                {s.element}象 · {s.modality} · 守護星{s.ruler}
              </span>
            </div>
            <p className="text-[13px] leading-[1.8]">
              <strong className="tone-jade">✦ 優勢：</strong>
              {s.strength}
            </p>
            <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
              <strong className="tone-cinnabar">▸ 盲點：</strong>
              {s.blindSpot}
            </p>
          </div>
        ))}
      </div>
    );
  }

  if (libTab === "numhd" && numHdSub === "houses12") {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {filteredHouses.map((h) => (
          <div key={h.house} className="surface-elevated rounded-xl p-3.5 space-y-1.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <strong className="font-serif-editorial text-sm tone-cinnabar">
                {h.name}
              </strong>
              <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-indigo font-semibold">
                {h.axis}
              </span>
            </div>
            <p className="text-[length:var(--type-meta)] font-semibold text-[var(--text-main)]/92">{h.domain}</p>
            <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{h.practicalNote}</p>
          </div>
        ))}
      </div>
    );
  }

  if (libTab === "tarot78") {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {filteredTarot.map((t) => {
          const vj = tarotData?.visualJung?.[t.id];
          const artSrc = `/tarot/${t.id}.jpg`;
          return (
            <div key={t.id} className="surface-elevated rounded-xl p-3.5 text-xs space-y-2">
              <div className="flex items-start gap-3">
                <div className="w-[74px] sm:w-[82px] aspect-[100/171] rounded-lg overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-card)] shrink-0">
                  <img
                    src={artSrc}
                    alt={`${t.roman}. ${t.name} (${t.nameEn})`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <strong className="font-serif-editorial text-sm tone-cinnabar leading-snug">
                      {t.roman}. {t.name} ({t.nameEn})
                    </strong>
                    <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-gold font-semibold shrink-0">
                      {t.element}象 · {t.astro}
                    </span>
                  </div>
                  {vj && (
                    <div className="flex flex-wrap items-center gap-1.5 text-[length:var(--type-meta)]">
                      <span className="px-2 py-0.5 rounded-full pill-indigo font-semibold">
                        {vj.jungianFamily}
                      </span>
                      <span className="font-bold tone-gold">{vj.jungianArchetype}</span>
                    </div>
                  )}
                  <div className="text-xs tone-jade font-semibold">
                    正位：{t.uprightKeywords.join("、")}
                  </div>
                  <p className="text-[13px] text-[var(--text-main)]/90 leading-[1.8]">
                    {t.uprightMeaning}
                  </p>
                </div>
              </div>
              <div className="text-xs pt-1.5 border-t border-[var(--border-subtle)]/60 space-y-0.5">
                <div className="tone-cinnabar font-semibold">
                  逆位：{t.reversedKeywords.join("、")}
                </div>
                <p className="text-[var(--text-muted)] leading-relaxed">{t.reversedMeaning}</p>
              </div>
              {vj && (
                <div className="text-xs pt-1.5 border-t border-[var(--border-subtle)]/60 space-y-0.5 text-[var(--text-muted)]">
                  <div>
                    <strong className="text-[var(--text-main)]">圖像密碼：</strong>
                    {vj.palette} · {vj.symbolicElements.map((s) => s.symbol).join("／")}
                  </div>
                  <div className="line-clamp-2">
                    <strong className="tone-jade">光明：</strong>
                    {vj.lightExpression} <strong className="tone-cinnabar ml-1">陰影：</strong>
                    {vj.shadowExpression}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  if (libTab === "runes24") {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {filteredRunes.map((r) => (
          <div key={r.id} className="surface-elevated rounded-xl p-3.5 space-y-1.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <strong className="font-serif-editorial text-sm tone-cinnabar">
                #{r.index} {r.glyph} {r.nameEn} · {r.nameZh}
              </strong>
              <span className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-full font-semibold ${r.reversible ? "pill-gold" : "pill-jade"}`}>
                {r.reversible ? "可逆 15 符" : "對稱不可逆 9 符"}
              </span>
            </div>
            <div className="text-xs tone-indigo font-semibold">
              {r.aett} · {r.element}象 · 本命半月 {r.solarRange}
            </div>
            <div className="text-xs italic text-[var(--text-muted)]">「{r.runePoem}」</div>
            <p className="text-[13px] text-[var(--text-main)]/90 leading-[1.8]">
              <strong className="tone-jade">正位：</strong>
              {r.uprightPlain}
            </p>
            <p className="text-[13px] text-[var(--text-muted)] leading-[1.8] border-t border-[var(--border-subtle)]/60 pt-1">
              <strong className={r.reversible ? "tone-cinnabar" : "tone-gold"}>
                {r.reversible ? "逆位 (Merkstave)：" : "對稱提醒："}
              </strong>
              {r.merkstavePlain}
            </p>
          </div>
        ))}
      </div>
    );
  }

  return null;
}
