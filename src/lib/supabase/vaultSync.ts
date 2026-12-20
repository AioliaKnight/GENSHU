"use client";

import { createSupabaseBrowserClient } from "./client";
import type { CloudBackupFileMeta } from "@/lib/auth/googleDriveVault";
import { STORAGE_KEYS, type MingliVaultSnapshot } from "@/lib/storage";

export type VaultAppScope = "genshu" | "tarot" | "bazi" | "ziwei";

interface SupabaseVaultRow {
  app_scope: VaultAppScope;
  payload: MingliVaultSnapshot | null;
  checksum: string | null;
  updated_at: string | null;
}

function estimateVaultMeta(
  row: SupabaseVaultRow | null,
  appScope: VaultAppScope
): CloudBackupFileMeta | null {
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
  };
}

/**
 * Fetch metadata for the signed-in user's RLS-protected vault snapshot in Supabase.
 */
export async function fetchSupabaseVaultMeta(
  appScope: VaultAppScope = "genshu"
): Promise<{ ok: boolean; metadata: CloudBackupFileMeta | null; error?: string }> {
  const supabase = createSupabaseBrowserClient();
  if (!supabase) {
    return { ok: false, metadata: null, error: "Supabase 尚未設定" };
  }
  const { data: userData, error: userErr } = await supabase.auth.getUser();
  if (userErr || !userData?.user?.id) {
    return { ok: false, metadata: null, error: "尚未登入雲端帳號" };
  }

  const { data, error } = await supabase
    .from("user_vault_snapshots")
    .select("app_scope, payload, checksum, updated_at")
    .eq("user_id", userData.user.id)
    .eq("app_scope", appScope)
    .maybeSingle();

  if (error) {
    return { ok: false, metadata: null, error: error.message };
  }
  return {
    ok: true,
    metadata: estimateVaultMeta((data as SupabaseVaultRow | null) ?? null, appScope),
  };
}

/**
 * Upsert the user's complete local vault snapshot into `public.user_vault_snapshots` (strict RLS).
 */
export async function backupVaultToSupabase(
  snapshot: MingliVaultSnapshot,
  appScope: VaultAppScope = "genshu"
): Promise<{ ok: boolean; metadata: CloudBackupFileMeta | null; error?: string }> {
  const supabase = createSupabaseBrowserClient();
  if (!supabase) {
    return { ok: false, metadata: null, error: "Supabase 尚未設定" };
  }
  const { data: userData, error: userErr } = await supabase.auth.getUser();
  if (userErr || !userData?.user?.id) {
    return { ok: false, metadata: null, error: "請先登入帳號再進行雲端備份" };
  }

  const nowIso = new Date().toISOString();
  const { data, error } = await supabase
    .from("user_vault_snapshots")
    .upsert(
      {
        user_id: userData.user.id,
        app_scope: appScope,
        payload: snapshot,
        checksum: snapshot.checksum || "",
        updated_at: nowIso,
      },
      { onConflict: "user_id,app_scope" }
    )
    .select("app_scope, payload, checksum, updated_at")
    .single();

  if (error) {
    return { ok: false, metadata: null, error: error.message };
  }
  return {
    ok: true,
    metadata: estimateVaultMeta((data as SupabaseVaultRow | null) ?? null, appScope),
  };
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
  metadata: CloudBackupFileMeta | null;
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

  const { data, error } = await supabase
    .from("user_vault_snapshots")
    .select("app_scope, payload, checksum, updated_at")
    .eq("user_id", userData.user.id)
    .eq("app_scope", appScope)
    .maybeSingle();

  if (error) {
    return { ok: false, hasBackup: false, snapshot: null, metadata: null, error: error.message };
  }
  const row = (data as SupabaseVaultRow | null) ?? null;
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
