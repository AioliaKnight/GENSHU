"use client";

import React, { useState } from "react";
import type { ChapterDef, DialogueLine, NatalGameProfile, StoryChoice } from "../engine/types";

export interface VisualNovelSceneProps {
  mode: "opening" | "epilogue";
  chapter: ChapterDef;
  profile: NatalGameProfile;
  reconciled?: boolean;
  onFinishOpening: (choice: StoryChoice) => void;
  onFinishEpilogue: () => void;
  onBackToMap: () => void;
}

export function VisualNovelScene({
  mode,
  chapter,
  profile,
  reconciled = false,
  onFinishOpening,
  onFinishEpilogue,
  onBackToMap,
}: VisualNovelSceneProps) {
  const lines: DialogueLine[] =
    mode === "opening"
      ? chapter.openingLines
      : reconciled
        ? chapter.epilogueReconciled
        : chapter.epilogueVictory;

  const [lineIndex, setLineIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<StoryChoice | null>(null);
  const [showLog, setShowLog] = useState(false);

  const atChoiceGate = mode === "opening" && lineIndex >= lines.length && !selectedChoice;
  const currentLine: DialogueLine = selectedChoice
    ? { speaker: "narrator", speakerName: "星盤共鳴", text: selectedChoice.responseLine }
    : lines[Math.min(lineIndex, lines.length - 1)];

  const handleAdvance = () => {
    if (atChoiceGate) return;
    if (selectedChoice) {
      onFinishOpening(selectedChoice);
      return;
    }
    if (lineIndex + 1 < lines.length) {
      setLineIndex((i) => i + 1);
    } else if (mode === "opening") {
      setLineIndex(lines.length);
    } else {
      onFinishEpilogue();
    }
  };

  return (
    <div
      className="min-h-[100dvh] relative flex flex-col justify-between overflow-hidden"
      style={{
        backgroundImage: "linear-gradient(180deg, rgba(8 12 24 / 0.52), rgba(7 10 20 / 0.88)), url('/living-app/astrolabe/observatory-stage-bg.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Top Bar */}
      <div className="px-5 py-3 flex items-center justify-between z-20">
        <div className="ast-plaque px-4 py-1.5">
          <span className="text-xs" style={{ color: "var(--ast-brass)" }}>
            {chapter.actTitle} · {chapter.ziweiPalace} × {chapter.zodiacSign}
          </span>
          <span className="text-xs ml-2 ast-heading" style={{ color: "var(--ast-ink)" }}>
            {chapter.title}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setShowLog((v) => !v)} className="ast-btn-ghost px-3 py-1.5 text-xs">
            {showLog ? "關閉回顧" : "對話回顧"}
          </button>
          <button
            type="button"
            onClick={() => {
              if (mode === "opening") {
                onFinishOpening(selectedChoice ?? chapter.branchChoices[0]);
              } else {
                onFinishEpilogue();
              }
            }}
            className="ast-btn-ghost px-3 py-1.5 text-xs"
          >
            略過劇情
          </button>
          <button type="button" onClick={onBackToMap} className="ast-btn-ghost px-3 py-1.5 text-xs">
            返回星圖
          </button>
        </div>
      </div>

      {/* Portraits & Floating Branch Choices */}
      <div className="flex-1 max-w-6xl w-full mx-auto px-4 flex flex-col justify-end relative z-10 pb-4">
        <div className="grid grid-cols-2 items-end gap-4 mb-3">
          {/* Left Protagonist */}
          <div className="flex justify-start">
            <div
              className="w-40 h-52 md:w-56 md:h-72 rounded-lg overflow-hidden border transition-opacity"
              style={{
                borderColor: currentLine.speaker === "protagonist" ? "var(--ast-brass)" : "rgba(208 173 105 / 0.28)",
                opacity: currentLine.speaker === "spirit" ? 0.65 : 1,
              }}
            >
              <img
                src="/living-app/astrolabe/protagonist-astrologer.webp"
                alt={profile.playerName}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Right Star-Spirit */}
          <div className="flex justify-end">
            <div
              className="w-40 h-52 md:w-56 md:h-72 rounded-lg overflow-hidden border transition-opacity"
              style={{
                borderColor: currentLine.speaker === "spirit" ? "var(--ast-brass)" : "rgba(208 173 105 / 0.28)",
                opacity: currentLine.speaker === "protagonist" ? 0.65 : 1,
              }}
            >
              <img
                src={chapter.bossArt}
                alt={chapter.bossName}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Floating Gilded Branching Fate Choices */}
        {atChoiceGate && (
          <div className="mb-4 max-w-2xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-3 z-20">
            {chapter.branchChoices.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => setSelectedChoice(ch)}
                className="ast-plaque p-4 text-left transition-transform hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span
                    className="text-xs px-2 py-0.5 rounded border ast-strong"
                    style={{
                      borderColor: ch.alignment === "harmony" ? "var(--ast-jade)" : "var(--ast-crimson)",
                      color: ch.alignment === "harmony" ? "var(--ast-jade)" : "var(--ast-crimson)",
                    }}
                  >
                    {ch.alignmentLabel}抉擇
                  </span>
                </div>
                <div className="ast-heading text-sm mt-1" style={{ color: "var(--ast-ink)" }}>
                  {ch.label}
                </div>
                <div className="text-xs mt-1.5" style={{ color: "var(--ast-brass)" }}>
                  {ch.effectHint}
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Bottom Dialogue Box */}
        <div
          onClick={handleAdvance}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") handleAdvance();
          }}
          className="ast-plaque p-5 cursor-pointer select-none"
        >
          <div className="flex items-center justify-between gap-2 mb-2">
            <span
              className="px-3 py-1 rounded text-xs ast-heading"
              style={{ background: "rgba(208 173 105 / 0.2)", color: "var(--ast-brass)" }}
            >
              {currentLine.speaker === "protagonist" ? profile.playerName : currentLine.speakerName}
            </span>
            <span className="text-xs" style={{ color: "var(--ast-muted)" }}>
              {atChoiceGate
                ? "請於上方選擇你的命理立場"
                : selectedChoice
                  ? "點擊進入 2D 星圖卡牌對質"
                  : mode === "epilogue" && lineIndex + 1 >= lines.length
                    ? "點擊返回十二宮星圖"
                    : "點擊繼續"}
            </span>
          </div>
          <p className="text-sm md:text-base leading-relaxed" style={{ color: "var(--ast-ink)" }}>
            {currentLine.text}
          </p>
        </div>
      </div>

      {/* Optional Dialogue Log Drawer */}
      {showLog && (
        <div className="fixed inset-0 z-40 flex items-center justify-center p-4" style={{ background: "rgba(5 8 16 / 0.82)" }}>
          <div className="ast-plaque max-w-xl w-full p-5 max-h-[75dvh] overflow-y-auto space-y-3">
            <div className="flex items-center justify-between border-b pb-2" style={{ borderColor: "var(--ast-brass-soft)" }}>
              <span className="ast-heading text-sm" style={{ color: "var(--ast-brass)" }}>
                章節對話回顧
              </span>
              <button type="button" onClick={() => setShowLog(false)} className="ast-btn-ghost px-2.5 py-1 text-xs">
                關閉
              </button>
            </div>
            {lines.map((l, idx) => (
              <div key={idx} className="space-y-0.5">
                <div className="text-xs ast-strong" style={{ color: "var(--ast-brass)" }}>
                  {l.speaker === "protagonist" ? profile.playerName : l.speakerName}
                </div>
                <div className="text-xs leading-relaxed" style={{ color: "var(--ast-ink)" }}>
                  {l.text}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
