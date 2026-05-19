-- Run this in your Supabase SQL Editor (supabase.com → your project → SQL Editor)

-- 1. Create the assignments table
CREATE TABLE IF NOT EXISTS assignments (
  game_id   INTEGER PRIMARY KEY,
  umpire    TEXT NOT NULL,
  status    TEXT NOT NULL DEFAULT 'Pending',
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Enable Row Level Security (RLS)
ALTER TABLE assignments ENABLE ROW LEVEL SECURITY;

-- 3. Allow anyone (anon) to READ assignments (public schedule view)
CREATE POLICY "Public read"
  ON assignments FOR SELECT
  USING (true);

-- 4. Allow anyone to INSERT / UPDATE / DELETE
--    (The app controls auth via login logic, not Supabase auth)
CREATE POLICY "Public write"
  ON assignments FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Public update"
  ON assignments FOR UPDATE
  USING (true);

CREATE POLICY "Public delete"
  ON assignments FOR DELETE
  USING (true);

-- 5. Enable real-time for instant updates across all sessions
-- Go to: Supabase Dashboard → Database → Replication
-- Toggle ON the "assignments" table under "Source"
-- (Cannot be done via SQL — must use the dashboard UI)
