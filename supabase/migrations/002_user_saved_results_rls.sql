-- Row-level security for the server-side saved results table.
--
-- src/lib/db/savedResults.ts reads and writes user_saved_results over a direct
-- Postgres connection and filters every query by user_id. 001 only protected
-- the browser-side saved_results table; in the Supabase database this one had
-- no RLS, so the Data API would serve it to anyone holding the anon key.
--
-- No policies on purpose: owner keys include anonymous "anon_<uuid>" visitors
-- that auth.uid() cannot express, so the server is the only reader and writer.
-- The table owner the server connects as bypasses RLS; anon and authenticated
-- get nothing.

create table if not exists user_saved_results (
  user_id text not null,
  result_key text not null,
  calculator_type text not null,
  calculator_name text not null,
  data_json jsonb not null,
  created_at timestamptz not null default now(),
  primary key (user_id, result_key)
);
create index if not exists idx_user_saved_results_user_created
  on user_saved_results(user_id, created_at desc);

alter table user_saved_results enable row level security;
revoke all on table user_saved_results from anon, authenticated;
