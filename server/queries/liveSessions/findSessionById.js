// File: server/queries/liveSessions/findSessionById.js
// Purpose: SQL to load one session (with its presentation's title and access settings),
//          only if it belongs to the given instructor.
// Screens: SM-03 (Edit Session Details), SM-04, SM-08

const db = require("../../config/db");

// Returns the session row, or null if it does not exist or belongs to someone else
async function findSessionById(sessionId, instructorId) {
  const result = await db.query(
    `SELECT s.id, s.presentation_id, p.title AS presentation_title, s.session_code, s.join_link,
            s.status, s.start_time, s.end_time, s.created_at,
            a.access_mode, a.requires_approval
     FROM live_sessions s
     LEFT JOIN presentations p ON p.id = s.presentation_id
     LEFT JOIN user_access_settings a ON a.session_id = s.id
     WHERE s.id = $1 AND s.instructor_id = $2`,
    [sessionId, instructorId]
  );

  if (result.rows.length === 0) {
    return null;
  }
  return result.rows[0];
}

module.exports = findSessionById;
