"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import {
  BookmarkPlus,
  BookOpen,
  Download,
  Layers,
  Upload,
  Plus,
  RotateCcw,
  Shuffle,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  TAROT_78_DECK,
  TAROT_YES_NO_LABEL,
  getTarotArtworkPath,
  getTarotYesNoTiming,
  type TarotCardDef,
} from "../core";
import { useTarotApp } from "../app/TarotProvider";

export interface CustomSpreadTemplate {
  id: string;
  name: string;
  description: string;
  positions: string[];
  isBuiltIn?: boolean;
}

const STORAGE_KEY = "genshu_tarot_custom_spreads_v1";

const BUILTIN_TEMPLATES: CustomSpreadTemplate[] = [
  {
    id: "tpl-shadow-4",
    name: "陰影自我覺察（4 牌）",
    description: "層層剖析反覆出現的情緒卡點，找出隱藏資源與落地行動。",
    positions: ["表層情緒", "底層盲點", "隱藏資源", "整合行動"],
    isBuiltIn: true,
  },
  {
    id: "tpl-lunar-3",
    name: "月相許願校準（3 牌）",
    description: "適合新月許願或滿月釋放，對齊接下來兩週的能量節奏。",
    positions: ["應釋放的舊慣性", "當下願景種子", "兩週關鍵行動"],
    isBuiltIn: true,
  },
  {
    id: "tpl-seasons-4",
    name: "四季階段推演（4 牌）",
    description: "拉長視角檢視某項計畫或關係在四個階段的起承轉合。",
    positions: ["萌芽啟動", "擴張磨合", "收成取捨", "沉澱佈局"],
    isBuiltIn: true,
  },
  {
    id: "tpl-align-5",
    name: "合夥與關係對齊（5 牌）",
    description: "看清雙方頻道差異、共同價值核心與具體雙贏解方。",
    positions: ["我方立場", "對方立場", "共同核心", "潛在摩擦", "雙贏建議"],
    isBuiltIn: true,
  },
];

interface DrawnCustomSlot {
  position: string;
  card: TarotCardDef;
  reversed: boolean;
}

function drawUniqueCards(count: number, allowReversed: boolean): Array<{ card: TarotCardDef; reversed: boolean }> {
  const pool = [...TAROT_78_DECK];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count).map((card) => ({
    card,
    reversed: allowReversed ? Math.random() < 0.34 : false,
  }));
}

