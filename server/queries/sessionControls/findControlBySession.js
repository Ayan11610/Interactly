// File: server/queries/sessionControls/findControlBySession.js
// Purpose: SQL to load a session's control row (the state of its running activity).
// Screens: LC-01, LC-02, POL-04 to POL-06, TF-04 to TF-06, QZ-04 to QZ-06
// Diagram: class diagram (SessionControl), ERD (LiveSession 1 - 1 SessionControl)

const db = require("../../config/db");

// Returns the control row, or null if no activity was ever started in the session
async function findControlBySession(sessionId) {
  const result = await db.query(
    `SELECT id, session_id, activity_status, visibility, time_limit, moderation_status, started_at
     FROM session_controls
     WHERE session_id = $1`,
    [sessionId]
  );
  if (result.rows.length === 0) {
    return null;
  }
  return result.rows[0];
}

module.exports = findControlBySession;
