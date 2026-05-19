-- Run this in your Supabase SQL Editor

CREATE TABLE IF NOT EXISTS game_overrides (
  game_id    INTEGER PRIMARY KEY,
  status     TEXT,                  -- NULL = active, or 'Canceled' / 'Rained Out'
  date       DATE,                  -- override date (NULL = use original)
  time       TEXT,
  field      TEXT,
  location   TEXT,
  home       TEXT,
  away       TEXT,
  note       TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE game_overrides ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read"   ON game_overrides FOR SELECT USING (true);
CREATE POLICY "Public insert" ON game_overrides FOR INSERT WITH CHECK (true);
CREATE POLICY "Public update" ON game_overrides FOR UPDATE USING (true);
CREATE POLICY "Public delete" ON game_overrides FOR DELETE USING (true);

-- Then in the dashboard: Database -> Replication -> toggle ON the
-- "game_overrides" table so live updates push to all clients.
