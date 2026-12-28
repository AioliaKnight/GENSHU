"use client";

import React from "react";
import type { ElementName } from "@/lib/types";

const ORDER: ElementName[] = ["木", "火", "土", "金", "水"];
const TONE: Record<ElementName, string> = {
  木: "var(--wuxing-wood)",
  火: "var(--wuxing-fire)",
  土: "var(--wuxing-earth)",
  金: "var(--wuxing-metal)",
  水: "var(--wuxing-water)",
};

/**
 * 五行生剋環：弧長＝原局加權占比，外圈箭頭＝相生（木→火→土→金→水→木），
 * 喜用節點金圈標記。圖案即資訊，不作裝飾。
 */
export function WuxingRing({
  elements,
  xiYong,
}: {
  elements: Record<ElementName, { pct: number }>;
  xiYong: ElementName[];
}) {
  const cx = 90;
  const cy = 90;
  const r = 62;
  const circ = 2 * Math.PI * r;
  let acc = 0;
  const arcs = ORDER.map((el) => {
    const pct = Math.max(0, elements[el]?.pct ?? 0);
    const start = acc;
    acc += pct;
    return { el, pct, start };
  });
  const nodePos = ORDER.map((el, i) => {
    const a = (-90 + i * 72) * (Math.PI / 180);
    return { el, x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r, a };
  });
  return (
    <figure className="flex items-center gap-4" aria-label="五行生剋環">
      <svg viewBox="0 0 180 180" className="h-[150px] w-[150px] shrink-0" role="img">
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--border-subtle)" strokeWidth="10" />
        {arcs.map(({ el, pct, start }) =>
          pct > 0 ? (
            <circle
              key={el}
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke={TONE[el]}
              strokeWidth="10"
              strokeDasharray={`${(pct / 100) * circ - 2} ${circ}`}
              strokeDashoffset={-(start / 100) * circ}
              transform={`rotate(-90 ${cx} ${cy})`}
              strokeLinecap="round"
            />
          ) : null
        )}
        {nodePos.map(({ el, x, y }, i) => {
          const next = nodePos[(i + 1) % 5];
          const mx = (x + next.x) / 2;
          const my = (y + next.y) / 2;
          const out = 1.22;
          const ax = cx + (mx - cx) * out;
          const ay = cy + (my - cy) * out;
          const ang = Math.atan2(next.y - y, next.x - x) * (180 / Math.PI);
          return (
            <g key={`arrow-${el}`}>
              <path
                d="M -4 -3 L 5 0 L -4 3 Z"
                fill="var(--accent-gold)"
                transform={`translate(${ax} ${ay}) rotate(${ang})`}
              />
              <circle
                cx={x}
                cy={y}
                r={xiYong.includes(el) ? 13 : 11}
                fill="var(--bg-card)"
                stroke={xiYong.includes(el) ? "var(--accent-gold)" : TONE[el]}
                strokeWidth={xiYong.includes(el) ? 2.4 : 1.4}
              />
              <text
                x={x}
                y={y + 4.5}
                textAnchor="middle"
                fontSize="13"
                fontWeight="500"
                fill="var(--text-main)"
              >
                {el}
              </text>
            </g>
          );
        })}
        <text x={cx} y={cy - 2} textAnchor="middle" fontSize="11.5" fill="var(--text-muted)">
          相生環
        </text>
        <text x={cx} y={cy + 15} textAnchor="middle" fontSize="11.5" fill="var(--text-muted)">
          弧長＝占比
        </text>
      </svg>
      <figcaption className="space-y-1 text-[13px] leading-[1.8] text-[var(--text-secondary)]">
        {ORDER.map((el) => (
          <div key={el} className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full" style={{ background: TONE[el] }} aria-hidden="true" />
            <span className="font-medium text-[var(--text-main)]">{el}</span>
            <span className="font-mono">{elements[el]?.pct ?? 0}%</span>
            {xiYong.includes(el) && <span className="tone-gold">喜用</span>}
          </div>
        ))}
        <p className="pt-1 text-[length:var(--type-meta)] text-[var(--text-muted)]">金箭頭為相生方向，金圈為喜用。</p>
      </figcaption>
    </figure>
  );
}
