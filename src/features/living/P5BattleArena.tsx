"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { ArrowLeft, Shield, Swords, Sparkles, RotateCcw } from "lucide-react";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import {
  PALACE_STORY_ROOMS,
  getPalaceRoomProgress,
} from "@/lib/engines/living-chart/livingPalaceStoryEngine";
import type { PsychSuiteAnswers } from "@/lib/engines/living-chart/psychometricLabSuiteEngine";
import type { ConfidantStatus, ProtagonistClassProfile, SocialStatItem } from "./rpgGameplayEngine";
import {
  DUAL_GATE_CHAPTERS,
  WUXING_ORDER,
  WUXING_OVERCOMES,
  createBattleState,
  executeEnemyTurn,
  executePlayerAction,
  getSpiritAssistSkills,
  getTenGodSkills,
  resolveChapterEncounter,
  type BattleState,
  type ResolvedChapterEncounter,
  type WuXingElement,
} from "./fiveElementBattleEngine";

const EL_CLASS: Record<WuXingElement, string> = {
  木: "p5-el-wood",
  火: "p5-el-fire",
  土: "p5-el-earth",
  金: "p5-el-metal",
  水: "p5-el-water",
};

const EL_RGB: Record<WuXingElement, string> = {
  木: "rgb(56 178 118)",
  火: "rgb(232 74 58)",
  土: "rgb(228 178 66)",
  金: "rgb(218 224 236)",
  水: "rgb(72 152 232)",
};

