"use client";

import React, { useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { MAJOR_ARCANA, TAROT_78_DECK, getTarotArtworkPath } from "../core";
import { useTarotApp } from "../app/TarotProvider";
import { PhysicalReadingLoggerPanel } from "../components/PhysicalReadingLoggerPanel";
import type { TarotJournalEntry } from "../platform/types";
import {
  BookMarked,
  CalendarDays,
  Download,
  FileText,
  Link2,
  NotebookPen,
  Repeat,
  Search,
  Share2,
  Trash2,
  Upload,
  X,
} from "lucide-react";

const MAJOR_ID_SET = new Set(MAJOR_ARCANA.map((c) => c.id));
const CARD_SUIT_MAP = new Map(TAROT_78_DECK.map((c) => [c.id, c.suit]));

function toLocalDateKey(dateInput: string | Date): string {
  const d = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (Number.isNaN(d.getTime())) return "";
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

type StatusFilter = "all" | NonNullable<TarotJournalEntry["verifiedStatus"]>;
type MirrorWindow = "all" | "7d" | "30d" | "90d";

const MIRROR_WINDOWS: Array<{ id: MirrorWindow; label: string; days: number | null }> = [
  { id: "all", label: "全期", days: null },
  { id: "7d", label: "近 7 天", days: 7 },
  { id: "30d", label: "近 30 天", days: 30 },
  { id: "90d", label: "近 90 天", days: 90 },
];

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
  const [mirrorWindow, setMirrorWindow] = useState<MirrorWindow>("all");
  const [showPhysicalLogger, setShowPhysicalLogger] = useState(false);
  const [selectedDateKey, setSelectedDateKey] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftNote, setDraftNote] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const filteredJournal = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return journal.filter((entry) => {
      if (selectedDateKey && toLocalDateKey(entry.createdAt) !== selectedDateKey) {
        return false;
      }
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
  }, [journal, searchQuery, statusFilter, selectedDateKey]);

  const windowedJournal = useMemo(() => {
    const cfg = MIRROR_WINDOWS.find((w) => w.id === mirrorWindow);
    if (!cfg?.days) return journal;
    const cutoff = Date.now() - cfg.days * 86400 * 1000;
    return journal.filter((entry) => {
      const ts = new Date(entry.createdAt).getTime();
      return Number.isFinite(ts) && ts >= cutoff;
    });
  }, [journal, mirrorWindow]);

  const heatmapData = useMemo(() => {
    const countsByDay: Record<string, number> = {};
    journal.forEach((entry) => {
      const k = toLocalDateKey(entry.createdAt);
      if (k) countsByDay[k] = (countsByDay[k] || 0) + 1;
    });
    const days: Array<{ key: string; label: string; count: number }> = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    for (let offset = 83; offset >= 0; offset -= 1) {
      const d = new Date(today.getTime() - offset * 86400 * 1000);
      const key = toLocalDateKey(d);
      days.push({
        key,
        label: `${d.getMonth() + 1}/${d.getDate()}`,
        count: countsByDay[key] || 0,
      });
    }
    const activeDays = days.filter((d) => d.count > 0).length;
    return { days, activeDays };
  }, [journal]);

  const stats = useMemo(() => {
    const elementCounts: Record<string, number> = { 火: 0, 水: 0, 風: 0, 土: 0 };
    const suitCounts: Record<string, number> = {
      major: 0,
      wands: 0,
      cups: 0,
      swords: 0,
      pentacles: 0,
    };
    const cardFreq: Record<string, { name: string; count: number }> = {};
    const pairFreq: Record<
      string,
      { aId: string; aName: string; bId: string; bName: string; count: number }
    > = {};
    let totalCards = 0;
    let reversedCards = 0;
    let majorCards = 0;
    let physicalCount = 0;

    windowedJournal.forEach((entry) => {
      if (entry.source === "physical") physicalCount += 1;
      entry.cards.forEach((c) => {
        totalCards += 1;
        if (c.reversed) reversedCards += 1;
        if (MAJOR_ID_SET.has(c.cardId)) majorCards += 1;
        if (c.element in elementCounts) elementCounts[c.element] += 1;
        const sKey = CARD_SUIT_MAP.get(c.cardId);
        if (sKey && sKey in suitCounts) suitCounts[sKey] += 1;
        if (!cardFreq[c.cardId]) {
          cardFreq[c.cardId] = { name: c.name, count: 0 };
        }
        cardFreq[c.cardId].count += 1;
      });

      // Distinct pair co-occurrence within the same reading
      const uniqueInReading = Array.from(
        new Map(entry.cards.map((c) => [c.cardId, c])).values()
      ).sort((a, b) => a.cardId.localeCompare(b.cardId));
      for (let i = 0; i < uniqueInReading.length; i += 1) {
        for (let j = i + 1; j < uniqueInReading.length; j += 1) {
          const a = uniqueInReading[i];
          const b = uniqueInReading[j];
          const key = `${a.cardId}::${b.cardId}`;
          if (!pairFreq[key]) {
            pairFreq[key] = {
              aId: a.cardId,
              aName: a.name,
              bId: b.cardId,
              bName: b.name,
              count: 0,
            };
          }
          pairFreq[key].count += 1;
        }
      }
    });

    const minorCards = totalCards - majorCards;
    const majorPct = totalCards > 0 ? Math.round((majorCards / totalCards) * 100) : 0;
    const reversedPct = totalCards > 0 ? Math.round((reversedCards / totalCards) * 100) : 0;

    const sortedCards = Object.entries(cardFreq).sort((a, b) => b[1].count - a[1].count);
    const topCards = sortedCards.slice(0, 4);
    const stalkerCards = sortedCards.filter(([, info]) => info.count >= 2).slice(0, 6);
    const pairCombos = Object.values(pairFreq)
      .filter((p) => p.count >= 2)
      .sort((a, b) => b.count - a.count)
      .slice(0, 4);

    return {
      elementCounts,
      suitCounts,
      topCards,
      stalkerCards,
      pairCombos,
      totalCards,
      reversedCards,
      majorCards,
      minorCards,
      majorPct,
      reversedPct,
      physicalCount,
      readingCount: windowedJournal.length,
    };
  }, [windowedJournal]);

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
    toast.success("已匯出完整占卜備份檔");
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
        `- 牌陣：${entry.spreadName}${entry.source === "physical" ? `（實體牌：${entry.deckName || "自訂牌組"}）` : ""}`,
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
    toast.success("已匯出占卜筆記檔案");
  };

  const handleExportCsv = () => {
    const escapeCell = (val: string) => `"${String(val ?? "").replace(/"/g, '""')}"`;
    const header = ["日期時間", "來源", "牌陣名稱", "驗證狀態", "提問", "牌面明細", "復盤筆記"];
    const rows = journal.map((entry) => {
      const dt = new Date(entry.createdAt).toLocaleString("zh-TW");
      const src = entry.source === "physical" ? `實體牌(${entry.deckName || "自訂"})` : "線上抽牌";
      const statusLabel = STATUS_LABELS[entry.verifiedStatus || "pending"];
      const cardsSummary = entry.cards
        .map((c) => `${c.positionLabel}:${c.name}(${c.reversed ? "逆" : "正"})`)
        .join(" / ");
      return [dt, src, entry.spreadName, statusLabel, entry.question, cardsSummary, entry.note || ""]
        .map(escapeCell)
        .join(",");
    });
    const csvContent = "\uFEFF" + [header.map(escapeCell).join(","), ...rows].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `genshu-tarot-journal-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("已匯出占卜表格紀錄");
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
        toast.error("備份檔格式無法識別，請選擇正確的占卜備份檔");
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
      <div className="surface-card rounded-[3px] p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[length:var(--type-meta)] uppercase tracking-[0.2em] font-display-latin text-[var(--accent-starlight)]">
              PORTABLE TAROT JOURNAL
            </p>
            <h2 className="text-[18px] font-serif-editorial font-semibold text-[var(--text-main)] mt-0.5">
              占卜日誌與能量復盤（共 {journal.length} 筆）
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowPhysicalLogger((prev) => !prev)}
              className={`inline-flex items-center justify-center gap-1.5 px-3 min-h-[40px] rounded-[3px] text-[13px] font-medium border transition-colors touch-manipulation ${
                showPhysicalLogger
                  ? "border-[#b04038]/55 bg-[#b04038]/12 text-[#b04038]"
                  : "border-[var(--border-strong)] bg-[var(--bg-card-elevated)] text-[var(--text-main)] hover:border-[var(--accent-starlight)]"
              }`}
            >
              <BookMarked className="w-3.5 h-3.5" />
              錄入實體牌
            </button>
            <button
              type="button"
              onClick={handleExportMarkdown}
              disabled={journal.length === 0}
              title="匯出純文字占卜筆記，方便閱讀與收藏"
              className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[40px] rounded-[3px] text-[13px] font-medium border border-[var(--gold-on-dark)]/50 bg-[#284664] text-[#f7f2e8] hover:bg-[#315477] disabled:opacity-40 transition-colors touch-manipulation"
            >
              <FileText className="w-3.5 h-3.5 text-[var(--gold-on-dark)]" />
              匯出筆記
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              disabled={journal.length === 0}
              title="匯出試算表紀錄，方便整理與統計"
              className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[40px] rounded-[3px] text-[13px] font-medium border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] text-[var(--text-main)] hover:border-[var(--accent-starlight)] disabled:opacity-40 transition-colors touch-manipulation"
            >
              <Download className="w-3.5 h-3.5" />
              匯出表格
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              disabled={journal.length === 0}
              title="匯出完整備份檔，可供日後還原"
              className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[40px] rounded-[3px] text-[13px] font-medium border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] text-[var(--text-main)] hover:border-[var(--accent-starlight)] disabled:opacity-40 transition-colors touch-manipulation"
            >
              <Download className="w-3.5 h-3.5" />
              備份檔
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[40px] rounded-[3px] text-[13px] font-medium border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] text-[var(--text-main)] hover:border-[var(--accent-starlight)] transition-colors touch-manipulation"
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
                className="w-full h-11 pl-9 pr-9 text-[16px] sm:text-[14px] rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-starlight)]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="清除搜尋"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-[4px] inline-flex items-center justify-center text-[var(--text-muted)]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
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
                  className={`min-h-[40px] sm:min-h-[34px] px-3 py-1.5 rounded-[3px] text-[12.5px] font-medium whitespace-nowrap border transition-colors touch-manipulation ${
                    statusFilter === st.id
                      ? "bg-[#284664] text-[#f7f2e8] border-[var(--gold-on-dark)]/45"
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

      {showPhysicalLogger && (
        <PhysicalReadingLoggerPanel onClose={() => setShowPhysicalLogger(false)} />
      )}

      {/* Stats & Pattern Analytics Strip */}
      {journal.length > 0 && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <div className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[var(--text-secondary)]">
              <CalendarDays className="w-3.5 h-3.5 text-[var(--accent-starlight)]" />
              鏡像復盤週期（{stats.readingCount} 筆 · {stats.totalCards} 張牌
              {stats.physicalCount > 0 ? ` · 含 ${stats.physicalCount} 筆實體牌` : ""}）
            </div>
            <div className="inline-flex items-center gap-1 rounded-[3px] bg-[var(--bg-card)] p-1 border border-[var(--border-subtle)]">
              {MIRROR_WINDOWS.map((win) => (
                <button
                  key={win.id}
                  type="button"
                  onClick={() => setMirrorWindow(win.id)}
                  className={`px-2.5 py-1 rounded-[4px] text-[12px] font-medium transition-colors touch-manipulation ${
                    mirrorWindow === win.id
                      ? "bg-[#284664] text-[#f7f2e8]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {win.label}
                </button>
              ))}
            </div>
          </div>

          {stats.totalCards > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="surface-card rounded-[3px] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-[13px] font-semibold text-[var(--text-main)]">
                牌運能量與四元素（共 {stats.totalCards} 張）
              </div>
              <div className="flex items-center gap-1.5 text-[length:var(--type-meta)] tabular-nums">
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
                    className="rounded-[3px] bg-[var(--bg-reading-well)] py-2.5 border border-[var(--border-subtle)]"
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
            <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[length:var(--type-meta)] text-[var(--text-secondary)] tabular-nums">
              {(
                [
                  { id: "major", label: "大牌" },
                  { id: "wands", label: "權杖" },
                  { id: "cups", label: "聖杯" },
                  { id: "swords", label: "寶劍" },
                  { id: "pentacles", label: "錢幣" },
                ] as const
              ).map((s) => (
                <span
                  key={s.id}
                  className="px-2 py-0.5 rounded-md bg-[var(--bg-reading-well)] border border-[var(--border-subtle)]"
                >
                  {s.label} {stats.suitCounts[s.id]}
                </span>
              ))}
            </div>
          </div>

          <div className="surface-card rounded-[3px] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--text-main)]">
                <Repeat className="w-3.5 h-3.5 text-[#b04038]" />
                {stats.stalkerCards.length > 0
                  ? "重複顯現牌"
                  : "最常抽到的牌面"}
              </div>
              {stats.stalkerCards.length > 0 && (
                <span className="text-[length:var(--type-meta)] font-medium text-[#b04038] bg-[#b04038]/10 px-2 py-0.5 rounded-full tabular-nums">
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
                      className={`inline-flex items-center gap-2 rounded-[3px] px-2.5 py-1.5 border transition-colors touch-manipulation ${
                        isStalker
                          ? "bg-[var(--bg-reading-well)] border-[var(--gold-on-dark)]/60 hover:border-[#b04038]"
                          : "bg-[var(--bg-reading-well)] border-[var(--border-subtle)] hover:border-[var(--accent-starlight)]"
                      }`}
                    >
                      <img width={900} height={1539}
                        src={getTarotArtworkPath(cid)}
                        alt={info.name}
                        className="w-7 aspect-[100/171] rounded object-cover bg-[#0e0d0b]"
                      />
                      <span className="text-[13px] font-medium text-[var(--text-main)]">
                        {info.name}
                      </span>
                      <span
                        className={`text-[length:var(--type-meta)] font-semibold tabular-nums px-1.5 py-0.5 rounded-md ${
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

            {stats.pairCombos.length > 0 && (
              <div className="pt-2.5 border-t border-[var(--border-subtle)] space-y-2">
                <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[var(--text-secondary)]">
                  <Link2 className="w-3.5 h-3.5 text-[var(--gold-on-dark)]" />
                  同局反覆共現組合（雙牌共振）
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {stats.pairCombos.map((pair) => (
                    <div
                      key={`${pair.aId}-${pair.bId}`}
                      className="inline-flex items-center gap-1 rounded-[4px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] px-2 py-1 text-[12px]"
                    >
                      <button
                        type="button"
                        onClick={() => openAtlasCard(pair.aId)}
                        className="font-medium text-[var(--text-main)] hover:text-[var(--accent-starlight)] hover:underline"
                      >
                        {pair.aName}
                      </button>
                      <span className="text-[var(--text-muted)]">×</span>
                      <button
                        type="button"
                        onClick={() => openAtlasCard(pair.bId)}
                        className="font-medium text-[var(--text-main)] hover:text-[var(--accent-starlight)] hover:underline"
                      >
                        {pair.bName}
                      </button>
                      <span className="ml-0.5 text-[length:var(--type-meta)] font-semibold tabular-nums text-[#284664] bg-[var(--gold-on-dark)]/20 px-1.5 py-0.2 rounded">
                        {pair.count} 次
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
          )}

          {/* 12-Week (84-Day) Practice Heatmap Calendar */}
          <div className="surface-card rounded-[3px] p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-[12.5px] font-semibold text-[var(--text-main)]">
                近 12 週練習熱度日曆（活躍 {heatmapData.activeDays} 天）
              </div>
              <div className="flex items-center gap-2 text-[length:var(--type-meta)] text-[var(--text-muted)]">
                {selectedDateKey && (
                  <button
                    type="button"
                    onClick={() => setSelectedDateKey(null)}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#284664] text-[#f7f2e8] font-medium"
                  >
                    篩選日期：{selectedDateKey} ×
                  </button>
                )}
              </div>
            </div>
            <div className="grid grid-cols-12 sm:grid-cols-21 md:grid-cols-28 gap-1">
              {heatmapData.days.map((d) => {
                const isSelected = selectedDateKey === d.key;
                const intensityClass =
                  d.count === 0
                    ? "bg-[var(--bg-reading-well)] border-[var(--border-subtle)]"
                    : d.count === 1
                    ? "bg-[#284664]/45 border-[#284664]/50"
                    : d.count === 2
                    ? "bg-[#284664]/78 border-[var(--gold-on-dark)]/50"
                    : "bg-[#284664] border-[var(--gold-on-dark)]";
                return (
                  <button
                    key={d.key}
                    type="button"
                    disabled={d.count === 0}
                    onClick={() =>
                      setSelectedDateKey((prev) => (prev === d.key ? null : d.key))
                    }
                    title={`${d.key}：${d.count} 筆占卜`}
                    aria-label={`${d.key}，共 ${d.count} 筆占卜`}
                    className={`h-3.5 rounded-[3px] border transition-transform ${intensityClass} ${
                      d.count > 0 ? "cursor-pointer hover:scale-110" : "cursor-default opacity-65"
                    } ${isSelected ? "ring-2 ring-[#b04038] ring-offset-1" : ""}`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Entries List */}
      {journal.length === 0 ? (
        <div className="surface-card rounded-[3px] border-dashed p-8 text-center space-y-3">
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
            className="px-5 min-h-[44px] rounded-[3px] text-[13.5px] font-medium bg-[#284664] text-[#f7f2e8] border border-[var(--gold-on-dark)]/45 hover:bg-[#315477] transition-colors touch-manipulation"
          >
            開始第一次占卜
          </button>
        </div>
      ) : filteredJournal.length === 0 ? (
        <div className="surface-card rounded-[3px] p-8 text-center space-y-2.5">
          <p className="text-[15px] font-semibold text-[var(--text-main)]">
            查無符合篩選條件的紀錄
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setStatusFilter("all");
              setSelectedDateKey(null);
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
                className="surface-card rounded-[3px] p-4 sm:p-5 space-y-3.5"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 text-[12px] text-[var(--text-muted)] tabular-nums">
                      <span>
                        {new Date(entry.createdAt).toLocaleString("zh-TW")} · {entry.spreadName}
                      </span>
                      {entry.source === "physical" && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[length:var(--type-meta)] font-medium bg-[var(--gold-on-dark)]/18 text-[var(--text-main)] border border-[var(--gold-on-dark)]/40">
                          實體牌{entry.deckName ? ` · ${entry.deckName}` : ""}
                        </span>
                      )}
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
                      className="w-8 h-8 rounded-[4px] inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--accent-starlight)] hover:bg-[var(--bg-card-elevated)] transition-colors touch-manipulation"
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
                          className="px-2.5 py-1 rounded-[4px] text-[12px] font-medium bg-[var(--accent-cinnabar-bg)] text-[var(--accent-cinnabar)] border border-[var(--accent-cinnabar)]/45"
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
                        className="w-8 h-8 rounded-[4px] inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--accent-cinnabar)] hover:bg-[var(--bg-card-elevated)] transition-colors touch-manipulation"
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
                      <img width={900} height={1539}
                        src={getTarotArtworkPath(c.cardId)}
                        alt={c.name}
                        className={`w-[88px] aspect-[100/171] rounded-[4px] object-cover bg-[#0e0d0b] transition-transform group-hover:scale-[1.03] ${
                          c.reversed ? "rotate-180" : ""
                        }`}
                      />
                      <div className="mt-1.5 text-[12px] font-medium text-[var(--text-main)] truncate">
                        {c.name}
                        {c.reversed ? "（逆）" : ""}
                      </div>
                      <div className="text-[11.5px] text-[var(--text-muted)] truncate">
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
                      className="w-full rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-reading-well)] p-3 text-[16px] sm:text-[14px] leading-relaxed text-[var(--text-main)] focus:outline-none focus:border-[var(--accent-starlight)]"
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          updateJournalEntry(entry.id, { note: draftNote.trim() });
                          setEditingId(null);
                        }}
                        className="px-4 min-h-[40px] rounded-[3px] text-[13px] font-medium bg-[#284664] text-[#f7f2e8] border border-[var(--gold-on-dark)]/45 hover:bg-[#315477] transition-colors touch-manipulation"
                      >
                        儲存筆記
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="px-3 min-h-[40px] rounded-[3px] text-[13px] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      >
                        取消
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-3 rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] p-3.5 text-[14px] leading-[1.75] text-[var(--text-secondary)]">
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
