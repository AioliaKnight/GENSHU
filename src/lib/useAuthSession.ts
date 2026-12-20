"use client";

import { useCallback, useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import type { GoogleUserProfile } from "@/lib/auth/sessionCrypto";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export interface AuthSessionState {
  loaded: boolean;
  configured: boolean;
  authenticated: boolean;
  provider?: "supabase" | "google-legacy" | null;
  user: GoogleUserProfile | null;
}

function mapSupabaseUser(u: User | null): GoogleUserProfile | null {
  if (!u || !u.id) return null;
  const meta = (u.user_metadata || {}) as Record<string, unknown>;
  const name =
    (typeof meta.full_name === "string" && meta.full_name.trim()) ||
    (typeof meta.name === "string" && meta.name.trim()) ||
    (u.email ? u.email.split("@")[0] : "GENSHU 會員");
  const picture =
    (typeof meta.avatar_url === "string" && meta.avatar_url.trim()) ||
    (typeof meta.picture === "string" && meta.picture.trim()) ||
    undefined;
  return {
    sub: u.id,
    email: u.email || "",
    name,
    picture,
    emailVerified: Boolean(u.email_confirmed_at),
  };
}

const AUTH_HINT_STORAGE_KEY = "genshu_auth_hint_v1";
const AUTH_CHANGED_EVENT = "genshu:auth-changed";

interface AuthHintPayload {
  user: GoogleUserProfile | null;
  ts: number;
}

/**
 * Read public (non-sensitive) display profile hint from sessionStorage
 * so client-side transitions between `/`, `/overview`, `/home`, and `/login`
 * never flash a stale "登入" button before `/api/auth/session` resolves.
 */
export function readCachedAuthUser(): GoogleUserProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(AUTH_HINT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthHintPayload;
    if (!parsed?.user?.sub) return null;
    // Expire hint after 12 hours; live /api/auth/session always reconciles immediately.
    if (Date.now() - (parsed.ts || 0) > 12 * 60 * 60 * 1000) {
      window.sessionStorage.removeItem(AUTH_HINT_STORAGE_KEY);
      return null;
    }
    return parsed.user;
  } catch {
    return null;
  }
}

/** Persist or clear the public display profile hint in sessionStorage. */
export function writeCachedAuthUser(user: GoogleUserProfile | null): void {
  if (typeof window === "undefined") return;
  try {
    if (user && user.sub) {
      const safeUser: GoogleUserProfile = {
        sub: user.sub,
        email: user.email,
        name: user.name,
        picture: user.picture,
        emailVerified: user.emailVerified,
      };
      const payload: AuthHintPayload = { user: safeUser, ts: Date.now() };
      window.sessionStorage.setItem(AUTH_HINT_STORAGE_KEY, JSON.stringify(payload));
    } else {
      window.sessionStorage.removeItem(AUTH_HINT_STORAGE_KEY);
    }
  } catch {
    // ignore private-mode / storage quota errors
  }
}

/**
 * Broadcast a sign-in or sign-out update immediately across all mounted headers
 * in the current tab so no page keeps showing a stale "登入" button.
 */
export function notifyAuthSessionChanged(user: GoogleUserProfile | null): void {
  writeCachedAuthUser(user);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(AUTH_CHANGED_EVENT, { detail: { user } }));
  }
}

/**
 * Shared SSR-safe Google OAuth session hook.
 * - Hydrates optimistically from sessionStorage on client mount (zero "登入" flash)
 * - Always verifies against live `GET /api/auth/session` (`cache: "no-store"`)
 * - Re-validates automatically on `pageshow` (bfcache back-nav), `visibilitychange`,
 *   and in-app `genshu:auth-changed` broadcasts.
 */
export function useAuthSession() {
  const [session, setSession] = useState<AuthSessionState>({
    loaded: false,
    configured: false,
    authenticated: false,
    user: null,
  });

  const refresh = useCallback(async (signal?: AbortSignal) => {
    try {
      const supabase = createSupabaseBrowserClient();
      if (supabase) {
        const { data } = await supabase.auth.getUser();
        if (signal?.aborted) return;
        const sbUser = mapSupabaseUser(data?.user ?? null);
        if (sbUser) {
          writeCachedAuthUser(sbUser);
          setSession({
            loaded: true,
            configured: true,
            authenticated: true,
            provider: "supabase",
            user: sbUser,
          });
          return;
        }
      }

      const res = await fetch("/api/auth/session", {
        cache: "no-store",
        credentials: "same-origin",
        signal,
      });
      if (!res.ok) {
        if (!signal?.aborted) {
          setSession((prev) => ({
            ...prev,
            loaded: true,
            configured: prev.configured || Boolean(supabase),
          }));
        }
        return;
      }
      const data = await res.json();
      if (signal?.aborted) return;
      const authedUser: GoogleUserProfile | null =
        data?.authenticated && data?.user?.sub ? (data.user as GoogleUserProfile) : null;
      writeCachedAuthUser(authedUser);
      setSession({
        loaded: true,
        configured: Boolean(supabase) || Boolean(data?.configured),
        authenticated: Boolean(authedUser),
        provider: authedUser ? "google-legacy" : null,
        user: authedUser,
      });
    } catch {
      if (!signal?.aborted) {
        const supabase = createSupabaseBrowserClient();
        setSession((prev) => ({
          ...prev,
          loaded: true,
          configured: prev.configured || Boolean(supabase),
        }));
      }
    }
  }, []);

  useEffect(() => {
    const cached = readCachedAuthUser();
    if (cached) {
      setSession((prev) =>
        prev.loaded
          ? prev
          : {
              loaded: false,
              configured: true,
              authenticated: true,
              user: cached,
            }
      );
    }

    const ctrl = new AbortController();
    void refresh(ctrl.signal);

    const onPageShow = () => {
      void refresh();
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        void refresh();
      }
    };
    const onAuthChanged = (event: Event) => {
      const custom = event as CustomEvent<{ user?: GoogleUserProfile | null }>;
      const nextUser = custom.detail?.user ?? null;
      setSession((prev) => ({
        loaded: true,
        configured: prev.configured || Boolean(nextUser),
        authenticated: Boolean(nextUser),
        user: nextUser,
      }));
    };

    window.addEventListener("pageshow", onPageShow);
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener(AUTH_CHANGED_EVENT, onAuthChanged);

    const supabase = createSupabaseBrowserClient();
    const authSub = supabase
      ? supabase.auth.onAuthStateChange((_event, nextSession) => {
          const sbUser = mapSupabaseUser(nextSession?.user ?? null);
          writeCachedAuthUser(sbUser);
          setSession({
            loaded: true,
            configured: true,
            authenticated: Boolean(sbUser),
            provider: sbUser ? "supabase" : null,
            user: sbUser,
          });
        })
      : null;

    return () => {
      ctrl.abort();
      authSub?.data.subscription.unsubscribe();
      window.removeEventListener("pageshow", onPageShow);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener(AUTH_CHANGED_EVENT, onAuthChanged);
    };
  }, [refresh]);

  return { session, refresh };
}
