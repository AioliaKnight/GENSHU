"use client";

import React, { useMemo, useState } from "react";
import { ASTROLABE_THEMES, RELIC_CATALOG } from "../engine/cardCatalog";
import { CAMPAIGN_CHAPTERS } from "../engine/campaignData";
import type { ChapterDef, DailyRunModifier, ElementKey, GameSaveState, NatalGameProfile } from "../engine/types";

export interface StarMapSceneProps {
  profile: NatalGameProfile;
  save: GameSaveState;
  dailyModifier: DailyRunModifier;
  onSelectTheme: (theme: ElementKey) => void;
  onEnterChapter: (chapter: ChapterDef) => void;
  onStartDailyRun: () => void;
  onOpenWorkshop: () => void;
  onOpenCodex: () => void;
  onOpenBirthSettings: () => void;
}

export function StarMapScene({
  profile,
  save,
  dailyModifier,
  onSelectTheme,
  onEnterChapter,
  onStartDailyRun,
  onOpenWorkshop,
  onOpenCodex,
  onOpenBirthSettings,
}: StarMapSceneProps) {
  const nextChapterId = useMemo(() => {
    const firstUncleared = CAMPAIGN_CHAPTERS.find((c) => !save.clearedChapters.includes(c.id));
    return firstUncleared ? firstUncleared.id : 12;
  }, [save.clearedChapters]);

  const [selectedId, setSelectedId] = useState<number>(nextChapterId);
  const selectedChapter =
    CAMPAIGN_CHAPTERS.find((c) => c.id === selectedId) ?? CAMPAIGN_CHAPTERS[0];
  const rewardRelic = RELIC_CATALOG.find((r) => r.id === selectedChapter.rewardRelicId);
  const isCleared = save.clearedChapters.includes(selectedChapter.id);
  const isReconciled = save.reconciledChapters.includes(selectedChapter.id);
  const isUnlocked = selectedChapter.id === 1 || save.clearedChapters.includes(selectedChapter.id - 1) || isCleared;
  const dailyDone = save.completedDailyDates.includes(dailyModifier.dateKey);

  return (
    <div className="min-h-[100dvh] flex flex-col relative overflow-hidden">
      {/* Top Celestial HUD */}
      <header
        className="w-full px-4 py-3 flex flex-wrap items-center justify-between gap-3 border-b"
        style={{ background: "rgba(11 15 29 / 0.88)", borderColor: "var(--ast-brass-soft)" }}
      >
        <div className="flex items-center gap-3">
          <div className="ast-orb w-10 h-10 overflow-hidden shrink-0">
            <img
              src="/living-app/astrolabe/protagonist-astrologer.webp"
              alt={profile.playerName}
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="ast-heading text-sm" style={{ color: "var(--ast-ink)" }}>
                {profile.playerName}
              </span>
              <span
                className="text-xs px-2 py-0.5 rounded"
                style={{ background: "var(--ast-accent-soft)", color: "var(--ast-accent)" }}
              >
                {profile.dayMasterGan}{profile.dayMasterElement} · LV.{save.level}
              </span>
            </div>
            <div className="text-xs" style={{ color: "var(--ast-muted)" }}>
              星塵 {save.stardust} · 進度 {save.clearedChapters.length}/12 宮 · 牌組 {save.ownedDeck.length} 張
            </div>
          </div>
        </div>

        <div className="text-center hidden md:block">
          <div className="ast-heading text-sm tracking-widest" style={{ color: "var(--ast-brass)" }}>
            十二宮互動星圖 · GENSHU CHRONICLES
          </div>
          <div className="text-xs" style={{ color: "var(--ast-muted)" }}>
            紫微十二宮 × 黃道十二宮 · 本命塔羅【{profile.soulTarotName}】
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Five-Element Theme Switcher Orbs */}
          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded border"
            style={{ background: "rgba(14 19 36 / 0.85)", borderColor: "var(--ast-brass-soft)" }}
            title="切換五大本命五行主題"
          >
            {ASTROLABE_THEMES.map((t) => {
              const active = save.activeTheme === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onSelectTheme(t.id)}
                  className="ast-orb w-6 h-6 text-xs ast-strong flex items-center justify-center transition-transform"
                  style={{
                    background: t.swatchRgb,
                    color: "rgb(14 16 24)",
                    borderColor: active ? "rgb(255 244 210)" : "rgba(208 173 105 / 0.4)",
                    transform: active ? "scale(1.16)" : "scale(1)",
                  }}
                  title={`${t.name}（${t.subtitle}）`}
                >
                  {t.elementZh}
                </button>
              );
            })}
          </div>

          <button type="button" onClick={onOpenWorkshop} className="ast-btn-ghost px-3 py-1.5 text-xs ast-strong">
            玄樞工坊
          </button>
          <button type="button" onClick={onOpenCodex} className="ast-btn-ghost px-3 py-1.5 text-xs ast-strong">
            編年史
          </button>
          <button type="button" onClick={onOpenBirthSettings} className="ast-btn-ghost px-3 py-1.5 text-xs">
            命盤設定
          </button>
        </div>
      </header>

      {/* Main Split Stage: Left Concentric 12-Palace Wheel + Right Palace Detail Card */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: Concentric Armillary 12-Palace Star Wheel */}
        <section className="lg:col-span-7 flex flex-col items-center justify-center relative">
          <div className="relative w-full max-w-[520px] aspect-square flex items-center justify-center">
            {/* Subtle Rotating Brass Armillary SVG */}
            <svg
              viewBox="0 0 400 400"
              className="absolute inset-0 w-full h-full ast-spin-slow pointer-events-none"
              aria-hidden="true"
            >
              <circle cx="200" cy="200" r="168" fill="none" stroke="rgba(208,173,105,0.34)" strokeWidth="1.2" />
              <circle cx="200" cy="200" r="134" fill="none" stroke="rgba(208,173,105,0.24)" strokeWidth="1" strokeDasharray="4 6" />
              <circle cx="200" cy="200" r="88" fill="none" stroke="rgba(82,176,218,0.28)" strokeWidth="1" />
              <circle cx="200" cy="200" r="46" fill="none" stroke="rgba(208,173,105,0.45)" strokeWidth="1.2" />
              {Array.from({ length: 12 }).map((_, i) => {
                const rad = (i * 30 * Math.PI) / 180;
                const x1 = 200 + Math.cos(rad) * 46;
                const y1 = 200 + Math.sin(rad) * 46;
                const x2 = 200 + Math.cos(rad) * 168;
                const y2 = 200 + Math.sin(rad) * 168;
                return (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="rgba(208,173,105,0.16)"
                    strokeWidth="1"
                  />
                );
              })}
            </svg>

            {/* Center Astrolabe Medallion */}
            <div
              className="ast-orb w-28 h-28 flex flex-col items-center justify-center text-center px-2 z-10"
              style={{ background: "radial-gradient(circle, rgba(32 45 78 / 0.96), rgba(11 15 29 / 0.98))" }}
            >
              <span className="text-xs" style={{ color: "var(--ast-brass)" }}>
                太微星域
              </span>
              <span className="ast-heading text-sm mt-0.5" style={{ color: "var(--ast-ink)" }}>
                {save.clearedChapters.length} / 12
              </span>
              <span className="text-xs mt-0.5" style={{ color: "var(--ast-muted)" }}>
                度化 {save.reconciledChapters.length} 宮
              </span>
            </div>

            {/* 12 Radial Palace Nodes */}
            {CAMPAIGN_CHAPTERS.map((ch, idx) => {
              const angleDeg = idx * 30 - 90;
              const rad = (angleDeg * Math.PI) / 180;
              const radiusPct = 42;
              const leftPct = 50 + Math.cos(rad) * radiusPct;
              const topPct = 50 + Math.sin(rad) * radiusPct;

              const nodeCleared = save.clearedChapters.includes(ch.id);
              const nodeReconciled = save.reconciledChapters.includes(ch.id);
              const nodeUnlocked = ch.id === 1 || save.clearedChapters.includes(ch.id - 1) || nodeCleared;
              const nodeSelected = selectedId === ch.id;

              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setSelectedId(ch.id)}
                  style={{
                    left: `${leftPct}%`,
                    top: `${topPct}%`,
                    transform: "translate(-50%, -50%)",
                    borderColor: nodeSelected
                      ? "rgb(252 232 175)"
                      : nodeCleared
                        ? "var(--ast-brass)"
                        : nodeUnlocked
                          ? "var(--ast-accent)"
                          : "rgba(158 172 198 / 0.28)",
                    background: nodeSelected
                      ? "radial-gradient(circle, rgba(87 190 150 / 0.42), rgba(18 28 48 / 0.96))"
                      : nodeCleared
                        ? "radial-gradient(circle, rgba(208 173 105 / 0.3), rgba(18 24 42 / 0.96))"
                        : "rgba(14 19 36 / 0.9)",
                    opacity: nodeUnlocked ? 1 : 0.55,
                  }}
                  className="ast-orb absolute w-14 h-14 md:w-16 md:h-16 flex flex-col items-center justify-center text-center transition-all z-20"
                >
                  <span className="text-xs ast-heading" style={{ color: nodeSelected ? "rgb(255 245 214)" : "var(--ast-ink)" }}>
                    {ch.ziweiPalace.replace("宮", "")}
                  </span>
                  <span className="text-xs" style={{ color: nodeReconciled ? "var(--ast-jade)" : "var(--ast-muted)" }}>
                    {nodeReconciled ? "度化" : nodeCleared ? "已通" : `Ch.${ch.id}`}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Daily XiaoLiuRen Run Bar */}
          <div className="ast-panel w-full max-w-[520px] mt-4 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs ast-heading" style={{ color: "var(--ast-brass)" }}>
                {dailyModifier.title}（{dailyModifier.dateKey}）
              </div>
              <div className="text-xs mt-0.5" style={{ color: "var(--ast-muted)" }}>
                {dailyModifier.effectLabel}
              </div>
            </div>
            <button
              type="button"
              onClick={onStartDailyRun}
              className="ast-btn-ghost px-3.5 py-1.5 text-xs ast-strong"
            >
              {dailyDone ? "重溫今日流日秘境" : "挑戰今日流日秘境"}
            </button>
          </div>
        </section>

        {/* Right: Selected Palace Detail Plaque */}
        <aside className="lg:col-span-5">
          <div className="ast-plaque p-5 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-2 border-b pb-3" style={{ borderColor: "var(--ast-brass-soft)" }}>
              <div>
                <div className="text-xs" style={{ color: "var(--ast-brass)" }}>
                  {selectedChapter.actTitle} · {selectedChapter.ziweiPalace} × {selectedChapter.zodiacSign}
                </div>
                <h2 className="ast-heading text-xl mt-1" style={{ color: "var(--ast-ink)" }}>
                  {selectedChapter.title}
                </h2>
                <div className="text-xs mt-0.5" style={{ color: "var(--ast-muted)" }}>
                  {selectedChapter.subtitle}
                </div>
              </div>
              <span
                className="text-xs px-2.5 py-1 rounded border shrink-0"
                style={{
                  borderColor: isReconciled ? "var(--ast-jade)" : "var(--ast-brass-soft)",
                  color: isReconciled ? "var(--ast-jade)" : "var(--ast-brass)",
                }}
              >
                {isReconciled ? "已度化" : isCleared ? "已破關" : isUnlocked ? "可攻略" : "未解鎖"}
              </span>
            </div>

            {/* Boss Portrait & Stats */}
            <div className="flex items-center gap-4">
              <div
                className="w-24 h-28 rounded-lg overflow-hidden border shrink-0"
                style={{ borderColor: "var(--ast-brass)" }}
              >
                <img
                  src={selectedChapter.bossArt}
                  alt={selectedChapter.bossName}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="flex-1 space-y-1.5">
                <div className="ast-heading text-base" style={{ color: "var(--ast-ink)" }}>
                  {selectedChapter.bossName}
                </div>
                <div className="text-xs" style={{ color: "var(--ast-muted)" }}>
                  {selectedChapter.bossTitle} · 建議 LV.{selectedChapter.recommendedLevel}
                </div>
                <div className="text-xs" style={{ color: "var(--ast-ink)" }}>
                  HP {selectedChapter.bossMaxHp} · 星盾 {selectedChapter.bossMaxShields} 層
                </div>
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-xs" style={{ color: "var(--ast-muted)" }}>
                    五行弱點：
                  </span>
                  {selectedChapter.bossWeaknesses.map((w) => (
                    <span
                      key={w}
                      className="text-xs px-2 py-0.5 rounded border"
                      style={{ borderColor: "var(--ast-brass)", color: "var(--ast-brass)" }}
                    >
                      {w}行
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Relic & Rewards Preview */}
            <div
              className="p-3 rounded border space-y-1"
              style={{ background: "rgba(11 15 29 / 0.65)", borderColor: "var(--ast-brass-soft)" }}
            >
              <div className="text-xs ast-strong" style={{ color: "var(--ast-brass)" }}>
                通關與度化獎勵
              </div>
              <div className="text-xs" style={{ color: "var(--ast-ink)" }}>
                星宿法器：{rewardRelic ? `${rewardRelic.name}（${rewardRelic.effectText}）` : "十二宮星印"}
              </div>
              <div className="text-xs" style={{ color: "var(--ast-muted)" }}>
                戰後 3 選 1 構築選卡 · 星塵 +{selectedChapter.rewardStardust}
              </div>
            </div>

            <button
              type="button"
              disabled={!isUnlocked}
              onClick={() => onEnterChapter(selectedChapter)}
              className="ast-btn-brass w-full py-3 text-sm"
            >
              {!isUnlocked
                ? `請先通過第 ${selectedChapter.id - 1} 章解鎖`
                : isCleared
                  ? "重返宮垣（再度挑戰與度化）"
                  : "進入宮垣 · 展開章節劇情"}
            </button>
          </div>
        </aside>
      </main>
    </div>
  );
}
