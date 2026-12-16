"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { BookMarked, Cloud, HelpCircle, Home, Search, Star } from "lucide-react";
import type { GoogleUserProfile } from "@/lib/auth/sessionCrypto";
import { BrandLockup } from "@/components/common/BrandEmblem";
import { TaijiThemeToggle } from "@/components/common/TaijiThemeToggle";
import { ScrollProgressBar } from "@/components/layout/ScrollProgressChrome";
import { BRAND_IDENTITY } from "@/lib/brand";
import { KB_MANIFEST } from "@/lib/data/kbManifest.generated";
import { STUDIO_ROUTES } from "@/lib/seoRoutes";
import { usePreferredHomeHref } from "@/lib/useIsStandalonePwa";

export interface StudioHeaderProps {
  formName: string;
  formGender: "male" | "female";
  savedProfilesCount: number;
  inkNightMode: boolean;
  loading: boolean;
  onNavigateOverview: () => void;
  onOpenBirthStudio: (mode: "create" | "saved") => void;
  onOpenOnboardingTour: () => void;
  onOpenCommandPalette: () => void;
  onOpenGlossary: () => void;
  onOpenCloudAccount?: () => void;
  authUser?: GoogleUserProfile | null;
  onToggleTheme: () => void;
}

/**
 * Bespoke Song-Edition Studio Masthead Header
 * Extracted from StudioAppClient to keep the root studio shell modular and maintainable
 * while preserving 100% identical DOM structure, keyboard hints, and ARIA selectors.
 */
