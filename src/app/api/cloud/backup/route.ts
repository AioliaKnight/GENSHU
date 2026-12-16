import { NextResponse } from "next/server";
import {
  apiErrorResponse,
  checkRateLimit,
  parseJsonBody,
  rateLimitExceededResponse,
} from "@/lib/apiGuard";
import {
  deleteDriveBackup,
  downloadDriveBackup,
  ensureFreshGoogleSession,
  findDriveBackupMeta,
  revokeGoogleToken,
  uploadDriveBackup,
} from "@/lib/auth/googleDriveVault";
import {
  SESSION_COOKIE_NAME,
  buildSecureCookieOptions,
  decryptSessionToken,
  encryptSessionToken,
  isGoogleAuthConfigured,
  readCookieFromRequest,
  SESSION_MAX_AGE_SEC,
  type GoogleSessionPayload,
} from "@/lib/auth/sessionCrypto";
import { validateVaultSnapshotPayload } from "@/lib/vaultSnapshot";

const MAX_BACKUP_BYTES = 2 * 1024 * 1024; // 2 MB cap

async function requireAuthenticatedSession(request: Request) {
  if (!isGoogleAuthConfigured()) {
    return {
      ok: false as const,
      status: 503,
      error: "Google 雲端備份尚未設定金鑰，請先使用本機檔案備份與還原功能。",
    };
  }
  const rawCookie = readCookieFromRequest(request, SESSION_COOKIE_NAME);
  const decoded = decryptSessionToken<GoogleSessionPayload>(rawCookie);
  if (!decoded?.accessToken) {
    return {
      ok: false as const,
      status: 401,
      error: "請先登入 Google 帳號以使用雲端備份與還原。",
    };
  }
  const fresh = await ensureFreshGoogleSession(decoded);
  if (!fresh) {
    return {
      ok: false as const,
      status: 401,
      error: "Google 登入授權已過期，請重新登入帳號。",
    };
  }
  return {
    ok: true as const,
    session: fresh.session,
    refreshed: fresh.refreshed,
  };
}

function attachRefreshedCookie(
  res: NextResponse,
  session: GoogleSessionPayload,
  refreshed: boolean
): NextResponse {
  if (refreshed) {
    res.cookies.set(
      SESSION_COOKIE_NAME,
      encryptSessionToken(session),
      buildSecureCookieOptions(SESSION_MAX_AGE_SEC)
    );
  }
  return res;
}

/**
 * GET /api/cloud/backup
 * - `?metaOnly=1`: Returns metadata of the user's Google Drive appDataFolder backup (no full download)
 * - default: Downloads the verified vault snapshot from Google Drive appDataFolder for restore
 */
export async function GET(request: Request) {
  const rl = checkRateLimit(request, {
    namespace: "cloud-backup-read",
    limit: 30,
    windowMs: 60_000,
  });
  if (!rl.allowed) return rateLimitExceededResponse(rl);

  const auth = await requireAuthenticatedSession(request);
  if (!auth.ok) {
    return apiErrorResponse(auth.status, auth.error, rl.headers);
  }

  const reqUrl = new URL(request.url);
  const metaOnly = reqUrl.searchParams.get("metaOnly") === "1";

  try {
    if (metaOnly) {
      const meta = await findDriveBackupMeta(auth.session.accessToken);
      const res = NextResponse.json(
        {
          ok: true,
          hasBackup: Boolean(meta),
          metadata: meta,
        },
        {
          headers: {
            ...rl.headers,
            "Cache-Control": "no-store",
          },
        }
      );
      return attachRefreshedCookie(res, auth.session, auth.refreshed);
    }

    const { meta, snapshot } = await downloadDriveBackup(auth.session.accessToken);
    if (!meta || !snapshot) {
      const res = NextResponse.json(
        {
          ok: true,
          hasBackup: false,
          metadata: null,
          snapshot: null,
        },
        {
          headers: {
            ...rl.headers,
            "Cache-Control": "no-store",
          },
        }
      );
      return attachRefreshedCookie(res, auth.session, auth.refreshed);
    }

    const validated = validateVaultSnapshotPayload(snapshot);
    if (!validated.ok) {
      return apiErrorResponse(422, validated.error, rl.headers);
    }

    const res = NextResponse.json(
      {
        ok: true,
        hasBackup: true,
        metadata: meta,
        snapshot: validated.snapshot,
      },
      {
        headers: {
          ...rl.headers,
          "Cache-Control": "no-store",
        },
      }
    );
    return attachRefreshedCookie(res, auth.session, auth.refreshed);
  } catch {
    return apiErrorResponse(
      502,
      "讀取 Google 雲端備份失敗，請確認網路連線或重新登入 Google 帳號後再試。",
      rl.headers
    );
  }
}

