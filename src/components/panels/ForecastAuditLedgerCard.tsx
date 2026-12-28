"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Lock, CheckCircle2, ClipboardCheck, Fingerprint } from "lucide-react";
import type { UnifiedAnalysisResponse } from "@/lib/types";
import type { AxisVector } from "@/lib/engines/living-chart/computationalMetaphysicsEngine";
import {
  computeBrierCalibration,
  createFrozenForecastBatch,
  generateMonthlyForecastDraft,
  type ForecastOutcomeScore,
  type FrozenForecastBatch,
} from "@/lib/engines/living-chart/forecastAuditLedger";

const LEDGER_STORAGE_KEY = "genshu_frozen_forecast_ledger_v1";

function getCurrentMonthKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

export function ForecastAuditLedgerCard({
  analysis,
  livingVector,
}: {
  analysis: UnifiedAnalysisResponse;
  livingVector: AxisVector;
}) {
  const monthKey = useMemo(() => getCurrentMonthKey(), []);
  const [batches, setBatches] = useState<FrozenForecastBatch[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(LEDGER_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setBatches(parsed);
      }
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);
  }, []);

  const persist = (next: FrozenForecastBatch[]) => {
    setBatches(next);
    try {
      window.localStorage.setItem(LEDGER_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
  };

  const currentBatch = useMemo(
    () => batches.find((b) => b.monthKey === monthKey) ?? null,
    [batches, monthKey],
  );

  const previewItems = useMemo(
    () => generateMonthlyForecastDraft(analysis, livingVector, monthKey),
    [analysis, livingVector, monthKey],
  );

  const calibration = useMemo(() => computeBrierCalibration(batches), [batches]);

  const handleFreezeCurrentMonth = () => {
    const batch = createFrozenForecastBatch(analysis, livingVector, monthKey);
    const next = [batch, ...batches.filter((b) => b.monthKey !== monthKey)].slice(0, 12);
    persist(next);
  };

  const handleScoreItem = (itemId: string, score: ForecastOutcomeScore) => {
    if (!currentBatch) return;
    const next = batches.map((b) => {
      if (b.batchId !== currentBatch.batchId) return b;
      return {
        ...b,
        items: b.items.map((item) =>
          item.id === itemId ? { ...item, outcome: score } : item,
        ),
      };
    });
    persist(next);
  };

  const displayItems = currentBatch ? currentBatch.items : previewItems;

  return (
    <section className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-brand)]">
            <ClipboardCheck className="h-4 w-4" />
            <span>月度趨勢封存與回顧帳本</span>
          </div>
          <h3 className="font-serif text-lg sm:text-xl font-bold text-[var(--text-main)]">
            先封存預測、月底再打分：用科學數據檢驗模型對你有多準
          </h3>
          <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
            避免「事後諸葛」與巴納姆效應：點下封存後，系統會替 {monthKey} 的 3 條具體趨勢預測壓上時間戳指紋；月底回來回填真實結果，就會自動算出這個月的預測準確度。
          </p>
        </div>

        {hydrated && !currentBatch && (
          <button
            type="button"
            onClick={handleFreezeCurrentMonth}
            className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-[var(--btn-primary-text)] cursor-pointer shrink-0"
            style={{ backgroundColor: "var(--accent-brand)" }}
          >
            <Lock className="h-3.5 w-3.5" />
            <span>一鍵凍結 {monthKey} 預言</span>
          </button>
        )}

        {hydrated && currentBatch && (
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-brand)]/12 text-[var(--accent-brand)] px-3 py-1 text-xs font-mono font-semibold shrink-0">
            <Fingerprint className="h-3.5 w-3.5" />
            <span>已封存 {currentBatch.fingerprint}</span>
          </div>
        )}
      </div>

      {/* Brier Calibration Summary Bar */}
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="space-y-0.5">
          <div className="font-bold text-[var(--text-main)]">{calibration.calibrationLabel}</div>
          <p className="text-[var(--text-muted)]">{calibration.plainExplanation}</p>
        </div>
        <div className="flex items-center gap-3 shrink-0 font-mono">
          <div className="text-right">
            <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">預測誤差值</div>
            <div className="text-sm font-bold text-[var(--accent-brand)]">
              {calibration.brierScore !== null ? calibration.brierScore.toFixed(3) : "—"}
            </div>
          </div>
          <div className="text-right">
            <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">勝過隨機增益</div>
            <div className="text-sm font-bold text-[var(--text-main)]">
              {calibration.brierSkillScorePct !== null
                ? `${calibration.brierSkillScorePct >= 0 ? "+" : ""}${calibration.brierSkillScorePct}%`
                : "—"}
            </div>
          </div>
        </div>
      </div>

      {/* 3 Falsifiable Monthly Forecast Claims */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {displayItems.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] p-4 flex flex-col justify-between gap-3"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-[length:var(--type-meta)]">
                <span className="font-mono font-bold px-2 py-0.5 rounded-md bg-black/[0.04] text-[var(--accent-brand)]">
                  趨勢驗證
                </span>
                <span className="font-mono font-semibold text-[var(--accent-gold)]">
                  預測機率 {Math.round(item.predictedProb * 100)}%
                </span>
              </div>
              <div className="font-serif text-sm font-bold text-[var(--text-main)]">
                {item.domainLabel}
              </div>
              <p className="text-[13px] text-[var(--text-main)] leading-[1.8]">{item.statement}</p>
              <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                {item.observableCue}
              </p>
            </div>

            {currentBatch ? (
              <div className="pt-2 border-t border-[var(--border-subtle)] space-y-1.5">
                <div className="text-[length:var(--type-meta)] font-medium text-[var(--text-muted)] flex items-center justify-between">
                  <span>實際結果回填：</span>
                  {item.outcome !== null && (
                    <span className="inline-flex items-center gap-1 text-[var(--accent-brand)] font-semibold">
                      <CheckCircle2 className="h-3 w-3" /> 已評分
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-3 gap-1.5 text-[length:var(--type-meta)]">
                  {[
                    { val: 1 as ForecastOutcomeScore, label: "吻合" },
                    { val: 0.5 as ForecastOutcomeScore, label: "部分" },
                    { val: 0 as ForecastOutcomeScore, label: "未發生" },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => handleScoreItem(item.id, opt.val)}
                      className="rounded-lg border py-1 font-medium transition cursor-pointer"
                      style={{
                        backgroundColor:
                          item.outcome === opt.val ? "var(--accent-brand)" : "transparent",
                        borderColor:
                          item.outcome === opt.val ? "var(--accent-brand)" : "var(--border-strong)",
                        color: item.outcome === opt.val ? "var(--btn-primary-text)" : "var(--text-main)",
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="pt-2 border-t border-[var(--border-subtle)] text-[length:var(--type-meta)] text-[var(--text-muted)]">
                封存後即可於月底回來回填實際結果
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
