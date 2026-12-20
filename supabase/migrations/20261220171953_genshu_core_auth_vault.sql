-- GENSHU Single-ID Core Schema (Flagship + GENSHU | TAROT + Future Vertical Apps)
-- Enforces strict Row Level Security (RLS) on every user table and ON DELETE CASCADE
-- for Apple Guideline 5.1.1(v) & Google Play permanent account deletion compliance.

-- 1. User Profiles
create table if not exists public.user_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_url text,
  preferred_app text not null default 'genshu',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.user_profiles enable row level security;

create policy "Users can view own profile"
  on public.user_profiles
  for select
  to authenticated
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.user_profiles
  for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "Users can insert own profile"
  on public.user_profiles
  for insert
  to authenticated
  with check (auth.uid() = id);

-- Automatically provision a profile row on signup
create or replace function public.handle_new_genshu_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.user_profiles (id, display_name, avatar_url)
  values (
    new.id,
    coalesce(
      nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''),
      nullif(trim(new.raw_user_meta_data ->> 'name'), ''),
      split_part(coalesce(new.email, 'genshu'), '@', 1)
    ),
    coalesce(
      nullif(trim(new.raw_user_meta_data ->> 'avatar_url'), ''),
      nullif(trim(new.raw_user_meta_data ->> 'picture'), '')
    )
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_genshu on auth.users;
create trigger on_auth_user_created_genshu
  after insert on auth.users
  for each row execute function public.handle_new_genshu_user();

-- 2. Cross-Device Vault Snapshots (Flagship & Tarot Journal / SRS / Favorites)
create table if not exists public.user_vault_snapshots (
  user_id uuid not null references auth.users(id) on delete cascade,
  app_scope text not null default 'genshu' check (app_scope in ('genshu', 'tarot', 'bazi', 'ziwei')),
  payload jsonb not null default '{}'::jsonb,
  checksum text not null default '',
  updated_at timestamptz not null default now(),
  primary key (user_id, app_scope)
);

alter table public.user_vault_snapshots enable row level security;

create policy "Users manage own vault snapshots"
  on public.user_vault_snapshots
  for all
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 3. Multi-App Subscription Entitlements (Read-only for users; written by verified webhooks)
create table if not exists public.user_entitlements (
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id text not null check (product_id in ('flagship', 'tarot', 'bazi', 'ziwei')),
  tier text not null default 'free' check (tier in ('free', 'pro', 'master')),
  expires_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (user_id, product_id)
);

alter table public.user_entitlements enable row level security;

create policy "Users can view own entitlements"
  on public.user_entitlements
  for select
  to authenticated
  using (auth.uid() = user_id);
