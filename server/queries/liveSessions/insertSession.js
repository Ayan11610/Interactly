// File: server/queries/liveSessions/insertSession.js
// Purpose: SQL to add a new session and its access settings. Both rows are written by one
//          statement (the WITH part inserts the session first), so there is never a session
//          without access settings.
// Screens: SM-02 (Create Session)
// Diagram: class diagram (LiveSession.createSession(), UserAccessSetting.configureAccess(mode))

const db = require("../../config/db");

// Inserts the session (status scheduled) and its access settings; returns the new session id
async function insertSession(instructorId, fields) {
  const result = await db.query(
    `WITH new_session AS (
       INSERT INTO live_sessions (instructor_id, presentation_id, session_code, join_link, start_time)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id
     )
     INSERT INTO user_access_settings (session_id, access_mode, requires_approval)
     SELECT id, $6, $7 FROM new_session
     RETURNING session_id`,
    [
      instructorId,
      fields.presentationId,
      fields.sessionCode,
      fields.joinLink,
      fields.startTime,
      fields.accessMode,
      fields.requiresApproval,
    ]
  );
  return result.rows[0].session_id;
}

module.exports = insertSession;
