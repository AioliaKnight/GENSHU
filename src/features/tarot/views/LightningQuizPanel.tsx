"use client";

import React, { useEffect, useMemo, useState } from "react";
import { getTarotArtworkPath, TAROT_78_DECK } from "../core";
import { buildDynamicCardQuestion } from "../core/academyQuizDB";
import { enqueueCardMistakeInSRS } from "../core/flashcardSRS";
import { Timer, Trophy, Zap, Play, RotateCcw } from "lucide-react";

const LIGHTNING_SECONDS = 60;

export function LightningQuizPanel({
  bestScore,
  onAnswer,
  onFinish,
}: {
  bestScore: number;
  onAnswer: (isCorrect: boolean, cardId: string) => void;
  onFinish: (score: number, answered: number) => void;
}) {
  const [phase, setPhase] = useState<"idle" | "playing" | "done">("idle");
  const [timeLeft, setTimeLeft] = useState(LIGHTNING_SECONDS);
  const [seed, setSeed] = useState(1);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [flash, setFlash] = useState<"ok" | "bad" | null>(null);

  const currentQ = useMemo(() => {
    const mode = seed % 2 === 1 ? "visual" : "reversed";
    return buildDynamicCardQuestion(mode, TAROT_78_DECK, seed * 7 + 3, "advanced");
  }, [seed]);

  useEffect(() => {
    if (phase !== "playing") return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === "playing" && timeLeft === 0) {
      setPhase("done");
      onFinish(score, answered);
    }
  }, [phase, timeLeft, score, answered, onFinish]);

  const start = () => {
    setScore(0);
    setAnswered(0);
    setStreak(0);
    setMaxStreak(0);
    setTimeLeft(LIGHTNING_SECONDS);
    setSeed((s) => s + 11);
    setFlash(null);
    setPhase("playing");
  };

  const handlePick = (optId: string) => {
    if (phase !== "playing") return;
    const isCorrect = optId === currentQ.target.id;
    onAnswer(isCorrect, currentQ.target.id);
    if (!isCorrect) {
      enqueueCardMistakeInSRS(currentQ.target.id);
    }
    setAnswered((a) => a + 1);
    if (isCorrect) {
      const nextStreak = streak + 1;
      setScore((s) => s + 1);
      setStreak(nextStreak);
      setMaxStreak((m) => Math.max(m, nextStreak));
      setFlash("ok");
    } else {
      setStreak(0);
      setFlash("bad");
    }
    window.setTimeout(() => {
      setFlash(null);
      setSeed((s) => s + 1);
    }, 160);
  };

  if (phase === "idle") {
    return (
      <div className="rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-6 text-center space-y-4">
        <div className="w-14 h-14 mx-auto rounded-[3px] bg-[#284664] border border-[var(--gold-on-dark)]/55 text-[var(--gold-on-dark)] flex items-center justify-center">
          <Zap className="w-6 h-6" />
        </div>
        <div className="space-y-1.5 max-w-md mx-auto">
          <h4 className="text-[18px] font-serif-editorial font-semibold text-[var(--text-main)]">
            60 秒限時閃電挑戰
          </h4>
          <p className="text-[13.5px] text-[var(--text-secondary)] leading-[1.7]">
            交替出現 78 張「盲牌認圖」與「逆位辨析」高混淆題目，考驗瞬時直覺反應；答錯的牌將自動排入你的記憶翻卡待複習清單。
          </p>
          {bestScore > 0 && (
            <p className="text-[12.5px] text-[var(--accent-gold)] font-medium tabular-nums pt-1">
              目前最佳紀錄：{bestScore} 題（答對 8 題可解鎖「閃電快手」勳章）
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={start}
          className="inline-flex items-center justify-center gap-2 px-6 min-h-[46px] rounded-[3px] bg-[#284664] text-[#f7f2e8] border border-[var(--gold-on-dark)]/45 text-[14px] font-medium touch-manipulation hover:bg-[#315477] transition-colors"
        >
          <Play className="w-4 h-4" />
          立即開始計時
        </button>
      </div>
    );
  }

  if (phase === "done") {
    const isNewBest = score > bestScore;
    const acc = answered > 0 ? Math.round((score / answered) * 100) : 0;
    return (
      <div className="rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-6 text-center space-y-4">
        <div className="w-16 h-16 mx-auto rounded-[3px] bg-[#284664] border border-[var(--gold-on-dark)]/55 text-[var(--gold-on-dark)] flex items-center justify-center">
          <Trophy className="w-7 h-7" />
        </div>
        <div className="space-y-1">
          <div className="text-[20px] font-serif-editorial font-semibold text-[var(--text-main)] tabular-nums">
            時間到！答對 {score} 題
          </div>
          <p className="text-[13.5px] text-[var(--text-secondary)] tabular-nums">
            共作答 {answered} 題（正確率 {acc}%）· 本輪最高連對 {maxStreak}
            {isNewBest ? " · 刷新個人最佳紀錄！" : ""}
          </p>
        </div>
        <button
          type="button"
          onClick={start}
          className="inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-[3px] bg-[#284664] text-[#f7f2e8] border border-[var(--gold-on-dark)]/45 text-[13.5px] font-medium touch-manipulation"
        >
          <RotateCcw className="w-4 h-4" />
          再戰 60 秒
        </button>
      </div>
    );
  }

  const pct = Math.max(0, (timeLeft / LIGHTNING_SECONDS) * 100);
  return (
    <div className="space-y-4">
      <div className="space-y-2 pb-2 border-b border-[var(--border-subtle)]">
        <div className="flex items-center justify-between text-[13px] tabular-nums">
          <span
            className={`inline-flex items-center gap-1.5 font-semibold ${
              timeLeft <= 10 ? "text-[var(--accent-cinnabar)]" : "text-[var(--text-main)]"
            }`}
          >
            <Timer className="w-4 h-4" />
            剩餘 {timeLeft} 秒
          </span>
          <span className="text-[var(--text-secondary)]">
            得分 <strong className="text-[var(--text-main)]">{score}</strong>
            {streak >= 2 && (
              <span className="ml-2 text-[var(--accent-gold)] font-semibold">
                連對 x{streak}
              </span>
            )}
          </span>
        </div>
        <div className="h-2 rounded-full bg-[var(--bg-reading-well)] overflow-hidden">
          <div
            className={`h-full transition-all duration-1000 linear ${
              timeLeft <= 10 ? "bg-[var(--accent-cinnabar)]" : "bg-[#284664]"
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div
        className={`flex flex-col sm:flex-row gap-4 items-center sm:items-start rounded-[3px] p-2 transition-colors ${
          flash === "ok"
            ? "bg-[var(--accent-jade-bg)]"
            : flash === "bad"
            ? "bg-[var(--accent-cinnabar-bg)]"
            : ""
        }`}
      >
        {seed % 2 === 1 && (
          <img
            src={getTarotArtworkPath(currentQ.target.id)}
            alt="閃電考牌面"
            className="w-36 sm:w-40 aspect-[100/171] rounded-[3px] object-cover bg-[#0e0d0b] shrink-0"
          />
        )}
        <div className="flex-1 w-full space-y-3">
          <p className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)] leading-relaxed">
            {currentQ.prompt}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {currentQ.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handlePick(opt.id)}
                className="text-left px-3.5 py-3 min-h-[48px] rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[14px] font-semibold text-[var(--text-main)] hover:border-[var(--accent-starlight)] active:scale-[0.98] transition-all touch-manipulation"
              >
                {opt.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
