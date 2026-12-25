-- Backup for paid website orders. Run once on the Supabase project, after the
-- square-checkout function with SWEEP is deployed.
-- Holds Square order ids and times only. No names, addresses or amounts.
create table if not exists public.web_checkouts (
  order_id   text primary key,
  created_at timestamptz not null default now(),
  checked_at timestamptz,
  claimed_at timestamptz,
  emailed_at timestamptz
);
-- Only the checkout function (service role) can touch it.
alter table public.web_checkouts enable row level security;
revoke all on public.web_checkouts from anon, authenticated;
grant select, insert, update on public.web_checkouts to service_role;

create extension if not exists pg_cron;
create extension if not exists pg_net;

-- Every 10 minutes. Same name = replaces itself if run again.
select cron.schedule('paid-order-backup', '*/10 * * * *', $$
  select net.http_post(
    url := 'https://ylotwhvkrlobrpdmngul.supabase.co/functions/v1/square-checkout',
    body := '{"action":"sweep"}'::jsonb,
    headers := '{"Content-Type":"application/json"}'::jsonb,
    timeout_milliseconds := 30000)
$$);

-- To turn it off: select cron.unschedule('paid-order-backup');
