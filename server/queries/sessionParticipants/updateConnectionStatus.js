// File: server/queries/sessionParticipants/updateConnectionStatus.js
// Purpose: SQL to change one participant's connection status (e.g. admit from the waiting
//          room, or remove), only if they belong to the given session.
// Screens: SM-09 (Session Participants), POP-09 (Remove participant)
// Diagram: class diagram (SessionParticipant.updateConnectionStatus(status))

const db = require("../../config/db");

// Saves the new status. Returns the updated row, or null if no such participant in this session.
async function updateConnectionStatus(participantId, sessionId, status) {
  const result = await db.query(
    `UPDATE session_participants SET connection_status = $3
     WHERE id = $1 AND session_id = $2
     RETURNING id, display_name, is_guest, connection_status, joined_at`,
    [participantId, sessionId, status]
  );
  if (result.rows.length === 0) {
    return null;
  }
  return result.rows[0];
}

module.exports = updateConnectionStatus;
