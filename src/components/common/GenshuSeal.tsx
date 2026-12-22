"use client";

import React from "react";

/**
 * 丙式潑墨減法印（Lee 2026-12-22 定案）：無框墨暈＋行楷「玄樞」＋朱砂一點。
 * 落款用，每頁至多一枚，HERO 不用。英文主標 GENSHU 不變，中文印只作落款。
 * 潑墨效為 SVG turbulence displacement 濾鏡資產，真排版字形完整可讀。
 */
export function GenshuInkDefs() {
  return (
    <svg aria-hidden="true" focusable="false" style={{ position: "absolute", width: 0, height: 0 }}>
      <defs>
        <filter id="genshu-ink-splash" x="-12%" y="-12%" width="124%" height="124%">
          <feTurbulence type="fractalNoise" baseFrequency="0.055 0.09" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.2" />
        </filter>
        <filter id="genshu-ink-splash-soft" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04 0.07" numOctaves="2" seed="11" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.7" />
        </filter>
      </defs>
    </svg>
  );
}

export function GenshuSeal({ size = 22, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="img"
      aria-label="玄樞落款印"
      className={`genshu-seal ${className}`}
      style={{ fontSize: size, letterSpacing: "0.18em" }}
    >
      <span className="ink-splash">玄樞</span>
      <span aria-hidden="true" className="genshu-seal-dot" />
    </span>
  );
}
