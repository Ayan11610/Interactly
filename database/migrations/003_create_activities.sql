-- File: database/migrations/003_create_activities.sql
-- Purpose: Creates the activities table (the instructor's activity bank). An activity can be
--          linked to slides in many presentations. Phase 1 types: poll, true_false, quiz.
-- Screens: IS-10, IS-11, IS-12, IS-23
-- Diagram: class diagram (Activity), ERD (Activity)

CREATE TABLE IF NOT EXISTS activities (
  id SERIAL PRIMARY KEY,

  -- The instructor who created it; deleting the account deletes their activities
  instructor_id UUID NOT NULL REFERENCES profiles (id) ON DELETE CASCADE,

  title TEXT NOT NULL,
  activity_type TEXT NOT NULL CHECK (activity_type IN ('poll', 'true_false', 'quiz')),
  instructions TEXT,

  -- Time limit in seconds (null = no limit); set in the activity editor (step 8)
  duration INTEGER,

  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'live', 'closed')),

  -- Questions, options and settings; their shape depends on activity_type (step 8)
  configuration JSONB NOT NULL DEFAULT '{}',

  -- Activity.conceptTags (multi-valued in the ERD)
  concept_tags TEXT[] NOT NULL DEFAULT '{}',

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Listing one instructor's activity bank, newest first
CREATE INDEX IF NOT EXISTS activities_instructor_idx ON activities (instructor_id, updated_at DESC);
