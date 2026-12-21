"use client";

import { useEffect, useState } from "react";
import { createSupabaseBrowserClient } from "./client";
import { getSupabasePublicConfig } from "./config";

export type SupabaseOAuthProvider = "google" | "apple";

export interface SupabaseAuthProviderStatus {
  loaded: boolean;
  google: boolean;
  apple: boolean;
  email: boolean;
}

const DEFAULT_PROVIDERS: SupabaseAuthProviderStatus = {
  loaded: false,
  google: false,
  apple: false,
  email: true,
};

let cachedProviderStatus: { value: SupabaseAuthProviderStatus; ts: number } | null = null;

/**
 * Query Supabase's public `/auth/v1/settings` endpoint to discover which
 * providers (`google`, `apple`, `email`) are currently enabled in the project.
 * Prevents visitors from ever hitting `400 Unsupported provider` errors while
 * automatically activating OAuth buttons the moment they are enabled in Dashboard.
 */
export async function fetchSupabaseAuthProviders(
  signal?: AbortSignal,
  options?: { forceRefresh?: boolean }
): Promise<SupabaseAuthProviderStatus> {
  const cfg = getSupabasePublicConfig();
  if (!cfg) {
    return { loaded: true, google: false, apple: false, email: false };
  }
  const cacheTtlMs = cachedProviderStatus?.value.google ? 60_000 : 5_000;
  if (
    !options?.forceRefresh &&
    cachedProviderStatus &&
    Date.now() - cachedProviderStatus.ts < cacheTtlMs
  ) {
    return cachedProviderStatus.value;
  }
  try {
    const timeoutSignal =
      typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function"
        ? AbortSignal.timeout(4000)
        : undefined;
    const mergedSignal =
      signal && timeoutSignal && typeof AbortSignal.any === "function"
        ? AbortSignal.any([signal, timeoutSignal])
        : signal || timeoutSignal;

    const res = await fetch(`${cfg.url}/auth/v1/settings`, {
      method: "GET",
      headers: { apikey: cfg.publishableKey },
      cache: "no-store",
      signal: mergedSignal,
    });
    if (!res.ok) {
      return { loaded: true, google: false, apple: false, email: true };
    }
    const data = (await res.json()) as {
      external?: { google?: boolean; apple?: boolean; email?: boolean };
    };
    const next: SupabaseAuthProviderStatus = {
      loaded: true,
      google: Boolean(data?.external?.google),
      apple: Boolean(data?.external?.apple),
      email: data?.external?.email !== false,
    };
    cachedProviderStatus = { value: next, ts: Date.now() };
    return next;
  } catch {
    return { loaded: true, google: false, apple: false, email: true };
  }
}

export function useSupabaseAuthProviders(): SupabaseAuthProviderStatus {
  const [status, setStatus] = useState<SupabaseAuthProviderStatus>(() =>
    cachedProviderStatus ? cachedProviderStatus.value : DEFAULT_PROVIDERS
  );

  useEffect(() => {
    const ctrl = new AbortController();
    void fetchSupabaseAuthProviders(ctrl.signal).then((next) => {
      if (!ctrl.signal.aborted) {
        setStatus(next);
      }
    });
    return () => ctrl.abort();
  }, []);

  return status;
}

function sanitizeNextPath(raw?: string): string {
  if (typeof window === "undefined") return "/overview";
  const candidate =
    raw && raw.startsWith("/") && !raw.startsWith("//")
      ? raw
      : `${window.location.pathname}${window.location.search}`;
  try {
    const parsed = new URL(candidate, window.location.origin);
    ["auth", "authError", "code", "error", "error_code", "error_description"].forEach((k) =>
      parsed.searchParams.delete(k)
    );
    const qs = parsed.searchParams.toString();
    return `${parsed.pathname}${qs ? `?${qs}` : ""}${parsed.hash || ""}`;
  } catch {
    return "/overview";
  }
}

const AUTH_RETURN_TO_COOKIE = "genshu_auth_return_to";

function persistAuthReturnToCookie(nextPath: string): void {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  const secureAttr = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${AUTH_RETURN_TO_COOKIE}=${encodeURIComponent(
    nextPath
  )}; Path=/; Max-Age=600; SameSite=Lax${secureAttr}`;
}

function buildAuthCallbackUrl(returnTo?: string, includeQueryNext = true): string {
  if (typeof window === "undefined") return "/auth/callback";
  const nextPath = sanitizeNextPath(returnTo);
  persistAuthReturnToCookie(nextPath);
  const url = new URL("/auth/callback", window.location.origin);
  if (includeQueryNext) {
    url.searchParams.set("next", nextPath);
  }
  return url.toString();
}

export async function signInWithSupabaseOAuth(
  provider: SupabaseOAuthProvider,
  returnTo?: string
): Promise<{ ok: boolean; error?: string }> {
  const supabase = createSupabaseBrowserClient();
  if (!supabase) {
    return { ok: false, error: "Supabase 尚未設定，無法啟動登入。" };
  }
  // Use exact `/auth/callback` without query params so Supabase Redirect URL allowlists
  // never strip `?next=` or fall back to Site URL; return path is carried via SameSite=Lax cookie.
  const { error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: buildAuthCallbackUrl(returnTo, false),
    },
  });
  if (error) {
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function signInWithSupabaseMagicLink(
  email: string,
  returnTo?: string
): Promise<{ ok: boolean; error?: string }> {
  const supabase = createSupabaseBrowserClient();
  if (!supabase) {
    return { ok: false, error: "Supabase 尚未設定，無法寄送登入連結。" };
  }
  const trimmed = email.trim().toLowerCase();
  if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return { ok: false, error: "請輸入有效的電子郵件地址。" };
  }
  const { error } = await supabase.auth.signInWithOtp({
    email: trimmed,
    options: {
      emailRedirectTo: buildAuthCallbackUrl(returnTo, true),
    },
  });
  if (error) {
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function signOutSupabase(): Promise<{ ok: boolean; error?: string }> {
  const supabase = createSupabaseBrowserClient();
  if (!supabase) return { ok: true };
  const { error } = await supabase.auth.signOut();
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

/**
 * Permanently delete the currently authenticated Supabase user and cascade-delete
 * all RLS rows (`user_profiles`, `user_vault_snapshots`, `user_entitlements`).
 * Satisfies Apple App Store Guideline 5.1.1(v) & Google Play Data Deletion.
 */
export async function deleteOwnSupabaseAccount(): Promise<{
  ok: boolean;
  message?: string;
  error?: string;
}> {
  try {
    const res = await fetch("/api/account/delete", {
      method: "DELETE",
      credentials: "same-origin",
    });
    const data = (await res.json().catch(() => ({}))) as {
      ok?: boolean;
      message?: string;
      error?: string;
    };
    if (!res.ok || !data.ok) {
      return { ok: false, error: data.error || "刪除雲端帳號失敗，請稍後再試。" };
    }
    await signOutSupabase().catch(() => undefined);
    return { ok: true, message: data.message || "已永久刪除雲端帳號與所有同步資料。" };
  } catch {
    return { ok: false, error: "連線異常，無法完成刪除請求。" };
  }
}
