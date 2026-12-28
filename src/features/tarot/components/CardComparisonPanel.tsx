"use client";

import React, { useMemo, useState } from "react";
import {
  TAROT_78_DECK,
  getTarotArtworkPath,
  getTarotYesNoTiming,
  TAROT_YES_NO_LABEL,
  type TarotCardDef,
} from "../core";
import { ArrowLeftRight, RotateCw, Sparkles, X } from "lucide-react";

interface CardComparisonPanelProps {
  initialLeftId: string;
  onSelectCardInAtlas: (cardId: string) => void;
  onClose: () => void;
}

function analyzeElementRelation(a: TarotCardDef, b: TarotCardDef): {
  tag: string;
  tone: "harmony" | "tension" | "neutral";
  summary: string;
} {
  if (a.element === b.element) {
    return {
      tag: `同元共振（${a.element} × ${b.element}）`,
      tone: "harmony",
      summary: `兩張牌同屬${a.element}元素，能量方向高度疊加，該領域的趨勢與情緒會被明顯放大。`,
    };
  }
  const pair = new Set([a.element, b.element]);
  if (pair.has("火") && pair.has("風")) {
    return {
      tag: "火風助燃 · 強勢推進",
      tone: "harmony",
      summary: "風能助火，行動與思維相互催化，適合快速推進決策、表態或開啟新局。",
    };
  }
  if (pair.has("水") && pair.has("土")) {
    return {
      tag: "水土相潤 · 穩定滋養",
      tone: "harmony",
      summary: "水能潤土，情感與現實根基彼此支撐，適合長期經營關係、累積資源與落地實作。",
    };
  }
  if (pair.has("火") && pair.has("水")) {
    return {
      tag: "火水激盪 · 內在張力",
      tone: "tension",
      summary: "衝動行動（火）與深層感受（水）容易拉扯，需先安頓情緒節奏再決定出手時機。",
    };
  }
  if (pair.has("風") && pair.has("土")) {
    return {
      tag: "風土對照 · 理念與現實",
      tone: "tension",
      summary: "抽象構想（風）與務實限制（土）存在落差，關鍵在於把想法拆解為可驗證的小步驟。",
    };
  }
  return {
    tag: `${a.element} × ${b.element} · 互補平衡`,
    tone: "neutral",
    summary: "兩股元素性質互異但無劇烈衝突，可透過有意識的節奏分配讓雙方優勢並存。",
  };
}

