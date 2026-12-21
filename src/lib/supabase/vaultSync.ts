"use client";

import { createSupabaseBrowserClient } from "./client";
import type { CloudBackupFileMeta } from "@/lib/auth/googleDriveVault";
import { STORAGE_KEYS, type MingliVaultSnapshot } from "@/lib/storage";
import {
  extractTarotScopedSnapshot,
  mergeVaultSnapshots,
} from "@/lib/vaultSnapshot";

export type VaultAppScope = "genshu" | "tarot" | "bazi" | "ziwei";

export interface SupabaseVaultFileMeta extends CloudBackupFileMeta {
  revision?: number;
}

export interface RoamingBirthProfile {
  name?: string;
  gender?: "male" | "female";
  birthDate: string;
  birthTime?: string;
  birthPlace?: string;
  longitude?: number;
  latitude?: number;
  timezoneOffset?: number;
  updatedAt: string;
}

interface SupabaseVaultRow {
  app_scope: VaultAppScope;
  payload: MingliVaultSnapshot | null;
  checksum: string | null;
  updated_at: string | null;
  revision?: number | null;
}

function estimateVaultMeta(
  row: SupabaseVaultRow | null,
  appScope: VaultAppScope
): SupabaseVaultFileMeta | null {
  if (!row || !row.payload) return null;
  const payload = row.payload;
  const savedProfilesRaw = payload.entries?.[STORAGE_KEYS.SAVED_PROFILES];
  const profilesCount = Array.isArray(savedProfilesRaw) ? savedProfilesRaw.length : 0;
  let sizeBytes = 0;
  try {
    sizeBytes = new TextEncoder().encode(JSON.stringify(payload)).length;
  } catch {
    sizeBytes = 0;
  }
  return {
    fileId: `supabase:${appScope}`,
    name: `genshu-${appScope}-vault.json`,
    modifiedTime: row.updated_at || payload.exportedAt || new Date().toISOString(),
    sizeBytes,
    checksum: row.checksum || payload.checksum || "",
    profilesCount,
    ...(typeof row.revision === "number" ? { revision: row.revision } : {}),
  };
}

/**
 * Selects the user's vault row with automatic graceful fallback if the `revision`
 * column migration has not yet been applied in the target Supabase project.
 */
async function selectVaultRow(
  supabase: NonNullable<ReturnType<typeof createSupabaseBrowserClient>>,
  userId: string,
  appScope: VaultAppScope
): Promise<{ row: SupabaseVaultRow | null; supportsRevision: boolean; error?: string }> {
  const withRev = await supabase
    .from("user_vault_snapshots")
    .select("app_scope, payload, checksum, updated_at, revision")
    .eq("user_id", userId)
    .eq("app_scope", appScope)
    .maybeSingle();

  if (!withRev.error) {
    return {
      row: (withRev.data as SupabaseVaultRow | null) ?? null,
      supportsRevision: true,
    };
  }

  // Fallback when `revision` column does not yet exist on remote DB
  if (withRev.error.message.toLowerCase().includes("revision")) {
    const legacy = await supabase
      .from("user_vault_snapshots")
      .select("app_scope, payload, checksum, updated_at")
      .eq("user_id", userId)
      .eq("app_scope", appScope)
      .maybeSingle();
    if (legacy.error) {
      return { row: null, supportsRevision: false, error: legacy.error.message };
    }
    return {
      row: (legacy.data as SupabaseVaultRow | null) ?? null,
      supportsRevision: false,
    };
  }

  return { row: null, supportsRevision: true, error: withRev.error.message };
}

/**
 * Fetch metadata (including optimistic lock `revision`) for the signed-in user's RLS vault snapshot.
 */
export async function fetchSupabaseVaultMeta(
  appScope: VaultAppScope = "genshu"
): Promise<{ ok: boolean; metadata: SupabaseVaultFileMeta | null; error?: string }> {
  const supabase = createSupabaseBrowserClient();
  if (!supabase) {
    return { ok: false, metadata: null, error: "Supabase 尚未設定" };
  }
  const { data: userData, error: userErr } = await supabase.auth.getUser();
  if (userErr || !userData?.user?.id) {
    return { ok: false, metadata: null, error: "尚未登入雲端帳號" };
  }

  const { row, error } = await selectVaultRow(supabase, userData.user.id, appScope);
  if (error) {
    return { ok: false, metadata: null, error };
  }
  return {
    ok: true,
    metadata: estimateVaultMeta(row, appScope),
  };
}

