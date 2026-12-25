"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowLeft, Layers, MessageSquare, Palette, RotateCcw, Shield, Sparkles, Swords, Trash2 } from "lucide-react";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import { STORY_SPIRITS } from "@/lib/engines/living-chart/livingPalaceStoryEngine";
import {
  WUXING_GENERATES,
  WUXING_OVERCOMES,
  type ResolvedChapterEncounter,
  type WuXingElement,
} from "./fiveElementBattleEngine";
import type { PlayerProgression, StoryBranchChoice } from "./chronicleStoryEngine";
import type { ProtagonistClassProfile, SocialStatItem } from "./rpgGameplayEngine";
import {
  CARD_BY_ID,
  NATAL_THEMES,
  attemptShadowNegotiation,
  createDeckBattleState,
  endPlayerTurn,
  generateDraftRewards,
  playCardFromHand,
  triggerAllOutBreak,
  type DeckBattleState,
  type MetaphysicalCardDef,
  type NatalThemeId,
} from "./deckBattleEngine";

const EL_CLASS: Record<WuXingElement, string> = {
  木: "p5-el-wood",
  火: "p5-el-fire",
  土: "p5-el-earth",
  金: "p5-el-metal",
  水: "p5-el-water",
};

const CAT_LABEL: Record<MetaphysicalCardDef["category"], string> = {
  element: "五行攻",
  qimen: "奇門陣",
  tengod: "十神技",
  tarot: "星象金卡",
  spirit: "靈獸援護",
};

/** Bespoke 2D Card Emblem Artwork */
function CardEmblemArt({ artKey }: { artKey: MetaphysicalCardDef["artKey"] }) {
  if (artKey === "fox" || artKey === "lion" || artKey === "crane") {
    const src =
      artKey === "fox"
        ? STORY_SPIRITS.xuanhu.artworkSrc
        : artKey === "lion"
          ? STORY_SPIRITS.yaoni.artworkSrc
          : STORY_SPIRITS.shuhe.artworkSrc;
    return (
      <div className="relative w-full h-16 overflow-hidden border border-white/25 bg-black">
        <Image src={src} alt={artKey} fill sizes="140px" className="object-cover object-top" />
      </div>
    );
  }

  const colorMap: Record<string, string> = {
    wood: "rgb(56 178 118)",
    fire: "rgb(232 74 58)",
    earth: "rgb(228 178 66)",
    metal: "rgb(214 224 238)",
    water: "rgb(72 152 232)",
    shield: "rgb(76 201 176)",
    eye: "rgb(242 201 76)",
    sword: "rgb(232 74 58)",
    tarot: "rgb(242 201 76)",
  };
  const stroke = colorMap[artKey] ?? "rgb(242 201 76)";

  return (
    <div className="w-full h-16 bg-black/80 border border-white/20 flex items-center justify-center overflow-hidden">
      <svg viewBox="0 0 80 56" className="w-full h-full" aria-hidden="true">
        <circle cx="40" cy="28" r="21" fill="none" stroke={stroke} strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="3 3" />
        {artKey === "fire" && (
          <path d="M40 8 C48 18 54 24 52 34 C50 43 45 48 40 48 C35 48 30 43 28 34 C26 26 32 18 40 8 Z" fill={stroke} fillOpacity="0.85" />
        )}
        {artKey === "wood" && (
          <path d="M40 9 L54 29 L45 29 L52 41 L28 41 L35 29 L26 29 Z M37 41 L43 41 L43 49 L37 49 Z" fill={stroke} fillOpacity="0.85" />
        )}
        {artKey === "earth" && (
          <polygon points="40,10 60,44 20,44" fill={stroke} fillOpacity="0.82" stroke="rgb(246 243 235)" strokeWidth="1.2" />
        )}
        {artKey === "metal" && (
          <path d="M22 44 L54 12 L58 16 L26 48 Z M46 12 L58 12 L58 24" fill={stroke} stroke={stroke} strokeWidth="2" />
        )}
        {artKey === "water" && (
          <path d="M40 9 C50 22 54 30 54 36 C54 44 48 49 40 49 C32 49 26 44 26 36 C26 30 30 22 40 9 Z" fill={stroke} fillOpacity="0.85" />
        )}
        {artKey === "shield" && (
          <path d="M40 8 L58 16 L55 34 C53 42 46 47 40 50 C34 47 27 42 25 34 L22 16 Z" fill={stroke} fillOpacity="0.25" stroke={stroke} strokeWidth="2.2" />
        )}
        {artKey === "eye" && (
          <>
            <path d="M16 28 Q40 10 64 28 Q40 46 16 28 Z" fill={stroke} fillOpacity="0.2" stroke={stroke} strokeWidth="2" />
            <circle cx="40" cy="28" r="7" fill={stroke} />
          </>
        )}
        {artKey === "sword" && (
          <path d="M40 7 L45 34 L52 34 L52 38 L43 38 L43 49 L37 49 L37 38 L28 38 L28 34 L35 34 Z" fill={stroke} />
        )}
        {artKey === "tarot" && (
          <>
            <rect x="26" y="7" width="28" height="42" fill={stroke} fillOpacity="0.18" stroke={stroke} strokeWidth="2" />
            <polygon points="40,14 49,28 40,42 31,28" fill={stroke} />
          </>
        )}
      </svg>
    </div>
  );
}

