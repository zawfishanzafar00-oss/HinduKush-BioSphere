-- HinduKush BioSphere: secure administrator allow-list
-- Run this in Supabase Dashboard -> SQL Editor.
-- Then replace the email below with the email address of the account
-- you have already created through the website, and run the INSERT.

create table if not exists public.biosphere_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.biosphere_admins enable row level security;
revoke all on table public.biosphere_admins from anon, authenticated;

-- Promote an existing account to administrator. Replace the email placeholder.
insert into public.biosphere_admins (user_id)
select id
from auth.users
where lower(email) = lower('REPLACE-WITH-YOUR-LOGIN-EMAIL')
on conflict (user_id) do nothing;

-- Confirm the admin record was created. The query should return one row.
select a.user_id, u.email, a.created_at
from public.biosphere_admins a
join auth.users u on u.id = a.user_id;