/**
 * Conflict-safe backup of the user's local vault snapshot into `public.user_vault_snapshots` (strict RLS).
 * If another device updated the cloud snapshot (`revision` or `checksum` mismatch against expected state),
 * automatically merges remote + local records via `mergeVaultSnapshots()` before writing so no journal entries are lost.
 */
export async function backupVaultToSupabase(
  snapshot: MingliVaultSnapshot,
  appScope: VaultAppScope = "genshu",
  options?: { expectedRevision?: number; expectedChecksum?: string; forceOverwrite?: boolean }
): Promise<{
  ok: boolean;
  metadata: SupabaseVaultFileMeta | null;
  mergedWithRemote?: boolean;
  mergedSnapshot?: MingliVaultSnapshot;
  error?: string;
}> {
  const supabase = createSupabaseBrowserClient();
  if (!supabase) {
    return { ok: false, metadata: null, error: "Supabase 尚未設定" };
  }
  const { data: userData, error: userErr } = await supabase.auth.getUser();
  if (userErr || !userData?.user?.id) {
    return { ok: false, metadata: null, error: "請先登入帳號再進行雲端備份" };
  }

  const userId = userData.user.id;
  const { row: remoteRow, supportsRevision, error: readErr } = await selectVaultRow(
    supabase,
    userId,
    appScope
  );
  if (readErr) {
    return { ok: false, metadata: null, error: readErr };
  }

  let payloadToWrite = snapshot;
  let mergedWithRemote = false;

  if (!options?.forceOverwrite && remoteRow?.payload) {
    const remoteRev = typeof remoteRow.revision === "number" ? remoteRow.revision : undefined;
    const remoteChecksum = remoteRow.checksum || remoteRow.payload.checksum || "";
    const revisionDrifted =
      options?.expectedRevision !== undefined &&
      remoteRev !== undefined &&
      remoteRev !== options.expectedRevision;
    const checksumDrifted =
      options?.expectedChecksum !== undefined &&
      Boolean(remoteChecksum) &&
      remoteChecksum !== options.expectedChecksum &&
      remoteChecksum !== (snapshot.checksum || "");

    if (revisionDrifted || checksumDrifted) {
      payloadToWrite = mergeVaultSnapshots(snapshot, remoteRow.payload);
      mergedWithRemote = true;
    }
  }

  const nowIso = new Date().toISOString();
  const selectCols = supportsRevision
    ? "app_scope, payload, checksum, updated_at, revision"
    : "app_scope, payload, checksum, updated_at";

  // When updating an existing row with revision support, apply optimistic lock guard on revision
  if (remoteRow && supportsRevision && typeof remoteRow.revision === "number") {
    const updateRes = await supabase
      .from("user_vault_snapshots")
      .update({
        payload: payloadToWrite,
        checksum: payloadToWrite.checksum || "",
        updated_at: nowIso,
      })
      .eq("user_id", userId)
      .eq("app_scope", appScope)
      .eq("revision", remoteRow.revision)
      .select(selectCols)
      .maybeSingle();

    if (updateRes.error) {
      return { ok: false, metadata: null, error: updateRes.error.message };
    }

    if (updateRes.data) {
      return {
        ok: true,
        metadata: estimateVaultMeta(updateRes.data as unknown as SupabaseVaultRow, appScope),
        mergedWithRemote,
        ...(mergedWithRemote ? { mergedSnapshot: payloadToWrite } : {}),
      };
    }

    // Concurrent update raced us between read and update: re-fetch, merge once more, and upsert
    const retryRead = await selectVaultRow(supabase, userId, appScope);
    if (retryRead.row?.payload && !options?.forceOverwrite) {
      payloadToWrite = mergeVaultSnapshots(payloadToWrite, retryRead.row.payload);
      mergedWithRemote = true;
    }
  }

  const { data, error } = await supabase
    .from("user_vault_snapshots")
    .upsert(
      {
        user_id: userId,
        app_scope: appScope,
        payload: payloadToWrite,
        checksum: payloadToWrite.checksum || "",
        updated_at: nowIso,
      },
      { onConflict: "user_id,app_scope" }
    )
    .select(selectCols)
    .single();

  if (error) {
    return { ok: false, metadata: null, error: error.message };
  }
  return {
    ok: true,
    metadata: estimateVaultMeta((data as unknown as SupabaseVaultRow | null) ?? null, appScope),
    mergedWithRemote,
    ...(mergedWithRemote ? { mergedSnapshot: payloadToWrite } : {}),
  };
}

