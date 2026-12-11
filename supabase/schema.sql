-- StudySprint schema. Run in the Supabase SQL editor.
-- Safe to re-run: every statement is idempotent.

create table if not exists public.decks (
  id uuid primary key default gen_random_uuid(),
  -- 80 must match DECK_NAME_MAX in src/lib/decks/validateDeck.ts
  name text not null check (char_length(name) between 1 and 80),
  created_at timestamptz not null default now()
);

-- The app talks to Supabase only from the server with the secret key,
-- which bypasses RLS. Enabling RLS with no policies blocks the public
-- (anon/publishable) key from reading or writing this table.
alter table public.decks enable row level security;

-- The secret key connects as service_role. New Supabase projects don't
-- grant API roles access to new tables automatically, so grant only what
-- the app uses.
grant select, insert on table public.decks to service_role;

create table if not exists public.cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references public.decks(id) on delete cascade,
  -- 200 must match CARD_TEXT_MAX in src/lib/cards/validateCard.ts
  front text not null check (char_length(front) between 1 and 200),
  back text not null check (char_length(back) between 1 and 200),
  box int not null default 1 check (box between 1 and 5),
  created_at timestamptz not null default now()
);

alter table public.cards enable row level security;

grant select, insert, update on table public.cards to service_role;
