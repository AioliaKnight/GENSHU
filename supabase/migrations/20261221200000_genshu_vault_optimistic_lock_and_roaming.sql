-- GENSHU v12.257: Optimistic Concurrency Control for Vault Snapshots,
-- Automatic updated_at Triggers, and Cross-App Birth Profile Roaming.

-- 1. Shared BEFORE UPDATE updated_at trigger function
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists trg_user_profiles_touch_updated_at on public.user_profiles;
create trigger trg_user_profiles_touch_updated_at
  before update on public.user_profiles
  for each row execute function public.touch_updated_at();

drop trigger if exists trg_user_vault_snapshots_touch_updated_at on public.user_vault_snapshots;
create trigger trg_user_vault_snapshots_touch_updated_at
  before update on public.user_vault_snapshots
  for each row execute function public.touch_updated_at();

drop trigger if exists trg_user_entitlements_touch_updated_at on public.user_entitlements;
create trigger trg_user_entitlements_touch_updated_at
  before update on public.user_entitlements
  for each row execute function public.touch_updated_at();

-- 2. Optimistic Concurrency Revision Column & Trigger on user_vault_snapshots
alter table public.user_vault_snapshots
  add column if not exists revision integer not null default 1 check (revision >= 1);

create or replace function public.bump_vault_revision()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.revision := coalesce(old.revision, 1) + 1;
  return new;
end;
$$;

drop trigger if exists trg_user_vault_snapshots_bump_revision on public.user_vault_snapshots;
create trigger trg_user_vault_snapshots_bump_revision
  before update on public.user_vault_snapshots
  for each row execute function public.bump_vault_revision();

create index if not exists idx_user_vault_snapshots_user_updated_at
  on public.user_vault_snapshots (user_id, updated_at desc);

-- 3. Cross-App Birth Profile Roaming on user_profiles (protected by existing auth.uid() = id RLS)
alter table public.user_profiles
  add column if not exists default_birth_profile jsonb;
