"use client";

import React from "react";
import { AlertTriangle, Scale } from "lucide-react";
import type { ZiWeiPalaceView, ZiWeiResult } from "@/lib/types";
import type { ZiWeiFlyingStarMasterReport } from "@/lib/engines/ziweiFlyingStarMasterEngine";
import type { buildZiWeiDirectRiskBrief } from "@/lib/data/baziZiweiDirectRiskDB";
import type { computeZiWeiFlyingSiHua } from "@/lib/data/ziweiSiHuaFeiXingDB";
import { TermExplain } from "@/components/common/TermExplain";
import { normalizePalaceKey, shortPalaceLabel } from "./ziweiHelpers";
import { explainMutagenPlain } from "./ziweiPlainDictionary";

export interface ZiWeiPalaceRiskFlyingTabProps {
  ziwei: ZiWeiResult;
  activePalace: ZiWeiPalaceView;
  activeDirectRisk: ReturnType<typeof buildZiWeiDirectRiskBrief>;
  palaceOverlay: ZiWeiFlyingStarMasterReport["layeredOverlays"][number] | null;
  palaceSelfHuas: (
    | ZiWeiFlyingStarMasterReport["outwardSelfHua"][number]
    | ZiWeiFlyingStarMasterReport["inwardSelfHua"][number]
  )[];
  activePalaceFly: ReturnType<typeof computeZiWeiFlyingSiHua>;
  palaceTwoHop: ZiWeiFlyingStarMasterReport["twoHopChains"][number] | null;
  palaceHiddenPartner: ZiWeiFlyingStarMasterReport["hiddenPartners"][number] | null;
  schoolBadge: string;
  onSelectPalace: (idx: number) => void;
}

