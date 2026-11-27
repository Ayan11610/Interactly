// File: server/queries/liveSessions/findSessionById.js
// Purpose: SQL to load one session (with its presentation's title, access settings and
//          participant counts), only if it belongs to the given instructor.
// Screens: SM-03 (Edit Session Details), SM-04, SM-08, LC-01, LC-02

const db = require("../../config/db");

// Returns the session row, or null if it does not exist or belongs to someone else
async function findSessionById(sessionId, instructorId) {
  const result = await db.query(
    `SELECT s.id, s.presentation_id, p.title AS presentation_title, s.session_code, s.join_link,
            s.status, s.start_time, s.end_time, s.current_slide_id, s.created_at,
            a.access_mode, a.requires_approval,
            (SELECT COUNT(*)::int FROM session_participants sp WHERE sp.session_id = s.id) AS participant_count,
            (SELECT COUNT(*)::int FROM session_participants sp
             WHERE sp.session_id = s.id AND sp.connection_status = 'connected') AS connected_count,
            (SELECT COUNT(*)::int FROM session_participants sp
             WHERE sp.session_id = s.id AND sp.connection_status = 'waiting') AS waiting_count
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
