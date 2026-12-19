"use client";

import React, { useEffect, useMemo, useState } from "react";
import * as Astronomy from "astronomy-engine";
import type { ElementName, TabKey, UnifiedAnalysisResponse } from "@/lib/types";
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Compass,
  Moon,
  Orbit,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Wand2,
  Wind,
} from "lucide-react";

type MoodTag = "平靜聚焦" | "靈感湧現" | "微微焦躁" | "需要蓄電";

interface DailyJournalEntry {
  dateKey: string; // YYYY-MM-DD
  mood: MoodTag;
  note: string;
  moonPhase: string;
  moonSign: string;
  updatedAt: string;
}

const JOURNAL_STORAGE_KEY = "mingli_daily_grounding_journal_v1";

const ZODIAC_ZH = [
  "牡羊座",
  "金牛座",
  "雙子座",
  "巨蟹座",
  "獅子座",
  "處女座",
  "天秤座",
  "天蠍座",
  "射手座",
  "摩羯座",
  "水瓶座",
  "雙魚座",
] as const;

const MOOD_OPTIONS: { tag: MoodTag; tone: string }[] = [
  { tag: "平靜聚焦", tone: "pill-jade" },
  { tag: "靈感湧現", tone: "pill-gold" },
  { tag: "微微焦躁", tone: "pill-cinnabar" },
  { tag: "需要蓄電", tone: "pill-indigo" },
];

const BREATH_PHASES = [
  { label: "緩緩吸氣", cue: "由鼻深吸 4 秒，讓肩膀自然下沉" },
  { label: "溫柔屏息", cue: "輕輕停留 4 秒，感受胸腔打開" },
  { label: "慢慢吐氣", cue: "勻速吐氣 4 秒，鬆開緊繃思緒" },
  { label: "靜心停留", cue: "留白 4 秒，回到當下呼吸節奏" },
] as const;