export function StudioHeader({
  formName,
  formGender,
  savedProfilesCount,
  inkNightMode,
  loading,
  onNavigateOverview,
  onOpenBirthStudio,
  onOpenOnboardingTour,
  onOpenCommandPalette,
  onOpenGlossary,
  onOpenCloudAccount,
  authUser,
  onToggleTheme,
}: StudioHeaderProps) {
  const { isAppContext } = usePreferredHomeHref();
  const [avatarBroken, setAvatarBroken] = useState(false);
  useEffect(() => {
    setAvatarBroken(false);
  }, [authUser?.picture]);

  return (
    <header className="header-gallery sticky top-0 z-30 pt-[env(safe-area-inset-top)] backdrop-blur-xl [transform:translate3d(0,0,0)] border-b border-[var(--border-subtle)] bg-[var(--bg-page)]/90 select-none no-print">
      <div className="header-brand-hairline w-full" aria-hidden="true" />
      <div className="max-w-[1380px] mx-auto px-3 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-4">
        <button
          type="button"
          onClick={onNavigateOverview}
          className="flex items-center gap-2.5 sm:gap-3 min-w-0 cursor-pointer group text-left"
        >
          <div className="flex items-center gap-3 min-w-0">
            <BrandLockup
              size="lg"
              variant="seal"
              badge="十脈典藏"
              subtitle="你的天賦出廠手冊 · 東西十脈映照"
              interactive
            />
            <span className="hidden md:inline-block h-5 w-px bg-[var(--border-strong)]/80" />
            <div className="hidden md:flex flex-col justify-center min-w-0">
              <span className="text-[11.5px] tracking-[0.09em] text-[var(--text-secondary)] font-medium truncate leading-snug">
                {BRAND_IDENTITY.shortSubtitle}
              </span>
              <span className="text-[10px] font-mono tracking-[0.08em] text-[var(--text-muted)] truncate leading-snug">
                {KB_MANIFEST.dbFileCount} 座古典原典庫 · 天文星曆雙重校準
              </span>
            </div>
          </div>
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {isAppContext && (
            <Link
              href="/home"
              title="返回 GENSHU · 玄樞 APP 首頁"
              aria-label="返回 APP 首頁"
              className="inline-flex min-h-[36px] items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)]/70 sm:border-transparent hover:border-[var(--border-subtle)] transition-colors btn-tactile"
            >
              <Home className="w-3.5 h-3.5 tone-gold shrink-0" />
              <span className="hidden sm:inline">APP 首頁</span>
            </Link>
          )}

          {/* Tablet-only Quick Birth/Tour (Mobile uses the Archival Profile Ribbon & Bottom Sheet Drawer) */}
          <div className="hidden md:inline-flex lg:hidden items-center rounded-xl surface-card overflow-hidden">
            <button
              type="button"
              onClick={() => onOpenBirthStudio("create")}
              className="min-h-[36px] text-xs px-3 py-1.5 hover:bg-[var(--bg-card-elevated)] flex items-center gap-1.5 cursor-pointer font-semibold transition-colors"
              title="生成或編輯目前生辰命造"
            >
              <span
                className={`w-5 h-5 rounded-md flex items-center justify-center font-serif-editorial text-[10px] font-bold shrink-0 ${
                  formGender === "male" ? "monogram-seal-male" : "monogram-seal-female"
                }`}
              >
                {(formName.trim() || "緣").slice(0, 1)}
              </span>
              <span className="max-w-[78px] truncate">{formName || "設定生辰"}</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenBirthStudio("saved")}
              className="min-h-[36px] px-2.5 py-1.5 border-l border-[var(--border-subtle)] hover:bg-[var(--bg-card-elevated)] flex items-center gap-1 text-[11px] font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer transition-colors"
              title="開啟命造收藏庫快速切換"
              aria-label="開啟命造收藏庫"
            >
              <Star className="w-3.5 h-3.5" />
              <span className="font-mono tabular-nums">{savedProfilesCount}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenOnboardingTour}
            className="hidden md:flex lg:hidden min-h-[36px] w-9 text-xs rounded-xl surface-card hover:border-[var(--border-strong)] items-center justify-center cursor-pointer font-semibold active:scale-95"
            aria-label="開啟新手互動導覽與場景快導"
            title="新手 1 分鐘互動導覽與場景快導"
          >
            <HelpCircle className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
          </button>

          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="min-h-[40px] sm:min-h-[36px] w-[40px] sm:w-auto text-xs sm:px-3 py-1.5 rounded-xl surface-card hover:border-[var(--border-strong)] flex items-center justify-center gap-1.5 cursor-pointer touch-manipulation font-semibold btn-tactile"
            aria-label="開啟全域快速跳轉面板"
            title={`快速跳轉 ${STUDIO_ROUTES.length} 專館與工作台指令（快捷鍵 ⌘K / Ctrl+K）`}
          >
            <Search className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[var(--text-secondary)]" />
            <span className="hidden md:inline">快速跳轉</span>
            <kbd className="hidden lg:inline-block text-[10.5px] font-mono px-1.5 py-0.5 rounded bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] text-[var(--text-muted)]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onOpenGlossary}
            className="hidden sm:flex min-h-[36px] text-xs px-3 py-1.5 rounded-xl surface-card hover:border-[var(--border-strong)] items-center justify-center gap-1.5 cursor-pointer touch-manipulation font-semibold btn-tactile"
            aria-label="開啟十脈典籍百科"
            title="十脈典籍百科與資料庫管理（快捷鍵 ⌘/ / Ctrl+/）"
          >
            <BookMarked className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[var(--text-secondary)]" />
            <span className="hidden sm:inline">典籍百科</span>
            <kbd className="hidden xl:inline-block text-[10.5px] font-mono px-1.5 py-0.5 rounded bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] text-[var(--text-muted)]">
              ⌘/
            </kbd>
          </button>

          {onOpenCloudAccount && (
            <button
              type="button"
              onClick={onOpenCloudAccount}
              className={`min-h-[40px] sm:min-h-[36px] px-2.5 sm:px-3 py-1.5 rounded-xl surface-card hover:border-[var(--border-strong)] flex items-center justify-center gap-1.5 text-xs cursor-pointer touch-manipulation font-semibold btn-tactile ${
                authUser ? "border-[var(--accent-brand)]/45" : ""
              }`}
              aria-label={authUser ? `Google 帳號：${authUser.name}（管理雲端備份）` : "Google 帳號登入與資料備份還原"}
              title={authUser ? `${authUser.name} (${authUser.email}) · 雲端備份與還原` : "Google 帳號登入與雲端／本機備份還原"}
            >
              {authUser?.picture && !avatarBroken ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={authUser.picture}
                  alt={authUser.name}
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarBroken(true)}
                  className="w-5 h-5 rounded-full object-cover border border-[var(--border-strong)] shrink-0"
                />
              ) : authUser ? (
                <span className="w-5 h-5 rounded-full bg-[var(--accent-brand-bg)] tone-brand border border-[var(--accent-brand)]/35 font-serif-editorial text-[10px] font-bold leading-none flex items-center justify-center shrink-0">
                  {(authUser.name?.trim() || authUser.email?.trim() || "G").slice(0, 1).toUpperCase()}
                </span>
              ) : (
                <Cloud className="w-4 h-4 sm:w-3.5 sm:h-3.5 shrink-0 text-[var(--text-secondary)]" />
              )}
              <span className="hidden md:inline max-w-[84px] truncate">
                {authUser ? authUser.name : "帳號備份"}
              </span>
              {authUser && (
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[var(--accent-jade)] shrink-0"
                />
              )}
            </button>
          )}

          <TaijiThemeToggle isYin={inkNightMode} onToggle={onToggleTheme} />
        </div>
      </div>
      <ScrollProgressBar loading={loading} />
    </header>
  );
}
