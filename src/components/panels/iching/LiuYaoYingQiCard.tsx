"use client";

import React, { useMemo, useState } from "react";
import { CalendarClock, Sparkles } from "lucide-react";
import type { LiuYaoResult } from "@/lib/types";
import { calculateLiuYaoYingQi } from "@/lib/engines/liuyaoEngine";
import { HUANGJINCE_6_DOMAINS_DB, lookupYilinTransitionImage } from "@/lib/data/ichingHuangjinceYilinDB";
import { lookupMeihuaQianzaoduCanon } from "@/lib/data/ichingMeihuaQianzaoduCanonDB";
import { findModernFengShuiTakashimaVedicInsights } from "@/lib/data/fengShuiShenTakashimaVedicModernDB";
import { ClassicalProseBlock } from "@/components/common/ClassicalProseBlock";

export function LiuYaoYingQiCard({ result }: { result: LiuYaoResult }) {
  const yingQi = useMemo(() => calculateLiuYaoYingQi(result), [result]);
  const [hjcDomainIdx, setHjcDomainIdx] = useState(0);
  const [activeLayer, setActiveLayer] = useState<"yingqi" | "yilin" | "huangjince">("yingqi");
  const activeHjc = HUANGJINCE_6_DOMAINS_DB[hjcDomainIdx] || HUANGJINCE_6_DOMAINS_DB[0];
  const yilinImage = useMemo(() => {
    const mainName = result.baseHexagram.name;
    const chgName = result.changedHexagram?.name || mainName;
    return lookupYilinTransitionImage(mainName, chgName);
  }, [result.baseHexagram.binary, result.changedHexagram?.binary]);

  return (
    <section className="surface-card rounded-xl p-4 sm:p-5 space-y-3 border border-[var(--border-subtle)]">
      <div className="flex items-start justify-between gap-2 flex-wrap">
        <div className="space-y-0.5">
          <h4 className="text-xs sm:text-sm font-serif-editorial font-semibold text-[var(--text-main)] flex items-center gap-1.5">
            <CalendarClock className="w-4 h-4 tone-gold" />
            六爻實戰斷事分層（應期・易林・黃金策）
          </h4>
          <p className="text-[length:var(--type-meta)] text-[var(--text-muted)]">{yingQi.summary}</p>
        </div>
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="六爻斷事分層">
          <button
            type="button"
            role="tab"
            aria-selected={activeLayer === "yingqi"}
            onClick={() => setActiveLayer("yingqi")}
            className={`px-2.5 py-1 rounded-lg text-[length:var(--type-meta)] font-semibold cursor-pointer transition-colors ${
              activeLayer === "yingqi" ? "btn-imperial" : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            30日應期
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeLayer === "yilin"}
            onClick={() => setActiveLayer("yilin")}
            className={`px-2.5 py-1 rounded-lg text-[length:var(--type-meta)] font-semibold cursor-pointer transition-colors ${
              activeLayer === "yilin" ? "btn-imperial" : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            焦氏易林
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeLayer === "huangjince"}
            onClick={() => setActiveLayer("huangjince")}
            className={`px-2.5 py-1 rounded-lg text-[length:var(--type-meta)] font-semibold cursor-pointer transition-colors ${
              activeLayer === "huangjince" ? "btn-imperial" : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            黃金策六科
          </button>
        </div>
      </div>

      {activeLayer === "yingqi" && yingQi.windows.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
          {yingQi.windows.map((w) => (
            <div
              key={`${w.dateStr}-${w.triggerType}`}
              className="rounded-xl p-3 surface-elevated border border-[var(--border-subtle)] space-y-1.5"
            >
              <div className="flex items-center justify-between gap-1.5">
                <span className="font-mono font-bold text-[var(--text-main)]">
                  {w.dateStr} {w.weekday}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[length:var(--type-meta)] font-semibold ${
                    w.priority === "高" ? "pill-gold" : "pill-indigo"
                  }`}
                >
                  {w.triggerType}
                </span>
              </div>
              <div className="text-[length:var(--type-meta)] font-semibold tone-gold flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                {w.dayGanZhi}日
              </div>
              <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{w.reason}</p>
            </div>
          ))}
        </div>
      )}

      {activeLayer === "yilin" && (
      <div className="space-y-2.5 text-xs">
        <div className="surface-elevated rounded-xl p-3 space-y-1">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="font-serif-editorial font-bold text-[var(--text-main)]">{yilinImage.title}</span>
            <span className="text-[length:var(--type-meta)] pill-indigo px-2 py-0.5 rounded-full font-semibold">焦氏易林象意</span>
          </div>
          <ClassicalProseBlock
            canon={yilinImage.yilinVerse}
            citation={yilinImage.citation}
            bridge={yilinImage.symbolicImage}
            action={yilinImage.strategicTakeaway}
            collapsibleCanon
          />
        </div>

        {(() => {
          const tiEl = result.baseHexagram.palaceElement || "金";
          const yongEl = result.changedHexagram?.palaceElement || tiEl;
          const mhCanons = lookupMeihuaQianzaoduCanon(tiEl, yongEl);
          return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {mhCanons.map((mh) => (
                <div key={mh.ruleId} className="surface-elevated rounded-xl p-3 space-y-1 border border-[var(--border-subtle)]/70">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="font-serif-editorial font-bold text-[var(--text-main)]">
                      {mh.sourceBook}・{mh.title}
                    </span>
                  </div>
                  <div className="text-[length:var(--type-meta)] tone-indigo italic">「{mh.classicalVerse}」</div>
                  <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
                    {mh.vernacularMeaning} {mh.modernGuidance}
                  </p>
                </div>
              ))}
            </div>
          );
        })()}

        {(() => {
          const tkList = findModernFengShuiTakashimaVedicInsights(
            "高島商戰易斷",
            [result.baseHexagram.name, result.changedHexagram?.name || ""],
            2
          );
          return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {tkList.map((tk) => (
                <div key={tk.id} className="surface-elevated rounded-xl p-3 space-y-1 border border-[var(--border-subtle)]/70">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="font-serif-editorial font-bold text-[var(--text-main)]">{tk.title}</span>
                    <span className="text-[length:var(--type-meta)] font-mono pill-indigo px-2 py-0.5 rounded-full font-semibold">{tk.sourceBook}</span>
                  </div>
                  <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">{tk.modernApplication}</p>
                  <p className="text-[13px] text-[var(--text-main)]/92 leading-[1.8]">
                    <strong className="tone-jade">決策落地：</strong>{tk.practicalStep}
                  </p>
                </div>
              ))}
            </div>
          );
        })()}
      </div>
      )}

      {activeLayer === "huangjince" && (
        <div className="space-y-2 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold text-[var(--text-main)]">《卜筮正宗・黃金策》六大分科占斷總綱</span>
            <div className="flex flex-wrap gap-1.5">
              {HUANGJINCE_6_DOMAINS_DB.map((d, idx) => (
                <button
                  key={d.ruleId}
                  type="button"
                  onClick={() => setHjcDomainIdx(idx)}
                  className={`px-2.5 py-1 rounded-lg text-[length:var(--type-meta)] font-semibold cursor-pointer transition-colors ${
                    hjcDomainIdx === idx ? "btn-imperial" : "surface-elevated text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {d.domain}
                </button>
              ))}
            </div>
          </div>
          <div className="surface-elevated rounded-xl p-3 space-y-1">
            <div className="text-[length:var(--type-meta)] text-[var(--text-main)]">
              <strong className="tone-gold">用神：</strong>{activeHjc.yongShen}　｜　
              <strong className="tone-jade">原神：</strong>{activeHjc.yuanShen}　｜　
              <strong className="tone-cinnabar">忌神：</strong>{activeHjc.jiShen}
            </div>
            <div className="text-[length:var(--type-meta)] tone-indigo">{activeHjc.classicalVerse}</div>
            <p className="text-[13px] text-[var(--text-muted)] leading-[1.8]">
              <strong>應期樞紐：</strong>{activeHjc.timingKey} {activeHjc.modernGuidance}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
