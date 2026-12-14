-- migration_031_prashna.sql  (v20.4)
-- Prashna Kundli: one row per question asked. Kept apart from saved_kundlis on purpose: a Prashna chart is cast for the moment of the question,
-- not for a birth, and the kundli list, rectification and re-analysis all assume a birth chart.
-- Run once in the Supabase SQL editor. Safe to run twice. The app keeps working without it (the Prashna page tells the person it is not set up yet).
-- NOTE: the wallet migration (v20-wip) keeps the number 030; this one is 031.

CREATE TABLE IF NOT EXISTS prashna_charts (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  question    TEXT NOT NULL CHECK (char_length(question) BETWEEN 3 AND 300),
  category    TEXT NOT NULL,
  asked_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),   -- set by the server; the person cannot choose it
  place_name  TEXT NOT NULL,
  lat         DOUBLE PRECISION NOT NULL,
  lng         DOUBLE PRECISION NOT NULL,
  chart       JSONB NOT NULL,                       -- lagna + planets (sign, degree, house, retro, combust, dignity, nakshatra) at asked_at
  reading     JSONB NOT NULL,                       -- the rule flags from lib/prashna.js (plain data; no AI)
  narrative   JSONB,                                -- the AI's plain-language explanation of those flags; NULL if the AI was unavailable
  narrative_model TEXT,
  followups   JSONB NOT NULL DEFAULT '[]'::jsonb,   -- up to 5 follow-up questions and answers: [{ q, a, at, model }]
  lang        TEXT NOT NULL DEFAULT 'hi' CHECK (lang IN ('hi', 'en')),
  deleted_at  TIMESTAMPTZ,                          -- the person's "delete" is soft
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
-- if the table was already created by an earlier copy of this file, add the one column that was added later:
ALTER TABLE prashna_charts ADD COLUMN IF NOT EXISTS followups JSONB NOT NULL DEFAULT '[]'::jsonb;
CREATE INDEX IF NOT EXISTS prashna_charts_user_idx ON prashna_charts (user_id, created_at DESC);

ALTER TABLE prashna_charts ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users manage own prashna" ON prashna_charts;
CREATE POLICY "Users manage own prashna" ON prashna_charts FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
-- Deleting a profile removes its questions (ON DELETE CASCADE).
