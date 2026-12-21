"use client";

import React, { useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { MAJOR_ARCANA, getTarotArtworkPath } from "../core";
import { useTarotApp } from "../app/TarotProvider";
import type { TarotJournalEntry } from "../platform/types";
import {
  Download,
  FileText,
  NotebookPen,
  Repeat,
  Search,
  Share2,
  Trash2,
  Upload,
  X,
} from "lucide-react";

const MAJOR_ID_SET = new Set(MAJOR_ARCANA.map((c) => c.id));

type StatusFilter = "all" | NonNullable<TarotJournalEntry["verifiedStatus"]>;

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
    openAtlasCard,
    platform,
  } = useTarotApp();

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftNote, setDraftNote] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const filteredJournal = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return journal.filter((entry) => {
      const st = entry.verifiedStatus || "pending";
      if (statusFilter !== "all" && st !== statusFilter) return false;
      if (!q) return true;
      return (
        entry.question.toLowerCase().includes(q) ||
        entry.spreadName.toLowerCase().includes(q) ||
        entry.note.toLowerCase().includes(q) ||
        entry.cards.some(
          (c) =>
            c.name.toLowerCase().includes(q) ||
            c.nameEn.toLowerCase().includes(q)
        )
      );
    });
  }, [journal, searchQuery, statusFilter]);

  const stats = useMemo(() => {
    const elementCounts: Record<string, number> = { 火: 0, 水: 0, 風: 0, 土: 0 };
    const cardFreq: Record<string, { name: string; count: number }> = {};
    let totalCards = 0;
    let reversedCards = 0;
    let majorCards = 0;

    journal.forEach((entry) => {
      entry.cards.forEach((c) => {
        totalCards += 1;
        if (c.reversed) reversedCards += 1;
        if (MAJOR_ID_SET.has(c.cardId)) majorCards += 1;
        if (c.element in elementCounts) elementCounts[c.element] += 1;
        if (!cardFreq[c.cardId]) {
          cardFreq[c.cardId] = { name: c.name, count: 0 };
        }
        cardFreq[c.cardId].count += 1;
      });
    });

    const minorCards = totalCards - majorCards;
    const majorPct = totalCards > 0 ? Math.round((majorCards / totalCards) * 100) : 0;
    const reversedPct = totalCards > 0 ? Math.round((reversedCards / totalCards) * 100) : 0;

    const sortedCards = Object.entries(cardFreq).sort((a, b) => b[1].count - a[1].count);
    const topCards = sortedCards.slice(0, 4);
    const stalkerCards = sortedCards.filter(([, info]) => info.count >= 2).slice(0, 6);

    return {
      elementCounts,
      topCards,
      stalkerCards,
      totalCards,
      reversedCards,
      majorCards,
      minorCards,
      majorPct,
      reversedPct,
    };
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

  const handleExportMarkdown = () => {
    const dateSlug = new Date().toISOString().slice(0, 10);
    const headerLines = [
      `# GENSHU | TAROT 占卜日誌（${dateSlug}）`,
      "",
      `- 紀錄總數：${journal.length} 筆（共 ${stats.totalCards} 張牌）`,
      `- 大阿爾克那占比：${stats.majorPct}%（大牌 ${stats.majorCards} ／ 小牌 ${stats.minorCards}）`,
      `- 逆位比例：${stats.reversedPct}%（${stats.reversedCards} 張）`,
      stats.stalkerCards.length > 0
        ? `- 重複顯現牌（Stalker Cards）：${stats.stalkerCards.map(([, info]) => `${info.name} ×${info.count}`).join("、")}`
        : "",
      "",
    ].filter((line) => line !== "");

    const bodyBlocks = journal.map((entry, index) => {
      const dt = new Date(entry.createdAt).toLocaleString("zh-TW");
      const statusLabel = STATUS_LABELS[entry.verifiedStatus || "pending"];
      const cardsMd = entry.cards
        .map(
          (c, i) =>
            `  ${i + 1}. **${c.positionLabel}**：${c.name}（${c.nameEn}）— ${c.reversed ? "逆位" : "正位"} · ${c.element}元素`
        )
        .join("\n");
      return [
        `## ${index + 1}. ${entry.question}`,
        `- 時間：${dt}`,
        `- 牌陣：${entry.spreadName}`,
        `- 驗證狀態：${statusLabel}`,
        "- 牌面明細：",
        cardsMd,
        entry.note ? `- 復盤筆記：\n\n  > ${entry.note.replace(/\n/g, "\n  > ")}` : "",
        "",
      ]
        .filter(Boolean)
        .join("\n");
    });

    const mdContent = [...headerLines, "", ...bodyBlocks].join("\n");
    const blob = new Blob([mdContent], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `genshu-tarot-journal-${dateSlug}.md`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("已匯出 Markdown 占卜筆記（適用 Notion／Obsidian）");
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

  const handleShareEntry = async (entry: TarotJournalEntry) => {
    const dateText = new Date(entry.createdAt).toLocaleString("zh-TW");
    const cardsLine = entry.cards
      .map((c) => `${c.positionLabel}：${c.name}${c.reversed ? "（逆位）" : "（正位）"}`)
      .join("\n");
    const text = [
      `GENSHU | TAROT 占卜紀錄（${dateText}）`,
      `牌陣：${entry.spreadName}`,
      `問題：${entry.question}`,
      cardsLine,
      entry.note ? `筆記：${entry.note}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const shared = await platform.shareText({
      title: `GENSHU | TAROT · ${entry.spreadName}`,
      text,
    });
    if (shared) {
      toast.success("已分享或複製占卜紀錄");
    } else {
      toast.error("目前裝置無法複製分享內容");
    }
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Header + Backup Actions */}
      <div className="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] font-display-latin text-[var(--accent-starlight)]">
              PORTABLE TAROT JOURNAL
            </p>
            <h2 className="text-[18px] font-serif-editorial font-semibold text-[var(--text-main)] mt-0.5">
              占卜日誌與能量復盤（共 {journal.length} 筆）
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExportMarkdown}
              disabled={journal.length === 0}
              title="匯出 Markdown 筆記（適用 Notion／Obsidian）"
              className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[40px] rounded-xl text-[13px] font-medium border border-[#c9a66b]/50 bg-[#284664] text-[#f7f2e8] hover:bg-[#315477] disabled:opacity-40 transition-colors touch-manipulation"
            >
              <FileText className="w-3.5 h-3.5 text-[#c9a66b]" />
              匯出 .md
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              disabled={journal.length === 0}
              title="匯出 JSON 完整備份"
              className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[40px] rounded-xl text-[13px] font-medium border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] text-[var(--text-main)] hover:border-[var(--accent-starlight)] disabled:opacity-40 transition-colors touch-manipulation"
            >
              <Download className="w-3.5 h-3.5" />
              JSON
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[40px] rounded-xl text-[13px] font-medium border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] text-[var(--text-main)] hover:border-[var(--accent-starlight)] transition-colors touch-manipulation"
            >
              <Upload className="w-3.5 h-3.5" />
              匯入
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

        {/* Search & Status Filters (shown when user has entries) */}
        {journal.length > 0 && (
          <div className="space-y-2.5 pt-1">
            <div className="relative">
              <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜尋問題、牌名或筆記內容..."
                aria-label="搜尋占卜日誌"
                className="w-full h-11 pl-9 pr-9 text-[16px] sm:text-[14px] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-starlight)]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="清除搜尋"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg inline-flex items-center justify-center text-[var(--text-muted)]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {(
                [
                  { id: "all", label: "全部紀錄" },
                  { id: "pending", label: "持續觀察" },
                  { id: "resonated", label: "高度應驗" },
                  { id: "shifted", label: "局勢轉折" },
                ] as const
              ).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setStatusFilter(st.id)}
                  className={`px-3 py-1.5 rounded-xl text-[12.5px] font-medium whitespace-nowrap border transition-colors touch-manipulation ${
                    statusFilter === st.id
                      ? "bg-[#284664] text-[#f7f2e8] border-[#c9a66b]/45"
                      : "bg-[var(--bg-card-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]"
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Stats & Pattern Analytics Strip */}
      {stats.totalCards > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="surface-card rounded-2xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-[13px] font-semibold text-[var(--text-main)]">
                牌運能量與四元素（共 {stats.totalCards} 張）
              </div>
              <div className="flex items-center gap-1.5 text-[11.5px] tabular-nums">
                <span className="px-2 py-0.5 rounded-full bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                  大牌 {stats.majorPct}% · 小牌 {100 - stats.majorPct}%
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                  逆位 {stats.reversedPct}%
                </span>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2 text-center">
              {(["火", "水", "風", "土"] as const).map((el) => {
                const pct = Math.round((stats.elementCounts[el] / stats.totalCards) * 100);
                return (
                  <div
                    key={el}
                    className="rounded-xl bg-[var(--bg-reading-well)] py-2.5 border border-[var(--border-subtle)]"
                  >
                    <div className="text-[12.5px] font-medium text-[var(--text-muted)]">
                      {el}
                    </div>
                    <div className="text-[16px] font-semibold text-[var(--text-main)] tabular-nums mt-0.5">
                      {pct}%
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="surface-card rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--text-main)]">
                <Repeat className="w-3.5 h-3.5 text-[#b04038]" />
                {stats.stalkerCards.length > 0
                  ? "重複顯現牌（Stalker Cards · 點擊查牌典）"
                  : "最常抽到的牌面（點擊查牌典）"}
              </div>
              {stats.stalkerCards.length > 0 && (
                <span className="text-[11px] font-medium text-[#b04038] bg-[#b04038]/10 px-2 py-0.5 rounded-full tabular-nums">
                  {stats.stalkerCards.length} 張反覆提醒
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {(stats.stalkerCards.length > 0 ? stats.stalkerCards : stats.topCards).map(
                ([cid, info]) => {
                  const isStalker = info.count >= 2;
                  return (
                    <button
                      key={cid}
                      type="button"
                      onClick={() => openAtlasCard(cid)}
                      className={`inline-flex items-center gap-2 rounded-xl px-2.5 py-1.5 border transition-colors touch-manipulation ${
                        isStalker
                          ? "bg-[var(--bg-reading-well)] border-[#c9a66b]/60 hover:border-[#b04038]"
                          : "bg-[var(--bg-reading-well)] border-[var(--border-subtle)] hover:border-[var(--accent-starlight)]"
                      }`}
                    >
                      <img
                        src={getTarotArtworkPath(cid)}
                        alt={info.name}
                        className="w-7 aspect-[2/3] rounded object-cover bg-[#0e0d0b]"
                      />
                      <span className="text-[13px] font-medium text-[var(--text-main)]">
                        {info.name}
                      </span>
                      <span
                        className={`text-[11.5px] font-semibold tabular-nums px-1.5 py-0.5 rounded-md ${
                          isStalker
                            ? "bg-[#284664] text-[#f7f2e8]"
                            : "text-[var(--text-muted)]"
                        }`}
                      >
                        ×{info.count}
                      </span>
                    </button>
                  );
                }
              )}
            </div>
          </div>
        </div>
      )}

      {/* Entries List */}
      {journal.length === 0 ? (
        <div className="surface-card rounded-2xl border-dashed p-8 text-center space-y-3">
          <NotebookPen className="w-8 h-8 text-[var(--text-muted)] mx-auto" />
          <p className="text-[16px] font-serif-editorial font-semibold text-[var(--text-main)]">
            目前尚未建立任何占卜紀錄
          </p>
          <p className="text-[14px] leading-[1.75] text-[var(--text-secondary)] max-w-md mx-auto">
            前往占卜牌桌完成抽牌，或在「今日」分頁存入每日一牌後，系統將自動寫入此日誌，方便你記錄靈感與復盤驗證。
          </p>
          <button
            type="button"
            onClick={() => setActiveTab("divination")}
            className="px-5 min-h-[44px] rounded-xl text-[13.5px] font-medium bg-[#284664] text-[#f7f2e8] border border-[#c9a66b]/45 hover:bg-[#315477] transition-colors touch-manipulation"
          >
            開始第一次占卜
          </button>
        </div>
      ) : filteredJournal.length === 0 ? (
        <div className="surface-card rounded-2xl p-8 text-center space-y-2.5">
          <p className="text-[15px] font-semibold text-[var(--text-main)]">
            查無符合篩選條件的紀錄
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setStatusFilter("all");
            }}
            className="text-[13.5px] font-medium text-[var(--accent-starlight)] hover:underline"
          >
            重設篩選條件
          </button>
        </div>
      ) : (
        <div className="space-y-3.5">
          {filteredJournal.map((entry) => {
            const isEditing = editingId === entry.id;
            const isConfirmingDelete = confirmDeleteId === entry.id;
            return (
              <article
                key={entry.id}
                className="surface-card rounded-2xl p-4 sm:p-5 space-y-3.5"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                  <div className="min-w-0">
                    <div className="text-[12px] text-[var(--text-muted)] tabular-nums">
                      {new Date(entry.createdAt).toLocaleString("zh-TW")} · {entry.spreadName}
                    </div>
                    <h3 className="text-[16px] font-serif-editorial font-semibold text-[var(--text-main)] mt-1 leading-snug">
                      {entry.question}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                    {(["pending", "resonated", "shifted"] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() =>
                          updateJournalEntry(entry.id, { verifiedStatus: st })
                        }
                        className={`px-2.5 py-1 rounded-full text-[12px] border transition-colors touch-manipulation ${
                          (entry.verifiedStatus || "pending") === st
                            ? "border-[var(--accent-starlight)] bg-[var(--accent-starlight-bg)] text-[var(--accent-starlight)] font-medium"
                            : "border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--border-strong)]"
                        }`}
                      >
                        {STATUS_LABELS[st]}
                      </button>
                    ))}
                    <button
                      type="button"
                      aria-label="分享此筆占卜紀錄"
                      onClick={() => handleShareEntry(entry)}
                      className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--accent-starlight)] hover:bg-[var(--bg-card-elevated)] transition-colors touch-manipulation"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                    {isConfirmingDelete ? (
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            deleteJournalEntry(entry.id);
                            setConfirmDeleteId(null);
                            toast.success("已刪除該筆占卜紀錄");
                          }}
                          className="px-2.5 py-1 rounded-lg text-[12px] font-medium bg-[var(--accent-cinnabar-bg)] text-[var(--accent-cinnabar)] border border-[var(--accent-cinnabar)]/45"
                        >
                          確認刪除
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2 py-1 text-[12px] text-[var(--text-muted)]"
                        >
                          取消
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        aria-label="刪除此筆紀錄"
                        onClick={() => setConfirmDeleteId(entry.id)}
                        className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--accent-cinnabar)] hover:bg-[var(--bg-card-elevated)] transition-colors touch-manipulation"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Drawn Cards Strip (Tappable to Open Atlas Inspector) */}
                <div className="flex items-start gap-2.5 overflow-x-auto no-scrollbar pb-1">
                  {entry.cards.map((c, idx) => (
                    <button
                      key={`${c.cardId}-${idx}`}
                      type="button"
                      onClick={() => openAtlasCard(c.cardId)}
                      className="shrink-0 w-[88px] text-center group touch-manipulation"
                    >
                      <img
                        src={getTarotArtworkPath(c.cardId)}
                        alt={c.name}
                        className={`w-[88px] aspect-[2/3] rounded-lg object-cover bg-[#0e0d0b] transition-transform group-hover:scale-[1.03] ${
                          c.reversed ? "rotate-180" : ""
                        }`}
                      />
                      <div className="mt-1.5 text-[12px] font-medium text-[var(--text-main)] truncate">
                        {c.name}
                        {c.reversed ? "（逆）" : ""}
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)] truncate">
                        {c.positionLabel}
                      </div>
                    </button>
                  ))}
                </div>

                {/* Reflection Note */}
                {isEditing ? (
                  <div className="space-y-2.5">
                    <textarea
                      value={draftNote}
                      onChange={(e) => setDraftNote(e.target.value)}
                      rows={3}
                      placeholder="寫下當下直覺或事後復盤觀察..."
                      className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-reading-well)] p-3 text-[16px] sm:text-[14px] leading-relaxed text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-starlight)]"
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          updateJournalEntry(entry.id, { note: draftNote.trim() });
                          setEditingId(null);
                        }}
                        className="px-4 min-h-[40px] rounded-xl text-[13px] font-medium bg-[#284664] text-[#f7f2e8] border border-[#c9a66b]/45 hover:bg-[#315477] transition-colors touch-manipulation"
                      >
                        儲存筆記
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="px-3 min-h-[40px] rounded-xl text-[13px] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      >
                        取消
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-3 rounded-xl bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5 text-[14px] leading-[1.75] text-[var(--text-secondary)]">
                    <span className="min-w-0 break-words">
                      {entry.note || "尚未撰寫個人復盤筆記。"}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(entry.id);
                        setDraftNote(entry.note || "");
                      }}
                      className="shrink-0 text-[13px] font-medium text-[var(--accent-starlight)] hover:underline touch-manipulation"
                    >
                      {entry.note ? "編輯" : "新增筆記"}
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
