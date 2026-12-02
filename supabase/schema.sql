-- AJ Edutech — Supabase schema
-- Run in Supabase SQL editor. Then create an admin user in Authentication → Users
-- and add them to public.admins:  insert into public.admins (user_id) values ('<auth user uuid>');

create extension if not exists pgcrypto;

-- ---------- Admins ----------
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- ---------- Courses ----------
create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  short_description text,
  duration text,
  is_active boolean not null default true,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- ---------- Enquiries (leads) ----------
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 120),
  phone text not null check (char_length(phone) between 7 and 20),
  email text check (email is null or char_length(email) <= 200),
  course text,
  source text not null default 'Website',
  message text check (message is null or char_length(message) <= 2000),
  mode text,
  status text not null default 'New'
    check (status in ('New','Contacted','Demo Scheduled','Interested','Enrolled','Closed')),
  notes text,
  follow_up_date date,
  assigned_to text
);
create index if not exists enquiries_created_idx on public.enquiries (created_at desc);
create index if not exists enquiries_status_idx on public.enquiries (status);
create index if not exists enquiries_course_idx on public.enquiries (course);

-- ---------- Demo bookings ----------
create table if not exists public.demo_bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 120),
  phone text not null check (char_length(phone) between 7 and 20),
  email text,
  course text not null,
  preferred_date date not null,
  preferred_time text not null,
  mode text not null,
  status text not null default 'Scheduled'
    check (status in ('Scheduled','Completed','No Show','Cancelled'))
);
create index if not exists demo_bookings_date_idx on public.demo_bookings (preferred_date);

-- Every demo booking also creates a lead
create or replace function public.demo_to_lead() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.enquiries (name, phone, email, course, source, mode, status, message)
  values (new.name, new.phone, new.email, new.course, 'Book Demo', new.mode, 'Demo Scheduled',
          'Demo requested for ' || new.preferred_date || ' ' || new.preferred_time);
  return new;
end $$;
drop trigger if exists demo_to_lead on public.demo_bookings;
create trigger demo_to_lead after insert on public.demo_bookings
for each row execute function public.demo_to_lead();

-- ---------- Content tables ----------
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null, category text not null, description text,
  tech text[] default '{}', image_url text, course_slug text,
  is_published boolean not null default true, created_at timestamptz not null default now()
);
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  student_name text not null, course_slug text, quote text not null,
  is_verified boolean not null default false, is_published boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null, title text not null, excerpt text, body text,
  cover_url text, is_published boolean not null default false,
  published_at timestamptz, created_at timestamptz not null default now()
);
create table if not exists public.site_settings (
  key text primary key, value jsonb not null, updated_at timestamptz not null default now()
);

-- ---------- Row Level Security ----------
alter table public.admins        enable row level security;
alter table public.courses       enable row level security;
alter table public.enquiries     enable row level security;
alter table public.demo_bookings enable row level security;
alter table public.projects      enable row level security;
alter table public.testimonials  enable row level security;
alter table public.blog_posts    enable row level security;
alter table public.site_settings enable row level security;

-- Admins table: only admins can see it
create policy admins_self on public.admins for select using (public.is_admin());

-- Public can INSERT leads & demo bookings only (with forced safe defaults). No public read.
create policy enquiries_public_insert on public.enquiries for insert to anon, authenticated
  with check (status in ('New','Demo Scheduled') and notes is null and follow_up_date is null and assigned_to is null);
create policy enquiries_admin_all on public.enquiries for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy demo_public_insert on public.demo_bookings for insert to anon, authenticated
  with check (status = 'Scheduled' and preferred_date >= current_date);
create policy demo_admin_all on public.demo_bookings for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- Public read of published content; admin write
create policy courses_read on public.courses for select using (is_active or public.is_admin());
create policy courses_admin on public.courses for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy projects_read on public.projects for select using (is_published or public.is_admin());
create policy projects_admin on public.projects for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy testimonials_read on public.testimonials for select using ((is_published and is_verified) or public.is_admin());
create policy testimonials_admin on public.testimonials for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy blog_read on public.blog_posts for select using (is_published or public.is_admin());
create policy blog_admin on public.blog_posts for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy settings_read on public.site_settings for select using (true);
create policy settings_admin on public.site_settings for all to authenticated using (public.is_admin()) with check (public.is_admin());
