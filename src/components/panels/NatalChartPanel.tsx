"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import type {
  HellenisticProfection,
  NatalAspect,
  NatalChartResult,
  NatalPlanetPosition,
  TarotSpreadResult,
  VedicNakshatraInfo,
} from "@/lib/types";
import { ASTRO_HOUSES_DB, ASTRO_SIGNS_DB } from "@/lib/data/astroAndHumanDesignDB";
import { ASPECT_PLAIN_GUIDE, buildDynamicPlanetReading } from "@/lib/data/astroPlainReadingDB";
import { analyzeAstroClassics } from "@/lib/data/astroClassicsCanonDB";
import { evaluateClassicalAstroDignities } from "@/lib/data/astroDignitySectDB";
import { auditHellenisticCanon } from "@/lib/data/astroHellenisticCanonDB";
import { calculateVimshottariTimeline } from "@/lib/data/vedicDasha9DB";
import {
  buildAstroDeepAnalysis,
  findPairAspect,
  PLANET_SYMBOL,
  PLANET_ZH_NAME,
} from "@/lib/engines/astroDeepAnalysisEngine";
import { InfoExplainer } from "@/components/common/InfoExplainer";
import { ClassicalProseBlock } from "@/components/common/ClassicalProseBlock";
import { SongFolioHero } from "@/components/common/EditorialPrimitives";
import { RetrogradeRadarCard } from "@/components/panels/astro/RetrogradeRadarCard";
import { QizhengAcgSection } from "@/components/panels/astro/QizhengAcgSection";
import { NatalAstrolabeWheelSvg } from "@/components/panels/astro/NatalAstrolabeWheelSvg";
import { AstroTarotBridgeSection } from "@/components/panels/astro/AstroTarotBridgeSection";
import { AstroPatternsAndProfectionCard } from "@/components/panels/astro/AstroPatternsAndProfectionCard";
import { VedicTarabalaCard } from "@/components/panels/astro/VedicTarabalaCard";
import { ZodiacalReleasingCard } from "@/components/panels/astro/ZodiacalReleasingCard";
import { MultiSchoolCompareCard } from "@/components/common/MultiSchoolCompareCard";
import {
  analyzeTarotSpreadOnNatalChart,
  buildNatalToTarotBridge,
} from "@/lib/engines/astroTarotBridgeEngine";
import { readStorage, STORAGE_KEYS } from "@/lib/storage";
import { MotionStaggerGrid, MotionStaggerItem } from "@/components/common/MotionPrimitives";
import {
  Award,
  Clock,
  Compass,
  Grid3X3,
  Layers,
  Moon,
  Orbit,
  Sparkles,
  Star,
  Sun,
  Wand2,
} from "lucide-react";

const EL_BAR: Record<"火" | "土" | "風" | "水", string> = {
  火: "bg-[var(--wuxing-fire)]",
  土: "bg-[var(--wuxing-earth)]",
  風: "bg-[var(--wuxing-water)]",
  水: "bg-[var(--wuxing-wood)]",
};

const EL_PILL: Record<"火" | "土" | "風" | "水", string> = {
  火: "wuxing-fire",
  土: "wuxing-earth",
  風: "wuxing-water",
  水: "wuxing-wood",
};

type AspectFilter = "all" | "focused" | "harmony" | "tension";
type AstroDeskTab = "commentary" | "tarot_bridge" | "dignities" | "patterns" | "lots_firdaria" | "timing" | "classics_patterns" | "qizheng_acg";

/** Splits bracketed editorial tags like `【優勢明牌】...` into scannable pill blocks */
function renderStructuredCommentary(raw: string) {
  const parts = raw.split(/(?=【[^】]+】)/).map((s) => s.trim()).filter(Boolean);
  if (parts.length <= 1) {
    return <p className="editorial-prose text-[var(--text-main)]/92">{raw}</p>;
  }
  return (
    <div className="space-y-2">
      {parts.map((seg, i) => {
        const match = seg.match(/^【([^】]+)】([\s\S]*)$/);
        if (!match) {
          return (
            <p key={i} className="editorial-prose text-[var(--text-main)]/92">
              {seg}
            </p>
          );
        }
        const [, tag, body] = match;
        const pillTone =
          tag.includes("優勢") || tag.includes("流運")
            ? "pill-jade"
            : tag.includes("盲點") || tag.includes("課題") || tag.includes("代價") || tag.includes("張力")
            ? "pill-cinnabar"
            : tag.includes("建議") || tag.includes("結論")
            ? "pill-gold"
            : "pill-indigo";
        return (
          <div key={`${tag}-${i}`} className="space-y-1.5">
            <span className={`inline-flex px-2 py-0.5 rounded-md text-[length:var(--type-meta)] font-semibold tracking-wider ${pillTone}`}>
              {tag}
            </span>
            <p className="text-[13px] leading-[1.9] text-[var(--text-main)]/92">
              {body.trim()}
            </p>
          </div>
        );
      })}
    </div>
  );
}

const ASPECT_SHORT_GLYPH: Record<NatalAspect["type"], { glyph: string; tone: string }> = {
  合相: { glyph: "☌", tone: "tone-gold" },
  六分相: { glyph: "⚹", tone: "tone-jade" },
  四分刑: { glyph: "□", tone: "tone-cinnabar" },
  三分拱: { glyph: "△", tone: "tone-jade" },
  二分沖: { glyph: "☍", tone: "tone-cinnabar" },
};

