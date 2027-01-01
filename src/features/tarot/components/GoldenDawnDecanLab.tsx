"use client";

import React, { useMemo, useState } from "react";
import {
  TAROT_78_DECK,
  getTarotArtworkPath,
  type TarotCardDef,
  type TarotElement,
} from "../core";
import {
  GOLDEN_DAWN_36_DECANS,
  evaluateThreeCardDignity,
  getActiveDecanForDate,
  getDecanByCardId,
  type ChaldeanPlanet,
  type GoldenDawnDecan,
} from "../core/goldenDawnDecansDB";
import { useTarotApp } from "../app/TarotProvider";
import {
  BookOpen,
  Compass,
  Dices,
  RotateCw,
  Scale,
  Sparkles,
} from "lucide-react";

const ELEMENT_WHEEL_COLOR: Record<TarotElement, { fill: string; active: string; badge: string }> = {
  火: { fill: "#b04038", active: "#c85249", badge: "bg-[#b04038]/14 text-[#b04038]" },
  土: { fill: "#9c7e47", active: "var(--gold-on-dark)", badge: "bg-[var(--gold-on-dark)]/20 text-[#7d6230] dark:text-[#e8d5b3]" },
  風: { fill: "#284664", active: "#3b658f", badge: "bg-[#284664]/14 text-[#284664] dark:text-[#9ec0e0]" },
  水: { fill: "#3c6e67", active: "#4f8d84", badge: "bg-[#3c6e67]/14 text-[#3c6e67] dark:text-[#9bd3ca]" },
};

