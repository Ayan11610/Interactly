// File: server/queries/sessionParticipants/saveParticipant.js
// Purpose: SQL to add a person to a session, or (if they joined before) to bring them back
//          with a new name and status. The join time is kept from the first join.
// Screens: SM-13 (Join)
// Diagram: class diagram (SessionParticipant.joinSession(sessionCode)), sequence 5.5.3

const db = require("../../config/db");

// Saves { sessionId, userId, displayName, isGuest, status } and returns the row
async function saveParticipant(fields) {
  const result = await db.query(
    `INSERT INTO session_participants (session_id, user_id, display_name, is_guest, connection_status)
     VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT (session_id, user_id)
     DO UPDATE SET display_name = EXCLUDED.display_name, connection_status = EXCLUDED.connection_status
     RETURNING id, session_id, display_name, is_guest, connection_status, joined_at`,
    [fields.sessionId, fields.userId, fields.displayName, fields.isGuest, fields.status]
  );
  return result.rows[0];
}

module.exports = saveParticipant;
