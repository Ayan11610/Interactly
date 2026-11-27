-- File: database/migrations/008_create_session_controls.sql
-- Purpose: Creates the session_controls table: the state of the activity running in one live
--          session. The running activity is the one on the session's current slide
--          (live_sessions.current_slide_id -> slides.activity_id), so it is not stored again.
--          activity_status: "idle" (no activity open), "live" (taking answers), "closed"
--          (answers stopped, results shown). time_limit is copied from the activity's duration
--          when it starts, so editing the activity mid-session does not change a running timer.
--          started_at is when answers open; every phone and the projector count down from it
--          (a few seconds in the future gives the CAS-02 "starting" countdown).
-- Screens: LC-01, CAS-02, POL-04, TF-04, QZ-04
-- Diagram: class diagram (SessionControl, with startedAt added by the owner 2026-11-28),
--          ERD (LiveSession 1 - 1 SessionControl)

CREATE TABLE IF NOT EXISTS session_controls (
  id SERIAL PRIMARY KEY,

  -- One row per session; deleting the session deletes it
  session_id INTEGER NOT NULL UNIQUE REFERENCES live_sessions (id) ON DELETE CASCADE,

  activity_status TEXT NOT NULL DEFAULT 'idle' CHECK (activity_status IN ('idle', 'live', 'closed')),

  -- Whether the room sees the live results (SessionControl.changeVisibility())
  visibility BOOLEAN NOT NULL DEFAULT TRUE,

  -- Seconds allowed to answer (null = no limit)
  time_limit INTEGER,

  -- Used by live Q&A moderation in a later phase
  moderation_status TEXT,

  started_at TIMESTAMPTZ
);
