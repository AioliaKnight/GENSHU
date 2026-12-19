"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp, Sparkles } from "lucide-react";
import { GenshuMascotScene } from "@/components/common/GenshuMascotScene";
import {
  GENSHU_MASCOT_TRIO,
  type MascotId,
  type MascotSceneId,
} from "@/lib/mascot/genshuTrioProfile";

type LabPillarTab = "radar" | "pulse" | "checkup" | "explore";

const PILLAR_SPIRIT_MAP: Record<
  LabPillarTab,
  { scene: MascotSceneId; label: string; whisper: string }
> = {
  radar: {
    scene: "home-morning",
    label: "未來預測陪伴",
    whisper: "曲線有高低很正常，把變動提醒當作提前帶傘的天氣預報就好。",
  },
  pulse: {
    scene: "home-midday",
    label: "每日驗證陪伴",
    whisper: "花十五秒誠實記下今天的手感，活盤會越懂你的真實節奏。",
  },
  checkup: {
    scene: "home-dusk",
    label: "準度校準陪伴",
    whisper: "這組心理問答沒有標準答案，選最像平常的自己就對了。",
  },
  explore: {
    scene: "home-night",
    label: "路線模擬陪伴",
    whisper: "先把三條路線攤開比較，心裡有底，走哪一條都從容。",
  },
};

const COLLAPSE_KEY = "genshu_living_spirit_collapsed_v1";

/**
 * Quiet, collapsible Song-kiln Spirit Companion Strip for Living-Chart Lab.
 * Automatically syncs with the user's chosen spirit companion from /home
 * without crowding the primary 3D forecast or psychometric ritual stage.
 */
export function LivingChartSpiritStrip({ activeTab }: { activeTab: LabPillarTab }) {
  const [activeMascot, setActiveMascot] = useState<MascotId>("yaoni");
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("genshu_active_mascot_v1");
      if (saved === "xuanhu" || saved === "shuhe" || saved === "yaoni") {
        setActiveMascot(saved);
      }
      if (window.localStorage.getItem(COLLAPSE_KEY) === "1") {
        setCollapsed(true);
      }
    } catch {
      // ignore storage restrictions
    }

    const onSync = (ev: Event) => {
      const detail = (ev as CustomEvent<MascotId>).detail;
      if (detail === "xuanhu" || detail === "shuhe" || detail === "yaoni") {
        setActiveMascot(detail);
      }
    };
    window.addEventListener("genshu:mascot-sync", onSync);
    return () => window.removeEventListener("genshu:mascot-sync", onSync);
  }, []);

  const toggleCollapse = () => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(COLLAPSE_KEY, next ? "1" : "0");
      } catch {
        // ignore
      }
      return next;
    });
  };

  const cfg = PILLAR_SPIRIT_MAP[activeTab] ?? PILLAR_SPIRIT_MAP.radar;
  const charMeta = GENSHU_MASCOT_TRIO[activeMascot];

  if (collapsed) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)]/70 px-3.5 py-2">
        <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
          <Sparkles className="w-3.5 h-3.5 tone-brand" />
          <span>
            書房靈獸「{charMeta.nameZh}」正在旁靜候
          </span>
        </span>
        <button
          type="button"
          onClick={toggleCollapse}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-brand)] cursor-pointer transition-colors"
        >
          <span>喚出陪伴</span>
          <ChevronUp className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-reading-well)]/80 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <GenshuMascotScene
          scene={cfg.scene}
          preferredMascot={activeMascot}
          size={52}
          bubbleAlign="left"
          whisper={cfg.whisper}
        />
        <div className="min-w-0 space-y-0.5">
          <div className="flex items-center gap-2 text-[11.5px]">
            <span className="font-serif-editorial font-bold text-[var(--text-main)]">
              {charMeta.nameZh}
            </span>
            <span className="text-[var(--text-muted)]">·</span>
            <span className="text-[var(--text-muted)]">{cfg.label}</span>
          </div>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            {cfg.whisper}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
        <Link
          href="/home#spirit-sanctuary"
          className="px-2.5 py-1.5 rounded-lg text-[11.5px] font-semibold surface-card border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-brand)] hover:text-[var(--accent-brand)] transition-colors"
        >
          回書房互動
        </Link>
        <button
          type="button"
          onClick={toggleCollapse}
          className="inline-flex items-center gap-0.5 px-2 py-1.5 rounded-lg text-[11.5px] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer transition-colors"
          title="暫時收合靈獸陪伴條"
        >
          <span>收合</span>
          <ChevronDown className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
