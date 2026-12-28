"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  CheckCircle2,
  Database,
  Download,
  FileText,
  HardDrive,
  Loader2,
  RefreshCw,
  Search,
  Trash2,
  Upload,
} from "lucide-react";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import type { KbMetaPayload } from "@/lib/kbApiTypes";
import {
  clearAllMingliMemory,
  deleteUnifiedDivinationRecord,
  exportDivinationJournalMarkdown,
  exportMingliVault,
  getVaultStats,
  getVaultStorageHealth,
  idbClearAnalysisCache,
  idbListDivinationLogs,
  importMingliVault,
  type DivinationKind,
  type MingliVaultStats,
  type UnifiedDivinationLog,
  type VaultStorageHealth,
} from "@/lib/storage";

export function GlossaryVaultTab({
  metaData,
  tableCount,
  totalRecordCount,
  kangxiCharCount,
  skillCount,
}: {
  metaData: KbMetaPayload | null;
  tableCount: number;
  totalRecordCount: number;
  kangxiCharCount: number;
  skillCount: number;
}) {
  const [vaultStats, setVaultStats] = useState<MingliVaultStats | null>(null);
  const [vaultHealth, setVaultHealth] = useState<VaultStorageHealth | null>(null);
  const [divinationLogs, setDivinationLogs] = useState<UnifiedDivinationLog[]>([]);
  const [logKindFilter, setLogKindFilter] = useState<DivinationKind | "all">("all");
  const [logSearch, setLogSearch] = useState("");
  const [importMode, setImportMode] = useState<"merge" | "overwrite">("merge");
  const [vaultFeedback, setVaultFeedback] = useState<string | null>(null);
  const [kbDomainFilter, setKbDomainFilter] = useState<string>("全部");
  const [kbTableSearch, setKbTableSearch] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const kbStats = metaData?.stats ?? null;
  const kbDomains = React.useMemo(() => {
    if (!kbStats) return ["全部"];
    const set = new Set<string>();
    for (const tb of kbStats.tables) set.add(tb.domain);
    return ["全部", ...Array.from(set)];
  }, [kbStats]);
  const filteredKbTables = React.useMemo(() => {
    if (!kbStats) return [];
    const kq = kbTableSearch.trim().toLowerCase();
    return kbStats.tables.filter((tb) => {
      const okDomain = kbDomainFilter === "全部" || tb.domain === kbDomainFilter;
      const okSearch =
        !kq ||
        tb.label.toLowerCase().includes(kq) ||
        tb.domain.toLowerCase().includes(kq) ||
        tb.key.toLowerCase().includes(kq);
      return okDomain && okSearch;
    });
  }, [kbStats, kbDomainFilter, kbTableSearch]);

  const refreshVaultPanel = useCallback(
    async (kind: DivinationKind | "all" = logKindFilter, search = logSearch) => {
      setVaultStats(getVaultStats());
      const [health, logs] = await Promise.all([
        getVaultStorageHealth(),
        idbListDivinationLogs(kind, search),
      ]);
      setVaultHealth(health);
      setDivinationLogs(logs);
    },
    [logKindFilter, logSearch]
  );

  useEffect(() => {
    void refreshVaultPanel();
  }, [refreshVaultPanel]);

  useEffect(() => {
    void idbListDivinationLogs(logKindFilter, logSearch).then(setDivinationLogs);
  }, [logKindFilter, logSearch]);

  const handleExportVault = () => {
    const snap = exportMingliVault();
    const blob = new Blob([JSON.stringify(snap, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `genshu-vault-v3-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    const msg = `已匯出 Vault v3 完整性校驗備份檔（Checksum #${snap.checksum}），可跨裝置安全還原。`;
    setVaultFeedback(msg);
    toast.success("已匯出完整 JSON 資料庫備份");
    void refreshVaultPanel();
  };

  const handleExportMarkdownJournal = async () => {
    const md = await exportDivinationJournalMarkdown();
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mingli-divination-journal-${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
    setVaultFeedback("已匯出 Markdown 占卜覺察日誌（可直接匯入 Obsidian / Notion 收藏）。");
    toast.success("已匯出占卜覺察日誌 (.md)");
  };

  const handleImportVaultFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = importMingliVault(text, importMode);
    setVaultFeedback(res.message);
    if (res.ok) toast.success(res.message);
    else toast.error(res.message);
    setTimeout(() => void refreshVaultPanel(), 180);
    e.target.value = "";
  };

  const handleClearCache = async () => {
    const cleared = await idbClearAnalysisCache();
    const msg = cleared > 0 ? `已清理 ${cleared} 筆十脈排盤快取，下次切換檔案將重新即時運算。` : "目前尚無已儲存的排盤快取。";
    setVaultFeedback(msg);
    toast.success(msg);
    void refreshVaultPanel();
  };

  const handleDeleteLogItem = async (item: UnifiedDivinationLog) => {
    await deleteUnifiedDivinationRecord(item);
    toast.success(`已刪除「${item.title}」紀錄`);
    void refreshVaultPanel();
  };

  const handleClearVault = () => {
    clearAllMingliMemory();
    setDivinationLogs([]);
    setVaultStats(getVaultStats());
    void refreshVaultPanel();
    setVaultFeedback("已清空所有本機檔案庫與暫存紀錄。");
    toast.success("已清空本機資料庫記憶");
  };

  return (
    <div className="space-y-4 text-xs">
      <div className="antique-frame rounded-xl p-4 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="font-serif-editorial font-bold text-sm flex items-center gap-1.5 tone-cinnabar">
              <Database className="w-4 h-4" />
              本機隱私命造金庫管理中心（雙軌離線儲存與完整性校驗）
            </div>
            <p className="text-[length:var(--type-meta)] text-[var(--text-muted)] mt-0.5">
              所有命造檔案、塔羅覺察筆記、盧恩、六爻、問事紀錄與十脈排盤快取皆 100% 離線儲存於您的裝置，支援跨分頁同步與完整性校驗備份。
            </p>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <span
              className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                vaultHealth?.idbAvailable ? "pill-jade" : "pill-gold"
              }`}
            >
              {vaultHealth?.idbAvailable ? "本機私密金庫已啟用" : "本機安全模式"}
            </span>
            <span className="font-mono text-[length:var(--type-meta)] px-2.5 py-0.5 rounded-full pill-gold font-semibold">
              鏡像 {vaultStats?.totalKB || "0.0"} KB
            </span>
          </div>
        </div>

        {/* Quota & Engine Health Strip */}
        <div className="surface-elevated rounded-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[length:var(--type-meta)]">
          <div className="flex items-center gap-2 flex-wrap">
            <HardDrive className="w-3.5 h-3.5 tone-indigo shrink-0" />
            <span>
              十脈排盤快取：<strong className="tone-indigo font-mono">{vaultHealth?.cachedChartsCount ?? 0}</strong> 份
            </span>
            <span>·</span>
            <span>
              統一占卜日誌：<strong className="tone-gold font-mono">{vaultHealth?.divinationLogsCount ?? divinationLogs.length}</strong> 筆
            </span>
            {vaultHealth?.estimatedUsageMB && vaultHealth?.estimatedQuotaMB && (
              <>
                <span>·</span>
                <span className="text-[var(--text-muted)]">
                  瀏覽器空間 {vaultHealth.estimatedUsageMB} MB / {vaultHealth.estimatedQuotaMB} MB
                </span>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={handleClearCache}
            className="text-[length:var(--type-meta)] px-2.5 py-1 rounded-lg surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] font-semibold inline-flex items-center gap-1 cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            清理排盤快取
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
          {[
            ["已存命造", vaultStats?.savedProfiles ?? 0],
            ["塔羅紀錄", vaultStats?.tarotRecords ?? 0],
            ["盧恩紀錄", vaultStats?.runesRecords ?? 0],
            ["六爻紀錄", vaultStats?.liuyaoRecords ?? 0],
          ].map(([lbl, cnt]) => (
            <div key={lbl as string} className="surface-elevated rounded-xl p-2.5">
              <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">{lbl}</div>
              <div className="font-mono text-base font-bold tone-gold mt-0.5">{cnt}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={handleExportVault}
            className="px-3 py-1.5 rounded-xl btn-imperial font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            匯出完整本機備份
          </button>
          <button
            type="button"
            onClick={handleExportMarkdownJournal}
            className="px-3 py-1.5 rounded-xl pill-indigo font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            匯出占卜日誌 (.md)
          </button>
          <div className="inline-flex items-center rounded-xl surface-elevated p-0.5 border border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => setImportMode("merge")}
              className={`px-2 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                importMode === "merge" ? "pill-jade" : "text-[var(--text-muted)]"
              }`}
            >
              合併匯入
            </button>
            <button
              type="button"
              onClick={() => setImportMode("overwrite")}
              className={`px-2 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                importMode === "overwrite" ? "pill-gold" : "text-[var(--text-muted)]"
              }`}
            >
              覆蓋還原
            </button>
          </div>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-3 py-1.5 rounded-xl pill-jade font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            選擇備份檔匯入
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportVaultFile}
            className="hidden"
          />
          <button
            type="button"
            onClick={handleClearVault}
            className="px-3 py-1.5 rounded-xl pill-cinnabar font-bold flex items-center gap-1.5 cursor-pointer ml-auto"
          >
            <Trash2 className="w-3.5 h-3.5" />
            清空本機記憶
          </button>
        </div>

        {vaultFeedback && (
          <div className="rounded-xl px-3 py-2 pill-jade font-semibold">{vaultFeedback}</div>
        )}
      </div>

      {/* Unified Cross-System Divination Journal Browser (Powered by IndexedDB) */}
      <div className="surface-elevated rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="font-serif-editorial font-bold text-sm tone-indigo">
            跨系統占卜與覺察紀錄檢索庫
          </div>
          <div className="flex items-center gap-1 flex-wrap">
            {(
              [
                ["all", "全部"],
                ["tarot", "塔羅"],
                ["runes", "盧恩"],
                ["liuyao", "六爻"],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setLogKindFilter(k)}
                className={`px-2 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                  logKindFilter === k ? "btn-imperial" : "surface-card text-[var(--text-muted)]"
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={logSearch}
            onChange={(e) => setLogSearch(e.target.value)}
            placeholder="搜尋歷史提問、牌名、卦名或個人覺察筆記…"
            className="w-full rounded-xl pl-8 pr-3 py-2 text-xs surface-card border border-[var(--border-subtle)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-gold)]"
          />
        </div>

        {divinationLogs.length === 0 ? (
          <div className="surface-card rounded-xl py-5 px-4 text-center text-[length:var(--type-meta)] text-[var(--text-muted)]">
            目前尚無符合條件的占卜紀錄；每次進行塔羅、盧恩或六爻起卦後皆會自動歸檔於此（最多保留各 24 筆）。
          </div>
        ) : (
          <div className="space-y-2 lg:max-h-[260px] lg:overflow-y-auto lg:pr-1">
            {divinationLogs.map((item) => {
              const pill =
                item.kind === "tarot"
                  ? "pill-cinnabar"
                  : item.kind === "runes"
                  ? "pill-indigo"
                  : item.kind === "liuyao"
                  ? "pill-gold"
                  : "pill-jade";
              const badgeTxt =
                item.kind === "tarot"
                  ? "塔羅"
                  : item.kind === "runes"
                  ? "盧恩"
                  : item.kind === "liuyao"
                  ? "六爻"
                  : "問事";
              return (
                <div
                  key={item.id}
                  className="surface-card rounded-xl p-3 border border-[var(--border-subtle)] space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className={`text-[length:var(--type-meta)] px-2 py-0.5 rounded-full font-semibold shrink-0 ${pill}`}>
                        {badgeTxt}
                      </span>
                      <span className="font-bold truncate">{item.title}</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">{item.createdAt}</span>
                      <button
                        type="button"
                        onClick={() => handleDeleteLogItem(item)}
                        className="text-[var(--text-muted)] hover:text-[var(--accent-cinnabar)] cursor-pointer"
                        title="刪除此筆紀錄"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="text-[length:var(--type-meta)] text-[var(--text-main)]/92 font-medium">
                    問：{item.question}
                  </div>
                  {item.summary && (
                    <div className="text-xs text-[var(--text-muted)] line-clamp-2">
                      {item.summary}
                    </div>
                  )}
                  {item.note && (
                    <div className="text-xs px-2.5 py-1 rounded-lg surface-elevated tone-gold">
                      ✎ 覺察筆記：{item.note}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Curated Knowledge Tables Summary (All Classical Databases) */}
      <div className="surface-elevated rounded-xl p-4 space-y-2.5">
        <div className="font-serif-editorial font-bold text-sm tone-gold flex items-center justify-between flex-wrap gap-2">
          <span>
            內建 {tableCount} 座結構化典籍資料庫總覽（{totalRecordCount.toLocaleString()} 筆條目 ＋ {kangxiCharCount.toLocaleString()}+ 康熙實查字）
          </span>
          <span className="text-xs font-mono text-[var(--text-muted)]">
            {KB_MANIFEST.dbFileCount} 模組 · {KB_MANIFEST.totalKb} KB · 同步 {(metaData?.catalogSyncedAt ?? KB_MANIFEST.syncedAt).slice(0, 10)}
          </span>
        </div>
        {kbStats ? (
          <div className="space-y-2.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1">
                {kbDomains.map((dom) => (
                  <button
                    key={dom}
                    type="button"
                    onClick={() => setKbDomainFilter(dom)}
                    className={`px-2 py-0.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                      kbDomainFilter === dom
                        ? "pill-cinnabar font-semibold"
                        : "surface-card text-[var(--text-muted)] hover:text-[var(--text-main)]"
                    }`}
                  >
                    {dom}
                  </button>
                ))}
              </div>
              <div className="relative sm:w-48 shrink-0">
                <Search className="w-3 h-3 text-[var(--text-muted)] absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={kbTableSearch}
                  onChange={(e) => setKbTableSearch(e.target.value)}
                  placeholder="篩選典籍資料庫..."
                  className="w-full pl-7 pr-2.5 py-1 rounded-lg surface-card border border-[var(--border-subtle)] text-[length:var(--type-meta)] focus:outline-none focus:ring-1 focus:ring-[var(--accent-gold)]"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {filteredKbTables.map((tb) => (
                <div key={tb.key} className="surface-card rounded-xl p-2.5 space-y-0.5 border border-[var(--border-subtle)]">
                  <div className="text-[11.5px] text-[var(--text-muted)] truncate">{tb.domain}</div>
                  <div className="font-bold truncate" title={tb.label}>{tb.label}</div>
                  <div className="font-mono text-xs font-semibold tone-cinnabar tabular-nums">{tb.count} 筆</div>
                </div>
              ))}
            </div>
            {filteredKbTables.length === 0 && (
              <div className="text-center text-[length:var(--type-meta)] text-[var(--text-muted)] py-3">
                查無符合「{kbTableSearch}」的典籍資料表。
              </div>
            )}
          </div>
        ) : (
          <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] py-3 flex items-center gap-1.5">
            <Loader2 className="w-3.5 h-3.5 animate-spin tone-gold" />
            正在載入典籍統計與研究目錄…
          </div>
        )}
      </div>

      {/* Formal Astronomical & Classical Editorial Standards */}
      <div className="surface-elevated rounded-xl p-4 space-y-2.5 border border-[var(--border-subtle)]">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="font-serif-editorial font-bold text-sm tone-jade">
            GENSHU · 玄樞 典籍編纂與天文曆法校驗準則
          </div>
          <span className="text-[length:var(--type-meta)] font-mono px-2 py-0.5 rounded-md pill-jade font-semibold">
            確定性原典核對
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[length:var(--type-meta)]">
          <div className="surface-card rounded-xl p-3 space-y-1 border border-[var(--border-subtle)]">
            <div className="font-bold text-[var(--text-main)]">天文曆法實算底層</div>
            <p className="text-[var(--text-muted)] leading-relaxed">
              採用秒級真太陽時、歷史夏令時校正與精密天文星曆，確保相同生辰 100% 重現一致盤面。
            </p>
          </div>
          <div className="surface-card rounded-xl p-3 space-y-1 border border-[var(--border-subtle)]">
            <div className="font-bold text-[var(--text-main)]">歷代古籍原義溯源</div>
            <p className="text-[var(--text-muted)] leading-relaxed">
              系統化收錄《窮通寶鑑》《滴天髓》《三命通會》《紫微全書》《周易》《Liber 777》等 {KB_MANIFEST.dbFileCount} 座原典與現代白話轉譯。
            </p>
          </div>
          <div className="surface-card rounded-xl p-3 space-y-1 border border-[var(--border-subtle)]">
            <div className="font-bold text-[var(--text-main)]">理性探索與隱私承諾</div>
            <p className="text-[var(--text-muted)] leading-relaxed">
              堅持反宿命論、零恐嚇話術與東西方共通／矛盾並陳；所有命造檔案採本機雙軌隱私保存，免註冊不外流。
            </p>
          </div>
        </div>
      </div>

      {/* Integrated Skills Registry */}
      {metaData && (
        <div className="surface-elevated rounded-xl p-4 space-y-2.5">
          <div className="font-serif-editorial font-bold text-sm tone-indigo">
            已收錄 {skillCount} 套東西方命理典籍與推演脈絡總覽
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {metaData.skills.map((sk) => (
              <div key={sk.id} className="surface-card rounded-xl p-2.5 space-y-0.5 border border-[var(--border-subtle)]">
                <div className="flex items-center justify-between gap-1.5">
                  <span className="font-bold flex items-center gap-1 truncate">
                    <CheckCircle2 className="w-3 h-3 tone-jade shrink-0" />
                    {sk.domain}
                  </span>
                  <span className="text-xs px-1.5 py-0.5 rounded surface-elevated text-[var(--text-muted)] shrink-0">
                    {sk.camp}
                  </span>
                </div>
                <div className="text-[length:var(--type-meta)] text-[var(--text-main)]/92 leading-snug">{sk.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
