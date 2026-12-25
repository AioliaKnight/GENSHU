"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, MessageSquare, RotateCcw, Shield, Sparkles, Swords } from "lucide-react";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import {
  PALACE_STORY_ROOMS,
  getPalaceRoomProgress,
} from "@/lib/engines/living-chart/livingPalaceStoryEngine";
import type { PsychSuiteAnswers } from "@/lib/engines/living-chart/psychometricLabSuiteEngine";
import type { ConfidantStatus, ProtagonistClassProfile, SocialStatItem } from "./rpgGameplayEngine";
import type { PlayerProgression, StoryBranchChoice } from "./chronicleStoryEngine";
import {
  DUAL_GATE_CHAPTERS,
  QIMEN_STANCES,
  WUXING_GENERATES,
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
  type TenGodSkill,
  type TimingGrade,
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
    <svg viewBox="0 0 128 128" className="w-20 h-20 shrink-0" aria-label="五行生剋輪盤">
      <polygon
        points={coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ")}
        fill="none"
        stroke="rgb(246 243 235 / 0.25)"
        strokeWidth="1.2"
      />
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
              stroke={
                isWeak
                  ? "rgb(242 201 76)"
                  : isBoss
                    ? "rgb(217 43 43)"
                    : isPlayer
                      ? "rgb(246 243 235)"
                      : "rgb(11 12 16)"
              }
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

/** High-Craft Boss Portrait Visual using bespoke /living-app/boss-*.webp artwork */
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
  const shaking =
    hitFlash === "weak" || hitFlash === "normal" || hitFlash === "allout" || hitFlash === "parry";

  return (
    <div
      className={`relative mx-auto w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center ${
        shaking ? "p5-shake-hit" : ""
      }`}
    >
      <div
        className={`relative w-40 h-40 sm:w-48 sm:h-48 overflow-hidden bg-black ${
          isJi ? "p5-boss-aura-ji" : "p5-boss-aura-std"
        }`}
      >
        <Image
          src={encounter.bossArtSrc}
          alt={encounter.bossName}
          fill
          sizes="200px"
          className="object-cover object-top"
          priority
        />
        {(hitFlash === "weak" || hitFlash === "allout" || hitFlash === "parry") && (
          <div className="p5-slash-fx" />
        )}
        {bossShield === 0 && (
          <div className="absolute bottom-2 inset-x-2 text-center py-0.5 p5-badge-gold text-xs">
            護盾擊碎・BREAK！
          </div>
        )}
        {bossShield > 0 && bossStunned && (
          <div className="absolute bottom-2 inset-x-2 text-center py-0.5 p5-badge-bone text-xs">
            樞鶴斷脈・定身中
          </div>
        )}
      </div>

      {/* Shield diamonds */}
      <div className="absolute -top-2 right-0 flex items-center gap-1 bg-black border border-white/60 px-2 py-1">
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

type PendingQteAction =
  | { kind: "element_attack"; element: WuXingElement; label: string }
  | { kind: "tengod_skill"; skillId: TenGodSkill["id"]; label: string };

export interface P5BattleArenaProps {
  encounter: ResolvedChapterEncounter;
  analysis: UnifiedAnalysisResponse;
  classProfile: ProtagonistClassProfile;
  socialStats: SocialStatItem[];
  confidants: ConfidantStatus[];
  answeredRatio: number;
  equippedSeals?: string[];
  progression?: PlayerProgression;
  storyBuff?: StoryBranchChoice["buffId"] | null;
  onExit: () => void;
  onVictory: (encounter: ResolvedChapterEncounter, route: "combat" | "negotiation") => void;
}

export function P5BattleArena({
  encounter,
  analysis,
  classProfile,
  socialStats,
  confidants,
  answeredRatio,
  equippedSeals = [],
  progression,
  storyBuff = null,
  onExit,
  onVictory,
}: P5BattleArenaProps) {
  const [battle, setBattle] = useState<BattleState>(() =>
    createBattleState({ encounter, analysis, socialStats, answeredRatio, equippedSeals, progression, storyBuff }),
  );
  const [cmdMenu, setCmdMenu] = useState<"attack" | "tengod" | "spirit" | "talk">("attack");
  const [victoryReported, setVictoryReported] = useState(false);

  // Layer 1A: Active Timing QTE State
  const [pendingQte, setPendingQte] = useState<PendingQteAction | null>(null);
  const [qtePos, setQtePos] = useState(12); // 0..100
  const qtePosRef = useRef(12);

  // Layer 1B: Active 1.25s Parry Window State
  const [parryWindowOpen, setParryWindowOpen] = useState(false);
  const parryHandledRef = useRef(false);

  // Gold zone width widens when in 景門・觀微 or 化科
  const goldHalfWidth =
    (battle.qimenStance === "jing" ? 13 : 8.5) +
    (encounter.sihuaLaw === "化科" ? 3 : 0) +
    battle.relicQteGoldBonus;
  const silverHalfWidth = goldHalfWidth + 14;

  // Animate 60fps QTE needle when pendingQte is active
  useEffect(() => {
    if (!pendingQte) return;
    let raf = 0;
    const start = performance.now();
    const speed = battle.qimenStance === "jing" ? 0.085 : 0.115;

    const tick = (now: number) => {
      const elapsed = now - start;
      // Triangle wave 0 -> 100 -> 0
      const cycle = (elapsed * speed) % 200;
      const pos = cycle <= 100 ? cycle : 200 - cycle;
      qtePosRef.current = pos;
      setQtePos(pos);
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [pendingQte, battle.qimenStance]);

  const lockInQte = useCallback(() => {
    if (!pendingQte) return;
    const dist = Math.abs(qtePosRef.current - 50);
    const grade: TimingGrade =
      dist <= goldHalfWidth ? "gold" : dist <= silverHalfWidth ? "silver" : "miss";

    const act = pendingQte;
    setPendingQte(null);

    if (act.kind === "element_attack") {
      setBattle((prev) =>
        executePlayerAction(prev, {
          type: "element_attack",
          element: act.element,
          timingGrade: grade,
        }),
      );
    } else {
      setBattle((prev) =>
        executePlayerAction(prev, {
          type: "tengod_skill",
          skillId: act.skillId,
          timingGrade: grade,
        }),
      );
    }
  }, [pendingQte, goldHalfWidth, silverHalfWidth]);

  // Allow Spacebar to trigger QTE lock-in or Parry!
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== "Space") return;
      if (pendingQte) {
        e.preventDefault();
        lockInQte();
      } else if (parryWindowOpen && !parryHandledRef.current) {
        e.preventDefault();
        parryHandledRef.current = true;
        setParryWindowOpen(false);
        setBattle((prev) => executeEnemyTurn(prev, true));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pendingQte, lockInQte, parryWindowOpen]);

  // Enemy turn with 1.25s Active Parry window
  useEffect(() => {
    if (battle.phase !== "enemy_pending") {
      setParryWindowOpen(false);
      return;
    }
    parryHandledRef.current = false;
    const canParry = !battle.bossStunned && battle.bossIntent !== "charge_ji";
    if (canParry) setParryWindowOpen(true);

    const timer = window.setTimeout(() => {
      if (parryHandledRef.current) return;
      parryHandledRef.current = true;
      setParryWindowOpen(false);
      setBattle((prev) => executeEnemyTurn(prev, false));
    }, canParry ? 1250 : 650);

    return () => window.clearTimeout(timer);
  }, [battle.phase, battle.bossStunned, battle.bossIntent]);

  const handleParryTap = () => {
    if (!parryWindowOpen || parryHandledRef.current) return;
    parryHandledRef.current = true;
    setParryWindowOpen(false);
    setBattle((prev) => executeEnemyTurn(prev, true));
  };

  useEffect(() => {
    if (battle.phase === "victory" && !victoryReported) {
      setVictoryReported(true);
      onVictory(encounter, battle.victoryRoute ?? "combat");
    }
  }, [battle.phase, battle.victoryRoute, victoryReported, onVictory, encounter]);

  const tenGodSkills = useMemo(
    () => getTenGodSkills(battle.playerElement, battle.activeAspect),
    [battle.playerElement, battle.activeAspect],
  );
  const spiritAssists = useMemo(() => getSpiritAssistSkills(confidants), [confidants]);

  const dispatchDirect = (action: Parameters<typeof executePlayerAction>[1]) => {
    if (battle.phase !== "player" || pendingQte) return;
    setBattle((prev) => executePlayerAction(prev, action));
  };

  // ==================== VICTORY SEAL SCREEN ====================
  if (battle.phase === "victory") {
    const byTalk = battle.victoryRoute === "negotiation";
    return (
      <div className="space-y-4">
        <div className="p5-battle-stage p-5 sm:p-6 text-center space-y-5">
          <div className="inline-block p5-ribbon text-xs">
            {byTalk ? "SHADOW PERSUADED · 心防破執歸順" : "CHAPTER CLEAR · 破忌結算"}
          </div>
          <div className="p5-allout-btn py-3 px-5 text-xl sm:text-2xl font-serif-editorial">
            {byTalk ? "以心破執・心魔歸順！" : "三靈合鳴・破忌改命！"}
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
                {encounter.rewardStatA} +{byTalk ? 5 : 4} ／ {encounter.rewardStatB} +3
              </div>
            </div>
            <div className="p5-card-soft p-3">
              <div className="text-xs p5-text-muted">通關路線</div>
              <div className="p5-title-heavy text-white mt-1">
                {byTalk ? `第 ${battle.turn} 回合・交涉收服` : `第 ${battle.turn} 回合・五行擊破`}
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
          攻略提示：先切「景門・觀微」拉寬 QTE 金區，用「{encounter.weaknessElement}」系連破護盾；敵方出招瞬間抓準「化煞反擊 PARRY」可彈傷 45%，血量過半後還可直接開「心防交涉」收服。
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => {
              setPendingQte(null);
              setBattle(createBattleState({ encounter, analysis, socialStats, answeredRatio, equippedSeals, progression, storyBuff }));
            }}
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
      ? "危險預告：下回合引爆「化忌反噬」— 準備守心或抓準紅光化煞反擊！"
      : battle.bossIntent === "charge_ji"
        ? "敵方意圖：下回合蓄力「化忌反噬」"
        : "敵方意圖：下回合「執念斬擊」（可觸發化煞反擊）";

  const bossHpPct = Math.round((battle.bossHp / battle.bossMaxHp) * 100);
  const playerHpPct = Math.round((battle.playerHp / battle.playerMaxHp) * 100);
  const playerSpPct = Math.round((battle.playerSp / battle.playerMaxSp) * 100);
  const nextChainEl =
    battle.elementChain.length > 0
      ? WUXING_GENERATES[battle.elementChain[battle.elementChain.length - 1]]
      : null;

  return (
    <div className="space-y-3">
      {/* Top Exit & Turn Strip */}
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
          <span className="p5-ribbon">第 {encounter.chapterNo} 章・心魔對質戰</span>
          <span className="p5-badge-bone">Turn {battle.turn}</span>
          <span className="p5-badge-gold">小六壬：{battle.xiaoLiuRen.palace}</span>
          {battle.oneMoreActive && <span className="p5-ribbon">乘勢連擊 1 MORE！</span>}
        </div>
      </div>

      {/* Main Battle Stage with Bespoke Astral Temple Background */}
      <div className="p5-battle-stage relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-35">
          <Image
            src="/living-app/battle-stage-bg.webp"
            alt="玄樞雙星門戰鬥舞台"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div
          className="relative z-10 p-4 sm:p-5 space-y-4"
          style={{ background: "linear-gradient(180deg, rgb(11 12 16 / 0.72), rgb(11 12 16 / 0.88))" }}
        >
          {/* Enemy HUD + Live Planetary Aspect Field */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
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
              <span className="px-2.5 py-0.5 bg-black/80 border border-emerald-400/60 text-xs p5-text-jade p5-title-heavy">
                本命星象：{battle.activeAspect.label}（{battle.activeAspect.nature}）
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
                HP {battle.bossHp}/{battle.bossMaxHp} · 弱點：{encounter.weaknessElement}剋{encounter.element}
              </span>
            </div>
            <div className="text-xs p5-text-muted">{battle.activeAspect.effectText}</div>
          </div>

          {/* Center Stage: Qimen 3-Stance Switcher Left | Boss Visual Center | Chain Tracker */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            {/* Layer 2: Qimen 3-Stance Switcher */}
            <div className="md:col-span-3 space-y-1.5">
              <div className="text-xs p5-text-gold p5-title-heavy">
                奇門陣位（免費切換）
              </div>
              <div className="grid grid-cols-3 md:grid-cols-1 gap-1.5">
                {QIMEN_STANCES.map((st) => {
                  const active = battle.qimenStance === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      disabled={battle.phase !== "player" || Boolean(pendingQte)}
                      onClick={() => dispatchDirect({ type: "switch_stance", stance: st.id })}
                      className={`px-2.5 py-2 text-left text-xs cursor-pointer ${
                        active ? "p5-stance-btn-on" : "p5-stance-btn"
                      }`}
                    >
                      <div className="p5-title-heavy">{st.name}</div>
                      <div className="opacity-85 hidden md:block">{st.effectText}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Center Boss Portrait + QTE / Parry / All-Out Overlays */}
            <div className="md:col-span-9 flex flex-col items-center justify-center gap-3">
              <ShadowBossVisual
                encounter={encounter}
                hitFlash={battle.hitFlash}
                bossShield={battle.bossShield}
                bossMaxShield={battle.bossMaxShield}
                bossStunned={battle.bossStunned}
              />

              {/* Layer 3: Five-Element Generation Chain Track */}
              <div className="flex flex-wrap items-center justify-center gap-2 bg-black/80 border border-white/25 px-3 py-1.5 text-xs">
                <span className="p5-text-muted">五行相生連攜：</span>
                {battle.elementChain.length === 0 ? (
                  <span className="text-white">尚未起手（連續相生疊出 CHAIN ×1.65）</span>
                ) : (
                  <>
                    {battle.elementChain.map((el, i) => (
                      <React.Fragment key={`${el}-${i}`}>
                        {i > 0 && <span className="p5-text-gold">→</span>}
                        <span className={`px-2 py-0.5 p5-title-heavy ${EL_CLASS[el]}`}>{el}</span>
                      </React.Fragment>
                    ))}
                    {battle.chainMult > 1 && (
                      <span className="p5-badge-gold">CHAIN ×{battle.chainMult}</span>
                    )}
                    {nextChainEl && (
                      <span className="p5-text-jade">下招出「{nextChainEl}」可續連攜</span>
                    )}
                  </>
                )}
              </div>

              {/* Layer 1A: ACTIVE TIMING QTE BAR */}
              {pendingQte && (
                <div className="w-full max-w-lg p5-card-gold p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="p5-title-heavy p5-text-gold">
                      天時落子判定：{pendingQte.label}
                    </span>
                    <span className="text-white">金區 ×1.45 破盾+1（按空白鍵或點擊）</span>
                  </div>
                  <div className="p5-qte-track">
                    <div
                      className="p5-qte-silver-zone"
                      style={{
                        left: `${50 - silverHalfWidth}%`,
                        width: `${silverHalfWidth * 2}%`,
                      }}
                    />
                    <div
                      className="p5-qte-gold-zone"
                      style={{
                        left: `${50 - goldHalfWidth}%`,
                        width: `${goldHalfWidth * 2}%`,
                      }}
                    />
                    <div className="p5-qte-needle" style={{ left: `${qtePos}%` }} />
                  </div>
                  <button
                    type="button"
                    onClick={lockInQte}
                    className="w-full p5-opt-hot py-2.5 text-sm cursor-pointer"
                  >
                    落子！鎖定天時（Space） ▶
                  </button>
                </div>
              )}

              {/* Layer 1B: ACTIVE 1.25s PARRY BUTTON */}
              {parryWindowOpen && (
                <button
                  type="button"
                  onClick={handleParryTap}
                  className="w-full max-w-md p5-parry-btn py-3.5 px-4 text-base cursor-pointer"
                >
                  化煞反擊 PARRY！抓準此刻點擊（彈回 45% 傷害 / Space）！
                </button>
              )}

              {/* Floating impact popup */}
              {battle.floatingPopup && !pendingQte && !parryWindowOpen && (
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
              {battle.allOutReady && battle.phase === "player" && !pendingQte && (
                <button
                  type="button"
                  onClick={() => dispatchDirect({ type: "all_out_break" })}
                  className="w-full max-w-md p5-allout-btn py-3.5 px-4 text-base cursor-pointer"
                >
                  三靈合鳴・破忌改命！（發動全場總攻擊） ▶
                </button>
              )}

              {/* Spirit Cut-In Strip */}
              {battle.spiritCutIn && !pendingQte && (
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
                      <div className="text-xs p5-text-gold p5-title-heavy">
                        {battle.spiritCutIn.name}
                      </div>
                      <p className="text-xs sm:text-sm text-white leading-snug">
                        {battle.spiritCutIn.line}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Tactical Console: Protagonist Portrait + Pentagram Left | 5 Commands + Tarot Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-3 border-t border-white/25">
            {/* Left: Protagonist Portrait + Status + Pentagram */}
            <div className="lg:col-span-5 flex items-center gap-3 bg-black/80 border border-white/30 p-3">
              <div className="flex flex-col items-center gap-1.5 shrink-0">
                <div className="relative w-14 h-14 border-2 border-white overflow-hidden bg-black">
                  <Image
                    src="/living-app/protagonist-awakened.webp"
                    alt={classProfile.classTitle}
                    fill
                    sizes="56px"
                    className="object-cover object-top"
                  />
                </div>
                <WuXingPentagramWheel
                  bossElement={encounter.element}
                  weaknessElement={encounter.weaknessElement}
                  playerElement={battle.playerElement}
                />
              </div>

              <div className="flex-1 min-w-0 space-y-2">
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs p5-title-heavy truncate">{classProfile.classTitle}</span>
                    <span className={`px-1.5 py-0.5 text-xs p5-title-heavy ${EL_CLASS[battle.playerElement]}`}>
                      {battle.playerElement}
                    </span>
                  </div>
                  <div className="text-xs p5-text-gold">{battle.baziStrengthMode}</div>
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

                {/* Layer 4B: 1/battle Natal Tarot Trump Card */}
                <button
                  type="button"
                  disabled={battle.phase !== "player" || battle.tarotUsed || Boolean(pendingQte)}
                  onClick={() => dispatchDirect({ type: "tarot_trump" })}
                  className={`w-full py-1.5 px-2 text-xs cursor-pointer ${
                    battle.tarotUsed ? "p5-card-soft opacity-40" : "p5-tarot-btn"
                  }`}
                >
                  {battle.tarotUsed
                    ? `本命王牌「${battle.natalTarot.name}」已發動`
                    : `本命塔羅王牌：${battle.natalTarot.roman}・${battle.natalTarot.name} ▶`}
                </button>
              </div>
            </div>

            {/* Right: 5 Tactical P5 Commands + Interactive Drawer */}
            <div className="lg:col-span-7 space-y-2.5">
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                <button
                  type="button"
                  disabled={battle.phase !== "player" || Boolean(pendingQte)}
                  onClick={() => setCmdMenu("attack")}
                  className={`py-2.5 px-2 text-xs cursor-pointer inline-flex items-center justify-center gap-1 ${
                    cmdMenu === "attack" ? "p5-cmd-skew-on" : "p5-cmd-skew"
                  }`}
                >
                  <Swords className="w-3.5 h-3.5" />
                  <span>破局・落子</span>
                </button>
                <button
                  type="button"
                  disabled={battle.phase !== "player" || Boolean(pendingQte)}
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
                  disabled={battle.phase !== "player" || Boolean(pendingQte)}
                  onClick={() => dispatchDirect({ type: "guard_generate" })}
                  className="py-2.5 px-2 text-xs cursor-pointer p5-cmd-skew inline-flex items-center justify-center gap-1"
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>守心・化煞</span>
                </button>
                <button
                  type="button"
                  disabled={battle.phase !== "player" || Boolean(pendingQte)}
                  onClick={() => setCmdMenu("spirit")}
                  className={`py-2.5 px-2 text-xs cursor-pointer inline-flex items-center justify-center gap-1 ${
                    cmdMenu === "spirit" ? "p5-cmd-skew-on" : "p5-cmd-skew"
                  }`}
                >
                  <span>靈獸援護</span>
                </button>
                <button
                  type="button"
                  disabled={battle.phase !== "player" || Boolean(pendingQte)}
                  onClick={() => setCmdMenu("talk")}
                  className={`py-2.5 px-2 text-xs cursor-pointer inline-flex items-center justify-center gap-1 ${
                    cmdMenu === "talk"
                      ? "p5-cmd-skew-on"
                      : battle.negotiationUnlocked
                        ? "p5-tarot-btn"
                        : "p5-cmd-skew opacity-60"
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>心防交涉</span>
                </button>
              </div>

              {/* Drawer 1: Five-Element QTE Attack (choose any of player's 2 elements + Chain generator) */}
              {cmdMenu === "attack" && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {Array.from(
                    new Set<WuXingElement>([
                      battle.playerElement,
                      battle.secondaryElement,
                      ...(nextChainEl ? [nextChainEl] : []),
                    ]),
                  ).map((el) => {
                    const isWeak = WUXING_OVERCOMES[el] === encounter.element;
                    const isChain = nextChainEl === el;
                    return (
                      <button
                        key={el}
                        type="button"
                        disabled={battle.phase !== "player" || Boolean(pendingQte)}
                        onClick={() =>
                          setPendingQte({
                            kind: "element_attack",
                            element: el,
                            label: `${el}系破局斬`,
                          })
                        }
                        className={`p-3 text-left space-y-1 cursor-pointer ${
                          isWeak ? "p5-opt-hot" : "p5-opt"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-sm p5-title-heavy">{el}系落子斬</span>
                          {isWeak && <span className="p5-badge-gold text-xs">WEAK!</span>}
                        </div>
                        <div className="text-xs opacity-85">
                          {isChain
                            ? "續接五行相生 CHAIN！"
                            : isWeak
                              ? `${el}剋${encounter.element}・觸發 QTE 破盾`
                              : "開啟 QTE 判定・零耗 SP"}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Drawer 2: Ten-God Skills */}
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
                        disabled={battle.phase !== "player" || !canAfford || Boolean(pendingQte)}
                        onClick={() => {
                          if (sk.usesQte) {
                            setPendingQte({
                              kind: "tengod_skill",
                              skillId: sk.id,
                              label: sk.name,
                            });
                          } else {
                            dispatchDirect({
                              type: "tengod_skill",
                              skillId: sk.id,
                              timingGrade: "silver",
                            });
                          }
                        }}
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

              {/* Drawer 3: Spirit Assists */}
              {cmdMenu === "spirit" && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {spiritAssists.map((sp) => {
                    const canCast = battle.bondGauge >= sp.bondCost;
                    return (
                      <button
                        key={sp.spiritId}
                        type="button"
                        disabled={battle.phase !== "player" || !canCast || Boolean(pendingQte)}
                        onClick={() =>
                          dispatchDirect({ type: "spirit_assist", spiritId: sp.spiritId })
                        }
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

              {/* Drawer 4: Layer 5 — P5 Boss Shadow Negotiation */}
              {cmdMenu === "talk" && (
                <div className="p5-speech p-3.5 space-y-2.5">
                  {!battle.negotiationUnlocked ? (
                    <div className="text-xs p5-text-muted">
                      心魔防線尚穩：將心魔血量壓至 55% 以下、或擊碎所有執念護盾，即可開啟「心防交涉」直接說服收服！
                    </div>
                  ) : (
                    <>
                      <div className="text-xs p5-text-gold p5-title-heavy">
                        心魔動搖・選擇破執台詞（雙路線通關）
                      </div>
                      <p className="text-sm text-white leading-relaxed">{encounter.shadowQuestion}</p>
                      <div className="space-y-2">
                        {encounter.negotiationOptions.map((opt) => {
                          const myScore = battle.socialStatScores[opt.statId] ?? 55;
                          const ready = myScore >= opt.threshold || battle.bossShield === 0;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() =>
                                dispatchDirect({ type: "negotiate_choice", optionId: opt.id })
                              }
                              className={`w-full text-left px-3 py-2 text-xs cursor-pointer flex items-center justify-between gap-2 ${
                                ready ? "p5-opt-hot" : "p5-opt"
                              }`}
                            >
                              <span>
                                【{opt.statLabel} {myScore}】{opt.label}
                              </span>
                              <span className="shrink-0 p5-badge-gold">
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
            </div>
          </div>

          {/* Compact Combat Log */}
          <div className="bg-black/85 border border-white/25 px-3 py-2 text-xs space-y-1">
            {battle.logs.slice(0, 2).map((line, idx) => (
              <div key={idx} className={idx === 0 ? "text-white" : "p5-text-muted"}>
                {idx === 0 ? "▶ " : "· "}
                {line}
              </div>
            ))}
          </div>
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
        <svg
          viewBox="0 0 600 232"
          className="w-full h-auto select-none"
          role="img"
          aria-label="十二章東西雙星門連鎖星圖"
        >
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

        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/15 text-xs p5-text-muted">
          <span>金點＝星印已點亮</span>
          <span>紅點＝本命化忌警戒殿</span>
          <span>青點＝本月流月共振門</span>
        </div>
      </div>

      {/* Selected Chapter Brief Card with Bespoke Boss Portrait Preview */}
      <div className="p5-card-gold p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-start">
        <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 border-2 border-white overflow-hidden bg-black">
          <Image
            src={selectedEnc.bossArtSrc}
            alt={selectedEnc.bossName}
            fill
            sizes="112px"
            className="object-cover object-top"
          />
        </div>
        <div className="flex-1 min-w-0 space-y-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="p5-ribbon text-xs">第 {selectedEnc.chapterNo} 章</span>
            <span className={`px-2 py-0.5 text-xs p5-title-heavy ${EL_CLASS[selectedEnc.element]}`}>
              屬性：{selectedEnc.element}
            </span>
            <span className="p5-badge-bone text-xs">主星：{selectedEnc.majorStar}</span>
            <span className="p5-badge-gold text-xs">{selectedEnc.sihuaLaw}</span>
            {selectedEnc.roomId === dailyRoomId && (
              <span className="p5-ribbon text-xs">今日星門</span>
            )}
            {clearedSeals.includes(selectedEnc.roomId) && (
              <span className="p5-badge-gold text-xs">已獲「{selectedEnc.sealName}」</span>
            )}
          </div>

          <h3 className="font-serif-editorial text-xl p5-title-heavy">
            {selectedEnc.palaceLabel} × {selectedEnc.zodiacSign}（{selectedEnc.guardianPlanet}守護）
          </h3>

          <p className="text-sm text-white leading-relaxed">{selectedEnc.sihuaRuleText}</p>
          <p className="text-xs p5-text-muted">
            殿主：{selectedEnc.bossName} · 弱點：{selectedEnc.weaknessElement}剋{selectedEnc.element} ·
            交涉進度：{selectedProg.answeredCount}/{selectedProg.totalCount} 句
            {answeredRatio > 0 ? `（戰鬥共鳴 +${Math.round(answeredRatio * 20)}%）` : ""}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => onStartBattle(selectedEnc, answeredRatio)}
              className="p5-opt-hot py-3 text-sm cursor-pointer inline-flex items-center justify-center gap-1.5"
            >
              <Swords className="w-4 h-4" />
              <span>開啟 2D 卡牌對質戰 ▶</span>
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
    </div>
  );
}
