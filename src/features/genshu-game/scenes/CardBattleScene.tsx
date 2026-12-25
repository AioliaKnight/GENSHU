"use client";

import React, { useMemo, useState } from "react";
import { pickThreeDraftCards } from "../engine/cardCatalog";
import {
  endPlayerTurn,
  FIVE_ELEMENT_CHAIN,
  getCardStats,
  initCombatState,
  playHandCard,
  SIHUA_EFFECT_HINT,
  triggerCelestialConvergence,
} from "../engine/combatEngine";
import type {
  CardDef,
  ChapterDef,
  CombatState,
  DailyRunModifier,
  GameSaveState,
  NatalGameProfile,
} from "../engine/types";

export interface CardBattleSceneProps {
  chapter: ChapterDef;
  profile: NatalGameProfile;
  save: GameSaveState;
  bossShieldDelta?: number;
  dailyModifier?: DailyRunModifier | null;
  onBattleComplete: (result: {
    reconciled: boolean;
    draftedCardId: string | null;
    isDailyRun: boolean;
  }) => void;
  onRetreat: () => void;
}

export function CardBattleScene({
  chapter,
  profile,
  save,
  bossShieldDelta = 0,
  dailyModifier = null,
  onBattleComplete,
  onRetreat,
}: CardBattleSceneProps) {
  const [combat, setCombat] = useState<CombatState>(() =>
    initCombatState({ chapter, profile, save, bossShieldDelta, dailyModifier }),
  );
  const [showReconcile, setShowReconcile] = useState(false);
  const [reconcileFeedback, setReconcileFeedback] = useState<string | null>(null);
  const [reconcileFailed, setReconcileFailed] = useState(false);
  const [hitTarget, setHitTarget] = useState<"boss" | "player" | null>(null);

  const draftOptions: CardDef[] = useMemo(
    () => pickThreeDraftCards(profile, chapter.id + save.clearedChapters.length),
    [profile, chapter.id, save.clearedChapters.length],
  );

  const currentIntent = combat.intents[combat.intentIndex % combat.intents.length];
  const canReconcile =
    !combat.isDailyRun &&
    combat.outcome === "ongoing" &&
    !reconcileFailed &&
    (combat.bossBroken || combat.bossHp <= Math.round(combat.bossMaxHp * 0.45));

  const nextChainElement = combat.lastElement ? FIVE_ELEMENT_CHAIN[combat.lastElement] : null;

  const triggerShake = (target: "boss" | "player") => {
    setHitTarget(target);
    window.setTimeout(() => setHitTarget(null), 340);
  };

  const handlePlayCard = (instanceId: string) => {
    const prevBossHp = combat.bossHp;
    const next = playHandCard(combat, instanceId, save.equippedRelics);
    if (next.bossHp < prevBossHp) triggerShake("boss");
    setCombat(next);
  };

  const handleConvergence = () => {
    const next = triggerCelestialConvergence(combat, save.level);
    triggerShake("boss");
    setCombat(next);
  };

  const handleEndTurn = () => {
    const prevHp = combat.playerHp;
    const next = endPlayerTurn(combat);
    if (next.playerHp < prevHp) triggerShake("player");
    setCombat(next);
  };

  const handleReconcileAnswer = (correct: boolean, reply: string) => {
    setReconcileFeedback(reply);
    if (correct) {
      window.setTimeout(() => {
        setShowReconcile(false);
        setCombat((prev) => ({
          ...prev,
          bossHp: 0,
          outcome: "reconciled",
          combatLog: [...prev.combatLog, `觀星度化成功！${chapter.bossName}平息化忌執念，願賜星宿法器。`].slice(-8),
        }));
      }, 900);
    } else {
      setReconcileFailed(true);
      window.setTimeout(() => {
        setShowReconcile(false);
        setCombat((prev) => ({
          ...prev,
          bossShields: prev.bossMaxShields,
          bossBroken: false,
          combatLog: [...prev.combatLog, "問心未契合，星靈重聚星盾！"].slice(-8),
        }));
      }, 1000);
    }
  };

  const bossHpPct = Math.max(0, Math.min(100, Math.round((combat.bossHp / combat.bossMaxHp) * 100)));
  const playerHpPct = Math.max(0, Math.min(100, Math.round((combat.playerHp / combat.playerMaxHp) * 100)));

  return (
    <div
      className="min-h-[100dvh] flex flex-col justify-between relative overflow-hidden"
      style={{
        backgroundImage: "linear-gradient(180deg, rgba(7 10 20 / 0.45), rgba(7 10 20 / 0.92)), url('/living-app/astrolabe/observatory-stage-bg.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Top Battle HUD: Player Bar | Rotating SiHua Dial | Boss Bar */}
      <header className="w-full max-w-7xl mx-auto px-4 pt-3 pb-2 grid grid-cols-1 md:grid-cols-3 gap-3 items-center z-20">
        {/* Player Status */}
        <div className="ast-panel px-4 py-2.5">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="ast-heading" style={{ color: "var(--ast-ink)" }}>
              {profile.playerName} · {profile.dayMasterGan}{profile.dayMasterElement}
            </span>
            <span style={{ color: "var(--ast-jade)" }}>
              HP {combat.playerHp}/{combat.playerMaxHp} · 盾 {combat.playerBlock}
            </span>
          </div>
          <div className="w-full h-2 rounded overflow-hidden" style={{ background: "rgba(11 15 29 / 0.9)" }}>
            <div className="h-full transition-all" style={{ width: `${playerHpPct}%`, background: "var(--ast-jade)" }} />
          </div>
        </div>

        {/* Center ZiWei SiHua Celestial Dial */}
        <div className="flex flex-col items-center">
          <div className="ast-plaque px-4 py-1.5 flex items-center gap-3">
            <div className="ast-orb w-8 h-8 flex items-center justify-center text-xs ast-heading" style={{ color: "rgb(255 245 215)" }}>
              {combat.activeSiHua.slice(1)}
            </div>
            <div>
              <div className="text-xs ast-heading" style={{ color: "var(--ast-brass)" }}>
                第 {combat.turn} 回合 · 紫微天象【{combat.activeSiHua}】
              </div>
              <div className="text-xs" style={{ color: "var(--ast-muted)" }}>
                {SIHUA_EFFECT_HINT[combat.activeSiHua]}
              </div>
            </div>
          </div>
          {combat.activeQimenGate && (
            <div
              className="mt-1 text-xs px-3 py-0.5 rounded border"
              style={{ background: "rgba(18 32 54 / 0.9)", borderColor: "var(--ast-accent)", color: "var(--ast-accent)" }}
            >
              奇門結界【{combat.activeQimenGate}】剩餘 {combat.qimenTurnsLeft} 回合
            </div>
          )}
        </div>

        {/* Boss Status */}
        <div className="ast-panel px-4 py-2.5">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="ast-heading" style={{ color: "var(--ast-ink)" }}>
              {combat.bossName}
            </span>
            <span style={{ color: "var(--ast-crimson)" }}>
              HP {combat.bossHp}/{combat.bossMaxHp}
            </span>
          </div>
          <div className="w-full h-2 rounded overflow-hidden" style={{ background: "rgba(11 15 29 / 0.9)" }}>
            <div className="h-full transition-all" style={{ width: `${bossHpPct}%`, background: "var(--ast-crimson)" }} />
          </div>
          <div className="flex items-center justify-between text-xs mt-1.5">
            <div className="flex items-center gap-1">
              <span style={{ color: "var(--ast-muted)" }}>星盾</span>
              {Array.from({ length: combat.bossMaxShields }).map((_, i) => (
                <span
                  key={i}
                  className="inline-block w-3 h-3 rounded-sm border"
                  style={{
                    borderColor: "var(--ast-brass)",
                    background: i < combat.bossShields ? "var(--ast-brass)" : "transparent",
                  }}
                />
              ))}
              {combat.bossBroken && (
                <span className="ml-1 ast-strong" style={{ color: "var(--ast-accent)" }}>
                  破陣
                </span>
              )}
            </div>
            <div style={{ color: "var(--ast-brass)" }}>
              弱點：{combat.bossWeaknesses.join(" / ")}
              {combat.bossBurn > 0 ? ` · 灼蝕 ${combat.bossBurn}` : ""}
            </div>
          </div>
        </div>
      </header>

      {/* Center 16:9 2D Astrolabe Stage */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 flex flex-col justify-center relative z-10 py-2">
        <div className="grid grid-cols-12 items-center gap-2 relative">
          {/* Left Protagonist Sprite */}
          <div className="col-span-4 flex flex-col items-center relative">
            {combat.lastDamagePopup?.target === "player" && (
              <div
                key={combat.lastDamagePopup.id}
                className="mb-1 px-3 py-0.5 rounded ast-heading text-sm"
                style={{ background: "rgba(14 19 36 / 0.92)", color: combat.lastDamagePopup.tone === "heal" ? "var(--ast-jade)" : "var(--ast-crimson)" }}
              >
                {combat.lastDamagePopup.text}
              </div>
            )}
            <div
              className={`w-36 h-48 md:w-48 md:h-64 rounded-lg overflow-hidden border ast-float ${hitTarget === "player" ? "ast-hit-shake" : ""}`}
              style={{
                borderColor: combat.playerBlock > 0 ? "var(--ast-jade)" : "var(--ast-brass)",
                boxShadow: combat.playerBlock > 0 ? "0 0 24px rgba(87 190 150 / 0.35)" : "0 10px 26px rgba(0 0 0 / 0.6)",
              }}
            >
              <img
                src="/living-app/astrolabe/protagonist-astrologer.webp"
                alt={profile.playerName}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Center Resonance Astrolabe Gauge + Actions */}
          <div className="col-span-4 flex flex-col items-center text-center gap-2">
            <div className="ast-plaque px-3.5 py-2 w-full max-w-[260px]">
              <div className="text-xs" style={{ color: "var(--ast-muted)" }}>
                渾天五行共振槽
              </div>
              <div className="w-full h-2.5 rounded overflow-hidden my-1.5" style={{ background: "rgba(10 14 26 / 0.95)" }}>
                <div
                  className="h-full transition-all"
                  style={{ width: `${combat.resonanceGauge}%`, background: "var(--ast-brass)" }}
                />
              </div>
              <div className="text-xs ast-strong" style={{ color: "var(--ast-brass)" }}>
                {combat.resonanceGauge}% {nextChainElement ? `· 下張出【${nextChainElement}】觸發 1.5x 相生` : "· 依序木火土金水相生"}
              </div>
            </div>

            {combat.resonanceGauge >= 100 && combat.outcome === "ongoing" && (
              <button
                type="button"
                onClick={handleConvergence}
                className="ast-btn-brass px-4 py-2 text-xs"
              >
                發動周天星爆（破盾奧義）
              </button>
            )}

            {canReconcile && (
              <button
                type="button"
                onClick={() => {
                  setReconcileFeedback(null);
                  setShowReconcile(true);
                }}
                className="ast-btn-ghost px-4 py-1.5 text-xs ast-strong"
                style={{ borderColor: "var(--ast-jade)", color: "var(--ast-jade)" }}
              >
                啟動觀星度化（問心收服）
              </button>
            )}

            {/* Compact Combat Log Line */}
            <div
              className="text-xs px-3 py-1.5 rounded border w-full max-w-[280px]"
              style={{ background: "rgba(11 15 29 / 0.78)", borderColor: "var(--ast-brass-soft)", color: "var(--ast-muted)" }}
            >
              {combat.combatLog[combat.combatLog.length - 1]}
            </div>
          </div>

          {/* Right Boss Sprite + Intent */}
          <div className="col-span-4 flex flex-col items-center relative">
            <div
              className="mb-1.5 px-3 py-1 rounded border text-xs ast-strong"
              style={{ background: "rgba(24 14 20 / 0.9)", borderColor: "var(--ast-crimson)", color: "rgb(252 215 205)" }}
            >
              {combat.bossBroken
                ? "意圖：星軌斷裂（本回合停滯）"
                : `意圖：${currentIntent.label}（${currentIntent.kind === "ward" ? "強化星盾" : `${currentIntent.value} 傷`}）`}
            </div>
            {combat.lastDamagePopup?.target === "boss" && (
              <div
                key={combat.lastDamagePopup.id}
                className="mb-1 px-3 py-0.5 rounded ast-heading text-sm"
                style={{
                  background: "rgba(14 19 36 / 0.92)",
                  color: combat.lastDamagePopup.tone === "break" ? "var(--ast-brass)" : "var(--ast-accent)",
                }}
              >
                {combat.lastDamagePopup.text}
              </div>
            )}
            <div
              className={`w-36 h-48 md:w-48 md:h-64 rounded-lg overflow-hidden border ast-float ${hitTarget === "boss" ? "ast-hit-shake" : ""}`}
              style={{
                borderColor: combat.bossBroken ? "var(--ast-accent)" : "var(--ast-crimson)",
                boxShadow: "0 12px 30px rgba(0 0 0 / 0.65)",
              }}
            >
              <img
                src={combat.bossArt}
                alt={combat.bossName}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Forefront: Energy Orb | Curved Fan Hand | End Turn & Piles */}
      <footer
        className="w-full px-4 pt-3 pb-4 border-t z-20"
        style={{ background: "linear-gradient(180deg, rgba(11 15 29 / 0.72), rgba(7 10 20 / 0.98))", borderColor: "var(--ast-brass-soft)" }}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Left: Celestial Energy Orb & Draw Pile */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="ast-orb w-16 h-16 flex flex-col items-center justify-center">
              <span className="ast-heading text-lg leading-none" style={{ color: "rgb(255 248 230)" }}>
                {combat.energy}/{combat.maxEnergy}
              </span>
              <span className="text-xs" style={{ color: "var(--ast-brass)" }}>
                氣力
              </span>
            </div>
            <div className="text-xs space-y-1" style={{ color: "var(--ast-muted)" }}>
              <div>抽牌堆：{combat.drawPile.length}</div>
              <div>棄牌堆：{combat.discardPile.length}</div>
            </div>
          </div>

          {/* Center: Curved Fan Hand */}
          <div className="flex-1 flex items-end justify-center gap-2 overflow-x-auto py-3 px-2">
            {combat.hand.map((inst, idx) => {
              const stats = getCardStats(inst);
              const cost = Math.max(0, stats.cost - (combat.activeQimenGate === "開門" ? 1 : 0));
              const affordable = combat.energy >= cost && combat.outcome === "ongoing";
              const isGold = inst.card.rarity === "gold";
              const isChainMatch = Boolean(nextChainElement && inst.card.element === nextChainElement);
              const mid = (combat.hand.length - 1) / 2;
              const rot = (idx - mid) * 2.4;

              return (
                <button
                  key={inst.instanceId}
                  type="button"
                  disabled={!affordable}
                  onClick={() => handlePlayCard(inst.instanceId)}
                  style={{
                    transform: `rotate(${rot}deg)`,
                    opacity: affordable ? 1 : 0.48,
                  }}
                  className={`ast-card ${isGold ? "ast-card-gold" : ""} w-36 md:w-40 min-h-[168px] p-2.5 text-left flex flex-col justify-between shrink-0`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span
                        className="ast-orb w-6 h-6 text-xs ast-heading flex items-center justify-center"
                        style={{ color: "rgb(255 246 220)" }}
                      >
                        {cost}
                      </span>
                      <span
                        className="text-xs px-1.5 py-0.5 rounded border"
                        style={{
                          borderColor: isChainMatch ? "var(--ast-jade)" : "var(--ast-brass-soft)",
                          color: isChainMatch ? "var(--ast-jade)" : "var(--ast-brass)",
                        }}
                      >
                        {inst.card.element}行{isChainMatch ? " · 相生" : ""}
                      </span>
                    </div>
                    <div className="ast-heading text-xs md:text-sm leading-tight" style={{ color: "var(--ast-ink)" }}>
                      {inst.card.name}{inst.upgraded ? "+" : ""}
                    </div>
                    <div className="text-xs mt-0.5" style={{ color: "var(--ast-brass)" }}>
                      {inst.card.subtitle}
                    </div>
                  </div>
                  <p className="text-xs leading-snug mt-2" style={{ color: "var(--ast-muted)" }}>
                    {stats.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: End Turn & Retreat */}
          <div className="flex md:flex-col items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={combat.outcome !== "ongoing"}
              onClick={handleEndTurn}
              className="ast-btn-brass px-5 py-3 text-sm"
            >
              結束回合
            </button>
            <button type="button" onClick={onRetreat} className="ast-btn-ghost px-4 py-1.5 text-xs">
              撤回星圖
            </button>
          </div>
        </div>
      </footer>

      {/* Astral Reconciliation Modal */}
      {showReconcile && (
        <div className="fixed inset-0 z-40 flex items-center justify-center p-4" style={{ background: "rgba(5 8 16 / 0.85)" }}>
          <div className="ast-plaque max-w-lg w-full p-6 space-y-4">
            <div className="text-xs ast-heading" style={{ color: "var(--ast-jade)" }}>
              觀星度化 · 問心解煞
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "var(--ast-ink)" }}>
              {chapter.reconciliation.prompt}
            </p>
            {reconcileFeedback ? (
              <div className="p-3 rounded border text-sm" style={{ borderColor: "var(--ast-brass)", color: "var(--ast-brass)" }}>
                {reconcileFeedback}
              </div>
            ) : (
              <div className="space-y-2.5">
                {chapter.reconciliation.options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleReconcileAnswer(opt.correct, opt.reply)}
                    className="ast-btn-ghost w-full p-3 text-left text-xs md:text-sm"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Post-Battle Victory / 3-Pick Card Draft / Defeat Modal */}
      {combat.outcome !== "ongoing" && (
        <div className="fixed inset-0 z-40 flex items-center justify-center p-4" style={{ background: "rgba(5 8 16 / 0.88)" }}>
          <div className="ast-plaque max-w-3xl w-full p-6 space-y-5">
            {combat.outcome === "defeat" ? (
              <div className="text-center space-y-4">
                <h3 className="ast-heading text-xl" style={{ color: "var(--ast-crimson)" }}>
                  星力暫歇 · 撤回觀星殿
                </h3>
                <p className="text-sm" style={{ color: "var(--ast-muted)" }}>
                  可先前往「玄樞工坊」強化既有卡牌或調整裝備的星宿法器，再重新挑戰。
                </p>
                <button type="button" onClick={onRetreat} className="ast-btn-brass px-6 py-2.5 text-sm">
                  返回十二宮星圖
                </button>
              </div>
            ) : (
              <>
                <div className="text-center space-y-1">
                  <div className="text-xs ast-heading" style={{ color: combat.outcome === "reconciled" ? "var(--ast-jade)" : "var(--ast-brass)" }}>
                    {combat.outcome === "reconciled" ? "觀星度化圓滿" : "星域破陣勝利"}
                  </div>
                  <h3 className="ast-heading text-2xl" style={{ color: "var(--ast-ink)" }}>
                    戰後構築 · 擇一納入命理牌組
                  </h3>
                  <p className="text-xs" style={{ color: "var(--ast-muted)" }}>
                    獲得星塵 +{dailyModifier ? dailyModifier.rewardStardust : chapter.rewardStardust} · 選擇 1 張新牌強化你的流派，或跳過保持牌組精簡
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {draftOptions.map((card) => (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() =>
                        onBattleComplete({
                          reconciled: combat.outcome === "reconciled",
                          draftedCardId: card.id,
                          isDailyRun: combat.isDailyRun,
                        })
                      }
                      className="ast-card p-4 text-left flex flex-col justify-between min-h-[175px]"
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span style={{ color: "var(--ast-brass)" }}>氣力 {card.cost}</span>
                          <span style={{ color: "var(--ast-accent)" }}>{card.element}行 · {card.subtitle}</span>
                        </div>
                        <div className="ast-heading text-base" style={{ color: "var(--ast-ink)" }}>
                          {card.name}
                        </div>
                      </div>
                      <p className="text-xs leading-relaxed mt-3" style={{ color: "var(--ast-muted)" }}>
                        {card.description}
                      </p>
                    </button>
                  ))}
                </div>

                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() =>
                      onBattleComplete({
                        reconciled: combat.outcome === "reconciled",
                        draftedCardId: null,
                        isDailyRun: combat.isDailyRun,
                      })
                    }
                    className="ast-btn-ghost px-5 py-2 text-xs"
                  >
                    跳過選卡（保持牌組精簡）
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
