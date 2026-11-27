-- File: database/migrations/006_create_user_access_settings.sql
-- Purpose: Creates the user_access_settings table: how people may join one live session.
--          access_mode "code" = anyone with the code; "code_names" = anyone with the code,
--          and they must give their name (SM-02 "Ask for names", owner decision, step 6).
--          requires_approval = waiting room: the host admits people (SM-02 "Waiting room").
-- Screens: SM-02, SM-03, SM-10
-- Diagram: class diagram (UserAccessSetting), ERD (LiveSession 1 - 1 UserAccessSetting)

CREATE TABLE IF NOT EXISTS user_access_settings (
  id SERIAL PRIMARY KEY,

  -- One row per session; deleting the session deletes it
  session_id INTEGER NOT NULL UNIQUE REFERENCES live_sessions (id) ON DELETE CASCADE,

  access_mode TEXT NOT NULL DEFAULT 'code' CHECK (access_mode IN ('code', 'code_names')),
  joining_instructions TEXT,
  requires_approval BOOLEAN NOT NULL DEFAULT FALSE
);
