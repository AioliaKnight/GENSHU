import type { GoogleSessionPayload, GoogleUserProfile } from "./sessionCrypto";

/**
 * GENSHU · 玄樞 — Google OAuth 2.0 + Google Drive `appDataFolder` Private Cloud Vault
 *
 * Privacy-First Cloud Backup Architecture:
 * - Requests ONLY `openid email profile https://www.googleapis.com/auth/drive.appdata`.
 * - `drive.appdata` accesses ONLY a hidden, app-private folder inside the user's own Google Drive.
 * - Cannot read, list, or touch any of the user's personal Google Drive files.
 * - GENSHU servers NEVER persist user birth charts or divination logs in a database.
 */

export const GOOGLE_OAUTH_SCOPES = [
  "openid",
  "email",
  "profile",
  "https://www.googleapis.com/auth/drive.appdata",
].join(" ");

export const CLOUD_BACKUP_FILENAME = "genshu-vault-backup.json";

const GOOGLE_AUTH_ENDPOINT = "https://accounts.google.com/o/oauth2/v2/auth";
const GOOGLE_TOKEN_ENDPOINT = "https://oauth2.googleapis.com/token";
const GOOGLE_USERINFO_ENDPOINT = "https://openidconnect.googleapis.com/v1/userinfo";
const GOOGLE_REVOKE_ENDPOINT = "https://oauth2.googleapis.com/revoke";
const DRIVE_FILES_ENDPOINT = "https://www.googleapis.com/drive/v3/files";
const DRIVE_UPLOAD_ENDPOINT = "https://www.googleapis.com/upload/drive/v3/files";

const DEFAULT_TIMEOUT_MS = 10_000;

export interface CloudBackupFileMeta {
  fileId: string;
  name: string;
  modifiedTime: string;
  sizeBytes: number;
  exportedAt?: string;
  checksum?: string;
  profilesCount?: number;
  recordsCount?: number;
}

export function buildGoogleAuthUrl(params: {
  clientId: string;
  redirectUri: string;
  state: string;
  codeChallenge: string;
}): string {
  const url = new URL(GOOGLE_AUTH_ENDPOINT);
  url.searchParams.set("client_id", params.clientId);
  url.searchParams.set("redirect_uri", params.redirectUri);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", GOOGLE_OAUTH_SCOPES);
  url.searchParams.set("access_type", "offline");
  url.searchParams.set("prompt", "consent select_account");
  url.searchParams.set("state", params.state);
  url.searchParams.set("code_challenge", params.codeChallenge);
  url.searchParams.set("code_challenge_method", "S256");
  return url.toString();
}

export async function exchangeGoogleAuthCode(params: {
  code: string;
  codeVerifier: string;
  redirectUri: string;
}): Promise<{
  accessToken: string;
  refreshToken?: string;
  expiresInSec: number;
}> {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim() || "";
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim() || "";

  const form = new URLSearchParams({
    code: params.code,
    client_id: clientId,
    client_secret: clientSecret,
    redirect_uri: params.redirectUri,
    grant_type: "authorization_code",
    code_verifier: params.codeVerifier,
  });

  const res = await fetch(GOOGLE_TOKEN_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: form.toString(),
    signal: AbortSignal.timeout(DEFAULT_TIMEOUT_MS),
  });

  if (!res.ok) {
    throw new Error(`Google token exchange failed (${res.status})`);
  }

  const data = (await res.json()) as {
    access_token?: string;
    refresh_token?: string;
    expires_in?: number;
  };
  if (!data.access_token) {
    throw new Error("Google token response missing access_token");
  }

  return {
    accessToken: data.access_token,
    refreshToken: data.refresh_token,
    expiresInSec: Number(data.expires_in) || 3500,
  };
}

