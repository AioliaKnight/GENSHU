"use client";

import React, { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { CITY_PRESETS } from "@/lib/engines/trueSolarTime";
import {
  BookmarkCheck,
  BookmarkPlus,
  Check,
  Copy,
  Crown,
  HardDrive,
  Pencil,
  Pin,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Star,
  Trash2,
  X,
} from "lucide-react";
import {
  daysInMonth,
  formatShortCity,
  getYearGanZhi,
  getMaxBirthYear,
  getShichenIndex,
  HOT_CITY_NAMES,
  parseManualBirthDate,
  parseManualBirthTime,
  PROFILE_CATEGORY_TAGS,
  PROFILE_TAG_PILL,
  SHICHEN_BUTTONS,
  type BirthFormState,
  type BirthStudioTab,
  type ProfileCategoryTag,
  type SavedProfileItem,
} from "./birth-profile/birthProfileHelpers";
import { BirthProfileFormSteps } from "./birth-profile/BirthProfileFormSteps";
import { SavedProfileQuickEditBox } from "./birth-profile/SavedProfileQuickEditBox";
import { BirthProfileVaultTab } from "./birth-profile/BirthProfileVaultTab";

export type {
  BirthFormState,
  BirthStudioTab,
  ProfileCategoryTag,
  SavedProfileItem,
};
export { PROFILE_CATEGORY_TAGS, PROFILE_TAG_PILL };

export function BirthProfileForm({
  state,
  onChange,
  onSubmit,
  onSaveProfile,
  savedProfiles,
  onLoadProfile,
  onEditProfile,
  onUpdateProfile,
  onDeleteProfile,
  onTogglePinProfile,
  onClearMemory,
  onVaultImported,
  onOpenCloudAccount,
  hasSavedMemory,
  loading,
  initialTab = "create",
  isUnlimitedProfiles = false,
  maxProfilesCap = 2,
  onUpgradeClick,
}: {
  state: BirthFormState;
  onChange: (patch: Partial<BirthFormState>) => void;
  onSubmit: (e: React.FormEvent) => void;
  onSaveProfile: () => void;
  savedProfiles: SavedProfileItem[];
  onLoadProfile: (p: SavedProfileItem) => void;
  onEditProfile?: (p: SavedProfileItem) => void;
  onUpdateProfile?: (id: string, patch: Partial<SavedProfileItem>) => void;
  onDeleteProfile: (id: string) => void;
  onTogglePinProfile?: (id: string) => void;
  onClearMemory?: () => void;
  onVaultImported?: () => void;
  onOpenCloudAccount?: () => void;
  hasSavedMemory?: boolean;
  loading: boolean;
  initialTab?: BirthStudioTab;
  isUnlimitedProfiles?: boolean;
  maxProfilesCap?: number;
  onUpgradeClick?: () => void;
}) {
  const [studioTab, setStudioTab] = useState<BirthStudioTab>(initialTab);
  const [profileFilterTag, setProfileFilterTag] = useState<ProfileCategoryTag | "全部">("全部");
  const [profileSort, setProfileSort] = useState<"pinned" | "recent" | "name">("pinned");
  const [profileQuery, setProfileQuery] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [quickEditId, setQuickEditId] = useState<string | null>(null);
  const [quickEditName, setQuickEditName] = useState("");
  const [quickEditDate, setQuickEditDate] = useState("");
  const [quickEditTime, setQuickEditTime] = useState("");
  const [quickEditUnknownTime, setQuickEditUnknownTime] = useState(false);
  const [quickEditError, setQuickEditError] = useState<string | null>(null);

  useEffect(() => {
    setStudioTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (!confirmDeleteId) return;
    const t = window.setTimeout(() => setConfirmDeleteId(null), 4000);
    return () => window.clearTimeout(t);
  }, [confirmDeleteId]);

  const maxDay = daysInMonth(state.year, state.month, state.calendarType);
  const safeDay = Math.min(state.day, maxDay);
  const activeShichenIdx = getShichenIndex(state.hour);
  const currentDateStr = `${state.year}-${String(state.month).padStart(2, "0")}-${String(safeDay).padStart(2, "0")}`;
  const currentTimeStr = `${String(state.hour).padStart(2, "0")}:${String(state.minute).padStart(2, "0")}`;
  const maxBirthYear = getMaxBirthYear();

  const startQuickEditProfile = (p: SavedProfileItem) => {
    setQuickEditId(p.id);
    setQuickEditName(p.name);
    setQuickEditDate(p.date);
    setQuickEditTime(p.time || "12:00");
    setQuickEditUnknownTime(Boolean(p.unknownTime));
    setQuickEditError(null);
  };

  const saveQuickEditProfile = (p: SavedProfileItem, isCurrent: boolean) => {
    if (!onUpdateProfile) return;
    const cal = p.calendarType || "solar";
    const parsedDate = parseManualBirthDate(quickEditDate, cal, maxBirthYear);
    if (!parsedDate) {
      setQuickEditError("生日格式有誤（支援 1992-08-18、19920818、民81/8/18）");
      return;
    }
    let nextTime = p.time || "12:00";
    let parsedTime: { hour: number; minute: number; normalized: string } | null = null;
    if (!quickEditUnknownTime) {
      parsedTime = parseManualBirthTime(quickEditTime);
      if (!parsedTime) {
        setQuickEditError("時間格式有誤（支援 09:30 或 0930）");
        return;
      }
      nextTime = parsedTime.normalized;
    }
    const nextName = quickEditName.trim() || p.name;
    onUpdateProfile(p.id, {
      name: nextName,
      date: parsedDate.normalized,
      time: nextTime,
      unknownTime: quickEditUnknownTime,
    });
    if (isCurrent) {
      onChange({
        name: nextName,
        year: parsedDate.year,
        month: parsedDate.month,
        day: parsedDate.day,
        ...(parsedTime ? { hour: parsedTime.hour, minute: parsedTime.minute } : {}),
        unknownTime: quickEditUnknownTime,
      });
    }
    setQuickEditId(null);
    setQuickEditError(null);
  };

  const matchingSavedProfile = useMemo(() => {
    const trimmed = state.name.trim() || "緣主";
    return savedProfiles.find((p) => p.name === trimmed && p.date === currentDateStr) || null;
  }, [savedProfiles, state.name, currentDateStr]);

  const hotCityItems = useMemo(() => {
    return HOT_CITY_NAMES.map((shortName) => {
      const idx = CITY_PRESETS.findIndex((c) => c.name.startsWith(shortName));
      return idx >= 0 ? { idx, label: shortName } : null;
    }).filter((x): x is { idx: number; label: string } => x !== null);
  }, []);

  const tagCounts = useMemo(() => {
    const counts: Record<ProfileCategoryTag, number> = {
      本人: 0,
      家人: 0,
      伴侶: 0,
      客戶: 0,
      夥伴: 0,
    };
    for (const p of savedProfiles) {
      const t = p.tag || "本人";
      counts[t] = (counts[t] || 0) + 1;
    }
    return counts;
  }, [savedProfiles]);

  const sortedFilteredProfiles = useMemo(() => {
    const q = profileQuery.trim().toLowerCase();
    return [...savedProfiles]
      .filter((p) => {
        if (profileFilterTag !== "全部" && (p.tag || "本人") !== profileFilterTag) return false;
        if (!q) return true;
        const cityShort = formatShortCity(p.cityIdx).toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          (p.formerName || "").toLowerCase().includes(q) ||
          p.date.includes(q) ||
          (p.tag || "").toLowerCase().includes(q) ||
          (p.note || "").toLowerCase().includes(q) ||
          cityShort.includes(q)
        );
      })
      .sort((a, b) => {
        if (profileSort === "name") return a.name.localeCompare(b.name, "zh-Hant");
        if (profileSort === "recent") {
          return (b.updatedAt || "").localeCompare(a.updatedAt || "");
        }
        const pinDiff = Number(Boolean(b.pinned)) - Number(Boolean(a.pinned));
        if (pinDiff !== 0) return pinDiff;
        return (b.updatedAt || "").localeCompare(a.updatedAt || "");
      });
  }, [savedProfiles, profileFilterTag, profileQuery, profileSort]);

  const handleStartBlankDraft = () => {
    onChange({
      name: "",
      formerName: "",
      note: "",
      profileTag: savedProfiles.length > 0 ? "家人" : "本人",
      calendarType: "solar",
      isLeapMonth: false,
      unknownTime: false,
    });
    setStudioTab("create");
    toast.info("已切換為新命造草稿，填寫完成後點擊排盤或收藏");
  };

  const handleEditInStudio = (p: SavedProfileItem) => {
    if (onEditProfile) {
      onEditProfile(p);
    } else {
      const [y, m, d] = p.date.split("-").map(Number);
      const [hh, mm] = p.time.split(":").map(Number);
      onChange({
        name: p.name,
        formerName: p.formerName || "",
        profileTag: p.tag || "本人",
        note: p.note || "",
        calendarType: p.calendarType || "solar",
        isLeapMonth: Boolean(p.isLeapMonth),
        year: y || 1992,
        month: m || 8,
        day: d || 18,
        hour: Number.isFinite(hh) ? hh : 9,
        minute: Number.isFinite(mm) ? mm : 30,
        unknownTime: Boolean(p.unknownTime),
        gender: p.gender,
        cityIdx: p.cityIdx < CITY_PRESETS.length ? p.cityIdx : 0,
      });
    }
    setStudioTab("create");
  };

  const handleDuplicateToDraft = (p: SavedProfileItem) => {
    const [y, m, d] = p.date.split("-").map(Number);
    const [hh, mm] = p.time.split(":").map(Number);
    onChange({
      name: `${p.name} (副本)`,
      formerName: p.formerName || "",
      profileTag: p.tag || "夥伴",
      note: p.note || "",
      calendarType: p.calendarType || "solar",
      isLeapMonth: Boolean(p.isLeapMonth),
      year: y || 1992,
      month: m || 8,
      day: d || 18,
      hour: Number.isFinite(hh) ? hh : 9,
      minute: Number.isFinite(mm) ? mm : 30,
      unknownTime: Boolean(p.unknownTime),
      gender: p.gender,
      cityIdx: p.cityIdx < CITY_PRESETS.length ? p.cityIdx : 0,
    });
    setStudioTab("create");
    toast.info(`已複製「${p.name}」為新草稿，可微調時辰或姓名比較`);
  };

  const handleCycleTag = (p: SavedProfileItem) => {
    if (!onUpdateProfile) return;
    const cur = p.tag || "本人";
    const nextIdx = (PROFILE_CATEGORY_TAGS.indexOf(cur) + 1) % PROFILE_CATEGORY_TAGS.length;
    const nextTag = PROFILE_CATEGORY_TAGS[nextIdx];
    onUpdateProfile(p.id, { tag: nextTag });
    toast.success(`已將「${p.name}」分類改為【${nextTag}】`);
  };

  const monogramChar = (state.name.trim() || "緣").slice(0, 1);

  return (
    <div className="flex flex-col">
      {/* Top 3-Segment Studio Navigation Bar (Sticky inside dialog body) */}
      <div className="sticky top-0 z-20 px-4 sm:px-5 pt-3 pb-2.5 bg-[var(--bg-card)]/96 backdrop-blur-md border-b border-[var(--border-subtle)]">
        <div
          className="grid grid-cols-3 gap-1 p-1 rounded-2xl segmented-track text-xs"
          role="tablist"
          aria-label="命造設定與收藏分頁"
        >
          <button
            type="button"
            role="tab"
            aria-selected={studioTab === "create"}
            onClick={() => setStudioTab("create")}
            className={`py-2 px-2 rounded-xl font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
              studioTab === "create"
                ? "btn-imperial "
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>生成 / 編輯</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={studioTab === "saved"}
            onClick={() => setStudioTab("saved")}
            className={`py-2 px-2 rounded-xl font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
              studioTab === "saved"
                ? "btn-imperial "
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <Star className="w-3.5 h-3.5 shrink-0" />
            <span>收藏命造庫</span>
            <span
              className={`text-[11.5px] font-mono px-1.5 py-0.5 rounded-full ${
                studioTab === "saved"
                  ? "bg-white/20 text-[var(--btn-primary-text)]"
                  : "pill-gold"
              }`}
            >
              {savedProfiles.length}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={studioTab === "vault"}
            onClick={() => setStudioTab("vault")}
            className={`py-2 px-2 rounded-xl font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
              studioTab === "vault"
                ? "btn-imperial "
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <HardDrive className="w-3.5 h-3.5 shrink-0" />
            <span>備份與金庫</span>
          </button>
        </div>
      </div>

      {/* =================================================================
          TAB 1: CREATE / EDIT BIRTH PROFILE STUDIO
         ================================================================= */}
      {studioTab === "create" && (
        <form onSubmit={onSubmit} className="flex flex-col">
          <div className="px-4 sm:px-5 pt-4 pb-5 space-y-4">
            {/* Live Birth Chart Preview Card */}
            <div className="antique-frame rounded-xl p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center font-serif-editorial font-bold text-lg shrink-0 ${
                    state.gender === "male" ? "monogram-seal-male" : "monogram-seal-female"
                  }`}
                >
                  {monogramChar}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-serif-editorial font-bold text-base truncate">
                      {state.name.trim() || "未命名緣主"}
                    </span>
                    <span className="tag-slip text-[11.5px]">
                      {state.gender === "male" ? "乾造・男" : "坤造・女"}
                    </span>
                    <span className={`tag-slip text-[11.5px] ${PROFILE_TAG_PILL[state.profileTag || "本人"]}`}>
                      {state.profileTag || "本人"}
                    </span>
                    {matchingSavedProfile ? (
                      <span className="tag-slip pill-jade text-[11.5px]">
                        <BookmarkCheck className="w-3 h-3" />
                        已收錄
                      </span>
                    ) : (
                      <span className="tag-slip pill-gold text-[11.5px]">新命造草稿</span>
                    )}
                  </div>
                  <div className="text-[11px] font-mono text-[var(--text-muted)] mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span>
                      {state.calendarType === "lunar" ? `農曆${state.isLeapMonth ? "(閏)" : ""}` : "陽曆"}{" "}
                      {currentDateStr}
                      {state.year >= 1912 ? `（民${state.year - 1911} · ${getYearGanZhi(state.year).ganZhi}${getYearGanZhi(state.year).zodiac}）` : ""}
                    </span>
                    <span>·</span>
                    <span>
                      {state.unknownTime
                        ? "時辰待定（三柱模式）"
                        : `${currentTimeStr}（${SHICHEN_BUTTONS[activeShichenIdx]?.label}）`}
                    </span>
                    <span>·</span>
                    <span>{formatShortCity(state.cityIdx)}</span>
                    <span>·</span>
                    <span className="tone-cinnabar font-bold">
                      {state.targetYear} {getYearGanZhi(state.targetYear).ganZhi}流年（虛歲 {Math.max(1, state.targetYear - state.year + 1)}）
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleStartBlankDraft}
                  className="px-2.5 py-1.5 rounded-xl surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors"
                  title="清空姓名與備註，快速建立新親友或客戶命造"
                >
                  <Plus className="w-3.5 h-3.5 tone-gold" />
                  新增空白
                </button>
              </div>
            </div>

            <BirthProfileFormSteps
              state={state}
              onChange={onChange}
              hasSavedMemory={hasSavedMemory}
              currentDateStr={currentDateStr}
              currentTimeStr={currentTimeStr}
              maxDay={maxDay}
              safeDay={safeDay}
              hotCityItems={hotCityItems}
            />
          </div>

          {/* Sticky Bottom Action Bar (Always reachable on Mobile & Desktop!) */}
          <div className="sticky bottom-0 z-20 px-4 sm:px-5 py-3 bg-[var(--bg-card)]/96 backdrop-blur-md border-t border-[var(--border-subtle)] flex items-center gap-2.5">
            <button
              type="button"
              onClick={onSaveProfile}
              className="px-3.5 py-2.5 rounded-xl surface-elevated border border-[var(--border-strong)]/60 hover:border-[var(--accent-gold)] flex items-center gap-1.5 text-xs font-bold cursor-pointer transition-colors shrink-0"
              title={matchingSavedProfile ? "更新此已收藏命造的資料" : "收藏此命造至本機命造庫"}
            >
              {matchingSavedProfile ? (
                <>
                  <BookmarkCheck className="w-4 h-4 tone-jade" />
                  <span>更新收藏</span>
                </>
              ) : (
                <>
                  <BookmarkPlus className="w-4 h-4 tone-gold" />
                  <span>收藏命造</span>
                </>
              )}
            </button>

            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-2.5 px-4 rounded-xl btn-imperial font-bold text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>{loading ? "十脈精算中…" : "立即排盤分析"}</span>
            </button>
          </div>
        </form>
      )}

      {/* =================================================================
          TAB 2: SAVED PROFILES COLLECTION MANAGER
         ================================================================= */}
      {studioTab === "saved" && (
        <div className="px-4 sm:px-5 py-4 space-y-3.5 text-xs">
          {/* Collection Header Bar: Quota + New Chart CTA */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-serif-editorial font-bold text-sm">我的命造收藏庫</span>
              {isUnlimitedProfiles ? (
                <span className="tag-slip pill-jade text-xs">
                  <Crown className="w-3 h-3" />
                  無限收藏（{savedProfiles.length} 組）
                </span>
              ) : (
                <span className="tag-slip pill-gold text-xs">
                  免費額度 {savedProfiles.length} / {maxProfilesCap} 組
                </span>
              )}
              {!isUnlimitedProfiles && onUpgradeClick && savedProfiles.length >= maxProfilesCap && (
                <button
                  type="button"
                  onClick={onUpgradeClick}
                  className="text-xs font-bold tone-cinnabar hover:underline cursor-pointer"
                >
                  解鎖 30 組親友／客戶庫 →
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={handleStartBlankDraft}
              className="px-3 py-1.5 rounded-xl btn-imperial font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              新增命造
            </button>
          </div>

          {/* Search + Sort + Category Filter Pills */}
          {savedProfiles.length > 0 && (
            <div className="space-y-2.5">
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={profileQuery}
                    onChange={(e) => setProfileQuery(e.target.value)}
                    placeholder="搜尋姓名、曾用名、年份、城市或備註…"
                    className="w-full rounded-xl pl-8 pr-8 py-2 text-xs mingli-field"
                  />
                  {profileQuery && (
                    <button
                      type="button"
                      onClick={() => setProfileQuery("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                      aria-label="清除搜尋"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="inline-flex rounded-xl p-0.5 segmented-track text-[11px] shrink-0 self-start">
                  {(
                    [
                      ["pinned", "置頂優先"],
                      ["recent", "最近更新"],
                      ["name", "姓名"],
                    ] as const
                  ).map(([sKey, sLbl]) => (
                    <button
                      key={sKey}
                      type="button"
                      onClick={() => setProfileSort(sKey)}
                      className={`px-2.5 py-1.5 rounded-lg font-bold cursor-pointer transition-all ${
                        profileSort === sKey
                          ? "surface-card text-[var(--text-main)] "
                          : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      {sLbl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
                <button
                  type="button"
                  onClick={() => setProfileFilterTag("全部")}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 cursor-pointer transition-colors ${
                    profileFilterTag === "全部"
                      ? "btn-imperial"
                      : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  全部 ({savedProfiles.length})
                </button>
                {PROFILE_CATEGORY_TAGS.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setProfileFilterTag(cat)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 cursor-pointer transition-colors ${
                      profileFilterTag === cat
                        ? PROFILE_TAG_PILL[cat]
                        : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {cat} ({tagCounts[cat] || 0})
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Profile Cards Grid */}
          {savedProfiles.length === 0 ? (
            <div className="antique-frame rounded-xl p-7 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl glass-pill mx-auto flex items-center justify-center">
                <Star className="w-5 h-5 tone-gold" />
              </div>
              <div className="space-y-1">
                <div className="font-serif-editorial font-bold text-sm">尚未收藏任何命造檔案</div>
                <p className="text-[11.5px] text-[var(--text-muted)] max-w-sm mx-auto leading-relaxed">
                  建立自己、伴侶、家人或事業夥伴的生辰檔案後，即可在此一鍵切換十脈盤面，並直接帶入東西三脈雙人合盤。
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStudioTab("create")}
                className="px-4 py-2 rounded-xl btn-imperial font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                建立第一組命造
              </button>
            </div>
          ) : sortedFilteredProfiles.length === 0 ? (
            <div className="surface-elevated rounded-xl p-6 text-center text-[var(--text-muted)] space-y-2">
              <p>查無符合「{profileQuery || profileFilterTag}」的收藏命造。</p>
              <button
                type="button"
                onClick={() => {
                  setProfileQuery("");
                  setProfileFilterTag("全部");
                }}
                className="text-[11px] font-bold tone-gold hover:underline cursor-pointer"
              >
                重設篩選條件
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {sortedFilteredProfiles.map((p) => {
                const isCurrent = p.name === (state.name.trim() || "緣主") && p.date === currentDateStr;
                const pTag = p.tag || "本人";
                const [hh] = (p.time || "12:00").split(":").map(Number);
                const scLabel = SHICHEN_BUTTONS[getShichenIndex(Number.isFinite(hh) ? hh : 12)]?.label || "";
                const isConfirmingDel = confirmDeleteId === p.id;

                return (
                  <div
                    key={p.id}
                    className={`rounded-2xl p-3.5 flex flex-col justify-between gap-3 ${
                      isCurrent ? "profile-vault-card profile-vault-card-active" : "profile-vault-card"
                    }`}
                  >
                    {/* Top Row: Monogram + Identity + Pin */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="relative shrink-0">
                          <div
                            className={`w-11 h-11 flex items-center justify-center font-serif-editorial font-bold text-lg ${
                              p.gender === "male" ? "monogram-seal-male" : "monogram-seal-female"
                            }`}
                            aria-label={p.gender === "male" ? "乾造男命" : "坤造女命"}
                          >
                            {p.name.slice(0, 1) || "緣"}
                          </div>
                          <span
                            className={`gender-corner-seal ${
                              p.gender === "male" ? "gender-corner-seal-male" : "gender-corner-seal-female"
                            }`}
                            aria-hidden="true"
                          >
                            {p.gender === "male" ? "乾" : "坤"}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-serif-editorial font-bold text-sm truncate">
                              {p.name}
                            </span>
                            <span className="text-[11.5px] text-[var(--text-muted)] font-semibold">
                              {p.gender === "male" ? "乾造" : "坤造"}
                            </span>
                            {isCurrent && (
                              <span className="text-[11.5px] font-semibold text-[var(--accent-brand)] inline-flex items-center gap-0.5">
                                <Check className="w-3 h-3" />
                                檢視中
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                            <button
                              type="button"
                              onClick={() => handleCycleTag(p)}
                              title={onUpdateProfile ? "點擊快速切換關係分類" : undefined}
                              className={`text-[11.5px] px-2 py-0.5 rounded-md font-bold ${PROFILE_TAG_PILL[pTag]} ${
                                onUpdateProfile ? "cursor-pointer hover:opacity-85" : ""
                              }`}
                            >
                              {pTag}
                            </button>
                            <span className="text-xs font-mono text-[var(--text-muted)]">
                              {formatShortCity(p.cityIdx)}
                            </span>
                            {p.updatedAt && (
                              <span className="text-[11.5px] font-mono text-[var(--text-muted)]/75">
                                · {p.updatedAt}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {onTogglePinProfile && (
                        <button
                          type="button"
                          onClick={() => onTogglePinProfile(p.id)}
                          className={`p-1.5 rounded-lg cursor-pointer transition-colors shrink-0 ${
                            p.pinned
                              ? "pill-brand"
                              : "surface-elevated text-[var(--text-muted)] hover:text-[var(--accent-gold)]"
                          }`}
                          title={p.pinned ? "取消釘選置頂" : "釘選至側欄與列表頂端"}
                          aria-label={p.pinned ? "取消釘選" : "釘選命造"}
                        >
                          <Pin className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Birth Details Strip (with Inline Manual Quick-Edit!) */}
                    {quickEditId === p.id ? (
                      <SavedProfileQuickEditBox
                        profile={p}
                        isCurrent={isCurrent}
                        quickEditName={quickEditName}
                        quickEditDate={quickEditDate}
                        quickEditTime={quickEditTime}
                        quickEditUnknownTime={quickEditUnknownTime}
                        quickEditError={quickEditError}
                        onNameChange={setQuickEditName}
                        onDateChange={(v) => {
                          setQuickEditDate(v);
                          setQuickEditError(null);
                        }}
                        onTimeChange={(v) => {
                          setQuickEditTime(v);
                          setQuickEditError(null);
                        }}
                        onUnknownTimeChange={setQuickEditUnknownTime}
                        onCancel={() => {
                          setQuickEditId(null);
                          setQuickEditError(null);
                        }}
                        onSave={saveQuickEditProfile}
                      />
                    ) : (
                      <div className="surface-elevated rounded-xl px-2.5 py-2 space-y-1 text-[11px]">
                        <div className="font-mono flex items-center justify-between gap-2">
                          <span className="font-semibold text-[var(--text-main)]">
                            {p.calendarType === "lunar" ? `農曆${p.isLeapMonth ? "(閏)" : ""}` : "陽曆"} {p.date}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <span className="text-[var(--text-muted)]">
                              {p.unknownTime ? "時辰待定" : `${p.time} ${scLabel}`}
                            </span>
                            {onUpdateProfile && (
                              <button
                                type="button"
                                onClick={() => startQuickEditProfile(p)}
                                className="px-1.5 py-0.5 rounded-md surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-[11.5px] font-sans font-semibold tone-gold cursor-pointer"
                                title="直接在卡片手動修改生日與出生時間"
                              >
                                快改
                              </button>
                            )}
                          </div>
                        </div>
                        {p.note && (
                          <div className="text-xs tone-gold truncate">✎ {p.note}</div>
                        )}
                      </div>
                    )}

                    {/* Card Actions */}
                    <div className="flex items-center gap-1.5 pt-0.5">
                      <button
                        type="button"
                        onClick={() => onLoadProfile(p)}
                        className={`flex-1 py-1.5 px-2.5 rounded-xl text-[11.5px] font-bold cursor-pointer transition-all ${
                          isCurrent
                            ? "pill-jade"
                            : "btn-imperial"
                        }`}
                      >
                        {isCurrent ? "重新載入盤面" : "切換並排盤"}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleEditInStudio(p)}
                        className="p-1.5 px-2 rounded-xl surface-elevated hover:border-[var(--accent-gold)] text-[var(--text-muted)] hover:text-[var(--text-main)] inline-flex items-center gap-1 cursor-pointer transition-colors"
                        title="在表單中編輯此命造"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        <span className="text-[11px] font-semibold">編輯</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDuplicateToDraft(p)}
                        className="p-1.5 rounded-xl surface-elevated hover:border-[var(--accent-gold)] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer transition-colors"
                        title="複製建立副本"
                        aria-label="複製命造"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>

                      {isConfirmingDel ? (
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteProfile(p.id);
                            setConfirmDeleteId(null);
                          }}
                          className="px-2 py-1.5 rounded-xl pill-cinnabar text-xs font-bold cursor-pointer shrink-0"
                        >
                          確認刪除
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(p.id)}
                          className="p-1.5 rounded-xl surface-elevated hover:text-[var(--accent-cinnabar)] text-[var(--text-muted)] cursor-pointer transition-colors"
                          title="刪除此命造"
                          aria-label="刪除檔案"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* =================================================================
          TAB 3: LOCAL PRIVACY VAULT & CROSS-DEVICE BACKUP
         ================================================================= */}
      {studioTab === "vault" && (
        <BirthProfileVaultTab
          hasSavedMemory={hasSavedMemory}
          onClearMemory={onClearMemory}
          onVaultImported={onVaultImported}
          onOpenCloudAccount={onOpenCloudAccount}
          onResetToCreateTab={() => setStudioTab("create")}
        />
      )}
    </div>
  );
}
