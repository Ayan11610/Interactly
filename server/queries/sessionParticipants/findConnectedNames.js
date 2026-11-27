// File: server/queries/sessionParticipants/findConnectedNames.js
// Purpose: SQL to list the names of the people connected to a session, first to join first,
//          for the lobby's avatars and "18 joined" count.
// Screens: SM-14 (Session Lobby), LC-02 (projector, later)

const db = require("../../config/db");

// Returns the display names of everyone connected
async function findConnectedNames(sessionId) {
  const result = await db.query(
    `SELECT display_name FROM session_participants
     WHERE session_id = $1 AND connection_status = 'connected'
     ORDER BY joined_at, id`,
    [sessionId]
  );
  const names = [];
  for (const row of result.rows) {
    names.push(row.display_name);
  }
  return names;
}

module.exports = findConnectedNames;
