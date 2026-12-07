-- Synthetic local-only evaluation schema; NOT a production migration.
begin;
create table public.oq_eval_workspace (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null check (length(trim(title)) between 1 and 80),
  payload jsonb not null default '{}'::jsonb check (jsonb_typeof(payload) = 'object' and octet_length(payload::text) <= 65536),
  revision bigint not null default 1 check (revision between 1 and 9007199254740991)
);
alter table public.oq_eval_workspace enable row level security;
alter table public.oq_eval_workspace force row level security;
revoke all on public.oq_eval_workspace from public, anon, authenticated;
grant select, delete on public.oq_eval_workspace to authenticated;
grant insert (title, payload) on public.oq_eval_workspace to authenticated;
grant update (title, payload, revision) on public.oq_eval_workspace to authenticated;
create policy oq_read on public.oq_eval_workspace for select to authenticated using ((select auth.uid()) = owner_id);
create policy oq_create on public.oq_eval_workspace for insert to authenticated with check ((select auth.uid()) = owner_id);
create policy oq_update on public.oq_eval_workspace for update to authenticated using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);
create policy oq_delete on public.oq_eval_workspace for delete to authenticated using ((select auth.uid()) = owner_id);
create index oq_eval_owner_idx on public.oq_eval_workspace(owner_id);
commit;
notify pgrst, 'reload schema';
