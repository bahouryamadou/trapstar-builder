-- Active RLS
alter table if exists projects enable row level security;

-- Table projets
create table if not exists projects (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  name text not null default 'Nouveau site',
  description text default '',
  style text not null default 'modern',
  prompt text default '',
  html_code text default '',
  thumbnail text default '',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Index
create index if not exists projects_user_id_idx on projects(user_id);

-- RLS Policies
create policy "Users see own projects"
  on projects for select
  using (auth.uid() = user_id);

create policy "Users insert own projects"
  on projects for insert
  with check (auth.uid() = user_id);

create policy "Users update own projects"
  on projects for update
  using (auth.uid() = user_id);

create policy "Users delete own projects"
  on projects for delete
  using (auth.uid() = user_id);

-- Auto update updated_at
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger projects_updated_at
  before update on projects
  for each row execute function update_updated_at();
