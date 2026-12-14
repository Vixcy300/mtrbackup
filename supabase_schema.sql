-- ============================================================
-- Chennai Metro Rail — Supabase Database Migration
-- Run this script in your Supabase Project -> SQL Editor
-- ============================================================

-- 1. Create table for daily archived transit snapshots
CREATE TABLE IF NOT EXISTS public.cmrl_daily_snapshots (
  date DATE PRIMARY KEY,
  total_tickets BIGINT NOT NULL DEFAULT 0,
  ncmc_cards BIGINT NOT NULL DEFAULT 0,
  total_qr BIGINT NOT NULL DEFAULT 0,
  ondc_rides BIGINT NOT NULL DEFAULT 0,
  ticket_breakdown JSONB,
  hourly_data JSONB,
  station_data JSONB,
  parking_summary JSONB,
  phpdt_data JSONB,
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create index on date for ultra-fast time-series queries
CREATE INDEX IF NOT EXISTS idx_cmrl_snapshots_date ON public.cmrl_daily_snapshots (date DESC);

-- 3. Enable Row Level Security (RLS)
ALTER TABLE public.cmrl_daily_snapshots ENABLE ROW LEVEL SECURITY;

-- 4. Allow public read-only access (Anyone can view ridership charts)
DROP POLICY IF EXISTS "Allow public read access to CMRL snapshots" ON public.cmrl_daily_snapshots;
CREATE POLICY "Allow public read access to CMRL snapshots"
ON public.cmrl_daily_snapshots
FOR SELECT
USING (true);

-- 5. Allow server-side service role full write/sync access
DROP POLICY IF EXISTS "Allow service role full access" ON public.cmrl_daily_snapshots;
CREATE POLICY "Allow service role full access"
ON public.cmrl_daily_snapshots
FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- ============================================================
-- PHASE 2: Append-Only 15-Minute Station Time-Series Telemetry
-- ============================================================

-- 6. Create append-only table for 15-minute station time-series snapshots
CREATE TABLE IF NOT EXISTS public.cmrl_station_snapshots (
  id BIGSERIAL PRIMARY KEY,
  station_key TEXT NOT NULL,
  station_name TEXT NOT NULL,
  ts_ist TIMESTAMPTZ NOT NULL,
  cumulative_entries INT NOT NULL,
  slot_delta INT NOT NULL DEFAULT 0,
  rate_per_min NUMERIC(6,1) NOT NULL DEFAULT 0.0,
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. Indexes for ultra-fast station time-series querying and deltas
CREATE INDEX IF NOT EXISTS idx_cmrl_station_snapshots_lookup 
ON public.cmrl_station_snapshots (station_key, ts_ist DESC);

CREATE INDEX IF NOT EXISTS idx_cmrl_station_snapshots_ts 
ON public.cmrl_station_snapshots (ts_ist DESC);

-- 8. Enable Row Level Security (RLS) on time-series table
ALTER TABLE public.cmrl_station_snapshots ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read access to station snapshots" ON public.cmrl_station_snapshots;
CREATE POLICY "Allow public read access to station snapshots"
ON public.cmrl_station_snapshots
FOR SELECT
USING (true);

DROP POLICY IF EXISTS "Allow service role full access to station snapshots" ON public.cmrl_station_snapshots;
CREATE POLICY "Allow service role full access to station snapshots"
ON public.cmrl_station_snapshots
FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- ============================================================
-- CROWD REPORTING: Anonymous Commuter Platform Ground Truth
-- ============================================================

CREATE TABLE IF NOT EXISTS public.cmrl_crowd_reports (
  id BIGSERIAL PRIMARY KEY,
  station_key TEXT NOT NULL,
  station_name TEXT NOT NULL,
  platform_number INT NOT NULL,
  crowd_level TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_cmrl_crowd_reports_station 
ON public.cmrl_crowd_reports (station_key, created_at DESC);

ALTER TABLE public.cmrl_crowd_reports ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public insert crowd reports" ON public.cmrl_crowd_reports;
CREATE POLICY "Allow public insert crowd reports"
ON public.cmrl_crowd_reports
FOR INSERT
WITH CHECK (
  platform_number BETWEEN 1 AND 4
  AND crowd_level IN ('plenty_of_space', 'normal', 'crowded', 'packed')
  AND char_length(station_key) BETWEEN 2 AND 80
  AND char_length(station_name) BETWEEN 2 AND 100
);

DROP POLICY IF EXISTS "Allow public read crowd reports" ON public.cmrl_crowd_reports;
CREATE POLICY "Allow public read crowd reports"
ON public.cmrl_crowd_reports
FOR SELECT
USING (true);

-- ============================================================
-- CENTRAL AUDIT & SYNC OPERATIONS LOGS (Admin MVP)
-- ============================================================

CREATE TABLE IF NOT EXISTS public.cmrl_sync_logs (
  id BIGSERIAL PRIMARY KEY,
  trigger_type TEXT NOT NULL, -- 'fifteen_min' | 'manual' | 'dayclose'
  status TEXT NOT NULL,       -- 'success' | 'partial' | 'failed'
  http_status INT NOT NULL DEFAULT 200,
  date_target TEXT NOT NULL,
  duration_ms INT NOT NULL DEFAULT 0,
  total_tickets BIGINT DEFAULT 0,
  upstream_calls JSONB,       -- details on the 7 endpoints (success, failed, duration)
  error_message TEXT,
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_cmrl_sync_logs_created 
ON public.cmrl_sync_logs (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_cmrl_sync_logs_type 
ON public.cmrl_sync_logs (trigger_type, created_at DESC);

ALTER TABLE public.cmrl_sync_logs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read sync logs" ON public.cmrl_sync_logs;

DROP POLICY IF EXISTS "Allow service role full access to sync logs" ON public.cmrl_sync_logs;
CREATE POLICY "Allow service role full access to sync logs"
ON public.cmrl_sync_logs
FOR ALL
TO service_role
USING (true)
WITH CHECK (true);