/**
 * POST /api/cloud/backup
 * Validates FNV-1a checksum & key allowlist, then uploads the vault snapshot to the
 * user's own private Google Drive appDataFolder (GENSHU servers retain zero copy).
 */
export async function POST(request: Request) {
  const rl = checkRateLimit(request, {
    namespace: "cloud-backup-write",
    limit: 15,
    windowMs: 60_000,
  });
  if (!rl.allowed) return rateLimitExceededResponse(rl);

  const auth = await requireAuthenticatedSession(request);
  if (!auth.ok) {
    return apiErrorResponse(auth.status, auth.error, rl.headers);
  }

  const parsed = await parseJsonBody<{ snapshot?: unknown }>(request, {
    maxBytes: MAX_BACKUP_BYTES,
  });
  if (!parsed.ok) {
    return apiErrorResponse(parsed.status, parsed.error, rl.headers);
  }

  const candidate = parsed.data.snapshot ?? parsed.data;
  const validated = validateVaultSnapshotPayload(candidate);
  if (!validated.ok) {
    return apiErrorResponse(400, validated.error, rl.headers);
  }

  try {
    const serialized = JSON.stringify(validated.snapshot);
    const meta = await uploadDriveBackup({
      accessToken: auth.session.accessToken,
      snapshotJson: serialized,
      appProperties: {
        exportedAt: validated.snapshot.exportedAt,
        checksum: validated.checksum,
        profilesCount: validated.profilesCount,
        recordsCount: validated.recordsCount,
      },
    });

    const res = NextResponse.json(
      {
        ok: true,
        metadata: meta,
        checksum: validated.checksum,
        totalKeys: validated.totalKeys,
        message: `已成功備份 ${validated.totalKeys} 組資料至您的個人 Google 雲端專屬空間（校驗碼 ${validated.checksum}）。`,
      },
      {
        headers: {
          ...rl.headers,
          "Cache-Control": "no-store",
        },
      }
    );
    return attachRefreshedCookie(res, auth.session, auth.refreshed);
  } catch {
    return apiErrorResponse(
      502,
      "上傳至 Google 雲端空間失敗，請稍後再試或先下載本機 JSON 備份檔。",
      rl.headers
    );
  }
}

/**
 * DELETE /api/cloud/backup
 * Permanently deletes the backup file from Google Drive appDataFolder.
 * Supports `?disconnect=1` to also revoke OAuth authorization & sign out (Apple 5.1.1(v)).
 */
export async function DELETE(request: Request) {
  const rl = checkRateLimit(request, {
    namespace: "cloud-backup-delete",
    limit: 10,
    windowMs: 60_000,
  });
  if (!rl.allowed) return rateLimitExceededResponse(rl);

  const auth = await requireAuthenticatedSession(request);
  if (!auth.ok) {
    return apiErrorResponse(auth.status, auth.error, rl.headers);
  }

  const reqUrl = new URL(request.url);
  const disconnect = reqUrl.searchParams.get("disconnect") === "1";

  try {
    const { deleted } = await deleteDriveBackup(auth.session.accessToken);

    if (disconnect) {
      const tokenToRevoke = auth.session.refreshToken || auth.session.accessToken;
      await revokeGoogleToken(tokenToRevoke);
    }

    const res = NextResponse.json(
      {
        ok: true,
        deleted,
        disconnected: disconnect,
        message: disconnect
          ? "已永久刪除 Google 雲端備份並安全中斷帳號連結。"
          : deleted
            ? "已永久刪除 Google 雲端專屬空間中的備份檔案。"
            : "雲端專屬空間目前尚無備份檔案。",
      },
      {
        headers: {
          ...rl.headers,
          "Cache-Control": "no-store",
        },
      }
    );
    if (disconnect) {
      res.cookies.set(SESSION_COOKIE_NAME, "", buildSecureCookieOptions(0));
      return res;
    }
    return attachRefreshedCookie(res, auth.session, auth.refreshed);
  } catch {
    return apiErrorResponse(
      502,
      "刪除 Google 雲端備份時發生異常，請稍後再試。",
      rl.headers
    );
  }
}
