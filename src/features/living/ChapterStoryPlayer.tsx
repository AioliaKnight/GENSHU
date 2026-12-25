"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowLeft, BookOpen, ShieldCheck, Sparkles, Swords } from "lucide-react";
import type { ResolvedChapterEncounter } from "./fiveElementBattleEngine";
import type { ProtagonistClassProfile, SocialStatItem } from "./rpgGameplayEngine";
import {
  SEAL_RELICS,
  resolveGrandFinale,
  type ChapterStoryEpisode,
  type ChronicleEntry,
  type PlayerProgression,
  type StoryBranchChoice,
} from "./chronicleStoryEngine";

/** P5 Visual Novel Player for Chapter Opening (with branching story choice) & Chapter Epilogue */
export function ChapterStoryPlayer({
  mode,
  episode,
  encounter,
  victoryRoute,
  onBack,
  onEnterBattle,
  onFinishEpilogue,
}: {
  mode: "opening" | "epilogue";
  episode: ChapterStoryEpisode;
  encounter: ResolvedChapterEncounter;
  victoryRoute?: "combat" | "negotiation";
  onBack: () => void;
  onEnterBattle?: (choice: StoryBranchChoice) => void;
  onFinishEpilogue?: () => void;
}) {
  const beats =
    mode === "opening"
      ? episode.openingBeats
      : victoryRoute === "negotiation"
        ? episode.epilogueNegotiation
        : episode.epilogueCombat;

  const [beatIdx, setBeatIdx] = useState(0);
  const [pickedChoice, setPickedChoice] = useState<StoryBranchChoice | null>(null);

  const isLastBeat = beatIdx >= beats.length - 1;
  const currentBeat = beats[Math.min(beatIdx, beats.length - 1)];

  return (
    <div className="p5-battle-stage relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <Image
          src="/living-app/battle-stage-bg.webp"
          alt={episode.chapterTitle}
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div
        className="relative z-10 p-4 sm:p-6 space-y-5"
        style={{ background: "linear-gradient(180deg, rgb(11 12 16 / 0.68), rgb(11 12 16 / 0.94))" }}
      >
        {/* Top Story Arc Header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="p5-ribbon text-xs">{episode.arcActLabel}</span>
            <span className="p5-badge-gold text-xs">
              第 {encounter.chapterNo} 章・{encounter.palaceLabel} × {encounter.zodiacSign}
            </span>
          </div>
          {mode === "opening" && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1 text-xs p5-text-muted hover:text-white cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>返回星圖</span>
            </button>
          )}
        </div>

        <h2 className="font-serif-editorial text-xl sm:text-2xl p5-title-heavy text-white">
          {episode.chapterTitle}
        </h2>

        {/* Portrait Showcase Stage */}
        <div className="flex items-center justify-center gap-4 py-2">
          {currentBeat.portraitSrc ? (
            <div className="relative w-40 h-40 sm:w-48 sm:h-48 border-2 border-white overflow-hidden bg-black p5-boss-aura-std">
              <Image
                src={currentBeat.portraitSrc}
                alt={currentBeat.speakerName}
                fill
                sizes="192px"
                className="object-cover object-top"
                priority
              />
            </div>
          ) : (
            <div className="relative w-36 h-36 sm:w-44 sm:h-44 border-2 border-amber-400 overflow-hidden bg-black">
              <Image
                src="/living-app/protagonist-awakened.webp"
                alt="主角"
                fill
                sizes="176px"
                className="object-cover object-top"
              />
            </div>
          )}
        </div>

        {/* P5 Dialogue Speech Box */}
        <div className="p5-speech p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="p5-nameplate text-xs">{currentBeat.speakerName}</span>
            <span className="text-xs p5-text-muted">
              劇情 {beatIdx + 1} / {beats.length}
            </span>
          </div>

          <p className="text-[15.5px] sm:text-base text-white leading-relaxed">
            {pickedChoice ? pickedChoice.spiritReaction : currentBeat.line}
          </p>

          {/* Opening Mode: Advance beats -> Branch Choice -> Enter Battle */}
          {mode === "opening" && !isLastBeat && (
            <button
              type="button"
              onClick={() => setBeatIdx((i) => i + 1)}
              className="w-full p5-opt-hot py-2.5 text-sm cursor-pointer"
            >
              繼續劇情 ▶
            </button>
          )}

          {mode === "opening" && isLastBeat && !pickedChoice && (
            <div className="space-y-2.5 pt-1">
              <div className="text-xs p5-text-gold p5-title-heavy">
                你的開戰抉擇（寫入《玄樞編年史》並決定開局增益）
              </div>
              {episode.branchChoices.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setPickedChoice(ch)}
                  className="w-full text-left p-3 p5-opt cursor-pointer space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm p5-title-heavy">{ch.label}</span>
                    <span className="p5-badge-gold text-xs shrink-0">{ch.tag}</span>
                  </div>
                  <div className="text-xs opacity-80">{ch.buffSummary}</div>
                </button>
              ))}
            </div>
          )}

          {mode === "opening" && pickedChoice && onEnterBattle && (
            <div className="space-y-2 pt-1">
              <div className="text-xs p5-text-jade p5-title-heavy">
                已啟用開局增益：{pickedChoice.buffSummary}
              </div>
              <button
                type="button"
                onClick={() => onEnterBattle(pickedChoice)}
                className="w-full p5-allout-btn py-3.5 text-base cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <Swords className="w-4 h-4" />
                <span>推開雙星門・進入心魔對質戰 ▶</span>
              </button>
            </div>
          )}

          {/* Epilogue Mode: Advance beats -> Complete Chapter */}
          {mode === "epilogue" && !isLastBeat && (
            <button
              type="button"
              onClick={() => setBeatIdx((i) => i + 1)}
              className="w-full p5-opt-hot py-2.5 text-sm cursor-pointer"
            >
              翻開結局卷軸 ▶
            </button>
          )}

          {mode === "epilogue" && isLastBeat && onFinishEpilogue && (
            <button
              type="button"
              onClick={onFinishEpilogue}
              className="w-full p5-opt-hot py-3 text-sm cursor-pointer"
            >
              收入《玄樞編年史》・返回星圖 ▶
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/** Player Progression Bar + Equippable Star-Seal Relic Loadout (max 3) + Chronicle Book */
export function CampaignProgressionPanel({
  progression,
  clearedSeals,
  equippedSeals,
  chronicle,
  socialStats,
  classProfile,
  onToggleEquipSeal,
}: {
  progression: PlayerProgression;
  clearedSeals: string[];
  equippedSeals: string[];
  chronicle: ChronicleEntry[];
  socialStats: SocialStatItem[];
  classProfile: ProtagonistClassProfile;
  onToggleEquipSeal: (roomId: string) => void;
}) {
  const [showChronicle, setShowChronicle] = useState(false);
  const expPct = Math.round((progression.expInLevel / progression.expToNext) * 100);
  const finale =
    clearedSeals.length >= 12
      ? resolveGrandFinale({ chronicle, socialStats, classProfile })
      : null;

  return (
    <div className="space-y-3">
      {/* Player LV / EXP & Build Summary */}
      <div className="p5-card p-3.5 sm:p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="p5-ribbon text-xs">LV.{progression.level} {classProfile.classTitle}</span>
            <span className="text-xs p5-text-gold">
              HP +{progression.hpBonus} / SP +{progression.spBonus} / 攻 +{progression.atkBonus}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowChronicle((v) => !v)}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs p5-opt cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{showChronicle ? "收起編年史" : `玄樞編年史 (${chronicle.length})`}</span>
          </button>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-xs p5-text-muted">
            <span>主線養成經驗 EXP</span>
            <span>
              {progression.expInLevel} / {progression.expToNext}（累計 {progression.totalExp}）
            </span>
          </div>
          <div className="h-2 bg-black border border-white/25 overflow-hidden">
            <div
              className="h-full transition-all"
              style={{ width: `${expPct}%`, backgroundColor: "rgb(242 201 76)" }}
            />
          </div>
        </div>

        {/* Equippable Star-Seal Relic Loadout */}
        <div className="pt-2 border-t border-white/15 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="p5-title-heavy p5-text-gold inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>星印配裝槽（最多同時裝備 3 枚實戰生效）</span>
            </span>
            <span className="p5-text-muted">已裝備 {equippedSeals.length} / 3</span>
          </div>

          {clearedSeals.length === 0 ? (
            <div className="text-xs p5-text-muted">
              通關任一章雙星門即可點亮專屬星印，裝備後直接強化戰鬥屬性（如 QTE 金區加寬、每回合回血、交涉門檻降低）。
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {clearedSeals.map((sid) => {
                const relic = SEAL_RELICS[sid];
                if (!relic) return null;
                const isEquipped = equippedSeals.includes(sid);
                return (
                  <button
                    key={sid}
                    type="button"
                    onClick={() => onToggleEquipSeal(sid)}
                    className={`px-2.5 py-1.5 text-left text-xs cursor-pointer ${
                      isEquipped ? "p5-opt-hot" : "p5-card-soft text-white"
                    }`}
                  >
                    <div className="p5-title-heavy">
                      {isEquipped ? "[裝備中] " : ""}
                      {relic.sealName}
                    </div>
                    <div className="opacity-85">{relic.shortBonus}</div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Grand Finale Unlocked Banner when all 12 Seals cleared */}
      {finale && (
        <div className="p5-seal-glow p-4 sm:p-5 space-y-2">
          <div className="inline-flex items-center gap-1 p5-badge-gold text-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>十二星印全貫通・終章真結局解鎖</span>
          </div>
          <h3 className="font-serif-editorial text-xl p5-title-heavy text-white">{finale.title}</h3>
          <div className="text-xs p5-text-gold">{finale.subtitle}</div>
          <p className="text-sm text-white leading-relaxed">{finale.body}</p>
        </div>
      )}

      {/* Expandable Chronicle Book */}
      {showChronicle && (
        <div className="p5-card-soft p-4 space-y-2.5">
          <div className="text-xs p5-text-gold p5-title-heavy">
            《玄樞編年史》主線抉擇與通關紀錄
          </div>
          {chronicle.length === 0 ? (
            <p className="text-xs p5-text-muted">
              尚未寫下任何章節紀錄——從第 1 章命宮或本月流月雙星門啟程吧。
            </p>
          ) : (
            <div className="space-y-2">
              {chronicle.map((entry, idx) => (
                <div
                  key={`${entry.roomId}-${idx}`}
                  className="bg-black/70 border border-white/20 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <span className="p5-text-gold p5-title-heavy">第 {entry.chapterNo} 章</span>
                    <span className="text-white ml-2">{entry.sealName}</span>
                    <span className="p5-text-muted ml-2">抉擇：{entry.choiceTag}</span>
                  </div>
                  <span className="p5-badge-bone">
                    {entry.victoryRoute === "negotiation" ? "心防歸順" : "五行擊破"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
