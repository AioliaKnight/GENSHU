"use client";

import React, { useMemo, useState } from "react";
import type { ZiWeiPalaceView, ZiWeiResult } from "@/lib/types";
import {
  analyzeZiWeiFlyingStarMaster,
  type ZiWeiFlyingStarMasterReport,
} from "@/lib/engines/ziweiFlyingStarMasterEngine";
import type { ZiWeiMonthlySlot } from "@/lib/engines/ziweiHoroscopeEngine";
import {
  auditZiweiDualStars,
  type ZiweiDualStarAuditResult,
} from "@/lib/data/ziweiDualStar24DB";
import { TermExplain } from "@/components/common/TermExplain";
import { synthesizePalaceAdjectiveAndGods } from "@/lib/data/ziweiAdjectiveStarsDB";
import { computeZiWeiFlyingSiHua } from "@/lib/data/ziweiSiHuaFeiXingDB";
import { synthesizePalaceReading } from "@/lib/data/ziweiSynthesisDB";
import { getPalacePureStrengthWatchout } from "@/lib/data/ziweiTwelvePalacesDB";
import { buildZiWeiDirectRiskBrief } from "@/lib/data/baziZiweiDirectRiskDB";
import { buildPalaceXingXingFuBrief } from "@/lib/data/ziweiXingXingFuDB";
import { matchZiWeiXuanWeiCanons } from "@/lib/data/ziweiXuanWeiCanonDB";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  Layers,
  MessageCircle,
  Orbit,
  Sparkles,
  X,
} from "lucide-react";
import { ClassicalProseBlock } from "@/components/common/ClassicalProseBlock";
import {
  CLOCKWISE_SINGLE,
  MALEFIC_MINOR_SET,
  PALACE_MEANING,
  normalizePalaceKey,
  shortPalaceLabel,
} from "./ziweiHelpers";
import {
  PLAIN_PALACE_QUESTION,
  explainOverlayRolePlain,
  explainSpecialPalacePlain,
} from "./ziweiPlainDictionary";
import { ZiWeiPalaceStarsTab } from "./ZiWeiPalaceStarsTab";
import { ZiWeiPalaceRiskFlyingTab } from "./ZiWeiPalaceRiskFlyingTab";
import { ZiWeiPalaceAuraAdjTab } from "./ZiWeiPalaceAuraAdjTab";

export type InspectorTab = "stars" | "risk_flying" | "adj_gods";

export interface ZiWeiPalaceInspectorProps {
  ziwei: ZiWeiResult;
  activePalace: ZiWeiPalaceView;
  sanFangIndices: number[];
  decadalMingIdx: number;
  yearlyMingIdx: number;
  isSheet: boolean;
  showAllAdjectives: boolean;
  inspectedAdjStar: string | null;
  flyingMaster?: ZiWeiFlyingStarMasterReport;
  dualStarAudit?: ZiweiDualStarAuditResult;
  activeMonthSlot?: ZiWeiMonthlySlot | null;
  activeDecadalOverride?: ZiWeiPalaceView | null;
  onToggleShowAllAdjectives: () => void;
  onInspectAdjStar: (starName: string | null) => void;
  onSelectPalace: (idx: number) => void;
  onStepPalace: (delta: number) => void;
  onCloseSheet?: () => void;
}

