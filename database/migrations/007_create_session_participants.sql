-- File: database/migrations/007_create_session_participants.sql
-- Purpose: Creates the session_participants table: one row per person in one live session.
--          Registered participants and guests (Supabase anonymous sign-in) both have a user id;
--          is_guest tells them apart. connection_status follows the session flow:
--          waiting (in the waiting room) -> connected -> away -> left; removed = removed by the
--          host and blocked from rejoining with this code (POP-09 "Block rejoining").
-- Screens: SM-09 (Session Participants), SM-13 / SM-14 (join and lobby, step 6 part 3)
-- Diagram: class diagram (SessionParticipant), ERD (LiveSession 1 - many SessionParticipant)

CREATE TABLE IF NOT EXISTS session_participants (
  id SERIAL PRIMARY KEY,

  -- Deleting the session deletes its participants
  session_id INTEGER NOT NULL REFERENCES live_sessions (id) ON DELETE CASCADE,

  -- The person's Supabase user; null if their account is deleted later
  user_id UUID REFERENCES profiles (id) ON DELETE SET NULL,

  display_name TEXT NOT NULL,
  is_guest BOOLEAN NOT NULL DEFAULT FALSE,

  connection_status TEXT NOT NULL DEFAULT 'connected'
    CHECK (connection_status IN ('waiting', 'connected', 'away', 'left', 'removed')),

  joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- A person joins a session once; rejoining updates the same row
  UNIQUE (session_id, user_id)
);

-- Listing a session's participants and counting them by status
CREATE INDEX IF NOT EXISTS session_participants_session_idx ON session_participants (session_id, connection_status);
