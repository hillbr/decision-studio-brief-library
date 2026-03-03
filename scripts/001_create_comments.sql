-- Create comments table for discovery brief review
create table if not exists public.brief_comments (
  id uuid primary key default gen_random_uuid(),
  section_id text not null,
  author text not null,
  text text not null,
  resolved boolean not null default false,
  created_at timestamptz not null default now()
);

-- Enable RLS
alter table public.brief_comments enable row level security;

-- Public policies: anyone with the link can read, create, update, and delete comments
create policy "Anyone can read comments"
  on public.brief_comments for select
  using (true);

create policy "Anyone can insert comments"
  on public.brief_comments for insert
  with check (true);

create policy "Anyone can update comments"
  on public.brief_comments for update
  using (true);

create policy "Anyone can delete comments"
  on public.brief_comments for delete
  using (true);

-- Index for fast section lookups
create index if not exists idx_brief_comments_section
  on public.brief_comments (section_id, created_at);
