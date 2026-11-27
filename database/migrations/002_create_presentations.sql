-- File: database/migrations/002_create_presentations.sql
-- Purpose: Creates the presentations table. Each instructor owns many presentations.
--          An uploaded PDF is kept in Supabase Storage; only its path is stored here.
-- Screens: IS-01 to IS-05, IS-22
-- Diagram: class diagram (Presentation), ERD (Instructor 1 - many Presentation)

CREATE TABLE IF NOT EXISTS presentations (
  id SERIAL PRIMARY KEY,

  -- The instructor who created it; deleting the account deletes their presentations
  instructor_id UUID NOT NULL REFERENCES profiles (id) ON DELETE CASCADE,

  title TEXT NOT NULL,
  description TEXT,

  -- Path of the uploaded PDF in the "presentation-files" Storage bucket (null = no PDF)
  file_path TEXT,

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Listing one instructor's presentations, newest first
CREATE INDEX IF NOT EXISTS presentations_instructor_idx ON presentations (instructor_id, updated_at DESC);