export function ZiWeiPalaceRiskFlyingTab({
  ziwei,
  activePalace,
  activeDirectRisk,
  palaceOverlay,
  palaceSelfHuas,
  activePalaceFly,
  palaceTwoHop,
  palaceHiddenPartner,
  schoolBadge,
  onSelectPalace,
}: ZiWeiPalaceRiskFlyingTabProps) {
  const palFull = normalizePalaceKey(activePalace.name);

  return (
    <div className="space-y-3.5">
      {/* 1. Direct Risk Briefing */}
      {activeDirectRisk.items.length > 0 ? (
        <div className="rounded-lg p-3.5 bg-[var(--accent-cinnabar)]/[0.03] border border-[var(--accent-cinnabar)]/25 space-y-2.5 text-xs">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="tone-cinnabar font-medium flex items-center gap-1.5 text-[13px]">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              這一宮最該避開的坑
            </span>
            <span className="text-[11.5px] px-2 py-0.5 rounded-full pill-cinnabar font-medium">
              {activeDirectRisk.items.length} 項提醒
            </span>
          </div>
          <p className="text-[13px] leading-[1.8] text-[var(--text-main)]/90">
            {activeDirectRisk.opening}
          </p>
          <div className="space-y-2">
            {activeDirectRisk.items.map((item) => (
              <div
                key={item.id}
                className="rounded-lg p-3 bg-[var(--bg-card)] border border-[var(--border-subtle)] space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-medium text-[13px] text-[var(--text-main)]">
                    {item.title}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-[11.5px] px-2 py-0.5 rounded-full border border-[var(--border-subtle)] text-[var(--text-muted)] font-medium">
                      {item.badge}
                    </span>
                    <span
                      className={`text-[11.5px] px-2 py-0.5 rounded-full font-medium ${
                        item.severity === "高警戒" ? "pill-cinnabar" : "pill-gold"
                      }`}
                    >
                      {item.severity}
                    </span>
                  </div>
                </div>
                <p className="text-[13px] leading-[1.78] text-[var(--text-main)]/92">
                  <span className="font-medium tone-cinnabar">容易踩的坑：</span>
                  {item.whatGoesWrong}
                </p>
                <p className="text-[13px] leading-[1.78] text-[var(--text-main)]/92 pt-1 border-t border-[var(--border-subtle)]/60">
                  <span className="font-medium tone-jade">具體做法：</span>
                  {item.howToAvoid}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="rounded-lg p-3.5 surface-elevated border border-[var(--border-subtle)] text-[13px] leading-[1.75] text-[var(--text-secondary)]">
          這一宮目前沒有明顯的高風險星曜疊加，照著平常穩定的節奏推進即可。
        </div>
      )}

      {/* 2. Layered Overlay & Self-Hua Plain Explainer */}
      <div className="surface-elevated rounded-lg p-3.5 border border-[var(--border-subtle)] space-y-2.5 text-xs">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="font-medium text-[13px] text-[var(--text-main)] flex items-center gap-1.5">
              <Scale className="w-3.5 h-3.5 tone-gold shrink-0" />
              流年疊宮與自化提醒
            </span>
            {palaceOverlay && (
              <span
                className={`text-[11.5px] px-2 py-0.5 rounded font-medium ${
                  palaceOverlay.severity === "高壓疊忌"
                    ? "pill-cinnabar"
                    : palaceOverlay.severity === "祿忌交戰"
                    ? "pill-ochre"
                    : palaceOverlay.severity === "雙祿共振"
                    ? "pill-jade"
                    : "pill-gold"
                }`}
              >
                {palaceOverlay.severity}
              </span>
            )}
          </div>
          <p className="text-[12px] text-[var(--text-muted)] leading-[1.7]">
            白話理解：「自化」代表能量在這一宮裡面自己流動——往外散時記得先定規則留住成果，往內拉時則容易因外在環境推一把而出現轉折。
          </p>
        </div>

        {!palaceOverlay && palaceSelfHuas.length === 0 ? (
          <p className="text-[13px] text-[var(--text-muted)] leading-[1.75]">
            今年這一宮沒有三代四化疊加，也沒有自化波動，整體運作平穩。
          </p>
        ) : (
          <div className="space-y-2">
            {palaceOverlay && (
              <div className="rounded-lg p-3 surface-card border border-[var(--border-subtle)] space-y-1">
                <div className="text-[12px] font-medium text-[var(--text-muted)]">
                  疊加組合：{palaceOverlay.layers.join(" × ")}
                </div>
                <p className="text-[13px] leading-[1.78] text-[var(--text-main)]/92">
                  {palaceOverlay.reading}
                </p>
              </div>
            )}
            {palaceSelfHuas.map((sh, i) => {
              const mInfo = explainMutagenPlain(sh.mutagen);
              return (
                <div
                  key={`${sh.direction}-${sh.star}-${sh.mutagen}-${i}`}
                  className="rounded-lg p-3 surface-card border border-[var(--border-subtle)] text-[13px] leading-[1.78] text-[var(--text-secondary)] space-y-1"
                >
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`text-[11.5px] px-2 py-0.5 rounded font-medium ${
                        sh.mutagen === "忌"
                          ? "pill-cinnabar"
                          : sh.mutagen === "祿"
                          ? "pill-jade"
                          : sh.mutagen === "權"
                          ? "pill-gold"
                          : "pill-indigo"
                      }`}
                    >
                      {sh.star} · {sh.direction}
                      {sh.mutagen}
                    </span>
                    <span className="text-[11.5px] text-[var(--text-muted)]">
                      （{mInfo.title}）
                    </span>
                  </div>
                  <p className="text-[var(--text-main)]/90">{sh.reading}</p>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 3. One-Hop Palace-Stem Flying SiHua */}
      {activePalaceFly && (
        <div className="rounded-lg p-3.5 surface-elevated border border-[var(--border-subtle)] space-y-2.5 text-xs">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-[13px] tone-cinnabar font-medium inline-flex items-center gap-1 flex-wrap">
              <span>這一宮把能量送去哪裡</span>
              <TermExplain term="飛星四化" className="font-medium tone-cinnabar" />
            </span>
            <span className="text-[11.5px] text-[var(--text-muted)]">{schoolBadge}</span>
          </div>
          <p className="text-[13px] leading-[1.78] text-[var(--text-secondary)]">
            {palFull}（{activePalace.heavenlyStem}干）會把四種能量分別投射到下面四個宮位，點一下可直接跳過去看：
          </p>
          <div className="grid grid-cols-1 gap-2">
            {activePalaceFly.traces.map((tr) => {
              const singleMut = tr.sihua.replace("化", "");
              const mInfo = explainMutagenPlain(singleMut);
              const badgeCls =
                tr.sihua === "化祿"
                  ? "pill-jade"
                  : tr.sihua === "化權"
                  ? "pill-gold"
                  : tr.sihua === "化科"
                  ? "pill-indigo"
                  : "pill-cinnabar";
              return (
                <button
                  key={`pal-${tr.sihua}-${tr.star}`}
                  type="button"
                  onClick={() => {
                    const target = ziwei.palaces.find((p) => p.name === tr.targetPalace);
                    if (target) onSelectPalace(target.index);
                  }}
                  className="min-h-[44px] w-full rounded-lg px-3 py-2.5 surface-card border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-left cursor-pointer touch-manipulation transition-all active:scale-[0.99] space-y-1"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className={`tag-slip ${badgeCls} text-[11.5px] font-medium`}>
                      {mInfo.title}（{tr.star}）
                    </span>
                    <span className="text-[12.5px] font-medium text-[var(--text-main)]">
                      飛入【{tr.targetPalaceShort}】
                      {tr.isSelfTransform
                        ? "（本宮自化）"
                        : tr.clashPalace
                        ? ` · 牽動對宮${tr.clashPalace}`
                        : ""}{" "}
                      ▸
                    </span>
                  </div>
                  <p className="text-[13px] leading-[1.72] text-[var(--text-secondary)]">
                    {tr.actionTip || tr.classicalCue}
                  </p>
                </button>
              );
            })}
          </div>
          <p className="text-[11.5px] text-[var(--text-muted)]">
            天干飛化口訣：{shortPalaceLabel(activePalace.name)}干{activePalace.heavenlyStem} —{" "}
            {activePalaceFly.formula}
          </p>
        </div>
      )}

      {/* 4. Collapsed Advanced 2-Hop Chains & Hidden Partner */}
      {(palaceTwoHop || palaceHiddenPartner) && (
        <details className="rounded-lg p-3.5 surface-elevated border border-[var(--border-subtle)] text-xs">
          <summary className="cursor-pointer select-none font-medium text-[13px] text-[var(--text-main)] min-h-[40px] flex items-center justify-between gap-2">
            <span>進階追蹤：二段飛星串聯 × 暗合宮連動</span>
            <span className="text-[11.5px] text-[var(--text-muted)]">展開查看</span>
          </summary>
          <div className="pt-3 mt-2 border-t border-[var(--border-subtle)]/60 space-y-2.5">
            <p className="text-[12px] text-[var(--text-muted)] leading-[1.7]">
              二段飛星會繼續追蹤這股能量轉手後最後落在哪裡；暗合宮則是地支六合在背後互相呼應的隱藏夥伴。
            </p>

            {palaceTwoHop?.luToJi && (
              <div className="rounded-lg p-2.5 surface-card border border-[var(--accent-jade)]/30 space-y-1.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="tag-slip pill-jade text-[11.5px] font-medium">
                    祿轉忌歸藏
                  </span>
                  <span className="text-[12px] text-[var(--text-main)]">
                    {palaceTwoHop.palaceName}
                    {palaceTwoHop.luToJi.steps.map((st, idx) => (
                      <button
                        key={`lu2ji-${idx}-${st.toPalaceIndex}`}
                        type="button"
                        onClick={() => onSelectPalace(st.toPalaceIndex)}
                        className="min-h-[40px] ml-1 px-2.5 py-0.5 rounded-md bg-[var(--accent-jade)]/10 hover:bg-[var(--accent-jade)]/20 cursor-pointer touch-manipulation text-[var(--text-main)]"
                      >
                        → {st.toPalaceName}（{st.star}
                        {st.mutagen}）
                      </button>
                    ))}
                  </span>
                </div>
                <p className="text-[12.5px] leading-[1.72] text-[var(--text-secondary)]">
                  {palaceTwoHop.luToJi.summary}
                </p>
              </div>
            )}

            {palaceTwoHop?.jiToJi && (
              <div className="rounded-lg p-2.5 surface-card border border-[var(--accent-cinnabar)]/25 space-y-1.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="tag-slip pill-cinnabar text-[11.5px] font-medium">
                    忌轉忌連鎖
                  </span>
                  <span className="text-[12px] text-[var(--text-main)]">
                    {palaceTwoHop.palaceName}
                    {palaceTwoHop.jiToJi.steps.map((st, idx) => (
                      <button
                        key={`ji2ji-${idx}-${st.toPalaceIndex}`}
                        type="button"
                        onClick={() => onSelectPalace(st.toPalaceIndex)}
                        className="min-h-[40px] ml-1 px-2.5 py-0.5 rounded-md bg-[var(--accent-cinnabar)]/10 hover:bg-[var(--accent-cinnabar)]/20 cursor-pointer touch-manipulation text-[var(--text-main)]"
                      >
                        → {st.toPalaceName}（{st.star}
                        {st.mutagen}）
                      </button>
                    ))}
                  </span>
                </div>
                <p className="text-[12.5px] leading-[1.72] text-[var(--text-secondary)]">
                  {palaceTwoHop.jiToJi.summary}
                </p>
              </div>
            )}

            {palaceHiddenPartner && (
              <button
                type="button"
                onClick={() => onSelectPalace(palaceHiddenPartner.partnerIndex)}
                className="min-h-[44px] w-full text-left rounded-lg p-3 surface-card border border-dashed border-[var(--border-strong)] hover:border-[var(--accent-gold)] cursor-pointer touch-manipulation space-y-1"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-medium text-[var(--text-main)]">
                    暗合夥伴：{palaceHiddenPartner.palaceBranch}
                    {palaceHiddenPartner.partnerBranch}六合 → {palaceHiddenPartner.partnerName} ▸
                  </span>
                  <span className="tag-slip pill-gold text-[11.5px] font-medium">
                    {palaceHiddenPartner.relationTag}
                  </span>
                </div>
                <p className="text-[12.5px] leading-[1.7] text-[var(--text-secondary)]">
                  {palaceHiddenPartner.note}
                </p>
              </button>
            )}
          </div>
        </details>
      )}
    </div>
  );
}