export function NatalChartPanel({
  chart,
  annualProfection,
  vedicNakshatra,
  onOpenTarot,
  onOpenKabbalah,
}: {
  chart: NatalChartResult;
  annualProfection?: HellenisticProfection;
  vedicNakshatra?: VedicNakshatraInfo;
  onOpenTarot?: () => void;
  onOpenKabbalah?: () => void;
}) {
  const [selectedPlanet, setSelectedPlanet] = useState<NatalPlanetPosition>(chart.planets[0]);
  const [aspectFilter, setAspectFilter] = useState<AspectFilter>("all");

  // Keep Focused Planet Inspector synchronized whenever the active natal chart changes
  useEffect(() => {
    setSelectedPlanet((prev) => chart.planets.find((pl) => pl.key === prev?.key) ?? chart.planets[0]);
    setFocusedAspectIdx(null);
  }, [chart]);
  const [focusedAspectIdx, setFocusedAspectIdx] = useState<number | null>(null);
  const [deskTab, setDeskTab] = useState<AstroDeskTab>("commentary");
  const [showLotsOnWheel, setShowLotsOnWheel] = useState(true);
  const [showTransitsOnWheel, setShowTransitsOnWheel] = useState(true);
  const [showTarotRing, setShowTarotRing] = useState(true);
  const [latestTarot, setLatestTarot] = useState<TarotSpreadResult | null>(null);

  useEffect(() => {
    const history = readStorage<TarotSpreadResult[]>(STORAGE_KEYS.TAROT_HISTORY, []);
    if (Array.isArray(history) && history.length > 0 && history[0]?.cards?.length) {
      setLatestTarot(history[0]);
    }
  }, []);

  const deep = useMemo(
    () => buildAstroDeepAnalysis(chart, annualProfection?.age ?? 30),
    [chart, annualProfection?.age]
  );
  const tarotBridge = useMemo(() => buildNatalToTarotBridge(chart), [chart]);
  const tarotSpreadReport = useMemo(
    () =>
      latestTarot?.cards?.length
        ? analyzeTarotSpreadOnNatalChart(latestTarot.cards, chart)
        : null,
    [latestTarot, chart]
  );
  const selectedDignity = deep.dignityMap[selectedPlanet.key];
  const selectedPlanetTarot = tarotBridge.byPlanetKey[selectedPlanet.key];

  const selectedLabel = `${selectedPlanet.symbol}${selectedPlanet.name}`;

  const selectedPlanetAspects = useMemo(() => {
    return chart.aspects.filter(
      (asp) => asp.planetA === selectedLabel || asp.planetB === selectedLabel
    );
  }, [chart.aspects, selectedLabel]);

  const totalEl = Object.values(chart.elementsBalance).reduce((a, b) => a + b, 0) || 1;

  // Compute Modality Balance (開創 / 固定 / 變動) from the 10 planets (excluding NorthNode, matching elementsBalance)
  const modalityBalance = useMemo(() => {
    const counts = { 開創: 0, 固定: 0, 變動: 0 };
    for (const p of chart.planets) {
      if (p.key === "NorthNode") continue;
      const signInfo = ASTRO_SIGNS_DB[p.sign];
      if (signInfo) counts[signInfo.modality] += 1;
    }
    const tot = counts.開創 + counts.固定 + counts.變動 || 1;
    return {
      開創: Math.round((counts.開創 / tot) * 100),
      固定: Math.round((counts.固定 / tot) * 100),
      變動: Math.round((counts.變動 / tot) * 100),
    };
  }, [chart.planets]);

  const isSelectedRetro = selectedPlanet.name.includes("℞");
  const plainReading = useMemo(
    () => buildDynamicPlanetReading(selectedPlanet, selectedDignity, isSelectedRetro),
    [selectedPlanet, selectedDignity, isSelectedRetro]
  );

  return (
    <div className="space-y-5">
      {/* Big Four Angles Song Folio Hero */}
      <SongFolioHero
          backdropMotif="celestial"
        eyebrow="03 · CELESTIAL ASTROLABE FOLIO"
        sealLabel="卷八・西洋星盤"
        title="西洋本命星盤"
        icon={<Orbit className="w-4 h-4" />}
        subtitle={`命主星 ${deep.chartRuler.planetName}（第 ${deep.chartRuler.house} 宮・${deep.chartRuler.dignityTag}）· ${deep.lunarPhase.name.split("（")[0]}`}
        actions={
          <>
            <InfoExplainer
              compact
              label="星盤要訣"
              title="西洋本命星盤導覽"
              summary="點擊圓盤上任一行星，中央相位線會即時高亮與該行星相連的幾何相位（松綠＝和諧順流、硃砂＝突破張力、泥金＝合相強化）。"
              details={[
                "星盤依真黃道星曆實算出生瞬間十大行星、真北交點（☊）與逆行狀態（℞），並錨定上升點（ASC）與天頂（MC）。",
                "外圈為 360° 黃道十二星座刻度環、中圈為整宮制 1–12 宮位環、內圈為行星與相位幾何弦線。",
                "四元素（火土風水）代表你的驅動力，三模式（開創／固定／變動）代表你推動事情與面對變化的節奏。",
              ]}
            />
            <span className="tier-tag-static font-medium">
              {deep.sect.type === "diurnal" ? <Sun className="w-3 h-3 tone-gold" /> : <Moon className="w-3 h-3 tone-indigo" />}
              {deep.sect.type === "diurnal" ? "日生盤" : "夜生盤"}
            </span>
          </>
        }
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {[
            { label: "☉ 太陽 Sun", val: chart.sunSign, sub: "核心目標與人生意志", tone: "tone-cinnabar", spine: "border-l-[var(--accent-cinnabar)]" },
            { label: "☽ 月亮 Moon", val: chart.moonSign, sub: "內在情緒與安全感", tone: "tone-indigo", spine: "border-l-[var(--accent-cyan)]" },
            { label: "ASC 上升點", val: `${chart.ascendantSign} ${chart.ascendantDegree}°`, sub: "外在氣場與一宮起點", tone: "tone-gold", spine: "border-l-[var(--accent-gold)]" },
            { label: "MC 天頂", val: `${chart.midheavenSign} ${chart.midheavenDegree}°`, sub: "事業天花板與名聲", tone: "tone-jade", spine: "border-l-[var(--accent-jade)]" },
          ].map((b, i) => (
            <div
              key={b.label}
              className={`surface-elevated rounded-xl p-3 sm:p-3.5 space-y-1 border border-[var(--border-soft)] border-l-2 ${b.spine} card-interactive animate-scroll-reveal stagger-${i + 1}`}
            >
              <div className="text-xs text-[var(--text-muted)] tracking-wider font-semibold">{b.label}</div>
              <div className={`text-sm sm:text-base font-serif-editorial font-bold ${b.tone}`}>{b.val}</div>
              <div className="text-xs text-[var(--text-muted)] truncate">{b.sub}</div>
            </div>
          ))}
        </div>

        <div className="editorial-callout callout-indigo text-[13px] sm:text-sm leading-[1.8] space-y-1">
          <div className="font-semibold text-[var(--text-main)]">
            星盤性格速讀 · {deep.lunarPhase.archetype}
          </div>
          <p className="text-[var(--text-secondary)]">
            {deep.lunarPhase.insight} {deep.chartRuler.summary}
          </p>
        </div>

        {/* Live NASA VSOP87 Outer-Planet Transits vs Natal Chart */}
        {chart.liveTransits && (
          <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="section-kicker tone-indigo flex items-center gap-1.5 flex-wrap">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-cyan)] shrink-0" />
                <span>今日外行星行運 · {chart.liveTransits.computedDate}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {chart.liveTransits.skyPositions.map((sp) => (
                  <span key={sp.key} className="tag-slip text-[length:var(--type-meta)] font-mono">
                    {sp.label.replace("行運", "")} {sp.sign.slice(0, 2)} {sp.degree}° · 第{sp.house}宮
                  </span>
                ))}
              </div>
            </div>

            {chart.liveTransits.activeAspects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
                {chart.liveTransits.activeAspects.slice(0, 3).map((hit, idx) => (
                  <div
                    key={`${hit.transitPlanet}-${hit.natalPlanet}-${idx}`}
                    className={`editorial-callout space-y-1 ${
                      hit.nature === "和諧"
                        ? "callout-jade"
                        : hit.nature === "張力"
                        ? "callout-cinnabar"
                        : "callout-gold"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5 flex-wrap">
                      <span className="font-semibold text-[length:var(--type-meta)] text-[var(--text-main)]">
                        {hit.transitPlanet} {hit.aspectType} {hit.natalPlanet}
                      </span>
                      <span
                        className={`tag-metric text-xs px-1.5 py-0 font-mono ${
                          hit.nature === "和諧"
                            ? "pill-jade"
                            : hit.nature === "張力"
                            ? "pill-cinnabar"
                            : "pill-gold"
                        }`}
                      >
                        {hit.nature} · {hit.orb}°
                      </span>
                    </div>
                    <p className="text-[13px] leading-[1.8] text-[var(--text-muted)]">{hit.advice}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] surface-elevated rounded-xl px-3.5 py-2">
                目前五大外行星與本命個人行星未形成緊密精確相位（容許度 4.5° 內），屬平穩自主推進期，以流年主星與本命格局節奏為主。
              </div>
            )}
          </div>
        )}
      </SongFolioHero>

      {/* Real-Time Mercury Retrograde & 8-Planet Retrograde Radar */}
      <RetrogradeRadarCard radar={chart.liveTransits?.retrogradeRadar} />

      {/* Main Astrolabe Wheel + Focused Planet & Aspect Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Refactored Museum-Grade Celestial Astrolabe + 36-Decan Tarot Ring */}
        <div className="lg:col-span-6 space-y-3">
          <NatalAstrolabeWheelSvg
            chart={chart}
            deep={deep}
            selectedPlanet={selectedPlanet}
            onSelectPlanet={setSelectedPlanet}
            aspectFilter={aspectFilter}
            onChangeAspectFilter={setAspectFilter}
            focusedAspectIdx={focusedAspectIdx}
            onChangeFocusedAspectIdx={setFocusedAspectIdx}
            showLotsOnWheel={showLotsOnWheel}
            onToggleLots={() => setShowLotsOnWheel((v) => !v)}
            showTransitsOnWheel={showTransitsOnWheel}
            onToggleTransits={() => setShowTransitsOnWheel((v) => !v)}
            showTarotRing={showTarotRing}
            onToggleTarotRing={() => setShowTarotRing((v) => !v)}
            tarotSpreadReport={tarotSpreadReport}
            onClickLot={() => setDeskTab("lots_firdaria")}
            onOpenTarotBridgeTab={() => setDeskTab("tarot_bridge")}
          />

          {/* Mobile Planet Quick-Tap Grid (Zero Hidden Horizontal Scroll) */}
          <div className="grid grid-cols-4 sm:grid-cols-5 lg:hidden gap-1.5 w-full pt-1 pb-0.5">
            {chart.planets.map((p) => {
              const active = selectedPlanet.key === p.key;
              return (
                <button
                  key={p.key}
                  type="button"
                  onClick={() => {
                    setSelectedPlanet(p);
                    setFocusedAspectIdx(null);
                  }}
                  className={`min-h-[40px] px-2 py-1.5 rounded-lg text-[length:var(--type-meta)] font-semibold border transition-colors cursor-pointer touch-manipulation active:scale-[0.97] inline-flex items-center justify-center gap-1 min-w-0 ${
                    active
                      ? "btn-imperial border-transparent"
                      : "surface-elevated border-[var(--border-subtle)] text-[var(--text-main)]"
                  }`}
                >
                  <span className="shrink-0">{p.symbol}</span>
                  <span className="truncate">{p.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Focused Planet Deep Inspector + Planetary Placement Matrix */}
        <div className="lg:col-span-6 space-y-4">
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={selectedPlanet.key}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--accent-cyan)]/50 space-y-3"
            >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="w-11 h-11 rounded-xl surface-elevated border border-[var(--border-strong)] flex items-center justify-center text-2xl tone-cinnabar shrink-0">
                  {selectedPlanet.symbol}
                </span>
                <div>
                  <div className="font-serif-editorial font-bold text-base sm:text-lg flex items-center gap-1.5 flex-wrap">
                    <span>
                      {selectedPlanet.name.replace("℞", "")}落【{selectedPlanet.sign} {selectedPlanet.degreeInSign}°】
                    </span>
                    {isSelectedRetro && (
                      <span className="text-[length:var(--type-meta)] px-1.5 py-0.5 rounded pill-cinnabar font-semibold">
                        ℞ 逆行內化
                      </span>
                    )}
                    {selectedDignity && (
                      <span
                        className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-full font-semibold ${
                          selectedDignity.score >= 3
                            ? "pill-jade"
                            : selectedDignity.score < 0
                            ? "pill-cinnabar"
                            : "pill-gold"
                        }`}
                      >
                        {selectedDignity.statusTag} {selectedDignity.score >= 0 ? `+${selectedDignity.score}` : selectedDignity.score}
                      </span>
                    )}
                    {selectedDignity?.inJoy && (
                      <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-gold font-semibold">
                        ✦ 行星喜樂宮
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">
                    第 {selectedPlanet.house} 宮（{ASTRO_HOUSES_DB[selectedPlanet.house]?.axis || "生命宮位"}）· {selectedPlanet.signElement}象能量
                    {selectedDignity ? ` · ${selectedDignity.sectLabel} · 定位星：${PLANET_SYMBOL[selectedDignity.dispositor]}${PLANET_ZH_NAME[selectedDignity.dispositor]}` : ""}
                  </div>
                </div>
              </div>
              <span className={`text-xs px-2.5 py-1 rounded-full font-semibold shrink-0 ${EL_PILL[selectedPlanet.signElement]}`}>
                {selectedPlanet.signSymbol} {selectedPlanet.sign}
              </span>
            </div>

            {/* Plain-Language One-Line Summary */}
            <div className="rounded-xl surface-elevated border border-[var(--accent-brand)]/35 px-3.5 py-2.5 space-y-1">
              <div className="text-xs font-semibold tone-brand tracking-wider">核心摘要</div>
              <p className="text-[13px] sm:text-[13px] leading-[1.8] text-[var(--text-main)]">
                {plainReading.oneLineVerdict}
              </p>
            </div>

            {selectedDignity && (
              <div className="text-[13px] leading-[1.8] surface-elevated rounded-xl px-3 py-2 border-l-2 border-[var(--accent-gold)]">
                <strong className="tone-gold">古典尊貴判讀：</strong>
                {selectedDignity.plainComment}
              </div>
            )}

            {plainReading.retroNote && (
              <div className="text-[13px] leading-[1.8] surface-elevated rounded-xl px-3 py-2 border-l-2 border-[var(--accent-cinnabar)]">
                <strong className="tone-cinnabar">逆行（℞）白話翻譯：</strong>
                {plainReading.retroNote}
              </div>
            )}

            <p className="text-[13px] sm:text-sm leading-[1.8]">
              <strong className="tone-gold">行星掌管：</strong>
              {selectedPlanet.plainMeaning}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[length:var(--type-meta)]">
              <div className="surface-elevated rounded-xl p-2.5 space-y-1 border border-[var(--border-subtle)]">
                <div className="font-semibold tone-indigo text-xs">日常感受場景</div>
                <p className="leading-[1.75] text-[var(--text-secondary)]">{plainReading.dailyScene}</p>
              </div>
              <div className="surface-elevated rounded-xl p-2.5 space-y-1 border border-[var(--border-subtle)]">
                <div className="font-semibold tone-jade text-xs">順手微調建議</div>
                <p className="leading-[1.75] text-[var(--text-secondary)]">{plainReading.growthTip}</p>
              </div>
            </div>

            <div className="text-[13px] text-[var(--text-muted)] leading-[1.8] surface-elevated rounded-xl p-3 space-y-1">
              <div>
                <strong className="text-[var(--text-main)]">第 {selectedPlanet.house} 宮場景（{plainReading.houseScene}）：</strong>
                {ASTRO_HOUSES_DB[selectedPlanet.house]?.domain}
              </div>
              {ASTRO_HOUSES_DB[selectedPlanet.house]?.practicalNote && (
                <span className="block opacity-90">
                  ▸ {ASTRO_HOUSES_DB[selectedPlanet.house].practicalNote}
                </span>
              )}
              <div className="pt-1 text-[length:var(--type-meta)] tone-gold font-medium">
                自我檢核問句：{plainReading.houseQuestion}
              </div>
            </div>

            {ASTRO_SIGNS_DB[selectedPlanet.sign] && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[length:var(--type-meta)]">
                <div className="surface-elevated rounded-lg px-2.5 py-2">
                  <strong className="tone-jade">
                    ✦ {selectedPlanet.sign}天賦（{ASTRO_SIGNS_DB[selectedPlanet.sign].modality}・守護星{ASTRO_SIGNS_DB[selectedPlanet.sign].ruler}）：
                  </strong>
                  {ASTRO_SIGNS_DB[selectedPlanet.sign].strength}
                </div>
                <div className="surface-elevated rounded-lg px-2.5 py-2">
                  <strong className="tone-cinnabar">▸ 盲點提醒：</strong>
                  {ASTRO_SIGNS_DB[selectedPlanet.sign].blindSpot}
                </div>
              </div>
            )}

            {/* Selected Planet -> Tarot Triple Correspondence (Planet Major + Sign Major + 10° Decan Minor) */}
            {selectedPlanetTarot && (
              <div className="pt-2 border-t border-[var(--border-subtle)] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[length:var(--type-meta)] font-semibold tone-gold flex items-center gap-1">
                    <Wand2 className="w-3 h-3" />
                    對應金色黎明塔羅牌組（10° 旬度 × 星座大牌）
                  </span>
                  <button
                    type="button"
                    onClick={() => setDeskTab("tarot_bridge")}
                    className="text-xs font-semibold tone-cinnabar hover:underline cursor-pointer"
                  >
                    展開全盤塔羅對照 →
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="surface-elevated rounded-lg p-2 border border-[var(--border-subtle)] flex items-center gap-2">
                    <img
                      src={selectedPlanetTarot.decanCardArt}
                      alt={selectedPlanetTarot.decanCard.name}
                      className="w-8 aspect-[100/171] rounded object-cover border border-[var(--border-strong)] shrink-0" loading="lazy" decoding="async" />
                    <div className="min-w-0">
                      <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                        {selectedPlanetTarot.decan.signZh}第{selectedPlanetTarot.decan.decanNum}旬 · {selectedPlanetTarot.decan.chaldeanRulerZh}
                      </div>
                      <div className="text-[11.5px] font-serif-editorial font-semibold tone-cinnabar truncate">
                        {selectedPlanetTarot.decanCard.name}
                      </div>
                      <div className="text-[11.5px] text-[var(--text-muted)] truncate">
                        {selectedPlanetTarot.decan.titleZh}
                      </div>
                    </div>
                  </div>
                  <div className="surface-elevated rounded-lg p-2 border border-[var(--border-subtle)] flex items-center gap-2">
                    <img
                      src={selectedPlanetTarot.signMajorArt}
                      alt={selectedPlanetTarot.signMajorCard.name}
                      className="w-8 aspect-[100/171] rounded object-cover border border-[var(--border-strong)] shrink-0" loading="lazy" decoding="async" />
                    <div className="min-w-0">
                      <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                        星座大牌{selectedPlanetTarot.planetMajorCard ? ` · 主星 ${selectedPlanetTarot.planetMajorCard.name}` : ""}
                      </div>
                      <div className="text-[11.5px] font-serif-editorial font-semibold tone-gold truncate">
                        {selectedPlanetTarot.signMajorCard.roman}. {selectedPlanetTarot.signMajorCard.name}
                      </div>
                      <div className="text-[11.5px] text-[var(--text-muted)] truncate">
                        {selectedPlanetTarot.signMajorCard.uprightKeywords[0]}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Live Connected Aspects for Selected Planet */}
            {selectedPlanetAspects.length > 0 && (
              <div className="pt-2 border-t border-[var(--border-subtle)] space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <div className="text-[length:var(--type-meta)] font-semibold tone-gold">
                    與【{selectedPlanet.name}】相連的相位（{selectedPlanetAspects.length} 組）
                  </div>
                  <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                    合＝放大｜三分／六分＝順手｜四分／二分＝磨練
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedPlanetAspects.map((asp, i) => {
                    const guide = ASPECT_PLAIN_GUIDE[asp.type];
                    return (
                      <span
                        key={i}
                        title={`${asp.type}：${guide.shortFeel} — ${guide.tip}`}
                        className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                          asp.nature === "和諧"
                            ? "pill-jade"
                            : asp.nature === "張力"
                            ? "pill-cinnabar"
                            : "pill-gold"
                        }`}
                      >
                        {asp.planetA} {asp.type} {asp.planetB}（{asp.orb}° · {guide.shortFeel}）
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
            </m.div>
          </AnimatePresence>

          {/* All 11 Planetary Chips */}
          <div className="surface-card rounded-xl p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <div className="text-xs font-semibold text-[var(--text-muted)]">
                十大行星與真北交點落位（點擊切換天文儀焦點）
              </div>
              <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]/85">
                新手三步：先看日月升 → 點行星看白話 → 下方八大頁籤看歲運
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {chart.planets.map((p) => {
                const active = selectedPlanet.key === p.key;
                return (
                  <button
                    key={p.key}
                    type="button"
                    onClick={() => {
                      setSelectedPlanet(p);
                      setFocusedAspectIdx(null);
                    }}
                    className={`text-left px-2.5 py-2 rounded-xl text-xs transition-all cursor-pointer border active:scale-95 ${
                      active
                        ? "bg-[var(--accent-cinnabar-bg)] border-[var(--accent-cinnabar)] "
                        : "surface-elevated border-transparent hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div className="font-bold flex items-center justify-between gap-1">
                      <span className="truncate">
                        {p.symbol} {p.name}
                      </span>
                      <span className="text-[length:var(--type-meta)] text-[var(--text-muted)] shrink-0">{p.house}宮</span>
                    </div>
                    <div className="text-[length:var(--type-meta)] tone-gold mt-0.5 flex items-center justify-between">
                      <span>
                        {p.signSymbol} {p.sign.replace("座", "")} {p.degreeInSign}°
                      </span>
                      <span className="text-xs opacity-80">{p.signElement}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 8-Tab Comprehensive Astrology Deep Analysis & Commentary Desk */}
      <section className="surface-card rounded-xl p-4 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
          <div>
            <h4 className="font-serif-editorial font-bold text-base sm:text-lg flex items-center gap-2">
              <Sparkles className="w-4 h-4 tone-gold" />
              西洋星盤全面深度分析與大師總評
            </h4>
            <p className="text-[length:var(--type-meta)] text-[var(--text-muted)] mt-0.5">
              融合古典希臘占星（宗派・尊貴・互容・希臘點・法達星限）與現代心理占星（月相・半球重心・相位幾何格局）
            </p>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full pill-indigo font-semibold">
            八大模組分頁精讀
          </span>
        </div>

        {/* Unified 8-Tab Switcher (All 8 Tabs Visible at a Glance: 2-Col Mobile + 4-Col Desktop) */}
        <div
          className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 rounded-xl surface-elevated border border-[var(--border-subtle)] text-xs"
          role="tablist"
          aria-label="西洋星盤深度分析分頁"
        >
          {(
            [
              ["commentary", "全盤深度總評", Sparkles],
              ["tarot_bridge", "塔羅星盤呼應", Wand2],
              ["dignities", "尊貴評分・互容", Award],
              ["patterns", "相位格局・矩陣", Grid3X3],
              ["lots_firdaria", "希臘點・法達星限", Clock],
              ["timing", "歲運・印度月宿", Layers],
              ["classics_patterns", "星宿・恆星・小限軸", Star],
              ["qizheng_acg", "地理占星・七政四餘", Compass],
            ] as const
          ).map(([k, lbl, Icon]) => {
            const active = deskTab === k;
            return (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setDeskTab(k)}
                className={`relative min-h-[40px] px-2 sm:px-3 py-1.5 rounded-xl font-bold flex items-center justify-center gap-1.5 cursor-pointer touch-manipulation transition-colors text-center ${
                  active
                    ? "text-[var(--btn-primary-text)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                {active && (
                  <m.span
                    layoutId="astroDeskTabPill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl btn-imperial "
                  />
                )}
                <Icon className="w-3.5 h-3.5 shrink-0 relative z-10" />
                <span className="truncate relative z-10">{lbl}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={deskTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            {/* TAB: Astrology × Tarot Bidirectional Correspondence Bridge */}
            {deskTab === "tarot_bridge" && (
              <AstroTarotBridgeSection
                bridge={tarotBridge}
                tarotSpreadReport={tarotSpreadReport}
                latestTarot={latestTarot}
                selectedPlanetKey={selectedPlanet.key}
                planets={chart.planets}
                onSelectPlanet={(p) => {
                  setSelectedPlanet(p);
                  setFocusedAspectIdx(null);
                }}
                onOpenTarot={onOpenTarot}
                onOpenKabbalah={onOpenKabbalah}
              />
            )}

            {/* TAB 1: Comprehensive 4-Dimension Master Commentary + Elements / Modalities / Hemispheres */}
            {deskTab === "commentary" && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs sm:text-[13px]">
                  <div className="antique-frame rounded-xl p-4 space-y-1.5">
                    <div className="font-serif-editorial font-bold text-sm tone-cinnabar">
                      壹 · 命盤定調與核心人格架構
                    </div>
                    {renderStructuredCommentary(deep.masterCommentary.coreIdentity)}
                  </div>
                  <div className="antique-frame rounded-xl p-4 space-y-1.5">
                    <div className="font-serif-editorial font-bold text-sm tone-gold">
                      貳 · 事業變現與福點天賦賽道
                    </div>
                    {renderStructuredCommentary(deep.masterCommentary.careerAndWealth)}
                  </div>
                  <div className="antique-frame rounded-xl p-4 space-y-1.5">
                    <div className="font-serif-editorial font-bold text-sm tone-indigo">
                      參 · 內在張力與破局防禦開關
                    </div>
                    {renderStructuredCommentary(deep.masterCommentary.tensionAndBreakthrough)}
                  </div>
                  <div className="antique-frame rounded-xl p-4 space-y-1.5">
                    <div className="font-serif-editorial font-bold text-sm tone-jade">
                      肆 · 當前法達星限 × 流年運勢校準
                    </div>
                    {renderStructuredCommentary(deep.masterCommentary.timingGuidance)}
                  </div>
                </div>

                {/* Elements + Modalities + Hemisphere Emphasis */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  <div className="lg:col-span-6 surface-elevated rounded-xl p-4 space-y-3.5">
                    <div className="font-serif-editorial font-bold text-sm flex items-center gap-2">
                      <Sparkles className="w-4 h-4 tone-gold" />
                      占星四元素 × 三模式能量分佈
                    </div>
                    <div className="space-y-2">
                      {(["火", "土", "風", "水"] as const).map((el, idx) => {
                        const pct = Math.round((chart.elementsBalance[el] / totalEl) * 100);
                        return (
                          <div key={el} className="space-y-1 text-xs">
                            <div className="flex justify-between">
                              <span className="font-semibold">{el}象能量</span>
                              <span className="font-mono font-bold">{pct}%</span>
                            </div>
                            <div className="h-2 rounded-full bar-track overflow-hidden">
                              <div
                                className={`h-full rounded-full animate-bar-reveal stagger-${idx + 1} ${EL_BAR[el]}`}
                                style={{ width: `${Math.max(4, pct)}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center pt-1">
                      {(
                        [
                          ["開創", modalityBalance.開創, "啟動破局"],
                          ["固定", modalityBalance.固定, "深耕堅守"],
                          ["變動", modalityBalance.變動, "靈活轉向"],
                        ] as const
                      ).map(([m, pct, desc]) => (
                        <div key={m} className="surface-card rounded-xl p-2 border border-[var(--border-subtle)]">
                          <div className="text-[length:var(--type-meta)] font-semibold tone-gold">{m}星座</div>
                          <div className="text-sm font-mono font-bold">{pct}%</div>
                          <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">{desc}</div>
                        </div>
                      ))}
                    </div>
                    <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{chart.dominantElementNote}</p>
                    <p className="text-[13px] text-[var(--text-muted)]/80 leading-[1.8]">
                      計算口徑：四元素採十大行星（太陽、月亮加權 ×2，不含北交點）；三模式採十大行星各計 1。
                    </p>
                  </div>

                  <div className="lg:col-span-6 surface-elevated rounded-xl p-4 space-y-3.5">
                    <div className="font-serif-editorial font-bold text-sm flex items-center gap-2">
                      <Compass className="w-4 h-4 tone-indigo" />
                      晝夜宗派・本命月相・半球重心
                    </div>
                    <div className="surface-card rounded-xl p-3 space-y-1 text-xs border border-[var(--border-subtle)]">
                      <div className="font-bold tone-gold">{deep.sect.label}</div>
                      <div className="flex flex-wrap gap-1.5 text-xs py-0.5">
                        <span className="px-2 py-0.5 rounded-full pill-gold font-semibold">{deep.sect.sectLight}</span>
                        <span className="px-2 py-0.5 rounded-full pill-jade font-semibold">{deep.sect.beneficOfSect}</span>
                        <span className="px-2 py-0.5 rounded-full pill-cinnabar font-semibold">{deep.sect.maleficContrary}</span>
                      </div>
                      <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{deep.sect.summary}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="surface-card rounded-xl p-2.5 space-y-1 border border-[var(--border-subtle)]">
                        <div className="flex justify-between text-[length:var(--type-meta)] font-semibold">
                          <span className="tone-cinnabar">東半球 {deep.hemispheres.eastPct}%</span>
                          <span className="tone-indigo">西半球 {deep.hemispheres.westPct}%</span>
                        </div>
                        <div className="h-2 rounded-full bar-track overflow-hidden flex">
                          <div className="bg-[var(--accent-cinnabar)] h-full" style={{ width: `${deep.hemispheres.eastPct}%` }} />
                          <div className="bg-[var(--accent-cyan)] h-full" style={{ width: `${deep.hemispheres.westPct}%` }} />
                        </div>
                        <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">自主掌舵 vs 合作借力</div>
                      </div>
                      <div className="surface-card rounded-xl p-2.5 space-y-1 border border-[var(--border-subtle)]">
                        <div className="flex justify-between text-[length:var(--type-meta)] font-semibold">
                          <span className="tone-gold">南半球 {deep.hemispheres.southPct}%</span>
                          <span className="tone-jade">北半球 {deep.hemispheres.northPct}%</span>
                        </div>
                        <div className="h-2 rounded-full bar-track overflow-hidden flex">
                          <div className="bg-[var(--accent-gold)] h-full" style={{ width: `${deep.hemispheres.southPct}%` }} />
                          <div className="bg-[var(--accent-jade)] h-full" style={{ width: `${deep.hemispheres.northPct}%` }} />
                        </div>
                        <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">公眾舞台 vs 底層深耕</div>
                      </div>
                    </div>
                    <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                      {deep.hemispheres.verdict}
                    </p>
                  </div>
                </div>

                {/* Classical Ptolemaic Essential Dignities (廟旺陷落) × Mutual Reception × Hellenistic Lots (福點/精神點) */}
                {(() => {
                  const hellenisticAudit = auditHellenisticCanon({
                    planets: chart.planets,
                    ascendantSign: chart.ascendantSign,
                    ascendantDegree: chart.ascendantDegree,
                  });
                  return (
                    <div className="surface-elevated rounded-xl p-4 sm:p-5 space-y-3 border border-[var(--border-subtle)]">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)]">
                          希臘化古典原典核帳（Ptolemy × Vettius Valens × William Lilly）
                        </div>
                        <div className="meta-dot-strip">
                          {hellenisticAudit.lotOfFortuneSign && <span>福點：{hellenisticAudit.lotOfFortuneSign}</span>}
                          {hellenisticAudit.lotOfSpiritSign && <span>靈點：{hellenisticAudit.lotOfSpiritSign}</span>}
                        </div>
                      </div>
                      <p className="text-xs editorial-prose text-[var(--text-secondary)]">
                        {hellenisticAudit.synthesisNote}
                      </p>
                      {(hellenisticAudit.mutualReceptions.length > 0 || hellenisticAudit.royalStarHits.length > 0) && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                          {hellenisticAudit.mutualReceptions.map((mr, i) => (
                            <div key={`mr-${i}`} className="surface-card rounded-lg p-3 border border-[var(--border-subtle)] space-y-1">
                              <div className="font-bold tone-jade">
                                古典廟垣互容：{mr.planetA} × {mr.planetB}
                              </div>
                              <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8]">{mr.summary}</p>
                            </div>
                          ))}
                          {hellenisticAudit.royalStarHits.map((hit, i) => (
                            <div key={`star-${i}`} className="surface-card rounded-lg p-3 border border-[var(--border-subtle)] space-y-1">
                              <div className="font-bold tone-gold">
                                {hit.star.isRoyalWatcher ? "波斯皇家恆星" : "古典典籍恆星"}：{hit.star.nameZh}（{hit.planetName}合相 {hit.orbDeg}°）
                              </div>
                              <p className="text-[13px] text-[var(--text-main)]/90 leading-[1.8]">{hit.star.gift}</p>
                              <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                                原典試煉（{hit.star.sourceBook}）：{hit.star.ethicalTest}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* Classical Ptolemaic Essential Dignities (廟旺陷落) × Mutual Reception × Hellenistic Lots (福點/精神點) */}
                {(() => {
                  const classicalAudit = evaluateClassicalAstroDignities(chart);
                  return (
                    <div className="surface-elevated rounded-xl p-4 sm:p-5 space-y-4 border border-[var(--border-subtle)]">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2">
                          <Award className="w-4 h-4 tone-gold" />
                          古典七政先天尊貴度（廟旺陷落）× 希臘福點與精神點
                        </div>
                        <span className="tag-metric">
                          {deep.sect.type === "diurnal" ? "日生盤 (Day Chart)" : "夜生盤 (Night Chart)"}
                        </span>
                      </div>

                      {/* 7 Classical Planets Dignity Strip (Unified with deep.dignities scores & tags) */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                        {deep.dignities.map((d) => {
                          const pillCls =
                            d.score >= 3
                              ? "pill-jade"
                              : d.score < 0
                              ? "pill-cinnabar"
                              : "pill-gold";
                          return (
                            <div
                              key={d.key}
                              className="surface-card rounded-xl p-2.5 border border-[var(--border-subtle)] space-y-1 text-xs"
                            >
                              <div className="flex items-center justify-between gap-1">
                                <span className="font-bold text-[var(--text-main)]">
                                  {d.symbol} {d.name} · {d.sign.replace("座", "")}
                                </span>
                                <span className={`tag-slip font-bold ${pillCls}`}>
                                  {d.statusTag} {d.score >= 0 ? `+${d.score}` : d.score}
                                </span>
                              </div>
                              <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                                {d.plainComment}
                              </p>
                            </div>
                          );
                        })}
                      </div>

                      {classicalAudit.mutualReceptions.length > 0 && (
                        <div className="editorial-callout callout-jade text-xs space-y-1">
                          <strong className="tone-jade block">✦ 檢出古典「入廟互容」成格（Mutual Reception）</strong>
                          {classicalAudit.mutualReceptions.map((mr) => (
                            <p key={mr} className="text-[13px] leading-[1.8] text-[var(--text-main)]/92">
                              {mr}
                            </p>
                          ))}
                        </div>
                      )}

                      {(classicalAudit.planetaryJoys.length > 0 || classicalAudit.solarConditions.length > 0) && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                          {classicalAudit.planetaryJoys.length > 0 && (
                            <div className="editorial-callout callout-jade space-y-1">
                              <strong className="tone-jade block">✦ 古典「行星喜樂宮」（Planetary Joys）</strong>
                              {classicalAudit.planetaryJoys.map((joy) => (
                                <p key={joy} className="text-[13px] leading-[1.8] text-[var(--text-main)]/92">
                                  {joy}
                                </p>
                              ))}
                            </div>
                          )}
                          {classicalAudit.solarConditions.length > 0 && (
                            <div className="editorial-callout callout-gold space-y-1">
                              <strong className="tone-gold block">✦ 太陽焦點狀態（日心／灼傷／日光下）</strong>
                              {classicalAudit.solarConditions.map((sc) => (
                                <p key={sc} className="text-[13px] leading-[1.8] text-[var(--text-main)]/92">
                                  {sc}
                                </p>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Hellenistic Lot of Fortune & Lot of Spirit */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                        {[classicalAudit.lotOfFortune, classicalAudit.lotOfSpirit].map((lot, idx) => (
                          <div
                            key={lot.nameEn}
                            className={`editorial-callout ${idx === 0 ? "callout-gold" : "callout-indigo"} space-y-1`}
                          >
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <strong className={idx === 0 ? "tone-gold" : "tone-indigo"}>
                                {idx === 0 ? "⊗ " : "⊙ "}
                                {lot.name}
                              </strong>
                              <span className="tag-metric">
                                {lot.sign} {lot.degreeInSign}° · 第 {lot.house} 宮
                              </span>
                            </div>
                            <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/92">
                              {lot.meaning}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

            {/* TAB 2: Classical Essential Dignities, Planetary Joys & Mutual Receptions */}
            {deskTab === "dignities" && (
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="surface-elevated rounded-xl p-3.5 space-y-1 border-l-3 border-[var(--accent-gold)]">
                    <div className="font-bold tone-gold">命主星（Chart Ruler）與最終定位核心</div>
                    <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/92">
                      {deep.chartRuler.summary}
                      {deep.finalDispositor
                        ? ` 全盤最終定位星為【${deep.finalDispositor}】，掌握整張星盤的資源調度權。`
                        : " 全盤無單一入廟主星，屬於多核心分散運作、重視靈活整合的星盤結構。"}
                    </p>
                  </div>
                  {deep.solarConditions && deep.solarConditions.length > 0 && (
                    <div className="surface-elevated rounded-xl p-3.5 space-y-2 border-l-3 border-[var(--accent-gold)] md:col-span-2">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="font-bold tone-gold">
                          古典日光狀態（Cazimi 日心 / Combust 焦傷 / 日光下）
                        </div>
                        <span className="text-xs font-mono text-[var(--text-muted)]">
                          太陽距角實測 · 6 顆古典行星
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                        {deep.solarConditions.map((sc) => (
                          <div
                            key={sc.planet}
                            className="rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] p-2.5 space-y-1"
                          >
                            <div className="flex items-center justify-between gap-1.5">
                              <span className="font-semibold text-[length:var(--type-meta)] text-[var(--text-main)]">
                                {sc.symbol} {sc.name}
                              </span>
                              <span
                                className={`text-[length:var(--type-meta)] px-1.5 py-0.5 rounded font-semibold ${
                                  sc.severity === "peak"
                                    ? "pill-jade"
                                    : sc.severity === "caution"
                                    ? "pill-cinnabar"
                                    : sc.severity === "mild"
                                    ? "pill-gold"
                                    : "tag-neutral"
                                }`}
                              >
                                {sc.status} · {sc.distanceDeg}°
                              </span>
                            </div>
                            <p className="text-[13px] leading-[1.8] text-[var(--text-secondary)]">
                              {sc.insight}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="surface-elevated rounded-xl p-3.5 space-y-1 border-l-3 border-[var(--accent-jade)]">
                    <div className="font-bold tone-jade">
                      古典行星互容（Mutual Reception · {deep.mutualReceptions.length} 組）
                    </div>
                    {deep.mutualReceptions.length > 0 ? (
                      <div className="space-y-1.5">
                        {deep.mutualReceptions.map((mr) => (
                          <div key={mr.label} className="text-[13px] leading-[1.8]">
                            <span className="font-bold tone-cinnabar">{mr.label}：</span>
                            {mr.insight}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                        本命七大古典行星間無入廟互容，各行星按其定位星鏈依序運作；可優先放大下方尊貴分數為正值（+3 以上）的優勢星體。
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {deep.dignities.map((d) => {
                    const pObj = chart.planets.find((p) => p.key === d.key);
                    return (
                      <button
                        key={d.key}
                        type="button"
                        onClick={() => {
                          if (pObj) setSelectedPlanet(pObj);
                        }}
                        className="text-left surface-elevated rounded-xl p-3 space-y-1.5 border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] transition-all cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-serif-editorial font-bold text-sm">
                            {d.symbol} {d.name} · {d.sign.replace("座", "")}（{d.house}宮）
                          </span>
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                              d.score >= 3
                                ? "pill-jade"
                                : d.score < 0
                                ? "pill-cinnabar"
                                : "pill-gold"
                            }`}
                          >
                            {d.statusTag} {d.score >= 0 ? `+${d.score}` : d.score}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1 text-[length:var(--type-meta)]">
                          <span className={`px-1.5 py-0.5 rounded font-semibold ${d.inSect ? "pill-indigo" : "surface-card text-[var(--text-muted)]"}`}>
                            {d.sectLabel}
                          </span>
                          <span className="px-1.5 py-0.5 rounded surface-card text-[var(--text-muted)]">
                            定位星：{PLANET_SYMBOL[d.dispositor]}{PLANET_ZH_NAME[d.dispositor]}
                          </span>
                          {d.inJoy && (
                            <span className="px-1.5 py-0.5 rounded pill-gold font-bold">✦ 喜樂宮</span>
                          )}
                        </div>
                        <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{d.plainComment}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 3: Aspect Patterns + Interactive Ptolemaic Aspect Matrix Grid + Aspect List */}
            {deskTab === "patterns" && (
              <div className="space-y-4 text-xs">
                {/* Detected Chart Patterns (Grand Trine, T-Square, Stellium) */}
                {deep.patterns.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {deep.patterns.map((pat, idx) => (
                      <div
                        key={idx}
                        className={`rounded-2xl p-3.5 space-y-1.5 border ${
                          pat.tone === "harmony"
                            ? "surface-elevated border-[var(--accent-jade)]/45"
                            : pat.tone === "tension"
                            ? "surface-elevated border-[var(--accent-cinnabar)]/45"
                            : "antique-frame border-[var(--accent-gold)]/50"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="font-serif-editorial font-bold text-sm tone-gold">
                            ✦ {pat.type}
                          </span>
                          <div className="flex flex-wrap gap-1">
                            {pat.planets.map((pl) => (
                              <span key={pl} className="text-[length:var(--type-meta)] px-1.5 py-0.5 rounded-full pill-indigo font-semibold">
                                {pl}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="font-bold text-[var(--text-main)]">{pat.headline}</div>
                        <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{pat.advice}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Classical Ptolemaic Triangular Aspect Matrix Grid */}
                <div className="surface-elevated rounded-xl p-3.5 sm:p-4 space-y-2.5 overflow-x-auto mobile-scroll-x overscroll-x-contain">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="font-serif-editorial font-bold text-sm flex items-center gap-1.5">
                      <Grid3X3 className="w-4 h-4 tone-indigo" />
                      古典占星相位矩陣表（點擊相位符號即時高亮天文儀弦線）
                    </div>
                    <span className="text-xs text-[var(--text-muted)]">
                      ☌合 · △拱 · ⚹六分 · □刑 · ☍沖
                    </span>
                  </div>
                  <div className="min-w-[440px]">
                    <table className="w-full border-collapse text-center text-[length:var(--type-meta)]">
                      <tbody>
                        {chart.planets.slice(0, 10).map((rowP, rIdx) => (
                          <tr key={rowP.key}>
                            <td className="p-1 font-bold text-left whitespace-nowrap w-14 text-[var(--text-main)]">
                              {rowP.symbol} {rowP.name.replace("℞", "")}
                            </td>
                            {chart.planets.slice(0, 10).map((colP, cIdx) => {
                              if (cIdx > rIdx) {
                                return <td key={colP.key} className="p-1" />;
                              }
                              if (cIdx === rIdx) {
                                return (
                                  <td
                                    key={colP.key}
                                    className="p-1 rounded bg-[var(--accent-gold-bg)] font-bold tone-gold"
                                  >
                                    {rowP.symbol}
                                  </td>
                                );
                              }
                              const asp = findPairAspect(chart.aspects, rowP, colP);
                              const aspIdx = asp ? chart.aspects.indexOf(asp) : -1;
                              const meta = asp ? ASPECT_SHORT_GLYPH[asp.type] : null;
                              const isActive = aspIdx >= 0 && focusedAspectIdx === aspIdx;
                              return (
                                <td key={colP.key} className="p-0.5">
                                  {asp && meta ? (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setAspectFilter("all");
                                        setFocusedAspectIdx(isActive ? null : aspIdx);
                                        setSelectedPlanet(rowP);
                                      }}
                                      title={`${asp.planetA} ${asp.type} ${asp.planetB}（容許度 ${asp.orb}°）`}
                                      className={`w-full py-1 rounded-md font-bold cursor-pointer transition-all border ${
                                        isActive
                                          ? "btn-imperial border-transparent scale-105"
                                          : "surface-card border-[var(--border-subtle)] hover:border-[var(--accent-gold)]"
                                      }`}
                                    >
                                      <span className={isActive ? "" : meta.tone}>{meta.glyph}</span>
                                      <span className="block text-[length:var(--type-meta)] opacity-75 leading-none">{asp.orb}°</span>
                                    </button>
                                  ) : (
                                    <div className="h-7 rounded-md bg-[var(--bg-card)]/40 border border-[var(--border-subtle)]/35" />
                                  )}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Clickable Aspect Detail Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {chart.aspects.slice(0, 12).map((asp: NatalAspect, i: number) => {
                    const isHighlighted = focusedAspectIdx === i;
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => {
                          setAspectFilter("all");
                          setFocusedAspectIdx(isHighlighted ? null : i);
                          const pA = chart.planets.find((p) => `${p.symbol}${p.name}` === asp.planetA);
                          if (pA) setSelectedPlanet(pA);
                        }}
                        className={`text-left rounded-xl p-3 text-xs space-y-1 transition-all cursor-pointer border active:scale-[0.99] ${
                          isHighlighted
                            ? "antique-frame border-[var(--accent-cinnabar)] "
                            : "surface-elevated border-transparent hover:border-[var(--border-strong)]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold">
                            {asp.planetA} <span className="tone-gold">{asp.type}</span> {asp.planetB}
                          </span>
                          <span
                            className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-full font-semibold shrink-0 ${
                              asp.nature === "和諧"
                                ? "pill-jade"
                                : asp.nature === "張力"
                                ? "pill-cinnabar"
                                : "pill-gold"
                            }`}
                          >
                            {asp.nature} · {asp.orb}°
                          </span>
                        </div>
                        <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{asp.note}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 4: Hellenistic Lots (Arabic Parts) + Persian 75-Year Firdaria Timeline */}
            {deskTab === "lots_firdaria" && (
              <div className="space-y-5 text-xs">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="font-serif-editorial font-bold text-sm tone-gold">
                      希臘古典阿拉伯點（Hellenistic Lots · 依晝夜宗派自動校正公式）
                    </div>
                    <span className="text-xs px-2.5 py-0.5 rounded-full pill-gold font-semibold">
                      {deep.sect.type === "diurnal" ? "日生盤公式" : "夜生盤反轉公式"}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {deep.lots.map((lot) => (
                      <div key={lot.key} className="antique-frame rounded-xl p-3.5 space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-serif-editorial font-bold text-sm tone-cinnabar">
                            {lot.symbol} {lot.name}
                          </span>
                          <span className="text-xs px-2 py-0.5 rounded-full pill-indigo font-semibold">
                            {lot.signSymbol} {lot.sign} {lot.degree}° · 第 {lot.house} 宮
                          </span>
                        </div>
                        <div className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">公式：{lot.formula}</div>
                        <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/92">{lot.meaning}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 75-Year Firdaria Planetary Periods Timeline */}
                <div className="surface-elevated rounded-xl p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="font-serif-editorial font-bold text-sm flex items-center gap-1.5">
                        <Clock className="w-4 h-4 tone-indigo" />
                        波斯古典法達星限大運（Firdaria · 75 年行星輪值週期）
                      </div>
                      <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] mt-0.5">
                        {deep.firdaria.sectLabel}｜當前主限：
                        <strong className="tone-cinnabar">
                          {deep.firdaria.currentMajor.symbol} {deep.firdaria.currentMajor.zhName}（{deep.firdaria.currentMajor.startAge}–{deep.firdaria.currentMajor.endAge} 歲）
                        </strong>
                        {deep.firdaria.currentSub && (
                          <>
                            {" "}× 次限：
                            <strong className="tone-gold">
                              {deep.firdaria.currentSub.symbol} {deep.firdaria.currentSub.zhName}
                            </strong>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {deep.firdaria.timeline.map((item) => (
                      <div
                        key={`${item.planet}-${item.startAge}`}
                        className={`rounded-xl p-2.5 space-y-1 border transition-all ${
                          item.isCurrent
                            ? "antique-frame border-[var(--accent-cinnabar)] "
                            : "surface-card border-[var(--border-subtle)] opacity-85"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-semibold text-xs">
                            {item.symbol} {item.zhName}大限（{item.years}年）
                          </span>
                          <span
                            className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-full font-mono font-semibold ${
                              item.isCurrent ? "pill-cinnabar" : "surface-elevated text-[var(--text-muted)]"
                            }`}
                          >
                            {item.startAge}–{item.endAge} 歲
                          </span>
                        </div>
                        <p className="text-xs text-[var(--text-muted)] leading-snug">{item.theme}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: Classical Hellenistic Annual Profections & Vedic 27 Nakshatra */}
            {deskTab === "timing" && (
              <div className="space-y-4">
                {(annualProfection || vedicNakshatra) ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {annualProfection && (
                      <div className="antique-frame rounded-xl p-4 sm:p-5 space-y-3">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <h4 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-1.5">
                            <Sparkles className="w-4 h-4 tone-gold" />
                            古典希臘歲運推進法 · Annual Profections
                          </h4>
                          <span className="text-[length:var(--type-meta)] px-2.5 py-0.5 rounded-full pill-cinnabar font-semibold">
                            第 {annualProfection.activatedHouse} 宮主年
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2 text-xs">
                          <span className="px-2.5 py-1 rounded-lg surface-elevated font-semibold">
                            實歲 {annualProfection.age} 歲
                          </span>
                          <span className="px-2.5 py-1 rounded-lg pill-gold font-bold">
                            啟動星座：{annualProfection.profectedSign}
                          </span>
                          <span className="px-2.5 py-1 rounded-lg pill-indigo font-bold">
                            年度主星：{annualProfection.timeLord}
                          </span>
                        </div>
                        <div className="text-sm font-serif-editorial font-bold tone-cinnabar">
                          年度主軸：{annualProfection.theme}
                        </div>
                        <p className="text-[13px] sm:text-sm leading-[1.8] surface-elevated rounded-xl p-3 text-[var(--text-main)]/92">
                          {annualProfection.plainGuide}
                        </p>
                        {annualProfection.lordActivationAdvice && (
                          <div className="rounded-xl p-3 surface-elevated border-l-2 border-[var(--accent-gold)] space-y-1">
                            <div className="flex items-center justify-between gap-2 flex-wrap text-[length:var(--type-meta)]">
                              <span className="font-bold tone-gold">年度主星實盤定位（希臘古典歲運推進法）</span>
                              {annualProfection.lordNatalHouse && annualProfection.lordNatalSign && (
                                <span className="font-mono text-xs px-2 py-0.5 rounded-full pill-gold font-semibold">
                                  本命第 {annualProfection.lordNatalHouse} 宮 · {annualProfection.lordNatalSign}
                                </span>
                              )}
                            </div>
                            <p className="text-[13px] leading-[1.8] text-[var(--text-main)]">
                              {annualProfection.lordActivationAdvice}
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    {vedicNakshatra && (
                      <div className="antique-frame rounded-xl p-4 sm:p-5 space-y-3">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <h4 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-1.5">
                            <Orbit className="w-4 h-4 tone-indigo" />
                            印度占星 27 月宿 · Vedic Nakshatra
                          </h4>
                          <span className="text-[length:var(--type-meta)] px-2.5 py-0.5 rounded-full pill-indigo font-semibold">
                            Lahiri 恆星歲差
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2 text-xs">
                          <span className="px-2.5 py-1 rounded-lg pill-gold font-bold">
                            第 {vedicNakshatra.index} 宿・{vedicNakshatra.nameZh} ({vedicNakshatra.nameEn})
                          </span>
                          <span className="px-2.5 py-1 rounded-lg surface-elevated font-mono font-semibold">
                            第 {vedicNakshatra.pada} 區 · {vedicNakshatra.siderealMoonDeg}°
                          </span>
                          <span className="px-2.5 py-1 rounded-lg pill-jade font-bold">
                            主宰星：{vedicNakshatra.ruler}
                          </span>
                        </div>
                        <div className="text-sm font-serif-editorial font-bold tone-indigo">
                          靈魂潛能與天賦底色
                        </div>
                        <p className="text-[13px] sm:text-sm leading-[1.8] surface-elevated rounded-xl p-3 text-[var(--text-main)]/92">
                          {vedicNakshatra.gift}（印度古占以「恆星黃道月亮落宿」觀察一個人的內心本能、潛意識情緒與人際磁場，與西洋回歸黃道星盤形成跨維度互補。）
                        </p>
                        {(vedicNakshatra.panchang || vedicNakshatra.navamshaMoon || vedicNakshatra.sadeSati) && (
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-1">
                            {vedicNakshatra.panchang && (
                              <div className="surface-elevated rounded-xl p-3 space-y-1.5 border border-[var(--border-soft)]">
                                <div className="flex items-center justify-between gap-1 flex-wrap">
                                  <span className="text-[length:var(--type-meta)] font-semibold tone-gold">Panchangam 五曜曆法</span>
                                  <span className="tag-slip text-[length:var(--type-meta)]">{vedicNakshatra.panchang.yogaQuality}</span>
                                </div>
                                <div className="text-xs font-semibold text-[var(--text-main)]">
                                  {vedicNakshatra.panchang.tithiNameZh} · {vedicNakshatra.panchang.yogaNameZh}
                                </div>
                                <p className="text-[13px] leading-[1.8] text-[var(--text-muted)]">
                                  {vedicNakshatra.panchang.tithiEssence}
                                </p>
                              </div>
                            )}
                            {vedicNakshatra.navamshaMoon && (
                              <div className="surface-elevated rounded-xl p-3 space-y-1.5 border border-[var(--border-soft)]">
                                <div className="flex items-center justify-between gap-1 flex-wrap">
                                  <span className="text-[length:var(--type-meta)] font-semibold tone-indigo">D9 九分盤月亮</span>
                                  <span className="tag-slip text-[length:var(--type-meta)]">{vedicNakshatra.navamshaMoon.sanskrit}</span>
                                </div>
                                <div className="text-xs font-semibold text-[var(--text-main)]">
                                  {vedicNakshatra.navamshaMoon.signZh}
                                </div>
                                <p className="text-[13px] leading-[1.8] text-[var(--text-muted)]">
                                  {vedicNakshatra.navamshaMoon.dharmaTheme}
                                </p>
                              </div>
                            )}
                            {vedicNakshatra.sadeSati && (
                              <div className="surface-elevated rounded-xl p-3 space-y-1.5 border border-[var(--border-soft)]">
                                <div className="flex items-center justify-between gap-1 flex-wrap">
                                  <span className="text-[length:var(--type-meta)] font-semibold tone-jade">Sade Sati 土星七年半</span>
                                  <span className={`tag-slip text-[length:var(--type-meta)] ${vedicNakshatra.sadeSati.phase === "peak" ? "pill-cinnabar" : vedicNakshatra.sadeSati.phase === "clear" ? "pill-jade" : "pill-gold"}`}>
                                    {vedicNakshatra.sadeSati.severity}
                                  </span>
                                </div>
                                <div className="text-xs font-semibold text-[var(--text-main)]">
                                  {vedicNakshatra.sadeSati.labelZh}
                                </div>
                                <p className="text-[13px] leading-[1.8] text-[var(--text-muted)]">
                                  {vedicNakshatra.sadeSati.strategy}
                                </p>
                              </div>
                            )}
                          </div>
                        )}
                        {vedicNakshatra.vimshottari && (
                          <div className="rounded-xl p-3.5 surface-elevated border-l-2 border-[var(--accent-indigo)] space-y-2 mt-2">
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <span className="text-xs font-semibold tone-indigo">
                                Vimshottari 大運 × 流年次運（Mahadasha × Antardasha）
                              </span>
                              <span className="text-xs font-mono px-2 py-0.5 rounded-full pill-indigo font-semibold">
                                {vedicNakshatra.vimshottari.mahadashaRuler} × {vedicNakshatra.vimshottari.antardashaRuler}
                              </span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[length:var(--type-meta)]">
                              <div className="rounded-lg px-2.5 py-1.5 surface-card">
                                <span className="text-[var(--text-muted)]">大運區間：</span>
                                <strong className="font-mono">{vedicNakshatra.vimshottari.mahadashaPeriod}</strong>
                              </div>
                              <div className="rounded-lg px-2.5 py-1.5 surface-card">
                                <span className="text-[var(--text-muted)]">流年次運：</span>
                                <strong className="font-mono">{vedicNakshatra.vimshottari.antardashaPeriod}</strong>
                              </div>
                            </div>
                            <p className="text-[13px] leading-[1.8] text-[var(--text-main)]">
                              {vedicNakshatra.vimshottari.combinedAdvice}
                            </p>
                            {vedicNakshatra.vimshottari.antarGuidance && (
                              <ClassicalProseBlock
                                canon={vedicNakshatra.vimshottari.antarGuidance.title}
                                citation={vedicNakshatra.vimshottari.antarGuidance.citation}
                                bridge={vedicNakshatra.vimshottari.antarGuidance.guidance}
                                collapsibleCanon
                              />
                            )}
                          </div>
                        )}
                      </div>
                    )}
                    {vedicNakshatra && (
                      <VedicTarabalaCard
                        siderealMoonDeg={vedicNakshatra.siderealMoonDeg}
                        natalNakshatraName={`${vedicNakshatra.nameZh} (${vedicNakshatra.nameEn})`}
                      />
                    )}
                    {(() => {
                      const spiritLot = deep.lots.find((l) => l.key === "spirit");
                      const fortuneLot = deep.lots.find((l) => l.key === "fortune");
                      if (!spiritLot || !fortuneLot) return null;
                      const targetYr = new Date().getFullYear();
                      const birthYr = targetYr - (annualProfection?.age ?? 30);
                      return (
                        <ZodiacalReleasingCard
                          spiritLongitude={spiritLot.longitude}
                          fortuneLongitude={fortuneLot.longitude}
                          birthYear={birthYr}
                          targetYear={targetYr}
                        />
                      );
                    })()}
                  </div>
                ) : (
                  <div className="text-center py-8 text-xs text-[var(--text-muted)]">
                    完成完整生辰排盤後將顯示希臘歲運與印度月宿詳解
                  </div>
                )}
              </div>
            )}
            {/* TAB: Qizheng Siyu & Astrocartography */}
            {deskTab === "qizheng_acg" && (
              <QizhengAcgSection
                qizhengSiyu={chart.qizhengSiyu}
                astrocartography={chart.astrocartography}
              />
            )}

            {/* TAB: 36 Hellenistic Decans × 15 Medieval Behenian Fixed Stars × Vimshottari & 5-Year Profections */}
            {deskTab === "classics_patterns" && (
              <div className="space-y-4">
                {(() => {
        const classics = analyzeAstroClassics({
          planets: chart.planets,
          ascendantSign: chart.ascendantSign,
          ascendantDegree: chart.ascendantDegree,
        });
        const decanCards = [
          classics.sunDecan ? { role: "太陽主旬（靈魂主軸）", decan: classics.sunDecan, tone: "pill-gold" } : null,
          classics.moonDecan ? { role: "月亮主旬（內在潛能）", decan: classics.moonDecan, tone: "pill-indigo" } : null,
          classics.ascDecan ? { role: "上升主旬（外顯氣場）", decan: classics.ascDecan, tone: "pill-jade" } : null,
        ].filter(Boolean) as Array<{ role: string; decan: NonNullable<typeof classics.sunDecan>; tone: string }>;

        if (decanCards.length === 0 && classics.fixedStarHits.length === 0) return null;

        return (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="font-serif-editorial font-bold text-sm sm:text-base flex items-center gap-2">
                  <Star className="w-4 h-4 tone-gold shrink-0" />
                  古典占星原典：36 黃道十度區間（Decans × 塔羅共振）× 《Picatrix》15 顆貝赫尼亞恆星
                </h4>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  依據你的真黃道經度精準檢索古典 36 旬度（每 10° 一旬，對接小阿爾克那 2–10）與 15 顆皇家恆星合相（容許度 ≤ 2.2°）。
                </p>
              </div>
              <span className="text-[length:var(--type-meta)] px-2.5 py-0.5 rounded-full pill-indigo font-semibold">
                {classics.fixedStarHits.length > 0
                  ? `偵測到 ${classics.fixedStarHits.length} 組恆星合相`
                  : "三軸旬度已定位"}
              </span>
            </div>

            {/* 36 Decans (Sun / Moon / ASC) */}
            <MotionStaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {decanCards.map(({ role, decan, tone }) => (
                <MotionStaggerItem key={role}>
                  <div className="surface-card card-interactive rounded-xl p-4 border border-[var(--border-subtle)] space-y-2.5 h-full">
                    <div className="flex items-center justify-between gap-1.5 flex-wrap">
                      <span className={`text-[length:var(--type-meta)] px-2.5 py-0.5 rounded-full font-semibold ${tone}`}>
                        {role}
                      </span>
                      <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
                        {decan.startLon}°–{decan.endLon}°
                      </span>
                    </div>
                    <div className="font-serif-editorial font-bold text-sm sm:text-[15px] text-[var(--text-main)] tracking-wide">
                      {decan.signZh}第 {decan.decanNum} 旬 · 「{decan.titleZh}」
                    </div>
                    <div className="flex flex-wrap gap-1.5 text-xs">
                      <span className="px-2 py-0.5 rounded surface-elevated font-semibold">
                        迦勒底主星：{decan.chaldeanRulerZh}
                      </span>
                      <span className="px-2 py-0.5 rounded pill-cinnabar font-bold">
                        塔羅共振：{decan.tarotCardZh}
                      </span>
                    </div>
                    <p className="text-[13px] text-[var(--text-muted)] font-serif-editorial tracking-wide leading-[1.8]">
                      《Picatrix》星象意象：{decan.classicalImagery}
                    </p>
                    <p className="text-[13px] sm:text-[13px] leading-[1.8] text-[var(--text-main)]/92">
                      {decan.modernTrait}
                    </p>
                  </div>
                </MotionStaggerItem>
              ))}
            </MotionStaggerGrid>

            {/* 15 Medieval Behenian Fixed Stars Conjunctions */}
            {classics.fixedStarHits.length > 0 ? (
              <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
                <div className="text-xs font-serif-editorial font-semibold tone-gold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  本命星體 × 中世紀《Picatrix》貝赫尼亞恆星精準合相
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {classics.fixedStarHits.map((hit) => (
                    <div
                      key={`${hit.planetName}-${hit.star.id}`}
                      className="surface-elevated rounded-xl p-3 border border-[var(--accent-gold)]/35 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="text-xs font-semibold text-[var(--text-main)]">
                          {hit.planetName} ☌ {hit.star.nameZh} ({hit.star.nameEn})
                        </span>
                        <span className="text-[length:var(--type-meta)] font-mono px-2 py-0.5 rounded pill-gold font-semibold">
                          誤差 {hit.orbDeg}° · {hit.star.constellationZh}
                        </span>
                      </div>
                      <div className="text-[length:var(--type-meta)] font-semibold tone-cinnabar">
                        ✦ {hit.star.classicalBlessing}
                      </div>
                      <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/90">
                        {hit.star.modernGuidance}
                      </p>
                      <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                        托勒密星性：{hit.star.nature} ｜ 《Picatrix》對應聖石：{hit.star.picatrixStone} ｜ 對應香草：{hit.star.picatrixHerb}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-[length:var(--type-meta)] surface-elevated rounded-xl px-3.5 py-2.5 text-[var(--text-muted)]">
                ✦ 已掃描全部 15 顆中世紀貝赫尼亞皇家恆星（畢宿五、天狼星、軒轅十四、角宿一、心宿二、織女星、北落師門等，容許度 ≤ 2.2°）：本命主軸星體以純淨行星相位與上方三軸黃道旬度（Decans）主導表現。
              </div>
            )}

            {/* Vedic Jyotish 120-Year Vimshottari Mahadasha Timeline */}
            {vedicNakshatra && (() => {
              const targetYr = new Date().getFullYear();
              const birthYr = targetYr - (annualProfection?.age ?? 30);
              const dasha = calculateVimshottariTimeline({
                siderealMoonDeg: vedicNakshatra.siderealMoonDeg,
                birthYear: birthYr,
                targetYear: targetYr,
              });
              const cur = dasha.currentMahadasha;
              return (
                <div className="space-y-3 pt-3 border-t border-[var(--border-subtle)]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs sm:text-sm font-serif-editorial font-semibold tone-indigo flex items-center gap-1.5">
                      <Orbit className="w-4 h-4" />
                      印度吠陀《BPHS》120 年九大行星大運（Vimshottari Mahadasha）
                    </div>
                    <span className="text-xs px-2.5 py-0.5 rounded-full pill-gold font-semibold">
                      當下主運：{cur.planet.nameZh}大運 × {dasha.currentAntardashaPlanet.nameZh}小運
                    </span>
                  </div>

                  {/* Active Mahadasha Card */}
                  <div className="surface-card rounded-xl p-3.5 border border-[var(--accent-indigo)]/35 space-y-2 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                        {cur.planet.nameZh}（{cur.planet.sanskrit}）大運 · {cur.startAge}–{cur.endAge} 歲（{Math.round(cur.startYear)}–{Math.round(cur.endYear)}）
                      </span>
                      <span className="text-xs font-mono text-[var(--text-muted)]">
                        出生第 {dasha.birthNakshatraIndex} 宿起運（{dasha.birthRuler.nameZh}）
                      </span>
                    </div>
                    <div className="font-semibold tone-indigo">✦ 主軸課題：{cur.planet.coreTheme}</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div className="surface-elevated rounded-lg p-2.5">
                        <strong className="tone-jade">▸ 事業財富紅利：</strong>
                        {cur.planet.careerWealth}
                      </div>
                      <div className="surface-elevated rounded-lg p-2.5">
                        <strong className="tone-cinnabar">▸ 週期風控提醒：</strong>
                        {cur.planet.cautionNote}
                      </div>
                    </div>
                    {dasha.antarGuidance && (
                      <ClassicalProseBlock
                        canon={dasha.antarGuidance.title}
                        citation={dasha.antarGuidance.citation}
                        bridge={dasha.antarGuidance.guidance}
                        action={dasha.currentAntardashaPlanet.antarGuidance}
                        collapsibleCanon
                      />
                    )}
                  </div>

                  {/* Visual 9-Planet 120-Year Dasha Strip */}
                  <div className="grid grid-cols-3 sm:grid-cols-9 gap-1.5">
                    {dasha.periods.map((p) => (
                      <div
                        key={`${p.planet.id}-${p.startAge}`}
                        className={`rounded-lg p-2 text-center border text-[length:var(--type-meta)] transition-all ${
                          p.isCurrent
                            ? "pill-gold border-[var(--accent-gold)] font-semibold"
                            : "surface-elevated border-[var(--border-subtle)] text-[var(--text-muted)]"
                        }`}
                      >
                        <div className="truncate font-bold">{p.planet.nameZh.split("（")[0]}</div>
                        <div className="font-mono text-xs opacity-85">
                          {p.startAge}-{p.endAge}歲
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>
        );
      })()}
              </div>
            )}
          </m.div>
        </AnimatePresence>
      </section>

      {/* Western Aspect Patterns, Vedic Classical Yogas & Hellenistic Annual Profections */}
      {deskTab === "classics_patterns" && (
        <AstroPatternsAndProfectionCard chart={chart} annualProfection={annualProfection} />
      )}

      {/* Three-Lens Astrology Reference: Hellenistic x Psychological x Evolutionary (Lazy via /api/kb?section=schools&system=astro) */}
      <MultiSchoolCompareCard
        system="astro"
        highlightKeywords={[chart.sunSign, chart.moonSign, chart.ascendantSign]}
      />
    </div>
  );
}
