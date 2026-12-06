-- Sophina website: scheduled scrolling messages (ticker).
-- Run this ONCE in the Supabase SQL editor. It is safe to run again.

create table if not exists site_ticker (
  id bigint generated always as identity primary key,
  message text not null,
  starts_on date not null,
  ends_on date not null,
  created_at timestamptz not null default now()
);

alter table site_ticker enable row level security;
drop policy if exists "public read ticker" on site_ticker;
create policy "public read ticker" on site_ticker for select using (true);
-- Only the bot (using the service key) can change it.
