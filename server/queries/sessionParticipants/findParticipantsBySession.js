// File: server/queries/sessionParticipants/findParticipantsBySession.js
// Purpose: SQL to list everyone in one session, first to join first, with how many
//          activities each person answered.
// Screens: SM-09 (Session Participants), LC-07 (Participant Management Panel)

const db = require("../../config/db");

// Returns the session's participant rows
async function findParticipantsBySession(sessionId) {
  const result = await db.query(
    `SELECT id, display_name, is_guest, connection_status, joined_at,
            (SELECT COUNT(*) FROM activity_responses r WHERE r.participation_id = session_participants.id) AS answered_count
     FROM session_participants
     WHERE session_id = $1
     ORDER BY joined_at, id`,
    [sessionId]
  );
  return result.rows;
}

module.exports = findParticipantsBySession;
