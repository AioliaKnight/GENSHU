"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandLockup } from "@/components/common/BrandEmblem";
import { TaijiThemeToggle } from "@/components/common/TaijiThemeToggle";
import {
  CORE_STUDIO_QUICK_LINKS,
  MASTHEAD_NAV_ITEM_ACTIVE,
  MASTHEAD_NAV_ITEM_BASE,
  MASTHEAD_NAV_ITEM_IDLE,
  MASTHEAD_NAV_TRACK_CLASS,
  SiteMasthead,
} from "@/components/layout/SiteMasthead";
import { STORAGE_KEYS, applySavedTheme } from "@/lib/storage";

/**
 * Shared public-page masthead for standalone routes such as /pricing and /research.
 * Keeps visitors landing from external links inside the same site navigation.
 */
export function PublicSiteMasthead({
  currentPath,
}: {
  currentPath: "/pricing" | "/research" | "/wiki" | "/tarot-app" | "/home-direction" | "/trust" | "/night";
}) {
  const [isYin, setIsYin] = useState(false);

  useEffect(() => {
    setIsYin(applySavedTheme());
  }, []);

  const handleToggleTheme = () => {
    const next = !isYin;
    setIsYin(next);
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("theme-ink", next);
    }
    try {
      window.localStorage.setItem(STORAGE_KEYS.THEME, next ? "ink" : "paper");
    } catch {
      // ignore
    }
  };

  return (
    <SiteMasthead
      maxWidthClass="max-w-6xl"
      zIndexClass="z-30"
      left={
        <Link href="/" className="flex items-center min-w-0 min-h-[40px] group" title="返回 GENSHU · 玄樞產品介紹">
          <BrandLockup size="md" variant="seal" interactive />
        </Link>
      }
      center={
        <nav aria-label="公開頁快速導覽" className={`hidden md:flex ${MASTHEAD_NAV_TRACK_CLASS}`}>
          {CORE_STUDIO_QUICK_LINKS.slice(0, 4).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${MASTHEAD_NAV_ITEM_BASE} ${MASTHEAD_NAV_ITEM_IDLE}`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/wiki"
            aria-current={currentPath === "/wiki" ? "page" : undefined}
            className={`${MASTHEAD_NAV_ITEM_BASE} ${
              currentPath === "/wiki" ? MASTHEAD_NAV_ITEM_ACTIVE : MASTHEAD_NAV_ITEM_IDLE
            }`}
          >
            百科
          </Link>
          <Link
            href="/pricing"
            aria-current={currentPath === "/pricing" ? "page" : undefined}
            className={`${MASTHEAD_NAV_ITEM_BASE} ${
              currentPath === "/pricing" ? MASTHEAD_NAV_ITEM_ACTIVE : MASTHEAD_NAV_ITEM_IDLE
            }`}
          >
            方案
          </Link>
          <Link
            href="/research"
            aria-current={currentPath === "/research" ? "page" : undefined}
            className={`${MASTHEAD_NAV_ITEM_BASE} ${
              currentPath === "/research" ? MASTHEAD_NAV_ITEM_ACTIVE : MASTHEAD_NAV_ITEM_IDLE
            }`}
          >
            研究
          </Link>
        </nav>
      }
      right={
        <>
          <Link
            href="/home"
            className="min-h-[40px] px-3 py-1.5 rounded-xl btn-imperial btn-tactile text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <span>APP 首頁</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <TaijiThemeToggle isYin={isYin} onToggle={handleToggleTheme} />
        </>
      }
    />
  );
}