export async function refreshGoogleAccessToken(refreshToken: string): Promise<{
  accessToken: string;
  expiresInSec: number;
}> {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim() || "";
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim() || "";

  const form = new URLSearchParams({
    refresh_token: refreshToken,
    client_id: clientId,
    client_secret: clientSecret,
    grant_type: "refresh_token",
  });

  const res = await fetch(GOOGLE_TOKEN_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: form.toString(),
    signal: AbortSignal.timeout(DEFAULT_TIMEOUT_MS),
  });

  if (!res.ok) {
    throw new Error(`Google token refresh failed (${res.status})`);
  }

  const data = (await res.json()) as {
    access_token?: string;
    expires_in?: number;
  };
  if (!data.access_token) {
    throw new Error("Google refresh response missing access_token");
  }

  return {
    accessToken: data.access_token,
    expiresInSec: Number(data.expires_in) || 3500,
  };
}

export async function fetchGoogleUserProfile(accessToken: string): Promise<GoogleUserProfile> {
  const res = await fetch(GOOGLE_USERINFO_ENDPOINT, {
    headers: { Authorization: `Bearer ${accessToken}` },
    signal: AbortSignal.timeout(DEFAULT_TIMEOUT_MS),
  });
  if (!res.ok) {
    throw new Error(`Google userinfo fetch failed (${res.status})`);
  }
  const data = (await res.json()) as {
    sub?: string;
    email?: string;
    name?: string;
    picture?: string;
    email_verified?: boolean;
  };
  if (!data.sub || !data.email) {
    throw new Error("Google userinfo missing sub/email");
  }
  return {
    sub: data.sub,
    email: data.email,
    name: data.name || data.email.split("@")[0] || "Google 使用者",
    picture: typeof data.picture === "string" ? data.picture : undefined,
    emailVerified: Boolean(data.email_verified),
  };
}

/** Best-effort token revocation on logout / disconnect */
export async function revokeGoogleToken(token: string): Promise<void> {
  try {
    const form = new URLSearchParams({ token });
    await fetch(GOOGLE_REVOKE_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: form.toString(),
      signal: AbortSignal.timeout(6_000),
    });
  } catch {
    // non-fatal during sign-out
  }
}

/** Ensure session accessToken is fresh; refreshes automatically when within 60s of expiry */
export async function ensureFreshGoogleSession(
  session: GoogleSessionPayload
): Promise<{ session: GoogleSessionPayload; refreshed: boolean } | null> {
  const now = Date.now();
  if (session.expiresAt > now + 60_000) {
    return { session, refreshed: false };
  }
  if (!session.refreshToken) {
    return null;
  }
  try {
    const fresh = await refreshGoogleAccessToken(session.refreshToken);
    return {
      refreshed: true,
      session: {
        ...session,
        accessToken: fresh.accessToken,
        expiresAt: now + fresh.expiresInSec * 1000,
      },
    };
  } catch {
    return null;
  }
}

interface DriveFileListItem {
  id?: string;
  name?: string;
  modifiedTime?: string;
  size?: string;
  appProperties?: Record<string, string>;
}

function toBackupMeta(item: DriveFileListItem): CloudBackupFileMeta | null {
  if (!item.id) return null;
  const props = item.appProperties || {};
  return {
    fileId: item.id,
    name: item.name || CLOUD_BACKUP_FILENAME,
    modifiedTime: item.modifiedTime || new Date().toISOString(),
    sizeBytes: Number(item.size) || 0,
    exportedAt: props.exportedAt,
    checksum: props.checksum,
    profilesCount: props.profilesCount ? Number(props.profilesCount) : undefined,
    recordsCount: props.recordsCount ? Number(props.recordsCount) : undefined,
  };
}

/** Find the latest backup file in Google Drive hidden appDataFolder */
export async function findDriveBackupMeta(accessToken: string): Promise<CloudBackupFileMeta | null> {
  const url = new URL(DRIVE_FILES_ENDPOINT);
  url.searchParams.set("spaces", "appDataFolder");
  url.searchParams.set("q", `name='${CLOUD_BACKUP_FILENAME}' and trashed=false`);
  url.searchParams.set("fields", "files(id,name,modifiedTime,size,appProperties)");
  url.searchParams.set("orderBy", "modifiedTime desc");
  url.searchParams.set("pageSize", "1");

  const res = await fetch(url.toString(), {
    headers: { Authorization: `Bearer ${accessToken}` },
    signal: AbortSignal.timeout(DEFAULT_TIMEOUT_MS),
  });
  if (!res.ok) {
    throw new Error(`Google Drive metadata query failed (${res.status})`);
  }
  const data = (await res.json()) as { files?: DriveFileListItem[] };
  const first = data.files?.[0];
  return first ? toBackupMeta(first) : null;
}

