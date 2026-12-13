"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { CITY_PRESETS } from "@/lib/engines/trueSolarTime";
import {
  exportDivinationJournalMarkdown,
  exportMingliVault,
  getVaultStats,
  importMingliVault,
} from "@/lib/storage";
import { triggerFileDownload } from "@/lib/reportExporter";
import type { Gender } from "@/lib/types";
import {
  BookmarkCheck,
  BookmarkPlus,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Copy,
  Crown,
  Download,
  FileText,
  HardDrive,
  HelpCircle,
  MapPin,
  Pencil,
  Pin,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  Upload,
  User,
  X,
} from "lucide-react";

export type ProfileCategoryTag = "本人" | "家人" | "伴侶" | "客戶" | "夥伴";
export type BirthStudioTab = "create" | "saved" | "vault";

export const PROFILE_CATEGORY_TAGS: ProfileCategoryTag[] = ["本人", "家人", "伴侶", "客戶", "夥伴"];

export const PROFILE_TAG_PILL: Record<ProfileCategoryTag, string> = {
  本人: "pill-cinnabar",
  家人: "pill-jade",
  伴侶: "pill-ochre",
  客戶: "pill-indigo",
  夥伴: "pill-gold",
};

export interface BirthFormState {
  name: string;
  formerName: string;
  profileTag?: ProfileCategoryTag;
  note?: string;
  calendarType: "solar" | "lunar";
  isLeapMonth: boolean;
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  unknownTime: boolean;
  gender: Gender;
  cityIdx: number;
  targetYear: number;
}

export interface SavedProfileItem {
  id: string;
  name: string;
  formerName?: string;
  tag?: ProfileCategoryTag;
  note?: string;
  pinned?: boolean;
  updatedAt?: string;
  calendarType: "solar" | "lunar";
  isLeapMonth?: boolean;
  date: string;
  time: string;
  unknownTime?: boolean;
  gender: Gender;
  cityIdx: number;
}

const SHICHEN_BUTTONS: { label: string; range: string; hour: number; minute: number }[] = [
  { label: "早子", range: "00-01", hour: 0, minute: 30 },
  { label: "丑時", range: "01-03", hour: 2, minute: 0 },
  { label: "寅時", range: "03-05", hour: 4, minute: 0 },
  { label: "卯時", range: "05-07", hour: 6, minute: 0 },
  { label: "辰時", range: "07-09", hour: 8, minute: 0 },
  { label: "巳時", range: "09-11", hour: 10, minute: 0 },
  { label: "午時", range: "11-13", hour: 12, minute: 0 },
  { label: "未時", range: "13-15", hour: 14, minute: 0 },
  { label: "申時", range: "15-17", hour: 16, minute: 0 },
  { label: "酉時", range: "17-19", hour: 18, minute: 0 },
  { label: "戌時", range: "19-21", hour: 20, minute: 0 },
  { label: "亥時", range: "21-23", hour: 22, minute: 0 },
  { label: "晚子", range: "23-24", hour: 23, minute: 30 },
];

const HOT_CITY_NAMES = ["台北", "台中", "高雄", "香港", "上海", "北京", "新加坡", "東京", "紐約"];

