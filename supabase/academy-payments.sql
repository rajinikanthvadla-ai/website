-- Requires the existing admin.sql public.is_admin() guard.
begin;
create table if not exists public.academy_payment_events (
  event_key text primary key,
  kind text not null check (kind in ('payment.captured','payment.failed','refund.processed')),
  payment_id text not null,
  amount_minor bigint not null check (amount_minor > 0),
  currency text not null check (currency ~ '^[A-Z]{3}$'),
  happened_at timestamptz not null,
  received_at timestamptz not null default now()
);
alter table public.academy_payment_events enable row level security;
revoke all on public.academy_payment_events from public, anon, authenticated;
grant select on public.academy_payment_events to authenticated;
grant insert, select on public.academy_payment_events to service_role;
drop policy if exists "Admins read verified events" on public.academy_payment_events;
create policy "Admins read verified events" on public.academy_payment_events
  for select to authenticated using (public.is_admin());
create index if not exists academy_events_time on public.academy_payment_events (happened_at desc);
commit;
