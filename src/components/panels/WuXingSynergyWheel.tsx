"use client";

import React, { useMemo, useState } from "react";
import { m } from "framer-motion";
import type { BaziResult, ElementName, NameologyResult } from "@/lib/types";
import {
  analyzeWuXingTongGuan,
  WUXING_CAREER_LIFESTYLE_DB,
  WUXING_TCM_DB,
} from "@/lib/data/wuxingDeepDB";
import {
  ArrowRight,
  Briefcase,
  GitMerge,
  HeartPulse,
  Sparkles,
  Waves,
} from "lucide-react";

type WuXingSubTab = "synergy" | "tongguan" | "tcm" | "career";

const ELEMENTS_ORDER: ElementName[] = ["木", "火", "土", "金", "水"];

const EL_META: Record<
  ElementName,
  {
    color: string;
    bgPill: string;
    produces: ElementName;
    controls: ElementName;
    producedBy: ElementName;
    controlledBy: ElementName;
    organ: string;
    colorTip: string;
    dirTip: string;
    radicals: string;
  }
> = {
  木: {
    color: "var(--wuxing-wood)",
    bgPill: "wuxing-wood",
    produces: "火",
    controls: "土",
    producedBy: "水",
    controlledBy: "金",
    organ: "肝膽筋骨與情緒舒展",
    colorTip: "若竹松綠（竹青、苔綠、原木亞麻）",
    dirTip: "正東、東南",
    radicals: "木、艹、竹、禾",
  },
  火: {
    color: "var(--wuxing-fire)",
    bgPill: "wuxing-fire",
    produces: "土",
    controls: "金",
    producedBy: "木",
    controlledBy: "水",
    organ: "心血管、睡眠與精神活力",
    colorTip: "鈞窯淡朱（淡朱砂、珊瑚陶紅、暖紅）",
    dirTip: "正南",
    radicals: "日、火、光、心",
  },
  土: {
    color: "var(--wuxing-earth)",
    bgPill: "wuxing-earth",
    produces: "金",
    controls: "水",
    producedBy: "火",
    controlledBy: "木",
    organ: "脾胃消化與穩定代謝",
    colorTip: "哥窯暖赭（暖赭黃、琥珀棕、米杏原陶）",
    dirTip: "本地居中、西南、東北",
    radicals: "土、山、玉、宀",
  },
  金: {
    color: "var(--wuxing-metal)",
    bgPill: "wuxing-metal",
    produces: "水",
    controls: "木",
    producedBy: "土",
    controlledBy: "火",
    organ: "呼吸系統與皮膚防禦",
    colorTip: "定窯月銀（象牙白、月華銀、冷鉑灰銀）",
    dirTip: "正西、西北",
    radicals: "金、釒、玉、刂",
  },
  水: {
    color: "var(--wuxing-water)",
    bgPill: "wuxing-water",
    produces: "木",
    controls: "火",
    producedBy: "金",
    controlledBy: "土",
    organ: "腎氣循環與深度修復",
    colorTip: "官窯花青（花青藍、煙雨縹藍、松煙墨）",
    dirTip: "正北",
    radicals: "水、氵、雨、子",
  },
};

