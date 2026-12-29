-- ============================================================================
-- Ôn Thi Toán Vào 10 Hà Nội (GDPT 2018) - Initial Supabase Schema & RLS
-- ============================================================================

-- 1. App Settings (Singleton row for global Free/VIP toggle & site config)
create table if not exists public.app_settings (
  id integer primary key check (id = 1),
  site_name text not null default 'Toán 10 Hà Nội Pro',
  site_tagline text not null default 'Hệ thống tổng hợp lý thuyết & phân dạng chuẩn biểu điểm Sở GD&ĐT Hà Nội',
  free_mode_enabled boolean not null default true,
  vip_banner_text text not null default 'Đang mở MIỄN PHÍ 100% toàn bộ tài liệu 5 chuyên đề. Đăng ký tài khoản để lưu tiến độ ôn tập!',
  updated_at timestamptz not null default now()
);

insert into public.app_settings (id)
values (1)
on conflict (id) do nothing;

-- 2. Profiles (Linked to auth.users; role: 'user' | 'admin', plan: 'free' | 'vip')
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text not null default '',
  role text not null default 'user' check (role in ('user', 'admin')),
  plan text not null default 'free' check (plan in ('free', 'vip')),
  target_score numeric(3,1) not null default 9.0 check (target_score >= 5.0 and target_score <= 10.0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_profiles_role on public.profiles (role);
create index if not exists idx_profiles_email on public.profiles (email);

-- 3. Topics (5 Bài thi Toán vào 10 Hà Nội - tổng 10,00 điểm)
create table if not exists public.topics (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  code text not null,
  title text not null,
  subtitle text not null,
  score_weight numeric(3,2) not null,
  exam_structure text not null,
  theory_sections jsonb not null default '[]'::jsonb,
  cheat_sheet_items jsonb not null default '[]'::jsonb,
  sort_order integer not null default 1,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_topics_sort_order on public.topics (sort_order);

-- 4. Problem Types (Chi tiết các tiểu dạng trong mỗi Bài)
create table if not exists public.problem_types (
  id uuid primary key default gen_random_uuid(),
  topic_slug text not null references public.topics(slug) on delete cascade,
  slug text unique not null,
  code text not null,
  group_name text not null,
  title text not null,
  sub_score text not null,
  difficulty text not null default 'trung-binh' check (difficulty in ('co-ban', 'trung-binh', 'van-dung', 'van-dung-cao')),
  exam_years text[] not null default '{}',
  keywords text[] not null default '{}',
  recognition_signs text not null,
  method_steps jsonb not null default '[]'::jsonb,
  traps jsonb not null default '[]'::jsonb,
  example jsonb not null default '{}'::jsonb,
  practice_exercises jsonb not null default '[]'::jsonb,
  quiz_prompt text not null default '',
  quiz_formula_hint text not null default '',
  is_vip boolean not null default false,
  sort_order integer not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_problem_types_topic_slug on public.problem_types (topic_slug, sort_order);
create index if not exists idx_problem_types_is_vip on public.problem_types (is_vip);

-- 5. User Progress (Checklist tiến độ ôn tập từng dạng)
create table if not exists public.user_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  problem_type_slug text not null references public.problem_types(slug) on delete cascade,
  status text not null default 'not_started' check (status in ('not_started', 'reviewing', 'mastered')),
  note text not null default '',
  updated_at timestamptz not null default now(),
  unique (user_id, problem_type_slug)
);

create index if not exists idx_user_progress_user_id on public.user_progress (user_id);

-- 6. Quiz Attempts (Lịch sử làm Mini-Quiz nhìn đề đoán dạng)
create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  topic_slug text,
  score integer not null,
  total integer not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_quiz_attempts_user_id on public.quiz_attempts (user_id, created_at desc);

-- ============================================================================
-- Helper functions & Triggers
-- ============================================================================

-- Updated_at trigger
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_app_settings_updated on public.app_settings;
create trigger trg_app_settings_updated before update on public.app_settings
for each row execute function public.set_updated_at();

drop trigger if exists trg_profiles_updated on public.profiles;
create trigger trg_profiles_updated before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists trg_topics_updated on public.topics;
create trigger trg_topics_updated before update on public.topics
for each row execute function public.set_updated_at();

drop trigger if exists trg_problem_types_updated on public.problem_types;
create trigger trg_problem_types_updated before update on public.problem_types
for each row execute function public.set_updated_at();

drop trigger if exists trg_user_progress_updated on public.user_progress;
create trigger trg_user_progress_updated before update on public.user_progress
for each row execute function public.set_updated_at();

-- Auto-create profile when a new user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name, role, plan)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', split_part(coalesce(new.email, ''), '@', 1)),
    'user',
    'free'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- Prevent non-admin users from self-escalating role or plan
create or replace function public.guard_profile_privilege_columns()
returns trigger
language plpgsql
as $$
declare
  caller_is_admin boolean;
begin
  if (new.role is distinct from old.role or new.plan is distinct from old.plan) then
    select exists (
      select 1 from public.profiles
      where id = (select auth.uid()) and role = 'admin'
    ) into caller_is_admin;

    if not coalesce(caller_is_admin, false) and current_user not in ('postgres', 'service_role') then
      raise exception 'Permission denied: only admin can change role or plan';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_guard_profile_privilege on public.profiles;
create trigger trg_guard_profile_privilege
before update on public.profiles
for each row execute function public.guard_profile_privilege_columns();

-- Private schema helper for admin check (avoids RLS recursion on profiles)
create schema if not exists private;

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role = 'admin'
  );
