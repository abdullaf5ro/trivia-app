-- Applied to the Supabase project "abdullaf5ro's Project" (drexmtvbeximjogsduvw) on 2026-12-14.
-- Kept here so the database setup is saved with the app code and can be re-created.

-- One row per finished game: who played, which category and language, and the score.
create table public.game_results (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  category text not null check (category in ('sports', 'history')),
  language text not null check (language in ('en', 'ar')),
  score smallint not null check (score >= 0),
  total smallint not null check (total > 0),
  created_at timestamptz not null default now(),
  constraint score_not_above_total check (score <= total)
);

comment on table public.game_results is 'One row per finished trivia game.';

-- Fast "my latest games" lookups.
create index game_results_user_id_created_at_idx on public.game_results (user_id, created_at desc);

-- Row Level Security: players can only add and read their own results.
alter table public.game_results enable row level security;

create policy "Players can read their own results"
  on public.game_results for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Players can add their own results"
  on public.game_results for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

-- Only logged-in players get access through the app's API (no update or delete).
revoke all on public.game_results from anon, authenticated;
grant select, insert on public.game_results to authenticated;
