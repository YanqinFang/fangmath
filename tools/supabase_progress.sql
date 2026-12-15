-- FangMath: per-student course progress.  Run once in Supabase → SQL Editor → New query → paste → Run.
--
-- Why: a child's lesson progress currently lives only in that browser's localStorage
-- ("fm-geo" and "fm-qt-hist-*"), so it is lost on a new device, a new browser or a cleared
-- cache, and a parent can never see it.  This keeps it against the student instead.
--
-- Two blobs per (student, course):
--   state = the page's ST object   -- which lessons are learned, how many problems solved
--   hist  = quiz/test history      -- drives "chapter complete" through the best test score
--
-- Writes go through SECURITY DEFINER functions taking the child's sign-in token, exactly
-- like fm_kid_record, because the child's browser has no Supabase login.
--
-- The merge happens IN THE DATABASE, not in the browser.  That matters: if the same child
-- works on an iPad and a laptop, a last-write-wins update would silently throw one of them
-- away.  Counts take the max, learned flags take the union, history is appended — so
-- progress can only ever go up, never backwards.

-- ---------------------------------------------------------------- table ----
do $$
declare stype text;
begin
  -- match whatever type fm_students.id has in this project (uuid or bigint)
  select format_type(a.atttypid, a.atttypmod) into stype
  from pg_attribute a
  where a.attrelid = 'public.fm_students'::regclass and a.attname = 'id';
  execute format($f$
    create table if not exists public.fm_progress (
      student_id %s not null references public.fm_students(id) on delete cascade,
      course     text not null check (char_length(course) between 1 and 40),
      state      jsonb not null default '{}'::jsonb,
      hist       jsonb not null default '[]'::jsonb,
      updated_at timestamptz not null default now(),
      primary key (student_id, course)
    )$f$, stype);
end $$;

-- Locked down: no direct table access for anybody.  Everything goes through the
-- functions below, which check the token.  (The parent/teacher dashboard gets its own
-- read policy later, when that page is built.)
alter table public.fm_progress enable row level security;
revoke all on table public.fm_progress from anon, authenticated;

-- ------------------------------------------------------- merge helpers ----
-- Merge two flat {key: number} objects by taking the larger value for each key.
create or replace function public.fm_num_max_merge(a jsonb, b jsonb)
returns jsonb language sql immutable as $$
  select coalesce(jsonb_object_agg(k, v), '{}'::jsonb)
  from (
    select k, max(v) as v
    from (
      select key as k, (value)::numeric as v
        from jsonb_each_text(coalesce(a, '{}'::jsonb)) as t(key, value)
       where value ~ '^-?[0-9]+(\.[0-9]+)?$'
      union all
      select key, (value)::numeric
        from jsonb_each_text(coalesce(b, '{}'::jsonb)) as t(key, value)
       where value ~ '^-?[0-9]+(\.[0-9]+)?$'
    ) z
    group by k
  ) y;
$$;

-- Merge two ST objects: learned = union, solved/level = per-key max, cur = whichever
-- side was touched most recently (so "continue where you left off" follows the child).
create or replace function public.fm_state_merge(a jsonb, b jsonb)
returns jsonb language plpgsql immutable as $$
declare
  out_ch jsonb := '{}'::jsonb;
  cid    text;
  ca     jsonb;
  cb     jsonb;
  merged jsonb;
  a_at   numeric := coalesce((a->>'curAt')::numeric, 0);
  b_at   numeric := coalesce((b->>'curAt')::numeric, 0);
