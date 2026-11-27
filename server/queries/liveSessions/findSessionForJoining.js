// File: server/queries/liveSessions/findSessionForJoining.js
// Purpose: SQL to find a session by its join code or by its id, with what a participant may
//          see: the presentation's title, the host's name, status, end time and access settings.
// Screens: SM-13 (Join), SM-14 / SM-15 (lobby), SM-19 to SM-25
// Diagram: sequence 5.5.3 (joinSession(sessionCode) -> validateSessionEntry())

const db = require("../../config/db");

const columns = `SELECT s.id, s.instructor_id, s.presentation_id, s.current_slide_id, s.session_code,
            s.status, s.start_time, s.end_time,
            p.title AS presentation_title, host.name AS host_name,
            a.access_mode, a.requires_approval
     FROM live_sessions s
     LEFT JOIN presentations p ON p.id = s.presentation_id
     LEFT JOIN profiles host ON host.id = s.instructor_id
     LEFT JOIN user_access_settings a ON a.session_id = s.id`;

// Returns the session with this 6-digit code, or null
async function findSessionByCode(sessionCode) {
  const result = await db.query(columns + ` WHERE s.session_code = $1`, [sessionCode]);
  if (result.rows.length === 0) {
    return null;
  }
  return result.rows[0];
}

// Returns the session with this id, or null
async function findSessionForLobby(sessionId) {
  const result = await db.query(columns + ` WHERE s.id = $1`, [sessionId]);
  if (result.rows.length === 0) {
    return null;
  }
  return result.rows[0];
}

module.exports = { findSessionByCode, findSessionForLobby };