function computeLiveMoonSnapshot(date: Date) {
  const phaseDeg = ((Astronomy.MoonPhase(date) % 360) + 360) % 360;
  const illum = Astronomy.Illumination(Astronomy.Body.Moon, date);
  const illumPct = Math.round((illum.phase_fraction ?? 0.5) * 100);
  const moonEcl = Astronomy.EclipticGeoMoon(date);
  const lon = ((moonEcl.lon % 360) + 360) % 360;
  const signIdx = Math.floor(lon / 30) % 12;
  const moonSign = ZODIAC_ZH[signIdx];

  let phaseName = "眉月";
  let phaseTheme = "播下清晰念頭，從一件最小可行動作啟動";
  let journalPrompt = "今天有哪一件小事，只要跨出第一步就能讓整週順起來？";

  if (phaseDeg < 22.5 || phaseDeg >= 337.5) {
    phaseName = "新月";
    phaseTheme = "清零歸位・設定新週期意圖的最佳起點";
    journalPrompt = "這個新月週期，你最想把精力聚焦在哪一個核心目標上？";
  } else if (phaseDeg < 67.5) {
    phaseName = "眉月";
    phaseTheme = "萌芽蓄勢・收集資訊並保護剛起步的靈感";
    journalPrompt = "最近剛浮現的靈感裡，哪一個最值得你保留並溫柔推進？";
  } else if (phaseDeg < 112.5) {
    phaseName = "上弦月";
    phaseTheme = "行動破局・面對小阻力並做果斷微調";
    journalPrompt = "眼前哪個小卡點，其實只要主動溝通或刪減選項就能化解？";
  } else if (phaseDeg < 157.5) {
    phaseName = "盈凸月";
    phaseTheme = "打磨收斂・修正細節並強化交付品質";
    journalPrompt = "在成果揭曉前，哪個細節再打磨 10% 就能拉開差距？";
  } else if (phaseDeg < 202.5) {
    phaseName = "滿月";
    phaseTheme = "高光顯化・看見成果並釋放多餘情緒張力";
    journalPrompt = "這段時間已經完成的進展有哪些？哪件消耗你的事可以就此放下？";
  } else if (phaseDeg < 247.5) {
    phaseName = "虧凸月";
    phaseTheme = "分享回流・沉澱經驗並與信任的人交換觀點";
    journalPrompt = "最近學到最重要的一個體悟是什麼？你可以怎麼應用在明天？";
  } else if (phaseDeg < 292.5) {
    phaseName = "下弦月";
    phaseTheme = "斷捨清理・為重要目標騰出時間與心理空間";
    journalPrompt = "今天可以主動對哪一項低價值雜事說不，替自己留白？";
  } else {
    phaseName = "殘月";
    phaseTheme = "深層休養・降低節奏並聆聽內在直覺";
    journalPrompt = "如果今天允許自己放慢半拍，你的身心最需要什麼樣的照顧？";
  }

  return {
    phaseName,
    phaseTheme,
    journalPrompt,
    illumPct,
    moonSign,
    dateKey: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
      date.getDate()
    ).padStart(2, "0")}`,
  };
}

const ELEMENT_GROUNDING_LINE: Record<ElementName, string> = {
  木: "以伸展與長期節奏為本，今天不急著一次到位，先讓好習慣落地生根。",
  火: "把熱情收斂在最值得發光的一件事上，專注輸出比同時開多線更有力。",
  土: "先穩住作息、界線與基本盤，你的踏實感就是今天最強的定海神針。",
  金: "果斷做減法、留下真正高價值的事，清晰決斷能省下大半內耗。",
  水: "保留一點留白與觀察時間，順勢而為往往比硬碰硬更快看見破口。",
};

export function DailySkyRitualCard({
  data,
  onNavigate,
  onOpenRunes,
}: {
  data: UnifiedAnalysisResponse;
  onNavigate: (tab: TabKey) => void;
  onOpenRunes?: () => void;
}) {
  const [sky, setSky] = useState<ReturnType<typeof computeLiveMoonSnapshot> | null>(null);
  const [expanded, setExpanded] = useState<boolean>(false);

  // 60-second Box Breathing timer state (4-4-4-4)
  const [breathActive, setBreathActive] = useState(false);
  const [breathSeconds, setBreathSeconds] = useState(0);

  // Daily Grounding Journal localStorage state
  const [entries, setEntries] = useState<DailyJournalEntry[]>([]);
  const [activeMood, setActiveMood] = useState<MoodTag>("平靜聚焦");
  const [noteInput, setNoteInput] = useState("");
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    const snap = computeLiveMoonSnapshot(new Date());
    setSky(snap);
    try {
      const raw = window.localStorage.getItem(JOURNAL_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as DailyJournalEntry[];
        if (Array.isArray(parsed)) {
          setEntries(parsed);
          const todayEntry = parsed.find((e) => e.dateKey === snap.dateKey);
          if (todayEntry) {
            setActiveMood(todayEntry.mood);
            setNoteInput(todayEntry.note);
          }
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (!breathActive) return;
    const id = window.setInterval(() => {
      setBreathSeconds((prev) => {
        if (prev + 1 >= 64) {
          setBreathActive(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [breathActive]);

  const liveRetroPlanets = useMemo(() => {
    const radar = data.natalChart.liveTransits?.retrogradeRadar;
    if (!radar) return [];
    return radar.planets.filter((p) => p.isRetrograde || p.isStationary);
  }, [data.natalChart.liveTransits?.retrogradeRadar]);

  const primaryXiYong: ElementName = data.bazi.dayMaster.xiYong[0] || data.bazi.dayMaster.element;
  const groundingLine = ELEMENT_GROUNDING_LINE[primaryXiYong];

  const breathPhaseIdx = Math.floor((breathSeconds % 16) / 4);
  const breathCycleSec = (breathSeconds % 4) + 1;
  const breathProgressPct = Math.min(100, Math.round((breathSeconds / 64) * 100));

  const handleSaveJournal = () => {
    if (!sky) return;
    const cleanNote = noteInput.trim();
    const nowTime = new Date().toTimeString().slice(0, 5);
    const nextEntry: DailyJournalEntry = {
      dateKey: sky.dateKey,
      mood: activeMood,
      note: cleanNote,
      moonPhase: sky.phaseName,
      moonSign: sky.moonSign,
      updatedAt: nowTime,
    };
    const nextList = [nextEntry, ...entries.filter((e) => e.dateKey !== sky.dateKey)].slice(0, 30);
    setEntries(nextList);
    try {
      window.localStorage.setItem(JOURNAL_STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // Ignore storage errors
    }
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 2200);
  };

  const todaySaved = sky ? entries.some((e) => e.dateKey === sky.dateKey) : false;

  return (
    <section className="surface-card rounded-xl p-4 sm:p-5 border border-[var(--accent-gold)]/45 space-y-3.5">
      {/* Top Strip: Live Sky + Moon Phase + XiaoLiuRen + Expand Rituals */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="space-y-1.5 min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-serif-editorial font-bold tone-gold">
              <Moon className="w-3.5 h-3.5" />
              今日天象與定心儀軌
            </span>
            {sky && (
              <span className="text-[11px] px-2.5 py-0.5 rounded-full pill-indigo font-bold">
                即時月相：{sky.phaseName}（{sky.illumPct}%）· 月亮在{sky.moonSign}
              </span>
            )}
            <span
              className={`text-[11px] px-2.5 py-0.5 rounded-full font-bold ${
                data.dailyFortune.score >= 80
                  ? "pill-jade"
                  : data.dailyFortune.score >= 60
                  ? "pill-gold"
                  : "pill-cinnabar"
              }`}
            >
              小六壬 {data.dailyFortune.palace}（{data.dailyFortune.score}分）
            </span>
            {liveRetroPlanets.length > 0 ? (
              <span className="text-[11px] px-2 py-0.5 rounded-full pill-cinnabar font-semibold">
                天象逆行／停滯：{liveRetroPlanets.map((p) => `${p.symbol}${p.name}`).join("、")}
              </span>
            ) : (
              <span className="text-[11px] px-2 py-0.5 rounded-full surface-elevated text-[var(--text-muted)] font-semibold">
                行星順行窗口
              </span>
            )}
          </div>

          <p className="text-xs sm:text-[13px] leading-relaxed text-[var(--text-main)]/92">
            <strong className="tone-gold">今日定心語（補益喜用{primaryXiYong}）：</strong>
            {groundingLine}
            {sky ? ` ${sky.phaseTheme}。` : ""}
          </p>
        </div>

        {/* Right Controls: Daily Shortcuts + Ritual Drawer Toggle */}
        <div className="flex flex-wrap items-center gap-1.5 shrink-0 no-print">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className={`text-[11px] px-3 py-1.5 rounded-lg font-bold inline-flex items-center gap-1 cursor-pointer border transition-colors ${
              expanded
                ? "btn-imperial border-transparent"
                : "pill-gold border-[var(--accent-gold)]/50 hover:opacity-90"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{expanded ? "收合定心呼吸與手記" : todaySaved ? "檢視今日手記" : "1 分鐘定心・今日手記"}</span>
            {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>
          <button
            type="button"
            onClick={() => onNavigate("tarot")}
            className="text-[11px] px-2.5 py-1.5 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] font-semibold cursor-pointer inline-flex items-center gap-1"
          >
            <Sparkles className="w-3 h-3 tone-cinnabar" />
            每日塔羅
          </button>
          <button
            type="button"
            onClick={() => (onOpenRunes ? onOpenRunes() : onNavigate("runes"))}
            className="text-[11px] px-2.5 py-1.5 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] font-semibold cursor-pointer inline-flex items-center gap-1"
          >
            <Compass className="w-3 h-3 tone-gold" />
            盧恩神諭
          </button>
          <button
            type="button"
            onClick={() => onNavigate("natal")}
            className="text-[11px] px-2.5 py-1.5 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] font-semibold cursor-pointer inline-flex items-center gap-1"
          >
            <Orbit className="w-3 h-3 tone-indigo" />
            即時行運
          </button>
          <button
            type="button"
            onClick={() => onNavigate("bindrune")}
            className="text-[11px] px-2.5 py-1.5 rounded-lg surface-elevated border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] font-semibold cursor-pointer inline-flex items-center gap-1"
          >
            <Wand2 className="w-3 h-3 tone-jade" />
            符印鎖屏
          </button>
        </div>
      </div>

      {/* Expandable CHANI-Style Mindful Ritual Drawer: Box Breathing + Daily Journal + Mood Check-in */}
      {expanded && (
        <div className="pt-3 border-t border-[var(--border-subtle)] grid grid-cols-1 lg:grid-cols-12 gap-4 animate-tab-enter">
          {/* Left: 60-Second Box Breathing Grounding Anchor */}
          <div className="lg:col-span-5 surface-elevated rounded-xl p-3.5 sm:p-4 space-y-3 border border-[var(--border-subtle)] flex flex-col justify-between">
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-serif-editorial font-bold text-xs sm:text-sm flex items-center gap-1.5">
                  <Wind className="w-4 h-4 tone-jade" />
                  1 分鐘定心方塊呼吸（4-4-4-4）
                </span>
                <span className="text-[11px] font-mono text-[var(--text-muted)]">
                  {breathSeconds}s / 64s
                </span>
              </div>
              <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
                在閱讀流年或做重大決定前，先跟隨四拍呼吸把心神拉回當下。
              </p>
            </div>

            <div className="surface-card rounded-xl p-3.5 text-center space-y-2 border border-[var(--border-subtle)]/80">
              <div className="font-serif-editorial font-bold text-base tone-gold">
                {breathActive ? BREATH_PHASES[breathPhaseIdx].label : "準備就緒"}
                {breathActive && (
                  <span className="font-mono text-sm tone-cinnabar ml-2">{breathCycleSec}s</span>
                )}
              </div>
              <p className="text-[11.5px] text-[var(--text-muted)]">
                {breathActive
                  ? BREATH_PHASES[breathPhaseIdx].cue
                  : `配合今日【${sky?.phaseName || "當下"}】能量，進行 4 輪平穩呼吸。`}
              </p>
              <div className="h-1.5 rounded-full bg-[var(--border-subtle)] overflow-hidden">
                <div
                  className="h-full bg-[var(--accent-jade)] transition-all duration-500"
                  style={{ width: `${breathProgressPct}%` }}
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setBreathActive((v) => !v)}
                className="flex-1 py-2 px-3 rounded-lg btn-imperial font-bold text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {breathActive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {breathActive ? "暫停呼吸" : breathSeconds > 0 ? "繼續呼吸" : "開始 1 分鐘定心"}
              </button>
              {breathSeconds > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setBreathActive(false);
                    setBreathSeconds(0);
                  }}
                  className="py-2 px-2.5 rounded-lg surface-card border border-[var(--border-subtle)] text-xs cursor-pointer"
                  title="重設計時"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                </button>
              )}
            </div>
          </div>

          {/* Right: Daily Grounding Journal + Mood Check-In + 7-Day Local Archive */}
          <div className="lg:col-span-7 surface-elevated rounded-xl p-3.5 sm:p-4 space-y-3 border border-[var(--border-subtle)]">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-serif-editorial font-bold text-xs sm:text-sm flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 tone-gold" />
                  今日覺察手記（僅存於本機瀏覽器）
                </span>
                {sky && (
                  <span className="text-[10.5px] font-mono text-[var(--text-muted)]">
                    {sky.dateKey} · {data.dailyFortune.lunarDateText}
                  </span>
                )}
              </div>
              <p className="text-xs text-[var(--text-main)]/90 leading-relaxed">
                <strong className="tone-cinnabar">今日提問：</strong>
                {sky?.journalPrompt || "今天最想專注完成哪一件關鍵小事？"}
              </p>
            </div>

            {/* Mood Check-in Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-semibold text-[var(--text-muted)]">當下狀態：</span>
              {MOOD_OPTIONS.map((m) => (
                <button
                  key={m.tag}
                  type="button"
                  onClick={() => setActiveMood(m.tag)}
                  className={`text-[11px] px-2.5 py-0.5 rounded-full font-semibold cursor-pointer border transition-colors ${
                    activeMood === m.tag
                      ? `${m.tone} border-current`
                      : "surface-card border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {m.tag}
                </button>
              ))}
            </div>

            <textarea
              rows={2}
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="寫下今天的一個念頭、靈感或給自己的提醒（完全私密，不上傳伺服器）..."
              className="w-full rounded-lg px-3 py-2 text-xs mingli-field resize-none leading-relaxed"
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {entries.slice(0, 5).map((en) => (
                  <button
                    key={en.dateKey}
                    type="button"
                    onClick={() => {
                      setActiveMood(en.mood);
                      setNoteInput(en.note);
                    }}
                    className="text-[10.5px] px-2 py-0.5 rounded-full surface-card border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-main)] shrink-0 cursor-pointer"
                    title={`${en.dateKey}（${en.mood}）：${en.note || "無文字紀錄"}`}
                  >
                    {en.dateKey.slice(5)} · {en.mood}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleSaveJournal}
                className="px-3.5 py-1.5 rounded-lg btn-imperial font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                {savedToast ? <Check className="w-3.5 h-3.5" /> : <BookOpen className="w-3.5 h-3.5" />}
                {savedToast ? "已存於本機" : "儲存今日手記"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
