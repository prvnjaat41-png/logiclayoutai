-- logiclayoutai Mini CRM Database Schema (Supabase Postgres)
-- Paste and run this entire script inside your Supabase Dashboard -> SQL Editor.

create table if not exists public.leads (
  id bigint generated always as identity primary key,
  name text not null,
  business_name text not null default 'Local Business',
  country text not null default 'India',
  niche text not null default 'General',
  phone text not null,
  email text not null default '',
  package_interest text not null default 'Growth Lead Engine',
  source text not null default 'Contact Page',
  status text not null default 'New' check (status in ('New', 'Contacted', 'Won')),
  message text not null default '',
  created_at timestamptz not null default now()
);

-- Indexes for fast sorting & status filtering inside the Mini CRM
create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx on public.leads (status);

-- Expose table cleanly to Supabase Data API with strict Row-Level Security (RLS)
grant usage on schema public to anon, authenticated;
grant insert on table public.leads to anon, authenticated;
grant select, update, delete on table public.leads to authenticated;

alter table public.leads enable row level security;

-- 1. Public website visitors can submit enquiries (INSERT only — cannot read other leads)
create policy "Public can submit leads"
on public.leads
for insert
to anon, authenticated
with check (
  char_length(trim(name)) > 0
  and char_length(trim(phone)) > 0
);

-- 2. Only verified signed-in Admin users (not anonymous sessions) can view/update/delete leads
-- Tip: In Supabase Auth -> Providers -> Email, disable public Sign Ups so only your admin user exists.
-- Optional extra lock: replace the USING clause with ((select auth.jwt() ->> 'email') = 'your-admin@email.com')
create policy "Admin can read leads"
on public.leads
for select
to authenticated
using (
  (select auth.uid()) is not null
  and coalesce((select auth.jwt() ->> 'is_anonymous')::boolean, false) = false
);

create policy "Admin can update leads"
on public.leads
for update
to authenticated
using (
  (select auth.uid()) is not null
  and coalesce((select auth.jwt() ->> 'is_anonymous')::boolean, false) = false
)
with check (
  (select auth.uid()) is not null
  and coalesce((select auth.jwt() ->> 'is_anonymous')::boolean, false) = false
);

create policy "Admin can delete leads"
on public.leads
for delete
to authenticated
using (
  (select auth.uid()) is not null
  and coalesce((select auth.jwt() ->> 'is_anonymous')::boolean, false) = false
);
