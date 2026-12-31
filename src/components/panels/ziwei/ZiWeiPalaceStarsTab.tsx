"use client";

import React from "react";
import type { ZiWeiPalaceView } from "@/lib/types";
import type { ZiweiDualStarAuditResult } from "@/lib/data/ziweiDualStar24DB";
import type { MatchedXuanWeiCanon } from "@/lib/data/ziweiXuanWeiCanonDB";
import type { synthesizePalaceReading } from "@/lib/data/ziweiSynthesisDB";
import { ZIWEI_STARS_DB } from "@/lib/data/ziweiStarsDB";
import { ZIWEI_STAR_PLAIN } from "@/lib/plainGuides";
import {
  describeAuxStarInPalace,
  getPureStarInPalaceReading,
} from "@/lib/data/ziweiTwelvePalacesDB";
import { composePalaceStarGroundedReading } from "@/lib/data/ziweiPalaceCanonDB";
import { normalizePalaceKey, SIHUA_BADGE } from "./ziweiHelpers";
import {
  explainBrightnessFriendly,
  explainMutagenPlain,
} from "./ziweiPlainDictionary";

export interface ZiWeiPalaceStarsTabProps {
  activePalace: ZiWeiPalaceView;
  activeSynthesis: ReturnType<typeof synthesizePalaceReading>;
  palaceDualHits: ZiweiDualStarAuditResult["allHits"];
  xuanWeiPalaceHits: MatchedXuanWeiCanon[];
}

