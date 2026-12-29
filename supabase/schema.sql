create extension if not exists pgcrypto;

create table if not exists public.nomad_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_nomad_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.nomad_admins where user_id = auth.uid()
  );
$$;

revoke all on function public.is_nomad_admin() from public;
grant execute on function public.is_nomad_admin() to anon, authenticated;

create table if not exists public.upcoming_trips (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 4 and 100),
  destination text not null check (char_length(destination) between 2 and 120),
  description text not null check (char_length(description) between 20 and 1800),
  start_date date not null,
  end_date date not null,
  trip_type text not null check (trip_type in ('Domestic', 'Corporate', 'International', 'Hotel & Vehicle')),
  price_note text not null default 'Request details',
  image_url text,
  published boolean not null default false,
  created_by uuid not null default auth.uid() references auth.users (id),
  created_at timestamptz not null default now(),
  check (end_date >= start_date)
);

create table if not exists public.trip_join_requests (
  id uuid primary key default gen_random_uuid(),
  trip_id uuid not null references public.upcoming_trips (id) on delete cascade,
  name text not null check (char_length(name) between 2 and 100),
  phone text not null check (char_length(phone) between 7 and 30),
  group_size integer not null default 1 check (group_size between 1 and 100),
  note text not null default '' check (char_length(note) <= 1000),
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  created_at timestamptz not null default now()
);

create table if not exists public.client_reviews (
  id uuid primary key default gen_random_uuid(),
  client_name text not null check (char_length(client_name) between 2 and 80),
  location text not null default '' check (char_length(location) <= 100),
  trip_name text not null check (char_length(trip_name) between 2 and 120),
  rating smallint not null check (rating between 1 and 5),
  review_text text not null check (char_length(review_text) between 20 and 1200),
  published boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.nomad_admins enable row level security;
alter table public.upcoming_trips enable row level security;
alter table public.trip_join_requests enable row level security;
alter table public.client_reviews enable row level security;

create policy "Admins can read their own admin record"
  on public.nomad_admins for select to authenticated
  using (user_id = auth.uid());

create policy "Public can read published trips and admins can read all trips"
  on public.upcoming_trips for select to anon, authenticated
  using (published or public.is_nomad_admin());
create policy "Admins can create trips"
  on public.upcoming_trips for insert to authenticated
  with check (public.is_nomad_admin() and created_by = auth.uid());
create policy "Admins can update trips"
  on public.upcoming_trips for update to authenticated
  using (public.is_nomad_admin()) with check (public.is_nomad_admin());
create policy "Admins can delete trips"
  on public.upcoming_trips for delete to authenticated
  using (public.is_nomad_admin());

create policy "Visitors can submit join requests for published trips"
  on public.trip_join_requests for insert to anon, authenticated
  with check (
    status = 'new' and exists (
      select 1 from public.upcoming_trips
      where id = trip_id and published = true
    )
  );
create policy "Admins can review join requests"
  on public.trip_join_requests for select to authenticated
  using (public.is_nomad_admin());
create policy "Admins can update join requests"
  on public.trip_join_requests for update to authenticated
  using (public.is_nomad_admin()) with check (public.is_nomad_admin());

create policy "Public can read published reviews and admins can read all reviews"
  on public.client_reviews for select to anon, authenticated
  using (published or public.is_nomad_admin());
create policy "Visitors can submit unpublished reviews"
  on public.client_reviews for insert to anon, authenticated
  with check (published = false);
create policy "Admins can moderate reviews"
  on public.client_reviews for update to authenticated
  using (public.is_nomad_admin()) with check (public.is_nomad_admin());
create policy "Admins can delete reviews"
  on public.client_reviews for delete to authenticated
  using (public.is_nomad_admin());

grant select on public.upcoming_trips, public.client_reviews to anon, authenticated;
grant insert, update, delete on public.upcoming_trips, public.client_reviews to authenticated;
grant insert on public.trip_join_requests, public.client_reviews to anon, authenticated;
grant select, update on public.trip_join_requests to authenticated;
grant select on public.nomad_admins to authenticated;