-- FangMath: assignments (teacher → class).  Run once in Supabase → SQL Editor → New query → paste → Run.
-- A teacher (or parent) picks a Graph Discovery topic + level, how many problems, and how many must be
-- right on the first try. Students see the assignment on their "Me" page; the teacher sees who passed.
-- Progress is read from fm_attempts (item = "<course>:graph:<topic>:L<level>"), so nothing else changes.

do $$
declare gtype text;
begin
  -- use the same type as fm_groups.id (uuid or bigint), whichever this project has
  select format_type(a.atttypid, a.atttypmod) into gtype
  from pg_attribute a where a.attrelid = 'public.fm_groups'::regclass and a.attname = 'id';
  execute format($f$
    create table if not exists public.fm_assignments (
      id          uuid primary key default gen_random_uuid(),
      group_id    %s not null references public.fm_groups(id) on delete cascade,
      title       text not null check (char_length(title) between 1 and 120),
      href        text not null check (char_length(href) <= 300),
      item        text not null check (char_length(item) <= 120),
      need        int  not null check (need between 1 and 50),
      total       int  not null check (total between 1 and 50 and need <= total),
      due         date,
      created_by  uuid default auth.uid(),
      created_at  timestamptz not null default now()
    )$f$, gtype);
end $$;

create index if not exists fm_assignments_group_idx on public.fm_assignments(group_id, created_at desc);

-- Only the owner of the class/family can see or change its assignments.
-- (fm_groups already has row-level security, so "group_id in (select id from fm_groups)"
--  means "a group this signed-in adult can see".)
alter table public.fm_assignments enable row level security;
drop policy if exists fm_assignments_owner on public.fm_assignments;
create policy fm_assignments_owner on public.fm_assignments
  for all to authenticated
  using      (group_id in (select id from public.fm_groups))
  with check (group_id in (select id from public.fm_groups));
grant select, insert, update, delete on public.fm_assignments to authenticated;

-- Students (no Supabase login) read their class's assignments with the class code they signed in with.
-- Returns nothing but the assignment list: no names, no scores.
create or replace function public.fm_class_assignments(p_code text)
returns table (id uuid, title text, href text, item text, need int, total int, due date, created_at timestamptz)
language sql stable security definer set search_path = public as $$
  select a.id, a.title, a.href, a.item, a.need, a.total, a.due, a.created_at
  from public.fm_assignments a join public.fm_groups g on g.id = a.group_id
  where g.code = upper(trim(p_code))
  order by a.created_at desc
  limit 50;
$$;
revoke all on function public.fm_class_assignments(text) from public;
grant execute on function public.fm_class_assignments(text) to anon, authenticated;
