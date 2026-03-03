-- Create the brief_comments table for shared stakeholder feedback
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

-- Allow anyone to read all comments (public brief)
create policy "anyone_can_read_comments"
  on public.brief_comments for select
  using (true);

-- Allow anyone to insert comments (anonymous stakeholder feedback)
create policy "anyone_can_insert_comments"
  on public.brief_comments for insert
  with check (true);

-- Allow anyone to update comments (resolve/unresolve)
create policy "anyone_can_update_comments"
  on public.brief_comments for update
  using (true);

-- Allow anyone to delete comments
create policy "anyone_can_delete_comments"
  on public.brief_comments for delete
  using (true);

-- Index for fast section lookups
create index if not exists idx_brief_comments_section
  on public.brief_comments(section_id, created_at);
