// File: server/queries/activityResponses/findResponsesForRun.js
// Purpose: SQL to load every answer to one activity in one session (the session comes from
//          each participant's row), newest first, with the participant's name.
// Screens: POL-04, POL-07, TF-04, TF-07, QZ-04, QZ-07, POL-08, TF-08, QZ-08
// Diagram: class diagram (Activity.getResponses(): List<ActivityResponse>)

const db = require("../../config/db");

// Returns the answer rows (participation_id, display_name, response_data, is_correct, score, submitted_at)
async function findResponsesForRun(sessionId, activityId) {
  const result = await db.query(
    `SELECT r.participation_id, sp.display_name, r.response_data, r.is_correct, r.score, r.submitted_at
     FROM activity_responses r
     JOIN session_participants sp ON sp.id = r.participation_id
     WHERE sp.session_id = $1 AND r.activity_id = $2
     ORDER BY r.submitted_at DESC`,
    [sessionId, activityId]
  );
  return result.rows;
}

module.exports = findResponsesForRun;