const YEARS = Array.from({ length: 101 }, (_, i) => 2026 - i); // 2026 down to 1926
const LUNAR_MONTH_NAMES = ["正月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "冬月", "臘月"];

function daysInMonth(year: number, month: number, calendarType: "solar" | "lunar"): number {
  if (calendarType === "lunar") return 30;
  return new Date(year, month, 0).getDate();
}

function getShichenIndex(hour: number): number {
  if (hour === 0) return 0;
  if (hour === 23) return 12;
  return Math.floor((hour + 1) / 2);
}

function formatShortCity(cityIdx: number): string {
  const preset = CITY_PRESETS[cityIdx] || CITY_PRESETS[0];
  return preset.name.split(" ")[0];
}

function parseManualBirthDate(
  raw: string,
  calendarType: "solar" | "lunar",
): { year: number; month: number; day: number; normalized: string } | null {
  const trimmed = raw.trim().replace(/[年]/g, "-").replace(/[月]/g, "-").replace(/[日號]/g, "");
  if (!trimmed) return null;

  const isExplicitRoc = /^民國|^民/.test(trimmed);
  const cleaned = trimmed.replace(/^民國|^民/, "").trim();

  let year = NaN;
  let month = NaN;
  let day = NaN;

  const sepMatch = cleaned.match(/^(\d{2,4})\s*[-/.]\s*(\d{1,2})\s*[-/.]\s*(\d{1,2})$/);
  if (sepMatch) {
    year = Number(sepMatch[1]);
    month = Number(sepMatch[2]);
    day = Number(sepMatch[3]);
  } else if (/^\d{8}$/.test(cleaned)) {
    year = Number(cleaned.slice(0, 4));
    month = Number(cleaned.slice(4, 6));
    day = Number(cleaned.slice(6, 8));
  } else if (/^\d{7}$/.test(cleaned)) {
    // 7-digit ROC format e.g. 0810818 -> 1992-08-18
    year = Number(cleaned.slice(0, 3)) + 1911;
    month = Number(cleaned.slice(3, 5));
    day = Number(cleaned.slice(5, 7));
  } else {
    return null;
  }

  if (isExplicitRoc || (year >= 1 && year <= 150)) {
    year += 1911;
  }

  if (!Number.isInteger(year) || year < 1926 || year > 2026) return null;
  if (!Number.isInteger(month) || month < 1 || month > 12) return null;
  const maxD = daysInMonth(year, month, calendarType);
  if (!Number.isInteger(day) || day < 1 || day > maxD) return null;

  return {
    year,
    month,
    day,
    normalized: `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
  };
}

function parseManualBirthTime(raw: string): { hour: number; minute: number; normalized: string } | null {
  const cleaned = raw.trim().replace(/[：點時]/g, ":").replace(/[分]/g, "");
  if (!cleaned) return null;

  let hour = NaN;
  let minute = NaN;

  const colonMatch = cleaned.match(/^(\d{1,2}):(\d{1,2})$/);
  if (colonMatch) {
    hour = Number(colonMatch[1]);
    minute = Number(colonMatch[2]);
  } else if (/^\d{4}$/.test(cleaned)) {
    hour = Number(cleaned.slice(0, 2));
    minute = Number(cleaned.slice(2, 4));
  } else if (/^\d{3}$/.test(cleaned)) {
    hour = Number(cleaned.slice(0, 1));
    minute = Number(cleaned.slice(1, 3));
  } else if (/^\d{1,2}$/.test(cleaned)) {
    hour = Number(cleaned);
    minute = 0;
  } else {
    return null;
  }

  if (!Number.isInteger(hour) || hour < 0 || hour > 23) return null;
  if (!Number.isInteger(minute) || minute < 0 || minute > 59) return null;

  return {
    hour,
    minute,
    normalized: `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`,
  };
}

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
  hasSavedMemory?: boolean;
  loading: boolean;
  initialTab?: BirthStudioTab;
  isUnlimitedProfiles?: boolean;
  maxProfilesCap?: number;
  onUpgradeClick?: () => void;
}) {
  const [studioTab, setStudioTab] = useState<BirthStudioTab>(initialTab);
  const [timeMode, setTimeMode] = useState<"exact" | "shichen">("exact");
  const [profileFilterTag, setProfileFilterTag] = useState<ProfileCategoryTag | "全部">("全部");
  const [profileSort, setProfileSort] = useState<"pinned" | "recent" | "name">("pinned");
  const [profileQuery, setProfileQuery] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const [manualDateInput, setManualDateInput] = useState("");
  const [manualDateError, setManualDateError] = useState<string | null>(null);
  const [manualTimeInput, setManualTimeInput] = useState("");
  const [manualTimeError, setManualTimeError] = useState<string | null>(null);
  const [showDateDropdowns, setShowDateDropdowns] = useState(false);
  const [showTimeDropdowns, setShowTimeDropdowns] = useState(false);
  const nativeDateRef = useRef<HTMLInputElement | null>(null);
  const nativeTimeRef = useRef<HTMLInputElement | null>(null);
  const [quickEditId, setQuickEditId] = useState<string | null>(null);
  const [quickEditName, setQuickEditName] = useState("");
  const [quickEditDate, setQuickEditDate] = useState("");
  const [quickEditTime, setQuickEditTime] = useState("");
  const [quickEditUnknownTime, setQuickEditUnknownTime] = useState(false);
  const [quickEditError, setQuickEditError] = useState<string | null>(null);
  const importInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setStudioTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (!confirmDeleteId) return;
    const t = window.setTimeout(() => setConfirmDeleteId(null), 4000);
    return () => window.clearTimeout(t);
  }, [confirmDeleteId]);

  useEffect(() => {
    if (!confirmClearAll) return;
    const t = window.setTimeout(() => setConfirmClearAll(false), 5000);
    return () => window.clearTimeout(t);
  }, [confirmClearAll]);

  const maxDay = daysInMonth(state.year, state.month, state.calendarType);
  const safeDay = Math.min(state.day, maxDay);
  const selectedCity = CITY_PRESETS[state.cityIdx] || CITY_PRESETS[0];
  const activeShichenIdx = getShichenIndex(state.hour);
  const currentDateStr = `${state.year}-${String(state.month).padStart(2, "0")}-${String(safeDay).padStart(2, "0")}`;
  const currentTimeStr = `${String(state.hour).padStart(2, "0")}:${String(state.minute).padStart(2, "0")}`;

  useEffect(() => {
    setManualDateInput(currentDateStr);
    setManualDateError(null);
  }, [currentDateStr]);

  useEffect(() => {
    setManualTimeInput(currentTimeStr);
    setManualTimeError(null);
  }, [currentTimeStr]);

  const applyManualDateText = (raw: string) => {
    const parsed = parseManualBirthDate(raw, state.calendarType);
    if (!parsed) {
      setManualDateError("請輸入 1926–2026 有效日期（例：1992-08-18、19920818 或 民81/8/18）");
      return;
    }
    setManualDateError(null);
    setManualDateInput(parsed.normalized);
    onChange({ year: parsed.year, month: parsed.month, day: parsed.day });
  };

  const applyManualTimeText = (raw: string) => {
    const parsed = parseManualBirthTime(raw);
    if (!parsed) {
      setManualTimeError("請輸入有效時間（例：09:30、0930 或 21:45）");
      return;
    }
    setManualTimeError(null);
    setManualTimeInput(parsed.normalized);
    onChange({ hour: parsed.hour, minute: parsed.minute, unknownTime: false });
  };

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
    const parsedDate = parseManualBirthDate(quickEditDate, cal);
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

  const vaultStats = studioTab === "vault" ? getVaultStats() : null;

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

  const handleExportVault = () => {
    const snap = exportMingliVault();
    triggerFileDownload(
      `mingli-memory-backup-${new Date().toISOString().slice(0, 10)}.json`,
      JSON.stringify(snap, null, 2),
      "application/json;charset=utf-8"
    );
    toast.success(`已匯出本機記憶備份（含校驗碼 ${snap.checksum}）`);
  };

  const handleExportJournal = async () => {
    const md = await exportDivinationJournalMarkdown();
    triggerFileDownload(
      `mingli-divination-journal-${new Date().toISOString().slice(0, 10)}.md`,
      md,
      "text/markdown;charset=utf-8"
    );
    toast.success("已匯出個人占卜覺察日誌（Markdown）");
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const text = await file.text();
    const res = importMingliVault(text, "merge");
    if (res.ok) {
      toast.success(res.message);
      onVaultImported?.();
    } else {
      toast.error(res.message);
    }
  };

  const handleYearOrMonthChange = (nextYear: number, nextMonth: number, nextCal = state.calendarType) => {
    const cap = daysInMonth(nextYear, nextMonth, nextCal);
    onChange({
      year: nextYear,
      month: nextMonth,
      calendarType: nextCal,
      day: Math.min(state.day, cap),
    });
  };

  const monogramChar = (state.name.trim() || "緣").slice(0, 1);
  const currentYearNow = new Date().getFullYear();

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
              className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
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
                    <span className="tag-slip text-[10px]">
                      {state.gender === "male" ? "乾造・男" : "坤造・女"}
                    </span>
                    <span className={`tag-slip text-[10px] ${PROFILE_TAG_PILL[state.profileTag || "本人"]}`}>
                      {state.profileTag || "本人"}
                    </span>
                    {matchingSavedProfile ? (
                      <span className="tag-slip pill-jade text-[10px]">
                        <BookmarkCheck className="w-3 h-3" />
                        已收錄
                      </span>
                    ) : (
                      <span className="tag-slip pill-gold text-[10px]">新命造草稿</span>
                    )}
                  </div>
                  <div className="text-[11px] font-mono text-[var(--text-muted)] mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span>
                      {state.calendarType === "lunar" ? `農曆${state.isLeapMonth ? "(閏)" : ""}` : "陽曆"}{" "}
                      {currentDateStr}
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
                    <span className="tone-gold font-bold">{state.targetYear} 流年</span>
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

            {/* Step 01: Identity, Gender & Relationship Tag */}
            <section className="studio-step-card rounded-2xl p-3.5 sm:p-4 space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg pill-gold font-mono text-[11px] font-bold flex items-center justify-center">
                    01
                  </span>
                  <h4 className="text-xs sm:text-[13px] font-bold flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 tone-gold" />
                    基本身份與關係分類
                  </h4>
                </div>
                {hasSavedMemory && (
                  <span className="text-[10.5px] px-2 py-0.5 rounded-full pill-jade font-semibold inline-flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" />
                    100% 本機自動記憶
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                <div className="sm:col-span-4 space-y-1">
                  <label className="text-[11px] font-semibold text-[var(--text-muted)] flex items-center justify-between">
                    <span>姓名 / 常用本名</span>
                    <span className="text-[10px]">五格姓名學連動</span>
                  </label>
                  <input
                    type="text"
                    placeholder="例如：陳宇軒、林雅婷"
                    value={state.name}
                    onChange={(e) => onChange({ name: e.target.value })}
                    className="w-full rounded-xl px-3.5 py-2.5 text-sm mingli-field"
                  />
                </div>

                <div className="sm:col-span-4 space-y-1">
                  <label className="text-[11px] font-semibold text-[var(--text-muted)] flex items-center justify-between">
                    <span>曾用名 / 英文名（選填）</span>
                    <span className="text-[10px]">稱呼氣場參考</span>
                  </label>
                  <input
                    type="text"
                    placeholder="選填（例：Leo、小軒）"
                    value={state.formerName}
                    onChange={(e) => onChange({ formerName: e.target.value })}
                    className="w-full rounded-xl px-3.5 py-2.5 text-sm mingli-field"
                  />
                </div>

                <div className="sm:col-span-4 space-y-1">
                  <label className="text-[11px] font-semibold text-[var(--text-muted)] block">
                    性別（決定大運順逆）
                  </label>
                  <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl segmented-track">
                    {(
                      [
                        ["male", "男命 · 乾造"],
                        ["female", "女命 · 坤造"],
                      ] as const
                    ).map(([g, label]) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => onChange({ gender: g })}
                        className={`py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          state.gender === g
                            ? g === "male"
                              ? "pill-indigo "
                              : "pill-cinnabar "
                            : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center pt-0.5">
                <div className="sm:col-span-7 flex flex-wrap items-center gap-1.5 text-[11px]">
                  <span className="text-[var(--text-muted)] font-semibold mr-0.5">關係標籤：</span>
                  {PROFILE_CATEGORY_TAGS.map((tag) => {
                    const active = (state.profileTag || "本人") === tag;
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => onChange({ profileTag: tag })}
                        className={`px-2.5 py-1 rounded-lg font-bold cursor-pointer transition-all ${
                          active
                            ? PROFILE_TAG_PILL[tag]
                            : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
                <div className="sm:col-span-5">
                  <input
                    type="text"
                    maxLength={40}
                    placeholder="簡短備註（選填，例：2026 轉職諮詢）"
                    value={state.note || ""}
                    onChange={(e) => onChange({ note: e.target.value })}
                    className="w-full rounded-xl px-3 py-1.5 text-xs mingli-field"
                  />
                </div>
              </div>
            </section>

            {/* Step 02: Birth Date & Calendar */}
            <section className="studio-step-card rounded-2xl p-3.5 sm:p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg pill-gold font-mono text-[11px] font-bold flex items-center justify-center">
                    02
                  </span>
                  <h4 className="text-xs sm:text-[13px] font-bold flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 tone-gold" />
                    出生日期與曆法（自動民國對照）
                  </h4>
                </div>

                <div className="flex items-center gap-2">
                  <div className="inline-flex rounded-xl p-0.5 segmented-track text-xs">
                    <button
                      type="button"
                      onClick={() => handleYearOrMonthChange(state.year, state.month, "solar")}
                      className={`px-3 py-1 rounded-lg font-bold cursor-pointer transition-all ${
                        state.calendarType === "solar"
                          ? "btn-imperial"
                          : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      陽曆（國曆）
                    </button>
                    <button
                      type="button"
                      onClick={() => handleYearOrMonthChange(state.year, state.month, "lunar")}
                      className={`px-3 py-1 rounded-lg font-bold cursor-pointer transition-all ${
                        state.calendarType === "lunar"
                          ? "btn-imperial"
                          : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      農曆（陰曆）
                    </button>
                  </div>

                  {state.calendarType === "lunar" && (
                    <label className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg surface-elevated cursor-pointer font-semibold">
                      <input
                        type="checkbox"
                        checked={state.isLeapMonth}
                        onChange={(e) => onChange({ isLeapMonth: e.target.checked })}
                        className="accent-[var(--accent-gold)]"
                      />
                      <span>閏月</span>
                    </label>
                  )}
                </div>
              </div>

              {/* Unified Birth Date Combo Field: Direct Keyboard Typing + Integrated Picker in ONE Field */}
              <div className="space-y-2">
                <div
                  className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 mingli-field transition-all ${
                    manualDateError ? "border-[var(--accent-cinnabar)]" : ""
                  }`}
                >
                  <input
                    type="text"
                    inputMode="text"
                    value={manualDateInput}
                    onChange={(e) => {
                      const val = e.target.value;
                      setManualDateInput(val);
                      setManualDateError(null);
                      const parsed = parseManualBirthDate(val, state.calendarType);
                      if (parsed && (val.length >= 8 || /[-/.]/.test(val))) {
                        onChange({ year: parsed.year, month: parsed.month, day: parsed.day });
                      }
                    }}
                    onBlur={() => applyManualDateText(manualDateInput)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        applyManualDateText(manualDateInput);
                      }
                    }}
                    placeholder="輸入 1992-08-18、19920818 或 民81/8/18"
                    aria-label="出生日期（可手動輸入或點右側日曆選取）"
                    className="flex-1 min-w-0 bg-transparent py-1 text-sm font-mono font-bold text-[var(--text-main)] focus:outline-none"
                  />

                  {/* Live ROC / Lunar Reference Tag */}
                  <span className="hidden xs:inline-flex items-center px-2 py-0.5 rounded-md surface-card border border-[var(--border-subtle)] text-[10.5px] font-semibold tone-gold shrink-0">
                    {state.calendarType === "lunar"
                      ? `${state.isLeapMonth ? "閏" : ""}${LUNAR_MONTH_NAMES[state.month - 1]}${safeDay}日`
                      : `民${state.year - 1911}年`}
                  </span>

                  {/* Integrated Native Calendar Picker Icon (Solar Mode) */}
                  {state.calendarType === "solar" && (
                    <div className="relative shrink-0">
                      <input
                        ref={nativeDateRef}
                        type="date"
                        min="1926-01-01"
                        max="2026-12-31"
                        value={currentDateStr}
                        onChange={(e) => {
                          if (e.target.value) applyManualDateText(e.target.value);
                        }}
                        aria-label="開啟日曆選取出生日期"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                      />
                      <button
                        type="button"
                        tabIndex={-1}
                        onClick={() => {
                          try {
                            nativeDateRef.current?.showPicker?.();
                          } catch {
                            nativeDateRef.current?.focus();
                          }
                        }}
                        className="w-8 h-8 rounded-lg surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] flex items-center justify-center text-[var(--text-secondary)] hover:tone-brand transition-colors cursor-pointer"
                        title="點選日曆快速挑選"
                      >
                        <Calendar className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {/* Optional Year/Month/Day Fine-Selector Toggle */}
                  <button
                    type="button"
                    onClick={() => setShowDateDropdowns((v) => !v)}
                    aria-expanded={showDateDropdowns || state.calendarType === "lunar"}
                    className={`h-8 px-2 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors shrink-0 ${
                      showDateDropdowns || state.calendarType === "lunar"
                        ? "pill-brand border-[var(--accent-brand)]/40"
                        : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                    title="展開／收合年月日選單"
                  >
                    <span>細選</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform ${
                        showDateDropdowns || state.calendarType === "lunar" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>

                {manualDateError ? (
                  <p className="text-[11px] tone-cinnabar font-medium px-0.5">{manualDateError}</p>
                ) : (
                  <p className="text-[10.5px] text-[var(--text-muted)] px-0.5">
                    同欄支援鍵盤直打（如 <span className="font-mono">19920818</span>、<span className="font-mono">民81/8/18</span>）或點右側日曆／細選挑日。
                  </p>
                )}

                {/* Collapsible Year / Month / Day Selectors (Auto-open for Lunar, On-Demand for Solar) */}
                {(showDateDropdowns || state.calendarType === "lunar") && (
                  <div className="grid grid-cols-3 gap-2 pt-1 animate-modal-fade">
                    <div className="space-y-1">
                      <label className="text-[10.5px] font-semibold text-[var(--text-muted)]">
                        {state.calendarType === "lunar" ? "農曆年份" : "西元 / 民國年"}
                      </label>
                      <select
                        value={state.year}
                        onChange={(e) => handleYearOrMonthChange(Number(e.target.value), state.month)}
                        className="w-full rounded-xl px-2.5 py-2 text-xs sm:text-sm font-semibold mingli-field"
                      >
                        {YEARS.map((y) => (
                          <option key={y} value={y}>
                            {y}年 {y >= 1912 ? `(民${y - 1911})` : ""}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10.5px] font-semibold text-[var(--text-muted)]">
                        {state.calendarType === "lunar" ? "農曆月份" : "月份"}
                      </label>
                      <select
                        value={state.month}
                        onChange={(e) => handleYearOrMonthChange(state.year, Number(e.target.value))}
                        className="w-full rounded-xl px-2.5 py-2 text-xs sm:text-sm font-semibold mingli-field"
                      >
                        {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                          <option key={m} value={m}>
                            {state.calendarType === "lunar"
                              ? `${state.isLeapMonth ? "閏" : ""}${LUNAR_MONTH_NAMES[m - 1]}`
                              : `${m} 月`}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10.5px] font-semibold text-[var(--text-muted)]">
                        {state.calendarType === "lunar" ? "農曆日" : "日期"}
                      </label>
                      <select
                        value={safeDay}
                        onChange={(e) => onChange({ day: Number(e.target.value) })}
                        className="w-full rounded-xl px-2.5 py-2 text-xs sm:text-sm font-semibold mingli-field"
                      >
                        {Array.from({ length: maxDay }, (_, i) => i + 1).map((d) => (
                          <option key={d} value={d}>
                            {state.calendarType === "lunar"
                              ? `初${d <= 10 ? ["一", "二", "三", "四", "五", "六", "七", "八", "九", "十"][d - 1] : d}`
                              : `${d} 日`}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                {/* Decade Quick Jump Chips */}
                <div className="flex items-center gap-1.5 overflow-x-auto pt-0.5 pb-0.5 no-scrollbar text-[11px]">
                  <span className="text-[var(--text-muted)] shrink-0 font-semibold">年代快跳：</span>
                  {[1965, 1975, 1985, 1990, 1995, 2000, 2005].map((y) => (
                    <button
                      key={y}
                      type="button"
                      onClick={() => handleYearOrMonthChange(y, state.month)}
                      className={`px-2.5 py-0.5 rounded-full shrink-0 cursor-pointer transition-colors ${
                        Math.abs(state.year - y) <= 2
                          ? "pill-gold font-bold"
                          : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      {y}（民{y - 1911}）
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Step 03: Birth Time & Birth City (True Solar Time) */}
            <section className="studio-step-card rounded-2xl p-3.5 sm:p-4 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg pill-gold font-mono text-[11px] font-bold flex items-center justify-center">
                    03
                  </span>
                  <h4 className="text-xs sm:text-[13px] font-bold flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 tone-gold" />
                    出生時辰與出生地（真太陽時精算）
                  </h4>
                </div>

                <div className="flex items-center gap-2">
                  <div className="inline-flex rounded-xl p-0.5 segmented-track text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        onChange({ unknownTime: false });
                        setTimeMode("exact");
                      }}
                      className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer transition-all ${
                        !state.unknownTime && timeMode === "exact"
                          ? "btn-imperial"
                          : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      精確時分
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onChange({ unknownTime: false });
                        setTimeMode("shichen");
                      }}
                      className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer transition-all ${
                        !state.unknownTime && timeMode === "shichen"
                          ? "btn-imperial"
                          : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      十二時辰
                    </button>
                    <button
                      type="button"
                      onClick={() => onChange({ unknownTime: !state.unknownTime })}
                      className={`px-2.5 py-1 rounded-lg font-semibold cursor-pointer transition-all ${
                        state.unknownTime
                          ? "pill-ochre font-bold"
                          : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      不確定
                    </button>
                  </div>
                </div>
              </div>

              {state.unknownTime ? (
                <div className="editorial-callout callout-gold text-xs leading-relaxed">
                  <HelpCircle className="w-3.5 h-3.5 inline mr-1 -mt-0.5 tone-gold" />
                  不確定確切出生時辰也沒關係！系統將以午時 (12:00) 推演並自動降權時辰敏感項目，重點呈現<strong>八字三柱、日主強弱、五行喜用與姓名補益</strong>。
                </div>
              ) : timeMode === "exact" ? (
                <div className="space-y-2">
                  {/* Unified Birth Time Combo Field + Live Shichen Conversion */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-stretch">
                    <div className="sm:col-span-7 space-y-1">
                      <div
                        className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 mingli-field transition-all ${
                          manualTimeError ? "border-[var(--accent-cinnabar)]" : ""
                        }`}
                      >
                        <input
                          type="text"
                          inputMode="numeric"
                          value={manualTimeInput}
                          onChange={(e) => {
                            const val = e.target.value;
                            setManualTimeInput(val);
                            setManualTimeError(null);
                            const parsed = parseManualBirthTime(val);
                            if (parsed && (val.includes(":") || val.length === 4)) {
                              onChange({ hour: parsed.hour, minute: parsed.minute, unknownTime: false });
                            }
                          }}
                          onBlur={() => applyManualTimeText(manualTimeInput)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              applyManualTimeText(manualTimeInput);
                            }
                          }}
                          placeholder="輸入 09:30 或 0930"
                          aria-label="出生時間（可手動輸入或點右側時鐘選取）"
                          className="flex-1 min-w-0 bg-transparent py-1 text-sm font-mono font-bold text-[var(--text-main)] focus:outline-none"
                        />

                        {/* Integrated Native Time Picker Icon */}
                        <div className="relative shrink-0">
                          <input
                            ref={nativeTimeRef}
                            type="time"
                            value={currentTimeStr}
                            onChange={(e) => {
                              if (e.target.value) applyManualTimeText(e.target.value);
                            }}
                            aria-label="開啟時間選取器"
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                          />
                          <button
                            type="button"
                            tabIndex={-1}
                            onClick={() => {
                              try {
                                nativeTimeRef.current?.showPicker?.();
                              } catch {
                                nativeTimeRef.current?.focus();
                              }
                            }}
                            className="w-8 h-8 rounded-lg surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-brand)] flex items-center justify-center text-[var(--text-secondary)] hover:tone-brand transition-colors cursor-pointer"
                            title="點選時間轉盤快速挑選"
                          >
                            <Clock className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Optional Hour/Minute Fine-Selector Toggle */}
                        <button
                          type="button"
                          onClick={() => setShowTimeDropdowns((v) => !v)}
                          aria-expanded={showTimeDropdowns}
                          className={`h-8 px-2 rounded-lg border text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors shrink-0 ${
                            showTimeDropdowns
                              ? "pill-brand border-[var(--accent-brand)]/40"
                              : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                          }`}
                          title="展開／收合時分選單"
                        >
                          <span>細選</span>
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform ${
                              showTimeDropdowns ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                      </div>
                      {manualTimeError && (
                        <p className="text-[11px] tone-cinnabar font-medium px-0.5">{manualTimeError}</p>
                      )}
                    </div>

                    <div className="sm:col-span-5 surface-elevated rounded-xl px-3.5 py-2 flex flex-col justify-center text-xs">
                      <span className="text-[10.5px] text-[var(--text-muted)]">對應傳統時辰（經度校正前）</span>
                      <span className="font-bold tone-gold mt-0.5">
                        {SHICHEN_BUTTONS[activeShichenIdx]?.label}（{SHICHEN_BUTTONS[activeShichenIdx]?.range}:00）
                      </span>
                    </div>
                  </div>

                  {/* Optional Collapsible Hour & Minute Dropdowns */}
                  {showTimeDropdowns && (
                    <div className="grid grid-cols-2 gap-2 pt-0.5 animate-modal-fade">
                      <div className="space-y-1">
                        <label className="text-[10.5px] font-semibold text-[var(--text-muted)]">出生小時</label>
                        <select
                          value={state.hour}
                          onChange={(e) => onChange({ hour: Number(e.target.value) })}
                          className="w-full rounded-xl px-3 py-2 text-xs sm:text-sm font-mono font-semibold mingli-field"
                        >
                          {Array.from({ length: 24 }, (_, h) => (
                            <option key={h} value={h}>
                              {String(h).padStart(2, "0")} 時
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10.5px] font-semibold text-[var(--text-muted)]">出生分鐘</label>
                        <select
                          value={state.minute}
                          onChange={(e) => onChange({ minute: Number(e.target.value) })}
                          className="w-full rounded-xl px-3 py-2 text-xs sm:text-sm font-mono font-semibold mingli-field"
                        >
                          {Array.from({ length: 60 }, (_, m) => (
                            <option key={m} value={m}>
                              {String(m).padStart(2, "0")} 分
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
                  {SHICHEN_BUTTONS.map((sc, idx) => (
                    <button
                      key={sc.label}
                      type="button"
                      onClick={() => onChange({ hour: sc.hour, minute: sc.minute })}
                      className={`py-2 px-1.5 rounded-xl text-center border transition-all cursor-pointer ${
                        activeShichenIdx === idx
                          ? "pill-gold font-bold"
                          : "surface-elevated border-transparent text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      <div className="text-xs font-bold">{sc.label}</div>
                      <div className="text-[10px] font-mono opacity-80">{sc.range}</div>
                    </button>
                  ))}
                </div>
              )}

              {/* Birth City with 1-Tap Hot Cities + Full 42-City Selector */}
              <div className="pt-2 border-t border-[var(--border-subtle)]/70 space-y-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <label className="text-[11px] font-semibold text-[var(--text-muted)] flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 tone-gold" />
                    出生地（自動校準經度真太陽時與歷史夏令時）
                  </label>
                  <span className="text-[10px] font-mono text-[var(--text-muted)]">
                    UTC{selectedCity.timezoneOffset >= 0 ? `+${selectedCity.timezoneOffset}` : selectedCity.timezoneOffset} · {selectedCity.longitude}°
                  </span>
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar text-[11px]">
                  {hotCityItems.map((hc) => (
                    <button
                      key={hc.label}
                      type="button"
                      onClick={() => onChange({ cityIdx: hc.idx })}
                      className={`px-2.5 py-1 rounded-full shrink-0 cursor-pointer transition-colors ${
                        state.cityIdx === hc.idx
                          ? "pill-indigo font-bold"
                          : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      {hc.label}
                    </button>
                  ))}
                </div>

                <select
                  value={state.cityIdx}
                  onChange={(e) => onChange({ cityIdx: Number(e.target.value) })}
                  className="w-full rounded-xl px-3 py-2.5 text-sm font-medium mingli-field"
                >
                  {CITY_PRESETS.map((c, idx) => (
                    <option key={c.name} value={idx}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </section>

            {/* Step 04: Target Annual Luck Focus */}
            <section className="studio-step-card rounded-2xl p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg pill-gold font-mono text-[11px] font-bold flex items-center justify-center">
                  04
                </span>
                <div>
                  <h4 className="text-xs sm:text-[13px] font-bold">推算流年焦點</h4>
                  <p className="text-[10.5px] text-[var(--text-muted)]">決定流年八字、紫微流年與十脈年度重點</p>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <div className="flex items-center gap-1 text-[11px]">
                  {[currentYearNow - 1, currentYearNow, currentYearNow + 1].map((yr) => (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => onChange({ targetYear: yr })}
                      className={`px-2.5 py-1 rounded-lg font-mono font-bold cursor-pointer ${
                        state.targetYear === yr
                          ? "pill-cinnabar"
                          : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                      }`}
                    >
                      {yr}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onChange({ targetYear: Math.max(1950, state.targetYear - 1) })}
                    className="w-9 h-9 rounded-xl surface-elevated hover:border-[var(--border-strong)] font-bold cursor-pointer"
                    aria-label="減少流年"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    min={1950}
                    max={2080}
                    value={state.targetYear}
                    onChange={(e) => onChange({ targetYear: Number(e.target.value) || currentYearNow })}
                    className="w-20 text-center rounded-xl px-2 py-1.5 text-sm mingli-field font-mono font-bold"
                  />
                  <button
                    type="button"
                    onClick={() => onChange({ targetYear: Math.min(2080, state.targetYear + 1) })}
                    className="w-9 h-9 rounded-xl surface-elevated hover:border-[var(--border-strong)] font-bold cursor-pointer"
                    aria-label="增加流年"
                  >
                    +
                  </button>
                </div>
              </div>
            </section>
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
                <span className="tag-slip pill-jade text-[10.5px]">
                  <Crown className="w-3 h-3" />
                  尊榮無限收藏（{savedProfiles.length} 組）
                </span>
              ) : (
                <span className="tag-slip pill-gold text-[10.5px]">
                  免費額度 {savedProfiles.length} / {maxProfilesCap} 組
                </span>
              )}
              {!isUnlimitedProfiles && onUpgradeClick && savedProfiles.length >= maxProfilesCap && (
                <button
                  type="button"
                  onClick={onUpgradeClick}
                  className="text-[10.5px] font-bold tone-cinnabar hover:underline cursor-pointer"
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
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center font-serif-editorial font-bold text-base shrink-0 ${
                            p.gender === "male" ? "monogram-seal-male" : "monogram-seal-female"
                          }`}
                        >
                          {p.name.slice(0, 1) || "緣"}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-serif-editorial font-bold text-sm truncate">
                              {p.name}
                            </span>
                            <span className="text-[10px] text-[var(--text-muted)] font-semibold">
                              {p.gender === "male" ? "乾造" : "坤造"}
                            </span>
                            {isCurrent && (
                              <span className="text-[10.5px] px-1.5 py-0.2 rounded-full pill-cinnabar font-bold inline-flex items-center gap-0.5">
                                <Check className="w-2.5 h-2.5" />
                                檢視中
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                            <button
                              type="button"
                              onClick={() => handleCycleTag(p)}
                              title={onUpdateProfile ? "點擊快速切換關係分類" : undefined}
                              className={`text-[10px] px-2 py-0.2 rounded-md font-bold ${PROFILE_TAG_PILL[pTag]} ${
                                onUpdateProfile ? "cursor-pointer hover:opacity-85" : ""
                              }`}
                            >
                              {pTag}
                            </button>
                            <span className="text-[10.5px] font-mono text-[var(--text-muted)]">
                              {formatShortCity(p.cityIdx)}
                            </span>
                            {p.updatedAt && (
                              <span className="text-[10px] font-mono text-[var(--text-muted)]/75">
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
                              ? "pill-cinnabar"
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
                      <div className="surface-elevated rounded-xl p-2.5 space-y-2 border border-[var(--accent-gold)]/55 text-[11px]">
                        <div className="flex items-center justify-between">
                          <span className="font-bold tone-gold">手動快改生辰</span>
                          <span className="text-[10px] text-[var(--text-muted)]">
                            {p.calendarType === "lunar" ? "農曆" : "陽曆"}
                          </span>
                        </div>
                        <input
                          type="text"
                          value={quickEditName}
                          onChange={(e) => setQuickEditName(e.target.value)}
                          placeholder="姓名或稱謂"
                          className="w-full rounded-lg px-2 py-1.5 text-xs font-semibold mingli-field"
                        />
                        <div className="grid grid-cols-2 gap-1.5">
                          <div className="relative flex items-center rounded-lg mingli-field pr-1">
                            <input
                              type="text"
                              value={quickEditDate}
                              onChange={(e) => {
                                setQuickEditDate(e.target.value);
                                setQuickEditError(null);
                              }}
                              placeholder="1992-08-18 / 民81/8/18"
                              aria-label="快改生日"
                              className="w-full min-w-0 bg-transparent px-2 py-1.5 text-xs font-mono focus:outline-none"
                            />
                            {(p.calendarType || "solar") === "solar" && (
                              <div className="relative w-6 h-6 shrink-0 flex items-center justify-center text-[var(--text-muted)] hover:tone-brand">
                                <input
                                  type="date"
                                  min="1926-01-01"
                                  max="2026-12-31"
                                  value={parseManualBirthDate(quickEditDate, "solar")?.normalized || p.date}
                                  onChange={(e) => {
                                    if (e.target.value) {
                                      setQuickEditDate(e.target.value);
                                      setQuickEditError(null);
                                    }
                                  }}
                                  aria-label="日曆快選生日"
                                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                />
                                <Calendar className="w-3.5 h-3.5" />
                              </div>
                            )}
                          </div>
                          <div className={`relative flex items-center rounded-lg mingli-field pr-1 ${quickEditUnknownTime ? "opacity-45" : ""}`}>
                            <input
                              type="text"
                              disabled={quickEditUnknownTime}
                              value={quickEditTime}
                              onChange={(e) => {
                                setQuickEditTime(e.target.value);
                                setQuickEditError(null);
                              }}
                              placeholder="09:30 或 0930"
                              aria-label="快改出生時間"
                              className="w-full min-w-0 bg-transparent px-2 py-1.5 text-xs font-mono focus:outline-none"
                            />
                            {!quickEditUnknownTime && (
                              <div className="relative w-6 h-6 shrink-0 flex items-center justify-center text-[var(--text-muted)] hover:tone-brand">
                                <input
                                  type="time"
                                  value={parseManualBirthTime(quickEditTime)?.normalized || p.time || "12:00"}
                                  onChange={(e) => {
                                    if (e.target.value) {
                                      setQuickEditTime(e.target.value);
                                      setQuickEditError(null);
                                    }
                                  }}
                                  aria-label="時鐘快選出生時間"
                                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                />
                                <Clock className="w-3.5 h-3.5" />
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <label className="inline-flex items-center gap-1.5 text-[10.5px] text-[var(--text-muted)] cursor-pointer">
                            <input
                              type="checkbox"
                              checked={quickEditUnknownTime}
                              onChange={(e) => setQuickEditUnknownTime(e.target.checked)}
                              className="accent-[var(--accent-gold)]"
                            />
                            時辰待定
                          </label>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setQuickEditId(null);
                                setQuickEditError(null);
                              }}
                              className="px-2 py-1 rounded-lg surface-card text-[10.5px] font-semibold text-[var(--text-muted)] cursor-pointer"
                            >
                              取消
                            </button>
                            <button
                              type="button"
                              onClick={() => saveQuickEditProfile(p, isCurrent)}
                              className="px-2.5 py-1 rounded-lg btn-imperial text-[10.5px] font-bold cursor-pointer"
                            >
                              儲存
                            </button>
                          </div>
                        </div>
                        {quickEditError && (
                          <p className="text-[10px] tone-cinnabar font-medium">{quickEditError}</p>
                        )}
                      </div>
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
                                className="px-1.5 py-0.5 rounded-md surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-[10px] font-sans font-semibold tone-gold cursor-pointer"
                                title="直接在卡片手動修改生日與出生時間"
                              >
                                快改
                              </button>
                            )}
                          </div>
                        </div>
                        {p.note && (
                          <div className="text-[10.5px] tone-gold truncate">✎ {p.note}</div>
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
                          className="px-2 py-1.5 rounded-xl pill-cinnabar text-[10.5px] font-bold cursor-pointer shrink-0"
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
        <div className="px-4 sm:px-5 py-4 space-y-4 text-xs">
          <div className="antique-frame rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div>
                <h4 className="font-serif-editorial font-bold text-sm flex items-center gap-1.5 tone-jade">
                  <ShieldCheck className="w-4 h-4" />
                  本機零雲端隱私金庫（IndexedDB + 校驗碼保護）
                </h4>
                <p className="text-[11px] text-[var(--text-muted)] mt-0.5 leading-relaxed">
                  所有生辰命造、論命筆記與占卜紀錄均 100% 留存於你的瀏覽器裝置，絕不上傳伺服器。
                </p>
              </div>
              {vaultStats && (
                <span className="tag-metric pill-gold">{vaultStats.totalKB} KB</span>
              )}
            </div>

            {vaultStats && (
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center">
                {[
                  ["命造檔案", `${vaultStats.savedProfiles} 組`],
                  ["塔羅紀錄", `${vaultStats.tarotRecords} 筆`],
                  ["盧恩紀錄", `${vaultStats.runesRecords} 筆`],
                  ["六爻紀錄", `${vaultStats.liuyaoRecords} 筆`],
                  ["問事對話", `${vaultStats.consultRecords} 則`],
                  ["本機容量", `${vaultStats.totalKB} KB`],
                ].map(([lbl, val]) => (
                  <div key={lbl} className="surface-elevated rounded-xl px-2 py-2 border border-[var(--border-subtle)]/70">
                    <div className="text-[10px] text-[var(--text-muted)]">{lbl}</div>
                    <div className="font-mono font-bold text-[12px] tone-gold mt-0.5">{val}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Transfer & Export Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={handleExportVault}
              className="studio-step-card rounded-2xl p-3.5 text-left space-y-1.5 hover:border-[var(--accent-jade)] cursor-pointer transition-colors"
            >
              <div className="w-8 h-8 rounded-xl pill-jade flex items-center justify-center">
                <Download className="w-4 h-4" />
              </div>
              <div className="font-bold text-xs">匯出完整備份 (.json)</div>
              <p className="text-[10.5px] text-[var(--text-muted)] leading-relaxed">
                打包所有收藏命造、備註與占卜紀錄，附 FNV-1a 完整性校驗碼。
              </p>
            </button>

            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              className="studio-step-card rounded-2xl p-3.5 text-left space-y-1.5 hover:border-[var(--accent-cyan)] cursor-pointer transition-colors"
            >
              <div className="w-8 h-8 rounded-xl pill-indigo flex items-center justify-center">
                <Upload className="w-4 h-4" />
              </div>
              <div className="font-bold text-xs">跨裝置合併匯入</div>
              <p className="text-[10.5px] text-[var(--text-muted)] leading-relaxed">
                選擇先前匯出的 `.json` 備份檔，安全合併還原至本機。
              </p>
            </button>

            <button
              type="button"
              onClick={handleExportJournal}
              className="studio-step-card rounded-2xl p-3.5 text-left space-y-1.5 hover:border-[var(--accent-gold)] cursor-pointer transition-colors"
            >
              <div className="w-8 h-8 rounded-xl pill-gold flex items-center justify-center">
                <FileText className="w-4 h-4" />
              </div>
              <div className="font-bold text-xs">匯出覺察日誌 (.md)</div>
              <p className="text-[10.5px] text-[var(--text-muted)] leading-relaxed">
                將塔羅、盧恩、六爻與問事紀錄整理為 Markdown 收藏於 Notion。
              </p>
            </button>
          </div>

          <input
            ref={importInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
          />

          {/* Safe 2-Step Danger Zone */}
          {hasSavedMemory && onClearMemory && (
            <div className="rounded-2xl p-3.5 border border-[var(--accent-cinnabar)]/28 bg-[var(--accent-cinnabar-bg)] flex flex-wrap items-center justify-between gap-2.5">
              <div>
                <div className="font-bold tone-cinnabar text-xs">重設並清除本機所有記憶</div>
                <p className="text-[10.5px] text-[var(--text-muted)] mt-0.5">
                  將清空此瀏覽器內的收藏命造與歷史紀錄（建議先匯出 JSON 備份）。
                </p>
              </div>
              {confirmClearAll ? (
                <button
                  type="button"
                  onClick={() => {
                    onClearMemory();
                    setConfirmClearAll(false);
                    setStudioTab("create");
                  }}
                  className="px-3 py-1.5 rounded-xl bg-[var(--accent-cinnabar)] text-white font-bold cursor-pointer"
                >
                  確認全部清除
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmClearAll(true)}
                  className="px-3 py-1.5 rounded-xl surface-card border border-[var(--accent-cinnabar)]/40 tone-cinnabar font-bold cursor-pointer hover:opacity-90"
                >
                  清除本機記憶
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