export function CustomSpreadStudio() {
  const { settings, addJournalEntry, openAtlasCard, platform } = useTarotApp();

  const [userSpreads, setUserSpreads] = useState<CustomSpreadTemplate[]>([]);
  const importInputRef = useRef<HTMLInputElement | null>(null);
  const [selectedId, setSelectedId] = useState<string>(BUILTIN_TEMPLATES[0].id);
  const [question, setQuestion] = useState("");
  const [drawnSlots, setDrawnSlots] = useState<DrawnCustomSlot[] | null>(null);
  const [savedToJournal, setSavedToJournal] = useState(false);

  // Builder form state
  const [showBuilder, setShowBuilder] = useState(false);
  const [draftName, setDraftName] = useState("");
  const [draftDesc, setDraftDesc] = useState("");
  const [draftPositions, setDraftPositions] = useState<string[]>([
    "核心現況",
    "關鍵阻礙",
    "行動建議",
  ]);

  useEffect(() => {
    let cancelled = false;
    platform
      .getItem(STORAGE_KEY)
      .then((raw) => {
        if (cancelled || !raw) return;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setUserSpreads(
            parsed.filter(
              (item) =>
                item &&
                typeof item.id === "string" &&
                typeof item.name === "string" &&
                Array.isArray(item.positions) &&
                item.positions.length >= 1
            )
          );
        }
      })
      .catch(() => {
        // ignore storage errors
      });
    return () => {
      cancelled = true;
    };
  }, [platform]);

  const persistUserSpreads = (next: CustomSpreadTemplate[]) => {
    setUserSpreads(next);
    void platform.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {});
  };

  const allSpreads = useMemo(
    () => [...userSpreads, ...BUILTIN_TEMPLATES],
    [userSpreads]
  );

  const activeSpread = useMemo(
    () => allSpreads.find((s) => s.id === selectedId) || BUILTIN_TEMPLATES[0],
    [allSpreads, selectedId]
  );

  const handleDraw = () => {
    const picked = drawUniqueCards(activeSpread.positions.length, settings.allowReversed);
    setDrawnSlots(
      picked.map((item, idx) => ({
        position: activeSpread.positions[idx],
        card: item.card,
        reversed: item.reversed,
      }))
    );
    setSavedToJournal(false);
    if (settings.enableHaptics) {
      platform.haptic("medium").catch(() => {});
    }
    if (settings.enableSound) {
      platform.playTone("flip");
    }
  };

  const handleSaveToJournal = () => {
    if (!drawnSlots || savedToJournal) return;
    addJournalEntry({
      question: question.trim() || `${activeSpread.name} 自我探索`,
      spreadId: drawnSlots.length === 1 ? "single" : "three_time",
      spreadName: activeSpread.name,
      cards: drawnSlots.map((slot) => ({
        cardId: slot.card.id,
        name: slot.card.name,
        nameEn: slot.card.nameEn,
        positionLabel: slot.position,
        reversed: slot.reversed,
        element: slot.card.element,
      })),
      note: "",
      verifiedStatus: "pending",
    });
    setSavedToJournal(true);
    toast.success("已將自訂牌陣紀錄存入占卜日誌");
  };

  const handleCreateSpread = () => {
    const cleanName = draftName.trim();
    const cleanPositions = draftPositions.map((p) => p.trim()).filter(Boolean);
    if (!cleanName) {
      toast.error("請輸入牌陣名稱");
      return;
    }
    if (cleanPositions.length < 1 || cleanPositions.length > 7) {
      toast.error("牌位數量需介於 1 至 7 個之間");
      return;
    }
    const created: CustomSpreadTemplate = {
      id: `custom_${Date.now()}`,
      name: cleanName,
      description: draftDesc.trim() || `自訂 ${cleanPositions.length} 張牌陣`,
      positions: cleanPositions,
    };
    persistUserSpreads([created, ...userSpreads]);
    setSelectedId(created.id);
    setDrawnSlots(null);
    setShowBuilder(false);
    setDraftName("");
    setDraftDesc("");
    setDraftPositions(["核心現況", "關鍵阻礙", "行動建議"]);
    toast.success(`已建立自訂牌陣「${cleanName}」`);
  };

  const handleDeleteUserSpread = (id: string) => {
    const next = userSpreads.filter((s) => s.id !== id);
    persistUserSpreads(next);
    if (selectedId === id) {
      setSelectedId(BUILTIN_TEMPLATES[0].id);
      setDrawnSlots(null);
    }
    toast.success("已刪除自訂牌陣");
  };

  const handleExportSpreadsJson = () => {
    const payload = {
      app: "GENSHU | TAROT Custom Spreads",
      version: 1,
      spreads: userSpreads.length > 0 ? userSpreads : [activeSpread],
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `genshu-custom-spreads-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(
      userSpreads.length > 0
        ? `已匯出 ${userSpreads.length} 組自訂牌陣 JSON`
        : "已匯出目前選取牌陣範本 JSON"
    );
  };

  const handleImportSpreadsJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const rawList = Array.isArray(parsed) ? parsed : parsed?.spreads;
        if (!Array.isArray(rawList)) throw new Error("invalid");
        const valid: CustomSpreadTemplate[] = rawList
          .filter(
            (item) =>
              item &&
              typeof item.name === "string" &&
              item.name.trim().length > 0 &&
              Array.isArray(item.positions) &&
              item.positions.length >= 1 &&
              item.positions.length <= 7
          )
          .map((item, idx) => ({
            id: `imported-${Date.now()}-${idx}`,
            name: String(item.name).trim(),
            description:
              typeof item.description === "string" && item.description.trim()
                ? item.description.trim()
                : "匯入的自訂牌陣範本",
            positions: item.positions
              .map((p: unknown) => String(p ?? "").trim())
              .filter(Boolean)
              .slice(0, 7),
          }))
          .filter((s) => s.positions.length >= 1);
        if (valid.length === 0) throw new Error("empty");
        persistUserSpreads([...valid, ...userSpreads]);
        setSelectedId(valid[0].id);
        toast.success(`已匯入 ${valid.length} 組自訂牌陣`);
      } catch {
        toast.error("牌陣 JSON 格式不符，請確認包含 name 與 1–7 個 positions");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div className="space-y-4">
      {/* Header + Create Button */}
      <div className="surface-card rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5 text-[11.5px] uppercase tracking-[0.16em] font-display-latin text-[#c9a66b] font-semibold">
              <Layers className="w-3.5 h-3.5" />
              CUSTOM SPREAD STUDIO
            </div>
            <h2 className="font-serif-editorial text-[18px] sm:text-[20px] font-semibold text-[var(--text-main)] mt-0.5">
              自訂牌陣工坊
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={handleExportSpreadsJson}
              title="匯出自訂牌陣 JSON 分享或備份"
              className="inline-flex items-center gap-1 px-2.5 h-9 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] text-[var(--text-main)] hover:border-[var(--accent-starlight)] text-[12px] font-medium transition-colors touch-manipulation"
            >
              <Download className="w-3.5 h-3.5" />
              匯出
            </button>
            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              title="匯入牌陣 JSON 範本"
              className="inline-flex items-center gap-1 px-2.5 h-9 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-elevated)] text-[var(--text-main)] hover:border-[var(--accent-starlight)] text-[12px] font-medium transition-colors touch-manipulation"
            >
              <Upload className="w-3.5 h-3.5" />
              匯入
            </button>
            <input
              ref={importInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportSpreadsJson}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => setShowBuilder((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-xl bg-[#284664] hover:bg-[#315477] text-[#f7f2e8] text-[12.5px] font-medium transition-colors touch-manipulation"
            >
              <Plus className="w-3.5 h-3.5" />
              {showBuilder ? "收合編輯器" : "新增自訂牌陣"}
            </button>
          </div>
        </div>

        {/* Custom Spread Builder Form */}
        {showBuilder && (
          <div className="rounded-xl border border-[#c9a66b]/45 bg-[var(--bg-reading-well)] p-3.5 sm:p-4 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11.5px] font-medium text-[var(--text-secondary)] mb-1">
                  牌陣名稱
                </label>
                <input
                  type="text"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  placeholder="例：轉職評估 4 牌陣"
                  className="w-full h-10 px-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[14px] text-[var(--text-main)] focus:outline-none focus:border-[#284664]"
                />
              </div>
              <div>
                <label className="block text-[11.5px] font-medium text-[var(--text-secondary)] mb-1">
                  簡短說明（選填）
                </label>
                <input
                  type="text"
                  value={draftDesc}
                  onChange={(e) => setDraftDesc(e.target.value)}
                  placeholder="例：檢視新機會的優勢與潛在盲點"
                  className="w-full h-10 px-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[14px] text-[var(--text-main)] focus:outline-none focus:border-[#284664]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11.5px] font-medium text-[var(--text-secondary)]">
                  牌位設計（{draftPositions.length} / 7）
                </span>
                {draftPositions.length < 7 && (
                  <button
                    type="button"
                    onClick={() =>
                      setDraftPositions((prev) => [...prev, `第 ${prev.length + 1} 牌位`])
                    }
                    className="text-[12px] font-medium text-[#284664] dark:text-[#8bb4db] hover:underline"
                  >
                    + 新增牌位
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {draftPositions.map((pos, idx) => (
                  <div key={idx} className="flex items-center gap-1.5">
                    <span className="w-6 text-center text-[11.5px] font-semibold text-[#c9a66b]">
                      {idx + 1}.
                    </span>
                    <input
                      type="text"
                      value={pos}
                      onChange={(e) => {
                        const val = e.target.value;
                        setDraftPositions((prev) =>
                          prev.map((item, i) => (i === idx ? val : item))
                        );
                      }}
                      className="flex-1 h-9 px-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[13px] text-[var(--text-main)] focus:outline-none focus:border-[#284664]"
                    />
                    {draftPositions.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setDraftPositions((prev) => prev.filter((_, i) => i !== idx))
                        }
                        aria-label="刪除此牌位"
                        className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[var(--text-muted)] hover:text-[#b04038]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowBuilder(false)}
                className="px-3.5 h-9 rounded-lg border border-[var(--border-subtle)] text-[12.5px] text-[var(--text-secondary)]"
              >
                取消
              </button>
              <button
                type="button"
                onClick={handleCreateSpread}
                className="px-4 h-9 rounded-lg bg-[#3c6e67] hover:bg-[#325d57] text-[#f7f2e8] text-[12.5px] font-medium"
              >
                儲存並使用
              </button>
            </div>
          </div>
        )}

        {/* Template Selector Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {allSpreads.map((spread) => {
            const active = spread.id === activeSpread.id;
            return (
              <div
                key={spread.id}
                onClick={() => {
                  setSelectedId(spread.id);
                  setDrawnSlots(null);
                  setSavedToJournal(false);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    setSelectedId(spread.id);
                    setDrawnSlots(null);
                    setSavedToJournal(false);
                  }
                }}
                className={`rounded-xl border p-3 text-left transition-colors cursor-pointer touch-manipulation ${
                  active
                    ? "border-[#284664] bg-[#284664]/8 dark:bg-[#8bb4db]/10"
                    : "border-[var(--border-subtle)] bg-[var(--bg-reading-well)] hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[13.5px] font-semibold text-[var(--text-main)] truncate">
                      {spread.name}
                    </div>
                    <p className="text-[12px] text-[var(--text-secondary)] mt-0.5 line-clamp-2">
                      {spread.description}
                    </p>
                  </div>
                  {!spread.isBuiltIn && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteUserSpread(spread.id);
                      }}
                      aria-label="刪除自訂牌陣"
                      className="p-1 rounded-md text-[var(--text-muted)] hover:text-[#b04038]"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {spread.positions.map((pos, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-md bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[11px] text-[var(--text-muted)]"
                    >
                      {idx + 1}. {pos}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Question Input + Draw Trigger */}
        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={`輸入想透過「${activeSpread.name}」探索的問題（選填）...`}
            className="flex-1 h-11 px-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] text-[15px] sm:text-[14px] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#284664]"
          />
          <button
            type="button"
            onClick={handleDraw}
            className="inline-flex items-center justify-center gap-2 px-5 h-11 rounded-xl bg-[#284664] hover:bg-[#315477] text-[#f7f2e8] text-[14px] font-medium transition-colors shrink-0 touch-manipulation"
          >
            {drawnSlots ? <RotateCcw className="w-4 h-4" /> : <Shuffle className="w-4 h-4" />}
            {drawnSlots ? "重新洗牌抽牌" : `抽出 ${activeSpread.positions.length} 張牌`}
          </button>
        </div>
      </div>

      {/* Drawn Results */}
      {drawnSlots && (
        <div className="surface-card rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[11.5px] font-medium text-[#c9a66b]">
                {activeSpread.name} · 共 {drawnSlots.length} 張
              </div>
              <h3 className="font-serif-editorial text-[17px] font-semibold text-[var(--text-main)]">
                {question.trim() || "本次自訂牌陣開牌結果"}
              </h3>
            </div>
            <button
              type="button"
              onClick={handleSaveToJournal}
              disabled={savedToJournal}
              className={`inline-flex items-center gap-1.5 px-3.5 h-9 rounded-xl text-[12.5px] font-medium transition-colors touch-manipulation ${
                savedToJournal
                  ? "bg-[#3c6e67]/15 text-[#3c6e67] border border-[#3c6e67]/40"
                  : "bg-[#3c6e67] hover:bg-[#325d57] text-[#f7f2e8]"
              }`}
            >
              <BookmarkPlus className="w-3.5 h-3.5" />
              {savedToJournal ? "已存入日誌" : "存入占卜日誌"}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {drawnSlots.map((slot, idx) => {
              const yn = getTarotYesNoTiming(slot.card.id);
              const polarity = yn
                ? slot.reversed
                  ? yn.yesNoReversed
                  : yn.yesNo
                : null;
              return (
                <div
                  key={`${slot.card.id}-${idx}`}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] p-3.5 space-y-2.5"
                >
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => openAtlasCard(slot.card.id)}
                      className="w-[68px] shrink-0 group touch-manipulation"
                      title={`檢視 ${slot.card.name} 牌典`}
                    >
                      <img
                        src={getTarotArtworkPath(slot.card.id)}
                        alt={slot.card.name}
                        className={`w-full aspect-[2/3] rounded-lg object-cover bg-[#0e0d0b] transition-transform duration-200 group-hover:scale-[1.03] ${
                          slot.reversed ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="text-[11px] font-semibold text-[#284664] dark:text-[#8bb4db]">
                        {idx + 1}. {slot.position}
                      </div>
                      <div className="text-[15px] font-serif-editorial font-semibold text-[var(--text-main)]">
                        {slot.card.name}
                        {slot.reversed ? "（逆位）" : "（正位）"}
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        {slot.card.element}元素 · {slot.card.astro}
                      </div>
                      {polarity && yn && (
                        <div className="flex flex-wrap gap-1 pt-0.5">
                          <span className="px-1.5 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[10.5px] font-medium text-[var(--text-main)]">
                            {TAROT_YES_NO_LABEL[polarity]}
                          </span>
                          <span className="px-1.5 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[10.5px] text-[var(--text-muted)]">
                            {yn.timing}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-[12.5px] leading-[1.7] text-[var(--text-secondary)]">
                    {slot.reversed ? slot.card.reversedMeaning : slot.card.uprightMeaning}
                  </p>

                  {yn && (
                    <div className="text-[11.5px] text-[var(--text-muted)] pt-1.5 border-t border-[var(--border-subtle)] flex items-start justify-between gap-2">
                      <span>
                        <strong className="text-[#b04038] font-semibold">盲點：</strong>
                        {yn.shadowPitfall}
                      </span>
                      <button
                        type="button"
                        onClick={() => openAtlasCard(slot.card.id)}
                        className="shrink-0 inline-flex items-center gap-0.5 text-[#284664] dark:text-[#8bb4db] font-medium hover:underline"
                      >
                        <BookOpen className="w-3 h-3" />
                        牌典
                      </button>
                    </div>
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