export function CardComparisonPanel({
  initialLeftId,
  onSelectCardInAtlas,
  onClose,
}: CardComparisonPanelProps) {
  const defaultRightId = useMemo(() => {
    const idx = TAROT_78_DECK.findIndex((c) => c.id === initialLeftId);
    const next = TAROT_78_DECK[(idx + 1) % TAROT_78_DECK.length];
    return next ? next.id : TAROT_78_DECK[1].id;
  }, [initialLeftId]);

  const [leftId, setLeftId] = useState(initialLeftId);
  const [rightId, setRightId] = useState(defaultRightId);
  const [leftRev, setLeftRev] = useState(false);
  const [rightRev, setRightRev] = useState(false);

  const leftCard =
    TAROT_78_DECK.find((c) => c.id === leftId) || TAROT_78_DECK[0];
  const rightCard =
    TAROT_78_DECK.find((c) => c.id === rightId) || TAROT_78_DECK[1];

  const leftMeta = getTarotYesNoTiming(leftCard.id);
  const rightMeta = getTarotYesNoTiming(rightCard.id);
  const relation = analyzeElementRelation(leftCard, rightCard);

  const handleSwap = () => {
    setLeftId(rightId);
    setRightId(leftId);
    setLeftRev(rightRev);
    setRightRev(leftRev);
  };

  return (
    <section className="surface-card rounded-[3px] border border-[var(--gold-on-dark)]/55 p-4 sm:p-5 space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[length:var(--type-meta)] uppercase tracking-[0.2em] font-display-latin text-[var(--accent-starlight)]">
            CARD COMPARISON LAB
          </p>
          <h3 className="text-[16.5px] font-serif-editorial font-semibold text-[var(--text-main)] mt-0.5 inline-flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[var(--gold-on-dark)]" />
            雙牌並列對照與元素互動
          </h3>
          <p className="text-[12.5px] text-[var(--text-secondary)] mt-0.5">
            並排對照兩張牌的元素張力、正逆極性與陰影差異。
          </p>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleSwap}
            title="互換左右兩張牌"
            className="inline-flex items-center gap-1 px-2.5 h-8 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[12px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] touch-manipulation"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            互換
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉雙牌對照面板"
            className="w-8 h-8 rounded-[4px] inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-elevated)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Element Interaction Banner */}
      <div
        className={`rounded-[3px] border px-3.5 py-2.5 text-[13px] ${
          relation.tone === "harmony"
            ? "border-[#3c6e67]/40 bg-[#3c6e67]/10"
            : relation.tone === "tension"
            ? "border-[#b04038]/40 bg-[#b04038]/10"
            : "border-[var(--gold-on-dark)]/45 bg-[var(--bg-reading-well)]"
        }`}
      >
        <div className="font-semibold text-[var(--text-main)]">{relation.tag}</div>
        <p className="text-[12.5px] text-[var(--text-secondary)] mt-0.5 leading-relaxed">
          {relation.summary}
        </p>
      </div>

      {/* Side-by-side 2 Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {(
          [
            {
              side: "left",
              card: leftCard,
              meta: leftMeta,
              reversed: leftRev,
              setId: setLeftId,
              toggleRev: () => setLeftRev((v) => !v),
            },
            {
              side: "right",
              card: rightCard,
              meta: rightMeta,
              reversed: rightRev,
              setId: setRightId,
              toggleRev: () => setRightRev((v) => !v),
            },
          ] as const
        ).map((col) => {
          const polarityKey = col.meta
            ? col.reversed
              ? col.meta.yesNoReversed
              : col.meta.yesNo
            : "maybe";
          return (
            <div
              key={col.side}
              className="rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] p-3.5 space-y-3"
            >
              <div className="flex items-center gap-2">
                <select
                  value={col.card.id}
                  onChange={(e) => col.setId(e.target.value)}
                  aria-label={col.side === "left" ? "選擇左側對照牌" : "選擇右側對照牌"}
                  className="flex-1 h-9 px-2.5 rounded-[4px] border border-[var(--border-strong)] bg-[var(--bg-card)] text-[14px] sm:text-[13px] font-medium text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-starlight)]"
                >
                  {TAROT_78_DECK.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}（{c.element}）
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={col.toggleRev}
                  className={`inline-flex items-center gap-1 px-2.5 h-9 rounded-[4px] text-[12px] font-medium border transition-colors touch-manipulation shrink-0 ${
                    col.reversed
                      ? "bg-[#b04038]/14 text-[#b04038] border-[#b04038]/40"
                      : "bg-[var(--bg-card)] text-[var(--text-secondary)] border-[var(--border-subtle)]"
                  }`}
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  {col.reversed ? "逆位" : "正位"}
                </button>
              </div>

              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={col.toggleRev}
                  title="點擊牌面旋轉切換正／逆位"
                  className="shrink-0 touch-manipulation group"
                >
                  <img
                    src={getTarotArtworkPath(col.card.id)}
                    alt={col.card.name}
                    className={`w-20 sm:w-24 aspect-[100/171] rounded-[4px] object-cover bg-[#0e0d0b] transition-transform duration-300 ${
                      col.reversed ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onSelectCardInAtlas(col.card.id)}
                      className="text-[15.5px] font-serif-editorial font-semibold text-[var(--text-main)] hover:text-[var(--accent-starlight)] hover:underline text-left"
                    >
                      {col.card.name}
                    </button>
                    <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                      {col.card.astro}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 text-[length:var(--type-meta)]">
                    <span className="px-2 py-0.5 rounded-md bg-[#284664] text-[#f7f2e8] font-medium">
                      {TAROT_YES_NO_LABEL[polarityKey]}
                    </span>
                    {col.meta?.timing && (
                      <span className="px-2 py-0.5 rounded-md bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                        {col.meta.timing}
                      </span>
                    )}
                  </div>

                  <p className="text-[12.5px] text-[var(--text-secondary)] leading-relaxed">
                    {(col.reversed
                      ? col.card.reversedKeywords
                      : col.card.uprightKeywords
                    )
                      .slice(0, 5)
                      .join("、")}
                  </p>

                  {col.meta?.shadowPitfall && (
                    <p className="text-[12px] text-[var(--text-muted)] leading-relaxed">
                      陰影提醒：{col.meta.shadowPitfall}
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
