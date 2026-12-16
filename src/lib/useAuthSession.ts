"use client";

import { useCallback, useEffect, useState } from "react";
import type { GoogleUserProfile } from "@/lib/auth/sessionCrypto";

export interface AuthSessionState {
  loaded: boolean;
  configured: boolean;
  authenticated: boolean;
  user: GoogleUserProfile | null;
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
      const res = await fetch("/api/auth/session", {
        cache: "no-store",
        credentials: "same-origin",
        signal,
      });
      if (!res.ok) {
        if (!signal?.aborted) {
          setSession((prev) => ({ ...prev, loaded: true }));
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
        configured: Boolean(data?.configured),
        authenticated: Boolean(authedUser),
        user: authedUser,
      });
    } catch {
      if (!signal?.aborted) {
        setSession((prev) => ({ ...prev, loaded: true }));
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

    return () => {
      ctrl.abort();
      window.removeEventListener("pageshow", onPageShow);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener(AUTH_CHANGED_EVENT, onAuthChanged);
    };
  }, [refresh]);

  return { session, refresh };
}