const PLANET_FILTERS: Array<"全部" | ChaldeanPlanet> = [
  "全部",
  "火星",
  "太陽",
  "金星",
  "水星",
  "月亮",
  "土星",
  "木星",
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeRingSector(
  cx: number,
  cy: number,
  rInner: number,
  rOuter: number,
  startAngle: number,
  endAngle: number
) {
  const p1 = polarToCartesian(cx, cy, rOuter, startAngle);
  const p2 = polarToCartesian(cx, cy, rOuter, endAngle);
  const p3 = polarToCartesian(cx, cy, rInner, endAngle);
  const p4 = polarToCartesian(cx, cy, rInner, startAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${rInner} ${rInner} 0 ${largeArc} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

const CARD_MAP = new Map<string, TarotCardDef>(
  TAROT_78_DECK.map((c) => [c.id, c])
);

export function GoldenDawnDecanLab() {
  const { openAtlasCard, settings, platform } = useTarotApp();

  const todayDecan = useMemo(() => getActiveDecanForDate(), []);
  const [selectedDecanIdx, setSelectedDecanIdx] = useState<number>(todayDecan.index);
  const [planetFilter, setPlanetFilter] = useState<"全部" | ChaldeanPlanet>("全部");

  // 3-Card Elemental Dignity Engine State
  const [leftId, setLeftId] = useState<string>("wands-2");
  const [centerId, setCenterId] = useState<string>("swords-3");
  const [rightId, setRightId] = useState<string>("cups-2");
  const [leftRev, setLeftRev] = useState(false);
  const [centerRev, setCenterRev] = useState(false);
  const [rightRev, setRightRev] = useState(false);

  const activeDecan: GoldenDawnDecan =
    GOLDEN_DAWN_36_DECANS[selectedDecanIdx] || todayDecan;
  const decanCard = CARD_MAP.get(activeDecan.cardId) || TAROT_78_DECK[0];
  const signMajorCard = CARD_MAP.get(activeDecan.signMajorId) || TAROT_78_DECK[4];
  const rulerMajorCard = CARD_MAP.get(activeDecan.rulerMajorId) || TAROT_78_DECK[16];

  const leftCard = CARD_MAP.get(leftId) || TAROT_78_DECK[0];
  const centerCard = CARD_MAP.get(centerId) || TAROT_78_DECK[1];
  const rightCard = CARD_MAP.get(rightId) || TAROT_78_DECK[2];

  const dignityReport = useMemo(
    () =>
      evaluateThreeCardDignity(leftCard, centerCard, rightCard, {
        leftReversed: leftRev,
        centerReversed: centerRev,
        rightReversed: rightRev,
      }),
    [leftCard, centerCard, rightCard, leftRev, centerRev, rightRev]
  );

  const handleSelectDecan = (idx: number) => {
    setSelectedDecanIdx(idx);
    if (settings.enableHaptics) platform.haptic("selection").catch(() => {});
  };

  const handleRandomTriplet = () => {
    const pool = [...TAROT_78_DECK];
    for (let i = pool.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    setLeftId(pool[0].id);
    setCenterId(pool[1].id);
    setRightId(pool[2].id);
    setLeftRev(settings.allowReversed && Math.random() < 0.28);
    setCenterRev(settings.allowReversed && Math.random() < 0.28);
    setRightRev(settings.allowReversed && Math.random() < 0.28);
    if (settings.enableSound) platform.playTone("flip");
    if (settings.enableHaptics) platform.haptic("light").catch(() => {});
  };

  const handleLoadDecanTriplet = () => {
    setLeftId(activeDecan.signMajorId);
    setCenterId(activeDecan.cardId);
    setRightId(activeDecan.rulerMajorId);
    setLeftRev(false);
    setCenterRev(false);
    setRightRev(false);
    if (settings.enableHaptics) platform.haptic("selection").catch(() => {});
  };

  const verdictToneClass =
    dignityReport.verdict === "well_dignified" || dignityReport.verdict === "supported"
      ? "border-[#3c6e67]/45 bg-[#3c6e67]/12 text-[#3c6e67] dark:text-[#9bd3ca]"
      : dignityReport.verdict === "ill_dignified" || dignityReport.verdict === "weakened"
      ? "border-[#b04038]/45 bg-[#b04038]/12 text-[#b04038]"
      : "border-[var(--gold-on-dark)]/55 bg-[var(--gold-on-dark)]/15 text-[var(--text-main)]";

  return (
    <div className="space-y-5">
      {/* PART A: Interactive Golden Dawn 36-Decan Wheel */}
      <section className="surface-card rounded-[3px] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[length:var(--type-meta)] uppercase tracking-[0.2em] font-display-latin text-[var(--accent-starlight)]">
              GOLDEN DAWN · 36 DECANS WHEEL
            </p>
            <h2 className="text-[18px] font-serif-editorial font-semibold text-[var(--text-main)] mt-0.5 inline-flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-[var(--gold-on-dark)]" />
              黃金黎明 36 旬度黃道對應輪
            </h2>
            <p className="text-[13px] text-[var(--text-secondary)] mt-0.5 leading-relaxed">
              依《Book T》與《Liber 777》將黃道 360° 劃為 36 旬，每 10° 對應一張小阿爾克那 2–10 與一顆迦勒底守護星。
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleSelectDecan(todayDecan.index)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] text-[12px] font-semibold bg-[#284664] text-[#f7f2e8] border border-[var(--gold-on-dark)]/55 hover:bg-[#315477] transition-colors touch-manipulation shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5 text-[var(--gold-on-dark)]" />
            今日太陽旬度：{todayDecan.sign} {todayDecan.decanRoman}
          </button>
        </div>

        {/* Chaldean Planet Filter Strip (Zero hidden horizontal scroll) */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[12px] text-[var(--text-muted)] shrink-0 mr-1">
            迦勒底守護星高亮：
          </span>
          {PLANET_FILTERS.map((planet) => (
            <button
              key={planet}
              type="button"
              onClick={() => setPlanetFilter(planet)}
              className={`min-h-[40px] sm:min-h-[32px] px-2.5 py-1 rounded-[4px] text-[12px] font-medium whitespace-nowrap border transition-colors touch-manipulation shrink-0 ${
                planetFilter === planet
                  ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/55"
                  : "bg-[var(--bg-reading-well)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
              }`}
            >
              {planet}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Interactive 36-Segment SVG Wheel */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <svg
              viewBox="0 0 320 320"
              className="w-full max-w-[310px] h-auto select-none"
              role="img"
              aria-label="黃金黎明 36 旬度互動黃道輪盤"
            >
              {/* Outer 12 Zodiac Sign Ring */}
              {Array.from({ length: 12 }).map((_, signIdx) => {
                const start = signIdx * 30;
                const end = start + 30;
                const sample = GOLDEN_DAWN_36_DECANS[signIdx * 3];
                const labelPos = polarToCartesian(160, 160, 142, start + 15);
                const isActiveSign = Math.floor(activeDecan.index / 3) === signIdx;
                return (
                  <g key={sample.sign}>
                    <path
                      d={describeRingSector(160, 160, 128, 154, start, end)}
                      fill={isActiveSign ? "#284664" : "var(--bg-reading-well)"}
                      stroke="var(--border-strong)"
                      strokeWidth="0.9"
                    />
                    <text
                      x={labelPos.x}
                      y={labelPos.y}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize="9.5"
                      fontWeight={isActiveSign ? "700" : "500"}
                      fill={isActiveSign ? "#f7f2e8" : "var(--text-secondary)"}
                    >
                      {sample.sign.slice(0, 2)}
                    </text>
                  </g>
                );
              })}

              {/* Middle 36 Decan Interactive Wedges */}
              {GOLDEN_DAWN_36_DECANS.map((dec) => {
                const start = dec.index * 10;
                const end = start + 10;
                const isSelected = dec.index === activeDecan.index;
                const isToday = dec.index === todayDecan.index;
                const matchesPlanet =
                  planetFilter === "全部" || dec.ruler === planetFilter;
                const palette = ELEMENT_WHEEL_COLOR[dec.signElement];
                return (
                  <path
                    key={dec.cardId}
                    d={describeRingSector(160, 160, 74, 125, start + 0.35, end - 0.35)}
                    fill={isSelected ? palette.active : palette.fill}
                    fillOpacity={isSelected ? 1 : matchesPlanet ? 0.68 : 0.16}
                    stroke={isSelected ? "#f7f2e8" : isToday ? "var(--gold-on-dark)" : "var(--bg-card)"}
                    strokeWidth={isSelected ? "2" : isToday ? "1.6" : "0.8"}
                    className="cursor-pointer transition-opacity hover:opacity-100"
                    onClick={() => handleSelectDecan(dec.index)}
                  >
                    <title>
                      {dec.sign} {dec.decanRoman}（{dec.dateRange}）· {dec.ruler} · {dec.bookTTitle}
                    </title>
                  </path>
                );
              })}

              {/* Center Hub */}
              <circle
                cx="160"
                cy="160"
                r="66"
                fill="var(--bg-card)"
                stroke="var(--gold-on-dark)"
                strokeWidth="1.2"
              />
              <text
                x="160"
                y="142"
                textAnchor="middle"
                fontSize="10"
                fill="var(--text-muted)"
              >
                {activeDecan.dateRange}
              </text>
              <text
                x="160"
                y="160"
                textAnchor="middle"
                fontSize="14"
                fontWeight="700"
                fill="var(--text-main)"
              >
                {activeDecan.sign} {activeDecan.decanRoman}
              </text>
              <text
                x="160"
                y="178"
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                fill="var(--gold-on-dark)"
              >
                {decanCard.name} · {activeDecan.ruler}
              </text>
            </svg>
            <div className="flex flex-wrap items-center justify-center gap-2 mt-2 text-[length:var(--type-meta)] text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#b04038]" /> 火象
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#9c7e47]" /> 土象
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#284664]" /> 風象
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#3c6e67]" /> 水象
              </span>
            </div>
          </div>

          {/* Right: Selected Decan Inspector & 3-Card Astrological Chain */}
          <div className="lg:col-span-7 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={`px-2 py-0.5 rounded-md text-[length:var(--type-meta)] font-semibold ${
                    ELEMENT_WHEEL_COLOR[activeDecan.signElement].badge
                  }`}
                >
                  {activeDecan.sign} {activeDecan.degreeRange}（{activeDecan.modality}
                  {activeDecan.signElement}）
                </span>
                <span className="px-2 py-0.5 rounded-md text-[length:var(--type-meta)] font-medium bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                  迦勒底守護：{activeDecan.ruler}
                </span>
                <span className="text-[length:var(--type-meta)] text-[var(--text-muted)] tabular-nums">
                  {activeDecan.dateRange}
                </span>
              </div>
              <button
                type="button"
                onClick={handleLoadDecanTriplet}
                className="text-[12px] font-medium text-[var(--accent-starlight)] hover:underline"
              >
                帶入下方三牌試算器
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-start gap-4">
              <button
                type="button"
                onClick={() => openAtlasCard(decanCard.id)}
                title={`前往牌典查看 ${decanCard.name}`}
                className="shrink-0 touch-manipulation group"
              >
                <img width={900} height={1539}
                  src={getTarotArtworkPath(decanCard.id)}
                  alt={decanCard.name}
                  className="w-24 sm:w-28 aspect-[100/171] rounded-[3px] object-cover bg-[#0e0d0b] transition-transform group-hover:scale-[1.03]"
                />
              </button>
              <div className="min-w-0 flex-1 space-y-2">
                <div>
                  <div className="text-[length:var(--type-meta)] font-display-latin tracking-wider text-[var(--gold-on-dark)] font-semibold">
                    {activeDecan.bookTTitleEn}
                  </div>
                  <h3 className="text-[18px] font-serif-editorial font-semibold text-[var(--text-main)]">
                    {decanCard.name} — {activeDecan.bookTTitle}
                  </h3>
                </div>
                <p className="text-[13.5px] text-[var(--text-secondary)] leading-[1.75]">
                  {activeDecan.essence}
                </p>
                <button
                  type="button"
                  onClick={() => openAtlasCard(decanCard.id)}
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[var(--accent-starlight)] hover:underline"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  在牌典詳閱《{decanCard.name}》原典全義
                </button>
              </div>
            </div>

            {/* 3-Card Golden Dawn Lineage: Sign Major -> Decan Pip -> Planet Major */}
            <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2">
              <div className="text-[12px] font-semibold text-[var(--text-muted)]">
                本旬星象大牌聯動
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  { label: `星座大牌 · ${activeDecan.sign}`, card: signMajorCard },
                  { label: `守護星大牌 · ${activeDecan.ruler}`, card: rulerMajorCard },
                ].map((link) => (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() => openAtlasCard(link.card.id)}
                    className="flex items-center gap-2.5 rounded-[3px] bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--accent-starlight)] p-2 text-left transition-colors touch-manipulation"
                  >
                    <img width={900} height={1539}
                      src={getTarotArtworkPath(link.card.id)}
                      alt={link.card.name}
                      className="w-9 aspect-[100/171] rounded object-cover bg-[#0e0d0b] shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">{link.label}</div>
                      <div className="text-[13.5px] font-semibold text-[var(--text-main)] truncate">
                        {link.card.name}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PART B: 78-Card Golden Dawn 3-Card Elemental Dignities Engine */}
      <section className="surface-card rounded-[3px] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[length:var(--type-meta)] uppercase tracking-[0.2em] font-display-latin text-[var(--accent-starlight)]">
              BOOK T · ELEMENTAL DIGNITIES ENGINE
            </p>
            <h2 className="text-[18px] font-serif-editorial font-semibold text-[var(--text-main)] mt-0.5 inline-flex items-center gap-1.5">
              <Scale className="w-4 h-4 text-[var(--gold-on-dark)]" />
              78 張真牌「三牌元素尊貴」互動推演
            </h2>
            <p className="text-[13px] text-[var(--text-secondary)] mt-0.5 leading-relaxed">
              任選三張實際牌面（左鄰－核心主牌－右鄰），自動演算黃金黎明元素生剋強度與旬度／守護星共振；請記住元素尊貴屬第四順位輔助校準，永不覆蓋主牌本身原義。
            </p>
          </div>
          <button
            type="button"
            onClick={handleRandomTriplet}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[3px] text-[12.5px] font-medium border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] text-[var(--text-main)] hover:border-[var(--accent-starlight)] transition-colors touch-manipulation shrink-0"
          >
            <Dices className="w-3.5 h-3.5 text-[var(--gold-on-dark)]" />
            隨機三牌實戰
          </button>
        </div>

        {/* 3-Card Selector Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {(
            [
              {
                role: "左鄰牌（環境／成因）",
                card: leftCard,
                rev: leftRev,
                setId: setLeftId,
                toggleRev: () => setLeftRev((v) => !v),
                isCenter: false,
              },
              {
                role: "核心主牌（被修飾主體）",
                card: centerCard,
                rev: centerRev,
                setId: setCenterId,
                toggleRev: () => setCenterRev((v) => !v),
                isCenter: true,
              },
              {
                role: "右鄰牌（趨勢／外部影響）",
                card: rightCard,
                rev: rightRev,
                setId: setRightId,
                toggleRev: () => setRightRev((v) => !v),
                isCenter: false,
              },
            ] as const
          ).map((slot) => {
            const dec = getDecanByCardId(slot.card.id);
            return (
              <div
                key={slot.role}
                className={`rounded-[3px] p-3.5 space-y-2.5 border ${
                  slot.isCenter
                    ? "border-[var(--gold-on-dark)] bg-[var(--bg-card-elevated)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-reading-well)]"
                }`}
              >
                <div className="text-[12px] font-semibold text-[var(--text-muted)]">
                  {slot.role}
                </div>
                <div className="flex items-center gap-1.5">
                  <select
                    value={slot.card.id}
                    onChange={(e) => slot.setId(e.target.value)}
                    aria-label={slot.role}
                    className="flex-1 min-w-0 h-9 px-2 rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-card)] text-[14px] sm:text-[13px] font-medium text-[var(--text-main)]"
                  >
                    {TAROT_78_DECK.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}（{c.element}）
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={slot.toggleRev}
                    title="切換正／逆位"
                    className={`px-2 h-9 rounded-[4px] text-[length:var(--type-meta)] font-medium border inline-flex items-center gap-1 shrink-0 touch-manipulation ${
                      slot.rev
                        ? "bg-[#b04038]/14 text-[#b04038] border-[#b04038]/40"
                        : "bg-[var(--bg-card)] text-[var(--text-secondary)] border-[var(--border-subtle)]"
                    }`}
                  >
                    <RotateCw className="w-3 h-3" />
                    {slot.rev ? "逆" : "正"}
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openAtlasCard(slot.card.id)}
                    className="shrink-0 touch-manipulation"
                  >
                    <img width={900} height={1539}
                      src={getTarotArtworkPath(slot.card.id)}
                      alt={slot.card.name}
                      className={`w-16 aspect-[100/171] rounded-[4px] object-cover bg-[#0e0d0b] transition-transform ${
                        slot.rev ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="text-[14px] font-serif-editorial font-semibold text-[var(--text-main)] truncate">
                      {slot.card.name}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      <span
                        className={`px-1.5 py-0.5 rounded text-[length:var(--type-meta)] font-semibold ${
                          ELEMENT_WHEEL_COLOR[slot.card.element].badge
                        }`}
                      >
                        {slot.card.element}元素
                      </span>
                      {dec && (
                        <span className="px-1.5 py-0.5 rounded text-[length:var(--type-meta)] bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-muted)]">
                          {dec.sign} · {dec.ruler}
                        </span>
                      )}
                    </div>
                    <div className="text-[11.5px] text-[var(--text-muted)] truncate">
                      {slot.card.astro}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Verdict & Interaction Breakdown */}
        <div className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] p-4 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`px-3 py-1 rounded-full text-[13px] font-semibold border ${verdictToneClass}`}
              >
                {dignityReport.verdictLabel}（{dignityReport.verdictEn}）
              </span>
              <span className="text-[12.5px] font-mono text-[var(--text-muted)] tabular-nums">
                尊貴淨值：{dignityReport.netScore > 0 ? `+${dignityReport.netScore}` : dignityReport.netScore} / ±2
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[12.5px]">
            <div className="rounded-[3px] bg-[var(--bg-card)] border border-[var(--border-subtle)] p-3 space-y-1">
              <div className="font-semibold text-[var(--text-main)]">
                左鄰《{leftCard.name}》→ 核心《{centerCard.name}》：{dignityReport.leftPair.label}
              </div>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                {dignityReport.leftPair.explanation}
              </p>
            </div>
            <div className="rounded-[3px] bg-[var(--bg-card)] border border-[var(--border-subtle)] p-3 space-y-1">
              <div className="font-semibold text-[var(--text-main)]">
                右鄰《{rightCard.name}》→ 核心《{centerCard.name}》：{dignityReport.rightPair.label}
              </div>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                {dignityReport.rightPair.explanation}
              </p>
            </div>
          </div>

          <div className="space-y-1.5 text-[13.5px] leading-[1.75]">
            <p className="text-[var(--text-main)] font-medium">
              流暢度判讀：{dignityReport.flowSummary}
            </p>
            <p className="text-[var(--text-secondary)]">
              實戰校準：{dignityReport.practicalTip}
            </p>
          </div>

          {dignityReport.decanResonances.length > 0 && (
            <div className="pt-2.5 border-t border-[var(--border-subtle)] space-y-1.5">
              <div className="text-[12px] font-semibold text-[var(--gold-on-dark)]">
                偵測到旬度與大牌星象共振
              </div>
              <ul className="space-y-1 text-[12.5px] text-[var(--text-secondary)] list-disc pl-4">
                {dignityReport.decanResonances.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