/**
 * Convenience helper to sync standalone Tarot journal/SRS/notes into `app_scope = 'tarot'`.
 */
export async function backupTarotVaultToSupabase(
  fullOrTarotSnapshot: MingliVaultSnapshot,
  options?: { expectedRevision?: number; expectedChecksum?: string }
) {
  const tarotSnapshot = extractTarotScopedSnapshot(fullOrTarotSnapshot);
  return backupVaultToSupabase(tarotSnapshot, "tarot", options);
}

/**
 * Fetch the full vault snapshot payload from Supabase RLS table for merge or overwrite restore.
 */
export async function restoreVaultFromSupabase(
  appScope: VaultAppScope = "genshu"
): Promise<{
  ok: boolean;
  hasBackup: boolean;
  snapshot: MingliVaultSnapshot | null;
  metadata: SupabaseVaultFileMeta | null;
  error?: string;
}> {
  const supabase = createSupabaseBrowserClient();
  if (!supabase) {
    return { ok: false, hasBackup: false, snapshot: null, metadata: null, error: "Supabase 尚未設定" };
  }
  const { data: userData, error: userErr } = await supabase.auth.getUser();
  if (userErr || !userData?.user?.id) {
    return { ok: false, hasBackup: false, snapshot: null, metadata: null, error: "請先登入帳號" };
  }

  const { row, error } = await selectVaultRow(supabase, userData.user.id, appScope);
  if (error) {
    return { ok: false, hasBackup: false, snapshot: null, metadata: null, error };
  }
  if (!row || !row.payload) {
    return { ok: true, hasBackup: false, snapshot: null, metadata: null };
  }
  return {
    ok: true,
    hasBackup: true,
    snapshot: row.payload,
    metadata: estimateVaultMeta(row, appScope),
  };
}

/**
 * Delete the user's cloud vault snapshot row from `public.user_vault_snapshots`.
 */
export async function deleteSupabaseVaultSnapshot(
  appScope: VaultAppScope = "genshu"
): Promise<{ ok: boolean; error?: string }> {
  const supabase = createSupabaseBrowserClient();
  if (!supabase) {
    return { ok: false, error: "Supabase 尚未設定" };
  }
  const { data: userData, error: userErr } = await supabase.auth.getUser();
  if (userErr || !userData?.user?.id) {
    return { ok: false, error: "請先登入帳號" };
  }
  const { error } = await supabase
    .from("user_vault_snapshots")
    .delete()
    .eq("user_id", userData.user.id)
    .eq("app_scope", appScope);

  if (error) {
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

/**
 * Fetch the signed-in user's cross-app roaming birth profile from `public.user_profiles`.
 */
export async function fetchRoamingBirthProfile(): Promise<{
  ok: boolean;
  profile: RoamingBirthProfile | null;
  error?: string;
}> {
  const supabase = createSupabaseBrowserClient();
  if (!supabase) {
    return { ok: false, profile: null, error: "Supabase 尚未設定" };
  }
  const { data: userData, error: userErr } = await supabase.auth.getUser();
  if (userErr || !userData?.user?.id) {
    return { ok: false, profile: null, error: "尚未登入雲端帳號" };
  }
  const { data, error } = await supabase
    .from("user_profiles")
    .select("default_birth_profile")
    .eq("id", userData.user.id)
    .maybeSingle();

  if (error) {
    return { ok: false, profile: null, error: error.message };
  }
  const raw = (data as { default_birth_profile?: RoamingBirthProfile | null } | null)?.default_birth_profile ?? null;
  return { ok: true, profile: raw };
}

/**
 * Save or update the signed-in user's cross-app roaming birth profile on `public.user_profiles`.
 */
export async function saveRoamingBirthProfile(
  profile: Omit<RoamingBirthProfile, "updatedAt">
): Promise<{ ok: boolean; error?: string }> {
  const supabase = createSupabaseBrowserClient();
  if (!supabase) {
    return { ok: false, error: "Supabase 尚未設定" };
  }
  const { data: userData, error: userErr } = await supabase.auth.getUser();
  if (userErr || !userData?.user?.id) {
    return { ok: false, error: "請先登入帳號" };
  }
  const payload: RoamingBirthProfile = {
    ...profile,
    updatedAt: new Date().toISOString(),
  };
  const { error } = await supabase
    .from("user_profiles")
    .update({ default_birth_profile: payload })
    .eq("id", userData.user.id);

  if (error) {
    return { ok: false, error: error.message };
  }
  return { ok: true };
}
