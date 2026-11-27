// File: server/queries/liveSessions/isSessionCodeTaken.js
// Purpose: SQL to check whether a join code is already used by any session.
// Screens: SM-02 (Create Session)
// Diagram: class diagram (LiveSession.generateJoinCode())

const db = require("../../config/db");

// Returns true if some session already has this code
async function isSessionCodeTaken(sessionCode) {
  const result = await db.query(`SELECT 1 FROM live_sessions WHERE session_code = $1`, [sessionCode]);
  return result.rows.length > 0;
}

module.exports = isSessionCodeTaken;
