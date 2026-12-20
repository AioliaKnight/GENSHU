"use client";

import React, { useMemo } from "react";
import { Compass, ShieldAlert, Sparkles } from "lucide-react";
import { computeDailyAlmanacDeep } from "@/lib/engines/almanacDeepEngine";
import { computeDailyAlmanacGods } from "@/lib/data/almanacDailyGodsDB";

export function DailyAlmanacDeepCard({
  dateStr,
  userZodiac,
}: {
  dateStr: string;
  userZodiac: string;
}) {
  const info = useMemo(
    () => computeDailyAlmanacDeep(dateStr, userZodiac),
    [dateStr, userZodiac]
  );
  const gods = useMemo(() => computeDailyAlmanacGods(dateStr), [dateStr]);

  const rel = info.personalZodiacRelation;
  const relPill =
    rel.tone === "jade"
      ? "pill-jade"
      : rel.tone === "cinnabar"
      ? "pill-cinnabar"
      : rel.tone === "gold"
      ? "pill-gold"
      : "pill-indigo";

  return (
    <section className="surface-card rounded-2xl p-4 sm:p-5 space-y-4">
      <div className="flex items-start justify-between gap-2 flex-wrap">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2 flex-wrap">
            <Compass className="w-4 h-4 tone-gold" />
            <h3 className="font-serif-editorial font-bold text-sm sm:text-base text-[var(--text-main)]">
              深度黃曆神煞・財喜方位與個人生肖沖煞（{info.dateStr} · {info.dayGanZhi}日）
            </h3>
            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${relPill}`}>
              屬{rel.userZodiac}：{rel.status}
            </span>
          </div>
          <p className="text-xs text-[var(--text-muted)]">{rel.note}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
        <div className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)] space-y-1">
          <div className="text-xs text-[var(--text-muted)]">財神／喜神／福神方位</div>
          <div className="font-serif-editorial font-bold text-[var(--text-main)] space-y-0.5">
            <div>財神：{info.caiShenDir} · 喜神：{info.xiShenDir}</div>
            <div>陽貴：{gods.directions.yangGui} · 陰貴：{gods.directions.yinGui} · 福神：{info.fuShenDir}</div>
          </div>
        </div>

        <div className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)] space-y-1">
          <div className="text-xs text-[var(--text-muted)]">二十八宿值日星官</div>
          <div className="font-serif-editorial font-bold text-sm tone-indigo flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 tone-gold" />
            {info.xiu28}（{info.xiuLuck}）
          </div>
          <div className="text-[11px] text-[var(--text-muted)]">
            {gods.mansion.group} · 沖{info.chongDesc} · 煞{info.shaDir}
          </div>
          <div className="text-[11.5px] tone-brand font-medium leading-snug">
            ▸ {gods.mansion.modernTip}
          </div>
        </div>

        <div className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)] space-y-1">
          <div className="text-xs text-[var(--text-muted)]">彭祖百忌提醒</div>
          <div className="text-[11.5px] text-[var(--text-main)]/90 leading-relaxed space-y-0.5">
            <div>{gods.pengzuGan}</div>
            <div>{gods.pengzuZhi}</div>
          </div>
        </div>

        <div className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)] space-y-1">
          <div className="text-xs text-[var(--text-muted)] flex items-center gap-1">
            <ShieldAlert className="w-3 h-3 tone-cinnabar" />
            今日胎神占方
          </div>
          <div className="text-[11.5px] text-[var(--text-main)]/90 leading-relaxed">
            {info.taiShen}
          </div>
        </div>
      </div>
    </section>
  );
}
