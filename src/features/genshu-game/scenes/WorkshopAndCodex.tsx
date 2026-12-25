"use client";

import React from "react";
import { getFullCardCatalog, RELIC_CATALOG } from "../engine/cardCatalog";
import { CAMPAIGN_CHAPTERS, evaluateCampaignEnding } from "../engine/campaignData";
import type { GameSaveState, NatalGameProfile } from "../engine/types";

export interface WorkshopSceneProps {
  profile: NatalGameProfile;
  save: GameSaveState;
  onUpgradeCard: (uid: string) => void;
  onTrimCard: (uid: string) => void;
  onToggleRelic: (relicId: string) => void;
  onBack: () => void;
}

export function DeckWorkshopScene({
  profile,
  save,
  onUpgradeCard,
  onTrimCard,
  onToggleRelic,
  onBack,
}: WorkshopSceneProps) {
  const catalog = getFullCardCatalog(profile);
  const byId = new Map(catalog.map((c) => [c.id, c]));

  return (
    <div className="min-h-[100dvh] p-4 md:p-6 max-w-6xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4" style={{ borderColor: "var(--ast-brass-soft)" }}>
        <div>
          <div className="text-xs" style={{ color: "var(--ast-brass)" }}>
            玄樞工坊 · 牌組鍛造與星宿法器
          </div>
          <h1 className="ast-heading text-2xl mt-0.5" style={{ color: "var(--ast-ink)" }}>
            星塵 {save.stardust} · 牌組 {save.ownedDeck.length} 張 · 已裝備法器 {save.equippedRelics.length}/4
          </h1>
        </div>
        <button type="button" onClick={onBack} className="ast-btn-brass px-4 py-2 text-xs">
          返回十二宮星圖
        </button>
      </div>

      {/* Relics Bar */}
      <section className="space-y-3">
        <h2 className="ast-heading text-sm" style={{ color: "var(--ast-brass)" }}>
          星宿法器（已解鎖 {save.unlockedRelics.length}/12，最多同時裝備 4 件）
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {RELIC_CATALOG.map((r) => {
            const unlocked = save.unlockedRelics.includes(r.id);
            const equipped = save.equippedRelics.includes(r.id);
            return (
              <button
                key={r.id}
                type="button"
                disabled={!unlocked}
                onClick={() => onToggleRelic(r.id)}
                className="ast-panel p-3.5 text-left transition-all"
                style={{
                  borderColor: equipped ? "var(--ast-jade)" : "var(--ast-brass-soft)",
                  opacity: unlocked ? 1 : 0.45,
                }}
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span style={{ color: "var(--ast-brass)" }}>{r.palaceLabel}</span>
                  <span style={{ color: equipped ? "var(--ast-jade)" : "var(--ast-muted)" }}>
                    {equipped ? "裝備中" : unlocked ? "未裝備" : "未解鎖"}
                  </span>
                </div>
                <div className="ast-heading text-sm" style={{ color: "var(--ast-ink)" }}>
                  {r.name}
                </div>
                <p className="text-xs mt-1" style={{ color: "var(--ast-muted)" }}>
                  {r.effectText}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Owned Deck Grid */}
      <section className="space-y-3">
        <h2 className="ast-heading text-sm" style={{ color: "var(--ast-brass)" }}>
          持有命理牌庫（化祿強化 +1 消耗 60 星塵 · 空亡祭壇刪牌消耗 45 星塵，最少保留 8 張）
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {save.ownedDeck.map((entry) => {
            const card = byId.get(entry.cardId);
            if (!card) return null;
            const canUpgrade = !entry.upgraded && save.stardust >= 60;
            const canTrim = save.ownedDeck.length > 8 && save.stardust >= 45 && card.rarity !== "gold";
            return (
              <div
                key={entry.uid}
                className={`ast-panel p-3.5 flex flex-col justify-between gap-3 ${card.rarity === "gold" ? "ast-card-gold" : ""}`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span style={{ color: "var(--ast-brass)" }}>氣力 {card.cost}</span>
                    <span style={{ color: "var(--ast-accent)" }}>{card.element}行 · {card.subtitle}</span>
                  </div>
                  <div className="ast-heading text-sm" style={{ color: "var(--ast-ink)" }}>
                    {card.name}{entry.upgraded ? "+" : ""}
                  </div>
                  <p className="text-xs mt-1.5 leading-relaxed" style={{ color: "var(--ast-muted)" }}>
                    {entry.upgraded && card.upgradedDescription ? card.upgradedDescription : card.description}
                  </p>
                </div>
                <div className="flex items-center gap-2 pt-2 border-t" style={{ borderColor: "var(--ast-brass-soft)" }}>
                  <button
                    type="button"
                    disabled={!canUpgrade}
                    onClick={() => onUpgradeCard(entry.uid)}
                    className="ast-btn-ghost flex-1 py-1 text-xs"
                  >
                    {entry.upgraded ? "已強化 +1" : "化祿強化 (60)"}
                  </button>
                  <button
                    type="button"
                    disabled={!canTrim}
                    onClick={() => onTrimCard(entry.uid)}
                    className="ast-btn-ghost px-2.5 py-1 text-xs"
                  >
                    刪牌 (45)
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export interface CodexSceneProps {
  profile: NatalGameProfile;
  save: GameSaveState;
  onExportSave: () => void;
  onResetSave: () => void;
  onBack: () => void;
}

export function ChronicleCodexScene({
  profile,
  save,
  onExportSave,
  onResetSave,
  onBack,
}: CodexSceneProps) {
  const ending = evaluateCampaignEnding(save);
  return (
    <div className="min-h-[100dvh] p-4 md:p-6 max-w-5xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4" style={{ borderColor: "var(--ast-brass-soft)" }}>
        <div>
          <div className="text-xs" style={{ color: "var(--ast-brass)" }}>
            玄樞編年史 · 因果天秤與結局紀錄
          </div>
          <h1 className="ast-heading text-2xl mt-0.5" style={{ color: "var(--ast-ink)" }}>
            {profile.playerName} 的十二宮星途
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={onExportSave} className="ast-btn-ghost px-3 py-2 text-xs">
            匯出 JSON 存檔
          </button>
          <button type="button" onClick={onResetSave} className="ast-btn-ghost px-3 py-2 text-xs">
            重置星途
          </button>
          <button type="button" onClick={onBack} className="ast-btn-brass px-4 py-2 text-xs">
            返回星圖
          </button>
        </div>
      </div>

      {/* Ending & Karma Card */}
      <div className="ast-plaque p-5 space-y-2">
        <div className="text-xs ast-heading" style={{ color: "var(--ast-brass)" }}>
          當前收束狀態：{ending.title}
        </div>
        <p className="text-sm leading-relaxed" style={{ color: "var(--ast-ink)" }}>
          {ending.description}
        </p>
        <div className="flex flex-wrap gap-4 pt-2 text-xs" style={{ color: "var(--ast-muted)" }}>
          <span>順天調和：{save.harmonyScore}</span>
          <span>逆命破局：{save.defianceScore}</span>
          <span>已破關：{save.clearedChapters.length}/12 宮</span>
          <span>已度化：{save.reconciledChapters.length}/12 宮</span>
          <span>流日秘境完成：{save.completedDailyDates.length} 次</span>
        </div>
      </div>

      {/* 12 Palace Chronicle List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {CAMPAIGN_CHAPTERS.map((ch) => {
          const cleared = save.clearedChapters.includes(ch.id);
          const reconciled = save.reconciledChapters.includes(ch.id);
          return (
            <div key={ch.id} className="ast-panel p-4 flex items-center justify-between gap-3">
              <div>
                <div className="text-xs" style={{ color: "var(--ast-brass)" }}>
                  {ch.ziweiPalace} × {ch.zodiacSign}
                </div>
                <div className="ast-heading text-sm mt-0.5" style={{ color: "var(--ast-ink)" }}>
                  {ch.title}（{ch.bossName}）
                </div>
              </div>
              <span
                className="text-xs px-2.5 py-1 rounded border"
                style={{
                  borderColor: reconciled ? "var(--ast-jade)" : cleared ? "var(--ast-brass)" : "var(--ast-brass-soft)",
                  color: reconciled ? "var(--ast-jade)" : cleared ? "var(--ast-brass)" : "var(--ast-muted)",
                }}
              >
                {reconciled ? "觀星度化" : cleared ? "已破陣" : "未踏足"}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
