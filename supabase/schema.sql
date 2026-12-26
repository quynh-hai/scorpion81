-- =====================================================================
-- Scorpion81 Developer Website — Supabase Schema & Security Policies
-- Run this SQL once in your Supabase Dashboard → SQL Editor.
-- =====================================================================

-- 1. Table of authorized admin user emails
create table if not exists public.admin_users (
  email text primary key,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

-- Only an authenticated user can check their own row
drop policy if exists "admin_users_read_self" on public.admin_users;
create policy "admin_users_read_self"
  on public.admin_users
  for select
  to authenticated
  using (lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));

-- 2. Single-row public site configuration table
create table if not exists public.site_config (
  id text primary key default 'default',
  config jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by text
);

alter table public.site_config enable row level security;

-- Public read access so every website visitor sees the live settings
drop policy if exists "site_config_public_read" on public.site_config;
create policy "site_config_public_read"
  on public.site_config
  for select
  to anon, authenticated
  using (true);

-- Write access strictly restricted to emails listed in public.admin_users
drop policy if exists "site_config_admin_insert" on public.site_config;
create policy "site_config_admin_insert"
  on public.site_config
  for insert
  to authenticated
  with check (
    exists (
      select 1
      from public.admin_users a
      where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    )
  );

drop policy if exists "site_config_admin_update" on public.site_config;
create policy "site_config_admin_update"
  on public.site_config
  for update
  to authenticated
  using (
    exists (
      select 1
      from public.admin_users a
      where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    )
  )
  with check (
    exists (
      select 1
      from public.admin_users a
      where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    )
  );

-- 3. Seed your initial admin email (REPLACE with your real email!)
-- First create this user in Supabase → Authentication → Users.
-- insert into public.admin_users (email) values ('you@example.com') on conflict do nothing;

-- 4. Seed default Scorpion81 site config
insert into public.site_config (id, config, updated_by)
values (
  'default',
  '{
    "brandName": "Scorpion81",
    "supportEmail": "support@scorpion81.com",
    "githubUrl": "https://github.com/quynh-hai/scorpion81",
    "lastUpdated": "2026-12-26",
    "defaultLang": "en",
    "supportedLangs": ["en", "vi"],
    "overrides": {
      "en": { "homeEyebrow": "", "homeSubtitle": "", "supportResponse": "" },
      "vi": { "homeEyebrow": "", "homeSubtitle": "", "supportResponse": "" }
    },
    "apps": [
      {
        "id": "checklist",
        "name": "Checklist",
        "slug": "checklist/",
        "privacySlug": "checklist/privacy/",
        "icon": "assets/img/checklist-icon.svg",
        "status": "live",
        "hasAccount": true,
        "platforms": ["iOS", "Android"],
        "appStoreUrl": "",
        "playStoreUrl": "",
        "descEn": "A clean and lightweight checklist app to organize daily tasks, travel packing, shopping lists, and recurring routines — sync seamlessly or keep it simple.",
        "descVi": "Ứng dụng Checklist gọn nhẹ giúp bạn quản lý việc cần làm hằng ngày, hành lý du lịch, danh sách mua sắm và các quy trình lặp lại một cách trực quan."
      }
    ]
  }'::jsonb,
  'seed'
)
on conflict (id) do nothing;
