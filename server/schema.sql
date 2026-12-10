-- Kinza's Maths Studio — accounts, plans, payments and AI usage.
-- Everything lives in the private schema "kms", which Supabase does NOT expose through its public REST API.
-- Only the server (Vercel function, using DATABASE_URL) reads and writes these tables.
create schema if not exists kms;

create table if not exists kms.users (
  id text primary key,                 -- Supabase auth user id (or demo id)
  email text unique not null,
  name text,
  provider text,
  created_at timestamptz not null default now(),
  last_seen timestamptz
);

create table if not exists kms.entitlements (
  user_id text primary key references kms.users(id) on delete cascade,
  plan text not null default 'free',   -- free | s1 | s5 | s8 | all | tutor
  subjects jsonb not null default '[]',-- subject ids, e.g. ["maths"]
  ai boolean not null default false,
  role text not null default 'student',-- student | tutor
  expires_at timestamptz,              -- null = never expires
  group_discount boolean not null default false,
  bonus_credits int not null default 0,
  note text,
  updated_at timestamptz not null default now()
);

create table if not exists kms.plans (
  id text primary key,
  name text not null,
  subjects_count int not null,         -- 0 free, 1, 5, 8, 999 = all
  price_pkr int not null,
  ai_price_pkr int not null,
  ai_credits int not null,
  sort int not null default 0,
  active boolean not null default true
);

create table if not exists kms.settings (
  key text primary key,
  value jsonb not null
);

create table if not exists kms.subjects (
  id text primary key,
  name text not null,
  spec text,
  available boolean not null default false,
  sort int not null default 0
);

create table if not exists kms.payments (
  id serial primary key,
  ref text unique not null,
  user_id text not null references kms.users(id) on delete cascade,
  kind text not null default 'new',    -- new | upgrade | renew
  plan text not null,
  subjects jsonb not null default '[]',
  ai boolean not null default false,
  amount_pkr int not null,
  discount_pct int not null default 0,
  method text,                         -- jazzcash | bank
  txn_id text,
  payer_note text,
  status text not null default 'pending', -- pending | confirmed | rejected
  created_at timestamptz not null default now(),
  decided_by text,
  decided_at timestamptz
);

create table if not exists kms.unlock_codes (
  id serial primary key,
  code_hash text unique not null,      -- sha256 of the normalised code; the code itself is never stored
  hint text,                           -- last 2 characters only, to tell codes apart
  plan text not null,
  subjects jsonb not null default '[]',
  ai boolean not null default false,
  role text not null default 'student',
  months int not null default 1,
  payment_id int,
  created_by text,
  created_at timestamptz not null default now(),
  redeemed_by text,
  redeemed_at timestamptz,
  status text not null default 'active' -- active | redeemed | revoked
);

create table if not exists kms.ai_usage (
  id bigserial primary key,
  user_id text not null,
  ts timestamptz not null default now(),
  month text not null,                 -- YYYY-MM (Asia/Karachi)
  provider text,
  model text,
  kind text,                           -- text | photo
  credits int not null,
  in_tokens int not null default 0,
  out_tokens int not null default 0,
  cost_usd double precision not null default 0,
  plan text
);
create index if not exists ai_usage_month on kms.ai_usage(month, user_id);

create table if not exists kms.legacy_conversions (
  code_hash text primary key,
  user_id text not null,
  converted_at timestamptz not null default now()
);

-- demo/test mode only (production uses Supabase Auth)
create table if not exists kms.demo_auth (
  email text primary key,
  user_id text not null,
  pw_hash text not null
);
