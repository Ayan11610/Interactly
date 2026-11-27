-- File: database/migrations/009_create_activity_responses.sql
-- Purpose: Creates the activity_responses table: one participant's answer to one activity.
--          The session is known through the participant (session_participants.session_id).
--          response_data holds the picked option numbers as JSON, e.g. [1] or [0, 2].
--          is_correct and score are set by the rule-based check (null for polls).
--          A participant has one answer per activity; answering again (retries) replaces it.
-- Screens: POL-05, POL-06, TF-05, TF-06, QZ-05, QZ-06, POL-07, TF-07, QZ-07, POL-08, TF-08, QZ-08
-- Diagram: class diagram (ActivityResponse), ERD (SessionParticipant 1 - many ActivityResponse,
--          Activity 1 - many ActivityResponse), sequences 5.5.4 and 5.5.5

CREATE TABLE IF NOT EXISTS activity_responses (
  id SERIAL PRIMARY KEY,

  -- Who answered; deleting the participant row deletes their answers
  participation_id INTEGER NOT NULL REFERENCES session_participants (id) ON DELETE CASCADE,

  -- What they answered; deleting the activity deletes its answers
  activity_id INTEGER NOT NULL REFERENCES activities (id) ON DELETE CASCADE,

  response_data JSONB NOT NULL,
  is_correct BOOLEAN,
  score REAL,
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  UNIQUE (participation_id, activity_id)
);

CREATE INDEX IF NOT EXISTS activity_responses_activity_idx ON activity_responses (activity_id);
