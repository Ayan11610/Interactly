// File: server/queries/sessionParticipants/countPeopleIn.js
// Purpose: SQL to count the people currently in a session (waiting, connected or away),
//          to check it against the plan's limit.
// Screens: SM-23 (Session Full)

const db = require("../../config/db");

// Returns how many people are in the session right now
async function countPeopleIn(sessionId) {
  const result = await db.query(
    `SELECT COUNT(*)::int AS count FROM session_participants
     WHERE session_id = $1 AND connection_status IN ('waiting', 'connected', 'away')`,
    [sessionId]
  );
  return result.rows[0].count;
}

module.exports = countPeopleIn;