/** Download full backup JSON from Google Drive hidden appDataFolder */
export async function downloadDriveBackup(accessToken: string): Promise<{
  meta: CloudBackupFileMeta | null;
  snapshot: unknown | null;
}> {
  const meta = await findDriveBackupMeta(accessToken);
  if (!meta) {
    return { meta: null, snapshot: null };
  }

  const dlUrl = `${DRIVE_FILES_ENDPOINT}/${encodeURIComponent(meta.fileId)}?alt=media`;
  const res = await fetch(dlUrl, {
    headers: { Authorization: `Bearer ${accessToken}` },
    signal: AbortSignal.timeout(DEFAULT_TIMEOUT_MS),
  });
  if (!res.ok) {
    throw new Error(`Google Drive backup download failed (${res.status})`);
  }
  const snapshot = await res.json();
  return { meta, snapshot };
}

/** Upload or update backup JSON in Google Drive hidden appDataFolder */
export async function uploadDriveBackup(params: {
  accessToken: string;
  snapshotJson: string;
  appProperties: {
    exportedAt: string;
    checksum: string;
    profilesCount: number;
    recordsCount: number;
  };
}): Promise<CloudBackupFileMeta> {
  const existing = await findDriveBackupMeta(params.accessToken);
  const boundary = `genshu_vault_boundary_${Date.now().toString(36)}`;

  const metadataObj: Record<string, unknown> = {
    name: CLOUD_BACKUP_FILENAME,
    mimeType: "application/json",
    appProperties: {
      exportedAt: params.appProperties.exportedAt.slice(0, 48),
      checksum: params.appProperties.checksum.slice(0, 32),
      profilesCount: String(params.appProperties.profilesCount),
      recordsCount: String(params.appProperties.recordsCount),
    },
  };
  if (!existing) {
    metadataObj.parents = ["appDataFolder"];
  }

  const multipartBody = [
    `--${boundary}`,
    "Content-Type: application/json; charset=UTF-8",
    "",
    JSON.stringify(metadataObj),
    `--${boundary}`,
    "Content-Type: application/json; charset=UTF-8",
    "",
    params.snapshotJson,
    `--${boundary}--`,
  ].join("\r\n");

  const endpoint = existing
    ? `${DRIVE_UPLOAD_ENDPOINT}/${encodeURIComponent(existing.fileId)}?uploadType=multipart&fields=id,name,modifiedTime,size,appProperties`
    : `${DRIVE_UPLOAD_ENDPOINT}?uploadType=multipart&fields=id,name,modifiedTime,size,appProperties`;

  const res = await fetch(endpoint, {
    method: existing ? "PATCH" : "POST",
    headers: {
      Authorization: `Bearer ${params.accessToken}`,
      "Content-Type": `multipart/related; boundary=${boundary}`,
    },
    body: multipartBody,
    signal: AbortSignal.timeout(DEFAULT_TIMEOUT_MS),
  });

  if (!res.ok) {
    throw new Error(`Google Drive backup upload failed (${res.status})`);
  }

  const saved = (await res.json()) as DriveFileListItem;
  const meta = toBackupMeta(saved);
  if (!meta) {
    throw new Error("Google Drive upload response missing file metadata");
  }
  return meta;
}

/** Permanently delete backup file from Google Drive hidden appDataFolder */
export async function deleteDriveBackup(accessToken: string): Promise<{ deleted: boolean }> {
  const existing = await findDriveBackupMeta(accessToken);
  if (!existing) {
    return { deleted: false };
  }
  const delUrl = `${DRIVE_FILES_ENDPOINT}/${encodeURIComponent(existing.fileId)}`;
  const res = await fetch(delUrl, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${accessToken}` },
    signal: AbortSignal.timeout(DEFAULT_TIMEOUT_MS),
  });
  if (!res.ok && res.status !== 404) {
    throw new Error(`Google Drive backup delete failed (${res.status})`);
  }
  return { deleted: true };
}
