-- Mendora Supabase Database Schema
-- Run this script in your Supabase SQL Editor to set up tables, triggers, and RLS.

create extension if not exists "pgcrypto";

-- 1. User profiles (synced from auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null default 'Member',
  email text not null unique,
  role text not null default 'member' check (role in ('member', 'admin')),
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, name, email)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'name'), ''), split_part(new.email, '@', 1)),
    new.email
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. Repair recommendations
create table if not exists public.recommendations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  title text not null,
  repair_type text not null,
  shop_name text not null,
  category text not null check (
    category in (
      'Electronics',
      'Plumbing',
      'Electrical',
      'Appliances',
      'Vehicles',
      'Furniture',
      'Home Repairs'
    )
  ),
  neighborhood text not null,
  rating numeric(2, 1) not null default 5.0 check (rating >= 1 and rating <= 5),
  review_count integer not null default 1 check (review_count >= 0),
  helpful_count integer not null default 0 check (helpful_count >= 0),
  not_helpful_count integer not null default 0 check (not_helpful_count >= 0),
  turnaround text not null default '1–2 days',
  summary text not null,
  contact text,
  image_url text,
  recommended_by text not null,
  contributor_role text not null default 'Community member',
  verified boolean not null default false,
  moderation_status text not null default 'pending' check (moderation_status in ('approved', 'pending')),
  created_at timestamptz not null default now()
);

-- 3. Reviews (1-5 stars + short comment)
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  recommendation_id uuid not null references public.recommendations(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete set null,
  author text not null,
  rating integer not null check (rating >= 1 and rating <= 5),
  comment text not null check (char_length(comment) <= 240),
  created_at timestamptz not null default now()
);

-- 4. Votes (one vote per user per recommendation prevents duplicates)
create table if not exists public.votes (
  id uuid primary key default gen_random_uuid(),
  recommendation_id uuid not null references public.recommendations(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  vote text not null check (vote in ('helpful', 'not_helpful')),
  created_at timestamptz not null default now(),
  unique (recommendation_id, user_id)
);

-- 5. Bookmarks
create table if not exists public.bookmarks (
  id uuid primary key default gen_random_uuid(),
  recommendation_id uuid not null references public.recommendations(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (recommendation_id, user_id)
);

-- 6. Reports (incorrect, duplicate, or inappropriate listings)
create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  recommendation_id uuid not null references public.recommendations(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  reason text not null check (reason in ('incorrect', 'duplicate', 'inappropriate')),
  details text not null default '' check (char_length(details) <= 240),
  status text not null default 'open' check (status in ('open', 'resolved', 'dismissed')),
  created_at timestamptz not null default now(),
  unique (recommendation_id, user_id)
);

-- 7. Guide learning progress
create table if not exists public.guide_progress (
  id uuid primary key default gen_random_uuid(),
  guide_id text not null,
  user_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'not_started' check (status in ('not_started', 'in_progress', 'completed')),
  completed_steps integer[] not null default '{}',
  checked_tools integer[] not null default '{}',
  updated_at timestamptz not null default now(),
  unique (guide_id, user_id)
);

-- Helper function to check admin role
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Enable Row Level Security (RLS) on every table
alter table public.profiles enable row level security;
alter table public.recommendations enable row level security;
alter table public.reviews enable row level security;
alter table public.votes enable row level security;
alter table public.bookmarks enable row level security;
alter table public.reports enable row level security;
alter table public.guide_progress enable row level security;

-- Profiles policies
create policy "Users can view own profile or admins view all"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id and role = (select role from public.profiles where id = auth.uid()));

-- Recommendations policies
create policy "Anyone can read recommendations"
  on public.recommendations for select
  using (true);

create policy "Authenticated users can submit recommendations"
  on public.recommendations for insert
  with check (auth.uid() = user_id);

create policy "Owners or admins can update recommendations"
  on public.recommendations for update
  using (auth.uid() = user_id or public.is_admin());

create policy "Owners or admins can delete recommendations"
  on public.recommendations for delete
  using (auth.uid() = user_id or public.is_admin());

-- Reviews policies
create policy "Anyone can read reviews"
  on public.reviews for select
  using (true);

create policy "Authenticated users can add reviews"
  on public.reviews for insert
  with check (auth.uid() = user_id);

-- Votes policies
create policy "Users can manage own votes"
  on public.votes for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Bookmarks policies
create policy "Users can manage own bookmarks"
  on public.bookmarks for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Reports policies
create policy "Users can view own reports or admins view all"
  on public.reports for select
  using (auth.uid() = user_id or public.is_admin());

create policy "Authenticated users can submit reports"
  on public.reports for insert
  with check (auth.uid() = user_id);

create policy "Admins can update reports"
  on public.reports for update
  using (public.is_admin());

-- Guide progress policies
create policy "Users can manage own guide progress"
  on public.guide_progress for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Triggers to keep vote counts and ratings in sync under strict RLS
create or replace function public.sync_vote_counts()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  target_id uuid := coalesce(new.recommendation_id, old.recommendation_id);
begin
  update public.recommendations
  set
    helpful_count = (
      select count(*) from public.votes
      where recommendation_id = target_id and vote = 'helpful'
    ),
    not_helpful_count = (
      select count(*) from public.votes
      where recommendation_id = target_id and vote = 'not_helpful'
    )
  where id = target_id;
  return coalesce(new, old);
end;
$$;

drop trigger if exists on_vote_changed on public.votes;
create trigger on_vote_changed
  after insert or update or delete on public.votes
  for each row execute procedure public.sync_vote_counts();

create or replace function public.sync_review_stats()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  target_id uuid := coalesce(new.recommendation_id, old.recommendation_id);
begin
  update public.recommendations
  set
    review_count = (
      select count(*) from public.reviews where recommendation_id = target_id
    ),
    rating = coalesce(
      (select round(avg(rating)::numeric, 1) from public.reviews where recommendation_id = target_id),
      5.0
    )
  where id = target_id;
  return coalesce(new, old);
end;
$$;

drop trigger if exists on_review_changed on public.reviews;
create trigger on_review_changed
  after insert or delete on public.reviews
  for each row execute procedure public.sync_review_stats();
