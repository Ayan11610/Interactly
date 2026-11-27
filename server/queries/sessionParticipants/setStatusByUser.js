// File: server/queries/sessionParticipants/setStatusByUser.js
// Purpose: SQL used by the live connection: when a person's phone connects they are
//          "connected" again, and when it drops they are "away". Only rows in the from-list
//          change, so waiting, left or removed people stay as they are.
// Screens: SM-14 (lobby), SM-09 (Away count)
// Diagram: class diagram (SessionParticipant.updateConnectionStatus(status))

const db = require("../../config/db");

// Changes the status from one of fromStatuses to toStatus; returns true if a row changed
async function setStatusByUser(sessionId, userId, fromStatuses, toStatus) {
  const result = await db.query(
    `UPDATE session_participants SET connection_status = $4
     WHERE session_id = $1 AND user_id = $2 AND connection_status = ANY($3::text[])`,
    [sessionId, userId, fromStatuses, toStatus]
  );
  return result.rowCount > 0;
}

module.exports = setStatusByUser;
