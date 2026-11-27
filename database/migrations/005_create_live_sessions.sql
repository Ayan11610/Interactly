-- File: database/migrations/005_create_live_sessions.sql
-- Purpose: Creates the live_sessions table. A session runs one of the instructor's
--          presentations and has a 6-digit join code. It is shown by its presentation's title
--          (owner decision, step 6: no separate session name).
-- Screens: SM-01 to SM-08
-- Diagram: class diagram (LiveSession), ERD (Presentation 1 - many LiveSession),
--          state machine (Session Ready -> Live Session -> Session Ended)

CREATE TABLE IF NOT EXISTS live_sessions (
  id SERIAL PRIMARY KEY,

  -- The instructor who runs it; deleting the account deletes their sessions
  instructor_id UUID NOT NULL REFERENCES profiles (id) ON DELETE CASCADE,

  -- Deleting the presentation keeps past sessions (IS-22: "Past session reports stay")
  presentation_id INTEGER REFERENCES presentations (id) ON DELETE SET NULL,

  -- 6 digits, e.g. "482913"; the join link is <site>/join?code=482913
  session_code TEXT NOT NULL UNIQUE CHECK (session_code ~ '^[0-9]{6}$'),
  join_link TEXT NOT NULL,

  -- scheduled = Session Ready; paused = Activity / Session Paused; ended = Session Ended
  status TEXT NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'live', 'paused', 'ended')),

  -- The planned start while scheduled; replaced by the real start time when it starts
  start_time TIMESTAMPTZ NOT NULL,
  end_time TIMESTAMPTZ,

  -- The slide on screen during the session (step 6, part 2 onwards)
  current_slide_id INTEGER REFERENCES slides (id) ON DELETE SET NULL,

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Listing one instructor's sessions by status and time
CREATE INDEX IF NOT EXISTS live_sessions_instructor_idx ON live_sessions (instructor_id, status, start_time);