begin
  a := coalesce(a, '{}'::jsonb);
  b := coalesce(b, '{}'::jsonb);
  for cid in
    select distinct k
    from (
      select jsonb_object_keys(coalesce(a->'ch', '{}'::jsonb)) as k
      union
      select jsonb_object_keys(coalesce(b->'ch', '{}'::jsonb))
    ) z
  loop
    ca := coalesce(a->'ch'->cid, '{}'::jsonb);
    cb := coalesce(b->'ch'->cid, '{}'::jsonb);
    merged := jsonb_build_object(
      'learned', coalesce(ca->'learned', '{}'::jsonb) || coalesce(cb->'learned', '{}'::jsonb),
      'solved',  public.fm_num_max_merge(ca->'solved', cb->'solved'),
      'level',   public.fm_num_max_merge(ca->'level',  cb->'level'),
      'rec',     coalesce(cb->'rec', ca->'rec', 'null'::jsonb)
    );
    out_ch := out_ch || jsonb_build_object(cid, merged);
  end loop;

  return jsonb_build_object(
    'ch',    out_ch,
    'cur',   case when b_at >= a_at then coalesce(b->>'cur', a->>'cur') else coalesce(a->>'cur', b->>'cur') end,
    'curAt', greatest(a_at, b_at)
  );
end $$;

-- Merge two history arrays: union, de-duplicated, newest first, capped at 300.
create or replace function public.fm_hist_merge(a jsonb, b jsonb)
returns jsonb language sql immutable as $$
  select coalesce(jsonb_agg(e order by (e->>'at')::numeric desc), '[]'::jsonb)
  from (
    select e
    from (
      select jsonb_array_elements(coalesce(a, '[]'::jsonb)) as e
      union all
      select jsonb_array_elements(coalesce(b, '[]'::jsonb))
    ) z
    where (e->>'at') ~ '^[0-9]+$'
    group by e
    order by (e->>'at')::numeric desc
    limit 300
  ) d;
$$;

-- ------------------------------------------------------------ token → id ----
-- ⚠ THE ONE THING TO CONFIRM.  This resolves a child's sign-in token to their student id
-- the same way fm_kid_record already does.  It assumes the token is fm_students.token.
-- If your tokens live somewhere else, change ONLY the body of this function; nothing else
-- in this file refers to the token layout.
--   To check:  select prosrc from pg_proc where proname = 'fm_kid_record';
create or replace function public.fm_kid_student(p_token text)
returns setof public.fm_students
language sql stable security definer set search_path = public as $$
  select * from public.fm_students where token = p_token limit 1;
$$;
revoke all on function public.fm_kid_student(text) from public, anon, authenticated;

-- ------------------------------------------------------------- read/write ----
create or replace function public.fm_kid_progress_get(p_token text, p_course text)
returns table (state jsonb, hist jsonb, updated_at timestamptz)
language sql stable security definer set search_path = public as $$
  select p.state, p.hist, p.updated_at
  from public.fm_progress p
  where p.student_id = (select s.id from public.fm_kid_student(p_token) s)
    and p.course = p_course;
$$;
revoke all on function public.fm_kid_progress_get(text, text) from public;
grant execute on function public.fm_kid_progress_get(text, text) to anon, authenticated;

-- Merges what the browser sends into what is already stored and returns the result,
-- so the browser can adopt the merged version straight away.
create or replace function public.fm_kid_progress_put(p_token text, p_course text, p_state jsonb, p_hist jsonb)
returns table (state jsonb, hist jsonb, updated_at timestamptz)
language plpgsql security definer set search_path = public as $$
declare sid_row public.fm_students%rowtype;
begin
  select * into sid_row from public.fm_kid_student(p_token);
  if sid_row.id is null then
    raise exception 'Please sign in again';
  end if;
  if p_course is null or char_length(p_course) > 40 then
    raise exception 'bad course';
  end if;

  insert into public.fm_progress as p (student_id, course, state, hist, updated_at)
  values (sid_row.id, p_course, coalesce(p_state, '{}'::jsonb), coalesce(p_hist, '[]'::jsonb), now())
  on conflict (student_id, course) do update
    set state      = public.fm_state_merge(p.state, excluded.state),
        hist       = public.fm_hist_merge (p.hist,  excluded.hist),
        updated_at = now();

  return query
    select p.state, p.hist, p.updated_at
    from public.fm_progress p
    where p.student_id = sid_row.id and p.course = p_course;
end $$;
revoke all on function public.fm_kid_progress_put(text, text, jsonb, jsonb) from public;
grant execute on function public.fm_kid_progress_put(text, text, jsonb, jsonb) to anon, authenticated;
