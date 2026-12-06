-- Sophina website: testimonials and school calendar (managed from the Telegram bot).
-- Run this ONCE in the Supabase SQL editor. It is safe to run again.
-- (Do NOT run sophina_site_setup.sql again.)

create table if not exists site_testimonials (
  id bigint generated always as identity primary key,
  name text not null,
  role text not null default '',
  quote text not null,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists site_events (
  id bigint generated always as identity primary key,
  title text not null,
  starts_on date not null,
  ends_on date not null,
  created_at timestamptz not null default now()
);

alter table site_testimonials enable row level security;
alter table site_events enable row level security;
drop policy if exists "public read testimonials" on site_testimonials;
create policy "public read testimonials" on site_testimonials for select using (active);
drop policy if exists "public read events" on site_events;
create policy "public read events" on site_events for select using (true);
-- Only the bot (using the service key) can change them.
