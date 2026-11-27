// File: server/queries/liveSessions/findSessionsByInstructor.js
// Purpose: SQL to list one instructor's sessions with their presentation's title and
//          access settings, soonest / newest first within each status.
// Screens: SM-01, SM-05, SM-06, SM-07, GEN-01 (Next up)

const db = require("../../config/db");

// Returns every session of the instructor, ordered by start time (newest first)
async function findSessionsByInstructor(instructorId) {
  const result = await db.query(
    `SELECT s.id, s.presentation_id, p.title AS presentation_title, s.session_code, s.join_link,
            s.status, s.start_time, s.end_time, s.created_at,
            a.access_mode, a.requires_approval
     FROM live_sessions s
     LEFT JOIN presentations p ON p.id = s.presentation_id
     LEFT JOIN user_access_settings a ON a.session_id = s.id
     WHERE s.instructor_id = $1
     ORDER BY s.start_time DESC`,
    [instructorId]
  );
  return result.rows;
}

module.exports = findSessionsByInstructor;
