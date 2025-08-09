-- supabase/schema.sql
create table tickets (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text,
  status text default 'Open',
  response text,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  created_by text not null
);

-- Enable extensions if not present
create extension if not exists "uuid-ossp";

-- Row level security
alter table tickets enable row level security;

-- Policies for demo (please review and restrict for production)
-- Allow anonymous insert (for public ticket submission)
create policy "Public can insert tickets"
on tickets for insert
to anon
with check (true);

-- Allow public read
create policy "Public can read tickets"
on tickets for select
to anon
using (true);

-- Allow authenticated users to update (admin)
create policy "Authenticated can update"
on tickets for update
to authenticated
using (true);