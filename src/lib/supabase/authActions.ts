"use client";

import { createSupabaseBrowserClient } from "./client";

export type SupabaseOAuthProvider = "google" | "apple";

function buildAuthCallbackUrl(returnTo?: string): string {
  if (typeof window === "undefined") return "/auth/callback";
  const nextPath =
    returnTo && returnTo.startsWith("/") && !returnTo.startsWith("//")
      ? returnTo
      : `${window.location.pathname}${window.location.search}`;
  const url = new URL("/auth/callback", window.location.origin);
  url.searchParams.set("next", nextPath);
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
  const { error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: buildAuthCallbackUrl(returnTo),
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
      emailRedirectTo: buildAuthCallbackUrl(returnTo),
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
