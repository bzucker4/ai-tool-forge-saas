-- Run this in the Supabase SQL editor

create table if not exists usage (
  user_id text primary key,
  count integer default 0,
  updated_at timestamptz default now()
);

create table if not exists generations (
  id uuid primary key default gen_random_uuid(),
  user_id text not null,
  idea text not null,
  result text not null,
  created_at timestamptz default now()
);

create table if not exists events (
  id uuid primary key default gen_random_uuid(),
  user_id text,
  event text not null,
  metadata jsonb,
  created_at timestamptz default now()
);

alter table usage enable row level security;
alter table generations enable row level security;
alter table events enable row level security;
