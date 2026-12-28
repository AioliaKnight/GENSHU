"use client";

import React, { useMemo } from "react";
import { Activity, Briefcase, Clock, ShieldCheck } from "lucide-react";
import type { HumanDesignResult } from "@/lib/types";
import { analyzeHumanDesignDeepProfileAndSensitivity } from "@/lib/engines/humanDesignEngine";

export function HumanDesignCircuitAndSensitivityCard({
  hd,
}: {
  hd: HumanDesignResult;
}) {
  const report = useMemo(() => analyzeHumanDesignDeepProfileAndSensitivity(hd), [hd]);

  const badgeTone =
    report.timeSensitivityLevel === "高穩定"
      ? "pill-jade"
      : report.timeSensitivityLevel === "中度邊界"
        ? "pill-gold"
        : "pill-cinnabar";

  return (
    <div className="surface-card rounded-lg p-4 sm:p-5 border border-[var(--border-subtle)] space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-0.5">
          <h4 className="font-serif-editorial font-medium text-sm sm:text-base text-[var(--text-main)] flex items-center gap-2">
            <Briefcase className="w-4 h-4 tone-brand shrink-0" />
            人生角色實戰 × 七大迴路結構 × 時間敏感度核對
          </h4>
          <p className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
            拆解 {hd.profile} 雙爻角色在工作與合作中的核心優勢、接通通道所屬子迴路，並自動檢查出生時間邊界敏感度。
          </p>
        </div>
        <span className={`text-[length:var(--type-meta)] px-2.5 py-0.5 rounded-full font-medium ${badgeTone}`}>
          出生時刻穩定度：{report.timeSensitivityLevel}
        </span>
      </div>

      {/* 1. 12-Profile Deep Entrepreneurship & Collaboration Card */}
      <div className="reading-well rounded-lg p-3.5 space-y-2 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-serif-editorial font-medium text-sm text-[var(--text-main)]">
            人生角色 {report.profileGuide.profileCode} · {report.profileGuide.zhTitle}
          </span>
          <span className="tag-neutral text-[length:var(--type-meta)] px-2 py-0.5 rounded">
            意識 {report.profileGuide.consciousLine} 爻 × 潛意識 {report.profileGuide.unconsciousLine} 爻
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          <div className="surface-card rounded-lg p-2.5 border border-[var(--border-subtle)] space-y-1">
            <div className="text-[length:var(--type-meta)] font-medium tone-brand">事業與開創長板</div>
            <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">
              {report.profileGuide.workAndStartupEdge}
            </p>
          </div>
          <div className="surface-card rounded-lg p-2.5 border border-[var(--border-subtle)] space-y-1">
            <div className="text-[length:var(--type-meta)] font-medium tone-jade">團隊與合作風格</div>
            <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">
              {report.profileGuide.collaborationStyle}
            </p>
          </div>
          <div className="surface-card rounded-lg p-2.5 border border-[var(--border-subtle)] space-y-1">
            <div className="text-[length:var(--type-meta)] font-medium tone-gold">日常防耗提醒</div>
            <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">
              {report.profileGuide.watchout}
            </p>
          </div>
        </div>
      </div>

      {/* 2. Active Sub-Circuitry Breakdown */}
      <div className="space-y-2">
        <div className="text-xs font-serif-editorial font-medium text-[var(--text-main)] flex items-center gap-1.5">
          <Activity className="w-3.5 h-3.5 tone-gold shrink-0" />
          已接通子迴路結構（共 {report.activeSubCircuits.length} 組活躍迴路）
        </div>
        {report.activeSubCircuits.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
            {report.activeSubCircuits.map(({ circuit, matchedChannels }) => (
              <div
                key={circuit.ruleId}
                className="surface-elevated rounded-lg p-3 border border-[var(--border-subtle)] space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-serif-editorial font-medium text-[var(--text-main)]">
                    {circuit.zhName}
                  </span>
                  <span className="pill-brand text-[length:var(--type-meta)] font-mono">
                    通道 {matchedChannels.join(" / ")}
                  </span>
                </div>
                <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">
                  {circuit.workValue}
                </p>
                <p className="text-[length:var(--type-meta)] tone-gold font-medium">
                  平衡要訣：{circuit.balanceTip}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-[var(--text-muted)]">
            本盤無固定接通通道，屬於高彈性反映場域，能敏銳感知周遭團隊當下的能量迴路。
          </p>
        )}
      </div>

      {/* 3. Birth-Time Sensitivity Boundary Audit */}
      <div className="surface-elevated rounded-lg p-3.5 border border-[var(--border-subtle)] space-y-1.5 text-xs">
        <div className="flex items-center gap-1.5 font-medium text-[var(--text-main)]">
          {report.timeSensitivityLevel === "高穩定" ? (
            <ShieldCheck className="w-3.5 h-3.5 tone-jade shrink-0" />
          ) : (
            <Clock className="w-3.5 h-3.5 tone-gold shrink-0" />
          )}
          <span>出生時間敏感度檢核</span>
        </div>
        <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">
          {report.timeSensitivitySummary}
        </p>
        {report.boundaryFlags.length > 0 && (
          <ul className="space-y-1 pt-1 text-[length:var(--type-meta)] text-[var(--text-muted)] list-disc pl-4">
            {report.boundaryFlags.map((flag) => (
              <li key={flag}>{flag}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
