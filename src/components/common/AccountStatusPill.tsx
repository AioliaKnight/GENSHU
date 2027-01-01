"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { LogIn } from "lucide-react";
import type { GoogleUserProfile } from "@/lib/auth/sessionCrypto";

interface AccountStatusPillProps {
  loaded: boolean;
  user: GoogleUserProfile | null;
  accountHref: string;
  loginHref: string;
  /** "pill" for Landing Page rounded-full header; "studio" for App Home rounded-xl header */
  variant?: "pill" | "studio";
  /** Keep pill compact (avatar + status dot) below xl breakpoint on crowded nav headers */
  compactNameBelowXl?: boolean;
}

/**
 * Song-Edition Header Account Control
 * - Never flashes a "登入" button while `/api/auth/session` is still resolving.
 * - Shows Google avatar (with celadon monogram fallback if avatar fails to load) + name + jade status dot when signed in.
 * - Shows a crisp "登入" CTA only after session verification confirms the user is signed out.
 */
export function AccountStatusPill({
  loaded,
  user,
  accountHref,
  loginHref,
  variant = "pill",
  compactNameBelowXl = false,
}: AccountStatusPillProps) {
  const [avatarBroken, setAvatarBroken] = useState(false);

  useEffect(() => {
    setAvatarBroken(false);
  }, [user?.picture]);

  const radiusClass =
    variant === "studio"
      ? "rounded-xl min-h-[40px] sm:min-h-[40px]"
      : "rounded-full min-h-[40px] sm:min-h-[40px]";

  // 1. Signed in (live or instant sessionStorage hint) -> never show "登入"
  if (user) {
    const initial = (user.name?.trim() || user.email?.trim() || "G").slice(0, 1).toUpperCase();
    return (
      <Link
        href={accountHref}
        title={`已登入 ${user.name} (${user.email}) · 管理帳號與雲端同步`}
        aria-label={`已登入 ${user.name}，管理帳號與雲端同步`}
        className={`${radiusClass} inline-flex items-center gap-1.5 pl-1.5 pr-2.5 sm:pr-3 py-1 surface-card border border-[var(--accent-brand)]/45 hover:border-[var(--accent-brand)] text-xs font-semibold text-[var(--text-main)] transition-colors btn-tactile whitespace-nowrap shrink-0`}
      >
        {user.picture && !avatarBroken ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={user.picture}
            alt={user.name}
            referrerPolicy="no-referrer"
            onError={() => setAvatarBroken(true)}
            className="w-6 h-6 rounded-full object-cover border border-[var(--border-strong)] shrink-0" loading="lazy" decoding="async" />
        ) : (
          <span className="w-6 h-6 rounded-full bg-[var(--accent-brand-bg)] tone-brand border border-[var(--accent-brand)]/35 font-serif-editorial text-[length:var(--type-meta)] font-semibold leading-none flex items-center justify-center shrink-0">
            {initial}
          </span>
        )}
        <span
          className={`${compactNameBelowXl ? "hidden xl:inline" : "hidden sm:inline"} max-w-[92px] truncate`}
        >
          {user.name}
        </span>
        <span
          aria-hidden="true"
          className="w-1.5 h-1.5 rounded-full bg-[var(--accent-jade)] shrink-0"
        />
      </Link>
    );
  }

  // 2. Session check still in flight -> quiet neutral placeholder (never flash "登入")
  if (!loaded) {
    return (
      <span
        aria-busy="true"
        aria-label="檢查登入狀態"
        className={`${radiusClass} inline-flex items-center justify-center w-[66px] sm:w-[76px] border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)]/65 animate-pulse`}
      />
    );
  }

  // 3. Verified signed out -> crisp "登入" CTA
  return (
    <Link
      href={loginHref}
      className={`${radiusClass} inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 surface-card border border-[var(--border-strong)] hover:border-[var(--accent-brand)] hover:bg-[var(--accent-brand-bg)] text-xs font-semibold text-[var(--text-main)] transition-colors duration-200 btn-tactile whitespace-nowrap shrink-0`}
    >
      <LogIn className="w-3.5 h-3.5 tone-brand shrink-0" />
      <span>登入</span>
    </Link>
  );
}
