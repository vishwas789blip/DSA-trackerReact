-- Supabase SQL Schema for DSA Tracker
-- Run this in the Supabase SQL Editor if you are setting up a new project

create table if not exists public.user_progress (
  user_id text primary key,
  solved text[] default '{}'::text[],
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS)
alter table public.user_progress enable row level security;

-- Policy to allow anonymous read access
create policy "Allow anon read user_progress"
  on public.user_progress
  for select
  to anon
  using (true);

-- Policy to allow anonymous insert access
create policy "Allow anon insert user_progress"
  on public.user_progress
  for insert
  to anon
  with check (true);

-- Policy to allow anonymous update access
create policy "Allow anon update user_progress"
  on public.user_progress
  for update
  to anon
  using (true)
  with check (true);
