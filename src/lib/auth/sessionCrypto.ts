import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";

/**
 * GENSHU · 玄樞 — Zero-Dependency AES-256-GCM Encrypted Cookie & PKCE Utilities
 *
 * Strictly server-side (`node:crypto`). Keeps Google OAuth tokens exclusively inside
 * authenticated, HttpOnly, SameSite=Lax cookies so client JS can never read access/refresh tokens.
 */

export const SESSION_COOKIE_NAME = "genshu_session";
export const OAUTH_STATE_COOKIE_NAME = "genshu_oauth_state";

export const SESSION_MAX_AGE_SEC = 30 * 24 * 60 * 60; // 30 days
export const OAUTH_STATE_MAX_AGE_SEC = 10 * 60; // 10 minutes

export interface GoogleUserProfile {
  sub: string;
  email: string;
  name: string;
  picture?: string;
  emailVerified?: boolean;
}

export interface GoogleSessionPayload {
  user: GoogleUserProfile;
  accessToken: string;
  refreshToken?: string;
  expiresAt: number; // Unix timestamp ms
}

export interface OAuthStateCookiePayload {
  state: string;
  codeVerifier: string;
  returnTo: string;
  createdAt: number;
}

let ephemeralFallbackSecret: string | null = null;

function resolveSecretMaterial(): string {
  const configured =
    process.env.AUTH_SESSION_SECRET?.trim() ||
    process.env.GOOGLE_CLIENT_SECRET?.trim();
  if (configured && configured.length >= 16) {
    return configured;
  }
  if (!ephemeralFallbackSecret) {
    ephemeralFallbackSecret = randomBytes(32).toString("hex");
  }
  return ephemeralFallbackSecret;
}

function deriveAesKey(secretOverride?: string): Buffer {
  const raw = secretOverride?.trim() || resolveSecretMaterial();
  return createHash("sha256").update(`genshu-auth-v1:${raw}`).digest();
}

/** Check whether Google OAuth 2.0 credentials are configured in the runtime environment */
export function isGoogleAuthConfigured(): boolean {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim() || "";
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim() || "";
  return clientId.length > 8 && clientSecret.length > 8;
}

/** Generate cryptographically secure OAuth state token (32 bytes hex) */
export function generateOAuthState(): string {
  return randomBytes(32).toString("hex");
}

/** Generate RFC 7636 PKCE verifier & S256 challenge */
export function generatePkcePair(): { codeVerifier: string; codeChallenge: string } {
  const codeVerifier = randomBytes(32).toString("base64url");
  const codeChallenge = createHash("sha256").update(codeVerifier).digest("base64url");
  return { codeVerifier, codeChallenge };
}

/** Constant-time string comparison (prevents timing side-channels on state verification) */
export function timingSafeEqualStr(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

/** Strictly allow relative internal app paths to prevent Open Redirect attacks */
export function sanitizeReturnTo(raw: string | null | undefined, fallback = "/overview"): string {
  if (!raw || typeof raw !== "string") return fallback;
  const trimmed = raw.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.includes("\\")) {
    return fallback;
  }
  // Prevent scheme injection or control chars
  if (/[\r\n\t]/.test(trimmed) || /^\/[a-z]+:/i.test(trimmed)) {
    return fallback;
  }
  return trimmed.slice(0, 240);
}

/** Encrypt any JSON-serializable object into a compact base64url AES-256-GCM token */
export function encryptSessionToken<T>(payload: T, secretOverride?: string): string {
  const key = deriveAesKey(secretOverride);
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const plaintext = Buffer.from(JSON.stringify(payload), "utf8");
  const ciphertext = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const authTag = cipher.getAuthTag();
  // Format: v1.<iv>.<tag>.<ciphertext>
  return `v1.${iv.toString("base64url")}.${authTag.toString("base64url")}.${ciphertext.toString("base64url")}`;
}

/** Decrypt & authenticate a v1 AES-256-GCM token; returns null on any tamper or format error */
export function decryptSessionToken<T>(token: string | undefined | null, secretOverride?: string): T | null {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 4 || parts[0] !== "v1") return null;
  try {
    const key = deriveAesKey(secretOverride);
    const iv = Buffer.from(parts[1], "base64url");
    const authTag = Buffer.from(parts[2], "base64url");
    const ciphertext = Buffer.from(parts[3], "base64url");
    if (iv.length !== 12 || authTag.length !== 16 || ciphertext.length === 0) {
      return null;
    }
    const decipher = createDecipheriv("aes-256-gcm", key, iv);
    decipher.setAuthTag(authTag);
    const decrypted = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
    return JSON.parse(decrypted.toString("utf8")) as T;
  } catch {
    return null;
  }
}

/** Standard secure cookie attributes for NextResponse.cookies.set */
export function buildSecureCookieOptions(maxAgeSec: number) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: maxAgeSec,
  };
}

/** Parse a specific cookie value from a standard Request Cookie header */
export function readCookieFromRequest(request: Request, name: string): string | null {
  const cookieHeader = request.headers.get("cookie");
  if (!cookieHeader) return null;
  const pairs = cookieHeader.split(";");
  for (const pair of pairs) {
    const idx = pair.indexOf("=");
    if (idx === -1) continue;
    const k = pair.slice(0, idx).trim();
    if (k === name) {
      const v = pair.slice(idx + 1).trim();
      try {
        return decodeURIComponent(v);
      } catch {
        return v;
      }
    }
  }
  return null;
}

/** Build a clean callback origin from request headers or NEXT_PUBLIC_SITE_URL */
export function resolvePublicOrigin(request: Request): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const reqUrl = new URL(request.url);
  if (reqUrl.hostname === "localhost" || reqUrl.hostname === "127.0.0.1") {
    return reqUrl.origin;
  }
  const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() || "https";
  if (forwardedHost && !forwardedHost.includes(" ")) {
    return `${forwardedProto}://${forwardedHost}`;
  }
  if (envUrl) {
    try {
      return new URL(envUrl).origin;
    } catch {
      // fallback to reqUrl.origin
    }
  }
  return reqUrl.origin;
}
