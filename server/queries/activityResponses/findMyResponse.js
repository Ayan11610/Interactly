// File: server/queries/activityResponses/findMyResponse.js
// Purpose: SQL to load one participant's answer to one activity.
// Screens: POL-06, TF-06, QZ-06 (answer sent), POL-08, TF-08, QZ-08 (your results)
// Diagram: class diagram (ActivityResponse.getResponseDetails())

const db = require("../../config/db");

// Returns the answer row, or null if they have not answered
async function findMyResponse(participationId, activityId) {
  const result = await db.query(
    `SELECT response_data, is_correct, score, submitted_at
     FROM activity_responses
     WHERE participation_id = $1 AND activity_id = $2`,
    [participationId, activityId]
  );
  if (result.rows.length === 0) {
    return null;
  }
  return result.rows[0];
}

module.exports = findMyResponse;
