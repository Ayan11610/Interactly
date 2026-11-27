// File: server/queries/liveSessions/changeSessionStatus.js
// Purpose: SQL to move a session from one status to another. The WHERE checks the current
//          status, so two clicks at once cannot both succeed. Starting saves the real start time
//          (replacing the planned one); ending saves the end time.
// Screens: SM-04, SM-06, SM-08 (Start, Pause, Resume, End), POP-06, POP-07, POP-08
// Diagram: class diagram (LiveSession.startSession(), pauseSession(), resumeSession(), endSession())

const db = require("../../config/db");

// Changes the status if it is currently fromStatus (a list). Returns true if the row changed.
async function changeSessionStatus(sessionId, fromStatuses, toStatus) {
  const result = await db.query(
    `UPDATE live_sessions
     SET status = $3,
         start_time = CASE WHEN $3 = 'live' AND status = 'scheduled' THEN NOW() ELSE start_time END,
         end_time = CASE WHEN $3 = 'ended' THEN NOW() ELSE end_time END,
         updated_at = NOW()
     WHERE id = $1 AND status = ANY($2::text[])`,
    [sessionId, fromStatuses, toStatus]
  );
  return result.rowCount === 1;
}

module.exports = changeSessionStatus;