$$;

revoke all on function private.is_admin() from public;
grant usage on schema private to authenticated, anon;
grant execute on function private.is_admin() to authenticated;

-- ============================================================================
-- Row Level Security (RLS)
-- ============================================================================

alter table public.app_settings enable row level security;
alter table public.profiles enable row level security;
alter table public.topics enable row level security;
alter table public.problem_types enable row level security;
alter table public.user_progress enable row level security;
alter table public.quiz_attempts enable row level security;

-- app_settings: public read, admin write
create policy "Public can read app settings"
on public.app_settings for select
to anon, authenticated
using (true);

create policy "Admin can update app settings"
on public.app_settings for update
to authenticated
using ((select private.is_admin()))
with check ((select private.is_admin()));

-- profiles: users read/update own profile; admin reads/updates all profiles
create policy "Users can view own profile"
on public.profiles for select
to authenticated
using ((select auth.uid()) = id or (select private.is_admin()));

create policy "Users can update own profile"
on public.profiles for update
to authenticated
using ((select auth.uid()) = id or (select private.is_admin()))
with check ((select auth.uid()) = id or (select private.is_admin()));

-- topics: public read published topics, admin full access
create policy "Public can read published topics"
on public.topics for select
to anon, authenticated
using (is_published = true or (select private.is_admin()));

create policy "Admin can insert topics"
on public.topics for insert
to authenticated
with check ((select private.is_admin()));

create policy "Admin can update topics"
on public.topics for update
to authenticated
using ((select private.is_admin()))
with check ((select private.is_admin()));

create policy "Admin can delete topics"
on public.topics for delete
to authenticated
using ((select private.is_admin()));

-- problem_types: public read metadata, admin full access
create policy "Public can read problem types"
on public.problem_types for select
to anon, authenticated
using (true);

create policy "Admin can insert problem types"
on public.problem_types for insert
to authenticated
with check ((select private.is_admin()));

create policy "Admin can update problem types"
on public.problem_types for update
to authenticated
using ((select private.is_admin()))
with check ((select private.is_admin()));

create policy "Admin can delete problem types"
on public.problem_types for delete
to authenticated
using ((select private.is_admin()));

-- user_progress: users manage their own progress; admin can view
create policy "Users can read own progress"
on public.user_progress for select
to authenticated
using ((select auth.uid()) = user_id or (select private.is_admin()));

create policy "Users can insert own progress"
on public.user_progress for insert
to authenticated
with check ((select auth.uid()) = user_id);

create policy "Users can update own progress"
on public.user_progress for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "Users can delete own progress"
on public.user_progress for delete
to authenticated
using ((select auth.uid()) = user_id);

-- quiz_attempts: users manage their own quiz attempts; admin can view
create policy "Users can read own quiz attempts"
on public.quiz_attempts for select
to authenticated
using ((select auth.uid()) = user_id or (select private.is_admin()));

create policy "Users can insert own quiz attempts"
on public.quiz_attempts for insert
to authenticated
with check ((select auth.uid()) = user_id);

-- ============================================================================
-- HOW TO SET YOURSELF AS ADMIN (chạy 1 lần trong Supabase SQL Editor sau khi đăng ký):
-- update public.profiles set role = 'admin', plan = 'vip' where email = 'EMAIL_CUA_BAN@gmail.com';
-- ============================================================================
