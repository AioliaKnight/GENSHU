"use client";

import React, { useState } from "react";
import type { RealLifeCalibrationReport } from "@/lib/types";
import {
  Activity,
  ChevronDown,
  ChevronUp,
  Compass,
  HeartHandshake,
  Layers,
  ShieldAlert,
  Sparkles,
} from "lucide-react";

interface RealLifeCalibrationCardProps {
  report: RealLifeCalibrationReport;
}

type CalibrationView = "events" | "baseline" | "marriageOrigin" | "stress";

const EDU_RANK_LABEL: Record<0 | 1 | 2 | 3, string> = {
  3: "高階體系深耕（利研究／證照）",
  2: "結構實務並進（利專業本科）",
  1: "靈活實作取向（利技能專案）",
  0: "早熟社會實戰（利實務經驗）",
};

export function RealLifeCalibrationCard({ report }: RealLifeCalibrationCardProps) {
  const [view, setView] = useState<CalibrationView>("events");
  const [showAllDomains, setShowAllDomains] = useState<boolean>(false);

  const baseline = report.lifeBaselineProfile;
  const visibleDomains = showAllDomains ? report.allDomains : report.topTriggeredDomains;
  const ev = baseline?.lifeEvidenceScores;

  const evidenceGroups = ev
    ? [
        {
          title: "出身與學養底盤",
          items: [
            { label: "原生家庭托底", score: ev.originSupport, tone: "var(--accent-jade)" },
            { label: "體系學歷潛力", score: ev.educationAptitude, tone: "var(--accent-brand)" },
          ],
        },
        {
          title: "財富與事業路徑",
          items: [
            { label: "資產累積承載", score: ev.wealthCapacity, tone: "var(--accent-gold)" },
            { label: "體制管理傾向", score: ev.authorityCareer, tone: "var(--accent-brand)" },
            { label: "創業破框動能", score: ev.entrepreneurship, tone: "var(--accent-jade)" },
            { label: "現金流波動風險", score: ev.debtRisk, tone: "var(--accent-cinnabar)" },
          ],
        },
        {
          title: "婚姻與氣質傾向",
          items: [
            { label: "婚姻穩定底盤", score: ev.marriageStability, tone: "var(--accent-jade)" },
            { label: "獨立晚婚傾向", score: ev.marriageDelayOrSingle, tone: "var(--accent-gold)" },
            { label: "關係張力警訊", score: ev.divorceRisk, tone: "var(--accent-cinnabar)" },
            { label: "外向果斷主導", score: ev.extroversionAssertiveness, tone: "var(--accent-brand)" },
            { label: "內斂審慎承壓", score: ev.introversionCaution, tone: "var(--accent-gold)" },
          ],
        },
      ]
    : [];

  return (
    <section
      aria-label="寫實人生校準與流年事件領域分析"
      className="surface-card rounded-2xl p-4 sm:p-5 space-y-4 border border-[var(--border-subtle)]"
    >
      {/* Header + 4-Tab Toggle */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
        <div className="space-y-1">
          <div className="font-display-latin text-xs tracking-[0.18em] uppercase tone-gold">
            REAL-LIFE CALIBRATION &amp; BASELINE EVIDENCE
          </div>
          <h3 className="font-serif-editorial font-bold text-base sm:text-lg text-[var(--text-main)] flex items-center gap-2">
            <Compass className="w-4 h-4 tone-brand shrink-0" />
            {report.targetYear}（{report.annualGanZhi}）寫實事件領域 × 人生底盤校準
          </h3>
        </div>

        <div className="inline-flex flex-wrap p-1 rounded-xl segmented-track text-xs self-start xl:self-center shrink-0 gap-1">
          <button
            type="button"
            onClick={() => setView("events")}
            className={`px-3 py-1.5 rounded-lg font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors touch-manipulation ${
              view === "events"
                ? "btn-imperial"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            今年有感領域
          </button>
          {baseline && (
            <button
              type="button"
              onClick={() => setView("baseline")}
              className={`px-3 py-1.5 rounded-lg font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors touch-manipulation ${
                view === "baseline"
                  ? "btn-imperial"
                  : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              人生底盤五軸
            </button>
          )}
          <button
            type="button"
            onClick={() => setView("marriageOrigin")}
            className={`px-3 py-1.5 rounded-lg font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors touch-manipulation ${
              view === "marriageOrigin"
                ? "btn-imperial"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <HeartHandshake className="w-3.5 h-3.5" />
            感情四型與早年
          </button>
          <button
            type="button"
            onClick={() => setView("stress")}
            className={`px-3 py-1.5 rounded-lg font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors touch-manipulation ${
              view === "stress"
                ? "btn-imperial"
                : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            身心偏枯提醒
          </button>
        </div>
      </div>

      {/* VIEW 1: Event-Given-Year Ranked Real-Life Domains */}
      {view === "events" && (
        <div className="space-y-3">
          <div
            className={`reading-well rounded-xl px-3.5 py-2.5 border text-[12px] leading-[1.78] ${
              report.isCalmBaselineYear
                ? "border-[var(--accent-jade)]/40 text-[var(--text-secondary)]"
                : "border-[var(--accent-gold)]/40 text-[var(--text-secondary)]"
            }`}
          >
            <strong className="font-serif-editorial font-semibold text-[var(--text-main)] mr-1.5">
              {report.isCalmBaselineYear ? "平淡現實校準：" : "重點引動校準："}
            </strong>
            {report.antiDramaNote}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {visibleDomains.map((dom, idx) => (
              <article
                key={dom.key}
                className={`surface-elevated rounded-xl p-3.5 border space-y-2 ${
                  idx === 0 ? "border-[var(--accent-gold)]" : "border-[var(--border-subtle)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif-editorial font-bold text-[13px] text-[var(--text-main)]">
                    {idx + 1}. {dom.label}
                  </span>
                  <span
                    className={`text-[length:var(--type-meta)] px-1.5 py-0.5 rounded font-mono font-semibold shrink-0 ${
                      dom.level === "高度有感"
                        ? "pill-cinnabar"
                        : dom.level === "中度牽動"
                        ? "pill-gold"
                        : "tag-neutral"
                    }`}
                  >
                    {dom.level} {dom.score}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bar-track overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${dom.score}%`,
                      backgroundColor:
                        dom.level === "高度有感"
                          ? "var(--accent-cinnabar)"
                          : dom.level === "中度牽動"
                          ? "var(--accent-gold)"
                          : "var(--accent-brand)",
                    }}
                  />
                </div>
                <p className="text-[12.5px] leading-[1.78] text-[var(--text-main)]/92">
                  <strong className="font-semibold text-[var(--text-main)]">生活現象：</strong>
                  {dom.phenomenon}
                </p>
                <p className="text-[13px] leading-[1.8] text-[var(--text-muted)]">
                  <strong className="font-semibold text-[var(--text-secondary)]">觸發原因：</strong>
                  {dom.trigger}
                </p>
                <p className="text-[12px] leading-[1.72] text-[var(--text-secondary)] pt-1.5 border-t border-[var(--border-subtle)]">
                  <strong className="font-semibold tone-jade">避坑／加分：</strong>
                  {dom.action}
                </p>
              </article>
            ))}
          </div>

          {report.allDomains.length > report.topTriggeredDomains.length && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowAllDomains((prev) => !prev)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg btn-secondary text-[length:var(--type-meta)] font-semibold cursor-pointer touch-manipulation"
              >
                {showAllDomains ? (
                  <>
                    <ChevronUp className="w-3.5 h-3.5" />
                    收合為前 3 項焦點領域
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-3.5 h-3.5" />
                    展開檢視全部 {report.allDomains.length} 項領域評分
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      )}

      {/* VIEW 2: 5-Axis Life Baseline Profile + 11D Continuous Evidence Meters */}
      {view === "baseline" && baseline && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            <div className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] space-y-1">
              <div className="text-xs font-semibold text-[var(--text-muted)]">出身與起步</div>
              <div className="font-serif-editorial font-bold text-sm tone-gold">
                {baseline.originTier}
              </div>
              <div className="text-[length:var(--type-meta)] text-[var(--text-secondary)]">
                {report.earlyOrigin.originSupportLevel}
              </div>
            </div>
            <div className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] space-y-1">
              <div className="text-xs font-semibold text-[var(--text-muted)]">財富承載模式</div>
              <div className="font-serif-editorial font-bold text-sm tone-brand">
                {baseline.wealthTier}
              </div>
              <div className="text-[length:var(--type-meta)] text-[var(--text-secondary)]">
                八字財印 × 紫微財帛
              </div>
            </div>
            <div className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] space-y-1">
              <div className="text-xs font-semibold text-[var(--text-muted)]">性格決策軸</div>
              <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                {baseline.temperamentAxis}
              </div>
              <div className="text-[length:var(--type-meta)] text-[var(--text-secondary)]">
                日主強弱 × 命宮星系
              </div>
            </div>
            <div className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] space-y-1">
              <div className="text-xs font-semibold text-[var(--text-muted)]">適配事業原型</div>
              <div className="font-serif-editorial font-bold text-sm tone-jade">
                {baseline.careerArchetype}
              </div>
              <div className="text-[length:var(--type-meta)] text-[var(--text-secondary)]">
                官殺印星 × 官祿主星
              </div>
            </div>
            <div className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] space-y-1">
              <div className="text-xs font-semibold text-[var(--text-muted)]">學歷與進修軸</div>
              <div className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                Lv.{baseline.educationTierRank} · {report.earlyOrigin.learningTag.split("（")[0]}
              </div>
              <div className="text-[length:var(--type-meta)] text-[var(--text-secondary)]">
                {EDU_RANK_LABEL[baseline.educationTierRank]}
              </div>
            </div>
          </div>

          {evidenceGroups.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
              {evidenceGroups.map((grp) => (
                <div
                  key={grp.title}
                  className="surface-elevated rounded-xl p-3.5 border border-[var(--border-subtle)] space-y-2.5"
                >
                  <div className="text-xs font-serif-editorial font-semibold text-[var(--text-main)] pb-1.5 border-b border-[var(--border-subtle)]">
                    {grp.title}
                  </div>
                  <div className="space-y-2">
                    {grp.items.map((item) => (
                      <div key={item.label} className="space-y-1">
                        <div className="flex items-center justify-between text-[length:var(--type-meta)]">
                          <span className="text-[var(--text-secondary)]">{item.label}</span>
                          <span className="font-mono font-bold text-[var(--text-main)]">
                            {item.score}
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bar-track overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${Math.max(6, Math.min(100, item.score))}%`,
                              backgroundColor: item.tone,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* VIEW 3: 4-Quadrant Marriage Reality + Early-Life Origin & Learning */}
      {view === "marriageOrigin" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
          {/* Marriage 4-Quadrant Card */}
          <article className="surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)] flex items-center gap-1.5">
                <HeartHandshake className="w-4 h-4 tone-brand shrink-0" />
                感情結構定型：{report.marriageReality.quadrant}
              </span>
              <span
                className={`text-xs px-2 py-0.5 rounded font-mono font-semibold ${
                  report.marriageReality.tensionScore >= 4
                    ? "pill-cinnabar"
                    : report.marriageReality.tensionScore >= 2
                    ? "pill-gold"
                    : "pill-jade"
                }`}
              >
                張力 {report.marriageReality.tensionScore}/7
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {report.marriageReality.basisTags.map((tag) => (
                <span key={tag} className="tag-neutral text-xs">
                  {tag}
                </span>
              ))}
            </div>
            <p className="text-[12.5px] leading-[1.8] text-[var(--text-main)]/92">
              {report.marriageReality.realitySummary}
            </p>
            <p className="text-[12px] leading-[1.75] text-[var(--text-secondary)]">
              <strong className="font-semibold tone-cinnabar">現實盲點：</strong>
              {report.marriageReality.keyPitfall}
            </p>
            <p className="text-[12px] leading-[1.75] text-[var(--text-secondary)] pt-1.5 border-t border-[var(--border-subtle)]">
              <strong className="font-semibold tone-jade">經營建議：</strong>
              {report.marriageReality.bestAction}
            </p>
          </article>

          {/* Early-Life Origin & Learning Card */}
          <article className="surface-elevated rounded-xl p-4 border border-[var(--border-subtle)] space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 tone-gold shrink-0" />
                早年環境與學習風格
              </span>
              <span className="tag-slip pill-gold text-xs font-semibold">
                {report.earlyOrigin.originSupportLevel}
              </span>
            </div>
            <div className="text-[length:var(--type-meta)] font-mono text-[var(--text-muted)]">
              {report.earlyOrigin.earlyDaYunSummary}
            </div>
            <p className="text-[12.5px] leading-[1.8] text-[var(--text-main)]/92">
              <strong className="font-semibold text-[var(--text-main)]">
                學習模式（{report.earlyOrigin.learningTag}）：
              </strong>
              {report.earlyOrigin.learningPlainSummary}
            </p>
            <p className="text-[12px] leading-[1.75] text-[var(--text-secondary)]">
              <strong className="font-semibold text-[var(--text-main)]">原生托底感：</strong>
              {report.earlyOrigin.originPlainSummary}
            </p>
            <p className="text-[13px] leading-[1.8] text-[var(--text-muted)] pt-1.5 border-t border-[var(--border-subtle)]">
              {report.earlyOrigin.familyStarNote}
            </p>
          </article>
        </div>
      )}

      {/* VIEW 4: Five-Element Imbalance x Transit Trigger Stress Alert */}
      {view === "stress" && (
        <div className="space-y-3">
          {baseline && baseline.topHealthElements.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {baseline.topHealthElements.map((item) => (
                <div
                  key={`${item.element}-${item.polarity}`}
                  className="surface-elevated rounded-xl p-3 border border-[var(--border-subtle)] space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-serif-editorial font-bold text-[var(--text-main)]">
                      {item.element}行 · {item.organAxis}
                    </span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded font-mono font-semibold ${
                        item.polarity === "過旺" ? "pill-cinnabar" : "pill-gold"
                      }`}
                    >
                      {item.polarity} {Math.round(item.percentage)}%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bar-track overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${Math.max(6, Math.min(100, Math.round(item.percentage)))}%`,
                        backgroundColor:
                          item.polarity === "過旺"
                            ? "var(--accent-cinnabar)"
                            : "var(--accent-gold)",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          <div
            className={`editorial-callout space-y-2 ${
              report.elementStress.stressLevel === "高"
                ? "callout-cinnabar"
                : report.elementStress.stressLevel === "中"
                ? "callout-gold"
                : "callout-jade"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-serif-editorial font-bold text-sm text-[var(--text-main)]">
                五行偏枯 × 流年引動負荷評估：{report.elementStress.stressLevel}
              </span>
              <div className="flex flex-wrap gap-1.5 font-mono text-[length:var(--type-meta)]">
                <span className="tag-neutral">最旺 {report.elementStress.dominantElement}</span>
                <span className="tag-neutral">最弱 {report.elementStress.weakestElement}</span>
              </div>
            </div>
            <p className="text-[12.5px] leading-[1.8] text-[var(--text-main)]/92">
              <strong className="font-semibold text-[var(--text-main)]">觸發訊號：</strong>
              {report.elementStress.triggerSummary}
            </p>
            <p className="text-[12.5px] leading-[1.8] text-[var(--text-secondary)]">
              <strong className="font-semibold tone-brand">節律調整建議：</strong>
              {report.elementStress.wellnessPlainAdvice}
            </p>
            <p className="text-[13px] text-[var(--text-muted)] leading-[1.8] pt-1 border-t border-[var(--border-subtle)]">
              {report.elementStress.boundaryNote}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
