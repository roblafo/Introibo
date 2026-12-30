-- ═══════════════════════════════════════════════════════════════════════════
--  Introibo: database schema
--
--  Paste this whole file into the Supabase SQL editor and run it.
--  It is safe to run again: nothing is dropped except policies and triggers,
--  which are recreated straight away.
--
--  Every table is private to its owner. Row Level Security is on everywhere,
--  signed-out visitors have no access at all, and each policy compares the row's
--  user_id with the caller's own id.
-- ═══════════════════════════════════════════════════════════════════════════

-- ── Tables ─────────────────────────────────────────────────────────────────

create table if not exists public.profiles (
  id           uuid primary key references auth.users (id) on delete cascade,
  display_name text check (char_length(display_name) <= 80),
  created_at   timestamptz not null default now()
);

-- One row per finished lesson. Finishing again updates the exercise result.
create table if not exists public.lesson_progress (
  user_id          uuid not null default auth.uid() references auth.users (id) on delete cascade,
  lesson_slug      text not null check (char_length(lesson_slug) between 1 and 80),
  completed_at     timestamptz not null default now(),
  exercise_correct smallint not null default 0 check (exercise_correct >= 0),
  exercise_total   smallint not null default 0 check (exercise_total >= 0),
  primary key (user_id, lesson_slug),
  check (exercise_correct <= exercise_total)
);

-- SM-2 state, one row per card the learner has started.
create table if not exists public.flashcard_progress (
  user_id          uuid not null default auth.uid() references auth.users (id) on delete cascade,
  card_id          text not null check (char_length(card_id) between 1 and 80),
  ease_factor      numeric(4, 2) not null default 2.50 check (ease_factor >= 1.30),
  interval_days    integer not null default 0 check (interval_days >= 0),
  repetitions      integer not null default 0 check (repetitions >= 0),
  lapses           integer not null default 0 check (lapses >= 0),
  due_on           date not null default current_date,
  last_reviewed_at timestamptz not null default now(),
  primary key (user_id, card_id)
);

create index if not exists flashcard_progress_due_idx
  on public.flashcard_progress (user_id, due_on);

-- One row per finished round in the Response Trainer.
-- The id is made in the browser, so a retried save cannot be counted twice.
create table if not exists public.quiz_attempts (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  mode        text not null check (mode in ('responses', 'grammar', 'mixed')),
  correct     smallint not null check (correct >= 0),
  total       smallint not null check (total > 0),
  best_streak smallint not null default 0 check (best_streak >= 0),
  created_at  timestamptz not null default now(),
  check (correct <= total),
  check (best_streak <= total)
);

create index if not exists quiz_attempts_recent_idx
  on public.quiz_attempts (user_id, created_at desc);

-- Speak & Check scores. Audio and transcripts are never stored.
create table if not exists public.pronunciation_attempts (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  phrase     text not null check (char_length(phrase) between 1 and 400),
  score      smallint not null check (score between 0 and 100),
  created_at timestamptz not null default now()
);

create index if not exists pronunciation_attempts_recent_idx
  on public.pronunciation_attempts (user_id, created_at desc);

-- One row per learner, per calendar day (in the learner's own time zone), per
-- kind of practice. The daily streak counts days with any row; the pronunciation
-- streak counts days with a 'pronunciation' row.
create table if not exists public.practice_days (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  day     date not null,
  kind    text not null check (kind in ('lesson', 'flashcards', 'quiz', 'pronunciation')),
  primary key (user_id, day, kind)
);

-- ── A profile for every new account ────────────────────────────────────────

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    left(coalesce(
      nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''),
      nullif(trim(new.raw_user_meta_data ->> 'name'), '')
    ), 80)
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ── Table privileges ───────────────────────────────────────────────────────
-- Granted by hand so the app works whether or not the project exposes new
-- tables to the Data API automatically.

revoke all on
  public.profiles, public.lesson_progress, public.flashcard_progress,
  public.quiz_attempts, public.pronunciation_attempts, public.practice_days
from anon, authenticated;

grant usage on schema public to authenticated;
grant select on public.profiles to authenticated;
grant update (display_name) on public.profiles to authenticated;
grant select, insert, update, delete on
  public.lesson_progress, public.flashcard_progress, public.quiz_attempts,
  public.pronunciation_attempts, public.practice_days
to authenticated;

-- ── Row Level Security ─────────────────────────────────────────────────────

alter table public.profiles               enable row level security;
alter table public.lesson_progress        enable row level security;
alter table public.flashcard_progress     enable row level security;
alter table public.quiz_attempts          enable row level security;
alter table public.pronunciation_attempts enable row level security;
alter table public.practice_days          enable row level security;

drop policy if exists "Read own profile" on public.profiles;
create policy "Read own profile" on public.profiles
  for select to authenticated
  using ((select auth.uid()) = id);

drop policy if exists "Update own profile" on public.profiles;
create policy "Update own profile" on public.profiles
  for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- The progress tables share one rule: you may only touch rows that are yours.
do $$
declare
  t text;
begin
  foreach t in array array[
    'lesson_progress', 'flashcard_progress', 'quiz_attempts',
    'pronunciation_attempts', 'practice_days'
  ]
  loop
    execute format('drop policy if exists "Read own rows" on public.%I', t);
    execute format('drop policy if exists "Add own rows" on public.%I', t);
    execute format('drop policy if exists "Change own rows" on public.%I', t);
    execute format('drop policy if exists "Delete own rows" on public.%I', t);

    execute format(
      'create policy "Read own rows" on public.%I for select to authenticated
         using ((select auth.uid()) = user_id)', t);
    execute format(
      'create policy "Add own rows" on public.%I for insert to authenticated
         with check ((select auth.uid()) = user_id)', t);
    execute format(
      'create policy "Change own rows" on public.%I for update to authenticated
         using ((select auth.uid()) = user_id)
         with check ((select auth.uid()) = user_id)', t);
    execute format(
      'create policy "Delete own rows" on public.%I for delete to authenticated
         using ((select auth.uid()) = user_id)', t);
  end loop;
end;
$$;