/** Interactive SVG Five-Element Pentagram highlighting current boss weakness */
function WuXingPentagramWheel({
  bossElement,
  weaknessElement,
  playerElement,
}: {
  bossElement: WuXingElement;
  weaknessElement: WuXingElement;
  playerElement: WuXingElement;
}) {
  const coords = WUXING_ORDER.map((el, i) => {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    return {
      el,
      x: 64 + Math.cos(angle) * 42,
      y: 64 + Math.sin(angle) * 42,
    };
  });
  const byEl = Object.fromEntries(coords.map((c) => [c.el, c])) as Record<
    WuXingElement,
    { el: WuXingElement; x: number; y: number }
  >;

  return (
    <svg viewBox="0 0 128 128" className="w-24 h-24 shrink-0" aria-label="五行生剋輪盤">
      {/* Outer generation pentagon */}
      <polygon
        points={coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ")}
        fill="none"
        stroke="rgb(246 243 235 / 0.22)"
        strokeWidth="1.2"
      />
      {/* Inner overcoming star */}
      {WUXING_ORDER.map((el) => {
        const from = byEl[el];
        const to = byEl[WUXING_OVERCOMES[el]];
        const isActiveCounter = el === weaknessElement && WUXING_OVERCOMES[el] === bossElement;
        return (
          <line
            key={`${el}-${WUXING_OVERCOMES[el]}`}
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            stroke={isActiveCounter ? "rgb(242 201 76)" : "rgb(217 43 43 / 0.3)"}
            strokeWidth={isActiveCounter ? "2.6" : "1"}
            strokeDasharray={isActiveCounter ? undefined : "3 3"}
          />
        );
      })}
      {/* Nodes */}
      {coords.map((c) => {
        const isWeak = c.el === weaknessElement;
        const isBoss = c.el === bossElement;
        const isPlayer = c.el === playerElement;
        return (
          <g key={c.el}>
            <circle
              cx={c.x}
              cy={c.y}
              r={isWeak || isBoss ? 14 : 11.5}
              fill={EL_RGB[c.el]}
              stroke={isWeak ? "rgb(242 201 76)" : isBoss ? "rgb(217 43 43)" : isPlayer ? "rgb(246 243 235)" : "rgb(11 12 16)"}
              strokeWidth={isWeak || isBoss ? "2.5" : "1.5"}
            />
            <text
              x={c.x}
              y={c.y + 4.5}
              textAnchor="middle"
              fontSize="12"
              fontWeight="900"
              fill={c.el === "土" || c.el === "金" ? "rgb(11 12 16)" : "rgb(246 243 235)"}
            >
              {c.el}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Stylized P5 Shadow Boss Emblem SVG scaled by SiHua danger & hit flash */
function ShadowBossVisual({
  encounter,
  hitFlash,
  bossShield,
  bossMaxShield,
  bossStunned,
}: {
  encounter: ResolvedChapterEncounter;
  hitFlash: BattleState["hitFlash"];
  bossShield: number;
  bossMaxShield: number;
  bossStunned: boolean;
}) {
  const isJi = encounter.sihuaLaw === "化忌";
  const shaking = hitFlash === "weak" || hitFlash === "normal" || hitFlash === "allout";

  return (
    <div
      className={`relative mx-auto w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center ${
        shaking ? "p5-shake-hit" : ""
      }`}
    >
      {/* Outer crimson / gold geometric frame */}
      <div
        className={`w-36 h-36 sm:w-44 sm:h-44 flex flex-col items-center justify-center relative bg-black ${
          isJi ? "p5-boss-aura-ji" : "p5-boss-aura-std"
        }`}
      >
        <svg viewBox="0 0 160 160" className="w-full h-full" aria-label={encounter.bossName}>
          <defs>
            <radialGradient id="bossGlow" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor={isJi ? "rgb(217 43 43)" : EL_RGB[encounter.element]} stopOpacity="0.42" />
              <stop offset="100%" stopColor="rgb(11 12 16)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="160" height="160" fill="url(#bossGlow)" />
          {/* Zodiac ring */}
          <circle cx="80" cy="80" r="62" fill="none" stroke="rgb(246 243 235 / 0.18)" strokeWidth="1.2" strokeDasharray="5 4" />
          <polygon
            points="80,14 142,80 80,146 18,80"
            fill="none"
            stroke={isJi ? "rgb(217 43 43 / 0.7)" : "rgb(242 201 76 / 0.6)"}
            strokeWidth="1.6"
          />
          {/* Stylized Shadow Knight Mask Silhouette */}
          <path
            d="M80 28 L108 46 L118 82 L100 124 L80 134 L60 124 L42 82 L52 46 Z"
            fill="rgb(18 20 28)"
            stroke={isJi ? "rgb(217 43 43)" : "rgb(246 243 235)"}
            strokeWidth="2.5"
          />
          {/* Crown horns */}
          <path
            d="M52 48 L34 26 L64 38 M108 48 L126 26 L96 38"
            fill={isJi ? "rgb(217 43 43)" : "rgb(242 201 76)"}
          />
          {/* Piercing P5 glowing eyes */}
          <polygon points="56,74 74,80 58,85" fill={bossStunned ? "rgb(140 146 160)" : "rgb(242 201 76)"} />
          <polygon points="104,74 86,80 102,85" fill={bossStunned ? "rgb(140 146 160)" : "rgb(242 201 76)"} />
          {/* Center ZiWei Star Glyph */}
          <text
            x="80"
            y="112"
            textAnchor="middle"
            fontSize="16"
            fontWeight="900"
            fill="rgb(246 243 235)"
          >
            {encounter.majorStar.slice(0, 2)}
          </text>
        </svg>

        {/* Slash FX overlay */}
        {(hitFlash === "weak" || hitFlash === "allout") && <div className="p5-slash-fx" />}

        {/* Broken shield tag */}
        {bossShield === 0 && (
          <div className="absolute -bottom-3 px-3 py-0.5 p5-badge-gold text-xs">
            護盾擊碎・BREAK！
          </div>
        )}
        {bossShield > 0 && bossStunned && (
          <div className="absolute -bottom-3 px-3 py-0.5 p5-badge-bone text-xs">
            樞鶴斷脈・定身中
          </div>
        )}
      </div>

      {/* Shield diamonds */}
      <div className="absolute -top-2 right-0 flex items-center gap-1 bg-black border border-white/50 px-2 py-1">
        <span className="text-xs p5-text-gold mr-1">盾</span>
        {Array.from({ length: bossMaxShield }).map((_, idx) => (
          <span
            key={idx}
            className={`inline-block w-3 h-3 border ${
              idx < bossShield ? "bg-amber-400 border-white" : "bg-transparent border-white/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export interface P5BattleArenaProps {
  encounter: ResolvedChapterEncounter;
  analysis: UnifiedAnalysisResponse;
  classProfile: ProtagonistClassProfile;
  socialStats: SocialStatItem[];
  confidants: ConfidantStatus[];
  answeredRatio: number;
  onExit: () => void;
  onVictory: (encounter: ResolvedChapterEncounter) => void;
}

export function P5BattleArena({
  encounter,
  analysis,
  classProfile,
  socialStats,
  confidants,
  answeredRatio,
  onExit,
  onVictory,
}: P5BattleArenaProps) {
  const [battle, setBattle] = useState<BattleState>(() =>
    createBattleState({ encounter, analysis, socialStats, answeredRatio }),
  );
  const [cmdMenu, setCmdMenu] = useState<"attack" | "tengod" | "spirit">("attack");
  const [victoryReported, setVictoryReported] = useState(false);

  // Automatic enemy turn after short dramatic beat
  useEffect(() => {
    if (battle.phase !== "enemy_pending") return;
    const timer = window.setTimeout(() => {
      setBattle((prev) => executeEnemyTurn(prev));
    }, 680);
    return () => window.clearTimeout(timer);
  }, [battle.phase]);

  useEffect(() => {
    if (battle.phase === "victory" && !victoryReported) {
      setVictoryReported(true);
      onVictory(encounter);
    }
  }, [battle.phase, victoryReported, onVictory, encounter]);

  const tenGodSkills = useMemo(() => getTenGodSkills(battle.playerElement), [battle.playerElement]);
  const spiritAssists = useMemo(() => getSpiritAssistSkills(confidants), [confidants]);

  const dispatchAction = (action: Parameters<typeof executePlayerAction>[1]) => {
    if (battle.phase !== "player") return;
    setBattle((prev) => executePlayerAction(prev, action));
  };

  // ==================== VICTORY SEAL SCREEN ====================
  if (battle.phase === "victory") {
    return (
      <div className="space-y-4">
        <div className="p5-battle-stage p-5 sm:p-6 text-center space-y-5">
          <div className="inline-block p5-ribbon text-xs">CHAPTER CLEAR · 破忌結算</div>
          <div className="p5-allout-btn py-3 px-5 text-xl sm:text-2xl font-serif-editorial">
            三靈合鳴・破忌改命！
          </div>

          <div className="max-w-sm mx-auto p5-seal-glow p-5 space-y-2.5">
            <div className="text-xs p5-text-gold tracking-widest">
              第 {encounter.chapterNo} 章星印・點亮
            </div>
            <div className="font-serif-editorial text-2xl p5-title-heavy text-white">
              {encounter.sealName}
            </div>
            <div className="text-xs p5-text-muted">
              {encounter.palaceLabel}（{encounter.majorStar}）× {encounter.zodiacSign}
            </div>
            <p className="text-sm text-white pt-1 leading-relaxed">
              {encounter.victorySealLine}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto text-sm">
            <div className="p5-card-soft p-3">
              <div className="text-xs p5-text-muted">五維能力成長</div>
              <div className="p5-title-heavy p5-text-gold mt-1">
                {encounter.rewardStatA} +4 ／ {encounter.rewardStatB} +3
              </div>
            </div>
            <div className="p5-card-soft p-3">
              <div className="text-xs p5-text-muted">通關回合</div>
              <div className="p5-title-heavy text-white mt-1">
                第 {battle.turn} 回合擊破
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onExit}
            className="w-full max-w-sm p5-opt-hot py-3 text-sm cursor-pointer"
          >
            確認・返回雙星門星圖 ▶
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
          心神耗盡，但你的星盤紀錄毫髮無損
        </h3>
        <p className="text-sm p5-text-muted max-w-md mx-auto">
          提示：多用「{encounter.weaknessElement}」系招式破盾搶乘勢連擊，看到心魔蓄力「化忌反噬」時開「守心・相生」或曜猊護盾即可輕鬆翻盤。
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={() =>
              setBattle(createBattleState({ encounter, analysis, socialStats, answeredRatio }))
            }
            className="p5-opt-hot px-5 py-2.5 text-sm inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>立即再戰</span>
          </button>
          <button
            type="button"
            onClick={onExit}
            className="p5-opt px-5 py-2.5 text-sm cursor-pointer"
          >
            返回雙星門星圖
          </button>
        </div>
      </div>
    );
  }

  const intentLabel =
    battle.bossIntent === "unleash_ji"
      ? "危險預告：下回合引爆「化忌反噬」（高傷！建議守心或斷脈）"
      : battle.bossIntent === "charge_ji"
        ? "敵方意圖：下回合開始蓄力「化忌反噬」"
        : "敵方意圖：下回合發動「執念斬擊」";

  const bossHpPct = Math.round((battle.bossHp / battle.bossMaxHp) * 100);
  const playerHpPct = Math.round((battle.playerHp / battle.playerMaxHp) * 100);
  const playerSpPct = Math.round((battle.playerSp / battle.playerMaxSp) * 100);

  return (
    <div className="space-y-3">
      {/* Top Exit & Battle Rule Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1.5 text-xs p5-text-muted hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>撤退返回雙星門</span>
        </button>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="p5-ribbon">第 {encounter.chapterNo} 章・心魔對質戰</span>
          <span className="p5-badge-bone">Turn {battle.turn}</span>
          {battle.oneMoreActive && (
            <span className="p5-badge-gold">乘勢連擊 1 MORE！</span>
          )}
        </div>
      </div>

      {/* Main Battle Stage */}
      <div className="p5-battle-stage p-4 sm:p-5 space-y-4">
        {/* Enemy HUD */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`px-2 py-0.5 text-xs p5-title-heavy ${EL_CLASS[encounter.element]}`}>
                屬性：{encounter.element}
              </span>
              <span className="font-serif-editorial text-base sm:text-lg p5-title-heavy">
                {encounter.bossName}
              </span>
              <span
                className={`px-2 py-0.5 text-xs p5-title-heavy ${
                  encounter.sihuaLaw === "化忌" ? "p5-ribbon" : "p5-badge-gold"
                }`}
              >
                {encounter.sihuaLaw}
              </span>
            </div>
            <span className="text-xs p5-text-gold">
              HP {battle.bossHp} / {battle.bossMaxHp}
            </span>
          </div>

          <div className="h-3 bg-black border border-white/40 overflow-hidden">
            <div
              className="h-full transition-all duration-300"
              style={{ width: `${bossHpPct}%`, backgroundColor: "rgb(217 43 43)" }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className={battle.bossIntent === "unleash_ji" ? "p5-text-crimson p5-title-heavy" : "p5-text-muted"}>
              {intentLabel}
            </span>
            <span className="p5-text-gold">
              弱點：{encounter.weaknessElement}剋{encounter.element}
              {battle.resonanceBonusPct > 0 ? ` · 殿內共鳴 +${battle.resonanceBonusPct}%` : ""}
            </span>
          </div>
        </div>

        {/* Center Boss + Floating Impact + Cut-in */}
        <div className="relative py-2 flex flex-col items-center justify-center gap-3">
          <ShadowBossVisual
            encounter={encounter}
            hitFlash={battle.hitFlash}
            bossShield={battle.bossShield}
            bossMaxShield={battle.bossMaxShield}
            bossStunned={battle.bossStunned}
          />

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

          {/* ALL-OUT BREAK BUTTON WHEN SHIELD IS 0 */}
          {battle.allOutReady && battle.phase === "player" && (
            <button
              type="button"
              onClick={() => dispatchAction({ type: "all_out_break" })}
              className="w-full max-w-md p5-allout-btn py-3.5 px-4 text-base sm:text-lg cursor-pointer"
            >
              三靈合鳴・破忌改命！（發動全場總攻擊） ▶
            </button>
          )}

          {/* Spirit Cut-In Strip */}
          {battle.spiritCutIn && (
            <div className="w-full p5-cutin-banner px-3 py-2">
              <div className="p5-cutin-inner flex items-center gap-3">
                <div className="relative w-12 h-12 shrink-0 border-2 border-white overflow-hidden bg-black">
                  <Image
                    src={battle.spiritCutIn.art}
                    alt={battle.spiritCutIn.name}
                    fill
                    sizes="48px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-xs p5-text-gold p5-title-heavy">{battle.spiritCutIn.name}</div>
                  <p className="text-xs sm:text-sm text-white leading-snug">{battle.spiritCutIn.line}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Tactical Console: Protagonist + Pentagram Left | P5 Command Menu Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2 border-t border-white/20">
          {/* Left: Protagonist Status & Five-Element Pentagram */}
          <div className="lg:col-span-5 flex items-center gap-3 bg-black/70 border border-white/25 p-3">
            <WuXingPentagramWheel
              bossElement={encounter.element}
              weaknessElement={encounter.weaknessElement}
              playerElement={battle.playerElement}
            />
            <div className="flex-1 min-w-0 space-y-2">
              <div className="flex items-center justify-between gap-1">
                <span className="text-xs p5-title-heavy truncate">{classProfile.classTitle}</span>
                <span className={`px-1.5 py-0.5 text-xs p5-title-heavy ${EL_CLASS[battle.playerElement]}`}>
                  日主 {battle.playerElement}
                </span>
              </div>

              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span>HP</span>
                  <span className="p5-text-jade">{battle.playerHp}/{battle.playerMaxHp}</span>
                </div>
                <div className="h-2 bg-white/15">
                  <div
                    className="h-full transition-all"
                    style={{ width: `${playerHpPct}%`, backgroundColor: "rgb(76 201 176)" }}
                  />
                </div>
              </div>

              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span>心力 SP</span>
                  <span className="p5-text-gold">{battle.playerSp}/{battle.playerMaxSp}</span>
                </div>
                <div className="h-2 bg-white/15">
                  <div
                    className="h-full transition-all"
                    style={{ width: `${playerSpPct}%`, backgroundColor: "rgb(242 201 76)" }}
                  />
                </div>
              </div>

              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span>靈獸羈絆</span>
                  <span className="p5-text-crimson">{battle.bondGauge}%</span>
                </div>
                <div className="h-2 bg-white/15">
                  <div
                    className="h-full transition-all"
                    style={{ width: `${battle.bondGauge}%`, backgroundColor: "rgb(217 43 43)" }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right: P5 4-Command Tactical Menu + Sub-Action Drawer */}
          <div className="lg:col-span-7 space-y-2.5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                type="button"
                disabled={battle.phase !== "player"}
                onClick={() => setCmdMenu("attack")}
                className={`py-2.5 px-2 text-xs cursor-pointer inline-flex items-center justify-center gap-1 ${
                  cmdMenu === "attack" ? "p5-cmd-skew-on" : "p5-cmd-skew"
                }`}
              >
                <Swords className="w-3.5 h-3.5" />
                <span>破局・五行攻</span>
              </button>
              <button
                type="button"
                disabled={battle.phase !== "player"}
                onClick={() => setCmdMenu("tengod")}
                className={`py-2.5 px-2 text-xs cursor-pointer inline-flex items-center justify-center gap-1 ${
                  cmdMenu === "tengod" ? "p5-cmd-skew-on" : "p5-cmd-skew"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>十神技</span>
              </button>
              <button
                type="button"
                disabled={battle.phase !== "player"}
                onClick={() => dispatchAction({ type: "guard_generate" })}
                className="py-2.5 px-2 text-xs cursor-pointer p5-cmd-skew inline-flex items-center justify-center gap-1"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>守心・相生</span>
              </button>
              <button
                type="button"
                disabled={battle.phase !== "player"}
                onClick={() => setCmdMenu("spirit")}
                className={`py-2.5 px-2 text-xs cursor-pointer inline-flex items-center justify-center gap-1 ${
                  cmdMenu === "spirit" ? "p5-cmd-skew-on" : "p5-cmd-skew"
                }`}
              >
                <span>靈獸援護</span>
              </button>
            </div>

            {/* Sub-menu: Five-Element Basic Attack */}
            {cmdMenu === "attack" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[battle.playerElement, battle.secondaryElement].map((el) => {
                  const isWeak = WUXING_OVERCOMES[el] === encounter.element;
                  return (
                    <button
                      key={el}
                      type="button"
                      disabled={battle.phase !== "player"}
                      onClick={() => dispatchAction({ type: "element_attack", element: el })}
                      className={`p-3 text-left flex items-center justify-between gap-2 cursor-pointer ${
                        isWeak ? "p5-opt-hot" : "p5-opt"
                      }`}
                    >
                      <div>
                        <div className="text-sm p5-title-heavy">
                          {el}系破局斬（不耗 SP）
                        </div>
                        <div className="text-xs opacity-85">
                          {isWeak
                            ? `${el}剋${encounter.element}・命中觸發乘勢連擊`
                            : `穩健累積傷害與靈獸羈絆`}
                        </div>
                      </div>
                      {isWeak && <span className="p5-badge-gold text-xs shrink-0">WEAK!</span>}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Sub-menu: Ten-God Skills */}
            {cmdMenu === "tengod" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {tenGodSkills.map((sk) => {
                  const canAfford = battle.playerSp >= sk.spCost;
                  const hitsWeak =
                    sk.element === "auto_weak" ||
                    (sk.id === "guansha" && WUXING_OVERCOMES[sk.element] === encounter.element);
                  return (
                    <button
                      key={sk.id}
                      type="button"
                      disabled={battle.phase !== "player" || !canAfford}
                      onClick={() => dispatchAction({ type: "tengod_skill", skillId: sk.id })}
                      className={`p-2.5 text-left cursor-pointer ${
                        !canAfford ? "p5-card-soft opacity-45" : hitsWeak ? "p5-opt-hot" : "p5-opt"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 text-xs p5-title-heavy">
                        <span>{sk.name}</span>
                        <span>SP {sk.spCost}</span>
                      </div>
                      <div className="text-xs opacity-85 mt-0.5 leading-snug">{sk.desc}</div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Sub-menu: Spirit Assists */}
            {cmdMenu === "spirit" && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {spiritAssists.map((sp) => {
                  const canCast = battle.bondGauge >= sp.bondCost;
                  return (
                    <button
                      key={sp.spiritId}
                      type="button"
                      disabled={battle.phase !== "player" || !canCast}
                      onClick={() => dispatchAction({ type: "spirit_assist", spiritId: sp.spiritId })}
                      className={`p-2.5 text-left cursor-pointer ${
                        !canCast ? "p5-card-soft opacity-45" : "p5-opt-hot"
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs p5-title-heavy">
                        <span>{sp.skillName}</span>
                        <span>{sp.bondCost}%</span>
                      </div>
                      <div className="text-xs opacity-90 mt-0.5">{sp.name}</div>
                      <div className="text-xs opacity-80 mt-0.5 leading-snug">{sp.desc}</div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Compact Combat Log */}
        <div className="bg-black/80 border border-white/20 px-3 py-2 text-xs space-y-1">
          {battle.logs.slice(0, 2).map((line, idx) => (
            <div key={idx} className={idx === 0 ? "text-white" : "p5-text-muted"}>
              {idx === 0 ? "▶ " : "· "}
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** 12-Chapter East-West Dual-Gate Campaign Star Map */
export function DualGateCampaignMap({
  analysis,
  psychAnswers,
  monthlyRoomId,
  dailyRoomId,
  clearedSeals,
  onOpenDialogue,
  onStartBattle,
}: {
  analysis: UnifiedAnalysisResponse;
  psychAnswers: PsychSuiteAnswers;
  monthlyRoomId: string;
  dailyRoomId: string;
  clearedSeals: string[];
  onOpenDialogue: (roomId: string) => void;
  onStartBattle: (encounter: ResolvedChapterEncounter, answeredRatio: number) => void;
}) {
  const encounters = useMemo(
    () => DUAL_GATE_CHAPTERS.map((ch) => resolveChapterEncounter(ch, analysis)),
    [analysis],
  );

  const defaultSelected =
    encounters.find((e) => e.roomId === monthlyRoomId)?.roomId ?? encounters[0].roomId;
  const [selectedRoomId, setSelectedRoomId] = useState<string>(defaultSelected);

  const selectedEnc =
    encounters.find((e) => e.roomId === selectedRoomId) ?? encounters[0];
  const selectedRoom =
    PALACE_STORY_ROOMS.find((r) => r.id === selectedEnc.roomId) ?? PALACE_STORY_ROOMS[0];
  const selectedProg = getPalaceRoomProgress(selectedRoom, psychAnswers);
  const answeredRatio =
    selectedProg.totalCount > 0 ? selectedProg.answeredCount / selectedProg.totalCount : 0;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="p5-ribbon text-xs">TWELVE DUAL GATES · 東西雙星門主線</span>
          <h2 className="font-serif-editorial text-xl p5-title-heavy mt-1.5">
            紫微十二宮 × 黃道十二星幕・連鎖戰役
          </h2>
        </div>
        <span className="p5-badge-gold text-xs">
          已點亮星印 {clearedSeals.length} / 12
        </span>
      </div>

      {/* Interactive Constellation Star Map SVG */}
      <div className="p5-card p-3 sm:p-4">
        <svg viewBox="0 0 600 232" className="w-full h-auto select-none" role="img" aria-label="十二章東西雙星門連鎖星圖">
          {/* Constellation connecting polyline */}
          <polyline
            points={encounters.map((e) => `${e.mapX},${e.mapY}`).join(" ")}
            fill="none"
            stroke="rgb(242 201 76 / 0.35)"
            strokeWidth="1.8"
            strokeDasharray="4 4"
          />
          {encounters.map((enc) => {
            const isSelected = enc.roomId === selectedEnc.roomId;
            const isCleared = clearedSeals.includes(enc.roomId);
            const isMonth = enc.roomId === monthlyRoomId;
            const isJi = enc.sihuaLaw === "化忌";
            return (
              <g
                key={enc.roomId}
                className="cursor-pointer"
                onClick={() => setSelectedRoomId(enc.roomId)}
              >
                {isSelected && (
                  <circle
                    cx={enc.mapX}
                    cy={enc.mapY}
                    r={22}
                    fill="rgb(217 43 43 / 0.25)"
                    stroke="rgb(242 201 76)"
                    strokeWidth="2"
                  />
                )}
                <circle
                  cx={enc.mapX}
                  cy={enc.mapY}
                  r={isSelected ? 15 : 12.5}
                  fill={
                    isCleared
                      ? "rgb(242 201 76)"
                      : isJi
                        ? "rgb(217 43 43)"
                        : isMonth
                          ? "rgb(76 201 176)"
                          : "rgb(28 31 41)"
                  }
                  stroke={isSelected ? "rgb(246 243 235)" : EL_RGB[enc.element]}
                  strokeWidth="2.2"
                />
                <text
                  x={enc.mapX}
                  y={enc.mapY + 4}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="900"
                  fill={isCleared || isMonth ? "rgb(11 12 16)" : "rgb(246 243 235)"}
                >
                  {enc.chapterNo}
                </text>
                <text
                  x={enc.mapX}
                  y={enc.mapY + 29}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="800"
                  fill={isSelected ? "rgb(242 201 76)" : "rgb(246 243 235 / 0.85)"}
                >
                  {enc.palaceLabel.replace("宮", "")}·{enc.zodiacSign.slice(0, 2)}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/15 text-xs p5-text-muted">
          <span>金點＝星印已點亮</span>
          <span>紅點＝本命化忌警戒殿</span>
          <span>青點＝本月流月共振門</span>
        </div>
      </div>

      {/* Selected Chapter Brief Card */}
      <div className="p5-card-gold p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="p5-ribbon text-xs">第 {selectedEnc.chapterNo} 章</span>
              <span className={`px-2 py-0.5 text-xs p5-title-heavy ${EL_CLASS[selectedEnc.element]}`}>
                屬性：{selectedEnc.element}
              </span>
              <span className="p5-badge-bone text-xs">
                主星：{selectedEnc.majorStar}
              </span>
              <span className="p5-badge-gold text-xs">{selectedEnc.sihuaLaw}</span>
              {selectedEnc.roomId === dailyRoomId && (
                <span className="p5-ribbon text-xs">今日星門</span>
              )}
            </div>
            <h3 className="font-serif-editorial text-xl p5-title-heavy mt-2">
              {selectedEnc.palaceLabel} × {selectedEnc.zodiacSign}（{selectedEnc.guardianPlanet}守護）
            </h3>
          </div>
          {clearedSeals.includes(selectedEnc.roomId) && (
            <span className="p5-badge-gold text-xs">已獲「{selectedEnc.sealName}」</span>
          )}
        </div>

        <p className="text-sm text-white leading-relaxed">{selectedEnc.sihuaRuleText}</p>
        <p className="text-xs p5-text-muted">
          殿主心魔：{selectedEnc.bossName} · 弱點：{selectedEnc.weaknessElement}剋{selectedEnc.element} ·
          殿內交涉進度：{selectedProg.answeredCount}/{selectedProg.totalCount} 句
          {answeredRatio > 0 ? `（戰鬥共鳴傷害 +${Math.round(answeredRatio * 20)}%）` : ""}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => onStartBattle(selectedEnc, answeredRatio)}
            className="p5-opt-hot py-3 text-sm cursor-pointer inline-flex items-center justify-center gap-1.5"
          >
            <Swords className="w-4 h-4" />
            <span>開啟心魔對質戰（五行破盾） ▶</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenDialogue(selectedEnc.roomId)}
            className="p5-opt py-3 text-sm cursor-pointer"
          >
            推門交涉・答題校準（{selectedProg.answeredCount}/{selectedProg.totalCount}）
          </button>
        </div>
      </div>
    </div>
  );
}