export function WuXingSynergyWheel({
  bazi,
  nameology,
}: {
  bazi: BaziResult;
  nameology: NameologyResult;
}) {
  const xiYong = bazi.dayMaster.xiYong;
  const jiShen = bazi.dayMaster.jiShen;
  const [activeEl, setActiveEl] = useState<ElementName>(xiYong[0] || "木");
  const [flowMode, setFlowMode] = useState<"all" | "generate" | "control">("all");
  const [subTab, setSubTab] = useState<WuXingSubTab>("synergy");

  const tongGuan = useMemo(() => analyzeWuXingTongGuan(bazi), [bazi]);
  const activeTcm = WUXING_TCM_DB[activeEl];
  const activeCareer = WUXING_CAREER_LIFESTYLE_DB[activeEl];

  // Compute Nameology injected energy per element (characters + 5 grids)
  const nameCharHits: Record<ElementName, string[]> = { 木: [], 火: [], 土: [], 金: [], 水: [] };
  const nameGridHits: Record<ElementName, string[]> = { 木: [], 火: [], 土: [], 金: [], 水: [] };

  for (const c of nameology.charBreakdown) {
    nameCharHits[c.element].push(c.char);
  }
  const gridPairs: [string, ElementName][] = [
    ["天格", nameology.fiveGrids.tianGe.element],
    ["人格", nameology.fiveGrids.renGe.element],
    ["地格", nameology.fiveGrids.diGe.element],
    ["外格", nameology.fiveGrids.waiGe.element],
    ["總格", nameology.fiveGrids.zongGe.element],
  ];
  for (const [gLbl, gEl] of gridPairs) {
    nameGridHits[gEl].push(gLbl);
  }

  const nameUnits: Record<ElementName, number> = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };
  for (const el of ELEMENTS_ORDER) {
    // Character radical meaning counts 2 units; each grid counts 1 unit
    nameUnits[el] = nameCharHits[el].length * 2 + nameGridHits[el].length;
  }
  const totalNameUnits = Object.values(nameUnits).reduce((a, b) => a + b, 0) || 1;

  // Combined adjusted percentage (75% Innate BaZi + 25% Acquired Nameology Resonance)
  // Uses nameology.elementDistribution (60% semantic + 40% five-grid) & Largest-Remainder rounding so sum === 100%
  const rawCombined = ELEMENTS_ORDER.map((el) => {
    const bPct = bazi.elements[el].pct;
    const nPct =
      nameology.elementDistribution?.[el] ??
      (nameUnits[el] / totalNameUnits) * 100;
    const exact = bPct * 0.75 + nPct * 0.25;
    const floored = Math.floor(exact);
    return { el, exact, floored, rem: exact - floored, positive: exact > 0 };
  });
  const combinedRem = 100 - rawCombined.reduce((s, r) => s + r.floored, 0);
  const byRem = [...rawCombined]
    .filter((r) => r.positive)
    .sort((a, b) => b.rem - a.rem || b.exact - a.exact);
  for (let i = 0; i < combinedRem && i < byRem.length; i++) {
    byRem[i].floored += 1;
  }
  const combinedPct: Record<ElementName, number> = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 };
  for (const r of rawCombined) {
    combinedPct[r.el] = r.floored;
  }

  // Classify each element's Synergy status
  const getSynergyVerdict = (el: ElementName): { tag: string; pill: string; detail: string } => {
    const isXi = xiYong.includes(el);
    const isJi = jiShen.includes(el);
    const bPct = bazi.elements[el].pct;
    const units = nameUnits[el];
    const charList = nameCharHits[el];
    const gridList = nameGridHits[el];

    const sourceText =
      units > 0
        ? `姓名中由${charList.length ? `字義【${charList.join("、")}】` : ""}${charList.length && gridList.length ? "與" : ""}${gridList.length ? `數理【${gridList.join("、")}】` : ""}注入 ${units} 股能量`
        : `目前本名與五格尚未直接注入【${el}】能量`;

    if (isXi && units >= 2) {
      return {
        tag: "雪中送炭・精準補喜用",
        pill: "pill-jade",
        detail: `先天八字【${el}】佔比 ${bPct}%（屬核心喜用神），${sourceText}，成功把先天喜用磁場拉升至 ${combinedPct[el]}%，屬於極佳的後天加分配置！`,
      };
    }
    if (isXi && units === 0) {
      return {
        tag: "先天喜用・待補運缺口",
        pill: "pill-gold",
        detail: `先天八字最需要【${el}】調候與扶助（目前佔比 ${bPct}%），但${sourceText}。強烈建議透過字號、英文名意象、穿搭色系（${EL_META[el].colorTip}）或有利方位（${EL_META[el].dirTip}）主動補齊！`,
      };
    }
    if (isJi && units >= 3) {
      const safeBridge = !jiShen.includes(EL_META[el].produces)
        ? EL_META[el].produces
        : xiYong[0];
      const remedyLabel =
        safeBridge && safeBridge !== xiYong[0]
          ? `${safeBridge}／${xiYong[0]}`
          : xiYong[0] || safeBridge;
      return {
        tag: "偏重忌神・宜用喜用調和",
        pill: "pill-cinnabar",
        detail: `先天八字【${el}】佔比 ${bPct}%（屬忌神方向），且${sourceText}，容易放大該五行慣性。無須緊張改名，對外品牌稱呼與日常環境多引入喜用【${remedyLabel}】通關化解即可平衡。`,
      };
    }
    if (isJi && units >= 1) {
      return {
        tag: "微帶忌神・宜用喜用調和",
        pill: "pill-gold",
        detail: `先天八字【${el}】佔比 ${bPct}%（屬忌神方向），${sourceText}（影響輕微）。日常與對外稱謂優先搭配核心喜用【${xiYong.join("、")}】即可順勢平衡。`,
      };
    }
    if (isJi && units === 0) {
      return {
        tag: "避開忌神・配置清純",
        pill: "pill-jade",
        detail: `先天八字【${el}】佔比 ${bPct}%（屬忌神方向），${sourceText}，後天姓名未疊加忌神負擔，整體格局乾淨清純。`,
      };
    }
    return {
      tag: isXi ? "微補喜用・尚可強化" : "氣場平和・穩定過渡",
      pill: "pill-indigo",
      detail: `先天八字【${el}】佔比 ${bPct}%，${sourceText}，融合後綜合比重為 ${combinedPct[el]}%，整體能量流轉平和無劇烈衝突。`,
    };
  };

  // Pentagon SVG Geometry (340 x 340 Song-Kiln Kinetic Observatory)
  const size = 340;
  const cx = size / 2;
  const cy = size / 2 + 2;
  const ringR = 112;
  const outerTickR = 148;
  const meridianR = 136;

  const coords = ELEMENTS_ORDER.map((el, i) => {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    return {
      el,
      angle,
      x: cx + ringR * Math.cos(angle),
      y: cy + ringR * Math.sin(angle),
    };
  });
  const coordMap = Object.fromEntries(coords.map((c) => [c.el, c])) as Record<
    ElementName,
    { el: ElementName; angle: number; x: number; y: number }
  >;

  // Build graceful outward-bowed quadratic arc between adjacent generative elements
  const buildGenArcPath = (fromEl: ElementName, toEl: ElementName): string => {
    const a = coordMap[fromEl];
    const b = coordMap[toEl];
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2;
    const vx = mx - cx;
    const vy = my - cy;
    const len = Math.hypot(vx, vy) || 1;
    const bow = 22;
    const ctrlX = mx + (vx / len) * bow;
    const ctrlY = my + (vy / len) * bow;
    return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
  };

  // Celestial 60-tick compass marks
  const compassTicks = Array.from({ length: 60 }, (_, idx) => {
    const theta = (idx * 2 * Math.PI) / 60;
    const isMajor = idx % 5 === 0;
    const r1 = outerTickR - (isMajor ? 6 : 3);
    const r2 = outerTickR;
    return {
      idx,
      isMajor,
      x1: cx + r1 * Math.cos(theta),
      y1: cy + r1 * Math.sin(theta),
      x2: cx + r2 * Math.cos(theta),
      y2: cy + r2 * Math.sin(theta),
    };
  });

  const activeMeta = EL_META[activeEl];
  const activeVerdict = getSynergyVerdict(activeEl);
  const centerCircumference = 2 * Math.PI * 30;
  const centerDashOffset =
    centerCircumference * (1 - Math.min(100, Math.max(0, nameology.baziMatchScore)) / 100);

  // Quick Overall WuXing Synergy Diagnosis
  const boostedXi = xiYong.filter((el) => nameUnits[el] > 0);
  const missingXi = xiYong.filter((el) => nameUnits[el] === 0);

  return (
    <section className="antique-frame rounded-xl p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
        <div>
          <h3 className="font-serif-editorial text-lg sm:text-xl font-bold flex items-center gap-2">
            <Waves className="w-4 h-4 tone-cinnabar" />
            五行生克・通關病藥・內經養生總控台
          </h3>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">
            點擊或滑過輪盤上任一五行圓印，即時切換「名命補益、通關橋樑、《黃帝內經》養生與現代產業開運」四大視角。
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 text-[length:var(--type-meta)]">
          {bazi.hourPillarExcluded && (
            <span className="px-2.5 py-1 rounded-full pill-gold font-bold">
              三柱六字計權（時辰待定）
            </span>
          )}
          <span
            className={`px-2.5 py-1 rounded-full font-bold ${
              tongGuan.hasClash ? "pill-cinnabar" : "pill-indigo"
            }`}
          >
            五行流通 {tongGuan.flowScore}/100 · {tongGuan.flowLabel}
          </span>
          {tongGuan.hasClash && tongGuan.bridgeElement && (
            <button
              type="button"
              onClick={() => {
                setActiveEl(tongGuan.bridgeElement!);
                setSubTab("tongguan");
              }}
              className="px-2.5 py-1 rounded-full pill-jade font-bold cursor-pointer hover:opacity-90"
            >
              ✦ 通關用神：{tongGuan.bridgeElement}
            </button>
          )}
          {boostedXi.length > 0 && (
            <span className="px-2.5 py-1 rounded-full pill-jade font-bold">
              ✓ 姓名已補喜用：{boostedXi.join("、")}
            </span>
          )}
          {missingXi.length > 0 && (
            <span className="px-2.5 py-1 rounded-full pill-gold font-bold">
              ✦ 可再補強：{missingXi.join("、")}
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Left: Song-Kiln Kinetic Five-Element Observatory SVG */}
        <div className="xl:col-span-5 xl:sticky xl:top-24 surface-elevated rounded-xl p-4 flex flex-col items-center justify-center space-y-3 border border-[var(--border-subtle)]">
          {/* Interactive Flow Mode Filter Pills */}
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] text-[length:var(--type-meta)]">
            {(
              [
                { id: "all", label: "全覽流轉" },
                { id: "generate", label: "相生氣脈" },
                { id: "control", label: "相克制衡" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFlowMode(opt.id)}
                className={`px-2.5 py-1 rounded-full font-semibold transition-all cursor-pointer ${
                  flowMode === opt.id
                    ? "bg-[var(--bg-card)] text-[var(--text-main)] border border-[var(--border-strong)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)] border border-transparent"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <svg
            viewBox={`0 0 ${size} ${size}`}
            className="w-full max-w-[320px] h-auto select-none overflow-visible"
            role="img"
            aria-label="八字與姓名五行生克共鳴動態輪盤"
          >
            {/* Subtle Ambient Radial Aura Behind Active Element */}
            <defs>
              <radialGradient id="wuxing-center-aura" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={activeMeta.color} stopOpacity="0.16" />
                <stop offset="70%" stopColor={activeMeta.color} stopOpacity="0.03" />
                <stop offset="100%" stopColor={activeMeta.color} stopOpacity="0" />
              </radialGradient>
            </defs>

            <circle cx={cx} cy={cy} r={ringR + 18} fill="url(#wuxing-center-aura)" />

            {/* Outer Slowly Rotating 60-Tick Song Celestial Compass Ring */}
            <g className="wuxing-orbit-slow" opacity={0.48}>
              <circle
                cx={cx}
                cy={cy}
                r={outerTickR}
                fill="none"
                stroke="var(--border-strong)"
                strokeWidth={0.75}
                strokeOpacity={0.35}
              />
              {compassTicks.map((t) => (
                <line
                  key={t.idx}
                  x1={t.x1}
                  y1={t.y1}
                  x2={t.x2}
                  y2={t.y2}
                  stroke={t.isMajor ? "var(--accent-gold)" : "var(--border-strong)"}
                  strokeWidth={t.isMajor ? 1.2 : 0.7}
                  strokeOpacity={t.isMajor ? 0.65 : 0.3}
                />
              ))}
            </g>

            {/* Counter-Rotating Hairline Meridian Ring */}
            <circle
              cx={cx}
              cy={cy}
              r={meridianR}
              fill="none"
              stroke="var(--border-strong)"
              strokeOpacity={0.28}
              strokeWidth={0.9}
              strokeDasharray="2 7"
              className="wuxing-orbit-reverse"
            />

            {/* Inner Reference Ring */}
            <circle
              cx={cx}
              cy={cy}
              r={ringR}
              fill="none"
              stroke="var(--border-strong)"
              strokeOpacity={0.22}
              strokeWidth={0.9}
              strokeDasharray="3 5"
            />

            {/* Inner Controlling Star (相克五芒星: 木->土->水->火->金->木) with Animated Dash Flow */}
            {ELEMENTS_ORDER.map((el) => {
              const from = coordMap[el];
              const to = coordMap[EL_META[el].controls];
              const isHighlighted = el === activeEl || EL_META[el].controls === activeEl;
              const dimmed = flowMode === "generate";
              const emphasized = flowMode === "control" ? isHighlighted : isHighlighted;
              return (
                <line
                  key={`ctrl-${el}`}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={emphasized ? "var(--accent-cinnabar)" : "var(--border-strong)"}
                  strokeOpacity={dimmed ? 0.08 : emphasized ? 0.78 : flowMode === "control" ? 0.36 : 0.22}
                  strokeWidth={emphasized && !dimmed ? 1.9 : 1}
                  strokeDasharray={emphasized && !dimmed ? "5 5" : "3 4"}
                  className={emphasized && !dimmed ? "wuxing-dash-flow" : undefined}
                />
              );
            })}

            {/* Outer Curved Generative Arcs (相生外環) + Traveling Qi Light Orbs */}
            {ELEMENTS_ORDER.map((el, idx) => {
              const nextEl = EL_META[el].produces;
              const arcPath = buildGenArcPath(el, nextEl);
              const isBridgeEdge =
                tongGuan.hasClash &&
                tongGuan.clashPair &&
                tongGuan.bridgeElement &&
                ((el === tongGuan.clashPair[0] && nextEl === tongGuan.bridgeElement) ||
                  (el === tongGuan.bridgeElement && nextEl === tongGuan.clashPair[1]));
              const isHighlighted = el === activeEl || nextEl === activeEl || Boolean(isBridgeEdge);
              const dimmed = flowMode === "control";
              const showPulse = !dimmed && isHighlighted;

              return (
                <g key={`gen-${el}`}>
                  <m.path
                    d={arcPath}
                    fill="none"
                    stroke={
                      isBridgeEdge
                        ? "var(--accent-jade)"
                        : isHighlighted
                          ? EL_META[el].color
                          : "var(--accent-gold)"
                    }
                    strokeOpacity={dimmed ? 0.12 : isBridgeEdge ? 0.95 : isHighlighted ? 0.88 : 0.38}
                    strokeWidth={dimmed ? 1.1 : isBridgeEdge ? 3 : isHighlighted ? 2.4 : 1.4}
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0.2 }}
                    animate={{
                      pathLength: 1,
                      opacity: dimmed ? 0.12 : isBridgeEdge ? 0.95 : isHighlighted ? 0.88 : 0.38,
                    }}
                    transition={{ duration: 0.75, delay: idx * 0.08, ease: "easeOut" }}
                  />
                  {/* Traveling Qi Energy Pulse along Active Generative Arc */}
                  {showPulse && (
                    <circle
                      r={isBridgeEdge ? 3.8 : 3.2}
                      fill={isBridgeEdge ? "var(--accent-jade)" : EL_META[el].color}
                      opacity={0.92}
                    >
                      <animateMotion
                        dur={isBridgeEdge ? "2.1s" : "2.8s"}
                        repeatCount="indefinite"
                        path={arcPath}
                      />
                    </circle>
                  )}
                </g>
              );
            })}

            {/* Center Seal Emblem with Animated Match-Score Ring */}
            <g>
              <circle
                cx={cx}
                cy={cy}
                r={30}
                fill="var(--bg-card)"
                stroke="var(--border-subtle)"
                strokeWidth={2.5}
              />
              <m.circle
                cx={cx}
                cy={cy}
                r={30}
                fill="none"
                stroke={activeMeta.color}
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeDasharray={centerCircumference}
                initial={{ strokeDashoffset: centerCircumference }}
                animate={{ strokeDashoffset: centerDashOffset }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                transform={`rotate(-90 ${cx} ${cy})`}
              />
              <text
                x={cx}
                y={cy - 4}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="bold"
                fill="var(--text-main)"
              >
                名命合參
              </text>
              <text
                x={cx}
                y={cy + 12}
                textAnchor="middle"
                fontSize="11"
                fontFamily="monospace"
                fontWeight="bold"
                fill={activeMeta.color}
              >
                {nameology.baziMatchScore}分
              </text>
            </g>

            {/* 5 Interactive Song-Kiln Element Orbs with Radial Percentage Arcs */}
            {coords.map(({ el, x, y }) => {
              const meta = EL_META[el];
              const isSelected = el === activeEl;
              const isXi = xiYong.includes(el);
              const bPct = bazi.elements[el].pct;
              const units = nameUnits[el];
              const baseR = isSelected ? 27 : 23;
              const meterR = baseR + 4.5;
              const meterCirc = 2 * Math.PI * meterR;
              const meterOffset = meterCirc * (1 - Math.min(100, Math.max(4, bPct)) / 100);

              return (
                <m.g
                  key={el}
                  role="button"
                  tabIndex={0}
                  aria-label={`檢視【${el}】行解析`}
                  aria-pressed={isSelected}
                  className="cursor-pointer focus:outline-none"
                  onClick={() => setActiveEl(el)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveEl(el);
                    }
                  }}
                  whileHover={{ scale: 1.07 }}
                  whileTap={{ scale: 0.96 }}
                  style={{ transformOrigin: `${x}px ${y}px` }}
                >
                  {/* Enlarged Invisible Touch Target */}
                  <circle cx={x} cy={y} r={36} fill="transparent" />

                  {/* Breathing Concentric Halo for Selected or XiYong Elements */}
                  {(isSelected || isXi) && (
                    <m.circle
                      cx={x}
                      cy={y}
                      r={baseR + 8}
                      fill="none"
                      stroke={meta.color}
                      strokeWidth={isSelected ? 1.6 : 1.1}
                      initial={{ opacity: 0.25, scale: 0.94 }}
                      animate={{
                        opacity: isSelected ? [0.18, 0.52, 0.18] : [0.12, 0.34, 0.12],
                        scale: isSelected ? [0.96, 1.08, 0.96] : [0.97, 1.05, 0.97],
                      }}
                      transition={{ duration: isSelected ? 2.4 : 3.4, repeat: Infinity, ease: "easeInOut" }}
                      style={{ transformOrigin: `${x}px ${y}px` }}
                    />
                  )}

                  {/* Radial Natal Percentage Progress Track & Fill */}
                  <circle
                    cx={x}
                    cy={y}
                    r={meterR}
                    fill="none"
                    stroke="var(--border-subtle)"
                    strokeWidth={2}
                    strokeOpacity={0.55}
                  />
                  <m.circle
                    cx={x}
                    cy={y}
                    r={meterR}
                    fill="none"
                    stroke={meta.color}
                    strokeWidth={units > 0 ? 2.6 : 2}
                    strokeLinecap="round"
                    strokeDasharray={meterCirc}
                    initial={{ strokeDashoffset: meterCirc }}
                    animate={{ strokeDashoffset: meterOffset }}
                    transition={{ duration: 0.85, ease: "easeOut" }}
                    transform={`rotate(-90 ${x} ${y})`}
                  />

                  {/* Main Ceramic Orb */}
                  <circle
                    cx={x}
                    cy={y}
                    r={baseR}
                    fill={isSelected ? meta.color : "var(--bg-card)"}
                    stroke={meta.color}
                    strokeWidth={isSelected ? 2.2 : 1.5}
                  />

                  {/* Element Glyph */}
                  <text
                    x={x}
                    y={y - 1}
                    textAnchor="middle"
                    fontSize={isSelected ? "16" : "14"}
                    fontWeight="bold"
                    fill={isSelected ? "var(--bg-card)" : meta.color}
                  >
                    {el}
                  </text>
                  <text
                    x={x}
                    y={y + 13}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontFamily="monospace"
                    fontWeight="bold"
                    fill={isSelected ? "#f6e7c8" : "var(--text-muted)"}
                  >
                    {bPct}%{units > 0 ? `+${units}` : ""}
                  </text>
                </m.g>
              );
            })}
          </svg>

          {/* Interactive Relation Navigator Strip (生克即時導航) */}
          <div className="w-full flex flex-wrap items-center justify-center gap-1.5 pt-1 text-[length:var(--type-meta)]">
            <button
              type="button"
              onClick={() => setActiveEl(activeMeta.producedBy)}
              className="px-2 py-1 rounded-md bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              <span className="text-[var(--text-muted)]">生我</span>{" "}
              <strong style={{ color: EL_META[activeMeta.producedBy].color }}>{activeMeta.producedBy}</strong>
            </button>
            <ArrowRight className="w-3 h-3 text-[var(--text-muted)]" />
            <span
              className="px-2.5 py-1 rounded-md font-bold border"
              style={{
                borderColor: activeMeta.color,
                color: activeMeta.color,
                backgroundColor: "var(--bg-card)",
              }}
            >
              本元 {activeEl}
            </span>
            <ArrowRight className="w-3 h-3 text-[var(--text-muted)]" />
            <button
              type="button"
              onClick={() => setActiveEl(activeMeta.produces)}
              className="px-2 py-1 rounded-md bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              <span className="text-[var(--text-muted)]">我生</span>{" "}
              <strong style={{ color: EL_META[activeMeta.produces].color }}>{activeMeta.produces}</strong>
            </button>
            <button
              type="button"
              onClick={() => setActiveEl(activeMeta.controls)}
              className="px-2 py-1 rounded-md bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              <span className="text-[var(--text-muted)]">我克</span>{" "}
              <strong style={{ color: EL_META[activeMeta.controls].color }}>{activeMeta.controls}</strong>
            </button>
          </div>

          {/* Mobile 5-Element Quick-Tap Thumb Bar */}
          <div className="grid grid-cols-5 gap-1.5 w-full pt-1 sm:hidden">
            {ELEMENTS_ORDER.map((el) => {
              const isSel = el === activeEl;
              const isXi = xiYong.includes(el);
              return (
                <button
                  key={el}
                  type="button"
                  onClick={() => setActiveEl(el)}
                  className={`py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer active:scale-95 flex flex-col items-center leading-tight ${
                    isSel
                      ? "btn-imperial border-transparent "
                      : "surface-card border-[var(--border-subtle)] text-[var(--text-main)]"
                  }`}
                >
                  <span>{el}</span>
                  <span className={`text-[length:var(--type-meta)] font-mono ${isSel ? "opacity-90" : isXi ? "tone-jade" : "text-[var(--text-muted)]"}`}>
                    {bazi.elements[el].pct}%{isXi ? "★" : ""}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-[length:var(--type-meta)] text-[var(--text-muted)]">
            <span className="flex items-center gap-1">
              <span className="w-3 h-0.5 bg-[var(--accent-jade)] inline-block" />
              外環順行相生
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-0.5 bg-[var(--accent-cinnabar)] inline-block" />
              內星相克制約
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full border-2 border-[var(--accent-gold)] inline-block" />
              姓名能量環
            </span>
          </div>
        </div>

        {/* Right: 4-Tab Five-Elements Command Desk */}
        <div className="xl:col-span-7 space-y-3.5">
          {/* 4-Tab Switcher */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 rounded-xl surface-elevated border border-[var(--border-subtle)] text-xs">
            {(
              [
                ["synergy", "名命補益", Sparkles],
                ["tongguan", "通關病藥", GitMerge],
                ["tcm", "內經養生", HeartPulse],
                ["career", "產業開運", Briefcase],
              ] as const
            ).map(([k, lbl, Icon]) => (
              <button
                key={k}
                type="button"
                onClick={() => setSubTab(k)}
                className={`min-h-[40px] px-2.5 py-1.5 rounded-lg font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                  subTab === k
                    ? "btn-imperial "
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{lbl}</span>
              </button>
            ))}
          </div>

          <div className="space-y-3.5">
              {/* SUB-TAB 1: BaZi × Nameology Synergy & Before/After Bars */}
              {subTab === "synergy" && (
                <>
                  <div className="surface-card rounded-xl p-4 space-y-2.5 border border-[var(--border-strong)]/70 min-h-[196px] flex flex-col justify-between">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className={`px-2.5 py-0.5 rounded-lg font-serif-editorial font-bold text-base ${activeMeta.bgPill}`}>
                          【{activeEl}】行解析
                        </span>
                        <span className={`text-[length:var(--type-meta)] px-2.5 py-0.5 rounded-full font-semibold ${activeVerdict.pill}`}>
                          {activeVerdict.tag}
                        </span>
                      </div>
                      <div className="text-[length:var(--type-meta)] text-[var(--text-muted)] flex items-center gap-1.5">
                        <span>生我：{activeMeta.producedBy}</span>
                        <span>｜</span>
                        <span>我生：{activeMeta.produces}</span>
                        <span>｜</span>
                        <span>我克：{activeMeta.controls}</span>
                      </div>
                    </div>

                    <p className="text-[13px] sm:text-[13px] leading-[1.8] text-[var(--text-main)]/93">
                      {activeVerdict.detail}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-[var(--border-subtle)] text-[length:var(--type-meta)]">
                      <div className="surface-elevated rounded-lg px-2.5 py-1.5">
                        <span className="text-[var(--text-muted)]">對應配色：</span>
                        <strong className="text-[var(--text-main)]">{activeMeta.colorTip}</strong>
                      </div>
                      <div className="surface-elevated rounded-lg px-2.5 py-1.5">
                        <span className="text-[var(--text-muted)]">對應部首：</span>
                        <strong className="tone-gold">{activeMeta.radicals}</strong>
                      </div>
                      <div className="surface-elevated rounded-lg px-2.5 py-1.5">
                        <span className="text-[var(--text-muted)]">養生關注：</span>
                        <strong className="text-[var(--text-main)]">{activeMeta.organ}</strong>
                      </div>
                    </div>
                  </div>

                  {/* 5-Element Before (BaZi) -> After (BaZi + Nameology) Comparison Bars */}
                  <div className="surface-elevated rounded-xl p-4 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-serif-editorial font-bold flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 tone-gold" />
                        先天八字 → 融合姓名後・五行平衡對照
                      </span>
                    </div>

                    <div className="space-y-2">
                      {ELEMENTS_ORDER.map((el, idx) => {
                        const bPct = bazi.elements[el].pct;
                        const cPct = combinedPct[el];
                        const delta = cPct - bPct;
                        const units = nameUnits[el];
                        const isXi = xiYong.includes(el);
                        const isSelected = el === activeEl;

                        return (
                          <button
                            key={el}
                            type="button"
                            onClick={() => setActiveEl(el)}
                            className={`w-full text-left rounded-xl px-3 py-2 transition-all cursor-pointer border ${
                              isSelected
                                ? "surface-card border-[var(--accent-gold)] "
                                : "border-transparent hover:bg-[var(--bg-card)]/60"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 text-xs mb-1">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="font-bold">{el}</span>
                                {isXi && <span className="text-[length:var(--type-meta)] px-1.5 py-0.5 rounded pill-jade font-semibold">喜用</span>}
                                {jiShen.includes(el) && (
                                  <span className="text-[length:var(--type-meta)] px-1.5 py-0.5 rounded pill-cinnabar font-semibold">忌神</span>
                                )}
                                <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                                  {units > 0
                                    ? `姓名注入 ${units} 股（${[...nameCharHits[el], ...nameGridHits[el]].slice(0, 3).join("·")}）`
                                    : "姓名未注入"}
                                </span>
                              </div>

                              <div className="font-mono text-[length:var(--type-meta)] flex items-center gap-1 shrink-0">
                                <span className="text-[var(--text-muted)]">{bPct}%</span>
                                <ArrowRight className="w-3 h-3 opacity-60" />
                                <strong className={delta > 0 && isXi ? "tone-jade" : "text-[var(--text-main)]"}>
                                  {cPct}%
                                </strong>
                                {delta !== 0 && (
                                  <span
                                    className={`text-[length:var(--type-meta)] font-semibold ${
                                      delta > 0 ? (isXi ? "tone-jade" : "tone-ochre") : "text-[var(--text-muted)]"
                                    }`}
                                  >
                                    ({delta > 0 ? `+${delta}` : delta})
                                  </span>
                                )}
                              </div>
                            </div>

                            <div className="h-2 rounded-full bar-track overflow-hidden relative">
                              <div
                                className={`h-full rounded-full animate-bar-reveal stagger-${idx + 1}`}
                                style={{
                                  width: `${Math.max(4, cPct)}%`,
                                  backgroundColor: EL_META[el].color,
                                }}
                              />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}

              {/* SUB-TAB 2: TongGuan (通關) & One-Pot Balance Diagnosis */}
              {subTab === "tongguan" && (
                <div className="space-y-3 text-xs">
                  <div className="surface-card rounded-xl p-4 border border-[var(--accent-gold)]/45 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-serif-editorial font-bold text-sm tone-cinnabar">
                        ✦ {tongGuan.headline}
                      </span>
                      {tongGuan.bridgeFormula && (
                        <span className="text-[length:var(--type-meta)] px-2.5 py-0.5 rounded-full pill-jade font-semibold">
                          {tongGuan.bridgeFormula}
                        </span>
                      )}
                    </div>
                    <p className="text-[13px] leading-[1.8] surface-elevated rounded-xl p-3 border-l-3 border-[var(--accent-gold)]">
                      {tongGuan.soupPhilosophyNote}
                    </p>
                    <div className="space-y-1.5 pt-1">
                      <div className="font-bold tone-gold">三步實戰通關與補運方案：</div>
                      {tongGuan.remediationSteps.map((step, i) => (
                        <div key={i} className="surface-elevated rounded-xl px-3 py-2 text-[13px] leading-[1.8] flex gap-2">
                          <span className="font-mono font-bold tone-cinnabar shrink-0">0{i + 1}</span>
                          <span>{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Four Pillars NaYin Five Elements Ribbon */}
                  <div className="surface-elevated rounded-xl p-3.5 space-y-2">
                    <div className="font-semibold text-[length:var(--type-meta)] text-[var(--text-muted)]">四柱納音五行共振（年／月／日／時）</div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {bazi.pillars.map((p) => (
                        <div key={p.label} className="surface-card rounded-xl p-2 text-center border border-[var(--border-subtle)]">
                          <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">{p.label} · {p.ganZhi}</div>
                          <div className="font-serif-editorial font-semibold text-xs tone-gold mt-0.5">{p.naYin}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* SUB-TAB 3: 《黃帝內經》TCM Five-Organ & Meridian Wellness */}
              {subTab === "tcm" && (
                <div className="space-y-3 text-xs">
                  <div className="surface-card rounded-xl p-4 border border-[var(--border-strong)]/60 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className={`px-2.5 py-0.5 rounded-lg font-serif-editorial font-bold text-sm ${activeMeta.bgPill}`}>
                          《黃帝內經》· 【{activeEl}】行藏象養生
                        </span>
                        <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full surface-elevated font-mono font-semibold">
                          本命佔比 {bazi.elements[activeEl].pct}%
                        </span>
                      </div>
                      <span className="text-[length:var(--type-meta)] tone-jade font-semibold">
                        {bazi.elements[activeEl].pct >= 28
                          ? "偏旺須疏泄降壓"
                          : bazi.elements[activeEl].pct <= 12
                          ? "偏弱宜溫補固本"
                          : "平和重日常保養"}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[length:var(--type-meta)]">
                      <div className="surface-elevated rounded-xl p-2.5 space-y-0.5">
                        <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">對應臟腑經絡</div>
                        <div className="font-bold text-[var(--text-main)]">{activeTcm.zangFu}</div>
                      </div>
                      <div className="surface-elevated rounded-xl p-2.5 space-y-0.5">
                        <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">子午流注黃金養護時段</div>
                        <div className="font-bold tone-indigo">{activeTcm.meridianWindow}</div>
                      </div>
                      <div className="surface-elevated rounded-xl p-2.5 space-y-0.5">
                        <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">五味 × 五音共振</div>
                        <div className="font-semibold">{activeTcm.taste}｜{activeTcm.tone}</div>
                      </div>
                      <div className="surface-elevated rounded-xl p-2.5 space-y-0.5">
                        <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">五志情緒與以情勝情</div>
                        <div className="text-[length:var(--type-meta)] leading-snug">{activeTcm.emotionRemedy}</div>
                      </div>
                    </div>

                    <div className="surface-elevated rounded-xl p-3 border-l-3 border-[var(--accent-jade)] space-y-1">
                      <div className="font-bold tone-jade">
                        針對你目前【{activeEl}行 {bazi.elements[activeEl].pct}%】之體質提醒：
                      </div>
                      <p className="text-[13px] leading-[1.8]">
                        {bazi.elements[activeEl].pct >= 28
                          ? activeTcm.excessWarning
                          : bazi.elements[activeEl].pct <= 12
                          ? activeTcm.deficitWarning
                          : activeTcm.balancedNote}
                      </p>
                      <p className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                        ▸ 日常微習慣：{activeTcm.dailyHabit}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[length:var(--type-meta)] text-[var(--text-muted)] font-semibold">天然食養清單：</span>
                      {activeTcm.foods.map((f) => (
                        <span key={f} className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-gold font-semibold">
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* SUB-TAB 4: Modern Career Tracks, Color Swatches & Environmental Remediation */}
              {subTab === "career" && (
                <div className="space-y-3 text-xs">
                  <div className="surface-card rounded-xl p-4 border border-[var(--border-strong)]/60 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className={`px-2.5 py-0.5 rounded-lg font-serif-editorial font-bold text-sm ${activeMeta.bgPill}`}>
                          【{activeEl}】行現代產業 × 環境開運
                        </span>
                        {xiYong.includes(activeEl) && (
                          <span className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-full pill-jade font-semibold">
                            ★ 命中核心喜用賽道
                          </span>
                        )}
                      </div>
                      <span className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                        {activeCareer.season} · 利方：{activeCareer.direction}
                      </span>
                    </div>

                    {/* Real Color Swatches + Materials */}
                    <div className="flex flex-wrap items-center justify-between gap-2 surface-elevated rounded-xl p-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[length:var(--type-meta)] text-[var(--text-muted)] font-semibold">開運色票：</span>
                        {activeCareer.colors.map((c) => (
                          <span key={c.name} className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full surface-card border border-[var(--border-subtle)] text-[length:var(--type-meta)] font-semibold">
                            <span
                              className="w-3 h-3 rounded-full border border-black/15 shrink-0"
                              style={{ backgroundColor: c.hex }}
                            />
                            {c.name}
                          </span>
                        ))}
                      </div>
                      <div className="text-[length:var(--type-meta)] text-[var(--text-muted)]">
                        材質：<strong className="text-[var(--text-main)]">{activeCareer.materials}</strong>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div className="surface-elevated rounded-xl p-3 space-y-1.5">
                        <div className="font-bold tone-gold">適配現代產業賽道</div>
                        <div className="flex flex-wrap gap-1">
                          {activeCareer.industries.map((ind) => (
                            <span key={ind} className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-lg surface-card border border-[var(--border-subtle)] font-medium">
                              {ind}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="surface-elevated rounded-xl p-3 space-y-1.5">
                        <div className="font-bold tone-indigo">核心職能與角色定位</div>
                        <div className="flex flex-wrap gap-1">
                          {activeCareer.workRoles.map((role) => (
                            <span key={role} className="text-[length:var(--type-meta)] px-2 py-0.5 rounded-lg pill-indigo font-semibold">
                              {role}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="font-bold tone-jade">空間與日常微開運（即可落地）：</div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                        {activeCareer.microRemedies.map((rem, idx) => (
                          <div key={idx} className="surface-elevated rounded-lg p-2 text-[length:var(--type-meta)] leading-snug">
                            ✦ {rem}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
          </div>
        </div>
      </div>
    </section>
  );
}
