// File: server/queries/liveSessions/updateSessionPlan.js
// Purpose: SQL to change which presentation a scheduled session runs and when it starts.
// Screens: SM-03 (Edit Session Details)

const db = require("../../config/db");

// Saves the presentation and the planned start time
async function updateSessionPlan(sessionId, fields) {
  await db.query(
    `UPDATE live_sessions SET presentation_id = $2, start_time = $3, updated_at = NOW() WHERE id = $1`,
    [sessionId, fields.presentationId, fields.startTime]
  );
}

module.exports = updateSessionPlan;