export function ZiWeiPalaceStarsTab({
  activePalace,
  activeSynthesis,
  palaceDualHits,
  xuanWeiPalaceHits,
}: ZiWeiPalaceStarsTabProps) {
  const palKey = normalizePalaceKey(activePalace.name);

  return (
    <div className="space-y-3.5">
      {/* 1. Dual-Star Chemistry (when 2 major stars co-occupy this palace) */}
      {palaceDualHits.length > 0 && (
        <div className="space-y-2">
          {palaceDualHits.map((hit) => (
            <div
              key={`${hit.palaceIdx}-${hit.canon.ruleId}`}
              className="rounded-lg p-3.5 surface-elevated border border-[var(--accent-gold)]/45 space-y-2 text-[13.5px] leading-[1.8]"
            >
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="font-serif-editorial text-[14.5px] font-medium tone-gold">
                  雙星搭檔：{hit.canon.pairKey}
                </span>
                <span className="tag-slip pill-gold font-medium text-[11.5px]">
                  {hit.canon.patternName}
                </span>
              </div>
              <p className="text-[var(--text-main)]/95">{hit.canon.chemistry}</p>
              <p className="text-[13px] text-[var(--text-secondary)]">
                <span className="font-medium tone-jade">實用做法：</span>
                {hit.canon.modernGuidance}
              </p>
              {hit.canon.classicalQuote && (
                <details className="pt-1 border-t border-[var(--border-subtle)]/50">
                  <summary className="text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer select-none py-1 min-h-[40px] inline-flex items-center">
                    查看古書原文
                  </summary>
                  <p className="text-[12.5px] leading-[1.75] text-[var(--text-muted)] font-serif-editorial pt-1">
                    「{hit.canon.classicalQuote}」
                  </p>
                </details>
              )}
            </div>
          ))}
        </div>
      )}

      {/* 2. Major Stars Plain-Language Breakdown */}
      {activePalace.majorStars.length > 0 ? (
        <div className="space-y-2.5">
          {activePalace.majorStars.map((st) => {
            const starClassic = ZIWEI_STARS_DB[st.name];
            const baseReading =
              getPureStarInPalaceReading(st.name, activePalace.name) ||
              starClassic?.mingTrait ||
              ZIWEI_STAR_PLAIN[st.name] ||
              "核心主星能量進駐，主導這一宮的處事風格。";
            const grounded = composePalaceStarGroundedReading({
              starName: st.name,
              palaceName: palKey,
              baseReading,
              brightness: st.brightness,
              borrowed: st.borrowed,
              borrowedFrom: activePalace.borrowedFrom,
              mutagen: st.mutagen,
            });
            const brightInfo = explainBrightnessFriendly(st.brightness);
            const brightCls =
              brightInfo?.tone === "jade"
                ? "pill-jade"
                : brightInfo?.tone === "cinnabar"
                ? "pill-cinnabar"
                : brightInfo?.tone === "indigo"
                ? "pill-indigo"
                : "pill-gold";
            const mutagenInfo = st.mutagen ? explainMutagenPlain(st.mutagen) : null;

            return (
              <div
                key={st.name}
                className="text-[13.5px] leading-[1.82] text-[var(--text-main)]/95 surface-elevated rounded-lg px-3.5 py-3 space-y-2 border border-[var(--border-subtle)]/75"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-serif-editorial text-[15px] font-medium tone-cinnabar">
                      {st.name}
                    </span>
                    {st.borrowed && (
                      <span className="tag-slip pill-indigo font-medium text-[11.5px]">
                        借對宮星氣
                      </span>
                    )}
                    {brightInfo && (
                      <span
                        className={`tag-slip font-medium text-[11.5px] ${brightCls}`}
                        title={brightInfo.plain}
                      >
                        {brightInfo.label}
                      </span>
                    )}
                    {st.mutagen && (
                      <span
                        className={`tag-slip font-medium text-[11.5px] ${
                          SIHUA_BADGE[st.mutagen] || "pill-cinnabar"
                        }`}
                      >
                        生年化{st.mutagen}
                      </span>
                    )}
                  </div>
                  {starClassic && (
                    <span className="text-[11.5px] text-[var(--text-muted)]">
                      {starClassic.huaQi.split("（")[0]}
                    </span>
                  )}
                </div>

                {brightInfo && (
                  <p className="text-[12.5px] text-[var(--text-muted)] leading-[1.65]">
                    狀態提醒：{brightInfo.plain}
                  </p>
                )}

                <p className="text-[var(--text-main)]/95">{grounded.reading}</p>

                {mutagenInfo && (
                  <div className="rounded-md px-3 py-2 surface-card border border-[var(--border-subtle)] text-[12.5px] leading-[1.72] space-y-0.5">
                    <span className="font-medium tone-indigo block">{mutagenInfo.title}</span>
                    <span className="text-[var(--text-main)]/90">{mutagenInfo.plain}</span>
                    {starClassic?.siHuaNote && (
                      <span className="block text-[var(--text-secondary)] pt-0.5">
                        {starClassic.siHuaNote}
                      </span>
                    )}
                  </div>
                )}

                {grounded.classicalVerse && (
                  <details className="pt-1 border-t border-[var(--border-subtle)]/50">
                    <summary className="text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer select-none py-1 min-h-[40px] inline-flex items-center">
                      想看古書怎麼寫（{grounded.classicalSource}）
                    </summary>
                    <p className="text-[12.5px] leading-[1.75] text-[var(--text-muted)] font-serif-editorial pt-1">
                      「{grounded.classicalVerse}」
                    </p>
                  </details>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-lg p-3 surface-elevated border border-[var(--border-subtle)] text-[13px] text-[var(--text-muted)] leading-[1.75]">
          本宮沒有主星坐鎮，請參考上方「空宮借星說明」與對宮主星互動。
        </div>
      )}

      {/* 3. Helper & Friction Auxiliary Stars */}
      <div className="rounded-lg p-3.5 surface-elevated border border-[var(--border-subtle)] space-y-2.5 text-xs">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="font-medium tone-gold text-[13px]">身邊助力與阻力星</span>
          <span className="text-[var(--text-muted)] tabular-nums">
            助力星 {activeSynthesis.nativeBenefics.length} · 阻力／加速星{" "}
            {activeSynthesis.nativeMalefics.length}
          </span>
        </div>

        {activeSynthesis.nativeBenefics.length === 0 &&
        activeSynthesis.nativeMalefics.length === 0 ? (
          <p className="text-[13px] text-[var(--text-muted)] leading-[1.75]">
            這一宮沒有落入六吉輔或六煞星，星情比較單純，主要跟著主星與三方四正節奏走。
          </p>
        ) : (
          <div className="space-y-2.5">
            {activeSynthesis.nativeBenefics.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[12px] font-medium tone-jade">
                  助力星（吉輔 · {activeSynthesis.nativeBenefics.length}）
                </div>
                {activeSynthesis.nativeBenefics.map((b) => (
                  <div
                    key={b.name}
                    className="rounded-lg px-3 py-2.5 bg-[var(--accent-jade)]/8 border border-[var(--accent-jade)]/22 text-[13px] leading-[1.78]"
                  >
                    <span className="font-medium tone-jade">
                      {b.name}
                      {b.brightness ? `（${b.brightness}）` : ""}
                      {b.mutagen ? `・生年化${b.mutagen}` : ""}：
                    </span>
                    <span className="text-[var(--text-main)]/92">
                      {describeAuxStarInPalace(b.name, activePalace.name, b.brightness) ||
                        b.plainNote}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeSynthesis.nativeMalefics.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[12px] font-medium tone-cinnabar">
                  阻力／加速星（六煞 · {activeSynthesis.nativeMalefics.length}）
                </div>
                {activeSynthesis.nativeMalefics.map((m) => (
                  <div
                    key={m.name}
                    className="rounded-lg px-3 py-2.5 bg-[var(--accent-cinnabar)]/7 border border-[var(--accent-cinnabar)]/20 text-[13px] leading-[1.78]"
                  >
                    <span className="font-medium tone-cinnabar">
                      {m.name}
                      {m.brightness ? `（${m.brightness}）` : ""}：
                    </span>
                    <span className="text-[var(--text-main)]/92">
                      {describeAuxStarInPalace(m.name, activePalace.name, m.brightness) ||
                        m.plainNote}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 4. XuanWei Canon Hits (max 2 plain-first cards, verse collapsed) */}
      {xuanWeiPalaceHits.length > 0 && (
        <div className="space-y-2">
          <div className="text-[12px] font-medium text-[var(--text-muted)]">
            古籍專條提示（《斗數宣微》）
          </div>
          {xuanWeiPalaceHits.slice(0, 2).map((hit) => {
            const pillTone =
              hit.entry.tone === "jade"
                ? "pill-jade"
                : hit.entry.tone === "cinnabar"
                ? "pill-cinnabar"
                : hit.entry.tone === "indigo"
                ? "pill-indigo"
                : "pill-gold";
            return (
              <div
                key={`${hit.entry.ruleId}-${hit.palaceIndex}`}
                className="rounded-lg p-3 surface-elevated border border-[var(--border-subtle)] space-y-1.5 text-[13px] leading-[1.78]"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-medium text-[var(--text-main)]">{hit.entry.title}</span>
                  <span className={`tag-slip text-[11.5px] font-medium ${pillTone}`}>
                    {hit.entry.sourceBook}
                  </span>
                </div>
                <p className="text-[var(--text-secondary)]">{hit.plainReading}</p>
                <p className="text-[12.5px] tone-jade">
                  實用建議：{hit.entry.modernAction}
                </p>
                <details className="pt-1 border-t border-[var(--border-subtle)]/50">
                  <summary className="text-xs text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer select-none py-1 min-h-[40px] inline-flex items-center">
                    查看古書原文
                  </summary>
                  <p className="text-[12.5px] leading-[1.75] text-[var(--text-muted)] font-serif-editorial pt-1">
                    「{hit.entry.originalVerse}」
                  </p>
                </details>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
