create table public.noels (
  id text primary key,
  data jsonb not null,
  open_at timestamptz,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default '2027-01-31T00:00:00Z'
);
alter table public.noels enable row level security;
revoke all on public.noels from anon, authenticated;
create index noels_expires on public.noels (expires_at);

create table public.noel_hits (
  who text not null,
  at timestamptz not null default now()
);
alter table public.noel_hits enable row level security;
revoke all on public.noel_hits from anon, authenticated;
create index noel_hits_who on public.noel_hits (who, at);
create index noel_hits_at on public.noel_hits (at);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('noel', 'noel', false, 3145728, array['image/jpeg','audio/mp4','audio/webm','audio/ogg']);

create extension if not exists pg_cron;
create extension if not exists pg_net;
select cron.schedule('noel-sweep', '17 * * * *', $$
  select net.http_post(url := 'https://pxdmjvmohahqybkzpsir.supabase.co/functions/v1/noel?do=sweep', body := '{}'::jsonb)
$$);