/** Playable / Selectable 2D Collectible Metaphysical Card */
function MetaphysicalCard2D({
  def,
  customName,
  disabled,
  isWeak,
  isChain,
  onClick,
}: {
  def: MetaphysicalCardDef;
  customName?: string;
  disabled?: boolean;
  isWeak?: boolean;
  isChain?: boolean;
  onClick?: () => void;
}) {
  const cardCls =
    def.rarity === "rare"
      ? "p5-card-2d p5-card-2d-rare"
      : isChain
        ? "p5-card-2d p5-card-2d-chain"
        : isWeak
          ? "p5-card-2d p5-card-2d-weak"
          : "p5-card-2d";

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`${cardCls} p-2.5 text-left flex flex-col justify-between gap-2 min-h-[192px] cursor-pointer ${
        disabled ? "opacity-45 cursor-not-allowed" : ""
      }`}
    >
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-1">
          <span className="p5-cost-gem w-6 h-6 inline-flex items-center justify-center text-xs">
            {def.cost}
          </span>
          <div className="flex items-center gap-1">
            {def.element && def.element !== "auto_weak" && (
              <span className={`px-1.5 py-0.5 text-xs p5-title-heavy ${EL_CLASS[def.element]}`}>
                {def.element}
              </span>
            )}
            <span className="text-xs p5-text-muted">{CAT_LABEL[def.category]}</span>
          </div>
        </div>

        <CardEmblemArt artKey={def.artKey} />

        <div className="text-xs sm:text-sm p5-title-heavy text-white leading-snug">
          {customName ?? def.name}
        </div>
      </div>

      <div className="space-y-1.5">
        <p className="text-xs p5-text-muted leading-snug">{def.desc}</p>
        {(isWeak || isChain) && (
          <div className="flex flex-wrap gap-1">
            {isWeak && <span className="p5-ribbon text-xs">WEAK 破盾</span>}
            {isChain && <span className="p5-badge-gold text-xs">相生 ×1.5</span>}
          </div>
        )}
      </div>
    </button>
  );
}

export interface CardBattleArenaProps {
  encounter: ResolvedChapterEncounter;
  analysis: UnifiedAnalysisResponse;
  classProfile: ProtagonistClassProfile;
  deckCardIds: string[];
  socialStats: SocialStatItem[];
  equippedSeals?: string[];
  progression?: PlayerProgression;
  storyBuff?: StoryBranchChoice["buffId"] | null;
  onExit: () => void;
  onCompleteWithDraft: (
    encounter: ResolvedChapterEncounter,
    route: "combat" | "negotiation",
    draftedCardId: string | null,
  ) => void;
}

