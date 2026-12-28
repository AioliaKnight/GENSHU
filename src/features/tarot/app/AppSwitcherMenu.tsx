"use client";

import React, { useEffect, useRef, useState } from "react";
import { BrandEmblem } from "@/components/common/BrandEmblem";
import { TarotLogo } from "../brand/TarotLogo";
import { TAROT_APP_CONFIG } from "./standaloneConfig";
import type { TarotAppMode } from "../platform/types";
import {
  Activity,
  ChevronDown,
  Compass,
  Home,
  Maximize2,
  Sparkles,
  X,
} from "lucide-react";

interface AppSwitcherMenuProps {
  mode: TarotAppMode;
}

const PARENT_STUDIOS = [
  { href: "/bazi", label: "八字排盤", sub: "四柱與喜用", kiln: "bazi" as const },
  { href: "/ziwei", label: "紫微斗數", sub: "飛星四化", kiln: "ziwei" as const },
] as const;

export function AppSwitcherMenu({ mode }: AppSwitcherMenuProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="切換 GENSHU 玄樞主站與塔羅子 APP"
        className="group inline-flex items-center gap-1.5 sm:gap-2 rounded-[3px] pr-1.5 sm:pr-2 py-1 min-h-[40px] hover:bg-[var(--bg-card-elevated)] transition-colors text-left touch-manipulation"
      >
        <span className="sm:hidden">
          <TarotLogo variant="compact" size="sm" />
        </span>
        <span className="hidden sm:inline-flex">
          <TarotLogo variant="horizontal" size="md" />
        </span>
        <ChevronDown
          className={`hidden min-[420px]:block w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--text-main)] transition-transform shrink-0 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <>
          {/* Mobile backdrop for clean dismissal */}
          <div
            className="sm:hidden fixed inset-0 z-[65] bg-black/35"
            aria-hidden="true"
            onClick={() => setOpen(false)}
          />

          <div
            role="menu"
            className="fixed inset-x-3 top-[calc(58px+env(safe-area-inset-top))] sm:absolute sm:inset-x-auto sm:left-0 sm:top-[calc(100%+8px)] z-[70] sm:w-[324px] max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-card)] p-3.5 space-y-3"
          >
            {/* Mobile Sheet Title */}
            <div className="flex sm:hidden items-center justify-between pb-2 border-b border-[var(--border-subtle)]">
              <span className="text-[13px] font-semibold text-[var(--text-main)]">
                切換 GENSHU 應用與功能
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="關閉切換選單"
                className="w-8 h-8 rounded-[4px] inline-flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--bg-card-elevated)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Current Child App Context */}
            <div className="rounded-[3px] bg-[var(--bg-reading-well)] border border-[var(--border-subtle)] px-3 py-2.5 flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <BrandEmblem size={30} kiln="tarot" />
                <div className="min-w-0">
                  <div className="text-[13.5px] font-semibold text-[var(--text-main)] truncate">
                    GENSHU | TAROT
                  </div>
                  <div className="text-[12px] text-[var(--text-muted)] truncate">
                    {mode === "standalone" ? "目前：獨立全螢幕模式" : "目前：內嵌於玄樞主站"}
                  </div>
                </div>
              </div>
              <span className="pill-indigo text-[length:var(--type-meta)] shrink-0">使用中</span>
            </div>

            {/* Seamless Mode Switch */}
            <div className="space-y-1">
              {mode === "embedded" ? (
                <a
                  role="menuitem"
                  href={TAROT_APP_CONFIG.standaloneFromParentPath}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-[3px] px-3 py-2.5 min-h-[48px] text-[13.5px] font-medium text-[var(--text-main)] hover:bg-[var(--accent-starlight-bg)] hover:text-[var(--accent-starlight)] transition-colors"
                >
                  <span className="w-8 h-8 rounded-[4px] bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
                    <Maximize2 className="w-4 h-4 text-[var(--accent-starlight)]" />
                  </span>
                  <div className="min-w-0">
                    <div>切換至獨立全螢幕 APP</div>
                    <div className="text-[12px] font-normal text-[var(--text-muted)]">
                      純淨無干擾介面，支援加入手機桌面
                    </div>
                  </div>
                </a>
              ) : (
                <>
                  <a
                    role="menuitem"
                    href="/home"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-[3px] px-3 py-2.5 min-h-[48px] text-[13.5px] font-medium text-[var(--text-main)] hover:bg-[var(--bg-card-elevated)] transition-colors"
                  >
                    <BrandEmblem size={30} kiln="flagship" />
                    <div className="min-w-0">
                      <div>返回玄樞主站・每日書房</div>
                      <div className="text-[12px] font-normal text-[var(--text-muted)]">
                        今日運勢、吉時與全館捷徑
                      </div>
                    </div>
                  </a>
                  <a
                    role="menuitem"
                    href="/overview"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-[3px] px-3 py-2.5 min-h-[48px] text-[13.5px] font-medium text-[var(--text-main)] hover:bg-[var(--bg-card-elevated)] transition-colors"
                  >
                    <span className="w-8 h-8 rounded-[4px] bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
                      <Sparkles className="w-4 h-4 text-[var(--accent-brand)]" />
                    </span>
                    <div className="min-w-0">
                      <div>十脈命盤總覽</div>
                      <div className="text-[12px] font-normal text-[var(--text-muted)]">
                        東西方十套系統交叉論證
                      </div>
                    </div>
                  </a>
                </>
              )}
            </div>

            {/* Quick Jump to Parent GENSHU Studios */}
            <div className="pt-2.5 border-t border-[var(--border-subtle)]">
              <div className="px-1 pb-2 text-[length:var(--type-meta)] font-medium tracking-[0.14em] uppercase text-[var(--text-muted)]">
                玄樞母站功能直達
              </div>
              <div className="grid grid-cols-2 gap-2">
                {PARENT_STUDIOS.map((st) => (
                  <a
                    key={st.href}
                    role="menuitem"
                    href={st.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2.5 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] hover:border-[var(--border-strong)] px-2.5 py-2.5 min-h-[48px] transition-colors"
                  >
                    <BrandEmblem size={26} kiln={st.kiln} />
                    <div className="min-w-0">
                      <div className="text-[13px] font-semibold text-[var(--text-main)] truncate">
                        {st.label}
                      </div>
                      <div className="text-[11.5px] text-[var(--text-muted)] truncate">
                        {st.sub}
                      </div>
                    </div>
                  </a>
                ))}
                <a
                  role="menuitem"
                  href="/natal"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2.5 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] hover:border-[var(--border-strong)] px-2.5 py-2.5 min-h-[48px] transition-colors"
                >
                  <span className="w-6 h-6 rounded-md bg-[var(--bg-card)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
                    <Compass className="w-3.5 h-3.5 text-[var(--accent-starlight)]" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[13px] font-semibold text-[var(--text-main)] truncate">
                      西洋星盤
                    </div>
                    <div className="text-[11.5px] text-[var(--text-muted)] truncate">
                      星曆與行運
                    </div>
                  </div>
                </a>
                <a
                  role="menuitem"
                  href="/living-chart"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2.5 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-reading-well)] hover:border-[var(--border-strong)] px-2.5 py-2.5 min-h-[48px] transition-colors"
                >
                  <span className="w-6 h-6 rounded-md bg-[var(--bg-card)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
                    <Activity className="w-3.5 h-3.5 text-[var(--accent-jade)]" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[13px] font-semibold text-[var(--text-main)] truncate">
                      活盤實驗室
                    </div>
                    <div className="text-[11.5px] text-[var(--text-muted)] truncate">
                      30 天動態節奏
                    </div>
                  </div>
                </a>
              </div>

              {mode === "embedded" && (
                <a
                  role="menuitem"
                  href="/home"
                  onClick={() => setOpen(false)}
                  className="mt-2 flex items-center justify-center gap-1.5 rounded-[3px] border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] hover:border-[var(--border-strong)] py-2 min-h-[42px] text-[12.5px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] transition-colors"
                >
                  <Home className="w-3.5 h-3.5" />
                  回到玄樞每日書房
                </a>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
