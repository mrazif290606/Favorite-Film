alter table movies add column if not exists category text default '';
create table if not exists genres(name text primary key);
create table if not exists categories(name text primary key);
insert into genres select distinct unnest(genres) from movies on conflict do nothing;
insert into categories values('Favorites'),('Classics'),('Hidden Gems') on conflict do nothing;
alter table genres enable row level security;alter table categories enable row level security;
create policy "read" on genres for select using(true);create policy "admin" on genres for all to authenticated using(true) with check(true);
create policy "read" on categories for select using(true);create policy "admin" on categories for all to authenticated using(true) with check(true);
