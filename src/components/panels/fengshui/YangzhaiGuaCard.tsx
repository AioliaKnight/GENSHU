"use client";

import React, { useMemo, useState } from "react";
import {
  evaluateYangzhaiGua,
  YANGZHAI_TRIGRAMS,
  type YangzhaiTrigramMeta,
} from "@/lib/engines/yangzhaiGuaEngine";
import { CheckCircle2, Home, Sparkles } from "lucide-react";

export function YangzhaiGuaCard() {
  const [roleKey, setRoleKey] = useState<YangzhaiTrigramMeta["key"]>("qian");
  const [dirKey, setDirKey] = useState<YangzhaiTrigramMeta["key"]>("qian");

  const result = useMemo(() => evaluateYangzhaiGua(roleKey, dirKey), [roleKey, dirKey]);

  const statusPill =
    result.status === "名位得正"
      ? "pill-jade"
      : result.status === "生旺相助"
      ? "pill-gold"
      : result.status === "平穩可用"
      ? "pill-indigo"
      : "pill-cinnabar";

  return (
    <div className="surface-card rounded-[3px] p-4 sm:p-5 border border-[var(--border-subtle)] space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-[3px] glass-pill flex items-center justify-center">
            <Home className="w-4 h-4 tone-gold" />
          </div>
          <div>
            <h3 className="font-serif-editorial font-bold text-sm sm:text-base">
              易經陽宅・九宮名位卦象解析
            </h3>
            <p className="text-[11.5px] text-[var(--text-muted)]">
              重「神」不重「形」：依家庭成員身分 × 臥室／書房方位合成六十四卦
            </p>
          </div>
        </div>
        <span className={`tag-slip text-[11.5px] font-bold ${statusPill}`}>
          {result.hexagramName} · {result.status}（{result.score}分）
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="space-y-1 text-xs">
          <span className="font-semibold text-[var(--text-muted)]">1. 居住者身分（下卦・名位）</span>
          <select
            value={roleKey}
            onChange={(e) => setRoleKey(e.target.value as YangzhaiTrigramMeta["key"])}
            className="w-full rounded-[3px] surface-elevated border border-[var(--border-subtle)] px-3 py-2.5 text-sm font-semibold text-[var(--text-main)]"
          >
            {YANGZHAI_TRIGRAMS.map((t) => (
              <option key={t.key} value={t.key}>
                {t.symbol} {t.role}（{t.gua}卦 · {t.element}）
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1 text-xs">
          <span className="font-semibold text-[var(--text-muted)]">2. 房間所在方位（上卦・方位）</span>
          <select
            value={dirKey}
            onChange={(e) => setDirKey(e.target.value as YangzhaiTrigramMeta["key"])}
            className="w-full rounded-[3px] surface-elevated border border-[var(--border-subtle)] px-3 py-2.5 text-sm font-semibold text-[var(--text-main)]"
          >
            {YANGZHAI_TRIGRAMS.map((t) => (
              <option key={t.key} value={t.key}>
                {t.direction}方（{t.gua}位 {t.symbol} · {t.element}）
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="rounded-[3px] surface-elevated border border-[var(--border-subtle)] p-3.5 space-y-2.5">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5 tone-gold" />
          <span>
            {result.directionGua}上 {result.roleGua}下 → 【{result.hexagramName}】
          </span>
          <span className="text-[var(--text-muted)] font-medium">· {result.hexagramTag}</span>
        </div>
        <p className="editorial-prose text-[var(--text-main)]">{result.plainReading}</p>
        <div className="space-y-1.5 pt-1">
          {result.practicalTips.map((tip, i) => (
            <div key={i} className="flex items-start gap-1.5 text-xs text-[var(--text-muted)] leading-relaxed">
              <CheckCircle2 className="w-3.5 h-3.5 tone-jade shrink-0 mt-0.5" />
              <span>{tip}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
