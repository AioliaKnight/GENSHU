"use client";

import React, { useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { getTarotArtworkPath } from "../core";
import { useTarotApp } from "../app/TarotProvider";
import type { TarotJournalEntry } from "../platform/types";
import {
  Download,
  NotebookPen,
  Trash2,
  Upload,
} from "lucide-react";

const STATUS_LABELS: Record<
  NonNullable<TarotJournalEntry["verifiedStatus"]>,
  string
> = {
  pending: "持續觀察",
  resonated: "高度應驗",
  shifted: "局勢轉折",
};

export function JournalView() {
  const {
    journal,
    updateJournalEntry,
    deleteJournalEntry,
    replaceJournalEntries,
    setActiveTab,
  } = useTarotApp();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftNote, setDraftNote] = useState("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const stats = useMemo(() => {
    const elementCounts: Record<string, number> = { 火: 0, 水: 0, 風: 0, 土: 0 };
    const cardFreq: Record<string, { name: string; count: number }> = {};
    let totalCards = 0;
    let reversedCards = 0;

    journal.forEach((entry) => {
      entry.cards.forEach((c) => {
        totalCards += 1;
        if (c.reversed) reversedCards += 1;
        if (c.element in elementCounts) elementCounts[c.element] += 1;
        if (!cardFreq[c.cardId]) {
          cardFreq[c.cardId] = { name: c.name, count: 0 };
        }
        cardFreq[c.cardId].count += 1;
      });
    });

    const topCards = Object.entries(cardFreq)
      .sort((a, b) => b[1].count - a[1].count)
      .slice(0, 4);

    return { elementCounts, topCards, totalCards, reversedCards };
  }, [journal]);

  const handleExportJson = () => {
    const blob = new Blob(
      [JSON.stringify({ app: "GENSHU | TAROT", version: 1, entries: journal }, null, 2)],
      { type: "application/json" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `genshu-tarot-journal-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("已匯出占卜日誌 JSON 備份");
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const list = Array.isArray(parsed) ? parsed : parsed?.entries;
        if (!Array.isArray(list)) throw new Error("格式不符");
        replaceJournalEntries(list as TarotJournalEntry[]);
        toast.success(`已成功匯入 ${list.length} 筆占卜日誌`);
      } catch {
        toast.error("日誌 JSON 格式無法識別");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div className="space-y-5">
      {/* Header + Backup Actions */}
      <div className="rounded-2xl border border-stone-200/80 dark:border-stone-800 bg-white/80 dark:bg-stone-950/60 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-amber-800/80 dark:text-amber-300/80">
            PORTABLE TAROT JOURNAL
          </p>
          <h2 className="text-[17px] font-semibold text-stone-900 dark:text-stone-100 mt-0.5">
            占卜日誌與能量復盤（共 {journal.length} 筆）
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExportJson}
            disabled={journal.length === 0}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200 disabled:opacity-40"
          >
            <Download className="w-3.5 h-3.5" />
            匯出備份
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200"
          >
            <Upload className="w-3.5 h-3.5" />
            匯入日誌
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportJson}
            className="hidden"
          />
        </div>
      </div>

      {/* Stats Strip */}
      {stats.totalCards > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-xl border border-stone-200/80 dark:border-stone-800 bg-white/75 dark:bg-stone-950/60 p-4">
            <div className="text-[12px] font-semibold text-stone-800 dark:text-stone-200 mb-2.5">
              四元素出現比例（共 {stats.totalCards} 張牌 · 逆位{" "}
              {Math.round((stats.reversedCards / stats.totalCards) * 100)}%）
            </div>
            <div className="grid grid-cols-4 gap-2 text-center">
              {(["火", "水", "風", "土"] as const).map((el) => {
                const pct = Math.round((stats.elementCounts[el] / stats.totalCards) * 100);
                return (
                  <div
                    key={el}
                    className="rounded-lg bg-stone-50 dark:bg-stone-900/70 py-2 border border-stone-200/60 dark:border-stone-800"
                  >
                    <div className="text-[12px] font-medium text-stone-600 dark:text-stone-400">
                      {el}
                    </div>
                    <div className="text-[15px] font-semibold text-stone-900 dark:text-stone-100 tabular-nums mt-0.5">
                      {pct}%
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-stone-200/80 dark:border-stone-800 bg-white/75 dark:bg-stone-950/60 p-4">
            <div className="text-[12px] font-semibold text-stone-800 dark:text-stone-200 mb-2.5">
              最常抽到的牌面
            </div>
            <div className="flex flex-wrap gap-2">
              {stats.topCards.map(([cid, info]) => (
                <div
                  key={cid}
                  className="inline-flex items-center gap-2 rounded-lg bg-stone-50 dark:bg-stone-900/70 px-2.5 py-1.5 border border-stone-200/60 dark:border-stone-800"
                >
                  <img
                    src={getTarotArtworkPath(cid)}
                    alt={info.name}
                    className="w-6 h-9 rounded object-cover"
                  />
                  <span className="text-[12px] font-medium text-stone-800 dark:text-stone-200">
                    {info.name} ×{info.count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Entries List */}
      {journal.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 dark:border-stone-700 p-8 text-center space-y-3">
          <NotebookPen className="w-7 h-7 text-stone-400 mx-auto" />
          <p className="text-[14px] font-medium text-stone-800 dark:text-stone-200">
            目前尚未建立任何占卜紀錄
          </p>
          <p className="text-[12.5px] text-stone-500 dark:text-stone-400">
            前往占卜牌桌完成抽牌後，系統將自動寫入此日誌，方便你事後記錄靈感與復盤驗證。
          </p>
          <button
            type="button"
            onClick={() => setActiveTab("divination")}
            className="px-4 py-2 rounded-lg text-[12.5px] font-medium bg-stone-900 text-amber-100 dark:bg-amber-200/90 dark:text-stone-950"
          >
            開始第一次占卜
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {journal.map((entry) => {
            const isEditing = editingId === entry.id;
            return (
              <article
                key={entry.id}
                className="rounded-2xl border border-stone-200/80 dark:border-stone-800 bg-white/80 dark:bg-stone-950/60 p-4 space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="text-[11.5px] text-stone-500 dark:text-stone-400">
                      {new Date(entry.createdAt).toLocaleString("zh-TW")} · {entry.spreadName}
                    </div>
                    <h3 className="text-[14.5px] font-semibold text-stone-900 dark:text-stone-100 mt-0.5">
                      {entry.question}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {(["pending", "resonated", "shifted"] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() =>
                          updateJournalEntry(entry.id, { verifiedStatus: st })
                        }
                        className={`px-2 py-0.5 rounded-full text-[11px] border transition-colors ${
                          (entry.verifiedStatus || "pending") === st
                            ? "border-amber-600 bg-amber-100/80 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200"
                            : "border-stone-200 dark:border-stone-800 text-stone-500"
                        }`}
                      >
                        {STATUS_LABELS[st]}
                      </button>
                    ))}
                    <button
                      type="button"
                      aria-label="刪除此筆紀錄"
                      onClick={() => deleteJournalEntry(entry.id)}
                      className="p-1.5 text-stone-400 hover:text-rose-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {entry.cards.map((c, idx) => (
                    <div
                      key={`${c.cardId}-${idx}`}
                      className="shrink-0 w-[70px] text-center"
                    >
                      <img
                        src={getTarotArtworkPath(c.cardId)}
                        alt={c.name}
                        className={`w-[70px] h-[105px] rounded-lg object-cover border border-amber-700/40 ${
                          c.reversed ? "rotate-180" : ""
                        }`}
                      />
                      <div className="mt-1 text-[10.5px] font-medium text-stone-800 dark:text-stone-200 truncate">
                        {c.name}
                        {c.reversed ? "（逆）" : ""}
                      </div>
                      <div className="text-[10px] text-stone-500 truncate">
                        {c.positionLabel}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Reflection Note */}
                {isEditing ? (
                  <div className="space-y-2">
                    <textarea
                      value={draftNote}
                      onChange={(e) => setDraftNote(e.target.value)}
                      rows={3}
                      placeholder="寫下當下直覺或事後復盤觀察..."
                      className="w-full rounded-xl border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 p-2.5 text-[12.5px] text-stone-900 dark:text-stone-100"
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          updateJournalEntry(entry.id, { note: draftNote.trim() });
                          setEditingId(null);
                        }}
                        className="px-3 py-1.5 rounded-lg text-[12px] font-medium bg-stone-900 text-amber-100 dark:bg-amber-200/90 dark:text-stone-950"
                      >
                        儲存筆記
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="px-3 py-1.5 rounded-lg text-[12px] text-stone-500"
                      >
                        取消
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-3 rounded-xl bg-stone-50/80 dark:bg-stone-900/50 p-2.5 text-[12.5px] text-stone-600 dark:text-stone-400">
                    <span>{entry.note || "尚未撰寫個人復盤筆記。"}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(entry.id);
                        setDraftNote(entry.note || "");
                      }}
                      className="shrink-0 text-[11.5px] font-medium text-amber-800 dark:text-amber-300 hover:underline"
                    >
                      {entry.note ? "編輯筆記" : "新增筆記"}
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
