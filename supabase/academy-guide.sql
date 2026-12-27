-- The only state is a single row of counters. All browsers are denied access.
begin;
create table if not exists public.academy_guide_budget (
  slot boolean primary key check (slot),
  day_ist date not null,
  calls integer not null check (calls between 0 and 20),
  last_call timestamptz not null
);
alter table public.academy_guide_budget enable row level security;
revoke all on public.academy_guide_budget from public, anon, authenticated;
grant select,insert,update on public.academy_guide_budget to service_role;

create or replace function public.reserve_academy_guide_call()
returns boolean language plpgsql security invoker set search_path = ''
as $$
declare today date := (now() at time zone 'Asia/Kolkata')::date;
begin
  insert into public.academy_guide_budget as b(slot,day_ist,calls,last_call)
  values(true,today,1,now())
  on conflict (slot) do update set
    day_ist=today, calls=case when b.day_ist=today then b.calls+1 else 1 end, last_call=now()
    where (b.day_ist<>today or b.calls<20) and b.last_call <= now()-interval '5 seconds';
  return found;
end;
$$;
revoke all on function public.reserve_academy_guide_call() from public, anon, authenticated;
grant execute on function public.reserve_academy_guide_call() to service_role;
commit;
