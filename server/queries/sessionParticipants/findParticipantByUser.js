// File: server/queries/sessionParticipants/findParticipantByUser.js
// Purpose: SQL to find a person's row in one session (a person joins a session only once;
//          rejoining reuses the row).
// Screens: SM-13 (Join), SM-14 / SM-15 (lobby)

const db = require("../../config/db");

// Returns the participant row, or null if this user has not joined the session
async function findParticipantByUser(sessionId, userId) {
  const result = await db.query(
    `SELECT id, session_id, display_name, is_guest, connection_status, joined_at
     FROM session_participants
     WHERE session_id = $1 AND user_id = $2`,
    [sessionId, userId]
  );
  if (result.rows.length === 0) {
    return null;
  }
  return result.rows[0];
}

module.exports = findParticipantByUser;