export function ZiWeiPalaceInspector({
  ziwei,
  activePalace,
  sanFangIndices,
  decadalMingIdx,
  yearlyMingIdx,
  isSheet,
  showAllAdjectives,
  inspectedAdjStar,
  flyingMaster,
  dualStarAudit,
  activeMonthSlot,
  activeDecadalOverride,
  onToggleShowAllAdjectives,
  onInspectAdjStar,
  onSelectPalace,
  onStepPalace,
  onCloseSheet,
}: ZiWeiPalaceInspectorProps) {
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>("stars");

  const palKey = normalizePalaceKey(activePalace.name);

  const activeSynthesis = useMemo(
    () => synthesizePalaceReading(ziwei.palaces, activePalace.index),
    [ziwei.palaces, activePalace.index]
  );
  const activePureSW = useMemo(
    () => getPalacePureStrengthWatchout(ziwei, activePalace.index),
    [ziwei, activePalace.index]
  );
  const activeDirectRisk = useMemo(
    () => buildZiWeiDirectRiskBrief(ziwei, activePalace),
    [ziwei, activePalace]
  );
  const activeFlyingMaster = useMemo(
    () => flyingMaster ?? analyzeZiWeiFlyingStarMaster(ziwei),
    [flyingMaster, ziwei]
  );
  const resolvedDualAudit = useMemo(
    () => dualStarAudit ?? auditZiweiDualStars(ziwei.palaces),
    [dualStarAudit, ziwei.palaces]
  );
  const palaceDualHits = useMemo(
    () => resolvedDualAudit.allHits.filter((h) => h.palaceIdx === activePalace.index),
    [resolvedDualAudit.allHits, activePalace.index]
  );
  const xuanWeiPalaceHits = useMemo(() => {
    if (activeSynthesis.xuanWeiHits && activeSynthesis.xuanWeiHits.length > 0) {
      return activeSynthesis.xuanWeiHits;
    }
    return matchZiWeiXuanWeiCanons(ziwei.palaces).filter(
      (h) => h.palaceIndex === activePalace.index
    );
  }, [activeSynthesis.xuanWeiHits, ziwei.palaces, activePalace.index]);

  const palaceSelfHuas = useMemo(
    () =>
      [...activeFlyingMaster.outwardSelfHua, ...activeFlyingMaster.inwardSelfHua].filter(
        (sh) => sh.palaceIndex === activePalace.index
      ),
    [activeFlyingMaster, activePalace.index]
  );
  const palaceOverlay = useMemo(
    () =>
      activeFlyingMaster.layeredOverlays.find((ov) => ov.palaceIndex === activePalace.index) || null,
    [activeFlyingMaster, activePalace.index]
  );
  const palaceHiddenPartner = useMemo(
    () =>
      activeFlyingMaster.hiddenPartners.find((h) => h.palaceIndex === activePalace.index) || null,
    [activeFlyingMaster, activePalace.index]
  );
  const palaceTwoHop = useMemo(
    () =>
      activeFlyingMaster.twoHopChains.find((c) => c.palaceIndex === activePalace.index) || null,
    [activeFlyingMaster, activePalace.index]
  );
  const xingXingFuBrief = useMemo(
    () => buildPalaceXingXingFuBrief(activePalace),
    [activePalace]
  );

  const activeDecadalRole = CLOCKWISE_SINGLE[(activePalace.index - decadalMingIdx + 12) % 12];
  const activeYearlyRole = CLOCKWISE_SINGLE[(activePalace.index - yearlyMingIdx + 12) % 12];
  const activePalaceFly = useMemo(
    () =>
      computeZiWeiFlyingSiHua(
        ziwei.palaces,
        `${palKey}干`,
        activePalace.name,
        activePalace.heavenlyStem,
        ziwei.siHuaSchool
      ),
    [ziwei.palaces, palKey, activePalace.name, activePalace.heavenlyStem, ziwei.siHuaSchool]
  );
  const activeAdjGods = useMemo(
    () => synthesizePalaceAdjectiveAndGods(activePalace, ziwei.palaces),
    [activePalace, ziwei.palaces]
  );
  const activeAdjDetail = useMemo(
    () =>
      inspectedAdjStar
        ? activeAdjGods.stars.find((s) => s.entry.name === inspectedAdjStar) || null
        : null,
    [inspectedAdjStar, activeAdjGods.stars]
  );

  const emptyPalaceInfo = useMemo(() => {
    if (!activePalace.isEmptyPalace) return null;
    const oppPal = ziwei.palaces[(activePalace.index + 6) % 12];
    const oppSha = oppPal
      ? Array.from(
          new Set(
            [...oppPal.minorStars.map((s) => s.name), ...oppPal.adjectiveStars].filter((n) =>
              MALEFIC_MINOR_SET.has(n)
            )
          )
        )
      : [];
    const ratio = oppSha.length > 0 ? 50 : 70;
    const borrowedNames = activePalace.majorStars.map((s) => s.name);
    const fromName = normalizePalaceKey(activePalace.borrowedFrom || oppPal?.name || "對宮");
    return { fromName, borrowedNames, oppSha, ratio };
  }, [activePalace, ziwei.palaces]);

  const monthMatchesHere =
    activeMonthSlot && activeMonthSlot.palaceIndex === activePalace.index;

  const riskBadgeCount =
    activeDirectRisk.items.length + (palaceOverlay ? 1 : 0) + palaceSelfHuas.length;

  const verdictToneCls =
    activeSynthesis.tone === "jade"
      ? "pill-jade"
      : activeSynthesis.tone === "cinnabar"
      ? "pill-cinnabar"
      : activeSynthesis.tone === "indigo"
      ? "pill-indigo"
      : "pill-gold";

  const schoolBadge =
    ziwei.siHuaSchool === "quanshu" ? "全書古典派" : "中州／三合派";

  return (
    <div className="space-y-4">
      {/* BLOCK 1: Clean Palace Title + Plain Question + 40x40 Navigation */}
      <div className="flex items-start justify-between gap-2.5">
        <div className="min-w-0 space-y-1.5">
          <div className="flex items-center gap-1.5 flex-wrap">
            <h3 className="font-serif-editorial text-xl font-medium tone-cinnabar leading-tight">
              {palKey}
              <span className="ml-1.5 font-mono text-sm font-medium tone-gold">
                {activePalace.heavenlyStem}
                {activePalace.earthlyBranch}
              </span>
            </h3>
            {activePalace.isBodyPalace && (
              <span className="text-[11.5px] px-2 py-0.5 rounded seal-stamp font-medium">
                身宮
              </span>
            )}
            {activePalace.isOriginalPalace && (
              <span className="text-[11.5px] px-2 py-0.5 rounded pill-gold font-medium">
                來因宮
              </span>
            )}
            {emptyPalaceInfo && (
              <span className="text-[11.5px] px-2 py-0.5 rounded pill-indigo font-medium">
                空宮借星 {emptyPalaceInfo.ratio}%
              </span>
            )}
          </div>
          <p className="text-[13.5px] leading-[1.75] text-[var(--text-secondary)]">
            {PLAIN_PALACE_QUESTION[palKey] || PALACE_MEANING[palKey]}
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onStepPalace(-1)}
            aria-label="上一宮"
            className="min-w-[40px] min-h-[40px] rounded-lg surface-elevated border border-[var(--border-subtle)] flex items-center justify-center hover:border-[var(--border-strong)] cursor-pointer touch-manipulation active:scale-95"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onStepPalace(1)}
            aria-label="下一宮"
            className="min-w-[40px] min-h-[40px] rounded-lg surface-elevated border border-[var(--border-subtle)] flex items-center justify-center hover:border-[var(--border-strong)] cursor-pointer touch-manipulation active:scale-95"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          {isSheet && onCloseSheet && (
            <button
              type="button"
              onClick={onCloseSheet}
              aria-label="關閉宮位抽屜"
              className="min-w-[40px] min-h-[40px] rounded-lg pill-cinnabar flex items-center justify-center cursor-pointer touch-manipulation"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* BLOCK 2: Plain Decadal / Yearly Role Context (+ Active Monthly Match) */}
      <div className="rounded-lg px-3.5 py-2.5 surface-elevated border border-[var(--border-subtle)] space-y-1.5 text-[12.5px] leading-[1.7]">
        <div className="text-[11.5px] text-[var(--text-muted)] tabular-nums">
          人生階段：{activePalace.decadalRange[0]}–{activePalace.decadalRange[1]}歲大限
          {activeDecadalOverride ? "（目前為自選檢視的大限）" : ""}
        </div>
        <p className="text-[var(--text-main)]/92">
          <span className="font-medium tone-gold">十年角色：</span>
          {explainOverlayRolePlain(activeDecadalRole, "decadal")}
        </p>
        <p className="text-[var(--text-main)]/92">
          <span className="font-medium tone-jade">今年角色：</span>
          {explainOverlayRolePlain(activeYearlyRole, "yearly", ziwei.targetYearInfo.year)}
        </p>

        {monthMatchesHere && activeMonthSlot && (
          <div className="pt-2 mt-1.5 border-t border-[var(--accent-jade)]/30 space-y-0.5">
            <div className="flex items-center gap-1.5 font-medium tone-jade">
              <Calendar className="w-3.5 h-3.5 shrink-0" />
              <span>
                你選中的農曆【{activeMonthSlot.monthLabel}（{activeMonthSlot.monthStem}
                {activeMonthSlot.monthBranch}）】流月命宮正好走入這裡
              </span>
            </div>
            <p className="text-[var(--text-main)]/92">{activeMonthSlot.verdict}</p>
          </div>
        )}
      </div>

      {/* BLOCK 3: Plain-Language Verdict Card + Special Palace Notes + 3 Clean Cards */}
      <div className="editorial-callout callout-gold space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="text-[13px] font-medium tone-gold flex items-center gap-1.5">
            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
            白話秒懂【{palKey}】
          </span>
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className={`tag-slip font-medium text-[11.5px] ${verdictToneCls}`}>
              {activeSynthesis.headline}
            </span>
            {activeSynthesis.clamps.map((cl) => (
              <span
                key={cl.label}
                className={`tag-slip font-medium text-[11.5px] ${
                  cl.isPositive ? "pill-jade" : "pill-cinnabar"
                }`}
              >
                {cl.label}
              </span>
            ))}
            <TermExplain term="廟旺落陷" className="text-xs tone-indigo font-medium" />
          </div>
        </div>

        <div className="text-[14px] leading-[1.85]">
          <ClassicalProseBlock
            canon={activeSynthesis.classicalBasis?.verse}
            citation={activeSynthesis.classicalBasis?.source}
            bridge={activeSynthesis.plainSummary}
            fallbackText={activeSynthesis.plainSummary}
            canonDrawerTitle="想看古書怎麼寫"
            collapsibleCanon
            plainFirst
          />
        </div>

        {/* Special Palace Plain Explainers (Empty / Body / Original) */}
        {(emptyPalaceInfo || activePalace.isBodyPalace || activePalace.isOriginalPalace) && (
          <div className="space-y-2">
            {emptyPalaceInfo && (() => {
              const info = explainSpecialPalacePlain("empty", emptyPalaceInfo);
              return (
                <div className="rounded-lg p-3 bg-[var(--accent-cyan-bg)] border border-[var(--accent-cyan)]/35 space-y-1 text-[12.5px] leading-[1.75]">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="font-medium tone-indigo">{info.title}</span>
                    <span className="tag-slip pill-indigo font-mono font-medium text-[11.5px]">
                      {info.badge}
                    </span>
                  </div>
                  <p className="text-[var(--text-main)]/92">{info.body}</p>
                </div>
              );
            })()}
            {(activePalace.isBodyPalace || activePalace.isOriginalPalace) && (
              <div className="flex flex-col gap-1.5 text-[12.5px] leading-[1.7]">
                {activePalace.isBodyPalace && (() => {
                  const info = explainSpecialPalacePlain("body");
                  return (
                    <div className="rounded-lg px-3 py-2 surface-card border border-[var(--border-subtle)]">
                      <span className="font-medium tone-cinnabar">{info.title}：</span>
                      <span className="text-[var(--text-secondary)]">{info.body}</span>
                    </div>
                  );
                })()}
                {activePalace.isOriginalPalace && (() => {
                  const info = explainSpecialPalacePlain("original");
                  return (
                    <div className="rounded-lg px-3 py-2 surface-card border border-[var(--border-subtle)]">
                      <span className="font-medium tone-gold">{info.title}：</span>
                      <span className="text-[var(--text-secondary)]">{info.body}</span>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 gap-2 text-[13.5px] leading-[1.78]">
          <div className="rounded-lg px-3.5 py-2.5 bg-[var(--accent-jade)]/8 border border-[var(--accent-jade)]/22">
            <span className="tone-jade font-medium text-xs block mb-0.5">你的優勢</span>
            <span className="text-[var(--text-main)]/95">{activePureSW.strength}</span>
          </div>
          <div className="rounded-lg px-3.5 py-2.5 bg-[var(--accent-cinnabar)]/7 border border-[var(--accent-cinnabar)]/20">
            <span className="tone-cinnabar font-medium text-xs block mb-0.5">容易踩的坑</span>
            <span className="text-[var(--text-main)]/95">{activePureSW.watchout}</span>
          </div>
          <div className="rounded-lg px-3.5 py-2.5 surface-card border border-[var(--border-subtle)] border-l-2 border-l-[var(--accent-cyan)]">
            <span className="tone-indigo font-medium text-xs block mb-0.5">最實用的做法</span>
            <span className="text-[var(--text-main)]/95">{activeSynthesis.actionCue}</span>
          </div>
        </div>
      </div>

      {/* BLOCK 4: 3 Plain Tabs */}
      <div
        role="tablist"
        aria-label="宮位詳解分頁"
        className="grid grid-cols-3 gap-1 p-1 rounded-lg surface-elevated border border-[var(--border-subtle)] text-xs"
      >
        <button
          type="button"
          role="tab"
          aria-selected={inspectorTab === "stars"}
          onClick={() => setInspectorTab("stars")}
          className={`min-h-[40px] px-2 py-1.5 rounded-md font-medium cursor-pointer touch-manipulation transition-all flex items-center justify-center gap-1 ${
            inspectorTab === "stars"
              ? "btn-imperial"
              : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 shrink-0 hidden sm:inline" />
          <span>星曜白話</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={inspectorTab === "risk_flying"}
          onClick={() => setInspectorTab("risk_flying")}
          className={`min-h-[40px] px-2 py-1.5 rounded-md font-medium cursor-pointer touch-manipulation transition-all flex items-center justify-center gap-1 ${
            inspectorTab === "risk_flying"
              ? "btn-imperial"
              : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
          }`}
        >
          <Orbit className="w-3.5 h-3.5 shrink-0 hidden sm:inline" />
          <span>提醒與飛星</span>
          {riskBadgeCount > 0 && (
            <span
              className={`px-1.5 rounded-full text-[11.5px] font-mono tabular-nums ${
                inspectorTab === "risk_flying" ? "bg-black/20" : "pill-cinnabar"
              }`}
            >
              {riskBadgeCount}
            </span>
          )}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={inspectorTab === "adj_gods"}
          onClick={() => setInspectorTab("adj_gods")}
          className={`min-h-[40px] px-2 py-1.5 rounded-md font-medium cursor-pointer touch-manipulation transition-all flex items-center justify-center gap-1 ${
            inspectorTab === "adj_gods"
              ? "btn-imperial"
              : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
          }`}
        >
          <Layers className="w-3.5 h-3.5 shrink-0 hidden sm:inline" />
          <span>氣質與雜曜</span>
          {activeAdjGods.stars.length > 0 && (
            <span
              className={`px-1.5 rounded-full text-[11.5px] font-mono tabular-nums ${
                inspectorTab === "adj_gods" ? "bg-black/20" : "surface-card"
              }`}
            >
              {activeAdjGods.stars.length}
            </span>
          )}
        </button>
      </div>

      {inspectorTab === "stars" && (
        <ZiWeiPalaceStarsTab
          activePalace={activePalace}
          activeSynthesis={activeSynthesis}
          palaceDualHits={palaceDualHits}
          xuanWeiPalaceHits={xuanWeiPalaceHits}
        />
      )}

      {inspectorTab === "risk_flying" && (
        <ZiWeiPalaceRiskFlyingTab
          ziwei={ziwei}
          activePalace={activePalace}
          activeDirectRisk={activeDirectRisk}
          palaceOverlay={palaceOverlay}
          palaceSelfHuas={palaceSelfHuas}
          activePalaceFly={activePalaceFly}
          palaceTwoHop={palaceTwoHop}
          palaceHiddenPartner={palaceHiddenPartner}
          schoolBadge={schoolBadge}
          onSelectPalace={onSelectPalace}
        />
      )}

      {inspectorTab === "adj_gods" && (
        <ZiWeiPalaceAuraAdjTab
          xingXingFuBrief={xingXingFuBrief}
          activeAdjGods={activeAdjGods}
          showAllAdjectives={showAllAdjectives}
          inspectedAdjStar={inspectedAdjStar}
          activeAdjDetail={activeAdjDetail}
          onToggleShowAllAdjectives={onToggleShowAllAdjectives}
          onInspectAdjStar={onInspectAdjStar}
        />
      )}

      {/* BLOCK 5: Related Palaces Cross-Reference Jump Chips */}
      <div className="pt-3 border-t border-[var(--border-subtle)]/80 space-y-2">
        <div className="flex items-start gap-1.5 text-[12px] leading-[1.65] text-[var(--text-muted)]">
          <Compass className="w-3.5 h-3.5 tone-gold shrink-0 mt-0.5" />
          <span>
            <span className="font-medium text-[var(--text-main)]">相關宮位對照：</span>
            看一個宮位不能只看自己，對面與三角聯動的宮位也會互相影響，點一下即可切換：
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5 text-xs">
          {sanFangIndices.map((idx, pos) => {
            const target = ziwei.palaces[idx];
            if (!target) return null;
            const role = pos === 0 ? "本宮" : pos === 1 ? "對宮" : "三合";
            const nativeFirst = target.majorStars.find((s) => !s.borrowed);
            const starHint = nativeFirst
              ? nativeFirst.name
              : target.isEmptyPalace
              ? "空宮"
              : target.majorStars[0]?.name || "";
            return (
              <button
                key={target.name}
                type="button"
                onClick={() => onSelectPalace(idx)}
                className={`min-h-[40px] px-3 py-1.5 rounded-full font-medium transition-all cursor-pointer touch-manipulation active:scale-95 inline-flex items-center gap-1 ${
                  pos === 0 ? "btn-imperial" : pos === 1 ? "pill-gold" : "pill-indigo"
                }`}
              >
                <span>
                  {role}·{shortPalaceLabel(target.name)}
                </span>
                {starHint && (
                  <span className="text-[11.5px] opacity-85 font-normal">
                    （{starHint}）
                  </span>
                )}
              </button>
            );
          })}
          {activeSynthesis.hiddenPartner && (
            <button
              type="button"
              onClick={() => onSelectPalace(activeSynthesis.hiddenPartner!.index)}
              title={activeSynthesis.hiddenPartner.note}
              className="min-h-[40px] px-3 py-1.5 rounded-full font-medium transition-all cursor-pointer touch-manipulation active:scale-95 inline-flex items-center gap-1 surface-elevated border border-dashed border-[var(--border-strong)] text-[var(--text-main)] hover:border-[var(--accent-gold)]"
            >
              <span>暗合·{shortPalaceLabel(activeSynthesis.hiddenPartner.name)}</span>
              {activeSynthesis.hiddenPartner.relationTag !== "暗合呼應" && (
                <span className="text-[11.5px] tone-gold font-normal">
                  （{activeSynthesis.hiddenPartner.relationTag}）
                </span>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