export function CardBattleArena({
  encounter,
  analysis,
  classProfile,
  deckCardIds,
  socialStats,
  equippedSeals = [],
  progression,
  storyBuff = null,
  onExit,
  onCompleteWithDraft,
}: CardBattleArenaProps) {
  const [battle, setBattle] = useState<DeckBattleState>(() =>
    createDeckBattleState({
      encounter,
      analysis,
      deckCardIds,
      socialStats,
      equippedSeals,
      progression,
      storyBuff,
    }),
  );
  const [showTalk, setShowTalk] = useState(false);

  const draftChoices = useMemo(() => generateDraftRewards(deckCardIds), [deckCardIds]);

  // ==================== VICTORY + POST-BATTLE 3-PICK CARD DRAFT ====================
  if (battle.phase === "victory") {
    const route = battle.victoryRoute ?? "combat";
    return (
      <div className="p5-battle-stage p-5 sm:p-6 space-y-5">
        <div className="text-center space-y-2">
          <span className="p5-ribbon text-xs">
            {route === "negotiation" ? "SHADOW PERSUADED · 心防破執歸順" : "CHAPTER CLEAR · 破忌凱旋"}
          </span>
          <h3 className="font-serif-editorial text-2xl p5-title-heavy text-white">
            星門賜牌・三選一加入你的本命牌組
          </h3>
          <p className="text-xs sm:text-sm p5-text-muted">
            已擊破第 {encounter.chapterNo} 章「{encounter.palaceLabel} × {encounter.zodiacSign}」，挑選一張新卡強化你的牌庫，接著進入本章終幕劇情。
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {draftChoices.map((card) => (
            <MetaphysicalCard2D
              key={card.id}
              def={card}
              onClick={() => onCompleteWithDraft(encounter, route, card.id)}
            />
          ))}
        </div>

        <div className="text-center pt-1">
          <button
            type="button"
            onClick={() => onCompleteWithDraft(encounter, route, null)}
            className="px-4 py-2 text-xs p5-card-soft text-white hover:border-white cursor-pointer"
          >
            維持精簡牌組・跳過賜牌直接進入終幕 ▶
          </button>
        </div>
      </div>
    );
  }

  // ==================== DEFEAT RETRY SCREEN ====================
  if (battle.phase === "defeat") {
    return (
      <div className="p5-card p-6 text-center space-y-4">
        <span className="p5-ribbon text-xs">TEMPORARY RETREAT · 暫退星門</span>
        <h3 className="font-serif-editorial text-xl p5-title-heavy">
          心神耗盡，但牌組與星印完好無損
        </h3>
        <p className="text-sm p5-text-muted max-w-md mx-auto">
          提示：看到敵方預告「化忌斬擊」時先打奇門護甲牌，再用「{encounter.weaknessElement}」系牌破盾回氣抽牌，或用「五行相生連攜」拉高爆發！
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() =>
              setBattle(
                createDeckBattleState({
                  encounter,
                  analysis,
                  deckCardIds,
                  socialStats,
                  equippedSeals,
                  progression,
                  storyBuff,
                }),
              )
            }
            className="p5-opt-hot px-5 py-2.5 text-sm inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>重新洗牌再戰</span>
          </button>
          <button type="button" onClick={onExit} className="p5-opt px-5 py-2.5 text-sm cursor-pointer">
            返回星圖
          </button>
        </div>
      </div>
    );
  }

  const bossHpPct = Math.round((battle.bossHp / battle.bossMaxHp) * 100);
  const playerHpPct = Math.round((battle.playerHp / battle.playerMaxHp) * 100);
  const nextChainEl = battle.lastPlayedElement ? WUXING_GENERATES[battle.lastPlayedElement] : null;
  const shaking = battle.hitFlash === "weak" || battle.hitFlash === "normal" || battle.hitFlash === "allout";

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1.5 text-xs p5-text-muted hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>撤退返回雙星門</span>
        </button>
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="p5-ribbon">第 {encounter.chapterNo} 章・2D 卡牌對質戰</span>
          <span className="p5-badge-bone">Turn {battle.turn}</span>
          <span className="p5-badge-gold">{encounter.sihuaLaw}</span>
        </div>
      </div>

      {/* Main 2D Card Tabletop */}
      <div className="p5-battle-stage relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-35">
          <Image
            src="/living-app/battle-stage-bg.webp"
            alt="雙星門卡牌戰場"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div
          className="relative z-10 p-4 sm:p-5 space-y-4"
          style={{ background: "linear-gradient(180deg, rgb(11 12 16 / 0.68), rgb(11 12 16 / 0.92))" }}
        >
          {/* Upper Battlefield */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-4 bg-black/80 border border-white/30 p-3 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <div className="relative w-12 h-12 shrink-0 border-2 border-white overflow-hidden bg-black">
                  <Image
                    src="/living-app/protagonist-awakened.webp"
                    alt={classProfile.classTitle}
                    fill
                    sizes="48px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs p5-title-heavy truncate">{classProfile.classTitle}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="p5-energy-orb px-2.5 py-0.5 text-xs">
                      氣機 {battle.energy}/{battle.maxEnergy}
                    </span>
                    <span className="px-2 py-0.5 bg-emerald-950 border border-emerald-400 text-xs p5-text-jade p5-title-heavy inline-flex items-center gap-1">
                      <Shield className="w-3 h-3" />
                      <span>護甲 {battle.playerBlock}</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span>HP</span>
                  <span className="p5-text-jade">
                    {battle.playerHp}/{battle.playerMaxHp}
                  </span>
                </div>
                <div className="h-2 bg-white/15">
                  <div
                    className="h-full transition-all"
                    style={{ width: `${playerHpPct}%`, backgroundColor: "rgb(76 201 176)" }}
                  />
                </div>
              </div>

              {(battle.powerBonusAtk > 0 || battle.powerTurnBlock > 0 || battle.doubleNextAttack) && (
                <div className="flex flex-wrap gap-1 text-xs">
                  {battle.powerBonusAtk > 0 && (
                    <span className="p5-badge-gold">攻 +{battle.powerBonusAtk}</span>
                  )}
                  {battle.powerTurnBlock > 0 && (
                    <span className="p5-badge-bone">每回合甲 +{battle.powerTurnBlock}</span>
                  )}
                  {battle.doubleNextAttack && <span className="p5-ribbon">下擊 ×2！</span>}
                </div>
              )}
            </div>

            <div className="md:col-span-8 flex flex-col sm:flex-row items-center gap-4">
              <div
                className={`relative w-32 h-32 sm:w-36 sm:h-36 shrink-0 bg-black overflow-hidden ${
                  encounter.sihuaLaw === "化忌" ? "p5-boss-aura-ji" : "p5-boss-aura-std"
                } ${shaking ? "p5-shake-hit" : ""}`}
              >
                <Image
                  src={encounter.bossArtSrc}
                  alt={encounter.bossName}
                  fill
                  sizes="144px"
                  className="object-cover object-top"
                  priority
                />
                {(battle.hitFlash === "weak" || battle.hitFlash === "allout") && (
                  <div className="p5-slash-fx" />
                )}
              </div>

              <div className="flex-1 w-full space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className={`px-2 py-0.5 text-xs p5-title-heavy ${EL_CLASS[encounter.element]}`}>
                      {encounter.element}屬
                    </span>
                    <span className="font-serif-editorial text-base sm:text-lg p5-title-heavy">
                      {encounter.bossName}
                    </span>
                  </div>
                  <span className="p5-ribbon text-xs">
                    意圖：{battle.bossStunned ? "定身中（無法攻擊）" : battle.bossIntent.label}
                  </span>
                </div>

                <div className="h-3 bg-black border border-white/40 overflow-hidden">
                  <div
                    className="h-full transition-all duration-300"
                    style={{ width: `${bossHpPct}%`, backgroundColor: "rgb(217 43 43)" }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="p5-text-gold">
                    HP {battle.bossHp}/{battle.bossMaxHp}
                    {battle.bossBlock > 0 ? ` · 護甲 ${battle.bossBlock}` : ""}
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="p5-text-muted">執念護盾</span>
                    {Array.from({ length: battle.bossMaxShield }).map((_, i) => (
                      <span
                        key={i}
                        className={`inline-block w-3 h-3 border ${
                          i < battle.bossShield ? "bg-amber-400 border-white" : "bg-transparent border-white/30"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="text-xs p5-text-muted">
                  弱點：<span className="p5-text-gold">{encounter.weaknessElement}剋{encounter.element}（破盾回氣+抽1）</span>
                  {nextChainEl && (
                    <span className="p5-text-jade ml-2">
                      · 下張出「{nextChainEl}」觸發相生 ×1.5！
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2">
            {battle.floatingPopup && (
              <div
                className={`px-3.5 py-1.5 text-xs sm:text-sm ${
                  battle.floatingPopup.tone === "weak" || battle.floatingPopup.tone === "allout"
                    ? "p5-weak-stamp"
                    : battle.floatingPopup.tone === "heal"
                      ? "p5-heal-stamp"
                      : "p5-warn-stamp"
                }`}
              >
                {battle.floatingPopup.text}
              </div>
            )}

            {battle.allOutReady && (
              <button
                type="button"
                onClick={() => setBattle((prev) => triggerAllOutBreak(prev))}
                className="w-full max-w-md p5-allout-btn py-3 px-4 text-base cursor-pointer"
              >
                三靈合鳴・破忌改命！（護盾已碎・點擊爆發） ▶
              </button>
            )}

            {battle.spiritCutIn && (
              <div className="w-full p5-cutin-banner px-3 py-2">
                <div className="p5-cutin-inner flex items-center gap-3">
                  <div className="relative w-11 h-11 shrink-0 border-2 border-white overflow-hidden bg-black">
                    <Image
                      src={battle.spiritCutIn.art}
                      alt={battle.spiritCutIn.name}
                      fill
                      sizes="44px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs p5-text-gold p5-title-heavy">{battle.spiritCutIn.name}</div>
                    <p className="text-xs text-white leading-snug">{battle.spiritCutIn.line}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {showTalk && (
            <div className="p5-speech p-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="p5-text-gold p5-title-heavy">心防交涉（雙路線收服心魔）</span>
                <button
                  type="button"
                  onClick={() => setShowTalk(false)}
                  className="p5-text-muted hover:text-white cursor-pointer"
                >
                  關閉
                </button>
              </div>
              {!battle.negotiationUnlocked ? (
                <p className="text-xs p5-text-muted">
                  先用卡牌將心魔血量壓至 55% 以下、或擊碎所有執念護盾，即可直接說服心魔歸順！
                </p>
              ) : (
                <>
                  <p className="text-sm text-white">{encounter.shadowQuestion}</p>
                  <div className="space-y-2">
                    {encounter.negotiationOptions.map((opt) => {
                      const myScore = battle.socialStatScores[opt.statId] ?? 55;
                      const eff = Math.max(30, opt.threshold - battle.relicNegotiationDiscount);
                      const ready = myScore >= eff || battle.bossShield === 0;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setShowTalk(false);
                            setBattle((prev) => attemptShadowNegotiation(prev, opt.id));
                          }}
                          className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between gap-2 cursor-pointer ${
                            ready ? "p5-opt-hot" : "p5-opt"
                          }`}
                        >
                          <span>
                            【{opt.statLabel} {myScore}】{opt.label}
                          </span>
                          <span className="p5-badge-gold shrink-0">
                            {ready ? "破執歸順 ▶" : "險中試探"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          )}

          {/* 2D FANNED HAND OF CARDS */}
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between text-xs">
              <span className="p5-text-gold p5-title-heavy">
                手牌（點擊卡牌出牌 · 剩餘氣機 {battle.energy}）
              </span>
              <span className="p5-text-muted">
                抽牌堆 {battle.drawPile.length} · 棄牌堆 {battle.discardPile.length}
              </span>
            </div>

            {battle.hand.length === 0 ? (
              <div className="p5-card-soft p-4 text-center text-xs p5-text-muted">
                本回合手牌已全數打出，點擊「結束回合」抽 5 張新牌！
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                {battle.hand.map((inst, idx) => {
                  const def = CARD_BY_ID[inst.cardId];
                  if (!def) return null;
                  const resolvedEl =
                    def.element === "auto_weak" ? encounter.weaknessElement : def.element ?? null;
                  const isWeak = resolvedEl ? WUXING_OVERCOMES[resolvedEl] === encounter.element : false;
                  const isChain = Boolean(
                    resolvedEl &&
                      battle.lastPlayedElement &&
                      WUXING_GENERATES[battle.lastPlayedElement] === resolvedEl,
                  );
                  return (
                    <MetaphysicalCard2D
                      key={inst.uid}
                      def={def}
                      customName={inst.customName}
                      disabled={battle.energy < def.cost}
                      isWeak={isWeak}
                      isChain={isChain}
                      onClick={() => setBattle((prev) => playCardFromHand(prev, idx))}
                    />
                  );
                })}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/20">
            <div className="flex items-center gap-2 text-xs">
              <span className="px-2.5 py-1.5 bg-black border border-white/30 inline-flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 p5-text-gold" />
                <span>牌堆 {battle.drawPile.length}</span>
              </span>
              <span className="px-2.5 py-1.5 bg-black border border-white/30">
                棄牌 {battle.discardPile.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowTalk((v) => !v)}
                className={`px-3.5 py-2.5 text-xs cursor-pointer inline-flex items-center gap-1.5 ${
                  battle.negotiationUnlocked ? "p5-tarot-btn" : "p5-cmd-skew opacity-70"
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>心防交涉</span>
              </button>
              <button
                type="button"
                onClick={() => setBattle((prev) => endPlayerTurn(prev))}
                className="p5-opt-hot px-5 py-2.5 text-sm cursor-pointer inline-flex items-center gap-1.5"
              >
                <Swords className="w-4 h-4" />
                <span>結束回合（抽 5 牌） ▶</span>
              </button>
            </div>
          </div>

          <div className="bg-black/85 border border-white/20 px-3 py-2 text-xs space-y-0.5">
            {battle.logs.slice(0, 2).map((line, i) => (
              <div key={i} className={i === 0 ? "text-white" : "p5-text-muted"}>
                {i === 0 ? "▶ " : "· "}
                {line}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Five-Element Personalized Theme Switcher + Collectible Deck Viewer / Trimmer */
export function ThemeAndDeckPanel({
  activeTheme,
  natalThemeId,
  deckCardIds,
  soulCardLabel,
  onSelectTheme,
  onRemoveCard,
}: {
  activeTheme: NatalThemeId;
  natalThemeId: NatalThemeId;
  deckCardIds: string[];
  soulCardLabel: string;
  onSelectTheme: (t: NatalThemeId) => void;
  onRemoveCard: (index: number) => void;
}) {
  const [showDeck, setShowDeck] = useState(false);

  return (
    <div className="p5-card-soft p-3.5 sm:p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 text-xs p5-text-gold p5-title-heavy">
          <Palette className="w-3.5 h-3.5" />
          <span>個性化命盤主題（預設依八字日主自動配色）</span>
        </div>
        <button
          type="button"
          onClick={() => setShowDeck((v) => !v)}
          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs p5-opt cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{showDeck ? "收起本命牌庫" : `本命牌庫管理 (${deckCardIds.length} 張)`}</span>
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
        {NATAL_THEMES.map((th) => {
          const isSelected = activeTheme === th.id;
          const isNatal = natalThemeId === th.id;
          return (
            <button
              key={th.id}
              type="button"
              onClick={() => onSelectTheme(th.id)}
              className={`px-2.5 py-2 text-left text-xs cursor-pointer ${
                isSelected ? "p5-opt-hot" : "p5-card-soft text-white"
              }`}
            >
              <div className="p5-title-heavy truncate">
                {th.title}
                {isNatal ? " (本命)" : ""}
              </div>
              <div className="opacity-80 truncate">{th.subtitle}</div>
            </button>
          );
        })}
      </div>

      {showDeck && (
        <div className="pt-2 border-t border-white/15 space-y-2.5">
          <div className="flex items-center justify-between text-xs p5-text-muted">
            <span>點擊垃圾桶可精簡不需要的牌（最少保留 8 張，讓關鍵連攜更好抽！）</span>
            <span className="p5-text-gold">目前 {deckCardIds.length} 張</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {deckCardIds.map((cid, idx) => {
              const def = CARD_BY_ID[cid];
              if (!def) return null;
              return (
                <div
                  key={`${cid}-${idx}`}
                  className="bg-black/80 border border-white/25 p-2 flex items-start justify-between gap-1.5 text-xs"
                >
                  <div className="min-w-0">
                    <div className="p5-title-heavy text-white truncate">
                      [{def.cost}費] {cid === "tr_soul" ? soulCardLabel : def.name}
                    </div>
                    <div className="p5-text-muted truncate mt-0.5">{def.desc}</div>
                  </div>
                  {deckCardIds.length > 8 && (
                    <button
                      type="button"
                      title="精簡此牌"
                      onClick={() => onRemoveCard(idx)}
                      className="p-1 text-white/60 hover:text-red-400 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
